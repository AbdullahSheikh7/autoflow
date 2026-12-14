import axios from "axios";
import { Client } from "@notionhq/client";
import type { Workflows } from "@/generated/prisma";
import { db } from "@/lib/db";

type StepResult = {
  scheduled: boolean;
  remaining: string[];
  message: string;
};

const parsePath = (value: string | null | undefined): string[] => {
  if (!value) return [];
  try {
    const parsed = JSON.parse(value);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((step): step is string => typeof step === "string");
  } catch {
    return [];
  }
};

const resolveContent = (value: string | null | undefined): string => {
  if (!value) return "";
  try {
    const parsed = JSON.parse(value);
    if (typeof parsed === "string") return parsed;
    if (parsed && typeof parsed === "object") {
      return (
        parsed.content ??
        parsed.text ??
        parsed.name ??
        JSON.stringify(parsed)
      );
    }
  } catch {
    return value;
  }
  return value;
};

const postDiscordMessage = async (userId: string, content: string) => {
  const webhook = await db.discordWebhook.findFirst({
    where: { userId },
    select: { url: true },
  });

  if (!webhook) {
    throw new Error("Discord is not connected");
  }
  if (!content) {
    throw new Error("Discord message is empty");
  }

  await axios.post(webhook.url, { content });
};

const postSlackMessages = async (flow: Workflows) => {
  const content = flow.slackTemplate ?? "";
  const token =
    flow.slackAccessToken ??
    (
      await db.slack.findFirst({
        where: { userId: flow.userId },
        select: { slackAccessToken: true },
      })
    )?.slackAccessToken;
  const channels = flow.slackChannels ?? [];

  if (!token) throw new Error("Slack is not connected");
  if (!content) throw new Error("Slack message is empty");
  if (!channels.length) throw new Error("No Slack channels selected");

  for (const channel of channels) {
    const { data } = await axios.post(
      "https://slack.com/api/chat.postMessage",
      { channel, text: content },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json;charset=utf-8",
        },
      },
    );

    if (!data?.ok) {
      throw new Error(data?.error ?? "Slack rejected the message");
    }
  }
};

const createNotionPage = async (flow: Workflows) => {
  const notionConnection = flow.notionAccessToken
    ? null
    : await db.notion.findFirst({
        where: { userId: flow.userId },
        select: { accessToken: true, databaseId: true },
      });
  const accessToken = flow.notionAccessToken ?? notionConnection?.accessToken;
  const databaseId = flow.notionDbId ?? notionConnection?.databaseId;
  const content = resolveContent(flow.notionTemplate);

  if (!accessToken) throw new Error("Notion is not connected");
  if (!databaseId) throw new Error("No Notion database selected");
  if (!content) throw new Error("Notion page content is empty");

  const notion = new Client({ auth: accessToken });
  const database = await notion.databases.retrieve({
    database_id: databaseId,
  });

  const titleProperty = Object.entries(database.properties ?? {}).find(
    ([, property]) => property.type === "title",
  )?.[0];

  await notion.pages.create({
    parent: { database_id: databaseId },
    properties: {
      [titleProperty ?? "Name"]: {
        title: [{ text: { content } }],
      },
    } as never,
  });
};

