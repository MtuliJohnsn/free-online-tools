// Monetary amounts are whole cents internally; percentages use basis points.
export function moneyCents(text: string): number | null {
  if (!/^\d+(?:\.\d{0,2})?$/.test(text.trim())) return null;
  const value = Number(text);
  return Number.isFinite(value) && value >= 0 && value <= 100000000 ? Math.round(value * 100) : null;
}
export function percentBasisPoints(text: string): number | null {
  if (!/^\d+(?:\.\d{0,2})?$/.test(text.trim())) return null;
  const value = Number(text);
  return Number.isFinite(value) && value >= 0 && value <= 100 ? Math.round(value * 100) : null;
}
const validMoney = (value: number) => Number.isSafeInteger(value) && value >= 0 && value <= 10000000000;
const validRate = (value: number) => Number.isInteger(value) && value >= 0 && value <= 10000;
const rateAmount = (amount: number, basisPoints: number) => Math.round(amount * basisPoints / 10000);

export type WholesaleInput = { arv: number; repairs: number; fee: number; rule: number; offer: number; ownCosts: number };
export function wholesaleDeal(input: WholesaleInput) {
  const { arv, repairs, fee, rule, offer, ownCosts } = input;
  if (![arv, repairs, fee, offer, ownCosts].every(validMoney) || arv === 0 || !validRate(rule)) return null;
  const investorCeiling = rateAmount(arv, rule) - repairs;
  const maxSellerOffer = investorCeiling - fee;
  const investorPriceAtTarget = offer + fee;
  const grossHeadroom = investorCeiling - offer;
  return {
    investorCeiling, maxSellerOffer, investorPriceAtTarget, grossHeadroom,
    targetCushion: maxSellerOffer - offer,
    netAtTarget: fee - ownCosts,
    netAtInvestorCeiling: grossHeadroom >= 0 ? grossHeadroom - ownCosts : null,
  };
}

export type FlipInput = { resale: number; purchase: number; repairs: number; purchaseClosing: number; monthlyHolding: number; months: number; sellRate: number; otherCosts: number };
export function flipEstimate(input: FlipInput) {
  const { resale, purchase, repairs, purchaseClosing, monthlyHolding, months, sellRate, otherCosts } = input;
  if (![resale, purchase, repairs, purchaseClosing, monthlyHolding, otherCosts].every(validMoney) || resale === 0 || !validRate(sellRate) || !Number.isInteger(months) || months < 0 || months > 120) return null;
  const holding = monthlyHolding * months;
  const selling = rateAmount(resale, sellRate);
  const costBasis = purchase + repairs + purchaseClosing + holding + otherCosts;
  const costs = costBasis + selling;
  const profit = resale - costs;
  // Round up to a cent so a projected break-even is not below cost.
  const denominator = 10000 - sellRate;
  const estimate = denominator > 0 ? Math.floor(costBasis / denominator) * 10000 + Math.ceil((costBasis % denominator) * 10000 / denominator) : NaN;
  const breakEven = Number.isSafeInteger(estimate) ? estimate : null;
  return { holding, selling, costBasis, costs, profit, margin: profit / resale * 100, breakEven };
}

export type RentalInput = { rent: number; vacancy: number; operating: number; reserve: number; mortgage: number; invested: number };
export function rentalEstimate(input: RentalInput) {
  const { rent, vacancy, operating, reserve, mortgage, invested } = input;
  if (![rent, operating, reserve, mortgage, invested].every(validMoney) || !validRate(vacancy)) return null;
  const vacancyLoss = rateAmount(rent, vacancy);
  const effectiveRent = rent - vacancyLoss;
  const monthlyCashFlow = effectiveRent - operating - reserve - mortgage;
  const annualCashFlow = monthlyCashFlow * 12;
  return { vacancyLoss, effectiveRent, monthlyCashFlow, annualCashFlow, operating, reserve, mortgage, cashOnCash: invested > 0 ? annualCashFlow / invested * 100 : null };
}

export type RepairRange = { low: number; high: number };
export function renovationEstimate(items: RepairRange[], contingency: number) {
  if (items.length === 0 || items.length > 30 || !validRate(contingency) || !items.every(item => validMoney(item.low) && validMoney(item.high) && item.high >= item.low)) return null;
  const subtotalLow = items.reduce((total, item) => total + item.low, 0);
  const subtotalHigh = items.reduce((total, item) => total + item.high, 0);
  const bufferLow = rateAmount(subtotalLow, contingency);
  const bufferHigh = rateAmount(subtotalHigh, contingency);
  return { subtotalLow, subtotalHigh, bufferLow, bufferHigh, totalLow: subtotalLow + bufferLow, totalHigh: subtotalHigh + bufferHigh };
}
