// ជំពូក២ (រំលឹក) — ដេរីវេនៃអនុគមន៍អិចស្ប៉ូណង់ស្យែល និងលោការីត
import { fillBlank, graph, lesson, mc, numeric, trueFalse } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'ដេរីវេនៃអនុគមន៍អិចស្ប៉ូណង់ស្យែល និងលោការីត',
  slug: 'adv-log-exp-derivatives',
  minutes: 50,
  pages: '១៩–២០ (រំលឹកពីថ្នាក់ទី១១)',
  objectives: [
    t`គណនាដេរីវេនៃ $e^{u}$, $a^{u}$, $\ln u$, $\ln|u|$ និង $\log_a u$។`,
    t`ប្រើ **ដេរីវេលោការីត** ដើម្បីគណនាដេរីវេនៃផលគុណស្មុគស្មាញ និងស្វ័យគុណ $u^{v}$។`,
    'អនុវត្តលើបញ្ហាកំណើន និងការរលាយ (អត្រាប្រែប្រួល)។',
  ],
  body: t`
## ១. រូបមន្តគោល

### រូបមន្ត៖ អិចស្ប៉ូណង់ស្យែល និងលោការីត

| អនុគមន៍ | ដេរីវេ | លក្ខខណ្ឌ |
|---|---|---|
| $e^{x}$ | $e^{x}$ | គ្រប់ $x$ |
| $e^{u}$ | $u'\,e^{u}$ | |
| $a^{x}$ | $a^{x}\ln a$ | $a > 0$ |
| $\ln x$ | $\dfrac{1}{x}$ | $x > 0$ |
| $\ln u$ | $\dfrac{u'}{u}$ | $u > 0$ |
| $\ln\lvert u\rvert$ | $\dfrac{u'}{u}$ | $u \ne 0$ |
| $\log_a x$ | $\dfrac{1}{x\ln a}$ | $x > 0$ |

$e^x$ ជាអនុគមន៍តែមួយ (ក្រៅពី $0$) ដែលដេរីវេស្មើខ្លួនឯង — នេះជាហេតុដែល $e \approx 2.71828$ សំខាន់ម្ល៉េះ។

### ឧទាហរណ៍ ១

- $(e^{-2x})' = -2e^{-2x}$
- $(e^{x^2})' = 2x\,e^{x^2}$
- $(3^{x})' = 3^{x}\ln 3$
- $\left(\ln(x^2 + 1)\right)' = \dfrac{2x}{x^2 + 1}$
- $\left(\ln|\cos x|\right)' = \dfrac{-\sin x}{\cos x} = -\tan x$

### ឧទាហរណ៍ ២

$f(x) = x e^{-x}$៖ $f'(x) = e^{-x} - x e^{-x} = (1 - x)e^{-x}$។ ដោយ $e^{-x} > 0$ សញ្ញា $f'$ ជាសញ្ញា $1 - x$ ⟹ $f$ កើនលើ $(-\infty, 1]$ ចុះលើ $[1, +\infty)$ ហើយមានអតិបរមា $f(1) = \frac{1}{e}$។

${graph({
  xRange: [-1, 5],
  yRange: [-1, 0.6],
  functions: [{ fn: 'x*exp(-x)', color: 'violet', label: 'y = x·e⁻ˣ' }],
  points: [{ x: 1, y: Math.exp(-1), label: 'អតិបរមា (1, 1/e)', color: 'rose' }],
  hAsymptotes: [{ y: 0, label: 'y = 0' }],
  caption: 'f(x) = x·e⁻ˣ៖ f′(x) = (1 − x)e⁻ˣ ប្ដូរសញ្ញាត្រង់ x = 1',
})}

### ឧទាហរណ៍ ៣

$g(x) = \dfrac{\ln x}{x}$ ($x > 0$)៖

$$
g'(x) = \frac{\frac{1}{x} \cdot x - \ln x}{x^2} = \frac{1 - \ln x}{x^2}
$$

$g'(x) = 0$ ⟺ $\ln x = 1$ ⟺ $x = e$ ⟹ អតិបរមា $g(e) = \frac{1}{e}$។

## ២. ដេរីវេលោការីត

ចំពោះអនុគមន៍ជាផលគុណ/ផលចែកច្រើនកត្តា ឬស្វ័យគុណដែលនិទស្សន្តមានអថេរ គេ **យកលោការីតទាំងសងខាង** មុនធ្វើដេរីវេ៖

$$
y = f(x) \;\Longrightarrow\; \ln|y| = \ln|f(x)| \;\Longrightarrow\; \frac{y'}{y} = \big(\ln|f(x)|\big)'
$$

### ឧទាហរណ៍ ៤

រកដេរីវេនៃ $y = x^{x}$ ($x > 0$)។

$\ln y = x\ln x$ ⟹ $\dfrac{y'}{y} = \ln x + 1$ ⟹ $y' = x^{x}(\ln x + 1)$។

(កំហុស៖ $(x^x)' = x \cdot x^{x-1}$ ខុស ព្រោះនិទស្សន្តមិនថេរ)។

### ឧទាហរណ៍ ៥

$y = \dfrac{(x+1)^2\sqrt{x+2}}{(x+3)^4}$៖

$$
\ln y = 2\ln(x+1) + \frac{1}{2}\ln(x+2) - 4\ln(x+3)
$$

$$
y' = y\left(\frac{2}{x+1} + \frac{1}{2(x+2)} - \frac{4}{x+3}\right)
$$

## ២ក. លីមីតល្បីៗ ជាដេរីវេ

និយមន័យដេរីវេ ជួយគណនាលីមីតរាងមិនកំណត់ $\frac{0}{0}$៖

$$
\lim_{x \to 0} \frac{e^x - 1}{x} = \lim_{x \to 0} \frac{e^x - e^0}{x - 0} = (e^x)'\big|_{x = 0} = 1
$$

$$
\lim_{x \to 0} \frac{\ln(1 + x)}{x} = (\ln(1 + x))'\big|_{x = 0} = \frac{1}{1 + 0} = 1
$$

### ឧទាហរណ៍ ៥ក

$\lim_{x \to 0} \frac{e^{3x} - 1}{x}$៖ តាង $f(x) = e^{3x}$ ⟹ លីមីត $= f'(0) = 3e^{0} = 3$។

$\lim_{x \to 1} \frac{\ln x}{x - 1}$៖ $= (\ln x)'\big|_{x = 1} = 1$។

## ៣. អនុវត្តន៍៖ អត្រាកំណើន

បើបរិមាណ $Q(t) = Q_0 e^{kt}$ នោះ $Q'(t) = kQ(t)$៖ **អត្រាប្រែប្រួលសមាមាត្រនឹងបរិមាណ**។ $k > 0$ ជាកំណើន $k < 0$ ជាការរលាយ (មើលជំពូក៥)។

### ឧទាហរណ៍ ៦

បាក់តេរី $N(t) = 500e^{0.4t}$ (t គិតជាម៉ោង)។ អត្រាកំណើនត្រង់ $t = 5$៖ $N'(5) = 0.4 \cdot 500e^{2} = 200e^{2} \approx 1478$ ក្បាល/ម៉ោង។
`,
  practice: [
    [t`គណនា $(e^{\sin x})'$។`, t`$\cos x\,e^{\sin x}$។`],
    [t`គណនា $\left(\ln(3x - 2)\right)'$ និងដែនកំណត់។`, t`$\dfrac{3}{3x - 2}$ ចំពោះ $x > \frac{2}{3}$។`],
    [t`គណនា $(x^2 e^{-x})'$ ហើយរកចំណុចដែលដេរីវេស្មើសូន្យ។`, t`$(2x - x^2)e^{-x} = x(2 - x)e^{-x}$ ⟹ $x = 0$ ឬ $x = 2$។`],
    [t`គណនា $(2^{x}\ln x)'$។`, t`$2^{x}\ln 2\ln x + \dfrac{2^{x}}{x}$។`],
    [t`រកដេរីវេនៃ $y = x^{\sin x}$ ($x > 0$)។`, t`$\ln y = \sin x\ln x$ ⟹ $y' = x^{\sin x}\left(\cos x\ln x + \dfrac{\sin x}{x}\right)$។`],
    [t`គណនា $\left(\log_{10} x\right)'$ ត្រង់ $x = 10$។`, t`$\dfrac{1}{x\ln 10}$ ⟹ $\dfrac{1}{10\ln 10} \approx 0.0434$។`],
  ],
  keyPoints: [
    t`$(e^{u})' = u'e^{u}$, $(a^{u})' = u'a^{u}\ln a$។`,
    t`$(\ln|u|)' = \frac{u'}{u}$ និង $(\log_a x)' = \frac{1}{x\ln a}$។`,
    t`ដេរីវេលោការីត៖ $\frac{y'}{y} = (\ln|y|)'$ — ប្រើសម្រាប់ $u^{v}$ និងផលគុណច្រើនកត្តា។`,
    t`$Q = Q_0e^{kt}$ ⟹ $Q' = kQ$។`,
  ],
  questions: [
    mc(
      t`$(e^{x^2})'$ ស្មើ៖`,
      [
        [t`$2x\,e^{x^2}$`, true],
        [t`$e^{x^2}$`, false],
        [t`$x^2 e^{x^2 - 1}$`, false],
        [t`$e^{2x}$`, false],
      ],
      t`$(e^{u})' = u'e^{u}$ ជាមួយ $u = x^2$។`,
    ),
    mc(
      t`$\left(\ln(x^2 + 1)\right)'$ ស្មើ៖`,
      [
        [t`$\frac{2x}{x^2 + 1}$`, true],
        [t`$\frac{1}{x^2 + 1}$`, false],
        [t`$\frac{2}{x}$`, false],
        [t`$2x\ln(x^2+1)$`, false],
      ],
      t`$(\ln u)' = \frac{u'}{u}$។`,
    ),
    numeric(
      t`$f(x) = xe^{-x}$។ $f$ មានអតិបរមាត្រង់ $x$ = ?`,
      1,
      t`$f'(x) = (1 - x)e^{-x} = 0$ ⟹ $x = 1$។`,
      { tolerance: 0 },
    ),
    numeric(
      t`$g(x) = \frac{\ln x}{x}$ មានអតិបរមាត្រង់ $x = e$។ តម្លៃអតិបរមា $\frac{1}{e}$ ប្រហែល (ទសភាគ ៣ ខ្ទង់)?`,
      0.368,
      t`$\frac{1}{e} \approx 0.368$។`,
      { tolerance: 0.002 },
    ),
    mc(
      t`ដេរីវេនៃ $x^{x}$ ($x > 0$) គឺ៖`,
      [
        [t`$x^{x}(\ln x + 1)$`, true],
        [t`$x \cdot x^{x-1}$`, false],
        [t`$x^{x}\ln x$`, false],
        [t`$x^{x}$`, false],
      ],
      t`$\ln y = x\ln x$ ⟹ $\frac{y'}{y} = \ln x + 1$។`,
    ),
    trueFalse(
      t`$(3^{x})' = x \cdot 3^{x-1}$។`,
      false,
      t`និទស្សន្តជាអថេរ ⟹ $(3^{x})' = 3^{x}\ln 3$។`,
    ),
    mc(
      t`$\left(\ln|\cos x|\right)'$ ស្មើ៖`,
      [
        [t`$-\tan x$`, true],
        [t`$\tan x$`, false],
        [t`$\frac{1}{\cos x}$`, false],
        [t`$-\frac{1}{\sin x}$`, false],
      ],
      t`$\frac{(\cos x)'}{\cos x} = \frac{-\sin x}{\cos x}$។`,
    ),
    numeric(
      t`$N(t) = 500e^{0.4t}$។ គណនា $N'(0)$។`,
      200,
      t`$N'(t) = 0.4 \cdot 500e^{0.4t}$ ⟹ $N'(0) = 200$។`,
      { tolerance: 0 },
    ),
    numeric(
      t`គណនា $(x^2e^{-x})'$ ត្រង់ $x = 1$ (ទសភាគ ៣ ខ្ទង់)។`,
      0.368,
      t`$(2x - x^2)e^{-x}$ ⟹ $1 \cdot e^{-1} \approx 0.368$។`,
      { tolerance: 0.002 },
    ),
    fillBlank(
      t`បើ $Q(t) = Q_0e^{kt}$ នោះ $Q'(t) = \square \cdot Q(t)$។ បំពេញ៖ ______`,
      ['k'],
      t`$Q' = kQ_0e^{kt} = kQ$។`,
    ),
  ],
});
