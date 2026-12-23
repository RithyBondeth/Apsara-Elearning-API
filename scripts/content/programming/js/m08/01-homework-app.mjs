import {
  code,
  fillBlank,
  lesson,
  mc,
  playPage,
  table,
  trueFalse,
} from '../helpers.mjs';

// The app grows step by step. Each editor joins the parts it needs, and the
// model answer adds the student's own features to all of them.
const join = (...parts) => parts.map((part) => part.trim()).join('\n\n');

const FORM_HTML = `
<form id="form">
  <label for="title">កិច្ចការ</label>
  <input id="title" required>
  <label for="subject">មុខវិជ្ជា</label>
  <select id="subject">
    <option>គណិតវិទ្យា</option>
    <option>រូបវិទ្យា</option>
    <option>ភាសាខ្មែរ</option>
  </select>
  <label for="due">ថ្ងៃផុតកំណត់</label>
  <input id="due" type="date" required>
  <button>បន្ថែម</button>
</form>
`;

const FILTERS_HTML = `
<div id="filters">
  <button type="button" data-filter="all" aria-pressed="true">ទាំងអស់</button>
  <button type="button" data-filter="todo" aria-pressed="false">នៅសល់</button>
  <button type="button" data-filter="done" aria-pressed="false">រួចរាល់</button>
</div>
`;

const LIST_HTML = `
<ul id="list"></ul>
<p id="summary" role="status"></p>
`;

const html = (...parts) => `<h1>កិច្ចការផ្ទះ</h1>\n${join(...parts)}`;

const STYLE = `
body {
  max-width: 32rem;
  margin: 0 auto;
  padding: 16px;
  background-color: #f8fafc;
  color: #0f172a;
}

label {
  display: block;
}

form input,
select {
  width: 100%;
  box-sizing: border-box;
  margin-bottom: 8px;
  padding: 8px;
}

ul {
  padding: 0;
  list-style: none;
}

li {
  display: flex;
  gap: 8px;
  align-items: center;
  margin-bottom: 8px;
  padding: 12px;
  background-color: white;
  color: #0f172a;
}

li label {
  flex: 1;
}

.done label {
  color: #64748b;
  text-decoration: line-through;
}

[aria-pressed="true"] {
  background-color: #0f766e;
  color: white;
}
`;

const SAMPLE = `
let tasks = [
  { id: 1, title: "លំហាត់ទី 5", subject: "គណិតវិទ្យា", due: "2027-01-08", done: false },
  { id: 2, title: "អានជំពូកទី 2", subject: "ភាសាខ្មែរ", due: "2027-01-05", done: true },
];
`;

const ELEMENTS = `
const form = document.querySelector("#form");
const list = document.querySelector("#list");
const summary = document.querySelector("#summary");
`;

const LOAD = `
const STORAGE_KEY = "homework";

function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch (error) {
    console.error(error);
    return [];
  }
}

let tasks = loadTasks();
`;

const CREATE_ROW_SIMPLE = `
function createRow(task) {
  const row = document.createElement("li");
  if (task.done) {
    row.classList.add("done");
  }

  const label = document.createElement("label");
  label.textContent = \`\${task.subject}៖ \${task.title} (\${task.due})\`;

  row.append(label);
  return row;
}
`;

const CREATE_ROW = `
function createRow(task) {
  const row = document.createElement("li");
  if (task.done) {
    row.classList.add("done");
  }

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.id = \`task-\${task.id}\`;
  checkbox.checked = task.done;
  checkbox.addEventListener("change", () => toggleTask(task.id));

  const label = document.createElement("label");
  label.htmlFor = checkbox.id;
  label.textContent = \`\${task.subject}៖ \${task.title} (\${task.due})\`;

  const remove = document.createElement("button");
  remove.textContent = "លុប";
  remove.setAttribute("aria-label", \`លុប \${task.title}\`);
  remove.addEventListener("click", () => removeTask(task.id));

  row.append(checkbox, label, remove);
  return row;
}
`;

