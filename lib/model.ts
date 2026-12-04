// The token radar's model (radar-7): one sealed snapshot of the protocol universe in, one ranked
// board of pre-token protocols out — and this time the pricing model is not asserted, it is
// FITTED to the snapshot's own traded protocols and TESTED out of sample before it prices a
// single launch.
//
// Radar-3 priced every launch from one hand-set recipe: a category's median market-cap-to-TVL
// ratio among its token-bearing peers, shrunk toward the universe median, times three
// adjustments (seven-day momentum, tokenless maturity, chain footprint) whose weights were
// chosen by argument. Radar-4 keeps that recipe as one candidate among five and makes the
// candidates compete on the only evidence available: the 128 protocols in the snapshot whose
// token already trades and whose market cap is recorded. Each candidate is refit 128 times,
// each time leaving one priced peer out, and asked to predict the peer it never saw; the
// candidate with the lowest median absolute log error wins, and the winner — whichever it is —
// prices the board. The contest, every candidate's score and the winner's coefficients are
// published in the dashboard's methodology, so the claim "the model follows from the snapshot's
// own figures" is a table a reader can check, not a sentence.
//
//   candidates (each predicts a peer's market cap from TVL, category, 7d change, age, chains):
//     flat        one universe median ratio, no adjustments            (the house starter's idea)
//     category    radar-3: shrunk category medians x adjustments
//     cat-adj     category medians of adjustment-divided ratios x adjustments
//     curve       a log-log size curve on adjustment-divided ratios x adjustments
//     curve-cat   the size curve plus shrunk per-category offsets x adjustments
//
// The winner is then audited against its own mistakes: each priced peer is refit without
// itself, the winner predicts the peer it never saw, and the q80 of the absolute log10 errors
// — per TVL band, so the width follows where the model is actually wrong — sets the range
// every board row prints: point estimate ×/÷ 10^q80, wide where the model misses by 3–4x,
// narrow where it lands close. A point estimate with no range was radar-3's honesty layer;
// a range measured from the model's own held-out errors is radar-7's. The same calibration
// is re-run inside both out-of-sample tests, and the audit prints the share of held-out
// peers whose recorded cap falls inside the band it would have printed, against the 80%
// the band claims.
//
// Around the fitted price, each row is cross-examined by three independent comparable lenses —
// its category's peers, the traded protocols on its main chain, and the traded protocols at its
// own scale — and the dashboard names the actual comparable protocols behind each lens, with
// their market caps, TVLs and ratios, so a reader can audit the evidence row by row instead of
// trusting an aggregate. Where the lenses disagree, the row is flagged and its confidence score
// falls; the score is a published formula over the distinct comparable count and the lenses'
// spread, never a hidden judgement.
//
// The farm plans are netted, not just listed: each row prices its own plan (the gas of its
// chain, over its own hold window) and states the cost beside the capital, the cost as a share
// of the implied value, and a verdict — farm, thin or skip — from thresholds stated in the
// methodology. And the universe is accounted for in full: every one of the snapshot's protocols
// is ranked on the board or listed in the already-launched set. Nothing is set aside.
//
// Radar-5 closes the one gap radar-4 left: radar-4 ranked only the pre-token protocols that
// stand alone, and set 144 aside as products of tokens that already trade — a wrapper, a
// bridged or staked product, a numbered version, an exchange's own entry. The watchlist the
// house publishes is a floor, never a ceiling, so radar-5 ranks all 342 pre-token protocols.
// A product row is priced honestly rather than hopefully: the fitted curve values the business
// its TVL describes, and then a product discount — a published constant per product class —
// cuts that value to what a token issued by the product itself could claim, because the assets
// parked in a wrapper belong to the parent token's holders, not to a new one. The discount,
// its class and its reason are printed on the row and in its detail view, never applied
// silently: the reader sees the curve's value, the factor and the result, and can disagree
// with the factor while keeping the value.
//
// Radar-6 adds the three things the top of this board's field had and radar-5 did not.
//
// First, a TOKEN-ODDS term. Radar-5's implied value was the value if a token launches, full
// stop; radar-6 multiplies it by the record of the snapshot itself — of the protocols standing
// in the record, the share that carry a token — fitted per protocol from its own figures
// (size, age on record, chain count, seven-day growth) and scored out of sample before it is
// allowed to move a single price. The odds are a logistic fit over every protocol in the
// snapshot, the outcome being whether the record shows a token; each candidate term must
// improve the Brier score in BOTH a ten-fold test and a walk-forward test to be kept, and the
// term table — kept, tested-not-kept, must-not-help — is published with the scores. Implied
// value is then (value if a token launches) x token odds, and the dashboard says in so many
// words what the odds are: the peers' record, not a forecast of whether or when a launch
// comes — this bounty prices what a token would be worth if it launched, and the odds term is
// read off the same sealed record, never beyond it.
//
// Second, the value contest is tested TWICE. Leave-one-out stays, and beside it a
// walk-forward test: the priced peers are ordered by the day DefiLlama began tracking them,
// fitted on the earlier windows and scored on the later ones, so a candidate must price peers
// that arrived after the ones it learned from. The walk-forward test picks the winner
// (leave-one-out breaks near-ties), and the printed ranges are audited the same way: the
// share of held-out peers whose recorded cap actually falls inside the p10–p90 the model
// would have printed for them, measured in both tests against the 80% the band claims.
//
// Third, the farm netting grows the figure the leaders print: a NET/HOUR for every plan —
// the odds-weighted expected claim at the plan's own size (a published 10% drop share of the
// implied value, taken pro-rata against TVL), minus the plan's cost, divided by the plan's
// own hours — benchmarked on the method page against a $25 hourly floor and a T-bill's 4.5%.
// And the dashboard carries an integrity strip: the snapshot's coverage, staleness and
// missing-field rates, and the checks the board's own totals must pass, computed from the
// snapshot at build time and printed where the reader can see them.
//
// Radar-7 fixes the three seams radar-6's own pages confessed.
//
// First, the RANGES. Radar-6 printed p10–p90 bands from bootstrap parameter wobble (median
// log10 half-width 0.094) while its held-out error was 0.55 — 5.8x too narrow — and its
// method page audited the failure in print: held-out caps fell inside the band 10.94%
// (leave-one-out) and 13.89% (walk-forward) of the time against the 80% claimed. Radar-7
// builds every band from the leave-one-out residual distribution instead: the q80 of the
// absolute log10 error per TVL band, so a row's range is point ×/÷ 10^q80 — about ×/÷8–12
// where the model actually misses — and the audit keeps printing both tests against the
// same 80% claim. The bootstrap refits are gone; the rank range is the rank the row's low
// and high values would take among the board's own point estimates.
//
// Second, the ODDS. Radar-6 fitted its token odds on all 758 protocols, outcome \"has a token
// now\" — but a young protocol that has not launched yet is coded identically to one that
// never will, so the age term mostly measured time-to-launch and the growth term's negative
// weight was youth's shadow (young token-less protocols average +44.4% seven-day growth
// against −4.6% for token-bearing; among mature protocols the gap is nil). Radar-7 fits on
// resolved outcomes only — protocols listed at least 730 days (n=309, 67.3% token-bearing)
// — and tests a shrunk category term beside the old four (a category's token-bearing share
// spans 13% for Risk Curators to 79% for Lending). The growth term is re-tested under the
// mature fit: if its sign flips or it fails both tests, it drops and the term table says so.
//
// Third, the FARM verdicts. Radar-6 farmed 8 rows whose NET/HOUR was negative — the verdict
// compared the plan's cost to the whole implied value while the farmer's actual claim was
// cents on a fixed $250 position. Radar-7 sizes the plan's capital as 0.02% of the
// protocol's TVL, writes ten steps with per-step cost and time and a numeric exit rule
// (withdraw if TVL prints 17% under the snapshot's figure on two weekly checks), and takes
// the verdict from the net itself: farm only when the plan nets at least $25 an hour,
// thin when it covers its gas, skip otherwise — so no row wears FARM beside a negative
// NET/HOUR.

/** The snapshot's protocol entry: exactly the ten fields the sealed input carries. */
export interface SnapshotProtocol {
  slug: string;
  name: string;
  category: string | null;
  chains: string[];
  tvl_usd: number;
  change_7d: number | null;
  mcap_usd: number | null;
  listed_at: string | null;
  gecko_id: string | null;
  symbol: string | null;
}

/** The whole snapshot document. */
export interface Snapshot {
  as_of: string;
  source: string;
  floor_usd: number;
  protocols: SnapshotProtocol[];
  watchlist: string[];
}

/** The model's version label, stated on the dashboard. */
export const MODEL_VERSION = 'radar-7';

/** The model's constants, stated on the dashboard so the claim can be re-run by hand. */
export const MODEL = {
  peer_shrink_k: 4,
  momentum_weight: 0.6,
  momentum_floor_pct: -50,
  momentum_cap_pct: 150,
  momentum_min_mult: 0.55,
  maturity_base: 0.75,
  maturity_range: 0.45,
  maturity_days: 1460,
  unknown_age_days: 300,
  footprint_per_chain: 0.03,
  footprint_max_extra_chains: 7,
  winsor_quantile: 0.9,
  multiple_cap: 3,
  curve_offset_cap_log10: 0.5,
  scale_band: 3,
  lens_disagree_spread: 1.5,
  // The product discounts: the share of the fitted curve's value a token issued by a product
  // of an already-traded token could claim. The parked assets belong to the parent token's
  // holders; what is left for a new token is the product's own economics — thinnest for an
  // exchange's tracked reserves (customer assets, not a business seeking a launch), thin for
  // a wrapper or staking product (a fee and governance claim on other people's assets),
  // thicker for a bridge (a fee stream on flow through it) and thickest for a numbered
  // version of a traded protocol (a real business of its own, discounted because a second
  // token would split the parent's claim rather than add to it).
  haircut_wrapper: 0.2,
  haircut_bridge: 0.3,
  haircut_version: 0.35,
  haircut_exchange: 0.1,
  // Radar-6: the token odds are clipped to this band — the record never supports certainty
  // either way — and the farm netting's published economics: the share of a launch a drop
  // puts in farmers' hands, the hourly floor a plan's net is benchmarked against, and the
  // risk-free rate the tied-up capital is compared with on the method page.
  odds_clip_lo: 0.02,
  odds_clip_hi: 0.98,
  // Radar-7: the odds fit on resolved outcomes only — protocols listed at least this many
  // days — and a farm plan's capital is this share of the protocol's TVL (at least $50),
  // so the claim a plan farms toward scales with the room it farms in.
  odds_mature_days: 730,
  farm_capital_pct: 0.0002,
  farm_capital_min_usd: 50,
  farm_drop_share: 0.1,
  hourly_floor_usd: 25,
  t_bill_pct: 4.5,
} as const;

/** Categories whose members are a product of another asset, not a launch candidate of their own. */
const PRODUCT_CATEGORIES = new Set(['Liquid Staking', 'Liquid Restaking', 'Restaked BTC', 'Bridge', 'Canonical Bridge', 'CEX']);

/** Names that mark a pool or product of an existing protocol rather than the protocol itself. */
const VERSIONED = /\s(V\d+(\.\d+)?|v\d+(\.\d+)?|\d+\.\d+)$/;
const PRODUCT_WORD = /\b(wrapped|staked|staking)\b/i;
const EXCHANGE_PREFIX = /^(Binance|Coinbase|Bybit|Kraken|Bitget|OKX|Bitfinex|Gemini)\b/;

/** Whether DefiLlama's record carries a token for this protocol (a market cap, an id or a symbol). */
export function recordsToken(p: SnapshotProtocol): boolean {
  return p.mcap_usd !== null || p.gecko_id !== null || p.symbol !== null;
}

/** The four ways a pre-token record can be a product of a token that already trades. */
export type ProductClass = 'wrapper' | 'bridge' | 'version' | 'exchange';

/** One product classification: its class, the discount the class carries, and the reason in words. */
export interface ProductInfo {
  cls: ProductClass;
  haircut: number;
  reason: string;
}

/**
 * How this protocol is a product of a traded token, or null when it stands alone. The screen
 * is the snapshot's own markers — the same ones the house's watchlist rule reads: a product
 * category, a version marker at the end of the name, a whole word wrapped, staked or staking
 * in the name, or an exchange's name at its start. Radar-4 set the matches aside; radar-5
 * ranks them with the class's discount, so the screen now prices instead of excluding.
 */
export function productInfo(p: SnapshotProtocol): ProductInfo | null {
  if (p.category !== null && PRODUCT_CATEGORIES.has(p.category)) {
    const reason = `a ${p.category.toLowerCase()} product of a token that already trades`;
    if (p.category === 'Bridge' || p.category === 'Canonical Bridge') return { cls: 'bridge', haircut: MODEL.haircut_bridge, reason };
    if (p.category === 'CEX') return { cls: 'exchange', haircut: MODEL.haircut_exchange, reason };
    return { cls: 'wrapper', haircut: MODEL.haircut_wrapper, reason };
  }
  if (VERSIONED.test(p.name)) return { cls: 'version', haircut: MODEL.haircut_version, reason: 'a numbered version of a protocol that already trades' };
  if (PRODUCT_WORD.test(p.name)) return { cls: 'wrapper', haircut: MODEL.haircut_wrapper, reason: 'a wrapped or staked product of an asset that already trades' };
  if (EXCHANGE_PREFIX.test(p.name)) return { cls: 'exchange', haircut: MODEL.haircut_exchange, reason: 'an exchange product, not an independent launch' };
  return null;
}

