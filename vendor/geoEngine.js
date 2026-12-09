/**
 * GeoEngine: D3-Geo Projection Bridge & Interactive SVG Pan/Zoom Controller.
 * Uses official d3@7 geoAzimuthalEqualArea / geoMercator / geoPath from jsDelivr CDN when available.
 */
(function (global) {
  'use strict';

  const RAD = Math.PI / 180;

  function makeProjection(rawProject) {
    let centerLon = 15;
    let centerLat = 54;
    let scale = 950;
    let translateX = 500;
    let translateY = 360;

    function project(coords) {
      const [px, py] = rawProject(coords[0], coords[1], centerLon, centerLat);
      return [translateX + scale * px, translateY - scale * py];
    }

    project.center = function (c) {
      if (!arguments.length) return [centerLon, centerLat];
      centerLon = c[0];
      centerLat = c[1];
      return project;
    };

    project.scale = function (s) {
      if (!arguments.length) return scale;
      scale = s;
      return project;
    };

    project.translate = function (t) {
      if (!arguments.length) return [translateX, translateY];
      translateX = t[0];
      translateY = t[1];
      return project;
    };

    return project;
  }

  function fallbackGeoAzimuthalEqualArea() {
    return makeProjection((lon, lat, lon0, lat0) => {
      const l = lon * RAD;
      const p = lat * RAD;
      const l0 = lon0 * RAD;
      const p0 = lat0 * RAD;
      const dl = l - l0;
      const denom = 1 + Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(dl);
      const k = Math.sqrt(2 / Math.max(1e-6, denom));
      return [
        k * Math.cos(p) * Math.sin(dl),
        k * (Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(dl))
      ];
    });
  }

  function fallbackGeoMercator() {
    return makeProjection((lon, lat, lon0, lat0) => {
      const clampLat = Math.max(-82, Math.min(82, lat));
      const x = (lon - lon0) * RAD;
      const y = Math.log(Math.tan(Math.PI / 4 + (clampLat * RAD) / 2)) -
        Math.log(Math.tan(Math.PI / 4 + (lat0 * RAD) / 2));
      return [x, y];
    });
  }

  function ringMetrics(projectedRing) {
    let area2 = 0;
    let cx = 0;
    let cy = 0;
    for (let i = 0; i < projectedRing.length - 1; i++) {
      const [x0, y0] = projectedRing[i];
      const [x1, y1] = projectedRing[i + 1];
      const cross = x0 * y1 - x1 * y0;
      area2 += cross;
      cx += (x0 + x1) * cross;
      cy += (y0 + y1) * cross;
    }
    const area = area2 / 2;
    if (Math.abs(area) < 1e-6) {
      let sx = 0, sy = 0;
      for (const [x, y] of projectedRing) {
        sx += x; sy += y;
      }
      const len = projectedRing.length || 1;
      return { area: 0, centroid: [sx / len, sy / len] };
    }
    return { area: Math.abs(area), centroid: [cx / (3 * area2), cy / (3 * area2)] };
  }

  function fallbackGeoPath(projection) {
    function encodeRing(ring) {
      const cmds = [];
      for (let i = 0; i < ring.length; i++) {
        const pt = projection(ring[i]);
        if (!pt || !Number.isFinite(pt[0]) || !Number.isFinite(pt[1])) continue;
        cmds.push((cmds.length === 0 ? 'M' : 'L') + pt[0].toFixed(2) + ',' + pt[1].toFixed(2));
      }
      return cmds.length ? cmds.join('') + 'Z' : '';
    }

    function pathFn(geo) {
      if (!geo) return '';
      if (geo.type === 'Feature') return pathFn(geo.geometry);
      if (geo.type === 'FeatureCollection') return geo.features.map(pathFn).join('');
      if (geo.type === 'Polygon') return geo.coordinates.map(encodeRing).join('');
      if (geo.type === 'MultiPolygon') return geo.coordinates.map((p) => p.map(encodeRing).join('')).join('');
      if (geo.type === 'LineString') {
        return geo.coordinates
          .map((c, idx) => {
            const pt = projection(c);
            return (idx === 0 ? 'M' : 'L') + pt[0].toFixed(2) + ',' + pt[1].toFixed(2);
          })
          .join('');
      }
      if (geo.type === 'MultiLineString') {
        return geo.coordinates.map((line) => pathFn({ type: 'LineString', coordinates: line })).join('');
      }
      return '';
    }

    pathFn.bounds = function (geo) {
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      function scan(pt) {
        const [x, y] = projection(pt);
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
      function walk(g) {
        if (!g) return;
        if (g.type === 'Feature') return walk(g.geometry);
        if (g.type === 'FeatureCollection') return g.features.forEach(walk);
        if (g.type === 'Polygon') return g.coordinates.forEach((r) => r.forEach(scan));
        if (g.type === 'MultiPolygon') return g.coordinates.forEach((p) => p.forEach((r) => r.forEach(scan)));
        if (g.type === 'LineString') return g.coordinates.forEach(scan);
        if (g.type === 'MultiLineString') return g.coordinates.forEach((l) => l.forEach(scan));
      }
      walk(geo);
      return [[minX, minY], [maxX, maxY]];
    };

    pathFn.area = function (geo) {
      const geom = geo.type === 'Feature' ? geo.geometry : geo;
      if (!geom) return 0;
      if (geom.type === 'Polygon') {
        return geom.coordinates.length ? ringMetrics(geom.coordinates[0].map(projection)).area : 0;
      }
      if (geom.type === 'MultiPolygon') {
        return geom.coordinates.reduce(
          (sum, poly) => sum + (poly.length ? ringMetrics(poly[0].map(projection)).area : 0),
          0
        );
      }
      return 0;
    };

    pathFn.centroid = function (geo) {
      const geom = geo.type === 'Feature' ? geo.geometry : geo;
      if (!geom) return [0, 0];
      const polys = geom.type === 'Polygon' ? [geom.coordinates] : geom.type === 'MultiPolygon' ? geom.coordinates : [];
      let bestArea = -1;
      let bestCentroid = [0, 0];
      for (const poly of polys) {
        if (!poly.length) continue;
        const m = ringMetrics(poly[0].map(projection));
        if (m.area > bestArea) {
          bestArea = m.area;
          bestCentroid = m.centroid;
        }
      }
      return bestCentroid;
    };

    return pathFn;
  }

  function attachMapZoom(svgEl, targetGroup, onTransform) {
    const state = { k: 1, x: 0, y: 0 };
    const MIN_K = 0.85;
    const MAX_K = 8.0;
    let isDragging = false;
    let moved = false;
    let startClient = { x: 0, y: 0 };
    let startTranslate = { x: 0, y: 0 };

    function apply() {
      targetGroup.setAttribute('transform', `translate(${state.x.toFixed(2)}, ${state.y.toFixed(2)}) scale(${state.k.toFixed(4)})`);
      if (onTransform) onTransform({ ...state });
    }

    function clientToSvg(clientX, clientY) {
      const rect = svgEl.getBoundingClientRect();
      const vb = svgEl.viewBox.baseVal;
      return [
        ((clientX - rect.left) / (rect.width || 1)) * vb.width,
        ((clientY - rect.top) / (rect.height || 1)) * vb.height
      ];
    }

    function zoomBy(factor, cx, cy) {
      const vb = svgEl.viewBox.baseVal;
      const fx = cx ?? vb.width / 2;
      const fy = cy ?? vb.height / 2;
      const nextK = Math.max(MIN_K, Math.min(MAX_K, state.k * factor));
      const ratio = nextK / state.k;
      state.x = fx - (fx - state.x) * ratio;
      state.y = fy - (fy - state.y) * ratio;
      state.k = nextK;
      apply();
    }

    svgEl.addEventListener('wheel', (e) => {
      e.preventDefault();
      const [sx, sy] = clientToSvg(e.clientX, e.clientY);
      zoomBy(e.deltaY < 0 ? 1.16 : 0.86, sx, sy);
    }, { passive: false });

    svgEl.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      isDragging = true;
      moved = false;
      startClient = { x: e.clientX, y: e.clientY };
      startTranslate = { x: state.x, y: state.y };
      svgEl.classList.add('is-dragging');
    });

    window.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startClient.x;
      const dy = e.clientY - startClient.y;
      if (Math.hypot(dx, dy) > 4) moved = true;
      const rect = svgEl.getBoundingClientRect();
      const vb = svgEl.viewBox.baseVal;
      state.x = startTranslate.x + dx * (vb.width / (rect.width || 1));
      state.y = startTranslate.y + dy * (vb.height / (rect.height || 1));
      apply();
    });

    window.addEventListener('pointerup', () => {
      if (!isDragging) return;
      isDragging = false;
      svgEl.classList.remove('is-dragging');
    });

    return {
      zoomIn: () => zoomBy(1.3),
      zoomOut: () => zoomBy(0.77),
      reset: () => {
        state.k = 1;
        state.x = 0;
        state.y = 0;
        apply();
      },
      focusBounds: (bounds, padding = 70) => {
        const vb = svgEl.viewBox.baseVal;
        const [[x0, y0], [x1, y1]] = bounds;
        const bw = Math.max(24, x1 - x0);
        const bh = Math.max(24, y1 - y0);
        const k = Math.max(MIN_K, Math.min(4.5, Math.min((vb.width - padding * 2) / bw, (vb.height - padding * 2) / bh)));
        const cx = (x0 + x1) / 2;
        const cy = (y0 + y1) / 2;
        state.k = k;
        state.x = vb.width / 2 - cx * k;
        state.y = vb.height / 2 - cy * k;
        apply();
      },
      wasDragged: () => moved
    };
  }

  global.GeoEngine = {
    getD3Geo() {
      const d3 = global.d3;
      if (d3 && d3.geoAzimuthalEqualArea && d3.geoMercator && d3.geoPath) {
        return {
          geoAzimuthalEqualArea: d3.geoAzimuthalEqualArea,
          geoMercator: d3.geoMercator,
          geoPath: d3.geoPath,
          geoGraticule: d3.geoGraticule10
        };
      }
      return {
        geoAzimuthalEqualArea: fallbackGeoAzimuthalEqualArea,
        geoMercator: fallbackGeoMercator,
        geoPath: fallbackGeoPath,
        geoGraticule: null
      };
    },
    attachMapZoom
  };
})(window);
