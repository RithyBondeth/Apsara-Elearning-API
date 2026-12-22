import {
  fillBlank,
  lesson,
  mc,
  playGit,
  table,
  trueFalse,
} from '../helpers.mjs';
import { FILES, HOME, PUSHED, STYLE } from './club.mjs';

const CONTACT = `${HOME}
<h2>ទំនាក់ទំនង</h2>
<p>សួរនៅបន្ទប់លេខ 5 ពេលចេញលេង</p>`;
const CONTACT_FIXED = CONTACT.replace('ពេលចេញលេង', 'ម៉ោង 9 ដល់ 9:30');

const BOOKS = HOME.replace(
  '<p>យើងអានរឿងខ្លី</p>',
  '<p>យើងអានរឿងខ្លី</p>\n<p>សប្ដាហ៍នេះ៖ សុភាទន្សាយ</p>',
);
const ROOM_7 = HOME.replace('លេខ 5', 'លេខ 7');

const BIG_TITLE = HOME.replace('ក្លឹបអាន', 'ក្លឹបអាន សាលាយើង');
const DARA_TITLE = HOME.replace('ក្លឹបអាន', 'ក្លឹបអ្នកស្រឡាញ់សៀវភៅ');
const TASK = [
  ...PUSHED,
  'git switch -c new-title',
  { 'index.html': BIG_TITLE },
  'git commit -am "ចំណងជើងថ្មី"',
  'git push -u origin new-title',
  {
    gitHub: {
      write: { 'index.html': DARA_TITLE },
      message: 'ប្ដូរឈ្មោះក្លឹប',
    },
  },
];