/** Why a pre-token protocol is a product of a traded token rather than a launch, or null. */
export function exclusionReason(p: SnapshotProtocol): string | null {
  return productInfo(p)?.reason ?? null;
}

/** Whether this record is a wrapped, staked, bridged or exchange product of something that trades. */
export function isProduct(p: SnapshotProtocol): boolean {
  return productInfo(p) !== null;
}

const DAY_MS = 86_400_000;

/** Whole days from the day DefiLlama began tracking the protocol to the snapshot's day; null if unknown. */
export function ageDays(asOf: string, listedAt: string | null): number | null {
  if (listedAt === null) return null;
  const a = Date.parse(`${asOf}T00:00:00Z`);
  const b = Date.parse(`${listedAt}T00:00:00Z`);
  if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
  return Math.max(0, Math.floor((a - b) / DAY_MS));
}

/** The median of a non-empty list of numbers. */
function median(values: number[]): number {
  const sorted = [...values].sort((x, y) => x - y);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 1 ? sorted[mid]! : (sorted[mid - 1]! + sorted[mid]!) / 2;
}

/** The q-quantile of a non-empty list of numbers, linear interpolation between closest ranks. */
function quantile(values: number[], q: number): number {
  const sorted = [...values].sort((x, y) => x - y);
  if (sorted.length === 1) return sorted[0]!;
  const at = (sorted.length - 1) * q;
  const lo = Math.floor(at);
  const hi = Math.ceil(at);
  if (lo === hi) return sorted[lo]!;
  return sorted[lo]! + (sorted[hi]! - sorted[lo]!) * (at - lo);
}

const round4 = (n: number): number => Math.round(n * 1e4) / 1e4;
const round2 = (n: number): number => Math.round(n * 100) / 100;

/** The three adjustments one protocol's own record earns, with every figure exposed. */
export interface Adjustments {
  momentumMult: number;
  maturityMult: number;
  footprintMult: number;
  total: number;
  age: number | null;
  growthPct: number;
}

/** Momentum, maturity and footprint for one protocol, exactly as radar-3 defined them. */
export function adjustmentsFor(p: SnapshotProtocol, asOf: string): Adjustments {
  const age = ageDays(asOf, p.listed_at);
  const rawGrowth = typeof p.change_7d === 'number' && Number.isFinite(p.change_7d) ? p.change_7d : 0;
  const growthPct = Math.min(MODEL.momentum_cap_pct, Math.max(MODEL.momentum_floor_pct, rawGrowth));
  const momentumMult = Math.max(MODEL.momentum_min_mult, 1 + (growthPct / 100) * MODEL.momentum_weight);
  const ageForModel = age ?? MODEL.unknown_age_days;
  const maturityMult = MODEL.maturity_base + (Math.min(Math.max(ageForModel, 0), MODEL.maturity_days) / MODEL.maturity_days) * MODEL.maturity_range;
  const extraChains = Math.min(Math.max(p.chains.length - 1, 0), MODEL.footprint_max_extra_chains);
  const footprintMult = 1 + MODEL.footprint_per_chain * extraChains;
  return { momentumMult, maturityMult, footprintMult, total: momentumMult * maturityMult * footprintMult, age, growthPct };
}

// ---- The priced peer universe -----------------------------------------------------------------

/** One traded protocol the model can learn from: it carries both a market cap and a TVL. */
export interface PricedPeer {
  p: SnapshotProtocol;
  ratio: number; // market cap / TVL, winsorized at the universe's 90th percentile
  adjRatio: number; // ratio with the protocol's own adjustments divided out, winsorized likewise
  adj: Adjustments;
}

/** The universe's winsorize cap: the 90th percentile of the raw ratios, as radar-3 set it. */
function winsorCap(ratios: number[]): number {
  if (ratios.length === 0) return MODEL.multiple_cap;
  const sorted = [...ratios].sort((x, y) => x - y);
  return sorted[Math.floor(MODEL.winsor_quantile * (sorted.length - 1))]!;
}

/** Every protocol in the snapshot whose traded price can teach the model anything. */
export function pricedPeers(snapshot: Snapshot): PricedPeer[] {
  const candidates: { p: SnapshotProtocol; raw: number; adj: Adjustments }[] = [];
  for (const p of snapshot.protocols) {
    if (!recordsToken(p) || p.mcap_usd === null || p.mcap_usd <= 0 || p.tvl_usd <= 0) continue;
    candidates.push({ p, raw: p.mcap_usd / p.tvl_usd, adj: adjustmentsFor(p, snapshot.as_of) });
  }
  const capRaw = winsorCap(candidates.map((c) => c.raw));
  const capAdj = winsorCap(candidates.map((c) => c.raw / c.adj.total));
  return candidates.map((c) => ({
    p: c.p,
    ratio: Math.min(c.raw, capRaw),
    adjRatio: Math.min(c.raw / c.adj.total, capAdj),
    adj: c.adj,
  }));
}

/** One category's radar-3 peer evidence, kept as a lens and as the category candidate's table. */
export interface CategoryMultiple {
  category: string;
  peers: number;
  raw_median: number | null;
  multiple: number;
  p25: number;
  p75: number;
}

/** Shrunk category medians over a peer set: the statistic radar-3 priced from. */
export function categoryMultiples(peers: PricedPeer[]): {
  global: number;
  globalP25: number;
  globalP75: number;
  byCategory: Map<string, CategoryMultiple>;
} {
  const all = peers.map((x) => x.ratio);
  const global = all.length > 0 ? median(all) : 0.2;
  const globalP25 = all.length > 0 ? quantile(all, 0.25) : 0.05;
  const globalP75 = all.length > 0 ? quantile(all, 0.75) : 0.6;
  const rawByCategory = new Map<string, number[]>();
  for (const x of peers) {
    const key = x.p.category ?? 'Uncategorised';
    const list = rawByCategory.get(key) ?? [];
    list.push(x.ratio);
    rawByCategory.set(key, list);
  }
  const shrink = (n: number, value: number, universe: number): number =>
    Math.min((n * value + MODEL.peer_shrink_k * universe) / (n + MODEL.peer_shrink_k), MODEL.multiple_cap);
  const byCategory = new Map<string, CategoryMultiple>();
  for (const [category, ratios] of rawByCategory) {
    byCategory.set(category, {
      category,
      peers: ratios.length,
      raw_median: median(ratios),
      multiple: shrink(ratios.length, median(ratios), global),
      p25: shrink(ratios.length, quantile(ratios, 0.25), globalP25),
      p75: shrink(ratios.length, quantile(ratios, 0.75), globalP75),
    });
  }
  return { global, globalP25, globalP75, byCategory };
}

// ---- The candidate contest ----------------------------------------------------------------------

/** A fitted pricing candidate: a name, a plain-words description, and a predictor. */
export interface Candidate {
  id: string;
  name: string;
  describe: string;
  /** Predict a market cap for any protocol from a fit on the given peers. */
  fit: (peers: PricedPeer[]) => (p: SnapshotProtocol, adj: Adjustments) => number;
  /** The fitted model's readable coefficients, for the methodology table. */
  coefficients: (peers: PricedPeer[]) => Record<string, number>;
}

/** Least squares of y on x over paired points; a flat line at the mean when x has no spread. */
function regress(xs: number[], ys: number[]): { a: number; b: number } {
  const n = xs.length;
  const mx = xs.reduce((s, v) => s + v, 0) / n;
  const my = ys.reduce((s, v) => s + v, 0) / n;
  let sxy = 0;
  let sxx = 0;
  for (let i = 0; i < n; i++) {
    sxy += (xs[i]! - mx) * (ys[i]! - my);
    sxx += (xs[i]! - mx) * (xs[i]! - mx);
  }
  const b = sxx > 1e-12 ? sxy / sxx : 0;
  return { a: my - b * mx, b };
}

/** The shrunk category medians of the adjustment-divided ratios, for the cat-adj candidate. */
function adjCategoryMultiples(peers: PricedPeer[]): Map<string, { peers: number; multiple: number }> {
  const all = peers.map((x) => x.adjRatio);
  const global = all.length > 0 ? median(all) : 0.2;
  const rawByCategory = new Map<string, number[]>();
  for (const x of peers) {
    const key = x.p.category ?? 'Uncategorised';
    const list = rawByCategory.get(key) ?? [];
    list.push(x.adjRatio);
    rawByCategory.set(key, list);
  }
  const out = new Map<string, { peers: number; multiple: number }>();
  for (const [category, ratios] of rawByCategory) {
    const n = ratios.length;
    out.set(category, { peers: n, multiple: Math.min((n * median(ratios) + MODEL.peer_shrink_k * global) / (n + MODEL.peer_shrink_k), MODEL.multiple_cap) });
  }
  return out;
}

/** The size curve over adjustment-divided ratios, with optional shrunk category offsets. */
function fitCurve(peers: PricedPeer[], withOffsets: boolean): {
  a: number;
  b: number;
  offsets: Map<string, number>;
  globalAdjMedian: number;
} {
  const xs = peers.map((x) => Math.log10(Math.max(x.p.tvl_usd, 1)));
  const ys = peers.map((x) => Math.log10(Math.max(x.adjRatio, 1e-6)));
  const { a, b } = regress(xs, ys);
  const offsets = new Map<string, number>();
  if (withOffsets) {
    const residuals = new Map<string, number[]>();
    peers.forEach((x, i) => {
      const key = x.p.category ?? 'Uncategorised';
      const list = residuals.get(key) ?? [];
      list.push(ys[i]! - (a + b * xs[i]!));
      residuals.set(key, list);
    });
    for (const [category, list] of residuals) {
      const n = list.length;
      const shrunk = (n * median(list)) / (n + MODEL.peer_shrink_k);
      offsets.set(category, Math.max(-MODEL.curve_offset_cap_log10, Math.min(MODEL.curve_offset_cap_log10, shrunk)));
    }
  }
  return { a, b, offsets, globalAdjMedian: peers.length > 0 ? median(peers.map((x) => x.adjRatio)) : 0.2 };
}

/** The five candidates, simplest first; the contest, not this order, decides which prices. */
export const CANDIDATES: Candidate[] = [
  {
    id: 'flat',
    name: 'Flat universe multiple',
    describe: 'one median market-cap-to-TVL ratio for the whole universe, no adjustments — the house starter’s idea, kept as the control',
    fit: (peers) => {
      const m = peers.length > 0 ? median(peers.map((x) => x.ratio)) : 0.2;
      return (p) => Math.max(1, p.tvl_usd * m);
    },
    coefficients: (peers) => ({ universe_median_ratio: round4(peers.length > 0 ? median(peers.map((x) => x.ratio)) : 0.2) }),
  },
  {
    id: 'category',
    name: 'Category medians (radar-3)',
    describe: 'radar-3 unchanged: each category’s peer median shrunk toward the universe median, times the momentum, maturity and footprint adjustments',
    fit: (peers) => {
      const table = categoryMultiples(peers);
      return (p, adj) => {
        const found = table.byCategory.get(p.category ?? 'Uncategorised');
        const multiple = found !== undefined ? found.multiple : table.global;
        return Math.max(1, p.tvl_usd * multiple * adj.total);
      };
    },
    coefficients: (peers) => ({ universe_median_ratio: round4(categoryMultiples(peers).global), categories_priced: categoryMultiples(peers).byCategory.size }),
  },
  {
    id: 'cat-adj',
    name: 'Category medians, adjustment-tested',
    describe: 'radar-3’s medians read from ratios with each peer’s own adjustments divided out first, so the contest can tell whether the adjustment stack itself earns its place',
    fit: (peers) => {
      const table = adjCategoryMultiples(peers);
      const global = peers.length > 0 ? median(peers.map((x) => x.adjRatio)) : 0.2;
      return (p, adj) => {
        const found = table.get(p.category ?? 'Uncategorised');
        const multiple = found !== undefined ? found.multiple : Math.min(global, MODEL.multiple_cap);
        return Math.max(1, p.tvl_usd * multiple * adj.total);
      };
    },
    coefficients: (peers) => ({ universe_median_adjusted_ratio: round4(peers.length > 0 ? median(peers.map((x) => x.adjRatio)) : 0.2) }),
  },
  {
    id: 'curve',
    name: 'Size curve',
    describe: 'a log-log line fitted to the adjustment-divided ratios: what a dollar of TVL is worth falls (or rises) with the protocol’s own size, instead of one multiple per category',
    fit: (peers) => {
      const { a, b } = fitCurve(peers, false);
      return (p, adj) => {
        const multiple = Math.min(Math.pow(10, a + b * Math.log10(Math.max(p.tvl_usd, 1))), MODEL.multiple_cap);
        return Math.max(1, p.tvl_usd * multiple * adj.total);
      };
    },
    coefficients: (peers) => {
      const { a, b } = fitCurve(peers, false);
      return { intercept_log10: round4(a), slope_per_log10_tvl: round4(b) };
    },
  },
  {
    id: 'curve-cat',
    name: 'Size curve + category offsets',
    describe: 'the size curve, plus a shrunk per-category offset for the part of a category’s pricing the curve cannot see, capped so no small category can shout',
    fit: (peers) => {
      const { a, b, offsets } = fitCurve(peers, true);
      return (p, adj) => {
        const offset = offsets.get(p.category ?? 'Uncategorised') ?? 0;
        const multiple = Math.min(Math.pow(10, a + b * Math.log10(Math.max(p.tvl_usd, 1)) + offset), MODEL.multiple_cap);
        return Math.max(1, p.tvl_usd * multiple * adj.total);
      };
    },
    coefficients: (peers) => {
      const { a, b, offsets } = fitCurve(peers, true);
      return { intercept_log10: round4(a), slope_per_log10_tvl: round4(b), categories_with_offsets: offsets.size };
    },
  },
];

