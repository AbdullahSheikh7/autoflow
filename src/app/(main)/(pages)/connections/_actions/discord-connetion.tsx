"use server";

import { db } from "@/lib/db";
import { ensureUser } from "@/lib/user";
import { currentUser } from "@clerk/nextjs/server";
import axios from "axios";

export const onDiscordConnect = async (
  channel_id: string,
  webhook_id: string,
  webhook_name: string,
  webhook_url: string,
  _id: string,
  guild_name: string,
  guild_id: string,
) => {
  const user = await currentUser();
  if (!user || !webhook_id || !webhook_url) return;
  await ensureUser();

  const existing = await db.discordWebhook.findFirst({
    where: { userId: user.id },
  });

  if (existing) {
    await db.discordWebhook.update({
      where: { id: existing.id },
      data: {
        webhookId: webhook_id,
        channelId: channel_id || existing.channelId,
        guildId: guild_id || existing.guildId,
        name: webhook_name || existing.name,
        url: webhook_url,
        guildName: guild_name || existing.guildName,
      },
    });
    return;
  }

  await db.discordWebhook.create({
    data: {
      userId: user.id,
      webhookId: webhook_id,
      channelId: channel_id,
      guildId: guild_id,
      name: webhook_name,
      url: webhook_url,
      guildName: guild_name,
      connections: {
        create: {
          userId: user.id,
          type: "Discord",
        },
      },
    },
  });
};

export const getDiscordConnectionUrl = async () => {
  const user = await currentUser();
  if (!user) return null;

  return db.discordWebhook.findFirst({
    where: { userId: user.id },
    select: {
      name: true,
      url: true,
      guildName: true,
    },
  });
};

export const postContentToWebhook = async (content: string, url: string) => {
  if (!content) return { message: "string empty" };
  if (!url) return { message: "missing webhook url" };

  try {
    const parsed = new URL(url);
    const isDiscordHost =
      parsed.protocol === "https:" &&
      (parsed.hostname === "discord.com" ||
        parsed.hostname === "discordapp.com" ||
        parsed.hostname.endsWith(".discord.com"));
    if (!isDiscordHost || !parsed.pathname.startsWith("/api/webhooks/")) {
      return { message: "invalid webhook url" };
    }

    await axios.post(parsed.toString(), { content });
    return { message: "success" };
  } catch (error) {
    console.error("Discord webhook failed:", error);
    return { message: "failed request" };
  }
};
