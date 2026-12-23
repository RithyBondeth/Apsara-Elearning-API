import {
  code,
  fillBlank,
  GITHUB_URL,
  lesson,
  mc,
  playGit,
  table,
  terminal,
  trueFalse,
} from '../helpers.mjs';

const HOME = '<h1>ក្លឹបបាល់ទាត់សាលា</h1>\n<p>ហ្វឹកហាត់រាល់ថ្ងៃពុធ។</p>';
const STYLE = 'h1 {\n  color: green;\n}';
const ADD = `git remote add origin ${GITHUB_URL}`;

const LOCAL = ['git init', 'git add .', 'git commit -m "បង្កើតទំព័រក្លឹប"'];
const LINKED = [...LOCAL, { gitHub: 'create' }, ADD, 'git push -u origin main'];

export const GIT_PUSH_PULL = lesson({
  title: 'ផ្ញើឡើង ទាញចុះ៖ push និង pull',
  slug: 'git-push-pull',
  minutes: 60,
  objectives: [
    'បង្កើត repository ហើយផ្ញើគម្រោងឡើង GitHub។',
    'ប្រើ `git push` និង `git pull` ក្នុងការងារប្រចាំថ្ងៃ។',
    'ចម្លងគម្រោងទៅកុំព្យូទ័រថ្មីដោយ `git clone`។',
  ],
  body: `
## ពាក្យបញ្ជាបួន

${table(
  ['ពាក្យបញ្ជា', 'ទិស', 'ប៉ុន្មានដង?'],
  [
    ['`git remote add origin ...`', 'កត់អាសយដ្ឋាន', 'ម្ដងក្នុងមួយគម្រោង'],
    ['`git push`', 'កុំព្យូទ័រ → GitHub', 'រាល់ថ្ងៃ'],
    ['`git pull`', 'GitHub → កុំព្យូទ័រ', 'រាល់ថ្ងៃ'],
    [
      '`git clone ...`',
      'GitHub → កុំព្យូទ័រ **ថ្មី**',
      'ម្ដងក្នុងមួយកុំព្យូទ័រ',
    ],
  ],
)}

ចាំងាយ៖ **push** = រុញឡើង។ **pull** = ទាញចុះ។

## 1. បង្កើត repository លើ GitHub

1. ចុចសញ្ញា **+** ខាងលើស្ដាំ → **New repository**។
2. **Repository name៖** អក្សរអង់គ្លេសតូច និង \`-\` ដូចជា \`my-website\`។ អក្សរខ្មែរមិនបានទេ។
3. ជ្រើស **Public** ឬ **Private**។
4. **កុំ** ធីក README, .gitignore ឬ license ព្រោះគម្រោងអ្នកមានរួចហើយ។ បើ GitHub សួរពី hash algorithm ទុកតាមដែលមានស្រាប់។
5. ចុច **Create repository**។
6. ចម្លងអាសយដ្ឋានដែលចាប់ផ្ដើមដោយ \`https://\` ហើយបញ្ចប់ដោយ \`.git\`។

## 2. ភ្ជាប់ និងផ្ញើលើកដំបូង

### ឧទាហរណ៍៖ លើកដំបូង

${playGit({
  files: { 'index.html': HOME, 'style.css': STYLE },
  setup: [...LOCAL, { gitHub: 'create' }],
  gitHub: true,
  steps: [
    {
      text: 'សាក `push` ភ្លាមៗ មើលកើតអ្វី៖',
      run: 'git push',
      then: 'Git សួរថា «ផ្ញើទៅណា?»។ វាមិនទាន់ដឹងអាសយដ្ឋានទេ។',
    },
    {
      text: 'ប្រាប់អាសយដ្ឋាន៖',
      run: ADD,
      then: 'ឥឡូវ `origin` ជាឈ្មោះខ្លីនៃអាសយដ្ឋានវែងនោះ។',
    },
    {
      text: 'ពិនិត្យ៖',
      run: 'git remote -v',
      then: 'អាសយដ្ឋានសម្រាប់ទាញ (fetch) និងផ្ញើ (push)។',
    },
    {
      text: 'ផ្ញើលើកដំបូង ជាមួយ `-u`៖',
      run: 'git push -u origin main',
      then: 'រួចរាល់! `-u` ឲ្យ Git ចាំថា `main` ភ្ជាប់ជាមួយ `origin`។ លើកក្រោយ វាយតែ `git push`។',
    },
  ],
})}

លើកុំព្យូទ័រពិត \`git push\` បង្ហាញបន្ទាត់បន្ថែមដូចជា \`Counting objects\`។ នោះគ្រាន់តែប្រាប់ថាកំពុងផ្ញើ។

## ពេល GitHub សួរថាអ្នកជានរណា

លើកដំបូង បង្អួច browser បើកឲ្យចូលគណនី។ ចូល ហើយចុចអនុញ្ញាត។ កុំព្យូទ័រចាំវា លើកក្រោយមិនសួរទៀតទេ។

- **Windows៖** Git មកជាមួយកម្មវិធី Git Credential Manager ដែលធ្វើរឿងនេះ។
- **Mac៖** ងាយបំផុត ប្រើ Terminal ក្នុង Visual Studio Code។ វាសួរថាចង់ចូល GitHub ទេ។

បើ Terminal សួរ \`Password\` កុំវាយលេខសម្ងាត់ GitHub៖ វា **មិនដំណើរការ** ទៀតទេ។ ចូលតាម browser ជំនួស។ លើកុំព្យូទ័រសាលា ឬហាងអ៊ីនធឺណិត ចាំចេញពីគណនីពេលរួច។

## 3. ការងារប្រចាំថ្ងៃ

### ឧទាហរណ៍៖ Commit មិនមែន push

${playGit({
  files: { 'index.html': HOME, 'style.css': STYLE },
  setup: LINKED,
  gitHub: true,
  steps: [
    {
      text: 'ប្ដូរថ្ងៃហ្វឹកហាត់៖',
      write: { 'index.html': HOME.replace('ពុធ', 'សៅរ៍') },
      then: 'ការកែនៅតែក្នុង folder។',
    },
    {
      text: 'រក្សាទុក៖',
      run: 'git commit -am "ប្ដូរថ្ងៃហ្វឹកហាត់"',
      then: 'មើល៖ commit ថ្មីនៅក្នុង ប្រវត្តិ តែ GitHub មិនទាន់មាន។ ស្លាក `origin/main` នៅខាងក្រោយ។',
    },
    {
      text: 'សួរ Git៖',
      run: 'git status',
      then: '`ahead of origin/main by 1 commit` = អ្នកមាន 1 commit ដែល GitHub មិនទាន់មាន។',
    },
    {
      text: 'រុញឡើង៖',
      run: 'git push',
      then: 'ស្លាកទាំងពីរនៅជាមួយគ្នាវិញ។ ឥឡូវមានច្បាប់ចម្លងសុវត្ថិភាព។',
    },
  ],
})}

អ្នកអាច commit ច្រើនដងដោយគ្មានអ៊ីនធឺណិត ហើយ push ម្ដងនៅពេលល្ងាច។

## 4. ទាញការងារពីអ្នកដទៃ

### ឧទាហរណ៍៖ ដារ៉ាជួយ

${playGit({
  files: { 'index.html': HOME, 'style.css': STYLE },
  setup: LINKED,
  gitHub: true,
  preview: true,
  steps: [
    {
      text: 'ដារ៉ា ជាសមាជិកក្លឹប បន្ថែមលេខទំនាក់ទំនងលើ GitHub៖',
      gitHub: {
        write: {
          'index.html': `${HOME}\n<p>សួរព័ត៌មាន៖ បន្ទប់ក្លឹប ម៉ោង 4</p>`,
        },
        message: 'បន្ថែមកន្លែងសួរព័ត៌មាន',
      },
      then: 'GitHub មាន commit ថ្មី តែកុំព្យូទ័ររបស់អ្នកមិនទាន់ដឹង។ មើលគេហទំព័រ៖ មិនទាន់ប្ដូរ។',
    },
    {
      text: 'ទាញចុះមក៖',
      run: 'git pull',
      then: 'Commit ហោះចុះមក ហើយឯកសារប្ដូរ! `Fast-forward` មានន័យថា Git គ្រាន់តែទៅមុខ ដោយគ្មានបញ្ហា។',
    },
    {
      text: 'អ្នកណាធ្វើអ្វី?',
      run: 'git log',
      then: 'ឈ្មោះ Dara នៅលើ commit របស់គេ។',
    },
  ],
})}

**ទម្លាប់ល្អ៖** ចាប់ផ្ដើមការងារដោយ \`git pull\` ហើយបញ្ចប់ដោយ \`git push\`។ វាបញ្ចៀសបញ្ហាភាគច្រើន។

ចង់ **មើល** ថាមានអ្វីថ្មី ដោយមិនប្ដូរឯកសារ? ប្រើ \`git fetch\` រួច \`git status\`។

## 5. កុំព្យូទ័រថ្មី

### ឧទាហរណ៍៖ ចាប់ផ្ដើមពី folder ទទេ

វិធីនេះប្រើបានទាំងជាមួយគម្រោងរបស់អ្នកលើកុំព្យូទ័រថ្មី ទាំងជាមួយគម្រោងរបស់មិត្ត៖

${playGit({
  setup: [
    {
      gitHub: {
        write: { 'index.html': HOME, 'style.css': STYLE },
        message: 'បង្កើតទំព័រក្លឹប',
      },
    },
    {
      gitHub: {
        write: { 'index.html': HOME.replace('ពុធ', 'សៅរ៍') },
        message: 'ប្ដូរថ្ងៃហ្វឹកហាត់',
      },
    },
  ],
  gitHub: true,
  steps: [
    {
      text: 'កុំព្យូទ័រនេះគ្មានអ្វីសោះ។ គម្រោងក្លឹបរបស់ដារ៉ាមាន 2 commit លើ GitHub។ ចម្លងវាទាំងមូល៖',
      run: `git clone ${GITHUB_URL}`,
      then: 'ឯកសារ ប្រវត្តិ និងអាសយដ្ឋាន `origin` មកទាំងអស់។ មិនត្រូវការ `git init` ឬ `git remote add` ទេ។',
    },
    {
      text: 'ពិនិត្យ៖',
      run: 'git status',
      then: '`up to date with origin/main`។ អ្នកអាចចាប់ផ្ដើមធ្វើការភ្លាម!',
    },
  ],
})}

## ហេតុអ្វីកុំ amend ក្រោយ push?

ក្នុងជំពូកទី 1 \`git commit --amend\` **ជំនួស** commit ចាស់ដោយថ្មី។ បើ commit ចាស់នៅលើ GitHub រួចហើយ ប្រវត្តិពីរមិនដូចគ្នា ហើយ GitHub បដិសេធ។ ក្រោយ push ប្រើ \`git revert\` ឬធ្វើ commit ថ្មី។

## កំហុសដែលជួបញឹកញាប់

- **\`remote origin already exists\`** — ភ្ជាប់រួចហើយ។ បើអាសយដ្ឋានខុស ប្រើ \`git remote set-url origin អាសយដ្ឋានថ្មី\`។
- **\`Repository not found\`** — អាសយដ្ឋានខុស ឬចូលគណនីខុស។
- **\`src refspec main does not match any\`** — មិនទាន់មាន commit ឬផ្លូវមេឈ្មោះផ្សេង។ វាយ \`git branch -M main\`។
- **\`rejected ... fetch first\`** — GitHub មានការងារដែលអ្នកមិនទាន់មាន។ \`git pull\` សិន។ ជំពូកទី 4 បង្រៀនពេលទាំងពីរខាងមានការងារថ្មី។
- **\`would be overwritten by merge\`** — អ្នកមានការកែមិនទាន់ commit។ Commit វា រួច pull ម្ដងទៀត។
- **Commit ហើយ តែមិត្តមិនឃើញ** — ភ្លេច \`git push\`។
`,
  task: `
ធ្វើដំណើរទាំងមូល ដោយខ្លួនឯង៖

1. ចាប់ផ្ដើម Git ហើយធ្វើ commit ដំបូង។
2. បង្កើត repository (ប៊ូតុងក្នុងប្រអប់ GitHub)។
3. ភ្ជាប់ និងផ្ញើឡើង។
4. កែ \`index.html\` ធ្វើ commit ហើយផ្ញើម្ដងទៀត។
5. \`git status\` ត្រូវនិយាយថា \`up to date\`។

${playGit({
  files: { 'index.html': HOME, 'style.css': STYLE },
  gitHub: true,
  preview: true,
})}

បើអ្នកមានគណនី GitHub ធ្វើដូចគ្នាជាមួយគេហទំព័ររបស់អ្នក។ មុន push អានបញ្ជី «កុំដាក់» ក្នុងមេរៀនមុនម្ដងទៀត។
`,
  answer: `
${code(
  `
git init
git add .
git commit -m "បង្កើតទំព័រក្លឹប"
${ADD}
git push -u origin main
`,
  'bash',
)}

ក្រោយកែ \`index.html\`៖

${code(
  `
git add .
git commit -m "កែព័ត៌មាន"
git push
git status
`,
  'bash',
)}

មើលវាម្ដងមួយជំហាន៖

${playGit({
  files: { 'index.html': HOME, 'style.css': STYLE },
  gitHub: true,
  preview: true,
  steps: [
    { text: 'ចាប់ផ្ដើម៖', run: 'git init' },
    { text: 'ជ្រើសទាំងអស់៖', run: 'git add .' },
    { text: 'រក្សាទុក៖', run: 'git commit -m "បង្កើតទំព័រក្លឹប"' },
    { text: 'បង្កើតកន្លែងទុក៖', gitHub: 'create' },
    { text: 'ភ្ជាប់៖', run: ADD },
    { text: 'ផ្ញើ៖', run: 'git push -u origin main' },
    {
      text: 'កែ៖',
      write: { 'index.html': HOME.replace('រាល់ថ្ងៃពុធ', 'ពុធ និងសៅរ៍') },
    },
    { text: 'រក្សាទុក៖', run: 'git commit -am "បន្ថែមថ្ងៃសៅរ៍"' },
    { text: 'ផ្ញើម្ដងទៀត៖', run: 'git push' },
    { text: 'ពិនិត្យ៖', run: 'git status' },
  ],
})}
`,
  keyPoints: [
    '`git remote add origin ...` កត់អាសយដ្ឋានម្ដង។',
    '`git push -u origin main` លើកដំបូង រួច `git push`។',
    'Commit រក្សាទុកក្នុងកុំព្យូទ័រ។ Push ផ្ញើទៅ GitHub។',
    'ចាប់ផ្ដើមដោយ `git pull` បញ្ចប់ដោយ `git push`។',
    '`git clone` ចម្លងគម្រោងទៅកុំព្យូទ័រថ្មី។',
  ],
  questions: [
    mc(
      'ពាក្យបញ្ជាណាផ្ញើ commit ទៅ GitHub?',
      [
        ['`git push`', true],
        ['`git pull`', false],
        ['`git commit`', false],
        ['`git add`', false],
      ],
      'Push = រុញឡើង។',
    ),
    mc(
      'មិត្តបានផ្ញើការងារថ្មី។ អ្នកយកវាមកដោយ៖',
      [
        ['`git pull`', true],
        ['`git push`', false],
        ['`git init`', false],
        ['`git remote -v`', false],
      ],
      'Pull = ទាញចុះ។',
    ),
    mc(
      '`git status` និយាយថា `ahead of origin/main by 2 commits`។ មានន័យអ្វី?',
      [
        ['មាន 2 commit មិនទាន់ push', true],
        ['GitHub មាន 2 commit ថ្មី', false],
        ['មានកំហុស 2', false],
        ['មាន 2 ឯកសារបាត់', false],
      ],
      'វាយ `git push` ដើម្បីផ្ញើ។',
    ),
    mc(
      'បង្កើត repository សម្រាប់គម្រោងដែលមានរួច។ គួរធីក «Add README» ទេ?',
      [
        ['ទេ ទុកឲ្យទទេ', true],
        ['ត្រូវតែធីក', false],
        ['ធីកទាំងអស់', false],
        ['មិនសំខាន់ទេ វាដូចគ្នា', false],
      ],
      'បើធីក GitHub មាន commit ដែលអ្នកគ្មាន ហើយ push ដំបូងនឹងត្រូវបដិសេធ។',
    ),
    mc(
      'ទិញកុំព្យូទ័រថ្មី ហើយចង់បានគម្រោងពី GitHub៖',
      [
        ['`git clone អាសយដ្ឋាន`', true],
        ['`git init អាសយដ្ឋាន`', false],
        ['`git push អាសយដ្ឋាន`', false],
        ['`git commit អាសយដ្ឋាន`', false],
      ],
      'វាយកឯកសារ និងប្រវត្តិទាំងអស់។',
    ),
    mc(
      '`-u` ក្នុង `git push -u origin main` ធ្វើអ្វី?',
      [
        ['ឲ្យ Git ចាំ ដូច្នេះលើកក្រោយវាយតែ `git push`', true],
        ['លុបការងារចាស់', false],
        ['ធ្វើឲ្យគម្រោងជា Public', false],
        ['ផ្ញើលឿនជាង', false],
      ],
      '`-u` មកពី upstream។ ប្រើតែម្ដង។',
    ),
    trueFalse(
      'ក្រោយ `git commit` មិត្តអាចឃើញការងាររបស់អ្នកលើ GitHub ភ្លាម។',
      false,
      'ត្រូវ `git push` សិន។',
    ),
    trueFalse(
      'អាចធ្វើ commit ច្រើន ហើយ push ម្ដង។',
      true,
      'Commit មិនត្រូវការអ៊ីនធឺណិតទេ។',
    ),
    trueFalse(
      'វាយលេខសម្ងាត់ GitHub ក្នុង Terminal ជាវិធីចូលត្រឹមត្រូវ។',
      false,
      'វាមិនដំណើរការទៀតទេ។ ចូលតាម browser។',
    ),
    fillBlank(
      'បំពេញពាក្យ៖ ចាប់ផ្ដើមការងាររាល់ព្រឹកដោយ `git ____`',
      ['pull'],
      'ដូច្នេះអ្នកចាប់ពីកំណែថ្មីបំផុត។',
    ),
  ],
});
