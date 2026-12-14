import { db } from "@/lib/db";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { google } from "googleapis";
import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";

export const runtime = "nodejs";

const getBaseUrl = () =>
  (
    process.env.NEXT_ENVIRONMENT === "development" && process.env.NGROK_URI
      ? process.env.NGROK_URI
      : process.env.NEXT_PUBLIC_URL
  )?.replace(/\/$/, "");

export const GET = async () => {
  try {
    const oauth2Client = new google.auth.OAuth2(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_SECRET,
      process.env.OAUTH2_REDIRECT_URI,
    );

    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 401 },
      );
    }

    const clerkResponse = await (
      await clerkClient()
    ).users.getUserOauthAccessToken(userId, "google");

    const accessToken = clerkResponse.data?.[0]?.token;

    if (!accessToken) {
      return NextResponse.json(
        { message: "Google Drive is not connected. Reconnect it and try again." },
        { status: 400 },
      );
    }

    oauth2Client.setCredentials({ access_token: accessToken });

    const drive = google.drive({ version: "v3", auth: oauth2Client });

    const startPageTokenRes = await drive.changes.getStartPageToken({});
    const startPageToken = startPageTokenRes.data.startPageToken;

    if (!startPageToken) {
      throw new Error("Could not obtain a Google Drive page token");
    }

    const baseUrl = getBaseUrl();
    if (!baseUrl) {
      throw new Error("NEXT_PUBLIC_URL is not configured");
    }

    const channelToken = uuidv4();
    const channelId = uuidv4();

    const listener = await drive.changes.watch({
      pageToken: startPageToken,
      supportsAllDrives: true,
      supportsTeamDrives: true,
      requestBody: {
        id: channelId,
        type: "webhook",
        address: `${baseUrl}/api/drive-activity/notification`,
        token: channelToken,
        kind: "api#channel",
      },
    });

    const resourceId = listener.data.resourceId;
    const expiration = listener.data.expiration;

    if (!resourceId) {
      throw new Error("Google did not return a channel resource id");
    }

    await db.user.updateMany({
      where: { clerkId: userId },
      data: {
        googleResourceId: resourceId,
        googleChannelToken: channelToken,
        googleChannelExpiresAt: expiration
          ? new Date(Number(expiration))
          : null,
      },
    });

    return new NextResponse("Listening to changes...");
  } catch (error) {
    console.error("Could not create Drive listener:", error);
    return NextResponse.json(
      {
        message:
          error instanceof Error
            ? error.message
            : "Could not create the Drive listener",
      },
      { status: 500 },
    );
  }
};
