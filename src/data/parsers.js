import { state } from './state.js';

// ── CSV utilities ──
export function parseCSV(text) {
  const lines = text.trim().split('\n');
  const hdr = parseLine(lines[0]);
  return lines.slice(1).map(l => {
    const v = parseLine(l), o = {};
    hdr.forEach((h, i) => o[h.trim().replace(/\r/, '')] = (v[i] || '').trim());
    return o;
  }).filter(r => Object.values(r).some(v => v));
}

function parseLine(l) {
  const r = []; let c = '', q = false;
  for (let i = 0; i < l.length; i++) {
    const ch = l[i];
    if (ch === '"') { q = !q; }
    else if (ch === ',' && !q) { r.push(c); c = ''; }
    else c += ch;
  }
  r.push(c); return r;
}

export const n   = v => parseFloat((v || '0').replace(/,/g, '')) || 0;
export const fmt = v => Math.round(v).toLocaleString();
export const fmtDec = (v, d = 2) => parseFloat(v).toFixed(d);

// ── Category classification ──
export function catSubcat(pid) {
  const p = pid.trim();
  if (p.startsWith('IM-')) return ['Marketing','IM'];
  if (p.startsWith('DBX-') || p.startsWith('Display Box')) return ['Packaging','DBX'];
  if (p.startsWith('INS-')) return ['Packaging','INS'];
  if (p.startsWith('LBL-')) return ['Packaging','LBL'];
  if (p.startsWith('LID-')) return ['Packaging','LID'];
  if (p.startsWith('MYL-')) return ['Packaging','MYL'];
  if (p.startsWith('Rigid')) return ['Packaging','Rigid Box'];
  if (p.startsWith('SLV-')) return ['Packaging','SLV'];
  if (p.startsWith('TRY-')) return ['Packaging','TRY'];
  if (p.startsWith('TUB-')) return ['Packaging','TUB'];
  if (p.startsWith('Tube - ')) return ['Packaging','Tube'];
  if (p.startsWith('Box - Imperial')) return ['Packaging','Box'];
  if (p.startsWith('CON-')) return ['Components','CON'];
  if (p.startsWith('VHW-')) return ['Components','VHW'];
  if (p.includes('L-Bar Sealer Film')) return ['Misc','Auto L-Bar Sealer Film'];
  if (p.startsWith('Film - ')) return ['Misc','Film'];
  if (p.startsWith('Pack - Boveda')) return ['Components','Pack'];
  if (p.startsWith('Pack - ')) return ['Misc','Pack'];
  if (p.startsWith('EMAL-')) return ['Edibles','EMAL'];
  if (p.startsWith('ECC-')) return ['Edibles','ECC'];
  if (p.startsWith('EGBD-')) return ['Edibles','EGBD'];
  if (p.startsWith('EGFJ-')) return ['Edibles','EGFJ'];
  if (p.startsWith('EGKB-')) return ['Edibles','EGKB'];
  if (p.startsWith('EGBB-')) return ['Edibles','EGBB'];
  if (p.startsWith('EGMB-')) return ['Edibles','EGMB'];
  if (p.startsWith('EGMCR-')) return ['Edibles','EGMCR'];
  if (p.startsWith('EGPL-')) return ['Edibles','EGPL'];
  if (p.startsWith('EGSS-')) return ['Edibles','EGSS'];
  if (p.startsWith('Gummy - ') || p.startsWith('Cereal Crunchies')) return ['Edibles','Gummy'];
  if (p.startsWith('FLD-')) return ['WIP','FLD'];
  if (p.startsWith('Filled - ')) return ['WIP','Filled'];
  if (p.startsWith('Infused - ')) return ['WIP','Infused'];
  if (p.startsWith('Infusion Mixture - ')) return ['WIP','Infusion Mixture'];
  if (p.startsWith('Mixture - ')) return ['WIP','Mixture'];
  if (p.startsWith('Oil Mixture - ')) return ['WIP','Oil Mixture'];
  if (p.startsWith('P5D-')) return ['WIP','P5D'];
  if (p.startsWith('PDD-')) return ['WIP','PDD'];
  if (p.startsWith('PIL-')) return ['WIP','PIL'];
  if (p.startsWith('PJH-')) return ['WIP','PJH'];
  if (p.startsWith('VIC-') || p.startsWith('VIK-') || p.startsWith('S-VIK')) return ['WIP','Imperial Live Resin'];
  if (p.startsWith('VLRSB-') || p.startsWith('S-VLRSB')) return ['WIP','VLR'];
  if (p.startsWith('VLR-') || p.startsWith('S-VLR-')) return ['WIP','VLR'];
  if (p.startsWith('FMX-')) return ['Raw Material','FMX'];
  if (p.startsWith('Flower - ')) return ['Raw Material','Flower'];
  if (p.startsWith('Glue - ')) return ['WIP','Glue'];
  if (p.startsWith('ISO - ')) return ['Raw Material','ISO'];
  if (p.startsWith('Oil - ')) return ['Raw Material','Oil'];
  if (p.startsWith('TRP-')) return ['Raw Material','TRP'];
  if (p.startsWith('Diamond - ')) return ['Raw Material','Diamond'];
  if (p.startsWith('FLR-')) return ['Raw Material','FLR'];
  if (p.startsWith('FIT') || p.startsWith('CDS-')) return ['WIP','FIT'];
  if (p.startsWith('VIP-')) return ['WIP','VIP'];
  if (p.startsWith('MM-') || p.startsWith('MMCC-')) return ['Marketing','MM'];
  if (p.startsWith('MIC') || p.startsWith('MIPS-')) return ['Marketing','Merch'];
  if (p.startsWith('LBT-')) return ['WIP','LBT'];
  if (p.startsWith('OIL-')) return ['Raw Material','Oil'];
  if (p.startsWith('BUN-')) return ['WIP','BUN'];
  if (p.startsWith('FIB-')) return ['WIP','FIB'];
  if (p.startsWith('TPLM-')) return ['Marketing','TPLM'];
  if (/^BOXES?\s/i.test(p) || p.includes('Bubble') || p.includes('Shipping Supplies') || p.includes('Direct Thermal') || p.includes('FOIL BAG') || p.includes('Pallet') || p.includes('Supplies -') || p.includes('SILVER LINING')) return ['Misc','Shipping'];
  if (p.startsWith('Mylar - ')) return ['Packaging','MYL'];
  if (p.startsWith('Filled ')) return ['WIP','Filled'];
  if (p.startsWith('Triangle Cannabis')) return ['Packaging','LBL'];
  if (p.startsWith('DGM-')) return ['WIP','DGM'];
  if (p.startsWith('INF-')) return ['WIP','INF'];
  if (p.startsWith('OMX-')) return ['WIP','OMX'];
  if (p.startsWith('RGM-')) return ['WIP','RGM'];
  if (p.startsWith('S-TNT') || p.startsWith('TNT')) return ['WIP','Imperial Live Resin'];
  if (p.startsWith('VIT-')) return ['WIP','Imperial Live Resin'];
  if (p.startsWith('PIB-')) return ['Marketing','PIB'];
  return ['Misc','Other'];
}

