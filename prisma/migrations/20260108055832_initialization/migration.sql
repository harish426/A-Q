-- CreateTable
CREATE TABLE "AdminUser" (
    "id" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AdminUser_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TireListing" (
    "id" TEXT NOT NULL,
    "width" INTEGER NOT NULL,
    "aspect" INTEGER NOT NULL,
    "diameter" INTEGER NOT NULL,
    "brand" TEXT NOT NULL,
    "model" TEXT NOT NULL,
    "condition" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "installedPriceBeforeTax" DOUBLE PRECISION NOT NULL,
    "basePrice" DOUBLE PRECISION,
    "installFee" DOUBLE PRECISION,
    "quantity" INTEGER NOT NULL DEFAULT 1,
    "notes" TEXT,
    "images" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TireListing_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WheelListing" (
    "id" TEXT NOT NULL,
    "diameter" INTEGER NOT NULL,
    "width" DOUBLE PRECISION NOT NULL,
    "boltPattern" TEXT NOT NULL,
    "brand" TEXT NOT NULL,
    "model" TEXT NOT NULL,
    "finish" TEXT NOT NULL,
    "condition" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'ACTIVE',
    "price" DOUBLE PRECISION NOT NULL,
    "quantity" INTEGER NOT NULL DEFAULT 4,
    "images" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "WheelListing_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "TireListing_width_aspect_diameter_status_idx" ON "TireListing"("width", "aspect", "diameter", "status");

-- CreateIndex
CREATE INDEX "TireListing_installedPriceBeforeTax_idx" ON "TireListing"("installedPriceBeforeTax");

-- CreateIndex
CREATE INDEX "TireListing_brand_idx" ON "TireListing"("brand");

-- CreateIndex
CREATE INDEX "WheelListing_diameter_width_boltPattern_status_idx" ON "WheelListing"("diameter", "width", "boltPattern", "status");

-- CreateIndex
CREATE INDEX "WheelListing_brand_idx" ON "WheelListing"("brand");
