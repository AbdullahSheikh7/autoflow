-- Baseline schema for AutoFlow.
-- Written with IF NOT EXISTS so it can also be applied to databases that were
-- previously created with `prisma db push`.

CREATE TABLE IF NOT EXISTS "User" (
  "id" SERIAL NOT NULL,
  "clerkId" TEXT NOT NULL,
  "name" TEXT,
  "email" TEXT NOT NULL,
  "profileImage" TEXT,
  "tier" TEXT DEFAULT 'Free',
  "credits" TEXT DEFAULT '10',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  "creditsResetAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "localGoogleId" TEXT,
  "googleResourceId" TEXT,
  "googleChannelToken" TEXT,
  "googleChannelExpiresAt" TIMESTAMP(3),
  CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "User_clerkId_key" ON "User"("clerkId");
CREATE UNIQUE INDEX IF NOT EXISTS "User_email_key" ON "User"("email");
CREATE UNIQUE INDEX IF NOT EXISTS "User_localGoogleId_key" ON "User"("localGoogleId");
CREATE UNIQUE INDEX IF NOT EXISTS "User_googleResourceId_key" ON "User"("googleResourceId");

CREATE TABLE IF NOT EXISTS "LocalGoogleCredential" (
  "id" TEXT NOT NULL,
  "accessToken" TEXT NOT NULL,
  "folderId" TEXT,
  "pageToken" TEXT,
  "channelId" TEXT NOT NULL,
  "subscribed" BOOLEAN NOT NULL DEFAULT false,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  "userId" INTEGER NOT NULL,
  CONSTRAINT "LocalGoogleCredential_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "LocalGoogleCredential_accessToken_key" ON "LocalGoogleCredential"("accessToken");
CREATE UNIQUE INDEX IF NOT EXISTS "LocalGoogleCredential_channelId_key" ON "LocalGoogleCredential"("channelId");
CREATE UNIQUE INDEX IF NOT EXISTS "LocalGoogleCredential_userId_key" ON "LocalGoogleCredential"("userId");

CREATE TABLE IF NOT EXISTS "DiscordWebhook" (
  "id" TEXT NOT NULL,
  "webhookId" TEXT NOT NULL,
  "url" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "guildName" TEXT NOT NULL,
  "guildId" TEXT NOT NULL,
  "channelId" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  CONSTRAINT "DiscordWebhook_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "DiscordWebhook_userId_idx" ON "DiscordWebhook"("userId");

CREATE TABLE IF NOT EXISTS "Slack" (
  "id" TEXT NOT NULL,
  "appId" TEXT NOT NULL,
  "authedUserId" TEXT NOT NULL,
  "authedUserToken" TEXT NOT NULL,
  "slackAccessToken" TEXT NOT NULL,
  "botUserId" TEXT NOT NULL,
  "teamId" TEXT NOT NULL,
  "teamName" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  CONSTRAINT "Slack_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "Slack_userId_idx" ON "Slack"("userId");

CREATE TABLE IF NOT EXISTS "Notion" (
  "id" TEXT NOT NULL,
  "accessToken" TEXT NOT NULL,
  "workspaceId" TEXT NOT NULL,
  "databaseId" TEXT NOT NULL,
  "workspaceName" TEXT NOT NULL,
  "workspaceIcon" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  CONSTRAINT "Notion_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "Notion_userId_idx" ON "Notion"("userId");

CREATE TABLE IF NOT EXISTS "Connections" (
  "id" TEXT NOT NULL,
  "type" TEXT NOT NULL,
  "discordWebhookId" TEXT,
  "notionId" TEXT,
  "slackId" TEXT,
  "userId" TEXT,
  CONSTRAINT "Connections_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "Connections_userId_type_key" ON "Connections"("userId", "type");
CREATE INDEX IF NOT EXISTS "Connections_userId_idx" ON "Connections"("userId");

CREATE TABLE IF NOT EXISTS "Workflows" (
  "id" TEXT NOT NULL,
  "nodes" TEXT,
  "edges" TEXT,
  "name" TEXT NOT NULL,
  "discordTemplate" TEXT,
  "notionTemplate" TEXT,
  "slackTemplate" TEXT,
  "slackChannels" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "slackAccessToken" TEXT,
  "notionAccessToken" TEXT,
  "notionDbId" TEXT,
  "flowPath" TEXT,
  "cronPath" TEXT,
  "publish" BOOLEAN DEFAULT false,
  "publishedAt" TIMESTAMP(3),
  "description" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  "userId" TEXT NOT NULL,
  CONSTRAINT "Workflows_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "Workflows_userId_idx" ON "Workflows"("userId");

CREATE TABLE IF NOT EXISTS "WorkflowRun" (
  "id" TEXT NOT NULL,
  "workflowId" TEXT NOT NULL,
  "status" TEXT NOT NULL,
  "trigger" TEXT,
  "message" TEXT,
  "creditsUsed" INTEGER NOT NULL DEFAULT 0,
  "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "finishedAt" TIMESTAMP(3),
  CONSTRAINT "WorkflowRun_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "WorkflowRun_workflowId_idx" ON "WorkflowRun"("workflowId");
CREATE INDEX IF NOT EXISTS "WorkflowRun_startedAt_idx" ON "WorkflowRun"("startedAt");

-- Foreign keys are added separately so that pre-existing db-push databases
-- without this migration history do not fail if a constraint already exists.
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'LocalGoogleCredential_userId_fkey') THEN
    ALTER TABLE "LocalGoogleCredential" ADD CONSTRAINT "LocalGoogleCredential_userId_fkey"
      FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'DiscordWebhook_userId_fkey') THEN
    ALTER TABLE "DiscordWebhook" ADD CONSTRAINT "DiscordWebhook_userId_fkey"
      FOREIGN KEY ("userId") REFERENCES "User"("clerkId") ON DELETE RESTRICT ON UPDATE CASCADE;
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'Slack_userId_fkey') THEN
    ALTER TABLE "Slack" ADD CONSTRAINT "Slack_userId_fkey"
      FOREIGN KEY ("userId") REFERENCES "User"("clerkId") ON DELETE RESTRICT ON UPDATE CASCADE;
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'Notion_userId_fkey') THEN
    ALTER TABLE "Notion" ADD CONSTRAINT "Notion_userId_fkey"
      FOREIGN KEY ("userId") REFERENCES "User"("clerkId") ON DELETE RESTRICT ON UPDATE CASCADE;
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'Connections_discordWebhookId_fkey') THEN
    ALTER TABLE "Connections" ADD CONSTRAINT "Connections_discordWebhookId_fkey"
      FOREIGN KEY ("discordWebhookId") REFERENCES "DiscordWebhook"("id") ON DELETE SET NULL ON UPDATE CASCADE;
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'Connections_notionId_fkey') THEN
    ALTER TABLE "Connections" ADD CONSTRAINT "Connections_notionId_fkey"
      FOREIGN KEY ("notionId") REFERENCES "Notion"("id") ON DELETE SET NULL ON UPDATE CASCADE;
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'Connections_slackId_fkey') THEN
    ALTER TABLE "Connections" ADD CONSTRAINT "Connections_slackId_fkey"
      FOREIGN KEY ("slackId") REFERENCES "Slack"("id") ON DELETE SET NULL ON UPDATE CASCADE;
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'Connections_userId_fkey') THEN
    ALTER TABLE "Connections" ADD CONSTRAINT "Connections_userId_fkey"
      FOREIGN KEY ("userId") REFERENCES "User"("clerkId") ON DELETE SET NULL ON UPDATE CASCADE;
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'Workflows_userId_fkey') THEN
    ALTER TABLE "Workflows" ADD CONSTRAINT "Workflows_userId_fkey"
      FOREIGN KEY ("userId") REFERENCES "User"("clerkId") ON DELETE RESTRICT ON UPDATE CASCADE;
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'WorkflowRun_workflowId_fkey') THEN
    ALTER TABLE "WorkflowRun" ADD CONSTRAINT "WorkflowRun_workflowId_fkey"
      FOREIGN KEY ("workflowId") REFERENCES "Workflows"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
END $$;
