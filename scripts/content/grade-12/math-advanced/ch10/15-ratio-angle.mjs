// ជំពូក១០ មេរៀនទី១៥ — ផលធៀបជ្រុង និងមុំនៃត្រីកោណ (សៀវភៅថ្នាក់ទី១១ ទំព័រ ១៧៩–១៨១)
import { arc, fillBlank, lesson, mc, numeric, plane, pt, seg, trueFalse } from './helpers.mjs';

const t = String.raw;
const S3 = Math.sqrt(3);

export default lesson({
  title: 'ធរណីមាត្រ៖ ផលធៀបជ្រុង និងមុំនៃត្រីកោណ',
  slug: 'adv-complex-ratio-angle',
  minutes: 50,
  pages: '១៧៩–១៨១',
  objectives: [
    t`ប្រើ $\frac{z_C - z_A}{z_B - z_A}$ ដើម្បីរកផលធៀប $\frac{AC}{AB}$ និងមុំ $\angle BAC$។`,
    'កំណត់ប្រភេទត្រីកោណដោយការគណនាតែម្ដង។',
    'បង្ហាញថាបីចំណុចរត់ត្រង់គ្នា ឬបន្ទាត់ពីរកែងគ្នា។',
  ],
  body: t`
## ១. ផលចែកមួយ ព័ត៌មានពីរ

$\overrightarrow{AB}$ និង $\overrightarrow{AC}$ ជារូបភាពនៃ $z_B - z_A$ និង $z_C - z_A$។ តាមវិធានផលចែក៖

- ម៉ូឌុលនៃផលចែក = ផលធៀប **ប្រវែង**
- អាគុយម៉ង់នៃផលចែក = ផលដក **មុំ** = មុំពី $\overrightarrow{AB}$ ទៅ $\overrightarrow{AC}$

### រូបមន្ត៖ ផលធៀប និងមុំត្រង់ A

$$
\frac{AC}{AB} = \left|\frac{z_C - z_A}{z_B - z_A}\right|, \qquad (\overrightarrow{AB}, \overrightarrow{AC}) = \arg\frac{z_C - z_A}{z_B - z_A}
$$

មុំនេះ **មានទិសដៅ**៖ វិជ្ជមានពេលវិលច្រាសទ្រនិចនាឡិកាពី $AB$ ទៅ $AC$។ បើបានមុំអវិជ្ជមាន $-\theta$ នោះមុំធរណីមាត្រ $\angle BAC = \theta$។

## ២. ឧទាហរណ៍

### ឧទាហរណ៍ ១៖ កែងសមបាត

$A(1 + i)$, $B(5 + 3i)$, $C(-1 + 5i)$ (ត្រីកោណនៅមេរៀនមុន)។

$$
\frac{z_C - z_A}{z_B - z_A} = \frac{-2 + 4i}{4 + 2i} = \frac{(-2 + 4i)(4 - 2i)}{20} = \frac{20i}{20} = i
$$

$|i| = 1$ ⟹ $AC = AB$; $\arg i = \frac{\pi}{2}$ ⟹ $\angle BAC = 90^\circ$។ ការគណនា **តែម្ដង** ផ្ដល់ចម្លើយដូចមេរៀនមុនដែលត្រូវគណនាជ្រុងបី។

### ឧទាហរណ៍ ២៖ សម័ង្ស

$A(1)$, $B(3)$, $C(2 + i\sqrt{3})$៖

$\frac{z_C - z_A}{z_B - z_A} = \frac{1 + i\sqrt{3}}{2} = \cos\frac{\pi}{3} + i\sin\frac{\pi}{3}$ ⟹ $AC = AB$ និងមុំ $60^\circ$ ⟹ **សម័ង្ស**។

### ឧទាហរណ៍ ៣៖ ត្រីកោណ 30°–60°–90°

$A(2 + i)$, $B(6 + i)$, $C\left(3 + (1 + \sqrt{3})i\right)$។

$\frac{z_C - z_A}{z_B - z_A} = \frac{1 + i\sqrt{3}}{4} = \frac{1}{2}\left(\cos\frac{\pi}{3} + i\sin\frac{\pi}{3}\right)$ ⟹ $AC = \frac{1}{2}AB$ និង $\angle BAC = 60^\circ$។

ដោយ $\cos 60^\circ = \frac{1}{2} = \frac{AC}{AB}$ ត្រីកោណនេះកែងត្រង់ $C$។ ផ្ទៀងផ្ទាត់៖ $AC^2 + BC^2 = 4 + 12 = 16 = AB^2$ ✓

${plane({
  y: [-0.6, 3.6],
  cx: 3.6,
  caption: 'AC = ½AB និងមុំ BAC = 60° ⟹ ត្រីកោណកែងត្រង់ C',
  segments: [
    seg([2, 1], [6, 1], { color: 'violet', dashed: false }), seg([2, 1], [3, 1 + S3], { color: 'cyan', dashed: false }),
    seg([3, 1 + S3], [6, 1], { color: 'rose', dashed: false }), ...arc(0.5, 0, Math.PI / 3, { at: [2, 1] }),
  ],
  points: [pt(2, 1, 'A', 'violet'), pt(6, 1, 'B', 'violet'), pt(3, 1 + S3, 'C', 'cyan')],
})}

## ៣. តារាងសម្គាល់

តាង $q = \frac{z_C - z_A}{z_B - z_A}$៖

### ចំណុចសំខាន់៖ អានលទ្ធផល q

| $q$ | សន្និដ្ឋាន |
| --- | --- |
| ចំនួនពិត | $A, B, C$ រត់ត្រង់គ្នា |
| ចំនួននិមិត្ត | ត្រីកោណកែងត្រង់ $A$ |
| $\pm i$ | កែងសមបាតត្រង់ $A$ |
| ម៉ូឌុលស្មើ $1$ (មិនមែនចំនួនពិត) | សមបាតត្រង់ $A$ |
| $\frac{1}{2} \pm \frac{\sqrt{3}}{2}i$ | សម័ង្ស |

### ឧទាហរណ៍ ៤៖ រត់ត្រង់គ្នា

$A(-1 - i)$, $B(1 + 2i)$, $C(5 + 8i)$៖ $q = \frac{6 + 9i}{2 + 3i} = 3$ ជាចំនួនពិត ⟹ បីចំណុចរត់ត្រង់គ្នា ហើយ $\overrightarrow{AC} = 3\overrightarrow{AB}$។

### ឧទាហរណ៍ ៥៖ បន្ទាត់កែងគ្នា

$A(0)$, $B(3 + 2i)$, $C(1 + 4i)$, $D(5 - 2i)$។ តើ $AB$ កែងនឹង $CD$ ឬទេ?

$\frac{z_D - z_C}{z_B - z_A} = \frac{4 - 6i}{3 + 2i} = \frac{(4 - 6i)(3 - 2i)}{13} = \frac{12 - 8i - 18i + 12i^2}{13} = \frac{-26i}{13} = -2i$

ជាចំនួននិមិត្ត ⟹ $AB \perp CD$ និង $CD = 2AB$។

### កំហុសដែលជួបញឹកញាប់

- ដាក់ភាគយក/ភាគបែងបញ្ច្រាស៖ $\frac{z_B - z_A}{z_C - z_A}$ ផ្ដល់ $\frac{AB}{AC}$ និងមុំ $-\theta$។
- ភ្លេចដកចំណុចកំពូល $A$ ទាំងនៅភាគយក និងភាគបែង។
`,
  practice: [
    [t`$A(0)$, $B(2 + i)$, $C(-1 + 2i)$។ គណនា $q$ និងកំណត់ប្រភេទ $ABC$។`, t`$q = \frac{-1 + 2i}{2 + i} = \frac{(-1 + 2i)(2 - i)}{5} = \frac{5i}{5} = i$ ⟹ កែងសមបាតត្រង់ $A$។`],
    [t`បង្ហាញថា $A(2 - i)$, $B(4)$, $C(10 + 3i)$ រត់ត្រង់គ្នា។`, t`$q = \frac{8 + 4i}{2 + i} = 4$ ជាចំនួនពិត ⟹ រត់ត្រង់គ្នា។`],
    [t`$A(1 + 2i)$, $B(4 + 2i)$, $C(1 + 8i)$។ គណនា $\frac{AC}{AB}$ និង $\angle BAC$។`, t`$q = \frac{6i}{3} = 2i$ ⟹ $\frac{AC}{AB} = 2$ និង $\angle BAC = 90^\circ$។`],
    [t`$A(0)$, $B(2)$, $C(\sqrt{3} + i)$។ គណនា $\angle BAC$ និងប្រភេទត្រីកោណ។`, t`$q = \frac{\sqrt{3} + i}{2} = \cos\frac{\pi}{6} + i\sin\frac{\pi}{6}$ ⟹ មុំ $30^\circ$ និង $AC = AB$ ⟹ សមបាតត្រង់ $A$។`],
    [t`រកចំនួនពិត $m$ ដើម្បីឱ្យ $A(1)$, $B(3 + 2i)$, $C(6 + mi)$ រត់ត្រង់គ្នា។`, t`$q = \frac{5 + mi}{2 + 2i} = \frac{(5 + mi)(1 - i)}{4} = \frac{(5 + m) + (m - 5)i}{4}$ ⟹ $m = 5$។`],
  ],
  keyPoints: [
    t`$q = \frac{z_C - z_A}{z_B - z_A}$: $|q| = \frac{AC}{AB}$ និង $\arg q = (\overrightarrow{AB}, \overrightarrow{AC})$។`,
    t`$q$ ពិត ⟹ រត់ត្រង់គ្នា; $q$ និមិត្ត ⟹ កែង។`,
    t`$q = \pm i$ ⟹ កែងសមបាត; $q = \frac{1}{2} \pm \frac{\sqrt{3}}{2}i$ ⟹ សម័ង្ស។`,
    'ត្រូវដកចំណុចកំពូលជានិច្ច។',
  ],
  questions: [
    mc(t`បើ $\frac{z_C - z_A}{z_B - z_A} = -i$ នោះ $ABC$ ជាត្រីកោណ៖`, [[t`កែងសមបាតត្រង់ $A$`, true], ['សម័ង្ស', false], [t`កែងត្រង់ $B$`, false], ['មិនមែនត្រីកោណ (រត់ត្រង់គ្នា)', false]], t`ម៉ូឌុល $1$ មុំ $-90^\circ$។`),
    trueFalse(t`បើ $\frac{z_C - z_A}{z_B - z_A}$ ជាចំនួនពិត នោះ $A, B, C$ រត់ត្រង់គ្នា។`, true, t`មុំស្មើ $0$ ឬ $\pi$។`),
    numeric(t`$q = \frac{z_C - z_A}{z_B - z_A} = 3i$។ គណនា $\frac{AC}{AB}$។`, 3, t`$|3i| = 3$។`, { tolerance: 0 }),
    numeric(t`$q = 1 + i$។ មុំ $\angle BAC$ ស្មើប៉ុន្មានដឺក្រេ?`, 45, t`$\arg(1 + i) = \frac{\pi}{4}$។`, { tolerance: 0 }),
    mc(t`$A(0)$, $B(1 + i)$, $C(4 + 4i)$៖`, [['រត់ត្រង់គ្នា', true], ['ត្រីកោណកែង', false], ['ត្រីកោណសម័ង្ស', false], ['ត្រីកោណសមបាត', false]], t`$q = 4$ ជាចំនួនពិត។`),
    mc(t`មុំ $(\overrightarrow{BA}, \overrightarrow{BC})$ គឺ៖`, [[t`$\arg\frac{z_C - z_B}{z_A - z_B}$`, true], [t`$\arg\frac{z_C - z_A}{z_B - z_A}$`, false], [t`$\arg\frac{z_A - z_B}{z_C - z_B}$`, false], [t`$\arg(z_C z_A)$`, false]], t`កំពូលគឺ $B$ ដូច្នេះដក $z_B$។`),
    trueFalse(t`$q = \frac{1}{2} + \frac{\sqrt{3}}{2}i$ បញ្ជាក់ថា $ABC$ ជាត្រីកោណសម័ង្ស។`, true, t`$AC = AB$ និងមុំ $60^\circ$។`),
    mc(t`$A(1)$, $B(2 + i)$, $C(-1 + 2i)$៖ $q =$`, [[t`$2i$`, true], [t`$-2i$`, false], [t`$2$`, false], [t`$i$`, false]], t`$\frac{-2 + 2i}{1 + i} = \frac{(-2 + 2i)(1 - i)}{2} = \frac{4i}{2} = 2i$។`),
    numeric(t`$A(0)$, $B(4)$, $C(2 + 2i\sqrt{3})$។ $\angle BAC$ ស្មើប៉ុន្មានដឺក្រេ?`, 60, t`$q = \frac{1}{2} + \frac{\sqrt{3}}{2}i$។`, { tolerance: 0 }),
    fillBlank(t`$\left|\frac{z_C - z_A}{z_B - z_A}\right| = 1$ ⟹ $AC =$ ______`, ['AB', '$AB$'], 'ផលធៀបជ្រុងស្មើ ១។'),
  ],
});
