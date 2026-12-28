// Graph-building problems. shift: d or s for the curve, r or l for the direction.
const market = (good) => ({ y: `Price of ${good}`, x: `Quantity of ${good}`, down: 'Demand', up: 'Supply', wrongAxes: ['Price level', 'Real GDP'], wrongCurves: ['Marginal cost', 'Aggregate demand'] });
const economy = { y: 'Price level', x: 'Real GDP', down: 'Aggregate demand', up: 'Short-run aggregate supply', wrongAxes: ['Unemployment rate', 'Price of the good'], wrongCurves: ['Demand', 'Supply'] };

export const problems = [
  { id: 'oat-milk', course: 'Micro', name: 'A study makes oat milk popular', ...market('oat milk'), shift: 'dr',
    text: 'The market for oat milk is in equilibrium. Then a widely shared study links oat milk to better sleep. Show the effect on equilibrium price and quantity.',
    hint: 'Who reacts to the study first, buyers or sellers?', why: 'People want more at every price, so demand shifts right.', result: 'Price and quantity both rise.' },
  { id: 'cocoa', course: 'Micro', name: 'Bad weather hits cocoa farms', ...market('cocoa'), shift: 'sl',
    text: 'The market for cocoa is in equilibrium. Heavy rain destroys part of the crop. Show the effect on equilibrium price and quantity.',
    hint: 'Do people want less cocoa, or is there less to sell?', why: 'There is less cocoa to sell at every price, so supply shifts left.', result: 'Price rises and quantity falls.' },
  { id: 'phones', course: 'Micro', name: 'Phone batteries get cheaper', ...market('phones'), shift: 'sr',
    text: 'The market for phones is in equilibrium. The batteries inside them become much cheaper to make. Show the effect on equilibrium price and quantity.',
    hint: 'A battery is an input. Whose costs change?', why: 'Phones cost less to make, so supply shifts right.', result: 'Price falls and quantity rises.' },
  { id: 'meals', course: 'Micro', name: 'Incomes fall, restaurants feel it', ...market('restaurant meals'), shift: 'dl',
    text: 'Restaurant meals are a normal good, and the market is in equilibrium. Household incomes fall. Show the effect on equilibrium price and quantity.',
    hint: 'What does “normal good” tell you about income and demand?', why: 'With less income, people buy less of a normal good, so demand shifts left.', result: 'Price and quantity both fall.' },
  { id: 'nurses', course: 'Micro', name: 'Hospitals need more nurses', y: 'Wage of nurses', x: 'Number of nurses', down: 'Labor demand', up: 'Labor supply', wrongAxes: ['Price of care', 'Real GDP'], wrongCurves: ['Marginal cost', 'Product supply'], shift: 'dr',
    text: 'The labor market for nurses is competitive and in equilibrium. An aging population raises demand for hospital care. Show the effect on the wage and the number of nurses hired.',
    hint: 'Demand for nurses comes from demand for care. Who hires nurses?', why: 'Labor demand is derived demand. More demand for care raises MRP, so labor demand shifts right.', result: 'The wage and employment both rise.' },
  { id: 'confidence', course: 'Macro', name: 'Households lose confidence', ...economy, shift: 'dl',
    text: 'An economy is in short-run equilibrium. Households grow worried about their jobs and cut back on spending. Show the effect on the price level and real GDP.',
    hint: 'Consumption is part of which curve?', why: 'Consumption is part of aggregate demand, so AD shifts left.', result: 'The price level and real GDP both fall.' },
  { id: 'oil', course: 'Macro', name: 'Oil prices jump', ...economy, shift: 'sl',
    text: 'An economy is in short-run equilibrium. The price of imported oil rises sharply. Show the effect on the price level and real GDP.',
    hint: 'Oil is an input for almost every firm.', why: 'Production costs rise across the economy, so SRAS shifts left.', result: 'The price level rises while real GDP falls. That is stagflation.' },
  { id: 'spending', course: 'Macro', name: 'The government builds railways', ...economy, shift: 'dr',
    text: 'An economy is in a recessionary gap. The government spends heavily on new railways. Show the short-run effect on the price level and real GDP.',
    hint: 'Think about C + I + G + net exports. You are asked about the short run.', why: 'Government spending is part of aggregate demand, so AD shifts right.', result: 'The price level and real GDP both rise.' },
  { id: 'deficit', course: 'Macro', name: 'The government borrows more', y: 'Real interest rate', x: 'Quantity of loanable funds', down: 'Demand for loanable funds', up: 'Supply of loanable funds', wrongAxes: ['Nominal interest rate', 'Quantity of money'], wrongCurves: ['Money demand', 'Money supply'], shift: 'dr',
    text: 'The government runs a larger budget deficit and borrows to pay for it. Treat the borrowing as a change in demand. Show the effect in the loanable funds market.',
    hint: 'Borrowers are on one side of this market. Which one?', why: 'The government joins the borrowers, so demand for loanable funds shifts right.', result: 'The real interest rate and the quantity of funds both rise.' },
  { id: 'dollar', course: 'Macro', name: 'Savers in Europe want American assets', y: 'Euros per dollar', x: 'Quantity of dollars', down: 'Demand for dollars', up: 'Supply of dollars', wrongAxes: ['Dollars per euro', 'Quantity of euros'], wrongCurves: ['Money demand', 'Money supply'], shift: 'dr',
    text: 'Real interest rates rise in the United States compared with Europe. Focus on European savers. Show the effect in the market for dollars.',
    hint: 'What do European savers need before they can buy American bonds?', why: 'They need dollars to buy American assets, so demand for dollars shifts right.', result: 'The dollar appreciates and more dollars are traded.' }
];
