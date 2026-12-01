import test from "node:test";
import assert from "node:assert/strict";
import { normalizeSaudiMobilePhone } from "../src/utils/phone-number.js";

test("Saudi mobile numbers are normalized to the 966 international prefix", () => {
  for (const phone of ["0551234567", "+966 55 123 4567", "00966551234567", "٠٥٥١٢٣٤٥٦٧"]) {
    assert.equal(normalizeSaudiMobilePhone(phone), "966551234567");
  }
});

test("invalid Saudi mobile numbers are rejected", () => {
  assert.equal(normalizeSaudiMobilePhone("0111234567"), null);
  assert.equal(normalizeSaudiMobilePhone("96655123456"), null);
});
