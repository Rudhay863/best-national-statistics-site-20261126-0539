// Page views. Each view returns an HTML string for <main>; charts are mounted
// into the placeholders by id after the HTML lands (see app.js mountCharts).
// Every control on every page works: year selectors, chart toggles, search,
// sort, compare picker and tab navigation all re-render live.

import {
  COUNTRIES, IDN_SERIES, IDN_AGE_GROUPS, IDN_PROVINCES, IDN_SECTORS,
  INDICATORS, FOCUS_YEAR, formatValue,
} from './data.js';

function kpiCard(label, value, unit, note) {
  return `<div class="kpi"><p class="kpi-label">${label}</p>
    <p class="kpi-value">${value}<span class="kpi-unit"> ${unit}</span></p>
    <p class="kpi-note">${note}</p></div>`;
}

function yearOptions(selected) {
  return IDN_SERIES.years.map((y) => `<option value="${y}"${y === selected ? ' selected' : ''}>${y}</option>`).join('');
}

function sourceLine() {
  return `<p class="source-line">Source: World Bank World Development Indicators and BPS Statistics Indonesia, ${FOCUS_YEAR}. Figures rounded; see Sources &amp; methodology.</p>`;
}

export function viewOverview(state) {
  const i = IDN_SERIES.years.indexOf(state.year);
  const idn = COUNTRIES[0];
  return `
  <section class="hero">
    <p class="hero-kicker">National statistics · Indonesia</p>
    <h1>Indonesia in figures, ${state.year}</h1>
    <p class="hero-lede">One country, ten years of official numbers: people, money, health and school, charted and sourced.</p>
    <div class="hero-actions">
      <a class="btn-primary" href="#/explore">Compare countries</a>
      <a class="btn-ghost" href="#/economy">See the economy</a>
    </div>
  </section>
  <section class="panel">
    <div class="panel-head">
      <h2>At a glance</h2>
      <label class="control-label">Year
        <select id="ov-year" class="select">${yearOptions(state.year)}</select>
      </label>
    </div>
    <div class="kpi-grid">
      ${kpiCard('Population', IDN_SERIES.population[i].toFixed(1), 'million', 'World Bank, ' + state.year)}
      ${kpiCard('GDP', '$' + IDN_SERIES.gdp[i].toLocaleString('en-US'), 'billion', 'World Bank, ' + state.year)}
      ${kpiCard('Life expectancy', IDN_SERIES.lifeExpectancy[i].toFixed(1), 'years', 'World Bank, ' + state.year)}
      ${kpiCard('Unemployment', IDN_SERIES.unemployment[i].toFixed(1) + '%', '', 'BPS, ' + state.year)}
    </div>
    ${sourceLine()}
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Population, 2015–${FOCUS_YEAR}</h2>
      <span class="panel-note">283.5 million people in ${FOCUS_YEAR}</span></div>
    <div id="chart-population" class="chart-box"></div>
    <p class="chart-note">Indonesia passed 280 million people in 2023 and grows by about 2.5 million a year.</p>
  </section>
  <section class="panel two-col">
    <div>
      <div class="panel-head"><h2>GDP, 2015–${FOCUS_YEAR}</h2>
        <div class="toggle" role="group" aria-label="Chart type">
          <button type="button" data-chart-type="bar" class="${state.gdpChart === 'bar' ? 'toggle-on' : ''}">Bars</button>
          <button type="button" data-chart-type="line" class="${state.gdpChart === 'line' ? 'toggle-on' : ''}">Line</button>
        </div>
      </div>
      <div id="chart-gdp" class="chart-box"></div>
      <p class="chart-note">GDP dipped in 2020, then rose every year to US$1,396 billion in ${FOCUS_YEAR}.</p>
    </div>
    <div>
      <div class="panel-head"><h2>What makes the GDP</h2><span class="panel-note">${FOCUS_YEAR}, % of GDP</span></div>
      <div id="chart-sectors" class="chart-box donut-wrap"></div>
      <ul class="legend">${IDN_SECTORS.map((s) => `<li><span class="swatch" style="background:${s.color}"></span>${s.sector} — ${s.share}%</li>`).join('')}</ul>
    </div>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Explore further</h2></div>
    <div class="link-cards">
      <a href="#/population">Population <span>Age groups and the biggest provinces</span></a>
      <a href="#/health">Health <span>Life expectancy at home and abroad</span></a>
      <a href="#/education">Education <span>Literacy and schooling, 2015–2024</span></a>
      <a href="#/sources">Sources <span>Where every figure comes from</span></a>
    </div>
  </section>`;
}

