/* Asia: electric cars (BEV + PHEV) and battery energy storage. Hand-maintained from web research, December 2026.
   Figures come from web search summaries of national statistics, IEA, trade press and company releases; they were not
   checked against the original tables. Keys listed in `est` are this project's estimates, not published numbers. */

const REGIONS = [
  ['East Asia', ['CN', 'JP', 'KR', 'TW', 'HK', 'MN']],
  ['Southeast Asia', ['ID', 'TH', 'VN', 'MY', 'SG', 'PH', 'KH']],
  ['South Asia', ['IN', 'PK', 'BD', 'LK', 'NP']],
  ['Central Asia', ['KZ', 'UZ']],
  ['Middle East', ['SA', 'AE', 'IL', 'JO', 'QA', 'OM']]
];

/* name, map label point [lat, lon], name in the border file */
const COUNTRIES = {
  CN: ['China', [35.5, 103]], JP: ['Japan', [36.3, 138.3]], KR: ['South Korea', [36.4, 127.9]], TW: ['Taiwan', [23.8, 121]],
  HK: ['Hong Kong', [22.32, 114.17]], MN: ['Mongolia', [46.9, 103.8]], ID: ['Indonesia', [-2.2, 117]], TH: ['Thailand', [15.6, 101]],
  VN: ['Vietnam', [16, 107.6]], MY: ['Malaysia', [3.8, 102.3]], SG: ['Singapore', [1.35, 103.82]], PH: ['Philippines', [12.5, 122.5]],
  KH: ['Cambodia', [12.6, 105]], IN: ['India', [22.5, 79.5]], PK: ['Pakistan', [29.8, 69.3]], BD: ['Bangladesh', [23.9, 90.2]],
  LK: ['Sri Lanka', [7.7, 80.7]], NP: ['Nepal', [28.3, 84]], KZ: ['Kazakhstan', [48, 67]], UZ: ['Uzbekistan', [41.5, 63.8]],
  SA: ['Saudi Arabia', [23.8, 45]], AE: ['UAE', [23.8, 54.2]], IL: ['Israel', [31.3, 34.9]], JO: ['Jordan', [31, 36.8]],
  QA: ['Qatar', [25.3, 51.2]], OM: ['Oman', [21, 56.3]]
};

/* bev / phev: cars on the road at year end. cars: passenger car fleet. reg: new passenger cars a year (2025).
   share25 / share26: battery-electric share of new cars, %. phShare: plug-in hybrid share 2025, %.
   s35: battery-electric share of new cars assumed for 2035 in the trend scenario (this project's assumption).
   China counts extended-range cars as plug-in hybrids. */
