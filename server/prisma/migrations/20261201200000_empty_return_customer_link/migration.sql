ALTER TABLE "EmptyReturnInvoice"
    ADD COLUMN "customerId" TEXT;

UPDATE "EmptyReturnInvoice" AS empty_invoice
SET "customerId" = trip."customerId"
FROM "Trip" AS trip
WHERE empty_invoice."tripId" = trip."id"
  AND trip."customerId" IS NOT NULL;

UPDATE "EmptyReturnInvoice" AS empty_invoice
SET "customerId" = customer."id"
FROM "Customer" AS customer
WHERE empty_invoice."customerId" IS NULL
  AND empty_invoice."customerName" = customer."name";

ALTER TABLE "EmptyReturnInvoice"
    ADD CONSTRAINT "EmptyReturnInvoice_customerId_fkey"
    FOREIGN KEY ("customerId") REFERENCES "Customer"("id")
    ON DELETE RESTRICT ON UPDATE CASCADE;

CREATE INDEX "EmptyReturnInvoice_customerId_idx"
    ON "EmptyReturnInvoice"("customerId");
