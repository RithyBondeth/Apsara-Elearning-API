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

const BOOKS = {
  name: 'data/books.json',
  json: `
[
  { "id": 1, "title": "ដំណើរទៅសមុទ្រ", "price": 12000 },
  { "id": 2, "title": "ពិភពសត្វល្អិត", "price": 15000 },
  { "id": 3, "title": "ផ្កាយ និងភព", "price": 18000 }
]
`,
};

const PROVINCES = {
  name: 'data/provinces.json',
  json: `
[
  { "id": 1, "name": "ភ្នំពេញ", "temperature": 33 },
  { "id": 2, "name": "បាត់ដំបង", "temperature": 35 },
  { "id": 3, "name": "មណ្ឌលគិរី", "temperature": 24 },
  { "id": 4, "name": "កំពត", "temperature": 30 },
  { "id": 5, "name": "កំពង់ចាម", "temperature": 34 }
]
`,
};

const USE_DATA = `
function useData(address) {
  const [result, setResult] = useState({ status: "loading" });
  const [attempt, setAttempt] = useState(1);

  useEffect(() => {
    let isCurrent = true;

    async function load() {
      try {
        const response = await fetch(address);
        if (!response.ok) {
          throw new Error(\`Server ឆ្លើយ \${response.status}\`);
        }
        const data = await response.json();
        if (isCurrent) {
          setResult({ status: "ready", data });
        }
      } catch (error) {
        console.error(error);
        if (isCurrent) {
          setResult({ status: "error" });
        }
      }
    }

    load();

    return () => {
      isCurrent = false;
    };
  }, [address, attempt]);

  function retry() {
    setResult({ status: "loading" });
    setAttempt(attempt + 1);
  }

  return { ...result, retry };
}
`.trim();

/** Asks for the score of a student. The first answer is slow. */
const scores = (isSafe) => `
import { useEffect, useState } from "react";

const STUDENTS = {
  "សុខា": { score: 78, wait: 3000 },
  "ម៉ាលី": { score: 92, wait: 500 },
};

// ធ្វើពុតជា server ដែលពេលខ្លះយឺត។
function askServer(name) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(STUDENTS[name].score), STUDENTS[name].wait);
  });
}

export default function App() {
  const [name, setName] = useState("ម៉ាលី");
  const [score, setScore] = useState(null);

  useEffect(() => {
${
  isSafe
    ? `    let isCurrent = true;

    async function load() {
      const answer = await askServer(name);
      if (isCurrent) {
        setScore(answer);
      }
    }

    load();

    return () => {
      isCurrent = false;
    };`
    : `    async function load() {
      const answer = await askServer(name);
      setScore(answer);
    }

    load();`
}
  }, [name]);

  function handleChoose(nextName) {
    if (nextName !== name) {
      setName(nextName);
      setScore(null);
    }
  }

  return (
    <>
      <button onClick={() => handleChoose("សុខា")}>សុខា</button>{" "}
      <button onClick={() => handleChoose("ម៉ាលី")}>ម៉ាលី</button>
      <p>
        ពិន្ទុរបស់ {name}៖ {score ?? "កំពុងទាញ…"}
      </p>
    </>
  );
}
`;

