import {
  code,
  fillBlank,
  lesson,
  mc,
  playGit,
  table,
  trueFalse,
} from '../helpers.mjs';
import { COMMITTED, FILES, HOME, NEW_LOOK, STYLE } from './club.mjs';

const ROOM_7 = HOME.replace('លេខ 5', 'លេខ 7');
const LIBRARY = HOME.replace('បន្ទប់លេខ 5', 'បណ្ណាល័យសាលា');

const CLASH = [
  ...COMMITTED,
  'git switch -c library',
  { 'index.html': LIBRARY },
  'git commit -am "ជួបនៅបណ្ណាល័យ"',
  'git switch main',
  { 'index.html': ROOM_7 },
  'git commit -am "ប្ដូរទៅបន្ទប់លេខ 7"',
];

const SUNDAY = HOME.replace('ថ្ងៃសៅរ៍', 'ថ្ងៃអាទិត្យ');
const FRIDAY = HOME.replace('ថ្ងៃសៅរ៍', 'ថ្ងៃសុក្រ').replace(
  'រឿងខ្លី',
  'រឿងខ្លី និងកំណាព្យ',
);
const TASK = [
  ...COMMITTED,
  'git switch -c friday',
  { 'index.html': FRIDAY, 'style.css': STYLE.replace('teal', 'crimson') },
  'git commit -am "ជួបថ្ងៃសុក្រ និងពណ៌ថ្មី"',
  'git switch main',
  { 'index.html': SUNDAY },
  'git commit -am "ជួបថ្ងៃអាទិត្យ"',
];

