import {
  code,
  fillBlank,
  lesson,
  mc,
  playTw,
  table,
  trueFalse,
} from '../helpers.mjs';

export const TAILWIND_SPACING_BOXES = lesson({
  title: 'គម្លាត ទំហំ ស៊ុម និងស្រមោល',
  slug: 'tailwind-spacing-boxes',
  minutes: 50,
  objectives: [
    'គណនាគម្លាតពីលេខ៖ លេខ 1 ស្មើ 4px។',
    'ប្រើ `p`, `m` និង `space-y` ឲ្យត្រូវកន្លែង។',
    'កំណត់ទទឹង និងដាក់ប្រអប់នៅចំកណ្ដាលទំព័រ។',
    'បង្កើតកាតមួយដែលមានស៊ុម ជ្រុងមូល និងស្រមោល។',
  ],
  body: `
## លេខមួយស្មើ 4px

គម្លាត និងទំហំក្នុង Tailwind ប្រើ **មាត្រដ្ឋានតែមួយ**៖ យកលេខគុណនឹង 4 ដើម្បីបាន px។

${table(
  ['លេខ', 'rem', 'px'],
  [
    ['1', '0.25rem', '4px'],
    ['2', '0.5rem', '8px'],
    ['4', '1rem', '16px'],
    ['6', '1.5rem', '24px'],
    ['8', '2rem', '32px'],
    ['16', '4rem', '64px'],
  ],
)}

ដូច្នេះ \`p-6\` ស្មើ 6 × 4 = **24px**។

ហេតុអ្វីល្អ? ព្រោះគម្លាតទាំងអស់ត្រូវគ្នា។ គេហទំព័រមើលទៅមានរបៀប ដោយអ្នកមិនបាច់សម្រេចថា 15px ឬ 17px។

## padding៖ គម្លាតខាងក្នុង

អក្សរក្រោយ \`p\` ប្រាប់ថាជ្រុងណា៖

${table(
  ['Class', 'ជ្រុង', 'ពាក្យជួយចាំ'],
  [
    ['`p-4`', 'គ្រប់ជ្រុង', 'padding'],
    ['`px-4`', 'ឆ្វេង និងស្ដាំ', 'អ័ក្ស x ផ្ដេក'],
    ['`py-4`', 'លើ និងក្រោម', 'អ័ក្ស y បញ្ឈរ'],
    ['`pt-4`', 'លើ', 'top'],
    ['`pr-4`', 'ស្ដាំ', 'right'],
    ['`pb-4`', 'ក្រោម', 'bottom'],
    ['`pl-4`', 'ឆ្វេង', 'left'],
  ],
)}

${playTw(`
<p class="bg-sky-200 p-2 text-slate-900">p-2</p>
<p class="mt-4 bg-sky-200 p-8 text-slate-900">p-8</p>
<p class="mt-4 bg-sky-200 px-12 py-1 text-slate-900">px-12 py-1</p>
<p class="mt-4 bg-sky-200 pl-16 text-slate-900">pl-16</p>
`)}

## margin៖ គម្លាតខាងក្រៅ

\`m\` ប្រើអក្សរដដែល៖ \`m-4\`, \`mx-4\`, \`mt-4\`, \`mb-4\`។ ក្នុងកូដខាងលើ \`mt-4\` រុញប្រអប់នីមួយៗចុះក្រោម 16px។

\`mx-auto\` ពិសេស៖ វាដាក់ប្រអប់ដែលមានទទឹងកំណត់ នៅ **ចំកណ្ដាលផ្ដេក**។

## space-y៖ គម្លាតរវាងកូនៗ

បើមានកូនច្រើន កុំដាក់ \`mt-4\` លើកូនម្នាក់ៗ។ ដាក់ \`space-y-4\` ម្ដងលើ **មេ**៖

${playTw(`
<ul class="space-y-3 p-4">
  <li class="rounded-lg bg-slate-200 p-3 text-slate-900">គណិតវិទ្យា</li>
  <li class="rounded-lg bg-slate-200 p-3 text-slate-900">រូបវិទ្យា</li>
  <li class="rounded-lg bg-slate-200 p-3 text-slate-900">គីមីវិទ្យា</li>
</ul>
`)}

ប្ដូរ \`space-y-3\` ទៅ \`space-y-8\` រួចមើល។ គម្លាតទាំងអស់ប្ដូរព្រមគ្នា ហើយធាតុចុងក្រោយគ្មានគម្លាតលើសនៅខាងក្រោម។

## ទទឹង និងកម្ពស់

${table(
  ['Class', 'លទ្ធផល'],
  [
    ['`w-32`', 'ទទឹង 32 × 4 = 128px'],
    ['`w-1/2`', 'ពាក់កណ្ដាលនៃមេ'],
    ['`w-full`', 'ពេញទទឹងមេ'],
    ['`h-32`', 'កម្ពស់ 128px'],
    ['`size-16`', 'ទទឹង និងកម្ពស់ 64px ព្រមគ្នា'],
    ['`max-w-md`', 'ធំបំផុត 448px តែរួមតូចបានលើទូរស័ព្ទ'],
  ],
)}

### ឧទាហរណ៍៖ រូបមូល និងរូបពេញទទឹង

${playTw(`
<div class="p-4">
  <img src="images/school.jpg" alt="សាលារៀន" class="size-20 rounded-full object-cover">
  <img src="images/school.jpg" alt="សាលារៀន" class="mt-4 h-40 w-full rounded-xl object-cover">
</div>
`)}

\`object-cover\` ឲ្យរូបភាពបំពេញប្រអប់ដោយមិនខូចទ្រង់ទ្រាយ។ ផ្នែកលើសត្រូវកាត់ចេញ។ លុបវាចេញ រួចមើលថារូបយារយ៉ាងណា។

### max-w និង mx-auto៖ គូដែលប្រើជានិច្ច

លើកុំព្យូទ័រ បន្ទាត់អក្សរវែងពេកពិបាកអាន។ \`max-w-md mx-auto\` ធ្វើឲ្យមាតិកាមិនធំពេក ហើយនៅចំកណ្ដាល៖

${playTw(`
<main class="mx-auto max-w-md bg-amber-100 p-4 text-slate-900">
  ចុចរូបទូរស័ព្ទ ថេប្លេត និងកុំព្យូទ័រខាងលើលទ្ធផល ដើម្បីប្រៀបធៀប។
</main>
`)}

## ស៊ុម

${table(
  ['Class', 'លទ្ធផល'],
  [
    ['`border`', 'ស៊ុម 1px គ្រប់ជ្រុង'],
    ['`border-2`', 'ស៊ុម 2px'],
    ['`border-b`', 'ស៊ុមតែខាងក្រោម'],
    ['`border-slate-300`', 'ពណ៌ស៊ុម'],
    ['`border-dashed`', 'ស៊ុមដាច់ៗ'],
  ],
)}

\`border-slate-300\` តែឯង **មិនបង្ហាញស៊ុមទេ** ព្រោះវាប្រាប់តែពណ៌។ អ្នកត្រូវការ \`border\` ផង។ បើមាន \`border\` តែគ្មានពណ៌ ស៊ុមយកពណ៌របស់អក្សរ។

## ជ្រុងមូល និងស្រមោល

${playTw(`
<div class="space-y-6 bg-slate-100 p-6 text-slate-900">
  <div class="rounded-md bg-white p-4 shadow-sm">rounded-md shadow-sm</div>
  <div class="rounded-xl bg-white p-4 shadow-md">rounded-xl shadow-md</div>
  <div class="rounded-3xl bg-white p-4 shadow-xl">rounded-3xl shadow-xl</div>
  <div class="rounded-full bg-white p-4 text-center shadow-lg">rounded-full shadow-lg</div>
</div>
`)}

ចុច \`shadow-md\` រួចមើល CSS។ ស្រមោលស្អាតមួយត្រូវការ CSS វែង តែ Tailwind ឲ្យអ្នកសរសេរពាក្យតែមួយ។

ស្រមោលមើលឃើញច្បាស់លើផ្ទៃប្រផេះភ្លឺ ជាងលើផ្ទៃស។ នេះជាមូលហេតុដែលគេហទំព័រជាច្រើនប្រើ \`bg-slate-100\` លើទំព័រ និង \`bg-white\` លើកាត។

## តម្លៃផ្ទាល់ខ្លួន

បើមាត្រដ្ឋានគ្មានតម្លៃដែលអ្នកត្រូវការ ដាក់វាក្នុង \`[ ]\` ដោយគ្មានដកឃ្លា៖

${code('<div class="w-[350px] bg-[#0b7a75]">', 'html')}

ប្រើវាម្ដងម្កាលប៉ុណ្ណោះ។ បើប្រើញឹកញាប់ អ្នកបាត់បង់អត្ថប្រយោជន៍នៃមាត្រដ្ឋានរួម។

## បង្កើតកាតពេញលេញ

ឥឡូវផ្សំអ្វីៗទាំងអស់។ អាន class តាមក្រុម៖ ទំហំ រួចផ្ទៃ រួចស៊ុម និងស្រមោល។

${playTw(`
<div class="bg-slate-100 p-6">
  <article class="mx-auto max-w-sm rounded-2xl border border-slate-200 bg-white p-5 shadow-md">
    <img src="images/school.jpg" alt="អគារសាលារៀន" class="h-40 w-full rounded-xl object-cover">
    <h2 class="mt-4 text-xl leading-relaxed font-bold text-slate-900">បណ្ណាល័យសាលា</h2>
    <p class="mt-1 leading-loose text-slate-600">បើកពីថ្ងៃចន្ទ ដល់ថ្ងៃសៅរ៍។</p>
    <a href="#" class="mt-4 inline-block rounded-lg bg-blue-600 px-4 py-2 text-white">មើលសៀវភៅ</a>
  </article>
</div>
`)}

## កំហុសដែលជួបញឹកញាប់

- **គិតថា \`p-4\` ស្មើ 4px** — វាស្មើ 16px ព្រោះលេខគុណនឹង 4។
- **\`mx-auto\` មិនដំណើរការ** — ប្រអប់ពេញទទឹងគ្មានកន្លែងឲ្យរំកិល។ បន្ថែម \`max-w-md\` ឬ \`w-64\`។
- **ស៊ុមមិនបង្ហាញ** — មាន \`border-red-500\` តែភ្លេច \`border\`។
- **ច្រឡំ \`p\` និង \`m\`** — ផ្ទៃពណ៌រួមបញ្ចូល padding តែមិនរួមបញ្ចូល margin។
- **\`w-[350 px]\`** — ហាមមានដកឃ្លាក្នុង \`[ ]\`។
`,
  task: `
បង្កើតកាតប្រវត្តិរូបរបស់សិស្សម្នាក់៖

1. លើ \`div\` ខាងក្រៅ៖ ផ្ទៃ \`bg-slate-100\` និងគម្លាត 24px គ្រប់ជ្រុង (គណនាលេខដោយខ្លួនឯង)។
2. លើ \`article\`៖ ធំបំផុត \`max-w-xs\` នៅចំកណ្ដាល ផ្ទៃស គម្លាត 24px ជ្រុង \`rounded-2xl\` ស្រមោល \`shadow-lg\` និងអក្សរតម្រឹមកណ្ដាល។
3. លើ \`img\`៖ ទំហំ 96px ទាំងពីរ មូល នៅចំកណ្ដាល មានស៊ុម \`border-4\` ពណ៌ \`border-blue-500\` និង \`object-cover\`។
4. លើ \`h2\`៖ គម្លាតខាងលើ 16px ទំហំ \`text-xl\` ដិត និង \`leading-relaxed\`។
5. លើ \`p\`៖ ពណ៌ \`text-slate-600\`។

${playTw(`
<div class="text-slate-900">
  <article>
    <img src="images/school.jpg" alt="រូបតំណាង">
    <h2>ចាន់ ស្រីនាង</h2>
    <p>សិស្សថ្នាក់ទី 12 ចូលចិត្តសរសេរកូដ</p>
  </article>
</div>
`)}
`,
  answer: `
${playTw(`
<div class="bg-slate-100 p-6 text-slate-900">
  <article class="mx-auto max-w-xs rounded-2xl bg-white p-6 text-center shadow-lg">
    <img src="images/school.jpg" alt="រូបតំណាង" class="mx-auto size-24 rounded-full border-4 border-blue-500 object-cover">
    <h2 class="mt-4 text-xl leading-relaxed font-bold">ចាន់ ស្រីនាង</h2>
    <p class="text-slate-600">សិស្សថ្នាក់ទី 12 ចូលចិត្តសរសេរកូដ</p>
  </article>
</div>
`)}

24 ÷ 4 = 6 ដូច្នេះ \`p-6\`។ 96 ÷ 4 = 24 ដូច្នេះ \`size-24\`។ 16 ÷ 4 = 4 ដូច្នេះ \`mt-4\`។

\`mx-auto\` ដំណើរការលើរូបភាពនេះ ព្រោះ Tailwind ធ្វើឲ្យ \`img\` ជា \`display: block\` រួចហើយ។
`,
  keyPoints: [
    'យកលេខគុណនឹង 4 ដើម្បីបាន px៖ `p-6` ស្មើ 24px។',
    '`x` ជាឆ្វេងស្ដាំ `y` ជាលើក្រោម ហើយ `t`, `r`, `b`, `l` ជាជ្រុងនីមួយៗ។',
    '`space-y-4` លើមេ ដាក់គម្លាតរវាងកូនៗទាំងអស់។',
    '`max-w-md mx-auto` ដាក់មាតិកានៅចំកណ្ដាល ហើយនៅសមលើទូរស័ព្ទ។',
    'ស៊ុមត្រូវការកម្រាស់ `border` និងពណ៌ ដូចជា `border-slate-200`។',
  ],
  questions: [
    mc(
      '`p-5` ស្មើប៉ុន្មាន px?',
      [
        ['20px', true],
        ['5px', false],
        ['10px', false],
        ['50px', false],
      ],
      '5 × 4 = 20។',
    ),
    mc(
      'class ណាបន្ថែមគម្លាតខាងក្នុង តែឆ្វេង និងស្ដាំ?',
      [
        ['`px-4`', true],
        ['`py-4`', false],
        ['`mx-4`', false],
        ['`pt-4`', false],
      ],
      '`p` ជា padding ហើយ `x` ជាអ័ក្សផ្ដេក។',
    ),
    mc(
      'អ្នកចង់បានគម្លាតស្មើគ្នារវាងកាតដែលតម្រៀបពីលើចុះក្រោម។ ដាក់អ្វីលើមេ?',
      [
        ['`space-y-4`', true],
        ['`border-4`', false],
        ['`w-4`', false],
        ['`leading-4`', false],
      ],
      '`space-y-4` ដាក់គម្លាត 16px រវាងកូនៗ ដោយមិនបាច់ប៉ះកូននីមួយៗ។',
    ),
    mc(
      'ប្រអប់មាន `border-red-500` តែគ្មានស៊ុមបង្ហាញ។ ខ្វះអ្វី?',
      [
        ['`border`', true],
        ['`text-red-500`', false],
        ['`shadow-md`', false],
        ['`rounded-lg`', false],
      ],
      '`border-red-500` ប្រាប់តែពណ៌។ `border` ផ្ដល់កម្រាស់ 1px។',
    ),
    mc(
      'class មួយណាធ្វើឲ្យរូបភាពមានទទឹង និងកម្ពស់ 64px?',
      [
        ['`size-16`', true],
        ['`size-64`', false],
        ['`w-16`', false],
        ['`h-64`', false],
      ],
      '64 ÷ 4 = 16 ហើយ `size` កំណត់ទាំងទទឹង និងកម្ពស់។',
    ),
    mc(
      'គូ class ណាដាក់មាតិកានៅចំកណ្ដាល ហើយកុំឲ្យធំពេកលើកុំព្យូទ័រ?',
      [
        ['`mx-auto max-w-md`', true],
        ['`px-4 w-full`', false],
        ['`my-4 h-32`', false],
        ['`border shadow-md`', false],
      ],
      '`max-w-md` កំណត់ទទឹងធំបំផុត ហើយ `mx-auto` ចែកកន្លែងនៅសល់ស្មើគ្នា។',
    ),
    trueFalse(
      'ផ្ទៃពណ៌របស់ប្រអប់ (`bg-…`) គ្របដណ្ដប់លើ padding ផង។',
      true,
      'padding នៅខាងក្នុងប្រអប់។ margin នៅខាងក្រៅ ដូច្នេះវាគ្មានពណ៌។',
    ),
    trueFalse(
      '`w-[350px]` ជាវិធីប្រើតម្លៃផ្ទាល់ខ្លួនដែលមាត្រដ្ឋានគ្មាន។',
      true,
      'ដាក់តម្លៃក្នុង `[ ]` ដោយគ្មានដកឃ្លា ហើយប្រើវាម្ដងម្កាល។',
    ),
    trueFalse(
      '`w-1/2` ស្មើ 2px។',
      false,
      '`w-1/2` ស្មើ 50% គឺពាក់កណ្ដាលទទឹងរបស់មេ។',
    ),
    fillBlank(
      'បំពេញលេខ៖ ដើម្បីបានគម្លាតខាងលើ 32px ប្រើ `mt-____`។',
      ['8'],
      '32 ÷ 4 = 8។',
    ),
  ],
});
