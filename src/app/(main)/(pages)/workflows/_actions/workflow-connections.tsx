"use server";

import { db } from "@/lib/db";
import { ensureUser } from "@/lib/user";
import { Option } from "@/store";
import { auth } from "@clerk/nextjs/server";

const requireUserId = async () => {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");
  return userId;
};

const requireWorkflowOwner = async (workflowId: string) => {
  const userId = await requireUserId();
  const workflow = await db.workflows.findFirst({
    where: { id: workflowId, userId },
    select: { id: true },
  });
  if (!workflow) throw new Error("Workflow not found");
  return workflow.id;
};

export const getGoogleListener = async () => {
  const { userId } = await auth();

  if (userId) {
    const listener = await db.user.findUnique({
      where: {
        clerkId: userId,
      },
      select: {
        googleResourceId: true,
        googleChannelExpiresAt: true,
      },
    });

    if (listener) return listener;
  }
};

export const onCreateNodeTemplate = async (
  content: string,
  type: string,
  workflowId: string,
  channels?: Option[],
  _accessToken?: string,
  notionDbId?: string,
) => {
  const { userId } = await auth();
  const id = await requireWorkflowOwner(workflowId);

  if (type === "Discord") {
    const response = await db.workflows.update({
      where: { id },
      data: { discordTemplate: content },
    });

    if (response) return "Discord template saved";
  }

  if (type === "Slack") {
    if (!userId) throw new Error("Unauthorized");
    const slack = await db.slack.findFirst({
      where: { userId },
      select: { slackAccessToken: true },
    });
    if (!slack) throw new Error("Connect Slack before saving a template");

    const channelIds = channels?.map((channel) => channel.value) ?? [];

    const response = await db.workflows.update({
      where: { id },
      data: {
        slackTemplate: content,
        slackAccessToken: slack.slackAccessToken,
        ...(channels ? { slackChannels: { set: channelIds } } : {}),
      },
    });

    if (response) return "Slack template saved";
  }

  if (type === "Notion") {
    if (!userId) throw new Error("Unauthorized");
    const notion = await db.notion.findFirst({
      where: { userId },
      select: { accessToken: true, databaseId: true },
    });
    if (!notion) throw new Error("Connect Notion before saving a template");

    const response = await db.workflows.update({
      where: { id },
      data: {
        notionTemplate: content,
        notionAccessToken: notion.accessToken,
        notionDbId: notionDbId || notion.databaseId,
      },
    });

    if (response) return "Notion template saved";
  }
};

export const onGetWorkflows = async () => {
  const userId = await requireUserId();

  const workflows = await db.workflows.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });

  return workflows;
};

export const onCreateWorkflow = async (
  name: string,
  description: string,
): Promise<{ message: string; id?: string }> => {
  const userId = await requireUserId();
  await ensureUser();

  const workflow = await db.workflows.create({
    data: {
      name,
      description,
      userId,
    },
  });

  if (workflow) return { message: "Workflow created", id: workflow.id };
  return { message: "Oops! Try again" };
};

export const onGetNodeEdges = async (flowId: string) => {
  const userId = await requireUserId();

  const nodeEdges = await db.workflows.findFirst({
    where: { id: flowId, userId },
    select: {
      nodes: true,
      edges: true,
      discordTemplate: true,
      flowPath: true,
      publish: true,
    },
  });

  if (nodeEdges?.edges && nodeEdges?.nodes) return nodeEdges;
};
