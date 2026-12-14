"use server";

import { db } from "@/lib/db";
import { ensureUser } from "@/lib/user";
import { Option } from "@/store";
import { currentUser } from "@clerk/nextjs/server";
import axios from "axios";

export const onSlackConnect = async (
  app_id: string,
  authed_user_id: string,
  authed_user_token: string,
  slack_access_token: string,
  bot_user_id: string,
  team_id: string,
  team_name: string,
  _user_id: string,
): Promise<void> => {
  const user = await currentUser();
  if (!user || !slack_access_token) return;
  await ensureUser();

  const existing = await db.slack.findFirst({
    where: { userId: user.id },
  });

  if (existing) {
    await db.slack.update({
      where: { id: existing.id },
      data: {
        appId: app_id || existing.appId,
        authedUserId: authed_user_id || existing.authedUserId,
        authedUserToken: authed_user_token || existing.authedUserToken,
        slackAccessToken: slack_access_token,
        botUserId: bot_user_id || existing.botUserId,
        teamId: team_id || existing.teamId,
        teamName: team_name || existing.teamName,
      },
    });
    return;
  }

  await db.slack.create({
    data: {
      userId: user.id,
      appId: app_id,
      authedUserId: authed_user_id,
      authedUserToken: authed_user_token,
      slackAccessToken: slack_access_token,
      botUserId: bot_user_id,
      teamId: team_id,
      teamName: team_name,
      connections: {
        create: {
          userId: user.id,
          type: "Slack",
        },
      },
    },
  });
};

export const getSlackConnection = async () => {
  const user = await currentUser();
  if (!user) return null;

  return db.slack.findFirst({
    where: { userId: user.id },
  });
};

export const listBotChannels = async (
  slackAccessToken: string,
): Promise<Option[]> => {
  const url = `https://slack.com/api/conversations.list?${new URLSearchParams({
    types: "public_channel,private_channel",
    limit: "200",
  })}`;

  const { data } = await axios.get(url, {
    headers: {
      Authorization: `Bearer ${slackAccessToken}`,
    },
  });

  if (!data.ok) throw new Error(data.error);

  return (data.channels ?? [])
    .filter((channel: { is_member: boolean }) => channel.is_member)
    .map((channel: { name: string; id: string }) => ({
      label: channel.name,
      value: channel.id,
    }));
};

const postMessageInSlackChannel = async (
  slackAccessToken: string,
  slackChannel: string,
  content: string,
) => {
  const { data } = await axios.post(
    "https://slack.com/api/chat.postMessage",
    { channel: slackChannel, text: content },
    {
      headers: {
        Authorization: `Bearer ${slackAccessToken}`,
        "Content-Type": "application/json;charset=utf-8",
      },
    },
  );

  if (!data?.ok) {
    throw new Error(data?.error ?? "Slack rejected the message");
  }
};

export const postMessageToSlack = async (
  slackAccessToken: string,
  selectedSlackChannels: Option[],
  content: string,
): Promise<{ message: string }> => {
  if (!content) return { message: "Content is empty" };
  if (!selectedSlackChannels.length)
    return { message: "Channel not selected" };

  try {
    for (const channel of selectedSlackChannels) {
      await postMessageInSlackChannel(
        slackAccessToken,
        channel.value,
        content,
      );
    }
    return { message: "success" };
  } catch (error) {
    console.error("Slack message failed:", error);
    return { message: "Message could not be sent to Slack" };
  }
};
