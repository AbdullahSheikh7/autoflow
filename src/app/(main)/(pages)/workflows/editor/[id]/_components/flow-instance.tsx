"use client";

import { Button } from "@/components/ui/button";
import { Editor } from "@/providers/editor-provider";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import {
  onCreateNodesEdges,
  onFlowPublish,
} from "../_actions/workflow-connections";
import { EditorCanvasTypes } from "@/lib/types";

type Props = {
  id: string;
  edges: Editor["edges"];
  nodes: Editor["elements"];
  children: React.ReactNode;
};

const FlowInstance = ({ id, children, edges, nodes }: Props) => {
  const [isFlow, setIsFlow] = useState<EditorCanvasTypes[]>([]);

  const buildFlow = useCallback(() => {
    const connectedEdges = edges.map((edge) => edge.target);
    const start = nodes.find(
      (node) => node.type === "Google Drive" || node.type === "Trigger",
    );

    // Without a trigger, keep the legacy node-order behaviour.
    if (!start) {
      return nodes
        .filter((node) => connectedEdges.includes(node.id))
        .map((node) => node.type);
    }

    const outgoing = new Map<string, string[]>();
    edges.forEach((edge) => {
      outgoing.set(edge.source, [
        ...(outgoing.get(edge.source) ?? []),
        edge.target,
      ]);
    });

    const flows: EditorCanvasTypes[] = [];
    const seen = new Set<string>();
    const queue = [...(outgoing.get(start.id) ?? [])];

    // Walk the chain from the trigger, preserving the order set in the editor.
    while (queue.length) {
      const nodeId = queue.shift()!;
      if (seen.has(nodeId)) continue;
      seen.add(nodeId);

      const node = nodes.find((item) => item.id === nodeId);
      if (!node) continue;

      if (node.type !== "Trigger" && node.type !== "Google Drive") {
        flows.push(node.type);
      }
      queue.push(...(outgoing.get(nodeId) ?? []));
    }

    return flows;
  }, [edges, nodes]);

  useEffect(() => {
    setIsFlow(buildFlow());
  }, [buildFlow]);

  const saveFlow = useCallback(async () => {
    const flow = await onCreateNodesEdges(
      id,
      JSON.stringify(nodes),
      JSON.stringify(edges),
      JSON.stringify(buildFlow()),
    );
    return flow;
  }, [id, nodes, edges, buildFlow]);

  const onFlowAutomation = useCallback(async () => {
    try {
      const flow = await saveFlow();
      if (flow) toast.message(flow.message);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not save workflow",
      );
    }
  }, [saveFlow]);

  const onPublishWorkflow = useCallback(async () => {
    try {
      await saveFlow();
      const response = await onFlowPublish(id, true);
      if (response) toast.message(response);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not publish workflow",
      );
    }
  }, [id, saveFlow]);

  return (
    <div className="flex flex-col gap-2 h-full">
      <div className="flex gap-3 p-4">
        <Button onClick={onFlowAutomation} disabled={!isFlow.length}>
          Save
        </Button>
        <Button onClick={onPublishWorkflow} disabled={!isFlow.length}>
          Publish
        </Button>
      </div>
      {children}
    </div>
  );
};

export default FlowInstance;