/** One candidate's out-of-sample report card, from either of the contest's two tests. */
export interface ValidationRow {
  id: string;
  name: string;
  describe: string;
  median_abs_log_error: number;
  mean_abs_log_error: number;
  within_2x_pct: number;
}

/** The walk-forward half of the contest: expanding windows over listing date. */
export interface WalkForward {
  folds: number;
  peers_tested: number;
  rows: ValidationRow[];
  winner: string;
  winner_name: string;
}

/** One TVL band of the residual calibration: the q80 of the absolute log10 error among the priced peers whose TVL falls in it. */
export interface ResidualBand {
  band: 'small' | 'mid' | 'large';
  tvl_min: number;
  tvl_max: number;
  peers: number;
  q80_abs_log_err: number;
  median_abs_log_err: number;
}

/** The residual calibration whole: per-band q80s plus the overall figures, for the audit to print. */
export interface ResidualCalibration {
  bands: ResidualBand[];
  overall_q80_abs_log_err: number;
  overall_median_abs_log_err: number;
}

/** The range audit: how often a held-out peer's real cap lands inside the printed band. */
export interface RangeHonesty {
  band: string;
  target_pct: number;
  loo: { peers_tested: number; inside_pct: number };
  walk_forward: { peers_tested: number; inside_pct: number };
  calibration: ResidualCalibration;
}

/** The whole contest: both tests' cards, the winner, its coefficients and the range audit. */
export interface Validation {
  peers_priced: number;
  rows: ValidationRow[];
  walk_forward: WalkForward;
  range_honesty: RangeHonesty;
  winner: string;
  winner_name: string;
  coefficients: Record<string, number>;
}

/** The day a protocol's record begins, as a sortable number; null when DefiLlama records none. */
function listingTime(p: SnapshotProtocol): number | null {
  if (p.listed_at === null) return null;
  const t = Date.parse(`${p.listed_at}T00:00:00Z`);
  return Number.isFinite(t) ? t : null;
}

/**
 * Expanding-window splits over listing date, shared by every walk-forward test in this file.
 * The dated items are ordered by the day tracking began (slug breaks ties); the first of four
 * segments is the seed training window and is never scored, and each later segment is scored
 * against a fit on everything listed before it. An item with no listing date joins every
 * training window — its record has no date to be "after" — and is never scored.
 */
export function walkForwardSplits<T extends { p: SnapshotProtocol }>(items: T[], segments = 4): { train: T[]; test: T[] }[] {
  const undated = items.filter((x) => listingTime(x.p) === null);
  const dated = items
    .filter((x) => listingTime(x.p) !== null)
    .sort((a, b) => listingTime(a.p)! - listingTime(b.p)! || (a.p.slug < b.p.slug ? -1 : 1));
  const splits: { train: T[]; test: T[] }[] = [];
  for (let s = 1; s < segments; s++) {
    const trainEnd = Math.floor((dated.length * s) / segments);
    const testEnd = Math.floor((dated.length * (s + 1)) / segments);
    const test = dated.slice(trainEnd, testEnd);
    if (test.length === 0) continue;
    splits.push({ train: [...undated, ...dated.slice(0, trainEnd)], test });
  }
  return splits;
}

/** One candidate's errors collected over a set of (fit set, held-out peer) pairs. */
function contestRow(c: Candidate, pairs: { train: PricedPeer[]; held: PricedPeer }[]): ValidationRow {
  const errors: number[] = [];
  let within = 0;
  for (const { train, held } of pairs) {
    const predicted = c.fit(train)(held.p, held.adj);
    const err = Math.abs(Math.log10(predicted / held.p.mcap_usd!));
    errors.push(err);
    if (err <= Math.log10(2)) within++;
  }
  return {
    id: c.id,
    name: c.name,
    describe: c.describe,
    median_abs_log_error: round4(median(errors)),
    mean_abs_log_error: round4(errors.reduce((s, v) => s + v, 0) / Math.max(errors.length, 1)),
    within_2x_pct: round2((100 * within) / Math.max(pairs.length, 1)),
  };
}

/**
 * Walk-forward over the priced peers: fit on the peers listed in the earlier windows, predict
 * the peers listed later. A candidate that only wins by having seen its test set's era — the
 * failure leave-one-out cannot detect — loses here.
 */
export function runWalkForward(peers: PricedPeer[]): WalkForward {
  const splits = walkForwardSplits(peers);
  const rows = CANDIDATES.map((c) =>
    contestRow(c, splits.flatMap((s) => s.test.map((held) => ({ train: s.train, held })))),
  );
  let winner = rows[0]!;
  for (const r of rows) if (r.median_abs_log_error < winner.median_abs_log_error) winner = r;
  return {
    folds: splits.length,
    peers_tested: splits.reduce((s, x) => s + x.test.length, 0),
    rows,
    winner: winner.id,
    winner_name: winner.name,
  };
}

/**
 * The residual calibration for the winning candidate: each priced peer is refit without
 * itself and asked to predict the peer it never saw; the q80 of the absolute log10 error,
 * per TVL tertile, is the honest width of the range the board prints for a row of that
 * size. A band built from where the model is actually wrong — not from how much its
 * parameters wobble under resampling — is the only band that can pass its own audit.
 */
export function residualCalibration(peers: PricedPeer[], winnerId: string): ResidualCalibration {
  const candidate = CANDIDATES.find((c) => c.id === winnerId)!;
  const errs = peers.map((held, i) => {
    const train = peers.filter((_, j) => j !== i);
    const pred = candidate.fit(train)(held.p, held.adj);
    return { tvl: held.p.tvl_usd, err: Math.abs(Math.log10(pred) - Math.log10(held.p.mcap_usd!)) };
  });
  const overallQ80 = round4(quantile(errs.map((e) => e.err), 0.8));
  const overallMedian = round4(quantile(errs.map((e) => e.err), 0.5));
  const sorted = [...errs].sort((a, b) => a.tvl - b.tvl);
  const n = sorted.length;
  const groups = [sorted.slice(0, Math.ceil(n / 3)), sorted.slice(Math.ceil(n / 3), Math.ceil((2 * n) / 3)), sorted.slice(Math.ceil((2 * n) / 3))];
  const names: ('small' | 'mid' | 'large')[] = ['small', 'mid', 'large'];
  const bands: ResidualBand[] = groups.map((group, gi) => {
    if (group.length === 0) {
      return { band: names[gi]!, tvl_min: 0, tvl_max: 0, peers: 0, q80_abs_log_err: overallQ80, median_abs_log_err: overallMedian };
    }
    return {
      band: names[gi]!,
      tvl_min: group[0]!.tvl,
      tvl_max: group[group.length - 1]!.tvl,
      peers: group.length,
      q80_abs_log_err: round4(quantile(group.map((g) => g.err), 0.8)),
      median_abs_log_err: round4(quantile(group.map((g) => g.err), 0.5)),
    };
  });
  return { bands, overall_q80_abs_log_err: overallQ80, overall_median_abs_log_err: overallMedian };
}

/** Which residual band a TVL falls in: the band whose TVL range holds it, nearest band at the edges. */
export function bandFor(calibration: ResidualCalibration, tvl: number): ResidualBand {
  for (const b of calibration.bands) if (b.peers > 0 && tvl >= b.tvl_min && tvl <= b.tvl_max) return b;
  return tvl < calibration.bands[0]!.tvl_min ? calibration.bands[0]! : calibration.bands[calibration.bands.length - 1]!;
}

/**
 * The range audit for the winning candidate, against the band the board actually prints:
 * for each held-out peer, calibrate the band on its training set alone (leave-one-out
 * residuals inside the train set, so the held-out peer never sizes its own band), price
 * the peer from the winner fitted on that train set, and check whether the recorded cap
 * falls inside point ×/÷ 10^q80 of the peer's TVL band. Run under both tests —
 * leave-one-out (train = all other peers) and walk-forward (train = the earlier windows) —
 * against the 80% the band's width claims.
 */
function rangeHonesty(peers: PricedPeer[], winnerId: string): RangeHonesty {
  const candidate = CANDIDATES.find((c) => c.id === winnerId)!;
  const audit = (pairs: { train: PricedPeer[]; held: PricedPeer }[]): { peers_tested: number; inside_pct: number } => {
    let inside = 0;
    for (const { train, held } of pairs) {
      const calibration = residualCalibration(train, winnerId);
      const point = candidate.fit(train)(held.p, held.adj);
      const half = bandFor(calibration, held.p.tvl_usd).q80_abs_log_err;
      const lo = point / Math.pow(10, half);
      const hi = point * Math.pow(10, half);
      if (held.p.mcap_usd! >= lo && held.p.mcap_usd! <= hi) inside++;
    }
    return { peers_tested: pairs.length, inside_pct: pairs.length > 0 ? round2((100 * inside) / pairs.length) : 0 };
  };
  const looPairs = peers.map((held, i) => ({ train: peers.filter((_, j) => j !== i), held }));
  const wfPairs = walkForwardSplits(peers).flatMap((s) => s.test.map((held) => ({ train: s.train, held })));
  return {
    band: 'point ×/÷ 10^q80 of the leave-one-out |log10 error|, per TVL band',
    target_pct: 80,
    loo: audit(looPairs),
    walk_forward: audit(wfPairs),
    calibration: residualCalibration(peers, winnerId),
  };
}

/**
 * The contest, tested twice. Leave-one-out: each candidate is refit without one peer and must
 * predict that peer's recorded market cap. Walk-forward: each candidate is fitted on the
 * earlier listing windows and must predict the later ones. The walk-forward test picks the
 * winner — it is the only one of the two that respects time — and leave-one-out breaks a
 * near-tie (a median-error gap of 0.005 or less, candidate order breaking a dead heat). The
 * winner's printed ranges are then audited under both tests before the winner prices the board.
 */
export function runValidation(peers: PricedPeer[]): Validation {
  const looPairs = peers.map((held, i) => ({ train: peers.filter((_, j) => j !== i), held }));
  const rows = CANDIDATES.map((c) => contestRow(c, looPairs));
  const walkForward = runWalkForward(peers);
  const looById = new Map(rows.map((r) => [r.id, r]));
  const bestWf = Math.min(...walkForward.rows.map((r) => r.median_abs_log_error));
  const contenders = walkForward.rows.filter((r) => r.median_abs_log_error <= bestWf + 0.005);
  let winnerRow = contenders[0]!;
  for (const r of contenders) {
    if (looById.get(r.id)!.median_abs_log_error < looById.get(winnerRow.id)!.median_abs_log_error) winnerRow = r;
  }
  const candidate = CANDIDATES.find((c) => c.id === winnerRow.id)!;
  return {
    peers_priced: peers.length,
    rows,
    walk_forward: walkForward,
    range_honesty: rangeHonesty(peers, winnerRow.id),
    winner: winnerRow.id,
    winner_name: winnerRow.name,
    coefficients: candidate.coefficients(peers),
  };
}

// ---- The token-odds term (radar-7) ------------------------------------------------------------------

/** One candidate term of the odds model: a name, what it reads, and the feature it contributes. */
export interface OddsTermDef {
  id: string;
  name: string;
  describe: string;
  raw: (p: SnapshotProtocol, asOf: string) => number;
}

/**
 * The terms the odds model may use — each one a figure the snapshot itself records, nothing
 * fetched and nothing asserted. A term earns its place only by improving the Brier score in
 * both out-of-sample tests (see fitTokenOdds); the table it produces is published.
 */
export const ODDS_TERMS: OddsTermDef[] = [
  {
    id: 'size',
    name: 'Size',
    describe: 'log10 of TVL — what a dollar of record is worth starts with how much record there is',
    raw: (p) => Math.log10(Math.max(p.tvl_usd, 1)),
  },
  {
    id: 'age',
    name: 'Age on record',
    describe: 'log10 of days since DefiLlama began tracking it (an unrecorded age reads as 300 days, as elsewhere in this model)',
    raw: (p, asOf) => Math.log10((ageDays(asOf, p.listed_at) ?? MODEL.unknown_age_days) + 30),
  },
  {
    id: 'chains',
    name: 'Chain count',
    describe: 'how many chains the protocol is deployed on, capped at 8 — reach as the record states it',
    raw: (p) => Math.min(p.chains.length, 8),
  },
  {
    id: 'growth',
    name: '7-day TVL growth',
    describe: 'the snapshot’s seven-day TVL change in per cent, clipped to the momentum band; unreported reads as no change',
    raw: (p) => {
      const g = typeof p.change_7d === 'number' && Number.isFinite(p.change_7d) ? p.change_7d : 0;
      return Math.min(MODEL.momentum_cap_pct, Math.max(MODEL.momentum_floor_pct, g));
    },
  },
  {
    id: 'category',
    name: 'Category token rate',
    describe: 'the token-bearing share of the protocol’s own category, shrunk toward the fit set’s base rate with 10 pseudo-counts — a category’s launch record, not a hand-set prior. Its raw is a placeholder: the feature is read off the fit set inside the logistic fit, so every fold scores it from its own training rows alone.',
    raw: () => 0,
  },
];

