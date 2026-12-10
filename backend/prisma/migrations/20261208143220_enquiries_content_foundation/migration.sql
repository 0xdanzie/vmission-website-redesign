-- CreateTable
CREATE TABLE `enquiries` (
    `id` CHAR(36) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `email` VARCHAR(320) NOT NULL,
    `phone` VARCHAR(50) NULL,
    `purpose` VARCHAR(191) NOT NULL,
    `message` LONGTEXT NOT NULL,
    `status` VARCHAR(30) NOT NULL DEFAULT 'New',
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    INDEX `enquiries_status_created_at_idx`(`status`, `created_at`),
    INDEX `enquiries_email_idx`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
