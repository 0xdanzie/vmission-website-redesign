-- CreateTable
CREATE TABLE `donations` (
    `id` CHAR(36) NOT NULL,
    `donor_name` TEXT NOT NULL,
    `donor_email` VARCHAR(320) NULL,
    `donor_phone` VARCHAR(50) NULL,
    `donor_pan` VARCHAR(20) NULL,
    `category` TEXT NOT NULL,
    `amount` DECIMAL(18, 2) NOT NULL,
    `method` VARCHAR(50) NOT NULL,
    `utr_number` VARCHAR(191) NOT NULL,
    `verification_status` VARCHAR(30) NOT NULL DEFAULT 'Pending',
    `receipt_status` VARCHAR(30) NOT NULL DEFAULT 'Pending',
    `tx_date` DATE NOT NULL DEFAULT (CURRENT_DATE),
    `notes` LONGTEXT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    INDEX `donations_verification_status_created_at_idx`(`verification_status`, `created_at`),
    INDEX `donations_receipt_status_idx`(`receipt_status`),
    INDEX `donations_created_at_idx`(`created_at`),
    INDEX `donations_tx_date_idx`(`tx_date`),
    INDEX `donations_donor_email_idx`(`donor_email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
