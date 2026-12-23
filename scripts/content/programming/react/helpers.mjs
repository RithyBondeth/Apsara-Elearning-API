// Builders for the React course: those of the JavaScript course (see the HTML
// course's helpers for the markdown rules), plus an editor that runs React.
//
// What the editor allows (web: html-playground/react-preview.ts):
//  * One file, App.jsx, whose component `App` (or its default export) is shown.
//    It can import from "react" only.
//  * A map of the components on the page, with their props and state.
//  * Mistakes in JSX, and React's own warnings, are explained in Khmer.
//  * console, `localStorage` and `fetch` as in the JavaScript editor.
import { code } from '../html/helpers.mjs';

export {
  code,
  fillBlank,
  lesson,
  mc,
  playJs,
  playPage,
  table,
  trueFalse,
} from '../js/helpers.mjs';

/** The style.css of a project that uses Tailwind. */
export const TAILWIND_CSS = '@import "tailwindcss";';

/**
 * An editor with an App.jsx. `css` adds a style.css (TAILWIND_CSS turns Tailwind
 * on), and `data` is a JSON file `{ name: 'data/….json', json }` to fetch.
 */
export const playReact = (jsx, { css, data } = {}) =>
  code(
    [
      ...(css ? ['=== style.css ===', css.trim()] : []),
      ...(data ? [`=== ${data.name} ===`, data.json.trim()] : []),
      ...(css || data ? ['=== App.jsx ==='] : []),
      jsx.trim(),
    ].join('\n'),
    'react-live',
  );

/** A figure drawn by the web repo's scripts/figures/react-for-beginners. */
export const fig = (name, alt, caption) =>
  `![${alt}](/content/react-for-beginners/${name}.svg)\n\n> **រូប៖** ${caption}`;
