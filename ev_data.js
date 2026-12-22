// Electric passenger cars per country. Generated from web research (ACEA, registries, industry bodies).
const EV_DATA = {
 "DE": {
  "bev": {
   "2021": 618460,
   "2022": 1013009,
   "2023": 1408681,
   "2024": 1651643,
   "2025": 2034260
  },
  "phev": {
   "2021": 565956,
   "2022": 864712,
   "2023": 921886,
   "2024": 967423,
   "2025": 1123000
  },
  "cars": 49490000,
  "reg": 2857591,
  "bevShare25": 19.1,
  "phevShare25": 10.9,
  "bevShare26": 29.1,
  "asOf26": "Jan-Nov 2026",
  "chargers": 214334,
  "target2030": 15000000,
  "targetNote": "Federal government goal of 15 million fully electric cars (BEV) by 2030, set 2021/22 (background knowledge).",
  "note": "BEV demand surged in 2026, reaching 38% of registrations in November.",
  "source": "KBA; electrive; goingelectric; Bundesnetzagentur; ACEA",
  "estimated": [
   "phev (2021, 2022 from background; 2025 derived from growth rate)",
   "reg",
   "phevShare25",
   "target2030"
  ]
 },
 "UK": {
  "bev": {
   "2021": 396000,
   "2022": 647000,
   "2023": 961000,
   "2024": 1334246,
   "2025": 1797809
  },
  "phev": {
   "2021": 350000,
   "2022": 440000,
   "2023": 570000,
   "2024": 760000,
   "2025": 960000
  },
  "cars": 36676185,
  "reg": 2020520,
  "bevShare25": 23.4,
  "phevShare25": 11.1,
  "bevShare26": 27.2,
  "asOf26": "Jan-Nov 2026",
  "chargers": 124738,
  "target2030": 5040000,
  "targetNote": "Not official: a 2026 trade market monitor's central forecast of BEV cars in 2030 (EV Cable Hub, range 4.2-5.6m).",
  "note": "The ZEV mandate (33% in 2026) drives manufacturer discounting and BEV sales.",
  "source": "SMMT Motorparc and registrations; EV Cable Hub",
  "estimated": [
   "bev (2021, 2022 background; 2023 derived from 2024 growth rate)",
   "phev",
   "target2030"
  ]
 },
 "FR": {
  "bev": {
   "2021": 402669,
   "2022": 600000,
   "2023": 868216,
   "2024": 1132089,
   "2025": 1412828
  },
  "phev": {
   "2021": 230000,
   "2022": 400000,
   "2023": 576967,
   "2024": 711233,
   "2025": 792679
  },
  "cars": 39947297,
  "reg": 1632154,
  "bevShare25": 20,
  "phevShare25": 6.6,
  "bevShare26": 33.9,
  "asOf26": "Jan-Nov 2026",
  "chargers": 195356,
  "target2030": 6000000,
  "targetNote": "PPE3: electric cars to be 15% of the vehicle fleet in 2030; number derived here as 15% of about 40m cars.",
  "note": "Social leasing and purchase support tied to environmental score, plus company fleet rules; BEVs hit 47% in November 2026.",
  "source": "SDES; Eurostat; PFA/AAA Data; Avere-France; ecologie.gouv.fr",
  "estimated": [
   "bev (2022)",
   "phev (2021, 2022)",
   "reg",
   "target2030 (derived)"
  ]
 },
 "NL": {
  "bev": {
   "2021": 245091,
   "2022": 324500,
   "2023": 436000,
   "2024": 558000,
   "2025": 681000
  },
  "phev": {
   "2021": 144182,
   "2022": 187438,
   "2023": 263800,
   "2024": 375391,
   "2025": 523773
  },
  "cars": 9390000,
  "reg": 388000,
  "bevShare25": 40.2,
  "phevShare25": 20,
  "bevShare26": 44.4,
  "asOf26": "Jan-Nov 2026",
  "chargers": 220596,
  "target2030": 2310000,
  "targetNote": "Older ElaadNL/KEV2021 projection of electric passenger cars in 2030; newer ElaadNL outlook expects slower growth.",
  "note": "Company-car tax rules drive the market; dense charging network.",
  "source": "CBS; RVO Trendrapport; BOVAG/RAI; EAFO; ElaadNL",
  "estimated": [
   "bev (2023 and 2025 derived from growth figures)",
   "cars",
   "reg",
   "phevShare25"
  ]
 },
 "BE": {
  "bev": {
   "2021": 65000,
   "2022": 100000,
   "2023": 190000,
   "2024": 308158,
   "2025": 450000
  },
  "phev": {
   "2021": 120000,
   "2022": 175000,
   "2023": 250000,
   "2024": 320000,
   "2025": 360000
  },
  "cars": 6201805,
  "reg": 414771,
  "bevShare25": 34.7,
  "phevShare25": 9.3,
  "bevShare26": 40,
  "asOf26": "Jan-Oct 2026",
  "chargers": 118000,
  "target2030": 2000000,
  "targetNote": "EV Belgium (sector federation) calls 2 million EVs by 2030 increasingly realistic; other scenarios are about 1.05-1.35m BEV.",
  "note": "Company-car tax deductibility limited to zero-emission cars drives BEV uptake.",
  "source": "Statbel; FEBIAC; EAFO; EV Belgium; ICCT",
  "estimated": [
   "bev (2021-2023, 2025)",
   "phev",
   "chargers (110,017 AC plus estimated DC)"
  ]
 },
 "LU": {
  "bev": {
   "2021": 8000,
   "2022": 14000,
   "2023": 23000,
   "2024": 32300,
   "2025": 42000
  },
  "phev": {
   "2021": 8000,
   "2022": 12000,
   "2023": 15000,
   "2024": 17000,
   "2025": 20000
  },
  "cars": 457185,
  "reg": 47161,
  "bevShare25": 26.9,
  "phevShare25": 7.9,
  "bevShare26": 32,
  "asOf26": "Jan-Oct 2026",
  "chargers": 4021,
  "target2030": 200000,
  "targetNote": "National energy and climate plan figure for electric passenger cars in 2030, as cited by EAFO.",
  "note": "Purchase premiums and company cars drive the market; BEV share stalled near 27% in 2024-25.",
  "source": "STATEC; SNCA; ACL; EAFO; ICCT",
  "estimated": [
   "bev",
   "phev"
  ]
 },
 "IE": {
  "bev": {
   "2021": 24000,
   "2022": 40000,
   "2023": 62000,
   "2024": 77000,
   "2025": 101567
  },
  "phev": {
   "2021": 22000,
   "2022": 33000,
   "2023": 48000,
   "2024": 68000,
   "2025": 95123
  },
  "cars": 2400000,
  "reg": 124900,
  "bevShare25": 18.9,
  "phevShare25": 14.8,
  "bevShare26": 27.8,
  "asOf26": "Jan-Nov 2026",
  "chargers": 4282,
  "target2030": 845000,
  "targetNote": "Climate Action Plan 2023: 845,000 electric passenger cars by 2030.",
  "note": "SEAI grants and low benefit-in-kind; BEV sales rebounded strongly in 2025-26.",
  "source": "SIMI; ZEVI; Climate Change Advisory Council; EAFO",
  "estimated": [
   "bev",
   "phev",
   "cars",
   "reg (derived from BEV count and share)"
  ]
 },
 "NO": {
  "bev": {
   "2021": 460734,
   "2022": 599169,
   "2023": 689000,
   "2024": 789000,
   "2025": 945182
  },
  "phev": {
   "2021": 185000,
   "2022": 200000,
   "2023": 207000,
   "2024": 210000,
   "2025": 208467
  },
  "cars": 2935000,
  "reg": 179550,
  "bevShare25": 95.9,
  "phevShare25": 1.3,
  "bevShare26": 98,
  "asOf26": "Jan-Nov 2026",
  "chargers": 27175,
  "target2030": null,
  "targetNote": "No official fleet number; the policy goal was all new cars zero-emission by 2025.",
  "note": "Long-standing tax advantages for EVs have made new-car sales almost fully electric.",
  "source": "SSB; OFV; EAFO",
  "estimated": [
   "bev (2021-2023 background; 2024 derived)",
   "phev (2021-2024)",
   "cars (derived from share)",
   "phevShare25",
   "chargers (AC Sep 2026 plus DC end 2025)"
  ]
 },
 "SE": {
  "bev": {
   "2021": 110000,
   "2022": 199000,
   "2023": 292000,
   "2024": 359000,
   "2025": 432709
  },
  "phev": {
   "2021": 188000,
   "2022": 213000,
   "2023": 271000,
   "2024": 312000,
   "2025": 373812
  },
  "cars": 5039431,
  "reg": 273000,
  "bevShare25": 36,
  "phevShare25": 25.5,
  "bevShare26": 44.7,
  "asOf26": "Jan-Nov 2026",
  "chargers": 57000,
  "target2030": 1500000,
  "targetNote": "Government aim announced in 2019 of 1.5 million electric cars by 2030; likely outdated.",
  "note": "BEV share recovered strongly in 2026 (53.5% in November).",
  "source": "Trafikanalys; Mobility Sweden; EAFO",
  "estimated": [
   "bev (2021-2024)",
   "phev (2021-2024)",
   "reg",
   "bevShare25",
   "phevShare25",
   "chargers (50,337 AC plus estimated DC)"
  ]
 },
 "DK": {
  "bev": {
   "2021": 66000,
   "2022": 113000,
   "2023": 201000,
   "2024": 344400,
   "2025": 541000
  },
  "phev": {
   "2021": 79000,
   "2022": 100000,
   "2023": 128000,
   "2024": 140500,
   "2025": 127800
  },
  "cars": 2914000,
  "reg": 185000,
  "bevShare25": 68.5,
  "phevShare25": 3,
  "bevShare26": 83,
  "asOf26": "Jan-Oct 2026",
  "chargers": 53644,
  "target2030": 775000,
  "targetNote": "2020 government goal of 775,000 electric cars by 2030 (originally incl. PHEV); already about reached in 2026.",
  "note": "Lower registration tax for EVs; BEVs passed 90% of new cars in November 2026.",
  "source": "Danmarks Statistik; Mobility Denmark; EAFO; ICCT",
  "estimated": [
   "bev (2021-2023)",
   "phev (2021, 2022; later years derived from combined totals)",
   "reg",
   "bevShare25",
   "phevShare25",
   "chargers (AC Sep 2026 plus DC end 2025)"
  ]
 },
 "FI": {
  "bev": {
   "2021": 22921,
   "2022": 44889,
   "2023": 84000,
   "2024": 124000,
   "2025": 169458
  },
  "phev": {
   "2021": 75000,
   "2022": 104000,
   "2023": 135000,
   "2024": 167000,
   "2025": 193767
  },
  "cars": 2723489,
  "reg": 71000,
  "bevShare25": 37,
  "phevShare25": 21,
  "bevShare26": 52,
  "asOf26": "Jan-Oct 2026",
  "chargers": 9731,
  "target2030": 700000,
  "targetNote": "National transport roadmap ambition of 700,000 electric cars by 2030 (incl. plug-in hybrids).",
  "note": "BEV share jumped to over half of new cars in 2026.",
  "source": "Statistics Finland; aut.fi; Traficom; IEA; ICCT",
  "estimated": [
   "bev (2021-2023)",
   "phev (2021-2023)",
   "reg",
   "bevShare25",
   "phevShare25",
   "chargers (aggregator figure)"
  ]
 },
 "IS": {
  "bev": {
   "2021": 11000,
   "2022": 18000,
   "2023": 27000,
   "2024": 30500,
   "2025": 36657
  },
  "phev": {
   "2021": 15000,
   "2022": 19000,
   "2023": 23000,
   "2024": 25000,
   "2025": 27000
  },
  "cars": 255000,
  "reg": 16500,
  "bevShare25": 41,
  "phevShare25": 15,
  "bevShare26": 55,
  "asOf26": "Jan-Oct 2026",
  "chargers": null,
  "target2030": null,
  "targetNote": "No fleet target found; climate plan aims to end new petrol and diesel car registrations by 2030.",
  "note": "Sales swing with tax and subsidy changes; fell in 2024 and recovered in 2025-26.",
  "source": "Brimborg; Heimildin; mbl.is; ICCT",
  "estimated": [
   "bev (2021-2024)",
   "phev",
   "cars (derived from share)",
   "reg",
   "phevShare25"
  ]
 },
 "CH": {
  "bev": {
   "2021": 70000,
   "2022": 111000,
   "2023": 155000,
   "2024": 202530,
   "2025": 249832
  },
  "phev": {
   "2021": 45000,
   "2022": 61000,
   "2023": 78000,
   "2024": 100892,
   "2025": 122000
  },
  "cars": 4829500,
  "reg": 232602,
  "bevShare25": 22.7,
  "phevShare25": 11.2,
  "bevShare26": 26.2,
  "asOf26": "Jan-Sep 2026",
  "chargers": 16000,
  "target2030": null,
  "targetNote": "No fleet number; the federal e-mobility roadmap targets 50% plug-in share of new cars (extended to 2030).",
  "note": "No national purchase subsidy; CO2 rules for importers push sales, and uptake lags targets.",
  "source": "BFS; auto-schweiz; TCS; eleport",
  "estimated": [
   "bev (2021-2023; 2025 is as of 30 Sep)",
   "phev (2021-2023, 2025)",
   "chargers"
  ]
 },
 "PL": {
  "bev": {
   "2021": 18795,
   "2022": 31249,
   "2023": 51211,
   "2024": 72589,
   "2025": 121606
  },
  "phev": {
   "2021": 19198,
   "2022": 30300,
   "2023": 46900,
   "2024": 68866,
   "2025": 116043
  },
  "cars": 27000000,
  "reg": 597435,
  "bevShare25": 7.2,
  "phevShare25": 5.7,
  "bevShare26": 5.3,
  "asOf26": "Jan-Oct 2026",
  "chargers": 14635,
  "target2030": 1460000,
  "targetNote": "Draft updated National Energy and Climate Plan; registered BEV+PHEV vehicles in 2030",
  "note": "BEV registrations are down in 2026 without the NaszEauto purchase subsidy while plug-in hybrids surge.",
  "source": "PZPM/PSNM Licznik; EAFO; best-selling-cars.com (ACEA)",
  "estimated": [
   "bev.2021",
   "bev.2022",
   "bev.2023",
   "phev.2021",
   "phev.2022",
   "phev.2023",
   "cars"
  ]
 },
 "CZ": {
  "bev": {
   "2021": 7100,
   "2022": 11500,
   "2023": 22000,
   "2024": 36000,
   "2025": 57900
  },
  "phev": {
   "2021": 8000,
   "2022": 13000,
   "2023": 19500,
   "2024": 28000,
   "2025": 40000
  },
  "cars": 6600000,
  "reg": 248719,
  "bevShare25": 5.6,
  "phevShare25": 4.3,
  "bevShare26": 7.8,
  "asOf26": "Jan-Nov 2026",
  "chargers": 7000,
  "target2030": 220000,
  "targetNote": "National Clean Mobility Action Plan, lower-bound BEV fleet 2030 (range up to 500,000); background knowledge",
  "note": "Company fleets and used BEV imports drive the market.",
  "source": "CDV; EAFO; SDA/GTAI",
  "estimated": [
   "bev.2021",
   "bev.2022",
   "bev.2023",
   "phev.2021",
   "phev.2022",
   "phev.2023",
   "bev.2024",
   "phev.2024",
   "phev.2025",
   "cars",
   "chargers",
   "target2030",
   "phevShare25"
  ]
 },
 "SK": {
  "bev": {
   "2021": 3000,
   "2022": 4500,
   "2023": 8000,
   "2024": 13100,
   "2025": 24661
  },
  "phev": {
   "2021": 3500,
   "2022": 5500,
   "2023": 8500,
   "2024": 11500,
   "2025": 16000
  },
  "cars": 2700000,
  "reg": 93103,
  "bevShare25": 4.7,
  "phevShare25": 4.4,
  "bevShare26": 7.4,
  "asOf26": "Jan-Oct 2026",
  "chargers": 3500,
  "target2030": null,
  "targetNote": null,
  "note": "Individually imported used cars make up most BEV additions and company buyers dominate new ones.",
  "source": "SEVA; EAFO; best-selling-cars.com",
  "estimated": [
   "bev.2021",
   "bev.2022",
   "bev.2023",
   "phev.2021",
   "phev.2022",
   "phev.2023",
   "bev.2024",
   "phev.2024",
   "phev.2025",
   "cars",
   "chargers"
  ]
 },
 "AT": {
  "bev": {
   "2021": 76539,
   "2022": 110225,
   "2023": 155490,
   "2024": 200603,
   "2025": 257717
  },
  "phev": {
   "2021": 29021,
   "2022": 41580,
   "2023": 56864,
   "2024": 74768,
   "2025": 103393
  },
  "cars": 5290000,
  "reg": 284978,
  "bevShare25": 21.3,
  "phevShare25": 10.1,
  "bevShare26": 27.9,
  "asOf26": "Jan-Nov 2026",
  "chargers": 39500,
  "target2030": null,
  "targetNote": null,
  "note": "Tax advantages for electric company cars drive demand.",
  "source": "Statistik Austria; AustriaTech; BMIMI (chargers Aug 2026); BEOe",
  "estimated": [
   "bev.2021",
   "bev.2022",
   "bev.2023",
   "bev.2024",
   "reg"
  ]
 },
 "HU": {
  "bev": {
   "2021": 21000,
   "2022": 31000,
   "2023": 45000,
   "2024": 65000,
   "2025": 94009
  },
  "phev": {
   "2021": 19000,
   "2022": 28000,
   "2023": 38000,
   "2024": 47000,
   "2025": 55000
  },
  "cars": 4270000,
  "reg": 129500,
  "bevShare25": 8.5,
  "phevShare25": 5.5,
  "bevShare26": 9.7,
  "asOf26": "Jan-Oct 2026",
  "chargers": 7000,
  "target2030": 230000,
  "targetNote": "GKI forecast (2026): BEV about 5-6% of the car fleet in 2030; count derived from that share; BEV only",
  "note": "Green-plate perks and business subsidies support BEVs; used BEV imports exceed new registrations.",
  "source": "EAFO; GKI; HVG; best-selling-cars.com",
  "estimated": [
   "bev.2021",
   "bev.2022",
   "bev.2023",
   "phev.2021",
   "phev.2022",
   "phev.2023",
   "bev.2024",
   "phev.2024",
   "phev.2025",
   "cars",
   "reg",
   "bevShare25",
   "phevShare25",
   "chargers",
   "target2030"
  ]
 },
 "SI": {
  "bev": {
   "2021": 5400,
   "2022": 8300,
   "2023": 13000,
   "2024": 18000,
   "2025": 24400
  },
  "phev": {
   "2021": 1700,
   "2022": 2700,
   "2023": 4200,
   "2024": 5800,
   "2025": 7700
  },
  "cars": 1286560,
  "reg": 57600,
  "bevShare25": 11.1,
  "phevShare25": 3.4,
  "bevShare26": 20.5,
  "asOf26": "Jan-Oct 2026",
  "chargers": 2500,
  "target2030": null,
  "targetNote": null,
  "note": "BEV sales have jumped in 2026 despite the end of purchase subsidies, helped by high fuel prices.",
  "source": "SURS; Zurnal24; STA; Eurostat fleet shares",
  "estimated": [
   "bev.2021",
   "bev.2022",
   "bev.2023",
   "phev.2021",
   "phev.2022",
   "phev.2023",
   "bev.2024",
   "phev.2024",
   "bev.2025",
   "phev.2025",
   "reg",
   "chargers"
  ]
 },
 "IT": {
  "bev": {
   "2021": 118000,
   "2022": 170000,
   "2023": 220000,
   "2024": 277365,
   "2025": 363000
  },
  "phev": {
   "2021": 114000,
   "2022": 175000,
   "2023": 240000,
   "2024": 295000,
   "2025": 375000
  },
  "cars": 41000000,
  "reg": 1525722,
  "bevShare25": 6.2,
  "phevShare25": 6.5,
  "bevShare26": 7.7,
  "asOf26": "Jan-Nov 2026",
  "chargers": 84564,
  "target2030": 6500000,
  "targetNote": "National Energy and Climate Plan (PNIEC 2024): about 4.3M BEV plus 2.2M PHEV in 2030; background knowledge",
  "note": "Europe's laggard among large markets; incentive spikes and company-car tax rules drive swings.",
  "source": "UNRAE; Motus-E (chargers Jul 2026)",
  "estimated": [
   "bev.2021",
   "bev.2022",
   "bev.2023",
   "phev.2021",
   "phev.2022",
   "phev.2023",
   "phev.2024",
   "target2030"
  ]
 },
 "ES": {
  "bev": {
   "2021": 72000,
   "2022": 107000,
   "2023": 160000,
   "2024": 235000,
   "2025": 348015
  },
  "phev": {
   "2021": 93000,
   "2022": 140000,
   "2023": 195000,
   "2024": 265000,
   "2025": 398000
  },
  "cars": 26786436,
  "reg": 1148650,
  "bevShare25": 8.8,
  "phevShare25": 10.7,
  "bevShare26": 11.6,
  "asOf26": "Jan-Oct 2026",
  "chargers": 56682,
  "target2030": 5500000,
  "targetNote": "PNIEC 2023-2030; all electric vehicle types including vans, buses and motorcycles",
  "note": "Purchase aid (MOVES III, then Plan Auto+ from August 2026) and plug-in hybrids drive growth.",
  "source": "ANFAC/Ideauto; EAFO; best-selling-cars.com",
  "estimated": [
   "bev.2021",
   "bev.2022",
   "bev.2023",
   "phev.2021",
   "phev.2022",
   "phev.2023",
   "bev.2024",
   "phev.2024",
   "phev.2025",
   "phevShare25",
   "reg"
  ]
 },
 "PT": {
  "bev": {
   "2021": 43000,
   "2022": 72000,
   "2023": 115000,
   "2024": 165000,
   "2025": 220000
  },
  "phev": {
   "2021": 36000,
   "2022": 52000,
   "2023": 77000,
   "2024": 107000,
   "2025": 141000
  },
  "cars": 6200000,
  "reg": 225039,
  "bevShare25": 23.2,
  "phevShare25": 15.1,
  "bevShare26": 31.5,
  "asOf26": "Jan-Nov 2026",
  "chargers": 13250,
  "target2030": null,
  "targetNote": null,
  "note": "Company-car tax breaks and used imports make this one of the most electrified markets in southern Europe.",
  "source": "ACAP; UVE; EAFO (chargers Oct 2025)",
  "estimated": [
   "bev.2021",
   "bev.2022",
   "bev.2023",
   "phev.2021",
   "phev.2022",
   "phev.2023",
   "bev.2024",
   "phev.2024",
   "bev.2025",
   "phev.2025"
  ]
 },
 "GR": {
  "bev": {
   "2021": 3600,
   "2022": 6500,
   "2023": 12000,
   "2024": 20500,
   "2025": 30000
  },
  "phev": {
   "2021": 7000,
   "2022": 13000,
   "2023": 21000,
   "2024": 31000,
   "2025": 43000
  },
  "cars": 5900000,
  "reg": 144199,
  "bevShare25": 6.2,
  "phevShare25": 8.1,
  "bevShare26": 8.5,
  "asOf26": "Jan-Nov 2026",
  "chargers": 6700,
  "target2030": null,
  "targetNote": null,
  "note": "Subsidies and company-car tax relief help, but an old fleet and thin charging slow uptake.",
  "source": "SEAA; best-selling-cars.com",
  "estimated": [
   "bev.2021",
   "bev.2022",
   "bev.2023",
   "phev.2021",
   "phev.2022",
   "phev.2023",
   "bev.2024",
   "phev.2024",
   "bev.2025",
   "phev.2025",
   "cars"
  ]
 },
 "MT": {
  "bev": {
   "2021": 3500,
   "2022": 5000,
   "2023": 6800,
   "2024": 8500,
   "2025": 11000
  },
  "phev": {
   "2021": 1500,
   "2022": 2200,
   "2023": 3200,
   "2024": 4300,
   "2025": 5400
  },
  "cars": 330000,
  "reg": 6468,
  "bevShare25": 37,
  "phevShare25": 10,
  "bevShare26": 40.6,
  "asOf26": "Jan-Oct 2026",
  "chargers": 400,
  "target2030": null,
  "targetNote": null,
  "note": "Generous grants and short driving distances give a very high BEV share of new cars.",
  "source": "NSO Malta; ACEA via best-selling-cars.com",
  "estimated": [
   "bev.2021",
   "bev.2022",
   "bev.2023",
   "phev.2021",
   "phev.2022",
   "phev.2023",
   "bev.2024",
   "phev.2024",
   "bev.2025",
   "phev.2025",
   "cars",
   "bevShare25",
   "phevShare25",
   "chargers"
  ]
 },
 "CY": {
  "bev": {
   "2021": 400,
   "2022": 900,
   "2023": 1900,
   "2024": 2900,
   "2025": 3900
  },
  "phev": {
   "2021": 600,
   "2022": 1100,
   "2023": 1900,
   "2024": 2800,
   "2025": 3800
  },
  "cars": 650000,
  "reg": 14634,
  "bevShare25": 4.7,
  "phevShare25": 4,
  "bevShare26": 4.1,
  "asOf26": "Jan-Nov 2026",
  "chargers": 500,
  "target2030": null,
  "targetNote": null,
  "note": "Hybrids dominate and BEV share slipped in 2026.",
  "source": "Cystat; Cyprus Mail",
  "estimated": [
   "bev.2021",
   "bev.2022",
   "bev.2023",
   "phev.2021",
   "phev.2022",
   "phev.2023",
   "bev.2024",
   "phev.2024",
   "bev.2025",
   "phev.2025",
   "cars",
   "phevShare25",
   "chargers"
  ]
 },
 "BALT": {
  "bev": {
   "2021": 8800,
   "2022": 14300,
   "2023": 21000,
   "2024": 29500,
   "2025": 42800
  },
  "phev": {
   "2021": 6500,
   "2022": 10500,
   "2023": 16000,
   "2024": 24000,
   "2025": 35000
  },
  "cars": 3200000,
  "reg": 77535,
  "bevShare25": 7.2,
  "phevShare25": 9.3,
  "bevShare26": 9.5,
  "asOf26": "Jan-Oct 2026",
  "chargers": 5000,
  "target2030": null,
  "targetNote": null,
  "note": "Lithuania is the largest of the three markets; Estonia's 2025 sales fell after a new car tax.",
  "source": "ENA/Regitra; CSDD; Estonian Transport Administration; EAFO; best-selling-cars.com",
  "estimated": [
   "bev.2021",
   "bev.2022",
   "bev.2023",
   "phev.2021",
   "phev.2022",
   "phev.2023",
   "bev.2024",
   "phev.2024",
   "bev.2025",
   "phev.2025",
   "cars",
   "phevShare25",
   "chargers"
  ]
 },
 "RO": {
  "bev": {
   "2021": 12000,
   "2022": 24000,
   "2023": 38271,
   "2024": 49594,
   "2025": 60500
  },
  "phev": {
   "2021": 6000,
   "2022": 10000,
   "2023": 16000,
   "2024": 23000,
   "2025": 33000
  },
  "cars": 8800000,
  "reg": 156803,
  "bevShare25": 5.6,
  "phevShare25": 6.5,
  "bevShare26": 9.2,
  "asOf26": "Jan-Nov 2026",
  "chargers": 7112,
  "target2030": 870000,
  "targetNote": "Think-tank EPG reading of Romania NECP 2025-2030 (2024): about 0.87 million BEVs in 2030; other NECP/TSO readings are much lower (TSO: over 300,000 EVs).",
  "note": "Scrappage-linked purchase subsidies drive BEV demand, which dipped in 2025 and rebounded in 2026.",
  "source": "DRPCIV/DGPCI via Romanian press; ACEA 2025 and Jan-Oct 2026; APIA Nov 2026; EAFO; EPG",
  "estimated": [
   "bev",
   "phev",
   "cars"
  ]
 },
 "BG": {
  "bev": {
   "2021": 4000,
   "2022": 6000,
   "2023": 8500,
   "2024": 11500,
   "2025": 15500
  },
  "phev": {
   "2021": 1500,
   "2022": 2200,
   "2023": 3200,
   "2024": 4500,
   "2025": 6000
  },
  "cars": 3100000,
  "reg": 49419,
  "bevShare25": 4.9,
  "phevShare25": 1.1,
  "bevShare26": 10.5,
  "asOf26": "Jan-Nov 2026",
  "chargers": 4540,
  "target2030": null,
  "targetNote": "No 2030 EV fleet number found.",
  "note": "No purchase premium; electric cars are exempt from the annual vehicle tax and registrations roughly doubled in 2026.",
  "source": "ACEA 2025; Sofia Globe Jan-Nov 2026; EAFO figures via search; BAEPS; Transport Ministry",
  "estimated": [
   "bev",
   "phev",
   "cars"
  ]
 },
 "HR": {
  "bev": {
   "2021": 3200,
   "2022": 4700,
   "2023": 6700,
   "2024": 9000,
   "2025": 12605
  },
  "phev": {
   "2021": 3000,
   "2022": 4600,
   "2023": 7000,
   "2024": 10000,
   "2025": 13562
  },
  "cars": 2058313,
  "reg": 69841,
  "bevShare25": 1.8,
  "phevShare25": 3.6,
  "bevShare26": 4.1,
  "asOf26": "Jan-Oct 2026",
  "chargers": 1422,
  "target2030": null,
  "targetNote": "No 2030 EV fleet number found in the NECP search.",
  "note": "Uptake follows the timing of state subsidy calls, so BEV sales fell in 2025 and jumped in 2026.",
  "source": "ACEA 2025 and Jan-Oct 2026 (SeeNews); EVS Worldwide Croatia report (2025 stock, parc, chargers to Feb 2025)",
  "estimated": [
   "bev",
   "phev",
   "bevShare26"
  ]
 },
 "RS": {
  "bev": {
   "2021": 700,
   "2022": 1100,
   "2023": 1900,
   "2024": 3300,
   "2025": 5000
  },
  "phev": {
   "2021": 600,
   "2022": 900,
   "2023": 1500,
   "2024": 2500,
   "2025": 4000
  },
  "cars": 2400000,
  "reg": 33000,
  "bevShare25": 1.7,
  "phevShare25": 3,
  "bevShare26": 2.7,
  "asOf26": "Jan-Jun 2026",
  "chargers": 250,
  "target2030": null,
  "targetNote": "No 2030 EV fleet number found.",
  "note": "A EUR 5,000 state subsidy for new BEVs supports a market that is still very small.",
  "source": "Balkan Green Energy News; Blokvolt (Eurostat); EastAutoNews (chargers)",
  "estimated": [
   "bev",
   "phev",
   "cars",
   "reg",
   "phevShare25"
  ]
 },
 "BA": {
  "bev": {
   "2021": 150,
   "2022": 250,
   "2023": 380,
   "2024": 520,
   "2025": 704
  },
  "phev": {
   "2021": 100,
   "2022": 180,
   "2023": 300,
   "2024": 500,
   "2025": 800
  },
  "cars": 1050000,
  "reg": 12899,
  "bevShare25": 0.7,
  "phevShare25": 1,
  "bevShare26": null,
  "asOf26": null,
  "chargers": 180,
  "target2030": null,
  "targetNote": "No 2030 EV fleet number found.",
  "note": "Weak incentives, few chargers and a used-car-dominated market keep uptake minimal.",
  "source": "Blokvolt (Eurostat); CE Auto via Best Selling Cars (market size); Automobili.ba (chargers)",
  "estimated": [
   "bev",
   "phev",
   "cars",
   "phevShare25"
  ]
 },
 "ME": {
  "bev": {
   "2021": 150,
   "2022": 250,
   "2023": 420,
   "2024": 601,
   "2025": 782
  },
  "phev": {
   "2021": 80,
   "2022": 130,
   "2023": 220,
   "2024": 350,
   "2025": 520
  },
  "cars": 270000,
  "reg": 7285,
  "bevShare25": 1.8,
  "phevShare25": 1.5,
  "bevShare26": null,
  "asOf26": null,
  "chargers": 94,
  "target2030": 35000,
  "targetNote": "National Energy and Climate Plan (adopted Dec 2025): 35,000 electric vehicles (passenger cars per related guidance).",
  "note": "Small Eco-Fund subsidies; no open call at the time of the source.",
  "source": "Eurostat via Montenegrin press and Blokvolt; MONSTAT; adria.tv",
  "estimated": [
   "bev",
   "phev",
   "cars",
   "phevShare25"
  ]
 },
 "MK": {
  "bev": {
   "2021": 150,
   "2022": 250,
   "2023": 450,
   "2024": 700,
   "2025": 1058
  },
  "phev": {
   "2021": 80,
   "2022": 150,
   "2023": 300,
   "2024": 800,
   "2025": 1200
  },
  "cars": 540000,
  "reg": 9000,
  "bevShare25": 2,
  "phevShare25": 2,
  "bevShare26": null,
  "asOf26": null,
  "chargers": 100,
  "target2030": null,
  "targetNote": "No 2030 EV fleet number found.",
  "note": "Imports are mostly used cars; a national charging strategy is still being prepared.",
  "source": "Ministry of Interior via Automedia (2025 BEV cars); State Statistical Office; Bloomberg Adria (chargers)",
  "estimated": [
   "bev",
   "phev",
   "cars",
   "reg",
   "bevShare25",
   "phevShare25",
   "chargers"
  ]
 },
 "AL": {
  "bev": {
   "2021": 600,
   "2022": 1245,
   "2023": 2891,
   "2024": 5722,
   "2025": 10938
  },
  "phev": {
   "2021": 200,
   "2022": 400,
   "2023": 700,
   "2024": 1200,
   "2025": 2500
  },
  "cars": 847191,
  "reg": 70000,
  "bevShare25": 9,
  "phevShare25": 3,
  "bevShare26": 13,
  "asOf26": "Jan-Mar 2026",
  "chargers": 164,
  "target2030": null,
  "targetNote": "No 2030 EV fleet number found. New registrations include used imports, so shares are not comparable with EU countries.",
  "note": "Tax exemptions, high fuel prices and cheap used imports from China drive a fast BEV rise.",
  "source": "INSTAT; DPSHTRR via SeeNews and local press",
  "estimated": [
   "bev",
   "phev",
   "reg",
   "bevShare25",
   "phevShare25"
  ]
 },
 "XK": {
  "bev": {
   "2021": 150,
   "2022": 300,
   "2023": 550,
   "2024": 965,
   "2025": 1457
  },
  "phev": {
   "2021": 80,
   "2022": 150,
   "2023": 300,
   "2024": 500,
   "2025": 800
  },
  "cars": 420000,
  "reg": null,
  "bevShare25": null,
  "phevShare25": null,
  "bevShare26": null,
  "asOf26": null,
  "chargers": null,
  "target2030": null,
  "targetNote": "Energy Strategy foresees about 15,000 electric cars by 2031 (not a 2030 figure).",
  "note": "Fleet is small and import-driven, mostly used cars.",
  "source": "Blokvolt (Eurostat); Radio Free Europe via Blokvolt",
  "estimated": [
   "bev",
   "phev",
   "cars"
  ]
 },
 "MD": {
  "bev": {
   "2021": 900,
   "2022": 1800,
   "2023": 3600,
   "2024": 7300,
   "2025": 9850
  },
  "phev": {
   "2021": 400,
   "2022": 800,
   "2023": 1600,
   "2024": 3200,
   "2025": 5500
  },
  "cars": 800000,
  "reg": null,
  "bevShare25": null,
  "phevShare25": null,
  "bevShare26": null,
  "asOf26": null,
  "chargers": 312,
  "target2030": null,
  "targetNote": "National E-Mobility Programme 2030 targets at least 15% of the car fleet as plug-in electric and hybrid and at least 600 charging points; no vehicle count.",
  "note": "Tax exemptions and cheap used imports drive fast growth of electric and hybrid cars.",
  "source": "Government e-mobility programme draft/Moldpres; ministry charger breakdown",
  "estimated": [
   "bev",
   "phev",
   "cars"
  ]
 },
 "TR": {
  "bev": {
   "2021": 6267,
   "2022": 14552,
   "2023": 80043,
   "2024": 183776,
   "2025": 370591
  },
  "phev": {
   "2021": 1000,
   "2022": 2000,
   "2023": 4000,
   "2024": 14000,
   "2025": 61000
  },
  "cars": 17373581,
  "reg": 1084496,
  "bevShare25": 17.5,
  "phevShare25": 4.4,
  "bevShare26": 19.9,
  "asOf26": "Jan-Nov 2026",
  "chargers": 49703,
  "target2030": 2295927,
  "targetNote": "EPDK projection (Apr 2026), medium scenario, electric vehicles in 2030 (low 1,318,043; high 2,768,970).",
  "note": "Low special consumption tax on BEVs and local maker Togg drive the market; PHEV sales collapsed in 2026.",
  "source": "TUIK via AA and others; ODMD; EPDK (chargers Oct 2026)",
  "estimated": [
   "phev"
  ]
 }
};

