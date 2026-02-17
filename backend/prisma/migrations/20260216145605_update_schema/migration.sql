-- AlterTable
ALTER TABLE "Tournament" ADD COLUMN     "winnerId" TEXT,
ALTER COLUMN "maxPlayers" SET DEFAULT 4;
