const arabicDigits = "٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹";

export function normalizeSaudiMobilePhone(value) {
  const digits = String(value || "")
    .replace(/[٠-٩۰-۹]/g, digit => String(arabicDigits.indexOf(digit) % 10))
    .replace(/\D/g, "");
  let nationalNumber = digits;

  if (digits.startsWith("00966")) nationalNumber = digits.slice(5);
  else if (digits.startsWith("966")) nationalNumber = digits.slice(3);
  else if (digits.startsWith("0")) nationalNumber = digits.slice(1);

  return /^5\d{8}$/.test(nationalNumber) ? `966${nationalNumber}` : null;
}
