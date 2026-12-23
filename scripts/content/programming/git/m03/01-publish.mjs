import {
  code,
  fillBlank,
  lesson,
  mc,
  playGit,
  table,
  trueFalse,
} from '../helpers.mjs';
import { FILES, PUSHED } from './site.mjs';

export const GIT_PUBLISH = lesson({
  title: 'គេហទំព័ររបស់អ្នកលើអ៊ីនធឺណិត!',
  slug: 'git-publish',
  minutes: 50,
  objectives: [
    'ពន្យល់ថាហេតុអ្វីអ្នកដទៃមិនទាន់អាចបើកគេហទំព័ររបស់អ្នក។',
    'បើក GitHub Pages ហើយទទួលអាសយដ្ឋានពិត។',
    'ពិនិត្យភាពឯកជន មុនផ្សាយ។',
  ],
  body: `
## ម្ហូបក្នុងផ្ទះបាយ

អ្នកធ្វើម្ហូបឆ្ងាញ់ណាស់ តែវានៅក្នុងផ្ទះបាយអ្នក។ គ្មានភ្ញៀវណាភ្លក់បានទេ។ គេហទំព័រក្នុងកុំព្យូទ័រក៏ដូច្នេះដែរ។

ដើម្បីឲ្យអ្នកដទៃបើកបាន ត្រូវការ **server**៖ កុំព្យូទ័រដែលបើក 24 ម៉ោង ហើយផ្ញើទំព័រទៅអ្នកណាដែលសួរ។ **GitHub Pages** ផ្ដល់ server ឥតគិតថ្លៃ សម្រាប់គេហទំព័រដែលធ្វើពី HTML, CSS និង JavaScript។

## មើលវាកើតឡើង

ខាងក្រោមមាន browser **ពីរ**៖ ឆ្វេងជាអ្វីដែល **អ្នក** ឃើញ ស្ដាំជាអ្វីដែល **ពិភពលោក** ឃើញ។

### ឧទាហរណ៍៖ ពីផ្ទះបាយទៅហាង

${playGit({
  files: FILES,
  setup: PUSHED,
  gitHub: true,
  site: true,
  steps: [
    {
      text: 'គម្រោងនៅលើ GitHub រួចហើយ តែ browser ខាងស្ដាំនៅទទេ។ GitHub ទុក កូដ តែមិនទាន់ធ្វើជា គេហទំព័រ ទេ។ បើក Pages៖',
      gitHub: 'publish',
      then: 'GitHub កំពុងសង់គេហទំព័រ។ រង់ចាំបន្តិច ហើយមើល browser ខាងស្ដាំ...',
    },
    {
      text: 'ពេលស្លាកបៃតង «ផ្សាយហើយ» លេច អាសយដ្ឋានដំណើរការសម្រាប់មនុស្សគ្រប់គ្នាលើពិភពលោក! ចុច `about.html` ខាងលើ ដើម្បីបើកទំព័រផ្សេង។',
    },
  ],
})}

## មុនផ្សាយ៖ បញ្ជីសុវត្ថិភាព

អ្វីដែលផ្សាយ **មនុស្សគ្រប់គ្នា** មើលឃើញ រួមទាំងអ្នកចម្លែក៖

- គ្មានអាសយដ្ឋានផ្ទះ លេខទូរស័ព្ទ ឬឈ្មោះសាលាជាមួយឈ្មោះពេញ។
- គ្មានរូបអ្នកដទៃដោយគ្មានការអនុញ្ញាត។
- គ្មានលេខសម្ងាត់ក្នុង repository ទាំងមូល មិនមែនតែក្នុងទំព័រទេ។
- រូប និងអត្ថបទជារបស់អ្នក ឬអ្នកមានសិទ្ធិប្រើ។

បើអ្នកក្រោម 18 ឆ្នាំ បង្ហាញឪពុកម្ដាយ ឬគ្រូសិន។

## ជំហានលើ GitHub

ត្រូវមាន៖ repository ប្រភេទ **Public** (គណនីឥតគិតថ្លៃ) ហើយ \`index.html\` នៅ **ខាងលើគេ** មិនមែនក្នុង folder ផ្សេង។

1. បើក repository លើ GitHub ហើយចុច **Settings**។
2. ក្នុងបញ្ជីខាងឆ្វេង ចុច **Pages**។
3. ក្រោម **Build and deployment** ត្រង់ **Source** ជ្រើស **Deploy from a branch**។
4. ត្រង់ **Branch** ជ្រើស \`main\` និង \`/ (root)\` រួចចុច **Save**។
5. រង់ចាំ។ លើកដំបូងអាចយូរដល់ **10 នាទី**។ ផ្ទុកទំព័រ Settings → Pages ឡើងវិញ។
6. ចុច **Visit site**។ អបអរសាទរ!

## អានអាសយដ្ឋាន

${code('https://your-name.github.io/my-website/', 'text')}

${table(
  ['ផ្នែក', 'ន័យ'],
  [
    ['`https://`', 'ការតភ្ជាប់ដែលបានការពារ'],
    ['`your-name`', 'ឈ្មោះគណនីរបស់អ្នក'],
    ['`github.io`', 'កន្លែងដែល GitHub ទុកគេហទំព័រ'],
    ['`/my-website/`', 'ឈ្មោះ repository'],
  ],
)}

