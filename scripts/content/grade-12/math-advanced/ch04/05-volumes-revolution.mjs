// ជំពូក៤ មេរៀនទី២ — មាឌសូលីតបរិវត្តដែលបានពីរង្វិលជុំវិញអ័ក្សអាប់ស៊ីស (សៀវភៅ ទំព័រ ៧៦–៨១)
import { fillBlank, graph, lesson, mc, numeric, trueFalse } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'មាឌសូលីតបរិវត្តជុំវិញអ័ក្សអាប់ស៊ីស',
  slug: 'adv-volumes-revolution',
  minutes: 60,
  pages: '៧៦–៨១',
  objectives: [
    t`ទាញរករូបមន្ត $V = \pi\int_a^b [f(x)]^2\,dx$ ពីការកាត់សូលីតជាថាសស្ដើងៗ។`,
    'គណនាមាឌសូលីតបរិវត្តនៃផ្ទៃខណ្ឌដោយក្រាប និងអ័ក្ស x′x ហើយស្រាយរូបមន្តមាឌកោន និងស្វ៊ែ។',
    t`គណនាមាឌនៃផ្ទៃរវាងក្រាបពីរ (វិធីថាសមានរន្ធ) $V = \pi\int_a^b \big([f(x)]^2 - [g(x)]^2\big)dx$។`,
  ],
  body: t`
## ១. វិធីថាស

បង្វិលផ្ទៃ $\Gamma$ ខណ្ឌដោយក្រាប $f$ (ជាប់), អ័ក្ស $x'x$ និង $x = a$, $x = b$ មួយជុំ ($360^\circ$) ជុំវិញ $x'x$ ⟹ បានសូលីតបរិវត្ត។

- មុខកាត់កែងនឹង $x'x$ ត្រង់ $x$ ជា **ថាស** កាំ $|f(x)|$ ⟹ ផ្ទៃក្រឡា $A(x) = \pi[f(x)]^2$។
- ចែក $[a, b]$ ជា $n$ ផ្នែក ⟹ សូលីតប្រហែលជាផលបូកស៊ីឡាំងស្ដើងៗ មាឌ $\pi[f(x_k)]^2\Delta x$។
- ពេល $n \to +\infty$ ផលបូករីម៉ានខិតទៅអាំងតេក្រាល (ឬ៖ $V'(x) = \pi[f(x)]^2$ ដូចផ្ទៃ $S'(x) = f(x)$)។

### រូបមន្ត៖ មាឌបរិវត្តជុំវិញ $x'x$

$$
V = \lim_{n \to +\infty} \sum_{k=1}^{n} \pi[f(x_k)]^2\,\Delta x = \pi\int_a^b [f(x)]^2\,dx
$$

## ២. ឧទាហរណ៍

### ឧទាហរណ៍ ១

បង្វិលផ្ទៃក្រោម $y = \sqrt{x}$, $0 \le x \le 4$ ជុំវិញ $x'x$ (បានរាង «ប៉ារ៉ាបូឡូអ៊ីត»)៖

$$
V = \pi\int_0^4 (\sqrt{x})^2\,dx = \pi\int_0^4 x\,dx = \pi\left[\frac{x^2}{2}\right]_0^4 = 8\pi
$$

${graph({
  xRange: [-0.5, 4.8],
  yRange: [-2.5, 2.5],
  functions: [
    { fn: 'sqrt(x)', color: 'violet', label: 'y = √x' },
    { fn: '-sqrt(x)', color: 'violet', dashed: true, label: 'ឆ្លុះ (បង្វិល)' },
  ],
  areas: [{ fn: 'sqrt(x)', from: 0, to: 4, color: 'cyan' }],
  segments: [
    { from: [2.5, -Math.sqrt(2.5)], to: [2.5, Math.sqrt(2.5)], color: 'rose', label: 'ថាសកាំ f(x)' },
    { from: [4, -2], to: [4, 2], color: 'slate', dashed: true },
  ],
  caption: 'ផ្ទៃពណ៌ខៀវបង្វិលជុំវិញ x′x៖ មុខកាត់នីមួយៗជាថាសកាំ √x',
})}

### ឧទាហរណ៍ ២៖ មាឌកោន

កោនកាំបាត $r$ កម្ពស់ $h$ = បង្វិលបន្ទាត់ $y = \frac{r}{h}x$, $0 \le x \le h$៖

$$
V = \pi\int_0^h \frac{r^2}{h^2}x^2\,dx = \pi\frac{r^2}{h^2}\cdot\frac{h^3}{3} = \frac{1}{3}\pi r^2 h
$$

### ឧទាហរណ៍ ៣៖ មាឌស្វ៊ែ

ស្វ៊ែកាំ $r$ = បង្វិលពាក់កណ្ដាលរង្វង់ $y = \sqrt{r^2 - x^2}$, $-r \le x \le r$៖

$$
V = \pi\int_{-r}^{r} (r^2 - x^2)\,dx = 2\pi\left[r^2x - \frac{x^3}{3}\right]_0^r = 2\pi\cdot\frac{2r^3}{3} = \frac{4}{3}\pi r^3
$$

(ប្រើភាពគូ៖ $\int_{-r}^{r} = 2\int_0^r$)

### ឧទាហរណ៍ ៤

$y = \sin x$, $0 \le x \le \pi$៖ ប្រើ $\sin^2 x = \frac{1 - \cos 2x}{2}$៖

$$
V = \pi\int_0^{\pi} \sin^2 x\,dx = \pi\left[\frac{x}{2} - \frac{\sin 2x}{4}\right]_0^{\pi} = \frac{\pi^2}{2} \approx 4.93
$$

## ៣. ផ្ទៃរវាងក្រាបពីរ (ថាសមានរន្ធ)

ពេល $f(x) \ge g(x) \ge 0$ មុខកាត់ជា **ក្រវិល** (washer) កាំក្រៅ $f(x)$ កាំក្នុង $g(x)$៖

### រូបមន្ត៖ វិធីក្រវិល

$$
V = \pi\int_a^b [f(x)]^2\,dx - \pi\int_a^b [g(x)]^2\,dx = \pi\int_a^b \Big([f(x)]^2 - [g(x)]^2\Big)dx
$$

### ឧទាហរណ៍ ៥

បង្វិលផ្ទៃរវាង $y = 2x$ និង $y = x^2$ ($0 \le x \le 2$) ជុំវិញ $x'x$។ លើ $[0, 2]$: $2x \ge x^2$៖

$$
V = \pi\int_0^2 (4x^2 - x^4)\,dx = \pi\left(\frac{32}{3} - \frac{32}{5}\right) = \frac{64\pi}{15} \approx 13.4
$$

${graph({
  xRange: [-0.5, 2.6],
  yRange: [-0.5, 4.5],
  functions: [
    { fn: '2*x', color: 'rose', label: 'y = 2x (កាំក្រៅ)' },
    { fn: 'x^2', color: 'violet', label: 'y = x² (កាំក្នុង)' },
  ],
  points: [{ x: 2, y: 4, label: '(2, 4)', color: 'slate' }],
  caption: 'មុខកាត់ជាក្រវិល៖ π[(2x)² − (x²)²]',
})}

### កំហុសដែលជួបញឹកញាប់

សរសេរ $\pi\int_a^b (f - g)^2\,dx$ ⟹ **ខុស!** ត្រូវដក **ការេ** មិនមែនយកការេនៃផលដកទេ៖ $f^2 - g^2 \ne (f - g)^2$។
`,
  practice: [
    [t`បង្វិលផ្ទៃក្រោម $y = x + 1$, $0 \le x \le 2$ ជុំវិញ $x'x$។`, t`$\pi\int_0^2 (x + 1)^2\,dx = \pi\left[\frac{(x + 1)^3}{3}\right]_0^2 = \frac{26\pi}{3}$ (កោនកាត់)។`],
    [t`បង្វិលផ្ទៃក្រោម $y = e^x$, $0 \le x \le 1$ ជុំវិញ $x'x$។`, t`$\pi\int_0^1 e^{2x}\,dx = \frac{\pi(e^2 - 1)}{2} \approx 10.04$។`],
    [t`បង្វិលផ្ទៃក្រោម $y = \frac{1}{x}$, $1 \le x \le 3$ ជុំវិញ $x'x$។`, t`$\pi\int_1^3 x^{-2}\,dx = \pi\left(1 - \frac{1}{3}\right) = \frac{2\pi}{3}$។`],
    [t`បង្វិលផ្ទៃខណ្ឌដោយ $y = 9 - x^2$ និង $x'x$ ជុំវិញ $x'x$។`, t`$2\pi\int_0^3 (81 - 18x^2 + x^4)\,dx = 2\pi(243 - 162 + 48.6) = \frac{1296\pi}{5}$។`],
    [t`បង្វិលផ្ទៃរវាង $y = x$ និង $y = \sqrt{x}$ ជុំវិញ $x'x$។`, t`$\pi\int_0^1 (x - x^2)\,dx = \frac{\pi}{6}$។`],
    [t`បង្វិលផ្ទៃរវាង $y = 4$ និង $y = x^2$ ជុំវិញ $x'x$។`, t`$\pi\int_{-2}^{2} (16 - x^4)\,dx = 2\pi\left(32 - \frac{32}{5}\right) = \frac{256\pi}{5}$។`],
  ],
  keyPoints: [
    t`ជុំវិញ $x'x$: $V = \pi\int_a^b [f(x)]^2\,dx$ (ថាសកាំ $|f(x)|$)។`,
    t`រវាងក្រាបពីរ ($f \ge g \ge 0$): $V = \pi\int_a^b (f^2 - g^2)\,dx$។`,
    t`$f^2 - g^2 \ne (f - g)^2$ — កំហុសញឹកញាប់បំផុត។`,
    t`រូបមន្តកោន $\frac{1}{3}\pi r^2h$ និងស្វ៊ែ $\frac{4}{3}\pi r^3$ ទាញចេញពីអាំងតេក្រាល។`,
  ],
  questions: [
    mc(
      t`មាឌបរិវត្តជុំវិញ $x'x$ នៃផ្ទៃក្រោម $f$ លើ $[a, b]$ គឺ៖`,
      [
        [t`$\pi\int_a^b [f(x)]^2\,dx$`, true],
        [t`$2\pi\int_a^b f(x)\,dx$`, false],
        [t`$\pi\left(\int_a^b f(x)\,dx\right)^2$`, false],
        [t`$\int_a^b \pi f(x)\,dx$`, false],
      ],
      'ផ្ទៃថាស πr² ដែល r = f(x)។',
    ),
    numeric(
      t`$V$ នៃ $y = \sqrt{x}$, $0 \le x \le 4$ ជុំវិញ $x'x$ គឺ $k\pi$។ រក $k$។`,
      8,
      t`$\pi\int_0^4 x\,dx = 8\pi$។`,
    ),
    numeric(
      t`$V$ នៃ $y = \sin x$, $0 \le x \le \pi$ (ទសភាគ ២ ខ្ទង់)?`,
      4.93,
      t`$\frac{\pi^2}{2}$។`,
      { tolerance: 0.01 },
    ),
    numeric(
      t`មាឌស្វ៊ែកាំ $3$ គឺ $k\pi$។ រក $k$។`,
      36,
      t`$\frac{4}{3} \cdot 27 = 36$។`,
    ),
    numeric(
      t`មាឌកោន $r = 3$, $h = 4$ គឺ $k\pi$។ រក $k$។`,
      12,
      t`$\frac{1}{3} \cdot 9 \cdot 4$។`,
    ),
    numeric(
      t`$V$ នៃផ្ទៃរវាង $y = 2x$ និង $y = x^2$ ជុំវិញ $x'x$ គឺ $k\pi$។ រក $k$ (ទសភាគ ៣ ខ្ទង់)។`,
      4.267,
      t`$\frac{64}{15}$។`,
      { tolerance: 0.001 },
    ),
    trueFalse(
      t`មាឌរវាងក្រាបពីរ = $\pi\int_a^b (f - g)^2\,dx$។`,
      false,
      t`ត្រូវជា $\pi\int_a^b (f^2 - g^2)\,dx$។`,
    ),
    numeric(
      t`$V$ នៃ $y = \frac{1}{x}$, $1 \le x \le 3$ ជុំវិញ $x'x$ (ទសភាគ ៣ ខ្ទង់)?`,
      2.094,
      t`$\frac{2\pi}{3}$។`,
      { tolerance: 0.002 },
    ),
    numeric(
      t`$V$ នៃផ្ទៃរវាង $y = x$ និង $y = \sqrt{x}$ ជុំវិញ $x'x$ (ទសភាគ ៣ ខ្ទង់)?`,
      0.524,
      t`$\frac{\pi}{6}$។`,
      { tolerance: 0.002 },
    ),
    fillBlank(
      t`មុខកាត់កែងនឹងអ័ក្សបង្វិលត្រង់ $x$ ជាថាសដែលមានផ្ទៃក្រឡា $A(x) = \pi[\square]^2$។ បំពេញ (សរសេរ f(x))៖ ______`,
      ['f(x)', 'f x', 'y'],
      'កាំថាស = f(x)។',
    ),
  ],
});
