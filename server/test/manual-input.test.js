import test from "node:test";
import assert from "node:assert/strict";
import {
  manualClearanceSchema,
  manualDocumentReferenceSchema,
  manualInvoiceLineItemSchema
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

test("manual invoice lines require a description and a positive amount with two decimals at most", () => {
  assert.equal(manualInvoiceLineItemSchema.safeParse({
    description: "نقل حاوية",
    amount: "1250.75"
  }).success, true);
  assert.equal(manualInvoiceLineItemSchema.safeParse({
    description: " ",
    amount: "1250"
  }).success, false);
  assert.equal(manualInvoiceLineItemSchema.safeParse({
    description: "نقل حاوية",
    amount: "0"
  }).success, false);
  assert.equal(manualInvoiceLineItemSchema.safeParse({
    description: "نقل حاوية",
    amount: "1250.999"
  }).success, false);
});
