import {
  code,
  fillBlank,
  lesson,
  mc,
  playCss,
  table,
  trueFalse,
} from '../helpers.mjs';

// The stylesheet grows step by step. Each editor joins only the parts its
// example needs, and the model answer joins all of them.
const FONT = `
@font-face {
  font-family: "Kantumruy Pro";
  src: url("fonts/kantumruy-pro.woff2");
  font-weight: 100 700;
}
`;

const BASE = `
/* 1. អថេរ */
:root {
  color-scheme: light dark;
  --page: #fffaf0;
  --card: #ffffff;
  --text: #222222;
  --main: #0f766e;
  --on-main: #ffffff;
  --line: #cbd5e1;
}

/* 2. មូលដ្ឋាន */
* {
  box-sizing: border-box;
}

body {
  color: var(--text);
  background-color: var(--page);
  margin: 0;
  font-family: "Kantumruy Pro", sans-serif;
  font-size: 1.125rem;
  line-height: 1.9;
}

main {
  width: min(92%, 44rem);
  margin: 0 auto;
  padding: 1.5rem 0;
}

h1,
h2 {
  color: var(--main);
  line-height: 1.6;
}

h1 {
  font-size: clamp(1.6rem, 6vw, 2.5rem);
}

img {
  display: block;
  max-width: 100%;
  height: auto;
}

a {
  color: var(--main);
}
`;

const HEADER = `
/* 3. ក្បាល និងជើងទំព័រ */
header {
  background-color: var(--main);
  position: sticky;
  top: 0;
  z-index: 10;
}

nav ul {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  margin: 0;
  padding: 0;
  list-style: none;
}

nav a {
  color: var(--on-main);
  display: block;
  padding: 0.5rem 0.75rem;
  text-decoration: none;
}

nav a:hover,
nav a[aria-current="page"] {
  text-decoration: underline;
  text-underline-offset: 8px;
}

nav a[aria-current="page"] {
  font-weight: 700;
}

a:focus-visible,
button:focus-visible {
  outline: 3px solid var(--main);
  outline-offset: 3px;
}

nav a:focus-visible {
  outline-color: var(--on-main);
  outline-offset: -5px;
}

footer {
  border-top: 1px solid var(--line);
  padding: 1rem;
  text-align: center;
}
`;

const HOME = `
/* 4. ទំព័រដើម */
.intro {
  display: grid;
  gap: 1.5rem;
  align-items: center;
}

.intro img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: 16px;
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1rem;
}

.card {
  background-color: var(--card);
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 1rem;
}

.card h2 {
  font-size: 1.25rem;
  margin: 0;
}

.button {
  color: var(--on-main);
  background-color: var(--main);
  display: inline-block;
  border: none;
  border-radius: 8px;
  padding: 0.6rem 1.5rem;
  font: inherit;
  text-decoration: none;
  cursor: pointer;
  transition: opacity 200ms;
}

.button:hover {
  opacity: 0.85;
}

@media (min-width: 600px) {
  .intro {
    grid-template-columns: 1fr 1fr;
  }
}
`;

const ABOUT = `
/* 5. តារាង និងសម្ដី */
.table-box {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  border-bottom: 1px solid var(--line);
  padding: 0.6rem;
  text-align: left;
}

blockquote {
  background-color: var(--card);
  border-left: 6px solid var(--main);
  margin: 1.5rem 0;
  padding: 1rem;
}
`;

const FORM = `
/* 6. ទម្រង់ */
label {
  display: block;
  font-weight: 700;
}

input,
select,
textarea {
  color: var(--text);
  background-color: var(--card);
  width: 100%;
  border: 1px solid #64748b;
  border-radius: 8px;
  padding: 0.6rem;
  font: inherit;
}
`;

const PREFERENCES = `
/* 7. ការកំណត់របស់អ្នកអាន */
@media (prefers-color-scheme: dark) {
  :root {
    --page: #0f172a;
    --card: #1e293b;
    --text: #f1f5f9;
    --main: #5eead4;
    --on-main: #0f172a;
    --line: #475569;
  }
}

@media (prefers-reduced-motion: reduce) {
  * {
    transition: none !important;
  }
}
`;

