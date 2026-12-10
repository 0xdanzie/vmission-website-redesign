
ALTER TABLE `donations`
    ADD CONSTRAINT `chk_donations_donor_name_non_empty`
        CHECK (CHAR_LENGTH(TRIM(`donor_name`)) > 0),
    ADD CONSTRAINT `chk_donations_category_non_empty`
        CHECK (CHAR_LENGTH(TRIM(`category`)) > 0),
    ADD CONSTRAINT `chk_donations_utr_non_empty`
        CHECK (CHAR_LENGTH(TRIM(`utr_number`)) > 0),
    ADD CONSTRAINT `chk_donations_amount_positive`
        CHECK (`amount` > 0),
    ADD CONSTRAINT `chk_donations_method_valid`
        CHECK (`method` IN (
            'NEFT / RTGS',
            'NEFT/RTGS',
            'UPI',
            'PayTM',
            'Cheque',
            'PayPal',
            'Telegraphic Wire',
            'Western Union'
        )),
    ADD CONSTRAINT `chk_donations_verification_status_valid`
        CHECK (`verification_status` IN (
            'Pending',
            'Verified',
            'Rejected'
        )),
    ADD CONSTRAINT `chk_donations_receipt_status_valid`
        CHECK (`receipt_status` IN (
            'Issued',
            'Pending'
        ));
