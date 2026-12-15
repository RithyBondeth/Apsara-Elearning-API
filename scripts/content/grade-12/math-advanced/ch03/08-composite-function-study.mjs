// ជំពូក៣ (បំពេញបន្ថែម) — សិក្សាអនុគមន៍អិចស្ប៉ូណង់ស្យែល និងលោការីតពេញលេញ
import { fillBlank, graph, lesson, mc, numeric, trueFalse } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'សិក្សាអនុគមន៍ផ្សំ (អិចស្ប៉ូណង់ស្យែល/លោការីត) ពេញលេញ',
  slug: 'adv-composite-function-study',
  minutes: 55,
  pages: '៤១ (គោលបំណងជំពូក) — ជាការបំពេញបន្ថែមលើអនុគមន៍ e^x និង ln x',
  objectives: [
    t`ប្រើលីមីតគោល $\lim_{x \to +\infty} \frac{x^n}{e^x} = 0$ និង $\lim_{x \to +\infty} \frac{\ln x}{x} = 0$ ដើម្បីរកអាស៊ីមតូត។`,
    t`សិក្សាអថេរភាពអនុគមន៍ទម្រង់ $P(x)e^{ax}$ និង $f(\ln x)$ ដោយដាក់ $f'$ ជាកត្តា។`,
    'បញ្ចូលភាពប៉ោង ចំណុចរបត់ និងអាស៊ីមតូតទៅក្នុងក្រាបពេញលេញ។',
  ],
  body: t`
## ១. លីមីតគោល («អិចស្ប៉ូណង់ស្យែលឈ្នះ ពហុធាឈ្នះលោការីត»)

### រូបមន្ត៖ ល្បឿនកំណើន

$$
\lim_{x \to +\infty} \frac{e^x}{x^n} = +\infty, \qquad \lim_{x \to -\infty} x^n e^x = 0, \qquad \lim_{x \to +\infty} \frac{\ln x}{x^n} = 0, \qquad \lim_{x \to 0^+} x^n \ln x = 0
$$

($n \ge 1$)។ ពេលមានរាងមិនកំណត់ $0 \cdot \infty$ ឬ $\frac{\infty}{\infty}$ គេប្រើលីមីតទាំងនេះ។

## ២. ឧទាហរណ៍ទី១៖ $f(x) = x^2e^{-x}$

- **ដែន៖** $\mathbb{R}$; $f(x) \ge 0$ ជានិច្ច។
- **លីមីត៖** $\lim_{x \to -\infty} x^2e^{-x} = +\infty$ (ទាំងពីរ → $+\infty$); $\lim_{x \to +\infty} \frac{x^2}{e^x} = 0$ ⟹ **អាស៊ីមតូតដេក $y = 0$** ខាង $+\infty$។
- **ដេរីវេ៖** $f'(x) = 2xe^{-x} - x^2e^{-x} = x(2 - x)e^{-x}$ មានសញ្ញាដូច $x(2 - x)$។

| $x$ | $-\infty$ | | $0$ | | $2$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $f'(x)$ | | $-$ | $0$ | $+$ | $0$ | $-$ | |
| $f(x)$ | $+\infty$ | ↘ | $0$ | ↗ | $\frac{4}{e^2}$ | ↘ | $0$ |

អប្បបរមា $f(0) = 0$; អតិបរមា $f(2) = \frac{4}{e^2} \approx 0.54$។

- **ភាពប៉ោង៖** $f''(x) = (x^2 - 4x + 2)e^{-x}$ ស្មើ $0$ ត្រង់ $x = 2 \pm \sqrt{2}$ ($\approx 0.59$ និង $3.41$) ហើយប្ដូរសញ្ញា ⟹ ចំណុចរបត់ពីរ។

${graph({
  xRange: [-1.5, 8],
  yRange: [-0.3, 1.5],
  functions: [{ fn: 'x^2*exp(-x)', color: 'violet', label: 'y = x²e⁻ˣ' }],
  hAsymptotes: [{ y: 0, label: 'y = 0' }],
  points: [
    { x: 0, y: 0, label: 'អប្បបរមា', color: 'emerald' },
    { x: 2, y: 4 / Math.exp(2), label: 'អតិបរមា (2, 4/e²)', color: 'rose' },
    { x: 2 - Math.SQRT2, y: (2 - Math.SQRT2) ** 2 * Math.exp(-(2 - Math.SQRT2)), label: 'I₁', color: 'amber' },
    { x: 2 + Math.SQRT2, y: (2 + Math.SQRT2) ** 2 * Math.exp(-(2 + Math.SQRT2)), label: 'I₂', color: 'amber' },
  ],
  caption: 'x²e⁻ˣ៖ អប្បបរមា 0 អតិបរមា 4/e² ចំណុចរបត់ពីរ និងអាស៊ីមតូត y = 0',
})}

## ៣. ឧទាហរណ៍ទី២៖ $g(x) = (\ln x)^2$

- **ដែន៖** $(0, +\infty)$។
- **លីមីត៖** $\lim_{x \to 0^+} (\ln x)^2 = +\infty$ ⟹ **អាស៊ីមតូតឈរ $x = 0$**; $\lim_{x \to +\infty} (\ln x)^2 = +\infty$ (តែយឺតណាស់)។
- **ដេរីវេ៖** $g'(x) = \frac{2\ln x}{x}$ មានសញ្ញាដូច $\ln x$ ⟹ ចុះលើ $(0, 1]$ កើនលើ $[1, +\infty)$; អប្បបរមា $g(1) = 0$។
- **ភាពប៉ោង៖** $g''(x) = \frac{2 - 2\ln x}{x^2}$ ⟹ ផតលើ $(0, e)$ ប៉ោងលើ $(e, +\infty)$; ចំណុចរបត់ $(e, 1)$។
- **សាខាអនន្ត៖** $\frac{g(x)}{x} = \frac{(\ln x)^2}{x} \to 0$ ⟹ ក្រាបកើនយឺតជាងបន្ទាត់ណាមួយ (សាខាប៉ារ៉ាបូលទិសអ័ក្ស $x'x$)។

${graph({
  xRange: [0, 12],
  yRange: [-0.5, 6],
  functions: [{ fn: 'ln(x)^2', color: 'violet', label: 'y = (ln x)²' }],
  vAsymptotes: [{ x: 0, label: 'x = 0' }],
  points: [
    { x: 1, y: 0, label: 'អប្បបរមា (1, 0)', color: 'emerald' },
    { x: Math.E, y: 1, label: 'ចំណុចរបត់ (e, 1)', color: 'amber' },
  ],
  caption: '(ln x)²៖ អាស៊ីមតូតឈរ x = 0 និងចំណុចរបត់ (e, 1)',
})}

## ៤. ឧទាហរណ៍ទី៣៖ អាស៊ីមតូតទ្រេតជាមួយ $e^x$

$h(x) = x + 1 + e^{-x}$៖ ខាង $+\infty$, $e^{-x} \to 0$ ⟹ **អាស៊ីមតូតទ្រេត $y = x + 1$** ហើយក្រាបនៅលើវា ($e^{-x} > 0$)។ $h'(x) = 1 - e^{-x} = 0$ ⟺ $x = 0$ ⟹ អប្បបរមា $h(0) = 2$។ ខាង $-\infty$, $\frac{h(x)}{x} \to -\infty$ ⟹ សាខាប៉ារ៉ាបូលទិសអ័ក្ស $y'y$។
`,
  practice: [
    [t`សិក្សា $f(x) = xe^{x}$៖ ដេរីវេ បរមា និងអាស៊ីមតូត។`, t`$f' = (x + 1)e^x$ ⟹ អប្បបរមា $f(-1) = -\frac{1}{e}$; $\lim_{-\infty} = 0$ ⟹ អាស៊ីមតូត $y = 0$ ខាង $-\infty$; $\lim_{+\infty} = +\infty$។`],
    [t`សិក្សា $g(x) = x - \ln x$ លើ $(0, +\infty)$។`, t`$g' = 1 - \frac{1}{x}$ ⟹ អប្បបរមា $g(1) = 1$; $\lim_{0^+} = +\infty$ (អាស៊ីមតូតឈរ $x = 0$); ទាញបាន $\ln x \le x - 1$។`],
    [t`គណនា $\lim_{x \to 0^+} x\ln x$ និង $\lim_{x \to +\infty} \frac{\ln x}{\sqrt{x}}$។`, t`ទាំងពីរ $= 0$ (លីមីតគោល)។`],
    [t`រកចំណុចរបត់នៃ $f(x) = e^{-x^2}$។`, t`$f'' = (4x^2 - 2)e^{-x^2}$ ⟹ $x = \pm\frac{1}{\sqrt{2}}$, $y = e^{-1/2} \approx 0.607$។`],
    [t`រកអាស៊ីមតូតទ្រេតនៃ $h(x) = 2x - 3 + \frac{\ln x}{x}$ ($x > 0$)។`, t`$\frac{\ln x}{x} \to 0$ ⟹ $y = 2x - 3$ ខាង $+\infty$; ក្រាបនៅលើពេល $x > 1$ ក្រោមពេល $0 < x < 1$។`],
    [t`$f(x) = x^2e^{-x}$។ តើ $f(x) = 0.3$ មានឫសប៉ុន្មាន?`, t`$0 < 0.3 < \frac{4}{e^2} \approx 0.54$ ⟹ ឫស ៣ (មួយលើ $(-\infty, 0)$ មួយលើ $(0, 2)$ មួយលើ $(2, +\infty)$)។`],
  ],
  keyPoints: [
    t`$e^x$ ឈ្នះ $x^n$ ហើយ $x^n$ ឈ្នះ $\ln x$ (លីមីតគោល)។`,
    t`$(P(x)e^{ax})' = (P'(x) + aP(x))e^{ax}$ — សញ្ញាតាមពហុធាប៉ុណ្ណោះ។`,
    t`$(\ln x)$ ក្នុងអនុគមន៍ ⟹ ដែន $x > 0$ ហើយច្រើនមានអាស៊ីមតូតឈរ $x = 0$។`,
    t`$f(x) = ax + b + \varepsilon(x)$ ដែល $\varepsilon \to 0$ ⟹ អាស៊ីមតូតទ្រេត។`,
  ],
  questions: [
    mc(
      t`$f'(x)$ នៃ $x^2e^{-x}$ គឺ៖`,
      [
        [t`$x(2 - x)e^{-x}$`, true],
        [t`$2xe^{-x}$`, false],
        [t`$x(x - 2)e^{-x}$`, false],
        [t`$(x^2 + 2x)e^{-x}$`, false],
      ],
      t`$2xe^{-x} - x^2e^{-x}$។`,
    ),
    numeric(
      t`តម្លៃអតិបរមាធៀបនៃ $x^2e^{-x}$ ប្រហែល (ទសភាគ ៣ ខ្ទង់)?`,
      0.541,
      t`$\frac{4}{e^2} \approx 0.5413$។`,
      { tolerance: 0.002 },
    ),
    mc(
      t`$\lim_{x \to +\infty} x^2e^{-x}$ ស្មើ៖`,
      [
        [t`$0$`, true],
        [t`$+\infty$`, false],
        [t`$1$`, false],
        ['មិនកំណត់', false],
      ],
      'អិចស្ប៉ូណង់ស្យែលឈ្នះពហុធា។',
    ),
    mc(
      t`$(\ln x)^2$ មានអាស៊ីមតូត៖`,
      [
        [t`ឈរ $x = 0$`, true],
        [t`ដេក $y = 0$`, false],
        [t`ទ្រេត $y = x$`, false],
        ['គ្មាន', false],
      ],
      t`$\lim_{0^+} (\ln x)^2 = +\infty$។`,
    ),
    numeric(
      t`ចំណុចរបត់នៃ $(\ln x)^2$ មានអាប់ស៊ីស $e$។ អរដោនេរបស់វា?`,
      1,
      t`$(\ln e)^2 = 1$។`,
      { tolerance: 0 },
    ),
    trueFalse(
      t`$\lim_{x \to 0^+} x\ln x = -\infty$។`,
      false,
      t`$= 0$ (ពហុធាឈ្នះលោការីត)។`,
    ),
    mc(
      t`អាស៊ីមតូតទ្រេតនៃ $x + 1 + e^{-x}$ ខាង $+\infty$៖`,
      [
        [t`$y = x + 1$`, true],
        [t`$y = x$`, false],
        [t`$y = 1$`, false],
        [t`$y = x + 2$`, false],
      ],
      t`$e^{-x} \to 0$។`,
    ),
    numeric(
      t`$h(x) = x + 1 + e^{-x}$ មានអប្បបរមាប៉ុន្មាន?`,
      2,
      t`$h(0) = 0 + 1 + 1$។`,
      { tolerance: 0 },
    ),
    numeric(
      t`ចំនួនឫសនៃ $x^2e^{-x} = 0.3$?`,
      3,
      t`$0 < 0.3 < \frac{4}{e^2}$។`,
      { tolerance: 0 },
    ),
    fillBlank(
      t`ពី $x - \ln x \ge 1$ គេទាញបាន $\ln x \le x - \square$។ បំពេញ៖ ______`,
      ['1'],
      t`$\ln x \le x - 1$ ចំពោះ $x > 0$។`,
    ),
  ],
});
