-- CreateTable
CREATE TABLE `pages` (
    `id` CHAR(36) NOT NULL,
    `route_path` VARCHAR(500) NOT NULL,
    `title` VARCHAR(255) NOT NULL,
    `template` VARCHAR(100) NOT NULL DEFAULT 'STANDARD',
    `description` TEXT NULL,
    `seo_title` VARCHAR(255) NULL,
    `seo_description` VARCHAR(500) NULL,
    `og_image_url` VARCHAR(1000) NULL,
    `is_system_page` BOOLEAN NOT NULL DEFAULT false,
    `is_published` BOOLEAN NOT NULL DEFAULT false,
    `sort_order` INTEGER NOT NULL DEFAULT 0,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `pages_route_path_key`(`route_path`),
    INDEX `pages_is_published_sort_order_idx`(`is_published`, `sort_order`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `page_sections` (
    `id` CHAR(36) NOT NULL,
    `page_id` CHAR(36) NOT NULL,
    `section_key` VARCHAR(191) NOT NULL,
    `section_type` VARCHAR(100) NOT NULL,
    `title` VARCHAR(255) NULL,
    `subtitle` VARCHAR(500) NULL,
    `content` JSON NULL,
    `settings` JSON NULL,
    `is_enabled` BOOLEAN NOT NULL DEFAULT true,
    `sort_order` INTEGER NOT NULL DEFAULT 0,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    INDEX `page_sections_page_id_is_enabled_sort_order_idx`(`page_id`, `is_enabled`, `sort_order`),
    INDEX `page_sections_section_type_idx`(`section_type`),
    UNIQUE INDEX `page_sections_page_id_section_key_key`(`page_id`, `section_key`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `page_section_media` (
    `page_section_id` CHAR(36) NOT NULL,
    `media_asset_id` CHAR(36) NOT NULL,
    `media_role` VARCHAR(80) NOT NULL DEFAULT 'CONTENT',
    `sort_order` INTEGER NOT NULL DEFAULT 0,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `page_section_media_media_asset_id_idx`(`media_asset_id`),
    PRIMARY KEY (`page_section_id`, `media_asset_id`, `media_role`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `page_section_teachings` (
    `page_section_id` CHAR(36) NOT NULL,
    `teaching_id` CHAR(36) NOT NULL,
    `sort_order` INTEGER NOT NULL DEFAULT 0,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `page_section_teachings_teaching_id_idx`(`teaching_id`),
    PRIMARY KEY (`page_section_id`, `teaching_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `page_section_events` (
    `page_section_id` CHAR(36) NOT NULL,
    `event_id` CHAR(36) NOT NULL,
    `sort_order` INTEGER NOT NULL DEFAULT 0,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `page_section_events_event_id_idx`(`event_id`),
    PRIMARY KEY (`page_section_id`, `event_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `page_section_publications` (
    `page_section_id` CHAR(36) NOT NULL,
    `publication_id` CHAR(36) NOT NULL,
    `sort_order` INTEGER NOT NULL DEFAULT 0,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `page_section_publications_publication_id_idx`(`publication_id`),
    PRIMARY KEY (`page_section_id`, `publication_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `page_sections` ADD CONSTRAINT `page_sections_page_id_fkey` FOREIGN KEY (`page_id`) REFERENCES `pages`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `page_section_media` ADD CONSTRAINT `page_section_media_page_section_id_fkey` FOREIGN KEY (`page_section_id`) REFERENCES `page_sections`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `page_section_media` ADD CONSTRAINT `page_section_media_media_asset_id_fkey` FOREIGN KEY (`media_asset_id`) REFERENCES `media_assets`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `page_section_teachings` ADD CONSTRAINT `page_section_teachings_page_section_id_fkey` FOREIGN KEY (`page_section_id`) REFERENCES `page_sections`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `page_section_teachings` ADD CONSTRAINT `page_section_teachings_teaching_id_fkey` FOREIGN KEY (`teaching_id`) REFERENCES `teachings`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `page_section_events` ADD CONSTRAINT `page_section_events_page_section_id_fkey` FOREIGN KEY (`page_section_id`) REFERENCES `page_sections`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `page_section_events` ADD CONSTRAINT `page_section_events_event_id_fkey` FOREIGN KEY (`event_id`) REFERENCES `events`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `page_section_publications` ADD CONSTRAINT `page_section_publications_page_section_id_fkey` FOREIGN KEY (`page_section_id`) REFERENCES `page_sections`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `page_section_publications` ADD CONSTRAINT `page_section_publications_publication_id_fkey` FOREIGN KEY (`publication_id`) REFERENCES `publications`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
