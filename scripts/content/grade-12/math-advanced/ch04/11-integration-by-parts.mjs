// ជំពូក៤ (បំពេញបន្ថែម) — អាំងតេក្រាលដោយផ្នែក (ត្រូវការសម្រាប់លំហាត់ជំពូក ទំព័រ ៨៩–៩០)
import { fillBlank, graph, lesson, mc, numeric, trueFalse } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'អាំងតេក្រាលដោយផ្នែក',
  slug: 'adv-integration-by-parts',
  minutes: 55,
  pages: '៨៩–៩០ (លំហាត់ជំពូក) — ជាការបំពេញបន្ថែម',
  objectives: [
    t`ទាញរករូបមន្ត $\int_a^b u\,v'\,dx = \Big[uv\Big]_a^b - \int_a^b u'\,v\,dx$ ពីដេរីវេនៃផលគុណ។`,
    'ជ្រើសរើស u និង v′ ឱ្យត្រឹមត្រូវ (លំដាប់ LIATE)។',
    'អនុវត្តពីរដង និងករណី «វិលត្រឡប់» ដូចជា e^x sin x។',
  ],
  body: t`
## ១. រូបមន្ត

ពី $(uv)' = u'v + uv'$ ធ្វើអាំងតេក្រាលពី $a$ ដល់ $b$៖ $\Big[uv\Big]_a^b = \int_a^b u'v\,dx + \int_a^b uv'\,dx$។

### រូបមន្ត៖ អាំងតេក្រាលដោយផ្នែក

$$
\int_a^b u(x)\,v'(x)\,dx = \Big[u(x)\,v(x)\Big]_a^b - \int_a^b u'(x)\,v(x)\,dx
$$

**គោលការណ៍៖** ជ្រើស $u$ ដែល **ដេរីវេធ្វើឱ្យសាមញ្ញ** និង $v'$ ដែល **រកព្រីមីទីវបានងាយ**។

### ចំណុចសំខាន់៖ លំដាប់ LIATE សម្រាប់ជ្រើស $u$

**L**ogarithm ($\ln x$) → **I**nverse trig ($\arctan x$) → **A**lgebraic ($x^n$) → **T**rig ($\sin$, $\cos$) → **E**xponential ($e^x$)

អ្វីដែលមកមុនក្នុងបញ្ជី ⟹ យកជា $u$។

## ២. ឧទាហរណ៍មូលដ្ឋាន

### ឧទាហរណ៍ ១៖ $\int_0^1 xe^x\,dx$

$u = x$, $v' = e^x$ ⟹ $u' = 1$, $v = e^x$៖

$$
\int_0^1 xe^x\,dx = \Big[xe^x\Big]_0^1 - \int_0^1 e^x\,dx = e - (e - 1) = 1
$$

### ឧទាហរណ៍ ២៖ $\int_0^{\pi} x\sin x\,dx$

$u = x$, $v' = \sin x$ ⟹ $v = -\cos x$៖

$$
\Big[-x\cos x\Big]_0^{\pi} + \int_0^{\pi}\cos x\,dx = \pi + 0 = \pi
$$

### ឧទាហរណ៍ ៣៖ $\int_1^e \ln x\,dx$ (ល្បិច $v' = 1$)

$u = \ln x$, $v' = 1$ ⟹ $u' = \frac{1}{x}$, $v = x$៖

$$
\Big[x\ln x\Big]_1^e - \int_1^e 1\,dx = e - (e - 1) = 1
$$

ដូច្នេះព្រីមីទីវនៃ $\ln x$ គឺ $x\ln x - x$។

${graph({
  xRange: [-0.2, 3.2],
  yRange: [-0.6, 1.4],
  functions: [{ fn: 'ln(x)', color: 'violet', label: 'y = ln x' }],
  areas: [{ fn: 'ln(x)', from: 1, to: Math.E, color: 'cyan' }],
  points: [{ x: Math.E, y: 1, label: '(e, 1)', color: 'rose' }],
  caption: 'ផ្ទៃក្រោម ln x ពី 1 ដល់ e ស្មើ 1 ពិតប្រាកដ',
})}

### ឧទាហរណ៍ ៤៖ $\int_1^e x\ln x\,dx$

$u = \ln x$ (L មុន A), $v' = x$ ⟹ $v = \frac{x^2}{2}$៖

$$
\left[\frac{x^2}{2}\ln x\right]_1^e - \int_1^e \frac{x}{2}\,dx = \frac{e^2}{2} - \frac{e^2 - 1}{4} = \frac{e^2 + 1}{4}
$$

## ៣. ធ្វើពីរដង និងវិលត្រឡប់

### ឧទាហរណ៍ ៥៖ $\int_0^1 x^2e^x\,dx$

លើកទី១៖ $u = x^2$ ⟹ $\Big[x^2e^x\Big]_0^1 - 2\int_0^1 xe^x\,dx = e - 2 \cdot 1 = e - 2$ (ប្រើឧទាហរណ៍ ១)។

### ឧទាហរណ៍ ៦៖ $I = \int_0^{\pi} e^x\sin x\,dx$

ពីរដង (យក $u$ ជាអនុគមន៍ត្រីកោណមាត្រទាំងពីរលើក)៖

$$
I = \Big[e^x\sin x\Big]_0^{\pi} - \int_0^{\pi} e^x\cos x\,dx = -\left(\Big[e^x\cos x\Big]_0^{\pi} + \int_0^{\pi} e^x\sin x\,dx\right) = -\left(-e^{\pi} - 1 + I\right)
$$

⟹ $2I = e^{\pi} + 1$ ⟹ $I = \frac{e^{\pi} + 1}{2} \approx 12.07$។

### កំហុសដែលជួបញឹកញាប់

- ជ្រើស $u = e^x$, $v' = x$ ⟹ អាំងតេក្រាលថ្មី $\int \frac{x^2}{2}e^x$ ពិបាកជាងមុន!
- ភ្លេចគណនា $\Big[uv\Big]_a^b$ ត្រង់ព្រំទាំងពីរ។
- ក្នុងករណីវិលត្រឡប់ ប្ដូរការជ្រើស $u$ នៅលើកទីពីរ ⟹ ត្រឡប់ទៅ $0 = 0$។
`,
  practice: [
    [t`គណនា $\int_0^{\pi/2} x\cos x\,dx$។`, t`$\Big[x\sin x\Big]_0^{\pi/2} - \int_0^{\pi/2}\sin x\,dx = \frac{\pi}{2} - 1$។`],
    [t`គណនា $\int_0^1 xe^{-x}\,dx$។`, t`$\Big[-xe^{-x}\Big]_0^1 + \int_0^1 e^{-x}\,dx = -\frac{1}{e} + 1 - \frac{1}{e} = 1 - \frac{2}{e}$។`],
    [t`គណនា $\int_1^{e} \frac{\ln x}{x^2}\,dx$។`, t`$u = \ln x$, $v = -\frac{1}{x}$: $\left[-\frac{\ln x}{x}\right]_1^e + \int_1^e \frac{dx}{x^2} = -\frac{1}{e} + 1 - \frac{1}{e} = 1 - \frac{2}{e}$។`],
    [t`គណនា $\int_0^1 \arctan x\,dx$។`, t`$u = \arctan x$, $v = x$: $\frac{\pi}{4} - \frac{1}{2}\Big[\ln(1 + x^2)\Big]_0^1 = \frac{\pi}{4} - \frac{\ln 2}{2}$។`],
    [t`គណនា $\int_0^{\pi} x^2\sin x\,dx$។`, t`$\Big[-x^2\cos x\Big]_0^{\pi} + 2\int_0^{\pi}x\cos x\,dx = \pi^2 + 2(-2) = \pi^2 - 4$។`],
    [t`គណនា $\int_1^{e} (\ln x)^2\,dx$។`, t`$\Big[x(\ln x)^2\Big]_1^e - 2\int_1^e \ln x\,dx = e - 2$។`],
  ],
  keyPoints: [
    t`$\int_a^b uv' = \Big[uv\Big]_a^b - \int_a^b u'v$។`,
    'ជ្រើស u តាម LIATE៖ ln → arctan → xⁿ → sin/cos → eˣ។',
    t`$\int \ln x\,dx = x\ln x - x + C$ (ល្បិច $v' = 1$)។`,
    'eˣ sin x ⟹ ធ្វើពីរដង ហើយដោះស្រាយសមីការរក I។',
  ],
  questions: [
    numeric(
      t`$\int_0^1 xe^x\,dx$?`,
      1,
      t`$e - (e - 1)$។`,
    ),
    numeric(
      t`$\int_0^{\pi} x\sin x\,dx$ (ទសភាគ ៣ ខ្ទង់)?`,
      3.142,
      t`$\pi$។`,
      { tolerance: 0.001 },
    ),
    numeric(
      t`$\int_1^e \ln x\,dx$?`,
      1,
      t`$\Big[x\ln x - x\Big]_1^e = 0 - (-1)$។`,
    ),
    mc(
      t`ក្នុង $\int x\ln x\,dx$ គួរជ្រើស $u$ ជា៖`,
      [
        [t`$\ln x$`, true],
        [t`$x$`, false],
        [t`$x\ln x$`, false],
        [t`$1$`, false],
      ],
      'L មកមុន A ក្នុង LIATE។',
    ),
    numeric(
      t`$\int_1^e x\ln x\,dx$ (ទសភាគ ៣ ខ្ទង់)?`,
      2.097,
      t`$\frac{e^2 + 1}{4} \approx 2.0973$។`,
      { tolerance: 0.002 },
    ),
    numeric(
      t`$\int_0^1 x^2e^x\,dx$ (ទសភាគ ៣ ខ្ទង់)?`,
      0.718,
      t`$e - 2$។`,
      { tolerance: 0.001 },
    ),
    numeric(
      t`$\int_0^{\pi} e^x\sin x\,dx$ (ទសភាគ ២ ខ្ទង់)?`,
      12.07,
      t`$\frac{e^{\pi} + 1}{2}$។`,
      { tolerance: 0.02 },
    ),
    trueFalse(
      t`ព្រីមីទីវនៃ $\ln x$ គឺ $\frac{1}{x}$។`,
      false,
      t`$\frac{1}{x}$ ជាដេរីវេ; ព្រីមីទីវគឺ $x\ln x - x$។`,
    ),
    numeric(
      t`$\int_0^{\pi/2} x\cos x\,dx$ (ទសភាគ ៣ ខ្ទង់)?`,
      0.571,
      t`$\frac{\pi}{2} - 1$។`,
      { tolerance: 0.001 },
    ),
    fillBlank(
      t`$\int_a^b uv'\,dx = \Big[uv\Big]_a^b - \int_a^b \square\,dx$។ បំពេញ (សរសេរ u'v)៖ ______`,
      ["u'v", 'u′v', "v u'"],
      'ផ្ទេរដេរីវេទៅ u។',
    ),
  ],
});
