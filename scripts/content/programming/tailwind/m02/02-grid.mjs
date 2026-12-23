import {
  code,
  fillBlank,
  lesson,
  mc,
  playTw,
  table,
  trueFalse,
} from '../helpers.mjs';

export const TAILWIND_GRID = lesson({
  title: 'វិចិត្រសាលកាតដោយ grid',
  slug: 'tailwind-grid',
  minutes: 50,
  objectives: [
    'ចែកទំព័រជាជួរឈរស្មើគ្នាដោយ `grid` និង `grid-cols-…`។',
    'ឲ្យធាតុមួយធំជាងគេដោយ `col-span-…`។',
    'ជ្រើសរើសរវាង `flex` និង `grid`។',
    'បង្កើតកាតដែលមានកម្ពស់ស្មើគ្នា ហើយប៊ូតុងត្រង់គ្នា។',
  ],
  body: `
## grid៖ ក្រឡាស្មើៗគ្នា

\`flex\` ល្អសម្រាប់ **ជួរមួយ**។ ពេលអ្នកចង់បានក្រឡាដូចក្ដារអុក ប្រើ \`grid\`៖

${playTw(`
<div class="grid grid-cols-3 gap-3 p-4 text-center text-slate-900">
  <div class="rounded-lg bg-teal-200 p-4">១</div>
  <div class="rounded-lg bg-teal-200 p-4">២</div>
  <div class="rounded-lg bg-teal-200 p-4">៣</div>
  <div class="rounded-lg bg-teal-200 p-4">៤</div>
  <div class="rounded-lg bg-teal-200 p-4">៥</div>
  <div class="rounded-lg bg-teal-200 p-4">៦</div>
</div>
`)}

- \`grid\` បើកក្រឡា។
- \`grid-cols-3\` ប្រាប់ថាមាន **បីជួរឈរ** ស្មើគ្នា។
- \`gap-3\` ដាក់គម្លាតទាំងឆ្វេងស្ដាំ និងលើក្រោម។

អ្នកប្រាប់តែចំនួនជួរឈរ។ ជួរដេកកើតដោយឯកឯង៖ កូនទី 4 ចុះទៅជួរបន្ទាប់។

សាកប្ដូរ \`grid-cols-3\` ទៅ \`grid-cols-2\` រួច \`grid-cols-6\`។ បន្ទាប់មកចុច class នោះ ដើម្បីមើល CSS របស់វា។

## CSS ដែលអ្នកមិនបាច់សរសេរ

ក្នុងវគ្គ CSS អ្នកធ្លាប់សរសេរ៖

${code(
  `
.gallery {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 12px;
}
`,
  'css',
)}

ឥឡូវវាខ្លីជាង៖ \`grid grid-cols-3 gap-3\`។

បើចង់ឲ្យគម្លាតពីរទិសខុសគ្នា ប្រើ \`gap-x-6\` (ឆ្វេងស្ដាំ) និង \`gap-y-2\` (លើក្រោម)។

## col-span៖ ធាតុដែលធំជាងគេ

\`col-span-2\` ដាក់លើ **កូន** ដើម្បីឲ្យវាយកពីរជួរឈរ៖

### ឧទាហរណ៍៖ ផ្ទាំងព័ត៌មានសាលា

${playTw(`
<div class="grid grid-cols-2 gap-3 p-4 text-slate-900">
  <div class="col-span-2 rounded-xl bg-blue-600 p-5 text-white">
    <p>សិស្សសរុប</p>
    <p class="text-3xl font-bold">1,250</p>
  </div>
  <div class="rounded-xl bg-amber-200 p-5">
    <p>គ្រូ</p>
    <p class="text-2xl font-bold">48</p>
  </div>
  <div class="rounded-xl bg-green-200 p-5">
    <p>ថ្នាក់</p>
    <p class="text-2xl font-bold">32</p>
  </div>
</div>
`)}

\`col-span-full\` យកពេញជួរ ទោះមានប៉ុន្មានជួរឈរក៏ដោយ។ វាងាយស្រួលសម្រាប់ចំណងជើង។

## flex ឬ grid?

${table(
  ['សំណួរ', 'ប្រើ `flex`', 'ប្រើ `grid`'],
  [
    ['រៀបប៉ុន្មានទិស?', 'មួយទិស៖ ជួរដេក ឬជួរឈរ', 'ពីរទិស៖ ក្រឡា'],
    ['ទំហំធាតុ?', 'តាមមាតិការបស់វា', 'ស្មើគ្នាតាមជួរឈរ'],
    ['ឧទាហរណ៍', 'ម៉ឺនុយ ស្លាក រូប និងឈ្មោះ', 'កាត រូបថត ផ្ទាំងលេខ'],
  ],
)}

មិនច្បាស់? សួរថា «តើជួរទីពីរត្រូវត្រង់នឹងជួរទីមួយទេ?»។ បើត្រូវ ប្រើ \`grid\`។

អ្នកអាចប្រើទាំងពីរជាមួយគ្នា៖ \`grid\` រៀបកាត ហើយ \`flex\` រៀបអ្វីដែលនៅក្នុងកាត។

## បង្កើតកាតមានរូបភាព

កាតមួយមានរូបពេញទទឹង និងអក្សរនៅខាងក្រោម៖

${playTw(`
<div class="bg-slate-100 p-6">
  <article class="mx-auto max-w-xs overflow-hidden rounded-xl bg-white shadow-md">
    <img src="images/angkor-wat.jpg" alt="ប្រាសាទអង្គរវត្ត" class="aspect-video w-full object-cover">
    <div class="p-4">
      <h2 class="text-lg leading-relaxed font-bold text-slate-900">ប្រាសាទអង្គរវត្ត</h2>
      <p class="leading-loose text-slate-600">សៀមរាប</p>
    </div>
  </article>
</div>
`)}

- \`aspect-video\` ឲ្យរូបមានសមាមាត្រ 16:9 ជានិច្ច ទោះកាតធំ ឬតូច។ មាន \`aspect-square\` (1:1) ផងដែរ។
- \`overflow-hidden\` កាត់ជ្រុងរូបភាពតាមជ្រុងមូលរបស់កាត។ លុបវាចេញ រួចមើលជ្រុងខាងលើ។
- \`p-4\` នៅលើ \`div\` ខាងក្នុង មិនមែនលើកាតទេ ដូច្នេះរូបភាពនៅពេញគែម។

## កាតកម្ពស់ស្មើ ប៊ូតុងត្រង់គ្នា

កាតក្នុងជួរ \`grid\` តែមួយមានកម្ពស់ស្មើគ្នាដោយឯកឯង។ តែបើអត្ថបទវែងខ្លីខុសគ្នា ប៊ូតុងនៅកម្ពស់ខុសគ្នា ហើយមើលទៅរញ៉េរញ៉ៃ។

ដំណោះស្រាយមានពីរជំហាន៖ កាតជា \`flex flex-col\` ហើយប៊ូតុងមាន \`mt-auto\`។

${playTw(`
<div class="grid grid-cols-2 gap-4 bg-slate-100 p-4 text-slate-900">
  <article class="flex flex-col rounded-xl bg-white p-4 shadow-md">
    <h2 class="font-bold">HTML</h2>
    <p class="mb-4 text-slate-600">រៀនបង្កើតទំព័រដំបូង។</p>
    <a href="#" class="mt-auto rounded-lg bg-blue-600 px-3 py-2 text-center text-white">រៀន</a>
  </article>
  <article class="flex flex-col rounded-xl bg-white p-4 shadow-md">
    <h2 class="font-bold">JavaScript</h2>
    <p class="mb-4 text-slate-600">ធ្វើឲ្យទំព័រឆ្លើយតបនឹងអ្នកប្រើ គណនា រក្សាទុក និងយកទិន្នន័យ។</p>
    <a href="#" class="mt-auto rounded-lg bg-blue-600 px-3 py-2 text-center text-white">រៀន</a>
  </article>
</div>
`)}

\`mt-auto\` យកកន្លែងទំនេរទាំងអស់នៅខាងលើប៊ូតុង ដូច្នេះប៊ូតុងចុះទៅបាតកាត។ លុប \`mt-auto\` ចេញពីកាតទីមួយ រួចប្រៀបធៀប។

## ក្រឡាដែលរាប់ជួរឈរដោយខ្លួនឯង

ពេលខ្លះអ្នកមិនចង់សម្រេចចំនួនជួរឈរ។ ប្រើតម្លៃផ្ទាល់ខ្លួនក្នុង \`[ ]\`៖

${playTw(`
<div class="grid grid-cols-[repeat(auto-fit,minmax(9rem,1fr))] gap-3 p-4 text-center text-slate-900">
  <div class="rounded-lg bg-rose-200 p-4">កំពត</div>
  <div class="rounded-lg bg-rose-200 p-4">កែប</div>
  <div class="rounded-lg bg-rose-200 p-4">តាកែវ</div>
  <div class="rounded-lg bg-rose-200 p-4">បាត់ដំបង</div>
  <div class="rounded-lg bg-rose-200 p-4">មណ្ឌលគិរី</div>
</div>
`)}

ន័យរបស់វា៖ «ដាក់ជួរឈរឲ្យច្រើនបំផុត ដែលមួយៗធំយ៉ាងតិច 9rem»។ ចុចរូបទូរស័ព្ទ រួចថេប្លេត។ ចំនួនជួរឈរប្ដូរដោយឯកឯង។

មេរៀនបន្ទាប់បង្ហាញវិធីដែលអ្នកសម្រេចចំនួនជួរឈរដោយខ្លួនឯង សម្រាប់អេក្រង់នីមួយៗ។

## កំហុសដែលជួបញឹកញាប់

- **\`grid-cols-3\` តែភ្លេច \`grid\`** — ត្រូវមានទាំងពីរលើធាតុដដែល។
- **\`grid-col-3\`** — ខ្វះអក្សរ \`s\`។ ត្រូវសរសេរ \`grid-cols-3\`។
- **ជួរឈរច្រើនពេកលើទូរស័ព្ទ** — អក្សរខ្មែរវែងៗបាក់គ្រប់ពាក្យ។ ទូរស័ព្ទសមនឹងមួយ ឬពីរជួរឈរ។
- **ដកឃ្លាក្នុង \`[ ]\`** — ប្រើ \`_\` ជំនួសដកឃ្លា ដូចជា \`grid-cols-[2fr_1fr]\`។
`,
  task: `
បង្កើតហាងលក់សៀវភៅតូចមួយ៖

1. លើ \`section\`៖ ធ្វើជាក្រឡាពីរជួរឈរ គម្លាត 16px។
2. លើ \`h1\`៖ យកពេញជួរ ដោយ \`col-span-full\`។
3. លើ \`article\` ទាំងពីរ៖ ធ្វើជាជួរឈរដោយ \`flex\` និង \`flex-col\` បន្ថែម \`overflow-hidden\` និង \`rounded-xl\`។
4. លើ \`img\` ទាំងពីរ៖ សមាមាត្រការ៉េ ទទឹងពេញ និង \`object-cover\`។
5. លើតម្លៃ (\`p\` ចុងក្រោយ)៖ រុញចុះបាតកាតដោយ \`mt-auto\`។

${playTw(`
<section class="bg-slate-100 p-4 text-slate-900">
  <h1 class="text-2xl leading-relaxed font-bold">សៀវភៅថ្មី</h1>
  <article class="bg-white shadow-md">
    <img src="images/angkor-wat.jpg" alt="ក្របសៀវភៅប្រាសាទអង្គរ">
    <h2 class="p-3">ប្រវត្តិប្រាសាទអង្គរ សម្រាប់សិស្សវិទ្យាល័យ</h2>
    <p class="p-3 font-bold text-green-700">12,000 រៀល</p>
  </article>
  <article class="bg-white shadow-md">
    <img src="images/num-banh-chok.jpg" alt="ក្របសៀវភៅម្ហូប">
    <h2 class="p-3">ម្ហូបខ្មែរ</h2>
    <p class="p-3 font-bold text-green-700">18,000 រៀល</p>
  </article>
</section>
`)}
`,
  answer: `
${playTw(`
<section class="grid grid-cols-2 gap-4 bg-slate-100 p-4 text-slate-900">
  <h1 class="col-span-full text-2xl leading-relaxed font-bold">សៀវភៅថ្មី</h1>
  <article class="flex flex-col overflow-hidden rounded-xl bg-white shadow-md">
    <img src="images/angkor-wat.jpg" alt="ក្របសៀវភៅប្រាសាទអង្គរ" class="aspect-square w-full object-cover">
    <h2 class="p-3">ប្រវត្តិប្រាសាទអង្គរ សម្រាប់សិស្សវិទ្យាល័យ</h2>
    <p class="mt-auto p-3 font-bold text-green-700">12,000 រៀល</p>
  </article>
  <article class="flex flex-col overflow-hidden rounded-xl bg-white shadow-md">
    <img src="images/num-banh-chok.jpg" alt="ក្របសៀវភៅម្ហូប" class="aspect-square w-full object-cover">
    <h2 class="p-3">ម្ហូបខ្មែរ</h2>
    <p class="mt-auto p-3 font-bold text-green-700">18,000 រៀល</p>
  </article>
</section>
`)}

តម្លៃទាំងពីរនៅត្រង់គ្នា ទោះបីឈ្មោះសៀវភៅវែងខ្លីខុសគ្នា។
`,
  keyPoints: [
    '`grid grid-cols-3 gap-4` ចែកកូនៗជាបីជួរឈរស្មើគ្នា។',
    '`col-span-2` លើកូន ឲ្យវាយកពីរជួរឈរ ហើយ `col-span-full` យកពេញជួរ។',
    '`flex` សម្រាប់ជួរមួយ ហើយ `grid` សម្រាប់ក្រឡា។',
    '`aspect-video` និង `object-cover` ធ្វើឲ្យរូបភាពក្នុងកាតមានទំហំដូចគ្នា។',
    'កាត `flex flex-col` និងប៊ូតុង `mt-auto` ធ្វើឲ្យប៊ូតុងត្រង់គ្នា។',
  ],
  questions: [
    mc(
      'class ណាបង្កើតបួនជួរឈរស្មើគ្នា?',
      [
        ['`grid grid-cols-4`', true],
        ['`grid grid-col-4`', false],
        ['`grid gap-4`', false],
        ['`flex flex-col`', false],
      ],
      'ត្រូវមាន `grid` និង `grid-cols-4` ដែលមានអក្សរ `s`។',
    ),
    mc(
      'មានកូន 5 ក្នុង `grid grid-cols-2`។ តើមានប៉ុន្មានជួរដេក?',
      [
        ['3', true],
        ['2', false],
        ['5', false],
        ['10', false],
      ],
      'ជួរនីមួយៗមាន 2 ដូច្នេះ 2 + 2 + 1 ត្រូវការបីជួរ។',
    ),
    mc(
      'ចំណងជើងត្រូវយកពេញជួរក្នុង grid។ ដាក់អ្វីលើចំណងជើង?',
      [
        ['`col-span-full`', true],
        ['`flex-wrap`', false],
        ['`justify-between`', false],
        ['`aspect-video`', false],
      ],
      '`col-span-full` ដំណើរការ ទោះចំនួនជួរឈរប្ដូរក៏ដោយ។',
    ),
    mc(
      'ការងារណាសមនឹង `grid` ជាង `flex`?',
      [
        ['វិចិត្រសាលរូបថតដែលមានច្រើនជួរ និងត្រង់គ្នា', true],
        ['រូបតំណាងតូចមួយក្បែរឈ្មោះ', false],
        ['ប៊ូតុងពីរក្នុងជួរតែមួយ', false],
        ['ម៉ឺនុយដែលមានតំណបី', false],
      ],
      '`grid` រៀបទាំងជួរដេក និងជួរឈរឲ្យត្រង់គ្នា។',
    ),
    mc(
      'ហេតុអ្វីដាក់ `overflow-hidden` លើកាតដែលមាន `rounded-xl` និងរូបភាព?',
      [
        ['ដើម្បីកាត់ជ្រុងរូបភាពតាមជ្រុងមូលរបស់កាត', true],
        ['ដើម្បីលាក់រូបភាព', false],
        ['ដើម្បីឲ្យស្រមោលធំជាង', false],
        ['ដើម្បីប្ដូរពណ៌កាត', false],
      ],
      'បើគ្មានវា ជ្រុងមុតរបស់រូបភាពលេចចេញពីជ្រុងមូល។',
    ),
    mc(
      'ក្នុងកាត `flex flex-col` class ណារុញប៊ូតុងទៅបាតកាត?',
      [
        ['`mt-auto`', true],
        ['`mb-auto`', false],
        ['`mx-auto`', false],
        ['`text-center`', false],
      ],
      '`mt-auto` យកកន្លែងទំនេរនៅខាងលើប៊ូតុង។',
    ),
    trueFalse(
      'កាតក្នុងជួរ `grid` តែមួយមានកម្ពស់ស្មើគ្នាដោយឯកឯង។',
      true,
      'ក្រឡាក្នុងជួរតែមួយរីកតាមកាតដែលខ្ពស់ជាងគេ។',
    ),
    trueFalse(
      '`gap-4` ក្នុង `grid` ដាក់គម្លាតតែឆ្វេងស្ដាំប៉ុណ្ណោះ។',
      false,
      'វាដាក់គម្លាតទាំងពីរទិស។ ប្រើ `gap-x` ឬ `gap-y` សម្រាប់ទិសតែមួយ។',
    ),
    trueFalse(
      'យើងអាចប្រើ `flex` ក្នុងកាតដែលស្ថិតក្នុង `grid`។',
      true,
      'នេះជាវិធីធម្មតា៖ `grid` រៀបកាត ហើយ `flex` រៀបមាតិកាក្នុងកាត។',
    ),
    fillBlank(
      'បំពេញពាក្យ៖ `aspect-____` ធ្វើឲ្យរូបភាពជាការ៉េ 1:1។',
      ['square'],
      '`aspect-square` ស្មើ 1:1 ហើយ `aspect-video` ស្មើ 16:9។',
    ),
  ],
});
