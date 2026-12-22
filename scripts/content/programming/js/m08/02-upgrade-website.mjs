import {
  code,
  fillBlank,
  lesson,
  mc,
  playPage,
  table,
  trueFalse,
} from '../helpers.mjs';

// Builds on the website of the HTML and CSS final projects: the same pages,
// colour variables and contact form.
const join = (...parts) => parts.map((part) => part.trim()).join('\n\n');

const DARK = `
:root[data-theme="dark"] {
  color-scheme: dark;
  --page: #0f172a;
  --card: #1e293b;
  --text: #f1f5f9;
  --main: #5eead4;
  --on-main: #0f172a;
  --line: #475569;
  --error: #fca5a5;
}
`;

const STYLE = `
:root {
  color-scheme: light;
  --page: #fffaf0;
  --card: #ffffff;
  --text: #222222;
  --main: #0f766e;
  --on-main: #ffffff;
  --line: #cbd5e1;
  --error: #b91c1c;
}
${DARK}
body {
  color: var(--text);
  background-color: var(--page);
  margin: 0;
  line-height: 1.9;
}

main {
  width: min(92%, 44rem);
  margin: 0 auto;
  padding: 1rem 0;
}

h1,
h2 {
  color: var(--main);
}
`;

const HEADER_STYLE = `
header {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  background-color: var(--main);
  color: var(--on-main);
  padding: 0.5rem;
}

header a {
  color: var(--on-main);
  padding: 0.5rem;
}

#theme {
  color: var(--on-main);
  background-color: transparent;
  border: 1px solid var(--on-main);
  border-radius: 8px;
  padding: 0.4rem 0.8rem;
  font: inherit;
}
`;

const FORM_STYLE = `
label {
  display: block;
  font-weight: 700;
}

input,
textarea {
  color: var(--text);
  background-color: var(--card);
  width: 100%;
  box-sizing: border-box;
  border: 1px solid #64748b;
  border-radius: 8px;
  padding: 0.6rem;
  font: inherit;
}

[aria-invalid="true"] {
  border: 2px solid var(--error);
}

.error {
  color: var(--error);
  margin: 0;
}

.button {
  color: var(--on-main);
  background-color: var(--main);
  border: none;
  border-radius: 8px;
  padding: 0.6rem 1.5rem;
  font: inherit;
}
`;

const HEADER = `
<header>
  <a href="index.html">ទំព័រដើម</a>
  <a href="about.html">អំពីខ្ញុំ</a>
  <a href="contact.html">ទំនាក់ទំនង</a>
  <button id="theme" type="button" hidden></button>
</header>
`;

const FORM = `
<main>
  <h1>ទំនាក់ទំនង</h1>
  <form id="contact" action="thanks.html">
    <label for="nickname">ឈ្មោះហៅក្រៅ</label>
    <input id="nickname" name="nickname" required aria-describedby="nickname-error">
    <p id="nickname-error" class="error"></p>

    <label for="message">សារ</label>
    <textarea id="message" name="message" rows="3" maxlength="300" required
      aria-describedby="message-error"></textarea>
    <p id="message-error" class="error"></p>
    <p id="counter"></p>

    <button class="button">ផ្ញើ</button>
  </form>
</main>
`;

const THEME = `
// ពណ៌ភ្លឺ និងងងឹត
const root = document.documentElement;
const themeButton = document.querySelector("#theme");

function getFirstTheme() {
  const saved = localStorage.getItem("theme");
  if (saved === "dark" || saved === "light") {
    return saved;
  }
  if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    return "dark";
  }
  return "light";
}

function setTheme(theme) {
  root.dataset.theme = theme;
  if (theme === "dark") {
    themeButton.textContent = "ផ្ទៃភ្លឺ";
  } else {
    themeButton.textContent = "ផ្ទៃងងឹត";
  }
}

setTheme(getFirstTheme());
themeButton.hidden = false;

themeButton.addEventListener("click", () => {
  let next = "dark";
  if (root.dataset.theme === "dark") {
    next = "light";
  }
  setTheme(next);
  localStorage.setItem("theme", next);
});
`;

