import { db } from "@/lib/db";
import { ensureMonthlyCredits } from "@/lib/credits";
import { runWorkflow } from "@/lib/workflow-executor";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export const POST = async (req: Request) => {
  const state = req.headers.get("x-goog-resource-state");
  const resourceId = req.headers.get("x-goog-resource-id");
  const channelToken = req.headers.get("x-goog-channel-token");

  // Google sends a one-off "sync" notification when the channel is created.
  if (state === "sync") {
    return NextResponse.json({ ok: true });
  }

  if (!resourceId) {
    return NextResponse.json(
      { message: "Missing Google resource id" },
      { status: 400 },
    );
  }

  const user = await db.user.findFirst({
    where: { googleResourceId: resourceId },
    select: {
      clerkId: true,
      googleChannelToken: true,
    },
  });

  // Unknown channels get a 200 so Google does not retry them forever.
  if (!user) {
    return NextResponse.json({ ok: true });
  }

  if (user.googleChannelToken && channelToken !== user.googleChannelToken) {
    return NextResponse.json(
      { message: "Invalid channel token" },
      { status: 403 },
    );
  }

  await ensureMonthlyCredits(user.clerkId);

  const workflows = await db.workflows.findMany({
    where: { userId: user.clerkId, publish: true },
  });

  // Run sequentially so credit updates cannot race each other.
  for (const flow of workflows) {
    await runWorkflow(flow, `Google Drive (${state ?? "change"})`);
  }

  return NextResponse.json(
    { message: "Flow completed", workflows: workflows.length },
    { status: 200 },
  );
};
