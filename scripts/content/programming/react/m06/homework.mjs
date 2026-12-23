// The homework app grows step by step. The lessons put its parts in one editor,
// or show each part as a file of its own (see HOMEWORK_FILES).
import { USE_SAVED } from '../m05/02-storage.mjs';

export const join = (...parts) => parts.map((part) => part.trim()).join('\n\n');

const FIELD = `
const FIELD = "w-full rounded-lg border border-slate-400 bg-white p-2";
`;

const SAMPLE = `
const SAMPLE = [
  { id: 1, title: "លំហាត់ទី 5", subject: "គណិតវិទ្យា", due: "2027-01-08", done: false },
  { id: 2, title: "អានជំពូកទី 2", subject: "ភាសាខ្មែរ", due: "2027-01-05", done: true },
];
`;

const TASK_ROW_STILL = `
function TaskRow({ task }) {
  return (
    <li className="flex items-center gap-3 rounded-lg bg-white p-3 shadow-sm">
      <span className={task.done ? "flex-1 text-slate-500 line-through" : "flex-1"}>
        {task.subject}៖ {task.title} ({task.due})
      </span>
    </li>
  );
}
`;

const TASK_ROW = `
function TaskRow({ task, onToggle, onDelete }) {
  return (
    <li className="flex items-center gap-3 rounded-lg bg-white p-3 shadow-sm">
      <label className="flex flex-1 items-center gap-3">
        <input type="checkbox" checked={task.done} onChange={onToggle} />
        <span className={task.done ? "text-slate-500 line-through" : ""}>
          {task.subject}៖ {task.title} ({task.due})
        </span>
      </label>
      <button
        className="text-red-700"
        aria-label={\`លុប \${task.title}\`}
        onClick={onDelete}
      >
        លុប
      </button>
    </li>
  );
}
`;

const FORM_CONSTANTS = `
const SUBJECTS = ["គណិតវិទ្យា", "រូបវិទ្យា", "ភាសាខ្មែរ"];
const EMPTY = { title: "", subject: SUBJECTS[0], due: "" };
`;

const TASK_FORM = `
function TaskForm({ onAdd }) {
  const [form, setForm] = useState(EMPTY);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const title = form.title.trim();
    if (title === "") {
      return;
    }

    onAdd({ ...form, title });
    setForm({ ...EMPTY, subject: form.subject });
  }

  return (
    <form className="space-y-3" onSubmit={handleSubmit}>
      <label className="block">
        កិច្ចការ
        <input
          name="title"
          className={FIELD}
          value={form.title}
          onChange={handleChange}
          required
        />
      </label>
      <label className="block">
        មុខវិជ្ជា
        <select
          name="subject"
          className={FIELD}
          value={form.subject}
          onChange={handleChange}
        >
          {SUBJECTS.map((subject) => (
            <option key={subject}>{subject}</option>
          ))}
        </select>
      </label>
      <label className="block">
        ថ្ងៃផុតកំណត់
        <input
          name="due"
          type="date"
          className={FIELD}
          value={form.due}
          onChange={handleChange}
          required
        />
      </label>
      <button className="rounded-lg bg-teal-700 px-4 py-2 text-white">
        បន្ថែម
      </button>
    </form>
  );
}
`;

const FILTERS = `
const FILTERS = ["ទាំងអស់", "នៅសល់", "រួចរាល់"];

function Filters({ chosen, onChoose }) {
  return (
    <div className="flex gap-2">
      {FILTERS.map((name) => (
        <button
          key={name}
          className={
            name === chosen
              ? "rounded-lg bg-teal-700 px-3 py-1 text-white"
              : "rounded-lg bg-slate-200 px-3 py-1"
          }
          aria-pressed={name === chosen}
          onClick={() => onChoose(name)}
        >
          {name}
        </button>
      ))}
    </div>
  );
}
`;

