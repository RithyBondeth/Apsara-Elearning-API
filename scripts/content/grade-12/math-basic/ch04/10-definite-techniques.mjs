// ជំពូក៤ មេរៀនទី២ — អាំងតេក្រាលកំណត់ដោយប្ដូរអថេរ និងដោយផ្នែក (សៀវភៅ ទំព័រ ១៣៦–១៣៨)
import { lesson, mc, numeric, trueFalse, fillBlank } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'អាំងតេក្រាលកំណត់ដោយប្ដូរអថេរ និងដោយផ្នែក',
  slug: 'basic-definite-integral-techniques',
  minutes: 55,
  pages: '១៣៦–១៣៨',
  objectives: [
    t`ប្ដូរអថេរ $u = g(x)$ ក្នុងអាំងតេក្រាលកំណត់ ហើយប្ដូរព្រំដែនទៅ $g(a)$, $g(b)$។`,
    t`អនុវត្តរូបមន្ត $\int_a^b f g'\,dx = \left[fg\right]_a^b - \int_a^b g f'\,dx$។`,
    'ជ្រើសវិធីសាស្ត្រត្រឹមត្រូវតាមទម្រង់អនុគមន៍។',
  ],
  body: t`
## ១. ប្ដូរអថេរ

### រូបមន្ត៖ ប្ដូរអថេរក្នុងអាំងតេក្រាលកំណត់

បើ $u = g(x)$ មានដេរីវេជាប់លើ $[a, b]$ នោះ

$$
\int_a^b f(g(x))\,g'(x)\,dx = \int_{g(a)}^{g(b)} f(u)\,du
$$

**ហេតុផល៖** បើ $F' = f$ នោះអង្គទាំងពីរស្មើ $F(g(b)) - F(g(a))$។

### ចំណុចសំខាន់៖ ប្ដូរព្រំដែនជាមួយ

ពេលប្ដូរពី $x$ ទៅ $u$ ត្រូវប្ដូរព្រំដែនដែរ។ បន្ទាប់មកមិនបាច់ជំនួស $u$ ត្រឡប់ទៅ $x$ វិញទេ។

### ឧទាហរណ៍ ១

$\int_0^1 x^2(x^3 + 1)^3\,dx$។ តាង $u = x^3 + 1$, $du = 3x^2\,dx$; $x = 0 \to u = 1$, $x = 1 \to u = 2$:

$$
\int_1^2 u^3 \cdot \frac{du}{3} = \frac{1}{3}\left[\frac{u^4}{4}\right]_1^2 = \frac{1}{12}(16 - 1) = \frac{5}{4}
$$

### ឧទាហរណ៍ ២

$\int_0^2 \frac{x}{\sqrt{x^2 + 5}}\,dx$។ $u = x^2 + 5$: $u$ ពី $5$ ដល់ $9$:

$$
\frac{1}{2}\int_5^9 u^{-1/2}\,du = \left[\sqrt{u}\right]_5^9 = 3 - \sqrt{5}
$$

### ឧទាហរណ៍ ៣៖ ត្រីកោណមាត្រ

$\int_0^{\pi/2} \sin^3 x\cos x\,dx$។ $u = \sin x$: $u$ ពី $0$ ដល់ $1$ ⟹ $\int_0^1 u^3 du = \frac{1}{4}$។

### ឧទាហរណ៍ ៤៖ លោការីត

$\int_1^{e^2} \frac{\ln x}{x}\,dx$។ $u = \ln x$: $u$ ពី $0$ ដល់ $2$ ⟹ $\int_0^2 u\,du = \left[\frac{u^2}{2}\right]_0^2 = 2$។

## ២. ដោយផ្នែក

### រូបមន្ត៖ ដោយផ្នែកក្នុងអាំងតេក្រាលកំណត់

$$
\int_a^b f(x)\,g'(x)\,dx = \left[f(x)\,g(x)\right]_a^b - \int_a^b g(x)\,f'(x)\,dx
$$

### ឧទាហរណ៍ ៥

$\int_0^{\pi/2} x\sin x\,dx$។ $f = x$, $g = -\cos x$:

$$
\left[-x\cos x\right]_0^{\pi/2} + \int_0^{\pi/2}\cos x\,dx = (0 - 0) + \left[\sin x\right]_0^{\pi/2} = 1
$$

### ឧទាហរណ៍ ៦

$\int_1^e \ln x\,dx$។ $f = \ln x$, $g = x$:

$$
\left[x\ln x\right]_1^e - \int_1^e 1\,dx = (e - 0) - (e - 1) = 1
$$

### ឧទាហរណ៍ ៧

$\int_0^1 (x + 1)e^x\,dx = \left[(x + 1)e^x\right]_0^1 - \int_0^1 e^x\,dx = (2e - 1) - (e - 1) = e$។

## ៣. ជ្រើសវិធីណា?

| ទម្រង់ | វិធី |
| --- | --- |
| $f(g(x))\,g'(x)$ (មានដេរីវេផ្នែកខាងក្នុង) | ប្ដូរអថេរ |
| ពហុធា × $e^x$, $\sin$, $\cos$ | ដោយផ្នែក ($f$ = ពហុធា) |
| ពហុធា × $\ln x$ | ដោយផ្នែក ($f = \ln x$) |

### កំហុសដែលជួបញឹកញាប់

- ប្ដូរទៅ $u$ ប៉ុន្តែទុកព្រំដែន $x$ ដដែល។
- ភ្លេចគណនា $\left[fg\right]_a^b$ ត្រង់ព្រំដែនទាំងពីរ។
`,
  practice: [
    [t`គណនា $\int_1^3 \frac{2x}{x^2 + 1}\,dx$។`, t`$\left[\ln(x^2 + 1)\right]_1^3 = \ln 10 - \ln 2 = \ln 5$។`],
    [t`គណនា $\int_0^{\ln 2} e^x(e^x + 1)^2\,dx$។`, t`$u = e^x + 1$ ពី $2$ ដល់ $3$ ⟹ $\frac{27 - 8}{3} = \frac{19}{3}$។`],
    [t`គណនា $\int_0^{\pi} (x + 1)\cos x\,dx$។`, t`$\left[(x + 1)\sin x + \cos x\right]_0^{\pi} = (0 - 1) - (0 + 1) = -2$។`],
    [t`គណនា $\int_0^1 xe^{-x}\,dx$។`, t`$\left[-(x + 1)e^{-x}\right]_0^1 = 1 - \frac{2}{e}$។`],
  ],
  keyPoints: [
    t`ប្ដូរអថេរ៖ $\int_a^b f(g(x))g'(x)\,dx = \int_{g(a)}^{g(b)} f(u)\,du$។`,
    'ប្ដូរព្រំដែនជាមួយ — មិនបាច់ត្រឡប់ទៅ x។',
    t`ដោយផ្នែក៖ $\left[fg\right]_a^b - \int_a^b gf'$។`,
    'ពហុធា × exp/trig: f = ពហុធា; ពហុធា × ln: f = ln។',
  ],
  questions: [
    mc(
      t`ក្នុង $\int_0^1 x^2(x^3 + 1)^3 dx$ ជាមួយ $u = x^3 + 1$ ព្រំដែនថ្មីគឺ៖`,
      [
        [t`ពី $1$ ដល់ $2$`, true],
        [t`ពី $0$ ដល់ $1$`, false],
        [t`ពី $0$ ដល់ $2$`, false],
        [t`ពី $1$ ដល់ $4$`, false],
      ],
      t`$u(0) = 1$, $u(1) = 2$។`,
    ),
    numeric(t`$\int_0^1 x^2(x^3 + 1)^3 dx = ?$`, 1.25, t`$\frac{5}{4}$។`, { tolerance: 0.001 }),
    numeric(t`$\int_0^{\pi/2} \sin^3 x\cos x\,dx = ?$`, 0.25, t`$\int_0^1 u^3 du$។`, { tolerance: 0.001 }),
    numeric(t`$\int_1^{e^2} \frac{\ln x}{x}\,dx = ?$`, 2, t`$\int_0^2 u\,du$។`, { tolerance: 0 }),
    mc(
      t`$\int_0^{\pi/2} x\sin x\,dx$ ស្មើ៖`,
      [
        [t`$1$`, true],
        [t`$0$`, false],
        [t`$\frac{\pi}{2}$`, false],
        [t`$\frac{\pi}{2} - 1$`, false],
      ],
      'ដោយផ្នែក។',
    ),
    numeric(t`$\int_1^e \ln x\,dx = ?$`, 1, t`$e - (e - 1)$។`, { tolerance: 0 }),
    mc(
      t`$\int_0^1 (x + 1)e^x\,dx$ ស្មើ៖`,
      [
        [t`$e$`, true],
        [t`$2e - 1$`, false],
        [t`$e - 1$`, false],
        [t`$2e$`, false],
      ],
      t`$(2e - 1) - (e - 1)$។`,
    ),
    trueFalse('ពេលប្ដូរអថេរក្នុងអាំងតេក្រាលកំណត់ ត្រូវប្ដូរព្រំដែនដែរ។', true, 'ឬជំនួសត្រឡប់ទៅ x វិញ។'),
    numeric(t`$\int_0^2 \frac{x}{\sqrt{x^2 + 5}}\,dx = 3 - \sqrt{5} \approx ?$`, 0.764, t`$3 - 2.236$។`, { tolerance: 0.01 }),
    fillBlank(t`$\int_a^b fg'\,dx = \left[fg\right]_a^b - \int_a^b$ ______ $dx$`, ["gf'", "g f'", "g·f'", "f'g"], 'រូបមន្តដោយផ្នែក។'),
  ],
});
