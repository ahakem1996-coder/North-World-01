import test from "node:test";
import assert from "node:assert/strict";
import { findNorthWorldCompany } from "../src/utils/company.js";

test("company lookup finds North World despite common Arabic spelling variants", () => {
  const company = {
    name: "شركة عالم الشمال للنقل البرى",
    taxNumber: "123456789"
  };

  assert.equal(findNorthWorldCompany([{ name: "شركة أخرى" }, company]), company);
});

test("company lookup prefers the exact canonical company name", () => {
  const matchingCompany = { name: "شركة عالم الشمال للنقل البري", taxNumber: "123" };
  const alternateCompany = { name: "مؤسسة عالم الشمال للنقل البري", taxNumber: "456" };

  assert.equal(findNorthWorldCompany([alternateCompany, matchingCompany]), matchingCompany);
  assert.equal(findNorthWorldCompany([{ name: "شركة أخرى" }]), null);
});