/** One odds term's report card: its two held-out Brier scores and the verdict they earn. */
export interface OddsTermRow {
  id: string;
  name: string;
  describe: string;
  brier_10fold: number;
  brier_walkforward: number;
  verdict: 'kept' | 'tested, not kept' | 'must not help';
}

/** The odds model whole: the record it fitted, both tests' scores, the terms and the weights. */
export interface OddsReport {
  records: number;
  token_bearing: number;
  base_rate: number;
  /** Radar-7: the fit set — resolved outcomes only, protocols listed at least odds_mature_days. */
  fit_records: number;
  fit_token_bearing: number;
  fit_mature_days: number;
  brier_base_10fold: number;
  brier_base_walkforward: number;
  brier_10fold: number;
  brier_walkforward: number;
  /** Radar-7: the same fitted procedure scored on the whole record (base + model), so the
   * mature fit can be compared head-to-head with radar-6's all-record 0.2922. */
  brier_base_10fold_all: number;
  brier_base_walkforward_all: number;
  brier_10fold_all: number;
  brier_walkforward_all: number;
  terms: OddsTermRow[];
  kept_terms: string[];
  /** Radar-7: the forward-selection steps that chose kept_terms, each with the Brier gains it earned in both tests. */
  selection_steps: { term: string; gain_10fold: number; gain_walkforward: number }[];
  coefficients: Record<string, number>;
}

/** One training row for the odds fit: a protocol and whether its record carries a token. */
interface OddsRow {
  p: SnapshotProtocol;
  y: number;
}

const sigmoid = (z: number): number => 1 / (1 + Math.exp(-Math.max(-30, Math.min(30, z))));
const clipOdds = (v: number): number => Math.min(MODEL.odds_clip_hi, Math.max(MODEL.odds_clip_lo, v));

/** A category's token-bearing share inside a fit set, shrunk toward the set's base rate with 10 pseudo-counts, so a category with few members cannot shout. */
function categoryRates(rows: OddsRow[]): { rates: Map<string, number>; base: number } {
  const base = rows.reduce((s, r) => s + r.y, 0) / Math.max(rows.length, 1);
  const byCat = new Map<string, { n: number; k: number }>();
  for (const r of rows) {
    const c = r.p.category ?? 'Uncategorised';
    const cell = byCat.get(c) ?? { n: 0, k: 0 };
    cell.n += 1;
    cell.k += r.y;
    byCat.set(c, cell);
  }
  const rates = new Map<string, number>();
  for (const [c, cell] of byCat) rates.set(c, (cell.k + 10 * base) / (cell.n + 10));
  return { rates, base };
}

/**
 * A logistic fit by full-batch gradient descent: features standardized on the fit set, an
 * L2 pull on the term weights (never on the intercept), fixed iterations and a fixed step, so
 * the same record always fits the same weights. Returns the predictor and the fitted weights
 * (per standard deviation of each term), so the published coefficients are the fit's own.
 * The category term is the one feature read off the fit set itself: each fold scores it
 * from its own training rows, so no held-out row's outcome leaks into its own odds.
 */
export function fitLogistic(rows: OddsRow[], termIds: string[], asOf: string): { predict: (p: SnapshotProtocol) => number; weights: number[]; defs: OddsTermDef[] } {
  const defs = ODDS_TERMS.filter((t) => termIds.includes(t.id));
  const cat = defs.some((d) => d.id === 'category') ? categoryRates(rows) : null;
  const feature = (d: OddsTermDef, p: SnapshotProtocol): number =>
    d.id === 'category' ? (cat!.rates.get(p.category ?? 'Uncategorised') ?? cat!.base) : d.raw(p, asOf);
  const feats = rows.map((r) => defs.map((d) => feature(d, r.p)));
  const dims = defs.length;
  const mean: number[] = [];
  const sd: number[] = [];
  for (let j = 0; j < dims; j++) {
    const col = feats.map((f) => f[j]!);
    const m = col.reduce((s, v) => s + v, 0) / Math.max(col.length, 1);
    const varr = col.reduce((s, v) => s + (v - m) * (v - m), 0) / Math.max(col.length, 1);
    mean.push(m);
    sd.push(Math.sqrt(varr) > 1e-9 ? Math.sqrt(varr) : 1);
  }
  const z = feats.map((f) => f.map((v, j) => (v - mean[j]!) / sd[j]!));
  // Radar-7: the fit never extrapolates a slope past the record it fitted. A protocol
  // younger than every row in the fit set reads its age as the youngest fitted age —
  // the slope was fitted on resolved outcomes, and a young protocol's launch odds are
  // the boundary's, not a linear dive to the clip floor. Each term's standardised value
  // is clamped to the fit set's own observed range at predict time.
  const zlo: number[] = [];
  const zhi: number[] = [];
  for (let j = 0; j < dims; j++) {
    const col = z.map((row) => row[j]!);
    zlo.push(Math.min(...col));
    zhi.push(Math.max(...col));
  }
  const clampZ = (v: number, j: number): number => Math.min(zhi[j]!, Math.max(zlo[j]!, v));
  const base = rows.reduce((s, r) => s + r.y, 0) / Math.max(rows.length, 1);
  const w: number[] = new Array(dims + 1).fill(0);
  w[0] = Math.log(Math.min(0.99, Math.max(0.01, base)) / (1 - Math.min(0.99, Math.max(0.01, base))));
  const ITER = 500;
  const LR = 0.1;
  const L2 = 1.0;
  for (let it = 0; it < ITER; it++) {
    const grad: number[] = new Array(dims + 1).fill(0);
    for (let i = 0; i < rows.length; i++) {
      let s = w[0]!;
      for (let j = 0; j < dims; j++) s += w[j + 1]! * z[i]![j]!;
      const err = sigmoid(s) - rows[i]!.y;
      grad[0] += err;
      for (let j = 0; j < dims; j++) grad[j + 1] += err * z[i]![j]!;
    }
    const n = Math.max(rows.length, 1);
    w[0] -= LR * (grad[0]! / n);
    for (let j = 0; j < dims; j++) w[j + 1] -= LR * (grad[j + 1]! / n + (L2 * w[j + 1]!) / n);
  }
  const predict = (p: SnapshotProtocol): number => {
    let s = w[0]!;
    defs.forEach((d, j) => {
      s += w[j + 1]! * clampZ((feature(d, p) - mean[j]!) / sd[j]!, j);
    });
    return clipOdds(sigmoid(s));
  };
  return { predict, weights: w, defs };
}

/** The Brier score of one term configuration under one train/test scheme. */
export function oddsBrier(rows: OddsRow[], termIds: string[], asOf: string, scheme: 'fold10' | 'walkforward'): number {
  let pairs: { train: OddsRow[]; test: OddsRow[] }[] = [];
  if (scheme === 'fold10') {
    const sorted = [...rows].sort((a, b) => (a.p.slug < b.p.slug ? -1 : 1));
    for (let f = 0; f < 10; f++) {
      const test = sorted.filter((_, i) => i % 10 === f);
      const train = sorted.filter((_, i) => i % 10 !== f);
      if (test.length > 0) pairs.push({ train, test });
    }
  } else {
    pairs = walkForwardSplits(rows);
  }
  let sum = 0;
  let n = 0;
  for (const { train, test } of pairs) {
    if (termIds.length === 0) {
      const base = train.reduce((s, r) => s + r.y, 0) / Math.max(train.length, 1);
      for (const r of test) {
        sum += (base - r.y) * (base - r.y);
        n++;
      }
    } else {
      const predict = fitLogistic(train, termIds, asOf).predict;
      for (const r of test) {
        const d = predict(r.p) - r.y;
        sum += d * d;
        n++;
      }
    }
  }
  return n > 0 ? sum / n : 1;
}

/**
 * The Brier score of the shipped procedure on the whole record: the same fold structure
 * as oddsBrier, but each fold's model is fitted on the mature rows of its training window
 * only and scored on every test row — the out-of-sample figure for the model the board
 * actually prints, comparable head-to-head with radar-6's all-record Brier. For the base
 * (no terms) the prediction is the mature training window's token rate.
 */
export function oddsBrierProcedure(rows: OddsRow[], termIds: string[], asOf: string, scheme: 'fold10' | 'walkforward'): number {
  const mature = (rs: OddsRow[]): OddsRow[] =>
    rs.filter((r) => (ageDays(asOf, r.p.listed_at) ?? MODEL.unknown_age_days) >= MODEL.odds_mature_days);
  let pairs: { train: OddsRow[]; test: OddsRow[] }[] = [];
  if (scheme === 'fold10') {
    const sorted = [...rows].sort((a, b) => (a.p.slug < b.p.slug ? -1 : 1));
    for (let f = 0; f < 10; f++) {
      const test = sorted.filter((_, i) => i % 10 === f);
      const train = sorted.filter((_, i) => i % 10 !== f);
      if (test.length > 0) pairs.push({ train, test });
    }
  } else {
    pairs = walkForwardSplits(rows);
  }
  let sum = 0;
  let n = 0;
  for (const { train, test } of pairs) {
    const fitRows = mature(train);
    if (termIds.length === 0) {
      const base = fitRows.reduce((s, r) => s + r.y, 0) / Math.max(fitRows.length, 1);
      for (const r of test) {
        sum += (base - r.y) * (base - r.y);
        n++;
      }
    } else {
      const predict = fitLogistic(fitRows, termIds, asOf).predict;
      for (const r of test) {
        const d = predict(r.p) - r.y;
        sum += d * d;
        n++;
      }
    }
  }
  return n > 0 ? sum / n : 1;
}

/**
 * Fit the token odds to the snapshot's own record and test every term twice. The record is
 * every protocol in the snapshot; the outcome is whether the record carries a token. A term
 * is kept only when it lowers the Brier score in both the ten-fold test and the walk-forward
 * test by at least 0.001; a term that raises it in both is named must-not-help; anything else
 * is tested and not kept. The odds this returns are the record's odds — of protocols standing
 * in the record with these figures, the share that carry a token — never a forecast of
 * whether or when any one protocol launches.
 */
/**
 * Fit the token odds to the snapshot's own record and test every term twice. Radar-7
 * fits on RESOLVED outcomes only: protocols listed at least odds_mature_days (730), whose
 * token outcome is no longer censored by youth — a young protocol that has not launched
 * yet is coded identically to one that never will, so fitting on the whole record made
 * the age term measure time-to-launch and turned growth's weight into youth's shadow.
 * Terms are chosen by forward selection on the mature fit set (see the code): each added
 * term must lower the Brier score in BOTH the ten-fold test and the walk-forward test by
 * at least 0.001, because a term can look useless alone and still carry signal beside
 * another. The fitted model is then applied to every protocol, young or mature — the odds
 * this returns are the record's odds, never a forecast of whether or when any one
 * protocol launches — and the same procedure is scored on the whole record so it can be
 * compared with radar-6's all-record Brier head-to-head. The fit never extrapolates a
 * slope past the record it fitted: a protocol younger than the fit set reads its age as
 * the youngest fitted age (see fitLogistic).
 */
