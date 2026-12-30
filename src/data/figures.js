// Every figure used in the notes. Graphs use a 0 to 100 scale on both axes and are
// drawn from real functions, so tangencies and intersections are exact.
//
// line(f, from, to, colour, label, options)   options: dash, at [q, p], end ('start' puts the label at the left)
// Colours: d demand blue, s supply lilac, c cyan, k pink, w white

export const line = (f, from, to, colour, label, o = {}) => ({ f, from, to, colour, label, ...o });
export const vertical = (q, colour, label, o = {}) => ({ q, colour, label, ...o });
export const area = (points, colour) => ({ points, colour });
export const point = (q, p, o = {}) => ({ q, p, ...o });
export const graph = (alt, y, x, parts) => ({ type: 'graph', alt, y, x, ...parts });
export const formula = (rows, example) => ({ type: 'formula', rows, example });
export const cards = (items) => ({ type: 'cards', items });
export const table = (columns, rows, note) => ({ type: 'table', columns, rows, note });

export const flat = (p) => () => p;
export const D = (q) => 90 - 0.8 * q;
export const S = (q) => 10 + 0.8 * q;
export const up = (f, n) => (q) => f(q) + n;

// Competitive firm: fixed cost 900
export const AVC = (q) => 40 - q + 0.012 * q * q;
export const MC = (q) => 40 - 2 * q + 0.036 * q * q;
export const ATC = (q) => AVC(q) + 900 / q;
// Monopoly: total cost 500 + 10q + 0.2q²
export const mMC = (q) => 10 + 0.4 * q;
export const mATC = (q) => 500 / q + 10 + 0.2 * q;
export const mMR = (q) => 90 - 1.6 * q;
// Economy
export const AD = (q) => 88 - 0.8 * q;
export const SRAS = (q) => 0.8 * q;

const qAt = (price) => (2 + Math.sqrt(4 - 4 * 0.036 * (40 - price))) / 0.072;
const qLoss = qAt(28), qWin = qAt(60);
export const minATC = (() => { let q = 55; for (let i = 0; i < 40; i++) { const g = 0.024 * q ** 3 - q * q - 900; q -= g / (0.072 * q * q - 2 * q); } return q; })();
export const mcSlope = -1 + 0.024 * 35 - 900 / 1225;

