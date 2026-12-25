-- AlterTable
ALTER TABLE "Order" ADD COLUMN "giftListUrl" TEXT NOT NULL DEFAULT '';

-- CreateTable
CREATE TABLE "Gift" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "orderId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "url" TEXT NOT NULL DEFAULT '',
    "position" INTEGER NOT NULL,
    "claimedBy" TEXT,
    "claimToken" TEXT,
    "claimedAt" DATETIME,
    CONSTRAINT "Gift_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "Order" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE INDEX "Gift_orderId_position_idx" ON "Gift"("orderId", "position");
