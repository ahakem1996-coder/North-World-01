import test from "node:test";
import assert from "node:assert/strict";
import { nextInvoiceNumber } from "../src/utils/invoice-number.js";

test("next invoice number advances past the highest existing number", () => {
  assert.equal(nextInvoiceNumber([
    "INV-2026-0001",
    "INV-2026-0004",
    "INV-2025-0099",
    "INV-2026-CUSTOM"
  ], 2026), "INV-2026-0005");
});

test("next invoice number starts at one when no generated number exists", () => {
  assert.equal(nextInvoiceNumber(["CUSTOM-2026-001"], 2026), "INV-2026-0001");
});
