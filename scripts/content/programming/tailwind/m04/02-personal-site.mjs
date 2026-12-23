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

const THEME = `
@font-face {
  font-family: "Kantumruy Pro";
  src: url("fonts/kantumruy-pro.woff2");
  font-weight: 100 700;
}

@theme {
  --font-sans: "Kantumruy Pro", sans-serif;
  --color-brand: #0f766e;
  --color-brand-light: #5eead4;
}
`;

const LINK =
  'block px-3 py-2 text-white underline-offset-8 hover:underline aria-[current=page]:font-bold aria-[current=page]:underline';

const header = (current) => `
<header class="sticky top-0 z-10 bg-teal-800">
  <nav>
    <ul class="flex flex-wrap justify-center">
${[
  ['index.html', 'ទំព័រដើម'],
  ['about.html', 'អំពីខ្ញុំ'],
  ['contact.html', 'ទំនាក់ទំនង'],
]
  .map(
    ([href, name]) =>
      `      <li><a href="${href}"${href === current ? ' aria-current="page"' : ''} class="${LINK}">${name}</a></li>`,
  )
  .join('\n')}
    </ul>
  </nav>
</header>`;

const FOOTER = `
<footer class="border-t border-slate-300 p-4 text-center dark:border-slate-700">
  <p>&copy; 2026 សុភា</p>
</footer>`;

const BODY =
  'bg-amber-50 text-slate-800 leading-loose dark:bg-slate-900 dark:text-slate-100';

const page = (content) =>
  `<div class="min-h-screen ${BODY}">\n${content.trim()}\n</div>`;

const HOME = `
<main class="mx-auto max-w-3xl p-4 md:py-10">
  <div class="grid items-center gap-6 md:grid-cols-2">
    <div>
      <h1 class="text-3xl leading-relaxed font-bold text-brand dark:text-brand-light">សួស្ដី! ខ្ញុំឈ្មោះសុភា</h1>
      <p class="mt-2">ខ្ញុំជាសិស្សថ្នាក់ទី 10 ដែលចូលចិត្តអានសៀវភៅ និងសរសេរកូដ។</p>
      <a href="about.html" class="mt-4 inline-block rounded-lg bg-brand px-6 py-2 text-white transition hover:opacity-85 dark:bg-brand-light dark:text-slate-900">អានអំពីខ្ញុំ</a>
    </div>
    <img src="images/school.jpg" alt="អគារសាលាដំបូលក្រហម មានដើមឈើសងខាង" class="aspect-4/3 w-full rounded-2xl object-cover">
  </div>

  <h2 class="mt-10 text-2xl leading-relaxed font-bold text-brand dark:text-brand-light">អ្វីដែលខ្ញុំធ្វើ</h2>
  <div class="mt-4 grid gap-4 sm:grid-cols-3">
    <div class="rounded-xl border border-slate-300 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
      <h3 class="text-xl leading-relaxed font-bold">អាន</h3>
      <p>រឿងព្រេង និងរឿងវិទ្យាសាស្ត្រ។</p>
    </div>
    <div class="rounded-xl border border-slate-300 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
      <h3 class="text-xl leading-relaxed font-bold">សរសេរកូដ</h3>
      <p>HTML, CSS និង JavaScript រៀងរាល់ល្ងាច។</p>
    </div>
    <div class="rounded-xl border border-slate-300 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
      <h3 class="text-xl leading-relaxed font-bold">ដាំដើមឈើ</h3>
      <p>ជួយជីតាថែសួនក្រោយផ្ទះ។</p>
    </div>
  </div>
</main>`;

const FIELD =
  'w-full rounded-lg border border-slate-500 bg-white px-3 py-2 focus:outline-2 focus:outline-brand dark:bg-slate-800 dark:focus:outline-brand-light';

const CONTACT = `
<main class="mx-auto max-w-xl p-4 md:py-10">
  <h1 class="text-3xl leading-relaxed font-bold text-brand dark:text-brand-light">ទំនាក់ទំនង</h1>
  <p>ចង់ណែនាំសៀវភៅល្អមួយទេ? ផ្ញើមកខ្ញុំ!</p>
  <form action="thanks.html" class="mt-6 space-y-4">
    <div>
      <label for="nickname" class="font-bold">ឈ្មោះហៅក្រៅ</label>
      <input id="nickname" name="nickname" required class="${FIELD}">
    </div>
    <div>
      <label for="message" class="font-bold">សារ</label>
      <textarea id="message" name="message" rows="3" required class="${FIELD}"></textarea>
    </div>
    <button class="rounded-lg bg-brand px-6 py-2 text-white transition hover:opacity-85 dark:bg-brand-light dark:text-slate-900">ផ្ញើ</button>
  </form>
</main>`;

