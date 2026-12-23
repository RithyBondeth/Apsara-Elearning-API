import {
  fillBlank,
  lesson,
  mc,
  playPage,
  table,
  trueFalse,
} from '../helpers.mjs';

export const JS_SAFE_TEXT = lesson({
  title: 'បង្ហាញអក្សររបស់អ្នកប្រើដោយសុវត្ថិភាព',
  slug: 'js-safe-text',
  minutes: 45,
  objectives: [
    'ពន្យល់ហេតុអ្វី `innerHTML` គ្រោះថ្នាក់ជាមួយអក្សររបស់អ្នកប្រើ។',
    'ប្រើ `textContent` និង `createElement` ជំនួស។',
    'ពិនិត្យតំណដែលអ្នកប្រើផ្ញើមក។',
  ],
  body: `
## អក្សររបស់អ្នកណា?

គេហទំព័រមួយមានប្រអប់មតិ។ អ្នកទស្សនា **ណាក៏ដោយ** អាចវាយអ្វីក៏បាន ហើយអ្នកដទៃទាំងអស់មើលឃើញ។ ចុះបើគេមិនវាយមតិ តែវាយ **កូដ**?

ដូចអ្នកទទួលសំបុត្រពីមនុស្សចម្លែក៖ អានបាន តែកុំធ្វើតាមបញ្ជាក្នុងនោះ។

## innerHTML និង textContent

### ឧទាហរណ៍៖ អក្សរដដែល លទ្ធផលពីរ

${playPage(
  `
<p id="one"></p>
<p id="two"></p>
`,
  `
const text = "<strong>សួស្ដី</strong>";

document.querySelector("#one").innerHTML = text;
document.querySelector("#two").textContent = text;
`,
)}

- \`innerHTML\` អានអក្សរជា **HTML** ហើយបង្កើតធាតុពិត។
- \`textContent\` បង្ហាញអក្សរ **ដូចដែលវាយ** ដោយមិនធ្វើអ្វីទាំងអស់។

## ហេតុអ្វីគ្រោះថ្នាក់?

### ឧទាហរណ៍៖ មតិដែលលាក់កូដ

${playPage(
  `
<h2>មតិ</h2>
<div id="comments"></div>
`,
  `
// មតិនេះមកពីអ្នកប្រើម្នាក់
const comment = \`ល្អណាស់! <img src="x" onerror="alert('កូដរបស់អ្នកដទៃដំណើរការ!')">\`;

document.querySelector("#comments").innerHTML = comment;
`,
)}

មើល console៖ កូដក្នុង **មតិ** បានដំណើរការ! រូប \`x\` មិនមាន ដូច្នេះ browser ដំណើរការ \`onerror\`។

លើគេហទំព័រពិត កូដនោះដំណើរការក្នុងនាម **អ្នកអានគ្រប់រូប**។ វាអាចផ្ញើសារជំនួសគេ ប្ដូរទំព័រ ឬលួចទិន្នន័យ។ ការវាយប្រហារនេះហៅថា **XSS** (Cross-Site Scripting) ហើយជាបញ្ហាញឹកញាប់លើអ៊ីនធឺណិត។

ប្ដូរ \`innerHTML\` ទៅ \`textContent\` ក្នុងឧទាហរណ៍ រួចដំណើរការ។ ឥឡូវវាគ្រាន់តែជាអក្សរចម្លែក។ គ្មានអ្វីកើតឡើងទេ។

> យើងបង្ហាញបញ្ហានេះដើម្បីការពារគេហទំព័រ **របស់អ្នក**។ ការសាកវាលើគេហទំព័រអ្នកដទៃដោយគ្មានការអនុញ្ញាត ជារឿងខុសច្បាប់។

## ច្បាប់មាស

${table(
  ['អក្សរមកពីណា?', 'ប្រើអ្វី?'],
  [
    ['អ្នកប្រើវាយ (`value`)', '`textContent`'],
    ['អាសយដ្ឋានទំព័រ ឬ server', '`textContent`'],
    [
      'អក្សរដែល **អ្នក** សរសេរផ្ទាល់ក្នុងកូដ',
      '`textContent` ឬ `createElement`',
    ],
  ],
)}

ងាយចាំ៖ ប្រើ \`textContent\` ជានិច្ច។ ពេលត្រូវការធាតុ បង្កើតដោយ \`createElement\` ដូចមេរៀនមុន។ អ្នកមិនត្រូវការ \`innerHTML\` ក្នុងវគ្គនេះទេ។

### ឧទាហរណ៍៖ មតិមានឈ្មោះដិត

${playPage(
  `
<div id="comments"></div>
`,
  `
const comments = [
  { name: "សុខា", text: "មេរៀននេះងាយយល់!" },
  { name: "<h1>ម៉ាលី</h1>", text: "2 < 5 ហើយ 5 > 2" },
];

const box = document.querySelector("#comments");

