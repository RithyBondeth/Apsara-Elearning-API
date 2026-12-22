// Builders for the CSS for beginners course: those of the HTML course (see its
// helpers for the markdown rules), plus an editor with a style.css.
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

/**
 * An editor with two files, index.html and style.css, opening on style.css.
 * The preview applies style.css by itself to a short example. A full page (one
 * with a <head>) must link to it, as in the student's own folder.
 */
export const playCss = (html, css) =>
  code(`${html.trim()}\n=== style.css ===\n${css.trim()}`, 'css-live');
