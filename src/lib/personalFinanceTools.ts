// Monetary inputs use cents. Estimated installment calculations retain full precision
// until display; debt simulation rounds monthly interest to cents.
const validMoney = (value: number) => Number.isSafeInteger(value) && value >= 0 && value <= 10000000000;
const validRate = (value: number) => Number.isInteger(value) && value >= 0 && value <= 10000;
const validInteger = (value: number, min: number, max: number) => Number.isInteger(value) && value >= min && value <= max;
export function fixedInstallment(principal: number, rate: number, months: number) {
  if (!validMoney(principal) || !validRate(rate) || !validInteger(months,1,600)) return null;
  const r = rate / 120000;
  const monthly = r === 0 ? principal / months : principal * r / -Math.expm1(-months * Math.log1p(r));
  const total = monthly * months;
  return { monthly, total, interest: Math.max(0,total-principal) };
}

export type MortgageInput = { home: number; down: number; rate: number; years: number; annualTaxes: number; annualInsurance: number; hoa: number; mortgageInsurance: number };
export function mortgageEstimate(input: MortgageInput) {
  const { home, down, rate, years, annualTaxes, annualInsurance, hoa, mortgageInsurance } = input;
  if (![home,down,annualTaxes,annualInsurance,hoa,mortgageInsurance].every(validMoney) || home === 0 || down > home || !validInteger(years,1,50)) return null;
  const financed = home - down;
  const loan = fixedInstallment(financed,rate,years*12);
  if (!loan) return null;
  const extras = annualTaxes/12 + annualInsurance/12 + hoa + mortgageInsurance;
  return { financed, principalInterest:loan.monthly, loanInterest:loan.interest, totalLoanPayments:loan.total, extras, monthlyTotal:loan.monthly + extras, downPercent:down/home*100 };
}

export type CarInput = { price:number; fees:number; down:number; trade:number; payoff:number; rate:number; months:number };
export function carEstimate(input: CarInput) {
  const {price,fees,down,trade,payoff,rate,months} = input;
  if (![price,fees,down,trade,payoff].every(validMoney) || price === 0 || !validInteger(months,1,120)) return null;
  const tradeEquity = trade-payoff;
  const financed = price+fees-down-tradeEquity;
  const loan=fixedInstallment(financed,rate,months);
  if (!loan) return null;
  return { tradeEquity, financed, monthly:loan.monthly, interest:loan.interest, totalPayments:loan.total, cashPayments:down+loan.total };
}

export type SavingsInput = { goal:number; balance:number; monthly:number; rate:number; months:number };
export function savingsEstimate(input:SavingsInput) {
  const {goal,balance,monthly,rate,months}=input;
  if (![goal,balance,monthly].every(validMoney) || goal === 0 || !validRate(rate) || rate > 2000 || !validInteger(months,1,360)) return null;
  const r=rate/120000;
  const growth=r===0?1:Math.exp(months*Math.log1p(r));
  const annuity=r===0?months:Math.expm1(months*Math.log1p(r))/r;
  const projected=balance*growth+monthly*annuity;
  const contributions=monthly*months;
  // Round the required monthly deposit upward to the next cent.
  const required=Math.max(0,Math.ceil((goal-balance*growth)/annuity-1e-7));
  return {projected,contributions,estimatedInterest:Math.max(0,projected-balance-contributions),required, gap:Math.max(0,goal-projected), meetsGoal:projected+1e-7>=goal};
}
export type DebtOutcome = { status:'paid'; months:number; interest:number; totalPaid:number; lastPayment:number } | {status:'not-reducing'; firstInterest:number} | {status:'limit'; remaining:number};
export function debtPayoff(balance:number,rate:number,payment:number):DebtOutcome|null {
  if (!validMoney(balance) || !validRate(rate) || !validMoney(payment) || balance===0 || payment===0) return null;
  const firstInterest=Math.round(balance*rate/120000);
  if (payment<=firstInterest) return {status:'not-reducing',firstInterest};
  let remaining=balance, interest=0,totalPaid=0,lastPayment=0;
  for(let month=1;month<=1200;month++) {
    const monthlyInterest=Math.round(remaining*rate/120000);
    interest+=monthlyInterest;
    const due=remaining+monthlyInterest;
    lastPayment=Math.min(payment,due);
    remaining=due-lastPayment;
    totalPaid+=lastPayment;
    if(remaining===0) return {status:'paid',months:month,interest,totalPaid,lastPayment};
  }
  return {status:'limit',remaining};
}
export type FuelInput={distance:number; efficiency:number; unitPrice:number; metric:boolean; roundTrip:boolean; trips:number; otherCosts:number; people:number};
export function fuelEstimate(input:FuelInput) {
  const {distance,efficiency,unitPrice,metric,roundTrip,trips,otherCosts,people}=input;
  if(!Number.isFinite(distance)||distance<0||distance>100000||!Number.isFinite(efficiency)||efficiency<=0||efficiency>1000||efficiency<0.01||!Number.isFinite(unitPrice)||unitPrice<0||unitPrice>1000||!validMoney(otherCosts)||!validInteger(trips,1,365)||!validInteger(people,1,100)) return null;
  const totalDistance=distance*(roundTrip?2:1)*trips;
  const fuel=metric?totalDistance*efficiency/100:totalDistance/efficiency;
  const fuelCost=fuel*unitPrice*100;
  const total=fuelCost+otherCosts;
  return {totalDistance,fuel,fuelCost,total,perPerson:total/people};
}
