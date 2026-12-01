import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";

const MAX_PDF_PAGES = 20;

function extractionError(code, statusCode = 400) {
  return Object.assign(new Error(code), { publicCode: code, statusCode });
}

function normalizedText(value) {
  return String(value || "")
    .normalize("NFKC")
    .replace(/[٠-٩۰-۹]/g, digit => String("٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹".indexOf(digit) % 10))
    .replace(/[٫]/g, ".")
    .replace(/[\u066c,]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function dateToIso(value) {
  const match = normalizedText(value).match(/\b(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})\b/);
  if (!match) return "";
  const [, dayValue, monthValue, yearValue] = match;
  const year = Number(yearValue);
  const month = Number(monthValue);
  const day = Number(dayValue);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year ||
      date.getUTCMonth() !== month - 1 ||
      date.getUTCDate() !== day) return "";
  return `${yearValue}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function numberAtLabel(items, labelPattern, valuePattern) {
  for (const label of items) {
    if (!labelPattern.test(normalizedText(label.str))) continue;
    const labelX = label.transform?.[4] ?? 0;
    const labelY = label.transform?.[5] ?? 0;
    const candidates = items
      .filter(item => item !== label &&
        Math.abs((item.transform?.[5] ?? 0) - labelY) <= 8 &&
        (item.transform?.[4] ?? 0) > labelX + 20)
      .map(item => ({
        value: normalizedText(item.str),
        x: item.transform?.[4] ?? Number.POSITIVE_INFINITY
      }))
      .filter(item => valuePattern.test(item.value))
      .sort((left, right) => left.x - right.x);
    if (candidates.length) return candidates[0].value;
  }
  return "";
}

function parseMoney(value) {
  const text = normalizedText(value);
  if (!/^\d{1,12}(?:\.\d{1,2})?$/.test(text)) return null;
  return Math.round(Number(text) * 100);
}

function invoiceRows(items) {
  const rows = new Map();
  for (const item of items) {
    if (!Array.isArray(item.transform)) continue;
    const key = `${item.pageNumber || 0}:${Math.round(item.transform[5] / 4)}`;
    if (!rows.has(key)) rows.set(key, []);
    rows.get(key).push(item);
  }

  const parsedRows = [];
  for (const row of rows.values()) {
    const containerMatch = normalizedText(row.map(item => item.str).join(" "))
      .match(/\b([A-Z]{4})\s*(\d{7})\b/i);
    if (!containerMatch) continue;

    const containerItem = row.find(item => /^[A-Z]{4}$/i.test(normalizedText(item.str))) ||
      row.find(item => /[A-Z]{4}\s*\d{7}/i.test(normalizedText(item.str)));
    if (!containerItem) continue;
    const containerX = containerItem.transform[4];
    const valueForColumn = (minimumDistance, maximumDistance) => {
      const candidates = row
        .map(item => ({
          cents: parseMoney(item.str),
          distance: containerX - item.transform[4]
        }))
        .filter(item => item.cents !== null &&
          item.distance >= minimumDistance &&
          item.distance <= maximumDistance)
        .sort((left, right) =>
          Math.abs(left.distance - (minimumDistance + maximumDistance) / 2) -
          Math.abs(right.distance - (minimumDistance + maximumDistance) / 2));
      return candidates[0]?.cents ?? null;
    };

    const subtotalCents = valueForColumn(35, 100);
    const taxRateCents = valueForColumn(100, 175);
    const taxAmountCents = valueForColumn(160, 245);
    const totalCents = valueForColumn(240, 330);
    if (subtotalCents === null || taxAmountCents === null || totalCents === null) continue;
    parsedRows.push({
      containerNumber: `${containerMatch[1]}${containerMatch[2]}`.toUpperCase(),
      subtotalCents,
      taxRate: taxRateCents === null ? null : taxRateCents / 100,
      taxAmountCents,
      totalCents
    });
  }
  return parsedRows;
}

export function parseEmptyReturnInvoiceItems(items) {
  const text = normalizedText(items.map(item => item.str || "").join(" "));
  if (!text || !/invoice\s+details/i.test(text)) {
    throw extractionError("unsupported_empty_return_invoice_pdf");
  }

  const referenceNo = numberAtLabel(items, /^Reference$/i, /^\d{12,18}$/) ||
    (text.match(/\b\d{12,18}\b/) || [""])[0];
  const appointmentReference = (text.match(/\bTAS\d{8,}\b/i) || [""])[0].toUpperCase();
  const internalInvoiceNumber = (text.match(/\bFP[A-Z0-9]{8,}\b/i) || [""])[0].toUpperCase();
  const rows = invoiceRows(items);
  const dates = [...new Set(
    [...text.matchAll(/\b\d{1,2}[-/.]\d{1,2}[-/.]\d{4}\b/g)]
      .map(match => dateToIso(match[0]))
      .filter(Boolean)
  )];
  const invoiceSubtotalCents = rows.reduce((sum, row) => sum + row.subtotalCents, 0);
  const invoiceTaxAmountCents = rows.reduce((sum, row) => sum + row.taxAmountCents, 0);
  const invoiceTotalAmountCents = rows.reduce((sum, row) => sum + row.totalCents, 0);
  const invoiceTaxRate = invoiceSubtotalCents
    ? Number((invoiceTaxAmountCents / invoiceSubtotalCents * 100).toFixed(2))
    : rows.find(row => row.taxRate !== null)?.taxRate ?? 0;
  const values = {
    invoiceNumber: referenceNo,
    internalInvoiceNumber,
    invoiceAppointmentReference: appointmentReference,
    paymentDate: dates[0] || "",
    paymentDeadline: dates[1] || dates[0] || "",
    invoiceContainerNumber: rows[0]?.containerNumber || "",
    invoiceSubtotal: invoiceSubtotalCents ? (invoiceSubtotalCents / 100).toFixed(2) : "",
    invoiceTaxRate: invoiceTaxRate ? invoiceTaxRate.toFixed(2) : "",
    invoiceTaxAmount: invoiceTaxAmountCents ? (invoiceTaxAmountCents / 100).toFixed(2) : "",
    invoiceTotalAmount: invoiceTotalAmountCents ? (invoiceTotalAmountCents / 100).toFixed(2) : ""
  };
  return {
    ...values,
    lineCount: rows.length,
    missingFields: [
      "invoiceNumber",
      "invoiceAppointmentReference",
      "invoiceContainerNumber",
      "invoiceSubtotal",
      "invoiceTaxAmount",
      "invoiceTotalAmount"
    ].filter(key => !values[key])
  };
}

export async function extractEmptyReturnInvoicePdf(buffer) {
  let document;
  try {
    document = await getDocument({
      data: new Uint8Array(buffer),
      isEvalSupported: false,
      useSystemFonts: true
    }).promise;
    if (document.numPages > MAX_PDF_PAGES) {
      throw extractionError("empty_return_invoice_pdf_page_limit", 413);
    }

    const items = [];
    for (let pageNumber = 1; pageNumber <= document.numPages; pageNumber += 1) {
      const page = await document.getPage(pageNumber);
      const content = await page.getTextContent();
      items.push(...content.items
        .filter(item => typeof item.str === "string" && item.str.trim())
        .map(item => ({ ...item, pageNumber })));
    }
    if (!items.length) throw extractionError("empty_return_invoice_pdf_text_unavailable", 422);
    return parseEmptyReturnInvoiceItems(items);
  } catch (error) {
    if (error?.publicCode) throw error;
    throw extractionError("invalid_empty_return_invoice_pdf");
  } finally {
    if (document) await document.destroy();
  }
}
