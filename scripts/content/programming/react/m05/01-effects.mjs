import {
  fig,
  fillBlank,
  lesson,
  mc,
  playReact,
  table,
  trueFalse,
} from '../helpers.mjs';

export const REACT_EFFECTS = lesson({
  title: 'useEffect៖ ធ្វើការជាមួយអ្វីនៅក្រៅ React',
  slug: 'react-effects',
  minutes: 60,
  objectives: [
    'ពន្យល់ថាពេលណាត្រូវការ `useEffect` ហើយពេលណាមិនត្រូវការ។',
    'ប្រើបញ្ជី `[ ]` ដើម្បីកំណត់ថា effect ដំណើរការពេលណា។',
    'សម្អាតនាឡិកា ពេល component ចេញពីទំព័រ។',
    'កែនាឡិកាដែលជាប់គាំងនៅលេខ 1។',
  ],
  body: `
## ពិភពខាងក្រៅ React

រហូតមកដល់ពេលនេះ component របស់យើងធ្វើតែការងារមួយ៖ យក props និង state មក **គណនា** ថាទំព័រត្រូវមើលទៅដូចម្ដេច។

តែកម្មវិធីពិតត្រូវធ្វើការជាមួយអ្វីដែលនៅ **ខាងក្រៅ** React៖

- នាឡិកា (\`setInterval\`)
- ការចងចាំរបស់ browser (\`localStorage\`)
- ទិន្នន័យពី server (\`fetch\`)

ចុះបើយើងសរសេរវាក្នុង component ត្រង់ៗ?

### ឧទាហរណ៍៖ នាឡិកាច្រើនពេក

\`startClock\` នេះគ្រាន់តែធ្វើពុតជាបើកនាឡិកា។ ចុច ❤️ ពីរបីដង រួចមើល Console៖

${playReact(`
import { useState } from "react";

function startClock() {
  console.log("⏰ បើកនាឡិកាថ្មី");
}

export default function App() {
  const [likes, setLikes] = useState(0);

  startClock();

  return <button onClick={() => setLikes(likes + 1)}>❤️ {likes}</button>;
}
`)}

រាល់ពេល state ប្ដូរ React ដំណើរការ \`App\` ម្ដងទៀត ហើយបើកនាឡិកា **ថ្មីមួយទៀត**។ ចុច ❤️ មិនពាក់ព័ន្ធនឹងនាឡិកាទេ! យើងចង់បាននាឡិកាតែមួយ។

## useEffect

\`useEffect\` ប្រាប់ React ថា៖ «បង្ហាញទំព័រឲ្យរួចសិន រួចធ្វើការងារនេះ»។

### ឧទាហរណ៍៖ បើកតែម្ដង

${playReact(`
import { useEffect, useState } from "react";

function startClock() {
  console.log("⏰ បើកនាឡិកាថ្មី");
}

export default function App() {
  const [likes, setLikes] = useState(0);

  useEffect(() => {
    startClock();
  }, []);

  return <button onClick={() => setLikes(likes + 1)}>❤️ {likes}</button>;
}
`)}

ចុចប៉ុន្មានក៏បាន នាឡិកាបើកតែម្ដង។ \`useEffect\` ទទួលរបស់ពីរ៖

1. **អនុគមន៍** — ការងារដែលត្រូវធ្វើ។ ការងារនេះហៅថា **effect**។
2. **បញ្ជី** \`[ ]\` — ប្រាប់ថាត្រូវធ្វើម្ដងទៀតពេលណា។

## បញ្ជីប្រាប់ថាពេលណា

### ឧទាហរណ៍៖ effect បី

ចុចប៊ូតុងទាំងពីរ ហើយមើលថាលេខណាលេចក្នុង Console៖

${playReact(`
import { useEffect, useState } from "react";

export default function App() {
  const [name, setName] = useState("សុខា");
  const [likes, setLikes] = useState(0);

  useEffect(() => {
    console.log("1. រាល់ពេលដំណើរការ");
  });

  useEffect(() => {
    console.log("2. តែលើកដំបូង");
  }, []);

  useEffect(() => {
    console.log("3. ឈ្មោះគឺ", name);
  }, [name]);

  return (
    <>
      <p>
        {name} ❤️ {likes}
      </p>
      <button onClick={() => setLikes(likes + 1)}>ចូលចិត្ត</button>{" "}
      <button onClick={() => setName(name === "សុខា" ? "ម៉ាលី" : "សុខា")}>
        ប្ដូរឈ្មោះ
      </button>
    </>
  );
}
`)}

${table(
  ['សរសេរ', 'Effect ដំណើរការពេលណា?'],
  [
    ['គ្មានបញ្ជី', 'ក្រោយ component ដំណើរការ **រាល់ដង**'],
    ['`[]`', 'តែពេល component បង្ហាញ **លើកដំបូង**'],
    ['`[name]`', 'លើកដំបូង និងរាល់ពេល `name` **ប្ដូរ**'],
  ],
)}

ក្នុងភាសាអង់គ្លេស បញ្ជីនេះហៅថា **dependencies** មានន័យថា «អ្វីដែល effect ពឹងផ្អែក»។

**ច្បាប់៖** props ឬ state ណាដែល effect **អាន** ត្រូវដាក់ក្នុងបញ្ជី។ បើភ្លេច effect អាចប្រើតម្លៃចាស់។ អនុគមន៍ \`set…\` មិនបាច់ដាក់ទេ ព្រោះវាមិនដែលប្ដូរ។

## សម្អាតពេលចេញ

ពេលអ្នកចេញពីបន្ទប់ អ្នកបិទភ្លើង។ Effect ដែល **បើក** អ្វីមួយ ក៏ត្រូវ **បិទ** វាដែរ។ សរសេរ \`return\` ជាមួយអនុគមន៍មួយ៖ React ហៅវានៅពេលត្រូវសម្អាត។

### ឧទាហរណ៍៖ នាឡិកាពិត

${playReact(`
import { useEffect, useState } from "react";

function Clock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    console.log("🟢 បើកនាឡិកា");
    const timer = setInterval(() => setNow(new Date()), 1000);

    return () => {
      console.log("🔴 បិទនាឡិកា");
      clearInterval(timer);
    };
  }, []);

  return <p style={{ fontSize: 32 }}>{now.toLocaleTimeString("km-KH")}</p>;
}

