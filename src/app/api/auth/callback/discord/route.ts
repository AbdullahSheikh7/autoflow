import axios from "axios";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { onDiscordConnect } from "@/app/(main)/(pages)/connections/_actions/discord-connetion";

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
    return NextResponse.redirect(`${baseUrl()}/connections?error=discord`);
  }

  try {
    const data = new URLSearchParams({
      client_id: process.env.DISCORD_CLIENT_ID!,
      client_secret: process.env.DISCORD_CLIENT_SECRET!,
      grant_type: "authorization_code",
      redirect_uri: `${baseUrl()}/api/auth/callback/discord`,
      code,
    });

    const output = await axios.post(
      "https://discord.com/api/oauth2/token",
      data,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      },
    );

    const webhook = output.data?.webhook;
    if (!webhook) {
      return NextResponse.redirect(`${baseUrl()}/connections?error=discord`);
    }

    const guilds = await axios.get("https://discord.com/api/users/@me/guilds", {
      headers: { Authorization: `Bearer ${output.data.access_token}` },
    });

    const guild = guilds.data?.find(
      (item: { id: string }) => item.id === webhook.guild_id,
    );

    await onDiscordConnect(
      webhook.channel_id ?? "",
      webhook.id,
      webhook.name ?? "",
      webhook.url,
      userId,
      guild?.name ?? "",
      webhook.guild_id ?? "",
    );

    return NextResponse.redirect(`${baseUrl()}/connections?connected=discord`);
  } catch (error) {
    console.error("Discord connection failed:", error);
    return NextResponse.redirect(`${baseUrl()}/connections?error=discord`);
  }
};
