import axios from "axios";
import { NextRequest, NextResponse } from "next/server";
import { Client } from "@notionhq/client";
import { auth } from "@clerk/nextjs/server";
import { onNotionConnect } from "@/app/(main)/(pages)/connections/_actions/notion-connetion";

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
    return NextResponse.redirect(`${baseUrl()}/connections?error=notion`);
  }

  try {
    const encoded = Buffer.from(
      `${process.env.NOTION_CLIENT_ID}:${process.env.NOTION_API_SECRET}`,
    ).toString("base64");

    const response = await axios.post(
      "https://api.notion.com/v1/oauth/token",
      JSON.stringify({
        grant_type: "authorization_code",
        code,
        redirect_uri: process.env.NOTION_REDIRECT_URI,
      }),
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Basic ${encoded}`,
          "Notion-Version": "2022-06-28",
        },
      },
    );

    const data = response.data;
    if (!data?.access_token) {
      return NextResponse.redirect(`${baseUrl()}/connections?error=notion`);
    }

    const notion = new Client({ auth: data.access_token });
    const databasePages = await notion.search({
      filter: { value: "database", property: "object" },
      sort: { direction: "ascending", timestamp: "last_edited_time" },
    });

    const databaseId = databasePages.results?.length
      ? databasePages.results[0].id
      : "";

    await onNotionConnect(
      data.access_token,
      data.workspace_id ?? "",
      data.workspace_icon ?? "",
      data.workspace_name ?? "",
      databaseId,
      userId,
    );

    return NextResponse.redirect(`${baseUrl()}/connections?connected=notion`);
  } catch (error) {
    console.error("Notion connection failed:", error);
    return NextResponse.redirect(`${baseUrl()}/connections?error=notion`);
  }
};
