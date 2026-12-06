-- CreateTable
CREATE TABLE "live_directives" (
    "id" TEXT NOT NULL,
    "liveId" TEXT NOT NULL,
    "authorId" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "live_directives_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "live_directives_liveId_createdAt_idx" ON "live_directives"("liveId", "createdAt");

-- AddForeignKey
ALTER TABLE "live_directives" ADD CONSTRAINT "live_directives_liveId_fkey" FOREIGN KEY ("liveId") REFERENCES "lives"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "live_directives" ADD CONSTRAINT "live_directives_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "accounts"("id") ON DELETE CASCADE ON UPDATE CASCADE;
