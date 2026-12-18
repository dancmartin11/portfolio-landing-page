/**
 * A small, real vector space for the work map.
 *
 * Each project is a vector of weighted skill tags. Vectors are L2-normalized,
 * centered, and projected to two dimensions with PCA (power iteration with
 * deflation). A query is turned into a tag vector through a synonym table,
 * ranked by cosine similarity, and projected with the same components. The
 * whole thing runs at build time for the layout and in the browser for queries.
 */

export type Vector = number[];

export interface SpaceItem {
  id: string;
  vector: Vector;
}

export interface Space {
  vocab: string[];
  mean: Vector;
  components: [Vector, Vector];
  /** Projected coordinates for each item, scaled to 0..1 on both axes. */
  points: Record<string, [number, number]>;
  /** Raw projection range, used to scale query positions the same way. */
  range: { min: [number, number]; max: [number, number] };
}

export const dot = (a: Vector, b: Vector): number => a.reduce((s, v, i) => s + v * b[i], 0);
export const norm = (a: Vector): number => Math.sqrt(dot(a, a));
export const normalize = (a: Vector): Vector => {
  const n = norm(a);
  return n === 0 ? a.map(() => 0) : a.map((v) => v / n);
};

export function toVector(tags: Record<string, number>, vocab: string[]): Vector {
  return normalize(vocab.map((t) => tags[t] ?? 0));
}

/** First principal component of centered rows, by power iteration. */
function principal(rows: Vector[], dim: number, seed: number): Vector {
  let v = normalize(Array.from({ length: dim }, (_, i) => Math.sin(i * 12.9898 + seed) + 1.5));
  for (let iter = 0; iter < 200; iter += 1) {
    const next = new Array(dim).fill(0);
    for (const r of rows) {
      const s = dot(r, v);
      for (let j = 0; j < dim; j += 1) next[j] += s * r[j];
    }
    v = normalize(next);
  }
  // Fix the sign so the layout is stable between builds.
  const maxIdx = v.reduce((best, x, i) => (Math.abs(x) > Math.abs(v[best]) ? i : best), 0);
  return v[maxIdx] < 0 ? v.map((x) => -x) : v;
}

export function buildSpace(items: { id: string; tags: Record<string, number> }[]): Space {
  const vocab = [...new Set(items.flatMap((i) => Object.keys(i.tags)))].sort();
  const vectors = items.map((i) => toVector(i.tags, vocab));
  const dim = vocab.length;
  const mean = vocab.map((_, j) => vectors.reduce((s, v) => s + v[j], 0) / vectors.length);
  const centered = vectors.map((v) => v.map((x, j) => x - mean[j]));

  const pc1 = principal(centered, dim, 1);
  const deflated = centered.map((r) => {
    const s = dot(r, pc1);
    return r.map((x, j) => x - s * pc1[j]);
  });
  const pc2 = principal(deflated, dim, 2);

  const raw = centered.map((r) => [dot(r, pc1), dot(r, pc2)] as [number, number]);
  const min: [number, number] = [Math.min(...raw.map((p) => p[0])), Math.min(...raw.map((p) => p[1]))];
  const max: [number, number] = [Math.max(...raw.map((p) => p[0])), Math.max(...raw.map((p) => p[1]))];
  const points: Record<string, [number, number]> = {};
  items.forEach((item, i) => {
    points[item.id] = scale(raw[i], { min, max });
  });
  return { vocab, mean, components: [pc1, pc2], points, range: { min, max } };
}

export function scale(p: [number, number], range: Space['range']): [number, number] {
  return [0, 1].map((k) => {
    const span = range.max[k] - range.min[k] || 1;
    return (p[k] - range.min[k]) / span;
  }) as [number, number];
}

export function project(vector: Vector, space: Pick<Space, 'mean' | 'components' | 'range'>): [number, number] {
  const c = vector.map((x, j) => x - space.mean[j]);
  return scale([dot(c, space.components[0]), dot(c, space.components[1])], space.range);
}

