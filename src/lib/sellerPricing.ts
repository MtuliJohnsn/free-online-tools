export type SellerPricingInput = {
  price: number;
  productCost: number;
  shipping: number;
  advertising: number;
  fixedFee: number;
  feePercent: number;
  reservePercent: number;
  targetMargin: number;
};

// A contribution model for a single order, not an accounting or tax calculation.
// Fee and reserve percentages both apply to the selling price.
export function calculateSellerPricing(input: SellerPricingInput) {
  const { price, productCost, shipping, advertising, fixedFee, feePercent, reservePercent, targetMargin } = input;
  if (Object.values(input).some(value => !Number.isFinite(value) || value < 0 || value > 1e9) ||
      price <= 0 || [feePercent, reservePercent, targetMargin].some(value => value > 100)) return null;
  const fixedCosts = productCost + shipping + advertising + fixedFee;
  const variableRate = (feePercent + reservePercent) / 100;
  const percentageFee = price * feePercent / 100;
  const reserve = price * reservePercent / 100;
  const contribution = price - fixedCosts - percentageFee - reserve;
  const margin = contribution / price * 100;

  function minimumPrice(target: number) {
    const denominator = 1 - variableRate - target / 100;
    if (denominator < -1e-12) return null;
    if (denominator <= 1e-12) return fixedCosts === 0 ? 0.01 : null;
    // Round up to the next cent so rounding cannot reduce the requested margin.
    return Math.max(0.01, Math.ceil(fixedCosts / denominator * 100 - 1e-8) / 100);
  }
  return { fixedCosts, percentageFee, reserve, contribution, margin, breakEvenPrice: minimumPrice(0), targetPrice: minimumPrice(targetMargin) };
}
