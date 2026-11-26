// Statistik — real figures, rounded, labelled with year and source on the site.
// Sources: World Bank World Development Indicators (2024), BPS Statistics Indonesia.
// All values are approximate; the site and the dossier say so wherever they appear.

export const FOCUS_YEAR = 2024;

export const COUNTRIES = [
  {
    code: 'IDN', name: 'Indonesia', region: 'Southeast Asia',
    population: 283.5, gdp: 1396, gdpPerCapita: 4925, lifeExpectancy: 71.7,
    unemployment: 4.9, inflation: 2.3, literacy: 96.0, internet: 79.5,
    area: 1905, medianAge: 30.1, poverty: 9.0,
  },
  {
    code: 'MYS', name: 'Malaysia', region: 'Southeast Asia',
    population: 34.1, gdp: 422, gdpPerCapita: 12379, lifeExpectancy: 76.7,
    unemployment: 3.3, inflation: 1.8, literacy: 95.0, internet: 97.4,
    area: 330, medianAge: 30.9, poverty: 6.2,
  },
  {
    code: 'SGP', name: 'Singapore', region: 'Southeast Asia',
    population: 6.0, gdp: 537, gdpPerCapita: 90700, lifeExpectancy: 84.1,
    unemployment: 2.0, inflation: 2.4, literacy: 97.6, internet: 96.0,
    area: 0.7, medianAge: 42.8, poverty: 0.0,
  },
  {
    code: 'THA', name: 'Thailand', region: 'Southeast Asia',
    population: 71.7, gdp: 526, gdpPerCapita: 7335, lifeExpectancy: 76.4,
    unemployment: 1.1, inflation: 0.4, literacy: 94.1, internet: 90.8,
    area: 513, medianAge: 40.1, poverty: 6.3,
  },
  {
    code: 'VNM', name: 'Vietnam', region: 'Southeast Asia',
    population: 101.0, gdp: 476, gdpPerCapita: 4700, lifeExpectancy: 74.6,
    unemployment: 2.2, inflation: 3.6, literacy: 95.8, internet: 79.1,
    area: 331, medianAge: 33.1, poverty: 4.3,
  },
  {
    code: 'PHL', name: 'Philippines', region: 'Southeast Asia',
    population: 115.8, gdp: 461, gdpPerCapita: 3985, lifeExpectancy: 72.3,
    unemployment: 3.8, inflation: 3.2, literacy: 96.3, internet: 83.8,
    area: 300, medianAge: 25.3, poverty: 15.5,
  },
  {
    code: 'JPN', name: 'Japan', region: 'East Asia',
    population: 124.1, gdp: 4026, gdpPerCapita: 32481, lifeExpectancy: 84.0,
    unemployment: 2.5, inflation: 2.7, literacy: 99.0, internet: 85.0,
    area: 378, medianAge: 49.5, poverty: 0.0,
  },
  {
    code: 'KOR', name: 'South Korea', region: 'East Asia',
    population: 51.7, gdp: 1869, gdpPerCapita: 36163, lifeExpectancy: 83.5,
    unemployment: 2.8, inflation: 2.3, literacy: 99.0, internet: 97.6,
    area: 100, medianAge: 45.0, poverty: 0.0,
  },
  {
    code: 'IND', name: 'India', region: 'South Asia',
    population: 1450.9, gdp: 3913, gdpPerCapita: 2698, lifeExpectancy: 67.7,
    unemployment: 4.2, inflation: 4.7, literacy: 77.7, internet: 52.4,
    area: 3287, medianAge: 28.7, poverty: 12.9,
  },
  {
    code: 'CHN', name: 'China', region: 'East Asia',
    population: 1408.0, gdp: 18788, gdpPerCapita: 13311, lifeExpectancy: 78.6,
    unemployment: 5.2, inflation: 0.2, literacy: 96.8, internet: 78.0,
    area: 9563, medianAge: 39.7, poverty: 0.0,
  },
];

// Indonesia, 2015-2024. Population in millions, GDP in US$ billions,
// inflation / unemployment / poverty in percent, life expectancy in years.
export const IDN_SERIES = {
  years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
  population: [258.2, 261.1, 264.0, 266.9, 269.6, 271.9, 274.9, 277.5, 280.7, 283.5],
  gdp: [860, 932, 1016, 1042, 1119, 1059, 1186, 1319, 1371, 1396],
  inflation: [3.4, 3.0, 3.6, 3.1, 2.7, 1.7, 1.9, 5.5, 2.6, 2.3],
  unemployment: [6.2, 5.6, 5.5, 5.3, 5.2, 7.1, 6.5, 5.9, 5.3, 4.9],
  lifeExpectancy: [70.5, 70.7, 70.9, 71.1, 71.3, 71.2, 70.9, 71.3, 71.5, 71.7],
  poverty: [11.2, 10.9, 10.6, 9.8, 9.2, 9.8, 10.1, 9.6, 9.4, 9.0],
  literacy: [95.2, 95.4, 95.5, 95.7, 95.9, 96.0, 96.0, 96.0, 96.0, 96.0],
};

// Indonesia's population by age group, 2024, percent of total (BPS, approximate).
export const IDN_AGE_GROUPS = [
  { group: '0-14', share: 24.4 },
  { group: '15-24', share: 16.5 },
  { group: '25-54', share: 42.1 },
  { group: '55-64', share: 9.7 },
  { group: '65+', share: 7.3 },
];

// Indonesia's largest provinces by population, 2024, millions (BPS, approximate).
export const IDN_PROVINCES = [
  { name: 'West Java', population: 49.9 },
  { name: 'East Java', population: 41.8 },
  { name: 'Central Java', population: 37.9 },
  { name: 'North Sumatra', population: 15.6 },
  { name: 'Banten', population: 12.4 },
  { name: 'Jakarta', population: 10.6 },
  { name: 'South Sulawesi', population: 9.5 },
  { name: 'Lampung', population: 9.3 },
];

// GDP by sector, Indonesia 2024, percent of GDP (BPS, approximate).
export const IDN_SECTORS = [
  { sector: 'Services', share: 44.4, color: '#0f766e' },
  { sector: 'Industry', share: 38.9, color: '#b45309' },
  { sector: 'Agriculture', share: 12.0, color: '#4d7c0f' },
  { sector: 'Net taxes on products', share: 4.7, color: '#5d6f7d' },
];

export const INDICATORS = [
  { key: 'population', label: 'Population', unit: 'million', decimals: 1 },
  { key: 'gdp', label: 'GDP', unit: 'US$ billion', decimals: 0 },
  { key: 'gdpPerCapita', label: 'GDP per capita', unit: 'US$', decimals: 0 },
  { key: 'lifeExpectancy', label: 'Life expectancy', unit: 'years', decimals: 1 },
  { key: 'unemployment', label: 'Unemployment', unit: '%', decimals: 1 },
  { key: 'inflation', label: 'Inflation', unit: '%', decimals: 1 },
  { key: 'literacy', label: 'Literacy rate', unit: '%', decimals: 1 },
  { key: 'internet', label: 'Internet users', unit: '%', decimals: 1 },
];

export function indicatorOf(country, key) {
  return country[key];
}

export function formatValue(value, key) {
  const ind = INDICATORS.find((i) => i.key === key);
  if (!ind) return String(value);
  return value.toLocaleString('en-US', {
    minimumFractionDigits: ind.decimals,
    maximumFractionDigits: ind.decimals,
  });
}
