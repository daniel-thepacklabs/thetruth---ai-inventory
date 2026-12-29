const FORMULATIONS = {
  prerolls: {
    label: 'Prerolls',
    color: 'var(--green)',
    products: [
      {
        name: 'Mini Doink 5-Pack',
        variants: [
          {
            variant: 'THCA',
            jointsPerSingle: 5, gramsPerJoint: 1,
            packName: '10 Pack', jointsPerPack: 50,
            ingredients: [
              { name: 'THCA Flower Mixture', uom: 'g', wt: 1 },
            ],
          },
          {
            variant: 'THCP',
            jointsPerSingle: 5, gramsPerJoint: 1,
            packName: '10 Pack', jointsPerPack: 50,
            ingredients: [
              { name: 'THCP Flower Mixture', uom: 'g', wt: 1 },
            ],
          },
        ],
      },
      {
        name: 'Double Doink',
        variants: [
          {
            variant: 'THCP',
            jointsPerSingle: 2, gramsPerJoint: 1.5,
            packName: '5 Pack', jointsPerPack: 10,
            ingredients: [
              { name: 'THCP Flower Mixture', uom: 'g', wt: 2.6 },
              { name: 'D8', uom: 'g', wt: 0.392 },
              { name: 'Diluent', uom: 'g', wt: 0.008 },
            ],
          },
        ],
      },
      {
        name: 'Imperial Loaded',
        variants: [
          {
            variant: 'THCA',
            jointsPerSingle: 1, gramsPerJoint: 2,
            packName: '10 Pack', jointsPerPack: 10,
            ingredients: [
              { name: 'THCA Flower Mixture', uom: 'g', wt: 2 },
            ],
          },
          {
            variant: 'THCP',
            jointsPerSingle: 1, gramsPerJoint: 2,
            packName: '10 Pack', jointsPerPack: 10,
            ingredients: [
              { name: 'THCP Flower Mixture', uom: 'g', wt: 2 },
            ],
          },
        ],
      },
      {
        name: 'Jelly Hole',
        variants: [
          {
            variant: 'THCA',
            jointsPerSingle: 1, gramsPerJoint: 2,
            packName: '10 Pack', jointsPerPack: 10,
            ingredients: [
              { name: 'THCA Flower Mixture', uom: 'g', wt: 1.8 },
              { name: 'D8', uom: 'g', wt: 0.192 },
              { name: 'Terpene', uom: 'g', wt: 0.008 },
            ],
          },
          {
            variant: 'THCP',
            jointsPerSingle: 1, gramsPerJoint: 2,
            packName: '10 Pack', jointsPerPack: 10,
            ingredients: [
              { name: 'THCP Flower Mixture', uom: 'g', wt: 1.8 },
              { name: 'D8', uom: 'g', wt: 0.196 },
              { name: 'Terpenes', uom: 'g', wt: 0.004 },
            ],
          },
        ],
      },
    ],
  },
  vapes: {
    label: 'Vapes',
    color: 'var(--blue)',
    products: [
      {
        name: 'Imperial 1g Cart',
        variants: [
          {
            variant: 'Standard',
            unitsPerSingle: 1, gramsPerUnit: 1,
            packName: '6 Pack', unitsPerPack: 6,
            ingredients: [
              { name: 'THCP', uom: 'g', wt: 0.05 },
              { name: 'D8', uom: 'g', wt: 0.79 },
              { name: 'Terpene', uom: 'g', wt: 0.08 },
              { name: 'Diluent', uom: 'g', wt: 0.08 },
            ],
          },
        ],
      },
      {
        name: 'Imperial Live Resin',
        variants: [
          {
            variant: 'Standard',
            unitsPerSingle: 1, gramsPerUnit: 0.5,
            packName: '6 Pack', unitsPerPack: 6,
            ingredients: [
              { name: 'D8', uom: 'g', wt: 0.425 },
              { name: 'Terpene', uom: 'g', wt: 0.0375 },
              { name: 'Diluent', uom: 'g', wt: 0.0375 },
            ],
          },
        ],
      },
      {
        name: 'Lil Ripper',
        variants: [
          {
            variant: 'THCP',
            unitsPerSingle: 1, gramsPerUnit: 2,
            packName: '10 Pack', unitsPerPack: 10,
            ingredients: [
              { name: 'THCP', uom: 'g', wt: 0.2 },
              { name: 'D8', uom: 'g', wt: 1.6 },
              { name: 'Terpene', uom: 'g', wt: 0.15 },
              { name: 'Diluent', uom: 'g', wt: 0.05 },
            ],
          },
          {
            variant: 'THCA',
            unitsPerSingle: 1, gramsPerUnit: 2,
            packName: '10 Pack', unitsPerPack: 10,
            ingredients: [
              { name: 'THCA ISO', uom: 'g', wt: 0.0051 },
              { name: 'D8', uom: 'g', wt: 1.6949 },
              { name: 'Terpene', uom: 'g', wt: 0.14 },
              { name: 'Diluent', uom: 'g', wt: 0.16 },
            ],
          },
        ],
      },
    ],
  },
  gummies: {
    label: 'Edibles',
    color: 'var(--orange)',
    products: [
      {
        name: 'Froot Jam',
        variants: [
          {
            variant: 'Standard',
            unitsPerSingle: 1, gramsPerUnit: 1,
            packName: '10ct Pack', unitsPerPack: 10,
            ingredients: [
              { name: 'CBD ISO', uom: 'g', wt: 0.02 },
              { name: 'CBN ISO', uom: 'g', wt: 0.0025 },
              { name: 'CBG ISO', uom: 'g', wt: 0.0025 },
              { name: 'D9 Oil', uom: 'g', wt: 0.015 },
              { name: 'HHC Oil', uom: 'g', wt: 0.06 },
            ],
          },
        ],
      },
    ],
  },
};

