import {
  fillBlank,
  lesson,
  mc,
  playPage,
  table,
  trueFalse,
} from '../helpers.mjs';

export const JS_CLICKS = lesson({
  title: 'ឆ្លើយតបពេលគេចុច',
  slug: 'js-clicks',
  minutes: 50,
  objectives: [
    'ដំណើរការកូដពេលចុចប៊ូតុង ដោយ `addEventListener`។',
    'ចងចាំស្ថានភាពក្នុងអថេរ រវាងការចុច។',
    'បង្កើតម៉ឺនុយបិទបើកដែលប្រើក្ដារចុចបាន។',
  ],
  body: `
## រង់ចាំកណ្ដឹង

អ្នកលក់មិនឈរសួរ «មានភ្ញៀវទេ?» រាល់វិនាទីទេ។ គាត់ព្យួរកណ្ដឹង ហើយ **ពេលកណ្ដឹងរោទ៍** គាត់ចេញមក។

ក្នុងទំព័រ កណ្ដឹងហៅថា **event** (ព្រឹត្តិការណ៍)៖ ការចុច ការវាយអក្សរ ការផ្ញើទម្រង់។ \`addEventListener\` មានន័យថា «ពេលរឿងនេះកើតឡើង ធ្វើបែបនេះ»។

### ឧទាហរណ៍៖ ប៊ូតុងដំបូង

${playPage(
  `
<button id="hello">ចុចខ្ញុំ</button>
<p id="message"></p>
`,
  `
const button = document.querySelector("#hello");
const message = document.querySelector("#message");

button.addEventListener("click", () => {
  message.textContent = "អរគុណដែលបានចុច!";
});

console.log("កំពុងរង់ចាំ...");
`,
)}

${table(
  ['ផ្នែក', 'ន័យ'],
  [
    ['`button`', 'ស្ដាប់ធាតុណា?'],
    ['`"click"`', 'រង់ចាំរឿងអ្វី?'],
    ['`() => { }`', 'ធ្វើអ្វី ពេលវាកើតឡើង?'],
  ],
)}

សង្កេត៖ «កំពុងរង់ចាំ...» បង្ហាញ **មុន** អ្នកចុច។ កូដក្នុង \`{ }\` ត្រូវបានរក្សាទុក ហើយដំណើរការតែពេលចុច។

> ជំពូកមុនៗប្រើ \`button.onclick = function () { }\`។ វាដំណើរការ តែទទួលកូដបានតែមួយ។ ចាប់ពីពេលនេះ យើងប្រើ \`addEventListener\`។

## ចងចាំរវាងការចុច

### ឧទាហរណ៍៖ ម៉ាស៊ីនរាប់

${playPage(
  `
<p>អ្នកទស្សនា៖ <strong id="count">0</strong></p>
<button id="add">+1</button>
<button id="reset">ចាប់ផ្ដើមវិញ</button>
`,
  `
const countText = document.querySelector("#count");
let count = 0;

function show() {
  countText.textContent = count;
}

document.querySelector("#add").addEventListener("click", () => {
  count++;
  show();
});

document.querySelector("#reset").addEventListener("click", () => {
  count = 0;
  show();
});
`,
)}

\`let count\` នៅ **ក្រៅ** អនុគមន៍ ដូច្នេះវានៅចាំរវាងការចុច។ បើដាក់វាខាងក្នុង វាចាប់ពី 0 វិញរាល់ដង។

លំនាំដ៏មានប្រយោជន៍៖ **ប្ដូរទិន្នន័យ → បង្ហាញទិន្នន័យ**។ អនុគមន៍ \`show\` តែមួយបង្ហាញលទ្ធផល ដូច្នេះទំព័រ និងអថេរមិនដែលខុសគ្នា។

## ម៉ឺនុយបិទបើក

### ឧទាហរណ៍៖ សំណួរ និងចម្លើយ

${playPage(
  `
<button id="toggle" aria-expanded="false">ម៉ោងបើកហាង?</button>
<p id="answer" hidden>រាល់ថ្ងៃ ពីម៉ោង 7 ដល់ 21។</p>
`,
  `
const toggle = document.querySelector("#toggle");
const answer = document.querySelector("#answer");

toggle.addEventListener("click", () => {
  answer.hidden = !answer.hidden;
  toggle.setAttribute("aria-expanded", !answer.hidden);
});
`,
  `
#toggle {
  padding: 12px;
  background-color: teal;
  color: white;
  border: none;
}
`,
)}

- \`!answer.hidden\` ត្រឡប់ \`true\` និង \`false\`។
- \`aria-expanded\` ប្រាប់កម្មវិធីអានអេក្រង់ថាម៉ឺនុយបើក ឬបិទ។

ប្រើ \`<button>\` ពិតជានិច្ច មិនមែន \`<div>\` ទេ។ \`<button>\` ដំណើរការជាមួយ \`Tab\`, \`Enter\` និង Space ដោយស្វ័យប្រវត្តិ។

## ប៊ូតុងច្រើន

### ឧទាហរណ៍៖ ជ្រើសភេសជ្ជៈ

${playPage(
  `
<button class="drink">កាហ្វេ</button>
<button class="drink">តែ</button>
<button class="drink">ទឹកក្រូច</button>
<p id="choice">សូមជ្រើសរើស</p>
`,
  `
const choice = document.querySelector("#choice");
const buttons = document.querySelectorAll(".drink");

for (const button of buttons) {
  button.addEventListener("click", () => {
    for (const other of buttons) {
      other.classList.remove("chosen");
    }
    button.classList.add("chosen");
    choice.textContent = \`អ្នកជ្រើស \${button.textContent}\`;
  });
}
`,
  `
.chosen {
  background-color: teal;
  color: white;
}
`,
)}

រង្វិលជុំព្យួរ «កណ្ដឹង» លើប៊ូតុងនីមួយៗ។ ពេលចុច ដក \`chosen\` ពីទាំងអស់សិន រួចដាក់លើប៊ូតុងដែលចុច។

## Event ផ្សេងទៀត

${table(
  ['Event', 'កើតពេលណា?'],
  [
    ['`"click"`', 'ចុច ឬប៉ះ'],
    ['`"input"`', 'អក្សរក្នុងប្រអប់ប្ដូរ'],
    ['`"submit"`', 'ទម្រង់ត្រូវបានផ្ញើ'],
    ['`"keydown"`', 'ចុចគ្រាប់ក្ដារចុច'],
  ],
)}

## កំហុសដែលជួបញឹកញាប់

- **\`addEventListener("click", show())\`** — \`( )\` ហៅវា **ភ្លាម** មិនរង់ចាំទេ។ សរសេរ \`show\` គ្មាន \`( )\`។
- **\`"onclick"\` ក្នុង \`addEventListener\`** — ឈ្មោះគឺ \`"click"\`។
- **\`querySelectorAll(".drink").addEventListener\`** — \`TypeError\`។ ដើរកាត់ម្ដងមួយ។
- **\`let count = 0\` ក្នុងអនុគមន៍** — មិនដែលលើស 1។
- **\`addEventListener\` ក្នុងការចុចមួយទៀត** — ដំណើរការពីរដង បីដង… ដាក់វានៅខាងក្រៅ។
`,
  task: `
បង្កើតកន្លែងបញ្ជាទិញនំ៖

1. ប៊ូតុង \`+\` និង \`−\` ប្ដូរចំនួន។ ចំនួនមិនអាចក្រោម 0។
2. បង្ហាញតម្លៃសរុប (នំមួយ 2500 រៀល)។
3. បិទប៊ូតុង \`−\` ពេលចំនួនគឺ 0។

${playPage(
  `
<h2>នំអន្សម</h2>
<button id="less">−</button>
<span id="count">0</span>
<button id="more">+</button>
<p>សរុប <span id="total">0</span> រៀល</p>
`,
  `
const price = 2500;
let count = 0;
`,
)}
`,
  answer: `
${playPage(
  `
<h2>នំអន្សម</h2>
<button id="less">−</button>
<span id="count">0</span>
<button id="more">+</button>
<p>សរុប <span id="total">0</span> រៀល</p>
`,
  `
const price = 2500;
let count = 0;

const less = document.querySelector("#less");
const more = document.querySelector("#more");

function show() {
  document.querySelector("#count").textContent = count;
  document.querySelector("#total").textContent = count * price;
  less.disabled = count === 0;
}

more.addEventListener("click", () => {
  count++;
  show();
});

less.addEventListener("click", () => {
  count--;
  show();
});

show();
`,
)}

\`show()\` ហៅម្ដងនៅចុង ដើម្បីបិទប៊ូតុង \`−\` តាំងពីដំបូង។ ប៊ូតុងដែលបិទមិនបង្កើត event ទេ ដូច្នេះចំនួនមិនដែលក្រោម 0។

**សម្រាប់គេហទំព័ររបស់អ្នក៖** បន្ថែមផ្នែក «សំណួរ និងចម្លើយ» ដែលបិទបើកបាន។
`,
  keyPoints: [
    '`addEventListener("click", () => { })` រង់ចាំការចុច។',
    'ផ្ញើអនុគមន៍ គ្មាន `( )` កុំហៅវា។',
    'ទុកអថេរស្ថានភាពនៅក្រៅអនុគមន៍។',
    'ប្ដូរទិន្នន័យ រួចបង្ហាញវាដោយអនុគមន៍តែមួយ។',
    'ប្រើ `<button>` ពិត ដើម្បីឲ្យក្ដារចុចដំណើរការ។',
  ],
  questions: [
    mc(
      'កូដណាដំណើរការ `save` ពេលចុច `button`?',
      [
        ['`button.addEventListener("click", save)`', true],
        ['`button.addEventListener("click", save())`', false],
        ['`button.addEventListener("onclick", save)`', false],
        ['`button.click = "save"`', false],
      ],
      '`save()` ហៅវាភ្លាម មិនរង់ចាំការចុចទេ។',
    ),
    mc(
      'កូដក្នុងអនុគមន៍របស់ `addEventListener` ដំណើរការពេលណា?',
      [
        ['រាល់ពេល event កើតឡើង', true],
        ['ម្ដងពេលបើកទំព័រ', false],
        ['រាល់វិនាទី', false],
        ['មិនដែល', false],
      ],
      'វារង់ចាំដូចកណ្ដឹង។',
    ),
    mc(
      'ម៉ាស៊ីនរាប់មិនដែលលើស 1។ ហេតុអ្វី?',
      [
        ['`let count = 0` នៅក្នុងអនុគមន៍ចុច', true],
        ['ប៊ូតុងតូចពេក', false],
        ['ភ្លេច CSS', false],
        ['`count++` បន្ថែម 0', false],
      ],
      'អថេរកើតថ្មីពី 0 រាល់ដងដែលចុច។',
    ),
    mc(
      '`answer.hidden = !answer.hidden;` ធ្វើអ្វី?',
      [
        ['បង្ហាញបើលាក់ លាក់បើបង្ហាញ', true],
        ['លាក់ជានិច្ច', false],
        ['លុបធាតុ', false],
        ['បង្ហាញជានិច្ច', false],
      ],
      '`!` ត្រឡប់ `true` និង `false`។',
    ),
    mc(
      'ហេតុអ្វីប្រើ `<button>` ជាជាង `<div>` សម្រាប់អ្វីដែលគេចុច?',
      [
        ['ប្រើបានដោយក្ដារចុចដោយស្វ័យប្រវត្តិ', true],
        ['`<div>` មិនអាចមានអក្សរ', false],
        ['`<button>` លឿនជាង', false],
        ['`<div>` ហាម JavaScript', false],
      ],
      '`Tab` និង `Enter` ដំណើរការលើប៊ូតុងពិត។',
    ),
    mc(
      'មានប៊ូតុង 5។ ត្រូវធ្វើដូចម្ដេចឲ្យទាំងអស់ឆ្លើយតប?',
      [
        ['ដើរកាត់ `querySelectorAll` ហើយបន្ថែម listener លើនីមួយៗ', true],
        ['ហៅ `addEventListener` លើបញ្ជីតែម្ដង', false],
        ['ប្រើ `querySelector` តែម្ដង', false],
        ['ដាក់ `id` ដូចគ្នាទាំង 5', false],
      ],
      'បញ្ជីគ្មាន `addEventListener` ទេ។',
    ),
    trueFalse(
      'កូដក្រោម `addEventListener` រង់ចាំរហូតមានគេចុច ទើបដំណើរការ។',
      false,
      'វាដំណើរការភ្លាម។ តែកូដខាងក្នុងទេដែលរង់ចាំ។',
    ),
    trueFalse(
      'ឈ្មោះ event សម្រាប់ការចុចគឺ `"click"`។',
      true,
      'គ្មាន `on` នៅខាងមុខ។',
    ),
    trueFalse(
      'ប៊ូតុងដែល `disabled` នៅតែបង្កើត event ចុច។',
      false,
      'ការចុចលើវាគ្មានប្រសិទ្ធភាព។',
    ),
    fillBlank(
      'បំពេញឈ្មោះ event៖ `button.addEventListener("_____", show)` ពេលចុច',
      ['click'],
      '`"click"` កើតពេលចុច ឬប៉ះ។',
    ),
  ],
});