/** Words a visitor might type, mapped to tags in the vocabulary. */
export const SYNONYMS: Record<string, string[]> = {
  ai: ['llm', 'generative-ai', 'computer-vision', 'agents', 'fine-tuning'],
  ml: ['classification', 'evaluation', 'calibration', 'scikit-learn', 'pytorch'],
  'machine learning': ['classification', 'evaluation', 'calibration', 'scikit-learn', 'pytorch'],
  'deep learning': ['pytorch', 'cnn', 'transfer-learning', 'gan', 'fine-tuning'],
  credit: ['credit-risk', 'finance'],
  risk: ['credit-risk', 'calibration', 'simulation'],
  loan: ['credit-risk', 'finance'],
  lending: ['credit-risk', 'finance'],
  bank: ['finance', 'credit-risk', 'reconciliation'],
  banking: ['finance', 'credit-risk', 'reconciliation'],
  fintech: ['finance', 'credit-risk', 'automation'],
  finance: ['finance', 'forecasting', 'reconciliation'],
  forecast: ['forecasting', 'time-series'],
  forecasting: ['forecasting', 'time-series'],
  optimization: ['optimization'],
  optimisation: ['optimization'],
  decision: ['optimization', 'calibration'],
  vision: ['computer-vision', 'cnn', 'object-tracking'],
  image: ['computer-vision', 'cnn'],
  video: ['computer-vision', 'object-tracking'],
  tracking: ['object-tracking'],
  nlp: ['nlp', 'llm', 'transformers'],
  sentiment: ['sentiment', 'nlp', 'transformers'],
  text: ['nlp', 'classification'],
  transformer: ['transformers', 'fine-tuning'],
  market: ['sentiment', 'finance'],
  stock: ['sentiment', 'finance'],
  fraud: ['fraud-detection', 'finance'],
  dashboard: ['dashboards'],
  bi: ['dashboards', 'sql', 'reconciliation'],
  analytics: ['dashboards', 'sql', 'forecasting'],
  language: ['nlp', 'llm'],
  llm: ['llm', 'fine-tuning', 'agents'],
  agent: ['agents', 'governance'],
  agents: ['agents', 'governance'],
  generative: ['generative-ai', 'gan'],
  gan: ['gan', 'generative-ai'],
  energy: ['energy', 'simulation'],
  simulation: ['simulation'],
  data: ['etl', 'data-modeling', 'data-quality', 'sql'],
  'data engineering': ['etl', 'data-modeling', 'data-quality', 'sql', 'pyspark', 'medallion'],
  pipeline: ['etl', 'pyspark', 'data-quality'],
  database: ['sql', 'data-modeling'],
  sql: ['sql'],
  warehouse: ['data-modeling', 'etl', 'dbt'],
  etl: ['etl'],
  spark: ['pyspark'],
  azure: ['azure', 'cloud'],
  cloud: ['cloud', 'azure'],
  api: ['apis'],
  automation: ['automation', 'documents'],
  documents: ['documents', 'automation'],
  document: ['documents', 'automation'],
  medallion: ['medallion', 'etl', 'data-modeling'],
  lakehouse: ['medallion', 'etl', 'data-modeling'],
  foundry: ['agents', 'azure', 'governance'],
  python: ['python'],
  pytorch: ['pytorch'],
  governance: ['governance'],
  leadership: ['leadership'],
};

export function queryTags(text: string, vocab: string[]): Record<string, number> {
  const q = ` ${text.toLowerCase().replace(/[^a-z0-9+\- ]/g, ' ')} `;
  const tags: Record<string, number> = {};
  for (const [phrase, mapped] of Object.entries(SYNONYMS)) {
    if (q.includes(` ${phrase} `) || q.includes(` ${phrase}s `)) {
      for (const t of mapped) tags[t] = Math.max(tags[t] ?? 0, 1);
    }
  }
  for (const t of vocab) {
    const words = t.replace(/-/g, ' ');
    if (q.includes(` ${words} `) || q.includes(` ${t} `)) tags[t] = 1;
  }
  return tags;
}