const GUMMY_FLAVORS = [
  {
    flavor: 'Blue Dream',
    rawSku: 'Gummy - Blue Dream - 20mg - RAW',
    color: '#5BA3E0',
    skus: [
      { label: '5ct Single', code: 'EGBD-100-01', pcs: 5 },
      { label: '5ct 8PK Display', code: 'EGBD-100-8PK', pcs: 40 },
      { label: '20ct Single', code: 'EGBD-400-01', pcs: 20 },
      { label: '20ct 5PK Display', code: 'EGBD-400-5PK', pcs: 100 },
    ],
  },
  {
    flavor: 'Kiwi Burst',
    rawSku: 'Gummy - Kiwi Burst - 20mg - RAW',
    color: '#7BC67E',
    skus: [
      { label: '5ct Single', code: 'EGKB-100-01', pcs: 5 },
      { label: '5ct 8PK Display', code: 'EGKB-100-8PK', pcs: 40 },
      { label: '20ct Single', code: 'EGKB-400-01', pcs: 20 },
      { label: '20ct 5PK Display', code: 'EGKB-400-5PK', pcs: 100 },
    ],
  },
  {
    flavor: 'Mango Crush',
    rawSku: 'Gummy - Mango Crush - 30mg - RAW',
    color: '#F0A050',
    skus: [
      { label: '5ct Single', code: 'EGMCR-150-01', pcs: 5 },
      { label: '5ct 8PK Display', code: 'EGMCR-150-8PK', pcs: 40 },
      { label: '20ct Single', code: 'EGMCR-600-01', pcs: 20 },
      { label: '20ct 5PK Display', code: 'EGMCR-600-5PK', pcs: 100 },
    ],
  },
  {
    flavor: 'Midnight Berry',
    rawSku: 'Gummy - Midnight Berry - 25mg - RAW',
    color: '#8B6BB5',
    skus: [
      { label: '5ct Single', code: 'EGMB-125-01', pcs: 5 },
      { label: '5ct 8PK Display', code: 'EGMB-125-8PK', pcs: 40 },
      { label: '20ct Single', code: 'EGMB-500-01', pcs: 20 },
      { label: '20ct 5PK Display', code: 'EGMB-500-5PK', pcs: 100 },
    ],
  },
  {
    flavor: 'Pink Lemonade',
    rawSku: 'Gummy - Pink Lemonade - 20mg - RAW',
    color: '#E88BC3',
    skus: [
      { label: '5ct Single', code: 'EGPL-100-01', pcs: 5 },
      { label: '5ct 8PK Display', code: 'EGPL-100-8PK', pcs: 40 },
      { label: '20ct Single', code: 'EGPL-400-01', pcs: 20 },
      { label: '20ct 5PK Display', code: 'EGPL-400-5PK', pcs: 100 },
    ],
  },
  {
    flavor: 'Strawberry Shortcake',
    rawSku: 'Gummy - Strawberry Shortcake - 20mg - RAW',
    color: '#E06B6B',
    skus: [
      { label: '5ct Single', code: 'EGSS-100-01', pcs: 5 },
      { label: '5ct 8PK Display', code: 'EGSS-100-8PK', pcs: 40 },
      { label: '20ct Single', code: 'EGSS-400-01', pcs: 20 },
      { label: '20ct 5PK Display', code: 'EGSS-400-5PK', pcs: 100 },
    ],
  },
  {
    flavor: 'Appleberry Nectar',
    rawSku: 'Gummy - Appleberry Nectar RAW',
    color: '#C4E05B',
    line: 'Froot Jam',
    skus: [
      { label: 'Single (10pc)', code: 'EGFJ-AN-01', pcs: 10 },
      { label: '10PK Display', code: 'EGFJ-AN-10PK', pcs: 100 },
    ],
  },
  {
    flavor: 'Strawberry Dream',
    rawSku: 'Gummy - Strawberry Dream RAW',
    color: '#E08B8B',
    line: 'Froot Jam',
    skus: [
      { label: 'Single (10pc)', code: 'EGFJ-SD-01', pcs: 10 },
      { label: '10PK Display', code: 'EGFJ-SD-10PK', pcs: 100 },
    ],
  },
  {
    flavor: 'Tropical Passion',
    rawSku: 'Gummy - Tropical Passion RAW',
    color: '#E0C45B',
    line: 'Froot Jam',
    skus: [
      { label: 'Single (10pc)', code: 'EGFJ-TP-01', pcs: 10 },
      { label: '10PK Display', code: 'EGFJ-TP-10PK', pcs: 100 },
    ],
  },
];

const FLOWER_MIXTURES = [
  {
    key: 'thcp',
    label: 'THCP Flower Mixture',
    color: 'var(--blue)',
    ingredients: [
      { name: 'Hemp Smalls', uom: 'g', wt: 0.77 },
      { name: 'D8', uom: 'g', wt: 0.2, liquid: true },
      { name: 'THCP', uom: 'g', wt: 0.005, liquid: true },
      { name: 'Terpenes', uom: 'g', wt: 0.026, liquid: true },
    ],
    flavors: [
      { brand: 'Munchies', name: 'Berry Larry OG' },
      { brand: 'Munchies', name: 'Magic Melon' },
      { brand: 'Munchies', name: 'Peachy Dreams' },
      { brand: 'Munchies', name: 'Strawberry Kush Pop' },
      { brand: 'Munchies', name: 'Triple Berry Pie' },
      { brand: 'Munchies', name: 'Tropical Splash' },
      { brand: 'Imperial', name: 'Animal Cookies Cherry' },
      { brand: 'Imperial', name: 'Apple Fritter' },
      { brand: 'Imperial', name: 'Blueberry Donut' },
      { brand: 'Imperial', name: 'Lemon Cherry Haze' },
      { brand: 'Imperial', name: 'Orange Creamsicle' },
      { brand: 'Imperial', name: 'Peanut Butter Breath' },
    ],
  },
  {
    key: 'thca',
    label: 'THCA Flower Mixture',
    color: 'var(--green)',
    ingredients: [
      { name: 'Hemp Smalls', uom: 'g', wt: 0.816 },
      { name: 'Raw THCA Smalls', uom: 'g', wt: 0.0714 },
      { name: 'THCA ISO', uom: 'g', wt: 0.1326 },
    ],
    flavors: [],
  },
];

let editingFormulation = null;

const LIQUID_INGREDIENTS = {
  'D8': 1.04,
  'THCP': 1.04,
  'Terpenes': 0.86,
  'Terpene': 0.86,
  'Diluent': 0.95,
  'D9 Oil': 1.04,
};

function isLiquid(name) {
  return name in LIQUID_INGREDIENTS;
}

function gramsToMl(grams, name) {
  return grams / (LIQUID_INGREDIENTS[name] || 1);
}

function fmtVol(ml) {
  if (ml >= 1000) return (ml / 1000).toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' L';
  return ml.toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' mL';
}

function fmtG(v) {
  if (v >= 1000) return (v / 1000).toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' kg';
  return v.toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' g';
}

function fmtLbs(grams) {
  const lbs = grams / 453.592;
  return lbs.toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' lbs';
}

function fmtLiters(grams) {
  const liters = grams / 1000;
  return liters.toLocaleString('en-US', { maximumFractionDigits: 3 }) + ' L';
}

function getInputId(catKey, prodIdx, varIdx, type) {
  return `calc-${catKey}-${prodIdx}-${varIdx}-${type}`;
}

function getStockMap() {
  const state = window.__appState;
  const rows = state?.RAW_DATA;
  if (!rows || !rows.length) return null;
  const map = {};
  rows.forEach(r => { if (r.id) map[r.id] = r; });
  return map;
}

function getOnHand(stockMap, sku) {
  if (!stockMap || !stockMap[sku]) return 0;
  return stockMap[sku].onHand || 0;
}

function recalculate() {
  const totals = {};
  const flowerMix = {};
  const mixtureTotals = {};

  for (const [catKey, cat] of Object.entries(FORMULATIONS)) {
    cat.products.forEach((prod, pi) => {
      prod.variants.forEach((v, vi) => {
        const singleEl = document.getElementById(getInputId(catKey, pi, vi, 'single'));
        const packEl = document.getElementById(getInputId(catKey, pi, vi, 'pack'));
        const singleQty = parseInt(singleEl?.value) || 0;
        const packQty = parseInt(packEl?.value) || 0;

        const isPreroll = catKey === 'prerolls';
        const jointsEl = isPreroll ? document.getElementById(getInputId(catKey, pi, vi, 'joints')) : null;
        const jointsQty = parseInt(jointsEl?.value) || 0;
        let totalUnits;
        if (isPreroll) {
          totalUnits = singleQty * v.jointsPerSingle + packQty * v.jointsPerPack + jointsQty;
        } else {
          totalUnits = singleQty * (v.unitsPerSingle || 1) + packQty * (v.unitsPerPack || 10);
        }

        if (isPreroll && totalUnits > 0) {
          const mixType = v.variant.toUpperCase().includes('THCA') ? 'THCA' : 'THCP';
          const gramsPerJoint = v.gramsPerJoint || 1;
          const totalFlowerGrams = totalUnits * gramsPerJoint;
          if (!flowerMix[mixType]) flowerMix[mixType] = { grams: 0, joints: 0, sources: [] };
          flowerMix[mixType].grams += totalFlowerGrams;
          flowerMix[mixType].joints += totalUnits;
          flowerMix[mixType].sources.push({
            product: `${prod.name} ${v.variant}`,
            joints: totalUnits,
            grams: totalFlowerGrams,
          });
        }

        v.ingredients.forEach(ing => {
          const needed = totalUnits * ing.wt;
          if (needed <= 0) return;
          const fm = FLOWER_MIXTURES.find(f => f.label === ing.name);
          if (fm) {
            if (!mixtureTotals[ing.name]) mixtureTotals[ing.name] = { grams: 0, sources: [] };
            mixtureTotals[ing.name].grams += needed;
            mixtureTotals[ing.name].sources.push({ product: `${prod.name} ${v.variant}`, qty: needed });
            fm.ingredients.forEach(sub => {
              const subNeeded = needed * sub.wt;
              if (subNeeded > 0) {
                if (!totals[sub.name]) totals[sub.name] = { grams: 0, sources: [] };
                totals[sub.name].grams += subNeeded;
                totals[sub.name].sources.push({
                  product: `${prod.name} ${v.variant}`,
                  qty: subNeeded,
                });
              }
            });
          } else {
            if (!totals[ing.name]) totals[ing.name] = { grams: 0, sources: [] };
            totals[ing.name].grams += needed;
            totals[ing.name].sources.push({
              product: `${prod.name} ${v.variant}`,
              qty: needed,
            });
          }
        });
      });
    });
  }

  const gummyPieces = recalcGummies();
  const flowerMixResult = recalcFlowerMixture(totals);

  renderFlowerTotals(flowerMix);
  renderGummyTotals(gummyPieces);
  renderFlowerMixtureTotals(flowerMixResult);
  renderResults(totals);
  renderInventoryCheck(totals, mixtureTotals, flowerMixResult);
}

