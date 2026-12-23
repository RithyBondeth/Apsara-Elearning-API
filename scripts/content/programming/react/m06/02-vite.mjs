import {
  code,
  fillBlank,
  lesson,
  mc,
  playReact,
  table,
  trueFalse,
} from '../helpers.mjs';
import { HOMEWORK_FILES } from './homework.mjs';
import { MAIN, viteConfig } from './project.mjs';

const terminal = (text) => code(text, 'bash');

export const REACT_VITE = lesson({
  title: 'React លើកុំព្យូទ័ររបស់អ្នក៖ Vite',
  slug: 'react-vite',
  minutes: 80,
  objectives: [
    'បង្កើតគម្រោង React ដោយ Vite។',
    'បំបែកកម្មវិធីជាឯកសារច្រើន ដោយ `import` និង `export`។',
    'ពន្យល់ហេតុអ្វី `StrictMode` ធ្វើឲ្យ Console បង្ហាញពីរដង។',
    'បង្កើតកំណែសម្រាប់ផ្សាយ ដោយ `npm run build`។',
  ],
  body: `
## ចេញពីកន្លែងអនុវត្ត

រហូតមកដល់ពេលនេះ កន្លែងសរសេរកូដក្នុងមេរៀនបំប្លែង JSX ឲ្យអ្នក។ អ្នកអភិវឌ្ឍន៍ពិតប្រើឧបករណ៍មួយលើកុំព្យូទ័រខ្លួនឯង។ ឧបករណ៍ពេញនិយមមួយឈ្មោះ **Vite** (អានថា «វីត» ជាភាសាបារាំងមានន័យថា «លឿន»)។

${table(
  ['Vite ធ្វើអ្វី?', 'ពេលណា?'],
  [
    ['បំប្លែង JSX ទៅ JavaScript', 'រាល់ពេលអ្នករក្សាទុកឯកសារ'],
    ['បង្ហាញការប្ដូរភ្លាមៗក្នុង browser', 'ពេលកំពុងសរសេរ'],
    ['ខ្ចប់អ្វីៗជាឯកសារតូចៗ', 'មុនផ្សាយ'],
  ],
)}

មេរៀននេះត្រូវការ **កុំព្យូទ័រ** និងអ៊ីនធឺណិត។ បើអ្នកមានតែទូរស័ព្ទ អានសិន ហើយធ្វើវាពេលក្រោយ។ គម្រោងបន្ទាប់ក៏អាចហាត់ក្នុងមេរៀនបានដែរ។

## ជំហានទី 1៖ ពិនិត្យ Node.js

អ្នកបានដំឡើង Node.js ក្នុងវគ្គ Tailwind។ ពិនិត្យវា៖

${terminal('node --version')}

ត្រូវការកំណែ 22.12 ឡើងទៅ។ បើចាស់ជាងនេះ ឬគ្មាន ចូល [nodejs.org](https://nodejs.org/) ហើយដំឡើងកំណែ **LTS**។ រួចបិទ និងបើក VS Code ឡើងវិញ។

## ជំហានទី 2៖ បង្កើតគម្រោង

ក្នុង VS Code បើក folder ដែលអ្នកទុកគម្រោងទាំងអស់។ បើក terminal ហើយវាយ៖

${terminal('npm create vite@latest homework -- --template react')}

- \`homework\` ជាឈ្មោះ folder ថ្មី។
- \`--template react\` សុំគម្រោងគំរូ React។ កុំភ្លេច \`--\` ទទេនៅខាងមុខ!

វាអាចសួរសំណួរពីរបី៖

${table(
  ['សំណួរ', 'ចម្លើយ'],
  [
    ['*Ok to proceed?*', 'វាយ `y`'],
    ['*Which linter to use?*', 'ចុច Enter (យកអ្វីដែលជ្រើសស្រាប់)'],
    ['*Add Vite DevTools?*', 'No'],
    ['*Install with npm and start now?*', 'No — យើងធ្វើវាដោយដៃ ដើម្បីរៀន'],
  ],
)}

អក្សរ និងសំណួរអាចប្ដូរតាមកំណែ។ បើមិនប្រាកដ ចុច Enter។ **Linter** ជាឧបករណ៍ដែលរកកំហុសក្នុងកូដមុនអ្នកដំណើរការវា។

ឥឡូវចូល folder ដំឡើងកញ្ចប់ ហើយបើកវា៖

${terminal(`
cd homework
npm install
npm run dev
`)}

ចុចអាសយដ្ឋានដែលលេច (ជាធម្មតា \`http://localhost:5173\`)។ អ្នកឃើញទំព័រគំរូ!

> ទុក terminal នេះឲ្យបើកចោល។ ចង់បញ្ឈប់ ចុច **Ctrl + C**។ ក្នុង VS Code ប្រើ **File → Open Folder** ដើម្បីបើក \`homework\`។

## ដំណើរកម្សាន្តក្នុងគម្រោង

${code(
  `
homework/
├── index.html          ទំព័រតែមួយ មាន <div id="root">
├── package.json        បញ្ជីកញ្ចប់ និងពាក្យបញ្ជា
├── vite.config.js      ការកំណត់របស់ Vite
├── .gitignore          មាន node_modules និង dist រួចហើយ
├── public/             ឯកសារដែលចម្លងទៅត្រង់ៗ
└── src/                កូដរបស់អ្នក
    ├── main.jsx        ចាប់ផ្ដើម React
    ├── App.jsx         component ធំបំផុត
    ├── App.css
    ├── index.css
    └── assets/
`,
  'text',
)}

បើក \`src/main.jsx\`។ វាប្រហាក់ប្រហែលនេះ៖

${code(MAIN, 'jsx')}

អានពីលើចុះក្រោម៖ រក \`<div id="root">\` ក្នុង \`index.html\` រួចបង្ហាញ \`<App />\` ក្នុងនោះ។ នេះជាអ្វីដែលមេរៀនធ្វើឲ្យអ្នករាល់ដង។ អ្នកកម្រកែឯកសារនេះណាស់។

សាកវា៖ ប្ដូរអ្វីៗក្នុង \`src/App.jsx\` ទៅជា៖

${code(
  `
export default function App() {
  return <h1>សួស្ដី ពីកុំព្យូទ័ររបស់ខ្ញុំ!</h1>;
}
`,
  'jsx',
)}

រក្សាទុក។ Browser ប្ដូរភ្លាម ដោយមិនបាច់ផ្ទុកឡើងវិញ។

## import និង export

ក្នុងមេរៀន component ទាំងអស់នៅក្នុងឯកសារតែមួយ។ ក្នុងគម្រោងពិត **component មួយ ឯកសារមួយ** ងាយរកជាង។ ឯកសារដូចបន្ទប់ដែលមានទ្វារ៖

- \`export\` — ដាក់អ្វីមួយនៅមាត់ទ្វារ ឲ្យអ្នកផ្សេងយក។
- \`import\` — ទៅយកវាពីបន្ទប់ផ្សេង។

${code(
  `
// src/Hello.jsx
export default function Hello({ name }) {
  return <p>សួស្ដី {name}!</p>;
}

// src/App.jsx
import Hello from "./Hello.jsx";

export default function App() {
  return <Hello name="សុខា" />;
}
`,
  'jsx',
)}

${table(
  ['ផ្នែក', 'ន័យ'],
  [
    ['`export default`', 'របស់សំខាន់តែមួយនៃឯកសារនេះ'],
    ['`import Hello from …`', 'យករបស់សំខាន់នោះ'],
    ['`"./Hello.jsx"`', '`./` មានន័យថា «ក្នុង folder ដដែល»'],
    [
      '`import { useState } from "react"`',
      'គ្មាន `./` ដូច្នេះយកពី `node_modules`',
    ],
    ['`{ useState }`', 'យករបស់មួយតាមឈ្មោះ ពីរបស់ច្រើន'],
  ],
)}

ឯកសារដែលមាន JSX ប្រើ \`.jsx\`។ ឯកសារដែលមានតែ JavaScript ដូចជា \`useSaved\` ប្រើ \`.js\`។

## StrictMode៖ ហេតុអ្វីពីរដង?

\`main.jsx\` រុំ \`App\` ក្នុង \`StrictMode\`។ វាមិនបង្ហាញអ្វីលើទំព័រទេ តែ Console នឹងធ្វើឲ្យអ្នកភ្ញាក់!

### ឧទាហរណ៍៖ អ្នកត្រួតពិនិត្យតឹងរ៉ឹង

ចុច «បង្ហាញនាឡិកា» **ម្ដង** ហើយអាន Console៖

${playReact(`
import { StrictMode, useEffect, useState } from "react";

function Clock() {
  console.log("Clock ដំណើរការ");

  useEffect(() => {
    console.log("🟢 បើក");
    return () => console.log("🔴 បិទ");
  }, []);

  return <p>⏰</p>;
}

export default function App() {
  const [isShown, setIsShown] = useState(false);

  return (
    <>
      <button onClick={() => setIsShown(!isShown)}>
        {isShown ? "លាក់" : "បង្ហាញនាឡិកា"}
      </button>
      {isShown && (
        <StrictMode>
          <Clock />
        </StrictMode>
      )}
    </>
  );
}
`)}

\`Clock\` ដំណើរការពីរដង ហើយ effect បើក → បិទ → បើក។ ក្នុងគម្រោងរបស់អ្នក \`StrictMode\` រុំ \`App\` ទាំងមូល ដូច្នេះវាកើតឡើងភ្លាមពេលទំព័របើក។ នេះ **មិនមែនកំហុសទេ**។ ពេលអ្នកកំពុងសរសេរ \`StrictMode\` ចេតនាធ្វើដូច្នេះ ដើម្បីបង្ហាញបញ្ហាឲ្យឆាប់៖

- Component ដែលប្ដូរអ្វីនៅខាងក្រៅ នឹងឲ្យលទ្ធផលចម្លែក។
- Effect ដែលភ្លេចសម្អាត នឹងមាននាឡិកាពីរ។

ក្នុងកំណែដែលផ្សាយ វាដំណើរការតែម្ដង។ កុំលុប \`StrictMode\` ចោលដើម្បីបាត់បន្ទាត់ពីរ។ វាជាមិត្តរបស់អ្នក។

## បន្ថែម Tailwind

បញ្ឈប់ដោយ **Ctrl + C** រួចវាយ៖

${terminal('npm install tailwindcss @tailwindcss/vite')}

បន្ថែមវាទៅ \`vite.config.js\`៖

${code(viteConfig(), 'js')}

ប្ដូរ \`src/index.css\` ទាំងមូលទៅមួយបន្ទាត់៖

${code('@import "tailwindcss";', 'css')}

ចុងក្រោយ លុប \`src/App.css\` ព្រោះយើងមិនប្រើវា ហើយវាយ \`npm run dev\` ម្ដងទៀត។

ងាយជាងវគ្គ Tailwind៖ មិនបាច់មាន \`--watch\` ផ្សេងទេ។ Vite ធ្វើទាំងពីរ។

## បង្កើតកំណែសម្រាប់ផ្សាយ

\`npm run dev\` សម្រាប់តែអ្នក។ អ្នកទស្សនាត្រូវការកំណែតូច និងលឿន៖

${terminal(`
npm run build
npm run preview
`)}

- \`build\` បង្កើត folder \`dist\` ដែលមាន HTML, CSS និង JavaScript ធម្មតា។ គ្មាន JSX ទៀតទេ។
- \`preview\` បើក \`dist\` ដើម្បីពិនិត្យមុនផ្សាយ។

កុំកែ \`dist\` ដោយដៃ។ វាត្រូវបានបង្កើតថ្មីរាល់ដង។ ក្នុងមេរៀនចុងក្រោយ អ្នកនឹងផ្សាយវា។

## រក្សាទុកដោយ Git

${terminal(`
git init
git add .
git commit -m "ចាប់ផ្ដើមគម្រោង React"
`)}

\`.gitignore\` មាន \`node_modules\` និង \`dist\` រួចហើយ។ **ត្រូវ** រក្សាទុក \`package-lock.json\`៖ វាចាំកំណែពិតប្រាកដនៃកញ្ចប់នីមួយៗ។

## កំហុសដែលជួបញឹកញាប់

- **\`Failed to resolve import "./hello.jsx"\`** — ឈ្មោះឯកសារខុស។ \`Hello\` និង \`hello\` ខុសគ្នា។ លើ Mac ឬ Windows វាអាចដំណើរការ តែលើ GitHub វាខូច!
- **\`does not provide an export named 'default'\`** — ភ្លេច \`export default\` ក្នុងឯកសារនោះ។
- **\`npm error Missing script: "dev"\`** — អ្នកនៅ folder ខុស។ វាយ \`cd homework\`។
- **ទំព័រមិនបើក** — \`npm run dev\` បានឈប់។ មើល terminal។
- **បើក \`index.html\` ដោយចុចពីរដង** — ទំព័រទទេ ព្រោះគ្មាន Vite បំប្លែង JSX។
`,
  task: `
ផ្លាស់កម្មវិធីកិច្ចការផ្ទះពីមេរៀនមុន ទៅកុំព្យូទ័ររបស់អ្នក៖

1. បង្កើតគម្រោង \`homework\` ដោយ Vite ហើយបន្ថែម Tailwind។
2. បំបែកវាជាឯកសារ៖ \`App.jsx\`, \`TaskForm.jsx\`, \`Filters.jsx\`, \`TaskRow.jsx\`, \`Summary.jsx\` និង \`useSaved.js\`។
3. ដាក់ \`export default\` និង \`import\` ឲ្យត្រឹមត្រូវ។ ផ្លាស់ម្ដងមួយឯកសារ ហើយពិនិត្យ browser រាល់ដង។
4. ក្នុង \`index.html\` ប្ដូរ \`lang="en"\` ទៅ \`lang="km"\` និងប្ដូរ \`title\`។
5. បន្ថែមកិច្ចការពីរ ផ្ទុកទំព័រឡើងវិញ។ វានៅដដែល?
6. វាយ \`npm run build\` ហើយ \`npm run preview\`។ រួច commit។
`,
  answer: `
${Object.entries(HOMEWORK_FILES)
  .map(([name, text]) => `\`${name}\`៖\n\n${code(text, 'jsx')}`)
  .join('\n\n')}

