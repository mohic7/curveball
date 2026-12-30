// Original multiple-choice questions, two or more per section.
// 'section id': [[question, right answer, [three wrong answers], why], …]   The site shuffles the answers.
export const questions = {
  'micro-1.1': [
    ['Which of these is an example of scarcity, not a shortage?', 'A city must choose between a new school and a new clinic', ['A store sells out of a new phone on launch day', 'Rent control leaves people unable to find apartments', 'Gas stations run dry after a price limit'], 'Scarcity is the permanent need to choose. The other three come from a price that is too low for now.'],
    ['A bakery’s oven is which kind of resource?', 'Capital', ['Land', 'Labor', 'Entrepreneurship'], 'An oven is a made good used to produce other goods.']],
  'micro-1.2': [
    ['In a market economy, what mainly decides which goods get made?', 'The choices of buyers and sellers, guided by prices', ['A government plan, updated every year', 'Custom, passed down through families', 'A vote among workers in each industry'], 'Prices tell sellers what people want and reward them for making it.'],
    ['In a command economy, sneakers run short. Why might the shortage last?', 'Producers do not gain from a rising price, so nothing pushes them to make more', ['Consumers in command economies do not want sneakers', 'Scarcity exists only in command economies', 'Competition among sellers keeps prices too high'], 'Without a price signal and a profit reward, no one is pushed to respond until the plan changes.']],
  'micro-1.3': [
    ['An economy can make 100 tons of wheat and 40 trucks, or 80 tons of wheat and 50 trucks. What does each extra truck cost?', '2 tons of wheat', ['½ ton of wheat', '10 tons of wheat', '20 tons of wheat'], 'It gives up 20 tons to gain 10 trucks: 20 ÷ 10 = 2.'],
    ['Which change shifts a country’s PPC outward?', 'Skilled workers move into the country', ['Unemployed workers find jobs', 'Consumers start to prefer the other good', 'Firms move from an inefficient mix to an efficient one'], 'More resources raise what is possible. Re-employing workers only moves a point toward the curve.']],
  'micro-1.4': [
    ['In a day, Lia makes 10 hats or 5 scarves. Omar makes 6 hats or 6 scarves. Which is true?', 'Omar has the comparative advantage in scarves', ['Lia has the comparative advantage in both goods', 'Omar has the absolute advantage in hats', 'Neither can gain from trade'], 'A scarf costs Omar 1 hat and costs Lia 2 hats, so Omar gives up less.'],
    ['Using the same numbers, which price for one scarf helps both Lia and Omar?', '1.5 hats', ['0.5 hats', '2.5 hats', '3 hats'], 'It must fall between Omar’s cost of 1 hat and Lia’s cost of 2 hats.']],
  'micro-1.5': [
    ['You paid $50 for a concert ticket you cannot resell. Tonight you feel ill. What should decide whether you go?', 'Whether tonight’s enjoyment is worth more than staying home', ['The $50, because it would be wasted', 'Whether the ticket was worth $50 when you bought it', 'How many friends also paid $50'], 'The $50 is sunk. Only the benefits and costs still ahead of you matter.'],
    ['Ravi quits a $45,000 job to open a shop. His bills are $70,000 a year. What is his total economic cost?', '$115,000', ['$25,000', '$70,000', '$45,000'], 'Economic cost adds explicit cost ($70,000) and implicit cost ($45,000).']],
  'micro-1.6': [
    ['The marginal utility of the next book is 30 and it costs $10. The marginal utility of the next movie is 24 and it costs $6. To get more from the same budget, you should:', 'Buy more movies and fewer books', ['Buy more books and fewer movies', 'Change nothing, because both give positive utility', 'Buy only books, because 30 is more than 24'], 'Per dollar, books give 3 and movies give 4. Move spending toward the better deal.'],
    ['Total utility from slices of cake is 10, 18, 23 and 25. What is the marginal utility of the third slice?', '5', ['23', '7.7', '2'], 'Marginal is the change: 23 − 18 = 5.']],

  'micro-2.1': [
    ['Which event causes a movement along the demand curve for bus rides?', 'The bus fare rises', ['Gas prices rise', 'The town’s population grows', 'Buses get a reputation for being late'], 'Only the good’s own price moves you along the curve. The rest shift it.'],
    ['Instant noodles are an inferior good. Household incomes fall. What happens?', 'Demand for noodles shifts right', ['Demand for noodles shifts left', 'Quantity demanded falls along the same curve', 'Supply of noodles shifts right'], 'For an inferior good, lower income means people buy more at every price.']],
  'micro-2.2': [
    ['A new machine lets furniture makers cut wood twice as fast. In the furniture market:', 'Supply shifts right', ['Supply shifts left', 'Demand shifts right', 'There is a movement up along supply'], 'Better technology lowers the cost of each unit, so more is offered at every price.'],
    ['Farmers expect corn prices to be much higher next month and can store corn. What happens today?', 'The supply of corn falls', ['The supply of corn rises', 'Demand for corn falls', 'Nothing changes until prices do'], 'Sellers hold back now to sell later for more, so today’s supply shifts left.']],
  'micro-2.3': [
    ['A theater raises its price from $10 to $11 and its revenue falls. Demand in this range is:', 'Elastic', ['Inelastic', 'Unit elastic', 'Perfectly inelastic'], 'When price and revenue move in opposite directions, buyers are reacting strongly.'],
    ['Which good most likely has the least elastic demand?', 'Tap water', ['One brand of bottled water', 'A cruise vacation', 'A specific model of sneakers'], 'It is a necessity with few substitutes and takes a small share of income.'],
    ['Demand elasticity is 0.5 in size. The price rises 20%. Quantity demanded:', 'Falls 10%', ['Falls 40%', 'Falls 25%', 'Rises 10%'], '0.5 × 20% = 10%, in the opposite direction.']],
  'micro-2.4': [
    ['The price of pumpkins rises 10% and farmers offer 4% more. Supply is:', 'Inelastic', ['Elastic', 'Unit elastic', 'Perfectly elastic'], '4 ÷ 10 = 0.4, which is less than 1.'],
    ['Why is the supply of housing more elastic over ten years than over one month?', 'Builders have time to respond to the price', ['Buyers have time to find substitutes', 'Prices always fall in the long run', 'Land becomes less scarce'], 'Time to adjust is the main driver of supply elasticity.']],
  'micro-2.5': [
    ['The price of peanut butter rises 10% and jelly sales fall 5%. The two goods are:', 'Complements, with a cross-price elasticity of −0.5', ['Substitutes, with a cross-price elasticity of 0.5', 'Complements, with a cross-price elasticity of −2', 'Unrelated, with a cross-price elasticity of 0'], '−5% ÷ 10% = −0.5. A negative sign means they are used together.'],
    ['Income rises 4% and demand for a good rises 10%. Its income elasticity is:', '2.5, so it is a normal good', ['0.4, so it is a normal good', '2.5, so it is an inferior good', '−2.5, so it is an inferior good'], '10 ÷ 4 = 2.5. Positive means normal.']],
  'micro-2.6': [
    ['Demand meets the price axis at $20, the equilibrium price is $12 and quantity is 100. What is consumer surplus?', '$400', ['$800', '$1,200', '$2,000'], '½ × 100 × (20 − 12) = $400.'],
    ['In a competitive market with no externalities, what happens to total surplus if output is above equilibrium?', 'It falls, because the extra units cost more than they are worth', ['It rises, because more is always produced', 'It stays the same, because price adjusts', 'It falls, because buyers pay too little'], 'Past equilibrium, supply is above demand, so each extra unit subtracts surplus.']],
  'micro-2.7': [
    ['Demand for bikes rises while bikes get cheaper to make. What is certain?', 'Equilibrium quantity rises', ['Equilibrium price rises', 'Equilibrium price falls', 'Equilibrium quantity falls'], 'Both shifts raise quantity. They pull price in opposite directions.'],
    ['At a price of $8, buyers want 50 and sellers offer 80. What happens next?', 'A surplus of 30 pushes the price down', ['A shortage of 30 pushes the price up', 'Demand shifts right by 30', 'Supply shifts left by 30'], 'Unsold goods push sellers to cut the price. The curves do not move.']],
  'micro-2.8': [
    ['Equilibrium rent is $1,000. The city sets a maximum of $800. The result is:', 'A shortage of apartments', ['A surplus of apartments', 'No change in the market', 'A rightward shift in supply'], 'A ceiling below equilibrium binds: more people want apartments and fewer are offered.'],
    ['A $3 per-unit tax raises the price buyers pay from $10 to $12. Who carries more of the tax?', 'Buyers, because demand is less elastic than supply', ['Sellers, because supply is less elastic than demand', 'Buyers, because demand is more elastic than supply', 'They share it equally'], 'Buyers pay $2 of the $3. The less elastic side carries more.'],
    ['A binding price floor on milk will:', 'Reduce the quantity bought and create a surplus', ['Raise the quantity bought and create a surplus', 'Reduce the quantity bought and create a shortage', 'Leave the quantity bought unchanged'], 'At the higher price buyers want less and sellers offer more.']],
  'micro-2.9': [
    ['The world price of sugar is below a country’s domestic price. When it opens to trade:', 'Domestic consumers gain and domestic producers lose', ['Domestic producers gain and domestic consumers lose', 'Both gain', 'Both lose'], 'The price falls to the world price. Buyers gain more than sellers lose, so total surplus rises.'],
    ['Compared with free trade, a tariff on imports leads to:', 'More domestic production and fewer imports', ['Less domestic production and fewer imports', 'More domestic production and more imports', 'A lower price for domestic buyers'], 'The higher price brings out more home supply and cuts what people buy.']],

  'micro-3.1': [
    ['Total output with 1, 2, 3 and 4 workers is 8, 20, 29 and 35. When do diminishing marginal returns begin?', 'With the third worker', ['With the second worker', 'With the fourth worker', 'They have not begun, because output is still rising'], 'Marginal products are 8, 12, 9 and 6. The third is the first to add less than the one before.'],
    ['Marginal product is 12 and average product is 9. If one more worker is hired, average product:', 'Rises', ['Falls', 'Stays the same', 'Becomes zero'], 'When the marginal is above the average, it pulls the average up.']],
  'micro-3.2': [
    ['A firm’s rent rises. Which curves shift?', 'ATC and AFC only', ['MC and ATC only', 'MC, AVC and ATC', 'AVC and MC only'], 'Rent is a fixed cost. MC and AVC depend only on variable cost.'],
    ['At 20 units, ATC is $15 and AVC is $11. What is total fixed cost?', '$80', ['$4', '$220', '$300'], 'AFC is 15 − 11 = $4, and 4 × 20 = $80.'],
    ['Where marginal cost equals average total cost, average total cost is:', 'At its minimum', ['At its maximum', 'Rising', 'Equal to average fixed cost'], 'MC pulls ATC down while it is below and up while it is above, so they meet at the bottom.']],
  'micro-3.3': [
    ['A firm doubles all its inputs and its output rises by 80%. It has:', 'Decreasing returns to scale', ['Increasing returns to scale', 'Constant returns to scale', 'Diminishing marginal returns'], 'Output grew less than inputs. All inputs changed, so this is about scale.'],
    ['Economies of scale mean that as output grows:', 'Long-run average total cost falls', ['Long-run total cost falls', 'Marginal product falls', 'Average fixed cost rises'], 'Total cost still rises. The cost per unit is what falls.']],
  'micro-3.4': [
    ['A salon has revenue of $120,000, explicit costs of $85,000 and implicit costs of $35,000. Its economic profit is:', '$0', ['$35,000', '$85,000', '−$35,000'], '120 − 85 − 35 = 0. It earns a normal profit.'],
    ['A firm earns zero economic profit. Its accounting profit is:', 'Positive, if it has implicit costs', ['Zero in every case', 'Negative, if it has implicit costs', 'Impossible to earn'], 'Accounting profit leaves out implicit costs, so it is larger by that amount.']],
  'micro-3.5': [
    ['Price is $20. The marginal costs of units 1 to 5 are $12, $14, $17, $20 and $25. A competitive firm should make:', '4 units', ['1 unit', '3 units, because the gap is still large', '5 units'], 'Keep going while MR is at least MC. Unit 4 is where they are equal.'],
    ['A firm produces where MR is less than MC. To raise profit it should:', 'Produce less', ['Produce more', 'Raise its fixed cost', 'Shut down at once'], 'The last units cost more than they bring in.']],
  'micro-3.6': [
    ['Price is $6, AVC is $7 and ATC is $10 at the best output. In the short run the firm should:', 'Shut down', ['Keep producing, because it covers some fixed cost', 'Produce more until ATC falls', 'Raise its price to $10'], 'Price does not even cover variable cost, so producing adds to the loss.'],
    ['Price is $9, AVC is $7 and ATC is $10 at the best output of 50. What is the firm’s profit if it produces?', '−$50', ['$100', '−$150', '$50'], '(9 − 10) × 50 = −$50. Fixed cost is $150, so producing beats shutting down.']],
  'micro-3.7': [
    ['Firms in a competitive market are losing money. In the long run:', 'Firms exit, supply shifts left and the price rises', ['Firms enter, supply shifts right and the price falls', 'Demand shifts right until losses end', 'Each firm raises its own price'], 'Exit continues until price is back at the lowest average total cost.'],
    ['One wheat farmer raises her price slightly above the market price. Her sales will:', 'Fall to zero', ['Fall slightly', 'Stay the same', 'Rise'], 'Buyers can get identical wheat elsewhere, so demand for hers is perfectly elastic.']],

  'micro-4.1': [
    ['A firm sells 5 units at $20. To sell 6 it must lower the price of all units to $18. The marginal revenue of the sixth unit is:', '$8', ['$18', '$20', '$2'], 'Revenue goes from $100 to $108.'],
    ['Which is the clearest sign that a firm has market power?', 'Its price is above its marginal cost', ['Its demand curve is horizontal', 'It earns zero economic profit', 'Its price equals its marginal revenue'], 'A competitive firm sells at P = MC. Market power opens a gap.']],
  'micro-4.2': [
    ['Compared with a competitive market with the same costs, a single-price monopoly has:', 'A higher price and lower output', ['A higher price and higher output', 'A lower price and lower output', 'The same price and lower output'], 'It stops where MR = MC, which comes before D = MC.'],
    ['At its current output, a monopoly’s marginal revenue is $15 and marginal cost is $10. It should:', 'Lower its price and sell more', ['Raise its price and sell less', 'Keep its price and sell less', 'Shut down'], 'The next unit adds $5 to profit, and selling it takes a lower price.'],
    ['Where on its demand curve does a profit-maximizing monopoly with positive marginal cost operate?', 'On the elastic part', ['On the inelastic part', 'At the unit elastic point', 'Anywhere, because it has no rivals'], 'MC is positive, so MR must be positive too. MR is positive only where demand is elastic.']],
  'micro-4.3': [
    ['Under perfect price discrimination:', 'Consumer surplus is zero and output is efficient', ['Consumer surplus is largest and output is efficient', 'Output is lower than under a single-price monopoly', 'Every buyer pays the same price'], 'Each buyer pays exactly what the unit is worth to them, so the seller keeps going until D = MC.'],
    ['Which fact would make price discrimination fail?', 'Buyers can easily resell the product', ['Buyers have different elasticities', 'The seller faces downward-sloping demand', 'The seller can check buyers’ ages'], 'People charged the low price would sell to those charged the high one.']],
  'micro-4.4': [
    ['In long-run equilibrium, a monopolistically competitive firm has:', 'P = ATC and P above MC', ['P = ATC and P = MC', 'P above ATC and P above MC', 'P below ATC and P = MC'], 'Entry removes profit. Its special product still keeps price above marginal cost.'],
    ['Compared with perfect competition, firms here have excess capacity because they:', 'Produce less than the output with the lowest ATC', ['Produce more than the output with the lowest ATC', 'Cannot enter or leave the market', 'Sell identical products'], 'Demand slopes down, so it touches ATC to the left of its lowest point.']],
  'micro-4.5': [
    ['Two stores choose Open Late or Close Early. Payoffs (A, B): both late 40, 40. Both early 60, 60. A late and B early 80, 20. A early and B late 20, 80. What is the Nash equilibrium?', 'Both open late', ['Both close early', 'A opens late and B closes early', 'There is none'], 'If B is late, A gets 40 by going late and 20 by closing. If B is early, A gets 80 or 60. Late is dominant for both.'],
    ['A strategy is dominant when it:', 'Gives the best payoff whatever the rival does', ['Gives the highest combined payoff', 'Is best only if the rival cooperates', 'Leads to the largest single number in the matrix'], 'Check it against every choice the rival could make.']],

  'micro-5.1': [
    ['The product sells for $5 in a competitive market. The fourth worker raises output from 30 to 38. What is that worker’s marginal revenue product?', '$40', ['$8', '$190', '$47.50'], 'Marginal product is 8, and 8 × $5 = $40.'],
    ['Demand for labor is called derived demand because it depends on:', 'Demand for the product labor makes', ['The number of workers looking for jobs', 'The wage set by the government', 'The supply of other inputs only'], 'No product demand means no reason to hire.']],
  'micro-5.2': [
    ['The price of houses rises. In the market for carpenters:', 'Demand shifts right and the wage rises', ['Supply shifts right and the wage falls', 'Demand shifts left and the wage falls', 'There is only a movement along demand'], 'A higher product price raises each carpenter’s MRP.'],
    ['A new rule requires pharmacists to train two extra years. In the short run, the market for pharmacists sees:', 'A lower supply and a higher wage', ['A higher supply and a lower wage', 'A lower demand and a lower wage', 'A higher demand and a higher wage'], 'Fewer people can work as pharmacists at every wage.']],
  'micro-5.3': [
    ['The wage is $90 a day. Workers 1 to 4 have MRPs of $150, $120, $90 and $60. How many should the firm hire?', '3', ['1', '2', '4'], 'Hire while MRP is at least the wage.'],
    ['Labor’s marginal product is 20 and it costs $10. Capital’s marginal product is 60 and it costs $20. To cut cost for the same output, use:', 'More capital and less labor', ['More labor and less capital', 'The same mix, because both are productive', 'More of both'], 'Per dollar, labor gives 2 and capital gives 3.']],
  'micro-5.4': [
    ['A monopsony pays 10 workers $12. To hire an eleventh, it must pay everyone $13. The marginal resource cost of the eleventh is:', '$23', ['$13', '$1', '$143'], '11 × 13 = 143 and 10 × 12 = 120, so the cost rises by $23.'],
    ['Compared with a competitive labor market, a monopsony hires:', 'Fewer workers at a lower wage', ['Fewer workers at a higher wage', 'More workers at a lower wage', 'More workers at a higher wage'], 'It holds back hiring because each new worker raises everyone’s pay.']],

  'micro-6.1': [
    ['At the current output, marginal social cost is $40 and marginal social benefit is $28. To improve efficiency, output should:', 'Fall', ['Rise', 'Stay the same', 'Rise until MSB is zero'], 'The last unit costs society more than it is worth.'],
    ['When does a competitive market produce the socially efficient quantity?', 'When there are no external costs or benefits', ['When income is shared equally', 'When firms earn economic profit', 'When the government sets the price'], 'Then private and social curves are the same.']],
  'micro-6.2': [
    ['Making batteries pollutes a river, and nothing is done about it. Compared with the efficient outcome, the market has:', 'Too many batteries at too low a price', ['Too few batteries at too high a price', 'Too many batteries at too high a price', 'The right number of batteries'], 'The price leaves out the river’s cost, so people buy too many.'],
    ['Each person’s bike ride saves others $2 of traffic delay. Which policy could bring the efficient number of rides?', 'A $2 subsidy per ride', ['A $2 tax per ride', 'A price ceiling below equilibrium', 'A lump-sum tax on riders'], 'A subsidy equal to the external benefit raises private benefit to match social benefit.']],
  'micro-6.3': [
    ['Which is closest to a pure public good?', 'A tornado siren', ['A toll road at rush hour', 'A public swimming pool', 'A school lunch'], 'Everyone in range hears it, and one listener does not reduce it for another.'],
    ['Why do markets provide too little of a public good?', 'People can benefit without paying', ['It costs nothing to produce', 'Its use by one person leaves less for others', 'The government does not allow it to be sold'], 'This is the free-rider problem. It comes from nonexcludability.']],
  'micro-6.4': [
    ['A regulator wants a natural monopoly to break even without a subsidy. It should set price where demand meets:', 'ATC', ['MC', 'MR', 'AVC'], 'At P = ATC, economic profit is zero.'],
    ['A per-unit tax on a monopoly will:', 'Raise its price and lower its output', ['Leave its price and output unchanged', 'Raise its price and its output', 'Lower its price and its output'], 'It raises marginal cost, so MR = MC happens at a smaller quantity.']],
  'micro-6.5': [
    ['A Lorenz curve moves farther from the line of equality. The Gini coefficient:', 'Rises, showing more inequality', ['Falls, showing more inequality', 'Rises, showing less inequality', 'Stays the same'], 'The area between the lines grows as a share of the triangle.'],
    ['Someone earning $30,000 pays $3,000 in a tax. Someone earning $90,000 pays $6,000. The tax is:', 'Regressive', ['Progressive', 'Proportional', 'Lump-sum'], 'The shares are 10% and about 6.7%, so the lower earner gives up a larger share.']],

  'macro-1.1': [
    ['Why do even rich countries face scarcity?', 'Their wants are greater than what their resources can make', ['They print too little money', 'Their prices are too high', 'They import too many goods'], 'Resources are limited everywhere, whatever the amount of money.'],
    ['Which is capital in the economic sense?', 'A delivery drone owned by a firm', ['Shares in the firm', 'Cash in the firm’s bank account', 'The oil under the firm’s land'], 'Capital means made goods used in production.']],
  'macro-1.2': [
    ['Unemployment rises sharply. On a PPC diagram, this is shown as:', 'A point moving inside the curve', ['The curve shifting inward', 'A point moving along the curve', 'The curve becoming a straight line'], 'The workers still exist, so what is possible has not changed.'],
    ['A country on its PPC shifts production from consumer goods to capital goods. Over time, the likely result is:', 'Faster growth and an outward shift of the PPC', ['Slower growth and an inward shift of the PPC', 'No change in the PPC', 'More of both goods this year'], 'More capital raises what it can produce later.']],
  'macro-1.3': [
    ['It takes Kenya 2 hours to make a basket and 6 hours to make a chair. It takes Fiji 3 hours and 3 hours. Who should make chairs?', 'Fiji, because a chair costs it 1 basket', ['Kenya, because a chair costs it 3 baskets', 'Kenya, because it makes baskets faster', 'Neither, because Kenya is faster at both'], 'A chair costs Kenya 6 ÷ 2 = 3 baskets, and costs Fiji 3 ÷ 3 = 1 basket.'],
    ['After two countries specialize and trade, each can:', 'Consume at a point outside its own PPC', ['Produce at a point outside its own PPC', 'Avoid opportunity cost', 'Make both goods more cheaply than its partner'], 'Trade changes what a country can consume, not what it can produce.']],
  'macro-1.4': [
    ['Which would shift demand for train tickets to the left?', 'Train travelers’ incomes fall, and train travel is a normal good', ['Train tickets get more expensive', 'Gas for cars gets more expensive', 'More people move near the station'], 'Lower income lowers demand for a normal good at every price.'],
    ['The price of tablets falls. In the market for tablet cases:', 'Demand rises', ['Demand falls', 'Supply rises', 'Nothing changes'], 'They are used together, so more tablets sold means more cases wanted.']],
  'macro-1.5': [
    ['A government starts charging coffee growers $1 for each bag sold. The supply of coffee:', 'Shifts left', ['Shifts right', 'Does not shift, but quantity supplied rises', 'Becomes vertical'], 'The tax adds to the cost of each bag.'],
    ['The price of beef rises because more people want burgers. For beef producers this is:', 'A movement up along the supply curve', ['A rightward shift in supply', 'A leftward shift in supply', 'A movement down along the supply curve'], 'Their own price changed. Costs and technology did not.']],
  'macro-1.6': [
    ['A frost cuts the orange harvest. In the orange market:', 'Price rises and quantity falls', ['Price rises and quantity rises', 'Price falls and quantity falls', 'Price falls and quantity rises'], 'Supply shifts left along an unchanged demand curve.'],
    ['Demand and supply both fall. What is certain?', 'Quantity falls', ['Price falls', 'Price rises', 'Quantity rises'], 'Both lower quantity. They push price in opposite directions.']],

  'macro-2.1': [
    ['Which is counted in this year’s GDP of the United States?', 'A Japanese-owned factory in Ohio builds a car', ['A retiree receives a Social Security check', 'An American firm builds a car in Mexico', 'A student buys a used textbook from a friend'], 'GDP is about where production happens, not who owns the firm.'],
    ['C = $600, I = $150, G = $200, exports = $80 and imports = $100. GDP is:', '$930', ['$950', '$970', '$1,130'], '600 + 150 + 200 + (80 − 100) = 930.'],
    ['A car maker builds 500 cars and sells 450 this year. The other 50 are:', 'Counted this year as investment in inventories', ['Not counted until they are sold', 'Counted as consumption this year', 'Counted as government spending'], 'They were produced this year, so they belong in this year’s GDP.']],
  'macro-2.2': [
    ['A gardener marries his client and keeps doing the garden without pay. Measured GDP:', 'Falls', ['Rises', 'Stays the same', 'Is double counted'], 'The work continues, but it is no longer sold in a market.'],
    ['Which is the best single guide to a country’s average standard of living?', 'Real GDP per person', ['Nominal GDP', 'Real GDP', 'The price level'], 'It removes price changes and allows for population size.']],
  'macro-2.3': [
    ['A town has 1,000 adults: 570 employed, 30 looking for work and 400 not looking. The unemployment rate is:', '5%', ['3%', '7%', '43%'], '30 ÷ (570 + 30) = 5%.'],
    ['A bank teller is replaced by an app and lacks the skills for the open jobs nearby. This is:', 'Structural unemployment', ['Frictional unemployment', 'Cyclical unemployment', 'Seasonal unemployment'], 'Her skills do not match the jobs available.'],
    ['Actual unemployment is 7%. Frictional is 2% and structural is 3%. Cyclical unemployment is:', '2%', ['5%', '7%', '12%'], 'The natural rate is 5%, so 7 − 5 = 2 is cyclical.']],
  'macro-2.4': [
    ['A basket costs $80 in the base year and $100 this year. This year’s CPI is:', '125', ['80', '120', '20'], '100 ÷ 80 × 100 = 125.'],
    ['Inflation falls from 6% to 2%. This means:', 'Prices are rising more slowly', ['Prices are falling', 'The price level fell by 4%', 'The economy has deflation'], 'It is called disinflation. Prices still rise by 2%.']],
  'macro-2.5': [
    ['Inflation is higher than everyone expected. Who gains?', 'A homeowner with a fixed-rate mortgage', ['A bank that lent at a fixed rate', 'A retiree with a fixed pension', 'Someone holding cash'], 'The homeowner repays with dollars that buy less.'],
    ['Wages rise 3% and prices rise 5%. Workers’ real wages:', 'Fall by about 2%', ['Rise by about 2%', 'Rise by about 8%', 'Do not change'], 'Pay grew more slowly than prices, so it buys less.']],
  'macro-2.6': [
    ['Nominal GDP rises 6% and the GDP deflator rises 4%. Real GDP:', 'Rises by about 2%', ['Rises by about 10%', 'Falls by about 2%', 'Rises by about 6%'], 'Take out the price increase and what is left is real growth.'],
    ['Year 1 is the base year. In year 2 a country makes 40 bikes at $150 each. In year 1 the price was $100. Year 2 real GDP is:', '$4,000', ['$6,000', '$5,000', '$2,000'], 'Year 2 quantity times year 1 price: 40 × 100.']],
  'macro-2.7': [
    ['Actual output is above potential output. Unemployment is:', 'Below the natural rate', ['Above the natural rate', 'Equal to the natural rate', 'Zero'], 'Firms are stretching their workers, so cyclical unemployment is negative.'],
    ['The point where a recession ends and an expansion begins is the:', 'Trough', ['Peak', 'Trend', 'Natural rate'], 'It is the lowest point of the cycle.']],

  'macro-3.1': [
    ['Which shifts aggregate demand to the right?', 'Firms become more optimistic and build new factories', ['The price level falls', 'Income taxes rise', 'Trading partners fall into recession'], 'Investment rises at every price level. A lower price level only moves along AD.'],
    ['The price level falls, so savings buy more and people spend more. This is the:', 'Real wealth effect', ['Interest rate effect', 'Exchange rate effect', 'Substitution effect'], 'It is one of three reasons AD slopes down.']],
  'macro-3.2': [
    ['People spend 90 cents of each extra dollar of income. The spending multiplier is:', '10', ['0.9', '1.1', '9'], '1 ÷ (1 − 0.9) = 10. The tax multiplier would be −9.'],
    ['MPC is 0.75. Taxes are cut by $40 billion. The largest possible rise in GDP is:', '$120 billion', ['$160 billion', '$40 billion', '$30 billion'], 'The tax multiplier is −0.75 ÷ 0.25 = −3, and −3 × −40 = 120.']],
  'macro-3.3': [
    ['Which shifts SRAS to the left?', 'A rise in the price of electricity', ['A rise in the price level', 'A rise in productivity', 'A rise in consumer spending'], 'It raises costs for nearly every producer.'],
    ['Why does SRAS slope upward?', 'Some wages and input prices are slow to change', ['Resources are fully employed', 'Consumers buy more at lower prices', 'The money supply is fixed'], 'When prices rise first and costs lag, producing more is profitable.']],
  'macro-3.4': [
    ['Which shifts LRAS to the right?', 'A rise in the working-age population', ['A rise in government transfers', 'A fall in the price level', 'A rise in the money supply'], 'More workers raise potential output.'],
    ['On which other graph would the same change show up as a shift?', 'The production possibilities curve', ['The money market', 'The short-run Phillips curve only', 'The Lorenz curve'], 'LRAS and the PPC both show what the economy can make with all its resources.']],
  'macro-3.5': [
    ['Current output is $480 billion and full-employment output is $520 billion. The economy has:', 'A recessionary gap of $40 billion', ['An inflationary gap of $40 billion', 'A budget deficit of $40 billion', 'No output gap'], 'Output is below potential.'],
    ['In long-run equilibrium:', 'Unemployment equals the natural rate', ['Unemployment is zero', 'The price level is stuck', 'Cyclical unemployment is positive'], 'AD, SRAS and LRAS meet at full-employment output.']],
  'macro-3.6': [
    ['A country’s main trading partner enters a deep recession. In the short run, the country’s:', 'Output and price level both fall', ['Output falls and its price level rises', 'Output and price level both rise', 'Output rises and its price level falls'], 'Exports drop, so AD shifts left.'],
    ['Natural gas prices collapse. In the short run, an economy that uses gas sees:', 'Higher output and a lower price level', ['Higher output and a higher price level', 'Lower output and a lower price level', 'Lower output and a higher price level'], 'Production costs fall, so SRAS shifts right.']],
  'macro-3.7': [
    ['An economy is in a recessionary gap and the government does nothing. In the long run:', 'Wages fall and SRAS shifts right', ['Wages rise and SRAS shifts left', 'AD shifts right by itself', 'LRAS shifts left to meet output'], 'High unemployment pushes wages down, which lowers production costs.'],
    ['Starting at full employment, AD increases. After all adjustment, compared with the start:', 'The price level is higher and output is the same', ['The price level is the same and output is higher', 'Both are higher', 'Both are the same'], 'SRAS shifts left as wages rise, bringing output back to potential.']],
  'macro-3.8': [
    ['An inflationary gap is $90 billion and MPC is 2/3. To close it, government spending should:', 'Fall by $30 billion', ['Rise by $30 billion', 'Fall by $90 billion', 'Fall by $45 billion'], 'The multiplier is 1 ÷ (1/3) = 3, and 90 ÷ 3 = 30.'],
    ['Which is contractionary fiscal policy?', 'Raising income taxes', ['Raising the interest rate on reserves', 'Raising government spending', 'Selling government bonds in the open market'], 'Fiscal policy uses taxes and spending. The other rate and bond moves are monetary.']],
  'macro-3.9': [
    ['Which is an automatic stabilizer?', 'A progressive income tax', ['A new highway bill', 'A one-time stimulus check', 'A cut in the policy rate'], 'Tax bills rise in booms and fall in recessions with no new law.'],
    ['In a recession, automatic stabilizers cause the budget to:', 'Move toward a deficit', ['Move toward a surplus', 'Stay balanced', 'Depend only on new laws'], 'Tax revenue falls while benefits rise.']],

  'macro-4.1': [
    ['Market interest rates fall. The price of a bond you already own:', 'Rises', ['Falls', 'Stays the same', 'Falls to zero'], 'Your bond now pays more than new ones, so buyers will pay extra for it.'],
    ['Which is the most liquid?', 'A checking account', ['A house', 'A 10-year bond', 'Shares in a company'], 'You can spend it right away without selling anything.']],
  'macro-4.2': [
    ['A bank wants a 3% real return and expects 4% inflation. It should charge a nominal rate of:', '7%', ['1%', '3%', '12%'], 'Nominal is the real rate plus expected inflation.'],
    ['That bank’s loan is made at 7%, and inflation turns out to be 6%. The real rate is:', '1%, and the borrower gains', ['1%, and the lender gains', '13%, and the borrower gains', '3%, as planned'], '7 − 6 = 1, which is less than the 3% the bank wanted.']],
  'macro-4.3': [
    ['Prices in a store are written in dollars. Money is acting as a:', 'Unit of account', ['Medium of exchange', 'Store of value', 'Source of credit'], 'It is being used to measure and compare value.'],
    ['Maya moves $500 from her pocket into her checking account. At that moment, M1:', 'Does not change', ['Rises by $500', 'Falls by $500', 'Rises by $5,000'], 'Cash in circulation and checkable deposits are both in M1.']],
  'macro-4.4': [
    ['A bank has $200,000 in deposits, $50,000 in reserves and a 10% reserve requirement. How much can it lend?', '$30,000', ['$20,000', '$50,000', '$300,000'], 'Required reserves are $20,000, so excess reserves are $30,000.'],
    ['The reserve requirement is 25%. The central bank buys $10 million of bonds from banks. The money supply can grow by at most:', '$40 million', ['$2.5 million', '$10 million', '$30 million'], 'Excess reserves rise by $10 million, times 1 ÷ 0.25 = 4.']],
  'macro-4.5': [
    ['The price level rises. In the money market:', 'Money demand shifts right and the nominal rate rises', ['Money demand shifts left and the nominal rate falls', 'Money supply shifts right and the nominal rate falls', 'There is a movement along money demand only'], 'People need more dollars for the same shopping.'],
    ['Why does money demand slope down?', 'Holding money costs more when interest rates are high', ['Banks lend less when interest rates are high', 'Money buys less when interest rates are high', 'The central bank prints less at high rates'], 'The interest you give up is the price of holding money.']],
  'macro-4.6': [
    ['Banks hold ample reserves. To fight a recession, the central bank should:', 'Lower the interest rate it pays on reserves', ['Raise the interest rate it pays on reserves', 'Raise the reserve requirement', 'Raise government spending'], 'Other rates follow it down, which encourages investment. Spending is a fiscal tool.'],
    ['Banks hold limited reserves. The central bank sells bonds. As a result:', 'Reserves fall and the policy rate rises', ['Reserves rise and the policy rate falls', 'Reserves fall and the policy rate falls', 'Reserves rise and the policy rate rises'], 'Buyers pay with reserves, so there are fewer left in the system.']],
  'macro-4.7': [
    ['Firms expect higher profits from new equipment. In the loanable funds market:', 'Demand rises and the real rate rises', ['Demand rises and the real rate falls', 'Supply rises and the real rate falls', 'Supply falls and the real rate rises'], 'More firms want to borrow at every rate.'],
    ['Private saving is $300 billion and the government runs a $100 billion deficit. National saving is:', '$200 billion', ['$400 billion', '$300 billion', '−$100 billion'], 'Public saving is −$100 billion.']],

  'macro-5.1': [
    ['The government raises spending while the central bank lowers its policy rate. What is certain in the short run?', 'Output rises', ['The real interest rate rises', 'The real interest rate falls', 'Output falls'], 'Both raise AD. They push interest rates in opposite directions.'],
    ['Which mix is sure to raise interest rates?', 'A tax cut with contractionary monetary policy', ['A tax cut with expansionary monetary policy', 'A tax increase with expansionary monetary policy', 'A tax increase with contractionary monetary policy'], 'Government borrowing and tight money both push rates up.']],
  'macro-5.2': [
    ['Oil prices jump. The short-run Phillips curve:', 'Shifts right', ['Shifts left', 'Does not move, but the economy slides up along it', 'Becomes vertical'], 'SRAS shifts left, so inflation and unemployment are both higher.'],
    ['The central bank sharply lowers inflation by reducing AD. In the short run, the economy moves:', 'Down and to the right along SRPC', ['Up and to the left along SRPC', 'Straight down along LRPC', 'To a new SRPC on the right'], 'Less AD means less inflation and more unemployment.']],
  'macro-5.3': [
    ['Velocity is constant and real output grows 2%. For 3% inflation, the money supply should grow by about:', '5%', ['1%', '3%', '6%'], 'Money growth ≈ inflation + real growth.'],
    ['Money is neutral in the long run. This means a larger money supply will not change:', 'Real output', ['The price level', 'Nominal GDP', 'Nominal wages'], 'Dollar values rise. Real ones do not.']],
  'macro-5.4': [
    ['A government with $2 trillion of debt runs a $100 billion surplus and uses it to repay debt. The debt becomes:', '$1.9 trillion', ['$2.1 trillion', '$2 trillion', '$100 billion'], 'A surplus lets it pay some back.'],
    ['Why can a large national debt be a burden?', 'Interest payments use money that could go to other things', ['It lowers nominal interest rates', 'It must be repaid in full each year', 'It makes automatic stabilizers illegal'], 'The interest has an opportunity cost.']],
  'macro-5.5': [
    ['The government borrows more to build roads. Crowding out is the fall in:', 'Private investment caused by a higher real interest rate', ['Tax revenue caused by lower output', 'Government spending caused by a higher real interest rate', 'Exports caused by lower prices'], 'Government borrowing makes loans dearer for firms.'],
    ['Because of crowding out, the rise in AD from deficit spending is:', 'Smaller than the multiplier predicts', ['Larger than the multiplier predicts', 'Exactly what the multiplier predicts', 'Always zero'], 'Lost investment cancels part of the boost.']],
  'macro-5.6': [
    ['Which would most directly raise long-run growth in real GDP per person?', 'Workers get better training', ['The price level falls', 'Consumer confidence jumps', 'The population grows with no other change'], 'Human capital raises output per worker.'],
    ['An economy grows 3.5% a year. By the rule of 70, it doubles in about:', '20 years', ['3.5 years', '35 years', '245 years'], '70 ÷ 3.5 = 20.']],
  'macro-5.7': [
    ['Which policy is most likely to shift LRAS right?', 'Tax credits for research and new equipment', ['A one-time payment to every household', 'A higher minimum age for driving', 'A cut in government-funded training'], 'It encourages new technology and capital.'],
    ['A government borrows to build ports. Which would limit the gain in long-run growth?', 'Higher real rates reduce private investment', ['The ports raise productivity', 'More workers find jobs building them', 'Trade costs fall'], 'Crowding out means less private capital, which offsets part of the gain.']],

  'macro-6.1': [
    ['A German buys shares in an American company. In the US balance of payments this is:', 'A credit in the capital and financial account', ['A debit in the capital and financial account', 'A credit in the current account', 'A debit in the current account'], 'Money flows in, and an asset was sold.'],
    ['A country’s capital and financial account has a $20 billion deficit. Its current account has:', 'A $20 billion surplus', ['A $20 billion deficit', 'A zero balance', 'A $40 billion surplus'], 'The two must add to zero.']],
  'macro-6.2': [
    ['$1 buys 5 pesos today and bought 4 pesos last year. Which is true?', 'The dollar appreciated and the peso depreciated', ['The dollar depreciated and the peso appreciated', 'Both appreciated', 'Both depreciated'], 'A dollar buys more pesos, so a peso buys less of a dollar.'],
    ['One euro costs $1.25. How many euros does a $100 jacket cost?', '€80', ['€125', '€100', '€75'], '100 ÷ 1.25 = 80.']],
  'macro-6.3': [
    ['Americans buy more Korean phones. In the market for US dollars:', 'Supply of dollars rises and the dollar depreciates', ['Demand for dollars rises and the dollar appreciates', 'Supply of dollars falls and the dollar appreciates', 'Demand for dollars falls and supply is unchanged'], 'Americans sell dollars to get the won they need.'],
    ['Which belongs on the vertical axis in the market for British pounds?', 'Dollars per pound', ['Pounds per dollar', 'The real interest rate', 'The British price level'], 'The price of a pound is what you pay for one.']],
  'macro-6.4': [
    ['Inflation in Turkey is much higher than in its trading partners. The Turkish lira will tend to:', 'Depreciate, because foreigners want fewer Turkish goods', ['Appreciate, because Turkish goods cost more', 'Appreciate, because foreigners want more Turkish goods', 'Stay the same'], 'Dearer exports cut demand for the lira, and cheaper imports raise its supply.'],
    ['Canada’s real income grows quickly while other countries’ incomes stay flat. The Canadian dollar will tend to:', 'Depreciate, because Canadians buy more imports', ['Appreciate, because Canadians buy more imports', 'Depreciate, because foreigners buy more from Canada', 'Appreciate, because Canada exports less'], 'Buying imports means supplying Canadian dollars.']],
  'macro-6.5': [
    ['The yen depreciates. What happens to Japan’s net exports and AD in the short run?', 'Net exports rise and AD shifts right', ['Net exports fall and AD shifts left', 'Net exports rise and AD shifts left', 'Net exports fall and AD shifts right'], 'Japanese goods get cheaper for foreigners and imports get dearer at home.'],
    ['The central bank cuts interest rates in an open economy. Through the exchange rate, this also:', 'Raises net exports', ['Lowers net exports', 'Appreciates the currency', 'Creates a capital inflow'], 'Lower rates weaken the currency, which helps exporters.']],
  'macro-6.6': [
    ['The real interest rate in Mexico rises relative to other countries. Mexico will see:', 'A capital inflow and a stronger peso', ['A capital outflow and a weaker peso', 'A capital inflow and a weaker peso', 'A capital outflow and a stronger peso'], 'Savers abroad buy pesos in order to buy Mexican assets.'],
    ['Foreign savers move funds into a country. In its loanable funds market:', 'Supply rises and the real rate falls', ['Supply falls and the real rate rises', 'Demand rises and the real rate rises', 'Demand falls and the real rate falls'], 'Foreign saving adds to what is available to lend.']],
};
