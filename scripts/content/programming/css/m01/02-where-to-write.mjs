import {
  code,
  fillBlank,
  lesson,
  mc,
  playCss,
  table,
  trueFalse,
} from '../helpers.mjs';

export const CSS_WHERE_TO_WRITE = lesson({
  title: 'សរសេរ CSS នៅកន្លែងណា?',
  slug: 'css-where-to-write',
  minutes: 40,
  objectives: [
    'ស្គាល់កន្លែងបីដែលអាចសរសេរ CSS។',
    'ភ្ជាប់ឯកសារ `style.css` ទៅទំព័រដោយ `<link>`។',
    'ពន្យល់ហេតុអ្វីឯកសារ CSS ដាច់ដោយឡែកល្អជាង។',
  ],
  body: `
## កន្លែងបី

${table(
  ['កន្លែង', 'សរសេរនៅណា?', 'មានប្រសិទ្ធភាពលើ'],
  [
    ['Inline', 'ក្នុង attribute `style` របស់ tag', 'ធាតុមួយ'],
    ['Internal', 'ក្នុង `<style>` ក្នុង `<head>`', 'ទំព័រមួយ'],
    ['External', 'ក្នុងឯកសារ `style.css`', 'គ្រប់ទំព័រដែលភ្ជាប់វា'],
  ],
)}

ស្រមៃថាសាលាមានច្បាប់ឯកសណ្ឋាន។ **Inline** ដូចជាទៅប្រាប់សិស្សម្នាក់ៗ។ **Internal** ដូចជាបិទប្រកាសក្នុងថ្នាក់មួយ។ **External** ដូចជាច្បាប់រួមរបស់សាលាទាំងមូល។

## Inline៖ ក្នុង tag

${code('<p style="color: red;">ប្រយ័ត្ន! ជាន់រអិល។</p>')}

មិនមាន selector ឬ \`{ }\` ទេ ព្រោះវាតុបតែងតែ tag នោះ។ បើអ្នកមាន 50 កថាខណ្ឌ អ្នកត្រូវសរសេរ 50 ដង។ ដូច្នេះ **ជៀសវាងវា**។

## Internal៖ ក្នុង style

${code(`
<head>
  <style>
    p {
      color: red;
    }
  </style>
</head>
`)}

អ្នកធ្លាប់ឃើញវាក្នុងវគ្គ HTML។ វាល្អសម្រាប់សាកល្បង ឬទំព័រតែមួយ។

## External៖ ឯកសារ style.css

នេះជាវិធីដែលគេហទំព័រស្ទើរតែទាំងអស់ប្រើ។ មានពីរជំហាន៖

**1. បង្កើត \`style.css\`** ក្បែរ \`index.html\`។ ក្នុងនោះមាន **តែច្បាប់ CSS** គ្មាន \`<style>\` ទេ។

${code(
  `
my-website/
  index.html
  about.html
  contact.html
  style.css
`,
  'text',
)}

**2. ភ្ជាប់វា** ក្នុង \`<head>\` របស់ទំព័រនីមួយៗ៖

${code('<link rel="stylesheet" href="style.css">')}

- \`rel="stylesheet"\` ប្រាប់ថាឯកសារនេះជា CSS។
- \`href="style.css"\` ប្រាប់ថាឯកសារនៅណា។
- \`<link>\` គ្មាន tag បិទទេ។

### ឧទាហរណ៍៖ ទំព័រពេញ ជាមួយ style.css

${playCss(
  `
<!DOCTYPE html>
<html lang="km">
  <head>
    <meta charset="UTF-8">
    <title>បណ្ណាល័យសាលា</title>
    <link rel="stylesheet" href="style.css">
  </head>
  <body>
    <h1>បណ្ណាល័យសាលា</h1>
    <p>បើកពីម៉ោង 7 ព្រឹក ដល់ម៉ោង 5 ល្ងាច។</p>
  </body>
</html>
`,
  `
body {
  background-color: ivory;
  color: black;
}

h1 {
  color: teal;
}
`,
)}

សាកពិសោធន៍៖ ចុច \`index.html\` លុបបន្ទាត់ \`<link>\` រួចចុច **ដំណើរការ (Run)**។ រូបរាងបាត់ទាំងអស់! CSS នៅដដែល តែទំព័រលែងដឹងថាវានៅណា។ ចុច **កូដដើម (Reset)** ដើម្បីយកវាមកវិញ។

> ក្នុងកន្លែងសរសេរកូដនេះ ឧទាហរណ៍ខ្លីៗដែលគ្មាន \`<head>\` ត្រូវបានភ្ជាប់ទៅ \`style.css\` ឲ្យអ្នកដោយស្វ័យប្រវត្តិ។ ក្នុង folder របស់អ្នក អ្នកត្រូវសរសេរ \`<link>\` ជានិច្ច។

## ហេតុអ្វី External ល្អជាង?

- **កែម្ដង ប្ដូរគ្រប់ទំព័រ។** គេហទំព័រ 20 ទំព័រ អាចប្ដូរពណ៌ដោយកែបន្ទាត់តែមួយ។
- **HTML ស្អាត។** ខ្លឹមសារ និងរូបរាងនៅដាច់ពីគ្នា។
- **បើកលឿន។** Browser រក្សាទុក \`style.css\` ហើយប្រើវាម្ដងទៀតក្នុងទំព័របន្ទាប់។

ចាប់ពីពេលនេះ យើងប្រើ \`style.css\` ជានិច្ច។

## កំហុសដែលជួបញឹកញាប់

- **ឈ្មោះមិនដូចគ្នា** — ឯកសារឈ្មោះ \`style.css\` តែសរសេរ \`href="styles.css"\`។
- **ភ្លេច \`rel="stylesheet"\`** — browser មិនប្រើឯកសារជា CSS ទេ។
- **ដាក់ \`<style>\` ក្នុង \`style.css\`** — ឯកសារ CSS មិនមែន HTML ទេ។
- **Folder ខុស** — បើ CSS នៅក្នុង folder \`css\` សរសេរ \`href="css/style.css"\`។
- **ភ្លេច save** — រក្សាទុក **ឯកសារទាំងពីរ** រួច refresh browser។

### ឧទាហរណ៍៖ រកកំហុស

CSS ត្រឹមត្រូវ តែទំព័រគ្មានពណ៌។ រកកំហុសក្នុង \`index.html\`៖

${playCss(
  `
<!DOCTYPE html>
<html lang="km">
  <head>
    <meta charset="UTF-8">
    <title>ក្លឹបបាល់ទះ</title>
    <link rel="stylesheet" href="styles.css">
  </head>
  <body>
    <h1>ក្លឹបបាល់ទះ</h1>
    <p>ហាត់រៀងរាល់ល្ងាចថ្ងៃសុក្រ។</p>
  </body>
</html>
`,
  `
h1 {
  color: white;
  background-color: green;
}
`,
)}

ឈ្មោះមាន \`s\` លើស៖ ត្រូវជា \`style.css\`។
`,
  task: `
ទំព័រនេះប្រើ inline CSS គ្រប់កន្លែង។ ធ្វើឲ្យវាស្អាត៖

1. បន្ថែម \`<link>\` ទៅ \`style.css\` ក្នុង \`<head>\`។
2. លុប attribute \`style\` ទាំងអស់។
3. សរសេរច្បាប់ដូចគ្នាក្នុង \`style.css\`។

ទំព័រត្រូវមើលទៅដូចដើម។

${playCss(
  `
<!DOCTYPE html>
<html lang="km">
  <head>
    <meta charset="UTF-8">
    <title>ហាងផ្កា</title>
  </head>
  <body>
    <h1 style="color: deeppink;">ហាងផ្កាម្លិះ</h1>
    <p style="font-size: 18px;">ផ្កាស្រស់រៀងរាល់ថ្ងៃ។</p>
    <p style="font-size: 18px;">ដឹកជូនដល់ផ្ទះ។</p>
  </body>
</html>
`,
  '/* សរសេរច្បាប់របស់អ្នកនៅទីនេះ */',
)}
`,
  answer: `
${playCss(
  `
<!DOCTYPE html>
<html lang="km">
  <head>
    <meta charset="UTF-8">
    <title>ហាងផ្កា</title>
    <link rel="stylesheet" href="style.css">
  </head>
  <body>
    <h1>ហាងផ្កាម្លិះ</h1>
    <p>ផ្កាស្រស់រៀងរាល់ថ្ងៃ។</p>
    <p>ដឹកជូនដល់ផ្ទះ។</p>
  </body>
</html>
`,
  `
h1 {
  color: deeppink;
}

p {
  font-size: 18px;
}
`,
)}

ច្បាប់ \`p\` មួយតុបតែងកថាខណ្ឌទាំងពីរ។ បើបន្ថែមកថាខណ្ឌទីបី វាក៏បានរូបរាងដូចគ្នាភ្លាម។

**សម្រាប់គេហទំព័ររបស់អ្នក៖** បើអ្នកបានធ្វើគម្រោងវគ្គ HTML បើក \`style.css\` របស់អ្នក ហើយពិនិត្យថាទំព័រទាំងបីមាន \`<link>\`។
`,
  keyPoints: [
    'CSS អាចនៅ inline ក្នុង `<style>` ឬក្នុងឯកសារដាច់ដោយឡែក។',
    'ប្រើ `<link rel="stylesheet" href="style.css">` ក្នុង `<head>`។',
    'ឯកសារ `style.css` មានតែច្បាប់ CSS គ្មាន tag HTML ទេ។',
    'កែ `style.css` ម្ដង គ្រប់ទំព័រដែលភ្ជាប់វាប្ដូរតាម។',
  ],
  questions: [
    mc(
      'វិធីណាល្អបំផុតសម្រាប់គេហទំព័រ 10 ទំព័រ ដែលមានរូបរាងដូចគ្នា?',
      [
        ['ឯកសារ `style.css` មួយ ដែលទំព័រទាំងអស់ភ្ជាប់', true],
        ['Attribute `style` ក្នុង tag នីមួយៗ', false],
        ['`<style>` ដាច់ដោយឡែកក្នុងទំព័រនីមួយៗ', false],
        ['ឯកសារ CSS 10 ដែលមានកូដដូចគ្នា', false],
      ],
      'កែឯកសារតែមួយ ទំព័រទាំង 10 ប្ដូរតាម។',
    ),
    mc(
      'បន្ទាត់ `<link>` របស់ CSS ដាក់នៅណា?',
      [
        ['ក្នុង `<head>`', true],
        ['ក្នុង `<footer>`', false],
        ['ក្នុង `style.css`', false],
        ['មុន `<!DOCTYPE html>`', false],
      ],
      '`<head>` ផ្ទុកព័ត៌មានអំពីទំព័រ រួមទាំងឯកសារ CSS ដែលវាប្រើ។',
    ),
    mc(
      'កូដណាជា inline CSS?',
      [
        ['`<p style="color: red;">`', true],
        ['`<p color="red">`', false],
        ['`<style>p { color: red; }</style>`', false],
        ['`<link rel="stylesheet" href="style.css">`', false],
      ],
      'Inline CSS នៅក្នុង attribute `style` របស់ tag។',
    ),
    mc(
      'អ្វីគួរនៅក្នុងឯកសារ `style.css`?',
      [
        ['ច្បាប់ CSS ប៉ុណ្ណោះ', true],
        ['`<style>` និងច្បាប់ CSS', false],
        ['`<head>` និង `<body>`', false],
        ['ខ្លឹមសារទំព័រ', false],
      ],
      'ឯកសារ CSS មិនមែនជា HTML ដូច្នេះវាគ្មាន tag ទេ។',
    ),
    mc(
      'CSS នៅក្នុង folder `css`។ `href` ណាត្រឹមត្រូវពី `index.html`?',
      [
        ['`css/style.css`', true],
        ['`style.css/css`', false],
        ['`style.css`', false],
        ['`css.style`', false],
      ],
      'ចូល folder មុន រួចទើបឈ្មោះឯកសារ ដូចរូបភាព និងតំណ។',
    ),
    mc(
      'ទំព័រគ្មានរូបរាង ទោះ `style.css` ត្រឹមត្រូវ។ ត្រូវពិនិត្យអ្វីមុនគេ?',
      [
        ['ឈ្មោះឯកសារ និង `rel` ក្នុង `<link>`', true],
        ['ចំនួនកថាខណ្ឌ', false],
        ['ពណ៌របស់រូបភាព', false],
        ['ប្រវែង `<title>`', false],
      ],
      'បើតំណខុស browser រក CSS មិនឃើញទេ។',
    ),
    trueFalse(
      'Inline CSS ប្រើ selector និង `{ }`។',
      false,
      'វាមានតែ declaration ព្រោះវាតុបតែងតែ tag ដែលវានៅក្នុងនោះ។',
    ),
    trueFalse(
      'ទំព័រច្រើនអាចប្រើឯកសារ `style.css` តែមួយ។',
      true,
      'ទំព័រនីមួយៗគ្រាន់តែត្រូវការ `<link>` របស់ខ្លួន។',
    ),
    trueFalse(
      '`<link>` ត្រូវការ tag បិទ `</link>`។',
      false,
      '`<link>` គ្មានខ្លឹមសារ ដូច្នេះវាគ្មាន tag បិទទេ ដូច `<img>`។',
    ),
    fillBlank(
      'បំពេញ attribute ដែលប្រាប់ទីតាំងឯកសារ៖ `<link rel="stylesheet" ____="style.css">`',
      ['href', 'HREF', 'Href'],
      '`href` ប្រាប់ថាឯកសារនៅណា ដូចក្នុង `<a>`។',
    ),
  ],
});