const EV = {
  CN: { bev: { 2021: 6400000, 2022: 10450000, 2023: 15520000, 2024: 22090000, 2025: 30220000 }, phev: { 2021: 1440000, 2022: 2650000, 2023: 4890000, 2024: 9310000, 2025: 13750000 },
    cars: 340000000, reg: 23500000, share25: 33, share26: 40, asOf26: '2026 (estimate from CAAM monthly data)', phShare: 21, s35: 80, chargers: 5341000,
    chargerNote: 'Public points, end of November 2026 (plus 20.7 million private).', target: 'NEVs (BEV + PHEV) to be 30 % of the whole car fleet by 2030', target2030: 110000000,
    note: 'Ministry of Public Security: 48.97 million new-energy vehicles at end of June 2026, 69 % of them battery-only. NEVs were 66 % of all vehicle sales (incl. exports) in November 2026.',
    src: 'MPS via CnEVPost/gov.cn; CAAM; National Energy Administration', est: ['cars', 'reg', 'share25', 'share26', 'phShare', 'bev2021-2024', 'phev', 'target2030'] },
  JP: { bev: { 2021: 140000, 2022: 165000, 2023: 208000, 2024: 222000, 2025: 270000 }, phev: { 2021: 175000, 2022: 210000, 2023: 250000, 2024: 288000, 2025: 320000 },
    cars: 62000000, reg: 3836000, share25: 1.6, share26: null, phShare: 1.1, s35: 25, chargers: 68000, chargerNote: 'Charging ports at the end of fiscal 2024 (about 12,000 fast).',
    target: '300,000 charging ports by 2030; 100 % electrified new passenger cars (hybrids included) by 2035', target2030: null,
    note: 'Hybrids dominate (about a third of sales). Battery-only cars were 60,677 of 3.84 million sales in 2025.', src: 'JADA-based compilations; METI; IEA', est: ['bev', 'phev', 'cars'] },
  KR: { bev: { 2021: 190000, 2022: 320000, 2023: 450000, 2024: 570000, 2025: 755581 }, phev: { 2021: 25000, 2022: 35000, 2023: 45000, 2024: 60000, 2025: 80000 },
    cars: 22200000, reg: 1695000, share25: 13, share26: 24.2, asOf26: 'Jan-Oct 2026', phShare: 1, s35: 70, chargers: 541567, chargerNote: 'All chargers, August 2026; about 90 % are slow.',
    target: '4.2 million electric vehicles by 2030', target2030: 4200000,
    note: 'Registrations jumped in 2025-26; more than 1 million EVs (all types) by April 2026. 2025 fleet is the MOLIT passenger-car figure.', src: 'MOLIT and KAMA via Seoul Economic Daily, Ajupress', est: ['bev2021-2024', 'phev', 'cars', 'target2030'] },
  TW: { bev: { 2021: 22000, 2022: 38000, 2023: 62000, 2024: 96000, 2025: 128631 }, phev: { 2025: 30000 }, cars: 7200000, reg: 414436, share25: 7.9, share26: null, phShare: 1.5, s35: 55,
    chargers: null, target: '30 % of new cars electric by 2030, 100 % by 2040', target2030: null, note: 'BEV share still in single digits.', src: 'Highway Bureau figures via market reports', est: ['bev2021-2024', 'phev', 'cars', 'phShare'] },
  HK: { bev: { 2021: 25000, 2022: 46000, 2023: 76000, 2024: 110000, 2025: 140000 }, phev: {}, cars: 640000, reg: 46000, share25: 71, share26: 80, asOf26: '2026 (estimate)', phShare: 2, s35: 97,
    chargers: null, target: 'No new fuel or hybrid private cars registered from 2035 or earlier', target2030: null, note: 'One of the highest battery-electric shares in the world.', src: 'Transport Department figures via secondary reports', est: ['bev2021-2024', 'cars', 'reg', 'share26', 'phShare'] },
  MN: { bev: {}, phev: {}, cars: null, reg: null, share25: null, share26: null, phShare: null, s35: null, chargers: null, target: null, target2030: null, note: 'No electric car data found.', src: '', est: [] },
  ID: { bev: { 2021: 2000, 2022: 12000, 2023: 29000, 2024: 72000, 2025: 176000 }, phev: { 2025: 7000 }, cars: 20000000, reg: 804000, share25: 12.9, share26: null, phShare: 0.65, s35: 55,
    chargers: 4500, chargerNote: 'Public chargers of the state utility PLN.', target: '2 million electric cars and 30,000 public charging stations by 2030', target2030: 2000000,
    note: 'BEV wholesale 103,931 in 2025, about 75 % imported; BYD leads. The IEA reports about 15 % of car sales electric.', src: 'GAIKINDO; IEA', est: ['bev', 'phev', 'cars'] },
  TH: { bev: { 2021: 4000, 2022: 14000, 2023: 90000, 2024: 160000, 2025: 280000 }, phev: { 2021: 30000, 2022: 42000, 2023: 55000, 2024: 70000, 2025: 85000 }, cars: 11500000, reg: 620000, share25: 19, share26: 30, asOf26: '2026 (estimate; 35 % in August)', phShare: 3.5, s35: 70,
    chargers: 12000, chargerNote: 'Public chargers (IEA).', target: '30@30: 30 % of vehicle production zero-emission by 2030', target2030: null,
    note: 'Registrations across all vehicle types: 562,000 BEVs cumulative by September 2026. The fleet figures here are passenger-car estimates.', src: 'FTI; JETRO; IEA', est: ['bev', 'phev', 'cars', 'reg', 'share25', 'share26', 'phShare'] },
  VN: { bev: { 2021: 500, 2022: 8000, 2023: 43000, 2024: 130000, 2025: 300000 }, phev: {}, cars: 6500000, reg: 600000, share25: 38, share26: 44, asOf26: 'Jan-May 2026', phShare: 0.5, s35: 85,
    chargers: 32000, chargerNote: 'Charging points end of 2025, mostly VinFast (V-Green).', target: '1 million zero-emission motorcycles by 2030', target2030: null,
    note: 'VinFast delivered 175,099 EVs in 2025; IEA puts the electric share of new cars near 40 %. Part of sales go to affiliated taxi fleets.', src: 'VinFast; IEA; electrive', est: ['bev', 'cars', 'reg', 'share25', 'phShare'] },
  MY: { bev: { 2021: 500, 2022: 3200, 2023: 13000, 2024: 35000, 2025: 80000 }, phev: { 2025: 40000 }, cars: 17000000, reg: 862000, share25: 5.2, share26: 8.35, asOf26: 'Jan-Sep 2026', phShare: 1.5, s35: 40,
    chargers: 5360, chargerNote: 'Public chargers, November 2025.', target: 'EVs and hybrids 20 % of industry volume by 2030', target2030: null, note: '44,813 BEVs registered in 2025, twice 2024.', src: 'JPJ; MIDA; The Edge', est: ['bev', 'phev', 'cars', 'phShare'] },
  SG: { bev: { 2021: 2900, 2022: 6500, 2023: 12000, 2024: 26000, 2025: 50000 }, phev: { 2025: 15000 }, cars: 650000, reg: 55000, share25: 45, share26: 53, asOf26: 'Q1 2026', phShare: 5, s35: 95,
    chargers: 24000, chargerNote: 'Charging points; target 60,000 by 2030.', target: 'All vehicles on cleaner energy by 2040; 60,000 charging points by 2030', target2030: null, note: 'Vehicle quota system keeps the fleet small and young.', src: 'LTA figures via ADB and secondary reports', est: ['bev', 'phev', 'cars', 'reg', 'phShare'] },
  PH: { bev: { 2025: 25000 }, phev: { 2025: 20000 }, cars: 5000000, reg: 460000, share25: 4, share26: null, phShare: 5, s35: 40, chargers: null, target: null, target2030: null,
    note: 'IEA: electric cars (BEV + PHEV) reached almost 10 % of sales in 2025, from very little a year earlier.', src: 'IEA; industry reports', est: ['bev', 'phev', 'cars', 'reg', 'share25', 'phShare'] },
  KH: { bev: { 2025: 8000 }, phev: {}, cars: 1000000, reg: 45000, share25: 8, share26: 16, asOf26: '2026 (press estimate)', phShare: 2, s35: 60, chargers: null, target: null, target2030: null,
    note: '17,972 electric vehicles of all types registered 2021 to September 2026.', src: 'Xinhua; Khmer Times', est: ['bev', 'cars', 'reg', 'share25', 'phShare'] },
  IN: { bev: { 2021: 30000, 2022: 68000, 2023: 150000, 2024: 250000, 2025: 426000 }, phev: { 2025: 3000 }, cars: 50000000, reg: 4500000, share25: 4, share26: 6.5, asOf26: '2026 (estimate from Vahan counts)', phShare: 0.1, s35: 40,
    chargers: 52718, chargerNote: 'Public charging stations (Lok Sabha reply, July 2026).', target: '30 % of new private cars electric by 2030', target2030: null,
    note: '304,701 electric passenger vehicles registered 1 January to 9 November 2026, 66 % more than a year before. Two-wheelers are the larger market.', src: 'Vahan via Autocar India; Ministry of Power', est: ['bev', 'phev', 'cars', 'reg', 'share25', 'share26', 'phShare'] },
  PK: { bev: { 2025: 3000 }, phev: {}, cars: 4000000, reg: 150000, share25: 0.5, share26: null, phShare: 1, s35: 30, chargers: null, target: '30 % of new vehicle sales electric by 2030', target2030: null, note: 'Below 0.5 % of new passenger cars.', src: 'Government automotive sector profile', est: ['bev', 'cars', 'reg', 'share25', 'phShare'] },
  BD: { bev: {}, phev: {}, cars: null, reg: null, share25: 0.8, share26: null, phShare: null, s35: null, chargers: null, target: null, target2030: null, note: 'Below 1 % of new vehicle sales.', src: 'Climate Home News', est: ['share25'] },
  LK: { bev: {}, phev: {}, cars: null, reg: null, share25: null, share26: null, phShare: null, s35: null, chargers: null, target: null, target2030: null, note: 'Electric imports rose quickly after the import ban was lifted; no reliable share found.', src: '', est: [] },
  NP: { bev: { 2025: 35000 }, phev: {}, cars: 300000, reg: 18000, share25: 73, share26: 82, asOf26: 'first 10.5 months of 2026 (imports)', phShare: 0.5, s35: 95, chargers: null, target: null, target2030: null,
    note: 'Import duties favour electric cars and hydropower supplies the electricity. Shares are of imports.', src: 'Meroauto; Climate Home News', est: ['bev', 'cars', 'reg', 'phShare'] },
  KZ: { bev: { 2025: 20000 }, phev: {}, cars: 5500000, reg: 200000, share25: 5, share26: null, phShare: 2, s35: 35, chargers: null, target: null, target2030: null, note: 'About 8,200 EVs imported in January to August 2025.', src: 'Bureau of National Statistics via press', est: ['bev', 'cars', 'reg', 'share25', 'phShare'] },
  UZ: { bev: { 2025: 95000 }, phev: {}, cars: 4500000, reg: 450000, share25: 10, share26: null, phShare: 5, s35: 50, chargers: null, target: null, target2030: null, note: '51,856 electric cars imported January to November 2025, about 99 % from China.', src: 'Customs data via Daryo, Kun.uz', est: ['bev', 'cars', 'reg', 'share25', 'phShare'] },
  SA: { bev: { 2025: 5000 }, phev: {}, cars: 11000000, reg: 750000, share25: 0.5, share26: null, phShare: 0.2, s35: 25, chargers: null, target: '30 % of vehicles in Riyadh electric by 2030', target2030: null, note: 'Sources disagree widely on sales.', src: 'PTR; IEA', est: ['bev', 'cars', 'reg', 'share25', 'phShare'] },
  AE: { bev: { 2025: 45000 }, phev: { 2025: 5000 }, cars: 3000000, reg: 340000, share25: 3.4, share26: null, phShare: 0.4, s35: 40, chargers: 1400, chargerNote: 'Public points (IEA).', target: '50 % of vehicles on the road electric by 2050', target2030: null,
    note: 'About 11,700 BEVs sold in 2025 (industry data; other databases show far more).', src: 'Industry data; IEA; PTR', est: ['bev', 'phev', 'cars', 'reg'] },
  IL: { bev: { 2025: 180000 }, phev: { 2025: 40000 }, cars: 3600000, reg: 290000, share25: 18, share26: null, phShare: 10, s35: 60, chargers: null, target: 'Only zero-emission private cars imported from 2035', target2030: null, note: 'About 204,000 battery-electric passenger cars in August 2026.', src: 'Ministry of Transport data via secondary reports; IEA', est: ['bev', 'phev', 'cars', 'reg', 'share25', 'phShare'] },
  JO: { bev: {}, phev: {}, cars: null, reg: null, share25: null, share26: null, phShare: null, s35: null, chargers: null, target: null, target2030: null, note: 'Sizeable EV imports, but no unambiguous share found.', src: '', est: [] },
  QA: { bev: {}, phev: {}, cars: null, reg: null, share25: null, share26: null, phShare: null, s35: null, chargers: null, target: null, target2030: null, note: 'IEA notes fast growth; no national figure found.', src: '', est: [] },
  OM: { bev: {}, phev: {}, cars: null, reg: null, share25: null, share26: null, phShare: null, s35: null, chargers: null, target: null, target2030: null, note: 'No electric car data found.', src: '', est: [] }
};

