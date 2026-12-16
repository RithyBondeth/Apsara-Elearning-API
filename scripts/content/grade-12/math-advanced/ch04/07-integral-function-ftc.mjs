// ជំពូក៤ មេរៀនទី២ — អនុគមន៍កំណត់តាមអាំងតេក្រាលកំណត់ (សៀវភៅ ទំព័រ ៨២)
import { fillBlank, graph, lesson, mc, numeric, trueFalse } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'អនុគមន៍កំណត់តាមអាំងតេក្រាល',
  slug: 'adv-integral-function-ftc',
  minutes: 50,
  pages: '៨២',
  objectives: [
    t`ស្គាល់អនុគមន៍ $F(x) = \int_a^x f(t)\,dt$ និងទ្រឹស្តីបទ $F'(x) = f(x)$។`,
    t`គណនាដេរីវេនៃ $\int_a^{u(x)} f(t)\,dt$ និង $\int_{v(x)}^{u(x)} f(t)\,dt$ ដោយវិធានអនុគមន៍បណ្ដាក់។`,
    'សិក្សាអថេរភាពនៃអនុគមន៍កំណត់តាមអាំងតេក្រាល ទោះមិនអាចរកព្រីមីទីវជាកន្សោមបាន។',
  ],
  body: t`
## ១. និយមន័យ និងទ្រឹស្តីបទ

### និយមន័យ៖ អនុគមន៍អាំងតេក្រាល

$f$ ជាប់លើ $[a, b]$។ អនុគមន៍

$$
F(x) = \int_a^x f(t)\,dt, \quad x \in [a, b]
$$

ហៅថា **អនុគមន៍កំណត់តាមអាំងតេក្រាលកំណត់**។ អថេរក្នុងអាំងតេក្រាលត្រូវសរសេរ $t$ ដើម្បីកុំឱ្យច្រឡំនឹងព្រំលើ $x$។

### ចំណុចសំខាន់៖ ទ្រឹស្តីបទគ្រឹះនៃកាល់គុល

បើ $f$ ជាប់លើ $[a, b]$ នោះ $F(x) = \int_a^x f(t)\,dt$ ជាប់ មានដេរីវេលើ $[a, b]$ ហើយ

$$
F'(x) = \frac{d}{dx}\left[\int_a^x f(t)\,dt\right] = f(x), \qquad F(a) = 0
$$

**សម្រាយ។** យក $G$ ជាព្រីមីទីវមួយនៃ $f$៖ $F(x) = G(x) - G(a)$ ⟹ $F'(x) = G'(x) = f(x)$។ ∎

ន័យ៖ **ធ្វើអាំងតេក្រាល រួចធ្វើដេរីវេ = ត្រឡប់មកដើមវិញ**។ $F$ ជាព្រីមីទីវតែមួយគត់នៃ $f$ ដែលស្មើ $0$ ត្រង់ $a$។

### ឧទាហរណ៍ ១៖ លោការីតជាអាំងតេក្រាល

$$
\int_1^x \frac{dt}{t} = \Big[\ln t\Big]_1^x = \ln x \quad (x > 0)
$$

ដូច្នេះ $\ln x$ អាចកំណត់ជា «ផ្ទៃក្រោម $y = \frac{1}{t}$ ពី $1$ ដល់ $x$» — និយមន័យដែលសៀវភៅកម្រិតខ្ពស់ច្រើនប្រើ។

### ឧទាហរណ៍ ២

$$
\frac{d}{dx}\int_0^x \sqrt{1 + t^4}\,dt = \sqrt{1 + x^4}, \qquad \frac{d}{dx}\int_2^x \frac{e^t}{t}\,dt = \frac{e^x}{x}
$$

គ្មានព្រីមីទីវជាកន្សោមសាមញ្ញ ប៉ុន្តែដេរីវេស្រួលណាស់!

## ២. ព្រំជាអនុគមន៍នៃ $x$

### រូបមន្ត៖ វិធានអនុគមន៍បណ្ដាក់

$$
\frac{d}{dx}\int_a^{u(x)} f(t)\,dt = f\big(u(x)\big)\,u'(x)
$$

$$
\frac{d}{dx}\int_{v(x)}^{u(x)} f(t)\,dt = f\big(u(x)\big)\,u'(x) - f\big(v(x)\big)\,v'(x)
$$

(ព្រោះ $\int_{v}^{u} f = G(u) - G(v)$)

### ឧទាហរណ៍ ៣

- $\frac{d}{dx}\int_0^{x^2} \cos t\,dt = \cos(x^2)\cdot 2x$
- $\frac{d}{dx}\int_x^{3x} \frac{dt}{t} = \frac{3}{3x} - \frac{1}{x} = 0$ — សមហេតុផល៖ $\int_x^{3x}\frac{dt}{t} = \ln 3$ ថេរ!
- $\frac{d}{dx}\int_{\sin x}^{1} t^2\,dt = -\sin^2 x\cos x$

## ៣. សិក្សាអនុគមន៍អាំងតេក្រាល

### ឧទាហរណ៍ ៤

សិក្សា $F(x) = \int_0^x (t^2 - 1)\,dt$។

$F'(x) = x^2 - 1$ ⟹ កើនលើ $(-\infty, -1]$, ចុះលើ $[-1, 1]$, កើនលើ $[1, +\infty)$។

ផ្ទៀងផ្ទាត់ដោយគណនាផ្ទាល់៖ $F(x) = \frac{x^3}{3} - x$ ⟹ អតិបរមាធៀប $F(-1) = \frac{2}{3}$, អប្បបរមាធៀប $F(1) = -\frac{2}{3}$។

${graph({
  xRange: [-2.5, 2.5],
  yRange: [-2, 3],
  functions: [
    { fn: 'x^3/3 - x', color: 'violet', label: 'F(x) = ∫₀ˣ (t² − 1) dt' },
    { fn: 'x^2 - 1', color: 'cyan', dashed: true, label: 'F′(x) = x² − 1' },
  ],
  points: [
    { x: -1, y: 2 / 3, label: 'អតិបរមា', color: 'rose' },
    { x: 1, y: -2 / 3, label: 'អប្បបរមា', color: 'emerald' },
  ],
  caption: 'F កើនពេល f > 0 និងចុះពេល f < 0',
})}

### ឧទាហរណ៍ ៥៖ លីមីតដោយដេរីវេ

$$
\lim_{x \to 0} \frac{1}{x}\int_0^x \cos(t^2)\,dt = \lim_{x \to 0}\frac{F(x) - F(0)}{x - 0} = F'(0) = \cos 0 = 1
$$

### កំហុសដែលជួបញឹកញាប់

- $\frac{d}{dx}\int_0^{x^2} f(t)\,dt = f(x^2)$ — **ភ្លេច** គុណនឹង $(x^2)' = 2x$។
- $\frac{d}{dx}\int_a^b f(t)\,dt = f(b)$ — ខុស! ព្រំថេរទាំងពីរ ⟹ អាំងតេក្រាលជាចំនួនថេរ ⟹ ដេរីវេ $= 0$។
`,
  practice: [
    [t`គណនា $\frac{d}{dx}\int_1^x \frac{\sin t}{t}\,dt$។`, t`$\frac{\sin x}{x}$។`],
    [t`គណនា $\frac{d}{dx}\int_0^{x^3} e^{-t^2}\,dt$។`, t`$e^{-x^6}\cdot 3x^2$។`],
    [t`$F(x) = \int_0^x t(t^2 + 2)\,dt$។ គណនា $F'(1)$ និង $F(1)$។`, t`$F'(1) = 1 \cdot 3 = 3$; $F(1) = \left[\frac{t^4}{4} + t^2\right]_0^1 = \frac{5}{4}$។`],
    [t`$G(x) = \int_0^x t\sin t\,dt$។ គណនា $G'\left(\frac{\pi}{2}\right)$ និង $G''(x)$។`, t`$G' = x\sin x$ ⟹ $G'\left(\frac{\pi}{2}\right) = \frac{\pi}{2}$; $G'' = \sin x + x\cos x$។`],
    [t`គណនា $\frac{d}{dx}\int_{x}^{x^2} \ln t\,dt$ ($x > 0$)។`, t`$\ln(x^2)\cdot 2x - \ln x = 4x\ln x - \ln x = (4x - 1)\ln x$។`],
    [t`រកចំណុចបរមានៃ $F(x) = \int_0^x (t - 2)e^{t}\,dt$។`, t`$F' = (x - 2)e^x$ ប្ដូរពី $-$ ទៅ $+$ ត្រង់ $2$ ⟹ អប្បបរមាត្រង់ $x = 2$។`],
  ],
  keyPoints: [
    t`$\frac{d}{dx}\int_a^x f(t)\,dt = f(x)$ និង $F(a) = 0$។`,
    t`ព្រំ $u(x)$ ⟹ គុណនឹង $u'(x)$; ព្រំក្រោម $v(x)$ ⟹ ដក $f(v)v'$។`,
    t`$\ln x = \int_1^x \frac{dt}{t}$។`,
    'សញ្ញា f ⟹ អថេរភាព F (ទោះគ្មានព្រីមីទីវជាកន្សោម)។',
  ],
  questions: [
    mc(
      t`$\frac{d}{dx}\int_0^x \sqrt{1 + t^4}\,dt$ ស្មើ៖`,
      [
        [t`$\sqrt{1 + x^4}$`, true],
        [t`$\sqrt{1 + x^4} - 1$`, false],
        [t`$\frac{2x^3}{\sqrt{1 + x^4}}$`, false],
        [t`$0$`, false],
      ],
      'ទ្រឹស្តីបទគ្រឹះ។',
    ),
    mc(
      t`$\frac{d}{dx}\int_0^{x^2} \cos t\,dt$ ស្មើ៖`,
      [
        [t`$2x\cos(x^2)$`, true],
        [t`$\cos(x^2)$`, false],
        [t`$\sin(x^2)$`, false],
        [t`$2x\sin(x^2)$`, false],
      ],
      t`គុណនឹង $(x^2)'$។`,
    ),
    numeric(
      t`$\frac{d}{dx}\int_x^{3x} \frac{dt}{t}$ ស្មើ?`,
      0,
      t`អាំងតេក្រាលស្មើ $\ln 3$ ថេរ។`,
    ),
    numeric(
      t`$F(x) = \int_0^x (t^2 - 1)\,dt$។ តម្លៃអតិបរមាធៀប (ទសភាគ ៣ ខ្ទង់)?`,
      0.667,
      t`$F(-1) = \frac{2}{3}$។`,
      { tolerance: 0.001 },
    ),
    numeric(
      t`$\lim_{x \to 0} \frac{1}{x}\int_0^x \cos(t^2)\,dt$?`,
      1,
      t`$F'(0) = \cos 0$។`,
    ),
    trueFalse(
      t`$F(x) = \int_a^x f(t)\,dt$ មាន $F(a) = 0$។`,
      true,
      'អាំងតេក្រាលលើចន្លោះប្រវែងសូន្យ។',
    ),
    numeric(
      t`$F(x) = \int_0^x t(t^2 + 2)\,dt$។ $F'(1)$?`,
      3,
      t`$1(1 + 2)$។`,
    ),
    trueFalse(
      t`$\frac{d}{dx}\int_1^5 t^2\,dt = 25$។`,
      false,
      'ព្រំថេរ ⟹ ចំនួនថេរ ⟹ ដេរីវេ = 0។',
    ),
    mc(
      t`$\int_1^x \frac{dt}{t}$ ស្មើ៖`,
      [
        [t`$\ln x$`, true],
        [t`$\frac{1}{x}$`, false],
        [t`$\ln x - 1$`, false],
        [t`$-\frac{1}{x^2}$`, false],
      ],
      t`$\ln x - \ln 1$។`,
    ),
    fillBlank(
      t`$\frac{d}{dx}\int_{v(x)}^{u(x)} f(t)\,dt = f(u)u' - f(\square)v'$។ បំពេញ (សរសេរ v)៖ ______`,
      ['v', 'v(x)'],
      t`ព្រំក្រោមផ្ដល់សញ្ញាដក។`,
    ),
  ],
});
