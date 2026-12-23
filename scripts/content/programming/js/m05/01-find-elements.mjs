import {
  code,
  fillBlank,
  lesson,
  mc,
  playPage,
  table,
  trueFalse,
} from '../helpers.mjs';

export const JS_FIND_ELEMENTS = lesson({
  title: 'រកធាតុក្នុងទំព័រ',
  slug: 'js-find-elements',
  minutes: 45,
  objectives: [
    'ពន្យល់ថា DOM ជាអ្វី។',
    'រកធាតុមួយដោយ `querySelector` និងច្រើនដោយ `querySelectorAll`។',
    'ដោះស្រាយបញ្ហាពេលរកមិនឃើញ (`null`)។',
  ],
  body: `
## ពី console ទៅទំព័រ

រហូតមកដល់ពេលនេះ លទ្ធផលរបស់យើងនៅក្នុង console ដែលអ្នកអានមិនឃើញ។ ជំពូកនេះ JavaScript នឹងប៉ះ **ទំព័រពិត**។

ពេល browser អាន HTML វាបង្កើត **វត្ថុ** មួយសម្រាប់ធាតុនីមួយៗ រៀបជាមែកធាង៖

${code(
  `
document
└── body
    ├── h1  "ហាងកាហ្វេ"
    └── ul
        ├── li  "កាហ្វេខ្មៅ"
        └── li  "តែបៃតង"
`,
  'text',
)}

មែកធាងនេះហៅថា **DOM** (Document Object Model)។ \`document\` ជាវត្ថុធំជាងគេ៖ ទំព័រទាំងមូល។ បើយើងប្ដូរ DOM ទំព័រប្ដូរភ្លាម។

## querySelector៖ រកមួយ

អ្នកចេះ selector ពី CSS រួចហើយ! JavaScript ប្រើវាដូចគ្នា៖

### ឧទាហរណ៍៖ រកតាមបីរបៀប

${playPage(
  `
<h1>ហាងកាហ្វេ</h1>
<p class="price">3000 រៀល</p>
<p id="address">ផ្លូវ 60 ភ្នំពេញ</p>
`,
  `
const title = document.querySelector("h1");
const price = document.querySelector(".price");
const address = document.querySelector("#address");

console.log(title);
console.log(title.textContent);
console.log(price.textContent);
console.log(address.textContent);
`,
)}

${table(
  ['ចង់រក', 'Selector', 'ដូច CSS'],
  [
    ['ធាតុ `<h1>`', '`"h1"`', '`h1 { }`'],
    ['មាន `class="price"`', '`".price"`', '`.price { }`'],
    ['មាន `id="address"`', '`"#address"`', '`#address { }`'],
    ['`<a>` ក្នុង `<nav>`', '`"nav a"`', '`nav a { }`'],
  ],
)}

\`.textContent\` ជាអក្សរខាងក្នុងធាតុ។

បើមានធាតុច្រើនត្រូវ \`querySelector\` ឲ្យតែ **ទីមួយ**។

## querySelectorAll៖ រកទាំងអស់

### ឧទាហរណ៍៖ គ្រប់ភេសជ្ជៈ

${playPage(
  `
<ul>
  <li>កាហ្វេខ្មៅ</li>
  <li>តែបៃតង</li>
  <li>ទឹកក្រូច</li>
</ul>
`,
  `
const drinks = document.querySelectorAll("li");

console.log(drinks.length);
console.log(drinks[0].textContent);

for (const drink of drinks) {
  console.log(\`- \${drink.textContent}\`);
}
`,
)}

លទ្ធផលដូចបញ្ជី៖ មាន \`length\` លេខរៀងចាប់ពី 0 ហើយប្រើ \`for...of\` បាន។ បើគ្មានធាតុត្រូវ វាឲ្យបញ្ជីទទេ។

## ពេលរកមិនឃើញ៖ null

### ឧទាហរណ៍៖ ភ្លេចសញ្ញា

${playPage(
  `