- តម្លៃថេរដូចជា \`SUBJECTS\` និង \`EMPTY\` ទៅជាមួយ \`TaskForm\` ព្រោះមានតែវាប្រើ។
- \`load\` គ្មាន \`export\` ដូច្នេះវានៅឯកជនក្នុង \`useSaved.js\`។
- \`TaskRow.jsx\` មិនបាច់ import អ្វីពី React ទេ ព្រោះវាមិនប្រើ hook។ Vite ដោះស្រាយ JSX ឲ្យ។

បើទំព័រពណ៌ស អានសារក្នុង browser ឬ terminal។ វាប្រាប់ឈ្មោះឯកសារ និងលេខបន្ទាត់។
`,
  keyPoints: [
    '`npm create vite@latest ឈ្មោះ -- --template react` បង្កើតគម្រោង។',
    '`npm run dev` ពេលសរសេរ `npm run build` មុនផ្សាយ។',
    'Component មួយ ឯកសារមួយ ជាមួយ `export default` និង `import`។',
    '`./` មានន័យថា ឯកសាររបស់អ្នក។ គ្មាន `./` មានន័យថាកញ្ចប់។',
    '`StrictMode` ដំណើរការពីរដងដោយចេតនា តែពេលកំពុងសរសេរ។',
    'អក្សរធំតូចក្នុងឈ្មោះឯកសារត្រូវតែត្រឹមត្រូវ។',
  ],
  questions: [
    mc(
      'ពាក្យបញ្ជាណាប្រើរាល់ថ្ងៃ ពេលកំពុងសរសេរកូដ?',
      [
        ['`npm run dev`', true],
        ['`npm run build`', false],
        ['`npm create vite@latest`', false],
        ['`npm init -y`', false],
      ],
      'វាបើកគម្រោង ហើយបង្ហាញការប្ដូរភ្លាមៗ។',
    ),
    mc(
      '`npm run build` បង្កើតអ្វី?',
      [
        ['Folder `dist` ដែលរួចរាល់សម្រាប់ផ្សាយ', true],
        ['Component ថ្មី', false],
        ['Repository លើ GitHub', false],
        ['Folder `src`', false],
      ],
      '`dist` មាន HTML, CSS និង JavaScript ធម្មតា ដែល browser អានបាន។',
    ),
    mc(
      'ឯកសារ `Card.jsx` មាន `export default function Card()`។ យកវាមកប្រើដោយរបៀបណា?',
      [
        ['`import Card from "./Card.jsx";`', true],
        ['`import Card from "Card";`', false],
        ['`export Card from "./Card.jsx";`', false],
        ['`<script src="Card.jsx">`', false],
      ],
      '`./` ប្រាប់ថាវាជាឯកសាររបស់អ្នកក្នុង folder ដដែល។',
    ),
    mc(
      'ក្នុង Console អ្នកឃើញសារពីរដងពេលបើកទំព័រ។ មូលហេតុទំនងបំផុតគឺអ្វី?',
      [
        ['`StrictMode` ពិនិត្យកូដពេលកំពុងសរសេរ', true],
        ['Browser ខូច', false],
        ['`npm install` ត្រូវបានវាយពីរដង', false],
        ['មាន `App.jsx` ពីរ', false],
      ],
      'ក្នុងកំណែដែលផ្សាយ វាដំណើរការតែម្ដង។',
    ),
    mc(
      'គម្រោងដំណើរការលើ Mac តែលើ GitHub ថារក `./taskrow.jsx` មិនឃើញ។ ឯកសារឈ្មោះ `TaskRow.jsx`។ ធ្វើអ្វី?',
      [
        ['កែ import ឲ្យអក្សរធំតូចត្រូវគ្នា', true],
        ['ដំឡើង Node ម្ដងទៀត', false],
        ['ដាក់ `TaskRow.jsx` ក្នុង `node_modules`', false],
        ['លុប `package.json`', false],
      ],
      'Server របស់ GitHub ចាត់ទុកអក្សរធំ និងតូចខុសគ្នា។',
    ),
    mc(
      '`main.jsx` ធ្វើអ្វី?',
      [
        ['រក `#root` ហើយបង្ហាញ `App` ក្នុងនោះ', true],
        ['រក្សាទុកទិន្នន័យអ្នកប្រើ', false],
        ['ដំឡើងកញ្ចប់', false],
        ['បង្កើត repository', false],
      ],
      'វាជាចំណុចចាប់ផ្ដើមនៃកម្មវិធី។',
    ),
    trueFalse(
      'អ្នកអាចបើក `index.html` របស់គម្រោង Vite ដោយចុចពីរដង។',
      false,
      'ត្រូវការ `npm run dev` ដើម្បីបំប្លែង JSX។',
    ),
    trueFalse(
      '`package-lock.json` គួររក្សាទុកក្នុង Git។',
      true,
      'វាធ្វើឲ្យកុំព្យូទ័រគ្រប់គ្រឿងដំឡើងកំណែដូចគ្នា។',
    ),
    trueFalse(
      'គួរលុប `StrictMode` ពេលឃើញ Console បង្ហាញពីរដង។',
      false,
      'វាជួយរកកំហុសឲ្យឆាប់។ ទុកវា។',
    ),
    fillBlank(
      'បំពេញពាក្យ ដើម្បីឲ្យឯកសារផ្សេងយក component នេះបាន៖ `____ default function Card() { … }`',
      ['export'],
      '`export` ដាក់វានៅមាត់ទ្វារ ហើយ `import` មកយក។',
    ),
  ],
});
