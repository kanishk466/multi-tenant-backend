-- CreateTable
CREATE TABLE "public"."MetadataModule" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MetadataModule_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."MetadataSubModule" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "moduleId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MetadataSubModule_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."MetadataFeature" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "subModuleId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MetadataFeature_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."MetadataPermission" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "featureId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MetadataPermission_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."ModuleMetadataMap" (
    "id" TEXT NOT NULL,
    "moduleId" TEXT NOT NULL,
    "metadataId" TEXT NOT NULL,

    CONSTRAINT "ModuleMetadataMap_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "MetadataModule_key_key" ON "public"."MetadataModule"("key");

-- CreateIndex
CREATE UNIQUE INDEX "MetadataSubModule_key_key" ON "public"."MetadataSubModule"("key");

-- CreateIndex
CREATE UNIQUE INDEX "MetadataFeature_key_key" ON "public"."MetadataFeature"("key");

-- CreateIndex
CREATE UNIQUE INDEX "MetadataPermission_key_key" ON "public"."MetadataPermission"("key");

-- CreateIndex
CREATE INDEX "ModuleMetadataMap_moduleId_idx" ON "public"."ModuleMetadataMap"("moduleId");

-- CreateIndex
CREATE INDEX "ModuleMetadataMap_metadataId_idx" ON "public"."ModuleMetadataMap"("metadataId");

-- CreateIndex
CREATE UNIQUE INDEX "ModuleMetadataMap_moduleId_metadataId_key" ON "public"."ModuleMetadataMap"("moduleId", "metadataId");

-- AddForeignKey
ALTER TABLE "public"."MetadataSubModule" ADD CONSTRAINT "MetadataSubModule_moduleId_fkey" FOREIGN KEY ("moduleId") REFERENCES "public"."MetadataModule"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."MetadataFeature" ADD CONSTRAINT "MetadataFeature_subModuleId_fkey" FOREIGN KEY ("subModuleId") REFERENCES "public"."MetadataSubModule"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."MetadataPermission" ADD CONSTRAINT "MetadataPermission_featureId_fkey" FOREIGN KEY ("featureId") REFERENCES "public"."MetadataFeature"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ModuleMetadataMap" ADD CONSTRAINT "ModuleMetadataMap_moduleId_fkey" FOREIGN KEY ("moduleId") REFERENCES "public"."Module"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ModuleMetadataMap" ADD CONSTRAINT "ModuleMetadataMap_metadataId_fkey" FOREIGN KEY ("metadataId") REFERENCES "public"."MetadataModule"("id") ON DELETE CASCADE ON UPDATE CASCADE;
