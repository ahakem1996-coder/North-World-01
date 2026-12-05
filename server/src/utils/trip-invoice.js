function amountToCents(value) {
  return Math.round(Number(value || 0) * 100);
}

function taxForCents(amountCents, taxRate) {
  return Math.round(amountCents * taxRate / 100);
}

export function calculateTripInvoiceAmounts(trips, taxRate, emptyReturnInvoices = []) {
  const clearanceLineItems = [];
  const emptyReturnLineItems = [];
  let subtotalCents = 0;
  let taxAmountCents = 0;

  for (const trip of trips) {
    const tripAmountCents = amountToCents(trip.clientRate);
    subtotalCents += tripAmountCents;
    taxAmountCents += taxForCents(tripAmountCents, taxRate);

    const clearance = trip.customsClearance;
    const clearanceAmountCents = amountToCents(clearance?.clearanceInvoiceCost);
    if (!clearance || clearanceAmountCents <= 0) continue;

    const clearanceTaxCents = taxForCents(clearanceAmountCents, taxRate);
    subtotalCents += clearanceAmountCents;
    taxAmountCents += clearanceTaxCents;
    clearanceLineItems.push({
      description: `تكلفة فاتورة الفسح - البيان ${clearance.declarationNumber}`,
      fromTo: clearance.declarationNumber,
      unit: "فاتورة فسح",
      quantity: 1,
      unitPrice: clearanceAmountCents / 100,
      amount: clearanceAmountCents / 100,
      taxRate,
      taxAmount: clearanceTaxCents / 100,
      totalAmount: (clearanceAmountCents + clearanceTaxCents) / 100
    });
  }

  const tripsById = new Map(trips.map(trip => [trip.id, trip]));
  let emptyReturnSubtotalCents = 0;
  let emptyReturnTaxAmountCents = 0;
  for (const invoice of emptyReturnInvoices) {
    const trip = invoice.tripId ? tripsById.get(invoice.tripId) : null;
    if (invoice.tripId && !trip) throw new Error("empty_return_invoice_trip_not_found");

    const amountCents = amountToCents(invoice.amount);
    const invoiceTaxCents = taxForCents(amountCents, taxRate);
    subtotalCents += amountCents;
    taxAmountCents += invoiceTaxCents;
    emptyReturnSubtotalCents += amountCents;
    emptyReturnTaxAmountCents += invoiceTaxCents;
  }
  if (emptyReturnInvoices.length) {
    emptyReturnLineItems.push({
      description: "تكلفة فواتير إعادة الفارغ",
      fromTo: null,
      unit: "فاتورة إعادة الفارغ",
      quantity: emptyReturnInvoices.length,
      unitPrice: Math.round(emptyReturnSubtotalCents / emptyReturnInvoices.length) / 100,
      amount: emptyReturnSubtotalCents / 100,
      taxRate,
      taxAmount: emptyReturnTaxAmountCents / 100,
      totalAmount: (emptyReturnSubtotalCents + emptyReturnTaxAmountCents) / 100
    });
  }

  return {
    subtotal: subtotalCents / 100,
    taxAmount: taxAmountCents / 100,
    totalAmount: (subtotalCents + taxAmountCents) / 100,
    clearanceLineItems,
    emptyReturnLineItems
  };
}
