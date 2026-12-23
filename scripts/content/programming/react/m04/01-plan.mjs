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

const BOOKS = `
const books = [
  { id: 1, title: "ដំណើរទៅសមុទ្រ", kind: "រឿង", isIn: true },
  { id: 2, title: "ព្រះអាទិត្យថ្មី", kind: "រឿង", isIn: false },
  { id: 3, title: "ពិភពសត្វល្អិត", kind: "វិទ្យាសាស្ត្រ", isIn: true },
  { id: 4, title: "ផ្កាយ និងភព", kind: "វិទ្យាសាស្ត្រ", isIn: true },
];
`.trim();

const BOOK_PARTS = `
function BookRow({ title, kind, isIn }) {
  return (
    <li className="flex justify-between rounded-lg bg-white p-3 shadow-sm">
      <span>
        {title} <small className="text-slate-600">({kind})</small>
      </span>
      <span>{isIn ? "✅ មាន" : "⏳ គេខ្ចី"}</span>
    </li>
  );
}

function BookList({ books }) {
  if (books.length === 0) {
    return <p>រកសៀវភៅមិនឃើញទេ</p>;
  }

  return (
    <ul className="space-y-2">
      {books.map((book) => (
        <BookRow key={book.id} {...book} />
      ))}
    </ul>
  );
}
`.trim();

