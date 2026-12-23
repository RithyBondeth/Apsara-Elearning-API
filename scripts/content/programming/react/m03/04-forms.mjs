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

export const REACT_FORMS = lesson({
  title: 'ទម្រង់៖ ទទួលអ្វីដែលគេវាយ',
  slug: 'react-forms',
  minutes: 65,
  objectives: [
    'ភ្ជាប់ប្រអប់អក្សរទៅ state ដោយ `value` និង `onChange`។',
    'ប្រើ `checkbox` និង `select` ក្នុងទម្រង់។',
    'ទទួលទម្រង់ដោយ `onSubmit` ហើយពិនិត្យចម្លើយ។',
    'ច្រោះបញ្ជីភ្លាមៗ ពេលគេកំពុងវាយ។',
  ],
  body: `
## នរណាចាំអក្សរ?

ក្នុង HTML ធម្មតា ប្រអប់អក្សរចាំអ្វីដែលគេវាយដោយខ្លួនវា។ ក្នុងវគ្គ JavaScript យើងទៅសួរវា ដោយ \`querySelector\` ពេលត្រូវការ។

ក្នុង React យើងឲ្យ **state** ចាំ។ ប្រអប់គ្រាន់តែបង្ហាញ state។

### ឧទាហរណ៍៖ សួស្ដី!

វាយឈ្មោះរបស់អ្នក ហើយមើលផែនទី៖

${playReact(`
import { useState } from "react";

export default function App() {
  const [name, setName] = useState("");

  return (
    <>
      <label>
        ឈ្មោះ{" "}
        <input value={name} onChange={(event) => setName(event.target.value)} />
      </label>
      <p>សួស្ដី {name || "អ្នកមិនស្គាល់"}!</p>
      <p>{name.length} តួ</p>
      <button onClick={() => setName("")}>លុប</button>
    </>
  );
}
`)}

រង្វង់មួយកើតឡើងរាល់ពេលវាយ៖

1. អ្នកវាយអក្សរមួយ។ React ហៅ \`onChange\`។
2. \`event.target\` ជាប្រអប់ ហើយ \`event.target.value\` ជាអក្សរទាំងអស់ក្នុងវា។
3. \`setName\` ប្ដូរ state។
4. \`App\` ដំណើរការម្ដងទៀត ហើយប្រអប់បង្ហាញ \`value={name}\`។

ប្រអប់បែបនេះហៅថា **controlled input** មានន័យថា «ប្រអប់ដែល state គ្រប់គ្រង»។ ផលប្រយោជន៍៖ គ្រប់កន្លែងលើទំព័រដឹងភ្លាមថាគេវាយអ្វី ហើយ \`setName("")\` លុបប្រអប់បាន។

\`name || "អ្នកមិនស្គាល់"\` មានន័យថា៖ បើ \`name\` ទទេ ប្រើពាក្យខាងស្ដាំ។

(តួអក្សរខ្មែរមួយអាចរាប់ច្រើនជាងមួយ ព្រោះស្រៈ និងជើងរាប់ដាច់ពីគ្នា។)

## ប្រអប់ប្រភេទផ្សេងៗ

${table(
  ['ធាតុ', 'បង្ហាញ state', 'អានតម្លៃថ្មី'],
  [
    ['`<input>`', '`value={text}`', '`event.target.value`'],
    ['`<textarea>`', '`value={text}`', '`event.target.value`'],
    ['`<select>`', '`value={choice}`', '`event.target.value`'],
    ['`<input type="checkbox">`', '`checked={isOn}`', '`event.target.checked`'],
  ],
)}

### ឧទាហរណ៍៖ កុម្ម៉ង់ភេសជ្ជៈ

${playReact(`
import { useState } from "react";

export default function App() {
  const [drink, setDrink] = useState("កាហ្វេ");
  const [cups, setCups] = useState("1");
  const [hasIce, setHasIce] = useState(true);

  const total = Number(cups) * 4000;

  return (
    <>
      <p>
        <label>
          ភេសជ្ជៈ{" "}
          <select value={drink} onChange={(event) => setDrink(event.target.value)}>
            <option>កាហ្វេ</option>
            <option>តែ</option>
            <option>ទឹកក្រូច</option>
          </select>
        </label>
      </p>
      <p>
        <label>
          ចំនួន{" "}
          <input
            type="number"
            min="1"
            value={cups}
            onChange={(event) => setCups(event.target.value)}
          />
        </label>
      </p>
      <p>
        <label>
          <input
            type="checkbox"
            checked={hasIce}
            onChange={(event) => setHasIce(event.target.checked)}
          />{" "}
          ដាក់ទឹកកក
        </label>
      </p>
      <p>
        {drink} {cups} កែវ {hasIce ? "🧊" : "☕"} — {total} រៀល
      </p>
    </>
  );
}
`)}

**ប្រយ័ត្ន៖** \`event.target.value\` ជា **អក្សរ** ជានិច្ច ទោះប្រអប់ជា \`type="number"\` ក៏ដោយ។ យើងទុកវាជាអក្សរក្នុង state ហើយប្រើ \`Number(cups)\` ពេលគណនា។

## ស្វែងរកភ្លាមៗ

State អក្សរមួយ បូកនឹង \`filter\` ឲ្យប្រអប់ស្វែងរក៖

### ឧទាហរណ៍៖ ស្វែងរកខេត្ត

${playReact(`
import { useState } from "react";

const provinces = ["បាត់ដំបង", "សៀមរាប", "កំពត", "កំពង់ចាម", "កំពង់ធំ", "តាកែវ"];

export default function App() {
  const [search, setSearch] = useState("");

  const found = provinces.filter((name) => name.includes(search.trim()));

  return (
    <>
      <input
        type="search"
        aria-label="ស្វែងរកខេត្ត"
        placeholder="ស្វែងរកខេត្ត…"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
      {found.length === 0 && <p>រកមិនឃើញ «{search}» ទេ</p>}
      <ul>
        {found.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </>
  );
}
`)}

វាយ «កំពង់»។ យើងមិនលុបខេត្តណាពីបញ្ជីទេ៖ \`provinces\` នៅដដែល ហើយ \`found\` គណនាថ្មីរាល់ពេល។ ដូច្នេះពេលលុបអក្សរ ខេត្តទាំងអស់ត្រឡប់មកវិញ។

## ផ្ញើទម្រង់

ដាក់ប្រអប់ក្នុង \`<form>\` ហើយប្រើ \`onSubmit\`។ វាដំណើរការទាំងពេលចុចប៊ូតុង និងពេលចុច **Enter**។

### ឧទាហរណ៍៖ បន្ថែមកិច្ចការ

${playReact(`
import { useState } from "react";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const clean = text.trim();
    if (clean === "") {
      setError("សូមវាយកិច្ចការសិន");
      return;
    }

    setTasks([...tasks, { id: Date.now(), text: clean }]);
    setText("");
    setError("");
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label>
          កិច្ចការថ្មី{" "}
          <input value={text} onChange={(event) => setText(event.target.value)} />
        </label>{" "}
        <button>បន្ថែម</button>
        {error && <p role="alert">⚠️ {error}</p>}
      </form>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>{task.text}</li>
        ))}
      </ul>
    </>
  );
}
`)}

អនុគមន៍ \`handleSubmit\` ដើរតាមលំដាប់ដែលអ្នកនឹងប្រើរាល់ពេល៖

1. **\`event.preventDefault()\`** — ហាម browser ផ្ទុកទំព័រថ្មី។ បើភ្លេច state ទាំងអស់បាត់។
2. **ពិនិត្យ** — បើខុស ដាក់សារ ហើយ \`return\`។
3. **រក្សាទុក** — បង្កើតបញ្ជីថ្មី។
4. **សម្អាត** — ប្រអប់ និងសារត្រឡប់ទៅទទេ។

\`role="alert"\` ឲ្យកម្មវិធីអានអេក្រង់អានសារភ្លាម។

## ប្រអប់ច្រើន វត្ថុមួយ

ទម្រង់មាន 6 ប្រអប់ មិនបាច់មាន state 6 ទេ។ ដាក់វាក្នុងវត្ថុមួយ ហើយឲ្យ \`name\` របស់ប្រអប់ប្រាប់ថាផ្នែកណាត្រូវប្ដូរ៖

${code(
  `
