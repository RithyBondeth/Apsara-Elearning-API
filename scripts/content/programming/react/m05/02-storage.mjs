import {
  fillBlank,
  lesson,
  mc,
  playReact,
  table,
  TAILWIND_CSS,
  trueFalse,
} from '../helpers.mjs';

/** A hook like useState that remembers. */
export const USE_SAVED = `
function load(key, start) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? start;
  } catch (error) {
    console.warn(\`អាន «\${key}» មិនបាន\`, error);
    return start;
  }
}

function useSaved(key, start) {
  const [value, setValue] = useState(() => load(key, start));

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}
`.trim();

/** The expense app of react-forms. `isSaved` makes it remember. */
const expenseApp = (isSaved) => `
import { ${isSaved ? 'useEffect, ' : ''}useState } from "react";

const CATEGORIES = ["អាហារ", "ធ្វើដំណើរ", "សិក្សា"];
const EMPTY = { label: "", amount: "", category: "អាហារ" };
const FIELD = "w-full rounded-lg border border-slate-400 bg-white p-2";
${isSaved ? `\n${USE_SAVED}\n` : ''}
export default function App() {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState("");
  const [expenses, setExpenses] = ${isSaved ? 'useSaved("expenses:list", [])' : 'useState([])'};
  const [filter, setFilter] = ${isSaved ? 'useSaved("expenses:filter", "ទាំងអស់")' : 'useState("ទាំងអស់")'};

  const shown = expenses.filter(
    (item) => filter === "ទាំងអស់" || item.category === filter,
  );
  const total = shown.reduce((sum, item) => sum + item.amount, 0);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const label = form.label.trim();
    const amount = Number(form.amount);

    if (label === "" || !(amount > 0)) {
      setError("សូមវាយឈ្មោះ និងចំនួនប្រាក់ធំជាង 0");
      return;
    }

    setExpenses([
      ...expenses,
      { id: Date.now(), label, amount, category: form.category },
    ]);
    setForm(EMPTY);
    setError("");
  }
${
  isSaved
    ? `
  function handleClear() {
    if (isSure) {
      setExpenses([]);
    }
    setIsSure(!isSure);
  }
`
    : ''
}
  return (
    <main className="space-y-4 bg-white p-6 text-slate-900">
      <h1 className="text-xl font-bold leading-relaxed">ចំណាយរបស់ខ្ញុំ</h1>

      <form className="space-y-3" onSubmit={handleSubmit}>
        <label className="block">
          ចំណាយលើអ្វី?
          <input
            name="label"
            className={FIELD}
            value={form.label}
            onChange={handleChange}
          />
        </label>
        <label className="block">
          ប៉ុន្មានរៀល?
          <input
            name="amount"
            type="number"
            className={FIELD}
            value={form.amount}
            onChange={handleChange}
          />
        </label>
        <label className="block">
          ប្រភេទ
          <select
            name="category"
            className={FIELD}
            value={form.category}
            onChange={handleChange}
          >
            {CATEGORIES.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </label>
        {error && (
          <p role="alert" className="text-red-700">
            {error}
          </p>
        )}
        <button className="rounded-lg bg-blue-700 px-4 py-2 text-white">
          បន្ថែម
        </button>
      </form>

      <label className="block">
        បង្ហាញ
        <select
          className={FIELD}
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        >
          <option>ទាំងអស់</option>
          {CATEGORIES.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>
      </label>

      {shown.length === 0 ? (
        <p className="text-slate-600">មិនទាន់មានចំណាយទេ</p>
      ) : (
        <ul className="space-y-2">
          {shown.map((item) => (
            <li key={item.id} className="flex justify-between">
              <span>
                {item.label} ({item.category})
              </span>
              <span>{item.amount} រៀល</span>
            </li>
          ))}
        </ul>
      )}
      <p className="font-bold">សរុប៖ {total} រៀល</p>
${
  isSaved
    ? `
      {expenses.length > 0 && (
        <button
          className="rounded-lg border border-red-700 px-4 py-2 text-red-700"
          onClick={handleClear}
        >
          {isSure ? "ចុចម្ដងទៀត ដើម្បីលុប" : "លុបទាំងអស់"}
        </button>
      )}
