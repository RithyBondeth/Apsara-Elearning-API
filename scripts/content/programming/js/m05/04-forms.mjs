import {
  fillBlank,
  lesson,
  mc,
  playPage,
  table,
  trueFalse,
} from '../helpers.mjs';

export const JS_FORMS = lesson({
  title: 'អាន និងពិនិត្យទម្រង់',
  slug: 'js-forms',
  minutes: 55,
  objectives: [
    'អានតម្លៃដែលអ្នកប្រើវាយ ដោយ `value`។',
    'ឆ្លើយតបពេលផ្ញើទម្រង់ ដោយមិនឲ្យទំព័រផ្ទុកឡើងវិញ។',
    'ពិនិត្យចម្លើយ ហើយបង្ហាញសារដែលជួយអ្នកប្រើ។',
  ],
  body: `
## អានប្រអប់

### ឧទាហរណ៍៖ សួរឈ្មោះ

${playPage(
  `
<label for="name">ឈ្មោះ</label>
<input id="name">
<p id="hello">សួស្ដី!</p>
`,
  `
const nameInput = document.querySelector("#name");
const hello = document.querySelector("#hello");

nameInput.addEventListener("input", () => {
  hello.textContent = \`សួស្ដី \${nameInput.value}!\`;
});
`,
)}

វាយក្នុងប្រអប់។ Event \`"input"\` កើតរាល់ពេលអក្សរប្ដូរ។

- \`nameInput\` ជាធាតុ (ប្រអប់)។
- \`nameInput.value\` ជា **អ្វីដែលវាយ** ក្នុងប្រអប់។

\`<input>\` គ្មាន \`textContent\` ទេ។ ប្រើ \`value\`។

## តម្លៃជាអក្សរជានិច្ច

### ឧទាហរណ៍៖ បូកលេខពីរ

${playPage(
  `
<input id="a" type="number" value="2" aria-label="លេខទីមួយ">
<input id="b" type="number" value="3" aria-label="លេខទីពីរ">
<button id="add">បូក</button>
<p id="wrong"></p>
<p id="right"></p>
`,
  `
const a = document.querySelector("#a");
const b = document.querySelector("#b");

document.querySelector("#add").addEventListener("click", () => {
  document.querySelector("#wrong").textContent = \`ខុស៖ \${a.value + b.value}\`;
  document.querySelector("#right").textContent =
    \`ត្រូវ៖ \${Number(a.value) + Number(b.value)}\`;
});
`,
)}

ទោះ \`type="number"\` ក៏ \`value\` ជា **អក្សរ** ដដែល។ បំប្លែងដោយ \`Number()\` មុនគណនា។

ប្រយ័ត្ន៖ ប្រអប់ទទេឲ្យ \`""\` ហើយ \`Number("")\` គឺ \`0\` មិនមែន \`NaN\` ទេ!

## ផ្ញើទម្រង់

ប្រើ \`<form>\` ពិត ដើម្បីឲ្យអ្នកប្រើចុច \`Enter\` បាន។ តាមធម្មតា browser **ផ្ទុកទំព័រឡើងវិញ** ពេលផ្ញើ ហើយអ្វីៗបាត់អស់។ យើងបញ្ឈប់វា៖

### ឧទាហរណ៍៖ ផ្ញើដោយមិនផ្ទុកឡើងវិញ

${playPage(
  `
<form id="order">
  <label for="drink">ភេសជ្ជៈ</label>
  <input id="drink" required>
  <button>បញ្ជាទិញ</button>
</form>
<p id="result"></p>
`,
  `
const form = document.querySelector("#order");
const drink = document.querySelector("#drink");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  document.querySelector("#result").textContent = \`កំពុងធ្វើ \${drink.value}...\`;
  form.reset();
  drink.focus();
});
`,
)}

- ស្ដាប់ \`"submit"\` លើ **ទម្រង់** មិនមែន \`"click"\` លើប៊ូតុងទេ។ ដូច្នេះ \`Enter\` ក៏ដំណើរការ។
- \`event\` ជាវត្ថុដែល browser ផ្ញើមក ប្រាប់ពីអ្វីដែលកើតឡើង។
- \`event.preventDefault()\` បញ្ឈប់ការផ្ទុកឡើងវិញ។ សរសេរវានៅ **បន្ទាត់ទីមួយ**។
- \`form.reset()\` សម្អាតប្រអប់ ហើយ \`focus()\` ដាក់ទស្សន៍ទ្រនិចត្រឡប់។

\`required\` របស់ HTML នៅតែពិនិត្យឲ្យយើង៖ បើទទេ event \`"submit"\` មិនកើតទេ។

## ពិនិត្យដោយខ្លួនឯង

HTML ពិនិត្យបានច្រើន (\`required\`, \`min\`, \`type="email"\`)។ JavaScript ពិនិត្យអ្វីដែលវាមិនអាច៖

### ឧទាហរណ៍៖ លេខសម្ងាត់ពីរត្រូវដូចគ្នា

${playPage(
  `