const SUMMARY = `
function Summary({ tasks }) {
  const left = tasks.filter((task) => !task.done).length;

  if (tasks.length === 0) {
    return <p role="status">មិនទាន់មានកិច្ចការទេ។ បន្ថែមមួយនៅខាងលើ!</p>;
  }
  if (left === 0) {
    return <p role="status">រួចរាល់ទាំងអស់ហើយ! 🎉</p>;
  }
  return (
    <p role="status">
      នៅសល់ {left} ក្នុងចំណោម {tasks.length}
    </p>
  );
}
`;

const APP_STILL = `
export default function App() {
  return (
    <main className="space-y-4 bg-slate-100 p-6 text-slate-900">
      <h1 className="text-2xl font-bold leading-relaxed">កិច្ចការផ្ទះ</h1>
      <ul className="space-y-2">
        {SAMPLE.map((task) => (
          <TaskRow key={task.id} task={task} />
        ))}
      </ul>
    </main>
  );
}
`;

const HANDLERS = `
  function handleAdd(task) {
    setTasks([...tasks, { ...task, id: Date.now(), done: false }]);
  }

  function handleToggle(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  }

  function handleDelete(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }
`.trim();

const rows = (name) =>
  `
        {${name}.map((task) => (
          <TaskRow
            key={task.id}
            task={task}
            onToggle={() => handleToggle(task.id)}
            onDelete={() => handleDelete(task.id)}
          />
        ))}
`.trim();

const APP_CLICKS = `
export default function App() {
  const [tasks, setTasks] = useState(SAMPLE);

  ${HANDLERS}

  return (
    <main className="space-y-4 bg-slate-100 p-6 text-slate-900">
      <h1 className="text-2xl font-bold leading-relaxed">កិច្ចការផ្ទះ</h1>
      <TaskForm onAdd={handleAdd} />
      <ul className="space-y-2">
        ${rows('tasks')}
      </ul>
    </main>
  );
}
`;

export const APP = `
export default function App() {
  const [tasks, setTasks] = useSaved("homework:tasks", []);
  const [filter, setFilter] = useState("ទាំងអស់");

  const shown = tasks.filter(
    (task) =>
      filter === "ទាំងអស់" ||
      (filter === "រួចរាល់" && task.done) ||
      (filter === "នៅសល់" && !task.done),
  );

  ${HANDLERS}

  return (
    <main className="space-y-4 bg-slate-100 p-6 text-slate-900">
      <h1 className="text-2xl font-bold leading-relaxed">កិច្ចការផ្ទះ</h1>
      <TaskForm onAdd={handleAdd} />
      <Filters chosen={filter} onChoose={setFilter} />
      <ul className="space-y-2">
        ${rows('shown')}
      </ul>
      <Summary tasks={tasks} />
    </main>
  );
}
`;

const REACT_STATE = 'import { useState } from "react";';
const REACT_BOTH = 'import { useEffect, useState } from "react";';

export const STEP_1 = join(SAMPLE, TASK_ROW_STILL, APP_STILL);

export const STEP_2 = join(
  REACT_STATE,
  SAMPLE,
  FORM_CONSTANTS,
  FIELD,
  TASK_FORM,
  TASK_ROW,
  APP_CLICKS,
);

export const STEP_3 = join(
  REACT_BOTH,
  FORM_CONSTANTS,
  FIELD,
  USE_SAVED,
  TASK_FORM,
  FILTERS,
  TASK_ROW,
  SUMMARY,
  APP,
);

