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

const KANTUMRUY = `
@font-face {
  font-family: "Kantumruy Pro";
  src: url("fonts/kantumruy-pro.woff2");
  font-weight: 100 700;
}
`.trim();

export const TAILWIND_OWN_THEME = lesson({
  title: 'ពណ៌ និងពុម្ពអក្សរផ្ទាល់ខ្លួន',
  slug: 'tailwind-own-theme',
  minutes: 55,
  objectives: [
    'បង្កើតពណ៌ផ្ទាល់ខ្លួនដោយ `@theme`។',
    'ប្រើពុម្ពអក្សរខ្មែររបស់អ្នកជាមួយ Tailwind។',
    'ប្រើតម្លៃផ្ទាល់ខ្លួនក្នុង `[ ]` តែពេលចាំបាច់។',
    'កាត់បន្ថយ class ដែលសរសេរដដែលៗ។',
  ],
  body: `
## ពណ៌របស់អ្នក មិនមែនពណ៌របស់គេ

បើគ្រប់គេហទំព័រប្រើ \`blue-600\` វាមើលទៅដូចគ្នាទាំងអស់។ សាលា ហាង ឬក្រុមរបស់អ្នកមានពណ៌ផ្ទាល់ខ្លួន។

ដាក់ពណ៌នោះក្នុង \`@theme\` ម្ដង រួចប្រើវាគ្រប់កន្លែង៖

${playTw(
  `
<div class="bg-cream p-6">
  <h1 class="text-2xl leading-relaxed font-bold text-brand">សាលាផ្កាឈូក</h1>
  <button class="mt-4 rounded-lg bg-brand px-6 py-3 text-white">ចុះឈ្មោះ</button>
</div>
`,
  `
@theme {
  --color-brand: #9d174d;
  --color-cream: #fdf6ec;
}
`,
)}

ចុចផ្ទាំង \`style.css\` ហើយប្ដូរ \`#9d174d\` ទៅ \`#0f766e\` រួចចុច **ដំណើរការ (Run)**។ ចំណងជើង **និង** ប៊ូតុងប្ដូរព្រមគ្នា។

## ឈ្មោះ បង្កើត class

អ្នកធ្លាប់ប្រើអថេរ CSS ហើយ។ \`@theme\` ជាអថេរពិសេស៖ Tailwind មើលឈ្មោះ រួច **បង្កើត class ថ្មីឲ្យ**៖

${table(
  ['ក្នុង @theme', 'class ដែលបាន'],
  [
    ['`--color-brand`', '`bg-brand`, `text-brand`, `border-brand`'],
    ['`--font-title`', '`font-title`'],
    ['`--radius-card`', '`rounded-card`'],
  ],
)}

ពាក្យដំបូងត្រូវតែត្រឹមត្រូវ៖ \`--color-\` សម្រាប់ពណ៌ \`--font-\` សម្រាប់ពុម្ពអក្សរ និង \`--radius-\` សម្រាប់ជ្រុងមូល។ ពាក្យខាងក្រោយ អ្នកជ្រើសដោយសេរី។

បុព្វបទដំណើរការដូចធម្មតា៖ \`hover:bg-brand-dark\` ឬ \`dark:text-brand\`។

> ដាក់ឈ្មោះតាម **តួនាទី** ដូចជា \`brand\` មិនមែនតាមពណ៌ ដូចជា \`pink\`។ ថ្ងៃណាមួយបើអ្នកប្ដូរទៅបៃតង ឈ្មោះ \`pink\` នឹងធ្វើឲ្យច្រឡំ។

## ពុម្ពអក្សរខ្មែររបស់អ្នក

អ្នកចាំ \`@font-face\` ពីវគ្គ CSS ទេ? វាដំណើរការដដែល។ បន្ទាប់មកប្រាប់ \`@theme\`៖

${playTw(
  `
<div class="space-y-3 bg-white p-6 text-slate-900">
  <p class="font-title text-3xl leading-relaxed font-bold">ព្រះវិហារ</p>
  <p class="leading-loose">អត្ថបទនេះប្រើពុម្ពធម្មតា ដើម្បីឲ្យអ្នកប្រៀបធៀប។</p>
</div>
`,
  `
${KANTUMRUY}

@theme {
  --font-title: "Kantumruy Pro", sans-serif;
}
`,
)}

ចង់ឲ្យ **ទំព័រទាំងមូល** ប្រើពុម្ពនោះ? ប្រើឈ្មោះ \`--font-sans\` ជំនួស \`--font-title\`។ វាជាពុម្ពដើមរបស់ Tailwind ដូច្នេះអ្នកមិនបាច់បន្ថែម class ទេ។

សាកវា៖ ប្ដូរ \`--font-title\` ទៅ \`--font-sans\` ហើយមើលអត្ថបទទីពីរ។

## តម្លៃផ្ទាល់ខ្លួនម្ដងគត់៖ [ ]

ពេលខ្លះអ្នកត្រូវការតម្លៃមួយតែម្ដង។ ដាក់វាក្នុង \`[ ]\`៖

${playTw(`
<div class="bg-white p-6 text-slate-900">
  <img src="images/logo.svg" alt="ឡូហ្គោ" class="w-[72px]">
  <p class="mt-4 rounded-lg bg-[#fef3c7] p-4">កំណត់ចំណាំពណ៌លឿងស្រាល</p>
</div>
`)}

ច្បាប់ងាយៗ៖

- ប្រើ **ម្ដង** → \`w-[72px]\` បាន។
- ប្រើ **ពីរដងឡើងទៅ** → ដាក់ក្នុង \`@theme\`។
- ជិតនឹងតម្លៃមានស្រាប់ ដូចជា \`p-[15px]\` → ប្រើ \`p-4\` វិញ។ គម្លាតស្មើៗគ្នាមើលទៅស្អាតជាង។

## បញ្ហា class ដដែលៗ

មើលប៊ូតុងបីនេះ៖

${code(
  `
<a class="rounded-lg bg-brand px-6 py-3 text-white hover:bg-brand-dark">មេរៀន</a>
<a class="rounded-lg bg-brand px-6 py-3 text-white hover:bg-brand-dark">តេស្ត</a>
<a class="rounded-lg bg-brand px-6 py-3 text-white hover:bg-brand-dark">ជំនួយ</a>
`,
  'html',
)}

បើចង់ប្ដូរជ្រុង អ្នកត្រូវកែបីកន្លែង។ មានដំណោះស្រាយបី។ **សាកតាមលំដាប់នេះ**៖

### 1. ដាក់ class លើមេ

បើកូនៗត្រូវការអ្វីដូចគ្នា ដូចជាពណ៌អក្សរ ឬទំហំ ដាក់វាលើមេតែម្ដង។ កូនទទួលមរតក។

### 2. ឲ្យ JavaScript សរសេរវា

បើទិន្នន័យជាបញ្ជី អ្នកសរសេរ class តែម្ដង ហើយ \`map\` ធ្វើឲ្យច្រើន៖

${code(
  `
const links = ["មេរៀន", "តេស្ត", "ជំនួយ"];

menu.innerHTML = links
  .map((name) => \`<a class="rounded-lg bg-brand px-6 py-3 text-white">\${name}</a>\`)
  .join("");
`,
  'js',
)}

វគ្គ React បន្ទាប់ប្រើគំនិតនេះឲ្យកាន់តែស្អាត។ វាជាហេតុផលដែលមនុស្សប្រើ Tailwind និង React ជាមួយគ្នា។

### 3. បង្កើត class ដោយ @apply

សម្រាប់អ្វីតូច ដែលប្រើគ្រប់ទំព័រ ដូចជាប៊ូតុង \`@apply\` ប្រមូល class ច្រើនមកជាឈ្មោះតែមួយ៖

${playTw(
  `
<div class="flex flex-wrap gap-3 bg-white p-6">
  <a href="#" class="btn">មេរៀន</a>
  <a href="#" class="btn">តេស្ត</a>
  <a href="#" class="btn bg-slate-700">ជំនួយ</a>
</div>
`,
  `
@theme {
  --color-brand: #0f766e;
  --color-brand-dark: #134e4a;
}

@layer components {
  .btn {
    @apply inline-block rounded-lg bg-brand px-6 py-3 text-white hover:bg-brand-dark;
  }
}
`,
)}

- កែ \`rounded-lg\` ទៅ \`rounded-full\` ក្នុង \`style.css\`។ ប៊ូតុងទាំងបីប្ដូរ។
- \`@layer components\` ប្រាប់ថា \`.btn\` ខ្សោយជាង class របស់ Tailwind។ ដូច្នេះ \`bg-slate-700\` នៅលើប៊ូតុងទីបីឈ្នះ។

> កុំប្រើ \`@apply\` គ្រប់កន្លែង។ បើអ្នកបង្កើតឈ្មោះសម្រាប់គ្រប់ធាតុ អ្នកត្រឡប់ទៅសរសេរ CSS ធម្មតាវិញ ហើយបាត់បង់ប្រយោជន៍របស់ Tailwind។

## សរសេរវានៅណាក្នុងឯកសារពិត?

ពេលប្រើ script របស់ Tailwind ក្នុង VS Code ដាក់ \`@theme\` និង \`@apply\` ក្នុង \`style\` ដែលមាន \`type\` ពិសេស៖

${playTw(`
<!DOCTYPE html>
<html lang="km">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>ហាងផ្កា</title>
  ${TAILWIND_SCRIPT}
  <style type="text/tailwindcss">
    @theme {
      --color-brand: #be185d;
    }
  </style>
</head>
<body class="bg-pink-50 p-6">
  <h1 class="text-3xl leading-relaxed font-bold text-brand">ហាងផ្កាម្លិះ</h1>
</body>
</html>
`)}

**ប្រយ័ត្ន៖** script នេះមិនអាន \`@theme\` ក្នុងឯកសារ \`style.css\` ដែលភ្ជាប់ដោយ \`link\` ទេ។ វាអានតែ \`style type="text/tailwindcss"\`។ ក្នុងមេរៀនចុងក្រោយ អ្នកនឹងដំឡើង Tailwind លើកុំព្យូទ័រ ហើយពេលនោះអ្នកអាចប្រើឯកសារ CSS ដាច់ដោយឡែក ដូចផ្ទាំង \`style.css\` ខាងលើ។

## កំហុសដែលជួបញឹកញាប់

- **\`--brand\` ជំនួស \`--color-brand\`** — Tailwind មិនដឹងថាវាជាពណ៌ ដូច្នេះ \`bg-brand\` មិនកើត។
- **ដាក់ \`@theme\` ក្នុង \`style\` ធម្មតា** — ត្រូវមាន \`type="text/tailwindcss"\`។
- **ប្រើ \`bg-[--color-brand]\`** — របៀបចាស់ដែលលែងដំណើរការ។ សរសេរ \`bg-brand\`។
- **ដកឃ្លាក្នុង \`[ ]\`** — class ត្រូវកាត់ជាពីរ។ ប្រើ \`_\` ជំនួស។
`,
  task: `
បង្កើតម៉ាកសម្រាប់ហាងនំមួយ៖

1. ក្នុង \`style.css\` បង្កើត \`@theme\` ដែលមាន \`--color-brand\` ជា \`#92400e\` និង \`--color-brand-dark\` ជា \`#451a03\`។
2. ដាក់ \`Kantumruy Pro\` ជាពុម្ពរបស់ទំព័រទាំងមូល ដោយ \`--font-sans\`។
3. បង្កើត \`.btn\` ក្នុង \`@layer components\` ដោយ \`@apply\`៖ ជ្រុង \`rounded-full\` ផ្ទៃ \`brand\` គម្លាត \`px-5\` និង \`py-2\` អក្សរស និងផ្ទៃ \`brand-dark\` ពេល hover។
4. លើ \`h1\`៖ ប្រើពណ៌អក្សរ \`brand\`។

${playTw(
  `
<main class="bg-amber-50 p-6 text-slate-900">
  <h1 class="text-3xl leading-relaxed font-bold">នំផ្ទះយាយ</h1>
  <p class="leading-loose">នំអន្សម នំគម និងនំបត់ ធ្វើថ្មីរាល់ព្រឹក។</p>
  <div class="mt-4 flex gap-3">
    <button class="btn">កម្ម៉ង់</button>
    <button class="btn">ទីតាំង</button>
  </div>
</main>
`,
  `
${KANTUMRUY}

/* សរសេរ @theme និង .btn នៅទីនេះ */
`,
)}
`,
  answer: `
${playTw(
  `
<main class="bg-amber-50 p-6 text-slate-900">
  <h1 class="text-3xl leading-relaxed font-bold text-brand">នំផ្ទះយាយ</h1>
  <p class="leading-loose">នំអន្សម នំគម និងនំបត់ ធ្វើថ្មីរាល់ព្រឹក។</p>
  <div class="mt-4 flex gap-3">
    <button class="btn">កម្ម៉ង់</button>
    <button class="btn">ទីតាំង</button>
  </div>
</main>
`,
  `
${KANTUMRUY}

@theme {
  --color-brand: #92400e;
  --color-brand-dark: #451a03;
  --font-sans: "Kantumruy Pro", sans-serif;
}

@layer components {
  .btn {
    @apply rounded-full bg-brand px-5 py-2 text-white hover:bg-brand-dark;
  }
}
`,
)}

ឥឡូវបើម្ចាស់ហាងចង់ប្ដូរពណ៌ អ្នកកែតែ **មួយបន្ទាត់** ក្នុង \`@theme\`។
`,
  keyPoints: [
    '`--color-brand` ក្នុង `@theme` បង្កើត `bg-brand`, `text-brand` និង `border-brand`។',
    '`--font-sans` ប្ដូរពុម្ពអក្សររបស់ទំព័រទាំងមូល។',
    'ប្រើ `[ ]` សម្រាប់តម្លៃម្ដងគត់ ហើយ `@theme` សម្រាប់តម្លៃដែលប្រើច្រើនដង។',
    '`@apply` ក្នុង `@layer components` ប្រមូល class ជាឈ្មោះតែមួយ។ ប្រើវាតិចៗ។',
    'ជាមួយ script របស់ Tailwind ដាក់កូដក្នុង `style type="text/tailwindcss"`។',
  ],
  questions: [
    mc(
      'អ្នកសរសេរ `--color-leaf: #166534;` ក្នុង `@theme`។ class ណាប្រើបាន?',
      [
        ['`bg-leaf`', true],
        ['`bg-color-leaf`', false],
        ['`leaf-bg`', false],
        ['`bg-166534`', false],
      ],
      'Tailwind ដក `--color-` ចេញ រួចប្រើពាក្យ `leaf`។',
    ),
    mc(
      'ហេតុអ្វី `bg-brand` មិនដំណើរការ បើ `@theme` មាន `--brand: #9d174d;`?',
      [
        ['ខ្វះ `color-` ក្នុងឈ្មោះអថេរ', true],
        ['ពណ៌ `#9d174d` ខុស', false],
        ['`brand` ជាពាក្យហាម', false],
        ['ត្រូវដាក់ `hover:` ជាមុន', false],
      ],
      'ត្រូវសរសេរ `--color-brand` ទើប Tailwind ដឹងថាជាពណ៌។',
    ),
    mc(
      'ចង់ប្ដូរពុម្ពអក្សររបស់ទំព័រទាំងមូល ដោយមិនបន្ថែម class។ ប្រើឈ្មោះណា?',
      [
        ['`--font-sans`', true],
        ['`--font-title`', false],
        ['`--text-font`', false],
        ['`--color-font`', false],
      ],
      '`--font-sans` ជាពុម្ពដើមដែល Tailwind ដាក់លើទំព័រ។',
    ),
    mc(
      'រូបមួយត្រូវការទទឹង 72px តែម្ដងគត់។ សរសេរយ៉ាងណា?',
      [
        ['`w-[72px]`', true],
        ['`w-72px`', false],
        ['`w(72px)`', false],
        ['`w-{72px}`', false],
      ],
      'តម្លៃផ្ទាល់ខ្លួនស្ថិតក្នុង `[ ]` ដោយគ្មានដកឃ្លា។',
    ),
    mc(
      '`@apply` ធ្វើអ្វី?',
      [
        ['ប្រមូល class ច្រើនរបស់ Tailwind ទៅក្នុងច្បាប់ CSS មួយ', true],
        ['ដំឡើង Tailwind លើកុំព្យូទ័រ', false],
        ['ប្ដូរទំព័រទៅផ្ទៃងងឹត', false],
        ['លុប class ដែលមិនប្រើ', false],
      ],
      'ឧទាហរណ៍ `.btn` ទទួលរូបរាងពី class ទាំងអស់ក្រោយ `@apply`។',
    ),
    mc(
      'ពេលប្រើ script របស់ Tailwind តើ `@theme` ត្រូវនៅណា?',
      [
        ['ក្នុង `style` ដែលមាន `type="text/tailwindcss"`', true],
        ['ក្នុង `style.css` ដែលភ្ជាប់ដោយ `link`', false],
        ['ក្នុង `title`', false],
        ['ក្នុង attribute `class`', false],
      ],
      'script អានតែ `style` ប្រភេទនេះ។ វាមិនអានឯកសារដែលភ្ជាប់ដោយ `link` ទេ។',
    ),
    trueFalse(
      '`hover:bg-brand` ដំណើរការជាមួយពណ៌ដែលអ្នកបង្កើតក្នុង `@theme`។',
      true,
      'ពណ៌របស់អ្នកប្រើបានដូចពណ៌មានស្រាប់ ទាំង `hover:`, `md:` និង `dark:`។',
    ),
    trueFalse(
      'គួរបង្កើតឈ្មោះដោយ `@apply` សម្រាប់គ្រប់ធាតុទាំងអស់។',
      false,
      'ប្រើវាសម្រាប់អ្វីតូចដែលប្រើគ្រប់កន្លែង ដូចជាប៊ូតុង។',
    ),
    trueFalse(
      'ឈ្មោះ `brand` ល្អជាង `pink` ព្រោះពណ៌អាចប្ដូរថ្ងៃក្រោយ។',
      true,
      'ឈ្មោះតាមតួនាទីនៅតែត្រឹមត្រូវ ទោះពណ៌ប្ដូរក៏ដោយ។',
    ),
    fillBlank(
      'បំពេញពាក្យ៖ ពណ៌ផ្ទាល់ខ្លួនសរសេរក្នុង `@____ { --color-brand: #9d174d; }`។',
      ['theme'],
      '`@theme` ប្រាប់ Tailwind ឲ្យបង្កើត class ពីអថេររបស់អ្នក។',
    ),
  ],
});
