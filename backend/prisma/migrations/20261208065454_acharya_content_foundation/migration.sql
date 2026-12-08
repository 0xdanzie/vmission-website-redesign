-- CreateTable
CREATE TABLE `acharyas` (
    `id` CHAR(36) NOT NULL,
    `slug` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `honorific` VARCHAR(100) NULL,
    `role` VARCHAR(150) NULL,
    `short_bio` TEXT NULL,
    `full_bio` LONGTEXT NULL,
    `lineage` VARCHAR(255) NULL,
    `is_founder` BOOLEAN NOT NULL DEFAULT false,
    `verification_state` VARCHAR(80) NULL,
    `archival_notice` TEXT NULL,
    `is_published` BOOLEAN NOT NULL DEFAULT false,
    `sort_order` INTEGER NOT NULL DEFAULT 0,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `acharyas_slug_key`(`slug`),
    INDEX `acharyas_is_published_sort_order_idx`(`is_published`, `sort_order`),
    INDEX `acharyas_name_idx`(`name`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `acharya_milestones` (
    `id` CHAR(36) NOT NULL,
    `acharya_id` CHAR(36) NOT NULL,
    `year` INTEGER NULL,
    `title` VARCHAR(191) NOT NULL,
    `description` TEXT NULL,
    `sort_order` INTEGER NOT NULL DEFAULT 0,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    INDEX `acharya_milestones_acharya_id_sort_order_idx`(`acharya_id`, `sort_order`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `acharya_media` (
    `acharya_id` CHAR(36) NOT NULL,
    `media_asset_id` CHAR(36) NOT NULL,
    `media_role` VARCHAR(50) NOT NULL DEFAULT 'GALLERY',
    `sort_order` INTEGER NOT NULL DEFAULT 0,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `acharya_media_media_asset_id_idx`(`media_asset_id`),
    INDEX `acharya_media_acharya_id_media_role_sort_order_idx`(`acharya_id`, `media_role`, `sort_order`),
    PRIMARY KEY (`acharya_id`, `media_asset_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `acharya_milestones` ADD CONSTRAINT `acharya_milestones_acharya_id_fkey` FOREIGN KEY (`acharya_id`) REFERENCES `acharyas`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `acharya_media` ADD CONSTRAINT `acharya_media_acharya_id_fkey` FOREIGN KEY (`acharya_id`) REFERENCES `acharyas`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `acharya_media` ADD CONSTRAINT `acharya_media_media_asset_id_fkey` FOREIGN KEY (`media_asset_id`) REFERENCES `media_assets`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
