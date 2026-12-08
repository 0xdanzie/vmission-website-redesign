-- CreateTable
CREATE TABLE `publications` (
    `id` CHAR(36) NOT NULL,
    `canonical_id` VARCHAR(191) NULL,
    `type` VARCHAR(100) NOT NULL,
    `title` VARCHAR(500) NOT NULL,
    `month` VARCHAR(50) NULL,
    `year` INTEGER NULL,
    `cover_image` VARCHAR(1000) NULL,
    `language` VARCHAR(100) NULL,
    `download_url` VARCHAR(1000) NULL,
    `archive_url` VARCHAR(1000) NULL,
    `read_online_url` VARCHAR(1000) NULL,
    `description` LONGTEXT NULL,
    `is_latest` BOOLEAN NOT NULL DEFAULT false,
    `page_count` INTEGER NULL,
    `author` VARCHAR(500) NULL,
    `local_cover` VARCHAR(1000) NULL,
    `source_cover_url` VARCHAR(1000) NULL,
    `canonical_source` VARCHAR(500) NULL,
    `external_url` VARCHAR(1000) NULL,
    `is_published` BOOLEAN NOT NULL DEFAULT false,
    `sort_order` INTEGER NOT NULL DEFAULT 0,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    INDEX `publications_type_is_published_idx`(`type`, `is_published`),
    INDEX `publications_year_month_idx`(`year`, `month`),
    INDEX `publications_is_latest_is_published_idx`(`is_latest`, `is_published`),
    INDEX `publications_canonical_id_idx`(`canonical_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `contributors` (
    `id` CHAR(36) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `biography` TEXT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `contributors_name_key`(`name`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `publication_contributors` (
    `publication_id` CHAR(36) NOT NULL,
    `contributor_id` CHAR(36) NOT NULL,
    `role` VARCHAR(80) NOT NULL DEFAULT 'AUTHOR',
    `sort_order` INTEGER NOT NULL DEFAULT 0,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `publication_contributors_contributor_id_idx`(`contributor_id`),
    INDEX `publication_contributors_publication_id_sort_order_idx`(`publication_id`, `sort_order`),
    PRIMARY KEY (`publication_id`, `contributor_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `publication_links` (
    `id` CHAR(36) NOT NULL,
    `publication_id` CHAR(36) NOT NULL,
    `provider` VARCHAR(100) NULL,
    `link_type` VARCHAR(80) NOT NULL,
    `label` VARCHAR(191) NULL,
    `url` VARCHAR(1000) NOT NULL,
    `is_primary` BOOLEAN NOT NULL DEFAULT false,
    `sort_order` INTEGER NOT NULL DEFAULT 0,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    INDEX `publication_links_publication_id_link_type_sort_order_idx`(`publication_id`, `link_type`, `sort_order`),
    INDEX `publication_links_provider_idx`(`provider`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `publication_media` (
    `publication_id` CHAR(36) NOT NULL,
    `media_asset_id` CHAR(36) NOT NULL,
    `media_role` VARCHAR(50) NOT NULL DEFAULT 'COVER',
    `sort_order` INTEGER NOT NULL DEFAULT 0,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `publication_media_media_asset_id_idx`(`media_asset_id`),
    INDEX `publication_media_publication_id_media_role_sort_order_idx`(`publication_id`, `media_role`, `sort_order`),
    PRIMARY KEY (`publication_id`, `media_asset_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `publication_contributors` ADD CONSTRAINT `publication_contributors_publication_id_fkey` FOREIGN KEY (`publication_id`) REFERENCES `publications`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `publication_contributors` ADD CONSTRAINT `publication_contributors_contributor_id_fkey` FOREIGN KEY (`contributor_id`) REFERENCES `contributors`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `publication_links` ADD CONSTRAINT `publication_links_publication_id_fkey` FOREIGN KEY (`publication_id`) REFERENCES `publications`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `publication_media` ADD CONSTRAINT `publication_media_publication_id_fkey` FOREIGN KEY (`publication_id`) REFERENCES `publications`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `publication_media` ADD CONSTRAINT `publication_media_media_asset_id_fkey` FOREIGN KEY (`media_asset_id`) REFERENCES `media_assets`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
