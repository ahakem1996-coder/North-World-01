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
  amount: z.string().trim()
    .regex(/^\d{1,10}(?:\.\d{1,2})?$/)
    .refine(value => Number(value) > 0)
});

export const manualInvoiceSchema = z.object({
  customerName: z.string().trim().min(1).max(160),
  items: z.array(manualInvoiceLineItemSchema).min(1).max(500),
  taxRate: z.number().min(0).max(100).default(15),
  notes: z.string().trim().max(500).optional().default(""),
  customInvoiceNumber: z.string().trim().max(60).optional().default("")
});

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
