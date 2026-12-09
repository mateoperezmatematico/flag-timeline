const crypto = require('crypto');

function commonsUrl(filename) {
  const normalized = filename.replace(/ /g, '_');
  const hash = crypto.createHash('md5').update(normalized, 'utf8').digest('hex');
  const encoded = normalized.replace(/[^A-Za-z0-9_.(),-]/g, (c) => encodeURIComponent(c));
  return `https://upload.wikimedia.org/wikipedia/commons/${hash[0]}/${hash.slice(0, 2)}/${encoded}`;
}

function f(id, flagFile, startYear, endYear, regimeName, shortName, governmentType, capital, aspectRatio, colors, commonsFile, symbolism, whyChanged, seedSpec) {
  return {
    id,
    flagFile,
    startYear,
    endYear,
    regimeName,
    shortName,
    governmentType,
    capital,
    aspectRatio,
    colors,
    commonsFile,
    svgUrl: `assets/flags/${flagFile}`,
    wikimediaUrl: commonsUrl(commonsFile),
    commonsPageUrl: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(commonsFile)}`,
    symbolism,
    whyChanged,
    seedSpec
  };
}

const CENTRAL_NORTH_EAST = [
  {
    code: 'DEU',
    name: 'Germany (HRE / Reich / FRG)',
    region: 'Central',
    defaultCapital: 'Berlin',
    flags: [
      f('deu_hre_500', 'de_1400.svg', 500, 1806, 'East Francia & Holy Roman Empire (Reichsadler)', 'Holy Roman Empire', 'Empire', 'Regensburg / Vienna', '3:2', ['#FCD116', '#111111', '#C8102E'], 'Banner_of_the_Holy_Roman_Emperor_with_haloes_(1430-1806).svg', 'Imperial black double-headed eagle with golden haloes on gold.', 'Emblem of Roman-German imperial dignity until Napoleon dissolved the HRE in 1806.', { type: 'solid', bg: '#FCD116', centerDisk: '#111111', diskR: 44 }),
      f('deu_confed_1807', 'de_1815.svg', 1807, 1847, 'German Confederation & Pre-1848 Principalities', 'German Confederation', 'Confederation', 'Frankfurt', '3:2', ['#111111', '#DD0000', '#FFCE00'], 'Flag_of_the_German_Confederation_(war).svg', 'Black-red-gold emerging from Napoleonic wars of liberation.', 'Succeeded the dissolved HRE at the 1815 Congress of Vienna.', { type: 'h3', colors: ['#111111', '#DD0000', '#FFCE00'], emblemColor: '#FCD116', emblemAnchorX: 0.25 }),
      f('deu_1848', 'de_1848.svg', 1848, 1866, '1848 Frankfurt Parliament (Schwarz-Rot-Gold)', '1848 German Reich', 'Federation', 'Frankfurt', '3:2', ['#000000', '#DD0000', '#FFCE00'], 'Flag_of_Germany.svg', 'Black, red, and gold democratic banner.', 'Proclaimed by the 1848 March Revolution Frankfurt Parliament.', { type: 'h3', colors: ['#000000', '#DD0000', '#FFCE00'] }),
      f('deu_empire_1867', 'de_1871.svg', 1867, 1918, 'North German Confederation & German Empire', 'German Empire', 'Empire', 'Berlin', '3:2', ['#000000', '#FFFFFF', '#DD0000'], 'Flag_of_the_German_Empire.svg', 'Prussian black-white combined with Hanseatic red-white.', 'Bismarck unified Germany under Prussian leadership in 1867–1871.', { type: 'h3', colors: ['#000000', '#FFFFFF', '#DD0000'] }),
      f('deu_weimar_1919', 'de_1919.svg', 1919, 1932, 'Weimar Republic', 'Weimar Republic', 'Republic', 'Berlin', '5:3', ['#000000', '#DD0000', '#FFCE00'], 'Flag_of_Germany.svg', 'Restored democratic 1848 black-red-gold tricolour.', 'Adopted by the 1919 Weimar Constitution after WWI.', { type: 'h3', w: 320, h: 192, colors: ['#000000', '#DD0000', '#FFCE00'] }),
      f('deu_reich_1933', 'de_1935.svg', 1933, 1945, 'German Reich (1933–1945)', 'German Reich', 'Dictatorship', 'Berlin', '5:3', ['#000000', '#FFFFFF', '#DD0000'], 'Flag_of_Germany_(1933–1935).svg', 'Imperial black-white-red reinstated alongside regime standards.', 'Abolished Weimar black-red-gold until Allied victory in May 1945.', { type: 'h3', w: 320, h: 192, colors: ['#000000', '#FFFFFF', '#DD0000'] }),
      f('deu_modern_1946', 'de_1949.svg', 1946, 2026, 'Federal Republic of Germany', 'Germany', 'Federation', 'Bonn / Berlin', '5:3', ['#000000', '#DD0000', '#FFCE00'], 'Flag_of_Germany.svg', 'Constitutional black, red, and gold tricolour.', 'Adopted by West Germany in 1949 and kept upon 1990 reunification.', { type: 'h3', w: 320, h: 192, colors: ['#000000', '#DD0000', '#FFCE00'] })
    ]
  },
  {
    code: 'PRU',
    name: 'Kingdom of Prussia',
    region: 'Central',
    defaultCapital: 'Berlin / Königsberg',
    flags: [
      f('pru_eagle_500', 'de_prussia.svg', 500, 1918, 'Duchy & Kingdom of Prussia', 'Prussia', 'Monarchy', 'Königsberg / Berlin', '3:2', ['#111111', '#FFFFFF'], 'Flag_of_Prussia_(1892-1918).svg', 'Teutonic black and white bearing the crowned Prussian Black Eagle.', 'Rose from the Duchy of Prussia to unify the German Empire in 1871.', { type: 'h3', colors: ['#111111', '#FFFFFF', '#111111'], ratios: [1, 4, 1], emblemColor: '#111111' })
    ]
  },
  {
    code: 'DDR',
    name: 'East Germany (DDR)',
    region: 'Central',
    defaultCapital: 'East Berlin',
    flags: [
      f('ddr_1949', 'de_ddr_1959.svg', 1949, 1990, 'German Democratic Republic', 'East Germany', 'Socialist', 'East Berlin', '5:3', ['#000000', '#DD0000', '#FFCE00'], 'Flag_of_East_Germany.svg', 'Black-red-gold with hammer, compass, and rye wreath.', 'Distinguished East Germany during Cold War division until 1990.', { type: 'h3', w: 320, h: 192, colors: ['#000000', '#DD0000', '#FFCE00'], emblemColor: '#FCD116' })
    ]
  },
  {
    code: 'AUT',
    name: 'Austria (Habsburg)',
    region: 'Central',
    defaultCapital: 'Vienna',
    flags: [
      f('aut_babenberg_500', 'at_1230.svg', 500, 1803, 'Archduchy of Austria (Bindenschild)', 'Austria', 'Monarchy', 'Vienna', '3:2', ['#ED2939', '#FFFFFF'], 'Flag_of_Austria.svg', 'Red-white-red Babenberg triband documented since 1230.', 'Foundational Habsburg hereditary banner.', { type: 'h3', colors: ['#ED2939', '#FFFFFF', '#ED2939'] }),
      f('aut_empire_1804', 'at_1804.svg', 1804, 1868, 'Austrian Empire (Habsburg Black-Gold)', 'Austrian Empire', 'Empire', 'Vienna', '3:2', ['#111111', '#FFCC00'], 'Flag_of_the_Habsburg_Monarchy.svg', 'Imperial black over gold bicolour.', 'Proclaimed in 1804 as hereditary Habsburg Empire.', { type: 'h2', colors: ['#111111', '#FFCC00'] }),
      f('aut_hungary_1869', 'at_1869.svg', 1869, 1918, 'Austria-Hungary (Dual Monarchy)', 'Austria-Hungary', 'Empire', 'Vienna / Budapest', '3:2', ['#ED2939', '#FFFFFF', '#00843D'], 'Ensign_of_Austro-Hungarian_civil_fleet_(1869-1918).svg', 'Combines Austrian and Hungarian stripes with dual crowned shields.', 'Created after the 1867 Austro-Hungarian Compromise.', { type: 'h3', colors: ['#ED2939', '#FFFFFF', '#00843D'], emblemColor: '#ED2939' }),
      f('aut_republic_1919', 'at_1919.svg', 1919, 2026, 'Republic of Austria', 'Austria', 'Republic', 'Vienna', '3:2', ['#ED2939', '#FFFFFF'], 'Flag_of_Austria.svg', 'Classic red-white-red Bindenschild restored.', 'Reverted to 13th-century Babenberg triband after 1918.', { type: 'h3', colors: ['#ED2939', '#FFFFFF', '#ED2939'] })
    ]
  },
  {
    code: 'CHE',
    name: 'Switzerland',
    region: 'Central',
    defaultCapital: 'Bern',
    flags: [
      f('che_schwyz_500', 'ch_1315.svg', 500, 1797, 'Old Swiss Confederacy', 'Swiss Confederacy', 'Confederation', 'Zurich / Lucerne', '1:1', ['#D52B1E', '#FFFFFF'], 'Flag_of_Canton_of_Schwyz.svg', 'Crimson banner with white canton crosslet.', 'United Alpine cantons from 1291 to 1798.', { type: 'solid', w: 220, h: 220, bg: '#D52B1E', cantonBox: '#FFFFFF' }),
      f('che_helvetic_1798', 'ch_1798.svg', 1798, 1814, 'Helvetic Republic', 'Helvetic Republic', 'Republic', 'Aarau / Bern', '3:2', ['#169B62', '#D52B1E', '#FCD116'], 'Flag_of_the_Helvetic_Republic_(French).svg', 'Green, red, and yellow sister-republic tricolour.', 'Imposed under French revolutionary occupation.', { type: 'h3', colors: ['#169B62', '#D52B1E', '#FCD116'] }),
      f('che_modern_1815', 'ch_1848.svg', 1815, 2026, 'Swiss Confederation', 'Switzerland', 'Federation', 'Bern', '1:1', ['#FF0000', '#FFFFFF'], 'Flag_of_Switzerland.svg', 'Square crimson field with equilateral white couped cross.', 'Standardized in 1840–1848 after Swiss neutrality was restored.', { type: 'cross', w: 220, h: 220, bg: '#DA291C', cross: '#FFFFFF', couped: true })
    ]
  },
  {
    code: 'LIE',
    name: 'Liechtenstein',
    region: 'Central',
    defaultCapital: 'Vaduz',
    microstateCoords: [9.52, 47.14],
    flags: [
      f('lie_principality_500', 'li_1937.svg', 500, 2026, 'Principality of Liechtenstein', 'Liechtenstein', 'Principality', 'Vaduz', '5:3', ['#002B7F', '#CE1126', '#FFD83D'], 'Flag_of_Liechtenstein.svg', 'Royal blue and crimson bearing the golden Princely Crown.', 'Added the gold crown in 1937 to distinguish it from Haiti.', { type: 'h2', w: 320, h: 192, colors: ['#002B7F', '#CE1126'], emblemColor: '#FFD83D' })
    ]
  },
  {
    code: 'POL',
    name: 'Poland',
    region: 'Central',
    defaultCapital: 'Warsaw',
    flags: [
      f('pol_commonwealth_500', 'pl_1569.svg', 500, 1795, 'Kingdom of Poland & Polish–Lithuanian Commonwealth', 'Poland–Lithuania', 'Monarchy', 'Kraków / Warsaw', '3:2', ['#DC143C', '#FFFFFF', '#FCD116'], 'Chorągiew_królewska_króla_Zygmunta_III_Wazy.svg', 'Crimson-white-crimson banner with White Eagle and Vytis.', 'Joined Poland and Lithuania until the 1795 Third Partition.', { type: 'h3', colors: ['#DC143C', '#FFFFFF', '#DC143C'], emblemColor: '#DC143C' }),
      f('pol_warsaw_1796', 'pl_1919.svg', 1796, 1814, 'Polish Legions & Duchy of Warsaw', 'Duchy of Warsaw', 'Duchy', 'Warsaw', '8:5', ['#FFFFFF', '#DC143C'], 'Flag_of_Poland.svg', 'White and crimson national bicolour.', 'Borne by Polish Legions during the Napoleonic era.', { type: 'h2', w: 320, h: 200, colors: ['#FFFFFF', '#DC143C'] }),
      f('pol_congress_1815', 'pl_1815.svg', 1815, 1917, 'Congress Kingdom of Poland (Russian Imperial Union)', 'Congress Poland', 'Colony / Dependency', 'Warsaw', '3:2', ['#FFFFFF', '#0039A6', '#DC143C'], 'Military_ensign_of_Vistula_Flotilla_of_Congress_Poland.svg', 'White banner with blue St. Andrew’s saltire and crimson Polish White Eagle canton.', 'Used in the autonomous Kingdom of Poland established at the 1815 Congress of Vienna under the Russian Emperor.', { type: 'saltire', bg: '#FFFFFF', cross: '#0039A6', emblemColor: '#DC143C' }),
      f('pol_modern_1918', 'pl_1919.svg', 1918, 2026, 'Second & Third Polish Republic', 'Poland', 'Republic', 'Warsaw', '8:5', ['#FFFFFF', '#DC143C'], 'Flag_of_Poland.svg', 'White over crimson bicolour derived from the White Eagle shield.', 'Codified upon the restoration of Polish independence in 1918.', { type: 'h2', w: 320, h: 200, colors: ['#FFFFFF', '#DC143C'] })
    ]
  },
  {
    code: 'CZE',
    name: 'Czechia / Czechoslovakia',
    region: 'Central',
    defaultCapital: 'Prague',
    flags: [
      f('cze_bohemia_500', 'cz_1200.svg', 500, 1917, 'Duchy & Kingdom of Bohemia', 'Bohemia', 'Monarchy', 'Prague', '3:2', ['#FFFFFF', '#D7141A'], 'Flag_of_Bohemia.svg', 'White over red bicolour of the Bohemian Lion.', 'Endured through Holy Roman and Habsburg eras until 1918.', { type: 'h2', colors: ['#FFFFFF', '#D7141A'] }),
      f('cze_modern_1918', 'cz_1920.svg', 1918, 2026, 'Czechoslovakia & Czech Republic', 'Czechia', 'Republic', 'Prague', '3:2', ['#FFFFFF', '#D7141A', '#11457E'], 'Flag_of_the_Czech_Republic.svg', 'Bohemian bicolour distinguished by a blue hoist triangle.', 'Adopted in 1920 and retained by Czechia after 1993.', { type: 'triangle', colors: ['#FFFFFF', '#D7141A', '#11457E'] })
    ]
  },
  {
    code: 'SVK',
    name: 'Slovakia',
    region: 'Central',
    defaultCapital: 'Bratislava',
    flags: [
      f('svk_revival_500', 'sk_1848.svg', 500, 1992, 'Nitra / Slovak Revival & 1939–45 Republic', 'Slovakia (Early)', 'Movement / Republic', 'Bratislava', '3:2', ['#FFFFFF', '#0B4EA2', '#EE1C25'], 'Flag_of_Slovakia_(1939–1945).svg', '1848 white-blue-red Pan-Slavic tricolour.', 'Raised during the 1848 Slovak Uprising.', { type: 'h3', colors: ['#FFFFFF', '#0B4EA2', '#EE1C25'] }),
      f('svk_modern_1993', 'sk_1993.svg', 1993, 2026, 'Slovak Republic', 'Slovakia', 'Republic', 'Bratislava', '3:2', ['#FFFFFF', '#0B4EA2', '#EE1C25'], 'Flag_of_Slovakia.svg', 'Tricolour overlaid with the double cross on three Tatra-Fatra-Mátra peaks.', 'Added coat of arms upon 1993 independence.', { type: 'h3', colors: ['#FFFFFF', '#0B4EA2', '#EE1C25'], emblemColor: '#EE1C25', emblemAnchorX: 0.30 })
    ]
  },
  {
    code: 'HUN',
    name: 'Hungary',
    region: 'Central',
    defaultCapital: 'Budapest',
    flags: [
      f('hun_kingdom_500', 'hu_1896.svg', 500, 1948, 'Kingdom of Hungary (Holy Crown)', 'Kingdom of Hungary', 'Monarchy', 'Buda / Budapest', '3:2', ['#CE2939', '#FFFFFF', '#477050'], 'Flag_of_Hungary_(1896-1915).svg', 'Red-white-green tricolour with St. Stephen’s Crown and arms.', 'Combined Árpád stripes and 1848 revolutionary tricolour.', { type: 'h3', colors: ['#CE2939', '#FFFFFF', '#477050'], emblemColor: '#CE2939' }),
      f('hun_rakosi_1949', 'hu_1949.svg', 1949, 1956, 'Hungarian People’s Republic (1956 Era)', 'Hungary (1949–56)', 'Socialist', 'Budapest', '3:2', ['#CE2939', '#FFFFFF', '#477050'], 'Flag_of_Hungary_(1949-1956).svg', 'Tricolour with Rákosi crest (famously cut out in 1956).', 'Imposed 1949–1956 before the Hungarian Revolution.', { type: 'h3', colors: ['#CE2939', '#FFFFFF', '#477050'], starColor: '#CE2939' }),
      f('hun_modern_1957', 'hu_1957.svg', 1957, 2026, 'Hungary', 'Hungary', 'Republic', 'Budapest', '2:1', ['#CD2A3E', '#FFFFFF', '#436F4D'], 'Flag_of_Hungary.svg', 'Clean red, white, and green horizontal tricolour.', 'Removed the Rákosi crest after 1956; kept post-1989.', { type: 'h3', w: 360, h: 180, colors: ['#CD2A3E', '#FFFFFF', '#436F4D'] })
    ]
  },
  {
    code: 'DNK',
    name: 'Denmark',
    region: 'Northern',
    defaultCapital: 'Copenhagen',
    flags: [
      f('dnk_dannebrog_500', 'dk_1219.svg', 500, 2026, 'Kingdom of Denmark & Kalmar Union (Dannebrog)', 'Denmark', 'Monarchy', 'Copenhagen', '37:28', ['#C8102E', '#FFFFFF'], 'Flag_of_Denmark.svg', 'White Nordic cross on crimson — world’s oldest continuous national flag.', 'Dated traditionally to June 15, 1219; inspired all Nordic crosses.', { type: 'nordic', w: 310, h: 235, bg: '#C8102E', cross: '#FFFFFF' })
    ]
  },
  {
    code: 'NOR',
    name: 'Norway',
    region: 'Northern',
    defaultCapital: 'Oslo',
    flags: [
      f('nor_union_500', 'no_1537.svg', 500, 1820, 'Kingdom of Norway & Denmark–Norway', 'Norway (Union)', 'Monarchy', 'Bergen / Copenhagen', '37:28', ['#C8102E', '#FFFFFF'], 'Flag_of_Denmark.svg', 'Dannebrog flown across Norway during Dano-Norwegian union.', 'Norway shared Denmark’s banner until designing its own cross in 1821.', { type: 'nordic', w: 310, h: 235, bg: '#C8102E', cross: '#FFFFFF' }),
      f('nor_modern_1821', 'no_1821.svg', 1821, 2026, 'Kingdom of Norway', 'Norway', 'Monarchy', 'Oslo', '22:16', ['#BA0C2F', '#FFFFFF', '#00205B'], 'Flag_of_Norway.svg', 'Red, white, and indigo-blue Nordic cross.', 'Designed by Fredrik Meltzer in 1821.', { type: 'nordic', w: 330, h: 240, bg: '#BA0C2F', fim: '#FFFFFF', cross: '#00205B' })
    ]
  },
  {
    code: 'SWE',
    name: 'Sweden',
    region: 'Northern',
    defaultCapital: 'Stockholm',
    flags: [
      f('swe_vasa_500', 'se_1569.svg', 500, 1843, 'Kingdom of Sweden (Vasa & Empire)', 'Sweden', 'Monarchy', 'Stockholm', '8:5', ['#006AA7', '#FECC00'], 'Flag_of_Sweden.svg', 'Golden Nordic cross on royal blue.', 'Adopted after Gustav Vasa’s 1523 independence from the Kalmar Union.', { type: 'nordic', w: 320, h: 200, bg: '#006AA7', cross: '#FECC00' }),
      f('swe_union_1844', 'se_1844.svg', 1844, 1905, 'United Kingdoms of Sweden & Norway', 'Sweden–Norway', 'Monarchy', 'Stockholm', '8:5', ['#006AA7', '#FECC00', '#BA0C2F'], 'Swedish_civil_ensign_(1844–1905).svg', 'Swedish cross with the 1844 union canton ("Herring Salad").', 'Used during personal union with Norway until 1905.', { type: 'nordic', w: 320, h: 200, bg: '#006AA7', cross: '#FECC00' }),
      f('swe_modern_1906', 'se_1906.svg', 1906, 2026, 'Kingdom of Sweden', 'Sweden', 'Monarchy', 'Stockholm', '8:5', ['#006AA7', '#FECC00'], 'Flag_of_Sweden.svg', 'Pure blue and gold Nordic cross.', 'Removed union badge after Norway’s 1905 independence.', { type: 'nordic', w: 320, h: 200, bg: '#006AA7', cross: '#FECC00' })
    ]
  },
  {
    code: 'FIN',
    name: 'Finland',
    region: 'Northern',
    defaultCapital: 'Helsinki',
    flags: [
      f('fin_swedish_500', 'fi_1581.svg', 500, 1808, 'Österland (Swedish Realm)', 'Finland (Swedish)', 'Monarchy', 'Turku', '8:5', ['#006AA7', '#FECC00'], 'Flag_of_Sweden.svg', 'Swedish blue-and-gold cross flown over Finland.', 'Finland formed the eastern half of Sweden until 1809.', { type: 'nordic', w: 320, h: 200, bg: '#006AA7', cross: '#FECC00' }),
      f('fin_russian_1809', 'fi_1809.svg', 1809, 1917, 'Grand Duchy of Finland (Russian Empire)', 'Grand Duchy of Finland', 'Autonomous Duchy', 'Helsinki', '3:2', ['#FFFFFF', '#0039A6', '#D52B1E'], 'Flag_of_Russia.svg', 'Russian imperial tricolour flown over the Grand Duchy.', 'Annexed by Russia as an autonomous Grand Duchy in 1809.', { type: 'h3', colors: ['#FFFFFF', '#0039A6', '#D52B1E'] }),
      f('fin_modern_1918', 'fi_1918.svg', 1918, 2026, 'Republic of Finland', 'Finland', 'Republic', 'Helsinki', '18:11', ['#FFFFFF', '#002F6C'], 'Flag_of_Finland.svg', 'Sea-blue Nordic cross on pure white (lakes and snow).', 'Adopted in May 1918 after Finnish independence.', { type: 'nordic', w: 324, h: 198, bg: '#FFFFFF', cross: '#002F6C' })
    ]
  },
  {
    code: 'ISL',
    name: 'Iceland',
    region: 'Northern',
    defaultCapital: 'Reykjavík',
    flags: [
      f('isl_early_500', 'is_1897.svg', 500, 1914, 'Icelandic Commonwealth & Hvítbláinn', 'Iceland (Early)', 'Commonwealth', 'Reykjavík', '3:2', ['#003897', '#FFFFFF'], 'Hvítbláinn.svg', 'Blue and white Nordic cross of Icelandic autonomy.', 'Precursor to the 1915 national flag.', { type: 'nordic', bg: '#003897', cross: '#FFFFFF' }),
      f('isl_modern_1915', 'is_1915.svg', 1915, 2026, 'Kingdom & Republic of Iceland', 'Iceland', 'Republic', 'Reykjavík', '25:18', ['#02529C', '#FFFFFF', '#DC1E35'], 'Flag_of_Iceland.svg', 'Ocean blue, glacier white, and volcanic red cross.', 'Approved in 1915; retained by the 1944 Republic.', { type: 'nordic', w: 325, h: 234, bg: '#02529C', fim: '#FFFFFF', cross: '#DC1E35' })
    ]
  },
  {
    code: 'EST',
    name: 'Estonia',
    region: 'Northern',
    defaultCapital: 'Tallinn',
    flags: [
      f('est_livonia_500', 'ee_1918.svg', 500, 1939, 'Estonian Duchies & First Republic', 'Estonia', 'Republic', 'Tallinn', '11:7', ['#0072CE', '#000000', '#FFFFFF'], 'Flag_of_Estonia.svg', 'Cornflower blue (sky), black (soil), and white (snow/freedom).', 'Created by Estonian students in 1881 and hoisted on independence in 1918.', { type: 'h3', w: 330, h: 210, colors: ['#0072CE', '#000000', '#FFFFFF'] }),
      f('est_ssr_1940', 'ee_1953.svg', 1940, 1989, 'Estonian Soviet Socialist Republic', 'Estonian SSR', 'Socialist', 'Tallinn', '2:1', ['#CC0000', '#0055A4', '#FFFFFF'], 'Flag_of_the_Estonian_Soviet_Socialist_Republic.svg', 'Soviet red with Baltic sea-wave pattern.', 'Imposed after 1940 Soviet annexation until the Singing Revolution.', { type: 'h3', w: 360, h: 180, colors: ['#CC0000', '#0055A4', '#CC0000'], ratios: [4, 1, 1] }),
      f('est_modern_1990', 'ee_1990.svg', 1990, 2026, 'Republic of Estonia', 'Estonia', 'Republic', 'Tallinn', '11:7', ['#0072CE', '#000000', '#FFFFFF'], 'Flag_of_Estonia.svg', 'Restored blue-black-white national tricolour.', 'Reinstated as national flag in 1990–1991.', { type: 'h3', w: 330, h: 210, colors: ['#0072CE', '#000000', '#FFFFFF'] })
    ]
  },
  {
    code: 'LVA',
    name: 'Latvia',
    region: 'Northern',
    defaultCapital: 'Riga',
    flags: [
      f('lva_republic_500', 'lv_1918.svg', 500, 1939, 'Livonia, Courland & First Republic of Latvia', 'Latvia', 'Republic', 'Riga', '2:1', ['#9E3039', '#FFFFFF'], 'Flag_of_Latvia.svg', 'Carmine red-white-red attested in the 1279 Livonian Rhymed Chronicle.', 'Formalized upon Latvian independence in 1918–1921.', { type: 'h3', w: 360, h: 180, colors: ['#9E3039', '#FFFFFF', '#9E3039'], ratios: [2, 1, 2] }),
      f('lva_ssr_1940', 'lv_1953.svg', 1940, 1989, 'Latvian Soviet Socialist Republic', 'Latvian SSR', 'Socialist', 'Riga', '2:1', ['#CC0000', '#0055A4', '#FFFFFF'], 'Flag_of_the_Latvian_Soviet_Socialist_Republic.svg', 'Soviet red with Daugava/Baltic wave bars.', 'Used during Soviet rule from 1940–1990.', { type: 'h3', w: 360, h: 180, colors: ['#CC0000', '#0055A4', '#CC0000'], ratios: [4, 1, 1] }),
      f('lva_modern_1990', 'lv_1990.svg', 1990, 2026, 'Republic of Latvia', 'Latvia', 'Republic', 'Riga', '2:1', ['#9E3039', '#FFFFFF'], 'Flag_of_Latvia.svg', 'Carmine-white-carmine 2:1:2 national banner.', 'Restored in February 1990 during Baltic independence.', { type: 'h3', w: 360, h: 180, colors: ['#9E3039', '#FFFFFF', '#9E3039'], ratios: [2, 1, 2] })
    ]
  },
  {
    code: 'LTU',
    name: 'Lithuania',
    region: 'Eastern',
    defaultCapital: 'Vilnius',
    flags: [
      f('ltu_vytis_500', 'lt_1400.svg', 500, 1917, 'Grand Duchy of Lithuania (Vytis)', 'Grand Duchy of Lithuania', 'Monarchy', 'Vilnius', '3:2', ['#A61C1C', '#FFFFFF'], 'Flag_of_Lithuania_(state).svg', 'Crimson banner with charging silver Vytis knight.', 'Carried from the Baltic to the Black Sea under Vytautas.', { type: 'solid', bg: '#A61C1C', centerDisk: '#FFFFFF', diskR: 40 }),
      f('ltu_republic_1918', 'lt_1918.svg', 1918, 1939, 'First Republic of Lithuania', 'Lithuania', 'Republic', 'Kaunas / Vilnius', '5:3', ['#FDB913', '#006A44', '#C1272D'], 'Flag_of_Lithuania.svg', 'Yellow (sun), green (forests), and red (courage).', 'Adopted in 1918 upon Lithuanian independence.', { type: 'h3', w: 320, h: 192, colors: ['#FDB913', '#006A44', '#C1272D'] }),
      f('ltu_ssr_1940', 'lt_1953.svg', 1940, 1989, 'Lithuanian Soviet Socialist Republic', 'Lithuanian SSR', 'Socialist', 'Vilnius', '2:1', ['#CC0000', '#FFFFFF', '#007A33'], 'Flag_of_the_Lithuanian_Soviet_Socialist_Republic_(1953–1988).svg', 'Soviet red with white and emerald green lower stripes.', 'Used during Soviet incorporation until 1988–1990.', { type: 'h3', w: 360, h: 180, colors: ['#CC0000', '#FFFFFF', '#007A33'], ratios: [4, 0.5, 1.5] }),
      f('ltu_modern_1990', 'lt_1990.svg', 1990, 2026, 'Republic of Lithuania', 'Lithuania', 'Republic', 'Vilnius', '5:3', ['#FDB913', '#006A44', '#C1272D'], 'Flag_of_Lithuania.svg', 'Restored 1918 yellow-green-red tricolour.', 'First Soviet republic to restore independence in March 1990.', { type: 'h3', w: 320, h: 192, colors: ['#FDB913', '#006A44', '#C1272D'] })
    ]
  },
  {
    code: 'TEU',
    name: 'Teutonic / Livonian Order',
    region: 'Northern',
    defaultCapital: 'Marienburg / Riga',
    flags: [
      f('teu_cross_500', 'teu_1226.svg', 500, 1561, 'State of the Teutonic Order & Terra Mariana', 'Teutonic Order', 'Monastic State', 'Marienburg', '3:2', ['#FFFFFF', '#111111'], 'Flag_of_the_Teutonic_Order.svg', 'Black cross on silver-white banner of the Teutonic Knights.', 'Ruled Prussia and Baltic Livonia until secularized in 1525–1561.', { type: 'cross', bg: '#FFFFFF', cross: '#111111' })
    ]
  },
  {
    code: 'RUS',
    name: 'Russia / USSR',
    region: 'Eastern',
    defaultCapital: 'Moscow',
    flags: [
      f('rus_muscovy_500', 'ru_1693.svg', 500, 1692, 'Kievan Rus & Tsardom of Muscovy', 'Muscovy', 'Tsardom', 'Kyiv / Moscow', '3:2', ['#FFFFFF', '#0039A6', '#D52B1E'], 'Flag_of_the_Tzar_of_Muscovia.svg', 'White-blue-red standard with golden double-headed eagle.', 'Early Russian principalities and Tsars adopted imperial eagle heraldry.', { type: 'h3', colors: ['#FFFFFF', '#0039A6', '#D52B1E'], emblemColor: '#FCD116' }),
      f('rus_empire_1693', 'ru_1696.svg', 1693, 1857, 'Tsardom & Russian Empire (Petrine Tricolour)', 'Russian Empire', 'Empire', 'Saint Petersburg', '3:2', ['#FFFFFF', '#0039A6', '#D52B1E'], 'Flag_of_Russia.svg', 'Petrine white, blue, and red naval/national tricolour.', 'Designed by Peter the Great for Russia’s fleet and empire.', { type: 'h3', colors: ['#FFFFFF', '#0039A6', '#D52B1E'] }),
      f('rus_romanov_1858', 'ru_1858.svg', 1858, 1882, 'Russian Empire (Romanov Black-Gold-White)', 'Russian Empire', 'Empire', 'Saint Petersburg', '3:2', ['#111111', '#FCD116', '#FFFFFF'], 'Flag_of_Russia_(1858–1896).svg', 'Dynastic heraldic black, yellow, and white decreed by Alexander II.', 'Official state flag 1858–1883 before Petrine tricolour was restored.', { type: 'h3', colors: ['#111111', '#FCD116', '#FFFFFF'] }),
      f('rus_imperial_1883', 'ru_1883.svg', 1883, 1917, 'Late Russian Empire', 'Russian Empire', 'Empire', 'Saint Petersburg', '3:2', ['#FFFFFF', '#0039A6', '#D52B1E'], 'Flag_of_Russia.svg', 'Restored Petrine white-blue-red tricolour.', 'Reinstated for Alexander III’s coronation until 1917 Revolution.', { type: 'h3', colors: ['#FFFFFF', '#0039A6', '#D52B1E'] }),
      f('rus_rsfsr_1918', 'ru_1922.svg', 1918, 1953, 'Russian SFSR (1918 Cyrillic Banner)', 'Russian SFSR (1918–53)', 'Socialist', 'Moscow', '2:1', ['#CD0000', '#FFD700'], 'Flag_of_the_Russian_Soviet_Federative_Socialist_Republic_(1918–1925).svg', 'Crimson revolutionary flag with a gold-bordered upper hoist canton bearing stylized gold Cyrillic "РСФСР".', 'Adopted in 1918 by the All-Russian Congress of Soviets and retained through early Soviet statehood.', { type: 'solid', w: 360, h: 180, bg: '#CD0000', cantonBox: '#FFD700' }),
      f('rus_rsfsr_1954', 'ru_1954.svg', 1954, 1991, 'Russian SFSR (1954–1991 Blue-Stripe Banner)', 'Russian SFSR (1954–91)', 'Socialist', 'Moscow', '2:1', ['#CD0000', '#0072CE', '#FFD700'], 'Flag_of_the_Russian_Soviet_Federative_Socialist_Republic_(1954–1991).svg', 'Soviet red field with light-blue vertical hoist stripe, hammer, sickle, and star.', 'Introduced in 1954 to differentiate Russia from the all-red USSR state flag until 1991.', { type: 'v2', w: 360, h: 180, colors: ['#0072CE', '#CD0000'], emblemColor: '#FFD700' }),
      f('rus_modern_1992', 'ru_1991.svg', 1992, 2026, 'Russian Federation', 'Russia', 'Federation', 'Moscow', '3:2', ['#FFFFFF', '#0039A6', '#D52B1E'], 'Flag_of_Russia.svg', 'White, blue, and red tricolour restored.', 'Raised over the Kremlin upon USSR dissolution in December 1991.', { type: 'h3', colors: ['#FFFFFF', '#0039A6', '#D52B1E'] })
    ]
  },
  {
    code: 'SUN',
    name: 'Soviet Union (USSR)',
    region: 'Eastern',
    defaultCapital: 'Moscow',
    flags: [
      f('sun_ussr_1922', 'su.svg', 1922, 1991, 'Union of Soviet Socialist Republics (USSR)', 'Soviet Union (USSR)', 'Socialist', 'Moscow', '2:1', ['#CD0000', '#FFD700'], 'Flag_of_the_Soviet_Union.svg', 'Red banner of proletarian revolution with golden Hammer, Sickle, and gold-fimbriated Red Star.', 'Federal union flag flown across all 15 Soviet republics from 1922 until December 1991.', { type: 'solid', w: 360, h: 180, bg: '#CD0000', stars: [[0.18, 0.28, 16]] })
    ]
  },
  {
    code: 'UKR',
    name: 'Ukraine',
    region: 'Eastern',
    defaultCapital: 'Kyiv',
    flags: [
      f('ukr_early_500', 'ua_1918.svg', 500, 1921, 'Kievan Rus, Cossack Hetmanate & UNR', 'Ukraine / Rus', 'Principality / Republic', 'Kyiv', '3:2', ['#0057B7', '#FFD700'], 'Flag_of_Ukraine.svg', 'Azure blue sky over golden wheat fields.', 'Carried from Galician-Ruthenian heraldry through the 1917–1921 UNR.', { type: 'h2', colors: ['#0057B7', '#FFD700'] }),
      f('ukr_ssr_1922', 'ua_1949.svg', 1922, 1991, 'Ukrainian Soviet Socialist Republic', 'Ukrainian SSR', 'Socialist', 'Kharkiv / Kyiv', '2:1', ['#CD0000', '#0066CC'], 'Flag_of_the_Ukrainian_Soviet_Socialist_Republic_(1949–1991).svg', 'Soviet red over azure blue lower band.', 'Adopted in 1949 as the Ukrainian SSR UN flag.', { type: 'h3', w: 360, h: 180, colors: ['#CD0000', '#CD0000', '#0066CC'] }),
      f('ukr_modern_1992', 'ua_1992.svg', 1992, 2026, 'Ukraine', 'Ukraine', 'Republic', 'Kyiv', '3:2', ['#0057B7', '#FFD700'], 'Flag_of_Ukraine.svg', 'Blue-over-yellow national bicolour.', 'Restored by the Verkhovna Rada in January 1992.', { type: 'h2', colors: ['#0057B7', '#FFD700'] })
    ]
  },
  {
    code: 'BLR',
    name: 'Belarus',
    region: 'Eastern',
    defaultCapital: 'Minsk',
    flags: [
      f('blr_bnr_500', 'by_1918.svg', 500, 1921, 'Polotsk & Belarusian People’s Republic', 'Belarus (1918)', 'Principality / Republic', 'Minsk', '2:1', ['#FFFFFF', '#D22730'], 'Flag_of_Belarus_(1918,_1991–1995).svg', 'White-red-white triband from the silver Pahonia on crimson.', 'Adopted in 1918 by the Belarusian People’s Republic.', { type: 'h3', w: 360, h: 180, colors: ['#FFFFFF', '#D22730', '#FFFFFF'] }),
      f('blr_bssr_1922', 'by_1951.svg', 1922, 1991, 'Byelorussian Soviet Socialist Republic', 'Byelorussian SSR', 'Socialist', 'Minsk', '2:1', ['#C8313E', '#4AA657'], 'Flag_of_the_Byelorussian_Soviet_Socialist_Republic.svg', 'Soviet red and green with folk Rushnik ornament.', 'Adopted in 1951 for the BSSR.', { type: 'h3', w: 360, h: 180, colors: ['#C8313E', '#C8313E', '#4AA657'] }),
      f('blr_1992', 'by_1991.svg', 1992, 1994, 'Republic of Belarus (1991–1995)', 'Belarus (1991–95)', 'Republic', 'Minsk', '2:1', ['#FFFFFF', '#D22730'], 'Flag_of_Belarus_(1918,_1991–1995).svg', 'Restored 1918 white-red-white flag.', 'Reinstated upon 1991 independence until 1995.', { type: 'h3', w: 360, h: 180, colors: ['#FFFFFF', '#D22730', '#FFFFFF'] }),
      f('blr_modern_1995', 'by_1995.svg', 1995, 2026, 'Republic of Belarus', 'Belarus', 'Republic', 'Minsk', '2:1', ['#C8313E', '#4AA657', '#FFFFFF'], 'Flag_of_Belarus.svg', 'Red and green with traditional Rushnik pattern at hoist.', 'Adopted by May 1995 referendum.', { type: 'h3', w: 360, h: 180, colors: ['#C8313E', '#C8313E', '#4AA657'] })
    ]
  },
  {
    code: 'MDA',
    name: 'Moldova / Principality of Moldavia',
    region: 'Eastern',
    defaultCapital: 'Chișinău / Iași',
    flags: [
      f('mda_moldavia_500', 'md_1500.svg', 500, 1923, 'Principality of Moldavia (Aurochs Banner)', 'Moldavia', 'Principality', 'Suceava / Iași', '3:2', ['#C8102E', '#FCD116', '#0038A8'], 'Flag_of_Moldavia.svg', 'Crimson/blue banner bearing the golden Aurochs head of Stephen the Great.', 'Ruled Moldavia until union with Wallachia and Russian Bessarabia.', { type: 'solid', bg: '#B91C1C', centerDisk: '#FCD116', diskR: 38 }),
      f('mda_ssr_1924', 'md_1952.svg', 1924, 1989, 'Moldavian Soviet Socialist Republic', 'Moldavian SSR', 'Socialist', 'Chișinău', '2:1', ['#CC0000', '#007A33'], 'Flag_of_the_Moldavian_Soviet_Socialist_Republic.svg', 'Soviet red bisected by a horizontal green stripe.', 'Used across Moldavian ASSR/SSR until 1990.', { type: 'h3', w: 360, h: 180, colors: ['#CC0000', '#007A33', '#CC0000'], ratios: [2, 1, 2] }),
      f('mda_modern_1990', 'md_1990.svg', 1990, 2026, 'Republic of Moldova', 'Moldova', 'Republic', 'Chișinău', '2:1', ['#0046AE', '#FFD200', '#CC092F'], 'Flag_of_Moldova.svg', 'Blue, yellow, and red tricolour charged with the Aurochs and Eagle arms.', 'Adopted in April 1990 during independence from the USSR.', { type: 'v3', w: 360, h: 180, colors: ['#0046AE', '#FFD200', '#CC092F'], emblemColor: '#92400E' })
    ]
  },
  {
    code: 'ROU',
    name: 'Romania',
    region: 'Eastern',
    defaultCapital: 'Bucharest',
    flags: [
      f('rou_kingdom_500', 'ro_1867.svg', 500, 1947, 'Danubian Principalities & Kingdom of Romania', 'Romania (Kingdom)', 'Monarchy', 'Bucharest', '3:2', ['#002B7F', '#FCD116', '#CE1126'], 'Flag_of_Romania.svg', 'Blue, yellow, and red vertical tricolour uniting Wallachia and Moldavia.', 'Formalized in 1867 after the 1859 union.', { type: 'v3', colors: ['#002B7F', '#FCD116', '#CE1126'] }),
      f('rou_socialist_1948', 'ro_1965.svg', 1948, 1989, 'Socialist Republic of Romania', 'Socialist Romania', 'Socialist', 'Bucharest', '3:2', ['#002B7F', '#FCD116', '#CE1126'], 'Flag_of_Romania_(1965–1989).svg', 'Tricolour defaced with the Communist wheat-and-mountain emblem.', 'Imposed after abolishing the monarchy in 1947 until December 1989.', { type: 'v3', colors: ['#002B7F', '#FCD116', '#CE1126'], emblemColor: '#15803D' }),
      f('rou_modern_1990', 'ro_1990.svg', 1990, 2026, 'Romania', 'Romania', 'Republic', 'Bucharest', '3:2', ['#002B7F', '#FCD116', '#CE1126'], 'Flag_of_Romania.svg', 'Unadorned blue, yellow, and red tricolour.', 'Restored when 1989 revolutionaries cut the Communist crest from the center.', { type: 'v3', colors: ['#002B7F', '#FCD116', '#CE1126'] })
    ]
  },
  {
    code: 'BGR',
    name: 'Bulgaria',
    region: 'Eastern',
    defaultCapital: 'Sofia',
    flags: [
      f('bgr_kingdom_500', 'bg_1879.svg', 500, 1945, 'Bulgarian Empires & Tsardom of Bulgaria', 'Bulgaria', 'Monarchy', 'Tarnovo / Sofia', '5:3', ['#FFFFFF', '#00966E', '#D62612'], 'Flag_of_Bulgaria.svg', 'White, emerald green, and red Pan-Slavic tricolour.', 'Enshrined in the 1879 Tarnovo Constitution.', { type: 'h3', w: 320, h: 192, colors: ['#FFFFFF', '#00966E', '#D62612'] }),
      f('bgr_socialist_1946', 'bg_1971.svg', 1946, 1990, 'People’s Republic of Bulgaria', 'People’s Rep. Bulgaria', 'Socialist', 'Sofia', '5:3', ['#FFFFFF', '#00966E', '#D62612'], 'Flag_of_Bulgaria_(1971-1990).svg', 'Tricolour with socialist lion-and-wheat emblem in upper hoist.', 'Used from 1946–1990 until democratic transition.', { type: 'h3', w: 320, h: 192, colors: ['#FFFFFF', '#00966E', '#D62612'], emblemColor: '#00966E', emblemX: 55 }),
      f('bgr_modern_1991', 'bg_1991.svg', 1991, 2026, 'Republic of Bulgaria', 'Bulgaria', 'Republic', 'Sofia', '5:3', ['#FFFFFF', '#00966E', '#D62612'], 'Flag_of_Bulgaria.svg', 'Clean white, green, and red tricolour.', 'Removed the socialist crest in November 1990.', { type: 'h3', w: 320, h: 192, colors: ['#FFFFFF', '#00966E', '#D62612'] })
    ]
  },
  {
    code: 'SRB',
    name: 'Serbia / Yugoslavia',
    region: 'Eastern',
    defaultCapital: 'Belgrade',
    flags: [
      f('srb_kingdom_500', 'rs_1882.svg', 500, 1917, 'Serbian Empire & Kingdom of Serbia', 'Kingdom of Serbia', 'Monarchy', 'Belgrade', '3:2', ['#C6363C', '#0C4076', '#FFFFFF'], 'Flag_of_Serbia_(1882–1918).svg', 'Red-blue-white Serbian tricolour with crowned white double eagle.', 'Adopted as Serbia gained full sovereignty in the 19th century.', { type: 'h3', colors: ['#C6363C', '#0C4076', '#FFFFFF'], emblemColor: '#FFFFFF', emblemAnchorX: 0.33 }),
      f('srb_yugo_royal_1918', 'yu_1918.svg', 1918, 1944, 'Kingdom of Yugoslavia', 'Kingdom of Yugoslavia', 'Monarchy', 'Belgrade', '3:2', ['#003893', '#FFFFFF', '#DD0000'], 'Flag_of_Yugoslavia_(1918–1941).svg', 'Blue, white, and red South Slavic tricolour.', 'Created after WWI uniting Serbs, Croats, and Slovenes.', { type: 'h3', colors: ['#003893', '#FFFFFF', '#DD0000'] }),
      f('srb_yugo_sfr_1945', 'yu_1946.svg', 1945, 2005, 'SFR Yugoslavia', 'Yugoslavia (SFRY)', 'Socialist', 'Belgrade', '2:1', ['#003893', '#FFFFFF', '#DD0000'], 'Flag_of_Yugoslavia_(1946-1992).svg', 'Yugoslav tricolour centered with gold-bordered Red Star.', 'Flown under Tito and SFRY until breakup.', { type: 'h3', w: 360, h: 180, colors: ['#003893', '#FFFFFF', '#DD0000'], starColor: '#DD0000' }),
      f('srb_modern_2006', 'rs_2006.svg', 2006, 2026, 'Republic of Serbia', 'Serbia', 'Republic', 'Belgrade', '3:2', ['#C6363C', '#0C4076', '#FFFFFF'], 'Flag_of_Serbia.svg', 'Red-blue-white tricolour with Nemanjić crowned eagle.', 'Adopted in 2004–2006 following dissolution of Serbia & Montenegro.', { type: 'h3', colors: ['#C6363C', '#0C4076', '#FFFFFF'], emblemColor: '#FFFFFF', emblemAnchorX: 0.36 })
    ]
  },
  {
    code: 'MNE',
    name: 'Montenegro',
    region: 'Eastern',
    defaultCapital: 'Cetinje / Podgorica',
    flags: [
      f('mne_principality_500', 'me_1905.svg', 500, 1917, 'Prince-Bishopric & Kingdom of Montenegro (Alaj-Barjak)', 'Montenegro (Kingdom)', 'Monarchy', 'Cetinje', '3:2', ['#C40308', '#0038A8', '#FFFFFF'], 'Flag_of_the_Kingdom_of_Montenegro_(1905–1918).svg', 'Red-blue-white tricolour with golden Montenegrin double eagle.', 'Flown during Montenegrin independence until 1918 union.', { type: 'h3', colors: ['#C40308', '#0038A8', '#FFFFFF'], emblemColor: '#D4AF37' }),
      f('mne_yugo_1918', 'me_1946.svg', 1918, 2003, 'Montenegro within Yugoslavia', 'SR Montenegro', 'Socialist / Federal', 'Titograd / Podgorica', '2:1', ['#C40308', '#0038A8', '#FFFFFF'], 'Flag_of_SR_Montenegro.svg', 'Montenegrin tricolour with Yugoslav Red Star.', 'Part of Kingdom and Socialist Yugoslavia until 2004.', { type: 'h3', w: 360, h: 180, colors: ['#C40308', '#0038A8', '#FFFFFF'], starColor: '#DD0000' }),
      f('mne_modern_2004', 'me_2004.svg', 2004, 2026, 'Montenegro', 'Montenegro', 'Republic', 'Podgorica', '2:1', ['#C40308', '#D4AF37'], 'Flag_of_Montenegro.svg', 'Crimson banner bordered in gold bearing the Petrovic-Njegoš golden eagle.', 'Adopted in 2004 ahead of 2006 independence.', { type: 'solid', w: 360, h: 180, bg: '#C40308', centerDisk: '#D4AF37', diskR: 42 })
    ]
  },
  {
    code: 'BIH',
    name: 'Bosnia and Herzegovina',
    region: 'Eastern',
    defaultCapital: 'Sarajevo',
    flags: [
      f('bih_kingdom_500', 'ba_1992.svg', 500, 1997, 'Medieval Bosnia & 1992–1998 Lily Banner', 'Bosnia (Lilies)', 'Monarchy / Republic', 'Bobovac / Sarajevo', '2:1', ['#FFFFFF', '#0038A8', '#FCD116'], 'Flag_of_Bosnia_and_Herzegovina_(1992–1998).svg', 'White field with golden-lilied Kotromanić shield.', 'Inspired by King Tvrtko I’s medieval Bosnian coat of arms.', { type: 'solid', w: 360, h: 180, bg: '#FFFFFF', centerDisk: '#0038A8', diskR: 40 }),
      f('bih_modern_1998', 'ba_1998.svg', 1998, 2026, 'Bosnia and Herzegovina', 'Bosnia & Herz.', 'Republic', 'Sarajevo', '2:1', ['#002395', '#FECB00', '#FFFFFF'], 'Flag_of_Bosnia_and_Herzegovina.svg', 'Royal blue with gold triangle (three peoples) and white stars.', 'Adopted in 1998 as a neutral European civic design.', { type: 'v2', w: 360, h: 180, colors: ['#002395', '#FECB00'], emblemColor: '#002395' })
    ]
  },
  {
    code: 'HRV',
    name: 'Croatia',
    region: 'Eastern',
    defaultCapital: 'Zagreb',
    flags: [
      f('hrv_kingdom_500', 'hr_1848.svg', 500, 1990, 'Kingdom of Croatia-Slavonia & SR Croatia', 'Croatia (Early)', 'Monarchy / Autonomy', 'Zagreb', '2:1', ['#FF0000', '#FFFFFF', '#171796'], 'Flag_of_Croatia-Slavonia.svg', 'Red-white-blue tricolour hoisted by Ban Jelačić in 1848.', 'Combined Croatian and Slavonian/Dalmatian heraldic colors.', { type: 'h3', w: 360, h: 180, colors: ['#FF0000', '#FFFFFF', '#171796'], emblemColor: '#FF0000' }),
      f('hrv_modern_1991', 'hr_1991.svg', 1991, 2026, 'Republic of Croatia', 'Croatia', 'Republic', 'Zagreb', '2:1', ['#FF0000', '#FFFFFF', '#171796'], 'Flag_of_Croatia.svg', '1848 tricolour crowned by the Šahovnica checkerboard and five historic shields.', 'Adopted upon independence from Yugoslavia in 1990–91.', { type: 'h3', w: 360, h: 180, colors: ['#FF0000', '#FFFFFF', '#171796'], emblemColor: '#FF0000' })
    ]
  },
  {
    code: 'SVN',
    name: 'Slovenia',
    region: 'Central',
    defaultCapital: 'Ljubljana',
    flags: [
      f('svn_carniola_500', 'si_1848.svg', 500, 1990, 'Duchy of Carniola & SR Slovenia', 'Carniola / Slovenia', 'Duchy / Federal', 'Ljubljana', '2:1', ['#FFFFFF', '#005DA4', '#ED1C24'], 'Flag_of_Krain.svg', 'White, blue, and red Carniolan tricolour adopted in 1848.', 'Derived from Carniola’s medieval eagle arms.', { type: 'h3', w: 360, h: 180, colors: ['#FFFFFF', '#005DA4', '#ED1C24'] }),
      f('svn_modern_1991', 'si_1991.svg', 1991, 2026, 'Republic of Slovenia', 'Slovenia', 'Republic', 'Ljubljana', '2:1', ['#FFFFFF', '#005DA4', '#ED1C24'], 'Flag_of_Slovenia.svg', '1848 tricolour bearing Mount Triglav and the Counts of Celje stars.', 'Adopted upon independence in June 1991.', { type: 'h3', w: 360, h: 180, colors: ['#FFFFFF', '#005DA4', '#ED1C24'], emblemColor: '#005DA4', emblemX: 75 })
    ]
  },
  {
    code: 'ALB',
    name: 'Albania',
    region: 'Eastern',
    defaultCapital: 'Tirana',
    flags: [
      f('alb_skanderbeg_500', 'al_1912.svg', 500, 2026, 'Principality of Arbanon, Skanderbeg & Modern Albania', 'Albania', 'Principality / Republic', 'Krujë / Tirana', '7:5', ['#E41E20', '#000000'], 'Flag_of_Albania.svg', 'Black double-headed eagle of Kastrioti on crimson red.', 'Carried by Skanderbeg in 1443 and raised in Vlorë on 1912 independence.', { type: 'solid', w: 280, h: 200, bg: '#E41E20', centerDisk: '#000000', diskR: 44 })
    ]
  },
  {
    code: 'MKD',
    name: 'North Macedonia',
    region: 'Eastern',
    defaultCapital: 'Skopje',
    flags: [
      f('mkd_krusevo_500', 'mk_1946.svg', 500, 1994, 'SR Macedonia & Early Independent Flag', 'Macedonia (Early)', 'Socialist / Republic', 'Skopje', '2:1', ['#D20000', '#FFE600'], 'Flag_of_North_Macedonia_(1992–1995).svg', 'Golden sun on crimson field.', 'Evolved from the 1903 Kruševo and 1946 republic banners.', { type: 'solid', w: 360, h: 180, bg: '#D20000', centerDisk: '#FFE600', diskR: 38 }),
      f('mkd_modern_1995', 'mk_1995.svg', 1995, 2026, 'Republic of North Macedonia', 'North Macedonia', 'Republic', 'Skopje', '2:1', ['#D20000', '#FFE600'], 'Flag_of_North_Macedonia.svg', 'Eight-rayed golden Sun of Liberty radiating across crimson.', 'Adopted in 1995 replacing the 1992 Vergina Sun.', { type: 'solid', w: 360, h: 180, bg: '#D20000', centerDisk: '#FFE600', diskR: 34 })
    ]
  },
  {
    code: 'TUR',
    name: 'Byzantine / Ottoman Empire / Turkey',
    region: 'Eastern',
    defaultCapital: 'Constantinople / Ankara',
    flags: [
      f('tur_byzantine_500', 'tr_1400.svg', 500, 1452, 'Byzantine (Eastern Roman) Empire', 'Byzantine Empire', 'Empire', 'Constantinople', '3:2', ['#881337', '#FCD116'], 'Palaiologos_dynasty_flag.svg', 'Golden Tetragrammic Cross flanked by four Betas.', 'Ruled Constantinople and Anatolia until 1453.', { type: 'cross', bg: '#881337', cross: '#FCD116' }),
      f('tur_ottoman_1453', 'tr_1844.svg', 1453, 1922, 'Ottoman Empire (Sublime Porte)', 'Ottoman Empire', 'Empire', 'Constantinople', '3:2', ['#E30A17', '#FFFFFF'], 'Flag_of_the_Ottoman_Empire.svg', 'White crescent and five-pointed star on Ottoman crimson.', 'Standardized under Sultan Abdülmecid I’s 1844 Tanzimat reforms.', { type: 'solid', bg: '#C8102E', crescent: '#FFFFFF' }),
      f('tur_modern_1923', 'tr_1923.svg', 1923, 2026, 'Republic of Turkey', 'Turkey', 'Republic', 'Ankara', '3:2', ['#E30A17', '#FFFFFF'], 'Flag_of_Turkey.svg', 'Ay Yıldız (Crescent and Star) codified by 1936 Turkish Flag Law.', 'Proclaimed by Mustafa Kemal Atatürk’s Republic in 1923.', { type: 'solid', bg: '#E30A17', crescent: '#FFFFFF' })
    ]
  },
  {
    code: 'GLD',
    name: 'Golden Horde / Crimean Khanate',
    region: 'Eastern',
    defaultCapital: 'Sarai / Bakhchisarai',
    flags: [
      f('gld_horde_500', 'gld_1240.svg', 500, 1783, 'Golden Horde & Crimean Khanate (Tamga)', 'Golden Horde / Crimea', 'Khanate', 'Sarai / Bakhchisarai', '3:2', ['#FCD116', '#111111', '#0072CE'], 'Golden_Horde_flag_1339.svg', 'Golden banner bearing the black Jochid Tamga / Crimean Tarak Tamga.', 'Dominated the Pontic-Caspian steppe from 1240 until Russian annexation in 1783.', { type: 'solid', bg: '#EAB308', centerDisk: '#111827', diskR: 38 })
    ]
  },
  {
    code: 'GEO',
    name: 'Georgia',
    region: 'Eastern',
    defaultCapital: 'Tbilisi',
    flags: [
      f('geo_kingdom_500', 'ge_1339.svg', 500, 1917, 'Kingdom of Georgia (Five-Cross Banner)', 'Kingdom of Georgia', 'Monarchy', 'Kutaisi / Tbilisi', '3:2', ['#FFFFFF', '#FF0000'], 'Flag_of_the_Kingdom_of_Georgia.svg', 'Five crimson crosses on silver-white recorded on 14th-century portolan charts.', 'Medieval Georgian golden-age banner prior to Russian annexation.', { type: 'cross', bg: '#FFFFFF', cross: '#FF0000', hasEmblem: true }),
      f('geo_rep_1918', 'ge_1990.svg', 1918, 1921, 'Democratic Republic of Georgia', 'Georgia (1918–21)', 'Republic', 'Tbilisi', '2:1', ['#8B0000', '#000000', '#FFFFFF'], 'Flag_of_Georgia_(1990–2004).svg', 'Wine-red banner with black and white stripes in the canton.', 'Adopted in 1918 upon Georgian independence.', { type: 'solid', w: 360, h: 180, bg: '#8B0000', cantonBox: '#000000' }),
      f('geo_ssr_1922', 'ge_1951.svg', 1922, 1990, 'Georgian Soviet Socialist Republic', 'Georgian SSR', 'Socialist', 'Tbilisi', '2:1', ['#CC0000', '#0055A4'], 'Flag_of_the_Georgian_Soviet_Socialist_Republic_(1951–1990).svg', 'Soviet red with blue sunburst canton and horizontal blue band.', 'Used during Soviet Georgia until 1990.', { type: 'solid', w: 360, h: 180, bg: '#CC0000', cantonBox: '#0055A4' }),
      f('geo_1991', 'ge_1991.svg', 1991, 2003, 'Republic of Georgia (Restored Wine-Red)', 'Georgia (1991–2003)', 'Republic', 'Tbilisi', '2:1', ['#8B0000', '#000000', '#FFFFFF'], 'Flag_of_Georgia_(1990–2004).svg', 'Restored 1918 wine-red flag with black-and-white canton.', 'Reinstated from 1990 until the 2004 Rose Revolution.', { type: 'solid', w: 360, h: 180, bg: '#8B0000', cantonBox: '#000000' }),
      f('geo_modern_2004', 'ge_2004.svg', 2004, 2026, 'Georgia (Five-Cross Flag)', 'Georgia', 'Republic', 'Tbilisi', '3:2', ['#FFFFFF', '#FF0000'], 'Flag_of_Georgia.svg', 'White field with centered St. George cross and four Bolnisi crosses.', 'Adopted in 2004 reviving Georgia’s medieval five-cross heritage.', { type: 'cross', bg: '#FFFFFF', cross: '#FF0000', hasEmblem: true })
    ]
  },
  {
    code: 'ARM',
    name: 'Armenia',
    region: 'Eastern',
    defaultCapital: 'Yerevan',
    flags: [
      f('arm_early_500', 'am_1918.svg', 500, 1921, 'Bagratid / Cilician Armenia & First Republic', 'Armenia', 'Monarchy / Republic', 'Ani / Yerevan', '2:1', ['#D90012', '#0033A0', '#F2A800'], 'Flag_of_Armenia.svg', 'Red (highlands/sacrifice), blue (sky), and apricot orange (harvest).', 'Adopted by the First Republic of Armenia in 1918.', { type: 'h3', w: 360, h: 180, colors: ['#D90012', '#0033A0', '#F2A800'] }),
      f('arm_ssr_1922', 'am_1952.svg', 1922, 1990, 'Armenian Soviet Socialist Republic', 'Armenian SSR', 'Socialist', 'Yerevan', '2:1', ['#CC0000', '#0033A0'], 'Flag_of_the_Armenian_Soviet_Socialist_Republic_(1952–1990).svg', 'Soviet red bisected by an azure blue central band.', 'Adopted in 1952 for the Armenian SSR.', { type: 'h3', w: 360, h: 180, colors: ['#CC0000', '#0033A0', '#CC0000'], ratios: [2, 1, 2], hasEmblem: true }),
      f('arm_modern_1991', 'am_1991.svg', 1991, 2026, 'Republic of Armenia', 'Armenia', 'Republic', 'Yerevan', '2:1', ['#D90012', '#0033A0', '#F2A800'], 'Flag_of_Armenia.svg', 'Red, blue, and orange national tricolour restored.', 'Reinstated upon Soviet dissolution in 1990–1991.', { type: 'h3', w: 360, h: 180, colors: ['#D90012', '#0033A0', '#F2A800'] })
    ]
  },
  {
    code: 'AZE',
    name: 'Azerbaijan',
    region: 'Eastern',
    defaultCapital: 'Baku',
    flags: [
      f('aze_early_500', 'az_1918.svg', 500, 1921, 'Shirvanshahs & Azerbaijan Democratic Republic', 'Azerbaijan', 'Khanate / Republic', 'Shamakhi / Baku', '2:1', ['#00B5E2', '#EF3340', '#509E2F'], 'Flag_of_Azerbaijan.svg', 'Sky-blue, red, and green tricolour with white crescent and eight-pointed star.', 'Adopted by the Azerbaijan Democratic Republic in November 1918.', { type: 'h3', w: 360, h: 180, colors: ['#00B5E2', '#EF3340', '#509E2F'], emblemColor: '#FFFFFF' }),
      f('aze_ssr_1922', 'az_1952.svg', 1922, 1990, 'Azerbaijan Soviet Socialist Republic', 'Azerbaijan SSR', 'Socialist', 'Baku', '2:1', ['#CC0000', '#0033A0'], 'Flag_of_the_Azerbaijan_Soviet_Socialist_Republic_(1952–1991).svg', 'Soviet red with blue Caspian lower stripe and hammer & sickle.', 'Used during Soviet Azerbaijan until 1991.', { type: 'h3', w: 360, h: 180, colors: ['#CC0000', '#CC0000', '#0033A0'], ratios: [3, 0, 1], hasEmblem: true }),
      f('aze_modern_1991', 'az_1991.svg', 1991, 2026, 'Republic of Azerbaijan', 'Azerbaijan', 'Republic', 'Baku', '2:1', ['#00B5E2', '#EF3340', '#509E2F'], 'Flag_of_Azerbaijan.svg', 'Blue, red, and green tricolour with eight-pointed star and crescent.', 'Restored in February 1991 upon independence.', { type: 'h3', w: 360, h: 180, colors: ['#00B5E2', '#EF3340', '#509E2F'], emblemColor: '#FFFFFF' })
    ]
  },
  {
    code: 'XKX',
    name: 'Kosovo',
    region: 'Eastern',
    defaultCapital: 'Pristina',
    microstateCoords: [20.90, 42.60],
    flags: [
      f('xkx_modern_500', 'xk_2008.svg', 500, 2026, 'Republic of Kosovo', 'Kosovo', 'Republic', 'Pristina', '7:5', ['#244AA5', '#D0A650', '#FFFFFF'], 'Flag_of_Kosovo.svg', 'Six white stars arching above the golden map of Kosovo on royal blue.', 'Adopted upon Kosovo’s declaration of independence in February 2008.', { type: 'solid', w: 280, h: 200, bg: '#244AA5', centerDisk: '#D0A650', diskR: 38 })
    ]
  },
  {
    code: 'GRL',
    name: 'Greenland',
    region: 'Northern',
    defaultCapital: 'Nuuk',
    flags: [
      f('grl_colony_500', 'dk_1219.svg', 500, 1984, 'Danish Colony & County of Greenland', 'Greenland (Denmark)', 'Colony', 'Nuuk', '37:28', ['#C8102E', '#FFFFFF'], 'Flag_of_Denmark.svg', 'White Nordic cross on crimson of the Danish Crown.', 'Administered as a Danish colony until 1953 and integrated county until 1979 Home Rule.', { type: 'nordic', w: 310, h: 235, bg: '#C8102E', cross: '#FFFFFF' }),
      f('grl_erfalasorput_1985', 'gl_1985.svg', 1985, 2026, 'Greenland (Kalaallit Nunaat)', 'Greenland', 'Autonomous Territory', 'Nuuk', '3:2', ['#FFFFFF', '#D00C33'], 'Flag_of_Greenland.svg', 'Erfalasorput — white and red bands with counterchanged rising polar sun disk.', 'Adopted in June 1985 following Greenland’s 1979 Home Rule Act.', { type: 'h2', colors: ['#FFFFFF', '#D00C33'], emblemColor: '#D00C33' })
    ]
  },
  {
    code: 'DZA',
    name: 'Algeria (French Algeria)',
    region: 'Southern',
    defaultCapital: 'Algiers',
    flags: [
      f('dza_algiers_500', 'dz_1600.svg', 500, 1829, 'Zayyanid Kingdom & Ottoman Regency of Algiers', 'Regency of Algiers', 'Regency', 'Algiers', '3:2', ['#CE1126', '#007A3D', '#FCD116'], 'Flag_of_the_Regency_of_Algiers.svg', 'Alternate crimson, emerald, and gold stripes flown by Barbary admiralty.', 'Flown over the Regency of Algiers prior to the 1830 French landing.', { type: 'stripes', colors: ['#CE1126', '#007A3D', '#FCD116', '#CE1126', '#007A3D'] }),
      f('dza_french_1830', 'fr_1830.svg', 1830, 1961, 'French Algeria (Colony & Départements)', 'French Algeria', 'Colony', 'Algiers', '3:2', ['#002395', '#FFFFFF', '#ED2939'], 'Flag_of_France.svg', 'French Tricolour flown over Algeria under colonial administration.', 'Ruled by France from 1830 until Algerian independence in July 1962.', { type: 'v3', colors: ['#002395', '#FFFFFF', '#ED2939'] }),
      f('dza_modern_1962', 'dz_1962.svg', 1962, 2026, 'People’s Democratic Republic of Algeria', 'Algeria', 'Republic', 'Algiers', '3:2', ['#006633', '#FFFFFF', '#D21034'], 'Flag_of_Algeria.svg', 'Green and white bicolour charged with crimson crescent and star.', 'Adopted officially upon Algerian independence in 1962.', { type: 'v2', colors: ['#006633', '#FFFFFF'], emblemColor: '#D21034' })
    ]
  },
  {
    code: 'MAR',
    name: 'Morocco (Spanish & French Protectorates)',
    region: 'Southern',
    defaultCapital: 'Rabat / Tétouan',
    flags: [
      f('mar_sultanate_500', 'ma_1915.svg', 500, 1911, 'Idrisid, Almohad & Alaouite Sultanate of Morocco', 'Morocco (Sultanate)', 'Monarchy', 'Marrakesh / Fez', '3:2', ['#C1272D', '#006233'], 'Flag_of_Morocco.svg', 'Crimson Sherifian banner with the green Seal of Solomon.', 'Historical imperial banner of the Moroccan Sultanate prior to 1912 partition.', { type: 'solid', bg: '#C1272D', emblemColor: '#006233' }),
      f('mar_protectorate_1912', 'ma_1912.svg', 1912, 1955, 'Spanish & French Protectorates in Morocco', 'Colonial Morocco', 'Colony', 'Tétouan / Rabat', '3:2', ['#C1272D', '#006233', '#FFFFFF'], 'Flag_of_Spanish_Morocco_(1912-1937).svg', 'Crimson Moroccan field with green canton displaying the five-pointed star.', 'Merchant ensign used across the Spanish Protectorate zone alongside French Morocco from 1912 to 1956.', { type: 'solid', bg: '#C1272D', emblemColor: '#006233' }),
      f('mar_modern_1956', 'ma_1915.svg', 1956, 2026, 'Kingdom of Morocco', 'Morocco', 'Monarchy', 'Rabat', '3:2', ['#C1272D', '#006233'], 'Flag_of_Morocco.svg', 'Red field bearing the interlaced emerald five-pointed pentagram.', 'Restored unconditionally upon Moroccan independence in 1956.', { type: 'solid', bg: '#C1272D', emblemColor: '#006233' })
    ]
  },
  {
    code: 'TUN',
    name: 'Tunisia (French Protectorate)',
    region: 'Southern',
    defaultCapital: 'Tunis',
    flags: [
      f('tun_beylik_500', 'tn_1831.svg', 500, 1880, 'Hafsid Kingdom & Ottoman Beylik of Tunis', 'Beylik of Tunis', 'Monarchy', 'Tunis', '3:2', ['#E70013', '#FFFFFF'], 'Flag_of_Tunisia.svg', 'Crimson field with centered white disk bearing crescent and star.', 'Created by Hussein II Bey around 1827–1831.', { type: 'solid', bg: '#E70013', emblemColor: '#FFFFFF' }),
      f('tun_protectorate_1881', 'tn_1831.svg', 1881, 1955, 'French Protectorate of Tunisia', 'French Tunisia', 'Colony', 'Tunis', '3:2', ['#E70013', '#FFFFFF'], 'Flag_of_Tunisia.svg', 'Retained under the 1881 Treaty of Bardo French Protectorate.', 'Flown locally alongside the French Tricolour until 1956 independence.', { type: 'solid', bg: '#E70013', emblemColor: '#FFFFFF' }),
      f('tun_modern_1956', 'tn_1831.svg', 1956, 2026, 'Republic of Tunisia', 'Tunisia', 'Republic', 'Tunis', '3:2', ['#E70013', '#FFFFFF'], 'Flag_of_Tunisia.svg', 'National red banner with white disk, crescent, and five-pointed star.', 'Reaffirmed as the sovereign Tunisian national flag in 1956.', { type: 'solid', bg: '#E70013', emblemColor: '#FFFFFF' })
    ]
  },
  {
    code: 'LBY',
    name: 'Libya (Italian Libya)',
    region: 'Southern',
    defaultCapital: 'Tripoli',
    flags: [
      f('lby_tripoli_500', 'ly_1771.svg', 500, 1910, 'Ottoman Tripolitania & Cyrenaica', 'Tripolitania', 'Regency', 'Tripoli', '3:2', ['#CE1126', '#007A3D', '#FFFFFF'], 'Flag_of_Tripoli_reported.svg', 'Crimson, green, and white striped ensign reported for Karamanli Tripoli.', 'Used across Tripoli and Cyrenaica prior to the 1911–1912 Italo-Turkish War.', { type: 'stripes', colors: ['#CE1126', '#007A3D', '#FFFFFF', '#007A3D', '#CE1126'] }),
      f('lby_italian_1911', 'it_1861.svg', 1911, 1950, 'Italian Colony of Libya (Tripolitania & Cyrenaica)', 'Italian Libya', 'Colony', 'Tripoli', '3:2', ['#009246', '#FFFFFF', '#CE2B37'], 'Flag_of_Italy_(1861–1946).svg', 'Kingdom of Italy tricolour charged with the crowned House of Savoy shield.', 'Flown across Italian North Africa from 1911 until Allied/UN trusteeship ended in 1951.', { type: 'v3', colors: ['#009246', '#FFFFFF', '#CE2B37'], emblemColor: '#0038A8' }),
      f('lby_modern_1951', 'ly_1951.svg', 1951, 2026, 'Kingdom & State of Libya', 'Libya', 'Republic', 'Tripoli', '2:1', ['#E70013', '#000000', '#239E46', '#FFFFFF'], 'Flag_of_Libya.svg', 'Red, double-width black, and green stripes with white crescent and star (Tripolitania, Cyrenaica, Fezzan).', 'Adopted at independence in 1951 and restored in 2011.', { type: 'h3', w: 360, h: 180, colors: ['#E70013', '#000000', '#239E46'], ratios: [1, 2, 1], emblemColor: '#FFFFFF' })
    ]
  },
  {
    code: 'EGY',
    name: 'Egypt (British Protectorate)',
    region: 'Southern',
    defaultCapital: 'Cairo',
    flags: [
      f('egy_ottoman_500', 'tr_1844.svg', 500, 1881, 'Mamluk Sultanate & Ottoman Khedivate of Egypt', 'Ottoman Egypt', 'Khedivate', 'Cairo', '3:2', ['#C8102E', '#FFFFFF'], 'Flag_of_the_Ottoman_Empire.svg', 'Ottoman red crescent and star flown over the Khedivate of Egypt.', 'Prevailed until the 1882 Anglo-Egyptian War.', { type: 'solid', bg: '#C8102E', emblemColor: '#FFFFFF' }),
      f('egy_british_1882', 'eg_1882.svg', 1882, 1921, 'British Protectorate & Sultanate of Egypt', 'British Egypt', 'Colony', 'Cairo', '3:2', ['#C8102E', '#FFFFFF'], 'Flag_of_Egypt_(1882–1922).svg', 'Three white crescents and three stars on crimson Khedival banner.', 'Distinguished British-controlled Egypt and the Sultanate of Egypt from 1882 to 1922.', { type: 'solid', bg: '#C8102E', emblemColor: '#FFFFFF' }),
      f('egy_kingdom_1922', 'eg_1922.svg', 1922, 1952, 'Kingdom of Egypt', 'Kingdom of Egypt', 'Monarchy', 'Cairo', '3:2', ['#007A3D', '#FFFFFF'], 'Flag_of_Egypt_(1922-1958).svg', 'Emerald green banner with white crescent and three stars (Egypt, Nubia, Sudan).', 'Adopted after Egypt’s nominal 1922 independence from Britain.', { type: 'solid', bg: '#007A3D', emblemColor: '#FFFFFF' }),
      f('egy_republic_1953', 'eg_1984.svg', 1953, 2026, 'Arab Republic of Egypt', 'Egypt', 'Republic', 'Cairo', '3:2', ['#CE1126', '#FFFFFF', '#000000', '#C09300'], 'Flag_of_Egypt.svg', 'Pan-Arab red-white-black tricolour bearing the Golden Eagle of Saladin.', 'Emerged after the 1952 revolution; standardized in 1984.', { type: 'h3', colors: ['#CE1126', '#FFFFFF', '#000000'], emblemColor: '#C09300' })
    ]
  },
  {
    code: 'SYR',
    name: 'Syria (French Mandate)',
    region: 'Southern',
    defaultCapital: 'Damascus',
    flags: [
      f('syr_ottoman_500', 'tr_1844.svg', 500, 1919, 'Umayyad, Ayyubid & Ottoman Syria', 'Ottoman Syria', 'Empire', 'Damascus', '3:2', ['#C8102E', '#FFFFFF'], 'Flag_of_the_Ottoman_Empire.svg', 'Ottoman crimson banner with star and crescent.', 'Prevailed across the Syrian vilayets until 1918–1920.', { type: 'solid', bg: '#C8102E', emblemColor: '#FFFFFF' }),
      f('syr_mandate_1920', 'sy_1920.svg', 1920, 1945, 'French Mandate for Syria', 'French Syria', 'Colony', 'Damascus', '3:2', ['#006600', '#FFFFFF', '#000000', '#002654'], 'Flag_of_Syria_(1930–1932).svg', 'Green-white-black tricolour with the French Tricolour in the canton.', 'Established under the French Mandate for Syria and Lebanon from 1920 until independence.', { type: 'h3', colors: ['#006600', '#FFFFFF', '#000000'], emblemColor: '#002654', emblemAnchorX: 0.25 }),
      f('syr_modern_1946', 'sy_1946.svg', 1946, 2024, 'Syrian Arab Republic (1946–2024)', 'Syria (1946–2024)', 'Republic', 'Damascus', '3:2', ['#CE1126', '#FFFFFF', '#000000', '#007A3D'], 'Flag_of_Syria_(1980–2024).svg', 'Red-white-black Arab liberation tricolour with twin green stars.', 'Adopted during the United Arab Republic era and readopted from 1980 until December 2024.', { type: 'h3', colors: ['#CE1126', '#FFFFFF', '#000000'], emblemColor: '#007A3D' }),
      f('syr_new_2025', 'sy_2025.svg', 2025, 2026, 'Syrian Republic (2024–Present)', 'Syria', 'Republic', 'Damascus', '3:2', ['#007A3D', '#FFFFFF', '#000000', '#CE1126'], 'Flag_of_Syria_(2025-).svg', 'Green, white, and black horizontal tricolour charged with three crimson five-pointed stars.', 'Adopted in December 2024 and codified in 2025, reviving the historic 1932 Syrian independence tricolour.', { type: 'h3', colors: ['#007A3D', '#FFFFFF', '#000000'], emblemColor: '#CE1126' })
    ]
  },
  {
    code: 'LBN',
    name: 'Lebanon (French Mandate)',
    region: 'Southern',
    defaultCapital: 'Beirut',
    flags: [
      f('lbn_ottoman_500', 'tr_1844.svg', 500, 1919, 'Emirate & Mutasarrifate of Mount Lebanon', 'Mount Lebanon', 'Autonomy', 'Beirut / Deir el Qamar', '3:2', ['#C8102E', '#FFFFFF'], 'Flag_of_the_Ottoman_Empire.svg', 'Ottoman red crescent and star.', 'Flown over Ottoman Mount Lebanon until 1918–1920.', { type: 'solid', bg: '#C8102E', emblemColor: '#FFFFFF' }),
      f('lbn_mandate_1920', 'lb_1920.svg', 1920, 1942, 'State of Greater Lebanon (French Mandate)', 'Greater Lebanon', 'Colony', 'Beirut', '3:2', ['#002395', '#FFFFFF', '#ED2939', '#007A3D'], 'Flag_of_Lebanon_(1920-1943).svg', 'French Tricolour charged with the green Cedar of Lebanon on the white band.', 'Decreed when Greater Lebanon was established under the French Mandate in 1920.', { type: 'v3', colors: ['#002395', '#FFFFFF', '#ED2939'], emblemColor: '#007A3D' }),
      f('lbn_modern_1943', 'lb_1943.svg', 1943, 2026, 'Republic of Lebanon', 'Lebanon', 'Republic', 'Beirut', '3:2', ['#ED1C24', '#FFFFFF', '#00A651'], 'Flag_of_Lebanon.svg', 'Crimson stripes framing white with the evergreen Lebanon Cedar.', 'Created upon independence from the French Mandate in November 1943.', { type: 'h3', colors: ['#ED1C24', '#FFFFFF', '#ED1C24'], ratios: [1, 2, 1], emblemColor: '#00A651' })
    ]
  },
  {
    code: 'PAL',
    name: 'Palestine Mandate & Israel',
    region: 'Southern',
    defaultCapital: 'Jerusalem',
    flags: [
      f('pal_ottoman_500', 'tr_1844.svg', 500, 1919, 'Crusader & Ottoman Southern Levant', 'Ottoman Levant', 'Empire', 'Jerusalem', '3:2', ['#C8102E', '#FFFFFF'], 'Flag_of_the_Ottoman_Empire.svg', 'Ottoman crescent banner over the Mutasarrifate of Jerusalem.', 'Prevailed until British forces entered Jerusalem in December 1917.', { type: 'solid', bg: '#C8102E', emblemColor: '#FFFFFF' }),
      f('pal_mandate_1920', 'pal_1927.svg', 1920, 1947, 'British Mandate for Palestine', 'Palestine Mandate', 'Colony', 'Jerusalem', '2:1', ['#C8102E', '#012169', '#FFFFFF'], 'Ensign_of_the_Palestine_Mandate_(1927–1948).svg', 'British Red Ensign defaced with a white roundel inscribed "Palestine".', 'Flown officially under the British Mandate from 1927 until May 1948.', { type: 'solid', w: 360, h: 180, bg: '#C8102E', emblemColor: '#012169' }),
      f('pal_israel_1948', 'il_1948.svg', 1948, 2026, 'State of Israel', 'Israel', 'Republic', 'Jerusalem', '11:8', ['#FFFFFF', '#0038B8'], 'Flag_of_Israel.svg', 'Two sky-blue tallit stripes framing the blue Star of David on white.', 'Adopted in October 1948 following the end of the British Mandate.', { type: 'h3', w: 330, h: 240, colors: ['#FFFFFF', '#0038B8', '#FFFFFF', '#0038B8', '#FFFFFF'], ratios: [3, 5, 16, 5, 3], emblemColor: '#0038B8' })
    ]
  },
  {
    code: 'IND',
    name: 'British India (British Raj)',
    region: 'Southern',
    defaultCapital: 'Calcutta / New Delhi',
    flags: [
      f('ind_raj_500', 'in_1858.svg', 500, 1947, 'British India (British Raj)', 'British India', 'Colony', 'Calcutta / New Delhi', '2:1', ['#C8102E', '#012169', '#FFFFFF', '#FCD116'], 'British_Raj_Red_Ensign.svg', 'British Red Ensign defaced with the crowned Star of India emblem.', 'Civil and international ensign representing the Indian Empire under British Crown rule until 1947.', { type: 'solid', w: 360, h: 180, bg: '#C8102E', emblemColor: '#FCD116' }),
      f('ind_modern_1948', 'in_1947.svg', 1948, 2026, 'Republic of India', 'India', 'Republic', 'New Delhi', '3:2', ['#FF9933', '#FFFFFF', '#138808', '#000080'], 'Flag_of_India.svg', 'Saffron, white, and India green tricolour bearing the navy Ashoka Chakra.', 'Adopted upon Indian independence in 1947.', { type: 'h3', colors: ['#FF9933', '#FFFFFF', '#138808'], emblemColor: '#000080' })
    ]
  }
];

module.exports = CENTRAL_NORTH_EAST;
