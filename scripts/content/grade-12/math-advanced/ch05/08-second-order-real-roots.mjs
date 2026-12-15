// ជំពូក៥ មេរៀនទី២ — y″ + by′ + cy = 0៖ ឫសពិតផ្សេងគ្នា និងឫសឌុប (សៀវភៅ ទំព័រ ១១៥–១១៩)
import { fillBlank, graph, lesson, mc, numeric, trueFalse } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'សមីការលំដាប់ ២៖ ឫសពិតពីរផ្សេងគ្នា និងឫសឌុប',
  slug: 'adv-diffeq-second-order',
  minutes: 55,
  pages: '១១៥–១១៩',
  objectives: [
    t`សរសេរចម្លើយទូទៅ $Ae^{\alpha x} + Be^{\beta x}$ ពេលសមីការសម្គាល់មានឫសពិតពីរផ្សេងគ្នា។`,
    t`សរសេរចម្លើយទូទៅ $(Ax + B)e^{\alpha x}$ ពេលមានឫសឌុប ហើយយល់មូលហេតុនៃកត្តា $x$។`,
    t`រកចម្លើយពិសេសតាមលក្ខខណ្ឌដើម $y(x_0)$ និង $y'(x_0)$។`,
  ],
  body: t`
## ១. ករណីឫសពិតពីរផ្សេងគ្នា ($\Delta > 0$)

### រូបមន្ត៖ ឫសពិតផ្សេងគ្នា

បើ $\lambda^2 + b\lambda + c = 0$ មានឫស $\lambda_1 = \alpha \ne \lambda_2 = \beta$ (ពិត) នោះ

$$
y = Ae^{\alpha x} + Be^{\beta x}, \quad A, B \in \mathbb{R}
$$

### ឧទាហរណ៍ ១

ដោះស្រាយ $y'' + 3y' + 2y = 0$ ជាមួយ $y(0) = 0$, $y'(0) = 1$។

- $\lambda^2 + 3\lambda + 2 = (\lambda + 1)(\lambda + 2) = 0$ ⟹ $\lambda = -1, -2$។
- $y = Ae^{-x} + Be^{-2x}$, $\;y' = -Ae^{-x} - 2Be^{-2x}$។
- $y(0) = A + B = 0$, $\;y'(0) = -A - 2B = 1$ ⟹ $B = -1$, $A = 1$។

$$
y = e^{-x} - e^{-2x}
$$

${graph({
  xRange: [-0.3, 5],
  yRange: [-0.1, 0.35],
  functions: [{ fn: 'exp(-x) - exp(-2*x)', color: 'violet', label: 'y = e^(−x) − e^(−2x)' }],
  points: [
    { x: 0, y: 0, label: '(0, 0)', color: 'rose' },
    { x: 0.693, y: 0.25, label: '(ln 2, 1/4)', color: 'emerald' },
  ],
  caption: 'ចាប់ពីសូន្យ ឡើងដល់អតិបរមា 1/4 ត្រង់ x = ln 2 រួចរលាយទៅ 0',
})}

**ពិនិត្យ៖** $y' = -e^{-x} + 2e^{-2x} = 0$ ⟹ $e^{-x} = \frac{1}{2}$ ⟹ $x = \ln 2$, $y = \frac{1}{2} - \frac{1}{4} = \frac{1}{4}$។

### ឧទាហរណ៍ ២

- $y'' - 9y = 0$: $\lambda = \pm 3$ ⟹ $y = Ae^{3x} + Be^{-3x}$។
- $y'' - 4y' = 0$: $\lambda(\lambda - 4) = 0$ ⟹ $y = A + Be^{4x}$ (ព្រោះ $e^{0x} = 1$)។
- $2y'' + 5y' - 3y = 0$: $(2\lambda - 1)(\lambda + 3) = 0$ ⟹ $y = Ae^{x/2} + Be^{-3x}$។

## ២. ករណីឫសឌុប ($\Delta = 0$)

បើ $\lambda_1 = \lambda_2 = \alpha$ យើងមានតែ $e^{\alpha x}$ មួយ — ត្រូវការចម្លើយគោលទីពីរ។ ប្រើការបន្ទាបលំដាប់៖ សមីការក្លាយជា $(y' - \alpha y)' - \alpha(y' - \alpha y) = 0$ ⟹ $y' - \alpha y = Ae^{\alpha x}$។ បម្រែបម្រួលចំនួនថេរ $y = c(x)e^{\alpha x}$: $c'(x) = A$ ⟹ $c(x) = Ax + B$។

### រូបមន្ត៖ ឫសឌុប

$$
\lambda_1 = \lambda_2 = \alpha \quad\Longrightarrow\quad y = (Ax + B)e^{\alpha x}
$$

ចម្លើយគោល៖ $xe^{\alpha x}$ និង $e^{\alpha x}$។

### ឧទាហរណ៍ ៣

ដោះស្រាយ $y'' - 6y' + 9y = 0$ ជាមួយ $y(0) = 1$, $y'(0) = 5$។

- $(\lambda - 3)^2 = 0$ ⟹ $\alpha = 3$ ⟹ $y = (Ax + B)e^{3x}$។
- $y(0) = B = 1$; $y' = Ae^{3x} + 3(Ax + B)e^{3x}$ ⟹ $y'(0) = A + 3B = 5$ ⟹ $A = 2$។
- $y = (2x + 1)e^{3x}$។

### ឧទាហរណ៍ ៤

$4y'' + 4y' + y = 0$: $(2\lambda + 1)^2 = 0$ ⟹ $\alpha = -\frac{1}{2}$ ⟹ $y = (Ax + B)e^{-x/2}$។

### ចំណុចសំខាន់៖ ជំហាន

1. សរសេរសមីការសម្គាល់ ហើយគណនា $\Delta$។
2. $\Delta > 0$: $Ae^{\alpha x} + Be^{\beta x}$; $\;\Delta = 0$: $(Ax + B)e^{\alpha x}$។
3. គណនា $y'$ ហើយប្រើលក្ខខណ្ឌដើមពីរ ដោះស្រាយប្រព័ន្ធ $A, B$។

### កំហុសដែលជួបញឹកញាប់

- ឫសឌុបតែសរសេរ $Ae^{\alpha x} + Be^{\alpha x}$ — វាគ្រាន់តែ $(A + B)e^{\alpha x}$ មានចំនួនថេរតែមួយ!
- ភ្លេចដេរីវេផលគុណពេលគណនា $y'$ នៃ $(Ax + B)e^{\alpha x}$។
`,
  practice: [
    [t`ដោះស្រាយ $y'' - y' - 6y = 0$។`, t`$\lambda = 3, -2$ ⟹ $y = Ae^{3x} + Be^{-2x}$។`],
    [t`ដោះស្រាយ $y'' - 3y' - 4y = 0$, $y(0) = 0$, $y'(0) = 5$។`, t`$y = e^{4x} - e^{-x}$។`],
    [t`ដោះស្រាយ $y'' + 8y' + 16y = 0$, $y(0) = 2$, $y'(0) = -5$។`, t`$y = (Ax + B)e^{-4x}$, $B = 2$, $A - 8 = -5$ ⟹ $y = (3x + 2)e^{-4x}$។`],
    [t`ដោះស្រាយ $3y'' - 2y' - y = 0$។`, t`$(3\lambda + 1)(\lambda - 1)$ ⟹ $y = Ae^{x} + Be^{-x/3}$។`],
    [t`ដោះស្រាយ $y'' + 2y' = 0$, $y(0) = 3$, $y'(0) = -4$។`, t`$y = A + Be^{-2x}$; $-2B = -4$ ⟹ $y = 1 + 2e^{-2x}$។`],
  ],
  keyPoints: [
    t`ឫសពិតផ្សេងគ្នា $\alpha, \beta$ ⟹ $y = Ae^{\alpha x} + Be^{\beta x}$។`,
    t`ឫសឌុប $\alpha$ ⟹ $y = (Ax + B)e^{\alpha x}$។`,
    t`ឫស $0$ ផ្ដល់ចម្លើយគោល $1$ (ចំនួនថេរ)។`,
    t`លក្ខខណ្ឌដើមពីរ $y(x_0)$, $y'(x_0)$ ⟹ ប្រព័ន្ធពីរសមីការ។`,
  ],
  questions: [
    mc(
      t`ចម្លើយទូទៅនៃ $y'' + 3y' + 2y = 0$ គឺ៖`,
      [
        [t`$Ae^{-x} + Be^{-2x}$`, true],
        [t`$Ae^{x} + Be^{2x}$`, false],
        [t`$(Ax + B)e^{-x}$`, false],
        [t`$Ae^{-3x} + Be^{2x}$`, false],
      ],
      t`$\lambda = -1, -2$។`,
    ),
    numeric(
      t`$y = e^{-x} - e^{-2x}$។ តម្លៃអតិបរមានៃ $y$ (ទសភាគ)?`,
      0.25,
      t`ត្រង់ $x = \ln 2$។`,
    ),
    mc(
      t`ចម្លើយទូទៅនៃ $y'' - 4y' = 0$ គឺ៖`,
      [
        [t`$A + Be^{4x}$`, true],
        [t`$Ae^{2x} + Be^{-2x}$`, false],
        [t`$Ae^{4x}$`, false],
        [t`$(Ax + B)e^{4x}$`, false],
      ],
      t`ឫស $0$ និង $4$។`,
    ),
    mc(
      t`ចម្លើយទូទៅនៃ $y'' - 6y' + 9y = 0$ គឺ៖`,
      [
        [t`$(Ax + B)e^{3x}$`, true],
        [t`$Ae^{3x} + Be^{3x}$`, false],
        [t`$Ae^{3x} + Be^{-3x}$`, false],
        [t`$(Ax + B)e^{-3x}$`, false],
      ],
      'ឫសឌុប 3។',
    ),
    numeric(
      t`$y'' - 6y' + 9y = 0$, $y(0) = 1$, $y'(0) = 5$ ⟹ $y = (Ax + B)e^{3x}$។ $A = ?$`,
      2,
      t`$A + 3B = 5$, $B = 1$។`,
    ),
    numeric(
      t`$y'' - 3y' - 4y = 0$, $y(0) = 0$, $y'(0) = 5$ ⟹ $y = Ae^{4x} + Be^{-x}$។ $A = ?$`,
      1,
      t`$A + B = 0$, $4A - B = 5$។`,
    ),
    trueFalse(
      t`សម្រាប់ឫសឌុប $\alpha$ គេអាចសរសេរ $y = Ae^{\alpha x} + Be^{\alpha x}$ ជាចម្លើយទូទៅ។`,
      false,
      t`វាស្មើ $(A + B)e^{\alpha x}$ មានចំនួនថេរតែមួយ៖ ត្រូវការ $xe^{\alpha x}$។`,
    ),
    numeric(
      t`$y'' + 8y' + 16y = 0$, $y(0) = 2$, $y'(0) = -5$។ គណនា $y(0.25)$ (ទសភាគ ៣ ខ្ទង់)។`,
      1.012,
      t`$(0.75 + 2)e^{-1} \approx 1.0117$។`,
      { tolerance: 0.002 },
    ),
    mc(
      t`ឫសនៃសមីការសម្គាល់នៃ $4y'' + 4y' + y = 0$ គឺ៖`,
      [
        [t`$-\frac{1}{2}$ (ឌុប)`, true],
        [t`$\frac{1}{2}$ (ឌុប)`, false],
        [t`$-1$ និង $-\frac{1}{4}$`, false],
        [t`$\pm\frac{1}{2}$`, false],
      ],
      t`$(2\lambda + 1)^2$។`,
    ),
    fillBlank(
      t`$y'' + 2y' = 0$, $y(0) = 3$, $y'(0) = -4$ ⟹ $y = \square + 2e^{-2x}$។ បំពេញ៖ ______`,
      ['1'],
      t`$A + B = 3$, $B = 2$។`,
    ),
  ],
});