function recalcGummies() {
  const results = [];
  for (const gf of GUMMY_FLAVORS) {
    let totalPieces = 0;
    const breakdown = [];
    for (const sku of gf.skus) {
      const el = document.getElementById('gummy-' + sku.code);
      const qty = parseInt(el?.value) || 0;
      if (qty > 0) {
        const pcs = qty * sku.pcs;
        totalPieces += pcs;
        breakdown.push({ label: sku.label, qty, pcs });
      }
    }
    if (totalPieces > 0) {
      results.push({ ...gf, totalPieces, breakdown });
    }
  }
  return results;
}

function renderGummyTotals(results) {
  const el = document.getElementById('calc-gummy-totals');
  if (!el) return;
  if (!results.length) {
    el.innerHTML = '';
    return;
  }

  const grand = results.reduce((s, r) => s + r.totalPieces, 0);
  let html = `<div style="background:var(--bg3);border:1px solid var(--border);border-radius:var(--r2);overflow:hidden">
    <div style="padding:.6rem 1rem;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between">
      <div style="display:flex;align-items:center;gap:.5rem">
        <span style="font-size:13px;font-weight:600;color:var(--orange)">RAW Gummy Pieces Needed</span>
        <span style="font-size:10px;color:var(--text3);background:var(--bg4);padding:1px 6px;border-radius:3px">${results.length} flavors</span>
      </div>
      <span style="font-size:12px;font-weight:600;font-family:var(--font-mono);color:var(--orange)">${grand.toLocaleString()} total pieces</span>
    </div>
    <table style="width:100%;border-collapse:collapse;font-size:12px">
      <thead><tr style="background:var(--bg4)">
        <th style="padding:.5rem 1rem;text-align:left;color:var(--text3);font-weight:500">Flavor</th>
        <th style="padding:.5rem .75rem;text-align:left;color:var(--text3);font-weight:500">RAW SKU</th>
        <th style="padding:.5rem .75rem;text-align:right;color:var(--text3);font-weight:500">Total Pieces</th>
        <th style="padding:.5rem 1rem;text-align:left;color:var(--text3);font-weight:500">Breakdown</th>
      </tr></thead><tbody>`;

  for (const r of results) {
    const tags = r.breakdown.map(b =>
      `<span style="display:inline-block;padding:1px 5px;background:var(--bg2);border:1px solid var(--border);border-radius:3px;margin:1px;font-size:10px;white-space:nowrap">${b.label}: ${b.qty} × ${b.pcs / b.qty}pcs = ${b.pcs.toLocaleString()}</span>`
    ).join(' ');
    const line = r.line ? `<span style="font-size:9px;color:var(--text3);background:var(--bg2);padding:0 4px;border-radius:2px;margin-left:4px">${r.line}</span>` : '';
    html += `<tr style="border-bottom:1px solid var(--border)">
      <td style="padding:.5rem 1rem;font-weight:500"><span style="color:${r.color}">${r.flavor}</span>${line}</td>
      <td style="padding:.5rem .75rem;font-size:10px;color:var(--text3);font-family:var(--font-mono)">${r.rawSku}</td>
      <td style="padding:.5rem .75rem;text-align:right;font-family:var(--font-mono);font-weight:600;color:var(--orange)">${r.totalPieces.toLocaleString()}</td>
      <td style="padding:.5rem 1rem">${tags}</td>
    </tr>`;
  }

  html += '</tbody></table></div>';
  el.innerHTML = html;
}

function recalcFlowerMixture(totals) {
  const results = [];
  for (const fm of FLOWER_MIXTURES) {
    const k = fm.key;
    const totalEl = document.getElementById(`flower-mix-${k}-total`);
    const lbsEl = document.getElementById(`flower-mix-${k}-lbs`);
    const totalGrams = parseFloat(totalEl?.value) || 0;

    let flavorTotal = 0;
    for (const fl of fm.flavors) {
      const flId = `flower-${k}-` + fl.name.replace(/\s+/g, '-').toLowerCase();
      const el = document.getElementById(flId);
      const grams = parseFloat(el?.value) || 0;
      const lbsDisplay = document.getElementById(flId + '-lbs');
      if (lbsDisplay) lbsDisplay.textContent = grams > 0 ? (grams / 453.592).toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' lbs' : '0 lbs';
      flavorTotal += grams;
    }

    const grandTotal = totalGrams + flavorTotal;
    if (lbsEl) lbsEl.textContent = grandTotal > 0 ? Math.round(grandTotal / 453.592).toLocaleString() : '0';

    if (grandTotal > 0) {
      for (const ing of fm.ingredients) {
        const needed = grandTotal * ing.wt;
        if (needed > 0) {
          if (!totals[ing.name]) totals[ing.name] = { grams: 0, sources: [] };
          totals[ing.name].grams += needed;
          totals[ing.name].sources.push({ product: fm.label, qty: needed });
        }
      }
    }

    results.push({ fm, grandTotal });
  }
  return results;
}

