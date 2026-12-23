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

const PRODUCTS = `
const products = [
  { id: 1, name: "នំបញ្ចុក", price: 6000 },
  { id: 2, name: "អាម៉ុក", price: 12000 },
  { id: 3, name: "ទឹកក្រូច", price: 5000 },
];
`.trim();

export const REACT_STATE_LISTS = lesson({
  title: 'បញ្ជី និងវត្ថុក្នុង state',
  slug: 'react-state-lists',
  minutes: 60,
  objectives: [
    'ពន្យល់ថាហេតុអ្វី `push` មិនធ្វើឲ្យទំព័រប្ដូរ។',
    'បន្ថែម លុប និងកែធាតុ ដោយបង្កើតបញ្ជីថ្មី។',
    'ប្ដូរផ្នែកមួយនៃវត្ថុ ដោយ `{ ...user, name }`។',
    'បង្កើតកន្ត្រកទំនិញដែលដំណើរការពិត។',
  ],
  body: `
## push ដែលបាត់

អ្នកស្គាល់ \`push\` តាំងពីវគ្គ JavaScript។ សាកវាជាមួយ state។

### ឧទាហរណ៍៖ បន្ថែមដោយ push

ចុចប៊ូតុងពីរបីដង៖

${playReact(`
import { useState } from "react";

export default function App() {
  const [names, setNames] = useState(["សុខា"]);

  function handleAdd() {
    names.push("សិស្សថ្មី");
    setNames(names);
    console.log("ក្នុងបញ្ជីមាន", names.length);
  }

  return (
    <>
      <button onClick={handleAdd}>បន្ថែមសិស្ស</button>
      <p>{names.join(", ")}</p>
    </>
  );
}
`)}

Console និយាយថាបញ្ជីវែងឡើង តែទំព័រនៅដដែល។ ហេតុអ្វី?

ពេលអ្នកហៅ \`setNames\` React សួរតែសំណួរមួយ៖ «តើនេះជាបញ្ជី **ដដែល** ឬបញ្ជី **ថ្មី**?» អ្នកឲ្យប្រអប់ដដែលទៅវិញ គ្រាន់តែមានរបស់ច្រើនជាងមុនក្នុងវា។ React មិនបើកមើលខាងក្នុងទេ ដូច្នេះវាគិតថាគ្មានអ្វីប្ដូរ។

**ច្បាប់មាសនៃជំពូកនេះ៖ កុំកែបញ្ជី ឬវត្ថុក្នុង state។ បង្កើតថ្មី រួចផ្ញើវាទៅ \`set\`។**

## របៀបធ្វើបញ្ជីថ្មី

អ្នកបានរៀនឧបករណ៍ទាំងអស់រួចហើយក្នុងជំពូកទី 1៖

${table(
  ['ចង់', 'ប្រើ', 'កុំប្រើ'],
  [
    ['បន្ថែមនៅចុង', '`[...items, newItem]`', '`push`'],
    ['បន្ថែមនៅដើម', '`[newItem, ...items]`', '`unshift`'],
    ['លុប', '`items.filter(…)`', '`splice`'],
    ['កែធាតុមួយ', '`items.map(…)`', '`items[0] = …`'],
    ['តម្រៀប', '`[...items].sort(…)`', '`items.sort(…)`'],
  ],
)}

### ឧទាហរណ៍៖ បន្ថែម និងលុប

${playReact(`
import { useState } from "react";

export default function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "សុខា" },
    { id: 2, name: "ម៉ាលី" },
  ]);

  function handleAdd() {
    const newStudent = { id: Date.now(), name: "សិស្សថ្មី" };
    setStudents([...students, newStudent]);
  }

  function handleDelete(id) {
    setStudents(students.filter((student) => student.id !== id));
  }

  return (
    <>
      <button onClick={handleAdd}>បន្ថែមសិស្ស</button>
      <ul>
        {students.map((student) => (
          <li key={student.id}>
            {student.name}{" "}
            <button onClick={() => handleDelete(student.id)}>លុប</button>
          </li>
        ))}
      </ul>
    </>
  );
}
`)}

- \`filter\` **ទុក** ធាតុដែល \`id\` ខុសពីអ្វីដែលយើងលុប។
- \`onClick={() => handleDelete(student.id)}\` ត្រូវការ \`() =>\` ព្រោះយើងផ្ញើ \`id\`។
- \`Date.now()\` ឲ្យលេខដែលប្ដូរតាមពេលវេលា ដូច្នេះល្អធ្វើជា \`id\`។ ហៅវាពេលបង្កើតធាតុ មិនមែនក្នុង \`key\` ទេ។

## កែធាតុមួយក្នុងបញ្ជី

### ឧទាហរណ៍៖ គូសកិច្ចការធ្វើរួច

${playReact(`
import { useState } from "react";