<p id="message">សួស្ដី</p>
`,
  `
const message = document.querySelector("message");

console.log(message);
console.log(message.textContent);
`,
)}

យើងភ្លេច \`#\` ដូច្នេះ browser រកធាតុឈ្មោះ \`<message>\` ដែលគ្មាន។ \`querySelector\` ឲ្យ \`null\` មានន័យថា «គ្មានអ្វី»។ បន្ទាត់បន្ទាប់ទើបមានសារក្រហម៖ \`Cannot read properties of null\`។

បើឃើញពាក្យ **null** ក្នុងសារកំហុស ពិនិត្យបីចំណុច៖

1. ភ្លេច \`.\` ឬ \`#\` ទេ?
2. ឈ្មោះដូចក្នុង HTML ទេ (អក្សរធំ អក្សរតូច)?
3. \`<script>\` មាន \`defer\` ទេ? បើគ្មាន កូដដំណើរការមុនធាតុកើត។

## រកក្នុងធាតុមួយ

### ឧទាហរណ៍៖ តម្លៃក្នុងកាត

${playPage(
  `
<article id="tea">
  <h2>តែ</h2>
  <p class="price">2000</p>
</article>
<article id="coffee">
  <h2>កាហ្វេ</h2>
  <p class="price">3000</p>
</article>
`,
  `
const coffee = document.querySelector("#coffee");
const price = coffee.querySelector(".price");

console.log(price.textContent);
`,
)}

\`coffee.querySelector\` រកតែ **ក្នុង** កាតកាហ្វេ មិនមែនទំព័រទាំងមូលទេ។

## កំហុសដែលជួបញឹកញាប់

- **\`querySelector("price")\`** — ភ្លេច \`.\`។ ត្រូវ \`".price"\`។
- **\`querySelectorAll("li").textContent\`** — បញ្ជីគ្មាន \`textContent\` ទេ។ ដើរកាត់ម្ដងមួយ។
- **\`queryselector\`** — S ត្រូវជាអក្សរធំ។
- **\`document.querySelector(h1)\`** — ភ្លេច \`" "\`។
- **ប្រើអក្សរពីទំព័រជាលេខ** — \`textContent\` ជាអក្សរជានិច្ច។ ប្រើ \`Number()\`។
`,
  task: `
ទំព័រនេះមានបញ្ជីទិញឥវ៉ាន់។ ប្រើ JavaScript ដើម្បី៖

1. បង្ហាញចំណងជើងក្នុង console។
2. បង្ហាញចំនួនមុខទំនិញ។
3. បូកតម្លៃទាំងអស់ (ធាតុ \`.price\`) រួចបង្ហាញសរុប។

${playPage(
  `
<h1>ទិញនៅផ្សារ</h1>
<ul>
  <li>ត្រី <span class="price">12000</span> រៀល</li>
  <li>ស្ពៃ <span class="price">2500</span> រៀល</li>
  <li>អង្ករ <span class="price">18000</span> រៀល</li>
</ul>
`,
  `
// សរសេរកូដរបស់អ្នក
`,
)}

សរុបត្រូវជា 32500។
`,
  answer: `
${playPage(
  `
<h1>ទិញនៅផ្សារ</h1>
<ul>
  <li>ត្រី <span class="price">12000</span> រៀល</li>
  <li>ស្ពៃ <span class="price">2500</span> រៀល</li>
  <li>អង្ករ <span class="price">18000</span> រៀល</li>
</ul>
`,
  `
console.log(document.querySelector("h1").textContent);

const items = document.querySelectorAll("li");
console.log("ចំនួន", items.length);