// ── Edible helpers ──
export function getEdiblePackType(pid) {
  const p = (pid || '').toUpperCase();
  if (p.startsWith('EMAL-VP')) return '40PK Variety';
  if (p.startsWith('EMAL-') && !p.endsWith('-01')) return 'RAW';
  if (p.includes('-8PK')) return '8PK Display';
  if (p.includes('-5PK')) return '5PK Display';
  if (p.includes('-10PK')) return '10PK Display';
  if (p.includes('-03P')) return '3-Pack';
  if (p.includes('-02P')) return '2-Pack';
  if (p.includes('-01')) return 'Single';
  if (p.startsWith('GUMMY ')) return 'RAW';
  return null;
}

export function getPiecesPerBag(pid, desc) {
  const p = (pid || '').toUpperCase();
  const d = (desc || '');
  if (p.startsWith('EGFJ-')) return 10;
  if (p.startsWith('EMAL-VP')) return 40;
  if (p.startsWith('EMAL-') && p.endsWith('-01')) return 10;
  if (p.startsWith('EMAL-')) return 1;
  const ctMatch = d.match(/(\d+)(?:ct|CT|pc)\b/);
  if (ctMatch) return parseInt(ctMatch[1]);
  if (p.includes('-05-') || /-05$/.test(p)) return 5;
  if (p.includes('-20-') || /-20$/.test(p)) return 20;
  if (p.includes('-100-') || p.includes('-125-') || p.includes('-150-')) return 5;
  if (p.includes('-400-') || p.includes('-500-') || p.includes('-600-')) return 20;
  return 1;
}