<form id="signup">
  <label for="user">ឈ្មោះអ្នកប្រើ</label>
  <input id="user">
  <label for="first">លេខសម្ងាត់</label>
  <input id="first" type="password">
  <label for="second">ម្ដងទៀត</label>
  <input id="second" type="password">
  <button>ចុះឈ្មោះ</button>
  <p id="error" role="alert"></p>
</form>
`,
  `
const user = document.querySelector("#user");
const first = document.querySelector("#first");
const second = document.querySelector("#second");
const error = document.querySelector("#error");

function findProblem() {
  if (user.value.trim() === "") {
    return "សូមបំពេញឈ្មោះអ្នកប្រើ។";
  }
  if (first.value.length < 8) {
    return "លេខសម្ងាត់ត្រូវមានយ៉ាងតិច 8 តួ។";
  }
  if (first.value !== second.value) {
    return "លេខសម្ងាត់ទាំងពីរមិនដូចគ្នា។";
  }
  return "";
}

document.querySelector("#signup").addEventListener("submit", (event) => {
  event.preventDefault();

  const problem = findProblem();
  error.textContent = problem;

  if (problem === "") {
    console.log("ត្រឹមត្រូវ! អាចផ្ញើទៅ server បាន");
  }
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

#error {
  color: #dc2626;
}
`,
)}

កុំប្រើលេខសម្ងាត់ពិតរបស់អ្នកពេលសាក។

- \`.trim()\` ដកដកឃ្លានៅសងខាង។ ដូច្នេះ \`"   "\` រាប់ជាទទេ។
- អនុគមន៍ \`findProblem\` ប្រគល់បញ្ហា **ទីមួយ** ឬ \`""\` បើគ្មាន។
- \`role="alert"\` ឲ្យកម្មវិធីអានអេក្រង់អានសារភ្លាម។

សារល្អប្រាប់ **របៀបកែ**៖ «ត្រូវមានយ៉ាងតិច 8 តួ» ល្អជាង «ខុស!»។

> ការពិនិត្យក្នុង browser ជួយអ្នកប្រើ តែមិនការពារប្រព័ន្ធទេ។ គេអាចរំលង JavaScript បាន។ Server ត្រូវពិនិត្យម្ដងទៀតជានិច្ច។

## ប្រអប់ធីក និងបញ្ជីជ្រើស

${table(
  ['ធាតុ', 'អានដោយ', 'ឲ្យអ្វី?'],
  [
    ['`<input>` និង `<textarea>`', '`el.value`', 'អក្សរ'],
    ['`<select>`', '`el.value`', '`value` នៃជម្រើស'],
    ['`<input type="checkbox">`', '`el.checked`', '`true` ឬ `false`'],
  ],
)}

## កំហុសដែលជួបញឹកញាប់

- **ភ្លេច \`event.preventDefault()\`** — លទ្ធផលលេចមួយភ្លែត រួចបាត់។
- **\`const text = input.value\` នៅខាងលើគេ** — អានតែម្ដង ពេលនៅទទេ។ អានវា **ក្នុង** event។
- **\`input.value > 9\` ជាមួយអក្សរពីរ** — បំប្លែងដោយ \`Number()\` សិន។
- **\`checkbox.value\`** — ឲ្យ \`"on"\` ជានិច្ច។ ប្រើ \`checked\`។
- **ស្ដាប់ \`"submit"\` លើប៊ូតុង** — ត្រូវស្ដាប់លើ \`<form>\`។
`,
  task: `
បង្កើតកម្មវិធីគណនា BMI (សន្ទស្សន៍ម៉ាសរាងកាយ)។ រូបមន្ត៖ ទម្ងន់ (គីឡូ) ចែកនឹងកម្ពស់ (ម៉ែត្រ) ការ៉េ។

1. ពេលផ្ញើទម្រង់ អានទម្ងន់ និងកម្ពស់ (ជា **សង់ទីម៉ែត្រ**)។
2. បើតម្លៃណាមួយមិនធំជាង 0 បង្ហាញសារដែលជួយ។
3. បើត្រឹមត្រូវ បង្ហាញ BMI មានមួយខ្ទង់ក្រោយចំណុច។

${playPage(
  `
<form id="bmi">
  <label for="weight">ទម្ងន់ (គីឡូ)</label>
  <input id="weight" type="number" step="0.1">
  <label for="height">កម្ពស់ (សង់ទីម៉ែត្រ)</label>
  <input id="height" type="number">
  <button>គណនា</button>
</form>
<p id="result" role="status"></p>
`,
  `
// សរសេរកូដរបស់អ្នក
`,
)}

សាក៖ 50 គីឡូ និង 160 សង់ទីម៉ែត្រ ឲ្យ 19.5។ BMI ជាលេខសម្រាប់មនុស្សពេញវ័យ ហើយមិនជំនួសការប្រឹក្សាពេទ្យទេ។
`,
  answer: `
${playPage(
  `
<form id="bmi">
  <label for="weight">ទម្ងន់ (គីឡូ)</label>
  <input id="weight" type="number" step="0.1">
  <label for="height">កម្ពស់ (សង់ទីម៉ែត្រ)</label>
  <input id="height" type="number">
  <button>គណនា</button>
</form>
<p id="result" role="status"></p>
`,
  `
const result = document.querySelector("#result");

document.querySelector("#bmi").addEventListener("submit", (event) => {
  event.preventDefault();

  const weight = Number(document.querySelector("#weight").value);
  const height = Number(document.querySelector("#height").value) / 100;

  if (weight <= 0 || height <= 0) {
    result.textContent = "សូមបំពេញទម្ងន់ និងកម្ពស់ ធំជាង 0។";
    return;
  }

  const bmi = weight / (height * height);
  result.textContent = \`BMI គឺ \${bmi.toFixed(1)}\`;
});
`,
)}

\`return\` ចេញមុន ដូច្នេះមិនចែកនឹង 0។ ប្រអប់ទទេក្លាយជា 0 ហើយត្រូវបានចាប់ដោយលក្ខខណ្ឌដដែល។
`,
  keyPoints: [
    '`input.value` ជាអ្វីដែលវាយ ហើយជាអក្សរជានិច្ច។',
    'ស្ដាប់ `"submit"` លើ `<form>`។',
    '`event.preventDefault()` បញ្ឈប់ការផ្ទុកឡើងវិញ។',
    'សារកំហុសល្អប្រាប់របៀបកែ។',
    'Server ត្រូវពិនិត្យម្ដងទៀតជានិច្ច។',
  ],
  questions: [
    mc(
      'កូដណាអានអ្វីដែលវាយក្នុង `<input id="city">`?',
      [
        ['`document.querySelector("#city").value`', true],
        ['`document.querySelector("#city").textContent`', false],
        ['`document.querySelector("#city").input`', false],
        ['`document.value("#city")`', false],
      ],
      '`<input>` ប្រើ `value`។',
    ),
    mc(
      'ប្រអប់ពីរ `type="number"` មាន 4 និង 5។ `a.value + b.value` ឲ្យអ្វី?',
      [
        ['`"45"`', true],
        ['`9`', false],
        ['`"9"`', false],
        ['`NaN`', false],
      ],
      '`value` ជាអក្សរ ដូច្នេះ `+` តភ្ជាប់។',
    ),
    mc(
      '`event.preventDefault()` ក្នុង `"submit"` ធ្វើអ្វី?',
      [
        ['បញ្ឈប់ទំព័រកុំឲ្យផ្ទុកឡើងវិញ', true],
        ['លុបទម្រង់', false],
        ['ផ្ញើទម្រង់ពីរដង', false],
        ['ពិនិត្យលេខសម្ងាត់', false],
      ],
      'វាបញ្ឈប់សកម្មភាពធម្មតារបស់ browser។',
    ),
    mc(
      'ហេតុអ្វីស្ដាប់ `"submit"` ជាជាង `"click"` លើប៊ូតុង?',
      [
        ['ការចុច `Enter` ក៏ដំណើរការដែរ', true],
        ['`"click"` មិនដំណើរការលើប៊ូតុង', false],
        ['`"submit"` ប្ដូរពណ៌', false],
        ['`"submit"` មិនត្រូវការ `<form>`', false],
      ],
      'ហើយ `required` របស់ HTML ត្រូវបានពិនិត្យមុន។',
    ),
    mc(
      'សារកំហុសណាជួយអ្នកប្រើជាងគេ?',
      [
        ['«លេខទូរស័ព្ទត្រូវមាន 9 ឬ 10 ខ្ទង់»', true],
        ['«ខុស!»', false],
        ['«Error 42»', false],
        ['«មិនត្រឹមត្រូវ»', false],
      ],
      'វាប្រាប់ពីរបៀបកែ។',
    ),
    mc(
      'ធ្វើដូចម្ដេចដឹងថាប្រអប់ធីកត្រូវបានធីក?',
      [
        ['`box.checked`', true],
        ['`box.value`', false],
        ['`box.textContent`', false],
        ['`box.length`', false],
      ],
      'វាឲ្យ `true` ឬ `false`។',
    ),
    trueFalse(
      '`"  ".trim()` ឲ្យអក្សរទទេ `""`។',
      true,
      '`trim` ដកដកឃ្លានៅសងខាង។',
    ),
    trueFalse(
      'បើ JavaScript ពិនិត្យហើយ server មិនចាំបាច់ពិនិត្យទេ។',
      false,
      'គេអាចរំលង JavaScript ក្នុង browser។',
    ),
    trueFalse(
      '`Number("")` ឲ្យ `0`។',
      true,
      'ដូច្នេះត្រូវពិនិត្យប្រអប់ទទេដោយខ្លួនឯង។',
    ),
    fillBlank(
      'បំពេញឈ្មោះ event ពេលផ្ញើទម្រង់៖ `form.addEventListener("______", check)`',
      ['submit'],
      '`"submit"` កើតលើ `<form>`។',
    ),
  ],
});
