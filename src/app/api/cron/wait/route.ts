import { NextRequest, NextResponse } from "next/server";
import { resumeWorkflow } from "@/lib/workflow-executor";

export const runtime = "nodejs";

export const GET = async (req: NextRequest) => {
  const expected = process.env.CRON_SECRET ?? process.env.CRON_JOB_KEY;
  const secret = req.nextUrl.searchParams.get("secret");

  if (!expected || secret !== expected) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const flowId = req.nextUrl.searchParams.get("flow_id");
  if (!flowId) {
    return NextResponse.json(
      { message: "flow_id is required" },
      { status: 400 },
    );
  }

  const result = await resumeWorkflow(flowId);
  return NextResponse.json(result, { status: result.ok ? 200 : 400 });
};