function renderFlowerMixtureTotals(results) {
  const anchor = document.getElementById('calc-flower-totals');
  if (!anchor) return;

  let existing = document.getElementById('flower-mix-results');
  if (!existing) {
    existing = document.createElement('div');
    existing.id = 'flower-mix-results';
    anchor.parentElement.insertBefore(existing, anchor);
  }

  const active = results.filter(r => r.grandTotal > 0);
  if (!active.length) { existing.innerHTML = ''; return; }

  let html = '';
  for (const { fm, grandTotal } of active) {
    html += `<div style="background:var(--bg3);border:1px solid var(--border);border-radius:var(--r2);overflow:hidden;margin-bottom:.75rem">
      <div style="padding:.6rem 1rem;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between">
        <div style="display:flex;align-items:center;gap:.5rem">
          <span style="font-size:13px;font-weight:600;color:${fm.color}">${fm.label} — Ingredients Required</span>
        </div>
        <span style="font-size:12px;font-weight:600;font-family:var(--font-mono);color:${fm.color}">${fmtG(grandTotal)} · ${Math.round(grandTotal / 453.592).toLocaleString()} lbs</span>
      </div>
      <table style="width:100%;border-collapse:collapse;font-size:12px">
        <thead><tr style="background:var(--bg4)">
          <th style="padding:.5rem 1rem;text-align:left;color:var(--text3);font-weight:500">Ingredient</th>
          <th style="padding:.5rem .75rem;text-align:right;color:var(--text3);font-weight:500">Qty per Gram</th>
          <th style="padding:.5rem .75rem;text-align:right;color:var(--text3);font-weight:500">Total Amount</th>
          <th style="padding:.5rem 1rem;text-align:right;color:var(--text3);font-weight:500">Lbs / Liters</th>
        </tr></thead><tbody>`;

    for (const ing of fm.ingredients) {
      const total = grandTotal * ing.wt;
      const converted = ing.liquid ? fmtLiters(total) : fmtLbs(total);
      html += `<tr style="border-bottom:1px solid var(--border)">
        <td style="padding:.5rem 1rem;font-weight:500;color:var(--text)">${ing.name}${ing.liquid ? ' <span style="font-size:9px;color:var(--text4)">(liquid)</span>' : ''}</td>
        <td style="padding:.5rem .75rem;text-align:right;font-family:var(--font-mono);color:var(--text3)">${ing.wt}</td>
        <td style="padding:.5rem .75rem;text-align:right;font-family:var(--font-mono);color:var(--green)">${fmtG(total)}</td>
        <td style="padding:.5rem 1rem;text-align:right;font-family:var(--font-mono);color:${fm.color}">${converted}</td>
      </tr>`;
    }

    html += '</tbody></table></div>';
  }
  existing.innerHTML = html;
}

function renderFlowerTotals(flowerMix) {
  const el = document.getElementById('calc-flower-totals');
  if (!el) return;
  const types = Object.entries(flowerMix).sort((a, b) => b[1].grams - a[1].grams);

  if (!types.length) {
    el.innerHTML = '';
    return;
  }

  const colors = { THCA: 'var(--green)', THCP: 'var(--blue)' };
  let html = `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:.75rem">`;

  for (const [type, data] of types) {
    const color = colors[type] || 'var(--text)';
    const breakdown = data.sources.map(s =>
      `<div style="display:flex;justify-content:space-between;padding:3px 0;border-bottom:0.5px solid var(--border)">
        <span style="color:var(--text2)">${s.product}</span>
        <span style="font-family:var(--font-mono);color:var(--text3)">${s.joints.toLocaleString()} joints · ${fmtG(s.grams)}</span>
      </div>`
    ).join('');

    html += `<div style="background:var(--bg3);border:1px solid var(--border);border-radius:var(--r2);overflow:hidden">
      <div style="padding:.5rem .75rem;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between">
        <div style="display:flex;align-items:center;gap:.4rem">
          <span style="width:8px;height:8px;border-radius:50%;background:${color}"></span>
          <span style="font-size:12px;font-weight:600;color:${color}">${type} Flower Mixture</span>
        </div>
        <span style="font-size:10px;color:var(--text3)">${data.joints.toLocaleString()} total joints</span>
      </div>
      <div style="padding:.6rem .75rem">
        <div style="display:flex;gap:1.5rem;margin-bottom:.5rem">
          <div>
            <div style="font-size:10px;color:var(--text3);text-transform:uppercase">Total Mix</div>
            <div style="font-size:16px;font-weight:600;font-family:var(--font-mono);color:${color}">${fmtG(data.grams)}</div>
          </div>
          <div>
            <div style="font-size:10px;color:var(--text3);text-transform:uppercase">Lbs</div>
            <div style="font-size:16px;font-weight:600;font-family:var(--font-mono);color:var(--text)">${fmtLbs(data.grams)}</div>
          </div>
        </div>
        <div style="font-size:11px">${breakdown}</div>
      </div>
    </div>`;
  }

  html += '</div>';
  el.innerHTML = html;
}

function renderResults(totals) {
  const el = document.getElementById('calc-results');
  const sorted = Object.entries(totals).sort((a, b) => b[1].grams - a[1].grams);

  if (!sorted.length) {
    el.innerHTML = `<div style="text-align:center;padding:2rem;color:var(--text3);font-size:12px">Enter quantities above to see ingredient requirements</div>`;
    return;
  }

  let html = `<div style="background:var(--bg3);border:1px solid var(--border);border-radius:var(--r2);overflow:hidden">
    <div style="padding:.6rem 1rem;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:.5rem">
      <span style="font-size:13px;font-weight:600;color:var(--text)">Total Ingredients Needed</span>
      <span style="font-size:10px;color:var(--text3);background:var(--bg4);padding:1px 6px;border-radius:3px">${sorted.length} materials</span>
    </div>
    <table style="width:100%;border-collapse:collapse;font-size:12px">
      <thead><tr style="background:var(--bg4);position:sticky;top:0;z-index:2">
        <th style="padding:.5rem 1rem;text-align:left;color:var(--text3);font-weight:500">Ingredient</th>
        <th style="padding:.5rem .75rem;text-align:right;color:var(--text3);font-weight:500">Amount</th>
        <th style="padding:.5rem .75rem;text-align:right;color:var(--text3);font-weight:500">Weight</th>
        <th style="padding:.5rem 1rem;text-align:left;color:var(--text3);font-weight:500">Breakdown</th>
      </tr></thead><tbody>`;

  sorted.forEach(([name, data]) => {
    const liquid = isLiquid(name);
    const breakdown = data.sources.map(s => {
      const display = liquid ? fmtVol(gramsToMl(s.qty, name)) : fmtG(s.qty);
      return `<span style="display:inline-block;padding:1px 5px;background:var(--bg2);border:1px solid var(--border);border-radius:3px;margin:1px;font-size:10px;white-space:nowrap">${s.product}: ${display}</span>`;
    }).join(' ');

    const amountCol = liquid
      ? fmtVol(gramsToMl(data.grams, name))
      : fmtG(data.grams);
    const typeTag = liquid
      ? `<span style="font-size:9px;color:var(--blue);background:var(--bg2);padding:0 4px;border-radius:2px;margin-left:4px">LIQUID</span>`
      : '';
    const weightCol = liquid
      ? (gramsToMl(data.grams, name) / 1000).toLocaleString('en-US', { maximumFractionDigits: 3 }) + ' L'
      : fmtLbs(data.grams);

    html += `<tr style="border-bottom:1px solid var(--border)">
      <td style="padding:.5rem 1rem;font-weight:500;color:var(--text)">${name}${typeTag}</td>
      <td style="padding:.5rem .75rem;text-align:right;font-family:var(--font-mono);color:var(--green)">${amountCol}</td>
      <td style="padding:.5rem .75rem;text-align:right;font-family:var(--font-mono);color:var(--blue)">${weightCol}</td>
      <td style="padding:.5rem 1rem">${breakdown}</td>
    </tr>`;
  });

  html += '</tbody></table></div>';
  el.innerHTML = html;
}

const INGREDIENT_SKU_MAP = {
  'Hemp Smalls':      { skus: ['Flower - CBD Flower'] },
  'Raw THCA Smalls':  { skus: ['Flower - Raw THCA Smalls'] },
  'THCA ISO':         { skus: ['ISO - THCA'] },
  'D8':               { skus: ['Oil - KCA D8'] },
  'THCP':             { skus: ['Oil - D9THCP'] },
  'Diluent':          { skus: ['TRP-PEG'] },
  'Terpene':          { skus: ['TRP-PEG'] },
  'Terpenes':         { skus: ['TRP-PEG'] },
};

