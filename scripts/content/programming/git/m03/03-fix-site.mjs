import {
  fillBlank,
  lesson,
  mc,
  playGit,
  table,
  trueFalse,
} from '../helpers.mjs';
import { ABOUT, CAT, FILES, HOME, page, PUBLISHED, STYLE } from './site.mjs';

const BIG_LETTER = HOME.replace('images/cat.svg', 'images/Cat.svg');
const SLASH = HOME.replace('href="style.css"', 'href="/style.css"');
const DOG = CAT.replaceAll('orange', 'peru');
const WITH_DOG = HOME.replace(
  '</body>',
  '  <img src="images/dog.svg" alt="ឆ្កែពណ៌ត្នោត">\n</body>',
);

const PROBLEMS = {
  'index.html': page(
    'សួនសត្វតូច',
    '  <img src="images/cat.svg" alt="ឆ្មា">\n  <img src="/images/dog.svg" alt="ឆ្កែ">',
    'Style.css',
  ),
  'about.html': ABOUT.replace('href="index.html"', 'href="Index.html"'),
  'style.css': STYLE,
  'images/cat.svg': CAT,
  'images/dog.svg': DOG,
};
const FIXED_HOME = PROBLEMS['index.html']
  .replace('Style.css', 'style.css')
  .replace('/images/dog.svg', 'images/dog.svg');

