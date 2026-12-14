"use server";

import { db } from "@/lib/db";
import { ensureUser } from "@/lib/user";
import { currentUser } from "@clerk/nextjs/server";
import { Client } from "@notionhq/client";

export const onNotionConnect = async (
  access_token: string,
  workspace_id: string,
  workspace_icon: string,
  workspace_name: string,
  database_id: string,
  _id: string,
) => {
  const user = await currentUser();
  if (!user || !access_token) return;
  await ensureUser();

  const existing = await db.notion.findFirst({
    where: { userId: user.id },
  });

  if (existing) {
    await db.notion.update({
      where: { id: existing.id },
      data: {
        accessToken: access_token,
        databaseId: database_id || existing.databaseId,
        workspaceId: workspace_id || existing.workspaceId,
        workspaceIcon: workspace_icon || existing.workspaceIcon,
        workspaceName: workspace_name || existing.workspaceName,
      },
    });
    return;
  }

  await db.notion.create({
    data: {
      userId: user.id,
      accessToken: access_token,
      databaseId: database_id,
      workspaceId: workspace_id,
      workspaceIcon: workspace_icon,
      workspaceName: workspace_name,
      connections: {
        create: {
          userId: user.id,
          type: "Notion",
        },
      },
    },
  });
};

export const getNotionConnection = async () => {
  const user = await currentUser();
  if (!user) return null;

  return db.notion.findFirst({
    where: { userId: user.id },
  });
};

export const getNotionDatabase = async (
  databaseId: string,
  accessToken: string,
) => {
  const notion = new Client({ auth: accessToken });
  return notion.databases.retrieve({ database_id: databaseId });
};

export const onCreateNewPageInDatabase = async (
  databaseId: string,
  accessToken: string,
  content: string,
) => {
  const notion = new Client({ auth: accessToken });
  const database = await notion.databases.retrieve({
    database_id: databaseId,
  });

  const titleProperty = Object.entries(database.properties ?? {}).find(
    ([, property]) => property.type === "title",
  )?.[0];

  const response = await notion.pages.create({
    parent: {
      type: "database_id",
      database_id: databaseId,
    },
    properties: {
      [titleProperty ?? "Name"]: {
        title: [{ text: { content } }],
      },
    } as never,
  });

  return response;
};
