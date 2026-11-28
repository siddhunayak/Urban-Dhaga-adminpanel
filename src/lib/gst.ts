import { parseFiniteNumber } from "@/lib/validators";

export const MERCHANDISE_GST_RATE = 5.0;

export interface MerchandiseGstItem {
  key: string;
  label: string;
  gstRate: number;
  hsnCode: string;
}

export const MERCHANDISE_GST_ITEMS: readonly MerchandiseGstItem[] = [
  { key: "classic-round-neck-tshirt", label: "Classic Round Neck T-Shirt", gstRate: 5.0, hsnCode: "6109" },
  { key: "polo", label: "Polo", gstRate: 5.0, hsnCode: "6105" },
  { key: "oversized", label: "Oversized", gstRate: 5.0, hsnCode: "6109" },
  { key: "hoodies", label: "Hoodies", gstRate: 5.0, hsnCode: "6110" },
  { key: "zipper", label: "Zipper", gstRate: 5.0, hsnCode: "6110" },
  { key: "varsity", label: "Varsity", gstRate: 5.0, hsnCode: "6101" },
] as const;

const MERCHANDISE_KEYWORD_RE =
  /\b(round[\s-]*neck|polo|oversized|hoodies?|zipper|varsity|t-?shirt|tee)\b/i;

/**
 * Resolves the standard 5% Merchandise GST rate when a product/line item is
 * apparel or matches one of the 6 merchandise garment types.
 */
export function resolveMerchandiseGstRate(
  nameOrTitle?: string | null,
  category?: string | null
): number | null {
  if (typeof category === "string" && category.trim().toUpperCase() === "APPAREL") {
    return MERCHANDISE_GST_RATE;
  }
  if (typeof nameOrTitle === "string" && MERCHANDISE_KEYWORD_RE.test(nameOrTitle)) {
    return MERCHANDISE_GST_RATE;
  }
  return null;
}

export function resolveDefaultGstRate(opts: {
  explicitGstRate?: unknown;
  productGstRate?: number | null;
  name?: string | null;
  category?: string | null;
}): number | null {
  if (
    opts.explicitGstRate !== undefined &&
    opts.explicitGstRate !== null &&
    opts.explicitGstRate !== ""
  ) {
    return parseFiniteNumber(opts.explicitGstRate);
  }
  const merchandiseRate = resolveMerchandiseGstRate(opts.name, opts.category);
  if (merchandiseRate !== null) return merchandiseRate;
  if (typeof opts.productGstRate === "number" && Number.isFinite(opts.productGstRate)) {
    return opts.productGstRate;
  }
  return MERCHANDISE_GST_RATE;
}
