// The practice shop. As with homework.mjs, one editor or one file per part.
import { USE_SAVED } from '../m05/02-storage.mjs';
import { join } from './homework.mjs';

/** The page in the address: "#/cart" gives "/cart". */
export const USE_ADDRESS = `
function useAddress() {
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    function handleChange() {
      setHash(window.location.hash);
    }

    window.addEventListener("hashchange", handleChange);
    return () => window.removeEventListener("hashchange", handleChange);
  }, []);

  return hash.slice(1) || "/";
}
`.trim();

export const PRODUCTS = `[
  { "id": 1, "name": "កាបូបក្រណាត់", "price": 20000, "kind": "របស់ប្រើ", "picture": "👜" },
  { "id": 2, "name": "ក្រមា", "price": 15000, "kind": "របស់ប្រើ", "picture": "🧣" },
  { "id": 3, "name": "សៀវភៅកត់ត្រា", "price": 4000, "kind": "សិក្សា", "picture": "📓" },
  { "id": 4, "name": "ខ្មៅដៃពណ៌", "price": 12000, "kind": "សិក្សា", "picture": "🖍️" }
]`;

/** The JSON file as JavaScript, for an editor without files. */
const PRODUCTS_HERE = `const PRODUCTS = ${PRODUCTS.replace(/"(\w+)":/g, '$1:').replace('}\n]', '},\n]')};`;

const FORMAT = `
function showPrice(price) {
  return \`\${price.toLocaleString("en-US")} រៀល\`;
}
`;

const HEADER = `
function Header({ address, count }) {
  return (
    <header className="flex items-center justify-between bg-indigo-700 p-4 text-white">
      <b>ហាងសាកល្បង</b>
      <nav className="flex gap-4">
        <a href="#/" aria-current={address === "/" ? "page" : undefined}>
          ទំនិញ
        </a>
        <a
          href="#/cart"
          aria-current={address === "/cart" ? "page" : undefined}
        >
          កន្ត្រក ({count})
        </a>
      </nav>
    </header>
  );
}
`;

const PRODUCT_CARD = `
function ProductCard({ product, onAdd }) {
  return (
    <li className="rounded-xl bg-white p-4 text-center shadow-sm">
      <p className="text-5xl" aria-hidden="true">
        {product.picture}
      </p>
      <h2 className="font-bold leading-loose">{product.name}</h2>
      <p>{showPrice(product.price)}</p>
      <button
        className="mt-3 w-full rounded-lg bg-indigo-700 py-2 text-white"
        aria-label={\`ដាក់ \${product.name} ក្នុងកន្ត្រក\`}
        onClick={onAdd}
      >
        ដាក់ក្នុងកន្ត្រក
      </button>
    </li>
  );
}
`;

const CART_LINES = `
      <ul className="space-y-2">
        {lines.map((line) => (
          <li
            key={line.id}
            className="flex items-center gap-3 rounded-lg bg-white p-3"
          >
            <span className="flex-1">
              {line.picture} {line.name}
            </span>
            <button
              className="rounded-full bg-slate-200 px-3 py-1"
              aria-label={\`បន្ថយ \${line.name}\`}
              onClick={() => onChange(line.id, line.count - 1)}
            >
              −
            </button>
            <span>{line.count}</span>
            <button
              className="rounded-full bg-slate-200 px-3 py-1"
              aria-label={\`បន្ថែម \${line.name}\`}
              onClick={() => onChange(line.id, line.count + 1)}
            >
              +
            </button>
          </li>
        ))}
      </ul>
`.trim();

const EMPTY_CART = `
  if (lines.length === 0) {
    return (
      <p>
        កន្ត្រកទទេ។{" "}
        <a className="text-indigo-700 underline" href="#/">
          ទៅមើលទំនិញ
        </a>
      </p>
    );
  }
`.trim();

const CART_PAGE = `
function CartPage({ lines, onChange }) {
  const total = lines.reduce((sum, line) => sum + line.price * line.count, 0);

  ${EMPTY_CART}

  return (
    <>
      ${CART_LINES}
      <p className="font-bold">សរុប៖ {showPrice(total)}</p>
    </>
  );
}
`;

const SHOP_PAGE = `
function ShopPage({ products, onAdd }) {
  return (
    <ul className="grid grid-cols-2 gap-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAdd={() => onAdd(product.id)}
        />
      ))}
    </ul>
  );
}
`;

const app = (cartProps = '') => `
export default function App() {
  const address = useAddress();
  const [cart, setCart] = useSaved("my-shop:cart", {});

  const lines = PRODUCTS.filter((product) => cart[product.id] > 0).map(
    (product) => ({ ...product, count: cart[product.id] }),
  );
  const count = lines.reduce((sum, line) => sum + line.count, 0);

  function handleAdd(id) {
    setCart({ ...cart, [id]: (cart[id] ?? 0) + 1 });
  }

  function handleChange(id, nextCount) {
    setCart({ ...cart, [id]: nextCount });
  }

  return (
    <div className="min-h-screen bg-slate-100 leading-loose text-slate-900">
      <Header address={address} count={count} />
      <main className="space-y-4 p-4">
        {address === "/" && <ShopPage products={PRODUCTS} onAdd={handleAdd} />}
        {address === "/cart" && (
          <CartPage lines={lines} onChange={handleChange}${cartProps} />
        )}
        {address !== "/" && address !== "/cart" && (
          <p>
            រកទំព័រនេះមិនឃើញ។ <a href="#/">ត្រឡប់ទៅហាង</a>
          </p>
        )}
      </main>
      <footer className="p-4 text-sm text-slate-600">
        នេះជាហាងសាកល្បងសម្រាប់រៀន។ គ្មានការលក់ពិតទេ។
      </footer>
    </div>
  );
}
`;

