// ជំពូក៣ មេរៀនទី២ — អនុគមន៍ត្រីកោណមាត្រជាប្រភាគ៖ ដែន អាស៊ីមតូតឈរ និងក្រាប (សៀវភៅ ទំព័រ ៥៧–៦០)
import { fillBlank, graph, lesson, mc, numeric, trueFalse } from '../helpers.mjs';

const t = String.raw;

const PI = Math.PI;

export default lesson({
  title: 'អនុគមន៍ត្រីកោណមាត្រជាប្រភាគ និងអាស៊ីមតូតឈរ',
  slug: 'adv-trig-rational-study',
  minutes: 55,
  pages: '៥៧–៦០',
  objectives: [
    'កំណត់ដែននៃអនុគមន៍ត្រីកោណមាត្រជាប្រភាគ ដោយដកឫសនៃភាគបែង។',
    'រកអាស៊ីមតូតឈរ និងលីមីតម្ខាងៗ ដោយសិក្សាសញ្ញាភាគបែង។',
    'សិក្សាអថេរភាព និងសង់ក្រាបលើខួបមួយ រួចពង្រីកដោយខួប និងភាពសេស/គូ។',
  ],
  body: t`
## ១. វិធីសាស្ត្រ

### ចំណុចសំខាន់៖ ផែនការសម្រាប់ $f(x) = \frac{u(x)}{v(x)}$ ត្រីកោណមាត្រ

1. **ដែន៖** $v(x) \ne 0$ — ដោះស្រាយសមីការត្រីកោណមាត្រ $v(x) = 0$ (មានឫសរាប់មិនអស់)។
2. **ខួប និងគូ/សេស** ⟹ ចន្លោះសិក្សា។
3. **លីមីតម្ខាងៗ** ត្រង់ឫសនៃ $v$៖ បើ $u \ne 0$ ⟹ អាស៊ីមតូតឈរ; សញ្ញា $\pm\infty$ តាមសញ្ញា $u$ និង $v$។
4. **ដេរីវេ** តាម $\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$ — ប្រើ $\sin^2 x + \cos^2 x = 1$ ដើម្បីសម្រួលភាគយក។
5. **តារាង និងក្រាប**។

## ២. ឧទាហរណ៍ពេញលេញ

### ឧទាហរណ៍ ១

សិក្សា $f(x) = \dfrac{\sin x}{1 - 2\cos x}$។

**ដែន៖** $1 - 2\cos x = 0$ ⟺ $\cos x = \frac{1}{2}$ ⟺ $x = \pm\frac{\pi}{3} + 2k\pi$ ⟹ $D = \mathbb{R} \setminus \left\{\pm\frac{\pi}{3} + 2k\pi\right\}$។

**ខួប និងភាពសេស៖** ខួប $2\pi$; $f(-x) = \frac{-\sin x}{1 - 2\cos x} = -f(x)$ ⟹ សេស ⟹ សិក្សាលើ $\left[0, \frac{\pi}{3}\right) \cup \left(\frac{\pi}{3}, \pi\right]$។

**ដេរីវេ៖**

$$
f'(x) = \frac{\cos x(1 - 2\cos x) - \sin x(2\sin x)}{(1 - 2\cos x)^2} = \frac{\cos x - 2(\cos^2 x + \sin^2 x)}{(1 - 2\cos x)^2} = \frac{\cos x - 2}{(1 - 2\cos x)^2}
$$

ដោយ $\cos x \le 1 < 2$ ⟹ $f'(x) < 0$ ⟹ $f$ **ចុះ** លើចន្លោះនីមួយៗនៃដែន។

**លីមីតត្រង់ $\frac{\pi}{3}$៖** ភាគយក $\to \frac{\sqrt{3}}{2} > 0$។

- $x \to \frac{\pi}{3}^-$៖ $\cos x > \frac{1}{2}$ ⟹ $1 - 2\cos x \to 0^-$ ⟹ $f(x) \to -\infty$។
- $x \to \frac{\pi}{3}^+$៖ $\cos x < \frac{1}{2}$ ⟹ $1 - 2\cos x \to 0^+$ ⟹ $f(x) \to +\infty$។

⟹ $x = \frac{\pi}{3}$ (និង $x = \pm\frac{\pi}{3} + 2k\pi$) ជា **អាស៊ីមតូតឈរ**។

| $x$ | $0$ | | $\frac{\pi}{3}$ | | $\frac{\pi}{2}$ | | $\pi$ |
|---|---|---|---|---|---|---|---|
| $f'(x)$ | $-1$ | $-$ | ‖ | $-$ | | $-$ | $-\frac{1}{3}$ |
| $f(x)$ | $0$ | ↘ $-\infty$ | ‖ | $+\infty$ ↘ | $1$ | ↘ | $0$ |

**ចំណុចពិសេស៖** $f'(0) = \frac{1 - 2}{(1 - 2)^2} = -1$ ⟹ បន្ទាត់ប៉ះត្រង់ $O$៖ $y = -x$។ $f(\pi) = 0$ និង $f\left(\frac{\pi}{2}\right) = 1$។

${graph({
  xRange: [-7, 7],
  yRange: [-4, 4],
  functions: [
    { fn: 'sin(x)/(1 - 2*cos(x))', color: 'violet', label: 'y = sin x / (1 − 2cos x)' },
    { fn: '-x', color: 'slate', dashed: true, label: 'y = −x' },
  ],
  vAsymptotes: [
    { x: PI / 3, label: 'x = π/3' },
    { x: -PI / 3, label: 'x = −π/3' },
    { x: (5 * PI) / 3 },
    { x: (-5 * PI) / 3 },
  ],
  points: [
    { x: PI / 2, y: 1, label: '(π/2, 1)', color: 'rose' },
    { x: PI, y: 0, label: '(π, 0)', color: 'slate' },
  ],
  caption: 'ចុះលើចន្លោះនីមួយៗ អាស៊ីមតូតឈរត្រង់ x = ±π/3 + 2kπ ហើយឆ្លុះធៀប O',
})}

## ៣. ឧទាហរណ៍ទី២៖ $\tan x - x$

សិក្សា $g(x) = \tan x - x$ លើ $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$។

- $g'(x) = (1 + \tan^2 x) - 1 = \tan^2 x \ge 0$ (ស្មើ $0$ តែត្រង់ $x = 0$) ⟹ $g$ **កើនដាច់ខាត**។
- $\lim_{x \to \frac{\pi}{2}^-} g(x) = +\infty$ និង $\lim_{x \to -\frac{\pi}{2}^+} g(x) = -\infty$ ⟹ អាស៊ីមតូតឈរ $x = \pm\frac{\pi}{2}$។
- $g''(x) = 2\tan x(1 + \tan^2 x)$ ប្ដូរសញ្ញាត្រង់ $0$ ⟹ $O$ ជាចំណុចរបត់ដែលមានបន្ទាត់ប៉ះដេក។

**ផលវិបាក៖** $g$ កើន និង $g(0) = 0$ ⟹ $\tan x > x$ ចំពោះ $0 < x < \frac{\pi}{2}$ — វិសមភាពល្បីដែលប្រើញឹកញាប់។

${graph({
  xRange: [-1.6, 1.6],
  yRange: [-3, 3],
  functions: [
    { fn: 'tan(x) - x', color: 'violet', label: 'y = tan x − x' },
    { fn: 'tan(x)', color: 'cyan', dashed: true, label: 'y = tan x' },
    { fn: 'x', color: 'slate', dashed: true, label: 'y = x' },
  ],
  vAsymptotes: [{ x: PI / 2 }, { x: -PI / 2 }],
  caption: 'tan x − x កើនជានិច្ច ⟹ tan x > x លើ (0, π/2)',
})}

### កំហុសដែលជួបញឹកញាប់

- ភ្លេចដកចំណុចដែលភាគបែងស្មើសូន្យនៅ **ខួបផ្សេងៗ** ($+2k\pi$)។
- សរសេរ «$f$ ចុះលើ $D$» — ត្រូវថា «ចុះលើចន្លោះនីមួយៗនៃ $D$» (ព្រោះ $f$ លោតពី $-\infty$ ទៅ $+\infty$ ត្រង់អាស៊ីមតូត)។
`,
  practice: [
    [t`រកដែនកំណត់នៃ $f(x) = \dfrac{\cos x}{1 + 2\sin x}$។`, t`$\sin x \ne -\frac{1}{2}$ ⟹ $x \ne -\frac{\pi}{6} + 2k\pi$ និង $x \ne \frac{7\pi}{6} + 2k\pi$។`],
    [t`គណនាដេរីវេនៃ $f(x) = \dfrac{\cos x}{1 + 2\sin x}$ ហើយសម្រួល។`, t`$f' = \frac{-\sin x(1 + 2\sin x) - 2\cos^2 x}{(1 + 2\sin x)^2} = \frac{-\sin x - 2}{(1 + 2\sin x)^2} < 0$។`],
    [t`រកអាស៊ីមតូតឈរនៃ $y = \dfrac{1}{\sin x}$ លើ $(-\pi, \pi)$ និងលីមីតម្ខាងៗត្រង់ $0$។`, t`$x = 0$: $\lim_{0^+} = +\infty$, $\lim_{0^-} = -\infty$។`],
    [t`សិក្សា $y = \dfrac{\sin x}{3 + \cos x}$ លើ $[0, \pi]$។`, t`$y' = \frac{3\cos x + 1}{(3 + \cos x)^2}$ ⟹ កើនរហូតដល់ $x_0$ ដែល $\cos x_0 = -\frac{1}{3}$ រួចចុះ; $y_{\max} = \frac{2\sqrt{2}/3}{8/3} = \frac{\sqrt{2}}{4}$; គ្មានអាស៊ីមតូត (ភាគបែង ≥ 2)។`],
    [t`បង្ហាញថា $\sin x < x$ ចំពោះ $x > 0$។`, t`$h(x) = x - \sin x$, $h' = 1 - \cos x \ge 0$ ⟹ $h$ កើន ⟹ $h(x) > h(0) = 0$។`],
    [t`$f(x) = \frac{\sin x}{1 - 2\cos x}$។ គណនា $f\left(\frac{2\pi}{3}\right)$។`, t`$\frac{\sqrt{3}/2}{1 + 1} = \frac{\sqrt{3}}{4} \approx 0.433$។`],
  ],
  keyPoints: [
    'ដែន៖ ដកឫសទាំងអស់នៃភាគបែង (គ្រប់ខួប)។',
    'ភាគបែង → 0 និងភាគយក ≠ 0 ⟹ អាស៊ីមតូតឈរ; សញ្ញាតាមតារាងសញ្ញា។',
    t`ប្រើ $\sin^2 x + \cos^2 x = 1$ ដើម្បីសម្រួលភាគយកនៃ $f'$។`,
    t`$\tan x > x > \sin x$ ចំពោះ $0 < x < \frac{\pi}{2}$។`,
  ],
  questions: [
    mc(
      t`ដែនកំណត់នៃ $\frac{\sin x}{1 - 2\cos x}$ ដកចេញនូវ៖`,
      [
        [t`$x = \pm\frac{\pi}{3} + 2k\pi$`, true],
        [t`$x = \frac{\pi}{3} + k\pi$`, false],
        [t`$x = \pm\frac{\pi}{6} + 2k\pi$`, false],
        [t`$x = k\pi$`, false],
      ],
      t`$\cos x = \frac{1}{2}$។`,
    ),
    mc(
      t`ដេរីវេនៃ $\frac{\sin x}{1 - 2\cos x}$ គឺ៖`,
      [
        [t`$\frac{\cos x - 2}{(1 - 2\cos x)^2}$`, true],
        [t`$\frac{\cos x + 2}{(1 - 2\cos x)^2}$`, false],
        [t`$\frac{\cos x}{2\sin x}$`, false],
        [t`$\frac{1 - 2\cos x}{\sin^2 x}$`, false],
      ],
      t`ភាគយក $\cos x - 2\cos^2 x - 2\sin^2 x = \cos x - 2$។`,
    ),
    trueFalse(
      t`$\frac{\sin x}{1 - 2\cos x}$ ចុះលើចន្លោះនីមួយៗនៃដែនរបស់វា។`,
      true,
      t`$\cos x - 2 < 0$។`,
    ),
    mc(
      t`$\lim_{x \to \frac{\pi}{3}^-} \frac{\sin x}{1 - 2\cos x}$ ស្មើ៖`,
      [
        [t`$-\infty$`, true],
        [t`$+\infty$`, false],
        [t`$0$`, false],
        [t`$\frac{\sqrt{3}}{2}$`, false],
      ],
      t`ភាគបែង $\to 0^-$ ព្រោះ $\cos x > \frac{1}{2}$។`,
    ),
    numeric(
      t`មេគុណប្រាប់ទិសនៃបន្ទាត់ប៉ះត្រង់ $O$ នៃ $\frac{\sin x}{1 - 2\cos x}$?`,
      -1,
      t`$f'(0) = \frac{1 - 2}{1}$។`,
      { tolerance: 0 },
    ),
    numeric(
      t`គណនា $f\left(\frac{\pi}{2}\right)$ ចំពោះ $f(x) = \frac{\sin x}{1 - 2\cos x}$។`,
      1,
      t`$\frac{1}{1 - 0}$។`,
      { tolerance: 0 },
    ),
    mc(
      t`$(\tan x - x)'$ ស្មើ៖`,
      [
        [t`$\tan^2 x$`, true],
        [t`$\frac{1}{\cos^2 x}$`, false],
        [t`$\tan x$`, false],
        [t`$1 - \tan^2 x$`, false],
      ],
      t`$1 + \tan^2 x - 1$។`,
    ),
    trueFalse(
      t`$\tan x > x$ ចំពោះគ្រប់ $x \in \left(0, \frac{\pi}{2}\right)$។`,
      true,
      t`$\tan x - x$ កើន និងស្មើ $0$ ត្រង់ $0$។`,
    ),
    numeric(
      t`$y = \frac{\sin x}{3 + \cos x}$ មានអតិបរមាលើ $[0, \pi]$ ប្រហែល (ទសភាគ ៣ ខ្ទង់)?`,
      0.354,
      t`ត្រង់ $\cos x = -\frac{1}{3}$: $\frac{\sqrt{2}}{4}$។`,
      { tolerance: 0.001 },
    ),
    fillBlank(
      t`ភាគបែងស្មើ $0$ និងភាគយកខុសពី $0$ ⟹ ក្រាបមានអាស៊ីមតូត______។`,
      ['ឈរ'],
      'លីមីតម្ខាងៗស្មើ ±∞។',
    ),
  ],
});
