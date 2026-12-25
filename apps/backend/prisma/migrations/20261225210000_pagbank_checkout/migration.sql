-- AlterTable
ALTER TABLE "Payment" ADD COLUMN "checkoutUrl" TEXT NOT NULL DEFAULT '';
ALTER TABLE "Payment" ADD COLUMN "expiresAt" DATETIME;
