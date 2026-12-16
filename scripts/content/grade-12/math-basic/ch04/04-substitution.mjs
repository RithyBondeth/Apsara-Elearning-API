// ជំពូក៤ មេរៀនទី១ — គណនាអាំងតេក្រាលមិនកំណត់ដោយប្ដូរអថេរ (សៀវភៅ ទំព័រ ១១៩–១២០)
import { lesson, mc, numeric, trueFalse, fillBlank } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'អាំងតេក្រាលដោយប្ដូរអថេរ (អថេរជំនួស)',
  slug: 'basic-integration-techniques',
  minutes: 55,
  pages: '១១៩–១២០',
  objectives: [
    t`ស្គាល់ទម្រង់ $f(u(x))\,u'(x)$ ក្នុងអនុគមន៍ក្រោមអាំងតេក្រាល។`,
    t`អនុវត្តជំហាន៖ តាង $t = u(x)$, $dt = u'(x)\,dx$, ធ្វើអាំងតេក្រាលតាម $t$, ជំនួស $t$ វិញ។`,
    t`ប្រើតារាងរូបមន្តទូទៅ $\int u^n u'$, $\int u'e^u$, $\int \frac{u'}{u}$, $\int \frac{u'}{\sqrt{u}}$, $\int u'\cos u$, $\int u'\sin u$។`,
  ],
  body: t`
## ១. គំនិត

វិធីប្ដូរអថេរ គឺរូបមន្តដេរីវេអនុគមន៍បណ្ដាក់អានបញ្ច្រាស៖ $\left(F(u(x))\right)' = F'(u(x))\,u'(x)$ ដូច្នេះ

$$
\int f(u(x))\,u'(x)\,dx = F(u(x)) + c \quad \text{where } F' = f
$$

### ចំណុចសំខាន់៖ ជំហាន

1. ជ្រើស $t = u(x)$ (ជាធម្មតា «ផ្នែកខាងក្នុង» ដែលដេរីវេរបស់វាក៏មាននៅក្រៅ)។
2. គណនា $dt = u'(x)\,dx$។
3. ជំនួស ឱ្យអាំងតេក្រាលនៅសល់តែ $t$។
4. ធ្វើអាំងតេក្រាល ហើយជំនួស $t = u(x)$ វិញ។

## ២. ឧទាហរណ៍

### ឧទាហរណ៍ ១

$\int (x^3 + 2)^4 \cdot 3x^2\,dx$។ តាង $t = x^3 + 2$, $dt = 3x^2 dx$:

$$
\int t^4\,dt = \frac{t^5}{5} + c = \frac{(x^3 + 2)^5}{5} + c
$$

### ឧទាហរណ៍ ២៖ កែមេគុណ

$\int x(x^2 - 1)^3 dx$។ តាង $t = x^2 - 1$, $dt = 2x\,dx$ ⟹ $x\,dx = \frac{1}{2}dt$:

$$
\frac{1}{2}\int t^3 dt = \frac{t^4}{8} + c = \frac{(x^2 - 1)^4}{8} + c
$$

### ឧទាហរណ៍ ៣៖ ត្រីកោណមាត្រ

$\int \sin^4 x\cos x\,dx$។ តាង $t = \sin x$, $dt = \cos x\,dx$ ⟹ $\int t^4 dt = \frac{\sin^5 x}{5} + c$។

### ឧទាហរណ៍ ៤៖ អិចស្ប៉ូណង់ស្យែល និងលោការីត

- $\int 2xe^{x^2}dx$: $t = x^2$ ⟹ $\int e^t dt = e^{x^2} + c$
- $\int \frac{2x + 1}{x^2 + x + 3}\,dx$: $t = x^2 + x + 3 > 0$ ⟹ $\int \frac{dt}{t} = \ln(x^2 + x + 3) + c$
- $\int \frac{(\ln x)^3}{x}\,dx$: $t = \ln x$, $dt = \frac{dx}{x}$ ⟹ $\frac{(\ln x)^4}{4} + c$
- $\int \tan x\,dx = \int \frac{\sin x}{\cos x}dx$: $t = \cos x$, $dt = -\sin x\,dx$ ⟹ $-\ln|\cos x| + c$

## ៣. តារាងរូបមន្តទូទៅ (u = u(x))

### រូបមន្ត៖ អាំងតេក្រាលនៃអនុគមន៍បណ្ដាក់

| ទម្រង់ | អាំងតេក្រាល |
| --- | --- |
| $u^n u'$ ($n \ne -1$) | $\dfrac{u^{n+1}}{n + 1} + c$ |
| $u'e^u$ | $e^u + c$ |
| $\dfrac{u'}{u}$ | $\ln\lvert u\rvert + c$ |
| $\dfrac{u'}{u^2}$ | $-\dfrac{1}{u} + c$ |
| $\dfrac{u'}{\sqrt{u}}$ | $2\sqrt{u} + c$ |
| $u'\cos u$ | $\sin u + c$ |
| $u'\sin u$ | $-\cos u + c$ |
| $\dfrac{u'}{\cos^2 u}$ | $\tan u + c$ |

### ឧទាហរណ៍ ៥៖ ប្រើតារាងផ្ទាល់

$\int \frac{x}{\sqrt{x^2 + 5}}\,dx = \frac{1}{2}\int \frac{2x}{\sqrt{x^2 + 5}}dx = \sqrt{x^2 + 5} + c$។

### កំហុសដែលជួបញឹកញាប់

- ជំនួស $t$ ប៉ុន្តែទុក $dx$ ដដែល (ភ្លេចប្ដូរ $dx$ ទៅ $dt$)។
- ភ្លេចជំនួស $t$ ត្រឡប់ទៅ $x$ នៅចុង។
`,
  practice: [
    [t`គណនា $\int (2x + 3)(x^2 + 3x - 1)^5 dx$។`, t`$t = x^2 + 3x - 1$ ⟹ $\frac{(x^2 + 3x - 1)^6}{6} + c$។`],
    [t`គណនា $\int \frac{x}{(x^2 + 4)^3}\,dx$។`, t`$t = x^2 + 4$, $x\,dx = \frac{dt}{2}$ ⟹ $\frac{1}{2}\cdot\frac{t^{-2}}{-2} = -\frac{1}{4(x^2 + 4)^2} + c$។`],
    [t`គណនា $\int \frac{e^x}{e^x + 3}\,dx$។`, t`$\ln(e^x + 3) + c$។`],
    [t`គណនា $\int 6\cos x\sin^2 x\,dx$។`, t`$t = \sin x$ ⟹ $2\sin^3 x + c$។`],
  ],
  keyPoints: [
    t`រកទម្រង់ $f(u)\,u'$; តាង $t = u(x)$, $dt = u'dx$។`,
    t`ខ្វះមេគុណថេរ? គុណ និងចែកនឹងចំនួនថេរនោះ។`,
    t`$\int \frac{u'}{u} = \ln|u| + c$; $\int u'e^u = e^u + c$។`,
    'ផ្ទៀងផ្ទាត់ដោយដេរីវេចម្លើយ។',
  ],
  questions: [
    mc(
      t`ក្នុង $\int (x^3 + 2)^4 \cdot 3x^2\,dx$ គួរតាង៖`,
      [
        [t`$t = x^3 + 2$`, true],
        [t`$t = 3x^2$`, false],
        [t`$t = (x^3 + 2)^4$`, false],
        [t`$t = x$`, false],
      ],
      t`ដេរីវេ $3x^2$ មាននៅក្រៅ។`,
    ),
    mc(
      t`$\int x(x^2 - 1)^3 dx$ ស្មើ៖`,
      [
        [t`$\frac{(x^2 - 1)^4}{8} + c$`, true],
        [t`$\frac{(x^2 - 1)^4}{4} + c$`, false],
        [t`$\frac{x^2(x^2 - 1)^4}{8} + c$`, false],
        [t`$3x(x^2 - 1)^2 + c$`, false],
      ],
      t`$x\,dx = \frac{dt}{2}$។`,
    ),
    mc(
      t`$\int 2xe^{x^2}dx$ ស្មើ៖`,
      [
        [t`$e^{x^2} + c$`, true],
        [t`$x^2e^{x^2} + c$`, false],
        [t`$2e^{x^2} + c$`, false],
        [t`$\frac{e^{x^3}}{3} + c$`, false],
      ],
      t`$u'e^u$។`,
    ),
    mc(
      t`$\int \frac{(\ln x)^3}{x}\,dx$ ស្មើ៖`,
      [
        [t`$\frac{(\ln x)^4}{4} + c$`, true],
        [t`$3(\ln x)^2 + c$`, false],
        [t`$\frac{(\ln x)^3}{x^2} + c$`, false],
        [t`$\frac{(\ln x)^4}{4x} + c$`, false],
      ],
      t`$t = \ln x$។`,
    ),
    mc(
      t`$\int \tan x\,dx$ ស្មើ៖`,
      [
        [t`$-\ln|\cos x| + c$`, true],
        [t`$\ln|\cos x| + c$`, false],
        [t`$\frac{1}{\cos^2 x} + c$`, false],
        [t`$\tan^2 x + c$`, false],
      ],
      t`$t = \cos x$, $dt = -\sin x\,dx$។`,
    ),
    trueFalse(t`$\int \frac{2x + 1}{x^2 + x + 3}\,dx = \ln(x^2 + x + 3) + c$។`, true, t`$\frac{u'}{u}$ ហើយ $u > 0$ ជានិច្ច។`),
    numeric(t`$F(x) = \int \frac{x}{\sqrt{x^2 + 5}}dx$ ដែល $F(0) = \sqrt{5}$។ $F(2) = ?$`, 3, t`$F = \sqrt{x^2 + 5}$ ⟹ $\sqrt{9}$។`, { tolerance: 0 }),
    numeric(t`$F(x) = \int \sin^4 x\cos x\,dx$ ដែល $F(0) = 0$។ $F\left(\frac{\pi}{2}\right) = ?$`, 0.2, t`$\frac{\sin^5 x}{5}$។`, { tolerance: 0.001 }),
    mc(
      t`$\int \frac{u'}{\sqrt{u}}\,dx$ ស្មើ៖`,
      [
        [t`$2\sqrt{u} + c$`, true],
        [t`$\sqrt{u} + c$`, false],
        [t`$\frac{1}{2\sqrt{u}} + c$`, false],
        [t`$\ln\sqrt{u} + c$`, false],
      ],
      'តារាង។',
    ),
    fillBlank(t`តាង $t = \sin x$ នោះ $dt = $ ______ $dx$`, ['cos x', 'cosx', 'cos(x)'], t`$(\sin x)' = \cos x$។`),
  ],
});
