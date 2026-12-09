(() => {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const XLINK_NS = 'http://www.w3.org/1999/xlink';

  const state = {
    minYear: 500,
    maxYear: 2026,
    currentYear: 1914,
    activeSnapshotYear: null,
    isPlaying: false,
    playbackSpeed: 2,
    viewMode: 'map', // 'map' | 'grid'
    territoryMode: 'lineage', // 'lineage' | 'imperial'
    projectionType: 'azimuthal', // 'azimuthal' | 'mercator'
    showLabels: true,
    selectedCode: 'FRA',
    searchQuery: '',
    regionFilter: 'all',
    govFilter: 'all',
    gridSort: 'name',
    pinnedFlagIds: [],
    isCompareOpen: false,
    isInspectorCollapsed: false
  };

  let dataset = null;
  let availableSnapshots = [];
  let countryMap = new Map();
  let flagById = new Map();
  let snapshotCache = new Map(); // year -> GeoJSON
  let currentEuropeFeatures = [];
  let renderedNodes = [];
  let renderedMicrostates = [];
  let renderedSnapshotKey = '';
  let mapZoomController = null;
  let pathGenerator = null;
  let projection = null;
  let playTimer = null;
  let snapshotFetchSeq = 0;

  const els = {
    headerYearBadge: document.getElementById('header-year-badge'),
    searchInput: document.getElementById('search-input'),
    regionFilter: document.getElementById('region-filter'),
    govFilter: document.getElementById('gov-filter'),
    modeLineageBtn: document.getElementById('mode-lineage'),
    modeImperialBtn: document.getElementById('mode-imperial'),
    viewMapBtn: document.getElementById('view-map-btn'),
    viewGridBtn: document.getElementById('view-grid-btn'),
    openCompareBtn: document.getElementById('open-compare-btn'),
    compareCount: document.getElementById('compare-count'),

    mapView: document.getElementById('map-view'),
    gridView: document.getElementById('grid-view'),
    mapSvg: document.getElementById('europe-map-svg'),
    mapZoomLayer: document.getElementById('map-zoom-layer'),
    mapClipDefs: document.getElementById('map-clip-defs'),
    graticuleLayer: document.getElementById('graticule-layer'),
    contextLandLayer: document.getElementById('context-land-layer'),
    countriesLayer: document.getElementById('countries-layer'),
    microstatesLayer: document.getElementById('microstates-layer'),
    labelsLayer: document.getElementById('labels-layer'),
    mapTooltip: document.getElementById('map-tooltip'),

    hudEraTag: document.getElementById('hud-era-tag'),
    hudMatchCount: document.getElementById('hud-match-count'),
    hudEraTitle: document.getElementById('hud-era-title'),
    hudEraDesc: document.getElementById('hud-era-desc'),
    mapSnapshotBadge: document.getElementById('map-snapshot-badge'),
    mapLoadingPill: document.getElementById('map-loading-pill'),

    zoomInBtn: document.getElementById('zoom-in-btn'),
    zoomOutBtn: document.getElementById('zoom-out-btn'),
    zoomResetBtn: document.getElementById('zoom-reset-btn'),
    toggleLabelsBtn: document.getElementById('toggle-labels-btn'),
    toggleProjBtn: document.getElementById('toggle-proj-btn'),

    gridYearLabel: document.getElementById('grid-year-label'),
    gridSummaryText: document.getElementById('grid-summary-text'),
    gridSortSelect: document.getElementById('grid-sort-select'),
    flagGridContainer: document.getElementById('flag-grid-container'),

    inspectorDrawer: document.getElementById('inspector-drawer'),
    closeInspectorBtn: document.getElementById('close-inspector-btn'),
    inspRegion: document.getElementById('insp-region'),
    inspCode: document.getElementById('insp-code'),
    inspCountryName: document.getElementById('insp-country-name'),
    inspFlagImg: document.getElementById('insp-flag-img'),
    inspFlagFallback: document.getElementById('insp-flag-fallback'),
    inspRatio: document.getElementById('insp-ratio'),
    inspColors: document.getElementById('insp-colors'),
    inspWikiLink: document.getElementById('insp-wiki-link'),
    inspRegimeName: document.getElementById('insp-regime-name'),
    inspImperialBanner: document.getElementById('insp-imperial-banner'),
    inspPinBtn: document.getElementById('insp-pin-btn'),
    inspFocusMapBtn: document.getElementById('insp-focus-map-btn'),
    inspDates: document.getElementById('insp-dates'),
    inspGov: document.getElementById('insp-gov'),
    inspCapital: document.getElementById('insp-capital'),
    inspDuration: document.getElementById('insp-duration'),
    inspWhyChanged: document.getElementById('insp-why-changed'),
    inspSymbolism: document.getElementById('insp-symbolism'),
    inspChainCount: document.getElementById('insp-chain-count'),
    inspSuccessionChain: document.getElementById('insp-succession-chain'),

    playPauseBtn: document.getElementById('play-pause-btn'),
    playIcon: document.getElementById('play-icon'),
    playLabel: document.getElementById('play-label'),
    speedSelect: document.getElementById('speed-select'),
    yearInput: document.getElementById('year-input'),
    yearSlider: document.getElementById('year-slider'),
    sliderTicks: document.getElementById('slider-ticks'),
    eraBookmarks: document.getElementById('era-bookmarks'),

    compareModal: document.getElementById('compare-modal'),
    compareBackdrop: document.getElementById('compare-backdrop'),
    closeCompareBtn: document.getElementById('close-compare-btn'),
    clearCompareBtn: document.getElementById('clear-compare-btn'),
    comparePresetsList: document.getElementById('compare-presets-list'),
    compareColumns: document.getElementById('compare-columns')
  };

  function createSvgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    return el;
  }

  function clampYear(y) {
    const num = Math.round(Number(y));
    if (Number.isNaN(num)) return state.currentYear;
    return Math.max(state.minYear, Math.min(state.maxYear, num));
  }

  function buildGradientCss(colors) {
    if (!colors || colors.length === 0) return '#2A2F3A';
    if (colors.length === 1) return colors[0];
    const step = 100 / colors.length;
    const stops = colors.map((c, i) => `${c} ${(i * step).toFixed(1)}% ${((i + 1) * step).toFixed(1)}%`);
    return `linear-gradient(180deg, ${stops.join(', ')})`;
  }

  function resolveFlagSrc(flag) {
    const raw = flag.svgUrl || `assets/flags/${flag.flagFile}`;
    return raw.replace(/^\/+/, '');
  }

  function attachHtmlImageFallback(imgEl, flag, fallbackEl = null) {
    imgEl.dataset.fallbackStep = '0';
    imgEl.style.display = '';
    if (fallbackEl) fallbackEl.classList.add('hidden');

    imgEl.onerror = () => {
      const step = imgEl.dataset.fallbackStep;
      if (step === '0' && flag.wikimediaUrl) {
        imgEl.dataset.fallbackStep = '1';
        imgEl.src = flag.wikimediaUrl;
        return;
      }
      imgEl.style.display = 'none';
      if (fallbackEl) {
        fallbackEl.style.background = buildGradientCss(flag.colors);
        fallbackEl.textContent = flag.shortName || '';
        fallbackEl.classList.remove('hidden');
      } else if (imgEl.parentElement) {
        imgEl.parentElement.style.background = buildGradientCss(flag.colors);
      }
    };
  }

  function getActiveFlag(country, year) {
    return (
      country.flags.find((f) => year >= f.startYear && year <= f.endYear) ||
      country.flags[0]
    );
  }

  function isCountryActiveInYear(country, year) {
    return country.flags.some((f) => year >= f.startYear && year <= f.endYear);
  }

  function findNearestSnapshotYear(year) {
    const list = availableSnapshots.length ? availableSnapshots : [1914];
    let best = list[0];
    let bestDiff = Infinity;
    for (const s of list) {
      const diff = Math.abs(s - year);
      if (diff < bestDiff) {
        bestDiff = diff;
        best = s;
      }
    }
    return best;
  }

  function matchesFilters(country, year, ignoreYearRange = false) {
    if (!ignoreYearRange && !isCountryActiveInYear(country, year)) {
      return false;
    }
    if (state.regionFilter !== 'all' && country.region !== state.regionFilter) {
      return false;
    }
    const active = getActiveFlag(country, year);
    if (state.govFilter !== 'all') {
      const gov = (active.governmentType || '').toLowerCase();
      if (!gov.includes(state.govFilter.toLowerCase())) return false;
    }
    const q = state.searchQuery.trim().toLowerCase();
    if (q) {
      const hay = [
        country.name,
        country.code,
        country.region,
        active.regimeName,
        active.shortName,
        active.governmentType,
        active.whyChanged,
        active.symbolism,
        ...country.flags.map((f) => f.regimeName)
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }

  function getNearestBookmark(year) {
    let best = dataset.bookmarks[0];
    let bestDiff = Infinity;
    for (const bm of dataset.bookmarks) {
      const diff = Math.abs(bm.year - year);
      if (diff < bestDiff) {
        bestDiff = diff;
        best = bm;
      }
    }
    return { bookmark: best, exact: bestDiff <= 4 };
  }

  // Filter multi-polygons to polygons intersecting Europe so overseas colonies do not distort bounds
  function ringInEurope(ring) {
    if (!ring || !ring.length) return false;
    let minLon = Infinity, maxLon = -Infinity, minLat = Infinity, maxLat = -Infinity;
    for (const pt of ring) {
      if (pt[0] < minLon) minLon = pt[0];
      if (pt[0] > maxLon) maxLon = pt[0];
      if (pt[1] < minLat) minLat = pt[1];
      if (pt[1] > maxLat) maxLat = pt[1];
    }
    return maxLon >= -28 && minLon <= 64 && maxLat >= 30 && minLat <= 74;
  }

  function extractEuropeanGeometry(feature) {
    const geom = feature.geometry;
    if (!geom) return null;
    if (geom.type === 'Polygon') {
      return ringInEurope(geom.coordinates[0]) ? feature : null;
    }
    if (geom.type === 'MultiPolygon') {
      const euroPolys = geom.coordinates.filter((poly) => ringInEurope(poly[0]));
      if (!euroPolys.length) return null;
      return {
        type: 'Feature',
        properties: feature.properties,
        geometry: {
          type: 'MultiPolygon',
          coordinates: euroPolys
        }
      };
    }
    return null;
  }

  function sampleOuterRing(ring) {
    if (!ring || !ring.length) return { geoCentroid: [0, 0], pts: [] };
    let sumLon = 0;
    let sumLat = 0;
    let count = 0;
    const pts = [];
    const step = Math.max(1, Math.floor(ring.length / 24));
    for (let i = 0; i < ring.length; i++) {
      const c = ring[i];
      if (!c || !Number.isFinite(c[0]) || !Number.isFinite(c[1])) continue;
      sumLon += c[0];
      sumLat += c[1];
      count++;
      if (i % step === 0) {
        const p = projection(c);
        if (p && Number.isFinite(p[0]) && Number.isFinite(p[1])) pts.push(p);
      }
    }
    return {
      geoCentroid: count ? [sumLon / count, sumLat / count] : [0, 0],
      pts
    };
  }

  function minSampledDist(ptsA, ptsB) {
    if (!ptsA.length || !ptsB.length) return Infinity;
    let minD2 = Infinity;
    for (let i = 0; i < ptsA.length; i++) {
      const ax = ptsA[i][0];
      const ay = ptsA[i][1];
      for (let j = 0; j < ptsB.length; j++) {
        const dx = ax - ptsB[j][0];
        const dy = ay - ptsB[j][1];
        const d2 = dx * dx + dy * dy;
        if (d2 < minD2) minD2 = d2;
      }
    }
    return Math.sqrt(minD2);
  }

  function resolveClusterPolity(baseCountry, baseMatch, cluster, year) {
    if (!baseCountry || !cluster || !cluster.geoCentroid) {
      return { country: baseCountry, isSubject: Boolean(baseMatch && baseMatch.isSubject), sovereign: null };
    }
    const [lon, lat] = cluster.geoCentroid;
    const pick = (code, sovereign) => {
      const target = countryMap.get(code);
      return target
        ? { country: target, isSubject: true, sovereign }
        : { country: baseCountry, isSubject: Boolean(baseMatch && baseMatch.isSubject), sovereign: null };
    };

    if (baseCountry.code === 'GBR') {
      if (lon >= 60.0 && lat <= 38.0) return pick('IND', 'United Kingdom');
      if (lon >= 31.8 && lon <= 35.0 && lat >= 34.2 && lat <= 35.9) return pick('CYP', 'United Kingdom');
      if (lon >= 14.0 && lon <= 15.0 && lat >= 35.5 && lat <= 36.3) return pick('MLT', 'United Kingdom');
      if (lon >= 24.0 && lon <= 34.2 && lat >= 22.0 && lat < 32.2) return pick('EGY', 'United Kingdom');
      if (lon >= 34.0 && lon <= 36.2 && lat >= 29.3 && lat <= 33.4 && year >= 1918) return pick('PAL', 'United Kingdom');
      if (lon >= -10.8 && lon <= -5.4 && lat >= 51.2 && lat <= 55.5 && year <= 1921 && state.territoryMode === 'lineage' && cluster.totalArea > 180) {
        return pick('IRL', 'United Kingdom');
      }
    } else if (baseCountry.code === 'FRA') {
      if (lon >= 7.5 && lon <= 11.8 && lat < 37.6) return pick('TUN', 'France');
      if (lon >= -2.5 && lon < 7.5 && lat < 37.5) return pick('DZA', 'France');
      if (lon < -2.5 && lat < 36.0) return pick('MAR', 'France');
      if (lon > 34.5 && lat >= 32.0 && lat <= 37.5) return pick('SYR', 'France');
    } else if (baseCountry.code === 'ITA') {
      if (lon >= 9.5 && lon <= 25.5 && lat < 33.5) return pick('LBY', 'Italy');
    } else if (baseCountry.code === 'ESP') {
      if (lon >= -7.0 && lon < -1.0 && lat < 35.95 && cluster.totalArea > 15) return pick('MAR', 'Spain');
    } else if (baseCountry.code === 'DNK') {
      if (lon >= -25.5 && lon <= -12.5 && lat >= 63 && lat <= 67.2) return pick('ISL', 'Denmark');
      if (lon < -26 && lat > 58) return pick('GRL', 'Denmark');
      if (lon >= 4.5 && lon <= 31 && lat >= 57.9 && year <= 1814 && state.territoryMode === 'lineage') {
        return pick('NOR', 'Denmark');
      }
    }

    return { country: baseCountry, isSubject: Boolean(baseMatch && baseMatch.isSubject), sovereign: null };
  }

  function splitIntoTerritoryClusters(euroFeature, baseCountry, baseMatch, year) {
    const geom = euroFeature.geometry;
    if (!geom) return [];
    const rawPolys = geom.type === 'Polygon'
      ? [geom.coordinates]
      : geom.type === 'MultiPolygon'
        ? geom.coordinates
        : [];

    const items = [];
    for (const polyCoords of rawPolys) {
      if (!polyCoords || !polyCoords.length) continue;
      const subFeature = {
        type: 'Feature',
        properties: euroFeature.properties,
        geometry: { type: 'Polygon', coordinates: polyCoords }
      };
      const bounds = pathGenerator.bounds(subFeature);
      if (
        !bounds ||
        !Number.isFinite(bounds[0][0]) ||
        !Number.isFinite(bounds[0][1]) ||
        !Number.isFinite(bounds[1][0]) ||
        !Number.isFinite(bounds[1][1])
      ) {
        continue;
      }
      if (Math.max(bounds[1][0] - bounds[0][0], bounds[1][1] - bounds[0][1]) < 0.35) continue;
      const area = pathGenerator.area(subFeature);
      const centroid = pathGenerator.centroid(subFeature);
      const { geoCentroid, pts } = sampleOuterRing(polyCoords[0]);
      const polyProbe = resolveClusterPolity(baseCountry, baseMatch, { geoCentroid, totalArea: area }, year);
      items.push({
        coords: polyCoords,
        bounds,
        area,
        centroid,
        geoCentroid,
        samplePts: pts,
        resolvedCode: polyProbe && polyProbe.country ? polyProbe.country.code : null
      });
    }

    if (!items.length) return [];

    const n = items.length;
    const visited = new Array(n).fill(false);
    const clusters = [];

    const arePolysAdjacent = (a, b) => {
      if (a.resolvedCode !== b.resolvedCode) return false;
      const dx = Math.max(0, a.bounds[0][0] - b.bounds[1][0], b.bounds[0][0] - a.bounds[1][0]);
      const dy = Math.max(0, a.bounds[0][1] - b.bounds[1][1], b.bounds[0][1] - a.bounds[1][1]);
      const bboxGap = Math.hypot(dx, dy);
      if (bboxGap > 22) return false;
      const vDist = minSampledDist(a.samplePts, b.samplePts);
      const dist = Math.max(bboxGap, vDist);
      return dist <= 7 || (Math.min(a.area, b.area) < 42 && dist <= 22);
    };

    for (let i = 0; i < n; i++) {
      if (visited[i]) continue;
      visited[i] = true;
      const queue = [i];
      const members = [];
      while (queue.length) {
        const cur = queue.shift();
        members.push(items[cur]);
        for (let j = 0; j < n; j++) {
          if (!visited[j] && arePolysAdjacent(items[cur], items[j])) {
            visited[j] = true;
            queue.push(j);
          }
        }
      }

      members.sort((a, b) => b.area - a.area);
      const primary = members[0];
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      let totalArea = 0;
      for (const m of members) {
        if (m.bounds[0][0] < minX) minX = m.bounds[0][0];
        if (m.bounds[0][1] < minY) minY = m.bounds[0][1];
        if (m.bounds[1][0] > maxX) maxX = m.bounds[1][0];
        if (m.bounds[1][1] > maxY) maxY = m.bounds[1][1];
        totalArea += m.area;
      }

      const clusterFeature = members.length === 1
        ? { type: 'Feature', properties: euroFeature.properties, geometry: { type: 'Polygon', coordinates: primary.coords } }
        : { type: 'Feature', properties: euroFeature.properties, geometry: { type: 'MultiPolygon', coordinates: members.map((m) => m.coords) } };

      const d = pathGenerator(clusterFeature);
      if (!d) continue;

      clusters.push({
        feature: clusterFeature,
        d,
        bounds: [[minX, minY], [maxX, maxY]],
        centroid: primary.centroid,
        geoCentroid: primary.geoCentroid,
        totalArea
      });
    }

    clusters.sort((a, b) => b.totalArea - a.totalArea);
    return clusters;
  }

  // ==================== INITIALIZATION ====================
  async function init() {
    if (window.location.protocol === 'file:' && window.EUROPE_FLAGS_TIMELINE_DATA) {
      dataset = window.EUROPE_FLAGS_TIMELINE_DATA;
    } else {
      try {
        const res = await fetch('data/europeFlagsTimeline.json');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        dataset = await res.json();
      } catch (err) {
        if (window.EUROPE_FLAGS_TIMELINE_DATA) {
          dataset = window.EUROPE_FLAGS_TIMELINE_DATA;
        } else {
          console.error('Failed to load europeFlagsTimeline.json:', err);
          els.hudEraTitle.textContent = 'Dataset Load Error';
          els.hudEraDesc.textContent = 'Serve this application via HTTP (e.g., node server.js).';
          return;
        }
      }
    }

    state.minYear = dataset.meta.minYear;
    state.maxYear = dataset.meta.maxYear;
    state.currentYear = dataset.meta.defaultYear || 1914;
    availableSnapshots = [...(dataset.snapshotYears || [])];

    for (const c of dataset.countries) {
      countryMap.set(c.code, c);
      for (const f of c.flags) {
        flagById.set(f.id, { flag: f, country: c });
      }
    }

    setupD3Projection();
    buildTimelineBookmarks();
    buildComparePresets();
    bindEvents();
    discoverBasemapSnapshots();

    renderAll();
    loadAndRenderSnapshotForYear(state.currentYear);
  }

  function setupD3Projection() {
    const geo = window.GeoEngine.getD3Geo();
    if (state.projectionType === 'mercator') {
      projection = geo.geoMercator()
        .center([15, 54])
        .scale(660)
        .translate([500, 360]);
    } else {
      projection = geo.geoAzimuthalEqualArea()
        .center([15, 53])
        .scale(960)
        .translate([500, 365]);
    }
    pathGenerator = geo.geoPath(projection);

    els.graticuleLayer.innerHTML = '';
    if (geo.geoGraticule) {
      els.graticuleLayer.appendChild(
        createSvgEl('path', {
          d: pathGenerator(geo.geoGraticule()),
          class: 'graticule-path'
        })
      );
    }

    if (!mapZoomController) {
      mapZoomController = window.GeoEngine.attachMapZoom(els.mapSvg, els.mapZoomLayer);
    }
  }

  async function discoverBasemapSnapshots() {
    try {
      const res = await fetch(
        'https://cdn.jsdelivr.net/gh/aourednik/historical-basemaps@master/geojson/index.json'
      );
      if (!res.ok) return;
      const idx = await res.json();
      const years = Array.isArray(idx)
        ? idx.map((item) => Number(item.year)).filter((n) => Number.isFinite(n) && n >= 400)
        : Object.keys(idx)
            .map((k) => Number(String(k).replace(/\D+/g, '')))
            .filter((n) => Number.isFinite(n) && n >= 400);
      if (years.length > 5) {
        availableSnapshots = [...new Set(years)].sort((a, b) => a - b);
      }
    } catch (_) {
      // Retain default snapshot list
    }
  }

  async function fetchSnapshotGeoJson(snapYear) {
    if (snapshotCache.has(snapYear)) {
      return { geojson: snapshotCache.get(snapYear), usedYear: snapYear };
    }
    const candidates = snapYear === 1648 ? [1648, 1650] : [snapYear];
    let lastErr = null;
    for (const candidateYear of candidates) {
      if (snapshotCache.has(candidateYear)) {
        return { geojson: snapshotCache.get(candidateYear), usedYear: candidateYear };
      }
      const url = `https://cdn.jsdelivr.net/gh/aourednik/historical-basemaps@master/geojson/world_${candidateYear}.geojson`;
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const geojson = await res.json();
        snapshotCache.set(candidateYear, geojson);
        return { geojson, usedYear: candidateYear };
      } catch (err) {
        lastErr = err;
      }
    }
    throw lastErr || new Error(`Unable to fetch snapshot ${snapYear}`);
  }

  async function loadAndRenderSnapshotForYear(year) {
    const snapYear = findNearestSnapshotYear(year);
    els.mapSnapshotBadge.textContent = `world_${snapYear}.geojson`;

    const targetKey = `${snapYear}:${state.territoryMode}:${state.projectionType}`;
    if (renderedSnapshotKey === targetKey && snapshotCache.has(snapYear)) {
      updateRenderedMapNodes(snapYear);
      return;
    }

    const reqId = ++snapshotFetchSeq;
    els.mapLoadingPill.classList.remove('hidden');

    try {
      const { geojson, usedYear } = await fetchSnapshotGeoJson(snapYear);
      if (reqId !== snapshotFetchSeq) return;
      state.activeSnapshotYear = usedYear;
      els.mapSnapshotBadge.textContent = `world_${usedYear}.geojson`;
      els.mapLoadingPill.classList.add('hidden');
      renderMapSnapshot(geojson, usedYear);
    } catch (err) {
      if (reqId !== snapshotFetchSeq) return;
      els.mapLoadingPill.classList.add('hidden');
      console.error('GeoJSON fetch error:', err);
      els.hudMatchCount.textContent = 'GeoJSON Offline / Unreachable';
      els.hudEraDesc.textContent =
        'Unable to reach jsDelivr CDN for aourednik/historical-basemaps. Grid View, Inspector, and Comparison remain active.';
    }
  }

  // ==================== MAP RENDERER (<clipPath> + pathGenerator.bounds) ====================
  function parseAspectRatio(str) {
    if (!str || typeof str !== 'string') return 1.5;
    const parts = str.split(':').map(Number);
    if (parts.length === 2 && Number.isFinite(parts[0]) && Number.isFinite(parts[1]) && parts[0] > 0 && parts[1] > 0) {
      return parts[0] / parts[1];
    }
    return 1.5;
  }

  function getNordicCrossMetrics(flag) {
    const f = (flag && flag.flagFile) || '';
    if (f.startsWith('no_1821')) {
      return { vx: [6 / 22, 10 / 22], hy: [6 / 16, 10 / 16], innerVx: [7 / 22, 9 / 22], innerHy: [7 / 16, 9 / 16] };
    }
    if (f.startsWith('is_1915')) {
      return { vx: [7 / 25, 11 / 25], hy: [7 / 18, 11 / 18], innerVx: [8 / 25, 10 / 25], innerHy: [8 / 18, 10 / 18] };
    }
    if (f.startsWith('fi_1918')) {
      return { vx: [5 / 18, 8 / 18], hy: [4 / 11, 7 / 11] };
    }
    if (f.startsWith('dk_') || f.startsWith('no_1537')) {
      return { vx: [12 / 37, 16 / 37], hy: [12 / 28, 16 / 28] };
    }
    return { vx: [5 / 16, 7 / 16], hy: [4 / 10, 6 / 10] };
  }

  function computeTwoLayerRect(flag, x0, y0, w, h) {
    const layout = (flag && flag.layout) || {};
    if (!layout.hasEmblem) {
      return {
        x: x0,
        y: y0,
        width: w,
        height: h,
        preserveAspectRatio: 'none',
        mode: 'stretch'
      };
    }

    const ratio = parseAspectRatio(flag && flag.aspectRatio);
    const type = layout.type || 'solid';
    const anchorX = typeof layout.emblemAnchorX === 'number' ? layout.emblemAnchorX : 0.5;
    const polyRatio = w / Math.max(1, h);

    if (type === 'h2' || type === 'h3' || type === 'stripes') {
      const idealW = h * ratio;
      if (idealW <= w) {
        let imgX = x0 + w * 0.5 - idealW * anchorX;
        imgX = Math.max(x0, Math.min(x0 + w - idealW, imgX));
        return {
          x: imgX,
          y: y0,
          width: idealW,
          height: h,
          preserveAspectRatio: 'xMidYMid meet',
          mode: 'h-align'
        };
      }
      if (idealW <= w * 1.95) {
        let imgX = x0 + w * 0.5 - idealW * anchorX;
        imgX = Math.max(x0 + w - idealW, Math.min(x0, imgX));
        return {
          x: imgX,
          y: y0,
          width: idealW,
          height: h,
          preserveAspectRatio: 'xMidYMid meet',
          mode: 'h-align'
        };
      }
      return {
        x: x0,
        y: y0,
        width: w,
        height: h,
        preserveAspectRatio: 'xMidYMid meet',
        mode: 'meet'
      };
    }

    if (type === 'v2' || type === 'v3') {
      if (flag && flag.flagFile === 'ru_1954.svg') {
        return {
          x: x0,
          y: y0,
          width: w,
          height: h,
          preserveAspectRatio: 'xMidYMid meet',
          mode: polyRatio >= ratio ? 'meet-wide' : 'meet-tall'
        };
      }
      const idealH = w / ratio;
      if (idealH <= h) {
        const imgY = y0 + (h - idealH) * 0.5;
        return {
          x: x0,
          y: imgY,
          width: w,
          height: idealH,
          preserveAspectRatio: 'xMidYMid meet',
          mode: 'v-align'
        };
      }
      const imgW = h * ratio;
      const imgX = x0 + (w - imgW) * 0.5;
      return {
        x: imgX,
        y: y0,
        width: imgW,
        height: h,
        preserveAspectRatio: 'xMidYMid meet',
        mode: 'meet-wide'
      };
    }

    return {
      x: x0,
      y: y0,
      width: w,
      height: h,
      preserveAspectRatio: 'xMidYMid meet',
      mode: polyRatio >= ratio ? 'meet-wide' : 'meet-tall'
    };
  }

  function applyFlagImageRect(img, rect) {
    img.setAttribute('x', rect.x.toFixed(2));
    img.setAttribute('y', rect.y.toFixed(2));
    img.setAttribute('width', rect.width.toFixed(2));
    img.setAttribute('height', rect.height.toFixed(2));
    img.setAttribute('preserveAspectRatio', rect.preserveAspectRatio);
  }

  function syncSvgBackdropLayer(layerGroup, flag, x0, y0, w, h) {
    layerGroup.innerHTML = '';
    const layout = (flag && flag.layout) || {};
    const type = layout.type || 'h3';
    const colors = layout.colors && layout.colors.length
      ? layout.colors
      : (flag && flag.colors && flag.colors.length ? flag.colors : ['#2A2F3A']);
    const ratios = Array.isArray(layout.ratios) && layout.ratios.length === colors.length ? layout.ratios : null;
    const ratio = parseAspectRatio(flag && flag.aspectRatio);
    const polyRatio = w / Math.max(1, h);

    if (flag && flag.flagFile === 'ba_1998.svg') {
      layerGroup.appendChild(createSvgEl('rect', { x: x0.toFixed(2), y: y0.toFixed(2), width: w.toFixed(2), height: h.toFixed(2), fill: '#002395' }));
      return;
    }

    if (type === 'h2' || type === 'h3' || type === 'stripes') {
      const total = ratios ? ratios.reduce((a, b) => a + b, 0) : colors.length;
      let curY = y0;
      colors.forEach((hex, idx) => {
        const segH = ratios ? (h * (ratios[idx] / total)) : (h / colors.length);
        const drawH = idx === colors.length - 1 ? segH : segH + 0.6;
        if (flag && flag.flagFile === 'at_1869.svg' && idx === 2) {
          layerGroup.appendChild(createSvgEl('rect', { x: x0.toFixed(2), y: curY.toFixed(2), width: (w * 0.5 + 0.5).toFixed(2), height: drawH.toFixed(2), fill: '#ED2939' }));
          layerGroup.appendChild(createSvgEl('rect', { x: (x0 + w * 0.5).toFixed(2), y: curY.toFixed(2), width: (w * 0.5).toFixed(2), height: drawH.toFixed(2), fill: '#00843D' }));
        } else {
          layerGroup.appendChild(createSvgEl('rect', { x: x0.toFixed(2), y: curY.toFixed(2), width: w.toFixed(2), height: drawH.toFixed(2), fill: hex }));
        }
        curY += segH;
      });
      if (flag && flag.flagFile === 'gr_1978.svg' && polyRatio > ratio) {
        layerGroup.appendChild(createSvgEl('rect', { x: x0.toFixed(2), y: y0.toFixed(2), width: (w * 0.5).toFixed(2), height: (h * (5 / 9) + 0.5).toFixed(2), fill: '#0D5EAF' }));
      }
      return;
    }

    if (type === 'v2' || type === 'v3') {
      if (polyRatio > ratio) {
        // Wide polygon with vertical flag centered: extend left wing color & right wing color cleanly
        const leftFill = colors[0];
        const rightFill = colors[colors.length - 1];
        layerGroup.appendChild(createSvgEl('rect', { x: x0.toFixed(2), y: y0.toFixed(2), width: (w * 0.5 + 0.6).toFixed(2), height: h.toFixed(2), fill: leftFill }));
        layerGroup.appendChild(createSvgEl('rect', { x: (x0 + w * 0.5).toFixed(2), y: y0.toFixed(2), width: (w * 0.5).toFixed(2), height: h.toFixed(2), fill: rightFill }));
        return;
      }
      const total = ratios ? ratios.reduce((a, b) => a + b, 0) : colors.length;
      let curX = x0;
      colors.forEach((hex, idx) => {
        const segW = ratios ? (w * (ratios[idx] / total)) : (w / colors.length);
        const drawW = idx === colors.length - 1 ? segW : segW + 0.6;
        layerGroup.appendChild(createSvgEl('rect', { x: curX.toFixed(2), y: y0.toFixed(2), width: drawW.toFixed(2), height: h.toFixed(2), fill: hex }));
        curX += segW;
      });
      return;
    }

    if (type === 'nordic' || type === 'cross') {
      const bg = layout.bg || colors[0] || '#FFFFFF';
      const crossColor = layout.cross || colors[1] || '#C8102E';
      layerGroup.appendChild(createSvgEl('rect', { x: x0.toFixed(2), y: y0.toFixed(2), width: w.toFixed(2), height: h.toFixed(2), fill: bg }));
      if (flag && flag.flagFile === 'ch_1848.svg') return;

      const m = type === 'nordic'
        ? getNordicCrossMetrics(flag)
        : { vx: [0.435, 0.565], hy: [0.395, 0.605] };

      // Only extend the bar orthogonal to the exposed wings so it never creates a second bar
      if (polyRatio > ratio + 0.01) {
        const yBar = y0 + h * m.hy[0];
        const hBar = h * (m.hy[1] - m.hy[0]);
        layerGroup.appendChild(createSvgEl('rect', { x: x0.toFixed(2), y: yBar.toFixed(2), width: w.toFixed(2), height: hBar.toFixed(2), fill: layout.fim || crossColor }));
        if (layout.fim && m.innerHy) {
          const yIn = y0 + h * m.innerHy[0];
          const hIn = h * (m.innerHy[1] - m.innerHy[0]);
          layerGroup.appendChild(createSvgEl('rect', { x: x0.toFixed(2), y: yIn.toFixed(2), width: w.toFixed(2), height: hIn.toFixed(2), fill: crossColor }));
        }
      } else if (polyRatio < ratio - 0.01) {
        const xBar = x0 + w * m.vx[0];
        const wBar = w * (m.vx[1] - m.vx[0]);
        layerGroup.appendChild(createSvgEl('rect', { x: xBar.toFixed(2), y: y0.toFixed(2), width: wBar.toFixed(2), height: h.toFixed(2), fill: layout.fim || crossColor }));
        if (layout.fim && m.innerVx) {
          const xIn = x0 + w * m.innerVx[0];
          const wIn = w * (m.innerVx[1] - m.innerVx[0]);
          layerGroup.appendChild(createSvgEl('rect', { x: xIn.toFixed(2), y: y0.toFixed(2), width: wIn.toFixed(2), height: h.toFixed(2), fill: crossColor }));
        }
      }
      return;
    }

    if (type === 'triangle') {
      const topFill = colors[0] || '#FFFFFF';
      const botFill = colors[1] || '#D7141A';
      layerGroup.appendChild(createSvgEl('rect', { x: x0.toFixed(2), y: y0.toFixed(2), width: w.toFixed(2), height: (h * 0.5 + 0.6).toFixed(2), fill: topFill }));
      layerGroup.appendChild(createSvgEl('rect', { x: x0.toFixed(2), y: (y0 + h * 0.5).toFixed(2), width: w.toFixed(2), height: (h * 0.5).toFixed(2), fill: botFill }));
      if (polyRatio > ratio + 0.01) {
        const wingW = (w - h * ratio) * 0.5 + 1;
        layerGroup.appendChild(createSvgEl('rect', { x: x0.toFixed(2), y: y0.toFixed(2), width: wingW.toFixed(2), height: h.toFixed(2), fill: colors[2] || '#11457E' }));
      }
      return;
    }

    if (type === 'quarter') {
      layerGroup.appendChild(createSvgEl('rect', { x: x0.toFixed(2), y: y0.toFixed(2), width: (w * 0.5 + 0.5).toFixed(2), height: (h * 0.5 + 0.5).toFixed(2), fill: colors[0] || '#FFFFFF' }));
      layerGroup.appendChild(createSvgEl('rect', { x: (x0 + w * 0.5).toFixed(2), y: y0.toFixed(2), width: (w * 0.5).toFixed(2), height: (h * 0.5 + 0.5).toFixed(2), fill: colors[1] || '#012169' }));
      layerGroup.appendChild(createSvgEl('rect', { x: x0.toFixed(2), y: (y0 + h * 0.5).toFixed(2), width: (w * 0.5 + 0.5).toFixed(2), height: (h * 0.5).toFixed(2), fill: colors[2] || '#012169' }));
      layerGroup.appendChild(createSvgEl('rect', { x: (x0 + w * 0.5).toFixed(2), y: (y0 + h * 0.5).toFixed(2), width: (w * 0.5).toFixed(2), height: (h * 0.5).toFixed(2), fill: colors[3] || '#FFFFFF' }));
      return;
    }

    const solidBg = layout.bg || colors[0] || '#2A2F3A';
    layerGroup.appendChild(createSvgEl('rect', { x: x0.toFixed(2), y: y0.toFixed(2), width: w.toFixed(2), height: h.toFixed(2), fill: solidBg }));
  }

  function attachSvgImageFallback(img, getFlagFn) {
    img.dataset.fallbackStep = '0';
    img.addEventListener('error', () => {
      const flag = getFlagFn();
      const step = img.dataset.fallbackStep;
      if (step === '0' && flag && flag.wikimediaUrl) {
        img.dataset.fallbackStep = '1';
        img.setAttribute('href', flag.wikimediaUrl);
        img.setAttributeNS(XLINK_NS, 'xlink:href', flag.wikimediaUrl);
      } else {
        img.style.display = 'none';
      }
    });
  }

  function updateRenderedMapNodes(snapYear) {
    const year = state.currentYear;
    const matchedPolitySet = new Set();

    for (const node of renderedNodes) {
      const { country, group, fallbackGroup, img, labelGroup, isSubject, box } = node;
      matchedPolitySet.add(country.code);
      const isVisible = matchesFilters(country, year, true);
      const activeFlag = getActiveFlag(country, year);
      const flagSrc = resolveFlagSrc(activeFlag);

      group.classList.toggle('is-dimmed', !isVisible);
      group.classList.toggle('is-selected', state.selectedCode === country.code);
      group.classList.toggle('is-imperial', state.territoryMode === 'imperial' && isSubject);

      if (node.currentFlagId !== activeFlag.id) {
        node.currentFlagId = activeFlag.id;
        node.currentFlag = activeFlag;
        syncSvgBackdropLayer(fallbackGroup, activeFlag, box.x0, box.y0, box.w, box.h);
        const layerRect = computeTwoLayerRect(activeFlag, box.x0, box.y0, box.w, box.h);
        applyFlagImageRect(img, layerRect);
        img.style.display = '';
        img.dataset.fallbackStep = '0';
        img.setAttribute('href', flagSrc);
        img.setAttributeNS(XLINK_NS, 'xlink:href', flagSrc);
      }

      if (labelGroup) {
        labelGroup.style.display = state.showLabels && isVisible ? '' : 'none';
      }
    }

    for (const ms of renderedMicrostates) {
      const { country, group, img } = ms;
      const isVisible = matchesFilters(country, year, false);
      const activeFlag = getActiveFlag(country, year);
      const flagSrc = resolveFlagSrc(activeFlag);
      group.style.display = isVisible ? '' : 'none';
      group.classList.toggle('is-selected', state.selectedCode === country.code);
      if (ms.currentFlagId !== activeFlag.id) {
        ms.currentFlagId = activeFlag.id;
        ms.currentFlag = activeFlag;
        img.style.display = '';
        img.dataset.fallbackStep = '0';
        img.setAttribute('href', flagSrc);
        img.setAttributeNS(XLINK_NS, 'xlink:href', flagSrc);
      }
    }

    els.hudMatchCount.textContent = `${matchedPolitySet.size} Polities (${snapYear} GeoJSON)`;
  }

  function renderMapSnapshot(geojson, snapYear) {
    const year = state.currentYear;
    const targetKey = `${snapYear}:${state.territoryMode}:${state.projectionType}`;
    if (renderedSnapshotKey === targetKey && renderedNodes.length > 0) {
      updateRenderedMapNodes(snapYear);
      return;
    }

    els.mapClipDefs.innerHTML = '';
    els.contextLandLayer.innerHTML = '';
    els.countriesLayer.innerHTML = '';
    els.microstatesLayer.innerHTML = '';
    els.labelsLayer.innerHTML = '';
    currentEuropeFeatures = [];
    renderedNodes = [];
    renderedMicrostates = [];
    renderedSnapshotKey = targetKey;

    const matchedPolitySet = new Set();
    let idxCounter = 0;

    for (const rawFeature of geojson.features || []) {
      const euroFeature = extractEuropeanGeometry(rawFeature);
      if (!euroFeature) continue;

      const props = euroFeature.properties || {};
      const match = window.PolityNameMatcher.matchGeoFeature(props, state.territoryMode);
      const baseCountry = match.matched && match.code ? countryMap.get(match.code) : null;

      if (!baseCountry) {
        const d = pathGenerator(euroFeature);
        if (!d) continue;
        // Zero-gap neutral #2A2F3A territory with #404040 border + tooltip
        const unmappedPath = createSvgEl('path', {
          d,
          class: 'context-land',
          fill: '#2A2F3A',
          stroke: '#404040',
          'stroke-width': '0.75'
        });
        unmappedPath.addEventListener('pointerenter', (e) => showUnmappedTooltip(props, e));
        unmappedPath.addEventListener('pointermove', (e) => moveTooltip(e));
        unmappedPath.addEventListener('pointerleave', hideTooltip);
        els.contextLandLayer.appendChild(unmappedPath);
        continue;
      }

      const clusters = splitIntoTerritoryClusters(euroFeature, baseCountry, match, year);
      for (const cluster of clusters) {
        const resolved = resolveClusterPolity(baseCountry, match, cluster, year);
        const country = resolved.country || baseCountry;
        const isClusterSubject = Boolean(resolved.isSubject);
        const clusterProps = resolved.sovereign && !props.SUBJECTO
          ? { ...props, SUBJECTO: resolved.sovereign }
          : props;

        matchedPolitySet.add(country.code);
        const polityId = `${country.code}-${idxCounter++}`;
        const isVisible = matchesFilters(country, year, true);
        const activeFlag = getActiveFlag(country, year);
        const flagSrc = resolveFlagSrc(activeFlag);

        // Exact <clipPath> containing d3-geo <path> for this separated territory cluster
        const clipId = `clip-${polityId}`;
        const clipPath = createSvgEl('clipPath', { id: clipId });
        clipPath.appendChild(createSvgEl('path', { d: cluster.d }));
        els.mapClipDefs.appendChild(clipPath);

        const [[x0, y0], [x1, y1]] = cluster.bounds;
        const w = Math.max(2, x1 - x0);
        const h = Math.max(2, y1 - y0);

        currentEuropeFeatures.push({ code: country.code, bounds: cluster.bounds, feature: cluster.feature });

        const group = createSvgEl('g', {
          class: `country-node${!isVisible ? ' is-dimmed' : ''}${
            state.selectedCode === country.code ? ' is-selected' : ''
          }${state.territoryMode === 'imperial' && isClusterSubject ? ' is-imperial' : ''}`,
          'data-code': country.code
        });

        const clippedFlagGroup = createSvgEl('g', {
          'clip-path': `url(#${clipId})`
        });

        const fallbackGroup = createSvgEl('g');
        syncSvgBackdropLayer(fallbackGroup, activeFlag, x0, y0, w, h);
        clippedFlagGroup.appendChild(fallbackGroup);

        const layerRect = computeTwoLayerRect(activeFlag, x0, y0, w, h);
        const img = createSvgEl('image', {
          x: layerRect.x.toFixed(2),
          y: layerRect.y.toFixed(2),
          width: layerRect.width.toFixed(2),
          height: layerRect.height.toFixed(2),
          preserveAspectRatio: layerRect.preserveAspectRatio,
          href: flagSrc
        });
        img.setAttributeNS(XLINK_NS, 'xlink:href', flagSrc);

        const nodeRecord = {
          country,
          group,
          fallbackGroup,
          img,
          labelGroup: null,
          isSubject: isClusterSubject,
          currentFlagId: activeFlag.id,
          currentFlag: activeFlag,
          box: { x0, y0, w, h }
        };

        attachSvgImageFallback(img, () => nodeRecord.currentFlag);

        clippedFlagGroup.appendChild(img);
        group.appendChild(clippedFlagGroup);

        group.appendChild(
          createSvgEl('path', {
            d: cluster.d,
            class: 'country-overlay'
          })
        );

        // Crisp #404040 border stroke drawn ON TOP of the clipped flag
        group.appendChild(
          createSvgEl('path', {
            d: cluster.d,
            class: 'country-border',
            stroke: '#404040',
            'stroke-width': '0.75'
          })
        );

        group.addEventListener('click', (e) => {
          if (mapZoomController && mapZoomController.wasDragged()) return;
          if (e.shiftKey) {
            togglePinFlag(getActiveFlag(country, state.currentYear).id);
            return;
          }
          selectCountry(country.code);
        });

        group.addEventListener('pointerenter', (e) =>
          showTooltip(country, getActiveFlag(country, state.currentYear), clusterProps, e)
        );
        group.addEventListener('pointermove', (e) => moveTooltip(e));
        group.addEventListener('pointerleave', hideTooltip);

        els.countriesLayer.appendChild(group);

        if (w > 24 && h > 18 && Number.isFinite(cluster.centroid[0])) {
          const baseName = cluster.country && cluster.country.code !== baseCountry.code
            ? activeFlag.shortName
            : (country.code !== baseCountry.code
                ? activeFlag.shortName
                : (props.NAME && props.NAME.length <= 18 ? props.NAME : activeFlag.shortName));
          const labelStr = baseName;
          const boxW = Math.max(32, labelStr.length * 5.0 + 12);
          const labelGroup = createSvgEl('g', {
            class: 'map-label-group',
            transform: `translate(${cluster.centroid[0].toFixed(1)}, ${cluster.centroid[1].toFixed(1)})`
          });
          labelGroup.style.display = state.showLabels && isVisible ? '' : 'none';
          labelGroup.appendChild(
            createSvgEl('rect', {
              x: (-boxW / 2).toFixed(1),
              y: -8,
              width: boxW.toFixed(1),
              height: 16,
              rx: 4,
              class: 'map-label-pill'
            })
          );
          const labelText = createSvgEl('text', {
            x: 0,
            y: 0.5,
            class: 'map-label-text'
          });
          labelText.textContent = labelStr;
          labelGroup.appendChild(labelText);
          els.labelsLayer.appendChild(labelGroup);
          nodeRecord.labelGroup = labelGroup;
        }

        renderedNodes.push(nodeRecord);
      }
    }

    // Render interactive circular flag badges for European microstates (AND, MCO, SMR, VAT, LIE, MLT, LUX)
    for (const country of dataset.countries) {
      if (!country.microstateCoords) continue;
      const pt = projection(country.microstateCoords);
      if (!pt || !Number.isFinite(pt[0]) || !Number.isFinite(pt[1])) continue;

      const [mx, my] = pt;
      const activeFlag = getActiveFlag(country, year);
      const flagSrc = resolveFlagSrc(activeFlag);
      const isVisible = matchesFilters(country, year, false);
      const r = 7.5;
      const clipId = `clip-ms-${country.code}`;

      const clipPath = createSvgEl('clipPath', { id: clipId });
      clipPath.appendChild(createSvgEl('circle', { cx: mx.toFixed(2), cy: my.toFixed(2), r }));
      els.mapClipDefs.appendChild(clipPath);

      const msGroup = createSvgEl('g', {
        class: `microstate-node${state.selectedCode === country.code ? ' is-selected' : ''}`,
        'data-code': country.code
      });
      msGroup.style.display = isVisible ? '' : 'none';

      msGroup.appendChild(
        createSvgEl('circle', {
          cx: mx.toFixed(2),
          cy: my.toFixed(2),
          r: (r + 1).toFixed(2),
          class: 'microstate-rim'
        })
      );

      const img = createSvgEl('image', {
        x: (mx - r).toFixed(2),
        y: (my - r).toFixed(2),
        width: (r * 2).toFixed(2),
        height: (r * 2).toFixed(2),
        preserveAspectRatio: 'xMidYMid slice',
        'clip-path': `url(#${clipId})`,
        href: flagSrc
      });
      img.setAttributeNS(XLINK_NS, 'xlink:href', flagSrc);

      const msRecord = {
        country,
        group: msGroup,
        img,
        currentFlagId: activeFlag.id,
        currentFlag: activeFlag
      };
      attachSvgImageFallback(img, () => msRecord.currentFlag);

      msGroup.appendChild(img);
      msGroup.addEventListener('click', (e) => {
        if (mapZoomController && mapZoomController.wasDragged()) return;
        if (e.shiftKey) {
          togglePinFlag(getActiveFlag(country, state.currentYear).id);
          return;
        }
        selectCountry(country.code);
      });
      msGroup.addEventListener('pointerenter', (e) =>
        showTooltip(country, getActiveFlag(country, state.currentYear), { NAME: country.name }, e)
      );
      msGroup.addEventListener('pointermove', (e) => moveTooltip(e));
      msGroup.addEventListener('pointerleave', hideTooltip);

      els.microstatesLayer.appendChild(msGroup);
      renderedMicrostates.push(msRecord);
      currentEuropeFeatures.push({
        code: country.code,
        bounds: [[mx - 35, my - 35], [mx + 35, my + 35]]
      });
    }

    els.hudMatchCount.textContent = `${matchedPolitySet.size} Polities (${snapYear} GeoJSON)`;
  }

  // ==================== BUILD TIMELINE BOOKMARKS ====================
  function buildTimelineBookmarks() {
    els.yearSlider.min = state.minYear;
    els.yearSlider.max = state.maxYear;
    els.yearInput.min = state.minYear;
    els.yearInput.max = state.maxYear;

    els.eraBookmarks.innerHTML = '';
    els.sliderTicks.innerHTML = '';

    const span = state.maxYear - state.minYear;
    for (const bm of dataset.bookmarks) {
      const pct = ((bm.year - state.minYear) / span) * 100;
      const tick = document.createElement('span');
      tick.className = 'slider-tick-mark';
      tick.style.left = `${pct}%`;
      tick.title = bm.label;
      els.sliderTicks.appendChild(tick);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bookmark-pill';
      btn.dataset.year = bm.year;
      btn.textContent = bm.label;
      btn.title = bm.description;
      btn.addEventListener('click', () => {
        stopPlayback();
        setYear(bm.year);
      });
      els.eraBookmarks.appendChild(btn);
    }
  }

  // ==================== RENDERING PIPELINE ====================
  function renderAll() {
    renderYearIndicators();
    if (state.viewMode === 'map') {
      loadAndRenderSnapshotForYear(state.currentYear);
    } else {
      renderGridView();
    }
    renderInspector();
    renderCompareBadge();
    if (state.isCompareOpen) {
      renderCompareModal();
    }
  }

  function renderYearIndicators() {
    const y = state.currentYear;
    els.headerYearBadge.querySelector('.year-num').textContent = y;
    els.yearSlider.value = y;
    els.yearInput.value = y;

    const { bookmark, exact } = getNearestBookmark(y);
    els.hudEraTag.textContent = exact ? 'HISTORICAL ERA' : `YEAR ${y} CE`;
    els.hudEraTitle.textContent = exact ? bookmark.label : `Nearest Milestone: ${bookmark.label}`;
    els.hudEraDesc.textContent = bookmark.description;

    const pills = els.eraBookmarks.querySelectorAll('.bookmark-pill');
    pills.forEach((p) => {
      const bmYear = Number(p.dataset.year);
      p.classList.toggle('active', Math.abs(bmYear - y) <= 2);
    });
  }

  function renderGridView() {
    const y = state.currentYear;
    els.gridYearLabel.textContent = `${y} CE`;

    const matching = dataset.countries
      .filter((c) => matchesFilters(c, y, false))
      .map((c) => ({ country: c, active: getActiveFlag(c, y) }));

    matching.sort((a, b) => {
      if (state.gridSort === 'region') {
        return a.country.region.localeCompare(b.country.region) || a.country.name.localeCompare(b.country.name);
      }
      if (state.gridSort === 'adopted') {
        return b.active.startYear - a.active.startYear;
      }
      return a.country.name.localeCompare(b.country.name);
    });

    els.gridSummaryText.textContent = `Showing ${matching.length} European polities active in ${y} CE`;

    if (matching.length === 0) {
      els.flagGridContainer.innerHTML = `
        <div style="grid-column: 1 / -1; padding: 48px; text-align: center; color: var(--text-muted);">
          No polities match the active filters for ${y} CE.
        </div>`;
      return;
    }

    els.flagGridContainer.innerHTML = '';
    for (const item of matching) {
      const { country, active } = item;
      const isPinned = state.pinnedFlagIds.includes(active.id);
      const flagSrc = resolveFlagSrc(active);
      const card = document.createElement('article');
      card.className = `flag-card${state.selectedCode === country.code ? ' is-selected' : ''}`;
      card.innerHTML = `
        <div class="flag-card-media">
          <img src="${flagSrc}" alt="${active.regimeName}" loading="lazy" />
          <div class="flag-fallback-swatch hidden"></div>
          <span class="card-era-pill">${active.startYear}–${active.endYear}</span>
        </div>
        <div class="flag-card-body">
          <div class="card-top-row">
            <span>${country.name} &bull; ${country.code}</span>
            <span class="card-gov-tag">${active.governmentType}</span>
          </div>
          <h3>${active.regimeName}</h3>
          <p class="card-snippet">${active.whyChanged}</p>
          <div class="card-actions">
            <span class="card-inspect-link">Inspect Succession &rarr;</span>
            <button type="button" class="pin-mini-btn${isPinned ? ' pinned' : ''}">
              ${isPinned ? 'Pinned ✓' : '+ Pin'}
            </button>
          </div>
        </div>
      `;

      attachHtmlImageFallback(
        card.querySelector('img'),
        active,
        card.querySelector('.flag-fallback-swatch')
      );

      card.addEventListener('click', (e) => {
        if (e.target.closest('.pin-mini-btn')) {
          e.stopPropagation();
          togglePinFlag(active.id);
          return;
        }
        selectCountry(country.code);
      });

      els.flagGridContainer.appendChild(card);
    }
  }

  function renderInspector() {
    const country = countryMap.get(state.selectedCode) || dataset.countries[0];
    if (!country) return;

    const y = state.currentYear;
    const active = getActiveFlag(country, y);
    const flagSrc = resolveFlagSrc(active);

    els.inspRegion.textContent = country.region;
    els.inspCode.textContent = country.code;
    els.inspCountryName.textContent = country.name;

    els.inspFlagImg.src = flagSrc;
    els.inspFlagImg.alt = `${active.regimeName} flag`;
    attachHtmlImageFallback(els.inspFlagImg, active, els.inspFlagFallback);

    els.inspRatio.textContent = active.aspectRatio || '3:2';
    els.inspWikiLink.href = active.commonsPageUrl || active.wikimediaUrl || '#';

    els.inspColors.innerHTML = (active.colors || [])
      .map((hex) => `<span class="swatch-dot" style="background:${hex}" title="${hex}"></span>`)
      .join('');

    els.inspRegimeName.textContent = active.regimeName;
    els.inspImperialBanner.classList.add('hidden');

    const isPinned = state.pinnedFlagIds.includes(active.id);
    els.inspPinBtn.textContent = isPinned ? 'Pinned to Compare ✓' : '+ Pin to Compare';
    els.inspPinBtn.classList.toggle('is-pinned', isPinned);
    els.inspPinBtn.onclick = () => togglePinFlag(active.id);

    els.inspDates.textContent = `${active.startYear}–${active.endYear}`;
    els.inspGov.textContent = active.governmentType;
    els.inspCapital.textContent = active.capital || country.defaultCapital;
    els.inspDuration.textContent = `${active.endYear - active.startYear + 1} years`;
    els.inspWhyChanged.textContent = active.whyChanged;
    els.inspSymbolism.textContent = active.symbolism;

    els.inspChainCount.textContent = `${country.flags.length} eras`;
    els.inspSuccessionChain.innerHTML = '';

    for (const f of country.flags) {
      const isCurrent = f.id === active.id;
      const fPinned = state.pinnedFlagIds.includes(f.id);
      const li = document.createElement('li');
      li.className = `chain-item${isCurrent ? ' is-active' : ''}`;
      li.innerHTML = `
        <img class="chain-thumb" src="${resolveFlagSrc(f)}" alt="${f.shortName}" loading="lazy" />
        <div class="chain-info">
          <div class="chain-years">${f.startYear}–${f.endYear}</div>
          <div class="chain-title" title="${f.regimeName}">${f.regimeName}</div>
        </div>
        <button type="button" class="chain-pin-btn${fPinned ? ' pinned' : ''}" title="${
          fPinned ? 'Unpin from comparison' : 'Pin this historical flag to comparison'
        }">${fPinned ? '✓' : '+'}</button>
      `;

      attachHtmlImageFallback(li.querySelector('.chain-thumb'), f);

      li.addEventListener('click', (e) => {
        if (e.target.closest('.chain-pin-btn')) {
          e.stopPropagation();
          togglePinFlag(f.id);
          return;
        }
        stopPlayback();
        setYear(f.startYear);
      });

      els.inspSuccessionChain.appendChild(li);
    }
  }

  // ==================== TOOLTIPS ====================
  function showTooltip(country, activeFlag, props, event) {
    const geoLabel = props.NAME || country.name;
    const subjectNote = props.SUBJECTO ? `Subject / Sovereign: ${props.SUBJECTO}` : '';

    els.mapTooltip.innerHTML = `
      <div class="tooltip-top">
        <img class="tooltip-flag" src="${resolveFlagSrc(activeFlag)}" alt="" />
        <div>
          <div class="tooltip-country">${geoLabel} &bull; ${state.currentYear}</div>
          <div class="tooltip-regime">${activeFlag.regimeName}</div>
        </div>
      </div>
      <div class="tooltip-meta">
        <span>${activeFlag.startYear}–${activeFlag.endYear}</span>
        <span>${activeFlag.governmentType}</span>
      </div>
      ${subjectNote ? `<div class="tooltip-imperial">${subjectNote}</div>` : ''}
    `;
    attachHtmlImageFallback(els.mapTooltip.querySelector('.tooltip-flag'), activeFlag);
    els.mapTooltip.classList.remove('hidden');
    moveTooltip(event);
  }

  function showUnmappedTooltip(props, event) {
    const name = props.NAME || 'Minor Feudal / Transitional Territory';
    const subj = props.SUBJECTO ? `Suzerain: ${props.SUBJECTO}` : 'Local Feudal / Unmapped Domain';
    els.mapTooltip.innerHTML = `
      <div class="tooltip-top">
        <div>
          <div class="tooltip-country">Historical Territory &bull; ${state.currentYear}</div>
          <div class="tooltip-regime">${name}</div>
        </div>
      </div>
      <div class="tooltip-imperial">${subj}</div>
    `;
    els.mapTooltip.classList.remove('hidden');
    moveTooltip(event);
  }

  function moveTooltip(event) {
    if (els.mapTooltip.classList.contains('hidden')) return;
    const pad = 14;
    const w = 250;
    const h = 125;
    let x = event.clientX + pad;
    let y = event.clientY + pad;
    if (x + w > window.innerWidth) x = event.clientX - w - pad;
    if (y + h > window.innerHeight) y = event.clientY - h - pad;
    els.mapTooltip.style.left = `${x}px`;
    els.mapTooltip.style.top = `${y}px`;
  }

  function hideTooltip() {
    els.mapTooltip.classList.add('hidden');
  }

  // ==================== COMPARISON MODE ====================
  function togglePinFlag(flagId) {
    const idx = state.pinnedFlagIds.indexOf(flagId);
    if (idx >= 0) {
      state.pinnedFlagIds.splice(idx, 1);
    } else {
      if (state.pinnedFlagIds.length >= 4) {
        state.pinnedFlagIds.shift();
      }
      state.pinnedFlagIds.push(flagId);
    }
    renderAll();
  }

  function renderCompareBadge() {
    els.compareCount.textContent = `${state.pinnedFlagIds.length}/4`;
  }

  function buildComparePresets() {
    els.comparePresetsList.innerHTML = '';
    for (const preset of dataset.comparisonPresets) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'preset-btn';
      btn.textContent = preset.title;
      btn.title = preset.description;
      btn.addEventListener('click', () => {
        state.pinnedFlagIds = preset.flagIds.filter((id) => flagById.has(id)).slice(0, 4);
        renderAll();
      });
      els.comparePresetsList.appendChild(btn);
    }
  }

  function renderCompareModal() {
    els.compareColumns.innerHTML = '';

    for (const fid of state.pinnedFlagIds) {
      const entry = flagById.get(fid);
      if (!entry) continue;
      const { flag, country } = entry;
      const col = document.createElement('div');
      col.className = 'compare-col';
      col.innerHTML = `
        <div class="compare-col-top">
          <span class="compare-col-country">${country.name} (${country.code})</span>
          <button type="button" class="compare-remove-btn" data-id="${fid}" title="Remove">&times;</button>
        </div>
        <div class="compare-flag-box">
          <img src="${resolveFlagSrc(flag)}" alt="${flag.regimeName}" />
          <div class="flag-fallback-swatch hidden"></div>
        </div>
        <h3>${flag.regimeName}</h3>
        <div class="compare-stat-row"><span>Official Era</span><span>${flag.startYear}–${flag.endYear}</span></div>
        <div class="compare-stat-row"><span>Duration</span><span>${flag.endYear - flag.startYear + 1} yrs</span></div>
        <div class="compare-stat-row"><span>Government</span><span>${flag.governmentType}</span></div>
        <div class="compare-stat-row"><span>Aspect Ratio</span><span>${flag.aspectRatio}</span></div>
        <p class="compare-note"><strong>Symbolism:</strong> ${flag.symbolism}</p>
        <p class="compare-note"><strong>Catalyst:</strong> ${flag.whyChanged}</p>
        <button type="button" class="secondary-action-btn compare-jump-btn">Jump to ${flag.startYear} CE</button>
      `;

      attachHtmlImageFallback(
        col.querySelector('img'),
        flag,
        col.querySelector('.flag-fallback-swatch')
      );

      col.querySelector('.compare-remove-btn').addEventListener('click', () => togglePinFlag(fid));
      col.querySelector('.compare-jump-btn').addEventListener('click', () => {
        state.selectedCode = country.code;
        closeCompareModal();
        stopPlayback();
        setYear(flag.startYear);
      });

      els.compareColumns.appendChild(col);
    }

    const totalSlots = Math.max(2, Math.min(4, state.pinnedFlagIds.length + 1));
    const optionsHtml = dataset.countries
      .map(
        (c) =>
          `<optgroup label="${c.name}">${c.flags
            .map((f) => `<option value="${f.id}">${f.startYear}–${f.endYear}: ${f.shortName}</option>`)
            .join('')}</optgroup>`
      )
      .join('');

    for (let i = state.pinnedFlagIds.length; i < totalSlots; i++) {
      const slot = document.createElement('div');
      slot.className = 'compare-slot-empty';
      slot.innerHTML = `
        <div><strong>Slot ${i + 1} of 4</strong></div>
        <p style="margin:0;font-size:0.76rem;">Select any historical European flag below, or click <em>+ Pin</em> on the map or succession chain.</p>
        <select aria-label="Add flag to comparison">
          <option value="">+ Choose historical flag...</option>
          ${optionsHtml}
        </select>
      `;
      slot.querySelector('select').addEventListener('change', (e) => {
        if (e.target.value) togglePinFlag(e.target.value);
      });
      els.compareColumns.appendChild(slot);
    }
  }

  function openCompareModal() {
    state.isCompareOpen = true;
    els.compareModal.classList.remove('hidden');
    renderCompareModal();
  }

  function closeCompareModal() {
    state.isCompareOpen = false;
    els.compareModal.classList.add('hidden');
  }

  // ==================== STATE ACTIONS & PLAYBACK ====================
  function setYear(y) {
    const next = clampYear(y);
    if (next === state.currentYear) return;
    state.currentYear = next;
    renderAll();
  }

  function selectCountry(code) {
    state.selectedCode = code;
    state.isInspectorCollapsed = false;
    els.inspectorDrawer.classList.remove('is-collapsed');
    renderAll();
  }

  function startPlayback() {
    if (state.isPlaying) return;
    if (state.currentYear >= state.maxYear) state.currentYear = state.minYear;
    state.isPlaying = true;
    els.playPauseBtn.classList.add('is-playing');
    els.playIcon.innerHTML = '&#10074;&#10074;';
    els.playLabel.textContent = 'Pause';

    const tickMs = Math.max(80, Math.round(1000 / state.playbackSpeed));
    playTimer = window.setInterval(() => {
      if (state.currentYear >= state.maxYear) {
        stopPlayback();
        return;
      }
      setYear(state.currentYear + 1);
    }, tickMs);
  }

  function stopPlayback() {
    state.isPlaying = false;
    if (playTimer) {
      window.clearInterval(playTimer);
      playTimer = null;
    }
    els.playPauseBtn.classList.remove('is-playing');
    els.playIcon.innerHTML = '&#9654;';
    els.playLabel.textContent = 'Play';
  }

  function setViewMode(mode) {
    state.viewMode = mode;
    els.viewMapBtn.classList.toggle('active', mode === 'map');
    els.viewGridBtn.classList.toggle('active', mode === 'grid');
    els.mapView.classList.toggle('active', mode === 'map');
    els.gridView.classList.toggle('active', mode === 'grid');
    renderAll();
  }

  function setTerritoryMode(mode) {
    state.territoryMode = mode;
    els.modeLineageBtn.classList.toggle('active', mode === 'lineage');
    els.modeImperialBtn.classList.toggle('active', mode === 'imperial');
    renderAll();
  }

  // ==================== EVENT BINDING ====================
  function bindEvents() {
    els.yearSlider.addEventListener('input', (e) => {
      stopPlayback();
      setYear(e.target.value);
    });

    els.yearInput.addEventListener('change', (e) => {
      stopPlayback();
      setYear(e.target.value);
      els.yearInput.value = state.currentYear;
    });

    document.querySelectorAll('.step-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopPlayback();
        setYear(state.currentYear + Number(btn.dataset.step));
      });
    });

    els.playPauseBtn.addEventListener('click', () => {
      if (state.isPlaying) stopPlayback();
      else startPlayback();
    });

    els.speedSelect.addEventListener('change', (e) => {
      state.playbackSpeed = Number(e.target.value);
      if (state.isPlaying) {
        stopPlayback();
        startPlayback();
      }
    });

    els.searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderAll();
    });

    els.regionFilter.addEventListener('change', (e) => {
      state.regionFilter = e.target.value;
      renderAll();
    });

    els.govFilter.addEventListener('change', (e) => {
      state.govFilter = e.target.value;
      renderAll();
    });

    els.gridSortSelect.addEventListener('change', (e) => {
      state.gridSort = e.target.value;
      if (state.viewMode === 'grid') renderGridView();
    });

    els.viewMapBtn.addEventListener('click', () => setViewMode('map'));
    els.viewGridBtn.addEventListener('click', () => setViewMode('grid'));
    els.modeLineageBtn.addEventListener('click', () => setTerritoryMode('lineage'));
    els.modeImperialBtn.addEventListener('click', () => setTerritoryMode('imperial'));

    els.zoomInBtn.addEventListener('click', () => mapZoomController && mapZoomController.zoomIn());
    els.zoomOutBtn.addEventListener('click', () => mapZoomController && mapZoomController.zoomOut());
    els.zoomResetBtn.addEventListener('click', () => mapZoomController && mapZoomController.reset());
    els.toggleLabelsBtn.addEventListener('click', () => {
      state.showLabels = !state.showLabels;
      els.toggleLabelsBtn.classList.toggle('active', state.showLabels);
      if (state.activeSnapshotYear && snapshotCache.has(state.activeSnapshotYear)) {
        renderMapSnapshot(snapshotCache.get(state.activeSnapshotYear), state.activeSnapshotYear);
      }
    });

    els.toggleProjBtn.addEventListener('click', () => {
      state.projectionType = state.projectionType === 'azimuthal' ? 'mercator' : 'azimuthal';
      els.toggleProjBtn.textContent = state.projectionType === 'azimuthal' ? 'Az' : 'Mc';
      renderedSnapshotKey = '';
      setupD3Projection();
      if (mapZoomController) mapZoomController.reset();
      if (state.activeSnapshotYear && snapshotCache.has(state.activeSnapshotYear)) {
        renderMapSnapshot(snapshotCache.get(state.activeSnapshotYear), state.activeSnapshotYear);
      }
    });

    els.closeInspectorBtn.addEventListener('click', () => {
      state.isInspectorCollapsed = true;
      els.inspectorDrawer.classList.add('is-collapsed');
    });

    els.inspFocusMapBtn.addEventListener('click', () => {
      setViewMode('map');
      const match = currentEuropeFeatures.find((f) => f.code === state.selectedCode);
      if (match && mapZoomController) {
        mapZoomController.focusBounds(match.bounds);
      }
    });

    els.openCompareBtn.addEventListener('click', openCompareModal);
    els.closeCompareBtn.addEventListener('click', closeCompareModal);
    els.compareBackdrop.addEventListener('click', closeCompareModal);
    els.clearCompareBtn.addEventListener('click', () => {
      state.pinnedFlagIds = [];
      renderAll();
    });

    window.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
      if (e.key === 'Escape' && state.isCompareOpen) {
        closeCompareModal();
      } else if (e.key === 'ArrowLeft') {
        stopPlayback();
        setYear(state.currentYear - (e.shiftKey ? 10 : 1));
      } else if (e.key === 'ArrowRight') {
        stopPlayback();
        setYear(state.currentYear + (e.shiftKey ? 10 : 1));
      } else if (e.key === ' ') {
        e.preventDefault();
        if (state.isPlaying) stopPlayback();
        else startPlayback();
      }
    });
  }

  if (typeof window !== 'undefined') {
    window.VexillaTestBridge = {
      configure(opts) {
        if (opts && opts.countries) {
          countryMap.clear();
          for (const c of opts.countries) countryMap.set(c.code, c);
        }
        if (opts && opts.territoryMode) state.territoryMode = opts.territoryMode;
        if (opts && opts.setupProjection) setupD3Projection();
      },
      splitIntoTerritoryClusters,
      resolveClusterPolity,
      computeTwoLayerRect
    };
  }

  document.addEventListener('DOMContentLoaded', init);
})();
