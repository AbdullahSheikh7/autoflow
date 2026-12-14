"use client";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { toast } from "sonner";
import { onFlowPublish } from "../editor/[id]/_actions/workflow-connections";

type Props = {
  name: string;
  description: string;
  id: string;
  publish: boolean | null;
};

const Workflow = ({ name, description, id, publish }: Props) => {
  const [isPublished, setIsPublished] = useState(Boolean(publish));

  const onPublishFlow = async (checked: boolean) => {
    setIsPublished(checked);
    try {
      const response = await onFlowPublish(id, checked);
      if (response) toast.message(response);
    } catch (error) {
      setIsPublished(!checked);
      toast.error(
        error instanceof Error ? error.message : "Could not update workflow",
      );
    }
  };

  return (
    <Card className="flex w-full flex-row items-center justify-between">
      <CardHeader className="w-full flex flex-col gap-4">
        <Link href={`/workflows/editor/${id}`}>
          <div className="flex flex-row gap-2">
            <Image
              src="/googleDrive.png"
              alt="Google Drive"
              height={30}
              width={30}
              className="object-contain"
            />
            <Image
              src="/notion.png"
              alt="Notion"
              height={30}
              width={30}
              className="object-contain"
            />
            <Image
              src="/discord.png"
              alt="Discord"
              height={30}
              width={30}
              className="object-contain"
            />
          </div>
          <div>
            <CardTitle className="text-lg">{name}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </div>
        </Link>
      </CardHeader>
      <div className="flex flex-col items-center gap-2 p-4">
        <Label htmlFor={`publish-${id}`} className="text-muted-foreground">
          {isPublished ? "On" : "Off"}
        </Label>
        <Switch
          id={`publish-${id}`}
          checked={isPublished}
          onCheckedChange={onPublishFlow}
        />
      </div>
    </Card>
  );
};

export default Workflow;
