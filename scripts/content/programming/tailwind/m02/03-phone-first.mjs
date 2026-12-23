import {
  code,
  fillBlank,
  lesson,
  mc,
  playTw,
  table,
  TAILWIND_SCRIPT,
  trueFalse,
} from '../helpers.mjs';

export const TAILWIND_PHONE_FIRST = lesson({
  title: 'ទូរស័ព្ទមុនគេ៖ sm, md និង lg',
  slug: 'tailwind-phone-first',
  minutes: 55,
  objectives: [
    'ពន្យល់ថា `md:` ដំណើរការចាប់ពីទំហំណា។',
    'សរសេរ class សម្រាប់ទូរស័ព្ទសិន រួចបន្ថែមសម្រាប់អេក្រង់ធំ។',
    'ប្ដូរចំនួនជួរឈរ ទំហំអក្សរ និងការបង្ហាញ តាមទំហំអេក្រង់។',
    'សាកទំព័រលើទូរស័ព្ទ ថេប្លេត និងកុំព្យូទ័រ។',
  ],
  body: `
## ទំព័រតែមួយ អេក្រង់បី

មនុស្សភាគច្រើននៅកម្ពុជាបើកគេហទំព័រលើទូរស័ព្ទ។ តែសាលារៀន និងការិយាល័យប្រើកុំព្យូទ័រ។ ទំព័រតែមួយត្រូវសមនឹងទាំងពីរ។

ក្នុងវគ្គ CSS អ្នកប្រើ \`@media\`។ Tailwind ឲ្យអ្នកដាក់ **បុព្វបទ** (ពាក្យខ្លីនៅខាងមុខ) លើ class ណាក៏បាន៖

${playTw(`
<div class="bg-rose-200 p-8 text-center text-slate-900 md:bg-amber-200 lg:bg-green-200">
  មើលពណ៌ផ្ទៃរបស់ខ្ញុំ
</div>
`)}

ចុចរូបទូរស័ព្ទ ថេប្លេត និងកុំព្យូទ័រខាងលើលទ្ធផល៖ ពណ៌ប្ដូរពីផ្កាឈូក ទៅលឿង ទៅបៃតង។

ឥឡូវចុច \`md:bg-amber-200\` ក្នុងបញ្ជី class។ អ្នកនឹងឃើញ \`@media (min-width: 768px)\` ដែលអ្នកស្គាល់រួចហើយ។

## ទំហំដែលមានស្រាប់

${table(
  ['បុព្វបទ', 'ដំណើរការចាប់ពី', 'សមនឹង'],
  [
    ['គ្មាន', '0px', 'គ្រប់អេក្រង់ ចាប់ពីទូរស័ព្ទ'],
    ['`sm:`', '640px', 'ទូរស័ព្ទផ្ដេក'],
    ['`md:`', '768px', 'ថេប្លេត'],
    ['`lg:`', '1024px', 'កុំព្យូទ័រយួរដៃ'],
    ['`xl:`', '1280px', 'អេក្រង់ធំ'],
  ],
)}

ចំណុចដែលមនុស្សច្រឡំជាងគេ៖ \`md:\` មិនមែនន័យថា «តែលើថេប្លេត» ទេ។ វាន័យថា **«ចាប់ពី 768px ឡើងទៅ»**។ ដូច្នេះវាដំណើរការលើកុំព្យូទ័រផង លុះត្រាតែ \`lg:\` ជំនួសវា។

## សរសេរសម្រាប់ទូរស័ព្ទសិន

class ដែល **គ្មានបុព្វបទ** សម្រាប់ទូរស័ព្ទ ហើយបន្តទៅគ្រប់អេក្រង់ធំជាង។ ដូច្នេះធ្វើតាមលំដាប់នេះ៖

1. សរសេរ class សម្រាប់ទូរស័ព្ទ រហូតដល់ស្អាត។
2. ចុចរូបថេប្លេត។ អ្វីមើលទៅមិនស្អាត? បន្ថែម \`md:\`។
3. ចុចរូបកុំព្យូទ័រ។ បន្ថែម \`lg:\` តែពេលចាំបាច់។

### ឧទាហរណ៍៖ កាតមួយ ពីរ រួចបីជួរឈរ

${playTw(`
<div class="grid grid-cols-1 gap-4 bg-slate-100 p-4 text-slate-900 md:grid-cols-2 lg:grid-cols-3">
  <article class="rounded-xl bg-white p-4 shadow-md">សៀមរាប</article>
  <article class="rounded-xl bg-white p-4 shadow-md">កំពត</article>
  <article class="rounded-xl bg-white p-4 shadow-md">បាត់ដំបង</article>
  <article class="rounded-xl bg-white p-4 shadow-md">កោះកុង</article>
  <article class="rounded-xl bg-white p-4 shadow-md">ក្រចេះ</article>
  <article class="rounded-xl bg-white p-4 shadow-md">មណ្ឌលគិរី</article>
</div>
`)}

អានវាដូចប្រយោគ៖ «មួយជួរឈរ។ ចាប់ពីថេប្លេត ពីរ។ ចាប់ពីកុំព្យូទ័រ បី»។

### កំហុសដែលត្រូវជៀសវាង

កូដនេះខុស ព្រោះវាដាក់ទម្រង់កុំព្យូទ័រជាទម្រង់ដើម ហើយគិតថា \`sm:\` សម្រាប់ទូរស័ព្ទ៖

${code('<div class="grid grid-cols-3 sm:grid-cols-1">', 'html')}

លទ្ធផល៖ ទូរស័ព្ទតូចមានបីជួរឈរ ហើយអេក្រង់ធំមានតែមួយ។ បញ្ច្រាសពីអ្វីដែលចង់បាន!

## ប្ដូរទិសរបស់ flex

រូបភាព និងអក្សរនៅលើគ្នាលើទូរស័ព្ទ រួចក្បែរគ្នាលើថេប្លេត៖

${playTw(`
<section class="flex flex-col gap-6 bg-white p-6 text-slate-900 md:flex-row md:items-center">
  <img src="images/angkor-wat.jpg" alt="ប្រាសាទអង្គរវត្ត" class="aspect-video w-full rounded-xl object-cover md:w-1/2">
  <div class="md:flex-1">
    <h1 class="text-2xl leading-relaxed font-bold md:text-4xl md:leading-relaxed">ដំណើរទៅអង្គរ</h1>
    <p class="mt-2 leading-loose text-slate-600">ចេញដំណើរព្រឹកព្រលឹម ដើម្បីមើលព្រះអាទិត្យរះក្រោយប្រាសាទ។</p>
  </div>
</section>
`)}

\`flex-col\` ជាទម្រង់ទូរស័ព្ទ ហើយ \`md:flex-row\` ប្ដូរវាទៅជួរដេក។

ហេតុអ្វីមាន \`md:leading-relaxed\` ម្ដងទៀត? ព្រោះ \`md:text-4xl\` នាំមកនូវចន្លោះបន្ទាត់របស់វាផ្ទាល់ ដែលតូចពេកសម្រាប់អក្សរខ្មែរ។ ពេលប្ដូរទំហំអក្សរដោយបុព្វបទ ដាក់ \`leading\` ជាមួយបុព្វបទដដែល ដើម្បីប្រាកដ។

## បង្ហាញ និងលាក់

\`hidden\` លាក់ធាតុ។ ផ្សំវាជាមួយបុព្វបទ៖

${table(
  ['Class', 'ទូរស័ព្ទ', 'ចាប់ពី 768px'],
  [
    ['`hidden md:block`', 'លាក់', 'បង្ហាញ'],
    ['`hidden md:flex`', 'លាក់', 'បង្ហាញជាជួរ flex'],
    ['`md:hidden`', 'បង្ហាញ', 'លាក់'],
  ],
)}

### ឧទាហរណ៍៖ ម៉ឺនុយពីរទម្រង់

${playTw(`
<nav class="flex items-center justify-between bg-slate-900 p-4 text-white">
  <a href="#" class="text-xl font-bold">អប្សរា</a>
  <button class="rounded-lg border border-slate-500 px-3 py-2 md:hidden">ម៉ឺនុយ</button>
  <ul class="hidden gap-6 md:flex">
    <li><a href="#">ទំព័រដើម</a></li>
    <li><a href="#">មេរៀន</a></li>
    <li><a href="#">ទំនាក់ទំនង</a></li>
  </ul>
</nav>
`)}

លើទូរស័ព្ទ អ្នកឃើញប៊ូតុង។ លើថេប្លេត អ្នកឃើញតំណ។ ដើម្បីឲ្យប៊ូតុងបើកម៉ឺនុយ អ្នកត្រូវការ JavaScript បន្តិច៖ ពេលចុច ដក ឬដាក់ class \`hidden\` ដោយ \`classList.toggle\` ដូចដែលអ្នករៀនរួចហើយ។

> កុំលាក់ព័ត៌មានសំខាន់លើទូរស័ព្ទ។ តម្លៃ អាសយដ្ឋាន និងលេខទូរស័ព្ទ ត្រូវមើលឃើញគ្រប់អេក្រង់។

## គម្លាត និងទំហំតាមអេក្រង់

អេក្រង់ធំមានកន្លែងច្រើន ដូច្នេះបន្ថែមគម្លាត៖

${playTw(`
<section class="bg-emerald-800 px-4 py-10 text-center text-white md:px-10 md:py-20">
  <h1 class="text-3xl leading-relaxed font-bold lg:text-5xl lg:leading-relaxed">រៀនសរសេរកូដជាភាសាខ្មែរ</h1>
  <p class="mx-auto mt-4 max-w-xl leading-loose text-emerald-100 md:text-lg md:leading-loose">មេរៀនខ្លីៗ ងាយយល់ និងអាចអនុវត្តភ្លាមៗលើទូរស័ព្ទ ឬកុំព្យូទ័រ។</p>
</section>
`)}

កុំដាក់បុព្វបទលើគ្រប់ class។ ក្នុងឧទាហរណ៍នេះ ពណ៌ ការតម្រឹម និងកម្រាស់អក្សរដូចគ្នាគ្រប់អេក្រង់ ដូច្នេះវាគ្មានបុព្វបទទេ។

## កុំភ្លេច viewport

បើបុព្វបទដំណើរការក្នុងកន្លែងសរសេរកូដ តែ **មិនដំណើរការលើទូរស័ព្ទពិត** សូមមើល \`head\`។ បន្ទាត់ \`viewport\` ត្រូវតែមាន៖

${code(
  `
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>គេហទំព័ររបស់ខ្ញុំ</title>
  ${TAILWIND_SCRIPT}
</head>
`,
  'html',
)}

បើគ្មានវា ទូរស័ព្ទធ្វើដូចជាមានអេក្រង់ធំប្រហែល 980px រួចបង្រួមទំព័រទាំងមូលឲ្យតូច។

## កំហុសដែលជួបញឹកញាប់

- **គិតថា \`sm:\` ជាទូរស័ព្ទ** — ទូរស័ព្ទប្រើ class ដែលគ្មានបុព្វបទ។
- **ដកឃ្លាក្រោយ \`:\`** — \`md: flex\` ខុស។ សរសេរជាប់គ្នា \`md:flex\`។
- **ប្រើ \`md:flex-row\` តែគ្មាន \`flex\`** — ត្រូវមាន \`flex\` ជាមុនសិន។
- **សាកតែលើកុំព្យូទ័រ** — ពិនិត្យទំហំទាំងបីជានិច្ច មុនពេលផ្សាយ។
`,
  task: `
ទំព័រហាងកាហ្វេនេះស្អាតលើទូរស័ព្ទតែប៉ុណ្ណោះ។ ធ្វើឲ្យវាសមនឹងអេក្រង់ធំ៖

1. លើ \`h1\`៖ ចាប់ពីថេប្លេត ធំជា \`text-5xl\` ដោយរក្សា \`leading-relaxed\`។
2. លើ \`header\`៖ ចាប់ពីថេប្លេត គម្លាតលើក្រោមជា \`py-16\`។
3. លើ \`section\`៖ មួយជួរឈរលើទូរស័ព្ទ ពីរចាប់ពីថេប្លេត និងបីចាប់ពីកុំព្យូទ័រ។
4. លើ \`p\` ដែលមានម៉ោងបើក៖ លាក់លើទូរស័ព្ទ ហើយបង្ហាញចាប់ពីថេប្លេត។

ពិនិត្យលទ្ធផលលើទំហំទាំងបី។

${playTw(`
<header class="bg-amber-900 px-4 py-8 text-center text-amber-50">
  <h1 class="text-3xl leading-relaxed font-bold">កាហ្វេមាត់ទន្លេ</h1>
  <p>បើករាល់ថ្ងៃ ម៉ោង 6 ព្រឹក ដល់ 9 យប់</p>
</header>
<section class="grid gap-4 bg-amber-50 p-4 text-slate-900">
  <article class="rounded-xl bg-white p-4 shadow-md">កាហ្វេទឹកដោះគោទឹកកក</article>
  <article class="rounded-xl bg-white p-4 shadow-md">តែបៃតង</article>
  <article class="rounded-xl bg-white p-4 shadow-md">ទឹកក្រូចឆ្មា</article>
</section>
`)}
`,
  answer: `
${playTw(`
<header class="bg-amber-900 px-4 py-8 text-center text-amber-50 md:py-16">
  <h1 class="text-3xl leading-relaxed font-bold md:text-5xl md:leading-relaxed">កាហ្វេមាត់ទន្លេ</h1>
  <p class="hidden md:block">បើករាល់ថ្ងៃ ម៉ោង 6 ព្រឹក ដល់ 9 យប់</p>
</header>
<section class="grid grid-cols-1 gap-4 bg-amber-50 p-4 text-slate-900 md:grid-cols-2 lg:grid-cols-3">
  <article class="rounded-xl bg-white p-4 shadow-md">កាហ្វេទឹកដោះគោទឹកកក</article>
  <article class="rounded-xl bg-white p-4 shadow-md">តែបៃតង</article>
  <article class="rounded-xl bg-white p-4 shadow-md">ទឹកក្រូចឆ្មា</article>
</section>
`)}

**គិតបន្ត៖** តើគួរលាក់ម៉ោងបើកលើទូរស័ព្ទមែនទេ? យើងធ្វើវាដើម្បីអនុវត្ត \`hidden md:block\`។ ក្នុងហាងពិត អតិថិជនត្រូវការម៉ោងបើកបំផុតពេលនៅតាមផ្លូវ ដូច្នេះគួរបង្ហាញវា។
`,
  keyPoints: [
    'class គ្មានបុព្វបទសម្រាប់ទូរស័ព្ទ និងគ្រប់អេក្រង់ធំជាង។',
    '`md:` ន័យថាចាប់ពី 768px ឡើងទៅ ហើយ `lg:` ចាប់ពី 1024px។',
    '`grid-cols-1 md:grid-cols-2 lg:grid-cols-3` ជាគំរូកាតដែលប្រើញឹកញាប់។',
    '`hidden md:flex` លាក់លើទូរស័ព្ទ ហើយ `md:hidden` លាក់លើអេក្រង់ធំ។',
    'ត្រូវមាន `viewport` ក្នុង `head` ដើម្បីឲ្យបុព្វបទដំណើរការលើទូរស័ព្ទពិត។',
  ],
  questions: [
    mc(
      '`md:text-center` ដំណើរការនៅពេលណា?',
      [
        ['ពេលអេក្រង់ធំចាប់ពី 768px ឡើងទៅ', true],
        ['តែលើថេប្លេតប៉ុណ្ណោះ', false],
        ['ពេលអេក្រង់តូចជាង 768px', false],
        ['តែលើទូរស័ព្ទ', false],
      ],
      'បុព្វបទរបស់ Tailwind ជា `min-width` ដូច្នេះវារាប់អេក្រង់ធំជាងផង។',
    ),
    mc(
      'ធាតុមាន `text-lg md:text-2xl`។ លើទូរស័ព្ទ 375px តើវាប្រើអ្វី?',
      [
        ['`text-lg`', true],
        ['`text-2xl`', false],
        ['ទាំងពីរ បូកបញ្ចូលគ្នា', false],
        ['គ្មានអ្វីសោះ', false],
      ],
      '375px តូចជាង 768px ដូច្នេះ `md:` មិនទាន់ដំណើរការទេ។',
    ),
    mc(
      'ធាតុមាន `grid-cols-1 md:grid-cols-2`។ លើកុំព្យូទ័រ 1280px តើមានប៉ុន្មានជួរឈរ?',
      [
        ['2', true],
        ['1', false],
        ['3', false],
        ['4', false],
      ],
      'គ្មាន `lg:` ឬ `xl:` ជំនួសទេ ដូច្នេះ `md:` បន្តដំណើរការ។',
    ),
    mc(
      'ចង់លាក់ម៉ឺនុយលើទូរស័ព្ទ ហើយបង្ហាញជាជួរ flex ចាប់ពីថេប្លេត។ ប្រើអ្វី?',
      [
        ['`hidden md:flex`', true],
        ['`flex md:hidden`', false],
        ['`md:hidden`', false],
        ['`hidden sm:hidden`', false],
      ],
      '`hidden` សម្រាប់ទូរស័ព្ទ ហើយ `md:flex` បង្ហាញវាវិញ។',
    ),
    mc(
      'កូដណាដាក់រូប និងអក្សរលើគ្នាលើទូរស័ព្ទ រួចក្បែរគ្នាលើថេប្លេត?',
      [
        ['`flex flex-col md:flex-row`', true],
        ['`flex flex-row md:flex-col`', false],
        ['`md:flex-row`', false],
        ['`flex md:hidden`', false],
      ],
      'ទម្រង់ទូរស័ព្ទសរសេរសិន ដោយគ្មានបុព្វបទ។',
    ),
    mc(
      'បុព្វបទដំណើរការក្នុងកុំព្យូទ័រ តែទូរស័ព្ទពិតបង្ហាញទំព័រកុំព្យូទ័រតូចៗ។ ខ្វះអ្វី?',
      [
        ['`meta` ឈ្មោះ `viewport` ក្នុង `head`', true],
        ['`title` ក្នុង `head`', false],
        ['`alt` លើរូបភាព', false],
        ['`lang` លើ `html`', false],
      ],
      'បើគ្មាន `viewport` ទូរស័ព្ទធ្វើដូចជាមានអេក្រង់ធំ។',
    ),
    trueFalse(
      'class ដែលគ្មានបុព្វបទដំណើរការតែលើទូរស័ព្ទប៉ុណ្ណោះ។',
      false,
      'វាដំណើរការគ្រប់អេក្រង់ រហូតដល់មាន class ដែលមានបុព្វបទមកជំនួស។',
    ),
    trueFalse(
      'យើងគួរបន្ថែម `md:` និង `lg:` លើគ្រប់ class ទាំងអស់។',
      false,
      'បន្ថែមតែអ្វីដែលត្រូវប្ដូរ។ អ្វីដែលដូចគ្នាមិនត្រូវការបុព្វបទទេ។',
    ),
    trueFalse(
      '`md:hidden` បង្ហាញធាតុលើទូរស័ព្ទ ហើយលាក់វាចាប់ពី 768px។',
      true,
      'វាសមនឹងប៊ូតុងម៉ឺនុយដែលត្រូវការតែលើទូរស័ព្ទ។',
    ),
    fillBlank(
      'បំពេញបុព្វបទ៖ `____:grid-cols-3` ដំណើរការចាប់ពី 1024px។',
      ['lg'],
      '`lg` ចាប់ពី 1024px ហើយ `md` ចាប់ពី 768px។',
    ),
  ],
});
