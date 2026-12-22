import {
  fillBlank,
  lesson,
  mc,
  playPage,
  table,
  trueFalse,
} from '../helpers.mjs';

export const JS_TEXT_CLASSES = lesson({
  title: 'ប្ដូរអក្សរ និងរូបរាង',
  slug: 'js-text-classes',
  minutes: 45,
  objectives: [
    'ប្ដូរអក្សរលើទំព័រដោយ `textContent`។',
    'បន្ថែម ដក និងបិទបើក class ដោយ `classList`។',
    'ប្ដូរលក្ខណៈធាតុ ដូចជា `hidden`, `disabled` និង `href`។',
  ],
  body: `
## ប្ដូរអក្សរ

មេរៀនមុន យើង **អាន** \`textContent\`។ ឥឡូវ យើង **ដាក់** តម្លៃថ្មីចូល៖

### ឧទាហរណ៍៖ សារស្វាគមន៍តាមម៉ោង

${playPage(
  `
<h1 id="greeting">សួស្ដី</h1>
<p id="info"></p>
`,
  `
const greeting = document.querySelector("#greeting");
const info = document.querySelector("#info");

const hour = new Date().getHours();

if (hour < 12) {
  greeting.textContent = "អរុណសួស្ដី";
} else {
  greeting.textContent = "ទិវាសួស្ដី";
}

info.textContent = \`ឥឡូវម៉ោង \${hour}\`;
`,
)}

\`new Date().getHours()\` ឲ្យម៉ោងបច្ចុប្បន្នរបស់ឧបករណ៍ ពី 0 ដល់ 23។

\`textContent\` ជំនួសអក្សរចាស់ **ទាំងអស់** ក្នុងធាតុ រួមទាំងធាតុកូនរបស់វា។ ដូច្នេះប្រើវាលើធាតុតូចៗដូចជា \`<span>\`។

## ប្ដូររូបរាងដោយ class

កុំសរសេរពណ៌ក្នុង JavaScript។ ទុកការងាររូបរាងឲ្យ CSS៖

1. CSS ពណ៌នា class មួយ។
2. JavaScript **បើក ឬបិទ** class នោះ។

### ឧទាហរណ៍៖ ពិន្ទុជាប់ និងធ្លាក់

${playPage(
  `
<p class="score">78</p>
<p class="score">41</p>
<p class="score">90</p>
`,
  `
for (const score of document.querySelectorAll(".score")) {
  if (Number(score.textContent) >= 50) {
    score.classList.add("passed");
  } else {
    score.classList.add("failed");
  }
}
`,
  `
.score {
  padding: 8px;
}

.passed {
  background-color: #d1fae5;
  color: #065f46;
}

.failed {
  background-color: #fee2e2;
  color: #991b1b;
}
`,
)}

${table(
  ['កូដ', 'ធ្វើអ្វី?'],
  [
    ['`el.classList.add("on")`', 'បន្ថែម class'],
    ['`el.classList.remove("on")`', 'ដក class'],
    ['`el.classList.toggle("on")`', 'មាន ដកចេញ។ គ្មាន បន្ថែម'],
    ['`el.classList.contains("on")`', 'មានទេ? ឲ្យ `true` ឬ `false`'],
  ],
)}

ក្នុង \`classList\` **គ្មាន** \`.\` នៅមុខឈ្មោះទេ៖ \`"on"\` មិនមែន \`".on"\`។

## ហេតុអ្វីមិនប្រើ style?

អ្នកអាចសរសេរ \`score.style.color = "red"\`។ វាដំណើរការ តែ៖

- រូបរាងនៅពីរកន្លែង៖ ពិបាករក។
- ពណ៌មួយប្ដូរ ត្រូវកែច្រើនកន្លែង។
- មិនអាចមាន \`:hover\` ឬប្ដូរតាមអេក្រង់។

ប្រើ \`style\` តែពេលតម្លៃបានពី **ការគណនា** ដូចជាទទឹងរបាររីកចម្រើន៖

### ឧទាហរណ៍៖ របាររីកចម្រើន

${playPage(
  `
