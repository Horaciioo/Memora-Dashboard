-- CreateEnum
CREATE TYPE "AbsenceKind" AS ENUM ('PARTIAL', 'FULL');

-- CreateEnum
CREATE TYPE "AbsenceTheme" AS ENUM ('CHRISTMAS', 'CLASSIC');

-- AlterTable
ALTER TABLE "absences" ADD COLUMN     "kind" "AbsenceKind" NOT NULL DEFAULT 'FULL',
ADD COLUMN     "theme" "AbsenceTheme" NOT NULL DEFAULT 'CLASSIC';
