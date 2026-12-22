import {
  fillBlank,
  lesson,
  mc,
  playJs,
  table,
  trueFalse,
} from '../helpers.mjs';

export const JS_OBJECTS = lesson({
  title: 'ពណ៌នារបស់មួយ៖ Object',
  slug: 'js-objects',
  minutes: 45,
  objectives: [
    'បង្កើតវត្ថុដែលមានឈ្មោះ និងតម្លៃ។',
    'អាន ប្ដូរ និងបន្ថែមលក្ខណៈរបស់វត្ថុ។',
    'ជ្រើសរើសរវាង Array និង Object។',
  ],
  body: `
## កាតសិស្ស

កាតសិស្សមួយមានព័ត៌មានច្រើន៖ ឈ្មោះ អាយុ ថ្នាក់។ បើប្រើបញ្ជី \`["ម៉ាលី", 15, "10A"]\` តើលេខ 15 ជាអាយុ ឬជាលេខតុ? គ្មាននរណាដឹង!

**Object** (វត្ថុ) ដាក់ **ស្លាក** លើតម្លៃនីមួយៗ៖

### ឧទាហរណ៍៖ កាតសិស្សក្នុងកូដ

${playJs(`
const student = {
  name: "ម៉ាលី",
  age: 15,
  isPresent: true,
};

console.log(student.name);
console.log(student.age);
console.log(student);
`)}

${table(
  ['ផ្នែក', 'ន័យ'],
  [
    ['`{ }`', 'បង្កើតវត្ថុ'],
    ['`name`', 'ឈ្មោះលក្ខណៈ (property)'],
    ['`:`', 'ញែកឈ្មោះ និងតម្លៃ'],
    ['`,`', 'ចប់លក្ខណៈមួយ'],
    ['`student.name`', 'យកតម្លៃ។ អាន `.` ថា «របស់»៖ ឈ្មោះរបស់សិស្ស'],
  ],
)}

ក្នុងវត្ថុប្រើ \`:\` មិនមែន \`=\` ទេ។

អ្នកធ្លាប់ប្រើ \`.\` រួចហើយ៖ \`console.log\` និង \`list.length\`។ \`console\` ក៏ជាវត្ថុមួយដែរ!

## ប្ដូរ និងបន្ថែម

### ឧទាហរណ៍៖ ខួបកំណើត

${playJs(`
const student = { name: "ម៉ាលី", age: 15 };

student.age += 1;
student.phone = "012 000 000";

console.log(student.age);
console.log(student);
`)}

- លក្ខណៈមានហើយ៖ តម្លៃប្ដូរ។
- លក្ខណៈមិនទាន់មាន៖ វាត្រូវបានបង្កើត។

ដូចបញ្ជី វត្ថុ \`const\` ប្ដូរខាងក្នុងបាន។

## ពេលគ្មានលក្ខណៈនោះ

### ឧទាហរណ៍៖ undefined ម្ដងទៀត

${playJs(`
const book = { title: "ទុំទាវ", price: 12000 };

console.log(book.author);
console.log(book.Price);
console.log(book.author.length);
`)}

- \`book.author\` គ្មាន ដូច្នេះ \`undefined\`។
- \`book.Price\` អក្សរធំ ដូច្នេះ \`undefined\` ដែរ។ ប្រយ័ត្នអក្ខរាវិរុទ្ធ!
- បន្ទាត់ចុងក្រោយ៖ \`undefined\` គ្មានលក្ខណៈទេ ដូច្នេះ \`TypeError\`។

សារ \`Cannot read properties of undefined (reading 'length')\` ជាសារដែលអ្នកនឹងឃើញញឹកញាប់បំផុតមួយ។ វាប្រាប់ថា **អ្វីនៅខាងឆ្វេងចំណុច** គឺ \`undefined\`។

## វត្ថុ និងអនុគមន៍

ផ្ញើវត្ថុតែមួយ ជំនួសតម្លៃច្រើន៖

### ឧទាហរណ៍៖ ណែនាំខ្លួន

${playJs(`
function introduce(person) {
  return \`\${person.name} អាយុ \${person.age} ឆ្នាំ\`;
}

const teacher = { name: "គ្រូសុភា", age: 34 };

console.log(introduce(teacher));
console.log(introduce({ name: "ដារ៉ា", age: 16 }));
`)}

មិនចាំបាច់ចាំលំដាប់ទេ ព្រោះតម្លៃនីមួយៗមានស្លាក។

## បញ្ជីក្នុងវត្ថុ

តម្លៃអាចជាបញ្ជី ឬវត្ថុមួយទៀត៖

### ឧទាហរណ៍៖ ភោជនីយដ្ឋាន

${playJs(`
const restaurant = {
  name: "បាយសាច់ជ្រូកពូថា",
  dishes: ["បាយសាច់ជ្រូក", "គុយទាវ"],
  address: { street: "ផ្លូវ 60", city: "ភ្នំពេញ" },
};

console.log(restaurant.dishes[0]);
console.log(restaurant.address.city);
`)}

អានពីឆ្វេងទៅស្ដាំ ម្ដងមួយជំហាន៖ ភោជនីយដ្ឋាន → អាសយដ្ឋាន → ទីក្រុង។

## បញ្ជី ឬវត្ថុ?

${table(
  ['', 'Array `[ ]`', 'Object `{ }`'],
  [
    ['សម្រាប់', 'របស់ដូចគ្នា **ច្រើន**', 'របស់ **មួយ** មានព័ត៌មានច្រើន'],
    ['យកតម្លៃដោយ', 'លេខរៀង៖ `list[0]`', 'ឈ្មោះ៖ `student.age`'],
    ['ឧទាហរណ៍', 'ឈ្មោះសិស្សទាំងអស់', 'ព័ត៌មានសិស្សម្នាក់'],
  ],
)}

## កំហុសដែលជួបញឹកញាប់

- **\`name = "ម៉ាលី"\` ក្នុង \`{ }\`** — ប្រើ \`:\`។
- **ភ្លេច \`,\` រវាងលក្ខណៈ** — \`SyntaxError\` នៅបន្ទាត់បន្ទាប់។
- **\`student[name]\`** — កុំព្យូទ័ររកអថេរឈ្មោះ \`name\`។ ប្រើ \`student.name\`។
- **\`student.length\`** — វត្ថុគ្មាន \`length\` ទេ ដូច្នេះ \`undefined\`។
- **\`"វត្ថុ៖ " + student\`** — បង្ហាញ \`[object Object]\`។ ប្រើ \`console.log("វត្ថុ", student)\`។
`,
  task: `
បង្កើតវត្ថុ \`phone\` សម្រាប់ហាងលក់ទូរស័ព្ទ៖

1. លក្ខណៈ៖ \`brand\` (អក្សរ), \`price\` (លេខ), \`colors\` (បញ្ជី), \`inStock\` (\`true\`/\`false\`)។
2. បញ្ចុះតម្លៃ 100000 រៀល។
3. បន្ថែមពណ៌មួយទៀតក្នុង \`colors\`។
4. សរសេរអនុគមន៍ \`describe(item)\` ដែលប្រគល់ប្រយោគមួយ៖ ម៉ាក តម្លៃ និងចំនួនពណ៌។ បើអស់ពីស្តុក ប្រគល់ \`អស់ពីស្តុក\`។

${playJs(`
const phone = {

};
`)}
`,
  answer: `
${playJs(`
const phone = {
  brand: "អង្គរផូន",
  price: 900000,
  colors: ["ខ្មៅ", "ស"],
  inStock: true,
};

phone.price -= 100000;
phone.colors.push("ខៀវ");

function describe(item) {
  if (!item.inStock) {
    return "អស់ពីស្តុក";
  }
  return \`\${item.brand}៖ \${item.price} រៀល មាន \${item.colors.length} ពណ៌\`;
}

console.log(describe(phone));

phone.inStock = false;
console.log(describe(phone));
`)}

