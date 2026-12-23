// The small website that the teamwork lessons share.
import { GITHUB_URL } from '../helpers.mjs';

export const HOME = `<h1>ក្លឹបអាន</h1>
<p>ជួបគ្នារាល់ថ្ងៃសៅរ៍</p>
<p>បន្ទប់លេខ 5</p>
<p>យើងអានរឿងខ្លី</p>
<p>អ្នកថ្មីចូលបានឥតគិតថ្លៃ</p>`;

export const STYLE = `body {
  background-color: #fffaf0;
  color: #222222;
}

h1 {
  color: teal;
}`;

export const NEW_LOOK = STYLE.replace('#fffaf0', '#312e81')
  .replace('#222222', '#f8fafc')
  .replace('teal', 'gold');

export const FILES = { 'index.html': HOME, 'style.css': STYLE };

export const COMMITTED = [
  'git init',
  'git add .',
  'git commit -m "បង្កើតទំព័រក្លឹប"',
];

export const PUSHED = [
  ...COMMITTED,
  { gitHub: 'create' },
  `git remote add origin ${GITHUB_URL}`,
  'git push -u origin main',
];
