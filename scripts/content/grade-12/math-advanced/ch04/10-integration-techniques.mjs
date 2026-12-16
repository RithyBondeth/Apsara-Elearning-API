// ជំពូក៤ (បំពេញបន្ថែម) — ប្ដូរអថេរក្នុងអាំងតេក្រាលកំណត់ (ត្រូវការសម្រាប់លំហាត់ជំពូក ទំព័រ ៨៩–៩០)
import { fillBlank, graph, lesson, mc, numeric, trueFalse } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'បច្ចេកទេសអាំងតេក្រាល៖ ប្ដូរអថេរ និងរូបមន្តត្រីកោណមាត្រ',
  slug: 'adv-integration-techniques',
  minutes: 55,
  pages: '៨៩–៩០ (លំហាត់ជំពូក) — ជាការបំពេញបន្ថែមលើព្រីមីទីវដែលបានរៀន',
  objectives: [
    t`ប្ដូរអថេរ $u = u(x)$ ក្នុងអាំងតេក្រាលកំណត់ ហើយប្ដូរព្រំតាមនោះ (មិនបាច់ត្រឡប់ទៅ $x$ វិញ)។`,
    t`ស្គាល់ទម្រង់ $\int f(u)\,u'\,dx$ ដូចជា $\frac{u'}{u}$, $u'e^{u}$, $u'u^n$។`,
    t`ប្រើរូបមន្តបន្ថយស្វ័យគុណ និងការប្ដូរ $x = \sin\theta$ សម្រាប់អនុគមន៍ត្រីកោណមាត្រ។`,
  ],
  body: t`
## ១. ប្ដូរអថេរក្នុងអាំងតេក្រាលកំណត់

### រូបមន្ត៖ ប្ដូរអថេរ

បើ $u$ មានដេរីវេជាប់ ហើយ $f$ ជាប់៖

$$
\int_a^b f\big(u(x)\big)\,u'(x)\,dx = \int_{u(a)}^{u(b)} f(u)\,du
$$

**ជំហាន៖** (១) ជ្រើស $u$ (ជាធម្មតា «ផ្នែកខាងក្នុង»); (២) $du = u'(x)\,dx$; (៣) **ប្ដូរព្រំ** $x = a \mapsto u(a)$, $x = b \mapsto u(b)$; (៤) គណនាតាម $u$។

### ឧទាហរណ៍ ១

$\int_0^1 2x(x^2 + 1)^3\,dx$: $u = x^2 + 1$, $du = 2x\,dx$; $x: 0 \to 1$ ⟹ $u: 1 \to 2$៖

$$
\int_1^2 u^3\,du = \left[\frac{u^4}{4}\right]_1^2 = \frac{16 - 1}{4} = \frac{15}{4}
$$

### ឧទាហរណ៍ ២

$\int_0^{\pi/2} \sin x\cos^2 x\,dx$: $u = \cos x$, $du = -\sin x\,dx$; $u: 1 \to 0$៖

$$
\int_1^0 u^2(-du) = \int_0^1 u^2\,du = \frac{1}{3}
$$

### ឧទាហរណ៍ ៣៖ ទម្រង់ $\frac{u'}{u}$ និង $u'u$

$$
\int_0^1 \frac{x}{x^2 + 1}\,dx = \frac{1}{2}\Big[\ln(x^2 + 1)\Big]_0^1 = \frac{\ln 2}{2}, \qquad \int_1^e \frac{\ln x}{x}\,dx = \left[\frac{(\ln x)^2}{2}\right]_1^e = \frac{1}{2}
$$

### ឧទាហរណ៍ ៤៖ ប្ដូរអថេរដើម្បីលុបឫស

$\int_0^1 x\sqrt{1 - x}\,dx$: $u = 1 - x$ ⟹ $x = 1 - u$, $dx = -du$, $u: 1 \to 0$៖

$$
\int_0^1 (1 - u)\sqrt{u}\,du = \left[\frac{2}{3}u^{3/2} - \frac{2}{5}u^{5/2}\right]_0^1 = \frac{4}{15}
$$

## ២. អនុគមន៍ត្រីកោណមាត្រ

### រូបមន្ត៖ បន្ថយស្វ័យគុណ

$$
\sin^2 x = \frac{1 - \cos 2x}{2}, \qquad \cos^2 x = \frac{1 + \cos 2x}{2}, \qquad \sin x\cos x = \frac{\sin 2x}{2}
$$

- $\int_0^{\pi} \cos^2 x\,dx = \left[\frac{x}{2} + \frac{\sin 2x}{4}\right]_0^{\pi} = \frac{\pi}{2}$
- **ស្វ័យគុណសេស៖** $\int_0^{\pi/2} \cos^3 x\,dx = \int_0^{\pi/2} (1 - \sin^2 x)\cos x\,dx = \left[\sin x - \frac{\sin^3 x}{3}\right]_0^{\pi/2} = \frac{2}{3}$

### ឧទាហរណ៍ ៥៖ ផ្ទៃមួយភាគបួនរង្វង់

$\int_0^1 \sqrt{1 - x^2}\,dx$: $x = \sin\theta$, $dx = \cos\theta\,d\theta$, $\theta: 0 \to \frac{\pi}{2}$, $\sqrt{1 - \sin^2\theta} = \cos\theta$៖

$$
\int_0^{\pi/2} \cos^2\theta\,d\theta = \frac{\pi}{4}
$$

ស្របនឹងផ្ទៃមួយភាគបួននៃរង្វង់កាំ $1$ ✓

${graph({
  xRange: [-0.3, 1.4],
  yRange: [-0.2, 1.3],
  functions: [{ fn: 'sqrt(1 - x^2)', color: 'violet', label: 'y = √(1 − x²)' }],
  areas: [{ fn: 'sqrt(1 - x^2)', from: 0, to: 1, color: 'cyan' }],
  caption: '∫₀¹ √(1 − x²) dx = π/4៖ ផ្ទៃមួយភាគបួនរង្វង់ឯកតា',
})}

### កំហុសដែលជួបញឹកញាប់

- ប្ដូរអថេរ ប៉ុន្តែ **មិនប្ដូរព្រំ** ⟹ គណនា $\int_0^1 u^3\,du$ ជំនួស $\int_1^2 u^3\,du$។
- ភ្លេច $du = u'\,dx$ (ឧ. ភ្លេចកត្តា $\frac{1}{2}$ ក្នុង $\int \frac{x}{x^2 + 1}$)។
`,
  practice: [
    [t`គណនា $\int_0^2 x e^{x^2}\,dx$។`, t`$u = x^2$: $\frac{1}{2}\int_0^4 e^u\,du = \frac{e^4 - 1}{2}$។`],
    [t`គណនា $\int_0^{\pi/4} \tan x\,dx$។`, t`$\int \frac{\sin x}{\cos x} = -\ln|\cos x|$ ⟹ $-\ln\frac{\sqrt{2}}{2} = \frac{\ln 2}{2}$។`],
    [t`គណនា $\int_1^2 \frac{dx}{(2x - 1)^2}$។`, t`$u = 2x - 1$: $\frac{1}{2}\int_1^3 u^{-2}\,du = \frac{1}{2}\left(1 - \frac{1}{3}\right) = \frac{1}{3}$។`],
    [t`គណនា $\int_0^{\pi/2} \sin^2 x\,dx$។`, t`$\left[\frac{x}{2} - \frac{\sin 2x}{4}\right]_0^{\pi/2} = \frac{\pi}{4}$។`],
    [t`គណនា $\int_0^3 \frac{x}{\sqrt{x + 1}}\,dx$។`, t`$u = x + 1$: $\int_1^4 \frac{u - 1}{\sqrt{u}}\,du = \left[\frac{2}{3}u^{3/2} - 2u^{1/2}\right]_1^4 = \left(\frac{16}{3} - 4\right) - \left(\frac{2}{3} - 2\right) = \frac{8}{3}$។`],
    [t`គណនា $\int_0^{2} \sqrt{4 - x^2}\,dx$។`, t`$x = 2\sin\theta$ ឬមើលរូប៖ មួយភាគបួនរង្វង់កាំ $2$ ⟹ $\pi$។`],
  ],
  keyPoints: [
    t`$\int_a^b f(u(x))u'(x)\,dx = \int_{u(a)}^{u(b)} f(u)\,du$ — ប្ដូរព្រំជាមួយ។`,
    t`$\int \frac{u'}{u} = \ln|u|$, $\int u'e^u = e^u$, $\int u'u^n = \frac{u^{n+1}}{n + 1}$។`,
    t`$\sin^2$, $\cos^2$ ⟹ រូបមន្តមុំទ្វេ; ស្វ័យគុណសេស ⟹ ទាញកត្តាមួយ ហើយប្រើ $\sin^2 + \cos^2 = 1$។`,
    t`$\sqrt{a^2 - x^2}$ ⟹ $x = a\sin\theta$។`,
  ],
  questions: [
    numeric(
      t`$\int_0^1 2x(x^2 + 1)^3\,dx$ (ទសភាគ)?`,
      3.75,
      t`$\int_1^2 u^3\,du = \frac{15}{4}$។`,
    ),
    mc(
      t`ប្ដូរ $u = x^2 + 1$ ក្នុង $\int_0^1 \dots\,dx$ ព្រំថ្មីគឺ៖`,
      [
        ['1 ដល់ 2', true],
        ['0 ដល់ 1', false],
        ['0 ដល់ 2', false],
        ['1 ដល់ 1', false],
      ],
      'x = 0 ⟹ u = 1; x = 1 ⟹ u = 2។',
    ),
    numeric(
      t`$\int_0^{\pi/2} \sin x\cos^2 x\,dx$ (ទសភាគ ៣ ខ្ទង់)?`,
      0.333,
      t`$\frac{1}{3}$។`,
      { tolerance: 0.001 },
    ),
    numeric(
      t`$\int_0^1 \frac{x}{x^2 + 1}\,dx$ (ទសភាគ ៣ ខ្ទង់)?`,
      0.347,
      t`$\frac{\ln 2}{2}$។`,
      { tolerance: 0.001 },
    ),
    numeric(
      t`$\int_1^e \frac{\ln x}{x}\,dx$?`,
      0.5,
      t`$\frac{(\ln e)^2}{2}$។`,
    ),
    numeric(
      t`$\int_0^1 x\sqrt{1 - x}\,dx$ (ទសភាគ ៣ ខ្ទង់)?`,
      0.267,
      t`$\frac{4}{15}$។`,
      { tolerance: 0.001 },
    ),
    mc(
      t`$\cos^2 x$ ស្មើ៖`,
      [
        [t`$\frac{1 + \cos 2x}{2}$`, true],
        [t`$\frac{1 - \cos 2x}{2}$`, false],
        [t`$1 + \sin^2 x$`, false],
        [t`$2\cos x$`, false],
      ],
      'រូបមន្តមុំទ្វេ។',
    ),
    numeric(
      t`$\int_0^{\pi/2} \cos^3 x\,dx$ (ទសភាគ ៣ ខ្ទង់)?`,
      0.667,
      t`$1 - \frac{1}{3}$។`,
      { tolerance: 0.001 },
    ),
    trueFalse(
      t`$\int_0^1 \sqrt{1 - x^2}\,dx = \frac{\pi}{4}$។`,
      true,
      'ផ្ទៃមួយភាគបួនរង្វង់ឯកតា។',
    ),
    fillBlank(
      t`$\int_0^{\pi/4} \tan x\,dx = \frac{\ln \square}{2}$។ បំពេញ៖ ______`,
      ['2'],
      t`$-\ln\cos\frac{\pi}{4} = \frac{\ln 2}{2}$។`,
    ),
  ],
});