export function fitTokenOdds(snapshot: Snapshot): { report: OddsReport; oddsBySlug: Map<string, number> } {
  const asOf = snapshot.as_of;
  const rows: OddsRow[] = snapshot.protocols.map((p) => ({ p, y: recordsToken(p) ? 1 : 0 }));
  const fitRows = rows.filter((r) => (ageDays(asOf, r.p.listed_at) ?? MODEL.unknown_age_days) >= MODEL.odds_mature_days);
  const base10 = oddsBrier(fitRows, [], asOf, 'fold10');
  const baseWf = oddsBrier(fitRows, [], asOf, 'walkforward');
  // Each term's alone-scores, for the published term table: what one term does by itself.
  const alone = new Map<string, { b10: number; bwf: number }>();
  for (const def of ODDS_TERMS) {
    alone.set(def.id, {
      b10: oddsBrier(fitRows, [def.id], asOf, 'fold10'),
      bwf: oddsBrier(fitRows, [def.id], asOf, 'walkforward'),
    });
  }
  // Forward selection, not a greedy alone-test: a single term can look useless alone and
  // still carry signal beside another (age alone fails the walk-forward bar on the mature
  // set yet adds 0.025 to the walk-forward Brier beside category). Start from the base
  // rate; at each step add the term that most improves the walk-forward Brier among those
  // that improve BOTH tests by at least 0.001; stop when no term clears the bar in both.
  // The combination is what the tests judge — the alone-scores are reference, not the rule.
  const kept: string[] = [];
  const selectionSteps: { term: string; gain_10fold: number; gain_walkforward: number }[] = [];
  let cur10 = base10;
  let curWf = baseWf;
  for (;;) {
    let best: { id: string; b10: number; bwf: number } | null = null;
    for (const def of ODDS_TERMS) {
      if (kept.includes(def.id)) continue;
      const b10 = oddsBrier(fitRows, [...kept, def.id], asOf, 'fold10');
      const bwf = oddsBrier(fitRows, [...kept, def.id], asOf, 'walkforward');
      if (b10 <= cur10 - 0.001 && bwf <= curWf - 0.001 && (best === null || bwf < best.bwf)) {
        best = { id: def.id, b10, bwf };
      }
    }
    if (best === null) break;
    selectionSteps.push({ term: best.id, gain_10fold: round4(cur10 - best.b10), gain_walkforward: round4(curWf - best.bwf) });
    kept.push(best.id);
    cur10 = best.b10;
    curWf = best.bwf;
  }
  const terms: OddsTermRow[] = ODDS_TERMS.map((def) => {
    const a = alone.get(def.id)!;
    const verdict: OddsTermRow['verdict'] = kept.includes(def.id)
      ? 'kept'
      : a.b10 >= base10 + 0.001 && a.bwf >= baseWf + 0.001
        ? 'must not help'
        : 'tested, not kept';
    return { id: def.id, name: def.name, describe: def.describe, brier_10fold: round4(a.b10), brier_walkforward: round4(a.bwf), verdict };
  });
  const brier10 = oddsBrier(fitRows, kept, asOf, 'fold10');
  const brierWf = oddsBrier(fitRows, kept, asOf, 'walkforward');
  const base10All = oddsBrierProcedure(rows, [], asOf, 'fold10');
  const baseWfAll = oddsBrierProcedure(rows, [], asOf, 'walkforward');
  const brier10All = oddsBrierProcedure(rows, kept, asOf, 'fold10');
  const brierWfAll = oddsBrierProcedure(rows, kept, asOf, 'walkforward');
  const fitted = fitLogistic(fitRows, kept, asOf);
  const oddsBySlug = new Map<string, number>();
  for (const p of snapshot.protocols) oddsBySlug.set(p.slug, fitted.predict(p));
  const fitBase = fitRows.reduce((s, r) => s + r.y, 0) / Math.max(fitRows.length, 1);
  const coefficients: Record<string, number> = { base_rate: round4(fitBase) };
  fitted.defs.forEach((d, j) => {
    coefficients[d.id] = round4(fitted.weights[j + 1]!);
  });
  return {
    report: {
      records: rows.length,
      token_bearing: rows.reduce((s, r) => s + r.y, 0),
      base_rate: round4(rows.reduce((s, r) => s + r.y, 0) / Math.max(rows.length, 1)),
      fit_records: fitRows.length,
      fit_token_bearing: fitRows.reduce((s, r) => s + r.y, 0),
      fit_mature_days: MODEL.odds_mature_days,
      brier_base_10fold: round4(base10),
      brier_base_walkforward: round4(baseWf),
      brier_10fold: round4(brier10),
      brier_walkforward: round4(brierWf),
      brier_base_10fold_all: round4(base10All),
      brier_base_walkforward_all: round4(baseWfAll),
      brier_10fold_all: round4(brier10All),
      brier_walkforward_all: round4(brierWfAll),
      terms,
      kept_terms: kept,
      selection_steps: selectionSteps,
      coefficients,
    },
    oddsBySlug,
  };
}

// ---- The three comparable lenses ------------------------------------------------------------------

/** One named comparable protocol behind a lens, with the figures a reader needs to audit it. */
export interface Comp {
  slug: string;
  name: string;
  mcap_usd: number;
  tvl_usd: number;
  ratio: number;
}

/** One lens's answer: the multiple it reads, how many peers stand behind it, its implied value. */
export interface Lens {
  multiple: number;
  peers: number;
  implied_usd: number;
  comps: Comp[];
}

/** A lens's peer set priced: shrunk median of its ratios toward the universe, top comps named. */
function priceLens(pool: PricedPeer[], global: number, p: SnapshotProtocol, adj: Adjustments): Lens {
  const n = pool.length;
  const multiple = n === 0 ? global : Math.min((n * median(pool.map((x) => x.ratio)) + MODEL.peer_shrink_k * global) / (n + MODEL.peer_shrink_k), MODEL.multiple_cap);
  const comps = [...pool]
    .sort((x, y) => y.p.tvl_usd - x.p.tvl_usd || (x.p.slug < y.p.slug ? -1 : 1))
    .slice(0, 5)
    .map((x) => ({ slug: x.p.slug, name: x.p.name, mcap_usd: x.p.mcap_usd!, tvl_usd: x.p.tvl_usd, ratio: round4(x.ratio) }));
  return { multiple: round4(multiple), peers: n, implied_usd: Math.max(1, Math.round(p.tvl_usd * multiple * adj.total)), comps };
}

/** The three independent comparable sets one protocol is cross-examined against. */
export function lensesFor(
  p: SnapshotProtocol,
  adj: Adjustments,
  peers: PricedPeer[],
  global: number,
): { category: Lens; chain: Lens; scale: Lens; distinctPeers: number } {
  const category = priceLens(peers.filter((x) => (x.p.category ?? 'Uncategorised') === (p.category ?? 'Uncategorised')), global, p, adj);
  const mainChain = p.chains[0];
  const chain = priceLens(mainChain !== undefined ? peers.filter((x) => x.p.chains.includes(mainChain)) : [], global, p, adj);
  const lo = p.tvl_usd / MODEL.scale_band;
  const hi = p.tvl_usd * MODEL.scale_band;
  const scale = priceLens(peers.filter((x) => x.p.tvl_usd >= lo && x.p.tvl_usd <= hi), global, p, adj);
  const distinct = new Set<string>();
  for (const lens of [category, chain, scale]) for (const c of lens.comps) distinct.add(c.slug);
  // Distinct counts every priced peer behind the lenses, not only the five named per lens.
  const counted = new Set<string>();
  for (const x of peers) {
    const inCategory = (x.p.category ?? 'Uncategorised') === (p.category ?? 'Uncategorised');
    const inChain = mainChain !== undefined && x.p.chains.includes(mainChain);
    const inScale = x.p.tvl_usd >= lo && x.p.tvl_usd <= hi;
    if (inCategory || inChain || inScale) counted.add(x.p.slug);
  }
  return { category, chain, scale, distinctPeers: counted.size };
}

// ---- Evidence, flags, confidence ------------------------------------------------------------------

/** How much peer evidence stands behind a multiple, graded for the reader. */
export type Evidence = 'deep' | 'fair' | 'thin' | 'universe';

/** The evidence grade for a peer count: 8+ prints is a market, 1–2 is an anecdote with shrinkage. */
export function evidenceFor(peerCount: number): Evidence {
  if (peerCount >= 8) return 'deep';
  if (peerCount >= 3) return 'fair';
  if (peerCount >= 1) return 'thin';
  return 'universe';
}

/**
 * The warnings one protocol's own record raises, in the order a reader should meet them.
 * Every flag is a threshold on a figure the row itself publishes; none names a protocol.
 */
export function flagsFor(
  p: SnapshotProtocol,
  v: { peer: CategoryMultiple; momentumMult: number; age: number | null; lensSpread: number; product: boolean },
): string[] {
  const flags: string[] = [];
  if (v.product) flags.push('traded-parent-product');
  if (v.peer.peers === 0) flags.push('no-category-peers');
  else if (v.peer.peers <= 2) flags.push('thin-evidence');
  if (v.lensSpread >= MODEL.lens_disagree_spread) flags.push('lenses-disagree');
  if (typeof p.change_7d === 'number' && Number.isFinite(p.change_7d) && p.change_7d <= -15) flags.push('tvl-falling-fast');
  if (v.momentumMult >= 1.45) flags.push('one-hot-week');
  if (v.age === null) flags.push('age-unrecorded');
  else if (v.age < 180) flags.push('young');
  if (p.chains.length <= 1) flags.push('single-chain');
  return flags;
}

/**
 * A 0–100 signal score for the reader's eye, separate from the ranking: how much of the board's
 * own range this row covers on size, momentum, track record and reach. Rank is implied value
 * alone; the signal only says where a farmer's hour is best spent first.
 */
export function conviction(p: SnapshotProtocol, age: number | null, growthPct: number, logTvlMin: number, logTvlMax: number): number {
  const logTvl = Math.log10(Math.max(p.tvl_usd, 1));
  const tvlN = logTvlMax > logTvlMin ? (logTvl - logTvlMin) / (logTvlMax - logTvlMin) : 0.5;
  const momN = (growthPct - MODEL.momentum_floor_pct) / (MODEL.momentum_cap_pct - MODEL.momentum_floor_pct);
  const ageN = Math.min(age ?? MODEL.unknown_age_days, MODEL.maturity_days) / MODEL.maturity_days;
  const footN = Math.min(p.chains.length, 8) / 8;
  return Math.max(1, Math.min(100, Math.round(100 * (0.45 * tvlN + 0.25 * momN + 0.2 * ageN + 0.1 * footN))));
}

/**
 * A 0–100 confidence in the row's own number, from published parts: half from how many distinct
 * priced peers stand behind its three lenses (24 or more saturates), half from how closely the
 * lenses agree (a spread of 1.5 or more — the flag threshold — scores that half at zero).
 */
export function confidenceFor(distinctPeers: number, lensSpread: number): number {
  const evidenceHalf = Math.min(distinctPeers, 24) / 24;
  const agreementHalf = Math.max(0, 1 - lensSpread / MODEL.lens_disagree_spread);
  return Math.max(1, Math.min(100, Math.round(100 * (0.5 * evidenceHalf + 0.5 * agreementHalf))));
}

// ---- Farm plans, netted -----------------------------------------------------------------------------

/** What one transaction costs on a chain, in words and in the dollars the netting uses. */
function gasProfile(chain: string): { perTx: string; weekly: string; perTxUsd: number; weeklyUsd: number } {
  if (chain === 'Ethereum') return { perTx: 'about $12-30 of mainnet gas per transaction at typical fees', weekly: 'about $15-35 of mainnet gas a week', perTxUsd: 21, weeklyUsd: 25 };
  if (chain === 'Solana') return { perTx: 'well under $0.05 of network fees per transaction', weekly: 'under $1 of network fees a week', perTxUsd: 0.05, weeklyUsd: 0.5 };
  const cheap = ['Arbitrum', 'Base', 'Optimism', 'zkSync Era', 'Linea', 'Scroll', 'Mantle', 'Blast', 'Mode', 'Polygon', 'BSC', 'Avalanche', 'Fantom', 'Sonic', 'Berachain', 'Monad', 'Hyperliquid L1'];
  if (cheap.includes(chain)) return { perTx: 'about $0.10-$1 of gas per transaction', weekly: 'about $1-3 of gas a week', perTxUsd: 0.5, weeklyUsd: 2 };
  return { perTx: 'about $0.10-$2 of gas per transaction', weekly: 'about $1-4 of gas a week', perTxUsd: 1, weeklyUsd: 2.5 };
}

/** The first chain a protocol names, or a neutral phrase when it names none. */
function chainOf(p: SnapshotProtocol): string {
  return p.chains.length > 0 ? p.chains[0]! : 'its main chain';
}

/** How much capital a farm position needs: 0.02% of the protocol's TVL (at least $50), so the claim the plan farms toward scales with the room it farms in — a fixed $250 buys cents of claim on a billion-dollar protocol and nothing on a small one. */
function capitalFor(p: SnapshotProtocol): number {
  return Math.max(MODEL.farm_capital_min_usd, Math.round((p.tvl_usd * MODEL.farm_capital_pct) / 10) * 10);
}

/** How long a qualifying window runs, from the protocol's age: younger rooms count over more snapshots. */
function holdDaysFor(age: number | null): number {
  if (age === null) return 45;
  if (age < 180) return 60;
  if (age < 540) return 45;
  return 30;
}

interface Playbook {
  open: (name: string, chain: string, capital: number) => string;
  second: (name: string, chain: string, capital: number) => string;
  weekly: (name: string, chain: string) => string;
}

