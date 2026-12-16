// ជំពូក៤ មេរៀនទី១ — អាំងតេក្រាលមិនកំណត់ និងរូបមន្តគ្រឹះ (សៀវភៅ ទំព័រ ១១២–១១៧)
import { lesson, mc, numeric, trueFalse, fillBlank } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'អាំងតេក្រាលមិនកំណត់ និងរូបមន្តគ្រឹះ',
  slug: 'basic-indefinite-integral',
  minutes: 55,
  pages: '១១២–១១៧',
  objectives: [
    t`ប្រើសញ្ញា $\int f(x)\,dx = F(x) + c$។`,
    t`ចងចាំរូបមន្តគ្រឹះ $\int x^n dx$, $\int \frac{1}{x}dx$, $\int \frac{1}{x^2}dx$, $\int \frac{1}{\sqrt{x}}dx$, $\int e^x dx$។`,
    'ប្រើលក្ខណៈលីនេអ៊ែរ ដើម្បីគណនាអាំងតេក្រាលនៃផលបូក និងពហុគុណ។',
  ],
  body: t`
## ១. និយមន័យ

### និយមន័យ៖ អាំងតេក្រាលមិនកំណត់

បើ $F$ ជាព្រីមីទីវមួយនៃ $f$ នោះសំណុំព្រីមីទីវទាំងអស់ហៅថា **អាំងតេក្រាលមិនកំណត់** នៃ $f$:

$$
\int f(x)\,dx = F(x) + c
$$

$f(x)$ ហៅថាអនុគមន៍ក្រោមអាំងតេក្រាល; $dx$ បញ្ជាក់ថាអថេរគឺ $x$; $c$ ជាចំនួនថេរអាំងតេក្រាល។ ផ្ទៀងផ្ទាត់ចម្លើយជានិច្ច ដោយដេរីវេ៖ $(F(x) + c)' = f(x)$។

## ២. រូបមន្តគ្រឹះ

### រូបមន្ត៖ តារាងអាំងតេក្រាលគ្រឹះ

| អនុគមន៍ | អាំងតេក្រាល |
| --- | --- |
| $k$ (ថេរ) | $kx + c$ |
| $x^n$ ($n \ne -1$) | $\dfrac{x^{n+1}}{n + 1} + c$ |
| $\dfrac{1}{x^2}$ | $-\dfrac{1}{x} + c$ |
| $\dfrac{1}{\sqrt{x}}$ | $2\sqrt{x} + c$ |
| $\dfrac{1}{x}$ | $\ln\lvert x\rvert + c$ |
| $e^x$ | $e^x + c$ |

**ហេតុអ្វីមាន $|x|$?** ពេល $x < 0$: $(\ln(-x))' = \frac{-1}{-x} = \frac{1}{x}$ ដូច្នេះ $\ln|x|$ ជាព្រីមីទីវនៃ $\frac{1}{x}$ លើចន្លោះនីមួយៗដែល $x \ne 0$។

## ៣. លក្ខណៈលីនេអ៊ែរ

$$
\int k f(x)\,dx = k\int f(x)\,dx, \qquad \int [f(x) \pm g(x)]\,dx = \int f(x)\,dx \pm \int g(x)\,dx
$$

### ឧទាហរណ៍ ១

$$
\int (6x^5 - 4x^3 + x - 7)\,dx = x^6 - x^4 + \frac{x^2}{2} - 7x + c
$$

### ឧទាហរណ៍ ២៖ ស្វ័យគុណប្រភាគ និងអវិជ្ជមាន

- $\int \sqrt[3]{x}\,dx = \int x^{\frac{1}{3}}dx = \frac{3}{4}x^{\frac{4}{3}} + c$
- $\int \left(3\sqrt{x} - \frac{2}{x^2}\right)dx = 3 \cdot \frac{2}{3}x^{\frac{3}{2}} + \frac{2}{x} + c = 2x\sqrt{x} + \frac{2}{x} + c$
- $\int \frac{5}{x^3}\,dx = 5\int x^{-3}dx = -\frac{5}{2x^2} + c$

### ឧទាហរណ៍ ៣៖ ពន្លាត ឬបំបែកមុន

- $\int (x + 1)^2 dx = \int (x^2 + 2x + 1)\,dx = \frac{x^3}{3} + x^2 + x + c$
- $\int \frac{x^2 + 2}{x}\,dx = \int \left(x + \frac{2}{x}\right)dx = \frac{x^2}{2} + 2\ln|x| + c$
- $\int \left(4e^x - \frac{5}{x}\right)dx = 4e^x - 5\ln|x| + c$

### ឧទាហរណ៍ ៤៖ ជាមួយលក្ខខណ្ឌ

រក $F$ ដែល $F'(x) = 2x - \frac{1}{x^2}$ និង $F(1) = 4$: $F(x) = x^2 + \frac{1}{x} + c$; $1 + 1 + c = 4$ ⟹ $F(x) = x^2 + \frac{1}{x} + 2$។

### កំហុសដែលជួបញឹកញាប់

- $\int f(x)g(x)\,dx \ne \int f(x)\,dx \cdot \int g(x)\,dx$ — ត្រូវពន្លាតជាមុន។
- អនុវត្ត $\frac{x^{n+1}}{n + 1}$ ចំពោះ $n = -1$ (ចែកនឹងសូន្យ) — ករណីនេះ $\int \frac{1}{x}dx = \ln|x| + c$។
`,
  practice: [
    [t`គណនា $\int (5x^4 - 9x^2 + 2)\,dx$។`, t`$x^5 - 3x^3 + 2x + c$។`],
    [t`គណនា $\int \left(\frac{1}{\sqrt{x}} + 4x\right)dx$។`, t`$2\sqrt{x} + 2x^2 + c$។`],
    [t`គណនា $\int \frac{x^3 - 2x + 1}{x}\,dx$។`, t`$\int\left(x^2 - 2 + \frac{1}{x}\right)dx = \frac{x^3}{3} - 2x + \ln|x| + c$។`],
    [t`គណនា $\int (2 - \sqrt{x})^2\,dx$។`, t`$\int (4 - 4\sqrt{x} + x)\,dx = 4x - \frac{8}{3}x\sqrt{x} + \frac{x^2}{2} + c$។`],
  ],
  keyPoints: [
    t`$\int x^n dx = \frac{x^{n+1}}{n + 1} + c$ ($n \ne -1$)។`,
    t`$\int \frac{1}{x}dx = \ln|x| + c$, $\int e^x dx = e^x + c$។`,
    t`$\int \frac{1}{x^2}dx = -\frac{1}{x} + c$, $\int \frac{1}{\sqrt{x}}dx = 2\sqrt{x} + c$។`,
    'អាំងតេក្រាលនៃផលបូក = ផលបូកអាំងតេក្រាល; ពន្លាតផលគុណជាមុន។',
  ],
  questions: [
    mc(
      t`$\int x^5\,dx$ ស្មើ៖`,
      [
        [t`$\frac{x^6}{6} + c$`, true],
        [t`$5x^4 + c$`, false],
        [t`$\frac{x^5}{5} + c$`, false],
        [t`$6x^6 + c$`, false],
      ],
      t`$\frac{x^{n+1}}{n + 1}$។`,
    ),
    mc(
      t`$\int \frac{1}{x}\,dx$ ស្មើ៖`,
      [
        [t`$\ln|x| + c$`, true],
        [t`$-\frac{1}{x^2} + c$`, false],
        [t`$\frac{x^0}{0} + c$`, false],
        [t`$e^x + c$`, false],
      ],
      'ករណីពិសេស n = −1។',
    ),
    mc(
      t`$\int \frac{1}{\sqrt{x}}\,dx$ ស្មើ៖`,
      [
        [t`$2\sqrt{x} + c$`, true],
        [t`$\frac{1}{2\sqrt{x}} + c$`, false],
        [t`$\sqrt{x} + c$`, false],
        [t`$-\frac{2}{\sqrt{x}} + c$`, false],
      ],
      t`$x^{-1/2} \to \frac{x^{1/2}}{1/2}$។`,
    ),
    numeric(t`$F$ ជាព្រីមីទីវនៃ $2x - \frac{1}{x^2}$ ដែល $F(1) = 4$។ $F(2) = ?$`, 6.5, t`$F = x^2 + \frac{1}{x} + 2$ ⟹ $4 + 0.5 + 2$។`, { tolerance: 0.001 }),
    trueFalse(t`$\int f(x)g(x)\,dx = \int f(x)\,dx \cdot \int g(x)\,dx$។`, false, 'គ្មានច្បាប់ផលគុណបែបនេះ។'),
    mc(
      t`$\int \left(4e^x - \frac{5}{x}\right)dx$ ស្មើ៖`,
      [
        [t`$4e^x - 5\ln|x| + c$`, true],
        [t`$4e^x + \frac{5}{x^2} + c$`, false],
        [t`$4xe^x - 5\ln|x| + c$`, false],
        [t`$4e^x - 5x + c$`, false],
      ],
      'លីនេអ៊ែរ។',
    ),
    mc(
      t`$\int \frac{5}{x^3}\,dx$ ស្មើ៖`,
      [
        [t`$-\frac{5}{2x^2} + c$`, true],
        [t`$\frac{5}{4x^4} + c$`, false],
        [t`$-\frac{15}{x^4} + c$`, false],
        [t`$5\ln|x^3| + c$`, false],
      ],
      t`$5 \cdot \frac{x^{-2}}{-2}$។`,
    ),
    numeric(t`$F(x) = \int (x + 1)^2 dx$ ដែល $F(0) = 0$។ $F(3) = ?$`, 21, t`$\frac{27}{3} + 9 + 3$។`, { tolerance: 0 }),
    trueFalse(t`$\int \sqrt[3]{x}\,dx = \frac{3}{4}x^{4/3} + c$។`, true, t`$\frac{x^{4/3}}{4/3}$។`),
    fillBlank(t`$\int e^x\,dx = $ ______ $+ c$`, ['e^x', 'eˣ', 'e^{x}'], 'eˣ ជាដេរីវេខ្លួនឯង។'),
  ],
});
