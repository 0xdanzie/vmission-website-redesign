-- Preserve existing donation references while renaming the column.
-- Cash and Cheque may omit a transaction reference.
-- Electronic payment methods require a non-empty reference.

ALTER TABLE `donations`
    DROP CONSTRAINT `chk_donations_utr_non_empty`,
    DROP CONSTRAINT `chk_donations_method_valid`,
    CHANGE COLUMN `utr_number` `transaction_reference` VARCHAR(191) NULL,
    ADD CONSTRAINT `chk_donations_method_valid`
        CHECK (`method` IN (
            'NEFT / RTGS',
            'NEFT/RTGS',
            'UPI',
            'PayTM',
            'Cheque',
            'PayPal',
            'Telegraphic Wire',
            'Western Union',
            'Cash'
        )),
    ADD CONSTRAINT `chk_donations_transaction_reference_required`
        CHECK (
            `method` IN ('Cash', 'Cheque')
            OR (
                `transaction_reference` IS NOT NULL
                AND CHAR_LENGTH(TRIM(`transaction_reference`)) > 0
            )
        );
