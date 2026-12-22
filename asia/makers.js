// Producer rankings: electric cars and battery storage. Web search summaries, December 2026, not checked against
// the original tables. Sources disagree; each table says what its numbers count.
const CAR_GLOBAL = [ // plug-in cars sold in 2025, world
  { name: 'BYD', bev: 2256714, phev: 2288709 },
  { name: 'Geely Auto', bev: 1073805, phev: 613962 },
  { name: 'Tesla', bev: 1636129, phev: 0 },
  { name: 'Volkswagen Group (BEV only found)', bev: 983100, phev: null }
];
const CAR_CHINA = [ // China NEV retail sales 2025 (CPCA), rank order
  ['BYD', 3484525, -6.3, 27.2], ['Geely Auto', 1564562, 81.3, 12.2], ['Changan', 789141, 26.8, 6.2], ['SAIC-GM-Wuling'],
  ['Tesla China', 625698, -4.8, 4.9], ['Harmony Intelligent Mobility'], ['Chery'], ['Leapmotor'], ['Seres'], ['Xiaomi']
].map(([name, units, yoy, share], i) => ({ rank: i + 1, name, units, yoy, share }));
const CAR_NATIONAL = [ // leading brands of electric cars in 2025 where a ranking was found
  { c: 'IN', what: 'Electric cars', brands: [['Tata', 70004], ['JSW MG', 51387], ['Mahindra', 33513]] },
  { c: 'KR', what: 'Electric vehicles', total: 220000, brands: [['Kia', 60609], ['Tesla', 59893], ['Hyundai', 55461]] },
  { c: 'ID', what: 'Battery-electric cars', total: 106644, brands: [['BYD + Denza', 54248], ['Wuling', 16122], ['Chery group', 9170]] },
  { c: 'JP', what: 'Battery-electric cars', total: 60677, brands: [['Nissan', 18968], ['Tesla (estimate)', 10693], ['BYD', 3742]] },
  { c: 'VN', what: 'VinFast deliveries, all electric', brands: [['VinFast', 175099]] },
  { c: 'SG', what: 'All new cars, not only electric', brands: [['BYD', 11184]] },
  { c: 'MY', what: 'Ranking only; counts not found', brands: [['BYD'], ['Proton e.MAS'], ['Tesla']] }
];
const BESS_RANK = {
  global: { title: 'Global BESS integrators, 2025 (Wood Mackenzie)', note: 'Top three held about 30 % together (36 % in 2024). Chinese integrators had about 76 %. Individual 2025 shares were not found.', rows: [['Tesla', 'United States'], ['Sungrow', 'China'], ['BYD', 'China']] },
  apac: { title: 'Asia-Pacific BESS integrators, 2025 (Wood Mackenzie)', note: 'CRRC led for the third year running.', rows: [['CRRC', 'China'], ['HyperStrong', 'China'], ['Envision', 'China']] },
  cells: { title: 'Utility-scale storage cell makers, 2025 (InfoLink)', note: 'Global storage cell shipments: 612 GWh, up 95 %.', rows: [['CATL', 'China', '121 GWh (company figure, all storage)'], ['Hithium', 'China', '30 GWh in first half (company)'], ['EVE Energy', 'China', '71 GWh (company, all storage)'], ['CALB', 'China', '–'], ['BYD', 'China', '–']] }
};
const SHARE_2024 = [['Tesla', 15], ['Sungrow', 14], ['CRRC', 8]]; // global integrator market share 2024, % (Wood Mackenzie)