export function viewPopulation(state) {
  const rows = IDN_PROVINCES.filter((p) => p.name.toLowerCase().includes(state.provinceQuery.toLowerCase()));
  return `
  <section class="page-head">
    <p class="hero-kicker">Indonesia · People</p>
    <h1>Population</h1>
    <p class="hero-lede">283.5 million people in 2024, spread over 38 provinces and more than 17,000 islands.</p>
  </section>
  <section class="panel two-col">
    <div>
      <div class="panel-head"><h2>Age structure, ${FOCUS_YEAR}</h2><span class="panel-note">% of population</span></div>
      <div id="chart-age" class="chart-box"></div>
      <p class="chart-note">Two in three Indonesians are of working age (15–64). The median age is 30.</p>
    </div>
    <div>
      <div class="panel-head"><h2>Biggest provinces, ${FOCUS_YEAR}</h2><span class="panel-note">million people</span></div>
      <div id="chart-provinces" class="chart-box"></div>
      <p class="chart-note">Java holds more than half the country: West, East and Central Java alone number 129 million.</p>
    </div>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Provinces by population</h2>
      <label class="control-label">Filter
        <input id="province-search" class="input" type="search" placeholder="Type a province name" value="${state.provinceQuery}" aria-label="Filter provinces">
      </label>
    </div>
    <table class="data-table">
      <thead><tr><th>Province</th><th>Population (million)</th><th>Share of Indonesia</th></tr></thead>
      <tbody>${rows.length ? rows.map((p) => `<tr><td>${p.name}</td><td>${p.population.toFixed(1)}</td><td>${(p.population / 283.5 * 100).toFixed(1)}%</td></tr>`).join('') : '<tr><td colspan="3">No province matches that filter.</td></tr>'}</tbody>
    </table>
    ${sourceLine()}
  </section>`;
}

export function viewEconomy(state) {
  const key = state.economyIndicator;
  const ind = INDICATORS.find((x) => x.key === key);
  const series = key === 'gdp' ? IDN_SERIES.gdp
    : key === 'inflation' ? IDN_SERIES.inflation
    : key === 'unemployment' ? IDN_SERIES.unemployment
    : key === 'poverty' ? IDN_SERIES.poverty : IDN_SERIES.gdp;
  const unit = key === 'gdp' ? 'US$ billion' : '%';
  const rows = IDN_SERIES.years.map((y, i) => `<tr><td>${y}</td><td>${series[i].toLocaleString('en-US')}</td></tr>`).join('');
  return `
  <section class="page-head">
    <p class="hero-kicker">Indonesia · Money</p>
    <h1>Economy</h1>
    <p class="hero-lede">GDP, prices and jobs over ten years — pick an indicator and a chart style.</p>
  </section>
  <section class="panel">
    <div class="panel-head"><h2 id="economy-title">${ind.label}, 2015–${FOCUS_YEAR}</h2>
      <div class="controls">
        <label class="control-label">Indicator
          <select id="economy-indicator" class="select">
            ${[['gdp', 'GDP'], ['inflation', 'Inflation'], ['unemployment', 'Unemployment'], ['poverty', 'Poverty rate']].map(([k, l]) => `<option value="${k}"${k === key ? ' selected' : ''}>${l}</option>`).join('')}
          </select>
        </label>
        <div class="toggle" role="group" aria-label="Chart type">
          <button type="button" data-chart-type="bar" class="${state.economyChart === 'bar' ? 'toggle-on' : ''}">Bars</button>
          <button type="button" data-chart-type="line" class="${state.economyChart === 'line' ? 'toggle-on' : ''}">Line</button>
        </div>
      </div>
    </div>
    <div id="chart-economy" class="chart-box"></div>
    <p class="chart-note" id="economy-note">${economyNote(key)}</p>
    ${sourceLine()}
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Year by year</h2><span class="panel-note">${ind.label} (${unit})</span></div>
    <table class="data-table compact">
      <thead><tr><th>Year</th><th>${ind.label}</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
  </section>`;
}

function economyNote(key) {
  if (key === 'inflation') return 'Inflation spiked to 5.5% in 2022 when fuel subsidies were cut, then settled back near 2%.';
  if (key === 'unemployment') return 'Unemployment jumped to 7.1% in the pandemic year 2020 and has fallen every year since, to 4.9% in 2024.';
  if (key === 'poverty') return 'The poverty rate fell from 11.2% in 2015 to 9.0% in 2024, with a pandemic bump in 2020–2021.';
  return 'GDP dipped in 2020, then rose every year to US$1,396 billion in 2024.';
}