export default function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "អានមេរៀនជីវវិទ្យា", isDone: false },
    { id: 2, text: "ធ្វើលំហាត់គណិតវិទ្យា", isDone: true },
    { id: 3, text: "ស្រោចទឹកផ្កា", isDone: false },
  ]);

  function handleToggle(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, isDone: !task.isDone } : task,
      ),
    );
  }

  const left = tasks.filter((task) => !task.isDone).length;

  return (
    <>
      <p>នៅសល់ {left} កិច្ចការ</p>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <label>
              <input
                type="checkbox"
                checked={task.isDone}
                onChange={() => handleToggle(task.id)}
              />{" "}
              {task.isDone ? <s>{task.text}</s> : task.text}
            </label>
          </li>
        ))}
      </ul>
    </>
  );
}
`)}

អាន \`handleToggle\` យឺតៗ៖ «សម្រាប់កិច្ចការនីមួយៗ៖ បើ \`id\` ត្រូវគ្នា ឲ្យច្បាប់ចម្លងថ្មីដែល \`isDone\` បញ្ច្រាស់។ បើមិនត្រូវ ទុកវាដដែល។»

ចំណាំ \`left\`៖ យើងគណនាវា ដូចមេរៀនមុន។

## វត្ថុក្នុង state

### ឧទាហរណ៍៖ ការកំណត់អំណាន

${playReact(`
import { useState } from "react";

export default function App() {
  const [settings, setSettings] = useState({ size: 18, isNight: false });

  return (
    <div
      style={{
        fontSize: settings.size,
        padding: 16,
        color: settings.isNight ? "white" : "black",
        backgroundColor: settings.isNight ? "#1e293b" : "#fef9c3",
      }}
    >
      <p>កាលពីព្រេងនាយ មានទន្សាយមួយ…</p>
      <button
        onClick={() => setSettings({ ...settings, size: settings.size + 2 })}
      >
        អក្សរធំ
      </button>{" "}
      <button
        onClick={() =>
          setSettings({ ...settings, isNight: !settings.isNight })
        }
      >
        យប់ / ថ្ងៃ
      </button>
    </div>
  );
}
`)}

\`{ ...settings, size: 20 }\` ចម្លងអ្វីៗទាំងអស់ រួចជំនួសតែ \`size\`។

សាកលុប \`...settings,\` ចេញពីប៊ូតុង «យប់ / ថ្ងៃ»។ ចុចវា រួចមើលផែនទី៖ \`size\` បាត់! \`set\` **ជំនួស** វត្ថុទាំងមូល វាមិនបញ្ចូលគ្នាឲ្យអ្នកទេ។

## កន្ត្រក៖ បន្ថែម ឬបូកចំនួន

ពេលចុច «ទិញ» មានពីរករណី៖

- ទំនិញមាន **រួចហើយ** ក្នុងកន្ត្រក៖ បូក \`quantity\`។
- ទំនិញ **មិនទាន់មាន**៖ បន្ថែមធាតុថ្មីដែល \`quantity\` ស្មើ 1។

${code(
  `
