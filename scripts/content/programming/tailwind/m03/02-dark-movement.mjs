import {
  code,
  fillBlank,
  lesson,
  mc,
  playTw,
  table,
  trueFalse,
} from '../helpers.mjs';

export const TAILWIND_DARK_MOVEMENT = lesson({
  title: 'ផ្ទៃងងឹត និងចលនាស្រាលៗ',
  slug: 'tailwind-dark-movement',
  minutes: 55,
  objectives: [
    'បន្ថែមផ្ទៃងងឹតដោយ `dark:`។',
    'ធ្វើឲ្យការប្ដូររលូនដោយ `transition` និង `duration-…`។',
    'ប្ដូរកូន ពេលដាក់ mouse លើមេ ដោយ `group`។',
    'គោរពអ្នកដែលមិនចង់បានចលនា ដោយ `motion-reduce:`។',
  ],
  body: `
## dark៖ ទំព័រតែមួយ ពីរសម្លៀកបំពាក់

មនុស្សជាច្រើនប្រើផ្ទៃងងឹតពេលយប់។ ក្នុងវគ្គ CSS អ្នកត្រូវសរសេរ \`@media\` និងអថេរពណ៌។ ក្នុង Tailwind ដាក់ \`dark:\` នៅខាងមុខ៖

${playTw(`
<section class="bg-white p-6 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
  <h1 class="text-2xl leading-relaxed font-bold">សៀវភៅកំណត់ហេតុ</h1>
  <p class="leading-loose">ថ្ងៃនេះខ្ញុំរៀនធ្វើផ្ទៃងងឹត។</p>
</section>
`)}

ចុច **រូបព្រះអាទិត្យ ឬព្រះច័ន្ទ** ខាងលើកន្លែងសរសេរកូដ។ ផ្ទៃ និងអក្សរប្ដូរទាំងពីរ។

អានវា៖ «ផ្ទៃស។ ក្នុងផ្ទៃងងឹត ប្រើ \`slate-900\` វិញ»។

លើគេហទំព័រពិត \`dark:\` ដំណើរការតាម **ការកំណត់របស់ទូរស័ព្ទ ឬកុំព្យូទ័រ** ដោយឯកឯង។ កន្លែងសរសេរកូដនេះប្រើប៊ូតុងជំនួស ដើម្បីងាយសាក។

## គូពណ៌ដែលប្រើបាន

គន្លឹះ៖ **បញ្ច្រាសលេខ**។ លេខតូចក្នុងផ្ទៃភ្លឺ ក្លាយជាលេខធំក្នុងផ្ទៃងងឹត៖

${table(
  ['ផ្នែក', 'ផ្ទៃភ្លឺ', 'ផ្ទៃងងឹត'],
  [
    ['ផ្ទៃទំព័រ', '`bg-slate-100`', '`dark:bg-slate-950`'],
    ['ផ្ទៃកាត', '`bg-white`', '`dark:bg-slate-800`'],
    ['ចំណងជើង', '`text-slate-900`', '`dark:text-white`'],
    ['អត្ថបទ', '`text-slate-600`', '`dark:text-slate-300`'],
    ['ស៊ុម', '`border-slate-200`', '`dark:border-slate-700`'],
    ['តំណ', '`text-blue-700`', '`dark:text-blue-300`'],
  ],
)}

### ឧទាហរណ៍៖ កាតក្នុងពីរផ្ទៃ

${playTw(`
<div class="bg-slate-100 p-6 dark:bg-slate-950">
  <article class="mx-auto max-w-xs rounded-xl border border-slate-200 bg-white p-6 shadow-md dark:border-slate-700 dark:bg-slate-800">
    <h2 class="text-xl leading-relaxed font-bold text-slate-900 dark:text-white">មេរៀនគីមីវិទ្យា</h2>
    <p class="leading-loose text-slate-600 dark:text-slate-300">អាតូម និងម៉ូលេគុល</p>
    <a href="#" class="text-blue-700 underline dark:text-blue-300">បើកមេរៀន</a>
  </article>
</div>
`)}

ចុចប្ដូរផ្ទៃ រួចលុប \`dark:text-slate-300\`។ តើអត្ថបទនៅតែអានងាយទេ? ពិនិត្យ **អក្សរគ្រប់បន្ទាត់** ក្នុងផ្ទៃទាំងពីរជានិច្ច។

កាតនៅលើផ្ទៃងងឹតត្រូវ **ភ្លឺជាងផ្ទៃទំព័របន្តិច** ព្រោះស្រមោលស្ទើរតែមើលមិនឃើញក្នុងទីងងឹត។

## transition៖ ពីលោត ទៅរលូន

${playTw(`
<div class="flex flex-wrap gap-4 p-6">
  <button class="rounded-lg bg-indigo-700 px-6 py-3 text-white hover:bg-rose-700 active:bg-rose-700">លោត</button>
  <button class="rounded-lg bg-indigo-700 px-6 py-3 text-white transition duration-500 hover:bg-rose-700 active:bg-rose-700">រលូន</button>
</div>
`)}

ដាក់ mouse លើប៊ូតុងនីមួយៗ។ លើទូរស័ព្ទ ចុចឲ្យជាប់។

${table(
  ['Class', 'ការងារ'],
  [
    ['`transition`', 'ប្ដូររលូន៖ ពណ៌ ស្រមោល ទីតាំង ទំហំ និងភាពថ្លា'],
    ['`duration-200`', 'រយៈពេល 200ms (បើមិនដាក់ គឺ 150ms)'],
    ['`ease-out`', 'លឿនពេលចាប់ផ្ដើម យឺតពេលចប់'],
    ['`hover:-translate-y-1`', 'ឡើងលើ 4px ពេល hover'],
    ['`hover:scale-105`', 'ធំជាងមុន 5% ពេល hover'],
  ],
)}

\`transition\` ដាក់ **ដោយគ្មាន** \`hover:\` ដើម្បីឲ្យវារលូនទាំងពេលចូល និងពេលចេញ។ ប្រើ 150 ដល់ 300ms។ លើសពីនេះ ទំព័រហាក់ដូចជាយឺត។

## group៖ hover លើមេ ប្ដូរកូន

ចង់ឲ្យរូបភាពពង្រីក ពេលដាក់ mouse លើ **កន្លែងណាក៏បាន** ក្នុងកាត? ដាក់ \`group\` លើមេ ហើយ \`group-hover:\` លើកូន៖

${playTw(`
<div class="bg-slate-100 p-6 dark:bg-slate-950">
  <a href="#" class="group mx-auto block max-w-xs overflow-hidden rounded-xl bg-white shadow-md transition hover:shadow-xl dark:bg-slate-800">
    <div class="overflow-hidden">
      <img src="images/angkor-wat.jpg" alt="ប្រាសាទអង្គរវត្ត" class="aspect-video w-full object-cover transition duration-300 group-hover:scale-110">
    </div>
    <div class="p-4">
      <h2 class="text-lg leading-relaxed font-bold text-slate-900 group-hover:underline dark:text-white">អង្គរវត្ត</h2>
      <p class="leading-loose text-slate-600 dark:text-slate-300">មេរៀនប្រវត្តិវិទ្យា</p>
    </div>
  </a>
</div>
`)}

ដាក់ mouse លើពាក្យ «មេរៀនប្រវត្តិវិទ្យា»។ រូបភាពពង្រីក ហើយចំណងជើងមានបន្ទាត់ក្រោម ទោះអ្នកមិនប៉ះវាក៏ដោយ។

\`overflow-hidden\` ជុំវិញរូបភាព រក្សាវាឲ្យនៅក្នុងស៊ុម ពេលវាធំឡើង។

អ្នកស្គាល់ \`peer\` រួចហើយ៖ វាសម្រាប់ **បងប្អូន**។ \`group\` សម្រាប់ **មេ និងកូន**។

## ចលនាដែលមានស្រាប់

Tailwind មានចលនាខ្លះរួចជាស្រេច។ វាមានប្រយោជន៍ពេលកំពុងរង់ចាំទិន្នន័យ៖

${playTw(`
<div class="flex items-center gap-6 bg-white p-6 text-slate-900">
  <div class="size-10 animate-spin rounded-full border-4 border-slate-300 border-t-blue-600 motion-reduce:animate-none"></div>
  <div class="flex-1 animate-pulse space-y-3 motion-reduce:animate-none">
    <div class="h-4 w-1/2 rounded bg-slate-300"></div>
    <div class="h-4 rounded bg-slate-300"></div>
  </div>
</div>
`)}

- \`animate-spin\` បង្វិលរង្វង់។ រង្វង់មានផ្នែកខៀវតែខាងលើ ដោយ \`border-t-blue-600\`។
- \`animate-pulse\` ធ្វើឲ្យរូបរាងស្រាល រួចដិតវិញ។ ប្រអប់ប្រផេះជា «គ្រោង» នៃអត្ថបទដែលកំពុងមក។

ចាំមេរៀន \`fetch\` ទេ? បង្ហាញវាមុនពេលទិន្នន័យមក រួចលាក់វាពេលទិន្នន័យមកដល់។

## motion-reduce៖ គោរពអ្នកប្រើ

ចលនាធ្វើឲ្យមនុស្សខ្លះវិលមុខ។ គេអាចបិទចលនាក្នុងការកំណត់ទូរស័ព្ទ។ \`motion-reduce:\` គោរពការជ្រើសរើសនោះ៖

${table(
  ['ប្រើជាមួយ', 'បន្ថែម'],
  [
    ['`animate-spin`', '`motion-reduce:animate-none`'],
    ['`transition`', '`motion-reduce:transition-none`'],
    ['`hover:scale-110`', '`motion-reduce:hover:scale-100`'],
  ],
)}

ការប្ដូរពណ៌រលូនមិនមែនជាបញ្ហាទេ។ គិតពីវាជាពិសេសសម្រាប់អ្វីដែល **ផ្លាស់ទី បង្វិល ឬពង្រីក**។

## បន្ថែម៖ ប៊ូតុងប្ដូរផ្ទៃលើគេហទំព័រពិត

ចង់ឲ្យអ្នកប្រើជ្រើសដោយខ្លួនឯង? ប្រាប់ Tailwind ថា \`dark:\` ដំណើរការពេលមាន class \`dark\` លើ \`html\`។ ដាក់បន្ទាត់នេះក្នុង CSS របស់ Tailwind៖

${code(
  `
@custom-variant dark (&:where(.dark, .dark *));
`,
  'css',
)}

រួចឲ្យ JavaScript ដាក់ ឬដក class នោះ៖

${code(
  `
const button = document.querySelector("#theme-button");

button.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");
});
`,
  'js',
)}

\`document.documentElement\` គឺធាតុ \`html\`។ មេរៀនបន្ទាប់ប្រាប់ថា CSS របស់ Tailwind សរសេរនៅណា។

## កំហុសដែលជួបញឹកញាប់

- **ប្ដូរតែផ្ទៃ** — \`dark:bg-slate-900\` ដោយគ្មានពណ៌អក្សរ ធ្វើឲ្យអក្សរខ្មៅលើផ្ទៃខ្មៅ។
- **\`hover:transition\`** — ធ្វើឲ្យរលូនតែពេលចូល។ សរសេរ \`transition\` ធម្មតា។
- **ភ្លេច \`group\` លើមេ** — \`group-hover:\` មិនធ្វើអ្វីទេ បើគ្មានវា។
- **អ្វីៗរើទាំងអស់** — បើគ្រប់យ៉ាងរើ អ្នកអានមិនដឹងត្រូវមើលអ្វី។
`,
  task: `
ធ្វើឲ្យកាតព្រឹត្តិការណ៍នេះមើលទៅពេញលេញ៖

1. លើ \`div\` ខាងក្រៅ៖ ផ្ទៃងងឹតជា \`slate-950\`។
2. លើ \`a\`៖ ផ្ទៃងងឹតជា \`slate-800\` មាន \`transition\` ឡើងលើ 4px និងស្រមោល \`shadow-xl\` ពេល hover។
3. លើ \`a\`៖ បន្ថែម \`group\` និង \`motion-reduce:transition-none\`។
4. លើ \`h2\`៖ អក្សរសក្នុងផ្ទៃងងឹត និងមានបន្ទាត់ក្រោមពេល hover លើកាត។
5. លើ \`p\`៖ អក្សរ \`slate-300\` ក្នុងផ្ទៃងងឹត។

ពិនិត្យទាំងផ្ទៃភ្លឺ និងផ្ទៃងងឹត។

${playTw(`
<div class="bg-slate-100 p-6">
  <a href="#" class="mx-auto block max-w-xs rounded-xl bg-white p-6 shadow-md">
    <h2 class="text-xl leading-relaxed font-bold text-slate-900">បុណ្យអុំទូក</h2>
    <p class="leading-loose text-slate-600">ខែវិច្ឆិកា នៅមុខព្រះបរមរាជវាំង</p>
  </a>
