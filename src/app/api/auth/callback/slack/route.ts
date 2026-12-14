import axios from "axios";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { onSlackConnect } from "@/app/(main)/(pages)/connections/_actions/slack-connetion";

export const runtime = "nodejs";

const baseUrl = () =>
  (process.env.NEXT_PUBLIC_URL || "http://localhost:3000").replace(/\/$/, "");

export const GET = async (req: NextRequest) => {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.redirect(`${baseUrl()}/sign-in`);
  }

  const code = req.nextUrl.searchParams.get("code");
  if (!code) {
    return NextResponse.redirect(`${baseUrl()}/connections?error=slack`);
  }

  try {
    const response = await axios.post(
      "https://slack.com/api/oauth.v2.access",
      new URLSearchParams({
        code,
        client_id: process.env.SLACK_CLIENT_ID!,
        client_secret: process.env.SLACK_CLIENT_SECRET!,
        redirect_uri: process.env.SLACK_REDIRECT_URI!,
      }),
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      },
    );

    if (!response.data?.ok) {
      return NextResponse.redirect(`${baseUrl()}/connections?error=slack`);
    }

    await onSlackConnect(
      response.data.app_id ?? "",
      response.data.authed_user?.id ?? "",
      response.data.authed_user?.access_token ?? "",
      response.data.access_token ?? "",
      response.data.bot_user_id ?? "",
      response.data.team?.id ?? "",
      response.data.team?.name ?? "",
      userId,
    );

    return NextResponse.redirect(`${baseUrl()}/connections?connected=slack`);
  } catch (error) {
    console.error("Slack connection failed:", error);
    return NextResponse.redirect(`${baseUrl()}/connections?error=slack`);
  }
};