export default function App() {
  const [isShown, setIsShown] = useState(true);

  return (
    <>
      <button onClick={() => setIsShown(!isShown)}>
        {isShown ? "លាក់នាឡិកា" : "បង្ហាញនាឡិកា"}
      </button>
      {isShown && <Clock />}
    </>
  );
}
`)}

- មើលផែនទី៖ \`Clock\` ដំណើរការរៀងរាល់វិនាទី តែ 🟢 លេចតែម្ដង។
- ចុច «លាក់នាឡិកា»៖ \`Clock\` ចេញពីទំព័រ ហើយ 🔴 លេចឡើង។

បើគ្មាន \`clearInterval\` នាឡិកាបន្តដើរ ទោះគ្មាននរណាឃើញវា។ លាក់ និងបង្ហាញដប់ដង អ្នកមាននាឡិកាដប់!

### ឧទាហរណ៍៖ ប្ដូរបន្ទប់ជជែក

Effect ដែលមាន \`[room]\` ក៏សម្អាតដែរ **មុន** ចាប់ផ្ដើមម្ដងទៀត៖

${playReact(`
import { useEffect, useState } from "react";

function ChatRoom({ room }) {
  useEffect(() => {
    console.log("🟢 ចូល", room);

    return () => {
      console.log("🔴 ចេញ", room);
    };
  }, [room]);

  return <p>អ្នកកំពុងនៅក្នុងបន្ទប់ {room}</p>;
}

