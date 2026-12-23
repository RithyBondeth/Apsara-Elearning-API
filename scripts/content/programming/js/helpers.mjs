// Builders for the JavaScript for beginners course: those of the CSS course
// (see the HTML course's helpers for the markdown rules), plus editors that run
// a script.js.
//
// What the editor allows (web: html-playground/js-preview.ts):
//  * console output, errors with line numbers, and changes to the page.
//  * `alert` prints to the console. `prompt` and `confirm` do not work, because
//    the script is kept apart from the site.
//  * `localStorage` is a store of that one editor: it survives Run, and Reset
//    empties it. `fetch` only reads the editor's own data file (see playData).
//  * A loop is stopped after about one second.
import { code } from '../html/helpers.mjs';

export {
  code,
  fillBlank,
  lesson,
  mc,
  play,
  table,
  trueFalse,
} from '../html/helpers.mjs';

/** An editor with only a script.js, and a console below it. */
export const playJs = (js) => code(js, 'js-live');

/**
 * An editor with a page and its script.js (and style.css, if given). A short
 * example always gets both files. A full page (one with a <head>) must refer to
 * them, as in the student's own folder.
 */
export const playPage = (html, js, css) =>
  code(
    [
      html.trim(),
      ...(css ? ['=== style.css ===', css.trim()] : []),
      '=== script.js ===',
      js.trim(),
    ].join('\n'),
    'js-live',
  );

/**
 * An editor whose script can `fetch(name)`, a JSON file that has its own tab,
 * such as `data/books.json`. Without `html` it shows only a console.
 */
export const playData = ({ name, json, js, html = '', css }) =>
  code(
    [
      ...(html ? [html.trim()] : []),
      ...(css ? ['=== style.css ===', css.trim()] : []),
      `=== ${name} ===`,
      json.trim(),
      '=== script.js ===',
      js.trim(),
    ].join('\n'),
    'js-live',
  );
