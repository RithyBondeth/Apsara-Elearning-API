import {
  fig,
  fillBlank,
  lesson,
  mc,
  playReact,
  table,
  TAILWIND_CSS,
  trueFalse,
} from '../helpers.mjs';

export const REACT_SHARE_STATE = lesson({
  title: 'ឲ្យ component ចែករំលែក state',
  slug: 'react-share-state',
  minutes: 60,
  objectives: [
    'ផ្លាស់ state ពីកូនឡើងទៅមេ ពេលមានអ្នកប្រើវាច្រើន។',
    'ផ្ញើតម្លៃចុះដោយ props ហើយផ្ញើដំណឹងឡើងដោយអនុគមន៍ `on…`។',
    'ធ្វើឲ្យមានតែប្រអប់មួយបើកក្នុងពេលតែមួយ។',
    'ជៀសវាងការចម្លង props ទៅក្នុង state។',
  ],
  body: `
## អ្នកជិតខាងដែលមិននិយាយគ្នា

Component នីមួយៗមាន state ផ្ទាល់ខ្លួន។ ជាធម្មតានោះល្អ។ តែចុះបើ **ក្បាលទំព័រ** ត្រូវដឹងថាគេចុច «ទិញ» ប៉ុន្មានដងនៅខាងក្រោម?

### ឧទាហរណ៍៖ កន្ត្រកដែលមិនដឹង

ចុច «ទិញ» ពីរបីដង ហើយមើលក្បាលទំព័រ៖

${playReact(`
import { useState } from "react";

function Header() {
  return <p>🛒 កន្ត្រក៖ ?</p>;
}

function Product({ name }) {
  const [count, setCount] = useState(0);

  return (
    <p>
      {name} <button onClick={() => setCount(count + 1)}>ទិញ ({count})</button>
    </p>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <Product name="នំបញ្ចុក" />
      <Product name="អាម៉ុក" />
    </>
  );
}
`)}

\`count\` នៅជាប់ក្នុង \`Product\`។ \`Header\` ជាអ្នកជិតខាង វាមើលមិនឃើញក្នុងផ្ទះអ្នកដទៃទេ។

## លើក state ឡើង

ដំណោះស្រាយមានបីជំហាន ហើយអ្នកប្រើវារាល់ពេល៖

1. **លុប** state ពីកូន។
2. **បង្កើត** វាក្នុងមេដែលគ្របលើអ្នកត្រូវការទាំងអស់។
3. **ផ្ញើចុះ** តម្លៃ និងអនុគមន៍សម្រាប់ប្ដូរ ជា props។

អ្នកសរសេរកម្មវិធីហៅវាថា **lifting state up** មានន័យថា «លើក state ឡើង»។

### ឧទាហរណ៍៖ កន្ត្រកដែលដឹង

${playReact(`
import { useState } from "react";

function Header({ total }) {
  return <p>🛒 កន្ត្រក៖ {total}</p>;
}

function Product({ name, count, onBuy }) {
  return (
    <p>
      {name} <button onClick={onBuy}>ទិញ ({count})</button>
    </p>
  );
}

export default function App() {
  const [counts, setCounts] = useState({ noodles: 0, amok: 0 });

  return (
    <>
      <Header total={counts.noodles + counts.amok} />
      <Product
        name="នំបញ្ចុក"
        count={counts.noodles}
        onBuy={() => setCounts({ ...counts, noodles: counts.noodles + 1 })}
      />
      <Product
        name="អាម៉ុក"
        count={counts.amok}
        onBuy={() => setCounts({ ...counts, amok: counts.amok + 1 })}
      />
    </>
  );
}
`)}

មើលផែនទី៖ ប្រអប់ពណ៌លឿង (state) ឥឡូវនៅតែក្នុង \`App\`។ \`Product\` មានតែ props។

### ចុះ និងឡើង

${fig(
  'state-flow',
  'ព្រួញពណ៌ខៀវចុះពី App ទៅ Header និង Product ហើយព្រួញពណ៌ទឹកក្រូចឡើងពី Product ទៅ App',
  'ទិន្នន័យចុះ (ខៀវ) ដំណឹងឡើង (ទឹកក្រូច)។',
)}

- **ទិន្នន័យចុះ**៖ \`App\` ផ្ញើ \`count\` ទៅ \`Product\`។
- **ដំណឹងឡើង**៖ \`Product\` ហៅ \`onBuy\` ដើម្បីប្រាប់ថា «គេចុចហើយ!»

គិតពីភោជនីយដ្ឋាន។ អ្នករត់តុ (\`Product\`) មិនចូលធ្វើម្ហូបទេ។ អ្នករត់តុប្រាប់ចុងភៅ (\`App\`) ថាមានកុម្ម៉ង់។ ចុងភៅសម្រេចថាធ្វើអ្វី រួចម្ហូបចេញមកវិញ។

ទម្លាប់ដាក់ឈ្មោះ៖ prop ដែលជាដំណឹងផ្ដើមដោយ \`on\` (\`onBuy\`, \`onDelete\`) ហើយអនុគមន៍ដែលធ្វើការផ្ដើមដោយ \`handle\` (\`handleBuy\`)។ ឈ្មោះ \`onBuy\` អ្នកបង្កើតឯង។ React ស្គាល់តែ \`onClick\`, \`onChange\` និងព្រឹត្តិការណ៍ផ្សេងលើ **tag HTML** ប៉ុណ្ណោះ។

## បើកតែមួយក្នុងពេលតែមួយ

មេរៀន state យើងមានសំណួរដែលបើកបាន **ទាំងអស់**។ ឥឡូវយើងចង់ឲ្យបើកមួយ បិទមួយទៀត។

កុំទុក \`isOpen\` ច្រើន។ ទុក **លេខសម្គាល់** តែមួយក្នុងមេ៖ «មួយណាបើក?»

### ឧទាហរណ៍៖ សំណួរញឹកញាប់

${playReact(
  `
import { useState } from "react";

const faqs = [
  { id: 1, question: "ចុះឈ្មោះនៅណា?", answer: "នៅការិយាល័យ ជាន់ទី 1។" },
  { id: 2, question: "ត្រូវយកអ្វីមក?", answer: "សៀវភៅតាមដាន និងរូបថត។" },
  { id: 3, question: "បង់ប្រាក់ទេ?", answer: "ទេ ឥតគិតថ្លៃ។" },
];

function Faq({ question, answer, isOpen, onToggle }) {
  return (
    <section className="rounded-lg bg-white p-3 shadow-sm">
      <button
        className="w-full text-left font-bold leading-loose"
        aria-expanded={isOpen}
        onClick={onToggle}
      >
        {isOpen ? "▼" : "▶"} {question}
      </button>
      {isOpen && <p className="leading-loose">{answer}</p>}
    </section>
  );
}

export default function App() {
  const [openId, setOpenId] = useState(1);

  return (
    <main className="space-y-2 bg-slate-100 p-4 text-slate-900">
      {faqs.map((faq) => (
        <Faq
          key={faq.id}
          question={faq.question}
          answer={faq.answer}
          isOpen={faq.id === openId}
          onToggle={() => setOpenId(faq.id === openId ? null : faq.id)}
        />
      ))}
    </main>
  );
}
`,
  { css: TAILWIND_CSS },
)}

\`openId\` មានតែតម្លៃមួយ ដូច្នេះវា **មិនអាច** បើកពីរក្នុងពេលតែមួយបានទេ។ \`null\` មានន័យថាគ្មានអ្វីបើក។

នេះជាគំនិតល្អ៖ រៀបចំ state ឲ្យស្ថានភាពខុស **កើតឡើងមិនបាន**។

## ប្រអប់ពីរ ការពិតមួយ

### ឧទាហរណ៍៖ ប្ដូររៀល និងដុល្លារ

ឧបមាថា 1 ដុល្លារ ស្មើ 4000 រៀល។ វាយក្នុងប្រអប់ណាមួយក៏បាន៖

${playReact(`
import { useState } from "react";

const RATE = 4000;

function MoneyInput({ label, value, onChange }) {
  return (
    <p>
      <label>
        {label}{" "}
        <input
          type="number"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      </label>
    </p>
  );
}

export default function App() {
  const [amount, setAmount] = useState("1");
  const [unit, setUnit] = useState("usd");

  const usd = unit === "usd" ? amount : String(amount / RATE);
  const riel = unit === "riel" ? amount : String(amount * RATE);

  function handleUsd(text) {
    setAmount(text);
    setUnit("usd");
  }

  function handleRiel(text) {
    setAmount(text);
    setUnit("riel");
  }

  return (
    <>
      <MoneyInput label="ដុល្លារ" value={usd} onChange={handleUsd} />
      <MoneyInput label="រៀល" value={riel} onChange={handleRiel} />
    </>
  );
}
`)}

យើងមិនទុកចំនួនទាំងពីរទេ។ យើងទុកតែ **អ្វីដែលគេវាយចុងក្រោយ** និងឯកតារបស់វា។ ចំនួនមួយទៀតគណនា។ ដូច្នេះប្រអប់ទាំងពីរត្រូវគ្នាជានិច្ច។

## កុំចម្លង props ទៅ state

### ឧទាហរណ៍៖ ឈ្មោះដែលជាប់គាំង

ចុច «ប្ដូរសិស្ស» ហើយប្រៀបធៀបពីរបន្ទាត់៖

${playReact(`
import { useState } from "react";

function Welcome({ name }) {
  const [savedName] = useState(name);

  return (
    <>
      <p>ពី state៖ សួស្ដី {savedName}</p>
      <p>ពី props៖ សួស្ដី {name}</p>
    </>
  );
}

export default function App() {
  const [name, setName] = useState("សុខា");

  return (
    <>
      <button onClick={() => setName(name === "សុខា" ? "ម៉ាលី" : "សុខា")}>
        ប្ដូរសិស្ស
      </button>
      <Welcome name={name} />
    </>
  );
}
`)}

\`useState(name)\` មើល \`name\` តែ **លើកដំបូង**។ ក្រោយមក មេផ្ញើឈ្មោះថ្មី តែ state នៅចាស់។ ប្រើ \`name\` ពី props ត្រង់ៗ។

## State ណានៅទាប State ណានៅខ្ពស់?

${table(
  ['ស្ថានភាព', 'ដាក់ state ក្នុង'],
  [
    ['មានតែ component មួយប្រើ', 'component នោះឯង'],
    ['បងប្អូនពីរត្រូវការ', 'មេរបស់ទាំងពីរ'],
    ['ត្រូវនៅចាំ ទោះកូនចេញពីទំព័រ', 'មេដែលមិនចេញ'],
  ],
)}

កុំលើកអ្វីៗទាំងអស់ទៅ \`App\`។ ចាប់ផ្ដើមទាប ហើយលើកឡើង **ពេលត្រូវការ**។

## កំហុសដែលជួបញឹកញាប់

- **ទុក state ពីរកន្លែង** — ពួកវានឹងមិនត្រូវគ្នា។ លុបមួយចោល។
- **\`onBuy={handleBuy()}\`** — ហៅភ្លាម។ សរសេរ \`onBuy={handleBuy}\` ឬ \`onBuy={() => handleBuy(id)}\`។
- **ភ្លេចផ្ញើអនុគមន៍** — បើសរសេរ \`onClick={onBuy}\` ចុចហើយស្ងៀម។ បើសរសេរ \`() => onBuy()\` ឃើញ \`onBuy is not a function\`។ ពិនិត្យឈ្មោះ prop ទាំងសងខាង។
- **ដាក់ \`onClick\` លើ component របស់អ្នក** — \`<Product onClick={…} />\` គ្រាន់តែផ្ញើ prop។ \`Product\` ត្រូវដាក់វាលើ \`<button>\` ដោយខ្លួនឯង។

ចុច «លុប» ហើយអាន Console។ រកកន្លែងដែលឈ្មោះមិនត្រូវគ្នា៖

${playReact(`
import { useState } from "react";

function Note({ text, onDelete }) {
  return (
    <li>
      {text} <button onClick={() => onDelete()}>លុប</button>
    </li>
  );
}

export default function App() {
  const [notes, setNotes] = useState(["ទិញសៀវភៅ", "ស្រោចផ្កា"]);

  return (
    <ul>
      {notes.map((note) => (
        <Note
          key={note}
          text={note}
          onRemove={() => setNotes(notes.filter((item) => item !== note))}
        />
      ))}
    </ul>
  );
}
`)}

ចម្លើយ៖ \`App\` ផ្ញើ \`onRemove\` តែ \`Note\` រង់ចាំ \`onDelete\`។ ប្រើឈ្មោះតែមួយ។
`,
  task: `
បង្កើតកម្មវិធីបោះឆ្នោតជ្រើសប្រធានថ្នាក់៖

1. \`Candidate\` បង្ហាញឈ្មោះ ចំនួនសំឡេង និងប៊ូតុង «បោះឆ្នោត»។ វា **មិនមាន** state ទេ។
2. \`Summary\` បង្ហាញចំនួនសំឡេងសរុប និងឈ្មោះអ្នកនាំមុខ។ បើមិនទាន់មានសំឡេង បង្ហាញ «មិនទាន់មានសំឡេង»។
3. State នៅក្នុង \`App\` ជាបញ្ជីបេក្ខជន។ កុំដាក់សំឡេងសរុប ឬអ្នកនាំមុខក្នុង state។
4. បន្ថែមប៊ូតុង «ចាប់ផ្ដើមឡើងវិញ» ក្នុង \`Summary\` ដែលប្រាប់ \`App\` ឲ្យដាក់សំឡេងទាំងអស់ជា 0។

${playReact(`
import { useState } from "react";

function Candidate({ name }) {
  const [votes, setVotes] = useState(0);

  return (
    <li>
      {name}៖ {votes} សំឡេង{" "}
      <button onClick={() => setVotes(votes + 1)}>បោះឆ្នោត</button>
    </li>
  );
}

export default function App() {
  return (
    <>
      <h1>ជ្រើសប្រធានថ្នាក់</h1>
      <ul>
        <Candidate name="សុភា" />
        <Candidate name="ដារ៉ា" />
        <Candidate name="ម៉ាលី" />
      </ul>
    </>
  );
}
`)}
`,
  answer: `
${playReact(`
import { useState } from "react";

function Candidate({ name, votes, onVote }) {
  return (
    <li>
      {name}៖ {votes} សំឡេង <button onClick={onVote}>បោះឆ្នោត</button>
    </li>
  );
}

function Summary({ candidates, onReset }) {
  const total = candidates.reduce((sum, person) => sum + person.votes, 0);

  if (total === 0) {
    return <p>មិនទាន់មានសំឡេង</p>;
  }

  const [leader] = [...candidates].sort((a, b) => b.votes - a.votes);

  return (
    <p>
      សរុប {total} សំឡេង។ នាំមុខ៖ <b>{leader.name}</b>{" "}
      <button onClick={onReset}>ចាប់ផ្ដើមឡើងវិញ</button>
    </p>
  );
}

export default function App() {
  const [candidates, setCandidates] = useState([
    { id: 1, name: "សុភា", votes: 0 },
    { id: 2, name: "ដារ៉ា", votes: 0 },
    { id: 3, name: "ម៉ាលី", votes: 0 },
  ]);

  function handleVote(id) {
    setCandidates(
      candidates.map((person) =>
        person.id === id ? { ...person, votes: person.votes + 1 } : person,
      ),
    );
  }

  function handleReset() {
    setCandidates(candidates.map((person) => ({ ...person, votes: 0 })));
  }

  return (
    <>
      <h1>ជ្រើសប្រធានថ្នាក់</h1>
      <ul>
        {candidates.map((person) => (
          <Candidate
            key={person.id}
            name={person.name}
            votes={person.votes}
            onVote={() => handleVote(person.id)}
          />
        ))}
      </ul>
      <Summary candidates={candidates} onReset={handleReset} />
    </>
  );
}
`)}

- \`[...candidates].sort(…)\` ចម្លងសិន ដើម្បីកុំឲ្យលំដាប់បេក្ខជនលើទំព័រប្ដូរ។
- \`const [leader] = …\` យកតែធាតុទីមួយ។
- \`=> ({ … })\` ត្រូវការវង់ក្រចក ដើម្បីប្រាប់ថានេះជាវត្ថុ មិនមែនជាប្លុកកូដ។

លំហាត់បន្ថែម៖ ពេលសំឡេងស្មើគ្នា វាបង្ហាញតែម្នាក់។ កែឲ្យវាបង្ហាញ «ស្មើគ្នា»។
`,
  keyPoints: [
    'បើ component ពីរត្រូវការ state ដូចគ្នា លើកវាទៅមេរួម។',
    'ទិន្នន័យចុះដោយ props ដំណឹងឡើងដោយអនុគមន៍ `on…`។',
    'ទុកការពិតមួយ នៅកន្លែងតែមួយ។',
    '`openId` មួយ ល្អជាង `isOpen` ច្រើន ពេលបើកបានតែមួយ។',
    'កុំដាក់ props ក្នុង `useState` ព្រោះវាមើលតែលើកដំបូង។',
    'ចាប់ផ្ដើមដាក់ state ទាប ហើយលើកឡើងពេលត្រូវការ។',
  ],
  questions: [
    mc(
      'បងប្អូនពីរ `Menu` និង `Cart` ត្រូវការ `items` ដូចគ្នា។ ធ្វើអ្វី?',
      [
        ['ដាក់ `items` ក្នុងមេរបស់ទាំងពីរ', true],
        ['បង្កើត `items` ក្នុងទាំងពីរ', false],
        ['ឲ្យ `Menu` អាន state របស់ `Cart` ផ្ទាល់', false],
        ['ដាក់ `items` ក្នុង `key`', false],
      ],
      'មេផ្ញើតម្លៃដូចគ្នាទៅទាំងពីរ។',
    ),
    mc(
      'កូនប្រាប់មេថាគេចុចប៊ូតុង ដោយរបៀបណា?',
      [
        ['ហៅអនុគមន៍ដែលមេផ្ញើមកជា prop', true],
        ['ប្ដូរ props ផ្ទាល់', false],
        ['ហៅ `App()`', false],
        ['សរសេរ `return onClick`', false],
      ],
      'ដំណឹងឡើងដោយអនុគមន៍ ដូចជា `onBuy`។',
    ),
    mc(
      'ត្រូវឲ្យបើកតែ tab មួយក្នុងចំណោមប្រាំ។ State ល្អបំផុតគឺអ្វី?',
      [
        ['`openTab` ដែលចាំឈ្មោះ tab មួយ', true],
        ['`isOpen` ប្រាំ ក្នុង tab នីមួយៗ', false],
        ['ចំនួន tab ទាំងអស់', false],
        ['បញ្ជីពណ៌', false],
      ],
      'តម្លៃមួយ ធ្វើឲ្យបើកពីរក្នុងពេលតែមួយកើតឡើងមិនបាន។',
    ),
    mc(
      'មេផ្ញើ `onRemove` តែកូនទទួល `{ onDelete }` ហើយមាន `onClick={() => onDelete()}`។ ពេលចុច អ្វីកើតឡើង?',
      [
        ['កំហុស៖ `onDelete is not a function`', true],
        ['វាដំណើរការធម្មតា', false],
        ['React ប្ដូរឈ្មោះឲ្យ', false],
        ['ទំព័រប្ដូរពណ៌', false],
      ],
      'ឈ្មោះ prop ត្រូវដូចគ្នាទាំងសងខាង។',
    ),
    mc(
      'ក្នុង `<Product onClick={handleBuy} />` ដែល `Product` ជា component របស់អ្នក តើ `onClick` ជាអ្វី?',
      [
        ['Prop ធម្មតា ដែល `Product` ត្រូវដាក់លើប៊ូតុងដោយខ្លួនឯង', true],
        ['ព្រឹត្តិការណ៍ដែលដំណើរការដោយស្វ័យប្រវត្តិ', false],
        ['State ថ្មី', false],
        ['កំហុសដែលបញ្ឈប់ទំព័រ', false],
      ],
      'មានតែ tag HTML ដូចជា `<button>` ទេ ដែល React ភ្ជាប់ `onClick` ឲ្យ។',
    ),
    mc(
      'ហេតុអ្វី `useState(name)` ដែល `name` ជា prop អាចបង្ហាញឈ្មោះចាស់?',
      [
        ['ព្រោះវាប្រើ `name` តែលើកដំបូង', true],
        ['ព្រោះ prop ជាលេខ', false],
        ['ព្រោះ `useState` ហៅបានតែក្នុង `App`', false],
        ['ព្រោះ `name` ជាពាក្យហាម', false],
      ],
      'ប្រើ `name` ពី props ត្រង់ៗ។',
    ),
    trueFalse(
      'State ទាំងអស់គួរនៅក្នុង `App` តាំងពីដំបូង។',
      false,
      'ដាក់វាជិតកន្លែងប្រើ។ លើកឡើងតែពេលមានអ្នកផ្សេងត្រូវការ។',
    ),
    trueFalse(
      'ក្រោយលើក state ឡើង កូនអាចនៅសល់តែ props។',
      true,
      'កូនបែបនេះងាយយល់ និងងាយប្រើឡើងវិញ។',
    ),
    trueFalse(
      'ទុកប្រាក់ដុល្លារ និងរៀលជា state ពីរដាច់គ្នា ល្អជាងគណនាមួយពីមួយទៀត។',
      false,
      'ពីរ state អាចមិនត្រូវគ្នា។ ទុកការពិតមួយ រួចគណនា។',
    ),
    fillBlank(
      'បំពេញពាក្យ៖ `const [openId, setOpenId] = useState(____)` មានន័យថា ដំបូងគ្មានអ្វីបើកទេ។ (ពាក្យដែលមានន័យថា «គ្មានតម្លៃ»)',
      ['null', 'undefined'],
      '`null` មិនស្មើ `id` ណាមួយទេ ដូច្នេះទាំងអស់បិទ។',
    ),
  ],
});