export const REACT_FETCH = lesson({
  title: 'ទាញទិន្នន័យក្នុង React៖ fetch',
  slug: 'react-fetch',
  minutes: 65,
  objectives: [
    'ទាញទិន្នន័យក្នុង `useEffect` ពេលទំព័របើក។',
    'បង្ហាញស្ថានភាពបី៖ កំពុងទាញ មានបញ្ហា និងបានហើយ។',
    'ការពារកុំឲ្យចម្លើយចាស់ជាន់លើចម្លើយថ្មី។',
    'ដាក់ការទាញក្នុង custom hook `useData`។',
  ],
  body: `
## ទិន្នន័យមកក្រោយ

ក្នុងវគ្គ JavaScript អ្នកបានប្រើ \`fetch\` និង \`await\`។ ក្នុង React មានសំណួរថ្មីមួយ៖ component ត្រូវបង្ហាញ **ភ្លាម** តែទិន្នន័យមកដល់ **ក្រោយ**។ បង្ហាញអ្វីពេលរង់ចាំ?

ចម្លើយ៖ state។ ដំបូងវាទទេ។ ពេលទិន្នន័យមកដល់ យើងប្ដូរ state ហើយ React បង្ហាញម្ដងទៀត។

### ឧទាហរណ៍៖ ហាងសៀវភៅ

${playReact(
  `
import { useEffect, useState } from "react";

export default function App() {
  const [books, setBooks] = useState(null);

  useEffect(() => {
    async function load() {
      const response = await fetch("data/books.json");
      const data = await response.json();
      setBooks(data);
    }

    load();
  }, []);

  if (books === null) {
    return <p>កំពុងទាញ…</p>;
  }

  return (
    <ul>
      {books.map((book) => (
        <li key={book.id}>
          {book.title} — {book.price} រៀល
        </li>
      ))}
    </ul>
  );
}
`,
  { data: BOOKS },
)}

ចុច **ដំណើរការ** ហើយមើលឲ្យជាប់៖ «កំពុងទាញ…» លេចមួយភ្លែត រួចបញ្ជីមកដល់។ ផែនទីបង្ហាញថា \`App\` ដំណើរការ 2 ដង៖

1. \`books\` គឺ \`null\` → បង្ហាញ «កំពុងទាញ…» → effect ចាប់ផ្ដើមទាញ។
2. \`setBooks(data)\` → បង្ហាញបញ្ជី។

### ហេតុអ្វីមាន \`load\` នៅខាងក្នុង?

អ្នកប្រហែលចង់សរសេរ \`useEffect(async () => { … }, [])\`។ កុំធ្វើ! អនុគមន៍ \`async\` ប្រគល់ **Promise** ជានិច្ច តែ React រង់ចាំអនុគមន៍ **សម្អាត**។ ដូច្នេះយើងបង្កើត \`load\` ខាងក្នុង រួចហៅវា។

### កុំភ្លេច \`[]\`

គ្មានបញ្ជី៖ ទាញ → \`setBooks\` → \`App\` ដំណើរការ → effect ទាញម្ដងទៀត → … កម្មវិធីរបស់អ្នកសួរ server មិនចេះឈប់!

## ស្ថានភាពបី

អ៊ីនធឺណិតដាច់។ ឈ្មោះឯកសារខុស។ បើមិនគិតពីវា អ្នកប្រើឃើញ «កំពុងទាញ…» រហូត។

យើងទុក **ស្ថានភាព** ក្នុង state មួយ៖ \`"loading"\` (កំពុងទាញ), \`"error"\` (មានបញ្ហា) ឬ \`"ready"\` (បានហើយ)។

### ឧទាហរណ៍៖ ទាញដោយសុវត្ថិភាព

${playReact(
  `
import { useEffect, useState } from "react";

export default function App() {
  const [status, setStatus] = useState("loading");
  const [books, setBooks] = useState([]);
  const [attempt, setAttempt] = useState(1);

  useEffect(() => {
    async function load() {
      try {
        const response = await fetch("data/books.json");
        if (!response.ok) {
          throw new Error(\`Server ឆ្លើយ \${response.status}\`);
        }
        setBooks(await response.json());
        setStatus("ready");
      } catch (error) {
        console.error(error);
        setStatus("error");
      }
    }

    load();
  }, [attempt]);

  function handleRetry() {
    setStatus("loading");
    setAttempt(attempt + 1);
  }

  if (status === "loading") {
    return <p role="status">កំពុងទាញ…</p>;
  }

  if (status === "error") {
    return (
      <div role="alert">
        <p>ទាញសៀវភៅមិនបាន។ សូមពិនិត្យអ៊ីនធឺណិត។</p>
        <button onClick={handleRetry}>សាកម្ដងទៀត</button>
      </div>
    );
  }

  if (books.length === 0) {
    return <p>មិនទាន់មានសៀវភៅទេ។</p>;
  }

  return (
    <ul>
      {books.map((book) => (
        <li key={book.id}>{book.title}</li>
      ))}
    </ul>
  );
}
`,
  { data: BOOKS },
)}

ធ្វើឲ្យវាខូច ដើម្បីជឿជាក់លើវា៖

1. ប្ដូរ \`"data/books.json"\` ក្នុងកូដ ទៅ \`"data/x.json"\`។
2. លុប \`]\` ចុងក្រោយ ក្នុងផ្ទាំងទិន្នន័យ។
3. ប្ដូរទិន្នន័យទាំងមូលទៅ \`[]\`។

ហេតុអ្វី \`attempt\`? Effect ដំណើរការម្ដងទៀតតែពេលអ្វីក្នុងបញ្ជីប្ដូរ។ ប៊ូតុងបង្កើន \`attempt\` ដូច្នេះ effect ទាញម្ដងទៀត។

## ចម្លើយណាមកដល់មុន?

### ឧទាហរណ៍៖ ពិន្ទុខុសមនុស្ស

នៅទីនេះ server របស់ «សុខា» យឺត (3 វិនាទី)។ ចុច **សុខា** រួចចុច **ម៉ាលី** ភ្លាម។ រង់ចាំ 3 វិនាទី៖

${playReact(scores(false))}

ម៉ាលី បាន 92 តែរំពេចនោះ ពិន្ទុប្ដូរទៅ 78! នេះជាពិន្ទុរបស់សុខា។

${fig(
  'fetch-race',
  'ចុច សុខា មុន តែចម្លើយ 78 មកដល់ក្រោយចម្លើយ 92 របស់ម៉ាលី',
  'សួរមុន មិនមែនមានន័យថាបានចម្លើយមុនទេ។',
)}

អ្នកសរសេរកម្មវិធីហៅវាថា **race condition** ព្រោះចម្លើយ «រត់ប្រណាំងគ្នា»។ វាពិបាករក ព្រោះលើកុំព្យូទ័ររបស់អ្នក អ្វីៗលឿន។

### ឧទាហរណ៍៖ មិនយកចម្លើយចាស់

ការសម្អាតដោះស្រាយវា។ ពេល \`name\` ប្ដូរ React ហៅការសម្អាតរបស់ effect ចាស់ ហើយយើងកត់ថា «ចម្លើយនេះលែងត្រូវការ»៖

${playReact(scores(true))}

Effect នីមួយៗមាន \`isCurrent\` **ផ្ទាល់ខ្លួន**។ ចម្លើយរបស់សុខានៅតែមកដល់ តែ \`isCurrent\` របស់វាគឺ \`false\` ដូច្នេះវាត្រូវបានរំលង។

## Hook សម្រាប់ទាញទិន្នន័យ

កូដវែងបន្តិចហើយ! ដាក់វាក្នុង custom hook ម្ដង រួចប្រើគ្រប់ទីកន្លែង៖

### ឧទាហរណ៍៖ useData

${playReact(
  `
import { useEffect, useState } from "react";

${USE_DATA}

export default function App() {
  const { status, data, retry } = useData("data/books.json");

  if (status === "loading") {
    return <p role="status">កំពុងទាញ…</p>;
  }
  if (status === "error") {
    return <button onClick={retry}>មានបញ្ហា។ សាកម្ដងទៀត</button>;
  }

  return <p>ហាងមានសៀវភៅ {data.length} ក្បាល</p>;
}
`,
  { data: BOOKS },
)}

\`App\` ឥឡូវអានដូចប្រយោគ៖ កំពុងទាញ? មានបញ្ហា? បើមិនមែនទាំងពីរ បង្ហាញទិន្នន័យ។

ក្នុងកម្មវិធីធំៗ ក្រុមការងារច្រើនតែប្រើ library ដូចជា **TanStack Query** ដែលធ្វើការងារនេះ ហើយចាំចម្លើយចាស់ផង។ អ្នកយល់ពីអ្វីដែលវាធ្វើរួចហើយ។

## ទាញពេលណា?

${table(
  ['ស្ថានភាព', 'ទាញនៅឯណា?'],
  [
    ['ទំព័រត្រូវការទិន្នន័យពេលបើក', 'ក្នុង `useEffect`'],
    ['ទិន្នន័យអាស្រ័យលើជម្រើស', 'ក្នុង `useEffect` ដែលមានជម្រើសនោះក្នុងបញ្ជី'],
    ['គេចុច «ផ្ញើ» ឬ «រក្សាទុក»', 'ក្នុង `handleSubmit` មិនមែន effect'],
    ['ច្រោះទិន្នន័យដែលមានហើយ', 'មិនបាច់ទាញ។ ប្រើ `filter`'],
  ],
)}

## កំហុសដែលជួបញឹកញាប់

- **\`data.map\` មុនទិន្នន័យមកដល់** — \`Cannot read properties of null\`។ ពិនិត្យស្ថានភាពសិន។
- **ដាក់ hook ក្រោយ \`return\`** — hook ទាំងអស់ត្រូវនៅ **មុន** \`if (…) return …\`។
- **មិនពិនិត្យ \`response.ok\`** — 404 មិនបោះកំហុសដោយខ្លួនឯងទេ។
- **ដាក់ការគណនាក្នុង state** — ទុកទិន្នន័យដើម រួចច្រោះពេលបង្ហាញ។
- **ដាក់ key សម្ងាត់ក្នុងកូដ React** — អ្នកណាក៏បើកមើលកូដក្នុង browser បាន។ អាថ៌កំបាំងត្រូវនៅលើ server។
`,
  task: `
បង្កើតទំព័រអាកាសធាតុ ពី \`data/provinces.json\`៖

1. ប្រើ \`useData\` ដើម្បីទាញ។ បង្ហាញ «កំពុងទាញ…» និងសារពេលមានបញ្ហា ព្រមទាំងប៊ូតុង «សាកម្ដងទៀត»។
2. ប្រអប់ស្វែងរកតាមឈ្មោះខេត្ត។ បើរកមិនឃើញ និយាយប្រាប់។
3. ប៊ូតុងធីក «ក្ដៅជាងគេមុន» តម្រៀបតាមសីតុណ្ហភាព។ បើមិនធីក ប្រើលំដាប់ដើម។
4. កុំទាញម្ដងទៀតពេលស្វែងរក ឬតម្រៀប។

សាកល្បងវាជាមួយឈ្មោះឯកសារខុសផង។

${playReact(
  `
import { useEffect, useState } from "react";

${USE_DATA}

export default function App() {
  return (
    <main className="space-y-4 bg-white p-6 text-slate-900">
      <h1 className="text-xl font-bold leading-relaxed">អាកាសធាតុ</h1>
    </main>
  );
}
`,
  { css: TAILWIND_CSS, data: PROVINCES },
)}
`,
  answer: `
${playReact(
  `
import { useEffect, useState } from "react";

${USE_DATA}

function Province({ name, temperature }) {
  const color = temperature >= 33 ? "text-red-700" : "text-blue-700";

  return (
    <li className="flex justify-between rounded-lg bg-slate-100 p-3">
      <span>{name}</span>
      <b className={color}>{temperature}°C</b>
    </li>
  );
}

function ProvinceList({ provinces }) {
  const [search, setSearch] = useState("");
  const [isHotFirst, setIsHotFirst] = useState(false);

  const found = provinces.filter((one) => one.name.includes(search.trim()));
  const shown = isHotFirst
    ? [...found].sort((a, b) => b.temperature - a.temperature)
    : found;

  return (
    <>
      <label className="block">
        ស្វែងរកខេត្ត
        <input
          type="search"
          className="w-full rounded-lg border border-slate-400 bg-white p-2"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </label>
      <label className="block">
        <input
          type="checkbox"
          checked={isHotFirst}
          onChange={(event) => setIsHotFirst(event.target.checked)}
        />{" "}
        ក្ដៅជាងគេមុន
      </label>
      {shown.length === 0 ? (
        <p>រកមិនឃើញខេត្តនេះទេ</p>
      ) : (
        <ul className="space-y-2">
          {shown.map((one) => (
            <Province
              key={one.id}
              name={one.name}
              temperature={one.temperature}
            />
          ))}
        </ul>
      )}
    </>
  );
}

export default function App() {
  const { status, data, retry } = useData("data/provinces.json");

  return (
    <main className="space-y-4 bg-white p-6 text-slate-900">
      <h1 className="text-xl font-bold leading-relaxed">អាកាសធាតុ</h1>
      {status === "loading" && <p role="status">កំពុងទាញ…</p>}
      {status === "error" && (
        <div role="alert" className="space-y-2">
          <p>ទាញអាកាសធាតុមិនបាន។ សូមពិនិត្យអ៊ីនធឺណិត។</p>
          <button
            className="rounded-lg bg-blue-700 px-4 py-2 text-white"
            onClick={retry}
          >
            សាកម្ដងទៀត
          </button>
        </div>
      )}
      {status === "ready" && <ProvinceList provinces={data} />}
    </main>
  );
}
`,
  { css: TAILWIND_CSS, data: PROVINCES },
)}

- \`App\` ទទួលខុសត្រូវលើការទាញ។ \`ProvinceList\` ទទួលទិន្នន័យដែលរួចរាល់ ដូច្នេះវាមិនបាច់ខ្វល់ពី \`null\` ទេ។
- \`search\` និង \`isHotFirst\` ប្ដូរតែអ្វីដែលបង្ហាញ។ គ្មានការទាញថ្មី។
- \`[...found]\` ចម្លងមុន \`sort\` ដើម្បីកុំឲ្យទិន្នន័យដើមប្ដូរ។

សីតុណ្ហភាពទាំងនេះជាឧទាហរណ៍។ លំហាត់បន្ថែម៖ បង្ហាញសីតុណ្ហភាពមធ្យមនៃខេត្តដែលកំពុងបង្ហាញ។
`,
  keyPoints: [
    'ទាញទិន្នន័យពេលទំព័របើក ក្នុង `useEffect` ដោយបង្កើតអនុគមន៍ `async` ខាងក្នុង។',
    'State ដំបូងទទេ ហើយទំព័របង្ហាញម្ដងទៀតពេលទិន្នន័យមកដល់។',
    'គិតពីស្ថានភាពបីជានិច្ច៖ កំពុងទាញ មានបញ្ហា បានហើយ។',
    'ចម្លើយអាចមកខុសលំដាប់។ `isCurrent` និងការសម្អាត រំលងចម្លើយចាស់។',
    'Custom hook `useData` លាក់ព័ត៌មានលម្អិតពី component។',
    'ច្រោះ និងតម្រៀបទិន្នន័យដែលមានហើយ ដោយមិនបាច់ទាញថ្មី។',
  ],
  questions: [
    mc(
      'Component បង្ហាញអ្វី មុនពេលទិន្នន័យមកដល់?',
      [
        ['អ្វីដែលវាប្រគល់សម្រាប់ state ដំបូង ដូចជា «កំពុងទាញ…»', true],
        ['គ្មានអ្វីសោះ ព្រោះ React រង់ចាំ', false],
        ['ទិន្នន័យពីម្សិលមិញ', false],
        ['សារកំហុសជានិច្ច', false],
      ],
      'React មិនរង់ចាំទេ។ វាបង្ហាញ state ដែលមាននៅពេលនោះ។',
    ),
    mc(
      'ហេតុអ្វីមិនសរសេរ `useEffect(async () => { … }, [])`?',
      [
        ['អនុគមន៍ `async` ប្រគល់ Promise មិនមែនអនុគមន៍សម្អាត', true],
        ['`async` ប្រើបានតែក្នុង HTML', false],
        ['`useEffect` ហាម `fetch`', false],
        ['វាធ្វើឲ្យបញ្ជីខូច', false],
      ],
      'បង្កើត `async function load()` ខាងក្នុង រួចហៅ `load()`។',
    ),
    mc(
      'ភ្លេចដាក់ `[]` ក្រោយ effect ដែលទាញ និងហៅ `setBooks`។ អ្វីកើតឡើង?',
      [
        ['វាទាញម្ដងហើយម្ដងទៀត មិនចេះឈប់', true],
        ['វាមិនទាញសោះ', false],
        ['វាទាញតែម្ដង', false],
        ['React បន្ថែម `[]` ឲ្យ', false],
      ],
      'State ប្ដូរ → component ដំណើរការ → effect ទាញម្ដងទៀត។',
    ),
    mc(
      'Server ឆ្លើយ 404។ យើងដឹងដោយរបៀបណា?',
      [
        ['`response.ok` គឺ `false`', true],
        ['`fetch` បោះកំហុសដោយខ្លួនឯង', false],
        ['`books` ក្លាយជា 404', false],
        ['ទំព័រផ្ទុកឡើងវិញ', false],
      ],
      '`fetch` បោះកំហុសតែពេលទៅមិនដល់ server។',
    ),
    mc(
      'ចុច «ក» រួច «ខ»។ ចម្លើយ «ក» មកដល់ក្រោយ ហើយជាន់លើ «ខ»។ ធ្វើម្ដេច?',
      [
        ['ការសម្អាតដាក់ `isCurrent = false` ហើយយើងពិនិត្យវាមុន `set…`', true],
        ['បន្ថែម `await` មួយទៀត', false],
        ['លុប «ខ» ចេញពីទំព័រ', false],
        ['ប្រើ `localStorage` ជំនួស state', false],
      ],
      'ចម្លើយរបស់ effect ចាស់ត្រូវបានរំលង។',
    ),
    mc(
      'អ្នកប្រើវាយក្នុងប្រអប់ស្វែងរក ដើម្បីច្រោះបញ្ជីដែលបានទាញរួច។ ធ្វើអ្វី?',
      [
        ['ប្រើ `filter` លើទិន្នន័យដែលមាន', true],
        ['ទាញបញ្ជីម្ដងទៀតរាល់អក្សរ', false],
        ['ផ្ទុកទំព័រឡើងវិញ', false],
        ['ប្ដូរឯកសារ JSON', false],
      ],
      'ទិន្នន័យមានហើយ គណនាអ្វីត្រូវបង្ហាញប៉ុណ្ណោះ។',
    ),
    trueFalse(
      'សំណើដែលផ្ញើមុន ទទួលចម្លើយមុនជានិច្ច។',
      false,
      'ចម្លើយខ្លះយឺត។ វាអាចមកខុសលំដាប់។',
    ),
    trueFalse(
      '`useState` អាចដាក់ក្រោយ `if (status === "loading") return …`។',
      false,
      'Hook ត្រូវហៅតាមលំដាប់ដដែលរាល់ដង ដូច្នេះវានៅខាងលើជានិច្ច។',
    ),
    trueFalse(
      'អ្នកប្រើអាចមើលឃើញ key សម្ងាត់ ដែលសរសេរក្នុងកូដ React។',
      true,
      'កូដ React ត្រូវបានផ្ញើទៅ browser។ អាថ៌កំបាំងត្រូវនៅលើ server។',
    ),
    fillBlank(
      'បំពេញពាក្យ៖ `const data = ____ response.json();`',
      ['await'],
      '`response.json()` ប្រគល់ Promise ដូច្នេះត្រូវរង់ចាំវា។',
    ),
  ],
});