/* Electric two-wheelers sold in 2025 (ICCT, Autocar India): the larger electric market in these countries. */
const TWO_WHEELERS = { CN: { sold: 7200000, share: 56 }, IN: { sold: 1280000, share: 6.3 }, VN: { sold: null, share: 23 } };

/* National battery storage today. gw / gwh may be null. est = this project's estimate. */
const BESS_NATIONAL = {
  CN: { gw: 155.2, gwh: 400.8, asOf: 'Q1 2026', note: 'All "new-type" storage (mostly batteries); official end-2025 figure was 136 GW / 351 GWh.', target: '180 GW by 2027; industry outlook above 370 GW by 2030', targetGw: 180, targetYear: 2027 },
  IN: { gw: 5.3, gwh: 14.5, asOf: 'October 2026', note: 'Grid-scale commissioned; Adani Khavda alone reported 10.1 GWh in December 2026, so sources are not fully consistent.', target: 'About 236 GWh by FY2031-32 (CEA, not verified)', targetGwh: 236, targetYear: 2032 },
  JP: { gw: 0.94, gwh: null, asOf: 'March 2026', note: 'Grid-scale only; home batteries excluded. 170 GW of projects have asked for grid connection.', target: 'About 20 GWh by 2030 (press report)', targetGwh: 20, targetYear: 2030 },
  KR: { gw: 4, gwh: 10, asOf: '2025', note: 'Estimate: mostly systems installed 2018-2020 next to solar and wind.', est: true, target: '2.22 GW of new ESS by 2029 (11th Basic Plan)' },
  SA: { gw: 4, gwh: 12, asOf: '2026', note: 'Estimate summed from commissioned projects.', est: true, target: '48 GWh by 2030', targetGwh: 48, targetYear: 2030 },
  AE: { gw: null, gwh: null, asOf: '', note: '19 GWh under construction in Abu Dhabi.' },
  PH: { gw: 1.4, gwh: 4, asOf: '2026', note: 'Estimate: MTerra phase 1 plus San Miguel network.', est: true },
  TW: { gw: 1.5, gwh: 2.5, asOf: '2026', note: 'Estimate from Taipower ancillary-service and storage programmes.', est: true },
  VN: { gw: 0.05, gwh: 0.1, asOf: 'mid-2026', note: 'First grid-scale pilot (EVN Hanoi).', target: '10-16 GW by 2030 (revised power plan)', targetGw: 16, targetYear: 2030 },
  KH: { gw: 0.6, gwh: 1.2, asOf: 'September 2026', note: 'Company-reported projects.', est: true },
  MY: { gw: 0.1, gwh: 0.4, asOf: '2026', note: 'Sabah; 1.6 GWh tendered for 2027 on the peninsula.' },
  SG: { gw: 0.2, gwh: 0.29, asOf: '2026', note: 'Jurong Island system.' },
  UZ: { gw: 0.35, gwh: 0.5, asOf: '2026', note: 'ACWA Tashkent; much more under construction.', est: true },
  MN: { gw: 0.08, gwh: 0.2, asOf: '2025', note: 'Songino station.', est: true },
  JO: { gw: 0.03, gwh: 0.06, asOf: '2026', note: 'NEPCO pilot.' }
};