const CHECK_FORM = `
// ពិនិត្យទម្រង់
function setUpForm(form) {
  form.noValidate = true;

  const rules = [
    {
      field: form.querySelector("#nickname"),
      isValid: (text) => text !== "",
      message: "សូមប្រាប់ឈ្មោះហៅក្រៅរបស់អ្នក។",
    },
    {
      field: form.querySelector("#message"),
      isValid: (text) => text.length >= 10,
      message: "សារខ្លីពេក។ សរសេរយ៉ាងតិច 10 តួ។",
    },
  ];

  function checkRule(rule) {
    const isValid = rule.isValid(rule.field.value.trim());
    const error = form.querySelector(\`#\${rule.field.id}-error\`);

    rule.field.setAttribute("aria-invalid", !isValid);
    if (isValid) {
      error.textContent = "";
    } else {
      error.textContent = rule.message;
    }
    return isValid;
  }

  for (const rule of rules) {
    rule.field.addEventListener("input", () => {
      if (rule.field.getAttribute("aria-invalid") === "true") {
        checkRule(rule);
      }
    });
  }

  form.addEventListener("submit", (event) => {
    const wrong = rules.filter((rule) => !checkRule(rule));
    if (wrong.length > 0) {
      event.preventDefault();
      wrong[0].field.focus();
    }
  });
}

const contactForm = document.querySelector("#contact");
if (contactForm) {
  setUpForm(contactForm);
}
`;

const DRAFT = `
// សេចក្ដីព្រាង និងចំនួនតួ
function setUpDraft(form) {
  const message = form.querySelector("#message");
  const counter = form.querySelector("#counter");

  function showCount() {
    counter.textContent = \`\${message.value.length} / \${message.maxLength}\`;
  }

  message.value = localStorage.getItem("draft") ?? "";
  showCount();

  message.addEventListener("input", () => {
    localStorage.setItem("draft", message.value);
    showCount();
  });

  form.addEventListener("submit", (event) => {
    if (!event.defaultPrevented) {
      localStorage.removeItem("draft");
    }
  });
}

if (contactForm) {
  setUpDraft(contactForm);
}
`;

const BOOK_PAGE = `
<main>
  <h1>សៀវភៅរបស់ខ្ញុំ</h1>
  <label><input id="unread" type="checkbox"> បង្ហាញតែមិនទាន់អាន</label>
  <ul id="books"></ul>
  <p id="book-count" role="status"></p>
</main>
`;

