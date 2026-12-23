import {
  fillBlank,
  lesson,
  mc,
  playTw,
  table,
  trueFalse,
} from '../helpers.mjs';

export const TAILWIND_FLEX = lesson({
  title: 'ជួរ និងម៉ឺនុយដោយ flex',
  slug: 'tailwind-flex',
  minutes: 50,
  objectives: [
    'តម្រៀបធាតុជាជួរដេក ឬជួរឈរដោយ `flex` និង `flex-col`។',
    'តម្រឹមធាតុដោយ `justify-…` និង `items-…`។',
    'ដាក់គម្លាតដោយ `gap` និងឲ្យធាតុចុះជួរថ្មីដោយ `flex-wrap`។',
    'បង្កើតម៉ឺនុយ និងជួរមិត្តភក្ដិដូចក្នុងកម្មវិធីពិត។',
  ],
  body: `
## ពីលើចុះក្រោម ទៅជាជួរដេក

\`div\` ធម្មតាតម្រៀបពីលើចុះក្រោម។ ដាក់ \`flex\` លើ **មេ** នោះកូនៗឈរជាជួរដេកភ្លាម៖

${playTw(`
<div class="flex gap-4 p-4 text-slate-900">
  <div class="rounded-lg bg-sky-200 p-4">១</div>
  <div class="rounded-lg bg-sky-200 p-4">២</div>
  <div class="rounded-lg bg-sky-200 p-4">៣</div>
</div>
`)}

សាកធ្វើបីយ៉ាងនេះម្ដងមួយ៖

1. លុប \`flex\` ចេញ។ ប្រអប់ត្រឡប់ទៅតម្រៀបពីលើចុះក្រោម ហើយ \`gap-4\` ក៏ឈប់ដំណើរការ។
2. ដាក់ \`flex\` វិញ រួចបន្ថែម \`flex-col\`។ ជួរក្លាយជាជួរឈរ ហើយ \`gap-4\` នៅតែដំណើរការ។
3. ប្ដូរ \`gap-4\` ទៅ \`gap-10\`។

\`gap\` ប្រើមាត្រដ្ឋានដដែល៖ \`gap-4\` ស្មើ 4 × 4 = 16px។ វាដាក់គម្លាតតែ **រវាង** កូនៗ មិនមែននៅខាងក្រៅទេ។

> ចងចាំ៖ \`flex\` និង \`gap\` ដាក់លើ **មេ** មិនមែនលើកូនទេ។

## តម្រឹមតាមជួរដេក៖ justify

ពេលជួរមានកន្លែងនៅសល់ \`justify-…\` សម្រេចថាកន្លែងនោះទៅណា៖

${playTw(`
<div class="space-y-3 p-4 text-slate-900">
  <div class="flex justify-start rounded-lg bg-slate-200 p-2">
    <b class="rounded bg-amber-300 px-3 py-1">ក</b>
    <b class="rounded bg-amber-400 px-3 py-1">ខ</b>
  </div>
  <div class="flex justify-center rounded-lg bg-slate-200 p-2">
    <b class="rounded bg-amber-300 px-3 py-1">ក</b>
    <b class="rounded bg-amber-400 px-3 py-1">ខ</b>
  </div>
  <div class="flex justify-end rounded-lg bg-slate-200 p-2">
    <b class="rounded bg-amber-300 px-3 py-1">ក</b>
    <b class="rounded bg-amber-400 px-3 py-1">ខ</b>
  </div>
  <div class="flex justify-between rounded-lg bg-slate-200 p-2">
    <b class="rounded bg-amber-300 px-3 py-1">ក</b>
    <b class="rounded bg-amber-400 px-3 py-1">ខ</b>
  </div>
</div>
`)}

${table(
  ['Class', 'លទ្ធផល'],
  [
    ['`justify-start`', 'នៅខាងឆ្វេង (ទម្រង់ដើម)'],
    ['`justify-center`', 'នៅកណ្ដាល'],
    ['`justify-end`', 'នៅខាងស្ដាំ'],
    ['`justify-between`', 'មួយឆ្វេងបំផុត មួយស្ដាំបំផុត ហើយកន្លែងសល់នៅចន្លោះ'],
  ],
)}

## តម្រឹមពីលើចុះក្រោម៖ items

ពេលកូនៗមានកម្ពស់ខុសគ្នា \`items-…\` តម្រឹមវា៖

### ឧទាហរណ៍៖ រូបភាព និងឈ្មោះ

${playTw(`
<div class="flex items-center gap-4 p-4">
  <img src="images/school.jpg" alt="រូបតំណាង" class="size-16 rounded-full object-cover">
  <p class="text-lg">សុខ ដារ៉ា</p>
</div>
`)}

ប្ដូរ \`items-center\` ទៅ \`items-start\` រួចទៅ \`items-end\`។ ឈ្មោះរំកិលឡើងលើ រួចចុះក្រោម។

គូ \`flex items-center gap-…\` ជាគូដែលអ្នកនឹងប្រើញឹកញាប់បំផុត៖ រូបតំណាង និងអក្សរ ប៊ូតុង និងស្លាកលេខ ឡូហ្គោ និងឈ្មោះ។

### ដាក់នៅចំកណ្ដាលទាំងពីរទិស

${playTw(`
<div class="flex h-40 items-center justify-center bg-emerald-700 text-white">
  <p class="text-xl leading-relaxed">ខ្ញុំនៅចំកណ្ដាល</p>
</div>
`)}

\`justify-center\` កណ្ដាលផ្ដេក ហើយ \`items-center\` កណ្ដាលបញ្ឈរ។ \`h-40\` ផ្ដល់កម្ពស់ ដើម្បីឲ្យមានកន្លែងរំកិល។

## បង្កើតម៉ឺនុយ

ម៉ឺនុយភាគច្រើនមានឡូហ្គោខាងឆ្វេង និងតំណខាងស្ដាំ។ នេះជា **flex ក្នុង flex**៖

${playTw(`
<nav class="flex items-center justify-between bg-white p-4 shadow-md">
  <a href="#" class="text-xl font-bold text-blue-700">អប្សរា</a>
  <ul class="flex gap-4 text-slate-700">
    <li><a href="#">ដើម</a></li>
    <li><a href="#">មេរៀន</a></li>
    <li><a href="#">អំពី</a></li>
  </ul>
</nav>
`)}

1. \`nav\` ជា \`flex\` ដែលមានកូនពីរ៖ ឡូហ្គោ និង \`ul\`។ \`justify-between\` រុញវាទៅសងខាង។
2. \`ul\` ក៏ជា \`flex\` ដែរ ដើម្បីឲ្យតំណឈរជាជួរ។
3. \`items-center\` ធ្វើឲ្យឡូហ្គោធំ និងតំណតូចត្រង់គ្នា។

ចាំទេ? Preflight លុបចំណុចរបស់ \`ul\` រួចហើយ ដូច្នេះអ្នកមិនបាច់លុបវាទេ។

## flex-1៖ យកកន្លែងដែលនៅសល់

\`flex-1\` ដាក់លើ **កូន**។ វាប្រាប់កូននោះឲ្យរីកពេញកន្លែងដែលនៅសល់។

### ឧទាហរណ៍៖ ជួរសារក្នុងកម្មវិធីជជែក

${playTw(`
<div class="flex items-center gap-3 bg-white p-4 text-slate-900">
  <img src="images/school.jpg" alt="រូបតំណាង" class="size-12 shrink-0 rounded-full object-cover">
  <div class="min-w-0 flex-1">
    <p class="font-bold">ចាន់ ធីតា</p>
    <p class="truncate text-slate-600">ថ្ងៃស្អែកយើងជួបគ្នានៅបណ្ណាល័យ ម៉ោងប្រាំបីព្រឹក កុំភ្លេចយកសៀវភៅមកផង</p>
  </div>
  <span class="shrink-0 text-sm text-slate-600">9:30</span>
</div>
`)}

${table(
  ['Class', 'ការងារ'],
  [
    ['`flex-1`', 'អក្សរយកកន្លែងទាំងអស់ដែលនៅសល់'],
    ['`shrink-0`', 'រូបភាព និងម៉ោងមិនរួមតូច ទោះអក្សរវែង'],
    ['`min-w-0`', 'អនុញ្ញាតឲ្យប្រអប់អក្សររួមតូចជាងអត្ថបទរបស់វា'],
    ['`truncate`', 'កាត់អក្សរវែង ហើយដាក់ `…`'],
  ],
)}

លុប \`shrink-0\` ចេញពីរូបភាព ឬលុប \`min-w-0\` រួចមើលថាអ្វីខូច។ នេះជាវិធីល្អបំផុតដើម្បីយល់ថាវាសម្រាប់អ្វី។

## flex-wrap៖ ចុះជួរថ្មីពេលពេញ

ជាធម្មតា \`flex\` ខំច្របាច់កូនៗទាំងអស់ក្នុងជួរតែមួយ។ \`flex-wrap\` អនុញ្ញាតឲ្យវាចុះជួរថ្មី៖

${playTw(`
<div class="flex flex-wrap gap-2 p-4 text-slate-900">
  <span class="rounded-full bg-indigo-200 px-4 py-1">គណិតវិទ្យា</span>
  <span class="rounded-full bg-sky-200 px-4 py-1">រូបវិទ្យា</span>
  <span class="rounded-full bg-green-200 px-4 py-1">គីមីវិទ្យា</span>
  <span class="rounded-full bg-amber-200 px-4 py-1">ជីវវិទ្យា</span>
  <span class="rounded-full bg-rose-200 px-4 py-1">ប្រវត្តិវិទ្យា</span>
  <span class="rounded-full bg-teal-200 px-4 py-1">ភូមិវិទ្យា</span>
</div>
`)}

លុប \`flex-wrap\` រួចមើល។ ស្លាកត្រូវច្របាច់ ហើយអក្សរខ្លះបាក់ជាពីរបន្ទាត់ ឬហួសពីអេក្រង់។

## កំហុសដែលជួបញឹកញាប់

- **ដាក់ \`justify-between\` តែភ្លេច \`flex\`** — \`justify\`, \`items\` និង \`flex-col\` ត្រូវការ \`flex\` លើធាតុដដែល។
- **ដាក់ \`flex\` លើកូន** — វាប៉ះពាល់តែកូនរបស់ធាតុនោះ មិនមែនបងប្អូនវាទេ។
- **\`items-center\` មើលទៅមិនធ្វើអ្វី** — មេមិនមានកម្ពស់លើស។ បន្ថែម \`h-40\` ដើម្បីសាក។
- **\`flex-col\` ហើយច្រឡំទិស** — ពេលជាជួរឈរ \`justify\` តម្រឹមពីលើចុះក្រោម ហើយ \`items\` តម្រឹមឆ្វេងស្ដាំ។
`,
  task: `
បង្កើតផ្នែកខាងលើនៃកម្មវិធីសៀវភៅ៖

1. លើ \`header\`៖ ធ្វើជាជួរដេក តម្រឹមកណ្ដាលបញ្ឈរ រុញកូនទាំងពីរទៅសងខាង ហើយមាន \`p-4\`។
2. លើ \`div\` ទីមួយ៖ ធ្វើជាជួរដេក តម្រឹមកណ្ដាលបញ្ឈរ គម្លាត 12px រវាងរូបភាព និងឈ្មោះ។
3. លើ \`img\`៖ ទំហំ 40px ទាំងពីរ មូល មាន \`object-cover\`។
4. លើ \`ul\`៖ ធ្វើជាជួរដេក ចុះជួរថ្មីបាន គម្លាត 8px និង \`p-4\`។

${playTw(`
<header class="bg-indigo-700 text-white">
  <div>
    <img src="images/school.jpg" alt="ឡូហ្គោ">
    <p class="font-bold">បណ្ណាល័យខ្មែរ</p>
  </div>
  <a href="#" class="rounded-lg bg-white px-4 py-2 text-indigo-700">ចូល</a>
</header>
<ul class="text-slate-900">
  <li class="rounded-full bg-slate-200 px-4 py-1">រឿងព្រេង</li>
  <li class="rounded-full bg-slate-200 px-4 py-1">កំណាព្យ</li>
  <li class="rounded-full bg-slate-200 px-4 py-1">វិទ្យាសាស្ត្រ</li>
  <li class="rounded-full bg-slate-200 px-4 py-1">ប្រវត្តិសាស្ត្រ</li>
  <li class="rounded-full bg-slate-200 px-4 py-1">ម្ហូបខ្មែរ</li>
</ul>
`)}
`,
  answer: `
${playTw(`
<header class="flex items-center justify-between bg-indigo-700 p-4 text-white">
  <div class="flex items-center gap-3">
    <img src="images/school.jpg" alt="ឡូហ្គោ" class="size-10 rounded-full object-cover">
    <p class="font-bold">បណ្ណាល័យខ្មែរ</p>
  </div>
  <a href="#" class="rounded-lg bg-white px-4 py-2 text-indigo-700">ចូល</a>
</header>
<ul class="flex flex-wrap gap-2 p-4 text-slate-900">
  <li class="rounded-full bg-slate-200 px-4 py-1">រឿងព្រេង</li>
  <li class="rounded-full bg-slate-200 px-4 py-1">កំណាព្យ</li>
  <li class="rounded-full bg-slate-200 px-4 py-1">វិទ្យាសាស្ត្រ</li>
  <li class="rounded-full bg-slate-200 px-4 py-1">ប្រវត្តិសាស្ត្រ</li>
  <li class="rounded-full bg-slate-200 px-4 py-1">ម្ហូបខ្មែរ</li>
</ul>
`)}

12 ÷ 4 = 3 ដូច្នេះ \`gap-3\`។ 40 ÷ 4 = 10 ដូច្នេះ \`size-10\`។ 8 ÷ 4 = 2 ដូច្នេះ \`gap-2\`។

តំណ «ចូល» មិនត្រូវការ \`inline-block\` ទេ ព្រោះកូនរបស់ \`flex\` ទទួលគម្លាតលើក្រោមបានត្រឹមត្រូវស្រាប់។
`,
  keyPoints: [
    '`flex` ដាក់លើមេ ហើយកូនៗឈរជាជួរដេក។ `flex-col` ធ្វើជាជួរឈរ។',
    '`gap-4` ដាក់គម្លាត 16px រវាងកូនៗ។',
    'ក្នុងជួរដេក `justify-…` តម្រឹមឆ្វេងស្ដាំ ហើយ `items-…` តម្រឹមលើក្រោម។',
    '`flex-1` លើកូន ឲ្យវាយកកន្លែងនៅសល់ ហើយ `shrink-0` ការពារកុំឲ្យរួមតូច។',
    '`flex-wrap` ឲ្យធាតុចុះជួរថ្មី ពេលអេក្រង់តូច។',
  ],
  questions: [
    mc(
      'ចង់ឲ្យប្រអប់បីឈរជាជួរដេក តើដាក់ `flex` នៅណា?',
      [
        ['លើធាតុមេដែលព័ទ្ធប្រអប់ទាំងបី', true],
        ['លើប្រអប់ទីមួយតែមួយ', false],
        ['លើប្រអប់ចុងក្រោយតែមួយ', false],
        ['ក្នុង `head` របស់ទំព័រ', false],
      ],
      '`flex` ប៉ះពាល់កូនផ្ទាល់របស់ធាតុដែលមាន class នោះ។',
    ),
    mc(
      'ម៉ឺនុយមានឡូហ្គោនៅឆ្វេងបំផុត និងតំណនៅស្ដាំបំផុត។ ប្រើគូណា?',
      [
        ['`flex justify-between`', true],
        ['`flex justify-center`', false],
        ['`flex flex-col`', false],
        ['`flex items-end`', false],
      ],
      '`justify-between` ដាក់កន្លែងនៅសល់រវាងកូនៗ។',
    ),
    mc(
      'រូបភាពខ្ពស់ និងឈ្មោះខ្លីនៅក្នុងជួរដេកតែមួយ។ class ណាធ្វើឲ្យឈ្មោះនៅកណ្ដាលបញ្ឈរ?',
      [
        ['`items-center`', true],
        ['`text-center`', false],
        ['`justify-center`', false],
        ['`mx-auto`', false],
      ],
      'ក្នុងជួរដេក `items-…` តម្រឹមពីលើចុះក្រោម។',
    ),
    mc(
      '`gap-6` ដាក់គម្លាតប៉ុន្មាន px រវាងកូនៗ?',
      [
        ['24px', true],
        ['6px', false],
        ['12px', false],
        ['60px', false],
      ],
      '6 × 4 = 24។ `gap` ប្រើមាត្រដ្ឋានដូច `p` និង `m`។',
    ),
    mc(
      'ស្លាកមានច្រើន ហើយហួសពីអេក្រង់ទូរស័ព្ទ។ បន្ថែម class ណាលើមេ?',
      [
        ['`flex-wrap`', true],
        ['`flex-1`', false],
        ['`shrink-0`', false],
        ['`justify-end`', false],
      ],
      '`flex-wrap` ឲ្យធាតុដែលគ្មានកន្លែងចុះទៅជួរបន្ទាប់។',
    ),
    mc(
      '`flex-1` លើកូនមួយធ្វើអ្វី?',
      [
        ['ឲ្យវារីកយកកន្លែងដែលនៅសល់ក្នុងជួរ', true],
        ['ឲ្យវាមានទទឹង 1px', false],
        ['ឲ្យវាទៅនៅទីមួយ', false],
        ['ឲ្យវាបាត់', false],
      ],
      'បើកូនតែមួយមាន `flex-1` វាយកកន្លែងនៅសល់ទាំងអស់។',
    ),
    trueFalse(
      '`justify-between` ដំណើរការ ទោះបីធាតុនោះគ្មាន `flex` ក៏ដោយ។',
      false,
      'លើប្រអប់ធម្មតា វាមិនធ្វើអ្វីទេ។ ត្រូវមាន `flex` លើធាតុដដែល។',
    ),
    trueFalse(
      'ធាតុមួយអាចជាកូនរបស់ `flex` ហើយជា `flex` ដោយខ្លួនវាផង។',
      true,
      'ម៉ឺនុយប្រើវិធីនេះ៖ `nav` ជា `flex` ហើយ `ul` ខាងក្នុងក៏ជា `flex`។',
    ),
    trueFalse(
      'ជាមួយ `flex-col` កូនៗតម្រៀបពីលើចុះក្រោម ហើយ `gap` នៅតែដំណើរការ។',
      true,
      '`gap` ដំណើរការទាំងជួរដេក និងជួរឈរ។',
    ),
    fillBlank(
      'បំពេញពាក្យ៖ `flex h-40 items-center justify-____` ដាក់កូននៅចំកណ្ដាលទាំងពីរទិស។',
      ['center'],
      '`items-center` កណ្ដាលបញ្ឈរ ហើយ `justify-center` កណ្ដាលផ្ដេក។',
    ),
  ],
});
