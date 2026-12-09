#!/usr/bin/env node
/**
 * Downloads authentic Wikimedia Commons SVG flags referenced in data/europeFlagsTimeline.json
 * directly into /assets/flags/.
 *
 * Uses direct upload.wikimedia.org MD5 URLs, Special:FilePath fallback,
 * and MediaWiki API (action=query&prop=imageinfo&redirects=1) with 429 retry/backoff.
 */

const fs = require('fs');
const path = require('path');
const https = require('https');

const ROOT = path.resolve(__dirname, '..');
const DATA_FILE = path.join(ROOT, 'data', 'europeFlagsTimeline.json');
const FLAGS_DIR = path.join(ROOT, 'assets', 'flags');
const ONLY_MISSING = process.argv.includes('--only-missing');

const HEADERS = {
  'User-Agent': 'VexillaEuropaeAtlas/1.0 (https://github.com/vexilla-europae; historical-flag-fetcher) Node.js',
  Accept: 'image/svg+xml,application/json,application/xml,text/plain,*/*'
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function httpGetBuffer(url, redirects = 0, attempt = 0) {
  return new Promise((resolve, reject) => {
    if (redirects > 6) {
      reject(new Error(`Too many redirects for ${url}`));
      return;
    }
    const req = https.get(url, { headers: HEADERS }, async (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        const nextUrl = new URL(res.headers.location, url).toString();
        res.resume();
        resolve(httpGetBuffer(nextUrl, redirects + 1, attempt));
        return;
      }
      if ((res.statusCode === 429 || res.statusCode === 503) && attempt < 4) {
        const retrySec = Number(res.headers['retry-after']) || (attempt + 1) * 2;
        res.resume();
        await sleep(retrySec * 1000);
        resolve(httpGetBuffer(url, redirects, attempt + 1));
        return;
      }
      if (res.statusCode !== 200) {
        res.resume();
        reject(new Error(`HTTP ${res.statusCode} for ${url}`));
        return;
      }
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => resolve(Buffer.concat(chunks)));
    });
    req.setTimeout(20000, () => {
      req.destroy(new Error(`Timeout fetching ${url}`));
    });
    req.on('error', reject);
  });
}

async function resolveCommonsApiUrl(commonsFile) {
  const apiUrl =
    `https://commons.wikimedia.org/w/api.php?action=query` +
    `&titles=${encodeURIComponent('File:' + commonsFile)}` +
    `&prop=imageinfo&iiprop=url&redirects=1&format=json`;
  const buf = await httpGetBuffer(apiUrl);
  const json = JSON.parse(buf.toString('utf8'));
  const pages = json && json.query && json.query.pages ? Object.values(json.query.pages) : [];
  for (const page of pages) {
    if (page && page.imageinfo && page.imageinfo[0] && page.imageinfo[0].url) {
      return page.imageinfo[0].url;
    }
  }
  return null;
}

function saveFlag(flagFile, buf) {
  fs.writeFileSync(path.join(FLAGS_DIR, flagFile), buf);
}

async function fetchFlagEntry(entry) {
  const dest = path.join(FLAGS_DIR, entry.flagFile);

  if (ONLY_MISSING && fs.existsSync(dest)) {
    return { status: 'skipped', file: entry.flagFile };
  }

  const candidates = [];
  if (entry.wikimediaUrl) candidates.push(entry.wikimediaUrl);
  if (entry.commonsFile) {
    candidates.push(`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(entry.commonsFile)}`);
  }

  let lastError = null;
  for (const url of candidates) {
    try {
      const buf = await httpGetBuffer(url);
      const text = buf.toString('utf8');
      if (!text.includes('<svg')) {
        throw new Error(`Not valid SVG (${url})`);
      }
      saveFlag(entry.flagFile, buf);
      return { status: 'downloaded', file: entry.flagFile, bytes: buf.length, source: url };
    } catch (err) {
      lastError = err;
    }
  }

  // Fallback: query MediaWiki Commons API with redirects=1
  if (entry.commonsFile) {
    try {
      const resolvedUrl = await resolveCommonsApiUrl(entry.commonsFile);
      if (resolvedUrl) {
        const buf = await httpGetBuffer(resolvedUrl);
        const text = buf.toString('utf8');
        if (text.includes('<svg')) {
          saveFlag(entry.flagFile, buf);
          return { status: 'downloaded_api', file: entry.flagFile, bytes: buf.length, source: resolvedUrl };
        }
      }
    } catch (err) {
      lastError = err;
    }
  }

  return {
    status: 'failed',
    file: entry.flagFile,
    commonsFile: entry.commonsFile,
    error: lastError ? lastError.message : 'Unknown error'
  };
}

async function main() {
  if (!fs.existsSync(DATA_FILE)) {
    console.error(`Missing dataset: ${DATA_FILE}`);
    process.exit(1);
  }
  fs.mkdirSync(FLAGS_DIR, { recursive: true });

  const timeline = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  const uniqueMap = new Map();
  for (const country of timeline.countries) {
    for (const flag of country.flags) {
      if (!uniqueMap.has(flag.flagFile)) {
        uniqueMap.set(flag.flagFile, flag);
      }
    }
  }

  const entries = [...uniqueMap.values()];
  console.log(`Downloading ${entries.length} Wikimedia Commons SVGs to /assets/flags/...`);

  const CONCURRENCY = 2;
  let idx = 0;
  let ok = 0;
  let okApi = 0;
  let skipped = 0;
  const failures = [];

  async function worker() {
    while (idx < entries.length) {
      const entry = entries[idx++];
      const res = await fetchFlagEntry(entry);
      if (res.status === 'downloaded') {
        ok++;
        console.log(`  [OK] ${res.file} (${res.bytes} B)`);
      } else if (res.status === 'downloaded_api') {
        okApi++;
        console.log(`  [API-OK] ${res.file} (${res.bytes} B) -> ${res.source}`);
      } else if (res.status === 'skipped') {
        skipped++;
      } else {
        failures.push(res);
        console.warn(`  [FAIL] ${res.file} (${res.commonsFile}): ${res.error}`);
      }
      await sleep(160);
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  console.log(`Completed. Direct: ${ok}, API-resolved: ${okApi}, Skipped: ${skipped}, Failed: ${failures.length}`);
  if (failures.length > 0) {
    console.log('Failed entries:', JSON.stringify(failures, null, 2));
    process.exitCode = 2;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