const SHOW_SIMPLE = `
function show() {
  list.replaceChildren();
  for (const task of tasks) {
    list.append(createRow(task));
  }

  const left = tasks.filter((task) => !task.done).length;
  summary.textContent = \`នៅសល់ \${left} ក្នុងចំណោម \${tasks.length}\`;
}
`;

const ADD = `
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = document.querySelector("#title").value.trim();
  if (title === "") {
    return;
  }

  tasks.push({
    id: Date.now(),
    title: title,
    subject: document.querySelector("#subject").value,
    due: document.querySelector("#due").value,
    done: false,
  });

  form.reset();
  document.querySelector("#title").focus();
  UPDATE();
});
`;

const addWith = (name) => ADD.replace('UPDATE', name);

const changeWith = (name) => `
function toggleTask(id) {
  const task = tasks.find((one) => one.id === id);
  task.done = !task.done;
  ${name}();

  const checkbox = document.querySelector(\`#task-\${id}\`);
  if (checkbox) {
    checkbox.focus();
  }
}

function removeTask(id) {
  tasks = tasks.filter((one) => one.id !== id);
  ${name}();
}
`;

const UPDATE = `
function update() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  show();
}
`;

const FILTER = `
let filter = "all";
const filterButtons = document.querySelectorAll("#filters button");

function getVisibleTasks() {
  if (filter === "todo") {
    return tasks.filter((task) => !task.done);
  }
  if (filter === "done") {
    return tasks.filter((task) => task.done);
  }
  return tasks;
}

for (const button of filterButtons) {
  button.addEventListener("click", () => {
    filter = button.dataset.filter;
    for (const other of filterButtons) {
      other.setAttribute("aria-pressed", other === button);
    }
    show();
  });
}
`;

const SHOW = `
function show() {
  list.replaceChildren();
  for (const task of getVisibleTasks()) {
    list.append(createRow(task));
  }

  const left = tasks.filter((task) => !task.done).length;
  if (tasks.length === 0) {
    summary.textContent = "មិនទាន់មានកិច្ចការទេ។ បន្ថែមមួយនៅខាងលើ!";
  } else if (left === 0) {
    summary.textContent = "រួចរាល់ទាំងអស់ហើយ! 🎉";
  } else {
    summary.textContent = \`នៅសល់ \${left} ក្នុងចំណោម \${tasks.length}\`;
  }
}
`;

const START = `
show();
`;

