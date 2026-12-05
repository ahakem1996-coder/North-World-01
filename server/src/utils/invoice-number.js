export function nextInvoiceNumber(existingNumbers, year) {
  const prefix = `INV-${year}-`;
  const highestNumber = existingNumbers.reduce((highest, invoiceNumber) => {
    if (!invoiceNumber.startsWith(prefix)) return highest;
    const suffix = invoiceNumber.slice(prefix.length);
    if (!/^\d+$/.test(suffix)) return highest;
    const number = BigInt(suffix);
    return number > highest ? number : highest;
  }, 0n);

  return `${prefix}${String(highestNumber + 1n).padStart(4, "0")}`;
}