<p>បញ្ចប់ <span id="percent"></span></p>
<div class="track"><div id="bar"></div></div>
`,
  `
const done = 13;
const all = 20;
const percent = Math.round((done / all) * 100);

document.querySelector("#percent").textContent = \`\${percent}%\`;
document.querySelector("#bar").style.width = \`\${percent}%\`;
`,
  `
.track {
  background-color: #e2e8f0;
  border-radius: 8px;
}

#bar {
  height: 16px;
  background-color: teal;
  border-radius: 8px;
}
`,
)}

## ប្ដូរ attribute

Attribute ជាច្រើនរបស់ HTML ជាលក្ខណៈរបស់ធាតុដែរ៖

### ឧទាហរណ៍៖ លាក់ បិទ និងប្ដូរតំណ

${playPage(
  `
<p id="offer">បញ្ចុះតម្លៃថ្ងៃនេះ!</p>
<button id="buy">ទិញ</button>
<a id="map" href="#">ផែនទី</a>
`,
  `
const inStock = false;

document.querySelector("#offer").hidden = !inStock;

const buy = document.querySelector("#buy");
buy.disabled = !inStock;
if (!inStock) {
  buy.textContent = "អស់ពីស្តុក";
}

const map = document.querySelector("#map");
map.href = "https://www.openstreetmap.org";
console.log(map.href);
`,
)}

ប្ដូរ \`inStock\` ទៅ \`true\`។

- \`hidden = true\` លាក់ធាតុ។ កម្មវិធីអានអេក្រង់ក៏មិនអានវាដែរ។
- \`disabled = true\` បិទប៊ូតុង។

## កំហុសដែលជួបញឹកញាប់

- **\`el.textContent("ថ្មី")\`** — វាមិនមែនអនុគមន៍។ ប្រើ \`=\`។
- **\`classList.add(".on")\`** — លុប \`.\`។
- **\`el.class = "on"\`** — គ្មានប្រសិទ្ធភាព។ ប្រើ \`classList\`។
- **\`style.background-color\`** — \`-\` ក្លាយជាសញ្ញាដក។ ត្រូវ \`style.backgroundColor\`។
- **\`hidden\` មិនដំណើរការ** — CSS \`display: flex\` លើធាតុនោះឈ្នះវា។
`,
  task: `
បង្កើតកាតអាកាសធាតុ។ តាមអថេរ \`city\` និង \`temperature\`៖

1. ដាក់ឈ្មោះទីក្រុង និងសីតុណ្ហភាពក្នុងទំព័រ។
2. ចាប់ពី 33 ឡើងទៅ បន្ថែម class \`hot\` លើកាត។ ក្រោមនោះ បន្ថែម \`cool\`។
3. បង្ហាញ \`#warning\` តែពេលក្ដៅ។

${playPage(
  `
<article id="card">
  <h2 id="city"></h2>
  <p id="temperature"></p>
  <p id="warning" hidden>កុំភ្លេចផឹកទឹក!</p>
</article>
`,
  `
const city = "សៀមរាប";
const temperature = 36;
`,
  `
#card {
  padding: 16px;
}

.hot {
  background-color: #ffedd5;
  color: #9a3412;
}

.cool {
  background-color: #dbeafe;
  color: #1e40af;
}
`,
)}
`,
  answer: `
${playPage(
  `
<article id="card">
  <h2 id="city"></h2>
  <p id="temperature"></p>
  <p id="warning" hidden>កុំភ្លេចផឹកទឹក!</p>
</article>
`,
  `
const city = "សៀមរាប";
const temperature = 36;
const isHot = temperature >= 33;

document.querySelector("#city").textContent = city;
document.querySelector("#temperature").textContent = \`\${temperature}°C\`;
document.querySelector("#warning").hidden = !isHot;

if (isHot) {
  document.querySelector("#card").classList.add("hot");
} else {
  document.querySelector("#card").classList.add("cool");
}
`,
  `
#card {
  padding: 16px;
}

.hot {
  background-color: #ffedd5;
  color: #9a3412;
}

.cool {
  background-color: #dbeafe;
  color: #1e40af;
}
`,
)}

