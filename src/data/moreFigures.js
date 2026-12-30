// The rest of the AP graphs. Same drawing rules as figures.js: a 0 to 100 scale and real functions.
import { baseFigures, line, vertical, area, point, graph, flat, D, S, up, AVC, MC, ATC, mMC, mMR, AD, SRAS, minATC, mATC } from './figures.js';

const pair = (alt, left, right) => ({ type: 'pair', alt, left, right });
const titled = (title, g) => ({ ...g, title });
const low = ATC(minATC); // lowest average total cost: the long-run price
const thin = { thin: true };
const old = { dash: true };
const q60 = (2 + Math.sqrt(4 - 0.144 * -20)) / 0.072;
const q28 = (2 + Math.sqrt(4 - 0.144 * 12)) / 0.072;
const ppc = (r) => (q) => r * Math.sqrt(Math.max(0, 1 - (q / r) ** 2));
const firm = (lines, points, more = {}) => titled('One firm', graph('One firm', 'Price and cost', 'Quantity', { lines: [...lines, line(MC, 2, 74, 's', 'MC'), line(ATC, 13, 90, 'k', 'ATC')], points, ...more }));
const economy = (alt, parts) => graph(alt, 'Price level', 'Real GDP', parts);
const funds = (alt, parts) => graph(alt, 'Real interest rate', 'Loanable funds', parts);
const right = (x) => [line(up(x, -8), 0, 88, 'd', 'D₁', old), line(up(x, 14), 6, 98, 'd', 'D₂')];
const supplyRight = [line(up(S, 8), 0, 88, 's', 'S₁', old), line(up(S, -14), 6, 98, 's', 'S₂')];

const cs = (1 + Math.sqrt(1 + 4 * 0.036 * 35)) / 0.072; // short-run monopolistic competition
const cD = (q) => 75 - 0.5 * q;
const TR = (q) => (q * (90 - 0.8 * q)) / 30;
const TP = (q) => (20 * q + 1.2 * q * q - 0.012 * q ** 3) / 38;
const TVC = (q) => (AVC(q) * q) / 28;
const topTP = (2.4 + Math.sqrt(5.76 + 4 * 0.036 * 20)) / 0.072;
const kink = (floor) => (q) => Math.max(86 - 1.15 * q, floor);
const wS = (q) => 15 + 0.5 * q;
const wMRC = (q) => 15 + q;
const lc = 75 / 1.3, lm = 75 / 1.8;
const entryQ = (92 - low) / 0.8, exitQ = (76 - low) / 0.8;