const css = (...parts) => parts.map((part) => part.trim()).join('\n\n');

const header = (current) => `
<header>
  <nav>
    <ul>
${[
  ['index.html', 'ទំព័រដើម'],
  ['about.html', 'អំពីខ្ញុំ'],
  ['contact.html', 'ទំនាក់ទំនង'],
]
  .map(
    ([href, name]) =>
      `      <li><a href="${href}"${href === current ? ' aria-current="page"' : ''}>${name}</a></li>`,
  )
  .join('\n')}
    </ul>
  </nav>
</header>`;

const FOOTER = `
<footer>
  <p>&copy; 2026 សុភា</p>
</footer>`;

const HOME_MAIN = `
<main>
  <div class="intro">
    <div>
      <h1>សួស្ដី! ខ្ញុំឈ្មោះសុភា</h1>
      <p>ខ្ញុំជាសិស្សថ្នាក់ទី 10 ដែលចូលចិត្តអានសៀវភៅ និងសរសេរកូដ។</p>
      <a class="button" href="about.html">អានអំពីខ្ញុំ</a>
    </div>
    <img src="images/school.jpg" alt="អគារសាលាដំបូលក្រហម មានដើមឈើសងខាង">
  </div>

  <h2>អ្វីដែលខ្ញុំធ្វើ</h2>
  <div class="cards">
    <div class="card">
      <h2>អាន</h2>
      <p>រឿងព្រេង និងរឿងវិទ្យាសាស្ត្រ។</p>
    </div>
    <div class="card">
      <h2>សរសេរកូដ</h2>
      <p>HTML និង CSS រៀងរាល់ល្ងាច។</p>
    </div>
    <div class="card">
      <h2>ដាំដើមឈើ</h2>
      <p>ជួយជីតាថែសួនក្រោយផ្ទះ។</p>
    </div>
  </div>
</main>`;

