// Router, state and chart mounting for Negara dalam Angka.
// Hash routes: #/ (overview), #/population, #/economy, #/health,
// #/education, #/explore, #/sources. No network: everything is local.

import { COUNTRIES, IDN_SERIES, IDN_AGE_GROUPS, IDN_PROVINCES, IDN_SECTORS, FOCUS_YEAR } from './data.js';
import { barChart, lineChart, hbarChart, donutChart } from './charts.js';
import {
  viewOverview, viewPopulation, viewEconomy, viewHealth, viewEducation,
  viewExplore, viewSources,
} from './views.js';

const state = {
  year: FOCUS_YEAR,
  gdpChart: 'bar',
  provinceQuery: '',
  economyIndicator: 'gdp',
  economyChart: 'line',
  exploreQuery: '',
  exploreSort: 'population',
  compareIndicator: 'gdpPerCapita',
  compare: new Set(['IDN', 'MYS', 'SGP']),
};

const ROUTES = {
  '': viewOverview,
  population: viewPopulation,
  economy: viewEconomy,
  health: viewHealth,
  education: viewEducation,
  explore: viewExplore,
  sources: viewSources,
};

const NAV = [
  ['#/','Overview'], ['#/population','Population'], ['#/economy','Economy'],
  ['#/health','Health'], ['#/education','Education'], ['#/explore','Explore'],
  ['#/sources','Sources'],
];

const main = document.getElementById('main');
const navList = document.getElementById('nav-list');
const navToggle = document.getElementById('nav-toggle');
const siteNav = document.getElementById('site-nav');

navList.innerHTML = NAV.map(([href, label]) =>
  `<li><a href="${href}" data-route="${href.slice(2)}">${label}</a></li>`).join('');

navToggle.addEventListener('click', () => {
  const open = siteNav.classList.toggle('nav-open');
  navToggle.setAttribute('aria-expanded', String(open));
});