export const JS_UPGRADE_WEBSITE = lesson({
  title: 'គម្រោងទី 2៖ ធ្វើឲ្យគេហទំព័ររបស់អ្នករស់រវើក',
  slug: 'js-upgrade-website',
  minutes: 150,
  objectives: [
    'បន្ថែមប៊ូតុងប្ដូរពណ៌ដែលចងចាំ លើទំព័រទាំងបី។',
    'ធ្វើឲ្យទម្រង់ពិនិត្យខ្លួនឯង និងរក្សាសេចក្ដីព្រាង។',
    'សរសេរ `script.js` តែមួយ សម្រាប់ទំព័រច្រើន។',
  ],
  body: `
## គេហទំព័រដែលអ្នកសង់តាំងពីដំបូង

ក្នុងវគ្គ HTML អ្នកសង់គ្រោង។ ក្នុងវគ្គ CSS អ្នកតុបតែង។ ឥឡូវ អ្នកភ្ជាប់ **អគ្គិសនី**៖

${table(
  ['មុខងារ', 'ទំព័រ', 'រៀននៅ'],
  [
    ['ប៊ូតុងផ្ទៃភ្លឺ/ងងឹត ដែលចងចាំ', 'ទាំងបី', 'ជំពូកទី 5, 6'],
    ['ទម្រង់ដែលពិនិត្យខ្លួនឯង', '`contact.html`', 'ជំពូកទី 5'],
    ['សេចក្ដីព្រាងមិនបាត់', '`contact.html`', 'ជំពូកទី 6'],
    ['បញ្ជីសៀវភៅពីទិន្នន័យ', '`about.html`', 'ជំពូកទី 4, 5'],
  ],
)}

មិនទាន់មានគេហទំព័រ? ប្រើ HTML និង CSS ក្នុងមេរៀននេះជាចំណុចចាប់ផ្ដើម។

## ច្បាប់មាស៖ ដំណើរការ ទោះគ្មាន JavaScript

ពេលខ្លះ JavaScript មិនដំណើរការ៖ អ៊ីនធឺណិតយឺត ឬមានកំហុស។ ទំព័រត្រូវនៅតែអានបាន ហើយទម្រង់នៅតែផ្ញើបាន។ JavaScript **បន្ថែម** ភាពងាយស្រួល មិនមែនជាមូលដ្ឋានទេ។

ដូចជណ្ដើរយន្ត៖ ពេលដាច់ភ្លើង វានៅតែជាជណ្ដើរធម្មតា។

## ជំហានទី 1៖ ត្រៀម

1. ចម្លង folder ទាំងមូលទុកសិន។
2. ក្នុង \`<head>\` នៃ **ទំព័រទាំងបី** បន្ថែម៖

${code(`
<script src="script.js" defer></script>
`)}

3. បង្កើត \`script.js\` ដាក់ \`console.log("ភ្ជាប់ហើយ")\` ហើយពិនិត្យ console នៅទំព័រទាំងបី។ រួចលុបវា។

## ជំហានទី 2៖ CSS សម្រាប់ផ្ទៃងងឹត

ក្នុងវគ្គ CSS ផ្ទៃងងឹតស្ដាប់តាមការកំណត់ឧបករណ៍ ដោយ \`@media (prefers-color-scheme: dark)\`។ ឥឡូវ **អ្នកអាន** ក៏អាចជ្រើសបាន ដូច្នេះប្ដូរវាទៅជា attribute មួយ៖

${code(DARK, 'css')}

លុប \`@media (prefers-color-scheme: dark)\` ចាស់ចេញ ហើយប្ដូរ \`color-scheme: light dark\` ក្នុង \`:root\` ធម្មតាទៅ \`color-scheme: light\`។ បន្ថែមពណ៌កំហុស \`--error: #b91c1c;\` នៅទីនោះដែរ។ JavaScript នឹងមើលការកំណត់ឧបករណ៍ជំនួស CSS។

## ជំហានទី 3៖ ប៊ូតុងប្ដូរពណ៌

បន្ថែមប៊ូតុងក្នុង \`<header>\` នៃទំព័រទាំងបី៖

${code(`
<button id="theme" type="button" hidden></button>
`)}

វា \`hidden\` ពីដំបូង ព្រោះបើគ្មាន JavaScript ប៊ូតុងនេះគ្មានប្រយោជន៍។ JavaScript ជាអ្នកបង្ហាញវា។

### ឧទាហរណ៍៖ ពណ៌ដែលចងចាំ

${playPage(
  join(
    HEADER,
    `
<main>
  <h1>សួស្ដី! ខ្ញុំឈ្មោះសុភា</h1>
  <p>ខ្ញុំជាសិស្សថ្នាក់ទី 10 ដែលចូលចិត្តសរសេរកូដ។</p>
</main>
`,
  ),
  THEME,
  join(STYLE, HEADER_STYLE),
)}

- \`document.documentElement\` ជាធាតុ \`<html>\` ហើយ \`dataset.theme\` ប្ដូរ \`data-theme\` របស់វា។
- \`getFirstTheme\` សួរតាមលំដាប់៖ អ្នកអានធ្លាប់ជ្រើសទេ? បើអត់ ឧបករណ៍ចង់បានអ្វី?
- \`matchMedia(...).matches\` សួរ media query ពី JavaScript។

ចុចប៊ូតុង រួចចុច **ដំណើរការ**។ ពណ៌នៅដដែល។ ក្នុងគេហទំព័ររបស់អ្នក វានៅដដែលពេលប្ដូរទំព័រដែរ។

## ជំហានទី 4៖ script មួយ ទំព័របី

\`script.js\` ដំណើរការលើទំព័រទាំងបី តែទម្រង់មានតែក្នុង \`contact.html\`។ នៅទំព័រផ្សេង \`querySelector("#contact")\` ឲ្យ \`null\` ហើយកូដខាងក្រោមនឹងគាំង។ ដូច្នេះសួរសិន៖

${code(
  `
const contactForm = document.querySelector("#contact");
if (contactForm) {
  setUpForm(contactForm);
}
`,
  'js',
)}

## ជំហានទី 5៖ ទម្រង់ដែលជួយ

ក្រោមប្រអប់នីមួយៗ បន្ថែមកន្លែងសម្រាប់សារកំហុស ហើយភ្ជាប់វាដោយ \`aria-describedby\`៖

### ឧទាហរណ៍៖ សារកំហុសក្បែរប្រអប់

${playPage(FORM.replace('    <p id="counter"></p>\n', ''), CHECK_FORM, join(STYLE, FORM_STYLE))}

ចុច **ផ្ញើ** ទាំងទទេ រួចវាយក្នុងប្រអប់ក្រហម ហើយមើលសារបាត់ដោយខ្លួនឯង។

- \`form.noValidate = true\` បិទសាររបស់ browser ព្រោះយើងមានសារផ្ទាល់ខ្លួន។ វានៅក្នុង JavaScript ដូច្នេះបើ JavaScript មិនដំណើរការ \`required\` នៅតែការពារ។
- \`rules\` ជាបញ្ជីនៃវត្ថុ។ ចង់ពិនិត្យប្រអប់ថ្មី? បន្ថែមច្បាប់មួយ។
- បើមានកំហុស យើងបញ្ឈប់ការផ្ញើ ហើយ \`focus()\` លើប្រអប់ខុសទីមួយ។
- បើត្រឹមត្រូវ យើង **មិន** ហៅ \`preventDefault()\` ដូច្នេះទម្រង់ទៅ \`thanks.html\` តាមធម្មតា។

## ជំហានទី 6៖ សេចក្ដីព្រាងមិនបាត់

ធ្លាប់សរសេរសារវែង រួចបិទទំព័រដោយច្រឡំទេ?

### ឧទាហរណ៍៖ ទំព័រទំនាក់ទំនងពេញលេញ

${playPage(join(HEADER, FORM), join(THEME, CHECK_FORM, DRAFT), join(STYLE, HEADER_STYLE, FORM_STYLE))}

សរសេរសារពាក់កណ្ដាល រួចចុច **ដំណើរការ**។ អត្ថបទនៅដដែល!

\`event.defaultPrevented\` គឺ \`true\` បើការពិនិត្យបានបញ្ឈប់ការផ្ញើ។ ដូច្នេះយើងលុបសេចក្ដីព្រាងតែពេលផ្ញើពិត។

យើងរក្សាទុកតែសារ មិនរក្សាទុកព័ត៌មានផ្ទាល់ខ្លួនផ្សេងទេ ព្រោះអ្នកផ្សេងអាចប្រើឧបករណ៍នេះ។

## ជំហានទី 7៖ បញ្ជីពិនិត្យ

**ទំព័រទាំងបី**

- Console គ្មានសារក្រហម។
- ប៊ូតុងពណ៌ដំណើរការ ហើយនៅចាំពេលប្ដូរទំព័រ។
- អក្សរអានបានទាំងផ្ទៃភ្លឺ និងងងឹត។

**ទម្រង់**

- ផ្ញើទទេ ឃើញសារ ហើយទស្សន៍ទ្រនិចទៅប្រអប់ខុស។
- កែរួច សារបាត់។
- ផ្ញើត្រឹមត្រូវ ទៅ \`thanks.html\` ហើយសេចក្ដីព្រាងលុប។

**គ្មាន JavaScript**

- លុប \`<script>\` បណ្ដោះអាសន្ន។ ទំព័រនៅអានបាន ហើយប៊ូតុងពណ៌មិនបង្ហាញ។

**កូដ**

- គ្មាន \`innerHTML\` ជាមួយអក្សររបស់អ្នកប្រើ។
- គ្មាន \`console.log\` ឬ \`debugger\` ដែលភ្លេច។
- អនុគមន៍ខ្លី ឈ្មោះច្បាស់។

> **ចាំ៖** ទម្រង់នេះមិនទាន់ផ្ញើសារទៅអ្នកណាទេ។ ដើម្បីទទួលសារពិត ត្រូវការ server។ នោះជារឿងសម្រាប់វគ្គក្រោយ។

## កំហុសដែលជួបញឹកញាប់

- **\`Cannot read properties of null\` លើទំព័រមួយ** — ធាតុមិនមានលើទំព័រនោះ។ ប្រើ \`if\`។
- **ពណ៌លោតមួយភ្លែតពេលបើកទំព័រ** — \`defer\` រង់ចាំ HTML ចប់។ វាធម្មតា ហើយអ្នកអាចកែវាពេលក្រោយ ដោយដាក់ផ្នែកអានពណ៌ក្នុង script តូចមួយគ្មាន \`defer\`។
- **ប៊ូតុង \`hidden\` នៅតែឃើញ** — CSS \`display\` លើវាឈ្នះ \`hidden\`។
- **ទម្រង់មិនដែលផ្ញើ** — ហៅ \`preventDefault()\` ជានិច្ច ជំនួសតែពេលខុស។
- **ចម្លង script ទៅទំព័រនីមួយៗ** — ប្រើឯកសារតែមួយ ហើយភ្ជាប់វាបីដង។

## បន្តទៅណាទៀត?

អ្នកចាប់ផ្ដើមពី \`console.log("សួស្ដី!")\` ហើយឥឡូវអ្នកសង់កម្មវិធីពិត។ ផ្លូវបន្ទាប់៖

- **អនុវត្ត** — សង់រឿងតូចៗដែលអ្នកចង់បាន៖ ល្បែងទាយលេខ កម្មវិធីគណនា ឬតេស្តពាក្យអង់គ្លេស។ នេះសំខាន់ជាងគេ!
- **Python** — ភាសាងាយអាន សម្រាប់ទិន្នន័យ និងវិទ្យាសាស្ត្រ។
- **React** — ឧបករណ៍សម្រាប់កម្មវិធីធំៗ។ វាប្រើគំនិត «ប្ដូរទិន្នន័យ → បង្ហាញ» ដែលអ្នកចេះហើយ។

អបអរសាទរ! អ្នកជាអ្នកសរសេរកូដហើយ។
`,
  task: `
បន្ថែមបញ្ជីសៀវភៅក្នុង \`about.html\`៖

1. បង្កើតបញ្ជីនៃវត្ថុ៖ \`title\`, \`author\` និង \`isRead\`។
2. បង្ហាញវាជា \`<li>\` ដោយ \`createElement\`។ សៀវភៅដែលអានរួចមាន \`✓\` នៅមុខ។
3. ពេលធីក \`#unread\` បង្ហាញតែសៀវភៅមិនទាន់អាន។
4. បង្ហាញចំនួនក្នុង \`#book-count\`។
5. កូដមិនត្រូវគាំងលើទំព័រដែលគ្មាន \`#books\`។

${playPage(
  BOOK_PAGE,
  `
const books = [
  { title: "ទុំទាវ", author: "ភិក្ខុសោម", isRead: true },
  { title: "សូផាត", author: "រឹម គីន", isRead: false },
];
`,
  STYLE,
)}
`,
  answer: `
${playPage(
  BOOK_PAGE,
  `
const books = [
  { title: "ទុំទាវ", author: "ភិក្ខុសោម", isRead: true },
  { title: "សូផាត", author: "រឹម គីន", isRead: false },
  { title: "ផ្កាស្រពោន", author: "នូ ហាច", isRead: false },
];

function setUpBooks(list) {
  const unread = document.querySelector("#unread");
  const count = document.querySelector("#book-count");

  function show() {
    let visible = books;
    if (unread.checked) {
      visible = books.filter((book) => !book.isRead);
    }

    list.replaceChildren();
    for (const book of visible) {
      const row = document.createElement("li");
      row.textContent = \`\${book.title} ដោយ \${book.author}\`;
      if (book.isRead) {
        row.prepend("✓ ");
      }
      list.append(row);
    }

    count.textContent = \`\${visible.length} ក្បាល\`;
  }

  unread.addEventListener("change", show);
  show();
}

const bookList = document.querySelector("#books");
if (bookList) {
  setUpBooks(bookList);
}
`,
  STYLE,
)}

\`show\` នៅក្នុង \`setUpBooks\` ដូច្នេះវាស្គាល់ \`list\`, \`unread\` និង \`count\`។ បន្ថែមកូដនេះនៅចុង \`script.js\` របស់អ្នក។

ឥឡូវបង្ហាញគេហទំព័ររបស់អ្នកទៅគ្រួសារ ឬមិត្តភក្ដិ។ អ្នកសង់វាដោយខ្លួនឯងទាំងអស់!
`,
  keyPoints: [
    'ទំព័រត្រូវប្រើបាន ទោះ JavaScript មិនដំណើរការ។',
    '`data-theme` លើ `<html>` ប្ដូរពណ៌ទាំងអស់តាម CSS។',
    '`script.js` មួយសម្រាប់ទំព័រច្រើន៖ ពិនិត្យថាធាតុមានសិន។',
    'បញ្ឈប់ការផ្ញើតែពេលទម្រង់ខុស។',
    'បន្តអនុវត្ត ដោយសង់អ្វីដែលអ្នកចង់បាន។',
  ],
  questions: [
    mc(
      'ហេតុអ្វីប៊ូតុងប្ដូរពណ៌ `hidden` ក្នុង HTML?',
      [
        ['ព្រោះគ្មាន JavaScript វាគ្មានប្រយោជន៍', true],
        ['ដើម្បីឲ្យទំព័រលឿន', false],
        ['ព្រោះវាជារឿងសម្ងាត់', false],
        ['ព្រោះ CSS មិនស្គាល់ប៊ូតុង', false],
      ],
      'JavaScript បង្ហាញវា ពេលវារួចរាល់។',
    ),
    mc(
      '`document.documentElement` ជាធាតុណា?',
      [
        ['`<html>`', true],
        ['`<body>`', false],
        ['`<head>`', false],
        ['`<main>`', false],
      ],
      'យើងដាក់ `data-theme` លើវា។',
    ),
    mc(
      '`script.js` គាំងនៅ `index.html` ព្រោះទម្រង់មានតែក្នុង `contact.html`។ កែយ៉ាងណា?',
      [
        ['ពិនិត្យ `if (contactForm)` មុនប្រើ', true],
        ['ដាក់ទម្រង់ក្នុងគ្រប់ទំព័រ', false],
        ['លុប `defer`', false],
        ['ប្រើ `innerHTML`', false],
      ],
      '`querySelector` ឲ្យ `null` ពេលគ្មានធាតុ។',
    ),
    mc(
      'អ្នកអានមិនធ្លាប់ជ្រើសពណ៌។ កម្មវិធីគួរប្រើអ្វី?',
      [
        ['ការកំណត់របស់ឧបករណ៍', true],
        ['ពណ៌ចៃដន្យ', false],
        ['ងងឹតជានិច្ច', false],
        ['បង្ហាញសារកំហុស', false],
      ],
      '`matchMedia("(prefers-color-scheme: dark)")` ប្រាប់យើង។',
    ),
    mc(
      'ពេលណាទម្រង់គួរហៅ `event.preventDefault()`?',
      [
        ['តែពេលមានកំហុស', true],
        ['ជានិច្ច', false],
        ['តែពេលត្រឹមត្រូវ', false],
        ['មិនដែល', false],
      ],
      'បើត្រឹមត្រូវ ឲ្យវាផ្ញើទៅ `thanks.html` តាមធម្មតា។',
    ),
    mc(
      'សារកំហុសភ្ជាប់ជាមួយប្រអប់សម្រាប់កម្មវិធីអានអេក្រង់ ដោយអ្វី?',
      [
        ['`aria-describedby`', true],
        ['`class="error"`', false],
        ['`maxlength`', false],
        ['`defer`', false],
      ],
      'វាប្រាប់ថាអត្ថបទណាពន្យល់ប្រអប់នេះ។',
    ),
    trueFalse(
      'គេហទំព័រល្អនៅតែអានបាន ទោះ JavaScript មិនដំណើរការ។',
      true,
      'JavaScript បន្ថែមភាពងាយស្រួលលើមូលដ្ឋាន។',
    ),
    trueFalse(
      'ត្រូវចម្លង `script.js` បីដង សម្រាប់ទំព័របី។',
      false,
      'ឯកសារតែមួយ ភ្ជាប់ដោយ `<script>` ក្នុងទំព័រនីមួយៗ។',
    ),
    trueFalse(
      'ទម្រង់ក្នុងគម្រោងនេះផ្ញើសារពិតទៅម្ចាស់គេហទំព័រ។',
      false,
      'ត្រូវការ server ដើម្បីទទួលសារ។',
    ),
    fillBlank(
      'បំពេញពាក្យដើម្បីប្ដូរ `data-theme`៖ `root._______.theme = "dark";`',
      ['dataset'],
      '`dataset` អាន និងប្ដូរ attribute `data-`។',
    ),
  ],
});
