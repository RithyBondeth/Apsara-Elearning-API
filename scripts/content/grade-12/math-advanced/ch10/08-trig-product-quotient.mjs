// ជំពូក១០ មេរៀនទី៨ — ផលគុណ និងផលចែកតាមទម្រង់ត្រីកោណមាត្រ (សៀវភៅថ្នាក់ទី១១ ទំព័រ ១៥២–១៥៨)
import { arc, fillBlank, lesson, mc, numeric, plane, pt, trueFalse, vec } from './helpers.mjs';

const t = String.raw;
const PI = Math.PI;
const c = (r, a) => [r * Math.cos(a), r * Math.sin(a)];

export default lesson({
  title: 'ផលគុណ និងផលចែកតាមទម្រង់ត្រីកោណមាត្រ',
  slug: 'adv-complex-trig-product-quotient',
  minutes: 50,
  pages: '១៥២–១៥៨',
  objectives: [
    'គណនាផលគុណ និងផលចែកដោយប្រើម៉ូឌុល និងអាគុយម៉ង់។',
    t`ប្រៀបធៀបទម្រង់ពីជគណិត និងទម្រង់ត្រីកោណមាត្រ ដើម្បីរកតម្លៃពិតនៃ $\cos$ និង $\sin$ ដូចជា $\frac{\pi}{12}$។`,
  ],
  body: t`
## ១. ផលគុណ

តាង $z_1 = r_1(\cos\varphi_1 + i\sin\varphi_1)$ និង $z_2 = r_2(\cos\varphi_2 + i\sin\varphi_2)$។ ពន្លាត៖

$$
z_1 z_2 = r_1 r_2\left[(\cos\varphi_1\cos\varphi_2 - \sin\varphi_1\sin\varphi_2) + i(\sin\varphi_1\cos\varphi_2 + \cos\varphi_1\sin\varphi_2)\right]
$$

ក្នុងវង់ក្រចក យើងស្គាល់រូបមន្តផលបូកមុំ $\cos(\varphi_1 + \varphi_2)$ និង $\sin(\varphi_1 + \varphi_2)$។

### រូបមន្ត៖ ផលគុណ

$$
z_1 z_2 = r_1 r_2\left[\cos(\varphi_1 + \varphi_2) + i\sin(\varphi_1 + \varphi_2)\right]
$$

**ម៉ូឌុលគុណគ្នា អាគុយម៉ង់បូកគ្នា។**

${plane({
  y: [-0.6, 3.6],
  caption: 'z₁ (r₁ = 2, φ₁ = π/6), z₂ (r₂ = 1.5, φ₂ = π/3)៖ z₁z₂ មាន r = 3 និង φ = π/2',
  segments: [
    vec(c(2, PI / 6), { color: 'violet' }), vec(c(1.5, PI / 3), { color: 'cyan' }), vec(c(3, PI / 2), { color: 'rose' }),
    ...arc(0.9, 0, PI / 6, { color: 'violet' }), ...arc(0.65, 0, PI / 3, { color: 'cyan' }), ...arc(1.2, 0, PI / 2, { color: 'rose' }),
  ],
  points: [pt(...c(2, PI / 6), 'z₁', 'violet'), pt(...c(1.5, PI / 3), 'z₂', 'cyan'), pt(...c(3, PI / 2), 'z₁z₂', 'rose')],
})}

### ឧទាហរណ៍ ១

$z_1 = 3\left(\cos\frac{\pi}{12} + i\sin\frac{\pi}{12}\right)$ និង $z_2 = 2\left(\cos\frac{\pi}{4} + i\sin\frac{\pi}{4}\right)$។

$$
z_1 z_2 = 6\left[\cos\left(\frac{\pi}{12} + \frac{\pi}{4}\right) + i\sin\left(\frac{\pi}{12} + \frac{\pi}{4}\right)\right] = 6\left(\cos\frac{\pi}{3} + i\sin\frac{\pi}{3}\right) = 3 + 3i\sqrt{3}
$$

## ២. ផលចែក

### រូបមន្ត៖ ផលចែក

ចំពោះ $z_2 \ne 0$៖

$$
\frac{z_1}{z_2} = \frac{r_1}{r_2}\left[\cos(\varphi_1 - \varphi_2) + i\sin(\varphi_1 - \varphi_2)\right]
$$

**ម៉ូឌុលចែកគ្នា អាគុយម៉ង់ដកគ្នា** (ភាគយក ដក ភាគបែង)។ ករណីពិសេស $\frac{1}{z} = \frac{1}{r}\left[\cos(-\varphi) + i\sin(-\varphi)\right]$។

### ឧទាហរណ៍ ២

$$
\frac{8\left(\cos\frac{3\pi}{4} + i\sin\frac{3\pi}{4}\right)}{2\left(\cos\frac{\pi}{12} + i\sin\frac{\pi}{12}\right)} = 4\left(\cos\frac{2\pi}{3} + i\sin\frac{2\pi}{3}\right) = -2 + 2i\sqrt{3}
$$

ព្រោះ $\frac{3\pi}{4} - \frac{\pi}{12} = \frac{9\pi - \pi}{12} = \frac{2\pi}{3}$។

### កំហុសដែលជួបញឹកញាប់

- គុណអាគុយម៉ង់គ្នា ($\varphi_1 \times \varphi_2$) ជំនួសឱ្យការបូក។
- បូកម៉ូឌុលគ្នា ជំនួសឱ្យការគុណ។
- ប្រើរូបមន្តផ្ទាល់លើ $\cos\varphi - i\sin\varphi$ ដោយមិនប្ដូរទៅមុំ $-\varphi$ ជាមុន។

## ៣. តម្លៃពិតនៃ $\cos$ និង $\sin$ មុំមិនធម្មតា

**គំនិត៖** គណនាផលគុណ (ឬផលចែក) តាម **ពីររបៀប** រួចប្រៀបធៀបផ្នែកពិត និងផ្នែកនិមិត្ត។

### ឧទាហរណ៍ ៣

គេមាន $z_1 = \sqrt{3} + i$ និង $z_2 = 1 - i$។ គណនា $z_1 z_2$ តាមពីររបៀប រួចទាញរក $\cos\frac{\pi}{12}$ និង $\sin\frac{\pi}{12}$។

**របៀបទី១ (ពីជគណិត)**៖

$$
z_1 z_2 = \sqrt{3} - i\sqrt{3} + i - i^2 = (\sqrt{3} + 1) + (1 - \sqrt{3})i
$$

**របៀបទី២ (ត្រីកោណមាត្រ)**៖ $z_1 = 2\left(\cos\frac{\pi}{6} + i\sin\frac{\pi}{6}\right)$, $z_2 = \sqrt{2}\left[\cos\left(-\frac{\pi}{4}\right) + i\sin\left(-\frac{\pi}{4}\right)\right]$

$$
z_1 z_2 = 2\sqrt{2}\left[\cos\left(-\frac{\pi}{12}\right) + i\sin\left(-\frac{\pi}{12}\right)\right] = 2\sqrt{2}\cos\frac{\pi}{12} - 2i\sqrt{2}\sin\frac{\pi}{12}
$$

**ប្រៀបធៀប**៖

$$
\cos\frac{\pi}{12} = \frac{\sqrt{3} + 1}{2\sqrt{2}} = \frac{\sqrt{6} + \sqrt{2}}{4}, \qquad \sin\frac{\pi}{12} = \frac{\sqrt{3} - 1}{2\sqrt{2}} = \frac{\sqrt{6} - \sqrt{2}}{4}
$$

> 💡 ផ្ទៀងផ្ទាត់៖ $\cos\frac{\pi}{12} \approx 0.966$ និង $\sin\frac{\pi}{12} \approx 0.259$ (ត្រូវគ្នានឹង $15^\circ$)។

## ៤. ពេលណាប្រើទម្រង់ណា?

| ប្រមាណវិធី | ទម្រង់ងាយ |
| --- | --- |
| បូក ដក | ពីជគណិត |
| គុណ ចែក (លេខតូច) | ពីជគណិត ឬត្រីកោណមាត្រ |
| ស្វ័យគុណធំ ឫសទី $n$ | ត្រីកោណមាត្រ |
| រកម៉ូឌុល និងអាគុយម៉ង់ | ត្រីកោណមាត្រ |
`,
  practice: [
    [t`គណនា $5\left(\cos\frac{\pi}{9} + i\sin\frac{\pi}{9}\right) \times 2\left(\cos\frac{2\pi}{9} + i\sin\frac{2\pi}{9}\right)$។`, t`$10\left(\cos\frac{\pi}{3} + i\sin\frac{\pi}{3}\right) = 5 + 5i\sqrt{3}$។`],
    [t`គណនា $\frac{12\left(\cos\frac{7\pi}{10} + i\sin\frac{7\pi}{10}\right)}{3\left(\cos\frac{\pi}{5} + i\sin\frac{\pi}{5}\right)}$។`, t`$\frac{7\pi}{10} - \frac{2\pi}{10} = \frac{\pi}{2}$ ⟹ $4i$។`],
    [t`គេមាន $z_1 = 1 + i\sqrt{3}$, $z_2 = 1 - i$។ រកម៉ូឌុល និងអាគុយម៉ង់នៃ $z_1 z_2$ និង $\frac{z_1}{z_2}$។`, t`$z_1$: $2$, $\frac{\pi}{3}$; $z_2$: $\sqrt{2}$, $-\frac{\pi}{4}$។ ផលគុណ៖ $2\sqrt{2}$, $\frac{\pi}{12}$។ ផលចែក៖ $\sqrt{2}$, $\frac{7\pi}{12}$។`],
    [t`ពីលំហាត់មុន ទាញរក $\cos\frac{7\pi}{12}$ ដោយគណនា $\frac{z_1}{z_2}$ ជាទម្រង់ពីជគណិត។`, t`$\frac{(1 + i\sqrt{3})(1 + i)}{2} = \frac{(1 - \sqrt{3}) + (1 + \sqrt{3})i}{2}$ ⟹ $\sqrt{2}\cos\frac{7\pi}{12} = \frac{1 - \sqrt{3}}{2}$ ⟹ $\cos\frac{7\pi}{12} = \frac{\sqrt{2} - \sqrt{6}}{4}$។`],
    [t`សរសេរ $\frac{1}{2\left(\cos\frac{\pi}{5} + i\sin\frac{\pi}{5}\right)}$ ជាទម្រង់ត្រីកោណមាត្រ។`, t`$\frac{1}{2}\left[\cos\left(-\frac{\pi}{5}\right) + i\sin\left(-\frac{\pi}{5}\right)\right]$។`],
  ],
  keyPoints: [
    'ផលគុណ៖ ម៉ូឌុលគុណ អាគុយម៉ង់បូក។',
    'ផលចែក៖ ម៉ូឌុលចែក អាគុយម៉ង់ដក។',
    t`$\arg(z_1 z_2) = \arg z_1 + \arg z_2$ និង $\arg\frac{z_1}{z_2} = \arg z_1 - \arg z_2$ (ត្រឹម $2k\pi$)។`,
    t`គណនាតាមពីររបៀប រួចប្រៀបធៀប ⟹ តម្លៃពិតនៃ $\cos$ និង $\sin$។`,
  ],
  questions: [
    mc(t`គុណ $4\left(\cos\frac{\pi}{5} + i\sin\frac{\pi}{5}\right)$ នឹង $3\left(\cos\frac{\pi}{10} + i\sin\frac{\pi}{10}\right)$ បាន៖`, [[t`$12\left(\cos\frac{3\pi}{10} + i\sin\frac{3\pi}{10}\right)$`, true], [t`$7\left(\cos\frac{3\pi}{10} + i\sin\frac{3\pi}{10}\right)$`, false], [t`$12\left(\cos\frac{\pi^2}{50} + i\sin\frac{\pi^2}{50}\right)$`, false], [t`$12\left(\cos\frac{\pi}{10} + i\sin\frac{\pi}{10}\right)$`, false]], 'ម៉ូឌុលគុណ អាគុយម៉ង់បូក។'),
    mc(t`បើ $\arg z_1 = \frac{5\pi}{6}$ និង $\arg z_2 = \frac{\pi}{3}$ នោះ $\arg\frac{z_1}{z_2} =$`, [[t`$\frac{\pi}{2}$`, true], [t`$\frac{7\pi}{6}$`, false], [t`$\frac{5\pi}{2}$`, false], [t`$-\frac{\pi}{2}$`, false]], t`$\frac{5\pi}{6} - \frac{2\pi}{6}$។`),
    trueFalse(t`ពេលគុណចំនួនកុំផ្លិចពីរ អាគុយម៉ង់គុណគ្នា។`, false, 'អាគុយម៉ង់បូកគ្នា ម៉ូឌុលទើបគុណគ្នា។'),
    numeric(t`$|z_1| = 10$, $|z_2| = 4$។ គណនា $\left|\frac{z_1}{z_2}\right|$។`, 2.5, t`$\frac{10}{4}$។`),
    mc(t`$2\left(\cos\frac{\pi}{8} + i\sin\frac{\pi}{8}\right) \times 3\left(\cos\frac{3\pi}{8} + i\sin\frac{3\pi}{8}\right) =$`, [[t`$6i$`, true], [t`$6$`, false], [t`$-6$`, false], [t`$5i$`, false]], t`$\frac{\pi}{8} + \frac{3\pi}{8} = \frac{\pi}{2}$។`),
    mc(t`បើ $\arg z = \frac{\pi}{9}$ នោះ $\arg\frac{1}{z} =$`, [[t`$-\frac{\pi}{9}$`, true], [t`$\frac{9}{\pi}$`, false], [t`$\frac{\pi}{9}$`, false], [t`$\frac{8\pi}{9}$`, false]], t`$\arg 1 - \arg z = 0 - \frac{\pi}{9}$។`),
    trueFalse(t`$\cos\frac{\pi}{12} = \frac{\sqrt{6} + \sqrt{2}}{4}$។`, true, t`$\approx 0.966 = \cos 15^\circ$។`),
    numeric(t`$\arg z_1 = 50^\circ$, $\arg z_2 = 70^\circ$។ $\arg(z_1 z_2)$ ស្មើប៉ុន្មានដឺក្រេ?`, 120, t`$50 + 70$។`, { tolerance: 0 }),
    mc(t`ដើម្បីគណនា $(1 + i)^{30}$ គួរប្រើទម្រង់៖`, [['ត្រីកោណមាត្រ', true], ['ពីជគណិត ដោយពន្លាតម្ដងមួយៗ', false], ['ក្រាប', false], ['ទសភាគ', false]], 'ស្វ័យគុណធំ ងាយក្នុងទម្រង់ត្រីកោណមាត្រ។'),
    fillBlank(t`គុណ $z$ នឹង $i$ បន្ថែម $\frac{\pi}{\square}$ ទៅអាគុយម៉ង់។ បំពេញ ______`, ['2'], t`$\arg i = \frac{\pi}{2}$ និង $|i| = 1$។`),
  ],
});
