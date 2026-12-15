// ជំពូក៩ មេរៀនទី១ — ខ្សែកោងផ្កា r = a sin nθ, r = a cos nθ និងរង្វង់ប៉ូលែ (សៀវភៅ ទំព័រ ២៤៥–២៤៧)
import { fillBlank, graph, lesson, mc, numeric, polar, trueFalse } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'ខ្សែកោងផ្កា រង្វង់ និងបន្ទាត់ក្នុងកូអរដោនេប៉ូលែ',
  slug: 'adv-rose-curves',
  minutes: 50,
  pages: '២៤៥–២៤៧',
  objectives: [
    t`គូសខ្សែកោងផ្កា $r = a\sin n\theta$, $r = a\cos n\theta$ ហើយរាប់ចំនួនត្របកផ្កា។`,
    'កំណត់ទិសនៃចុងត្របកផ្កា និងប្រវែងត្របក។',
    t`ស្គាល់រង្វង់ $r = a$, $r = a\cos\theta$, $r = a\sin\theta$ និងបន្ទាត់ $\theta = \alpha$, $r\cos\theta = c$ ក្នុងប៉ូលែ។`,
  ],
  body: t`
## ១. ខ្សែកោងផ្កា

### និយមន័យ៖ ខ្សែកោងផ្កា

ចំពោះចំនួនគត់ $n > 1$ និង $a \ne 0$ ក្រាបនៃ $r = a\sin n\theta$ ឬ $r = a\cos n\theta$ មានត្របកផ្កាកាត់តាមប៉ូល ហៅថា **ខ្សែកោងផ្កា** (rose curve)។

### ចំណុចសំខាន់៖ ចំនួនត្របក

- $n$ គូ ⟹ មាន $2n$ ត្របក
- $n$ សេស ⟹ មាន $n$ ត្របក (គូសគ្រប់ពេល $0 \le \theta \le \pi$)
- ប្រវែងត្របកនីមួយៗ $= |a|$

### ឧទាហរណ៍ ១៖ $r = 3\cos 2\theta$

$n = 2$ (គូ) ⟹ $4$ ត្របក ប្រវែង $3$។ ចុងត្របកនៅពេល $|\cos 2\theta| = 1$: $\theta = 0, \frac{\pi}{2}, \pi, \frac{3\pi}{2}$ ពោលគឺលើអ័ក្សទាំងពីរ។ $r = 0$ ពេល $2\theta = \frac{\pi}{2} + k\pi$ ⟹ $\theta = \frac{\pi}{4}, \frac{3\pi}{4}, \ldots$

**តាមដាន៖** ពេល $0 \le \theta \le \frac{\pi}{4}$, $r$ ចុះពី $3$ ទៅ $0$ (ពាក់កណ្ដាលត្របកស្ដាំ)។ ពេល $\frac{\pi}{4} < \theta < \frac{3\pi}{4}$, $r < 0$ ⟹ ចំណុចធ្លាក់ទៅទិសផ្ទុយ ហើយគូសត្របកក្រោម។

${graph({
  xRange: [-5.8, 5.8],
  yRange: [-3.5, 3.5],
  caption: 'ខ្សែកោងផ្កា r = 3cos 2θ (4 ត្របក)',
  segments: polar((s) => 3 * Math.cos(2 * s), 0, 2 * Math.PI, { n: 160, arrowAt: 0.05 }),
  points: [
    { x: 3, y: 0, label: '(3, 0)' },
    { x: 0, y: 3, label: '(−3, 3π/2)' },
  ],
})}

ត្រង់ $\theta = \frac{\pi}{2}$: $r = 3\cos\pi = -3$ ⟹ ចំណុចនៅ $(0, -3)$ ក្នុងដេកាត; ត្របកលើ $(0, 3)$ ត្រូវបានគូសពេល $\theta = \frac{3\pi}{2}$ ($r = -3$)។

### ឧទាហរណ៍ ២៖ $r = 4\sin 3\theta$

$n = 3$ (សេស) ⟹ $3$ ត្របក ប្រវែង $4$។ $\sin 3\theta = 1$ ⟹ $\theta = \frac{\pi}{6}, \frac{5\pi}{6}$ ($r = 4$); $\sin 3\theta = -1$ ត្រង់ $\theta = \frac{\pi}{2}$ ($r = -4$ ⟹ ចុងត្របកនៅទិស $\frac{3\pi}{2}$)។ ចុងត្របកទាំងបីនៅទិស $\frac{\pi}{6}$, $\frac{5\pi}{6}$, $\frac{3\pi}{2}$ — ឃ្លាតគ្នា $120^\circ$។

${graph({
  xRange: [-7.5, 7.5],
  yRange: [-4.5, 4.5],
  caption: 'ខ្សែកោងផ្កា r = 4sin 3θ (3 ត្របក, 0 ≤ θ ≤ π)',
  segments: polar((s) => 4 * Math.sin(3 * s), 0, Math.PI, { n: 120, color: 'emerald', arrowAt: 0.08 }),
  points: [
    { x: 4 * Math.cos(Math.PI / 6), y: 2, label: '(4, π/6)', color: 'emerald' },
    { x: 0, y: -4, label: '(−4, π/2)', color: 'emerald' },
  ],
})}

## ២. រង្វង់ និងបន្ទាត់

### រូបមន្ត៖ សមីការប៉ូលែសាមញ្ញ

| សមីការប៉ូលែ | ក្រាប | សមីការដេកាត |
|---|---|---|
| $r = a$ | រង្វង់ផ្ចិត $O$ កាំ $\lvert a\rvert$ | $x^2 + y^2 = a^2$ |
| $r = a\cos\theta$ | រង្វង់ផ្ចិត $\left(\frac{a}{2}, 0\right)$ កាំ $\frac{\lvert a\rvert}{2}$ | $x^2 + y^2 = ax$ |
| $r = a\sin\theta$ | រង្វង់ផ្ចិត $\left(0, \frac{a}{2}\right)$ កាំ $\frac{\lvert a\rvert}{2}$ | $x^2 + y^2 = ay$ |
| $\theta = \alpha$ | បន្ទាត់កាត់តាមប៉ូល | $y = x\tan\alpha$ |
| $r\cos\theta = c$ | បន្ទាត់ឈរ | $x = c$ |
| $r\sin\theta = c$ | បន្ទាត់ដេក | $y = c$ |

### ឧទាហរណ៍ ៣

- $r = -6\cos\theta$: រង្វង់ផ្ចិត $(-3, 0)$ កាំ $3$។
- $r = 5\sin\theta$: រង្វង់ផ្ចិត $\left(0, \frac{5}{2}\right)$ កាំ $\frac{5}{2}$ ប៉ះអ័ក្សអាប់ស៊ីសត្រង់ប៉ូល។
- $\theta = \frac{\pi}{3}$: បន្ទាត់ $y = \sqrt{3}\,x$។

**ខ្សែកោងផ្សេងទៀត៖** ក្រាប $r = \theta$ ($\theta \ge 0$) ជាវង់ (ស្ពៃរ៉ាល់អាស៊ីមេត) — ចម្ងាយពីប៉ូលកើនស្មើៗគ្នា $2\pi$ ក្នុងមួយជុំ។

### កំហុសដែលជួបញឹកញាប់

- រាប់ $r = 3\cos 2\theta$ ថាមាន $2$ ត្របក (ភ្លេចច្បាប់ $n$ គូ ⟹ $2n$)។
- គិតថា $r = a\cos\theta$ ជារង្វង់ផ្ចិត $O$ — តាមពិតវាកាត់តាមប៉ូល។
`,
  practice: [
    [t`$r = 5\sin 4\theta$ មានប៉ុន្មានត្របក ប្រវែងប៉ុន្មាន?`, t`$n = 4$ គូ ⟹ $8$ ត្របក ប្រវែង $5$។`],
    [t`$r = 2\cos 5\theta$ មានប៉ុន្មានត្របក?`, t`$n = 5$ សេស ⟹ $5$ ត្របក។`],
    [t`រកផ្ចិត និងកាំនៃ $r = 8\cos\theta$។`, t`ផ្ចិត $(4, 0)$ កាំ $4$។`],
    [t`រក $\theta \in \left[0, \frac{\pi}{2}\right]$ នៃចុងត្របកនៃ $r = 3\sin 2\theta$។`, t`$\sin 2\theta = 1$ ⟹ $\theta = \frac{\pi}{4}$។`],
  ],
  keyPoints: [
    t`$r = a\sin n\theta$, $a\cos n\theta$: $n$ គូ ⟹ $2n$ ត្របក; $n$ សេស ⟹ $n$ ត្របក។`,
    'ប្រវែងត្របក = |a|។',
    t`$r = a\cos\theta$, $r = a\sin\theta$ ជារង្វង់អង្កត់ផ្ចិត $|a|$ កាត់តាមប៉ូល។`,
    t`$\theta = \alpha$ ជាបន្ទាត់កាត់តាមប៉ូល។`,
  ],
  questions: [
    numeric(t`ចំនួនត្របកនៃ $r = 3\cos 2\theta$?`, 4, t`$n = 2$ គូ ⟹ $2n$។`, { tolerance: 0 }),
    numeric(t`ចំនួនត្របកនៃ $r = 4\sin 3\theta$?`, 3, t`$n = 3$ សេស។`, { tolerance: 0 }),
    numeric(t`ចំនួនត្របកនៃ $r = 5\sin 4\theta$?`, 8, t`$2 \times 4$។`, { tolerance: 0 }),
    numeric(t`ប្រវែងត្របកនៃ $r = 4\sin 3\theta$?`, 4, t`$|a|$។`, { tolerance: 0 }),
    mc(
      t`$r = 8\cos\theta$ ជា៖`,
      [
        [t`រង្វង់ផ្ចិត $(4, 0)$ កាំ $4$`, true],
        [t`រង្វង់ផ្ចិត $O$ កាំ $8$`, false],
        [t`រង្វង់ផ្ចិត $(0, 4)$ កាំ $4$`, false],
        ['ខ្សែកោងផ្កា 8 ត្របក', false],
      ],
      t`$x^2 + y^2 = 8x$។`,
    ),
    mc(
      t`$\theta = \frac{\pi}{3}$ ក្នុងដេកាត៖`,
      [
        [t`$y = \sqrt{3}\,x$`, true],
        [t`$y = \frac{x}{\sqrt{3}}$`, false],
        [t`$x = \frac{\pi}{3}$`, false],
        [t`$x^2 + y^2 = \frac{\pi}{3}$`, false],
      ],
      t`$\tan\frac{\pi}{3} = \sqrt{3}$។`,
    ),
    trueFalse(t`$r = 4\sin 3\theta$ ត្រូវគូសពេញដោយ $0 \le \theta \le \pi$។`, true, 'n សេស។'),
    numeric(t`កាំនៃរង្វង់ $r = 5\sin\theta$?`, 2.5, t`$\frac{5}{2}$។`, { tolerance: 0.01 }),
    trueFalse(t`$r = a\cos\theta$ ជារង្វង់ផ្ចិតប៉ូល។`, false, 'វាកាត់តាមប៉ូល ផ្ចិត (a/2, 0)។'),
    fillBlank(t`$r\sin\theta = c$ ជាបន្ទាត់ $y =$ ______`, ['c'], t`$y = r\sin\theta$។`),
  ],
});