const scheduleWait = async (flowId: string, remaining: string[]) => {
  const baseUrl = (
    process.env.NEXT_PUBLIC_URL || "http://localhost:3000"
  ).replace(/\/$/, "");
  const secret = process.env.CRON_SECRET ?? process.env.CRON_JOB_KEY ?? "";

  if (!secret) {
    throw new Error("CRON_SECRET is not configured");
  }

  await axios.put(
    "https://api.cron-job.org/jobs",
    {
      job: {
        url: `${baseUrl}/api/cron/wait?flow_id=${encodeURIComponent(
          flowId,
        )}&secret=${encodeURIComponent(secret)}`,
        enabled: true,
        schedule: {
          timezone: "UTC",
          expiresAt: Math.floor(Date.now() / 1000) + 60,
          hours: [-1],
          mdays: [-1],
          minutes: [-1],
          months: [-1],
          wdays: [-1],
        },
      },
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.CRON_JOB_KEY ?? ""}`,
        "Content-Type": "application/json",
      },
    },
  );

  return remaining;
};

const executeSteps = async (
  flow: Workflows,
  steps: string[],
): Promise<StepResult> => {
  const messages: string[] = [];

  for (let index = 0; index < steps.length; index++) {
    const step = steps[index];

    if (step === "Wait") {
      const remaining = steps.slice(index + 1);
      await scheduleWait(flow.id, remaining);
      return {
        scheduled: true,
        remaining,
        message: "Waiting for the scheduled step",
      };
    }

    switch (step) {
      case "Discord":
        await postDiscordMessage(flow.userId, flow.discordTemplate ?? "");
        messages.push("Discord");
        break;
      case "Slack":
        await postSlackMessages(flow);
        messages.push("Slack");
        break;
      case "Notion":
        await createNotionPage(flow);
        messages.push("Notion");
        break;
      case "Trigger":
      case "Google Drive":
        break;
      default:
        messages.push(`${step} (not supported yet)`);
    }
  }

  return {
    scheduled: false,
    remaining: [],
    message: messages.length
      ? `Ran ${messages.join(", ")}`
      : "No action steps found",
  };
};

export const chargeCredit = async (
  clerkId: string,
  credits: string | null,
  tier?: string | null,
) => {
  if (tier === "Unlimited" || credits === "Unlimited") return true;

  const current = Number.parseInt(credits ?? "0", 10);
  if (!Number.isFinite(current) || current <= 0) return false;

  const updated = await db.user.updateMany({
    where: { clerkId, credits: credits ?? "0" },
    data: { credits: String(current - 1) },
  });

  return updated.count > 0;
};

const writeRun = async (input: {
  workflowId: string;
  status: string;
  trigger: string;
  message: string;
  creditsUsed: number;
  startedAt: Date;
}) => {
  await db.workflowRun.create({
    data: {
      workflowId: input.workflowId,
      status: input.status,
      trigger: input.trigger,
      message: input.message.slice(0, 2000),
      creditsUsed: input.creditsUsed,
      startedAt: input.startedAt,
      finishedAt: new Date(),
    },
  });
};

export const runWorkflow = async (flow: Workflows, trigger: string) => {
  const startedAt = new Date();
  const steps = parsePath(flow.flowPath);

  if (!steps.some((step) => step !== "Trigger" && step !== "Google Drive")) {
    await writeRun({
      workflowId: flow.id,
      status: "skipped",
      trigger,
      message: "Workflow has no action steps",
      creditsUsed: 0,
      startedAt,
    });
    return;
  }

  const owner = await db.user.findUnique({
    where: { clerkId: flow.userId },
    select: { credits: true, tier: true },
  });
  const charged = await chargeCredit(
    flow.userId,
    owner?.credits ?? null,
    owner?.tier,
  );
  if (!charged) {
    await writeRun({
      workflowId: flow.id,
      status: "skipped",
      trigger,
      message: "Not enough credits",
      creditsUsed: 0,
      startedAt,
    });
    return;
  }

  try {
    const result = await executeSteps(flow, steps);

    if (result.scheduled) {
      await db.workflows.update({
        where: { id: flow.id },
        data: { cronPath: JSON.stringify(result.remaining) },
      });
    }

    await writeRun({
      workflowId: flow.id,
      status: result.scheduled ? "waiting" : "success",
      trigger,
      message: result.message,
      creditsUsed: 1,
      startedAt,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    await writeRun({
      workflowId: flow.id,
      status: "failed",
      trigger,
      message,
      creditsUsed: 1,
      startedAt,
    });
  }
};

export const resumeWorkflow = async (flowId: string) => {
  const flow = await db.workflows.findUnique({ where: { id: flowId } });
  if (!flow) return { ok: false, message: "Workflow not found" };

  const steps = parsePath(flow.cronPath);
  if (!steps.length) {
    return { ok: false, message: "Nothing to resume" };
  }

  const startedAt = new Date();

  try {
    const result = await executeSteps(flow, steps);
    await db.workflows.update({
      where: { id: flow.id },
      data: { cronPath: result.scheduled ? JSON.stringify(result.remaining) : null },
    });
    await writeRun({
      workflowId: flow.id,
      status: result.scheduled ? "waiting" : "success",
      trigger: "Wait",
      message: result.message,
      creditsUsed: 0,
      startedAt,
    });
    return { ok: true, message: result.message };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    await writeRun({
      workflowId: flow.id,
      status: "failed",
      trigger: "Wait",
      message,
      creditsUsed: 0,
      startedAt,
    });
    return { ok: false, message };
  }
};
