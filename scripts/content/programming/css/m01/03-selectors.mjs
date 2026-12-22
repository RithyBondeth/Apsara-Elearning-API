import {
  code,
  fillBlank,
  lesson,
  mc,
  playCss,
  table,
  trueFalse,
} from '../helpers.mjs';

export const CSS_SELECTORS = lesson({
  title: 'ជ្រើសរើសធាតុ៖ tag, class និង id',
  slug: 'css-selectors',
  minutes: 45,
  objectives: [
    'ជ្រើសរើសធាតុតាម tag, class និង id។',
    'ប្រើច្បាប់មួយសម្រាប់ selector ច្រើន។',
    'ជ្រើសរើសធាតុដែលនៅក្នុងធាតុផ្សេង។',
  ],
  body: `
## ហៅមនុស្សឲ្យត្រូវ

ស្រមៃថាគ្រូនិយាយក្នុងសាលា៖

- «**សិស្សទាំងអស់** សូមក្រោកឈរ» — គ្រប់គ្នា។
- «**ក្រុមបាល់ទាត់** សូមមកខាងមុខ» — អ្នកដែលនៅក្នុងក្រុម។
- «**សុភា លេខសម្គាល់ 25** សូមមកការិយាល័យ» — មនុស្សម្នាក់។

CSS ក៏មានវិធីបីដូចគ្នា៖

${table(
  ['Selector', 'សរសេរ', 'ជ្រើសរើស'],
  [
    ['Tag', '`p`', 'កថាខណ្ឌទាំងអស់'],
    ['Class', '`.team`', 'ធាតុទាំងអស់ដែលមាន `class="team"`'],
    ['Id', '`#student-25`', 'ធាតុមួយដែលមាន `id="student-25"`'],
  ],
)}

ចំណាំសញ្ញានៅខាងមុខ៖ \`.\` សម្រាប់ class និង \`#\` សម្រាប់ id។ ក្នុង HTML យើង **មិន** សរសេរសញ្ញាទាំងនេះទេ។

### ឧទាហរណ៍៖ បញ្ជីម្ហូប

${playCss(
  `
<h1 id="shop-name">អាហារដ្ឋានផ្ទះឈើ</h1>
<p>បាយសាច់ជ្រូក — 6000 រៀល</p>
<p class="special">អាម៉ុកត្រី — 12000 រៀល</p>
<p>គុយទាវ — 7000 រៀល</p>
<p class="special">សម្លកកូរ — 10000 រៀល</p>
`,
  `
p {
  font-size: 18px;
}

.special {
  color: black;
  background-color: gold;
}

#shop-name {
  text-align: center;
}
`,
)}

- ច្បាប់ \`p\` ធ្វើឲ្យម្ហូបទាំងបួនមានទំហំដូចគ្នា។
- ច្បាប់ \`.special\` បន្លិចតែពីរមុខ។

សាកបន្ថែម \`class="special"\` ទៅគុយទាវ។

## Class ជាជម្រើសដែលប្រើញឹកញាប់បំផុត

Class អាចប្រើ **ច្រើនដង** ហើយធាតុមួយអាចមាន **class ច្រើន** ដោយដាក់ដកឃ្លា៖

${playCss(
  `
<p class="note">ថ្ងៃស្អែកមានប្រជុំ។</p>
<p class="note important">ថ្ងៃស្អែកមានប្រឡង!</p>
`,
  `
.note {
  color: black;
  background-color: lightblue;
}

.important {
  font-weight: bold;
}
`,
)}

បន្ទាត់ទីពីរបានរូបរាងពីច្បាប់ **ទាំងពីរ**។ \`font-weight: bold\` ធ្វើឲ្យអក្សរដិត។

Id ត្រូវមាន **តែមួយ** ក្នុងមួយទំព័រ។ ក្នុង CSS គេចូលចិត្តប្រើ class ព្រោះអាចប្រើឡើងវិញបាន។ រក្សា id សម្រាប់តំណ \`#section\` និង \`<label for>\`។

**ដាក់ឈ្មោះ class តាមន័យ** មិនមែនតាមពណ៌។ \`important\` ល្អជាង \`red-text\` ព្រោះថ្ងៃក្រោយអ្នកអាចប្ដូរពណ៌។ ប្រើអក្សរអង់គ្លេសតូច និង \`-\` ជំនួសដកឃ្លា។

## Selector ច្រើន ច្បាប់តែមួយ

ប្រើ \`,\` ដើម្បីនិយាយថា «និង»៖

${code(
  `
