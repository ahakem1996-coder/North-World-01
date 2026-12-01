import test from "node:test";
import assert from "node:assert/strict";
import { calculateTripInvoiceAmounts } from "../src/utils/trip-invoice.js";

test("trip invoices include clearance costs as separately taxed line items", () => {
  const result = calculateTripInvoiceAmounts([{
    clientRate: "100.00",
    customsClearance: {
      declarationNumber: "12345",
      clearanceInvoiceCost: "42.12"
    }
  }], 15);

  assert.equal(result.subtotal, 142.12);
  assert.equal(result.taxAmount, 21.32);
  assert.equal(result.totalAmount, 163.44);
  assert.deepEqual(result.clearanceLineItems, [{
    description: "تكلفة فاتورة الفسح - البيان 12345",
    fromTo: "12345",
    unit: "فاتورة فسح",
    quantity: 1,
    unitPrice: 42.12,
    amount: 42.12,
    taxRate: 15,
    taxAmount: 6.32,
    totalAmount: 48.44
  }]);
});

test("trip invoices omit a clearance line when no clearance cost exists", () => {
  const result = calculateTripInvoiceAmounts([{
    clientRate: "10.00",
    customsClearance: { declarationNumber: "12345", clearanceInvoiceCost: null }
  }], 15);

  assert.equal(result.subtotal, 10);
  assert.equal(result.taxAmount, 1.5);
  assert.equal(result.totalAmount, 11.5);
  assert.deepEqual(result.clearanceLineItems, []);
});
