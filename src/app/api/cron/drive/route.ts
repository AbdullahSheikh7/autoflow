import { clerkClient } from "@clerk/nextjs/server";
import { google } from "googleapis";
import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { db } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RENEW_WINDOW_MS = 12 * 60 * 60 * 1000;

const getBaseUrl = () =>
  (
    process.env.NEXT_ENVIRONMENT === "development" && process.env.NGROK_URI
      ? process.env.NGROK_URI
      : process.env.NEXT_PUBLIC_URL
  )?.replace(/\/$/, "");

const isAuthorized = (req: NextRequest) => {
  const expected = process.env.CRON_SECRET ?? process.env.CRON_JOB_KEY;
  if (!expected) return false;

  const bearer = req.headers.get("authorization");
  if (bearer === `Bearer ${expected}`) return true;

  return req.nextUrl.searchParams.get("secret") === expected;
};

export const GET = async (req: NextRequest) => {
  if (!isAuthorized(req)) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const baseUrl = getBaseUrl();
  if (!baseUrl) {
    return NextResponse.json(
      { message: "NEXT_PUBLIC_URL is not configured" },
      { status: 500 },
    );
  }

  const cutoff = new Date(Date.now() + RENEW_WINDOW_MS);
  const users = await db.user.findMany({
    where: {
      googleResourceId: { not: null },
      OR: [
        { googleChannelExpiresAt: null },
        { googleChannelExpiresAt: { lt: cutoff } },
      ],
    },
    select: { clerkId: true },
  });

  let renewed = 0;
  const failures: string[] = [];

  for (const user of users) {
    try {
      const clerk = await clerkClient();
      const tokenResponse = await clerk.users.getUserOauthAccessToken(
        user.clerkId,
        "google",
      );
      const accessToken = tokenResponse.data?.[0]?.token;
      if (!accessToken) throw new Error("Google token is missing");

      const oauth2Client = new google.auth.OAuth2(
        process.env.GOOGLE_CLIENT_ID,
        process.env.GOOGLE_CLIENT_SECRET,
        process.env.OAUTH2_REDIRECT_URI,
      );
      oauth2Client.setCredentials({ access_token: accessToken });

      const drive = google.drive({ version: "v3", auth: oauth2Client });
      const pageTokenResponse = await drive.changes.getStartPageToken({});
      const pageToken = pageTokenResponse.data.startPageToken;
      if (!pageToken) throw new Error("No start page token");

      const channelToken = uuidv4();
      const listener = await drive.changes.watch({
        pageToken,
        supportsAllDrives: true,
        supportsTeamDrives: true,
        requestBody: {
          id: uuidv4(),
          type: "webhook",
          address: `${baseUrl}/api/drive-activity/notification`,
          token: channelToken,
          kind: "api#channel",
        },
      });

      if (!listener.data.resourceId) {
        throw new Error("Google did not return a resource id");
      }

      await db.user.update({
        where: { clerkId: user.clerkId },
        data: {
          googleResourceId: listener.data.resourceId,
          googleChannelToken: channelToken,
          googleChannelExpiresAt: listener.data.expiration
            ? new Date(Number(listener.data.expiration))
            : null,
        },
      });

      renewed += 1;
    } catch (error) {
      console.error("Could not renew Drive channel:", user.clerkId, error);
      failures.push(user.clerkId);
    }
  }

  return NextResponse.json({
    checked: users.length,
    renewed,
    failures,
  });
};
