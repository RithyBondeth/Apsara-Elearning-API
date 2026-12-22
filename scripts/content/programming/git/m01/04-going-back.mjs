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
  '<h1>សួនបន្លែសាលា</h1>\n<p>យើងដាំស្ពៃ និងត្រកួន។</p>\n<p>ស្រោចទឹករាល់ព្រឹក។</p>';
const STYLE =
  'body {\n  background-color: #f0fdf4;\n  color: #14532d;\n}\n\nh1 {\n  color: green;\n}';
const BROKEN =
  'body {\n  background-color: #14532d;\n  color: #14532d;\n}\n\nh1 {\n  color: green;\n}';

const START = ['git init', 'git add .', 'git commit -m "បង្កើតទំព័រសួន"'];

export const GIT_GOING_BACK = lesson({
  title: 'ត្រឡប់ក្រោយដោយសុវត្ថិភាព',
  slug: 'git-going-back',
  minutes: 55,
  objectives: [
    'ជ្រើសវិធីត្រឡប់ត្រឹមត្រូវ តាមកន្លែងដែលការប្ដូរនៅ។',
    'ប្រើ `git restore`, `git commit --amend` និង `git revert`។',
    'ដឹងថាពាក្យបញ្ជាណាអាចបាត់ការងារជារៀងរហូត។',
  ],
  body: `
## ដកដង្ហើមវែងៗ

អ្នកខុស។ គ្រប់គ្នាខុស! រឿងល្អ៖ អ្វីដែល **commit រួច** ស្ទើរតែមិនអាចបាត់។

មុនធ្វើអ្វី សួរមួយសំណួរ៖ **ការប្ដូរនៅឯណា?**

${table(
  ['ការប្ដូរនៅ', 'ចង់', 'ពាក្យបញ្ជា'],
  [
    ['Folder (មិនទាន់ \`add\`)', 'បោះបង់', '`git restore ឯកសារ`'],
    ['កន្លែងត្រៀម', 'យកចុះពីឆាក', '`git restore --staged ឯកសារ`'],
    ['Commit ចុងក្រោយ', 'កែសារ', '`git commit --amend -m "សារថ្មី"`'],
    ['Commit ណាមួយ', 'លុបឥទ្ធិពលវា', '`git revert លេខសម្គាល់`'],
    ['Commit ចាស់', 'យកឯកសារមួយមកវិញ', '`git restore --source=...`'],
  ],
)}

## 1. បោះបង់ការប្ដូរក្នុង folder

### ឧទាហរណ៍៖ អក្សរបាត់!

${playGit({
  files: { 'index.html': HOME, 'style.css': STYLE },
  setup: START,
  preview: true,
  steps: [
    {
      text: 'សាកប្ដូរពណ៌ផ្ទៃ...',
      write: { 'style.css': BROKEN },
      then: 'អូ! អក្សរ និងផ្ទៃមានពណ៌ដូចគ្នា។ អានមិនបាន។',
    },
    {
      text: 'យកកំណែដែលរក្សាទុកមកវិញ៖',
      run: 'git restore style.css',
      then: 'ត្រឡប់មកធម្មតា! ស្លាក «រក្សាទុករួច» ត្រឡប់មកវិញ។',
    },
  ],
})}

> ⚠️ \`git restore\` បោះបង់ការកែ **ជារៀងរហូត** ព្រោះវាមិនធ្លាប់ត្រូវបាន commit។ មើល \`git diff\` មុន ដើម្បីប្រាកដ។

## 2. យកចុះពីឆាក

### ឧទាហរណ៍៖ បន្ថែមច្រើនពេក

${playGit({
  files: { 'index.html': HOME, 'style.css': STYLE },
  setup: [
    ...START,
    { 'index.html': HOME.replace('ត្រកួន', 'ការ៉ុត') },
    { 'test.txt': 'កំណត់ត្រាសាក' },
    'git add .',
  ],
  steps: [
    {
      text: '`git add .` យក `test.txt` ឡើងឆាកដោយច្រឡំ។ យកវាចុះវិញ៖',
      run: 'git restore --staged test.txt',
      then: 'វាចុះពីឆាក តែឯកសារ នៅដដែល ក្នុង folder។ ពាក្យបញ្ជានេះមានសុវត្ថិភាព។',
    },
    {
      text: 'ឥឡូវ commit តែអ្វីដែលត្រូវ៖',
      run: 'git commit -m "ប្ដូរទៅការ៉ុត"',
      then: '`test.txt` មិនបានចូលទេ។',
    },
  ],
})}

ចំណាំភាពខុសគ្នា៖ **មាន** \`--staged\` ប៉ះតែឆាក។ **គ្មាន** \`--staged\` ប៉ះការងារក្នុង folder។

## 3. កែ commit ចុងក្រោយ

### ឧទាហរណ៍៖ សរសេរសារខុស

${playGit({
  files: { 'index.html': HOME, 'style.css': STYLE },
  setup: [
    ...START,
    { 'index.html': HOME.replace('រាល់ព្រឹក', 'ព្រឹក និងល្ងាច') },
    'git commit -am "ប្ដូរពេលស្រោចទឹ"',
  ],
  steps: [
    {
      text: 'សារចុងក្រោយខ្វះអក្សរ «ក»។ ជំនួសវា៖',
      run: 'git commit --amend -m "ប្ដូរពេលស្រោចទឹក"',
      then: 'សារត្រឹមត្រូវ ហើយចំនួន commit នៅដដែល។ មើលលេខសម្គាល់៖ វាប្ដូរ! តាមពិត Git បង្កើត commit ថ្មីជំនួសចាស់។',
    },
  ],
})}

ភ្លេចឯកសារមួយ? \`git add\` វា រួច \`git commit --amend --no-edit\` ដើម្បីបញ្ចូលក្នុង commit ចុងក្រោយ។

ប្រើ \`--amend\` តែមុនពេលផ្ញើ commit ទៅអ្នកដទៃ។ ជំពូកទី 2 ពន្យល់មូលហេតុ។

## 4. លុបឥទ្ធិពល commit ចាស់

\`git revert\` មិនលុបប្រវត្តិទេ។ វាបង្កើត commit **ថ្មី** ដែលធ្វើ **បញ្ច្រាស**។ ដូចក្នុងសៀវភៅគណនេយ្យ៖ អ្នកមិនហែកទំព័រទេ អ្នកសរសេរបន្ទាត់កែតម្រូវ។

### ឧទាហរណ៍៖ គំនិតមិនល្អពីម្សិលមិញ

${playGit({
  files: { 'index.html': HOME, 'style.css': STYLE },
  setup: [
    ...START,
    { 'style.css': BROKEN },
    'git commit -am "ផ្ទៃងងឹត"',
    { 'index.html': HOME.replace('ត្រកួន', 'ការ៉ុត') },
    'git commit -am "ប្ដូរទៅការ៉ុត"',
  ],
  preview: true,
  steps: [
    {
      text: 'អក្សរអានមិនបាន តែបញ្ហាមកពី commit មួយមុន មិនមែនចុងក្រោយទេ។ រកវា៖',
      run: 'git log --oneline',
      then: '«ផ្ទៃងងឹត» ជាមូលហេតុ។ វានៅ `HEAD~1`។',
    },
    {
      text: 'បញ្ច្រាសតែ commit នោះ៖',
      run: 'git revert HEAD~1 --no-edit',
      then: 'ពណ៌ល្អវិញ ហើយការ៉ុតនៅដដែល! ប្រវត្តិមាន commit ថ្មី `Revert`។ គ្មានអ្វីត្រូវបានលុបពីប្រវត្តិទេ។',
    },
  ],
})}

\`--no-edit\` ប្រើសារដែល Git ត្រៀមឲ្យ។ បើគ្មានវា កម្មវិធីសរសេរអត្ថបទបើក។

## 5. យកឯកសារចាស់មួយមកវិញ

### ឧទាហរណ៍៖ សង្គ្រោះឯកសារដែលលុប

${playGit({
  files: { 'index.html': HOME, 'recipe.txt': 'ស្ពៃក្ដោប + អំបិល + ទឹក' },
  setup: [...START, 'git rm recipe.txt', 'git commit -m "លុបឯកសារចាស់"'],
  steps: [
    {
      text: 'អ្នកលុបរូបមន្តកាលពីសប្ដាហ៍មុន ហើយឥឡូវត្រូវការវា! វានៅក្នុង commit មុន៖',
      run: 'git restore --source=HEAD~1 recipe.txt',
      then: 'ឯកសារត្រឡប់មកវិញ! វាមានស្លាក «ថ្មី» ព្រោះត្រូវ commit ម្ដងទៀត។',
    },
    {
      text: 'អានវា៖',
      run: 'cat recipe.txt',
      then: 'សង្គ្រោះបានហើយ។ នេះជាមូលហេតុដែលយើង commit ញឹកញាប់។',
    },
  ],
})}

## ប្រយ័ត្ន៖ git reset --hard

អ្នកនឹងឃើញ \`git reset --hard\` លើអ៊ីនធឺណិត។ វាត្រឡប់ទៅ commit ចាស់ ហើយ **បោះបង់អ្វីៗដែលមិនទាន់ commit** ដោយមិនសួរ។

${table(
  ['សុវត្ថិភាព', 'គិតពីរដង'],
  [
    ['`git restore --staged`', '`git restore ឯកសារ`'],
    ['`git revert`', '`git reset --hard`'],
    ['`git diff`, `git log`, `git status`', 'លុប folder `.git`'],
  ],
)}

ច្បាប់ងាយ៖ **មិនប្រាកដ? Commit សិន។** អ្វីដែល commit រួច អ្នកអាចរកវិញបាន។

## កំហុសដែលជួបញឹកញាប់

- **\`git restore\` ពេលចង់បាន \`--staged\`** — ការងារបាត់! មើល \`git status\` មុន។
- **\`did not match any file(s) known to git\`** — ឯកសារថ្មី Git មិនស្គាល់ ឬសរសេរឈ្មោះខុស។
- **\`git revert\` បដិសេធ** — មានការកែមិនទាន់ commit លើឯកសារដដែល។ Commit វាសិន។
- **\`revert\` ច្រើន commit ពីចាស់ទៅថ្មី** — ចាប់ពី **ថ្មី** ទៅចាស់ ងាយជាង។
- **Commit តែម្ដងក្នុងមួយសប្ដាហ៍** — ត្រឡប់ក្រោយបានតែជំហានធំៗ។ Commit រាល់ពេលរួចរឿងតូចមួយ។
`,
  task: `
គម្រោងនេះមានបញ្ហា **បី**។ ដោះស្រាយម្ដងមួយ៖

1. \`style.css\` ក្នុង folder ត្រូវបានកែខុស (មិនទាន់លើឆាក)។ បោះបង់វា។
2. \`passwords.txt\` នៅលើឆាកដោយច្រឡំ។ យកវាចុះ ដោយមិនលុបឯកសារ។
3. Commit «លុបពេលស្រោចទឹក» ជាកំហុស។ បញ្ច្រាសវា ដោយរក្សាប្រវត្តិ។

**ជំនួយ៖** ធ្វើ 1 និង 2 មុន 3។

${playGit({
  files: { 'index.html': HOME, 'style.css': STYLE },
  setup: [
    ...START,
    { 'index.html': HOME.split('\n').slice(0, 2).join('\n') },
    'git commit -am "លុបពេលស្រោចទឹក"',
    { 'passwords.txt': 'កុំបង្ហាញអ្នកណា' },
    'git add .',
    { 'style.css': BROKEN },
  ],
  preview: true,
})}

ចុងក្រោយ គេហទំព័រត្រូវអានបាន ហើយមាន «ស្រោចទឹករាល់ព្រឹក»។
`,
  answer: `
${code(
  `
git restore style.css
git restore --staged passwords.txt
git revert HEAD --no-edit
`,
  'bash',
)}

មើលវាម្ដងមួយជំហាន៖

${playGit({
  files: { 'index.html': HOME, 'style.css': STYLE },
  setup: [
    ...START,
    { 'index.html': HOME.split('\n').slice(0, 2).join('\n') },
    'git commit -am "លុបពេលស្រោចទឹក"',
    { 'passwords.txt': 'កុំបង្ហាញអ្នកណា' },
    'git add .',
    { 'style.css': BROKEN },
  ],
  preview: true,
  steps: [
    { text: 'បោះបង់ការកែពណ៌៖', run: 'git restore style.css' },
    {
      text: 'យកឯកសារសម្ងាត់ចុះពីឆាក៖',
      run: 'git restore --staged passwords.txt',
    },
    { text: 'បញ្ច្រាស commit ខុស៖', run: 'git revert HEAD --no-edit' },
    {
      text: 'ហើយការពារកុំឲ្យកើតម្ដងទៀត៖',
      write: { '.gitignore': 'passwords.txt' },
    },
  ],
})}
`,
  keyPoints: [
    'សួរសិន៖ ការប្ដូរនៅ folder, ឆាក ឬ commit?',
    '`git restore` បោះបង់ការកែ។ `--staged` យកចុះពីឆាក។',
    '`git commit --amend` ជំនួស commit ចុងក្រោយ។',
    '`git revert` បញ្ច្រាសដោយ commit ថ្មី ហើយរក្សាប្រវត្តិ។',
    'មិនប្រាកដ? Commit សិន។',
  ],
  questions: [
    mc(
      'កែ `style.css` ខុស ហើយមិនទាន់ `add`។ ចង់បានកំណែដែលរក្សាទុកវិញ៖',
      [
        ['`git restore style.css`', true],
        ['`git add style.css`', false],
        ['`git log style.css`', false],
        ['`git init`', false],
      ],
      'ប្រយ័ត្ន៖ ការកែនោះបាត់ជារៀងរហូត។',
    ),
    mc(
      '`git restore --staged a.txt` ធ្វើអ្វី?',
      [
        ['យកវាចុះពីឆាក តែរក្សាឯកសារ', true],
        ['លុបឯកសារ', false],
        ['រក្សាទុកក្នុង commit', false],
        ['បោះបង់ការកែក្នុង folder', false],
      ],
      'វាប៉ះតែកន្លែងត្រៀម។',
    ),
    mc(
      '`git revert` ខុសពីការលុប commit យ៉ាងណា?',
      [
        ['វាបង្កើត commit ថ្មីដែលបញ្ច្រាស', true],
        ['វាលុបប្រវត្តិទាំងអស់', false],
        ['វាប្ដូរតែសារ', false],
        ['វាមិនខុសគ្នាទេ', false],
      ],
      'ប្រវត្តិនៅពេញលេញ។',
    ),
    mc(
      'សរសេរសារ commit ចុងក្រោយខុស ហើយមិនទាន់ផ្ញើទៅណា។ ប្រើអ្វី?',
      [
        ['`git commit --amend -m "សារត្រឹមត្រូវ"`', true],
        ['`git restore -m "សារត្រឹមត្រូវ"`', false],
        ['`git log --edit`', false],
        ['`git add -m "សារត្រឹមត្រូវ"`', false],
      ],
      'វាជំនួស commit ចុងក្រោយ។',
    ),
    mc(
      'ពាក្យបញ្ជាណាអាចបាត់ការងារដែលមិនទាន់ commit?',
      [
        ['`git reset --hard`', true],
        ['`git status`', false],
        ['`git diff`', false],
        ['`git log`', false],
      ],
      'វាបោះបង់ដោយមិនសួរ។',
    ),
    mc(
      'លុបឯកសារ ហើយ commit រួច។ យកវាមកវិញបានទេ?',
      [
        ['បាន ពី commit មុនការលុប', true],
        ['មិនបានទេ', false],
        ['បានតែក្នុងមួយម៉ោង', false],
        ['បានតែលើ GitHub', false],
      ],
      '`git restore --source=HEAD~1 ឯកសារ`។',
    ),
    trueFalse(
      '`git revert HEAD~1` បញ្ច្រាសតែ commit នោះ ហើយ commit ថ្មីជាងនៅដដែល។',
      true,
      'វាមិនប៉ះការងារក្រោយទេ បើឯកសារមិនជាន់គ្នា។',
    ),
    trueFalse(
      '`git restore a.txt` អាចត្រឡប់វិញបានជានិច្ច។',
      false,
      'ការកែដែលមិនធ្លាប់ commit បាត់ជារៀងរហូត។',
    ),
    trueFalse(
      'Commit តូចៗញឹកញាប់ ធ្វើឲ្យត្រឡប់ក្រោយងាយជាង។',
      true,
      'អ្នកត្រឡប់តែរឿងតូចមួយ មិនមែនការងារមួយសប្ដាហ៍។',
    ),
    fillBlank(
      'បំពេញពាក្យដើម្បីបញ្ច្រាស commit ចុងក្រោយ៖ `git ______ HEAD --no-edit`',
      ['revert'],
      '`git revert` រក្សាប្រវត្តិ។',
    ),
  ],
});
