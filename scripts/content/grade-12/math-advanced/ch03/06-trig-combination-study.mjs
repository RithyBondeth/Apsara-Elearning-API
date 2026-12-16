// ជំពូក៣ មេរៀនទី២ — អនុគមន៍ត្រីកោណមាត្រចម្រុះ៖ cos 2x + 2cos x, a sin x + b cos x (សៀវភៅ ទំព័រ ៥៦–៥៧ និងលំហាត់ជំពូក)
import { fillBlank, graph, lesson, mc, numeric, trueFalse } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'អនុគមន៍ត្រីកោណមាត្រចម្រុះ៖ គូ ខួប និងទម្រង់ R sin(x + φ)',
  slug: 'adv-trig-combination-study',
  minutes: 55,
  pages: '៥៦–៥៧ និង ៦២',
  objectives: [
    'សិក្សាអនុគមន៍គូដែលផ្សំពី cos x និង cos 2x លើ [0, π] ហើយសង់ក្រាបពេញ។',
    t`សរសេរ $a\sin x + b\cos x$ ជាទម្រង់ $R\sin(x + \varphi)$ ដែល $R = \sqrt{a^2 + b^2}$។`,
    'ប្រើក្រាប ដើម្បីពិភាក្សាចំនួនឫសនៃសមីការ f(x) = m។',
  ],
  body: t`
## ១. អនុគមន៍គូ៖ $f(x) = \cos 2x + 2\cos x$

- **ដែន៖** $\mathbb{R}$។ **ខួប៖** $\cos 2x$ (ខួប $\pi$) និង $\cos x$ (ខួប $2\pi$) ⟹ $P = 2\pi$។
- **គូ៖** $f(-x) = \cos(-2x) + 2\cos(-x) = f(x)$ ⟹ ក្រាបឆ្លុះធៀប $y'y$ ⟹ សិក្សាលើ $[0, \pi]$។
- **ដេរីវេ៖**

$$
f'(x) = -2\sin 2x - 2\sin x = -4\sin x\cos x - 2\sin x = -2\sin x\,(2\cos x + 1)
$$

លើ $(0, \pi)$ មាន $\sin x > 0$ ⟹ $f'$ មានសញ្ញា **ផ្ទុយ** នឹង $2\cos x + 1$៖

- $2\cos x + 1 > 0$ ⟺ $\cos x > -\frac{1}{2}$ ⟺ $0 < x < \frac{2\pi}{3}$ ⟹ $f' < 0$។
- $2\cos x + 1 < 0$ ⟺ $\frac{2\pi}{3} < x < \pi$ ⟹ $f' > 0$។

| $x$ | $0$ | | $\frac{2\pi}{3}$ | | $\pi$ |
|---|---|---|---|---|---|
| $f'(x)$ | $0$ | $-$ | $0$ | $+$ | $0$ |
| $f(x)$ | $3$ | ↘ | $-\frac{3}{2}$ | ↗ | $-1$ |

**តម្លៃ៖** $f(0) = 1 + 2 = 3$; $f\left(\frac{2\pi}{3}\right) = \cos\frac{4\pi}{3} + 2\cos\frac{2\pi}{3} = -\frac{1}{2} - 1 = -\frac{3}{2}$; $f(\pi) = 1 - 2 = -1$។

**បកស្រាយ៖** $3$ ជាតម្លៃធំបំផុត (ត្រង់ $x = 2k\pi$), $-\frac{3}{2}$ ជាតម្លៃតូចបំផុត (ត្រង់ $x = \pm\frac{2\pi}{3} + 2k\pi$), ហើយ $f(\pi) = -1$ ជា **អតិបរមាធៀប** (ព្រោះ $f$ ក៏ចុះពីឆ្វេងនៃ $\pi$ ដោយឆ្លុះ)។

${graph({
  xRange: [-7, 7],
  yRange: [-2, 3.5],
  functions: [{ fn: 'cos(2*x) + 2*cos(x)', color: 'violet', label: 'y = cos 2x + 2cos x' }],
  points: [
    { x: 0, y: 3, label: 'អតិបរមា 3', color: 'rose' },
    { x: (2 * Math.PI) / 3, y: -1.5, label: '−3/2', color: 'emerald' },
    { x: (-2 * Math.PI) / 3, y: -1.5, color: 'emerald' },
    { x: Math.PI, y: -1, label: 'អតិបរមាធៀប (π, −1)', color: 'amber' },
  ],
  caption: 'ក្រាបឆ្លុះធៀប y′y ហើយមានខួប 2π',
})}

### ឧទាហរណ៍៖ ពិភាក្សាចំនួនឫស

ចំនួនឫសនៃ $\cos 2x + 2\cos x = m$ លើ $(-\pi, \pi]$ = ចំនួនចំណុចប្រសព្វនៃក្រាប និងបន្ទាត់ដេក $y = m$៖

| $m$ | ចំនួនឫស |
|---|---|
| $m < -\frac{3}{2}$ ឬ $m > 3$ | $0$ |
| $m = -\frac{3}{2}$ | $2$ ($x = \pm\frac{2\pi}{3}$) |
| $-\frac{3}{2} < m < -1$ | $4$ |
| $m = -1$ | $3$ (រួមទាំង $x = \pi$) |
| $-1 < m < 3$ | $2$ |
| $m = 3$ | $1$ ($x = 0$) |

## ២. ទម្រង់ $a\sin x + b\cos x$

### រូបមន្ត៖ ប្ដូរជាស៊ីនុសតែមួយ

$$
a\sin x + b\cos x = R\sin(x + \varphi), \qquad R = \sqrt{a^2 + b^2}, \quad \cos\varphi = \frac{a}{R}, \; \sin\varphi = \frac{b}{R}
$$

**ផលវិបាក៖** $-R \le a\sin x + b\cos x \le R$; ក្រាបជាខ្សែកោងស៊ីនុសដែលមានអំព្លីទុត $R$ និងខួប $2\pi$ រំកិល $\varphi$ ទៅឆ្វេង។

### ឧទាហរណ៍ ២

$g(x) = \sin x + \sqrt{3}\cos x$៖ $R = \sqrt{1 + 3} = 2$, $\cos\varphi = \frac{1}{2}$, $\sin\varphi = \frac{\sqrt{3}}{2}$ ⟹ $\varphi = \frac{\pi}{3}$។

$$
g(x) = 2\sin\left(x + \frac{\pi}{3}\right)
$$

- តម្លៃធំបំផុត $2$ ពេល $x + \frac{\pi}{3} = \frac{\pi}{2}$ ⟹ $x = \frac{\pi}{6}$។
- តម្លៃតូចបំផុត $-2$ ពេល $x = \frac{7\pi}{6}$។
- ពិនិត្យដោយដេរីវេ៖ $g'(x) = \cos x - \sqrt{3}\sin x = 0$ ⟺ $\tan x = \frac{1}{\sqrt{3}}$ ⟺ $x = \frac{\pi}{6}$ ឬ $\frac{7\pi}{6}$ ✓។

${graph({
  xRange: [-4, 7],
  yRange: [-2.5, 2.5],
  functions: [
    { fn: 'sin(x) + sqrt(3)*cos(x)', color: 'violet', label: 'y = sin x + √3 cos x' },
    { fn: 'sin(x)', color: 'slate', dashed: true, label: 'y = sin x' },
  ],
  points: [{ x: Math.PI / 6, y: 2, label: '(π/6, 2)', color: 'rose' }],
  caption: 'sin x + √3 cos x = 2 sin(x + π/3)៖ ពង្រីកអំព្លីទុតជា 2 និងរំកិល π/3 ទៅឆ្វេង',
})}

### កំហុសដែលជួបញឹកញាប់

យក $\tan\varphi = \frac{b}{a}$ តែមួយ ដោយមិនពិនិត្យសញ្ញា $\cos\varphi$ និង $\sin\varphi$ — អាចបានមុំខុសកាដ្រង់។ ឧ. $-\sin x - \sqrt{3}\cos x$ មាន $\tan\varphi = \sqrt{3}$ ដូចគ្នា តែ $\varphi = \frac{\pi}{3} + \pi = \frac{4\pi}{3}$។
`,
  practice: [
    [t`សរសេរ $\sqrt{3}\sin x - \cos x$ ជាទម្រង់ $R\sin(x + \varphi)$។`, t`$R = 2$, $\cos\varphi = \frac{\sqrt{3}}{2}$, $\sin\varphi = -\frac{1}{2}$ ⟹ $2\sin\left(x - \frac{\pi}{6}\right)$។`],
    [t`រកតម្លៃធំបំផុត និងតូចបំផុតនៃ $3\sin x + 4\cos x$។`, t`$R = 5$ ⟹ $[-5, 5]$។`],
    [t`ដោះស្រាយ $\sin x + \sqrt{3}\cos x = 1$ លើ $[0, 2\pi)$។`, t`$\sin\left(x + \frac{\pi}{3}\right) = \frac{1}{2}$ ⟹ $x + \frac{\pi}{3} = \frac{5\pi}{6}$ ឬ $\frac{13\pi}{6}$ ⟹ $x = \frac{\pi}{2}$ ឬ $\frac{11\pi}{6}$។`],
    [t`សិក្សា $f(x) = \cos 2x - 2\cos x$ លើ $[0, \pi]$។`, t`$f' = -2\sin 2x + 2\sin x = 2\sin x(1 - 2\cos x)$ ⟹ ចុះលើ $[0, \frac{\pi}{3}]$ ($-1 \to -\frac{3}{2}$) កើនលើ $[\frac{\pi}{3}, \pi]$ ($\to 3$)។`],
    [t`តើ $\cos 2x + 2\cos x = 0$ មានឫសប៉ុន្មានលើ $(-\pi, \pi]$?`, t`$-1 < 0 < 3$ ⟹ ឫស ២ (ឆ្លុះ $\pm x_0$, ដែល $\cos x_0 = \frac{-1 + \sqrt{3}}{2}$)។`],
    [t`បង្ហាញថា $f(x) = \cos^2 x + \sin x$ មាន $f(x) \le \frac{5}{4}$។`, t`$f = 1 - \sin^2 x + \sin x = \frac{5}{4} - \left(\sin x - \frac{1}{2}\right)^2 \le \frac{5}{4}$ (ស្មើពេល $\sin x = \frac{1}{2}$)។`],
  ],
  keyPoints: [
    t`$(\cos 2x + 2\cos x)' = -2\sin x(2\cos x + 1)$ — ទាញ $\sin x$ ជាកត្តារួម។`,
    'ក្រាប f និងបន្ទាត់ y = m ⟹ ចំនួនឫសនៃ f(x) = m។',
    t`$a\sin x + b\cos x = \sqrt{a^2 + b^2}\,\sin(x + \varphi)$។`,
    t`រក $\varphi$ ដោយ $\cos\varphi = \frac{a}{R}$ និង $\sin\varphi = \frac{b}{R}$ (មិនមែន $\tan$ តែមួយ)។`,
  ],
  questions: [
    mc(
      t`ដេរីវេនៃ $\cos 2x + 2\cos x$ គឺ៖`,
      [
        [t`$-2\sin x(2\cos x + 1)$`, true],
        [t`$2\sin x(2\cos x + 1)$`, false],
        [t`$-2\sin 2x + 2\sin x$`, false],
        [t`$-\sin 2x - 2\sin x$`, false],
      ],
      t`$-2\sin 2x - 2\sin x = -4\sin x\cos x - 2\sin x$។`,
    ),
    numeric(
      t`តម្លៃតូចបំផុតនៃ $\cos 2x + 2\cos x$?`,
      -1.5,
      t`ត្រង់ $x = \frac{2\pi}{3}$: $-\frac{1}{2} - 1$។`,
      { tolerance: 0 },
    ),
    numeric(
      t`តម្លៃធំបំផុតនៃ $\cos 2x + 2\cos x$?`,
      3,
      t`ត្រង់ $x = 0$។`,
      { tolerance: 0 },
    ),
    numeric(
      t`ចំនួនឫសនៃ $\cos 2x + 2\cos x = -1.2$ លើ $(-\pi, \pi]$?`,
      4,
      t`$-\frac{3}{2} < -1.2 < -1$។`,
      { tolerance: 0 },
    ),
    mc(
      t`$\sin x + \sqrt{3}\cos x$ ស្មើ៖`,
      [
        [t`$2\sin\left(x + \frac{\pi}{3}\right)$`, true],
        [t`$2\sin\left(x + \frac{\pi}{6}\right)$`, false],
        [t`$2\cos\left(x + \frac{\pi}{3}\right)$`, false],
        [t`$4\sin\left(x + \frac{\pi}{3}\right)$`, false],
      ],
      t`$R = 2$, $\varphi = \frac{\pi}{3}$។`,
    ),
    numeric(
      t`តម្លៃធំបំផុតនៃ $3\sin x + 4\cos x$?`,
      5,
      t`$\sqrt{9 + 16}$។`,
      { tolerance: 0 },
    ),
    trueFalse(
      t`$f(x) = \cos 2x + 2\cos x$ មានអតិបរមាធៀបត្រង់ $x = \pi$។`,
      true,
      t`$f$ កើនលើ $[\frac{2\pi}{3}, \pi]$ ហើយដោយ $f$ គូ និងមានខួប $2\pi$ វាចុះលើ $[\pi, \frac{4\pi}{3}]$ ⟹ អតិបរមាធៀប $-1$។`,
    ),
    numeric(
      t`$\sin x + \sqrt{3}\cos x$ ធំបំផុតត្រង់ $x = k\pi$ លើ $[0, 2\pi)$។ រក $k$ (ទសភាគ ៣ ខ្ទង់)។`,
      0.167,
      t`$x = \frac{\pi}{6}$។`,
      { tolerance: 0.001 },
    ),
    mc(
      t`$\sqrt{3}\sin x - \cos x$ ស្មើ៖`,
      [
        [t`$2\sin\left(x - \frac{\pi}{6}\right)$`, true],
        [t`$2\sin\left(x + \frac{\pi}{6}\right)$`, false],
        [t`$2\sin\left(x - \frac{\pi}{3}\right)$`, false],
        [t`$\sqrt{2}\sin\left(x - \frac{\pi}{4}\right)$`, false],
      ],
      t`$\cos\varphi = \frac{\sqrt{3}}{2}$, $\sin\varphi = -\frac{1}{2}$។`,
    ),
    fillBlank(
      t`$a\sin x + b\cos x = R\sin(x + \varphi)$ ដែល $R = \sqrt{a^2 + \square}$។ បំពេញ៖ ______`,
      ['b^2', 'b²'],
      t`$R = \sqrt{a^2 + b^2}$។`,
    ),
  ],
});
