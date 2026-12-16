// ជំពូក៣ មេរៀនទី៣ — សិក្សាអនុគមន៍ដែលទាក់ទងនឹងលោការីតនេពែ (សៀវភៅ ទំព័រ ៩៩–១០២)
import { graph, lesson, mc, numeric, trueFalse, fillBlank } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'សិក្សាអថេរភាព និងសង់ក្រាបអនុគមន៍ដែលមាន ln x',
  slug: 'basic-logarithm-function-study',
  minutes: 60,
  pages: '៩៩–១០២',
  objectives: [
    t`ប្រើលីមីតគោល $\lim_{x \to +\infty} \frac{\ln x}{x^n} = 0$ និង $\lim_{x \to 0^+} x\ln x = 0$។`,
    'សិក្សាអថេរភាព បរមា ចំណុចរបត់ និងសង់ក្រាបអនុគមន៍ដែលមាន ln។',
    'សរសេរសមីការបន្ទាត់ប៉ះនឹងក្រាបលោការីត។',
  ],
  body: t`
## ១. លីមីតដែលត្រូវប្រើ

### ចំណុចសំខាន់៖ លីមីតគោល

$$
\lim_{x \to +\infty} \frac{\ln x}{x^n} = 0 \;\; (n > 0), \qquad \lim_{x \to 0^+} x^n \ln x = 0 \;\; (n > 0)
$$

ន័យ៖ $\ln x$ កើនយឺតជាងស្វ័យគុណវិជ្ជមានណាមួយនៃ $x$។

## ២. ឧទាហរណ៍ ១៖ f(x) = x ln x

- **ដែន៖** $(0, +\infty)$។
- **ដេរីវេ៖** $f'(x) = \ln x + 1$; $f'(x) = 0 \iff \ln x = -1 \iff x = e^{-1} = \frac{1}{e}$។ $f' < 0$ លើ $\left(0, \frac{1}{e}\right)$ និង $f' > 0$ លើ $\left(\frac{1}{e}, +\infty\right)$ ⟹ អប្បបរមា $f\left(\frac{1}{e}\right) = -\frac{1}{e} \approx -0.37$។
- **លីមីត៖** $\lim_{x \to 0^+} x\ln x = 0$ (ក្រាបចាប់ផ្ដើមជិតគល់ $O$); $\lim_{x \to +\infty} x\ln x = +\infty$។
- **ប៉ោង៖** $f''(x) = \frac{1}{x} > 0$ ⟹ ក្រាបបែរផ្នែកប៉ោងចុះក្រោម (គ្មានចំណុចរបត់)។
- **ចំណុចប្រសព្វ៖** $f(x) = 0 \iff x = 1$។

| $x$ | $0$ | | $\frac{1}{e}$ | | $+\infty$ |
| --- | --- | --- | --- | --- | --- |
| $f'(x)$ | | $-$ | $0$ | $+$ | |
| $f(x)$ | $0$ | ↘ | $-\frac{1}{e}$ | ↗ | $+\infty$ |

## ៣. ឧទាហរណ៍ ២៖ g(x) = ln x / x²

- **ដែន៖** $(0, +\infty)$។
- **ដេរីវេ៖**

$$
g'(x) = \frac{\frac{1}{x} \cdot x^2 - 2x\ln x}{x^4} = \frac{1 - 2\ln x}{x^3}
$$

$g'(x) = 0 \iff \ln x = \frac{1}{2} \iff x = \sqrt{e} \approx 1.65$។ $g'$ ប្ដូរពី $+$ ទៅ $-$ ⟹ អតិបរមា $g(\sqrt{e}) = \frac{1/2}{e} = \frac{1}{2e} \approx 0.18$។

- **លីមីត៖** $\lim_{x \to 0^+} g(x) = -\infty$ (អាស៊ីមតូតឈរ $x = 0$); $\lim_{x \to +\infty} g(x) = 0$ (អាស៊ីមតូតដេក $y = 0$)។
- **ចំណុចប្រសព្វ៖** $x = 1$។

${graph({
  xRange: [0, 6],
  yRange: [-1.5, 1],
  functions: [
    { fn: 'x*ln(x)', color: 'cyan', label: 'y = x ln x' },
    { fn: 'ln(x)/x^2', color: 'violet', label: 'y = ln x / x²' },
  ],
  hAsymptotes: [{ y: 0, label: 'y = 0' }],
  points: [
    { x: 1 / Math.E, y: -1 / Math.E, label: 'អប្បបរមា (1/e, −1/e)', color: 'cyan' },
    { x: Math.sqrt(Math.E), y: 1 / (2 * Math.E), label: 'អតិបរមា (√e, 1/(2e))', color: 'violet' },
    { x: 1, y: 0, label: '(1, 0)', color: 'rose' },
  ],
  caption: 'ក្រាបទាំងពីរកាត់អ័ក្ស x′Ox ត្រង់ x = 1',
})}

## ៤. ឧទាហរណ៍ ៣៖ h(x) = ln(x² + 1) និងបន្ទាត់ប៉ះ

- ដែន $\mathbb{R}$; $h$ គូ។ $h'(x) = \frac{2x}{x^2 + 1}$ ⟹ អប្បបរមា $h(0) = 0$។
- $h''(x) = \frac{2(x^2 + 1) - 2x \cdot 2x}{(x^2 + 1)^2} = \frac{2(1 - x^2)}{(x^2 + 1)^2}$ ប្ដូរសញ្ញាត្រង់ $x = \pm 1$ ⟹ ចំណុចរបត់ $(\pm 1, \ln 2)$។
- **បន្ទាត់ប៉ះត្រង់ $x = 1$:** $h(1) = \ln 2$, $h'(1) = 1$ ⟹ $y = x - 1 + \ln 2$។

### កំហុសដែលជួបញឹកញាប់

- ភ្លេចថាដែននៃ $\ln x$ គឺ $x > 0$ ហើយសរសេរតារាងចាប់ពី $-\infty$។
- ពី $\ln x = -1$ សរសេរ $x = -e$ — ត្រូវជា $x = e^{-1}$។
`,
  practice: [
    [t`សិក្សាអថេរភាពនៃ $f(x) = x - \ln x$។`, t`$f' = 1 - \frac{1}{x} = \frac{x - 1}{x}$ ⟹ អប្បបរមា $f(1) = 1$; ដូច្នេះ $x - \ln x \ge 1$ គ្រប់ $x > 0$។`],
    [t`រកអតិបរមានៃ $f(x) = \dfrac{\ln x}{\sqrt{x}}$។`, t`$f' = \frac{2 - \ln x}{2x\sqrt{x}}$ ⟹ $x = e^2$, $f(e^2) = \frac{2}{e}$។`],
    [t`រកចំណុចរបត់នៃ $f(x) = x^2 - 2\ln x$ (បើមាន)។`, t`$f'' = 2 + \frac{2}{x^2} > 0$ ⟹ គ្មានចំណុចរបត់។`],
    [t`សរសេរសមីការបន្ទាត់ប៉ះនឹង $y = x\ln x$ ត្រង់ $x = e$។`, t`$y(e) = e$, $y'(e) = 2$ ⟹ $y = 2x - e$។`],
  ],
  keyPoints: [
    t`ដែនជាមួយ $\ln x$: $x > 0$ (ឬកន្សោមក្រោម ln វិជ្ជមាន)។`,
    t`$\lim_{+\infty}\frac{\ln x}{x^n} = 0$, $\lim_{0^+} x^n\ln x = 0$។`,
    t`$\ln x = a \iff x = e^a$ — ប្រើដើម្បីរកឫសនៃ $f' = 0$។`,
    t`$(x\ln x)$: អប្បបរមា $-\frac{1}{e}$ ត្រង់ $\frac{1}{e}$។`,
  ],
  questions: [
    mc(
      t`$f(x) = x\ln x$ មាន $f'(x) = 0$ ត្រង់៖`,
      [
        [t`$x = \frac{1}{e}$`, true],
        [t`$x = e$`, false],
        [t`$x = -e$`, false],
        [t`$x = 1$`, false],
      ],
      t`$\ln x = -1$។`,
    ),
    numeric(t`តម្លៃអប្បបរមានៃ $x\ln x$ (ខ្ទង់ទសភាគ ៣)?`, -0.368, t`$-\frac{1}{e}$។`, { tolerance: 0.002 }),
    numeric(t`$\lim_{x \to 0^+} x\ln x = ?$`, 0, 'លីមីតគោល។', { tolerance: 0 }),
    mc(
      t`$g(x) = \dfrac{\ln x}{x^2}$ មាន $g'(x)$ ស្មើ៖`,
      [
        [t`$\dfrac{1 - 2\ln x}{x^3}$`, true],
        [t`$\dfrac{1 - \ln x}{x^2}$`, false],
        [t`$\dfrac{1 - 2\ln x}{x^4}$`, false],
        [t`$\dfrac{1}{2x^3}$`, false],
      ],
      'រូបមន្តផលចែក ហើយសម្រួល x។',
    ),
    numeric(t`តម្លៃអតិបរមានៃ $\dfrac{\ln x}{x^2}$ (ខ្ទង់ទសភាគ ៣)?`, 0.184, t`$\frac{1}{2e}$។`, { tolerance: 0.002 }),
    numeric(t`$\lim_{x \to +\infty} \dfrac{\ln x}{x^2} = ?$`, 0, 'ln កើនយឺតជាង x²។', { tolerance: 0 }),
    trueFalse(t`ក្រាប $y = x\ln x$ មានចំណុចរបត់។`, false, t`$f'' = \frac{1}{x} > 0$។`),
    numeric(t`ចំណុចរបត់នៃ $\ln(x^2 + 1)$ មានអាប់ស៊ីសវិជ្ជមាន $x = ?$`, 1, t`$h'' = 0 \iff x^2 = 1$។`, { tolerance: 0 }),
    mc(
      t`បន្ទាត់ប៉ះនឹង $y = \ln(x^2 + 1)$ ត្រង់ $x = 1$ គឺ៖`,
      [
        [t`$y = x - 1 + \ln 2$`, true],
        [t`$y = x + \ln 2$`, false],
        [t`$y = 2x - 2 + \ln 2$`, false],
        [t`$y = \ln 2$`, false],
      ],
      t`$h'(1) = 1$។`,
    ),
    fillBlank(t`$\ln x = \frac{1}{2} \iff x = $ ______`, ['√e', 'sqrt(e)', 'e^(1/2)', 'e^0.5', '\\sqrt{e}'], t`$x = e^{1/2}$។`),
  ],
});
