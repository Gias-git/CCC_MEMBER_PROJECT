/*
  Warnings:

  - Added the required column `batch_number` to the `members` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "members" ADD COLUMN     "batch_number" INTEGER NOT NULL;
