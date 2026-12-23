import {
  code,
  fillBlank,
  lesson,
  mc,
  playReact,
  table,
  trueFalse,
} from '../helpers.mjs';
import { USE_ADDRESS } from './shop.mjs';

const BOOKS = `
const BOOKS = [
  { id: 1, title: "ដំណើរទៅសមុទ្រ", about: "ក្មេងបីនាក់ និងទូកចាស់មួយ។" },
  { id: 2, title: "ពិភពសត្វល្អិត", about: "ស្រមោច ឃ្មុំ និងមេអំបៅ។" },
  { id: 3, title: "ផ្កាយ និងភព", about: "មើលមេឃពេលយប់ដោយភ្នែកទទេ។" },
];
`.trim();

const CLUBS = `
const CLUBS = [
  { id: "football", name: "បាល់ទាត់", day: "ថ្ងៃសៅរ៍", members: 22 },
  { id: "reading", name: "អានសៀវភៅ", day: "ថ្ងៃពុធ", members: 15 },
  { id: "code", name: "សរសេរកូដ", day: "ថ្ងៃសុក្រ", members: 18 },
];
`.trim();

export const REACT_PAGES = lesson({
  title: 'កម្មវិធីដែលមានទំព័រច្រើន',
  slug: 'react-pages',
  minutes: 65,
  objectives: [
    'ពន្យល់ហេតុអ្វីទំព័រនីមួយៗត្រូវការអាសយដ្ឋាន។',
    'បង្កើតទំព័រច្រើន ដោយអាន `#` ក្នុងអាសយដ្ឋាន។',
    'បង្ហាញទំព័រលម្អិត និងទំព័រ «រកមិនឃើញ»។',
    'ស្គាល់ React Router ដែលក្រុមការងារប្រើ។',
  ],
  body: `
## index.html តែមួយ

គេហទំព័រ HTML របស់អ្នកមាន \`about.html\`, \`contact.html\`… គម្រោង React មាន \`index.html\` **តែមួយ**។ ចុះធ្វើទំព័រច្រើនដោយរបៀបណា?

គំនិត៖ «ទំព័រ» គ្រាន់តែជា component។ យើងសម្រេចថាបង្ហាញមួយណា។

### ឧទាហរណ៍៖ ទំព័រក្នុង state

${playReact(`
import { useState } from "react";

function Home() {
  return <h1>សូមស្វាគមន៍មកបណ្ណាល័យ</h1>;
}

function About() {
  return <h1>យើងបើកពីម៉ោង 7 ដល់ 5</h1>;
}

export default function App() {
  const [page, setPage] = useState("home");

  return (
    <>
      <nav>
        <button onClick={() => setPage("home")}>ទំព័រដើម</button>{" "}
        <button onClick={() => setPage("about")}>អំពីយើង</button>
      </nav>
      {page === "home" ? <Home /> : <About />}
    </>
  );
}
`)}

វាដំណើរការ! តែមានបញ្ហាបី៖

1. **ផ្ទុកឡើងវិញ** — ត្រឡប់ទៅទំព័រដើមជានិច្ច។
2. **ប៊ូតុងថយក្រោយ** — ចេញពីគេហទំព័រទាំងមូល។
3. **ចែករំលែក** — អ្នកមិនអាចផ្ញើតំណទៅ «អំពីយើង» បានទេ។

មូលហេតុតែមួយ៖ **អាសយដ្ឋានមិនប្ដូរ**។ អាសយដ្ឋានជាការចងចាំរបស់ browser អំពីកន្លែងដែលអ្នកនៅ។

## អាសយដ្ឋានក្រោយ #

អ្នកធ្លាប់ប្រើ \`href="#contact"\` ដើម្បីលោតក្នុងទំព័រ។ អ្វីៗក្រោយ \`#\` ហៅថា **hash**។ វាមានលក្ខណៈល្អពីរ៖

- ប្ដូរវា **មិន** ផ្ទុកទំព័រឡើងវិញទេ។
- Browser ប្រាប់យើងពេលវាប្ដូរ ដោយព្រឹត្តិការណ៍ \`hashchange\`។

ដូច្នេះយើងប្រើ \`#/\`, \`#/books\`, \`#/about\` ជាទំព័រ។ អាសយដ្ឋាននៅ **ក្រៅ** React ដូច្នេះត្រូវការអ្វី? ត្រូវហើយ \`useEffect\`។

### ឧទាហរណ៍៖ useAddress

${playReact(`
import { useEffect, useState } from "react";

${USE_ADDRESS}

function NavLink({ to, address, children }) {
  return (
    <a
      href={"#" + to}
      aria-current={to === address ? "page" : undefined}
      style={{ marginRight: 12, fontWeight: to === address ? "bold" : "normal" }}
    >
      {children}
    </a>
  );
}

export default function App() {
  const address = useAddress();

  return (
    <>
      <nav>
        <NavLink to="/" address={address}>ទំព័រដើម</NavLink>
        <NavLink to="/books" address={address}>សៀវភៅ</NavLink>
        <NavLink to="/about" address={address}>អំពីយើង</NavLink>
      </nav>
      {address === "/" && <h1>សូមស្វាគមន៍មកបណ្ណាល័យ</h1>}
      {address === "/books" && <h1>សៀវភៅទាំងអស់</h1>}
      {address === "/about" && <h1>យើងបើកពីម៉ោង 7 ដល់ 5</h1>}
      <p>អាសយដ្ឋាន៖ {address}</p>
    </>
  );
}
`)}

អាន \`useAddress\`៖

1. State ចាប់ផ្ដើមដោយ \`window.location.hash\` ឧទាហរណ៍ \`"#/books"\`។
2. Effect ស្ដាប់ \`hashchange\` ហើយឈប់ស្ដាប់ពេលសម្អាត។
3. \`slice(1)\` កាត់ \`#\` ចេញ។ បើទទេ យើងប្រើ \`"/"\`។

សង្កេត៖ យើងប្រើ \`<a href>\` មិនមែន \`<button>\` ទេ។ តំណនាំទៅ **ទំព័រ** ប៊ូតុងធ្វើ **សកម្មភាព**។ អ្នកប្រើអាចចុចកណ្ដុរស្ដាំលើតំណ ហើយបើកផ្ទាំងថ្មី។ \`aria-current="page"\` ប្រាប់អ្នកប្រើ screen reader ថាគាត់នៅទំព័រណា។

> កន្លែងសរសេរកូដនេះស្ថិតក្នុងមេរៀន ដូច្នេះអាសយដ្ឋានខាងលើ browser របស់អ្នកមិនប្ដូរទេ។ ក្នុងគម្រោង Vite អ្នកនឹងឃើញវាប្ដូរ ហើយប៊ូតុងថយក្រោយដំណើរការ។

## ទំព័រលម្អិត និងទំព័រខុស

សៀវភៅ 100 ក្បាល មិនត្រូវការ component 100 ទេ។ ដាក់ \`id\` ក្នុងអាសយដ្ឋាន៖ \`#/books/2\`។

### ឧទាហរណ៍៖ ពីបញ្ជីទៅលម្អិត

ចុចសៀវភៅ ហើយចុច «តំណខូច» ផង៖

${playReact(`
import { useEffect, useState } from "react";

${BOOKS}

${USE_ADDRESS}

function BookList() {
  return (
    <>
      <h1>សៀវភៅ</h1>
      <ul>
        {BOOKS.map((book) => (
          <li key={book.id}>
            <a href={"#/books/" + book.id}>{book.title}</a>
          </li>
        ))}
      </ul>
      <a href="#/books/99">តំណខូច</a>
    </>
  );
}

function BookPage({ id }) {
  const book = BOOKS.find((one) => one.id === Number(id));

  if (!book) {
    return <NotFound />;
  }

  return (
    <>
      <h1>{book.title}</h1>
      <p>{book.about}</p>
      <a href="#/">← ត្រឡប់ទៅបញ្ជី</a>
    </>
  );
}

function NotFound() {
  return (
    <>
      <h1>រកទំព័រនេះមិនឃើញ</h1>
      <a href="#/">ទៅទំព័រដើម</a>
    </>
  );
}

export default function App() {
  const address = useAddress();
  const [, page, id] = address.split("/");

  if (page === "") {
    return <BookList />;
  }
  if (page === "books" && id) {
    return <BookPage id={id} />;
  }
  return <NotFound />;
}
`)}

- \`"/books/2".split("/")\` ឲ្យ \`["", "books", "2"]\`។ \`[, page, id]\` រំលងធាតុទីមួយដែលទទេ។
- អាសយដ្ឋានជា **អក្សរ** ជានិច្ច ដូច្នេះ \`Number(id)\` មុនប្រៀបធៀប។
- គេអាចវាយអាសយដ្ឋានណាក៏បាន។ ត្រូវមានទំព័រ «រកមិនឃើញ» ជានិច្ច។

**កុំទុកអ្វីដែលមានក្នុងអាសយដ្ឋាន ក្នុង state ម្ដងទៀត។** អាសយដ្ឋានជាការពិតតែមួយ។ គណនា \`page\` និង \`id\` ពីវា។

## React Router

\`useAddress\` ល្អសម្រាប់កម្មវិធីតូច។ កម្មវិធីធំៗច្រើនតែប្រើកញ្ចប់ **React Router**។ ឥឡូវអ្នកយល់ថាវាធ្វើអ្វីនៅខាងក្នុង។ ក្នុងគម្រោង Vite៖

${code('npm install react-router', 'bash')}

ក្នុង \`main.jsx\` រុំ \`App\`៖

${code(
  `
import { HashRouter } from "react-router";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
);
`,
  'jsx',
)}

ក្នុង \`App.jsx\`៖

${code(
  `
import { Link, NavLink, Route, Routes, useParams } from "react-router";

function BookPage() {
  const { id } = useParams();
  const book = BOOKS.find((one) => one.id === Number(id));
  return book ? <h1>{book.title}</h1> : <NotFound />;
}

export default function App() {
  return (
    <>
      <nav>
        <NavLink to="/">សៀវភៅ</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<BookList />} />
        <Route path="/books/:id" element={<BookPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
`,
  'jsx',
)}

${table(
  ['របស់យើង', 'React Router'],
  [
    ['`address === "/" && …`', '`<Route path="/" element={…} />`'],
    ['`<a href="#/books/2">`', '`<Link to="/books/2">`'],
    ['`split("/")`', '`:id` និង `useParams()`'],
    ['`NotFound` ចុងក្រោយ', '`path="*"`'],
  ],
)}

### ហេតុអ្វី HashRouter មិនមែន BrowserRouter?

\`BrowserRouter\` ឲ្យអាសយដ្ឋានស្អាតជាង៖ \`/books/2\` គ្មាន \`#\`។ តែពេលផ្ទុកឡើងវិញ browser សុំឯកសារ \`/books/2\` ពី server។ GitHub Pages គ្មានឯកសារនោះទេ ហើយឆ្លើយ 404។ អ្វីក្រោយ \`#\` មិនដែលត្រូវបានផ្ញើទៅ server ដូច្នេះវាដំណើរការជានិច្ច។

## កំហុសដែលជួបញឹកញាប់

- **\`href="/books"\` គ្មាន \`#\`** — browser ចាកចេញពីកម្មវិធី ហើយឃើញ 404។
- **\`one.id === id\`** — លេខមិនស្មើអក្សរ។ ប្រើ \`Number(id)\`។
- **ភ្លេច \`removeEventListener\`** — ស្ដាប់ពីរដងបីដង។
- **State បាត់ពេលប្ដូរទំព័រ** — component ចាស់ចេញពីទំព័រ។ ដាក់ state ដែលត្រូវនៅក្នុង \`App\`។
- **ប្រើប៊ូតុងជំនួសតំណ** — អ្នកប្រើបើកផ្ទាំងថ្មីមិនបាន។
`,
  task: `
បង្កើតគេហទំព័រក្លឹបសាលា ដែលមានបីទំព័រ៖

1. \`#/\` — ស្វាគមន៍ និងបង្ហាញថាមានក្លឹបប៉ុន្មាន។
2. \`#/clubs\` — បញ្ជីក្លឹប។ ឈ្មោះនីមួយៗជាតំណ។
3. \`#/clubs/football\` — ឈ្មោះ ថ្ងៃប្រជុំ និងចំនួនសមាជិក។
4. អាសយដ្ឋានផ្សេង — «រកទំព័រនេះមិនឃើញ» និងតំណត្រឡប់។
5. ម៉ឺនុយនៅលើគ្រប់ទំព័រ ដែលទំព័របច្ចុប្បន្នមាន \`aria-current="page"\`។ «ក្លឹប» ក៏គួរសម្គាល់ដែរ ពេលនៅទំព័រលម្អិត។

${playReact(`
import { useEffect, useState } from "react";

${CLUBS}

${USE_ADDRESS}

export default function App() {
  const address = useAddress();

  return <p>អាសយដ្ឋាន៖ {address}</p>;
}
`)}
`,
  answer: `
${playReact(`
import { useEffect, useState } from "react";

${CLUBS}

${USE_ADDRESS}

function Menu({ page }) {
  return (
    <nav>
      <a href="#/" aria-current={page === "" ? "page" : undefined}>
        ទំព័រដើម
      </a>{" "}
      <a href="#/clubs" aria-current={page === "clubs" ? "page" : undefined}>
        ក្លឹប
      </a>
    </nav>
  );
}

function ClubList() {
  return (
    <>
      <h1>ក្លឹបទាំងអស់</h1>
      <ul>
        {CLUBS.map((club) => (
          <li key={club.id}>
            <a href={"#/clubs/" + club.id}>{club.name}</a>
          </li>
        ))}
      </ul>
    </>
  );
}

function ClubPage({ club }) {
  return (
    <>
      <h1>{club.name}</h1>
      <p>
        ជួបគ្នា{club.day}។ មានសមាជិក {club.members} នាក់។
      </p>
      <a href="#/clubs">← ក្លឹបទាំងអស់</a>
    </>
  );
}

function NotFound() {
  return (
    <>
      <h1>រកទំព័រនេះមិនឃើញ</h1>
      <a href="#/">ទៅទំព័រដើម</a>
    </>
  );
}

export default function App() {
  const [, page, id] = useAddress().split("/");
  const club = CLUBS.find((one) => one.id === id);

  let content = <NotFound />;
  if (page === "") {
    content = <h1>សូមស្វាគមន៍! យើងមានក្លឹប {CLUBS.length}</h1>;
  } else if (page === "clubs" && !id) {
    content = <ClubList />;
  } else if (page === "clubs" && club) {
    content = <ClubPage club={club} />;
  }

  return (
    <>
      <Menu page={page} />
      <main>{content}</main>
    </>
  );
}
`)}

- \`content\` ចាប់ផ្ដើមដោយ «រកមិនឃើញ»។ ករណីដែលយើងភ្លេច នឹងបង្ហាញវាដោយស្វ័យប្រវត្តិ។
- \`Menu\` ពិនិត្យតែ \`page\` ដូច្នេះ «ក្លឹប» ត្រូវបានសម្គាល់លើទំព័រលម្អិតផង។
- \`id\` ជាអក្សរ (\`"football"\`) ដូច្នេះមិនបាច់ \`Number\` ទេ។

លំហាត់បន្ថែម៖ ប្ដូរ \`document.title\` តាមទំព័រ ដោយ \`useEffect\` មួយ។
`,
  keyPoints: [
    'គម្រោង React មាន `index.html` តែមួយ។ «ទំព័រ» ជា component។',
    'ទំព័រដែលមានអាសយដ្ឋាន អាចផ្ទុកឡើងវិញ ថយក្រោយ និងចែករំលែកបាន។',
    'អ្វីក្រោយ `#` ប្ដូរបានដោយមិនផ្ទុកទំព័រឡើងវិញ។',
    'តំណ `<a>` នាំទៅទំព័រ។ `<button>` ធ្វើសកម្មភាព។',
    'ត្រូវមានទំព័រ «រកមិនឃើញ» ជានិច្ច។',
    'React Router ធ្វើការងារនេះសម្រាប់កម្មវិធីធំៗ។ `HashRouter` សមនឹង GitHub Pages។',
  ],
  questions: [
    mc(
      'ទុកទំព័របច្ចុប្បន្នតែក្នុង `useState`។ អ្វីជាបញ្ហា?',
      [
        ['ផ្ទុកឡើងវិញ ហើយត្រឡប់ទៅទំព័រដើម', true],
        ['ប៊ូតុងចុចមិនបាន', false],
        ['បង្ហាញបានតែអក្សរ', false],
        ['ត្រូវការ `index.html` ច្រើន', false],
      ],
      'អាសយដ្ឋានមិនប្ដូរ ដូច្នេះ browser មិនដឹងថាអ្នកនៅឯណា។',
    ),
    mc(
      'ព្រឹត្តិការណ៍ណាប្រាប់ថាអាសយដ្ឋានក្រោយ `#` ប្ដូរ?',
      [
        ['`hashchange`', true],
        ['`submit`', false],
        ['`reload`', false],
        ['`change`', false],
      ],
      'យើងស្ដាប់វាក្នុង `useEffect` ហើយឈប់ស្ដាប់ពេលសម្អាត។',
    ),
    mc(
      '`"/books/7".split("/")` ឲ្យអ្វី?',
      [
        ['`["", "books", "7"]`', true],
        ['`["books", 7]`', false],
        ['`["/books", "/7"]`', false],
        ['`"books7"`', false],
      ],
      'មុន `/` ទីមួយគ្មានអ្វី ដូច្នេះធាតុទីមួយទទេ។ `"7"` ជាអក្សរ។',
    ),
    mc(
      'ចង់នាំអ្នកប្រើទៅទំព័រផ្សេង។ ប្រើអ្វី?',
      [
        ['`<a href="#/about">`', true],
        ['`<button onClick>`', false],
        ['`<p onClick>`', false],
        ['`<input type="submit">`', false],
      ],
      'តំណអាចបើកក្នុងផ្ទាំងថ្មី និងប្រើដោយក្ដារចុចបាន។',
    ),
    mc(
      'ហេតុអ្វី `HashRouter` សមនឹង GitHub Pages?',
      [
        ['អ្វីក្រោយ `#` មិនត្រូវផ្ញើទៅ server ទេ', true],
        ['វាមានពណ៌ស្អាតជាង', false],
        ['GitHub ហាម `BrowserRouter`', false],
        ['វាមិនត្រូវការ React', false],
      ],
      'Server សុំតែ `index.html` ដែលមានជានិច្ច។',
    ),
    mc(
      'ក្នុង React Router `path="*"` សម្រាប់អ្វី?',
      [
        ['អាសយដ្ឋានណាដែលមិនត្រូវនឹង Route ផ្សេង', true],
        ['ទំព័រដើម', false],
        ['ទំព័រដែលមានផ្កាយ', false],
        ['ទំព័រសម្រាប់អ្នកគ្រប់គ្រង', false],
      ],
      'ដាក់ទំព័រ «រកមិនឃើញ» នៅទីនោះ។',
    ),
    trueFalse(
      'សៀវភៅ 50 ក្បាល ត្រូវការ component លម្អិត 50។',
      false,
      'Component មួយអាន `id` ពីអាសយដ្ឋាន ហើយរកសៀវភៅនោះ។',
    ),
    trueFalse(
      '`id` ដែលអានពីអាសយដ្ឋាន ជាអក្សរជានិច្ច។',
      true,
      'ប្រើ `Number(id)` បើទិន្នន័យប្រើលេខ។',
    ),
    trueFalse(
      'គួរចម្លងអាសយដ្ឋានទៅ state មួយទៀត ឈ្មោះ `page` ដើម្បីសុវត្ថិភាព។',
      false,
      'ការពិតពីរកន្លែងអាចមិនត្រូវគ្នា។ គណនា `page` ពីអាសយដ្ឋាន។',
    ),
    fillBlank(
      'បំពេញ៖ `const book = BOOKS.____((one) => one.id === Number(id));` ដើម្បីយកសៀវភៅតែមួយ។',
      ['find'],
      '`find` ប្រគល់ធាតុទីមួយដែលត្រូវ ឬ `undefined` បើគ្មាន។',
    ),
  ],
});
