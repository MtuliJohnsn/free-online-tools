import { useState } from 'react';
import { Input } from '@/components/ui/FormControls';
import { Button } from '@/components/ui/Button';
import { calculateSellerPricing, type SellerPricingInput } from '@/lib/sellerPricing';

const DEFAULTS: SellerPricingInput = {
  price: 19.99, productCost: 5.5, shipping: 6, advertising: 2,
  fixedFee: 0.30, feePercent: 3, reservePercent: 5, targetMargin: 30,
};
type Field = keyof SellerPricingInput;
const FIELDS: { key: Field; label: string; percent?: boolean; hint?: string }[] = [
  { key: 'price', label: 'Selling price ($)', hint: 'Total pre-tax revenue for the order, including any shipping charged to the customer.' },
  { key: 'productCost', label: 'Product cost ($)' },
  { key: 'shipping', label: 'Shipping and packaging ($)' },
  { key: 'advertising', label: 'Estimated advertising cost per order ($)' },
  { key: 'fixedFee', label: 'Fixed payment or marketplace fee ($)' },
  { key: 'feePercent', label: 'Percentage fee (%)', percent: true },
  { key: 'reservePercent', label: 'Refund or other loss allowance (%)', percent: true, hint: 'A planning allowance on revenue, not a prediction of your refund rate.' },
  { key: 'targetMargin', label: 'Target contribution margin (%)', percent: true },
];
const initialValues = () => Object.fromEntries(Object.entries(DEFAULTS).map(([key, value]) => [key, String(value)])) as Record<Field, string>;
const money = (value: number) => value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });

export function SellerProfitCalculator() {
  const [values, setValues] = useState(initialValues);
  const numbers = Object.fromEntries(FIELDS.map(({key}) => [key, values[key].trim() === '' ? NaN : Number(values[key])])) as SellerPricingInput;
  const result = calculateSellerPricing(numbers);
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-bold text-navy-900">Model your order before listing a product</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">Replace the illustrative starting values with your supplier quote and your actual fee schedule. No accounts or store connection are needed.</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {FIELDS.map(({key, label, percent, hint}) => (
          <Input key={key} id={'seller-' + key} label={label} type="number" min={key === 'price' ? 0.01 : 0} max={percent ? 100 : 1e9} step="0.01" value={values[key]} hint={hint}
            onChange={event => setValues(current => ({ ...current, [key]: event.target.value }))} />
        ))}
      </div>
      <Button variant="secondary" onClick={() => setValues(initialValues())}>Reset example</Button>
      {!result ? <p role="alert" className="rounded-xl bg-error-50 p-4 text-error-700">Enter a positive selling price, non-negative costs, and percentages between 0 and 100.</p> : (
        <>
          <div aria-live="polite" className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm font-semibold text-slate-600">Estimated contribution per order</p>
              <p className={'mt-2 text-3xl font-bold ' + (result.contribution < 0 ? 'text-error-700' : 'text-success-700')}>{money(result.contribution)}</p>
              <p className="mt-2 text-sm text-slate-600">Contribution margin: {result.margin.toFixed(2)}%</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm font-semibold text-slate-600">Break-even selling price</p>
              <p className="mt-2 text-3xl font-bold text-navy-900">{result.breakEvenPrice === null ? 'Not attainable' : money(result.breakEvenPrice)}</p>
              <p className="mt-2 text-sm text-slate-600">Selling price for {numbers.targetMargin}% margin: <strong>{result.targetPrice === null ? 'Not attainable' : money(result.targetPrice)}</strong></p>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 p-5">
            <h3 className="text-lg font-bold text-navy-900">Where the selling price goes</h3>
            <dl className="mt-3 divide-y divide-slate-200 text-sm">
              {[
                ['Revenue', numbers.price],
                ['Product, packaging, shipping, ads and fixed fee', -result.fixedCosts],
                ['Percentage fees', -result.percentageFee],
                ['Loss allowance', -result.reserve],
                ['Contribution after these costs', result.contribution],
              ].map(([label, amount]) => (
                <div className="flex items-center justify-between gap-3 py-3" key={String(label)}><dt>{label}</dt><dd className="font-semibold tabular-nums">{money(Number(amount))}</dd></div>
              ))}
            </dl>
          </div>
          {(result.breakEvenPrice === null || result.targetPrice === null) && <p className="rounded-lg bg-amber-50 p-4 text-amber-900">A percentage-based fee, allowance and target margin that together reach 100% or more generally leave no room for fixed costs in this model. Review the assumptions.</p>}
        </>
      )}
      <p className="text-sm leading-6 text-slate-600">This is a planning estimate, not net business profit. It excludes income tax, subscriptions, labour and other overhead unless you include them as costs. Real processors may round fees differently or charge on shipping and taxes. Check actual invoices and terms.</p>
    </div>
  );
}
