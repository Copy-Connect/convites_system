-- AlterTable
ALTER TABLE `Order` ADD COLUMN `notifyRsvps` BOOLEAN NOT NULL DEFAULT true,
    ADD COLUMN `rsvpNotifiedAt` DATETIME(3) NULL,
    ADD COLUMN `rsvpsSeenAt` DATETIME(3) NULL;

-- AlterTable
ALTER TABLE `Rsvp` ADD COLUMN `attending` BOOLEAN NOT NULL DEFAULT true,
    MODIFY `age` INTEGER NULL;
