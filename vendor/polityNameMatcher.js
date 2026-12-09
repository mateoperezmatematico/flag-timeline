/**
 * Browser & Node UMD Fuzzy/Alias Polity Matcher (compiled runtime companion to src/polityNameMatcher.ts)
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.PolityNameMatcher = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const NEUTRAL_TERRITORY_FILL = '#2A2F3A';

  const PREFIX_PATTERNS = [
    /^(the\s+)?(united\s+)?kingdom\s+of\s+/i,
    /^(the\s+)?grand\s+duchy\s+of\s+/i,
    /^(the\s+)?archduchy\s+of\s+/i,
    /^(the\s+)?principality\s+of\s+/i,
    /^(the\s+)?republic\s+of\s+/i,
    /^(the\s+)?empire\s+of\s+/i,
    /^(the\s+)?duchy\s+of\s+/i,
    /^(the\s+)?county\s+of\s+/i,
    /^(the\s+)?electorate\s+of\s+/i,
    /^(the\s+)?margraviate\s+of\s+/i,
    /^(the\s+)?bishopric\s+of\s+/i,
    /^(the\s+)?prince-bishopric\s+of\s+/i,
    /^(the\s+)?free\s+state\s+of\s+/i,
    /^(the\s+)?crown\s+of\s+/i,
    /^(the\s+)?tsardom\s+of\s+/i,
    /^(the\s+)?khanate\s+of\s+/i,
    /^(the\s+)?sultanate\s+of\s+/i,
    /^(the\s+)?state\s+of\s+/i,
    /^(the\s+)?lordship\s+of\s+/i
  ];

  const HISTORICAL_ALIASES = {
    'france': 'FRA',
    'french empire': 'FRA',
    'first french empire': 'FRA',
    'second french empire': 'FRA',
    'french republic': 'FRA',
    'french third republic': 'FRA',
    'free france': 'FRA',
    'vichy france': 'FRA',
    'francia': 'FRA',
    'west francia': 'FRA',
    'frankish empire': 'FRA',
    'carolingian empire': 'FRA',
    'burgundy': 'FRA',
    'burgandy': 'FRA',
    'burgundians': 'FRA',
    'armorica': 'FRA',
    'angevin empire': 'FRA',
    'aquitaine': 'FRA',
    'normandy': 'FRA',
    'brittany': 'FRA',
    'anjou': 'FRA',
    'toulouse': 'FRA',
    'champagne': 'FRA',
    'provence': 'FRA',
    'dauphine': 'FRA',
    'gascony': 'FRA',
    'lorraine': 'FRA',
    'alsace': 'FRA',
    'navarre': 'FRA',
    'corsica': 'FRA',

    'united kingdom': 'GBR',
    'united kingdom of great britain and ireland': 'GBR',
    'united kingdom of great britain and northern ireland': 'GBR',
    'great britain': 'GBR',
    'british empire': 'GBR',
    'england': 'GBR',
    'anglo-saxons': 'GBR',
    'anglo saxons': 'GBR',
    'kent': 'GBR',
    'wales': 'GBR',
    'welsh': 'GBR',
    'celtic kingdoms': 'GBR',
    'wessex': 'GBR',
    'mercia': 'GBR',
    'northumbria': 'GBR',
    'northern ireland': 'GBR',
    'commonwealth of england': 'GBR',
    'scotland': 'SCO',
    'picts': 'SCO',
    'scots': 'SCO',
    'ireland': 'IRL',
    'irlanda': 'IRL',
    'irish free state': 'IRL',
    'munster': 'IRL',
    'connacht': 'IRL',
    'leinster': 'IRL',
    'ulster': 'IRL',

    'belgium': 'BEL',
    'united belgian states': 'BEL',
    'united states of belgium': 'BEL',
    'flanders': 'BEL',
    'brabant': 'BEL',
    'spanish netherlands': 'BEL',
    'austrian netherlands': 'BEL',
    'netherlands': 'NLD',
    'dutch republic': 'NLD',
    'united provinces': 'NLD',
    'batavian republic': 'NLD',
    'holland': 'NLD',
    'frisia': 'NLD',
    'luxembourg': 'LUX',
    'luxemburg': 'LUX',
    'monaco': 'MCO',

    'spain': 'ESP',
    'spanish empire': 'ESP',
    'castile': 'ESP',
    'castilla': 'ESP',
    'castile and leon': 'ESP',
    'leon': 'ESP',
    'galicia': 'ESP',
    'asturias': 'ESP',
    'basques': 'ESP',
    'visigothic kingdom': 'ESP',
    'visigoths': 'ESP',
    'granada': 'ESP',
    'cordoba': 'CRD',
    'emirate of cordoba': 'CRD',
    'caliphate of cordoba': 'CRD',
    'al-andalus': 'CRD',
    'al andalus': 'CRD',
    'almohad': 'CRD',
    'almohad caliphate': 'CRD',
    'almoravid': 'CRD',
    'aragon': 'ARA',
    'catalonia': 'ARA',
    'valencia': 'ARA',
    'portugal': 'PRT',
    'portugal and the algarves': 'PRT',
    'suebi': 'PRT',
    'andorra': 'AND',

    'italy': 'ITA',
    'ostrogoths': 'ITA',
    'lombard duchies': 'ITA',
    'duchy of benevento': 'ITA',
    'benevento': 'ITA',
    'pontremoli': 'ITA',
    'fivizzano': 'ITA',
    'massa': 'ITA',
    'lombardy': 'ITA',
    'milan': 'ITA',
    'genoa': 'ITA',
    'florence': 'ITA',
    'tuscany': 'ITA',
    'lucca': 'ITA',
    'modena': 'ITA',
    'parma': 'ITA',
    'mantua': 'ITA',
    'ferrara': 'ITA',
    'cisalpine republic': 'ITA',
    'venice': 'VEN',
    'venetia': 'VEN',
    'turkish cypriot-administered area': 'TUR',
    'turkish cypriot administered area': 'TUR',
    'sardinia': 'SAR',
    'piedmont sardinia': 'SAR',
    'piedmont-sardinia': 'SAR',
    'savoy': 'SAR',
    'two sicilies': 'SIC',
    'the two sicilies': 'SIC',
    'naples': 'SIC',
    'sicily': 'SIC',
    'papal states': 'PAP',
    'patrimony of saint peter': 'PAP',
    'states of the church': 'PAP',
    'vatican': 'VAT',
    'vatican city': 'VAT',
    'holy see': 'VAT',
    'san marino': 'SMR',
    'malta': 'MLT',
    'knights hospitaller': 'MLT',
    'order of malta': 'MLT',
    'greece': 'GRC',
    'athens': 'GRC',
    'morea': 'GRC',
    'achaea': 'GRC',
    'epirus': 'GRC',
    'cyprus': 'CYP',

    'germany': 'DEU',
    'german empire': 'DEU',
    'german reich': 'DEU',
    'weimar republic': 'DEU',
    'west germany': 'DEU',
    'federal republic of germany': 'DEU',
    'holy roman empire': 'DEU',
    'east francia': 'DEU',
    'german confederation': 'DEU',
    'north german confederation': 'DEU',
    'confederation of the rhine': 'DEU',
    'bavaria': 'DEU',
    'saxony': 'DEU',
    'hanover': 'DEU',
    'wurttemberg': 'DEU',
    'baden': 'DEU',
    'hesse': 'DEU',
    'palatinate': 'DEU',
    'mecklenburg': 'DEU',
    'brunswick': 'DEU',
    'westphalia': 'DEU',
    'cologne': 'DEU',
    'mainz': 'DEU',
    'trier': 'DEU',
    'thuringia': 'DEU',
    'turingians': 'DEU',
    'oldenburg': 'DEU',
    'anhalt': 'DEU',
    'bremen': 'DEU',
    'hamburg': 'DEU',
    'lubeck': 'DEU',
    'waldeck': 'DEU',
    'lippe-detmold': 'DEU',
    'lippe detmold': 'DEU',
    'cuxhaven': 'DEU',
    'schaumburg-lippe': 'DEU',
    'schaumburg lippe': 'DEU',
    'nassau': 'DEU',
    'wetzlar': 'DEU',
    'swabia': 'DEU',
    'franconia': 'DEU',
    'holstein': 'DEU',
    'schleswig': 'DEU',
    'pomerania': 'DEU',
    'prussia': 'PRU',
    'hohenzollern': 'PRU',
    'brandenburg': 'PRU',
    'brandenburg prussia': 'PRU',
    'brandenburg-prussia': 'PRU',
    'east prussia': 'PRU',
    'east germany': 'DDR',
    'german democratic republic': 'DDR',

    'austria': 'AUT',
    'austrian empire': 'AUT',
    'austria hungary': 'AUT',
    'austria-hungary': 'AUT',
    'austro hungarian empire': 'AUT',
    'austro-hungarian empire': 'AUT',
    'habsburg monarchy': 'AUT',
    'habsburg': 'AUT',
    'styria': 'AUT',
    'tyrol': 'AUT',
    'salzburg': 'AUT',
    'switzerland': 'CHE',
    'swiss confederacy': 'CHE',
    'old swiss confederacy': 'CHE',
    'republic of the seven zenden': 'CHE',
    'seven zenden': 'CHE',
    'geneva': 'CHE',
    'helvetic republic': 'CHE',
    'liechtenstein': 'LIE',

    'poland': 'POL',
    'republic of krakow': 'POL',
    'free city of krakow': 'POL',
    'krakow': 'POL',
    'polish lithuanian commonwealth': 'POL',
    'polish-lithuanian commonwealth': 'POL',
    'poland lithuania': 'POL',
    'poland-lithuania': 'POL',
    'warsaw': 'POL',
    'congress poland': 'POL',
    'mazovia': 'POL',
    'lesser poland': 'POL',
    'greater poland': 'POL',
    'czechia': 'CZE',
    'czechs': 'CZE',
    'czech republic': 'CZE',
    'czechoslovakia': 'CZE',
    'bohemia': 'CZE',
    'moravia': 'CZE',
    'protectorate of bohemia and moravia': 'CZE',
    'slovakia': 'SVK',
    'slovak republic': 'SVK',
    'nitra': 'SVK',
    'hungary': 'HUN',
    'magyars': 'HUN',
    'avars': 'HUN',
    'transylvania': 'HUN',

    'denmark': 'DNK',
    'danes': 'DNK',
    'greenland': 'GRL',
    'denmark norway': 'DNK',
    'denmark-norway': 'DNK',
    'kalmar union': 'DNK',
    'norway': 'NOR',
    'northmen': 'NOR',
    'sweden': 'SWE',
    'swedes and goths': 'SWE',
    'swedish empire': 'SWE',
    'sweden norway': 'SWE',
    'sweden-norway': 'SWE',
    'finland': 'FIN',
    'finns': 'FIN',
    'suomi': 'FIN',
    'suom': 'FIN',
    'karelians': 'FIN',
    'osterland': 'FIN',
    'iceland': 'ISL',
    'icelandic commonwealth': 'ISL',
    'estonia': 'EST',
    'ests': 'EST',
    'chuds': 'EST',
    'estonian ssr': 'EST',
    'latvia': 'LVA',
    'kurs': 'LVA',
    'latvian ssr': 'LVA',
    'courland': 'LVA',
    'lithuania': 'LTU',
    'baltic tribes': 'LTU',
    'lithuanian ssr': 'LTU',
    'samogitia': 'LTU',
    'teutonic order': 'TEU',
    'teutonic knights': 'TEU',
    'livonian order': 'TEU',
    'livonia': 'TEU',
    'terra mariana': 'TEU',

    'russia': 'RUS',
    'russian empire': 'RUS',
    'russian federation': 'RUS',
    'russian sfsr': 'RUS',
    'rsfsr': 'RUS',
    'muscovy': 'RUS',
    'moscow': 'RUS',
    'novgorod': 'RUS',
    'vladimir suzdal': 'RUS',
    'vladimir-suzdal': 'RUS',
    'tver': 'RUS',
    'ryazan': 'RUS',
    'pskov': 'RUS',
    'ussr': 'RUS',
    'soviet union': 'RUS',
    'union of soviet socialist republics': 'RUS',
    'soviet russia': 'RUS',
    'rus khaganate': 'RUS',
    "rus' khaganate": 'RUS',
    'white horde': 'RUS',
    'volga bulgars': 'RUS',
    'kimek-kipchak khaganate': 'RUS',
    'kimek kipchak khaganate': 'RUS',
    'khazars': 'RUS',

    'ukraine': 'UKR',
    'ukrainian ssr': 'UKR',
    'kievan rus': 'UKR',
    'kyivan rus': 'UKR',
    'other rus principalities': 'UKR',
    'cuman khanates': 'UKR',
    'peshemegs': 'UKR',
    'pechenegs': 'UKR',
    'kiev': 'UKR',
    'kyiv': 'UKR',
    'ruthenia': 'UKR',
    'galicia volhynia': 'UKR',
    'galicia-volhynia': 'UKR',
    'cossack hetmanate': 'UKR',
    'zaporozhia': 'UKR',
    'zaporozhian sich': 'UKR',
    'belarus': 'BLR',
    'byelarus': 'BLR',
    'byelorussia': 'BLR',
    'byelorussian ssr': 'BLR',
    'polotsk': 'BLR',
    'georgia': 'GEO',
    'kingdom of georgia': 'GEO',
    'georgian ssr': 'GEO',
    'armenia': 'ARM',
    'armenian ssr': 'ARM',
    'azerbaijan': 'AZE',
    'azerbaijan ssr': 'AZE',
    'kosovo': 'XKX',
    'moldova': 'MDA',
    'moldavia': 'MDA',
    'moldavian ssr': 'MDA',
    'bessarabia': 'MDA',
    'romania': 'ROU',
    'rumania': 'ROU',
    'wallachia': 'ROU',
    'bulgaria': 'BGR',
    'bulgars': 'BGR',
    'bulgar khanate': 'BGR',
    'second bulgarian empire': 'BGR',
    'serbia': 'SRB',
    'rascia': 'SRB',
    'yugoslavia': 'SRB',
    'kingdom of serbs croats and slovenes': 'SRB',
    'serbia and montenegro': 'SRB',
    'montenegro': 'MNE',
    'zeta': 'MNE',
    'bosnia': 'BIH',
    'bosnia and herzegovina': 'BIH',
    'bosnia herzegovina': 'BIH',
    'croatia': 'HRV',
    'croatia slavonia': 'HRV',
    'croatia-slavonia': 'HRV',
    'dalmatia': 'HRV',
    'ragusa': 'HRV',
    'dubrovnik': 'HRV',
    'slovenia': 'SVN',
    'carniola': 'SVN',
    'carinthia': 'SVN',
    'albania': 'ALB',
    'arbanon': 'ALB',
    'north macedonia': 'MKD',
    'macedonia': 'MKD',

    'turkey': 'TUR',
    'ottoman empire': 'TUR',
    'ottoman sultanate': 'TUR',
    'ottoman': 'TUR',
    'ottomans': 'TUR',
    'byzantine empire': 'TUR',
    'byzantium': 'TUR',
    'eastern roman empire': 'TUR',
    'nicaea': 'TUR',
    'trebizond': 'TUR',
    'seljuk': 'TUR',
    'rum': 'TUR',

    'golden horde': 'GLD',
    'crimean khanate': 'GLD',
    'crimea': 'GLD',
    'kipchaks': 'GLD',
    'cumans': 'GLD',
    'kazan': 'GLD',
    'astrakhan': 'GLD',
    'nogai': 'GLD',

    'slavonic tribes': 'POL',
    'shirvan': 'AZE',
    'arran': 'AZE',

    'algeria': 'DZA',
    'algiers': 'DZA',
    'french algeria': 'DZA',
    'regency of algiers': 'DZA',
    'zayyanid caliphate': 'DZA',
    'morocco': 'MAR',
    'spanish morocco': 'MAR',
    'french morocco': 'MAR',
    'idrisid caliphate': 'MAR',
    'wattasid caliphate': 'MAR',
    'tunisia': 'TUN',
    'tunis': 'TUN',
    'french tunisia': 'TUN',
    'aghlabid emirate': 'TUN',
    'hafsid caliphate': 'TUN',
    'libya': 'LBY',
    'tripolitania': 'LBY',
    'cyrenaica': 'LBY',
    'italian libya': 'LBY',
    'egypt': 'EGY',
    'fatimid caliphate': 'EGY',
    'mamluke sultanate': 'EGY',
    'syria': 'SYR',
    'french mandate for syria': 'SYR',
    'lebanon': 'LBN',
    'greater lebanon': 'LBN',
    'israel': 'PAL',
    'palestine': 'PAL',
    'palestine mandate': 'PAL',
    'mandatory palestine': 'PAL',
    'british raj': 'IND',
    'british india': 'IND',
    'india': 'IND',
    'indian empire': 'IND'
  };

  const SORTED_ALIASES = Object.entries(HISTORICAL_ALIASES).sort(
    (a, b) => b[0].length - a[0].length
  );

  function normalizePolityName(raw) {
    let clean = String(raw || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/\([^)]*\)/g, ' ')
      .replace(/['’`]/g, '')
      .replace(/[^a-z0-9\s-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    for (let i = 0; i < PREFIX_PATTERNS.length; i++) {
      clean = clean.replace(PREFIX_PATTERNS[i], '').trim();
    }
    return clean;
  }

  function diceSimilarity(a, b) {
    if (a === b) return 1;
    if (a.length < 2 || b.length < 2) return 0;
    const bigramsA = new Map();
    for (let i = 0; i < a.length - 1; i++) {
      const bg = a.slice(i, i + 2);
      bigramsA.set(bg, (bigramsA.get(bg) || 0) + 1);
    }
    let matches = 0;
    for (let i = 0; i < b.length - 1; i++) {
      const bg = b.slice(i, i + 2);
      const count = bigramsA.get(bg) || 0;
      if (count > 0) {
        bigramsA.set(bg, count - 1);
        matches++;
      }
    }
    return (2 * matches) / (a.length + b.length - 2);
  }

  function resolvePolityCode(rawName) {
    if (!rawName) return null;
    const trimmed = String(rawName).trim().toLowerCase();
    if (HISTORICAL_ALIASES[trimmed]) return HISTORICAL_ALIASES[trimmed];

    const normalized = normalizePolityName(rawName);
    if (!normalized) return null;
    if (HISTORICAL_ALIASES[normalized]) return HISTORICAL_ALIASES[normalized];

    for (let i = 0; i < SORTED_ALIASES.length; i++) {
      const [alias, code] = SORTED_ALIASES[i];
      if (alias.length >= 4) {
        const escaped = alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const rx = new RegExp(`(^|[\\s-])${escaped}($|[\\s-])`);
        if (rx.test(normalized)) return code;
      }
    }

    let bestScore = 0;
    let bestCode = null;
    for (let i = 0; i < SORTED_ALIASES.length; i++) {
      const [alias, code] = SORTED_ALIASES[i];
      const score = diceSimilarity(normalized, alias);
      if (score > bestScore) {
        bestScore = score;
        bestCode = code;
      }
    }
    return bestScore >= 0.78 ? bestCode : null;
  }

  const USSR_TERMS = new Set(['ussr', 'soviet union', 'union of soviet socialist republics']);

  function isUssrField(raw) {
    if (!raw) return false;
    const clean = normalizePolityName(raw);
    return USSR_TERMS.has(clean) || USSR_TERMS.has(String(raw).trim().toLowerCase());
  }

  function matchGeoFeature(props, territoryMode) {
    const p = props || {};
    const mode = territoryMode || 'lineage';
    const byName = resolvePolityCode(p.NAME);
    const bySubject = resolvePolityCode(p.SUBJECTO);
    const byPartOf = resolvePolityCode(p.PARTOF);

    const isSubject = Boolean((bySubject || byPartOf) && byName && (bySubject || byPartOf) !== byName);
    let code = null;
    let sourceField = null;

    if (mode === 'imperial') {
      if (isUssrField(p.SUBJECTO)) { code = 'SUN'; sourceField = 'SUBJECTO'; }
      else if (isUssrField(p.PARTOF)) { code = 'SUN'; sourceField = 'PARTOF'; }
      else if (isUssrField(p.NAME)) { code = 'SUN'; sourceField = 'NAME'; }
      else if (bySubject) { code = bySubject; sourceField = 'SUBJECTO'; }
      else if (byPartOf) { code = byPartOf; sourceField = 'PARTOF'; }
      else if (byName) { code = byName; sourceField = 'NAME'; }
    } else {
      if (byName) { code = byName; sourceField = 'NAME'; }
      else if (bySubject) { code = bySubject; sourceField = 'SUBJECTO'; }
      else if (byPartOf) { code = byPartOf; sourceField = 'PARTOF'; }
    }

    return {
      matched: Boolean(code),
      code,
      sourceField,
      isSubject,
      fallbackFill: NEUTRAL_TERRITORY_FILL,
      rawLabel: p.NAME || p.SUBJECTO || p.PARTOF || 'Transitional Territory'
    };
  }

  return {
    NEUTRAL_TERRITORY_FILL,
    HISTORICAL_ALIASES,
    normalizePolityName,
    resolvePolityCode,
    matchGeoFeature
  };
});
