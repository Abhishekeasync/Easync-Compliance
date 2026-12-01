-- CreateTable
CREATE TABLE `lead` (
    `id` CHAR(36) NOT NULL,
    `client_event_id` VARCHAR(36) NOT NULL,
    `name` VARCHAR(200) NOT NULL,
    `email` VARCHAR(320) NOT NULL,
    `designation` VARCHAR(200) NOT NULL,
    `company` VARCHAR(200) NOT NULL,
    `country` CHAR(2) NOT NULL,
    `phone_e164` VARCHAR(20) NULL,
    `need` VARCHAR(160) NOT NULL,
    `industry` VARCHAR(80) NULL,
    `industry_other` VARCHAR(200) NULL,
    `utm_source` VARCHAR(255) NULL,
    `utm_medium` VARCHAR(255) NULL,
    `utm_campaign` VARCHAR(255) NULL,
    `utm_term` VARCHAR(255) NULL,
    `utm_content` VARCHAR(255) NULL,
    `gclid` VARCHAR(255) NULL,
    `fbclid` VARCHAR(255) NULL,
    `referrer` VARCHAR(2048) NULL,
    `landing_url` VARCHAR(2048) NULL,
    `ip_hash` CHAR(64) NULL,
    `flags` JSON NOT NULL DEFAULT (JSON_OBJECT()),
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `lead_client_event_id_key`(`client_event_id`),
    INDEX `lead_email_created_at_idx`(`email`, `created_at`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `job` (
    `id` CHAR(36) NOT NULL,
    `lead_id` CHAR(36) NOT NULL,
    `type` VARCHAR(32) NOT NULL,
    `status` VARCHAR(16) NOT NULL DEFAULT 'PENDING',
    `attempts` INTEGER NOT NULL DEFAULT 0,
    `run_at` DATETIME(3) NOT NULL,
    `locked_at` DATETIME(3) NULL,
    `last_error` TEXT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    INDEX `job_status_run_at_idx`(`status`, `run_at`),
    INDEX `job_status_locked_at_idx`(`status`, `locked_at`),
    UNIQUE INDEX `job_lead_id_type_key`(`lead_id`, `type`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `job` ADD CONSTRAINT `job_lead_id_fkey` FOREIGN KEY (`lead_id`) REFERENCES `lead`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- Industry is optional. When it is the exact label Other, a non-blank specification is required.
ALTER TABLE `lead` ADD CONSTRAINT `lead_industry_other_check` CHECK (
    `industry` <> 'Other' OR (`industry_other` IS NOT NULL AND CHAR_LENGTH(TRIM(`industry_other`)) > 0)
);
