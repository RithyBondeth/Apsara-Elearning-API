import {
  code,
  fillBlank,
  lesson,
  mc,
  playGit,
  table,
  terminal,
  trueFalse,
} from '../helpers.mjs';

const HOME = '<h1>ហាងកាហ្វេភូមិ</h1>\n<p>បើករាល់ថ្ងៃ ពីម៉ោង 7។</p>';
const STYLE = 'h1 {\n  color: teal;\n}';

export const GIT_FIRST_COMMIT = lesson({
  title: 'Commit ដំបូង៖ add និង commit',
  slug: 'git-first-commit',
  minutes: 50,
  objectives: [
    'ចាប់ផ្ដើម Git ក្នុង folder មួយដោយ `git init`។',
    'ជ្រើសឯកសារដោយ `git add` ហើយរក្សាទុកដោយ `git commit`។',
    'សរសេរសារ commit ដែលមានប្រយោជន៍។',
  ],
  body: `
## បីកន្លែងដែលត្រូវចាំ

គិតពីថតរូបថ្នាក់រៀន៖

1. សិស្សនៅពាសពេញទីធ្លា → **Folder ការងារ**
2. អ្នកហៅអ្នកដែលត្រូវថត ឲ្យឈរលើឆាក → **កន្លែងត្រៀម** (staging area)
3. ចុចកាមេរ៉ា → រូបចូល **ប្រវត្តិ** (commit)

${table(
  ['ពាក្យបញ្ជា', 'ធ្វើអ្វី?', 'ដូចជា'],
  [
    ['`git init`', 'ចាប់ផ្ដើម Git ក្នុង folder', 'ទិញកាមេរ៉ា'],
    ['`git status`', 'មើលស្ថានភាព', 'មើលជុំវិញ'],
    ['`git add ឯកសារ`', 'ដាក់លើឆាក', 'ហៅឡើងឆាក'],
    ['`git commit -m "សារ"`', 'រក្សាទុក', 'ចុចថត'],
  ],
)}

## មើលវាធ្វើការ

ចុចប៊ូតុងក្នុងផ្នែកជំហាន ម្ដងមួយៗ ហើយមើលឯកសារ **ហោះ** ពីកន្លែងមួយទៅកន្លែងមួយ៖

### ឧទាហរណ៍៖ ដំណើររបស់ឯកសារមួយ

${playGit({
  files: { 'index.html': HOME },
  preview: true,
  steps: [
    {
      text: 'នេះជា folder ធម្មតា។ កន្លែងត្រៀម និងប្រវត្តិមិនទាន់មានទេ។ ចាប់ផ្ដើម Git៖',
      run: 'git init',
      then: 'កន្លែងពីរទៀតបើកហើយ! `index.html` មានស្លាក «ថ្មី» ព្រោះ Git មិនធ្លាប់ស្គាល់វា។',
    },
    {
      text: 'សួរ Git ថាឥឡូវមានអ្វីខ្លះ៖',
      run: 'git status',
      then: 'អានក្នុង Terminal៖ `Untracked files` មានន័យថាឯកសារដែល Git មិនទាន់តាមដាន។ វាថែមទាំងប្រាប់ថាត្រូវវាយអ្វីបន្ទាប់!',
    },
    {
      text: 'ហៅឯកសារឡើងឆាក៖',
      run: 'git add index.html',
      then: 'ឯកសារហោះទៅកន្លែងត្រៀម។ វានៅក្នុង folder ដដែល៖ នេះជាច្បាប់ចម្លង។ មិនទាន់រក្សាទុកក្នុងប្រវត្តិទេ។',
    },
    {
      text: 'ចុចថត ជាមួយសារខ្លីមួយ៖',
      run: 'git commit -m "បង្កើតទំព័រដើម"',
      then: 'Commit ដំបូងរបស់អ្នក! កន្លែងត្រៀមទទេវិញ ហើយឯកសារមានស្លាក «រក្សាទុករួច»។',
    },
    {
      text: 'សួរម្ដងទៀត៖',
      run: 'git status',
      then: '`nothing to commit, working tree clean` មានន័យថា «អ្វីៗរក្សាទុករួចហើយ»។ នេះជាសារដ៏ល្អដែលគួរឃើញ មុនបិទកុំព្យូទ័រ។',
    },
  ],
})}

## ហេតុអ្វីត្រូវមានកន្លែងត្រៀម?

ព្រោះអ្នកអាច **ជ្រើស** អ្វីចូលក្នុងរូបនីមួយៗ។ ឧបមាថាអ្នកបានកែម៉ោងបើកហាង **និង** ពណ៌ ក្នុងពេលតែមួយ។ វាជារឿងពីរ ដូច្នេះគួរមាន commit ពីរ៖

### ឧទាហរណ៍៖ រឿងពីរ commit ពីរ

${playGit({
  files: { 'index.html': HOME, 'style.css': STYLE },
  setup: [
    'git init',
    'git add .',
    'git commit -m "បង្កើតគេហទំព័រហាង"',
    {
      'index.html': HOME.replace('ម៉ោង 7', 'ម៉ោង 6'),
      'style.css': STYLE.replace('teal', 'brown'),
    },
  ],
  preview: true,
  steps: [
    {
      text: 'ឯកសារពីរមានស្លាក «បានកែ»។ យកតែម៉ោងបើកហាងសិន៖',
      run: 'git add index.html',
      then: 'មានតែ `index.html` លើឆាក។ `style.css` រង់ចាំ។',
    },
    {
      text: 'រក្សាទុករឿងទីមួយ៖',
      run: 'git commit -m "បើកហាងម៉ោង 6"',
      then: '`style.css` នៅតែមានស្លាក «បានកែ»។ វាមិនបានចូល commit នេះទេ។',
    },
    {
      text: 'ឥឡូវរឿងទីពីរ។ សញ្ញា `.` មានន័យថា «អ្វីៗទាំងអស់ដែលប្ដូរ»៖',
      run: 'git add .',
      then: 'នៅសល់តែ `style.css` ដូច្នេះមានតែវាឡើងឆាក។',
    },
    {
      text: 'រក្សាទុក៖',
      run: 'git commit -m "ប្ដូរពណ៌ចំណងជើង"',
      then: 'ប្រវត្តិច្បាស់លាស់៖ មួយ commit មួយរឿង។ ចុចលើ commit នីមួយៗ ដើម្បីមើលអ្វីប្ដូរ។',
    },
  ],
})}

## សារល្អ និងសារមិនល្អ

${table(
  ['មិនល្អ', 'ល្អ'],
  [
    ['`"កែ"`', '`"កែម៉ោងបើកហាង"`'],
    ['`"asdf"`', '`"បន្ថែមទម្រង់ទំនាក់ទំនង"`'],
    ['`"កែច្រើនកន្លែង"`', 'បំបែកជា commit ច្រើន'],
  ],
)}

បំពេញប្រយោគនេះក្នុងចិត្ត៖ «Commit នេះនឹង **...**»។ បើត្រូវសរសេរពាក្យ «ហើយ» ប្រហែលវាគួរជា commit ពីរ។ សារសរសេរជាភាសាខ្មែរ ឬអង់គ្លេសក៏បាន។

## ឯកសារដែលមិនគួររក្សាទុក

លេខសម្ងាត់ កំណត់ត្រាផ្ទាល់ខ្លួន និងឯកសារបណ្ដោះអាសន្ន មិនគួរចូល Git ទេ។ សរសេរឈ្មោះវាក្នុងឯកសារ \`.gitignore\`៖

### ឧទាហរណ៍៖ ប្រាប់ Git កុំរាប់

${playGit({
  files: {
    'index.html': HOME,
    'private.txt': 'កំណត់ត្រាផ្ទាល់ខ្លួន',
  },
  setup: ['git init'],
  steps: [
    {
      text: 'ឯកសារទាំងពីរមានស្លាក «ថ្មី»។ បើវាយ `git add .` ឥឡូវ ទាំងពីរនឹងចូល! បង្កើត `.gitignore` សិន៖',
      write: { '.gitignore': 'private.txt' },
      then: 'ស្លាកប្ដូរទៅ «មិនរាប់»។ Git ធ្វើដូចមិនឃើញវា។',
    },
    {
      text: 'ឥឡូវបន្ថែមទាំងអស់ដោយសុវត្ថិភាព៖',
      run: 'git add .',
      then: 'ឯកសារសម្ងាត់មិនឡើងឆាកទេ។',
    },
    {
      text: 'រក្សាទុក៖',
      run: 'git commit -m "ចាប់ផ្ដើមគម្រោង"',
      then: 'ធ្វើ `.gitignore` មុន commit ដំបូង។ អ្វីដែលចូលប្រវត្តិហើយ ពិបាកយកចេញ។',
    },
  ],
})}

## លើកុំព្យូទ័ររបស់អ្នក

ក្នុង Visual Studio Code បើក folder គេហទំព័រ រួច **Terminal → New Terminal**។ Terminal បើកក្នុង folder នោះស្រាប់៖

${terminal(`
git init
git add .
git commit -m "បង្កើតគេហទំព័រ"
`)}

\`git init\` បង្កើត folder លាក់មួយឈ្មោះ \`.git\`។ នោះជាកន្លែងដែលប្រវត្តិទាំងអស់រស់នៅ។ **កុំលុប ឬកែវា**។

បើ Git និយាយថា \`Author identity unknown\` ត្រឡប់ទៅមេរៀនទី 1 ហើយវាយ \`git config\`។

## កំហុសដែលជួបញឹកញាប់

- **\`nothing added to commit\`** — ភ្លេច \`git add\`។ កាមេរ៉ាថត តែគ្មាននរណាលើឆាក។
- **\`not a git repository\`** — Terminal នៅក្នុង folder ខុស ឬភ្លេច \`git init\`។
- **\`git init\` ក្នុង Desktop ឬ Documents** — Git តាមដានអ្វីៗទាំងអស់! ធ្វើវាតែក្នុង folder គម្រោង។
- **ភ្លេច \`-m\`** — កម្មវិធីសរសេរអត្ថបទចម្លែកបើក។ បើជា Vim ចុច \`Esc\` វាយ \`:q!\` រួច \`Enter\`។
- **កែឯកសារក្រោយ \`git add\`** — ការកែថ្មីមិនទាន់លើឆាកទេ។ \`git add\` ម្ដងទៀត។
`,
  task: `
ដល់វេនអ្នក ដោយគ្មានជំហានណែនាំ។ វាយពាក្យបញ្ជាក្នុង Terminal ខាងក្រោម (ឬចុចពាក្យបញ្ជាខ្លីៗ)៖

1. ចាប់ផ្ដើម Git។
2. Commit ទីមួយមានតែ \`index.html\`។
3. Commit ទីពីរមាន \`style.css\`។
4. ចុចលើ \`index.html\` កែចំណងជើង រួចធ្វើ commit ទីបី។
5. \`git status\` ត្រូវនិយាយថា \`working tree clean\`។

${playGit({
  files: { 'index.html': HOME, 'style.css': STYLE },
  preview: true,
})}

បើមានកុំព្យូទ័រ ធ្វើដូចគ្នាជាមួយគេហទំព័ររបស់អ្នក។
`,
  answer: `
${code(
  `
git init
git add index.html
git commit -m "បង្កើតទំព័រដើម"
git add style.css
git commit -m "បន្ថែមពណ៌"
`,
  'bash',
)}

បន្ទាប់ពីកែចំណងជើង៖

${code(
  `
git add index.html
git commit -m "ប្ដូរចំណងជើង"
git status
`,
  'bash',
)}

មើលវាម្ដងមួយជំហាន៖

${playGit({
  files: { 'index.html': HOME, 'style.css': STYLE },
  preview: true,
  steps: [
    { text: 'ចាប់ផ្ដើម៖', run: 'git init' },
    { text: 'ឯកសារទីមួយ៖', run: 'git add index.html' },
    { text: 'រក្សាទុក៖', run: 'git commit -m "បង្កើតទំព័រដើម"' },
    { text: 'ឯកសារទីពីរ៖', run: 'git add style.css' },
    { text: 'រក្សាទុក៖', run: 'git commit -m "បន្ថែមពណ៌"' },
    {
      text: 'កែចំណងជើង៖',
      write: { 'index.html': HOME.replace('ភូមិ', 'ភូមិយើង') },
    },
    { text: 'ដាក់លើឆាកម្ដងទៀត៖', run: 'git add index.html' },
    { text: 'រក្សាទុក៖', run: 'git commit -m "ប្ដូរចំណងជើង"' },
    { text: 'ពិនិត្យ៖', run: 'git status' },
  ],
})}
`,
  keyPoints: [
    'បីកន្លែង៖ folder ការងារ → កន្លែងត្រៀម → ប្រវត្តិ។',
    '`git add` ជ្រើស។ `git commit -m "សារ"` រក្សាទុក។',
    '`git status` ប្រាប់ថានៅឯណា និងត្រូវធ្វើអ្វីបន្ទាប់។',
    'មួយ commit មួយរឿង ជាមួយសារច្បាស់។',
    '`.gitignore` ការពារឯកសារឯកជន។',
  ],
  questions: [
    mc(
      'លំដាប់ណាត្រឹមត្រូវ?',
      [
        ['កែឯកសារ → `git add` → `git commit`', true],
        ['`git commit` → `git add` → កែឯកសារ', false],
        ['`git add` → កែឯកសារ → `git init`', false],
        ['កែឯកសារ → `git commit` → `git add`', false],
      ],
      'ជ្រើសសិន រួចរក្សាទុក។',
    ),
    mc(
      '`git add index.html` ធ្វើអ្វី?',
      [
        ['ដាក់វាក្នុងកន្លែងត្រៀម', true],
        ['រក្សាទុកក្នុងប្រវត្តិ', false],
        ['បង្កើតឯកសារថ្មី', false],
        ['ផ្ញើទៅអ៊ីនធឺណិត', false],
      ],
      'ត្រូវ `git commit` ទើបរក្សាទុក។',
    ),
    mc(
      'ពាក្យបញ្ជាណាចាប់ផ្ដើម Git ក្នុង folder?',
      [
        ['`git init`', true],
        ['`git start`', false],
        ['`git add`', false],
        ['`git status`', false],
      ],
      'វាយតែម្ដងសម្រាប់គម្រោងមួយ។',
    ),
    mc(
      '`git status` ឆ្លើយថា `working tree clean`។ មានន័យអ្វី?',
      [
        ['អ្វីៗរក្សាទុករួចហើយ', true],
        ['Folder ទទេ', false],
        ['មានកំហុស', false],
        ['ឯកសារត្រូវបានលុប', false],
      ],
      'គ្មានការកែណាដែលនៅសល់។',
    ),
    mc(
      'សារ commit ណាល្អជាងគេ?',
      [
        ['«បន្ថែមទម្រង់ទំនាក់ទំនង»', true],
        ['«កែ»', false],
        ['«asdf»', false],
        ['«ថ្ងៃនេះ»', false],
      ],
      'វាប្រាប់ច្បាស់ថាប្ដូរអ្វី។',
    ),
    mc(
      'កែ `index.html` ក្រោយ `git add` តែមុន `git commit`។ Commit មានអ្វី?',
      [
        ['កំណែនៅពេល `git add`', true],
        ['កំណែថ្មីបំផុត', false],
        ['ទាំងពីរ', false],
        ['គ្មានអ្វី', false],
      ],
      'កន្លែងត្រៀមមានច្បាប់ចម្លង។ `git add` ម្ដងទៀតសម្រាប់ការកែថ្មី។',
    ),
    trueFalse(
      '`git add .` បន្ថែមការប្ដូរទាំងអស់ក្នុង folder។',
      true,
      'លើកលែងអ្វីដែលនៅក្នុង `.gitignore`។',
    ),
    trueFalse(
      'គួររក្សាទុកលេខសម្ងាត់ក្នុង Git ដើម្បីកុំភ្លេច។',
      false,
      'ដាក់ឈ្មោះឯកសារនោះក្នុង `.gitignore`។',
    ),
    trueFalse(
      'អាចលុប folder `.git` ដោយមិនបាត់ប្រវត្តិ។',
      false,
      'ប្រវត្តិទាំងអស់រស់នៅក្នុងនោះ។',
    ),
    fillBlank(
      'បំពេញជម្រើសសម្រាប់សារ៖ `git commit ____ "ប្ដូរពណ៌"`',
      ['-m', '--message'],
      '`-m` មកពី message (សារ)។',
    ),
  ],
});