for (const comment of comments) {
  const row = document.createElement("p");

  const name = document.createElement("strong");
  name.textContent = comment.name;

  row.append(name, "៖ ", comment.text);
  box.append(row);
}
`,
)}

យើងបានអក្សរដិតដោយ \`createElement\`។ \`append\` ទទួលអក្សរដែរ ហើយដាក់វាជា **អក្សរធម្មតា** ដូច \`textContent\`។

សង្កេតមតិទីពីរ៖ វិធីនេះមិនត្រឹមតែសុវត្ថិភាពទេ វាក៏ **ត្រឹមត្រូវ** ដែរ។ សញ្ញា \`<\` បង្ហាញដូចដែលគេវាយ។

## តំណពីអ្នកប្រើ

តំណអាចលាក់កូដដែរ៖ អាសយដ្ឋានដែលចាប់ផ្ដើមដោយ \`javascript:\` ដំណើរការកូដពេលចុច។ ទទួលតែ \`https://\`៖

### ឧទាហរណ៍៖ ពិនិត្យតំណ

${playPage(
  `
<ul id="links"></ul>
`,
  `
const links = ["https://www.wikipedia.org", "javascript:alert('ទេ!')"];
const list = document.querySelector("#links");

for (const link of links) {
  const row = document.createElement("li");

  if (link.startsWith("https://")) {
    const a = document.createElement("a");
    a.href = link;
    a.textContent = link;
    row.append(a);
  } else {
    row.textContent = "តំណមិនត្រូវបានអនុញ្ញាត";
  }

  list.append(row);
}
`,
)}

វិធីសាស្ត្រល្អ៖ ពិនិត្យអ្វីដែល **អនុញ្ញាត** មិនមែនអ្វីដែលហាមទេ។ បញ្ជីហាមតែងតែខ្វះអ្វីមួយ។

## កំហុសដែលជួបញឹកញាប់

- **\`box.innerHTML += input.value\`** — គ្រោះថ្នាក់ ហើយក៏បំផ្លាញ event លើធាតុចាស់ដែរ។
- **«មានតែខ្ញុំប្រើទេ»** — ថ្ងៃក្រោយមានអ្នកផ្សេង។ ធ្វើត្រូវតាំងពីដំបូង។
- **លុបតែពាក្យ \`<script>\`** — ឧទាហរណ៍ខាងលើគ្មាន \`<script>\` សោះ។
- **ជឿលើការពិនិត្យក្នុងទម្រង់** — គេអាចរំលងវា។ ការបង្ហាញត្រូវសុវត្ថិភាពដោយខ្លួនឯង។
- **ចម្លងកូដពីអ៊ីនធឺណិតដែលប្រើ \`innerHTML\`** — ប្ដូរទៅ \`textContent\`។
`,
  task: `
សៀវភៅភ្ញៀវនេះមាន **ចន្លោះសុវត្ថិភាព**។

1. វាយ \`<h1>ធំ</h1>\` ក្នុងប្រអប់សារ ដើម្បីឃើញបញ្ហា។
2. កែកូដឲ្យបង្ហាញសារដោយសុវត្ថិភាព។ ឈ្មោះនៅតែដិត។
3. កុំឲ្យផ្ញើសារទទេ ឬមានតែដកឃ្លា។

${playPage(
  `
<form id="form">
  <label for="name">ឈ្មោះ</label>
  <input id="name">
  <label for="text">សារ</label>
  <input id="text">
  <button>ផ្ញើ</button>
</form>
<div id="book"></div>
`,
  `
const form = document.querySelector("#form");
const book = document.querySelector("#book");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.querySelector("#name").value;
  const text = document.querySelector("#text").value;

  book.innerHTML += \`<p><strong>\${name}</strong>៖ \${text}</p>\`;
  form.reset();
});
`,
  `
label,
input {
  display: block;
}

input {
  margin-bottom: 8px;
}
`,
)}
`,
  answer: `
${playPage(
  `
<form id="form">
  <label for="name">ឈ្មោះ</label>
  <input id="name">
  <label for="text">សារ</label>
  <input id="text">
  <button>ផ្ញើ</button>
</form>
<p id="error" role="alert"></p>
<div id="book"></div>
`,
  `
const form = document.querySelector("#form");
const book = document.querySelector("#book");
const error = document.querySelector("#error");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.querySelector("#name").value.trim();
  const text = document.querySelector("#text").value.trim();

  if (name === "" || text === "") {
    error.textContent = "សូមបំពេញឈ្មោះ និងសារ។";
    return;
  }
  error.textContent = "";

  const row = document.createElement("p");
  const strong = document.createElement("strong");
  strong.textContent = name;
  row.append(strong, "៖ ", text);

  book.append(row);
  form.reset();
});
`,
  `
label,
input {
  display: block;
}

input {
  margin-bottom: 8px;
}
`,
)}