export const GIT_PULL_REQUESTS = lesson({
  title: 'Pull request៖ ស្នើ ពិភាក្សា បញ្ចូល',
  slug: 'git-pull-requests',
  minutes: 65,
  objectives: [
    'ស្នើការកែតាម pull request ហើយទទួលមតិ។',
    'ពិនិត្យការងាររបស់មិត្តដោយគួរសម និងមានប្រយោជន៍។',
    'ដោះស្រាយពេលអ្នក និង GitHub មានការងារថ្មីរៀងៗខ្លួន។',
  ],
  body: `
## «ជួយមើលឲ្យខ្ញុំបន្តិចបានទេ?»

មុនបញ្ជូនសំបុត្រសំខាន់ អ្នកឲ្យមិត្តអានសិន។ **Pull request** (PR) ធ្វើដូចគ្នាជាមួយកូដ៖ «នេះជាសាខារបស់ខ្ញុំ។ សូមមើល ហើយបើយល់ព្រម បញ្ចូលវាទៅ \`main\`»។

ក្រុមការងារស្ទើរតែទាំងអស់លើពិភពលោកធ្វើការបែបនេះ ពីព្រោះ៖

- ភ្នែកពីរគូឃើញកំហុសច្រើនជាងមួយគូ។
- \`main\` ល្អជានិច្ច។
- ការពិភាក្សាត្រូវបានរក្សាទុក ជាមួយមូលហេតុ។

## វដ្ដទាំងមូល

${table(
  ['ជំហាន', 'នៅឯណា?', 'ធ្វើអ្វី?'],
  [
    ['1', 'កុំព្យូទ័រ', '`git switch -c` រួចធ្វើការ និង commit'],
    ['2', 'កុំព្យូទ័រ', '`git push -u origin ឈ្មោះសាខា`'],
    ['3', 'GitHub', 'បើក pull request'],
    ['4', 'GitHub', 'មិត្តផ្ដល់មតិ'],
    ['5', 'កុំព្យូទ័រ', 'កែ commit push ម្ដងទៀត'],
    ['6', 'GitHub', 'Merge pull request'],
    ['7', 'កុំព្យូទ័រ', '`git switch main` និង `git pull`'],
  ],
)}

### ឧទាហរណ៍៖ បន្ថែមផ្នែកទំនាក់ទំនង

អ្នកធ្វើគេហទំព័រក្លឹបជាមួយដារ៉ា៖

${playGit({
  files: FILES,
  setup: PUSHED,
  gitHub: true,
  pulls: true,
  steps: [
    {
      text: 'ចាប់ផ្ដើមសាខាថ្មី៖',
      run: 'git switch -c contact',
    },
    {
      text: 'បន្ថែមផ្នែកទំនាក់ទំនង៖',
      write: { 'index.html': CONTACT },
    },
    {
      text: 'រក្សាទុក៖',
      run: 'git commit -am "បន្ថែមផ្នែកទំនាក់ទំនង"',
    },
    {
      text: 'ផ្ញើ សាខា មិនមែន main៖',
      run: 'git push -u origin contact',
      then: 'GitHub មានសាខាពីរ។ `main` លើ GitHub មិនប្ដូរទេ ដូច្នេះគេហទំព័រដែលផ្សាយក៏មិនប្ដូរ។',
    },
    {
      text: 'ស្នើវា៖',
      gitHub: { open: 'contact', title: 'បន្ថែមផ្នែកទំនាក់ទំនង' },
      then: 'Pull request #1 បើកហើយ! មើលផ្នែក Pull requests៖ វាបង្ហាញបន្ទាត់ដែលនឹងបន្ថែម។',
    },
    {
      text: 'ដារ៉ាអានវា...',
      gitHub: {
        comment: 'ល្អណាស់! តែ «ពេលចេញលេង» ម៉ោងប៉ុន្មាន? អ្នកថ្មីប្រហែលមិនដឹង។',
      },
      then: 'មតិល្អ។ ដារ៉ានិយាយពីការងារ មិនមែនពីអ្នកទេ ហើយប្រាប់មូលហេតុ។',
    },
    {
      text: 'កែតាមមតិ ក្នុងសាខាដដែល៖',
      write: { 'index.html': CONTACT_FIXED },
    },
    { text: 'រក្សាទុក៖', run: 'git commit -am "ប្រាប់ម៉ោងច្បាស់"' },
    {
      text: 'ផ្ញើម្ដងទៀត៖',
      run: 'git push',
      then: 'Pull request ប្ដូរដោយស្វ័យប្រវត្តិ! មិនបាច់បើកថ្មីទេ។',
    },
    { text: 'ដារ៉ាយល់ព្រម...', gitHub: { comment: 'ច្បាស់ហើយ! បញ្ចូលបាន 👍' } },
    {
      text: 'បញ្ចូលទៅ main លើ GitHub៖',
      gitHub: 'merge',
      then: 'ផ្លូវពីរជួបគ្នា លើ GitHub។ តែ `main` ក្នុងកុំព្យូទ័ររបស់អ្នកមិនទាន់ដឹង។',
    },
    { text: 'ត្រឡប់ទៅ main៖', run: 'git switch main' },
    {
      text: 'ហើយទាញចុះមក៖',
      run: 'git pull',
      then: 'ឥឡូវគ្រប់កន្លែងដូចគ្នា។ អ្នកត្រៀមសម្រាប់សាខាបន្ទាប់!',
    },
  ],
})}

## លើ GitHub ពិត

**អញ្ជើញមិត្ត៖** ក្នុង repository ចុច **Settings** → **Collaborators** → **Add people** ហើយវាយឈ្មោះគណនីមិត្ត។ គេទទួលអ៊ីមែល ហើយត្រូវយល់ព្រម។ អញ្ជើញតែមនុស្សដែលអ្នកទុកចិត្ត ព្រោះគេអាចប្ដូរគម្រោង។

**បើក pull request៖**

1. ក្រោយ \`git push\` បើក repository លើ GitHub។
2. ចុច **Compare & pull request** ក្នុងផ្ទាំងពណ៌លឿង។
3. ពិនិត្យ **base:** \`main\` និង **compare:** សាខារបស់អ្នក។
4. សរសេរចំណងជើង និងពិពណ៌នា៖ ប្ដូរអ្វី ហេតុអ្វី និងរបៀបសាក។ រូបមួយជួយច្រើន។
5. ចុច **Create pull request**។

**បញ្ចូល៖** ក្រោយទទួលមតិ ចុច **Merge pull request** រួចបញ្ជាក់។ បន្ទាប់មកអាចលុបសាខាលើ GitHub បាន ព្រោះការងារនៅក្នុង \`main\` ហើយ។

**គម្រោងរបស់អ្នកមិនស្គាល់?** អ្នកមិនអាច push ទៅទីនោះទេ។ ចុច **Fork** ដើម្បីបានច្បាប់ចម្លងរបស់អ្នក កែវា រួចបើក pull request ពីច្បាប់ចម្លងនោះ។ កម្មវិធីល្បីៗជាច្រើនទទួលជំនួយបែបនេះ។

## អ្នកជាអ្នកពិនិត្យ

### ឧទាហរណ៍៖ ដារ៉ាសុំមតិអ្នក

ឥឡូវដារ៉ាបើក pull request។ អានបន្ទាត់ពណ៌បៃតង ហើយសម្រេច៖

${playGit({
  files: FILES,
  setup: [
    ...PUSHED,
    {
      gitHub: {
        write: { 'index.html': BOOKS },
        message: 'បន្ថែមសៀវភៅសប្ដាហ៍នេះ',
        branch: 'book-of-week',
      },
    },
    { gitHub: { open: 'book-of-week', title: 'បន្ថែមសៀវភៅសប្ដាហ៍នេះ' } },
  ],
  gitHub: true,
  pulls: true,
  steps: [
    {
      text: 'ចង់សាកវាលើកុំព្យូទ័រអ្នកមុន? ទាញព័ត៌មានថ្មី៖',
      run: 'git fetch',
      then: 'សាខា `origin/book-of-week` លេចឡើង។ ឯកសាររបស់អ្នកមិនទាន់ប្ដូរ។',
    },
    {
      text: 'ទៅសាខារបស់ដារ៉ា៖',
      run: 'git switch book-of-week',
      then: 'ឥឡូវអ្នកអាចបើកគេហទំព័រ ហើយសាកវា។',
    },
    {
      text: 'ដំណើរការល្អ! ត្រឡប់ទៅ main៖',
      run: 'git switch main',
    },
    { text: 'បញ្ចូលវាលើ GitHub៖', gitHub: 'merge' },
    {
      text: 'ហើយទាញចុះមក៖',
      run: 'git pull',
      then: 'ការងាររបស់ដារ៉ានៅក្នុង main របស់អ្នក។',
    },
  ],
})}

${table(
  ['មតិមិនជួយ', 'មតិល្អ'],
  [
    ['«អាក្រក់»', '«អក្សរពណ៌ប្រផេះពិបាកអាន។ សាកពណ៌ខ្មៅ?»'],
    ['«ហេតុអ្វីអ្នកធ្វើបែបនេះ?!»', '«ខ្ញុំមិនយល់ផ្នែកនេះ។ ពន្យល់បានទេ?»'],
    ['«ល្អ» (មិនបានអាន)', '«ខ្ញុំបានសាកលើទូរស័ព្ទ។ ប៊ូតុងដំណើរការល្អ!»'],
  ],
)}

និយាយពី **កូដ** មិនមែនពី **មនុស្ស**។ ប្រាប់អ្វីដែលល្អផង។ ហើយពេលទទួលមតិ ចាំថាគេជួយការងារ មិនមែនវាយប្រហារអ្នកទេ។

## ពេលទាំងអ្នក ទាំង GitHub មានការងារថ្មី

### ឧទាហរណ៍៖ push ត្រូវបដិសេធ

អ្នក និងដារ៉ាធ្វើការលើ \`main\` ក្នុងពេលតែមួយ៖

${playGit({
  files: FILES,
  setup: [
    ...PUSHED,
    {
      gitHub: {
        write: { 'index.html': ROOM_7 },
        message: 'ប្ដូរបន្ទប់',
      },
    },
    { 'style.css': STYLE.replace('teal', 'crimson') },
    'git commit -am "ប្ដូរពណ៌ចំណងជើង"',
  ],
  gitHub: true,
  steps: [
    {
      text: 'សាកផ្ញើ៖',
      run: 'git push',
      then: '`rejected`៖ GitHub មានការងារដែលអ្នកមិនទាន់មាន។ វាការពារការងាររបស់ដារ៉ា!',
    },
    {
      text: 'ទាញចុះមកសិន៖',
      run: 'git pull',
      then: 'Git សួរថាចង់បញ្ចូលតាមវិធីណា។ វាសួរតែម្ដង។',
    },
    {
      text: 'ជ្រើសវិធីដែលអ្នកចេះហើយ គឺ merge៖',
      run: 'git config --global pull.rebase false',
      then: 'លើកុំព្យូទ័ររបស់អ្នក ធ្វើតែម្ដង។',
    },
    {
      text: 'ទាញម្ដងទៀត៖',
      run: 'git pull --no-edit',
      then: 'បញ្ចូលរួច! បន្ទប់របស់ដារ៉ា និងពណ៌របស់អ្នក នៅជាមួយគ្នា។',
    },
    {
      text: 'ឥឡូវផ្ញើបាន៖',
      run: 'git push',
      then: 'កុំប្រើ `git push --force` ដើម្បីឈ្នះ៖ វាលុបការងាររបស់មិត្ត។',
    },
  ],
})}

បើអ្នកធ្វើការក្នុងសាខាផ្ទាល់ខ្លួនជានិច្ច រឿងនេះកើតតិចណាស់។

## កំហុសដែលជួបញឹកញាប់

- **ធ្វើការលើ \`main\` ផ្ទាល់ក្នុងក្រុម** — បង្កើតសាខាមុនជានិច្ច។
- **Pull request ធំ 50 ឯកសារ** — គ្មាននរណាអានទេ។ មួយ PR មួយរឿង។
- **ពិពណ៌នាទទេ** — អ្នកពិនិត្យមិនដឹងត្រូវមើលអ្វី។
- **ភ្លេច \`git pull\` ក្រោយ merge** — សាខាបន្ទាប់ចាប់ពីកំណែចាស់។
- **\`git push --force\` លើ \`main\`** — អាចលុបការងារគេ។ កុំធ្វើ។
- **យកមតិជារឿងផ្ទាល់ខ្លួន** — សូម្បីអ្នកជំនាញក៏ទទួលមតិរាល់ថ្ងៃ។

## អបអរសាទរ!

អ្នកបញ្ចប់វគ្គនេះហើយ។ អ្នកចេះ៖ រក្សាទុកគ្រប់កំណែ ត្រឡប់ក្រោយដោយសុវត្ថិភាព ផ្សាយគេហទំព័រទៅពិភពលោក និងធ្វើការជាក្រុម។ ទាំងនេះជាជំនាញដែលក្រុមហ៊ុនបច្ចេកវិទ្យាប្រើរាល់ថ្ងៃ។

បន្តទៅមុខ៖ ចាប់ផ្ដើមគម្រោងតូចមួយជាមួយមិត្តម្នាក់។ ម្នាក់បើក pull request ម្នាក់ពិនិត្យ រួចប្ដូរវេន។
`,
  task: `
អ្នកបាន push សាខា \`new-title\` តែក្នុងពេលនោះ ដារ៉ាបានប្ដូរចំណងជើងលើ \`main\` ដែរ។

1. បើក pull request សម្រាប់ \`new-title\` (ប៊ូតុងក្នុងផ្នែក Pull requests)។ វានិយាយអ្វី?
2. លើកុំព្យូទ័រ៖ យក \`main\` ថ្មី រួចបញ្ចូលវា **ទៅក្នុង** សាខា \`new-title\`។
3. សម្រេចចំណងជើង៖ \`ក្លឹបអ្នកស្រឡាញ់សៀវភៅ សាលាយើង\`។
4. បញ្ចប់ push ហើយមើល pull request ម្ដងទៀត។
5. Merge វា រួចទាញ \`main\` ចុះមក។

**ជំនួយ៖** \`git switch main\` → \`git pull\` → \`git switch new-title\` → \`git merge main\`។

${playGit({ files: FILES, setup: TASK, gitHub: true, pulls: true })}
`,
  answer: `
Pull request និយាយថាសាខាជាន់គ្នាជាមួយ \`main\` ដូច្នេះមិនទាន់អាច merge បាន។

${playGit({
  files: FILES,
  setup: TASK,
  gitHub: true,
  pulls: true,
  steps: [
    {
      text: 'បើក pull request៖',
      gitHub: { open: 'new-title', title: 'ចំណងជើងថ្មី' },
      then: 'សារក្រហម៖ ជាន់គ្នាជាមួយ main។',
    },
    { text: 'យក main ថ្មី៖', run: 'git switch main' },
    { text: 'ទាញចុះ៖', run: 'git pull' },
    { text: 'ត្រឡប់ទៅសាខា៖', run: 'git switch new-title' },
    {
      text: 'បញ្ចូល main ទៅក្នុងសាខា៖',
      run: 'git merge main',
      then: 'Conflict នៅក្នុងសាខារបស់អ្នក។ `main` នៅល្អដដែល។',
    },
    {
      text: 'សរសេរចំណងជើងដែលព្រមព្រៀង៖',
      write: {
        'index.html': DARA_TITLE.replace('សៀវភៅ', 'សៀវភៅ សាលាយើង'),
      },
    },
    { text: 'សម្រេចហើយ៖', run: 'git add index.html' },
    { text: 'បញ្ចប់៖', run: 'git commit --no-edit' },
    {
      text: 'ផ្ញើ៖',
      run: 'git push',
      then: 'សារក្រហមបាត់! Pull request អាច merge បានហើយ។',
    },
    { text: 'បញ្ចូល៖', gitHub: 'merge' },
    { text: 'ទៅ main៖', run: 'git switch main' },
    { text: 'ទាញចុះ៖', run: 'git pull' },
  ],
})}

យើងដោះស្រាយ conflict **ក្នុងសាខា** មិនមែនលើ \`main\` ទេ។ ដូច្នេះ បើខុស មានតែសាខាដែលខូច។
`,
  keyPoints: [
    'Pull request = «សូមមើល រួចបញ្ចូលសាខារបស់ខ្ញុំ»។',
    'Push ម្ដងទៀតទៅសាខាដដែល PR ប្ដូរដោយស្វ័យប្រវត្តិ។',
    'ផ្ដល់មតិអំពីកូដ ដោយគួរសម និងមានមូលហេតុ។',
    'ក្រោយ merge៖ `git switch main` និង `git pull`។',
    'Push ត្រូវបដិសេធ? `git pull` សិន។ កុំ `--force`។',
  ],
  questions: [
    mc(
      'Pull request ជាអ្វី?',
      [
        ['ការស្នើសុំឲ្យពិនិត្យ និងបញ្ចូលសាខាមួយ', true],
        ['ពាក្យបញ្ជាទាញឯកសារ', false],
        ['គណនី GitHub', false],
        ['ប្រភេទ conflict', false],
      ],
      'វាជាកន្លែងមើល និងពិភាក្សាមុនបញ្ចូល។',
    ),
    mc(
      'មុនបើក pull request ត្រូវធ្វើអ្វី?',
      [
        ['Push សាខាទៅ GitHub', true],
        ['លុប `main`', false],
        ['Merge លើកុំព្យូទ័រ', false],
        ['បើក GitHub Pages', false],
      ],
      'GitHub ត្រូវមានសាខា ទើបប្រៀបធៀបបាន។',
    ),
    mc(
      'មិត្តសុំឲ្យកែបន្តិចក្នុង PR។ ធ្វើអ្វី?',
      [
        ['កែក្នុងសាខាដដែល commit រួច push', true],
        ['បិទ PR ហើយចាប់ផ្ដើមថ្មី', false],
        ['កែលើ `main` ផ្ទាល់', false],
        ['ប្ដូរឈ្មោះ repository', false],
      ],
      'PR ប្ដូរដោយស្វ័យប្រវត្តិ។',
    ),
    mc(
      'មតិណាមានប្រយោជន៍ជាងគេ?',
      [
        ['«ប៊ូតុងនេះតូចលើទូរស័ព្ទ។ សាកធំជាងនេះ?»', true],
        ['«មិនល្អទេ»', false],
        ['«អ្នកមិនចេះកូដ»', false],
        ['«👍» ដោយមិនបានអាន', false],
      ],
      'វាប្រាប់បញ្ហា មូលហេតុ និងគំនិតដោះស្រាយ។',
    ),
    mc(
      'ក្រោយ merge PR លើ GitHub `main` ក្នុងកុំព្យូទ័រនៅចាស់។ ធ្វើអ្វី?',
      [
        ['`git switch main` រួច `git pull`', true],
        ['`git push --force`', false],
        ['`git init`', false],
        ['គ្មានអ្វី វាប្ដូរដោយខ្លួនឯង', false],
      ],
      'កុំព្យូទ័រត្រូវទាញការងារថ្មី។',
    ),
    mc(
      '`git push` ត្រូវបដិសេធ ព្រោះមិត្តបាន push មុន។ ជំហានល្អ?',
      [
        ['`git pull` បញ្ចូលគ្នា រួច push', true],
        ['`git push --force`', false],
        ['លុប repository', false],
        ['បង្កើតគណនីថ្មី', false],
      ],
      '`--force` អាចលុបការងាររបស់មិត្ត។',
    ),
    trueFalse(
      'Push សាខាថ្មី ធ្វើឲ្យគេហទំព័រដែលផ្សាយពី `main` ប្ដូរភ្លាម។',
      false,
      'គេហទំព័រប្ដូរតែពេលសាខាចូលក្នុង `main`។',
    ),
    trueFalse(
      'Pull request មួយគួរមានរឿងតែមួយ។',
      true,
      'ងាយអាន ងាយពិនិត្យ ងាយត្រឡប់។',
    ),
    trueFalse(
      'គួរអញ្ជើញមនុស្សចម្លែកជា collaborator ដើម្បីបានជំនួយលឿន។',
      false,
      'គេអាចប្ដូរគម្រោង។ អញ្ជើញតែមនុស្សដែលទុកចិត្ត។',
    ),
    fillBlank(
      'ចង់កែគម្រោងដែលអ្នកមិនមានសិទ្ធិ push។ ចុចប៊ូតុង `____` ដើម្បីបានច្បាប់ចម្លង',
      ['Fork', 'fork'],
      'រួចបើក pull request ពីច្បាប់ចម្លងនោះ។',
    ),
  ],
});
