// The small website that the publishing lessons share.
import { GITHUB_URL } from '../helpers.mjs';

/** A full page, as students write it: links to style.css and to the other page. */
export const page = (title, body, head = 'style.css') => `<!DOCTYPE html>
<html lang="km">
<head>
  <meta charset="UTF-8">
  <title>${title}</title>
  <link rel="stylesheet" href="${head}">
</head>
<body>
  <nav>
    <a href="index.html">ទំព័រដើម</a>
    <a href="about.html">អំពីខ្ញុំ</a>
  </nav>
  <h1>${title}</h1>
${body}
</body>
</html>`;

export const STYLE = `body {
  background-color: #fffaf0;
  color: #222222;
  margin: 16px;
}

h1,
a {
  color: teal;
}`;

/** A cat, small enough to read in a terminal. */
export const CAT = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="110">
  <path d="M25 45 L30 8 L55 28 Z M95 45 L90 8 L65 28 Z" fill="orange"/>
  <circle cx="60" cy="60" r="42" fill="orange"/>
  <circle cx="45" cy="52" r="5"/>
  <circle cx="75" cy="52" r="5"/>
  <path d="M48 75 Q60 88 72 75" fill="none" stroke="black" stroke-width="3"/>
</svg>`;

export const HOME = page(
  'សួស្ដី! ខ្ញុំឈ្មោះសុភា',
  '  <p>នេះជាឆ្មារបស់ខ្ញុំ។</p>\n  <img src="images/cat.svg" alt="ឆ្មាពណ៌ទឹកក្រូច">',
);
export const ABOUT = page(
  'អំពីខ្ញុំ',
  '  <p>ខ្ញុំរៀនសរសេរកូដ ហើយចូលចិត្តសត្វ។</p>',
);

export const FILES = {
  'index.html': HOME,
  'about.html': ABOUT,
  'style.css': STYLE,
  'images/cat.svg': CAT,
};

export const COMMITTED = [
  'git init',
  'git add .',
  'git commit -m "បង្កើតគេហទំព័រ"',
];
export const PUSHED = [
  ...COMMITTED,
  { gitHub: 'create' },
  `git remote add origin ${GITHUB_URL}`,
  'git push -u origin main',
];
export const PUBLISHED = [...PUSHED, { gitHub: 'publish' }];
