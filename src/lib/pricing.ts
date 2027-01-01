// ─── Single Source of Truth for Base Prices ──────────────────────────────────
// Change any number below to update default prices across the entire site.
// Live per-date custom prices set in Supabase always override room base rates.

export const PRICING = {
  /** Default nightly rate for 1 Bedroom (Lake View), in INR */
  room1Night: 3000,
  /** Default nightly rate for 2 Bedrooms (Entire Floor), in INR */
  wholeFloorNight: 6000,
  /** Charge per extra adult (above 5 yrs) per night, in INR */
  extraAdultNight: 500,
  /** Additional speedboat trip to town (outside check-in/out), in INR */
  extraBoatTrip: 300,
  /** Typical OTA platform service fee range shown in comparison table, in INR */
  otaServiceFeeMin: 400,
  otaServiceFeeMax: 800,
} as const;

/** Format an integer INR amount as e.g. "₹3,000" */
export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

/** Schema.org priceRange string, e.g. "₹3,000 - ₹6,000" */
export const PRICE_RANGE_TEXT = `${formatINR(PRICING.room1Night)} - ${formatINR(PRICING.wholeFloorNight)}`;
