// Builders for the Git course: those of the HTML course (see its helpers for the
// markdown rules), plus the Git simulator (web: components/learn/git-playground).
import { code } from '../html/helpers.mjs';

export {
  code,
  fillBlank,
  lesson,
  mc,
  table,
  trueFalse,
} from '../html/helpers.mjs';

/** Commands for the student's own computer. */
export const terminal = (commands) => code(commands, 'bash');

/**
 * A Git simulator. Nothing in it touches a real computer.
 *  - files: the folder at the start, as { name: text }.
 *  - setup: what already happened, as commands, { name: text } writes and
 *    { gitHub } events.
 *  - steps: { text, run | write | gitHub, then }. `then` replaces `text`
 *    afterwards, to say what to notice. A step with none of these only explains.
 *  - gitHub: true shows GitHub too. An event there is 'create', or
 *    { write: { name: text }, message }, a commit by a friend named Dara
 *    (on main, or on `branch`).
 *  - pulls: shows pull requests. Their events are { open: branch, title },
 *    { comment }, by Dara, and 'merge'.
 *  - readme: shows README.md as GitHub does.
 *  - site: shows the website twice, on the student's computer and on GitHub
 *    Pages. The event 'publish' turns Pages on. After that, each push appears
 *    online a few seconds later. Pictures are SVG files.
 *  - preview: shows index.html (and style.css) as a page, also at old commits.
 * In `text` and `then`, code goes in backticks; other markdown is not read.
 */
export const playGit = (lesson) => code(JSON.stringify(lesson), 'git-live');

/** The address in every example. The simulator knows no other. */
export const GITHUB_URL = 'https://github.com/your-name/my-website.git';
