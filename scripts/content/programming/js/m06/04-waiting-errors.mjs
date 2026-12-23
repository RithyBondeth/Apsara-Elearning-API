import {
  fillBlank,
  lesson,
  mc,
  playData,
  playJs,
  table,
  trueFalse,
} from '../helpers.mjs';

export const JS_WAITING_ERRORS = lesson({
  title: 'ពេលមានបញ្ហា៖ try និង catch',
  slug: 'js-waiting-errors',
  minutes: 55,
  objectives: [
    'ចាប់កំហុសដោយ `try` និង `catch`។',
    'ពិនិត្យ `response.ok` ក្រោយ `fetch`។',
    'បង្ហាញស្ថានភាពបី៖ កំពុងទាញ បានទិន្នន័យ និងមានបញ្ហា។',
  ],
  body: `
## អ៊ីនធឺណិតដាច់

រហូតមកដល់ពេលនេះ យើងសន្មតថាអ្វីៗដំណើរការល្អ។ ក្នុងពិភពពិត៖ អ៊ីនធឺណិតដាច់ ឯកសារបាត់ server រវល់។ កម្មវិធីល្អ **ត្រៀមខ្លួន** ដូចយកកង់ស្ប៉ារទៅជាមួយពេលធ្វើដំណើរឆ្ងាយ។

## try និង catch

### ឧទាហរណ៍៖ សំណាញ់ការពារ

${playJs(`
const text = "{ នេះមិនមែន JSON ទេ";

try {
  const data = JSON.parse(text);
  console.log("បានទិន្នន័យ", data);
} catch (error) {
  console.log("អានមិនបាន។ ប្រើតម្លៃដើមជំនួស។");
  console.log(error.name);
}

console.log("កម្មវិធីនៅបន្ត");
`)}

- \`try\` (សាក)៖ កូដដែលអាចមានបញ្ហា។
- \`catch\` (ចាប់)៖ ធ្វើអ្វី **បើ** មានបញ្ហា។
- \`error\` ជាវត្ថុប្រាប់ពីបញ្ហា៖ \`error.name\` និង \`error.message\`។

គ្មាន \`try\` បន្ទាត់ចុងក្រោយមិនដំណើរការទេ ព្រោះកំហុសបញ្ឈប់កូដ។ បើគ្មានបញ្ហា \`catch\` ត្រូវបានរំលង។

## fetch មានបញ្ហាពីរប្រភេទ

${table(
  ['បញ្ហា', '`fetch` ធ្វើអ្វី?', 'ចាប់ដោយ'],
  [
    ['ទៅមិនដល់ server (អ៊ីនធឺណិតដាច់)', 'បោះកំហុស', '`catch`'],
    [
      'Server ឆ្លើយថា «គ្មានឯកសារ» (404)',
      '**មិន** បោះកំហុស',
      'ពិនិត្យ `response.ok`',
    ],
  ],
)}

ដូចផ្ញើសំបុត្រ៖ អ្នកប្រៃសណីយ៍ទៅមិនដល់ផ្ទះ ខុសពីទៅដល់ហើយ គេប្រាប់ថា «គ្មានអ្នកឈ្មោះនេះទេ»។

### ឧទាហរណ៍៖ ឈ្មោះឯកសារខុស

${playData({
  name: 'data/menu.json',
  json: `
["បបរ", "គុយទាវ"]
`,
  js: `
async function load() {
  const response = await fetch("data/manu.json");

  console.log(response.ok);
  console.log(response.status);
}

load();
`,
})}

យើងសរសេរ \`manu\` ជំនួស \`menu\`។ \`response.ok\` គឺ \`false\` ហើយ \`404\` មានន័យថា «រកមិនឃើញ»។ កូដ **បន្តដំណើរការ** ដូច្នេះបើមិនពិនិត្យ \`response.json()\` នឹងមានកំហុសចម្លែក។

លេខ \`status\` ដែលជួបញឹក៖ \`200\` ជោគជ័យ \`404\` រកមិនឃើញ \`500\` server មានបញ្ហា។

## ដាក់ទាំងពីរជាមួយគ្នា

### ឧទាហរណ៍៖ ទាញដោយសុវត្ថិភាព

${playData({
  name: 'data/menu.json',
  json: `
["បបរ", "គុយទាវ"]
`,
  html: `
<h1>ម៉ឺនុយ</h1>
<p id="status" role="status"></p>
<ul id="menu"></ul>
<button id="again" hidden>សាកម្ដងទៀត</button>
`,
  js: `
const status = document.querySelector("#status");
const menu = document.querySelector("#menu");
const again = document.querySelector("#again");

async function showMenu() {
  status.textContent = "កំពុងទាញ...";
  again.hidden = true;
  menu.replaceChildren();

  try {
    const response = await fetch("data/menu.json");
    if (!response.ok) {
      throw new Error(\`Server ឆ្លើយ \${response.status}\`);
    }

    const dishes = await response.json();
    for (const dish of dishes) {
      const row = document.createElement("li");
      row.textContent = dish;
      menu.append(row);
    }
    status.textContent = "";
  } catch (error) {
    console.error(error);
    status.textContent = "ទាញម៉ឺនុយមិនបាន។ ពិនិត្យអ៊ីនធឺណិត រួចសាកម្ដងទៀត។";
    again.hidden = false;
  }
}

again.addEventListener("click", showMenu);
showMenu();
`,
})}

\`throw new Error("...")\` **បោះកំហុសដោយខ្លួនឯង**។ វាលោតទៅ \`catch\` ភ្លាម ដូច្នេះបញ្ហាទាំងពីរប្រភេទត្រូវបានដោះស្រាយនៅកន្លែងតែមួយ។

សាកធ្វើឲ្យខូច៖

1. ប្ដូរ \`"data/menu.json"\` ទៅ \`"data/x.json"\` ក្នុងកូដ។
2. លុប \`]\` ក្នុងផ្ទាំង JSON។
3. ប្ដូរអាសយដ្ឋានទៅ \`"https://example.com"\` (កន្លែងនេះទៅមិនដល់ ដូចអ៊ីនធឺណិតដាច់)។

ទាំងបីករណី អ្នកប្រើឃើញសារច្បាស់ និងប៊ូតុងសាកម្ដងទៀត។

## ស្ថានភាពបី

ទំព័រដែលទាញទិន្នន័យ ត្រូវមានចម្លើយសម្រាប់បី៖

1. **កំពុងទាញ** — «កំពុងទាញ...»
2. **បានហើយ** — ទិន្នន័យ (បើទទេ និយាយថា «មិនទាន់មានអ្វីទេ»)
3. **មានបញ្ហា** — មានអ្វីកើតឡើង ហើយអ្នកប្រើអាចធ្វើអ្វី

សារសម្រាប់ **អ្នកប្រើ** ជាភាសាងាយ។ ព័ត៌មានលម្អិតសម្រាប់ **អ្នក** ដាក់ក្នុង \`console.error(error)\`។

## finally

កូដក្នុង \`finally\` ដំណើរការ **ជានិច្ច** ទោះជោគជ័យ ឬមានបញ្ហា៖

### ឧទាហរណ៍៖ បើកប៊ូតុងវិញជានិច្ច

${playData({
  name: 'data/quote.json',
  json: `
{ "text": "តក់ៗពេញបំពង់" }
`,
  html: `
<button id="load">អានសុភាសិត</button>
<p id="quote" role="status"></p>
`,
  js: `
const button = document.querySelector("#load");
const quote = document.querySelector("#quote");

button.addEventListener("click", async () => {
  button.disabled = true;
  quote.textContent = "កំពុងទាញ...";

  try {
    const response = await fetch("data/quote.json");
    if (!response.ok) {
      throw new Error(response.status);
    }
    const data = await response.json();
    quote.textContent = data.text;
  } catch (error) {
    console.error(error);
    quote.textContent = "សូមសាកម្ដងទៀត។";
  } finally {
    button.disabled = false;
  }
});
`,
})}

បើបើកប៊ូតុងវិញតែក្នុង \`try\` ហើយមានបញ្ហា វានឹងបិទជារៀងរហូត។ សង្កេត៖ arrow function ក៏អាចជា \`async\` ដែរ។

## កុំលាក់កំហុស

\`try\` មិនមែនសម្រាប់គ្របកូដទាំងមូលទេ។ ប្រើវាតែពេលបញ្ហាមកពី **ខាងក្រៅ**៖ អ៊ីនធឺណិត ឯកសារ ទិន្នន័យដែលរក្សាទុក។ អក្ខរាវិរុទ្ធខុសក្នុងកូដ ត្រូវ **កែ** មិនមែនចាប់ទេ។

## កំហុសដែលជួបញឹកញាប់

- **\`catch { }\` ទទេ** — បញ្ហាបាត់ដោយស្ងៀមស្ងាត់។ យ៉ាងតិច \`console.error(error)\`។
- **មិនពិនិត្យ \`response.ok\`** — 404 ក្លាយជា \`SyntaxError\` ដែលច្រឡំ។
- **\`fetch\` គ្មាន \`await\` ក្នុង \`try\`** — កំហុសកើតក្រោយ \`try\` ចប់ ដូច្នេះ \`catch\` មិនចាប់បាន។
- **សារ «Error: 404» សម្រាប់អ្នកប្រើ** — ប្រាប់ថាគេអាចធ្វើអ្វី។
- **«កំពុងទាញ...» នៅជាប់រហូត** — ភ្លេចប្ដូរវាក្នុង \`catch\`។
`,
  task: `
កូដនេះដំណើរការតែពេលអ្វីៗល្អ។ ធ្វើឲ្យវារឹងមាំ៖

1. បង្ហាញ «កំពុងទាញ...» ពេលរង់ចាំ។
2. ពិនិត្យ \`response.ok\` និងប្រើ \`try\`/\`catch\`។
3. បើបញ្ជីទទេ បង្ហាញ \`មិនទាន់មានព័ត៌មានទេ\`។
4. បើមានបញ្ហា បង្ហាញសារដែលជួយអ្នកប្រើ។

សាកទាំងបី៖ ទិន្នន័យធម្មតា បញ្ជីទទេ \`[]\` និងឈ្មោះឯកសារខុស។

${playData({
  name: 'data/news.json',
  json: `
["សាលាបើកថ្ងៃចន្ទ", "ប្រកួតបាល់ទាត់ថ្ងៃសៅរ៍"]
`,
  html: `
<h1>ព័ត៌មានសាលា</h1>
<p id="status" role="status"></p>
<ul id="list"></ul>
`,
  js: `
async function showNews() {
  const response = await fetch("data/news.json");
  const news = await response.json();

  for (const title of news) {
    const row = document.createElement("li");
    row.textContent = title;
    document.querySelector("#list").append(row);
  }
}

showNews();
`,
})}
`,
  answer: `
${playData({
  name: 'data/news.json',
  json: `
["សាលាបើកថ្ងៃចន្ទ", "ប្រកួតបាល់ទាត់ថ្ងៃសៅរ៍"]
`,
  html: `
<h1>ព័ត៌មានសាលា</h1>
<p id="status" role="status"></p>
<ul id="list"></ul>
`,
  js: `
const status = document.querySelector("#status");

async function showNews() {
  status.textContent = "កំពុងទាញ...";

  try {
    const response = await fetch("data/news.json");
    if (!response.ok) {
      throw new Error(\`Server ឆ្លើយ \${response.status}\`);
    }
    const news = await response.json();

    if (news.length === 0) {
      status.textContent = "មិនទាន់មានព័ត៌មានទេ";
      return;
    }

    for (const title of news) {
      const row = document.createElement("li");
      row.textContent = title;
      document.querySelector("#list").append(row);
    }
    status.textContent = "";
  } catch (error) {
    console.error(error);
    status.textContent = "បើកព័ត៌មានមិនបាន។ សូមផ្ទុកទំព័រឡើងវិញ។";
  }
}

showNews();
`,
})}

**សម្រាប់គេហទំព័ររបស់អ្នក៖** យកបញ្ជីពីជំពូកទី 5 ដាក់ក្នុង \`data/\` ជា JSON រួចទាញវាដោយ \`fetch\` តាម Live Server។
`,
  keyPoints: [
    '`try` សាក ហើយ `catch` ដោះស្រាយពេលមានបញ្ហា។',
    '404 មិនបោះកំហុសទេ។ ពិនិត្យ `response.ok`។',
    '`throw new Error()` បោះកំហុសដោយខ្លួនឯង។',
    'បង្ហាញស្ថានភាពបី៖ កំពុងទាញ បានហើយ មានបញ្ហា។',
    '`finally` ដំណើរការជានិច្ច។',
  ],
  questions: [
    mc(
      'កូដក្នុង `catch` ដំណើរការពេលណា?',
      [
        ['ពេលមានកំហុសក្នុង `try`', true],
        ['ជានិច្ច', false],
        ['មុន `try`', false],
        ['ពេលគ្មានកំហុស', false],
      ],
      'បើគ្មានកំហុស វាត្រូវបានរំលង។',
    ),
    mc(
      'ឯកសារមិនមាន (404)។ `fetch` ធ្វើអ្វី?',
      [
        ['ឲ្យ `response` ដែល `ok` គឺ `false`', true],
        ['បោះកំហុសទៅ `catch` ដោយស្វ័យប្រវត្តិ', false],
        ['ឲ្យបញ្ជីទទេ', false],
        ['រង់ចាំរហូត', false],
      ],
      'ដូច្នេះត្រូវពិនិត្យ `response.ok`។',
    ),
    mc(
      '`throw new Error("...")` ក្នុង `try` ធ្វើអ្វី?',
      [
        ['លោតទៅ `catch`', true],
        ['បិទ browser', false],
        ['សាក `fetch` ម្ដងទៀត', false],
        ['បន្តបន្ទាត់បន្ទាប់', false],
      ],
      'បន្ទាត់ដែលនៅសល់ក្នុង `try` ត្រូវបានរំលង។',
    ),
    mc(
      'សារណាល្អជាងគេសម្រាប់អ្នកប្រើ?',
      [
        ['«ទាញមិនបាន។ ពិនិត្យអ៊ីនធឺណិត រួចសាកម្ដងទៀត។»', true],
        ['«TypeError: Failed to fetch»', false],
        ['«404»', false],
        ['ទំព័រទទេ', false],
      ],
      'វាប្រាប់ថាអាចធ្វើអ្វី។',
    ),
    mc(
      'កូដក្នុង `finally` ដំណើរការពេលណា?',
      [
        ['ជានិច្ច ទោះជោគជ័យ ឬមានបញ្ហា', true],
        ['តែពេលជោគជ័យ', false],
        ['តែពេលមានបញ្ហា', false],
        ['មិនដែល', false],
      ],
      'ល្អសម្រាប់បើកប៊ូតុងវិញ។',
    ),
    mc(
      'ពេលណាគួរប្រើ `try`/`catch`?',
      [
        ['ពេលបញ្ហាអាចមកពីខាងក្រៅ ដូចជាអ៊ីនធឺណិត', true],
        ['ជុំវិញគ្រប់បន្ទាត់', false],
        ['ដើម្បីលាក់អក្ខរាវិរុទ្ធខុសក្នុងកូដ', false],
        ['តែក្នុង CSS', false],
      ],
      'កំហុសក្នុងកូដខ្លួនឯង ត្រូវកែ។',
    ),
    trueFalse(
      '`catch` ទទេជាវិធីល្អ ព្រោះគ្មានសារក្រហម។',
      false,
      'បញ្ហាបាត់ ហើយអ្នករកមិនឃើញ។',
    ),
    trueFalse(
      '`response.status` ស្មើ `200` មានន័យថាជោគជ័យ។',
      true,
      '`404` មានន័យថារកមិនឃើញ។',
    ),
    trueFalse(
      'ក្រោយ `catch` ចប់ កូដខាងក្រោមនៅបន្តដំណើរការ។',
      true,
      'កំហុសត្រូវបានដោះស្រាយហើយ។',
    ),
    fillBlank(
      'បំពេញពាក្យ៖ `try { load(); } _____ (error) { show(error); }`',
      ['catch'],
      '`catch` ចាប់កំហុសពី `try`។',
    ),
  ],
});
