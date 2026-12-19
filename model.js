// A controlled comparison of two ways to produce a delayed answer.
const model = {
  title: 'Memory and functional access',
  area: 'AI cognition',
  question: 'Did the sorter remember a decision or work it out again?',
  description: 'Two machines read the same pair of marks on a parcel. One stores the destination lane. The other keeps both marks and computes the lane on request. Erase some stored decisions, then compare their answers after a delay.',
  reference: 'A correct report need not reveal when its content became available. This example tests whether a selective intervention can distinguish retrieval from recomputation under explicit memory assumptions.',
  controls: [
    ['Recall delay', 'ticks', 0, 15, 1, 5],
    ['Lane loss per tick', '%', 0, 30, 1, 19],
    ['Loss per mark per tick', '%', 0, 25, 1, 10],
    ['Extra lane erasure', '%', 0, 100, 5, 50]
  ],
  presets: [
    ['Erase decisions', [5, 19, 10, 50]],
    ['Matched reports', [5, 19, 10, 0]],
    ['Crossover', [7, 8, 15, 40]]
  ],
  chart: 'Correct lane choices after a delay',
  x: 'Delay in ticks',
  y: 'Accuracy (%)',
  formula: 'Stored survival = (1 − e)(1 − s)ᵗ    ·    Both marks survive = (1 − r)²ᵗ    ·    Accuracy = 25% + 75% × survival',
  notes: [
    'The marks are independent, equally likely digits from 0 to 3. Their sum modulo four gives the lane. Each tick independently loses the stored lane with probability s or each mark with probability r. An extra erasure with probability e targets only the stored lane, once, before recall. Even at zero delay this erasure applies.',
    'An intact record gives the correct lane. A missing mark leaves all four lanes equally likely, so both machines guess uniformly after losing essential information. These are exact probabilities in an invented task. The result depends on selective erasure and provides no test of subjective consciousness.'
  ],
  exercise: 'Start with Matched reports. Increase extra lane erasure to 50% and compare the two curves. In Crossover, find the earliest whole tick at which the stored lane has the advantage.',
  run([delay, laneLoss, markLoss, erasure]) {
    const retainLane = 1 - laneLoss / 100;
    const retainMark = 1 - markLoss / 100;
    const keep = 1 - erasure / 100;
    const labels = Array.from({length: 16}, (_, t) => t);
    const stored = labels.map(t => 25 + 75 * keep * retainLane ** t);
    const rebuilt = labels.map(t => 25 + 75 * retainMark ** (2 * t));
    const gap = stored[delay] - rebuilt[delay];
    const digits = n => n.toFixed(2);
    const equalPath = erasure === 0 && Math.abs(retainLane - retainMark ** 2) < 1e-12;
    const close = Math.abs(gap) < 0.005;
    const winner = gap > 0 ? 'Retrieval' : 'Recomputation';
    const verdict = equalPath ? 'Both machines match at every delay.'
      : close ? 'The two reports are nearly tied at this delay.'
      : winner + ' is more accurate at this delay.';
    const detail = equalPath
      ? 'A lane survives one tick with the same probability as both marks together. The curves coincide even though only one machine has computed the answer before the request.'
      : close ? 'The accuracy gap is below 0.005 percentage points here. Compare other delays or selectively erase the stored lane before inferring how the answer was produced.'
      : winner + ' leads by ' + digits(Math.abs(gap)) + ' percentage points. The lane survives in ' +
        digits(100 * keep * retainLane ** delay) + '% of trials and both marks survive in ' +
        digits(100 * retainMark ** (2 * delay)) + '%. With a lost record the machine can still guess correctly.';
    return {
      metrics: [
        ['Retrieval', digits(stored[delay]) + '%', 'Accuracy using the stored lane'],
        ['Recomputation', digits(rebuilt[delay]) + '%', 'Accuracy using both marks'],
        ['Accuracy gap', (close ? '0.00' : (gap > 0 ? '+' : '') + digits(gap)) + ' pp', 'Retrieval minus recomputation']
      ],
      verdict, detail, labels,
      lines: [['Stored lane', stored], ['Recomputed lane', rebuilt], ['Chance', labels.map(() => 25)]]
    };
  }
};
if(typeof module!=='undefined')module.exports=model;
