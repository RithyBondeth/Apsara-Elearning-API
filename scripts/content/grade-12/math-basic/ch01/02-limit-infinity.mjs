// ជំពូក១ មេរៀនទី១ — លីមីតនៃអនុគមន៍ត្រង់អនន្ត (សៀវភៅ ទំព័រ ៥–៧)
import { graph, lesson, mc, numeric, trueFalse, fillBlank } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'លីមីតនៃអនុគមន៍ត្រង់អនន្ត',
  slug: 'basic-limit-infinity',
  minutes: 45,
  pages: '៥–៧',
  objectives: [
    'ពិពណ៌នាឥរិយាបថនៃ f(x) កាលណា x ខិតទៅ +∞ ឬ −∞ ដោយតារាងតម្លៃ។',
    'ស្គាល់លីមីតគោល 1/xⁿ → 0 និង xⁿ → ±∞។',
    'បកស្រាយលីមីតជាអាស៊ីមតូតដេក និងអាស៊ីមតូតឈរ។',
  ],
  body: t`
## ១. លីមីតកំណត់ត្រង់អនន្ត

ពេលខ្លះយើងចង់ដឹងថា **កាលណា $x$ ធំឡើងគ្មានទីបញ្ចប់** តើ $f(x)$ ធ្វើដូចម្ដេច។ ឧ. $f(x) = \dfrac{2}{x}$៖

| $x$ | $10$ | $100$ | $1000$ | $10^6$ |
| --- | --- | --- | --- | --- |
| $f(x)$ | $0.2$ | $0.02$ | $0.002$ | $0.000002$ |

$f(x)$ ខិតជិត $0$ ⟹ $\lim_{x \to +\infty} \dfrac{2}{x} = 0$។ ដូចគ្នាដែរ កាលណា $x \to -\infty$ តម្លៃ $\frac{2}{x}$ អវិជ្ជមាន តែខិតជិត $0$ ⟹ $\lim_{x \to -\infty} \dfrac{2}{x} = 0$។

### និយមន័យ៖ លីមីត L ត្រង់ +∞

$\lim_{x \to +\infty} f(x) = L$ បើចំពោះគ្រប់ $\varepsilon > 0$ មាន $N > 0$ ដែល $x > N \Rightarrow |f(x) - L| < \varepsilon$។ (ចំពោះ $-\infty$ យក $x < -N$។)

### ឧទាហរណ៍ ១៖ ពិនិត្យដោយនិយមន័យ

ឱ្យ $f(x) = \dfrac{3x + 2}{x}$ ($x > 0$)។ គេមាន $f(x) - 3 = \dfrac{2}{x}$។ ដើម្បីឱ្យ $|f(x) - 3| < 0.001$ ត្រូវការ $\dfrac{2}{x} < 0.001 \iff x > 2000$។ យក $N = 2000$ ⟹ $\lim_{x \to +\infty} f(x) = 3$។

## ២. លីមីតអនន្តត្រង់អនន្ត

### និយមន័យ៖ លីមីត +∞ ត្រង់ +∞

$\lim_{x \to +\infty} f(x) = +\infty$ បើចំពោះគ្រប់ $M > 0$ មាន $N > 0$ ដែល $x > N \Rightarrow f(x) > M$។

### ឧទាហរណ៍ ២

$\lim_{x \to +\infty} x^3 = +\infty$: ចំពោះ $M$ ណាមួយ យក $N = \sqrt[3]{M}$ ⟹ $x > N \Rightarrow x^3 > M$។ ឧ. ដើម្បីឱ្យ $x^3 > 10^9$ គ្រាន់តែ $x > 1000$។

### រូបមន្ត៖ លីមីតគោល

ចំពោះ $n$ ជាចំនួនគត់វិជ្ជមាន៖

$$
\lim_{x \to \pm\infty} \frac{1}{x^n} = 0, \qquad \lim_{x \to +\infty} x^n = +\infty, \qquad \lim_{x \to +\infty} \sqrt{x} = +\infty
$$

$$
\lim_{x \to -\infty} x^n = \begin{cases} +\infty & n \text{ even} \\ -\infty & n \text{ odd} \end{cases}
$$

(ពោលគឺ $n$ គូ ⟹ $+\infty$; $n$ សេស ⟹ $-\infty$។)

### ឧទាហរណ៍ ៣

- $\lim_{x \to -\infty} x^4 = +\infty$ ($n = 4$ គូ)
- $\lim_{x \to -\infty} (-2x^3) = +\infty$ ($x^3 \to -\infty$ គុណនឹង $-2$)
- $\lim_{x \to +\infty} \left(5 - \dfrac{7}{x^2}\right) = 5 - 0 = 5$

## ៣. ការបកស្រាយតាមក្រាប៖ អាស៊ីមតូត

- បើ $\lim_{x \to \pm\infty} f(x) = L$ នោះបន្ទាត់ $y = L$ ជា **អាស៊ីមតូតដេក**។
- បើ $\lim_{x \to a^{\pm}} f(x) = \pm\infty$ នោះបន្ទាត់ $x = a$ ជា **អាស៊ីមតូតឈរ**។

### ឧទាហរណ៍ ៤

$f(x) = \dfrac{2x - 1}{x - 1} = 2 + \dfrac{1}{x - 1}$។

- $\lim_{x \to \pm\infty} f(x) = 2$ ⟹ អាស៊ីមតូតដេក $y = 2$
- $\lim_{x \to 1^+} f(x) = +\infty$, $\lim_{x \to 1^-} f(x) = -\infty$ ⟹ អាស៊ីមតូតឈរ $x = 1$

${graph({
  xRange: [-4, 6],
  yRange: [-4, 8],
  functions: [{ fn: '(2*x - 1)/(x - 1)', color: 'violet', label: 'y = (2x − 1)/(x − 1)' }],
  hAsymptotes: [{ y: 2, label: 'y = 2' }],
  vAsymptotes: [{ x: 1, label: 'x = 1' }],
  points: [{ x: 0, y: 1, label: '(0, 1)', color: 'cyan' }],
  caption: 'ក្រាបខិតជិតអាស៊ីមតូតដេក y = 2 ត្រង់ ±∞ និងអាស៊ីមតូតឈរ x = 1',
})}

### កំហុសដែលជួបញឹកញាប់

- សរសេរ $\infty - \infty = 0$ ឬ $\dfrac{\infty}{\infty} = 1$ — ទាំងនេះជារាងមិនកំណត់ (មេរៀនក្រោយ)។
- ភ្លេចថា $x^n$ ត្រង់ $-\infty$ អាស្រ័យលើភាពគូ/សេសនៃ $n$។
`,
  practice: [
    [t`គណនា $\lim_{x \to +\infty} \left(4 + \dfrac{3}{x}\right)$ និង $\lim_{x \to -\infty} \dfrac{1}{x^3}$។`, t`$4 + 0 = 4$; $\frac{1}{x^3} \to 0$។`],
    [t`ឱ្យ $f(x) = \dfrac{5x - 1}{x}$។ រក $N$ ដែល $x > N \Rightarrow |f(x) - 5| < 0.01$។`, t`$|f(x) - 5| = \frac{1}{x} < 0.01 \iff x > 100$ ⟹ $N = 100$។`],
    [t`គណនា $\lim_{x \to -\infty} x^5$ និង $\lim_{x \to -\infty} (-x^6)$។`, t`$n = 5$ សេស ⟹ $-\infty$; $x^6 \to +\infty$ ⟹ $-x^6 \to -\infty$។`],
    [t`រកអាស៊ីមតូតនៃ $f(x) = 3 + \dfrac{2}{x + 4}$។`, t`ដេក $y = 3$ (ត្រង់ $\pm\infty$); ឈរ $x = -4$។`],
  ],
  keyPoints: [
    t`$\lim_{x \to \pm\infty} \frac{1}{x^n} = 0$ ($n \ge 1$)។`,
    t`$x^n \to +\infty$ ត្រង់ $+\infty$; ត្រង់ $-\infty$ អាស្រ័យលើ $n$ គូ ($+\infty$) ឬសេស ($-\infty$)។`,
    t`លីមីតកំណត់ $L$ ត្រង់ $\pm\infty$ ⟹ អាស៊ីមតូតដេក $y = L$។`,
    t`លីមីតអនន្តត្រង់ $a$ ⟹ អាស៊ីមតូតឈរ $x = a$។`,
  ],
  questions: [
    numeric(t`គណនា $\lim_{x \to +\infty} \dfrac{3x + 2}{x}$។`, 3, t`$= 3 + \frac{2}{x} \to 3$។`, { tolerance: 0 }),
    mc(
      t`$\lim_{x \to -\infty} x^4$ ស្មើ៖`,
      [
        [t`$+\infty$`, true],
        [t`$-\infty$`, false],
        [t`$0$`, false],
        [t`$4$`, false],
      ],
      'ស្វ័យគុណគូ។',
    ),
    trueFalse(t`$\lim_{x \to -\infty} \dfrac{2}{x} = 0$។`, true, t`$\frac{2}{x}$ អវិជ្ជមាន តែខិតជិត $0$។`),
    numeric(t`ចំពោះ $f(x) = \dfrac{3x + 2}{x}$ រក $N$ តូចបំផុត ដែល $x > N \Rightarrow |f(x) - 3| < 0.001$។`, 2000, t`$\frac{2}{x} < 0.001 \iff x > 2000$។`, { tolerance: 0 }),
    mc(
      t`$\lim_{x \to -\infty} (-2x^3)$ ស្មើ៖`,
      [
        [t`$+\infty$`, true],
        [t`$-\infty$`, false],
        [t`$-2$`, false],
        [t`$0$`, false],
      ],
      t`$x^3 \to -\infty$ គុណនឹង $-2$ ⟹ $+\infty$។`,
    ),
    fillBlank(t`$f(x) = 2 + \dfrac{1}{x - 1}$ មានអាស៊ីមតូតដេក $y =$ ______`, ['2'], t`$\frac{1}{x - 1} \to 0$ ត្រង់ $\pm\infty$។`),
    numeric(t`អាស៊ីមតូតឈរនៃ $f(x) = 3 + \dfrac{2}{x + 4}$ គឺ $x = ?$`, -4, 'ភាគបែងសូន្យត្រង់ x = −4។', { tolerance: 0 }),
    trueFalse(t`$\dfrac{\infty}{\infty} = 1$ ជានិច្ច។`, false, 'ជារាងមិនកំណត់ — លទ្ធផលអាស្រ័យលើអនុគមន៍។'),
    numeric(t`គណនា $\lim_{x \to +\infty} \left(5 - \dfrac{7}{x^2}\right)$។`, 5, t`$\frac{7}{x^2} \to 0$។`, { tolerance: 0 }),
    mc(
      t`ដើម្បីឱ្យ $x^3 > 10^9$ គ្រាន់តែយក៖`,
      [
        [t`$x > 1000$`, true],
        [t`$x > 100$`, false],
        [t`$x > 10^9$`, false],
        [t`$x > 3$`, false],
      ],
      t`$\sqrt[3]{10^9} = 1000$។`,
    ),
  ],
});
