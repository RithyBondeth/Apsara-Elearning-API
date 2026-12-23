import {
  fillBlank,
  lesson,
  mc,
  playTw,
  table,
  trueFalse,
} from '../helpers.mjs';

// The page grows section by section. The full example joins them all.
const THEME = `
@theme {
  --color-brand: #9a3412;
  --color-brand-dark: #7c2d12;
  --color-cream: #fff7ed;
}
`;

const NAV = `
<header class="sticky top-0 z-10 bg-white shadow-sm">
  <nav class="mx-auto flex max-w-5xl items-center justify-between p-4">
    <a href="#" class="text-xl font-bold text-brand">នំបញ្ចុកយាយសុខ</a>
    <a href="#menu" class="rounded-lg bg-brand px-4 py-2 text-white transition hover:bg-brand-dark">ម្ហូប</a>
  </nav>
</header>`;

const HERO = `
<section class="bg-cream px-4 py-10 md:py-20">
  <div class="mx-auto flex max-w-5xl flex-col gap-8 md:flex-row md:items-center">
    <div class="md:flex-1">
      <h1 class="text-3xl leading-relaxed font-bold text-brand-dark md:text-5xl md:leading-relaxed">នំបញ្ចុកស្រស់ រាល់ព្រឹក</h1>
      <p class="mt-4 leading-loose text-slate-700 md:text-lg md:leading-loose">សម្លធ្វើពីត្រីទន្លេ និងបន្លែពីសួនក្រោយផ្ទះ។ មកទាន់ មុនម៉ោង 9 ព្រឹក!</p>
      <a href="#menu" class="mt-6 inline-block rounded-lg bg-brand px-6 py-3 text-white transition hover:bg-brand-dark active:scale-95">មើលម្ហូប</a>
    </div>
    <img src="images/num-banh-chok.jpg" alt="នំបញ្ចុកមួយចានមានបន្លែ" class="aspect-video w-full rounded-2xl object-cover shadow-lg md:w-1/2">
  </div>
</section>`;

const FEATURES = `
<section class="bg-white px-4 py-12 text-slate-900">
  <h2 class="text-center text-2xl leading-relaxed font-bold">ហេតុអ្វីមកទីនេះ?</h2>
  <div class="mx-auto mt-8 grid max-w-5xl gap-6 md:grid-cols-3">
    <div class="rounded-xl bg-cream p-6">
      <p class="text-4xl" aria-hidden="true">🌿</p>
      <h3 class="mt-3 text-lg leading-relaxed font-bold">បន្លែស្រស់</h3>
      <p class="leading-loose text-slate-700">បេះនៅព្រឹកដដែល។</p>
    </div>
    <div class="rounded-xl bg-cream p-6">
      <p class="text-4xl" aria-hidden="true">🐟</p>
      <h3 class="mt-3 text-lg leading-relaxed font-bold">ត្រីទន្លេ</h3>
      <p class="leading-loose text-slate-700">ទិញផ្ទាល់ពីអ្នកនេសាទ។</p>
    </div>
    <div class="rounded-xl bg-cream p-6">
      <p class="text-4xl" aria-hidden="true">🏡</p>
      <h3 class="mt-3 text-lg leading-relaxed font-bold">រូបមន្តយាយ</h3>
      <p class="leading-loose text-slate-700">រសជាតិដដែល ជាង 30 ឆ្នាំ។</p>
    </div>
  </div>
</section>`;

const dish = (emoji, name, note, price) => `
    <article class="flex flex-col rounded-xl bg-white p-4 shadow-md">
      <p class="rounded-lg bg-orange-100 py-6 text-center text-5xl" aria-hidden="true">${emoji}</p>
      <h3 class="mt-4 text-lg leading-relaxed font-bold">${name}</h3>
      <p class="mb-4 leading-loose text-slate-600">${note}</p>
      <p class="mt-auto text-xl font-bold text-brand">${price} រៀល</p>
    </article>`;

const DISHES = [
  ['🍜', 'នំបញ្ចុកសម្លខ្មែរ', 'សម្លត្រី និងបន្លែប្រាំមុខ', '6,000'],
  ['🍛', 'នំបញ្ចុកការី', 'ការីសាច់មាន់ និងដំឡូង', '8,000'],
  ['🍵', 'តែបៃតង', 'ដាក់ទឹកកក ឬក្ដៅ', '2,000'],
];

