// ជំពូក៣ (បំពេញបន្ថែម) — អនុគមន៍ត្រីកោណមាត្រច្រាស arcsin, arccos, arctan
import { fillBlank, graph, lesson, mc, numeric, trueFalse } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'អនុគមន៍ត្រីកោណមាត្រច្រាស',
  slug: 'adv-inverse-trig',
  minutes: 50,
  pages: '៥៤ (ខួប និងអថេរភាពនៃ sin, cos, tan) — ជាការបំពេញបន្ថែមសម្រាប់ថ្នាក់ខ្ពស់',
  objectives: [
    t`ពន្យល់ថាហេតុអ្វីត្រូវកម្រិតដែន ដើម្បីឱ្យ $\sin$, $\cos$, $\tan$ មានអនុគមន៍ច្រាស។`,
    t`ឱ្យនិយមន័យ ដែន និងសំណុំតម្លៃនៃ $\arcsin$, $\arccos$, $\arctan$ ហើយគណនាតម្លៃពិសេស។`,
    t`ប្រើរូបមន្ត $\arcsin x + \arccos x = \frac{\pi}{2}$ និង $\sin(\arccos x) = \sqrt{1 - x^2}$។`,
  ],
  body: t`
## ១. ហេតុអ្វីត្រូវកម្រិតដែន?

អនុគមន៍មានអនុគមន៍ច្រាសលុះត្រាតែវា **មួយទល់មួយ** (តម្លៃនីមួយៗបានមកពី $x$ តែមួយ)។ $\sin x = \frac{1}{2}$ មានឫសរាប់មិនអស់ ($\frac{\pi}{6}$, $\frac{5\pi}{6}$, ...) ដូច្នេះ $\sin$ លើ $\mathbb{R}$ គ្មានអនុគមន៍ច្រាសទេ។ គេកម្រិតវាលើចន្លោះមួយដែលវាជាប់ និង **ម៉ូណូតូនដាច់ខាត**៖

| អនុគមន៍ | ចន្លោះកម្រិត | អថេរភាព | សំណុំតម្លៃ |
|---|---|---|---|
| $\sin x$ | $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ | កើន | $[-1, 1]$ |
| $\cos x$ | $[0, \pi]$ | ចុះ | $[-1, 1]$ |
| $\tan x$ | $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ | កើន | $\mathbb{R}$ |

## ២. និយមន័យ

### និយមន័យ៖ អនុគមន៍ច្រាស

- $y = \arcsin x$ ⟺ $\sin y = x$ និង $-\frac{\pi}{2} \le y \le \frac{\pi}{2}$ (ដែន $[-1, 1]$)
- $y = \arccos x$ ⟺ $\cos y = x$ និង $0 \le y \le \pi$ (ដែន $[-1, 1]$)
- $y = \arctan x$ ⟺ $\tan y = x$ និង $-\frac{\pi}{2} < y < \frac{\pi}{2}$ (ដែន $\mathbb{R}$)

និយាយសាមញ្ញ៖ $\arcsin x$ គឺ «មុំក្នុង $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ ដែលស៊ីនុសស្មើ $x$»។

### ឧទាហរណ៍ ១៖ តម្លៃពិសេស

| | $\arcsin$ | $\arccos$ | $\arctan$ |
|---|---|---|---|
| $0$ | $0$ | $\frac{\pi}{2}$ | $0$ |
| $\frac{1}{2}$ | $\frac{\pi}{6}$ | $\frac{\pi}{3}$ | — |
| $\frac{\sqrt{2}}{2}$ | $\frac{\pi}{4}$ | $\frac{\pi}{4}$ | — |
| $1$ | $\frac{\pi}{2}$ | $0$ | $\frac{\pi}{4}$ |
| $-\frac{1}{2}$ | $-\frac{\pi}{6}$ | $\frac{2\pi}{3}$ | — |
| $\sqrt{3}$ | — | — | $\frac{\pi}{3}$ |

**ប្រយ័ត្ន៖** $\arccos\left(-\frac{1}{2}\right) = \frac{2\pi}{3}$ (មិនមែន $-\frac{\pi}{3}$ ទេ ព្រោះ $\arccos$ យកតម្លៃក្នុង $[0, \pi]$)។

## ៣. ក្រាប

ក្រាបនៃអនុគមន៍ច្រាសឆ្លុះជាមួយក្រាបដើម ធៀបនឹងបន្ទាត់ $y = x$។

${graph({
  xRange: [-3, 3],
  yRange: [-2, 3.5],
  functions: [
    { fn: 'asin(x)', color: 'violet', label: 'y = arcsin x' },
    { fn: 'acos(x)', color: 'rose', label: 'y = arccos x' },
    { fn: 'atan(x)', color: 'emerald', label: 'y = arctan x' },
  ],
  hAsymptotes: [
    { y: Math.PI / 2, label: 'y = π/2' },
    { y: -Math.PI / 2, label: 'y = −π/2' },
  ],
  caption: 'arcsin និង arccos កំណត់លើ [−1, 1]; arctan លើ ℝ មានអាស៊ីមតូតដេក y = ±π/2',
})}

- $\arcsin$៖ កើន, សេស, ពី $\left(-1, -\frac{\pi}{2}\right)$ ដល់ $\left(1, \frac{\pi}{2}\right)$។
- $\arccos$៖ ចុះ, ពី $(-1, \pi)$ ដល់ $(1, 0)$; ឆ្លុះធៀបចំណុច $\left(0, \frac{\pi}{2}\right)$។
- $\arctan$៖ កើន, សេស, $\lim_{x \to \pm\infty} \arctan x = \pm\frac{\pi}{2}$។

## ៤. រូបមន្តសំខាន់

### រូបមន្ត៖ ទំនាក់ទំនង

$$
\arcsin x + \arccos x = \frac{\pi}{2} \quad (-1 \le x \le 1)
$$

$$
\arcsin(-x) = -\arcsin x, \qquad \arccos(-x) = \pi - \arccos x, \qquad \arctan(-x) = -\arctan x
$$

$$
\sin(\arccos x) = \cos(\arcsin x) = \sqrt{1 - x^2}
$$

**សម្រាយ (រូបមន្តចុងក្រោយ)។** តាង $\theta = \arcsin x \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ ⟹ $\cos\theta \ge 0$ ⟹ $\cos\theta = \sqrt{1 - \sin^2\theta} = \sqrt{1 - x^2}$។ ∎

### ឧទាហរណ៍ ២

គណនា $\cos\left(\arcsin\frac{3}{5}\right)$ និង $\tan\left(\arcsin\frac{3}{5}\right)$។

$\theta = \arcsin\frac{3}{5}$ ⟹ $\cos\theta = \sqrt{1 - \frac{9}{25}} = \frac{4}{5}$ និង $\tan\theta = \frac{3/5}{4/5} = \frac{3}{4}$។ (គិតជាត្រីកោណកែង ៣–៤–៥!)

### កំហុសដែលជួបញឹកញាប់

- $\arcsin(\sin x) = x$ ពិតតែពេល $x \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$។ ឧ. $\arcsin\left(\sin\frac{5\pi}{6}\right) = \arcsin\frac{1}{2} = \frac{\pi}{6} \ne \frac{5\pi}{6}$។
- $\sin^{-1} x$ (= $\arcsin x$) **មិនមែន** $\frac{1}{\sin x}$ ទេ។
`,
  practice: [
    [t`គណនា $\arcsin\left(-\frac{\sqrt{3}}{2}\right)$, $\arccos\left(-\frac{\sqrt{2}}{2}\right)$, $\arctan(-1)$។`, t`$-\frac{\pi}{3}$, $\frac{3\pi}{4}$, $-\frac{\pi}{4}$។`],
    [t`គណនា $\arccos\left(\cos\frac{7\pi}{6}\right)$។`, t`$\cos\frac{7\pi}{6} = -\frac{\sqrt{3}}{2}$ ⟹ $\arccos = \frac{5\pi}{6}$។`],
    [t`គណនា $\sin\left(\arctan 2\right)$។`, t`ត្រីកោណកែង ជ្រុងឈម $2$ ជាប់ $1$ អ៊ីប៉ូតេនុស $\sqrt{5}$ ⟹ $\frac{2}{\sqrt{5}}$។`],
    [t`ដោះស្រាយ $\arcsin x = \frac{\pi}{5}$ ហើយរក $\arccos x$។`, t`$x = \sin\frac{\pi}{5}$; $\arccos x = \frac{\pi}{2} - \frac{\pi}{5} = \frac{3\pi}{10}$។`],
    [t`រកដែនកំណត់នៃ $f(x) = \arcsin(2x - 1)$។`, t`$-1 \le 2x - 1 \le 1$ ⟹ $0 \le x \le 1$។`],
    [t`ផ្ទៀងផ្ទាត់ $\arctan\frac{1}{2} + \arctan\frac{1}{3} = \frac{\pi}{4}$។`, t`$\tan(a + b) = \frac{\frac{1}{2} + \frac{1}{3}}{1 - \frac{1}{6}} = 1$ ហើយ $a + b \in \left(0, \frac{\pi}{2}\right)$ ⟹ $a + b = \frac{\pi}{4}$។`],
  ],
  keyPoints: [
    t`$\arcsin: [-1, 1] \to \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$; $\arccos: [-1, 1] \to [0, \pi]$; $\arctan: \mathbb{R} \to \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$។`,
    t`$\arcsin x + \arccos x = \frac{\pi}{2}$។`,
    t`$\cos(\arcsin x) = \sqrt{1 - x^2}$ (ឫសវិជ្ជមាន)។`,
    t`$\arcsin(\sin x) = x$ តែពេល $x$ នៅក្នុងចន្លោះកម្រិតប៉ុណ្ណោះ។`,
  ],
  questions: [
    mc(
      t`$\arcsin\frac{1}{2}$ ស្មើ៖`,
      [
        [t`$\frac{\pi}{6}$`, true],
        [t`$\frac{\pi}{3}$`, false],
        [t`$\frac{5\pi}{6}$`, false],
        [t`$30$`, false],
      ],
      t`$\sin\frac{\pi}{6} = \frac{1}{2}$ និង $\frac{\pi}{6} \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$។`,
    ),
    mc(
      t`$\arccos\left(-\frac{1}{2}\right)$ ស្មើ៖`,
      [
        [t`$\frac{2\pi}{3}$`, true],
        [t`$-\frac{\pi}{3}$`, false],
        [t`$\frac{4\pi}{3}$`, false],
        [t`$-\frac{2\pi}{3}$`, false],
      ],
      t`$\arccos$ យកតម្លៃក្នុង $[0, \pi]$។`,
    ),
    numeric(
      t`$\arctan 1$ ប្រហែល (រ៉ាដ្យង់ ទសភាគ ៣ ខ្ទង់)?`,
      0.785,
      t`$\frac{\pi}{4} \approx 0.785$។`,
      { tolerance: 0.001 },
    ),
    numeric(
      t`គណនា $\cos\left(\arcsin\frac{3}{5}\right)$ (ទសភាគ)។`,
      0.8,
      t`$\sqrt{1 - 0.36} = 0.8$។`,
    ),
    trueFalse(
      t`$\arcsin\left(\sin\frac{5\pi}{6}\right) = \frac{5\pi}{6}$។`,
      false,
      t`$= \arcsin\frac{1}{2} = \frac{\pi}{6}$ ព្រោះ $\frac{5\pi}{6}$ នៅក្រៅ $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$។`,
    ),
    numeric(
      t`$\arcsin x + \arccos x$ ស្មើប៉ុន្មាន (ទសភាគ ៣ ខ្ទង់)?`,
      1.571,
      t`$\frac{\pi}{2}$។`,
      { tolerance: 0.001 },
    ),
    mc(
      t`ដែនកំណត់នៃ $\arcsin(2x - 1)$ គឺ៖`,
      [
        [t`$[0, 1]$`, true],
        [t`$[-1, 1]$`, false],
        [t`$\mathbb{R}$`, false],
        [t`$\left[-\frac{1}{2}, \frac{1}{2}\right]$`, false],
      ],
      t`$-1 \le 2x - 1 \le 1$។`,
    ),
    mc(
      t`$\lim_{x \to +\infty} \arctan x$ ស្មើ៖`,
      [
        [t`$\frac{\pi}{2}$`, true],
        [t`$+\infty$`, false],
        [t`$\pi$`, false],
        [t`$1$`, false],
      ],
      t`អាស៊ីមតូតដេក $y = \frac{\pi}{2}$។`,
    ),
    trueFalse(
      t`$\sin^{-1} x$ មានន័យដូច $\frac{1}{\sin x}$។`,
      false,
      t`$\sin^{-1}$ ជានិមិត្តសញ្ញានៃ $\arcsin$។`,
    ),
    fillBlank(
      t`$\arccos(-x) = \square - \arccos x$។ បំពេញ (សរសេរ pi)៖ ______`,
      ['pi', 'π'],
      t`ក្រាប $\arccos$ ឆ្លុះធៀប $\left(0, \frac{\pi}{2}\right)$។`,
    ),
  ],
});