export default function App() {
  const [room, setRoom] = useState("គណិត");

  return (
    <>
      <button onClick={() => setRoom("គណិត")}>គណិត</button>{" "}
      <button onClick={() => setRoom("រូប")}>រូប</button>{" "}
      <button onClick={() => setRoom("")}>ចាកចេញ</button>
      {room !== "" && <ChatRoom room={room} />}
    </>
  );
}
`)}

ចុច «រូប» រួច «ចាកចេញ» ហើយប្រៀបធៀបជាមួយរូបនេះ៖

${fig(
  'effect-life',
  'បង្ហាញលើកដំបូង៖ ចូល គណិត។ room ប្ដូរ៖ ចេញ គណិត រួចចូល រូប។ ចេញពីទំព័រ៖ ចេញ រូប។',
  'បើក (បៃតង) មួយ ត្រូវមានបិទ (ទឹកក្រូច) មួយជានិច្ច។',
)}

ពេលប្ដូរបន្ទប់ React ចេញពីបន្ទប់ចាស់សិន រួចទើបចូលបន្ទប់ថ្មី។ អ្នកមិនដែលនៅបន្ទប់ពីរក្នុងពេលតែមួយទេ។

## នាឡិកាដែលជាប់គាំងនៅ 1

### ឧទាហរណ៍៖ កំហុសដ៏ល្បី

រង់ចាំបីវិនាទី៖

${playReact(`
import { useEffect, useState } from "react";

export default function App() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      console.log("seconds ដែល effect ស្គាល់៖", seconds);
      setSeconds(seconds + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return <p>{seconds} វិនាទី</p>;
}
`)}

Effect ដំណើរការតែលើកដំបូង ដូច្នេះវាស្គាល់តែ \`seconds\` លើកដំបូង គឺ \`0\`។ រៀងរាល់វិនាទី វាគណនា \`0 + 1\`។

ដំណោះស្រាយ៖ ប្រើទម្រង់ដែលអ្នករៀនក្នុងជំពូកទី 3។ ប្ដូរ \`setSeconds(seconds + 1)\` ទៅ៖

\`setSeconds((current) => current + 1)\`

React ផ្ញើតម្លៃចុងក្រោយមកឲ្យ ដូច្នេះ effect លែងត្រូវការអាន \`seconds\`។ លុប \`console.log\` ចោលផង។

## ពេលណាមិនត្រូវការ effect

អ្នកចាប់ផ្ដើមច្រើនតែប្រើ \`useEffect\` ច្រើនពេក។ សួរខ្លួនឯង៖ **«តើនេះពាក់ព័ន្ធនឹងអ្វីនៅក្រៅ React ទេ?»**

${table(
  ['ចង់ធ្វើអ្វី?', 'ប្រើអ្វី?'],
  [
    ['គណនាតម្លៃសរុប ឬច្រោះបញ្ជី', 'គណនាត្រង់ៗក្នុង component'],
    ['ឆ្លើយតបពេលគេចុច ឬផ្ញើទម្រង់', 'អនុគមន៍ `handle…`'],
    ['បើកនាឡិកា', '`useEffect` និងសម្អាត'],
    ['រក្សាទុកក្នុង `localStorage`', '`useEffect` (មេរៀនបន្ទាប់)'],
    ['ទាញទិន្នន័យពេលទំព័របើក', '`useEffect` (មេរៀនទី 17)'],
  ],
)}

ឧទាហរណ៍ \`const total = price * count;\` មិនត្រូវការ state ឬ effect ទេ។

## កំហុសដែលជួបញឹកញាប់

- **ភ្លេចបញ្ជី** — effect ដំណើរការរាល់ដង។ បើវាហៅ \`set…\` ផង វាអាចវិលមិនចេះចប់៖ effect → state ប្ដូរ → effect → …
- **ភ្លេចសម្អាត** — នាឡិកាចាស់នៅតែដើរ។
- **\`return clearInterval(timer)\`** — នេះបិទនាឡិកា **ភ្លាម**។ ត្រូវជាអនុគមន៍៖ \`return () => clearInterval(timer)\`។
- **ដាក់ \`useEffect\` ក្នុង \`if\`** — hook ត្រូវនៅខាងលើ component ជានិច្ច។ ដាក់ \`if\` **ក្នុង** effect វិញ។
- **ដាក់អ្វីៗទាំងអស់ក្នុង effect មួយ** — ការងារពីរផ្សេងគ្នា ប្រើ effect ពីរ។
`,
  task: `
បង្កើតនាឡិការាប់ថយសម្រាប់រៀន៖

1. ចាប់ពី 10 វិនាទី។ ប៊ូតុង «ចាប់ផ្ដើម» និង «ផ្អាក» (ប៊ូតុងតែមួយ ប្ដូរអក្សរ)។
2. ពេលកំពុងដើរ លេខថយមួយរៀងរាល់វិនាទី។ ពេលផ្អាក វាឈប់។
3. ដល់ 0 វាឈប់ ហើយបង្ហាញ «🎉 សម្រាកសិន!» ជំនួសប៊ូតុងនោះ។
4. ប៊ូតុង «ចាប់ពីដើម» ដាក់លេខទៅ 10 ហើយផ្អាក។

ជំនួយ៖ \`setTimeout\` មួយ ធ្វើឲ្យលេខថយ **ម្ដង**។ បើ \`seconds\` នៅក្នុងបញ្ជី effect ដំណើរការម្ដងទៀតពេលវាប្ដូរ ហើយបើក \`setTimeout\` ថ្មី។

${playReact(`
import { useEffect, useState } from "react";