export const moreFigures = {
  // Micro unit 1
  ppcConstant: graph('A straight-line production possibilities curve', 'Pies', 'Cakes', { lines: [line((q) => 80 - q, 0, 80, 'd', 'PPC', { at: [66, 24] })], points: [point(20, 60), point(50, 30)], texts: [[46, 60, 'Each cake always', 'start'], [46, 53, 'costs the same', 'start']] }),
  // Micro unit 2
  demandMove: graph('A lower price moving buyers down along one demand curve', 'Price', 'Quantity', { lines: [line(D, 0, 98, 'd', 'D')], points: [point(25, 70, { guide: true, xl: 'Q₁', yl: 'P₁' }), point(62.5, 40, { guide: true, xl: 'Q₂', yl: 'P₂' })], arrows: [[34, 72, 60, 51]] }),
  elasticExtremes: graph('A vertical, perfectly inelastic demand curve and a flat, perfectly elastic one', 'Price', 'Quantity', { lines: [vertical(38, 'd', 'Perfectly inelastic', { to: 88 }), line(flat(42), 0, 90, 's', '')], texts: [[52, 48, 'Perfectly elastic', 'start']] }),
  revenueDemand: pair('Demand is elastic while total revenue rises, unit elastic at its peak and inelastic after it',
    titled('Demand and MR', graph('Demand and marginal revenue', 'Price', 'Quantity', { lines: [line(D, 0, 98, 'd', 'D'), line(mMR, 0, 56.2, 'c', 'MR', { at: [37, 12] })], points: [point(56.25, 45, { label: 'Unit elastic', drop: true })], texts: [[24, 80, 'Elastic', 'start'], [82, 34, 'Inelastic', 'start']] })),
    titled('Total revenue', graph('Total revenue rising then falling', 'Total revenue', 'Quantity', { lines: [line(TR, 0, 98, 'k', 'TR')], points: [point(56.25, TR(56.25), { drop: true, xl: 'MR = 0' })] }))),
  doubleShift: graph('Demand and supply both shifting right, so quantity rises and price is uncertain', 'Price', 'Quantity', { lines: [line(D, 0, 88, 'd', 'D₁', old), line(up(D, 14), 6, 98, 'd', 'D₂'), line(S, 0, 88, 's', 'S₁', old), line(up(S, -14), 6, 98, 's', 'S₂')], points: [point(50, 50, { guide: true, xl: 'Q₁', yl: 'P' }), point(67.5, 50, { drop: true, xl: 'Q₂' })] }),
  floor: graph('A price floor above equilibrium causing a surplus and deadweight loss', 'Price', 'Quantity', { areas: [area([[25, 70], [25, 30], [50, 50]], 'k')], lines: [line(D, 0, 98, 'd', 'D'), line(S, 0, 98, 's', 'S'), line(flat(70), 0, 88, 'w', 'Floor', thin)], points: [point(25, 70, { drop: true, xl: 'Qd' }), point(75, 70, { drop: true, xl: 'Qs' })], texts: [[50, 75, 'Surplus', 'middle'], [31, 49, 'DWL', 'start', 'ink']] }),
  tax: graph('A per-unit tax putting a wedge between the price buyers pay and the price sellers keep', 'Price', 'Quantity', { areas: [area([[0, 60], [37.5, 60], [37.5, 40], [0, 40]], 'd'), area([[37.5, 60], [37.5, 40], [50, 50]], 'k')], lines: [line(D, 0, 98, 'd', 'D'), line(S, 0, 98, 's', 'S', old), line(up(S, 20), 0, 80, 's', 'S + tax')], points: [point(37.5, 60, { guide: true, xl: 'Q tax', yl: 'Pay' }), point(37.5, 40, { guideY: true, yl: 'Keep' }), point(50, 50, { drop: true, xl: 'Q*' })], texts: [[1.5, 50, 'Tax revenue', 'start'], [38.4, 50, 'DWL', 'start', 'ink']] }),
  subsidy: graph('A per-unit subsidy lowering the price buyers pay and pushing quantity past the efficient amount', 'Price', 'Quantity', { areas: [area([[50, 50], [62.5, 40], [62.5, 60]], 'k')], lines: [line(D, 0, 98, 'd', 'D'), line(S, 0, 98, 's', 'S', old), line(up(S, -20), 13, 98, 's', 'S + subsidy', { at: [82, 48] })], points: [point(62.5, 40, { guide: true, xl: 'Q sub', yl: 'Pay' }), point(62.5, 60, { guideY: true, yl: 'Get' }), point(50, 50, { drop: true, xl: 'Q*' })], texts: [[52.8, 50, 'DWL', 'start', 'ink']] }),
  exports: graph('World price above the domestic price, with exports between domestic demand and supply', 'Price', 'Quantity', { lines: [line(D, 0, 98, 'd', 'Domestic D', { at: [80, 34] }), line(S, 0, 98, 's', 'Domestic S', { at: [62, 92] }), line(flat(70), 0, 92, 'w', 'World price', thin)], points: [point(25, 70, { drop: true, xl: 'Qd' }), point(75, 70, { drop: true, xl: 'Qs' })], texts: [[50, 76, 'Exports', 'middle']] }),
  tariff: graph('A tariff raising the price above the world price, with revenue and two deadweight loss triangles', 'Price', 'Quantity', { areas: [area([[37.5, 40], [62.5, 40], [62.5, 30], [37.5, 30]], 'd'), area([[25, 30], [37.5, 30], [37.5, 40]], 'k'), area([[62.5, 30], [62.5, 40], [75, 30]], 'k')], lines: [line(D, 0, 98, 'd', 'D'), line(S, 0, 98, 's', 'S'), line(flat(30), 0, 94, 'w', 'World', thin), line(flat(40), 0, 94, 'w', '+ tariff', thin)], points: [point(25, 30, { drop: true, xl: 'S₁' }), point(37.5, 40, { drop: true, xl: 'S₂' }), point(62.5, 40, { drop: true, xl: 'D₂' }), point(75, 30, { drop: true, xl: 'D₁' })], texts: [[50, 35, 'Revenue', 'middle'], [50, 18, 'Pink: DWL', 'middle']] }),

  // Micro unit 3
  totalProduct: graph('Total product rising quickly, then slowly, then falling', 'Total output', 'Workers', { lines: [line(TP, 0, 94, 'd', 'TP')], points: [point(33.33, TP(33.33), { label: 'Diminishing returns begin', drop: true }), point(topTP, TP(topTP), { drop: true, xl: 'MP = 0' })] }),
  totalCosts: graph('Total cost sitting above total variable cost by the amount of fixed cost', 'Total dollars', 'Quantity', { lines: [line((q) => TVC(q) + 900 / 28, 0, 68, 's', 'TC'), line(TVC, 0, 74, 'c', 'TVC'), line(flat(900 / 28), 0, 90, 'k', 'TFC')], drops: [[56, TVC(56), TVC(56) + 900 / 28]], texts: [[54.5, TVC(56) + 14, 'TFC', 'end']] }),
  costsGap: graph('The gap between average total cost and average variable cost shrinking as output grows', 'Cost per unit', 'Quantity', { lines: [line(ATC, 13, 92, 'k', 'ATC'), line(AVC, 2, 92, 'c', 'AVC')], drops: [[24, AVC(24), ATC(24)], [70, AVC(70), ATC(70)]], texts: [[26, 30, 'AFC, big', 'start'], [60, 18, 'AFC, small', 'start']] }),
  shutdown: graph('Price below the lowest average variable cost, so the firm shuts down', 'Price and cost', 'Quantity', { lines: [line(flat(12), 0, 94, 'd', 'P = MR'), line(MC, 2, 74, 's', 'MC'), line(ATC, 13, 92, 'k', 'ATC'), line(AVC, 2, 92, 'c', 'AVC')], points: [point(41.67, AVC(41.67), { guideY: true, yl: 'Shut' })], texts: [[4, 5, 'P is below AVC everywhere: Q = 0', 'start']] }),
  firmSupply: graph('The part of marginal cost above average variable cost, which is the firm’s short-run supply', 'Price and cost', 'Quantity', { lines: [line(MC, 2, 41.67, 's', '', { ...old, thin: true }), line(MC, 41.67, 74, 's', 'Firm’s supply', { at: [54, 95] }), line(AVC, 2, 92, 'c', 'AVC')], points: [point(41.67, AVC(41.67))], texts: [[43, 11, 'Starts here', 'start']] }),
  marketFirm: pair('A competitive market setting the price and one firm taking it, in long-run equilibrium',
    titled('The market', graph('The market', 'Price', 'Quantity', { lines: [line((q) => low + 40 - 0.8 * q, 0, 86, 'd', 'D'), line((q) => low - 40 + 0.8 * q, 3, 96, 's', 'S')], points: [point(50, low, { guide: true, xl: 'Q*', yl: 'P*' })] })),
    firm([line(flat(low), 0, 92, 'd', 'P = MR')], [point(minATC, low, { guide: true, xl: 'q*', yl: 'P*' })])),
  entry: pair('Profit bringing entry, so market supply shifts right and the price falls to the lowest average total cost',
    titled('The market', graph('The market', 'Price', 'Quantity', { lines: [line((q) => 92 - 0.8 * q, 0, 98, 'd', 'D'), line((q) => 28 + 0.8 * q, 0, 84, 's', 'S₁', old), line((q) => low + 0.8 * (q - entryQ), 22, 98, 's', 'S₂')], points: [point(40, 60, { guide: true, yl: 'P₁' }), point(entryQ, low, { guide: true, yl: 'P₂' })] })),
    firm([line(flat(60), 0, 86, 'd', 'P₁', { ...old, at: [78, 65] }), line(flat(low), 0, 92, 'd', 'P₂')], [point(q60, 60, { drop: true, xl: 'q₁' }), point(minATC, low, { drop: true, xl: 'q₂' })])),
  exit: pair('Losses causing exit, so market supply shifts left and the price rises to the lowest average total cost',
    titled('The market', graph('The market', 'Price', 'Quantity', { lines: [line((q) => 76 - 0.8 * q, 0, 84, 'd', 'D'), line((q) => -20 + 0.8 * q, 26, 98, 's', 'S₁', old), line((q) => low + 0.8 * (q - exitQ), 2, 96, 's', 'S₂')], points: [point(60, 28, { guide: true, yl: 'P₁' }), point(exitQ, low, { guide: true, yl: 'P₂' })] })),
    firm([line(flat(28), 0, 92, 'd', 'P₁', old), line(flat(low), 0, 92, 'd', 'P₂')], [point(q28, 28, { drop: true, xl: 'q₁' }), point(minATC, low, { drop: true, xl: 'q₂' })])),

  // Micro unit 4
  monopolyLoss: graph('A monopoly whose average total cost is above its price, so it makes a loss', 'Price and cost', 'Quantity', { areas: [area([[0, 68], [40, 68], [40, 58], [0, 58]], 'k')], lines: [line(D, 0, 98, 'd', 'D'), line(mMR, 0, 56, 'c', 'MR', { at: [55, 7] }), line(mMC, 0, 96, 's', 'MC', { at: [97, 45] }), line((q) => 2000 / q + 10 + 0.2 * q, 25, 96, 'k', 'ATC', { at: [97, 55] })], points: [point(40, 58, { guide: true, xl: 'Qm', yl: 'Pm' }), point(40, 26), point(40, 68, { guideY: true, yl: 'ATC' })], texts: [[23, 63, 'Loss', 'start', 'ink']] }),
  monopolyTaxes: pair('A lump-sum tax raising only average total cost, and a per-unit tax raising marginal cost',
    titled('Lump-sum tax', graph('Lump-sum tax', 'Price and cost', 'Quantity', { lines: [line(D, 0, 98, 'd', 'D'), line(mMR, 0, 56, 'c', 'MR', { at: [55, 7] }), line(mMC, 0, 94, 's', 'MC'), line(mATC, 8, 94, 'k', 'ATC₁', { ...old, at: [95, 30] }), line((q) => mATC(q) + 900 / q, 18, 94, 'k', 'ATC₂', { at: [66, 53] })], points: [point(40, 58, { guide: true, xl: 'Same Q', yl: 'Same' }), point(40, 26)] })),
    titled('Per-unit tax', graph('Per-unit tax', 'Price and cost', 'Quantity', { lines: [line(D, 0, 98, 'd', 'D'), line(mMR, 0, 56, 'c', 'MR', { at: [55, 7] }), line(mMC, 0, 94, 's', 'MC₁', old), line(up(mMC, 16), 0, 94, 's', 'MC₂')], points: [point(40, 58, { guideY: true, yl: 'P₁' }), point(32, 64.4, { guide: true, xl: 'Q₂', yl: 'P₂' }), point(32, 38.8), point(40, 26, { drop: true, xl: 'Q₁' })] }))),
  monopCompProfit: graph('A monopolistically competitive firm earning short-run economic profit', 'Price and cost', 'Quantity', { areas: [area([[0, cD(cs)], [cs, cD(cs)], [cs, ATC(cs)], [0, ATC(cs)]], 'd')], lines: [line(cD, 0, 98, 'd', 'D'), line((q) => 75 - q, 0, 73, 'c', 'MR', { at: [70, 9] }), line(MC, 2, 74, 's', 'MC'), line(ATC, 13, 92, 'k', 'ATC')], points: [point(cs, cD(cs), { guide: true, xl: 'Q*', yl: 'P*' }), point(cs, MC(cs))], texts: [[3, 44.5, 'Profit', 'start']] }),
  excessCapacity: graph('A monopolistically competitive firm producing less than the quantity with the lowest average total cost', 'Price and cost', 'Quantity', { lines: [baseFigures.monopComp.lines[0], baseFigures.monopComp.lines[3]], points: [point(35, ATC(35), { guide: true, xl: 'Makes', yl: 'P*' }), point(minATC, low, { drop: true, xl: 'Cheapest' })], arrows: [[37, 8, minATC - 2, 8]], texts: [[(35 + minATC) / 2, 15, 'Excess', 'middle']] }),

  // Micro unit 5
  laborSupplyShift: graph('Labor supply shifting right and lowering the wage', 'Wage', 'Workers', { lines: [line(D, 0, 98, 'd', 'D'), ...supplyRight], points: [point(45, 54, { guide: true, xl: 'L₁', yl: 'W₁' }), point(58.75, 43, { guide: true, xl: 'L₂', yl: 'W₂' })] }),
  minWage: graph('A minimum wage above equilibrium in a competitive labor market, causing unemployment', 'Wage', 'Workers', { lines: [line(D, 0, 98, 'd', 'D'), line(S, 0, 98, 's', 'S'), line(flat(66), 0, 88, 'w', 'Minimum', { ...thin, at: [84, 70] })], points: [point(30, 66, { drop: true, xl: 'Hired' }), point(70, 66, { drop: true, xl: 'Want work' }), point(50, 50)], texts: [[50, 71, 'Unemployed', 'middle']] }),
  laborPair: pair('A competitive labor market setting the wage and one firm taking it',
    titled('The labor market', graph('The labor market', 'Wage', 'Workers', { lines: [line(D, 0, 98, 'd', 'D'), line(S, 0, 98, 's', 'S')], points: [point(50, 50, { guide: true, xl: 'L*', yl: 'W*' })] })),
    titled('One firm', graph('One firm', 'Wage', 'Workers', { lines: [line(up(D, 8), 0, 98, 'd', 'MRP'), line(flat(50), 0, 90, 's', 'S = MRC')], points: [point(60, 50, { guide: true, xl: 'l*', yl: 'W*' })] }))),
  monopsonyMin: graph('A minimum wage raising both the wage and employment in a monopsony', 'Wage', 'Workers', { lines: [line((q) => 90 - 0.8 * q, 0, 98, 'd', 'MRP'), line(wS, 0, 96, 's', 'S'), line(wMRC, 0, 82, 'k', 'MRC'), line(flat(wS(lc)), 0, lc, 'w', '', thin)], points: [point(lm, wS(lm), { guide: true, xl: 'Before', yl: 'Wm' }), point(lc, wS(lc), { guide: true, xl: 'After', yl: 'Min' })] }),

  // Micro unit 6
  positiveExternality: graph('A positive externality with marginal social benefit above marginal private benefit', 'Benefit and cost', 'Quantity', { areas: [area([[50, 50], [50, 70], [62.5, 60]], 'k')], lines: [line(D, 0, 96, 'd', 'MPB'), line(up(D, 20), 12, 98, 'k', 'MSB'), line(S, 0, 96, 's', 'MSC')], points: [point(50, 50, { drop: true, xl: 'Market' }), point(62.5, 60, { drop: true, xl: 'Best' })], texts: [[50.8, 60, 'DWL', 'start', 'ink']] }),
  pigouTax: graph('A tax equal to the external cost moving a market to the efficient quantity', 'Benefit and cost', 'Quantity', { lines: [line(D, 0, 96, 'd', 'MSB'), line(S, 0, 96, 's', 'MPC', old), line(up(S, 20), 0, 80, 's', 'MPC + tax = MSC', { at: [38, 95] })], points: [point(37.5, 60, { guide: true, xl: 'Best', yl: 'P₂' }), point(50, 50, { guide: true, xl: 'Before', yl: 'P₁' })], drops: [[68, S(68), S(68) + 20]], texts: [[69.5, S(68) + 10, 'Tax', 'start']] }),
  pigouSubsidy: graph('A subsidy to buyers equal to the external benefit moving a market to the efficient quantity', 'Benefit and cost', 'Quantity', { lines: [line(D, 0, 96, 'd', 'MPB', old), line(up(D, 20), 12, 98, 'd', 'MPB + subsidy', { at: [74, 56] }), line(S, 0, 96, 's', 'MSC')], points: [point(50, 50, { drop: true, xl: 'Before' }), point(62.5, 60, { drop: true, xl: 'Best' })], drops: [[78, D(78), D(78) + 20]], texts: [[79.5, 32, 'Subsidy', 'start']] }),
  gini: graph('The Gini coefficient as area A divided by areas A and B together', 'Share of income, %', 'Share of people, %', { areas: [{ between: [(q) => q, (q) => 100 * (q / 100) ** 2.3], from: 0, to: 100, colour: 's' }, { between: [(q) => 100 * (q / 100) ** 2.3, () => 0], from: 0, to: 100, colour: 'd' }], lines: [line((q) => q, 0, 100, 'w', 'Equality', { ...thin, at: [48, 66] }), line((q) => 100 * (q / 100) ** 2.3, 0, 100, 's', '')], texts: [[52, 37, 'A', 'middle'], [78, 22, 'B', 'middle'], [4, 90, 'Gini = A ÷ (A + B)', 'start']] }),

  // Macro unit 1
  ppcRecession: graph('An economy in recession at a point inside its production possibilities curve', 'Capital goods', 'Consumer goods', { lines: [line(ppc(85), 0, 85, 'd', 'PPC', { at: [80, 34] })], points: [point(36, 38, { label: '', free: true }), point(60, ppc(85)(60), { label: 'Full employment' })], arrows: [[39, 41, 57, 57]], texts: [[33, 29, 'Recession', 'middle']] }),

  // Macro unit 3
  longRunEq: economy('AD, SRAS and LRAS all crossing at full-employment output', { lines: [line(AD, 4, 98, 'd', 'AD'), line(SRAS, 6, 98, 's', 'SRAS'), vertical(55, 'w', 'LRAS', { to: 92 })], points: [point(55, 44, { guide: true, xl: 'Yf', yl: 'PL' })] }),
  inflationaryGap: economy('AD and SRAS crossing to the right of LRAS, leaving an inflationary gap', { lines: [line(AD, 4, 98, 'd', 'AD'), line(SRAS, 6, 98, 's', 'SRAS'), vertical(38, 'w', 'LRAS', { to: 92 })], points: [point(55, 44, { guide: true, xl: 'Y₁', yl: 'PL₁' })], texts: [[46.5, 8, 'Gap', 'middle']], marks: [[38, 'Yf']] }),
  adFall: economy('AD shifting left from full employment, lowering output and the price level', { lines: [line(AD, 4, 98, 'd', 'AD₁', old), line(up(AD, -18), 0, 76, 'd', 'AD₂'), line(SRAS, 6, 98, 's', 'SRAS'), vertical(55, 'w', 'LRAS', { to: 92 })], points: [point(55, 44, { guideY: true, yl: 'PL₁' }), point(43.75, 35, { guide: true, xl: 'Y₂', yl: 'PL₂' })], marks: [[55, 'Yf']] }),
  adRise: economy('AD shifting right from full employment, raising output and the price level', { lines: [line(AD, 4, 92, 'd', 'AD₁', old), line(up(AD, 18), 10, 98, 'd', 'AD₂'), line(SRAS, 6, 98, 's', 'SRAS'), vertical(55, 'w', 'LRAS', { to: 92 })], points: [point(55, 44, { guideY: true, yl: 'PL₁' }), point(66.25, 53, { guide: true, xl: 'Y₂', yl: 'PL₂' })], marks: [[55, 'Yf']] }),
  srasGain: economy('SRAS shifting right, raising output and lowering the price level', { lines: [line(AD, 4, 98, 'd', 'AD'), line(SRAS, 6, 92, 's', 'SRAS₁', old), line(up(SRAS, -18), 24, 98, 's', 'SRAS₂')], points: [point(55, 44, { guide: true, xl: 'Y₁', yl: 'PL₁' }), point(66.25, 35, { guide: true, xl: 'Y₂', yl: 'PL₂' })] }),
  selfAdjustDown: economy('In an inflationary gap SRAS shifts left until output returns to potential', { lines: [line(up(AD, 16), 10, 98, 'd', 'AD'), line(SRAS, 6, 98, 's', 'SRAS₁', old), line(up(SRAS, 16), 0, 92, 's', 'SRAS₂'), vertical(55, 'w', 'LRAS', { to: 96 })], points: [point(65, 52, { drop: true, xl: 'Y₁' }), point(55, 60)], marks: [[53, 'Yf']] }),
  longRunAD: economy('A rise in AD that ends with the same output and a higher price level', { lines: [line(AD, 4, 90, 'd', 'AD₁', old), line(up(AD, 16), 10, 98, 'd', 'AD₂'), line(SRAS, 6, 98, 's', 'SRAS₁', old), line(up(SRAS, 16), 0, 92, 's', 'SRAS₂'), vertical(55, 'w', 'LRAS', { to: 96 })], points: [point(55, 44, { guideY: true, yl: 'PL₁' }), point(65, 52), point(55, 60, { guideY: true, yl: 'PL₃' })], texts: [[52, 36, '1', 'middle'], [66, 60, '2', 'middle'], [51.5, 70, '3', 'middle']], marks: [[55, 'Yf']] }),
  fiscalBrake: economy('AD shifting left to close an inflationary gap', { lines: [line(up(AD, 20), 12, 98, 'd', 'AD₁', old), line(AD, 4, 94, 'd', 'AD₂'), line(SRAS, 6, 98, 's', 'SRAS'), vertical(55, 'w', 'LRAS', { to: 92 })], points: [point(67.5, 54, { drop: true, xl: 'Y₁' }), point(55, 44)], marks: [[55, 'Yf']] }),

  // Macro unit 4
  bondPrice: graph('The price of an existing bond falling as interest rates rise', 'Bond price', 'Interest rate', { lines: [line((q) => 1700 / q, 18, 96, 'd', 'Bond')], points: [point(28, 1700 / 28, { label: 'Low rate, high price' }), point(66, 1700 / 66)], texts: [[57, 39, 'High rate, low price', 'start']] }),
  moneyDemandShift: graph('Money demand shifting right and raising the nominal interest rate', 'Nominal interest rate', 'Quantity of money', { lines: [line(up(D, -8), 0, 88, 'd', 'MD₁', old), line(up(D, 14), 6, 98, 'd', 'MD₂'), vertical(50, 's', 'MS', { to: 92 })], points: [point(50, 42, { guideY: true, yl: 'i₁' }), point(50, 64, { guideY: true, yl: 'i₂' })] }),
  moneySupplyShift: graph('Money supply shifting right and lowering the nominal interest rate', 'Nominal interest rate', 'Quantity of money', { lines: [line(D, 0, 98, 'd', 'MD'), vertical(38, 's', 'MS₁', { ...old, to: 92 }), vertical(64, 's', 'MS₂', { to: 92 })], points: [point(38, D(38), { guideY: true, yl: 'i₁' }), point(64, D(64), { guideY: true, yl: 'i₂' })], arrows: [[41, 80, 61, 80]] }),
  reservesLimited: graph('With limited reserves, adding reserves moves along the sloped part of demand and lowers the policy rate', 'Policy rate', 'Reserves', { lines: [line(kink(28), 2, 96, 'd', 'Demand', { at: [80, 34] }), vertical(18, 's', 'S₁', { ...old, to: 90 }), vertical(36, 's', 'S₂', { to: 90 })], points: [point(18, kink(28)(18), { guideY: true, yl: 'r₁' }), point(36, kink(28)(36), { guideY: true, yl: 'r₂' })], arrows: [[21, 78, 33, 78]] }),
  reservesRate: graph('With ample reserves, raising the interest paid on reserves lifts the flat part of demand and the policy rate', 'Policy rate', 'Reserves', { lines: [line(kink(34), 2, 94, 'd', 'D₁', old), line(kink(54), 2, 94, 'd', 'D₂'), vertical(68, 's', 'Supply', { to: 90 })], points: [point(68, 34, { guideY: true, yl: 'r₁' }), point(68, 54, { guideY: true, yl: 'r₂' })], arrows: [[82, 38, 82, 50]] }),
  savingUp: funds('More saving shifting the supply of loanable funds right and lowering the real interest rate', { lines: [line(D, 0, 98, 'd', 'D'), ...supplyRight], points: [point(45, 54, { guide: true, xl: 'Q₁', yl: 'r₁' }), point(58.75, 43, { guide: true, xl: 'Q₂', yl: 'r₂' })] }),

  // Macro unit 5
  phillipsShift: graph('The short-run Phillips curve shifting right after a supply shock or higher expected inflation', 'Inflation', 'Unemployment', { lines: [line((q) => 80 - 0.8 * q, 4, 94, 'd', 'SRPC₁', old), line((q) => 100 - 0.8 * q, 4, 98, 'd', 'SRPC₂'), vertical(50, 's', 'LRPC', { to: 92 })], points: [point(50, 40), point(50, 60)], arrows: [[66, 30, 77, 36]], marks: [[50, 'Natural rate']] }),
  phillipsPair: pair('A rise in AD shown on the AD-AS graph and as a move along the short-run Phillips curve',
    titled('AD-AS', economy('AD-AS', { lines: [line(AD, 4, 90, 'd', 'AD₁', old), line(up(AD, 16), 10, 98, 'd', 'AD₂'), line(SRAS, 6, 98, 's', 'SRAS'), vertical(55, 'w', 'LRAS', { to: 92 })], points: [point(55, 44, { label: 'A', side: 'bottomleft' }), point(65, 52)], texts: [[65, 60, 'B', 'middle']] })),
    titled('Phillips curve', graph('Phillips curve', 'Inflation', 'Unemployment', { lines: [line((q) => 88 - 0.8 * q, 4, 96, 'd', 'SRPC'), vertical(50, 's', 'LRPC', { to: 92 })], points: [point(50, 48, { label: 'A' }), point(34, 60.8, { label: 'B', side: 'top' })] }))),
  growthPair: pair('Long-run growth shown as the PPC moving out and as LRAS moving right',
    titled('PPC', baseFigures.ppcGrowth),
    titled('LRAS', baseFigures.lras)),

  // Macro unit 6
  forexSupply: graph('Supply of a currency shifting right, so it depreciates', 'Price of the currency', 'Quantity of the currency', { lines: [line(D, 0, 98, 'd', 'D'), ...supplyRight], points: [point(45, 54, { guide: true, yl: 'e₁' }), point(58.75, 43, { guide: true, yl: 'e₂' })] }),
  forexPair: pair('Europeans buying American goods: demand for dollars rises while supply of euros rises',
    titled('Dollars', graph('Dollars', 'Euros per dollar', 'Dollars', { lines: [...right(D), line(S, 0, 96, 's', 'S')], points: [point(45, 46, { guideY: true, yl: 'e₁' }), point(58.75, 57, { guideY: true, yl: 'e₂' })] })),
    titled('Euros', graph('Euros', 'Dollars per euro', 'Euros', { lines: [line(D, 0, 98, 'd', 'D'), ...supplyRight], points: [point(45, 54, { guideY: true, yl: 'e₁' }), point(58.75, 43, { guideY: true, yl: 'e₂' })] }))),
  ratePair: pair('Government borrowing raising the real interest rate, which attracts foreign savers and lifts the currency',
    titled('Loanable funds', funds('Loanable funds', { lines: [...right(D), line(S, 0, 96, 's', 'S')], points: [point(45, 46, { guideY: true, yl: 'r₁' }), point(58.75, 57, { guideY: true, yl: 'r₂' })] })),
    titled('The currency', graph('The currency', 'Price of currency', 'Quantity of currency', { lines: [...right(D), line(S, 0, 96, 's', 'S')], points: [point(45, 46, { guideY: true, yl: 'e₁' }), point(58.75, 57, { guideY: true, yl: 'e₂' })] }))),
};

export const figures = { ...baseFigures, ...moreFigures };