export function getPackMultiplier(pid) {
  const p = (pid || '').toUpperCase();
  if (p.includes('-02P'))       return 2;
  if (p.includes('-03P'))       return 3;
  if (p.includes('-5PK'))       return 5;
  if (p.includes('-8PK'))       return 8;
  if (p.includes('-10PK'))      return 10;
  return 1;
}

export function getPiecesPerUnit(pid, desc) {
  return getPiecesPerBag(pid, desc) * getPackMultiplier(pid);
}

export function getEdibleFlavor(pid, desc) {
  const d = desc || '';
  const p = (pid || '').toUpperCase();
  const patterns = [
    /Mix-a-Lot - ([\w\s]+?) -/,
    /Euphoria - ([\w\s]+?) -/,
    /Froot Jam - ([\w\s]+?)(?:\s*-|\s*$)/,
    /Cereal Crunchies - ([\w\s]+?)(?:\s*-|\s*$)/,
    /Microdose[^-]*?- ([\w\s]+?) -/,
    /Gummy D[89] - ([\w\s]+?) -/,
    /D[89] - ([\w\s]+?) -/,
    /Crunchies - ([\w\s]+?)(?:\s*-\s*\d|$)/,
  ];
  for (const pat of patterns) {
    const m = d.match(pat);
    if (m) return m[1].trim();
  }
  if (p.startsWith('ECC-CB')) return 'Cinnamon Brulee';
  if (p.startsWith('ECC-CF')) return 'Cocoa Fudge';
  if (p.startsWith('ECC-DR')) return 'Double Rainbow';
  if (p.startsWith('EGFJ-AN')) return 'Appleberry Nectar';
  if (p.startsWith('EGFJ-SD')) return 'Strawberry Dream';
  if (p.startsWith('EGFJ-TP')) return 'Tropical Passion';
  if (p.startsWith('EGBD')) return 'Blue Dream';
  if (p.startsWith('EGKB')) return 'Kiwi Burst';
  if (p.startsWith('EGMB-05') || p.startsWith('EGMB-20')) return 'Big Brain Gummies';
  if (p.startsWith('EGMB')) return 'Midnight Berry';
  if (p.startsWith('EGMCR')) return 'Mango Crush';
  if (p.startsWith('EGPL')) return 'Pink Lemonade';
  if (p.startsWith('EGSS-05') || p.startsWith('EGSS-20')) return 'Love Gummies';
  if (p.startsWith('EGSS')) return 'Strawberry Shortcake';
  if (p.startsWith('EGBB')) return 'Chillin Gummies';
  if (p.startsWith('EMAL-BR')) return 'Blue Razz';
  if (p.startsWith('EMAL-FL')) return 'Flavorless';
  if (p.startsWith('EMAL-FP')) return 'Fruit Punch';
  if (p.startsWith('EMAL-GG')) return 'Grape Gushers';
  if (p.startsWith('EMAL-VP')) return 'Variety Pack';
  return pid.split('-').slice(0, 2).join('-');
}

