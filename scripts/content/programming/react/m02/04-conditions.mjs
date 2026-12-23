import {
  code,
  fillBlank,
  lesson,
  mc,
  playReact,
  table,
  TAILWIND_CSS,
  trueFalse,
} from '../helpers.mjs';

const PRODUCTS = `
const products = [
  { id: 1, name: "កាបូបកន្ទេល", price: 40000, icon: "👜", stock: 5, isNew: true },
  { id: 2, name: "ក្រមា", price: 12000, icon: "🧣", stock: 0, isNew: false },
  { id: 3, name: "ចានដី", price: 18000, icon: "🏺", stock: 2, isNew: false },
];
`.trim();

export const REACT_CONDITIONS = lesson({
  title: 'បង្ហាញ ឬលាក់៖ លក្ខខណ្ឌក្នុង JSX',
  slug: 'react-conditions',
  minutes: 55,
  objectives: [
    'ជ្រើសរវាង `? :`, `&&` និង `if` ឲ្យត្រូវនឹងស្ថានភាព។',
    'បង្ហាញសារសមរម្យពេលបញ្ជីទទេ។',
    'ជៀសវាងលេខ 0 ដែលលេចឡើងដោយចៃដន្យ។',
    'ប្ដូរ class និង attribute តាមទិន្នន័យ។',
  ],
  body: `
## ទំព័រពិតមានច្រើនស្ថានភាព

ហាងអនឡាញបង្ហាញ «អស់ពីស្តុក» លើផលិតផលខ្លះ «ថ្មី» លើផលិតផលខ្លះ ហើយ «រកមិនឃើញ» ពេលគ្មានអ្វីសោះ។ កូដតែមួយ តែរូបរាងខុសគ្នា តាមទិន្នន័យ។

អ្នកស្គាល់ឧបករណ៍ទាំងបីរួចហើយ។ មេរៀននេះបង្រៀនថា **ពេលណាប្រើមួយណា**។

${table(
  ['ស្ថានភាព', 'ប្រើ'],
  [
    ['បង្ហាញ **ក** ឬ **ខ**', '`? :`'],
    ['បង្ហាញ **ក** ឬ **មិនបង្ហាញអ្វី**', '`&&`'],
    ['រូបរាងខុសគ្នាទាំងស្រុង ឬលក្ខខណ្ឌច្រើន', '`if` មុន `return`'],
  ],
)}

## ក ឬ ខ៖ ? :

### ឧទាហរណ៍៖ មានស្តុក ឬអស់

${playReact(`
function Product({ name, stock }) {
  return (
    <p>
      <b>{name}</b>{" "}
      {stock > 0 ? <span>✅ នៅសល់ {stock}</span> : <span>❌ អស់ពីស្តុក</span>}
    </p>
  );
}

export default function App() {
  return (
    <>
      <Product name="កាបូបកន្ទេល" stock={5} />
      <Product name="ក្រមា" stock={0} />
    </>
  );
}
`)}

ផ្នែកទាំងពីរអាចជាអក្សរ ឬជា JSX។ បើ JSX វែង ដាក់វាក្នុង \`( )\` ហើយចុះបន្ទាត់។

## បង្ហាញ ឬមិនបង្ហាញ៖ &&

### ឧទាហរណ៍៖ ស្លាកថ្មី

${playReact(`
function Product({ name, isNew }) {
  return (
    <p>
      <b>{name}</b> {isNew && <mark>ថ្មី</mark>}
    </p>
  );
}

export default function App() {
  return (
    <>
      <Product name="កាបូបកន្ទេល" isNew />
      <Product name="ក្រមា" />
    </>
  );
}
`)}

បើ \`isNew\` ពិត React បង្ហាញ \`<mark>\`។ បើមិនពិត វាមិនបង្ហាញអ្វី។

### លេខ 0 ដែលមិនបានអញ្ជើញ

ប្រយ័ត្ន! \`&&\` ឲ្យតម្លៃខាងឆ្វេង បើវាមិនពិត។ ហើយលេខ \`0\` មិនពិត តែ React **បង្ហាញលេខ**៖

${playReact(`
export default function App() {
  const messages = [];

  return (
    <>
      <p>ខុស៖ {messages.length && <b>អ្នកមានសារ!</b>}</p>
      <p>ត្រូវ៖ {messages.length > 0 && <b>អ្នកមានសារ!</b>}</p>
    </>
  );
}
`)}

បន្ទាត់ទីមួយបង្ហាញ «0»។ ដំណោះស្រាយ៖ ធ្វើឲ្យខាងឆ្វេងជាសំណួរ **មែនឬទេ** ដូចជា \`messages.length > 0\`។

សាកដាក់ \`["សួស្ដី"]\` ក្នុង \`messages\`។

## រូបរាងខុសគ្នាទាំងស្រុង៖ if

ពេលបញ្ជីទទេ យើងមិនចង់បាន \`<ul>\` ទទេទេ។ សរសេរ \`if\` ហើយ \`return\` មុន៖

### ឧទាហរណ៍៖ បញ្ជីទទេ

${playReact(`
function ProductList({ products }) {
  if (products.length === 0) {
    return <p>🔍 រកមិនឃើញផលិតផលទេ។ សូមសាកពាក្យផ្សេង។</p>;
  }

  return (
    <ul>
      {products.map((product) => (
        <li key={product.id}>{product.name}</li>
      ))}
    </ul>
  );
}

export default function App() {
  return (
    <>
      <h2>សិប្បកម្ម</h2>
      <ProductList products={[{ id: 1, name: "ក្រមា" }, { id: 2, name: "ចានដី" }]} />
      <h2>គ្រឿងសង្ហារិម</h2>
      <ProductList products={[]} />
    </>
  );
}
`)}

ពេល \`return\` ដំណើរការ អនុគមន៍ឈប់។ ដូច្នេះកូដខាងក្រោម \`if\` ដឹងច្បាស់ថាមានផលិតផលយ៉ាងតិចមួយ។

ជានិច្ចកាល សួរខ្លួនឯងថា៖ **ចុះបើបញ្ជីនេះទទេ?** ទំព័រទទេធ្វើឲ្យអ្នកប្រើគិតថាវាខូច។

### មិនបង្ហាញអ្វីទាំងអស់

Component អាចឲ្យ \`null\` មានន័យថា «គ្មានអ្វីត្រូវបង្ហាញ»៖

${code(
  `
function Warning({ stock }) {
  if (stock > 3) return null;
  return <p>⚠️ នៅសល់តែ {stock} ប៉ុណ្ណោះ!</p>;
}
`,
  'jsx',
)}

## លក្ខខណ្ឌច្រើន

### ឧទាហរណ៍៖ និទ្ទេស

កុំដាក់ \`? :\` ក្នុង \`? :\`។ ប្រើ \`if\` ដើម្បីជ្រើសតម្លៃ រួចប្រើវាក្នុង JSX៖

${playReact(`
function Result({ name, score }) {
  let message = "ត្រូវរៀនបន្ថែម 💪";
  if (score >= 80) {
    message = "ល្អណាស់ 🌟";
  } else if (score >= 50) {
    message = "ជាប់ 👍";
  }

  return (
    <p>
      {name}៖ {score} — {message}
    </p>
  );
}

export default function App() {
  return (
    <>
      <Result name="សុខា" score={92} />
      <Result name="ម៉ាលី" score={65} />
      <Result name="ដារ៉ា" score={38} />
    </>
  );
}
`)}

## ប្ដូរ class និង attribute

លក្ខខណ្ឌមិនមែនសម្រាប់តែ tag ទេ។ វាអាចជ្រើស class ឬបិទប៊ូតុង៖

### ឧទាហរណ៍៖ ប៊ូតុងបិទពេលអស់

${playReact(
  `
function BuyButton({ stock }) {
  const isSoldOut = stock === 0;

  return (
    <button
      disabled={isSoldOut}
      className={
        isSoldOut
          ? "rounded-lg bg-slate-200 px-4 py-2 text-slate-600"
          : "rounded-lg bg-green-700 px-4 py-2 text-white hover:bg-green-800"
      }
    >
      {isSoldOut ? "អស់ពីស្តុក" : "ទិញ"}
    </button>
  );
}

export default function App() {
  return (
    <div className="flex gap-4 bg-white p-6">
      <BuyButton stock={5} />
      <BuyButton stock={0} />
    </div>
  );
}
`,
  { css: TAILWIND_CSS },
)}

- \`isSoldOut\` ដាក់ឈ្មោះឲ្យលក្ខខណ្ឌ ដូច្នេះយើងសរសេរវាតែម្ដង។
- \`disabled={isSoldOut}\` ពិតជាបិទប៊ូតុង មិនមែនគ្រាន់តែប្ដូរពណ៌ទេ។
- សរសេរឈ្មោះ class **ពេញ** ជានិច្ច។ Tailwind រកមិនឃើញ class ដែលផ្គុំពីបំណែក ដូចជា \`"bg-" + color\`។

## កំហុសដែលជួបញឹកញាប់

- **\`items.length && …\`** — បង្ហាញលេខ 0។ សរសេរ \`items.length > 0 && …\`។
- **សរសេរ \`if\` ក្នុង JSX** — ដាក់វាមុន \`return\`។
- **ប្រើ \`=\` ជំនួស \`===\`** — \`if (stock = 0)\` ដាក់តម្លៃ មិនមែនប្រៀបធៀបទេ។
- **\`? :\` ជាន់គ្នាច្រើន** — ពិបាកអាន។ ប្ដូរទៅ \`if\` ឬបំបែកជា component ថ្មី។
`,
  task: `
បញ្ចប់វិចិត្រសាលផលិតផលរបស់ហាងសិប្បកម្ម៖

1. បើ \`isNew\` ពិត បង្ហាញស្លាក «ថ្មី» ដោយ \`&&\`។
2. បើ \`stock\` ស្មើ 0 បង្ហាញ «អស់ពីស្តុក» បើមិនដូច្នោះ បង្ហាញតម្លៃ។
3. បើ \`stock\` នៅចន្លោះ 1 និង 3 បន្ថែម «នៅសល់តិច!»។
4. ឲ្យកាតដែលអស់ពីស្តុកមាន class \`opacity-60\` បន្ថែម។
5. បើ \`products\` ទទេ \`Gallery\` បង្ហាញ «មិនទាន់មានផលិតផលទេ»។ សាកវាដោយប្ដូរ \`products={products}\` ទៅ \`products={[]}\`។

${playReact(
  `
${PRODUCTS}

function ProductCard({ name, price, icon, stock, isNew }) {
  return (
    <li className="rounded-xl bg-white p-4 shadow-md">
      <p className="text-5xl">{icon}</p>
      <h2 className="mt-2 font-bold leading-relaxed">{name}</h2>
      <p>{price} រៀល</p>
    </li>
  );
}

function Gallery({ products }) {
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} {...product} />
      ))}
    </ul>
  );
}

