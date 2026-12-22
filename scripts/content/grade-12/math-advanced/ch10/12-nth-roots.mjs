// ជំពូក១០ មេរៀនទី១២ — ឫសទី n នៃចំនួនកុំផ្លិច (សៀវភៅថ្នាក់ទី១១ ទំព័រ ១៦៨–១៧៣)
import { circle, fillBlank, lesson, mc, numeric, plane, pt, seg, trueFalse, vec } from './helpers.mjs';

const t = String.raw;
const PI = Math.PI;
const c = (r, a) => [r * Math.cos(a), r * Math.sin(a)];
const poly = (r, a0, n, color) =>
  Array.from({ length: n }, (_, k) => seg(c(r, a0 + (2 * PI * k) / n), c(r, a0 + (2 * PI * (k + 1)) / n), { color, dashed: false }));

export default lesson({
  title: 'ឫសទី n នៃចំនួនកុំផ្លិច',
  slug: 'adv-de-moivre-roots',
  minutes: 55,
  pages: '១៦៨–១៧៣',
  objectives: [
    t`គណនាឫសទី $n$ ទាំង $n$ នៃចំនួនកុំផ្លិចមិនសូន្យ។`,
    'តាងឫសលើរង្វង់ ជាកំពូលនៃពហុកោណនិយ័ត។',
    t`ដោះស្រាយសមីការរាង $z^n = w$។`,
    'រកឫសការេតាមវិធីពីជគណិត។',
  ],
  body: t`
## ១. រូបមន្ត

ចំនួន $w$ ជា **ឫសទី $n$** នៃ $z$ បើ $w^n = z$។ តាង $z = r(\cos\varphi + i\sin\varphi)$ និង $w = s(\cos\alpha + i\sin\alpha)$។ តាមរូបមន្តដឺម័រ $w^n = s^n(\cos n\alpha + i\sin n\alpha)$ ដូច្នេះ៖

- $s^n = r$ ⟹ $s = \sqrt[n]{r}$
- $n\alpha = \varphi + 2k\pi$ ⟹ $\alpha = \frac{\varphi + 2k\pi}{n}$

### រូបមន្ត៖ ឫសទី n

ចំនួនកុំផ្លិច $z \ne 0$ មានឫសទី $n$ ចំនួន **$n$ ផ្សេងគ្នា**៖

$$
w_k = \sqrt[n]{r}\left(\cos\frac{\varphi + 2k\pi}{n} + i\sin\frac{\varphi + 2k\pi}{n}\right), \qquad k = 0, 1, \dots, n - 1
$$

### ចំណុចសំខាន់៖ រូបភាពធរណីមាត្រ

ឫសទាំង $n$ មានម៉ូឌុលស្មើគ្នា $\sqrt[n]{r}$ ហើយមុំខុសគ្នាម្ដង $\frac{2\pi}{n}$។ ដូច្នេះរូបភាពរបស់វាជាកំពូលនៃ **ពហុកោណនិយ័ត $n$ ជ្រុង** ចារឹកក្នុងរង្វង់ផ្ចិត $O$ កាំ $\sqrt[n]{r}$។

## ២. ឧទាហរណ៍

### ឧទាហរណ៍ ១៖ ឫសគូបនៃ $8i$

$8i = 8\left(\cos\frac{\pi}{2} + i\sin\frac{\pi}{2}\right)$ ⟹ $w_k = 2\left(\cos\alpha_k + i\sin\alpha_k\right)$ ដែល $\alpha_k = \frac{\pi}{6} + \frac{2k\pi}{3}$។

- $k = 0$: $\alpha = \frac{\pi}{6}$ ⟹ $w_0 = \sqrt{3} + i$
- $k = 1$: $\alpha = \frac{5\pi}{6}$ ⟹ $w_1 = -\sqrt{3} + i$
- $k = 2$: $\alpha = \frac{3\pi}{2}$ ⟹ $w_2 = -2i$

${plane({
  y: [-2.6, 2.6],
  caption: 'ឫសគូបនៃ 8i ជាកំពូលត្រីកោណសម័ង្ស ចារឹកក្នុងរង្វង់កាំ 2',
  segments: [...circle(2, { dashed: true }), ...poly(2, PI / 6, 3, 'violet')],
  points: [pt(...c(2, PI / 6), 'w₀', 'rose'), pt(...c(2, (5 * PI) / 6), 'w₁', 'cyan'), pt(...c(2, (3 * PI) / 2), 'w₂', 'emerald')],
})}

### ឧទាហរណ៍ ២៖ ឫសទី ៤ នៃ $-4$

$-4 = 4(\cos\pi + i\sin\pi)$; $\sqrt[4]{4} = \sqrt{2}$; $\alpha_k = \frac{\pi}{4} + \frac{k\pi}{2}$។

ឫស៖ $1 + i$, $-1 + i$, $-1 - i$, $1 - i$ — កំពូលនៃ **ការេ**។

## ៣. ឫសទី n នៃ ១

ដោយ $1 = \cos 0 + i\sin 0$ ឫសទី $n$ នៃ $1$ គឺ $\cos\frac{2k\pi}{n} + i\sin\frac{2k\pi}{n}$។

### ឧទាហរណ៍ ៣៖ ឫសគូបនៃ $1$

$1$, $j = -\frac{1}{2} + \frac{\sqrt{3}}{2}i$ និង $j^2 = \bar{j} = -\frac{1}{2} - \frac{\sqrt{3}}{2}i$។ សង្កេតថា $1 + j + j^2 = 0$។

### រូបមន្ត៖ ផលបូកឫស

ផលបូកឫសទី $n$ នៃ $1$ ($n \ge 2$) ស្មើ $0$៖ តាង $w = w_1$ នោះវាជាផលបូកស៊ីតធរណីមាត្រ

$$
1 + w + w^2 + \dots + w^{n-1} = \frac{1 - w^n}{1 - w} = 0 \qquad (w^n = 1, \; w \ne 1)
$$

${plane({
  y: [-1.35, 1.35],
  caption: 'ឫសទី 6 នៃ 1៖ កំពូលនៃឆកោណនិយ័តលើរង្វង់ឯកតា',
  segments: [...circle(1, { dashed: true }), ...poly(1, 0, 6, 'violet'), vec(c(1, PI / 3), { color: 'rose' }), vec([1, 0], { color: 'cyan' })],
  points: [0, 1, 2, 3, 4, 5].map((k) => pt(...c(1, (k * PI) / 3), `w${'₀₁₂₃₄₅'[k]}`, k ? 'rose' : 'cyan')),
})}

## ៤. ដោះស្រាយសមីការ $z^n = w$

### ឧទាហរណ៍ ៤

ដោះស្រាយ $z^4 + 16 = 0$។

$z^4 = -16 = 16(\cos\pi + i\sin\pi)$ ⟹ $z_k = 2\left[\cos\left(\frac{\pi}{4} + \frac{k\pi}{2}\right) + i\sin\left(\frac{\pi}{4} + \frac{k\pi}{2}\right)\right]$

ឫសបួន៖ $\sqrt{2} + i\sqrt{2}$, $-\sqrt{2} + i\sqrt{2}$, $-\sqrt{2} - i\sqrt{2}$, $\sqrt{2} - i\sqrt{2}$។

### ឧទាហរណ៍ ៥៖ ប្ដូរអថេរ

ដោះស្រាយ $(z - 1)^4 = -4$។ តាង $w = z - 1$។ តាមឧទាហរណ៍ ២ $w = \pm 1 \pm i$ ⟹ $z = w + 1$៖ $2 + i$, $i$, $-i$, $2 - i$។

## ៥. ឫសការេតាមវិធីពីជគណិត

ពេលអាគុយម៉ង់មិនមែនជាមុំពិសេស គេតាង $w = x + yi$ ហើយដោះស្រាយ $w^2 = a + bi$៖

$$
\begin{cases} x^2 - y^2 = a \\ 2xy = b \\ x^2 + y^2 = \sqrt{a^2 + b^2} \end{cases}
$$

សមីការទី៣ បានពី $|w|^2 = |w^2|$។

### ឧទាហរណ៍ ៦៖ ឫសការេនៃ $3 + 4i$

$x^2 - y^2 = 3$ និង $x^2 + y^2 = 5$ ⟹ $x^2 = 4$, $y^2 = 1$។ ដោយ $2xy = 4 > 0$ នោះ $x$ និង $y$ មានសញ្ញាដូចគ្នា ⟹ ឫសការេគឺ $2 + i$ និង $-2 - i$។

ផ្ទៀងផ្ទាត់៖ $(2 + i)^2 = 4 + 4i - 1 = 3 + 4i$ ✓

### កំហុសដែលជួបញឹកញាប់

- ឈប់ត្រឹមឫស $w_0$។ ចំនួនកុំផ្លិចមិនសូន្យមានឫសទី $n$ ចំនួន $n$ ជានិច្ច។
- ចែកតែ $\varphi$ នឹង $n$ ហើយបន្ថែម $2k\pi$ ក្រោយ។ ត្រូវបន្ថែម $2k\pi$ **មុន** ចែក៖ $\frac{\varphi + 2k\pi}{n}$។
`,
  practice: [
    [t`គណនាឫសគូបនៃ $-27$។`, t`$-27 = 27(\cos\pi + i\sin\pi)$; មុំ $\frac{\pi}{3}, \pi, \frac{5\pi}{3}$ ⟹ $\frac{3}{2} + \frac{3\sqrt{3}}{2}i$, $-3$, $\frac{3}{2} - \frac{3\sqrt{3}}{2}i$។`],
    [t`គណនាឫសទី $4$ នៃ $1$ រួចប្រាប់រូបដែលវាបង្កើត។`, t`$1, i, -1, -i$ — ការេ។`],
    [t`ដោះស្រាយ $z^3 = 4\sqrt{3} + 4i$ (ទុកជាទម្រង់ត្រីកោណមាត្រ)។`, t`$r = 8$, $\varphi = \frac{\pi}{6}$ ⟹ $z_k = 2\left(\cos\frac{\pi + 12k\pi}{18} + i\sin\frac{\pi + 12k\pi}{18}\right)$ ⟹ មុំ $\frac{\pi}{18}, \frac{13\pi}{18}, \frac{25\pi}{18}$។`],
    [t`រកឫសការេនៃ $-5 + 12i$។`, t`$x^2 - y^2 = -5$, $x^2 + y^2 = 13$ ⟹ $x^2 = 4$, $y^2 = 9$, $xy > 0$ ⟹ $\pm(2 + 3i)$។`],
    [t`ដោះស្រាយ $(z - i)^3 = -27$។`, t`$z = w + i$ ដែល $w$ ជាឫសគូបនៃ $-27$៖ $\frac{3}{2} + \left(1 + \frac{3\sqrt{3}}{2}\right)i$, $-3 + i$, $\frac{3}{2} + \left(1 - \frac{3\sqrt{3}}{2}\right)i$។`],
    [t`$j = -\frac{1}{2} + \frac{\sqrt{3}}{2}i$។ គណនា $(1 + j)^6$។`, t`$1 + j = -j^2$ ⟹ $(-j^2)^6 = j^{12} = (j^3)^4 = 1$។`],
  ],
  keyPoints: [
    t`ចំនួនកុំផ្លិចមិនសូន្យមានឫសទី $n$ ចំនួន $n$ ផ្សេងគ្នា។`,
    t`$w_k = \sqrt[n]{r}\left(\cos\frac{\varphi + 2k\pi}{n} + i\sin\frac{\varphi + 2k\pi}{n}\right)$, $k = 0, \dots, n - 1$។`,
    t`រូបភាពឫសជាពហុកោណនិយ័ត $n$ ជ្រុង ($n \ge 3$)។`,
    t`ផលបូកឫសទី $n$ នៃ $1$ ស្មើ $0$។`,
    t`ឫសការេ៖ ប្រើ $x^2 - y^2$, $x^2 + y^2$ និងសញ្ញា $xy$។`,
  ],
  questions: [
    numeric(t`ចំនួន $5 - 2i$ មានឫសទី $7$ ប៉ុន្មាន?`, 7, t`ឫសទី $n$ មាន $n$ ផ្សេងគ្នា។`, { tolerance: 0 }),
    mc(t`ឫសទី $5$ នៃចំនួនកុំផ្លិចមិនសូន្យ មានមុំខុសគ្នាបន្តបន្ទាប់៖`, [[t`$\frac{2\pi}{5}$`, true], [t`$\frac{\pi}{5}$`, false], [t`$2\pi$`, false], [t`$\frac{5\pi}{2}$`, false]], t`$\frac{2\pi}{n}$។`),
    numeric(t`ម៉ូឌុលនៃឫសគូបនៃ $64i$ ស្មើប៉ុន្មាន?`, 4, t`$\sqrt[3]{64}$។`, { tolerance: 0 }),
    mc(t`ចំនួនណាជាឫសគូបនៃ $8i$?`, [[t`$-2i$`, true], [t`$2i$`, false], [t`$2$`, false], [t`$1 + i$`, false]], t`$(-2i)^3 = -8i^3 = 8i$។`),
    trueFalse(t`ផលបូកឫសទី $8$ នៃ $1$ ស្មើ $0$។`, true, t`$\frac{1 - w^8}{1 - w} = 0$។`),
    mc(t`ឫសការេនៃ $-16$ គឺ៖`, [[t`$4i$ និង $-4i$`, true], [t`$4$ និង $-4$`, false], [t`$4i$ តែមួយ`, false], ['គ្មាន', false]], t`$(\pm 4i)^2 = -16$។`),
    mc(t`ឫសការេនៃ $-3 + 4i$ គឺ៖`, [[t`$\pm(1 + 2i)$`, true], [t`$\pm(2 + i)$`, false], [t`$\pm(1 - 2i)$`, false], [t`$\pm(2 - i)$`, false]], t`$(1 + 2i)^2 = 1 + 4i - 4 = -3 + 4i$។`),
    trueFalse(t`រូបភាពនៃឫសទី $4$ ជាកំពូលនៃការេមួយ។`, true, t`មុំខុសគ្នា $\frac{\pi}{2}$ ម៉ូឌុលស្មើគ្នា។`),
    numeric(t`$z^6 = 1$ មានឫសជាចំនួនពិតប៉ុន្មាន?`, 2, t`$1$ និង $-1$។`, { tolerance: 0 }),
    fillBlank(t`$j$ ជាឫសគូបនៃ $1$ និង $j \ne 1$។ $1 + j + j^2 =$ ______`, ['0'], 'ផលបូកឫសស្មើសូន្យ។'),
  ],
});