\`phone.colors\` ជាបញ្ជី ដូច្នេះប្រើ \`push\` និង \`length\` បានដូចបញ្ជីធម្មតា។
`,
  keyPoints: [
    'Object ពណ៌នារបស់មួយ ដោយឈ្មោះ និងតម្លៃ។',
    'ប្រើ `:` ក្នុងវត្ថុ និង `.` ដើម្បីយកតម្លៃ។',
    'លក្ខណៈដែលគ្មានឲ្យ `undefined`។',
    'តម្លៃក្នុងវត្ថុអាចជាបញ្ជី ឬវត្ថុមួយទៀត។',
    'របស់ច្រើនប្រើ Array។ របស់មួយប្រើ Object។',
  ],
  questions: [
    mc(
      '`const cat = { name: "មីម៉ៅ", age: 3 };` តើយកអាយុយ៉ាងណា?',
      [
        ['`cat.age`', true],
        ['`cat[1]`', false],
        ['`age.cat`', false],
        ['`cat(age)`', false],
      ],
      '`.` អានថា «របស់»។',
    ),
    mc(
      'កូដណាបង្កើតវត្ថុត្រឹមត្រូវ?',
      [
        ['`{ name: "សុខា", age: 12 }`', true],
        ['`{ name = "សុខា", age = 12 }`', false],
        ['`[ name: "សុខា", age: 12 ]`', false],
        ['`{ "សុខា", 12 }`', false],
      ],
      'ក្នុង `{ }` ប្រើ `:` រវាងឈ្មោះ និងតម្លៃ។',
    ),
    mc(
      '`const a = { x: 1 }; a.y = 5;` តើ `a` មានលក្ខណៈប៉ុន្មាន?',
      [
        ['2', true],
        ['1', false],
        ['5', false],
        ['0', false],
      ],
      '`y` មិនទាន់មាន ដូច្នេះវាត្រូវបានបង្កើត។',
    ),
    mc(
      '`const b = { title: "រឿង" };` តើ `b.price` ឲ្យអ្វី?',
      [
        ['`undefined`', true],
        ['`0`', false],
        ['`"រឿង"`', false],
        ['សារកំហុស', false],
      ],
      'លក្ខណៈគ្មាន ឲ្យ `undefined`។',
    ),
    mc(
      'សម្រាប់ព័ត៌មានឡានមួយ (ម៉ាក ពណ៌ ឆ្នាំ) គួរប្រើអ្វី?',
      [
        ['Object', true],
        ['Array', false],
        ['រង្វិលជុំ', false],
        ['Boolean', false],
      ],
      'របស់មួយមានព័ត៌មានច្រើនដែលត្រូវការស្លាក។',
    ),
    mc(
      '`const s = { tags: ["ក", "ខ"] };` តើ `s.tags[1]` ឲ្យអ្វី?',
      [
        ['`"ខ"`', true],
        ['`"ក"`', false],
        ['`["ក", "ខ"]`', false],
        ['`undefined`', false],
      ],
      'យកបញ្ជី `tags` សិន រួចតម្លៃលេខរៀង 1។',
    ),
    trueFalse(
      '`student.Name` និង `student.name` ជាលក្ខណៈតែមួយ។',
      false,
      'អក្សរធំ និងអក្សរតូចខុសគ្នា។',
    ),
    trueFalse(
      'អាចប្ដូរតម្លៃលក្ខណៈរបស់វត្ថុដែលបង្កើតដោយ `const`។',
      true,
      '`const` ហាមតែជំនួសវត្ថុទាំងមូល។',
    ),
    trueFalse(
      '`Cannot read properties of undefined` មានន័យថាអ្វីនៅខាងឆ្វេងចំណុចគឺ `undefined`។',
      true,
      'ពិនិត្យឈ្មោះមុនចំណុចចុងក្រោយ។',
    ),
    fillBlank(
      'បំពេញសញ្ញា៖ `const car = { color__ "ក្រហម" };`',
      [':'],
      '`:` ញែកឈ្មោះលក្ខណៈ និងតម្លៃ។',
    ),
  ],
});
