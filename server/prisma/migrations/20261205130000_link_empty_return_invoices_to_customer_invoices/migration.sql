ALTER TABLE "EmptyReturnInvoice"
    ADD COLUMN "invoiceId" TEXT;

CREATE INDEX "EmptyReturnInvoice_invoiceId_idx"
    ON "EmptyReturnInvoice"("invoiceId");

ALTER TABLE "EmptyReturnInvoice"
    ADD CONSTRAINT "EmptyReturnInvoice_invoiceId_fkey"
    FOREIGN KEY ("invoiceId") REFERENCES "Invoice"("id")
    ON DELETE SET NULL ON UPDATE CASCADE;