function renderInventoryCheck(totals, mixtureTotals, flowerMixResult) {
  const el = document.getElementById('calc-inventory-check');
  if (!el) return;

  const stockMap = getStockMap();
  const hasData = Object.keys(totals).length > 0;

  if (!hasData) { el.innerHTML = ''; return; }
  if (!stockMap) {
    el.innerHTML = `<div style="text-align:center;padding:1rem;color:var(--text3);font-size:12px">Sync with Finale to see inventory comparison</div>`;
    return;
  }

  const rows = [];

  const thcaMixNeeded = mixtureTotals['THCA Flower Mixture']?.grams || 0;
  if (thcaMixNeeded > 0) {
    const mixOnHand = getOnHand(stockMap, 'Mixture - Flower Mixture');
    const mixUsed = Math.min(mixOnHand, thcaMixNeeded);
    const mixRemaining = mixOnHand - mixUsed;
    const mixShortfall = thcaMixNeeded - mixUsed;

    rows.push({
      name: 'THCA Flower Mixture (pre-made)',
      sku: 'Mixture - Flower Mixture',
      needed: thcaMixNeeded,
      onHand: mixOnHand,
      used: mixUsed,
      remaining: mixRemaining,
      shortfall: mixShortfall > 0 ? mixShortfall : 0,
      color: 'var(--green)',
      note: mixShortfall > 0 ? `using all ${fmtG(mixOnHand)}, need ${fmtG(mixShortfall)} more from raw` : '',
    });

    if (mixShortfall > 0) {
      const thcaFm = FLOWER_MIXTURES.find(f => f.key === 'thca');
      const rawIngAdjust = {};
      thcaFm.ingredients.forEach(sub => {
        rawIngAdjust[sub.name] = mixUsed * sub.wt;
      });

      const skuDrawn = {};
      thcaFm.ingredients.forEach(sub => {
        const totalNeeded = totals[sub.name]?.grams || 0;
        const adjustedNeeded = totalNeeded - (rawIngAdjust[sub.name] || 0);
        const mapping = INGREDIENT_SKU_MAP[sub.name];
        const skuKey = mapping ? mapping.skus.join('+') : sub.name;
        if (!skuDrawn[skuKey]) skuDrawn[skuKey] = { names: [], needed: 0, skus: mapping?.skus || [], skuLabel: skuKey };
        skuDrawn[skuKey].names.push(sub.name);
        skuDrawn[skuKey].needed += adjustedNeeded;
      });

      Object.values(skuDrawn).forEach(group => {
        let onHand = 0;
        group.skus.forEach(s => { onHand += getOnHand(stockMap, s); });
        const diff = onHand - group.needed;
        rows.push({
          name: group.names.join(' + '),
          sku: group.skuLabel,
          needed: group.needed,
          onHand,
          used: Math.min(onHand, group.needed),
          remaining: Math.max(0, diff),
          shortfall: Math.max(0, -diff),
          color: 'var(--green)',
          indent: true,
          subtitle: `(after using ${fmtG(mixUsed)} pre-made mixture)`,
        });
      });
    }
  }

  const thcpMixNeeded = mixtureTotals['THCP Flower Mixture']?.grams || 0;
  if (thcpMixNeeded > 0) {
    let fmxTotal = 0;
    const fmxBreakdown = [];
    Object.keys(stockMap).filter(k => k.startsWith('FMX-')).forEach(k => {
      const qoh = getOnHand(stockMap, k);
      if (qoh > 0) {
        fmxTotal += qoh;
        fmxBreakdown.push({ sku: k, qoh });
      }
    });

    const diff = fmxTotal - thcpMixNeeded;
    rows.push({
      name: 'THCP Flower Mixture (all FMX)',
      sku: 'FMX-* combined',
      needed: thcpMixNeeded,
      onHand: fmxTotal,
      used: Math.min(fmxTotal, thcpMixNeeded),
      remaining: Math.max(0, diff),
      shortfall: Math.max(0, -diff),
      color: 'var(--blue)',
      note: diff < 0 ? `Need ${fmtG(-diff)} more flower mixture` : '',
    });
  }

  const skipIngredients = new Set();
  if (thcaMixNeeded > 0) {
    const thcaFm = FLOWER_MIXTURES.find(f => f.key === 'thca');
    thcaFm.ingredients.forEach(sub => skipIngredients.add(sub.name));
  }

  Object.entries(totals).sort((a, b) => b[1].grams - a[1].grams).forEach(([name, data]) => {
    if (skipIngredients.has(name)) return;
    const mapping = INGREDIENT_SKU_MAP[name];
    if (!mapping) return;
    let onHand = 0;
    let skuLabel = name;
    mapping.skus.forEach(s => { onHand += getOnHand(stockMap, s); });
    skuLabel = mapping.skus.join(' + ');
    const diff = onHand - data.grams;
    rows.push({
      name,
      sku: skuLabel,
      needed: data.grams,
      onHand,
      used: Math.min(onHand, data.grams),
      remaining: Math.max(0, diff),
      shortfall: Math.max(0, -diff),
    });
  });

  if (!rows.length) { el.innerHTML = ''; return; }

  let html = `<div style="background:var(--bg3);border:1px solid var(--border);border-radius:var(--r2);overflow:hidden;margin-top:.75rem">
    <div style="padding:.6rem 1rem;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:.5rem">
      <span style="font-size:13px;font-weight:600;color:var(--text)">Inventory Check</span>
      <span style="font-size:10px;color:var(--text3);background:var(--bg4);padding:1px 6px;border-radius:3px">vs. Finale on-hand</span>
    </div>
    <table style="width:100%;border-collapse:collapse;font-size:12px">
      <thead><tr style="background:var(--bg4)">
        <th style="padding:.5rem 1rem;text-align:left;color:var(--text3);font-weight:500">Ingredient</th>
        <th style="padding:.5rem .5rem;text-align:left;color:var(--text3);font-weight:500;font-size:10px">Finale SKU</th>
        <th style="padding:.5rem .5rem;text-align:right;color:var(--text3);font-weight:500">Needed</th>
        <th style="padding:.5rem .5rem;text-align:right;color:var(--text3);font-weight:500">On Hand</th>
        <th style="padding:.5rem .5rem;text-align:right;color:var(--text3);font-weight:500">Status</th>
        <th style="padding:.5rem 1rem;text-align:right;color:var(--text3);font-weight:500">Remaining / Short</th>
      </tr></thead><tbody>`;

  for (const r of rows) {
    const ok = r.shortfall <= 0;
    const statusColor = ok ? 'var(--green)' : 'var(--red)';
    const statusText = ok ? '✓ Enough' : '✗ Short';
    const diffVal = ok ? r.remaining : r.shortfall;
    const diffText = ok
      ? `<span style="color:var(--green)">${fmtG(diffVal)} left<div style="font-size:9px">${fmtLbs(diffVal)} left</div></span>`
      : `<span style="color:var(--red)">−${fmtG(diffVal)} short<div style="font-size:9px">−${fmtLbs(diffVal)} short</div></span>`;
    const indent = r.indent ? 'padding-left:2rem;' : '';
    const nameColor = r.color || 'var(--text)';
    const subtitle = r.subtitle ? `<div style="font-size:9px;color:var(--text4)">${r.subtitle}</div>` : '';
    const noteTag = r.note ? `<span style="font-size:9px;color:var(--text4);margin-left:4px">${r.note}</span>` : '';

    html += `<tr style="border-bottom:1px solid var(--border)">
      <td style="padding:.4rem 1rem;font-weight:500;color:${nameColor};${indent}">${r.name}${noteTag}${subtitle}</td>
      <td style="padding:.4rem .5rem;font-size:10px;color:var(--text3);font-family:var(--font-mono)">${r.sku}</td>
      <td style="padding:.4rem .5rem;text-align:right;font-family:var(--font-mono);color:var(--text)">${fmtG(r.needed)}<div style="font-size:9px;color:var(--text3)">${fmtLbs(r.needed)}</div></td>
      <td style="padding:.4rem .5rem;text-align:right;font-family:var(--font-mono);color:var(--text2)">${fmtG(r.onHand)}<div style="font-size:9px;color:var(--text3)">${fmtLbs(r.onHand)}</div></td>
      <td style="padding:.4rem .5rem;text-align:right;font-size:11px;font-weight:600;color:${statusColor}">${statusText}</td>
      <td style="padding:.4rem 1rem;text-align:right;font-family:var(--font-mono)">${diffText}</td>
    </tr>`;
  }

  html += '</tbody></table></div>';
  el.innerHTML = html;
}

