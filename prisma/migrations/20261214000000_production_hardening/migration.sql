-- Production hardening migration.
-- Safe to run against databases previously created with `prisma db push`.

-- 1. Multi-tenant connection uniqueness -------------------------------------
ALTER TABLE "Connections" DROP CONSTRAINT IF EXISTS "Connections_type_key";
ALTER TABLE "DiscordWebhook" DROP CONSTRAINT IF EXISTS "DiscordWebhook_channelId_key";
ALTER TABLE "DiscordWebhook" DROP CONSTRAINT IF EXISTS "DiscordWebhook_webhookId_key";
ALTER TABLE "DiscordWebhook" DROP CONSTRAINT IF EXISTS "DiscordWebhook_url_key";
ALTER TABLE "Slack" DROP CONSTRAINT IF EXISTS "Slack_authedUserToken_key";
ALTER TABLE "Slack" DROP CONSTRAINT IF EXISTS "Slack_slackAccessToken_key";
ALTER TABLE "Notion" DROP CONSTRAINT IF EXISTS "Notion_accessToken_key";
ALTER TABLE "Notion" DROP CONSTRAINT IF EXISTS "Notion_workspaceId_key";
ALTER TABLE "Notion" DROP CONSTRAINT IF EXISTS "Notion_databaseId_key";
ALTER TABLE "Notion" DROP CONSTRAINT IF EXISTS "Notion_workspaceName_key";
ALTER TABLE "Notion" DROP CONSTRAINT IF EXISTS "Notion_workspaceIcon_key";

CREATE UNIQUE INDEX IF NOT EXISTS "Connections_userId_type_key"
  ON "Connections"("userId", "type");
CREATE INDEX IF NOT EXISTS "Connections_userId_idx" ON "Connections"("userId");
CREATE INDEX IF NOT EXISTS "DiscordWebhook_userId_idx" ON "DiscordWebhook"("userId");
CREATE INDEX IF NOT EXISTS "Slack_userId_idx" ON "Slack"("userId");
CREATE INDEX IF NOT EXISTS "Notion_userId_idx" ON "Notion"("userId");
CREATE INDEX IF NOT EXISTS "Workflows_userId_idx" ON "Workflows"("userId");

-- 2. User channel tracking + monthly credit reset ---------------------------
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "creditsResetAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "googleChannelToken" TEXT;
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "googleChannelExpiresAt" TIMESTAMP(3);

-- 3. Workflow metadata ------------------------------------------------------
ALTER TABLE "Workflows" ADD COLUMN IF NOT EXISTS "publishedAt" TIMESTAMP(3);
ALTER TABLE "Workflows" ADD COLUMN IF NOT EXISTS "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;
ALTER TABLE "Workflows" ADD COLUMN IF NOT EXISTS "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- 4. Workflow run log -------------------------------------------------------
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

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'WorkflowRun_workflowId_fkey'
  ) THEN
    ALTER TABLE "WorkflowRun"
      ADD CONSTRAINT "WorkflowRun_workflowId_fkey"
      FOREIGN KEY ("workflowId") REFERENCES "Workflows"("id")
      ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
END $$;
