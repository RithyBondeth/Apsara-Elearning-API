// ជំពូក៣ (បំពេញបន្ថែម) — ដេរីវេនៃអនុគមន៍ត្រីកោណមាត្រច្រាស
import { fillBlank, graph, lesson, mc, numeric, trueFalse } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'ដេរីវេនៃអនុគមន៍ត្រីកោណមាត្រច្រាស',
  slug: 'adv-inverse-trig-derivative',
  minutes: 50,
  pages: '២០–២១ (វិធានដេរីវេ) — ជាការបំពេញបន្ថែមសម្រាប់ថ្នាក់ខ្ពស់',
  objectives: [
    t`ទាញរករូបមន្តដេរីវេនៃ $\arcsin$, $\arccos$, $\arctan$ ពីដេរីវេនៃអនុគមន៍ច្រាស។`,
    t`ប្រើវិធានអនុគមន៍បណ្ដាក់ជាមួយ $\arcsin u$, $\arctan u$ ។ល។`,
    'ស្រាយបញ្ជាក់សមភាពដោយបង្ហាញថាដេរីវេស្មើសូន្យ ហើយគណនាព្រីមីទីវដែលនាំទៅរក arctan។',
  ],
  body: t`
## ១. ដេរីវេនៃអនុគមន៍ច្រាស

### ចំណុចសំខាន់៖ ទ្រឹស្តីបទ

បើ $f$ ជាប់ ម៉ូណូតូនដាច់ខាត និងមានដេរីវេ $f'(y) \ne 0$ នោះអនុគមន៍ច្រាស $f^{-1}$ មានដេរីវេ៖

$$
\left(f^{-1}\right)'(x) = \frac{1}{f'\big(f^{-1}(x)\big)}
$$

(ក្រាបឆ្លុះធៀប $y = x$ ⟹ មេគុណប្រាប់ទិសបន្ទាត់ប៉ះក្លាយជាច្រាស)។

## ២. រូបមន្តទាំងបី

**$\arcsin$៖** តាង $y = \arcsin x$ ⟹ $\sin y = x$។ ធ្វើដេរីវេតាម $x$៖ $\cos y \cdot y' = 1$ ⟹ $y' = \frac{1}{\cos y}$។ ដោយ $y \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ ⟹ $\cos y = \sqrt{1 - x^2}$៖

$$
(\arcsin x)' = \frac{1}{\sqrt{1 - x^2}}, \quad -1 < x < 1
$$

**$\arccos$៖** ដោយ $\arccos x = \frac{\pi}{2} - \arcsin x$៖

$$
(\arccos x)' = -\frac{1}{\sqrt{1 - x^2}}, \quad -1 < x < 1
$$

**$\arctan$៖** $\tan y = x$ ⟹ $(1 + \tan^2 y)\,y' = 1$ ⟹

$$
(\arctan x)' = \frac{1}{1 + x^2}, \quad x \in \mathbb{R}
$$

### រូបមន្ត៖ ជាមួយអនុគមន៍បណ្ដាក់

$$
(\arcsin u)' = \frac{u'}{\sqrt{1 - u^2}}, \qquad (\arccos u)' = \frac{-u'}{\sqrt{1 - u^2}}, \qquad (\arctan u)' = \frac{u'}{1 + u^2}
$$

**សង្កេត៖** ត្រង់ $x = \pm 1$ ដេរីវេនៃ $\arcsin$ ខិតទៅ $+\infty$ ⟹ ក្រាបមានបន្ទាត់ប៉ះឈរនៅចុងទាំងពីរ។

## ៣. ឧទាហរណ៍

### ឧទាហរណ៍ ១

- $(\arcsin 2x)' = \frac{2}{\sqrt{1 - 4x^2}}$
- $(\arctan x^2)' = \frac{2x}{1 + x^4}$
- $(\arctan e^x)' = \frac{e^x}{1 + e^{2x}}$
- $\left(x\arctan x\right)' = \arctan x + \frac{x}{1 + x^2}$

### ឧទាហរណ៍ ២៖ បន្ទាត់ប៉ះ

បន្ទាត់ប៉ះនឹង $y = \arctan x$ ត្រង់ $x_0 = 1$៖ $y_0 = \frac{\pi}{4}$, $y'(1) = \frac{1}{2}$ ⟹

$$
y = \frac{1}{2}(x - 1) + \frac{\pi}{4}
$$

${graph({
  xRange: [-4, 4],
  yRange: [-2, 2.5],
  functions: [
    { fn: 'atan(x)', color: 'violet', label: 'y = arctan x' },
    { fn: '0.5*(x - 1) + pi/4', color: 'rose', dashed: true, label: 'បន្ទាត់ប៉ះត្រង់ x = 1' },
  ],
  hAsymptotes: [
    { y: Math.PI / 2, label: 'π/2' },
    { y: -Math.PI / 2, label: '−π/2' },
  ],
  points: [{ x: 1, y: Math.PI / 4, label: '(1, π/4)', color: 'rose' }],
  caption: 'arctan មានដេរីវេ 1/(1 + x²) — ធំបំផុតត្រង់ x = 0 (ចំណុចរបត់)',
})}

### ឧទាហរណ៍ ៣៖ ស្រាយសមភាពដោយដេរីវេ

បង្ហាញថា $\arctan x + \arctan\frac{1}{x} = \frac{\pi}{2}$ ចំពោះ $x > 0$។

តាង $h(x) = \arctan x + \arctan\frac{1}{x}$៖

$$
h'(x) = \frac{1}{1 + x^2} + \frac{-\frac{1}{x^2}}{1 + \frac{1}{x^2}} = \frac{1}{1 + x^2} - \frac{1}{x^2 + 1} = 0
$$

⟹ $h$ ថេរលើ $(0, +\infty)$ (ផលវិបាកនៃទ្រឹស្តីបទតម្លៃមធ្យម)។ $h(1) = \frac{\pi}{4} + \frac{\pi}{4} = \frac{\pi}{2}$ ⟹ $h(x) = \frac{\pi}{2}$។ ∎ (ចំពោះ $x < 0$ ផលបូកស្មើ $-\frac{\pi}{2}$)។

### ឧទាហរណ៍ ៤៖ ទៅកាន់អាំងតេក្រាល

ដោយ $(\arctan x)' = \frac{1}{1 + x^2}$ គេទទួលបានព្រីមីទីវ $\int \frac{dx}{1 + x^2} = \arctan x + C$ និង $\int \frac{dx}{\sqrt{1 - x^2}} = \arcsin x + C$ — ឧ. $\int_0^1 \frac{dx}{1 + x^2} = \frac{\pi}{4}$ (រូបមន្តដែលប្រើគណនា $\pi$!)។ យើងនឹងប្រើវានៅជំពូក៤។

### កំហុសដែលជួបញឹកញាប់

- $(\arcsin u)' = \frac{1}{\sqrt{1 - u^2}}$ — ភ្លេចគុណនឹង $u'$។
- $(\arctan x)' = \frac{1}{\cos^2 x}$ — ច្រឡំជាមួយ $(\tan x)'$។
`,
  practice: [
    [t`គណនា $(\arcsin\sqrt{x})'$។`, t`$\frac{\frac{1}{2\sqrt{x}}}{\sqrt{1 - x}} = \frac{1}{2\sqrt{x(1 - x)}}$ ($0 < x < 1$)។`],
    [t`គណនា $(\arccos(3x))'$។`, t`$-\frac{3}{\sqrt{1 - 9x^2}}$ ($|x| < \frac{1}{3}$)។`],
    [t`គណនា $\left(\arctan\frac{x}{2}\right)'$ ហើយទាញ $\int\frac{dx}{4 + x^2}$។`, t`$\frac{1/2}{1 + x^2/4} = \frac{2}{4 + x^2}$ ⟹ $\int\frac{dx}{4 + x^2} = \frac{1}{2}\arctan\frac{x}{2} + C$។`],
    [t`សិក្សាអថេរភាពនៃ $f(x) = x - \arctan x$។`, t`$f' = 1 - \frac{1}{1 + x^2} = \frac{x^2}{1 + x^2} \ge 0$ ⟹ កើនលើ $\mathbb{R}$; $\arctan x < x$ ចំពោះ $x > 0$។`],
    [t`បង្ហាញថា $\arcsin x + \arccos x = \frac{\pi}{2}$ ដោយដេរីវេ។`, t`ដេរីវេ $\frac{1}{\sqrt{1 - x^2}} - \frac{1}{\sqrt{1 - x^2}} = 0$ ⟹ ថេរ; ត្រង់ $x = 0$: $0 + \frac{\pi}{2}$។`],
    [t`សរសេរសមីការបន្ទាត់ប៉ះនឹង $y = \arcsin x$ ត្រង់ $x_0 = 0$។`, t`$y'(0) = 1$, $y(0) = 0$ ⟹ $y = x$។`],
  ],
  keyPoints: [
    t`$(\arcsin x)' = \frac{1}{\sqrt{1 - x^2}}$, $(\arccos x)' = -\frac{1}{\sqrt{1 - x^2}}$, $(\arctan x)' = \frac{1}{1 + x^2}$។`,
    t`បណ្ដាក់៖ គុណនឹង $u'$ ជានិច្ច។`,
    'ដេរីវេ = 0 លើចន្លោះ ⟹ អនុគមន៍ថេរ ⟹ ស្រាយសមភាពបាន។',
    t`$\int\frac{dx}{1 + x^2} = \arctan x + C$។`,
  ],
  questions: [
    mc(
      t`$(\arctan x)'$ ស្មើ៖`,
      [
        [t`$\frac{1}{1 + x^2}$`, true],
        [t`$\frac{1}{\cos^2 x}$`, false],
        [t`$\frac{1}{\sqrt{1 - x^2}}$`, false],
        [t`$1 + x^2$`, false],
      ],
      'ពី tan y = x ⟹ (1 + x²) y′ = 1។',
    ),
    mc(
      t`$(\arcsin 2x)'$ ស្មើ៖`,
      [
        [t`$\frac{2}{\sqrt{1 - 4x^2}}$`, true],
        [t`$\frac{1}{\sqrt{1 - 4x^2}}$`, false],
        [t`$\frac{2}{\sqrt{1 - 2x^2}}$`, false],
        [t`$\frac{2}{1 + 4x^2}$`, false],
      ],
      t`$\frac{u'}{\sqrt{1 - u^2}}$ ជាមួយ $u = 2x$។`,
    ),
    numeric(
      t`គណនា $(\arctan x)'$ ត្រង់ $x = 1$។`,
      0.5,
      t`$\frac{1}{1 + 1}$។`,
    ),
    numeric(
      t`$(\arcsin x)'$ ត្រង់ $x = \frac{1}{2}$ (ទសភាគ ៣ ខ្ទង់)?`,
      1.155,
      t`$\frac{1}{\sqrt{3/4}} = \frac{2}{\sqrt{3}}$។`,
      { tolerance: 0.001 },
    ),
    trueFalse(
      t`$(\arccos x)' = -(\arcsin x)'$។`,
      true,
      t`ព្រោះ $\arccos x = \frac{\pi}{2} - \arcsin x$។`,
    ),
    mc(
      t`$(\arctan x^2)'$ ស្មើ៖`,
      [
        [t`$\frac{2x}{1 + x^4}$`, true],
        [t`$\frac{2x}{1 + x^2}$`, false],
        [t`$\frac{1}{1 + x^4}$`, false],
        [t`$\frac{2x}{(1 + x^2)^2}$`, false],
      ],
      t`$u = x^2$, $u^2 = x^4$។`,
    ),
    numeric(
      t`$\arctan x + \arctan\frac{1}{x}$ ចំពោះ $x > 0$ ស្មើប៉ុន្មាន (ទសភាគ ៣ ខ្ទង់)?`,
      1.571,
      t`$\frac{\pi}{2}$។`,
      { tolerance: 0.001 },
    ),
    numeric(
      t`$\int_0^1 \frac{dx}{1 + x^2}$ (ទសភាគ ៣ ខ្ទង់)?`,
      0.785,
      t`$\arctan 1 - \arctan 0 = \frac{\pi}{4}$។`,
      { tolerance: 0.001 },
    ),
    trueFalse(
      t`$f(x) = x - \arctan x$ ជាអនុគមន៍កើនលើ $\mathbb{R}$។`,
      true,
      t`$f' = \frac{x^2}{1 + x^2} \ge 0$។`,
    ),
    fillBlank(
      t`បន្ទាត់ប៉ះនឹង $y = \arcsin x$ ត្រង់ $O$ គឺ $y = \square$។ បំពេញ៖ ______`,
      ['x'],
      t`$y'(0) = 1$។`,
    ),
  ],
});
