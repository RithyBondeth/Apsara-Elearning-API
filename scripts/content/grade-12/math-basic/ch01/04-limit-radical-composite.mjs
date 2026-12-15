// ជំពូក១ មេរៀនទី១ — លីមីតនៃអនុគមន៍អសនិទាន និងអនុគមន៍បណ្ដាក់ (សៀវភៅ ទំព័រ ៨–១១)
import { graph, lesson, mc, numeric, trueFalse, fillBlank } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'លីមីតនៃអនុគមន៍អសនិទាន និងអនុគមន៍បណ្ដាក់',
  slug: 'basic-limit-radical-composite',
  minutes: 45,
  pages: '៨–១១',
  objectives: [
    'គណនាលីមីតនៃអនុគមន៍ឫស √f(x) និង ⁿ√f(x)។',
    'សង់អនុគមន៍បណ្ដាក់ g ∘ f ហើយដឹងថា g ∘ f ≠ f ∘ g ជាទូទៅ។',
    'គណនាលីមីតនៃអនុគមន៍បណ្ដាក់ ដោយប្ដូរអថេរ X = f(x)។',
  ],
  body: t`
## ១. លីមីតនៃអនុគមន៍អសនិទាន

អនុគមន៍ដូចជា $\sqrt{x}$ ឬ $\sqrt[3]{x}$ ផ្លាស់ប្ដូរតម្លៃដោយ «រលូន»។ ឧ. ជិត $x = 9$៖

| $x$ | $8.9$ | $8.99$ | $9$ | $9.01$ | $9.1$ |
| --- | --- | --- | --- | --- | --- |
| $\sqrt{x}$ | $2.9833$ | $2.9983$ | $3$ | $3.0017$ | $3.0166$ |

⟹ $\lim_{x \to 9} \sqrt{x} = 3 = \sqrt{9}$។

### រូបមន្ត៖ លីមីតនៃឫស

- $\lim_{x \to a} \sqrt[n]{x} = \sqrt[n]{a}$ ចំពោះ $a \ge 0$ ($n \ge 2$); ហើយចំពោះ $a < 0$ បើ $n$ សេស។
- បើ $\lim_{x \to a} f(x) = L$ នោះ $\lim_{x \to a} \sqrt[n]{f(x)} = \sqrt[n]{L}$ (ដរាបណា $L \ge 0$ ឬ $n$ សេស)។

### ឧទាហរណ៍ ១

$$
\lim_{x \to 2} \sqrt{x^2 + 5} = \sqrt{4 + 5} = 3
$$

$$
\lim_{x \to -1} \sqrt[3]{\frac{x - 7}{x + 2}} = \sqrt[3]{\frac{-8}{1}} = -2
$$

ឫសទីបី (សេស) អាចយកពីចំនួនអវិជ្ជមានបាន។

${graph({
  xRange: [-1, 10],
  yRange: [-1, 4],
  functions: [{ fn: 'sqrt(x)', color: 'violet', label: 'y = √x' }],
  points: [{ x: 9, y: 3, label: '(9, 3)', color: 'rose' }],
  caption: 'ក្រាប y = √x ជាប់ — លីមីតត្រង់ 9 ស្មើ √9 = 3',
})}

## ២. អនុគមន៍បណ្ដាក់

ឱ្យ $f(x) = 3x + 1$ និង $g(x) = x^2$។ យក $x$ ឆ្លងកាត់ $f$ មុន រួចឆ្លងកាត់ $g$៖

$$
x \xrightarrow{\;f\;} 3x + 1 \xrightarrow{\;g\;} (3x + 1)^2
$$

### និយមន័យ៖ អនុគមន៍បណ្ដាក់

អនុគមន៍បណ្ដាក់នៃ $f$ និង $g$ គឺ $(g \circ f)(x) = g[f(x)]$ (អនុវត្ត $f$ មុន ហើយ $g$ ក្រោយ)។

### ឧទាហរណ៍ ២

ឱ្យ $f(x) = x - 2$ និង $g(x) = \sqrt{x}$។

- $(g \circ f)(x) = g(x - 2) = \sqrt{x - 2}$
- $(f \circ g)(x) = f(\sqrt{x}) = \sqrt{x} - 2$

ឧ. ត្រង់ $x = 9$: $(g \circ f)(9) = \sqrt{7}$ ប៉ុន្តែ $(f \circ g)(9) = 1$ ⟹ $g \circ f \ne f \circ g$។

## ៣. លីមីតនៃអនុគមន៍បណ្ដាក់

### ទ្រឹស្ដីបទ៖ លីមីតនៃអនុគមន៍បណ្ដាក់

បើ $\lim_{x \to a} f(x) = L$ និង $\lim_{X \to L} g(X) = \ell$ នោះ $\lim_{x \to a} g[f(x)] = \ell$។

($a$, $L$, $\ell$ អាចជាចំនួនកំណត់ ឬ $\pm\infty$។) វិធី៖ តាង $X = f(x)$ រកថា $X$ ខិតទៅណា ហើយគណនាលីមីតនៃ $g(X)$។

### ឧទាហរណ៍ ៣

$\lim_{x \to +\infty} \sqrt{\dfrac{9x + 1}{x + 3}}$: តាង $X = \dfrac{9x + 1}{x + 3} \to 9$ ⟹ $\lim \sqrt{X} = \sqrt{9} = 3$។

### ឧទាហរណ៍ ៤

$\lim_{x \to 1^+} \left(\dfrac{2}{x - 1}\right)^2$: $X = \dfrac{2}{x - 1} \to +\infty$ ⟹ $X^2 \to +\infty$។

### ឧទាហរណ៍ ៥

$\lim_{x \to 0} \dfrac{1}{\sqrt{x^2 + 4}}$: $X = x^2 + 4 \to 4$ ⟹ $\dfrac{1}{\sqrt{X}} \to \dfrac{1}{2}$។

### កំហុសដែលជួបញឹកញាប់

- ច្រឡំលំដាប់៖ $(g \circ f)(x)$ គឺ $g$ ពី $f(x)$ មិនមែន $f$ ពី $g(x)$ ទេ។
- យកឫសការេនៃលីមីតអវិជ្ជមាន — $\sqrt{L}$ មានន័យតែ $L \ge 0$។
`,
  practice: [
    [t`គណនា $\lim_{x \to 3} \sqrt{2x + 10}$។`, t`$\sqrt{16} = 4$។`],
    [t`ឱ្យ $f(x) = 2x - 1$, $g(x) = x^2 + 1$។ រក $(g \circ f)(x)$ និង $(f \circ g)(x)$។`, t`$(2x - 1)^2 + 1 = 4x^2 - 4x + 2$; $2(x^2 + 1) - 1 = 2x^2 + 1$។`],
    [t`គណនា $\lim_{x \to +\infty} \sqrt{\dfrac{4x^2 + 1}{x^2}}$។`, t`$X = 4 + \frac{1}{x^2} \to 4$ ⟹ $2$។`],
    [t`គណនា $\lim_{x \to 2} \sqrt[3]{x^3 - 16}$។`, t`$\sqrt[3]{8 - 16} = \sqrt[3]{-8} = -2$។`],
  ],
  keyPoints: [
    t`$\lim \sqrt[n]{f(x)} = \sqrt[n]{\lim f(x)}$ (បើ $L \ge 0$ ឬ $n$ សេស)។`,
    t`$(g \circ f)(x) = g[f(x)]$ — អនុវត្ត $f$ មុន។`,
    t`ជាទូទៅ $g \circ f \ne f \circ g$។`,
    t`លីមីតនៃ $g[f(x)]$: តាង $X = f(x)$, រក $X \to L$, រួចគណនា $\lim_{X \to L} g(X)$។`,
  ],
  questions: [
    numeric(t`គណនា $\lim_{x \to 2} \sqrt{x^2 + 5}$។`, 3, t`$\sqrt{9}$។`, { tolerance: 0 }),
    numeric(t`គណនា $\lim_{x \to -1} \sqrt[3]{\dfrac{x - 7}{x + 2}}$។`, -2, t`$\sqrt[3]{-8}$។`, { tolerance: 0 }),
    mc(
      t`ឱ្យ $f(x) = x - 2$, $g(x) = \sqrt{x}$។ $(g \circ f)(x)$ គឺ៖`,
      [
        [t`$\sqrt{x - 2}$`, true],
        [t`$\sqrt{x} - 2$`, false],
        [t`$x\sqrt{x} - 2$`, false],
        [t`$\sqrt{x}(x - 2)$`, false],
      ],
      'អនុវត្ត f មុន ហើយ g ក្រោយ។',
    ),
    numeric(t`ជាមួយ $f(x) = x - 2$, $g(x) = \sqrt{x}$ គណនា $(f \circ g)(9)$។`, 1, t`$\sqrt{9} - 2$។`, { tolerance: 0 }),
    trueFalse(t`$g \circ f = f \circ g$ ជានិច្ច។`, false, 'ឧ. √(x − 2) ≠ √x − 2។'),
    numeric(t`គណនា $\lim_{x \to +\infty} \sqrt{\dfrac{9x + 1}{x + 3}}$។`, 3, t`$X \to 9$។`, { tolerance: 0 }),
    mc(
      t`$\lim_{x \to 1^+} \left(\dfrac{2}{x - 1}\right)^2$ ស្មើ៖`,
      [
        [t`$+\infty$`, true],
        [t`$4$`, false],
        [t`$0$`, false],
        [t`$-\infty$`, false],
      ],
      t`$X \to +\infty$ ⟹ $X^2 \to +\infty$។`,
    ),
    numeric(t`គណនា $\lim_{x \to 0} \dfrac{1}{\sqrt{x^2 + 4}}$។`, 0.5, t`$\frac{1}{\sqrt{4}}$។`, { tolerance: 0.001 }),
    fillBlank(t`$(g \circ f)(x) = g[\;\_\_\_\_\;]$`, ['f(x)'], 'ជំនួស f(x) ចូលក្នុង g។'),
    numeric(t`គណនា $\lim_{x \to 3} \sqrt{2x + 10}$។`, 4, t`$\sqrt{16}$។`, { tolerance: 0 }),
  ],
});
