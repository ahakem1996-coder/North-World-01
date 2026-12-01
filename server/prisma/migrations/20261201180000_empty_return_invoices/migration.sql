CREATE TABLE "EmptyReturnInvoice" (
    "id" TEXT NOT NULL,
    "appointmentReferenceNumber" TEXT NOT NULL,
    "appointmentDate" DATE,
    "appointmentTime" TEXT,
    "appointmentPortName" TEXT,
    "appointmentZoneGateName" TEXT,
    "appointmentContainerNumber" TEXT,
    "appointmentVehiclePlateNumber" TEXT,
    "appointmentDriverName" TEXT,
    "appointmentDriverMobileNumber" TEXT,
    "invoiceNumber" TEXT NOT NULL,
    "internalInvoiceNumber" TEXT,
    "invoiceAppointmentReference" TEXT,
    "paymentDate" DATE,
    "paymentDeadline" DATE,
    "invoiceContainerNumber" TEXT NOT NULL,
    "invoiceSubtotal" DECIMAL(12,2) NOT NULL,
    "invoiceTaxRate" DECIMAL(5,2) NOT NULL,
    "invoiceTaxAmount" DECIMAL(12,2) NOT NULL,
    "invoiceTotalAmount" DECIMAL(12,2) NOT NULL,
    "tripId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "EmptyReturnInvoice_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "EmptyReturnInvoice_invoiceNumber_key"
    ON "EmptyReturnInvoice"("invoiceNumber");
CREATE INDEX "EmptyReturnInvoice_appointmentReferenceNumber_idx"
    ON "EmptyReturnInvoice"("appointmentReferenceNumber");
CREATE INDEX "EmptyReturnInvoice_appointmentContainerNumber_idx"
    ON "EmptyReturnInvoice"("appointmentContainerNumber");
CREATE INDEX "EmptyReturnInvoice_invoiceContainerNumber_idx"
    ON "EmptyReturnInvoice"("invoiceContainerNumber");
CREATE INDEX "EmptyReturnInvoice_tripId_createdAt_idx"
    ON "EmptyReturnInvoice"("tripId", "createdAt");

ALTER TABLE "EmptyReturnInvoice"
    ADD CONSTRAINT "EmptyReturnInvoice_tripId_fkey"
    FOREIGN KEY ("tripId") REFERENCES "Trip"("id")
    ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "OperationAttachment"
    DROP CONSTRAINT "OperationAttachment_one_parent_check";

ALTER TABLE "OperationAttachment"
    ADD COLUMN "emptyReturnInvoiceId" TEXT,
    ADD CONSTRAINT "OperationAttachment_one_parent_check"
        CHECK (num_nonnulls("clearanceId", "transportDocumentId", "tripExpenseId", "fasahAppointmentId", "emptyReturnInvoiceId") = 1);

CREATE INDEX "OperationAttachment_emptyReturnInvoiceId_createdAt_idx"
    ON "OperationAttachment"("emptyReturnInvoiceId", "createdAt");

ALTER TABLE "OperationAttachment"
    ADD CONSTRAINT "OperationAttachment_emptyReturnInvoiceId_fkey"
    FOREIGN KEY ("emptyReturnInvoiceId") REFERENCES "EmptyReturnInvoice"("id")
    ON DELETE CASCADE ON UPDATE CASCADE;
