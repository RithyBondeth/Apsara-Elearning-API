import {
  fillBlank,
  lesson,
  mc,
  playJs,
  playPage,
  table,
  trueFalse,
} from '../helpers.mjs';

export const JS_TIMERS = lesson({
  title: 'ពេលវេលា៖ ធ្វើពេលក្រោយ និងធ្វើដដែលៗ',
  slug: 'js-timers',
  minutes: 50,
  objectives: [
    'ដំណើរការកូដពេលក្រោយដោយ `setTimeout`។',
    'ធ្វើដដែលៗតាមពេលដោយ `setInterval` ហើយបញ្ឈប់វា។',
    'បង្កើតនាឡិការាប់ថយក្រោយ។',
  ],
  body: `
## នាឡិការោទ៍

អ្នកដាក់បាយលើចង្ក្រាន រួចកំណត់នាឡិការោទ៍ 20 នាទី។ អ្នក **មិនឈរចាំ** ទេ។ អ្នកទៅធ្វើការផ្សេង ហើយពេលវារោទ៍ ទើបមកបិទភ្លើង។

\`setTimeout\` ជានាឡិការោទ៍របស់ JavaScript។

### ឧទាហរណ៍៖ រង់ចាំពីរវិនាទី

${playJs(`
console.log("1. ដាក់បាយលើចង្ក្រាន");

setTimeout(() => {
  console.log("3. បាយឆ្អិនហើយ!");
}, 2000);

console.log("2. ទៅលាងបន្លែ");
`)}

មើលលំដាប់! «2» បង្ហាញ **មុន** «3» ទោះវានៅខាងក្រោម។ \`setTimeout\` កំណត់នាឡិកា រួចកូដបន្តភ្លាម។

${table(
  ['ផ្នែក', 'ន័យ'],
  [
    ['`() => { }`', 'ធ្វើអ្វី ពេលនាឡិការោទ៍?'],
    ['`2000`', 'រង់ចាំប៉ុន្មាន? គិតជា **មិល្លីវិនាទី**'],
  ],
)}

1 វិនាទី = 1000 មិល្លីវិនាទី។ ដូច្នេះ \`500\` គឺកន្លះវិនាទី។

## សារដែលបាត់ដោយខ្លួនឯង

### ឧទាហរណ៍៖ «បានរក្សាទុក!»

${playPage(
  `
<button id="save">រក្សាទុក</button>
<p id="message" role="status"></p>
`,
  `
const message = document.querySelector("#message");

document.querySelector("#save").addEventListener("click", () => {
  message.textContent = "បានរក្សាទុក!";

  setTimeout(() => {
    message.textContent = "";
  }, 2000);
});
`,
)}

## ធ្វើដដែលៗ៖ setInterval

\`setTimeout\` រោទ៍ **ម្ដង**។ \`setInterval\` រោទ៍ **រាល់** ចន្លោះពេល រហូតដល់អ្នកបញ្ឈប់វា៖

### ឧទាហរណ៍៖ នាឡិកា

${playPage(
  `
<p id="clock"></p>
`,
  `
const clock = document.querySelector("#clock");

function showTime() {
  clock.textContent = new Date().toLocaleTimeString("km-KH");
}

showTime();
setInterval(showTime, 1000);
`,
  `
#clock {
  font-size: 40px;
}
`,
)}

- ហៅ \`showTime()\` ម្ដងសិន។ បើមិនធ្វើដូច្នេះ ទំព័រទទេមួយវិនាទីដំបូង។
- ក្នុង \`setInterval(showTime, 1000)\` គ្មាន \`( )\` ក្រោយឈ្មោះ ដូច \`addEventListener\`។

## បញ្ឈប់៖ clearInterval

\`setInterval\` ប្រគល់ **លេខសម្គាល់** មួយ។ រក្សាទុកវា ដើម្បីបញ្ឈប់ពេលក្រោយ៖

### ឧទាហរណ៍៖ រាប់ថយក្រោយ

${playPage(
  `
<p id="count">5</p>
<button id="start">ចាប់ផ្ដើម</button>
`,
  `
const count = document.querySelector("#count");
const start = document.querySelector("#start");

start.addEventListener("click", () => {
  let left = 5;
  count.textContent = left;
  start.disabled = true;

  const timer = setInterval(() => {
    left--;
    count.textContent = left;

    if (left === 0) {
      clearInterval(timer);
      count.textContent = "រីករាយឆ្នាំថ្មី!";
      start.disabled = false;
    }
  }, 1000);
});
`,
  `
#count {
  font-size: 40px;
}
`,
)}

ហេតុអ្វីបិទប៊ូតុង? បើចុចពីរដង មាន **នាឡិកាពីរ** ហើយលេខថយលឿនទ្វេដង។ លុប \`start.disabled = true;\` រួចចុចញាប់ៗ ដើម្បីមើល។

${table(
  ['ចាប់ផ្ដើម', 'បញ្ឈប់', 'រោទ៍'],
  [
    ['`setTimeout(fn, ms)`', '`clearTimeout(id)`', 'ម្ដង'],
    ['`setInterval(fn, ms)`', '`clearInterval(id)`', 'ដដែលៗ'],
  ],
)}

## ពេលវេលាពិត

នាឡិកាទាំងនេះ **មិនទៀងទាត់ឥតខ្ចោះ** ទេ។ ពេលផ្ទាំងត្រូវបានលាក់ browser ពន្យឺតវាដើម្បីសន្សំថ្ម។ បើត្រូវការពេលត្រឹមត្រូវ វាស់ដោយ \`Date.now()\`៖

### ឧទាហរណ៍៖ វាស់ពេលពិត

${playJs(`
const begin = Date.now();