// Scenario model shared by the dashboard. Not an official forecast.
const EV = (function () {
  const MWH = { bev: 2.8, phev: 1.2 };                  // MWh per car per year, incl. charging losses
  const PACE = { slow: .6, trend: .8, fast: .95 };      // battery-electric share of new cars in 2035
  const RETIRE = .03;
  const logit = p => Math.log(p / (1 - p)), inv = x => 1 / (1 + Math.exp(-x));
  // recorded years; gaps between known values are filled geometrically
  function series(o) {
    const out = {}, known = [2021, 2022, 2023, 2024, 2025].filter(y => o && o[y] != null);
    for (let y = 2021; y <= 2025; y++) {
      if (o && o[y] != null) { out[y] = o[y]; continue; }
      const lo = known.filter(k => k < y).pop(), hi = known.find(k => k > y);
      if (lo && hi && o[lo] > 0) out[y] = Math.round(o[lo] * Math.pow(o[hi] / o[lo], (y - lo) / (hi - lo)));
      else if (hi) out[y] = Math.round(o[hi] * Math.pow(.65, hi - y));
      else if (lo) out[y] = Math.round(o[lo] * Math.pow(1.4, y - lo));
      else out[y] = 0;
    }
    return out;
  }
  const cache = {};
  function model(pace) {
    if (cache[pace]) return cache[pace];
    const m = {};
    Object.entries(EV_DATA).forEach(([c, d]) => {
      const b = series(d.bev), p = series(d.phev), rows = {};
      const s0 = Math.min(.97, Math.max(.005, (d.bevShare26 != null ? d.bevShare26 : d.bevShare25 != null ? d.bevShare25 : 1) / 100));
      const end = Math.max(s0, PACE[pace]);
      let bev = b[2025], phev = p[2025];
      for (let y = 2021; y <= 2036; y++) {
        if (y > 2025 && d.reg) {                        // without sales figures the fleet is held flat
          const t = Math.min(1, (y - 2026) / 9);
          const share = y === 2026 ? s0 : inv(logit(s0) + (logit(end) - logit(s0)) * t);
          const ph = Math.max(0, (d.phevShare25 || 0) / 100 * (1 - (y - 2025) / 10));
          bev = bev * (1 - RETIRE) + (d.reg || 0) * share;
          phev = phev * (1 - RETIRE) + (d.reg || 0) * ph;
        }
        const B = y <= 2025 ? b[y] : bev, P = y <= 2025 ? p[y] : phev;
        rows[y] = { bev: Math.round(B), phev: Math.round(P), twh: +((B * MWH.bev + P * MWH.phev) / 1e6).toFixed(3) };
      }
      m[c] = rows;
    });
    return (cache[pace] = m);
  }
  return { model, MWH, PACE };
})();