function handleBuy(product) {
  const isInCart = cart.some((item) => item.id === product.id);

  if (isInCart) {
    setCart(
      cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      ),
    );
  } else {
    setCart([...cart, { ...product, quantity: 1 }]);
  }
}
`,
  'jsx',
)}

\`some\` សួរថា «មានយ៉ាងតិចមួយទេ?» ហើយឲ្យ \`true\` ឬ \`false\`។ អ្នកនឹងប្រើកូដនេះក្នុងលំហាត់។

### បូកសរុបដោយ reduce

កន្ត្រកត្រូវការតម្លៃសរុប។ វិធីថ្មីមួយគឺ \`reduce\` ដែលបង្រួមបញ្ជីទាំងមូលទៅជា **តម្លៃតែមួយ**៖

${code(
  `
const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
`,
  'jsx',
)}

គិតពីកូនជ្រូកសន្សំប្រាក់៖

- \`0\` នៅខាងចុង៖ កូនជ្រូកចាប់ផ្ដើមទទេ។
- \`sum\`៖ ប្រាក់ដែលមានក្នុងកូនជ្រូករហូតមកដល់ពេលនេះ។
- អ្វីក្រោយ \`=>\`៖ ប្រាក់ក្នុងកូនជ្រូក ក្រោយដាក់ \`item\` នេះចូល។

នំបញ្ចុក 6000 × 2 និងទឹកក្រូច 5000 × 1៖ 0 ទៅ 12000 ទៅ 17000។ បើអ្នកចូលចិត្ត \`for...of\` ជាង វាក៏ត្រឹមត្រូវដែរ។

## កំហុសដែលជួបញឹកញាប់

- **\`push\`, \`splice\`, \`sort\` លើ state** — វាកែបញ្ជីចាស់។ ប្រើតារាងខាងលើ។
- **កែវត្ថុក្នុងបញ្ជីថ្មី** — \`[...tasks]\` ចម្លងតែបញ្ជី។ វត្ថុខាងក្នុងនៅជារបស់ដដែល ដូច្នេះប្រើ \`{ ...task }\` ដែរ។
- **ភ្លេច \`...settings\`** — ផ្នែកផ្សេងនៃវត្ថុបាត់។
- **\`setItems(items.push(x))\`** — \`push\` ឲ្យ **ប្រវែង** មកវិញ ដូច្នេះ state ក្លាយជាលេខ ហើយ \`map\` ខូច។

ចុចឈ្មោះម្ហូប។ គ្មានអ្វីកើតឡើង ហើយគ្មានកំហុសក្នុង Console ទេ។ កែ \`handleLike\`៖

${playReact(`
import { useState } from "react";

export default function App() {
  const [dishes, setDishes] = useState([
    { id: 1, name: "នំបញ្ចុក", isLiked: false },
    { id: 2, name: "អាម៉ុក", isLiked: false },
  ]);

  function handleLike(id) {
    const dish = dishes.find((item) => item.id === id);
    dish.isLiked = !dish.isLiked;
    setDishes(dishes);
  }

  return dishes.map((dish) => (
    <p key={dish.id}>
      <button onClick={() => handleLike(dish.id)}>
        {dish.isLiked ? "❤️" : "🤍"} {dish.name}
      </button>
    </p>
  ));
}
`)}

ចម្លើយ៖ ប្រើ \`map\` ដូច \`handleToggle\`៖ \`setDishes(dishes.map((dish) => dish.id === id ? { ...dish, isLiked: !dish.isLiked } : dish))\`។
`,
  task: `
បង្កើតកន្ត្រកទំនិញ៖

1. \`handleBuy(product)\`៖ បើមានរួច បូក \`quantity\` បើមិនទាន់មាន បន្ថែមវា។
2. \`handleRemove(id)\`៖ បន្ថយ \`quantity\` ម្ដង 1 ហើយលុបទំនិញចេញពេលវាដល់ 0។
3. គណនា \`total\` ដោយ \`reduce\` ឬរង្វិលជុំ កុំដាក់វាក្នុង state។
4. បើកន្ត្រកទទេ បង្ហាញ «កន្ត្រកទទេ»។

${playReact(
  `