// ── Sales product classification ──
export function getSalesProductType(pid, desc) {
  const p = (pid || '').trim();
  const pu = p.toUpperCase();
  const d = (desc || '').toLowerCase();
  if (pu.startsWith('P5D')) {
    if (['P5D-PD','P5D-MMJ','P5D-TBP','P5D-BLOG','P5D-SKP','P5D-TS'].some(x => pu.startsWith(x))) return ['Prerolls','Mini Doink 5-Pack THCP'];
    return ['Prerolls','Mini Doink 5-Pack THCA'];
  }
  if (pu.startsWith('INF-DD')) return ['Prerolls','Double Doink Jelly Hole'];
  if (pu.startsWith('INF-JH')) {
    if (['INF-JH-BLOG','INF-JH-MMJ','INF-JH-PD','INF-JH-SKP','INF-JH-TBP','INF-JH-TS'].some(x => pu.startsWith(x))) return ['Prerolls','Jelly Hole THCP'];
    return ['Prerolls','Jelly Hole THCA'];
  }
  if (pu.startsWith('PDD')) {
    if (['PDD-BLOG','PDD-MMJ','PDD-PD','PDD-SKP','PDD-TBP','PDD-TS'].some(x => pu.startsWith(x))) return ['Prerolls','Double Doink Jelly Hole'];
    return ['Prerolls','Double Doink'];
  }
  if (pu.startsWith('PJH')) {
    if (['PJH-TBP','PJH-SKP','PJH-MMJ','PJH-TS','PJH-BLOG','PJH-PD'].some(x => pu.startsWith(x))) return ['Prerolls','Jelly Hole THCP'];
    return ['Prerolls','Jelly Hole THCA'];
  }
  if (pu.startsWith('PIL')) {
    if (d.includes('total thc') || ['PIL-PBB','PIL-OC','PIL-LCH','PIL-BD','PIL-AF','PIL-AC'].some(x => pu.startsWith(x))) return ['Prerolls','Imperial Loaded THCP'];
    return ['Prerolls','Imperial Loaded THCA'];
  }
  if (pu.startsWith('VLRSB') || pu.startsWith('S-VLRSB')) return ['Vapes','Lil Ripper'];
  if (pu.startsWith('VLR') || pu.startsWith('S-VLR')) return ['Vapes','Lil Ripper'];
  if (pu.startsWith('VIT') || pu.startsWith('TNT') || pu.startsWith('S-TNT') || pu.startsWith('VIC') || pu.startsWith('VIK') || pu.startsWith('S-VIK')) return ['Vapes','Imperial Live Resin'];
  if (pu.startsWith('VIP')) return ['Vapes','Imperial Pod'];
  if (pu.startsWith('FLD') || p.startsWith('Filled') || p.startsWith('Infused') || p.startsWith('Oil Mixture') || p.startsWith('Mixture') || p.startsWith('Infusion')) return ['Vapes','WIP / Filled'];
  if (pu.startsWith('EMAL')) return ['Edibles','Mix-a-Lot Powder'];
  if (pu.startsWith('EGMB') || pu.startsWith('EGKB') || pu.startsWith('EGBD') || pu.startsWith('EGSS') || pu.startsWith('EGPL') || pu.startsWith('EGMCR')) {
    const mgMatch = pu.match(/-(\d+)-/);
    const mg = mgMatch ? parseInt(mgMatch[1], 10) : 0;
    return ['Edibles', mg > 150 ? 'Euphoria Gummies D9 20ct' : 'Euphoria Gummies D9 5ct'];
  }
  if (pu.startsWith('EGFJ')) return ['Edibles','Froot Jam'];
  if (pu.startsWith('EGBB')) return ['Edibles','Functional Microdose'];
  if (pu.startsWith('ECC')) return ['Edibles','Cereal Crunchies'];
  if (pu.startsWith('EGHB') || pu.startsWith('EGSW')) return ['Edibles','D8 Edibles'];
  if (pu.startsWith('FLR')) return ['Raw Material','FLR'];
  if (pu.startsWith('FIT')) {
    const isFakies = ['FITDR','FITGUS','FITHZ','FITICC','FITIP','FITJC','FITSFV','FITSSFV','FITTW','FITWC'].some(x => pu.startsWith(x));
    const line = isFakies ? 'Fakies' : 'Zaza';
    if (pu.includes('-3.5-') || pu.includes('-3.5G') || pu.match(/-3\.5$/)) return ['Flower', line + ' 3.5g'];
    if (pu.includes('-14-') || pu.includes('-14G') || pu.match(/-14$/)) return ['Flower', line + ' 14g'];
    if (pu.includes('-QP')) return ['Flower', line + ' QP'];
    if (pu.includes('-450') || pu.includes('1LB')) return ['Flower', line + ' 1lb'];
    return ['Flower', line + ' Other'];
  }
  return ['Other','Other'];
}

export function getPackSize(pid) {
  const p = (pid || '').trim().toUpperCase();
  const m = p.match(/-(\d+)PK/);
  if (m) return parseInt(m[1], 10);
  if (p.endsWith('-2P')) return 2;
  return 1;
}

