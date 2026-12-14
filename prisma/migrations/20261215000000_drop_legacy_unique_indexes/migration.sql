-- Existing databases created with `prisma db push` store these uniqueness
-- rules as standalone unique indexes, which `DROP CONSTRAINT` does not remove.
DROP INDEX IF EXISTS "Connections_type_key";
DROP INDEX IF EXISTS "DiscordWebhook_channelId_key";
DROP INDEX IF EXISTS "DiscordWebhook_webhookId_key";
DROP INDEX IF EXISTS "DiscordWebhook_url_key";
DROP INDEX IF EXISTS "Slack_authedUserToken_key";
DROP INDEX IF EXISTS "Slack_slackAccessToken_key";
DROP INDEX IF EXISTS "Notion_accessToken_key";
DROP INDEX IF EXISTS "Notion_workspaceId_key";
DROP INDEX IF EXISTS "Notion_databaseId_key";
DROP INDEX IF EXISTS "Notion_workspaceName_key";
DROP INDEX IF EXISTS "Notion_workspaceIcon_key";