const START = 10;

export default function App() {
  const [seconds, setSeconds] = useState(START);
  const [isRunning, setIsRunning] = useState(false);

  return (
    <>
      <p style={{ fontSize: 48 }}>{seconds}</p>
      <button>ចាប់ផ្ដើម</button>
    </>
  );
}
`)}
`,
  answer: `
${playReact(`
import { useEffect, useState } from "react";

const START = 10;

export default function App() {
  const [seconds, setSeconds] = useState(START);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning || seconds === 0) {
      return;
    }

    const timer = setTimeout(() => setSeconds(seconds - 1), 1000);

    return () => clearTimeout(timer);
  }, [isRunning, seconds]);

  function handleReset() {
    setSeconds(START);
    setIsRunning(false);
  }

  return (
    <>
      <p style={{ fontSize: 48 }}>{seconds}</p>
      {seconds === 0 ? (
        <p>🎉 សម្រាកសិន!</p>
      ) : (
        <button onClick={() => setIsRunning(!isRunning)}>
          {isRunning ? "ផ្អាក" : "ចាប់ផ្ដើម"}
        </button>
      )}{" "}
      <button onClick={handleReset}>ចាប់ពីដើម</button>
    </>
  );
}
`)}

- \`seconds - 1\` ត្រឹមត្រូវនៅទីនេះ ព្រោះ \`seconds\` នៅក្នុងបញ្ជី។ Effect ស្គាល់លេខថ្មីជានិច្ច។
- \`return;\` ទទេក្នុង \`if\` មានន័យថា «គ្មានអ្វីត្រូវធ្វើ ហើយគ្មានអ្វីត្រូវសម្អាត»។
- ពេលចុច «ផ្អាក» React សម្អាត៖ \`clearTimeout\` បោះបង់នាឡិកាដែលកំពុងរង់ចាំ។
- «🎉» មិនត្រូវការ state ថ្មីទេ។ វាគណនាពី \`seconds === 0\`។

លំហាត់បន្ថែម៖ បន្ថែម \`input\` ឲ្យជ្រើសចំនួនវិនាទី។ បង្ហាញជា «នាទី:វិនាទី» ដូចជា \`1:05\`។
`,
  keyPoints: [
    '`useEffect` សម្រាប់ធ្វើការជាមួយអ្វីនៅក្រៅ React ក្រោយទំព័របង្ហាញរួច។',
    '`[]` = តែលើកដំបូង, `[name]` = ពេល `name` ប្ដូរផង, គ្មានបញ្ជី = រាល់ដង។',
    'ដាក់ props និង state ដែល effect អាន ទៅក្នុងបញ្ជី។',
    'បើ effect បើកអ្វីមួយ `return` អនុគមន៍ដែលបិទវា។',
    'React សម្អាតមុន effect ដំណើរការម្ដងទៀត និងពេល component ចេញ។',
    'គណនាតម្លៃ ឬឆ្លើយតបការចុច មិនត្រូវការ effect ទេ។',
  ],
  questions: [
    mc(
      'Effect ដែលមាន `[]` ដំណើរការពេលណា?',
      [
        ['ពេល component បង្ហាញលើកដំបូង', true],
        ['រាល់ពេល state ណាមួយប្ដូរ', false],
        ['មុនទំព័របង្ហាញ', false],
        ['មិនដែលដំណើរការ', false],
      ],
      'បញ្ជីទទេមានន័យថា គ្មានតម្លៃណាដែលធ្វើឲ្យវាធ្វើម្ដងទៀត។',
    ),
    mc(
      'យើងចង់ឲ្យ effect ដំណើរការម្ដងទៀតពេល `city` ប្ដូរ។ បញ្ជីគឺអ្វី?',
      [
        ['`[city]`', true],
        ['`[]`', false],
        ['`["city"]`', false],
        ['`{ city }`', false],
      ],
      '`"city"` ក្នុងសញ្ញាសម្រង់ជាអក្សរដែលមិនដែលប្ដូរ។',
    ),
    mc(
      'ការងារណាត្រូវការ `useEffect`?',
      [
        ['បើកនាឡិកាពេល component បង្ហាញ', true],
        ['គណនាតម្លៃសរុបនៃកន្ត្រក', false],
        ['បន្ថែមទំនិញពេលគេចុច', false],
        ['ច្រោះបញ្ជីតាមពាក្យស្វែងរក', false],
      ],
      'នាឡិកានៅក្រៅ React។ ការងារផ្សេងគណនាត្រង់ៗ ឬធ្វើក្នុងអនុគមន៍ `handle…`។',
    ),
    mc(
      'មួយណាសម្អាត `setInterval` ត្រឹមត្រូវ?',
      [
        ['`return () => clearInterval(timer);`', true],
        ['`return clearInterval(timer);`', false],
        ['`clearInterval(timer);`', false],
        ['`return timer;`', false],
      ],
      '`return` ត្រូវប្រគល់អនុគមន៍ ដែល React ហៅពេលក្រោយ។',
    ),
    mc(
      'Effect មាន `[room]`។ `room` ប្ដូរពី «គណិត» ទៅ «រូប»។ លំដាប់ត្រឹមត្រូវគឺអ្វី?',
      [
        ['សម្អាត «គណិត» រួចចាប់ផ្ដើម «រូប»', true],
        ['ចាប់ផ្ដើម «រូប» រួចសម្អាត «គណិត»', false],
        ['ចាប់ផ្ដើម «រូប» ដោយមិនសម្អាត', false],
        ['សម្អាត «រូប» រួចចាប់ផ្ដើម «គណិត»', false],
      ],
      'ចាស់ចេញសិន ទើបថ្មីចូល។',
    ),
    mc(
      'នាឡិកាប្រើ `setSeconds(seconds + 1)` ក្នុង `setInterval` ហើយបញ្ជីគឺ `[]`។ ហេតុអ្វីវាជាប់នៅ 1?',
      [
        ['Effect ស្គាល់តែ `seconds` លើកដំបូង គឺ 0', true],
        ['`setInterval` ដើរតែម្ដង', false],
        ['State មិនអាចជាលេខ', false],
        ['`clearInterval` ត្រូវបានហៅរាល់វិនាទី', false],
      ],
      'ប្រើ `setSeconds((current) => current + 1)`។',
    ),
    trueFalse(
      'Effect ដំណើរការមុនពេល component បង្ហាញលើទំព័រ។',
      false,
      'ទំព័រត្រូវបានធ្វើបច្ចុប្បន្នភាពសិន រួចទើប effect ដំណើរការ។',
    ),
    trueFalse(
      'ពេល component ចេញពីទំព័រ React ហៅអនុគមន៍សម្អាតរបស់ effect។',
      true,
      'នេះជាឱកាសបិទនាឡិកា។',
    ),
    trueFalse(
      'តម្លៃដែលគណនាបានពី state គួរទុកក្នុង state ថ្មី ហើយធ្វើបច្ចុប្បន្នភាពដោយ `useEffect`។',
      false,
      'គណនាវាត្រង់ៗក្នុង component។ កូដខ្លីជាង ហើយមិនខុសគ្នា។',
    ),
    fillBlank(
      'បំពេញឈ្មោះ hook៖ `____(() => { startClock(); }, []);`',
      ['useEffect'],
      '`useEffect` ធ្វើការងារក្រោយទំព័របង្ហាញរួច។',
    ),
  ],
});
