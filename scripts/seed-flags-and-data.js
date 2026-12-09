const fs = require('fs');
const path = require('path');
const { buildSeedFlagSvg } = require('./flagVectorBuilder');
const WEST_SOUTH = require('./politiesWestSouth');
const CENTRAL_NORTH_EAST = require('./politiesCentralNorthEast');

const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'data');
const FLAGS_DIR = path.join(ROOT, 'assets', 'flags');

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(FLAGS_DIR, { recursive: true });

const ALL_POLITIES = [...WEST_SOUTH, ...CENTRAL_NORTH_EAST];

const EMBLEM_FLAG_FILES = new Set([
  // Spain & Portugal
  'es_1506.svg', 'es_1785.svg', 'es_1931.svg', 'es_1938.svg', 'es_1981.svg',
  'pt_1143.svg', 'pt_1667.svg', 'pt_1830.svg', 'pt_1911.svg',
  // Al-Andalus / Cordoba
  'crd_756.svg', 'crd_1147.svg',
  // Italy, Papal States, Venice, Two Sicilies, Microstates
  'it_1805.svg', 'it_1861.svg', 'nap_1816.svg', 'ven_1200.svg', 'pap_1808.svg',
  'sm_1862.svg', 'va_1929.svg', 'ad_1866.svg', 'mt_1964.svg', 'cy_1960.svg',
  // UK, England, Scotland, Ireland, France, Benelux (heraldic/Free France/Helvetic)
  'gb_1190.svg', 'gb_1606.svg', 'gb_1649.svg', 'gb_1707.svg', 'gb_1801.svg',
  'sco_832.svg', 'ie_1642.svg', 'ie_1801.svg',
  'fr_1124.svg', 'fr_1365.svg', 'fr_1643.svg', 'fr_1940.svg',
  'be_1789.svg', 'ch_1798.svg',
  // Greece & Ottoman/Turkey
  'gr_1822.svg', 'gr_1978.svg', 'tr_1453.svg', 'tr_1844.svg', 'tr_1936.svg',
  // Central Europe & Nordics
  'de_1400.svg', 'de_1815.svg', 'de_prussia.svg', 'de_ddr_1959.svg',
  'at_1869.svg', 'ch_1315.svg', 'ch_1848.svg', 'li_1937.svg',
  'pl_1569.svg', 'cz_1920.svg', 'sk_1993.svg', 'hu_1896.svg', 'hu_1949.svg',
  'dk_1219.svg', 'no_1537.svg', 'no_1821.svg', 'se_1569.svg', 'se_1844.svg', 'se_1906.svg',
  'fi_1581.svg', 'fi_1918.svg', 'is_1897.svg', 'is_1915.svg',
  // Baltics, Eastern Europe, USSR, Caucasus, Balkans
  'teu_1226.svg', 'ee_1953.svg', 'lv_1953.svg', 'lt_1400.svg', 'lt_1953.svg',
  'ru-1922.svg', 'ru-1954.svg', 'su.svg', 'ru_1472.svg', 'ru_1696.svg', 'ru_1917.svg', 'ru_1922.svg',
  'by_1951.svg', 'by_1995.svg', 'ua_1949.svg', 'md_1952.svg', 'md_1990.svg',
  'ge_1339.svg', 'ge_1951.svg', 'ge_1990.svg', 'ge_1991.svg', 'ge_2004.svg',
  'am_1952.svg', 'az_1918.svg', 'az_1952.svg', 'az_1991.svg',
  'ro_1948.svg', 'ro_1965.svg', 'bg_1948.svg', 'bg_1971.svg',
  'yu_1945.svg', 'rs_1882.svg', 'rs_2004.svg', 'hr_1990.svg', 'si_1991.svg',
  'ba_1998.svg', 'me_1910.svg', 'me_2004.svg', 'mk_1995.svg',
  'al_1912.svg', 'al_1946.svg', 'al_1992.svg', 'xk_2008.svg',
  // Colonial, Dependency & Mediterranean Neighbors
  'mt_1923.svg', 'cy_1922.svg', 'pl_1815.svg', 'gl_1985.svg',
  'dz_1962.svg', 'ma_1912.svg', 'ma_1915.svg', 'tn_1831.svg',
  'ly_1951.svg', 'eg_1882.svg', 'eg_1922.svg', 'eg_1984.svg',
  'sy_1920.svg', 'sy_1946.svg', 'sy_2025.svg', 'lb_1920.svg', 'lb_1943.svg',
  'pal_1927.svg', 'il_1948.svg', 'in_1858.svg', 'in_1947.svg'
]);