</div>
`)}
`,
  answer: `
${playTw(`
<div class="bg-slate-100 p-6 dark:bg-slate-950">
  <a href="#" class="group mx-auto block max-w-xs rounded-xl bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl motion-reduce:transition-none dark:bg-slate-800">
    <h2 class="text-xl leading-relaxed font-bold text-slate-900 group-hover:underline dark:text-white">បុណ្យអុំទូក</h2>
    <p class="leading-loose text-slate-600 dark:text-slate-300">ខែវិច្ឆិកា នៅមុខព្រះបរមរាជវាំង</p>
  </a>
</div>
`)}

លំដាប់ class មិនសំខាន់ទេ។ តែអ្នកភាគច្រើនដាក់ \`hover:\` និង \`dark:\` នៅចុងក្រោយ ដើម្បីងាយអាន។
`,
  keyPoints: [
    '`dark:` ដំណើរការពេលអ្នកប្រើជ្រើសផ្ទៃងងឹត។ ប្ដូរទាំងផ្ទៃ និងអក្សរ។',
    '`transition` ធ្វើឲ្យការប្ដូររលូន ហើយដាក់វាដោយគ្មាន `hover:`។',
    '`group` លើមេ និង `group-hover:` លើកូន ធ្វើឲ្យកូនឆ្លើយតបនឹងមេ។',
    '`animate-spin` និង `animate-pulse` សម្រាប់ពេលរង់ចាំទិន្នន័យ។',
    '`motion-reduce:` គោរពអ្នកដែលបិទចលនាក្នុងឧបករណ៍។',
  ],
  questions: [
    mc(
      'លើគេហទំព័រពិត តើ `dark:` ដំណើរការពេលណា បើអ្នកមិនបានកែអ្វី?',
      [
        ['ពេលឧបករណ៍របស់អ្នកប្រើកំណត់ផ្ទៃងងឹត', true],
        ['ពេលម៉ោងលើសប្រាំមួយល្ងាច', false],
        ['ពេលអេក្រង់តូច', false],
        ['ពេលដាក់ mouse លើទំព័រ', false],
      ],
      'Tailwind អានការកំណត់របស់ទូរស័ព្ទ ឬកុំព្យូទ័រ។',
    ),
    mc(
      'ធាតុមាន `bg-white text-slate-900 dark:bg-slate-900`។ តើមានបញ្ហាអ្វីក្នុងផ្ទៃងងឹត?',
      [
        ['អក្សរងងឹតនៅលើផ្ទៃងងឹត អានមិនឃើញ', true],
        ['ផ្ទៃនៅតែស', false],
        ['អក្សរធំពេក', false],
        ['គ្មានបញ្ហាទេ', false],
      ],
      'ត្រូវបន្ថែមពណ៌អក្សរ ដូចជា `dark:text-slate-100`។',
    ),
    mc(
      'class ណាកំណត់ថាការប្ដូរចំណាយពេល 300ms?',
      [
        ['`duration-300`', true],
        ['`transition-300`', false],
        ['`animate-300`', false],
        ['`ease-300`', false],
      ],
      'ប្រើវាជាមួយ `transition`។ លេខគិតជា ms។',
    ),
    mc(
      'អ្នកប្រើ `group-hover:underline` លើចំណងជើង តែវាមិនដំណើរការ។ ពិនិត្យអ្វីមុនគេ?',
      [
        ['មេមាន class `group` ឬអត់', true],
        ['ចំណងជើងជា `h1` ឬអត់', false],
        ['មាន `dark:` ឬអត់', false],
        ['រូបភាពមាន `alt` ឬអត់', false],
      ],
      '`group-hover:` ស្វែងរកមេដែលមាន `group`។',
    ),
    mc(
      'កំពុងរង់ចាំទិន្នន័យពី `fetch`។ class ណាបង្វិលរង្វង់រង់ចាំ?',
      [
        ['`animate-spin`', true],
        ['`duration-500`', false],
        ['`hover:scale-105`', false],
        ['`ease-out`', false],
      ],
      '`animate-spin` បង្វិលធាតុមិនឈប់ រហូតដល់អ្នកលាក់វា។',
    ),
    mc(
      'ហេតុអ្វីដាក់ `overflow-hidden` លើប្រអប់ដែលព័ទ្ធរូបភាពមាន `group-hover:scale-110`?',
      [
        ['ដើម្បីកុំឲ្យរូបភាពធំហួសចេញពីស៊ុម', true],
        ['ដើម្បីឲ្យរូបភាពបង្វិល', false],
        ['ដើម្បីបិទផ្ទៃងងឹត', false],
        ['ដើម្បីឲ្យទំព័របើកលឿន', false],
      ],
      'ផ្នែកដែលធំលើសត្រូវបានកាត់ ដូច្នេះកាតនៅដដែល។',
    ),
    trueFalse(
      'គួរសរសេរ `hover:transition` ដើម្បីឲ្យប៊ូតុងរលូនទាំងពេលចូល និងចេញ។',
      false,
      'សរសេរ `transition` ដោយគ្មាន `hover:` ទើបរលូនទាំងពីរ។',
    ),
    trueFalse(
      '`motion-reduce:animate-none` បិទចលនាសម្រាប់អ្នកដែលសុំកាត់បន្ថយចលនាក្នុងឧបករណ៍។',
      true,
      'អ្នកដទៃនៅតែឃើញចលនាធម្មតា។',
    ),
    trueFalse(
      'ក្នុងផ្ទៃងងឹត កាតគួរភ្លឺជាងផ្ទៃទំព័របន្តិច។',
      true,
      'ស្រមោលមើលមិនសូវឃើញក្នុងទីងងឹត ដូច្នេះពណ៌ជួយញែកកាត។',
    ),
    fillBlank(
      'បំពេញពាក្យ៖ `____:bg-slate-900` ប្ដូរផ្ទៃពេលអ្នកប្រើជ្រើសផ្ទៃងងឹត។',
      ['dark'],
      'អ្នកអាចដាក់ `dark:` ខាងមុខ class ណាក៏បាន។',
    ),
  ],
});
