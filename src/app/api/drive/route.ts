import { auth, clerkClient } from "@clerk/nextjs/server";
import { google } from "googleapis";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export const GET = async () => {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const oauth2Client = new google.auth.OAuth2(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_SECRET,
      process.env.OAUTH2_REDIRECT_URI,
    );

    const clerkResponse = await (
      await clerkClient()
    ).users.getUserOauthAccessToken(userId, "google");

    const accessToken = clerkResponse.data?.[0]?.token;

    if (!accessToken) {
      return NextResponse.json(
        {
          message:
            "Google Drive is not connected. Connect it from the connections page first.",
        },
        { status: 400 },
      );
    }

    oauth2Client.setCredentials({ access_token: accessToken });

    const drive = google.drive({ version: "v3", auth: oauth2Client });
    const response = await drive.files.list({ pageSize: 25 });

    return NextResponse.json({ message: response.data }, { status: 200 });
  } catch (error) {
    console.error("Could not list Google Drive files:", error);
    return NextResponse.json(
      { message: "Could not list Google Drive files" },
      { status: 500 },
    );
  }
};