វាយ \`<h1>ធំ</h1>\` ម្ដងទៀត។ ឥឡូវវាបង្ហាញជាអក្សរធម្មតា។ សារនៅតែបាត់ពេលផ្ទុកទំព័រឡើងវិញ។ ជំពូកបន្ទាប់ អ្នកនឹងរៀនរក្សាទុកវា!

**សម្រាប់គេហទំព័ររបស់អ្នក៖** ស្វែងរកពាក្យ \`innerHTML\` ក្នុង \`script.js\` របស់អ្នក។ បើមាន ប្ដូរវាចេញ។
`,
  keyPoints: [
    '`innerHTML` អានអក្សរជា HTML ហើយអាចដំណើរការកូដ។',
    '`textContent` បង្ហាញអក្សរដូចដែលវាយ។',
    'XSS គឺកូដរបស់អ្នកដទៃដំណើរការក្នុងទំព័ររបស់អ្នក។',
    'ត្រូវការធាតុ? ប្រើ `createElement` និង `append`។',
    'ទទួលតែតំណដែលចាប់ផ្ដើមដោយ `https://`។',
  ],
  questions: [
    mc(
      'អ្វីបង្ហាញអក្សររបស់អ្នកប្រើដោយសុវត្ថិភាព?',
      [
        ['`el.textContent = text`', true],
        ['`el.innerHTML = text`', false],
        ['`el.innerHTML += text`', false],
        ['`el.outerHTML = text`', false],
      ],
      '`textContent` មិនបង្កើតធាតុ ឬដំណើរការកូដទេ។',
    ),
    mc(
      '`el.textContent = "<b>ក</b>"` បង្ហាញអ្វី?',
      [
        ['អក្សរ `<b>ក</b>` ដូចដែលសរសេរ', true],
        ['អក្សរ ក ដិត', false],
        ['គ្មានអ្វី', false],
        ['សារកំហុស', false],
      ],
      'វាមិនអានអក្សរជា HTML ទេ។',
    ),
    mc(
      'XSS ជាអ្វី?',
      [
        ['កូដរបស់អ្នកដទៃដំណើរការក្នុងទំព័ររបស់អ្នក', true],
        ['ប្រភេទរូបភាព', false],
        ['វិធីធ្វើឲ្យទំព័រលឿន', false],
        ['ឈ្មោះ event មួយ', false],
      ],
      'វាដំណើរការក្នុងនាមអ្នកអាន។',
    ),
    mc(
      'ចង់បានឈ្មោះអ្នកប្រើជាអក្សរដិត។ វិធីណាសុវត្ថិភាព?',
      [
        ['`createElement("strong")` រួច `textContent`', true],
        ['ភ្ជាប់ `<strong>` និងឈ្មោះ ក្នុង `innerHTML`', false],
        ['សុំអ្នកប្រើវាយ `<strong>`', false],
        ['ប្រើ `alert`', false],
      ],
      'កូដរបស់យើងបង្កើតធាតុ។ អ្នកប្រើផ្ដល់តែអក្សរ។',
    ),
    mc(
      'តំណណាគួរទទួលពីអ្នកប្រើ?',
      [
        ['`https://example.com`', true],
        ['`javascript:run()`', false],
        ['អ្វីក៏បានដែលគេវាយ', false],
        ['អក្សរទទេ', false],
      ],
      'ពិនិត្យដោយ `startsWith("https://")`។',
    ),
    mc(
      'ហេតុអ្វីលុបតែពាក្យ `<script>` មិនគ្រប់គ្រាន់?',
      [
        ['កូដអាចលាក់កន្លែងផ្សេង ដូចជា `onerror`', true],
        ['`<script>` មិនមាន', false],
        ['វាធ្វើឲ្យទំព័រយឺត', false],
        ['CSS នឹងខូច', false],
      ],
      'បញ្ជីហាមតែងតែខ្វះអ្វីមួយ។',
    ),
    trueFalse(
      '`innerHTML` សុវត្ថិភាព បើមតិខ្លី។',
      false,
      'ប្រវែងមិនសំខាន់ទេ។ កូដខ្លីក៏ដំណើរការដែរ។',
    ),
    trueFalse(
      '`row.append("<b>ក</b>")` បង្ហាញជាអក្សរធម្មតា។',
      true,
      '`append` ដាក់អក្សរជាអក្សរ មិនអានជា HTML។',
    ),
    trueFalse(
      'ការពិនិត្យទម្រង់ក្នុង browser ការពារ XSS បានទាំងស្រុង។',
      false,
      'គេអាចរំលងវា។ ត្រូវបង្ហាញដោយសុវត្ថិភាពដែរ។',
    ),
    fillBlank(
      'បំពេញលក្ខណៈសុវត្ថិភាព៖ `box.____________ = input.value;`',
      ['textContent'],
      '`textContent` បង្ហាញអក្សរដូចដែលវាយ។',
    ),
  ],
});
