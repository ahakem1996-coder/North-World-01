ALTER TABLE "InvoiceLineItem"
ADD COLUMN "fromTo" TEXT,
ADD COLUMN "unit" TEXT NOT NULL DEFAULT 'عملية',
ADD COLUMN "quantity" DECIMAL(12,3) NOT NULL DEFAULT 1.000,
ADD COLUMN "unitPrice" DECIMAL(12,2) NOT NULL DEFAULT 0.00,
ADD COLUMN "taxRate" DECIMAL(5,2) NOT NULL DEFAULT 15.00,
ADD COLUMN "taxAmount" DECIMAL(12,2) NOT NULL DEFAULT 0.00,
ADD COLUMN "totalAmount" DECIMAL(12,2) NOT NULL DEFAULT 0.00;

UPDATE "InvoiceLineItem" AS item
SET "unitPrice" = item."amount",
    "taxRate" = invoice."taxRate",
    "taxAmount" = ROUND(item."amount" * invoice."taxRate" / 100, 2),
    "totalAmount" = item."amount" + ROUND(item."amount" * invoice."taxRate" / 100, 2)
FROM "Invoice" AS invoice
WHERE invoice."id" = item."invoiceId";
