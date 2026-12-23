import {
  fillBlank,
  lesson,
  mc,
  playReact,
  table,
  TAILWIND_CSS,
  trueFalse,
} from '../helpers.mjs';

export const REACT_COMPONENTS = lesson({
  title: 'បង្កើត component ដំបូងរបស់អ្នក',
  slug: 'react-components',
  minutes: 50,
  objectives: [
    'សរសេរ component ថ្មី ហើយប្រើវាក្នុង `App`។',
    'បំបែកទំព័រវែងជាផ្នែកតូចៗដែលមានឈ្មោះច្បាស់។',
    'ដាក់ component នៅក្នុង component ផ្សេង។',
    'ដឹងថាពេលណាគួរបំបែក ហើយពេលណាមិនបាច់។',
  ],
  body: `
## ទំព័រវែងពិបាកអាន

គិតពីទំព័រហាងមួយ៖ ក្បាលទំព័រ បញ្ជីម្ហូប ម៉ោងបើក និងជើងទំព័រ។ បើដាក់អ្វីៗទាំងអស់ក្នុង \`App\` វានឹងវែងរាប់រយបន្ទាត់។ ពេលចង់កែម៉ោងបើក អ្នកត្រូវរកវាក្នុងគំនរ tag។

React ឲ្យយើងកាត់ទំព័រជាផ្នែក ហើយ **ដាក់ឈ្មោះឲ្យផ្នែកនីមួយៗ**។

## បង្កើត និងប្រើ

ការធ្វើ component មានពីរជំហាន៖

1. **បង្កើត**៖ សរសេរអនុគមន៍ដែលមានឈ្មោះផ្ដើមដោយអក្សរធំ ហើយ \`return\` JSX។
2. **ប្រើ**៖ សរសេរឈ្មោះវាជា tag។

### ឧទាហរណ៍៖ ម៉ោងបើក

${playReact(`
function OpeningHours() {
  return <p>🕕 បើកពីម៉ោង 6 ដល់ម៉ោង 10 ព្រឹក</p>;
}

export default function App() {
  return (
    <div>
      <h1>នំបញ្ចុកយាយសុខ</h1>
      <OpeningHours />
    </div>
  );
}
`)}

មើលផែនទី component៖ ប្រអប់ \`OpeningHours\` នៅ **ក្នុង** ប្រអប់ \`App\` ព្រោះ \`App\` ប្រើវា។

សាក៖

1. បន្ថែម \`<OpeningHours />\` មួយទៀតនៅខាងក្រោម។ ឥឡូវផែនទីមានប្រអប់ពីរ។
2. ប្ដូរម៉ោងក្នុងអនុគមន៍។ កន្លែងទាំងពីរប្ដូរជាមួយគ្នា ព្រោះអ្នកសរសេរវាតែម្ដង។

### អក្សរធំ ឬអក្សរតូច?

React មើលអក្សរដំបូងនៃ tag៖

${table(
  ['សរសេរ', 'React យល់ថា'],
  [
    ['`<header>`', 'tag HTML ធម្មតា'],
    ['`<Header />`', 'component ឈ្មោះ `Header` ដែលអ្នកសរសេរ'],
  ],
)}

ដូច្នេះអក្សរធំមិនមែនគ្រាន់តែសម្រាប់ស្អាតទេ។ បើឈ្មោះមានពីរពាក្យ ប្រើអក្សរធំទាំងពីរ៖ \`OpeningHours\`។

## បំបែកទំព័រវែង

### ឧទាហរណ៍៖ មុនបំបែក

${playReact(
  `
export default function App() {
  return (
    <div className="bg-white text-slate-900">
      <header className="bg-amber-800 p-4 text-white">
        <p className="text-xl font-bold leading-relaxed">នំបញ្ចុកយាយសុខ</p>
      </header>
      <main className="p-4">
        <h1 className="text-2xl font-bold leading-relaxed">សួស្ដី!</h1>
        <p className="leading-loose">សម្លធ្វើថ្មីរាល់ព្រឹក។</p>
      </main>
      <footer className="bg-slate-100 p-4 text-slate-700">
        <p>ផ្សារថ្មី តូបលេខ 12</p>
      </footer>
    </div>
  );
}
`,
  { css: TAILWIND_CSS },
)}

### ឧទាហរណ៍៖ ក្រោយបំបែក

${playReact(
  `
function Header() {
  return (
    <header className="bg-amber-800 p-4 text-white">
      <p className="text-xl font-bold leading-relaxed">នំបញ្ចុកយាយសុខ</p>
    </header>
  );
}

function Welcome() {
  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold leading-relaxed">សួស្ដី!</h1>
      <p className="leading-loose">សម្លធ្វើថ្មីរាល់ព្រឹក។</p>
    </main>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-100 p-4 text-slate-700">
      <p>ផ្សារថ្មី តូបលេខ 12</p>
    </footer>
  );
}

export default function App() {
  return (
    <div className="bg-white text-slate-900">
      <Header />
      <Welcome />
      <Footer />
    </div>
  );
}
`,
  { css: TAILWIND_CSS },
)}

អ្នកមើលទំព័រឃើញ **ដូចគ្នាបេះបិទ**។ អ្វីដែលប្ដូរគឺកូដ៖ \`App\` ឥឡូវអានដូចបញ្ជីមាតិកា។ ចង់កែអាសយដ្ឋាន? ទៅ \`Footer\` ភ្លាម។

សាកប្ដូរលំដាប់ \`<Welcome />\` និង \`<Footer />\` ក្នុង \`App\`។ លំដាប់ក្នុង \`return\` សម្រេចលំដាប់លើទំព័រ។ លំដាប់ដែលអ្នកសរសេរអនុគមន៍មិនសំខាន់ទេ។

## Component ក្នុង component

Component អាចប្រើ component ផ្សេងបាន មិនមែនតែ \`App\` ទេ៖

${playReact(`
function Logo() {
  return <b>🍜 យាយសុខ</b>;
}

function Menu() {
  return (
    <nav>
      <a href="#dishes">ម្ហូប</a> | <a href="#contact">ទំនាក់ទំនង</a>
    </nav>
  );
}

function Header() {
  return (
    <header>
      <Logo />
      <Menu />
    </header>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <h2 id="dishes">ម្ហូប</h2>
      <p>នំបញ្ចុកសម្លខ្មែរ</p>
      <h2 id="contact">ទំនាក់ទំនង</h2>
      <p>ផ្សារថ្មី តូបលេខ 12</p>
    </>
  );
}
`)}

ផែនទីបង្ហាញជាជាន់ៗ៖ \`App\` មាន \`Header\` ហើយ \`Header\` មាន \`Logo\` និង \`Menu\`។ យើងហៅ \`Header\` ថា **មេ (parent)** ហើយ \`Logo\` ថា **កូន (child)**។

## ពេលណាគួរបំបែក?

**គួរបំបែក** ពេល៖

- ផ្នែកនោះប្រើច្រើនកន្លែង ដូចជាប៊ូតុង ឬកាត។
- អ្នកអាចដាក់ឈ្មោះឲ្យវាបានច្បាស់ ដូចជា \`Header\` ឬ \`OpeningHours\`។
- Component វែងរហូតដល់ត្រូវរំកិលអេក្រង់ដើម្បីអាន។

**មិនបាច់បំបែក** ពេលវាមានតែមួយឬពីរបន្ទាត់ ហើយប្រើតែម្ដង។ \`<p>\` មួយមិនត្រូវការឈ្មោះផ្ទាល់ខ្លួនទេ។

ចាប់ផ្ដើមសរសេរក្នុង \`App\` សិនក៏បាន។ បំបែកពេលវាចាប់ផ្ដើមពិបាកអាន។

## កំហុសដែលជួបញឹកញាប់

- **ហៅ \`<openingHours />\` អក្សរតូច** — React គិតថាវាជា tag HTML ហើយមិនបង្ហាញអ្វី។ Console នឹងព្រមាន។
- **ភ្លេច \`return\`** — component ដំណើរការ តែទំព័រទទេ។
- **សរសេរ component នៅក្នុង component** — ដាក់អនុគមន៍នីមួយៗនៅ **ខាងក្រៅ** គ្នា។ បើ \`function Logo()\` នៅខាងក្នុង \`Header\` React បង្កើតវាថ្មីរាល់ពេល ហើយភ្លេចអ្វីដែលវាចាំ។
- **ភ្លេច \`/\`** — \`<Header>\` ដែលគ្មានការបិទ ជាកំហុស។ សរសេរ \`<Header />\`។

កូដនេះមានកំហុសពីរ។ រកវាដោយអាន Console និងមើលផែនទី៖

${playReact(`
function Title() {
  <h1>បណ្ណាល័យ</h1>;
}

function bookCount() {
  return <p>មានសៀវភៅ 240 ក្បាល</p>;
}

export default function App() {
  return (
    <div>
      <Title />
      <bookCount />
    </div>
  );
}
`)}

ចម្លើយ៖ \`Title\` ខ្វះ \`return\` ហើយ \`bookCount\` ត្រូវប្ដូរទៅ \`BookCount\` ទាំងក្នុងអនុគមន៍ និងក្នុង tag។
`,
  task: `
ទំព័របណ្ណាល័យនេះនៅក្នុង \`App\` ទាំងអស់។ បំបែកវា៖

1. បង្កើត \`Header\` សម្រាប់ផ្នែក \`header\`។
2. បង្កើត \`BookOfTheMonth\` សម្រាប់ផ្នែក \`section\`។
3. បង្កើត \`Rule\` ដែលបង្ហាញ «សូមរក្សាភាពស្ងៀមស្ងាត់» ហើយប្រើវា **ពីរដង**៖ ក្នុង \`Header\` និងនៅចុង \`App\`។
4. ពិនិត្យផែនទី៖ \`App\` ត្រូវមានកូនបី ហើយ \`Header\` ត្រូវមានកូនមួយ។

${playReact(`
export default function App() {
  return (
    <div>
      <header>
        <h1>បណ្ណាល័យសាលា</h1>
        <p>🤫 សូមរក្សាភាពស្ងៀមស្ងាត់</p>
      </header>
      <section>
        <h2>សៀវភៅប្រចាំខែ</h2>
        <p>📘 រឿងព្រេងខ្មែរ</p>
      </section>
      <p>🤫 សូមរក្សាភាពស្ងៀមស្ងាត់</p>
    </div>
  );
}
`)}
`,
  answer: `
${playReact(`
function Rule() {
  return <p>🤫 សូមរក្សាភាពស្ងៀមស្ងាត់</p>;
}

function Header() {
  return (
    <header>
      <h1>បណ្ណាល័យសាលា</h1>
      <Rule />
    </header>
  );
}

function BookOfTheMonth() {
  return (
    <section>
      <h2>សៀវភៅប្រចាំខែ</h2>
      <p>📘 រឿងព្រេងខ្មែរ</p>
    </section>
  );
}

export default function App() {
  return (
    <div>
      <Header />
      <BookOfTheMonth />
      <Rule />
    </div>
  );
}
`)}

បើថ្ងៃក្រោយសាលាចង់ប្ដូរច្បាប់ អ្នកកែតែកន្លែងមួយ គឺ \`Rule\`។
`,
  keyPoints: [
    'Component ជាអនុគមន៍ដែលមានឈ្មោះផ្ដើមដោយអក្សរធំ ហើយ `return` JSX។',
    'ប្រើវាជា tag ដូចជា `<Header />` ប៉ុន្មានដងក៏បាន។',
    'Component អាចនៅក្នុង component ផ្សេង៖ មេប្រើកូន។',
    'សរសេរអនុគមន៍ component នីមួយៗនៅខាងក្រៅគ្នា។',
    'បំបែកពេលផ្នែកមួយប្រើច្រើនដង ឬមានឈ្មោះច្បាស់។',
  ],
  questions: [
    mc(
      'តើប្រើ component ឈ្មោះ `Footer` ដោយរបៀបណា?',
      [
        ['`<Footer />`', true],
        ['`<footer />`', false],
        ['`{Footer}`', false],
        ['`return Footer`', false],
      ],
      'Component ប្រើជា tag ដែលមានឈ្មោះដូចអនុគមន៍។',
    ),
    mc(
      'តើ React ដឹងយ៉ាងណាថា `<Card />` ជា component មិនមែន HTML?',
      [
        ['ដោយមើលអក្សរដំបូង ដែលជាអក្សរធំ', true],
        ['ដោយមើលពណ៌របស់វា', false],
        ['ដោយមើលឈ្មោះឯកសារ', false],
        ['ដោយសួរ browser', false],
      ],
      'អក្សរតូចជា tag HTML អក្សរធំជា component។',
    ),
    mc(
      'Component មួយដំណើរការ តែមិនបង្ហាញអ្វីសោះ។ អ្វីទំនងជាខ្វះ?',
      [
        ['`return`', true],
        ['`style.css`', false],
        ['`console.log`', false],
        ['អ៊ីនធឺណិត', false],
      ],
      'បើគ្មាន `return` អនុគមន៍មិនឲ្យ JSX មកវិញទេ។',
    ),
    mc(
      '`App` ប្រើ `Header` ហើយ `Header` ប្រើ `Logo`។ តើ `Logo` ជាអ្វីរបស់ `Header`?',
      [
        ['កូន (child)', true],
        ['មេ (parent)', false],
        ['ច្បាប់ចម្លង', false],
        ['ឯកសារ CSS', false],
      ],
      'Component ដែលប្រើ ជាមេ។ Component ដែលត្រូវបានប្រើ ជាកូន។',
    ),
    mc(
      'តើអ្វីសម្រេចលំដាប់របស់ component លើទំព័រ?',
      [
        ['លំដាប់ tag ក្នុង `return`', true],
        ['លំដាប់ដែលសរសេរអនុគមន៍ក្នុងឯកសារ', false],
        ['លំដាប់អក្សរក្រមនៃឈ្មោះ', false],
        ['ទំហំរបស់ component', false],
      ],
      'អនុគមន៍អាចសរសេរមុន ឬក្រោយ។ ទំព័រដើរតាម `return`។',
    ),
    mc(
      'ផ្នែកណាគួរបំបែកជា component ជាងគេ?',
      [
        ['កាតផលិតផលដែលបង្ហាញ 12 ដង', true],
        ['`<br />` មួយ', false],
        ['អក្សរមួយពាក្យដែលប្រើតែម្ដង', false],
        ['`<p>` ខ្លីមួយដែលប្រើតែម្ដង', false],
      ],
      'ផ្នែកដែលប្រើច្រើនដង ចំណេញបំផុតពីការបំបែក។',
    ),
    trueFalse(
      'បើ `App` ប្រើ `<Rule />` បីដង យើងត្រូវសរសេរអនុគមន៍ `Rule` បីដង។',
      false,
      'សរសេរម្ដង ប្រើប៉ុន្មានដងក៏បាន។',
    ),
    trueFalse(
      'ការបំបែកទំព័រជា component មិនប្ដូរអ្វីដែលអ្នកមើលទំព័រឃើញទេ។',
      true,
      'វាប្ដូរតែការរៀបចំកូដ ឲ្យងាយអាន និងងាយកែ។',
    ),
    trueFalse(
      'យើងគួរសរសេរអនុគមន៍ `Logo` នៅខាងក្នុងអនុគមន៍ `Header`។',
      false,
      'សរសេរវានៅខាងក្រៅគ្នា។ `Header` គ្រាន់តែ **ប្រើ** `<Logo />`។',
    ),
    fillBlank(
      'បំពេញឈ្មោះ tag៖ អនុគមន៍ `function ContactForm()` ប្រើជា `<____ />`។',
      ['ContactForm'],
      'ឈ្មោះ tag ត្រូវដូចឈ្មោះអនុគមន៍ រួមទាំងអក្សរធំ។',
    ),
  ],
});