const menu = (dishes) => `
<section id="menu" class="scroll-mt-20 bg-slate-100 px-4 py-12 text-slate-900">
  <h2 class="text-center text-2xl leading-relaxed font-bold">ម្ហូបថ្ងៃនេះ</h2>
  <div class="mx-auto mt-8 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">${dishes.map((one) => dish(...one)).join('')}
  </div>
</section>`;

const FOOTER = `
<footer class="bg-brand-dark px-4 py-10 text-center text-orange-50">
  <p class="text-lg leading-relaxed font-bold">បើករាល់ថ្ងៃ ម៉ោង 6 ដល់ 11 ព្រឹក</p>
  <p class="leading-loose">ក្បែរផ្សារក្នុងភូមិ</p>
  <p class="mt-6 text-sm">&copy; 2026 នំបញ្ចុកយាយសុខ</p>
</footer>`;

export const TAILWIND_SHOP_PAGE = lesson({
  title: 'គម្រោង៖ ទំព័រហាងលក់ម្ហូប',
  slug: 'tailwind-shop-page',
  minutes: 90,
  objectives: [
    'បំបែកទំព័រធំជាផ្នែកតូចៗ មុនសរសេរកូដ។',
    'ផ្សំ `flex`, `grid`, ពណ៌ផ្ទាល់ខ្លួន និងបុព្វបទ ក្នុងទំព័រតែមួយ។',
    'បង្កើតម៉ឺនុយដែលនៅជាប់ខាងលើអេក្រង់។',
    'ពិនិត្យទំព័រដោយបញ្ជីពិនិត្យ មុនបង្ហាញគេ។',
  ],
  body: `
## អតិថិជនដំបូងរបស់អ្នក

យាយសុខលក់នំបញ្ចុកក្នុងភូមិ។ យាយចង់បានទំព័រមួយដែលឆ្លើយសំណួរបីក្នុង **5 វិនាទី**៖

1. លក់អ្វី?
2. ថ្លៃប៉ុន្មាន?
3. បើកម៉ោងណា នៅឯណា?

ទំព័របែបនេះហៅថា **landing page**៖ ទំព័រតែមួយ ដែលណែនាំអ្នកទស្សនាទៅរកសកម្មភាពមួយ។ នៅទីនេះ សកម្មភាពនោះគឺ «មកញ៉ាំ»។

## គូរ មុនសរសេរ

កុំចាប់ផ្ដើមពី class។ បំបែកទំព័រជាផ្នែកសិន៖

${table(
  ['ផ្នែក', 'ការងារ', 'ឧបករណ៍ដែលអ្នកចេះហើយ'],
  [
    ['ក្បាលទំព័រ', 'ឈ្មោះហាង និងតំណ', '`flex justify-between`'],
    ['ស្វាគមន៍', 'លក់អ្វី? រូប និងប៊ូតុង', '`flex-col md:flex-row`'],
    ['ហេតុផល', 'ហេតុអ្វីជ្រើសហាងនេះ', '`grid md:grid-cols-3`'],
    ['ម្ហូប', 'ឈ្មោះ និងតម្លៃ', '`grid` និងកាត `mt-auto`'],
    ['ជើងទំព័រ', 'ម៉ោងបើក និងទីតាំង', '`text-center`'],
  ],
)}

គ្មានផ្នែកណាថ្មីទេ! គម្រោងធំគ្រាន់តែជាអ្វីតូចៗដែលអ្នកចេះ ដាក់តម្រៀបគ្នា។

## ជំហានទី 1៖ ពណ៌ម៉ាក និងក្បាលទំព័រ

ជ្រើស **ពណ៌មេមួយ** ពណ៌ងងឹតរបស់វា និងពណ៌ផ្ទៃស្រាលមួយ។ បីប៉ុណ្ណោះគ្រប់គ្រាន់៖

${playTw(
  `${NAV.trim()}
<main class="h-[900px] bg-cream p-4 text-slate-900">
  <p>អូសចុះក្រោម ហើយមើលក្បាលទំព័រ។</p>
</main>`,
  THEME,
)}

${table(
  ['Class', 'ការងារ'],
  [
    ['`sticky top-0`', 'ក្បាលទំព័រនៅជាប់ខាងលើ ពេលអូស'],
    ['`z-10`', 'វានៅពីលើផ្នែកផ្សេងៗ'],
    ['`max-w-5xl`', 'មិនធំជាង 1024px លើអេក្រង់ធំ'],
    ['`mx-auto`', 'នៅកណ្ដាល'],
  ],
)}

សម្គាល់គំរូមួយដែលប្រើគ្រប់ផ្នែក៖ **ធាតុខាងក្រៅមានពណ៌ផ្ទៃពេញទទឹង** ហើយ **ធាតុខាងក្នុងមាន \`mx-auto max-w-5xl\`**។

## ជំហានទី 2៖ ស្វាគមន៍

នេះជាអ្វីដែលគេឃើញមុនគេ។ ចំណងជើងមួយ ប្រយោគមួយ ប៊ូតុងមួយ៖

${playTw(HERO, THEME)}

ចុចទូរស័ព្ទ រួចកុំព្យូទ័រ។ លើទូរស័ព្ទ អត្ថបទនៅលើ រូបនៅក្រោម។ ចាប់ពី \`md:\` វានៅក្បែរគ្នា។

> ប៊ូតុងមួយល្អជាងប៊ូតុងបួន។ បើជម្រើសច្រើនពេក អ្នកទស្សនាមិនជ្រើសអ្វីសោះ។

## ជំហានទី 3៖ ហេតុផលបី

${playTw(FEATURES, THEME)}

រូប emoji គ្រាន់តែតុបតែង ដូច្នេះវាមាន \`aria-hidden="true"\`។ កម្មវិធីអានអេក្រង់នឹងរំលងវា ហើយអានតែចំណងជើង។

សរសេរតែ **ការពិត**។ កុំដាក់ «ល្អបំផុតក្នុងពិភពលោក» ឬមតិអតិថិជនដែលអ្នកប្រឌិត។

## ជំហានទី 4៖ ម្ហូប

កាតដែលមានកម្ពស់ស្មើគ្នា ហើយតម្លៃនៅត្រង់គ្នា៖

${playTw(menu(DISHES), THEME)}

- \`sm:grid-cols-2 lg:grid-cols-3\` ប្ដូរពីមួយ ទៅពីរ ទៅបីជួរឈរ។
- \`flex flex-col\` និង \`mt-auto\` រុញតម្លៃទៅបាតកាត។
- \`id="menu"\` ជាគោលដៅរបស់តំណ \`href="#menu"\`។
- \`scroll-mt-20\` ទុកចន្លោះ 80px ខាងលើ ដើម្បីកុំឲ្យក្បាលទំព័រដែលនៅជាប់ បាំងចំណងជើង។

## ជំហានទី 5៖ ផ្សំទាំងអស់

### ឧទាហរណ៍៖ ទំព័រពេញលេញ

${playTw([NAV, HERO, FEATURES, menu(DISHES), FOOTER].map((part) => part.trim()).join('\n\n'), THEME)}

អូសពីលើដល់ក្រោម លើទំហំទាំងបី។ ពណ៌ផ្ទៃប្ដូរពីផ្នែកមួយទៅមួយ (ក្រែម ស ប្រផេះ ក្រហមចាស់) ដូច្នេះភ្នែកដឹងថាផ្នែកថ្មីចាប់ផ្ដើម ដោយមិនបាច់មានបន្ទាត់ខណ្ឌ។

សាកប្ដូរបីបន្ទាត់ក្នុង \`style.css\` ទៅពណ៌បៃតង៖ \`#166534\`, \`#14532d\` និង \`#f0fdf4\`។ ហាងថ្មីទាំងមូល ក្នុង 10 វិនាទី!

## បញ្ជីពិនិត្យ

- ឆ្លើយសំណួរទាំងបីក្នុង 5 វិនាទីបានទេ? សុំមិត្តម្នាក់សាក។
- លើទូរស័ព្ទ គ្មានអ្វីអូសទៅចំហៀងទេ។
- ប៊ូតុងធំល្មមសម្រាប់មេដៃ ហើយមាន \`active:\` ឬ \`hover:\`។
- អក្សរអានងាយលើគ្រប់ផ្ទៃ។
- រូបភាពមាន \`alt\`។
- ចុច **Tab** ឆ្លងកាត់តំណទាំងអស់បាន។

> **សុវត្ថិភាព៖** សុំការអនុញ្ញាតពីម្ចាស់ហាង មុនដាក់ឈ្មោះ លេខទូរស័ព្ទ ឬទីតាំងលើអ៊ីនធឺណិត។

## កំហុសដែលជួបញឹកញាប់

- **សរសេរទំព័រទាំងមូល មុនមើលលទ្ធផល** — ធ្វើម្ដងមួយផ្នែក។
- **ពណ៌ច្រើនពេក** — ពណ៌មេមួយ និងប្រផេះ គឺគ្រប់គ្រាន់។
- **គម្លាតមិនស្មើ** — ប្រើ \`py-12\` ដដែលសម្រាប់គ្រប់ផ្នែក។
- **\`sticky\` មិនជាប់** — ភ្លេច \`top-0\` ឬមេរបស់វាមាន \`overflow-hidden\`។
`,
  task: `
យាយសុខសុំបន្ថែមពីរយ៉ាង៖

1. **ម្ហូបថ្មី**៖ បន្ថែមកាតទីបី «បង្អែមត្រជាក់» តម្លៃ 4,000 រៀល ដោយប្រើរូបរាងដូចកាតដទៃ។
2. **ផ្ទាំងជូនដំណឹង** ខាងលើម្ហូប៖ ផ្ទៃ \`amber-100\` អក្សរ \`amber-900\` ជ្រុង \`rounded-xl\` គម្លាត \`p-4\` អក្សរនៅកណ្ដាល សរសេរថា «ថ្ងៃសៅរ៍ បើកដល់ម៉ោង 1 រសៀល»។
3. ធ្វើឲ្យកាតទាំងអស់ឡើងលើ 4px ពេល hover ដោយរលូន។

${playTw(menu(DISHES.slice(0, 2)), THEME)}
`,
  answer: `
${playTw(
  menu([
    ...DISHES.slice(0, 2),
    ['🍧', 'បង្អែមត្រជាក់', 'ទឹកកកឈូស និងផ្លែឈើ', '4,000'],
  ])
    .replaceAll(
      'rounded-xl bg-white p-4 shadow-md">',
      'rounded-xl bg-white p-4 shadow-md transition hover:-translate-y-1">',
    )
    .replace(
      '\n  <div class="mx-auto mt-8 grid',
      '\n  <p class="mx-auto mt-4 max-w-5xl rounded-xl bg-amber-100 p-4 text-center text-amber-900">ថ្ងៃសៅរ៍ បើកដល់ម៉ោង 1 រសៀល</p>\n  <div class="mx-auto mt-8 grid',
    ),
  THEME,
)}

ផ្ទាំងជូនដំណឹងប្រើ \`mx-auto max-w-5xl\` ដូចក្រឡាម្ហូប ដូច្នេះគែមទាំងពីរត្រង់គ្នា។
`,
  keyPoints: [
    'បំបែកទំព័រជាផ្នែក រួចធ្វើម្ដងមួយផ្នែក។',
    'ខាងក្រៅមានពណ៌ផ្ទៃពេញ ខាងក្នុងមាន `mx-auto max-w-5xl`។',
    '`sticky top-0 z-10` ធ្វើឲ្យក្បាលទំព័រនៅជាប់ខាងលើ។',
    'ដាក់ពណ៌ម៉ាកក្នុង `@theme` ដើម្បីប្ដូរទំព័រទាំងមូលបានលឿន។',
    'ទំព័រល្អឆ្លើយសំណួរអ្នកទស្សនាក្នុងប៉ុន្មានវិនាទី។',
  ],
  questions: [
    mc(
      'តើគួរធ្វើអ្វីមុនគេ ពេលចាប់ផ្ដើមទំព័រធំមួយ?',
      [
        ['បំបែកវាជាផ្នែក ហើយសម្រេចការងាររបស់ផ្នែកនីមួយៗ', true],
        ['សរសេរ class ទាំងអស់លើ `body`', false],
        ['ជ្រើសចលនា', false],
        ['ធ្វើតែទំហំកុំព្យូទ័រ', false],
      ],
      'ផ្នែកតូចៗងាយសរសេរ ងាយពិនិត្យ និងងាយជួសជុល។',
    ),
    mc(
      'class ណាធ្វើឲ្យក្បាលទំព័រនៅជាប់ខាងលើពេលអូស?',
      [
        ['`sticky top-0`', true],
        ['`mt-auto`', false],
        ['`max-w-5xl`', false],
        ['`items-center`', false],
      ],
      '`sticky` ត្រូវការទីតាំង ដូចជា `top-0` ដើម្បីដឹងថាជាប់នៅណា។',
    ),
    mc(
      'អ្នកចង់ឲ្យផ្ទៃពណ៌ពេញអេក្រង់ តែមាតិកានៅកណ្ដាល មិនធំពេក។ ធ្វើយ៉ាងណា?',
      [
        ['ពណ៌លើធាតុខាងក្រៅ ហើយ `mx-auto max-w-5xl` លើធាតុខាងក្នុង', true],
        ['ដាក់ `max-w-5xl` លើ `body` ជាមួយពណ៌', false],
        ['ដាក់ `text-center` លើធាតុខាងក្រៅ', false],
        ['ដាក់ `hidden` លើធាតុខាងក្នុង', false],
      ],
      'ធាតុពីរ ការងារពីរ៖ មួយសម្រាប់ផ្ទៃ មួយសម្រាប់ទទឹង។',
    ),
    mc(
      'តំណ `href="#menu"` នាំទៅណា?',
      [
        ['ធាតុដែលមាន `id="menu"` ក្នុងទំព័រដដែល', true],
        ['ឯកសារ `menu.html`', false],
        ['ធាតុដែលមាន `class="menu"`', false],
        ['ទំព័រដើមរបស់ GitHub', false],
      ],
      'សញ្ញា `#` ស្វែងរក `id` ក្នុងទំព័រ។',
    ),
    mc(
      'ក្បាលទំព័រជាប់បាំងចំណងជើង ពេលចុចតំណ។ class ណាលើផ្នែកគោលដៅជួយ?',
      [
        ['`scroll-mt-20`', true],
        ['`z-10`', false],
        ['`mb-auto`', false],
        ['`object-cover`', false],
      ],
      'វាទុកចន្លោះខាងលើ ពេល browser អូសទៅរកផ្នែកនោះ។',
    ),
    mc(
      'ហេតុអ្វីរូប emoji តុបតែងមាន `aria-hidden="true"`?',
      [
        ['ឲ្យកម្មវិធីអានអេក្រង់រំលងវា', true],
        ['ឲ្យវាបាត់ពីអេក្រង់', false],
        ['ឲ្យវាធំជាងមុន', false],
        ['ឲ្យវាបើកលឿន', false],
      ],
      'វានៅតែមើលឃើញ តែមិនត្រូវបានអានឮៗទេ។',
    ),
    trueFalse(
      'គួរប្រឌិតមតិអតិថិជន ដើម្បីឲ្យទំព័រមើលទៅគួរឲ្យទុកចិត្ត។',
      false,
      'ព័ត៌មានមិនពិតបោកអ្នកទស្សនា ហើយធ្វើឲ្យហាងបាត់ការទុកចិត្ត។',
    ),
    trueFalse(
      'ពណ៌ផ្ទៃខុសគ្នា ជួយឲ្យគេដឹងថាផ្នែកថ្មីចាប់ផ្ដើម។',
      true,
      'វាញែកផ្នែក ដោយមិនបាច់មានបន្ទាត់ខណ្ឌ។',
    ),
    trueFalse(
      'ប៊ូតុងប្រាំក្នុងផ្នែកស្វាគមន៍ល្អជាងប៊ូតុងសំខាន់មួយ។',
      false,
      'ប៊ូតុងមួយច្បាស់លាស់ ប្រាប់អ្នកទស្សនាថាត្រូវធ្វើអ្វី។',
    ),
    fillBlank(
      'បំពេញពាក្យ៖ `____-auto` លើប្រអប់ដែលមាន `max-w-5xl` ដាក់វានៅកណ្ដាលអេក្រង់។',
      ['mx'],
      '`mx-auto` ចែកកន្លែងទំនេរស្មើគ្នាទាំងឆ្វេងនិងស្ដាំ។',
    ),
  ],
});
