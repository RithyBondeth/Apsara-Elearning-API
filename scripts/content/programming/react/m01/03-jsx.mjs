import {
  code,
  fillBlank,
  lesson,
  mc,
  playReact,
  table,
  TAILWIND_CSS,
  trueFalse,
} from '../helpers.mjs';

export const REACT_JSX = lesson({
  title: 'JSX៖ HTML នៅក្នុង JavaScript',
  slug: 'react-jsx',
  minutes: 55,
  objectives: [
    'បង្ហាញតម្លៃ JavaScript ក្នុងទំព័រ ដោយ `{ }`។',
    'ចាំច្បាប់បីរបស់ JSX៖ tag មេមួយ បិទ tag គ្រប់ និងឈ្មោះ attribute។',
    'តុបតែង JSX ដោយ `className` និង `style`។',
    'រកកំហុស JSX ដោយអានសារ។',
  ],
  body: `
## JSX ជាអ្វី?

**JSX** ជាវិធីសរសេរដែលឲ្យយើងដាក់ tag នៅក្នុង JavaScript។ វាមើលទៅដូច HTML តែវាជា JavaScript។

មុនពេលដំណើរការ ឧបករណ៍មួយបំប្លែង JSX ទៅជាការហៅអនុគមន៍ធម្មតា៖

${code(
  `
// អ្នកសរសេរ
const title = <h1 className="big">សួស្ដី</h1>;

// Browser ទទួលបាន (ប្រហែល)
const title = React.createElement("h1", { className: "big" }, "សួស្ដី");
`,
  'js',
)}

អ្នកមិនបាច់សរសេរបន្ទាត់ទីពីរទេ។ គ្រាន់តែចាំថា **tag នីមួយៗជាតម្លៃ JavaScript** ដូច្នេះអ្នកអាចដាក់វាក្នុងអថេរ ឬ \`return\` វាបាន។

## បង្ហាញតម្លៃ៖ { }

ក្នុង JSX វង់ក្រចក \`{ }\` បើក «បង្អួច» ទៅ JavaScript។

### ឧទាហរណ៍៖ ម្ហូបប្រចាំថ្ងៃ

${playReact(`
export default function App() {
  const name = "នំបញ្ចុក";
  const price = 6000;
  const isOpen = true;

  return (
    <div>
      <h1>{name}</h1>
      <p>1 ចាន៖ {price} រៀល</p>
      <p>3 ចាន៖ {price * 3} រៀល</p>
      <p>{isOpen ? "ហាងបើក" : "ហាងបិទ"}</p>
      {price < 10000 && <p>⭐ តម្លៃសិស្ស</p>}
    </div>
  );
}
`)}

សាក៖

1. ប្ដូរ \`price\` ទៅ 12000។ តើបន្ទាត់ណាខ្លះប្ដូរ?
2. ប្ដូរ \`isOpen\` ទៅ \`false\`។
3. លុប \`{ }\` ជុំវិញ \`name\`។ ឥឡូវអ្នកឃើញពាក្យ «name» ព្រោះវាក្លាយជាអក្សរធម្មតា។

### អ្វីអាចដាក់ក្នុងវង់ក្រចក?

អ្វីក៏ដោយដែល **ឲ្យតម្លៃមួយ**៖ អថេរ ការគណនា ការហៅអនុគមន៍ \`? :\` ឬ \`&&\`។

\`if\` និង \`for\` ដាក់ក្នុង \`{ }\` មិនបានទេ ព្រោះវាជាជំហាន មិនមែនតម្លៃ។ សរសេរ \`if\` នៅ **មុន** \`return\` ឬប្រើ \`? :\`។

${table(
  ['តម្លៃក្នុងវង់ក្រចក', 'អ្វីដែលឃើញ'],
  [
    ['អក្សរ ឬលេខ', 'បង្ហាញវា'],
    ['`true`, `false`, `null`, `undefined`', 'មិនឃើញអ្វីសោះ'],
    ['បញ្ជី', 'បង្ហាញធាតុម្ដងមួយ'],
    ['វត្ថុ', 'កំហុស! ជ្រើសផ្នែកមួយ ដូចជា `dish.name`'],
  ],
)}

## ច្បាប់ទី 1៖ tag មេតែមួយ

\`return\` ឲ្យតម្លៃ **មួយ** ដូច្នេះ JSX ត្រូវមាន tag មេតែមួយ។ កូដនេះខូច។ ចុច Run រួចអានសារ៖

${playReact(`
export default function App() {
  return (
    <h1>សៀវភៅ</h1>
    <p>មាន 3 ក្បាល</p>
  );
}
`)}

កែដោយដាក់ទាំងពីរក្នុង \`<div>…</div>\`។

បើអ្នកមិនចង់បាន \`div\` បន្ថែមក្នុងទំព័រ ប្រើ tag ទទេ \`<>…</>\` ហៅថា **Fragment**៖

${playReact(`
export default function App() {
  return (
    <>
      <h1>សៀវភៅ</h1>
      <p>មាន 3 ក្បាល</p>
    </>
  );
}
`)}

## ច្បាប់ទី 2៖ បិទ tag គ្រប់

HTML ឲ្យយើងសរសេរ \`<br>\` និង \`<img>\` ដោយមិនបិទ។ ក្នុង JSX tag ដែលគ្មានអ្វីខាងក្នុង ត្រូវបញ្ចប់ដោយ \`/>\`៖

${table(
  ['HTML', 'JSX'],
  [
    ['`<br>`', '`<br />`'],
    ['`<input type="text">`', '`<input type="text" />`'],
    ['`<img src="a.jpg" alt="ផ្ទះ">`', '`<img src="a.jpg" alt="ផ្ទះ" />`'],
  ],
)}

## ច្បាប់ទី 3៖ ឈ្មោះ attribute ខ្លះប្ដូរ

JSX ជា JavaScript ហើយ JavaScript មានពាក្យ \`class\` និង \`for\` រួចហើយ។ ដូច្នេះ JSX ប្រើឈ្មោះផ្សេង៖

${table(
  ['HTML', 'JSX'],
  [
    ['`class="card"`', '`className="card"`'],
    ['`<label for="name">`', '`<label htmlFor="name">`'],
    ['`onclick="…"`', '`onClick={…}`'],
    ['`maxlength="10"`', '`maxLength={10}`'],
  ],
)}

ឈ្មោះដែលមានពីរពាក្យ ប្រើអក្សរធំនៅពាក្យទីពីរ។ ករណីលើកលែង៖ \`aria-label\` និង \`data-…\` នៅដដែល។

### ឧទាហរណ៍៖ អក្សរ ឬតម្លៃ?

${playReact(`
export default function App() {
  const site = "https://react.dev";
  const limit = 10;

  return (
    <>
      <label htmlFor="name">ឈ្មោះ (យ៉ាងច្រើន {limit} តួ)</label>
      <br />
      <input id="name" type="text" maxLength={limit} />
      <p>
        <a href={site}>គេហទំព័ររបស់ React</a>
      </p>
    </>
  );
}
`)}

- \`type="text"\` ប្រើសញ្ញាសម្រង់ ព្រោះវាជាអក្សរថេរ។
- \`href={site}\` ប្រើ \`{ }\` ព្រោះវាជាអថេរ។
- **កុំប្រើទាំងពីរ**៖ \`href="{site}"\` ជាអក្សរ «{site}» មិនមែនអាសយដ្ឋានទេ។

## តុបតែង

### ឧទាហរណ៍៖ className និង Tailwind

អ្វីដែលអ្នករៀនក្នុងវគ្គ Tailwind ប្រើបានទាំងអស់។ គ្រាន់តែប្ដូរ \`class\` ទៅ \`className\`៖

${playReact(
  `
export default function App() {
  const isNew = true;

  return (
    <div className="p-6">
      <div className="rounded-xl bg-white p-6 text-slate-900 shadow-md">
        <h2 className="text-xl font-bold leading-relaxed">នំបញ្ចុក</h2>
        <p className="text-slate-600">សម្លត្រី និងបន្លែស្រស់</p>
        <p className={isNew ? "font-bold text-green-700" : "text-slate-600"}>
          {isNew ? "មុខម្ហូបថ្មី!" : "6000 រៀល"}
        </p>
      </div>
    </div>
  );
}
`,
  { css: TAILWIND_CSS },
)}

បន្ទាត់ក្នុង \`style.css\` បើក Tailwind ដូចក្នុងគម្រោងចុងក្រោយនៃវគ្គមុន។ សាកប្ដូរ \`isNew\` ទៅ \`false\`៖ class និងអក្សរប្ដូរជាមួយគ្នា។

### style ត្រូវការវត្ថុ

ក្នុង JSX \`style\` មិនមែនជាអក្សរទេ វាជា **វត្ថុ**៖

${playReact(`
export default function App() {
  const percent = 70;

  return (
    <>
      <p>អានបាន {percent}%</p>
      <div style={{ backgroundColor: "#cbd5e1", borderRadius: 8 }}>
        <div
          style={{
            width: \`\${percent}%\`,
            height: 16,
            backgroundColor: "#15803d",
            borderRadius: 8,
          }}
        />
      </div>
    </>
  );
}
`)}

វង់ក្រចកពីរជាន់ \`{{ }}\` មិនមែនជាសញ្ញាថ្មីទេ៖ ជាន់ក្រៅបើកបង្អួចទៅ JavaScript ជាន់ក្នុងជាវត្ថុ។ \`background-color\` ក្លាយជា \`backgroundColor\` ហើយលេខធម្មតាមានន័យថា px។

ប្រើ \`className\` ជាធម្មតា។ ទុក \`style\` សម្រាប់តម្លៃដែល **គណនា** ដូចជាប្រវែងរបារនេះ។

## កំណត់ចំណាំក្នុង JSX

កំណត់ចំណាំក៏ត្រូវនៅក្នុង \`{ }\` ដែរ៖

${code(
  `
return (
  <div>
    {/* ផ្នែកនេះសម្រាប់ចំណងជើង */}
    <h1>សួស្ដី</h1>
  </div>
);
`,
  'jsx',
)}

## កំហុសដែលជួបញឹកញាប់

- **\`class\` ជំនួស \`className\`** — ទំព័រអាចនៅតែដើរ តែ React ព្រមានក្នុង Console។
- **បង្ហាញវត្ថុទាំងមូល** — \`{dish}\` ធ្វើឲ្យទំព័រទទេ។ សរសេរ \`{dish.name}\`។
- **ដកឃ្លាបាត់** — ពេលចុះបន្ទាត់រវាងអក្សរ និង tag ដកឃ្លាបាត់។ បន្ថែម \`{" "}\` ត្រង់កន្លែងដែលត្រូវការ។

កូដនេះមានកំហុសទាំងពីរខាងដើម។ កំហុសធំបញ្ឈប់ React ដូច្នេះអ្នកឃើញវាមុន។ កែវា ចុច Run ម្ដងទៀត រួចអានការព្រមានទីពីរ៖

${playReact(`
export default function App() {
  const dish = { name: "អាម៉ុក", price: 12000 };

  return (
    <div class="card">
      <h2>{dish}</h2>
      <p>{dish.price} រៀល</p>
    </div>
  );
}
`)}

ចម្លើយ៖ \`className="card"\` និង \`{dish.name}\`។
`,
  task: `
ខាងក្រោមជា HTML ពីវគ្គមុន។ យកវាមកធ្វើជា JSX៖

${code(
  `
<h1>សៀវភៅប្រចាំខែ</h1>
<img src="images/book.jpg" alt="ក្របសៀវភៅ">
<label for="qty">ចំនួន</label>
<input id="qty" type="text" maxlength="2">
<p class="price">15000 រៀល</p>
`,
  'html',
)}

1. ចម្លងវាទៅក្នុង \`return ( )\` ខាងក្រោម ហើយដាក់ក្នុង Fragment តែមួយ។ ចោលបន្ទាត់ \`img\` ហើយសរសេរ \`<p>📘</p>\` ជំនួស។
2. កែ tag និង attribute ឲ្យត្រូវច្បាប់ JSX។
3. ប្រើ \`book.title\` និង \`book.price\` ជំនួសអក្សរដែលសរសេរដោយដៃ។
4. បើ \`book.stock\` ស្មើ 0 បង្ហាញ «អស់ពីស្តុក» បើមិនដូច្នោះ បង្ហាញ «នៅសល់ 4 ក្បាល» ដោយយកលេខពីវត្ថុ។

${playReact(`
export default function App() {
  const book = { title: "រឿងព្រេងខ្មែរ", price: 15000, stock: 4 };

  return (
    <>
      <h1>សៀវភៅប្រចាំខែ</h1>
    </>
  );
}
`)}

ពេលធ្វើរួច ប្ដូរ \`stock\` ទៅ 0 ដើម្បីសាក ហើយពិនិត្យថា Console ទទេ។
`,
  answer: `
${playReact(`
export default function App() {
  const book = { title: "រឿងព្រេងខ្មែរ", price: 15000, stock: 4 };

  return (
    <>
      <h1>សៀវភៅប្រចាំខែ៖ {book.title}</h1>
      <p>📘</p>
      <label htmlFor="qty">ចំនួន</label>{" "}
      <input id="qty" type="text" maxLength={2} />
      <p className="price">{book.price} រៀល</p>
      <p>{book.stock === 0 ? "អស់ពីស្តុក" : \`នៅសល់ \${book.stock} ក្បាល\`}</p>
    </>
  );
}
`)}

អ្វីដែលប្ដូរ៖ Fragment ជា tag មេ \`input\` បិទដោយ \`/>\` ហើយ \`for\`, \`maxlength\` និង \`class\` ក្លាយជា \`htmlFor\`, \`maxLength\` និង \`className\`។
`,
  keyPoints: [
    'JSX មើលទៅដូច HTML តែវាជា JavaScript។',
    '`{ }` បង្ហាញតម្លៃណាមួយ តែមិនទទួល `if` ឬ `for` ទេ។',
    'JSX ត្រូវមាន tag មេតែមួយ។ ប្រើ `<>…</>` បើមិនចង់បាន `div`។',
    'បិទ tag គ្រប់ ដូចជា `<br />` និង `<input />`។',
    'ប្រើ `className` និង `htmlFor` ជំនួស `class` និង `for`។',
    '`style` ទទួលវត្ថុ ដូចជា `style={{ height: 16 }}`។',
  ],
  questions: [
    mc(
      'កូដណាបង្ហាញតម្លៃរបស់អថេរ `name` ក្នុង JSX?',
      [
        ['`<h1>{name}</h1>`', true],
        ['`<h1>name</h1>`', false],
        ['`<h1>"name"</h1>`', false],
        ['`<h1>$name</h1>`', false],
      ],
      '`{ }` បើកបង្អួចទៅ JavaScript។ បើគ្មានវា `name` ជាអក្សរធម្មតា។',
    ),
    mc(
      'ក្នុង JSX តើប្រើអ្វីជំនួស `class`?',
      [
        ['`className`', true],
        ['`classname`', false],
        ['`cssClass`', false],
        ['`styleName`', false],
      ],
      '`className` មាន `N` ធំ ព្រោះ `class` ជាពាក្យរបស់ JavaScript រួចហើយ។',
    ),
    mc(
      'តើ tag ណាត្រឹមត្រូវក្នុង JSX?',
      [
        ['`<input type="text" />`', true],
        ['`<input type="text">`', false],
        ['`<br>`', false],
        ['`<img src="a.jpg">`', false],
      ],
      'tag ដែលគ្មានអ្វីខាងក្នុង ត្រូវបញ្ចប់ដោយ `/>`។',
    ),
    mc(
      'អ្នកចង់ `return` `h1` និង `p` ដោយមិនបន្ថែម `div`។ តើប្រើអ្វី?',
      [
        ['Fragment គឺ `<>…</>`', true],
        ['`return` ពីរដង', false],
        ['សញ្ញា `,` រវាង tag', false],
        ['`<br />` រវាង tag', false],
      ],
      'Fragment រួម tag ជាមួយគ្នា ដោយមិនបន្ថែមធាតុក្នុងទំព័រ។',
    ),
    mc(
      'អ្វីមិនអាចដាក់ក្នុង `{ }` របស់ JSX បានទេ?',
      [
        ['`if (isOpen) { … }`', true],
        ['`price * 3`', false],
        ['`isOpen ? "បើក" : "បិទ"`', false],
        ['`name.length`', false],
      ],
      '`if` ជាជំហាន មិនមែនតម្លៃទេ។ ប្រើ `? :` ឬសរសេរ `if` មុន `return`។',
    ),
    mc(
      'កូដណាដាក់ពណ៌ដោយ `style` ត្រឹមត្រូវ?',
      [
        ['`<p style={{ color: "red" }}>`', true],
        ['`<p style="color: red">`', false],
        ['`<p style={color: "red"}>`', false],
        ['`<p style=(color, red)>`', false],
      ],
      'ជាន់ក្រៅបើកបង្អួច ជាន់ក្នុងជាវត្ថុ។',
    ),
    trueFalse(
      '`href="{site}"` ប្រើតម្លៃរបស់អថេរ `site`។',
      false,
      'ក្នុងសញ្ញាសម្រង់ វាជាអក្សរធម្មតា។ សរសេរ `href={site}`។',
    ),
    trueFalse(
      '`{false}` ក្នុង JSX មិនបង្ហាញអ្វីលើទំព័រទេ។',
      true,
      'React មិនបង្ហាញ `true`, `false`, `null` និង `undefined`។',
    ),
    trueFalse(
      'បើ `dish` ជាវត្ថុ `<p>{dish}</p>` បង្ហាញព័ត៌មានទាំងអស់របស់វា។',
      false,
      'React បង្ហាញវត្ថុទាំងមូលមិនបានទេ។ ជ្រើសផ្នែកមួយ ដូចជា `dish.name`។',
    ),
    fillBlank(
      'បំពេញ attribute៖ `<label ____="email">` ភ្ជាប់ label ទៅ input ដែលមាន `id="email"` ក្នុង JSX។',
      ['htmlFor'],
      'HTML ប្រើ `for` តែ JSX ប្រើ `htmlFor`។',
    ),
  ],
});
