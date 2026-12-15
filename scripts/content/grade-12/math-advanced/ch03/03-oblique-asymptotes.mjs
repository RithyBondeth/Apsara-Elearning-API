// ជំពូក៣ មេរៀនទី១ §២ (បន្ត) — អាស៊ីមតូតទ្រេត (សៀវភៅ ទំព័រ ៤៥–៤៨)
import { fillBlank, graph, lesson, mc, numeric, trueFalse } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'អាស៊ីមតូតទ្រេត៖ អនុគមន៍សនិទាន និងអសនិទាន',
  slug: 'adv-oblique-asymptotes',
  minutes: 55,
  pages: '៤៥–៤៨',
  objectives: [
    t`ឱ្យនិយមន័យអាស៊ីមតូតទ្រេត $y = mx + p$ ដោយលីមីត $\lim [f(x) - (mx + p)] = 0$។`,
    t`រកអាស៊ីមតូតទ្រេតនៃអនុគមន៍សនិទាន ដោយចែកពហុធា ហើយនៃ $\sqrt{ax^2 + bx + c}$ ដោយ $\sqrt{a}\left|x + \frac{b}{2a}\right|$។`,
    'កំណត់ទីតាំងក្រាបធៀបនឹងអាស៊ីមតូត និងសង់ក្រាបដែលមានអាស៊ីមតូតពីរផ្សេងគ្នានៅ ±∞។',
  ],
  body: t`
## ១. និយមន័យ

### និយមន័យ៖ អាស៊ីមតូតទ្រេត

បន្ទាត់ $y = mx + p$ ($m \ne 0$) ជា **អាស៊ីមតូតទ្រេត** នៃក្រាប $f$ ខាង $+\infty$ បើ

$$
\lim_{x \to +\infty} \big[f(x) - (mx + p)\big] = 0
$$

(ដូចគ្នាខាង $-\infty$)។ គេច្រើនសរសេរ $f(x) = mx + p + \varepsilon(x)$ ដែល $\varepsilon(x) \to 0$។ សញ្ញានៃ $\varepsilon(x)$ ប្រាប់ថាក្រាបនៅ **លើ** ($\varepsilon > 0$) ឬ **ក្រោម** ($\varepsilon < 0$) អាស៊ីមតូត។

### រូបមន្ត៖ វិធីរក $m$ និង $p$

បើមិនអាចសរសេរ $f$ ជាទម្រង់ខាងលើភ្លាមៗ៖

$$
m = \lim_{x \to \infty} \frac{f(x)}{x}, \qquad p = \lim_{x \to \infty} \big[f(x) - mx\big]
$$

## ២. អនុគមន៍សនិទាន

បើដឺក្រេភាគយក = ដឺក្រេភាគបែង + 1 គេចែកពហុធា។

### ឧទាហរណ៍ ១

$f(x) = \dfrac{x^2 + x - 1}{x - 1}$។ ចែក៖ $x^2 + x - 1 = (x - 1)(x + 2) + 1$ ⟹

$$
f(x) = x + 2 + \frac{1}{x - 1}
$$

$\varepsilon(x) = \frac{1}{x - 1} \to 0$ ⟹ អាស៊ីមតូតទ្រេត $y = x + 2$ (ខាង $\pm\infty$)។ ក្រាបនៅលើពេល $x > 1$ និងនៅក្រោមពេល $x < 1$។ បន្ថែមលើនោះ $x = 1$ ជាអាស៊ីមតូតឈរ។

## ៣. អនុគមន៍ $\sqrt{ax^2 + bx + c}$ ដែល $a > 0$

### ចំណុចសំខាន់៖ គន្លឹះ

សរសេរជាទម្រង់កាណូនិក $ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2 - \frac{\Delta}{4a}$។ ពេល $|x|$ ធំ តួថេរលែងសំខាន់៖

$$
\sqrt{ax^2 + bx + c} = \sqrt{a}\left|x + \frac{b}{2a}\right| + \varepsilon(x), \quad \varepsilon(x) \to 0
$$

ដូច្នេះមានអាស៊ីមតូត **ពីរ**៖ $y = \sqrt{a}\left(x + \frac{b}{2a}\right)$ ខាង $+\infty$ និង $y = -\sqrt{a}\left(x + \frac{b}{2a}\right)$ ខាង $-\infty$។ (ករណី $a < 0$ ដែនជាចន្លោះបិទ ⟹ គ្មានអាស៊ីមតូតទេ)។

### ឧទាហរណ៍ ២

$f(x) = \sqrt{x^2 + 4x + 5} = \sqrt{(x + 2)^2 + 1}$។ ខាង $+\infty$ ($x + 2 > 0$) ផ្ទៀងផ្ទាត់ដោយគុណនឹងកន្សោមឆ្លាស់៖

$$
f(x) - (x + 2) = \frac{(x + 2)^2 + 1 - (x + 2)^2}{\sqrt{(x + 2)^2 + 1} + (x + 2)} = \frac{1}{\sqrt{(x + 2)^2 + 1} + x + 2} \to 0^+
$$

⟹ $y = x + 2$ ជាអាស៊ីមតូតខាង $+\infty$ ហើយក្រាបនៅលើវា។ ដូចគ្នា ខាង $-\infty$ អាស៊ីមតូតគឺ $y = -x - 2$។

## ៤. ឧទាហរណ៍សំយោគ

### ឧទាហរណ៍ ៣

សិក្សា $g(x) = x + \sqrt{x^2 + 4x + 5}$។

- **ដែន៖** $\mathbb{R}$ (ព្រោះ $\Delta < 0$)។
- **ខាង $+\infty$៖** $g(x) = x + (x + 2) + \varepsilon(x) = 2x + 2 + \varepsilon(x)$ ⟹ អាស៊ីមតូតទ្រេត $y = 2x + 2$ និង $\lim g = +\infty$។
- **ខាង $-\infty$៖** $\sqrt{\cdots} = -(x + 2) + \varepsilon(x)$ ⟹ $g(x) = x - x - 2 + \varepsilon(x) = -2 + \varepsilon(x)$ ⟹ **អាស៊ីមតូតដេក** $y = -2$!
- **ដេរីវេ៖** $g'(x) = 1 + \frac{x + 2}{\sqrt{(x + 2)^2 + 1}}$។ ដោយ $|x + 2| < \sqrt{(x + 2)^2 + 1}$ ផលធៀបនៅចន្លោះ $-1$ និង $1$ ⟹ $g'(x) > 0$ ⟹ $g$ **កើនដាច់ខាត** លើ $\mathbb{R}$។

| $x$ | $-\infty$ | | $+\infty$ |
|---|---|---|---|
| $g'(x)$ | | $+$ | |
| $g(x)$ | $-2$ | ↗ | $+\infty$ |

${graph({
  xRange: [-8, 4],
  yRange: [-4, 8],
  functions: [
    { fn: 'x + sqrt(x^2 + 4*x + 5)', color: 'violet', label: 'y = x + √(x² + 4x + 5)' },
    { fn: '2*x + 2', color: 'rose', dashed: true, label: 'y = 2x + 2' },
  ],
  hAsymptotes: [{ y: -2, label: 'y = −2' }],
  points: [{ x: 0, y: Math.sqrt(5), label: '(0, √5)', color: 'slate' }],
  caption: 'អាស៊ីមតូតដេក y = −2 ខាង −∞ និងអាស៊ីមតូតទ្រេត y = 2x + 2 ខាង +∞',
})}

### កំហុសដែលជួបញឹកញាប់

- សរសេរ $\sqrt{(x + 2)^2} = x + 2$ ខាង $-\infty$ — ខុស! $\sqrt{A^2} = |A|$ ហើយពេល $x \to -\infty$, $|x + 2| = -(x + 2)$។
- ភ្លេចថាអាស៊ីមតូតខាង $+\infty$ និង $-\infty$ អាចខុសគ្នា។
`,
  practice: [
    [t`រកអាស៊ីមតូតនៃ $f(x) = \dfrac{2x^2 - 3x + 1}{x + 1}$។`, t`$2x^2 - 3x + 1 = (x + 1)(2x - 5) + 6$ ⟹ $f = 2x - 5 + \frac{6}{x + 1}$; ទ្រេត $y = 2x - 5$, ឈរ $x = -1$។`],
    [t`រកអាស៊ីមតូតនៃ $y = \sqrt{x^2 - 6x + 10}$។`, t`$\sqrt{(x - 3)^2 + 1}$ ⟹ $y = x - 3$ ខាង $+\infty$ និង $y = -x + 3$ ខាង $-\infty$។`],
    [t`រកអាស៊ីមតូតនៃ $y = \sqrt{4x^2 + 4x + 2}$។`, t`$= 2\sqrt{\left(x + \frac{1}{2}\right)^2 + \frac{1}{4}}$ ⟹ $y = 2x + 1$ (+∞) និង $y = -2x - 1$ (−∞)។`],
    [t`រកអាស៊ីមតូតនៃ $y = 2x + 3 - \sqrt{4x^2 + x + 1}$ ខាង $+\infty$ និង $-\infty$។`, t`$\sqrt{4x^2 + x + 1} \approx 2\left|x + \frac{1}{8}\right|$; ខាង $+\infty$: $y \to 3 - \frac{1}{4} = \frac{11}{4}$ (ដេក); ខាង $-\infty$: $y \approx 4x + 3 + \frac{1}{4} = 4x + \frac{13}{4}$ (ទ្រេត)។`],
    [t`ប្រើ $m = \lim \frac{f(x)}{x}$, $p = \lim [f(x) - mx]$ ចំពោះ $f(x) = \sqrt{x^2 + 2x}$ ខាង $+\infty$។`, t`$m = 1$; $\sqrt{x^2 + 2x} - x = \frac{2x}{\sqrt{x^2 + 2x} + x} \to 1$ ⟹ $y = x + 1$។`],
    [t`ពិនិត្យទីតាំងក្រាប $f(x) = x + 2 + \frac{1}{x - 1}$ ធៀបនឹង $y = x + 2$។`, t`$\varepsilon = \frac{1}{x - 1}$: លើពេល $x > 1$, ក្រោមពេល $x < 1$។`],
  ],
  keyPoints: [
    t`$y = mx + p$ ជាអាស៊ីមតូតទ្រេត ⟺ $f(x) - (mx + p) \to 0$។`,
    'សនិទាន៖ ចែកពហុធា — ផលចែកជាអាស៊ីមតូត សំណល់/ភាគបែងជា ε(x)។',
    t`$\sqrt{ax^2 + bx + c} \approx \sqrt{a}\left|x + \frac{b}{2a}\right|$ ($a > 0$) ⟹ អាស៊ីមតូតពីរខុសគ្នា។`,
    t`$\sqrt{A^2} = |A|$ — ប្រយ័ត្នសញ្ញាខាង $-\infty$។`,
  ],
  questions: [
    mc(
      t`អាស៊ីមតូតទ្រេតនៃ $\frac{x^2 + x - 1}{x - 1}$ គឺ៖`,
      [
        [t`$y = x + 2$`, true],
        [t`$y = x + 1$`, false],
        [t`$y = x$`, false],
        [t`$x = 1$`, false],
      ],
      t`$f = x + 2 + \frac{1}{x - 1}$។`,
    ),
    mc(
      t`អាស៊ីមតូតនៃ $\sqrt{x^2 + 4x + 5}$ ខាង $-\infty$ គឺ៖`,
      [
        [t`$y = -x - 2$`, true],
        [t`$y = x + 2$`, false],
        [t`$y = -x + 2$`, false],
        [t`$y = 0$`, false],
      ],
      t`$\sqrt{(x + 2)^2 + 1} \approx |x + 2| = -(x + 2)$ ពេល $x \to -\infty$។`,
    ),
    numeric(
      t`$g(x) = x + \sqrt{x^2 + 4x + 5}$។ គណនា $\lim_{x \to -\infty} g(x)$។`,
      -2,
      t`$x - (x + 2) = -2$។`,
      { tolerance: 0 },
    ),
    numeric(
      t`$g(x) = x + \sqrt{x^2 + 4x + 5}$ មានអាស៊ីមតូតទ្រេត $y = mx + 2$ ខាង $+\infty$។ រក $m$។`,
      2,
      t`$x + (x + 2) = 2x + 2$។`,
      { tolerance: 0 },
    ),
    trueFalse(
      t`$\sqrt{(x + 2)^2} = x + 2$ ចំពោះគ្រប់ $x$។`,
      false,
      t`$\sqrt{A^2} = |A|$; ពេល $x < -2$ ស្មើ $-(x + 2)$។`,
    ),
    numeric(
      t`$f(x) = \sqrt{x^2 + 2x}$។ គណនា $p = \lim_{x \to +\infty} [f(x) - x]$។`,
      1,
      t`$\frac{2x}{\sqrt{x^2 + 2x} + x} \to \frac{2}{2}$។`,
      { tolerance: 0 },
    ),
    mc(
      t`$f(x) = x + 2 + \frac{1}{x - 1}$។ ពេល $x > 1$ ក្រាបនៅ៖`,
      [
        [t`លើអាស៊ីមតូត $y = x + 2$`, true],
        [t`ក្រោមអាស៊ីមតូត $y = x + 2$`, false],
        ['លើអាស៊ីមតូតត្រង់កន្លះ ក្រោមត្រង់កន្លះ', false],
        ['ត្រួតលើអាស៊ីមតូត', false],
      ],
      t`$\varepsilon(x) = \frac{1}{x - 1} > 0$។`,
    ),
    mc(
      t`$y = \sqrt{-x^2 + 4}$ មានអាស៊ីមតូតទ្រេតឬទេ?`,
      [
        ['គ្មាន ព្រោះដែនជាចន្លោះបិទ [−2, 2]', true],
        ['មាន y = x', false],
        ['មាន y = −x', false],
        ['មានទាំងពីរ', false],
      ],
      'a < 0 ⟹ គ្មានអាស៊ីមតូត។',
    ),
    numeric(
      t`អាស៊ីមតូតនៃ $\sqrt{4x^2 + 4x + 2}$ ខាង $+\infty$ គឺ $y = 2x + p$។ រក $p$។`,
      1,
      t`$2\left(x + \frac{1}{2}\right) = 2x + 1$។`,
      { tolerance: 0 },
    ),
    fillBlank(
      t`$m = \lim_{x \to \infty} \frac{f(x)}{\square}$។ បំពេញ៖ ______`,
      ['x'],
      'មេគុណប្រាប់ទិសនៃអាស៊ីមតូតទ្រេត។',
    ),
  ],
});