/** The category's playbook: the position to open, the second qualifying action, the weekly habit. */
function playbookFor(p: SnapshotProtocol): Playbook {
  const c = (p.category ?? '').toLowerCase();
  if (c.includes('dex') || c.includes('amm')) {
    return {
      open: (n, ch, $) => `Provide $${$} split evenly between ETH and USDC in ${n}'s deepest pool on ${ch}, and keep the LP position open rather than hopping pools.`,
      second: (n, ch, $) => `Route two or three real swaps of about $${Math.max(25, Math.round($ / 4))} each through ${n} on ${ch} in the same week, so the wallet shows both sides of the market.`,
      weekly: (n) => `Rebalance the LP range if the pool offers one and add one small swap through ${n}; steady two-sided activity is what points seasons count.`,
    };
  }
  if (c.includes('lend') || c.includes('cdp') || c.includes('collateral')) {
    return {
      open: (n, ch, $) => `Supply $${$} of USDC to ${n} on ${ch} as collateral and leave it supplied; do not supply and withdraw inside the same week.`,
      second: (n, ch, $) => `Borrow about $${Math.round($ * 0.4)} against the position on ${n}, hold it for at least a week, then repay in full so the wallet carries a complete borrow cycle.`,
      weekly: (n) => `Top the supply up by a small amount or adjust the borrow on ${n} once a week; a live, changing position reads as use, not parking.`,
    };
  }
  if (c.includes('bridge') || c.includes('cross chain')) {
    return {
      open: (n, ch, $) => `Bridge $${$} of USDC from Ethereum to ${ch} through ${n}, then put the bridged funds to work in one app on the far side the same day.`,
      second: (n, ch, $) => `Bridge a smaller amount, about $${Math.max(25, Math.round($ / 4))}, back through ${n} a week later, so the wallet has honest routes in both directions.`,
      weekly: (n) => `Make one small bridge through ${n} each week and use the destination chain afterwards; volume with a purpose counts more than round trips.`,
    };
  }
  if (c.includes('staking') || c.includes('restaked')) {
    return {
      open: (n, ch, $) => `Mint $${$} of ${n}'s receipt token on ${ch} with the underlying asset and hold the receipt in the farming wallet; do not sell it into a pool the same week.`,
      second: (n, ch, $) => `Put about $${Math.max(25, Math.round($ / 4))} of the receipt token to work in the deepest pool or vault that lists it on ${ch}, so the wallet both holds and supplies it.`,
      weekly: (n) => `Check the receipt token's exchange rate and ${n}'s programme page once a week; staking rooms count holders across snapshots, not churn.`,
    };
  }
  if (c.includes('cex') || c.includes('exchange')) {
    return {
      open: (n, ch, $) => `Complete ${n}'s account verification, deposit $${$}, and subscribe it to the exchange's launchpool or earn product rather than leaving the balance idle.`,
      second: (n, ch, $) => `Take the smallest allocation in one live launchpool campaign on ${n} and hold whatever it farms until that campaign's distribution ends.`,
      weekly: (n) => `Check ${n}'s launchpool calendar once a week and roll the deposit into the next campaign when one closes; idle balances earn nothing.`,
    };
  }
  if (c.includes('perpetual') || c.includes('derivative') || c.includes('options')) {
    return {
      open: (n, ch, $) => `Deposit $${$} of USDC as margin on ${n} and open one small hedged position, sized so a bad day costs a few dollars, not the farm.`,
      second: (n, ch) => `Close and reopen the hedge on ${n} once after a week, keeping total volume modest and the account consistently active rather than churned.`,
      weekly: (n) => `Place one or two small trades on ${n} each week and keep margin parked there between them; continuity is the signal.`,
    };
  }
  if (c.includes('basis')) {
    return {
      open: (n, ch, $) => `Fund $${$} on ${n} and open its standard basis position, half spot and half hedge, exactly as its own interface composes it.`,
      second: (n, ch, $) => `Add about $${Math.max(25, Math.round($ / 4))} to the basis position after the first funding week so the wallet's balance grows into the season.`,
      weekly: (n) => `Check the position's funding and health on ${n} once a week and top up margin if it drifts; basis farms pay the patient, not the busy.`,
    };
  }
  if (c.includes('rwa')) {
    return {
      open: (n, ch, $) => `Complete ${n}'s onboarding on ${ch} if it asks for it, then mint $${$} of its yield-bearing asset and hold it in the farming wallet.`,
      second: (n, ch, $) => `Add a second mint of about $${Math.max(25, Math.round($ / 4))} on ${n} a week later, so the holding has more than one dated entry.`,
      weekly: (n) => `Hold the asset and check ${n}'s attestations page once a week; for real-world-asset rooms the qualifying act is staying invested.`,
    };
  }
  if (c.includes('privacy')) {
    return {
      open: (n, ch, $) => `Deposit $${$} into ${n}'s shielded pool on ${ch} from the farming wallet and keep the note or receipt the interface gives you.`,
      second: (n, ch, $) => `Make one private transfer of about $${Math.max(25, Math.round($ / 4))} to a second wallet you control through ${n}, following its own guide.`,
      weekly: (n) => `Make one small shielded transaction on ${n} each week; private rooms count distinct active days, not size.`,
    };
  }
  if (c.includes('stable')) {
    return {
      open: (n, ch, $) => `Mint or deposit $${$} of the stable asset through ${n} on ${ch} and hold the balance in the farming wallet.`,
      second: (n, ch, $) => `Provide about $${Math.max(25, Math.round($ / 4))} of the stable asset to its main liquidity pool on ${ch}, so the wallet both holds and supplies it.`,
      weekly: (n) => `Mint or redeem a small amount through ${n} once a week to keep the wallet's history current on both sides.`,
    };
  }
  if (c.includes('yield') || c.includes('curator') || c.includes('allocator') || c.includes('aggregator')) {
    return {
      open: (n, ch, $) => `Deposit $${$} of USDC into ${n}'s flagship vault on ${ch} and keep the vault shares in the farming wallet.`,
      second: (n, ch, $) => `Split a second $${Math.max(25, Math.round($ / 4))} into another of ${n}'s vaults on ${ch}, so the wallet follows more than one strategy.`,
      weekly: (n) => `Review the vault positions on ${n} once a week and move a small amount between them only when a strategy closes; churn is not the signal, tenure is.`,
    };
  }
  if (c.includes('launchpad') || c.includes('launch')) {
    return {
      open: (n, ch, $) => `Register the farming wallet on ${n} and stake or commit $${$} toward its next launch allocation on ${ch}.`,
      second: (n, ch) => `Take part in one live launch on ${n} at the smallest tier, completing every step its page lists, including any holding period.`,
      weekly: (n) => `Check ${n}'s launch calendar once a week and keep the commitment in place between launches.`,
    };
  }
  return {
    open: (n, ch, $) => `Deposit $${$} of USDC into ${n} on ${ch} through its own interface and keep the position open.`,
    second: (n, ch, $) => `Make one more qualifying transaction of about $${Math.max(25, Math.round($ / 4))} on ${n} a week later, so the wallet shows a pattern, not a single touch.`,
    weekly: (n) => `Use ${n} once a week in the way its own dashboard counts, and keep the position open between visits.`,
  };
}

/** A step as one string: the action, then what it costs and how long it takes, inside the gate's bounds. */
function stepText(text: string, cost: string, time: string): string {
  let s = `${text} Cost: ${cost}. Time: ${time}.`;
  if (s.length > 600) s = `${s.slice(0, 596)}...`;
  if (s.length < 20) s = `${s} Keep the position open and the log current.`;
  return s;
}

/** The plan's own hours, from its steps' stated minutes: 65 once (10 setup + 15 open + 10 second action + 10 second position + 20 claim and unwind) and 30 a week over the hold (10 weekly habit + 10 eligibility check + 10 watching). farmSteps and farmEconomics must agree on these two numbers. */
const FARM_ONCE_MINUTES = 65;
const FARM_WEEKLY_MINUTES = 30;

/**
 * One protocol's farm plan: ten steps built from its own record — its category's playbook,
 * its first chain's gas prices, capital sized to its TVL and a hold window scaled to its
 * age — plus a numeric exit rule: withdraw the whole position if its TVL prints 17%
 * under the snapshot's figure on two weekly checks in a row. Two protocols share a step
 * only where the step is the same advice for everyone (wallet hygiene, claiming safely),
 * and even there the figures are the protocol's own.
 */
export function farmSteps(p: SnapshotProtocol, age: number | null): string[] {
  const chain = chainOf(p);
  const gas = gasProfile(chain);
  const capital = capitalFor(p);
  const hold = holdDaysFor(age);
  const play = playbookFor(p);
  const second = Math.max(25, Math.round(capital / 4));
  const exitTvl = Math.round(p.tvl_usd * 0.83).toLocaleString('en-US');
  const snapshotTvl = Math.round(p.tvl_usd).toLocaleString('en-US');
  return [
    stepText(
      `Start from a fresh wallet that holds only the funds you mean to farm ${p.name} with, keep its seed phrase offline, and send one small test transaction first.`,
      'under $3 to set up, plus the test transaction',
      '10 minutes',
    ),
    stepText(play.open(p.name, chain, capital), `$${capital} of capital, ${gas.perTx}`, '15 minutes to set up'),
    stepText(play.second(p.name, chain, capital), gas.perTx, '10 minutes, a week after the first step'),
    stepText(
      `Split a second $${second} into a second position in ${p.name} on ${chain} — a different pool, vault or market from the first — so the wallet follows more than one of its strategies instead of one touch.`,
      gas.perTx,
      '10 minutes, a week after the second step',
    ),
    stepText(play.weekly(p.name, chain), gas.weekly, '10 minutes a week'),
    stepText(
      `Check ${p.name}'s points dashboard or programme page once a week and confirm the farming wallet still qualifies; record the date and any change in the farm log.`,
      'nothing to check',
      '10 minutes a week',
    ),
    stepText(
      `Hold the position for at least ${hold} days so the activity stands in more than one weekly snapshot, and keep a farm log of the wallet, the dates and every transaction hash.`,
      `the $${capital} stays in the position for the whole window`,
      `${hold} days`,
    ),
    stepText(
      `Withdraw the whole position if ${p.name}'s TVL prints below $${exitTvl} — 17% under the $${snapshotTvl} in this snapshot — on two weekly checks in a row; a falling TVL means the room is emptying faster than any claim is worth.`,
      'nothing unless the rule fires, then one unwind’s gas',
      'checked in the weekly review',
    ),
    stepText(
      `Watch ${p.name}'s own page and announcements for a points programme or a token announcement, and claim only from links the protocol itself publishes.`,
      'nothing to watch, and never pay a fee to claim',
      '10 minutes a week of watching',
    ),
    stepText(
      `Claim the distribution when its window opens, then unwind the position once the claim window closes and log the final balances.`,
      'one unwind’s gas',
      '20 minutes to unwind',
    ),
  ];
}

/** The farm verdicts, from the thresholds the methodology states. */
export type FarmVerdict = 'farm' | 'thin' | 'skip';

/** One row's farm plan, netted: what it costs all-in, and whether the row earns the spend. */
export interface FarmEconomics {
  capital_usd: number;
  hold_days: number;
  plan_cost_usd: number;
  cost_pct_of_implied: number;
  verdict: FarmVerdict;
  verdict_reason: string;
  /** Radar-6: the odds-weighted claim the plan farms toward, at the plan's own size. */
  expected_claim_usd: number;
  /** Radar-6: the plan's own hours — the step texts' minutes, summed. */
  plan_hours: number;
  /** Radar-6: (expected claim − plan cost) per plan hour, benchmarked on the method page. */
  net_per_hour_usd: number;
}

/**
 * The netting: the plan's gas over its own hold window (open, second action, second
 * position and unwind at the chain's per-transaction price, plus the weekly habit at the
 * chain's weekly price — the setup test transaction is the step's own under-$3, not gas),
 * priced at the chain's mid estimates — capital is a position, not a cost, and is stated
 * separately.
 *
 * Radar-7 takes the verdict from the net itself, because radar-6 farmed rows whose
 * NET/HOUR was negative: the old verdict compared the plan's cost to the whole implied
 * value while the farmer's actual claim was cents on a fixed $250 position. Now a row
 * farms only when its plan nets at least $25 an hour at its own size and the claim covers
 * the plan's cost; it is thin when it covers its gas but not the floor; anything else is
 * a skip — including a price that rests on the universe median alone, which no net can
 * rescue. The plan's time is the sum of its own steps' stated minutes (65 once, 30 a
 * week over the hold), and the claim it farms toward is the row's odds-weighted implied
 * value times the published 10% drop share times the plan's pro-rata share of the
 * protocol (capital over TVL plus capital). NET/HOUR is that claim minus the plan's
 * cost, over the plan's hours.
 */
export function farmEconomics(
  p: SnapshotProtocol,
  age: number | null,
  evidence: Evidence,
  implied: number,
): FarmEconomics {
  const gas = gasProfile(chainOf(p));
  const capital = capitalFor(p);
  const hold = holdDaysFor(age);
  const weeks = Math.ceil(hold / 7);
  const cost = round2(gas.perTxUsd * 4 + gas.weeklyUsd * weeks);
  const pct = implied > 0 ? cost / implied : 1;
  const planHours = (FARM_ONCE_MINUTES + FARM_WEEKLY_MINUTES * weeks) / 60;
  const expectedClaim = implied * MODEL.farm_drop_share * (capital / Math.max(p.tvl_usd + capital, 1));
  const netPerHour = (expectedClaim - cost) / planHours;
  let verdict: FarmVerdict;
  let reason: string;
  if (evidence === 'universe') {
    verdict = 'skip';
    reason = 'the implied value rests on the universe median alone — no peer in its category prices it, so the plan’s cost buys a guess, not a claim';
  } else if (netPerHour >= MODEL.hourly_floor_usd && expectedClaim > cost) {
    verdict = 'farm';
    reason = `nets $${round2(netPerHour)} an hour at its $${capital} size, above the $${MODEL.hourly_floor_usd} floor, and the expected claim of $${round2(expectedClaim)} covers the $${cost} plan cost`;
  } else if (netPerHour >= 0) {
    verdict = 'thin';
    reason = `nets $${round2(netPerHour)} an hour — it covers its $${cost} gas but not the $${MODEL.hourly_floor_usd} floor for a full-size farm, so size it down from the plan`;
  } else {
    verdict = 'skip';
    reason = `nets $${round2(netPerHour)} an hour — the expected claim of $${round2(expectedClaim)} does not cover the $${cost} plan cost, so farming it loses money`;
  }
  return {
    capital_usd: capital,
    hold_days: hold,
    plan_cost_usd: cost,
    cost_pct_of_implied: round4(pct),
    verdict,
    verdict_reason: reason,
    expected_claim_usd: round2(expectedClaim),
    plan_hours: round2(planHours),
    net_per_hour_usd: round2(netPerHour),
  };
}

// ---- The board -------------------------------------------------------------------------------------

