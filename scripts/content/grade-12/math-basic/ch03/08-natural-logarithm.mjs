// ជំពូក៣ មេរៀនទី៣ — លោការីតនេពែ និងអនុគមន៍ y = ln x (សៀវភៅ ទំព័រ ៩៤–៩៦)
import { graph, lesson, mc, numeric, trueFalse, fillBlank } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'លោការីតនេពែ និងអនុគមន៍ y = ln x',
  slug: 'basic-logarithmic-functions',
  minutes: 55,
  pages: '៩៤–៩៦',
  objectives: [
    t`ឱ្យនិយមន័យ $\ln k$ ជានិទស្សន្ត $x$ ដែល $e^x = k$ ($k > 0$)។`,
    t`ប្រើ $e^{\ln k} = k$, $\ln e^x = x$ និងលក្ខណៈ $\ln(ab)$, $\ln\frac{a}{b}$, $\ln a^n$។`,
    t`ស្គាល់ក្រាប $y = \ln x$ ជាក្រាបច្រាសនៃ $y = e^x$ ឆ្លុះធៀបនឹង $y = x$។`,
  ],
  body: t`
## ១. លោការីតនេពែ

សមីការ $e^x = 1$ មានឫស $x = 0$; $e^x = e$ មានឫស $x = 1$។ ចុះ $e^x = 5$ វិញ? ដោយ $e^x$ កើនដាច់ខាត ហើយយកគ្រប់តម្លៃវិជ្ជមាន សមីការនេះមានឫសតែមួយ ដែលគេហៅថា $\ln 5$។

### និយមន័យ៖ លោការីតនេពែ

លោការីតនេពែនៃចំនួនវិជ្ជមាន $k$ គឺជានិទស្សន្ត $x$ នៃ $e$ ដែល $e^x = k$:

$$
x = \ln k \iff e^x = k \qquad (k > 0)
$$

ឧ. $\ln 1 = 0$, $\ln e = 1$, $\ln e^3 = 3$, $\ln 5 \approx 1.609$។ $\ln 0$ និង $\ln(-2)$ **គ្មានន័យ**។

### រូបមន្ត៖ ទំនាក់ទំនងគោល

$$
e^{\ln k} = k \;\; (k > 0), \qquad \ln e^x = x \;\; (x \in \mathbb{R})
$$

ឧ. $e^{\ln 7} = 7$, $\ln e^{2x - 5} = 2x - 5$។

## ២. លក្ខណៈនៃលោការីត

ចំពោះ $a > 0$, $b > 0$ និង $n$ ពិត៖

$$
\ln(ab) = \ln a + \ln b, \qquad \ln\frac{a}{b} = \ln a - \ln b, \qquad \ln a^n = n\ln a
$$

### ឧទាហរណ៍ ១

- $\ln\left(e^3\sqrt{e}\right) = 3 + \frac{1}{2} = 3.5$
- $\ln 12 = \ln 4 + \ln 3 = 2\ln 2 + \ln 3$
- $\ln\dfrac{x^2}{x + 1} = 2\ln x - \ln(x + 1)$ ($x > 0$)

### ឧទាហរណ៍ ២៖ ដោះស្រាយ eˣ = k

- $e^x = 5 \iff x = \ln 5 \approx 1.609$
- $e^{0.05t} = 2 \iff 0.05t = \ln 2 \iff t = \frac{\ln 2}{0.05} \approx 13.86$ — រយៈពេលដែលប្រាក់កើនទ្វេដង ពេលអត្រា $5\%$ ទូទាត់ជាបន្តបន្ទាប់។

## ៣. អនុគមន៍ y = ln x

### និយមន័យ៖ អនុគមន៍លោការីតនេពែ

ចំពោះ $x > 0$ អនុគមន៍ $y = \ln x$ ជា **អនុគមន៍ច្រាស** នៃ $y = e^x$។

ក្រាបទាំងពីរឆ្លុះគ្នាធៀបនឹងបន្ទាត់ $y = x$: ចំណុច $(0, 1)$ លើ $e^x$ ត្រូវនឹង $(1, 0)$ លើ $\ln x$; $(1, e)$ ត្រូវនឹង $(e, 1)$។

${graph({
  xRange: [-3, 6],
  yRange: [-3, 6],
  functions: [
    { fn: 'exp(x)', color: 'cyan', label: 'y = eˣ' },
    { fn: 'ln(x)', color: 'violet', label: 'y = ln x' },
    { fn: 'x', color: 'slate', dashed: true, label: 'y = x' },
  ],
  points: [
    { x: 1, y: 0, label: '(1, 0)', color: 'violet' },
    { x: Math.E, y: 1, label: '(e, 1)', color: 'violet' },
    { x: 0, y: 1, label: '(0, 1)', color: 'cyan' },
  ],
  caption: 'ក្រាប ln x និង eˣ ឆ្លុះគ្នាធៀបនឹងបន្ទាត់ y = x',
})}

### ចំណុចសំខាន់៖ លក្ខណៈនៃ y = ln x

- ដែន $(0, +\infty)$; រូបភាព $\mathbb{R}$។
- កើនលើ $(0, +\infty)$: $\ln a < \ln b \iff 0 < a < b$។
- $\ln x < 0$ ពេល $0 < x < 1$; $\ln x > 0$ ពេល $x > 1$។
- $\lim_{x \to 0^+} \ln x = -\infty$ (អាស៊ីមតូតឈរ $x = 0$); $\lim_{x \to +\infty} \ln x = +\infty$។

### ឧទាហរណ៍ ៣៖ ដែនកំណត់

- $y = \ln(x + 3)$: $x + 3 > 0 \iff x > -3$ (ក្រាប $\ln x$ រំកិលទៅឆ្វេង 3)។
- $y = 1 + \ln x$: $x > 0$ (រំកិលឡើង 1)។
- $y = \ln(4 - x^2)$: $-2 < x < 2$។

### កំហុសដែលជួបញឹកញាប់

- $\ln(a + b) \ne \ln a + \ln b$។
- $\ln a^n = n\ln a$ តែ $(\ln a)^n \ne n\ln a$។
`,
  practice: [
    [t`គណនា $e^{\ln 0.5}$ និង $\ln e^{3x - 2}$។`, t`$0.5$; $3x - 2$។`],
    [t`ដោះស្រាយ $e^{2x} = 9$។`, t`$2x = \ln 9$ ⟹ $x = \frac{\ln 9}{2} = \ln 3 \approx 1.099$។`],
    [t`សរសេរ $\ln\dfrac{e^2 x^3}{\sqrt{x + 1}}$ ជាផលបូក ($x > 0$)។`, t`$2 + 3\ln x - \frac{1}{2}\ln(x + 1)$។`],
    [t`រកដែនកំណត់នៃ $y = \ln(x - 2)$ និង $y = \ln(x^2 - 1)$។`, t`$x > 2$; $x < -1$ ឬ $x > 1$។`],
  ],
  keyPoints: [
    t`$x = \ln k \iff e^x = k$ ($k > 0$)។`,
    t`$\ln 1 = 0$, $\ln e = 1$, $e^{\ln k} = k$, $\ln e^x = x$។`,
    t`$\ln(ab) = \ln a + \ln b$, $\ln\frac{a}{b} = \ln a - \ln b$, $\ln a^n = n\ln a$។`,
    t`$y = \ln x$: ដែន $(0, +\infty)$, កើន, អាស៊ីមតូតឈរ $x = 0$។`,
  ],
  questions: [
    numeric(t`$\ln 1 = ?$`, 0, t`$e^0 = 1$។`, { tolerance: 0 }),
    numeric(t`$\ln\left(e^3\sqrt{e}\right) = ?$`, 3.5, t`$3 + \frac{1}{2}$។`, { tolerance: 0.001 }),
    numeric(t`$e^{\ln 7} = ?$`, 7, 'ទំនាក់ទំនងគោល។', { tolerance: 0 }),
    mc(
      t`ដែនកំណត់នៃ $y = \ln x$ គឺ៖`,
      [
        [t`$(0, +\infty)$`, true],
        [t`$[0, +\infty)$`, false],
        [t`$\mathbb{R}$`, false],
        [t`$(1, +\infty)$`, false],
      ],
      t`$\ln k$ មានន័យពេល $k > 0$។`,
    ),
    trueFalse(t`$\ln(a + b) = \ln a + \ln b$។`, false, 'ច្បាប់សម្រាប់ផលគុណ។'),
    numeric(t`ដោះស្រាយ $e^{0.05t} = 2$ (ខ្ទង់ទសភាគ ២)។`, 13.86, t`$\frac{\ln 2}{0.05}$។`, { tolerance: 0.01 }),
    mc(
      t`ក្រាប $y = \ln x$ និង $y = e^x$ ឆ្លុះគ្នាធៀបនឹង៖`,
      [
        [t`បន្ទាត់ $y = x$`, true],
        [t`អ័ក្ស $x'Ox$`, false],
        [t`អ័ក្ស $y'Oy$`, false],
        [t`គល់ $O$`, false],
      ],
      'អនុគមន៍ច្រាស។',
    ),
    mc(
      t`$\lim_{x \to 0^+} \ln x$ ស្មើ៖`,
      [
        [t`$-\infty$`, true],
        [t`$0$`, false],
        [t`$1$`, false],
        [t`$+\infty$`, false],
      ],
      'អាស៊ីមតូតឈរ x = 0។',
    ),
    numeric(t`ដោះស្រាយ $e^{2x} = 9$ (ខ្ទង់ទសភាគ ៣)។`, 1.099, t`$x = \ln 3$។`, { tolerance: 0.001 }),
    fillBlank(t`$\ln a^n = $ ______ $\ln a$`, ['n'], 'ស្វ័យគុណចុះមកមុខ។'),
  ],
});
