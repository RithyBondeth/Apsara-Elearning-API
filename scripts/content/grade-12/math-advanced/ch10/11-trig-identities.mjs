// ជំពូក១០ មេរៀនទី១១ — អនុវត្តន៍រូបមន្តដឺម័រក្នុងត្រីកោណមាត្រ (សៀវភៅថ្នាក់ទី១១ ទំព័រ ១៦៧–១៦៨)
import { fillBlank, lesson, mc, numeric, trueFalse } from './helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'អនុវត្តន៍រូបមន្តដឺម័រក្នុងត្រីកោណមាត្រ',
  slug: 'adv-de-moivre-trig-identities',
  minutes: 45,
  pages: '១៦៧–១៦៨',
  objectives: [
    t`សរសេរ $\cos n\varphi$ និង $\sin n\varphi$ ជាអនុគមន៍នៃ $\cos\varphi$ និង $\sin\varphi$។`,
    t`បំប្លែង $\cos^n\varphi$ និង $\sin^n\varphi$ ជាផលបូកនៃ $\cos k\varphi$ ឬ $\sin k\varphi$ (ចំណេះដឹងបន្ថែម)។`,
    'ប្រើលទ្ធផលនេះដើម្បីគណនាអាំងតេក្រាល។',
  ],
  body: t`
## ១. គំនិតសំខាន់

គណនា $(\cos\varphi + i\sin\varphi)^n$ តាម **ពីររបៀប**៖

1. តាម **ទ្វេធា** (ពន្លាត)
2. តាម **រូបមន្តដឺម័រ**៖ $\cos n\varphi + i\sin n\varphi$

រួចប្រៀបធៀបផ្នែកពិត និងផ្នែកនិមិត្ត។ សមភាពមួយក្នុង $\mathbb{C}$ ផ្ដល់រូបមន្តត្រីកោណមាត្រ **ពីរ** ក្នុងពេលតែមួយ។ ដើម្បីសរសេរខ្លី តាង $c = \cos\varphi$ និង $s = \sin\varphi$។

## ២. រូបមន្តមុំទ្វេ និងមុំត្រីគុណ

### ឧទាហរណ៍ ១៖ $n = 2$

$(c + is)^2 = c^2 - s^2 + 2ics$ ⟹ $\cos 2\varphi = c^2 - s^2$ និង $\sin 2\varphi = 2sc$ (រូបមន្តដែលយើងស្គាល់រួចហើយ)។

### ឧទាហរណ៍ ២៖ $n = 3$

$(c + is)^3 = c^3 + 3c^2(is) + 3c(is)^2 + (is)^3 = (c^3 - 3cs^2) + i(3c^2s - s^3)$។

ជំនួស $s^2 = 1 - c^2$ (ក្នុងផ្នែកពិត) និង $c^2 = 1 - s^2$ (ក្នុងផ្នែកនិមិត្ត)៖

### រូបមន្ត៖ មុំត្រីគុណ

$$
\cos 3\varphi = 4\cos^3\varphi - 3\cos\varphi, \qquad \sin 3\varphi = 3\sin\varphi - 4\sin^3\varphi
$$

ចែកគ្នា (ចែកភាគយក និងភាគបែងនឹង $c^3$)៖ $\tan 3\varphi = \frac{3\tan\varphi - \tan^3\varphi}{1 - 3\tan^2\varphi}$។

### ឧទាហរណ៍ ៣៖ $n = 5$

មេគុណទ្វេធា $1, 5, 10, 10, 5, 1$។ ផ្នែកពិតបានពីស្វ័យគុណ **គូ** នៃ $is$៖

$$
\cos 5\varphi = c^5 - 10c^3s^2 + 5cs^4
$$

ជំនួស $s^2 = 1 - c^2$៖ $c^5 - 10c^3(1 - c^2) + 5c(1 - 2c^2 + c^4) = 16c^5 - 20c^3 + 5c$។

ផ្ទៀងផ្ទាត់ជាមួយ $\varphi = 0$: $16 - 20 + 5 = 1 = \cos 0$ ✓

> 💡 ផ្ទៀងផ្ទាត់រហ័ស៖ ជំនួស $\varphi = 0$ ក្នុងរូបមន្ត $\cos$ ត្រូវបាន $1$ និងក្នុងរូបមន្ត $\sin$ ត្រូវបាន $0$។

## ៣. ប្រើដោះស្រាយសមីការ

### ឧទាហរណ៍ ៤

ដោះស្រាយ $8x^3 - 6x = 1$។

តាង $x = \cos\varphi$: $8c^3 - 6c = 2(4c^3 - 3c) = 2\cos 3\varphi$ ⟹ $\cos 3\varphi = \frac{1}{2}$ ⟹ $3\varphi = \frac{\pi}{3} + 2k\pi$ ⟹ $\varphi = \frac{\pi}{9} + \frac{2k\pi}{3}$។

ឫសបី ($k = 0, 1, 2$)៖ $x = \cos\frac{\pi}{9}$, $\cos\frac{7\pi}{9}$, $\cos\frac{13\pi}{9}$។ សមីការដឺក្រេ $3$ មានឫសច្រើនបំផុត $3$ ដូច្នេះរកឃើញអស់ហើយ។

## ៤. ចំណេះដឹងបន្ថែម៖ ពីស្វ័យគុណទៅផលបូក

តាង $z = \cos\varphi + i\sin\varphi$ នោះ $\frac{1}{z} = \cos\varphi - i\sin\varphi$។ ដូច្នេះ៖

### រូបមន្ត៖ គូ z និង 1/z

$$
z^n + \frac{1}{z^n} = 2\cos n\varphi, \qquad z^n - \frac{1}{z^n} = 2i\sin n\varphi
$$

### ឧទាហរណ៍ ៥៖ $\cos^3\varphi$

$$
(2\cos\varphi)^3 = \left(z + \frac{1}{z}\right)^3 = \left(z^3 + \frac{1}{z^3}\right) + 3\left(z + \frac{1}{z}\right) = 2\cos 3\varphi + 6\cos\varphi
$$

ដូចនេះ $\cos^3\varphi = \frac{\cos 3\varphi + 3\cos\varphi}{4}$។

### ឧទាហរណ៍ ៦៖ $\cos^4\varphi$

$(2\cos\varphi)^4 = \left(z^4 + \frac{1}{z^4}\right) + 4\left(z^2 + \frac{1}{z^2}\right) + 6 = 2\cos 4\varphi + 8\cos 2\varphi + 6$

⟹ $\cos^4\varphi = \frac{\cos 4\varphi + 4\cos 2\varphi + 3}{8}$។

### ឧទាហរណ៍ ៧៖ អាំងតេក្រាល

$$
\int_0^{\pi/2}\cos^3 x\,dx = \frac{1}{4}\left[\frac{\sin 3x}{3} + 3\sin x\right]_0^{\pi/2} = \frac{1}{4}\left(-\frac{1}{3} + 3\right) = \frac{2}{3}
$$

### កំហុសដែលជួបញឹកញាប់

- ភ្លេចថា $(is)^2 = -s^2$, $(is)^3 = -is^3$ និង $(is)^4 = s^4$។
- ច្រឡំ $\cos 3\varphi$ ជាមួយ $\cos^3\varphi$ ឬ $3\cos\varphi$។
`,
  practice: [
    [t`ប្រើ $n = 4$ សរសេរ $\cos 4\varphi$ ជាអនុគមន៍នៃ $\cos\varphi$។`, t`$\cos 4\varphi = c^4 - 6c^2s^2 + s^4 = c^4 - 6c^2(1 - c^2) + (1 - c^2)^2 = 8c^4 - 8c^2 + 1$។`],
    [t`បើ $\cos\varphi = \frac{1}{3}$ គណនា $\cos 3\varphi$។`, t`$4 \times \frac{1}{27} - 3 \times \frac{1}{3} = \frac{4}{27} - 1 = -\frac{23}{27}$។`],
    [t`បំប្លែង $\sin^3\varphi$ ជាផលបូកនៃ $\sin$។`, t`ពី $\sin 3\varphi = 3\sin\varphi - 4\sin^3\varphi$ ⟹ $\sin^3\varphi = \frac{3\sin\varphi - \sin 3\varphi}{4}$។`],
    [t`គណនា $\int_0^{\pi}\cos^4 x\,dx$។`, t`$\frac{1}{8}\left[\frac{\sin 4x}{4} + 2\sin 2x + 3x\right]_0^{\pi} = \frac{3\pi}{8}$។`],
    [t`ដោះស្រាយ $4x^3 - 3x = 0$ ដោយតាង $x = \cos\varphi$។`, t`$\cos 3\varphi = 0$ ⟹ $\varphi = \frac{\pi}{6} + \frac{k\pi}{3}$ ⟹ $x = \frac{\sqrt{3}}{2}, 0, -\frac{\sqrt{3}}{2}$ (ផ្ទៀងផ្ទាត់៖ $x(4x^2 - 3) = 0$ ✓)។`],
  ],
  keyPoints: [
    'គណនាតាមទ្វេធា និងតាមដឺម័រ រួចប្រៀបធៀបផ្នែកពិត និងផ្នែកនិមិត្ត។',
    t`$\cos 3\varphi = 4\cos^3\varphi - 3\cos\varphi$; $\sin 3\varphi = 3\sin\varphi - 4\sin^3\varphi$។`,
    t`$z + \frac{1}{z} = 2\cos\varphi$; $z^n + \frac{1}{z^n} = 2\cos n\varphi$ ពេល $|z| = 1$។`,
    t`$\cos^3\varphi = \frac{\cos 3\varphi + 3\cos\varphi}{4}$ ងាយក្នុងការគណនាអាំងតេក្រាល។`,
  ],
  questions: [
    mc(t`$\cos 3\varphi =$`, [[t`$4\cos^3\varphi - 3\cos\varphi$`, true], [t`$3\cos\varphi - 4\cos^3\varphi$`, false], [t`$\cos^3\varphi$`, false], [t`$3\cos\varphi$`, false]], t`ជំនួស $\varphi = 0$: $4 - 3 = 1$ ✓`),
    mc(t`ផ្នែកនិមិត្តនៃ $(\cos\varphi + i\sin\varphi)^3$ គឺ៖`, [[t`$\sin 3\varphi$`, true], [t`$\sin^3\varphi$`, false], [t`$\cos 3\varphi$`, false], [t`$3\sin\varphi$`, false]], 'តាមរូបមន្តដឺម័រ។'),
    numeric(t`បើ $\cos\varphi = \frac{1}{2}$ គណនា $\cos 3\varphi$ តាមរូបមន្តមុំត្រីគុណ។`, -1, t`$4 \times \frac{1}{8} - \frac{3}{2} = -1$ (ត្រូវគ្នានឹង $\cos\pi$)។`, { tolerance: 0 }),
    trueFalse(t`$(i\sin\varphi)^4 = \sin^4\varphi$។`, true, t`$i^4 = 1$។`),
    mc(t`បើ $z = \cos\varphi + i\sin\varphi$ នោះ $z^5 + \frac{1}{z^5} =$`, [[t`$2\cos 5\varphi$`, true], [t`$2i\sin 5\varphi$`, false], [t`$10\cos\varphi$`, false], [t`$2\cos^5\varphi$`, false]], t`$z^n + \frac{1}{z^n} = 2\cos n\varphi$។`),
    mc(t`$\cos^3\varphi =$`, [[t`$\frac{\cos 3\varphi + 3\cos\varphi}{4}$`, true], [t`$\frac{\cos 3\varphi - 3\cos\varphi}{4}$`, false], [t`$\cos 3\varphi$`, false], [t`$\frac{3\cos 3\varphi + \cos\varphi}{4}$`, false]], t`ទាញពី $\cos 3\varphi = 4\cos^3\varphi - 3\cos\varphi$។`),
    numeric(t`មេគុណនៃ $\cos^5\varphi$ ក្នុង $\cos 5\varphi$ ពេលសរសេរតាម $\cos\varphi$?`, 16, t`$16c^5 - 20c^3 + 5c$។`, { tolerance: 0 }),
    trueFalse(t`$(i\sin\varphi)^3 = i\sin^3\varphi$។`, false, t`$i^3 = -i$ ⟹ $-i\sin^3\varphi$។`),
    numeric(t`បើ $\sin\varphi = 1$ គណនា $\sin 3\varphi$។`, -1, t`$3 - 4 = -1$។`, { tolerance: 0 }),
    fillBlank(t`$\cos 4\varphi = 8\cos^4\varphi - 8\cos^2\varphi +$ ______`, ['1'], t`ជំនួស $\varphi = 0$: $8 - 8 + 1 = 1$។`),
  ],
});