let total = 0;
for (const price of document.querySelectorAll(".price")) {
  total += Number(price.textContent);
}
console.log("សរុប", total);
`,
)}

បើភ្លេច \`Number()\` អ្នកបាន \`"012000250018000"\` ព្រោះ \`+=\` តភ្ជាប់អក្សរ។
`,
  keyPoints: [
    'DOM ជាមែកធាងវត្ថុដែល browser បង្កើតពី HTML។',
    '`querySelector` ឲ្យធាតុទីមួយដែលត្រូវ។',
    '`querySelectorAll` ឲ្យបញ្ជីនៃធាតុទាំងអស់។',
    'ប្រើ selector ដូច CSS៖ `h1`, `.class`, `#id`។',
    'រកមិនឃើញឲ្យ `null`។ ពិនិត្យ selector និង `defer`។',
  ],
  questions: [
    mc(
      'កូដណារកធាតុ `<p id="total">`?',
      [
        ['`document.querySelector("#total")`', true],
        ['`document.querySelector(".total")`', false],
        ['`document.querySelector("total")`', false],
        ['`document.total("#")`', false],
      ],
      '`#` សម្រាប់ `id` ដូចក្នុង CSS។',
    ),
    mc(
      'DOM ជាអ្វី?',
      [
        ['វត្ថុដែល browser បង្កើតពី HTML', true],
        ['ភាសាសរសេរកូដថ្មី', false],
        ['ឯកសារ CSS', false],
        ['ឈ្មោះ browser មួយ', false],
      ],
      'ប្ដូរ DOM ហើយទំព័រប្ដូរតាម។',
    ),
    mc(
      'ទំព័រមាន `<li>` បួន។ `document.querySelector("li")` ឲ្យអ្វី?',
      [
        ['`<li>` ទីមួយ', true],
        ['`<li>` ទាំងបួន', false],
        ['`<li>` ចុងក្រោយ', false],
        ['លេខ 4', false],
      ],
      'ប្រើ `querySelectorAll` ដើម្បីបានទាំងអស់។',
    ),
    mc(
      '`querySelector` រកមិនឃើញធាតុ ឲ្យអ្វី?',
      [
        ['`null`', true],
        ['`0`', false],
        ['`""`', false],
        ['ធាតុថ្មីទទេ', false],
      ],
      'សារកំហុសមកពេលអ្នកប្រើ `null` នោះបន្ត។',
    ),
    mc(
      'កូដណាអានអក្សរក្នុងធាតុ `title`?',
      [
        ['`title.textContent`', true],
        ['`title.console`', false],
        ['`textContent(title)`', false],
        ['`title.length`', false],
      ],
      '`textContent` ជាលក្ខណៈរបស់ធាតុ។',
    ),
    mc(
      '`Cannot read properties of null` ក្នុងទំព័រ ច្រើនតែមកពីអ្វី?',
      [
        ['Selector ខុស ឬកូដដំណើរការមុនធាតុកើត', true],
        ['ពណ៌ខុស', false],
        ['អ៊ីនធឺណិតយឺត', false],
        ['ភ្លេចកំណត់ចំណាំ', false],
      ],
      'ពិនិត្យ `.` `#` អក្ខរាវិរុទ្ធ និង `defer`។',
    ),
    trueFalse(
      '`querySelector` ប្រើ selector ដូចក្នុង CSS។',
      true,
      'អ្វីដែលអ្នករៀនក្នុង CSS ប្រើបានដដែល។',
    ),
    trueFalse(
      '`textContent` ឲ្យលេខ បើធាតុមានតែលេខ។',
      false,
      'វាឲ្យអក្សរជានិច្ច។ ប្រើ `Number()`។',
    ),
    trueFalse(
      'អាចប្រើ `for...of` លើលទ្ធផលរបស់ `querySelectorAll`។',
      true,
      'វាដូចបញ្ជីនៃធាតុ។',
    ),
    fillBlank(
      'បំពេញសញ្ញាដើម្បីរក `class="menu"`៖ `document.querySelector("__menu")`',
      ['.'],
      '`.` សម្រាប់ `class`។',
    ),
  ],
});