`
    : ''
}    </main>
  );
}
`;

const SOLUTION = expenseApp(true).replace(
  '  const [error, setError] = useState("");\n',
  '  const [error, setError] = useState("");\n  const [isSure, setIsSure] = useState(false);\n',
);

export const REACT_LOCAL_STORAGE = lesson({
  title: 'កម្មវិធីដែលមិនភ្លេច៖ localStorage',
  slug: 'react-local-storage',
  minutes: 60,
  objectives: [
    'អាន `localStorage` តែម្ដង ពេល component ចាប់ផ្ដើម។',
    'រក្សាទុក state ដោយ `useEffect` រាល់ពេលវាប្ដូរ។',
    'ការពារកម្មវិធី ពេលទិន្នន័យដែលរក្សាទុកខូច។',
    'បង្កើត hook ផ្ទាល់ខ្លួន `useSaved`។',
  ],
  body: `
## State ភ្លេច

State រស់នៅតែពេលទំព័របើក។ បិទទំព័រ ហើយអ្វីៗបាត់។ ក្នុងវគ្គ JavaScript អ្នកបានប្រើ \`localStorage\` ជា **សៀវភៅកត់ត្រា** របស់ browser។ ឥឡូវយើងភ្ជាប់វាជាមួយ state។

ត្រូវការតែពីរជំហាន៖

1. **ពេលចាប់ផ្ដើម** — អានពីសៀវភៅកត់ត្រា មកជាតម្លៃដំបូងនៃ state។
2. **ពេល state ប្ដូរ** — សរសេរចូលសៀវភៅកត់ត្រា។

### ឧទាហរណ៍៖ ចាំឈ្មោះ

វាយឈ្មោះរបស់អ្នក រួចចុច **ដំណើរការ** ដើម្បីចាប់ផ្ដើមកម្មវិធីឡើងវិញ៖

${playReact(`
import { useEffect, useState } from "react";

export default function App() {
  const [name, setName] = useState(() => localStorage.getItem("name") ?? "");

  useEffect(() => {
    localStorage.setItem("name", name);
  }, [name]);

  return (
    <>
      <label>
        ឈ្មោះ{" "}
        <input value={name} onChange={(event) => setName(event.target.value)} />
      </label>
      <p>សួស្ដី {name || "អ្នកថ្មី"}!</p>
    </>
  );
}
`)}

ឈ្មោះនៅដដែល! ចុច **កូដដើម** ដើម្បីសម្អាតការចងចាំ។

> ក្នុងកន្លែងសរសេរកូដនេះ ការចងចាំនៅតែពេលមេរៀនបើក។ ក្នុងកម្មវិធីរបស់អ្នកផ្ទាល់ វានៅក្រោយបិទ browser។

## useState(() => …)

ហេតុអ្វីមាន \`() =>\` ក្នុង \`useState\`?

${table(
  ['សរសេរ', 'អានសៀវភៅកត់ត្រាពេលណា?'],
  [
    [
      '`useState(localStorage.getItem("name"))`',
      '**រាល់ដង** ដែល component ដំណើរការ',
    ],
    ['`useState(() => localStorage.getItem("name"))`', 'តែ **លើកដំបូង**'],
  ],
)}

React ប្រើតម្លៃដំបូងតែម្ដង ដូច្នេះការអានដងក្រោយៗខាតពេលទទេ។ ពេលអ្នកឲ្យ **អនុគមន៍** React ហៅវាតែលើកដំបូងប៉ុណ្ណោះ។

ប្រើ \`() =>\` ពេលតម្លៃដំបូងត្រូវការការងារ ដូចជាអាន ឬបំប្លែង។ សម្រាប់ \`useState(0)\` មិនបាច់ទេ។

## បញ្ជី និងវត្ថុ

\`localStorage\` រក្សាទុកតែអក្សរ។ វេចខ្ចប់ដោយ \`JSON.stringify\` ហើយបើកដោយ \`JSON.parse\`៖

### ឧទាហរណ៍៖ កិច្ចការដែលមិនបាត់

${playReact(`
import { useEffect, useState } from "react";

export default function App() {
  const [text, setText] = useState("");
  const [tasks, setTasks] = useState(
    () => JSON.parse(localStorage.getItem("tasks")) ?? [],
  );

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function handleSubmit(event) {
    event.preventDefault();
    if (text.trim() === "") {
      return;
    }
    setTasks([...tasks, { id: Date.now(), text: text.trim() }]);
    setText("");
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label>
          កិច្ចការ{" "}
          <input
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
        </label>{" "}
        <button>បន្ថែម</button>
      </form>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            {task.text}{" "}
            <button
              onClick={() => setTasks(tasks.filter((one) => one.id !== task.id))}
            >
              លុប
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
`)}

សង្កេតមើល៖ បន្ថែម និងលុប **មិនដឹង** ពី \`localStorage\` ទេ។ វាគ្រាន់តែប្ដូរ state។ Effect តែមួយរក្សាទុកឲ្យគ្រប់ករណី ដូច្នេះអ្នកមិនអាចភ្លេចបានទេ។

## លំដាប់សំខាន់ណាស់

អ្នកខ្លះ **អាន** ក្នុង effect ដែរ។ មើលអ្វីកើតឡើង៖

### ឧទាហរណ៍៖ អ្នកណាលុបពិន្ទុខ្ញុំ?

ចុច «+10» ពីរបីដង រួចចុច **ដំណើរការ**៖

${playReact(`
import { useEffect, useState } from "react";

export default function App() {
  const [score, setScore] = useState(0);

  useEffect(() => {
    console.log("រក្សាទុក", score);
    localStorage.setItem("score", score);
  }, [score]);

  useEffect(() => {
    const saved = Number(localStorage.getItem("score"));
    console.log("អានបាន", saved);
    setScore(saved);
  }, []);

  return <button onClick={() => setScore(score + 10)}>+10 ({score})</button>;
}
`)}

អាន Console ពីលើចុះក្រោម៖ កម្មវិធីរក្សាទុក \`0\` **មុន** អាន ដូច្នេះវាលុបពិន្ទុចាស់ចោល!

ប្ដូរលំដាប់ effect អាចលាក់បញ្ហា តែវានៅផុយស្រួយ។ ដំណោះស្រាយពិត៖ លុប effect ទីពីរ ហើយអានក្នុង \`useState\`៖

\`useState(() => Number(localStorage.getItem("score")))\`

ពេលនោះ គ្មានពេលណាដែល state ជា \`0\` ខុសការពិតទេ។ សាកកែ!

## ទិន្នន័យខូច

អ្វីដែលអ្នករក្សាទុក អាចខូច ឬមកពីកម្មវិធីជំនាន់ចាស់។ \`JSON.parse\` បោះកំហុស ហើយ component ទាំងមូលបាត់ពីទំព័រ។ អ្នកប្រើផ្ទុកឡើងវិញ ក៏នៅតែទទេ!

### ឧទាហរណ៍៖ ការពារខ្លួន

ចុច «ធ្វើឲ្យខូច» រួចចុច **ដំណើរការ**៖

${playReact(`
import { useEffect, useState } from "react";

const DEFAULTS = { size: 18, color: "green" };

function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem("settings"));
    return { ...DEFAULTS, ...saved };
  } catch (error) {
    console.warn("ការកំណត់ខូច។ ប្រើតម្លៃដើម។", error);
    return DEFAULTS;
  }
}

export default function App() {
  const [settings, setSettings] = useState(loadSettings);

  useEffect(() => {
    localStorage.setItem("settings", JSON.stringify(settings));
  }, [settings]);

  return (
    <>
      <p style={{ fontSize: settings.size, color: settings.color }}>
        រៀនបន្តិចម្ដងៗ
      </p>
      <button
        onClick={() => setSettings({ ...settings, size: settings.size + 2 })}
      >
        អក្សរធំ
      </button>{" "}
      <button onClick={() => setSettings({ ...settings, color: "purple" })}>
        ពណ៌ស្វាយ
      </button>{" "}
      <button onClick={() => localStorage.setItem("settings", "{ខូច")}>
        ធ្វើឲ្យខូច
      </button>
    </>
  );
}
`)}

- \`useState(loadSettings)\` ផ្ញើអនុគមន៍ដោយគ្មាន \`( )\`។ វាដូច \`useState(() => loadSettings())\`។
- \`catch\` ឲ្យកម្មវិធីបន្តដោយតម្លៃដើម។
- \`{ ...DEFAULTS, ...saved }\` បំពេញអ្វីដែលខ្វះ។ ថ្ងៃក្រោយ បើអ្នកបន្ថែម \`font\` ទៅ \`DEFAULTS\` អ្នកប្រើចាស់ក៏មានវាដែរ។

## Hook របស់អ្នកផ្ទាល់

«អាន រួចរក្សាទុក» នឹងត្រូវការច្រើនកន្លែង។ អ្នកអាចដាក់វាក្នុងអនុគមន៍មួយ។ អនុគមន៍ដែលប្រើ hook ក្នុងខ្លួន ហៅថា **custom hook** ហើយឈ្មោះវាត្រូវផ្ដើមដោយ \`use\`។

### ឧទាហរណ៍៖ useSaved

${playReact(`
import { useEffect, useState } from "react";

${USE_SAVED}

export default function App() {
  const [likes, setLikes] = useSaved("likes", 0);
  const [foods, setFoods] = useSaved("foods", ["អាម៉ុក"]);

  return (
    <>
      <button onClick={() => setLikes(likes + 1)}>❤️ {likes}</button>{" "}
      <button onClick={() => setFoods([...foods, "នំបញ្ចុក"])}>
        បន្ថែមម្ហូប
      </button>
      <p>{foods.join(", ")}</p>
    </>
  );
}
`)}

\`useSaved\` ប្រើដូច \`useState\` តែវាចាំ។ វាប្រគល់គូ \`[value, setValue]\` ដដែល ដូច្នេះ component មិនបាច់ដឹងពី JSON ឬ \`try\` ទេ។

ការហៅម្ដងៗមាន state **ផ្ទាល់ខ្លួន**។ \`likes\` និង \`foods\` មិនប៉ះគ្នាទេ ព្រោះ key ខុសគ្នា។

## អ្វីគួររក្សាទុក?

${table(
  ['State', 'រក្សាទុក?', 'ហេតុអ្វី'],
  [
    ['បញ្ជីកិច្ចការ ចំណាយ', '✅', 'អ្នកប្រើធ្វើវាដោយខ្លួនឯង'],
    ['ពណ៌ ទំហំអក្សរ', '✅', 'ជាចំណូលចិត្ត'],
    ['ចំនួនសរុប', '❌', 'គណនាពីបញ្ជី'],
    ['សារកំហុស', '❌', 'ចាស់ភ្លាមៗ'],
    ['លេខសម្ងាត់', '❌', 'អ្នកណាប្រើ browser នេះក៏អានបាន'],
  ],
)}

គេហទំព័រតែមួយ មានសៀវភៅកត់ត្រា **តែមួយ**។ គម្រោងទាំងអស់របស់អ្នកលើ GitHub Pages ស្ថិតក្រោមឈ្មោះគេហទំព័រតែមួយ (\`username.github.io\`) ដូច្នេះវាប្រើសៀវភៅរួមគ្នា។ ដាក់ឈ្មោះកម្មវិធីពីមុខ key៖ \`"expenses:list"\` ជំនួស \`"list"\`។

## កំហុសដែលជួបញឹកញាប់

- **ភ្លេច \`JSON.stringify\`** — អ្នករក្សាទុក \`"[object Object]"\`។
- **ភ្លេច \`?? []\`** — លើកដំបូង state ជា \`null\` ហើយ \`tasks.map\` មានកំហុស។
- **បញ្ជី effect ទទេ \`[]\`** — វារក្សាទុកតែលើកដំបូង។ ត្រូវ \`[tasks]\`។
- **Key ពីរកន្លែងដូចគ្នា** — ទិន្នន័យមួយសរសេរជាន់លើមួយទៀត។
- **ហៅ custom hook ក្នុង \`if\`** — ច្បាប់ដូច \`useState\`៖ នៅខាងលើ component ជានិច្ច។
`,
  task: `
នេះជាកម្មវិធីចំណាយពីជំពូកទី 3 ដែលភ្លេចអ្វីៗ។ ធ្វើឲ្យវាចាំ៖

1. ចម្លង \`load\` និង \`useSaved\` ពីឧទាហរណ៍ ហើយបន្ថែម \`useEffect\` ក្នុង \`import\`។
2. រក្សាទុក \`expenses\` និង \`filter\`។ កុំរក្សាទុក \`form\` និង \`error\`។
3. ប្រើ key ដែលផ្ដើមដោយ \`expenses:\`។
4. បន្ថែមប៊ូតុង «លុបទាំងអស់» ដែលលេចតែពេលមានចំណាយ។ ចុចលើកទីមួយវាសួរ «ចុចម្ដងទៀត ដើម្បីលុប» លើកទីពីរទើបលុប។

សាកល្បង៖ បន្ថែមចំណាយពីរ ប្ដូរតម្រង រួចចុច **ដំណើរការ**។

${playReact(expenseApp(false), { css: TAILWIND_CSS })}
`,
  answer: `
${playReact(SOLUTION, { css: TAILWIND_CSS })}

- ការប្ដូរតូចណាស់៖ \`useState([])\` ទៅ \`useSaved("expenses:list", [])\`។ កូដផ្សេងនៅដដែល។
- \`total\` មិនត្រូវរក្សាទុកទេ។ វាគណនាពីបញ្ជីដែលបានអាន។
- ការលុបមិនអាចត្រឡប់វិញបាន ដូច្នេះយើងសួរបញ្ជាក់។ \`isSure\` ជា state ធម្មតា ព្រោះមិនគួរចាំវា។

លំហាត់បន្ថែម៖ បើអ្នកប្រើចុច «លុបទាំងអស់» ម្ដង ហើយប្ដូរចិត្ត គាត់ត្រូវការប៊ូតុង «ទេ»។ បន្ថែមវា។
`,
  keyPoints: [
    'អានក្នុង `useState(() => …)` រក្សាទុកក្នុង `useEffect`។',
    '`useState(() => …)` ហៅអនុគមន៍តែលើកដំបូង។',
    'បញ្ជីរបស់ effect ត្រូវមាន state ដែលរក្សាទុក ដូចជា `[tasks]`។',
    'ប្រើ `try`/`catch` ពេលបើកទិន្នន័យ ព្រោះវាអាចខូច។',
    'Custom hook ជាអនុគមន៍ផ្ដើមដោយ `use` ដែលប្រើ hook ក្នុងខ្លួន។',
    'រក្សាទុកអ្វីដែលអ្នកប្រើធ្វើ មិនមែនអ្វីដែលគណនាបាន ឬអាថ៌កំបាំងទេ។',
  ],
  questions: [
    mc(
      'ហេតុអ្វីសរសេរ `useState(() => localStorage.getItem("name"))` ដោយមាន `() =>`?',
      [
        ['ដើម្បីអានតែលើកដំបូង', true],
        ['ដើម្បីរក្សាទុករាល់ពេលវាយ', false],
        ['ដើម្បីលុបតម្លៃចាស់', false],
        ['ព្រោះ `useState` មិនទទួលអក្សរ', false],
      ],
      'React ហៅអនុគមន៍នេះតែពេល component ចាប់ផ្ដើម។',
    ),
    mc(
      'Effect ណារក្សាទុក `tasks` រាល់ពេលវាប្ដូរ?',
      [
        ['Effect ដែលមានបញ្ជី `[tasks]`', true],
        ['Effect ដែលមានបញ្ជី `[]`', false],
        ['Effect ដែលមានបញ្ជី `["tasks"]`', false],
        ['Effect ដែលមានបញ្ជី `[localStorage]`', false],
      ],
      '`[]` រក្សាទុកតែលើកដំបូង។',
    ),
    mc(
      'លើកដំបូង គ្មានអ្វីរក្សាទុកទេ។ `JSON.parse(localStorage.getItem("tasks")) ?? []` ឲ្យអ្វី?',
      [
        ['បញ្ជីទទេ', true],
        ['`null`', false],
        ['កំហុស', false],
        ['អក្សរ `"tasks"`', false],
      ],
      '`JSON.parse(null)` ឲ្យ `null` ហើយ `??` យកខាងស្ដាំ។',
    ),
    mc(
      'កម្មវិធីរក្សាទុក `0` មុនអានពិន្ទុចាស់។ ដំណោះស្រាយល្អបំផុតគឺអ្វី?',
      [
        ['អានពិន្ទុជាតម្លៃដំបូងក្នុង `useState`', true],
        ['ចុចប៊ូតុងលឿនជាង', false],
        ['លុប `localStorage` រាល់ដង', false],
        ['ប្រើ effect បី', false],
      ],
      'ពេលនោះ state ត្រឹមត្រូវតាំងពីដំបូង។',
    ),
    mc(
      'មួយណាជាឈ្មោះត្រឹមត្រូវសម្រាប់ custom hook?',
      [
        ['`useSaved`', true],
        ['`savedHook`', false],
        ['`getSaved`', false],
        ['`Saved`', false],
      ],
      'វាត្រូវផ្ដើមដោយ `use` ដើម្បីឲ្យ React និងអ្នកអានកូដស្គាល់។',
    ),
    mc(
      'State ណាមិនគួររក្សាទុកក្នុង `localStorage`?',
      [
        ['លេខសម្ងាត់', true],
        ['បញ្ជីកិច្ចការ', false],
        ['ទំហំអក្សរដែលជ្រើស', false],
        ['ពណ៌ដែលជ្រើស', false],
      ],
      'អ្នកណាប្រើ browser នេះក៏អាចអានវាបាន។',
    ),
    trueFalse(
      'បើ `JSON.parse` ជួបអក្សរខូច វាបោះកំហុស។',
      true,
      'ដូច្នេះយើងដាក់វាក្នុង `try` ហើយប្រើតម្លៃដើមក្នុង `catch`។',
    ),
    trueFalse(
      'ហៅ `useSaved` ពីរដង ជាមួយ key ពីរផ្សេងគ្នា ឲ្យ state តែមួយរួមគ្នា។',
      false,
      'ការហៅម្ដងៗមាន state ផ្ទាល់ខ្លួន។',
    ),
    trueFalse(
      'ចំនួនសរុបនៃចំណាយ គួររក្សាទុកជាមួយបញ្ជី ដើម្បីកុំឲ្យបាត់។',
      false,
      'គណនាវាពីបញ្ជី។ បើរក្សាទុកទាំងពីរ វាអាចមិនត្រូវគ្នា។',
    ),
    fillBlank(
      'បំពេញ៖ `localStorage.setItem("tasks", JSON.____(tasks));`',
      ['stringify'],
      '`JSON.stringify` វេចខ្ចប់បញ្ជីជាអក្សរ។ `JSON.parse` បើកវាវិញ។',
    ),
  ],
});
