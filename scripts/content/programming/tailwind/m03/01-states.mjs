import {
  fillBlank,
  lesson,
  mc,
  playTw,
  table,
  trueFalse,
} from '../helpers.mjs';

export const TAILWIND_STATES = lesson({
  title: 'ប៊ូតុង តំណ និងទម្រង់ដែលឆ្លើយតប',
  slug: 'tailwind-states',
  minutes: 50,
  objectives: [
    'ប្ដូររូបរាងប៊ូតុងដោយ `hover:`, `active:` និង `disabled:`។',
    'បង្ហាញកន្លែងដែលកំពុងជ្រើសដោយ `focus-visible:` សម្រាប់អ្នកប្រើ keyboard។',
    'តុបតែងប្រអប់បញ្ចូលព័ត៌មាន និងស្លាករបស់វា។',
    'បង្ហាញពណ៌ក្រហម ពេលព័ត៌មានមិនត្រឹមត្រូវ។',
  ],
  body: `
## ប៊ូតុងដែលឆ្លើយតប

ប៊ូតុងល្អប្រាប់អ្នកប្រើថា «ខ្ញុំចុចបាន» និង «ខ្ញុំបានទទួលការចុចរបស់អ្នក»។

ក្នុងវគ្គ CSS អ្នកប្រើ \`:hover\`។ ក្នុង Tailwind អ្នកដាក់ \`hover:\` នៅខាងមុខ class ដូចដែលអ្នកធ្លាប់ដាក់ \`md:\`៖

${playTw(`
<div class="p-6">
  <button class="rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-800">
    ចុះឈ្មោះ
  </button>
</div>
`)}

បើអ្នកប្រើកុំព្យូទ័រ ដាក់ mouse លើប៊ូតុង។ បន្ទាប់មកចុច \`hover:bg-blue-800\` ក្នុងបញ្ជី class ដើម្បីមើល CSS របស់វា។

អានវាដូចប្រយោគ៖ «ពេលដាក់ mouse លើ ប្រើ \`bg-blue-800\`»។

> លើទូរស័ព្ទគ្មាន mouse ទេ ដូច្នេះ \`hover:\` មិនដំណើរការ។ កុំដាក់ព័ត៌មានសំខាន់ឲ្យឃើញតែពេល hover។

## ពេលកំពុងចុច៖ active

\`active:\` ដំណើរការពេលម្រាមដៃ ឬ mouse កំពុងចុច។ វាដំណើរការ **លើទូរស័ព្ទផង**៖

${playTw(`
<div class="flex flex-wrap gap-4 p-6">
  <button class="rounded-lg bg-emerald-700 px-6 py-3 text-white hover:bg-emerald-800 active:scale-95">
    បន្ថែមទៅកន្ត្រក
  </button>
  <button class="rounded-lg border border-slate-400 bg-white px-6 py-3 text-slate-900 hover:bg-slate-100 active:bg-slate-300">
    បោះបង់
  </button>
</div>
`)}

ចុចប៊ូតុងទីមួយឲ្យជាប់។ \`active:scale-95\` បង្រួមវាមកនៅ 95% ដូចប៊ូតុងពិតដែលចុះពេលចុច។

## ពេលប្រើមិនបាន៖ disabled

ប៊ូតុងដែលមាន attribute \`disabled\` ចុចមិនបាន។ បង្ហាញវាឲ្យច្បាស់៖

${playTw(`
<div class="flex flex-wrap gap-4 p-6">
  <button class="rounded-lg bg-blue-600 px-6 py-3 text-white disabled:cursor-not-allowed disabled:opacity-50">
    បង់ប្រាក់
  </button>
  <button disabled class="rounded-lg bg-blue-600 px-6 py-3 text-white disabled:cursor-not-allowed disabled:opacity-50">
    បង់ប្រាក់
  </button>
</div>
`)}

ប៊ូតុងទាំងពីរមាន class **ដូចគ្នាបេះបិទ**។ តែទីពីរមាន \`disabled\` ដូច្នេះវាស្រាល។ ក្នុង JavaScript អ្នកសរសេរ \`button.disabled = true\` ហើយរូបរាងប្ដូរដោយឯកឯង។

## focus-visible៖ សម្រាប់អ្នកប្រើ keyboard

មនុស្សខ្លះមិនប្រើ mouse ទេ។ គេចុចគ្រាប់ចុច **Tab** ដើម្បីទៅពីតំណមួយទៅតំណមួយ។ គេត្រូវឃើញថាខ្លួននៅណា៖

${playTw(`
<nav class="flex flex-wrap gap-4 bg-white p-6 text-slate-900">
  <a href="#" class="rounded px-3 py-2 underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">មេរៀន</a>
  <a href="#" class="rounded px-3 py-2 underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">តេស្ត</a>
  <a href="#" class="rounded px-3 py-2 underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">ជំនួយ</a>
</nav>
`)}

ចុចលើផ្ទៃសក្នុងលទ្ធផល រួចចុច **Tab** ម្ដងៗ។ ស៊ុមខៀវរំកិលពីតំណមួយទៅតំណមួយ។

${table(
  ['Class', 'ការងារ'],
  [
    ['`outline-2`', 'ស៊ុមខាងក្រៅកម្រាស់ 2px'],
    ['`outline-offset-2`', 'ឃ្លាត 2px ពីធាតុ'],
    ['`outline-blue-600`', 'ពណ៌ស៊ុម'],
  ],
)}

\`outline\` មិនរុញធាតុដទៃទេ ដូច្នេះទំព័រមិនលោត។

## តុបតែងទម្រង់

Preflight លុបស៊ុមរបស់ប្រអប់បញ្ចូលព័ត៌មាន។ បើអ្នកមិនបន្ថែមស៊ុមវិញ អ្នកប្រើមិនដឹងថាវាយនៅណា!

### ឧទាហរណ៍៖ ទម្រង់ចុះឈ្មោះ

${playTw(`
<form action="thanks.html" class="mx-auto max-w-sm space-y-4 bg-white p-6 text-slate-900 scheme-light">
  <div>
    <label for="name" class="mb-1 block font-bold">ឈ្មោះ</label>
    <input id="name" name="name" placeholder="ឧ. សុខ ដារ៉ា" class="w-full rounded-lg border border-slate-400 px-4 py-2 placeholder:text-slate-500 focus:border-blue-600 focus:outline-2 focus:outline-blue-600">
  </div>
  <div>
    <label for="grade" class="mb-1 block font-bold">ថ្នាក់</label>
    <select id="grade" name="grade" class="w-full rounded-lg border border-slate-400 bg-white px-4 py-2 focus:border-blue-600 focus:outline-2 focus:outline-blue-600">
      <option>ថ្នាក់ទី 10</option>
      <option>ថ្នាក់ទី 11</option>
      <option>ថ្នាក់ទី 12</option>
    </select>
  </div>
  <label class="flex items-center gap-3">
    <input type="checkbox" name="news" class="size-5 accent-blue-600">
    ផ្ញើព័ត៌មានថ្មីឲ្យខ្ញុំ
  </label>
  <button class="w-full rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-800">ចុះឈ្មោះ</button>
</form>
`)}

${table(
  ['Class', 'ការងារ'],
  [
    ['`w-full`', 'ប្រអប់ពេញទទឹង ងាយចុចលើទូរស័ព្ទ'],
    ['`placeholder:text-slate-500`', 'ពណ៌អក្សរគំរូក្នុងប្រអប់'],
    ['`focus:border-blue-600`', 'ស៊ុមខៀវពេលកំពុងវាយ'],
    ['`accent-blue-600`', 'ពណ៌របស់ប្រអប់ធីក'],
    ['`size-5`', 'ប្រអប់ធីកទំហំ 20px'],
    [
      '`scheme-light`',
      'ឲ្យ browser គូរប្រអប់ធីក និងព្រួញជាពណ៌ភ្លឺ ទោះឧបករណ៍ប្រើផ្ទៃងងឹត',
    ],
  ],
)}

ប្រអប់អត្ថបទប្រើ \`focus:\`។ ប៊ូតុង និងតំណប្រើ \`focus-visible:\` ដើម្បីកុំឲ្យស៊ុមលេចពេលគ្រាន់តែចុចដោយ mouse។

## ពេលវាយខុស

Browser ដឹងថា \`type="email"\` ត្រូវមាន \`@\`។ \`user-invalid:\` ដំណើរការពេលព័ត៌មានខុស **ក្រោយពេលអ្នកប្រើបានវាយរួច**៖

${playTw(`
<form action="thanks.html" class="mx-auto max-w-sm bg-white p-6 text-slate-900">
  <label for="email" class="mb-1 block font-bold">អ៊ីមែល</label>
  <input id="email" name="email" type="email" required class="peer w-full rounded-lg border-2 border-slate-400 px-4 py-2 user-invalid:border-red-600">
  <p class="mt-1 hidden text-red-700 peer-user-invalid:block">សូមសរសេរអ៊ីមែលពេញ ដូចជា dara@example.com</p>
  <button class="mt-4 rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-800">បន្ត</button>
</form>
`)}

វាយ \`dara\` រួចចុចនៅខាងក្រៅប្រអប់។ ស៊ុមក្លាយជាក្រហម ហើយសារលេចឡើង។ បន្ទាប់មកវាយអ៊ីមែលពេញ។ វាបាត់វិញ។

តើ \`p\` ដឹងដោយរបៀបណាថាប្រអប់ខុស?

1. ដាក់ \`peer\` លើប្រអប់។ វាជាស្លាកសម្គាល់ មិនមានរូបរាងទេ។
2. ដាក់ \`peer-user-invalid:block\` លើ \`p\` ដែលនៅ **ក្រោយ** ប្រអប់ ក្នុងមេតែមួយ។

កុំប្រើតែពណ៌ក្រហមដើម្បីប្រាប់កំហុស។ អ្នកមើលពណ៌មិនច្បាស់ត្រូវការ **សារជាអក្សរ** ផង។

## កំហុសដែលជួបញឹកញាប់

- **\`bg-blue-800:hover\`** — បញ្ច្រាស។ Tailwind ដាក់ស្ថានភាពនៅខាងមុខ៖ \`hover:bg-blue-800\`។
- **\`hover:\` ទទេ** — ត្រូវមាន class ជាប់ពីក្រោយ ដោយគ្មានដកឃ្លា។
- **លុបស៊ុម focus ចោល** — បើអ្នកលុប outline ត្រូវដាក់អ្វីផ្សេងដែលមើលឃើញជំនួស។
- **គ្មាន \`label\`** — អក្សរគំរូក្នុងប្រអប់បាត់ពេលវាយ។ ដាក់ \`label\` ជានិច្ច។
`,
  task: `
បញ្ចប់ទម្រង់ផ្ញើសារនេះ៖

1. លើ \`textarea\`៖ ទទឹងពេញ ជ្រុង \`rounded-lg\` ស៊ុមពណ៌ \`slate-400\` និងគម្លាត \`p-3\`។
2. លើ \`textarea\`៖ ពេល focus ស៊ុមប្ដូរជា \`teal-700\` ហើយមាន outline 2px ពណ៌ដដែល។
3. លើប៊ូតុង «ផ្ញើ»៖ ពេល hover ងងឹតជាងមុន (\`teal-900\`) ហើយពេលចុច បង្រួមមក 95%។
4. លើប៊ូតុងទាំងពីរ៖ ពេល \`disabled\` ស្រាលពាក់កណ្ដាល (\`opacity-50\`)។

${playTw(`
<form action="thanks.html" class="mx-auto max-w-sm space-y-4 bg-white p-6 text-slate-900">
  <label for="message" class="block font-bold">សាររបស់អ្នក</label>
  <textarea id="message" name="message" rows="3"></textarea>
  <div class="flex gap-3">
    <button class="rounded-lg bg-teal-700 px-6 py-3 text-white">ផ្ញើ</button>
    <button disabled class="rounded-lg bg-slate-200 px-6 py-3">លុប</button>
  </div>
</form>
`)}
`,
  answer: `
${playTw(`
<form action="thanks.html" class="mx-auto max-w-sm space-y-4 bg-white p-6 text-slate-900">
  <label for="message" class="block font-bold">សាររបស់អ្នក</label>
  <textarea id="message" name="message" rows="3" class="w-full rounded-lg border border-slate-400 p-3 focus:border-teal-700 focus:outline-2 focus:outline-teal-700"></textarea>
  <div class="flex gap-3">
    <button class="rounded-lg bg-teal-700 px-6 py-3 text-white hover:bg-teal-900 active:scale-95 disabled:opacity-50">ផ្ញើ</button>
    <button disabled class="rounded-lg bg-slate-200 px-6 py-3 disabled:opacity-50">លុប</button>
  </div>
</form>
`)}

ប៊ូតុង «ផ្ញើ» មាន \`disabled:opacity-50\` ដែរ ទោះវាមិនទាន់ \`disabled\`។ វារង់ចាំរួចជាស្រេច សម្រាប់ពេលដែល JavaScript បិទវា។
`,
  keyPoints: [
    'ដាក់ស្ថានភាពនៅខាងមុខ class៖ `hover:bg-blue-800`។',
    '`active:` ដំណើរការលើទូរស័ព្ទ តែ `hover:` ត្រូវការ mouse។',
    '`focus-visible:` បង្ហាញអ្នកប្រើ keyboard ថាខ្លួននៅណា។ កុំលុបវា។',
    'Preflight លុបស៊ុមប្រអប់ ដូច្នេះត្រូវដាក់ `border` និងពណ៌វិញ។',
    '`user-invalid:` បង្ហាញកំហុសក្រោយអ្នកប្រើវាយរួច ហើយត្រូវមានសារជាអក្សរផង។',
  ],
  questions: [
    mc(
      'class ណាប្ដូរផ្ទៃប៊ូតុងពេលដាក់ mouse លើ?',
      [
        ['`hover:bg-blue-800`', true],
        ['`bg-blue-800:hover`', false],
        ['`hover-bg-blue-800`', false],
        ['`hover: bg-blue-800`', false],
      ],
      'ស្ថានភាពនៅខាងមុខ បន្ទាប់មក `:` ហើយគ្មានដកឃ្លា។',
    ),
    mc(
      'អ្នកចង់ឲ្យប៊ូតុងឆ្លើយតបពេលចុចលើទូរស័ព្ទ។ ប្រើអ្វី?',
      [
        ['`active:scale-95`', true],
        ['`hover:scale-95`', false],
        ['`md:scale-95`', false],
        ['`disabled:scale-95`', false],
      ],
      '`active:` ដំណើរការពេលកំពុងចុច ទាំង mouse និងម្រាមដៃ។',
    ),
    mc(
      '`disabled:opacity-50` មានប្រសិទ្ធភាពនៅពេលណា?',
      [
        ['ពេលធាតុមាន attribute `disabled`', true],
        ['ពេលទំព័រទើបបើក', false],
        ['ពេលដាក់ mouse លើ', false],
        ['ពេលអេក្រង់តូច', false],
      ],
      'បើគ្មាន `disabled` ទេ class នេះរង់ចាំដោយមិនធ្វើអ្វី។',
    ),
    mc(
      'ហេតុអ្វី `focus-visible:` សំខាន់លើតំណ?',
      [
        ['អ្នកប្រើ keyboard ត្រូវឃើញថាខ្លួននៅតំណណា', true],
        ['វាធ្វើឲ្យតំណបើកលឿន', false],
        ['វាធ្វើឲ្យតំណដំណើរការលើទូរស័ព្ទ', false],
        ['វាលុបបន្ទាត់ក្រោមតំណ', false],
      ],
      'ចុច Tab ដើម្បីសាកទំព័ររបស់អ្នកដោយមិនប្រើ mouse។',
    ),
    mc(
      'អ្នកដាក់ `input` ក្នុងទំព័រ Tailwind តែមើលមិនឃើញស៊ុម។ ហេតុអ្វី?',
      [
        ['Preflight លុបស៊ុមដើម ដូច្នេះត្រូវដាក់ `border`', true],
        ['`input` ប្រើមិនបានជាមួយ Tailwind', false],
        ['ត្រូវដាក់ `hover:` ជាមុន', false],
        ['ត្រូវដាក់ `disabled`', false],
      ],
      'បន្ថែម `border border-slate-400` ដើម្បីឲ្យប្រអប់មើលឃើញ។',
    ),
    mc(
      'class ណាប្ដូរពណ៌របស់ប្រអប់ធីក?',
      [
        ['`accent-blue-600`', true],
        ['`placeholder:text-blue-600`', false],
        ['`outline-offset-2`', false],
        ['`shadow-md`', false],
      ],
      '`accent-…` ប្ដូរពណ៌ប្រអប់ធីក និងប៊ូតុងមូលសម្រាប់ជ្រើសរើស។',
    ),
    trueFalse(
      'អ្នកប្រើទូរស័ព្ទអាចឃើញព័ត៌មានដែលលេចតែពេល `hover:` ដូចអ្នកប្រើកុំព្យូទ័រ។',
      false,
      'ទូរស័ព្ទគ្មាន mouse ទេ។ ព័ត៌មានសំខាន់ត្រូវឃើញជានិច្ច។',
    ),
    trueFalse(
      '`user-invalid:` មិនបង្ហាញពណ៌ក្រហមភ្លាមពេលទំព័រទើបបើក។',
      true,
      'វារង់ចាំរហូតដល់អ្នកប្រើបានវាយ ឬព្យាយាមផ្ញើ។',
    ),
    trueFalse(
      'ពណ៌ក្រហមតែមួយមុខគ្រប់គ្រាន់ដើម្បីប្រាប់កំហុសគ្រប់គ្នា។',
      false,
      'អ្នកខ្លះមើលពណ៌មិនច្បាស់។ ត្រូវមានសារជាអក្សរផង។',
    ),
    fillBlank(
      'បំពេញពាក្យ៖ `____:border-blue-600` ប្ដូរស៊ុមប្រអប់អត្ថបទពេលកំពុងវាយក្នុងវា។',
      ['focus'],
      '`focus:` ដំណើរការពេលប្រអប់ត្រូវបានជ្រើស។',
    ),
  ],
});
