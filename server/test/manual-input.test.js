import test from "node:test";
import assert from "node:assert/strict";
import {
  aggregateManualInvoiceItems,
  manualClearanceSchema,
  manualDocumentReferenceSchema,
  manualInvoiceLineItemSchema,
  calculateManualInvoiceTotals
} from "../src/utils/manual-input.js";

const clearanceInput = {
  declarationNumber: "D-1001",
  containerNumber: "abcu1234567",
  size: "FT_40",
  type: "DRY",
  portName: "ميناء الدمام",
  portCity: "الدمام",
  status: "CLEARED",
  clearedAt: "2026-06-05"
};

test("manual cleared clearance requires official-proof confirmation and a date", () => {
  const parsed = manualClearanceSchema.safeParse({
    ...clearanceInput,
    clearanceConfirmed: true
  });
  assert.equal(parsed.success, true);
  assert.equal(parsed.data.containerNumber, "ABCU1234567");
  assert.equal(manualClearanceSchema.safeParse(clearanceInput).success, false);
  assert.equal(manualClearanceSchema.safeParse({ ...clearanceInput, clearedAt: "" }).success, false);
  assert.equal(manualClearanceSchema.safeParse({ ...clearanceInput, size: "FT_10" }).success, false);
});

test("pending clearance records do not require official-proof confirmation", () => {
  assert.equal(manualClearanceSchema.safeParse({
    ...clearanceInput,
    status: "PENDING",
    clearedAt: ""
  }).success, true);
});

test("manual clearance invoice cost is optional and accepts non-negative amounts with two decimals", () => {
  assert.equal(manualClearanceSchema.safeParse({
    ...clearanceInput,
    clearanceConfirmed: true,
    clearanceInvoiceCost: ""
  }).success, true);
  assert.equal(manualClearanceSchema.safeParse({
    ...clearanceInput,
    clearanceConfirmed: true,
    clearanceInvoiceCost: "1250.75"
  }).success, true);
  assert.equal(manualClearanceSchema.safeParse({
    ...clearanceInput,
    clearanceConfirmed: true,
    clearanceInvoiceCost: "-10"
  }).success, false);
  assert.equal(manualClearanceSchema.safeParse({
    ...clearanceInput,
    clearanceConfirmed: true,
    clearanceInvoiceCost: "10.999"
  }).success, false);
});

test("manual transport document number and date must be entered together", () => {
  assert.equal(manualDocumentReferenceSchema.safeParse({ manualDocumentNumber: "", manualDocumentDate: "" }).success, true);
  assert.equal(manualDocumentReferenceSchema.safeParse({
    manualDocumentNumber: "BAYAN-1001",
    manualDocumentDate: "2026-06-05"
  }).success, true);
  assert.equal(manualDocumentReferenceSchema.safeParse({
    manualDocumentNumber: "BAYAN-1001",
    manualDocumentDate: ""
  }).success, false);
});

test("manual invoice lines require invoice columns and valid positive numeric values", () => {
  const line = {
    description: "نقل حاوية",
    fromTo: "الرياض - الدمام",
    unit: "رحلة",
    quantity: "2",
    unitPrice: "1250.75",
    taxRate: "15"
  };
  assert.equal(manualInvoiceLineItemSchema.safeParse(line).success, true);
  assert.equal(manualInvoiceLineItemSchema.safeParse({ ...line, quantity: "0" }).success, false);
  assert.equal(manualInvoiceLineItemSchema.safeParse({ ...line, unitPrice: "1250.999" }).success, false);
  assert.equal(manualInvoiceLineItemSchema.safeParse({ ...line, taxRate: "101" }).success, false);
});

test("manual invoice totals calculate quantity, per-line VAT, and final amount in cents", () => {
  const totals = calculateManualInvoiceTotals([{
    description: "نقل حاوية",
    fromTo: "الرياض - الدمام",
    unit: "رحلة",
    quantity: "2",
    unitPrice: "10.50",
    taxRate: "15"
  }]);

  assert.equal(totals.subtotal, "21.00");
  assert.equal(totals.taxAmount, "3.15");
  assert.equal(totals.totalAmount, "24.15");
});

test("manual invoice lines with the same invoice details are aggregated", () => {
  const items = [
    {
      description: "نقل حاوية",
      fromTo: "جدة - الرياض",
      unit: "رحلة",
      quantity: "1",
      unitPrice: "1250.75",
      taxRate: "15"
    },
    {
      description: "نقل حاوية",
      fromTo: "جدة - الرياض",
      unit: "رحلة",
      quantity: "1",
      unitPrice: "1250.75",
      taxRate: "15"
    },
    {
      description: "نقل حاوية",
      fromTo: "الرياض - الدمام",
      unit: "رحلة",
      quantity: "1",
      unitPrice: "1250.75",
      taxRate: "15"
    }
  ];

  const aggregated = aggregateManualInvoiceItems(items);
  assert.equal(aggregated.length, 2);
  assert.equal(aggregated[0].quantity, "2");
  assert.equal(aggregated[1].quantity, "1");

  const totals = calculateManualInvoiceTotals(items);
  assert.equal(totals.items.length, 2);
  assert.equal(totals.items[0].quantity, "2");
});
