import {
  fillBlank,
  lesson,
  mc,
  playReact,
  table,
  TAILWIND_CSS,
  trueFalse,
} from '../helpers.mjs';

export const REACT_STATE = lesson({
  title: 'State៖ ឲ្យ component ចងចាំ',
  slug: 'react-state',
  minutes: 55,
  objectives: [
    'ពន្យល់ថាហេតុអ្វីអថេរធម្មតាមិនធ្វើឲ្យទំព័រប្ដូរ។',
    'បង្កើត state ដោយ `useState` ហើយប្ដូរវាពេលគេចុច។',
    'ប្រើ state ជាលេខ និងជា `true` ឬ `false`។',
    'ដឹងថា component នីមួយៗមាន state ផ្ទាល់ខ្លួន។',
  ],
  body: `
## ទំព័រដែលស្ងៀម

វិចិត្រសាលក្នុងជំពូកទី 2 ស្អាត តែចុចអ្វីក៏គ្មានអ្វីកើតឡើង។ សាកធ្វើឲ្យវារាប់ការចុច ដោយអថេរធម្មតា។

### ឧទាហរណ៍៖ អថេរធម្មតាមិនគ្រប់គ្រាន់

ចុចប៊ូតុងបីដង រួចមើល Console និងមើលលេខលើទំព័រ៖

${playReact(`
export default function App() {
  let likes = 0;

  function handleClick() {
    likes = likes + 1;
    console.log("likes ឥឡូវ", likes);
  }

  return <button onClick={handleClick}>❤️ {likes}</button>;
}
`)}

Console រាប់ 1, 2, 3 តែប៊ូតុងនៅតែ 0! មើលផែនទី៖ \`App\` ដំណើរការ **តែម្ដង**។

JSX ជាចម្លើយដែល \`App\` ឲ្យនៅពេលវាដំណើរការ។ យើងប្ដូរអថេរក្រោយមក តែគ្មាននរណាប្រាប់ React ឲ្យដំណើរការ \`App\` ម្ដងទៀតទេ។ ហើយបើវាដំណើរការម្ដងទៀតមែន \`let likes = 0\` នឹងចាប់ផ្ដើមពី 0 វិញ។

យើងត្រូវការអ្វីដែលធ្វើការងារពីរ៖

1. **ចងចាំ** តម្លៃ រវាងការដំណើរការម្ដងៗ។
2. **ប្រាប់ React** ឲ្យដំណើរការម្ដងទៀត ពេលតម្លៃប្ដូរ។

នោះគឺ **state**។

## useState

### ឧទាហរណ៍៖ ប៊ូតុងបេះដូង

${playReact(`
import { useState } from "react";

export default function App() {
  const [likes, setLikes] = useState(0);

  function handleClick() {
    setLikes(likes + 1);
  }

  return <button onClick={handleClick}>❤️ {likes}</button>;
}
`)}

ចុចម្ដងទៀត។ ឥឡូវលេខប្ដូរ ហើយផែនទីភ្លឺរាល់ពេលចុច។

មើលបន្ទាត់ \`useState\` ម្ដងមួយផ្នែក៖

${table(
  ['ផ្នែក', 'ន័យ'],
  [
    ['`useState(0)`', 'សុំ React ឲ្យចាំតម្លៃមួយ ដែលចាប់ផ្ដើមពី 0'],
    ['`likes`', 'តម្លៃបច្ចុប្បន្ន សម្រាប់អាន'],
    ['`setLikes`', 'អនុគមន៍សម្រាប់ប្ដូរតម្លៃ'],
    ['`const [ , ]`', 'បំបែកបញ្ជីពីរធាតុ ដូចក្នុងជំពូកទី 1'],
  ],
)}

ឈ្មោះអ្នកជ្រើសឯង តែគ្រប់គ្នាសរសេរតាមទម្លាប់៖ \`[x, setX]\`។

### រឿងដែលកើតឡើងពេលចុច

1. អ្នកចុច។ React ហៅ \`handleClick\`។
2. \`setLikes(0 + 1)\` ប្រាប់ React ថាតម្លៃថ្មីគឺ 1។
3. React ដំណើរការ \`App\` ម្ដងទៀត។ ម្ដងនេះ \`useState\` ឲ្យ **1** មិនមែន 0 ទេ។
4. JSX ថ្មីមាន 1 ហើយ React កែតែលេខនោះលើទំព័រ។

លេខ 0 ក្នុង \`useState(0)\` ប្រើតែ **លើកដំបូង** ប៉ុណ្ណោះ។

## onClick ត្រូវការអនុគមន៍

ប្រៀបធៀបពីរបន្ទាត់នេះ៖

${table(
  ['សរសេរ', 'អ្វីកើតឡើង'],
  [
    ['`onClick={handleClick}`', 'ឲ្យអនុគមន៍ទៅ React។ វាហៅពេលគេចុច ✅'],
    ['`onClick={handleClick()}`', 'ហៅភ្លាម ពេលបង្ហាញទំព័រ ❌'],
    ['`onClick={() => setLikes(0)}`', 'អនុគមន៍ថ្មីខ្លីមួយ សម្រាប់ផ្ញើតម្លៃ ✅'],
  ],
)}

គិតពីលេខទូរសព្ទ៖ អ្នក **ឲ្យលេខ** ទៅមិត្ត ដើម្បីឲ្យគេហៅពេលត្រូវការ។ អ្នកមិនហៅខ្លួនឯងភ្លាមទេ។

ឈ្មោះអនុគមន៍បែបនេះ ជាទម្លាប់ផ្ដើមដោយ \`handle\`៖ \`handleClick\`, \`handleDelete\`។

## State ពិត ឬមិនពិត

ជំពូកទី 2 បានបង្រៀនថាបង្ហាញ ឬលាក់ដោយលក្ខខណ្ឌ។ ឥឡូវលក្ខខណ្ឌមកពី state។

### ឧទាហរណ៍៖ បើក និងបិទចម្លើយ

${playReact(
  `
import { useState } from "react";

function Question({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="rounded-xl bg-white p-4 text-slate-900 shadow-md">
      <button
        className="w-full text-left font-bold leading-loose"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? "▼" : "▶"} {question}
      </button>
      {isOpen && <p className="mt-2 leading-loose text-slate-700">{answer}</p>}
    </section>
  );
}

export default function App() {
  return (
    <div className="space-y-3 bg-slate-100 p-4">
      <Question
        question="បណ្ណាល័យបើកម៉ោងប៉ុន្មាន?"
        answer="ពីម៉ោង 7 ព្រឹក ដល់ម៉ោង 5 ល្ងាច។"
      />
      <Question
        question="ខ្ចីសៀវភៅបានប៉ុន្មានថ្ងៃ?"
        answer="ខ្ចីបាន 14 ថ្ងៃ ហើយបន្តបានម្ដង។"
      />
    </div>
  );
}
`,
  { css: TAILWIND_CSS },
)}

- \`!isOpen\` ប្ដូរ \`true\` ទៅ \`false\` និង \`false\` ទៅ \`true\`។
- \`aria-expanded\` ប្រាប់កម្មវិធីអានអេក្រង់ថាចម្លើយបើក ឬបិទ។
- បើកសំណួរមួយ មិនបើកសំណួរផ្សេងទេ។ មើលផែនទី៖ \`Question\` នីមួយៗមាន \`isOpen\` **ផ្ទាល់ខ្លួន**។

## Props ឬ state?

${table(
  ['', 'Props', 'State'],
  [
    ['មកពីណា?', 'មេផ្ញើមក', 'component បង្កើតឯង'],
    ['ប្ដូរបានទេ?', 'កូនប្ដូរមិនបាន', 'ប្ដូរដោយអនុគមន៍ `set`'],
    ['ឧទាហរណ៍', 'អក្សរនៃសំណួរ', 'បើក ឬបិទ'],
  ],
)}

សំណួរសម្រាប់ជ្រើស៖ «តើតម្លៃនេះប្ដូរ **ពេលគេប្រើទំព័រ** ទេ?» បើប្ដូរ វាជា state។ បើមិនប្ដូរ វាជា props ឬអថេរធម្មតា។

## State ច្រើន

Component មួយអាចហៅ \`useState\` ច្រើនដង ម្ដងសម្រាប់រឿងមួយ៖

### ឧទាហរណ៍៖ ភ្លើងបន្ទប់

${playReact(`
import { useState } from "react";

export default function App() {
  const [isOn, setIsOn] = useState(false);
  const [presses, setPresses] = useState(0);

  function handleClick() {
    setIsOn(!isOn);
    setPresses(presses + 1);
  }

  return (
    <div>
      <p style={{ fontSize: 60 }}>{isOn ? "💡" : "🌑"}</p>
      <button onClick={handleClick}>{isOn ? "បិទ" : "បើក"}</button>
      <p>ចុចបាន {presses} ដង</p>
    </div>
  );
}
`)}

ចុចម្ដងប្ដូរ state ពីរ តែផែនទីបង្ហាញថា \`App\` ដំណើរការបន្ថែម **តែម្ដង**។ React ប្រមូលការប្ដូរទាំងអស់សិន។

**ច្បាប់សំខាន់៖** ហៅ \`useState\` នៅ **ខាងលើគេ** ក្នុង component ជានិច្ច។ កុំដាក់វាក្នុង \`if\` ឬរង្វិលជុំ។ React ស្គាល់ state តាមលំដាប់ដែលហៅ ដូច្នេះលំដាប់ត្រូវដដែលរាល់ពេល។

## កំហុសដែលជួបញឹកញាប់

- **ប្ដូរអថេរផ្ទាល់** — \`likes = likes + 1\` មិនប្រាប់ React ទេ។ ហៅ \`setLikes\`។
- **\`onClick={setLikes(likes + 1)}\`** — ហៅភ្លាម រួចហៅម្ដងទៀត មិនចេះចប់។
- **ភ្លេច \`import { useState } from "react"\`** — Console ប្រាប់ថា \`useState is not defined\`។
- **ប្រើ \`{ }\` ជំនួស \`[ ]\`** — សរសេរ \`const [likes, setLikes]\`។

កូដនេះឈប់ដំណើរការភ្លាម។ អាន Console រួចកែវា៖

${playReact(`
import { useState } from "react";

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <>
      <p>ពិន្ទុ៖ {score}</p>
      <button onClick={setScore(score + 1)}>ត្រូវ!</button>
    </>
  );
}
`)}

ចម្លើយ៖ \`onClick={() => setScore(score + 1)}\`។
`,
  task: `
បង្កើតប្រអប់កក់សំបុត្ររថយន្តក្រុង៖

1. បង្កើត state \`tickets\` ដែលចាប់ផ្ដើមពី 1។
2. ប៊ូតុង «+» និង «−» បន្ថែម ឬបន្ថយម្ដង 1។
3. បិទ «−» ពេលនៅសល់ 1 និងបិទ «+» ពេលដល់ 5 ដោយ \`disabled\`។
4. បង្ហាញតម្លៃសរុប៖ សំបុត្រមួយ 20000 រៀល។
5. បន្ថែម state \`isBooked\`។ ពេលចុច «កក់» បង្ហាញ «✅ កក់រួចហើយ» ជំនួសប៊ូតុង «កក់»។

${playReact(
  `
