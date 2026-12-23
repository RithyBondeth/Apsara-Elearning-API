// Builders for the Tailwind CSS course: those of the CSS course (see the HTML
// course's helpers for the markdown rules), plus an editor that runs Tailwind.
import { code } from '../html/helpers.mjs';

export {
  code,
  fillBlank,
  lesson,
  mc,
  table,
  trueFalse,
} from '../html/helpers.mjs';

/**
 * An editor whose classes become CSS, with a panel that shows the CSS of each
 * class. A short example gets Tailwind by itself. A full page (one with a
 * <head>) needs Tailwind's script tag or a link to style.css, as in the
 * student's own folder. `css` adds a style.css, for `@theme` and `@apply`.
 */
export const playTw = (html, css) =>
  code(
    css ? `${html.trim()}\n=== style.css ===\n${css.trim()}` : html,
    'tailwind-live',
  );

/** Tailwind's own script, for practising without installing anything. */
export const TAILWIND_SCRIPT =
  '<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>';