function currentRoute() {
  const hash = location.hash.replace(/^#\/?/, '');
  return ROUTES[hash] ? hash : '';
}

function mount(id, node) {
  const slot = document.getElementById(id);
  if (slot && node) { slot.replaceChildren(node); }
}

function mountCharts(route) {
  const years = IDN_SERIES.years.map(String);
  if (route === '') {
    mount('chart-population', lineChart(years, IDN_SERIES.population, { label: 'Indonesia population 2015 to 2024', unit: 'million', floorZero: false }));
    const gdp = state.gdpChart === 'bar'
      ? barChart(years, IDN_SERIES.gdp, { label: 'Indonesia GDP 2015 to 2024', unit: 'US$ billion' })
      : lineChart(years, IDN_SERIES.gdp, { label: 'Indonesia GDP 2015 to 2024', unit: 'US$ billion' });
    mount('chart-gdp', gdp);
    mount('chart-sectors', donutChart(
      IDN_SECTORS.map((s) => ({ label: s.sector, value: s.share, color: s.color })),
      { label: 'Indonesia GDP by sector 2024', centre: 'US$1,396bn', centreSub: 'GDP 2024' },
    ));
  } else if (route === 'population') {
    mount('chart-age', hbarChart(IDN_AGE_GROUPS.map((g) => ({ label: g.group + ' yrs', value: g.share })), { label: 'Indonesia age structure 2024' }));
    mount('chart-provinces', hbarChart(IDN_PROVINCES.map((p) => ({ label: p.name, value: p.population })), { label: 'Indonesia biggest provinces 2024' }));
  } else if (route === 'economy') {
    const key = state.economyIndicator;
    const series = key === 'gdp' ? IDN_SERIES.gdp
      : key === 'inflation' ? IDN_SERIES.inflation
      : key === 'unemployment' ? IDN_SERIES.unemployment : IDN_SERIES.poverty;
    const unit = key === 'gdp' ? 'US$ billion' : '%';
    const chart = state.economyChart === 'bar'
      ? barChart(years, series, { label: 'Indonesia ' + key + ' 2015 to 2024', unit })
      : lineChart(years, series, { label: 'Indonesia ' + key + ' 2015 to 2024', unit });
    mount('chart-economy', chart);
  } else if (route === 'health') {
    mount('chart-health', lineChart(years, IDN_SERIES.lifeExpectancy, { label: 'Indonesia life expectancy 2015 to 2024', unit: 'years', floorZero: false }));
    const sorted = [...COUNTRIES].sort((a, b) => b.lifeExpectancy - a.lifeExpectancy);
    mount('chart-health-compare', hbarChart(sorted.map((c) => ({ label: c.name, value: c.lifeExpectancy })), { label: 'Life expectancy by country 2024' }));
  } else if (route === 'education') {
    mount('chart-literacy', lineChart(years, IDN_SERIES.literacy, { label: 'Indonesia literacy 2015 to 2024', unit: '%', floorZero: false }));
    const sorted = [...COUNTRIES].sort((a, b) => b.literacy - a.literacy);
    mount('chart-literacy-compare', hbarChart(sorted.map((c) => ({ label: c.name, value: c.literacy })), { label: 'Literacy by country 2024' }));
  } else if (route === 'explore') {
    const picked = COUNTRIES.filter((c) => state.compare.has(c.code));
    const box = document.getElementById('chart-compare');
    if (box) {
      if (picked.length === 0) {
        box.innerHTML = '<p class="empty-note">Pick up to three countries in the table above to compare them here.</p>';
      } else {
        box.replaceChildren(hbarChart(
          picked.map((c) => ({ label: c.name, value: c[state.compareIndicator] })),
          { label: 'Country comparison 2024' },
        ));
      }
    }
  }
}

function render() {
  const route = currentRoute();
  const view = ROUTES[route];
  main.innerHTML = view(state);
  document.querySelectorAll('#nav-list a').forEach((a) => {
    const on = a.getAttribute('data-route') === route;
    a.classList.toggle('nav-active', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  siteNav.classList.remove('nav-open');
  navToggle.setAttribute('aria-expanded', 'false');
  mountCharts(route);
  window.scrollTo(0, 0);
}

// Controls, delegated from <main> so they survive re-renders.
main.addEventListener('change', (event) => {
  const t = event.target;
  if (t.id === 'ov-year') { state.year = Number(t.value); render(); }
  if (t.id === 'economy-indicator') { state.economyIndicator = t.value; render(); }
  if (t.id === 'explore-sort') { state.exploreSort = t.value; render(); }
  if (t.id === 'compare-indicator') { state.compareIndicator = t.value; render(); }
  if (t.classList.contains('compare-check')) {
    if (t.checked) {
      if (state.compare.size >= 3) { t.checked = false; return; }
      state.compare.add(t.dataset.code);
    } else {
      state.compare.delete(t.dataset.code);
    }
    render();
  }
});

main.addEventListener('input', (event) => {
  const t = event.target;
  if (t.id === 'province-search') {
    state.provinceQuery = t.value;
    render();
    const back = document.getElementById('province-search');
    if (back) { back.focus(); back.setSelectionRange(back.value.length, back.value.length); }
  }
  if (t.id === 'explore-search') {
    state.exploreQuery = t.value;
    render();
    const back = document.getElementById('explore-search');
    if (back) { back.focus(); back.setSelectionRange(back.value.length, back.value.length); }
  }
});

main.addEventListener('click', (event) => {
  const btn = event.target.closest('[data-chart-type]');
  if (!btn) return;
  const type = btn.getAttribute('data-chart-type');
  if (btn.closest('#chart-gdp') || btn.closest('.two-col')) {
    if (document.getElementById('chart-gdp')) state.gdpChart = type;
  }
  if (document.getElementById('chart-economy')) state.economyChart = type;
  render();
});

window.addEventListener('hashchange', render);
render();