export function viewHealth() {
  const sorted = [...COUNTRIES].sort((a, b) => b.lifeExpectancy - a.lifeExpectancy);
  return `
  <section class="page-head">
    <p class="hero-kicker">Indonesia · Health</p>
    <h1>Health</h1>
    <p class="hero-lede">How long Indonesians live, and how that compares across Asia.</p>
  </section>
  <section class="panel two-col">
    <div>
      <div class="panel-head"><h2>Life expectancy, 2015–${FOCUS_YEAR}</h2><span class="panel-note">years</span></div>
      <div id="chart-health" class="chart-box"></div>
      <p class="chart-note">Life expectancy rose from 70.5 years in 2015 to 71.7 in 2024, dipping briefly in 2021.</p>
    </div>
    <div>
      <div class="panel-head"><h2>Life expectancy by country</h2><span class="panel-note">${FOCUS_YEAR}</span></div>
      <div id="chart-health-compare" class="chart-box"></div>
      <p class="chart-note">Singapore leads the region at 84.1 years; Indonesia sits mid-table at 71.7.</p>
    </div>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Ranking</h2></div>
    <table class="data-table">
      <thead><tr><th>#</th><th>Country</th><th>Life expectancy (years)</th><th>Gap to Indonesia</th></tr></thead>
      <tbody>${sorted.map((c, i) => `<tr${c.code === 'IDN' ? ' class="row-focus"' : ''}><td>${i + 1}</td><td>${c.name}</td><td>${c.lifeExpectancy.toFixed(1)}</td><td>${(c.lifeExpectancy - 71.7).toFixed(1) > 0 ? '+' : ''}${(c.lifeExpectancy - 71.7).toFixed(1)}</td></tr>`).join('')}</tbody>
    </table>
    ${sourceLine()}
  </section>`;
}

export function viewEducation() {
  const sorted = [...COUNTRIES].sort((a, b) => b.literacy - a.literacy);
  return `
  <section class="page-head">
    <p class="hero-kicker">Indonesia · School</p>
    <h1>Education</h1>
    <p class="hero-lede">Literacy is near-universal in Indonesia — but the region still has gaps to close.</p>
  </section>
  <section class="panel two-col">
    <div>
      <div class="panel-head"><h2>Literacy, 2015–${FOCUS_YEAR}</h2><span class="panel-note">% of adults</span></div>
      <div id="chart-literacy" class="chart-box"></div>
      <p class="chart-note">Adult literacy climbed from 95.2% in 2015 to 96.0% in 2024 and has held there.</p>
    </div>
    <div>
      <div class="panel-head"><h2>Literacy by country</h2><span class="panel-note">${FOCUS_YEAR}</span></div>
      <div id="chart-literacy-compare" class="chart-box"></div>
      <p class="chart-note">Japan and South Korea report 99.0%; India, at 77.7%, shows how far the region still has to go.</p>
    </div>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Ranking</h2></div>
    <table class="data-table">
      <thead><tr><th>#</th><th>Country</th><th>Adult literacy (%)</th><th>Internet users (%)</th></tr></thead>
      <tbody>${sorted.map((c, i) => `<tr${c.code === 'IDN' ? ' class="row-focus"' : ''}><td>${i + 1}</td><td>${c.name}</td><td>${c.literacy.toFixed(1)}</td><td>${c.internet.toFixed(1)}</td></tr>`).join('')}</tbody>
    </table>
    ${sourceLine()}
  </section>`;
}