// ── Main data processor — called by Finale API after fetching ──
export function processData(stockCSV, salesCSV, consumeCSV, consume30CSV) {
  const stockRows = parseCSV(stockCSV);
  const salesRows = parseCSV(salesCSV);
  const stockMap  = {};

  stockRows.forEach(r => {
    if ((r['Location'] || '').trim() !== 'SFS-HQ') return;
    const pid = (r['Product ID'] || '').trim(); if (!pid) return;
    if (!stockMap[pid]) stockMap[pid] = { onHand:0, onOrder:0, reserved:0, available:0, desc:'' };
    stockMap[pid].onHand   += n(r['On hand']);
    stockMap[pid].onOrder  += n(r['On order']);
    stockMap[pid].reserved += n(r['Reserved']);
    stockMap[pid].available += n(r['Available']);
    if (!stockMap[pid].desc) stockMap[pid].desc = (r['Description'] || '').trim();
  });

  const salesMap = {};
  salesRows.forEach(r => {
    const pid = (r['Product ID'] || '').trim(); if (!pid) return;
    const col = (names, row) => {
      for (const nm of names) { if (row[nm] !== undefined) return nm; }
      const keys = Object.keys(row);
      for (const nm of names) {
        const k = keys.find(k => k.toLowerCase().includes(nm.toLowerCase().replace('sales ', '')));
        if (k) return k;
      }
      return null;
    };
    const c90 = col(['Sales last 90 days','Sales Last 90 Days'], r);
    const c30 = col(['Sales last 30 days','Sales Last 30 Days'], r);
    const clm = col(['Sales last month','Sales Last Month'], r);
    salesMap[pid] = { s90: n(c90 ? r[c90] : '0'), s30: n(c30 ? r[c30] : '0'), slm: n(clm ? r[clm] : '0') };
  });

  const consumeMap = {};
  if (consumeCSV) {
    parseCSV(consumeCSV).forEach(r => {
      const pid = (r['Product ID'] || '').trim(); if (!pid) return;
      consumeMap[pid] = n(r['Quantity sum']);
    });
  }

  const consume30Map = {};
  if (consume30CSV) {
    parseCSV(consume30CSV).forEach(r => {
      const pid = (r['Product ID'] || '').trim(); if (!pid) return;
      consume30Map[pid] = n(r['Quantity sum']);
    });
  }

  const nonEdibleRows = Object.entries(stockMap)
    .map(([pid, st]) => {
      const [cat, subcat] = catSubcat(pid); if (!cat) return null;
      const sl = salesMap[pid] || { s90:0, s30:0, slm:0 };
      const consumed90 = consumeMap[pid] != null ? consumeMap[pid] : sl.s90;
      const actual30   = consume30Map[pid] != null ? consume30Map[pid] : sl.s30;
      const runRate30  = parseFloat((consumed90 / 3).toFixed(2));
      const remaining = st.available > 0 ? st.available : (st.onHand - st.reserved);
      const isEdible = cat === 'Edibles' && /^(EG|ECC|EMAL)/i.test(pid);
      const months = runRate30 > 0 ? parseFloat((remaining / runRate30).toFixed(4)) : 0;
      const flavor = isEdible ? getEdibleFlavor(pid, st.desc) : null;
      const packType = isEdible ? getEdiblePackType(pid) : null;
      return {
        id: pid, desc: st.desc, cat, subcat,
        consumed90, runRate30, actual30, dem: runRate30,
        s90: sl.s90, s30: sl.s30, slm: sl.slm,
        onHand: st.onHand, onOrder: st.onOrder, reserved: st.reserved, available: remaining,
        remaining, totalInv: st.onHand + st.onOrder, months, ss: 1.75,
        hasConsumption: consumeMap[pid] != null,
        has30Consumption: consume30Map[pid] != null,
        isEdibleFlavor: false,
        flavor, packType,
      };
    }).filter(Boolean);

  // Map packaged edible SKUs → RAW SKU, aggregate sales as piece demand
  const PACKAGED_TO_RAW = {
    'EGBD':    'RGM-FE-BD',
    'EGKB':    'RGM-FE-KB',
    'EGMCR':   'RGM-FE-MCR',
    'EGPL':    'RGM-FE-PL',
    'EGFJ-AN': 'Gummy - Appleberry Nectar RAW',
    'EGFJ-SD': 'Gummy - Strawberry Dream RAW',
    'EGFJ-TP': 'Gummy - Tropical Passion RAW',
  };
  function resolveRawSku(pid) {
    const p = pid.toUpperCase();
    if (p.startsWith('EGSS-100-') || p.startsWith('EGSS-400-')) return 'RGM-FE-SS';
    if (p.startsWith('EGMB-125-') || p.startsWith('EGMB-500-')) return 'RGM-FE-MB';
    for (const [prefix, raw] of Object.entries(PACKAGED_TO_RAW)) {
      if (p.startsWith(prefix + '-')) return raw;
    }
    return null;
  }

  const rawDemand = {};
  for (const [pid, sl] of Object.entries(salesMap)) {
    const rawSku = resolveRawSku(pid);
    if (!rawSku) continue;
    const ppu = getPiecesPerUnit(pid, stockMap[pid]?.desc || '');
    if (!rawDemand[rawSku]) rawDemand[rawSku] = { s90: 0, s30: 0, slm: 0 };
    rawDemand[rawSku].s90 += sl.s90 * ppu;
    rawDemand[rawSku].s30 += sl.s30 * ppu;
    rawDemand[rawSku].slm += sl.slm * ppu;
  }

  const rawRows = Object.entries(rawDemand).map(([rawSku, dem]) => {
    const st = stockMap[rawSku] || { onHand: 0, onOrder: 0, reserved: 0, desc: '' };
    const consumed90 = dem.s90;
    const runRate30 = parseFloat((consumed90 / 3).toFixed(2));
    const actual30 = dem.s30;
    const remaining = st.onHand - st.reserved;
    const months = runRate30 > 0 ? parseFloat((remaining / runRate30).toFixed(4)) : 0;
    if (consumed90 === 0 && st.onHand === 0 && st.onOrder === 0) return null;
    const RAW_FLAVOR = {
      'RGM-FE-BD': 'Blue Dream', 'RGM-FE-KB': 'Kiwi Burst', 'RGM-FE-MCR': 'Mango Crush',
      'RGM-FE-PL': 'Pink Lemonade', 'RGM-FE-MB': 'Midnight Berry', 'RGM-FE-SS': 'Strawberry Shortcake',
    };
    const flavorMatch = rawSku.match(/^Gummy - (.+?)(?:\s*-\s*\d+mg\s*)?-?\s*RAW$/);
    const rawFlavor = RAW_FLAVOR[rawSku] || (flavorMatch ? flavorMatch[1].trim() : rawSku);
    return {
      id: rawSku, desc: st.desc || rawSku, cat: 'Edibles', subcat: 'Gummy RAW',
      consumed90, runRate30, actual30, dem: runRate30,
      s90: dem.s90, s30: dem.s30, slm: dem.slm,
      onHand: st.onHand, onOrder: st.onOrder, reserved: st.reserved,
      remaining, totalInv: st.onHand + st.onOrder, months, ss: 1.75,
      hasConsumption: false, has30Consumption: false,
      isEdibleFlavor: false,
      flavor: rawFlavor, packType: 'RAW',
    };
  }).filter(Boolean);

  // Derive FLR demand from FIT sales (convert to grams consumed)
  const FIT_TO_FLR = {
    'DR': 'FLR-FKS-DR', 'GUS': 'FLR-FKS-GUS', 'HZ': 'FLR-FKS-HZ', 'ICC': 'FLR-FKS-ICC',
    'IP': 'FLR-FKS-IP', 'JC': 'FLR-FKS-JC', 'SFV': 'FLR-FKS-SFV', 'TW': 'FLR-FKS-TW', 'WC': 'FLR-FKS-WC',
    '24K': 'FLR-ZAZ-24K', 'AS': 'FLR-ZAZ-AS', 'BN': 'FLR-ZAZ-BN', 'G33': 'FLR-ZAZ-G33',
    'GDP': 'FLR-ZAZ-GDP', 'GM': 'FLR-ZAZ-GM', 'GR': 'FLR-ZAZ-GR', 'LCG': 'FLR-ZAZ-LCG',
    'PR': 'FLR-ZAZ-PR', 'PRM': 'FLR-ZAZ-PRM', 'SD': 'FLR-ZAZ-SD', 'WR': 'FLR-ZAZ-WR',
    'SBN': 'FLR-SML-BN', 'SCC': 'FLR-SML-CC', 'SWR': 'FLR-SML-WR',
  };
  const FIT_SIZE_GRAMS = { '3.5': 3.5, '14': 14, '450': 453.6, 'QP': 113.4 };
  const flrDemand = {};
  for (const [pid, sl] of Object.entries(salesMap)) {
    const p = pid.toUpperCase();
    if (!p.startsWith('FIT')) continue;
    const strainMatch = p.match(/^FIT([A-Z0-9]+)-/);
    if (!strainMatch) continue;
    const flrId = FIT_TO_FLR[strainMatch[1]];
    if (!flrId) continue;
    const sizeMatch = p.match(/-(3\.5|14|450|QP)-/i);
    const sizeGrams = sizeMatch ? (FIT_SIZE_GRAMS[sizeMatch[1]] || 0) : 0;
    if (!sizeGrams) continue;
    const packMatch = p.match(/-(\d+)PK$/i);
    const packQty = packMatch ? parseInt(packMatch[1]) : 1;
    const gramsPerUnit = sizeGrams * packQty;
    if (!flrDemand[flrId]) flrDemand[flrId] = { s90: 0, s30: 0, slm: 0 };
    flrDemand[flrId].s90 += sl.s90 * gramsPerUnit;
    flrDemand[flrId].s30 += sl.s30 * gramsPerUnit;
    flrDemand[flrId].slm += sl.slm * gramsPerUnit;
  }

  // Add derived FIT demand to FLR items' consumption + any direct FLR consumption
  for (const row of nonEdibleRows) {
    if (!/^FLR-/i.test(row.id)) continue;
    const derived = flrDemand[row.id];
    if (derived) {
      const directConsume = row.consumed90 || 0;
      row.consumed90 = directConsume + derived.s90;
      row.s90 = (row.s90 || 0) + derived.s90;
      row.s30 = (row.s30 || 0) + derived.s30;
      row.slm = (row.slm || 0) + derived.slm;
      row.dem = parseFloat((row.consumed90 / 3).toFixed(2));
      row.runRate30 = row.dem;
      row.remaining = row.onHand - (row.reserved || 0);
      row.months = row.dem > 0 ? parseFloat((row.remaining / row.dem).toFixed(4)) : 0;
    }
  }

  state.RAW_DATA = [...nonEdibleRows, ...rawRows];
  aggregatePackagedFlower();
}

