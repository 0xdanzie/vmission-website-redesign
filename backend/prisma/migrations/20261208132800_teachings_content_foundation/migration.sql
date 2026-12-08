-- CreateTable
CREATE TABLE `teachings` (
    `id` CHAR(36) NOT NULL,
    `slug` VARCHAR(191) NULL,
    `title` VARCHAR(500) NOT NULL,
    `scripture` VARCHAR(255) NULL,
    `teacher` VARCHAR(191) NULL,
    `format` VARCHAR(80) NULL,
    `language` VARCHAR(100) NULL,
    `duration` VARCHAR(100) NULL,
    `description` LONGTEXT NULL,
    `topic` VARCHAR(255) NULL,
    `category` VARCHAR(100) NULL,
    `category_name` VARCHAR(191) NULL,
    `src` VARCHAR(1000) NULL,
    `audio_url` VARCHAR(1000) NULL,
    `youtube_playlist_id` VARCHAR(191) NULL,
    `youtube_video_id` VARCHAR(191) NULL,
    `thumbnail_src` VARCHAR(1000) NULL,
    `source_host` VARCHAR(191) NULL,
    `source_status` VARCHAR(80) NULL,
    `verification_status` VARCHAR(80) NULL,
    `migration_status` VARCHAR(80) NULL,
    `related_study_text` VARCHAR(500) NULL,
    `article_body` LONGTEXT NULL,
    `published_date` DATETIME(3) NULL,
    `canonical_id` VARCHAR(191) NULL,
    `canonical_source` VARCHAR(500) NULL,
    `source_post_id` VARCHAR(191) NULL,
    `is_published` BOOLEAN NOT NULL DEFAULT false,
    `sort_order` INTEGER NOT NULL DEFAULT 0,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `teachings_slug_key`(`slug`),
    INDEX `teachings_format_is_published_idx`(`format`, `is_published`),
    INDEX `teachings_language_is_published_idx`(`language`, `is_published`),
    INDEX `teachings_category_is_published_idx`(`category`, `is_published`),
    INDEX `teachings_is_published_sort_order_idx`(`is_published`, `sort_order`),
    INDEX `teachings_canonical_id_idx`(`canonical_id`),
    INDEX `teachings_source_post_id_idx`(`source_post_id`),
    INDEX `teachings_source_host_idx`(`source_host`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `teaching_publication_links` (
    `teaching_id` CHAR(36) NOT NULL,
    `publication_id` CHAR(36) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `teaching_publication_links_publication_id_idx`(`publication_id`),
    PRIMARY KEY (`teaching_id`, `publication_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `teaching_media` (
    `teaching_id` CHAR(36) NOT NULL,
    `media_asset_id` CHAR(36) NOT NULL,
    `media_role` VARCHAR(50) NOT NULL DEFAULT 'CONTENT',
    `sort_order` INTEGER NOT NULL DEFAULT 0,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `teaching_media_media_asset_id_idx`(`media_asset_id`),
    INDEX `teaching_media_teaching_id_media_role_sort_order_idx`(`teaching_id`, `media_role`, `sort_order`),
    PRIMARY KEY (`teaching_id`, `media_asset_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `teaching_publication_links` ADD CONSTRAINT `teaching_publication_links_teaching_id_fkey` FOREIGN KEY (`teaching_id`) REFERENCES `teachings`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `teaching_publication_links` ADD CONSTRAINT `teaching_publication_links_publication_id_fkey` FOREIGN KEY (`publication_id`) REFERENCES `publications`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `teaching_media` ADD CONSTRAINT `teaching_media_teaching_id_fkey` FOREIGN KEY (`teaching_id`) REFERENCES `teachings`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `teaching_media` ADD CONSTRAINT `teaching_media_media_asset_id_fkey` FOREIGN KEY (`media_asset_id`) REFERENCES `media_assets`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
