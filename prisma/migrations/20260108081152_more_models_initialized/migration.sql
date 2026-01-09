/*
  Warnings:

  - Added the required column `switch` to the `Offer` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "ServiceOffer" DROP CONSTRAINT "ServiceOffer_offerId_fkey";

-- AlterTable
ALTER TABLE "Offer" ADD COLUMN     "switch" BOOLEAN NOT NULL;

-- AlterTable
ALTER TABLE "ServiceOffer" ALTER COLUMN "offerId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "ServiceOffer" ADD CONSTRAINT "ServiceOffer_offerId_fkey" FOREIGN KEY ("offerId") REFERENCES "Offer"("id") ON DELETE SET NULL ON UPDATE CASCADE;
