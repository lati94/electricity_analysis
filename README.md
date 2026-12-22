# electricity_analysis

Map and dashboard of Europe's power system, 2025–2036: 37 countries (the Baltics count as one; Russia, Ukraine and Belarus are not included).

- `index.html`: Leaflet map of offshore wind, batteries, nuclear, gas, coal, hydro, large solar and interconnectors.
- `dashboard.html`: ECharts analytics, including Nuclear and Electric vehicles tabs and a generation outlook.
- `ev_data.js`: electric car figures per country and the uptake scenario (web research; many estimates).
- `data.js`: hand-maintained data for the first ten countries.
- `data_extra.js`: generated data for the other countries, solar plants, corrections and national statistics.

National generation and capacity: Ember, Yearly Electricity Data (CC BY 4.0). Project data is compiled from public announcements and contains approximations; check each object's description before relying on it.

## Asia: electric cars and battery storage (`asia/`)

A separate project with its own map and dashboard: battery-electric and plug-in hybrid cars and grid battery storage (BESS) in 26 Asian economies, 2021–2036. It does not link to the Europe pages.

- `asia/index.html`: Leaflet map (country colouring, battery sites, country statistics, timeline).
- `asia/dashboard.html`: ECharts analytics.
- `asia/data.js`: hand-maintained figures and sites (web research; many estimates, listed per country in `est`).
- `asia/model.js`: the electric car scenario after 2025 (this project's assumptions, not a forecast).
- `asia/stats.js`: generation by source from Our World in Data (CC BY 4.0).
- `asia/geo.js`: simplified Natural Earth borders (public domain).
- `asia/plants.js`: large solar, wind and nuclear sites (optional map layers, approximate).
- `asia/makers.js`: electric car maker and battery storage supplier rankings (dashboard "Producers" tab).