setTimeout(() => {
  const passed = Date.now() - begin;
  console.log(\`រង់ចាំ \${passed} មិល្លីវិនាទី\`);
}, 1000);
`)}

\`Date.now()\` ជាពេលបច្ចុប្បន្ន គិតជាមិល្លីវិនាទី។ ចម្លើយច្រើនតែលើស 1000 បន្តិច។

## កំហុសដែលជួបញឹកញាប់

- **\`setTimeout(show(), 1000)\`** — \`( )\` ហៅវាភ្លាម។ សរសេរ \`show\`។
- **\`setTimeout(show, 2)\` សម្រាប់ពីរវិនាទី** — វាគិតជាមិល្លីវិនាទី។ ត្រូវ \`2000\`។
- **ភ្លេច \`clearInterval\`** — លេខបន្តទៅ -1, -2, -3…
- **ចុចច្រើនដង មាននាឡិកាច្រើន** — បិទប៊ូតុង ឬ \`clearInterval\` មុនចាប់ផ្ដើមថ្មី។
- **រំពឹងថាកូដខាងក្រោមរង់ចាំ** — វាមិនរង់ចាំទេ។ ដាក់កូដដែលត្រូវធ្វើក្រោយ **ក្នុង** អនុគមន៍។
`,
  task: `
បង្កើតនាឡិកាចាប់ពេល (stopwatch)៖

1. ប៊ូតុង \`ចាប់ផ្ដើម\` រាប់ឡើងមួយរាល់វិនាទី។
2. ប៊ូតុង \`ឈប់\` បញ្ឈប់ ហើយចុច \`ចាប់ផ្ដើម\` ម្ដងទៀត រាប់បន្តពីលេខចាស់។
3. ប៊ូតុង \`សូន្យ\` ដាក់លេខត្រឡប់ទៅ 0 ហើយឈប់។
4. ចុច \`ចាប់ផ្ដើម\` ច្រើនដង មិនត្រូវធ្វើឲ្យលឿនទេ។

${playPage(
  `
<p id="time">0</p>
<button id="start">ចាប់ផ្ដើម</button>
<button id="stop">ឈប់</button>
<button id="zero">សូន្យ</button>
`,
  `
let seconds = 0;
let timer;
`,
)}
`,
  answer: `
${playPage(
  `
<p id="time">0</p>
<button id="start">ចាប់ផ្ដើម</button>
<button id="stop">ឈប់</button>
<button id="zero">សូន្យ</button>
`,
  `
let seconds = 0;
let timer;

function show() {
  document.querySelector("#time").textContent = seconds;
}

function stop() {
  clearInterval(timer);
}

document.querySelector("#start").addEventListener("click", () => {
  stop();
  timer = setInterval(() => {
    seconds++;
    show();
  }, 1000);
});

document.querySelector("#stop").addEventListener("click", stop);

document.querySelector("#zero").addEventListener("click", () => {
  stop();
  seconds = 0;
  show();
});
`,
)}

ហៅ \`stop()\` មុនចាប់ផ្ដើមជានិច្ច ដូច្នេះមាននាឡិកាតែមួយ។ \`clearInterval\` ជាមួយនាឡិកាដែលមិនមាន មិនបង្កបញ្ហាទេ។
`,
  keyPoints: [
    '`setTimeout` ដំណើរការម្ដង ក្រោយរង់ចាំ។',
    '`setInterval` ដំណើរការដដែលៗ រហូតដល់ `clearInterval`។',
    '1000 មិល្លីវិនាទី = 1 វិនាទី។',
    'កូដខាងក្រោមបន្តភ្លាម មិនរង់ចាំទេ។',
    'បញ្ឈប់នាឡិកាចាស់ មុនចាប់ផ្ដើមថ្មី។',
  ],
  questions: [
    mc(
      'កូដណាដំណើរការ `show` ក្រោយ 3 វិនាទី?',
      [
        ['`setTimeout(show, 3000)`', true],
        ['`setTimeout(show, 3)`', false],
        ['`setTimeout(show(), 3000)`', false],
        ['`setInterval(show, 3000)`', false],
      ],
      'គិតជាមិល្លីវិនាទី ហើយគ្មាន `( )` ក្រោយឈ្មោះ។ `setInterval` ធ្វើដដែលៗ។',
    ),
    mc(
      'បន្ទាត់ 1 បង្ហាញ A។ បន្ទាត់ 2 `setTimeout` បង្ហាញ B ក្រោយ 1 វិនាទី។ បន្ទាត់ 3 បង្ហាញ C។ លំដាប់?',
      [
        ['A, C, B', true],
        ['A, B, C', false],
        ['B, A, C', false],
        ['C, B, A', false],
      ],
      'កូដមិនរង់ចាំ `setTimeout` ទេ។',
    ),
    mc(
      'អ្វីបញ្ឈប់ `setInterval`?',
      [
        ['`clearInterval` ជាមួយលេខសម្គាល់', true],
        ['`stopInterval()`', false],
        ['`break`', false],
        ['`return`', false],
      ],
      'រក្សាទុកអ្វីដែល `setInterval` ប្រគល់មក។',
    ),
    mc(
      'កន្លះវិនាទីស្មើប៉ុន្មានមិល្លីវិនាទី?',
      [
        ['500', true],
        ['50', false],
        ['5', false],
        ['5000', false],
      ],
      '1 វិនាទី = 1000 មិល្លីវិនាទី។',
    ),
    mc(
      'ចុច «ចាប់ផ្ដើម» បីដង ហើយលេខរាប់លឿនបីដង។ ហេតុអ្វី?',
      [
        ['មាននាឡិកាបីដំណើរការព្រមគ្នា', true],
        ['កុំព្យូទ័រលឿនពេក', false],
        ['ភ្លេច CSS', false],
        ['`setInterval` ខូច', false],
      ],
      'បញ្ឈប់នាឡិកាចាស់មុន ឬបិទប៊ូតុង។',
    ),
    mc(
      'ហេតុអ្វីហៅ `showTime()` ម្ដងមុន `setInterval(showTime, 1000)`?',
      [
        ['កុំឲ្យទំព័រទទេក្នុងវិនាទីដំបូង', true],
        ['ដើម្បីបញ្ឈប់នាឡិកា', false],
        ['ព្រោះ `setInterval` ត្រូវការវា', false],
        ['ដើម្បីរាប់ពីរដង', false],
      ],
      '`setInterval` រង់ចាំមួយចន្លោះពេលមុនលើកដំបូង។',
    ),
    trueFalse(
      '`setTimeout` ធ្វើឲ្យទំព័រទាំងមូលឈប់រង់ចាំ។',
      false,
      'កូដផ្សេងបន្តដំណើរការ។',
    ),
    trueFalse(
      '`setInterval` ឈប់ដោយខ្លួនឯងក្រោយ 10 ដង។',
      false,
      'វាបន្តរហូតដល់ `clearInterval` ឬបិទទំព័រ។',
    ),
    trueFalse(
      '`Date.now()` ឲ្យពេលបច្ចុប្បន្នគិតជាមិល្លីវិនាទី។',
      true,
      'ដកពេលចាប់ផ្ដើម ដើម្បីដឹងថាកន្លងប៉ុន្មាន។',
    ),
    fillBlank(
      'បំពេញលេខសម្រាប់ពីរវិនាទី៖ `setTimeout(hide, ____)`',
      ['2000'],
      '2 × 1000 មិល្លីវិនាទី។',
    ),
  ],
});