export const GIT_BRANCHES = lesson({
  title: 'សាខា៖ សាកគំនិតដោយមិនខូចអ្វី',
  slug: 'git-branches',
  minutes: 65,
  objectives: [
    'បង្កើតសាខា និងប្ដូរទៅមករវាងសាខា។',
    'បញ្ចូលសាខាត្រឡប់ទៅ `main` វិញ។',
    'ដោះស្រាយពេលការងារពីរជាន់គ្នា (conflict)។',
  ],
  body: `
## ពិភពលោកពីរក្នុង folder តែមួយ

អ្នកចង់ប្ដូររូបរាងគេហទំព័រទាំងមូល។ វាត្រូវការមួយសប្ដាហ៍ ហើយប្រហែលមិនស្អាតទេ។ ក្នុងពេលនោះ គេហទំព័រចាស់ត្រូវនៅដំណើរការ។

**សាខា** (branch) ដោះស្រាយវា។ គិតពីមែកឈើ៖ វាបែកចេញពីដើម លូតលាស់ដោយខ្លួនឯង ហើយក្នុង Git វាអាច **ចូលរួមជាមួយដើមវិញ**។ ដើមមេហៅថា \`main\`។

${table(
  ['ពាក្យបញ្ជា', 'ធ្វើអ្វី?'],
  [
    ['`git branch`', 'មើលសាខាទាំងអស់។ `*` ជាសាខាដែលអ្នកកំពុងនៅ'],
    ['`git switch -c new-look`', 'បង្កើតសាខា ហើយទៅវា (`-c` = create)'],
    ['`git switch main`', 'ទៅសាខាដែលមានរួច'],
    ['`git merge new-look`', 'បញ្ចូលសាខានោះ មកកន្លែងដែលអ្នកកំពុងនៅ'],
    ['`git branch -d new-look`', 'លុបឈ្មោះសាខា ក្រោយបញ្ចូលរួច'],
  ],
)}

## មើលសាខាលូត

### ឧទាហរណ៍៖ រូបរាងថ្មី

មើល **ពីរកន្លែង**៖ រូបក្នុងប្រអប់ប្រវត្តិ និងគេហទំព័រ៖

${playGit({
  files: FILES,
  setup: COMMITTED,
  preview: true,
  steps: [
    {
      text: 'បង្កើតសាខាសម្រាប់គំនិតថ្មី៖',
      run: 'git switch -c new-look',
      then: 'គ្មានអ្វីប្ដូរក្នុង folder ទេ។ តែស្លាក `HEAD` ឥឡូវនៅលើ `new-look`៖ commit បន្ទាប់នឹងទៅទីនោះ។',
    },
    {
      text: 'សាកពណ៌ថ្មីទាំងអស់៖',
      write: { 'style.css': NEW_LOOK },
      then: 'គេហទំព័រប្ដូរមុខ!',
    },
    {
      text: 'រក្សាទុកក្នុងសាខា៖',
      run: 'git commit -am "រូបរាងថ្មី"',
      then: 'មើលរូប៖ ចំណុចពណ៌ទឹកក្រូចបែកចេញពី `main`។',
    },
    {
      text: 'មិត្តសុំមើលគេហទំព័រចាស់។ ត្រឡប់ទៅ `main`៖',
      run: 'git switch main',
      then: 'គេហទំព័រចាស់ត្រឡប់មកវិញភ្លាម! ការងារថ្មីមិនបាត់ទេ វានៅក្នុងសាខា។',
    },
    {
      text: 'គ្រប់គ្នាចូលចិត្តរូបរាងថ្មី។ បញ្ចូលវាមក `main`៖',
      run: 'git merge new-look',
      then: '`Fast-forward`៖ `main` គ្រាន់តែរំកិលទៅមុខ ព្រោះគ្មានអ្វីថ្មីនៅ `main`។',
    },
    {
      text: 'សាខាបំពេញការងាររួច។ លុបឈ្មោះវា៖',
      run: 'git branch -d new-look',
      then: 'តែឈ្មោះទេដែលបាត់។ Commit នៅក្នុង `main` ដដែល។',
    },
  ],
})}

ហើយបើគ្មាននរណាចូលចិត្ត? គ្រាន់តែ \`git switch main\` ហើយបន្ត។ គំនិតនោះមិនបានប៉ះ \`main\` សោះ។

## ពេលទាំងពីរខាងដើរទៅមុខ

### ឧទាហរណ៍៖ បែក រួចជួប

ពេលអ្នកកំពុងធ្វើរូបរាងថ្មី លេខបន្ទប់ប្ដូរ ហើយត្រូវកែលើ \`main\` ភ្លាម៖

${playGit({
  files: FILES,
  setup: [
    ...COMMITTED,
    'git switch -c new-look',
    { 'style.css': NEW_LOOK },
    'git commit -am "រូបរាងថ្មី"',
    'git switch main',
  ],
  preview: true,
  steps: [
    {
      text: 'កែលេខបន្ទប់លើ `main`៖',
      write: { 'index.html': ROOM_7 },
    },
    {
      text: 'រក្សាទុក៖',
      run: 'git commit -am "ប្ដូរបន្ទប់"',
      then: 'ឥឡូវផ្លូវពីរ ដើរដាច់ពីគ្នា។ `main` មានបន្ទប់ថ្មី។ `new-look` មានពណ៌ថ្មី។',
    },
    {
      text: 'បញ្ចូលគ្នា៖',
      run: 'git merge new-look --no-edit',
      then: 'ផ្លូវពីរជួបគ្នា! Git បង្កើត merge commit ដែលមាន មេពីរ។ គេហទំព័រមាន ទាំង បន្ទប់ថ្មី ទាំង ពណ៌ថ្មី។',
    },
  ],
})}

Git បញ្ចូលដោយខ្លួនឯង ព្រោះការកែនៅ **កន្លែងផ្សេងគ្នា**។ \`--no-edit\` ប្រើសារដែល Git ត្រៀមឲ្យ។

## ពេលជាន់គ្នា៖ conflict

ចុះបើទាំងពីរខាងកែ **បន្ទាត់ដដែល**? មួយថា «បន្ទប់លេខ 7» មួយថា «បណ្ណាល័យ»។ Git មិនទាយទេ។ វាឈប់ ហើយ **សួរអ្នក**។

Conflict មិនមែនជាកំហុសទេ។ វាជាសំណួរ។

### ឧទាហរណ៍៖ ជួបគ្នានៅឯណា?

${playGit({
  files: FILES,
  setup: CLASH,
  preview: true,
  steps: [
    {
      text: 'សាខា `library` និង `main` បានកែបន្ទាត់ដដែល។ សាកបញ្ចូល៖',
      run: 'git merge library',
      then: 'Git ឈប់៖ `CONFLICT`។ ឯកសារមានស្លាក «ជាន់គ្នា» ហើយកំណែទាំងពីរបង្ហាញក្បែរគ្នាខាងក្រោម។',
    },
    {
      text: 'សួរថាត្រូវធ្វើអ្វី៖',
      run: 'git status',
      then: 'Git ប្រាប់ជំហាន៖ កែឯកសារ រួច `git add` រួច `git commit`។ ឬ `git merge --abort` ដើម្បីបោះបង់។',
    },
    {
      text: 'អ្នកសួរគ្រូ ហើយចម្លើយគឺ បណ្ណាល័យ។ អ្នកអាចចុច «ទុកមួយនេះ» ក្នុងប្រអប់ពណ៌ទឹកក្រូច ឬឲ្យជំហាននេះធ្វើជំនួស៖',
      write: { 'index.html': LIBRARY },
      then: 'សញ្ញា `<<<<<<<`, `=======` និង `>>>>>>>` បាត់អស់។ ឯកសារធម្មតាវិញ។',
    },
    {
      text: 'ប្រាប់ Git ថាសម្រេចហើយ៖',
      run: 'git add index.html',
    },
    {
      text: 'បញ្ចប់ការបញ្ចូល៖',
      run: 'git commit --no-edit',
      then: 'រួចរាល់! ផ្លូវពីរជួបគ្នា ហើយប្រវត្តិចាំថាមានអ្វីកើតឡើង។',
    },
  ],
})}

## អានសញ្ញា conflict

ក្នុងឯកសារពិត អ្នកឃើញ៖

${code(
  `
<<<<<<< HEAD
<p>បន្ទប់លេខ 7</p>
=======
<p>បណ្ណាល័យសាលា</p>
>>>>>>> library
`,
  'html',
)}

${table(
  ['ផ្នែក', 'ន័យ'],
  [
    ['ក្រោម `<<<<<<< HEAD`', 'កំណែនៅសាខាដែលអ្នកកំពុងនៅ'],
    ['`=======`', 'បន្ទាត់ខណ្ឌ'],
    ['លើ `>>>>>>> library`', 'កំណែពីសាខាដែលកំពុងបញ្ចូល'],
  ],
)}

អ្នកអាចទុកមួយ ទុកទាំងពីរ ឬសរសេរថ្មី។ អ្វីដែលសំខាន់៖ **លុបសញ្ញាទាំងបីបន្ទាត់**។ Visual Studio Code បង្ហាញប៊ូតុង **Accept Current**, **Accept Incoming** និង **Accept Both** ដូចក្នុងកន្លែងសាក។

ភ័យ? \`git merge --abort\` យកអ្វីៗត្រឡប់ទៅមុនពេល merge។

## ធ្វើឲ្យ conflict កើតតិច

- សាខា **តូច** ហើយ **ខ្លី**៖ មួយសាខា មួយគំនិត ប៉ុន្មានថ្ងៃ។
- \`git pull\` និង merge ញឹកញាប់ កុំទុកមួយខែ។
- ប្រាប់មិត្តថាអ្នកកំពុងកែឯកសារណា។

## ឈ្មោះសាខាល្អ

ខ្លី អក្សរអង់គ្លេសតូច ប្រើ \`-\`៖ \`contact-form\`, \`fix-menu\`, \`dark-mode\`។ មិនមែន \`test2\` ឬ \`my branch\`។

## កំហុសដែលជួបញឹកញាប់

- **Commit ក្នុងសាខាខុស** — មើល \`git status\` ឬឈ្មោះក្នុងវង់ក្រចករបស់ Terminal មុន commit។
- **Merge ខុសទិស** — ទៅសាខាដែល **ទទួល** សិន (\`git switch main\`) រួច \`git merge\` សាខាផ្សេង។
- **Commit ទាំងសញ្ញា \`<<<<<<<\`** — ទំព័របង្ហាញសញ្ញាចម្លែក។ ស្វែងរក \`<<<<<<<\` មុន \`git add\`។
- **\`Your local changes would be overwritten\`** — commit ការងារសិន មុនប្ដូរសាខា។
- **ខ្លាច conflict រហូតមិនប្រើសាខា** — សាកវាក្នុងកន្លែងសាកនេះបីបួនដង ហើយវាក្លាយជារឿងធម្មតា។
`,
  task: `
សាខា \`friday\` និង \`main\` មិនយល់ស្របគ្នាអំពីថ្ងៃជួប។ សាខា \`friday\` ក៏មានពណ៌ថ្មី និងកំណាព្យដែរ។

1. មើលសាខាទាំងអស់ ហើយប្ដូរទៅ \`friday\` ដើម្បីមើលវា រួចត្រឡប់មក \`main\`។
2. បញ្ចូល \`friday\` មក \`main\`។
3. ក្លឹបសម្រេចថា **ជួបទាំងថ្ងៃសុក្រ និងអាទិត្យ**។ សរសេរបន្ទាត់តែមួយដែលនិយាយដូច្នេះ ហើយលុបសញ្ញាទាំងអស់។
4. បញ្ចប់ការបញ្ចូល រួចលុបឈ្មោះសាខា \`friday\`។

${playGit({ files: FILES, setup: TASK, preview: true })}

ពិនិត្យ៖ គេហទំព័រត្រូវមានថ្ងៃទាំងពីរ កំណាព្យ និងចំណងជើងពណ៌ក្រហម។
`,
  answer: `
${playGit({
  files: FILES,
  setup: TASK,
  preview: true,
  steps: [
    { text: 'សាខាទាំងអស់៖', run: 'git branch' },
    { text: 'មើល `friday`៖', run: 'git switch friday' },
    { text: 'ត្រឡប់មកវិញ៖', run: 'git switch main' },
    {
      text: 'បញ្ចូល៖',
      run: 'git merge friday',
      then: 'តែថ្ងៃជួបទេដែលជាន់គ្នា។ ពណ៌ និងកំណាព្យ Git បញ្ចូលដោយខ្លួនឯងរួចហើយ។',
    },
    {
      text: 'សរសេរចម្លើយដែលសមទាំងពីរ៖',
      write: {
        'index.html': FRIDAY.replace('ថ្ងៃសុក្រ', 'ថ្ងៃសុក្រ និងអាទិត្យ'),
      },
    },
    { text: 'ប្រាប់ថាសម្រេចហើយ៖', run: 'git add index.html' },
    { text: 'បញ្ចប់៖', run: 'git commit --no-edit' },
    { text: 'លុបឈ្មោះសាខា៖', run: 'git branch -d friday' },
  ],
})}

សង្កេត៖ ចម្លើយល្អបំផុតមិនមែនជា «ខាងអ្នក» ឬ «ខាងគេ» ទេ។ ជួនកាលត្រូវសរសេរថ្មី។ នេះជាមូលហេតុដែល Git សួរមនុស្ស។
`,
  keyPoints: [
    'សាខាឲ្យអ្នកសាកគំនិត ដោយ `main` នៅល្អដដែល។',
    '`git switch -c ឈ្មោះ` បង្កើត និងប្ដូរទៅ។',
    'ទៅសាខាដែលទទួលសិន រួច `git merge`។',
    'Conflict = Git សួរថាទុកមួយណា។',
    'ដោះស្រាយ → `git add` → `git commit`។ ឬ `git merge --abort`។',
  ],
  questions: [
    mc(
      'ពាក្យបញ្ជាណាបង្កើតសាខា `dark-mode` ហើយទៅវា?',
      [
        ['`git switch -c dark-mode`', true],
        ['`git switch dark-mode`', false],
        ['`git merge dark-mode`', false],
        ['`git branch -d dark-mode`', false],
      ],
      '`-c` មកពី create។',
    ),
    mc(
      'អ្នកនៅ `main` ហើយចង់បញ្ចូលការងារពី `menu`។ វាយអ្វី?',
      [
        ['`git merge menu`', true],
        ['`git merge main`', false],
        ['`git switch menu`', false],
        ['`git push menu`', false],
      ],
      'អ្នកនៅកន្លែងទទួល ហើយប្រាប់ឈ្មោះសាខាដែលយកមក។',
    ),
    mc(
      'Conflict កើតពេលណា?',
      [
        ['ទាំងពីរសាខាកែបន្ទាត់ដដែលខុសគ្នា', true],
        ['មានសាខាពីរ', false],
        ['ភ្លេច `git push`', false],
        ['ឯកសារធំពេក', false],
      ],
      'បើកែកន្លែងផ្សេងគ្នា Git បញ្ចូលដោយខ្លួនឯង។',
    ),
    mc(
      'អ្វីនៅរវាង `<<<<<<< HEAD` និង `=======`?',
      [
        ['កំណែនៅសាខាដែលអ្នកកំពុងនៅ', true],
        ['កំណែពីសាខាដែលកំពុងបញ្ចូល', false],
        ['សារ commit', false],
        ['កំហុសក្នុងកូដ', false],
      ],
      'ក្រោម `=======` ជាកំណែពីសាខាម្ខាងទៀត។',
    ),
    mc(
      'ដោះស្រាយ conflict ក្នុងឯកសាររួច។ បន្ទាប់?',
      [
        ['`git add` រួច `git commit`', true],
        ['`git init`', false],
        ['`git merge` ម្ដងទៀត', false],
        ['លុប folder `.git`', false],
      ],
      '`git add` ប្រាប់ថាសម្រេចហើយ។',
    ),
    mc(
      'កំពុង merge ហើយចង់បោះបង់ទៅដូចមុន៖',
      [
        ['`git merge --abort`', true],
        ['`git branch -d main`', false],
        ['`git commit --amend`', false],
        ['`git push`', false],
      ],
      'អ្វីៗត្រឡប់ទៅមុនពេល merge។',
    ),
    trueFalse(
      'ប្ដូរទៅ `main` ធ្វើឲ្យ commit ក្នុងសាខាផ្សេងបាត់។',
      false,
      'វានៅក្នុងសាខានោះ។ ប្ដូរទៅវិញ ហើយអ្នកឃើញវា។',
    ),
    trueFalse(
      '`git branch -d` ក្រោយ merge លុបតែឈ្មោះសាខា មិនលុបការងារទេ។',
      true,
      'Commit នៅក្នុង `main` រួចហើយ។',
    ),
    trueFalse(
      'អាចទុកសញ្ញា `<<<<<<<` ក្នុង HTML ព្រោះ browser មិនបង្ហាញវា។',
      false,
      'វាបង្ហាញលើទំព័រ។ លុបសញ្ញាទាំងបីបន្ទាត់។',
    ),
    fillBlank(
      'បំពេញពាក្យដើម្បីត្រឡប់ទៅសាខាមេ៖ `git ______ main`',
      ['switch', 'checkout'],
      '`git switch` ប្ដូរសាខា។ `git checkout` ជាវិធីចាស់ដែលនៅដំណើរការ។',
    ),
  ],
});
