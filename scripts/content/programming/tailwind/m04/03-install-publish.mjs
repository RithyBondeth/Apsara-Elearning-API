import {
  code,
  fillBlank,
  lesson,
  mc,
  playTw,
  table,
  trueFalse,
} from '../helpers.mjs';
import { GITHUB_URL, playGit } from '../../git/helpers.mjs';

const terminal = (commands) => code(commands, 'bash');

// The simulator shows real CSS, so this is a readable part of what Tailwind
// makes from the classes in HOME.
const HOME = `<!DOCTYPE html>
<html lang="km">
<head>
  <meta charset="UTF-8">
  <title>សុភា</title>
  <link rel="stylesheet" href="style.css">
</head>
<body class="bg-teal-800 p-6 text-white">
  <h1 class="text-3xl font-bold">សួស្ដី!</h1>
  <p>ខ្ញុំរៀន Tailwind។</p>
</body>
</html>`;

const OUTPUT = `/* បង្កើតដោយ Tailwind */
* {
  margin: 0;
}
.bg-teal-800 {
  background-color: #115e59;
}
.p-6 {
  padding: 1.5rem;
}
.text-3xl {
  font-size: 1.875rem;
}
.font-bold {
  font-weight: 700;
}
.text-white {
  color: #ffffff;
}`;

const FILES = {
  'index.html': HOME,
  'input.css': '@import "tailwindcss";',
  'style.css': OUTPUT,
  'package.json': '{\n  "name": "my-website"\n}',
  'node_modules/tailwindcss/index.css': '/* កូដរបស់ Tailwind */',
};

