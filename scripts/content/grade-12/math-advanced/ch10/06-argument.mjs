// ជំពូក១០ មេរៀនទី៦ — អាគុយម៉ង់នៃចំនួនកុំផ្លិច (សៀវភៅថ្នាក់ទី១១ ទំព័រ ១៤៨–១៥០)
import { arc, fillBlank, lesson, mc, numeric, plane, pt, seg, trueFalse, vec } from './helpers.mjs';

const t = String.raw;
const PI = Math.PI;

export default lesson({
  title: 'អាគុយម៉ង់នៃចំនួនកុំផ្លិច',
  slug: 'adv-complex-argument',
  minutes: 50,
  pages: '១៤៨–១៥០',
  objectives: [
    t`កំណត់អាគុយម៉ង់ $\varphi$ ពី $\cos\varphi = \frac{a}{r}$ និង $\sin\varphi = \frac{b}{r}$។`,
    'ប្រើកាដ្រង់ និងមុំយោងដើម្បីរកមុំត្រឹមត្រូវ។',
    'រកអាគុយម៉ង់នៃចំនួនពិត ចំនួននិមិត្ត ឆ្លាស់ និងផ្ទុយ។',
  ],
  body: t`
## ១. និយមន័យ

ម៉ូឌុលប្រាប់ថាចំណុច $M$ នៅ **ឆ្ងាយប៉ុនណា** ពី $O$។ អាគុយម៉ង់ប្រាប់ថាវានៅ **ទិសណា**។

### និយមន័យ៖ អាគុយម៉ង់

ចំពោះ $z = a + bi \ne 0$ មានវ៉ិចទ័ររូបភាព $\overrightarrow{OM}$ មុំ $\varphi = (\overrightarrow{Ox}, \overrightarrow{OM})$ ហៅថា **អាគុយម៉ង់** នៃ $z$ តាងដោយ $\arg z$។ គេរក $\varphi$ ពីប្រព័ន្ធ៖

$$
\begin{cases} \cos\varphi = \dfrac{a}{r} \\[6pt] \sin\varphi = \dfrac{b}{r} \end{cases} \qquad r = \sqrt{a^2 + b^2}
$$

អាគុយម៉ង់មិនមានតែមួយទេ៖ $\arg z = \varphi + 2k\pi$, $k \in \mathbb{Z}$។ ចំនួន $z = 0$ **គ្មាន** អាគុយម៉ង់។

${plane({
  y: [-0.6, 2.4],
  cx: 0.9,
  caption: 'z = √3 + i៖ r = 2 និង φ = π/6',
  segments: [
    vec([Math.sqrt(3), 1], { color: 'violet', label: 'r = 2' }),
    seg([Math.sqrt(3), 0], [Math.sqrt(3), 1]), seg([0, 1], [Math.sqrt(3), 1]),
    ...arc(0.7, 0, PI / 6),
  ],
  points: [pt(Math.sqrt(3), 1, 'M(√3 + i)', 'violet'), { x: 0.72, y: 0.12, label: 'φ', color: 'amber' }],
})}

## ២. តារាងមុំពិសេស

ក្នុងលំហាត់ប្រឡង អាគុយម៉ង់ស្ទើរតែទាំងអស់កើតពីមុំបីនេះ៖

| $\varphi$ | $\frac{\pi}{6}$ | $\frac{\pi}{4}$ | $\frac{\pi}{3}$ |
| --- | --- | --- | --- |
| $\cos\varphi$ | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{1}{2}$ |
| $\sin\varphi$ | $\frac{1}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{3}}{2}$ |

## ៣. វិធីរកអាគុយម៉ង់ ៤ ជំហាន

1. គណនា $r = \sqrt{a^2 + b^2}$។
2. គណនា $\cos\varphi = \frac{a}{r}$ និង $\sin\varphi = \frac{b}{r}$។
3. រក **មុំយោង** $\alpha$ (មុំស្រួចដែល $\cos\alpha = \frac{|a|}{r}$, $\sin\alpha = \frac{|b|}{r}$)។
4. មើលសញ្ញា $a$ និង $b$ ដើម្បីដឹងកាដ្រង់ រួចប្រើតារាងខាងក្រោម។

| កាដ្រង់ | សញ្ញា $a$ | សញ្ញា $b$ | $\varphi$ |
| --- | --- | --- | --- |
| ទី១ | $+$ | $+$ | $\alpha$ |
| ទី២ | $-$ | $+$ | $\pi - \alpha$ |
| ទី៣ | $-$ | $-$ | $\pi + \alpha$ |
| ទី៤ | $+$ | $-$ | $-\alpha$ ឬ $2\pi - \alpha$ |

### ឧទាហរណ៍ ១៖ កាដ្រង់ទី១

$z = \sqrt{3} + i$: $r = 2$, $\cos\varphi = \frac{\sqrt{3}}{2}$, $\sin\varphi = \frac{1}{2}$ ⟹ $\varphi = \frac{\pi}{6}$។

### ឧទាហរណ៍ ២៖ កាដ្រង់ទី២

$z = -2 + 2i$: $r = 2\sqrt{2}$, $\cos\varphi = -\frac{\sqrt{2}}{2}$, $\sin\varphi = \frac{\sqrt{2}}{2}$។

មុំយោង $\alpha = \frac{\pi}{4}$ ⟹ $\varphi = \pi - \frac{\pi}{4} = \frac{3\pi}{4}$។

### ឧទាហរណ៍ ៣៖ កាដ្រង់ទី៣

$z = -1 - i\sqrt{3}$: $r = 2$, $\cos\varphi = -\frac{1}{2}$, $\sin\varphi = -\frac{\sqrt{3}}{2}$។

មុំយោង $\alpha = \frac{\pi}{3}$ ⟹ $\varphi = \pi + \frac{\pi}{3} = \frac{4\pi}{3}$ (ឬ $-\frac{2\pi}{3}$)។

### ឧទាហរណ៍ ៤៖ កាដ្រង់ទី៤

$z = 3 - 3i$: $r = 3\sqrt{2}$, $\cos\varphi = \frac{\sqrt{2}}{2}$, $\sin\varphi = -\frac{\sqrt{2}}{2}$ ⟹ $\varphi = -\frac{\pi}{4}$ (ឬ $\frac{7\pi}{4}$)។

${plane({
  y: [-4, 3.2],
  caption: 'អាគុយម៉ង់ក្នុងកាដ្រង់ទាំងបួន',
  segments: [
    vec([Math.sqrt(3), 1], { color: 'violet' }), vec([-2, 2], { color: 'cyan' }),
    vec([-1, -Math.sqrt(3)], { color: 'emerald' }), vec([3, -3], { color: 'rose' }),
    ...arc(0.9, 0, (3 * PI) / 4, { color: 'cyan' }),
    ...arc(0.6, 0, (4 * PI) / 3, { color: 'emerald' }),
    ...arc(1.2, 0, -PI / 4, { color: 'rose' }),
  ],
  points: [
    pt(Math.sqrt(3), 1, 'π/6', 'violet'), pt(-2, 2, '3π/4', 'cyan'),
    pt(-1, -Math.sqrt(3), '4π/3', 'emerald'), pt(3, -3, '−π/4', 'rose'),
  ],
})}

### កំហុសដែលជួបញឹកញាប់

ប្រើតែ $\tan\varphi = \frac{b}{a}$។ ចំពោះ $z = -1 - i\sqrt{3}$ គេបាន $\tan\varphi = \sqrt{3}$ រួចឆ្លើយ $\varphi = \frac{\pi}{3}$ — **ខុស** ព្រោះ $M$ នៅកាដ្រង់ទី៣។ ត្រូវពិនិត្យសញ្ញា $\cos$ **និង** $\sin$ ជានិច្ច។

## ៤. ករណីលើអ័ក្ស

| $z$ | ឧទាហរណ៍ | $\arg z$ |
| --- | --- | --- |
| ចំនួនពិតវិជ្ជមាន | $5$ | $0$ |
| ចំនួនពិតអវិជ្ជមាន | $-5$ | $\pi$ |
| $bi$ ដែល $b > 0$ | $2i$ | $\frac{\pi}{2}$ |
| $bi$ ដែល $b < 0$ | $-2i$ | $-\frac{\pi}{2}$ ឬ $\frac{3\pi}{2}$ |

## ៥. អាគុយម៉ង់នៃឆ្លាស់ និងផ្ទុយ

### រូបមន្ត៖ ឆ្លាស់ និងផ្ទុយ

បើ $\arg z = \varphi$ នោះ

$$
\arg\bar{z} = -\varphi, \qquad \arg(-z) = \varphi + \pi
$$

(ឆ្លុះធៀបនឹង $Ox$ ប្ដូរសញ្ញាមុំ ហើយឆ្លុះធៀបនឹង $O$ បង្វិលកន្លះជុំ)។

### ឧទាហរណ៍ ៥

ដោយ $\arg(\sqrt{3} + i) = \frac{\pi}{6}$ គេបាន $\arg(\sqrt{3} - i) = -\frac{\pi}{6}$ និង $\arg(-\sqrt{3} - i) = \frac{7\pi}{6}$។
`,
  practice: [
    [t`រកម៉ូឌុល និងអាគុយម៉ង់នៃ $1 - i\sqrt{3}$។`, t`$r = 2$; $\cos\varphi = \frac{1}{2}$, $\sin\varphi = -\frac{\sqrt{3}}{2}$ ⟹ $\varphi = -\frac{\pi}{3}$ (ឬ $\frac{5\pi}{3}$)។`],
    [t`រកម៉ូឌុល និងអាគុយម៉ង់នៃ $-\sqrt{6} + i\sqrt{2}$។`, t`$r = \sqrt{8} = 2\sqrt{2}$; $\cos\varphi = -\frac{\sqrt{3}}{2}$, $\sin\varphi = \frac{1}{2}$ ⟹ $\varphi = \frac{5\pi}{6}$។`],
    [t`រកអាគុយម៉ង់នៃ $-7i$, $-12$ និង $\sqrt{5}$។`, t`$-\frac{\pi}{2}$; $\pi$; $0$។`],
    [t`រកម៉ូឌុល និងអាគុយម៉ង់នៃ $-5 - 5i$។`, t`$r = 5\sqrt{2}$; កាដ្រង់ទី៣ មុំយោង $\frac{\pi}{4}$ ⟹ $\varphi = \frac{5\pi}{4}$។`],
    [t`គេដឹងថា $\arg z = \frac{2\pi}{5}$។ រក $\arg\bar{z}$ និង $\arg(-z)$។`, t`$-\frac{2\pi}{5}$ និង $\frac{2\pi}{5} + \pi = \frac{7\pi}{5}$។`],
  ],
  keyPoints: [
    t`$\arg z = (\overrightarrow{Ox}, \overrightarrow{OM})$ កំណត់ដោយ $\cos\varphi = \frac{a}{r}$ **និង** $\sin\varphi = \frac{b}{r}$។`,
    t`$\arg z$ កំណត់ត្រឹម $2k\pi$; $z = 0$ គ្មានអាគុយម៉ង់។`,
    t`កាដ្រង់៖ $\alpha$, $\pi - \alpha$, $\pi + \alpha$, $-\alpha$។`,
    t`$\arg\bar{z} = -\arg z$; $\arg(-z) = \arg z + \pi$។`,
  ],
  questions: [
    mc(t`អាគុយម៉ង់នៃ $2 + 2i\sqrt{3}$ គឺ៖`, [[t`$\frac{\pi}{3}$`, true], [t`$\frac{\pi}{6}$`, false], [t`$\frac{\pi}{4}$`, false], [t`$\frac{2\pi}{3}$`, false]], t`$r = 4$, $\cos\varphi = \frac{1}{2}$, $\sin\varphi = \frac{\sqrt{3}}{2}$។`),
    mc(t`អាគុយម៉ង់នៃ $-4 + 4i$ គឺ៖`, [[t`$\frac{3\pi}{4}$`, true], [t`$\frac{\pi}{4}$`, false], [t`$-\frac{\pi}{4}$`, false], [t`$\frac{5\pi}{4}$`, false]], 'កាដ្រង់ទី២ មុំយោង π/4។'),
    trueFalse(t`ចំនួន $z = 0$ មានអាគុយម៉ង់ស្មើ $0$។`, false, t`$z = 0$ គ្មានអាគុយម៉ង់ទេ ព្រោះវ៉ិចទ័រ $\overrightarrow{OM}$ ជាវ៉ិចទ័រសូន្យ។`),
    mc(t`$\cos\varphi = -\frac{1}{2}$ និង $\sin\varphi = -\frac{\sqrt{3}}{2}$ ⟹ $\varphi =$`, [[t`$\frac{4\pi}{3}$`, true], [t`$\frac{2\pi}{3}$`, false], [t`$\frac{\pi}{3}$`, false], [t`$-\frac{\pi}{3}$`, false]], 'កាដ្រង់ទី៣ មុំយោង π/3។'),
    numeric(t`អាគុយម៉ង់នៃ $6i$ ស្មើប៉ុន្មានដឺក្រេ (ក្នុងចន្លោះពី $0^\circ$ ដល់ $360^\circ$)?`, 90, t`$\frac{\pi}{2} = 90^\circ$។`, { tolerance: 0 }),
    trueFalse(t`$\frac{7\pi}{4}$ និង $-\frac{\pi}{4}$ ជាអាគុយម៉ង់នៃចំនួនកុំផ្លិចតែមួយ បើម៉ូឌុលស្មើគ្នា។`, true, t`ខុសគ្នា $2\pi$។`),
    mc(t`បើ $\arg z = \frac{\pi}{5}$ នោះ $\arg(-z) =$`, [[t`$\frac{6\pi}{5}$`, true], [t`$-\frac{\pi}{5}$`, false], [t`$\frac{4\pi}{5}$`, false], [t`$\frac{\pi}{5}$`, false]], t`$\varphi + \pi$។`),
    mc(t`រូបភាពនៃ $z = 2 - 7i$ ស្ថិតក្នុងកាដ្រង់ទី៖`, [['៤', true], ['១', false], ['២', false], ['៣', false]], t`$a > 0$, $b < 0$។`),
    numeric(t`អាគុយម៉ង់នៃ $-9$ ស្មើប៉ុន្មានដឺក្រេ (ក្នុងចន្លោះពី $0^\circ$ ដល់ $360^\circ$)?`, 180, t`ចំនួនពិតអវិជ្ជមាន៖ $\pi$។`, { tolerance: 0 }),
    fillBlank(t`បើ $\arg z = \frac{\pi}{7}$ នោះ $\arg\bar{z} = \frac{\square\pi}{7}$។ បំពេញ ______`, ['-1', '−1'], t`$\arg\bar{z} = -\varphi$។`),
  ],
});
