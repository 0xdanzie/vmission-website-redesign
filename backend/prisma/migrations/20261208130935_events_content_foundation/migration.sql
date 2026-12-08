-- CreateTable
CREATE TABLE `events` (
    `id` CHAR(36) NOT NULL,
    `slug` VARCHAR(191) NULL,
    `canonical_id` VARCHAR(191) NULL,
    `title` VARCHAR(255) NOT NULL,
    `type` VARCHAR(100) NOT NULL,
    `entity_type` VARCHAR(100) NULL,
    `teacher` VARCHAR(191) NULL,
    `location` VARCHAR(255) NULL,
    `city` VARCHAR(150) NULL,
    `start_date` DATETIME(3) NULL,
    `end_date` DATETIME(3) NULL,
    `description` LONGTEXT NULL,
    `schedule` JSON NULL,
    `registration` TEXT NULL,
    `fee` VARCHAR(100) NULL,
    `is_past` BOOLEAN NOT NULL DEFAULT false,
    `is_archival` BOOLEAN NOT NULL DEFAULT false,
    `source_url` VARCHAR(1000) NULL,
    `is_published` BOOLEAN NOT NULL DEFAULT false,
    `featured_media_url` VARCHAR(1000) NULL,
    `local_image_path` VARCHAR(1000) NULL,
    `image_url` VARCHAR(1000) NULL,
    `source_post_id` VARCHAR(191) NULL,
    `sort_order` INTEGER NOT NULL DEFAULT 0,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `events_slug_key`(`slug`),
    INDEX `events_is_published_start_date_idx`(`is_published`, `start_date`),
    INDEX `events_type_is_published_idx`(`type`, `is_published`),
    INDEX `events_canonical_id_idx`(`canonical_id`),
    INDEX `events_source_post_id_idx`(`source_post_id`),
    INDEX `events_is_past_is_archival_idx`(`is_past`, `is_archival`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `event_media` (
    `event_id` CHAR(36) NOT NULL,
    `media_asset_id` CHAR(36) NOT NULL,
    `media_role` VARCHAR(50) NOT NULL DEFAULT 'GALLERY',
    `sort_order` INTEGER NOT NULL DEFAULT 0,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `event_media_media_asset_id_idx`(`media_asset_id`),
    INDEX `event_media_event_id_media_role_sort_order_idx`(`event_id`, `media_role`, `sort_order`),
    PRIMARY KEY (`event_id`, `media_asset_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `event_media` ADD CONSTRAINT `event_media_event_id_fkey` FOREIGN KEY (`event_id`) REFERENCES `events`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `event_media` ADD CONSTRAINT `event_media_media_asset_id_fkey` FOREIGN KEY (`media_asset_id`) REFERENCES `media_assets`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
