WITH normalized_phones AS (
    SELECT
        "id",
        regexp_replace(
            translate(
                "phone",
                '٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹',
                '01234567890123456789'
            ),
            '[^0-9]',
            '',
            'g'
        ) AS digits
    FROM "Driver"
)
UPDATE "Driver" AS driver
SET "phone" = CASE
    WHEN normalized.digits LIKE '00966%' THEN '966' || substr(normalized.digits, 6)
    WHEN normalized.digits LIKE '966%' THEN normalized.digits
    WHEN normalized.digits LIKE '0%' THEN '966' || substr(normalized.digits, 2)
    ELSE '966' || normalized.digits
END
FROM normalized_phones AS normalized
WHERE driver."id" = normalized."id";

ALTER TABLE "Driver"
    ADD CONSTRAINT "Driver_phone_966_prefix_check"
    CHECK ("phone" ~ '^9665[0-9]{8}$');

ALTER TABLE "EmptyReturnInvoice"
    ADD COLUMN "customerName" TEXT;

UPDATE "EmptyReturnInvoice" AS empty_invoice
SET "customerName" = customer."name"
FROM "Trip" AS trip
JOIN "Customer" AS customer ON customer."id" = trip."customerId"
WHERE empty_invoice."tripId" = trip."id";