const START = join(
  'import { useEffect, useState } from "react";',
  PRODUCTS_HERE,
);

export const SHOP = join(
  START,
  USE_SAVED,
  USE_ADDRESS,
  FORMAT,
  HEADER,
  PRODUCT_CARD,
  SHOP_PAGE,
  CART_PAGE,
  app(),
);

const SHOP_PAGE_KINDS = `
const KINDS = ["ទាំងអស់", ...new Set(PRODUCTS.map((product) => product.kind))];

function ShopPage({ products, onAdd }) {
  const [kind, setKind] = useState("ទាំងអស់");
  const shown = products.filter(
    (product) => kind === "ទាំងអស់" || product.kind === kind,
  );

  return (
    <>
      <label className="block">
        ប្រភេទ{" "}
        <select
          className="rounded-lg border border-slate-400 bg-white p-2"
          value={kind}
          onChange={(event) => setKind(event.target.value)}
        >
          {KINDS.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </label>
      <ul className="grid grid-cols-2 gap-4">
        {shown.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAdd={() => onAdd(product.id)}
          />
        ))}
      </ul>
    </>
  );
}
`;

const CART_PAGE_ORDER = `
const DISCOUNT_FROM = 50000;

function CartPage({ lines, onChange, onClear }) {
  const [name, setName] = useState("");
  const [orderedBy, setOrderedBy] = useState("");

  const total = lines.reduce((sum, line) => sum + line.price * line.count, 0);
  const discount = total >= DISCOUNT_FROM ? total * 0.1 : 0;

  function handleSubmit(event) {
    event.preventDefault();
    if (name.trim() === "") {
      return;
    }
    setOrderedBy(name.trim());
    onClear();
  }

  if (orderedBy !== "" && lines.length === 0) {
    return (
      <p role="status">
        🎉 អរគុណ {orderedBy}! នេះជាការសាកល្បង ដូច្នេះគ្មានអ្វីត្រូវបានផ្ញើទេ។
      </p>
    );
  }

  ${EMPTY_CART}

  return (
    <>
      ${CART_LINES}
      {discount > 0 && <p>បញ្ចុះតម្លៃ 10%៖ −{showPrice(discount)}</p>}
      <p className="font-bold">សរុប៖ {showPrice(total - discount)}</p>
      <form className="space-y-3" onSubmit={handleSubmit}>
        <label className="block">
          ឈ្មោះហៅក្រៅ
          <input
            className="w-full rounded-lg border border-slate-400 bg-white p-2"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </label>
        <button className="rounded-lg bg-indigo-700 px-4 py-2 text-white">
          កុម្ម៉ង់សាកល្បង
        </button>
      </form>
    </>
  );
}
`;

export const SHOP_ANSWER = join(
  START,
  USE_SAVED,
  USE_ADDRESS,
  FORMAT,
  HEADER,
  PRODUCT_CARD,
  SHOP_PAGE_KINDS,
  CART_PAGE_ORDER,
  app(' onClear={() => setCart({})}'),
).replace(
  '<CartPage lines={lines} onChange={handleChange} onClear={() => setCart({})} />',
  `<CartPage
            lines={lines}
            onChange={handleChange}
            onClear={() => setCart({})}
          />`,
);

const asDefault = (source, name) =>
  source.replace(`function ${name}(`, `export default function ${name}(`);

/** The first lines of App.jsx when each part has its own file. */
export const SHOP_IMPORTS = `
import CartPage from "./CartPage.jsx";
import Header from "./Header.jsx";
import PRODUCTS from "./products.json";
import ShopPage from "./ShopPage.jsx";
import useAddress from "./useAddress.js";
import useSaved from "./useSaved.js";
`.trim();

/** Only for checking that the lesson's instructions give a project that builds. */
export const SHOP_FILES = {
  'src/products.json': PRODUCTS,
  'src/useSaved.js': join(
    'import { useEffect, useState } from "react";',
    asDefault(USE_SAVED, 'useSaved'),
  ),
  'src/useAddress.js': join(
    'import { useEffect, useState } from "react";',
    asDefault(USE_ADDRESS, 'useAddress'),
  ),
  'src/showPrice.js': asDefault(FORMAT, 'showPrice').trim(),
  'src/Header.jsx': asDefault(HEADER, 'Header').trim(),
  'src/ProductCard.jsx': join(
    'import showPrice from "./showPrice.js";',
    asDefault(PRODUCT_CARD, 'ProductCard'),
  ),
  'src/ShopPage.jsx': join(
    'import ProductCard from "./ProductCard.jsx";',
    asDefault(SHOP_PAGE, 'ShopPage'),
  ),
  'src/CartPage.jsx': join(
    'import showPrice from "./showPrice.js";',
    asDefault(CART_PAGE, 'CartPage'),
  ),
  'src/App.jsx': join(SHOP_IMPORTS, app()),
};