export const GIT_FIX_SITE = lesson({
  title: '«ដំណើរការលើម៉ាស៊ីនខ្ញុំ!»៖ ជួសជុលរូប និងតំណ',
  slug: 'git-fix-site',
  minutes: 50,
  objectives: [
    'រកឯកសារដែលបាត់ ដោយអានសារ 404។',
    'ជួសជុលបញ្ហាអក្សរធំ-តូច អាសយដ្ឋានខុស និងឯកសារភ្លេច។',
    'ដាក់ឈ្មោះឯកសារឲ្យដំណើរការគ្រប់ទីកន្លែង។',
  ],
  body: `
## ហេតុអ្វីនៅផ្ទះល្អ តែក្រៅផ្ទះខូច?

ប្រយោគល្បីបំផុតរបស់អ្នកសរសេរកូដ៖ «តែវាដំណើរការលើម៉ាស៊ីនខ្ញុំ!»។ កុំព្យូទ័ររបស់អ្នក **អធ្យាស្រ័យ** ជាង server។ បញ្ហាភាគច្រើនមានបីប្រភេទ៖

${table(
  ['មូលហេតុ', 'នៅផ្ទះ', 'លើ GitHub'],
  [
    ['អក្សរធំ-តូចខុសគ្នា', 'ដំណើរការ', '404'],
    ['អាសយដ្ឋានចាប់ផ្ដើមដោយ `/`', 'ដំណើរការ (Live Server)', '404'],
    ['ភ្លេច `git add` ឯកសារ', 'ដំណើរការ', '404'],
  ],
)}

## 1. អក្សរធំ និងអក្សរតូច

Windows និង Mac ភាគច្រើនគិតថា \`Cat.svg\` និង \`cat.svg\` ដូចគ្នា។ GitHub ប្រើ Linux ដែលគិតថាជា **ឯកសារពីរ**។

### ឧទាហរណ៍៖ ឆ្មាបាត់

ប្រៀបធៀប browser ទាំងពីរ ហើយមើលសារក្រហម៖

${playGit({
  files: { ...FILES, 'index.html': BIG_LETTER },
  setup: PUBLISHED,
  gitHub: true,
  site: true,
  steps: [
    {
      text: 'នៅផ្ទះឃើញឆ្មា តែលើអ៊ីនធឺណិតបាត់។ សារក្រហមប្រាប់ថា `404 images/Cat.svg`។ ឯកសារពិតឈ្មោះអ្វី?',
      run: 'git ls-files',
      then: '`git ls-files` បង្ហាញឈ្មោះពិតដែល Git ស្គាល់៖ `images/cat.svg` អក្សរ c តូច។',
    },
    {
      text: 'កែអាសយដ្ឋានក្នុង HTML ឲ្យដូចឈ្មោះឯកសារ៖',
      write: { 'index.html': HOME },
    },
    { text: 'រក្សាទុក៖', run: 'git commit -am "កែឈ្មោះរូបឆ្មា"' },
    {
      text: 'ផ្សាយ៖',
      run: 'git push',
      then: 'រង់ចាំ... ឆ្មាត្រឡប់មកវិញ!',
    },
  ],
})}

ងាយជាងកែ **អាសយដ្ឋាន** ក្នុង HTML ជាជាងប្ដូរឈ្មោះឯកសារ ព្រោះលើ Windows និង Mac Git អាចមិនកត់សម្គាល់ការប្ដូរតែអក្សរធំ-តូច។

## 2. អាសយដ្ឋានចាប់ផ្ដើមដោយ /

សញ្ញា \`/\` នៅមុខមានន័យថា «ចាប់ពី **កំពូល** នៃគេហទំព័រ»។ ក្នុង Live Server កំពូលជា folder របស់អ្នក។ លើ GitHub Pages គេហទំព័ររបស់អ្នកនៅក្នុង \`/my-website/\` ដូច្នេះកំពូលខ្ពស់ជាងមួយថ្នាក់៖

${table(
  ['ក្នុង HTML', 'GitHub រកនៅ', 'លទ្ធផល'],
  [
    ['`href="style.css"`', '`your-name.github.io/my-website/style.css`', '✓'],
    ['`href="/style.css"`', '`your-name.github.io/style.css`', '404'],
  ],
)}

### ឧទាហរណ៍៖ ពណ៌បាត់ទាំងអស់

${playGit({
  files: { ...FILES, 'index.html': SLASH },
  setup: PUBLISHED,
  gitHub: true,
  site: true,
  steps: [
    {
      text: 'ទំព័រលើអ៊ីនធឺណិតគ្មានពណ៌សោះ។ នោះជាសញ្ញាថា `style.css` រកមិនឃើញ។ លុប `/`៖',
      write: { 'index.html': HOME },
    },
    { text: 'រក្សាទុក៖', run: 'git commit -am "កែអាសយដ្ឋាន CSS"' },
    {
      text: 'ផ្សាយ៖',
      run: 'git push',
      then: 'ពណ៌ត្រឡប់មកវិញ។ ចុច `about.html`៖ ទំព័រនោះល្អតាំងពីដំបូង ព្រោះមិនមាន `/`។',
    },
  ],
})}

## 3. ឯកសារដែលភ្លេចផ្ញើ

### ឧទាហរណ៍៖ ឆ្កែនៅតែក្នុងផ្ទះ

${playGit({
  files: FILES,
  setup: [
    ...PUBLISHED,
    { 'index.html': WITH_DOG, 'images/dog.svg': DOG },
    'git commit -am "បន្ថែមឆ្កែ"',
    'git push',
  ],
  gitHub: true,
  site: true,
  steps: [
    {
      text: 'ឆ្កែលេចនៅផ្ទះ តែមិនលេចលើអ៊ីនធឺណិត។ ឈ្មោះត្រឹមត្រូវ គ្មាន `/`។ សួរ Git៖',
      run: 'git status',
      then: '`Untracked files: images/dog.svg`។ `commit -am` មិនយកឯកសារ ថ្មី ទេ!',
    },
    { text: 'បន្ថែមវា៖', run: 'git add images/dog.svg' },
    { text: 'រក្សាទុក៖', run: 'git commit -m "បន្ថែមរូបឆ្កែ"' },
    {
      text: 'ផ្សាយ៖',
      run: 'git push',
      then: 'ឥឡូវឆ្កែនៅលើអ៊ីនធឺណិតដែរ។',
    },
  ],
})}

## អានសារ 404 លើគេហទំព័រពិត

1. បើកគេហទំព័រ \`github.io\` លើកុំព្យូទ័រ ហើយចុច \`F12\`។
2. ផ្ទាំង **Console** បង្ហាញបន្ទាត់ក្រហមមានលេខ \`404\`។
3. ផ្ទាំង **Network** បង្ហាញបញ្ជីឯកសារទាំងអស់។ ផ្ទុកទំព័រឡើងវិញ ហើយរកពណ៌ក្រហម។
4. អានអាសយដ្ឋានពេញម្ដងមួយផ្នែក ហើយប្រៀបធៀបជាមួយឯកសារក្នុង repository លើ GitHub។

## ច្បាប់ឈ្មោះឯកសារ

- អក្សរ **តូច** ទាំងអស់៖ \`about.html\` មិនមែន \`About.html\`។
- គ្មានដកឃ្លា៖ \`my-cat.png\` មិនមែន \`my cat.png\`។
- អក្សរអង់គ្លេស និងលេខ។ ឈ្មោះខ្មែរងាយខូចពេលចម្លងតំណ។
- កុំចាប់ផ្ដើមឈ្មោះដោយ \`_\`។ GitHub Pages រំលងឯកសារបែបនោះ។

ធ្វើតាមតាំងពីដំបូង ហើយបញ្ហាទី 1 មិនកើតឡើងសោះ។

## កំហុសដែលជួបញឹកញាប់

- **\`src="C:\\Users\\...\\cat.png"\`** — អាសយដ្ឋានក្នុងកុំព្យូទ័រ **អ្នក**។ ប្រើ \`images/cat.png\`។
- **\`.JPG\` និង \`.jpg\`** — កាមេរ៉ាច្រើនតែដាក់អក្សរធំ។ មើលឈ្មោះពេញ។
- **កែ ហើយសាកតែទំព័រដើម** — បើកគ្រប់ទំព័រលើគេហទំព័រពិត។
- **រូបនៅក្នុង \`.gitignore\`** — \`git status\` មិនបង្ហាញវា។ ពិនិត្យ \`.gitignore\`។
- **កែ 5 កន្លែងដោយទាយ** — អានសារ 404 សិន។ វាប្រាប់អាសយដ្ឋានពិតប្រាកដ។
`,
  task: `
គេហទំព័រ «សួនសត្វតូច» ដំណើរការនៅផ្ទះ តែលើអ៊ីនធឺណិតមានបញ្ហា **បួន** ក្នុងទំព័រ **ពីរ**។

1. អានសារក្រហមក្រោម browser ខាងស្ដាំ ទាំង \`index.html\` ទាំង \`about.html\`។
2. ចុចលើឯកសារក្នុង folder ដើម្បីកែ។
3. ពិនិត្យ \`git status\`៖ មានអ្វីភ្លេចទេ?
4. ផ្សាយ រហូតគ្មានសារក្រហមទាំងពីរទំព័រ។

${playGit({
  files: PROBLEMS,
  setup: [
    'git init',
    'git add index.html about.html style.css images/cat.svg',
    ...PUBLISHED.slice(2),
  ],
  gitHub: true,
  site: true,
})}
`,
  answer: `
1. \`Style.css\` → \`style.css\` (អក្សរធំ)។
2. \`/images/dog.svg\` → \`images/dog.svg\` (សញ្ញា \`/\`)។
3. \`images/dog.svg\` មិនទាន់ \`git add\`។
4. ក្នុង \`about.html\` តំណ \`Index.html\` → \`index.html\`។

${playGit({
  files: PROBLEMS,
  setup: [
    'git init',
    'git add index.html about.html style.css images/cat.svg',
    ...PUBLISHED.slice(2),
  ],
  gitHub: true,
  site: true,
  steps: [
    {
      text: 'កែទំព័រដើម៖',
      write: { 'index.html': FIXED_HOME },
    },
    {
      text: 'កែតំណក្នុង `about.html`៖',
      write: { 'about.html': ABOUT },
    },
    {
      text: 'មានអ្វីភ្លេច?',
      run: 'git status',
      then: '`images/dog.svg` មិនទាន់តាមដាន។',
    },
    { text: 'យកទាំងអស់៖', run: 'git add .' },
    { text: 'រក្សាទុក៖', run: 'git commit -m "ជួសជុលរូប និងតំណ"' },
    {
      text: 'ផ្សាយ៖',
      run: 'git push',
      then: 'រង់ចាំស្លាកបៃតង។ ទំព័រទាំងពីរគ្មានសារក្រហម!',
    },
  ],
})}

សង្កេត៖ បញ្ហាទី 2 និងទី 3 កើតលើរូបតែមួយ។ កែតែ \`/\` ហើយ រូបនៅតែ 404 ព្រោះឯកសារមិនទាន់ផ្ញើ។ នេះជាមូលហេតុដែលត្រូវពិនិត្យម្ដងទៀតក្រោយកែ។

អបអរសាទរ! អ្នកចេះសង់ រក្សាទុក ផ្សាយ និងជួសជុលគេហទំព័រ។ ជំពូកចុងក្រោយបង្រៀនធ្វើការជាមួយមិត្តភក្ដិ។
`,
  keyPoints: [
    '404 មានន័យថា «គ្មានឯកសារនៅអាសយដ្ឋាននេះ»។',
    'GitHub បែងចែកអក្សរធំ និងអក្សរតូច។',
    'កុំចាប់ផ្ដើមអាសយដ្ឋានដោយ `/`។',
    '`git status` រកឯកសារដែលភ្លេចផ្ញើ។',
    'ឈ្មោះឯកសារ៖ អក្សរតូច គ្មានដកឃ្លា។',
  ],
  questions: [
    mc(
      'រូបបង្ហាញនៅផ្ទះ តែ 404 លើ GitHub។ ឯកសារឈ្មោះ `dog.png` HTML សរសេរ `Dog.png`។ មូលហេតុ?',
      [
        ['GitHub បែងចែកអក្សរធំ និងតូច', true],
        ['រូបធំពេក', false],
        ['GitHub មិនបង្ហាញ PNG', false],
        ['ភ្លេច CSS', false],
      ],
      'សរសេរឲ្យដូចឈ្មោះឯកសារពិតប្រាកដ។',
    ),
    mc(
      'អាសយដ្ឋានណាដំណើរការលើ `your-name.github.io/my-website/`?',
      [
        ['`images/cat.png`', true],
        ['`/images/cat.png`', false],
        ['`C:\\images\\cat.png`', false],
        ['`Images/Cat.PNG`', false],
      ],
      'ចាប់ពីទំព័របច្ចុប្បន្ន ដោយគ្មាន `/` នៅមុខ។',
    ),
    mc(
      'ទំព័រលើអ៊ីនធឺណិតគ្មានពណ៌ និងរូបរាងសោះ។ សង្ស័យអ្វីមុនគេ?',
      [
        ['`style.css` រកមិនឃើញ', true],
        ['HTML បាត់', false],
        ['គណនីត្រូវបិទ', false],
        ['អេក្រង់ខូច', false],
      ],
      'ពិនិត្យអាសយដ្ឋានក្នុង `<link>`។',
    ),
    mc(
      'ហេតុអ្វី `git commit -am` មិនយករូបថ្មី?',
      [
        ['Git មិនទាន់តាមដានឯកសារនោះ', true],
        ['Git មិនយករូប', false],
        ['រូបត្រូវការ `-m` ពីរ', false],
        ['ត្រូវ push មុន', false],
      ],
      'ឯកសារថ្មីត្រូវការ `git add`។',
    ),
    mc(
      'ឈ្មោះឯកសារណាល្អជាងគេ?',
      [
        ['`my-cat.jpg`', true],
        ['`My Cat.JPG`', false],
        ['`រូប ឆ្មា.jpg`', false],
        ['`_cat.jpg`', false],
      ],
      'អក្សរតូច គ្មានដកឃ្លា មិនចាប់ផ្ដើមដោយ `_`។',
    ),
    mc(
      'ផ្ទាំងណាក្នុងឧបករណ៍អ្នកអភិវឌ្ឍន៍បង្ហាញឯកសារទាំងអស់ដែលទំព័រសួរ?',
      [
        ['Network', true],
        ['Elements', false],
        ['Sources', false],
        ['Styles', false],
      ],
      'រកបន្ទាត់ក្រហមដែលមាន 404។',
    ),
    trueFalse(
      'លេខ 404 មានន័យថារកឯកសារមិនឃើញ។',
      true,
      'អានអាសយដ្ឋានក្នុងសារ ដើម្បីដឹងថាឯកសារណា។',
    ),
    trueFalse(
      'បើទំព័រដើមល្អ ទំព័រផ្សេងល្អជានិច្ច។',
      false,
      'ពិនិត្យគ្រប់ទំព័រ។',
    ),
    trueFalse(
      'អាសយដ្ឋាន `C:\\Users\\Sophea\\cat.png` ដំណើរការសម្រាប់អ្នកទស្សនាគ្រប់គ្នា។',
      false,
      'វាជាកន្លែងក្នុងកុំព្យូទ័ររបស់អ្នកតែម្នាក់។',
    ),
    fillBlank(
      'បំពេញពាក្យដែលរកឯកសារមិនទាន់តាមដាន៖ `git ______`',
      ['status'],
      'មើលផ្នែក `Untracked files`។',
    ),
  ],
});