export default function App() {
  return (
    <main className="bg-slate-100 p-4 text-slate-900">
      <h1 className="mb-4 text-2xl font-bold leading-relaxed">ហាងសិប្បកម្ម</h1>
      <Gallery products={products} />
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
${PRODUCTS}

function ProductCard({ name, price, icon, stock, isNew }) {
  const isSoldOut = stock === 0;
  const card = "rounded-xl bg-white p-4 shadow-md";

  return (
    <li className={isSoldOut ? card + " opacity-60" : card}>
      <p className="text-5xl">{icon}</p>
      <h2 className="mt-2 font-bold leading-relaxed">
        {name}{" "}
        {isNew && (
          <span className="rounded bg-green-100 px-2 text-sm text-green-900">
            ថ្មី
          </span>
        )}
      </h2>
      <p>{isSoldOut ? "អស់ពីស្តុក" : \`\${price} រៀល\`}</p>
      {stock >= 1 && stock <= 3 && (
        <p className="text-red-700">នៅសល់តិច!</p>
      )}
    </li>
  );
}

function Gallery({ products }) {
  if (products.length === 0) {
    return <p className="leading-loose">មិនទាន់មានផលិតផលទេ</p>;
  }

  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} {...product} />
      ))}
    </ul>
  );
}

export default function App() {
  return (
    <main className="bg-slate-100 p-4 text-slate-900">
      <h1 className="mb-4 text-2xl font-bold leading-relaxed">ហាងសិប្បកម្ម</h1>
      <Gallery products={products} />
    </main>
  );
}
`,
  { css: TAILWIND_CSS },
)}

\`card + " opacity-60"\` ប្រើបាន ព្រោះឈ្មោះ class នីមួយៗសរសេរពេញ។ កុំភ្លេចដកឃ្លាមុន \`opacity-60\`។

ឥឡូវអ្នកមានវិចិត្រសាលពេញលេញ តែវានៅស្ងៀម។ ជំពូកក្រោយ យើងឲ្យវាឆ្លើយតបពេលគេចុច ដោយ **state**។
`,
  keyPoints: [
    '`? :` សម្រាប់ជ្រើសមួយក្នុងចំណោមពីរ ហើយ `&&` សម្រាប់បង្ហាញ ឬមិនបង្ហាញ។',
    'ខាងឆ្វេង `&&` គួរជាសំណួរមែនឬទេ ដូចជា `items.length > 0`។',
    'ប្រើ `if` មុន `return` ពេលរូបរាងខុសគ្នាទាំងស្រុង។',
    '`return null` មានន័យថាមិនបង្ហាញអ្វី។',
    'គិតពីបញ្ជីទទេជានិច្ច ហើយបង្ហាញសារសមរម្យ។',
    'លក្ខខណ្ឌក៏អាចជ្រើស `className` និង `disabled` ដែរ។',
  ],
  questions: [
    mc(
      'អ្នកចង់បង្ហាញស្លាក «ថ្មី» តែពេល `isNew` ពិត បើមិនពិត មិនបង្ហាញអ្វី។ កូដណាខ្លី និងត្រឹមត្រូវ?',
      [
        ['`{isNew && <b>ថ្មី</b>}`', true],
        ['`{isNew || <b>ថ្មី</b>}`', false],
        ['`{if (isNew) <b>ថ្មី</b>}`', false],
        ['`{isNew = <b>ថ្មី</b>}`', false],
      ],
      '`&&` ឲ្យខាងស្ដាំតែពេលខាងឆ្វេងពិត។',
    ),
    mc(
      'មាន `const cart = []`។ តើ `{cart.length && <p>មានទំនិញ</p>}` បង្ហាញអ្វី?',
      [
        ['លេខ `0`', true],
        ['«មានទំនិញ»', false],
        ['គ្មានអ្វីសោះ', false],
        ['`false`', false],
      ],
      '`cart.length` ស្មើ 0 ហើយ React បង្ហាញលេខ។ ប្រើ `cart.length > 0`។',
    ),
    mc(
      'Component មួយមិនចង់បង្ហាញអ្វីសោះ។ តើវាគួរ `return` អ្វី?',
      [
        ['`null`', true],
        ['`"null"`', false],
        ['`0`', false],
        ['`<null />`', false],
      ],
      '`null` ប្រាប់ React ថាគ្មានអ្វីត្រូវបង្ហាញ។',
    ),
    mc(
      'បញ្ជីទទេត្រូវបង្ហាញសារពេញទំព័រ ជំនួសតារាង។ វិធីណាងាយអានជាងគេ?',
      [
        ['`if` ដែល `return` សារ មុន `return` ធម្មតា', true],
        ['`? :` បីជាន់', false],
        ['សរសេរ component ពីរដង', false],
        ['លាក់តារាងដោយ CSS', false],
      ],
      '`return` មុនធ្វើឲ្យផ្នែកខាងក្រោមនៅសាមញ្ញ។',
    ),
    mc(
      'តើ `disabled={stock === 0}` ធ្វើអ្វី?',
      [
        ['បិទប៊ូតុងពេលស្តុកស្មើ 0', true],
        ['ប្ដូរស្តុកទៅ 0', false],
        ['លុបប៊ូតុងចេញពីទំព័រ', false],
        ['បិទប៊ូតុងជានិច្ច', false],
      ],
      '`===` ប្រៀបធៀប ហើយឲ្យ `true` ឬ `false` ទៅ `disabled`។',
    ),
    mc(
      'កូដណាល្អសម្រាប់ Tailwind?',
      [
        ['`className={isOpen ? "bg-green-700" : "bg-red-700"}`', true],
        ['`className={"bg-" + color + "-700"}`', false],
        ['`className={bg-green-700}`', false],
        ['`class={isOpen}`', false],
      ],
      'Tailwind រកឈ្មោះ class ពេញក្នុងកូដ។ បំណែកដែលផ្គុំក្រោយ វារកមិនឃើញ។',
    ),
    trueFalse(
      'យើងអាចសរសេរ `if` ផ្ទាល់ក្នុង `{ }` របស់ JSX។',
      false,
      'សរសេរ `if` មុន `return` ឬប្រើ `? :` ក្នុង JSX។',
    ),
    trueFalse(
      'ពេល `return` ដំណើរការក្នុង `if` កូដខាងក្រោមក្នុងអនុគមន៍នោះមិនដំណើរការទេ។',
      true,
      '`return` បញ្ចប់អនុគមន៍ភ្លាម។',
    ),
    trueFalse(
      'ពេលបញ្ជីទទេ ល្អបំផុតគឺទុកទំព័រឲ្យនៅទទេ។',
      false,
      'អ្នកប្រើនឹងគិតថាទំព័រខូច។ បង្ហាញសារប្រាប់ពួកគេ។',
    ),
    fillBlank(
      'បំពេញសញ្ញា៖ `{stock > 0 ____ <p>មាន</p> : <p>អស់</p>}`។',
      ['?'],
      '`? :` ត្រូវមានផ្នែកទាំងពីរ៖ ក្រោយ `?` ពេលពិត ក្រោយ `:` ពេលមិនពិត។',
    ),
  ],
});