export const JS_HOMEWORK_APP = lesson({
  title: 'គម្រោងទី 1៖ កម្មវិធីបញ្ជីកិច្ចការផ្ទះ',
  slug: 'js-homework-app',
  minutes: 150,
  objectives: [
    'បំបែកកម្មវិធីពិតមួយជាជំហានតូចៗ។',
    'ភ្ជាប់ទិន្នន័យ ទំព័រ ការចុច និងការចងចាំ ជាមួយគ្នា។',
    'សាកកម្មវិធីដោយបញ្ជីពិនិត្យ។',
  ],
  body: `
## អ្វីដែលអ្នកនឹងសង់

អបអរសាទរ អ្នកមកដល់ជំពូកចុងក្រោយ! ឥឡូវសង់កម្មវិធី **ពិត** ដែលអ្នកអាចប្រើរាល់ថ្ងៃ៖

- បន្ថែមកិច្ចការ មុខវិជ្ជា និងថ្ងៃផុតកំណត់
- ធីកពេលធ្វើរួច ហើយលុបអ្វីដែលមិនត្រូវការ
- ច្រោះមើលតែអ្វីដែលនៅសល់
- ចងចាំ ទោះបិទទំព័រ

កុំប្រញាប់។ ចែកវាជា ៣ ឬ ៤ ថ្ងៃ។ **រាល់ជំហានត្រូវដំណើរការ** មុនបន្តទៅជំហានក្រោយ។

## ជំហានទី 1៖ គិតពីទិន្នន័យ

មុនសរសេរកូដ សួរថា៖ កិច្ចការមួយមានព័ត៌មានអ្វីខ្លះ?

${table(
  ['លក្ខណៈ', 'ឧទាហរណ៍', 'សម្រាប់អ្វី?'],
  [
    ['`id`', '`1`', 'សម្គាល់កិច្ចការ ទោះឈ្មោះដូចគ្នា'],
    ['`title`', '`"លំហាត់ទី 5"`', 'អ្វីត្រូវធ្វើ'],
    ['`subject`', '`"គណិតវិទ្យា"`', 'មុខវិជ្ជា'],
    ['`due`', '`"2027-01-08"`', 'ថ្ងៃផុតកំណត់'],
    ['`done`', '`false`', 'រួចឬនៅ'],
  ],
)}

ហេតុអ្វី \`id\`? បើមាន «លំហាត់ទី 5» ពីរ ហើយអ្នកលុបតាមឈ្មោះ ទាំងពីរបាត់!

លំនាំរបស់កម្មវិធីទាំងមូល៖ **ប្ដូរ \`tasks\` → រក្សាទុក → បង្ហាញ**។

## ជំហានទី 2៖ បង្ហាញបញ្ជី

ចាប់ផ្ដើមពីទិន្នន័យសាក។ មិនទាន់មានទម្រង់ មិនទាន់មានប៊ូតុង៖

### ឧទាហរណ៍៖ ពីទិន្នន័យទៅទំព័រ

${playPage(
  html(LIST_HTML),
  join(
    SAMPLE,
    ELEMENTS.replace(/const form.*\n/, ''),
    CREATE_ROW_SIMPLE,
    SHOW_SIMPLE,
    START,
  ),
  STYLE,
)}

យើងបំបែកអនុគមន៍ពីរ៖ \`createRow\` បង្កើត **មួយជួរ** ហើយ \`show\` បង្ហាញ **ទាំងអស់**។ ប្ដូរ \`done\` ក្នុងទិន្នន័យ រួចដំណើរការ។

## ជំហានទី 3៖ បន្ថែមកិច្ចការ

### ឧទាហរណ៍៖ ទម្រង់បន្ថែម

${playPage(
  html(FORM_HTML, LIST_HTML),
  join(
    SAMPLE,
    ELEMENTS,
    CREATE_ROW_SIMPLE,
    SHOW_SIMPLE,
    addWith('show'),
    START,
  ),
  STYLE,
)}

- \`Date.now()\` ឲ្យលេខដែលខុសគ្នារាល់ពេល ដូច្នេះល្អធ្វើជា \`id\`។
- \`type="date"\` ឲ្យអក្សរដូចជា \`"2027-01-08"\`។
- យើង \`push\` ចូលបញ្ជី រួចហៅ \`show()\`។ យើង **មិន** បន្ថែម \`<li>\` ដោយផ្ទាល់ទេ។

សាកវាយតែដកឃ្លា ហើយចុចបន្ថែម។ គ្មានអ្វីកើត ព្រោះ \`trim()\`។

## ជំហានទី 4៖ ធីក និងលុប

### ឧទាហរណ៍៖ ប្ដូរតាម id

${playPage(
  html(FORM_HTML, LIST_HTML),
  join(
    SAMPLE,
    ELEMENTS,
    CREATE_ROW,
    SHOW_SIMPLE,
    changeWith('show'),
    addWith('show'),
    START,
  ),
  STYLE,
)}

- Checkbox បង្កើត event \`"change"\` ពេលធីក ឬដោះធីក។
- \`label.htmlFor\` ភ្ជាប់ស្លាកជាមួយប្រអប់ ដូច \`for\` ក្នុង HTML។ ដូច្នេះចុចលើអក្សរក៏ធីកបាន។
- \`toggleTask\` ប្រើ \`find\` ហើយ \`removeTask\` ប្រើ \`filter\`។

ហេតុអ្វី \`checkbox.focus()\`? \`show()\` បង្កើតជួរទាំងអស់ថ្មី ដូច្នេះអ្នកប្រើក្ដារចុចបាត់កន្លែង។ យើងដាក់គេត្រឡប់ទៅប្រអប់ដដែល។

## ជំហានទី 5៖ ចងចាំ

ជំនួសទិន្នន័យសាកដោយការអានពី \`localStorage\` ហើយបង្កើត \`update\` ដែលរក្សាទុក **រួច** បង្ហាញ៖

${code(join(LOAD, UPDATE), 'js')}

រួចប្ដូរ \`show()\` ទៅ \`update()\` ក្នុងកន្លែងដែលទិន្នន័យ **ប្ដូរ**៖ បន្ថែម ធីក និងលុប។ នៅចុងកូដ ទុក \`show()\` ព្រោះមិនទាន់មានអ្វីប្ដូរទេ។

\`try\`/\`catch\` ការពារ បើទិន្នន័យដែលរក្សាទុកខូច។ កម្មវិធីចាប់ផ្ដើមពីបញ្ជីទទេ ជំនួសការគាំង។

## ជំហានទី 6៖ ច្រោះ

### ឧទាហរណ៍៖ កម្មវិធីពេញលេញ

${playPage(
  html(FORM_HTML, FILTERS_HTML, LIST_HTML),
  join(
    LOAD,
    ELEMENTS,
    FILTER,
    CREATE_ROW,
    SHOW,
    UPDATE,
    changeWith('update'),
    addWith('update'),
    START,
  ),
  STYLE,
)}

បន្ថែមកិច្ចការពីរបី ធីកមួយ រួចចុច **ដំណើរការ**។ វានៅចាំ!

- \`data-filter="todo"\` ក្នុង HTML អានដោយ \`button.dataset.filter\`។ Attribute ដែលចាប់ផ្ដើមដោយ \`data-\` ជារបស់អ្នក៖ ដាក់អ្វីក៏បាន។
- \`filter\` ជា **របៀបមើល** មិនមែនទិន្នន័យ។ ដូច្នេះវាហៅ \`show()\` មិនមែន \`update()\`។
- \`aria-pressed\` ប្រាប់ថាប៊ូតុងណាកំពុងជ្រើស ហើយ CSS ប្រើវាដើម្បីដាក់ពណ៌។

## ជំហានទី 7៖ បញ្ជីពិនិត្យ

សាកម្ដងមួយ ហើយកត់អ្វីដែលខុស៖

**ដំណើរការធម្មតា**

- បន្ថែម ធីក ដោះធីក លុប។
- ផ្ទុកទំព័រឡើងវិញ ហើយអ្វីៗនៅដដែល។
- ច្រោះទាំងបី បង្ហាញត្រឹមត្រូវ។

**ករណីពិសេស**

- បញ្ជីទទេ បង្ហាញសារ មិនមែនទំព័រទទេ។
- កិច្ចការពីរឈ្មោះដូចគ្នា៖ លុបមួយ មួយទៀតនៅ។
- ឈ្មោះមាន \`<b>\` បង្ហាញជាអក្សរធម្មតា។
- ឈ្មោះវែងណាស់ មិនធ្វើឲ្យទំព័រអូសទៅចំហៀង។

**សម្រាប់មនុស្សគ្រប់គ្នា**

- ប្រើបានដោយក្ដារចុចតែម្យ៉ាង៖ \`Tab\`, \`Enter\` និង Space។
- ប្រើបានលើទូរស័ព្ទ។

## ដាក់ក្នុង folder របស់អ្នក

បង្កើត folder \`homework\` មាន \`index.html\`, \`style.css\` និង \`script.js\`។ ក្នុង \`index.html\` កុំភ្លេច \`<link>\` និង \`<script src="script.js" defer></script>\`។ កម្មវិធីនេះមិនប្រើ \`fetch\` ទេ ដូច្នេះចុចពីរដងលើ \`index.html\` ក៏ដំណើរការ។

## កំហុសដែលជួបញឹកញាប់

- **បន្ថែម \`<li>\` ដោយផ្ទាល់** — ទំព័រ និងទិន្នន័យខុសគ្នា។ ប្ដូរ \`tasks\` រួចបង្ហាញ។
- **ធីកហើយ តែបាត់ពេលផ្ទុកឡើងវិញ** — ហៅ \`show()\` ជំនួស \`update()\`។
- **លុបមួយ បាត់ពីរ** — ប្រៀបធៀប \`title\` ជំនួស \`id\`។
- **\`id === "1"\`** — \`id\` ជាលេខ។ \`===\` មិនបំប្លែងប្រភេទទេ។
- **រក្សាទុកតែលទ្ធផលច្រោះ** — កិច្ចការផ្សេងបាត់! រក្សាទុក \`tasks\` ទាំងមូលជានិច្ច។
`,
  task: `
ធ្វើឲ្យកម្មវិធីជារបស់អ្នក! ចម្លងកូដពីជំហានទី 6 រួចបន្ថែម៖

1. **តម្រៀប** តាមថ្ងៃផុតកំណត់ ជិតបំផុតនៅលើ។
2. ប៊ូតុង **សម្អាតអ្វីដែលរួច** លុបកិច្ចការដែលធីកទាំងអស់។ លាក់វា ពេលគ្មានអ្វីត្រូវសម្អាត។

**ជំនួយសម្រាប់តម្រៀប៖** \`[...list]\` ចម្លងបញ្ជី ហើយ \`sort\` រៀបវា៖

${code(
  `
const sorted = [...tasks].sort((a, b) => a.due.localeCompare(b.due));
`,
  'js',
)}

\`localeCompare\` ប្រៀបធៀបអក្សរពីរ។ ទម្រង់ \`ឆ្នាំ-ខែ-ថ្ងៃ\` តម្រៀបជាអក្សរ ស្មើនឹងតម្រៀបតាមពេលវេលា។ យើងចម្លងសិន ព្រោះ \`sort\` ប្ដូរបញ្ជីដើម។

គំនិតបន្ថែម៖ ពណ៌តាមមុខវិជ្ជា ការស្វែងរក ឬកែឈ្មោះកិច្ចការ។
`,
  answer: `
${playPage(
  html(
    FORM_HTML,
    FILTERS_HTML,
    LIST_HTML,
    '<button id="clear" type="button">សម្អាតអ្វីដែលរួច</button>',
  ),
  join(
    LOAD,
    `${ELEMENTS.trim()}
const clear = document.querySelector("#clear");`,
    FILTER,
    `
function sortByDue(someTasks) {
  return [...someTasks].sort((a, b) => a.due.localeCompare(b.due));
}
`,
    CREATE_ROW,
    SHOW.replace('getVisibleTasks()', 'sortByDue(getVisibleTasks())').replace(
      '  const left =',
      '  clear.hidden = !tasks.some((task) => task.done);\n\n  const left =',
    ),
    UPDATE,
    changeWith('update'),
    `
clear.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.done);
  update();
});
`,
    addWith('update'),
    START,
  ),
  STYLE,
)}

\`some\` ឆ្លើយ \`true\` បើមាន **យ៉ាងតិចមួយ** ត្រូវលក្ខខណ្ឌ។ យើងតម្រៀបតែពេល **បង្ហាញ** ដូច្នេះទិន្នន័យដើមមិនប្ដូរ។
`,
  keyPoints: [
    'គិតពីទិន្នន័យមុនសរសេរកូដ។',
    'ប្ដូរ `tasks` → រក្សាទុក → បង្ហាញ។',
    '`id` សម្គាល់កិច្ចការនីមួយៗ។',
    'ការច្រោះជារបៀបមើល មិនប្ដូរទិន្នន័យទេ។',
    'សាកករណីពិសេស៖ ទទេ ដូចគ្នា វែង និងក្ដារចុច។',
  ],
  questions: [
    mc(
      'ហេតុអ្វីកិច្ចការនីមួយៗត្រូវការ `id`?',
      [
        ['សម្គាល់វា ទោះឈ្មោះដូចគ្នា', true],
        ['ដើម្បីដាក់ពណ៌', false],
        ['ព្រោះ `localStorage` តម្រូវ', false],
        ['ដើម្បីតម្រៀបតាមអក្សរ', false],
      ],
      'លុបតាមឈ្មោះ អាចលុបពីរក្នុងពេលតែមួយ។',
    ),
    mc(
      'លំដាប់ត្រឹមត្រូវពេលអ្នកប្រើបន្ថែមកិច្ចការ?',
      [
        ['ប្ដូរបញ្ជី → រក្សាទុក → បង្ហាញ', true],
        ['បង្ហាញ → លុប → រក្សាទុក', false],
        ['រក្សាទុក → ផ្ទុកទំព័រឡើងវិញ → លុប', false],
        ['បន្ថែម `<li>` តែប៉ុណ្ណោះ', false],
      ],
      'បញ្ជីក្នុងអថេរជាប្រភពពិត។',
    ),
    mc(
      'ធីកកិច្ចការ តែបាត់ពេលផ្ទុកឡើងវិញ។ ភ្លេចអ្វី?',
      [
        ['រក្សាទុកក្នុង `localStorage`', true],
        ['ដាក់ CSS', false],
        ['ហៅ `show()`', false],
        ['ប្រើ `const`', false],
      ],
      '`update()` រក្សាទុករួចបង្ហាញ។',
    ),
    mc(
      'ចុចប៊ូតុងច្រោះ គួរហៅ `show()` ឬ `update()`?',
      [
        ['`show()` ព្រោះទិន្នន័យមិនប្ដូរ', true],
        ['`update()` ព្រោះទិន្នន័យប្ដូរ', false],
        ['គ្មានទាំងពីរ', false],
        ['`clear()`', false],
      ],
      'ការច្រោះជារបៀបមើលប៉ុណ្ណោះ។',
    ),
    mc(
      'HTML មាន `data-filter="done"`។ អានវាយ៉ាងណា?',
      [
        ['`button.dataset.filter`', true],
        ['`button.data.filter()`', false],
        ['`button.filter`', false],
        ['`button.textContent`', false],
      ],
      '`dataset` មាន attribute ដែលចាប់ផ្ដើមដោយ `data-`។',
    ),
    mc(
      '`tasks.some((task) => task.done)` ឲ្យ `true` ពេលណា?',
      [
        ['យ៉ាងតិចមួយរួច', true],
        ['ទាំងអស់រួច', false],
        ['គ្មានមួយណារួច', false],
        ['បញ្ជីទទេ', false],
      ],
      '`some` មានន័យថា «មានខ្លះ»។',
    ),
    trueFalse(
      'គួររក្សាទុកតែកិច្ចការដែលកំពុងបង្ហាញ ក្រោយច្រោះ។',
      false,
      'កិច្ចការផ្សេងនឹងបាត់។ រក្សាទុកទាំងមូល។',
    ),
    trueFalse(
      '`sort` ប្ដូរបញ្ជីដើម ដូច្នេះយើងចម្លងដោយ `[...list]` សិន។',
      true,
      'ដូច្នេះទិន្នន័យដើមនៅដដែល។',
    ),
    trueFalse(
      'អក្សរ `"2027-01-05"` មកមុន `"2027-01-08"` ពេលតម្រៀប។',
      true,
      'ទម្រង់ឆ្នាំ-ខែ-ថ្ងៃ តម្រៀបតាមពេលវេលា។',
    ),
    fillBlank(
      'បំពេញពាក្យដើម្បីទុកតែកិច្ចការដែលមិនមែន `id` នេះ៖ `tasks.______((one) => one.id !== id)`',
      ['filter'],
      '`filter` រក្សាទុកតម្លៃដែលត្រូវលក្ខខណ្ឌ។',
    ),
  ],
});
