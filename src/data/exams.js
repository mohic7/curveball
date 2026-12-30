// Real exam questions live on the College Board’s site. We link to them and sort them by topic.
const base = 'https://apcentral.collegeboard.org/media/pdf/ap';
const subject = { Micro: 'microeconomics', Macro: 'macroeconomics' };
// e(course, year, set or 0, question, short description, topics)
const e = (course, year, set, q, about, topics) => {
  const s = subject[course], tail = set ? `-set-${set}` : '', yy = String(year).slice(2);
  const c = course.toLowerCase();
  return {
    id: `${c}-${year}-${set}-${q}`, course, year, set, q, about,
    topics: topics.split(' ').map((t) => `${c}-${t}`),
    question: `${base}${yy}-frq-${s}${tail}.pdf`,
    scoring: `${base}${yy}-sg-${s}${tail}.pdf`,
    samples: `${base}${yy}-apc-${s}-q${q}${tail}.pdf`,
  };
};

export const exams = [
  e('Micro', 2026, 0, 1, 'A payoff matrix, then a monopoly and a lump-sum tax', '4.5 4.2 6.4'),
  e('Micro', 2026, 0, 2, 'A price-taking firm: costs, profit and long-run change', '3.7 3.5 3.4 3.2 3.6'),
  e('Micro', 2026, 0, 3, 'Free trade, then a tariff', '2.9 2.6'),
  e('Micro', 2025, 1, 1, 'A monopoly with a loss, a subsidy and a labor market', '4.2 6.4 6.1 4.1 5.2'),
  e('Micro', 2025, 1, 2, 'Surplus, a price floor and trade', '2.6 2.8 2.9'),
  e('Micro', 2025, 1, 3, 'A payoff matrix and a merger', '4.5'),
  e('Micro', 2025, 2, 1, 'Competitive market and firm, subsidy, floor and scale', '3.7 3.5 2.8 3.3 3.2'),
  e('Micro', 2025, 2, 2, 'A town with one employer', '5.4 5.1'),
  e('Micro', 2025, 2, 3, 'Marginal utility, a budget and elasticities', '1.6 2.3 2.5'),
  e('Micro', 2024, 1, 1, 'Competitive market and farm, then elasticities', '3.7 3.6 3.5 2.3 2.5'),
  e('Micro', 2024, 1, 2, 'Deadweight loss and how to remove it', '2.8 6.1'),
  e('Micro', 2024, 1, 3, 'A payoff matrix and a merger', '4.5'),
  e('Micro', 2024, 2, 1, 'A patent monopoly, elasticity and price discrimination', '4.2 4.3 2.3'),
  e('Micro', 2024, 2, 2, 'Costs, marginal product and hiring', '3.1 3.2 3.3 5.3'),
  e('Micro', 2024, 2, 3, 'Surplus, a price ceiling and a subsidy', '2.6 2.8'),
  e('Macro', 2026, 0, 1, 'An inflationary gap, monetary policy and capital flows', '3.5 3.7 4.6 4.5 4.1 6.6'),
  e('Macro', 2026, 0, 2, 'Unemployment and the Phillips curve', '2.3 5.2'),
  e('Macro', 2026, 0, 3, 'A recessionary gap, the multiplier and the currency', '4.6 3.2 3.8 6.3 6.4'),
  e('Macro', 2025, 1, 1, 'Phillips curve, tariffs and exchange rates', '5.2 6.3 6.4 6.5 6.1'),
  e('Macro', 2025, 1, 2, 'Limited and ample reserves', '4.6 3.7'),
  e('Macro', 2025, 1, 3, 'Real GDP and closing an output gap', '2.6 3.5 3.2 3.8'),
  e('Macro', 2025, 2, 1, 'Unemployment, fiscal policy and capital flows', '2.3 5.2 3.8 5.4 4.7 6.1 6.4 6.6'),
  e('Macro', 2025, 2, 2, 'The reserve market and bond prices', '4.6 4.1'),
  e('Macro', 2025, 2, 3, 'A trading partner, the multiplier and stabilizers', '3.5 3.1 3.6 3.2 3.8 3.9'),
  e('Macro', 2024, 1, 1, 'Unemployment, AD-AS and the reserve market', '2.3 3.5 3.7 4.6 4.1'),
  e('Macro', 2024, 1, 2, 'Real GDP, money demand and living standards', '2.6 2.4 4.5 2.2 2.5'),
  e('Macro', 2024, 1, 3, 'Fiscal policy, crowding out and exchange rates', '3.8 4.7 5.5 6.3 6.4 6.5'),
  e('Macro', 2024, 2, 1, 'MPC, self-adjustment and the reserve market', '3.5 3.2 3.6 3.7 4.6'),
  e('Macro', 2024, 2, 2, 'GDP, the deflator and surprise inflation', '2.1 2.6 2.4 2.5'),
  e('Macro', 2024, 2, 3, 'Fiscal policy, net exports and the currency', '3.8 6.1 6.3 6.4'),
];
export const examPage = {
  Micro: 'https://apcentral.collegeboard.org/courses/ap-microeconomics/exam/past-exam-questions',
  Macro: 'https://apcentral.collegeboard.org/courses/ap-macroeconomics/exam/past-exam-questions',
};