/** One row of board.json: the ranked board's row, its fitted price, its evidence and its plan. */
export interface BoardRow {
  rank: number;
  slug: string;
  name: string;
  category: string | null;
  chains: string[];
  tvl_usd: number;
  change_7d: number | null;
  mcap_usd: number | null;
  listed_at: string | null;
  gecko_id: string | null;
  symbol: string | null;
  token_status: 'pre-token';
  watchlist: boolean;
  /** Why this row is a product of a traded token, or null when it stands alone. */
  product_reason: string | null;
  age_days: number | null;
  implied_value_usd: number;
  implied_low_usd: number;
  implied_high_usd: number;
  rank_low: number;
  rank_high: number;
  evidence: Evidence;
  confidence: number;
  flags: string[];
  conviction: number;
  model: {
    fitted_model: string;
    /** The fitted model's value before the product discount: the business the TVL describes. */
    gross_value_usd: number;
    /** The product discount applied to the gross value: 1 when the row stands alone. */
    product_haircut: number;
    /** Radar-6: the value if a token launches — gross value times the product discount. */
    value_if_launches_usd: number;
    /** Radar-6: the record's token odds for this protocol, from the fitted odds model. */
    token_odds: number;
    peer_multiple: number;
    peer_multiple_p25: number;
    peer_multiple_p75: number;
    peer_count: number;
    global_multiple: number;
    momentum_multiplier: number;
    maturity_multiplier: number;
    footprint_multiplier: number;
    lens_category_usd: number;
    lens_chain_usd: number;
    lens_scale_usd: number;
    lens_category_multiple: number;
    lens_chain_multiple: number;
    lens_scale_multiple: number;
    lens_category_peers: number;
    lens_chain_peers: number;
    lens_scale_peers: number;
    lens_spread: number;
    distinct_peers: number;
  };
  comps: { category: Comp[]; chain: Comp[]; scale: Comp[] };
  farm: FarmEconomics;
  farm_steps: string[];
}

/** A token-bearing protocol, shown apart from the board at the market's own value. */
export interface LiveRow {
  slug: string;
  name: string;
  category: string | null;
  chains: string[];
  tvl_usd: number;
  mcap_usd: number | null;
  change_7d: number | null;
  mcap_tvl: number | null;
}

/** Everything the dashboard renders: the board, the launched set and the model. */
export interface RadarData {
  as_of: string;
  source: string;
  floor_usd: number;
  model_version: string;
  model: typeof MODEL;
  stats: {
    protocols: number;
    pre_token: number;
    board_size: number;
    watchlist_size: number;
    live_size: number;
    products_size: number;
    token_bearing: number;
    peers_priced: number;
    aggregate_implied_usd: number;
    global_multiple: number;
    avg_distinct_peers: number;
    median_token_odds: number;
    median_net_per_hour_usd: number;
    farm_verdicts: { farm: number; thin: number; skip: number };
  };
  validation: Validation;
  odds: OddsReport;
  integrity: IntegrityReport;
  categories: { category: string; peers: number; multiple: number; multiple_p25: number; multiple_p75: number; evidence: Evidence }[];
  rows: BoardRow[];
  live: LiveRow[];
}

/** Why the snapshot is not one this model can score. */
export class SnapshotError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'SnapshotError';
  }
}

/** The snapshot out of a file's text, refused unless it is the shape the model scores. */
export function parseSnapshot(text: string): Snapshot {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    throw new SnapshotError('snapshot.json is not JSON');
  }
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) throw new SnapshotError('snapshot.json is not a JSON object');
  const o = raw as Record<string, unknown>;
  if (typeof o.as_of !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(o.as_of)) throw new SnapshotError('snapshot.json has no as_of date');
  if (typeof o.source !== 'string') throw new SnapshotError('snapshot.json has no source');
  if (typeof o.floor_usd !== 'number' || !Number.isSafeInteger(o.floor_usd) || o.floor_usd <= 0) throw new SnapshotError('snapshot.json has no floor_usd');
  if (!Array.isArray(o.protocols)) throw new SnapshotError('snapshot.json has no protocols array');
  if (!Array.isArray(o.watchlist) || o.watchlist.some((s) => typeof s !== 'string')) throw new SnapshotError('snapshot.json has no watchlist of slugs');
  const protocols = o.protocols.map((v, i) => {
    if (typeof v !== 'object' || v === null || Array.isArray(v)) throw new SnapshotError(`snapshot.json's protocol ${i} is not an object`);
    const p = v as Record<string, unknown>;
    if (typeof p.slug !== 'string' || typeof p.name !== 'string' || typeof p.tvl_usd !== 'number' || !Number.isFinite(p.tvl_usd)) {
      throw new SnapshotError(`snapshot.json's protocol ${i} lacks a slug, a name or a TVL`);
    }
    return {
      slug: p.slug,
      name: p.name,
      category: typeof p.category === 'string' ? p.category : null,
      chains: Array.isArray(p.chains) ? p.chains.filter((c): c is string => typeof c === 'string') : [],
      tvl_usd: p.tvl_usd,
      change_7d: typeof p.change_7d === 'number' && Number.isFinite(p.change_7d) ? p.change_7d : null,
      mcap_usd: typeof p.mcap_usd === 'number' && Number.isFinite(p.mcap_usd) ? p.mcap_usd : null,
      listed_at: typeof p.listed_at === 'string' ? p.listed_at : null,
      gecko_id: typeof p.gecko_id === 'string' ? p.gecko_id : null,
      symbol: typeof p.symbol === 'string' ? p.symbol : null,
    };
  });
  return { as_of: o.as_of, source: o.source, floor_usd: o.floor_usd, protocols, watchlist: o.watchlist as string[] };
}

/**
 * The protocols the board ranks: the watchlist whole, plus every protocol that records no
 * token — products of traded tokens included, priced with their discount. The board's subject
 * is the pre-token universe entire; the house's watchlist is its floor, never its ceiling.
 */
function boardCandidates(snapshot: Snapshot): SnapshotProtocol[] {
  const index = new Map(snapshot.protocols.map((p) => [p.slug, p]));
  const chosen = new Map<string, SnapshotProtocol>();
  for (const slug of snapshot.watchlist) {
    const p = index.get(slug);
    if (p !== undefined) chosen.set(slug, p);
  }
  for (const p of snapshot.protocols) {
    if (!chosen.has(p.slug) && !recordsToken(p)) chosen.set(p.slug, p);
  }
  return [...chosen.values()];
}

/** Everything one snapshot analysis computes once and both builders share. */
interface Analysis {
  peers: PricedPeer[];
  validation: Validation;
  calibration: ResidualCalibration;
  table: ReturnType<typeof categoryMultiples>;
  odds: OddsReport;
  oddsBySlug: Map<string, number>;
}

const analysisCache = new WeakMap<Snapshot, Analysis>();

/**
 * Run the snapshot's analysis once — priced peers, the two-test contest, the category table
 * and the odds fit — and share it between the board builder and the radar builder. Every part
 * is a deterministic function of the snapshot, so sharing changes no figure, only the runtime.
 */
function analyze(snapshot: Snapshot): Analysis {
  const cached = analysisCache.get(snapshot);
  if (cached !== undefined) return cached;
  const peers = pricedPeers(snapshot);
  const oddsFit = fitTokenOdds(snapshot);
  const validation = runValidation(peers);
  const analysis: Analysis = {
    peers,
    validation,
    calibration: residualCalibration(peers, validation.winner),
    table: categoryMultiples(peers),
    odds: oddsFit.report,
    oddsBySlug: oddsFit.oddsBySlug,
  };
  analysisCache.set(snapshot, analysis);
  return analysis;
}

/** The board, strongest first: fitted price, refit ranges, lenses, comps, netted farm plans. */
export function buildBoard(snapshot: Snapshot): BoardRow[] {
  const { peers, validation, calibration, table, oddsBySlug } = analyze(snapshot);
  const winner = CANDIDATES.find((c) => c.id === validation.winner)!;
  const predict = winner.fit(peers);
  const candidates = boardCandidates(snapshot);
  const logTvls = candidates.map((p) => Math.log10(Math.max(p.tvl_usd, 1)));
  const logMin = Math.min(...logTvls);
  const logMax = Math.max(...logTvls);
  const watch = new Set(snapshot.watchlist);
  const scored = candidates.map((p) => {
    const adj = adjustmentsFor(p, snapshot.as_of);
    const product = productInfo(p);
    const haircut = product?.haircut ?? 1;
    // The odds a row is priced with are the odds it publishes: boardIssue re-derives the
    // implied value from the printed (four-decimal) token odds, so the price is computed
    // from that same rounded figure. Pricing from the fit's full-precision odds instead
    // would break the printed identity by launch value x the rounding gap on any large row.
    const odds = round4(oddsBySlug.get(p.slug) ?? 0);
    // The fitted model prices the business the TVL describes; a product of a traded token is
    // then cut to the share of that value its own token could claim; radar-6 then weights the
    // result by the record's token odds. The row prints every step: gross, launch value, odds.
    const gross = Math.max(1, Math.round(predict(p, adj)));
    const launchValue = Math.max(1, Math.round(gross * haircut));
    const implied = Math.max(1, Math.round(launchValue * odds));
    const lens = lensesFor(p, adj, peers, table.global);
    const lensValues = [lens.category.implied_usd, lens.chain.implied_usd, lens.scale.implied_usd];
    // The lenses cross-examine the business, so their spread is read against the gross value:
    // the product discount is a stated step after the comparison, not part of the disagreement.
    const spread = (Math.max(...lensValues) - Math.min(...lensValues)) / Math.max(gross, 1);
    const peer = table.byCategory.get(p.category ?? 'Uncategorised') ?? {
      category: p.category ?? 'Uncategorised',
      peers: 0,
      raw_median: null,
      multiple: table.global,
      p25: table.globalP25,
      p75: table.globalP75,
    };
    // Radar-7: the printed range is the residual calibration's band for this row's TVL —
    // point ×/÷ 10^q80 — so the range describes the odds-weighted figure the row prints.
    const half = bandFor(calibration, p.tvl_usd).q80_abs_log_err;
    const low = Math.max(1, Math.round(implied / Math.pow(10, half)));
    const high = Math.round(implied * Math.pow(10, half));
    const signal = conviction(p, adj.age, adj.growthPct, logMin, logMax);
    const evidence = evidenceFor(peer.peers);
    const confidence = confidenceFor(lens.distinctPeers, spread);
    return {
      p,
      adj,
      product,
      gross,
      haircut,
      launchValue,
      odds,
      implied,
      low,
      high,
      rankLow: 0, // filled below, once every row's point estimate is known
      rankHigh: 0,
      lens,
      spread,
      peer,
      signal,
      evidence,
      confidence,
      flags: flagsFor(p, { peer, momentumMult: adj.momentumMult, age: adj.age, lensSpread: spread, product: product !== null }),
      farm: farmEconomics(p, adj.age, evidence, implied),
    };
  });
  // Radar-7: a row's rank range is the rank its high and low values would take among the
  // board's own point estimates — rank_low is the best (smallest-numbered) rank the row's
  // high value would take, rank_high the worst rank its low value would take, so a wide
  // band honestly spans many ranks and a narrow one few.
  const implieds = scored.map((s) => s.implied);
  scored.forEach((s, i) => {
    s.rankLow = 1 + implieds.filter((v, j) => j !== i && v > s.high).length;
    s.rankHigh = 1 + implieds.filter((v, j) => j !== i && v > s.low).length;
  });
  scored.sort((a, b) => b.implied - a.implied || (a.p.slug < b.p.slug ? -1 : a.p.slug > b.p.slug ? 1 : 0));
  return scored.map((s, i) => ({
    rank: i + 1,
    slug: s.p.slug,
    name: s.p.name,
    category: s.p.category,
    chains: s.p.chains,
    tvl_usd: s.p.tvl_usd,
    change_7d: s.p.change_7d,
    mcap_usd: s.p.mcap_usd,
    listed_at: s.p.listed_at,
    gecko_id: s.p.gecko_id,
    symbol: s.p.symbol,
    token_status: 'pre-token' as const,
    watchlist: watch.has(s.p.slug),
    product_reason: s.product?.reason ?? null,
    age_days: s.adj.age,
    implied_value_usd: s.implied,
    implied_low_usd: s.low,
    implied_high_usd: s.high,
    rank_low: Math.min(s.rankLow, i + 1),
    rank_high: Math.max(s.rankHigh, i + 1),
    evidence: s.evidence,
    confidence: s.confidence,
    flags: s.flags,
    conviction: s.signal,
    model: {
      fitted_model: validation.winner,
      gross_value_usd: s.gross,
      product_haircut: s.haircut,
      value_if_launches_usd: s.launchValue,
      token_odds: s.odds,
      peer_multiple: round4(s.peer.multiple),
      peer_multiple_p25: round4(s.peer.p25),
      peer_multiple_p75: round4(s.peer.p75),
      peer_count: s.peer.peers,
      global_multiple: round4(table.global),
      momentum_multiplier: round4(s.adj.momentumMult),
      maturity_multiplier: round4(s.adj.maturityMult),
      footprint_multiplier: round4(s.adj.footprintMult),
      lens_category_usd: s.lens.category.implied_usd,
      lens_chain_usd: s.lens.chain.implied_usd,
      lens_scale_usd: s.lens.scale.implied_usd,
      lens_category_multiple: s.lens.category.multiple,
      lens_chain_multiple: s.lens.chain.multiple,
      lens_scale_multiple: s.lens.scale.multiple,
      lens_category_peers: s.lens.category.peers,
      lens_chain_peers: s.lens.chain.peers,
      lens_scale_peers: s.lens.scale.peers,
      lens_spread: round4(s.spread),
      distinct_peers: s.lens.distinctPeers,
    },
    comps: { category: s.lens.category.comps, chain: s.lens.chain.comps, scale: s.lens.scale.comps },
    farm: s.farm,
    farm_steps: farmSteps(s.p, s.adj.age),
  }));
}