const [form, setForm] = useState({ name: "", phone: "" });

function handleChange(event) {
  setForm({ ...form, [event.target.name]: event.target.value });
}

<input name="name" value={form.name} onChange={handleChange} />
<input name="phone" value={form.phone} onChange={handleChange} />
`,
  'jsx',
)}

\`[event.target.name]\` ក្នុងវត្ថុ មានន័យថា «ប្រើ **តម្លៃ** នេះជាឈ្មោះ»។ បើប្រអប់ឈ្មោះ \`phone\` វាដូចសរសេរ \`{ ...form, phone: … }\`។

## កំហុសដែលជួបញឹកញាប់

- **មាន \`value\` តែគ្មាន \`onChange\`** — វាយអក្សរមិនចូល។ State មិនប្ដូរ ដូច្នេះប្រអប់នៅដដែល។
- **\`useState()\` ទទេ** — \`value\` ជា \`undefined\`។ ចាប់ផ្ដើមពី \`""\`។
- **ភ្លេច \`preventDefault\`** — ទំព័រផ្ទុកឡើងវិញ ហើយអ្វីៗបាត់។
- **បូកអក្សរ** — \`"2" + "3"\` ឲ្យ \`"23"\`។ ប្រើ \`Number\`។
- **ប្រើ \`onClick\` លើប៊ូតុង ជំនួស \`onSubmit\`** — ចុច Enter មិនដំណើរការតាមដែលរំពឹង។

ប្រអប់នេះវាយអ្វីក៏មិនចូល។ អានការព្រមានក្នុង Console រួចកែវា៖

${playReact(`
import { useState } from "react";

