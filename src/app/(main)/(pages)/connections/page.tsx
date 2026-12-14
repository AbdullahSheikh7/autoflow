import { CONNECTIONS } from "@/lib/constant";
import React from "react";
import ConnectionCard from "./_components/connection-card";
import { currentUser } from "@clerk/nextjs/server";
import { getUserData } from "./_actions/get-user";
import { ConnectionTypes } from "@/lib/types";

type Props = {
  searchParams?: Promise<{ connected?: string; error?: string }>;
};

const Connections = async ({ searchParams }: Props) => {
  const { connected, error } = (await searchParams) ?? {};

  const user = await currentUser();
  if (!user) return null;

  const userInfo = await getUserData();

  const connections: Record<ConnectionTypes, boolean> = {
    Discord: false,
    Notion: false,
    Slack: false,
    "Google Drive": Boolean(userInfo?.googleResourceId),
  };

  userInfo?.connections.forEach((connection) => {
    const type = connection.type as ConnectionTypes;
    if (type in connections) connections[type] = true;
  });

  return (
    <div className="relative flex flex-col gap-4">
      <h1 className="sticky top-0 z-10 flex items-center justify-between border-b bg-background/50 p-6 text-4xl backdrop-blur-lg">
        Connections
      </h1>
      <div className="relative flex flex-col gap-4">
        <section className="flex flex-col gap-4 p-6 text-muted-foreground">
          {connected && (
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-300">
              {connected} connected successfully.
            </div>
          )}
          {error && (
            <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
              Could not connect {error}. Please try again.
            </div>
          )}
          Connect all your apps directly from here. You may need to reconnect
          these apps periodically to refresh access.
          {CONNECTIONS.map((connection) => (
            <ConnectionCard
              description={connection.description}
              icon={connection.image}
              title={connection.title}
              type={connection.title}
              connected={connections}
              key={connection.title}
            />
          ))}
        </section>
      </div>
    </div>
  );
};

export default Connections;