const TASK_ROW_EDIT = `
function TaskRow({ task, onToggle, onDelete, onRename }) {
  const [draft, setDraft] = useState(null);

  function handleSubmit(event) {
    event.preventDefault();
    if (draft.trim() !== "") {
      onRename(draft.trim());
    }
    setDraft(null);
  }

  if (draft !== null) {
    return (
      <li className="rounded-lg bg-white p-3 shadow-sm">
        <form className="flex gap-2" onSubmit={handleSubmit}>
          <input
            className={FIELD}
            aria-label="ឈ្មោះថ្មី"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
          <button className="text-teal-700">រក្សាទុក</button>
        </form>
      </li>
    );
  }

  return (
    <li className="flex items-center gap-3 rounded-lg bg-white p-3 shadow-sm">
      <label className="flex flex-1 items-center gap-3">
        <input type="checkbox" checked={task.done} onChange={onToggle} />
        <span className={task.done ? "text-slate-500 line-through" : ""}>
          {task.subject}៖ {task.title} ({task.due})
        </span>
      </label>
      <button
        className="text-teal-700"
        aria-label={\`កែ \${task.title}\`}
        onClick={() => setDraft(task.title)}
      >
        កែ
      </button>
      <button
        className="text-red-700"
        aria-label={\`លុប \${task.title}\`}
        onClick={onDelete}
      >
        លុប
      </button>
    </li>
  );
}
`;

const change = (source, ...edits) =>
  edits.reduce((text, [from, to]) => {
    if (!text.includes(from)) throw new Error(`Not in the app: ${from}`);
    return text.replace(from, to);
  }, source);

const APP_EDIT = change(
  APP,
  [
    `  const shown = tasks.filter(
    (task) =>
      filter === "ទាំងអស់" ||
      (filter === "រួចរាល់" && task.done) ||
      (filter === "នៅសល់" && !task.done),
  );`,
    `  const hasDone = tasks.some((task) => task.done);
  const shown = tasks
    .filter(
      (task) =>
        filter === "ទាំងអស់" ||
        (filter === "រួចរាល់" && task.done) ||
        (filter === "នៅសល់" && !task.done),
    )
    .sort((a, b) => a.due.localeCompare(b.due));`,
  ],
  [
    '\n\n  return (',
    `

  function handleRename(id, title) {
    setTasks(
      tasks.map((task) => (task.id === id ? { ...task, title } : task)),
    );
  }

  return (`,
  ],
  [
    'onDelete={() => handleDelete(task.id)}\n',
    `onDelete={() => handleDelete(task.id)}
            onRename={(title) => handleRename(task.id, title)}
`,
  ],
  [
    '      <Summary tasks={tasks} />\n',
    `      <Summary tasks={tasks} />
      {hasDone && (
        <button
          className="rounded-lg border border-slate-400 px-4 py-2"
          onClick={() => setTasks(tasks.filter((task) => !task.done))}
        >
          លុបអ្វីដែលរួចរាល់
        </button>
      )}
`,
  ],
);

export const HOMEWORK_ANSWER = join(
  REACT_BOTH,
  FORM_CONSTANTS,
  FIELD,
  USE_SAVED,
  TASK_FORM,
  FILTERS,
  TASK_ROW_EDIT,
  SUMMARY,
  APP_EDIT,
);

const asDefault = (source) =>
  source.replace('\nfunction ', '\nexport default function ');

/** The same app, one part in each file, for a project on the student's computer. */
export const HOMEWORK_FILES = {
  'src/useSaved.js': join(
    REACT_BOTH,
    USE_SAVED.replace('function useSaved', 'export default function useSaved'),
  ),
  'src/TaskForm.jsx': join(
    REACT_STATE,
    FORM_CONSTANTS,
    FIELD,
    asDefault(TASK_FORM),
  ),
  'src/Filters.jsx': asDefault(FILTERS).trim(),
  'src/TaskRow.jsx': asDefault(TASK_ROW).trim(),
  'src/Summary.jsx': asDefault(SUMMARY).trim(),
  'src/App.jsx': join(
    `
import { useState } from "react";
import Filters from "./Filters.jsx";
import Summary from "./Summary.jsx";
import TaskForm from "./TaskForm.jsx";
import TaskRow from "./TaskRow.jsx";
import useSaved from "./useSaved.js";
`,
    APP,
  ),
};
