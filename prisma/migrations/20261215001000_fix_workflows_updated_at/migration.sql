-- Prisma's @updatedAt is handled by the client, so the database column should
-- not have a DEFAULT. The hardening migration added one while backfilling.
ALTER TABLE "Workflows" ALTER COLUMN "updatedAt" DROP DEFAULT;