function renderFormulationEditor(catKey, prodIdx, varIdx) {
  const v = FORMULATIONS[catKey].products[prodIdx].variants[varIdx];
  const prod = FORMULATIONS[catKey].products[prodIdx];
  const editorId = `formula-editor-${catKey}-${prodIdx}-${varIdx}`;
  const existing = document.getElementById(editorId);

  if (existing) {
    existing.remove();
    editingFormulation = null;
    return;
  }

  document.querySelectorAll('.formula-editor').forEach(e => e.remove());

  const card = document.getElementById(`card-${catKey}-${prodIdx}-${varIdx}`);
  if (!card) return;

  const editor = document.createElement('div');
  editor.id = editorId;
  editor.className = 'formula-editor';
  editor.style.cssText = 'background:var(--bg1);border:1px solid var(--border2);border-radius:var(--r);padding:.75rem;margin-top:.5rem';

  const isPreroll = catKey === 'prerolls';
  const unitLabel = isPreroll ? 'Joint' : 'Unit';
  const gramsPerUnit = isPreroll ? (v.gramsPerJoint || 1) : (v.gramsPerUnit || 1);
  const totalWtPerUnit = v.ingredients.reduce((s, i) => s + i.wt, 0);

  const rows = [];
  let expandedRows = [];

  v.ingredients.forEach(ing => {
    const pct = totalWtPerUnit > 0 ? (ing.wt / totalWtPerUnit * 100) : 0;
    const fm = FLOWER_MIXTURES.find(f => f.label === ing.name);
    rows.push({ name: ing.name, wt: ing.wt, uom: ing.uom, pct, isMixture: !!fm });

    if (fm) {
      fm.ingredients.forEach(sub => {
        const subWt = ing.wt * sub.wt;
        const subPct = totalWtPerUnit > 0 ? (subWt / totalWtPerUnit * 100) : 0;
        expandedRows.push({ name: sub.name, wt: subWt, uom: sub.uom || 'g', pct: subPct, parent: ing.name, liquid: sub.liquid });
      });
    }
  });

  const catColor = FORMULATIONS[catKey].color;

  let html = `<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:.6rem">
    <div style="font-size:12px;font-weight:600;color:var(--text)">
      <span style="color:${catColor}">${prod.name} ${v.variant}</span>
      <span style="font-size:10px;color:var(--text3);font-weight:400;margin-left:6px">${gramsPerUnit}g per ${unitLabel.toLowerCase()}</span>
    </div>
    <button onclick="window.__calcToggleFormulaEdit('${catKey}',${prodIdx},${varIdx})"
      style="padding:2px 8px;background:var(--bg3);border:1px solid var(--border2);border-radius:3px;color:var(--text3);font-size:10px;cursor:pointer">✎ Edit</button>
  </div>`;

  html += `<table style="width:100%;border-collapse:collapse;font-size:11px">
    <thead><tr style="background:var(--bg3)">
      <th style="padding:4px 8px;text-align:left;color:var(--text3);font-weight:500">Ingredient</th>
      <th style="padding:4px 8px;text-align:right;color:var(--text3);font-weight:500">Per ${unitLabel}</th>
      <th style="padding:4px 8px;text-align:right;color:var(--text3);font-weight:500">%</th>
      <th style="padding:4px 8px;text-align:left;color:var(--text3);font-weight:500;width:120px"></th>
    </tr></thead><tbody>`;

  rows.forEach(r => {
    const barW = Math.max(2, r.pct);
    const barColor = r.isMixture ? catColor : 'var(--accent)';
    const mixtureTag = r.isMixture ? ` <span style="font-size:8px;color:var(--text4);background:var(--bg3);padding:0 3px;border-radius:2px">MIXTURE ▾</span>` : '';
    html += `<tr style="border-bottom:1px solid var(--border)">
      <td style="padding:5px 8px;font-weight:500;color:var(--text)">${r.name}${mixtureTag}</td>
      <td style="padding:5px 8px;text-align:right;font-family:var(--font-mono);color:var(--green)">${r.wt}${r.uom}</td>
      <td style="padding:5px 8px;text-align:right;font-family:var(--font-mono);color:var(--text3)">${r.pct.toFixed(1)}%</td>
      <td style="padding:5px 8px"><div style="background:var(--bg3);border-radius:2px;height:6px;overflow:hidden"><div style="width:${barW}%;height:100%;background:${barColor};border-radius:2px"></div></div></td>
    </tr>`;

    if (r.isMixture) {
      const subs = expandedRows.filter(s => s.parent === r.name);
      subs.forEach(s => {
        const subBarW = Math.max(1, s.pct);
        const typeTag = s.liquid ? ' <span style="font-size:8px;color:var(--blue)">liq</span>' : '';
        html += `<tr style="border-bottom:0.5px solid var(--border);background:var(--bg2)">
          <td style="padding:3px 8px 3px 24px;color:var(--text2);font-size:10px">↳ ${s.name}${typeTag}</td>
          <td style="padding:3px 8px;text-align:right;font-family:var(--font-mono);color:var(--text3);font-size:10px">${s.wt.toFixed(4)}${s.uom}</td>
          <td style="padding:3px 8px;text-align:right;font-family:var(--font-mono);color:var(--text4);font-size:10px">${s.pct.toFixed(1)}%</td>
          <td style="padding:3px 8px"><div style="background:var(--bg3);border-radius:2px;height:4px;overflow:hidden"><div style="width:${subBarW}%;height:100%;background:var(--text4);border-radius:2px"></div></div></td>
        </tr>`;
      });
    }
  });

  html += `<tr style="background:var(--bg3)">
    <td style="padding:5px 8px;font-weight:600;color:var(--text);font-size:10px">TOTAL</td>
    <td style="padding:5px 8px;text-align:right;font-family:var(--font-mono);color:${catColor};font-weight:600">${totalWtPerUnit.toFixed(3)}g</td>
    <td style="padding:5px 8px;text-align:right;font-family:var(--font-mono);color:var(--text3);font-weight:600">100%</td>
    <td></td>
  </tr>`;
  html += '</tbody></table>';

  if (isPreroll) {
    const singleJoints = v.jointsPerSingle || 1;
    const packJoints = v.jointsPerPack || 10;
    html += `<div style="margin-top:.5rem;padding:.4rem .5rem;background:var(--bg3);border-radius:4px;font-size:10px;color:var(--text3);display:flex;gap:1.5rem">
      <span>Single = ${singleJoints} joints × ${gramsPerUnit}g = <b style="color:var(--text)">${(singleJoints * gramsPerUnit).toFixed(1)}g</b></span>
      <span>${v.packName || 'Pack'} = ${packJoints} joints × ${gramsPerUnit}g = <b style="color:var(--text)">${(packJoints * gramsPerUnit).toFixed(1)}g</b></span>
    </div>`;
  }

  editor.innerHTML = html;
  card.appendChild(editor);
  editingFormulation = editorId;
}