function aggregatePackagedFlower() {
  const SIZE_GRAMS = { '3.5': 3.5, '14': 14, 'QP': 113.4, '1lb': 453.6, '450': 453.6 };

  const flowerItems = state.RAW_DATA.filter(i => i.subcat === 'Flower');
  const flrItems = state.RAW_DATA.filter(i => /^FLR-/i.test(i.id));
  const fitItems = state.RAW_DATA.filter(i => /^FIT/i.test(i.id));

  // Build normalized strain lookup for "Flower - " items
  const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  const ALIASES = { bluenerdz: 'bluenerds' };
  const flowerByStrain = {};
  for (const f of flowerItems) {
    const strain = f.id.replace('Flower - ', '');
    flowerByStrain[norm(strain)] = f;
  }

  // Build FLR lookup by strain code: FLR-FKS-DR → DR, FLR-ZAZ-24K → 24K, FLR-SML-BN → SBN
  const flrByCode = {};
  for (const f of flrItems) {
    const m = f.id.match(/^FLR-(FKS|ZAZ|SML)-(.+)$/i);
    if (!m) continue;
    const line = m[1].toUpperCase();
    const strain = m[2].toUpperCase();
    const fitCode = line === 'SML' ? 'S' + strain : strain;
    flrByCode[fitCode] = f;
  }

  // Extract size and pack info from a FIT item
  function parseFit(fit) {
    const desc = fit.desc;
    const parts = desc.split(' - ').map(p => p.trim());
    let sizeGrams = 0;
    let strainName = '';
    for (let j = parts.length - 1; j >= 0; j--) {
      const p = parts[j];
      if (/PACK$/i.test(p)) continue;
      const sizeMatch = p.match(/^(\d+\.?\d*)\s*g?$/i);
      if (sizeMatch) { sizeGrams = parseFloat(sizeMatch[1]); continue; }
      if (/^QP$/i.test(p)) { sizeGrams = 113.4; continue; }
      if (/^1\s*lb$/i.test(p)) { sizeGrams = 453.6; continue; }
      if (sizeGrams > 0) { strainName = p; break; }
    }
    if (!sizeGrams) {
      const idMatch = fit.id.match(/-(3\.5|14|450|QP)-/i);
      if (idMatch) sizeGrams = SIZE_GRAMS[idMatch[1]] || 0;
    }
    const packMatch = fit.id.match(/-(\d+)PK$/i) || desc.match(/(\d+)\s*PACK/i);
    const packQty = packMatch ? parseInt(packMatch[1]) : 1;
    strainName = (strainName || '').replace(/^(Sativa|Indica|Hybrid)\s*-?\s*/i, '');
    return { sizeGrams, strainName, packQty };
  }

  for (const fit of fitItems) {
    if (fit.onHand <= 0) continue;
    const { sizeGrams, strainName, packQty } = parseFit(fit);
    if (!sizeGrams) continue;
    const totalGrams = fit.onHand * sizeGrams * packQty;

    // Match to FLR item by strain code from FIT product ID
    const fitCodeMatch = fit.id.match(/^FIT([A-Z0-9]+)-/i);
    if (fitCodeMatch) {
      const flr = flrByCode[fitCodeMatch[1].toUpperCase()];
      if (flr) {
        flr.packagedGrams = (flr.packagedGrams || 0) + totalGrams;
      }
    }

    // Match to "Flower - " items by strain name
    if (strainName) {
      let key = norm(strainName);
      if (ALIASES[key]) key = ALIASES[key];
      const flower = flowerByStrain[key];
      if (flower) {
        flower.packagedGrams = (flower.packagedGrams || 0) + totalGrams;
      }
    }
  }

  // Update totals for "Flower - " items
  for (const f of flowerItems) {
    if (!f.packagedGrams) continue;
    f.remaining = (f.onHand - (f.reserved || 0)) + f.packagedGrams;
    f.months = f.dem > 0 ? parseFloat((f.remaining / f.dem).toFixed(4)) : 0;
    f.totalInv = f.onHand + f.packagedGrams + f.onOrder;
  }

  // Update totals for FLR items
  for (const f of flrItems) {
    if (!f.packagedGrams) continue;
    f.remaining = (f.onHand - (f.reserved || 0)) + f.packagedGrams;
    f.months = f.dem > 0 ? parseFloat((f.remaining / f.dem).toFixed(4)) : 0;
    f.totalInv = f.onHand + f.packagedGrams + f.onOrder;
  }
}

