-- CreateTable
CREATE TABLE "intelligence_conversations" (
    "id" TEXT NOT NULL,
    "accountId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "turns" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "intelligence_conversations_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "intelligence_conversations_accountId_updatedAt_idx" ON "intelligence_conversations"("accountId", "updatedAt");

-- AddForeignKey
ALTER TABLE "intelligence_conversations" ADD CONSTRAINT "intelligence_conversations_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES "accounts"("id") ON DELETE CASCADE ON UPDATE CASCADE;
