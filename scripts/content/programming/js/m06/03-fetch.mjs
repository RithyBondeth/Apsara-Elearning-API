import {
  code,
  fillBlank,
  lesson,
  mc,
  playData,
  table,
  trueFalse,
} from '../helpers.mjs';

export const JS_FETCH = lesson({
  title: 'ទាញទិន្នន័យ៖ fetch',
  slug: 'js-fetch',
  minutes: 55,
  objectives: [
    'ពន្យល់ហេតុអ្វីទិន្នន័យនៅដាច់ពីកូដ។',
    'ទាញឯកសារ JSON ដោយ `fetch` និង `await`។',
    'បង្ហាញទិន្នន័យដែលទាញបានលើទំព័រ។',
  ],
  body: `
## ទិន្នន័យមកពីកន្លែងផ្សេង

កម្មវិធីអាកាសធាតុមិនសរសេរសីតុណ្ហភាពក្នុងកូដទេ។ វា **សួរ** កុំព្យូទ័រមួយទៀត (server) រាល់ពេលអ្នកបើក។ ដូចកុម្ម៉ង់អាហារ៖ អ្នកកុម្ម៉ង់ រង់ចាំ រួចម្ហូបមកដល់។

ទិន្នន័យច្រើនតែមកជា **JSON** ដែលអ្នកស្គាល់រួចហើយ។

## ទាញឯកសារដំបូង

កន្លែងសរសេរកូដនេះមានផ្ទាំងថ្មី \`data/books.json\`។ ចុចវាដើម្បីមើលទិន្នន័យ៖

### ឧទាហរណ៍៖ បញ្ជីសៀវភៅ

${playData({
  name: 'data/books.json',
  json: `
[
  { "title": "ទុំទាវ", "price": 12000 },
  { "title": "សូផាត", "price": 15000 }
]
`,
  js: `
async function loadBooks() {
  const response = await fetch("data/books.json");
  const books = await response.json();

  console.log(books.length);
  console.log(books[0].title);
}

loadBooks();
`,
})}

${table(
  ['កូដ', 'ដូចនៅភោជនីយដ្ឋាន'],
  [
    ['`fetch("data/books.json")`', 'កុម្ម៉ង់'],
    ['`await`', 'រង់ចាំម្ហូបមកដល់ មុនបន្ត'],
    ['`response`', 'ថាសដែលគ្របគម្រប'],
    ['`await response.json()`', 'បើកគម្រប យកទិន្នន័យ'],
    ['`async`', 'អនុគមន៍ដែលអាចរង់ចាំ'],
  ],
)}

ត្រូវ \`await\` **ពីរដង**៖ ម្ដងសម្រាប់ចម្លើយ ម្ដងទៀតសម្រាប់អានខ្លឹមសារ។ \`await\` ប្រើបានក្នុង \`async function\`។

ប្ដូរ JSON ក្នុងផ្ទាំងទិន្នន័យ រួចដំណើរការ។ លទ្ធផលប្ដូរ ដោយមិនប៉ះកូដ! អ្នកកែទិន្នន័យមិនចាំបាច់ចេះ JavaScript ទេ។

## អ្វីកើតឡើងពេលរង់ចាំ?

### ឧទាហរណ៍៖ លំដាប់

${playData({
  name: 'data/weather.json',
  json: `
{ "city": "បាត់ដំបង", "temperature": 34 }
`,
  js: `
async function showWeather() {
  console.log("2. កំពុងសួរ...");
  const response = await fetch("data/weather.json");
  const weather = await response.json();
  console.log(\`4. \${weather.city} \${weather.temperature} អង្សា\`);
}

console.log("1. ចាប់ផ្ដើម");
showWeather();
console.log("3. កូដផ្សេងបន្ត");
`,
})}

\`await\` ផ្អាកតែ **អនុគមន៍នោះ**។ កូដខាងក្រៅបន្ត ដូច្នេះទំព័រមិនគាំងទេ ហើយអ្នកប្រើនៅតែចុចបាន។

## ភ្លេច await

### ឧទាហរណ៍៖ ការសន្យា មិនមែនទិន្នន័យ

${playData({
  name: 'data/books.json',
  json: `
[{ "title": "ទុំទាវ", "price": 12000 }]
`,
  js: `
async function loadBooks() {
  const response = await fetch("data/books.json");
  const books = response.json();

  console.log(books);
  console.log(books.length);
}

loadBooks();
`,
})}

ឃើញ \`Promise\` មែនទេ? **Promise** គឺ «ការសន្យាថានឹងមានចម្លើយ» មិនមែនចម្លើយទេ។ ដូចវិក្កយបត្ររង់ចាំ មិនមែនម្ហូប។ បន្ថែម \`await\` មុន \`response.json()\`។

## បង្ហាញលើទំព័រ

### ឧទាហរណ៍៖ ម៉ឺនុយភោជនីយដ្ឋាន

${playData({
  name: 'data/menu.json',
  json: `
[
  { "name": "បាយសាច់ជ្រូក", "price": 8000 },
  { "name": "គុយទាវ", "price": 9000 },
  { "name": "បបរ", "price": 6000 }
]
`,
  html: `
<h1>ម៉ឺនុយ</h1>
<p id="status" role="status">កំពុងទាញ...</p>
<ul id="menu"></ul>
`,
  js: `
async function showMenu() {
  const response = await fetch("data/menu.json");
  const dishes = await response.json();

  const menu = document.querySelector("#menu");
  for (const dish of dishes) {
    const row = document.createElement("li");
    row.textContent = \`\${dish.name}៖ \${dish.price} រៀល\`;
    menu.append(row);
  }

  document.querySelector("#status").textContent = \`មាន \${dishes.length} មុខ\`;
}

showMenu();
`,
})}