export function processSalesReport(csv) {
  const rows = parseCSV(csv);
  // Store in SALES_ORDER_DATA — never overwrite SALES_DATA here,
  // because SALES_DATA is used for monthly analysis and gets set from productSalesData after sync.
  const parsed = rows.map(r => ({
    date:     r['Order date'] || '',
    status:   r['Status'] || '',
    category: r['Category'] || '',
    pid:      (r['Product ID'] || '').trim(),
    desc:     (r['Description'] || '').trim(),
    qty:      n(r['Quantity']),
    price:    n(r['Unit price']),
    subtotal: n(r['Subtotal sum']),
  })).filter(r => r.date && r.pid);

  parsed.forEach(r => {
    const d = new Date(r.date);
    r.month = isNaN(d) ? r.date.slice(0, 7) : `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
  });
  state.SALES_ORDER_DATA = parsed;
}

// ── Subcat index — call after processData ──
export function buildSubcatIndex() {
  Object.keys(state.ALL_SUBCATS).forEach(k => delete state.ALL_SUBCATS[k]);
  state.ALL_SUBCAT_LIST.clear();
  state.RAW_DATA.forEach(item => {
    if (!state.ALL_SUBCATS[item.cat]) state.ALL_SUBCATS[item.cat] = new Set();
    state.ALL_SUBCATS[item.cat].add(item.subcat);
    state.ALL_SUBCAT_LIST.add(item.subcat);
  });
  state.activeSubcats = new Set(state.ALL_SUBCAT_LIST);

  state.ALL_EDIBLE_FLAVORS.clear();
  state.ALL_EDIBLE_PACKS.clear();
  state.RAW_DATA.forEach(item => {
    if (item.flavor) state.ALL_EDIBLE_FLAVORS.add(item.flavor);
    if (item.packType) state.ALL_EDIBLE_PACKS.add(item.packType);
  });
  state.activeEdibleFlavors = new Set(state.ALL_EDIBLE_FLAVORS);
  state.activeEdiblePacks = new Set(state.ALL_EDIBLE_PACKS);
}
