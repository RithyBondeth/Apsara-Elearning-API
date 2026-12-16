// ជំពូក៤ មេរៀនទី២ — លក្ខណៈនៃអាំងតេក្រាលកំណត់ (សៀវភៅ ទំព័រ ១៣៤–១៣៦, ១៣៩)
import { graph, lesson, mc, numeric, trueFalse, fillBlank } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'លក្ខណៈនៃអាំងតេក្រាលកំណត់',
  slug: 'basic-definite-integral-properties',
  minutes: 50,
  pages: '១៣៤–១៣៦',
  objectives: [
    t`ប្រើ $\int_a^a f = 0$ និង $\int_b^a f = -\int_a^b f$។`,
    'ប្រើទំនាក់ទំនងសាល ដើម្បីបំបែក ឬបញ្ចូលចន្លោះអាំងតេក្រាល។',
    'ប្រើលក្ខណៈលីនេអ៊ែរ ដើម្បីគណនាពីតម្លៃអាំងតេក្រាលដែលស្គាល់។',
  ],
  body: t`
## ១. លក្ខណៈទាំងប្រាំ

សន្មតថា $f$, $g$ ជាប់លើចន្លោះដែលពាក់ព័ន្ធ ហើយ $F$, $G$ ជាព្រីមីទីវរៀងគ្នា។ លក្ខណៈនីមួយៗស្រាយបញ្ជាក់បានភ្លាមពី $F(b) - F(a)$។

### រូបមន្ត៖ លក្ខណៈគ្រឹះ

$$
\int_a^a f(x)\,dx = 0, \qquad \int_b^a f(x)\,dx = -\int_a^b f(x)\,dx
$$

$$
\int_a^b f(x)\,dx + \int_b^c f(x)\,dx = \int_a^c f(x)\,dx \quad \text{(Chasles)}
$$

$$
\int_a^b k f(x)\,dx = k\int_a^b f(x)\,dx, \qquad \int_a^b [f(x) \pm g(x)]\,dx = \int_a^b f(x)\,dx \pm \int_a^b g(x)\,dx
$$

**ស្រាយបញ្ជាក់ទំនាក់ទំនងសាល៖** $[F(b) - F(a)] + [F(c) - F(b)] = F(c) - F(a)$។

${graph({
  xRange: [0, 4.5],
  yRange: [-0.5, 4],
  functions: [{ fn: '1 + sqrt(x)', color: 'violet', label: 'y = f(x)' }],
  areas: [
    { fn: '1 + sqrt(x)', from: 0.5, to: 2, color: 'cyan' },
    { fn: '1 + sqrt(x)', from: 2, to: 4, color: 'amber' },
  ],
  caption: 'ទំនាក់ទំនងសាល៖ ផ្ទៃពី a ដល់ b + ផ្ទៃពី b ដល់ c = ផ្ទៃពី a ដល់ c',
})}

## ២. ឧទាហរណ៍

### ឧទាហរណ៍ ១៖ បញ្ចូលអាំងតេក្រាល

$$
\int_1^3 (3x^2 + x)\,dx + \int_1^3 (2 - 3x^2)\,dx = \int_1^3 (x + 2)\,dx = \left[\frac{x^2}{2} + 2x\right]_1^3 = \frac{21}{2} - \frac{5}{2} = 8
$$

ពួកវាលុបតួ $3x^2$ ចោល — ងាយជាងគណនាដោយឡែក។

### ឧទាហរណ៍ ២៖ ពីតម្លៃដែលស្គាល់

គេដឹង $\int_0^5 f(x)\,dx = 7$, $\int_0^2 f(x)\,dx = 3$ និង $\int_2^5 g(x)\,dx = -1$។

- $\int_2^5 f(x)\,dx = 7 - 3 = 4$ (សាល)
- $\int_5^2 f(x)\,dx = -4$
- $\int_2^5 [3f(x) - 2g(x)]\,dx = 3(4) - 2(-1) = 14$

### ឧទាហរណ៍ ៣៖ អនុគមន៍តម្លៃដាច់ខាត

$\int_0^3 |x - 1|\,dx$: បំបែកត្រង់ $x = 1$ ដែល $|x - 1|$ ប្ដូរទម្រង់៖

$$
\int_0^1 (1 - x)\,dx + \int_1^3 (x - 1)\,dx = \frac{1}{2} + 2 = \frac{5}{2}
$$

### ឧទាហរណ៍ ៤៖ រកប៉ារ៉ាម៉ែត្រ

រក $k > 0$ ដែល $\int_0^k (2x + 1)\,dx = 6$: $k^2 + k = 6$ ⟹ $(k + 3)(k - 2) = 0$ ⟹ $k = 2$។

### កំហុសដែលជួបញឹកញាប់

- $\int_a^b f(x)g(x)\,dx = \int_a^b f \cdot \int_a^b g$ — មិនពិត។
- $\int_0^3 |x - 1|\,dx = \left|\int_0^3 (x - 1)\,dx\right|$ — មិនពិត ($= 1.5$ មិនមែន $2.5$)។
`,
  practice: [
    [t`$\int_1^4 f = 5$ និង $\int_4^6 f = -2$។ រក $\int_1^6 f$ និង $\int_6^1 f$។`, t`$3$ និង $-3$។`],
    [t`$\int_0^2 f = 4$, $\int_0^2 g = 1$។ រក $\int_0^2 [2f(x) - 5g(x) + 1]\,dx$។`, t`$8 - 5 + 2 = 5$។`],
    [t`គណនា $\int_{-1}^{2} |x|\,dx$។`, t`$\frac{1}{2} + 2 = \frac{5}{2}$។`],
    [t`រក $m$ ដែល $\int_1^m 2x\,dx = 8$ ($m > 1$)។`, t`$m^2 - 1 = 8$ ⟹ $m = 3$។`],
  ],
  keyPoints: [
    t`$\int_a^a f = 0$; ប្ដូរព្រំដែន ⟹ ប្ដូរសញ្ញា។`,
    t`សាល៖ $\int_a^b + \int_b^c = \int_a^c$។`,
    'លីនេអ៊ែរ៖ ចេញមេគុណថេរ បំបែកផលបូក។',
    'តម្លៃដាច់ខាត៖ បំបែកចន្លោះត្រង់ចំណុចដែលកន្សោមប្ដូរសញ្ញា។',
  ],
  questions: [
    numeric(t`$\int_3^3 (x^5 + e^x)\,dx = ?$`, 0, t`$\int_a^a = 0$។`, { tolerance: 0 }),
    mc(
      t`$\int_b^a f(x)\,dx$ ស្មើ៖`,
      [
        [t`$-\int_a^b f(x)\,dx$`, true],
        [t`$\int_a^b f(x)\,dx$`, false],
        [t`$0$`, false],
        [t`$\frac{1}{\int_a^b f(x)\,dx}$`, false],
      ],
      'ប្ដូរព្រំដែន។',
    ),
    numeric(t`$\int_0^5 f = 7$ និង $\int_0^2 f = 3$។ $\int_2^5 f = ?$`, 4, 'សាល។', { tolerance: 0 }),
    numeric(t`ក្នុងសំណួរមុន និង $\int_2^5 g = -1$: $\int_2^5 (3f - 2g) = ?$`, 14, t`$12 + 2$។`, { tolerance: 0 }),
    numeric(t`$\int_1^3 (3x^2 + x)\,dx + \int_1^3 (2 - 3x^2)\,dx = ?$`, 8, t`$\int_1^3 (x + 2)\,dx$។`, { tolerance: 0 }),
    numeric(t`$\int_0^3 |x - 1|\,dx = ?$`, 2.5, t`$\frac{1}{2} + 2$។`, { tolerance: 0.001 }),
    numeric(t`រក $k > 0$ ដែល $\int_0^k (2x + 1)\,dx = 6$។`, 2, t`$k^2 + k - 6 = 0$។`, { tolerance: 0 }),
    trueFalse(t`$\int_a^b f(x)g(x)\,dx = \int_a^b f(x)\,dx \cdot \int_a^b g(x)\,dx$។`, false, 'គ្មានច្បាប់ផលគុណ។'),
    mc(
      t`ទំនាក់ទំនងសាល៖`,
      [
        [t`$\int_a^b f + \int_b^c f = \int_a^c f$`, true],
        [t`$\int_a^b f + \int_a^c f = \int_b^c f$`, false],
        [t`$\int_a^b f \cdot \int_b^c f = \int_a^c f$`, false],
        [t`$\int_a^c f = \int_a^b f - \int_b^c f$`, false],
      ],
      'បូកចន្លោះជាប់គ្នា។',
    ),
    fillBlank(t`$\int_a^b k f(x)\,dx = $ ______ $\int_a^b f(x)\,dx$`, ['k'], 'ចេញមេគុណថេរ។'),
  ],
});