h1, h2, h3 {
  color: teal;
}
`,
  'css',
)}

## ធាតុនៅក្នុងធាតុ

ដាក់ **ដកឃ្លា** រវាង selector ពីរ ដើម្បីនិយាយថា «ដែលនៅក្នុង»៖

${code(
  `
nav a {
  color: orange;
}
`,
  'css',
)}

អានវាថា៖ «\`a\` ទាំងអស់ដែលនៅក្នុង \`nav\`»។ តំណនៅកន្លែងផ្សេងមិនប្ដូរទេ។

### ឧទាហរណ៍៖ តំណក្នុងម៉ឺនុយប៉ុណ្ណោះ

${playCss(
  `
<nav>
  <a href="index.html">ទំព័រដើម</a>
  <a href="about.html">អំពីយើង</a>
</nav>
<h1>ដំណើរកម្សាន្ត</h1>
<h2>ខេត្តមណ្ឌលគិរី</h2>
<p>អាន <a href="about.html">អំពីយើង</a> មុនចេញដំណើរ។</p>
`,
  `
nav a {
  color: orange;
}

h1, h2 {
  color: seagreen;
}
`,
)}

សាកលុប \`nav\` ចេញពី \`nav a\`។ ឥឡូវតំណទាំងបីប្ដូរពណ៌។

## លក្ខណៈសំខាន់៖ សញ្ញាតូច ន័យខុសគ្នា

${table(
  ['សរសេរ', 'ន័យ'],
  [
    ['`p, .note`', '`p` ទាំងអស់ **និង** `.note` ទាំងអស់'],
    ['`p .note`', '`.note` ដែលនៅ **ក្នុង** `p`'],
    ['`p.note`', '`p` ដែល **មាន** class `note`'],
  ],
)}

ដកឃ្លាមួយអាចប្ដូរន័យទាំងស្រុង!

## កំហុសដែលជួបញឹកញាប់

- **ភ្លេច \`.\`** — \`special { }\` រក tag ឈ្មោះ \`<special>\` ដែលគ្មាន។
- **ដាក់ \`.\` ក្នុង HTML** — សរសេរ \`class="special"\` មិនមែន \`class=".special"\` ទេ។
- **អក្សរធំតូចខុស** — \`.Special\` និង \`.special\` មិនដូចគ្នាទេ។
- **ដកឃ្លាក្នុងឈ្មោះ** — \`class="big note"\` ជា class ពីរ មិនមែនមួយទេ។
`,
  task: `
តុបតែងក្រដាសព័ត៌មានថ្នាក់រៀននេះ ដោយសរសេរ **តែ CSS**៖

1. \`h1\` និង \`h2\` មានពណ៌ \`steelblue\` ដោយប្រើច្បាប់ **តែមួយ**។
2. ធាតុ class \`done\` មានពណ៌ \`gray\`។
3. ធាតុ class \`urgent\` មានអក្សរពណ៌ \`white\` ផ្ទៃពណ៌ \`crimson\`។
4. ពាក្យ \`<strong>\` ដែលនៅ **ក្នុង** បញ្ជី \`<ul>\` មានពណ៌ \`orange\`។

${playCss(
  `
<h1>ថ្នាក់ទី 10B</h1>
<p>សួស្ដី <strong>មិត្តរួមថ្នាក់</strong>!</p>
<h2>កិច្ចការ</h2>
<ul>
  <li class="done">អានមេរៀនទី 1</li>
  <li class="urgent">យកប៊ិចមកប្រឡង</li>
  <li>លំហាត់គណិត <strong>ទំព័រ 12</strong></li>
</ul>
`,
  '/* សរសេរច្បាប់របស់អ្នកនៅទីនេះ */',
)}
`,
  answer: `
${playCss(
  `
<h1>ថ្នាក់ទី 10B</h1>
<p>សួស្ដី <strong>មិត្តរួមថ្នាក់</strong>!</p>
<h2>កិច្ចការ</h2>
<ul>
  <li class="done">អានមេរៀនទី 1</li>
  <li class="urgent">យកប៊ិចមកប្រឡង</li>
  <li>លំហាត់គណិត <strong>ទំព័រ 12</strong></li>
</ul>
`,
  `
h1, h2 {
  color: steelblue;
}

.done {
  color: gray;
}

