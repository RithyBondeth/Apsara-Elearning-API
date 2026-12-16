// ជំពូក១ មេរៀនទី១ — លីមីតនៃអនុគមន៍អិចស្ប៉ូណង់ស្យែល និងលោការីតនេពែ (សៀវភៅ ទំព័រ ១៨–២២)
import { graph, lesson, mc, numeric, trueFalse, fillBlank } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'លីមីតនៃអនុគមន៍អិចស្ប៉ូណង់ស្យែល និងលោការីតនេពែ',
  slug: 'basic-exp-log-limits',
  minutes: 55,
  pages: '១៨–២២',
  objectives: [
    'ស្គាល់លីមីតនៃ eˣ និង ln x ត្រង់ចុងនៃដែនកំណត់។',
    'ប្រើលីមីតកំណើន eˣ/xⁿ → +∞ និង ln x / xⁿ → 0 (អិចស្ប៉ូណង់ស្យែលឈ្នះស្វ័យគុណ ស្វ័យគុណឈ្នះលោការីត)។',
    'គណនាលីមីតរាងមិនកំណត់ដែលមាន eˣ ឬ ln x ដោយដាក់កត្តារួម ឬប្ដូរអថេរ។',
  ],
  body: t`
## ១. អនុគមន៍ eˣ

អនុគមន៍ $y = e^x$ ដែល $e = \lim_{n \to +\infty}\left(1 + \frac{1}{n}\right)^n \approx 2.71828$ ហៅថាអនុគមន៍អិចស្ប៉ូណង់ស្យែល។

| $x$ | $-6$ | $-3$ | $0$ | $3$ | $6$ |
| --- | --- | --- | --- | --- | --- |
| $e^x$ | $0.0025$ | $0.0498$ | $1$ | $20.09$ | $403.4$ |

### រូបមន្ត៖ លីមីតនៃ eˣ

$$
\lim_{x \to +\infty} e^x = +\infty, \qquad \lim_{x \to -\infty} e^x = 0
$$

ដូច្នេះអ័ក្ស $y = 0$ ជាអាស៊ីមតូតដេកនៃ $y = e^x$ ខាង $-\infty$។

### ឧទាហរណ៍ ១

- $\lim_{x \to -\infty} (e^x - 4) = 0 - 4 = -4$
- $\lim_{x \to +\infty} (e^x + x^2) = +\infty$
- $\lim_{x \to +\infty} e^{-x} = \lim_{X \to -\infty} e^X = 0$ (តាង $X = -x$)

## ២. កំណើនប្រៀបធៀប

$e^x$ កើនលឿនជាងស្វ័យគុណណាមួយនៃ $x$៖ ឧ. $x = 20$: $e^{20} \approx 4.85 \times 10^8$ ខណៈ $x^5 = 3.2 \times 10^6$។

### ទ្រឹស្ដីបទ៖ eˣ ឈ្នះ xⁿ

ចំពោះ $n > 0$:

$$
\lim_{x \to +\infty} \frac{e^x}{x^n} = +\infty, \qquad \lim_{x \to +\infty} \frac{x^n}{e^x} = 0, \qquad \lim_{x \to -\infty} x^n e^x = 0
$$

### ឧទាហរណ៍ ២

$$
\lim_{x \to +\infty} (x^2 + 3)e^{-x} = \lim_{x \to +\infty} \left(\frac{x^2}{e^x} + \frac{3}{e^x}\right) = 0 + 0 = 0
$$

### ឧទាហរណ៍ ៣៖ ∞ − ∞

$$
\lim_{x \to +\infty} (e^x - x^3) = \lim_{x \to +\infty} e^x\left(1 - \frac{x^3}{e^x}\right) = +\infty \cdot (1 - 0) = +\infty
$$

### ឧទាហរណ៍ ៤

$$
\lim_{x \to +\infty} \frac{3e^x + x}{e^x - 1} = \lim_{x \to +\infty} \frac{3 + \frac{x}{e^x}}{1 - \frac{1}{e^x}} = 3
$$

## ៣. អនុគមន៍ ln x

លោការីតនេពែ $y = \ln x$ ($x > 0$) ជាអនុគមន៍ច្រាសនៃ $e^x$។ វាកើនដល់ $+\infty$ ប៉ុន្តែយឺតណាស់៖ $\ln 1000 \approx 6.9$។

### រូបមន្ត៖ លីមីតនៃ ln x

$$
\lim_{x \to +\infty} \ln x = +\infty, \qquad \lim_{x \to 0^+} \ln x = -\infty
$$

(អ័ក្ស $x = 0$ ជាអាស៊ីមតូតឈរ។) សម្រាយលីមីតទីពីរ៖ តាង $X = \frac{1}{x} \to +\infty$ ⟹ $\ln x = -\ln X \to -\infty$។

${graph({
  xRange: [-4, 6],
  yRange: [-4, 6],
  functions: [
    { fn: 'exp(x)', color: 'violet', label: 'y = eˣ' },
    { fn: 'ln(x)', color: 'cyan', label: 'y = ln x' },
    { fn: 'x', color: 'slate', dashed: true, label: 'y = x' },
  ],
  points: [
    { x: 0, y: 1, label: '(0, 1)', color: 'violet' },
    { x: 1, y: 0, label: '(1, 0)', color: 'cyan' },
  ],
  caption: 'eˣ និង ln x ឆ្លុះគ្នាធៀបនឹងបន្ទាត់ y = x',
})}

### ទ្រឹស្ដីបទ៖ xⁿ ឈ្នះ ln x

ចំពោះ $n > 0$:

$$
\lim_{x \to +\infty} \frac{\ln x}{x^n} = 0, \qquad \lim_{x \to 0^+} x^n \ln x = 0
$$

### ឧទាហរណ៍ ៥

$$
\lim_{x \to +\infty} (x - 2\ln x) = \lim_{x \to +\infty} x\left(1 - 2 \cdot \frac{\ln x}{x}\right) = +\infty
$$

### ឧទាហរណ៍ ៦

$$
\lim_{x \to +\infty} \ln\left(\frac{2x + 1}{x}\right) = \ln 2
$$

ព្រោះ $\frac{2x + 1}{x} \to 2$ ហើយ $\ln$ ជាប់ (លីមីតនៃអនុគមន៍បណ្ដាក់)។

### កំហុសដែលជួបញឹកញាប់

- សរសេរ $\lim_{x \to 0} \ln x$ — ត្រូវតែ $x \to 0^+$ ព្រោះ $\ln x$ កំណត់តែ $x > 0$។
- គិតថា $\frac{e^x}{x^{10}} \to 0$ ព្រោះ $x^{10}$ «ធំ» — តាមពិត $e^x$ ឈ្នះជានិច្ច។
`,
  practice: [
    [t`គណនា $\lim_{x \to -\infty} (2e^x + 5)$ និង $\lim_{x \to +\infty} (e^x - 4x + 1)$។`, t`$5$; $e^x\left(1 - \frac{4x - 1}{e^x}\right) \to +\infty$។`],
    [t`គណនា $\lim_{x \to +\infty} \dfrac{x^3}{e^x}$ និង $\lim_{x \to -\infty} x^2 e^x$។`, t`$0$; $0$។`],
    [t`គណនា $\lim_{x \to +\infty} \dfrac{\ln x}{x^2 + 1}$។`, t`$\frac{\ln x}{x^2} \cdot \frac{x^2}{x^2 + 1} \to 0 \cdot 1 = 0$។`],
    [t`គណនា $\lim_{x \to 0^+} (x\ln x + 3)$ និង $\lim_{x \to +\infty} \ln\left(\dfrac{x}{x + 5}\right)$។`, t`$0 + 3 = 3$; $\ln 1 = 0$។`],
  ],
  keyPoints: [
    t`$e^x \to +\infty$ ត្រង់ $+\infty$; $e^x \to 0$ ត្រង់ $-\infty$។`,
    t`$\ln x \to +\infty$ ត្រង់ $+\infty$; $\ln x \to -\infty$ ត្រង់ $0^+$។`,
    t`$\frac{e^x}{x^n} \to +\infty$, $\frac{x^n}{e^x} \to 0$, $x^n e^x \to 0$ ត្រង់ $-\infty$។`,
    t`$\frac{\ln x}{x^n} \to 0$ ត្រង់ $+\infty$, $x^n \ln x \to 0$ ត្រង់ $0^+$។`,
  ],
  questions: [
    numeric(t`គណនា $\lim_{x \to -\infty} (e^x - 4)$។`, -4, t`$e^x \to 0$។`, { tolerance: 0 }),
    mc(
      t`$\lim_{x \to +\infty} \dfrac{e^x}{x^5}$ ស្មើ៖`,
      [
        [t`$+\infty$`, true],
        [t`$0$`, false],
        [t`$1$`, false],
        ['គ្មាន', false],
      ],
      'eˣ ឈ្នះស្វ័យគុណ។',
    ),
    numeric(t`គណនា $\lim_{x \to +\infty} (x^2 + 3)e^{-x}$។`, 0, t`$\frac{x^2 + 3}{e^x} \to 0$។`, { tolerance: 0 }),
    numeric(t`គណនា $\lim_{x \to +\infty} \dfrac{3e^x + x}{e^x - 1}$។`, 3, t`ចែកនឹង $e^x$។`, { tolerance: 0 }),
    mc(
      t`$\lim_{x \to 0^+} \ln x$ ស្មើ៖`,
      [
        [t`$-\infty$`, true],
        [t`$0$`, false],
        [t`$+\infty$`, false],
        [t`$1$`, false],
      ],
      'អាស៊ីមតូតឈរ x = 0។',
    ),
    trueFalse(t`$\lim_{x \to +\infty} \dfrac{\ln x}{x} = 0$។`, true, 'ស្វ័យគុណឈ្នះលោការីត។'),
    numeric(t`គណនា $\lim_{x \to 0^+} (x\ln x + 3)$។`, 3, t`$x\ln x \to 0$។`, { tolerance: 0 }),
    mc(
      t`$\lim_{x \to +\infty} (x - 2\ln x)$ ស្មើ៖`,
      [
        [t`$+\infty$`, true],
        [t`$-\infty$`, false],
        [t`$0$`, false],
        [t`$2$`, false],
      ],
      t`$x\left(1 - 2\frac{\ln x}{x}\right)$។`,
    ),
    numeric(t`គណនា $\lim_{x \to +\infty} \ln\left(\dfrac{2x + 1}{x}\right)$ (ទសភាគ)។`, 0.6931, t`$\ln 2$។`, { tolerance: 0.001 }),
    fillBlank(t`$\lim_{x \to -\infty} x^3 e^x =$ ______`, ['0'], 'eˣ ឈ្នះ។'),
  ],
});
