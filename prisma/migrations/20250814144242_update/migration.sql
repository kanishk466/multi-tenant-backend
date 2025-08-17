/*
  Warnings:

  - You are about to drop the `MetadataFeature` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `MetadataModule` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `MetadataPermission` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `MetadataSubModule` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `ModuleMetadataMap` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."MetadataFeature" DROP CONSTRAINT "MetadataFeature_subModuleId_fkey";

-- DropForeignKey
ALTER TABLE "public"."MetadataPermission" DROP CONSTRAINT "MetadataPermission_featureId_fkey";

-- DropForeignKey
ALTER TABLE "public"."MetadataSubModule" DROP CONSTRAINT "MetadataSubModule_moduleId_fkey";

-- DropForeignKey
ALTER TABLE "public"."ModuleMetadataMap" DROP CONSTRAINT "ModuleMetadataMap_metadataId_fkey";

-- DropForeignKey
ALTER TABLE "public"."ModuleMetadataMap" DROP CONSTRAINT "ModuleMetadataMap_moduleId_fkey";

-- DropTable
DROP TABLE "public"."MetadataFeature";

-- DropTable
DROP TABLE "public"."MetadataModule";

-- DropTable
DROP TABLE "public"."MetadataPermission";

-- DropTable
DROP TABLE "public"."MetadataSubModule";

-- DropTable
DROP TABLE "public"."ModuleMetadataMap";
