// ជំពូក៩ (មេរៀនបន្ថែម) — ដេរីវេនៃអនុគមន៍ប៉ារ៉ាម៉ែត្រ និងបន្ទាត់ប៉ះ
// សៀវភៅប្រើ m = dy/dx ជាប៉ារ៉ាម៉ែត្រ (ទំព័រ ២៣៩); មេរៀននេះពង្រីកទៅដេរីវេ dy/dx = (dy/dt)/(dx/dt)។
import { curve, fillBlank, graph, lesson, mc, numeric, trueFalse } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'ដេរីវេនៃសមីការប៉ារ៉ាម៉ែត្រ និងបន្ទាត់ប៉ះ',
  slug: 'adv-parametric-derivative',
  minutes: 50,
  pages: '២៣៩ (មេគុណប្រាប់ទិស m = dy/dx) — មេរៀនបន្ថែម',
  objectives: [
    t`គណនា $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$ សម្រាប់ខ្សែកោងប៉ារ៉ាម៉ែត្រ។`,
    'សរសេរសមីការបន្ទាត់ប៉ះ និងរកចំណុចដែលបន្ទាត់ប៉ះដេក ឬឈរ។',
    t`គណនាដេរីវេទីពីរ $\frac{d^2y}{dx^2}$ ដើម្បីសិក្សាភាពផត។`,
  ],
  body: t`
## ១. រូបមន្ត

បើ $x = f(t)$, $y = g(t)$ ជាអនុគមន៍មានដេរីវេ ហើយ $f'(t) \ne 0$ តាមវិធានដេរីវេអនុគមន៍បណ្ដាក់ $\frac{dy}{dt} = \frac{dy}{dx} \cdot \frac{dx}{dt}$ ដូច្នេះ៖

### រូបមន្ត៖ ដេរីវេប៉ារ៉ាម៉ែត្រ

$$
\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{g'(t)}{f'(t)}
$$

$$
\frac{d^2y}{dx^2} = \frac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{dx/dt}
$$

**ចំណាំ៖** ដេរីវេទីពីរ **មិនមែន** $\frac{g''(t)}{f''(t)}$ ទេ។

### ចំណុចសំខាន់៖ បន្ទាត់ប៉ះដេក និងឈរ

- **ដេក៖** $\frac{dy}{dt} = 0$ និង $\frac{dx}{dt} \ne 0$។
- **ឈរ៖** $\frac{dx}{dt} = 0$ និង $\frac{dy}{dt} \ne 0$។

## ២. ឧទាហរណ៍

### ឧទាហរណ៍ ១

ខ្សែកោង $x = t^2 - 1$, $y = t^3 - 3t$។

$$
\frac{dy}{dx} = \frac{3t^2 - 3}{2t}
$$

- **បន្ទាត់ប៉ះនៅ $t = 2$:** ចំណុច $(3, 2)$, មេគុណ $\frac{12 - 3}{4} = \frac{9}{4}$ ⟹ $y - 2 = \frac{9}{4}(x - 3)$។
- **ដេក៖** $3t^2 - 3 = 0$ ⟹ $t = \pm 1$ ⟹ ចំណុច $(0, -2)$ និង $(0, 2)$។
- **ឈរ៖** $2t = 0$ ⟹ $t = 0$ ⟹ ចំណុច $(-1, 0)$។

${graph({
  xRange: [-2, 6],
  yRange: [-4.5, 4.5],
  caption: 'x = t² − 1, y = t³ − 3t, −2.2 ≤ t ≤ 2.2 (ប៉ះដេកនៅ (0, ±2) ប៉ះឈរនៅ (−1, 0))',
  segments: [
    ...curve((s) => s * s - 1, (s) => s ** 3 - 3 * s, -2.2, 2.2, { n: 80, arrowAt: 0.15 }),
    { from: [1.4, -1.6], to: [3.8, 3.8], color: 'rose', dashed: true, label: 'ប៉ះនៅ t = 2' },
  ],
  points: [
    { x: 0, y: 2, label: '(0, 2)' },
    { x: 0, y: -2, label: '(0, −2)' },
    { x: -1, y: 0, label: '(−1, 0)' },
    { x: 3, y: 2, label: '(3, 2)', color: 'rose' },
  ],
})}

**ចំណាំ៖** ខ្សែកោងនេះកាត់ខ្លួនឯងត្រង់ $(2, 0)$ ($t = \pm\sqrt{3}$) — នៅចំណុចនោះមានបន្ទាត់ប៉ះពីរ។ សមីការដេកាត $y = f(x)$ មិនអាចពិពណ៌នាខ្សែកោងបែបនេះបានទេ។

### ឧទាហរណ៍ ២៖ ដេរីវេទីពីរ

ពីឧទាហរណ៍ ១: $\frac{dy}{dx} = \frac{3}{2}t - \frac{3}{2t}$ ⟹ $\frac{d}{dt}\left(\frac{dy}{dx}\right) = \frac{3}{2} + \frac{3}{2t^2}$ ⟹

$$
\frac{d^2y}{dx^2} = \frac{\frac{3}{2} + \frac{3}{2t^2}}{2t} = \frac{3(t^2 + 1)}{4t^3}
$$

នៅ $t = 2$: $\frac{15}{32} > 0$ ⟹ ក្រាបផត (∪) នៅជិតចំណុចនោះ។

### ឧទាហរណ៍ ៣៖ អេលីប

$x = 4\cos\theta$, $y = 2\sin\theta$: $\frac{dy}{dx} = \frac{2\cos\theta}{-4\sin\theta} = -\frac{1}{2}\cot\theta$។ នៅ $\theta = \frac{\pi}{4}$: ចំណុច $(2\sqrt{2}, \sqrt{2})$, មេគុណ $-\frac{1}{2}$។

### កំហុសដែលជួបញឹកញាប់

- ចែក $\frac{dx/dt}{dy/dt}$ (បញ្ច្រាស)។
- គណនា $\frac{d^2y}{dx^2}$ ជា $\frac{g''}{f''}$។
`,
  practice: [
    [t`រក $\frac{dy}{dx}$ នៃ $x = t^2$, $y = t^3 + t$។`, t`$\frac{3t^2 + 1}{2t}$។`],
    [t`សមីការបន្ទាត់ប៉ះនៃ $x = 2t$, $y = t^2 - 1$ នៅ $t = 1$។`, t`ចំណុច $(2, 0)$; មេគុណ $\frac{2t}{2} = 1$ ⟹ $y = x - 2$។`],
    [t`រកចំណុចដែលបន្ទាត់ប៉ះដេកនៃ $x = 3\cos\theta$, $y = 3\sin\theta$។`, t`$3\cos\theta = 0$ ⟹ $\theta = \frac{\pi}{2}, \frac{3\pi}{2}$ ⟹ $(0, \pm 3)$។`],
    [t`រក $\frac{d^2y}{dx^2}$ នៃ $x = 2t$, $y = t^2 - 1$។`, t`$\frac{dy}{dx} = t$ ⟹ $\frac{1}{2}$។`],
  ],
  keyPoints: [
    t`$\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$។`,
    'ប៉ះដេក៖ dy/dt = 0; ប៉ះឈរ៖ dx/dt = 0។',
    t`$\frac{d^2y}{dx^2} = \frac{d}{dt}\left(\frac{dy}{dx}\right) \div \frac{dx}{dt}$។`,
    'ខ្សែកោងប៉ារ៉ាម៉ែត្រអាចកាត់ខ្លួនឯង (មានបន្ទាត់ប៉ះពីរ)។',
  ],
  questions: [
    numeric(t`$x = t^2 - 1$, $y = t^3 - 3t$។ មេគុណប្រាប់ទិសបន្ទាត់ប៉ះនៅ $t = 2$?`, 2.25, t`$\frac{9}{4}$។`, { tolerance: 0.01 }),
    mc(
      t`បន្ទាត់ប៉ះដេកនៃ $x = t^2 - 1$, $y = t^3 - 3t$ នៅ៖`,
      [
        [t`$(0, \pm 2)$`, true],
        [t`$(-1, 0)$`, false],
        [t`$(2, 0)$`, false],
        [t`$(3, 2)$`, false],
      ],
      t`$t = \pm 1$។`,
    ),
    mc(
      t`បន្ទាត់ប៉ះឈរនៃខ្សែកោងដដែលនៅ៖`,
      [
        [t`$(-1, 0)$`, true],
        [t`$(0, 2)$`, false],
        [t`$(0, -2)$`, false],
        [t`$(0, 0)$`, false],
      ],
      t`$2t = 0$។`,
    ),
    trueFalse(t`$\frac{d^2y}{dx^2} = \frac{g''(t)}{f''(t)}$។`, false, 'ត្រូវចែក d/dt(dy/dx) នឹង dx/dt។'),
    numeric(t`$x = 4\cos\theta$, $y = 2\sin\theta$។ មេគុណនៅ $\theta = \frac{\pi}{4}$?`, -0.5, t`$-\frac{1}{2}\cot\frac{\pi}{4}$។`, { tolerance: 0.01 }),
    numeric(t`$x = 2t$, $y = t^2 - 1$។ $\frac{d^2y}{dx^2}$?`, 0.5, t`$\frac{1}{2}$។`, { tolerance: 0.01 }),
    numeric(t`$\frac{d^2y}{dx^2} = \frac{3(t^2 + 1)}{4t^3}$ នៅ $t = 2$?`, 0.46875, t`$\frac{15}{32}$។`, { tolerance: 0.01 }),
    trueFalse(t`ខ្សែកោង $x = t^2 - 1$, $y = t^3 - 3t$ កាត់ខ្លួនឯងត្រង់ $(2, 0)$។`, true, t`$t = \pm\sqrt{3}$។`),
    fillBlank(t`$\frac{dy}{dx} = \frac{dy/dt}{\square}$។ បំពេញ ______`, ['dx/dt'], 'វិធានបណ្ដាក់។'),
    mc(
      t`$x = 2t$, $y = t^2 - 1$។ បន្ទាត់ប៉ះនៅ $t = 1$:`,
      [
        [t`$y = x - 2$`, true],
        [t`$y = 2x - 4$`, false],
        [t`$y = x$`, false],
        [t`$y = \frac{1}{2}x - 1$`, false],
      ],
      t`$(2, 0)$, មេគុណ 1។`,
    ),
  ],
});
