// ជំពូក៤ (បំពេញបន្ថែម) — អាំងតេក្រាលនៃប្រភាគសនិទាន (ត្រូវការសម្រាប់លំហាត់ជំពូក ទំព័រ ៨៩–៩០)
import { fillBlank, graph, lesson, mc, numeric, trueFalse } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'អាំងតេក្រាលនៃប្រភាគសនិទាន (បំបែកជាប្រភាគសាមញ្ញ)',
  slug: 'adv-partial-fractions',
  minutes: 55,
  pages: '៨៩–៩០ (លំហាត់ជំពូក) — ជាការបំពេញបន្ថែម',
  objectives: [
    'ចែកពហុធា ពេលដឺក្រេភាគយក ≥ ដឺក្រេភាគបែង។',
    t`បំបែក $\frac{P(x)}{(x - \alpha)(x - \beta)}$ និង $\frac{P(x)}{(x - \alpha)^2}$ ជាប្រភាគសាមញ្ញ ដោយវិធីជំនួសឫស។`,
    t`ធ្វើអាំងតេក្រាលតួនីមួយៗ៖ $\ln|x - \alpha|$, $-\frac{1}{x - \alpha}$ និង $\arctan$ សម្រាប់ត្រីធាគ្មានឫស។`,
  ],
  body: t`
## ១. ផែនការ

### ចំណុចសំខាន់៖ ជំហានទាំងបួន

1. **ដឺក្រេ៖** បើ $\deg P \ge \deg Q$ ចែកពហុធាជាមុន៖ $\frac{P}{Q} = E(x) + \frac{R}{Q}$។
2. **ដាក់ភាគបែងជាកត្តា** $Q(x)$។
3. **បំបែក** តាមទម្រង់៖

| កត្តានៃ $Q$ | ប្រភាគសាមញ្ញ |
|---|---|
| $(x - \alpha)$ | $\frac{A}{x - \alpha}$ |
| $(x - \alpha)^2$ | $\frac{A}{x - \alpha} + \frac{B}{(x - \alpha)^2}$ |
| $x^2 + px + q$ ($\Delta < 0$) | $\frac{Ax + B}{x^2 + px + q}$ |

4. **ធ្វើអាំងតេក្រាល**តួនីមួយៗ។

## ២. កត្តាលីនេអ៊ែរខុសគ្នា

### ឧទាហរណ៍ ១

$\int_0^1 \frac{3x + 1}{(x + 1)(x + 2)}\,dx$។ សរសេរ $\frac{3x + 1}{(x + 1)(x + 2)} = \frac{A}{x + 1} + \frac{B}{x + 2}$ ⟹ $3x + 1 = A(x + 2) + B(x + 1)$។

- **ជំនួស $x = -1$:** $-2 = A$
- **ជំនួស $x = -2$:** $-5 = -B$ ⟹ $B = 5$

$$
\int_0^1 \left(\frac{-2}{x + 1} + \frac{5}{x + 2}\right)dx = \Big[-2\ln(x + 1) + 5\ln(x + 2)\Big]_0^1 = -2\ln 2 + 5\ln\frac{3}{2} = 5\ln 3 - 7\ln 2 \approx 0.641
$$

### ឧទាហរណ៍ ២

$\int_2^3 \frac{dx}{x^2 - 1}$: $\frac{1}{(x - 1)(x + 1)} = \frac{1}{2}\left(\frac{1}{x - 1} - \frac{1}{x + 1}\right)$៖

$$
\frac{1}{2}\left[\ln\frac{x - 1}{x + 1}\right]_2^3 = \frac{1}{2}\left(\ln\frac{1}{2} - \ln\frac{1}{3}\right) = \frac{1}{2}\ln\frac{3}{2} \approx 0.203
$$

## ៣. ចែកមុន និងកត្តាដដែល

### ឧទាហរណ៍ ៣៖ ដឺក្រេភាគយកធំ

$\int_2^3 \frac{x^2}{x - 1}\,dx$: ចែក $x^2 = (x - 1)(x + 1) + 1$ ⟹ $\frac{x^2}{x - 1} = x + 1 + \frac{1}{x - 1}$៖

$$
\left[\frac{x^2}{2} + x + \ln(x - 1)\right]_2^3 = \left(\frac{15}{2} + \ln 2\right) - 4 = \frac{7}{2} + \ln 2 \approx 4.19
$$

### ឧទាហរណ៍ ៤៖ កត្តាការេ

$\frac{x + 3}{(x + 1)^2} = \frac{(x + 1) + 2}{(x + 1)^2} = \frac{1}{x + 1} + \frac{2}{(x + 1)^2}$៖

$$
\int_0^1 \frac{x + 3}{(x + 1)^2}\,dx = \left[\ln(x + 1) - \frac{2}{x + 1}\right]_0^1 = \ln 2 - 1 + 2 = 1 + \ln 2
$$

## ៤. ត្រីធាគ្មានឫស

ប្រើ $\int \frac{du}{1 + u^2} = \arctan u$ (មើលមេរៀនដេរីវេនៃអនុគមន៍ត្រីកោណមាត្រច្រាស)។ សរសេរត្រីធាជាទម្រង់កាណូនិច៖

### ឧទាហរណ៍ ៥

$x^2 + 2x + 2 = (x + 1)^2 + 1$ ⟹

$$
\int_0^1 \frac{dx}{x^2 + 2x + 2} = \Big[\arctan(x + 1)\Big]_0^1 = \arctan 2 - \frac{\pi}{4} \approx 0.322
$$

${graph({
  xRange: [-0.5, 2.5],
  yRange: [-0.3, 2.3],
  functions: [{ fn: '(3*x + 1)/((x + 1)*(x + 2))', color: 'violet', label: 'y = (3x + 1)/((x + 1)(x + 2))' }],
  areas: [{ fn: '(3*x + 1)/((x + 1)*(x + 2))', from: 0, to: 1, color: 'cyan' }],
  caption: 'ផ្ទៃពណ៌ខៀវ = 5 ln 3 − 7 ln 2 ≈ 0.641 (ឧទាហរណ៍ ១)',
})}

### កំហុសដែលជួបញឹកញាប់

- បំបែកជាប្រភាគសាមញ្ញ **មុន** ចែកពហុធា ពេលដឺក្រេភាគយក ≥ ភាគបែង ⟹ ទម្រង់ខុស។
- $\int \frac{dx}{(x + 1)^2} = \ln(x + 1)^2$ — **ខុស!** ត្រូវជា $-\frac{1}{x + 1}$។
`,
  practice: [
    [t`គណនា $\int_0^1 \frac{dx}{(x + 1)(x + 3)}$។`, t`$\frac{1}{2}\left(\frac{1}{x + 1} - \frac{1}{x + 3}\right)$ ⟹ $\frac{1}{2}\left[\ln\frac{x + 1}{x + 3}\right]_0^1 = \frac{1}{2}\ln\frac{3}{2}$។`],
    [t`គណនា $\int_3^4 \frac{x + 1}{x^2 - 3x + 2}\,dx$។`, t`$\frac{x + 1}{(x - 1)(x - 2)} = \frac{-2}{x - 1} + \frac{3}{x - 2}$ ⟹ $-2\ln\frac{3}{2} + 3\ln 2 = 5\ln 2 - 2\ln 3 \approx 1.269$។`],
    [t`គណនា $\int_0^1 \frac{x^2 + 1}{x + 1}\,dx$។`, t`$x - 1 + \frac{2}{x + 1}$ ⟹ $\frac{1}{2} - 1 + 2\ln 2 = 2\ln 2 - \frac{1}{2} \approx 0.886$។`],
    [t`គណនា $\int_1^2 \frac{2x}{(x + 1)^2}\,dx$។`, t`$\frac{2}{x + 1} - \frac{2}{(x + 1)^2}$ ⟹ $\left[2\ln(x + 1) + \frac{2}{x + 1}\right]_1^2 = 2\ln\frac{3}{2} - \frac{1}{3}$។`],
    [t`គណនា $\int_0^{1} \frac{dx}{x^2 + 1}$ និង $\int_{-1}^{1} \frac{dx}{x^2 + 2x + 5}$។`, t`$\frac{\pi}{4}$; $(x + 1)^2 + 4$ ⟹ $\frac{1}{2}\Big[\arctan\frac{x + 1}{2}\Big]_{-1}^{1} = \frac{\pi}{8}$។`],
    [t`បំបែក $\frac{5x - 1}{x^2 - x - 2}$។`, t`$(x - 2)(x + 1)$: $\frac{3}{x - 2} + \frac{2}{x + 1}$ (ជំនួស $x = 2$: $9 = 3A$; $x = -1$: $-6 = -3B$)។`],
  ],
  keyPoints: [
    'deg P ≥ deg Q ⟹ ចែកពហុធាមុន។',
    t`កត្តាលីនេអ៊ែរខុសគ្នា ⟹ $\frac{A}{x - \alpha}$; រក $A$ ដោយជំនួស $x = \alpha$។`,
    t`$\int \frac{dx}{(x - \alpha)^2} = -\frac{1}{x - \alpha}$ (មិនមែន ln)។`,
    t`ត្រីធា $\Delta < 0$ ⟹ ទម្រង់កាណូនិច ⟹ $\arctan$។`,
  ],
  questions: [
    mc(
      t`$\frac{3x + 1}{(x + 1)(x + 2)} = \frac{A}{x + 1} + \frac{B}{x + 2}$។ $A$ ស្មើ៖`,
      [
        ['−2', true],
        ['2', false],
        ['5', false],
        ['−5', false],
      ],
      t`ជំនួស $x = -1$: $-2 = A(1)$។`,
    ),
    numeric(
      t`$B$ ក្នុងការបំបែកខាងលើ?`,
      5,
      t`ជំនួស $x = -2$: $-5 = -B$។`,
    ),
    numeric(
      t`$\int_0^1 \frac{3x + 1}{(x + 1)(x + 2)}\,dx$ (ទសភាគ ៣ ខ្ទង់)?`,
      0.641,
      t`$5\ln 3 - 7\ln 2$។`,
      { tolerance: 0.002 },
    ),
    numeric(
      t`$\int_2^3 \frac{dx}{x^2 - 1}$ (ទសភាគ ៣ ខ្ទង់)?`,
      0.203,
      t`$\frac{1}{2}\ln\frac{3}{2}$។`,
      { tolerance: 0.001 },
    ),
    numeric(
      t`$\int_2^3 \frac{x^2}{x - 1}\,dx$ (ទសភាគ ២ ខ្ទង់)?`,
      4.19,
      t`$\frac{7}{2} + \ln 2$។`,
      { tolerance: 0.01 },
    ),
    numeric(
      t`$\int_0^1 \frac{x + 3}{(x + 1)^2}\,dx$ (ទសភាគ ៣ ខ្ទង់)?`,
      1.693,
      t`$1 + \ln 2$។`,
      { tolerance: 0.001 },
    ),
    trueFalse(
      t`$\int \frac{dx}{(x + 1)^2} = 2\ln|x + 1| + C$។`,
      false,
      t`$= -\frac{1}{x + 1} + C$។`,
    ),
    numeric(
      t`$\int_0^1 \frac{dx}{x^2 + 2x + 2}$ (ទសភាគ ៣ ខ្ទង់)?`,
      0.322,
      t`$\arctan 2 - \frac{\pi}{4}$។`,
      { tolerance: 0.001 },
    ),
    mc(
      t`មុនបំបែក $\frac{x^3 + 1}{x^2 - 1}$ គេត្រូវ៖`,
      [
        ['ចែកពហុធា', true],
        ['ជំនួស x = 1 ភ្លាម', false],
        ['ប្ដូរអថេរ u = x²', false],
        ['ធ្វើអាំងតេក្រាលដោយផ្នែក', false],
      ],
      'ដឺក្រេភាគយក 3 ≥ 2។',
    ),
    fillBlank(
      t`$\frac{5x - 1}{(x - 2)(x + 1)} = \frac{\square}{x - 2} + \frac{2}{x + 1}$។ បំពេញ៖ ______`,
      ['3'],
      t`ជំនួស $x = 2$: $9 = 3A$។`,
    ),
  ],
});