const ABOUT_START = `
<main class="mx-auto max-w-3xl p-4 md:py-10">
  <h1 class="text-3xl leading-relaxed font-bold text-brand dark:text-brand-light">អំពីខ្ញុំ</h1>
  <p class="mt-2">ខ្ញុំរស់នៅជាមួយឪពុកម្ដាយ និងជីតា ដែលចូលចិត្តនិទានរឿង។</p>

  <h2>ថ្ងៃសៅរ៍របស់ខ្ញុំ</h2>
  <div>
    <table>
      <tr><th>ម៉ោង</th><th>សកម្មភាព</th></tr>
      <tr><td>7:00</td><td>ស្រោចទឹកសួន</td></tr>
      <tr><td>9:00</td><td>អានសៀវភៅ</td></tr>
      <tr><td>15:00</td><td>សរសេរកូដ</td></tr>
    </table>
  </div>

  <h2>សម្ដីដែលខ្ញុំចូលចិត្ត</h2>
  <blockquote>ចេះមកពីរៀន មានមកពីរក។</blockquote>
</main>`;

const ABOUT_DONE = ABOUT_START.replaceAll(
  '<h2>',
  '<h2 class="mt-8 text-2xl leading-relaxed font-bold text-brand dark:text-brand-light">',
)
  .replace('<div>', '<div class="mt-2 overflow-x-auto">')
  .replace('<table>', '<table class="w-full text-left">')
  .replaceAll(
    '<tr>',
    '<tr class="border-b border-slate-300 dark:border-slate-700">',
  )
  .replaceAll('<th>', '<th class="p-3">')
  .replaceAll('<td>', '<td class="p-3">')
  .replace(
    '<blockquote>',
    '<blockquote class="mt-2 border-l-4 border-brand bg-white p-4 dark:border-brand-light dark:bg-slate-800">',
  );

