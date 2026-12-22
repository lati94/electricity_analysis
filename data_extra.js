// Generated: countries added after the first ten, large solar plants, corrections and national statistics.
// Loaded after data.js; appends to and corrects its arrays.
const DATA_REMOVE = new Set(["uk-gas-killingholme", "uk-gas-thor-teesside"]);
const DATA_FIXES = {
 "uk-gas-sutton-bridge": {
  "investor": "Calon Energy",
  "start": "Operating (returned to service Dec 2023 after mothballing; current status not re-confirmed)",
  "desc": "800 MW CCGT in Lincolnshire near The Wash, dormant from 2020 and reported back in service in December 2023."
 },
 "uk-gas-south-humber": {
  "investor": "EP UK Investments (TotalEnergies / EPH joint venture)"
 },
 "uk-gas-langage": {
  "investor": "EP UK Investments (TotalEnergies / EPH joint venture)"
 },
 "uk-gas-spalding": {
  "investor": "InterGen"
 },
 "uk-gas-coryton": {
  "investor": "InterGen"
 },
 "uk-gas-rocksavage": {
  "investor": "InterGen"
 },
 "uk-gas-marchwood": {
  "investor": "Marchwood Power (SSE / Munich Re)"
 },
 "uk-gas-medway": {
  "investor": "SSE Thermal"
 },
 "uk-gas-rye-house": {
  "investor": "VPI (Vitol)"
 },
 "uk-gas-west-burton-b": {
  "investor": "TotalEnergies (West Burton Energy)"
 },
 "nl-gas-magnum": {
  "investor": "RWE"
 },
 "nl-gas-sloe": {
  "investor": "EP NL (TotalEnergies / EPH joint venture)"
 },
 "nl-gas-rijnmond": {
  "investor": "EP NL (TotalEnergies / EPH joint venture)"
 },
 "be-gas-flemalle": {
  "name": "Flémalle CCGT (BE)",
  "investor": "ENGIE",
  "start": "2026 (operating; inaugurated Sept 2026)"
 },
 "be-gas-zandvliet": {
  "investor": "Zandvliet Power (ENGIE / BASF Antwerpen)"
 },
 "be-gas-t-power": {
  "investor": "T-Power (Tessenderlo Group)"
 },
 "de-gas-franken1": {
  "investor": "Uniper"
 },
 "se-gas-malmo": {
  "start": "Reserve (restored Mar 2025 for Svenska kraftnät, 2025–2030)"
 },
 "fi-coal-meri-pori": {
  "investor": "Fortum",
  "start": "Strategic reserve to 31 Dec 2026; closes 1 Mar 2027",
  "desc": "Finland's last coal-fired condensing plant; returns to the market for Jan–Feb 2027 before permanent closure."
 },
 "de-coal-janschwalde": {
  "powerMw": 1500,
  "power": "1,500 MW",
  "start": "Operating (units B–D, closure by end 2028; unit A in phased decommissioning since end 2025)"
 },
 "de-coal-weisweiler": {
  "powerMw": 1200,
  "power": "1,200 MW",
  "start": "Operating (units G & H; closure 2028–2029)"
 },
 "de-coal-mannheim": {
  "start": "Operating (unit 9, 911 MW; units 6–8 in grid reserve)"
 },
 "de-coal-heilbronn": {
  "start": "Grid reserve (unit 7 since Mar 2026; units 5–6 earlier)",
  "desc": "EnBW hard-coal units no longer in the market but held in the grid reserve; a gas-fired replacement is being built on site."
 },
 "de-coal-altbach": {
  "start": "Operating; coal to be replaced by H2-ready gas plant (approx. 2026–2027)"
 },
 "de-coal-karlsruhe": {
  "powerMw": 1351,
  "power": "1,351 MW",
  "start": "Unit 8 operating; unit 7 in grid reserve since 2024"
 },
 "de-coal-wilhelmshaven": {
  "name": "Wilhelmshaven Onyx Power Station (DE)",
  "investor": "Onyx Power",
  "powerMw": 731,
  "power": "731 MW",
  "start": "2015 (market/reserve status not verified)",
  "desc": "Onyx Power hard-coal unit in the Port of Wilhelmshaven; the neighbouring Uniper coal unit closed in 2021."
 },
 "de-coal-rostock": {
  "investor": "KNG (EnBW / RheinEnergie)",
  "powerMw": 514,
  "power": "514 MW"
 },
 "de-coal-schkopau": {
  "investor": "Saale Energie (EPH)"
 },
 "dk-coal-nordjylland": {
  "start": "Operating (coal exit planned by end 2028)"
 },
 "de-hydro-goldisthal": {
  "investor": "Vattenfall"
 },
 "de-hydro-markersbach": {
  "investor": "Vattenfall"
 },
 "se-hydro-harspranget": {
  "investor": "Vattenfall"
 },
 "uk-ej-hinkley": {
  "reactors": 2,
  "reactorType": "EPR",
  "vendor": "Framatome",
  "nucStatus": "construction",
  "onlineYear": 2030,
  "closureYear": null,
  "closureNote": "New build; no closure",
  "closures": [],
  "horizonYear": 2030,
  "start": "First unit 2030 (EDF schedule; under construction)"
 },
 "uk-ej-sizewell-b": {
  "reactors": 1,
  "reactorType": "PWR",
  "vendor": "Westinghouse",
  "nucStatus": "operating",
  "onlineYear": 1995,
  "closureYear": 2055,
  "closureNote": "Extended to 2055; Heads of Terms on CfD July 2026, contract not yet final",
  "closures": [],
  "start": "1995 (operating; life extension to 2055 agreed July 2026)"
 },
 "uk-ej-sizewell-c": {
  "reactors": 2,
  "reactorType": "EPR",
  "vendor": "Framatome",
  "nucStatus": "construction",
  "onlineYear": 2035,
  "closureYear": null,
  "closureNote": "New build",
  "closures": []
 },
 "uk-ej-heysham": {
  "reactors": 4,
  "reactorType": "AGR",
  "vendor": "NNC (UK)",
  "nucStatus": "operating",
  "onlineYear": 1983,
  "closureYear": 2030,
  "closureNote": "Both stations forecast to March 2030 (Heysham 1 extended July 2026; subject to graphite inspections)",
  "closures": [
   {
    "year": 2030,
    "gw": 2.4
   }
  ],
  "start": "Operating (forecast closure March 2030)"
 },
 "uk-ej-hartlepool": {
  "reactors": 2,
  "reactorType": "AGR",
  "vendor": "NNC (UK)",
  "nucStatus": "operating",
  "onlineYear": 1983,
  "closureYear": 2030,
  "closureNote": "Extended to March 2030 (July 2026)",
  "closures": [
   {
    "year": 2030,
    "gw": 1.21
   }
  ],
  "start": "Operating (from 1983; forecast closure March 2030)"
 },
 "uk-ej-torness": {
  "reactors": 2,
  "reactorType": "AGR",
  "vendor": "NNC (UK)",
  "nucStatus": "operating",
  "onlineYear": 1988,
  "closureYear": 2030,
  "closureNote": "Forecast March 2030",
  "closures": [
   {
    "year": 2030,
    "gw": 1.205
   }
  ],
  "start": "Operating (forecast closure March 2030)"
 },
 "nl-ej-borssele": {
  "reactors": 1,
  "reactorType": "PWR",
  "vendor": "Siemens/KWU",
  "nucStatus": "operating",
  "onlineYear": 1973,
  "closureYear": null,
  "closureNote": "Senate passed law amendment Sep 2026 lifting the 2033 end date; new ANVS licence still required",
  "closures": [],
  "start": "1973 (operating; operation beyond 2033 enabled by law, licence pending)"
 },
 "be-ej-doel": {
  "reactors": 1,
  "reactorType": "PWR",
  "vendor": "ACECOWEN",
  "nucStatus": "operating",
  "onlineYear": 1985,
  "closureYear": 2035,
  "closureNote": "Extended to 2035. State takeover of ENGIE fleet not signed; deadline moved to 30 June 2027",
  "closures": [
   {
    "year": 2035,
    "gw": 1.039
   }
  ]
 },
 "be-ej-tihange": {
  "reactors": 1,
  "reactorType": "PWR",
  "vendor": "ACECOWEN",
  "nucStatus": "operating",
  "onlineYear": 1985,
  "closureYear": 2035,
  "closureNote": "Extended to 2035; state takeover talks run to 30 June 2027",
  "closures": [
   {
    "year": 2035,
    "gw": 1.038
   }
  ]
 },
 "se-ej-forsmark": {
  "reactors": 3,
  "reactorType": "BWR",
  "vendor": "ASEA-Atom",
  "nucStatus": "operating",
  "onlineYear": 1980,
  "closureYear": null,
  "closureNote": "Owner aims for 80 years of operation (2060s)",
  "closures": []
 },
 "se-ej-ringhals": {
  "reactors": 2,
  "reactorType": "PWR",
  "vendor": "Westinghouse",
  "nucStatus": "operating",
  "onlineYear": 1981,
  "closureYear": null,
  "closureNote": "Owner aims for 80 years of operation",
  "closures": []
 },
 "se-ej-oskarshamn": {
  "reactors": 1,
  "reactorType": "BWR",
  "vendor": "ASEA-Atom",
  "nucStatus": "operating",
  "onlineYear": 1985,
  "closureYear": null,
  "closureNote": "Longer operation under study",
  "closures": []
 },
 "fi-ej-olkiluoto": {
  "reactors": 3,
  "reactorType": "BWR (OL1-2) + EPR (OL3)",
  "vendor": "ASEA-Atom / Areva",
  "nucStatus": "operating",
  "onlineYear": 1978,
  "closureYear": null,
  "closureNote": "OL1/OL2 licences to end-2038",
  "closures": []
 },
 "fi-ej-loviisa": {
  "reactors": 2,
  "reactorType": "VVER-440",
  "vendor": "Rosatom",
  "nucStatus": "operating",
  "onlineYear": 1977,
  "closureYear": 2050,
  "closureNote": "Licensed to end-2050",
  "closures": []
 }
};
[OFFSHORE_FARMS, BESS_NUCLEAR_ITEMS, GAS_PLANTS, COAL_PLANTS, HYDRO_PLANTS, HVDC_CORRIDORS].forEach(a => {
  for (let i = a.length - 1; i >= 0; i--) { if (DATA_REMOVE.has(a[i].id)) a.splice(i, 1); else if (DATA_FIXES[a[i].id]) Object.assign(a[i], DATA_FIXES[a[i].id]); }
});
OFFSHORE_FARMS.push(...[
 {
  "id": "es-gran-canaria-este",
  "cluster": "es-canarias",
  "name": "Gran Canaria Este floating (ES)",
  "powerGw": 0.144,
  "power": "0.144 GW",
  "turbineCount": null,
  "turbineBrand": "n/a (not announced; Ocean Winds pipeline project, floating foundation and turbine not selected in searches)",
  "coords": [
   [
    28.05,
    -15.28
   ],
   [
    28.05,
    -15.2
   ],
   [
    27.95,
    -15.2
   ],
   [
    27.95,
    -15.28
   ]
  ],
  "cableTarget": [
   28,
   -15.42
  ],
  "cableLabel": "Telde coast, Gran Canaria (REE, ES; approximate)",
  "investor": "Ocean Winds (EDPR/ENGIE)",
  "start": "2030s (planned; depends on Spain's first offshore auction, expected to open end-2026)",
  "horizonYear": 2036,
  "desc": "Floating wind site off eastern Gran Canaria listed in the Canary Islands pipeline. Spain's first offshore wind auction design was still in consultation in 2026; site polygon and size are approximate.",
  "country": "ES"
 },
 {
  "id": "es-granadilla-offshore",
  "cluster": "es-canarias",
  "name": "Granadilla Offshore (ES)",
  "powerGw": 0.24,
  "power": "0.24 GW",
  "turbineCount": null,
  "turbineBrand": "n/a (not announced)",
  "coords": [
   [
    28,
    -16.4
   ],
   [
    28,
    -16.32
   ],
   [
    27.93,
    -16.32
   ],
   [
    27.93,
    -16.4
   ]
  ],
  "cableTarget": [
   28.08,
   -16.5
  ],
  "cableLabel": "Granadilla, Tenerife (REE, ES; approximate)",
  "investor": "Naturgy / Cobra (reported)",
  "start": "2030s (planned; awaiting auction)",
  "horizonYear": 2036,
  "desc": "240 MW floating wind project off south-east Tenerife in the Canary Islands pipeline. Location, partners and timing are approximate; no turbine supplier announced.",
  "country": "ES"
 },
 {
  "id": "it-beleolico",
  "cluster": "it-puglia",
  "name": "Beleolico (IT)",
  "powerGw": 0.03,
  "power": "0.03 GW",
  "turbineCount": 10,
  "turbineBrand": "MingYang MySE 3.0-135 (switched from Senvion)",
  "coords": [
   [
    40.468,
    17.185
   ],
   [
    40.468,
    17.205
   ],
   [
    40.455,
    17.205
   ],
   [
    40.455,
    17.185
   ]
  ],
  "cableTarget": [
   40.48,
   17.23
  ],
  "cableLabel": "Taranto (Terna, IT; approximate)",
  "investor": "Renexia (Toto Holding) / Belenergia",
  "start": "2022 (operating)",
  "horizonYear": 2025,
  "desc": "Italy's only operating offshore wind farm, 30 MW off Taranto harbour, with 10 MingYang turbines; the site outline is approximate.",
  "country": "IT"
 },
 {
  "id": "it-med-wind",
  "cluster": "it-sicilia",
  "name": "Med Wind (IT)",
  "powerGw": 2.8,
  "power": "2.8 GW",
  "turbineCount": 148,
  "turbineBrand": "MingYang (planned ~18.8 MW units; 190 smaller units in earlier design)",
  "coords": [
   [
    37.8,
    11.5
   ],
   [
    37.8,
    11.85
   ],
   [
    37.55,
    11.85
   ],
   [
    37.55,
    11.5
   ]
  ],
  "cableTarget": [
   37.8,
   12.43
  ],
  "cableLabel": "Marsala / Trapani area (Terna, IT; approximate)",
  "investor": "Renexia",
  "start": "2031+ (planned; awaiting Italian floating auction, approximate)",
  "horizonYear": 2036,
  "desc": "Very large floating project off western Sicily. Turbine count and site are 2024-era plans and the location is approximate; Italy's floating auctions were still pending.",
  "country": "IT"
 },
 {
  "id": "it-ichnusa",
  "cluster": "it-sardegna",
  "name": "Ichnusa Wind Power (IT)",
  "powerGw": 0.5,
  "power": "0.5 GW",
  "turbineCount": null,
  "turbineBrand": "n/a (not announced; Saipem STAR 1 floating foundation chosen)",
  "coords": [
   [
    39.1,
    8
   ],
   [
    39.1,
    8.25
   ],
   [
    38.9,
    8.25
   ],
   [
    38.9,
    8
   ]
  ],
  "cableTarget": [
   39.19,
   8.38
  ],
  "cableLabel": "Portoscuso (Terna, IT; approximate)",
  "investor": "Copenhagen Infrastructure Partners / Divento (Saipem foundations)",
  "start": "2032 (planned; approximate)",
  "horizonYear": 2034,
  "desc": "Floating project off south-west Sardinia; survey permission granted by the Coast Guard, awaiting auction rules. Size and site approximate.",
  "country": "IT"
 },
 {
  "id": "it-7seas-med",
  "cluster": "it-sicilia",
  "name": "7 Seas Med (IT)",
  "powerGw": 0.25,
  "power": "0.25 GW",
  "turbineCount": null,
  "turbineBrand": "n/a (not announced)",
  "coords": [
   [
    37.7,
    12
   ],
   [
    37.7,
    12.2
   ],
   [
    37.55,
    12.2
   ],
   [
    37.55,
    12
   ]
  ],
  "cableTarget": [
   37.8,
   12.43
  ],
  "cableLabel": "Marsala (Terna, IT; approximate)",
  "investor": "Divento (CIP / GreenIT)",
  "start": "2032 (planned; approximate)",
  "horizonYear": 2034,
  "desc": "250 MW floating project off Sicily; environmental assessment was published and a 250 MW floating farm was recently unblocked. Power, site and timing approximate.",
  "country": "IT"
 },
 {
  "id": "fr-saint-nazaire",
  "name": "Saint-Nazaire (FR)",
  "country": "FR",
  "cluster": "fr-pays-de-la-loire",
  "powerGw": 0.48,
  "power": "0.48 GW",
  "turbineCount": 80,
  "turbineBrand": "GE Haliade 150-6 MW",
  "coords": [
   [
    47.21,
    -2.64
   ],
   [
    47.21,
    -2.46
   ],
   [
    47.09,
    -2.46
   ],
   [
    47.09,
    -2.64
   ]
  ],
  "cableTarget": [
   47.29,
   -2.51
  ],
  "cableLabel": "Le Croisic landfall (RTE, FR)",
  "investor": "EDF Renouvelables, CPP Investments, Enbridge",
  "start": "2022-2023 (operating)",
  "horizonYear": 2025,
  "desc": "France's first commercial offshore wind farm, 80 GE Haliade 150-6 MW turbines about 12 km off Le Croisic."
 },
 {
  "id": "fr-yeu-noirmoutier",
  "name": "Yeu-Noirmoutier (FR)",
  "country": "FR",
  "cluster": "fr-pays-de-la-loire",
  "powerGw": 0.488,
  "power": "0.488 GW",
  "turbineCount": 61,
  "turbineBrand": "Siemens Gamesa SG 8.0-167 DD",
  "coords": [
   [
    46.94,
    -2.54
   ],
   [
    46.94,
    -2.36
   ],
   [
    46.82,
    -2.36
   ],
   [
    46.82,
    -2.54
   ]
  ],
  "cableTarget": [
   46.8,
   -1.9
  ],
  "cableLabel": "Soullans (RTE, FR)",
  "investor": "Ocean Winds (Engie/EDPR), Banque des Territoires",
  "start": "2026 (operating; official commissioning June 2026)",
  "horizonYear": 2026,
  "desc": "61 SG 8.0-167 turbines about 12 km off Ile d'Yeu; commissioning reported June 2026 per trade press."
 },
 {
  "id": "fr-saint-brieuc",
  "name": "Saint-Brieuc (FR)",
  "country": "FR",
  "cluster": "fr-bretagne",
  "powerGw": 0.496,
  "power": "0.496 GW",
  "turbineCount": 62,
  "turbineBrand": "Siemens Gamesa SG 8.0-167 DD",
  "coords": [
   [
    48.91,
    -2.59
   ],
   [
    48.91,
    -2.41
   ],
   [
    48.79,
    -2.41
   ],
   [
    48.79,
    -2.59
   ]
  ],
  "cableTarget": [
   48.5,
   -2.55
  ],
  "cableLabel": "Planguenoual (RTE, FR)",
  "investor": "Ailes Marines (Iberdrola, Caisse des Depots)",
  "start": "2024-2025 (operating)",
  "horizonYear": 2025,
  "desc": "62 SG 8.0-167 DD turbines in Saint-Brieuc bay, built by Iberdrola's Ailes Marines."
 },
 {
  "id": "fr-fecamp",
  "name": "Fecamp (FR)",
  "country": "FR",
  "cluster": "fr-normandie",
  "powerGw": 0.497,
  "power": "0.497 GW",
  "turbineCount": 71,
  "turbineBrand": "Siemens Gamesa SG 7.0-167 DD",
  "coords": [
   [
    49.96,
    0.11
   ],
   [
    49.96,
    0.29
   ],
   [
    49.84,
    0.29
   ],
   [
    49.84,
    0.11
   ]
  ],
  "cableTarget": [
   49.76,
   0.37
  ],
  "cableLabel": "Fecamp landfall (RTE, FR)",
  "investor": "EDF Renouvelables, Enbridge, wpd",
  "start": "2024 (operating)",
  "horizonYear": 2025,
  "desc": "71 SG 7.0-167 turbines about 13-22 km off Fecamp; fully operational since 2024."
 },
 {
  "id": "fr-courseulles",
  "name": "Courseulles-sur-Mer (FR)",
  "country": "FR",
  "cluster": "fr-normandie",
  "powerGw": 0.448,
  "power": "0.448 GW",
  "turbineCount": 64,
  "turbineBrand": "Siemens Gamesa SG 7.0-167 DD (7 MW x 64; derived from capacity, verify)",
  "coords": [
   [
    49.51,
    -0.64
   ],
   [
    49.51,
    -0.46
   ],
   [
    49.39,
    -0.46
   ],
   [
    49.39,
    -0.64
   ]
  ],
  "cableTarget": [
   49.33,
   -0.46
  ],
  "cableLabel": "Courseulles (RTE, FR)",
  "investor": "EDF Renouvelables, Enbridge, wpd",
  "start": "2025 (operating)",
  "horizonYear": 2025,
  "desc": "448 MW farm off Calvados; turbine model inferred from the 64 x 7 MW layout, not confirmed in a source I opened."
 },
 {
  "id": "fr-dieppe-le-treport",
  "name": "Dieppe-Le Treport (FR)",
  "country": "FR",
  "cluster": "fr-hauts-de-france",
  "powerGw": 0.496,
  "power": "0.496 GW",
  "turbineCount": 62,
  "turbineBrand": "Siemens Gamesa SG 8.0-167 DD",
  "coords": [
   [
    50.26,
    1.11
   ],
   [
    50.26,
    1.29
   ],
   [
    50.14,
    1.29
   ],
   [
    50.14,
    1.11
   ]
  ],
  "cableTarget": [
   49.98,
   1.21
  ],
  "cableLabel": "Penly (RTE, FR)",
  "investor": "Ocean Winds (Engie/EDPR), Banque des Territoires",
  "start": "2026 (all turbines installed; commissioning 2026)",
  "horizonYear": 2026,
  "desc": "62 turbines about 15 km off the Seine-Maritime coast; installation reported complete in 2026."
 },
 {
  "id": "fr-dunkerque",
  "name": "Dunkerque (FR)",
  "country": "FR",
  "cluster": "fr-hauts-de-france",
  "powerGw": 0.6,
  "power": "0.6 GW",
  "turbineCount": 46,
  "turbineBrand": "n/a (12-13 MW class expected; no supplier found in searches)",
  "coords": [
   [
    51.26,
    2.41
   ],
   [
    51.26,
    2.59
   ],
   [
    51.14,
    2.59
   ],
   [
    51.14,
    2.41
   ]
  ],
  "cableTarget": [
   51.03,
   2.37
  ],
  "cableLabel": "Dunkerque (RTE, FR)",
  "investor": "EDF Renouvelables 40%, Enbridge 30%, RWE 30%",
  "start": "2028 (planned; permits granted 2025, construction ~2026)",
  "horizonYear": 2028,
  "desc": "Up to 46 monopile turbines, ~600 MW, tender AO3. Timeline from third-party profiles; verify construction start."
 },
 {
  "id": "fr-centre-manche-1",
  "name": "Centre Manche 1 (FR)",
  "country": "FR",
  "cluster": "fr-normandie",
  "powerGw": 1.0,
  "power": "1.0 GW",
  "turbineCount": null,
  "turbineBrand": "n/a (not announced)",
  "coords": [
   [
    50.16,
    -0.59
   ],
   [
    50.16,
    -0.41
   ],
   [
    50.04,
    -0.41
   ],
   [
    50.04,
    -0.59
   ]
  ],
  "cableTarget": [
   49.3,
   -0.25
  ],
  "cableLabel": "Normandy coast (RTE, FR; landfall approximate)",
  "investor": "EDF Renouvelables, Maple Power",
  "start": "2031 (planned; at risk)",
  "horizonYear": 2031,
  "desc": "1 GW AO4 project. EDF reportedly considered abandoning it unless terms improved (Oct 2025); construction start was set for 2028."
 },
 {
  "id": "fr-centre-manche-2",
  "name": "Centre Manche 2 (FR)",
  "country": "FR",
  "cluster": "fr-normandie",
  "powerGw": 1.5,
  "power": "1.5 GW",
  "turbineCount": null,
  "turbineBrand": "n/a (not announced)",
  "coords": [
   [
    50.06,
    -1.49
   ],
   [
    50.06,
    -1.31
   ],
   [
    49.94,
    -1.31
   ],
   [
    49.94,
    -1.49
   ]
  ],
  "cableTarget": [
   49.65,
   -1.2
  ],
  "cableLabel": "Cotentin/Calvados (RTE, FR; landfall approximate)",
  "investor": "TotalEnergies (RWE reportedly withdrew)",
  "start": "2033 (planned; approximate)",
  "horizonYear": 2033,
  "desc": "1.5 GW AO8 project won by TotalEnergies at about 66 EUR/MWh; consortium change reported."
 },
 {
  "id": "fr-provence-grand-large",
  "name": "Provence Grand Large (FR)",
  "country": "FR",
  "cluster": "fr-mediterranee",
  "powerGw": 0.025,
  "power": "0.025 GW",
  "turbineCount": 3,
  "turbineBrand": "Siemens Gamesa SG 8.4-167 DD (floating, SBM TLP)",
  "coords": [
   [
    43.36,
    4.59
   ],
   [
    43.36,
    4.77
   ],
   [
    43.24,
    4.77
   ],
   [
    43.24,
    4.59
   ]
  ],
  "cableTarget": [
   43.42,
   4.92
  ],
  "cableLabel": "Fos-sur-Mer (RTE, FR)",
  "investor": "EDF Renouvelables",
  "start": "2024 (operating; full commissioning 2024)",
  "horizonYear": 2025,
  "desc": "25 MW floating pilot off Faraman; turbine model from memory, verify."
 },
 {
  "id": "fr-efgl-groix-belle-ile",
  "name": "EFGL Groix & Belle-Ile (FR)",
  "country": "FR",
  "cluster": "fr-bretagne",
  "powerGw": 0.0285,
  "power": "0.0285 GW",
  "turbineCount": 3,
  "turbineBrand": "Vestas V164-9.5 MW",
  "coords": [
   [
    47.54,
    -3.64
   ],
   [
    47.54,
    -3.46
   ],
   [
    47.42,
    -3.46
   ],
   [
    47.42,
    -3.64
   ]
  ],
  "cableTarget": [
   47.72,
   -3.37
  ],
  "cableLabel": "Lorient area (RTE, FR)",
  "investor": "Ocean Winds / Eolfi group (verify)",
  "start": "2026 (commissioned 2026 per French press)",
  "horizonYear": 2026,
  "desc": "28.5 MW floating pilot; trade press says it and EolMed were commissioned in 2026. Model and owner partly from memory."
 },
 {
  "id": "fr-eolmed",
  "name": "EolMed Gruissan (FR)",
  "country": "FR",
  "cluster": "fr-mediterranee",
  "powerGw": 0.03,
  "power": "0.03 GW",
  "turbineCount": 3,
  "turbineBrand": "Vestas V164-10.0 MW on BW Ideol floaters",
  "coords": [
   [
    43.11,
    3.29
   ],
   [
    43.11,
    3.47
   ],
   [
    42.99,
    3.47
   ],
   [
    42.99,
    3.29
   ]
  ],
  "cableTarget": [
   43.02,
   3.04
  ],
  "cableLabel": "Port-la-Nouvelle (RTE, FR)",
  "investor": "Qair (EolMed)",
  "start": "2026 (energised April 2026; commissioned ~May 2026)",
  "horizonYear": 2026,
  "desc": "30 MW floating pilot about 20 km off Gruissan; commissioning date per French press, not independently confirmed."
 },
 {
  "id": "fr-bretagne-sud",
  "name": "Bretagne Sud AO5 (FR)",
  "country": "FR",
  "cluster": "fr-bretagne",
  "powerGw": 0.25,
  "power": "0.25 GW",
  "turbineCount": null,
  "turbineBrand": "n/a (not announced)",
  "coords": [
   [
    47.16,
    -3.69
   ],
   [
    47.16,
    -3.51
   ],
   [
    47.04,
    -3.51
   ],
   [
    47.04,
    -3.69
   ]
  ],
  "cableTarget": [
   47.75,
   -3.37
  ],
  "cableLabel": "Lorient (RTE, FR; approximate)",
  "investor": "Elicio / BayWa r.e. (reported; verify)",
  "start": "2031 (planned; approximate)",
  "horizonYear": 2031,
  "desc": "250 MW floating, tender AO5 awarded at about 86 EUR/MWh; winner identity from one trade-press summary."
 },
 {
  "id": "fr-med-fos-ao6",
  "name": "Mediterranee Grand Large AO6 (FR)",
  "country": "FR",
  "cluster": "fr-mediterranee",
  "powerGw": 0.25,
  "power": "0.25 GW",
  "turbineCount": null,
  "turbineBrand": "n/a (not announced)",
  "coords": [
   [
    43.16,
    4.61
   ],
   [
    43.16,
    4.79
   ],
   [
    43.04,
    4.79
   ],
   [
    43.04,
    4.61
   ]
  ],
  "cableTarget": [
   43.42,
   4.92
  ],
  "cableLabel": "Fos-sur-Mer (RTE, FR)",
  "investor": "EDF Renouvelables, Maple Power",
  "start": "2031 (planned; approximate)",
  "horizonYear": 2031,
  "desc": "250 MW floating site about 25 km off Fos-sur-Mer awarded in AO6 (Dec 2024)."
 },
 {
  "id": "fr-med-occitanie-ao6",
  "name": "Mediterranee Occitanie AO6 (FR)",
  "country": "FR",
  "cluster": "fr-mediterranee",
  "powerGw": 0.25,
  "power": "0.25 GW",
  "turbineCount": null,
  "turbineBrand": "n/a (not announced)",
  "coords": [
   [
    43.06,
    3.41
   ],
   [
    43.06,
    3.59
   ],
   [
    42.94,
    3.59
   ],
   [
    42.94,
    3.41
   ]
  ],
  "cableTarget": [
   43.02,
   3.04
  ],
  "cableLabel": "Port-la-Nouvelle (RTE, FR; approximate)",
  "investor": "Ocean Winds (OW Offshore SL)",
  "start": "2031 (planned; approximate)",
  "horizonYear": 2031,
  "desc": "250 MW floating site off Occitanie awarded in AO6; exact site coordinates approximate."
 },
 {
  "id": "fr-ao10-bretagne-nord-ouest",
  "name": "Bretagne Nord-Ouest AO10 (FR)",
  "country": "FR",
  "cluster": "fr-bretagne",
  "powerGw": 1.2,
  "power": "1.2 GW",
  "turbineCount": null,
  "turbineBrand": "n/a (tender; no winner)",
  "coords": [
   [
    49.06,
    -5.09
   ],
   [
    49.06,
    -4.91
   ],
   [
    48.94,
    -4.91
   ],
   [
    48.94,
    -5.09
   ]
  ],
  "cableTarget": [
   48.4,
   -4.5
  ],
  "cableLabel": "Brest area (RTE, FR; approximate)",
  "investor": "tender AO10 (bids closed Oct 2026)",
  "start": "2036 (planned)",
  "horizonYear": 2036,
  "desc": "1.2 GW floating site in merged AO9/AO10 tender (about 10 GW total); awards expected end 2026/early 2027."
 },
 {
  "id": "fr-ao10-fecamp-grand-large",
  "name": "Fecamp Grand Large AO10 (FR)",
  "country": "FR",
  "cluster": "fr-normandie",
  "powerGw": 1.35,
  "power": "1.35 GW",
  "turbineCount": null,
  "turbineBrand": "n/a (tender; no winner)",
  "coords": [
   [
    50.06,
    0.01
   ],
   [
    50.06,
    0.19
   ],
   [
    49.94,
    0.19
   ],
   [
    49.94,
    0.01
   ]
  ],
  "cableTarget": [
   49.76,
   0.37
  ],
  "cableLabel": "Fecamp (RTE, FR; approximate)",
  "investor": "tender AO10 (bids closed Oct 2026)",
  "start": "2035 (planned)",
  "horizonYear": 2035,
  "desc": "Fixed-bottom site(s) around 1.35 GW in AO10; trade press wording is ambiguous on number of sites."
 },
 {
  "id": "fr-ao10-oleron-1",
  "name": "Oleron 1 AO10 (FR)",
  "country": "FR",
  "cluster": "fr-atlantique",
  "powerGw": 1.2,
  "power": "1.2 GW",
  "turbineCount": null,
  "turbineBrand": "n/a (tender; no winner)",
  "coords": [
   [
    45.96,
    -2.39
   ],
   [
    45.96,
    -2.21
   ],
   [
    45.84,
    -2.21
   ],
   [
    45.84,
    -2.39
   ]
  ],
  "cableTarget": [
   45.95,
   -1.3
  ],
  "cableLabel": "Oleron / Nouvelle-Aquitaine (RTE, FR; approximate)",
  "investor": "tender AO10 (bids closed Oct 2026)",
  "start": "2036 (planned; one source says 2037)",
  "horizonYear": 2036,
  "desc": "1.2 GW floating, AO7 drew no bids and was folded into AO10; commissioning pushed late."
 },
 {
  "id": "pt-windfloat-atlantic",
  "name": "WindFloat Atlantic (PT)",
  "country": "PT",
  "cluster": "pt-norte",
  "powerGw": 0.025,
  "power": "0.025 GW",
  "turbineCount": 3,
  "turbineBrand": "Vestas V164-8.4 MW (semi-submersible floaters)",
  "coords": [
   [
    41.76,
    -9.14
   ],
   [
    41.76,
    -8.96
   ],
   [
    41.64,
    -8.96
   ],
   [
    41.64,
    -9.14
   ]
  ],
  "cableTarget": [
   41.68,
   -8.85
  ],
  "cableLabel": "Viana do Castelo (REN, PT)",
  "investor": "Ocean Winds (EDPR/Engie), Repsol, Principle Power",
  "start": "2020 (operating)",
  "horizonYear": 2025,
  "desc": "25 MW semi-submersible floating pilot about 20 km off Viana do Castelo."
 },
 {
  "id": "pt-viana",
  "name": "Viana do Castelo tender area (PT)",
  "country": "PT",
  "cluster": "pt-viana",
  "powerGw": 0.8,
  "power": "0.8 GW",
  "turbineCount": null,
  "turbineBrand": "n/a (no auction held)",
  "coords": [
   [
    41.76,
    -9.19
   ],
   [
    41.76,
    -9.01
   ],
   [
    41.64,
    -9.01
   ],
   [
    41.64,
    -9.19
   ]
  ],
  "cableTarget": [
   41.68,
   -8.85
  ],
  "cableLabel": "Viana do Castelo (REN, PT)",
  "investor": "not awarded (state tender planned)",
  "start": "2032 (planned; auction not yet held)",
  "horizonYear": 2032,
  "desc": "Designated floating area of about 0.8 GW; Ocean Winds suggested a first ~175 MW round using spare cable capacity."
 },
 {
  "id": "pt-leixoes",
  "name": "Leixoes tender area (PT)",
  "country": "PT",
  "cluster": "pt-leixoes",
  "powerGw": 2.5,
  "power": "2.5 GW",
  "turbineCount": null,
  "turbineBrand": "n/a (no auction held)",
  "coords": [
   [
    41.26,
    -9.19
   ],
   [
    41.26,
    -9.01
   ],
   [
    41.14,
    -9.01
   ],
   [
    41.14,
    -9.19
   ]
  ],
  "cableTarget": [
   41.18,
   -8.7
  ],
  "cableLabel": "Leixoes (REN, PT)",
  "investor": "not awarded (state tender planned)",
  "start": "2036 (planned; speculative)",
  "horizonYear": 2036,
  "desc": "Designated area of about 2.5 GW; area size, not a project size."
 },
 {
  "id": "pt-figueira",
  "name": "Figueira da Foz tender area (PT)",
  "country": "PT",
  "cluster": "pt-figueira",
  "powerGw": 4.6,
  "power": "4.6 GW",
  "turbineCount": null,
  "turbineBrand": "n/a (no auction held)",
  "coords": [
   [
    40.21,
    -9.39
   ],
   [
    40.21,
    -9.21
   ],
   [
    40.09,
    -9.21
   ],
   [
    40.09,
    -9.39
   ]
  ],
  "cableTarget": [
   40.15,
   -8.86
  ],
  "cableLabel": "Figueira da Foz (REN, PT)",
  "investor": "not awarded (state tender planned)",
  "start": "2036 (planned; speculative)",
  "horizonYear": 2036,
  "desc": "Designated area of about 4.6 GW; realistically only a fraction by 2036."
 },
 {
  "id": "pt-sines",
  "name": "Sines tender area (PT)",
  "country": "PT",
  "cluster": "pt-sines",
  "powerGw": 1.5,
  "power": "1.5 GW",
  "turbineCount": null,
  "turbineBrand": "n/a (no auction held)",
  "coords": [
   [
    37.96,
    -9.09
   ],
   [
    37.96,
    -8.91
   ],
   [
    37.84,
    -8.91
   ],
   [
    37.84,
    -9.09
   ]
  ],
  "cableTarget": [
   37.95,
   -8.87
  ],
  "cableLabel": "Sines (REN, PT)",
  "investor": "not awarded (state tender planned)",
  "start": "2036 (planned; speculative)",
  "horizonYear": 2036,
  "desc": "Designated area of about 1.5 GW; auction timing not confirmed."
 },
 {
  "id": "gr-alexandroupolis-pilot",
  "cluster": "gr-thrace",
  "name": "Alexandroupolis offshore pilot (GR)",
  "country": "GR",
  "powerGw": 0.4,
  "power": "0.4 GW",
  "turbineCount": null,
  "turbineBrand": "n/a (not announced; Terna holds survey licence only)",
  "coords": [
   [
    40.55,
    25.75
   ],
   [
    40.55,
    26.05
   ],
   [
    40.4,
    26.05
   ],
   [
    40.4,
    25.75
   ]
  ],
  "cableTarget": [
   40.83,
   25.88
  ],
  "cableLabel": "Alexandroupolis (IPTO, GR)",
  "investor": "Terna Energy (Masdar group)",
  "start": "2034 (planned; very approximate, still at survey stage)",
  "horizonYear": 2036,
  "desc": "Pilot zone off Thrace designated under Greece's 2022 offshore law (2 GW by 2030 target is widely seen as unrealistic). Terna holds a survey licence for roughly 400 MW; polygon is a rough illustration, not the licensed area."
 },
 {
  "id": "gr-aegeanfloat",
  "cluster": "gr-aegean",
  "name": "AegeanFloat floating wind pilot (GR)",
  "country": "GR",
  "powerGw": 0.045,
  "power": "0.045 GW",
  "turbineCount": 3,
  "turbineBrand": "3 x 15 MW class (OEM not announced); SATH concrete floating platforms",
  "coords": [
   [
    38.55,
    25.45
   ],
   [
    38.55,
    25.6
   ],
   [
    38.45,
    25.6
   ],
   [
    38.45,
    25.45
   ]
  ],
  "cableTarget": [
   38.47,
   25.95
  ],
  "cableLabel": "Aegean island grid (IPTO/HEDNO, GR; location approximate)",
  "investor": "Terna Energy (Masdar group)",
  "start": "2030 (planned; approximate)",
  "horizonYear": 2030,
  "desc": "45 MW floating pilot (three 15 MW turbines on SATH concrete platforms) selected for EU Innovation Fund support in Oct 2026. Exact Aegean site was not confirmed in my searches, so coordinates are a placeholder in the central Aegean."
 },
 {
  "id": "ro-bs-perimeter-1",
  "country": "RO",
  "cluster": "ro-black-sea",
  "name": "Black Sea perimeter 1 (RO)",
  "powerGw": 1.9,
  "power": "1.9 GW",
  "turbineCount": null,
  "turbineBrand": "n/a (concession not yet awarded; no turbine chosen)",
  "coords": [
   [
    44.4,
    29.75
   ],
   [
    44.4,
    30.2
   ],
   [
    44.05,
    30.2
   ],
   [
    44.05,
    29.75
   ]
  ],
  "cableTarget": [
   44.06,
   28.6
  ],
  "cableLabel": "Constanta area (Transelectrica, RO)",
  "start": "2035 (planned; concession areas still in consultation)",
  "horizonYear": 2035,
  "investor": "not awarded (state auction under Law 121/2024)",
  "desc": "Largest of three phase-1 perimeters (3.1 GW total). Polygon is schematic: the government list gives no public coordinates and the 1.9/0.6/0.6 GW split between perimeters is not mapped in sources."
 },
 {
  "id": "ro-bs-perimeter-2",
  "country": "RO",
  "cluster": "ro-black-sea",
  "name": "Black Sea perimeter 2 (RO)",
  "powerGw": 0.6,
  "power": "0.6 GW",
  "turbineCount": null,
  "turbineBrand": "n/a (concession not yet awarded; no turbine chosen)",
  "coords": [
   [
    43.95,
    29.1
   ],
   [
    43.95,
    29.45
   ],
   [
    43.7,
    29.45
   ],
   [
    43.7,
    29.1
   ]
  ],
  "cableTarget": [
   44.06,
   28.6
  ],
  "cableLabel": "Constanta area (Transelectrica, RO)",
  "start": "2033 (planned; concession areas still in consultation)",
  "horizonYear": 2033,
  "investor": "not awarded (state auction under Law 121/2024)",
  "desc": "Phase-1 perimeter of about 600 MW; location schematic. First turbines targeted around 2032-2034."
 },
 {
  "id": "ro-bs-perimeter-3",
  "country": "RO",
  "cluster": "ro-black-sea",
  "name": "Black Sea perimeter 3 (RO)",
  "powerGw": 0.6,
  "power": "0.6 GW",
  "turbineCount": null,
  "turbineBrand": "n/a (concession not yet awarded; no turbine chosen)",
  "coords": [
   [
    43.7,
    29.6
   ],
   [
    43.7,
    29.95
   ],
   [
    43.45,
    29.95
   ],
   [
    43.45,
    29.6
   ]
  ],
  "cableTarget": [
   44.06,
   28.6
  ],
  "cableLabel": "Constanta area (Transelectrica, RO)",
  "start": "2034 (planned; concession areas still in consultation)",
  "horizonYear": 2034,
  "investor": "not awarded (state auction under Law 121/2024)",
  "desc": "Phase-1 perimeter of about 600 MW; location schematic."
 },
 {
  "id": "ie-arklow-bank-1",
  "cluster": "ie-east",
  "name": "Arklow Bank phase 1 (IE)",
  "country": "IE",
  "powerGw": 0.025,
  "power": "0.025 GW",
  "turbineCount": 7,
  "turbineBrand": "GE 3.6 MW",
  "coords": [
   [
    52.81,
    -5.965
   ],
   [
    52.81,
    -5.935
   ],
   [
    52.77,
    -5.935
   ],
   [
    52.77,
    -5.965
   ]
  ],
  "cableTarget": [
   52.797,
   -6.15
  ],
  "cableLabel": "Arklow (IE)",
  "investor": "GE / Airtricity (SSE) legacy project",
  "start": "2004 (operating)",
  "horizonYear": 2025,
  "desc": "Ireland's only operating offshore wind farm."
 },
 {
  "id": "ie-oriel",
  "cluster": "ie-east",
  "name": "Oriel (IE)",
  "country": "IE",
  "powerGw": 0.375,
  "power": "0.375 GW",
  "turbineCount": 25,
  "turbineBrand": "n/a (no turbine supplier announced)",
  "coords": [
   [
    53.91,
    -6.13
   ],
   [
    53.91,
    -6.01
   ],
   [
    53.83,
    -6.01
   ],
   [
    53.83,
    -6.13
   ]
  ],
  "cableTarget": [
   53.86,
   -6.36
  ],
  "cableLabel": "Dunany / Louth grid (EirGrid, IE)",
  "investor": "ESB / JERA Nex bp (Parkwind)",
  "start": "2031 (planned; consent pending, approximate)",
  "horizonYear": 2031,
  "desc": "ORESS 1 project off Co Louth. An Coimisiun Pleanala paused the application in Oct 2026 pending further information due 14 Jan 2027."
 },
 {
  "id": "ie-nisa",
  "cluster": "ie-east",
  "name": "North Irish Sea Array (NISA) (IE)",
  "country": "IE",
  "powerGw": 0.5,
  "power": "0.5 GW",
  "turbineCount": null,
  "turbineBrand": "n/a (no turbine supplier announced)",
  "coords": [
   [
    53.7,
    -5.98
   ],
   [
    53.7,
    -5.86
   ],
   [
    53.6,
    -5.86
   ],
   [
    53.6,
    -5.98
   ]
  ],
  "cableTarget": [
   53.4,
   -6.18
  ],
  "cableLabel": "Belcamp, north Dublin (IE)",
  "investor": "Statkraft (and partners)",
  "start": "2032 (planned; approximate)",
  "horizonYear": 2032,
  "desc": "ORESS 1 winner off Dublin/Meath/Louth; planning application filed, no decision found as of Dec 2026. Capacity is the auction figure."
 },
 {
  "id": "ie-dublin-array",
  "cluster": "ie-east",
  "name": "Dublin Array (IE)",
  "country": "IE",
  "powerGw": 0.824,
  "power": "0.824 GW",
  "turbineCount": null,
  "turbineBrand": "n/a (no turbine supplier announced)",
  "coords": [
   [
    53.31,
    -5.97
   ],
   [
    53.31,
    -5.87
   ],
   [
    53.19,
    -5.87
   ],
   [
    53.19,
    -5.97
   ]
  ],
  "cableTarget": [
   53.27,
   -6.19
  ],
  "cableLabel": "Carrickmines, Dublin (IE)",
  "investor": "RWE / Saorgus Energy",
  "start": "2032 (planned; approximate)",
  "horizonYear": 2032,
  "desc": "ORESS 1 project on the Kish and Bray banks; planning decision pending."
 },
 {
  "id": "ie-codling",
  "cluster": "ie-east",
  "name": "Codling Wind Park (IE)",
  "country": "IE",
  "powerGw": 1.3,
  "power": "1.3 GW",
  "turbineCount": null,
  "turbineBrand": "n/a (no turbine supplier announced)",
  "coords": [
   [
    53.14,
    -5.89
   ],
   [
    53.14,
    -5.75
   ],
   [
    53.0,
    -5.75
   ],
   [
    53.0,
    -5.89
   ]
  ],
  "cableTarget": [
   53.34,
   -6.18
  ],
  "cableLabel": "Poolbeg, Dublin (IE)",
  "investor": "EDF power solutions / Fred. Olsen Seawind",
  "start": "2032 (planned; approximate)",
  "horizonYear": 2032,
  "desc": "Largest ORESS 1 project (about 60-75 turbines, COWI foundation design); planning decision pending."
 },
 {
  "id": "ie-arklow-bank-2",
  "cluster": "ie-east",
  "name": "Arklow Bank 2 (IE)",
  "country": "IE",
  "powerGw": 0.8,
  "power": "0.8 GW",
  "turbineCount": null,
  "turbineBrand": "n/a (no turbine supplier announced)",
  "coords": [
   [
    52.9,
    -5.96
   ],
   [
    52.9,
    -5.88
   ],
   [
    52.74,
    -5.88
   ],
   [
    52.74,
    -5.96
   ]
  ],
  "cableTarget": [
   52.8,
   -6.15
  ],
  "cableLabel": "Arklow (IE)",
  "investor": "SSE Renewables",
  "start": "2033 (planned; approximate)",
  "horizonYear": 2033,
  "desc": "Phase 1 project off Co Wicklow without an auction contract; 2026 status could not be confirmed in searches."
 },
 {
  "id": "ie-tonn-nua",
  "cluster": "ie-south",
  "name": "Tonn Nua (IE)",
  "country": "IE",
  "powerGw": 0.9,
  "power": "0.9 GW",
  "turbineCount": null,
  "turbineBrand": "n/a (no turbine supplier announced)",
  "coords": [
   [
    52.02,
    -7.22
   ],
   [
    52.02,
    -6.98
   ],
   [
    51.88,
    -6.98
   ],
   [
    51.88,
    -7.22
   ]
  ],
  "cableTarget": [
   52.1,
   -7.3
  ],
  "cableLabel": "South coast grid, Waterford (IE, approximate)",
  "investor": "ESB / Orsted",
  "start": "2034 (planned; approximate)",
  "horizonYear": 2034,
  "desc": "Won the ORESS Tonn Nua auction off Co Waterford; site outline and landing point are approximate."
 },
 {
  "id": "tr-saros",
  "cluster": "tr-north-aegean",
  "country": "TR",
  "name": "Saros offshore wind area (TR)",
  "power": "1.0 GW",
  "powerGw": 1.0,
  "powerMw": 1000,
  "turbineCount": null,
  "turbineBrand": "n/a",
  "investor": "To be tendered (YEKA)",
  "start": "2033 (planned YEKA area; approximate)",
  "horizonYear": 2033,
  "coords": [
   [
    40.58,
    26.32
   ],
   [
    40.58,
    26.52
   ],
   [
    40.48,
    26.52
   ],
   [
    40.48,
    26.32
   ]
  ],
  "cableTarget": [
   40.65,
   26.65
  ],
  "cableLabel": "Kesan / Gallipoli (TEIAS, TR)",
  "desc": "Candidate YEKA area of about 173 km2 in the Gulf of Saros. Capacity per site, outline, grid point and year are estimates; the first 1 GW tender is due in early 2027 (national target 5 GW by 2035)."
 },
 {
  "id": "tr-bozcaada",
  "cluster": "tr-north-aegean",
  "country": "TR",
  "name": "Bozcaada offshore wind area (TR)",
  "power": "0.7 GW",
  "powerGw": 0.7,
  "powerMw": 700,
  "turbineCount": null,
  "turbineBrand": "n/a",
  "investor": "To be tendered (YEKA)",
  "start": "2035 (planned YEKA area; approximate)",
  "horizonYear": 2035,
  "coords": [
   [
    39.895,
    25.805
   ],
   [
    39.895,
    25.935
   ],
   [
    39.785,
    25.935
   ],
   [
    39.785,
    25.805
   ]
  ],
  "cableTarget": [
   39.8,
   26.33
  ],
  "cableLabel": "Ezine (TEIAS, TR)",
  "desc": "Candidate YEKA area of about 127 km2 off Bozcaada. Capacity per site, outline, grid point and year are estimates; the first 1 GW tender is due in early 2027 (national target 5 GW by 2035)."
 },
 {
  "id": "tr-gokceada",
  "cluster": "tr-north-aegean",
  "country": "TR",
  "name": "Gokceada offshore wind area (TR)",
  "power": "0.4 GW",
  "powerGw": 0.4,
  "powerMw": 400,
  "turbineCount": null,
  "turbineBrand": "n/a",
  "investor": "To be tendered (YEKA)",
  "start": "2036 (planned YEKA area; approximate)",
  "horizonYear": 2036,
  "coords": [
   [
    40.325,
    25.79
   ],
   [
    40.325,
    25.91
   ],
   [
    40.255,
    25.91
   ],
   [
    40.255,
    25.79
   ]
  ],
  "cableTarget": [
   40.2,
   26.35
  ],
  "cableLabel": "Eceabat (TEIAS, TR)",
  "desc": "Candidate YEKA area of about 75 km2 off Gokceada. Capacity per site, outline, grid point and year are estimates; the first 1 GW tender is due in early 2027 (national target 5 GW by 2035)."
 },
 {
  "id": "tr-edremit",
  "cluster": "tr-north-aegean",
  "country": "TR",
  "name": "Edremit offshore wind area (TR)",
  "power": "0.8 GW",
  "powerGw": 0.8,
  "powerMw": 800,
  "turbineCount": null,
  "turbineBrand": "n/a",
  "investor": "To be tendered (YEKA)",
  "start": "2036 (planned YEKA area; approximate)",
  "horizonYear": 2036,
  "coords": [
   [
    39.515,
    26.54
   ],
   [
    39.515,
    26.7
   ],
   [
    39.425,
    26.7
   ],
   [
    39.425,
    26.54
   ]
  ],
  "cableTarget": [
   39.59,
   26.92
  ],
  "cableLabel": "Edremit (TEIAS, TR)",
  "desc": "Candidate YEKA area in the Gulf of Edremit; its size was not found. Capacity per site, outline, grid point and year are estimates; the first 1 GW tender is due in early 2027 (national target 5 GW by 2035)."
 }
]);
BESS_NUCLEAR_ITEMS.push(...[
 {
  "id": "es-bess-palmosilla-tarifa",
  "type": "bess",
  "name": "ST Palmosilla BESS, Tarifa (ES)",
  "power": "200 MW",
  "powerMw": 200,
  "capacity": "800 MWh (885 MWh installed per permit)",
  "investor": "ENGIE (acquired from developer Rolwind)",
  "start": "2028 (planned; prior authorisation May 2026, construction from 2027, phased commissioning 2028)",
  "horizonYear": 2028,
  "coords": [
   36.07,
   -5.68
  ],
  "batteryBrand": null,
  "batteryNote": "Liquid-cooled LFP containers (63 'energy islands') plus synchronous condensers; cell/system supplier and EPC not announced. Searched project name, ENGIE and Rolwind releases, BOE permit; construction starts 2027.",
  "batteryBuilder": null,
  "desc": "Standalone 200 MW / 800 MWh BESS in Tarifa (Cadiz), bought by ENGIE from Rolwind in April 2026 together with the 78 MW Alora project (EUR 240m total, EUR 70m ERDF grant). Largest standalone project with prior authorisation; coordinates approximate.",
  "country": "ES"
 },
 {
  "id": "es-bess-carmonita-frv",
  "type": "bess",
  "name": "Carmonita Ministerio BESS (ES)",
  "power": "320 MW",
  "powerMw": 320,
  "capacity": "1,360 MWh",
  "investor": "FRV (Abdul Latif Jameel)",
  "start": "2027-2028 (planned; approximate)",
  "horizonYear": 2028,
  "coords": [
   39.2,
   -6.4
  ],
  "batteryBrand": null,
  "batteryNote": "Supplier and EPC not announced. Part of FRV's Carmonita cluster of four plants (Ministerio 320 MW/1,360 MWh, Sur 80/400, Norte 91/455, IV 40/200 = 531 MW / 2,415 MWh) in Badajoz.",
  "batteryBuilder": null,
  "desc": "Largest of four hybrid battery plants in FRV's Carmonita cluster (Badajoz, Extremadura), part of its 1.2 GW / 5 GWh Spanish BESS rollout targeting ready-to-build status in 2026-27. Timing approximate; coordinates are the village of Carmonita.",
  "country": "ES"
 },
 {
  "id": "it-bess-brindisi-airengy",
  "type": "bess",
  "name": "Brindisi BESS (Airengy) (IT)",
  "power": "509 MW",
  "powerMw": 509,
  "capacity": "up to 3,000 MWh",
  "investor": "Airengy (Israel-based developer)",
  "start": "2029 (planned; Terna connection approved)",
  "horizonYear": 2029,
  "coords": [
   40.58,
   17.97
  ],
  "batteryBrand": null,
  "batteryNote": "Supplier not announced (searched project name and developer)",
  "batteryBuilder": null,
  "desc": "Large site with a Terna connection approval; a development-stage project, not confirmed built. Location near Brindisi is approximate. Supplier and EPC not found in several searches.",
  "country": "IT"
 },
 {
  "id": "it-bess-enel-calabria-macse",
  "type": "bess",
  "name": "Enel Produzione MACSE South/Calabria (IT)",
  "power": "~425 MW (estimated)",
  "powerMw": 425,
  "capacity": "3,399 MWh",
  "investor": "Enel Produzione",
  "start": "2029 (MACSE round 2 delivery)",
  "horizonYear": 2029,
  "coords": [
   39.3,
   16.3
  ],
  "batteryBrand": null,
  "batteryNote": "Supplier and EPC not announced; Enel won about 7.3 GWh of the 16 GWh second MACSE auction (24 Nov 2026) and about 5 GWh of the first (30 Sep 2025)",
  "batteryBuilder": null,
  "desc": "Largest project in the second MACSE auction (3,399 MWh, South and Calabria zone); MW derived from an assumed 8-hour duration and location is a regional approximation.",
  "country": "IT"
 },
 {
  "id": "it-bess-bw-a2a-macse",
  "type": "bess",
  "name": "BW ESS / A2A MACSE portfolio (IT)",
  "power": "400 MW",
  "powerMw": 400,
  "capacity": "2,608 MWh",
  "investor": "BW ESS and A2A",
  "start": "2028-2029 (planned; multi-site)",
  "horizonYear": 2029,
  "coords": [
   40.63,
   17.94
  ],
  "batteryBrand": null,
  "batteryNote": "No supplier named; BW ESS separately builds Cerignola (97 MW/828 MWh, Apulia) and a 515 MWh Italian site",
  "batteryBuilder": null,
  "desc": "BW ESS / A2A joint venture won four MACSE projects (about 400 MW / 2,608 MWh) at San Filippo (Sicily, near San Filippo del Mela) and Brindisi; coords are the Brindisi part.",
  "country": "IT"
 },
 {
  "id": "fr-bess-cernay",
  "name": "Cernay-les-Reims (FR)",
  "country": "FR",
  "type": "bess",
  "power": "240 MW",
  "powerMw": 240,
  "capacity": "480 MWh",
  "investor": "TagEnergy and Banque des Territoires",
  "start": "2026 (operating; commercial operation from about May 2026, inaugurated 1 Oct 2026)",
  "horizonYear": 2026,
  "coords": [
   49.24,
   4.12
  ],
  "batteryBrand": "Tesla",
  "batteryNote": "Tesla Megapack units (about 140 containers); Tesla is also EPC and route-to-market provider",
  "batteryBuilder": "Tesla (EPC)",
  "desc": "France's largest operating battery, owned by TagEnergy with Banque des Territoires; Tesla supplied the Megapacks and acted as EPC contractor. Commercial operation from about May 2026, inaugurated 1 Oct 2026."
 },
 {
  "id": "fr-bess-vernou",
  "name": "Vernou-la-Celle-sur-Seine (FR)",
  "country": "FR",
  "type": "bess",
  "power": "248 MW",
  "powerMw": 248,
  "capacity": "496 MWh",
  "investor": "Neoen",
  "start": "2028 (under preparation; construction start planned summer 2026)",
  "horizonYear": 2028,
  "coords": [
   48.38,
   2.84
  ],
  "batteryBrand": "Nidec ASI",
  "batteryNote": "Nidec ASI supplies and builds the system (battery modules assembled near Saint-Etienne); first BESS on RTE's 400 kV grid",
  "batteryBuilder": "Nidec ASI",
  "desc": "First BESS on RTE's 400 kV grid; one regional report cites 200 MW at the connection point (248 MW DC)."
 },
 {
  "id": "pt-bess-bigbatt-carregado",
  "name": "EDP BigBATT Carregado (PT)",
  "country": "PT",
  "type": "bess",
  "power": "150-180 MW (sources differ)",
  "powerMw": 150,
  "capacity": "360 MWh",
  "investor": "EDP",
  "start": "2027 (planned; EU Innovation Fund project, date not confirmed)",
  "horizonYear": 2027,
  "coords": [
   39.01,
   -8.99
  ],
  "batteryBrand": null,
  "batteryNote": "EU Innovation Fund fiche lists 150 MW / 360 MWh next to Ribatejo CCGT; supplier and EPC not announced (three searches)",
  "batteryBuilder": null,
  "desc": "Standalone battery beside the Ribatejo CCGT at Carregado, Portugal's largest planned BESS; first-pass figure of 180 MW conflicts with the Innovation Fund fiche (150 MW). Below 200 MW threshold."
 },
 {
  "id": "gr-bess-thessaly-larissa",
  "type": "bess",
  "country": "GR",
  "name": "Metlen-Karatzis Larissa BESS (GR)",
  "power": "330 MW",
  "powerMw": 330,
  "capacity": "790 MWh",
  "investor": "Metlen Energy & Metals (49%) / Karatzis Group (51%)",
  "start": "2026 (operating; inaugurated Oct 2026)",
  "horizonYear": 2026,
  "coords": [
   39.62,
   22.42
  ],
  "batteryBrand": "Jinko ESS",
  "batteryNote": "Jinko ESS SunTera G2 liquid-cooled system (ESS News); Jinko quoted 395 MW / 790 MWh but grid agreement with IPTO caps export at 330 MW",
  "batteryBuilder": "Metlen Energy & Metals (construction, O&M); build time about 6 months",
  "desc": "Greece's largest standalone BESS, inaugurated Oct 2026 near Larissa; JV 49% Metlen / 51% Karatzis, investment about EUR 170M. Tesla Megapack is NOT involved (no source)."
 },
 {
  "id": "bg-bess-maritsa-east-3",
  "type": "bess",
  "country": "BG",
  "name": "ContourGlobal Maritsa BESS (BG)",
  "power": "202 MW",
  "powerMw": 202,
  "capacity": "500 MWh",
  "investor": "ContourGlobal (KKR)",
  "start": "Jan 2026 (operating)",
  "horizonYear": 2026,
  "coords": [
   42.28,
   25.95
  ],
  "batteryBrand": "BYD",
  "batteryNote": "110 BYD battery skids and 28 integrated PCS/transformer units (single trade-press source); NextGeneration EU/RRP funded (~EUR 30M)",
  "batteryBuilder": null,
  "desc": "Standalone 202 MW / 500 MWh BESS inside the fence of the Maritsa East 3 coal plant, reusing the grid connection of a retired unit; FID to COD under 9 months. A second 202 MW phase is in development."
 },
 {
  "id": "bg-bess-nova-zagora",
  "type": "bess",
  "country": "BG",
  "name": "Enery Nova Zagora BESS (BG)",
  "power": "150 MW",
  "powerMw": 150,
  "capacity": "600 MWh",
  "investor": "Enery (Austria)",
  "start": "2026 (operating; commissioned May-Jun 2026)",
  "horizonYear": 2026,
  "coords": [
   42.49,
   25.99
  ],
  "batteryBrand": "Sungrow",
  "batteryNote": "Sungrow PowerTitan 2.0 liquid-cooled, 4h; financed via RESTORE programme; Enery/Sungrow/Sunotec target up to 800 MWh-1 GWh in the Nova Zagora region",
  "batteryBuilder": "Sunotec (EPC, with Sungrow)",
  "desc": "Enery's 150 MW / 601.8 MWh standalone BESS at Nova Zagora (commissioned May-Jun 2026), billed as largest BESS in Central/Eastern Europe at the time."
 },
 {
  "id": "bg-bess-burgas",
  "type": "bess",
  "country": "BG",
  "name": "Solarpro Burgas BESS (BG)",
  "power": "150 MW",
  "powerMw": 150,
  "capacity": "602 MWh",
  "investor": "Not disclosed (Solarpro was EPC; owner unnamed in energy-storage.news, ESS News calls Solarpro the developer)",
  "start": "2026 (operating; commissioned Jun 2026)",
  "horizonYear": 2026,
  "coords": [
   42.5,
   27.47
  ],
  "batteryBrand": "CATL",
  "batteryNote": "CATL TENER 6 MWh zero-degradation containers; Sineng Electric PCS; capacity quoted 600-602 MWh",
  "batteryBuilder": "Solarpro Technology (EPC and integration)",
  "desc": "150 MW / ~602 MWh BESS near Burgas commissioned mid-2026 (May 27 to Jun 2026 reports); owner not confirmed in sources."
 },
 {
  "id": "bg-bess-tenevo",
  "type": "bess",
  "country": "BG",
  "name": "Tenevo hybrid park BESS (BG)",
  "power": "311 MW",
  "powerMw": 311,
  "capacity": "773 MWh",
  "investor": "Renalfa IPP / Eurowind Energy (50:50)",
  "start": "Sep 2026 (operating; inaugurated 30 Sep 2026)",
  "horizonYear": 2026,
  "coords": [
   42.15,
   26.6
  ],
  "batteryBrand": "Hithium",
  "batteryNote": "Hithium LFP and Kehua PCS reported in first pass; the Oct 2026 inauguration reports do not name the battery vendor (Renalfa used Hithium/Kehua at its 2024 Razlog BESS). Two co-located systems totalling 311 MW / 773 MWh; Siemens Energy substation",
  "batteryBuilder": "Solarpro Holding (EPC and project manager)",
  "desc": "Co-located with the 242 MWp Tenevo PV plant (JA Solar modules). Inaugurated 30 Sep 2026; EBRD financed a 246 MW / 512.5 MWh part; final block due Nov 2026."
 },
 {
  "id": "bg-bess-sunterra-plovdiv",
  "type": "bess",
  "country": "BG",
  "name": "Sunterra Galabovo / Kaloyanovo / Karlovo BESS (BG)",
  "power": "397 MW",
  "powerMw": 397,
  "capacity": "1,300 MWh",
  "investor": "Sunterra RE",
  "start": "2026 (operating, phase 2; aggregate of three sites)",
  "horizonYear": 2026,
  "coords": [
   42.15,
   25.88
  ],
  "batteryBrand": "Sungrow",
  "batteryNote": "Sungrow PowerTitan 2.0 LFP, >1 GWh supply deal (Aug 2025) for Sunterra's 3 largest PV parks (Kaloyanovo 150 MW/506 MWh, Galabovo, Karlovo); aggregate 397 MW / ~1.3 GWh per Sunterra",
  "batteryBuilder": null,
  "desc": "Aggregate of batteries at three Sunterra RE solar parks near Plovdiv/Stara Zagora; EPC not named (Sunotec is a Sungrow partner but no source links it)."
 },
 {
  "id": "hu-bess-solservices-mezotur",
  "country": "HU",
  "name": "SolServices / Huawei BESS Mezotur-Mezoberény (HU)",
  "type": "bess",
  "power": "150 MW",
  "powerMw": 150,
  "capacity": "300 MWh",
  "investor": "SolServices Kft.",
  "start": "2026-2027 (first units operating; full operation expected Q1 2027)",
  "horizonYear": 2027,
  "coords": [
   47.0,
   20.63
  ],
  "desc": "150 MW / 300 MWh merchant (unsubsidised) battery portfolio with sites at Mezotur and Mezobereny, built with Huawei. A civil/electrical EPC was not named in three searches (a Greencells turnkey job for SolServices at Mezotur was seen but is not confirmed to be the BESS).",
  "batteryBrand": "Huawei",
  "batteryNote": "Huawei Technologies Hungary is the technology partner (agreement signed 30 Sep 2026); first units already running at Mezotur and Mezobereny; full operation expected Q1 2027; ~EUR 50m, no subsidy",
  "batteryBuilder": null
 },
 {
  "id": "hu-bess-renalfa-szihalom",
  "country": "HU",
  "name": "Renalfa Szihalom BESS (HU)",
  "type": "bess",
  "power": "250 MW",
  "powerMw": 250,
  "capacity": "1,000 MWh",
  "investor": "Renalfa IPP (EBRD EUR 70m within EUR 210m package)",
  "start": "2026-2027 (under construction)",
  "horizonYear": 2027,
  "coords": [
   47.75,
   20.6
  ],
  "desc": "250 MW / 1,000 MWh battery co-located with the 450 MWp Szihalom (Heves county) solar plant, financed by EBRD. Hithium is the reported supplier (single, unverified report; Hithium did supply Renalfa's earlier Bulgarian BESS). Same site as hu-solar-heves-solarpro-longi.",
  "batteryBrand": "Hithium (single-source report, unverified)",
  "batteryNote": "One trade report names Hithium; no EPC/supplier statement from Renalfa found in 3 searches",
  "batteryBuilder": "Solarpro (Renalfa Solarpro group; EPC of the 450 MWp PV, BESS EPC assumed same group but not confirmed)"
 },
 {
  "id": "hu-bess-greenvolt-buj",
  "country": "HU",
  "name": "Greenvolt Buj BESS (HU)",
  "type": "bess",
  "power": "100 MW",
  "powerMw": 99.8,
  "capacity": "288.5 MWh",
  "investor": "Greenvolt Power (Greenvolt Group)",
  "start": "2026 (operating, inaugurated June 2026)",
  "horizonYear": 2026,
  "coords": [
   48.01,
   21.73
  ],
  "desc": "Two 49.9 MW / 144.3 MWh units; largest operating battery in Hungary, partly funded by the EU recovery fund and UniCredit project finance.",
  "batteryBrand": "BYD",
  "batteryNote": "BYD LFP battery systems (two independent sub-projects, 49.9 MW/144.3 MWh each approx.); partly funded by RRF grant; design and construction by Forest-Vill Zrt.",
  "batteryBuilder": "Forest-Vill Zrt. (design and construction)"
 },
 {
  "id": "ro-bess-borzesti",
  "country": "RO",
  "name": "Borzesti Energy Storage (RO)",
  "type": "bess",
  "power": "~230 MW (est.)",
  "powerMw": 230,
  "capacity": "918 MWh",
  "investor": "RNV Infrastructure (Renovatio) and Greenvolt Power (JV SPV)",
  "start": "2027 (under construction; ~12 month build announced 2026)",
  "horizonYear": 2027,
  "coords": [
   46.22,
   26.72
  ],
  "desc": "918 MWh system near Borzesti (Bacau county), the first Romanian BESS of this scale; power rating 230 MW is first-pass figure and is not stated in the sources found (918 MWh is the confirmed number).",
  "batteryBrand": "CATL",
  "batteryNote": "CATL supplies the battery technology (energy-storage.news); Renovatio Solar is EPC; ~12 month build announced 2026",
  "batteryBuilder": "Renovatio Solar (EPC)"
 },
 {
  "id": "ro-bess-ogrezeni",
  "country": "RO",
  "name": "Ogrezeni hybrid BESS (Enery) (RO)",
  "type": "bess",
  "power": "~250 MW (est.)",
  "powerMw": 250,
  "capacity": ">1,000 MWh",
  "investor": "Enery (Austria)",
  "start": "2027 (under construction since Jan 2026; energisation summer/end 2027; EUR 460m financing Mar 2026)",
  "horizonYear": 2027,
  "coords": [
   44.42,
   25.77
  ],
  "desc": "Co-located with the 761 MWp (534 MW AC) Ogrezeni solar plant in Giurgiu county; BESS >1 GWh. The 250 MW power figure is a first-pass estimate (not confirmed in sources).",
  "batteryBrand": null,
  "batteryNote": "Battery vendor not published. EPC ENEVO Group; ENEVO signed a 1 GWh Sungrow PowerTitan 2.0 framework in Mar 2026 but no source ties it to Ogrezeni",
  "batteryBuilder": "ENEVO Group (EPC)"
 },
 {
  "id": "ro-bess-gura-ialomitei",
  "country": "RO",
  "name": "Gura Ialomitei BESS (Aukera) (RO)",
  "type": "bess",
  "power": "250 MW",
  "powerMw": 250,
  "capacity": "500 MWh",
  "investor": "Aukera Energy",
  "start": "2026-2027 (phase 1 150 MW/300 MWh online June 2026; phase 2 100 MW/200 MWh due end 2026 or 2027, IFC EUR 48.5m; Kommunalkredit EUR 60m on phase 1; PNRR-funded)",
  "horizonYear": 2026,
  "coords": [
   44.7,
   27.77
  ],
  "desc": "250 MW / 500 MWh in Ialomita county, one of Romania's largest. Cell/system supplier not named in any of the three searches (Aukera, Electrogrup, trade press).",
  "batteryBrand": "n/a (not announced after 3 searches)",
  "batteryNote": "Battery maker not named in sources found",
  "batteryBuilder": "Electrogrup (E-INFRA group, EPC; phase 1 built in 7 months)"
 },
 {
  "id": "ro-bess-floresti",
  "country": "RO",
  "name": "Floresti BESS (Nova Power & Gas / E-INFRA) (RO)",
  "type": "bess",
  "power": "200 MW",
  "powerMw": 200,
  "capacity": "400 MWh",
  "investor": "Nova Power & Gas (E-INFRA group)",
  "start": "2025 (operating Dec 2025; phase 2 +100 MW/200 MWh planned end 2026)",
  "horizonYear": 2025,
  "coords": [
   46.74,
   23.49
  ],
  "desc": "200 MW / 400 MWh, Romania's largest operating BESS at end 2025 (inaugurated Dec 2025), Cluj county; phase 2 +100 MW/200 MWh planned. Battery maker not named in sources after multiple searches.",
  "batteryBrand": "n/a (not announced after 3 searches)",
  "batteryNote": "~45 containers of ~4.5 MWh, 110 kV substation; vendor not published; Banca Transilvania >EUR 75m loan",
  "batteryBuilder": "Electrogrup (E-INFRA group, EPC)"
 },
 {
  "id": "ro-bess-alcemi-medgidia",
  "country": "RO",
  "name": "Alcemi Medgidia BESS (RO)",
  "type": "bess",
  "power": "300 MW",
  "powerMw": 300,
  "capacity": "1,200 MWh",
  "investor": "Alcemi (UK; 80%, local partners Andrei and Emil Pop)",
  "start": "2028+ (early development; acquired H2 2026; no COD announced)",
  "horizonYear": 2028,
  "coords": [
   44.25,
   28.27
  ],
  "desc": "Majority stake bought by Alcemi in 2026; 4-hour project in Constanta county.",
  "batteryBrand": "n/a (not announced after 3 searches)",
  "batteryNote": "No supplier or EPC announced",
  "batteryBuilder": "n/a"
 },
 {
  "id": "ro-bess-alcemi-sura-mare",
  "country": "RO",
  "name": "Alcemi Sura Mare BESS (RO)",
  "type": "bess",
  "power": "275 MW",
  "powerMw": 275,
  "capacity": "1,100 MWh",
  "investor": "Alcemi (UK; 80%, local partners Andrei and Emil Pop)",
  "start": "2028+ (early development; acquired H2 2026; no COD announced)",
  "horizonYear": 2028,
  "coords": [
   45.96,
   24.03
  ],
  "desc": "Second 4-hour project acquired by Alcemi in 2026, Sibiu county.",
  "batteryBrand": "n/a (not announced after 3 searches)",
  "batteryNote": "No supplier or EPC announced",
  "batteryBuilder": "n/a"
 },
 {
  "id": "ro-bess-yess-calafat",
  "country": "RO",
  "name": "YESS Power Calafat BESS (RO)",
  "type": "bess",
  "power": "140 MW",
  "powerMw": 140,
  "capacity": "280 MWh",
  "investor": "ASLAN Energy SRL (developer)",
  "start": "2027 (contract signed Dec 2026; operation targeted June 2027)",
  "horizonYear": 2027,
  "coords": [
   43.99,
   22.93
  ],
  "desc": "140 MW / 280 MWh standalone BESS near Calafat, Dolj county.",
  "batteryBrand": "Cubenergy",
  "batteryNote": "Cubenergy (technology partner) supplies batteries; YESS Power (Topkapi Endustri, Turkey) does engineering, integration, commissioning and O&M",
  "batteryBuilder": "YESS Power (EPC/integrator; contract announced 17 Dec 2026)"
 },
 {
  "id": "cz-bess-tusimice",
  "country": "CZ",
  "name": "BESS Tusimice (Second Foundation / Czech Energy Parks) (CZ)",
  "type": "bess",
  "power": "200 MW",
  "powerMw": 200,
  "capacity": "400 MWh",
  "investor": "Second Foundation, Ungelt Group, Czech Energy Parks",
  "start": "2026-2027 (built; awaiting grid connection Dec 2026; site target 400 MW/800 MWh)",
  "horizonYear": 2027,
  "coords": [
   50.38,
   13.33
  ],
  "desc": "200 MW / 400 MWh next to the Tusimice coal plant (Second Foundation; part of 307 MW programme with Stonava). Some reports say co-owned with Ungelt and Czech Energy Parks; Cube Concepts reportedly bought a 100 MW share. Awaiting grid connection Dec 2026.",
  "batteryBrand": "GAZ Energy",
  "batteryNote": "GAZ Energy (Bochemie group, Czech maker) system with in-house EMS/BMS by Second Foundation; LFP; cell maker not named; direct 400 kV CEPS connection",
  "batteryBuilder": "Second Foundation / Nano Energies (integration); EPC not named"
 },
 {
  "id": "cz-bess-stonava",
  "country": "CZ",
  "name": "BESS Stonava (CZ)",
  "type": "bess",
  "power": "100 MW",
  "powerMw": 100,
  "capacity": "200 MWh",
  "investor": "Second Foundation with Ungelt Group, Decci and Podolupark",
  "start": "2026 (operating, opened 2 Dec 2026)",
  "horizonYear": 2026,
  "coords": [
   49.79,
   18.57
  ],
  "desc": "100 MW / 200 MWh at a former coal mine in Karvina region; Second Foundation's own share is reported as 87 MW / 180 MWh of the site.",
  "batteryBrand": "GAZ Energy",
  "batteryNote": "GAZ Energy (Bochemie group) LFP system; cell maker not named; Rayo Engineering electrical/integration; opened 2 Dec 2026, CZK 1.2bn",
  "batteryBuilder": "Rayo Engineering (electrical/integration); IMOS Brno (civil)"
 },
 {
  "id": "cz-bess-cez-kadan",
  "country": "CZ",
  "name": "CEZ Kadan-Chomutov BESS (CZ)",
  "type": "bess",
  "power": "270 MW",
  "powerMw": 270,
  "capacity": "970 MWh",
  "investor": "CEZ Group",
  "start": "~2029 (EIA phase; commissioning expected before 2030)",
  "horizonYear": 2029,
  "coords": [
   50.42,
   13.35
  ],
  "desc": "Three storage units totalling up to 270 MW (other reports say 240 MW) / 970 MWh between Kadan and Chomutov, linked to a ~300 MWp solar park. Integrator/EPC not awarded or published; CEZ tenders in 2026 named other sites (Detmarovice, Prunerov, Pocerady).",
  "batteryBrand": "CATL (LFP cells, reported by one older source; unconfirmed)",
  "batteryNote": "No supplier or EPC named",
  "batteryBuilder": null
 },
 {
  "id": "sk-bess-cierny-vah",
  "country": "SK",
  "name": "Cierny Vah hybrid BESS (SE) (SK)",
  "type": "bess",
  "power": "120 MW",
  "powerMw": 120,
  "capacity": "480 MWh",
  "investor": "Slovenske elektrarne",
  "start": "2028 (EPC tender on TED 764086-2026, bids due 27 Nov 2026; not awarded)",
  "horizonYear": 2028,
  "coords": [
   49.01,
   19.91
  ],
  "desc": "Slovenske elektrarne battery of up to 120 MW / 480 MWh at the Cierny Vah pumped-storage plant (EU funding), with a 160 MVA transformer tendered; a TED notice mentions possible 150 MW / 600 MWh expansion. No winner known.",
  "batteryBrand": "n/a (tender open; not awarded)",
  "batteryNote": "EPC tender with bids due 27 Nov 2026",
  "batteryBuilder": "n/a"
 },
 {
  "id": "sk-bess-novaky",
  "country": "SK",
  "name": "Novaky BESS (SE) (SK)",
  "type": "bess",
  "power": "36 MW",
  "powerMw": 36,
  "capacity": "72 MWh",
  "investor": "Slovenske elektrarne",
  "start": "2026 (operating, July 2026)",
  "horizonYear": 2026,
  "coords": [
   48.72,
   18.53
  ],
  "desc": "36 MW / 72 MWh at the former Novaky coal plant, operating since July 2026 (frequency containment reserve); likely the 24 MW + 12 MW subsidy-funded batteries. Supplier not published after multiple searches.",
  "batteryBrand": "n/a (not announced after 3 searches)",
  "batteryNote": "Supplier not named",
  "batteryBuilder": "n/a"
 },
 {
  "id": "rs-bess-eps-hyundai",
  "country": "RS",
  "name": "EPS solar-park batteries (Hyundai/UGTR) (RS)",
  "power": "200 MW",
  "powerMw": 200,
  "investor": "EPS (built by Hyundai Engineering - UGT Renewables)",
  "start": "2028 (contract deadline June 2028; pre-construction)",
  "horizonYear": 2028,
  "coords": [
   44.05,
   22.4
  ],
  "desc": "Storage co-located with the 1 GW state solar programme; one aggregated entry, marker at the largest site (Negotin/Zajecar).",
  "type": "bess",
  "capacity": "400 MWh",
  "batteryBrand": null,
  "batteryNote": "Battery maker not announced; 2-hour systems spread over the six solar sites",
  "batteryBuilder": "Hyundai Engineering / UGT Renewables"
 },
 {
  "id": "rs-bess-kraljevo",
  "country": "RS",
  "name": "Kraljevo BESS (Green BESS KV) (RS)",
  "power": "100 MW",
  "powerMw": 100,
  "investor": "Green BESS KV",
  "start": "2028 (planned; approximate)",
  "horizonYear": 2028,
  "coords": [
   43.73,
   20.75
  ],
  "desc": "Standalone battery near the Kraljevo 3 substation; a later report gives 400 MWh with an adjoining data centre.",
  "type": "bess",
  "capacity": "200 MWh",
  "batteryBrand": null,
  "batteryNote": "Supplier and EPC not found",
  "batteryBuilder": null
 },
 {
  "id": "rs-bess-sremska-mitrovica",
  "country": "RS",
  "name": "Sremska Mitrovica standalone BESS (RS)",
  "power": "50 MW",
  "powerMw": 50,
  "investor": "Private investor (not named)",
  "start": "2028 (planned; approximate)",
  "horizonYear": 2028,
  "coords": [
   44.98,
   19.61
  ],
  "desc": "Standalone storage complex whose plan has been adopted; implementation expected within two years.",
  "type": "bess",
  "capacity": "120 MWh",
  "batteryBrand": null,
  "batteryNote": "Supplier and EPC not found",
  "batteryBuilder": null
 },
 {
  "id": "ba-bess-gorazde",
  "country": "BA",
  "name": "Gorazde BESS (MO Kontakt) (BA)",
  "power": "51 MW",
  "powerMw": 51,
  "investor": "MO Kontakt",
  "start": "2029 (early proposal; approximate)",
  "horizonYear": 2029,
  "coords": [
   43.67,
   18.98
  ],
  "desc": "Proposed 51.2 MW four-hour battery, not yet financed.",
  "type": "bess",
  "capacity": "208 MWh",
  "batteryBrand": null,
  "batteryNote": "Supplier not selected",
  "batteryBuilder": null
 },
 {
  "id": "ba-bess-bileca-1",
  "country": "BA",
  "name": "Bileca 1 solar-plus-storage battery (BA)",
  "power": "120 MW",
  "powerMw": 120,
  "investor": "Solar Agroland (reported developer)",
  "start": "2030 (concession stage; approximate)",
  "horizonYear": 2030,
  "coords": [
   42.87,
   18.43
  ],
  "desc": "Battery part of the proposed 270 MW Bileca 1 solar project; permitting is pending and locals oppose it.",
  "type": "bess",
  "capacity": "360 MWh",
  "batteryBrand": null,
  "batteryNote": "Supplier not announced",
  "batteryBuilder": null
 },
 {
  "id": "me-bess-bogetici",
  "country": "ME",
  "name": "Bogetici BESS (ME)",
  "power": "65 MW",
  "powerMw": 65,
  "investor": "Nu Energy and Investment",
  "start": "2028 (planned; EBRD due diligence)",
  "horizonYear": 2028,
  "coords": [
   42.7,
   19.01
  ],
  "desc": "Battery paired with the 65.6 MWp Bogetici solar plant near Niksic (coordinates approximate).",
  "type": "bess",
  "capacity": "130 MWh",
  "batteryBrand": null,
  "batteryNote": "26 containers of 5 MWh, supplier not named; Sineng inverters on the solar side",
  "batteryBuilder": null
 },
 {
  "id": "mk-bess-oslomej-renalfa",
  "country": "MK",
  "name": "Oslomej BESS (Renalfa) (MK)",
  "power": "50 MW",
  "powerMw": 50,
  "investor": "Renalfa IPP (later ESM)",
  "start": "2026 (operating, opened December 2026)",
  "horizonYear": 2026,
  "coords": [
   41.58,
   21.0
  ],
  "desc": "Four-hour battery co-located with Renalfa's solar plant on the former Oslomej lignite mine.",
  "type": "bess",
  "capacity": "200 MWh",
  "batteryBrand": "Hithium",
  "batteryNote": "HiTHIUM equipment; EPC Solarpro",
  "batteryBuilder": "Solarpro"
 },
 {
  "id": "mk-bess-oslomej-fortis",
  "country": "MK",
  "name": "Oslomej BESS (Fortis Energy) (MK)",
  "power": "62 MW",
  "powerMw": 62,
  "investor": "Fortis Energy",
  "start": "2026 (installation; full commissioning not confirmed)",
  "horizonYear": 2026,
  "coords": [
   41.57,
   21.02
  ],
  "desc": "Retrofit battery at Fortis Energy's 80 MWp Oslomej solar plant, running behind the original 2025 target.",
  "type": "bess",
  "capacity": "104 MWh",
  "batteryBrand": "Pomega",
  "batteryNote": "Pomega (Kontrolmatik group) supplies and installs, USD 19.65 million",
  "batteryBuilder": "Pomega Energy Storage Technologies"
 },
 {
  "id": "mk-bess-novaci",
  "country": "MK",
  "name": "Novaci BESS (MEY Energy) (MK)",
  "power": "30 MW",
  "powerMw": 30,
  "investor": "MEY Energy",
  "start": "2026 (operating)",
  "horizonYear": 2026,
  "coords": [
   41.04,
   21.47
  ],
  "desc": "Battery at the 55 MWp Novaci solar plant near Bitola.",
  "type": "bess",
  "capacity": "60 MWh",
  "batteryBrand": "Cubenergy",
  "batteryNote": "Cubenergy technology partner; YESS Power turnkey integration",
  "batteryBuilder": "YESS Power"
 },
 {
  "id": "mk-bess-bitola-esm",
  "country": "MK",
  "name": "Bitola BESS (ESM) (MK)",
  "power": "100 MW",
  "powerMw": 100,
  "investor": "ESM",
  "start": "2028 (planned; approximate)",
  "horizonYear": 2028,
  "coords": [
   41.05,
   21.48
  ],
  "desc": "State utility's standalone four-hour battery intended to support the replacement of coal at Bitola.",
  "type": "bess",
  "capacity": "400 MWh",
  "batteryBrand": null,
  "batteryNote": "Supplier not selected; EBRD, KfW and WBIF financing under preparation",
  "batteryBuilder": null
 },
 {
  "id": "al-bess-blue-1",
  "country": "AL",
  "name": "Project Blue BESS phase 1 (AL)",
  "power": "65 MW",
  "powerMw": 65,
  "investor": "Matrix Konstruksion / Blessed Investment",
  "start": "2027 (contracted October 2026; approximate)",
  "horizonYear": 2027,
  "coords": [
   40.75,
   19.55
  ],
  "desc": "Storage added to the 185 MWp Project Blue solar park near Fier; MW rating not published, 65 MW assumes two hours.",
  "type": "bess",
  "capacity": "130 MWh",
  "batteryBrand": "Sungrow",
  "batteryNote": "26 PowerTitan 2.0 units and 13 MV stations (Sungrow)",
  "batteryBuilder": null
 },
 {
  "id": "al-bess-blue-2",
  "country": "AL",
  "name": "Project Blue BESS phase 2 (AL)",
  "power": "80 MW",
  "powerMw": 80,
  "investor": "Matrix Konstruksion / Blessed Investment",
  "start": "2028 (planned; approximate)",
  "horizonYear": 2028,
  "coords": [
   40.74,
   19.57
  ],
  "desc": "Second-phase battery; EBRD documents describe a 60 MW system with about 160 MWp of solar.",
  "type": "bess",
  "capacity": "180 MWh",
  "batteryBrand": null,
  "batteryNote": "Supplier not announced for this phase",
  "batteryBuilder": null
 },
 {
  "id": "xk-bess-escorp-istog",
  "country": "XK",
  "name": "ESCorp BESS Istog (MCC Compact) (XK)",
  "power": "125 MW",
  "powerMw": 125,
  "investor": "Energy Storage Corporation (ESCorp)",
  "start": "2028 (tendering; may slip)",
  "horizonYear": 2028,
  "coords": [
   42.78,
   20.49
  ],
  "desc": "US-funded MCC Compact battery to be owned by the public storage company.",
  "type": "bess",
  "capacity": "250 MWh",
  "batteryBrand": null,
  "batteryNote": "Design-build tender; two US bidders reported, no award found",
  "batteryBuilder": null
 },
 {
  "id": "xk-bess-kostt-sojeva",
  "country": "XK",
  "name": "KOSTT BESS Sojeve (MCC Compact) (XK)",
  "power": "45 MW",
  "powerMw": 45,
  "investor": "KOSTT",
  "start": "2028 (tendering; some sources say 2029)",
  "horizonYear": 2028,
  "coords": [
   42.4,
   21.13
  ],
  "desc": "Frequency-reserve battery for the transmission operator near Ferizaj.",
  "type": "bess",
  "capacity": "90 MWh",
  "batteryBrand": null,
  "batteryNote": "Same MCC design-build tender; no award found",
  "batteryBuilder": null
 },
 {
  "id": "md-bess-radeni",
  "country": "MD",
  "name": "Rădeni BESS (MD)",
  "power": "30 MW",
  "powerMw": 30,
  "investor": "GS Blue Electric with Lumina Noastră and Kaliope Energy",
  "start": "2026 (operating, April 2026)",
  "horizonYear": 2026,
  "coords": [
   47.27,
   28.47
  ],
  "desc": "Moldova's largest battery (60 MWh) next to the 50 MW Rădeni solar park. The 30 MW rating is an estimate (2 h assumed, no MW figure found); location approximate.",
  "type": "bess",
  "capacity": "60 MWh",
  "batteryBrand": "Huawei",
  "batteryNote": "Huawei storage (reported LFP) and inverters; EPC: Zaw Energy; local Huawei partner reported as Solaren / Solar Energy (sources differ); financed by maib",
  "batteryBuilder": "Zaw Energy"
 },
 {
  "id": "md-bess-balti-cet-nord",
  "country": "MD",
  "name": "Bălți CET-Nord BESS (MD)",
  "power": "70 MW",
  "powerMw": 70,
  "investor": "CET-Nord (state-owned) with a private partner",
  "start": "2027 (planned; approximate)",
  "horizonYear": 2027,
  "coords": [
   47.76,
   27.93
  ],
  "desc": "Battery at the Bălți CHP plant. A separate USAID-backed 75 MW tender (2025) for the same site has an unclear status; location approximate.",
  "type": "bess",
  "capacity": "capacity not announced",
  "batteryBrand": null,
  "batteryNote": "Partner tender May 2026. VIM Energy Systems (Sweden) signed a ~EUR 17 million Bălți storage contract with Esco-Voltaj for CET-Nord in Aug 2026, but its link to this 70 MW project is unconfirmed",
  "batteryBuilder": null
 },
 {
  "id": "cy-bess-tsoc-grid",
  "country": "CY",
  "name": "TSO Cyprus batteries (Athalassa, Larnaca, Paphos) (CY)",
  "power": "120 MW",
  "powerMw": 120,
  "investor": "Cyprus Transmission System Operator",
  "start": "2027 (under construction)",
  "horizonYear": 2027,
  "coords": [
   35.13,
   33.4
  ],
  "desc": "Three TSO-operated batteries at substations in Athalassa (Nicosia), Larnaca and Paphos; marker at the Athalassa site. One source says 125 MW.",
  "type": "bess",
  "capacity": "400 MWh",
  "batteryBrand": null,
  "batteryNote": "Contract signed June 2026 with CyTA (about EUR 50 million); battery delivery expected January 2027; cell and system maker not found",
  "batteryBuilder": "CyTA (Cyprus Telecommunications Authority)"
 },
 {
  "id": "cy-bess-eac-dhekelia",
  "country": "CY",
  "name": "EAC Dhekelia BESS (CY)",
  "power": "80 MW",
  "powerMw": 80,
  "investor": "Electricity Authority of Cyprus (EAC)",
  "start": "2027 (under construction; about Sept 2027)",
  "horizonYear": 2027,
  "coords": [
   34.98,
   33.75
  ],
  "desc": "Battery at the Dhekelia power station.",
  "type": "bess",
  "capacity": "160 MWh",
  "batteryBrand": null,
  "batteryNote": "Supply and installation contract about EUR 33.7 million, reported awarded to CyTA (Feb 2026); battery maker not found",
  "batteryBuilder": "CyTA"
 },
 {
  "id": "cy-bess-eac-vasilikos",
  "country": "CY",
  "name": "EAC Vasilikos BESS (CY)",
  "power": "250 MW",
  "powerMw": 250,
  "investor": "Electricity Authority of Cyprus (EAC)",
  "start": "2028 (planned; works May 2027 - Oct 2028)",
  "horizonYear": 2028,
  "coords": [
   34.73,
   33.32
  ],
  "desc": "Large battery at the Vasilikos power station, still in licensing. An older EAC figure gives 500 MWh.",
  "type": "bess",
  "capacity": "640 MWh",
  "batteryBrand": null,
  "batteryNote": "Budget EUR 118.5 million; supplier not yet selected or not announced",
  "batteryBuilder": null
 },
 {
  "id": "cy-bess-eac-moni",
  "country": "CY",
  "name": "EAC Moni BESS (CY)",
  "power": "100 MW",
  "powerMw": 100,
  "investor": "Electricity Authority of Cyprus (EAC)",
  "start": "2028 (planned; approximate)",
  "horizonYear": 2028,
  "coords": [
   34.71,
   33.19
  ],
  "desc": "Planned two-hour battery at the Moni power station site.",
  "type": "bess",
  "capacity": "200 MWh",
  "batteryBrand": null,
  "batteryNote": "Regulator construction permit reported; tender under way, no supplier",
  "batteryBuilder": null
 },
 {
  "id": "cy-bess-akaki",
  "country": "CY",
  "name": "Akaki solar-plus-storage BESS (CY)",
  "power": "41 MW",
  "powerMw": 41,
  "investor": "AGM Lightpower / AGM Solar Power",
  "start": "2028 (planned; approximate)",
  "horizonYear": 2028,
  "coords": [
   35.13,
   33.13
  ],
  "desc": "Battery of the proposed Akaki solar park in Nicosia district; no construction progress confirmed since 2024.",
  "type": "bess",
  "capacity": "82 MWh",
  "batteryBrand": "Huawei",
  "batteryNote": "Proposed design uses Huawei LUNA2000 units (2023 environmental filing)",
  "batteryBuilder": null
 },
 {
  "id": "cy-bess-totalenergies-limassol",
  "country": "CY",
  "name": "TotalEnergies Limassol storage (CY)",
  "power": "100 MW",
  "powerMw": 100,
  "investor": "TotalEnergies / Universal Green Energies",
  "start": "2028 (planned; approximate)",
  "horizonYear": 2028,
  "coords": [
   34.81,
   33.24
  ],
  "desc": "Storage planned with the 100 MW solar park at Vasa Kellakiou, Asgata and Sanida; status after 2025 approval is unconfirmed.",
  "type": "bess",
  "capacity": "200 MWh",
  "batteryBrand": null,
  "batteryNote": "Storage size from a single outlet; supplier not found",
  "batteryBuilder": null
 },
 {
  "id": "mt-bess-delimara",
  "country": "MT",
  "name": "Delimara BESS (MT)",
  "power": "32 MW",
  "powerMw": 32,
  "investor": "Interconnect Malta (Government of Malta, EU co-funded)",
  "start": "2027 (planned; approximate)",
  "horizonYear": 2027,
  "coords": [
   35.833,
   14.555
  ],
  "desc": "Grid battery at Delimara power station (minimum 32 MW / 64 MWh). Status is uncertain: the BESS was withdrawn from a 2026 environmental permit variation, to be handled later.",
  "type": "bess",
  "capacity": "64 MWh",
  "batteryBrand": null,
  "batteryNote": "Design-and-build tender CT3026/2024 (with 8 MW Marsa unit, about EUR 47 million); main contract reported awarded pending appeal (June 2025); winner not found",
  "batteryBuilder": null
 },
 {
  "id": "ie-bess-aghada",
  "type": "bess",
  "country": "IE",
  "name": "Aghada 2 BESS (IE)",
  "power": "150 MW",
  "powerMw": 150,
  "capacity": "300 MWh (2 h, approximate)",
  "investor": "ESB",
  "start": "2024 (operating)",
  "horizonYear": 2025,
  "coords": [
   51.835,
   -8.235
  ],
  "batteryBrand": null,
  "batteryNote": "Supplier of the 150 MW unit not found; a separate 19 MW unit dates from 2022.",
  "batteryBuilder": null,
  "desc": "ESB's largest battery, at Aghada power station in Cork Harbour."
 },
 {
  "id": "ie-bess-poolbeg",
  "type": "bess",
  "country": "IE",
  "name": "Poolbeg BESS (IE)",
  "power": "75 MW",
  "powerMw": 75,
  "capacity": "150 MWh (2 h, approximate)",
  "investor": "ESB (with Fluence project portfolio)",
  "start": "2023 (operating)",
  "horizonYear": 2025,
  "coords": [
   53.341,
   -6.19
  ],
  "batteryBrand": "Fluence",
  "batteryNote": "Fluence was announced in 2021 as supplier for ESB's Poolbeg and South Wall batteries. Some sources give 73 MW.",
  "batteryBuilder": null,
  "desc": "Fast-response battery at Poolbeg, Dublin."
 },
 {
  "id": "ie-bess-lumcloon",
  "type": "bess",
  "country": "IE",
  "name": "Lumcloon BESS (IE)",
  "power": "100 MW",
  "powerMw": 100,
  "capacity": "not published",
  "investor": "VPI (majority owner); developed by Lumcloon Energy with Hanwha Energy",
  "start": "2021 (operating)",
  "horizonYear": 2025,
  "coords": [
   53.27,
   -7.74
  ],
  "batteryBrand": "LS Electric (LSIS)",
  "batteryNote": "LS Electric (formerly LSIS) was Hanwha/Lumcloon's technology partner; cell maker not found.",
  "batteryBuilder": "Duggan Brothers (civil works); LS Electric / Hanwha (technology partners)",
  "desc": "One of two 100 MW fast-response batteries in Co Offaly."
 },
 {
  "id": "ie-bess-shannonbridge",
  "type": "bess",
  "country": "IE",
  "name": "Shannonbridge BESS (IE)",
  "power": "100 MW",
  "powerMw": 100,
  "capacity": "not published",
  "investor": "VPI (majority owner); developed by Lumcloon Energy with Hanwha Energy",
  "start": "2021 (operating)",
  "horizonYear": 2025,
  "coords": [
   53.279,
   -8.05
  ],
  "batteryBrand": "LS Electric (LSIS)",
  "batteryNote": "LS Electric (formerly LSIS) was Hanwha/Lumcloon's technology partner; cell maker not found.",
  "batteryBuilder": "Duggan Brothers (civil works); LS Electric / Hanwha (technology partners)",
  "desc": "One of two 100 MW fast-response batteries in Co Offaly. A separate synchronous condenser and battery project (Siemens Energy) followed at Shannonbridge."
 },
 {
  "id": "ie-bess-mullafarry",
  "type": "bess",
  "country": "IE",
  "name": "Mullafarry BESS (IE)",
  "power": "80 MW",
  "powerMw": 80,
  "capacity": "320 MWh",
  "investor": "SSE Renewables",
  "start": "2028 (consented Aug 2026; no final investment decision)",
  "horizonYear": 2028,
  "coords": [
   54.21,
   -9.25
  ],
  "batteryBrand": null,
  "batteryNote": "Supplier not selected.",
  "batteryBuilder": null,
  "desc": "Revised four-hour battery near Killala, Co Mayo; location approximate."
 },
 {
  "id": "ie-bess-knockanure",
  "type": "bess",
  "country": "IE",
  "name": "Knockanure BESS (IE)",
  "power": "170 MW",
  "powerMw": 170,
  "capacity": "680 MWh",
  "investor": "Capital Dynamics",
  "start": "2029 (ready-to-build, bought 2026; date approximate)",
  "horizonYear": 2029,
  "coords": [
   52.48,
   -9.37
  ],
  "batteryBrand": null,
  "batteryNote": "No supplier or EPC announced.",
  "batteryBuilder": null,
  "desc": "Four-hour project in Co Kerry acquired by Capital Dynamics in August 2026."
 },
 {
  "id": "ch-bess-gurtnellen",
  "type": "bess",
  "country": "CH",
  "name": "Plattischachen Gurtnellen BESS (CH)",
  "power": "58.4 MW",
  "powerMw": 58.4,
  "capacity": "100 MWh (Axpo part; total not confirmed)",
  "investor": "Axpo (50 MW) and EnergieUri (8.4 MW)",
  "start": "2026 (operating; inaugurated Sep 2026)",
  "horizonYear": 2026,
  "coords": [
   46.74,
   8.63
  ],
  "batteryBrand": "Fluence",
  "batteryNote": "Fluence supplied the battery systems.",
  "batteryBuilder": null,
  "desc": "Largest operating Swiss battery as of late 2026; the energieUri share is given as 8.4 or 8.6 MW and total MWh is approximate."
 },
 {
  "id": "ch-bess-niedergoesgen",
  "type": "bess",
  "country": "CH",
  "name": "Alpiq Niedergosgen BESS (CH)",
  "power": "300 MW",
  "powerMw": 300,
  "capacity": "1,200 MWh",
  "investor": "Alpiq",
  "start": "2029 (planned; permit application filed Nov 2026)",
  "horizonYear": 2029,
  "coords": [
   47.37,
   7.99
  ],
  "batteryBrand": null,
  "batteryNote": "288 battery containers; supplier not announced.",
  "batteryBuilder": null,
  "desc": "Four-hour battery next to Gosgen with Swissgrid connection capacity reserved."
 },
 {
  "id": "ch-bess-muehleberg",
  "type": "bess",
  "country": "CH",
  "name": "BKW Muhleberg BESS (CH)",
  "power": "400 MW",
  "powerMw": 400,
  "capacity": "800 MWh",
  "investor": "BKW",
  "start": "2030 (planned; early 2030)",
  "horizonYear": 2030,
  "coords": [
   46.969,
   7.269
  ],
  "batteryBrand": null,
  "batteryNote": "Supplier not announced. An earlier smaller 60-100 MW variant was also floated.",
  "batteryBuilder": null,
  "desc": "Grid battery at the site of the closed Muhleberg nuclear plant."
 },
 {
  "id": "ch-bess-laufenburg",
  "type": "bess",
  "country": "CH",
  "name": "FlexBase Laufenburg redox-flow battery (CH)",
  "power": "800 MW",
  "powerMw": 800,
  "capacity": "1,600 MWh (phase 1)",
  "investor": "FlexBase Group",
  "start": "2029 (under construction; 2028-2029 reported)",
  "horizonYear": 2029,
  "coords": [
   47.56,
   8.06
  ],
  "batteryBrand": "Invinity",
  "batteryNote": "Vanadium redox flow batteries from Invinity (about 1.5 GWh); sources differ on MW/GWh totals.",
  "batteryBuilder": "Equans (named on project); Invinity has appointed an EPC partner",
  "desc": "Very large flow battery and data-centre project started in 2025; delivery risk is considerable."
 },
 {
  "id": "si-bess-talum-3",
  "type": "bess",
  "country": "SI",
  "name": "NGEN Talum 3 Kidricevo BESS (SI)",
  "power": "70 MW",
  "powerMw": 70,
  "capacity": "140 MWh",
  "investor": "NGEN (EBRD-financed)",
  "start": "2026 (commissioning planned June 2026; not confirmed)",
  "horizonYear": 2026,
  "coords": [
   46.39,
   15.79
  ],
  "batteryBrand": "Tesla",
  "batteryNote": "EBRD summary says the portfolio uses Tesla Megapack units; not stated specifically for Talum 3.",
  "batteryBuilder": "NGEN",
  "desc": "Battery at the Talum aluminium complex; completion could not be confirmed."
 },
 {
  "id": "si-bess-sostanj",
  "type": "bess",
  "country": "SI",
  "name": "HSE Sostanj HB4 BESS (SI)",
  "power": "100 MW",
  "powerMw": 100,
  "capacity": "200 MWh",
  "investor": "HSE",
  "start": "2029 (planned; approximate)",
  "horizonYear": 2029,
  "coords": [
   46.372,
   15.053
  ],
  "batteryBrand": null,
  "batteryNote": "Supplier not selected.",
  "batteryBuilder": null,
  "desc": "Planned battery reusing the Sostanj coal plant grid connection."
 },
 {
  "id": "tr-bess-tekirdag-progresiva",
  "country": "TR",
  "name": "Progresiva Tekirdag wind-plus-storage (TR)",
  "type": "bess",
  "power": "250 MW",
  "powerMw": 250,
  "capacity": "1,000 MWh",
  "investor": "Progresiva Enerji (Kontrolmatik)",
  "start": "2028 (planned; status unconfirmed)",
  "horizonYear": 2028,
  "coords": [
   41.15,
   27.8
  ],
  "batteryBrand": "Pomega",
  "batteryNote": "Pomega (Kontrolmatik) supplies the storage system; Harbin Electric International is EPC main contractor and arranges finance",
  "batteryBuilder": "Harbin Electric International; Kontrolmatik (electrical and civil works)",
  "desc": "1 GWh battery paired with a 250 MW wind farm, agreed with Harbin in 2024 (storage was first due in 2025). No 2026 construction update was found; location approximate."
 },
 {
  "id": "tr-bess-karaman-ern",
  "country": "TR",
  "name": "Karaman DRES (ERN / Energen) (TR)",
  "type": "bess",
  "power": "221 MW",
  "powerMw": 221,
  "capacity": "221 MWh",
  "investor": "Energen Enerji (ERN Holding)",
  "start": "2028 (planned; approximate)",
  "horizonYear": 2028,
  "coords": [
   37.18,
   33.22
  ],
  "batteryBrand": "Aksa BESS",
  "batteryNote": "Aksa BESS (joint venture with cell maker EVE) is EPC contractor; cell supply not separately confirmed",
  "batteryBuilder": "Aksa BESS",
  "desc": "One-hour battery planned with a 232 MW wind farm, reported July 2026 by a single source. Site marker at Karaman city (approximate)."
 },
 {
  "id": "tr-bess-eskisehir-aksa",
  "country": "TR",
  "name": "Aksa Mihalgazi wind-plus-storage (TR)",
  "type": "bess",
  "power": "141 MW",
  "powerMw": 141,
  "capacity": "141 MWh",
  "investor": "Aksa Yenilenebilir Enerji",
  "start": "2027 (planned; approximate)",
  "horizonYear": 2027,
  "coords": [
   40.03,
   30.58
  ],
  "batteryBrand": null,
  "batteryNote": "Battery supplier not confirmed for this site",
  "batteryBuilder": null,
  "desc": "Battery for a 141 MW wind park in the Tepebasi and Mihalgazi districts of Eskisehir. Source versions conflict on the province name; timing is an estimate."
 },
 {
  "id": "tr-bess-goktepe-polat",
  "country": "TR",
  "name": "Goktepe wind battery (Polat Enerji) (TR)",
  "type": "bess",
  "power": "118 MW",
  "powerMw": 118,
  "capacity": "132 MWh",
  "investor": "Polat Enerji",
  "start": "2027 (contracted; approximate)",
  "horizonYear": 2027,
  "coords": [
   40.55,
   28.93
  ],
  "batteryBrand": "Rolls-Royce",
  "batteryNote": "Rolls-Royce mtu EnergyPack (LFP), 132 MWh cumulative, ordered January 2025",
  "batteryBuilder": null,
  "desc": "Storage added to the 118 MW Goktepe wind farm in Yalova. The MW rating was not published; 118 MW is an estimate matching the wind plant."
 },
 {
  "id": "es-bess-grenergy-oviedo",
  "type": "bess",
  "name": "Grenergy Oviedo BESS (ES)",
  "country": "ES",
  "power": "150 MW",
  "powerMw": 150,
  "capacity": "600 MWh (about 700 MWh installed)",
  "investor": "Grenergy (Greenbox platform)",
  "start": "2027 (under construction; 10-year toll from Jan 2028)",
  "horizonYear": 2027,
  "coords": [
   43.38,
   -5.8
  ],
  "batteryBrand": "CATL",
  "batteryNote": "CATL TENER S LFP units; 108 units (about 700 MWh) allocated to Oviedo within a 1.5 GWh deal with Escuderos signed May 2026. EPC not announced.",
  "batteryBuilder": null,
  "desc": "Standalone BESS next to the La Estrecha substation (La Corredoria, Oviedo), described as Spain's largest standalone battery; financial tolling with an unnamed investment-grade utility. Below 200 MW but the largest standalone with a signed toll."
 },
 {
  "id": "es-bess-frv-carmonita-cluster-other",
  "type": "bess",
  "name": "Carmonita Norte/Sur/IV BESS cluster (ES)",
  "country": "ES",
  "power": "211 MW",
  "powerMw": 211,
  "capacity": "1,055 MWh",
  "investor": "FRV (Abdul Latif Jameel)",
  "start": "2027-2028 (planned; approximate)",
  "horizonYear": 2028,
  "coords": [
   39.2,
   -6.38
  ],
  "batteryBrand": null,
  "batteryNote": "Three further Carmonita batteries: Norte 91 MW/455 MWh, Sur 80/400, IV 40/200; supplier and EPC not announced (three searches).",
  "batteryBuilder": null,
  "desc": "Remaining three plants of FRV's 531 MW / 2,415 MWh Carmonita cluster in Badajoz, hybridised with FRV solar plants."
 },
 {
  "id": "it-bess-rondissone",
  "name": "Rondissone BESS (IT)",
  "country": "IT",
  "type": "bess",
  "power": "250 MW",
  "powerMw": 250,
  "capacity": "1,000 MWh",
  "investor": "Aer Soléir (developer Altea Green Power); operated by EGO Energy",
  "start": "2027 (under construction; commercial operation Q4 2027)",
  "horizonYear": 2027,
  "coords": [
   45.19,
   8.07
  ],
  "batteryBrand": "Trina Storage",
  "batteryNote": "Trina Storage supplies the batteries under its first large Italian contract; Capacity Market contract EUR 47,000/MW-year for 15 years",
  "batteryBuilder": null,
  "desc": "Largest battery under construction in Italy per early 2026 reports, near Turin, financed with about EUR 180 million of debt. EPC contractor not named after searches."
 },
 {
  "id": "bg-bess-maritsa-east-3-phase2",
  "type": "bess",
  "country": "BG",
  "name": "Maritsa East 3 BESS phase 2 (BG)",
  "power": "202 MW",
  "powerMw": 202,
  "capacity": "not announced",
  "investor": "ContourGlobal (KKR)",
  "start": "2028 (in development; approximate)",
  "horizonYear": 2028,
  "coords": [
   42.3,
   25.87
  ],
  "batteryBrand": null,
  "batteryNote": "Planned second 202 MW system at the same site; no supplier announced",
  "batteryBuilder": null,
  "desc": "ContourGlobal is developing a second 202 MW BESS as part of an integrated renewable hub at the Maritsa East 3 site; MWh and date not published."
 },
 {
  "id": "ro-bess-premier-iasi",
  "type": "bess",
  "country": "RO",
  "name": "Premier Energy Iasi BESS (RO)",
  "power": "200 MW",
  "powerMw": 200,
  "capacity": "400 MWh",
  "investor": "Premier Energy Group",
  "batteryBrand": null,
  "batteryNote": "Supplier not named in 3 searches",
  "batteryBuilder": null,
  "start": "2027 (construction started 2026; commissioning late 2026/early 2027)",
  "horizonYear": 2027,
  "coords": [
   47.16,
   27.59
  ],
  "desc": "Ready-to-build project bought Nov 2025, near Iasi, EUR ~75m. Site coordinates approximate (city)."
 },
 {
  "id": "es-nuclear-almaraz",
  "type": "nuclear",
  "name": "Almaraz (ES)",
  "power": "~2,100 MW (2x PWR)",
  "powerMw": 2100,
  "capacity": "2 reactors",
  "investor": "Iberdrola 53%, Endesa 36%, Naturgy 11%",
  "start": "Operating since 1981/83; Order TED/864/2026 (BOE 14 Aug 2026) extends both units to 8 June 2030 (previous closure Nov 2027 / Oct 2028)",
  "horizonYear": 2025,
  "coords": [
   39.81,
   -5.7
  ],
  "desc": "Two PWR units (about 1,049 + 1,044 MW) on the Tagus in Caceres. Government approved a limited extension to June 2030 after a favourable CSN report; the 2035 fleet-wide phase-out is formally unchanged.",
  "reactors": 2,
  "reactorType": "PWR",
  "vendor": "Westinghouse",
  "nucStatus": "operating",
  "onlineYear": 1981,
  "closureYear": 2030,
  "closureNote": "Both units to 8 June 2030",
  "closures": [
   {
    "year": 2030,
    "gw": 2.093
   }
  ],
  "country": "ES"
 },
 {
  "id": "es-nuclear-asco",
  "type": "nuclear",
  "name": "Asco (ES)",
  "power": "~2,060 MW (2x PWR)",
  "powerMw": 2060,
  "capacity": "2 reactors",
  "investor": "Endesa 85%, Iberdrola 15%",
  "start": "Operating since 1984/86; scheduled closure Ascó I 2030, Ascó II 2032 (extension debated)",
  "horizonYear": 2025,
  "coords": [
   41.2,
   0.57
  ],
  "desc": "Two PWR units in Tarragona on the Ebro; closure dates follow the 2019 phase-out protocol, with owners signalling interest in longer operation.",
  "reactors": 2,
  "reactorType": "PWR",
  "vendor": "Westinghouse",
  "nucStatus": "operating",
  "onlineYear": 1983,
  "closureYear": 2032,
  "closureNote": "Protocol: Ascó I 2030, Ascó II 2032",
  "closures": [
   {
    "year": 2030,
    "gw": 1.03
   },
   {
    "year": 2032,
    "gw": 1.03
   }
  ],
  "country": "ES"
 },
 {
  "id": "es-nuclear-cofrentes",
  "type": "nuclear",
  "name": "Cofrentes (ES)",
  "power": "~1,090 MW (BWR)",
  "powerMw": 1090,
  "capacity": "1 reactor",
  "investor": "Iberdrola",
  "start": "Operating since 1985; scheduled closure 2030",
  "horizonYear": 2025,
  "coords": [
   39.21,
   -1.05
  ],
  "desc": "Spain's only BWR; closure under the protocol is 2030 with extension requests possible.",
  "reactors": 1,
  "reactorType": "BWR",
  "vendor": "General Electric",
  "nucStatus": "operating",
  "onlineYear": 1984,
  "closureYear": 2030,
  "closureNote": "Protocol 2030; no extension request found",
  "closures": [
   {
    "year": 2030,
    "gw": 1.09
   }
  ],
  "country": "ES"
 },
 {
  "id": "es-nuclear-vandellos2",
  "type": "nuclear",
  "name": "Vandellos II (ES)",
  "power": "~1,090 MW (PWR)",
  "powerMw": 1090,
  "capacity": "1 reactor",
  "investor": "Endesa 72%, Iberdrola 28%",
  "start": "Operating since 1988; scheduled closure 2035",
  "horizonYear": 2025,
  "coords": [
   40.95,
   0.87
  ],
  "desc": "PWR unit in Tarragona; scheduled for 2035 shutdown in the phase-out protocol.",
  "reactors": 1,
  "reactorType": "PWR",
  "vendor": "Westinghouse",
  "nucStatus": "operating",
  "onlineYear": 1987,
  "closureYear": 2035,
  "closureNote": "Protocol 2035",
  "closures": [
   {
    "year": 2035,
    "gw": 1.09
   }
  ],
  "country": "ES"
 },
 {
  "id": "es-nuclear-trillo",
  "type": "nuclear",
  "name": "Trillo (ES)",
  "power": "~1,070 MW (PWR)",
  "powerMw": 1070,
  "capacity": "1 reactor",
  "investor": "Iberdrola, Naturgy, EDP, Nuclenor",
  "start": "Operating since 1988; scheduled closure 2035",
  "horizonYear": 2025,
  "coords": [
   40.7,
   -2.62
  ],
  "desc": "Single PWR in Guadalajara; scheduled to close in 2035 under the current protocol.",
  "reactors": 1,
  "reactorType": "PWR",
  "vendor": "Siemens/KWU",
  "nucStatus": "operating",
  "onlineYear": 1988,
  "closureYear": 2035,
  "closureNote": "Protocol 2035",
  "closures": [
   {
    "year": 2035,
    "gw": 1.07
   }
  ],
  "country": "ES"
 },
 {
  "id": "fr-nuclear-gravelines",
  "name": "Gravelines (FR)",
  "country": "FR",
  "type": "nuclear",
  "power": "5,460 MW (6 x 900 MW PWR)",
  "powerMw": 5460,
  "capacity": "6 x 900 MW PWR",
  "investor": "EDF",
  "start": "1980-1985 (operating; lifetime extension toward 50-60 years under review, no scheduled closure)",
  "horizonYear": 2025,
  "coords": [
   51.015,
   2.136
  ],
  "desc": "EDF nuclear site with 6 x 900 MW PWR; part of the fleet of 56 older reactors on 18 sites (net MW approximate).",
  "reactors": 6,
  "reactorType": "PWR",
  "vendor": "Framatome",
  "nucStatus": "operating",
  "onlineYear": 1980,
  "closureYear": null,
  "closureNote": "No scheduled closure",
  "closures": []
 },
 {
  "id": "fr-nuclear-paluel",
  "name": "Paluel (FR)",
  "country": "FR",
  "type": "nuclear",
  "power": "5,200 MW (4 x 1300 MW PWR)",
  "powerMw": 5200,
  "capacity": "4 x 1300 MW PWR",
  "investor": "EDF",
  "start": "1984-1986 (operating; lifetime extension toward 50-60 years under review, no scheduled closure)",
  "horizonYear": 2025,
  "coords": [
   49.858,
   0.636
  ],
  "desc": "EDF nuclear site with 4 x 1300 MW PWR; part of the fleet of 56 older reactors on 18 sites (net MW approximate).",
  "reactors": 4,
  "reactorType": "PWR",
  "vendor": "Framatome",
  "nucStatus": "operating",
  "onlineYear": 1984,
  "closureYear": null,
  "closureNote": "No scheduled closure",
  "closures": []
 },
 {
  "id": "fr-nuclear-cattenom",
  "name": "Cattenom (FR)",
  "country": "FR",
  "type": "nuclear",
  "power": "5,200 MW (4 x 1300 MW PWR)",
  "powerMw": 5200,
  "capacity": "4 x 1300 MW PWR",
  "investor": "EDF",
  "start": "1986-1992 (operating; lifetime extension toward 50-60 years under review, no scheduled closure)",
  "horizonYear": 2025,
  "coords": [
   49.407,
   6.218
  ],
  "desc": "EDF nuclear site with 4 x 1300 MW PWR; part of the fleet of 56 older reactors on 18 sites (net MW approximate).",
  "reactors": 4,
  "reactorType": "PWR",
  "vendor": "Framatome",
  "nucStatus": "operating",
  "onlineYear": 1986,
  "closureYear": null,
  "closureNote": "No scheduled closure",
  "closures": []
 },
 {
  "id": "fr-nuclear-saint-alban",
  "name": "Saint-Alban (FR)",
  "country": "FR",
  "type": "nuclear",
  "power": "2,670 MW (2 reactors)",
  "powerMw": 2670,
  "capacity": "2 x 1300 MW PWR",
  "investor": "EDF",
  "start": "1985-1986 (operating; lifetime extension toward 50-60 years under review, no scheduled closure)",
  "horizonYear": 2025,
  "coords": [
   45.404,
   4.755
  ],
  "desc": "EDF nuclear site with 2 x 1300 MW PWR; part of the fleet of 56 older reactors on 18 sites (net MW approximate).",
  "reactors": 2,
  "reactorType": "PWR",
  "vendor": "Framatome",
  "nucStatus": "operating",
  "onlineYear": 1985,
  "closureYear": null,
  "closureNote": "No scheduled closure",
  "closures": []
 },
 {
  "id": "fr-nuclear-flamanville",
  "name": "Flamanville 1-2 (FR)",
  "country": "FR",
  "type": "nuclear",
  "power": "2,660 MW (2 x 1330 MW PWR)",
  "powerMw": 2660,
  "capacity": "2 x 1330 MW PWR",
  "investor": "EDF",
  "start": "1985-1986 (operating; lifetime extension toward 50-60 years under review, no scheduled closure)",
  "horizonYear": 2025,
  "coords": [
   49.536,
   -1.882
  ],
  "desc": "EDF nuclear site with 2 x 1330 MW PWR; part of the fleet of 56 older reactors on 18 sites (net MW approximate).",
  "reactors": 2,
  "reactorType": "PWR",
  "vendor": "Framatome",
  "nucStatus": "operating",
  "onlineYear": 1985,
  "closureYear": null,
  "closureNote": "No scheduled closure",
  "closures": []
 },
 {
  "id": "fr-nuclear-penly",
  "name": "Penly (FR)",
  "country": "FR",
  "type": "nuclear",
  "power": "2,660 MW (2 x 1330 MW PWR)",
  "powerMw": 2660,
  "capacity": "2 x 1330 MW PWR",
  "investor": "EDF",
  "start": "1990-1992 (operating; lifetime extension toward 50-60 years under review, no scheduled closure)",
  "horizonYear": 2025,
  "coords": [
   49.976,
   1.211
  ],
  "desc": "EDF nuclear site with 2 x 1330 MW PWR; part of the fleet of 56 older reactors on 18 sites (net MW approximate).",
  "reactors": 2,
  "reactorType": "PWR",
  "vendor": "Framatome",
  "nucStatus": "operating",
  "onlineYear": 1990,
  "closureYear": null,
  "closureNote": "No scheduled closure",
  "closures": []
 },
 {
  "id": "fr-nuclear-belleville",
  "name": "Belleville-sur-Loire (FR)",
  "country": "FR",
  "type": "nuclear",
  "power": "2,620 MW (2 x 1310 MW PWR)",
  "powerMw": 2620,
  "capacity": "2 x 1310 MW PWR",
  "investor": "EDF",
  "start": "1987-1988 (operating; lifetime extension toward 50-60 years under review, no scheduled closure)",
  "horizonYear": 2025,
  "coords": [
   47.51,
   2.875
  ],
  "desc": "EDF nuclear site with 2 x 1310 MW PWR; part of the fleet of 56 older reactors on 18 sites (net MW approximate).",
  "reactors": 2,
  "reactorType": "PWR",
  "vendor": "Framatome",
  "nucStatus": "operating",
  "onlineYear": 1987,
  "closureYear": null,
  "closureNote": "No scheduled closure",
  "closures": []
 },
 {
  "id": "fr-nuclear-golfech",
  "name": "Golfech (FR)",
  "country": "FR",
  "type": "nuclear",
  "power": "2,620 MW (2 x 1310 MW PWR)",
  "powerMw": 2620,
  "capacity": "2 x 1310 MW PWR",
  "investor": "EDF",
  "start": "1990, 1993 (operating; lifetime extension toward 50-60 years under review, no scheduled closure)",
  "horizonYear": 2025,
  "coords": [
   44.107,
   0.846
  ],
  "desc": "EDF nuclear site with 2 x 1310 MW PWR; part of the fleet of 56 older reactors on 18 sites (net MW approximate).",
  "reactors": 2,
  "reactorType": "PWR",
  "vendor": "Framatome",
  "nucStatus": "operating",
  "onlineYear": 1990,
  "closureYear": null,
  "closureNote": "No scheduled closure",
  "closures": []
 },
 {
  "id": "fr-nuclear-nogent",
  "name": "Nogent-sur-Seine (FR)",
  "country": "FR",
  "type": "nuclear",
  "power": "2,620 MW (2 x 1310 MW PWR)",
  "powerMw": 2620,
  "capacity": "2 x 1310 MW PWR",
  "investor": "EDF",
  "start": "1987-1988 (operating; lifetime extension toward 50-60 years under review, no scheduled closure)",
  "horizonYear": 2025,
  "coords": [
   48.515,
   3.518
  ],
  "desc": "EDF nuclear site with 2 x 1310 MW PWR; part of the fleet of 56 older reactors on 18 sites (net MW approximate).",
  "reactors": 2,
  "reactorType": "PWR",
  "vendor": "Framatome",
  "nucStatus": "operating",
  "onlineYear": 1987,
  "closureYear": null,
  "closureNote": "No scheduled closure",
  "closures": []
 },
 {
  "id": "fr-nuclear-chooz",
  "name": "Chooz B (FR)",
  "country": "FR",
  "type": "nuclear",
  "power": "2,910 MW (2 reactors)",
  "powerMw": 2910,
  "capacity": "2 x 1500 MW N4 PWR",
  "investor": "EDF",
  "start": "1996-1997 (operating; lifetime extension toward 50-60 years under review, no scheduled closure)",
  "horizonYear": 2025,
  "coords": [
   50.09,
   4.79
  ],
  "desc": "EDF nuclear site with 2 x 1500 MW N4 PWR; part of the fleet of 56 older reactors on 18 sites (net MW approximate).",
  "reactors": 2,
  "reactorType": "PWR",
  "vendor": "Framatome",
  "nucStatus": "operating",
  "onlineYear": 1996,
  "closureYear": null,
  "closureNote": "No scheduled closure",
  "closures": []
 },
 {
  "id": "fr-nuclear-civaux",
  "name": "Civaux (FR)",
  "country": "FR",
  "type": "nuclear",
  "power": "2,990 MW (2 reactors)",
  "powerMw": 2990,
  "capacity": "2 x 1500 MW N4 PWR",
  "investor": "EDF",
  "start": "1997-1999 (operating; lifetime extension toward 50-60 years under review, no scheduled closure)",
  "horizonYear": 2025,
  "coords": [
   46.457,
   0.652
  ],
  "desc": "EDF nuclear site with 2 x 1500 MW N4 PWR; part of the fleet of 56 older reactors on 18 sites (net MW approximate).",
  "reactors": 2,
  "reactorType": "PWR",
  "vendor": "Framatome",
  "nucStatus": "operating",
  "onlineYear": 1997,
  "closureYear": null,
  "closureNote": "No scheduled closure",
  "closures": []
 },
 {
  "id": "fr-nuclear-blayais",
  "name": "Blayais (FR)",
  "country": "FR",
  "type": "nuclear",
  "power": "3,640 MW (4 x 910 MW PWR)",
  "powerMw": 3640,
  "capacity": "4 x 910 MW PWR",
  "investor": "EDF",
  "start": "1981-1983 (operating; lifetime extension toward 50-60 years under review, no scheduled closure)",
  "horizonYear": 2025,
  "coords": [
   45.256,
   -0.693
  ],
  "desc": "EDF nuclear site with 4 x 910 MW PWR; part of the fleet of 56 older reactors on 18 sites (net MW approximate).",
  "reactors": 4,
  "reactorType": "PWR",
  "vendor": "Framatome",
  "nucStatus": "operating",
  "onlineYear": 1981,
  "closureYear": null,
  "closureNote": "No scheduled closure",
  "closures": []
 },
 {
  "id": "fr-nuclear-bugey",
  "name": "Bugey (FR)",
  "country": "FR",
  "type": "nuclear",
  "power": "3,580 MW (4 x ~900 MW PWR (units 2-5))",
  "powerMw": 3580,
  "capacity": "4 x ~900 MW PWR (units 2-5)",
  "investor": "EDF",
  "start": "1978-1979 (operating; lifetime extension toward 50-60 years under review, no scheduled closure)",
  "horizonYear": 2025,
  "coords": [
   45.798,
   5.27
  ],
  "desc": "EDF nuclear site with 4 x ~900 MW PWR (units 2-5); part of the fleet of 56 older reactors on 18 sites (net MW approximate).",
  "reactors": 4,
  "reactorType": "PWR",
  "vendor": "Framatome",
  "nucStatus": "operating",
  "onlineYear": 1978,
  "closureYear": null,
  "closureNote": "No scheduled closure",
  "closures": []
 },
 {
  "id": "fr-nuclear-chinon",
  "name": "Chinon B (FR)",
  "country": "FR",
  "type": "nuclear",
  "power": "3,620 MW (4 x 905 MW PWR)",
  "powerMw": 3620,
  "capacity": "4 x 905 MW PWR",
  "investor": "EDF",
  "start": "1984-1988 (operating; lifetime extension toward 50-60 years under review, no scheduled closure)",
  "horizonYear": 2025,
  "coords": [
   47.231,
   0.169
  ],
  "desc": "EDF nuclear site with 4 x 905 MW PWR; part of the fleet of 56 older reactors on 18 sites (net MW approximate).",
  "reactors": 4,
  "reactorType": "PWR",
  "vendor": "Framatome",
  "nucStatus": "operating",
  "onlineYear": 1982,
  "closureYear": null,
  "closureNote": "No scheduled closure",
  "closures": []
 },
 {
  "id": "fr-nuclear-cruas",
  "name": "Cruas-Meysse (FR)",
  "country": "FR",
  "type": "nuclear",
  "power": "3,660 MW (4 x 915 MW PWR)",
  "powerMw": 3660,
  "capacity": "4 x 915 MW PWR",
  "investor": "EDF",
  "start": "1984-1985 (operating; lifetime extension toward 50-60 years under review, no scheduled closure)",
  "horizonYear": 2025,
  "coords": [
   44.633,
   4.756
  ],
  "desc": "EDF nuclear site with 4 x 915 MW PWR; part of the fleet of 56 older reactors on 18 sites (net MW approximate).",
  "reactors": 4,
  "reactorType": "PWR",
  "vendor": "Framatome",
  "nucStatus": "operating",
  "onlineYear": 1983,
  "closureYear": null,
  "closureNote": "No scheduled closure",
  "closures": []
 },
 {
  "id": "fr-nuclear-dampierre",
  "name": "Dampierre-en-Burly (FR)",
  "country": "FR",
  "type": "nuclear",
  "power": "3,560 MW (4 x 890 MW PWR)",
  "powerMw": 3560,
  "capacity": "4 x 890 MW PWR",
  "investor": "EDF",
  "start": "1980-1981 (operating; lifetime extension toward 50-60 years under review, no scheduled closure)",
  "horizonYear": 2025,
  "coords": [
   47.733,
   2.518
  ],
  "desc": "EDF nuclear site with 4 x 890 MW PWR; part of the fleet of 56 older reactors on 18 sites (net MW approximate).",
  "reactors": 4,
  "reactorType": "PWR",
  "vendor": "Framatome",
  "nucStatus": "operating",
  "onlineYear": 1980,
  "closureYear": null,
  "closureNote": "No scheduled closure",
  "closures": []
 },
 {
  "id": "fr-nuclear-saint-laurent",
  "name": "Saint-Laurent-des-Eaux B (FR)",
  "country": "FR",
  "type": "nuclear",
  "power": "1,830 MW (2 x 915 MW PWR)",
  "powerMw": 1830,
  "capacity": "2 x 915 MW PWR",
  "investor": "EDF",
  "start": "1981 (operating; lifetime extension toward 50-60 years under review, no scheduled closure)",
  "horizonYear": 2025,
  "coords": [
   47.72,
   1.579
  ],
  "desc": "EDF nuclear site with 2 x 915 MW PWR; part of the fleet of 56 older reactors on 18 sites (net MW approximate).",
  "reactors": 2,
  "reactorType": "PWR",
  "vendor": "Framatome",
  "nucStatus": "operating",
  "onlineYear": 1981,
  "closureYear": null,
  "closureNote": "No scheduled closure",
  "closures": []
 },
 {
  "id": "fr-nuclear-tricastin",
  "name": "Tricastin (FR)",
  "country": "FR",
  "type": "nuclear",
  "power": "3,660 MW (4 x 915 MW PWR)",
  "powerMw": 3660,
  "capacity": "4 x 915 MW PWR",
  "investor": "EDF",
  "start": "1980-1981 (operating; lifetime extension toward 50-60 years under review, no scheduled closure)",
  "horizonYear": 2025,
  "coords": [
   44.33,
   4.732
  ],
  "desc": "EDF nuclear site with 4 x 915 MW PWR; part of the fleet of 56 older reactors on 18 sites (net MW approximate).",
  "reactors": 4,
  "reactorType": "PWR",
  "vendor": "Framatome",
  "nucStatus": "operating",
  "onlineYear": 1980,
  "closureYear": null,
  "closureNote": "No scheduled closure",
  "closures": []
 },
 {
  "id": "fr-nuclear-flamanville-3",
  "name": "Flamanville 3 EPR (FR)",
  "country": "FR",
  "type": "nuclear",
  "power": "1,620 MW (1 EPR reactor)",
  "powerMw": 1620,
  "capacity": "1 EPR reactor",
  "investor": "EDF",
  "start": "2024 grid connection; reached 100% power Dec 2025 (operating)",
  "horizonYear": 2025,
  "coords": [
   49.536,
   -1.882
  ],
  "desc": "First EPR in France after a long delay; fully operating since late 2025 (57th reactor).",
  "reactors": 1,
  "reactorType": "EPR",
  "vendor": "Framatome",
  "nucStatus": "operating",
  "onlineYear": 2024,
  "closureYear": null,
  "closureNote": "No scheduled closure",
  "closures": []
 },
 {
  "id": "fr-nuclear-penly-epr2",
  "name": "Penly EPR2 (FR)",
  "country": "FR",
  "type": "nuclear",
  "power": "3,340 MW (2 x EPR2)",
  "powerMw": 3340,
  "capacity": "2 x EPR2",
  "investor": "EDF",
  "start": "First unit 2038 (EDF FID 10 Dec 2026; EU state-aid approval pending)",
  "horizonYear": 2036,
  "coords": [
   49.98,
   1.215
  ],
  "desc": "First pair of the six-reactor EPR2 programme (Penly, Gravelines, Bugey); horizonYear capped at 2036 though first unit is officially 2038.",
  "reactors": 2,
  "reactorType": "EPR2",
  "vendor": "Framatome",
  "nucStatus": "planned",
  "onlineYear": 2038,
  "closureYear": null,
  "closureNote": "New build",
  "closures": []
 },
 {
  "id": "fr-nuclear-gravelines-epr2",
  "name": "Gravelines EPR2 (FR)",
  "country": "FR",
  "type": "nuclear",
  "power": "3,340 MW (2 x EPR2)",
  "powerMw": 3340,
  "capacity": "2 x EPR2",
  "investor": "EDF",
  "start": "~2040 (approx.; FID 10 Dec 2026)",
  "horizonYear": 2036,
  "coords": [
   51.02,
   2.14
  ],
  "desc": "Second EPR2 pair; commissioning after Penly at 12-18 month intervals per EDF; date approximate.",
  "reactors": 2,
  "reactorType": "EPR2",
  "vendor": "Framatome",
  "nucStatus": "planned",
  "onlineYear": 2040,
  "closureYear": null,
  "closureNote": "New build",
  "closures": []
 },
 {
  "id": "fr-nuclear-bugey-epr2",
  "name": "Bugey EPR2 (FR)",
  "country": "FR",
  "type": "nuclear",
  "power": "3,340 MW (2 x EPR2)",
  "powerMw": 3340,
  "capacity": "2 x EPR2",
  "investor": "EDF",
  "start": "~2042 (approx.; FID 10 Dec 2026)",
  "horizonYear": 2036,
  "coords": [
   45.8,
   5.27
  ],
  "desc": "Third EPR2 pair; phase 2 (Chinon, Nogent, Creys-Mepieu, Blayais) targets FID around 2030.",
  "reactors": 2,
  "reactorType": "EPR2",
  "vendor": "Framatome",
  "nucStatus": "planned",
  "onlineYear": 2042,
  "closureYear": null,
  "closureNote": "New build",
  "closures": []
 },
 {
  "id": "bg-nuclear-kozloduy-5-6",
  "type": "nuclear",
  "country": "BG",
  "name": "Kozloduy 5 and 6 (BG)",
  "power": "2,000 MW (2x VVER-1000)",
  "powerMw": 2000,
  "capacity": "2 VVER-1000 reactors",
  "investor": "Kozloduy NPP (state-owned, BEH)",
  "start": "Operating (1987/1991); licences extended, further extension sought",
  "horizonYear": 2025,
  "coords": [
   43.746,
   23.771
  ],
  "desc": "Bulgaria's only nuclear plant; about a third of national electricity. Exact licence end dates were not verified in my searches (older sources: 2037 and 2039 after extension).",
  "reactors": 2,
  "reactorType": "VVER-1000",
  "vendor": "Rosatom",
  "nucStatus": "operating",
  "onlineYear": 1987,
  "closureYear": null,
  "closureNote": "Licences renewable in 10-year steps; no closure date set",
  "closures": []
 },
 {
  "id": "bg-nuclear-kozloduy-7-8",
  "type": "nuclear",
  "country": "BG",
  "name": "Kozloduy 7 and 8 (BG)",
  "power": "2,300 MW (2x AP1000)",
  "powerMw": 2300,
  "capacity": "2 AP1000 reactors",
  "investor": "Kozloduy NPP-New Build (BEH)",
  "start": "2038 / 2039 (planned; schedule slipped from 2035/2037)",
  "horizonYear": 2036,
  "coords": [
   43.742,
   23.775
  ],
  "desc": "Westinghouse AP1000 with Hyundai E&C as engineering partner (ESC+ contract 11 Dec 2026); EPC contract still unsigned and start of construction now around 2031. Horizon capped at 2036 for the model but real COD is 2038-39.",
  "reactors": 2,
  "reactorType": "AP1000",
  "vendor": "Westinghouse",
  "nucStatus": "planned",
  "onlineYear": 2038,
  "closureYear": null,
  "closureNote": "New build",
  "closures": []
 },
 {
  "id": "hr-nuclear-krsko",
  "type": "nuclear",
  "country": "SI",
  "name": "Krško (SI, half owned by HR)",
  "power": "696 MW net (348 MW Croatian share)",
  "powerMw": 696,
  "capacity": "1 PWR (Westinghouse), 50% HEP / 50% GEN energija",
  "investor": "HEP (Croatia) and GEN energija (Slovenia)",
  "start": "Operating since 1983; life extension to ~2043 reported",
  "horizonYear": 2025,
  "coords": [
   45.938,
   15.516
  ],
  "desc": "Located in Slovenia; Croatia receives half of output by contract. Slovenia's JEK2 (second unit) is at planning stage with FID not before 2028-29, and Croatia is not a partner.",
  "reactors": 1,
  "reactorType": "PWR",
  "vendor": "Westinghouse",
  "nucStatus": "operating",
  "onlineYear": 1981,
  "closureYear": 2043,
  "closureNote": "Operation to 2043",
  "closures": []
 },
 {
  "id": "hu-nuclear-paks-1",
  "country": "HU",
  "name": "Paks I (HU)",
  "type": "nuclear",
  "power": "1,916 MW (4x VVER-440)",
  "powerMw": 1916,
  "capacity": "4 VVER-440 reactors",
  "investor": "MVM Paks Nuclear Power Plant",
  "start": "Operating since 1982-87; lifetime extended to 2052-2057",
  "horizonYear": 2025,
  "coords": [
   46.573,
   18.854
  ],
  "desc": "Provides roughly half of Hungarian electricity; about 16 TWh a year. New government has ordered a review of the extension and Paks II contracts.",
  "reactors": 4,
  "reactorType": "VVER-440",
  "vendor": "Rosatom",
  "nucStatus": "operating",
  "onlineYear": 1982,
  "closureYear": 2057,
  "closureNote": "Extended to 2052-2057",
  "closures": []
 },
 {
  "id": "hu-nuclear-paks-2",
  "country": "HU",
  "name": "Paks II (HU)",
  "type": "nuclear",
  "power": "2,400 MW (2x VVER-1200)",
  "powerMw": 2400,
  "capacity": "2 VVER-1200 reactors",
  "investor": "Paks II Ltd. (Hungarian state) / Rosatom",
  "start": "2026 first concrete (under construction); ~2033-2036 operation, may slip",
  "horizonYear": 2034,
  "coords": [
   46.572,
   18.858
  ],
  "desc": "Rosatom-built units 5-6; first concrete Feb 2026. The Magyar government is auditing the project (result expected after end 2026), so the schedule is uncertain.",
  "reactors": 2,
  "reactorType": "VVER-1200",
  "vendor": "Rosatom",
  "nucStatus": "construction",
  "onlineYear": 2034,
  "closureYear": null,
  "closureNote": "Government audit; schedule uncertain",
  "closures": []
 },
 {
  "id": "ro-nuclear-cernavoda-1-2",
  "country": "RO",
  "name": "Cernavoda 1-2 (RO)",
  "type": "nuclear",
  "power": "1,300 MW (2x CANDU-6)",
  "powerMw": 1300,
  "capacity": "2 CANDU-6 reactors",
  "investor": "Nuclearelectrica (SNN)",
  "start": "Operating since 1996 and 2007; Unit 1 refurbishment planned 2027-2029",
  "horizonYear": 2025,
  "coords": [
   44.32,
   28.06
  ],
  "desc": "Provide about 18-20% of Romanian electricity (~11 TWh). Unit 1 life-extension refurbishment will take it out for roughly 2-3 years later this decade (timing not final).",
  "reactors": 2,
  "reactorType": "CANDU",
  "vendor": "AECL",
  "nucStatus": "operating",
  "onlineYear": 1996,
  "closureYear": null,
  "closureNote": "Unit 1 refurbishment outage about 2027-2029 (temporary)",
  "closures": []
 },
 {
  "id": "ro-nuclear-cernavoda-3",
  "country": "RO",
  "name": "Cernavoda 3 (RO)",
  "type": "nuclear",
  "power": "720 MW (CANDU-6)",
  "powerMw": 720,
  "capacity": "CANDU-6 reactor (completion)",
  "investor": "EnergoNuclear (SNN) with Fluor, AtkinsRealis, Ansaldo, Sargent & Lundy",
  "start": "Official target 2030; independent view mid-2030s",
  "horizonYear": 2032,
  "coords": [
   44.325,
   28.06
  ],
  "desc": "Completion of Cold-Standby unit, ~EUR 7bn for units 3-4 with US, Canadian and Italian financing. WNO calls 2030 very unlikely; we use 2032.",
  "reactors": 1,
  "reactorType": "CANDU",
  "vendor": "AECL / Candu",
  "nucStatus": "planned",
  "onlineYear": 2032,
  "closureYear": null,
  "closureNote": "Official 2030-31 seen as very unlikely",
  "closures": []
 },
 {
  "id": "ro-nuclear-cernavoda-4",
  "country": "RO",
  "name": "Cernavoda 4 (RO)",
  "type": "nuclear",
  "power": "720 MW (CANDU-6)",
  "powerMw": 720,
  "capacity": "CANDU-6 reactor (completion)",
  "investor": "EnergoNuclear (SNN)",
  "start": "Official target 2031; independent view mid-2030s",
  "horizonYear": 2033,
  "coords": [
   44.322,
   28.065
  ],
  "desc": "Second completion unit, about one year after Unit 3 per plan.",
  "reactors": 1,
  "reactorType": "CANDU",
  "vendor": "AECL / Candu",
  "nucStatus": "planned",
  "onlineYear": 2033,
  "closureYear": null,
  "closureNote": "Official 2030-31 seen as very unlikely",
  "closures": []
 },
 {
  "id": "ro-nuclear-doicesti-smr",
  "country": "RO",
  "name": "Doicesti NuScale SMR (RO)",
  "type": "nuclear",
  "power": "462 MW (6x NuScale)",
  "powerMw": 462,
  "capacity": "6 NuScale modules (6x77 MWe)",
  "investor": "RoPower Nuclear (SNN / Nova Power & Gas)",
  "start": "2033-2034 (planned; conditional FID)",
  "horizonYear": 2034,
  "coords": [
   44.98,
   25.42
  ],
  "desc": "SMR project on the former Doicesti coal site with a conditional investment decision for NuScale. December 2026 reports say Romania is restarting the technology search, so vendor and timing are uncertain.",
  "reactors": 6,
  "reactorType": "SMR NuScale VOYGR",
  "vendor": "NuScale",
  "nucStatus": "proposed",
  "onlineYear": 2034,
  "closureYear": null,
  "closureNote": "Dec 2026 headlines: Romania to restart technology search; project in doubt",
  "closures": []
 },
 {
  "id": "cz-nuclear-dukovany",
  "country": "CZ",
  "name": "Dukovany (CZ)",
  "type": "nuclear",
  "power": "2,040 MW (4x VVER-440)",
  "powerMw": 2040,
  "capacity": "4 VVER-440 reactors",
  "investor": "CEZ",
  "start": "Operating since 1985-87; operation planned to ~2045-2047",
  "horizonYear": 2025,
  "coords": [
   49.085,
   16.15
  ],
  "desc": "About 15 TWh a year; to be replaced by new Dukovany II units.",
  "reactors": 4,
  "reactorType": "VVER-440",
  "vendor": "Rosatom",
  "nucStatus": "operating",
  "onlineYear": 1985,
  "closureYear": 2047,
  "closureNote": "Operation planned to about 2045-2047",
  "closures": []
 },
 {
  "id": "cz-nuclear-temelin",
  "country": "CZ",
  "name": "Temelin (CZ)",
  "type": "nuclear",
  "power": "2,172 MW (2x VVER-1000)",
  "powerMw": 2172,
  "capacity": "2 VVER-1000 reactors",
  "investor": "CEZ",
  "start": "Operating since 2000/2002; planned to 2060s",
  "horizonYear": 2025,
  "coords": [
   49.18,
   14.37
  ],
  "desc": "Largest Czech power plant, ~15-16 TWh a year.",
  "reactors": 2,
  "reactorType": "VVER-1000",
  "vendor": "Rosatom",
  "nucStatus": "operating",
  "onlineYear": 2000,
  "closureYear": null,
  "closureNote": "Planned into the 2060s",
  "closures": []
 },
 {
  "id": "cz-nuclear-dukovany-2",
  "country": "CZ",
  "name": "Dukovany II (KHNP) (CZ)",
  "type": "nuclear",
  "power": "~2,000 MW (2x APR1000)",
  "powerMw": 2000,
  "capacity": "2 APR1000 reactors",
  "investor": "EDU II (CEZ / Czech state) with KHNP",
  "start": "Contract signed Jun 2025; construction start target 2029; operation ~2036-2038",
  "horizonYear": 2036,
  "coords": [
   49.087,
   16.14
  ],
  "desc": "About USD 18bn; KHNP ended talks with Daewoo E&C/Doosan in Oct 2026 and seeks a new construction contractor. Schedule risk is high.",
  "reactors": 2,
  "reactorType": "APR1000",
  "vendor": "KHNP",
  "nucStatus": "planned",
  "onlineYear": 2036,
  "closureYear": null,
  "closureNote": "New build",
  "closures": []
 },
 {
  "id": "cz-nuclear-temelin-smr",
  "country": "CZ",
  "name": "Temelin SMR (Rolls-Royce SMR) (CZ)",
  "type": "nuclear",
  "power": "~470 MW (1 unit)",
  "powerMw": 470,
  "capacity": "First Rolls-Royce SMR unit (up to 3 GW programme)",
  "investor": "CEZ with Rolls-Royce SMR",
  "start": "Mid-2030s (planned)",
  "horizonYear": 2035,
  "coords": [
   49.182,
   14.38
  ],
  "desc": "CEZ plans SMRs at Temelin and other coal sites; the first unit date is indicative only and no construction decision yet.",
  "reactors": 1,
  "reactorType": "SMR Rolls-Royce",
  "vendor": "Rolls-Royce SMR",
  "nucStatus": "planned",
  "onlineYear": 2035,
  "closureYear": null,
  "closureNote": "Early works contract April 2026; no FID",
  "closures": []
 },
 {
  "id": "cz-nuclear-temelin-3-4",
  "country": "CZ",
  "name": "Temelin 3-4 (KHNP option) (CZ)",
  "type": "nuclear",
  "power": "~2,000 MW (option)",
  "powerMw": 2000,
  "capacity": "2 large reactors (option, not decided)",
  "investor": "CEZ / Czech state",
  "start": "Option only; no decision before ~2031",
  "horizonYear": 2036,
  "coords": [
   49.178,
   14.365
  ],
  "desc": "KHNP said it would build two more units at Temelin if Prague decides within five years; no government decision exists, so treat as speculative.",
  "reactors": 2,
  "reactorType": "PWR (option)",
  "vendor": null,
  "nucStatus": "proposed",
  "onlineYear": 2040,
  "closureYear": null,
  "closureNote": "Option only",
  "closures": []
 },
 {
  "id": "sk-nuclear-bohunice-v2",
  "country": "SK",
  "name": "Bohunice V2 (SK)",
  "type": "nuclear",
  "power": "1,010 MW (2x VVER-440)",
  "powerMw": 1010,
  "capacity": "2 VVER-440/213 reactors",
  "investor": "Slovenske elektrarne (Enel/EPH)",
  "start": "Operating since 1984-85; extended to ~2045-2047",
  "horizonYear": 2025,
  "coords": [
   48.495,
   17.68
  ],
  "desc": "Roughly 8 TWh a year; V1 was shut down in 2006-2008.",
  "reactors": 2,
  "reactorType": "VVER-440",
  "vendor": "Rosatom",
  "nucStatus": "operating",
  "onlineYear": 1984,
  "closureYear": 2047,
  "closureNote": "Extended to about 2045-2047",
  "closures": []
 },
 {
  "id": "sk-nuclear-mochovce-1-3",
  "country": "SK",
  "name": "Mochovce 1-3 (SK)",
  "type": "nuclear",
  "power": "1,413 MW (3x VVER-440)",
  "powerMw": 1413,
  "capacity": "3 VVER-440/213 reactors",
  "investor": "Slovenske elektrarne",
  "start": "Units 1-2 operating since 1998/2000; unit 3 since 2023",
  "horizonYear": 2025,
  "coords": [
   48.264,
   18.456
  ],
  "desc": "Together with Bohunice supply about 60% of Slovak electricity.",
  "reactors": 3,
  "reactorType": "VVER-440",
  "vendor": "Rosatom",
  "nucStatus": "operating",
  "onlineYear": 1998,
  "closureYear": null,
  "closureNote": "No date set",
  "closures": []
 },
 {
  "id": "sk-nuclear-mochovce-4",
  "country": "SK",
  "name": "Mochovce 4 (SK)",
  "type": "nuclear",
  "power": "471 MW (VVER-440)",
  "powerMw": 471,
  "capacity": "VVER-440/213 reactor",
  "investor": "Slovenske elektrarne",
  "start": "2026 (commissioning: criticality Aug 2026; grid sync Oct 2026; commercial operation expected late 2026/early 2027)",
  "horizonYear": 2026,
  "coords": [
   48.266,
   18.458
  ],
  "desc": "Last Mochovce unit; power ascension in progress, sources differ on the exact commercial-operation date.",
  "reactors": 1,
  "reactorType": "VVER-440",
  "vendor": "Rosatom",
  "nucStatus": "operating",
  "onlineYear": 2026,
  "closureYear": null,
  "closureNote": "Newly commissioned",
  "closures": []
 },
 {
  "id": "sk-nuclear-bohunice-new",
  "country": "SK",
  "name": "Bohunice new unit (AP1000) (SK)",
  "type": "nuclear",
  "power": "~1,100 MW (AP1000)",
  "powerMw": 1100,
  "capacity": "1 AP1000 reactor (planned)",
  "investor": "JAVYS / Slovak state with Westinghouse",
  "start": "FEED study 2026; siting permit 2024; operation ~mid 2030s-2040 (approximate)",
  "horizonYear": 2036,
  "coords": [
   48.49,
   17.675
  ],
  "desc": "Intergovernmental agreement with the US signed Jan 2026; Westinghouse prepares front-end engineering; no construction decision yet.",
  "reactors": 1,
  "reactorType": "AP1000",
  "vendor": "Westinghouse",
  "nucStatus": "proposed",
  "onlineYear": 2040,
  "closureYear": null,
  "closureNote": "No construction decision",
  "closures": []
 },
 {
  "id": "ch-nuclear-beznau",
  "type": "nuclear",
  "country": "CH",
  "name": "Beznau 1 and 2 (CH)",
  "power": "730 MW (2x PWR)",
  "powerMw": 730,
  "capacity": "2 PWR reactors",
  "investor": "Axpo",
  "start": "Operating (1969/1971); closure unit 2 in 2032, unit 1 in 2033",
  "horizonYear": 2025,
  "coords": [
   47.552,
   8.228
  ],
  "desc": "Among the world's oldest operating reactors; Axpo's announced 2032/2033 closure dates were not re-checked in this round. Summer 2026 heat forced outages."
 },
 {
  "id": "ch-nuclear-goesgen",
  "type": "nuclear",
  "country": "CH",
  "name": "Gosgen (CH)",
  "power": "1,010 MW (PWR)",
  "powerMw": 1010,
  "capacity": "1 PWR reactor",
  "investor": "Kernkraftwerk Gosgen-Daniken (Alpiq, Axpo and others)",
  "start": "Operating (1979); no fixed closure date",
  "horizonYear": 2025,
  "coords": [
   47.366,
   7.967
  ],
  "desc": "Restart approved March 2026 after a roughly ten-month outage; 80-year operation is being assessed as feasible."
 },
 {
  "id": "ch-nuclear-leibstadt",
  "type": "nuclear",
  "country": "CH",
  "name": "Leibstadt (CH)",
  "power": "1,230 MW (BWR)",
  "powerMw": 1230,
  "capacity": "1 BWR reactor",
  "investor": "Kernkraftwerk Leibstadt AG (Axpo, Alpiq, BKW and others)",
  "start": "Operating (1984); no fixed closure date",
  "horizonYear": 2025,
  "coords": [
   47.601,
   8.185
  ],
  "desc": "Largest Swiss reactor. Parliament voted in June 2026 to lift the new-build ban, but no new reactor project exists."
 },
 {
  "id": "si-nuclear-jek2",
  "type": "nuclear",
  "country": "SI",
  "name": "JEK2 (SI)",
  "power": "about 1,000-1,650 MW (1 reactor, not chosen)",
  "powerMw": 1200,
  "capacity": "1 reactor (AP1000 or EPR/EPR1200)",
  "investor": "GEN Energija (state)",
  "start": "2040s (planned; FID expected about 2028-2029)",
  "horizonYear": 2036,
  "coords": [
   45.94,
   15.52
  ],
  "desc": "Second Krsko unit; vendor and size not chosen (MW is a placeholder) and the referendum timetable is uncertain after the 2026 government change.",
  "onlineYear": 2040
 },
 {
  "id": "tr-nuclear-akkuyu",
  "country": "TR",
  "name": "Akkuyu NPP (TR)",
  "power": "4,800 MW (4x VVER-1200)",
  "powerMw": 4800,
  "investor": "Akkuyu Nuclear (Rosatom)",
  "start": "2027 (Unit 1, under construction; Units 2-4 about one per year after)",
  "horizonYear": 2027,
  "coords": [
   36.144,
   33.541
  ],
  "desc": "Turkey's first nuclear plant. As of 21 December 2026 loading of real fuel at Unit 1 had not been confirmed; Rosatom projects first grid power in early 2027, after repeated delays.",
  "type": "nuclear",
  "capacity": "4 VVER-1200 reactors",
  "reactors": 4,
  "reactorType": "VVER-1200",
  "vendor": "Rosatom",
  "nucStatus": "construction",
  "onlineYear": 2027,
  "closureYear": null,
  "closureNote": "New build; no closure",
  "closures": []
 },
 {
  "id": "tr-nuclear-sinop",
  "country": "TR",
  "name": "Sinop NPP (TR)",
  "power": "about 4,800 MW",
  "powerMw": 4800,
  "investor": "TÜNAŞ (state); Korean partners sought",
  "start": "About 2035 (planned; no construction contract)",
  "horizonYear": 2035,
  "coords": [
   42.09,
   34.96
  ],
  "desc": "Korea and Turkey signed a financing cooperation MOU for Sinop in November 2026. Size is not fixed (4,800 MW and 4x1,400 MW both reported); location approximate.",
  "type": "nuclear",
  "capacity": "about 4 reactors",
  "reactors": 4,
  "reactorType": "not selected (APR1400 discussed)",
  "vendor": "not selected (KEPCO in talks)",
  "nucStatus": "planned",
  "onlineYear": 2035,
  "closureYear": null,
  "closureNote": "New build; no closure",
  "closures": []
 },
 {
  "id": "tr-nuclear-thrace",
  "country": "TR",
  "name": "Thrace NPP (TR)",
  "power": "about 4,800 MW",
  "powerMw": 4800,
  "investor": "Not selected",
  "start": "2036 or later (proposed)",
  "horizonYear": 2036,
  "coords": [
   41.82,
   27.9
  ],
  "desc": "Third plant proposed in Turkish Thrace (Kırklareli area), discussed mainly with Chinese companies; no agreement. Capacity and marker location are estimates.",
  "type": "nuclear",
  "capacity": "about 4 reactors",
  "reactors": 4,
  "reactorType": "not selected",
  "vendor": "not selected (Chinese firms in talks)",
  "nucStatus": "proposed",
  "onlineYear": 2036,
  "closureYear": null,
  "closureNote": "New build; no closure",
  "closures": []
 },
 {
  "id": "pl-nuclear-lubiatowo",
  "country": "PL",
  "name": "Lubiatowo-Kopalino (PL)",
  "type": "nuclear",
  "power": "3,750 MW",
  "powerMw": 3750,
  "capacity": "3 AP1000 reactors",
  "investor": "Polskie Elektrownie Jądrowe (PEJ)",
  "start": "First unit 2036; licence application March 2026",
  "horizonYear": 2036,
  "coords": [
   54.79,
   17.84
  ],
  "desc": "Poland's first large nuclear plant, on the Baltic coast in Pomerania; units 2-3 follow in 2037-38.",
  "reactors": 3,
  "reactorType": "AP1000",
  "vendor": "Westinghouse",
  "nucStatus": "planned",
  "onlineYear": 2036,
  "closureYear": null,
  "closureNote": "New build",
  "closures": []
 },
 {
  "id": "pl-nuclear-wloclawek-smr",
  "country": "PL",
  "name": "Włocławek SMR (PL)",
  "type": "nuclear",
  "power": "300 MW",
  "powerMw": 300,
  "capacity": "First BWRX-300 (up to 6 units, 1.8 GW)",
  "investor": "OSGE (Orlen / Synthos)",
  "start": "Developer target 2032; mid-2030s more likely",
  "horizonYear": 2034,
  "coords": [
   52.66,
   19.05
  ],
  "desc": "Priority site for Poland's first SMR.",
  "reactors": 1,
  "reactorType": "SMR BWRX-300",
  "vendor": "GE Hitachi",
  "nucStatus": "planned",
  "onlineYear": 2034,
  "closureYear": null,
  "closureNote": "New build",
  "closures": []
 },
 {
  "id": "nl-nuclear-terneuzen",
  "country": "NL",
  "name": "Terneuzen new build (NL)",
  "type": "nuclear",
  "power": "3,000 MW",
  "powerMw": 3000,
  "capacity": "2 large reactors (capacity indicative)",
  "investor": "NEO NL (state)",
  "start": "After 2035 (no firm date)",
  "horizonYear": 2036,
  "coords": [
   51.33,
   3.83
  ],
  "desc": "Cabinet's preferred site (December 2026) for two large reactors; technology not selected and capacity shown is indicative.",
  "reactors": 2,
  "reactorType": "PWR",
  "vendor": null,
  "nucStatus": "planned",
  "onlineYear": 2038,
  "closureYear": null,
  "closureNote": "New build",
  "closures": []
 },
 {
  "id": "uk-nuclear-wylfa-smr",
  "country": "UK",
  "name": "Wylfa SMR (UK)",
  "type": "nuclear",
  "power": "1,410 MW",
  "powerMw": 1410,
  "capacity": "3 Rolls-Royce SMR units",
  "investor": "Great British Energy - Nuclear",
  "start": "Mid-2030s; FID expected 2029",
  "horizonYear": 2035,
  "coords": [
   53.416,
   -4.483
  ],
  "desc": "First UK SMR fleet on Anglesey, expandable to eight units.",
  "reactors": 3,
  "reactorType": "SMR Rolls-Royce",
  "vendor": "Rolls-Royce SMR",
  "nucStatus": "planned",
  "onlineYear": 2035,
  "closureYear": null,
  "closureNote": "New build",
  "closures": []
 },
 {
  "id": "uk-nuclear-hartlepool-xe100",
  "country": "UK",
  "name": "Hartlepool Xe-100 (UK)",
  "type": "nuclear",
  "power": "960 MW",
  "powerMw": 960,
  "capacity": "12 Xe-100 high-temperature reactors",
  "investor": "Centrica / X-energy",
  "start": "Mid-2030s (proposed)",
  "horizonYear": 2035,
  "coords": [
   54.64,
   -1.19
  ],
  "desc": "Advanced reactor proposal accepted into the UK Advanced Nuclear Pipeline; licensing and planning still needed.",
  "reactors": 12,
  "reactorType": "SMR Xe-100",
  "vendor": "X-energy",
  "nucStatus": "proposed",
  "onlineYear": 2035,
  "closureYear": null,
  "closureNote": "New build",
  "closures": []
 },
 {
  "id": "se-nuclear-varo-smr",
  "country": "SE",
  "name": "Värö Peninsula SMR (SE)",
  "type": "nuclear",
  "power": "1,500 MW",
  "powerMw": 1500,
  "capacity": "3 Rolls-Royce SMR units",
  "investor": "Videberg Kraft (Vattenfall / Industrikraft)",
  "start": "Mid-2030s at the earliest",
  "horizonYear": 2035,
  "coords": [
   57.275,
   12.13
  ],
  "desc": "New SMRs next to Ringhals; Rolls-Royce selected June 2026.",
  "reactors": 3,
  "reactorType": "SMR Rolls-Royce",
  "vendor": "Rolls-Royce SMR",
  "nucStatus": "planned",
  "onlineYear": 2035,
  "closureYear": null,
  "closureNote": "New build",
  "closures": []
 },
 {
  "id": "se-nuclear-valdemarsvik",
  "country": "SE",
  "name": "Valdemarsvik SMR campus (SE)",
  "type": "nuclear",
  "power": "1,200 MW",
  "powerMw": 1200,
  "capacity": "1,200-1,600 MW SMR campus",
  "investor": "Kärnfull Next (Studsvik)",
  "start": "Early 2030s (developer target)",
  "horizonYear": 2033,
  "coords": [
   58.2,
   16.6
  ],
  "desc": "Proposed SMR campus; application filed March 2026. Coordinates approximate.",
  "reactors": null,
  "reactorType": "SMR",
  "vendor": null,
  "nucStatus": "proposed",
  "onlineYear": 2033,
  "closureYear": null,
  "closureNote": "New build",
  "closures": []
 },
 {
  "id": "se-nuclear-studsvik",
  "country": "SE",
  "name": "Studsvik Nyköping SMR (SE)",
  "type": "nuclear",
  "power": "600 MW",
  "powerMw": 600,
  "capacity": "600-1,400 MW SMR",
  "investor": "Studsvik",
  "start": "Date not announced (approx. mid-2030s)",
  "horizonYear": 2036,
  "coords": [
   58.77,
   17.38
  ],
  "desc": "State-aid application for SMRs at Studsvik; Studsvik will choose between its two projects.",
  "reactors": null,
  "reactorType": "SMR",
  "vendor": null,
  "nucStatus": "proposed",
  "onlineYear": 2036,
  "closureYear": null,
  "closureNote": "New build",
  "closures": []
 },
 {
  "id": "se-nuclear-norrsundet",
  "country": "SE",
  "name": "Norrsundet SMR (SE)",
  "type": "nuclear",
  "power": "330 MW",
  "powerMw": 330,
  "capacity": "6 SEALER 55 MW reactors",
  "investor": "Blykalla",
  "start": "Date not announced (approx. mid-2030s)",
  "horizonYear": 2036,
  "coords": [
   60.93,
   17.14
  ],
  "desc": "Lead-cooled SMR plant proposal near Gävle; state-financing application filed.",
  "reactors": 6,
  "reactorType": "SMR SEALER (lead-cooled)",
  "vendor": "Blykalla",
  "nucStatus": "proposed",
  "onlineYear": 2036,
  "closureYear": null,
  "closureNote": "New build",
  "closures": []
 },
 {
  "id": "ee-nuclear-fermi",
  "country": "BALT",
  "name": "Fermi Energia SMR (EE)",
  "type": "nuclear",
  "power": "600 MW",
  "powerMw": 600,
  "capacity": "2 BWRX-300 units",
  "investor": "Fermi Energia",
  "start": "First unit end-2035 (target)",
  "horizonYear": 2035,
  "coords": [
   59.45,
   26.9
  ],
  "desc": "Site not yet final (planning process narrowing sites in north-east Estonia); coordinates approximate.",
  "reactors": 2,
  "reactorType": "SMR BWRX-300",
  "vendor": "GE Hitachi",
  "nucStatus": "proposed",
  "onlineYear": 2035,
  "closureYear": null,
  "closureNote": "New build",
  "closures": []
 },
 {
  "id": "cz-nuclear-tusimice",
  "country": "CZ",
  "name": "Tušimice SMR (CZ)",
  "type": "nuclear",
  "power": "470 MW",
  "powerMw": 470,
  "capacity": "Rolls-Royce SMR (first unit shown)",
  "investor": "ČEZ",
  "start": "Mid/late 2030s (approximate)",
  "horizonYear": 2036,
  "coords": [
   50.38,
   13.33
  ],
  "desc": "Site added in 2026 for preparatory work on Rolls-Royce SMRs; no investment decision.",
  "reactors": 1,
  "reactorType": "SMR Rolls-Royce",
  "vendor": "Rolls-Royce SMR",
  "nucStatus": "proposed",
  "onlineYear": 2036,
  "closureYear": null,
  "closureNote": "New build",
  "closures": []
 },
 {
  "id": "cz-nuclear-detmarovice",
  "country": "CZ",
  "name": "Dětmarovice SMR (CZ)",
  "type": "nuclear",
  "power": "470 MW",
  "powerMw": 470,
  "capacity": "Rolls-Royce SMR (first unit shown)",
  "investor": "ČEZ",
  "start": "Mid/late 2030s (approximate)",
  "horizonYear": 2036,
  "coords": [
   49.92,
   18.47
  ],
  "desc": "Site added in 2026 for preparatory work on Rolls-Royce SMRs; no investment decision.",
  "reactors": 1,
  "reactorType": "SMR Rolls-Royce",
  "vendor": "Rolls-Royce SMR",
  "nucStatus": "proposed",
  "onlineYear": 2036,
  "closureYear": null,
  "closureNote": "New build",
  "closures": []
 },
 {
  "id": "no-nuclear-aure-heim",
  "country": "NO",
  "name": "Aure-Heim SMR (NO)",
  "type": "nuclear",
  "power": "1,500 MW",
  "powerMw": 1500,
  "capacity": "SMR plant up to 1,500 MW",
  "investor": "Norsk Kjernekraft",
  "start": "No firm date (mid-2030s or later)",
  "horizonYear": 2036,
  "coords": [
   63.35,
   8.65
  ],
  "desc": "Impact assessment programme approved for Taftøy industrial park. Coordinates approximate.",
  "reactors": null,
  "reactorType": "SMR",
  "vendor": null,
  "nucStatus": "proposed",
  "onlineYear": 2036,
  "closureYear": null,
  "closureNote": "New build",
  "closures": []
 },
 {
  "id": "no-nuclear-halden",
  "country": "NO",
  "name": "Halden SMR (NO)",
  "type": "nuclear",
  "power": "1,200 MW",
  "powerMw": 1200,
  "capacity": "SMR plant, about 1,200 MW studied",
  "investor": "Halden Kjernekraft",
  "start": "No firm date",
  "horizonYear": 2036,
  "coords": [
   59.14,
   11.55
  ],
  "desc": "Proposed SMR site near Femsjøen; early study stage.",
  "reactors": null,
  "reactorType": "SMR",
  "vendor": null,
  "nucStatus": "proposed",
  "onlineYear": 2036,
  "closureYear": null,
  "closureNote": "New build",
  "closures": []
 }
]);
GAS_PLANTS.push(...[
 {
  "id": "es-gas-arcos",
  "fuel": "Natural gas (CCGT)",
  "name": "Arcos de la Frontera (ES)",
  "power": "1,612 MW",
  "powerMw": 1612,
  "investor": "Iberdrola",
  "start": "2005 (operating)",
  "horizonYear": 2025,
  "coords": [
   36.7,
   -5.78
  ],
  "desc": "Largest CCGT in Spain per a GlobalData-based listing; located in Cadiz province.",
  "country": "ES"
 },
 {
  "id": "es-gas-cartagena",
  "fuel": "Natural gas (CCGT)",
  "name": "Cartagena / Escombreras (ES)",
  "power": "1,200 MW",
  "powerMw": 1200,
  "investor": "Naturgy",
  "start": "Operating (approx. 2006-2008)",
  "horizonYear": 2025,
  "coords": [
   37.57,
   -0.95
  ],
  "desc": "Three-unit CCGT in the Escombreras port area, Murcia.",
  "country": "ES"
 },
 {
  "id": "es-gas-sagunto",
  "fuel": "Natural gas (CCGT)",
  "name": "Sagunto (ES)",
  "power": "1,200 MW",
  "powerMw": 1200,
  "investor": "Naturgy (ownership approximate)",
  "start": "2007 (operating)",
  "horizonYear": 2025,
  "coords": [
   39.65,
   -0.22
  ],
  "desc": "Three-unit CCGT next to the Sagunto LNG terminal near Valencia.",
  "country": "ES"
 },
 {
  "id": "es-gas-palos",
  "fuel": "Natural gas (CCGT)",
  "name": "Palos de la Frontera (ES)",
  "power": "1,200 MW",
  "powerMw": 1200,
  "investor": "Naturgy",
  "start": "Operating (approx. 2006)",
  "horizonYear": 2025,
  "coords": [
   37.2,
   -6.89
  ],
  "desc": "Three CCGT groups in Huelva; capacity from public company listings, not independently verified.",
  "country": "ES"
 },
 {
  "id": "es-gas-castejon",
  "fuel": "Natural gas (CCGT)",
  "name": "Castejon (ES)",
  "power": "~1,200 MW",
  "powerMw": 1200,
  "investor": "EDP / Naturgy (approximate)",
  "start": "Operating (approx. 2003-2008)",
  "horizonYear": 2025,
  "coords": [
   42.17,
   -1.69
  ],
  "desc": "CCGT complex in Navarre; ownership and exact unit sizes should be confirmed.",
  "country": "ES"
 },
 {
  "id": "es-gas-algeciras",
  "fuel": "Natural gas (CCGT)",
  "name": "Algeciras (ES)",
  "power": "830 MW",
  "powerMw": 830,
  "investor": "Repsol",
  "start": "Operating",
  "horizonYear": 2025,
  "coords": [
   36.17,
   -5.4
  ],
  "desc": "Repsol-reported CCGT at the Gibraltar-area industrial hub.",
  "country": "ES"
 },
 {
  "id": "es-gas-escatron",
  "fuel": "Natural gas (CCGT)",
  "name": "Escatron (ES)",
  "power": "818 MW",
  "powerMw": 818,
  "investor": "Repsol",
  "start": "Operating",
  "horizonYear": 2025,
  "coords": [
   41.29,
   -0.32
  ],
  "desc": "Repsol CCGT in Zaragoza province, figure from Repsol/GlobalData listing.",
  "country": "ES"
 },
 {
  "id": "es-gas-bahia-bizkaia",
  "fuel": "Natural gas (CCGT)",
  "name": "Bahia de Bizkaia / Zierbena (ES)",
  "power": "~800 MW",
  "powerMw": 800,
  "investor": "BBE (Bahia de Bizkaia Electricidad: Repsol, EVE and others)",
  "start": "Operating (since 2003)",
  "horizonYear": 2025,
  "coords": [
   43.35,
   -3.08
  ],
  "desc": "CCGT beside the Bilbao LNG terminal.",
  "country": "ES"
 },
 {
  "id": "es-gas-aboño",
  "fuel": "Natural gas (converted coal unit)",
  "name": "Aboño 2 (ES)",
  "power": "536 MW",
  "powerMw": 536,
  "investor": "EDP",
  "start": "Converted to gas July 2025 (operating)",
  "horizonYear": 2025,
  "coords": [
   43.57,
   -5.72
  ],
  "desc": "Former coal unit converted to run on natural gas; Aboño 1 remains coal pending closure.",
  "country": "ES"
 },
 {
  "id": "it-gas-torrevaldaliga-sud",
  "fuel": "Natural gas (CCGT)",
  "name": "Torrevaldaliga Sud (IT)",
  "power": "~1,140 MW",
  "powerMw": 1140,
  "investor": "Tirreno Power (sources vary on ownership)",
  "start": "Operating",
  "horizonYear": 2025,
  "coords": [
   42.1,
   11.76
  ],
  "desc": "Large CCGT at Civitavecchia; databases give 1,140-1,390 MW depending on definition.",
  "country": "IT"
 },
 {
  "id": "it-gas-ferrera-erbognone",
  "fuel": "Natural gas (CCGT)",
  "name": "Ferrera Erbognone (IT)",
  "power": "~1,030 MW",
  "powerMw": 1030,
  "investor": "Eni (Enipower)",
  "start": "Operating",
  "horizonYear": 2025,
  "coords": [
   45.1,
   8.77
  ],
  "desc": "Three combined-cycle units (2x390 MW + 250 MW) in Lombardy.",
  "country": "IT"
 },
 {
  "id": "it-gas-la-casella",
  "fuel": "Natural gas (CCGT)",
  "name": "La Casella (IT)",
  "power": "~1,500 MW",
  "powerMw": 1500,
  "investor": "Enel",
  "start": "Operating",
  "horizonYear": 2025,
  "coords": [
   45.05,
   9.43
  ],
  "desc": "Enel CCGT near Piacenza; capacity differs between sources (about 1,520 MW).",
  "country": "IT"
 },
 {
  "id": "it-gas-brindisi-sud-conversion",
  "fuel": "Natural gas (planned coal-to-gas conversion)",
  "name": "Brindisi Sud gas conversion (IT)",
  "power": "840 MW (plan)",
  "powerMw": 840,
  "investor": "Enel",
  "start": "2029-2030 (planned; not confirmed, Enel said in 2022 it would not proceed)",
  "horizonYear": 2030,
  "coords": [
   40.55,
   18.03
  ],
  "desc": "Replaces the coal units with one gas turbine first in open cycle then combined cycle; earlier plan was 1,680 MW, later cut to 840 MW. Status unclear.",
  "country": "IT"
 },
 {
  "id": "it-gas-torrevaldaliga-nord-conversion",
  "fuel": "Natural gas (planned coal-to-gas conversion)",
  "name": "Torrevaldaliga Nord gas conversion (IT)",
  "power": "~1,100 MW (assumed)",
  "powerMw": 1100,
  "investor": "Enel",
  "start": "2030 (planned; not authorised in final form)",
  "horizonYear": 2030,
  "coords": [
   42.11,
   11.77
  ],
  "desc": "Planned 1+1 CCGT replacing the coal units; size is an estimate and the minister said in May 2026 conversion projects could start.",
  "country": "IT"
 },
 {
  "id": "fr-gas-bouchain",
  "name": "Bouchain (FR)",
  "country": "FR",
  "fuel": "Natural gas (CCGT)",
  "power": "605 MW",
  "powerMw": 605,
  "investor": "EDF",
  "start": "2016 (operating)",
  "horizonYear": 2025,
  "coords": [
   50.29,
   3.3
  ],
  "desc": "EDF's Bouchain CCGT, one of France's most efficient gas plants."
 },
 {
  "id": "fr-gas-martigues",
  "name": "Martigues-Ponteau (FR)",
  "country": "FR",
  "fuel": "Natural gas (CCGT)",
  "power": "930 MW",
  "powerMw": 930,
  "investor": "EDF",
  "start": "Operating (CCGT since 2011)",
  "horizonYear": 2025,
  "coords": [
   43.38,
   5.03
  ],
  "desc": "Two-unit EDF CCGT (2 x 465 MW) at Martigues, commissioned 2012 per EDF."
 },
 {
  "id": "fr-gas-montoir",
  "name": "Montoir-de-Bretagne (FR)",
  "country": "FR",
  "fuel": "Natural gas (CCGT)",
  "power": "435 MW",
  "powerMw": 435,
  "investor": "Engie / TotalEnergies (owner disputed in sources)",
  "start": "2012 (operating)",
  "horizonYear": 2025,
  "coords": [
   47.31,
   -2.15
  ],
  "desc": "CCGT beside the Montoir LNG terminal; OpenInfraMap lists 435-446 MW with Engie as operator, so ownership and exact MW are uncertain."
 },
 {
  "id": "fr-gas-blenod",
  "name": "Blenod (FR)",
  "country": "FR",
  "fuel": "Natural gas (CCGT)",
  "power": "430 MW",
  "powerMw": 430,
  "investor": "EDF",
  "start": "2012 (operating)",
  "horizonYear": 2025,
  "coords": [
   48.9,
   6.03
  ],
  "desc": "EDF CCGT in Lorraine, commissioned 2011 (EDF press kit 2026 gives 430 MW). First-pass owner TotalEnergies was wrong."
 },
 {
  "id": "fr-gas-landivisiau",
  "name": "Landivisiau (FR)",
  "country": "FR",
  "fuel": "Natural gas (CCGT)",
  "power": "446 MW",
  "powerMw": 446,
  "investor": "TotalEnergies",
  "start": "2022 (operating)",
  "horizonYear": 2025,
  "coords": [
   48.52,
   -4.07
  ],
  "desc": "Brittany CCGT built for regional supply security, operated by TotalEnergies; published MW range about 422-514 MW (sources conflict)."
 },
 {
  "id": "fr-gas-saint-avold-gas",
  "name": "Saint-Avold Emile Huchet conversion (FR)",
  "country": "FR",
  "fuel": "Natural gas (CCGT/conversion)",
  "power": "600 MW",
  "powerMw": 600,
  "investor": "GazelEnergie",
  "start": "2027 (planned conversion from coal; approximate)",
  "horizonYear": 2027,
  "coords": [
   49.1,
   6.7
  ],
  "desc": "Planned switch of the last coal unit to gas after biomass option was dropped; capacity approximate."
 },
 {
  "id": "pt-gas-ribatejo",
  "name": "Ribatejo / Carregado (PT)",
  "country": "PT",
  "fuel": "Natural gas (CCGT)",
  "power": "1,176 MW",
  "powerMw": 1176,
  "investor": "EDP",
  "start": "2004-2005 (operating)",
  "horizonYear": 2025,
  "coords": [
   39.01,
   -8.99
  ],
  "desc": "Largest Portuguese CCGT; capacity from memory."
 },
 {
  "id": "pt-gas-tapada-do-outeiro",
  "name": "Tapada do Outeiro (PT)",
  "country": "PT",
  "fuel": "Natural gas (CCGT)",
  "power": "990 MW",
  "powerMw": 990,
  "investor": "Turbogas (owners not verified)",
  "start": "1998-1999 (operating)",
  "horizonYear": 2025,
  "coords": [
   41.14,
   -8.5
  ],
  "desc": "Gondomar CCGT; capacity and owner from memory, verify."
 },
 {
  "id": "pt-gas-lares",
  "name": "Lares (PT)",
  "country": "PT",
  "fuel": "Natural gas (CCGT)",
  "power": "863 MW",
  "powerMw": 863,
  "investor": "EDP",
  "start": "2009 (operating)",
  "horizonYear": 2025,
  "coords": [
   40.12,
   -8.83
  ],
  "desc": "Figueira da Foz CCGT."
 },
 {
  "id": "pt-gas-pego-ccgt",
  "name": "Pego CCGT (PT)",
  "country": "PT",
  "fuel": "Natural gas (CCGT)",
  "power": "837 MW",
  "powerMw": 837,
  "investor": "Elecgas (owners not verified)",
  "start": "2010 (operating)",
  "horizonYear": 2025,
  "coords": [
   39.47,
   -8.14
  ],
  "desc": "CCGT next to the closed Pego coal plant; capacity from memory."
 },
 {
  "id": "gr-gas-alumina",
  "country": "GR",
  "name": "Alumina / Metlen Agios Nikolaos CCGT (GR)",
  "fuel": "Natural gas (CCGT)",
  "power": "826 MW",
  "powerMw": 826,
  "investor": "Metlen Energy & Metals",
  "start": "Operating (2023)",
  "horizonYear": 2025,
  "coords": [
   38.36,
   22.68
  ],
  "desc": "Largest CCGT in Greece (Viotia); supplies the Metlen aluminium complex plus grid."
 },
 {
  "id": "gr-gas-megalopolis-v",
  "country": "GR",
  "name": "Megalopolis V (GR)",
  "fuel": "Natural gas (CCGT)",
  "power": "811 MW",
  "powerMw": 811,
  "investor": "PPC (Public Power Corporation)",
  "start": "Operating (2022)",
  "horizonYear": 2025,
  "coords": [
   37.4,
   22.14
  ],
  "desc": "Replaced lignite units in the Peloponnese."
 },
 {
  "id": "gr-gas-lavrio",
  "country": "GR",
  "name": "Lavrio IV/V (GR)",
  "fuel": "Natural gas (CCGT)",
  "power": "560 MW",
  "powerMw": 560,
  "investor": "PPC",
  "start": "Operating",
  "horizonYear": 2025,
  "coords": [
   37.72,
   24.05
  ],
  "desc": "Attica CCGT; capacity approximate."
 },
 {
  "id": "gr-gas-komotini",
  "country": "GR",
  "name": "Komotini CCGT (GR)",
  "fuel": "Natural gas (CCGT)",
  "power": "877 MW",
  "powerMw": 877,
  "investor": "Motor Oil / Terna (Masdar)",
  "start": "2025-26 (trial operation; operated by GEK Terna and Motor Oil)",
  "horizonYear": 2025,
  "coords": [
   41.02,
   25.37
  ],
  "desc": "New 877 MW CCGT at Komotini (GEK Terna / Motor Oil), in trial operation."
 },
 {
  "id": "gr-gas-thisvi",
  "country": "GR",
  "name": "Elpedison Thisvi CCGT (GR)",
  "fuel": "Natural gas (CCGT)",
  "power": "421 MW",
  "powerMw": 421,
  "investor": "Elpedison (HELLENiQ / Edison)",
  "start": "Operating (2010)",
  "horizonYear": 2025,
  "coords": [
   38.24,
   22.95
  ],
  "desc": "Boeotia CCGT, capacity from memory not re-verified."
 },
 {
  "id": "gr-gas-alexandroupolis",
  "country": "GR",
  "name": "Alexandroupolis CCGT (GR)",
  "fuel": "Natural gas (CCGT)",
  "power": "840 MW",
  "powerMw": 840,
  "investor": "Copelouzos Group-led consortium (partners vary across reports)",
  "start": "2027 (under construction)",
  "horizonYear": 2027,
  "coords": [
   40.84,
   25.88
  ],
  "desc": "840 MW CCGT under construction (contractor DAMCO); commercial operation date unconfirmed in recent sources."
 },
 {
  "id": "gr-gas-larissa",
  "country": "GR",
  "name": "Larissa CCGT (GR)",
  "fuel": "Natural gas (CCGT)",
  "power": "794 MW",
  "powerMw": 794,
  "investor": "Greek-Israeli consortium (DEPA / Clavenia)",
  "start": "2029 (equipment, service and construction contracts signed 2 Dec 2026; FID pending, ~3 years construction)",
  "horizonYear": 2029,
  "coords": [
   39.62,
   22.4
  ],
  "desc": "Larissa Thermoelectric, about EUR 700M CCGT with Mitsubishi J-class turbine (Europe's first) and AVAX as construction contractor."
 },
 {
  "id": "gr-gas-ptolemaida-5-conversion",
  "country": "GR",
  "name": "Ptolemaida 5 gas conversion (GR)",
  "fuel": "Natural gas (CCGT)",
  "power": "660 MW",
  "powerMw": 660,
  "investor": "PPC",
  "start": "2028 (planned conversion; sources say 2027-2028)",
  "horizonYear": 2028,
  "coords": [
   40.49,
   21.8
  ],
  "desc": "Ptolemaida 5 is Greece's last lignite unit; kept in reserve to March 2027, then to be converted to gas."
 },
 {
  "id": "at-gas-simmering",
  "country": "AT",
  "name": "Simmering CCGT (AT)",
  "fuel": "Natural gas (CCGT/CHP)",
  "power": "1,156 MW",
  "powerMw": 1156,
  "investor": "Wien Energie",
  "start": "Operating",
  "horizonYear": 2025,
  "coords": [
   48.17,
   16.43
  ],
  "desc": "Vienna CHP complex; sources give 1,156 to 1,240 MW."
 },
 {
  "id": "at-gas-mellach",
  "country": "AT",
  "name": "Mellach CCGT (AT)",
  "fuel": "Natural gas (CCGT/CHP)",
  "power": "832 MW",
  "powerMw": 832,
  "investor": "Verbund",
  "start": "Operating (2012)",
  "horizonYear": 2025,
  "coords": [
   46.93,
   15.49
  ],
  "desc": "Modern CCGT near Graz; capacity sources range 832 to 1,084 MW; used largely as reserve."
 },
 {
  "id": "at-gas-timelkam",
  "country": "AT",
  "name": "Timelkam CCGT (AT)",
  "fuel": "Natural gas (CCGT)",
  "power": "400 MW",
  "powerMw": 400,
  "investor": "Energie AG Oberoesterreich",
  "start": "Operating (2008)",
  "horizonYear": 2025,
  "coords": [
   48.0,
   13.62
  ],
  "desc": "Upper Austria CCGT."
 },
 {
  "id": "at-gas-donaustadt",
  "country": "AT",
  "name": "Donaustadt CCGT (AT)",
  "fuel": "Natural gas (CCGT/CHP)",
  "power": "395 MW",
  "powerMw": 395,
  "investor": "Wien Energie",
  "start": "Operating",
  "horizonYear": 2025,
  "coords": [
   48.2,
   16.46
  ],
  "desc": "Vienna CHP; capacity from aggregator data."
 },
 {
  "id": "hr-gas-te-to-zagreb",
  "country": "HR",
  "name": "TE-TO Zagreb (HR)",
  "fuel": "Natural gas (CHP)",
  "power": "440 MW",
  "powerMw": 440,
  "investor": "HEP Proizvodnja",
  "start": "Operating",
  "horizonYear": 2025,
  "coords": [
   45.77,
   16.02
  ],
  "desc": "Largest gas CHP in Croatia; capacity approximate (several units)."
 },
 {
  "id": "hr-gas-sisak",
  "country": "HR",
  "name": "TE Sisak (HR)",
  "fuel": "Natural gas / fuel oil",
  "power": "420 MW",
  "powerMw": 420,
  "investor": "HEP Proizvodnja",
  "start": "Operating",
  "horizonYear": 2025,
  "coords": [
   45.49,
   16.37
  ],
  "desc": "Sisak thermal complex; capacity approximate, role mostly reserve."
 },
 {
  "id": "bg-gas-varna-expansion",
  "country": "BG",
  "name": "Varna TPP gas expansion (BG)",
  "fuel": "Natural gas (CCGT)",
  "power": "550 MW",
  "powerMw": 550,
  "investor": "Orion Group (Varna TPP)",
  "start": "2030 (planned; project dormant per GlobalData)",
  "horizonYear": 2030,
  "coords": [
   43.22,
   27.57
  ],
  "desc": "Two 275 MW gas units announced 2021 with Siemens Energy turbines, original 2025 target missed; no 2026 progress found."
 },
 {
  "id": "hu-gas-tisza-2",
  "country": "HU",
  "name": "Tisza II CCGT, Tiszaujvaros (HU)",
  "fuel": "Natural gas (CCGT)",
  "power": "1,000 MW",
  "powerMw": 1000,
  "investor": "MVM Group (Calik Enerji + Ansaldo Energia consortium)",
  "start": "2029 (under construction since Mar 2026)",
  "horizonYear": 2029,
  "coords": [
   47.91,
   21.07
  ],
  "desc": "HUF 600bn project with two blocks, ~7.5 TWh a year; replaces ageing Tisza units."
 },
 {
  "id": "hu-gas-matra-ccgt",
  "country": "HU",
  "name": "Matra CCGT, Visonta (HU)",
  "fuel": "Natural gas (CCGT, hydrogen-ready)",
  "power": "521 MW",
  "powerMw": 521,
  "investor": "MVM Matra Energia (Ansaldo GT26 turbine)",
  "start": "2029 (foundation stone Sep 2025; early 2029 COD)",
  "horizonYear": 2029,
  "coords": [
   47.78,
   20.01
  ],
  "desc": "Replaces the lignite units; earlier plans quoted up to 650 MW."
 },
 {
  "id": "hu-gas-tisza-existing",
  "country": "HU",
  "name": "Tisza Power Plant, Tiszaujvaros (existing) (HU)",
  "fuel": "Natural gas (steam/CCGT)",
  "power": "1,000 MW",
  "powerMw": 999.6,
  "investor": "MVM Group",
  "start": "Operating (older blocks to be partly replaced by Tisza II)",
  "horizonYear": 2025,
  "coords": [
   47.92,
   21.06
  ],
  "desc": "Largest fossil plant by KSH list at 999.6 MW; actual availability lower."
 },
 {
  "id": "hu-gas-dunamenti",
  "country": "HU",
  "name": "Dunamenti Power Plant, Szazhalombatta (HU)",
  "fuel": "Natural gas (CCGT/CHP)",
  "power": "564 MW",
  "powerMw": 564,
  "investor": "Dunamenti Eromu (owner not re-verified)",
  "start": "Operating",
  "horizonYear": 2025,
  "coords": [
   47.32,
   18.91
  ],
  "desc": "Largest operating gas plant according to a Portfolio report (564 MW); older figure of ~1 GW covers retired blocks."
 },
 {
  "id": "hu-gas-gonyu",
  "country": "HU",
  "name": "Gonyu CCGT (HU)",
  "fuel": "Natural gas (CCGT)",
  "power": "433 MW",
  "powerMw": 433,
  "investor": "Gonyu Energiatermelo Kft. (owner not verified in 2026 search)",
  "start": "Operating since 2011",
  "horizonYear": 2025,
  "coords": [
   47.74,
   17.82
  ],
  "desc": "433 MW CCGT near Gyor; capacity from memory/registers, not re-checked in 2026 sources."
 },
 {
  "id": "hu-gas-csepel",
  "country": "HU",
  "name": "Csepel III CCGT, Budapest (HU)",
  "fuel": "Natural gas (CCGT)",
  "power": "401 MW",
  "powerMw": 401,
  "investor": "Alpiq Csepel (per database; ownership not re-verified)",
  "start": "Operating",
  "horizonYear": 2025,
  "coords": [
   47.43,
   19.07
  ],
  "desc": "401 MW per database listing; ownership may have changed."
 },
 {
  "id": "ro-gas-mintia",
  "country": "RO",
  "name": "Mintia CCGT, Deva (RO)",
  "fuel": "Natural gas (CCGT, Siemens SGT5-9000HL)",
  "power": "1,700 MW",
  "powerMw": 1700,
  "investor": "Mass Global Energy Rom (with CE Hunedoara)",
  "start": "2026-2027 (83% built Jun 2026; first 575 MW turbine tested Oct 2026; 1 GW by end-2026 targeted)",
  "horizonYear": 2027,
  "coords": [
   45.915,
   22.826
  ],
  "desc": "Romania's largest new power project; sources vary on completion date."
 },
 {
  "id": "ro-gas-iernut",
  "country": "RO",
  "name": "Iernut CCGT (RO)",
  "fuel": "Natural gas (CCGT)",
  "power": "430 MW",
  "powerMw": 430,
  "investor": "Romgaz",
  "start": "2027 (energy ministry: commercial operation by end H1 2027)",
  "horizonYear": 2027,
  "coords": [
   46.45,
   24.22
  ],
  "desc": "56.4% gross efficiency design; first power was targeted for end 2026."
 },
 {
  "id": "ro-gas-isalnita",
  "country": "RO",
  "name": "Isalnita CCGT (RO)",
  "fuel": "Natural gas (CCGT)",
  "power": "850 MW",
  "powerMw": 850,
  "investor": "CE Oltenia with Alro",
  "start": "2029 (delayed; recovery plan deadline)",
  "horizonYear": 2029,
  "coords": [
   44.389,
   23.718
  ],
  "desc": "Planned replacement of the closed lignite plant; progress has lagged."
 },
 {
  "id": "ro-gas-turceni",
  "country": "RO",
  "name": "Turceni CCGT (RO)",
  "fuel": "Natural gas (CCGT)",
  "power": "475 MW",
  "powerMw": 475,
  "investor": "CE Oltenia",
  "start": "2029 (tender launched; delayed)",
  "horizonYear": 2029,
  "coords": [
   44.69,
   23.4
  ],
  "desc": "Replaces part of the lignite capacity; EU recovery funds required completion by 2029."
 },
 {
  "id": "ro-gas-brazi",
  "country": "RO",
  "name": "Brazi CCGT (RO)",
  "fuel": "Natural gas (CCGT)",
  "power": "860 MW",
  "powerMw": 860,
  "investor": "OMV Petrom",
  "start": "Operating since 2012",
  "horizonYear": 2025,
  "coords": [
   44.82,
   26.04
  ],
  "desc": "Largest operating CCGT in Romania."
 },
 {
  "id": "cz-gas-pocerady",
  "country": "CZ",
  "name": "Pocerady CCGT (CZ)",
  "fuel": "Natural gas (CCGT)",
  "power": "876 MW",
  "powerMw": 876,
  "investor": "CEZ",
  "start": "Operating since 2013",
  "horizonYear": 2025,
  "coords": [
   50.46,
   13.66
  ],
  "desc": "Largest Czech gas plant."
 },
 {
  "id": "cz-gas-melnik",
  "country": "CZ",
  "name": "Melnik CCGT heat/power plant (CZ)",
  "fuel": "Natural gas (CCGT CHP)",
  "power": "266 MW",
  "powerMw": 266,
  "investor": "CEZ / Energotrans",
  "start": "2029 (under construction; delayed from 2026)",
  "horizonYear": 2029,
  "coords": [
   50.35,
   14.47
  ],
  "desc": "First of up to three CCGT sources at Melnik (nearly 1.2 GW eventually); turbines delivered 2026."
 },
 {
  "id": "cz-gas-pocerady-new",
  "country": "CZ",
  "name": "Pocerady new CCGT units (CZ)",
  "fuel": "Natural gas (CCGT)",
  "power": "250 MW",
  "powerMw": 250,
  "investor": "CEZ",
  "start": "2031 (planned start of construction 2028; capacity mechanism support)",
  "horizonYear": 2031,
  "coords": [
   50.465,
   13.665
  ],
  "desc": "Smaller 250 MW unit plus a possible second; depends on the EU-approved Czech capacity mechanism."
 },
 {
  "id": "sk-gas-malzenice",
  "country": "SK",
  "name": "Malzenice CCGT (SK)",
  "fuel": "Natural gas (CCGT)",
  "power": "430 MW",
  "powerMw": 430,
  "investor": "Slovenske elektrarne",
  "start": "Operating",
  "horizonYear": 2025,
  "coords": [
   48.47,
   17.78
  ],
  "desc": "Large Slovak gas plant used for ancillary services; Leclanche batteries were added."
 },
 {
  "id": "rs-gas-pancevo",
  "country": "RS",
  "name": "Pancevo CCGT-CHP (RS)",
  "power": "200 MW",
  "powerMw": 200,
  "investor": "NIS / Gazprom Energoholding",
  "start": "2022 (operating)",
  "horizonYear": 2025,
  "coords": [
   44.86,
   20.69
  ],
  "desc": "Combined heat and power unit at the Pancevo refinery.",
  "fuel": "Natural gas (CCGT)"
 },
 {
  "id": "rs-gas-novi-sad",
  "country": "RS",
  "name": "TE-TO Novi Sad (RS)",
  "power": "245 MW",
  "powerMw": 245,
  "investor": "EPS",
  "start": "1980s (operating)",
  "horizonYear": 2025,
  "coords": [
   45.28,
   19.87
  ],
  "desc": "Older gas and oil CHP plant used mainly in the heating season; capacity approximate.",
  "fuel": "Natural gas (CHP)"
 },
 {
  "id": "rs-gas-nis",
  "country": "RS",
  "name": "Nis CCGT (SOCAR) (RS)",
  "power": "500 MW",
  "powerMw": 500,
  "investor": "EPS / Srbijagas / SOCAR",
  "start": "2030 (planned; construction from 2027)",
  "horizonYear": 2030,
  "coords": [
   43.33,
   21.86
  ],
  "desc": "About 500 MW combined heat and power plant under a shareholder agreement signed in 2026.",
  "fuel": "Natural gas (CCGT)"
 },
 {
  "id": "mk-gas-te-to-skopje",
  "country": "MK",
  "name": "TE-TO Skopje (MK)",
  "power": "230 MW",
  "powerMw": 230,
  "investor": "TE-TO AD Skopje",
  "start": "2011 (operating)",
  "horizonYear": 2025,
  "coords": [
   42.0,
   21.47
  ],
  "desc": "The country's main gas-fired CHP plant; capacity approximate.",
  "fuel": "Natural gas (CCGT)"
 },
 {
  "id": "md-gas-cuciurgan",
  "country": "MD",
  "name": "Cuciurgan power station (MGRES) (MD)",
  "power": "2,520 MW",
  "powerMw": 2520,
  "investor": "Inter RAO (Russia)",
  "start": "1964-1980s (operating, far below capacity)",
  "horizonYear": 2025,
  "coords": [
   46.63,
   29.94
  ],
  "desc": "Multi-fuel (gas, coal, fuel oil) steam and CCGT units at Dnestrovsc in Transnistria; Russian gas was cut in 2025 and the plant has switched to coal at times. Only a small part of capacity is in use.",
  "fuel": "Natural gas (CCGT)"
 },
 {
  "id": "md-gas-chp2-chisinau",
  "country": "MD",
  "name": "Chișinău CHP-2 (MD)",
  "power": "240 MW",
  "powerMw": 240,
  "investor": "Termoelectrica (state-owned)",
  "start": "1976-1980 (operating)",
  "horizonYear": 2025,
  "coords": [
   47.03,
   28.91
  ],
  "desc": "Main combined heat and power plant of Chișinău. Capacity and coordinates are approximate and not re-verified in this research.",
  "fuel": "Natural gas (CHP)"
 },
 {
  "id": "cy-gas-vasilikos",
  "country": "CY",
  "name": "Vasilikos power station (CY)",
  "power": "868 MW",
  "powerMw": 868,
  "investor": "Electricity Authority of Cyprus (EAC)",
  "start": "2000 onwards (operating; gas conversion awaits LNG, about 2030)",
  "horizonYear": 2025,
  "coords": [
   34.73,
   33.32
  ],
  "desc": "Cyprus's main power station (steam units and combined cycles), burning fuel oil and gas oil until the Vasilikos LNG terminal is finished. Sources give 868 MW to about 990 MW.",
  "fuel": "Oil"
 },
 {
  "id": "cy-gas-dhekelia",
  "country": "CY",
  "name": "Dhekelia power station (CY)",
  "power": "460 MW",
  "powerMw": 460,
  "investor": "Electricity Authority of Cyprus (EAC)",
  "start": "1982 onwards (operating; retirement committed by end 2029)",
  "horizonYear": 2025,
  "coords": [
   34.98,
   33.75
  ],
  "desc": "Old heavy-fuel-oil steam units and engines; replacement depends on gas supply. Capacity not re-verified.",
  "fuel": "Oil"
 },
 {
  "id": "cy-gas-moni",
  "country": "CY",
  "name": "Moni power station (CY)",
  "power": "150 MW",
  "powerMw": 150,
  "investor": "Electricity Authority of Cyprus (EAC)",
  "start": "1992-1995 gas turbines (operating, reserve)",
  "horizonYear": 2025,
  "coords": [
   34.71,
   33.19
  ],
  "desc": "Reserve open-cycle gas turbines; the old steam units are retired. Capacity approximate and not re-verified.",
  "fuel": "Gas oil"
 },
 {
  "id": "mt-gas-delimara-d4",
  "country": "MT",
  "name": "Delimara D4 CCGT (MT)",
  "power": "205 MW",
  "powerMw": 205,
  "investor": "ElectroGas Malta",
  "start": "2017 (operating)",
  "horizonYear": 2025,
  "coords": [
   35.833,
   14.556
  ],
  "desc": "LNG-fed combined cycle with three Siemens gas turbines and one steam turbine (sources give 205-215 MW).",
  "fuel": "Natural gas (CCGT)"
 },
 {
  "id": "mt-gas-delimara-d3",
  "country": "MT",
  "name": "Delimara D3 (MT)",
  "power": "153 MW",
  "powerMw": 153,
  "investor": "D3 Power Generation (Shanghai Electric / Enemalta)",
  "start": "2012, converted to gas 2017 (operating)",
  "horizonYear": 2025,
  "coords": [
   35.834,
   14.555
  ],
  "desc": "Eight Wärtsilä 18V46 engines converted from heavy fuel oil to gas.",
  "fuel": "Natural gas"
 },
 {
  "id": "mt-gas-delimara-standby",
  "country": "MT",
  "name": "Delimara standby gas turbines (MT)",
  "power": "180 MW",
  "powerMw": 180,
  "investor": "Enemalta",
  "start": "1990s (operating, standby)",
  "horizonYear": 2025,
  "coords": [
   35.832,
   14.557
  ],
  "desc": "Gas-oil fired standby plants at Delimara, combined nominal 180 MW.",
  "fuel": "Gas oil"
 },
 {
  "id": "ie-gas-aghada",
  "country": "IE",
  "name": "Aghada (IE)",
  "fuel": "Natural gas (CCGT/OCGT)",
  "power": "960 MW",
  "powerMw": 960,
  "investor": "ESB",
  "start": "Operating",
  "horizonYear": 2025,
  "coords": [
   51.835,
   -8.235
  ],
  "desc": "Cork Harbour gas station; capacity is approximate and includes peaking units."
 },
 {
  "id": "ie-gas-huntstown",
  "country": "IE",
  "name": "Huntstown (IE)",
  "fuel": "Natural gas (CCGT)",
  "power": "750 MW",
  "powerMw": 750,
  "investor": "Energia Group",
  "start": "Operating (2002/2007)",
  "horizonYear": 2025,
  "coords": [
   53.41,
   -6.33
  ],
  "desc": "Two CCGT units in north-west Dublin; approximate capacity."
 },
 {
  "id": "ie-gas-great-island",
  "country": "IE",
  "name": "Great Island (IE)",
  "fuel": "Natural gas (CCGT)",
  "power": "464 MW",
  "powerMw": 464,
  "investor": "SSE",
  "start": "Operating (2015)",
  "horizonYear": 2025,
  "coords": [
   52.28,
   -6.99
  ],
  "desc": "CCGT in Co Wexford."
 },
 {
  "id": "ie-gas-poolbeg",
  "country": "IE",
  "name": "Poolbeg CCGT (IE)",
  "fuel": "Natural gas (CCGT)",
  "power": "463 MW",
  "powerMw": 463,
  "investor": "ESB",
  "start": "Operating",
  "horizonYear": 2025,
  "coords": [
   53.341,
   -6.19
  ],
  "desc": "Dublin port CCGT; approximate capacity."
 },
 {
  "id": "ie-gas-whitegate",
  "country": "IE",
  "name": "Whitegate (IE)",
  "fuel": "Natural gas (CCGT)",
  "power": "445 MW",
  "powerMw": 445,
  "investor": "Bord Gais Energy (Centrica)",
  "start": "Operating (2010)",
  "horizonYear": 2025,
  "coords": [
   51.815,
   -8.23
  ],
  "desc": "CCGT in Co Cork."
 },
 {
  "id": "ie-gas-dublin-bay",
  "country": "IE",
  "name": "Dublin Bay (IE)",
  "fuel": "Natural gas (CCGT)",
  "power": "415 MW",
  "powerMw": 415,
  "investor": "ESB",
  "start": "Operating (2002)",
  "horizonYear": 2025,
  "coords": [
   53.343,
   -6.195
  ],
  "desc": "CCGT at Ringsend; approximate capacity."
 },
 {
  "id": "ie-gas-tynagh",
  "country": "IE",
  "name": "Tynagh (IE)",
  "fuel": "Natural gas (CCGT)",
  "power": "400 MW",
  "powerMw": 400,
  "investor": "Tynagh Energy",
  "start": "Operating (2006)",
  "horizonYear": 2025,
  "coords": [
   53.15,
   -8.37
  ],
  "desc": "CCGT in Co Galway."
 },
 {
  "id": "ie-gas-bge-galway",
  "country": "IE",
  "name": "Bord Gais Galway OCGT (IE)",
  "fuel": "Natural gas (OCGT)",
  "power": "334 MW",
  "powerMw": 334,
  "investor": "Bord Gais Energy",
  "start": "2029 (planned; capacity contract won 2025)",
  "horizonYear": 2029,
  "coords": [
   53.28,
   -8.93
  ],
  "desc": "New peaker; exact site not confirmed, coordinates are approximate (Galway)."
 },
 {
  "id": "ie-gas-castlelost",
  "country": "IE",
  "name": "Castlelost (IE)",
  "fuel": "Natural gas (OCGT)",
  "power": "275 MW",
  "powerMw": 275,
  "investor": "Lumcloon Energy",
  "start": "Recently connected",
  "horizonYear": 2025,
  "coords": [
   53.43,
   -7.2
  ],
  "desc": "New gas-fired capacity in the Irish midlands; commissioning year and exact position approximate."
 },
 {
  "id": "ch-gas-birr",
  "country": "CH",
  "name": "Birr reserve power plant (CH)",
  "fuel": "Gas turbine (reserve)",
  "power": "250 MW",
  "powerMw": 250,
  "investor": "Ansaldo Energia test facility (federal reserve)",
  "start": "2027 (reserve from Feb 2027)",
  "horizonYear": 2027,
  "coords": [
   47.436,
   8.208
  ],
  "desc": "Interim federal winter reserve, not a market plant."
 },
 {
  "id": "ch-gas-sisslerfeld-2",
  "country": "CH",
  "name": "Sisslerfeld 2 reserve plant (CH)",
  "fuel": "Gas turbine (reserve, CO2-neutral fuel)",
  "power": "180 MW",
  "powerMw": 180,
  "investor": "Sidewinder",
  "start": "2030 (planned; earliest)",
  "horizonYear": 2030,
  "coords": [
   47.55,
   7.98
  ],
  "desc": "One of five new reserve plants awarded in 2025."
 },
 {
  "id": "si-gas-brestanica",
  "country": "SI",
  "name": "Brestanica (SI)",
  "fuel": "Natural gas / gas oil (OCGT)",
  "power": "406 MW",
  "powerMw": 406,
  "investor": "GEN Energija group (TEB)",
  "start": "Operating",
  "horizonYear": 2025,
  "coords": [
   45.99,
   15.47
  ],
  "desc": "Seven gas turbines used for balancing and strategic reserve; 406 MW from an older source."
 },
 {
  "id": "tr-gas-gebze-enka",
  "country": "TR",
  "name": "Gebze CCGT (Enka) (TR)",
  "power": "1,595 MW",
  "powerMw": 1595,
  "investor": "Enka",
  "start": "2002 (operating)",
  "horizonYear": 2025,
  "coords": [
   40.78,
   29.54
  ],
  "desc": "Enka build-operate-era combined-cycle plant near Gebze; sources give 1,540-1,600 MW. Utilisation has been low at times since the build-operate contracts ended; location approximate.",
  "fuel": "Natural gas (CCGT)"
 },
 {
  "id": "tr-gas-izmir-enka",
  "country": "TR",
  "name": "İzmir Aliağa CCGT (Enka) (TR)",
  "power": "1,520 MW",
  "powerMw": 1520,
  "investor": "Enka",
  "start": "2003 (operating)",
  "horizonYear": 2025,
  "coords": [
   38.77,
   26.93
  ],
  "desc": "Enka combined-cycle plant at Aliağa; Enka quotes 1,580 MW, other lists 1,520 MW. Location approximate.",
  "fuel": "Natural gas (CCGT)"
 },
 {
  "id": "tr-gas-bursa",
  "country": "TR",
  "name": "Bursa (Ovaakça) CCGT (TR)",
  "power": "1,432 MW",
  "powerMw": 1432,
  "investor": "EÜAŞ (state)",
  "start": "1999 (operating)",
  "horizonYear": 2025,
  "coords": [
   40.27,
   29.06
  ],
  "desc": "State-owned combined-cycle plant north of Bursa city.",
  "fuel": "Natural gas (CCGT)"
 },
 {
  "id": "tr-gas-ambarli",
  "country": "TR",
  "name": "İstanbul Ambarlı A CCGT (TR)",
  "power": "1,351 MW",
  "powerMw": 1351,
  "investor": "EÜAŞ (state)",
  "start": "1990 (operating)",
  "horizonYear": 2025,
  "coords": [
   40.98,
   28.69
  ],
  "desc": "State-owned combined-cycle plant on the Ambarlı shore west of İstanbul.",
  "fuel": "Natural gas (CCGT)"
 },
 {
  "id": "tr-gas-hamitabat",
  "country": "TR",
  "name": "Hamitabat CCGT (TR)",
  "power": "1,220 MW",
  "powerMw": 1220,
  "investor": "Limak",
  "start": "1985 (operating; rebuilt in the 2010s)",
  "horizonYear": 2025,
  "coords": [
   41.49,
   27.32
  ],
  "desc": "Turkey's first combined-cycle plant, near Lüleburgaz, renewed by Limak after privatisation; sources give 1,156-1,220 MW.",
  "fuel": "Natural gas (CCGT)"
 },
 {
  "id": "tr-gas-habas",
  "country": "TR",
  "name": "Habaş Aliağa CCGT (TR)",
  "power": "1,043 MW",
  "powerMw": 1043,
  "investor": "Habaş",
  "start": "Operating",
  "horizonYear": 2025,
  "coords": [
   38.79,
   26.94
  ],
  "desc": "Combined-cycle plant of the Habaş industrial group at Aliağa; location approximate.",
  "fuel": "Natural gas (CCGT)"
 },
 {
  "id": "tr-gas-bandirma",
  "country": "TR",
  "name": "Bandırma CCGT (Enerjisa) (TR)",
  "power": "936 MW",
  "powerMw": 936,
  "investor": "Enerjisa Üretim",
  "start": "2010 (operating)",
  "horizonYear": 2025,
  "coords": [
   40.35,
   27.92
  ],
  "desc": "Enerjisa's combined-cycle plant at Bandırma, Balıkesir.",
  "fuel": "Natural gas (CCGT)"
 },
 {
  "id": "tr-gas-kirikkale-acwa",
  "country": "TR",
  "name": "Kırıkkale CCGT (ACWA Power) (TR)",
  "power": "927 MW",
  "powerMw": 927,
  "investor": "ACWA Power",
  "start": "2017 (operating)",
  "horizonYear": 2025,
  "coords": [
   39.79,
   33.47
  ],
  "desc": "Combined-cycle plant in Kırıkkale; 927 MW in recent lists (950 MW also quoted). Location approximate.",
  "fuel": "Natural gas (CCGT)"
 },
 {
  "id": "tr-gas-erzin",
  "country": "TR",
  "name": "Erzin CCGT (TR)",
  "power": "904 MW",
  "powerMw": 904,
  "investor": "Akenerji",
  "start": "2014 (operating)",
  "horizonYear": 2025,
  "coords": [
   36.91,
   36.05
  ],
  "desc": "Akenerji combined-cycle plant at Erzin, Hatay.",
  "fuel": "Natural gas (CCGT)"
 },
 {
  "id": "tr-gas-antalya",
  "country": "TR",
  "name": "Antalya CCGT (Ali Metin Kazancı) (TR)",
  "power": "900 MW",
  "powerMw": 900,
  "investor": "Aksa Enerji",
  "start": "2008-2010 (operating)",
  "horizonYear": 2025,
  "coords": [
   37.07,
   30.62
  ],
  "desc": "Aksa plant in Döşemealtı, reduced from 1,150 MW to 900 MW; location approximate.",
  "fuel": "Natural gas (CCGT)"
 },
 {
  "id": "tr-gas-samsun-bilgin",
  "country": "TR",
  "name": "Samsun CCGT (Bilgin) (TR)",
  "power": "887 MW",
  "powerMw": 887,
  "investor": "Bilgin Enerji (ex-OMV)",
  "start": "2013 (operating)",
  "horizonYear": 2025,
  "coords": [
   41.21,
   36.92
  ],
  "desc": "Plant near Terme built by OMV and sold to Bilgin Enerji; location approximate.",
  "fuel": "Natural gas (CCGT)"
 },
 {
  "id": "tr-gas-kirikkale-icanadolu",
  "country": "TR",
  "name": "İç Anadolu CCGT, Kırıkkale (TR)",
  "power": "870 MW",
  "powerMw": 870,
  "investor": "SOCAR Türkiye",
  "start": "Operating (SOCAR since February 2026)",
  "horizonYear": 2025,
  "coords": [
   39.84,
   33.55
  ],
  "desc": "Combined-cycle plant bought by SOCAR from GAMA Enerji (deal signed December 2025); location approximate.",
  "fuel": "Natural gas (CCGT)"
 },
 {
  "id": "tr-gas-gebze-yeni",
  "country": "TR",
  "name": "Gebze Dilovası CCGT (Yeni Elektrik) (TR)",
  "power": "865 MW",
  "powerMw": 865,
  "investor": "Yeni Elektrik Üretim (sale to Aksa Enerji in progress)",
  "start": "Operating",
  "horizonYear": 2025,
  "coords": [
   40.79,
   29.57
  ],
  "desc": "Combined-cycle plant at Dilovası/Gebze; a sale to Aksa was reported cleared by the competition authority, completion uncertain.",
  "fuel": "Natural gas (CCGT)"
 },
 {
  "id": "tr-gas-kirklareli-enka",
  "country": "TR",
  "name": "Kırklareli CCGT (Enka) (TR)",
  "power": "852 MW",
  "powerMw": 852,
  "investor": "Enka",
  "start": "2026 (operating, commercial May 2026)",
  "horizonYear": 2026,
  "coords": [
   41.66,
   27.3
  ],
  "desc": "Turkey's first GE 9HA combined-cycle unit, built by Enka with over 63% efficiency; some sources quote 890 MW. Location approximate.",
  "fuel": "Natural gas (CCGT)"
 },
 {
  "id": "tr-gas-adapazari-enka",
  "country": "TR",
  "name": "Adapazarı CCGT (Enka) (TR)",
  "power": "820 MW",
  "powerMw": 820,
  "investor": "Enka",
  "start": "2002 (operating)",
  "horizonYear": 2025,
  "coords": [
   40.72,
   30.33
  ],
  "desc": "Enka combined-cycle plant near Adapazarı; location approximate.",
  "fuel": "Natural gas (CCGT)"
 },
 {
  "id": "tr-gas-denizli",
  "country": "TR",
  "name": "Denizli CCGT (RWE & Turcas) (TR)",
  "power": "797 MW",
  "powerMw": 797,
  "investor": "RWE and Turcas",
  "start": "2013 (operating)",
  "horizonYear": 2025,
  "coords": [
   37.93,
   28.95
  ],
  "desc": "Combined-cycle plant in Denizli province; ownership not re-verified in 2026, location approximate.",
  "fuel": "Natural gas (CCGT)"
 },
 {
  "id": "tr-gas-samsun-cengiz",
  "country": "TR",
  "name": "Samsun Tekkeköy CCGT (Cengiz) (TR)",
  "power": "610 MW",
  "powerMw": 610,
  "investor": "Cengiz Enerji",
  "start": "Operating",
  "horizonYear": 2025,
  "coords": [
   41.23,
   36.47
  ],
  "desc": "Cengiz combined-cycle plant east of Samsun; location approximate.",
  "fuel": "Natural gas (CCGT)"
 },
 {
  "id": "fr-gas-dk6",
  "name": "Dunkerque DK6 (FR)",
  "country": "FR",
  "fuel": "Natural gas (CCGT)",
  "power": "790 MW",
  "powerMw": 790,
  "investor": "Engie",
  "start": "2005 (operating)",
  "horizonYear": 2025,
  "coords": [
   51.03,
   2.25
  ],
  "desc": "Largest French CCGT unit near Dunkirk; sources give 790-824 MW, ownership Engie with partners."
 },
 {
  "id": "fr-gas-cycofos",
  "name": "Cycofos Fos-sur-Mer (FR)",
  "country": "FR",
  "fuel": "Natural gas (CCGT)",
  "power": "480 MW",
  "powerMw": 480,
  "investor": "Engie",
  "start": "2010 (operating)",
  "horizonYear": 2025,
  "coords": [
   43.43,
   4.93
  ],
  "desc": "CCGT at Fos-sur-Mer; sources give 451-514 MW, 480 MW is an estimate."
 },
 {
  "id": "it-gas-marghera-azotati",
  "name": "Marghera Azotati (IT)",
  "country": "IT",
  "fuel": "Natural gas (CCGT)",
  "power": "780 MW",
  "powerMw": 780,
  "investor": "Edison",
  "start": "2023 (operating)",
  "horizonYear": 2025,
  "coords": [
   45.46,
   12.22
  ],
  "desc": "New high-efficiency Edison CCGT at Porto Marghera replacing older units."
 },
 {
  "id": "it-gas-ostiglia-new",
  "name": "Ostiglia new CCGT (IT)",
  "country": "IT",
  "fuel": "Natural gas (CCGT)",
  "power": "925 MW",
  "powerMw": 925,
  "investor": "EP Produzione",
  "start": "2028-2030 (planned; authorised Dec 2021, timing uncertain)",
  "horizonYear": 2030,
  "coords": [
   45.07,
   11.14
  ],
  "desc": "Authorised replacement CCGT at the Ostiglia site, linked to the capacity market."
 },
 {
  "id": "it-gas-aprilia",
  "name": "Aprilia (IT)",
  "country": "IT",
  "fuel": "Natural gas (CCGT)",
  "power": "750 MW",
  "powerMw": 750,
  "investor": "Sorgenia",
  "start": "Operating",
  "horizonYear": 2025,
  "coords": [
   41.58,
   12.64
  ],
  "desc": "Sorgenia CCGT in Lazio; MW from memory, authorised modification in Dec 2022; verify."
 },
 {
  "id": "it-gas-modugno",
  "name": "Modugno (IT)",
  "country": "IT",
  "fuel": "Natural gas (CCGT)",
  "power": "800 MW",
  "powerMw": 800,
  "investor": "Sorgenia",
  "start": "Operating",
  "horizonYear": 2025,
  "coords": [
   41.09,
   16.77
  ],
  "desc": "Sorgenia CCGT near Bari; MW from memory, verify."
 },
 {
  "id": "it-gas-livorno-ferraris",
  "name": "Livorno Ferraris (IT)",
  "country": "IT",
  "fuel": "Natural gas (CCGT)",
  "power": "800 MW",
  "powerMw": 800,
  "investor": "Enel",
  "start": "Operating",
  "horizonYear": 2025,
  "coords": [
   45.28,
   8.08
  ],
  "desc": "Enel CCGT at Trino/Livorno Ferraris in Piedmont; MW from memory, verify."
 },
 {
  "id": "it-gas-simeri-crichi",
  "name": "Simeri Crichi (IT)",
  "country": "IT",
  "fuel": "Natural gas (CCGT)",
  "power": "850 MW",
  "powerMw": 850,
  "investor": "Edison",
  "start": "Operating",
  "horizonYear": 2025,
  "coords": [
   38.96,
   16.7
  ],
  "desc": "Edison CCGT in Calabria; MW from memory, verify."
 }
]);
COAL_PLANTS.push(...[
 {
  "id": "es-coal-aboño1",
  "fuel": "Hard coal",
  "name": "Aboño 1 (ES)",
  "power": "360 MW",
  "powerMw": 360,
  "investor": "EDP",
  "start": "No regular operation since end-2025; closure authorisation pending (status unconfirmed)",
  "horizonYear": 2025,
  "coords": [
   43.57,
   -5.72
  ],
  "desc": "Last mainland coal unit, limited to about 2,000 hours in 2025. All peninsular coal had stopped operating by end-2025; only Mallorca's Es Murterar remained and its coal units were authorised to close in Oct-Nov 2026.",
  "country": "ES"
 },
 {
  "id": "es-coal-soto3",
  "fuel": "Hard coal",
  "name": "Soto de Ribera 3 (ES)",
  "power": "350 MW",
  "powerMw": 350,
  "investor": "EDP",
  "start": "No regular operation since 2025; closure authorisation pending (status unconfirmed)",
  "horizonYear": 2025,
  "coords": [
   43.33,
   -5.85
  ],
  "desc": "Asturias unit of EDP awaiting closure; EDP requested closure of its remaining Spanish coal plants in 2023. Current administrative status not confirmed.",
  "country": "ES"
 },
 {
  "id": "es-coal-los-barrios",
  "fuel": "Hard coal",
  "name": "Los Barrios (ES)",
  "power": "567 MW",
  "powerMw": 567,
  "investor": "EDP (via Viesgo; approximate)",
  "start": "No regular operation since 2025; closure authorisation pending (status unconfirmed)",
  "horizonYear": 2025,
  "coords": [
   36.19,
   -5.48
  ],
  "desc": "Cadiz coal plant of EDP/Viesgo heritage awaiting closure authorisation; not running regularly. Es Murterar (Mallorca) coal units closed Nov 2026.",
  "country": "ES"
 },
 {
  "id": "it-coal-brindisi-sud",
  "fuel": "Hard coal",
  "name": "Brindisi Sud / Cerano (IT)",
  "power": "2,640 MW",
  "powerMw": 2640,
  "investor": "Enel",
  "start": "Not licensed to burn coal since 1 Jan 2026 (reserve; phase-out backstop 2038)",
  "horizonYear": 2025,
  "coords": [
   40.56,
   18.03
  ],
  "desc": "Switched off at end 2025; the government kept it as an emergency reserve and extended the coal exit option to 2038.",
  "country": "IT"
 },
 {
  "id": "it-coal-torrevaldaliga-nord",
  "fuel": "Hard coal",
  "name": "Torrevaldaliga Nord / Civitavecchia (IT)",
  "power": "1,980 MW",
  "powerMw": 1980,
  "investor": "Enel",
  "start": "Not licensed to burn coal since 1 Jan 2026 (reserve; backstop 2038)",
  "horizonYear": 2025,
  "coords": [
   42.1,
   11.76
  ],
  "desc": "Shut as a coal plant at end 2025; conversion options remain under discussion.",
  "country": "IT"
 },
 {
  "id": "it-coal-sulcis",
  "fuel": "Hard coal",
  "name": "Sulcis / Grazia Deledda (IT)",
  "power": "~590 MW",
  "powerMw": 590,
  "investor": "Enel (ex-Carbosulcis area)",
  "start": "Operating (closure around end-2028 / 2029, tied to Tyrrhenian Link)",
  "horizonYear": 2025,
  "coords": [
   39.19,
   8.39
  ],
  "desc": "Sardinian coal unit; phase-out depends on the Tyrrhenian Link and an Oristano LNG terminal.",
  "country": "IT"
 },
 {
  "id": "it-coal-fiume-santo",
  "fuel": "Hard coal",
  "name": "Fiume Santo (IT)",
  "power": "~640 MW (2 coal units)",
  "powerMw": 640,
  "investor": "EP Produzione",
  "start": "Operating (closure around end-2028 / 2029)",
  "horizonYear": 2025,
  "coords": [
   40.84,
   8.3
  ],
  "desc": "Coal units at Porto Torres in Sardinia scheduled to stop with the island coal exit.",
  "country": "IT"
 },
 {
  "id": "fr-coal-cordemais",
  "name": "Cordemais (FR)",
  "country": "FR",
  "fuel": "Hard coal",
  "power": "1,200 MW",
  "powerMw": 1200,
  "investor": "EDF",
  "start": "Operating (closure from 31 March 2027, EDF decision May 2025)",
  "horizonYear": 2025,
  "coords": [
   47.28,
   -1.89
  ],
  "desc": "EDF abandoned the Ecocombust biomass conversion and will stop the two remaining 600 MW units on 31 March 2027; a nuclear piping factory is planned on site by end 2028."
 },
 {
  "id": "fr-coal-saint-avold",
  "name": "Saint-Avold Emile Huchet 6 (FR)",
  "country": "FR",
  "fuel": "Hard coal",
  "power": "600 MW",
  "powerMw": 600,
  "investor": "GazelEnergie",
  "start": "Operating (coal unit 6 in capacity mechanism for winter 2026-27; conversion to gas/biogas planned, timing uncertain)",
  "horizonYear": 2025,
  "coords": [
   49.1,
   6.7
  ],
  "desc": "Last French coal unit besides Cordemais, run by GazelEnergie; a 2025 law supports conversion and the EMIL'HY hydrogen project is planned on the site. Actual coal stop date not confirmed."
 },
 {
  "id": "gr-coal-agios-dimitrios",
  "country": "GR",
  "name": "Agios Dimitrios (GR)",
  "fuel": "Lignite",
  "power": "1,500 MW",
  "powerMw": 1500,
  "investor": "PPC",
  "start": "Closed 15 May 2026",
  "horizonYear": 2025,
  "coords": [
   40.39,
   22.0
  ],
  "desc": "Largest Greek lignite plant, last unit shut in May 2026; capacity approximate after earlier unit closures."
 },
 {
  "id": "gr-coal-ptolemaida-5",
  "country": "GR",
  "name": "Ptolemaida 5 (GR)",
  "fuel": "Lignite",
  "power": "660 MW",
  "powerMw": 660,
  "investor": "PPC",
  "start": "Operating (reserve to Mar 2027, then gas conversion)",
  "horizonYear": 2025,
  "coords": [
   40.49,
   21.8
  ],
  "desc": "Newest Greek lignite unit; conversion to gas planned 2027-28."
 },
 {
  "id": "bg-coal-maritsa-east-2",
  "country": "BG",
  "name": "Maritsa East 2 (BG)",
  "fuel": "Lignite",
  "power": "1,620 MW",
  "powerMw": 1620,
  "investor": "Maritza East 2 TPP (state-owned)",
  "start": "Operating (state-owned; govt confirmed May 2026 it runs with mines to 2038)",
  "horizonYear": 2025,
  "coords": [
   42.254,
   26.135
  ],
  "desc": "Eight units of 165-232 MW; Bulgaria's main baseload lignite plant, losses of EUR 52M in 2024. Sources give 1,465-1,620 MW."
 },
 {
  "id": "bg-coal-maritsa-east-3",
  "country": "BG",
  "name": "Maritsa East 3 (BG)",
  "fuel": "Lignite",
  "power": "454 MW (of 908 MW nameplate)",
  "powerMw": 454,
  "investor": "ContourGlobal (KKR; 73% stake being sold)",
  "start": "Operating 2 of 4 units (units 1-2 retired Feb 2024); exit ~2027-2030",
  "horizonYear": 2025,
  "coords": [
   42.145,
   26.003
  ],
  "desc": "ContourGlobal 4x227 MW; units 1-2 did not restart after Feb 2024 when the NEK contract expired; units 3-4 later restarted. 202 MW BESS now on site."
 },
 {
  "id": "bg-coal-aes-galabovo",
  "country": "BG",
  "name": "AES Maritsa East 1 Galabovo (BG)",
  "fuel": "Lignite",
  "power": "670 MW (2 x 335 MW)",
  "powerMw": 670,
  "investor": "AES",
  "start": "Placed in conservation/standby mid-2026 (300+ layoffs from 1 Jun 2026)",
  "horizonYear": 2025,
  "coords": [
   42.15,
   25.92
  ],
  "desc": "AES put the plant into standby after its long-term PPA and the Mini Maritsa-East coal contract expired; GEM lists both units as mothballed."
 },
 {
  "id": "bg-coal-varna",
  "country": "BG",
  "name": "Varna TPP (BG)",
  "fuel": "Hard coal",
  "power": "1,260 MW",
  "powerMw": 1260,
  "investor": "Orion Group",
  "start": "Operating (indicative 2038)",
  "horizonYear": 2025,
  "coords": [
   43.22,
   27.57
  ],
  "desc": "Imported-coal plant at Devnya; capacity from memory."
 },
 {
  "id": "bg-coal-bobov-dol",
  "country": "BG",
  "name": "Bobov Dol TPP (BG)",
  "fuel": "Lignite",
  "power": "630 MW",
  "powerMw": 630,
  "investor": "Bobov Dol (private)",
  "start": "Production halted since Mar 2024; formally operating/standby (indicative 2038)",
  "horizonYear": 2025,
  "coords": [
   42.34,
   23.0
  ],
  "desc": "630 MW; ceased production in March 2024, no confirmed restart."
 },
 {
  "id": "hr-coal-plomin-2",
  "country": "HR",
  "name": "Plomin 2 (HR)",
  "fuel": "Hard coal",
  "power": "210 MW",
  "powerMw": 210,
  "investor": "HEP Proizvodnja",
  "start": "Operating (closure 2033-2035)",
  "horizonYear": 2025,
  "coords": [
   45.14,
   14.16
  ],
  "desc": "Croatia's last coal unit (below 300 MW threshold, included as sole coal plant); gas required for any unit 3."
 },
 {
  "id": "hu-coal-matra",
  "country": "HU",
  "name": "Matra (Visonta) (HU)",
  "fuel": "Lignite",
  "power": "884 MW",
  "powerMw": 884,
  "investor": "MVM Matra Energia",
  "start": "Operating; permit to 2029 (original closure 2025), gas CCGT replacement due 2029",
  "horizonYear": 2025,
  "coords": [
   47.78,
   20.01
  ],
  "desc": "Last Hungarian coal plant; output at record low in 2025."
 },
 {
  "id": "ro-coal-rovinari",
  "country": "RO",
  "name": "Rovinari (RO)",
  "fuel": "Lignite",
  "power": "1,320 MW",
  "powerMw": 1320,
  "investor": "CE Oltenia",
  "start": "Operating; closure by end-2029 (EU-agreed delay; national date 2032)",
  "horizonYear": 2025,
  "coords": [
   44.92,
   23.17
  ],
  "desc": "Remaining units Rovinari 4 and 5 (310 MW each) kept to end-2029 (some reports 2030); Rovinari 6 to reserve or conservation after Aug 2026. Official national phase-out 2032. Operating output is a fraction of the 1,320 MW nameplate."
 },
 {
  "id": "ro-coal-turceni",
  "country": "RO",
  "name": "Turceni (RO)",
  "fuel": "Lignite",
  "power": "1,300 MW",
  "powerMw": 1300,
  "investor": "CE Oltenia",
  "start": "Operating (reduced); closure by end-2029",
  "horizonYear": 2025,
  "coords": [
   44.69,
   23.4
  ],
  "desc": "Turceni 5 (310 MW) kept to end-2029; Turceni 4 (~285-310 MW) lost its licence on 27 Mar 2026. Nameplate 1,300 MW but only a few units run."
 },
 {
  "id": "ro-coal-isalnita",
  "country": "RO",
  "name": "Isalnita (RO)",
  "fuel": "Lignite",
  "power": "630 MW",
  "powerMw": 630,
  "investor": "CE Oltenia",
  "start": "Closed 1 Jan 2026 (announced Oct 2025)",
  "horizonYear": 2025,
  "coords": [
   44.386,
   23.722
  ],
  "desc": "Closure announced by the energy minister; gas replacement planned."
 },
 {
  "id": "cz-coal-pocerady",
  "country": "CZ",
  "name": "Pocerady (CZ)",
  "fuel": "Lignite",
  "power": "1,000 MW",
  "powerMw": 1000,
  "investor": "Sev.en Energy",
  "start": "Operating; closure no earlier than Dec 2026, likely 31 Mar 2027 or later",
  "horizonYear": 2025,
  "coords": [
   50.47,
   13.66
  ],
  "desc": "Largest Czech coal plant, owner has announced stopping generation by spring 2027 but may extend."
 },
 {
  "id": "cz-coal-chvaletice",
  "country": "CZ",
  "name": "Chvaletice (CZ)",
  "fuel": "Lignite/hard coal",
  "power": "800 MW",
  "powerMw": 800,
  "investor": "Sev.en Energy",
  "start": "Operating; closure at least 31 Mar 2027 (may be later)",
  "horizonYear": 2025,
  "coords": [
   50.04,
   15.45
  ],
  "desc": "TSO CEPS says closure no longer threatens grid security."
 },
 {
  "id": "cz-coal-prunerov",
  "country": "CZ",
  "name": "Prunerov II (CZ)",
  "fuel": "Lignite",
  "power": "1,050 MW",
  "powerMw": 1050,
  "investor": "CEZ",
  "start": "Operating; ~2030 (conversion to gas/biomass heat considered)",
  "horizonYear": 2025,
  "coords": [
   50.41,
   13.26
  ],
  "desc": "CEZ said in Mar 2026 it expects to run its coal plants to ~2030 and decides annually."
 },
 {
  "id": "cz-coal-tusimice",
  "country": "CZ",
  "name": "Tusimice II (CZ)",
  "fuel": "Lignite",
  "power": "800 MW",
  "powerMw": 800,
  "investor": "CEZ",
  "start": "Operating; ~2028-2030",
  "horizonYear": 2025,
  "coords": [
   50.38,
   13.32
  ],
  "desc": "Neighbouring battery site; CEZ coal fleet expected to close by ~2030."
 },
 {
  "id": "cz-coal-ledvice",
  "country": "CZ",
  "name": "Ledvice IV (CZ)",
  "fuel": "Lignite",
  "power": "660 MW",
  "powerMw": 660,
  "investor": "CEZ",
  "start": "Operating; ~2030-2033",
  "horizonYear": 2025,
  "coords": [
   50.55,
   13.77
  ],
  "desc": "Newest Czech lignite unit (2017), likely last to close."
 },
 {
  "id": "cz-coal-opatovice",
  "country": "CZ",
  "name": "Opatovice (CZ)",
  "fuel": "Hard coal/lignite",
  "power": "340 MW",
  "powerMw": 340,
  "investor": "EP Group",
  "start": "Operating; boilers close as new gas units arrive from end-2027",
  "horizonYear": 2025,
  "coords": [
   50.05,
   15.85
  ],
  "desc": "Gas conversion of the CHP; first CCGT unit due end 2027, one boiler stops per unit."
 },
 {
  "id": "rs-coal-tent-a",
  "country": "RS",
  "name": "Nikola Tesla A (RS)",
  "power": "1,745 MW",
  "powerMw": 1745,
  "investor": "EPS",
  "start": "Operating (no firm closure date)",
  "horizonYear": 2025,
  "coords": [
   44.67,
   20.16
  ],
  "desc": "Six-unit lignite plant at Obrenovac, Serbia's largest; capacity approximate.",
  "fuel": "Lignite"
 },
 {
  "id": "rs-coal-tent-b",
  "country": "RS",
  "name": "Nikola Tesla B (RS)",
  "power": "1,300 MW",
  "powerMw": 1300,
  "investor": "EPS",
  "start": "Operating (no firm closure date)",
  "horizonYear": 2025,
  "coords": [
   44.64,
   20.03
  ],
  "desc": "Two large lignite units west of Obrenovac.",
  "fuel": "Lignite"
 },
 {
  "id": "rs-coal-kostolac-b",
  "country": "RS",
  "name": "Kostolac B (incl. B3) (RS)",
  "power": "1,050 MW",
  "powerMw": 1050,
  "investor": "EPS",
  "start": "Operating (B3 added 2024-25)",
  "horizonYear": 2025,
  "coords": [
   44.73,
   21.2
  ],
  "desc": "Two older 350 MW-class units plus the new 350 MW B3 built by China's CMEC.",
  "fuel": "Lignite"
 },
 {
  "id": "rs-coal-kostolac-a",
  "country": "RS",
  "name": "Kostolac A (RS)",
  "power": "310 MW",
  "powerMw": 310,
  "investor": "EPS",
  "start": "Operating (retirement expected around 2030; uncertain)",
  "horizonYear": 2025,
  "coords": [
   44.73,
   21.17
  ],
  "desc": "Two old units supplying power and district heat.",
  "fuel": "Lignite"
 },
 {
  "id": "rs-coal-kolubara-a",
  "country": "RS",
  "name": "Kolubara A (RS)",
  "power": "270 MW",
  "powerMw": 270,
  "investor": "EPS",
  "start": "Operating (past legal opt-out deadline)",
  "horizonYear": 2025,
  "coords": [
   44.49,
   20.29
  ],
  "desc": "Very old plant still running beyond its emissions-law lifetime limit.",
  "fuel": "Lignite"
 },
 {
  "id": "ba-coal-tuzla",
  "country": "BA",
  "name": "Tuzla TPP (BA)",
  "power": "715 MW",
  "powerMw": 715,
  "investor": "Elektroprivreda BiH",
  "start": "Operating (units 3-4 overdue for closure)",
  "horizonYear": 2025,
  "coords": [
   44.52,
   18.61
  ],
  "desc": "Federation's largest coal plant; no formal closure date, available capacity below nameplate.",
  "fuel": "Lignite"
 },
 {
  "id": "ba-coal-kakanj",
  "country": "BA",
  "name": "Kakanj TPP (BA)",
  "power": "450 MW",
  "powerMw": 450,
  "investor": "Elektroprivreda BiH",
  "start": "Operating (unit 5 past deadline)",
  "horizonYear": 2025,
  "coords": [
   44.09,
   18.11
  ],
  "desc": "Brown coal and lignite plant also supplying heat.",
  "fuel": "Lignite"
 },
 {
  "id": "ba-coal-ugljevik",
  "country": "BA",
  "name": "Ugljevik TPP (BA)",
  "power": "300 MW",
  "powerMw": 300,
  "investor": "ERS",
  "start": "Operating",
  "horizonYear": 2025,
  "coords": [
   44.68,
   18.96
  ],
  "desc": "Single-unit brown coal plant in Republika Srpska.",
  "fuel": "Lignite"
 },
 {
  "id": "ba-coal-gacko",
  "country": "BA",
  "name": "Gacko TPP (BA)",
  "power": "300 MW",
  "powerMw": 300,
  "investor": "ERS",
  "start": "Operating",
  "horizonYear": 2025,
  "coords": [
   43.17,
   18.51
  ],
  "desc": "Single-unit lignite plant in eastern Herzegovina.",
  "fuel": "Lignite"
 },
 {
  "id": "ba-coal-stanari",
  "country": "BA",
  "name": "Stanari TPP (BA)",
  "power": "300 MW",
  "powerMw": 300,
  "investor": "EFT Group",
  "start": "2016 (operating)",
  "horizonYear": 2025,
  "coords": [
   44.75,
   17.83
  ],
  "desc": "Newest coal unit in the country, built by Dongfang Electric.",
  "fuel": "Lignite"
 },
 {
  "id": "me-coal-pljevlja",
  "country": "ME",
  "name": "Pljevlja TPP (ME)",
  "power": "225 MW",
  "powerMw": 225,
  "investor": "EPCG",
  "start": "Operating (retrofit 2025-26; no closure date)",
  "horizonYear": 2025,
  "coords": [
   43.34,
   19.33
  ],
  "desc": "Montenegro's only thermal plant, being ecologically reconstructed after a long 2025 outage.",
  "fuel": "Lignite"
 },
 {
  "id": "mk-coal-bitola",
  "country": "MK",
  "name": "REK Bitola (MK)",
  "power": "699 MW",
  "powerMw": 699,
  "investor": "ESM",
  "start": "Operating (phase-out 2030-2035 under discussion)",
  "horizonYear": 2025,
  "coords": [
   41.06,
   21.49
  ],
  "desc": "Three units; a draft plan closes one at a time up to 2035.",
  "fuel": "Lignite"
 },
 {
  "id": "xk-coal-kosova-b",
  "country": "XK",
  "name": "Kosova B (XK)",
  "power": "678 MW",
  "powerMw": 678,
  "investor": "KEK",
  "start": "Operating",
  "horizonYear": 2025,
  "coords": [
   42.69,
   21.06
  ],
  "desc": "Two 339 MW units near Obiliq.",
  "fuel": "Lignite"
 },
 {
  "id": "xk-coal-kosova-a",
  "country": "XK",
  "name": "Kosova A (XK)",
  "power": "610 MW",
  "powerMw": 610,
  "investor": "KEK",
  "start": "Operating (A3 rehabilitation stalled; no exit date)",
  "horizonYear": 2025,
  "coords": [
   42.68,
   21.09
  ],
  "desc": "Very old units; nameplate of the remaining units is about 610 MW but available output is much lower.",
  "fuel": "Lignite"
 },
 {
  "id": "ie-coal-moneypoint",
  "country": "IE",
  "name": "Moneypoint (IE)",
  "fuel": "Hard coal",
  "power": "915 MW",
  "powerMw": 915,
  "investor": "ESB",
  "start": "Coal ended June 2025; heavy-fuel-oil reserve until 2029",
  "horizonYear": 2025,
  "coords": [
   52.61,
   -9.42
  ],
  "desc": "Ireland's last coal plant, now out-of-market backup on oil; ESB is seeking consent for HVO-fuelled turbines of up to 350 MW each."
 },
 {
  "id": "si-coal-sostanj",
  "country": "SI",
  "name": "Sostanj (TES) (SI)",
  "fuel": "Lignite",
  "power": "900 MW",
  "powerMw": 900,
  "investor": "HSE",
  "start": "Operating (coal exit by 2033 at the latest)",
  "horizonYear": 2025,
  "coords": [
   46.372,
   15.053
  ],
  "desc": "Unit 6 (600 MW, 2015) plus older capacity (total approximate); heavy losses may force closure before 2033."
 },
 {
  "id": "tr-coal-zetes",
  "country": "TR",
  "name": "ZETES 1-3 (Çatalağzı) (TR)",
  "power": "2,790 MW",
  "powerMw": 2790,
  "investor": "Eren Holding",
  "start": "Operating (2010-2016; no closure date)",
  "horizonYear": 2025,
  "coords": [
   41.52,
   31.9
  ],
  "desc": "Turkey's largest imported-coal complex, on the Black Sea coast in Zonguldak.",
  "fuel": "Hard coal"
 },
 {
  "id": "tr-coal-afsin-b",
  "country": "TR",
  "name": "Afşin-Elbistan B (TR)",
  "power": "1,440 MW",
  "powerMw": 1440,
  "investor": "EÜAŞ (state)",
  "start": "Operating (no closure date)",
  "horizonYear": 2025,
  "coords": [
   38.35,
   37.02
  ],
  "desc": "State-owned lignite plant in Kahramanmaraş, running well below capacity for years.",
  "fuel": "Lignite"
 },
 {
  "id": "tr-coal-afsin-a",
  "country": "TR",
  "name": "Afşin-Elbistan A (TR)",
  "power": "1,355 MW",
  "powerMw": 1355,
  "investor": "Çelikler Holding",
  "start": "Operating (no closure date)",
  "horizonYear": 2025,
  "coords": [
   38.35,
   36.98
  ],
  "desc": "Old lignite plant. A court cancelled the environmental approval for two new units (688 MW) in July 2026; the ruling was appealed.",
  "fuel": "Lignite"
 },
 {
  "id": "tr-coal-cenal",
  "country": "TR",
  "name": "Cenal Karabiga (TR)",
  "power": "1,320 MW",
  "powerMw": 1320,
  "investor": "Cenal Elektrik (Cengiz and Alarko)",
  "start": "Operating (2017; no closure date)",
  "horizonYear": 2025,
  "coords": [
   40.42,
   27.3
  ],
  "desc": "Imported-coal plant on the Marmara coast. A 1,050 MW extra unit entered environmental assessment in June 2026 (not counted here).",
  "fuel": "Hard coal"
 },
 {
  "id": "tr-coal-hunutlu",
  "country": "TR",
  "name": "Emba Hunutlu (TR)",
  "power": "1,320 MW",
  "powerMw": 1320,
  "investor": "Shanghai Electric Power and local partners",
  "start": "Operating (2022; no closure date)",
  "horizonYear": 2025,
  "coords": [
   36.77,
   35.79
  ],
  "desc": "Chinese-backed imported-coal plant in Yumurtalık, Adana; the last coal plant built in Turkey.",
  "fuel": "Hard coal"
 },
 {
  "id": "tr-coal-isken",
  "country": "TR",
  "name": "İsken Sugözü (TR)",
  "power": "1,320 MW",
  "powerMw": 1320,
  "investor": "OYAK",
  "start": "Operating (2003; no closure date)",
  "horizonYear": 2025,
  "coords": [
   36.82,
   35.87
  ],
  "desc": "Imported-coal plant at Sugözü, Adana.",
  "fuel": "Hard coal"
 },
 {
  "id": "tr-coal-atlas",
  "country": "TR",
  "name": "Atlas İskenderun (TR)",
  "power": "1,200 MW",
  "powerMw": 1200,
  "investor": "Diler Holding",
  "start": "Operating (2014; no closure date)",
  "horizonYear": 2025,
  "coords": [
   36.79,
   36.18
  ],
  "desc": "Supercritical imported-coal plant on İskenderun Bay; also quoted as 1,260 MW. Location approximate.",
  "fuel": "Hard coal"
 },
 {
  "id": "tr-coal-bekirli",
  "country": "TR",
  "name": "İÇDAŞ Bekirli (TR)",
  "power": "1,200 MW",
  "powerMw": 1200,
  "investor": "İÇDAŞ",
  "start": "Operating (2011-2015; no closure date)",
  "horizonYear": 2025,
  "coords": [
   40.42,
   27.1
  ],
  "desc": "Imported-coal units at Bekirli near Biga; location approximate.",
  "fuel": "Hard coal"
 },
 {
  "id": "tr-coal-soma-b",
  "country": "TR",
  "name": "Soma B (TR)",
  "power": "990 MW",
  "powerMw": 990,
  "investor": "Anadolu Birlik Holding (Konya Şeker)",
  "start": "Operating (no closure date)",
  "horizonYear": 2025,
  "coords": [
   39.19,
   27.64
  ],
  "desc": "Old lignite plant in Manisa; 990 MW nameplate, but some units are reported shut or on temporary permits (660 MW also quoted).",
  "fuel": "Lignite"
 },
 {
  "id": "tr-coal-kemerkoy",
  "country": "TR",
  "name": "Kemerköy (TR)",
  "power": "630 MW",
  "powerMw": 630,
  "investor": "YK Enerji (Limak and IC İçtaş)",
  "start": "Operating (no closure date)",
  "horizonYear": 2025,
  "coords": [
   37.03,
   27.9
  ],
  "desc": "Lignite plant on Gökova Bay; lists give 630-698 MW. Engineering chambers argued in 2026 that it could be closed.",
  "fuel": "Lignite"
 },
 {
  "id": "tr-coal-yatagan",
  "country": "TR",
  "name": "Yatağan (TR)",
  "power": "630 MW",
  "powerMw": 630,
  "investor": "Aydem group",
  "start": "Operating (no closure date)",
  "horizonYear": 2025,
  "coords": [
   37.34,
   28.1
  ],
  "desc": "Lignite plant in Muğla; lists give 630-666 MW. Owner not re-verified in 2026.",
  "fuel": "Lignite"
 },
 {
  "id": "tr-coal-cayirhan",
  "country": "TR",
  "name": "Çayırhan (TR)",
  "power": "620 MW",
  "powerMw": 620,
  "investor": "Akçadağ İnşaat Enerji Madencilik (from 2025)",
  "start": "Operating (privatised 2025; no closure date)",
  "horizonYear": 2025,
  "coords": [
   40.1,
   31.69
  ],
  "desc": "Lignite plant and mine west of Ankara; the planned Çayırhan B project stalled.",
  "fuel": "Lignite"
 },
 {
  "id": "tr-coal-seyitomer",
  "country": "TR",
  "name": "Seyitömer (TR)",
  "power": "600 MW",
  "powerMw": 600,
  "investor": "Çelikler Holding",
  "start": "Operating (no closure date)",
  "horizonYear": 2025,
  "coords": [
   39.58,
   29.87
  ],
  "desc": "Lignite plant near Kütahya.",
  "fuel": "Lignite"
 },
 {
  "id": "tr-coal-soma-kolin",
  "country": "TR",
  "name": "Soma Kolin (TR)",
  "power": "510 MW",
  "powerMw": 510,
  "investor": "Kolin",
  "start": "Operating (2019; no closure date)",
  "horizonYear": 2025,
  "coords": [
   39.17,
   27.56
  ],
  "desc": "Circulating fluidised bed lignite plant in the Soma basin; location approximate.",
  "fuel": "Lignite"
 },
 {
  "id": "tr-coal-kangal",
  "country": "TR",
  "name": "Kangal (TR)",
  "power": "457 MW",
  "powerMw": 457,
  "investor": "Konya Şeker (put up for sale)",
  "start": "Operating status uncertain (output paused for lack of coal; sale tender 23 December 2026)",
  "horizonYear": 2025,
  "coords": [
   39.09,
   37.29
  ],
  "desc": "Lignite plant in Sivas offered for sale with its mine at a USD 295 million base price; outcome not yet known.",
  "fuel": "Lignite"
 },
 {
  "id": "tr-coal-tufanbeyli",
  "country": "TR",
  "name": "Tufanbeyli (TR)",
  "power": "450 MW",
  "powerMw": 450,
  "investor": "Enerjisa Üretim",
  "start": "Operating (2016; no closure date)",
  "horizonYear": 2025,
  "coords": [
   38.24,
   36.22
  ],
  "desc": "Fluidised bed lignite plant in northern Adana.",
  "fuel": "Lignite"
 }
]);
HYDRO_PLANTS.push(...[
 {
  "id": "es-hydro-cortes-la-muela",
  "fuel": "Pumped-storage plant (PSH)",
  "name": "Cortes-La Muela (ES)",
  "power": "1,772 MW",
  "powerMw": 1772,
  "investor": "Iberdrola",
  "start": "Operating (La Muela I-II built in stages; Cortes II)",
  "horizonYear": 2025,
  "coords": [
   39.21,
   -0.93
  ],
  "desc": "Largest pumped-storage complex in Spain on the Jucar river, Valencia.",
  "country": "ES"
 },
 {
  "id": "es-hydro-aldeadavila",
  "fuel": "Pumped-storage plant (PSH)",
  "name": "Aldeadavila (ES)",
  "power": "~1,240 MW",
  "powerMw": 1240,
  "investor": "Iberdrola",
  "start": "Operating (since 1963, upgraded)",
  "horizonYear": 2025,
  "coords": [
   41.2,
   -6.68
  ],
  "desc": "Large Douro plant on the Spain-Portugal border with a reversible unit.",
  "country": "ES"
 },
 {
  "id": "es-hydro-villarino",
  "fuel": "Pumped-storage plant (PSH)",
  "name": "Villarino (ES)",
  "power": "~857 MW",
  "powerMw": 857,
  "investor": "Iberdrola",
  "start": "Operating",
  "horizonYear": 2025,
  "coords": [
   41.27,
   -6.35
  ],
  "desc": "Pumped-storage plant fed from the Almendra reservoir, Salamanca.",
  "country": "ES"
 },
 {
  "id": "es-hydro-alcantara",
  "fuel": "Hydropower plant (reservoir)",
  "name": "Jose Maria de Oriol / Alcantara (ES)",
  "power": "~915 MW",
  "powerMw": 915,
  "investor": "Iberdrola",
  "start": "Operating",
  "horizonYear": 2025,
  "coords": [
   39.72,
   -6.88
  ],
  "desc": "Tagus reservoir plant in Caceres, among Spain's largest conventional hydro stations.",
  "country": "ES"
 },
 {
  "id": "es-hydro-aguayo-2",
  "fuel": "Pumped-storage plant (PSH)",
  "name": "Aguayo II (ES)",
  "power": "1,360 MW (total after expansion; existing 360 MW)",
  "powerMw": 1360,
  "investor": "Repsol",
  "start": "2030 (planned; EU project of common interest)",
  "horizonYear": 2030,
  "coords": [
   43.06,
   -4.12
  ],
  "desc": "Expansion of the 1982 Aguayo plant in Cantabria by about 1,000 MW; it received a EUR 180 million EU grant in Feb 2026.",
  "country": "ES"
 },
 {
  "id": "es-hydro-salto-chira",
  "fuel": "Pumped-storage plant (PSH)",
  "name": "Salto de Chira (ES)",
  "power": "200 MW / 3.5 GWh",
  "powerMw": 200,
  "investor": "Red Electrica (REE)",
  "start": "2027-2028 (under construction)",
  "horizonYear": 2027,
  "coords": [
   27.93,
   -15.6
  ],
  "desc": "200 MW / 3.5 GWh pumped-storage plant in Gran Canaria for the island grid; below 500 MW threshold but kept as a key planned PSH.",
  "country": "ES"
 },
 {
  "id": "it-hydro-entracque",
  "fuel": "Pumped-storage plant (PSH)",
  "name": "Entracque / Chiotas-Piastra (IT)",
  "power": "~1,317 MW",
  "powerMw": 1317,
  "investor": "Enel",
  "start": "Operating (1970s-80s)",
  "horizonYear": 2025,
  "coords": [
   44.22,
   7.4
  ],
  "desc": "Italy's largest pumped-storage complex in Piedmont.",
  "country": "IT"
 },
 {
  "id": "it-hydro-presenzano",
  "fuel": "Pumped-storage plant (PSH)",
  "name": "Presenzano (IT)",
  "power": "~1,000 MW",
  "powerMw": 1000,
  "investor": "Enel",
  "start": "Operating (1992)",
  "horizonYear": 2025,
  "coords": [
   41.39,
   14.03
  ],
  "desc": "Pumped-storage plant in Campania with four 250 MW units.",
  "country": "IT"
 },
 {
  "id": "it-hydro-edolo",
  "fuel": "Pumped-storage plant (PSH)",
  "name": "Edolo (IT)",
  "power": "~1,000 MW",
  "powerMw": 1000,
  "investor": "A2A",
  "start": "Operating",
  "horizonYear": 2025,
  "coords": [
   46.18,
   10.33
  ],
  "desc": "Alpine pumped-storage plant in Lombardy; Italy plans a MACSE tender for new pumped storage.",
  "country": "IT"
 },
 {
  "id": "fr-hydro-grand-maison",
  "name": "Grand'Maison (FR)",
  "country": "FR",
  "fuel": "Pumped-storage plant (PSH)",
  "power": "1,800 MW",
  "powerMw": 1800,
  "investor": "EDF",
  "start": "1985-1987 (operating)",
  "horizonYear": 2025,
  "coords": [
   45.24,
   6.12
  ],
  "desc": "France's largest pumped-storage plant in the Isere Alps."
 },
 {
  "id": "fr-hydro-montezic",
  "name": "Montezic (FR)",
  "country": "FR",
  "fuel": "Pumped-storage plant (PSH)",
  "power": "910 MW",
  "powerMw": 910,
  "investor": "EDF",
  "start": "1982 (operating)",
  "horizonYear": 2025,
  "coords": [
   44.69,
   2.65
  ],
  "desc": "Pumped storage on the Truyere, Aveyron."
 },
 {
  "id": "fr-hydro-revin",
  "name": "Revin (FR)",
  "country": "FR",
  "fuel": "Pumped-storage plant (PSH)",
  "power": "800 MW",
  "powerMw": 800,
  "investor": "EDF",
  "start": "1976 (operating)",
  "horizonYear": 2025,
  "coords": [
   49.93,
   4.64
  ],
  "desc": "Ardennes pumped storage on the Meuse."
 },
 {
  "id": "fr-hydro-cheylas",
  "name": "Le Cheylas (FR)",
  "country": "FR",
  "fuel": "Pumped-storage plant (PSH)",
  "power": "480 MW",
  "powerMw": 480,
  "investor": "EDF",
  "start": "1979 (operating)",
  "horizonYear": 2025,
  "coords": [
   45.43,
   6.03
  ],
  "desc": "Pumped storage in the Isere valley, slightly below the 500 MW threshold."
 },
 {
  "id": "pt-hydro-alqueva",
  "name": "Alqueva I and II (PT)",
  "country": "PT",
  "fuel": "Hydropower plant (reservoir, partly pumped)",
  "power": "516 MW",
  "powerMw": 516,
  "investor": "EDP",
  "start": "2004; Alqueva II 2013 (operating)",
  "horizonYear": 2025,
  "coords": [
   38.2,
   -7.49
  ],
  "desc": "Alqueva dam complex; II is reversible. Capacity approximate."
 },
 {
  "id": "pt-hydro-tamega",
  "name": "Tamega complex: Gouvaes, Daivoes, Alto Tamega (PT)",
  "country": "PT",
  "fuel": "Pumped-storage plant (PSH)",
  "power": "1,158 MW",
  "powerMw": 1158,
  "investor": "Iberdrola",
  "start": "2022-2024 (operating)",
  "horizonYear": 2025,
  "coords": [
   41.45,
   -7.85
  ],
  "desc": "Alto Tamega system: Gouvaes (880 MW PSH), Daivoes (118 MW) and Alto Tamega (160 MW), total 1,158 MW; coordinates approximate. Some Iberdrola pages quote a larger combined figure."
 },
 {
  "id": "pt-hydro-venda-nova-iii",
  "name": "Venda Nova III (PT)",
  "country": "PT",
  "fuel": "Pumped-storage plant (PSH)",
  "power": "736 MW",
  "powerMw": 736,
  "investor": "EDP",
  "start": "2016 (operating)",
  "horizonYear": 2025,
  "coords": [
   41.69,
   -7.97
  ],
  "desc": "Reversible expansion of the Venda Nova scheme; coordinates and capacity from memory, verify."
 },
 {
  "id": "pt-hydro-frades-ii",
  "name": "Frades II (PT)",
  "country": "PT",
  "fuel": "Pumped-storage plant (PSH)",
  "power": "780 MW",
  "powerMw": 780,
  "investor": "EDP",
  "start": "2017 (operating)",
  "horizonYear": 2025,
  "coords": [
   41.67,
   -8.03
  ],
  "desc": "Variable-speed pumped storage near Salamonde; capacity from memory, verify."
 },
 {
  "id": "gr-hydro-kremasta",
  "country": "GR",
  "name": "Kremasta (GR)",
  "fuel": "Hydropower plant (reservoir)",
  "power": "437 MW",
  "powerMw": 437,
  "investor": "PPC",
  "start": "Operating (1965)",
  "horizonYear": 2025,
  "coords": [
   38.88,
   21.5
  ],
  "desc": "Largest Greek hydro plant."
 },
 {
  "id": "gr-hydro-thisavros",
  "country": "GR",
  "name": "Thisavros (GR)",
  "fuel": "Hydropower plant (reservoir)",
  "power": "384 MW",
  "powerMw": 384,
  "investor": "PPC",
  "start": "Operating (1997)",
  "horizonYear": 2025,
  "coords": [
   41.33,
   24.17
  ],
  "desc": "Nestos river cascade."
 },
 {
  "id": "gr-hydro-polyfyto",
  "country": "GR",
  "name": "Polyphyto (GR)",
  "fuel": "Hydropower plant (reservoir)",
  "power": "375 MW",
  "powerMw": 375,
  "investor": "PPC",
  "start": "Operating (1975)",
  "horizonYear": 2025,
  "coords": [
   40.28,
   22.0
  ],
  "desc": "Aliakmon river."
 },
 {
  "id": "gr-hydro-amfilochia",
  "country": "GR",
  "name": "Amfilochia pumped storage (GR)",
  "fuel": "Pumped-storage plant (PSH)",
  "power": "680 MW turbine / 730 MW pumping",
  "powerMw": 680,
  "investor": "Terna Energy (Masdar)",
  "start": "2027 (under construction; 2026 target slipped, status unverified)",
  "horizonYear": 2027,
  "coords": [
   38.85,
   21.17
  ],
  "desc": "Terna Energy (Masdar) PSH, over EUR 600M, Andritz supplies six reversible pump-turbines, EUR 250M state support; still under construction in 2026, completion 2026-27 not confirmed."
 },
 {
  "id": "at-hydro-kops-ii",
  "country": "AT",
  "name": "Kops II (AT)",
  "fuel": "Pumped-storage plant (PSH)",
  "power": "525 MW",
  "powerMw": 525,
  "investor": "illwerke vkw",
  "start": "Operating (2008)",
  "horizonYear": 2025,
  "coords": [
   47.07,
   10.03
  ],
  "desc": "Vorarlberg PSH; one source also lists 450 MW."
 },
 {
  "id": "at-hydro-limberg-iii",
  "country": "AT",
  "name": "Limberg III / Kaprun (AT)",
  "fuel": "Pumped-storage plant (PSH)",
  "power": "480 MW",
  "powerMw": 480,
  "investor": "Verbund",
  "start": "2025 opened; full return expected end 2026 after rotor repairs",
  "horizonYear": 2026,
  "coords": [
   47.19,
   12.71
  ],
  "desc": "New Kaprun PSH; rotor insulation damage found in commissioning, repairs through winter 2026."
 },
 {
  "id": "at-hydro-limberg-ii",
  "country": "AT",
  "name": "Limberg II / Kaprun (AT)",
  "fuel": "Pumped-storage plant (PSH)",
  "power": "480 MW",
  "powerMw": 480,
  "investor": "Verbund",
  "start": "Operating (2011)",
  "horizonYear": 2025,
  "coords": [
   47.19,
   12.71
  ],
  "desc": "Kaprun upper stage; Limberg I offline after Nov 2025 transformer failure."
 },
 {
  "id": "at-hydro-malta",
  "country": "AT",
  "name": "Malta Hauptstufe (AT)",
  "fuel": "Hydropower plant (reservoir)",
  "power": "730 MW",
  "powerMw": 730,
  "investor": "Verbund",
  "start": "Operating (1979)",
  "horizonYear": 2025,
  "coords": [
   46.93,
   13.52
  ],
  "desc": "Koelnbrein reservoir cascade, Carinthia."
 },
 {
  "id": "at-hydro-reisseck-ii",
  "country": "AT",
  "name": "Reisseck II (AT)",
  "fuel": "Pumped-storage plant (PSH)",
  "power": "430 MW",
  "powerMw": 430,
  "investor": "Verbund",
  "start": "Operating (2022)",
  "horizonYear": 2025,
  "coords": [
   46.9,
   13.35
  ],
  "desc": "Verbund PSH extension of Reisseck-Kreuzeck."
 },
 {
  "id": "at-hydro-obervermunt-ii",
  "country": "AT",
  "name": "Obervermunt II (AT)",
  "fuel": "Pumped-storage plant (PSH)",
  "power": "360 MW",
  "powerMw": 360,
  "investor": "illwerke vkw (EnBW co-financed)",
  "start": "Operating (2018/19)",
  "horizonYear": 2025,
  "coords": [
   46.98,
   10.09
  ],
  "desc": "Montafon PSH, 2 x 180 MW."
 },
 {
  "id": "hr-hydro-zakucac",
  "country": "HR",
  "name": "Zakucac (HR)",
  "fuel": "Hydropower plant (reservoir)",
  "power": "538 MW",
  "powerMw": 538,
  "investor": "HEP Proizvodnja",
  "start": "Operating (1962; extended)",
  "horizonYear": 2025,
  "coords": [
   43.43,
   16.76
  ],
  "desc": "Largest Croatian hydro plant on the Cetina."
 },
 {
  "id": "hr-hydro-velebit",
  "country": "HR",
  "name": "Velebit PSH (HR)",
  "fuel": "Pumped-storage plant (PSH)",
  "power": "276 MW",
  "powerMw": 276,
  "investor": "HEP Proizvodnja",
  "start": "Operating (1984); Koncar rehabilitation contract signed",
  "horizonYear": 2025,
  "coords": [
   44.2,
   15.52
  ],
  "desc": "Reversible plant; below 300 MW but Croatia's main PSH. A new 160 MW Vinodol PSH is in EIA."
 },
 {
  "id": "bg-hydro-chaira",
  "country": "BG",
  "name": "Chaira PSH (BG)",
  "fuel": "Pumped-storage plant (PSH)",
  "power": "864 MW",
  "powerMw": 864,
  "investor": "NEK (National Electricity Company)",
  "start": "Offline since Mar 2022; units returning 2026, full restoration ~mid 2027",
  "horizonYear": 2027,
  "coords": [
   42.17,
   23.83
  ],
  "desc": "Toshiba MoU Apr 2026; EUR 350M Yadenitsa-Belkemen dam tender for more water."
 },
 {
  "id": "bg-hydro-belmeken",
  "country": "BG",
  "name": "Belmeken (BG)",
  "fuel": "Pumped-storage plant (PSH)",
  "power": "375 MW",
  "powerMw": 375,
  "investor": "NEK",
  "start": "Operating (1974)",
  "horizonYear": 2025,
  "coords": [
   42.2,
   23.78
  ],
  "desc": "Upper stage of the Belmeken-Sestrimo-Chaira cascade."
 },
 {
  "id": "bg-hydro-dospat",
  "country": "BG",
  "name": "Dospat / Batak new PSH (BG)",
  "fuel": "Pumped-storage plant (PSH)",
  "power": "800 MW",
  "powerMw": 800,
  "investor": "NEK",
  "start": "2036 (planned; PCI candidate, no FID)",
  "horizonYear": 2036,
  "coords": [
   41.67,
   24.15
  ],
  "desc": "Planned ~800 MW with ~14 GWh storage; one of ten PSH sites identified. Location approximate."
 },
 {
  "id": "ro-hydro-iron-gates-1",
  "country": "RO",
  "name": "Iron Gates I / Portile de Fier I (RO)",
  "fuel": "Run-of-river",
  "power": "1,050 MW",
  "powerMw": 1050,
  "investor": "Hidroelectrica (Romanian half; joint with Serbia)",
  "start": "Operating since 1972",
  "horizonYear": 2025,
  "coords": [
   44.67,
   22.52
  ],
  "desc": "Largest Romanian hydro plant (about 1,050 MW Romanian side of ~2.1 GW)."
 },
 {
  "id": "ro-hydro-lotru-ciunget",
  "country": "RO",
  "name": "Lotru-Ciunget (RO)",
  "fuel": "Hydropower plant (reservoir)",
  "power": "510 MW",
  "powerMw": 510,
  "investor": "Hidroelectrica",
  "start": "Operating since 1972-1984",
  "horizonYear": 2025,
  "coords": [
   45.37,
   23.87
  ],
  "desc": "Large reservoir plant (3 x 170 MW)."
 },
 {
  "id": "ro-hydro-tarnita",
  "country": "RO",
  "name": "Tarnita-Lapustesti PSH (RO)",
  "fuel": "Pumped-storage plant (PSH)",
  "power": "1,000 MW",
  "powerMw": 1000,
  "investor": "Hidroelectrica / EDF Power Solutions (50/50 JV, approved Jan 2026)",
  "start": "2036 (planned; no FID yet)",
  "horizonYear": 2036,
  "coords": [
   46.72,
   23.15
  ],
  "desc": "Project dates back to the 1980s; pre-feasibility study under way; estimated about EUR 1bn."
 },
 {
  "id": "cz-hydro-dlouhe-strane",
  "country": "CZ",
  "name": "Dlouhe Strane PSH (CZ)",
  "fuel": "Pumped-storage plant (PSH)",
  "power": "650 MW",
  "powerMw": 650,
  "investor": "CEZ",
  "start": "Operating since 1996",
  "horizonYear": 2025,
  "coords": [
   50.08,
   17.12
  ],
  "desc": "Largest Czech hydro plant, 2 x 325 MW."
 },
 {
  "id": "cz-hydro-dalesice",
  "country": "CZ",
  "name": "Dalesice PSH (CZ)",
  "fuel": "Pumped-storage plant (PSH)",
  "power": "480 MW",
  "powerMw": 480,
  "investor": "CEZ",
  "start": "Operating since 1978",
  "horizonYear": 2025,
  "coords": [
   49.11,
   16.07
  ],
  "desc": "4 x 120 MW pumped-storage unit."
 },
 {
  "id": "cz-hydro-orlik",
  "country": "CZ",
  "name": "Orlik (CZ)",
  "fuel": "Hydropower plant (reservoir)",
  "power": "364 MW",
  "powerMw": 364,
  "investor": "CEZ",
  "start": "Operating since 1961",
  "horizonYear": 2025,
  "coords": [
   49.51,
   14.17
  ],
  "desc": "Largest conventional hydro plant in Czechia."
 },
 {
  "id": "sk-hydro-gabcikovo",
  "country": "SK",
  "name": "Gabcikovo (SK)",
  "fuel": "Run-of-river",
  "power": "720 MW",
  "powerMw": 720,
  "investor": "Slovenske elektrarne",
  "start": "Operating since 1996",
  "horizonYear": 2025,
  "coords": [
   47.88,
   17.54
  ],
  "desc": "Run-of-river plant on the Danube bypass canal, 8 x 90 MW."
 },
 {
  "id": "sk-hydro-cierny-vah",
  "country": "SK",
  "name": "Cierny Vah PSH (SK)",
  "fuel": "Pumped-storage plant (PSH)",
  "power": "735 MW",
  "powerMw": 735,
  "investor": "Slovenske elektrarne",
  "start": "Operating since 1982",
  "horizonYear": 2025,
  "coords": [
   49.009,
   19.912
  ],
  "desc": "Largest Slovak pumped-storage plant, 4 x 184 MW; hybrid battery planned."
 },
 {
  "id": "rs-hydro-djerdap-1",
  "country": "RS",
  "name": "Djerdap 1 (Iron Gate I) (RS)",
  "power": "1,140 MW",
  "powerMw": 1140,
  "investor": "EPS",
  "start": "1970s (operating, revitalised)",
  "horizonYear": 2025,
  "coords": [
   44.67,
   22.53
  ],
  "desc": "Serbian half of the Iron Gate I plant on the Danube; capacity approximate.",
  "fuel": "Run-of-river"
 },
 {
  "id": "rs-hydro-djerdap-2",
  "country": "RS",
  "name": "Djerdap 2 (RS)",
  "power": "270 MW",
  "powerMw": 270,
  "investor": "EPS",
  "start": "1985 (operating)",
  "horizonYear": 2025,
  "coords": [
   44.3,
   22.56
  ],
  "desc": "Serbian share of the second Danube plant.",
  "fuel": "Run-of-river"
 },
 {
  "id": "rs-hydro-bajina-basta-psh",
  "country": "RS",
  "name": "Bajina Basta PSH (RS)",
  "power": "614 MW",
  "powerMw": 614,
  "investor": "EPS",
  "start": "1982 (operating)",
  "horizonYear": 2025,
  "coords": [
   43.95,
   19.41
  ],
  "desc": "Serbia's only large pumped-storage plant, linked to the Tara mountain reservoir.",
  "fuel": "Pumped-storage plant (PSH)"
 },
 {
  "id": "rs-hydro-bajina-basta",
  "country": "RS",
  "name": "Bajina Basta HPP (RS)",
  "power": "420 MW",
  "powerMw": 420,
  "investor": "EPS",
  "start": "1966 (operating)",
  "horizonYear": 2025,
  "coords": [
   43.97,
   19.41
  ],
  "desc": "Drina river plant at Perucac.",
  "fuel": "Hydropower plant (reservoir)"
 },
 {
  "id": "rs-hydro-bistrica",
  "country": "RS",
  "name": "Bistrica PSH (RS)",
  "power": "660 MW",
  "powerMw": 660,
  "investor": "EPS",
  "start": "2032 (planned; approximate)",
  "horizonYear": 2032,
  "coords": [
   43.47,
   19.7
  ],
  "desc": "Planned pumped storage with JICA financing targeted in 2027; older plans give 628 MW.",
  "fuel": "Pumped-storage plant (PSH)"
 },
 {
  "id": "ba-hydro-capljina",
  "country": "BA",
  "name": "Capljina PSH (BA)",
  "power": "440 MW",
  "powerMw": 440,
  "investor": "EP HZ HB",
  "start": "1979 (operating)",
  "horizonYear": 2025,
  "coords": [
   43.03,
   17.74
  ],
  "desc": "Reversible plant on the Trebisnjica system.",
  "fuel": "Pumped-storage plant (PSH)"
 },
 {
  "id": "ba-hydro-visegrad",
  "country": "BA",
  "name": "Visegrad HPP (BA)",
  "power": "315 MW",
  "powerMw": 315,
  "investor": "ERS",
  "start": "1989 (operating)",
  "horizonYear": 2025,
  "coords": [
   43.77,
   19.29
  ],
  "desc": "Drina river storage plant.",
  "fuel": "Hydropower plant (reservoir)"
 },
 {
  "id": "me-hydro-piva",
  "country": "ME",
  "name": "Piva HPP (ME)",
  "power": "342 MW",
  "powerMw": 342,
  "investor": "EPCG",
  "start": "1976 (operating)",
  "horizonYear": 2025,
  "coords": [
   43.27,
   18.84
  ],
  "desc": "High arch-dam plant at Mratinje.",
  "fuel": "Hydropower plant (reservoir)"
 },
 {
  "id": "me-hydro-perucica",
  "country": "ME",
  "name": "Perucica HPP (ME)",
  "power": "307 MW",
  "powerMw": 307,
  "investor": "EPCG",
  "start": "1960 (operating)",
  "horizonYear": 2025,
  "coords": [
   42.67,
   19.06
  ],
  "desc": "Plant fed from the Niksic reservoirs.",
  "fuel": "Hydropower plant (reservoir)"
 },
 {
  "id": "me-hydro-komarnica",
  "country": "ME",
  "name": "Komarnica HPP (ME)",
  "power": "172 MW",
  "powerMw": 172,
  "investor": "EPCG",
  "start": "2032 (planned; uncertain)",
  "horizonYear": 2032,
  "coords": [
   43.06,
   19.05
  ],
  "desc": "Contested new dam project, not yet under construction.",
  "fuel": "Hydropower plant (reservoir)"
 },
 {
  "id": "mk-hydro-vrutok",
  "country": "MK",
  "name": "Vrutok HPP (Mavrovo) (MK)",
  "power": "172 MW",
  "powerMw": 172,
  "investor": "ESM",
  "start": "1957 (operating)",
  "horizonYear": 2025,
  "coords": [
   41.77,
   20.84
  ],
  "desc": "Main station of the Mavrovo system.",
  "fuel": "Hydropower plant (reservoir)"
 },
 {
  "id": "mk-hydro-tikves",
  "country": "MK",
  "name": "Tikves HPP (MK)",
  "power": "116 MW",
  "powerMw": 116,
  "investor": "ESM",
  "start": "1968 (operating)",
  "horizonYear": 2025,
  "coords": [
   41.36,
   21.95
  ],
  "desc": "Storage plant on the Crna river.",
  "fuel": "Hydropower plant (reservoir)"
 },
 {
  "id": "mk-hydro-cebren",
  "country": "MK",
  "name": "Cebren PSH (MK)",
  "power": "333 MW",
  "powerMw": 333,
  "investor": "ESM with a partner (not finalised)",
  "start": "2034 (planned; uncertain)",
  "horizonYear": 2034,
  "coords": [
   41.13,
   21.8
  ],
  "desc": "Long-discussed pumped storage on the Crna river; repeated tenders have not reached construction.",
  "fuel": "Pumped-storage plant (PSH)"
 },
 {
  "id": "al-hydro-koman",
  "country": "AL",
  "name": "Koman HPP (AL)",
  "power": "600 MW",
  "powerMw": 600,
  "investor": "KESH",
  "start": "1985 (operating)",
  "horizonYear": 2025,
  "coords": [
   42.1,
   19.82
  ],
  "desc": "Largest station of the Drin cascade.",
  "fuel": "Hydropower plant (reservoir)"
 },
 {
  "id": "al-hydro-fierza",
  "country": "AL",
  "name": "Fierza HPP (AL)",
  "power": "500 MW",
  "powerMw": 500,
  "investor": "KESH",
  "start": "1978 (operating)",
  "horizonYear": 2025,
  "coords": [
   42.25,
   20.04
  ],
  "desc": "Head reservoir of the Drin cascade.",
  "fuel": "Hydropower plant (reservoir)"
 },
 {
  "id": "al-hydro-vau-i-dejes",
  "country": "AL",
  "name": "Vau i Dejes HPP (AL)",
  "power": "250 MW",
  "powerMw": 250,
  "investor": "KESH",
  "start": "1970s (operating)",
  "horizonYear": 2025,
  "coords": [
   42.01,
   19.63
  ],
  "desc": "Lowest large station on the Drin.",
  "fuel": "Hydropower plant (reservoir)"
 },
 {
  "id": "is-hydro-fljotsdalur",
  "country": "IS",
  "name": "Fljótsdalur (Kárahnjúkar) (IS)",
  "power": "690 MW",
  "powerMw": 690,
  "investor": "Landsvirkjun",
  "start": "2007 (operating)",
  "horizonYear": 2025,
  "coords": [
   64.96,
   -14.98
  ],
  "desc": "Iceland's largest power station, fed by the Kárahnjúkar dams; mainly supplies the Alcoa aluminium smelter.",
  "fuel": "Hydropower plant (reservoir)"
 },
 {
  "id": "is-hydro-burfell",
  "country": "IS",
  "name": "Búrfell I and II (IS)",
  "power": "370 MW",
  "powerMw": 370,
  "investor": "Landsvirkjun",
  "start": "1969 / 2018 (operating)",
  "horizonYear": 2025,
  "coords": [
   64.1,
   -19.83
  ],
  "desc": "270 MW original station on the Þjórsá plus the 100 MW underground Búrfell II.",
  "fuel": "Hydropower plant (reservoir)"
 },
 {
  "id": "is-hydro-hrauneyjafoss",
  "country": "IS",
  "name": "Hrauneyjafoss (IS)",
  "power": "210 MW",
  "powerMw": 210,
  "investor": "Landsvirkjun",
  "start": "1981 (operating)",
  "horizonYear": 2025,
  "coords": [
   64.2,
   -19.25
  ],
  "desc": "Station on the Tungnaá river in the south highlands.",
  "fuel": "Hydropower plant (reservoir)"
 },
 {
  "id": "is-hydro-blanda",
  "country": "IS",
  "name": "Blanda (IS)",
  "power": "150 MW",
  "powerMw": 150,
  "investor": "Landsvirkjun",
  "start": "1991 (operating)",
  "horizonYear": 2025,
  "coords": [
   65.4,
   -19.72
  ],
  "desc": "Underground station (3 x 50 MW) in north Iceland.",
  "fuel": "Hydropower plant (reservoir)"
 },
 {
  "id": "is-hydro-sigalda",
  "country": "IS",
  "name": "Sigalda (IS)",
  "power": "150 MW",
  "powerMw": 150,
  "investor": "Landsvirkjun",
  "start": "1978 (operating)",
  "horizonYear": 2025,
  "coords": [
   64.17,
   -19.13
  ],
  "desc": "Tungnaá station; a 65 MW extension is under construction.",
  "fuel": "Hydropower plant (reservoir)"
 },
 {
  "id": "is-hydro-sigalda-expansion",
  "country": "IS",
  "name": "Sigalda expansion (IS)",
  "power": "65 MW",
  "powerMw": 65,
  "investor": "Landsvirkjun",
  "start": "2029 (under construction)",
  "horizonYear": 2029,
  "coords": [
   64.175,
   -19.125
  ],
  "desc": "New 65 MW unit taking Sigalda to 215 MW; civil works by Ístak (Aarsleff), supervision EFLA, design COWI.",
  "fuel": "Hydropower plant (reservoir)"
 },
 {
  "id": "is-hydro-sultartangi",
  "country": "IS",
  "name": "Sultartangi (IS)",
  "power": "120 MW",
  "powerMw": 120,
  "investor": "Landsvirkjun",
  "start": "1999 (operating)",
  "horizonYear": 2025,
  "coords": [
   64.17,
   -19.57
  ],
  "desc": "Station in the Þjórsá-Tungnaá cascade.",
  "fuel": "Hydropower plant (reservoir)"
 },
 {
  "id": "is-hydro-budarhals",
  "country": "IS",
  "name": "Búðarháls (IS)",
  "power": "95 MW",
  "powerMw": 95,
  "investor": "Landsvirkjun",
  "start": "2014 (operating)",
  "horizonYear": 2025,
  "coords": [
   64.22,
   -19.37
  ],
  "desc": "Run of the Tungnaá cascade station; approximate location.",
  "fuel": "Hydropower plant (reservoir)"
 },
 {
  "id": "is-hydro-hvammur",
  "country": "IS",
  "name": "Hvammur (Hvammsvirkjun) (IS)",
  "power": "95 MW",
  "powerMw": 95,
  "investor": "Landsvirkjun",
  "start": "2029 (under construction; approximate)",
  "horizonYear": 2029,
  "coords": [
   64.07,
   -20.14
  ],
  "desc": "New station on the lower Þjórsá, construction started 2026; the project has faced permit litigation, so the date is uncertain.",
  "fuel": "Run-of-river"
 },
 {
  "id": "is-hydro-hellisheidi",
  "country": "IS",
  "name": "Hellisheiði geothermal (IS)",
  "power": "303 MW",
  "powerMw": 303,
  "investor": "Orka náttúrunnar (Reykjavík Energy)",
  "start": "2006-2011 (operating)",
  "horizonYear": 2025,
  "coords": [
   64.037,
   -21.401
  ],
  "desc": "Largest Icelandic geothermal plant (303 MWe nameplate plus district heat).",
  "fuel": "Geothermal"
 },
 {
  "id": "is-hydro-reykjanes",
  "country": "IS",
  "name": "Reykjanes geothermal (IS)",
  "power": "130 MW",
  "powerMw": 130,
  "investor": "HS Orka",
  "start": "2006 (operating; +30 MW since)",
  "horizonYear": 2025,
  "coords": [
   63.826,
   -22.682
  ],
  "desc": "High-temperature geothermal plant on the Reykjanes peninsula, expanded by 30 MW.",
  "fuel": "Geothermal"
 },
 {
  "id": "is-hydro-nesjavellir",
  "country": "IS",
  "name": "Nesjavellir geothermal (IS)",
  "power": "120 MW",
  "powerMw": 120,
  "investor": "Orka náttúrunnar (Reykjavík Energy)",
  "start": "1998-2005 (operating)",
  "horizonYear": 2025,
  "coords": [
   64.108,
   -21.256
  ],
  "desc": "Geothermal CHP supplying power and hot water to Reykjavík.",
  "fuel": "Geothermal"
 },
 {
  "id": "is-hydro-theistareykir",
  "country": "IS",
  "name": "Þeistareykir geothermal (IS)",
  "power": "90 MW",
  "powerMw": 90,
  "investor": "Landsvirkjun",
  "start": "2017-2018 (operating)",
  "horizonYear": 2025,
  "coords": [
   65.89,
   -16.96
  ],
  "desc": "North Iceland geothermal station; a further 45 MW unit is being studied.",
  "fuel": "Geothermal"
 },
 {
  "id": "is-hydro-svartsengi",
  "country": "IS",
  "name": "Svartsengi geothermal (IS)",
  "power": "85 MW",
  "powerMw": 85,
  "investor": "HS Orka",
  "start": "1976 onwards (operating; new 55 MW unit Dec 2025)",
  "horizonYear": 2025,
  "coords": [
   63.879,
   -22.432
  ],
  "desc": "Geothermal CHP near Grindavík. Current electric capacity is uncertain (sources range about 63-85 MW).",
  "fuel": "Geothermal"
 },
 {
  "id": "ch-hydro-bieudron",
  "country": "CH",
  "name": "Bieudron (Cleuson-Dixence) (CH)",
  "fuel": "Hydropower plant (reservoir)",
  "power": "1,269 MW",
  "powerMw": 1269,
  "investor": "Grande Dixence / Alpiq",
  "start": "Operating (1998)",
  "horizonYear": 2025,
  "coords": [
   46.18,
   7.25
  ],
  "desc": "High-head station fed by the Grande Dixence dam."
 },
 {
  "id": "ch-hydro-linthal",
  "country": "CH",
  "name": "Linth-Limmern (Linthal 2015) (CH)",
  "fuel": "Pumped-storage plant (PSH)",
  "power": "1,000 MW",
  "powerMw": 1000,
  "investor": "Kraftwerke Linth-Limmern (Axpo, Canton Glarus)",
  "start": "Operating (2016)",
  "horizonYear": 2025,
  "coords": [
   46.87,
   8.99
  ],
  "desc": "New pumped-storage units; the wider scheme is larger."
 },
 {
  "id": "ch-hydro-nant-de-drance",
  "country": "CH",
  "name": "Nant de Drance (CH)",
  "fuel": "Pumped-storage plant (PSH)",
  "power": "900 MW",
  "powerMw": 900,
  "investor": "Alpiq, SBB, IWB, FMV",
  "start": "Operating (2022)",
  "horizonYear": 2025,
  "coords": [
   46.07,
   6.93
  ],
  "desc": "Underground pumped storage between Emosson and Vieux Emosson."
 },
 {
  "id": "ch-hydro-veytaux",
  "country": "CH",
  "name": "Veytaux (FMHL+) (CH)",
  "fuel": "Pumped-storage plant (PSH)",
  "power": "480 MW",
  "powerMw": 480,
  "investor": "Forces Motrices Hongrin-Leman",
  "start": "Operating (1971; expanded 2016)",
  "horizonYear": 2025,
  "coords": [
   46.4,
   6.93
  ],
  "desc": "Pumped storage on Lake Geneva."
 },
 {
  "id": "ch-hydro-nendaz",
  "country": "CH",
  "name": "Nendaz (CH)",
  "fuel": "Hydropower plant (reservoir)",
  "power": "390 MW",
  "powerMw": 390,
  "investor": "Grande Dixence SA",
  "start": "Operating",
  "horizonYear": 2025,
  "coords": [
   46.18,
   7.31
  ],
  "desc": "Grande Dixence station."
 },
 {
  "id": "ch-hydro-grimsel-2",
  "country": "CH",
  "name": "Grimsel 2 (CH)",
  "fuel": "Pumped-storage plant (PSH)",
  "power": "350 MW",
  "powerMw": 350,
  "investor": "Kraftwerke Oberhasli (BKW and others)",
  "start": "Operating (1980)",
  "horizonYear": 2025,
  "coords": [
   46.57,
   8.33
  ],
  "desc": "Part of the Oberhasli complex; further upgrades (Grimsel 4) are planned."
 },
 {
  "id": "ch-hydro-biasca",
  "country": "CH",
  "name": "Biasca (Blenio) (CH)",
  "fuel": "Hydropower plant (reservoir)",
  "power": "330 MW",
  "powerMw": 330,
  "investor": "Blenio Kraftwerke",
  "start": "Operating",
  "horizonYear": 2025,
  "coords": [
   46.35,
   8.97
  ],
  "desc": "Ticino storage-hydro station."
 },
 {
  "id": "ch-hydro-mapragg",
  "country": "CH",
  "name": "Mapragg (CH)",
  "fuel": "Pumped-storage plant (PSH)",
  "power": "280 MW",
  "powerMw": 280,
  "investor": "Kraftwerke Sarganserland",
  "start": "Operating (1976)",
  "horizonYear": 2025,
  "coords": [
   46.99,
   9.47
  ],
  "desc": "Pumped storage in canton St Gallen."
 },
 {
  "id": "ie-hydro-turlough-hill",
  "country": "IE",
  "name": "Turlough Hill (IE)",
  "fuel": "Pumped-storage plant (PSH)",
  "power": "292 MW",
  "powerMw": 292,
  "investor": "ESB",
  "start": "Operating (1974)",
  "horizonYear": 2025,
  "coords": [
   53.03,
   -6.41
  ],
  "desc": "Ireland's only pumped-storage plant."
 },
 {
  "id": "si-hydro-kozjak",
  "country": "SI",
  "name": "Kozjak pumped storage (SI)",
  "fuel": "Pumped-storage plant (PSH)",
  "power": "440 MW",
  "powerMw": 440,
  "investor": "Dravske elektrarne Maribor (HSE)",
  "start": "2036 (long-planned; undated)",
  "horizonYear": 2036,
  "coords": [
   46.6,
   15.5
  ],
  "desc": "Long-planned scheme on the Drava; current status and capacity were not re-verified, location approximate."
 },
 {
  "id": "lu-hydro-vianden",
  "country": "LU",
  "name": "Vianden (LU)",
  "fuel": "Pumped-storage plant (PSH)",
  "power": "1,296 MW",
  "powerMw": 1296,
  "investor": "Societe Electrique de l'Our (SEO)",
  "start": "Operating (1962; 11th unit 2014)",
  "horizonYear": 2025,
  "coords": [
   49.95,
   6.175
  ],
  "desc": "Large pumped-storage plant connected mainly to the German grid."
 },
 {
  "id": "tr-hydro-ataturk",
  "country": "TR",
  "name": "Atatürk Dam (TR)",
  "power": "2,405 MW",
  "powerMw": 2405,
  "investor": "EÜAŞ (state)",
  "start": "1992 (operating)",
  "horizonYear": 2025,
  "coords": [
   37.48,
   38.32
  ],
  "desc": "Turkey's largest hydro plant, on the Euphrates.",
  "fuel": "Hydropower plant (reservoir)"
 },
 {
  "id": "tr-hydro-karakaya",
  "country": "TR",
  "name": "Karakaya Dam (TR)",
  "power": "1,800 MW",
  "powerMw": 1800,
  "investor": "EÜAŞ (state)",
  "start": "1987 (operating)",
  "horizonYear": 2025,
  "coords": [
   38.23,
   39.13
  ],
  "desc": "Euphrates plant upstream of Atatürk.",
  "fuel": "Hydropower plant (reservoir)"
 },
 {
  "id": "tr-hydro-keban",
  "country": "TR",
  "name": "Keban Dam (TR)",
  "power": "1,330 MW",
  "powerMw": 1330,
  "investor": "EÜAŞ (state)",
  "start": "1975 (operating)",
  "horizonYear": 2025,
  "coords": [
   38.81,
   38.75
  ],
  "desc": "First large dam on the Euphrates, in Elazığ.",
  "fuel": "Hydropower plant (reservoir)"
 },
 {
  "id": "tr-hydro-ilisu",
  "country": "TR",
  "name": "Ilısu Dam (TR)",
  "power": "1,200 MW",
  "powerMw": 1200,
  "investor": "EÜAŞ / DSİ (state)",
  "start": "2020 (operating)",
  "horizonYear": 2025,
  "coords": [
   37.53,
   41.85
  ],
  "desc": "Tigris dam in Mardin/Şırnak.",
  "fuel": "Hydropower plant (reservoir)"
 },
 {
  "id": "tr-hydro-altinkaya",
  "country": "TR",
  "name": "Altınkaya Dam (TR)",
  "power": "703 MW",
  "powerMw": 703,
  "investor": "EÜAŞ (state)",
  "start": "1988 (operating)",
  "horizonYear": 2025,
  "coords": [
   41.34,
   35.72
  ],
  "desc": "Kızılırmak reservoir plant in Samsun.",
  "fuel": "Hydropower plant (reservoir)"
 },
 {
  "id": "tr-hydro-birecik",
  "country": "TR",
  "name": "Birecik Dam (TR)",
  "power": "672 MW",
  "powerMw": 672,
  "investor": "EÜAŞ (state; built as build-operate-transfer)",
  "start": "2000 (operating)",
  "horizonYear": 2025,
  "coords": [
   37.05,
   37.89
  ],
  "desc": "Euphrates plant near Birecik.",
  "fuel": "Run-of-river"
 },
 {
  "id": "tr-hydro-deriner",
  "country": "TR",
  "name": "Deriner Dam (TR)",
  "power": "670 MW",
  "powerMw": 670,
  "investor": "EÜAŞ (state)",
  "start": "2013 (operating)",
  "horizonYear": 2025,
  "coords": [
   41.18,
   41.87
  ],
  "desc": "High arch dam on the Çoruh in Artvin.",
  "fuel": "Hydropower plant (reservoir)"
 },
 {
  "id": "tr-hydro-upper-kalekoy",
  "country": "TR",
  "name": "Upper Kaleköy Dam (TR)",
  "power": "627 MW",
  "powerMw": 627,
  "investor": "Kalehan",
  "start": "2018 (operating)",
  "horizonYear": 2025,
  "coords": [
   39.13,
   40.53
  ],
  "desc": "Murat river plant in Bingöl; location approximate.",
  "fuel": "Hydropower plant (reservoir)"
 },
 {
  "id": "tr-hydro-beyhan-1",
  "country": "TR",
  "name": "Beyhan 1 Dam (TR)",
  "power": "582 MW",
  "powerMw": 582,
  "investor": "Kalehan",
  "start": "2015 (operating)",
  "horizonYear": 2025,
  "coords": [
   38.77,
   40.2
  ],
  "desc": "Murat river plant; 582 MWe per the owner (550 MW also quoted). Location approximate.",
  "fuel": "Hydropower plant (reservoir)"
 },
 {
  "id": "tr-hydro-yusufeli",
  "country": "TR",
  "name": "Yusufeli Dam (TR)",
  "power": "558 MW",
  "powerMw": 558,
  "investor": "DSİ / EÜAŞ (state)",
  "start": "2024-2025 (operating)",
  "horizonYear": 2025,
  "coords": [
   40.82,
   41.72
  ],
  "desc": "Very high arch dam on the Çoruh in Artvin.",
  "fuel": "Hydropower plant (reservoir)"
 },
 {
  "id": "tr-hydro-oymapinar",
  "country": "TR",
  "name": "Oymapınar Dam (TR)",
  "power": "540 MW",
  "powerMw": 540,
  "investor": "Cengiz (Eti Alüminyum)",
  "start": "1984 (operating)",
  "horizonYear": 2025,
  "coords": [
   36.91,
   31.53
  ],
  "desc": "Manavgat river plant supplying the Seydişehir aluminium works.",
  "fuel": "Hydropower plant (reservoir)"
 },
 {
  "id": "tr-hydro-boyabat",
  "country": "TR",
  "name": "Boyabat Dam (TR)",
  "power": "513 MW",
  "powerMw": 513,
  "investor": "Doğuş Enerji and partners",
  "start": "2012 (operating)",
  "horizonYear": 2025,
  "coords": [
   41.36,
   34.78
  ],
  "desc": "Kızılırmak plant in Sinop province; owner not re-verified, location approximate.",
  "fuel": "Hydropower plant (reservoir)"
 },
 {
  "id": "tr-hydro-berke",
  "country": "TR",
  "name": "Berke Dam (TR)",
  "power": "510 MW",
  "powerMw": 510,
  "investor": "EÜAŞ (state)",
  "start": "2002 (operating)",
  "horizonYear": 2025,
  "coords": [
   37.51,
   36.45
  ],
  "desc": "Ceyhan river arch dam; location approximate.",
  "fuel": "Hydropower plant (reservoir)"
 },
 {
  "id": "tr-hydro-hasan-ugurlu",
  "country": "TR",
  "name": "Hasan Uğurlu Dam (TR)",
  "power": "500 MW",
  "powerMw": 500,
  "investor": "EÜAŞ (state)",
  "start": "1981 (operating)",
  "horizonYear": 2025,
  "coords": [
   40.92,
   36.64
  ],
  "desc": "Yeşilırmak plant in Samsun.",
  "fuel": "Hydropower plant (reservoir)"
 },
 {
  "id": "tr-hydro-lower-kalekoy",
  "country": "TR",
  "name": "Lower Kaleköy Dam (TR)",
  "power": "500 MW",
  "powerMw": 500,
  "investor": "Kalehan",
  "start": "2020-2021 (operating)",
  "horizonYear": 2025,
  "coords": [
   38.95,
   40.55
  ],
  "desc": "Murat river plant with GE turbines, combined with an 80 MW solar field; location approximate.",
  "fuel": "Hydropower plant (reservoir)"
 },
 {
  "id": "tr-hydro-gokcekaya-psh",
  "country": "TR",
  "name": "Gökçekaya pumped storage (TR)",
  "power": "1,400 MW",
  "powerMw": 1400,
  "investor": "EÜAŞ (state)",
  "start": "2032 or later (planned; uncertain)",
  "horizonYear": 2035,
  "coords": [
   40.04,
   31.02
  ],
  "desc": "4x350 MW pumped-storage scheme on the Sakarya, long studied with JICA and dropped from recent investment programmes. Separately, EÜAŞ put two pumped-storage plants totalling over 2,000 MW (sites not named) into its 2027 programme.",
  "fuel": "Pumped-storage plant (PSH)"
 }
]);
HVDC_CORRIDORS.push(...[
 {
  "id": "es-hvdc-bay-of-biscay",
  "power": "2.2 GW (VSC; cited as raising FR-ES capacity to 5 GW)",
  "name": "Bay of Biscay interconnector Gatika-Cubnezais (ES-FR)",
  "length": "~370 km (276 km subsea)",
  "investor": "INELFE (Red Electrica / RTE)",
  "start": "2028 (under construction; cable laying 2026-2027)",
  "horizonYear": 2028,
  "routeText": "Gatika (Basque Country) - subsea across Bay of Biscay - Cubnezais (Gironde)",
  "coords": [
   [
    43.37,
    -2.84
   ],
   [
    43.7,
    -3.2
   ],
   [
    44.4,
    -2.8
   ],
   [
    44.8,
    -1.6
   ],
   [
    45.07,
    -0.4
   ]
  ],
  "stations": [
   {
    "name": "Gatika",
    "coords": [
     43.37,
     -2.84
    ]
   },
   {
    "name": "Cubnezais",
    "coords": [
     45.07,
     -0.4
    ]
   }
  ],
  "desc": "First subsea FR-ES link with a 27 km underground French section; EIB loan EUR 1.6 bn and EU grant EUR 578 m. Commissioning around Q4 2028.",
  "country": "ES"
 },
 {
  "id": "it-hvdc-tyrrhenian-east",
  "power": "1 GW",
  "name": "Tyrrhenian Link East (IT)",
  "length": "~490 km",
  "investor": "Terna",
  "start": "2028 (cable laid 2025; converter stations pending)",
  "horizonYear": 2028,
  "routeText": "Eboli (Campania) - Termini Imerese area (Sicily)",
  "coords": [
   [
    40.62,
    15.05
   ],
   [
    40,
    14.7
   ],
   [
    39,
    14.3
   ],
   [
    38.2,
    13.9
   ]
  ],
  "stations": [
   {
    "name": "Eboli",
    "coords": [
     40.62,
     15.05
    ]
   },
   {
    "name": "Termini Imerese (Caracoli)",
    "coords": [
     37.98,
     13.7
    ]
   }
  ],
  "desc": "East branch of Terna's EUR 3.7 bn Tyrrhenian Link; sea cable installation completed in 2025.",
  "country": "IT"
 },
 {
  "id": "it-hvdc-tyrrhenian-west",
  "power": "1 GW",
  "name": "Tyrrhenian Link West (IT)",
  "length": "~480 km",
  "investor": "Terna",
  "start": "2028 (cable laid; converters pending)",
  "horizonYear": 2028,
  "routeText": "Fiumetorto (Sicily) - Selargius (Sardinia)",
  "coords": [
   [
    37.98,
    13.7
   ],
   [
    38.4,
    11.5
   ],
   [
    38.9,
    9.8
   ],
   [
    39.25,
    9.2
   ]
  ],
  "stations": [
   {
    "name": "Fiumetorto",
    "coords": [
     37.98,
     13.7
    ]
   },
   {
    "name": "Selargius",
    "coords": [
     39.25,
     9.2
    ]
   }
  ],
  "desc": "West branch linking Sicily and Sardinia; prerequisite for the Sardinian coal exit.",
  "country": "IT"
 },
 {
  "id": "it-hvdc-adriatic-link",
  "power": "1 GW",
  "name": "Adriatic Link (IT)",
  "length": "~250 km (2x210 km subsea + 40 km land)",
  "investor": "Terna",
  "start": "2028 (planned; EUR 1.5 bn financing signed 2025)",
  "horizonYear": 2028,
  "routeText": "Villanova/Cepagatti (Abruzzo) - Fano (Marche)",
  "coords": [
   [
    42.4,
    14.1
   ],
   [
    42.9,
    14.5
   ],
   [
    43.5,
    13.8
   ],
   [
    43.84,
    13.02
   ]
  ],
  "stations": [
   {
    "name": "Cepagatti",
    "coords": [
     42.4,
     14.1
    ]
   },
   {
    "name": "Fano",
    "coords": [
     43.84,
     13.02
    ]
   }
  ],
  "desc": "1 GW submarine DC link along the Adriatic coast; Prysmian won the cable order (about EUR 630 m).",
  "country": "IT"
 },
 {
  "id": "it-hvdc-sacoi3",
  "power": "0.4 GW",
  "name": "SA.CO.I.3 (IT-FR)",
  "length": "~400 km",
  "investor": "Terna (with EDF/RTE side on Corsica)",
  "start": "2028-2029 (under construction; approximate)",
  "horizonYear": 2029,
  "routeText": "Codrongianos (Sardinia) - Lucciana (Corsica) - Suvereto (Tuscany)",
  "coords": [
   [
    40.6,
    8.7
   ],
   [
    41.4,
    9.4
   ],
   [
    42.55,
    9.45
   ],
   [
    43,
    10.6
   ]
  ],
  "stations": [
   {
    "name": "Codrongianos",
    "coords": [
     40.6,
     8.7
    ]
   },
   {
    "name": "Suvereto",
    "coords": [
     43,
     10.6
    ]
   }
  ],
  "desc": "Rebuild of the Sardinia-Corsica-Italy cable at 400 MW; timing is uncertain.",
  "country": "IT"
 },
 {
  "id": "it-hvdc-elmed",
  "power": "0.6 GW",
  "name": "ELMED Italy-Tunisia (IT-TN)",
  "length": "~220 km",
  "investor": "Terna / STEG",
  "start": "2028 (planned; approximate)",
  "horizonYear": 2028,
  "routeText": "Partanna (Sicily) - Mlaabi (Tunisia)",
  "coords": [
   [
    37.72,
    12.9
   ],
   [
    37.4,
    12.2
   ],
   [
    37,
    11.6
   ]
  ],
  "stations": [
   {
    "name": "Partanna",
    "coords": [
     37.72,
     12.9
    ]
   },
   {
    "name": "Mlaabi",
    "coords": [
     37,
     11.2
    ]
   }
  ],
  "desc": "EUR 1.4 bn HVDC link with Hitachi Energy converters and Prysmian cable; completion date not confirmed in my sources.",
  "country": "IT"
 },
 {
  "id": "fr-hvdc-bay-of-biscay",
  "name": "Bay of Biscay FR-ES (FR)",
  "country": "FR",
  "power": "2 GW",
  "length": "~400 km",
  "investor": "RTE, REE (Inelfe)",
  "start": "~2028 (under construction)",
  "horizonYear": 2028,
  "routeText": "Cubnezais (Gironde) to Gatika (Basque Country)",
  "coords": [
   [
    45.0,
    -0.37
   ],
   [
    43.65,
    -1.45
   ],
   [
    43.75,
    -2.3
   ],
   [
    43.37,
    -2.84
   ]
  ],
  "stations": [
   {
    "name": "Cubnezais",
    "coords": [
     45.0,
     -0.37
    ]
   },
   {
    "name": "Gatika",
    "coords": [
     43.37,
     -2.84
    ]
   }
  ],
  "desc": "Subsea and underground HVDC doubling France-Spain capacity; date from memory, verify."
 },
 {
  "id": "fr-hvdc-celtic",
  "name": "Celtic Interconnector IE-FR (FR)",
  "country": "FR",
  "power": "700 MW",
  "length": "~575 km",
  "investor": "RTE, EirGrid",
  "start": "~2027-2028 (under construction)",
  "horizonYear": 2028,
  "routeText": "La Martyre (Brittany) to Knockraha (Cork)",
  "coords": [
   [
    48.45,
    -4.12
   ],
   [
    48.9,
    -5.3
   ],
   [
    50.3,
    -6.8
   ],
   [
    51.5,
    -8.0
   ],
   [
    51.95,
    -8.3
   ]
  ],
  "stations": [
   {
    "name": "La Martyre",
    "coords": [
     48.45,
     -4.12
    ]
   },
   {
    "name": "Knockraha",
    "coords": [
     51.95,
     -8.3
    ]
   }
  ],
  "desc": "First Ireland-France link; coordinates and date approximate."
 },
 {
  "id": "fr-hvdc-ifa2",
  "name": "IFA2 FR-GB (FR)",
  "country": "FR",
  "power": "1 GW",
  "length": "~240 km",
  "investor": "RTE, National Grid",
  "start": "2021 (operating)",
  "horizonYear": 2025,
  "routeText": "Tourbe (Normandy) to Chilling (Hampshire)",
  "coords": [
   [
    49.28,
    -0.19
   ],
   [
    49.8,
    -0.7
   ],
   [
    50.4,
    -1.1
   ],
   [
    50.84,
    -1.3
   ]
  ],
  "stations": [
   {
    "name": "Tourbe",
    "coords": [
     49.15,
     -0.2
    ]
   },
   {
    "name": "Chilling",
    "coords": [
     50.84,
     -1.3
    ]
   }
  ],
  "desc": "Second France-UK interconnector."
 },
 {
  "id": "fr-hvdc-eleclink",
  "name": "ElecLink FR-GB (FR)",
  "country": "FR",
  "power": "1 GW",
  "length": "~51 km",
  "investor": "Eurotunnel (ElecLink)",
  "start": "2022 (operating)",
  "horizonYear": 2025,
  "routeText": "Peuplingues to Folkestone through the Channel Tunnel",
  "coords": [
   [
    50.92,
    1.74
   ],
   [
    51.0,
    1.5
   ],
   [
    51.09,
    1.17
   ]
  ],
  "stations": [
   {
    "name": "Peuplingues",
    "coords": [
     50.92,
     1.74
    ]
   },
   {
    "name": "Folkestone",
    "coords": [
     51.09,
     1.17
    ]
   }
  ],
  "desc": "HVDC cable in the Channel Tunnel."
 },
 {
  "id": "pt-hvdc-pt-es-north",
  "name": "Beariz-Fontefria-Vila Fria PT-ES (PT)",
  "country": "PT",
  "power": "~1 GW added (400 kV AC)",
  "length": "~90-166 km (sources differ)",
  "investor": "REN, Red Electrica",
  "start": "2026 (inaugurated 2 July 2026)",
  "horizonYear": 2026,
  "routeText": "Northern 400 kV AC link, Galicia to Minho/Ponte de Lima",
  "coords": [
   [
    42.5,
    -8.15
   ],
   [
    42.1,
    -8.3
   ],
   [
    41.77,
    -8.58
   ],
   [
    41.41,
    -8.52
   ]
  ],
  "stations": [
   {
    "name": "Fontefria",
    "coords": [
     42.1,
     -8.3
    ]
   },
   {
    "name": "Ponte de Lima",
    "coords": [
     41.77,
     -8.58
    ]
   }
  ],
  "desc": "AC rather than HVDC; coordinates approximate. Raises exchange to about 4.2 GW (ES to PT) and 3.5 GW (PT to ES)."
 },
 {
  "id": "gr-hvdc-great-sea-interconnector",
  "country": "GR",
  "name": "Great Sea Interconnector Crete-Cyprus (GR/CY)",
  "power": "1 GW",
  "length": "~900 km (Crete-Cyprus)",
  "investor": "ADMIE (34%) and Meridiam (66%, signed Aug 2026)",
  "start": "2031 (planned; delayed by seabed surveys and Turkish objections)",
  "horizonYear": 2031,
  "routeText": "Crete (Damasta) to Cyprus (Kofinou) via deep Eastern Mediterranean seabed",
  "coords": [
   [
    35.35,
    25.05
   ],
   [
    35.0,
    27.0
   ],
   [
    34.7,
    30.0
   ],
   [
    34.7,
    32.5
   ],
   [
    34.78,
    33.35
   ]
  ],
  "stations": [
   {
    "name": "Damasta (Crete)",
    "coords": [
     35.35,
     25.05
    ]
   },
   {
    "name": "Kofinou (Cyprus)",
    "coords": [
     34.78,
     33.35
    ]
   }
  ],
  "desc": "Greece-Cyprus(-Israel) link: Meridiam to take 66% (signed Aug 2026, not fully closed), ADMIE 34%; Nexans cable schedule slipped; ADMIE says Greece-Cyprus section completes by end 2031; seabed surveys targeted by Mar 2027. Capacity 1 GW confirmed only by one source."
 },
 {
  "id": "gr-hvdc-crete-attica",
  "country": "GR",
  "name": "Crete-Attica link (GR)",
  "power": "1 GW",
  "length": "~335 km",
  "investor": "ADMIE (IPTO)",
  "start": "2025 (operating)",
  "horizonYear": 2025,
  "routeText": "Attica (Koumoundouros/Lavrio area) to Crete (Damasta) under the Aegean",
  "coords": [
   [
    37.9,
    23.85
   ],
   [
    37.2,
    24.4
   ],
   [
    36.2,
    24.9
   ],
   [
    35.5,
    25.1
   ]
  ],
  "stations": [
   {
    "name": "Koumoundouros (Attica)",
    "coords": [
     37.97,
     23.55
    ]
   },
   {
    "name": "Damasta (Crete)",
    "coords": [
     35.35,
     25.05
    ]
   }
  ],
  "desc": "Ties Crete to the mainland, reducing island oil generation; operational status and exact route taken from news reports, not re-verified."
 },
 {
  "id": "ro-hvdc-black-sea-cable",
  "country": "RO",
  "name": "Black Sea Submarine Cable Georgia-Romania (RO)",
  "power": "1.3 GW",
  "powerMw": 1300,
  "length": "~1,155 km (1,115 km subsea)",
  "investor": "Transelectrica (RO) and Georgian State Electrosystem",
  "start": "~2032 (planned; no FID, seabed survey stage)",
  "horizonYear": 2033,
  "routeText": "Anaklia (Georgia) - Black Sea - Constanta area (Romania)",
  "coords": [
   [
    42.4,
    41.5
   ],
   [
    43.0,
    38.0
   ],
   [
    43.7,
    34.0
   ],
   [
    44.0,
    30.5
   ],
   [
    44.0,
    28.65
   ]
  ],
  "stations": [
   {
    "name": "Anaklia (GE)",
    "coords": [
     42.4,
     41.5
    ]
   },
   {
    "name": "Constanta (Topraisar) (RO)",
    "coords": [
     44.0,
     28.65
    ]
   }
  ],
  "desc": "EU Project of Mutual Interest linking Azerbaijan/Georgian renewables to Romania and Hungary; cost has risen by about half in four years."
 },
 {
  "id": "me-hvdc-monita-1",
  "country": "ME",
  "name": "Italy-Montenegro HVDC (pole 1) (ME)",
  "power": "0.6 GW",
  "length": "~445 km",
  "investor": "Terna / CGES",
  "start": "2019 (operating)",
  "horizonYear": 2025,
  "routeText": "Lastva (ME) - Adriatic Sea - Cepagatti (IT)",
  "coords": [
   [
    42.34,
    18.8
   ],
   [
    42.29,
    18.7
   ],
   [
    42.3,
    17.0
   ],
   [
    42.4,
    15.3
   ],
   [
    42.43,
    14.15
   ],
   [
    42.36,
    14.07
   ]
  ],
  "stations": [
   {
    "name": "Lastva (Kotor)",
    "coords": [
     42.34,
     18.8
    ]
   },
   {
    "name": "Cepagatti",
    "coords": [
     42.36,
     14.07
    ]
   }
  ],
  "desc": "500 kV subsea link between the Balkans and Italy."
 },
 {
  "id": "me-hvdc-monita-2",
  "country": "ME",
  "name": "Italy-Montenegro HVDC (pole 2) (ME)",
  "power": "0.6 GW",
  "length": "~445 km",
  "investor": "Terna / CGES",
  "start": "2031 (planned; sources give 2028-2032)",
  "horizonYear": 2031,
  "routeText": "Lastva (ME) - Adriatic Sea - Cepagatti (IT)",
  "coords": [
   [
    42.34,
    18.8
   ],
   [
    42.25,
    18.65
   ],
   [
    42.2,
    17.0
   ],
   [
    42.3,
    15.3
   ],
   [
    42.43,
    14.15
   ],
   [
    42.36,
    14.07
   ]
  ],
  "stations": [
   {
    "name": "Lastva (Kotor)",
    "coords": [
     42.34,
     18.8
    ]
   },
   {
    "name": "Cepagatti",
    "coords": [
     42.36,
     14.07
    ]
   }
  ],
  "desc": "Second cable doubling capacity to 1,200 MW; tied to the 400 kV corridor towards Serbia."
 },
 {
  "id": "cy-hvdc-great-sea",
  "country": "CY",
  "name": "Great Sea Interconnector (Crete-Cyprus) (CY)",
  "power": "1 GW",
  "powerMw": 1000,
  "investor": "IPTO (ADMIE), with Meridiam agreeing a majority stake in 2026",
  "start": "2031 (planned; delayed)",
  "horizonYear": 2031,
  "coords": [
   [
    35.3,
    25.1
   ],
   [
    35,
    27
   ],
   [
    34.4,
    29.5
   ],
   [
    34.5,
    31.8
   ],
   [
    34.75,
    33.3
   ]
  ],
  "desc": "HVDC link ending Cyprus's isolation (EUR 1.9 billion budget, EUR 657 million EU grant); seabed surveys, costs, financing and a 2026 prosecutor probe make timing uncertain. Nexans (cable) and Siemens Energy (converters) from earlier announcements.",
  "length": "~900 km",
  "routeText": "Crete - Cyprus (Israel stage later)",
  "stations": [
   {
    "name": "Damasta / Crete converter",
    "coords": [
     35.39,
     24.94
    ]
   },
   {
    "name": "Kofinou converter",
    "coords": [
     34.83,
     33.39
    ]
   }
  ]
 },
 {
  "id": "ie-hvdc-celtic",
  "country": "IE",
  "name": "Celtic Interconnector (IE/FR)",
  "power": "700 MW",
  "length": "~575 km",
  "investor": "EirGrid / RTE",
  "start": "2028 (under construction; Q4 2028)",
  "horizonYear": 2028,
  "routeText": "Knockraha (Cork) to La Martyre (Brittany) via Youghal",
  "coords": [
   [
    51.98,
    -8.36
   ],
   [
    51.94,
    -7.84
   ],
   [
    51.0,
    -6.5
   ],
   [
    49.8,
    -5.2
   ],
   [
    48.68,
    -4.1
   ],
   [
    48.45,
    -4.15
   ]
  ],
  "stations": [
   {
    "name": "Knockraha, Cork",
    "coords": [
     51.98,
     -8.36
    ]
   },
   {
    "name": "La Martyre",
    "coords": [
     48.45,
     -4.15
    ]
   }
  ],
  "desc": "First direct Ireland-France link; onshore cable complete May 2026, Irish converter station energised Dec 2026."
 },
 {
  "id": "ie-hvdc-greenlink",
  "country": "IE",
  "name": "Greenlink (IE/GB)",
  "power": "500 MW",
  "length": "~200 km",
  "investor": "Greenlink (Equitix / Baringa-developed)",
  "start": "2025 (operating)",
  "horizonYear": 2025,
  "routeText": "Great Island (Wexford) to Pembroke (Wales)",
  "coords": [
   [
    52.28,
    -6.99
   ],
   [
    52.15,
    -6.9
   ],
   [
    51.9,
    -6.0
   ],
   [
    51.65,
    -5.1
   ],
   [
    51.68,
    -4.99
   ]
  ],
  "stations": [
   {
    "name": "Great Island",
    "coords": [
     52.28,
     -6.99
    ]
   },
   {
    "name": "Pembroke",
    "coords": [
     51.68,
     -4.99
    ]
   }
  ],
  "desc": "Merchant-style link with cap-and-floor regime."
 },
 {
  "id": "ie-hvdc-ewic",
  "country": "IE",
  "name": "East West Interconnector (IE/GB)",
  "power": "500 MW",
  "length": "~260 km",
  "investor": "EirGrid",
  "start": "2012 (operating)",
  "horizonYear": 2025,
  "routeText": "Woodland (Meath) to Deeside (Wales)",
  "coords": [
   [
    53.5,
    -6.66
   ],
   [
    53.53,
    -6.09
   ],
   [
    53.45,
    -4.8
   ],
   [
    53.33,
    -3.45
   ],
   [
    53.22,
    -3.05
   ]
  ],
  "stations": [
   {
    "name": "Woodland",
    "coords": [
     53.5,
     -6.66
    ]
   },
   {
    "name": "Deeside",
    "coords": [
     53.22,
     -3.05
    ]
   }
  ],
  "desc": "HVDC link between Ireland and Great Britain."
 },
 {
  "id": "ie-hvdc-maresconnect",
  "country": "IE",
  "name": "MaresConnect (IE/GB)",
  "power": "750 MW",
  "length": "~190 km (approximate)",
  "investor": "MaresConnect",
  "start": "2032 (planned)",
  "horizonYear": 2032,
  "routeText": "North County Dublin to Denbighshire (Wales)",
  "coords": [
   [
    53.45,
    -6.2
   ],
   [
    53.5,
    -6.05
   ],
   [
    53.45,
    -4.6
   ],
   [
    53.31,
    -3.5
   ]
  ],
  "stations": [
   {
    "name": "North Dublin",
    "coords": [
     53.45,
     -6.2
    ]
   },
   {
    "name": "Denbighshire",
    "coords": [
     53.31,
     -3.5
    ]
   }
  ],
  "desc": "EU PCI/PMI project in procurement (Sep 2026 tender notice); route and landing points approximate."
 },
 {
  "id": "tr-hvdc-georgia-b2b",
  "country": "TR",
  "name": "Georgia-Turkey back-to-back link (Akhaltsikhe-Borçka) (TR)",
  "power": "700 MW",
  "length": "about 150 km (400 kV AC line with HVDC back-to-back)",
  "investor": "Georgian State Electrosystem and TEİAŞ",
  "start": "2013 (operating)",
  "horizonYear": 2025,
  "routeText": "Akhaltsikhe (Georgia) to Borçka (Turkey)",
  "coords": [
   [
    41.64,
    42.99
   ],
   [
    41.55,
    42.45
   ],
   [
    41.36,
    41.68
   ]
  ],
  "stations": [
   {
    "name": "Akhaltsikhe back-to-back (GE)",
    "coords": [
     41.64,
     42.99
    ]
   },
   {
    "name": "Borçka substation",
    "coords": [
     41.36,
     41.68
    ]
   }
  ],
  "desc": "Asynchronous link through a back-to-back converter located on the Georgian side; rating from general knowledge of the Black Sea Transmission Network, route approximate."
 },
 {
  "id": "tr-hvdc-iran-van-b2b",
  "country": "TR",
  "name": "Iran-Turkey Van back-to-back (TR)",
  "power": "600 MW",
  "length": "back-to-back station (400 kV Khoy-Van line)",
  "investor": "TEİAŞ and Iran Grid Management Co.",
  "start": "2022-2024 (operating; operation contract January 2024)",
  "horizonYear": 2025,
  "routeText": "Khoy (Iran) to Van (Turkey)",
  "coords": [
   [
    38.55,
    44.95
   ],
   [
    38.55,
    44.2
   ],
   [
    38.5,
    43.4
   ]
  ],
  "stations": [
   {
    "name": "Van back-to-back",
    "coords": [
     38.5,
     43.4
    ]
   },
   {
    "name": "Khoy",
    "coords": [
     38.55,
     44.95
    ]
   }
  ],
  "desc": "Converter station at Van for power exchange with Iran; 600 MW is the contracted figure from Iranian sources."
 }
]);
const SOLAR_PLANTS = [
 {
  "id": "es-solar-francisco-pizarro",
  "type": "solar",
  "name": "Francisco Pizarro (ES)",
  "power": "590 MWp",
  "powerMw": 590,
  "investor": "Iberdrola",
  "moduleBrand": "Trina Solar, JA Solar",
  "moduleNote": "About 1.49 million modules (Trina Solar and JA Solar per PV Tech), 313 Ingeteam inverters, 13,724 horizontal single-axis trackers (PVHardware)",
  "builder": "Elmya (reported by a single data source; unconfirmed)",
  "start": "2022 (operating since Aug 2022)",
  "horizonYear": 2025,
  "coords": [
   39.47,
   -5.8
  ],
  "desc": "589.9 MWp plant between Torrecillas de la Tiesa and Aldeacentenera (Caceres), Spain's largest PV plant, Iberdrola investment over EUR 300 million. Coordinates approximate (earlier value pointed to Torrejon el Rubio).",
  "country": "ES"
 },
 {
  "id": "es-solar-nunez-de-balboa",
  "type": "solar",
  "name": "Nunez de Balboa (ES)",
  "power": "500 MWp",
  "powerMw": 500,
  "investor": "Iberdrola",
  "moduleBrand": "GCL System Integration (150 MW) and Suntech (reported)",
  "moduleNote": "About 1.43 million panels, 115 inverters (Power Electronics HEC V1500 per technical blog), 3,200 containers delivered; GCL-SI supplied only 150 MW of the modules, remaining supply not fully documented",
  "builder": "Eiffage Energia (EPC, per project database and Eiffage); Cemosa technical assistance",
  "start": "2020 (operating)",
  "horizonYear": 2025,
  "coords": [
   38.37,
   -6.17
  ],
  "desc": "Commissioned in Dec 2019/early 2020, 499 MWp near Usagre (Badajoz); built in about one year with EUR 227m of supplier purchases from some 30 firms.",
  "country": "ES"
 },
 {
  "id": "es-solar-lorca-xelio",
  "type": "solar",
  "name": "Lorca Solar (ES)",
  "power": "368 MWp (reported as installed capacity; AC/DC basis unclear)",
  "powerMw": 368,
  "investor": "X-Elio",
  "moduleBrand": null,
  "moduleNote": "Module supplier and EPC not published in press coverage (searched X-Elio, PV Tech, Spanish press); about 683 GWh/yr expected; PPAs with Thermo Fisher, GSK, Haleon, Gilead, Sherwin-Williams",
  "builder": null,
  "start": "2026 (operating; inaugurated end Sept 2026)",
  "horizonYear": 2026,
  "coords": [
   37.65,
   -1.97
  ],
  "desc": "X-Elio's largest Spanish plant, EUR 335m, at Zarcilla de Ramos (Lorca, Murcia) on 760 ha, of which 400 ha are set aside for environmental measures; financed by Santander, ICO and Unicaja.",
  "country": "ES"
 },
 {
  "id": "es-solar-vilecha-axpo",
  "type": "solar",
  "name": "Vilecha solar complex (ES)",
  "power": "200 MWp",
  "powerMw": 200,
  "investor": "Axpo",
  "moduleBrand": null,
  "moduleNote": "Four 50 MW installations; module supplier and EPC not found in searches",
  "builder": null,
  "start": "2026 (operating)",
  "horizonYear": 2026,
  "coords": [
   42.62,
   -5.55
  ],
  "desc": "Complex of four 50 MWp plants in Leon inaugurated in May 2026; coordinates approximate.",
  "country": "ES"
 },
 {
  "id": "it-solar-vizzini",
  "type": "solar",
  "name": "Vizzini agrivoltaic (IT)",
  "power": "225.5 MWp",
  "powerMw": 225.5,
  "investor": "European Energy",
  "moduleBrand": null,
  "moduleNote": "Agrivoltaic, modules about 1.3 m above ground with sheep grazing; module and tracker makers not named",
  "builder": "European Energy (developer-led EPC with local contractors)",
  "start": "2027 (under construction since May 2026)",
  "horizonYear": 2027,
  "coords": [
   37.16,
   14.75
  ],
  "desc": "Italy's second-largest PV plant under construction near Vizzini, Sicily; financing EUR 234.1 million, expected output about 405 GWh a year.",
  "country": "IT"
 },
 {
  "id": "it-solar-big-fish",
  "type": "solar",
  "name": "Big Fish agrivoltaic (IT)",
  "power": "227 MWp (one report says 277 MW)",
  "powerMw": 227,
  "investor": "Nadara (Amazon PPA 156 MW)",
  "moduleBrand": null,
  "moduleNote": "15 plots over about 400 ha, 50 percent kept for agriculture; module and tracker makers not named",
  "builder": null,
  "start": "2026 (operating; completed Sept 2026)",
  "horizonYear": 2026,
  "coords": [
   37.4,
   14.99
  ],
  "desc": "Nadara agrivoltaic plant at Catania, Lentini and Motta Sant'Anastasia with a 156 MW Amazon PPA; most sources say 227 MW (La Sicilia says 277).",
  "country": "IT"
 },
 {
  "id": "it-solar-spinazzola",
  "type": "solar",
  "name": "Spinazzola agrivoltaic (IT)",
  "power": "599 MW",
  "powerMw": 599,
  "investor": "Solaria",
  "moduleBrand": null,
  "moduleNote": "Positive EIA July 2026; no supplier",
  "builder": null,
  "start": "2029 (planned; approximate)",
  "horizonYear": 2029,
  "coords": [
   40.96,
   16.09
  ],
  "desc": "Solaria project with positive environmental assessment in July 2026 but a negative heritage opinion and local opposition; paired with about 325 MW storage and a planned data centre. Capacity cut from 630 to 599 MW. Not a built plant.",
  "country": "IT"
 },
 {
  "id": "fr-solar-cestas",
  "name": "Cestas (FR)",
  "country": "FR",
  "type": "solar",
  "power": "300 MWp",
  "powerMw": 300,
  "investor": "Neoen",
  "moduleBrand": "Yingli, Trina Solar, Canadian Solar (per pv magazine)",
  "moduleNote": "Nearly 1 million polycrystalline modules; Schneider Electric involved",
  "builder": "Eiffage / Schneider Electric consortium (as reported)",
  "start": "2015 (operating)",
  "horizonYear": 2025,
  "coords": [
   44.7,
   -0.75
  ],
  "desc": "France's largest operating PV plant near Bordeaux."
 },
 {
  "id": "fr-solar-creil",
  "name": "Creil air base (FR)",
  "country": "FR",
  "type": "solar",
  "power": "202 MWp",
  "powerMw": 202,
  "investor": "Photosol (Rubis group)",
  "moduleBrand": "Jinko Solar",
  "moduleNote": "About 331,830 Jinko modules on 147 ha; EPC not named in press after several searches",
  "builder": null,
  "start": "2026 (inaugurated July 2026)",
  "horizonYear": 2026,
  "coords": [
   49.25,
   2.52
  ],
  "desc": "Second-largest French PV plant on a former air base; EPC not found."
 },
 {
  "id": "fr-solar-marville",
  "name": "Marville (FR)",
  "country": "FR",
  "type": "solar",
  "power": "152 MWp",
  "powerMw": 152,
  "investor": "TSE and Enerparc (current owner unconfirmed)",
  "moduleBrand": null,
  "moduleNote": "About 364,000 modules (partly bifacial) on 155 ha; module maker and EPC not found in several searches",
  "builder": null,
  "start": "2021 (operating, two phases)",
  "horizonYear": 2025,
  "coords": [
   49.47,
   5.32
  ],
  "desc": "Meuse plant on former military land."
 },
 {
  "id": "fr-solar-horizeo",
  "name": "Horizeo (FR)",
  "country": "FR",
  "type": "solar",
  "power": "1,000 MWp",
  "powerMw": 1000,
  "investor": "Engie, Neoen (ownership split unclear)",
  "moduleBrand": null,
  "moduleNote": "Planned with storage and electrolyser",
  "builder": null,
  "start": "2029 (planned; status uncertain, earlier target 2026 outdated)",
  "horizonYear": 2029,
  "coords": [
   44.64,
   -0.6
  ],
  "desc": "Planned 1 GW solar plant near Saucats south of Bordeaux with 40 MW storage and a 10 MW electrolyser; the July 2026 public-debate guarantors report still describes consultation, so construction has not been confirmed. Earlier 2026 target is outdated."
 },
 {
  "id": "pt-solar-fernando-pessoa",
  "name": "Fernando Pessoa (PT)",
  "country": "PT",
  "type": "solar",
  "power": "1,200 MWp",
  "powerMw": 1200,
  "investor": "Iberdrola (partner Prosolia Energy)",
  "moduleBrand": null,
  "moduleNote": "Approved design about 2.2 million bifacial modules on 1,262 ha; 1.2 GW is the licensed figure (may be AC); module supplier and EPC not announced; legal challenge at the Beja court on the environmental permit; contracted grid connection with REN",
  "builder": null,
  "start": "2027 (under construction; delayed from 2025)",
  "horizonYear": 2027,
  "coords": [
   38.0,
   -8.65
  ],
  "desc": "Planned as Europe's largest PV plant in Santiago do Cacem near Sines; originally due 2025, delayed; no 2026 construction update found."
 },
 {
  "id": "pt-solar-rio-maior-torre-bela",
  "name": "Rio Maior and Torre Bela (PT)",
  "country": "PT",
  "type": "solar",
  "power": "272 MWp",
  "powerMw": 272,
  "investor": "Neoen (Rio Maior initially with Aura Power; Neoen states both fully owned)",
  "moduleBrand": null,
  "moduleNote": "468,820 bifacial modules on trackers (manufacturer not published); Rio Maior 204 MWp + Torre Bela 68 MWp",
  "builder": "Aldesa (turnkey EPC)",
  "start": "2025 (operating; grid since end 2024, inaugurated June 2025)",
  "horizonYear": 2025,
  "coords": [
   39.2,
   -8.9
  ],
  "desc": "Two adjacent farms in Azambuja municipality (about 272 MWp), grid-connected end 2024, inaugurated June 2025; Portugal's largest by MWp now that Solara4 is in administration."
 },
 {
  "id": "pt-solar-cerca-alenquer",
  "name": "EDPR Cerca (PT)",
  "country": "PT",
  "type": "solar",
  "power": "202 MWp",
  "powerMw": 202,
  "investor": "EDP Renovaveis",
  "moduleBrand": null,
  "moduleNote": "Over 310,000 bifacial modules (manufacturer not published); about 330 GWh/yr; co-located 30 MW / 120 MWh BESS (BESS Cerca project)",
  "builder": "not found",
  "start": "2024 (operating)",
  "horizonYear": 2025,
  "coords": [
   39.07,
   -9.0
  ],
  "desc": "EDPR's largest European solar farm in Alenquer/Azambuja, commissioned March 2024; module supplier and EPC not found in three searches."
 },
 {
  "id": "pt-solar-douro-tarouca",
  "name": "Sonnedix Douro (PT)",
  "country": "PT",
  "type": "solar",
  "power": "149 MWp",
  "powerMw": 149,
  "investor": "Sonnedix",
  "moduleBrand": null,
  "moduleNote": "Reported as 149-150 MW (AC or DC unclear); module supplier not found",
  "builder": "Zagope",
  "start": "2024-2025 (operating)",
  "horizonYear": 2025,
  "coords": [
   41.0,
   -7.78
  ],
  "desc": "Tarouca, Viseu district; Sonnedix; ownership/size listing inconsistent across sources."
 },
 {
  "id": "gr-solar-phoebe",
  "type": "solar",
  "country": "GR",
  "name": "Phoebe / Ptolemaida PV (GR)",
  "power": "550 MWp",
  "powerMw": 550,
  "investor": "PPC Renewables",
  "moduleBrand": "not named in sources found (about 950,000 bifacial panels)",
  "moduleNote": "Nextracker NX Horizon single-axis trackers; EUR 341M non-recourse financing",
  "builder": "Terna SA (EPC, per Nextracker release; match to Phoebe likely but unconfirmed)",
  "start": "2026 (operating; completion announced Apr 2026)",
  "horizonYear": 2026,
  "coords": [
   40.43,
   21.83
  ],
  "desc": "Second-largest single-site PV in the EU, on former lignite mine land near Pontokomi."
 },
 {
  "id": "gr-solar-amyntaio",
  "type": "solar",
  "country": "GR",
  "name": "Amyntaio PV complex (GR)",
  "power": "940 MWp",
  "powerMw": 940,
  "investor": "PPC Renewables with RWE (RWE side about 930 MW cluster)",
  "moduleBrand": "not named",
  "moduleNote": "Built on former lignite mine; PPC cluster of 2.13 GW expected ~3.15 TWh/yr",
  "builder": "not named",
  "start": "2026 (operating; Apr-Jun 2026)",
  "horizonYear": 2026,
  "coords": [
   40.68,
   21.68
  ],
  "desc": "Largest PV cluster in Europe in 2026; made of several plants (nine solar farms in W. Macedonia per RWE)."
 },
 {
  "id": "gr-solar-helios-velos",
  "type": "solar",
  "country": "GR",
  "name": "Helios Velos 1 (GR)",
  "power": "200 MWp",
  "powerMw": 200,
  "investor": "PPC Renewables",
  "moduleBrand": "not named",
  "moduleNote": "",
  "builder": "not named",
  "start": "2026 (operating)",
  "horizonYear": 2026,
  "coords": [
   40.51,
   21.68
  ],
  "desc": "Part of the PPC Western Macedonia 2.13 GW cluster near Ptolemaida."
 },
 {
  "id": "gr-solar-enipeas",
  "type": "solar",
  "country": "GR",
  "name": "Enipeas PV (GR)",
  "power": "560 MWp",
  "powerMw": 560,
  "investor": "Masdar (acquired from Lightsource bp)",
  "moduleBrand": "not named (about 970,000 modules)",
  "moduleNote": "968,630 modules over 2,800 ha, 400 MW south + 160 MW north cluster; grid connection 504 MW; project cost EUR 395M with EUR 315M debt (Eurobank + Greek state); construction from Jul 2024",
  "builder": "Ameresco Sunel Energy (EPC and O&M)",
  "start": "2026 (under construction; operation expected end 2026)",
  "horizonYear": 2026,
  "coords": [
   39.25,
   22.35
  ],
  "desc": "Lightsource bp project in Thessaly (Phthiotis/Larissa) now owned/acquired by Masdar; module maker not named in sources."
 },
 {
  "id": "gr-solar-kozani-elpe",
  "type": "solar",
  "country": "GR",
  "name": "Kozani PV (HELLENiQ) (GR)",
  "power": "204 MWp",
  "powerMw": 204,
  "investor": "HELLENiQ Energy",
  "moduleBrand": "not named (bifacial, 500,000+ modules)",
  "moduleNote": "Largest bifacial farm in Europe at 2022 opening",
  "builder": "juwi Hellas",
  "start": "2022 (operating)",
  "horizonYear": 2025,
  "coords": [
   40.33,
   21.77
  ],
  "desc": "Former record plant in Greece, now overtaken by PPC's Western Macedonia cluster."
 },
 {
  "id": "bg-solar-tenevo",
  "type": "solar",
  "country": "BG",
  "name": "Tenevo PV (BG)",
  "power": "242 MWp",
  "powerMw": 242,
  "investor": "Renalfa IPP / Eurowind Energy (50:50)",
  "moduleBrand": "JA Solar",
  "moduleNote": "JA Solar n-type TOPCon DeepBlue 4.0 Pro; Zimmermann single-axis trackers; Solarpro EPC; co-located 311 MW / 773 MWh BESS",
  "builder": "Solarpro Holding",
  "start": "2026 (operating; Q1 2026, inaugurated Sep 2026)",
  "horizonYear": 2026,
  "coords": [
   42.15,
   26.6
  ],
  "desc": "Largest hybrid PV+BESS site in Bulgaria on a former military airfield."
 },
 {
  "id": "bg-solar-simeonovgrad-polyanovo",
  "type": "solar",
  "country": "BG",
  "name": "Simeonovgrad-Polyanovo PV (BG)",
  "power": "238 MWp",
  "powerMw": 237.6,
  "investor": "not named in sources found",
  "moduleBrand": "not named",
  "moduleNote": "237.6 MWp / 213.7 MW grid; two units",
  "builder": "not named",
  "start": "2026 (under construction as of Aug 2025; status unverified)",
  "horizonYear": 2026,
  "coords": [
   42.03,
   25.83
  ],
  "desc": "Largest solar park under construction in Bulgaria in 2025 reporting; owner/EPC not found in 3 searches."
 },
 {
  "id": "bg-solar-kaloyanovo",
  "type": "solar",
  "country": "BG",
  "name": "Sunterra Kaloyanovo PV (BG)",
  "power": "208 MWp",
  "powerMw": 208,
  "investor": "Sunterra RE",
  "moduleBrand": "not named",
  "moduleNote": "Co-located Sungrow BESS",
  "builder": "not named",
  "start": "Operating",
  "horizonYear": 2025,
  "coords": [
   42.17,
   25.0
  ],
  "desc": "One of Bulgaria's largest operating PV parks (Plovdiv province); coordinates approximate."
 },
 {
  "id": "bg-solar-galabovo",
  "type": "solar",
  "country": "BG",
  "name": "Sunterra Galabovo PV (BG)",
  "power": "201 MWp",
  "powerMw": 201,
  "investor": "Sunterra RE",
  "moduleBrand": "not named",
  "moduleNote": "Co-located Sungrow BESS",
  "builder": "not named",
  "start": "Operating",
  "horizonYear": 2025,
  "coords": [
   42.15,
   25.88
  ],
  "desc": "Large PV park near the Maritsa East coal complex."
 },
 {
  "id": "at-solar-nickelsdorf",
  "type": "solar",
  "country": "AT",
  "name": "Nickelsdorf PV (AT)",
  "power": "116 MWp",
  "powerMw": 116,
  "investor": "Burgenland Energie (via Sonnenbau)",
  "moduleBrand": "not confirmed (JA Solar on a neighbouring Nickelsdorf II permit)",
  "moduleNote": "Schletter mounting systems (2023); neighbouring hybrid with BESS",
  "builder": "Sonnenbau GmbH (Burgenland Energie subsidiary)",
  "start": "2023 (operating)",
  "horizonYear": 2025,
  "coords": [
   47.93,
   17.07
  ],
  "desc": "First Austrian ground-mount PV above 100 MW; some reports say about 112 MW."
 },
 {
  "id": "hr-solar-korlat",
  "type": "solar",
  "country": "HR",
  "name": "Korlat hybrid PV (HR)",
  "power": "99 MWp",
  "powerMw": 99,
  "investor": "HEP Group",
  "moduleBrand": "not named",
  "moduleNote": "Arctech single-axis trackers; 75 MW grid connection; next to the Korlat wind farm (18 Nordex turbines)",
  "builder": "SDEPCI / NORINCO consortium (China)",
  "start": "2026 (trial operation from Mar 2026)",
  "horizonYear": 2026,
  "coords": [
   44.01,
   15.76
  ],
  "desc": "Croatia's largest PV and first hybrid plant; 99 MWp is just under the usual 100 MWp threshold."
 },
 {
  "id": "hu-solar-mezocsat",
  "country": "HU",
  "name": "Mezocsat solar park (HU)",
  "type": "solar",
  "power": "250 MWp",
  "powerMw": 250,
  "investor": "PolSolar (operated by Extor Energy; Alteo planning)",
  "moduleBrand": "Risen Energy",
  "moduleNote": "Per GlobalData profile; ~466,000 modules",
  "builder": "n/a (EPC tender run by Wolf Theiss for PolSolar; contractor not named in sources)",
  "start": "2023 (operating)",
  "horizonYear": 2025,
  "coords": [
   47.82,
   20.91
  ],
  "desc": "Largest operating PV plant in Hungary, 466,000 modules, ~372 GWh a year, HUF 90bn. Capacity quoted as 233-250 MW depending on source (AC/DC unclear); one database lists MOL as owner (outlier)."
 },
 {
  "id": "hu-solar-heves-solarpro-longi",
  "country": "HU",
  "name": "Heves 450 MW solar plant (Solarpro / Renalfa Szihalom) (HU)",
  "type": "solar",
  "power": "450 MWp",
  "powerMw": 450,
  "investor": "Renalfa IPP",
  "moduleBrand": "LONGi",
  "moduleNote": "LONGi Hi-MO back-contact modules (~700,000 panels); same project as the Szihalom BESS (EBRD-financed 450 MWp + 250 MW/1 GWh)",
  "builder": "Solarpro",
  "start": "2026-2027 (under construction)",
  "horizonYear": 2027,
  "coords": [
   47.75,
   20.6
  ],
  "desc": "450 MWp plant in Heves county near Szihalom, Hungary's largest. Completion expected 2026-27; operating status unconfirmed."
 },
 {
  "id": "ro-solar-dama",
  "country": "RO",
  "name": "Dama Solar (Rezolv) (RO)",
  "type": "solar",
  "power": "1,300 MWp",
  "powerMw": 1300,
  "investor": "Rezolv Energy",
  "moduleBrand": "Astronergy (CHINT; ASTRO N7 Pro)",
  "moduleNote": "1.3-1.36 GWp reported; 520 MW under CfDs; Tongwei listed in first pass but not confirmed",
  "builder": "CHINT Green Energy, CMC Europe and Solarpro (separate EPC roles)",
  "start": "2028 H2 (financial close Sep 2026, EUR 561m)",
  "horizonYear": 2028,
  "coords": [
   46.42,
   21.3
  ],
  "desc": "EU's largest onshore renewable project in Arad county; EUR 561m financing from 14 lenders incl. EBRD (Sep 2026), COD H2 2028."
 },
 {
  "id": "ro-solar-ogrezeni",
  "country": "RO",
  "name": "Ogrezeni hybrid solar (Enery) (RO)",
  "type": "solar",
  "power": "761 MWp",
  "powerMw": 761,
  "investor": "Enery (Austria)",
  "moduleBrand": "LONGi",
  "moduleNote": "LONGi; 761 MWp / 534 MW AC; with >1 GWh BESS; EUR 460m financing Mar 2026",
  "builder": "ENEVO Group (EPC and grid connection)",
  "start": "2027 (under construction since Jan 2026)",
  "horizonYear": 2027,
  "coords": [
   44.42,
   25.77
  ],
  "desc": "761 MWp / 534 MWac with more than 1 GWh battery storage; Three Seas fund among backers."
 },
 {
  "id": "ro-solar-oltenia-550",
  "country": "RO",
  "name": "OMV Petrom - CE Oltenia solar parks (RO)",
  "type": "solar",
  "power": "550 MWp",
  "powerMw": 550,
  "investor": "OMV Petrom and CE Oltenia (50:50 JV)",
  "moduleBrand": "n/a (maker not named after 3 searches)",
  "moduleNote": "Four parks on former mine land in Gorj/Dolj, ~800,000 panels, modules arriving July 2026; maker not published",
  "builder": "Ameresco-Sunel consortium (Rovinari, Tismana 1 and 2, ~466 MWp; EUR 303m); Girisim Elektrik (~90 MWp fourth park)",
  "start": "2027 (under construction)",
  "horizonYear": 2027,
  "coords": [
   44.92,
   23.17
  ],
  "desc": "Four parks totalling ~550 MWp (largest Rovinari); construction since Dec 2025, operation 2026-27. Plotted at Rovinari."
 },
 {
  "id": "ro-solar-iepuresti",
  "country": "RO",
  "name": "Iepuresti solar park (Nofar) (RO)",
  "type": "solar",
  "power": "169 MWp",
  "powerMw": 169,
  "investor": "Nofar Energy",
  "moduleBrand": "n/a (modules supplied by Nofar, maker not named)",
  "moduleNote": "Module maker not published after 3 searches; with Ghimpati (146 MWp) total 315 MWp, EBRD-financed",
  "builder": "CJR Renewables (EPC/O&M per PV Tech; Parapet also reported for neighbouring Ghimpati)",
  "start": "2026 (operating June 2026; expansion to 400 MW planned)",
  "horizonYear": 2026,
  "coords": [
   44.38,
   25.85
  ],
  "desc": "Largest operating PV park in Romania; coordinates approximate to the Giurgiu county area."
 },
 {
  "id": "pl-solar-zwartowo",
  "country": "PL",
  "name": "Zwartowo (PL)",
  "type": "solar",
  "power": "204 MWp",
  "powerMw": 204,
  "investor": "Goldbeck Solar Investments (project company Stigma sp. z o.o.); Respect Energy was developer",
  "moduleBrand": null,
  "moduleNote": "Module maker not confirmed (first pass said Suntech, not verified); SMA inverters per first pass; phase 2 of ~86 MWp (total ~290 MWp) not yet built",
  "builder": "Goldbeck Solar",
  "start": "2022 (operating)",
  "horizonYear": 2025,
  "coords": [
   54.7,
   17.81
  ],
  "desc": "Phase 1 (204 MWp) switched on in September 2022 near Zwartowo, gmina Choczewo, Pomerania. Coordinates from Global Energy Monitor (approximate); first-pass coordinates were wrong. Ownership is described differently by sources (Goldbeck vs Respect Energy)."
 },
 {
  "id": "pl-solar-przykona",
  "country": "PL",
  "name": "Przykona (PL)",
  "type": "solar",
  "power": "200 MWp",
  "powerMw": 200,
  "investor": "EDP Renewables",
  "moduleBrand": "Trina Solar",
  "moduleNote": "~309,000 Vertex bifacial dual-glass modules, FixOrigin Bipost 2P structures; 200 MWp / 153 MWac; ~220 GWh per year",
  "builder": "Electrum (design and build)",
  "start": "2023 (operating)",
  "horizonYear": 2025,
  "coords": [
   51.95,
   18.57
  ],
  "desc": "Built on a former open-pit lignite mine area near Przykona, opened September 2023. Coordinates approximate (nearest village)."
 },
 {
  "id": "pl-solar-sidlowo",
  "country": "PL",
  "name": "Sidlowo (PL)",
  "type": "solar",
  "power": "290 MWp",
  "powerMw": 290,
  "investor": "Virya Energy (EBRD equity of EUR 85 million, EBRD also co-lender)",
  "moduleBrand": null,
  "moduleNote": "Module maker not announced; Sungrow signed a framework with Goldbeck for the 722 MWp cluster (inverters/storage)",
  "builder": "Goldbeck Solar Polska (EPC signed 19 March 2026; includes substations and 400 kV grid connection)",
  "start": "2027 (planned; EPC contract March 2026)",
  "horizonYear": 2027,
  "coords": [
   53.7,
   15.5
  ],
  "desc": "One of three plants (Sidlowo 290, Kikowo 235, Dobrowo 197 MWp = 722 MWp) in West Pomerania, to be connected directly to the 400 kV transmission grid. Coordinates are first-pass approximations and not verified."
 },
 {
  "id": "pl-solar-kikowo",
  "country": "PL",
  "name": "Kikowo (PL)",
  "type": "solar",
  "power": "235 MWp",
  "powerMw": 235,
  "investor": "Virya Energy (EBRD equity of EUR 85 million, EBRD also co-lender)",
  "moduleBrand": null,
  "moduleNote": "Module maker not announced; Sungrow signed a framework with Goldbeck for the 722 MWp cluster (inverters/storage)",
  "builder": "Goldbeck Solar Polska (EPC signed 19 March 2026; includes substations and 400 kV grid connection)",
  "start": "2027 (planned; EPC contract March 2026)",
  "horizonYear": 2027,
  "coords": [
   53.78,
   15.35
  ],
  "desc": "One of three plants (Sidlowo 290, Kikowo 235, Dobrowo 197 MWp = 722 MWp) in West Pomerania, to be connected directly to the 400 kV transmission grid. Coordinates are first-pass approximations and not verified."
 },
 {
  "id": "pl-solar-dobrowo",
  "country": "PL",
  "name": "Dobrowo (PL)",
  "type": "solar",
  "power": "197 MWp",
  "powerMw": 197,
  "investor": "Virya Energy (EBRD equity of EUR 85 million, EBRD also co-lender)",
  "moduleBrand": null,
  "moduleNote": "Module maker not announced; Sungrow signed a framework with Goldbeck for the 722 MWp cluster (inverters/storage)",
  "builder": "Goldbeck Solar Polska (EPC signed 19 March 2026; includes substations and 400 kV grid connection)",
  "start": "2027 (planned; EPC contract March 2026)",
  "horizonYear": 2027,
  "coords": [
   53.72,
   15.42
  ],
  "desc": "One of three plants (Sidlowo 290, Kikowo 235, Dobrowo 197 MWp = 722 MWp) in West Pomerania, to be connected directly to the 400 kV transmission grid. Coordinates are first-pass approximations and not verified."
 },
 {
  "id": "pl-solar-kleczew",
  "country": "PL",
  "name": "Kleczew Solar & Wind (PL)",
  "type": "solar",
  "power": "250 MW",
  "powerMw": 250,
  "investor": "Orlen Group (Energa Wytwarzanie; project originally developed by Lewandpol Group/E&G)",
  "moduleBrand": null,
  "moduleNote": "n-type modules (193 MWp in first stage), maker not named; hybrid with 19.2 MW wind; further expansion to ~334 MW possible under the grid connection",
  "builder": null,
  "start": "2026 (operating; Orlen announced completion at 250 MW in May 2026)",
  "horizonYear": 2026,
  "coords": [
   52.37,
   18.18
  ],
  "desc": "Hybrid PV and wind park on former lignite mine land near Kleczew, now Orlen's largest PV site. Sources mix MW and MWp (PV part ~225 MWp plus 19.2 MW wind in a Jan 2025 report), so 250 MW is the total quoted by Orlen. EPC contractor not found."
 },
 {
  "id": "de-solar-witznitz",
  "country": "DE",
  "name": "Energiepark Witznitz (DE)",
  "type": "solar",
  "power": "650 MWp",
  "powerMw": 650,
  "investor": "HANSAINVEST Real Assets (owner; Signal Iduna capital) / operator Move On Energy",
  "moduleBrand": "Jinko Solar",
  "moduleNote": "~1.1 million Tiger Neo TOPCon modules; Shell Energy 15-year PPA; 605 MW first stage plus 45 MW extension",
  "builder": "Move On Energy (general contractor)",
  "start": "2024 (operating)",
  "horizonYear": 2025,
  "coords": [
   51.18,
   12.47
  ],
  "desc": "Largest German PV plant on a former lignite mine near Borna south of Leipzig, fully operating since 2024. Registry (MaStR) based rankings give a lower figure for the grid-connected part."
 },
 {
  "id": "de-solar-weesow-willmersdorf",
  "country": "DE",
  "name": "Weesow-Willmersdorf (DE)",
  "type": "solar",
  "power": "187 MWp",
  "powerMw": 187,
  "investor": "EnBW (EnBW Solarpark Weesow-Willmersdorf GmbH); Procon Solar was original developer",
  "moduleBrand": "Trina Solar",
  "moduleNote": "~465,000 Duomax double-glass modules of ~400 W; Sungrow SG3125HV inverters; Meiser mounting",
  "builder": null,
  "start": "2021 (operating)",
  "horizonYear": 2025,
  "coords": [
   52.7,
   13.77
  ],
  "desc": "187 MWp near Werneuchen, built 2020 to Q1 2021 as an unsubsidised EEG-free plant. EPC contractor not named in EnBW fact sheets."
 },
 {
  "id": "de-solar-gottesgabe",
  "country": "DE",
  "name": "Gottesgabe (DE)",
  "type": "solar",
  "power": "153 MWp",
  "powerMw": 153,
  "investor": "EnBW (EnBW Solarpark Gottesgabe GmbH)",
  "moduleBrand": null,
  "moduleNote": "~350,000 bifacial crystalline modules of ~435-440 Wp, maker not disclosed; Schletter mounting systems",
  "builder": "EnBW own construction teams (no external EPC named)",
  "start": "2021 (operating since March 2021; inaugurated 2022)",
  "horizonYear": 2025,
  "coords": [
   52.6,
   14.19
  ],
  "desc": "Located in Altfriedland, Landkreis Markisch-Oderland, Brandenburg (first pass wrongly placed it in Mecklenburg). Coordinates approximate."
 },
 {
  "id": "de-solar-alttrebbin",
  "country": "DE",
  "name": "Alttrebbin (DE)",
  "type": "solar",
  "power": "150 MWp",
  "powerMw": 150,
  "investor": "EnBW (EnBW Solarpark Alttrebbin GmbH & Co. KG)",
  "moduleBrand": null,
  "moduleNote": "~345,000 bifacial modules of ~390 Wp, maker not disclosed; Schletter mounting; own substation to 110 kV (Metzdorf)",
  "builder": "EnBW own construction teams (no external EPC named)",
  "start": "2021 (operating since March 2021; inaugurated 2022)",
  "horizonYear": 2025,
  "coords": [
   52.74,
   14.33
  ],
  "desc": "Near Neutrebbin in Markisch-Oderland, about 60 km east of Berlin, 125 ha built. Coordinates approximate."
 },
 {
  "id": "de-solar-tramm-gothen",
  "country": "DE",
  "name": "Tramm-Goethen (DE)",
  "type": "solar",
  "power": "172 MWp",
  "powerMw": 172,
  "investor": "Luxcara (bought from Belectric 2020)",
  "moduleBrand": null,
  "moduleNote": "Module maker not found; RWE 10-year PPA supplying Volkswagen",
  "builder": "Belectric (Elevion Group)",
  "start": "2022 (operating; feed-in from end 2021)",
  "horizonYear": 2025,
  "coords": [
   53.55,
   11.5
  ],
  "desc": "172 MWp in the municipalities of Tramm and Lewitzrand, Mecklenburg-Vorpommern (named Tramm-Goethen). There is no 'Tramm-Zapel' plant in the sources found."
 },
 {
  "id": "de-solar-schafhoefen",
  "country": "DE",
  "name": "Schafhoefen (DE)",
  "type": "solar",
  "power": "268 MWp",
  "powerMw": 268,
  "investor": "Blue Elephant Energy (financing: Commerzbank; offtaker Deutsche Bahn)",
  "moduleBrand": null,
  "moduleNote": "Module maker not confirmed in this pass (first pass said Trina); ~296 GWh per year; Bayernwerk builds substation and grid connection; Deutsche Bahn PPAs (with Aulendorf 319 MW total)",
  "builder": "Goldbeck Solar",
  "start": "2027 (under construction; commissioning ~Sept 2027)",
  "horizonYear": 2027,
  "coords": [
   48.97,
   12.38
  ],
  "desc": "In Schafhoefen, municipality Motzing near Regensburg. Groundbreaking 21 May 2026, feed-in planned from September 2027. DB calls it Germany's second-largest solar park (266 MWp in its release)."
 },
 {
  "id": "uk-solar-cleve-hill",
  "country": "UK",
  "name": "Cleve Hill Solar Park (UK)",
  "type": "solar",
  "power": "373 MWp",
  "powerMw": 373,
  "investor": "Quinbrook Infrastructure Partners",
  "moduleBrand": "Trina Solar",
  "moduleNote": "Trina says it supplied all 373 MW; >560,000 panels in east-west layout (bifacial claim unconfirmed); 150 MW BESS under construction on site",
  "builder": "METLEN (formerly Metka)",
  "start": "2025 (operating; full export from July 2025)",
  "horizonYear": 2025,
  "coords": [
   51.34,
   0.93
  ],
  "desc": "UK's largest operating PV plant on the Kent coast, built under a 2020 DCO. Quinbrook owns it."
 },
 {
  "id": "uk-solar-west-burton",
  "country": "UK",
  "name": "West Burton Solar (UK)",
  "type": "solar",
  "power": "593 MWp",
  "powerMw": 593,
  "investor": "Island Green Power",
  "moduleBrand": "JA Solar (JA)",
  "moduleNote": "More than 900,000 modules; Keltbray grid connection; 259 MWp site 3 and BESS by Goldbeck",
  "builder": "Equans (sites 1-2, 334 MWp); Goldbeck Solar (site 3, 259 MWp, and BESS)",
  "start": "2029 (financial close Dec 2026 with GBP 476 m debt; construction from early 2027; full export mid-2029)",
  "horizonYear": 2029,
  "coords": [
   53.37,
   -0.8
  ],
  "desc": "DCO granted 24 January 2025. Financial close reached December 2026, so construction has not yet started as of 20 Dec 2026. Island Green Power is the developer."
 },
 {
  "id": "uk-solar-cottam",
  "country": "UK",
  "name": "Cottam Solar (UK)",
  "type": "solar",
  "power": "600 MWp",
  "powerMw": 600,
  "investor": "Island Green Power",
  "moduleBrand": null,
  "moduleNote": "Island Green Power says module, BESS and EPC procurement is still ongoing (mid 2026); nothing announced",
  "builder": null,
  "start": "2029 (consented 5 Sep 2024; not yet financial close; approximate)",
  "horizonYear": 2029,
  "coords": [
   53.3,
   -0.78
  ],
  "desc": "Consented 600 MW scheme on the grid connection of the former Cottam coal station. Island Green Power sister project of West Burton, which reached financial close in December 2026."
 },
 {
  "id": "uk-solar-gate-burton",
  "country": "UK",
  "name": "Gate Burton Energy Park (UK)",
  "type": "solar",
  "power": "500 MWp",
  "powerMw": 500,
  "investor": "EDF Power Solutions UK (bought from Low Carbon in July 2025)",
  "moduleBrand": null,
  "moduleNote": "No EPC or module supplier announced; no financial close found",
  "builder": null,
  "start": "2029 (consented 12 Jul 2024; EDF reviewing delivery programme; approximate)",
  "horizonYear": 2029,
  "coords": [
   53.33,
   -0.75
  ],
  "desc": "Consented 500 MW solar and storage scheme in Lincolnshire. Construction not started as of Dec 2026 as far as found."
 },
 {
  "id": "uk-solar-mallard-pass",
  "country": "UK",
  "name": "Mallard Pass Solar (UK)",
  "type": "solar",
  "power": "350 MWp",
  "powerMw": 350,
  "investor": "Quinbrook Infrastructure Partners",
  "moduleBrand": null,
  "moduleNote": "No EPC or module supplier found; Quinbrook project page lists status as construction",
  "builder": null,
  "start": "2028 (consented 12 Jul 2024; Quinbrook targeted construction in 2026 and operation 2028; status inconsistent)",
  "horizonYear": 2028,
  "coords": [
   52.69,
   -0.46
  ],
  "desc": "350 MW scheme between Lincolnshire and Rutland acquired by Quinbrook in early 2025 (designing, procuring and planning construction)."
 },
 {
  "id": "uk-solar-heckington-fen",
  "country": "UK",
  "name": "Heckington Fen Solar Park (UK)",
  "type": "solar",
  "power": "500 MWp",
  "powerMw": 500,
  "investor": "Ecotricity",
  "moduleBrand": null,
  "moduleNote": "No contractor named; Ecotricity sometimes quotes a larger solar and storage scheme (nearly 1 GW)",
  "builder": null,
  "start": "2029 (consented 24 Jan 2025; correction order April 2025; no construction found)",
  "horizonYear": 2029,
  "coords": [
   52.97,
   -0.3
  ],
  "desc": "500 MW solar park with battery in Lincolnshire."
 },
 {
  "id": "uk-solar-springwell",
  "country": "UK",
  "name": "Springwell Solar Farm (UK)",
  "type": "solar",
  "power": "800 MWp",
  "powerMw": 800,
  "investor": "EDF Power Solutions UK and Luminous Energy (reported 50:50; first pass 'Low Carbon' was wrong)",
  "moduleBrand": null,
  "moduleNote": "Pre-construction; no EPC or module supplier announced",
  "builder": null,
  "start": "2029 (consent 8 Apr 2026; High Court refused councils permission for judicial review in Nov 2026; target export 2029)",
  "horizonYear": 2029,
  "coords": [
   53.12,
   -0.55
  ],
  "desc": "800 MW scheme near Navenby, Lincolnshire, consented April 2026. The councils' judicial review request was refused."
 },
 {
  "id": "uk-solar-tillbridge",
  "country": "UK",
  "name": "Tillbridge Solar (UK)",
  "type": "solar",
  "power": "500 MW",
  "powerMw": 500,
  "investor": "Tillbridge Solar Ltd (joint venture of Tribus Clean Energy and Recurrent Energy, a Canadian Solar company)",
  "moduleBrand": null,
  "moduleNote": "No EPC named; developer is part of Canadian Solar group but module supply not announced; battery 500 MW / ~1-2 GWh also consented",
  "builder": null,
  "start": "2029 (consented 14 Oct 2025; construction expected from early 2027; approximate)",
  "horizonYear": 2029,
  "coords": [
   53.4,
   -0.65
  ],
  "desc": "Capacity differs by source: 500 MW most often, one fact sheet says 800 MW PV. Near Glentworth, Lincolnshire, connecting at Cottam."
 },
 {
  "id": "uk-solar-sunnica",
  "country": "UK",
  "name": "Sunnica Energy Farm (UK)",
  "type": "solar",
  "power": "500 MWp",
  "powerMw": 500,
  "investor": "Sunnica Ltd (developer; current owner not verified)",
  "moduleBrand": null,
  "moduleNote": null,
  "builder": null,
  "start": "2030 (consented 12 Jul 2024; amended 2025; cable change decision May 2026; no construction found)",
  "horizonYear": 2030,
  "coords": [
   52.3,
   0.5
  ],
  "desc": "500 MW (some documents say 630 MW) solar and storage in Cambridgeshire and Suffolk."
 },
 {
  "id": "uk-solar-longfield",
  "country": "UK",
  "name": "Longfield Solar Farm (UK)",
  "type": "solar",
  "power": "400 MW",
  "powerMw": 400,
  "investor": "EDF Power Solutions UK",
  "moduleBrand": null,
  "moduleNote": "Module supplier not announced; site works prepared in 2026",
  "builder": "METLEN (EPC awarded December 2025; excludes grid connection)",
  "start": "2030 (consented earlier; construction from 2027; approximate)",
  "horizonYear": 2030,
  "coords": [
   51.81,
   0.57
  ],
  "desc": "Reduced from 500 MW to 400 MW in the EPC announcement; near Terling and Fairstead, Essex."
 },
 {
  "id": "nl-solar-eekerpolder",
  "country": "NL",
  "name": "Eekerpolder (NL)",
  "type": "solar",
  "power": "192 MWp",
  "powerMw": 192,
  "investor": "Novar",
  "moduleBrand": null,
  "moduleNote": "311,742 panels, last panel placed March 2026; battery planned on same site",
  "builder": "Belectric (Elevion Group)",
  "start": "2026 (construction completed March 2026)",
  "horizonYear": 2026,
  "coords": [
   52.72,
   5.8
  ],
  "desc": "Largest Dutch solar park (earlier announced as 189 MWp). Location is Noordoostpolder, Flevoland (first-pass coordinates in Groningen were wrong); coordinates approximate and not verified."
 },
 {
  "id": "nl-solar-westermeerdijk",
  "country": "NL",
  "name": "Westermeerdijk (NL)",
  "type": "solar",
  "power": "148 MWp",
  "powerMw": 148,
  "investor": "Novar (50%) and Westermeerweg Zon Holding, ten local farmers (50%)",
  "moduleBrand": null,
  "moduleNote": null,
  "builder": "Belectric (contract announced 1 July 2026)",
  "start": "2027 (financial close June 2026; planned)",
  "horizonYear": 2027,
  "coords": [
   52.7,
   5.75
  ],
  "desc": "148 MWp in Noordoostpolder, Flevoland."
 },
 {
  "id": "dk-solar-kasso",
  "country": "DK",
  "name": "Kassoe Solar Park (DK)",
  "type": "solar",
  "power": "304 MWp",
  "powerMw": 304,
  "investor": "European Energy (49% sold to Mitsui)",
  "moduleBrand": null,
  "moduleNote": "Module maker not found; next to the Kasso Power-to-X plant",
  "builder": "European Energy (EPC)",
  "start": "2023 (operating; inaugurated 2023)",
  "horizonYear": 2025,
  "coords": [
   54.97,
   9.05
  ],
  "desc": "Denmark's largest PV plant, 304 MW, in Aabenraa municipality. First pass said 2025; sources found indicate 2023."
 },
 {
  "id": "dk-solar-lidso",
  "country": "DK",
  "name": "Lidsoe Solar Park (DK)",
  "type": "solar",
  "power": "215 MWp",
  "powerMw": 215,
  "investor": "Alight (bought from European Energy)",
  "moduleBrand": null,
  "moduleNote": "~350,000 panels; DSB offtake of 80 GWh; SEB/SEK financing",
  "builder": "European Energy",
  "start": "2025 (operating; reported online Dec 2025)",
  "horizonYear": 2025,
  "coords": [
   54.75,
   11.3
  ],
  "desc": "Agri-PV on Lolland, built by European Energy and sold to Alight. Denmark's second-largest PV plant."
 },
 {
  "id": "dk-solar-ringkobing",
  "country": "DK",
  "name": "Ringkoebing (DK)",
  "type": "solar",
  "power": "132 MWp",
  "powerMw": 132,
  "investor": "Encavis",
  "moduleBrand": "not announced",
  "moduleNote": null,
  "builder": "not announced",
  "start": "2027 (ready-to-build; status date not verified)",
  "horizonYear": 2027,
  "coords": [
   56.09,
   8.24
  ],
  "desc": "Encavis-owned project of ~132 MW; commissioning date uncertain."
 },
 {
  "id": "se-solar-hultsfred",
  "country": "SE",
  "name": "Hultsfred Solar Farm (SE)",
  "type": "solar",
  "power": "100 MWp",
  "powerMw": 100,
  "investor": "Alight and Neoen",
  "moduleBrand": null,
  "moduleNote": "174,000 modules on ~130 ha around Hultsfred airport; H&M takes 95% of ~100 GWh per year; Danske Bank financing",
  "builder": "Equans Energy and Storage / Solkompaniet consortium",
  "start": "2025 (operating)",
  "horizonYear": 2025,
  "coords": [
   57.52,
   15.85
  ],
  "desc": "Sweden's largest solar plant, grid connected April 2025, inaugurated September 2025."
 },
 {
  "id": "fi-solar-eurajoki",
  "country": "FI",
  "name": "Eurajoki Solar Park (FI)",
  "type": "solar",
  "power": "101 MWp",
  "powerMw": 101,
  "investor": "Alight",
  "moduleBrand": null,
  "moduleNote": "Two sites on one substation; Autoliv PPA (Finland's largest solar PPA); SEB/ABN AMRO EUR 46 m; 30 MW / 60 MWh battery planned 2027",
  "builder": null,
  "start": "2026 (operating, inaugurated Sept 2026)",
  "horizonYear": 2026,
  "coords": [
   61.19,
   21.73
  ],
  "desc": "Inaugurated September 2026; not Finland's largest (Kalanti is larger)."
 },
 {
  "id": "balt-solar-risti",
  "country": "BALT",
  "name": "Risti Solar Park (EE)",
  "type": "solar",
  "power": "244 MWp",
  "powerMw": 244,
  "investor": "Sunly (50%) and Metsagrupp (50%)",
  "moduleBrand": "not announced",
  "moduleNote": ">340,000 panels on 270 ha; EUR 125 m; 143 MW / 294 MWh battery under construction; 42 MW wind planned",
  "builder": "Connecto (main contractor)",
  "start": "2026 (operating, opened Nov 2026)",
  "horizonYear": 2026,
  "coords": [
   58.99,
   23.88
  ],
  "desc": "Western Estonia, opened November 2026; described as the largest solar park in the Baltics."
 },
 {
  "id": "balt-solar-tume",
  "country": "BALT",
  "name": "Tume Solar Farm (LV)",
  "type": "solar",
  "power": "173.6 MWp",
  "powerMw": 174,
  "investor": "Ignitis Renewables",
  "moduleBrand": "not announced",
  "moduleNote": "~282,000 panels on trackers (Ignitis' first tracker plant); 107 MW / 215 MWh BESS under construction; investment up to EUR 106 m",
  "builder": "not announced",
  "start": "2026 (commercial operation November 2026)",
  "horizonYear": 2026,
  "coords": [
   56.97,
   23.15
  ],
  "desc": "Tukums municipality, Latvia."
 },
 {
  "id": "balt-solar-jekabpils",
  "country": "BALT",
  "name": "Green Genius Jekabpils (LV)",
  "type": "solar",
  "power": "120.8 MWp",
  "powerMw": 121,
  "investor": "Green Genius",
  "moduleBrand": "not announced",
  "moduleNote": "183,000 modules, 312 inverters; EUR 96 m; 50 MW / 100 MWh BESS under construction",
  "builder": "not announced",
  "start": "2026 (operating from February 2026)",
  "horizonYear": 2026,
  "coords": [
   56.5,
   25.85
  ],
  "desc": "Described by pv magazine as the largest single-site solar plant in the Baltics by some measures; EPC not found."
 },
 {
  "id": "balt-solar-moletai",
  "country": "BALT",
  "name": "Moletai Solar (LT)",
  "type": "solar",
  "power": "100 MWp",
  "powerMw": 100,
  "investor": "Nordic Solar",
  "moduleBrand": "not announced",
  "moduleNote": ">150,000 bifacial panels on Nordic Solar's own steel structure, 150 ha; Enefit offtake",
  "builder": "not announced",
  "start": "2025 (operating; commissioned 2025)",
  "horizonYear": 2025,
  "coords": [
   55.23,
   25.41
  ],
  "desc": "Lithuania's largest solar park, developed and owned by Nordic Solar."
 },
 {
  "id": "rs-solar-eps-negotin",
  "country": "RS",
  "name": "Negotin-Zajecar solar (EPS/Hyundai/UGTR) (RS)",
  "power": "460 MWp",
  "powerMw": 460,
  "investor": "EPS",
  "start": "2028 (planned)",
  "horizonYear": 2028,
  "coords": [
   44.05,
   22.4
  ],
  "desc": "Largest site of the state 1 GW solar-plus-storage programme; capacity as reported (AC or DC not clear), coordinates approximate.",
  "type": "solar",
  "moduleBrand": null,
  "moduleNote": "Hyundai Engineering - UGT Renewables as EPC; modules to come from South Korean makers (not named)",
  "builder": "Hyundai Engineering / UGT Renewables"
 },
 {
  "id": "rs-solar-eps-bosnjace",
  "country": "RS",
  "name": "Bosnjace solar (EPS/Hyundai/UGTR) (RS)",
  "power": "302 MWp",
  "powerMw": 302,
  "investor": "EPS",
  "start": "2028 (planned)",
  "horizonYear": 2028,
  "coords": [
   42.92,
   21.77
  ],
  "desc": "Second-largest site of the state solar programme, near Lebane.",
  "type": "solar",
  "moduleBrand": null,
  "moduleNote": "Hyundai Engineering - UGT Renewables as EPC; modules to come from South Korean makers (not named)",
  "builder": "Hyundai Engineering / UGT Renewables"
 },
 {
  "id": "rs-solar-eps-other",
  "country": "RS",
  "name": "Other EPS/Hyundai solar sites (RS)",
  "power": "438 MWp",
  "powerMw": 438,
  "investor": "EPS",
  "start": "2028 (planned)",
  "horizonYear": 2028,
  "coords": [
   45.51,
   19.26
  ],
  "desc": "Remaining sites (Leskovac, Bujanovac, Odzaci) in one entry; capacity is the remainder of the 1.2 GWp total, marker at Odzaci.",
  "type": "solar",
  "moduleBrand": null,
  "moduleNote": "Hyundai Engineering - UGT Renewables as EPC; modules to come from South Korean makers (not named)",
  "builder": "Hyundai Engineering / UGT Renewables"
 },
 {
  "id": "rs-solar-nocaj",
  "country": "RS",
  "name": "Nocaj / Sremska Mitrovica solar (Fortis) (RS)",
  "power": "270 MWp",
  "powerMw": 270,
  "investor": "Fortis Energy",
  "start": "2028 (phase 1 135 MWp started 2026)",
  "horizonYear": 2028,
  "coords": [
   44.94,
   19.54
  ],
  "desc": "Hybrid plant with 72 MWh storage; phase 1 is 135 MWp with a 90 MW grid connection.",
  "type": "solar",
  "moduleBrand": null,
  "moduleNote": "72 MWh battery (Pomega for phase 1, 36 MWh); module supplier not found",
  "builder": "Kontrolmatik / Pomega (phase 1 EPC)"
 },
 {
  "id": "rs-solar-erdevik",
  "country": "RS",
  "name": "Erdevik solar (Fortis) (RS)",
  "power": "100 MWp",
  "powerMw": 100,
  "investor": "Fortis Energy",
  "start": "2029 (planned; approximate)",
  "horizonYear": 2029,
  "coords": [
   45.12,
   19.41
  ],
  "desc": "Second Fortis hybrid project near Sid; reports give 100-110 MWp.",
  "type": "solar",
  "moduleBrand": null,
  "moduleNote": "About 30 MWh battery; supplier not found",
  "builder": null
 },
 {
  "id": "rs-solar-calma",
  "country": "RS",
  "name": "Calma solar (RP Global) (RS)",
  "power": "100 MWp",
  "powerMw": 100,
  "investor": "RP Global",
  "start": "2029 (early planning)",
  "horizonYear": 2029,
  "coords": [
   45.07,
   19.53
  ],
  "desc": "Up to 100 MW with storage near Sremska Mitrovica, in early public consultation (coordinates approximate).",
  "type": "solar",
  "moduleBrand": null,
  "moduleNote": "Battery planned; supplier not found",
  "builder": null
 },
 {
  "id": "rs-solar-knjazevac",
  "country": "RS",
  "name": "Knjazevac solar (GCL) (RS)",
  "power": "170 MWp",
  "powerMw": 170,
  "investor": "GCL Intelligent Energy / Central Europe Energy",
  "start": "2030 (spatial planning)",
  "horizonYear": 2030,
  "coords": [
   43.57,
   22.26
  ],
  "desc": "Chinese-led project of about EUR 200 million still in the detailed-plan stage.",
  "type": "solar",
  "moduleBrand": null,
  "moduleNote": "Supplier not announced",
  "builder": null
 },
 {
  "id": "ba-solar-komanje-brdo",
  "country": "BA",
  "name": "Komanje Brdo solar (Stolac) (BA)",
  "power": "125 MWp",
  "powerMw": 125,
  "investor": "Aurora Solar",
  "start": "2026 (construction from 2025; commissioning not confirmed)",
  "horizonYear": 2026,
  "coords": [
   43.08,
   17.96
  ],
  "desc": "Largest solar project in Bosnia and Herzegovina, about EUR 100 million; MW versus MWp differs between sources.",
  "type": "solar",
  "moduleBrand": null,
  "moduleNote": "Module maker not found",
  "builder": "Norinco International"
 },
 {
  "id": "ba-solar-bileca-eft",
  "country": "BA",
  "name": "Bileca solar (EFT) (BA)",
  "power": "60 MWp",
  "powerMw": 60,
  "investor": "EFT Group",
  "start": "2024 (operating)",
  "horizonYear": 2025,
  "coords": [
   42.88,
   18.42
  ],
  "desc": "EFT's 60 MW tracker plant, about 84 GWh a year.",
  "type": "solar",
  "moduleBrand": null,
  "moduleNote": "113,184 panels on 1,048 trackers; panel maker not found",
  "builder": "Dongfang Electric"
 },
 {
  "id": "ba-solar-trebinje-3",
  "country": "BA",
  "name": "Trebinje 3 solar (ERS) (BA)",
  "power": "53 MWp",
  "powerMw": 53,
  "investor": "Elektroprivreda Republike Srpske",
  "start": "2028 (EPC signed December 2026)",
  "horizonYear": 2028,
  "coords": [
   42.66,
   18.4
  ],
  "desc": "53.49 MWp near Zupci, about 94 GWh a year and about EUR 32 million.",
  "type": "solar",
  "moduleBrand": null,
  "moduleNote": "Module maker not announced",
  "builder": "Chinese contractor reported as Shandong (EPC+F)"
 },
 {
  "id": "ba-solar-trebinje-1",
  "country": "BA",
  "name": "Trebinje 1 solar (ERS) (BA)",
  "power": "73 MWp",
  "powerMw": 73,
  "investor": "Elektroprivreda Republike Srpske",
  "start": "2030 (concession 2020, not yet built)",
  "horizonYear": 2030,
  "coords": [
   42.72,
   18.32
  ],
  "desc": "Long-planned ERS plant; date approximate.",
  "type": "solar",
  "moduleBrand": null,
  "moduleNote": "Supplier not announced",
  "builder": null
 },
 {
  "id": "ba-solar-bileca-1",
  "country": "BA",
  "name": "Bileca 1 solar (BA)",
  "power": "270 MWp",
  "powerMw": 270,
  "investor": "Solar Agroland (reported developer)",
  "start": "2030 (permitting; approximate)",
  "horizonYear": 2030,
  "coords": [
   42.87,
   18.45
  ],
  "desc": "Proposed 270 MW plant with battery, about 400 GWh a year, facing local opposition.",
  "type": "solar",
  "moduleBrand": null,
  "moduleNote": "Bifacial 650 Wp on trackers planned; maker not named",
  "builder": null
 },
 {
  "id": "me-solar-bogetici",
  "country": "ME",
  "name": "Bogetici solar (ME)",
  "power": "66 MWp",
  "powerMw": 66,
  "investor": "Nu Energy and Investment",
  "start": "2028 (planned; construction due 2027)",
  "horizonYear": 2028,
  "coords": [
   42.7,
   19.01
  ],
  "desc": "65.6 MWp with a 65 MW battery near Niksic, about EUR 63 million (coordinates approximate).",
  "type": "solar",
  "moduleBrand": null,
  "moduleNote": "Sineng SP-350K inverters; 130 MWh battery; module maker not named",
  "builder": null
 },
 {
  "id": "me-solar-stedim",
  "country": "ME",
  "name": "Stedim solar (EPCG-Masdar) (ME)",
  "power": "115 MWp",
  "powerMw": 115,
  "investor": "EPCG / Masdar",
  "start": "2028 (planned; construction due 2027)",
  "horizonYear": 2028,
  "coords": [
   42.75,
   18.86
  ],
  "desc": "First-wave joint project near Niksic (coordinates approximate).",
  "type": "solar",
  "moduleBrand": null,
  "moduleNote": "Supplier not selected",
  "builder": null
 },
 {
  "id": "me-solar-krupac",
  "country": "ME",
  "name": "Krupac solar (EPCG-Masdar) (ME)",
  "power": "35 MWp",
  "powerMw": 35,
  "investor": "EPCG / Masdar",
  "start": "2028 (planned; construction due 2027)",
  "horizonYear": 2028,
  "coords": [
   42.78,
   18.88
  ],
  "desc": "Smaller first-wave joint project at Krupac near Niksic.",
  "type": "solar",
  "moduleBrand": null,
  "moduleNote": "Supplier not selected",
  "builder": null
 },
 {
  "id": "me-solar-velje-brdo",
  "country": "ME",
  "name": "Velje Brdo solar (EPCG) (ME)",
  "power": "50 MWp",
  "powerMw": 50,
  "investor": "EPCG (cooperation talks with UGT Renewables)",
  "start": "2029 (planned; approximate)",
  "horizonYear": 2029,
  "coords": [
   42.47,
   19.21
  ],
  "desc": "About 50 MW near Podgorica in preparation.",
  "type": "solar",
  "moduleBrand": null,
  "moduleNote": "Supplier not selected",
  "builder": null
 },
 {
  "id": "mk-solar-oslomej-fortis",
  "country": "MK",
  "name": "Oslomej solar (Fortis Energy) (MK)",
  "power": "80 MWp",
  "powerMw": 80,
  "investor": "Fortis Energy / ESM partnership",
  "start": "2024 (operating)",
  "horizonYear": 2025,
  "coords": [
   41.57,
   21.02
  ],
  "desc": "79.9 MWp (68.7 MW grid) public-private plant, about 120 GWh a year.",
  "type": "solar",
  "moduleBrand": null,
  "moduleNote": "Module maker not found; 62 MW / 104 MWh battery retrofit",
  "builder": null
 },
 {
  "id": "mk-solar-oslomej-renalfa",
  "country": "MK",
  "name": "Oslomej solar (Renalfa) (MK)",
  "power": "69 MWp",
  "powerMw": 69,
  "investor": "Renalfa IPP (later ESM)",
  "start": "2023 (operating; battery added 2026)",
  "horizonYear": 2025,
  "coords": [
   41.58,
   21.0
  ],
  "desc": "50 MW AC plant on the former lignite mine; peak figures of 65.8 and 68.5 MWp are reported.",
  "type": "solar",
  "moduleBrand": null,
  "moduleNote": "Module maker not found; 200 MWh battery co-located",
  "builder": "Solarpro"
 },
 {
  "id": "mk-solar-novaci",
  "country": "MK",
  "name": "Novaci solar (MEY Energy) (MK)",
  "power": "55 MWp",
  "powerMw": 55,
  "investor": "MEY Energy",
  "start": "2026 (operating)",
  "horizonYear": 2026,
  "coords": [
   41.04,
   21.47
  ],
  "desc": "Solar-plus-storage plant near Bitola.",
  "type": "solar",
  "moduleBrand": null,
  "moduleNote": "30 MW / 60 MWh battery; module maker not found",
  "builder": "YESS Power (storage EPC)"
 },
 {
  "id": "mk-solar-negotino-zen",
  "country": "MK",
  "name": "Negotino solar (Zen Energy) (MK)",
  "power": "88 MWp",
  "powerMw": 88,
  "investor": "Zen Energy Group",
  "start": "2027 (under construction since 2025; approximate)",
  "horizonYear": 2027,
  "coords": [
   41.48,
   22.09
  ],
  "desc": "Hybrid project of 82 MW AC / 88 MWp; EPC signed but the contractor is not named.",
  "type": "solar",
  "moduleBrand": null,
  "moduleNote": "50 MWh battery; suppliers not named",
  "builder": null
 },
 {
  "id": "al-solar-karavasta",
  "country": "AL",
  "name": "Karavasta solar (AL)",
  "power": "140 MWp",
  "powerMw": 140,
  "investor": "Voltalia",
  "start": "2023 (operating)",
  "horizonYear": 2025,
  "coords": [
   40.87,
   19.5
  ],
  "desc": "Large tracker plant between Fier and Divjaka.",
  "type": "solar",
  "moduleBrand": "Trina Solar",
  "moduleNote": "Trina Vertex bifacial TOPCon modules on single-axis trackers",
  "builder": "Voltalia (EPC and O&M)"
 },
 {
  "id": "al-solar-spitalle",
  "country": "AL",
  "name": "Spitalle solar (AL)",
  "power": "100 MWp",
  "powerMw": 100,
  "investor": "Voltalia",
  "start": "2027 (under construction; second half 2027)",
  "horizonYear": 2027,
  "coords": [
   41.35,
   19.48
  ],
  "desc": "Auction-backed plant near Durres.",
  "type": "solar",
  "moduleBrand": null,
  "moduleNote": "Module maker not announced",
  "builder": "Voltalia"
 },
 {
  "id": "al-solar-blue-1",
  "country": "AL",
  "name": "Project Blue solar phase 1 (AL)",
  "power": "185 MWp",
  "powerMw": 185,
  "investor": "Matrix Konstruksion / Blessed Investment",
  "start": "2026 (partly operating; storage to follow)",
  "horizonYear": 2026,
  "coords": [
   40.75,
   19.55
  ],
  "desc": "Privately developed subsidy-free park in the Fier region (coordinates approximate).",
  "type": "solar",
  "moduleBrand": null,
  "moduleNote": "Sungrow storage; module maker not found",
  "builder": null
 },
 {
  "id": "al-solar-blue-2",
  "country": "AL",
  "name": "Project Blue solar phase 2 (AL)",
  "power": "164 MWp",
  "powerMw": 164,
  "investor": "Matrix Konstruksion / Blessed Investment",
  "start": "2028 (planned; EBRD review)",
  "horizonYear": 2028,
  "coords": [
   40.74,
   19.57
  ],
  "desc": "Second phase; EBRD is considering up to EUR 53 million for about 160 MWp plus storage.",
  "type": "solar",
  "moduleBrand": null,
  "moduleNote": "Battery co-located; suppliers not found",
  "builder": null
 },
 {
  "id": "al-solar-erseke",
  "country": "AL",
  "name": "Erseke solar (Fortis) (AL)",
  "power": "75 MWp",
  "powerMw": 75,
  "investor": "Fortis Energy",
  "start": "2027 (under construction since 2026)",
  "horizonYear": 2027,
  "coords": [
   40.34,
   20.68
  ],
  "desc": "75 MWp solar-plus-storage in Kolonje, over 135 GWh a year expected.",
  "type": "solar",
  "moduleBrand": null,
  "moduleNote": "40 MWh battery; module maker not found",
  "builder": null
 },
 {
  "id": "xk-solar-kramovik",
  "country": "XK",
  "name": "Kramovik solar (Rahovec) (XK)",
  "power": "105 MWp",
  "powerMw": 105,
  "investor": "Lindja Solar (Orllati consortium)",
  "start": "2027 (under construction since July 2026)",
  "horizonYear": 2027,
  "coords": [
   42.42,
   20.62
  ],
  "desc": "Winner of Kosovo's first solar auction at EUR 48.88/MWh.",
  "type": "solar",
  "moduleBrand": null,
  "moduleNote": "About 258,000 panels; maker and EPC not announced",
  "builder": null
 },
 {
  "id": "xk-solar-solar4kosovo",
  "country": "XK",
  "name": "Solar4Kosovo (KEK ash dump) (XK)",
  "power": "120 MWp",
  "powerMw": 120,
  "investor": "KEK",
  "start": "2028 (tendering; approximate)",
  "horizonYear": 2028,
  "coords": [
   42.68,
   21.08
  ],
  "desc": "120 MWp (100 MW grid) on the Kosova A ash dump, with EIB loan and EU grant, about 169 GWh a year.",
  "type": "solar",
  "moduleBrand": null,
  "moduleNote": "Design-build contractor and modules not found",
  "builder": null
 },
 {
  "id": "md-solar-radeni",
  "country": "MD",
  "name": "Rădeni solar park (MD)",
  "power": "50 MWp",
  "powerMw": 50,
  "investor": "GS Blue Electric with Lumina Noastră and Kaliope Energy",
  "start": "2025 (operating, July 2025)",
  "horizonYear": 2025,
  "coords": [
   47.27,
   28.47
  ],
  "desc": "Moldova's largest solar park, 96 ha in Strășeni district, with a 60 MWh battery added in 2026. 24 MW sells at a 15-year fixed price, 26 MW on the market; location approximate.",
  "type": "solar",
  "moduleBrand": null,
  "moduleNote": "Bifacial 715 W modules (maker not named); Huawei inverters and storage",
  "builder": "Zaw Energy"
 },
 {
  "id": "md-solar-vadul-lui-voda",
  "country": "MD",
  "name": "Vadul lui Vodă solar park (MD)",
  "power": "30 MWp",
  "powerMw": 30,
  "investor": "Energy Vad SRL",
  "start": "2027 (authorised 2026; approximate)",
  "horizonYear": 2027,
  "coords": [
   47.09,
   29.08
  ],
  "desc": "Solar plus storage project near Chișinău on over 40 ha, put to government authorisation in 2026. No module supplier or builder found; location approximate.",
  "type": "solar",
  "moduleBrand": null,
  "moduleNote": "30 MW PV with 60 MWh storage; module maker not found",
  "builder": null
 },
 {
  "id": "cy-solar-totalenergies-limassol",
  "country": "CY",
  "name": "TotalEnergies Limassol solar park (CY)",
  "power": "100 MWp",
  "powerMw": 100,
  "investor": "TotalEnergies / Universal Green Energies",
  "start": "2028 (planned; approximate)",
  "horizonYear": 2028,
  "coords": [
   34.81,
   33.24
  ],
  "desc": "Solar park with storage on former golf-course land (83 ha) at Vasa Kellakiou, Asgata and Sanida; environmental approval 2025, construction start not confirmed.",
  "type": "solar",
  "moduleBrand": null,
  "moduleNote": "About 170,000 panels, about 160 GWh a year expected; module maker not found",
  "builder": null
 },
 {
  "id": "cy-solar-akaki",
  "country": "CY",
  "name": "Akaki solar park (CY)",
  "power": "72 MWp",
  "powerMw": 72,
  "investor": "AGM Lightpower / AGM Solar Power",
  "start": "2028 (planned; approximate)",
  "horizonYear": 2028,
  "coords": [
   35.13,
   33.13
  ],
  "desc": "Proposed solar-plus-storage park in Nicosia district; no construction progress confirmed since 2024.",
  "type": "solar",
  "moduleBrand": null,
  "moduleNote": "Paired with 41 MW / 82 MWh Huawei battery; module maker not found",
  "builder": null
 },
 {
  "id": "ie-solar-clonfad",
  "type": "solar",
  "country": "IE",
  "name": "Clonfad (IE)",
  "power": "174 MWp",
  "powerMw": 174,
  "investor": "Statkraft (developed with JBM Solar)",
  "moduleBrand": null,
  "moduleNote": "Over 300,000 panels; module supplier not found.",
  "builder": null,
  "start": "2026 (operating; energised Mar 2026)",
  "horizonYear": 2026,
  "coords": [
   53.42,
   -7.33
  ],
  "desc": "Largest energised Irish solar farm found, in Co Westmeath; location approximate. Source states MW, not clearly MWp."
 },
 {
  "id": "ie-solar-garr",
  "type": "solar",
  "country": "IE",
  "name": "Garr (IE)",
  "power": "162 MWp",
  "powerMw": 162,
  "investor": "Neoen",
  "moduleBrand": null,
  "moduleNote": "TLI Group builds substation and grid connection; module supplier not named.",
  "builder": "Omexom",
  "start": "2029 (under construction since Apr 2026)",
  "horizonYear": 2029,
  "coords": [
   53.37,
   -7.2
  ],
  "desc": "RESS 4 project 2.7 km north of Rhode, Co Offaly."
 },
 {
  "id": "ie-solar-wexford-hub",
  "type": "solar",
  "country": "IE",
  "name": "ESB Wexford Hub (IE)",
  "power": "124.2 MWp",
  "powerMw": 124.2,
  "investor": "ESB",
  "moduleBrand": null,
  "moduleNote": "Module supplier not named.",
  "builder": "Renvolt (Voltalia)",
  "start": "2027 (under construction; spring 2027)",
  "horizonYear": 2027,
  "coords": [
   52.35,
   -6.5
  ],
  "desc": "Turnkey EPC and O&M awarded Feb 2026; source gives 124.2 MW, coordinates are county-level approximations."
 },
 {
  "id": "ie-solar-timahoe-north",
  "type": "solar",
  "country": "IE",
  "name": "Timahoe North (IE)",
  "power": "108 MWp",
  "powerMw": 108,
  "investor": "ESB / Bord na Mona",
  "moduleBrand": null,
  "moduleNote": "Module supplier not found.",
  "builder": "Voltalia",
  "start": "2025 (operating)",
  "horizonYear": 2025,
  "coords": [
   53.34,
   -6.85
  ],
  "desc": "First joint ESB-Bord na Mona solar farm, Co Kildare."
 },
 {
  "id": "ie-solar-ballinknockane",
  "type": "solar",
  "country": "IE",
  "name": "Ballinknockane (IE)",
  "power": "79 MWp",
  "powerMw": 79,
  "investor": "Neoen",
  "moduleBrand": null,
  "moduleNote": "TLI Group builds the 110 kV substation; module supplier not found.",
  "builder": "Omexom",
  "start": "2027 (under construction; commissioning H1 2027)",
  "horizonYear": 2027,
  "coords": [
   52.45,
   -8.75
  ],
  "desc": "Co Limerick project with RESS 2 contract; coordinates approximate."
 },
 {
  "id": "ie-solar-kilcush",
  "type": "solar",
  "country": "IE",
  "name": "Kilcush (Cushaling hybrid) (IE)",
  "power": "57.7 MWp",
  "powerMw": 57.7,
  "investor": "Statkraft",
  "moduleBrand": null,
  "moduleNote": "Co-located with 55 MW wind and a 4-hour battery.",
  "builder": null,
  "start": "2027 (under construction; April 2027)",
  "horizonYear": 2027,
  "coords": [
   53.27,
   -7.05
  ],
  "desc": "Co Offaly hybrid site; coordinates approximate."
 },
 {
  "id": "ie-solar-blackhall",
  "type": "solar",
  "country": "IE",
  "name": "Blackhall (IE)",
  "power": "200 MWp",
  "powerMw": 200,
  "investor": "Elgin Energy (bought from GP Joule, Sep 2026)",
  "moduleBrand": null,
  "moduleNote": "Not yet procured.",
  "builder": null,
  "start": "2029 (planned; date approximate)",
  "horizonYear": 2029,
  "coords": [
   53.55,
   -6.7
  ],
  "desc": "Late-stage project of about 200 MW in Co Meath; unit (AC/DC) and exact site not confirmed, coordinates are county-level."
 },
 {
  "id": "si-solar-druzmirje",
  "type": "solar",
  "country": "SI",
  "name": "Druzmirje floating PV (SI)",
  "power": "120 MWp",
  "powerMw": 120,
  "investor": "HSE",
  "moduleBrand": null,
  "moduleNote": "Floating PV on a subsidence lake; supplier not selected.",
  "builder": null,
  "start": "2028 (planned; permitting, approximate)",
  "horizonYear": 2028,
  "coords": [
   46.37,
   15.07
  ],
  "desc": "Sources give 120 or 140 MW; spatial plan and environmental assessment are still pending."
 },
 {
  "id": "tr-solar-karapinar-kalyon",
  "country": "TR",
  "name": "Karapinar YEKA solar (Kalyon) (TR)",
  "type": "solar",
  "power": "1,350 MWp",
  "powerMw": 1350,
  "investor": "Kalyon Enerji",
  "start": "2023 (operating)",
  "horizonYear": 2025,
  "coords": [
   37.75,
   33.58
  ],
  "moduleBrand": "Kalyon PV",
  "moduleNote": "Modules from Kalyon PV's own factory; single-axis tracking",
  "builder": "Kalyon",
  "desc": "Turkey's largest solar plant, in Konya province, built under the first YEKA solar tender. A further 500 MW extension was reported by one outlet but not confirmed."
 },
 {
  "id": "tr-solar-karapinar-kalyon-2024",
  "country": "TR",
  "name": "Karapinar YEKA 2024 solar (Kalyon) (TR)",
  "type": "solar",
  "power": "520 MWp",
  "powerMw": 520,
  "investor": "Kalyon Enerji",
  "start": "2027 (planned; approximate)",
  "horizonYear": 2027,
  "coords": [
   37.7,
   33.5
  ],
  "moduleBrand": null,
  "moduleNote": "Module supplier not confirmed for this phase",
  "builder": null,
  "desc": "385 MWe (about 520 MWp) awarded to Kalyon in the YEKA GES-2024 tender in early 2025. Commissioning year is an estimate."
 },
 {
  "id": "tr-solar-sivas-acwa",
  "country": "TR",
  "name": "Sivas solar (ACWA Power) (TR)",
  "type": "solar",
  "power": "1,000 MW",
  "powerMw": 1000,
  "investor": "ACWA Power",
  "start": "2029 (planned; financing being arranged)",
  "horizonYear": 2029,
  "coords": [
   39.75,
   37.0
  ],
  "moduleBrand": null,
  "moduleNote": "Module supplier and EPC not yet reported; at least 50% local content",
  "builder": null,
  "desc": "One of two 1 GW plants under the Turkiye-Saudi agreement, with power sold to EUAS. Sources give 2028 or 2029; AC or DC basis not stated and location approximate."
 },
 {
  "id": "tr-solar-taseli-acwa",
  "country": "TR",
  "name": "Taseli solar, Karaman (ACWA Power) (TR)",
  "type": "solar",
  "power": "1,000 MW",
  "powerMw": 1000,
  "investor": "ACWA Power",
  "start": "2029 (planned; financing being arranged)",
  "horizonYear": 2029,
  "coords": [
   36.85,
   33.05
  ],
  "moduleBrand": null,
  "moduleNote": "Module supplier and EPC not yet reported; at least 50% local content",
  "builder": null,
  "desc": "Second 1 GW ACWA plant, on the Taseli plateau in Karaman province. Sources give 2028 or 2029; AC or DC basis not stated and location approximate."
 },
 {
  "id": "tr-solar-eskisehir-efor",
  "country": "TR",
  "name": "Eskisehir YEKA 2025 solar (Efor) (TR)",
  "type": "solar",
  "power": "260 MW",
  "powerMw": 260,
  "investor": "Efor Holding",
  "start": "2028 (planned; approximate)",
  "horizonYear": 2028,
  "coords": [
   39.5,
   31.55
  ],
  "moduleBrand": null,
  "moduleNote": "Module supplier not found",
  "builder": null,
  "desc": "260 MWe lot for which Efor Holding made the best offer in the YEKA GES-2025 tender. DC size, site and timing not published; marker approximate."
 },
 {
  "id": "tr-solar-karaman-temmuz",
  "country": "TR",
  "name": "Karaman YEKA 2024 solar (Temmuz) (TR)",
  "type": "solar",
  "power": "200 MW",
  "powerMw": 200,
  "investor": "Temmuz Gunes Enerji",
  "start": "2027 (planned; approximate)",
  "horizonYear": 2027,
  "coords": [
   37.25,
   33.35
  ],
  "moduleBrand": null,
  "moduleNote": "Module supplier not found",
  "builder": null,
  "desc": "200 MWe awarded in the YEKA GES-2024 tender. AC figure; timing and exact site are estimates."
 },
 {
  "id": "tr-solar-diyarbakir-egesa",
  "country": "TR",
  "name": "Diyarbakir YEKA 2026 solar (Egesa) (TR)",
  "type": "solar",
  "power": "200 MW",
  "powerMw": 200,
  "investor": "Egesa Elektrik",
  "start": "2029 (planned; approximate)",
  "horizonYear": 2029,
  "coords": [
   37.9,
   40.15
  ],
  "moduleBrand": null,
  "moduleNote": "Module supplier not yet chosen or reported",
  "builder": null,
  "desc": "200 MW lot reported as won by Egesa in the YEKA GES-2026 tender (November 2026), based on a single winner list. Site and timing approximate."
 },
 {
  "id": "tr-solar-viransehir-kalyon",
  "country": "TR",
  "name": "Viransehir solar (Kalyon) (TR)",
  "type": "solar",
  "power": "195 MWp",
  "powerMw": 195,
  "investor": "Kalyon Enerji",
  "start": "2026 (financed; completion not confirmed)",
  "horizonYear": 2026,
  "coords": [
   37.23,
   39.76
  ],
  "moduleBrand": null,
  "moduleNote": "GE Vernova inverter stations; PV Hardware trackers; module supplier not confirmed",
  "builder": "Inogen (with GE Vernova)",
  "desc": "Sites in Sanliurfa (150 MWe) within Kalyon's UK Export Finance-backed 390 MWp portfolio, partly meant to power Kalyon's panel factory. Commissioning could not be confirmed."
 },
 {
  "id": "tr-solar-erzin1-limak",
  "country": "TR",
  "name": "Erzin-1 solar (Limak) (TR)",
  "type": "solar",
  "power": "140 MWp",
  "powerMw": 140,
  "investor": "Limak Yenilenebilir Enerji",
  "start": "2024 (operating)",
  "horizonYear": 2025,
  "coords": [
   36.95,
   36.19
  ],
  "moduleBrand": null,
  "moduleNote": "Bifacial modules (maker not found); GE Vernova FLEXINVERTER",
  "builder": "Inogen (with GE Vernova)",
  "desc": "YEKA plant of 100 MWac in Hatay province."
 },
 {
  "id": "tr-solar-erzin2-icenterra",
  "country": "TR",
  "name": "Erzin-2 solar (IC Enterra) (TR)",
  "type": "solar",
  "power": "135.6 MWp",
  "powerMw": 136,
  "investor": "IC Enterra Yenilenebilir",
  "start": "2025 (operating)",
  "horizonYear": 2025,
  "coords": [
   36.92,
   36.17
  ],
  "moduleBrand": null,
  "moduleNote": "Module supplier and EPC not found",
  "builder": null,
  "desc": "100 MWe YEKA plant in Hatay, completed in stages in 2024-2025 with AIIB and TSKB finance."
 },
 {
  "id": "tr-solar-bor-nigde",
  "country": "TR",
  "name": "Bor solar (Nigde) (TR)",
  "type": "solar",
  "power": "130 MWp",
  "powerMw": 130,
  "investor": "Ecogreen Enerji (also listed in Kalyon's portfolio)",
  "start": "2023 (operating)",
  "horizonYear": 2025,
  "coords": [
   37.89,
   34.56
  ],
  "moduleBrand": null,
  "moduleNote": "GE Vernova inverter stations; PV Hardware trackers; module maker not confirmed",
  "builder": "Inogen (with GE Vernova)",
  "desc": "100 MWac YEKA plant. Sources conflict on the owner: GE and trade press name Ecogreen, while UK Export Finance lists Bor under Kalyon."
 },
 {
  "id": "tr-solar-beypazari-oyak",
  "country": "TR",
  "name": "Beypazari solar (OYAK Cimento) (TR)",
  "type": "solar",
  "power": "115.5 MWp",
  "powerMw": 116,
  "investor": "OYAK Cimento",
  "start": "2026 (operating)",
  "horizonYear": 2026,
  "coords": [
   40.17,
   31.92
  ],
  "moduleBrand": null,
  "moduleNote": "Module supplier and EPC not found",
  "builder": null,
  "desc": "Self-consumption plant in Ankara province (97.8 MWe), commissioned April 2026; expected yield about 182 GWh a year."
 },
 {
  "id": "tr-solar-konya-is",
  "country": "TR",
  "name": "Konya YEKA 2026 solar (Is Enerji) (TR)",
  "type": "solar",
  "power": "110 MW",
  "powerMw": 110,
  "investor": "Is Enerji",
  "start": "2029 (planned; approximate)",
  "horizonYear": 2029,
  "coords": [
   37.95,
   32.9
  ],
  "moduleBrand": null,
  "moduleNote": "Module supplier not yet chosen or reported",
  "builder": null,
  "desc": "110 MW lot reported as won by Is Enerji in the YEKA GES-2026 tender. Site and timing approximate."
 },
 {
  "id": "tr-solar-erzurum-stone",
  "country": "TR",
  "name": "Erzurum-1 YEKA 2025 solar (Stone Enerji) (TR)",
  "type": "solar",
  "power": "100 MW",
  "powerMw": 100,
  "investor": "Stone Enerji",
  "start": "2028 (planned; approximate)",
  "horizonYear": 2028,
  "coords": [
   39.95,
   41.35
  ],
  "moduleBrand": null,
  "moduleNote": "Module supplier not found",
  "builder": null,
  "desc": "100 MWe lot won by Stone Enerji in the YEKA GES-2025 tender. Site and timing approximate."
 },
 {
  "id": "es-solar-mula",
  "type": "solar",
  "name": "Mula Photovoltaic (ES)",
  "country": "ES",
  "power": "494 MWp",
  "powerMw": 494,
  "investor": "China Three Gorges (bought from Northleaf Capital and Qualitas Energy)",
  "moduleBrand": "Trina Solar, Risen Energy",
  "moduleNote": "Trina 496,000 TSM-PE14H modules in zone 1, Risen in zones 2-3; Ingeteam inverters; trackers from Axial, ERCAM and ESASOLAR",
  "builder": "Cobra (ACS Group)",
  "start": "2019 (operating since July 2019)",
  "horizonYear": 2025,
  "coords": [
   38.02,
   -1.5
  ],
  "desc": "493.7 MWp plant of about 1,000 ha in Mula, Murcia, the largest in Europe when opened; ownership sources differ on current stakes."
 },
 {
  "id": "es-solar-cedillo",
  "type": "solar",
  "name": "Cedillo (ES)",
  "country": "ES",
  "power": "375 MWp",
  "powerMw": 375,
  "investor": "Iberdrola",
  "moduleBrand": null,
  "moduleNote": "About 576,000 bifacial modules; module supplier not found; owner's engineer IPROCEL (not EPC); GEM lists as 294.7 MWac",
  "builder": "not found",
  "start": "2025 (reported commissioned; one database still lists it under construction)",
  "horizonYear": 2025,
  "coords": [
   39.65,
   -7.58
  ],
  "desc": "374.9 MWp plant at Cedillo (Caceres) with a hybrid hydro-solar permit at the Cedillo dam."
 },
 {
  "id": "es-solar-tagus",
  "type": "solar",
  "name": "Tagus (ES)",
  "country": "ES",
  "power": "380 MWp",
  "powerMw": 380,
  "investor": "Iberdrola",
  "moduleBrand": "Trina Solar (reported, unconfirmed)",
  "moduleNote": "Trina announced 588,000 Vertex bifacial modules for an unnamed promoter near Alcantara; trade press assumed Iberdrola; four 50 MW phases per GEM",
  "builder": "not found",
  "start": "2023-2024 (operating per database; some conflict)",
  "horizonYear": 2025,
  "coords": [
   39.72,
   -6.9
  ],
  "desc": "About 380 MWp plant at Alcantara (Caceres); module counts differ between sources (630,000 to 930,000)."
 },
 {
  "id": "es-solar-talayuela",
  "type": "solar",
  "name": "Talayuela Solar (ES)",
  "country": "ES",
  "power": "300 MWp",
  "powerMw": 300,
  "investor": "Encavis (developed by Solarcentury; Statkraft is PPA offtaker, some sources list 20% stake)",
  "moduleBrand": "Canadian Solar",
  "moduleNote": "830,000 modules of 340 W (CS3U-P KuMax), Soltec single-axis trackers",
  "builder": "Prodiel (BoS/EPC)",
  "start": "2021 (operating since Jan 2021)",
  "horizonYear": 2025,
  "coords": [
   39.99,
   -5.62
  ],
  "desc": "300 MWp plant at Talayuela (Caceres), among Spain's largest in operation."
 },
 {
  "id": "es-solar-talasol",
  "type": "solar",
  "name": "Talasol (ES)",
  "country": "ES",
  "power": "300 MWp",
  "powerMw": 300,
  "investor": "Owner not verified (project company Talasol)",
  "moduleBrand": "JinkoSolar",
  "moduleNote": "871,344 Cheetah modules of 345 W",
  "builder": "Metka (EPC)",
  "start": "2020 (operating)",
  "horizonYear": 2025,
  "coords": [
   39.65,
   -6.33
  ],
  "desc": "300 MW plant at Talavan (Caceres), often confused with Talayuela; owner not confirmed in my searches."
 },
 {
  "id": "pt-solar-solara4",
  "type": "solar",
  "name": "Solara4 (PT)",
  "country": "PT",
  "power": "221 MWp",
  "powerMw": 221,
  "investor": "WElink Energy (Portugal 2 UK; in administration since June 2026)",
  "moduleBrand": "Jetion Solar (reported)",
  "moduleNote": "Reports differ: 661,500 Jetion modules vs 850,000 modules in WElink release",
  "builder": "CTIEC (China Triumph International Engineering)",
  "start": "2021-2022 (operating; owner in administration 2026)",
  "horizonYear": 2025,
  "coords": [
   37.45,
   -7.62
  ],
  "desc": "About 220 MW plant at Vaqueiros, Alcoutim (Algarve), long billed as Europe's largest unsubsidised PV plant; operator filed for administration after low output and falling prices; AC/DC basis unclear."
 },
 {
  "id": "it-solar-fenix",
  "name": "Fenix (IT)",
  "country": "IT",
  "type": "solar",
  "power": "243 MWp",
  "powerMw": 243,
  "investor": "Iberdrola",
  "moduleBrand": null,
  "moduleNote": "More than 413,000 bifacial modules, maker not named in press; about 400 GWh a year; 70 percent of output under PPAs",
  "builder": "ib vogt (selected Feb 2024)",
  "start": "2026 (operating; inaugurated 25 June 2026)",
  "horizonYear": 2026,
  "coords": [
   37.6,
   14.82
  ],
  "desc": "Italy's largest operating PV plant, between Centuripe, Paterno and Belpasso (Enna and Catania provinces, Sicily). Iberdrola says up to 60 MW could be added."
 },
 {
  "id": "bg-solar-apriltsi",
  "type": "solar",
  "country": "BG",
  "name": "Apriltsi PV (BG)",
  "power": "400 MWp",
  "powerMw": 400,
  "investor": "Solar Green Energy (owner); Real States / Ginka Varbakova (developer-builder)",
  "moduleBrand": "Huasun (HJT bifacial, ~824-834k panels)",
  "moduleNote": "World's largest single-site HJT solar plant; two 150 MW substations; sources list 300-400 MW (Wikipedia 300 MWp)",
  "builder": "Inercom (EPC)",
  "start": "2023-24 (operating)",
  "horizonYear": 2025,
  "coords": [
   42.2,
   24.3
  ],
  "desc": "Largest PV plant in Bulgaria near Pazardzhik; coordinates approximate (municipality-level). Capacity 400 MW as per Huasun/Fakti, other lists 300 MWp."
 },
 {
  "id": "bg-solar-verila",
  "type": "solar",
  "country": "BG",
  "name": "Verila PV (BG)",
  "power": "124 MWp",
  "powerMw": 124,
  "investor": "Not identified in sources",
  "moduleBrand": "Jinko Solar (Tiger Neo TOPCon bifacial, ~220,000 modules)",
  "moduleNote": "4,305 t steel structure, 1,125 km cables",
  "builder": "Sunotec (EPC)",
  "start": "2023 (operating; production launch reported June)",
  "horizonYear": 2025,
  "coords": [
   42.26,
   23.17
  ],
  "desc": "124 MWp plant east of Dupnitsa in Kyustendil province; coordinates approximate."
 },
 {
  "id": "bg-solar-st-george",
  "type": "solar",
  "country": "BG",
  "name": "St. George PV (BG)",
  "power": "225 MWp",
  "powerMw": 225,
  "investor": "Rezolv Energy",
  "moduleBrand": "Bifacial crystalline modules, ~400,000 panels (maker not named)",
  "moduleNote": "Built on former Silistra airport; hybrid with BESS; 229 MW in earlier announcements",
  "builder": "EPC deals signed by Rezolv (contractor not confirmed here)",
  "start": "2026 (operating; fully operational May 2026)",
  "horizonYear": 2026,
  "coords": [
   44.12,
   27.25
  ],
  "desc": "Rezolv Energy 225 MW solar park near Silistra; module supplier and EPC contractor not found after several searches."
 },
 {
  "id": "at-solar-tadten-wallern-agripv",
  "type": "solar",
  "country": "AT",
  "name": "Tadten-Wallern Agri-PV (AT)",
  "power": "164 MWp",
  "powerMw": 164,
  "investor": "Burgenland Energie (via Sonnenbau GmbH)",
  "moduleBrand": "Not named (about 260,000 modules)",
  "moduleNote": "Schletter 2V single-axis trackers, 180 ha, shares grid connection with Andau wind farm",
  "builder": "Sonnenbau GmbH (Burgenland Energie)",
  "start": "2025 (operating; Jan 2025)",
  "horizonYear": 2025,
  "coords": [
   47.775,
   16.98
  ],
  "desc": "Central Europe's largest agri-PV plant in Burgenland; coordinates approximate between Tadten and Wallern."
 },
 {
  "id": "gr-solar-metlen-tsakos-domokos",
  "type": "solar",
  "country": "GR",
  "name": "Domokos PV + BESS (GR)",
  "power": "251.9 MWp",
  "powerMw": 251.9,
  "investor": "Tsakos Group (60%) / Metlen (40%)",
  "moduleBrand": "Not announced",
  "moduleNote": "Hybrid with about 375 MWh BESS (supplier not named in sources)",
  "builder": "Metlen (construction)",
  "start": "2028 (under construction; COD early 2028)",
  "horizonYear": 2028,
  "coords": [
   39.14,
   22.3
  ],
  "desc": "251.9 MWp PV plus ~375 MWh BESS near Domokos; coordinates approximate."
 },
 {
  "id": "ro-solar-ghimpati",
  "type": "solar",
  "country": "RO",
  "name": "Ghimpati (RO)",
  "power": "146 MWp",
  "powerMw": 146,
  "investor": "Nofar Energy",
  "moduleBrand": "n/a (not published)",
  "moduleNote": "Sister plant to Iepuresti; EBRD financed",
  "builder": "Parapet / CJR Renewables (sources conflict)",
  "start": "2026 (operating June 2026)",
  "horizonYear": 2025,
  "coords": [
   44.36,
   25.9
  ],
  "desc": "Giurgiu county; together with Iepuresti 315 MWp online. Coordinates approximate."
 },
 {
  "id": "ro-solar-studina",
  "type": "solar",
  "country": "RO",
  "name": "Studina (RO)",
  "power": "174 MWp",
  "powerMw": 174,
  "investor": "CWP Europe (with Renalfa)",
  "moduleBrand": "LONGi",
  "moduleNote": "Hi-MO 7 bifacial, ~285,000 modules; 134 MW grid connection",
  "builder": "Solarpro (with Siemens Energy and Eximprod)",
  "start": "2026 (operating, Feb 2026)",
  "horizonYear": 2025,
  "coords": [
   44.43,
   24.52
  ],
  "desc": "Olt county; commissioned Feb 2026, then Romania's largest. Coordinates approximate."
 },
 {
  "id": "ro-solar-corbii-mari",
  "type": "solar",
  "country": "RO",
  "name": "Corbii Mari (RO)",
  "power": "282 MWp",
  "powerMw": 282,
  "investor": "Nofar Energy",
  "moduleBrand": "LONGi",
  "moduleNote": "Hi-MO 9 back-contact, >430,000 modules",
  "builder": "Cox Energy and AJ Construction (reported EPC)",
  "start": "2027 (under construction; grid connection 2027)",
  "horizonYear": 2027,
  "coords": [
   44.62,
   25.55
  ],
  "desc": "Dambovita county, near Bucharest. Coordinates approximate."
 },
 {
  "id": "ro-solar-butimanu",
  "type": "solar",
  "country": "RO",
  "name": "Butimanu (RO)",
  "power": "300 MWp",
  "powerMw": 300,
  "investor": "Ingka Investments (IKEA)",
  "moduleBrand": null,
  "moduleNote": "Module maker not found in searches",
  "builder": "n/a (not found)",
  "start": "2027 (under construction; completion ~April 2027)",
  "horizonYear": 2027,
  "coords": [
   44.78,
   25.6
  ],
  "desc": "Dambovita county. Capacity reported as 300 MW (AC/DC basis unclear). Coordinates approximate."
 },
 {
  "id": "ro-solar-vacaresti",
  "type": "solar",
  "country": "RO",
  "name": "Vacaresti (RO)",
  "power": "126 MWp",
  "powerMw": 126,
  "investor": "DTEK Renewables (Ukraine)",
  "moduleBrand": null,
  "moduleNote": "Module maker not found",
  "builder": "n/a (not found)",
  "start": "2026 (commercial operation May 2026)",
  "horizonYear": 2025,
  "coords": [
   44.76,
   25.4
  ],
  "desc": "Dambovita county. Coordinates approximate."
 },
 {
  "id": "ro-solar-visina",
  "type": "solar",
  "country": "RO",
  "name": "Visina (RO)",
  "power": "262 MWp",
  "powerMw": 262,
  "investor": "Eurowind Energy",
  "moduleBrand": "n/a (not found)",
  "moduleNote": "220 MW grid connection; paired with 110 MW/440 MWh BESS",
  "builder": "ENEVO Group (EPC)",
  "start": "2027 (construction started 7 Dec 2026)",
  "horizonYear": 2027,
  "coords": [
   44.6,
   25.35
  ],
  "desc": "Dambovita county; ~400 GWh/year expected, EUR 174.8m. Coordinates approximate."
 },
 {
  "id": "cz-solar-cez-kadan-chomutov",
  "type": "solar",
  "country": "CZ",
  "name": "Kadan-Chomutov solar park (CZ)",
  "power": "~300 MWp",
  "powerMw": 300,
  "investor": "CEZ Group",
  "moduleBrand": null,
  "moduleNote": "Planned; EIA phase",
  "builder": "n/a (not awarded)",
  "start": "2029 (planned; before 2030)",
  "horizonYear": 2029,
  "coords": [
   50.4,
   13.37
  ],
  "desc": "Planned solar park linked to the 270 MW / 970 MWh CEZ storage. Only large Czech PV project found; no operating Czech plant >=100 MWp. Location approximate."
 },
 {
  "id": "pl-solar-brzezinka",
  "country": "PL",
  "name": "Brzezinka Hybrid Park (PL)",
  "type": "solar",
  "power": "303 MWp",
  "powerMw": 303,
  "investor": "VSB Group (VSB Polska)",
  "moduleBrand": "DMEGC Solar",
  "moduleNote": "INFINITY RT 3.0 modules of 645-650 W; 200 MWh BESS in the hybrid park; Chinese inverter contract; ~380 ha occupied",
  "builder": "P&Q (general contractor, full EPC)",
  "start": "2027 (under construction since November 2025; completion second half 2027)",
  "horizonYear": 2027,
  "coords": [
   51.24,
   17.42
  ],
  "desc": "Lower Silesia, spread over gminas Olesnica, Sycow and Dlugolęka. Will be Poland's largest single PV farm. Coordinates approximate."
 },
 {
  "id": "de-solar-bartow",
  "country": "DE",
  "name": "Bartow Solar Park (DE)",
  "type": "solar",
  "power": "260 MWp",
  "powerMw": 260,
  "investor": "Encavis (Encavis Infrastructure Fund IV)",
  "moduleBrand": "Canadian Solar",
  "moduleNote": "452,592 bifacial modules; financing from Commerzbank (EUR 145 m)",
  "builder": "Goldbeck Solar",
  "start": "2025 (groundbreaking April 2024; exact commissioning date not verified)",
  "horizonYear": 2025,
  "coords": [
   53.7,
   13.3
  ],
  "desc": "On 205 ha near Bartow, Mecklenburg-Vorpommern, about 150 km north of Berlin. Coordinates approximate."
 },
 {
  "id": "de-solar-halenbeck-rohlsdorf",
  "country": "DE",
  "name": "Halenbeck-Rohlsdorf (DE)",
  "type": "solar",
  "power": "229 MWp",
  "powerMw": 229,
  "investor": "Sonnenpark / Solarkraftwerk Halenbeck-Rohlsdorf GmbH (private investors, DAL holds 50% of phase II)",
  "moduleBrand": "DAS Solar",
  "moduleNote": "DAS Solar partnership announced; extent of supply not verified. Next Kraftwerke markets 173 MW under 10-year Shell Energy PPA; phase II (114 MWp) built by pvx energy",
  "builder": null,
  "start": "2025 (operating; phase II 2026)",
  "horizonYear": 2025,
  "coords": [
   53.17,
   12.4
  ],
  "desc": "About 200 ha in the Prignitz, Brandenburg, financed largely by private investors and with only 20 MW on EEG tariff. Coordinates approximate."
 },
 {
  "id": "de-solar-doellen",
  "country": "DE",
  "name": "Doellen Solar Park (DE)",
  "type": "solar",
  "power": "155 MW",
  "powerMw": 155,
  "investor": "CEE Group (asset manager); legal owner not stated; DAL financed",
  "moduleBrand": "Astronergy (Astroenergy)",
  "moduleNote": "Delivered 2023; PPA offtake; Schonhagen substation with E.DIS",
  "builder": "Goldbeck Solar",
  "start": "2023 (operating)",
  "horizonYear": 2025,
  "coords": [
   52.97,
   12.36
  ],
  "desc": "Near Gumtow in the Prignitz, Brandenburg. Coordinates approximate."
 },
 {
  "id": "uk-solar-east-yorkshire",
  "country": "UK",
  "name": "East Yorkshire Solar Farm (UK)",
  "type": "solar",
  "power": "400 MW",
  "powerMw": 400,
  "investor": "Boom Power (East Yorkshire Solar Farm Ltd; investor Pelion Green Future)",
  "moduleBrand": null,
  "moduleNote": "Connects at Drax 400 kV substation",
  "builder": null,
  "start": "2029 (consent granted 9 May 2025; correction order Sept 2025; no construction found)",
  "horizonYear": 2029,
  "coords": [
   53.77,
   -0.85
  ],
  "desc": "Between Gribthorpe, Spaldington, Wressle and Howden. Coordinates approximate."
 },
 {
  "id": "uk-solar-fenwick",
  "country": "UK",
  "name": "Fenwick Solar Farm (UK)",
  "type": "solar",
  "power": "237.5 MW",
  "powerMw": 238,
  "investor": "Boom Power (Fenwick Solar Farm Ltd)",
  "moduleBrand": null,
  "moduleNote": "Connects at Thorpe Marsh substation; battery size not announced",
  "builder": null,
  "start": "2029 (consent 18 Feb 2026; approximate)",
  "horizonYear": 2029,
  "coords": [
   53.63,
   -1.08
  ],
  "desc": "536 ha near Fenwick, Moss, Topham and Sykehouse, Doncaster. Coordinates approximate."
 },
 {
  "id": "uk-solar-helios",
  "country": "UK",
  "name": "Helios Renewable Energy Project (UK)",
  "type": "solar",
  "power": "190 MW",
  "powerMw": 190,
  "investor": "Enso Green Holdings D Ltd (Enso Energy)",
  "moduleBrand": null,
  "moduleNote": "Includes battery storage",
  "builder": null,
  "start": "2029 (consent 3 Dec 2025; approximate)",
  "horizonYear": 2029,
  "coords": [
   53.74,
   -1.07
  ],
  "desc": "South of Selby, North Yorkshire. Coordinates approximate."
 },
 {
  "id": "uk-solar-beacon-fen",
  "country": "UK",
  "name": "Beacon Fen Energy Park (UK)",
  "type": "solar",
  "power": "400 MW",
  "powerMw": 400,
  "investor": "Low Carbon (Fidra Energy involved as storage party)",
  "moduleBrand": null,
  "moduleNote": "With 600 MW co-located battery",
  "builder": null,
  "start": "2029 (consent 21 Aug 2026; construction expected from 2027; approximate)",
  "horizonYear": 2029,
  "coords": [
   52.98,
   -0.22
  ],
  "desc": "Lincolnshire; the county council is taking advice on a judicial review. Coordinates approximate."
 },
 {
  "id": "uk-solar-oaklands-farm",
  "country": "UK",
  "name": "Oaklands Farm Solar Park (UK)",
  "type": "solar",
  "power": "152 MW",
  "powerMw": 152,
  "investor": "BayWa r.e.",
  "moduleBrand": null,
  "moduleNote": "With 37.5 MW battery",
  "builder": null,
  "start": "2027 (consent 19 Jun 2025; main construction from Q1 2027, target operation end 2027)",
  "horizonYear": 2027,
  "coords": [
   52.76,
   -1.64
  ],
  "desc": "Near Rosliston and Walton-on-Trent, South Derbyshire; the first pass wrongly described it as an Essex 600 MW project. Coordinates approximate."
 },
 {
  "id": "uk-solar-byers-gill",
  "country": "UK",
  "name": "Byers Gill Solar (UK)",
  "type": "solar",
  "power": "180 MW",
  "powerMw": 180,
  "investor": "RWE",
  "moduleBrand": null,
  "moduleNote": "No construction information found",
  "builder": null,
  "start": "2028 (consent July 2025; correction order Oct 2025; approximate)",
  "horizonYear": 2028,
  "coords": [
   54.55,
   -1.55
  ],
  "desc": "Between Stockton-on-Tees and Darlington, north-east England. Coordinates approximate."
 },
 {
  "id": "uk-solar-one-earth",
  "country": "UK",
  "name": "One Earth Solar (UK)",
  "type": "solar",
  "power": "740 MW",
  "powerMw": 740,
  "investor": "One Earth Solar Farm Ltd (parent not verified)",
  "moduleBrand": null,
  "moduleNote": "",
  "builder": null,
  "start": "2030 (consent 8 Jul 2026; approximate)",
  "horizonYear": 2030,
  "coords": [
   53.37,
   -0.85
  ],
  "desc": "Straddles the Nottinghamshire and Lincolnshire border; location only roughly placed. Coordinates are an approximation."
 },
 {
  "id": "dk-solar-glejbjerg",
  "country": "DK",
  "name": "Glejbjerg Solar Park (DK)",
  "type": "solar",
  "power": "148 MW",
  "powerMw": 148,
  "investor": "European Energy (50% stake sold in 323 MW Danish portfolio)",
  "moduleBrand": null,
  "moduleNote": "Shares grid point with Holsted",
  "builder": "European Energy",
  "start": "2025 (switched on December 2025)",
  "horizonYear": 2025,
  "coords": [
   55.55,
   8.9
  ],
  "desc": "Vejen municipality, southern Denmark. Coordinates approximate."
 },
 {
  "id": "dk-solar-holsted",
  "country": "DK",
  "name": "Holsted Solar Park (DK)",
  "type": "solar",
  "power": "175 MW",
  "powerMw": 175,
  "investor": "European Energy (50% stake sold)",
  "moduleBrand": null,
  "moduleNote": "With Glejbjerg a 323 MW portfolio with US$195 m financing",
  "builder": "European Energy",
  "start": "2026 (status not confirmed)",
  "horizonYear": 2026,
  "coords": [
   55.5,
   8.9
  ],
  "desc": "Vejen municipality, southern Denmark. Coordinates approximate."
 },
 {
  "id": "dk-solar-lego-billund",
  "country": "DK",
  "name": "LEGO Billund Solar Park (DK)",
  "type": "solar",
  "power": "116 MW",
  "powerMw": 116,
  "investor": "The LEGO Group",
  "moduleBrand": null,
  "moduleNote": "Intended to match Billund electricity use",
  "builder": null,
  "start": "2027 (construction started June 2026)",
  "horizonYear": 2027,
  "coords": [
   55.73,
   9.12
  ],
  "desc": "Near Billund, Denmark. Coordinates approximate."
 },
 {
  "id": "fi-solar-kalanti",
  "country": "FI",
  "name": "Kalanti Solar Park (FI)",
  "type": "solar",
  "power": "206 MWp (204 MW)",
  "powerMw": 206,
  "investor": "Helen (bought from ib vogt Dec 2022)",
  "moduleBrand": null,
  "moduleNote": "About 360,000-380,000 bifacial modules on fixed tilt, ~200 ha",
  "builder": "ib vogt (EPC, O&M)",
  "start": "2026 (commissioning progressing Aug 2026; pv magazine: online in 2026)",
  "horizonYear": 2026,
  "coords": [
   60.83,
   21.55
  ],
  "desc": "Finland's largest solar park in Uusikaupunki. Module maker not found. Coordinates approximate."
 }
];
Object.entries({"coal": {"gen": 87.33, "avg": 106.4, "cap": 27.26}, "gas": {"gen": 24.8, "avg": 17.79, "cap": 4.93}, "otherFossil": {"gen": 6.68, "avg": 5.04, "cap": 0.27}, "nuclear": {"gen": 0, "avg": 0.0, "cap": 0}, "hydro": {"gen": 1.7, "avg": 2.11, "cap": 0.99}, "wind": {"gen": 23.96, "avg": 22.0, "cap": 10.6}, "solar": {"gen": 19.54, "avg": 12.11, "cap": 25.42}, "bio": {"gen": 8.46, "avg": 8.05, "cap": 1.02}, "otherRen": {"gen": 0.28, "avg": 0.06, "cap": 0.19}, "imports": {"gen": 0.95, "avg": 1.17, "cap": null}, "total": {"gen": 172.75, "avg": 173.55, "cap": 70.68}}).forEach(([k, v]) => Object.assign(COUNTRY_STATS.data.PL[k], v));
Object.entries({"coal": {"gen": 104.26, "avg": 135.99, "cap": 31.97}, "gas": {"gen": 83.5, "avg": 81.59, "cap": 32.44}, "otherFossil": {"gen": 18.7, "avg": 20.79, "cap": 4.13}, "nuclear": {"gen": 0, "avg": 22.21, "cap": 0}, "hydro": {"gen": 18.28, "avg": 20.13, "cap": 5.69}, "wind": {"gen": 132.27, "avg": 129.84, "cap": 77.81}, "solar": {"gen": 89.7, "avg": 67.47, "cap": 106.27}, "bio": {"gen": 50.09, "avg": 50.03, "cap": 8.98}, "otherRen": {"gen": 0.23, "avg": 0.22, "cap": 1.09}, "imports": {"gen": 19.49, "avg": 1.83, "cap": null}, "total": {"gen": 497.04, "avg": 528.26, "cap": 268.38}}).forEach(([k, v]) => Object.assign(COUNTRY_STATS.data.DE[k], v));
Object.entries({"coal": {"gen": 0.33, "avg": 3.75, "cap": 0}, "gas": {"gen": 91.98, "avg": 105.58, "cap": 38.39}, "otherFossil": {"gen": 12.78, "avg": 11.16, "cap": 2.21}, "nuclear": {"gen": 36.38, "avg": 42.21, "cap": 5.88}, "hydro": {"gen": 5.42, "avg": 5.56, "cap": 2.19}, "wind": {"gen": 86.44, "avg": 79.59, "cap": 33.4}, "solar": {"gen": 19.4, "avg": 14.71, "cap": 21.66}, "bio": {"gen": 40.93, "avg": 38.2, "cap": 7.01}, "otherRen": {"gen": 0, "avg": 0.0, "cap": 0}, "imports": {"gen": 17.93, "avg": 14.96, "cap": null}, "total": {"gen": 293.66, "avg": 300.75, "cap": 110.74}}).forEach(([k, v]) => Object.assign(COUNTRY_STATS.data.UK[k], v));
Object.entries({"coal": {"gen": 9.56, "avg": 11.03, "cap": 3.5}, "gas": {"gen": 47.09, "avg": 48.38, "cap": 14.93}, "otherFossil": {"gen": 5.25, "avg": 5.0, "cap": 1.07}, "nuclear": {"gen": 3.98, "avg": 3.91, "cap": 0.51}, "hydro": {"gen": 0.09, "avg": 0.08}, "wind": {"gen": 33.7, "avg": 27.28, "cap": 11.78}, "solar": {"gen": 28.51, "avg": 19.58, "cap": 25.88}, "bio": {"gen": 6.85, "avg": 8.38, "cap": 0.48}, "otherRen": {"gen": 0, "avg": 0.0, "cap": 0.4}, "imports": {"gen": -14.05, "avg": -5.59, "cap": null}, "total": {"gen": 135.05, "avg": 123.64, "cap": 58.55}}).forEach(([k, v]) => Object.assign(COUNTRY_STATS.data.NL[k], v));
Object.entries({"coal": {"gen": 0, "avg": 0.0, "cap": 0}, "gas": {"gen": 14.98, "avg": 18.38, "cap": 7.26}, "otherFossil": {"gen": 5.15, "avg": 4.05, "cap": 0.5}, "nuclear": {"gen": 24.15, "avg": 36.51, "cap": 2.08}, "hydro": {"gen": 0.25, "avg": 0.38, "cap": 0.11}, "wind": {"gen": 13.43, "avg": 13.45, "cap": 5.85}, "solar": {"gen": 10.43, "avg": 7.86, "cap": 10.4}, "bio": {"gen": 3.68, "avg": 4.14, "cap": 0.52}, "otherRen": {"gen": 0, "avg": 0.0, "cap": 0.21}, "imports": {"gen": 13.4, "avg": 1.99, "cap": null}, "total": {"gen": 72.08, "avg": 84.78, "cap": 26.93}}).forEach(([k, v]) => Object.assign(COUNTRY_STATS.data.BE[k], v));
Object.entries({"coal": {"gen": 0.82, "avg": 2.78, "cap": 0.41}, "gas": {"gen": 0.81, "avg": 1.06, "cap": 1.08}, "otherFossil": {"gen": 1.11, "avg": 1.1, "cap": 0.65}, "nuclear": {"gen": 0, "avg": 0.0, "cap": 0}, "hydro": {"gen": 0.01, "avg": 0.02, "cap": 0.01}, "wind": {"gen": 19.05, "avg": 18.8, "cap": 7.55}, "solar": {"gen": 4.5, "avg": 3.13, "cap": 5.05}, "bio": {"gen": 6.88, "avg": 7.18, "cap": 1.79}, "otherRen": {"gen": 0, "avg": 0.0, "cap": 0.17}, "imports": {"gen": 7.41, "avg": 4.1, "cap": null}, "total": {"gen": 33.18, "avg": 34.06, "cap": 16.71}}).forEach(([k, v]) => Object.assign(COUNTRY_STATS.data.DK[k], v));
Object.entries({"coal": {"gen": 0, "avg": 0.02, "cap": 0}, "gas": {"gen": 0.93, "avg": 1.08, "cap": 0.34}, "otherFossil": {"gen": 0.69, "avg": 0.74, "cap": 0.14}, "nuclear": {"gen": 0, "avg": 0.0, "cap": 0}, "hydro": {"gen": 144.78, "avg": 138.65, "cap": 34.65}, "wind": {"gen": 13.55, "avg": 13.73, "cap": 5.16}, "solar": {"gen": 0.73, "avg": 0.41, "cap": 0.9}, "bio": {"gen": 0.24, "avg": 0.24, "cap": 0.05}, "otherRen": {"gen": 0.13, "avg": 0.03, "cap": 0.05}, "imports": {"gen": -22.8, "avg": -17.82, "cap": null}, "total": {"gen": 161.05, "avg": 154.9, "cap": 41.29}}).forEach(([k, v]) => Object.assign(COUNTRY_STATS.data.NO[k], v));
Object.entries({"coal": {"gen": 0, "avg": 0.0, "cap": 0}, "gas": {"gen": 0.12, "avg": 0.17, "cap": 0.25}, "otherFossil": {"gen": 2.02, "avg": 2.33, "cap": 4.78}, "nuclear": {"gen": 46.65, "avg": 50.14, "cap": 7.0}, "hydro": {"gen": 68.2, "avg": 68.55, "cap": 16.31}, "wind": {"gen": 38.89, "avg": 34.81, "cap": 17.38}, "solar": {"gen": 4.44, "avg": 3.04, "cap": 5.5}, "bio": {"gen": 9.97, "avg": 11.61, "cap": 3.19}, "otherRen": {"gen": 0, "avg": 0.0, "cap": 0.48}, "imports": {"gen": -33.7, "avg": -30.88, "cap": null}, "total": {"gen": 170.3, "avg": 170.66, "cap": 54.89}}).forEach(([k, v]) => Object.assign(COUNTRY_STATS.data.SE[k], v));
Object.entries({"coal": {"gen": 0.3, "avg": 1.76, "cap": 0.9}, "gas": {"gen": 0.94, "avg": 1.44, "cap": 1.43}, "otherFossil": {"gen": 1.9, "avg": 2.88, "cap": 1.47}, "nuclear": {"gen": 32.8, "avg": 29.73, "cap": 4.37}, "hydro": {"gen": 12.46, "avg": 14.25, "cap": 3.22}, "wind": {"gen": 22.63, "avg": 15.72, "cap": 9.38}, "solar": {"gen": 0.98, "avg": 0.67, "cap": 1.57}, "bio": {"gen": 10.35, "avg": 11.68, "cap": 3.66}, "otherRen": {"gen": 0.12, "avg": 0.02, "cap": 0.11}, "imports": {"gen": 5.56, "avg": 8.15, "cap": null}, "total": {"gen": 82.48, "avg": 78.15, "cap": 26.11}}).forEach(([k, v]) => Object.assign(COUNTRY_STATS.data.FI[k], v));
Object.entries({"coal": {"gen": 0, "avg": 0.0, "cap": 0}, "gas": {"gen": 3.19, "avg": 2.59, "cap": 2.96}, "otherFossil": {"gen": 2.9, "avg": 4.08, "cap": 0.75}, "nuclear": {"gen": 0, "avg": 0.0, "cap": 0}, "hydro": {"gen": 3.33, "avg": 3.52, "cap": 1.72}, "wind": {"gen": 5.34, "avg": 3.64, "cap": 3.35}, "solar": {"gen": 3.63, "avg": 1.97, "cap": 5.2}, "bio": {"gen": 2.82, "avg": 2.99, "cap": 1.27}, "otherRen": {"gen": 0, "avg": 0.0, "cap": 0.03}, "imports": {"gen": 7.71, "avg": 10.69, "cap": null}, "total": {"gen": 21.21, "avg": 18.79, "cap": 15.28}}).forEach(([k, v]) => Object.assign(COUNTRY_STATS.data.BALT[k], v));
COUNTRY_STATS.data.FR = {"coal": {"gen": 1.75, "avg": 2.8, "cap": 1.91}, "gas": {"gen": 17.23, "avg": 28.88, "cap": 17.52}, "otherFossil": {"gen": 10.36, "avg": 9.98, "cap": 3.16}, "nuclear": {"gen": 392.05, "avg": 356.96, "cap": 61.4}, "hydro": {"gen": 59.42, "avg": 58.29, "cap": 24.31}, "wind": {"gen": 50.73, "avg": 44.9, "cap": 25.65}, "solar": {"gen": 32.01, "avg": 22.86, "cap": 31.23}, "bio": {"gen": 10.26, "avg": 10.03, "cap": 1.67}, "otherRen": {"gen": 0.57, "avg": 0.58, "cap": 0.75}, "imports": {"gen": -93.8, "avg": -52.84, "cap": null}, "total": {"gen": 574.37, "avg": 535.26, "cap": 167.6}};
COUNTRY_STATS.data.ES = {"coal": {"gen": 1.14, "avg": 4.01, "cap": 0.61}, "gas": {"gen": 62.05, "avg": 67.27, "cap": 27.89}, "otherFossil": {"gen": 10.01, "avg": 10.93, "cap": 3.5}, "nuclear": {"gen": 54.11, "avg": 56.13, "cap": 7.12}, "hydro": {"gen": 32.77, "avg": 27.88, "cap": 16.79}, "wind": {"gen": 58.78, "avg": 62.02, "cap": 33.3}, "solar": {"gen": 63.03, "avg": 46.55, "cap": 47.21}, "bio": {"gen": 6.41, "avg": 6.44, "cap": 1.16}, "otherRen": {"gen": 0.01, "avg": 0.01, "cap": 0.15}, "imports": {"gen": -12.79, "avg": -11.19, "cap": null}, "total": {"gen": 288.31, "avg": 281.25, "cap": 137.73}};
COUNTRY_STATS.data.IT = {"coal": {"gen": 3.58, "avg": 11.47, "cap": 5.19}, "gas": {"gen": 125.65, "avg": 129.75, "cap": 58.56}, "otherFossil": {"gen": 6.86, "avg": 11.44, "cap": 3.49}, "nuclear": {"gen": 0, "avg": 0.0, "cap": 0}, "hydro": {"gen": 41.75, "avg": 41.84, "cap": 19.35}, "wind": {"gen": 21.47, "avg": 21.74, "cap": 13.57}, "solar": {"gen": 44.64, "avg": 32.9, "cap": 41.19}, "bio": {"gen": 15.59, "avg": 17.1, "cap": 2.96}, "otherRen": {"gen": 5.67, "avg": 5.76, "cap": 0.44}, "imports": {"gen": 46.89, "avg": 46.98, "cap": null}, "total": {"gen": 265.2, "avg": 271.99, "cap": 144.75}};
COUNTRY_STATS.data.PT = {"coal": {"gen": 0, "avg": 0.16, "cap": 0}, "gas": {"gen": 8.43, "avg": 11.49, "cap": 4.19}, "otherFossil": {"gen": 1.34, "avg": 1.34, "cap": 0.47}, "nuclear": {"gen": 0, "avg": 0.0, "cap": 0}, "hydro": {"gen": 15.21, "avg": 12.12, "cap": 8.37}, "wind": {"gen": 13.7, "avg": 13.54, "cap": 5.61}, "solar": {"gen": 8.85, "avg": 5.37, "cap": 6.95}, "bio": {"gen": 3.38, "avg": 3.81, "cap": 0.66}, "otherRen": {"gen": 0.2, "avg": 0.2, "cap": 0.04}, "imports": {"gen": 9.29, "avg": 8.8, "cap": null}, "total": {"gen": 51.12, "avg": 48.02, "cap": 26.29}};
COUNTRY_STATS.data.AT = {"coal": {"gen": 0, "avg": 0.0, "cap": 0}, "gas": {"gen": 8.71, "avg": 9.04, "cap": 4.99}, "otherFossil": {"gen": 3.27, "avg": 3.27, "cap": 0.54}, "nuclear": {"gen": 0, "avg": 0.0, "cap": 0}, "hydro": {"gen": 38.01, "avg": 39.55, "cap": 15.75}, "wind": {"gen": 8.32, "avg": 7.9, "cap": 4.29}, "solar": {"gen": 10.3, "avg": 6.38, "cap": 10.3}, "bio": {"gen": 4.63, "avg": 4.62, "cap": 0.96}, "otherRen": {"gen": 0, "avg": 0.0, "cap": 0.22}, "imports": {"gen": 4.11, "avg": 2.7, "cap": null}, "total": {"gen": 73.24, "avg": 70.77, "cap": 37.05}};
COUNTRY_STATS.data.HU = {"coal": {"gen": 1.33, "avg": 2.45, "cap": 1.01}, "gas": {"gen": 8.15, "avg": 8.22, "cap": 4.18}, "otherFossil": {"gen": 0.4, "avg": 0.46, "cap": 0.45}, "nuclear": {"gen": 16.09, "avg": 15.97, "cap": 2.03}, "hydro": {"gen": 0.25, "avg": 0.22, "cap": 0.06}, "wind": {"gen": 0.59, "avg": 0.64, "cap": 0.32}, "solar": {"gen": 10.88, "avg": 7.11, "cap": 8.18}, "bio": {"gen": 2.4, "avg": 2.03, "cap": 0.62}, "otherRen": {"gen": 0.02, "avg": 0.01, "cap": 0.02}, "imports": {"gen": 9.0, "avg": 11.15, "cap": null}, "total": {"gen": 40.12, "avg": 37.1, "cap": 16.87}};
COUNTRY_STATS.data.RO = {"coal": {"gen": 7.55, "avg": 8.93, "cap": 2.52}, "gas": {"gen": 8.45, "avg": 9.2, "cap": 3.55}, "otherFossil": {"gen": 0.18, "avg": 0.24, "cap": 1.23}, "nuclear": {"gen": 10.21, "avg": 10.93, "cap": 1.3}, "hydro": {"gen": 12.09, "avg": 15.16, "cap": 6.62}, "wind": {"gen": 5.97, "avg": 6.71, "cap": 3.28}, "solar": {"gen": 4.96, "avg": 2.86, "cap": 6.24}, "bio": {"gen": 0.48, "avg": 0.54, "cap": 0.16}, "otherRen": {"gen": 0, "avg": 0.0, "cap": 0}, "imports": {"gen": 3.74, "avg": 1.42, "cap": null}, "total": {"gen": 49.89, "avg": 54.57, "cap": 24.9}};
COUNTRY_STATS.data.CZ = {"coal": {"gen": 26.56, "avg": 30.82, "cap": 6.86}, "gas": {"gen": 4.08, "avg": 4.64, "cap": 1.82}, "otherFossil": {"gen": 0.15, "avg": 0.56, "cap": 0.08}, "nuclear": {"gen": 31.95, "avg": 30.76, "cap": 4.35}, "hydro": {"gen": 1.72, "avg": 2.25, "cap": 1.12}, "wind": {"gen": 0.6, "avg": 0.65, "cap": 0.37}, "solar": {"gen": 4.39, "avg": 3.15, "cap": 4.54}, "bio": {"gen": 6.07, "avg": 5.49, "cap": 0.83}, "otherRen": {"gen": 0, "avg": 0.0, "cap": 0.03}, "imports": {"gen": -7.43, "avg": -9.58, "cap": null}, "total": {"gen": 75.53, "avg": 78.31, "cap": 20.0}};
COUNTRY_STATS.data.BG = {"coal": {"gen": 8.58, "avg": 13.59, "cap": 4.66}, "gas": {"gen": 1.86, "avg": 2.19, "cap": 1.18}, "otherFossil": {"gen": 0.26, "avg": 0.27, "cap": 0.2}, "nuclear": {"gen": 14.86, "avg": 15.95, "cap": 2.01}, "hydro": {"gen": 2.54, "avg": 3.41, "cap": 2.55}, "wind": {"gen": 1.34, "avg": 1.46, "cap": 0.71}, "solar": {"gen": 6.93, "avg": 3.9, "cap": 5.91}, "bio": {"gen": 1.69, "avg": 2.02, "cap": 0.09}, "otherRen": {"gen": 0, "avg": 0.0, "cap": 0}, "imports": {"gen": -1.32, "avg": -5.32, "cap": null}, "total": {"gen": 38.07, "avg": 42.79, "cap": 17.11}};
COUNTRY_STATS.data.GR = {"coal": {"gen": 2.75, "avg": 4.34, "cap": 1.65}, "gas": {"gen": 23.32, "avg": 20.49, "cap": 6.97}, "otherFossil": {"gen": 4.18, "avg": 4.19, "cap": 1.44}, "nuclear": {"gen": 0, "avg": 0.0, "cap": 0}, "hydro": {"gen": 3.43, "avg": 4.12, "cap": 3.49}, "wind": {"gen": 12.1, "avg": 11.41, "cap": 5.71}, "solar": {"gen": 11.38, "avg": 8.78, "cap": 11.08}, "bio": {"gen": 0.73, "avg": 0.63, "cap": 0.18}, "otherRen": {"gen": 0, "avg": 0.0, "cap": 0}, "imports": {"gen": -3.01, "avg": 1.74, "cap": null}, "total": {"gen": 57.88, "avg": 53.96, "cap": 30.52}};
COUNTRY_STATS.data.SK = {"coal": {"gen": 0.32, "avg": 1.08, "cap": 0.27}, "gas": {"gen": 3.29, "avg": 2.98, "cap": 1.99}, "otherFossil": {"gen": 0.73, "avg": 0.94, "cap": 0.6}, "nuclear": {"gen": 19.32, "avg": 17.51, "cap": 2.47}, "hydro": {"gen": 3.15, "avg": 4.12, "cap": 1.61}, "wind": {"gen": 0, "avg": 0.0, "cap": 0}, "solar": {"gen": 0.72, "avg": 0.67, "cap": 1.03}, "bio": {"gen": 1.56, "avg": 1.58, "cap": 0.34}, "otherRen": {"gen": 0, "avg": 0.0, "cap": 0.01}, "imports": {"gen": -2.35, "avg": -1.31, "cap": null}, "total": {"gen": 29.08, "avg": 28.88, "cap": 7.72}};
COUNTRY_STATS.data.HR = {"coal": {"gen": 0.73, "avg": 1.18, "cap": 0.34}, "gas": {"gen": 2.75, "avg": 3.29, "cap": 0.35}, "otherFossil": {"gen": 0.01, "avg": 0.03, "cap": 1.26}, "nuclear": {"gen": 0, "avg": 0.0, "cap": 0}, "hydro": {"gen": 5.79, "avg": 6.65, "cap": 2.19}, "wind": {"gen": 3.12, "avg": 2.52, "cap": 1.38}, "solar": {"gen": 1.31, "avg": 0.57, "cap": 1.32}, "bio": {"gen": 1.0, "avg": 1.06, "cap": 0.16}, "otherRen": {"gen": 0.01, "avg": 0.04, "cap": 0}, "imports": {"gen": 5.32, "avg": 3.98, "cap": null}, "total": {"gen": 14.72, "avg": 15.33, "cap": 7.0}};
COUNTRY_STATS.data.CH = {"coal": {"gen": 0, "avg": 0.0, "cap": 0}, "gas": {"gen": 0.27, "avg": 0.33, "cap": 0.22}, "otherFossil": {"gen": 1.23, "avg": 1.21, "cap": 0.27}, "nuclear": {"gen": 19.43, "avg": 22.27, "cap": 2.97}, "hydro": {"gen": 33.98, "avg": 36.64, "cap": 16.05}, "wind": {"gen": 0.15, "avg": 0.16, "cap": 0.11}, "solar": {"gen": 7.88, "avg": 4.97, "cap": 9.11}, "bio": {"gen": 1.04, "avg": 1.01, "cap": 0.08}, "otherRen": {"gen": 1.04, "avg": 1.06, "cap": 0.2}, "imports": {"gen": 0.15, "avg": -3.02, "cap": null}, "total": {"gen": 65.02, "avg": 67.66, "cap": 29.01}};
COUNTRY_STATS.data.IE = {"coal": {"gen": 0.38, "avg": 1.46, "cap": 0}, "gas": {"gen": 14.99, "avg": 15.43, "cap": 4.88}, "otherFossil": {"gen": 0.9, "avg": 1.25, "cap": 1.59}, "nuclear": {"gen": 0, "avg": 0.0, "cap": 0}, "hydro": {"gen": 0.65, "avg": 0.76, "cap": 0.24}, "wind": {"gen": 11.77, "avg": 11.31, "cap": 5.13}, "solar": {"gen": 1.46, "avg": 0.69, "cap": 2.49}, "bio": {"gen": 1.03, "avg": 0.97, "cap": 0.16}, "otherRen": {"gen": 0, "avg": 0.0, "cap": 0.04}, "imports": {"gen": 6.13, "avg": 3.26, "cap": null}, "total": {"gen": 31.18, "avg": 31.86, "cap": 14.53}};
COUNTRY_STATS.data.LU = {"coal": {"gen": 0, "avg": 0.0, "cap": 0}, "gas": {"gen": 0.07, "avg": 0.1, "cap": 0}, "otherFossil": {"gen": 0.07, "avg": 0.07, "cap": 0.01}, "nuclear": {"gen": 0, "avg": 0.0, "cap": 0}, "hydro": {"gen": 0.08, "avg": 0.09, "cap": 0.03}, "wind": {"gen": 0.48, "avg": 0.42, "cap": 0.23}, "solar": {"gen": 0.66, "avg": 0.38, "cap": 0.77}, "bio": {"gen": 0.41, "avg": 0.4, "cap": 0.08}, "otherRen": {"gen": 0, "avg": 0.0, "cap": 0.01}, "imports": {"gen": 4.93, "avg": 5.32, "cap": null}, "total": {"gen": 1.76, "avg": 1.45, "cap": 1.13}};
COUNTRY_STATS.data.SI = {"coal": {"gen": 2.18, "avg": 3.16, "cap": 1.07}, "gas": {"gen": 0.95, "avg": 0.59, "cap": 0.54}, "otherFossil": {"gen": 0.0, "avg": 0.03, "cap": 0}, "nuclear": {"gen": 5.84, "avg": 5.72, "cap": 0.7}, "hydro": {"gen": 4.08, "avg": 4.46, "cap": 1.14}, "wind": {"gen": 0.01, "avg": 0.01, "cap": 0}, "solar": {"gen": 1.5, "avg": 0.97, "cap": 1.57}, "bio": {"gen": 0.28, "avg": 0.27, "cap": 0.07}, "otherRen": {"gen": 0, "avg": 0.0, "cap": 0}, "imports": {"gen": -0.49, "avg": -0.65, "cap": null}, "total": {"gen": 14.85, "avg": 15.21, "cap": 5.09}};
COUNTRY_STATS.data.RS = {"coal": {"gen": 23.67, "avg": 23.55, "cap": 4.82}, "gas": {"gen": 2.21, "avg": 1.68, "cap": 0.59}, "otherFossil": {"gen": 0.11, "avg": 0.09, "cap": 0}, "nuclear": {"gen": 0, "avg": 0.0, "cap": 0}, "hydro": {"gen": 8.03, "avg": 10.06, "cap": 2.51}, "wind": {"gen": 1.48, "avg": 1.16, "cap": 0.8}, "solar": {"gen": 0.48, "avg": 0.23, "cap": 0.43}, "bio": {"gen": 0.39, "avg": 0.3, "cap": 0.05}, "otherRen": {"gen": 0, "avg": 0.0, "cap": 0.02}, "imports": {"gen": 2.03, "avg": 0.75, "cap": null}, "total": {"gen": 36.36, "avg": 37.07, "cap": 9.22}};
COUNTRY_STATS.data.BA = {"coal": {"gen": 8.11, "avg": 9.84, "cap": 2.09}, "gas": {"gen": 0, "avg": 0.0, "cap": 0}, "otherFossil": {"gen": 0.15, "avg": 0.09, "cap": 0}, "nuclear": {"gen": 0, "avg": 0.0, "cap": 0}, "hydro": {"gen": 5.29, "avg": 5.78, "cap": 1.88}, "wind": {"gen": 0.38, "avg": 0.38, "cap": 0.24}, "solar": {"gen": 0.68, "avg": 0.28, "cap": 0.67}, "bio": {"gen": 0.04, "avg": 0.04, "cap": 0.01}, "otherRen": {"gen": 0, "avg": 0.0, "cap": 0}, "imports": {"gen": -2.28, "avg": -3.35, "cap": null}, "total": {"gen": 14.66, "avg": 16.41, "cap": 4.89}};
COUNTRY_STATS.data.ME = {"coal": {"gen": 0.62, "avg": 1.34, "cap": 0.22}, "gas": {"gen": 0, "avg": 0.0, "cap": 0}, "otherFossil": {"gen": 0, "avg": 0.0, "cap": 0}, "nuclear": {"gen": 0, "avg": 0.0, "cap": 0}, "hydro": {"gen": 1.44, "avg": 1.78, "cap": 0.7}, "wind": {"gen": 0.3, "avg": 0.31, "cap": 0.12}, "solar": {"gen": 0.08, "avg": 0.03, "cap": 0.1}, "bio": {"gen": 0, "avg": 0.0, "cap": 0}, "otherRen": {"gen": 0, "avg": 0.0, "cap": 0}, "imports": {"gen": 1.03, "avg": -0.06, "cap": null}, "total": {"gen": 2.43, "avg": 3.45, "cap": 1.14}};
COUNTRY_STATS.data.MK = {"coal": {"gen": 2.18, "avg": 2.45, "cap": 0.82}, "gas": {"gen": 1.15, "avg": 1.27, "cap": 0.22}, "otherFossil": {"gen": 0.17, "avg": 0.32, "cap": 0.2}, "nuclear": {"gen": 0, "avg": 0.0, "cap": 0}, "hydro": {"gen": 1.27, "avg": 1.41, "cap": 0.72}, "wind": {"gen": 0.28, "avg": 0.16, "cap": 0.1}, "solar": {"gen": 1.31, "avg": 0.6, "cap": 1.06}, "bio": {"gen": 0.05, "avg": 0.06, "cap": 0.01}, "otherRen": {"gen": 0, "avg": 0.0, "cap": 0}, "imports": {"gen": 0.92, "avg": 1.13, "cap": null}, "total": {"gen": 6.41, "avg": 6.27, "cap": 3.13}};
COUNTRY_STATS.data.AL = {"coal": {"gen": 0, "avg": 0.0, "cap": 0}, "gas": {"gen": 0, "avg": 0.0, "cap": 0}, "otherFossil": {"gen": 0, "avg": 0.0, "cap": 0}, "nuclear": {"gen": 0, "avg": 0.0, "cap": 0}, "hydro": {"gen": 8.1, "avg": 8.1, "cap": 2.6}, "wind": {"gen": 0, "avg": 0.0, "cap": 0}, "solar": {"gen": 0.96, "avg": 0.4, "cap": 0.7}, "bio": {"gen": 0, "avg": 0.0, "cap": 0}, "otherRen": {"gen": 0, "avg": 0.0, "cap": 0}, "imports": {"gen": 0.88, "avg": 0.13, "cap": null}, "total": {"gen": 9.06, "avg": 8.5, "cap": 3.3}};
COUNTRY_STATS.data.XK = {"coal": {"gen": 5.24, "avg": 5.96, "cap": 1.33}, "gas": {"gen": 0, "avg": 0.0, "cap": 0}, "otherFossil": {"gen": 0.01, "avg": 0.01, "cap": 0}, "nuclear": {"gen": 0, "avg": 0.0, "cap": 0}, "hydro": {"gen": 0.23, "avg": 0.29, "cap": 0.13}, "wind": {"gen": 0.37, "avg": 0.28, "cap": 0.14}, "solar": {"gen": 0.02, "avg": 0.02, "cap": 0.05}, "bio": {"gen": 0, "avg": 0.0, "cap": 0}, "otherRen": {"gen": 0, "avg": 0.0, "cap": 0}, "imports": {"gen": 1.59, "avg": 0.88, "cap": null}, "total": {"gen": 5.88, "avg": 6.56, "cap": 1.33}};
COUNTRY_STATS.data.MD = {"coal": {"gen": 0, "avg": 0.0, "cap": 1.4}, "gas": {"gen": 1.87, "avg": 4.66, "cap": 1.38}, "otherFossil": {"gen": 0.22, "avg": 0.19, "cap": 0}, "nuclear": {"gen": 0, "avg": 0.0, "cap": 0}, "hydro": {"gen": 0.34, "avg": 0.32, "cap": 0.06}, "wind": {"gen": 0.24, "avg": 0.17, "cap": 0.25}, "solar": {"gen": 0.65, "avg": 0.25, "cap": 0.71}, "bio": {"gen": 0.02, "avg": 0.02, "cap": 0.01}, "otherRen": {"gen": 0, "avg": 0.0, "cap": 0}, "imports": {"gen": 2.61, "avg": 0.74, "cap": null}, "total": {"gen": 3.33, "avg": 5.62, "cap": 3.81}};
COUNTRY_STATS.data.IS = {"coal": {"gen": 0, "avg": 0.0, "cap": 0}, "gas": {"gen": 0, "avg": 0.0, "cap": 0}, "otherFossil": {"gen": 0, "avg": 0.0, "cap": 0}, "nuclear": {"gen": 0, "avg": 0.0, "cap": 0}, "hydro": {"gen": 13.01, "avg": 13.62, "cap": 2.11}, "wind": {"gen": 0.01, "avg": 0.01, "cap": 0.004}, "solar": {"gen": 0.01, "avg": 0.0, "cap": 0}, "bio": {"gen": 0, "avg": 0.0, "cap": 0}, "otherRen": {"gen": 5.24, "avg": 5.65, "cap": 0.808}, "imports": {"gen": 0, "avg": 0.0, "cap": null}, "total": {"gen": 18.27, "avg": 19.28, "cap": 2.92}};
COUNTRY_STATS.data.CY = {"coal": {"gen": 0, "avg": 0.0, "cap": 0}, "gas": {"gen": 0, "avg": 0.0, "cap": 0}, "otherFossil": {"gen": 4.33, "avg": 4.34, "cap": 1.85}, "nuclear": {"gen": 0, "avg": 0.0, "cap": 0}, "hydro": {"gen": 0, "avg": 0.0, "cap": 0}, "wind": {"gen": 0.21, "avg": 0.22, "cap": 0.17}, "solar": {"gen": 1.19, "avg": 0.84, "cap": 0.86}, "bio": {"gen": 0.05, "avg": 0.06, "cap": 0.01}, "otherRen": {"gen": 0, "avg": 0.0, "cap": 0}, "imports": {"gen": 0, "avg": 0.0, "cap": null}, "total": {"gen": 5.77, "avg": 5.45, "cap": 2.89}};
COUNTRY_STATS.data.MT = {"coal": {"gen": 0, "avg": 0.0, "cap": 0}, "gas": {"gen": 1.84, "avg": 1.91, "cap": 0.36}, "otherFossil": {"gen": 0.02, "avg": 0.03, "cap": 0.19}, "nuclear": {"gen": 0, "avg": 0.0, "cap": 0}, "hydro": {"gen": 0, "avg": 0.0, "cap": 0}, "wind": {"gen": 0, "avg": 0.0, "cap": 0}, "solar": {"gen": 0.35, "avg": 0.31, "cap": 0.25}, "bio": {"gen": 0.01, "avg": 0.01, "cap": 0}, "otherRen": {"gen": 0, "avg": 0.0, "cap": 0}, "imports": {"gen": 1.03, "avg": 0.75, "cap": null}, "total": {"gen": 2.23, "avg": 2.26, "cap": 0.8}};
COUNTRY_STATS.data.TR = {"coal": {"gen": 121.4, "avg": 115.7, "cap": 21.02}, "gas": {"gen": 78.36, "avg": 77.46, "cap": 26.94}, "otherFossil": {"gen": 1.03, "avg": 0.81, "cap": 0.57}, "nuclear": {"gen": 0, "avg": 0.0, "cap": 0}, "hydro": {"gen": 57.27, "avg": 63.55, "cap": 32.29}, "wind": {"gen": 39.42, "avg": 35.11, "cap": 14.78}, "solar": {"gen": 37.25, "avg": 21.95, "cap": 25.47}, "bio": {"gen": 8.48, "avg": 7.83, "cap": 1.99}, "otherRen": {"gen": 10.65, "avg": 10.26, "cap": 0.01}, "imports": {"gen": -2.06, "avg": 0.37, "cap": null}, "total": {"gen": 353.86, "avg": 332.66, "cap": 123.07}};
Object.values(COUNTRY_STATS.data).forEach(d => {
  if (d.nuclear && d.nuclear.cap == null && !d.nuclear.gen) d.nuclear.cap = 0;
  if (d.total && d.total.cap == null) d.total.cap = +Object.entries(d).filter(([k]) => k !== 'total' && k !== 'imports').reduce((a, [, v]) => a + (v.cap || 0), 0).toFixed(2);
});
const COUNTRY_PARAMS = {
 "ES": {
  "bessBaseGW2026": 0.6,
  "bessNote": "Operating large BESS only about 0.2 GW in mid-2026 per El Independiente (221 MW, Iberdrola about 200 MW incl. hybrids); plus about 3.3 GW pumped storage excluded; pipeline thousands of MW for 2027-28 with ERDF/PERTE grants and a capacity market approved June 2026.",
  "pvAddGW": [
   5,
   4
  ],
  "onshoreAddGW": [
   1.5,
   1.5
  ],
  "cfOffshore": 0.4,
  "cfOnshore": 0.3,
  "coalClosuresGW": {
   "2026": 1.8
  },
  "nuclearClosuresGW": {
   "2030": 4.1,
   "2032": 1,
   "2035": 2.1
  },
  "notes": "Almaraz was extended to June 2030 (Aug 2026) although the formal 2035 nuclear phase-out stands; further extensions of the 2030-2035 closures are plausible. Mainland coal is essentially gone; Spain's first offshore wind auction is still pending."
 },
 "IT": {
  "bessBaseGW2026": 3.5,
  "bessNote": "Terna 7.4 GW / 17.9 GWh total storage end 2025 incl. pumped hydro; MACSE awarded 10 GWh (Sept 2025, delivery 2028) and 16 GWh (24 Nov 2026, delivery 2029, avg EUR 11,382/MWh-year), plus capacity-market batteries (e.g. Rondissone 250 MW).",
  "pvAddGW": [
   6,
   5
  ],
  "onshoreAddGW": [
   1.2,
   1.5
  ],
  "cfOffshore": 0.33,
  "cfOnshore": 0.27,
  "coalClosuresGW": {
   "2029": 1.2,
   "2038": 4.7
  },
  "nuclearClosuresGW": {},
  "notes": "Coal exit was postponed to 2038 by Decree 21/2026; Brindisi and Civitavecchia lost coal permits on 1 Jan 2026 but are kept as reserve, with Sardinia targeted around end-2028/2029 depending on Tyrrhenian Link and LNG. No nuclear before the mid-2030s at best (enabling law only)."
 },
 "FR": {
  "bessBaseGW2026": 1.0,
  "bessNote": "Rough estimate of French grid-scale plus home batteries around end 2026 (Cernay 0.24 GW, Cheviré 0.1 GW and others); not from a single source",
  "pvAddGW": [
   5.0,
   6.0
  ],
  "onshoreAddGW": [
   1.5,
   2.0
  ],
  "cfOffshore": 0.42,
  "cfOnshore": 0.27,
  "coalClosuresGW": {
   "2027": 1.2,
   "2028": 0.6
  },
  "nuclearClosuresGW": {},
  "notes": "PPE3 keeps the nuclear fleet, with life extensions to 50-60 years and six EPR2 reactors approved (FID Dec 2026, first unit 2038). Offshore tenders slip often."
 },
 "PT": {
  "bessBaseGW2026": 0.3,
  "bessNote": "Operating fleet small (Prosolia Albispark 15 MW/60 MWh, Cavaleira 10 MW/40 MWh, Akuo SantasBAT 80 MW/220 MWh due Q2 2027, EDP Cerca 30 MW/120 MWh); about 500 MW allocated in 2025 call.",
  "pvAddGW": [
   1.3,
   1.5
  ],
  "onshoreAddGW": [
   0.4,
   0.5
  ],
  "cfOffshore": 0.45,
  "cfOnshore": 0.3,
  "coalClosuresGW": {},
  "nuclearClosuresGW": {},
  "notes": "Coal ended in 2021; solar and storage growing, but the largest plant (Solara4, 220 MW) entered administration in 2026 and floating offshore auctions keep slipping. Imports from Spain rose in importance after the April 2025 blackout constraints."
 },
 "GR": {
  "bessBaseGW2026": 0.3,
  "bessNote": "Estimate: Larissa 330 MW, PPC 50+50+48 MW, HELLENiQ and other early plants; 4.7 GW merchant priority list pending.",
  "pvAddGW": [
   1.0,
   0.8
  ],
  "onshoreAddGW": [
   0.5,
   0.5
  ],
  "cfOffshore": 0.4,
  "cfOnshore": 0.32,
  "coalClosuresGW": {
   "2026": 1.5,
   "2027": 0.66
  },
  "nuclearClosuresGW": {},
  "notes": "Lignite exit: Agios Dimitrios closed May 2026, Ptolemaida 5 to gas 2027-29. 330 MW Larissa BESS is operating; 4.6 GW standalone programme pending. Wind capacity about 6.0 GW mid-2026 (HWEA)."
 },
 "AT": {
  "bessBaseGW2026": 1.2,
  "bessNote": "Estimate: home batteries ~1 GW plus ~0.3 GW utility (NGEN Pischelsdorf 85 MW, Nickelsdorf 210 MWh in build).",
  "pvAddGW": [
   1.7,
   1.5
  ],
  "onshoreAddGW": [
   0.4,
   0.5
  ],
  "cfOffshore": null,
  "cfOnshore": 0.3,
  "coalClosuresGW": {},
  "nuclearClosuresGW": {},
  "notes": "EAG targets +11 TWh PV and +10 TWh wind by 2030; PSH additions limited (Limberg III repairs, others in planning). Gas tender for long-term capacity planned."
 },
 "HR": {
  "bessBaseGW2026": 0.1,
  "bessNote": "HGK reported 11 MW in Mar 2026, then NGEN Sibenik 60 MW/120 MWh (Nov 2026) and ENNA sites; EUR 500M subsidies planned for 2027.",
  "pvAddGW": [
   0.4,
   0.4
  ],
  "onshoreAddGW": [
   0.2,
   0.2
  ],
  "cfOffshore": null,
  "cfOnshore": 0.31,
  "coalClosuresGW": {
   "2033": 0.2
  },
  "nuclearClosuresGW": {
   "2043": 0.35
  },
  "notes": "Krško share (about 0.35 GW) is contractual and is reported by some datasets as imports; Croatia is a net importer of 3-6 TWh depending on source."
 },
 "BG": {
  "bessBaseGW2026": 1.0,
  "bessNote": "Estimate from reported commissioned projects (Tenevo, Maritsa, Nova Zagora, Burgas, Sunterra, others); a LinkedIn/ENTSO-E citation gave 3.3 GW in May 2026.",
  "pvAddGW": [
   1.3,
   1.0
  ],
  "onshoreAddGW": [
   0.2,
   0.3
  ],
  "cfOffshore": null,
  "cfOnshore": 0.27,
  "coalClosuresGW": {
   "2026": 0.67,
   "2030": 0.45,
   "2038": 3.2
  },
  "nuclearClosuresGW": {},
  "notes": "Govt (May 2026) says Maritsa East 2 and mines run to 2038; AES Galabovo put in standby 2026; ContourGlobal ME3 half retired. BESS fleet is large (>1.6 GW incl. Maritsa 202, Tenevo 311, Sunterra 397, Nova Zagora 150, Burgas 150)."
 },
 "HU": {
  "bessBaseGW2026": 0.3,
  "bessNote": "Grid-scale pipeline >500 MW operating by end 2026 (analyst forecast, RRF-subsidised 440 MW/880 MWh programme); household batteries small.",
  "pvAddGW": [
   0.7,
   0.6
  ],
  "onshoreAddGW": [
   0.1,
   0.2
  ],
  "cfOffshore": null,
  "cfOnshore": 0.27,
  "coalClosuresGW": {
   "2029": 0.88
  },
  "nuclearClosuresGW": {},
  "notes": "Solar already ~27% of generation, so curtailment and grid connection limits (no new large-scale connection permits for ~3 years) slow PV growth; Paks I extended to 2052-57 and Paks II (2.4 GW) is under audit by the new government."
 },
 "RO": {
  "bessBaseGW2026": 1.0,
  "bessNote": "~2 GWh at Aug 2026 expected to double by end-2026 (Romania Insider); converted at ~4 h.",
  "pvAddGW": [
   3.0,
   2.0
  ],
  "onshoreAddGW": [
   0.7,
   0.8
  ],
  "cfOffshore": 0.4,
  "cfOnshore": 0.3,
  "coalClosuresGW": {
   "2026": 0.63,
   "2029": 3.07
  },
  "nuclearClosuresGW": {},
  "notes": "Coal closes behind new gas (Mintia 1.7 GW, Iernut, Isalnita, Turceni) and PV boom (1.5 GW in first 5 months of 2026); Cernavoda 3-4 are likely mid-2030s and Unit 1 refurbishment removes ~0.7 GW for 2-3 years; offshore wind not before 2032-34."
 },
 "CZ": {
  "bessBaseGW2026": 0.5,
  "bessNote": "Standalone BESS only ~0.1 GW at mid-2026 plus Stonava 100 MW (Dec 2026) and Tusimice 200 MW, homes extra; estimate.",
  "pvAddGW": [
   0.9,
   0.9
  ],
  "onshoreAddGW": [
   0.05,
   0.15
  ],
  "cfOffshore": null,
  "cfOnshore": 0.25,
  "coalClosuresGW": {
   "2027": 1.85,
   "2028": 0.34,
   "2030": 1.85,
   "2033": 0.66
  },
  "nuclearClosuresGW": {},
  "notes": "Sev.en plants (Pocerady, Chvaletice) due to stop by Mar 2027 at the earliest and CEZ coal by ~2030; Dukovany II (2036+) is late, so Czechia turns from a large exporter toward import balance in the early 2030s unless gas capacity mechanism auctions deliver."
 },
 "SK": {
  "bessBaseGW2026": 0.15,
  "bessNote": "Novaky 36 MW plus small industrial systems; Cierny Vah 120 MW tender is future.",
  "pvAddGW": [
   0.3,
   0.4
  ],
  "onshoreAddGW": [
   0.0,
   0.05
  ],
  "cfOffshore": null,
  "cfOnshore": 0.25,
  "coalClosuresGW": {},
  "nuclearClosuresGW": {},
  "notes": "Coal power ended with Vojany in Mar 2024; Mochovce 4 (+471 MW) enters service 2026-27, making Slovakia less import-dependent; new Bohunice AP1000 is a late 2030s item."
 },
 "RS": {
  "bessBaseGW2026": null,
  "bessNote": "No reliable fleet figure. Grid requests are large (EMS list of 27 batteries, about 6.2 GWh; 7 contracts, 4.54 GWh, April 2026).",
  "pvAddGW": [
   0.35,
   0.4
  ],
  "onshoreAddGW": [
   0.15,
   0.2
  ],
  "cfOffshore": null,
  "cfOnshore": 0.29,
  "coalClosuresGW": {
   "2027": 0.27,
   "2030": 0.31
  },
  "nuclearClosuresGW": {},
  "notes": "Coal exit is slow (nothing firm before 2040s for the large units); closure years here are model assumptions for Kolubara A and Kostolac A."
 },
 "BA": {
  "bessBaseGW2026": null,
  "bessNote": "No material grid-scale fleet found.",
  "pvAddGW": [
   0.2,
   0.25
  ],
  "onshoreAddGW": [
   0.1,
   0.15
  ],
  "cfOffshore": null,
  "cfOnshore": 0.28,
  "coalClosuresGW": {
   "2030": 0.3,
   "2035": 0.45
  },
  "nuclearClosuresGW": {},
  "notes": "No official coal closure dates; the closure values are model assumptions and highly uncertain."
 },
 "ME": {
  "bessBaseGW2026": null,
  "bessNote": "No material grid-scale fleet; EPCG's 240 MWh tender was cancelled.",
  "pvAddGW": [
   0.07,
   0.05
  ],
  "onshoreAddGW": [
   0.04,
   0.05
  ],
  "cfOffshore": null,
  "cfOnshore": 0.29,
  "coalClosuresGW": {},
  "nuclearClosuresGW": {},
  "notes": "Pljevlja is being retrofitted and no closure is assumed before 2036."
 },
 "MK": {
  "bessBaseGW2026": 0.14,
  "bessNote": "Estimate from named projects (Renalfa 50, Fortis 62 if commissioned, Novaci 30 MW, smaller units).",
  "pvAddGW": [
   0.2,
   0.15
  ],
  "onshoreAddGW": [
   0.05,
   0.08
  ],
  "cfOffshore": null,
  "cfOnshore": 0.27,
  "coalClosuresGW": {
   "2026": 0.12,
   "2033": 0.23,
   "2034": 0.23,
   "2035": 0.23
  },
  "nuclearClosuresGW": {},
  "notes": "Fast private solar build-out; coal phase-out timing (2030 versus 2035) is contested."
 },
 "AL": {
  "bessBaseGW2026": null,
  "bessNote": "No material grid-scale fleet yet; first solar-linked batteries from 2027.",
  "pvAddGW": [
   0.25,
   0.25
  ],
  "onshoreAddGW": [
   0.04,
   0.1
  ],
  "cfOffshore": null,
  "cfOnshore": 0.27,
  "coalClosuresGW": {},
  "nuclearClosuresGW": {},
  "notes": "Hydro-dominated system diversifying into solar-plus-storage."
 },
 "XK": {
  "bessBaseGW2026": 0.0,
  "bessNote": "MCC batteries (170 MW) not expected before 2028.",
  "pvAddGW": [
   0.1,
   0.1
  ],
  "onshoreAddGW": [
   0.06,
   0.08
  ],
  "cfOffshore": null,
  "cfOnshore": 0.27,
  "coalClosuresGW": {
   "2031": 0.3,
   "2035": 0.31
  },
  "nuclearClosuresGW": {},
  "notes": "Coal-dominated; Kosova A retirement years are model assumptions."
 },
 "MD": {
  "bessBaseGW2026": 0.12,
  "bessNote": "Rough estimate: Energy Ministry reports 15 storage sites with 242.85 MWh at end Aug 2026; MW assumes about 2 h.",
  "pvAddGW": [
   0.18,
   0.15
  ],
  "onshoreAddGW": [
   0.12,
   0.12
  ],
  "cfOffshore": null,
  "cfOnshore": 0.28,
  "coalClosuresGW": {},
  "nuclearClosuresGW": {},
  "notes": "Very fast solar and wind build-out with storage obligations in auctions and a 600 MW storage ambition; grid limits and Transnistria (MGRES) are the main uncertainties."
 },
 "IS": {
  "bessBaseGW2026": 0,
  "bessNote": "No grid-scale battery found.",
  "pvAddGW": [
   0,
   0.002
  ],
  "onshoreAddGW": [
   0.04,
   0.06
  ],
  "cfOffshore": null,
  "cfOnshore": 0.38,
  "coalClosuresGW": {},
  "nuclearClosuresGW": {},
  "notes": "Power supply is tight (industry curtailments in dry years); new hydro, geothermal and the first large wind farm (Vaðölduver, 120 MW, by 2027) are the growth sources. No active Icelink plan found."
 },
 "CY": {
  "bessBaseGW2026": 0.02,
  "bessNote": "Rough estimate of connected batteries end 2026; many installed private batteries still await grid connection; TSO and EAC units arrive 2027-2028.",
  "pvAddGW": [
   0.12,
   0.12
  ],
  "onshoreAddGW": [
   0.005,
   0.01
  ],
  "cfOffshore": null,
  "cfOnshore": 0.17,
  "coalClosuresGW": {},
  "nuclearClosuresGW": {},
  "notes": "Isolated oil-based system with heavy solar curtailment (47% in 2025); storage, gas arrival (about 2030) and the Great Sea Interconnector (2031 at earliest) drive the outlook."
 },
 "MT": {
  "bessBaseGW2026": 0.015,
  "bessNote": "Estimate from household batteries (31.6 MWh, REWS end 2025); no grid-scale unit operating yet.",
  "pvAddGW": [
   0.012,
   0.012
  ],
  "onshoreAddGW": [
   0,
   0
  ],
  "cfOffshore": null,
  "cfOnshore": 0.2,
  "coalClosuresGW": {},
  "nuclearClosuresGW": {},
  "notes": "Gas plus Sicily imports with rooftop solar; no room for onshore wind, and offshore floating wind is only at an early stage."
 },
 "CH": {
  "bessBaseGW2026": 0.8,
  "bessNote": "Rough estimate: mostly home batteries plus Gurtnellen 58 MW and EWS 28 MW; no official fleet figure found.",
  "pvAddGW": [
   1.3,
   1.5
  ],
  "onshoreAddGW": [
   0.04,
   0.1
  ],
  "cfOffshore": null,
  "cfOnshore": 0.22,
  "coalClosuresGW": {},
  "nuclearClosuresGW": {
   "2032": 0.365,
   "2033": 0.365
  },
  "notes": "Solar-led expansion with winter-supply concern; new-build ban lift voted 2026; long-life Gosgen/Leibstadt."
 },
 "IE": {
  "bessBaseGW2026": 1.0,
  "bessNote": "Estimate: grid-scale batteries about 0.75-0.8 GW (ESB Networks 731.5 MW; other source >800 MW) plus home batteries.",
  "pvAddGW": [
   0.9,
   0.8
  ],
  "onshoreAddGW": [
   0.3,
   0.4
  ],
  "cfOffshore": 0.42,
  "cfOnshore": 0.31,
  "coalClosuresGW": {},
  "nuclearClosuresGW": {},
  "notes": "Offshore wind badly delayed (first new projects early 2030s); data-centre demand drives new gas and storage."
 },
 "SI": {
  "bessBaseGW2026": 0.3,
  "bessNote": "Rough estimate from NGEN (about 200 MWh+ operating) and small systems.",
  "pvAddGW": [
   0.2,
   0.3
  ],
  "onshoreAddGW": [
   0.02,
   0.05
  ],
  "cfOffshore": null,
  "cfOnshore": 0.24,
  "coalClosuresGW": {
   "2033": 0.9
  },
  "nuclearClosuresGW": {},
  "notes": "Coal exit by 2033 at the latest (possibly earlier); JEK2 unlikely before the 2040s; Krsko to 2043."
 },
 "LU": {
  "bessBaseGW2026": 0.1,
  "bessNote": "Guess for home/commercial batteries; no grid battery of 20 MW or more found.",
  "pvAddGW": [
   0.13,
   0.12
  ],
  "onshoreAddGW": [
   0.03,
   0.03
  ],
  "cfOffshore": null,
  "cfOnshore": 0.24,
  "coalClosuresGW": {},
  "nuclearClosuresGW": {},
  "notes": "Heavy net importer; solar growth (about 0.83 GW connected by Nov 2026) is the main change."
 },
 "TR": {
  "bessBaseGW2026": 0.5,
  "bessNote": "Rough estimate for end 2026. Reported operating capacity was about 0.21 GW in early 2026 (Ember/Euronews; 208 MW of storage-integrated projects); no end-2026 official figure found.",
  "pvAddGW": [
   4.5,
   5.0
  ],
  "onshoreAddGW": [
   1.6,
   2.2
  ],
  "cfOffshore": 0.35,
  "cfOnshore": 0.32,
  "coalClosuresGW": {},
  "nuclearClosuresGW": {},
  "notes": "Turkey targets 120 GW of wind and solar and 5 GW offshore by 2035 and has no coal phase-out date. Storage-linked licences are very large (over 30 GW) but little is built, and grid limits make build rates uncertain."
 }
};
const BESS_NATIONAL_EXTRA = {
 "ES": "~0.6 GW (Operating large BESS only about 0.2 GW in mid-2026 per El Independiente (221 MW, Iberdrola about 200 MW incl. hybrids); plus about 3.3 GW pumped storage excluded; pipeline thousands of MW for 2027-28 with ERDF/PERTE grants and a capacity market approved June 2026.)",
 "IT": "~3.5 GW (Terna 7.4 GW / 17.9 GWh total storage end 2025 incl. pumped hydro; MACSE awarded 10 GWh (Sept 2025, delivery 2028) and 16 GWh (24 Nov 2026, delivery 2029, avg EUR 11,382/MWh-year), plus capacity-market batteries (e.g. Rondissone 250 MW).)",
 "FR": "~1.0 GW (Rough estimate of French grid-scale plus home batteries around end 2026 (Cernay 0.24 GW, Cheviré 0.1 GW and others); not from a single source)",
 "PT": "~0.3 GW (Operating fleet small (Prosolia Albispark 15 MW/60 MWh, Cavaleira 10 MW/40 MWh, Akuo SantasBAT 80 MW/220 MWh due Q2 2027, EDP Cerca 30 MW/120 MWh); about 500 MW allocated in 2025 call.)",
 "GR": "~0.3 GW (Estimate: Larissa 330 MW, PPC 50+50+48 MW, HELLENiQ and other early plants; 4.7 GW merchant priority list pending.)",
 "AT": "~1.2 GW (Estimate: home batteries ~1 GW plus ~0.3 GW utility (NGEN Pischelsdorf 85 MW, Nickelsdorf 210 MWh in build).)",
 "HR": "~0.1 GW (HGK reported 11 MW in Mar 2026, then NGEN Sibenik 60 MW/120 MWh (Nov 2026) and ENNA sites; EUR 500M subsidies planned for 2027.)",
 "BG": "~1.0 GW (Estimate from reported commissioned projects (Tenevo, Maritsa, Nova Zagora, Burgas, Sunterra, others); a LinkedIn/ENTSO-E citation gave 3.3 GW in May 2026.)",
 "HU": "~0.3 GW (Grid-scale pipeline >500 MW operating by end 2026 (analyst forecast, RRF-subsidised 440 MW/880 MWh programme); household batteries small.)",
 "RO": "~1.0 GW (~2 GWh at Aug 2026 expected to double by end-2026 (Romania Insider); converted at ~4 h.)",
 "CZ": "~0.5 GW (Standalone BESS only ~0.1 GW at mid-2026 plus Stonava 100 MW (Dec 2026) and Tusimice 200 MW, homes extra; estimate.)",
 "SK": "~0.15 GW (Novaky 36 MW plus small industrial systems; Cierny Vah 120 MW tender is future.)",
 "RS": "no figure collected",
 "BA": "no figure collected",
 "ME": "no figure collected",
 "MK": "~0.14 GW (Estimate from named projects (Renalfa 50, Fortis 62 if commissioned, Novaci 30 MW, smaller units).)",
 "AL": "no figure collected",
 "XK": "~0.0 GW (MCC batteries (170 MW) not expected before 2028.)",
 "MD": "~0.12 GW (Rough estimate: Energy Ministry reports 15 storage sites with 242.85 MWh at end Aug 2026; MW assumes about 2 h.)",
 "IS": "~0 GW (No grid-scale battery found.)",
 "CY": "~0.02 GW (Rough estimate of connected batteries end 2026; many installed private batteries still await grid connection; TSO and EAC units arrive 2027-2028.)",
 "MT": "~0.015 GW (Estimate from household batteries (31.6 MWh, REWS end 2025); no grid-scale unit operating yet.)",
 "CH": "~0.8 GW (Rough estimate: mostly home batteries plus Gurtnellen 58 MW and EWS 28 MW; no official fleet figure found.)",
 "IE": "~1.0 GW (Estimate: grid-scale batteries about 0.75-0.8 GW (ESB Networks 731.5 MW; other source >800 MW) plus home batteries.)",
 "SI": "~0.3 GW (Rough estimate from NGEN (about 200 MWh+ operating) and small systems.)",
 "LU": "~0.1 GW (Guess for home/commercial batteries; no grid battery of 20 MW or more found.)",
 "TR": "~0.5 GW (Rough estimate for end 2026. Reported operating capacity was about 0.21 GW in early 2026 (Ember/Euronews; 208 MW of storage-integrated projects); no end-2026 official figure found.)"
};
// supplier names: keep the company only; caveats move to the note, "not announced" becomes empty
[...BESS_NUCLEAR_ITEMS, ...SOLAR_PLANTS].forEach(x => {
  [['batteryBrand', 'batteryNote'], ['moduleBrand', 'moduleNote'], ['batteryBuilder', null], ['builder', null]].forEach(([k, note]) => {
    const v = x[k]; if (!v) return;
    if (/^(n\/a|not |unknown)|maker not|bifacial crystalline/i.test(v)) { x[k] = null; return; }
    if (note) { const extra = v.match(/\([^)]*\)/g); if (extra) { x[k] = v.replace(/\s*\([^)]*\)/g, '').trim(); x[note] = [x[note], 'Supplier detail: ' + extra.join(' ')].filter(Boolean).join('. '); } }
  });
});