function renderFormulaEditMode(catKey, prodIdx, varIdx) {
  const v = FORMULATIONS[catKey].products[prodIdx].variants[varIdx];
  const prod = FORMULATIONS[catKey].products[prodIdx];
  const editorId = `formula-editor-${catKey}-${prodIdx}-${varIdx}`;

  document.querySelectorAll('.formula-editor').forEach(e => e.remove());

  const card = document.getElementById(`card-${catKey}-${prodIdx}-${varIdx}`);
  if (!card) return;

  const editor = document.createElement('div');
  editor.id = editorId;
  editor.className = 'formula-editor';
  editor.style.cssText = 'background:var(--bg1);border:1px solid var(--border2);border-radius:var(--r);padding:.75rem;margin-top:.5rem';

  let html = `<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:.5rem">
    <div style="font-size:11px;font-weight:600;color:var(--text)">Edit Formulation: ${prod.name} ${v.variant}</div>
    <button onclick="window.__calcEditFormula('${catKey}',${prodIdx},${varIdx});window.__calcEditFormula('${catKey}',${prodIdx},${varIdx})"
      style="padding:2px 8px;background:var(--bg3);border:1px solid var(--border2);border-radius:3px;color:var(--text3);font-size:10px;cursor:pointer">← Back</button>
  </div>
    <div style="display:grid;grid-template-columns:1fr 50px 80px;gap:4px;font-size:11px">
      <div style="color:var(--text3);font-weight:500">Ingredient</div>
      <div style="color:var(--text3);font-weight:500">UOM</div>
      <div style="color:var(--text3);font-weight:500">Wt/Unit</div>`;

  v.ingredients.forEach((ing, ii) => {
    html += `
      <div style="color:var(--text2);padding:2px 0">${ing.name}</div>
      <div style="color:var(--text3);padding:2px 0">${ing.uom}</div>
      <input type="number" step="0.001" value="${ing.wt}" data-ing="${ii}"
        style="padding:2px 4px;background:var(--bg3);border:1px solid var(--border2);border-radius:3px;color:var(--text);font-size:11px;font-family:var(--font-mono);width:100%;text-align:right"
        onchange="window.__calcUpdateFormula('${catKey}',${prodIdx},${varIdx},${ii},this.value)" />`;
  });

  html += `</div>
    <div style="margin-top:.5rem;display:flex;gap:.5rem;align-items:center">
      <button onclick="window.__calcAddIngredient('${catKey}',${prodIdx},${varIdx})"
        style="padding:3px 8px;background:var(--bg3);border:1px solid var(--border2);border-radius:3px;color:var(--green);font-size:10px;cursor:pointer">+ Add Ingredient</button>
      <span style="font-size:10px;color:var(--text3)">Changes apply immediately</span>
    </div>`;

  editor.innerHTML = html;
  card.appendChild(editor);
  editingFormulation = editorId;
}

const _sectionCollapsed = {};

function sectionHeader(id, color, label, subtitle) {
  const collapsed = _sectionCollapsed[id];
  return `<div style="padding:.5rem 1rem;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;cursor:pointer;user-select:none" onclick="window.__calcToggleSection('${id}')">
    <div style="display:flex;align-items:center;gap:.5rem">
      <span style="font-size:10px;color:var(--text3);transition:transform .2s;display:inline-block;transform:rotate(${collapsed ? '0' : '90'}deg)">&#9654;</span>
      <span style="width:8px;height:8px;border-radius:50%;background:${color}"></span>
      <span style="font-size:12px;font-weight:600;color:${color}">${label}</span>
      ${subtitle ? `<span style="font-size:10px;color:var(--text3)">${subtitle}</span>` : ''}
    </div>
    <button onclick="event.stopPropagation();window.__calcResetSection('${id}')"
      style="padding:2px 8px;background:var(--bg4);border:1px solid var(--border2);border-radius:3px;color:var(--text3);font-size:10px;cursor:pointer">Reset</button>
  </div>`;
}