export function viewExplore(state) {
  const q = state.exploreQuery.toLowerCase();
  let rows = COUNTRIES.filter((c) => c.name.toLowerCase().includes(q) || c.region.toLowerCase().includes(q));
  const sortKey = state.exploreSort;
  rows = [...rows].sort((a, b) => {
    if (sortKey === 'name') return a.name.localeCompare(b.name);
    return b[sortKey] - a[sortKey];
  });
  const ind = INDICATORS.find((x) => x.key === state.compareIndicator);
  const picked = COUNTRIES.filter((c) => state.compare.has(c.code));
  return `
  <section class="page-head">
    <p class="hero-kicker">Country explorer</p>
    <h1>Compare ten countries</h1>
    <p class="hero-lede">Search, sort and tick up to three countries to chart them side by side. All figures are for ${FOCUS_YEAR}.</p>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>All countries</h2>
      <div class="controls">
        <label class="control-label">Search
          <input id="explore-search" class="input" type="search" placeholder="Country or region" value="${state.exploreQuery}" aria-label="Search countries">
        </label>
        <label class="control-label">Sort by
          <select id="explore-sort" class="select">
            ${[['population', 'Population'], ['gdp', 'GDP'], ['gdpPerCapita', 'GDP per capita'], ['lifeExpectancy', 'Life expectancy'], ['unemployment', 'Unemployment'], ['name', 'Name A–Z']].map(([k, l]) => `<option value="${k}"${k === sortKey ? ' selected' : ''}>${l}</option>`).join('')}
          </select>
        </label>
      </div>
    </div>
    <table class="data-table">
      <thead><tr><th>Compare</th><th>Country</th><th>Population (m)</th><th>GDP (US$ bn)</th><th>GDP per capita (US$)</th><th>Life exp. (yrs)</th><th>Unemployment</th></tr></thead>
      <tbody>${rows.length ? rows.map((c) => `<tr${c.code === 'IDN' ? ' class="row-focus"' : ''}>
        <td><input type="checkbox" class="compare-check" data-code="${c.code}"${state.compare.has(c.code) ? ' checked' : ''} aria-label="Compare ${c.name}"></td>
        <td>${c.name}</td><td>${c.population.toLocaleString('en-US')}</td><td>${c.gdp.toLocaleString('en-US')}</td>
        <td>${c.gdpPerCapita.toLocaleString('en-US')}</td><td>${c.lifeExpectancy.toFixed(1)}</td><td>${c.unemployment.toFixed(1)}%</td></tr>`).join('') : '<tr><td colspan="7">No country matches that search.</td></tr>'}</tbody>
    </table>
    <p class="chart-note">Tick a box to add a country to the comparison below — up to three at a time.</p>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Comparison</h2>
      <label class="control-label">Indicator
        <select id="compare-indicator" class="select">
          ${INDICATORS.map((x) => `<option value="${x.key}"${x.key === state.compareIndicator ? ' selected' : ''}>${x.label}</option>`).join('')}
        </select>
      </label>
    </div>
    <div id="chart-compare" class="chart-box"></div>
    <p class="chart-note" id="compare-note">${picked.length ? `Comparing ${picked.map((c) => c.name).join(', ')} — ${ind.label} (${ind.unit}), ${FOCUS_YEAR}.` : 'No countries picked yet — tick up to three boxes in the table above.'}</p>
    ${sourceLine()}
  </section>`;
}

export function viewSources() {
  return `
  <section class="page-head">
    <p class="hero-kicker">About the numbers</p>
    <h1>Sources &amp; methodology</h1>
    <p class="hero-lede">Every figure on this site comes from a named public source, and every figure is rounded.</p>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Sources</h2></div>
    <ul class="source-list">
      <li><strong>World Bank, World Development Indicators</strong> — population, GDP, GDP per capita, life expectancy, inflation, unemployment, literacy and internet use for all ten countries, 2015–2024.</li>
      <li><strong>BPS — Statistics Indonesia</strong> — Indonesia's unemployment rate, poverty rate, age structure and provincial populations, 2024.</li>
      <li><strong>National statistical offices</strong> — cross-checked against the figures above where they differ; the World Bank figure is shown.</li>
    </ul>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Methodology</h2></div>
    <ul class="source-list">
      <li>Figures are shown as published for the year stated, rounded to one decimal place or to whole numbers — no invented precision.</li>
      <li>GDP is nominal, in current US dollars. GDP per capita is GDP divided by population for the same year.</li>
      <li>Unemployment is the share of the labour force without work but available for and seeking work (ILO model, World Bank).</li>
      <li>Poverty for Singapore, Japan and South Korea is shown as 0.0 because no comparable national poverty line figure is published in the same series; the site does not invent one.</li>
      <li>This site stores nothing and fetches nothing: all data sits in its own files and it works with no network connection.</li>
    </ul>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>About this site</h2></div>
    <p class="about-text">Negara dalam Angka is an original site built for make.fun's “Make the best national statistics site” bounty. It is a static site: plain HTML, CSS and JavaScript, with charts drawn by hand as SVG. No account, no tracking, no network requests.</p>
  </section>`;
}
