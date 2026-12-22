import {
  code,
  fillBlank,
  lesson,
  mc,
  playGit,
  table,
  trueFalse,
} from '../helpers.mjs';

const HOME =
  '<h1>ហាងនំប៉័ង</h1>\n<p>នំប៉័ងសាច់ 5000 រៀល</p>\n<p>នំប៉័ងពងទា 4000 រៀល</p>\n<p>ទឹកអំពៅ 2000 រៀល</p>';
const STYLE = 'h1 {\n  color: brown;\n}';

const START = ['git init', 'git add .', 'git commit -m "បង្កើតម៉ឺនុយ"'];

export const GIT_SEEING_CHANGES = lesson({
  title: 'មើលអ្វីដែលបានប្ដូរ៖ status, diff និង log',
  slug: 'git-seeing-changes',
  minutes: 45,
  objectives: [
    'អានលទ្ធផលរបស់ `git diff`។',
    'បែងចែកការប្ដូរដែលត្រៀមរួច និងមិនទាន់ត្រៀម។',
    'អានប្រវត្តិដោយ `git log` និង `git show`។',
  ],
  body: `
## «ខ្ញុំបានប្ដូរអ្វីម្សិលមិញ?»

អ្នកបើកគម្រោងពេលព្រឹក ហើយភ្លេចថាកំពុងធ្វើអ្វី។ Git មានសំណួរបីដែលអាចឆ្លើយ៖

${table(
  ['សំណួរ', 'ពាក្យបញ្ជា'],
  [
    ['ឯកសារណាប្ដូរ?', '`git status`'],
    ['បន្ទាត់ណាប្ដូរ?', '`git diff`'],
    ['ពីមុនធ្វើអ្វីខ្លះ?', '`git log`'],
  ],
)}

## អាន git diff

### ឧទាហរណ៍៖ ឡើងថ្លៃសាច់

${playGit({
  files: { 'index.html': HOME, 'style.css': STYLE },
  setup: START,
  preview: true,
  steps: [
    {
      text: 'នំប៉័ងសាច់ឡើងថ្លៃ៖',
      write: { 'index.html': HOME.replace('5000', '6000') },
      then: 'ស្លាក «បានកែ» ប្រាប់ថាឯកសារណា។ តែបន្ទាត់ណា?',
    },
    {
      text: 'សួរ Git៖',
      run: 'git diff',
      then: 'បន្ទាត់ `-` ជាចាស់ បន្ទាត់ `+` ជាថ្មី។ បន្ទាត់ធម្មតាគ្រាន់តែបង្ហាញថានៅកន្លែងណា។',
    },
    {
      text: 'ដាក់វាលើឆាក៖',
      run: 'git add index.html',
      then: 'ឥឡូវការប្ដូរនៅលើឆាក។ តើ `git diff` នឹងបង្ហាញអ្វី?',
    },
    {
      text: 'សួរម្ដងទៀត៖',
      run: 'git diff',
      then: 'ទទេ! `git diff` បង្ហាញតែអ្វីដែល មិនទាន់ លើឆាក។',
    },
    {
      text: 'ដើម្បីមើលអ្វីនៅលើឆាក៖',
      run: 'git diff --staged',
      then: 'នេះជាអ្វីដែលនឹងចូលក្នុង commit បន្ទាប់។ ពិនិត្យវាមុន commit ជាទម្លាប់ល្អ។',
    },
  ],
})}

ផ្នែករបស់ \`git diff\`៖

${table(
  ['បន្ទាត់', 'ន័យ'],
  [
    [
      '`diff --git a/index.html b/index.html`',
      'ឯកសារណា។ `a` ជាចាស់ `b` ជាថ្មី',
    ],
    ['`@@ -1,4 +1,4 @@`', 'នៅបន្ទាត់ណា៖ ចាប់ពីបន្ទាត់ 1 បង្ហាញ 4 បន្ទាត់'],
    ['`-<p>... 5000 ...`', 'បន្ទាត់ចាស់ ត្រូវបានដក'],
    ['`+<p>... 6000 ...`', 'បន្ទាត់ថ្មី ត្រូវបានបន្ថែម'],
  ],
)}

Git មិនមានពាក្យ «កែបន្ទាត់» ទេ។ ការកែមួយ = ដកចាស់ ហើយបន្ថែមថ្មី។

## ឯកសារមួយ ស្ថានភាពពីរ

ចុះបើអ្នកកែម្ដងទៀត ក្រោយ \`git add\`?

### ឧទាហរណ៍៖ កំណែបីក្នុងពេលតែមួយ

${playGit({
  files: { 'index.html': HOME, 'style.css': STYLE },
  setup: [
    ...START,
    { 'index.html': HOME.replace('5000', '6000') },
    'git add index.html',
  ],
  preview: true,
  steps: [
    {
      text: 'តម្លៃសាច់ 6000 នៅលើឆាករួចហើយ។ ឥឡូវឡើងថ្លៃពងទាដែរ៖',
      write: {
        'index.html': HOME.replace('5000', '6000').replace('4000', '4500'),
      },
      then: '`index.html` នៅ ទាំងពីរ កន្លែង៖ លើឆាក និងមានស្លាក «បានកែ» ក្នុង folder។',
    },
    {
      text: 'ស្ថានភាពសង្ខេប៖',
      run: 'git status -s',
      then: '`MM` មានន័យថា៖ M ទីមួយ (បៃតង) នៅលើឆាក។ M ទីពីរ (ក្រហម) មិនទាន់លើឆាក។',
    },
    {
      text: 'អ្វីមិនទាន់លើឆាក?',
      run: 'git diff',
      then: 'តែពងទា។ Git ប្រៀបធៀប folder ជាមួយឆាក។',
    },
    {
      text: 'អ្វីនៅលើឆាក?',
      run: 'git diff --staged',
      then: 'តែសាច់។ Git ប្រៀបធៀបឆាក ជាមួយ commit ចុងក្រោយ។',
    },
    {
      text: 'យកទាំងពីរ៖',
      run: 'git add index.html',
      then: 'ឆាកមានកំណែថ្មីបំផុត។',
    },
    {
      text: 'រក្សាទុក៖',
      run: 'git commit -m "ឡើងថ្លៃនំប៉័ង"',
      then: 'ចុចលើ commit ដើម្បីឃើញតម្លៃទាំងពីរប្ដូរក្នុងរឿងតែមួយ។',
    },
  ],
})}

## អានប្រវត្តិ

### ឧទាហរណ៍៖ សៀវភៅកំណត់ហេតុ

${playGit({
  files: { 'index.html': HOME, 'style.css': STYLE },
  setup: [
    ...START,
    { 'index.html': HOME.replace('5000', '6000') },
    'git commit -am "ឡើងថ្លៃសាច់"',
    { 'style.css': STYLE.replace('brown', 'crimson') },
    'git commit -am "ប្ដូរពណ៌ចំណងជើង"',
    {
      'index.html': `${HOME.replace('5000', '6000')}\n<p>បិទថ្ងៃអាទិត្យ</p>`,
    },
    'git commit -am "ប្រាប់ថ្ងៃបិទ"',
  ],
  preview: true,
  steps: [
    {
      text: 'មើលប្រវត្តិពេញលេញ៖',
      run: 'git log',
      then: 'ថ្មីបំផុតនៅលើគេ។ លើកុំព្យូទ័រពិត បើបញ្ជីវែង ចុច `q` ដើម្បីចេញ។',
    },
    {
      text: 'ចង់បានខ្លី?',
      run: 'git log --oneline',
      then: 'មួយ commit មួយបន្ទាត់។ `HEAD -> main` បង្ហាញថាអ្នកកំពុងនៅត្រង់ណា។',
    },
    {
      text: 'មើល commit ចុងក្រោយលម្អិត៖',
      run: 'git show',
      then: 'សារ អ្នកធ្វើ ថ្ងៃ និងបន្ទាត់ដែលប្ដូរ។',
    },
    {
      text: '`HEAD~1` មានន័យថា «មួយ commit មុន»៖',
      run: 'git show HEAD~1',
      then: 'អ្នកក៏អាចប្រើលេខសម្គាល់ខ្លីពី `git log --oneline` ជំនួស `HEAD~1`។',
    },
  ],
})}

## ពាក្យបញ្ជាខ្លី

\`git commit -am "សារ"\` ធ្វើ \`add\` និង \`commit\` ម្ដង សម្រាប់ឯកសារដែល Git **ស្គាល់រួច**។ ឯកសារ **ថ្មី** នៅតែត្រូវការ \`git add\`។

ក្នុង Visual Studio Code រូបតំណាងសាខាឈើនៅខាងឆ្វេង (Source Control) បង្ហាញរឿងដដែលជារូបភាព។ ពេលអ្នកយល់ពាក្យបញ្ជា ប៊ូតុងទាំងនោះងាយយល់។

## កំហុសដែលជួបញឹកញាប់

- **\`git diff\` ទទេ តែដឹងថាបានកែ** — វានៅលើឆាករួច (\`--staged\`) ឬភ្លេចរក្សាទុកក្នុង editor។
- **\`git diff\` មិនបង្ហាញឯកសារថ្មី** — Git មិនទាន់ស្គាល់វា។ \`git add\` រួច \`git diff --staged\`។
- **ជាប់ក្នុង \`git log\`** — ចុច \`q\`។
- **\`-am\` មិនយកឯកសារថ្មី** — ប្រើ \`git add\` សិន។
- **Commit ដោយមិនមើល** — \`git diff --staged\` មុន ចាប់បានកូដសាកដែលភ្លេចលុប។
`,
  task: `
មាននរណាម្នាក់បានកែគម្រោងនេះ ហើយភ្លេចប្រាប់អ្នក។ ប្រើ \`git status\`, \`git diff\` និង \`git log\` ដើម្បីរក៖

1. ឯកសារណាខ្លះប្ដូរ?
2. ការប្ដូរណានៅលើឆាករួច ហើយវាជាអ្វី?
3. ការប្ដូរណាមិនទាន់លើឆាក? មានអ្វីគួរឲ្យសង្ស័យទេ?
4. Commit ណាដែលប្ដូរពណ៌?

រួចរក្សាទុក **តែ** ការប្ដូរល្អ។

${playGit({
  files: { 'index.html': HOME, 'style.css': STYLE },
  setup: [
    ...START,
    { 'style.css': STYLE.replace('brown', 'green') },
    'git commit -am "ពណ៌ថ្មីសម្រាប់ចូលឆ្នាំ"',
    { 'index.html': `${HOME}\n<p>កាហ្វេទឹកកក 3000 រៀល</p>` },
    'git add index.html',
    { 'style.css': 'h1 {\n  color: green;\n  display: none;\n}' },
  ],
  preview: true,
})}
`,
  answer: `
1. \`git status\`៖ \`index.html\` (លើឆាក) និង \`style.css\` (មិនទាន់)។
2. \`git diff --staged\`៖ បន្ថែម «កាហ្វេទឹកកក 3000 រៀល»។
3. \`git diff\`៖ \`style.css\` មាន \`display: none;\` ដែល **លាក់ចំណងជើង**! នោះគួរឲ្យសង្ស័យ។ មើលផ្នែកគេហទំព័រ៖ ចំណងជើងបាត់។
4. \`git log --oneline\`៖ «ពណ៌ថ្មីសម្រាប់ចូលឆ្នាំ»។

កាហ្វេនៅលើឆាករួចហើយ ដូច្នេះគ្រាន់តែ commit ដោយ **មិន** \`add\` \`style.css\`៖

${code('git commit -m "បន្ថែមកាហ្វេទឹកកក"', 'bash')}

ចំពោះ \`style.css\` មេរៀនបន្ទាប់បង្ហាញវិធីបោះបង់ការប្ដូរដែលមិនចង់បាន។
`,
  keyPoints: [
    '`git diff`៖ អ្វីមិនទាន់លើឆាក។',
    '`git diff --staged`៖ អ្វីនឹងចូល commit បន្ទាប់។',
    '`-` ចាស់ ហើយ `+` ថ្មី។',
    '`git log --oneline` បង្ហាញប្រវត្តិខ្លី ហើយ `git show` លម្អិត។',
    'ពិនិត្យមុន commit ជានិច្ច។',
  ],
  questions: [
    mc(
      'ពាក្យបញ្ជាណាបង្ហាញបន្ទាត់ដែលប្ដូរ តែមិនទាន់លើឆាក?',
      [
        ['`git diff`', true],
        ['`git diff --staged`', false],
        ['`git log`', false],
        ['`git add`', false],
      ],
      'ប្រៀបធៀប folder ជាមួយឆាក។',
    ),
    mc(
      '`git diff` ទទេ ក្រោយ `git add .`។ ហេតុអ្វី?',
      [
        ['ការប្ដូរនៅលើឆាកទាំងអស់', true],
        ['ការប្ដូរបាត់', false],
        ['Git ខូច', false],
        ['បាន commit រួច', false],
      ],
      'មើលវាដោយ `git diff --staged`។',
    ),
    mc(
      '`git diff` បង្ហាញ `-<h1>ក</h1>` រួច `+<h1>ខ</h1>`។ កើតអ្វី?',
      [
        ['ចំណងជើងប្ដូរពី ក ទៅ ខ', true],
        ['ចំណងជើងប្ដូរពី ខ ទៅ ក', false],
        ['មានចំណងជើងពីរ', false],
        ['មានកំហុសក្នុង HTML', false],
      ],
      '`-` ចាស់ ហើយ `+` ថ្មី។',
    ),
    mc(
      'ពាក្យបញ្ជាណាបង្ហាញប្រវត្តិ មួយ commit មួយបន្ទាត់?',
      [
        ['`git log --oneline`', true],
        ['`git show --all`', false],
        ['`git status -s`', false],
        ['`git diff --line`', false],
      ],
      'ងាយមើលគម្រោងទាំងមូល។',
    ),
    mc(
      '`HEAD~2` មានន័យអ្វី?',
      [
        ['Commit ពីរ មុនចុងក្រោយ', true],
        ['Commit ទី 2 ពីដើម', false],
        ['ឯកសារពីរ', false],
        ['លុប commit ពីរ', false],
      ],
      '`HEAD` ជា commit បច្ចុប្បន្ន។',
    ),
    mc(
      '`git status -s` បង្ហាញ `MM index.html`។ មានន័យអ្វី?',
      [
        ['មានការប្ដូរលើឆាក និងមិនទាន់លើឆាក', true],
        ['ឯកសារប្ដូរពីរបន្ទាត់', false],
        ['ឯកសារស្ទួន', false],
        ['ឯកសារថ្មី', false],
      ],
      'M ទីមួយជាឆាក ហើយ M ទីពីរជា folder។',
    ),
    trueFalse(
      '`git commit -am` បន្ថែមឯកសារថ្មីដែល Git មិនទាន់ស្គាល់។',
      false,
      'ឯកសារថ្មីត្រូវការ `git add` សិន។',
    ),
    trueFalse(
      '`git diff --staged` បង្ហាញអ្វីដែលនឹងចូល commit បន្ទាប់។',
      true,
      'ពិនិត្យវាមុន commit។',
    ),
    trueFalse('`git log` ប្ដូរឯកសាររបស់អ្នក។', false, 'វាគ្រាន់តែបង្ហាញ។'),
    fillBlank(
      'បើជាប់ក្នុង `git log` លើកុំព្យូទ័រ ចុចគ្រាប់ `__` ដើម្បីចេញ',
      ['q', 'Q'],
      '`q` មកពី quit (ចេញ)។',
    ),
  ],
});
