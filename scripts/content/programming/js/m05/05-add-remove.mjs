import {
  fillBlank,
  lesson,
  mc,
  playPage,
  table,
  trueFalse,
} from '../helpers.mjs';

export const JS_ADD_REMOVE = lesson({
  title: 'បន្ថែម និងលុបធាតុ',
  slug: 'js-add-remove',
  minutes: 55,
  objectives: [
    'បង្កើតធាតុថ្មី ហើយដាក់វាក្នុងទំព័រ។',
    'បង្ហាញបញ្ជីទិន្នន័យជាធាតុ HTML។',
    'លុបធាតុ និងទិន្នន័យរបស់វា។',
  ],
  body: `
## បីជំហានបង្កើតធាតុ

ដូចព្យួររូបថតលើជញ្ជាំង៖ បង្កើតស៊ុម ដាក់រូប រួចព្យួរ។

### ឧទាហរណ៍៖ បន្ថែមភេសជ្ជៈ

${playPage(
  `
<ul id="menu">
  <li>កាហ្វេ</li>
</ul>
`,
  `
const menu = document.querySelector("#menu");

const item = document.createElement("li");
item.textContent = "តែបៃតង";
menu.append(item);
`,
)}

${table(
  ['ជំហាន', 'កូដ'],
  [
    ['1. បង្កើត', '`document.createElement("li")`'],
    ['2. បំពេញ', '`item.textContent = "..."`'],
    ['3. ដាក់ក្នុងទំព័រ', '`menu.append(item)`'],
  ],
)}

ភ្លេចជំហានទី 3 ធាតុមាន តែ **មិនឃើញ** លើទំព័រ។ \`append\` ដាក់នៅចុង។ \`prepend\` ដាក់នៅដើម។

ក្នុង \`createElement\` សរសេរឈ្មោះ tag គ្មាន \`< >\`។

## ពីទិន្នន័យទៅទំព័រ

ជំពូកទី 4 អ្នកបានបង្កើតបញ្ជីនៃវត្ថុ។ ឥឡូវ យើងបង្ហាញវាលើទំព័រពិត៖

### ឧទាហរណ៍៖ ហាងសៀវភៅ

${playPage(
  `
<h1>ហាងសៀវភៅ</h1>
<div id="shop"></div>
`,
  `
const books = [
  { title: "ទុំទាវ", price: 12000 },
  { title: "សូផាត", price: 15000 },
  { title: "ផ្កាស្រពោន", price: 9000 },
];

const shop = document.querySelector("#shop");

for (const book of books) {
  const card = document.createElement("article");
  card.classList.add("card");

  const title = document.createElement("h2");
  title.textContent = book.title;

  const price = document.createElement("p");
  price.textContent = \`\${book.price} រៀល\`;

  card.append(title, price);
  shop.append(card);
}
`,
  `
.card {
  margin-bottom: 8px;
  padding: 12px;
  background-color: #ccfbf1;
  color: #134e4a;
}
`,
)}

\`append\` ទទួលធាតុច្រើនបាន។ បន្ថែមសៀវភៅក្នុងបញ្ជី ហើយកាតថ្មីលេចឡើង ដោយមិនប៉ះ HTML! គេហទំព័រលក់ទំនិញធ្វើការបែបនេះ។

## លុបធាតុ

### ឧទាហរណ៍៖ បិទសារ

${playPage(
  `
<div id="notice">
  <p>ហាងបិទថ្ងៃអាទិត្យ</p>
  <button id="close">បិទ</button>
</div>
<p>អត្ថបទនៅខាងក្រោម</p>
`,
  `
document.querySelector("#close").addEventListener("click", () => {
  document.querySelector("#notice").remove();
});
`,
)}

\`hidden\` លាក់ ហើយបង្ហាញវិញបាន។ \`remove()\` យកចេញពីទំព័រតែម្ដង។

## បង្ហាញឡើងវិញពីទិន្នន័យ

ពេលទិន្នន័យប្ដូរញឹកញាប់ វិធីងាយជាងគេគឺ៖ **សម្អាត រួចគូរទាំងអស់ឡើងវិញ**។ នេះជាលំនាំ «ប្ដូរទិន្នន័យ → បង្ហាញ» ពីមេរៀនទី 3៖

### ឧទាហរណ៍៖ បញ្ជីទិញឥវ៉ាន់

${playPage(
  `
<form id="form">
  <label for="item">របស់ត្រូវទិញ</label>
  <input id="item" required>
  <button>បន្ថែម</button>
</form>
<ul id="list"></ul>
<p id="count" role="status"></p>
`,
  `
let items = ["ត្រី", "អង្ករ"];

const form = document.querySelector("#form");
const input = document.querySelector("#item");
const list = document.querySelector("#list");

function show() {
  list.replaceChildren();

  for (const item of items) {
    const row = document.createElement("li");
    row.textContent = item + " ";

    const button = document.createElement("button");
    button.textContent = "លុប";
    button.setAttribute("aria-label", \`លុប \${item}\`);
    button.addEventListener("click", () => {
      items = items.filter((other) => other !== item);
      show();
    });

    row.append(button);
    list.append(row);
  }

  document.querySelector("#count").textContent = \`នៅសល់ \${items.length} មុខ\`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();

  if (text !== "" && !items.includes(text)) {
    items.push(text);
    show();
  }
  form.reset();
});

show();
`,
)}

អានម្ដងមួយផ្នែក៖

1. \`items\` ជា **ប្រភពពិត**។ ទំព័រគ្រាន់តែបង្ហាញវា។
2. \`replaceChildren()\` ទទេ លុបកូនទាំងអស់របស់ \`list\`។ បើភ្លេច បញ្ជីចាស់នៅសល់ ហើយស្ទួន។
3. ប៊ូតុង «លុប» នីមួយៗចាំ \`item\` របស់វា។ \`filter\` រក្សាទុកតែរបស់ផ្សេងទៀត។
4. បន្ថែម ឬលុប បញ្ចប់ដោយ \`show()\` ដដែល។

\`aria-label\` ប្រាប់អ្នកប្រើកម្មវិធីអានអេក្រង់ថាប៊ូតុងណាលុបអ្វី។

## កំហុសដែលជួបញឹកញាប់

- **ភ្លេច \`append\`** — ធាតុមិនលេចឡើង ហើយគ្មានសារក្រហម។
- **\`createElement("<li>")\`** — កំហុស។ សរសេរ \`"li"\`។
- **\`createElement\` នៅក្រៅរង្វិលជុំ** — មានធាតុតែមួយ ដែលផ្លាស់ទីទៅចុង។ បង្កើតថ្មីរាល់ជុំ។
- **ភ្លេច \`replaceChildren()\`** — បញ្ជីស្ទួនរាល់ដង។
- **លុបពីទំព័រ តែមិនលុបពីបញ្ជី** — វាត្រឡប់មកវិញពេល \`show()\` បន្ទាប់។
`,
  task: `
បង្កើតវិចិត្រសាលពិន្ទុ៖

1. បង្ហាញ \`players\` ជា \`<li>\`៖ \`ឈ្មោះ៖ ពិន្ទុ\`។
2. ប៊ូតុង \`+10\` ក្បែរអ្នកលេងនីមួយៗ បន្ថែមពិន្ទុ។
3. អ្នកមានពិន្ទុខ្ពស់ជាងគេ មាន class \`leader\` (បើស្មើគ្នា មានទាំងអស់គ្នា)។

**ជំនួយ៖** រកពិន្ទុខ្ពស់ជាងគេសិន ដូចជំពូកទី 4។

${playPage(
  `
<h1>ពិន្ទុ</h1>
<ul id="list"></ul>
`,
  `
const players = [
  { name: "សុខា", score: 20 },
  { name: "ម៉ាលី", score: 30 },
  { name: "ដារ៉ា", score: 10 },
];

function show() {

}

show();
`,
  `
.leader {
  background-color: #fef3c7;
  color: #92400e;
}
`,
)}
`,
  answer: `
${playPage(
  `
<h1>ពិន្ទុ</h1>
<ul id="list"></ul>
`,
  `
const players = [
  { name: "សុខា", score: 20 },
  { name: "ម៉ាលី", score: 30 },
  { name: "ដារ៉ា", score: 10 },
];

const list = document.querySelector("#list");

function show() {
  let highest = players[0].score;
  for (const player of players) {
    if (player.score > highest) {
      highest = player.score;
    }
  }

  list.replaceChildren();

  for (const player of players) {
    const row = document.createElement("li");
    row.textContent = \`\${player.name}៖ \${player.score} \`;

    if (player.score === highest) {
      row.classList.add("leader");
    }

    const button = document.createElement("button");
    button.textContent = "+10";
    button.setAttribute("aria-label", \`បន្ថែម 10 ឲ្យ \${player.name}\`);
    button.addEventListener("click", () => {
      player.score += 10;
      show();
    });

    row.append(button);
    list.append(row);
  }
}

show();
`,
  `
.leader {
  background-color: #fef3c7;
  color: #92400e;
}
`,
)}

\`player.score += 10\` ប្ដូរវត្ថុក្នុងបញ្ជីពិត ដូច្នេះ \`show()\` បន្ទាប់ឃើញពិន្ទុថ្មី។

**សម្រាប់គេហទំព័ររបស់អ្នក៖** យកបញ្ជីនៃវត្ថុពីជំពូកទី 4 មកបង្ហាញជាកាតលើទំព័រ។
`,
  keyPoints: [
    'បង្កើត → បំពេញ → `append`។',
    '`remove()` យកធាតុចេញពីទំព័រ។',
    'ទិន្នន័យក្នុងអថេរជាប្រភពពិត។',
    '`replaceChildren()` សម្អាតមុនគូរឡើងវិញ។',
    'បង្កើតធាតុថ្មីក្នុងរង្វិលជុំ រាល់ជុំ។',
  ],
  questions: [
    mc(
      'កូដណាបង្កើតកថាខណ្ឌថ្មី?',
      [
        ['`document.createElement("p")`', true],
        ['`document.createElement("<p>")`', false],
        ['`document.querySelector("p")`', false],
        ['`document.append("p")`', false],
      ],
      'សរសេរឈ្មោះ tag គ្មាន `< >`។',
    ),
    mc(
      'បង្កើតធាតុ ហើយដាក់អក្សររួច តែមិនឃើញលើទំព័រ។ ភ្លេចអ្វី?',
      [
        ['`append`', true],
        ['`remove`', false],
        ['`filter`', false],
        ['`preventDefault`', false],
      ],
      'ធាតុត្រូវដាក់ក្នុងធាតុដែលមានលើទំព័រ។',
    ),
    mc(
      '`list.replaceChildren()` ទទេ ធ្វើអ្វី?',
      [
        ['លុបកូនទាំងអស់របស់ `list`', true],
        ['លុប `list` ផ្ទាល់', false],
        ['បន្ថែមកូនមួយ', false],
        ['រាប់កូន', false],
      ],
      'យើងប្រើវាមុនគូរឡើងវិញ។',
    ),
    mc(
      'បញ្ជីលើទំព័រស្ទួនរាល់ពេលបន្ថែម។ ហេតុអ្វី?',
      [
        ['មិនបានសម្អាតមុនគូរឡើងវិញ', true],
        ['ប្រើ `const`', false],
        ['ភ្លេច `aria-label`', false],
        ['CSS ខុស', false],
      ],
      'ហៅ `replaceChildren()` នៅដើមអនុគមន៍បង្ហាញ។',
    ),
    mc(
      'លុបធាតុពីទំព័រ តែវាត្រឡប់មកវិញ។ ហេតុអ្វី?',
      [
        ['មិនបានលុបពីទិន្នន័យ', true],
        ['ប៊ូតុងតូចពេក', false],
        ['`remove()` មិនដំណើរការ', false],
        ['ភ្លេច `defer`', false],
      ],
      'ទំព័រគូរឡើងវិញពីបញ្ជីក្នុងអថេរ។',
    ),
    mc(
      'បញ្ជីមាន 6 វត្ថុ។ ត្រូវហៅ `createElement("li")` ប៉ុន្មានដង?',
      [
        ['6', true],
        ['1', false],
        ['5', false],
        ['0', false],
      ],
      'ធាតុថ្មីមួយសម្រាប់វត្ថុនីមួយៗ។',
    ),
    trueFalse(
      '`append` អាចទទួលធាតុច្រើនក្នុងពេលតែមួយ។',
      true,
      'ឧទាហរណ៍៖ `card.append(title, price)`។',
    ),
    trueFalse(
      '`remove()` និង `hidden = true` ធ្វើការដូចគ្នាបេះបិទ។',
      false,
      '`hidden` លាក់។ `remove()` យកចេញពីទំព័រ។',
    ),
    trueFalse(
      'អាចប្រើ `addEventListener` លើធាតុដែលទើបបង្កើត។',
      true,
      'វាដូចធាតុធម្មតា។',
    ),
    fillBlank(
      'បំពេញពាក្យដើម្បីដាក់ `item` នៅចុង `list`៖ `list.______(item)`',
      ['append', 'appendChild'],
      '`append` ដាក់ធាតុនៅចុង។',
    ),
  ],
});