export const CSS_FINAL_PROJECT = lesson({
  title: 'គម្រោង៖ តុបតែងគេហទំព័រផ្ទាល់ខ្លួន',
  slug: 'css-final-project',
  minutes: 150,
  objectives: [
    'សរសេរ `style.css` មួយដែលមានរបៀប សម្រាប់ ៣ ទំព័រ។',
    'ធ្វើឲ្យគេហទំព័រស្អាតលើទូរស័ព្ទ និងកុំព្យូទ័រ។',
    'ពិនិត្យការងារខ្លួនឯងដោយបញ្ជីពិនិត្យ។',
  ],
  body: `
## អ្វីដែលអ្នកនឹងបង្កើត

អបអរសាទរ! អ្នករៀន CSS គ្រប់គ្រាន់ហើយ។ ឥឡូវយកគេហទំព័រ ៣ ទំព័រពីវគ្គ HTML មកតុបតែងឲ្យស្អាត ដោយប្រើ **ឯកសារ CSS តែមួយ**។

${table(
  ['ឯកសារ', 'ត្រូវតុបតែងអ្វី?'],
  [
    ['`index.html`', 'ផ្នែកស្វាគមន៍ កាត និងប៊ូតុង'],
    ['`about.html`', 'បញ្ជី តារាង និងសម្ដី'],
    ['`contact.html`', 'ទម្រង់ផ្ញើសារ'],
    ['ទាំងបី', 'ម៉ឺនុយ ពណ៌ អក្សរ និងជើងទំព័រ'],
  ],
)}

មិនទាន់មានគេហទំព័រ? ប្រើកូដ HTML ក្នុងមេរៀននេះជាចំណុចចាប់ផ្ដើម។

កុំប្រញាប់។ ធ្វើមួយជំហាន រក្សាទុក មើលលទ្ធផល រួចទើបបន្ត។ អ្នកអាចចែកវាជា ៣ ឬ ៤ ថ្ងៃ។

## ជំហានទី 1៖ ជ្រើសរូបរាង

មុនសរសេរកូដ សម្រេចលើក្រដាស៖

1. **ពណ៌មេមួយ** និងពណ៌ផ្ទៃមួយ។ ពិនិត្យ contrast យ៉ាងតិច 4.5។
2. **ពុម្ពអក្សរមួយ** (ឬពីរ៖ មួយសម្រាប់ចំណងជើង)។
3. **គំនូរពីរ** សម្រាប់ទំព័រនីមួយៗ៖ ទូរស័ព្ទ និងកុំព្យូទ័រ។

ពណ៌តិច និងចន្លោះច្រើន ស្អាតជាងពណ៌ច្រើន។

## ជំហានទី 2៖ ត្រៀម HTML

ចម្លង folder ទាំងមូលទុកសិន ដើម្បីកុំឲ្យបាត់ការងារចាស់។ រួចក្នុង **ទំព័រទាំងបី**៖

- ពិនិត្យថា \`<head>\` មាន viewport និង \`<link rel="stylesheet" href="style.css">\`។
- លុប \`<style>\` និង \`style="…"\` ចាស់ៗ។
- ដាក់ \`aria-current="page"\` លើតំណរបស់ទំព័រនោះ។
- បន្ថែម class ដែលត្រូវការ ដូចជា \`intro\`, \`cards\`, \`card\` និង \`button\`។

## ជំហានទី 3៖ អថេរ និងមូលដ្ឋាន

រៀប \`style.css\` ជាផ្នែកៗ ហើយដាក់កំណត់ចំណាំលើផ្នែកនីមួយៗ។ ពេលក្រោយអ្នករកវាងាយ៖

${table(
  ['ផ្នែក', 'មានអ្វី?', 'រៀននៅ'],
  [
    ['1. អថេរ', 'ពណ៌ទាំងអស់', 'ជំពូកទី 6'],
    ['2. មូលដ្ឋាន', '`body` ចំណងជើង រូប', 'ជំពូកទី 2, 3'],
    ['3. ក្បាល និងជើងទំព័រ', 'ម៉ឺនុយ', 'ជំពូកទី 4, 5'],
    ['4. ទំព័រដើម', 'កាត ប៊ូតុង', 'ជំពូកទី 3, 4'],
    ['5. តារាង និងសម្ដី', '`about.html`', 'ជំពូកទី 6'],
    ['6. ទម្រង់', '`contact.html`', 'ជំពូកទី 6'],
    ['7. ការកំណត់របស់អ្នកអាន', 'ផ្ទៃងងឹត ចលនា', 'ជំពូកទី 6'],
  ],
)}

### ឧទាហរណ៍៖ មូលដ្ឋានរួចរាល់

${playCss(
  `
<main>
  <h1>អំពីខ្ញុំ</h1>
  <p>ខ្ញុំចាប់ផ្ដើមរៀនសរសេរកូដនៅឆ្នាំនេះ ព្រោះចង់បង្កើតគេហទំព័រឲ្យសាលា។</p>
  <h2>គោលដៅ</h2>
  <p>ឆ្នាំក្រោយ ខ្ញុំចង់បង្រៀនមិត្តភក្តិ។ <a href="contact.html">រៀនជាមួយខ្ញុំ</a></p>
</main>
`,
  css(FONT, BASE),
)}

សាកប្ដូរ \`--main\` និង \`--page\` ទៅពណ៌ដែលអ្នកជ្រើស។ \`--on-main\` ជាពណ៌អក្សរ **លើ** ពណ៌មេ។

## ជំហានទី 4៖ ម៉ឺនុយ និងជើងទំព័រ

${playCss(
  `
${header('index.html').trim()}

<main>
  <h1>សួស្ដី!</h1>
  <p>ម៉ឺនុយនេះដូចគ្នាលើទំព័រទាំងបី។</p>
</main>
${FOOTER}
`,
  css(FONT, BASE, HEADER),
)}

ម៉ឺនុយស្ដើង ដូច្នេះវាអាចនៅជាប់ខាងលើដោយមិនបាំងអត្ថបទ។ បើតំណរបស់អ្នកច្រើន ហើយម៉ឺនុយក្លាយជាពីរជួរ លុប \`position: sticky\` ចេញ។

ពិនិត្យវាក្នុង **ទំព័រទាំងបី** មុនបន្តទៅជំហានក្រោយ។

## ជំហានទី 5៖ ទំព័រដើម

លើទូរស័ព្ទ អត្ថបទនៅលើ រូបនៅក្រោម។ ពី \`600px\` ឡើងទៅ វានៅក្បែរគ្នា៖

### ឧទាហរណ៍៖ ទំព័រដើមពេញលេញ

${playCss(
  `
${header('index.html').trim()}
${HOME_MAIN}
${FOOTER}
`,
  css(FONT, BASE, HEADER, HOME),
)}

ចុច **ទូរស័ព្ទ** និង **កុំព្យូទ័រ**។ កាតប្ដូរចំនួនជួរឈរដោយខ្លួនឯង ព្រោះ \`auto-fit\`។

## ជំហានទី 6៖ ទំព័រទំនាក់ទំនង

${playCss(
  `
<main>
  <h1>ទំនាក់ទំនង</h1>
  <p>ចង់ណែនាំសៀវភៅល្អមួយទេ? ផ្ញើមកខ្ញុំ!</p>
  <form action="thanks.html">
    <p>
      <label for="nickname">ឈ្មោះហៅក្រៅ</label>
      <input type="text" id="nickname" name="nickname" required>
    </p>
    <p>
      <label for="topic">ប្រធានបទ</label>
      <select id="topic" name="topic">
        <option value="book">ណែនាំសៀវភៅ</option>
        <option value="code">សំណួរអំពីកូដ</option>
      </select>
    </p>
    <p>
      <label for="message">សារ</label>
      <textarea id="message" name="message" rows="3" required></textarea>
    </p>
    <button class="button">ផ្ញើ</button>
  </form>
</main>
`,
  css(FONT, BASE, HOME, FORM),
)}

ប៊ូតុងផ្ញើ ប្រើ class \`button\` ដដែលពីទំព័រដើម។ នេះជាអំណាចនៃ class៖ សរសេរម្ដង ប្រើគ្រប់កន្លែង។

## ជំហានទី 7៖ ផ្ទៃងងឹត

បន្ថែមផ្នែកនេះនៅ **ចុង** \`style.css\`៖

${code(PREFERENCES, 'css')}

ក្នុងផ្ទៃងងឹត ពណ៌មេភ្លឺ ដូច្នេះ \`--on-main\` ត្រូវប្ដូរទៅងងឹត។ បើភ្លេច អក្សរសលើផ្ទៃភ្លឺនឹងពិបាកអាន។

ប្ដូរការកំណត់ទូរស័ព្ទ ឬកុំព្យូទ័ររបស់អ្នកទៅ Dark រួចមើលទំព័រទាំងបី។

## ជំហានទី 8៖ បញ្ជីពិនិត្យ

**ទូរស័ព្ទ**

- ទំព័រមិនអូសទៅចំហៀង។
- អក្សរអានបានដោយមិនពង្រីក។
- តំណ និងប៊ូតុងចុចបានដោយម្រាមដៃ។

**កុំព្យូទ័រ**

- បន្ទាត់អត្ថបទមិនវែងពេញអេក្រង់។
- កាត និងរូបរៀបស្មើគ្នា។

**ងាយអាន**

- Contrast យ៉ាងតិច 4.5 ទាំងផ្ទៃភ្លឺ និងងងឹត។
- កថាខណ្ឌខ្មែរមាន \`line-height\` ពី 1.8 ដល់ 2។
- រូបមិនខូចរាង។

**សម្រាប់មនុស្សគ្រប់គ្នា**

- ចុច \`Tab\` ឃើញថានៅត្រង់ណា។
- តំណក្នុងប្រយោគមានបន្ទាត់ក្រោម។
- គ្មានព័ត៌មានណាបង្ហាញតែពេល hover។

**កូដ**

- ពណ៌ទាំងអស់នៅក្នុងអថេរ (លើកលែងពណ៌ដែលប្រើតែម្ដង)។
- គ្មាន \`style="…"\` ក្នុង HTML។
- គ្មានកូដសាកដែលភ្លេចលុប។

ចុងក្រោយ ដាក់ \`style.css\` ក្នុង [jigsaw.w3.org/css-validator](https://jigsaw.w3.org/css-validator/#validate_by_input) ដើម្បីរកកំហុសសរសេរ។ រួចឲ្យមិត្តម្នាក់បើកគេហទំព័រលើទូរស័ព្ទ ហើយមើលគេប្រើ។

> **សុវត្ថិភាព៖** មុនបង្ហាញអ្នកដទៃ ពិនិត្យម្ដងទៀតថាគ្មានអាសយដ្ឋាន លេខទូរស័ព្ទ ឬរូបអ្នកដទៃដោយគ្មានការអនុញ្ញាត។

## កំហុសដែលជួបញឹកញាប់

- **ទំព័រមួយមិនប្ដូរ** — ភ្លេច \`<link>\` ក្នុងទំព័រនោះ។
- **រូបផ្ទៃ ឬពុម្ពអក្សរមិនបើក** — ផ្លូវក្នុង \`url()\` រាប់ពីកន្លែងដែល \`style.css\` នៅ។
- **Media query មិនដំណើរការ** — ដាក់វាក្រោយច្បាប់ធម្មតា។
- **សរសេរ CSS ទាំងអស់ មុនមើលលទ្ធផល** — ពេលខូច មិនដឹងថាមកពីណា។
- **ធ្វើឲ្យដូចគំរូទាំងស្រុង** — ប្ដូរពណ៌ អក្សរ និងរូប ឲ្យក្លាយជារបស់អ្នក។

## បន្តទៅណាទៀត?

អ្នកអាចបង្កើតគេហទំព័រដែលមានន័យ (HTML) និងស្អាត (CSS)។ ជំហានបន្ទាប់គឺ **JavaScript** ដែលធ្វើឲ្យទំព័រគិត និងឆ្លើយតប៖ ម៉ឺនុយមានចលនា ការចងចាំផ្ទៃងងឹត និងល្បែងតូចៗ។
`,
  task: `
ដល់វេនអ្នក! តុបតែងទំព័រ **អំពីខ្ញុំ**។ មូលដ្ឋាន និងម៉ឺនុយមានរួចហើយ។ បន្ថែមផ្នែកទី 5 នៅចុង CSS៖

1. តារាង៖ ពេញទទឹង ស៊ុមរួមគ្នា ក្រឡា padding \`0.6rem\` តម្រឹមឆ្វេង និងបន្ទាត់ស្ដើងខាងក្រោម (\`var(--line)\`)។
2. \`.table-box\`៖ អូសបានលើទូរស័ព្ទ បើតារាងធំ។
3. \`blockquote\`៖ ផ្ទៃ \`var(--card)\` ស៊ុមឆ្វេង \`6px\` ពណ៌មេ និង padding \`1rem\`។
4. បន្ថែមផ្ទៃងងឹតពីជំហានទី 7។

${playCss(
  `
${header('about.html').trim()}

<main>
  <h1>អំពីខ្ញុំ</h1>
  <p>ខ្ញុំរស់នៅជាមួយឪពុកម្ដាយ និងជីតា ដែលចូលចិត្តនិទានរឿង។</p>

  <h2>ថ្ងៃសៅរ៍របស់ខ្ញុំ</h2>
  <div class="table-box">
    <table>
      <tr><th>ម៉ោង</th><th>សកម្មភាព</th></tr>
      <tr><td>7:00</td><td>ស្រោចទឹកសួន</td></tr>
      <tr><td>9:00</td><td>អានសៀវភៅ</td></tr>
      <tr><td>15:00</td><td>សរសេរកូដ</td></tr>
    </table>
  </div>

  <h2>សម្ដីដែលខ្ញុំចូលចិត្ត</h2>
  <blockquote>ចេះមកពីរៀន មានមកពីរក។</blockquote>
</main>
${FOOTER}
`,
  css(FONT, BASE, HEADER),
)}

បន្ទាប់មក ចម្លងផ្នែកទាំងអស់ទៅ \`style.css\` របស់អ្នក ប្ដូរវាឲ្យទៅជារចនាបថផ្ទាល់ខ្លួន ហើយធ្វើតាមបញ្ជីពិនិត្យ។
`,
  answer: `
នេះជា \`style.css\` ពេញលេញ មានទាំង 7 ផ្នែក។ វាប្រើបានសម្រាប់ទំព័រទាំងបី៖

${playCss(
  `
<!DOCTYPE html>
<html lang="km">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>អំពីខ្ញុំ | គេហទំព័ររបស់សុភា</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
${header('about.html').trim()}

<main>
  <h1>អំពីខ្ញុំ</h1>
  <p>ខ្ញុំរស់នៅជាមួយឪពុកម្ដាយ និងជីតា ដែលចូលចិត្តនិទានរឿង។</p>

  <h2>ថ្ងៃសៅរ៍របស់ខ្ញុំ</h2>
  <div class="table-box">
    <table>
      <tr><th>ម៉ោង</th><th>សកម្មភាព</th></tr>
      <tr><td>7:00</td><td>ស្រោចទឹកសួន</td></tr>
      <tr><td>9:00</td><td>អានសៀវភៅ</td></tr>
      <tr><td>15:00</td><td>សរសេរកូដ</td></tr>
    </table>
  </div>

  <h2>សម្ដីដែលខ្ញុំចូលចិត្ត</h2>
  <blockquote>ចេះមកពីរៀន មានមកពីរក។</blockquote>
</main>
${FOOTER}
</body>
</html>
`,
  css(FONT, BASE, HEADER, HOME, ABOUT, FORM, PREFERENCES),
)}

រចនាបថរបស់អ្នកមិនចាំបាច់ដូចនេះទេ។ បើវាឆ្លងកាត់បញ្ជីពិនិត្យ អ្នកបានបញ្ចប់វគ្គ CSS ដោយជោគជ័យ!
`,
  keyPoints: [
    'ឯកសារ `style.css` មួយ តុបតែងទំព័រទាំងអស់។',
    'រៀប CSS ជាផ្នែកៗ ពីអថេរ ទៅមូលដ្ឋាន ទៅផ្នែកជាក់លាក់។',
    'ធ្វើមួយជំហាន មើលលទ្ធផល រួចទើបបន្ត។',
    'ពិនិត្យទូរស័ព្ទ កុំព្យូទ័រ ក្ដារចុច និងផ្ទៃងងឹត។',
    'Class ដូចជា `button` សរសេរម្ដង ប្រើគ្រប់ទំព័រ។',
  ],
  questions: [
    mc(
      'គេហទំព័រមាន 3 ទំព័រ។ គួរមានឯកសារ CSS យ៉ាងណា?',
      [
        ['`style.css` មួយ ភ្ជាប់ពីទំព័រទាំងបី', true],
        ['`<style>` ចម្លងក្នុងទំព័រនីមួយៗ', false],
        ['`style="…"` លើធាតុនីមួយៗ', false],
        ['ដាក់ CSS ក្នុង `<footer>`', false],
      ],
      'កែម្ដង ទំព័រទាំងអស់ប្ដូរតាម។',
    ),
    mc(
      'ទំព័រ `index.html` ស្អាត តែ `about.html` គ្មានរូបរាងសោះ។ ពិនិត្យអ្វីមុនគេ?',
      [
        ['`<link>` ក្នុង `about.html`', true],
        ['ទំហំរូបក្នុង `index.html`', false],
        ['អថេរក្នុង `:root`', false],
        ['`z-index` របស់ម៉ឺនុយ', false],
      ],
      'CSS ដំណើរការលើទំព័រមួយ ដូច្នេះឯកសារខ្លួនវាត្រឹមត្រូវ។',
    ),
    mc(
      'លំដាប់ណាសមបំផុតក្នុង `style.css`?',
      [
        ['អថេរ, មូលដ្ឋាន, ផ្នែកជាក់លាក់', true],
        ['ផ្នែកជាក់លាក់, មូលដ្ឋាន, អថេរ', false],
        ['តាមលំដាប់អក្ខរក្រម', false],
        ['Media query មុនគេទាំងអស់', false],
      ],
      'ច្បាប់ទូទៅមកមុន ដូច្នេះច្បាប់ជាក់លាក់ដែលមកក្រោយអាចប្ដូរវា។',
    ),
    mc(
      'ក្នុងផ្ទៃងងឹត ពណ៌មេក្លាយជាភ្លឺ។ ត្រូវប្ដូរអ្វីទៀតសម្រាប់អក្សរលើប៊ូតុង?',
      [
        ['អក្សរលើប៊ូតុងទៅពណ៌ងងឹត', true],
        ['អក្សរលើប៊ូតុងទៅពណ៌ស', false],
        ['ទំហំប៊ូតុង', false],
        ['ឈ្មោះ class', false],
      ],
      'អក្សរសលើផ្ទៃភ្លឺមាន contrast ទាប។',
    ),
    mc(
      'កូដណាដាក់ `main` នៅកណ្ដាល ហើយសមទាំងទូរស័ព្ទ និងកុំព្យូទ័រ?',
      [
        ['`width: min(92%, 44rem); margin: 0 auto;`', true],
        ['`width: 1200px; margin: 0;`', false],
        ['`height: 44rem; text-align: center;`', false],
        ['`position: absolute; left: 50%;`', false],
      ],
      '`min()` កំណត់ទទឹង ហើយ `auto` ចែកចន្លោះស្មើគ្នា។',
    ),
    mc(
      'លើទូរស័ព្ទ ទំព័រអូសទៅចំហៀង។ ត្រូវរកអ្វី?',
      [
        ['ធាតុដែលធំជាងអេក្រង់ ដូចជាទទឹងថេរ', true],
        ['ពណ៌ដែលមាន contrast ទាប', false],
        ['តំណដែលខូច', false],
        ['`<title>` ដែលវែង', false],
      ],
      'ប្រើ `outline` លើធាតុទាំងអស់ដើម្បីរកវា។',
    ),
    mc(
      'ហេតុអ្វីប៊ូតុងក្នុង `index.html` និង `contact.html` ប្រើ class `button` ដូចគ្នា?',
      [
        ['សរសេរច្បាប់ម្ដង ហើយរូបរាងដូចគ្នាគ្រប់ទំព័រ', true],
        ['Class អាចប្រើបានតែឈ្មោះមួយ', false],
        ['ដើម្បីឲ្យទម្រង់ផ្ញើបាន', false],
        ['ព្រោះ `id` មិនមានក្នុង HTML', false],
      ],
      'អ្នកអានក៏ស្គាល់ប៊ូតុងភ្លាម ព្រោះវាមើលទៅដូចគ្នា។',
    ),
    trueFalse(
      'គួរសរសេរ CSS ទាំងអស់ឲ្យចប់ មុនបើកមើលលទ្ធផលជាលើកដំបូង។',
      false,
      'មើលរៀងរាល់ជំហាន ដើម្បីដឹងថាកំហុសមកពីណា។',
    ),
    trueFalse(
      'ការចុច `Tab` ជាវិធីល្អក្នុងការពិនិត្យថាទំព័រប្រើបានដោយក្ដារចុច។',
      true,
      'អ្នកគួរឃើញខ្សែ focus លើតំណ និងប៊ូតុងនីមួយៗ។',
    ),
    fillBlank(
      'បំពេញ attribute ដែលប្រាប់ថាតំណនេះជាទំព័របច្ចុប្បន្ន៖ `<a href="about.html" ____________="page">`',
      ['aria-current'],
      '`aria-current="page"` ប្រើបានទាំងសម្រាប់ CSS និងកម្មវិធីអានអេក្រង់។',
    ),
  ],
});
