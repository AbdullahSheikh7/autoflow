"use server";

import { db } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";

const requireWorkflowOwner = async (flowId: string) => {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const workflow = await db.workflows.findFirst({
    where: { id: flowId, userId },
    select: { id: true },
  });

  if (!workflow) throw new Error("Workflow not found");
  return workflow.id;
};

export const onCreateNodesEdges = async (
  flowId: string,
  nodes: string,
  edges: string,
  flowPath: string,
) => {
  const workflowId = await requireWorkflowOwner(flowId);

  // Ensure malformed payloads are not persisted.
  JSON.parse(nodes);
  JSON.parse(edges);
  JSON.parse(flowPath);

  const flow = await db.workflows.update({
    where: { id: workflowId },
    data: {
      nodes,
      edges,
      flowPath,
    },
  });

  if (flow) return { message: "Flow saved" };
};

export const onFlowPublish = async (workflowId: string, state: boolean) => {
  const id = await requireWorkflowOwner(workflowId);

  const published = await db.workflows.update({
    where: { id },
    data: {
      publish: state,
      publishedAt: state ? new Date() : null,
    },
  });

  if (published.publish) return "Workflow published";
  return "Workflow unpublished";
};