export const TAILWIND_INSTALL_PUBLISH = lesson({
  title: 'ដំឡើង Tailwind លើកុំព្យូទ័រ រួចផ្សាយ',
  slug: 'tailwind-install-publish',
  minutes: 80,
  objectives: [
    'ដំឡើង Node.js និង Tailwind ក្នុងគម្រោងរបស់អ្នក។',
    'បង្កើត `style.css` តូចមួយដោយពាក្យបញ្ជា `npx`។',
    'ការពារ `node_modules` កុំឲ្យចូល Git។',
    'ផ្សាយគេហទំព័រ Tailwind លើ GitHub Pages។',
  ],
  body: `
## ហេតុអ្វីមិនប្រើ script បន្ត?

script ដែលយើងប្រើ ធ្វើការងារ **ក្នុងទូរស័ព្ទរបស់អ្នកទស្សនា**៖ ទាញយក Tailwind អានទំព័រ រួចបង្កើត CSS។ រាល់អ្នកទស្សនា រាល់ដង។

វិធីពិត៖ ធ្វើការងារនោះ **ម្ដង លើកុំព្យូទ័ររបស់អ្នក**។ អ្នកទស្សនាទទួលតែ \`style.css\` តូចមួយ ដែលមានតែ class ដែលអ្នកប្រើ។

${table(
  ['', 'script', 'ដំឡើងលើកុំព្យូទ័រ'],
  [
    ['ចាប់ផ្ដើម', 'មួយបន្ទាត់', 'ត្រូវដំឡើងម្ដង'],
    ['អ្នកទស្សនាទាញយក', 'Tailwind ទាំងមូល', 'CSS តូចមួយ'],
    ['ពណ៌ម៉ាក', 'ចម្លងក្នុងគ្រប់ទំព័រ', 'ឯកសារតែមួយ'],
    ['សមនឹង', 'ហាត់រៀន', 'គេហទំព័រពិត'],
  ],
)}

មេរៀននេះត្រូវការ **កុំព្យូទ័រ** និងអ៊ីនធឺណិត។ បើអ្នកមានតែទូរស័ព្ទ អានសិន រួចធ្វើវាពេលមានកុំព្យូទ័រ។

## ពាក្យថ្មីបួន

${table(
  ['ពាក្យ', 'ន័យងាយៗ'],
  [
    ['Node.js', 'កម្មវិធីដែលដំណើរការ JavaScript ក្រៅ browser'],
    ['npm', 'អ្នកដឹកជញ្ជូន៖ យកកញ្ចប់កូដពីអ៊ីនធឺណិតមកគម្រោងអ្នក'],
    ['`package.json`', 'បញ្ជីកញ្ចប់ដែលគម្រោងត្រូវការ'],
    ['`node_modules`', 'ឃ្លាំង៖ កន្លែងដែល npm ដាក់កញ្ចប់'],
  ],
)}

ប្រៀបដូចការធ្វើម្ហូប៖ \`package.json\` ជាបញ្ជីទិញម្ហូប npm ជាអ្នកទៅផ្សារ ហើយ \`node_modules\` ជាទូទឹកកក។

## ជំហានទី 1៖ ដំឡើង Node.js

1. បើក [nodejs.org](https://nodejs.org/)។ ពិនិត្យអាសយដ្ឋានឲ្យត្រឹមត្រូវ។
2. ទាញយកកំណែ **LTS** សម្រាប់កុំព្យូទ័ររបស់អ្នក។ LTS ជាកំណែដែលស្ថិតស្ថេរ។
3. បើកឯកសារនោះ ហើយធ្វើតាមជម្រើសដែលមានស្រាប់។
4. **បិទ VS Code រួចបើកវិញ** ដើម្បីឲ្យ terminal ស្គាល់ Node។
5. ក្នុង terminal ពិនិត្យ៖

${terminal(`
node --version
npm --version
`)}

ឃើញលេខកំណែទាំងពីរ? រួចរាល់!

> **Windows៖** បើឃើញសារថា *running scripts is disabled* ចុចព្រួញក្បែរ \`+\` ក្នុង terminal របស់ VS Code ហើយជ្រើស **Git Bash**។ អ្នកបានដំឡើងវាជាមួយ Git រួចហើយ។

## ជំហានទី 2៖ ដំឡើង Tailwind

បើក folder គេហទំព័រក្នុង VS Code។ ក្នុង terminal វាយម្ដងមួយបន្ទាត់៖

${terminal(`
npm init -y
npm install tailwindcss @tailwindcss/cli
`)}

- \`npm init -y\` បង្កើត \`package.json\`។ \`-y\` ឆ្លើយ «បាទ/ចាស» គ្រប់សំណួរ។
- \`npm install\` យក Tailwind មកដាក់ក្នុង \`node_modules\`។

ធ្វើតែ **ម្ដង** សម្រាប់គម្រោងមួយ។

## ជំហានទី 3៖ បង្កើត input.css

បង្កើតឯកសារថ្មី \`input.css\` ក្បែរ \`index.html\`។ ពណ៌ម៉ាក និងពុម្ពអក្សររបស់អ្នកទៅទីនេះ៖

${code(
  `
@import "tailwindcss";

@font-face {
  font-family: "Kantumruy Pro";
  src: url("fonts/kantumruy-pro.woff2");
  font-weight: 100 700;
}

@theme {
  --font-sans: "Kantumruy Pro", sans-serif;
  --color-brand: #0f766e;
  --color-brand-light: #5eead4;
}
`,
  'css',
)}

បន្ទាត់ទីមួយ \`@import "tailwindcss";\` ត្រូវនៅ **ខាងលើគេ**។

## ជំហានទី 4៖ ឲ្យ Tailwind ធ្វើការ

${terminal('npx @tailwindcss/cli -i input.css -o style.css --watch')}

${table(
  ['ផ្នែក', 'ន័យ'],
  [
    ['`npx`', 'ដំណើរការកម្មវិធីពី `node_modules`'],
    ['`-i input.css`', 'input៖ ឯកសារដែលអ្នកសរសេរ'],
    ['`-o style.css`', 'output៖ ឯកសារដែល Tailwind បង្កើត'],
    ['`--watch`', 'នៅចាំមើល ហើយធ្វើឡើងវិញរាល់ពេលអ្នករក្សាទុក'],
  ],
)}

Tailwind អានឯកសារ HTML និង JavaScript របស់អ្នក រក class ដែលប្រើ ហើយសរសេរ CSS សម្រាប់តែ class ទាំងនោះ។

ទុក terminal នោះឲ្យ **បើកចោល** ពេលកំពុងសរសេរ។ ចង់បញ្ឈប់? ចុច **Ctrl + C**។

## ជំហានទី 5៖ ប្ដូរ head

ក្នុងទំព័រទាំងបី លុប script និង \`style type="text/tailwindcss"\` ចេញ។ ដាក់តែមួយបន្ទាត់៖

${code('<link rel="stylesheet" href="style.css">', 'html')}

### ឧទាហរណ៍៖ គម្រោងដែលដំឡើងរួច

ក្នុងកន្លែងសរសេរកូដនេះ ផ្ទាំង \`style.css\` ដើរតួជា \`input.css\` របស់អ្នក៖

${playTw(
  `
<!DOCTYPE html>
<html lang="km">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>សុភា</title>
  <link rel="stylesheet" href="style.css">
</head>
<body class="bg-amber-50 p-6 leading-loose text-slate-800">
  <h1 class="text-3xl leading-relaxed font-bold text-brand">សួស្ដី! ខ្ញុំឈ្មោះសុភា</h1>
  <p>ឥឡូវពណ៌ម៉ាកនៅកន្លែងតែមួយ សម្រាប់ទំព័រទាំងបី។</p>
</body>
</html>
`,
  `
@import "tailwindcss";

@theme {
  --color-brand: #0f766e;
}
`,
)}

បើក \`index.html\` ដោយ Live Server ហើយប្ដូរ class មួយ។ រក្សាទុក។ ទំព័រប្ដូរភ្លាម!

**កុំកែ \`style.css\` ដោយដៃ។** Tailwind សរសេរជាន់លើវារាល់ដង។ កែតែ HTML និង \`input.css\`។

## ជំហានទី 6៖ Git និង node_modules

\`node_modules\` មានឯកសាររាប់រយ ឬរាប់ពាន់។ វា **មិនត្រូវ** ចូល Git ទេ ព្រោះនរណាក៏អាចបង្កើតវាវិញពី \`package.json\` ដោយវាយ \`npm install\`។

តែ \`style.css\` **ត្រូវ** ចូល Git ព្រោះ GitHub Pages គ្មាន Tailwind ដើម្បីបង្កើតវាទេ។

### ឧទាហរណ៍៖ ពីកុំព្យូទ័រទៅអ៊ីនធឺណិត

${playGit({
  files: FILES,
  setup: [
    'git init',
    { gitHub: 'create' },
    `git remote add origin ${GITHUB_URL}`,
  ],
  gitHub: true,
  site: true,
  steps: [
    {
      text: 'មើលបញ្ជីឯកសារ៖ `node_modules` នៅទីនោះ ហើយ Git ចង់យកវា! បង្កើត `.gitignore` មុនគេ៖',
      write: { '.gitignore': 'node_modules' },
      then: 'ស្លាករបស់ `node_modules` ប្ដូរទៅ «មិនរាប់»។',
    },
    {
      text: 'បន្ថែមអ្វីៗផ្សេងទៀត៖',
      run: 'git add .',
      then: '`input.css`, `style.css` និង `package.json` ឡើងឆាក។ `node_modules` នៅក្រៅ។',
    },
    {
      text: 'រក្សាទុក៖',
      run: 'git commit -m "ដំឡើង Tailwind"',
    },
    {
      text: 'ផ្ញើទៅ GitHub៖',
      run: 'git push -u origin main',
    },
    {
      text: 'បើក GitHub Pages៖',
      gitHub: 'publish',
      then: 'រង់ចាំស្លាកបៃតង។ គេហទំព័រមានពណ៌ ព្រោះ `style.css` បានទៅជាមួយ។',
    },
  ],
})}

បើអ្នកធ្វើក្នុងសាខា \`tailwind\` ពីមេរៀនមុន បញ្ចូលវាទៅ \`main\` ក្រោយ commit៖

${terminal(`
git switch main
git merge tailwind
git push
`)}

បើ Pages បើករួចហើយ គេហទំព័រធ្វើបច្ចុប្បន្នភាពដោយឯកឯង ក្នុងប៉ុន្មាននាទី។

## ពាក្យបញ្ជាខ្លីជាងមុន

ធុញវាយបន្ទាត់វែង? បើក \`package.json\` រក \`"scripts"\` ហើយប្ដូរវាទៅជា៖

${code(
  `
"scripts": {
  "dev": "npx @tailwindcss/cli -i input.css -o style.css --watch"
},
`,
  'json',
)}

ចាប់ពីពេលនេះ វាយតែ៖

${terminal('npm run dev')}

អ្នកនឹងឃើញ \`npm run dev\` ក្នុងគម្រោងស្ទើរគ្រប់កន្លែង រួមទាំង React។

## រឿងប្រចាំថ្ងៃ

1. បើក VS Code វាយ \`npm run dev\`។
2. កែ HTML មើលលទ្ធផល។
3. ចុច **Ctrl + C**។
4. \`git add .\` រួច \`git commit\` រួច \`git push\`។

កុំព្យូទ័រថ្មី ឬមិត្តទាញយកគម្រោង? វាយ \`npm install\` ម្ដង រួចធ្វើដូចធម្មតា។

## កំហុសដែលជួបញឹកញាប់

- **\`node: command not found\`** — មិនទាន់ដំឡើង Node ឬមិនទាន់បើក terminal ថ្មី។
- **class ថ្មីមិនដំណើរការ** — \`--watch\` មិនកំពុងដំណើរការ ឬអ្នកភ្លេចរក្សាទុកឯកសារ។
- **គេហទំព័រលើអ៊ីនធឺណិតគ្មានពណ៌** — \`style.css\` មិនបាន push ឬវានៅក្នុង \`.gitignore\`។
- **បង្កើត class ពីបំណែក** ដូចជា \`"bg-" + colour + "-600"\` ក្នុង JavaScript — Tailwind អានកូដជាអក្សរ ហើយរកមិនឃើញឈ្មោះពេញ។ សរសេរ \`"bg-red-600"\` ពេញៗ។

## អបអរសាទរ!

អ្នកបានបញ្ចប់វគ្គ Tailwind។ អ្នកអាចរចនាទំព័រទំនើប ធ្វើឲ្យវាសមគ្រប់អេក្រង់ ហើយផ្សាយវាទៅពិភពលោក។

ជំហានបន្ទាប់គឺ **React**៖ បង្កើតកាត ឬប៊ូតុង **ម្ដង** រួចប្រើវារាប់រយដង ជាមួយទិន្នន័យខុសៗគ្នា។ Node, npm និង \`npm run dev\` ដែលអ្នករៀនថ្ងៃនេះ នឹងត្រូវការភ្លាមៗ។
`,
  task: `
### ផ្នែក ក៖ ជួសជុលក្នុងកន្លែងហាត់

មិត្តរបស់អ្នកផ្សាយគេហទំព័រ តែវា **គ្មានពណ៌** លើអ៊ីនធឺណិត! ក្នុងកុំព្យូទ័រវាស្អាត។

1. វាយ \`git status\` ហើយមើល \`.gitignore\`។ តើមានអ្វីមិនត្រឹមត្រូវ?
2. កែ \`.gitignore\` ឲ្យនៅសល់តែ \`node_modules\` (ជំនួយ៖ \`echo "node_modules" > .gitignore\`)។
3. Add, commit ហើយ push។ រង់ចាំ រួចមើល browser ខាងស្ដាំ។

${playGit({
  files: { ...FILES, '.gitignore': 'node_modules\nstyle.css' },
  setup: [
    'git init',
    'git add .',
    'git commit -m "ដំឡើង Tailwind"',
    { gitHub: 'create' },
    `git remote add origin ${GITHUB_URL}`,
    'git push -u origin main',
    { gitHub: 'publish' },
  ],
  gitHub: true,
  site: true,
})}

### ផ្នែក ខ៖ គេហទំព័រពិតរបស់អ្នក

ធ្វើតាមជំហានទី 1 ដល់ 6 លើកុំព្យូទ័ររបស់អ្នក ហើយផ្សាយ។ ពិនិត្យវាលើទូរស័ព្ទពិត។ បើអ្នកក្រោម 18 ឆ្នាំ បង្ហាញឪពុកម្ដាយ ឬគ្រូមុនផ្សាយ។
`,
  answer: `
\`.gitignore\` មានបន្ទាត់ \`style.css\` ដូច្នេះ Git មិនដែលផ្ញើវាទេ។ GitHub Pages រកវាមិនឃើញ ហើយទំព័រគ្មានពណ៌។

${playGit({
  files: { ...FILES, '.gitignore': 'node_modules\nstyle.css' },
  setup: [
    'git init',
    'git add .',
    'git commit -m "ដំឡើង Tailwind"',
    { gitHub: 'create' },
    `git remote add origin ${GITHUB_URL}`,
    'git push -u origin main',
    { gitHub: 'publish' },
  ],
  gitHub: true,
  site: true,
  steps: [
    {
      text: 'ទុកតែ `node_modules` ក្នុង `.gitignore`៖',
      run: 'echo "node_modules" > .gitignore',
      then: '`style.css` ឥឡូវមានស្លាក «ថ្មី»។ Git មើលឃើញវាហើយ។',
    },
    { text: 'បន្ថែម៖', run: 'git add .' },
    { text: 'រក្សាទុក៖', run: 'git commit -m "បន្ថែម style.css"' },
    {
      text: 'ផ្ញើ៖',
      run: 'git push',
      then: 'រង់ចាំប៉ុន្មានវិនាទី។ ពណ៌ត្រឡប់មកវិញ!',
    },
  ],
})}

សម្រាប់ផ្នែក ខ គ្មានចម្លើយតែមួយទេ។ បើគេហទំព័ររបស់អ្នកបើកបានលើទូរស័ព្ទមិត្តម្នាក់ អ្នកបានជោគជ័យ!
`,
  keyPoints: [
    'script សម្រាប់ហាត់រៀន។ គេហទំព័រពិតប្រើ `style.css` ដែលបង្កើតទុក។',
    '`npm install tailwindcss @tailwindcss/cli` ដំឡើងម្ដងក្នុងមួយគម្រោង។',
    'កែ `input.css` ហើយឲ្យ Tailwind បង្កើត `style.css`។',
    '`node_modules` ចូល `.gitignore` តែ `style.css` ត្រូវ push។',
    'សរសេរឈ្មោះ class ពេញៗ ដើម្បីឲ្យ Tailwind រកឃើញ។',
  ],
  questions: [
    mc(
      'ហេតុអ្វីគេហទំព័រពិតមិនគួរប្រើ script របស់ Tailwind?',
      [
        ['អ្នកទស្សនាគ្រប់រូបត្រូវទាញយក និងបង្កើត CSS រាល់ដង', true],
        ['script នោះត្រូវបង់ប្រាក់', false],
        ['វាមិនស្គាល់ពណ៌', false],
        ['វាដំណើរការតែលើ Windows', false],
      ],
      'បង្កើត `style.css` ម្ដងលើកុំព្យូទ័រ ធ្វើឲ្យទំព័របើកលឿនជាង។',
    ),
    mc(
      'ក្នុង `npx @tailwindcss/cli -i input.css -o style.css` តើអ្នកកែឯកសារណា?',
      [
        ['`input.css`', true],
        ['`style.css`', false],
        ['`node_modules`', false],
        ['`package-lock.json`', false],
      ],
      '`style.css` ត្រូវបានសរសេរជាន់រាល់ដង។',
    ),
    mc(
      '`--watch` ធ្វើអ្វី?',
      [
        ['នៅចាំមើលឯកសារ ហើយបង្កើត CSS ឡើងវិញពេលអ្នករក្សាទុក', true],
        ['បើកគេហទំព័រលើ GitHub', false],
        ['លុប class ចាស់ក្នុង HTML', false],
        ['ដំឡើង Node.js', false],
      ],
      'ចុច Ctrl + C ដើម្បីបញ្ឈប់វា។',
    ),
    mc(
      'ឯកសារ ឬ folder ណាត្រូវដាក់ក្នុង `.gitignore`?',
      [
        ['`node_modules`', true],
        ['`style.css`', false],
        ['`index.html`', false],
        ['`package.json`', false],
      ],
      'វាធំ ហើយអាចបង្កើតវិញដោយ `npm install`។',
    ),
    mc(
      'គេហទំព័រស្អាតក្នុងកុំព្យូទ័រ តែគ្មានពណ៌លើ GitHub Pages។ មូលហេតុណាទំនងបំផុត?',
      [
        ['`style.css` មិនបាន push', true],
        ['`node_modules` មិនបាន push', false],
        ['អ្នកទស្សនាមិនបានដំឡើង Node', false],
        ['`README.md` ខ្លីពេក', false],
      ],
      'ពិនិត្យ `.gitignore` និង `git status`។',
    ),
    mc(
      'មិត្ត clone គម្រោងរបស់អ្នក ហើយគ្មាន `node_modules`។ មិត្តត្រូវវាយអ្វី?',
      [
        ['`npm install`', true],
        ['`git merge`', false],
        ['`npm init -y`', false],
        ['`node --version`', false],
      ],
      'npm អាន `package.json` ហើយយកកញ្ចប់ទាំងអស់មកវិញ។',
    ),
    trueFalse(
      'អ្នកទស្សនាគេហទំព័ររបស់អ្នកត្រូវដំឡើង Node.js ដែរ។',
      false,
      'គេទទួលតែ HTML និង CSS ធម្មតា។ Node ត្រូវការតែលើកុំព្យូទ័ររបស់អ្នក។',
    ),
    trueFalse(
      '`style.css` ដែល Tailwind បង្កើត មានតែ class ដែលគេហទំព័រប្រើ បូកមូលដ្ឋានខ្លះ។',
      true,
      'ដូច្នេះវាតូច ហើយបើកលឿន។',
    ),
    trueFalse(
      'ការសរសេរ `"bg-" + colour + "-600"` ក្នុង JavaScript ជាវិធីល្អ ដើម្បីឲ្យ Tailwind រកឃើញ class។',
      false,
      'Tailwind ស្វែងរកឈ្មោះពេញក្នុងកូដ។ សរសេរ `"bg-red-600"` ពេញៗ។',
    ),
    fillBlank(
      'បំពេញពាក្យ៖ `npm ____ tailwindcss @tailwindcss/cli` យក Tailwind មកដាក់ក្នុងគម្រោង។',
      ['install'],
      'ធ្វើតែម្ដងសម្រាប់គម្រោងមួយ។',
    ),
  ],
});
