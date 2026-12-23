import {
  fillBlank,
  lesson,
  mc,
  playReact,
  table,
  TAILWIND_CSS,
  trueFalse,
} from '../helpers.mjs';

export const REACT_STATE_UPDATES = lesson({
  title: 'State ប្ដូរយ៉ាងណា និងពេលណា',
  slug: 'react-state-updates',
  minutes: 50,
  objectives: [
    'ពន្យល់ថាហេតុអ្វី state នៅជាតម្លៃចាស់ ភ្លាមក្រោយហៅ `set`។',
    'ប្រើ `setCount((c) => c + 1)` ពេលតម្លៃថ្មីអាស្រ័យលើតម្លៃចាស់។',
    'គណនាតម្លៃក្នុង component ជំនួសការដាក់អ្វីៗទាំងអស់ក្នុង state។',
    'ដឹងថាពេលណា React ភ្លេច state។',
  ],
  body: `
## សំណួរចម្លែកមួយ

អ្នកហៅ \`setCount(count + 1)\` រួចបង្ហាញ \`count\` ក្នុង Console នៅបន្ទាត់បន្ទាប់។ តើអ្នកឃើញលេខថ្មី ឬលេខចាស់? ទាយសិន រួចសាក។

### ឧទាហរណ៍៖ លេខចាស់ក្នុង Console

${playReact(`
import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  console.log("App ដំណើរការ count =", count);

  function handleClick() {
    setCount(count + 1);
    console.log("ក្រោយ set count =", count);
  }

  return <button onClick={handleClick}>ចុច៖ {count}</button>;
}
`)}

ចុចម្ដង។ Console បង្ហាញ «ក្រោយ set count = 0» **មុន** រួចទើប «App ដំណើរការ count = 1»។

## State ដូចរូបថត

រាល់ពេល component ដំណើរការ វាទទួលរូបថតមួយសន្លឹកនៃ state។ ក្នុងការដំណើរការនោះ \`count\` ជា \`const\` ហើយ **មិនដែលប្ដូរ** ទេ។

\`setCount\` មិនកែរូបថតក្នុងដៃអ្នកទេ។ វាសុំ React ឲ្យ **ថតរូបថ្មី**៖

1. អនុគមន៍ចុចបញ្ចប់ការងាររបស់វាសិន ដោយប្រើរូបថតចាស់។
2. React ដំណើរការ component ម្ដងទៀត ជាមួយតម្លៃថ្មី។

ត្រូវការតម្លៃថ្មីភ្លាមក្នុងអនុគមន៍? ដាក់វាក្នុងអថេរ៖ \`const next = count + 1;\` រួចប្រើ \`next\` ទាំងក្នុង \`setCount(next)\` និងកន្លែងផ្សេង។

## ប្ដូរច្រើនដងក្នុងការចុចម្ដង

### ឧទាហរណ៍៖ បូកបី ដែលបានតែមួយ

${playReact(`
import { useState } from "react";

export default function App() {
  const [score, setScore] = useState(0);

  function addThreeWrong() {
    setScore(score + 1);
    setScore(score + 1);
    setScore(score + 1);
  }

  function addThreeRight() {
    setScore((current) => current + 1);
    setScore((current) => current + 1);
    setScore((current) => current + 1);
  }

  return (
    <>
      <p>ពិន្ទុ៖ {score}</p>
      <button onClick={addThreeWrong}>+3 (ខុស)</button>{" "}
      <button onClick={addThreeRight}>+3 (ត្រូវ)</button>
    </>
  );
}
`)}

ពេល \`score\` ស្មើ 0៖

- **ខុស**៖ ទាំងបីបន្ទាត់អានរូបថតដដែល ដូច្នេះទាំងបីនិយាយថា «ដាក់ 1»។ លទ្ធផល 1។
- **ត្រូវ**៖ យើងផ្ញើ **អនុគមន៍** ទៅ \`setScore\`។ React ឲ្យតម្លៃចុងក្រោយបំផុតទៅវា៖ 0 ទៅ 1 ទៅ 2 ទៅ 3។

${table(
  ['សរសេរ', 'ន័យ', 'ប្រើពេល'],
  [
    [
      '`setScore(10)`',
      'ដាក់ជា 10',
      'តម្លៃថ្មីមិនអាស្រ័យលើតម្លៃចាស់ ដូចជាចាប់ផ្ដើមឡើងវិញ',
    ],
    [
      '`setScore(score + 1)`',
      'យកតម្លៃក្នុងរូបថត បូក 1',
      'ប្ដូរតែម្ដងក្នុងការចុចមួយ',
    ],
    [
      '`setScore((s) => s + 1)`',
      'យកតម្លៃចុងក្រោយ បូក 1',
      'ប្ដូរច្រើនដង ឬប្ដូរក្រោយ `setTimeout`',
    ],
  ],
)}

បើមិនច្បាស់ ប្រើបែបទីបី។ វាត្រឹមត្រូវជានិច្ច ពេលតម្លៃថ្មីមកពីតម្លៃចាស់។

## កុំដាក់អ្វីដែលគណនាបានក្នុង state

អ្នកមានចំនួន និងតម្លៃ។ តើតម្លៃសរុបត្រូវជា state ទេ? **ទេ** ព្រោះវាគណនាបាន។

### ឧទាហរណ៍៖ សរុបដែលភ្លេចប្ដូរ

ចុច «+» រួចប្រៀបធៀបពីរបន្ទាត់ខាងក្រោម៖

${playReact(`
import { useState } from "react";

const PRICE = 6000;

export default function App() {
  const [bowls, setBowls] = useState(1);
  const [savedTotal, setSavedTotal] = useState(PRICE);

  const total = bowls * PRICE;
  const isFree = total >= 18000;

  return (
    <>
      <p>
        នំបញ្ចុក {bowls} ចាន{" "}
        <button onClick={() => setBowls(bowls + 1)}>+</button>
      </p>
      <p>សរុបក្នុង state៖ {savedTotal} រៀល</p>
      <p>សរុបដែលគណនា៖ {total} រៀល</p>
      <p>{isFree ? "🛵 ដឹកឥតគិតថ្លៃ" : "ដឹក 2000 រៀល"}</p>
    </>
  );
}
`)}

\`savedTotal\` ខុស ព្រោះយើងភ្លេចហៅ \`setSavedTotal\`។ \`total\` មិនអាចខុសទេ៖ រាល់ពេល \`App\` ដំណើរការ វាគណនាថ្មី។

**ច្បាប់៖** ទុក state ឲ្យតិចបំផុត។ មុនបង្កើត \`useState\` សួរថា «តើខ្ញុំគណនាវាពីអ្វីដែលមានរួចបានទេ?»

- ចំនួនធាតុក្នុងបញ្ជី? \`items.length\`។
- បញ្ជីដែលច្រោះរួច? \`items.filter(…)\`។
- ជាប់ ឬធ្លាក់? \`score >= 50\`។

## ពេលណា React ភ្លេច?

State រស់នៅជាមួយ component **លើទំព័រ**។ បើ component ចេញពីទំព័រ state ក៏បាត់។

### ឧទាហរណ៍៖ លាក់ រួចបង្ហាញវិញ

ចុចបេះដូងពីរបីដង លាក់ម្ហូប រួចបង្ហាញវិញ៖

${playReact(`
import { useState } from "react";

function Dish({ name }) {
  const [likes, setLikes] = useState(0);
  return (
    <p>
      {name} <button onClick={() => setLikes(likes + 1)}>❤️ {likes}</button>
    </p>
  );
}

export default function App() {
  const [isShown, setIsShown] = useState(true);

  return (
    <>
      <button onClick={() => setIsShown(!isShown)}>
        {isShown ? "លាក់" : "បង្ហាញ"}
      </button>
      {isShown && <Dish name="អាម៉ុក" />}
    </>
  );
}
`)}

បេះដូងត្រឡប់ទៅ 0។ \`Dish\` ថ្មីចាប់ផ្ដើមពី \`useState(0)\` ម្ដងទៀត។

បើចង់ឲ្យវានៅចាំ ដាក់ state នៅកន្លែងដែលមិនដែលចេញពីទំព័រ គឺ \`App\`។ យើងនឹងរៀនវានៅជំពូកទី 4។ បើ **ចង់** ឲ្យវាភ្លេច ប្ដូរ \`key\` របស់ component៖ \`key\` ថ្មី មានន័យថា component ថ្មី។

## កំហុសដែលជួបញឹកញាប់

- **អាន state ភ្លាមក្រោយ \`set\`** — អ្នកទទួលតម្លៃចាស់។ ប្រើអថេរ \`next\`។
- **ហៅ \`set\` ពីរដងដោយ \`count + 1\`** — ប្រើ \`(c) => c + 1\`។
- **ដាក់តម្លៃគណនាក្នុង state** — វានឹងខុសនៅថ្ងៃណាមួយ។
- **ហៅ \`set\` ផ្ទាល់ក្នុង component** — ដាក់វាក្នុងអនុគមន៍ចុច។ បើមិនដូច្នោះ React ដំណើរការមិនចេះចប់។

ហ្គេមនេះត្រូវប្រកាសអ្នកឈ្នះពេលដល់ 3 ពិន្ទុ តែវាយឺតម្ដងជានិច្ច។ ចុច 4 ដង រួចរកមូលហេតុ៖

${playReact(`
import { useState } from "react";

export default function App() {
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState("លេងបន្ត!");

  function handleClick() {
    setScore(score + 1);
    if (score >= 3) {
      setMessage("🏆 អ្នកឈ្នះ!");
    }
  }

  return (
    <>
      <p>
        {score} ពិន្ទុ — {message}
      </p>
      <button onClick={handleClick}>+1</button>
    </>
  );
}
`)}

ចម្លើយ៖ \`if\` អាន \`score\` ចាស់។ ដំណោះស្រាយល្អបំផុតគឺលុប state \`message\` ចោល រួចគណនា៖ \`const message = score >= 3 ? "🏆 អ្នកឈ្នះ!" : "លេងបន្ត!";\`។
`,
  task: `
បង្កើតផ្ទាំងពិន្ទុសម្រាប់ហ្គេមសំណួរ៖

1. ទុក state តែពីរ៖ \`correct\` និង \`wrong\`។
2. គណនា \`total\` និង \`percent\` (បង្គត់ដោយ \`Math.round\`) ក្នុង component។ ប្រយ័ត្នពេល \`total\` ស្មើ 0!
3. ប៊ូតុង «ត្រូវពីរ» ហៅ \`addCorrect()\` **ពីរដង** ហើយត្រូវបន្ថែម 2 មែន។
4. ប៊ូតុង «ចាប់ផ្ដើមឡើងវិញ» ដាក់ទាំងពីរជា 0។
5. បង្ហាញ «🌟 ពូកែណាស់» ពេលឆ្លើយបាន 5 សំណួរឡើងទៅ ហើយ \`percent\` ចាប់ពី 80។

${playReact(`
import { useState } from "react";

export default function App() {
  const [correct, setCorrect] = useState(0);

  function addCorrect() {
    setCorrect(correct + 1);
  }

  function addTwo() {
    addCorrect();
    addCorrect();
  }

  return (
    <>
      <h1>ហ្គេមសំណួរ</h1>
      <p>ត្រូវ៖ {correct}</p>
      <button onClick={addCorrect}>ត្រូវ</button>{" "}
      <button onClick={addTwo}>ត្រូវពីរ</button>
    </>
  );
}
`)}
`,
  answer: `
${playReact(
  `
import { useState } from "react";

const BUTTON = "rounded-lg bg-slate-200 px-3 py-2 hover:bg-slate-300";

export default function App() {
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);

  const total = correct + wrong;
  const percent = total === 0 ? 0 : Math.round((correct / total) * 100);
  const isGreat = total >= 5 && percent >= 80;

  function addCorrect() {
    setCorrect((current) => current + 1);
  }

  function addTwo() {
    addCorrect();
    addCorrect();
  }

  function handleReset() {
    setCorrect(0);
    setWrong(0);
  }

  return (
    <main className="space-y-3 bg-white p-6 text-slate-900">
      <h1 className="text-xl font-bold leading-relaxed">ហ្គេមសំណួរ</h1>
      <p>
        ត្រូវ {correct} / {total} សំណួរ ({percent}%)
      </p>
      {isGreat && <p className="font-bold text-green-700">🌟 ពូកែណាស់</p>}
      <div className="flex flex-wrap gap-2">
        <button className={BUTTON} onClick={addCorrect}>ត្រូវ</button>
        <button className={BUTTON} onClick={addTwo}>ត្រូវពីរ</button>
        <button className={BUTTON} onClick={() => setWrong(wrong + 1)}>ខុស</button>
        <button className={BUTTON} onClick={handleReset}>ចាប់ផ្ដើមឡើងវិញ</button>
      </div>
    </main>
  );
}
`,
  { css: TAILWIND_CSS },
)}

បើ \`addCorrect\` ប្រើ \`correct + 1\` នោះ «ត្រូវពីរ» បន្ថែមតែ 1 ព្រោះការហៅទាំងពីរអានរូបថតដដែល។
`,
  keyPoints: [
    'ក្នុងការដំណើរការមួយ state មិនប្ដូរទេ។ `set` សុំឲ្យដំណើរការថ្មី។',
    '`setCount((c) => c + 1)` ប្រើតម្លៃចុងក្រោយបំផុត។',
    'អ្វីដែលគណនាបាន កុំដាក់ក្នុង state។',
    'State បាត់ ពេល component ចេញពីទំព័រ។',
    'កុំហៅ `set` ផ្ទាល់ពេល component កំពុងដំណើរការ។',
  ],
  questions: [
    mc(
      '`count` ស្មើ 4។ អនុគមន៍ចុចហៅ `setCount(count + 1)` រួច `console.log(count)`។ Console បង្ហាញអ្វី?',
      [
        ['`4`', true],
        ['`5`', false],
        ['`undefined`', false],
        ['`0`', false],
      ],
      'អនុគមន៍នៅប្រើរូបថតចាស់។ តម្លៃ 5 មកក្នុងការដំណើរការបន្ទាប់។',
    ),
    mc(
      '`n` ស្មើ 0 ហើយការចុចម្ដងហៅ `setN(n + 1)` បីដង។ `n` ក្លាយជាប៉ុន្មាន?',
      [
        ['1', true],
        ['3', false],
        ['0', false],
        ['6', false],
      ],
      'ទាំងបីដងគណនា 0 + 1 ពីរូបថតដដែល។',
    ),
    mc(
      '`n` ស្មើ 0 ហើយការចុចម្ដងហៅ `setN((x) => x + 1)` បីដង។ `n` ក្លាយជាប៉ុន្មាន?',
      [
        ['3', true],
        ['1', false],
        ['0', false],
        ['9', false],
      ],
      'អនុគមន៍នីមួយៗទទួលតម្លៃចុងក្រោយបំផុត។',
    ),
    mc(
      'អ្នកមាន state `students` ជាបញ្ជី។ វិធីល្អបំផុតដើម្បីបង្ហាញចំនួនសិស្ស?',
      [
        ['ប្រើ `students.length`', true],
        ['បង្កើត state `studentCount`', false],
        ['រាប់ដោយដៃ ហើយសរសេរលេខ', false],
        ['ហៅ `setStudents` ម្ដងទៀត', false],
      ],
      'គណនាពីអ្វីដែលមានរួច នោះវាមិនដែលខុសគ្នាទេ។',
    ),
    mc(
      'តើ state របស់ component បាត់ពេលណា?',
      [
        ['ពេល component នោះចេញពីទំព័រ', true],
        ['រាល់ពេលវាដំណើរការម្ដងទៀត', false],
        ['ពេលមេប្ដូរពណ៌', false],
        ['ពេលហៅ `console.log`', false],
      ],
      'ការដំណើរការម្ដងទៀតមិនលុប state ទេ។ ការចេញពីទំព័រទើបលុប។',
    ),
    mc(
      'ប៊ូតុង «ចាប់ផ្ដើមឡើងវិញ» គួរហៅអ្វី?',
      [
        ['`setScore(0)`', true],
        ['`setScore(score - 1)`', false],
        ['`score = 0`', false],
        ['`useState(0)`', false],
      ],
      'តម្លៃថ្មីមិនអាស្រ័យលើតម្លៃចាស់ ដូច្នេះផ្ញើតម្លៃត្រង់ៗ។',
    ),
    trueFalse(
      '`setCount` ប្ដូរ `count` ភ្លាមៗ នៅបន្ទាត់បន្ទាប់។',
      false,
      'វាសុំ React ឲ្យដំណើរការម្ដងទៀត ជាមួយតម្លៃថ្មី។',
    ),
    trueFalse(
      'បើយើងហៅ `set` នៃ state ពីរក្នុងការចុចម្ដង React អាចប្រមូលវា ហើយដំណើរការតែម្ដង។',
      true,
      'React រង់ចាំអនុគមន៍ចប់ រួចធ្វើការប្ដូរទាំងអស់ជាមួយគ្នា។',
    ),
    trueFalse(
      'តម្លៃសរុប `price * quantity` គួរដាក់ក្នុង state ផ្ទាល់ខ្លួនជានិច្ច។',
      false,
      'គណនាវាក្នុង component។ បើដាក់ក្នុង state អ្នកអាចភ្លេចប្ដូរវា។',
    ),
    fillBlank(
      'បំពេញឈ្មោះអថេរ ដើម្បីប្រើតម្លៃចុងក្រោយ៖ `setLikes((current) => ____ + 1)`',
      ['current'],
      'React ផ្ញើតម្លៃចុងក្រោយបំផុតទៅក្នុង `current`។',
    ),
  ],
});