បង្ហាញ «កំពុងទាញ...» ជានិច្ច ដើម្បីឲ្យអ្នកប្រើដឹងថាទំព័រមិនខូច។ ទិន្នន័យពីខាងក្រៅ ត្រូវបង្ហាញដោយ \`textContent\` ដូចជំពូកទី 5។

## ក្នុងកុំព្យូទ័ររបស់អ្នក

សំខាន់៖ បើអ្នកបើក \`index.html\` ដោយចុចពីរដង អាសយដ្ឋានចាប់ផ្ដើមដោយ \`file://\` ហើយ browser **មិនអនុញ្ញាត** ឲ្យ \`fetch\` អានឯកសារទេ ដើម្បីសុវត្ថិភាព។ អ្នកត្រូវការ **server តូចមួយ**៖

1. ក្នុង Visual Studio Code ដំឡើង extension ឈ្មោះ **Live Server**។
2. បើក folder គេហទំព័ររបស់អ្នក។
3. ចុចកណ្ដុរស្ដាំលើ \`index.html\` រួចជ្រើស **Open with Live Server**។

អាសយដ្ឋានក្លាយជា \`http://127.0.0.1:5500\` ហើយ \`fetch\` ដំណើរការ។ ដាក់ឯកសារដូចនេះ៖

${code(
  `
my-website/
├── index.html
├── script.js
└── data/
    └── menu.json
`,
  'text',
)}

កន្លែងសរសេរកូដក្នុងមេរៀននេះ \`fetch\` បានតែឯកសារក្នុងផ្ទាំងរបស់វា មិនមែនគេហទំព័រពិតទេ។

## JSON តឹងរ៉ឹងជាង JavaScript

${table(
  ['ច្បាប់', 'ត្រូវ', 'ខុស'],
  [
    ['ឈ្មោះលក្ខណៈមាន `" "`', '`{ "age": 5 }`', '`{ age: 5 }`'],
    ['អក្សរប្រើ `" "` តែប៉ុណ្ណោះ', '`"ក"`', "`'ក'`"],
    ['គ្មាន `,` នៅចុង', '`[1, 2]`', '`[1, 2,]`'],
    ['គ្មានកំណត់ចំណាំ', '', '`// ...`'],
  ],
)}

## កំហុសដែលជួបញឹកញាប់

- **ភ្លេច \`await\`** — ឃើញ \`Promise\` ឬ \`undefined\`។
- **\`await\` ក្នុងអនុគមន៍ធម្មតា** — \`SyntaxError\`។ បន្ថែម \`async\`។
- **\`response.json\` គ្មាន \`( )\`** — ទទួលអនុគមន៍ មិនមែនទិន្នន័យ។
- **ប្រើទិន្នន័យក្រោម \`loadBooks()\`** — នៅទីនោះទិន្នន័យមិនទាន់មកដល់។ ប្រើវា **ក្នុង** អនុគមន៍។
- **បើកដោយ \`file://\`** — \`Failed to fetch\`។ ប្រើ Live Server។
`,
  task: `
ឯកសារ \`data/students.json\` មានសិស្ស និងពិន្ទុ។

1. ទាញទិន្នន័យ។
2. បង្ហាញតែសិស្សដែលបានចាប់ពី 50 ជា \`<li>\`។
3. បង្ហាញមធ្យមភាគ **សិស្សទាំងអស់** ក្នុង \`#average\` (បង្គត់)។
4. ពេលរង់ចាំ \`#average\` បង្ហាញ \`កំពុងទាញ...\`។

${playData({
  name: 'data/students.json',
  json: `
[
  { "name": "សុខា", "score": 78 },
  { "name": "ម៉ាលី", "score": 92 },
  { "name": "ដារ៉ា", "score": 41 },
  { "name": "វិចិត្រ", "score": 50 }
]
`,
  html: `
<h1>សិស្សជាប់</h1>
<ul id="list"></ul>
<p id="average"></p>
`,
  js: `
async function showStudents() {

}

showStudents();
`,
})}

មធ្យមភាគត្រូវជា 65។
`,
  answer: `
${playData({
  name: 'data/students.json',
  json: `
