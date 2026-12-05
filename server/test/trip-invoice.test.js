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

test("trip invoices group empty return supplier costs into one separately taxed line item", () => {
  const result = calculateTripInvoiceAmounts([{
    id: "trip-1",
    clientRate: "100.00",
    container: { containerNumber: "TIIU 8838355" },
    customsClearance: null
  }], 15, [{
    tripId: "trip-1",
    invoiceNumber: "261201174051300",
    amount: "37.00"
  }]);

  assert.equal(result.subtotal, 137);
  assert.equal(result.taxAmount, 20.55);
  assert.equal(result.totalAmount, 157.55);
  assert.deepEqual(result.emptyReturnLineItems, [{
    description: "تكلفة فواتير إعادة الفارغ",
    fromTo: null,
    unit: "فاتورة إعادة الفارغ",
    quantity: 1,
    unitPrice: 37,
    amount: 37,
    taxRate: 15,
    taxAmount: 5.55,
    totalAmount: 42.55
  }]);
});

test("multiple empty return invoices retain separate tax rounding", () => {
  const result = calculateTripInvoiceAmounts([{
    id: "trip-1",
    clientRate: "0.00",
    container: { containerNumber: "TIIU 8838355" },
    customsClearance: null
  }], 15, [
    { tripId: "trip-1", invoiceNumber: "DUPLICATE-REF", amount: "0.03" },
    { tripId: "trip-1", invoiceNumber: "DUPLICATE-REF", amount: "0.03" }
  ]);

  assert.equal(result.subtotal, 0.06);
  assert.equal(result.taxAmount, 0);
  assert.equal(result.emptyReturnLineItems.length, 1);
  assert.equal(result.emptyReturnLineItems[0].quantity, 2);
  assert.equal(result.emptyReturnLineItems[0].amount, 0.06);
});

test("six empty returns appear as one line with their total", () => {
  const result = calculateTripInvoiceAmounts([], 15, Array.from({ length: 6 }, (_, index) => ({
    invoiceNumber: `EMPTY-${index + 1}`,
    containerNumber: `TIIU00000${index + 1}`,
    amount: "37.00"
  })));

  assert.equal(result.subtotal, 222);
  assert.equal(result.taxAmount, 33.3);
  assert.equal(result.totalAmount, 255.3);
  assert.deepEqual(result.emptyReturnLineItems, [{
    description: "تكلفة فواتير إعادة الفارغ",
    fromTo: null,
    unit: "فاتورة إعادة الفارغ",
    quantity: 6,
    unitPrice: 37,
    amount: 222,
    taxRate: 15,
    taxAmount: 33.3,
    totalAmount: 255.3
  }]);
});

test("trip invoices can include an unlinked empty-return invoice", () => {
  const result = calculateTripInvoiceAmounts([], 15, [{
    invoiceNumber: "EMPTY-ONLY",
    containerNumber: "TIIU 8838355",
    amount: "37.00"
  }]);

  assert.equal(result.subtotal, 37);
  assert.equal(result.taxAmount, 5.55);
  assert.equal(result.totalAmount, 42.55);
  assert.equal(result.emptyReturnLineItems[0].fromTo, null);
});

test("trip invoice rejects an empty return invoice that is not linked to a selected trip", () => {
  assert.throws(() => calculateTripInvoiceAmounts([{
    id: "trip-1",
    clientRate: "100.00"
  }], 15, [{
    tripId: "trip-2",
    amount: "37.00"
  }]), { message: "empty_return_invoice_trip_not_found" });
});
