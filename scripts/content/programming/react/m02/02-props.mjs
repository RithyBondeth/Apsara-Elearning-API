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

export const REACT_PROPS = lesson({
  title: 'Props៖ កាតមួយ សម្រាប់ផលិតផលច្រើន',
  slug: 'react-props',
  minutes: 55,
  objectives: [
    'ផ្ញើព័ត៌មានពីមេទៅកូន ដោយ props។',
    'ទទួល props ដោយ `{ name, price }`។',
    'ផ្ញើអក្សរ លេខ `true` និងតម្លៃដើម។',
    'ប្រើ `children` ដើម្បីដាក់អ្វីក៏បានក្នុងប្រអប់។',
  ],
  body: `
## បញ្ហា៖ កាតដូចគ្នាទាំងអស់

មេរៀនមុន \`<Rule />\` ពីរដង បង្ហាញអក្សរដូចគ្នាពីរដង។ ល្អសម្រាប់ច្បាប់ តែមិនល្អសម្រាប់ម្ហូប៖ យើងចង់បាន **រូបរាងដូចគ្នា តែព័ត៌មានខុសគ្នា**។

គិតពីទម្រង់ចុះឈ្មោះលើក្រដាស។ ទម្រង់មានតែមួយ តែសិស្សម្នាក់ៗបំពេញឈ្មោះខុសគ្នា។ **Props** គឺជាអ្វីដែលយើងបំពេញក្នុងទម្រង់។

## ផ្ញើ និងទទួល

### ឧទាហរណ៍៖ ម្ហូបបីមុខ

${playReact(`
function Dish({ name, price }) {
  return (
    <p>
      <b>{name}</b> — {price} រៀល
    </p>
  );
}

export default function App() {
  return (
    <div>
      <Dish name="នំបញ្ចុក" price={6000} />
      <Dish name="អាម៉ុក" price={12000} />
      <Dish name="សម្លកកូរ" price={10000} />
    </div>
  );
}
`)}

- **មេផ្ញើ**៖ \`App\` សរសេរ \`name="នំបញ្ចុក"\` ដូច attribute របស់ HTML។ ឈ្មោះ \`name\` និង \`price\` អ្នកជ្រើសឯង។
- **កូនទទួល**៖ \`Dish\` បំបែក \`{ name, price }\` ក្នុងវង់ក្រចក ដូចដែលអ្នករៀនក្នុងជំពូកទី 1។

មើលផែនទី៖ ប្រអប់ពណ៌ខៀវបង្ហាញ props របស់ \`Dish\` នីមួយៗ។

សាកបន្ថែម \`<Dish />\` ទីបួន ជាមួយម្ហូបដែលអ្នកចូលចិត្ត។

### props ជាវត្ថុមួយ

ពីក្រោយឆាក React ប្រមូលអ្វីដែលអ្នកផ្ញើជា **វត្ថុមួយ** រួចហៅអនុគមន៍របស់អ្នក។ កូដពីរនេះធ្វើដូចគ្នា៖

${code(
  `
function Dish(props) {
  return <b>{props.name}</b>;
}

function Dish({ name }) {
  return <b>{name}</b>;
}
`,
  'jsx',
)}

អ្នកនឹងឃើញទាំងពីរបែប។ បែបទីពីរខ្លីជាង ហើយប្រាប់ភ្លាមថា component ត្រូវការអ្វី។

## ផ្ញើតម្លៃប្រភេទផ្សេងៗ

${table(
  ['ប្រភេទ', 'សរសេរ'],
  [
    ['អក្សរ', '`name="អាម៉ុក"`'],
    ['លេខ', '`price={12000}`'],
    ['ពិត ឬមិនពិត', '`isSpicy={true}` ឬខ្លី `isSpicy`'],
    ['អថេរ', '`name={dishName}`'],
    ['បញ្ជី ឬវត្ថុ', '`tags={["ហឹរ", "ថ្មី"]}`'],
  ],
)}

អក្សរថេរប្រើសញ្ញាសម្រង់។ អ្វីផ្សេងទៀតទាំងអស់ប្រើ \`{ }\`។

### ឧទាហរណ៍៖ លេខ ឬអក្សរ?

${playReact(`
function Total({ price, delivery }) {
  return <p>សរុប៖ {price + delivery} រៀល</p>;
}

export default function App() {
  return (
    <>
      <Total price={6000} delivery={2000} />
      <Total price="6000" delivery="2000" />
    </>
  );
}
`)}

បន្ទាត់ទីពីរឲ្យ 60002000! \`"6000"\` ជាអក្សរ ដូច្នេះ \`+\` តភ្ជាប់វា។ លេខត្រូវនៅក្នុង \`{ }\` ជានិច្ច។

## តម្លៃដើម

ពេលខ្លះ props មួយមិនចាំបាច់ផ្ញើ។ ដាក់ \`=\` ដើម្បីឲ្យតម្លៃដើម៖

${playReact(`
function Dish({ name, price, unit = "ចាន", isNew = false }) {
  return (
    <p>
      {isNew ? "🆕 " : ""}
      <b>{name}</b> — {price} រៀល ក្នុង 1 {unit}
    </p>
  );
}

export default function App() {
  return (
    <>
      <Dish name="នំបញ្ចុក" price={6000} />
      <Dish name="ទឹកក្រូច" price={5000} unit="កែវ" isNew />
    </>
  );
}
`)}

\`Dish\` ទីមួយមិនបានផ្ញើ \`unit\` ដូច្នេះវាប្រើ «ចាន»។ មើលផែនទី៖ វាបង្ហាញតែអ្វីដែល **បានផ្ញើ** ប៉ុណ្ណោះ។

## children៖ អ្វីដែលនៅចន្លោះ tag

រហូតមកដល់ពេលនេះ component របស់យើងបិទភ្លាមដោយ \`/>\`។ តែវាក៏អាចមានអ្វីនៅខាងក្នុង ដូច \`<div>…</div>\` ដែរ។ React ផ្ញើផ្នែកខាងក្នុងនោះជា prop ពិសេសឈ្មោះ \`children\`។

### ឧទាហរណ៍៖ ប្រអប់សម្រាប់អ្វីក៏បាន

${playReact(
  `
function Card({ title, children }) {
  return (
    <section className="rounded-xl bg-white p-5 text-slate-900 shadow-md">
      <h2 className="text-lg font-bold leading-relaxed">{title}</h2>
      {children}
    </section>
  );
}

export default function App() {
  return (
    <div className="space-y-4 bg-slate-100 p-4">
      <Card title="ម៉ោងបើក">
        <p className="leading-loose">ពីម៉ោង 6 ដល់ម៉ោង 10 ព្រឹក</p>
      </Card>
      <Card title="ទំនាក់ទំនង">
        <p className="leading-loose">ផ្សារថ្មី តូបលេខ 12</p>
        <a href="#" className="text-blue-700 underline">មើលផែនទី</a>
      </Card>
    </div>
  );
}
`,
  { css: TAILWIND_CSS },
)}

\`Card\` មិនដឹងថាមានអ្វីនៅក្នុងវាទេ។ វាផ្ដល់តែស៊ុម គម្លាត និងចំណងជើង។ នេះជាវិធីល្អបំផុតដើម្បីប្រើ class វែងៗរបស់ Tailwind ម្ដងគត់ ជំនួសការចម្លងវាគ្រប់កន្លែង។

## props ដើរតែម្ខាង

ព័ត៌មានដើរពី **មេ** ទៅ **កូន** ដូចទឹកហូរចុះ។ កូនអាន props បាន តែ **កុំប្ដូរវា**៖

${code(
  `
function Dish({ name, price }) {
  price = price - 1000; // កុំធ្វើបែបនេះ
  return <b>{price}</b>;
}
`,
  'jsx',
)}

ត្រូវការតម្លៃផ្សេង? បង្កើតអថេរថ្មី៖ \`const sale = price - 1000;\`។

ចុះបើតម្លៃត្រូវប្ដូរពេលគេចុច? នោះជាការងាររបស់ **state** ក្នុងជំពូកទី 3។

## កំហុសដែលជួបញឹកញាប់

- **ភ្លេច \`{ }\` ពេលទទួល** — \`function Dish(name)\` ឲ្យ \`name\` ជាវត្ថុ props ទាំងមូល ហើយ React ប្រាប់ថាបង្ហាញវត្ថុមិនបាន។ សរសេរ \`function Dish({ name })\`។
- **ឈ្មោះមិនដូចគ្នា** — ផ្ញើ \`title\` តែទទួល \`name\`។ អ្នកទទួល \`undefined\` ហើយកន្លែងនោះទទេ។
- **ដាក់លេខក្នុងសញ្ញាសម្រង់** — \`price="6000"\` ជាអក្សរ។

កូដនេះបង្ហាញតម្លៃ តែឈ្មោះបាត់។ ប្រៀបធៀបផែនទីជាមួយបន្ទាត់ទីមួយ រួចរកមូលហេតុ៖

${playReact(`
function Book({ title, price }) {
  return (
    <p>
      📘 <b>{title}</b> — {price} រៀល
    </p>
  );
}

export default function App() {
  return <Book name="ទុំទាវ" price={15000} />;
}
`)}

ចម្លើយ៖ \`App\` ផ្ញើ \`name\` តែ \`Book\` រង់ចាំ \`title\`។ ប្ដូរម្ខាងឲ្យដូចគ្នា។
`,
  task: `
បង្កើតកាតសមាជិកក្រុម៖

1. សរសេរ \`Member\` ដែលទទួល \`name\`, \`role\`, \`emoji\` និង \`isLeader\`។
2. ឲ្យ \`emoji\` មានតម្លៃដើម \`"🙂"\` និង \`isLeader\` មានតម្លៃដើម \`false\`។
3. បើ \`isLeader\` ពិត បន្ថែមអក្សរ «(ប្រធានក្រុម)» ក្រោយឈ្មោះ។
4. ប្រើវាបីដងក្នុង \`Team\`៖ ម្នាក់ជាប្រធានក្រុម ម្នាក់មាន emoji ផ្ទាល់ខ្លួន និងម្នាក់ទៀតផ្ញើតែឈ្មោះ និងតួនាទី។

\`Team\` ប្រើ \`children\` រួចហើយ។

${playReact(
  `
function Team({ title, children }) {
  return (
    <section className="space-y-3 bg-white p-5 text-slate-900">
      <h2 className="text-xl font-bold leading-relaxed">{title}</h2>
      {children}
    </section>
  );
}

function Member() {
  return <p>TODO</p>;
}

export default function App() {
  return (
    <Team title="ក្រុមគម្រោងវិទ្យាសាស្ត្រ">
      <Member />
    </Team>
  );
}
`,
  { css: TAILWIND_CSS },
)}
`,
  answer: `
${playReact(
  `
function Team({ title, children }) {
  return (
    <section className="space-y-3 bg-white p-5 text-slate-900">
      <h2 className="text-xl font-bold leading-relaxed">{title}</h2>
      {children}
    </section>
  );
}

function Member({ name, role, emoji = "🙂", isLeader = false }) {
  return (
    <p className="rounded-lg bg-slate-100 p-3 leading-loose">
      {emoji} <b>{name}</b> {isLeader ? "(ប្រធានក្រុម)" : ""} — {role}
    </p>
  );
}

export default function App() {
  return (
    <Team title="ក្រុមគម្រោងវិទ្យាសាស្ត្រ">
      <Member name="សុភា" role="ធ្វើបទបង្ហាញ" isLeader />
      <Member name="ដារ៉ា" role="វាស់ទិន្នន័យ" emoji="📏" />
      <Member name="ម៉ាលី" role="សរសេររបាយការណ៍" />
    </Team>
  );
}
`,
  { css: TAILWIND_CSS },
)}

មើលផែនទី៖ \`Member\` នីមួយៗបង្ហាញតែ props ដែលអ្នកបានផ្ញើ។
`,
  keyPoints: [
    'Props ជាព័ត៌មានដែលមេផ្ញើឲ្យកូន ដូច attribute របស់ HTML។',
    'កូនទទួលវាដោយ `function Dish({ name, price })`។',
    'អក្សរថេរប្រើ `" "` តម្លៃផ្សេងទៀតប្រើ `{ }`។',
    '`unit = "ចាន"` ឲ្យតម្លៃដើម ពេលមេមិនផ្ញើ។',
    '`children` ជាអ្វីដែលនៅចន្លោះ tag បើក និង tag បិទ។',
    'កូនអាន props តែមិនប្ដូរវា។',
  ],
  questions: [
    mc(
      'តើ props ជាអ្វី?',
      [
        ['ព័ត៌មានដែលមេផ្ញើឲ្យកូន', true],
        ['ឯកសារសម្រាប់ដាក់ពណ៌', false],
        ['ពាក្យបញ្ជារបស់ Git', false],
        ['កំហុសក្នុង Console', false],
      ],
      'ដូចការបំពេញទម្រង់៖ ទម្រង់តែមួយ ព័ត៌មានខុសគ្នា។',
    ),
    mc(
      'កូដណាផ្ញើ `price` ជា **លេខ** 6000?',
      [
        ['`<Dish price={6000} />`', true],
        ['`<Dish price="6000" />`', false],
        ['`<Dish price=6000 />`', false],
        ['`<Dish {price: 6000} />`', false],
      ],
      'ក្នុងសញ្ញាសម្រង់ វាជាអក្សរ។ លេខត្រូវនៅក្នុង `{ }`។',
    ),
    mc(
      'មាន `<Book title="ទុំទាវ" />`។ កូដណាទទួលត្រឹមត្រូវ?',
      [
        ['`function Book({ title })`', true],
        ['`function Book(title)`', false],
        ['`function Book({ name })`', false],
        ['`function Book[title]`', false],
      ],
      'React ផ្ញើវត្ថុមួយ ដូច្នេះត្រូវបំបែកវាដោយ `{ }` ហើយឈ្មោះត្រូវដូចគ្នា។',
    ),
    mc(
      'មាន `function Tea({ size = "តូច" })` ហើយយើងសរសេរ `<Tea />`។ តើ `size` ជាអ្វី?',
      [
        ['`"តូច"`', true],
        ['`undefined`', false],
        ['`""`', false],
        ['`true`', false],
      ],
      'មេមិនបានផ្ញើ `size` ដូច្នេះវាប្រើតម្លៃដើម។',
    ),
    mc(
      'ក្នុង `<Card><p>សួស្ដី</p></Card>` តើ `<p>` ទៅដល់ `Card` តាម prop ឈ្មោះអ្វី?',
      [
        ['`children`', true],
        ['`content`', false],
        ['`inside`', false],
        ['`p`', false],
      ],
      'អ្វីៗចន្លោះ tag បើក និងបិទ ក្លាយជា `children`។',
    ),
    mc(
      'តើ `<Dish isNew />` មានន័យដូចអ្វី?',
      [
        ['`<Dish isNew={true} />`', true],
        ['`<Dish isNew={false} />`', false],
        ['`<Dish isNew="" />`', false],
        ['`<Dish />`', false],
      ],
      'សរសេរតែឈ្មោះ prop មានន័យថា `true`។',
    ),
    trueFalse(
      'កូនគួរប្ដូរតម្លៃ props ដែលវាទទួល។',
      false,
      'Props សម្រាប់អានប៉ុណ្ណោះ។ បង្កើតអថេរថ្មី បើត្រូវការតម្លៃផ្សេង។',
    ),
    trueFalse(
      'Component តែមួយអាចបង្ហាញព័ត៌មានខុសគ្នា អាស្រ័យលើ props។',
      true,
      'នេះហើយជាមូលហេតុដែលយើងប្រើ props។',
    ),
    trueFalse(
      'បើផ្ញើ `title` តែទទួល `name` React បង្ហាញកំហុសក្រហមជានិច្ច។',
      false,
      '`name` គ្រាន់តែជា `undefined` ហើយកន្លែងនោះទទេ។ ពិនិត្យឈ្មោះក្នុងផែនទី component។',
    ),
    fillBlank(
      'បំពេញពាក្យ៖ `function Box({ ____ }) { return <div>{____}</div>; }` បង្ហាញអ្វីដែលនៅចន្លោះ `<Box>` និង `</Box>`។ (ពាក្យដដែលទាំងពីរកន្លែង)',
      ['children'],
      'React ដាក់ផ្នែកខាងក្នុងទាំងអស់ក្នុង prop ឈ្មោះ `children`។',
    ),
  ],
});