.urgent {
  color: white;
  background-color: crimson;
}

ul strong {
  color: orange;
}
`,
)}

«មិត្តរួមថ្នាក់» មិនប្ដូរពណ៌ទេ ព្រោះវាមិននៅក្នុង \`<ul>\`។
`,
  keyPoints: [
    '`p` ជ្រើសរើសតាម tag, `.name` តាម class និង `#name` តាម id។',
    'ប្រើ class ញឹកញាប់ជាង id ព្រោះវាប្រើឡើងវិញបាន។',
    '`h1, h2` មានន័យថា «h1 និង h2»។',
    '`nav a` មានន័យថា «a ដែលនៅក្នុង nav»។',
    'ដាក់ឈ្មោះ class តាមន័យ មិនមែនតាមពណ៌។',
  ],
  questions: [
    mc(
      'Selector ណាជ្រើសរើសធាតុដែលមាន `class="card"`?',
      [
        ['`.card`', true],
        ['`#card`', false],
        ['`card`', false],
        ['`class.card`', false],
      ],
      'Class ចាប់ផ្ដើមដោយ `.` ក្នុង CSS។',
    ),
    mc(
      'Selector ណាជ្រើសរើសធាតុដែលមាន `id="menu"`?',
      [
        ['`#menu`', true],
        ['`.menu`', false],
        ['`menu`', false],
        ['`*menu`', false],
      ],
      'Id ចាប់ផ្ដើមដោយ `#` ក្នុង CSS។',
    ),
    mc(
      '`nav a { color: red; }` ប្ដូរពណ៌អ្វី?',
      [
        ['តំណដែលនៅក្នុង `<nav>`', true],
        ['តំណទាំងអស់ក្នុងទំព័រ', false],
        ['`<nav>` និងតំណទាំងអស់', false],
        ['`<nav>` ដែលនៅក្នុងតំណ', false],
      ],
      'ដកឃ្លារវាង selector មានន័យថា «ដែលនៅក្នុង»។',
    ),
    mc(
      'ធ្វើយ៉ាងណាឲ្យ `h1` និង `h2` មានពណ៌ដូចគ្នា ដោយច្បាប់មួយ?',
      [
        ['`h1, h2 { color: teal; }`', true],
        ['`h1 h2 { color: teal; }`', false],
        ['`h1.h2 { color: teal; }`', false],
        ['`h1 + h2 = teal;`', false],
      ],
      '`,` មានន័យថា «និង»។ `h1 h2` រក `h2` ក្នុង `h1`។',
    ),
    mc(
      'HTML ណាឲ្យ class ពីរដល់កថាខណ្ឌ?',
      [
        ['`<p class="note big">`', true],
        ['`<p class="note" class="big">`', false],
        ['`<p class=".note .big">`', false],
        ['`<p class="note, big">`', false],
      ],
      'ដាក់ class ទាំងពីរក្នុង attribute មួយ ដោយមានដកឃ្លារវាង។',
    ),
    mc(
      'ឈ្មោះ class ណាល្អបំផុតសម្រាប់សារព្រមាន?',
      [
        ['`warning`', true],
        ['`red-text`', false],
        ['`my warning`', false],
        ['`text2`', false],
      ],
      'ឈ្មោះតាមន័យនៅតែត្រឹមត្រូវ ទោះអ្នកប្ដូរពណ៌។',
    ),
    trueFalse(
      'Class មួយអាចប្រើបានលើធាតុច្រើនក្នុងទំព័រតែមួយ។',
      true,
      'នេះជាមូលហេតុដែល class មានប្រយោជន៍ខ្លាំង។',
    ),
    trueFalse(
      '`.Note` និង `.note` ជ្រើសរើស class ដូចគ្នា។',
      false,
      'ឈ្មោះ class ខុសគ្នាបើអក្សរធំតូចខុសគ្នា។',
    ),
    trueFalse(
      'ក្នុង HTML យើងសរសេរ `class=".note"` ដោយមានសញ្ញា `.`។',
      false,
      '`.` ប្រើតែក្នុង CSS។ ក្នុង HTML សរសេរ `class="note"`។',
    ),
    fillBlank(
      'បំពេញសញ្ញាដើម្បីជ្រើសរើស `class="price"`៖ `__price { color: green; }`',
      ['.'],
      '`.` នៅខាងមុខឈ្មោះ class។',
    ),
  ],
});