ចង់បានអាសយដ្ឋានខ្លី \`https://your-name.github.io/\`? បង្កើត repository ឈ្មោះ \`your-name.github.io\` (ប្ដូរ \`your-name\` ទៅឈ្មោះគណនីអ្នក ជាអក្សរតូច)។ គណនីមួយមានបានតែមួយ។

## ហេតុអ្វី index.html?

ពេលគេបើក folder ដោយមិនប្រាប់ឯកសារ server រក \`index.html\`។ បើឈ្មោះ \`home.html\` ឬ \`Index.html\` វារកមិនឃើញ។ បើគ្មាន \`index.html\` តែមាន \`README.md\` GitHub បង្ហាញ README ជំនួស។

## GitHub Pages ធ្វើអ្វីមិនបាន?

- **មិនទទួលទម្រង់ទេ** — ទម្រង់ទំនាក់ទំនងត្រូវការ server ដែលដំណើរការកូដ។
- **មិនមាន database ទេ** — \`localStorage\` នៅតែដំណើរការក្នុង browser របស់អ្នកអាននីមួយៗ។
- **មិនសម្រាប់ហាងលក់ទំនិញ ឬលេខសម្ងាត់** — ច្បាប់របស់ GitHub ហាម។

វាល្អសម្រាប់គេហទំព័រផ្ទាល់ខ្លួន ក្លឹប ស្នាដៃ និងកម្មវិធីតូចៗដូចជាបញ្ជីកិច្ចការផ្ទះ។

## កំហុសដែលជួបញឹកញាប់

- **404 ភ្លាមក្រោយ Save** — មិនទាន់រួច។ រង់ចាំ 10 នាទី។
- **គ្មាន Pages ឬមិនឲ្យជ្រើស** — repository ជា Private។ ប្ដូរជា Public ក្នុង Settings បើព័ត៌មានសុវត្ថិភាព។
- **ឃើញ README ជំនួសគេហទំព័រ** — \`index.html\` នៅក្នុង folder ផ្សេង ឬឈ្មោះខុស។
- **ចែក \`127.0.0.1:5500\` ទៅមិត្ត** — នោះជាកុំព្យូទ័រ **របស់អ្នក**។ ចែកអាសយដ្ឋាន \`github.io\`។
- **រំពឹងថា Pages អានឯកសារក្នុងកុំព្យូទ័រ** — វាអានតែអ្វីដែល push។
`,
  task: `
ផ្សាយគេហទំព័រនេះពីដើមដល់ចប់៖

1. Commit អ្វីៗទាំងអស់។
2. បង្កើត repository ភ្ជាប់ ហើយ push។
3. បើក GitHub Pages (ប៊ូតុងក្នុងប្រអប់ GitHub)។
4. រង់ចាំស្លាកបៃតង រួចពិនិត្យ **ទំព័រទាំងពីរ** លើ browser ខាងស្ដាំ។

${playGit({ files: FILES, setup: ['git init'], gitHub: true, site: true })}

**ការងារពិត៖** ឆ្លងបញ្ជីសុវត្ថិភាព រួចផ្សាយគេហទំព័ររបស់អ្នក។ បើកវាលើទូរស័ព្ទ ហើយផ្ញើអាសយដ្ឋានទៅមនុស្សម្នាក់ដែលអ្នកទុកចិត្ត។
`,
  answer: `
${playGit({
  files: FILES,
  setup: ['git init'],
  gitHub: true,
  site: true,
  steps: [
    { text: 'ជ្រើសទាំងអស់៖', run: 'git add .' },
    { text: 'រក្សាទុក៖', run: 'git commit -m "បង្កើតគេហទំព័រ"' },
    { text: 'បង្កើតកន្លែងទុក៖', gitHub: 'create' },
    {
      text: 'ភ្ជាប់៖',
      run: 'git remote add origin https://github.com/your-name/my-website.git',
    },
    { text: 'ផ្ញើ៖', run: 'git push -u origin main' },
    {
      text: 'ផ្សាយ៖',
      gitHub: 'publish',
      then: 'រង់ចាំស្លាកបៃតង រួចចុច `about.html` ដើម្បីពិនិត្យទំព័រទីពីរ។',
    },
  ],
})}

ហេតុអ្វីពិនិត្យទំព័រទាំងពីរ? ទំព័រដើមល្អ មិនមានន័យថាទំព័រផ្សេងល្អទេ។ មេរៀនទី 3 បង្ហាញបញ្ហាដែលអាចកើត។
`,
  keyPoints: [
    'Server ធ្វើឲ្យអ្នកដទៃបើកគេហទំព័ររបស់អ្នកបាន។',
    'GitHub Pages ឥតគិតថ្លៃសម្រាប់ repository Public។',
    'Settings → Pages → Deploy from a branch → `main` → Save។',
    'លើកដំបូងអាចដល់ 10 នាទី។',
    'ពិនិត្យភាពឯកជន **មុន** ផ្សាយ។',
  ],
  questions: [
    mc(
      'ហេតុអ្វីមិត្តមិនអាចបើក `index.html` ក្នុងកុំព្យូទ័ររបស់អ្នក?',
      [
        ['វានៅតែលើកុំព្យូទ័រអ្នក មិនមាន server ផ្ញើវា', true],
        ['HTML មិនដំណើរការលើទូរស័ព្ទ', false],
        ['មិត្តត្រូវការ Git', false],
        ['ឯកសារធំពេក', false],
      ],
      'Server បើក 24 ម៉ោង ហើយផ្ញើទំព័រទៅអ្នកសួរ។',
    ),
    mc(
      'បើក GitHub Pages នៅឯណា?',
      [
        ['Settings → Pages', true],
        ['Terminal → `git pages`', false],
        ['Visual Studio Code → File', false],
        ['`index.html` → `<head>`', false],
      ],
      'រួចជ្រើស Deploy from a branch និង `main`។',
    ),
    mc(
      'ឯកសារណាដែល server រកមុនគេ ពេលបើកអាសយដ្ឋានដើម?',
      [
        ['`index.html`', true],
        ['`home.html`', false],
        ['`style.css`', false],
        ['`main.html`', false],
      ],
      'ត្រូវនៅខាងលើគេក្នុង repository។',
    ),
    mc(
      'ចុច Save ហើយបើកអាសយដ្ឋានភ្លាម ឃើញ 404។ ធ្វើអ្វី?',
      [
        ['រង់ចាំ រហូតដល់ 10 នាទី', true],
        ['លុប repository', false],
        ['បង្កើតគណនីថ្មី', false],
        ['សរសេរគេហទំព័រថ្មី', false],
      ],
      'GitHub ត្រូវការពេលសង់។',
    ),
    mc(
      'គណនី `dara` repository `club`។ អាសយដ្ឋានជាអ្វី?',
      [
        ['`https://dara.github.io/club/`', true],
        ['`https://club.github.io/dara/`', false],
        ['`https://github.com/club.io`', false],
        ['`https://dara.club.com`', false],
      ],
      'ឈ្មោះគណនីមុន រួចឈ្មោះ repository។',
    ),
    mc(
      'អ្វីដែល GitHub Pages ធ្វើមិនបាន?',
      [
        ['ទទួល និងរក្សាទុកសារពីទម្រង់', true],
        ['បង្ហាញ CSS', false],
        ['ដំណើរការ JavaScript ក្នុង browser', false],
        ['បង្ហាញរូប', false],
      ],
      'វាផ្ញើឯកសារ តែមិនដំណើរការកូដលើ server ទេ។',
    ),
    trueFalse(
      'គេហទំព័រលើ GitHub Pages មើលឃើញតែដោយមិត្តភក្ដិ។',
      false,
      'មនុស្សគ្រប់គ្នាលើអ៊ីនធឺណិតអាចបើកបាន។',
    ),
    trueFalse(
      'ជាមួយគណនីឥតគិតថ្លៃ repository ត្រូវជា Public ដើម្បីប្រើ Pages។',
      true,
      'ដូច្នេះពិនិត្យ repository ទាំងមូលមុន។',
    ),
    trueFalse(
      'អាចផ្ញើ `http://127.0.0.1:5500` ទៅមិត្ត ដើម្បីបង្ហាញគេហទំព័រ។',
      false,
      '`127.0.0.1` មានន័យថា «កុំព្យូទ័រនេះ»។',
    ),
    fillBlank(
      'បំពេញផ្នែកចុងនៃអាសយដ្ឋាន GitHub Pages៖ `https://your-name.github.____/`',
      ['io'],
      '`github.com` សម្រាប់កូដ ហើយ `github.io` សម្រាប់គេហទំព័រ។',
    ),
  ],
});
