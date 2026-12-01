export const offers = [
  { code: "FIRST10", title: "10% off your first trip", desc: "Save up to ₹2,000 on any car.", type: "percent", value: 10, max: 2000, minDays: 1 },
  { code: "WEEKLY15", title: "15% off weekly rentals", desc: "Rent for 5 days or more and save up to ₹6,000.", type: "percent", value: 15, max: 6000, minDays: 5 },
  { code: "SAVE500", title: "Flat ₹500 off", desc: "On car rental of ₹5,000 or more.", type: "flat", value: 500, minAmount: 5000, minDays: 1 }
];

export function applyCoupon(code, rentalAmount, days) {
  const offer = offers.find((o) => o.code === code.trim().toUpperCase());
  if (!offer) return { ok: false, error: "That code isn't valid." };
  if (days < offer.minDays) return { ok: false, error: `${offer.code} needs a rental of ${offer.minDays} days or more.` };
  if (offer.minAmount && rentalAmount < offer.minAmount)
    return { ok: false, error: `${offer.code} needs a car rental of ₹${offer.minAmount.toLocaleString("en-IN")} or more.` };
  const amount = offer.type === "percent" ? Math.min(Math.round((rentalAmount * offer.value) / 100), offer.max) : offer.value;
  return { ok: true, offer, amount };
}