const PURE_STRIPE_TYPES = new Set(['h2', 'h3', 'stripes', 'v2', 'v3', 'solid']);

function buildPublicLayout(flag) {
  const spec = flag.seedSpec || {};
  const type = spec.type || 'solid';
  const colors = spec.colors || (spec.bg ? [spec.bg] : flag.colors);
  const hasExplicitEmblem = Boolean(
    spec.emblemColor ||
    spec.starColor ||
    spec.centerDisk ||
    spec.cantonBox ||
    spec.stars ||
    spec.crescent ||
    EMBLEM_FLAG_FILES.has(flag.flagFile) ||
    !PURE_STRIPE_TYPES.has(type)
  );
  return {
    type,
    colors,
    ratios: spec.ratios || null,
    bg: spec.bg || null,
    cross: spec.cross || null,
    fim: spec.fim || null,
    hasEmblem: hasExplicitEmblem,
    emblemAnchorX: typeof spec.emblemAnchorX === 'number' ? spec.emblemAnchorX : 0.5
  };
}

const JSON_ONLY = process.argv.includes('--json-only');
const SKIP_SVG = process.argv.includes('--skip-svg');
let seededCount = 0;
const cleanedCountries = ALL_POLITIES.map((country) => {
  const serializedFlags = country.flags.map((flag) => {
    const outPath = path.join(FLAGS_DIR, flag.flagFile);
    if (!SKIP_SVG && (!JSON_ONLY || !fs.existsSync(outPath))) {
      const svgContent = buildSeedFlagSvg(flag.seedSpec);
      fs.writeFileSync(outPath, svgContent, 'utf8');
    }
    seededCount++;

    const { seedSpec, ...publicFlag } = flag;
    publicFlag.svgUrl = `assets/flags/${flag.flagFile}`;
    publicFlag.layout = buildPublicLayout(flag);
    if (!publicFlag.layout.hasEmblem && fs.existsSync(outPath)) {
      const existingSvg = fs.readFileSync(outPath, 'utf8');
      const pathCount = (existingSvg.match(/<path\b/gi) || []).length;
      const hasComplexShapes = /<(circle|ellipse|polygon|polyline|use|text|image)\b/i.test(existingSvg);
      if (hasComplexShapes || pathCount > 4) {
        console.warn(`[layout check] Potential emblem in ${flag.flagFile} (${country.code}): paths=${pathCount}, complex=${hasComplexShapes}`);
      }
    }
    return publicFlag;
  });

  return {
    code: country.code,
    name: country.name,
    region: country.region,
    defaultCapital: country.defaultCapital,
    ...(country.microstateCoords ? { microstateCoords: country.microstateCoords } : {}),
    flags: serializedFlags
  };
});

const snapshotYears = [
  500, 600, 700, 800, 900, 1000, 1100, 1200, 1300, 1400, 1492,
  1500, 1530, 1600, 1648, 1650, 1700, 1715, 1783, 1800, 1815, 1880,
  1900, 1914, 1920, 1930, 1938, 1945, 1960, 1994, 2000, 2010
];