function renderProductInputs() {
  const container = document.getElementById('calc-product-inputs');
  let html = '';

  for (const [catKey, cat] of Object.entries(FORMULATIONS)) {
    const secId = 'sec-' + catKey;
    const collapsed = _sectionCollapsed[secId];
    html += `<div style="background:var(--bg3);border:1px solid var(--border);border-radius:var(--r2);overflow:hidden">
      ${sectionHeader(secId, cat.color, cat.label, '')}
      <div id="${secId}" style="display:${collapsed ? 'none' : 'grid'};gap:0">`;

    cat.products.forEach((prod, pi) => {
      prod.variants.forEach((v, vi) => {
        const singleId = getInputId(catKey, pi, vi, 'single');
        const packId = getInputId(catKey, pi, vi, 'pack');
        const isPreroll = catKey === 'prerolls';
        const packLabel = v.packName || 'Pack';
        const singleDesc = isPreroll
          ? `${v.jointsPerSingle}J × ${v.gramsPerJoint}g`
          : `${v.gramsPerUnit}g`;
        const packDesc = isPreroll
          ? `${v.jointsPerPack}J × ${v.gramsPerJoint}g`
          : `${v.unitsPerPack} × ${v.gramsPerUnit}g`;

        html += `<div id="card-${catKey}-${pi}-${vi}" style="padding:.6rem 1rem;border-bottom:0.5px solid var(--border);display:flex;align-items:center;gap:1rem;flex-wrap:wrap">
          <div style="min-width:180px;flex:1">
            <div style="font-size:12px;font-weight:500;color:var(--text)">${prod.name} <span style="color:${cat.color};font-size:10px;background:var(--bg2);padding:1px 5px;border-radius:3px">${v.variant}</span></div>
            <div style="font-size:10px;color:var(--text3);margin-top:2px">${v.ingredients.map(i => i.name).join(' · ')}</div>
          </div>
          <div style="display:flex;gap:.75rem;align-items:center">
            <div style="display:flex;flex-direction:column;align-items:center;gap:2px">
              <span style="font-size:9px;color:var(--text3);text-transform:uppercase">Singles <span style="color:var(--text4)">(${singleDesc})</span></span>
              <input type="number" id="${singleId}" value="0" min="0" step="1"
                oninput="window.__calcRecalc()"
                style="width:80px;padding:4px 6px;background:var(--bg2);border:1px solid var(--border2);border-radius:var(--r);color:var(--text);font-size:12px;font-family:var(--font-mono);text-align:center" />
            </div>
            <div style="display:flex;flex-direction:column;align-items:center;gap:2px">
              <span style="font-size:9px;color:var(--text3);text-transform:uppercase">${packLabel} <span style="color:var(--text4)">(${packDesc})</span></span>
              <input type="number" id="${packId}" value="0" min="0" step="1"
                oninput="window.__calcRecalc()"
                style="width:80px;padding:4px 6px;background:var(--bg2);border:1px solid var(--border2);border-radius:var(--r);color:var(--text);font-size:12px;font-family:var(--font-mono);text-align:center" />
            </div>${isPreroll ? `
            <div style="display:flex;flex-direction:column;align-items:center;gap:2px">
              <span style="font-size:9px;color:var(--text3);text-transform:uppercase">Joints <span style="color:var(--text4)">(${v.gramsPerJoint}g ea)</span></span>
              <input type="number" id="${getInputId(catKey, pi, vi, 'joints')}" value="0" min="0" step="1"
                oninput="window.__calcRecalc()"
                style="width:80px;padding:4px 6px;background:var(--bg2);border:1px solid var(--border2);border-radius:var(--r);color:var(--text);font-size:12px;font-family:var(--font-mono);text-align:center" />
            </div>` : ''}
            <button onclick="window.__calcEditFormula('${catKey}',${pi},${vi})"
              style="padding:3px 8px;background:none;border:1px solid var(--border2);border-radius:3px;color:var(--text3);font-size:10px;cursor:pointer;white-space:nowrap" title="Edit formulation">⚙ Formula</button>
          </div>
        </div>`;
      });
    });

    html += '</div></div>';
  }

  // Gummy Pieces section
  const gummyId = 'sec-gummypieces';
  const gummyCollapsed = _sectionCollapsed[gummyId];
  html += `<div style="background:var(--bg3);border:1px solid var(--border);border-radius:var(--r2);overflow:hidden">
    ${sectionHeader(gummyId, 'var(--orange)', 'Gummy Pieces Calculator', 'Packaged → RAW pieces')}
    <div id="${gummyId}" style="display:${gummyCollapsed ? 'none' : 'grid'};gap:0">`;

  for (const gf of GUMMY_FLAVORS) {
    const line = gf.line ? ` <span style="font-size:9px;color:var(--text3);background:var(--bg2);padding:0 4px;border-radius:2px">${gf.line}</span>` : '';
    html += `<div style="padding:.6rem 1rem;border-bottom:0.5px solid var(--border)">
      <div style="font-size:12px;font-weight:500;color:${gf.color};margin-bottom:.4rem">${gf.flavor}${line}</div>
      <div style="display:flex;gap:.5rem;flex-wrap:wrap">`;
    for (const sku of gf.skus) {
      html += `<div style="display:flex;flex-direction:column;align-items:center;gap:2px">
        <span style="font-size:9px;color:var(--text3);text-transform:uppercase;white-space:nowrap">${sku.label} <span style="color:var(--text4)">(${sku.pcs}pcs)</span></span>
        <input type="number" id="gummy-${sku.code}" value="0" min="0" step="1"
          oninput="window.__calcRecalc()"
          style="width:70px;padding:4px 6px;background:var(--bg2);border:1px solid var(--border2);border-radius:var(--r);color:var(--text);font-size:12px;font-family:var(--font-mono);text-align:center" />
      </div>`;
    }
    html += `</div></div>`;
  }

  html += '</div></div>';

  // Flower Mixture sections
  for (const fm of FLOWER_MIXTURES) {
    const k = fm.key;
    const fmId = 'sec-flower-' + k;
    const fmCollapsed = _sectionCollapsed[fmId];
    html += `<div style="background:var(--bg3);border:1px solid var(--border);border-radius:var(--r2);overflow:hidden">
      ${sectionHeader(fmId, fm.color, fm.label, '')}
      <div id="${fmId}" style="display:${fmCollapsed ? 'none' : 'block'}">
      <div style="padding:.75rem 1rem">
        <div style="display:flex;align-items:center;gap:1rem;margin-bottom:.75rem;flex-wrap:wrap">
          <div style="display:flex;flex-direction:column;gap:2px">
            <span style="font-size:9px;color:var(--text3);text-transform:uppercase">Total Flower Mixture (grams)</span>
            <input type="number" id="flower-mix-${k}-total" value="0" min="0" step="1000"
              oninput="window.__calcRecalc()"
              style="width:160px;padding:6px 8px;background:var(--bg2);border:1px solid var(--border2);border-radius:var(--r);color:var(--text);font-size:14px;font-family:var(--font-mono);text-align:center" />
          </div>
          <div style="display:flex;flex-direction:column;gap:2px">
            <span style="font-size:9px;color:var(--text3);text-transform:uppercase">Pounds</span>
            <div id="flower-mix-${k}-lbs" style="width:100px;padding:6px 8px;background:var(--bg4);border:1px solid var(--border);border-radius:var(--r);color:${fm.color};font-size:14px;font-family:var(--font-mono);text-align:center;font-weight:600">0</div>
          </div>
        </div>
        <div style="font-size:10px;color:var(--text3);margin-bottom:.5rem">Formula: ${fm.ingredients.map(i => i.name + ' ' + i.wt + 'g').join(' · ')}</div>
      </div>
`;

    if (fm.flavors.length) {
      html += `<div style="border-top:1px solid var(--border);padding:.5rem 1rem .25rem">
        <div style="font-size:11px;font-weight:600;color:var(--text2);margin-bottom:.5rem">By Flavor</div>
        <table style="width:100%;border-collapse:collapse;font-size:12px">`;

      let lastBrand = '';
      for (const fl of fm.flavors) {
        const flId = `flower-${k}-` + fl.name.replace(/\s+/g, '-').toLowerCase();
        const brandCell = fl.brand !== lastBrand
          ? `<td style="padding:.4rem 0;width:70px;font-size:9px;color:var(--text3);vertical-align:middle"><span style="background:var(--bg2);padding:1px 5px;border-radius:3px">${fl.brand}</span></td>`
          : `<td style="padding:.4rem 0;width:70px"></td>`;
        lastBrand = fl.brand;
        html += `<tr style="border-bottom:0.5px solid var(--border)">
          ${brandCell}
          <td style="padding:.4rem .5rem;font-size:12px;color:var(--text);font-weight:500">${fl.name}</td>
          <td style="padding:.4rem .5rem;width:130px;text-align:center">
            <input type="number" id="${flId}" value="0" min="0" step="1000"
              oninput="window.__calcRecalc()"
              style="width:120px;padding:4px 6px;background:var(--bg2);border:1px solid var(--border2);border-radius:var(--r);color:var(--text);font-size:11px;font-family:var(--font-mono);text-align:center" />
          </td>
          <td id="${flId}-lbs" style="padding:.4rem .5rem;width:80px;text-align:right;font-size:11px;font-family:var(--font-mono);color:${fm.color}">0 lbs</td>
        </tr>`;
      }

      html += `</table></div>`;
    }

    html += `</div></div>`;
  }

  container.innerHTML = html;
}

const _savedValues = {};

function saveInputValues() {
  document.querySelectorAll('#calc-product-inputs input[type="number"]').forEach(el => {
    if (el.id && el.value !== '0' && el.value !== '') _savedValues[el.id] = el.value;
  });
}

function restoreInputValues() {
  for (const [id, val] of Object.entries(_savedValues)) {
    const el = document.getElementById(id);
    if (el) el.value = val;
  }
}

export function renderCalculatorView() {
  saveInputValues();
  renderProductInputs();
  restoreInputValues();
  recalculate();

  window.__calcRecalc = recalculate;
  window.__calcToggleSection = (id) => {
    _sectionCollapsed[id] = !_sectionCollapsed[id];
    const el = document.getElementById(id);
    if (el) el.style.display = _sectionCollapsed[id] ? 'none' : (el.tagName === 'TABLE' ? 'table' : el.dataset.display || 'grid');
    const arrow = el?.closest('[style*="border-radius"]')?.querySelector('span[style*="rotate"]');
    if (arrow) arrow.style.transform = `rotate(${_sectionCollapsed[id] ? '0' : '90'}deg)`;
  };
  window.__calcResetSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.querySelectorAll('input[type="number"]').forEach(inp => { inp.value = '0'; delete _savedValues[inp.id]; });
    recalculate();
  };
  window.__calcResetAll = () => {
    document.querySelectorAll('#calc-product-inputs input[type="number"]').forEach(el => { el.value = '0'; });
    Object.keys(_savedValues).forEach(k => delete _savedValues[k]);
    document.getElementById('calc-gummy-totals').innerHTML = '';
    recalculate();
  };
  window.__calcEditFormula = renderFormulationEditor;
  window.__calcToggleFormulaEdit = renderFormulaEditMode;
  window.__calcUpdateFormula = (catKey, pi, vi, ii, val) => {
    FORMULATIONS[catKey].products[pi].variants[vi].ingredients[ii].wt = parseFloat(val) || 0;
    recalculate();
  };
  window.__calcAddIngredient = (catKey, pi, vi) => {
    const name = prompt('Ingredient name:');
    if (!name) return;
    const wt = parseFloat(prompt('Weight per unit (grams):')) || 0;
    FORMULATIONS[catKey].products[pi].variants[vi].ingredients.push({ name, uom: 'g', wt });
    renderFormulationEditor(catKey, pi, vi);
    renderFormulationEditor(catKey, pi, vi);
    renderProductInputs();
    recalculate();
  };
}
