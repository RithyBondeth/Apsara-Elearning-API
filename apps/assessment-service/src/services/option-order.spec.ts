import { isCatchAllOption, orderOptions } from './option-order';

const options = ['a', 'b', 'c', 'd'].map((id) => ({ id, answer: `ans ${id}` }));
const ids = (list: { id: string }[]) => list.map((o) => o.id).join('');

describe('orderOptions', () => {
  it('spreads the first authored option over every position', () => {
    const counts = [0, 0, 0, 0];
    for (let i = 0; i < 2000; i++) {
      counts[ids(orderOptions(options, `attempt-${i}`)).indexOf('a')]++;
    }
    for (const count of counts) {
      expect(count).toBeGreaterThan(400);
      expect(count).toBeLessThan(600);
    }
  });

  it('gives one attempt the same order whatever order the rows arrive in', () => {
    const order = ids(orderOptions(options, 'attempt-1'));
    expect(ids(orderOptions([...options].reverse(), 'attempt-1'))).toBe(order);
    expect([...order].sort().join('')).toBe('abcd');
  });

  it('keeps a catch-all option last', () => {
    const withAll = [{ id: 'z', answer: 'ទាំងពីរ' }, ...options];
    for (let i = 0; i < 50; i++) {
      expect(ids(orderOptions(withAll, `attempt-${i}`)).at(-1)).toBe('z');
    }
  });
});

describe('isCatchAllOption', () => {
  it.each([
    'All of the above',
    'None of these.',
    'Both',
    'ទាំងអស់',
    'ទាំងបី',
    'ចម្លើយទាំងអស់ខាងលើ',
    'គ្មាន',
    'គ្មានចម្លើយ',
    'គ្មានទាំងពីរ',
  ])('pins %s', (answer) => expect(isCatchAllOption(answer)).toBe(true));

  it.each([
    'Both parents',
    'លោហៈទាំងអស់ជាដែក',
    'ទាំងបីស្មើគ្នា',
    'គ្មានភ្នាស',
    'ខាងលើកន្លែងចៀរ',
  ])('lets %s move', (answer) => expect(isCatchAllOption(answer)).toBe(false));
});