const bookmarks = [
  { id: 'medieval-1200', year: 1200, label: 'Medieval / 1200', description: 'High Middle Ages: Holy Roman Empire, Capetian France, Plantagenet England, Kievan Rus, Crown of Aragon, Venice.' },
  { id: 'renaissance-1492', year: 1492, label: '1492', description: 'Age of Discovery: Castile & Aragon unite, Grand Duchy of Lithuania, Ottoman Balkans, Tudor England.' },
  { id: 'westphalia-1648', year: 1648, label: 'Westphalia / 1648', description: 'Peace of Westphalia: Bourbon France, Dutch Republic, Polish–Lithuanian Commonwealth, Swedish Empire, Habsburg Monarchy.' },
  { id: 'treaty-1783', year: 1783, label: '1783', description: 'Enlightenment Europe: Great Britain, Spanish Empire, Prussian rise, Habsburg Austria, Russian Empire.' },
  { id: 'vienna-1815', year: 1815, label: 'Vienna / 1815', description: 'Post-Napoleonic Congress of Vienna: Bourbon Restoration, Austrian Empire, UK Union Jack, German Confederation.' },
  { id: 'revolutions-1848', year: 1848, label: '1848 Revolutions', description: 'Spring of Nations: German Frankfurt Schwarz-Rot-Gold, Risorgimento Savoy Tricolore, Hungarian & Croatian banners.' },
  { id: 'ww1-1914', year: 1914, label: 'WWI / 1914', description: 'Clash of Empires: German Empire, Austria-Hungary, Russian Empire, Ottoman Empire, Triple Entente.' },
  { id: 'interwar-1938', year: 1938, label: 'Interwar / 1938', description: 'Eve of WWII: Interwar Poland, Czechoslovakia, Kingdom of Yugoslavia, Baltic Republics, Soviet Union.' },
  { id: 'coldwar-1960', year: 1960, label: 'Cold War / 1960', description: 'Iron Curtain: West & East Germany, USSR & Warsaw Pact socialist republics vs Western democracies.' },
  { id: 'postsoviet-1992', year: 1992, label: 'Post-Soviet / 1992', description: 'Post-Soviet transition: Restored flags of Ukraine, Belarus, Baltics, Croatia, Slovenia, Moldova, Russia.' },
  { id: 'modern-2026', year: 2026, label: 'Modern / 2026', description: 'Contemporary sovereign states and microstates across 21st-century Europe.' }
];

const comparisonPresets = [
  {
    id: 'french-evolution',
    title: 'French Regime Evolution',
    description: 'From Capetian Oriflamme and Bourbon Fleurs-de-Lis to Revolutionary Tricolour and Free France.',
    flagIds: ['fra_oriflamme_500', 'fra_bourbon_1643', 'fra_tricolour_1794', 'fra_free_1940']
  },
  {
    id: 'german-evolution',
    title: 'German Sovereignty Shifts',
    description: 'Holy Roman Reichsadler, 1848 Democratic Gold, Imperial Black-White-Red, and DDR.',
    flagIds: ['deu_hre_500', 'deu_1848', 'deu_empire_1867', 'ddr_1949']
  },
  {
    id: 'russian-evolution',
    title: 'Muscovy to RSFSR & Federation',
    description: 'Tsar of Muscovy, Peter the Great’s Tricolour, Old RSFSR (1922), and Blue-Stripe RSFSR (1954).',
    flagIds: ['rus_muscovy_500', 'rus_empire_1693', 'rus_rsfsr_1918', 'rus_rsfsr_1954']
  },
  {
    id: 'baltic-nordic',
    title: 'Nordic & Baltic Crosses',
    description: 'Dannebrog of Denmark, Vasa Sweden, Siniristilippu Finland, and Estonia’s triband.',
    flagIds: ['dnk_dannebrog_500', 'swe_vasa_500', 'fin_modern_1918', 'est_modern_1990']
  }
];

const payload = {
  meta: {
    title: 'Vexilla Europae — Complete European Historical Flag Atlas',
    minYear: 500,
    maxYear: 2026,
    defaultYear: 1914,
    geojsonSource: 'https://cdn.jsdelivr.net/gh/aourednik/historical-basemaps@master/geojson/world_{year}.geojson',
    totalCountries: cleanedCountries.length,
    totalFlags: seededCount
  },
  snapshotYears,
  bookmarks,
  comparisonPresets,
  countries: cleanedCountries
};

const jsonString = JSON.stringify(payload, null, 2);
fs.writeFileSync(path.join(DATA_DIR, 'europeFlagsTimeline.json'), jsonString, 'utf8');
fs.writeFileSync(
  path.join(DATA_DIR, 'europeFlagsTimeline.js'),
  `window.EUROPE_FLAGS_TIMELINE_DATA = ${jsonString};\n`,
  'utf8'
);

console.log(`Generated ${cleanedCountries.length} European polities and ${seededCount} flag entries (JSON + JS bundle).`);
