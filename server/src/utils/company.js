function normalizeCompanyName(value) {
  return String(value || "")
    .normalize("NFKC")
    .replace(/[أإآ]/g, "ا")
    .replace(/[ى]/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[\u064B-\u065F\u0670ـ\s]+/g, "")
    .toLocaleLowerCase("ar");
}

export function findNorthWorldCompany(companies) {
  const normalize = normalizeCompanyName;
  const canonicalName = normalize("شركة عالم الشمال للنقل البري");
  return companies.find(company => normalize(company.name) === canonicalName) ||
    companies.find(company => {
      const name = normalize(company.name);
      return name.includes("عالم") && name.includes("الشمال") && name.includes("النقل") && name.includes("بري");
    }) ||
    null;
}