export const baseFigures = {
  // Micro unit 1
  resources: cards([['Land', 'Anything from nature: soil, oil, water'], ['Labor', 'People’s time and effort'], ['Capital', 'Made tools: machines, buildings, vans'], ['Entrepreneurship', 'Bringing the others together and taking the risk']]),
  systems: table(['', 'Market', 'Command'], [['Who decides?', 'Buyers and sellers', 'The government'], ['Who owns resources?', 'Mostly private owners', 'Mostly the state'], ['What guides choices?', 'Prices and profit', 'A central plan']]),
  ppc: graph('A bowed-out production possibilities curve with efficient, inefficient and unattainable points', 'Phones', 'Cars', {
    lines: [line((q) => 85 * Math.sqrt(Math.max(0, 1 - (q / 85) ** 2)), 0, 85, 'd', 'PPC', { at: [80, 34] })],
    points: [point(51, 68, { label: 'Efficient', side: 'right' }), point(35, 38, { label: 'Inefficient', side: 'right' }), point(78, 84, { label: 'Out of reach', side: 'top' })] }),
  comparative: table(['In one day', 'Cakes', 'Pies', 'One pie costs'], [['Ana', '6', '3', '2 cakes'], ['Ben', '4', '4', '1 cake']], 'Ben gives up less for a pie, so Ben bakes pies and Ana bakes cakes. Any trade between 1 and 2 cakes per pie helps both.'),
  formulaNet: formula([['Economic cost', 'explicit cost + implicit cost'], ['Net benefit', 'total benefit − economic cost']], 'A concert worth $130 to you, with a $40 ticket and $60 of lost pay: 130 − 100 = $30. Go.'),
  marginal: graph('Marginal benefit falling and marginal cost rising, crossing at the best quantity', 'Dollars', 'Quantity', {
    lines: [line(D, 0, 98, 'd', 'MB'), line(S, 0, 98, 's', 'MC')], points: [point(50, 50, { guide: true, xl: 'Best' })] }),

  // Micro unit 2
  demandShift: graph('Demand shifting right', 'Price', 'Quantity', { lines: [line(up(D, -8), 0, 88, 'd', 'D₁', { dash: true }), line(up(D, 14), 6, 98, 'd', 'D₂')], arrows: [[44, 48, 66, 48]] }),
  supplyShift: graph('Supply shifting right', 'Price', 'Quantity', { lines: [line(up(S, 6), 0, 90, 's', 'S₁', { dash: true }), line(up(S, -16), 8, 98, 's', 'S₂')], arrows: [[42, 48, 64, 48]] }),
  elasticity: graph('A steep inelastic demand curve crossing a flatter elastic one', 'Price', 'Quantity', { lines: [line((q) => 50 - 3.2 * (q - 45), 31, 59, 'd', 'Inelastic', { end: 'start' }), line((q) => 50 - 0.3 * (q - 45), 4, 90, 's', 'Elastic')] }),
  supplyElasticity: graph('A steep inelastic supply curve crossing a flatter elastic one', 'Price', 'Quantity', { lines: [line((q) => 50 + 3.2 * (q - 45), 31, 59, 'd', 'Inelastic'), line((q) => 50 + 0.3 * (q - 45), 4, 90, 's', 'Elastic')] }),
  demandBoth: graph('Demand shifting right and left', 'Price', 'Quantity', { lines: [line(D, 0, 96, 'd', 'D', { dash: true }), line(up(D, 16), 8, 100, 'd', 'Rises'), line(up(D, -18), 0, 84, 's', 'Falls', { at: [58, 14] })] }),
  surplus: graph('Consumer surplus above the price and producer surplus below it', 'Price', 'Quantity', {
    areas: [area([[0, 90], [0, 50], [50, 50]], 'd'), area([[0, 10], [0, 50], [50, 50]], 's')], lines: [line(D, 0, 98, 'd', 'D'), line(S, 0, 98, 's', 'S')],
    points: [point(50, 50, { guide: true, xl: 'Q*', yl: 'P*' })], texts: [[5, 60, 'Consumer surplus'], [5, 36, 'Producer surplus']] }),
  surplusGoods: graph('A price above equilibrium, where quantity supplied is more than quantity demanded', 'Price', 'Quantity', {
    lines: [line(D, 0, 98, 'd', 'D'), line(S, 0, 98, 's', 'S'), line(flat(70), 0, 92, 'w', '', { thin: true })],
    points: [point(25, 70, { drop: true, xl: 'Qd' }), point(75, 70, { drop: true, xl: 'Qs' })], texts: [[50, 74, 'Surplus', 'middle']] }),
  ceiling: graph('A price ceiling below equilibrium with deadweight loss and a shortage', 'Price', 'Quantity', {
    areas: [area([[25, 70], [25, 30], [50, 50]], 'k')], lines: [line(D, 0, 98, 'd', 'D'), line(S, 0, 98, 's', 'S'), line(flat(30), 0, 96, 'w', 'Ceiling', { thin: true, at: [88, 34] })],
    points: [point(25, 30, { drop: true, xl: 'Qs' }), point(75, 30, { drop: true, xl: 'Qd' })], texts: [[50, 20, 'Shortage', 'middle'], [31, 49, 'DWL', 'start', 'ink']] }),
  imports: graph('World price below the domestic price, with imports between domestic supply and demand', 'Price', 'Quantity', {
    lines: [line(D, 0, 98, 'd', 'Domestic D', { at: [80, 34] }), line(S, 0, 98, 's', 'Domestic S', { at: [70, 88] }), line(flat(30), 0, 96, 'w', 'World price', { thin: true, at: [2, 34] })],
    points: [point(25, 30, { drop: true, xl: 'Qs' }), point(75, 30, { drop: true, xl: 'Qd' })], texts: [[50, 20, 'Imports', 'middle']] }),

  // Micro unit 3
  product: graph('Marginal product rising then falling through the peak of average product', 'Output per worker', 'Workers', {
    lines: [line((q) => 20 + 2.4 * q - 0.036 * q * q, 2, 68, 'd', 'MP'), line((q) => 20 + 1.2 * q - 0.012 * q * q, 2, 94, 's', 'AP')], points: [point(50, 50)], texts: [[53, 57, 'AP peaks where MP crosses it']] }),
  costs: graph('Marginal cost crossing average variable cost and average total cost at their lowest points', 'Cost per unit', 'Quantity', {
    lines: [line(MC, 2, 76, 's', 'MC'), line(ATC, 13, 92, 'k', 'ATC'), line(AVC, 2, 92, 'c', 'AVC')], points: [point(41.67, AVC(41.67)), point(minATC, ATC(minATC))] }),
  lrac: graph('A long-run average cost curve falling, flat, then rising', 'Average cost', 'Quantity', {
    lines: [line((q) => (q < 38 ? 32 + 0.032 * (38 - q) ** 2 : q > 62 ? 32 + 0.032 * (q - 62) ** 2 : 32), 2, 98, 's', 'LRAC')],
    texts: [[20, 60, 'Economies', 'start'], [20, 53, 'of scale', 'start'], [50, 22, 'Constant', 'middle'], [74, 60, 'Diseconomies', 'middle'], [74, 53, 'of scale', 'middle']] }),
  formulaProfit: formula([['Accounting profit', 'revenue − explicit costs'], ['Economic profit', 'revenue − explicit costs − implicit costs']], 'Revenue $90k, bills $60k, salary given up $40k. Accounting: $30k. Economic: −$10k.'),
  pcProfit: graph('A competitive firm producing where price equals marginal cost, with a profit box above average total cost', 'Price and cost', 'Quantity', {
    areas: [area([[0, 60], [qWin, 60], [qWin, ATC(qWin)], [0, ATC(qWin)]], 'd')], lines: [line(flat(60), 0, 96, 'd', 'P = MR'), line(MC, 2, 76, 's', 'MC'), line(ATC, 13, 84, 'k', 'ATC')],
    points: [point(qWin, 60, { drop: true, xl: 'Q*' })], texts: [[47, 51, 'Profit', 'middle']] }),
  pcLoss: graph('A competitive firm with price between average variable cost and average total cost, making a loss but staying open', 'Price and cost', 'Quantity', {
    areas: [area([[0, 28], [qLoss, 28], [qLoss, ATC(qLoss)], [0, ATC(qLoss)]], 'k')], lines: [line(flat(28), 0, 96, 'd', 'P = MR'), line(MC, 2, 76, 's', 'MC'), line(ATC, 13, 94, 'k', 'ATC'), line(AVC, 2, 94, 'c', 'AVC')],
    points: [point(qLoss, 28, { drop: true, xl: 'Q*' })], texts: [[14, 30.5, 'Loss', 'start', 'ink']] }),
  pcLongRun: graph('Long-run equilibrium with price equal to the minimum of average total cost', 'Price and cost', 'Quantity', {
    lines: [line(flat(ATC(minATC)), 0, 96, 'd', 'P = MR'), line(MC, 2, 76, 's', 'MC'), line(ATC, 13, 94, 'k', 'ATC')], points: [point(minATC, ATC(minATC), { guide: true, xl: 'Q*', yl: 'P*' })] }),

  // Micro unit 4
  structures: table(['', 'Firms', 'Product', 'Long-run profit'], [['Perfect competition', 'Very many', 'Identical', 'Zero'], ['Monopolistic competition', 'Many', 'Different', 'Zero'], ['Oligopoly', 'A few', 'Either', 'Possible'], ['Monopoly', 'One', 'Unique', 'Possible']]),
  monopoly: graph('A monopoly choosing quantity where marginal revenue equals marginal cost, with profit and deadweight loss', 'Price and cost', 'Quantity', {
    areas: [area([[0, 58], [40, 58], [40, 30.5], [0, 30.5]], 'd'), area([[40, 58], [40, 26], [66.67, 36.67]], 'k')],
    lines: [line(D, 0, 98, 'd', 'D'), line(mMR, 0, 56, 'c', 'MR', { at: [55, 7] }), line(mMC, 0, 96, 's', 'MC'), line(mATC, 8, 96, 'k', 'ATC', { at: [95, 29] })],
    points: [point(40, 58, { guide: true, xl: 'Qm', yl: 'Pm' }), point(40, 26)], texts: [[32.5, 50, 'Profit', 'middle'], [42, 42, 'DWL', 'start', 'ink']] }),
  priceDiscrimination: graph('Perfect price discrimination, where the seller captures all the surplus', 'Price', 'Quantity', {
    areas: [area([[0, 90], [0, 26], [80, 26]], 'd')], lines: [line(D, 0, 98, 'd', 'D = MR'), line(flat(26), 0, 96, 's', 'MC = ATC', { at: [84, 30] })], points: [point(80, 26, { drop: true, xl: 'Q*' })], texts: [[25, 44, 'All profit', 'middle']] }),
  monopComp: graph('Demand tangent to average total cost to the left of its minimum, giving zero economic profit', 'Price and cost', 'Quantity', {
    lines: [line((q) => ATC(35) + mcSlope * (q - 35), 0, 80, 'd', 'D'), line((q) => ATC(35) + mcSlope * (2 * q - 35), 0, 42, 'c', 'MR', { at: [43, 5] }), line(MC, 2, 74, 's', 'MC'), line(ATC, 13, 94, 'k', 'ATC')],
    points: [point(35, ATC(35), { guide: true, xl: 'Q*', yl: 'P*' }), point(35, MC(35))] }),
  gameMatrix: table(['', 'Rival: high price', 'Rival: low price'], [['You: high price', '$10m, $10m', '$2m, $14m'], ['You: low price', '$14m, $2m', '$5m, $5m']], 'Your payoff comes first. Whatever the rival does, a low price earns you more: 14 beats 10, and 5 beats 2.'),

  // Micro unit 5
  laborMarket: graph('A labor market where firms demand labor and households supply it', 'Wage', 'Workers', { lines: [line(D, 0, 98, 'd', 'D = MRP'), line(S, 0, 98, 's', 'S')], points: [point(50, 50, { guide: true, xl: 'L*', yl: 'W*' })] }),
  laborShift: graph('Labor demand shifting right and raising the wage', 'Wage', 'Workers', { lines: [line(up(D, -8), 0, 88, 'd', 'D₁', { dash: true }), line(up(D, 14), 6, 98, 'd', 'D₂'), line(S, 0, 96, 's', 'S')], points: [point(45, 46, { guide: true, xl: 'L₁', yl: 'W₁' }), point(58.75, 57, { guide: true, xl: 'L₂', yl: 'W₂' })] }),
  hiring: graph('A firm hiring where marginal revenue product meets the market wage', 'Wage', 'Workers', { lines: [line(D, 0, 98, 'd', 'MRP'), line(flat(40), 0, 94, 's', 'W = MRC')], points: [point(62.5, 40, { drop: true, xl: 'L*' })] }),
  monopsony: graph('A monopsony hiring where MRP equals MRC and paying the lower wage on the supply curve', 'Wage', 'Workers', {
    lines: [line(D, 0, 98, 'd', 'MRP'), line((q) => 15 + 0.5 * q, 0, 96, 's', 'S'), line((q) => 15 + q, 0, 82, 'k', 'MRC')],
    points: [point(75 / 1.8, 15 + 75 / 1.8), point(75 / 1.8, 15 + 37.5 / 1.8, { guide: true, xl: 'Lm', yl: 'Wm' })], drops: [[75 / 1.8, 15 + 75 / 1.8, 15 + 37.5 / 1.8]] }),

  // Micro unit 6
  socialEfficiency: graph('Marginal social benefit meeting marginal social cost', 'Benefit and cost', 'Quantity', { lines: [line(D, 0, 96, 'd', 'MSB'), line(S, 0, 96, 's', 'MSC')], points: [point(50, 50, { guide: true, xl: 'Efficient' })] }),
  negativeExternality: graph('A negative externality with marginal social cost above marginal private cost', 'Benefit and cost', 'Quantity', {
    areas: [area([[37.5, 60], [50, 50], [50, 70]], 'k')], lines: [line(D, 0, 96, 'd', 'MSB'), line(S, 0, 96, 's', 'MPC'), line(up(S, 20), 0, 80, 'k', 'MSC')],
    points: [point(37.5, 60, { drop: true, xl: 'Best' }), point(50, 50, { drop: true, xl: 'Market' })], texts: [[41.6, 60, 'DWL', 'start', 'ink']] }),
  goodsTypes: table(['', 'Rival', 'Nonrival'], [['Excludable', 'Private good: a sandwich', 'Club good: streaming'], ['Nonexcludable', 'Common resource: ocean fish', 'Public good: national defense']]),
  regulatedMonopoly: graph('A natural monopoly with the unregulated, fair-return and efficient prices', 'Price and cost', 'Quantity', {
    lines: [line(D, 0, 98, 'd', 'D', { at: [98, 6] }), line(mMR, 0, 56, 'c', 'MR', { at: [55, 7] }), line((q) => 15 + 1500 / q, 18, 97, 'k', 'ATC'), line(flat(15), 0, 97, 's', 'MC', { at: [98, 17] })],
    points: [point(46.875, 52.5, { label: 'Unregulated', side: 'right' }), point(64.84, 38.13, { label: 'P = ATC', side: 'top' }), point(93.75, 15, { label: 'P = MC', side: 'bottomleft' })] }),
  lorenz: graph('A Lorenz curve bowing below the line of equality', 'Share of income, %', 'Share of people, %', {
    areas: [{ between: [(q) => q, (q) => 100 * (q / 100) ** 2.3], from: 0, to: 100, colour: 's' }], lines: [line((q) => q, 0, 100, 'w', 'Equality', { thin: true, at: [48, 66] }), line((q) => 100 * (q / 100) ** 2.3, 0, 100, 's', 'Lorenz curve', { at: [74, 28] })] }),

  // Macro unit 1
  ppcGrowth: graph('A production possibilities curve shifting outward', 'Capital goods', 'Consumer goods', {
    lines: [line((q) => 66 * Math.sqrt(Math.max(0, 1 - (q / 66) ** 2)), 0, 66, 'd', 'Today', { dash: true, at: [30, 46] }), line((q) => 90 * Math.sqrt(Math.max(0, 1 - (q / 90) ** 2)), 0, 90, 'd', 'Later', { at: [80, 48] })], arrows: [[49, 49, 61, 61]] }),

  // Macro unit 2
  gdpParts: cards([['C: consumption', 'What households buy'], ['I: investment', 'Machines, buildings, new homes, inventories'], ['G: government', 'What governments buy, not transfer payments'], ['X − M: net exports', 'Sold abroad minus bought from abroad']]),
  gdpMisses: cards([['Unpaid work', 'Cooking, childcare, volunteering'], ['Hidden sales', 'Cash jobs and illegal trade'], ['Side effects', 'Pollution and used-up resources'], ['Fairness and free time', 'Who gets the income, and how hard they work']]),
  formulaUnemployment: formula([['Unemployment rate', 'unemployed ÷ labor force × 100'], ['Participation rate', 'labor force ÷ working-age population × 100']], '95 people work, 5 are looking and 60 do neither. The rate is 5 ÷ 100 = 5%.'),
  formulaCPI: formula([['CPI', 'basket now ÷ basket in base year × 100'], ['Inflation', '(new CPI − old CPI) ÷ old CPI × 100']], 'The basket cost $400 in the base year and $440 now. CPI is 110, so prices are up 10%.'),
  inflationWho: cards([['Gains', 'Borrowers with a fixed rate'], ['Loses', 'Lenders who set a fixed rate'], ['Loses', 'People with cash savings'], ['Loses', 'People on a fixed income']]),
  formulaDeflator: formula([['GDP deflator', 'nominal GDP ÷ real GDP × 100'], ['Real GDP', 'nominal GDP ÷ (deflator ÷ 100)']], 'Nominal $660b and a deflator of 110: 660 ÷ 1.10 = $600b.'),
  businessCycle: graph('Real GDP rising and falling around its long-run trend', 'Real GDP', 'Time', {
    lines: [line((q) => 30 + 0.4 * q, 0, 98, 'w', 'Potential', { thin: true, dash: true }), line((q) => 30 + 0.4 * q + 17 * Math.sin(q / 11.5), 0, 98, 'd', '')], texts: [[19, 60, 'Peak', 'middle'], [54.5, 28, 'Trough', 'middle'], [36, 63, 'Recession', 'start'], [75, 50, 'Expansion', 'start']] }),

  // Macro unit 3
  adShift: graph('Aggregate demand shifting right', 'Price level', 'Real GDP', { lines: [line(up(AD, -8), 0, 88, 'd', 'AD₁', { dash: true }), line(up(AD, 14), 6, 98, 'd', 'AD₂')], arrows: [[42, 46, 64, 46]] }),
  formulaMultiplier: formula([['Spending multiplier', '1 ÷ (1 − MPC)'], ['Tax multiplier', '−MPC ÷ (1 − MPC)']], 'MPC = 0.8. Spending: 1 ÷ 0.2 = 5. Tax: −0.8 ÷ 0.2 = −4.'),
  srasShift: graph('Short-run aggregate supply shifting left', 'Price level', 'Real GDP', { lines: [line(up(SRAS, 2), 4, 96, 's', 'SRAS₁', { dash: true }), line(up(SRAS, 24), 0, 86, 's', 'SRAS₂')], arrows: [[58, 48, 34, 48]] }),
  lras: graph('Vertical long-run aggregate supply shifting right', 'Price level', 'Real GDP', { lines: [vertical(45, 's', 'LRAS₁', { dash: true, to: 90 }), vertical(68, 's', 'LRAS₂', { to: 90 })], arrows: [[48, 50, 65, 50]] }),
  recessionaryGap: graph('AD and SRAS crossing to the left of LRAS, leaving a recessionary gap', 'Price level', 'Real GDP', {
    lines: [line(AD, 4, 98, 'd', 'AD'), line(SRAS, 6, 98, 's', 'SRAS'), vertical(72, 'w', 'LRAS', { to: 92 })], points: [point(55, 44, { guide: true, xl: 'Y₁', yl: 'PL₁' })], texts: [[63.5, 8, 'Gap', 'middle']], marks: [[72, 'Yf']] }),
  adasShock: graph('SRAS shifting left, lowering output and raising the price level', 'Price level', 'Real GDP', {
    lines: [line(AD, 4, 98, 'd', 'AD'), line(SRAS, 6, 98, 's', 'SRAS₁', { dash: true }), line(up(SRAS, 20), 0, 88, 's', 'SRAS₂')], points: [point(55, 44, { guide: true, xl: 'Y₁', yl: 'PL₁' }), point(42.5, 54, { guide: true, xl: 'Y₂', yl: 'PL₂' })] }),
  selfAdjust: graph('SRAS shifting right until output returns to potential', 'Price level', 'Real GDP', {
    lines: [line(AD, 4, 98, 'd', 'AD'), line(up(SRAS, 20), 0, 84, 's', 'SRAS₁', { dash: true }), line(SRAS, 6, 98, 's', 'SRAS₂'), vertical(55, 'w', 'LRAS', { to: 94 })], points: [point(42.5, 54), point(55, 44)], marks: [[42.5, 'Y₁'], [55, 'Yf']] }),
  fiscal: graph('AD shifting right to close a recessionary gap', 'Price level', 'Real GDP', {
    lines: [line(AD, 4, 96, 'd', 'AD₁', { dash: true }), line((q) => 112 - 0.8 * q, 18, 98, 'd', 'AD₂'), line(SRAS, 6, 98, 's', 'SRAS'), vertical(70, 'w', 'LRAS', { to: 92 })], points: [point(55, 44), point(70, 56)], marks: [[55, 'Y₁'], [70, 'Yf']] }),
  stabilizers: cards([['In a recession', 'Tax bills fall on their own'], ['In a recession', 'Unemployment benefits rise on their own'], ['In a boom', 'Tax bills rise on their own'], ['In a boom', 'Fewer people need benefits']]),

  // Macro unit 4
  assets: table(['', 'Liquid?', 'What you earn'], [['Cash', 'Fully', 'Nothing'], ['Savings account', 'Very', 'A little interest'], ['Bond', 'Somewhat', 'Fixed interest'], ['Stock', 'Somewhat', 'Dividends and price gains, with more risk']]),
  formulaFisher: formula([['Real rate', 'nominal rate − inflation'], ['Nominal rate', 'expected real rate + expected inflation']], 'A 7% loan with 3% inflation has a real rate of 4%.'),
  moneyJobs: cards([['Medium of exchange', 'You pay with it'], ['Unit of account', 'You compare prices with it'], ['Store of value', 'You save it for later']]),
  formulaMoneyMultiplier: formula([['Money multiplier', '1 ÷ reserve requirement'], ['Most new money', 'excess reserves × multiplier']], 'A $1,000 cash deposit at 10%: keep $100, lend $900, and 900 × 10 = $9,000 of new money at most.'),
  moneyMarket: graph('Vertical money supply meeting downward-sloping money demand', 'Nominal interest rate', 'Quantity of money', { lines: [line(D, 0, 98, 'd', 'MD'), vertical(50, 's', 'MS', { to: 92 })], points: [point(50, 50, { guide: true, yl: 'i*' })] }),
  reserveMarket: graph('Reserve demand flattening at the interest rate paid on reserves, with ample supply', 'Policy rate', 'Reserves', {
    lines: [line((q) => (q < 40 ? 86 - 1.15 * q : 40), 2, 96, 'd', 'Demand', { at: [82, 46] }), vertical(66, 's', 'Supply', { to: 90 })], points: [point(66, 40, { yl: 'Rate', guideY: true })] }),
  loanableFunds: graph('Loanable funds market with the real interest rate', 'Real interest rate', 'Loanable funds', { lines: [line(D, 0, 98, 'd', 'D'), line(S, 0, 98, 's', 'S')], points: [point(50, 50, { guide: true, xl: 'Q*', yl: 'r*' })] }),

  // Macro unit 5
  policyMix: table(['', 'Easy money', 'Tight money'], [['Fiscal push', 'AD up, rate unclear', 'Rate up, AD unclear'], ['Fiscal brake', 'Rate down, AD unclear', 'AD down, rate unclear']]),
  phillips: graph('A downward-sloping short-run Phillips curve and a vertical long-run Phillips curve', 'Inflation', 'Unemployment', {
    lines: [line((q) => 88 - 0.8 * q, 4, 96, 'd', 'SRPC'), vertical(50, 's', 'LRPC', { to: 92 })], points: [point(50, 48, { guide: true, xl: 'Natural rate' }), point(30, 64, { label: 'AD up', side: 'right' }), point(70, 32, { label: 'AD down', side: 'right' })] }),
  formulaQuantity: formula([['Quantity theory', 'money × velocity = price level × real GDP'], ['In growth rates', 'inflation ≈ money growth − real GDP growth']], 'Money grows 8% and output grows 3%, with steady velocity. Inflation is about 5%.'),
  deficitDebt: table(['Year', 'Deficit', 'Debt at year end'], [['1', '$100b', '$1,100b'], ['2', '$60b', '$1,160b'], ['3', '$20b', '$1,180b']], 'The deficit shrinks each year. The debt still grows.'),
  crowdingOut: graph('Demand for loanable funds shifting right and raising the real interest rate', 'Real interest rate', 'Loanable funds', {
    lines: [line(up(D, -8), 0, 88, 'd', 'D₁', { dash: true }), line(up(D, 14), 6, 98, 'd', 'D₂'), line(S, 0, 96, 's', 'S')], points: [point(45, 46, { guide: true, yl: 'r₁' }), point(58.75, 57, { guide: true, yl: 'r₂' })] }),
  growth: graph('Long-run aggregate supply shifting right', 'Price level', 'Real GDP', { lines: [line(AD, 4, 98, 'd', 'AD'), vertical(45, 's', 'LRAS₁', { dash: true, to: 90 }), vertical(68, 's', 'LRAS₂', { to: 90 })], points: [point(45, 52), point(68, 33.6)], marks: [[45, 'Y₁'], [68, 'Y₂']] }),
  growthPolicy: cards([['Build', 'Roads, ports, internet and power'], ['Teach', 'Schools, training and health'], ['Invent', 'Research and protection for new ideas'], ['Encourage', 'Reasons to save, invest and work']]),

  // Macro unit 6
  bopParts: cards([['Current account', 'Exports and imports'], ['Current account', 'Income from abroad and transfers'], ['Capital and financial account', 'Buying and selling stocks, bonds and firms'], ['Together', 'They always add up to zero']]),
  formulaExchange: formula([['Euros per dollar', '1 ÷ (dollars per euro)'], ['Cost in dollars', 'price in euros × dollars per euro']], 'A €50 shirt at $1.20 per euro costs 50 × 1.20 = $60.'),
  forex: graph('The market for dollars, priced in euros', 'Euros per dollar', 'Dollars', { lines: [line(D, 0, 98, 'd', 'D'), line(S, 0, 98, 's', 'S')], points: [point(50, 50, { guide: true, xl: 'Q*', yl: 'e*' })] }),
  forexShift: graph('Demand for a currency shifting right, so it appreciates', 'Price of the currency', 'Quantity of the currency', {
    lines: [line(up(D, -8), 0, 88, 'd', 'D₁', { dash: true }), line(up(D, 14), 6, 98, 'd', 'D₂'), line(S, 0, 96, 's', 'S')], points: [point(45, 46, { guide: true, yl: 'e₁' }), point(58.75, 57, { guide: true, yl: 'e₂' })] }),
  netExportsAD: graph('Appreciation lowering net exports and shifting aggregate demand left', 'Price level', 'Real GDP', {
    lines: [line(up(AD, 8), 4, 98, 'd', 'AD₁', { dash: true }), line(up(AD, -14), 0, 88, 'd', 'AD₂'), line(SRAS, 6, 96, 's', 'SRAS')], points: [point(60, 48, { guide: true, xl: 'Y₁', yl: 'PL₁' }), point(46.25, 37, { guide: true, xl: 'Y₂', yl: 'PL₂' })] }),
  capitalInflow: graph('Supply of loanable funds shifting right as foreign savings arrive', 'Real interest rate', 'Loanable funds', {
    lines: [line(D, 0, 98, 'd', 'D'), line(up(S, 8), 0, 88, 's', 'S₁', { dash: true }), line(up(S, -14), 6, 98, 's', 'S₂')], points: [point(45, 54, { guide: true, yl: 'r₁' }), point(58.75, 43, { guide: true, yl: 'r₂' })] })
};
