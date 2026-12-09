#!/usr/bin/env node
const https = require('https');
const fs = require('fs');
const path = require('path');
const matcher = require('../vendor/polityNameMatcher');

const ROOT = path.resolve(__dirname, '..');
const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'europeFlagsTimeline.json'), 'utf8'));
const validCodes = new Set(data.countries.map((c) => c.code));

const YEARS = [500, 800, 1000, 1200, 1492, 1650, 1715, 1783, 1815, 1880, 1914, 1938, 1945, 1960, 1994, 2010];

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'VexillaEuropaeAudit/1.0' } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        res.resume();
        resolve(fetchJson(new URL(res.headers.location, url).toString()));
        return;
      }
      if (res.statusCode !== 200) {
        res.resume();
        reject(new Error(`HTTP ${res.statusCode} for ${url}`));
        return;
      }
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => resolve(JSON.parse(Buffer.concat(chunks).toString('utf8'))));
    }).on('error', reject);
  });
}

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

function featureInEurope(feat) {
  const g = feat.geometry;
  if (!g) return false;
  if (g.type === 'Polygon') return ringInEurope(g.coordinates[0]);
  if (g.type === 'MultiPolygon') return g.coordinates.some((poly) => ringInEurope(poly[0]));
  return false;
}

async function main() {
  const unmatchedMap = new Map();
  let totalChecked = 0;
  let totalMatched = 0;

  for (const year of YEARS) {
    const url = `https://cdn.jsdelivr.net/gh/aourednik/historical-basemaps@master/geojson/world_${year}.geojson`;
    const geojson = await fetchJson(url);
    const yearUnmatched = [];

    for (const feat of geojson.features || []) {
      if (!featureInEurope(feat)) continue;
      totalChecked++;
      const props = feat.properties || {};
      const match = matcher.matchGeoFeature(props, 'lineage');
      if (match.matched && match.code && validCodes.has(match.code)) {
        totalMatched++;
      } else {
        const key = `${props.NAME || ''} || ${props.SUBJECTO || ''} || ${props.PARTOF || ''}`;
        if (!unmatchedMap.has(key)) unmatchedMap.set(key, { props, years: [] });
        unmatchedMap.get(key).years.push(year);
        yearUnmatched.push(props.NAME || '(unnamed)');
      }
    }
    console.log(`[${year}] unmatched count: ${yearUnmatched.length}${yearUnmatched.length ? ' -> ' + [...new Set(yearUnmatched)].slice(0, 12).join(', ') : ''}`);
  }

  console.log(`\nTotal European features checked: ${totalChecked}, matched: ${totalMatched}, unique unmatched keys: ${unmatchedMap.size}`);
  for (const [key, info] of [...unmatchedMap.entries()].sort((a, b) => b[1].years.length - a[1].years.length)) {
    console.log(`  UNMATCHED (${info.years.join(',')}): ${key}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