import { useState } from "react";

const PRICE = 20000;

export default function App() {
  return (
    <main className="space-y-4 bg-white p-6 text-slate-900">
      <h1 className="text-xl font-bold leading-relaxed">ភ្នំពេញ → សៀមរាប</h1>
      <div className="flex items-center gap-4">
        <button className="rounded-lg bg-slate-200 px-4 py-2 disabled:opacity-40">−</button>
        <span className="text-2xl font-bold">1</span>
        <button className="rounded-lg bg-slate-200 px-4 py-2 disabled:opacity-40">+</button>
      </div>
      <p>សរុប៖ {PRICE} រៀល</p>
      <button className="rounded-lg bg-blue-700 px-4 py-2 text-white">កក់</button>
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

const PRICE = 20000;

export default function App() {
  const [tickets, setTickets] = useState(1);
  const [isBooked, setIsBooked] = useState(false);

  return (
    <main className="space-y-4 bg-white p-6 text-slate-900">
      <h1 className="text-xl font-bold leading-relaxed">ភ្នំពេញ → សៀមរាប</h1>
      <div className="flex items-center gap-4">
        <button
          className="rounded-lg bg-slate-200 px-4 py-2 disabled:opacity-40"
          disabled={tickets === 1}
          onClick={() => setTickets(tickets - 1)}
        >
          −
        </button>
        <span className="text-2xl font-bold">{tickets}</span>
        <button
          className="rounded-lg bg-slate-200 px-4 py-2 disabled:opacity-40"
          disabled={tickets === 5}
          onClick={() => setTickets(tickets + 1)}
        >
          +
        </button>
      </div>
      <p>សរុប៖ {tickets * PRICE} រៀល</p>
      {isBooked ? (
        <p className="font-bold text-green-700">✅ កក់រួចហើយ</p>
      ) : (
        <button
          className="rounded-lg bg-blue-700 px-4 py-2 text-white"
          onClick={() => setIsBooked(true)}
        >
          កក់
        </button>
      )}
    </main>
  );
}
`,
  { css: TAILWIND_CSS },
)}

តម្លៃសរុបមិនមែនជា state ទេ។ យើងគណនាវាពី \`tickets\` រាល់ពេល ដូច្នេះវាត្រូវជានិច្ច។

លំហាត់បន្ថែម៖ បន្ទាប់ពីកក់រួច គេនៅប្ដូរចំនួនសំបុត្របាន។ ធ្វើឲ្យ «+» និង «−» បិទដែរ ពេល \`isBooked\` ពិត។
`,
  keyPoints: [
    'ប្ដូរអថេរធម្មតា មិនធ្វើឲ្យ React បង្ហាញទំព័រថ្មីទេ។',
    '`const [likes, setLikes] = useState(0)` ឲ្យតម្លៃ និងអនុគមន៍សម្រាប់ប្ដូរ។',
    'ហៅ `setLikes` ធ្វើឲ្យ React ដំណើរការ component ម្ដងទៀត។',
    '`onClick` ត្រូវការអនុគមន៍៖ `handleClick` ឬ `() => …`។',
    'Component នីមួយៗលើទំព័រមាន state ផ្ទាល់ខ្លួន។',
    'ហៅ `useState` នៅខាងលើគេ មិនក្នុង `if` ទេ។',
  ],
  questions: [
    mc(
      'ហេតុអ្វី `let likes = 0` រួច `likes = likes + 1` មិនប្ដូរលេខលើទំព័រ?',
      [
        ['ព្រោះ React មិនដឹងថាត្រូវដំណើរការ component ម្ដងទៀត', true],
        ['ព្រោះ `let` ប្រើក្នុង React មិនបាន', false],
        ['ព្រោះលេខត្រូវជា `const`', false],
        ['ព្រោះត្រូវការ `style.css`', false],
      ],
      'អថេរប្ដូរមែន តែ JSX នៅជារបស់ចាស់។ `set` ទើបប្រាប់ React។',
    ),
    mc(
      'ក្នុង `const [age, setAge] = useState(15)` តើ `setAge` ជាអ្វី?',
      [
        ['អនុគមន៍សម្រាប់ប្ដូរ `age`', true],
        ['តម្លៃបច្ចុប្បន្ន', false],
        ['លេខ 15', false],
        ['ឈ្មោះ component', false],
      ],
      'ធាតុទីមួយជាតម្លៃ ធាតុទីពីរជាអនុគមន៍ប្ដូរ។',
    ),
    mc(
      'កូដណាបន្ថែម 1 **ពេលគេចុច** ប៉ុណ្ណោះ?',
      [
        ['`onClick={() => setCount(count + 1)}`', true],
        ['`onClick={setCount(count + 1)}`', false],
        ['`onClick="setCount(count + 1)"`', false],
        ['`onClick={count + 1}`', false],
      ],
      '`() =>` បង្កើតអនុគមន៍ដែល React ហៅពេលគេចុច។',
    ),
    mc(
      '`useState(0)` នៅក្នុង component ដែលបានដំណើរការ 5 ដង។ លេខ 0 ប្រើពេលណា?',
      [
        ['តែលើកដំបូង', true],
        ['រាល់ពេល', false],
        ['តែលើកចុងក្រោយ', false],
        ['មិនដែលប្រើ', false],
      ],
      'ក្រោយលើកដំបូង React ឲ្យតម្លៃដែលវាចាំ។',
    ),
    mc(
      'បើ `isOpen` ស្មើ `true` តើ `setIsOpen(!isOpen)` ធ្វើអ្វី?',
      [
        ['ប្ដូរវាទៅ `false`', true],
        ['ទុកវាជា `true`', false],
        ['លុប state', false],
        ['ប្ដូរវាទៅ 0', false],
      ],
      'សញ្ញា `!` បញ្ច្រាស់ពិត និងមិនពិត។',
    ),
    mc(
      'តម្លៃណាគួរជា state?',
      [
        ['ចំនួនទំនិញក្នុងកន្ត្រក ដែលអតិថិជនប្ដូរ', true],
        ['ឈ្មោះហាងដែលមិនដែលប្ដូរ', false],
        ['តម្លៃសរុបដែលគណនាពីចំនួន', false],
        ['ចំណងជើងដែលមេផ្ញើមក', false],
      ],
      'State សម្រាប់អ្វីដែលប្ដូរពេលគេប្រើទំព័រ ហើយគណនាពីអ្វីផ្សេងមិនបាន។',
    ),
    trueFalse(
      'បើទំព័រមាន `<Question />` បី ការបើកមួយបើកទាំងបី។',
      false,
      'នីមួយៗមាន `isOpen` ផ្ទាល់ខ្លួន។',
    ),
    trueFalse(
      'Component មួយអាចហៅ `useState` ច្រើនដង។',
      true,
      'ម្ដងសម្រាប់រឿងមួយ ដូចជា `isOn` និង `presses`។',
    ),
    trueFalse(
      'យើងអាចហៅ `useState` ក្នុង `if` ដើម្បីសន្សំ។',
      false,
      'លំដាប់ hook ត្រូវដដែលរាល់ពេល ដូច្នេះហៅវានៅខាងលើគេជានិច្ច។',
    ),
    fillBlank(
      'បំពេញពាក្យ៖ `const [name, setName] = ____("");`',
      ['useState'],
      '`useState` សុំ React ឲ្យចាំតម្លៃមួយ។',
    ),
  ],
});
