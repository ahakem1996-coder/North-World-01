import test from "node:test";
import assert from "node:assert/strict";
import { parseEmptyReturnInvoiceItems } from "../src/utils/empty-return-invoice.js";

function item(str, x, y, pageNumber = 1) {
  return { str, transform: [1, 0, 0, 1, x, y], pageNumber };
}

test("empty-return invoice PDF text maps identifiers, dates, container, and line totals", () => {
  const fields = parseEmptyReturnInvoiceItems([
    item("Invoice Details", 45, 139),
    item("Reference", 50, 161),
    item("261201174051300", 206, 161),
    item("Payment", 52, 233),
    item("Deadline", 53, 243),
    item("TAS20261201172590118", 440, 266),
    item("FP84202612011740514399", 364, 193),
    item("01-12-2026", 100, 220),
    item("01-12-2026", 100, 245),
    item("3.0", 138, 512.7),
    item("15.0", 206, 512.7),
    item("20.0", 275, 513.2),
    item("TIIU", 327, 513.2),
    item("8838355", 346, 513.2),
    item("23.0", 55, 510.5),
    item("2.55", 138, 512.7, 2),
    item("15.0", 206, 512.7, 2),
    item("17.0", 275, 513.2, 2),
    item("TIIU", 327, 513.2, 2),
    item("8838355", 346, 513.2, 2),
    item("19.55", 55, 510.5, 2)
  ]);

  assert.equal(fields.invoiceNumber, "261201174051300");
  assert.equal(fields.internalInvoiceNumber, "FP84202612011740514399");
  assert.equal(fields.invoiceAppointmentReference, "TAS20261201172590118");
  assert.equal(fields.paymentDate, "2026-12-01");
  assert.equal(fields.paymentDeadline, "2026-12-01");
  assert.equal(fields.invoiceContainerNumber, "TIIU8838355");
  assert.equal(fields.invoiceSubtotal, "37.00");
  assert.equal(fields.invoiceTaxRate, "15.00");
  assert.equal(fields.invoiceTaxAmount, "5.55");
  assert.equal(fields.invoiceTotalAmount, "42.55");
  assert.equal(fields.lineCount, 2);
  assert.deepEqual(fields.missingFields, []);
});

test("empty-return invoice parser rejects unrelated PDFs", () => {
  assert.throws(
    () => parseEmptyReturnInvoiceItems([item("Another document", 100, 100)]),
    error => error.publicCode === "unsupported_empty_return_invoice_pdf"
  );
});