export default function App() {
  const [city, setCity] = useState("ភ្នំពេញ");

  return (
    <label>
      ទីក្រុង <input value={city} />
    </label>
  );
}
`)}

ចម្លើយ៖ បន្ថែម \`onChange={(event) => setCity(event.target.value)}\`។
`,
  task: `
បង្កើតសៀវភៅកត់ចំណាយ៖

1. ទម្រង់មាន \`label\` (ចំណាយលើអ្វី), \`amount\` (លេខ) និង \`category\` (\`select\`)។ ដាក់ទាំងបីក្នុង state វត្ថុមួយ ហើយប្រើ \`handleChange\` តែមួយ។
2. ពេលផ្ញើ៖ \`label\` មិនត្រូវទទេ ហើយ \`amount\` ត្រូវធំជាង 0។ បើខុស បង្ហាញសារ។
3. បើត្រូវ បន្ថែមទៅបញ្ជី ហើយសម្អាតទម្រង់។
4. បន្ថែម \`select\` មួយទៀត ដើម្បីបង្ហាញតែប្រភេទមួយ ឬទាំងអស់។
5. បង្ហាញចំណាយសរុបនៃអ្វីដែលកំពុងបង្ហាញ។

${playReact(
  `
import { useState } from "react";

const CATEGORIES = ["អាហារ", "ធ្វើដំណើរ", "សិក្សា"];
const EMPTY = { label: "", amount: "", category: "អាហារ" };
const FIELD = "w-full rounded-lg border border-slate-400 bg-white p-2";