**សម្រាប់គេហទំព័ររបស់អ្នក៖** បន្ថែមសារស្វាគមន៍តាមម៉ោងលើទំព័រដើម។
`,
  keyPoints: [
    '`el.textContent = "..."` ជំនួសអក្សរទាំងអស់ក្នុងធាតុ។',
    'ទុករូបរាងក្នុង CSS ហើយបិទបើកដោយ `classList`។',
    '`add`, `remove`, `toggle` គ្មាន `.` មុខឈ្មោះ class។',
    '`style` សម្រាប់តែតម្លៃដែលគណនាបាន។',
    '`hidden` លាក់ធាតុ។ `disabled` បិទប៊ូតុង។',
  ],
  questions: [
    mc(
      'កូដណាប្ដូរអក្សរក្នុង `title`?',
      [
        ['`title.textContent = "ថ្មី";`', true],
        ['`title.textContent("ថ្មី");`', false],
        ['`title = "ថ្មី";`', false],
        ['`textContent.title = "ថ្មី";`', false],
      ],
      '`textContent` ជាលក្ខណៈ ដូច្នេះប្រើ `=`។',
    ),
    mc(
      'កូដណាបន្ថែម class `active`?',
      [
        ['`el.classList.add("active")`', true],
        ['`el.classList.add(".active")`', false],
        ['`el.class.add("active")`', false],
        ['`el.addClass = "active"`', false],
      ],
      'ក្នុង `classList` គ្មាន `.` ទេ។',
    ),
    mc(
      'ធាតុមាន class `open`។ `classList.toggle("open")` ធ្វើអ្វី?',
      [
        ['ដក `open` ចេញ', true],
        ['បន្ថែម `open` ទីពីរ', false],
        ['មិនធ្វើអ្វី', false],
        ['លុបធាតុ', false],
      ],
      '`toggle` ត្រឡប់ស្ថានភាព ដូចកុងតាក់ភ្លើង។',
    ),
    mc(
      'ហេតុអ្វីគួរប្រើ class ជាជាងសរសេរពណ៌ក្នុង JavaScript?',
      [
        ['រូបរាងនៅកន្លែងតែមួយ ក្នុង CSS', true],
        ['JavaScript មិនស្គាល់ពណ៌', false],
        ['Class លឿនជាងអ៊ីនធឺណិត', false],
        ['HTML ហាមពណ៌', false],
      ],
      'កែពណ៌មួយកន្លែង ហើយគ្រប់កន្លែងប្ដូរតាម។',
    ),
    mc(
      'កូដណាបិទប៊ូតុងមិនឲ្យចុច?',
      [
        ['`button.disabled = true;`', true],
        ['`button.hidden();`', false],
        ['`button.closed = true;`', false],
        ['`button.textContent = false;`', false],
      ],
      '`disabled` ជា attribute របស់ប៊ូតុង។',
    ),
    mc(
      'ពេលណាសមប្រើ `el.style.width`?',
      [
        ['ពេលទទឹងបានពីការគណនា', true],
        ['គ្រប់ពេល', false],
        ['ពេលចង់បានពណ៌', false],
        ['ពេលគ្មាន CSS', false],
      ],
      'ឧទាហរណ៍ របាររីកចម្រើន។',
    ),
    trueFalse(
      '`textContent = "ក"` រក្សាទុកធាតុកូនក្នុងធាតុនោះ។',
      false,
      'វាជំនួសអ្វីៗទាំងអស់ខាងក្នុង។',
    ),
    trueFalse(
      '`el.hidden = true` លាក់ធាតុពីទំព័រ។',
      true,
      '`false` បង្ហាញវាវិញ។',
    ),
    trueFalse(
      '`el.style.background-color` ជាកូដត្រឹមត្រូវ។',
      false,
      'ត្រូវសរសេរ `backgroundColor`។',
    ),
    fillBlank(
      'បំពេញពាក្យដើម្បីដក class៖ `el.classList.______("open")`',
      ['remove'],
      '`remove` ដក class ចេញ។',
    ),
  ],
});
