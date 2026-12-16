// ជំពូក៤ មេរៀនទី១ — និយមន័យអាំងតេក្រាលកំណត់ និងលក្ខណៈ (សៀវភៅ ទំព័រ ៦៧–៦៩)
import { fillBlank, graph, lesson, mc, numeric, trueFalse } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'អាំងតេក្រាលកំណត់៖ និយមន័យ និងលក្ខណៈ',
  slug: 'adv-definite-integral-properties',
  minutes: 55,
  pages: '៦៧–៦៩',
  objectives: [
    t`យល់ថាហេតុអ្វីអនុគមន៍ផ្ទៃ $S(x)$ មានដេរីវេ $S'(x) = f(x)$ ហើយទាញបាន $\int_a^b f(x)\,dx = F(b) - F(a)$។`,
    'ប្រើលក្ខណៈលីនេអ៊ែរ ទំនាក់ទំនងស្ហាល (Chasles) និងវិសមភាព ដើម្បីគណនា ឬប៉ាន់ស្មានអាំងតេក្រាល។',
    'ប្រើភាពគូ/សេស ដើម្បីសម្រួលអាំងតេក្រាលលើចន្លោះឆ្លុះ [−a, a]។',
  ],
  body: t`
## ១. ពីផ្ទៃក្រឡា ទៅព្រីមីទីវ

តាង $S(x)$ ជាផ្ទៃក្រោមក្រាប $f$ (ជាប់ វិជ្ជមាន) ពី $a$ ដល់ $x$។ ពេល $x$ កើន $\Delta x$ ផ្ទៃបន្ថែម $\Delta S$ ស្ថិតនៅចន្លោះចតុកោណកែងក្នុង និងក្រៅ (បើ $f$ កើនលើ $[x, x + \Delta x]$)៖

$$
f(x)\,\Delta x \le \Delta S \le f(x + \Delta x)\,\Delta x \quad \Longrightarrow \quad f(x) \le \frac{\Delta S}{\Delta x} \le f(x + \Delta x)
$$

ពេល $\Delta x \to 0$ ដោយ $f$ ជាប់ ⟹ $S'(x) = f(x)$។ ដូច្នេះ $S$ ជា **ព្រីមីទីវ** មួយនៃ $f$៖ $S(x) = F(x) + c$។ ដោយ $S(a) = 0$ ⟹ $c = -F(a)$ ហើយផ្ទៃពី $a$ ដល់ $b$ គឺ $S(b) = F(b) - F(a)$។

### និយមន័យ៖ អាំងតេក្រាលកំណត់

$f$ ជាប់លើ $[a, b]$ ហើយ $F$ ជាព្រីមីទីវមួយនៃ $f$៖

$$
\int_a^b f(x)\,dx = \Big[F(x)\Big]_a^b = F(b) - F(a)
$$

$a$, $b$ ជា **ព្រំកំណត់** (ក្រោម/លើ), $x$ ជាអថេរ «ស្ងាត់» ($\int_a^b f(t)\,dt$ ដូចគ្នា)។ លទ្ធផលមិនអាស្រ័យលើព្រីមីទីវដែលយក (ថេរ $c$ សម្រួលគ្នាចេញ)។

### ឧទាហរណ៍ ១

$$
\int_1^2 x^3\,dx = \left[\frac{x^4}{4}\right]_1^2 = 4 - \frac{1}{4} = \frac{15}{4}, \qquad \int_0^{\pi} \sin x\,dx = \Big[-\cos x\Big]_0^{\pi} = 1 + 1 = 2
$$

$$
\int_1^{e^2} \frac{dx}{x} = \Big[\ln x\Big]_1^{e^2} = 2, \qquad \int_0^{\ln 3} e^{x}\,dx = \Big[e^x\Big]_0^{\ln 3} = 3 - 1 = 2
$$

## ២. លក្ខណៈ

### រូបមន្ត៖ លក្ខណៈពិជគណិត

1. $\int_a^a f(x)\,dx = 0$ និង $\int_b^a f(x)\,dx = -\int_a^b f(x)\,dx$
2. **លីនេអ៊ែរ៖** $\int_a^b \big(\alpha f(x) + \beta g(x)\big)dx = \alpha\int_a^b f(x)\,dx + \beta\int_a^b g(x)\,dx$
3. **ស្ហាល (Chasles)៖** $\int_a^b f(x)\,dx = \int_a^c f(x)\,dx + \int_c^b f(x)\,dx$

### រូបមន្ត៖ លក្ខណៈលំដាប់ ($a \le b$)

4. **វិជ្ជមាន៖** $f \ge 0$ លើ $[a, b]$ ⟹ $\int_a^b f(x)\,dx \ge 0$
5. **ប្រៀបធៀប៖** $f \le g$ ⟹ $\int_a^b f(x)\,dx \le \int_a^b g(x)\,dx$
6. **ព្រំដែន៖** $m \le f(x) \le M$ ⟹ $m(b - a) \le \int_a^b f(x)\,dx \le M(b - a)$

### ឧទាហរណ៍ ២៖ Chasles ជាមួយតម្លៃដាច់ខាត

$\int_0^3 |x - 1|\,dx$៖ បំបែកត្រង់ $x = 1$ ដែល $x - 1$ ប្ដូរសញ្ញា៖

$$
\int_0^1 (1 - x)\,dx + \int_1^3 (x - 1)\,dx = \frac{1}{2} + 2 = \frac{5}{2}
$$

${graph({
  xRange: [-0.5, 3.5],
  yRange: [-0.5, 2.5],
  functions: [{ fn: 'abs(x - 1)', color: 'violet', label: 'y = |x − 1|' }],
  areas: [
    { fn: 'abs(x - 1)', from: 0, to: 1, color: 'cyan' },
    { fn: 'abs(x - 1)', from: 1, to: 3, color: 'amber' },
  ],
  caption: 'ត្រីកោណពីរ៖ 1/2 + 2 = 5/2',
})}

### ឧទាហរណ៍ ៣៖ ប៉ាន់ស្មានដោយព្រំដែន

លើ $[0, 1]$: $1 \le 1 + x^4 \le 2$ ⟹ $1 \le \int_0^1 \sqrt{1 + x^4}\,dx \le \sqrt{2}$ — ទោះមិនអាចរកព្រីមីទីវបានក៏ដោយ!

## ៣. ភាពគូ/សេស

### ចំណុចសំខាន់៖ ចន្លោះឆ្លុះ

- $f$ **សេស** ⟹ $\int_{-a}^{a} f(x)\,dx = 0$ (ផ្ទៃខាងលើ និងខាងក្រោមលុបគ្នា)
- $f$ **គូ** ⟹ $\int_{-a}^{a} f(x)\,dx = 2\int_0^{a} f(x)\,dx$

**ឧ.** $\int_{-2}^{2} (x^3 + x^2)\,dx = 0 + 2\int_0^2 x^2\,dx = 2 \cdot \frac{8}{3} = \frac{16}{3}$។

### កំហុសដែលជួបញឹកញាប់

- អាំងតេក្រាលកំណត់ **មិនតែងតែ** ជាផ្ទៃក្រឡាទេ៖ $\int_0^{2\pi} \sin x\,dx = 0$ ប៉ុន្តែផ្ទៃពិតស្មើ $4$។
- ភ្លេចដកតម្លៃព្រំក្រោម៖ $\left[\frac{x^2}{2}\right]_1^3 = \frac{9}{2} - \frac{1}{2} = 4$ មិនមែន $\frac{9}{2}$ ទេ។
`,
  practice: [
    [t`គណនា $\int_0^2 (3x^2 - 2x + 1)\,dx$។`, t`$\left[x^3 - x^2 + x\right]_0^2 = 8 - 4 + 2 = 6$។`],
    [t`គណនា $\int_1^4 \frac{2}{\sqrt{x}}\,dx$។`, t`$\left[4\sqrt{x}\right]_1^4 = 8 - 4 = 4$។`],
    [t`ដឹងថា $\int_0^5 f = 7$ និង $\int_0^2 f = 3$។ រក $\int_2^5 f$ និង $\int_5^2 f$។`, t`Chasles: $7 - 3 = 4$; ហើយ $\int_5^2 f = -4$។`],
    [t`គណនា $\int_{-1}^{1} (x^5 - 3x^3 + 4)\,dx$។`, t`ផ្នែកសេសលុបគ្នា ⟹ $2\int_0^1 4\,dx = 8$។`],
    [t`គណនា $\int_0^{\pi} |\cos x|\,dx$។`, t`$\int_0^{\pi/2}\cos x\,dx - \int_{\pi/2}^{\pi}\cos x\,dx = 1 + 1 = 2$។`],
    [t`បង្ហាញថា $\frac{1}{2} \le \int_0^1 \frac{dx}{1 + x^2} \le 1$។`, t`លើ $[0, 1]$: $\frac{1}{2} \le \frac{1}{1 + x^2} \le 1$ ហើយ $b - a = 1$ (តម្លៃពិត $\frac{\pi}{4} \approx 0.785$)។`],
  ],
  keyPoints: [
    t`$\int_a^b f(x)\,dx = F(b) - F(a)$ ដែល $F' = f$។`,
    'លីនេអ៊ែរ + Chasles ⟹ បំបែកអាំងតេក្រាលតាមចន្លោះ ឬតាមតួ។',
    t`$m \le f \le M$ ⟹ $m(b - a) \le \int_a^b f \le M(b - a)$។`,
    t`សេស៖ $\int_{-a}^{a} f = 0$; គូ៖ $\int_{-a}^{a} f = 2\int_0^a f$។`,
  ],
  questions: [
    numeric(
      t`គណនា $\int_1^2 x^3\,dx$ (ទសភាគ)។`,
      3.75,
      t`$\frac{16 - 1}{4}$។`,
    ),
    numeric(
      t`គណនា $\int_0^{\pi} \sin x\,dx$។`,
      2,
      t`$[-\cos x]_0^{\pi} = 1 - (-1)$។`,
    ),
    numeric(
      t`គណនា $\int_1^{e^2} \frac{dx}{x}$។`,
      2,
      t`$\ln e^2 - \ln 1$។`,
    ),
    mc(
      t`$\int_5^2 f(x)\,dx$ ស្មើ៖`,
      [
        [t`$-\int_2^5 f(x)\,dx$`, true],
        [t`$\int_2^5 f(x)\,dx$`, false],
        [t`$0$`, false],
        [t`$\int_2^5 -f(-x)\,dx$`, false],
      ],
      'ប្ដូរព្រំ ⟹ ប្ដូរសញ្ញា។',
    ),
    numeric(
      t`$\int_0^5 f = 7$ និង $\int_0^2 f = 3$។ រក $\int_2^5 f$។`,
      4,
      'Chasles។',
    ),
    numeric(
      t`គណនា $\int_0^3 |x - 1|\,dx$ (ទសភាគ)។`,
      2.5,
      t`$\frac{1}{2} + 2$។`,
    ),
    numeric(
      t`គណនា $\int_{-2}^{2} (x^3 + x^2)\,dx$ (ទសភាគ ៣ ខ្ទង់)។`,
      5.333,
      t`$\frac{16}{3}$។`,
      { tolerance: 0.001 },
    ),
    trueFalse(
      t`$\int_0^{2\pi} \sin x\,dx$ ស្មើផ្ទៃក្រឡារវាងក្រាប $\sin$ និងអ័ក្ស $x$ លើ $[0, 2\pi]$។`,
      false,
      'អាំងតេក្រាល = 0 តែផ្ទៃ = 4 (ផ្នែកក្រោមអ័ក្សរាប់ជាអវិជ្ជមាន)។',
    ),
    mc(
      t`បើ $1 \le f(x) \le 3$ លើ $[2, 6]$ នោះ $\int_2^6 f$ ស្ថិតក្នុង៖`,
      [
        [t`$[4, 12]$`, true],
        [t`$[1, 3]$`, false],
        [t`$[2, 18]$`, false],
        [t`$[0, 12]$`, false],
      ],
      t`$m(b - a) = 4$, $M(b - a) = 12$។`,
    ),
    fillBlank(
      t`$f$ សេស ⟹ $\int_{-a}^{a} f(x)\,dx = $ ______`,
      ['0'],
      'ផ្ទៃឆ្លុះលុបគ្នា។',
    ),
  ],
});