export default function App() {
  const [form, setForm] = useState(EMPTY);

  return (
    <main className="space-y-4 bg-white p-6 text-slate-900">
      <h1 className="text-xl font-bold leading-relaxed">ចំណាយរបស់ខ្ញុំ</h1>
      <form className="space-y-3">
        <label className="block">
          ចំណាយលើអ្វី?
          <input name="label" className={FIELD} />
        </label>
        <button className="rounded-lg bg-blue-700 px-4 py-2 text-white">
          បន្ថែម
        </button>
      </form>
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

const CATEGORIES = ["អាហារ", "ធ្វើដំណើរ", "សិក្សា"];
const EMPTY = { label: "", amount: "", category: "អាហារ" };
const FIELD = "w-full rounded-lg border border-slate-400 bg-white p-2";

export default function App() {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState("");
  const [expenses, setExpenses] = useState([]);
  const [filter, setFilter] = useState("ទាំងអស់");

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

    if (label === "") {
      setError("សូមវាយថាចំណាយលើអ្វី");
      return;
    }
    if (!(amount > 0)) {
      setError("ចំនួនប្រាក់ត្រូវធំជាង 0");
      return;
    }

    setExpenses([
      ...expenses,
      { id: Date.now(), label, amount, category: form.category },
    ]);
    setForm(EMPTY);
    setError("");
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
    </main>
  );
}
`,
  { css: TAILWIND_CSS },
)}

- យើងប្ដូរ \`amount\` ទៅជាលេខ **មុន** រក្សាទុក ដូច្នេះការបូកត្រឹមត្រូវ។
- \`!(amount > 0)\` ចាប់ទាំង 0 លេខអវិជ្ជមាន និង \`NaN\`។
- \`shown\` និង \`total\` គណនា មិនមែន state ទេ។

កម្មវិធីនេះភ្លេចអ្វីៗពេលបិទទំព័រ។ យើងនឹងឲ្យវាចងចាំក្នុងជំពូកទី 5។
`,
  keyPoints: [
    'Controlled input៖ `value={name}` និង `onChange` ដែលហៅ `setName`។',
    '`checkbox` ប្រើ `checked` និង `event.target.checked`។',
    'តម្លៃពីប្រអប់ជាអក្សរ។ ប្រើ `Number` ពេលគណនា។',
    'ប្រើ `onSubmit` លើ `form` ហើយហៅ `event.preventDefault()` មុនគេ។',
    'ពិនិត្យ រក្សាទុក រួចសម្អាត។',
    'ទម្រង់វែង៖ វត្ថុមួយ និង `[event.target.name]`។',
  ],
  questions: [
    mc(
      'ប្រអប់អក្សរមាន `value={city}` តែគ្មាន `onChange`។ អ្វីកើតឡើងពេលវាយ?',
      [
        ['អក្សរមិនចូល', true],
        ['`city` ប្ដូរដោយស្វ័យប្រវត្តិ', false],
        ['ទំព័រផ្ទុកឡើងវិញ', false],
        ['អក្សរចូល តែមើលមិនឃើញ', false],
      ],
      'ប្រអប់បង្ហាញ state ហើយ state មិនប្ដូរ។',
    ),
    mc(
      'តើអក្សរដែលគេវាយនៅត្រង់ណា?',
      [
        ['`event.target.value`', true],
        ['`event.value`', false],
        ['`event.text`', false],
        ['`target.event`', false],
      ],
      '`event.target` ជាប្រអប់ ហើយ `value` ជាអក្សរក្នុងវា។',
    ),
    mc(
      'សម្រាប់ `checkbox` តើគូណាត្រឹមត្រូវ?',
      [
        ['`checked` និង `event.target.checked`', true],
        ['`value` និង `event.target.value`', false],
        ['`isOn` និង `event.target.isOn`', false],
        ['`checked` និង `event.target.value`', false],
      ],
      '`checkbox` ប្រាប់ពិត ឬមិនពិត តាម `checked`។',
    ),
    mc(
      'ហេតុអ្វីហៅ `event.preventDefault()` ក្នុង `handleSubmit`?',
      [
        ['ដើម្បីហាម browser ផ្ទុកទំព័រថ្មី', true],
        ['ដើម្បីលុបអក្សរក្នុងប្រអប់', false],
        ['ដើម្បីពិនិត្យចម្លើយ', false],
        ['ដើម្បីរក្សាទុកក្នុងបញ្ជី', false],
      ],
      'បើទំព័រផ្ទុកថ្មី state ទាំងអស់បាត់។',
    ),
    mc(
      '`a` ស្មើ `"2"` និង `b` ស្មើ `"3"` មកពីប្រអប់ពីរ។ កូដណាឲ្យ 5?',
      [
        ['`Number(a) + Number(b)`', true],
        ['`a + b`', false],
        ['`Number(a + b)`', false],
        ['`"a" + "b"`', false],
      ],
      '`a + b` ឲ្យ `"23"` ហើយ `Number(a + b)` ឲ្យ 23។',
    ),
    mc(
      'ក្នុងប្រអប់ស្វែងរក អ្វីគួរជា state?',
      [
        ['តែអក្សរដែលគេវាយ', true],
        ['តែបញ្ជីលទ្ធផល', false],
        ['ទាំងអក្សរ និងបញ្ជីលទ្ធផល', false],
        ['គ្មានអ្វីសោះ', false],
      ],
      'លទ្ធផលគណនាបានពីអក្សរ និងបញ្ជីដើម។',
    ),
    trueFalse(
      '`<input type="number">` ឲ្យ `event.target.value` ជាលេខ។',
      false,
      'វានៅតែជាអក្សរ។ ប្រើ `Number(…)`។',
    ),
    trueFalse(
      '`onSubmit` លើ `form` ដំណើរការទាំងពេលចុចប៊ូតុង និងពេលចុច Enter ក្នុងប្រអប់។',
      true,
      'ដូច្នេះវាល្អជាង `onClick` លើប៊ូតុង។',
    ),
    trueFalse(
      'ដើម្បីលុបអក្សរក្នុង controlled input យើងគ្រាន់តែហៅ `setText("")`។',
      true,
      'ប្រអប់បង្ហាញ state ដូច្នេះ state ទទេ ប្រអប់ក៏ទទេ។',
    ),
    fillBlank(
      'បំពេញពាក្យ៖ `<form ____={handleSubmit}>` ហៅ `handleSubmit` ពេលគេផ្ញើទម្រង់។',
      ['onSubmit'],
      'ចំណាំអក្សរ S ធំ ដូចក្នុង `onClick` និង `onChange`។',
    ),
  ],
});