[
  { "name": "សុខា", "score": 78 },
  { "name": "ម៉ាលី", "score": 92 },
  { "name": "ដារ៉ា", "score": 41 },
  { "name": "វិចិត្រ", "score": 50 }
]
`,
  html: `
<h1>សិស្សជាប់</h1>
<ul id="list"></ul>
<p id="average"></p>
`,
  js: `
async function showStudents() {
  const average = document.querySelector("#average");
  average.textContent = "កំពុងទាញ...";

  const response = await fetch("data/students.json");
  const students = await response.json();

  let total = 0;
  for (const student of students) {
    total += student.score;
  }

  for (const student of students.filter((one) => one.score >= 50)) {
    const row = document.createElement("li");
    row.textContent = \`\${student.name}៖ \${student.score}\`;
    document.querySelector("#list").append(row);
  }

  average.textContent = \`មធ្យមភាគ \${Math.round(total / students.length)}\`;
}

showStudents();
`,
})}

បន្ថែមសិស្សម្នាក់ក្នុងផ្ទាំង JSON រួចដំណើរការ។ កុំភ្លេច \`,\` រវាងវត្ថុ!
`,
  keyPoints: [
    '`fetch` ទាញទិន្នន័យពីឯកសារ ឬ server។',
    '`await` ពីរដង៖ `fetch` និង `response.json()`។',
    '`await` ប្រើក្នុង `async function`។',
    'បង្ហាញ «កំពុងទាញ...» ពេលរង់ចាំ។',
    '`fetch` មិនដំណើរការលើ `file://`។ ប្រើ Live Server។',
  ],
  questions: [
    mc(
      'ពាក្យណាធ្វើឲ្យអនុគមន៍រង់ចាំចម្លើយ?',
      [
        ['`await`', true],
        ['`return`', false],
        ['`while`', false],
        ['`setTimeout`', false],
      ],
      'វាប្រើក្នុង `async function`។',
    ),
    mc(
      '`console.log(books)` បង្ហាញ `Promise`។ ភ្លេចអ្វី?',
      [
        ['`await`', true],
        ['`const`', false],
        ['`textContent`', false],
        ['`push`', false],
      ],
      'Promise ជាការសន្យា មិនទាន់ជាចម្លើយ។',
    ),
    mc(
      '`await response.json()` ធ្វើអ្វី?',
      [
        ['អានខ្លឹមសារ JSON ជាវត្ថុ ឬបញ្ជី', true],
        ['ផ្ញើ JSON ទៅ server', false],
        ['រក្សាទុកក្នុង `localStorage`', false],
        ['លុបឯកសារ', false],
      ],
      'ដូចបើកគម្របថាស។',
    ),
    mc(
      'JSON ណាត្រឹមត្រូវ?',
      [
        ['`{ "name": "សុខា" }`', true],
        ['`{ name: "សុខា" }`', false],
        ["`{ 'name': 'សុខា' }`", false],
        ['`{ "name": "សុខា", }`', false],
      ],
      'ឈ្មោះលក្ខណៈមាន `" "` ហើយគ្មាន `,` នៅចុង។',
    ),
    mc(
      'បើក `index.html` ដោយចុចពីរដង ហើយ `fetch` មិនដំណើរការ។ ដំណោះស្រាយ?',
      [
        ['បើកតាម server តូច ដូចជា Live Server', true],
        ['ប្ដូរពណ៌ទំព័រ', false],
        ['ដាក់ `fetch` ក្នុង CSS', false],
        ['លុប `await`', false],
      ],
      'Browser មិនអនុញ្ញាត `fetch` លើ `file://` ទេ។',
    ),
    mc(
      'ហេតុអ្វីបង្ហាញ «កំពុងទាញ...»?',
      [
        ['ឲ្យអ្នកប្រើដឹងថាទំព័រមិនខូច', true],
        ['ដើម្បីឲ្យ `fetch` លឿន', false],
        ['ព្រោះ `await` ត្រូវការវា', false],
        ['ដើម្បីរក្សាទុកទិន្នន័យ', false],
      ],
      'អ៊ីនធឺណិតអាចយឺត។',
    ),
    trueFalse(
      'ពេល `await` រង់ចាំ ទំព័រទាំងមូលគាំង។',
      false,
      'វាផ្អាកតែអនុគមន៍នោះ។',
    ),
    trueFalse(
      '`await` អាចប្រើក្នុង `async function`។',
      true,
      'ក្នុងអនុគមន៍ធម្មតា វាឲ្យ `SyntaxError`។',
    ),
    trueFalse(
      'ទិន្នន័យពី server គួរបង្ហាញដោយ `innerHTML`។',
      false,
      'ប្រើ `textContent` ដើម្បីសុវត្ថិភាព។',
    ),
    fillBlank(
      'បំពេញពាក្យមុន `function` ដើម្បីប្រើ `await` បាន៖ `_____ function load() { }`',
      ['async'],
      '`async` សម្គាល់អនុគមន៍ដែលអាចរង់ចាំ។',
    ),
  ],
});