export const REACT_PLAN_PAGE = lesson({
  title: 'ពីរូបគំនូរ ទៅជាកម្មវិធី',
  slug: 'react-plan-page',
  minutes: 60,
  objectives: [
    'គូសប្រអប់លើរូបគំនូរ ដើម្បីរកឃើញ component។',
    'សាងសង់ទំព័រស្ងៀមសិន ដោយ props តែប៉ុណ្ណោះ។',
    'ជ្រើស state ឲ្យតិចបំផុត ដោយសួរសំណួរបី។',
    'បន្ថែមការឆ្លើយតបជាជំហានចុងក្រោយ។',
  ],
  body: `
## ចាប់ផ្ដើមពីណា?

អ្នកចេះ component, props និង state ហើយ។ តែពេលបើកឯកសារទទេ សំណួរពិបាកបំផុតគឺ «ខ្ញុំសរសេរអ្វីមុន?»

ជាងសង់ផ្ទះមិនលាបពណ៌មុនចាក់គ្រឹះទេ។ យើងក៏មានលំដាប់ដែរ៖

${table(
  ['ជំហាន', 'សំណួរ'],
  [
    ['1. គូសប្រអប់', 'ទំព័រមានផ្នែកអ្វីខ្លះ?'],
    ['2. សាងសង់ទំព័រស្ងៀម', 'វាបង្ហាញទិន្នន័យត្រឹមត្រូវទេ?'],
    ['3. រក state', 'អ្វីប្ដូរ ពេលគេប្រើ?'],
    ['4. ដាក់ state ឲ្យត្រូវកន្លែង', 'component ណាខ្លះត្រូវការវា?'],
    ['5. បន្ថែមការឆ្លើយតប', 'អ្វីកើតឡើងពេលគេចុច ឬវាយ?'],
  ],
)}

យើងនឹងធ្វើវាជាមួយគ្នា ដោយសាងសង់ **ទំព័រស្វែងរកសៀវភៅ** របស់បណ្ណាល័យ។

## ជំហានទី 1៖ គូសប្រអប់

យើងចាប់ផ្ដើមពីរូបគំនូរទំព័រ រួចគូសប្រអប់ជុំវិញផ្នែកនីមួយៗ៖

${fig(
  'page-boxes',
  'ទំព័របណ្ណាល័យដែលមានប្រអប់ App, SearchBar, BookList និង BookRow',
  'ប្រអប់មួយ គឺ component មួយ។ BookRow បីនៅក្នុង BookList ហើយអ្វីៗនៅក្នុង App។',
)}

របៀបរកប្រអប់៖

- **ការងារមួយ ប្រអប់មួយ** — \`SearchBar\` ទទួលសំណួរ។ \`BookList\` បង្ហាញចម្លើយ។
- **អ្វីដែលដដែលៗ** — ជួរនីមួយៗដូចគ្នា ដូច្នេះវាជា \`BookRow\`។
- **មើលទិន្នន័យ** — បញ្ជី \`books\` ត្រូវនឹង \`BookList\` ហើយសៀវភៅមួយត្រូវនឹង \`BookRow\`។

យកក្រដាស និងប៊ិចមក។ គូសវាមុនសរសេរកូដ ចំណេញពេលច្រើន!

## ជំហានទី 2៖ ទំព័រស្ងៀម

សាងសង់វាដោយ **props តែប៉ុណ្ណោះ គ្មាន state**។ ប្រអប់ស្វែងរកនៅមិនទាន់ដំណើរការទេ ហើយនោះមិនអីទេ។

### ឧទាហរណ៍៖ បណ្ណាល័យស្ងៀម

${playReact(
  `
${BOOKS}

${BOOK_PARTS}

function SearchBar() {
  return (
    <form className="space-y-2">
      <input
        type="search"
        aria-label="ស្វែងរកសៀវភៅ"
        placeholder="ស្វែងរក…"
        className="w-full rounded-lg border border-slate-400 bg-white p-2"
      />
      <label className="block">
        <input type="checkbox" /> បង្ហាញតែសៀវភៅដែលមាន
      </label>
    </form>
  );
}

export default function App() {
  return (
    <main className="space-y-4 bg-slate-100 p-4 text-slate-900">
      <h1 className="text-2xl font-bold leading-relaxed">បណ្ណាល័យសាលា</h1>
      <SearchBar />
      <BookList books={books} />
    </main>
  );
}
`,
  { css: TAILWIND_CSS },
)}

ប្រៀបធៀបផែនទី component ជាមួយរូបគំនូរ៖ វាដូចគ្នា។

ហេតុអ្វីធ្វើបែបនេះ? ព្រោះជំហាននេះត្រូវការ **វាយច្រើន គិតតិច** ហើយជំហានបន្ទាប់ត្រូវការ **គិតច្រើន វាយតិច**។ កុំលាយវា។ បើរូបរាងខុសនៅទីនេះ អ្នកដឹងថាមិនមែនកំហុសរបស់ state ទេ។

## ជំហានទី 3៖ រក state

រាយអ្វីៗដែលទំព័រត្រូវដឹង រួចសួរសំណួរបីសម្រាប់នីមួយៗ៖

1. វា **មិនដែលប្ដូរ** ទេ? នោះមិនមែន state។
2. **មេផ្ញើវាមក** ដោយ props ទេ? នោះមិនមែន state។
3. យើង **គណនាវា** ពីអ្វីផ្សេងបានទេ? នោះមិនមែន state។

បើចម្លើយ «ទេ» ទាំងបី វាជា state។

${table(
  ['ព័ត៌មាន', 'State ទេ?', 'ហេតុអ្វី'],
  [
    ['បញ្ជីសៀវភៅទាំងអស់', 'ទេ', 'មិនប្ដូរក្នុងទំព័រនេះ'],
    ['អក្សរដែលគេស្វែងរក', '**មែន**', 'គេវាយ ហើយគណនាមិនបាន'],
    ['គូស «តែសៀវភៅដែលមាន»', '**មែន**', 'គេចុច ហើយគណនាមិនបាន'],
    ['បញ្ជីដែលច្រោះរួច', 'ទេ', 'គណនាពីបីខាងលើ'],
    ['ចំនួនដែលរកឃើញ', 'ទេ', 'គណនាពីបញ្ជីដែលច្រោះ'],
  ],
)}

ប្រាំព័ត៌មាន តែ state មានតែ **ពីរ**។

## ជំហានទី 4៖ State នៅណា?

សួរ៖ **នរណាខ្លះត្រូវការវា?**

- \`SearchBar\` ត្រូវបង្ហាញអក្សរ។
- \`BookList\` ត្រូវការលទ្ធផលនៃអក្សរនោះ។

ដូច្នេះដាក់វាក្នុង **មេដែលនៅជិតបំផុត ហើយគ្របលើទាំងពីរ**។ មើលរូបគំនូរ៖ នោះគឺ \`App\`។

## ជំហានទី 5៖ ឲ្យវាឆ្លើយតប

\`App\` មាន state តែគេវាយក្នុង \`SearchBar\`។ កូនប្ដូរ state របស់មេផ្ទាល់មិនបាន ដូច្នេះមេ **ផ្ញើអនុគមន៍** ទៅកូន។

### ឧទាហរណ៍៖ បណ្ណាល័យពេញលេញ

${playReact(
  `
import { useState } from "react";

${BOOKS}

${BOOK_PARTS}

function SearchBar({ search, onSearch, onlyIn, onOnlyIn }) {
  return (
    <form className="space-y-2" onSubmit={(event) => event.preventDefault()}>
      <input
        type="search"
        aria-label="ស្វែងរកសៀវភៅ"
        placeholder="ស្វែងរក…"
        className="w-full rounded-lg border border-slate-400 bg-white p-2"
        value={search}
        onChange={(event) => onSearch(event.target.value)}
      />
      <label className="block">
        <input
          type="checkbox"
          checked={onlyIn}
          onChange={(event) => onOnlyIn(event.target.checked)}
        />{" "}
        បង្ហាញតែសៀវភៅដែលមាន
      </label>
    </form>
  );
}

export default function App() {
  const [search, setSearch] = useState("");
  const [onlyIn, setOnlyIn] = useState(false);

  const found = books.filter(
    (book) => book.title.includes(search.trim()) && (!onlyIn || book.isIn),
  );

  return (
    <main className="space-y-4 bg-slate-100 p-4 text-slate-900">
      <h1 className="text-2xl font-bold leading-relaxed">បណ្ណាល័យសាលា</h1>
      <SearchBar
        search={search}
        onSearch={setSearch}
        onlyIn={onlyIn}
        onOnlyIn={setOnlyIn}
      />
      <p>រកឃើញ {found.length} ក្បាល</p>
      <BookList books={found} />
    </main>
  );
}
`,
  { css: TAILWIND_CSS },
)}

គូសប្រអប់ រួចមើលផែនទី។ \`onlyIn\` ប្ដូរក្នុង \`App\` ហើយ \`BookRow\` របស់សៀវភៅដែលគេខ្ចី ចេញពីផែនទី។

ចំណាំ **អ្វីដែលមិនប្ដូរ**៖ \`BookRow\` និង \`BookList\` នៅដដែលទាំងស្រុង ចាប់ពីជំហានទី 2។ ពួកវាមិនដឹងថាមានការស្វែងរកទេ គ្រាន់តែបង្ហាញអ្វីដែលគេឲ្យ។

(\`!onlyIn || book.isIn\` មានន័យថា៖ បើមិនបានគូសប្រអប់ យកទាំងអស់។ បើគូស យកតែសៀវភៅដែល \`isIn\` ពិត។)

## កំហុសដែលជួបញឹកញាប់

- **ចាប់ផ្ដើមពី \`useState\`** — អ្នកនឹងបង្កើត state ដែលមិនត្រូវការ។ ធ្វើទំព័រស្ងៀមសិន។
- **បំបែកតូចពេក** — ប្រអប់មួយសម្រាប់ \`<p>\` នីមួយៗ ធ្វើឲ្យកូដពិបាកតាម។
- **មិនបំបែកសោះ** — \`App\` 300 បន្ទាត់ គ្មាននរណាចង់អាន។
- **ដាក់ state ទាបពេក** — បើ \`search\` នៅក្នុង \`SearchBar\` នោះ \`BookList\` មិនដឹងទេ។

ក្នុងកូដនេះ ការស្វែងរកវាយបាន តែបញ្ជីមិនប្ដូរ។ មើលក្នុងផែនទីថា \`search\` នៅប្រអប់ណា រួចផ្លាស់វា៖

${playReact(`
import { useState } from "react";

const fruits = ["ស្វាយ", "ចេក", "ធុរេន", "មង្ឃុត"];

function Search() {
  const [search, setSearch] = useState("");
  return (
    <input
      aria-label="ស្វែងរកផ្លែឈើ"
      value={search}
      onChange={(event) => setSearch(event.target.value)}
    />
  );
}

function FruitList({ search }) {
  return (
    <ul>
      {fruits
        .filter((fruit) => fruit.includes(search))
        .map((fruit) => (
          <li key={fruit}>{fruit}</li>
        ))}
    </ul>
  );
}

export default function App() {
  return (
    <>
      <Search />
      <FruitList search="" />
    </>
  );
}
`)}

ចម្លើយ៖ ផ្លាស់ \`useState\` ទៅ \`App\`។ ផ្ញើ \`search\` និង \`onSearch={setSearch}\` ទៅ \`Search\` ហើយផ្ញើ \`search={search}\` ទៅ \`FruitList\`។
`,
  task: `
សាងសង់កាលវិភាគរៀន តាមជំហានទាំងប្រាំ។ ទិន្នន័យមានរួចហើយ៖

1. គូសលើក្រដាស៖ \`App\`, \`DayPicker\` (ប៊ូតុងថ្ងៃ), \`LessonList\` និង \`LessonRow\`។
2. សាងសង់ទំព័រស្ងៀម ដោយបង្ហាញមេរៀនទាំងអស់។
3. រក state។ ជំនួយ៖ មានតែ **មួយ** គត់!
4. ដាក់វាក្នុង component ត្រឹមត្រូវ។
5. ចុចថ្ងៃ បង្ហាញតែមេរៀនថ្ងៃនោះ។ ប៊ូតុងថ្ងៃដែលជ្រើសត្រូវមាន \`aria-pressed\` និងពណ៌ខុសគេ។ បង្ហាញចំនួនម៉ោងសរុបផង។

${playReact(
  `
const DAYS = ["ចន្ទ", "អង្គារ", "ពុធ"];

const lessons = [
  { id: 1, day: "ចន្ទ", subject: "គណិតវិទ្យា", hours: 2 },
  { id: 2, day: "ចន្ទ", subject: "ភាសាខ្មែរ", hours: 1 },
  { id: 3, day: "អង្គារ", subject: "រូបវិទ្យា", hours: 2 },
  { id: 4, day: "ពុធ", subject: "ជីវវិទ្យា", hours: 1 },
  { id: 5, day: "ពុធ", subject: "ភាសាអង់គ្លេស", hours: 2 },
];

export default function App() {
  return (
    <main className="space-y-4 bg-white p-4 text-slate-900">
      <h1 className="text-xl font-bold leading-relaxed">កាលវិភាគ</h1>
      <p>TODO</p>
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
import { useState } from "react";

const DAYS = ["ចន្ទ", "អង្គារ", "ពុធ"];

const lessons = [
  { id: 1, day: "ចន្ទ", subject: "គណិតវិទ្យា", hours: 2 },
  { id: 2, day: "ចន្ទ", subject: "ភាសាខ្មែរ", hours: 1 },
  { id: 3, day: "អង្គារ", subject: "រូបវិទ្យា", hours: 2 },
  { id: 4, day: "ពុធ", subject: "ជីវវិទ្យា", hours: 1 },
  { id: 5, day: "ពុធ", subject: "ភាសាអង់គ្លេស", hours: 2 },
];

function DayPicker({ days, chosen, onChoose }) {
  return (
    <div className="flex gap-2">
      {days.map((day) => (
        <button
          key={day}
          aria-pressed={day === chosen}
          onClick={() => onChoose(day)}
          className={
            day === chosen
              ? "rounded-lg bg-blue-700 px-3 py-2 text-white"
              : "rounded-lg bg-slate-200 px-3 py-2"
          }
        >
          {day}
        </button>
      ))}
    </div>
  );
}

function LessonRow({ subject, hours }) {
  return (
    <li className="flex justify-between rounded-lg bg-slate-100 p-3">
      <span>{subject}</span>
      <span>{hours} ម៉ោង</span>
    </li>
  );
}

function LessonList({ lessons }) {
  const total = lessons.reduce((sum, lesson) => sum + lesson.hours, 0);

  return (
    <>
      <ul className="space-y-2">
        {lessons.map((lesson) => (
          <LessonRow
            key={lesson.id}
            subject={lesson.subject}
            hours={lesson.hours}
          />
        ))}
      </ul>
      <p className="font-bold">សរុប {total} ម៉ោង</p>
    </>
  );
}

export default function App() {
  const [day, setDay] = useState("ចន្ទ");

  return (
    <main className="space-y-4 bg-white p-4 text-slate-900">
      <h1 className="text-xl font-bold leading-relaxed">កាលវិភាគ</h1>
      <DayPicker days={DAYS} chosen={day} onChoose={setDay} />
      <LessonList lessons={lessons.filter((lesson) => lesson.day === day)} />
    </main>
  );
}
`,
  { css: TAILWIND_CSS },
)}

State តែមួយគឺ \`day\`។ មេរៀនដែលបង្ហាញ និងម៉ោងសរុប គណនាពីវា។ \`DayPicker\` និង \`LessonList\` ត្រូវការវាទាំងពីរ ដូច្នេះវានៅក្នុង \`App\`។
`,
  keyPoints: [
    'គូសប្រអប់លើក្រដាសមុនសរសេរកូដ។',
    'សាងសង់ទំព័រស្ងៀមដោយ props សិន រួចទើបបន្ថែម state។',
    'មិនមែន state ទេ បើវាមិនប្ដូរ មេផ្ញើមក ឬគណនាបាន។',
    'ដាក់ state ក្នុងមេដែលនៅជិតបំផុត ហើយគ្របលើអ្នកប្រើវាទាំងអស់។',
    'មេផ្ញើអនុគមន៍ ដូចជា `onSearch` ដើម្បីឲ្យកូនប្រាប់ពេលមានអ្វីកើតឡើង។',
  ],
  questions: [
    mc(
      'អ្នកមានរូបគំនូរទំព័រថ្មី។ ធ្វើអ្វីមុនគេ?',
      [
        ['គូសប្រអប់ដើម្បីរក component', true],
        ['សរសេរ `useState` សម្រាប់គ្រប់យ៉ាង', false],
        ['បន្ថែម `onClick` លើប៊ូតុងទាំងអស់', false],
        ['ជ្រើសពណ៌ប៊ូតុង', false],
      ],
      'ដឹងផ្នែកសិន រួចទើបសាងសង់វា។',
    ),
    mc(
      '«ទំព័រស្ងៀម» ក្នុងជំហានទី 2 មានអ្វី?',
      [
        ['Component និង props តែគ្មាន state', true],
        ['State តែគ្មាន component', false],
        ['តែរូបភាព', false],
        ['តែ CSS', false],
      ],
      'វាបង្ហាញទិន្នន័យ តែមិនទាន់ឆ្លើយតប។',
    ),
    mc(
      'ហាងមានបញ្ជីផលិតផលថេរ និងប្រអប់ស្វែងរក។ អ្វីជា state?',
      [
        ['អក្សរក្នុងប្រអប់ស្វែងរក', true],
        ['បញ្ជីផលិតផលថេរ', false],
        ['បញ្ជីដែលច្រោះរួច', false],
        ['ចំនួនដែលរកឃើញ', false],
      ],
      'បញ្ជីថេរមិនប្ដូរ ហើយពីរទៀតគណនាបាន។',
    ),
    mc(
      '`Filter` និង `Table` ត្រូវការ `year` ដូចគ្នា ហើយទាំងពីរជាកូនរបស់ `Report`។ ដាក់ `year` ក្នុងណា?',
      [
        ['`Report`', true],
        ['`Filter`', false],
        ['`Table`', false],
        ['ទាំង `Filter` និង `Table`', false],
      ],
      'មេដែលនៅជិតបំផុត ហើយគ្របលើទាំងពីរ។',
    ),
    mc(
      'សញ្ញាណាបង្ហាញថាផ្នែកមួយគួរជា component ផ្ទាល់ខ្លួន?',
      [
        ['វាដដែលៗច្រើនដង ឬមានការងារច្បាស់មួយ', true],
        ['វាមានអក្សរពណ៌ខៀវ', false],
        ['វានៅខាងឆ្វេងទំព័រ', false],
        ['វាមានតែមួយពាក្យ', false],
      ],
      'ការងារមួយ ប្រអប់មួយ។',
    ),
    mc(
      'ក្នុងផែនទី component `search` នៅក្នុង `SearchBar` តែ `BookList` ត្រូវការវា។ គួរធ្វើអ្វី?',
      [
        ['ផ្លាស់ `search` ឡើងទៅមេរបស់ទាំងពីរ', true],
        ['បង្កើត `search` មួយទៀតក្នុង `BookList`', false],
        ['ដាក់ `BookList` ក្នុង `style.css`', false],
        ['លុប `BookList`', false],
      ],
      'State មួយ កន្លែងមួយ រួចផ្ញើចុះដោយ props។',
    ),
    trueFalse(
      'ពេលបន្ថែមការស្វែងរក `BookRow` ត្រូវសរសេរថ្មី។',
      false,
      '`BookRow` គ្រាន់តែបង្ហាញសៀវភៅដែលគេឲ្យ ដូច្នេះវានៅដដែល។',
    ),
    trueFalse(
      'បើព័ត៌មានមួយគណនាបានពី state ផ្សេង វាមិនគួរជា state ទេ។',
      true,
      'គណនាវាពេល component ដំណើរការ នោះវាត្រូវជានិច្ច។',
    ),
    trueFalse(
      'កូនអាចប្ដូរ state របស់មេផ្ទាល់ ដោយមិនបាច់មានអនុគមន៍ពីមេ។',
      false,
      'មេត្រូវផ្ញើអនុគមន៍ទៅកូន ដូចជា `onSearch`។',
    ),
    fillBlank(
      'បំពេញពាក្យអង់គ្លេសមួយ៖ ទំព័រស្ងៀមប្រើតែ `____` ដើម្បីផ្ញើទិន្នន័យចុះពីមេទៅកូន។',
      ['props', 'prop'],
      'State មកក្រោយ នៅជំហានទី 3។',
    ),
  ],
});
