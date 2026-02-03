-- CreateEnum
CREATE TYPE "Style" AS ENUM ('POP_ART', 'FESTIVAL_DAY', 'FESTIVAL_NIGHT');

-- CreateEnum
CREATE TYPE "Format" AS ENUM ('SQUARE', 'PORTRAIT');

-- CreateTable
CREATE TABLE "Campaign" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "productName" TEXT NOT NULL,
    "price" DOUBLE PRECISION NOT NULL,
    "style" "Style" NOT NULL,
    "format" "Format" NOT NULL,
    "metadata" JSONB NOT NULL DEFAULT '{}',
    "generatedContent" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Campaign_pkey" PRIMARY KEY ("id")
);
