-- Seed ShopSettings
INSERT INTO ShopSettings (id, defaultInstallFee, primaryPhone, wheelRepairPhone, archiveOrDeleteOnReplace)
VALUES (1, 20.0, '314-351-3377', '314-351-3377', 'ARCHIVE')
ON CONFLICT(id) DO NOTHING;

-- Seed TireListings
INSERT INTO TireListing (id, width, aspect, diameter, brand, model, condition, status, installedPriceBeforeTax, images, createdAt, updatedAt)
VALUES 
('tire-1', 225, 65, 17, 'Michelin', 'Defender2', 'NEW', 'ACTIVE', 165.0, '["/placeholder-tier-1.jpg"]', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('tire-2', 205, 55, 16, 'Goodyear', 'Assurance', 'USED', 'ACTIVE', 85.0, '["/placeholder-tier-2.jpg"]', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('tire-3', 265, 70, 17, 'BFGoodrich', 'KO2', 'NEW', 'ACTIVE', 280.0, '["/placeholder-tier-3.jpg"]', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);
