import {
  fillBlank,
  lesson,
  mc,
  playReact,
  table,
  TAILWIND_CSS,
  trueFalse,
} from '../helpers.mjs';

export const REACT_FIND_MISTAKES = lesson({
  title: 'រកកំហុសដូចអ្នកស៊ើបអង្កេត',
  slug: 'react-find-mistakes',
  minutes: 60,
  objectives: [
    'ប្រើជំហានប្រាំ ដើម្បីរកកំហុស ជំនួសការទាយ។',
    'អានសារកំហុសរបស់ React ហើយទៅបន្ទាត់ត្រឹមត្រូវ។',
    'ប្រើ `console.log` និងផែនទី component ដើម្បីតាមដានតម្លៃ។',
    'រក្សា component ឲ្យស្អាត៖ ទិន្នន័យដដែល ចម្លើយដដែល។',
  ],
  body: `
## កុំទាយ សូមស៊ើបអង្កេត

គ្រប់គ្នាសរសេរកូដខុស រួមទាំងអ្នកដែលធ្វើការ 20 ឆ្នាំ។ អ្វីដែលខុសគ្នាគឺ **របៀបរក**។ អ្នកចាប់ផ្ដើមប្ដូរនេះប្ដូរនោះ រហូតដល់វាដើរ។ អ្នកមានបទពិសោធន៍ធ្វើដូចអ្នកស៊ើបអង្កេត៖ ប្រមូលភស្តុតាងសិន។

${table(
  ['ជំហាន', 'សួរខ្លួនឯង'],
  [
    ['1. ធ្វើឲ្យវាខុសម្ដងទៀត', 'ចុចអ្វីខ្លះ ទើបវាកើតឡើង?'],
    ['2. អានសារ', 'Console និយាយអ្វី? នៅបន្ទាត់ណា?'],
    ['3. បង្រួមកន្លែង', 'តម្លៃត្រូវនៅត្រង់ណា ហើយខុសចាប់ពីណា?'],
    ['4. កែ **មួយ** ម្ដង', 'ខ្ញុំគិតថាមូលហេតុគឺអ្វី?'],
    ['5. សាកម្ដងទៀត', 'បាត់ហើយ? មានអ្វីផ្សេងខូចទេ?'],
  ],
)}

ជំហានទី 4 សំខាន់៖ បើអ្នកប្ដូរប្រាំកន្លែងក្នុងពេលតែមួយ អ្នកនឹងមិនដឹងថាមួយណាជួយទេ។

## អានសារកំហុស

សារកំហុសមើលទៅគួរឲ្យខ្លាច តែវាជាមិត្ត។ អាន **បន្ទាត់ទីមួយ** និង **លេខបន្ទាត់**។

### ឧទាហរណ៍៖ សារប្រាប់គ្រប់យ៉ាង

${playReact(`
function StudentCard({ student }) {
  return (
    <p>
      {student.name} — ថ្នាក់ទី {student.class.grade}
    </p>
  );
}

export default function App() {
  return (
    <>
      <StudentCard student={{ name: "សុខា", class: { grade: 12 } }} />
      <StudentCard student={{ name: "ម៉ាលី" }} />
    </>
  );
}
`)}

សារនិយាយថា អាន \`grade\` ពី \`undefined\` មិនបាន។ ដូច្នេះអ្វីនៅ **មុខ** \`.grade\` គឺ \`undefined\`៖ \`student.class\`។ សិស្សម្នាក់គ្មាន \`class\`។

ទំព័រទាំងមូលបាត់ ទោះបីកាតទីមួយត្រឹមត្រូវ។ កំហុសពេល component កំពុងដំណើរការ បញ្ឈប់កម្មវិធីទាំងមូល។

ដំណោះស្រាយមួយគឺ \`student.class?.grade ?? "?"\`៖

- \`?.\` មានន័យថា «បើមាន ទើបអាន»។ បើគ្មាន វាឲ្យ \`undefined\` ជំនួសកំហុស។
- \`??\` មានន័យថា «បើគ្មានតម្លៃ ប្រើអ្វីខាងស្ដាំ»។

តែសួរជានិច្ច៖ តើទិន្នន័យ **គួរ** ខ្វះទេ? បើមិនគួរ ត្រូវកែទិន្នន័យ មិនមែនលាក់កំហុសទេ។

## ពេលគ្មានសារកំហុស

កំហុសពិបាកបំផុតគឺស្ងៀម៖ គ្មានពណ៌ក្រហម តែចម្លើយខុស។ ត្រូវ **តាមដានតម្លៃ**។

### ឧទាហរណ៍៖ សរុប NaN

${playReact(`
const items = [
  { id: 1, name: "សៀវភៅ", price: 4000, qty: 2 },
  { id: 2, name: "ប៊ិច", price: 1000, quantity: 5 },
];

function sumOf(items) {
  let sum = 0;
  for (const item of items) {
    sum = sum + item.price * item.qty;
    console.log(item.name, item.price, item.qty, "→", sum);
  }
  return sum;
}

export default function App() {
  return <p>សរុប៖ {sumOf(items)} រៀល</p>;
}
`)}

\`NaN\` មានន័យថា «មិនមែនលេខ» (Not a Number)។ អាន Console ពីលើចុះក្រោម៖ បន្ទាត់ទីមួយត្រូវ (8000)។ បន្ទាត់ទីពីរមាន \`undefined\`។ ដូច្នេះកំហុសនៅត្រង់ «ប៊ិច»៖ វាប្រើឈ្មោះ \`quantity\` មិនមែន \`qty\`។

គន្លឹះ៖ ដាក់អក្សរពន្យល់ក្នុង \`console.log\` ហើយលុបវាចោលពេលរកឃើញ។

## ផែនទី component ជាភស្តុតាង

មុននឹងសរសេរ \`console.log\` មើលផែនទីសិន។ វាឆ្លើយសំណួរបី៖

- **Props ត្រូវទេ?** បើប្រអប់ខៀវមានឈ្មោះខុស កំហុសនៅ **មេ**។
- **State ប្ដូរទេពេលចុច?** បើមិនប្ដូរ កំហុសនៅក្នុង **អនុគមន៍ចុច**។
- **State ប្ដូរ តែទំព័រខុស?** កំហុសនៅក្នុង **JSX** ឬការគណនា។

### ឧទាហរណ៍៖ ប៊ូតុងដែលមិនដើរ

ចុចប៊ូតុងទាំងបី ហើយមើលផែនទី។ សម្រាប់ប៊ូតុងនីមួយៗ សម្រេចថាកំហុសនៅត្រង់ណា៖

${playReact(`
import { useState } from "react";

export default function App() {
  const [likes, setLikes] = useState(0);
  const [tags, setTags] = useState(["ថ្មី"]);
  const [isDark, setIsDark] = useState(false);

  function addTag() {
    tags.push("ល្បី");
    setTags(tags);
  }

  return (
    <>
      <p>
        <button onClick={() => likes + 1}>ចូលចិត្ត {likes}</button>
      </p>
      <p>
        <button onClick={addTag}>បន្ថែមស្លាក</button> {tags.join(", ")}
      </p>
      <p>
        <button onClick={() => setIsDark(!isDark)}>ប្ដូរពណ៌</button>{" "}
        {isDark = "ងងឹត" ? "ងងឹត" : "ភ្លឺ"}
      </p>
    </>
  );
}
`)}

កូដនេះឈប់មុនគេ ព្រោះ \`isDark = "ងងឹត"\` ព្យាយាម **ដាក់តម្លៃ** ទៅ \`const\`។ កែវាទៅ \`isDark ? "ងងឹត" : "ភ្លឺ"\` សិន រួចចុច Run។ បន្ទាប់មក៖

- **ចូលចិត្ត** — state មិនប្ដូរ។ អនុគមន៍គណនា \`likes + 1\` តែមិនហៅ \`setLikes\`។
- **បន្ថែមស្លាក** — state មិនប្ដូរលើទំព័រ ព្រោះ \`push\` កែបញ្ជីដដែល។ (ចុច «ប្ដូរពណ៌» ក្រោយមក ស្លាកលេចឡើងភ្លាមៗ! នោះជាសញ្ញារបស់ \`push\`។)

## Component ត្រូវស្អាត

ទិន្នន័យដដែល ត្រូវឲ្យ JSX ដដែល។ Component **មិនគួរ** ប្ដូរអ្វីនៅខាងក្រៅវា ពេលវាកំពុងដំណើរការ។

### ឧទាហរណ៍៖ លេខរៀងដែលរត់

ចុច «ដំណើរការម្ដងទៀត» ពីរបីដង៖

${playReact(`
import { useState } from "react";

let nextNumber = 1;

function Seat({ name }) {
  const number = nextNumber;
  nextNumber = nextNumber + 1;
  return (
    <li>
      កៅអី {number}៖ {name}
    </li>
  );
}

export default function App() {
  const [runs, setRuns] = useState(0);

  return (
    <>
      <button onClick={() => setRuns(runs + 1)}>
        ដំណើរការម្ដងទៀត ({runs})
      </button>
      <ul>
        <Seat name="សុខា" />
        <Seat name="ម៉ាលី" />
      </ul>
    </>
  );
}
`)}

លេខកៅអីប្ដូររាល់ពេល ទោះគ្មាននរណាប្ដូរកៅអី! React អាចដំណើរការ component ពេលណាក៏បាន ដូច្នេះកុំរាប់លើចំនួនដង។

ដំណោះស្រាយ៖ ផ្ញើលេខជា prop (\`<Seat number={1} name="សុខា" />\`) ឬប្រើ \`index\` របស់ \`map\`។ ការប្ដូរអ្វីមួយ ត្រូវនៅក្នុង **អនុគមន៍ចុច**។

ពេលអ្នកប្រើ React លើកុំព្យូទ័រផ្ទាល់ខ្លួន (ជំពូកទី 6) វាមាន \`StrictMode\` ដែល **ចេតនា** ដំណើរការ component ពីរដង ពេលកំពុងសរសេរកូដ ដើម្បីជួយអ្នករកកំហុសបែបនេះ។

## តារាងអាការៈ

ទុកតារាងនេះនៅជិតដៃ៖

${table(
  ['អាការៈ', 'មូលហេតុដែលជួបញឹកញាប់'],
  [
    ['ទំព័រទទេ និងសារក្រហម', 'អានពី `undefined` ឬឈ្មោះខុស'],
    ['កន្លែងមួយទទេ គ្មានសារ', 'ឈ្មោះ prop មិនត្រូវគ្នា ឬខ្វះ `return`'],
    [
      'ចុចហើយគ្មានអ្វីប្ដូរ',
      'ភ្លេចហៅ `set` កែបញ្ជីដោយ `push` ឬ prop អនុគមន៍ឈ្មោះខុស',
    ],
    ['យឺតមួយជំហាន', 'អាន state ភ្លាមក្រោយ `set`'],
    ['`Too many re-renders`', '`onClick={setX(…)}` ដោយគ្មាន `() =>`'],
    ['`NaN`', 'គណនាជាមួយ `undefined` ឬអក្សរ'],
    ['លេខ 0 លេចឡើង', '`items.length && …`'],
    ['`is not a function`', 'មេភ្លេចផ្ញើអនុគមន៍ ឬឈ្មោះខុស'],
  ],
)}

## ពេលជាប់គាំង

- **បង្រួម**៖ លុប (ឬដាក់ក្នុង \`{/* */}\`) ពាក់កណ្ដាល JSX។ កំហុសបាត់? វានៅក្នុងពាក់កណ្ដាលនោះ។
- **ពន្យល់ឲ្យមិត្តស្ដាប់** មួយបន្ទាត់ម្ដង។ ជាញឹកញាប់អ្នករកឃើញមុនមិត្តឆ្លើយ។
- **ស្វែងរកសារ** ជាភាសាអង់គ្លេស តែដកឈ្មោះអថេររបស់អ្នកចេញសិន។
- **សម្រាក** ដប់នាទី។ មែនទែន!
`,
  task: `
កម្មវិធីកត់ការអាននេះមានកំហុស **ប្រាំ**។ រកវាម្ដងមួយ ដោយប្រើជំហានទាំងប្រាំ។ កត់លើក្រដាស៖ អាការៈ មូលហេតុ ដំណោះស្រាយ។

វាគួរធ្វើដូចនេះ៖

- បង្ហាញសៀវភៅពីរ ជាមួយចំនួនទំព័រដែលបានអាន។
- «+10» បន្ថែម 10 ទំព័រ តែមិនលើសទំព័រសរុប។
- បង្ហាញភាគរយ និង «🎉 ចប់ហើយ» ពេលអានចប់។
- បង្ហាញទំព័រសរុបដែលបានអានទាំងអស់។

${playReact(`
import { useState } from "react";

function Book({ title, read, pages, onRead }) {
  const percent = Math.round((read / pages) * 100);

  return (
    <li>
      {title}៖ {read}/{pages} ({percent}%){" "}
      <button onClick={onRead()}>+10</button>
      {percent = 100 && " 🎉 ចប់ហើយ"}
    </li>
  );
}

export default function App() {
  const [books, setBooks] = useState([
    { id: 1, title: "ដំណើរទៅសមុទ្រ", read: 20, pages: 50 },
    { id: 2, title: "ផ្កាយ និងភព", read: 0, page: 30 },
  ]);

  const total = books.reduce((sum, book) => sum + book.read);

  function handleRead(id) {
    const book = books.find((item) => item.id === id);
    book.read = Math.min(book.read + 10, book.pages);
    setBooks(books);
  }

  return (
    <>
      <p>អានបានសរុប {total} ទំព័រ</p>
      <ul>
        {books.map((book) => (
          <Book key={book.id} {...book} onRead={() => handleRead(book.id)} />
        ))}
      </ul>
    </>
  );
}
`)}
`,
  answer: `
1. **\`percent = 100\`** — ដាក់តម្លៃទៅ \`const\`។ សរសេរ \`percent === 100\`។
2. **\`onClick={onRead()}\`** — ហៅភ្លាម ពេលបង្ហាញ មិនមែនពេលចុច។ សរសេរ \`onClick={onRead}\`។
3. **\`page: 30\`** — ឈ្មោះខុស ដូច្នេះ \`pages\` ជា \`undefined\` ហើយភាគរយជា \`NaN\`។
4. **\`reduce\` គ្មានតម្លៃចាប់ផ្ដើម** — \`sum\` ដំបូងជាវត្ថុសៀវភៅ។ បន្ថែម \`, 0\`។
5. **\`book.read = …\`** — កែវត្ថុក្នុង state ផ្ទាល់។ ប្រើ \`map\` និង \`{ ...book }\`។

${playReact(
  `
import { useState } from "react";

function Book({ title, read, pages, onRead }) {
  const percent = Math.round((read / pages) * 100);

  return (
    <li className="rounded-lg bg-slate-100 p-3 leading-loose">
      {title}៖ {read}/{pages} ({percent}%){" "}
      <button
        className="rounded bg-blue-700 px-2 text-white"
        aria-label={"អាន 10 ទំព័រក្នុង " + title}
        onClick={onRead}
      >
        +10
      </button>
      {percent === 100 && " 🎉 ចប់ហើយ"}
    </li>
  );
}

export default function App() {
  const [books, setBooks] = useState([
    { id: 1, title: "ដំណើរទៅសមុទ្រ", read: 20, pages: 50 },
    { id: 2, title: "ផ្កាយ និងភព", read: 0, pages: 30 },
  ]);

  const total = books.reduce((sum, book) => sum + book.read, 0);

  function handleRead(id) {
    setBooks(
      books.map((book) =>
        book.id === id
          ? { ...book, read: Math.min(book.read + 10, book.pages) }
          : book,
      ),
    );
  }

  return (
    <main className="space-y-3 bg-white p-4 text-slate-900">
      <p className="font-bold">អានបានសរុប {total} ទំព័រ</p>
      <ul className="space-y-2">
        {books.map((book) => (
          <Book key={book.id} {...book} onRead={() => handleRead(book.id)} />
        ))}
      </ul>
    </main>
  );
}
`,
  { css: TAILWIND_CSS },
)}

បើអ្នករកឃើញបីឬបួន នោះពូកែហើយ។ ការរកកំហុសជាជំនាញដែលរីកធំតាមការអនុវត្ត។
`,
  keyPoints: [
    'ធ្វើឲ្យខុសម្ដងទៀត អានសារ បង្រួម កែមួយ សាកម្ដងទៀត។',
    'អានបន្ទាត់ទីមួយនៃសារ និងលេខបន្ទាត់។',
    'ផែនទី component ប្រាប់ថាកំហុសនៅ props, state ឬ JSX។',
    'បើគ្មានសារ តាមដានតម្លៃដោយ `console.log` ដែលមានអក្សរពន្យល់។',
    'Component ស្អាត៖ ទិន្នន័យដដែល ចម្លើយដដែល ហើយមិនប្ដូរអ្វីខាងក្រៅ។',
  ],
  questions: [
    mc(
      'កម្មវិធីខុស។ ធ្វើអ្វីមុនគេ?',
      [
        ['ធ្វើឲ្យវាខុសម្ដងទៀត ហើយអានសារ', true],
        ['ប្ដូរប្រាំកន្លែងក្នុងពេលតែមួយ', false],
        ['លុបឯកសារទាំងអស់', false],
        ['សរសេរកម្មវិធីថ្មី', false],
      ],
      'ភស្តុតាងសិន រួចទើបកែ។',
    ),
    mc(
      "សារ៖ `Cannot read properties of undefined (reading 'name')` ពីកូដ `user.name`។ អ្វីជា `undefined`?",
      [
        ['`user`', true],
        ['`name`', false],
        ['`properties`', false],
        ['`read`', false],
      ],
      'អ្វីដែលនៅមុខសញ្ញាចុច ជាអ្វីដែលគ្មានតម្លៃ។',
    ),
    mc(
      'អ្នកចុច ហើយផែនទីបង្ហាញថា state មិនប្ដូរ។ រកកំហុសនៅណាមុនគេ?',
      [
        ['ក្នុងអនុគមន៍ចុច', true],
        ['ក្នុង `style.css`', false],
        ['ក្នុងចំណងជើងទំព័រ', false],
        ['ក្នុង `key`', false],
      ],
      'ប្រហែលវាមិនហៅ `set` ឬកែបញ្ជីដោយ `push`។',
    ),
    mc(
      'ទំព័របង្ហាញ `NaN`។ មូលហេតុដែលទំនងបំផុត?',
      [
        ['គណនាជាមួយតម្លៃ `undefined`', true],
        ['ភ្លេច `className`', false],
        ['`key` ស្ទួន', false],
        ['ប៊ូតុងគ្មាន `type`', false],
      ],
      'បង្ហាញតម្លៃនីមួយៗក្នុង Console ដើម្បីរកមួយណាខ្វះ។',
    ),
    mc(
      'តើ `student.class?.grade` ឲ្យអ្វី បើ `student.class` ជា `undefined`?',
      [
        ['`undefined` ដោយគ្មានកំហុស', true],
        ['កំហុសក្រហម', false],
        ['`0`', false],
        ['`"grade"`', false],
      ],
      '`?.` ឈប់អាន បើអ្វីខាងឆ្វេងគ្មានតម្លៃ។',
    ),
    mc(
      'Component ណាមិនស្អាត?',
      [
        ['មួយដែលបូក 1 ទៅអថេរខាងក្រៅ រាល់ពេលវាដំណើរការ', true],
        ['មួយដែលគុណ props ពីរ', false],
        ['មួយដែលច្រោះបញ្ជីដោយ `filter`', false],
        ['មួយដែលបង្ហាញ props តែម្ដង', false],
      ],
      'វាឲ្យចម្លើយខុសគ្នា ទោះទិន្នន័យដដែល។',
    ),
    trueFalse(
      'បើគ្មានសារក្រហមក្នុង Console កម្មវិធីត្រឹមត្រូវជានិច្ច។',
      false,
      'ចម្លើយអាចខុសដោយស្ងៀម ដូចជា `push` ឬ prop ឈ្មោះខុស។',
    ),
    trueFalse(
      'គួរកែម្ដងមួយកន្លែង រួចសាកម្ដងទៀត។',
      true,
      'ដូច្នេះអ្នកដឹងច្បាស់ថាអ្វីដោះស្រាយបញ្ហា។',
    ),
    trueFalse(
      'React សន្យាថាដំណើរការ component តែម្ដងគត់ក្នុងការចុចមួយ។',
      false,
      'វាអាចដំណើរការពេលណាក៏បាន ដូច្នេះ component ត្រូវស្អាត។',
    ),
    fillBlank(
      'បំពេញសញ្ញា៖ `{score ____ 100 && "🎉"}` ពិនិត្យថា `score` ស្មើ 100 (មិនមែនដាក់តម្លៃទេ)។',
      ['===', '=='],
      'សញ្ញា `=` មួយ ដាក់តម្លៃ។ `===` ប្រៀបធៀប។',
    ),
  ],
});
