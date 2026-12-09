/**
 * Clean Geometric Vector Flag Seeder for /public/assets/flags/*.svg
 * Produces crisp standard-proportion SVG flags so all local assets work offline immediately,
 * and can be overwritten anytime with full Wikimedia Commons SVGs via scripts/fetch-wikimedia-flags.js.
 */

function wrapSvg(W, H, inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">\n${inner}\n</svg>\n`;
}

function starPoints(cx, cy, r) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? r : r * 0.382;
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(2)},${(cy + rad * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(' ');
}

function buildSeedFlagSvg(spec) {
  const W = spec.w || 300;
  const H = spec.h || 200;

  switch (spec.type) {
    case 'solid': {
      let body = `<rect width="${W}" height="${H}" fill="${spec.bg}"/>`;
      if (spec.centerDisk) {
        body += `<circle cx="${W / 2}" cy="${H / 2}" r="${spec.diskR || H * 0.22}" fill="${spec.centerDisk}"/>`;
      }
      if (spec.crescent) {
        body += `<circle cx="${W * 0.4}" cy="${H / 2}" r="${H * 0.24}" fill="${spec.crescent}"/>`;
        body += `<circle cx="${W * 0.45}" cy="${H / 2}" r="${H * 0.19}" fill="${spec.bg}"/>`;
        body += `<polygon points="${starPoints(W * 0.64, H / 2, H * 0.11)}" fill="${spec.crescent}"/>`;
      }
      if (spec.cantonBox) {
        body += `<rect x="0" y="0" width="${W * 0.35}" height="${H * 0.45}" fill="${spec.cantonBox}"/>`;
      }
      if (spec.stars) {
        for (const s of spec.stars) {
          body += `<polygon points="${starPoints(W * s[0], H * s[1], s[2] || 14)}" fill="${s[3] || '#FFD700'}"/>`;
        }
      }
      return wrapSvg(W, H, body);
    }

    case 'h2': {
      const [c1, c2] = spec.colors;
      let body = `<rect width="${W}" height="${H / 2}" fill="${c1}"/>
                  <rect y="${H / 2}" width="${W}" height="${H / 2}" fill="${c2}"/>`;
      if (spec.emblemColor) {
        body += `<circle cx="${W / 2}" cy="${H / 2}" r="${H * 0.16}" fill="${spec.emblemColor}" stroke="#D4AF37" stroke-width="3"/>`;
      }
      return wrapSvg(W, H, body);
    }

    case 'v2': {
      const [c1, c2] = spec.colors;
      let body = `<rect width="${W / 2}" height="${H}" fill="${c1}"/>
                  <rect x="${W / 2}" width="${W / 2}" height="${H}" fill="${c2}"/>`;
      if (spec.emblemColor) {
        body += `<circle cx="${spec.emblemX || W * 0.5}" cy="${H / 2}" r="${H * 0.16}" fill="${spec.emblemColor}" stroke="#D4AF37" stroke-width="3"/>`;
      }
      return wrapSvg(W, H, body);
    }

    case 'h3': {
      const [c1, c2, c3] = spec.colors;
      const r = spec.ratios || [1, 1, 1];
      const tot = r[0] + r[1] + r[2];
      const h1 = (H * r[0]) / tot;
      const h2 = (H * r[1]) / tot;
      const h3 = (H * r[2]) / tot;
      let body = `<rect width="${W}" height="${h1}" fill="${c1}"/>
                  <rect y="${h1}" width="${W}" height="${h2}" fill="${c2}"/>
                  <rect y="${h1 + h2}" width="${W}" height="${h3}" fill="${c3}"/>`;
      if (spec.emblemColor) {
        body += `<circle cx="${spec.emblemX || W * 0.5}" cy="${H / 2}" r="${H * 0.14}" fill="${spec.emblemColor}" stroke="#D4AF37" stroke-width="2.5"/>`;
      }
      if (spec.starColor) {
        body += `<polygon points="${starPoints(W / 2, H / 2, H * 0.16)}" fill="${spec.starColor}" stroke="#FCD116" stroke-width="2"/>`;
      }
      return wrapSvg(W, H, body);
    }

    case 'v3': {
      const [c1, c2, c3] = spec.colors;
      const r = spec.ratios || [1, 1, 1];
      const tot = r[0] + r[1] + r[2];
      const w1 = (W * r[0]) / tot;
      const w2 = (W * r[1]) / tot;
      const w3 = (W * r[2]) / tot;
      let body = `<rect width="${w1}" height="${H}" fill="${c1}"/>
                  <rect x="${w1}" width="${w2}" height="${H}" fill="${c2}"/>
                  <rect x="${w1 + w2}" width="${w3}" height="${H}" fill="${c3}"/>`;
      if (spec.emblemColor) {
        body += `<circle cx="${W / 2}" cy="${H / 2}" r="${H * 0.14}" fill="${spec.emblemColor}" stroke="#D4AF37" stroke-width="2.5"/>`;
      }
      return wrapSvg(W, H, body);
    }

    case 'stripes': {
      const cols = spec.colors;
      const sh = H / cols.length;
      let body = cols.map((c, i) => `<rect y="${i * sh}" width="${W}" height="${sh + 0.5}" fill="${c}"/>`).join('\n');
      if (spec.cantonCross) {
        const cw = H * 0.55;
        body += `<rect width="${cw}" height="${cw}" fill="${spec.cantonCross.bg}"/>
                 <rect x="${cw * 0.4}" y="0" width="${cw * 0.2}" height="${cw}" fill="${spec.cantonCross.fg}"/>
                 <rect x="0" y="${cw * 0.4}" width="${cw}" height="${cw * 0.2}" fill="${spec.cantonCross.fg}"/>`;
      }
      return wrapSvg(W, H, body);
    }

    case 'nordic': {
      const cx = W * 0.36;
      const cy = H * 0.5;
      const cw = H * 0.16;
      const fw = cw * 1.75;
      let body = `<rect width="${W}" height="${H}" fill="${spec.bg}"/>`;
      if (spec.fim) {
        body += `<rect x="${cx - fw / 2}" y="0" width="${fw}" height="${H}" fill="${spec.fim}"/>
                 <rect x="0" y="${cy - fw / 2}" width="${W}" height="${fw}" fill="${spec.fim}"/>`;
      }
      body += `<rect x="${cx - cw / 2}" y="0" width="${cw}" height="${H}" fill="${spec.cross}"/>
               <rect x="0" y="${cy - cw / 2}" width="${W}" height="${cw}" fill="${spec.cross}"/>`;
      return wrapSvg(W, H, body);
    }

    case 'cross': {
      const cw = spec.cw || H * 0.2;
      let body = `<rect width="${W}" height="${H}" fill="${spec.bg}"/>`;
      if (spec.couped) {
        const s = H * 0.62;
        const t = H * 0.19;
        body += `<rect x="${(W - t) / 2}" y="${(H - s) / 2}" width="${t}" height="${s}" fill="${spec.cross}"/>
                 <rect x="${(W - s) / 2}" y="${(H - t) / 2}" width="${s}" height="${t}" fill="${spec.cross}"/>`;
      } else {
        body += `<rect x="${W / 2 - cw / 2}" y="0" width="${cw}" height="${H}" fill="${spec.cross}"/>
                 <rect x="0" y="${H / 2 - cw / 2}" width="${W}" height="${cw}" fill="${spec.cross}"/>`;
      }
      return wrapSvg(W, H, body);
    }

    case 'saltire': {
      const sw = H * 0.22;
      const body = `<rect width="${W}" height="${H}" fill="${spec.bg}"/>
        <line x1="0" y1="0" x2="${W}" y2="${H}" stroke="${spec.cross}" stroke-width="${sw}"/>
        <line x1="${W}" y1="0" x2="0" y2="${H}" stroke="${spec.cross}" stroke-width="${sw}"/>`;
      return wrapSvg(W, H, body);
    }

    case 'union1606': {
      const body = `
        <rect width="${W}" height="${H}" fill="#012169"/>
        <line x1="0" y1="0" x2="${W}" y2="${H}" stroke="#FFFFFF" stroke-width="${H * 0.2}"/>
        <line x1="${W}" y1="0" x2="0" y2="${H}" stroke="#FFFFFF" stroke-width="${H * 0.2}"/>
        <rect x="${W / 2 - H * 0.16}" y="0" width="${H * 0.32}" height="${H}" fill="#FFFFFF"/>
        <rect x="0" y="${H / 2 - H * 0.16}" width="${W}" height="${H * 0.32}" fill="#FFFFFF"/>
        <rect x="${W / 2 - H * 0.1}" y="0" width="${H * 0.2}" height="${H}" fill="#C8102E"/>
        <rect x="0" y="${H / 2 - H * 0.1}" width="${W}" height="${H * 0.2}" fill="#C8102E"/>`;
      return wrapSvg(W, H, body);
    }

    case 'union1801': {
      const body = `
        <rect width="${W}" height="${H}" fill="#012169"/>
        <line x1="0" y1="0" x2="${W}" y2="${H}" stroke="#FFFFFF" stroke-width="${H * 0.22}"/>
        <line x1="${W}" y1="0" x2="0" y2="${H}" stroke="#FFFFFF" stroke-width="${H * 0.22}"/>
        <line x1="0" y1="0" x2="${W}" y2="${H}" stroke="#C8102E" stroke-width="${H * 0.08}"/>
        <line x1="${W}" y1="0" x2="0" y2="${H}" stroke="#C8102E" stroke-width="${H * 0.08}"/>
        <rect x="${W / 2 - H * 0.16}" y="0" width="${H * 0.32}" height="${H}" fill="#FFFFFF"/>
        <rect x="0" y="${H / 2 - H * 0.16}" width="${W}" height="${H * 0.32}" fill="#FFFFFF"/>
        <rect x="${W / 2 - H * 0.1}" y="0" width="${H * 0.2}" height="${H}" fill="#C8102E"/>
        <rect x="0" y="${H / 2 - H * 0.1}" width="${W}" height="${H * 0.2}" fill="#C8102E"/>`;
      return wrapSvg(W, H, body);
    }

    case 'triangle': {
      const [c1, c2, tri] = spec.colors;
      const body = `
        <rect width="${W}" height="${H / 2}" fill="${c1}"/>
        <rect y="${H / 2}" width="${W}" height="${H / 2}" fill="${c2}"/>
        <polygon points="0,0 ${W * 0.5},${H / 2} 0,${H}" fill="${tri}"/>`;
      return wrapSvg(W, H, body);
    }

    case 'quarter': {
      const [c1, c2, c3, c4] = spec.colors;
      let body = `
        <rect x="0" y="0" width="${W / 2}" height="${H / 2}" fill="${c1}"/>
        <rect x="${W / 2}" y="0" width="${W / 2}" height="${H / 2}" fill="${c2}"/>
        <rect x="0" y="${H / 2}" width="${W / 2}" height="${H / 2}" fill="${c3}"/>
        <rect x="${W / 2}" y="${H / 2}" width="${W / 2}" height="${H / 2}" fill="${c4}"/>`;
      if (spec.emblemColor) {
        body += `<circle cx="${W / 2}" cy="${H / 2}" r="${H * 0.16}" fill="${spec.emblemColor}" stroke="#FCD116" stroke-width="2.5"/>`;
      }
      return wrapSvg(W, H, body);
    }

    default:
      return wrapSvg(W, H, `<rect width="${W}" height="${H}" fill="#334155"/>`);
  }
}

module.exports = { buildSeedFlagSvg };