// ---- The integrity strip (radar-6) ---------------------------------------------------------------

/** One snapshot field's completeness over the whole record. */
export interface IntegrityField {
  field: string;
  present: number;
  missing_pct: number;
}

/** One published integrity check: what was verified, whether it held, and the figures. */
export interface IntegrityCheck {
  label: string;
  ok: boolean;
  detail: string;
}

/**
 * The integrity strip: the data-quality facts and self-checks behind every score on the
 * board — field completeness over the whole snapshot, what the board rows themselves are
 * missing, how much of the record the priced peers cover, how stale the record is, and the
 * checks the board must pass before it may publish. Every figure is computed from the
 * snapshot and the finished board; nothing here is asserted.
 */
export interface IntegrityReport {
  fields: IntegrityField[];
  board_missing: { category_pct: number; change_7d_pct: number; listed_at_pct: number; no_chains_pct: number };
  cap_coverage_pct: number;
  growth_coverage_pct: number;
  median_age_days: number;
  listed_within_90d_pct: number;
  newest_listed_at: string | null;
  oldest_listed_at: string | null;
  checks: IntegrityCheck[];
}

function buildIntegrity(
  snapshot: Snapshot,
  board: BoardRow[],
  counts: { peersPriced: number; launched: number },
  publishedAggregate: number,
): IntegrityReport {
  const all = snapshot.protocols;
  const n = Math.max(all.length, 1);
  const fieldDefs: { field: string; present: (p: SnapshotProtocol) => boolean }[] = [
    { field: 'slug', present: (p) => typeof p.slug === 'string' && p.slug.length > 0 },
    { field: 'name', present: (p) => typeof p.name === 'string' && p.name.length > 0 },
    { field: 'category', present: (p) => p.category !== null },
    { field: 'chains', present: (p) => p.chains.length > 0 },
    { field: 'tvl_usd', present: (p) => typeof p.tvl_usd === 'number' && Number.isFinite(p.tvl_usd) },
    { field: 'change_7d', present: (p) => p.change_7d !== null },
    { field: 'mcap_usd', present: (p) => p.mcap_usd !== null },
    { field: 'listed_at', present: (p) => p.listed_at !== null },
    { field: 'gecko_id', present: (p) => p.gecko_id !== null },
    { field: 'symbol', present: (p) => p.symbol !== null },
  ];
  const fields = fieldDefs.map((d) => {
    const present = all.filter(d.present).length;
    return { field: d.field, present, missing_pct: round2((100 * (all.length - present)) / n) };
  });
  const bn = Math.max(board.length, 1);
  const pct = (count: number): number => round2((100 * count) / bn);
  const ages = all
    .map((p) => ageDays(snapshot.as_of, p.listed_at))
    .filter((a): a is number => a !== null)
    .sort((a, b) => a - b);
  const listedDates = all.map((p) => p.listed_at).filter((d): d is string => d !== null).sort();
  const aggregate = board.reduce((s, r) => s + r.implied_value_usd, 0);
  const byRank = [...board].sort((a, b) => a.rank - b.rank);
  const checks: IntegrityCheck[] = [
    {
      label: 'Watchlist covered',
      ok: board.filter((r) => r.watchlist).length === snapshot.watchlist.length,
      detail: `${board.filter((r) => r.watchlist).length} of ${snapshot.watchlist.length} watchlist protocols are on the board`,
    },
    {
      label: 'Ranks are 1..N with no gaps',
      ok: byRank.every((r, i) => r.rank === i + 1),
      detail: `${board.length} rows ranked`,
    },
    {
      label: 'Implied value never rises as rank falls',
      ok: byRank.every((r, i) => i === 0 || byRank[i - 1]!.implied_value_usd >= r.implied_value_usd),
      detail: 'the board is sorted by the figure it prints',
    },
    {
      label: 'Aggregate equals the sum of the rows',
      ok: publishedAggregate === aggregate,
      detail: `aggregate implied $${aggregate.toLocaleString('en-US')} across ${board.length} rows`,
    },
    {
      label: 'Board plus launched equals the snapshot',
      ok: board.length + counts.launched === all.length,
      detail: `${board.length} ranked + ${counts.launched} already token-bearing = ${all.length} protocols`,
    },
    {
      label: 'Every printed range holds its value',
      ok: board.every((r) => r.implied_low_usd <= r.implied_value_usd && r.implied_value_usd <= r.implied_high_usd),
      detail: 'each row’s implied value sits inside its own residual band',
    },
    {
      label: 'Every farm plan is fully written',
      ok: board.every((r) => r.farm_steps.length >= 3 && r.farm_steps.length <= 12 && r.farm_steps.every((s) => { const t = s.trim(); return t.length >= 20 && t.length <= 600; })),
      detail: '3–12 steps per plan, each 20–600 characters',
    },
  ];
  return {
    fields,
    board_missing: {
      category_pct: pct(board.filter((r) => r.category === null).length),
      change_7d_pct: pct(board.filter((r) => r.change_7d === null).length),
      listed_at_pct: pct(board.filter((r) => r.listed_at === null).length),
      no_chains_pct: pct(board.filter((r) => r.chains.length === 0).length),
    },
    cap_coverage_pct: round2((100 * counts.peersPriced) / Math.max(counts.launched, 1)),
    growth_coverage_pct: round2((100 * all.filter((p) => p.change_7d !== null).length) / n),
    median_age_days: ages.length > 0 ? Math.round(median(ages)) : 0,
    listed_within_90d_pct: ages.length > 0 ? round2((100 * ages.filter((a) => a <= 90).length) / ages.length) : 0,
    newest_listed_at: listedDates.length > 0 ? listedDates[listedDates.length - 1]! : null,
    oldest_listed_at: listedDates.length > 0 ? listedDates[0]! : null,
    checks,
  };
}

/** Every token-bearing protocol, by market cap: the full comparable universe, not a sample. */
export function liveRows(snapshot: Snapshot): LiveRow[] {
  return snapshot.protocols
    .filter((p) => recordsToken(p))
    .sort((a, b) => (b.mcap_usd ?? -1) - (a.mcap_usd ?? -1) || b.tvl_usd - a.tvl_usd || (a.slug < b.slug ? -1 : 1))
    .map((p) => ({
      slug: p.slug,
      name: p.name,
      category: p.category,
      chains: p.chains,
      tvl_usd: p.tvl_usd,
      mcap_usd: p.mcap_usd,
      change_7d: p.change_7d,
      mcap_tvl: p.mcap_usd !== null && p.tvl_usd > 0 ? round2(p.mcap_usd / p.tvl_usd) : null,
    }));
}

/** Everything the entry hands in: the board for board.json and the data the dashboard renders. */
export function buildRadar(snapshot: Snapshot): { board: BoardRow[]; radar: RadarData } {
  const board = buildBoard(snapshot);
  const { peers, validation, table, odds } = analyze(snapshot);
  const live = liveRows(snapshot);
  const preToken = snapshot.protocols.filter((p) => !recordsToken(p)).length;
  const verdicts = { farm: 0, thin: 0, skip: 0 };
  for (const r of board) verdicts[r.farm.verdict]++;
  const aggregateImplied = board.reduce((sum, r) => sum + r.implied_value_usd, 0);
  const radar: RadarData = {
    as_of: snapshot.as_of,
    source: snapshot.source,
    floor_usd: snapshot.floor_usd,
    model_version: MODEL_VERSION,
    model: MODEL,
    stats: {
      protocols: snapshot.protocols.length,
      pre_token: preToken,
      board_size: board.length,
      watchlist_size: snapshot.watchlist.length,
      live_size: live.length,
      products_size: board.filter((r) => r.product_reason !== null).length,
      token_bearing: snapshot.protocols.length - preToken,
      peers_priced: peers.length,
      aggregate_implied_usd: aggregateImplied,
      global_multiple: round4(table.global),
      avg_distinct_peers: round2(board.reduce((sum, r) => sum + r.model.distinct_peers, 0) / Math.max(board.length, 1)),
      median_token_odds: round4(median(board.map((r) => r.model.token_odds))),
      median_net_per_hour_usd: round2(median(board.map((r) => r.farm.net_per_hour_usd))),
      farm_verdicts: verdicts,
    },
    validation,
    odds,
    integrity: buildIntegrity(snapshot, board, { peersPriced: peers.length, launched: live.length }, aggregateImplied),
    categories: [...table.byCategory.values()]
      .map((c) => ({
        category: c.category,
        peers: c.peers,
        multiple: round4(c.multiple),
        multiple_p25: round4(c.p25),
        multiple_p75: round4(c.p75),
        evidence: evidenceFor(c.peers),
      }))
      .sort((a, b) => b.peers - a.peers || (a.category < b.category ? -1 : 1)),
    rows: board,
    live,
  };
  return { board, radar };
}

/** Why a board is not one the gate will take, or null: coverage, ranks, order, values, farm steps. */
export function boardIssue(board: BoardRow[], snapshot: Snapshot): string | null {
  const validSlugs = new Set(snapshot.protocols.map((p) => p.slug));
  for (const r of board) if (!validSlugs.has(r.slug)) return `${r.slug} is not one of the snapshot's protocols`;
  const slugs = new Set(board.map((r) => r.slug));
  if (slugs.size !== board.length) return 'a slug appears on the board twice';
  const missing = snapshot.watchlist.filter((s) => !slugs.has(s));
  if (missing.length > 0) return `the board misses ${missing.length} watchlist slug${missing.length === 1 ? '' : 's'}: ${missing.slice(0, 5).join(', ')}`;
  if (board.length < 100 || board.length > 4000) return `the board holds ${board.length} rows, outside 100 to 4000`;
  const ranks = board.map((r) => r.rank).sort((a, b) => a - b);
  for (let i = 0; i < ranks.length; i++) if (ranks[i] !== i + 1) return `rank ${i + 1} is ${ranks[i]}`;
  const byRank = [...board].sort((a, b) => a.rank - b.rank);
  for (let i = 1; i < byRank.length; i++) {
    if (byRank[i]!.implied_value_usd > byRank[i - 1]!.implied_value_usd) return `rank ${i + 1} outranks rank ${i} on implied value`;
  }
  if (board.length >= 2 && byRank[0]!.implied_value_usd === byRank[byRank.length - 1]!.implied_value_usd) {
    return 'every row shares one implied value: a board that ranks nothing by value is not a ranking';
  }
  for (const r of board) {
    if (!Number.isSafeInteger(r.implied_value_usd) || r.implied_value_usd <= 0 || r.implied_value_usd > 100_000_000_000_000) {
      return `${r.slug} has implied value ${r.implied_value_usd}`;
    }
    if (r.implied_low_usd > r.implied_value_usd || r.implied_high_usd < r.implied_value_usd) {
      return `${r.slug} has an implied range ${r.implied_low_usd} to ${r.implied_high_usd} that does not hold its value ${r.implied_value_usd}`;
    }
    if (r.rank_low > r.rank || r.rank_high < r.rank) return `${r.slug} has a rank range ${r.rank_low} to ${r.rank_high} that does not hold its rank ${r.rank}`;
    if (r.confidence < 1 || r.confidence > 100) return `${r.slug} has confidence ${r.confidence}`;
    if (r.comps.category.length === 0 && r.model.peer_count > 0) return `${r.slug} names no category comparables behind ${r.model.peer_count} peers`;
    if (r.model.token_odds < MODEL.odds_clip_lo - 1e-9 || r.model.token_odds > MODEL.odds_clip_hi + 1e-9) return `${r.slug} has token odds ${r.model.token_odds} outside the published clip`;
    if (Math.abs(r.model.value_if_launches_usd * r.model.token_odds - r.implied_value_usd) > 2) return `${r.slug} has implied value ${r.implied_value_usd} that is not its launch value times its token odds`;
    if (!['farm', 'thin', 'skip'].includes(r.farm.verdict)) return `${r.slug} has farm verdict ${r.farm.verdict}`;
    if (r.farm_steps.length < 3 || r.farm_steps.length > 12) return `${r.slug} has ${r.farm_steps.length} farm steps`;
    for (const s of r.farm_steps) {
      const t = s.trim();
      if (t.length < 20 || t.length > 600) return `${r.slug} has a farm step of ${t.length} characters`;
    }
  }
  const integrity = buildIntegrity(
    snapshot,
    board,
    { peersPriced: pricedPeers(snapshot).length, launched: snapshot.protocols.filter((p) => recordsToken(p)).length },
    board.reduce((sum, r) => sum + r.implied_value_usd, 0),
  );
  const failed = integrity.checks.find((c) => !c.ok);
  if (failed !== undefined) return `the integrity strip's check failed: ${failed.label} (${failed.detail})`;
  return null;
}

/** A compact data.js: the dashboard's whole dataset as one script, no fetch and no network. */
export function dataScript(radar: RadarData): string {
  return `window.RADAR=${JSON.stringify(radar)};\n`;
}
