import {
  fillBlank,
  lesson,
  mc,
  playReact,
  table,
  TAILWIND_CSS,
  trueFalse,
} from '../helpers.mjs';

const DISHES = `
const dishes = [
  { id: 1, name: "នំបញ្ចុក", price: 6000, icon: "🍜" },
  { id: 2, name: "អាម៉ុក", price: 12000, icon: "🍲" },
  { id: 3, name: "សម្លកកូរ", price: 10000, icon: "🥘" },
  { id: 4, name: "បាយសាច់ជ្រូក", price: 7000, icon: "🍚" },
];
`.trim();

export const REACT_LISTS = lesson({
  title: 'បញ្ជី និង key៖ កាតជាច្រើនពីទិន្នន័យ',
  slug: 'react-lists',
  minutes: 60,
  objectives: [
    'ប្រើ `map` ដើម្បីបំប្លែងបញ្ជីទិន្នន័យទៅជា component។',
    'ដាក់ `key` ត្រឹមត្រូវ ហើយពន្យល់ថាវាសម្រាប់អ្វី។',
    'ច្រោះបញ្ជីដោយ `filter` មុនបង្ហាញ។',
    'បង្កើតវិចិត្រសាលផលិតផលដោយ Tailwind។',
  ],
  body: `
## ឈប់សរសេរដដែលៗ

មេរៀនមុន យើងសរសេរ \`<Dish />\` ម្ដងមួយដោយដៃ។ ចុះបើហាងមាន 50 មុខ? ហើយចុះបើបញ្ជីមកពីអ៊ីនធឺណិត ដែលយើងមិនដឹងចំនួនមុន?

យើងមានឧបករណ៍រួចហើយ៖ \`map\` យកបញ្ជីមួយ ឲ្យបញ្ជីថ្មីប្រវែងដូចគ្នា។ ម្ដងនេះ បញ្ជីថ្មីមាន **JSX**។

### ឧទាហរណ៍៖ ពីទិន្នន័យទៅទំព័រ

${playReact(`
${DISHES}

function Dish({ name, price }) {
  return (
    <li>
      {name} — {price} រៀល
    </li>
  );
}

export default function App() {
  return (
    <ul>
      {dishes.map((dish) => (
        <Dish key={dish.id} name={dish.name} price={dish.price} />
      ))}
    </ul>
  );
}
`)}

អានបន្ទាត់ \`map\`៖ «សម្រាប់ \`dish\` នីមួយៗក្នុង \`dishes\` បង្កើត \`<Dish />\` មួយ»។

- \`{ }\` បើកបង្អួចទៅ JavaScript ព្រោះ \`map\` ជា JavaScript។
- ក្រោយ \`=>\` មាន \`( )\` ដើម្បីសរសេរ JSX ច្រើនបន្ទាត់។
- \`key\` យើងនឹងពន្យល់បន្តិចទៀត។

សាកបន្ថែមម្ហូបមួយទៀតក្នុងបញ្ជី \`dishes\`។ អ្នកកែតែ **ទិន្នន័យ** ហើយទំព័រតាមវា។ អ្នកមិនប៉ះ JSX សោះ!

## key៖ ឈ្មោះសម្គាល់របស់ធាតុនីមួយៗ

លុប \`key={dish.id}\` ចេញ រួចចុច Run។ ទំព័រនៅដដែល តែ Console ព្រមាន។ ហេតុអ្វី React ត្រូវការវា?

គិតពីគ្រូដែលហៅឈ្មោះសិស្ស។ បើគ្រូចាំសិស្សតាម **លេខកៅអី** ពេលមានសិស្សថ្មីមកអង្គុយមុខគេ លេខទាំងអស់រំកិល ហើយគ្រូច្រឡំគ្រប់គ្នា។ បើគ្រូចាំតាម **ឈ្មោះ** គ្មានអ្វីច្រឡំទេ។

\`key\` ជាឈ្មោះនោះ។ ពេលបញ្ជីប្ដូរ React ប្រើ \`key\` ដើម្បីដឹងថាធាតុណាចាស់ ធាតុណាថ្មី និងធាតុណាត្រូវលុប។

### ឧទាហរណ៍៖ ពេល key ខុស

កុំទាន់ខ្វល់ពី \`useState\`។ មើលតែ \`key\` ទេ៖

1. វាយ «ពូកែ» ក្នុងប្រអប់របស់ **សុខា** (បន្ទាត់ទីមួយ)។
2. ចុច **សិស្សថ្មី**។

${playReact(`
import { useState } from "react";

export default function App() {
  const [names, setNames] = useState(["សុខា", "ម៉ាលី"]);

  return (
    <>
      <button onClick={() => setNames(["ដារ៉ា", ...names])}>សិស្សថ្មី</button>
      <ul>
        {names.map((name, index) => (
          <li key={index}>
            {name}៖ <input aria-label={"កំណត់ចំណាំ " + name} />
          </li>
        ))}
      </ul>
    </>
  );
}
`)}

«ពូកែ» ឥឡូវនៅជាប់ **ដារ៉ា**! \`index\` ជាលេខរៀង គឺលេខកៅអី។ React គិតថាធាតុលេខ 0 នៅដដែល គ្រាន់តែប្ដូរឈ្មោះ។

ឥឡូវចុច **កូដដើម (Reset)** ប្ដូរ \`key={index}\` ទៅ \`key={name}\` រួចធ្វើម្ដងទៀត។ កំណត់ចំណាំតាមសុខាត្រឹមត្រូវ។ ចុចប៊ូតុងតែម្ដងបានហើយ ព្រោះបើចុចពីរដង នឹងមាន «ដារ៉ា» ពីរ ហើយ \`key\` ស្ទួនគ្នា។

### ច្បាប់របស់ key

${table(
  ['ច្បាប់', 'ហេតុអ្វី'],
  [
    ['មិនស្ទួនក្នុងបញ្ជីតែមួយ', 'ឈ្មោះដូចគ្នា ធ្វើឲ្យ React ច្រឡំ'],
    ['មិនប្ដូរពីពេលមួយទៅពេលមួយ', 'កុំប្រើ `Math.random()`'],
    ['មកពីទិន្នន័យ ដូចជា `dish.id`', 'លេខរៀង `index` រំកិលពេលបញ្ជីប្ដូរ'],
    ['ដាក់លើធាតុក្រៅគេក្នុង `map`', 'React មើល `key` នៅទីនោះ'],
  ],
)}

\`index\` ប្រើបានតែពេលបញ្ជី **មិនដែល** បន្ថែម លុប ឬប្ដូរលំដាប់។ បើមាន \`id\` ប្រើ \`id\` ជានិច្ច។

\`key\` សម្រាប់ React ប៉ុណ្ណោះ។ \`Dish\` មិនទទួលវាជា prop ទេ។ បើត្រូវការ \`id\` ក្នុង \`Dish\` ផ្ញើវាដាច់ដោយឡែក៖ \`<Dish key={dish.id} id={dish.id} />\`។

## ច្រោះមុនបង្ហាញ

ព្រោះ \`filter\` ក៏ឲ្យបញ្ជីដែរ យើងច្រោះទិន្នន័យសិន រួចទើប \`map\`៖

### ឧទាហរណ៍៖ ម្ហូបក្រោម 10000 រៀល

${playReact(`
${DISHES}

export default function App() {
  const cheap = dishes.filter((dish) => dish.price < 10000);

  return (
    <>
      <h2>តម្លៃសិស្ស ({cheap.length} មុខ)</h2>
      <ul>
        {cheap.map((dish) => (
          <li key={dish.id}>
            {dish.name} — {dish.price} រៀល
          </li>
        ))}
      </ul>
    </>
  );
}
`)}

ធ្វើការគណនានៅ **មុន** \`return\` ហើយដាក់ឈ្មោះឲ្យលទ្ធផល។ \`return\` នៅខ្លី និងងាយអាន។

សាកប្ដូរ \`10000\` ទៅ \`7000\`។

## វិចិត្រសាលផលិតផល

ឥឡូវផ្គុំអ្វីៗ៖ ទិន្នន័យ component props \`map\` និង Tailwind។

### ឧទាហរណ៍៖ កាតក្នុង grid

${playReact(
  `
${DISHES}

function DishCard({ name, price, icon }) {
  return (
    <li className="overflow-hidden rounded-xl bg-white text-slate-900 shadow-md">
      <p className="bg-amber-100 py-6 text-center text-5xl">{icon}</p>
      <div className="p-4">
        <h2 className="font-bold leading-relaxed">{name}</h2>
        <p className="text-amber-800">{price} រៀល</p>
      </div>
    </li>
  );
}

export default function App() {
  return (
    <main className="bg-slate-100 p-4 text-slate-900">
      <h1 className="mb-4 text-2xl font-bold leading-relaxed">ម្ហូបថ្ងៃនេះ</h1>
      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {dishes.map((dish) => (
          <DishCard key={dish.id} {...dish} />
        ))}
      </ul>
    </main>
  );
}
`,
  { css: TAILWIND_CSS },
)}

\`{...dish}\` ជា \`...\` ដែលអ្នកស្គាល់។ វាផ្ញើអ្វីៗទាំងអស់ក្នុង \`dish\` ជា props ម្ដង៖ \`name\`, \`price\`, \`icon\` និង \`id\`។ ខ្លី តែប្រើវាតែពេលឈ្មោះក្នុងទិន្នន័យត្រូវនឹង props។

ចុចរូបកុំព្យូទ័រ ដើម្បីមើល 4 ជួរឈរ។

## កំហុសដែលជួបញឹកញាប់

- **ប្រើ \`{ }\` ក្រោយ \`=>\` ដោយគ្មាន \`return\`** — \`map((dish) => { <li>…</li> })\` ឲ្យ \`undefined\`។ ប្រើ \`( )\` ឬបន្ថែម \`return\`។
- **ភ្លេច \`{ }\` ជុំវិញ \`map\`** — ទំព័របង្ហាញកូដជាអក្សរ ឬមានកំហុស។
- **ដាក់ \`key\` ខាងក្នុង component** — \`key\` ត្រូវនៅលើ \`<Dish />\` ក្នុង \`map\` មិនមែនលើ \`<li>\` ក្នុង \`Dish\` ទេ។
- **ប្រើ \`forEach\`** — វាមិនឲ្យបញ្ជីមកវិញទេ។ ប្រើ \`map\`។

កូដនេះមិនបង្ហាញអ្វីសោះ ហើយគ្មានកំហុសក្រហមទេ។ រកមូលហេតុ៖

${playReact(`
const subjects = ["គណិតវិទ្យា", "រូបវិទ្យា", "គីមីវិទ្យា"];

export default function App() {
  return (
    <ul>
      {subjects.map((subject) => {
        <li key={subject}>{subject}</li>;
      })}
    </ul>
  );
}
`)}

ចម្លើយ៖ ប្ដូរ \`{ }\` ក្រោយ \`=>\` ទៅ \`( )\` ហើយលុប \`;\` ចេញ។
`,
  task: `
បណ្ណាល័យឲ្យបញ្ជីសៀវភៅមកអ្នក៖

1. បង្កើត \`BookCard\` ដែលបង្ហាញ \`title\`, \`author\` និង \`pages\`។
2. បង្ហាញតែសៀវភៅដែលមាន 100 ទំព័រឡើងទៅ ដោយ \`filter\`។
3. ប្រើ \`map\` និង \`key\` ត្រឹមត្រូវ។
4. ក្នុង \`h1\` បង្ហាញចំនួនសៀវភៅដែលនៅសល់ក្រោយច្រោះ។

${playReact(
  `
const books = [
  { id: "b1", title: "ព្រះអាទិត្យថ្មី", author: "សុភា", pages: 180 },
  { id: "b2", title: "ចម្រៀងកុមារ", author: "ម៉ាលី", pages: 40 },
  { id: "b3", title: "ដំណើរទៅសមុទ្រ", author: "ដារ៉ា", pages: 220 },
  { id: "b4", title: "រូបមន្តម្ហូប", author: "យាយសុខ", pages: 100 },
];

export default function App() {
  return (
    <main className="bg-slate-100 p-4 text-slate-900">
      <h1 className="mb-4 text-2xl font-bold leading-relaxed">សៀវភៅ</h1>
      <ul className="grid gap-4 md:grid-cols-3">
        <li className="rounded-xl bg-white p-4 shadow-md">TODO</li>
      </ul>
    </main>
  );
}
`,
  { css: TAILWIND_CSS },
)}
`,
  answer: `
${playReact(
  `
const books = [
  { id: "b1", title: "ព្រះអាទិត្យថ្មី", author: "សុភា", pages: 180 },
  { id: "b2", title: "ចម្រៀងកុមារ", author: "ម៉ាលី", pages: 40 },
  { id: "b3", title: "ដំណើរទៅសមុទ្រ", author: "ដារ៉ា", pages: 220 },
  { id: "b4", title: "រូបមន្តម្ហូប", author: "យាយសុខ", pages: 100 },
];

function BookCard({ title, author, pages }) {
  return (
    <li className="rounded-xl bg-white p-4 shadow-md">
      <h2 className="font-bold leading-relaxed">📘 {title}</h2>
      <p className="text-slate-600">ដោយ {author}</p>
      <p className="text-slate-600">{pages} ទំព័រ</p>
    </li>
  );
}

export default function App() {
  const longBooks = books.filter((book) => book.pages >= 100);

  return (
    <main className="bg-slate-100 p-4 text-slate-900">
      <h1 className="mb-4 text-2xl font-bold leading-relaxed">
        សៀវភៅ ({longBooks.length})
      </h1>
      <ul className="grid gap-4 md:grid-cols-3">
        {longBooks.map((book) => (
          <BookCard
            key={book.id}
            title={book.title}
            author={book.author}
            pages={book.pages}
          />
        ))}
      </ul>
    </main>
  );
}
`,
  { css: TAILWIND_CSS },
)}

អ្នកក៏អាចសរសេរ \`<BookCard key={book.id} {...book} />\` ដែរ។ «រូបមន្តម្ហូប» នៅក្នុងបញ្ជី ព្រោះ \`>= 100\` រាប់ 100 ផង។
`,
  keyPoints: [
    '`{list.map((item) => (<Card key={item.id} />))}` បំប្លែងទិន្នន័យទៅ JSX។',
    '`key` ប្រាប់ React ថាធាតុណាជាធាតុណា ពេលបញ្ជីប្ដូរ។',
    'ប្រើ `id` ពីទិន្នន័យ មិនមែន `index` ឬលេខចៃដន្យទេ។',
    '`key` នៅលើធាតុក្រៅគេក្នុង `map`។',
    'ច្រោះដោយ `filter` មុន `return` រួចទើប `map`។',
    '`{...dish}` ផ្ញើអ្វីៗទាំងអស់ក្នុងវត្ថុជា props។',
  ],
  questions: [
    mc(
      'វិធីណាបំប្លែងបញ្ជីទិន្នន័យទៅជាបញ្ជី JSX?',
      [
        ['`map`', true],
        ['`forEach`', false],
        ['`push`', false],
        ['`find`', false],
      ],
      '`map` ឲ្យបញ្ជីថ្មី ដែលមានធាតុមួយសម្រាប់ធាតុចាស់នីមួយៗ។',
    ),
    mc(
      'បញ្ជីសិស្សនីមួយៗមាន `id`, `name` និង `score`។ `key` ណាល្អជាងគេ?',
      [
        ['`student.id`', true],
        ['`student.score`', false],
        ['`Math.random()`', false],
        ['`index`', false],
      ],
      '`id` មិនស្ទួន ហើយមិនប្ដូរ។ ពិន្ទុអាចដូចគ្នា ហើយលេខរៀងអាចរំកិល។',
    ),
    mc(
      'តើ `key` ត្រូវដាក់នៅណា?',
      [
        ['លើធាតុក្រៅគេ ដែល `map` បង្កើត', true],
        ['លើ `<ul>`', false],
        ['ក្នុង `style.css`', false],
        ['លើ `h1` របស់ទំព័រ', false],
      ],
      'React ពិនិត្យ `key` លើធាតុនីមួយៗក្នុងបញ្ជី។',
    ),
    mc(
      'ហេតុអ្វី `{list.map((x) => { <li key={x}>{x}</li> })}` មិនបង្ហាញអ្វី?',
      [
        ['ព្រោះមាន `{ }` តែគ្មាន `return`', true],
        ['ព្រោះ `key` ខុស', false],
        ['ព្រោះ `map` ប្រើបានតែលេខ', false],
        ['ព្រោះ `li` ត្រូវការ `id`', false],
      ],
      'ប្រើ `( )` ក្រោយ `=>` ឬបន្ថែម `return`។',
    ),
    mc(
      'តើ `<DishCard {...dish} />` ធ្វើអ្វី?',
      [
        ['ផ្ញើអ្វីៗទាំងអស់ក្នុង `dish` ជា props', true],
        ['លុប `dish`', false],
        ['បង្កើត `DishCard` បី', false],
        ['បង្ហាញសញ្ញាចុចបីលើទំព័រ', false],
      ],
      'បើ `dish` មាន `name` និង `price` នោះ `DishCard` ទទួល `name` និង `price`។',
    ),
    mc(
      'អ្នកចង់បង្ហាញតែម្ហូបហឹរ។ លំដាប់ណាត្រឹមត្រូវ?',
      [
        ['`filter` សិន រួច `map`', true],
        ['`map` ទៅជា JSX សិន រួច `filter`', false],
        ['`push` សិន រួច `map`', false],
        ['`map` ពីរដង', false],
      ],
      'ច្រោះទិន្នន័យសិន រួចបំប្លែងអ្វីដែលនៅសល់។',
    ),
    trueFalse(
      'បើភ្លេច `key` ទំព័រទាំងមូលបាត់។',
      false,
      'ទំព័រនៅបង្ហាញ តែ React ព្រមាន ហើយអាចច្រឡំធាតុពេលបញ្ជីប្ដូរ។',
    ),
    trueFalse(
      'Component អាចអាន `key` របស់វាជា prop ធម្មតា។',
      false,
      '`key` សម្រាប់ React ប៉ុណ្ណោះ។ ផ្ញើ `id` ដាច់ដោយឡែក បើត្រូវការ។',
    ),
    trueFalse(
      'ដើម្បីបន្ថែមម្ហូបលើទំព័រ យើងបន្ថែមវាក្នុងបញ្ជីទិន្នន័យ ដោយមិនបាច់កែ JSX។',
      true,
      '`map` បង្កើតកាតមួយសម្រាប់ធាតុនីមួយៗដោយស្វ័យប្រវត្តិ។',
    ),
    fillBlank(
      'បំពេញពាក្យ៖ `<Dish ____={dish.id} name={dish.name} />` ជួយ React សម្គាល់ធាតុនីមួយៗក្នុងបញ្ជី។',
      ['key'],
      '`key` ជាឈ្មោះសម្គាល់ដែលមិនស្ទួន។',
    ),
  ],
});
