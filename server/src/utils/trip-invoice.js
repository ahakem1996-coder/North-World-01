function amountToCents(value) {
  return Math.round(Number(value || 0) * 100);
}

function taxForCents(amountCents, taxRate) {
  return Math.round(amountCents * taxRate / 100);
}

export function calculateTripInvoiceAmounts(trips, taxRate) {
  const clearanceLineItems = [];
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

  return {
    subtotal: subtotalCents / 100,
    taxAmount: taxAmountCents / 100,
    totalAmount: (subtotalCents + taxAmountCents) / 100,
    clearanceLineItems
  };
}
