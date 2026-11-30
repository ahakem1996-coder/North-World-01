import { z } from "zod";

export const manualDocumentReferenceFields = {
  manualDocumentNumber: z.string().trim().max(80).optional().or(z.literal("")),
  manualDocumentDate: z.string().date().optional().or(z.literal(""))
};

export function hasCompleteManualDocumentReference(value) {
  return Boolean(value.manualDocumentNumber) === Boolean(value.manualDocumentDate);
}

export const manualDocumentReferenceSchema = z.object(manualDocumentReferenceFields)
  .refine(hasCompleteManualDocumentReference, {
    path: ["manualDocumentDate"],
    message: "manual_document_date_must_match_number"
  });

export const manualInvoiceLineItemSchema = z.object({
  description: z.string().trim().min(1).max(240),
  fromTo: z.string().trim().max(240).optional().default(""),
  unit: z.string().trim().min(1).max(40),
  quantity: z.string().trim()
    .regex(/^\d{1,9}(?:\.\d{1,3})?$/)
    .refine(value => Number(value) > 0),
  unitPrice: z.string().trim()
    .regex(/^\d{1,10}(?:\.\d{1,2})?$/)
    .refine(value => Number(value) > 0),
  taxRate: z.string().trim()
    .regex(/^\d{1,3}(?:\.\d{1,2})?$/)
    .refine(value => Number(value) <= 100),
});

export const manualInvoiceImportRowSchema = manualInvoiceLineItemSchema.extend({
  rowNumber: z.string().trim().max(20).optional().default(""),
  amount: z.string().trim().max(32).optional().default(""),
  taxAmount: z.string().trim().max(32).optional().default(""),
  totalAmount: z.string().trim().max(32).optional().default("")
});

export const manualInvoiceSchema = z.object({
  customerName: z.string().trim().min(1).max(160),
  items: z.array(manualInvoiceLineItemSchema).min(1).max(500),
  notes: z.string().trim().max(500).optional().default(""),
  customInvoiceNumber: z.string().trim().max(60).optional().default("")
});

function scaledInteger(value, decimalPlaces) {
  const [whole, fraction = ""] = value.split(".");
  const scale = 10n ** BigInt(decimalPlaces);
  return BigInt(whole) * scale + BigInt(fraction.padEnd(decimalPlaces, "0").slice(0, decimalPlaces) || "0");
}

function moneyFromCents(cents) {
  return `${cents / 100n}.${String(cents % 100n).padStart(2, "0")}`;
}

function normalizeManualInvoiceGroupValue(value) {
  return String(value || "")
    .trim()
    .replace(/\s+/g, " ")
    .replace(/[ـ]/g, "")
    .toLocaleLowerCase("ar");
}

function normalizeManualInvoiceNumber(value) {
  const [whole, fraction = ""] = String(value).trim().split(".");
  const normalizedFraction = fraction.replace(/0+$/, "");
  return normalizedFraction ? `${whole}.${normalizedFraction}` : whole;
}

function sumManualInvoiceQuantities(values) {
  const quantityMilli = values.reduce(
    (sum, value) => sum + scaledInteger(value, 3),
    0n
  );
  if (quantityMilli === 0n) return "0";
  const whole = quantityMilli / 1000n;
  const fraction = String(quantityMilli % 1000n).padStart(3, "0").replace(/0+$/, "");
  return fraction ? `${whole}.${fraction}` : String(whole);
}

export function aggregateManualInvoiceItems(items) {
  const grouped = new Map();

  for (const item of items) {
    const key = [
      normalizeManualInvoiceGroupValue(item.description),
      normalizeManualInvoiceGroupValue(item.fromTo),
      normalizeManualInvoiceGroupValue(item.unit),
      normalizeManualInvoiceNumber(item.unitPrice),
      normalizeManualInvoiceNumber(item.taxRate)
    ].join("\u001f");

    if (!grouped.has(key)) {
      grouped.set(key, { ...item, quantities: [item.quantity] });
    } else {
      grouped.get(key).quantities.push(item.quantity);
    }
  }

  return [...grouped.values()].map(({ quantities, ...item }) => ({
    ...item,
    quantity: sumManualInvoiceQuantities(quantities)
  }));
}

export function calculateManualInvoiceTotals(items) {
  const aggregatedItems = aggregateManualInvoiceItems(items);
  const calculatedItems = aggregatedItems.map(item => {
    const quantityMilli = scaledInteger(item.quantity, 3);
    const unitPriceCents = scaledInteger(item.unitPrice, 2);
    const taxRateBasisPoints = scaledInteger(item.taxRate, 2);
    const amountCents = (quantityMilli * unitPriceCents + 500n) / 1000n;
    const taxAmountCents = (amountCents * taxRateBasisPoints + 5000n) / 10000n;
    const totalAmountCents = amountCents + taxAmountCents;
    return {
      description: item.description,
      fromTo: item.fromTo,
      unit: item.unit,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      amount: moneyFromCents(amountCents),
      taxRate: item.taxRate,
      taxAmount: moneyFromCents(taxAmountCents),
      totalAmount: moneyFromCents(totalAmountCents),
      amountCents,
      taxAmountCents,
      totalAmountCents
    };
  });
  const subtotalCents = calculatedItems.reduce((sum, item) => sum + item.amountCents, 0n);
  const taxAmountCents = calculatedItems.reduce((sum, item) => sum + item.taxAmountCents, 0n);
  const totalAmountCents = calculatedItems.reduce((sum, item) => sum + item.totalAmountCents, 0n);

  return {
    items: calculatedItems.map(({ amountCents: _amountCents, taxAmountCents: _taxAmountCents, totalAmountCents: _totalAmountCents, ...item }) => item),
    subtotalCents,
    taxAmountCents,
    totalAmountCents,
    subtotal: moneyFromCents(subtotalCents),
    taxAmount: moneyFromCents(taxAmountCents),
    totalAmount: moneyFromCents(totalAmountCents)
  };
}

export const manualClearanceSchema = z.object({
  declarationNumber: z.string().trim().min(1).max(64),
  containerNumber: z.string().trim().min(4).max(32).transform(value => value.toUpperCase()),
  size: z.enum(["FT_20", "FT_40"]),
  type: z.enum(["DRY", "REFRIGERATED", "OPEN_TOP", "FLAT_RACK", "TANK", "OTHER"]),
  clearanceInvoiceCost: z.string().trim()
    .regex(/^\d{1,10}(?:\.\d{1,2})?$/)
    .optional()
    .or(z.literal(""))
    .default(""),
  portName: z.string().trim().min(1).max(120),
  portCity: z.string().trim().min(1).max(120),
  status: z.enum(["PENDING", "CLEARED", "ON_HOLD", "REJECTED"]),
  clearedAt: z.string().date().optional().or(z.literal("")),
  clearanceConfirmed: z.boolean().optional().default(false)
}).refine(value => value.status !== "CLEARED" || Boolean(value.clearedAt), {
  path: ["clearedAt"],
  message: "cleared_date_required"
}).refine(value => value.status !== "CLEARED" || value.clearanceConfirmed, {
  path: ["clearanceConfirmed"],
  message: "clearance_confirmation_required"
});