/* Large sites (not a complete list; China and India have many more). status: op | con | plan.
   year = commissioned or expected. Coordinates are approximate (town or district). */
const S = (id, c, name, lat, lon, mw, mwh, year, status, dev, sup, note) => ({ id, c, name, lat, lon, mw, mwh, year, status, dev, sup, note });
const BESS_SITES = [
  S('cn-chaganhada', 'CN', 'Envision Chagan Hada (Jingyi)', 40.3, 108.6, 1000, 4000, 2025, 'op', 'Envision', 'Envision', 'Part of a 12.8 GWh cluster in Inner Mongolia; called the largest single-site station.'),
  S('cn-mandulatu', 'CN', 'Mandulatu grid-forming LFP, Xilingol', 44.6, 116.2, 1000, 4000, 2026, 'op', '', '', 'Grid-connected 3 August 2026.'),
  S('cn-starcharge', 'CN', 'StarCharge Inner Mongolia BESS', 41.0, 113.1, 1000, 4000, 2026, 'op', 'StarCharge', 'StarCharge', 'Connected November 2026; exact site not published in the sources used.'),
  S('cn-kashgar', 'CN', 'Huadian Kashgar (phase 1)', 39.47, 75.99, 500, 2000, 2025, 'op', 'China Huadian (EPC PowerChina)', '', 'Planned to double to 1 GW / 4 GWh.'),
  S('cn-tongliao', 'CN', 'Tongliao standalone BESS', 43.65, 122.25, 500, 2000, 2025, 'op', '', 'CATL', 'Commercial operation December 2025.'),
  S('cn-jiayuguan', 'CN', 'Jiayuguan NingSheng hybrid', 39.77, 98.29, 500, 1000, 2025, 'op', 'CNNC', '', 'Lithium batteries with supercapacitors.'),
  S('cn-boxian', 'CN', 'Boxian Xingguang storage station', 33.85, 115.78, 400, 2400, 2026, 'con', '', 'HyperStrong / Huawei', 'Operating status not confirmed.'),
  S('cn-ordos', 'CN', 'Ordos lithium + vanadium flow', 39.6, 109.8, 300, 1200, 2026, 'op', '', '', 'Hybrid station, commercial operation reported March 2026.'),
  S('cn-xinzhou', 'CN', 'Xinzhou grid-forming station', 38.42, 112.73, 200, 800, 2026, 'op', '', '', 'Shanxi.'),
  S('cn-minfeng', 'CN', 'Minfeng BESS', 37.06, 82.69, 200, 800, 2026, 'op', '', '', 'Xinjiang, connected August 2026.'),
  S('cn-yongli', 'CN', 'Ningxia Yongli storage', 38.0, 106.2, 300, 600, 2025, 'op', '', '', ''),
  S('cn-lingshou', 'CN', 'Ruite Lingshou independent station', 38.31, 114.38, 200, 400, 2026, 'op', 'Ruite New Energy', 'EVE Energy', '628 Ah cells.'),
  S('in-khavda', 'IN', 'Adani Khavda BESS', 23.85, 69.73, null, 10142, 2026, 'op', 'Adani Green', '', 'Company-reported 10.14 GWh on 8 December 2026.'),
  S('in-acme', 'IN', 'ACME Solar Rajasthan BESS', 27.0, 72.4, 143, 481, 2026, 'op', 'ACME Solar', '', 'Commissioned March 2026.'),
  S('in-jaisalmer', 'IN', 'Tata Power Jaisalmer BESS', 26.92, 70.9, 100, 200, 2026, 'op', 'Tata Power', '', 'Standalone, 25-year contract.'),
  S('in-ramagundam', 'IN', 'NTPC Ramagundam BESS', 18.76, 79.47, 33, 132, 2025, 'op', 'NTPC', '', ''),
  S('in-jsw', 'IN', 'JSW Giral and Suratgarh batteries', 29.32, 73.9, null, 250, 2026, 'con', 'JSW Energy', '', 'Due December 2026.'),
  S('jp-toyotomi', 'JP', 'Toyotomi grid battery (Hokkaido)', 45.1, 141.78, 240, 720, 2023, 'op', 'North Hokkaido Wind Energy Transmission', 'GS Yuasa', 'From earlier knowledge, not re-checked.'),
  S('jp-maibara', 'JP', 'ORIX Maibara-Koto', 35.31, 136.29, 134, 548, 2026, 'op', 'ORIX', 'Tesla', 'Start reported 1 December 2026.'),
  S('jp-oita', 'JP', 'Osaka Gas / Sonnedix Oita', 33.24, 131.6, 30, 125, 2026, 'op', 'Sonnedix / Osaka Gas', 'Tesla', 'Co-located with solar.'),
  S('jp-tannowa', 'JP', 'Kansai Electric Tannowa', 34.34, 135.18, 99, 396, 2028, 'con', 'Kansai Electric', 'Tesla', ''),
  S('jp-chikuzen', 'JP', 'Chikuzen BESS (Fukuoka)', 33.45, 130.6, 67, 230, 2028, 'con', 'Mitsubishi Estate / Itochu / Tokyo Century', '', 'Construction from May 2026.'),
  S('jp-ako', 'JP', 'Neoen Ako Battery', 34.75, 134.39, 100, 400, 2028, 'plan', 'Neoen', '', ''),
  S('jp-namie', 'JP', 'Sumitomo Namie BESS', 37.49, 141.0, 62, 291, 2029, 'con', 'Sumitomo', '', 'Fukushima.'),
  S('kr-jeolla1', 'KR', 'South Jeolla central-contract BESS (round 1)', 34.82, 126.6, 523, 3140, 2026, 'con', 'Seven projects', 'Samsung SDI / LG Energy Solution', 'Combined marker; energy assumes six-hour duration.'),
  S('kr-round2', 'KR', 'Central-contract BESS (round 2)', 35.1, 127.3, 565, 3390, 2027, 'con', 'Several projects', 'SK On / Samsung SDI / LGES', 'Combined marker, location indicative.'),
  S('kr-jeju', 'KR', 'Jeju central-contract BESS', 33.4, 126.55, 40, 240, 2026, 'con', '', '', ''),
  S('ph-mterra', 'PH', 'MTerra Solar storage (phase 1)', 15.35, 120.95, 825, 3300, 2026, 'op', 'Meralco PowerGen (Terra Solar)', '', 'Solar plus storage; 4.5 GWh at full build.'),
  S('ph-mterra2', 'PH', 'MTerra Solar storage (phase 2)', 15.25, 120.85, null, 1200, 2027, 'con', 'Meralco PowerGen (Terra Solar)', '', 'Remainder of the 4.5 GWh plan.'),
  S('ph-mariveles', 'PH', 'San Miguel Mariveles BESS', 14.44, 120.49, null, 320, 2026, 'con', 'San Miguel Global Power', 'ATE Energy (EPC)', ''),
  S('vn-hanoi', 'VN', 'EVN Hanoi pilot (5 substations)', 21.03, 105.85, 50, 100, 2026, 'op', 'EVN Hanoi', '', 'First grid-scale battery in Vietnam.'),
  S('kh-pursat', 'KH', 'SchneiTec Pursat BESS', 12.54, 103.92, 500, 1000, 2026, 'op', 'SchneiTec', '', 'Company-reported, March 2026.'),
  S('kh-kandal', 'KH', 'Kandal Stueng grid-forming BESS', 11.48, 104.95, 108, 216, 2026, 'op', 'EDC', 'Sungrow', ''),
  S('kh-takeo', 'KH', 'Takeo substation BESS', 10.99, 104.78, 250, 500, 2027, 'plan', 'ADB-financed', '', ''),
  S('my-lahad', 'MY', 'Lahad Datu BESS (Sabah)', 5.03, 118.33, 100, 400, 2025, 'op', '', '', 'Inaugurated December 2025.'),
  S('my-kedah', 'MY', 'Bukit Kayu Hitam BESS', 6.5, 100.42, 100, 400, 2027, 'con', 'Blueleaf / Universal Peak', '', 'MyBeST tender.'),
  S('my-pekan', 'MY', 'Pekan BESS', 3.49, 103.39, 100, 400, 2027, 'con', 'ERS Energy / Gamuda', 'HyperStrong', 'MyBeST tender.'),
  S('my-pajam', 'MY', 'Pajam BESS', 2.85, 101.85, 100, 400, 2027, 'con', 'Leader Energy', '', 'MyBeST tender.'),
  S('sg-jurong', 'SG', 'Sembcorp Jurong Island ESS', 1.265, 103.68, 200, 285, 2023, 'op', 'Sembcorp', '', 'From earlier knowledge, not re-checked.'),
  S('sg-pacific', 'SG', 'PacificLight Jurong BESS', 1.29, 103.71, 86, 167, 2027, 'plan', 'PacificLight', 'Sungrow', 'MW figure is MVA.'),
  S('sa-najran', 'SA', 'Najran BESS', 17.49, 44.13, 650, 2600, 2025, 'op', 'Saudi Electricity (EPC Algihaz)', 'Sungrow', 'One of three 2.6 GWh sites; MW assumes four hours.'),
  S('sa-khamis', 'SA', 'Khamis Mushait BESS', 18.3, 42.73, 650, 2600, 2025, 'op', 'Saudi Electricity (EPC Algihaz)', 'Sungrow', 'MW assumes four hours.'),
  S('sa-madaya', 'SA', 'Madaya BESS', 17.3, 43.1, 650, 2600, 2025, 'op', 'Saudi Electricity (EPC Algihaz)', 'Sungrow', 'MW assumes four hours; location approximate.'),
  S('sa-bisha', 'SA', 'Bisha BESS', 20.0, 42.6, 500, 2000, 2025, 'op', 'Saudi Electricity', 'BYD', 'Reported as 2.0 or 2.6 GWh.'),
  S('sa-riyadh', 'SA', 'Riyadh BESS', 24.6, 46.9, 500, 2500, 2026, 'con', 'Saudi Electricity', 'BYD', '12.5 GWh programme, site 1 of 5; commissioning not confirmed.'),
  S('sa-qaisumah', 'SA', 'Qaisumah BESS', 28.31, 46.13, 500, 2500, 2026, 'con', 'Saudi Electricity', 'BYD', '12.5 GWh programme.'),
  S('sa-dawadmi', 'SA', 'Dawadmi BESS', 24.51, 44.39, 500, 2500, 2026, 'con', 'Saudi Electricity', 'BYD', '12.5 GWh programme.'),
  S('sa-jouf', 'SA', 'Al Jouf BESS', 29.8, 40.1, 500, 2500, 2026, 'con', 'Saudi Electricity', 'BYD', '12.5 GWh programme.'),
  S('sa-rabigh', 'SA', 'Rabigh BESS', 22.8, 39.03, 500, 2500, 2026, 'con', 'Saudi Electricity', 'BYD', '12.5 GWh programme.'),
  S('sa-tabuk', 'SA', 'Tabuk BESS', 28.38, 36.57, 500, 2000, 2027, 'con', '', 'HiTHIUM', ''),
  S('sa-hail', 'SA', "Ha'il BESS", 27.52, 41.69, 500, 2000, 2027, 'con', '', 'HiTHIUM', ''),
  S('ae-rtc', 'AE', 'Masdar round-the-clock solar + storage', 23.6, 53.7, null, 19000, 2027, 'con', 'Masdar / EWEC', 'CATL, Sungrow, BYD', '5.2 GW solar and 19 GWh for 1 GW of constant output.'),
  S('ae-dewa', 'AE', 'DEWA solar park phase 7 storage', 24.76, 55.37, null, 8400, 2029, 'plan', 'DEWA', '', 'Six-hour storage; year indicative.'),
  S('uz-tashkent', 'UZ', 'ACWA Riverside (Tashkent)', 41.1, 69.1, 334, 500, 2026, 'op', 'ACWA Power', '', 'Commercial operation February 2026.'),
  S('uz-navoi', 'UZ', 'Masdar Zarafshan BESS (Navoi)', 41.57, 64.2, 300, 600, 2027, 'con', 'Masdar', '', 'First phase of up to 1.15 GWh.'),
  S('uz-samarkand', 'UZ', 'Samarkand solar + storage (Sumitomo)', 39.65, 66.96, null, 1336, 2028, 'con', 'Sumitomo', '', 'Two projects of 668 MWh.'),
  S('uz-sazagan', 'UZ', 'ACWA Sazagan 1 and 2', 39.5, 66.6, null, 1000, 2027, 'con', 'ACWA Power', '', ''),
  S('uz-amea', 'UZ', 'AMEA Power standalone BESS', 40.1, 65.4, 150, 300, 2027, 'con', 'AMEA Power', '', 'Location indicative.'),
  S('kz-mirny', 'KZ', 'TotalEnergies Mirny wind + storage', 43.6, 73.75, null, 600, 2029, 'con', 'TotalEnergies', '', 'With 1 GW of wind.'),
  S('jo-mafraq', 'JO', 'Mafraq battery (planned)', 32.34, 36.21, 100, 400, 2029, 'plan', 'Ministry of Energy', '', 'Prequalification March 2027.'),
  S('il-ramatbeka', 'IL', 'Ramat Beka solar + storage', 31.15, 34.85, null, 784, 2029, 'con', 'Shikun & Binui / Azrieli', '', ''),
  S('om-ibri3', 'OM', 'Ibri III solar + storage', 23.22, 56.5, null, 100, 2027, 'con', 'Masdar-led consortium', '', ''),
  S('tw-taichung', 'TW', 'Taichung BESS (Saft supply)', 24.2, 120.55, null, 630, 2026, 'con', '', 'Saft', ''),
  S('mn-songino', 'MN', 'Songino battery station', 47.85, 106.7, 80, 200, 2025, 'op', 'Government / ADB', '', 'From earlier knowledge, not re-checked.')
];
