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

const WEST_SOUTH = [
  {
    code: 'FRA',
    name: 'France',
    region: 'Western',
    defaultCapital: 'Paris',
    flags: [
      f('fra_oriflamme_500', 'fr_1124.svg', 500, 1364, 'Frankish Kingdom & Capetian France (Oriflamme)', 'Capetian France', 'Monarchy', 'Paris', '3:2', ['#C8102E', '#FCD116'], 'Oriflamme.svg', 'Crimson silk flame-tongued banner of Saint-Denis.', 'Sacred royal battle standard raised by French kings from the early Capetians through the Hundred Years’ War.', { type: 'solid', bg: '#C8102E', stars: [[0.35, 0.35, 11], [0.55, 0.5, 13], [0.35, 0.65, 11]] }),
      f('fra_valois_1365', 'fr_1365.svg', 1365, 1642, 'Kingdom of France (Valois Fleurs-de-Lis)', 'Valois France', 'Monarchy', 'Paris', '3:2', ['#002395', '#FCD116'], 'Royal_flag_of_France.svg', 'Three golden fleurs-de-lis on royal azure.', 'Charles V simplified the earlier semé pattern into three fleurs-de-lis ("France Moderne").', { type: 'solid', bg: '#002395', stars: [[0.35, 0.34, 15], [0.65, 0.34, 15], [0.5, 0.68, 15]] }),
      f('fra_bourbon_1643', 'fr_1643.svg', 1643, 1793, 'Kingdom of France (Bourbon Royal Standard)', 'Bourbon France', 'Monarchy', 'Paris / Versailles', '3:2', ['#FFFFFF', '#002395', '#FCD116'], 'Pavillon_royal_de_la_France.svg', 'White royal Bourbon banner strewn with golden fleurs-de-lis.', 'Under Louis XIV, the white Cornette Blanche represented Bourbon absolutism.', { type: 'solid', bg: '#F8FAFC', centerDisk: '#002395', diskR: 42 }),
      f('fra_tricolour_1794', 'fr_1794.svg', 1794, 1814, 'First French Republic & First French Empire', 'French Empire', 'Republic / Empire', 'Paris', '3:2', ['#002395', '#FFFFFF', '#ED2939'], 'Flag_of_France.svg', 'Parisian blue and red flanking royal white.', 'The French Revolution adopted the Tricolour, carried across Europe by Napoleon.', { type: 'v3', colors: ['#002395', '#FFFFFF', '#ED2939'] }),
      f('fra_restoration_1815', 'fr_1815.svg', 1815, 1829, 'Bourbon Restoration', 'Restored France', 'Monarchy', 'Paris', '3:2', ['#FFFFFF'], 'Flag_of_France_(1814–1830).svg', 'Plain white Bourbon standard restoring pre-revolutionary monarchy.', 'Louis XVIII abolished the revolutionary Tricolour after the Congress of Vienna until 1830.', { type: 'solid', bg: '#F8FAFC', centerDisk: '#E2E8F0', diskR: 26 }),
      f('fra_tricolour_1830', 'fr_1830.svg', 1830, 1939, 'July Monarchy, Second Empire & Third Republic', 'France', 'Monarchy / Republic', 'Paris', '3:2', ['#002395', '#FFFFFF', '#ED2939'], 'Flag_of_France.svg', 'National blue-white-red vertical tricolour.', 'The July Revolution of 1830 permanently reinstated the Tricolour.', { type: 'v3', colors: ['#002395', '#FFFFFF', '#ED2939'] }),
      f('fra_free_1940', 'fr_1940.svg', 1940, 1944, 'Free France (Cross of Lorraine)', 'Free France', 'Resistance', 'London / Algiers', '3:2', ['#002395', '#FFFFFF', '#ED2939', '#C8102E'], 'Flag_of_Free_France_(1940-1944).svg', 'Tricolour charged with the crimson Cross of Lorraine.', 'Charles de Gaulle’s Free French Forces adopted Joan of Arc’s Cross of Lorraine against Vichy.', { type: 'v3', colors: ['#002395', '#FFFFFF', '#ED2939'], emblemColor: '#C8102E' }),
      f('fra_modern_1945', 'fr_1945.svg', 1945, 2026, 'Fourth & Fifth French Republic', 'France', 'Republic', 'Paris', '3:2', ['#000091', '#FFFFFF', '#E1000F'], 'Flag_of_France.svg', 'Deep navy blue, white, and red constitutional Tricolour.', 'Restored unconditionally upon Liberation in 1944–1945.', { type: 'v3', colors: ['#000091', '#FFFFFF', '#E1000F'] })
    ]
  },
  {
    code: 'GBR',
    name: 'United Kingdom (England)',
    region: 'Western',
    defaultCapital: 'London',
    flags: [
      f('gbr_england_500', 'gb_1190.svg', 500, 1605, 'Kingdom of England (Cross of St. George)', 'England', 'Monarchy', 'London', '5:3', ['#FFFFFF', '#CE1124'], 'Flag_of_England.svg', 'Red Cross of Saint George on silver-white.', 'Adopted by English crusaders under Richard I as England’s national banner.', { type: 'cross', w: 320, h: 192, bg: '#FFFFFF', cross: '#CE1124' }),
      f('gbr_union_1606', 'gb_1606.svg', 1606, 1648, 'Union of the Crowns (King’s Colours)', 'England & Scotland', 'Monarchy', 'London', '5:3', ['#012169', '#FFFFFF', '#C8102E'], 'Union_flag_1606_(Kings_Colors).svg', 'Combines St. George’s Cross over Scotland’s St. Andrew’s Saltire.', 'Decreed by James VI and I in 1606 upon uniting the English and Scottish crowns.', { type: 'union1606', w: 320, h: 192 }),
      f('gbr_commonwealth_1649', 'gb_1649.svg', 1649, 1660, 'Commonwealth of England & Protectorate', 'Commonwealth', 'Republic', 'London', '5:3', ['#FFFFFF', '#C8102E', '#012169', '#FCD116'], 'Flag_of_The_Commonwealth.svg', 'Quartered St. George’s Cross and golden Irish Harp.', 'Parliament replaced the royal Union Flag after executing Charles I in 1649.', { type: 'quarter', w: 320, h: 192, colors: ['#FFFFFF', '#012169', '#012169', '#FFFFFF'], emblemColor: '#FCD116' }),
      f('gbr_gb_1661', 'gb_1707.svg', 1661, 1800, 'Kingdom of Great Britain (1707 Union)', 'Great Britain', 'Monarchy', 'London', '5:3', ['#012169', '#FFFFFF', '#C8102E'], 'Flag_of_Great_Britain_(1707–1800).svg', 'First Union Flag ratified by the 1707 Acts of Union.', 'Restored under Charles II and formalized in 1707.', { type: 'union1606', w: 320, h: 192 }),
      f('gbr_uk_1801', 'gb_1801.svg', 1801, 2026, 'United Kingdom (Union Jack)', 'United Kingdom', 'Monarchy', 'London', '2:1', ['#012169', '#FFFFFF', '#C8102E'], 'Flag_of_the_United_Kingdom.svg', 'St. George, St. Andrew, and St. Patrick’s counterchanged red saltire.', 'Added St. Patrick’s cross after the 1800 Act of Union with Ireland.', { type: 'union1801', w: 360, h: 180 })
    ]
  },
  {
    code: 'SCO',
    name: 'Scotland',
    region: 'Western',
    defaultCapital: 'Edinburgh',
    flags: [
      f('sco_saltire_500', 'sco_832.svg', 500, 2026, 'Kingdom of Scotland (St. Andrew’s Saltire)', 'Scotland', 'Monarchy', 'Edinburgh', '5:3', ['#005EB8', '#FFFFFF'], 'Flag_of_Scotland.svg', 'White diagonal Saltire of Saint Andrew on sky-blue.', 'One of Europe’s oldest national emblems, carried by Scottish kings since the Middle Ages.', { type: 'saltire', w: 320, h: 192, bg: '#005EB8', cross: '#FFFFFF' })
    ]
  },
  {
    code: 'IRL',
    name: 'Ireland',
    region: 'Western',
    defaultCapital: 'Dublin',
    flags: [
      f('irl_harp_500', 'ie_1642.svg', 500, 1800, 'Gaelic & Confederate Ireland (Green Harp)', 'Ireland', 'Monarchy / Clans', 'Tara / Dublin', '3:2', ['#007A3D', '#FCD116'], 'Green_harp_flag_of_Ireland.svg', 'Golden Brian Boru harp on emerald green.', 'Flown by the Irish Confederacy and United Irishmen as the banner of sovereign Ireland.', { type: 'solid', bg: '#007A3D', centerDisk: '#FCD116', diskR: 38 }),
      f('irl_patrick_1801', 'ie_1801.svg', 1801, 1921, 'Ireland within UK (St. Patrick’s Saltire)', 'Ireland (UK)', 'Union', 'Dublin', '3:2', ['#FFFFFF', '#C8102E'], 'Saint_Patrick\'s_Saltire.svg', 'Crimson saltire on white representing Ireland inside the 1801 Union.', 'Incorporated into the Union Jack following the 1800 Act of Union.', { type: 'saltire', bg: '#FFFFFF', cross: '#C8102E' }),
      f('irl_republic_1922', 'ie_1922.svg', 1922, 2026, 'Irish Free State & Republic of Ireland', 'Ireland', 'Republic', 'Dublin', '2:1', ['#169B62', '#FFFFFF', '#FF883E'], 'Flag_of_Ireland.svg', 'Green (Gaelic), orange (Protestant), and white (peace).', 'Unfurled in 1848 and 1916; adopted as official state flag upon 1922 independence.', { type: 'v3', w: 360, h: 180, colors: ['#169B62', '#FFFFFF', '#FF883E'] })
    ]
  },
  {
    code: 'BEL',
    name: 'Belgium',
    region: 'Western',
    defaultCapital: 'Brussels',
    flags: [
      f('bel_brabant_500', 'be_1789.svg', 500, 1829, 'Belgian Provinces & Brabant Revolution', 'Belgian States', 'Confederation', 'Brussels', '3:2', ['#C8102E', '#FCD116', '#111111'], 'Flag_of_the_United_States_of_Belgium.svg', 'Horizontal red, yellow, and black from the Duchy of Brabant arms.', 'Raised in 1789 during the Brabant Revolution against Austrian Habsburg rule.', { type: 'h3', colors: ['#C8102E', '#FCD116', '#111111'] }),
      f('bel_kingdom_1830', 'be_1830.svg', 1830, 2026, 'Kingdom of Belgium', 'Belgium', 'Monarchy', 'Brussels', '15:13', ['#000000', '#FDDA24', '#EF3340'], 'Flag_of_Belgium.svg', 'Vertical black, gold, and red stripes inspired by Brabant and France.', 'Rotated vertically during the 1830 Belgian Revolution against Dutch union.', { type: 'v3', w: 260, h: 225, colors: ['#000000', '#FDDA24', '#EF3340'] })
    ]
  },
  {
    code: 'NLD',
    name: 'Netherlands',
    region: 'Western',
    defaultCapital: 'Amsterdam',
    flags: [
      f('nld_prinsen_500', 'nl_1572.svg', 500, 1659, 'Dutch Republic (Prinsenvlag)', 'Dutch Republic', 'Republic', 'The Hague', '3:2', ['#FF7F00', '#FFFFFF', '#0038A8'], 'Prinsenvlag.svg', 'Orange, white, and blue livery of William of Orange.', 'Raised by Dutch Sea Beggars in 1572 during the Eighty Years’ War.', { type: 'h3', colors: ['#FF7F00', '#FFFFFF', '#0038A8'] }),
      f('nld_staten_1660', 'nl_1660.svg', 1660, 2026, 'Dutch Republic & Kingdom of the Netherlands', 'Netherlands', 'Republic / Monarchy', 'Amsterdam', '3:2', ['#AE1C28', '#FFFFFF', '#21468B'], 'Flag_of_the_Netherlands.svg', 'Red, white, and cobalt blue Statenvlag.', 'Red replaced orange for naval visibility and republican States General identity.', { type: 'h3', colors: ['#AE1C28', '#FFFFFF', '#21468B'] })
    ]
  },
  {
    code: 'LUX',
    name: 'Luxembourg',
    region: 'Western',
    defaultCapital: 'Luxembourg City',
    microstateCoords: [6.13, 49.61],
    flags: [
      f('lux_duchy_500', 'lu_1845.svg', 500, 2026, 'County, Duchy & Grand Duchy of Luxembourg', 'Luxembourg', 'Grand Duchy', 'Luxembourg City', '5:3', ['#EA141D', '#FFFFFF', '#51ADDA'], 'Flag_of_Luxembourg.svg', 'Red, white, and sky-blue horizontal stripes from the Limbourg-Luxembourg lion arms.', 'Adopted in 1845–1848 using sky blue to distinguish it from the Netherlands.', { type: 'h3', w: 320, h: 192, colors: ['#EA141D', '#FFFFFF', '#51ADDA'] })
    ]
  },
  {
    code: 'MCO',
    name: 'Monaco',
    region: 'Western',
    defaultCapital: 'Monaco',
    microstateCoords: [7.42, 43.73],
    flags: [
      f('mco_grimaldi_500', 'mc_1881.svg', 500, 2026, 'Lordship & Principality of Monaco (Grimaldi)', 'Monaco', 'Principality', 'Monaco', '5:4', ['#CE1126', '#FFFFFF'], 'Flag_of_Monaco.svg', 'Red and white heraldic bicolour of the House of Grimaldi.', 'Derived from Grimaldi lozengy arms since 1339 and codified in 1881.', { type: 'h2', w: 250, h: 200, colors: ['#CE1126', '#FFFFFF'] })
    ]
  },
  {
    code: 'ESP',
    name: 'Spain',
    region: 'Southern',
    defaultCapital: 'Madrid',
    flags: [
      f('esp_castile_500', 'es_1230.svg', 500, 1505, 'Kingdom of Castile and León', 'Castile & León', 'Monarchy', 'Toledo / Burgos', '3:2', ['#C8102E', '#FCD116', '#FFFFFF'], 'Flag_of_Castile_and_León.svg', 'Quartered castles of Castile and lions of León.', 'Core Christian kingdom of central Iberia united with Aragon in 1469.', { type: 'quarter', colors: ['#C8102E', '#FFFFFF', '#FFFFFF', '#C8102E'] }),
      f('esp_burgundy_1506', 'es_1506.svg', 1506, 1784, 'Spanish Empire (Cross of Burgundy)', 'Spanish Empire', 'Empire', 'Madrid', '3:2', ['#FFFFFF', '#AD1519'], 'Flag_of_Cross_of_Burgundy.svg', 'Red raguly saltire on white brought by Philip the Handsome.', 'Flew across Spanish Habsburg tercios and overseas colonies for nearly 300 years.', { type: 'saltire', bg: '#FFFFFF', cross: '#AD1519' }),
      f('esp_rojigualda_1785', 'es_1785.svg', 1785, 1930, 'Kingdom of Spain (Rojigualda)', 'Kingdom of Spain', 'Monarchy', 'Madrid', '3:2', ['#AA151B', '#F1BF00'], 'Flag_of_Spain_(1785-1873_and_1875-1931).svg', 'Red-yellow-red bands with crowned Bourbon oval shield.', 'Charles III introduced bright red and gold in 1785 for clear identification at sea.', { type: 'h3', colors: ['#AA151B', '#F1BF00', '#AA151B'], ratios: [1, 2, 1], emblemColor: '#AA151B', emblemAnchorX: 0.33 }),
      f('esp_republic_1931', 'es_1931.svg', 1931, 1938, 'Second Spanish Republic', 'Spanish Republic', 'Republic', 'Madrid', '3:2', ['#AA151B', '#F1BF00', '#630B57'], 'Flag_of_the_Second_Spanish_Republic.svg', 'Red, yellow, and Castilian murrey-purple tricolour.', 'Adopted upon Alfonso XIII’s abdication in 1931.', { type: 'h3', colors: ['#AA151B', '#F1BF00', '#630B57'], emblemColor: '#AA151B', emblemAnchorX: 0.33 }),
      f('esp_franco_1939', 'es_1945.svg', 1939, 1980, 'Spanish State (Francoist Spain)', 'Francoist Spain', 'Dictatorship', 'Madrid', '3:2', ['#AA151B', '#F1BF00', '#111111'], 'Flag_of_Spain_(1945–1977).svg', 'Rojigualda with the black Eagle of St. John and Pillars of Hercules.', 'Nationalist Civil War victory restored red-gold-red with the Imperial Eagle.', { type: 'h3', colors: ['#AA151B', '#F1BF00', '#AA151B'], ratios: [1, 2, 1], emblemColor: '#111111', emblemAnchorX: 0.33 }),
      f('esp_modern_1981', 'es_1981.svg', 1981, 2026, 'Kingdom of Spain (Constitutional)', 'Spain', 'Monarchy', 'Madrid', '3:2', ['#AA151B', '#F1BF00'], 'Flag_of_Spain.svg', 'Rojigualda bearing the democratic royal coat of arms.', 'Adopted in 1981 under Spain’s democratic 1978 Constitution.', { type: 'h3', colors: ['#AA151B', '#F1BF00', '#AA151B'], ratios: [1, 2, 1], emblemColor: '#AA151B', emblemAnchorX: 0.33 })
    ]
  },
  {
    code: 'CRD',
    name: 'Al-Andalus (Córdoba / Almohads)',
    region: 'Southern',
    defaultCapital: 'Córdoba / Seville',
    flags: [
      f('crd_umayyad_500', 'crd_756.svg', 500, 1031, 'Emirate & Caliphate of Córdoba', 'Caliphate of Córdoba', 'Caliphate', 'Córdoba', '3:2', ['#FFFFFF', '#166534'], 'Umayyad_Flag.svg', 'White banner of the Umayyad Caliphate in Al-Andalus.', 'Governed most of Iberia from Córdoba during Europe’s early Middle Ages.', { type: 'solid', bg: '#F8FAFC', hasEmblem: false }),
      f('crd_almohad_1032', 'crd_1147.svg', 1032, 1492, 'Almoravid, Almohad & Nasrid Al-Andalus', 'Almohad / Granada', 'Caliphate / Emirate', 'Seville / Granada', '3:2', ['#FFFFFF', '#0F172A', '#B91C1C'], 'Almohad_flag.svg', 'White Almohad standard bearing the geometric chessboard medallion.', 'Flew across southern Iberia until the 1492 fall of Granada.', { type: 'solid', bg: '#F8FAFC', centerDisk: '#0F172A', diskR: 38 })
    ]
  },
  {
    code: 'ARA',
    name: 'Crown of Aragon',
    region: 'Southern',
    defaultCapital: 'Zaragoza / Barcelona',
    flags: [
      f('ara_senyera_500', 'es_aragon.svg', 500, 1715, 'Crown of Aragon (Señal Real)', 'Crown of Aragon', 'Monarchy', 'Zaragoza', '3:2', ['#FCDD09', '#DA121A'], 'Siñal_d\'Aragón.svg', 'Four red bars on gold — Europe’s oldest surviving striped arms.', 'Flown across Aragon, Catalonia, Valencia, and the western Mediterranean until 1715.', { type: 'stripes', colors: ['#FCDD09', '#DA121A', '#FCDD09', '#DA121A', '#FCDD09', '#DA121A', '#FCDD09', '#DA121A', '#FCDD09'] })
    ]
  },
  {
    code: 'PRT',
    name: 'Portugal',
    region: 'Southern',
    defaultCapital: 'Lisbon',
    flags: [
      f('prt_county_500', 'pt_1095.svg', 500, 1184, 'County & Early Kingdom of Portugal', 'County of Portugal', 'Monarchy', 'Guimarães', '1:1', ['#FFFFFF', '#0038A8'], 'PortugueseFlag1095.svg', 'Azure cross on silver-white carried by Afonso Henriques.', 'Symbolized Portuguese independence from León in 1139–1143.', { type: 'cross', w: 220, h: 220, bg: '#FFFFFF', cross: '#0038A8' }),
      f('prt_quinas_1185', 'pt_1495.svg', 1185, 1640, 'Kingdom of Portugal (Quinas)', 'Kingdom of Portugal', 'Monarchy', 'Lisbon', '3:2', ['#FFFFFF', '#0038A8', '#D52B1E'], 'Flag_of_Portugal_(1495).svg', 'Five blue Quinas shields bordered by golden castles.', 'Carried across global oceans during the Portuguese Age of Discovery.', { type: 'solid', bg: '#FFFFFF', centerDisk: '#0038A8', diskR: 40 }),
      f('prt_monarchy_1641', 'pt_1830.svg', 1641, 1910, 'Constitutional Kingdom of Portugal', 'Portuguese Monarchy', 'Monarchy', 'Lisbon', '3:2', ['#0038A8', '#FFFFFF', '#FCD116'], 'Flag_of_Portugal_(1830).svg', 'Blue and white vertical bicolour bearing the royal arms.', 'Adopted after the 1820 Liberal Revolution.', { type: 'v2', colors: ['#0038A8', '#FFFFFF'], emblemColor: '#D52B1E', emblemX: 150 }),
      f('prt_republic_1911', 'pt_1911.svg', 1911, 2026, 'Portuguese Republic', 'Portugal', 'Republic', 'Lisbon', '3:2', ['#006600', '#FF0000', '#FFFF00'], 'Flag_of_Portugal.svg', 'Green and red centered on the golden Armillary Sphere and Quinas.', 'Adopted following the October 1910 republican revolution.', { type: 'v2', colors: ['#046A38', '#DA291C'], ratios: [2, 3], emblemColor: '#FFE900', emblemAnchorX: 0.40 })
    ]
  },
  {
    code: 'AND',
    name: 'Andorra',
    region: 'Southern',
    defaultCapital: 'Andorra la Vella',
    microstateCoords: [1.52, 42.51],
    flags: [
      f('and_co_principality_500', 'ad_1866.svg', 500, 2026, 'Co-Principality of Andorra', 'Andorra', 'Co-Principality', 'Andorra la Vella', '10:7', ['#0018A8', '#FEDF00', '#D52B1E'], 'Flag_of_Andorra.svg', 'Blue, yellow, and red blending France and Spain/Urgell with the Andorran shield.', 'Adopted in 1866 under the dual patronage of France and the Bishop of Urgell.', { type: 'v3', colors: ['#0018A8', '#FEDF00', '#D52B1E'], ratios: [1, 1.3, 1], emblemColor: '#C8102E' })
    ]
  },
  {
    code: 'ITA',
    name: 'Italy',
    region: 'Southern',
    defaultCapital: 'Rome',
    flags: [
      f('ita_lombard_500', 'it_1797.svg', 500, 1847, 'Italian Communes & Cisalpine Tricolore', 'Italian States', 'Republics / Duchies', 'Milan / Florence', '3:2', ['#009246', '#FFFFFF', '#CE2B37'], 'Flag_of_Italy.svg', 'Green, white, and red Italian Tricolore born in Reggio Emilia (1797).', 'United northern Italian civic guards during the Napoleonic era.', { type: 'v3', colors: ['#009246', '#FFFFFF', '#CE2B37'] }),
      f('ita_savoy_1848', 'it_1861.svg', 1848, 1945, 'Kingdom of Italy (House of Savoy)', 'Kingdom of Italy', 'Monarchy', 'Turin / Rome', '3:2', ['#009246', '#FFFFFF', '#CE2B37', '#0038A8'], 'Flag_of_Italy_(1861-1946).svg', 'Italian Tricolore charged with the crowned Savoy shield.', 'Led Italian unification (Risorgimento) under Victor Emmanuel II.', { type: 'v3', colors: ['#009246', '#FFFFFF', '#CE2B37'], emblemColor: '#CE2B37' }),
      f('ita_republic_1946', 'it_1946.svg', 1946, 2026, 'Italian Republic', 'Italy', 'Republic', 'Rome', '3:2', ['#009246', '#FFFFFF', '#CE2B37'], 'Flag_of_Italy.svg', 'Unadorned green, white, and red vertical tricolour.', 'The June 1946 constitutional referendum abolished the monarchy.', { type: 'v3', colors: ['#009246', '#FFFFFF', '#CE2B37'] })
    ]
  },
  {
    code: 'VEN',
    name: 'Republic of Venice',
    region: 'Southern',
    defaultCapital: 'Venice',
    flags: [
      f('ven_san_marco_500', 'it_venice.svg', 500, 1797, 'Most Serene Republic of Venice', 'Republic of Venice', 'Maritime Republic', 'Venice', '2:1', ['#C8102E', '#FCD116'], 'Flag_of_the_Republic_of_Venice.svg', 'Winged Lion of Saint Mark on crimson bordered by six sestieri tails.', 'Dominated Adriatic and Eastern Mediterranean trade for a millennium until 1797.', { type: 'solid', w: 360, h: 180, bg: '#B91C1C', centerDisk: '#FCD116', diskR: 40 })
    ]
  },
  {
    code: 'SAR',
    name: 'Kingdom of Sardinia / Savoy',
    region: 'Southern',
    defaultCapital: 'Turin',
    flags: [
      f('sar_savoy_500', 'it_sardinia.svg', 500, 1861, 'Duchy of Savoy & Kingdom of Sardinia', 'Savoy / Sardinia', 'Monarchy', 'Turin', '3:2', ['#0038A8', '#C8102E', '#FFFFFF'], 'Flag_of_the_Kingdom_of_Sardinia.svg', 'Royal blue field bearing the quartered Savoy and St. George cross canton.', 'Piedmont-Sardinia unified Italy into the Kingdom of Italy in 1861.', { type: 'solid', bg: '#0038A8', cantonBox: '#C8102E' })
    ]
  },
  {
    code: 'SIC',
    name: 'Kingdom of Two Sicilies / Naples',
    region: 'Southern',
    defaultCapital: 'Naples',
    flags: [
      f('sic_bourbon_500', 'it_sicilies.svg', 500, 1861, 'Kingdoms of Naples, Sicily & Two Sicilies', 'Two Sicilies', 'Monarchy', 'Naples / Palermo', '3:2', ['#FFFFFF', '#C8102E', '#0038A8'], 'Flag_of_the_Kingdom_of_the_Two_Sicilies_(1816).svg', 'White banner bearing the Bourbon-Two Sicilies royal coat of arms.', 'Governed southern Italy and Sicily until Garibaldi’s 1860–61 expedition.', { type: 'solid', bg: '#F8FAFC', centerDisk: '#0038A8', diskR: 40 })
    ]
  },
  {
    code: 'PAP',
    name: 'Papal States',
    region: 'Southern',
    defaultCapital: 'Rome',
    flags: [
      f('pap_early_500', 'pap_1523.svg', 500, 1807, 'Papal States (Keys of St. Peter Banner)', 'Papal States', 'Theocracy', 'Rome', '3:2', ['#C8102E', '#FCD116'], 'Flag_of_the_Papal_States,_ca._1523.svg', 'Crimson and gold papal war/state standard bearing crossed Keys and Papal Tiara.', 'Governed central Italy across the Middle Ages and Renaissance until Napoleon’s annexation in 1808.', { type: 'solid', bg: '#C8102E', centerDisk: '#FCD116', diskR: 42 }),
      f('pap_1808', 'pap_1808.svg', 1808, 1870, 'Papal States (Yellow & White Banner)', 'Papal States', 'Theocracy', 'Rome', '3:2', ['#FFE000', '#FFFFFF'], 'Flag_of_the_Papal_States_(1808-1870).svg', 'Gold and white vertical/diagonal papal state flag adopted under Pope Pius VII.', 'Replaced traditional Roman crimson-gold in 1808 and flew until the 1870 Capture of Rome.', { type: 'v2', colors: ['#FFE000', '#FFFFFF'] })
    ]
  },
  {
    code: 'VAT',
    name: 'Vatican City (Holy See)',
    region: 'Southern',
    defaultCapital: 'Vatican City',
    microstateCoords: [12.45, 41.90],
    flags: [
      f('vat_papal_500', 'va_1808.svg', 500, 1870, 'Holy See / Papal States', 'Holy See', 'Theocracy', 'Rome', '3:2', ['#FFE000', '#FFFFFF'], 'Flag_of_the_Papal_States_(1808-1870).svg', 'Gold and white banner of the Holy See.', 'Precursor to the 1929 Vatican City State flag.', { type: 'v2', colors: ['#FFE000', '#FFFFFF'] }),
      f('vat_vatican_1871', 'va_1929.svg', 1871, 2026, 'Vatican City State (Holy See)', 'Vatican City', 'Theocracy', 'Vatican City', '1:1', ['#FFE000', '#FFFFFF'], 'Flag_of_the_Vatican_City.svg', 'Gold and white square flag with crossed Keys of St. Peter and Tiara.', 'Confirmed by the 1929 Lateran Treaty establishing Vatican City.', { type: 'v2', w: 220, h: 220, colors: ['#FFE000', '#FFFFFF'], emblemColor: '#D4AF37', emblemX: 165 })
    ]
  },
  {
    code: 'SMR',
    name: 'San Marino',
    region: 'Southern',
    defaultCapital: 'City of San Marino',
    microstateCoords: [12.46, 43.94],
    flags: [
      f('smr_republic_500', 'sm_1862.svg', 500, 2026, 'Most Serene Republic of San Marino', 'San Marino', 'Republic', 'San Marino', '4:3', ['#FFFFFF', '#5EB6E4'], 'Flag_of_San_Marino.svg', 'White (peace/snow) and sky-blue (liberty) with the Three Towers of Monte Titano.', 'World’s oldest surviving republic (founded 301 CE); flag standardized in 1862.', { type: 'h2', w: 280, h: 210, colors: ['#FFFFFF', '#5EB6E4'], emblemColor: '#D4AF37' })
    ]
  },
  {
    code: 'MLT',
    name: 'Malta',
    region: 'Southern',
    defaultCapital: 'Valletta',
    microstateCoords: [14.51, 35.90],
    flags: [
      f('mlt_knights_500', 'mt_1530.svg', 500, 1813, 'Order of Saint John (Knights of Malta)', 'Malta (Knights)', 'Monastic Order', 'Valletta', '3:2', ['#CE1126', '#FFFFFF'], 'Flag_of_the_Sovereign_Military_Order_of_Malta.svg', 'Crimson banner with the white cross of the Knights of St. John.', 'Held Malta from 1530 through the Great Siege of 1565 until formal cession to Britain.', { type: 'cross', bg: '#CE1126', cross: '#FFFFFF' }),
      f('mlt_colony_1814', 'mt_1923.svg', 1814, 1963, 'Crown Colony of Malta (British Empire)', 'British Malta', 'Colony', 'Valletta', '2:1', ['#012169', '#FFFFFF', '#CF142B'], 'Flag_of_Malta_(1923–1943).svg', 'British Blue Ensign defaced with the white-and-red shield of Malta.', 'Adopted while Malta served as Britain’s Mediterranean naval headquarters from the 1814 Treaty of Paris until 1964 independence.', { type: 'solid', w: 360, h: 180, bg: '#012169', emblemColor: '#CF142B' }),
      f('mlt_modern_1964', 'mt_1964.svg', 1964, 2026, 'State & Republic of Malta', 'Malta', 'Republic', 'Valletta', '3:2', ['#FFFFFF', '#CF142B'], 'Flag_of_Malta.svg', 'White and red bicolour bearing the George Cross in the upper hoist.', 'Adopted upon independence in 1964 honoring WWII gallantry.', { type: 'v2', colors: ['#FFFFFF', '#CF142B'], emblemColor: '#94A3B8', emblemX: 40 })
    ]
  },
  {
    code: 'GRC',
    name: 'Greece',
    region: 'Southern',
    defaultCapital: 'Athens',
    flags: [
      f('grc_byz_500', 'gr_1400.svg', 500, 1821, 'Byzantine & Orthodox Rum Heritage', 'Byzantine Greece', 'Empire', 'Constantinople', '3:2', ['#881337', '#FCD116'], 'Palaiologos_dynasty_flag.svg', 'Imperial Tetragrammic Cross of the Palaiologoi.', 'Embodied Greek Orthodox cultural continuity until the 1821 War of Independence.', { type: 'cross', bg: '#881337', cross: '#FCD116' }),
      f('grc_kingdom_1822', 'gr_1822.svg', 1822, 1969, 'Kingdom & Early Republic of Greece', 'Kingdom of Greece', 'Monarchy', 'Athens', '3:2', ['#0D5EAF', '#FFFFFF'], 'Flag_of_Greece_(1822-1978).svg', 'White Greek cross centered on Aegean blue.', 'Adopted at the 1822 Epidaurus National Assembly.', { type: 'cross', bg: '#0D5EAF', cross: '#FFFFFF' }),
      f('grc_modern_1970', 'gr_1978.svg', 1970, 2026, 'Hellenic Republic', 'Greece', 'Republic', 'Athens', '3:2', ['#0D5EAF', '#FFFFFF'], 'Flag_of_Greece.svg', 'Nine blue-and-white stripes with canton cross.', 'Made sole national flag in 1978 after restoration of democracy.', { type: 'stripes', colors: ['#0D5EAF', '#FFFFFF', '#0D5EAF', '#FFFFFF', '#0D5EAF', '#FFFFFF', '#0D5EAF', '#FFFFFF', '#0D5EAF'], cantonCross: { bg: '#0D5EAF', fg: '#FFFFFF' } })
    ]
  },
  {
    code: 'CYP',
    name: 'Cyprus',
    region: 'Southern',
    defaultCapital: 'Nicosia',
    microstateCoords: [33.38, 35.19],
    flags: [
      f('cyp_lusignan_500', 'cy_1192.svg', 500, 1877, 'Byzantine, Lusignan, Venetian & Ottoman Cyprus', 'Cyprus (Historical)', 'Monarchy / Province', 'Nicosia', '3:2', ['#FFFFFF', '#FCD116', '#C8102E'], 'Coat_of_Arms_of_the_House_of_Lusignan_(Kings_of_Cyprus_and_Jerusalem).svg', 'Quartered Jerusalem cross, Lusignan bars, and Armenian/Cypriot lions.', 'Crusader Kingdom of Cyprus ruled the island before Venetian and Ottoman administration.', { type: 'quarter', colors: ['#FFFFFF', '#93C5FD', '#FCD116', '#FFFFFF'], emblemColor: '#C8102E' }),
      f('cyp_colony_1878', 'cy_1922.svg', 1878, 1959, 'British Cyprus (Protectorate & Crown Colony)', 'British Cyprus', 'Colony', 'Nicosia', '2:1', ['#012169', '#C8102E', '#FCD116'], 'Flag_of_Cyprus_(1922–1960).svg', 'British Blue Ensign charged with two crimson lions passant.', 'Flown under British colonial administration from the 1878 Cyprus Convention until 1960 independence.', { type: 'solid', w: 360, h: 180, bg: '#012169', emblemColor: '#FCD116' }),
      f('cyp_modern_1960', 'cy_1960.svg', 1960, 2026, 'Republic of Cyprus', 'Cyprus', 'Republic', 'Nicosia', '3:2', ['#FFFFFF', '#D57800', '#4E5B31'], 'Flag_of_Cyprus.svg', 'Copper-orange island silhouette above crossed olive branches on white.', 'Designed in 1960 to unite Greek and Turkish Cypriots under neutral peace emblems.', { type: 'solid', bg: '#FFFFFF', centerDisk: '#D57800', diskR: 36 })
    ]
  }
];

module.exports = WEST_SOUTH;
