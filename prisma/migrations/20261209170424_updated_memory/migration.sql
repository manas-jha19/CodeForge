/*
  Warnings:

  - Made the column `status` on table `TestCasesResult` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "TestCasesResult" ADD COLUMN     "memory" TEXT,
ALTER COLUMN "status" SET NOT NULL,
ALTER COLUMN "time" DROP NOT NULL;
