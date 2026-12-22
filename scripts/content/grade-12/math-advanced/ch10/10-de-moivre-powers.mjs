// ជំពូក១០ មេរៀនទី១០ — ស្វ័យគុណទី n និងរូបមន្តដឺម័រ (សៀវភៅថ្នាក់ទី១១ ទំព័រ ១៦៤–១៦៧)
import { fillBlank, lesson, mc, numeric, plane, pt, trueFalse, vec, circle } from './helpers.mjs';

const t = String.raw;
const c = (r, a) => [r * Math.cos(a), r * Math.sin(a)];
const P = Math.PI / 6;

export default lesson({
  title: 'ស្វ័យគុណទី n នៃចំនួនកុំផ្លិច៖ រូបមន្តដឺម័រ',
  slug: 'adv-de-moivre-powers',
  minutes: 50,
  pages: '១៦៤–១៦៧',
  objectives: [
    t`ប្រើរូបមន្តដឺម័រ ដើម្បីគណនា $z^n$។`,
    t`បន្ថយមុំធំៗដោយដក $2k\pi$ មុនគណនា $\cos$ និង $\sin$។`,
    t`រក $n$ ដើម្បីឱ្យ $z^n$ ជាចំនួនពិត ឬចំនួននិមិត្ត។`,
  ],
  body: t`
## ១. ពីផលគុណទៅស្វ័យគុណ

តាមវិធានផលគុណ (ម៉ូឌុលគុណ អាគុយម៉ង់បូក) ចំពោះ $z = r(\cos\varphi + i\sin\varphi)$:

- $z^2 = z \cdot z = r^2(\cos 2\varphi + i\sin 2\varphi)$
- $z^3 = z^2 \cdot z = r^3(\cos 3\varphi + i\sin 3\varphi)$
- បន្តដូចនេះ រាល់ពេលគុណម្ដង ម៉ូឌុលគុណ $r$ និងមុំបូក $\varphi$។

### រូបមន្ត៖ ស្វ័យគុណទី n

$$
z^n = r^n(\cos n\varphi + i\sin n\varphi)
$$

ពេល $r = 1$ គេបាន **រូបមន្តដឺម័រ**៖

$$
(\cos\varphi + i\sin\varphi)^n = \cos n\varphi + i\sin n\varphi
$$

រូបមន្តនេះពិតចំពោះ $n$ ជាចំនួនគត់អវិជ្ជមានផងដែរ ($z \ne 0$)។

${plane({
  y: [-1.3, 1.3],
  caption: 'z = cos(π/6) + i sin(π/6)៖ ស្វ័យគុណ z, z², z³, ... ដើរលើរង្វង់ឯកតា ម្ដង π/6',
  segments: [
    ...circle(1, { dashed: true }),
    ...[1, 2, 3, 4, 5].map((k) => vec(c(1, k * P), { color: ['violet', 'cyan', 'rose', 'amber', 'emerald'][k - 1] })),
  ],
  points: [1, 2, 3, 4, 5].map((k) => pt(...c(1, k * P), ['z', 'z²', 'z³', 'z⁴', 'z⁵'][k - 1], ['violet', 'cyan', 'rose', 'amber', 'emerald'][k - 1])),
})}

## ២. វិធីគណនា $z^n$

1. សរសេរ $z$ ជាទម្រង់ត្រីកោណមាត្រ។
2. លើក $r$ ជាស្វ័យគុណ $n$ និងគុណមុំនឹង $n$។
3. បន្ថយមុំដោយដក (ឬបូក) ពហុគុណនៃ $2\pi$។
4. គណនា $\cos$, $\sin$ រួចសរសេរជាទម្រង់ពីជគណិត។

### ឧទាហរណ៍ ១

គណនា $(\sqrt{3} + i)^6$។

$\sqrt{3} + i = 2\left(\cos\frac{\pi}{6} + i\sin\frac{\pi}{6}\right)$ ⟹

$$
(\sqrt{3} + i)^6 = 2^6(\cos\pi + i\sin\pi) = -64
$$

### ឧទាហរណ៍ ២៖ បន្ថយមុំ

គណនា $(-2 + 2i)^6$។

- $-2 + 2i = 2\sqrt{2}\left(\cos\frac{3\pi}{4} + i\sin\frac{3\pi}{4}\right)$។
- $(2\sqrt{2})^6 = (\sqrt{8})^6 = 8^3 = 512$ និងមុំ $6 \times \frac{3\pi}{4} = \frac{9\pi}{2} = 4\pi + \frac{\pi}{2}$។
- ដូចនេះ $(-2 + 2i)^6 = 512\left(\cos\frac{\pi}{2} + i\sin\frac{\pi}{2}\right) = 512i$។

### ឧទាហរណ៍ ៣៖ ផលចែកមុន ស្វ័យគុណក្រោយ

គណនា $\left(\frac{1 + i\sqrt{3}}{1 + i}\right)^{12}$។

- $1 + i\sqrt{3}$: $r = 2$, $\varphi = \frac{\pi}{3}$; $1 + i$: $r = \sqrt{2}$, $\varphi = \frac{\pi}{4}$។
- ផលចែក៖ $r = \sqrt{2}$, $\varphi = \frac{\pi}{3} - \frac{\pi}{4} = \frac{\pi}{12}$។
- ស្វ័យគុណ៖ $(\sqrt{2})^{12} = 2^6 = 64$ និង $12 \times \frac{\pi}{12} = \pi$ ⟹ លទ្ធផល $-64$។

### ឧទាហរណ៍ ៤៖ និទស្សន្តអវិជ្ជមាន

$(1 + i)^{-4} = (\sqrt{2})^{-4}\left[\cos(-\pi) + i\sin(-\pi)\right] = -\frac{1}{4}$។

### កំហុសដែលជួបញឹកញាប់

- $(\sqrt{2})^{10} = 2^5 = 32$ មិនមែន $2^{10}$ ទេ។ ចាំថា $(\sqrt{2})^n = 2^{n/2}$។
- ភ្លេចលើកម៉ូឌុលជាស្វ័យគុណ ហើយគុណតែមុំ។
- ពន្លាត $(a + bi)^n = a^n + (bi)^n$ — ខុស!

## ៣. រកនិទស្សន្ត n

### ចំណុចសំខាន់៖ លក្ខខណ្ឌលើមុំ

បើ $\arg z = \varphi$ នោះ៖

- $z^n$ ជាចំនួនពិត ⟺ $\sin n\varphi = 0$ ⟺ $n\varphi = k\pi$។
- $z^n$ ជាចំនួននិមិត្ត ⟺ $\cos n\varphi = 0$ ⟺ $n\varphi = \frac{\pi}{2} + k\pi$។

### ឧទាហរណ៍ ៥

រក $n$ គត់វិជ្ជមានតូចបំផុត ដើម្បីឱ្យ $(\sqrt{3} + i)^n$ ជា (ក) ចំនួនពិត (ខ) ចំនួនពិត **វិជ្ជមាន**។

- (ក) $\frac{n\pi}{6} = k\pi$ ⟹ $n = 6k$ ⟹ តូចបំផុត $n = 6$ (តម្លៃ $-64$)។
- (ខ) $\frac{n\pi}{6} = 2k\pi$ ⟹ $n = 12k$ ⟹ តូចបំផុត $n = 12$ (តម្លៃ $2^{12} = 4096$)។

### ឧទាហរណ៍ ៦៖ បង្ហាញរូបមន្តទូទៅ

បង្ហាញថា $(1 + i)^n + (1 - i)^n = 2 \cdot 2^{n/2}\cos\frac{n\pi}{4}$។

$1 \pm i = \sqrt{2}\left[\cos\left(\pm\frac{\pi}{4}\right) + i\sin\left(\pm\frac{\pi}{4}\right)\right]$ ⟹ $(1 \pm i)^n = 2^{n/2}\left(\cos\frac{n\pi}{4} \pm i\sin\frac{n\pi}{4}\right)$។ បូកគ្នា ផ្នែកនិមិត្តបាត់ ⟹ បានរូបមន្តខាងលើ។
`,
  practice: [
    [t`គណនា $(1 - i)^{12}$។`, t`$(\sqrt{2})^{12} = 64$; មុំ $12 \times \left(-\frac{\pi}{4}\right) = -3\pi$ ⟹ $64\cos(-3\pi) = -64$។`],
    [t`គណនា $(-1 + i\sqrt{3})^7$។`, t`$r = 2$, $\varphi = \frac{2\pi}{3}$; $2^7 = 128$; $\frac{14\pi}{3} = 4\pi + \frac{2\pi}{3}$ ⟹ $128\left(-\frac{1}{2} + \frac{\sqrt{3}}{2}i\right) = -64 + 64i\sqrt{3}$។`],
    [t`គណនា $\left(\frac{\sqrt{2}}{2} + \frac{\sqrt{2}}{2}i\right)^{20}$។`, t`$\cos\frac{20\pi}{4} + i\sin\frac{20\pi}{4} = \cos 5\pi + i\sin 5\pi = -1$។`],
    [t`គណនា $\left(\frac{1 + i}{\sqrt{3} + i}\right)^{12}$។`, t`ម៉ូឌុល $\frac{\sqrt{2}}{2}$, មុំ $\frac{\pi}{4} - \frac{\pi}{6} = \frac{\pi}{12}$ ⟹ $\left(\frac{\sqrt{2}}{2}\right)^{12}\cos\pi = -\frac{1}{64}$។`],
    [t`រក $n$ គត់វិជ្ជមានតូចបំផុត ដើម្បីឱ្យ $(1 + i\sqrt{3})^n$ ជាចំនួនពិត។`, t`$\frac{n\pi}{3} = k\pi$ ⟹ $n = 3$ (តម្លៃ $-8$)។`],
    [t`ប្រើឧទាហរណ៍ ៦ គណនា $(1 + i)^{10} + (1 - i)^{10}$។`, t`$2 \cdot 2^5\cos\frac{10\pi}{4} = 64\cos\frac{5\pi}{2} = 0$។`],
  ],
  keyPoints: [
    t`$z^n = r^n(\cos n\varphi + i\sin n\varphi)$។`,
    t`រូបមន្តដឺម័រ៖ $(\cos\varphi + i\sin\varphi)^n = \cos n\varphi + i\sin n\varphi$។`,
    t`$(\sqrt{2})^n = 2^{n/2}$។`,
    t`បន្ថយមុំដោយដក $2k\pi$ មុនគណនាតម្លៃ។`,
    t`$z^n$ ពិត ⟺ $n\varphi = k\pi$។`,
  ],
  questions: [
    mc(t`$\left[2\left(\cos\frac{\pi}{10} + i\sin\frac{\pi}{10}\right)\right]^5 =$`, [[t`$32i$`, true], [t`$10i$`, false], [t`$32$`, false], [t`$-32$`, false]], t`$2^5\left(\cos\frac{\pi}{2} + i\sin\frac{\pi}{2}\right)$។`),
    numeric(t`គណនា $(1 + i)^8$។`, 16, t`$(\sqrt{2})^8 = 16$ មុំ $2\pi$។`, { tolerance: 0 }),
    trueFalse(t`$(\cos\varphi + i\sin\varphi)^n = \cos^n\varphi + i\sin^n\varphi$។`, false, t`ត្រូវគឺ $\cos n\varphi + i\sin n\varphi$។`),
    numeric(t`គណនា $(1 - i\sqrt{3})^3$។`, -8, t`$2^3(\cos(-\pi) + i\sin(-\pi)) = -8$។`, { tolerance: 0 }),
    mc(t`$(\sqrt{2})^{14} =$`, [[t`$128$`, true], [t`$2^{14}$`, false], [t`$14\sqrt{2}$`, false], [t`$64$`, false]], t`$2^{14/2} = 2^7$។`),
    mc(t`មុំ $\frac{17\pi}{4}$ ស្មើនឹងមុំណា (ត្រឹម $2k\pi$)?`, [[t`$\frac{\pi}{4}$`, true], [t`$\frac{3\pi}{4}$`, false], [t`$-\frac{\pi}{4}$`, false], [t`$\frac{5\pi}{4}$`, false]], t`$\frac{17\pi}{4} - 4\pi = \frac{\pi}{4}$។`),
    numeric(t`រក $n$ គត់វិជ្ជមានតូចបំផុត ដើម្បីឱ្យ $(1 + i)^n$ ជាចំនួនពិត។`, 4, t`$\frac{n\pi}{4} = k\pi$ ⟹ $n = 4$ (តម្លៃ $-4$)។`, { tolerance: 0 }),
    trueFalse(t`$\left(\cos\frac{\pi}{9} + i\sin\frac{\pi}{9}\right)^{18} = 1$។`, true, t`$18 \times \frac{\pi}{9} = 2\pi$។`),
    mc(t`$(-1 + i)^4 =$`, [[t`$-4$`, true], [t`$4$`, false], [t`$4i$`, false], [t`$-4i$`, false]], t`$(\sqrt{2})^4 = 4$ មុំ $3\pi$។`),
    fillBlank(t`បើ $|z| = 3$ នោះ $|z^4| =$ ______`, ['81'], t`$3^4 = 81$។`),
  ],
});