export const TAILWIND_PERSONAL_SITE = lesson({
  title: 'គម្រោង៖ គេហទំព័រផ្ទាល់ខ្លួន ដោយ Tailwind',
  slug: 'tailwind-personal-site',
  minutes: 90,
  objectives: [
    'បកប្រែ `style.css` ចាស់ទៅជា class របស់ Tailwind។',
    'រក្សារូបរាងដូចគ្នាលើទំព័រទាំងបី។',
    'បង្ហាញទំព័របច្ចុប្បន្នក្នុងម៉ឺនុយដោយ `aria-[current=page]:`។',
    'ប្ដូរគម្រោងចាស់ដោយសុវត្ថិភាព ដោយប្រើសាខា Git។',
  ],
  body: `
## គេហទំព័រចាស់ សម្លៀកបំពាក់ថ្មី

នៅចុងវគ្គ CSS អ្នកបានសរសេរ \`style.css\` ប្រហែល 200 បន្ទាត់ សម្រាប់គេហទំព័រ 3 ទំព័រ។ ថ្ងៃនេះ យើងធ្វើវាឡើងវិញដោយ Tailwind។

ហេតុអ្វីធ្វើអ្វីដែលធ្វើរួចហើយ? ព្រោះអ្នកដឹងលទ្ធផលជាមុន ដូច្នេះអ្នកអាចផ្ដោតលើ **ឧបករណ៍ថ្មី**។ ហើយវាជាការងារពិតដែលអ្នកសរសេរកូដធ្វើជាញឹកញាប់។

## ជំហានទី 1៖ បង្កើតសាខា

កុំប៉ះកំណែដែលកំពុងដំណើរការ។ ក្នុង folder គេហទំព័ររបស់អ្នក៖

${code('git switch -c tailwind', 'bash')}

បើអ្វីៗខូច វាយ \`git switch main\` ហើយគេហទំព័រចាស់នៅដដែល។ (Commit ការងារចាស់សិន បើមិនទាន់បាន commit។)

## ជំហានទី 2៖ ត្រៀម head

ក្នុង **ទំព័រទាំងបី** លុប \`link\` ទៅ \`style.css\` ចាស់ ហើយដាក់ពីរយ៉ាងនេះជំនួស៖

${code(
  `
${TAILWIND_SCRIPT}
<style type="text/tailwindcss">
${THEME.trim()
  .split('\n')
  .map((line) => (line ? `  ${line}` : line))
  .join('\n')}
</style>
`,
  'html',
)}

ចម្លងដដែលៗបីដង? មែន ហើយវាគួរឲ្យធុញ។ មេរៀនបន្ទាប់ដោះស្រាយបញ្ហានេះ។ ក្នុងមេរៀននេះ ផ្ទាំង \`style.css\` ក្នុងកន្លែងសរសេរកូដ ជំនួស \`style\` នោះ។

## ជំហានទី 3៖ បកប្រែ

បើក \`style.css\` ចាស់នៅម្ខាង ហើយបកប្រែម្ដងមួយច្បាប់៖

${table(
  ['CSS ចាស់', 'Tailwind'],
  [
    ['`max-width: 44rem; margin: 0 auto`', '`mx-auto max-w-3xl` (48rem)'],
    ['`line-height: 1.9`', '`leading-loose` (2)'],
    ['`border-radius: 16px`', '`rounded-2xl`'],
    ['`aspect-ratio: 4 / 3`', '`aspect-4/3`'],
    ['`padding: 0.6rem 1.5rem`', '`px-6 py-2`'],
    ['`text-underline-offset: 8px`', '`underline-offset-8`'],
    ['`@media (min-width: 600px)`', '`sm:` (640px) ឬ `md:` (768px)'],
  ],
)}

មិនចាំបាច់ដូចគ្នា 100% ទេ។ ជ្រើសតម្លៃមានស្រាប់ដែល **ជិតបំផុត**។ ភ្នែកមនុស្សមិនឃើញភាពខុសគ្នារវាង 9.6px និង 8px ទេ តែឃើញគម្លាតដែលមិនស្មើគ្នា។

## ជំហានទី 4៖ ម៉ឺនុយ

${playTw(page(`${header('index.html')}\n<main class="mx-auto max-w-3xl p-4">\n  <p>ម៉ឺនុយនេះដូចគ្នាលើទំព័រទាំងបី។</p>\n</main>`), THEME)}

តើតំណ «ទំព័រដើម» ដិតដោយរបៀបណា ទោះតំណទាំងបីមាន class **ដូចគ្នា**?

\`aria-[current=page]:font-bold\` ដំណើរការតែលើតំណដែលមាន \`aria-current="page"\`។ ដូច្នេះ class ចម្លងបានទៅគ្រប់ទំព័រ ហើយអ្នកគ្រាន់តែរំកិល \`aria-current\` ទៅតំណត្រឹមត្រូវ។

សាកវា៖ យក \`aria-current="page"\` ទៅដាក់លើតំណ «អំពីខ្ញុំ» វិញ។

## ជំហានទី 5៖ ទំព័រដើម

### ឧទាហរណ៍៖ ទំព័រដើមពេញលេញ

${playTw(page(`${header('index.html')}\n${HOME}\n${FOOTER}`), THEME)}

ចុចប្ដូរទំហំទាំងបី និងផ្ទៃងងឹត។

ក្នុងផ្ទៃងងឹត ពណ៌មេប្ដូរពី \`brand\` ទៅ \`brand-light\` ហើយអក្សរលើប៊ូតុងប្ដូរទៅងងឹត។ នេះជាមេរៀន contrast ដដែលពីវគ្គ CSS។

**ក្នុងឯកសាររបស់អ្នក** ដាក់ class របស់ \`div\` ខាងក្រៅគេ នៅលើ \`body\` តែម្ដង ហើយមិនបាច់មាន \`div\` នោះទេ។

## ជំហានទី 6៖ ទំព័រទំនាក់ទំនង

${playTw(page(`${header('contact.html')}\n${CONTACT}\n${FOOTER}`), THEME)}

ប្រអប់ទាំងពីរមាន class វែងដូចគ្នា។ ពីរកន្លែងនៅតែគ្រប់គ្រងបាន។ បើមានដប់ អ្នកអាចបង្កើត \`.field\` ដោយ \`@apply\` ដូចក្នុងមេរៀនមុន។

## ជំហានទី 7៖ លុបអ្វីដែលលែងប្រើ

1. បើកទំព័រទាំងបី លើទូរស័ព្ទ កុំព្យូទ័រ ភ្លឺ និងងងឹត។
2. លុប class ចាស់ក្នុង HTML ដូចជា \`intro\`, \`cards\` និង \`button\`។
3. លុប \`style.css\` ចាស់។ កុំភ័យ Git នៅចាំវា។
4. រក្សាទុក៖

${code(
  `
git add .
git commit -m "ប្ដូរទៅ Tailwind"
`,
  'bash',
)}

កុំទាន់ផ្សាយ! ការប្រើ script លើគេហទំព័រពិត ធ្វើឲ្យទំព័របើកយឺត។ មេរៀនបន្ទាប់ដោះស្រាយវា រួចទើបផ្សាយ។

## CSS ឬ Tailwind មួយណាល្អជាង?

${table(
  ['', 'CSS ធម្មតា', 'Tailwind'],
  [
    ['HTML', 'ខ្លី និងស្អាត', 'មាន class ច្រើន'],
    ['ដាក់ឈ្មោះ class', 'ត្រូវគិតគ្រប់កន្លែង', 'ស្ទើរតែមិនបាច់'],
    ['ប្ដូររូបរាងមួយកន្លែង', 'ស្វែងរកក្នុងឯកសារផ្សេង', 'កែនៅកន្លែងដដែល'],
    ['ត្រូវដំឡើងអ្វី?', 'មិនបាច់', 'ត្រូវ'],
  ],
)}

ទាំងពីរល្អ។ គេហទំព័រតូច 3 ទំព័រ សមនឹង CSS ធម្មតា។ គម្រោងធំដែលមានមនុស្សច្រើន Tailwind ជួយបានច្រើន។ សំខាន់គឺ អ្នកចេះ **ទាំងពីរ**។

## កំហុសដែលជួបញឹកញាប់

- **ទំព័រមួយគ្មានរូបរាង** — ភ្លេចដាក់ script ក្នុង \`head\` របស់ទំព័រនោះ។
- **ពណ៌ម៉ាកបាត់លើទំព័រមួយ** — ភ្លេច \`style type="text/tailwindcss"\` ក្នុងទំព័រនោះ។
- **\`aria-current\` លើតំណខុស** — ចម្លងម៉ឺនុយ តែភ្លេចរំកិលវា។
- **ទុក \`style.css\` ចាស់ជាមួយ Tailwind** — ច្បាប់ចាស់ឈ្នះ class របស់ Tailwind ហើយអ្នករកមិនឃើញហេតុផល។
`,
  task: `
ដល់វេនអ្នក! ទំព័រ **អំពីខ្ញុំ** មានម៉ឺនុយ និងចំណងជើងរួចហើយ។ បញ្ចប់វា៖

1. \`h2\` ទាំងពីរ៖ \`mt-8 text-2xl leading-relaxed font-bold\` ពណ៌ \`brand\` ហើយ \`brand-light\` ក្នុងផ្ទៃងងឹត។
2. \`div\` ជុំវិញតារាង៖ អូសចំហៀងបាន បើតារាងធំ (\`overflow-x-auto\`)។
3. \`table\`៖ ទទឹងពេញ អក្សរតម្រឹមឆ្វេង។
4. \`tr\` នីមួយៗ៖ បន្ទាត់ក្រោម \`slate-300\` (ងងឹត៖ \`slate-700\`)។ \`th\` និង \`td\`៖ \`p-3\`។
5. \`blockquote\`៖ ស៊ុមឆ្វេង 4px ពណ៌ \`brand\` ផ្ទៃស និងគម្លាត \`p-4\`។ កុំភ្លេចផ្ទៃងងឹត។

${playTw(page(`${header('about.html')}\n${ABOUT_START}\n${FOOTER}`), THEME)}
`,
  answer: `
${playTw(page(`${header('about.html')}\n${ABOUT_DONE}\n${FOOTER}`), THEME)}

\`tr\` ទាំងបួនមាន class ដូចគ្នា។ ពេលរៀន React អ្នកនឹងសរសេរវាតែម្ដង។
`,
  keyPoints: [
    'ប្ដូរគម្រោងចាស់ក្នុងសាខា Git ដើម្បីកុំឲ្យខូចកំណែដែលដំណើរការ។',
    'បកប្រែម្ដងមួយច្បាប់ ហើយជ្រើសតម្លៃមានស្រាប់ដែលជិតបំផុត។',
    '`aria-[current=page]:` តុបតែងតំណរបស់ទំព័របច្ចុប្បន្ន។',
    'ទំព័រនីមួយៗត្រូវការ script និងពណ៌ម៉ាករបស់ខ្លួន រហូតដល់អ្នកដំឡើង Tailwind។',
    'លុប `style.css` ចាស់ ដើម្បីកុំឲ្យច្បាប់ពីរឈ្លោះគ្នា។',
  ],
  questions: [
    mc(
      'ហេតុអ្វីបង្កើតសាខា `tailwind` មុនប្ដូរគេហទំព័រចាស់?',
      [
        ['គេហទំព័រចាស់ក្នុង `main` នៅដដែល បើអ្វីៗខូច', true],
        ['Tailwind ដំណើរការតែក្នុងសាខា', false],
        ['ដើម្បីឲ្យទំព័របើកលឿន', false],
        ['GitHub តម្រូវឲ្យធ្វើ', false],
      ],
      'អ្នកអាចត្រឡប់ដោយ `git switch main` គ្រប់ពេល។',
    ),
    mc(
      'CSS ចាស់មាន `border-radius: 16px`។ class ណាដូចគ្នា?',
      [
        ['`rounded-2xl`', true],
        ['`rounded-sm`', false],
        ['`border-2`', false],
        ['`p-4`', false],
      ],
      '`rounded-2xl` ស្មើ 1rem គឺ 16px។',
    ),
    mc(
      '`aria-[current=page]:font-bold` ធ្វើឲ្យអ្វីដិត?',
      [
        ['ធាតុដែលមាន `aria-current="page"`', true],
        ['តំណទាំងអស់ក្នុងម៉ឺនុយ', false],
        ['ទំព័រទាំងមូល', false],
        ['តំណដែលដាក់ mouse លើ', false],
      ],
      'បុព្វបទនេះពិនិត្យ attribute របស់ធាតុ។',
    ),
    mc(
      '`about.html` គ្មានរូបរាងសោះ តែទំព័រដទៃស្អាត។ ពិនិត្យអ្វីមុនគេ?',
      [
        ['script របស់ Tailwind ក្នុង `head` របស់ `about.html`', true],
        ['ទំហំរូបក្នុង `index.html`', false],
        ['ឈ្មោះសាខា Git', false],
        ['`alt` របស់រូបភាព', false],
      ],
      'ទំព័រនីមួយៗត្រូវមាន script របស់ខ្លួន។',
    ),
    mc(
      'CSS ចាស់មាន `padding: 9.6px`។ គួរធ្វើអ្វី?',
      [
        ['ប្រើតម្លៃមានស្រាប់ដែលជិត ដូចជា `p-2`', true],
        ['បោះបង់ Tailwind', false],
        ['សរសេរ `p-9.6px`', false],
        ['លុប padding ចោល', false],
      ],
      'គម្លាតស្មើៗគ្នាសំខាន់ជាងការចម្លងឲ្យដូចគ្រប់ px។',
    ),
    mc(
      'ក្នុងផ្ទៃងងឹត ប៊ូតុងប្រើ `dark:bg-brand-light` ដែលភ្លឺ។ អក្សរលើវាគួរជាអ្វី?',
      [
        ['`dark:text-slate-900`', true],
        ['`dark:text-white`', false],
        ['`dark:text-slate-100`', false],
        ['`dark:hidden`', false],
      ],
      'ផ្ទៃភ្លឺត្រូវការអក្សរងងឹត។',
    ),
    trueFalse(
      'គួរទុក `style.css` ចាស់ភ្ជាប់ជាមួយទំព័រ ដើម្បីជួយ Tailwind។',
      false,
      'ច្បាប់ចាស់អាចឈ្នះ class របស់ Tailwind ហើយធ្វើឲ្យច្រឡំ។',
    ),
    trueFalse(
      'គេហទំព័រតូច អាចប្រើ CSS ធម្មតាបានយ៉ាងល្អ ដោយគ្មាន Tailwind។',
      true,
      'ជ្រើសឧបករណ៍តាមគម្រោង។ ការចេះទាំងពីរជាប្រយោជន៍។',
    ),
    trueFalse(
      'ពេលលុប `style.css` ដែលបាន commit ហើយ អ្នកនៅតែអាចយកវាមកវិញពី Git។',
      true,
      'Git ចាំគ្រប់កំណែដែលអ្នកបាន commit។',
    ),
    fillBlank(
      'បំពេញពាក្យ៖ `git ____ -c tailwind` បង្កើតសាខាថ្មី ហើយទៅវា។',
      ['switch'],
      '`-c` មានន័យថា create គឺបង្កើត។',
    ),
  ],
});
