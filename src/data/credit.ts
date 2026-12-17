/**
 * Published results from dancmartin11/credit-allocation-risk-optimizer,
 * commit 8517bb3. Values are copied from the repository, not recomputed.
 */
export const creditSource = {
  repo: 'https://github.com/dancmartin11/credit-allocation-risk-optimizer',
  commit: '8517bb3',
};

/** Cap sweep: docs/methodology.md, "Replay metrics and sensitivity". */
export const capSweep = [
  { cap: 2.5, fundedM: 239.84, contributionM: 0.67, observedPct: 0.16 },
  { cap: 3.5, fundedM: 1052.3, contributionM: 4.61, observedPct: 0.21 },
  { cap: 4.5, fundedM: 1519.54, contributionM: 10.99, observedPct: 0.31 },
  { cap: 5.5, fundedM: 1662.5, contributionM: 14.73, observedPct: 0.36 },
  { cap: 6.5, fundedM: 1719.21, contributionM: 16.68, observedPct: 0.28 },
];

export const referenceCap = 4.5;

/** Policy comparison at the reference cap: README.md, "Results". */
export const policies = [
  { name: 'Margin first', loans: 7786, principalB: 2.109, contributionM: 2.98, projectedPct: 13.11, observedPct: 1.8, monthsOver: 11 },
  { name: 'Risk-capped greedy', loans: 5184, principalB: 1.415, contributionM: 8.08, projectedPct: 4.45, observedPct: 0.44, monthsOver: 0 },
  { name: 'Whole-loan optimizer', loans: 5196, principalB: 1.52, contributionM: 10.99, projectedPct: 4.46, observedPct: 0.31, monthsOver: 0 },
];
