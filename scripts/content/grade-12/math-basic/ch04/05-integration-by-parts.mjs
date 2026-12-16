// ជំពូក៤ មេរៀនទី១ — អាំងតេក្រាលដោយផ្នែក (សៀវភៅ ទំព័រ ១២១–១២២)
import { lesson, mc, numeric, trueFalse, fillBlank } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'អាំងតេក្រាលដោយផ្នែក',
  slug: 'basic-integration-by-parts',
  minutes: 55,
  pages: '១២១–១២២',
  objectives: [
    t`ទាញរូបមន្ត $\int f g'\,dx = fg - \int g f'\,dx$ ពីដេរីវេនៃផលគុណ។`,
    t`ជ្រើស $f$ និង $g'$ ត្រឹមត្រូវ សម្រាប់ $P(x)\cos$, $P(x)\sin$, $P(x)e^{ax+b}$ និង $P(x)\ln$។`,
    'ធ្វើអាំងតេក្រាលដោយផ្នែកពីរដង ហើយដោះស្រាយសមីការរកអាំងតេក្រាល។',
  ],
  body: t`
## ១. រូបមន្ត

ពី $(fg)' = f'g + fg'$ ធ្វើអាំងតេក្រាលអង្គទាំងពីរ៖ $fg = \int f'g\,dx + \int fg'\,dx$។

### រូបមន្ត៖ អាំងតេក្រាលដោយផ្នែក

$$
\int f(x)\,g'(x)\,dx = f(x)\,g(x) - \int g(x)\,f'(x)\,dx
$$

គោលបំណង៖ ប្ដូរអាំងតេក្រាលពិបាក ទៅជាអាំងតេក្រាលងាយជាង។

### ចំណុចសំខាន់៖ របៀបជ្រើស

- $P(x)\cos(ax + b)$, $P(x)\sin(ax + b)$, $P(x)e^{ax+b}$ ($P$ ពហុធា): តាង $f = P(x)$ (ដេរីវេធ្វើឱ្យដឺក្រេថយ)។
- $P(x)\ln(ax + b)$: តាង $f = \ln(ax + b)$ និង $g' = P(x)$ (ព្រោះ $\ln$ ពិបាករកព្រីមីទីវ តែដេរីវេងាយ)។

## ២. ឧទាហរណ៍

### ឧទាហរណ៍ ១៖ x cos x

$f = x$, $f' = 1$; $g' = \cos x$, $g = \sin x$:

$$
\int x\cos x\,dx = x\sin x - \int \sin x\,dx = x\sin x + \cos x + c
$$

### ឧទាហរណ៍ ២៖ x e²ˣ

$f = x$, $g' = e^{2x}$, $g = \frac{1}{2}e^{2x}$:

$$
\int xe^{2x}dx = \frac{x}{2}e^{2x} - \frac{1}{2}\int e^{2x}dx = \frac{x}{2}e^{2x} - \frac{1}{4}e^{2x} + c = \frac{2x - 1}{4}e^{2x} + c
$$

### ឧទាហរណ៍ ៣៖ (2x − 1)eˣ

$f = 2x - 1$, $f' = 2$; $g = e^x$: $\int (2x - 1)e^x dx = (2x - 1)e^x - 2e^x + c = (2x - 3)e^x + c$។

### ឧទាហរណ៍ ៤៖ (2x + 1) ln x

$f = \ln x$, $f' = \frac{1}{x}$; $g' = 2x + 1$, $g = x^2 + x$:

$$
\int (2x + 1)\ln x\,dx = (x^2 + x)\ln x - \int (x + 1)\,dx = (x^2 + x)\ln x - \frac{x^2}{2} - x + c
$$

### ឧទាហរណ៍ ៥៖ ធ្វើពីរដង

$I = \int e^x\sin x\,dx$។ ដោយផ្នែក ($f = \sin x$, $g' = e^x$): $I = e^x\sin x - \int e^x\cos x\,dx$។ ធ្វើម្ដងទៀតលើ $\int e^x\cos x\,dx = e^x\cos x + \int e^x\sin x\,dx = e^x\cos x + I$:

$$
I = e^x\sin x - e^x\cos x - I \;\Rightarrow\; 2I = e^x(\sin x - \cos x) \;\Rightarrow\; I = \frac{e^x(\sin x - \cos x)}{2} + c
$$

### ឧទាហរណ៍ ៦៖ x² e⁻ˣ (ពីរដង)

$\int x^2e^{-x} dx = -x^2e^{-x} + 2\int xe^{-x} dx = -x^2e^{-x} - 2(x + 1)e^{-x} + c = -(x^2 + 2x + 2)e^{-x} + c$។

### កំហុសដែលជួបញឹកញាប់

- ជ្រើស $f = e^x$, $g' = x$ ក្នុង $\int xe^x dx$ ⟹ អាំងតេក្រាលថ្មី $\int \frac{x^2}{2}e^x dx$ ពិបាកជាងដើម។
- ភ្លេចសញ្ញាដក ឬភ្លេចវង់ក្រចកពេលដក $\int g f'$។
`,
  practice: [
    [t`គណនា $\int x\cos 3x\,dx$។`, t`$f = x$, $g = \frac{1}{3}\sin 3x$ ⟹ $\frac{x}{3}\sin 3x + \frac{1}{9}\cos 3x + c$។`],
    [t`គណនា $\int (3x + 1)e^{-x}dx$។`, t`$-(3x + 1)e^{-x} + 3\int e^{-x}dx = -(3x + 4)e^{-x} + c$។`],
    [t`គណនា $\int \ln(2x)\,dx$។`, t`$f = \ln 2x$, $g = x$ ⟹ $x\ln 2x - x + c$។`],
    [t`គណនា $\int x^3\ln x\,dx$។`, t`$\frac{x^4}{4}\ln x - \frac{x^4}{16} + c$។`],
  ],
  keyPoints: [
    t`$\int fg' = fg - \int gf'$។`,
    t`ពហុធា × (sin, cos, exp): $f$ = ពហុធា។`,
    t`ពហុធា × ln: $f = \ln$, $g'$ = ពហុធា។`,
    'វិលមកអាំងតេក្រាលដើមវិញ? ដោះស្រាយជាសមីការរក I។',
  ],
  questions: [
    mc(
      t`រូបមន្តអាំងតេក្រាលដោយផ្នែកគឺ៖`,
      [
        [t`$\int fg' = fg - \int gf'$`, true],
        [t`$\int fg' = fg + \int gf'$`, false],
        [t`$\int fg' = f'g - \int fg$`, false],
        [t`$\int fg' = \int f \cdot \int g'$`, false],
      ],
      'ពីដេរីវេផលគុណ។',
    ),
    mc(
      t`$\int x\cos x\,dx$ ស្មើ៖`,
      [
        [t`$x\sin x + \cos x + c$`, true],
        [t`$x\sin x - \cos x + c$`, false],
        [t`$\frac{x^2}{2}\sin x + c$`, false],
        [t`$-x\sin x + \cos x + c$`, false],
      ],
      t`$-\int \sin x = +\cos x$។`,
    ),
    mc(
      t`ក្នុង $\int (2x + 1)\ln x\,dx$ គួរតាង៖`,
      [
        [t`$f = \ln x$, $g' = 2x + 1$`, true],
        [t`$f = 2x + 1$, $g' = \ln x$`, false],
        [t`$f = (2x + 1)\ln x$, $g' = 1$`, false],
        [t`$t = \ln x$ (ប្ដូរអថេរ)`, false],
      ],
      'ln ពិបាករកព្រីមីទីវ។',
    ),
    numeric(t`$F(x) = \int (2x - 1)e^x dx$ ដែល $F(0) = -3$។ $F\left(\frac{3}{2}\right) = ?$`, 0, t`$F = (2x - 3)e^x$។`, { tolerance: 0 }),
    mc(
      t`$\int xe^{2x}dx$ ស្មើ៖`,
      [
        [t`$\frac{2x - 1}{4}e^{2x} + c$`, true],
        [t`$\frac{x}{2}e^{2x} + c$`, false],
        [t`$(x - 1)e^{2x} + c$`, false],
        [t`$\frac{x^2}{2}e^{2x} + c$`, false],
      ],
      t`$\frac{x}{2}e^{2x} - \frac{1}{4}e^{2x}$។`,
    ),
    trueFalse(t`$\int x^2e^{-x} dx = -(x^2 + 2x + 2)e^{-x} + c$។`, true, 'ដេរីវេ ⟹ x²e⁻ˣ។'),
    mc(
      t`$\int e^x\sin x\,dx$ ស្មើ៖`,
      [
        [t`$\frac{e^x(\sin x - \cos x)}{2} + c$`, true],
        [t`$e^x(\sin x - \cos x) + c$`, false],
        [t`$-e^x\cos x + c$`, false],
        [t`$\frac{e^x(\sin x + \cos x)}{2} + c$`, false],
      ],
      'ធ្វើពីរដង ហើយដោះស្រាយ 2I។',
    ),
    numeric(t`$F(x) = (x^2 + x)\ln x - \frac{x^2}{2} - x + c$ ដែល $F(1) = 0$។ រក $c$។`, 1.5, t`$0 - \frac{1}{2} - 1 + c = 0$។`, { tolerance: 0.001 }),
    mc(
      t`$\int \ln(2x)\,dx$ ស្មើ៖`,
      [
        [t`$x\ln 2x - x + c$`, true],
        [t`$\frac{1}{2x} + c$`, false],
        [t`$2x\ln 2x - 2x + c$`, false],
        [t`$\frac{(\ln 2x)^2}{2} + c$`, false],
      ],
      t`$f = \ln 2x$, $f' = \frac{1}{x}$, $g = x$។`,
    ),
    fillBlank(t`ក្នុង $\int P(x)e^{ax+b}dx$ គេតាង $f = $ ______`, ['P(x)', 'P'], 'ពហុធាថយដឺក្រេពេលដេរីវេ។'),
  ],
});
