// ជំពូក១០ មេរៀនទី៩ — បំលែងវិលជុំវិញគល់តម្រុយ (សៀវភៅថ្នាក់ទី១១ ទំព័រ ១៥៨–១៦១)
import { arc, fillBlank, lesson, mc, numeric, plane, pt, seg, trueFalse, vec } from './helpers.mjs';

const t = String.raw;
const PI = Math.PI;
const S3 = Math.sqrt(3);

export default lesson({
  title: 'បំលែងវិលជុំវិញគល់ក្នុងប្លង់កុំផ្លិច',
  slug: 'adv-complex-rotation',
  minutes: 45,
  pages: '១៥៨–១៦១',
  objectives: [
    t`ប្រើ $z' = (\cos\alpha + i\sin\alpha)z$ ដើម្បីរករូបភាពតាមបំលែងវិលផ្ចិត $O$ មុំ $\alpha$។`,
    t`រកមុំនៃបំលែងវិលពី $\frac{z'}{z}$។`,
    'សង់ការេ និងត្រីកោណសម័ង្សដោយប្រើចំនួនកុំផ្លិច។',
  ],
  body: t`
## ១. គុណនឹងចំនួនដែលមានម៉ូឌុល ១

ពិនិត្យ $z = r(\cos\varphi + i\sin\varphi)$ ហើយគុណនឹង $\cos\alpha + i\sin\alpha$៖

$$
(\cos\alpha + i\sin\alpha)z = r\left[\cos(\varphi + \alpha) + i\sin(\varphi + \alpha)\right]
$$

ម៉ូឌុល **មិនប្រែ** ហើយអាគុយម៉ង់ **បូក $\alpha$**។ ចំណុចវិលជុំវិញ $O$ ដោយមុំ $\alpha$!

### រូបមន្ត៖ បំលែងវិលផ្ចិត $O$

$M'(z')$ ជារូបភាពនៃ $M(z)$ តាមបំលែងវិលផ្ចិត $O$ មុំ $\alpha$ លុះត្រាតែ

$$
z' = (\cos\alpha + i\sin\alpha)z
$$

$\alpha > 0$: វិលច្រាសទ្រនិចនាឡិកា; $\alpha < 0$: វិលតាមទ្រនិចនាឡិកា។

### ចំណុចសំខាន់៖ មុំដែលប្រើញឹកញាប់

| មុំ $\alpha$ | គុណនឹង |
| --- | --- |
| $\frac{\pi}{2}$ | $i$ |
| $-\frac{\pi}{2}$ | $-i$ |
| $\pi$ | $-1$ |
| $\frac{\pi}{3}$ | $\frac{1}{2} + \frac{\sqrt{3}}{2}i$ |

## ២. រករូបភាព

### ឧទាហរណ៍ ១៖ វិល $90^\circ$

$M$ ជារូបភាពនៃ $z = 4 + 2i$។ រករូបភាព $M'$ តាមបំលែងវិលផ្ចិត $O$ មុំ $\frac{\pi}{2}$។

$z' = iz = i(4 + 2i) = 4i + 2i^2 = -2 + 4i$ ⟹ $M'(-2, 4)$។

${plane({
  y: [-1, 5],
  cx: 1,
  caption: 'គុណនឹង i = វិល 90° ច្រាសទ្រនិចនាឡិកា៖ M(4 + 2i) → M′(−2 + 4i)',
  segments: [
    vec([4, 2], { color: 'violet' }), vec([-2, 4], { color: 'rose' }),
    ...arc(1.4, Math.atan2(2, 4), Math.atan2(2, 4) + PI / 2),
  ],
  points: [pt(4, 2, 'M', 'violet'), pt(-2, 4, 'M′', 'rose'), { x: 0.75, y: 1.25, label: '90°', color: 'amber' }],
})}

### ឧទាហរណ៍ ២

$z = 2\sqrt{3} + 2i$ វិលមុំ $\frac{\pi}{3}$។

$z = 4\left(\cos\frac{\pi}{6} + i\sin\frac{\pi}{6}\right)$ ⟹ $z' = 4\left(\cos\frac{\pi}{2} + i\sin\frac{\pi}{2}\right) = 4i$។

## ៣. រកមុំនៃបំលែងវិល

ពី $z' = (\cos\alpha + i\sin\alpha)z$ ទាញបាន $\cos\alpha + i\sin\alpha = \frac{z'}{z}$ ⟹ $\alpha = \arg z' - \arg z$។

### ឧទាហរណ៍ ៣

$M(1 + i)$ វិលជុំវិញ $O$ ទៅ $M'(-\sqrt{2})$។ រកមុំវិល។

- ម៉ូឌុល៖ $|z| = \sqrt{2} = |z'|$ ✓ (លក្ខខណ្ឌចាំបាច់)
- មុំ៖ $\arg z' - \arg z = \pi - \frac{\pi}{4} = \frac{3\pi}{4}$។

### ចំណុចសំខាន់៖ ពេលម៉ូឌុលប្រែ

បើ $z' = kz(\cos\alpha + i\sin\alpha)$ ដែល $k > 0$ និង $k \ne 1$ នោះចំណុចវិលមុំ $\alpha$ **ហើយ** ចម្ងាយពី $O$ គុណនឹង $k$។ ឧទាហរណ៍ $z' = (1 + i)z$: វិល $\frac{\pi}{4}$ និងពង្រីក $\sqrt{2}$ ដង។

## ៤. អនុវត្តន៍៖ សង់រាងធរណីមាត្រ

### ឧទាហរណ៍ ៤៖ ត្រីកោណសម័ង្ស

$A$ ជារូបភាពនៃ $z_A = 2$។ រក $B$ (ខាងលើអ័ក្ស $Ox$) ដើម្បីឱ្យ $OAB$ ជាត្រីកោណសម័ង្ស។

$B$ បានមកពីវិល $A$ មុំ $\frac{\pi}{3}$: $z_B = 2\left(\frac{1}{2} + \frac{\sqrt{3}}{2}i\right) = 1 + i\sqrt{3}$។

${plane({
  y: [-0.6, 2.4],
  cx: 1,
  caption: 'ត្រីកោណសម័ង្ស OAB៖ B ជារូបភាពនៃ A តាមបំលែងវិលមុំ π/3',
  segments: [
    seg([0, 0], [2, 0], { color: 'violet', dashed: false }), seg([2, 0], [1, S3], { color: 'cyan', dashed: false }),
    seg([0, 0], [1, S3], { color: 'rose', dashed: false }), ...arc(0.45, 0, PI / 3),
  ],
  points: [pt(2, 0, 'A(2)', 'violet'), pt(1, S3, 'B(1 + i√3)', 'rose'), pt(0, 0, 'O', 'slate')],
})}

### ឧទាហរណ៍ ៥៖ ការេ

$A(1 + i)$ និង $B(4 + 2i)$។ រក $C$ និង $D$ ដើម្បីឱ្យ $ABCD$ ជាការេ (កំពូលរាប់ច្រាសទ្រនិចនាឡិកា)។

- $\overrightarrow{AB}$: $z_B - z_A = 3 + i$។
- $\overrightarrow{AD}$ បានមកពីវិល $\overrightarrow{AB}$ មុំ $\frac{\pi}{2}$: $i(3 + i) = -1 + 3i$។
- $z_D = z_A + (-1 + 3i) = 4i$ និង $z_C = z_B + (-1 + 3i) = 3 + 5i$។

> 📌 បន្ថែម៖ បើផ្ចិតវិលមិនមែន $O$ ទេ តែជា $C(c)$ គេប្រើ $z' - c = (\cos\alpha + i\sin\alpha)(z - c)$ — គំនិតដូចក្នុងឧទាហរណ៍ ៥។

### កំហុសដែលជួបញឹកញាប់

- ច្រឡំទិសវិល៖ មុំ $-\frac{\pi}{2}$ គឺគុណនឹង $-i$ មិនមែន $i$ ទេ។
- ភ្លេចពិនិត្យថា $|z'| = |z|$។ បើម៉ូឌុលខុសគ្នា វាមិនមែនជាបំលែងវិលសុទ្ធទេ។
`,
  practice: [
    [t`រករូបភាពនៃ $z = 3 - 5i$ តាមបំលែងវិលផ្ចិត $O$ មុំ $\frac{\pi}{2}$ និងមុំ $\pi$។`, t`$iz = 5 + 3i$; $-z = -3 + 5i$។`],
    [t`រក $z'$ បើ $M(z = 6)$ វិលផ្ចិត $O$ មុំ $-\frac{\pi}{3}$។`, t`$6\left(\frac{1}{2} - \frac{\sqrt{3}}{2}i\right) = 3 - 3i\sqrt{3}$។`],
    [t`$M(\sqrt{3} + i)$ វិលជុំវិញ $O$ ទៅ $M'(-1 + i\sqrt{3})$។ រកមុំ។`, t`$\frac{2\pi}{3} - \frac{\pi}{6} = \frac{\pi}{2}$ (ពិនិត្យ៖ $i(\sqrt{3} + i) = -1 + i\sqrt{3}$ ✓)។`],
    [t`បកស្រាយធរណីមាត្រនៃ $z' = (\sqrt{3} + i)z$។`, t`$\sqrt{3} + i = 2\left(\cos\frac{\pi}{6} + i\sin\frac{\pi}{6}\right)$ ⟹ វិលមុំ $\frac{\pi}{6}$ និងពង្រីក $2$ ដង។`],
    [t`$A(2)$ និង $B(5 + i)$។ រក $D$ ដើម្បីឱ្យ $ABCD$ ជាការេ (ច្រាសទ្រនិចនាឡិកា)។`, t`$i(3 + i) = -1 + 3i$ ⟹ $z_D = 2 - 1 + 3i = 1 + 3i$។`],
  ],
  keyPoints: [
    t`បំលែងវិលផ្ចិត $O$ មុំ $\alpha$: $z' = (\cos\alpha + i\sin\alpha)z$។`,
    t`គុណនឹង $i$ = វិល $90^\circ$ ច្រាសទ្រនិចនាឡិកា។`,
    t`មុំវិល $\alpha = \arg z' - \arg z$ ដោយ $|z'| = |z|$។`,
    t`ការេ៖ $\overrightarrow{AD} = i\,\overrightarrow{AB}$; សម័ង្ស៖ វិល $\frac{\pi}{3}$។`,
  ],
  questions: [
    mc(t`វិល $M(5 + i)$ ជុំវិញ $O$ មុំ $\frac{\pi}{2}$ បាន៖`, [[t`$-1 + 5i$`, true], [t`$1 - 5i$`, false], [t`$-5 - i$`, false], [t`$1 + 5i$`, false]], t`$i(5 + i) = -1 + 5i$។`),
    trueFalse('បំលែងវិលជុំវិញ O រក្សាម៉ូឌុលដដែល។', true, t`$|\cos\alpha + i\sin\alpha| = 1$។`),
    mc(t`គុណ $z$ នឹង $-i$ គឺវិល $M(z)$ ជុំវិញ $O$ មុំ៖`, [[t`$-\frac{\pi}{2}$`, true], [t`$\frac{\pi}{2}$`, false], [t`$\pi$`, false], [t`$-\pi$`, false]], t`$\arg(-i) = -\frac{\pi}{2}$។`),
    numeric(t`$z' = \left(\cos\frac{\pi}{5} + i\sin\frac{\pi}{5}\right)z$។ មុំវិលស្មើប៉ុន្មានដឺក្រេ?`, 36, t`$\frac{180}{5}$។`, { tolerance: 0 }),
    mc(t`$z' = (1 + i\sqrt{3})z$ គឺ៖`, [[t`វិល $\frac{\pi}{3}$ និងពង្រីក $2$ ដង`, true], [t`វិល $\frac{\pi}{3}$ ដោយមិនពង្រីក`, false], [t`វិល $\frac{\pi}{6}$ និងពង្រីក $2$ ដង`, false], [t`ពង្រីក $4$ ដង`, false]], t`$1 + i\sqrt{3} = 2\left(\cos\frac{\pi}{3} + i\sin\frac{\pi}{3}\right)$។`),
    mc(t`វិល $M(2i)$ មុំ $\pi$ ជុំវិញ $O$ បាន៖`, [[t`$-2i$`, true], [t`$2$`, false], [t`$-2$`, false], [t`$2i$`, false]], t`គុណនឹង $-1$។`),
    trueFalse(t`$M(3 + 4i)$ អាចវិលជុំវិញ $O$ ទៅ $M'(6i)$ បាន។`, false, t`$|z| = 5 \ne 6 = |z'|$។`),
    numeric(t`$M(4)$ វិលជុំវិញ $O$ ទៅ $M'(4i)$។ មុំវិលវិជ្ជមានតូចបំផុត (ដឺក្រេ)?`, 90, t`$\frac{z'}{z} = i$។`, { tolerance: 0 }),
    mc(t`$OAB$ ជាត្រីកោណសម័ង្ស $z_A = 4$ និង $B$ នៅខាងលើ $Ox$។ $z_B =$`, [[t`$2 + 2i\sqrt{3}$`, true], [t`$2\sqrt{3} + 2i$`, false], [t`$4i$`, false], [t`$2 + 2i$`, false]], t`$4\left(\frac{1}{2} + \frac{\sqrt{3}}{2}i\right)$។`),
    fillBlank(t`ការេ $ABCD$ (ច្រាសទ្រនិចនាឡិកា)៖ $\overrightarrow{AD}$ បានពី $\overrightarrow{AB}$ ដោយគុណនឹង ______`, ['i', '$i$'], t`វិល $\frac{\pi}{2}$។`),
  ],
});