import { useState } from "react";

${PRODUCTS}

export default function App() {
  const [cart, setCart] = useState([]);

  function handleBuy(product) {
    console.log("TODO ទិញ", product.name);
  }

  return (
    <main className="space-y-4 bg-white p-6 text-slate-900">
      <h1 className="text-xl font-bold leading-relaxed">ម្ហូប</h1>
      <ul className="space-y-2">
        {products.map((product) => (
          <li key={product.id} className="flex items-center justify-between">
            {product.name} — {product.price} រៀល
            <button
              className="rounded-lg bg-green-700 px-3 py-1 text-white"
              onClick={() => handleBuy(product)}
            >
              ទិញ
            </button>
          </li>
        ))}
      </ul>
      <h2 className="text-lg font-bold leading-relaxed">កន្ត្រក</h2>
      <p>TODO</p>
    </main>
  );
}
`,
  { css: TAILWIND_CSS },
)}
`,
  answer: `
${playReact(
  `
import { useState } from "react";

${PRODUCTS}

export default function App() {
  const [cart, setCart] = useState([]);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  function handleBuy(product) {
    const isInCart = cart.some((item) => item.id === product.id);

    if (isInCart) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  }

  function handleRemove(id) {
    setCart(
      cart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  return (
    <main className="space-y-4 bg-white p-6 text-slate-900">
      <h1 className="text-xl font-bold leading-relaxed">ម្ហូប</h1>
      <ul className="space-y-2">
        {products.map((product) => (
          <li key={product.id} className="flex items-center justify-between">
            {product.name} — {product.price} រៀល
            <button
              className="rounded-lg bg-green-700 px-3 py-1 text-white"
              onClick={() => handleBuy(product)}
            >
              ទិញ
            </button>
          </li>
        ))}
      </ul>
      <h2 className="text-lg font-bold leading-relaxed">កន្ត្រក</h2>
      {cart.length === 0 ? (
        <p className="text-slate-600">កន្ត្រកទទេ</p>
      ) : (
        <>
          <ul className="space-y-2">
            {cart.map((item) => (
              <li key={item.id} className="flex items-center justify-between">
                {item.name} × {item.quantity}
                <button
                  className="rounded-lg bg-slate-200 px-3 py-1"
                  aria-label={"បន្ថយ " + item.name}
                  onClick={() => handleRemove(item.id)}
                >
                  −
                </button>
              </li>
            ))}
          </ul>
          <p className="font-bold">សរុប៖ {total} រៀល</p>
        </>
      )}
    </main>
  );
}
`,
  { css: TAILWIND_CSS },
)}

\`handleRemove\` ធ្វើពីរជំហានតគ្នា៖ \`map\` បន្ថយចំនួន រួច \`filter\` លុបអ្វីដែលដល់ 0។ ទាំងពីរឲ្យបញ្ជីថ្មី ដូច្នេះបញ្ជីចាស់នៅដដែល។
`,
  keyPoints: [
    'React ពិនិត្យថាបញ្ជី ឬវត្ថុ **ថ្មី** ឬទេ។ វាមិនមើលខាងក្នុងទេ។',
    'បន្ថែម៖ `[...items, x]`។ លុប៖ `filter`។ កែ៖ `map` ជាមួយ `{ ...item }`។',
    'វត្ថុ៖ `{ ...settings, size: 20 }` ទុកផ្នែកផ្សេងឲ្យនៅ។',
    'កុំប្រើ `push`, `splice` ឬ `sort` លើ state ផ្ទាល់។',
    'បង្កើត `id` ពេលបង្កើតធាតុ ហើយប្រើវាជា `key`។',
  ],
  questions: [
    mc(
      'ហេតុអ្វី `names.push("ថ្មី"); setNames(names);` មិនប្ដូរទំព័រ?',
      [
        ['ព្រោះវាជាបញ្ជីដដែល React គិតថាគ្មានអ្វីប្ដូរ', true],
        ['ព្រោះ `push` បន្ថែមអក្សរមិនបាន', false],
        ['ព្រោះ `setNames` ត្រូវហៅពីរដង', false],
        ['ព្រោះបញ្ជីពេញ', false],
      ],
      'ផ្ញើបញ្ជីថ្មី៖ `setNames([...names, "ថ្មី"])`។',
    ),
    mc(
      'កូដណាបន្ថែម `task` នៅចុងបញ្ជី `tasks`?',
      [
        ['`setTasks([...tasks, task])`', true],
        ['`setTasks(tasks.push(task))`', false],
        ['`setTasks([tasks, task])`', false],
        ['`tasks = [...tasks, task]`', false],
      ],
      '`[tasks, task]` បង្កើតបញ្ជីក្នុងបញ្ជី។ ត្រូវមាន `...`។',
    ),
    mc(
      'កូដណាលុបធាតុដែល `id` ស្មើ 7?',
      [
        ['`items.filter((item) => item.id !== 7)`', true],
        ['`items.filter((item) => item.id === 7)`', false],
        ['`items.map((item) => item.id !== 7)`', false],
        ['`items.find((item) => item.id === 7)`', false],
      ],
      '`filter` ទុកអ្វីដែលលក្ខខណ្ឌពិត ដូច្នេះយើងទុកអ្វីដែល **មិនមែន** 7។',
    ),
    mc(
      '`user` ស្មើ `{ name: "សុខា", age: 16 }`។ បន្ទាប់ពី `setUser({ age: 17 })` តើ `user.name` ជាអ្វី?',
      [
        ['`undefined`', true],
        ['`"សុខា"`', false],
        ['`17`', false],
        ['`""`', false],
      ],
      '`set` ជំនួសវត្ថុទាំងមូល។ សរសេរ `{ ...user, age: 17 }`។',
    ),
    mc(
      'អ្នកចង់តម្រៀប state `scores`។ វិធីណាត្រឹមត្រូវ?',
      [
        ['`setScores([...scores].sort((a, b) => a - b))`', true],
        ['`setScores(scores.sort((a, b) => a - b))`', false],
        ['`scores.sort((a, b) => a - b)`', false],
        ['`setScores(sort)`', false],
      ],
      '`sort` កែបញ្ជីដើម ដូច្នេះចម្លងវាសិន។',
    ),
    mc(
      'តើ `cart.some((item) => item.id === 3)` ឲ្យអ្វី?',
      [
        ['`true` បើមានធាតុយ៉ាងតិចមួយដែល `id` ស្មើ 3', true],
        ['ធាតុដែល `id` ស្មើ 3', false],
        ['ចំនួនធាតុ', false],
        ['បញ្ជីថ្មី', false],
      ],
      '`some` ឆ្លើយតែពិត ឬមិនពិត។',
    ),
    trueFalse(
      '`[...tasks]` ចម្លងបញ្ជី ហើយក៏ចម្លងវត្ថុនីមួយៗក្នុងវាដែរ។',
      false,
      'វាចម្លងតែបញ្ជី។ វត្ថុខាងក្នុងនៅជារបស់ដដែល។',
    ),
    trueFalse(
      '`map` និង `filter` ឲ្យបញ្ជីថ្មី ហើយមិនកែបញ្ជីចាស់។',
      true,
      'ដូច្នេះវាសមនឹង state។',
    ),
    trueFalse(
      'គួរសរសេរ `key={Date.now()}` ដើម្បីឲ្យ key មិនស្ទួន។',
      false,
      'key នោះប្ដូររាល់ពេល។ បង្កើត `id` ម្ដង ពេលបង្កើតធាតុ។',
    ),
    fillBlank(
      'បំពេញសញ្ញា ដើម្បីទុកផ្នែកផ្សេងឲ្យនៅ៖ `setUser({ ____user, age: 17 })`',
      ['...'],
      '`...user` ចម្លងអ្វីៗទាំងអស់ រួច `age` ជំនួសតម្លៃចាស់។',
    ),
  ],
});
