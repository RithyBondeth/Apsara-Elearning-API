// ជំពូក៥ មេរៀនទី២ — y″ + by′ + cy = 0៖ ឫសកុំផ្លិច (សៀវភៅ ទំព័រ ១១៩–១២១)
import { fillBlank, graph, lesson, mc, numeric, trueFalse } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'សមីការលំដាប់ ២៖ ករណីឫសកុំផ្លិច និងសេចក្ដីសង្ខេប',
  slug: 'adv-second-order-complex-roots',
  minutes: 55,
  pages: '១១៩–១២១',
  objectives: [
    t`ដោះស្រាយ $y'' + by' + cy = 0$ ពេល $\Delta < 0$ (ឫស $\alpha \pm i\beta$)។`,
    t`យល់ពីរបៀបដែលរូបមន្តអយល័រ $e^{ix} = \cos x + i\sin x$ ផ្ដល់ចម្លើយពិត $e^{\alpha x}\cos\beta x$ និង $e^{\alpha x}\sin\beta x$។`,
    'ជ្រើសទម្រង់ចម្លើយត្រឹមត្រូវតាមករណីទាំងបីនៃ Δ ហើយបកស្រាយលំយោល។',
  ],
  body: t`
## ១. ពេលសមីការសម្គាល់គ្មានឫសពិត

សមីការ $y'' + 9y = 0$ មានសមីការសម្គាល់ $\lambda^2 + 9 = 0$ គ្មានឫសពិតទេ។ ប៉ុន្តែយើងដឹងថា $y = \cos 3x$ ជាចម្លើយ៖ $y'' = -9\cos 3x$ ⟹ $y'' + 9y = 0$ ✓។ ដូច្នេះចម្លើយមាន **លំយោល** ពាក់ព័ន្ធនឹងឫស **កុំផ្លិច**។

ជាមួយចំនួន $i$ ដែល $i^2 = -1$: $\lambda^2 = -9 = 9i^2$ ⟹ $\lambda = \pm 3i$។

## ២. ទាញរកចម្លើយ

បើ $\lambda = \alpha \pm i\beta$ ($\beta > 0$) នោះ $e^{(\alpha + i\beta)x}$ ជាចម្លើយ «កុំផ្លិច»។ តាម **រូបមន្តអយល័រ**

$$
e^{i\theta} = \cos\theta + i\sin\theta
$$

យើងបាន $e^{(\alpha + i\beta)x} = e^{\alpha x}\cos\beta x + i\,e^{\alpha x}\sin\beta x$។ ដោយមេគុណ $b, c$ ពិត ផ្នែកពិត និងផ្នែកនិម្មិត **នីមួយៗ** ជាចម្លើយពិត (បើ $y_1 + iy_2$ ជាចម្លើយ នោះ $(y_1'' + by_1' + cy_1) + i(y_2'' + by_2' + cy_2) = 0$ ទាល់តែផ្នែកទាំងពីរស្មើសូន្យ)។

### រូបមន្ត៖ ឫសកុំផ្លិច

$$
\lambda = \alpha \pm i\beta \quad\Longrightarrow\quad y = e^{\alpha x}\left(C\cos\beta x + D\sin\beta x\right)
$$

- $\alpha = -\frac{b}{2}$ (ផ្នែកពិត), $\;\beta = \frac{\sqrt{-\Delta}}{2} = \sqrt{c - \frac{b^2}{4}}$។

## ៣. ឧទាហរណ៍

### ឧទាហរណ៍ ១៖ លំយោលសុទ្ធ ($\alpha = 0$)

ដោះស្រាយ $y'' + 9y = 0$ ជាមួយ $y(0) = 2$, $y'(0) = 3$។

- $\lambda = \pm 3i$ ⟹ $y = C\cos 3x + D\sin 3x$។
- $y(0) = C = 2$; $y' = -3C\sin 3x + 3D\cos 3x$ ⟹ $y'(0) = 3D = 3$ ⟹ $D = 1$។
- $y = 2\cos 3x + \sin 3x$: អំព្លីទុត $\sqrt{2^2 + 1^2} = \sqrt{5}$, ខួប $\frac{2\pi}{3}$។

### ឧទាហរណ៍ ២

$y'' - 2y' + 5y = 0$: $\Delta' = 1 - 5 = -4$ ⟹ $\lambda = 1 \pm 2i$ ⟹ $y = e^{x}(C\cos 2x + D\sin 2x)$ (លំយោលដែល **កើន** ព្រោះ $\alpha > 0$)។

### ឧទាហរណ៍ ៣៖ លំយោលរលត់

ដោះស្រាយ $y'' + 4y' + 13y = 0$ ជាមួយ $y(0) = 1$, $y'(0) = 1$។

- $\Delta' = 4 - 13 = -9$ ⟹ $\lambda = -2 \pm 3i$ ⟹ $y = e^{-2x}(C\cos 3x + D\sin 3x)$។
- $y(0) = C = 1$។
- $y' = e^{-2x}\left[(-2C + 3D)\cos 3x + (-3C - 2D)\sin 3x\right]$ ⟹ $y'(0) = -2 + 3D = 1$ ⟹ $D = 1$។

$$
y = e^{-2x}(\cos 3x + \sin 3x)
$$

${graph({
  xRange: [0, 3],
  yRange: [-0.6, 1.5],
  functions: [
    { fn: 'exp(-2*x)*(cos(3*x) + sin(3*x))', color: 'violet', label: 'y = e^(−2x)(cos 3x + sin 3x)' },
    { fn: 'sqrt(2)*exp(-2*x)', color: 'slate', dashed: true, label: '±√2 e^(−2x)' },
    { fn: '-sqrt(2)*exp(-2*x)', color: 'slate', dashed: true },
  ],
  points: [{ x: 0, y: 1, label: '(0, 1)', color: 'rose' }],
  caption: 'លំយោលស្ថិតក្នុងស្រោម ±√2 e^(−2x) ហើយរលត់ទៅ 0',
})}

ព្រោះ $\cos 3x + \sin 3x = \sqrt{2}\cos\left(3x - \frac{\pi}{4}\right)$ ខ្សែកោងស្ថិតនៅចន្លោះ $\pm\sqrt{2}e^{-2x}$។

## ៤. សេចក្ដីសង្ខេបករណីទាំងបី

| សមីការសម្គាល់ $\lambda^2 + b\lambda + c = 0$ | ចម្លើយទូទៅ |
|---|---|
| $\Delta > 0$: ឫសពិត $\alpha \ne \beta$ | $Ae^{\alpha x} + Be^{\beta x}$ |
| $\Delta = 0$: ឫសឌុប $\alpha$ | $(Ax + B)e^{\alpha x}$ |
| $\Delta < 0$: ឫស $\alpha \pm i\beta$ | $e^{\alpha x}(C\cos\beta x + D\sin\beta x)$ |

### កំហុសដែលជួបញឹកញាប់

- សរសេរ $\cos(\alpha x)$ ជំនួស $\cos(\beta x)$ — ផ្នែកពិតទៅអិចស្ប៉ូណង់ស្យែល ផ្នែកនិម្មិតទៅក្នុង cos/sin។
- ភ្លេចកត្តា $e^{\alpha x}$ ពេល $\alpha \ne 0$។
`,
  practice: [
    [t`ដោះស្រាយ $y'' + 16y = 0$, $y(0) = 0$, $y'(0) = 8$។`, t`$y = C\cos 4x + D\sin 4x$; $C = 0$, $4D = 8$ ⟹ $y = 2\sin 4x$។`],
    [t`ដោះស្រាយ $y'' + 2y' + 5y = 0$។`, t`$\lambda = -1 \pm 2i$ ⟹ $y = e^{-x}(C\cos 2x + D\sin 2x)$។`],
    [t`ដោះស្រាយ $y'' - 6y' + 10y = 0$, $y(0) = 1$, $y'(0) = 4$។`, t`$\lambda = 3 \pm i$; $C = 1$, $3 + D = 4$ ⟹ $y = e^{3x}(\cos x + \sin x)$។`],
    [t`ដោះស្រាយ $4y'' + y = 0$។`, t`$\lambda = \pm\frac{i}{2}$ ⟹ $y = C\cos\frac{x}{2} + D\sin\frac{x}{2}$។`],
    [t`កំណត់ប្រភេទឫស ហើយសរសេរចម្លើយនៃ $y'' + y' + y = 0$។`, t`$\Delta = -3$ ⟹ $\lambda = -\frac{1}{2} \pm i\frac{\sqrt{3}}{2}$ ⟹ $y = e^{-x/2}\left(C\cos\frac{\sqrt{3}}{2}x + D\sin\frac{\sqrt{3}}{2}x\right)$។`],
  ],
  keyPoints: [
    t`$\Delta < 0$ ⟹ $\lambda = \alpha \pm i\beta$ ⟹ $y = e^{\alpha x}(C\cos\beta x + D\sin\beta x)$។`,
    t`$\alpha = -\frac{b}{2}$, $\beta = \sqrt{c - \frac{b^2}{4}}$។`,
    t`$\alpha < 0$ រលត់, $\alpha = 0$ លំយោលថេរ, $\alpha > 0$ កើន។`,
    t`$C\cos\beta x + D\sin\beta x$ មានអំព្លីទុត $\sqrt{C^2 + D^2}$។`,
  ],
  questions: [
    mc(
      t`ចម្លើយទូទៅនៃ $y'' + 9y = 0$ គឺ៖`,
      [
        [t`$C\cos 3x + D\sin 3x$`, true],
        [t`$Ae^{3x} + Be^{-3x}$`, false],
        [t`$C\cos 9x + D\sin 9x$`, false],
        [t`$(Ax + B)e^{3x}$`, false],
      ],
      t`$\lambda = \pm 3i$។`,
    ),
    numeric(
      t`$y = 2\cos 3x + \sin 3x$។ អំព្លីទុត (ទសភាគ ៣ ខ្ទង់)?`,
      2.236,
      t`$\sqrt{5}$។`,
      { tolerance: 0.001 },
    ),
    mc(
      t`ឫសនៃសមីការសម្គាល់នៃ $y'' - 2y' + 5y = 0$ គឺ៖`,
      [
        [t`$1 \pm 2i$`, true],
        [t`$-1 \pm 2i$`, false],
        [t`$2 \pm i$`, false],
        [t`$1 \pm 4i$`, false],
      ],
      t`$\Delta' = -4$។`,
    ),
    mc(
      t`ចម្លើយទូទៅនៃ $y'' + 4y' + 13y = 0$ គឺ៖`,
      [
        [t`$e^{-2x}(C\cos 3x + D\sin 3x)$`, true],
        [t`$e^{3x}(C\cos 2x + D\sin 2x)$`, false],
        [t`$e^{2x}(C\cos 3x + D\sin 3x)$`, false],
        [t`$Ae^{-2x} + Be^{3x}$`, false],
      ],
      t`$\lambda = -2 \pm 3i$។`,
    ),
    numeric(
      t`$y = e^{-2x}(C\cos 3x + D\sin 3x)$, $y(0) = 1$, $y'(0) = 1$។ $D = ?$`,
      1,
      t`$-2C + 3D = 1$ ជាមួយ $C = 1$។`,
    ),
    trueFalse(
      t`ចម្លើយនៃ $y'' - 2y' + 5y = 0$ (ខុសពីសូន្យ) មានលំយោលដែលអំព្លីទុតកើនឡើង។`,
      true,
      t`$\alpha = 1 > 0$ ⟹ កត្តា $e^{x}$ កើន។`,
    ),
    numeric(
      t`$y'' + 16y = 0$, $y(0) = 0$, $y'(0) = 8$។ គណនា $y\left(\frac{\pi}{8}\right)$។`,
      2,
      t`$2\sin\frac{\pi}{2}$។`,
    ),
    mc(
      t`សមីការ $y'' + y' + y = 0$ មាន៖`,
      [
        ['ឫសកុំផ្លិច (Δ = −3)', true],
        ['ឫសពិតពីរ', false],
        ['ឫសឌុប', false],
        ['គ្មានចម្លើយ', false],
      ],
      t`$\Delta = 1 - 4 = -3$។`,
    ),
    trueFalse(
      t`ចំពោះ $y'' + by' + cy = 0$ ដែល $\Delta < 0$ គេមាន $\alpha = -\frac{b}{2}$។`,
      true,
      t`ផ្នែកពិតនៃ $\frac{-b \pm i\sqrt{-\Delta}}{2}$។`,
    ),
    fillBlank(
      t`$4y'' + y = 0$ មានចម្លើយ $C\cos\frac{x}{\square} + D\sin\frac{x}{\square}$។ បំពេញលេខ៖ ______`,
      ['2'],
      t`$\lambda^2 = -\frac{1}{4}$ ⟹ $\beta = \frac{1}{2}$។`,
    ),
  ],
});
