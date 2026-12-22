// ជំពូក១០ មេរៀនទី៧ — ទម្រង់ត្រីកោណមាត្រ (សៀវភៅថ្នាក់ទី១១ ទំព័រ ១៥១–១៥២)
import { arc, fillBlank, lesson, mc, numeric, plane, pt, seg, trueFalse, vec } from './helpers.mjs';

const t = String.raw;
const PI = Math.PI;

export default lesson({
  title: 'ទម្រង់ត្រីកោណមាត្រនៃចំនួនកុំផ្លិច',
  slug: 'adv-complex-polar',
  minutes: 55,
  pages: '១៥១–១៥២',
  objectives: [
    t`បំប្លែង $z = a + bi$ ទៅជា $z = r(\cos\varphi + i\sin\varphi)$ និងបំប្លែងត្រឡប់មកវិញ។`,
    'ស្គាល់ថាកន្សោមណាជាទម្រង់ត្រីកោណមាត្រពិតប្រាកដ និងកែកន្សោមដែលមិនទាន់ត្រឹមត្រូវ។',
    t`ស្គាល់សំណេរអ៊ិចស្ប៉ូណង់ស្យែល $re^{i\varphi}$ (ចំណេះដឹងបន្ថែម)។`,
  ],
  body: t`
> 🎯 «សរសេរជាទម្រង់ត្រីកោណមាត្រ» ជាសំណួរដែលជួបញឹកញាប់បំផុតអំពីចំនួនកុំផ្លិចក្នុងវិញ្ញាសាបាក់ឌុប។ ត្រូវហាត់ឱ្យស្ទាត់!

## ១. ពីទម្រង់ពីជគណិតទៅទម្រង់ត្រីកោណមាត្រ

ពី $\cos\varphi = \frac{a}{r}$ និង $\sin\varphi = \frac{b}{r}$ គេទាញបាន $a = r\cos\varphi$ និង $b = r\sin\varphi$។ ជំនួសក្នុង $z = a + bi$៖

### រូបមន្ត៖ ទម្រង់ត្រីកោណមាត្រ

$$
z = r(\cos\varphi + i\sin\varphi) \qquad r = |z| > 0, \; \varphi = \arg z
$$

${plane({
  y: [-0.8, 3.4],
  cx: -0.4,
  caption: 'z = −√3 + 3i៖ r = 2√3, φ = 2π/3',
  segments: [
    vec([-Math.sqrt(3), 3], { color: 'violet', label: 'r' }),
    seg([-Math.sqrt(3), 0], [-Math.sqrt(3), 3]), seg([0, 3], [-Math.sqrt(3), 3]),
    ...arc(0.8, 0, (2 * PI) / 3),
  ],
  points: [pt(-Math.sqrt(3), 3, 'M', 'violet'), { x: 0.42, y: 0.7, label: 'φ = 2π/3', color: 'amber' }],
})}

### ឧទាហរណ៍ ១

សរសេរ $z = -\sqrt{3} + 3i$ ជាទម្រង់ត្រីកោណមាត្រ។

- $r = \sqrt{3 + 9} = 2\sqrt{3}$។
- $\cos\varphi = \frac{-\sqrt{3}}{2\sqrt{3}} = -\frac{1}{2}$ និង $\sin\varphi = \frac{3}{2\sqrt{3}} = \frac{\sqrt{3}}{2}$ ⟹ កាដ្រង់ទី២ ⟹ $\varphi = \frac{2\pi}{3}$។

ដូចនេះ $z = 2\sqrt{3}\left(\cos\frac{2\pi}{3} + i\sin\frac{2\pi}{3}\right)$។

### ឧទាហរណ៍ ២៖ របៀបដាក់ $r$ ជាកត្តា

ដាក់ $r$ ជាកត្តា រួចសម្គាល់តម្លៃ $\cos$ និង $\sin$ ក្នុងវង់ក្រចក៖

$$
1 - i = \sqrt{2}\left(\frac{\sqrt{2}}{2} - i\frac{\sqrt{2}}{2}\right) = \sqrt{2}\left[\cos\left(-\frac{\pi}{4}\right) + i\sin\left(-\frac{\pi}{4}\right)\right]
$$

### ឧទាហរណ៍ ៣៖ ចំនួនលើអ័ក្ស

- $-5 = 5(\cos\pi + i\sin\pi)$
- $3i = 3\left(\cos\frac{\pi}{2} + i\sin\frac{\pi}{2}\right)$
- $1 = \cos 0 + i\sin 0$

## ២. ពីទម្រង់ត្រីកោណមាត្រទៅទម្រង់ពីជគណិត

គ្រាន់តែគណនាតម្លៃ $\cos\varphi$ និង $\sin\varphi$ រួចពន្លាត។

### ឧទាហរណ៍ ៤

$$
4\left(\cos\frac{5\pi}{6} + i\sin\frac{5\pi}{6}\right) = 4\left(-\frac{\sqrt{3}}{2} + \frac{1}{2}i\right) = -2\sqrt{3} + 2i
$$

## ៣. តើនេះជាទម្រង់ត្រីកោណមាត្រឬទេ?

### ចំណុចសំខាន់៖ លក្ខខណ្ឌបី

កន្សោម $r(\cos\varphi + i\sin\varphi)$ ជាទម្រង់ត្រីកោណមាត្រ លុះត្រាតែ៖

- $r > 0$
- មានសញ្ញា **បូក** រវាង $\cos$ និង $i\sin$ (ហើយ $\cos$ នៅមុខ)
- មុំក្នុង $\cos$ និង $\sin$ **ដូចគ្នា**

### រូបមន្ត៖ ឧបករណ៍កែកន្សោម

| ឃើញ | ប្រើ |
| --- | --- |
| $\cos\alpha - i\sin\alpha$ | $\cos(-\alpha) + i\sin(-\alpha)$ |
| $-(\cos\alpha + i\sin\alpha)$ | $\cos(\alpha + \pi) + i\sin(\alpha + \pi)$ |
| $-\cos\alpha + i\sin\alpha$ | $\cos(\pi - \alpha) + i\sin(\pi - \alpha)$ |
| $\sin\alpha + i\cos\alpha$ | $\cos\left(\frac{\pi}{2} - \alpha\right) + i\sin\left(\frac{\pi}{2} - \alpha\right)$ |

### ឧទាហរណ៍ ៥

- $3\left(\cos\frac{\pi}{5} - i\sin\frac{\pi}{5}\right) = 3\left[\cos\left(-\frac{\pi}{5}\right) + i\sin\left(-\frac{\pi}{5}\right)\right]$។
- $-2\left(\cos\frac{\pi}{7} + i\sin\frac{\pi}{7}\right) = 2\left(\cos\frac{8\pi}{7} + i\sin\frac{8\pi}{7}\right)$ — ម៉ូឌុលគឺ $2$ មិនមែន $-2$ ទេ។
- $\sin\frac{\pi}{9} + i\cos\frac{\pi}{9} = \cos\frac{7\pi}{18} + i\sin\frac{7\pi}{18}$ (ព្រោះ $\frac{\pi}{2} - \frac{\pi}{9} = \frac{7\pi}{18}$)។

### ឧទាហរណ៍ ៦៖ ប្រើមុំពាក់កណ្ដាល

សរសេរ $z = 1 + \cos\frac{\pi}{4} + i\sin\frac{\pi}{4}$ ជាទម្រង់ត្រីកោណមាត្រ។

ប្រើ $1 + \cos\theta = 2\cos^2\frac{\theta}{2}$ និង $\sin\theta = 2\sin\frac{\theta}{2}\cos\frac{\theta}{2}$ ជាមួយ $\theta = \frac{\pi}{4}$៖

$$
z = 2\cos^2\frac{\pi}{8} + 2i\sin\frac{\pi}{8}\cos\frac{\pi}{8} = 2\cos\frac{\pi}{8}\left(\cos\frac{\pi}{8} + i\sin\frac{\pi}{8}\right)
$$

ដោយ $2\cos\frac{\pi}{8} > 0$ វាជាទម្រង់ត្រីកោណមាត្រ។

## ៤. ចំណេះដឹងបន្ថែម៖ សំណេរអ៊ិចស្ប៉ូណង់ស្យែល

ក្នុងជំពូកទី៥ (សមីការឌីផេរ៉ង់ស្យែល) យើងជួបរូបមន្តអយល័រ $e^{i\varphi} = \cos\varphi + i\sin\varphi$។ ដូច្នេះ $z = re^{i\varphi}$។ ឧទាហរណ៍ $1 - i = \sqrt{2}e^{-i\pi/4}$ និង $e^{i\pi} = -1$។

> ⚠️ សៀវភៅសិក្សាប្រើទម្រង់ $r(\cos\varphi + i\sin\varphi)$។ បើវិញ្ញាសាសួររក «ទម្រង់ត្រីកោណមាត្រ» ត្រូវឆ្លើយជាទម្រង់នេះ។
`,
  practice: [
    [t`សរសេរ $z = 2 + 2i$ និង $w = -\sqrt{2} - i\sqrt{2}$ ជាទម្រង់ត្រីកោណមាត្រ។`, t`$z = 2\sqrt{2}\left(\cos\frac{\pi}{4} + i\sin\frac{\pi}{4}\right)$។ $w = 2\left(\cos\frac{5\pi}{4} + i\sin\frac{5\pi}{4}\right)$។`],
    [t`សរសេរ $6 - 2i\sqrt{3}$ ជាទម្រង់ត្រីកោណមាត្រ។`, t`$r = \sqrt{36 + 12} = 4\sqrt{3}$; $\cos\varphi = \frac{\sqrt{3}}{2}$, $\sin\varphi = -\frac{1}{2}$ ⟹ $4\sqrt{3}\left[\cos\left(-\frac{\pi}{6}\right) + i\sin\left(-\frac{\pi}{6}\right)\right]$។`],
    [t`សរសេរ $z$ ជាទម្រង់ពីជគណិត បើ $|z| = 6$ និង $\arg z = \frac{2\pi}{3}$។`, t`$6\left(-\frac{1}{2} + \frac{\sqrt{3}}{2}i\right) = -3 + 3i\sqrt{3}$។`],
    [t`សរសេរ $-4\left(\cos\frac{\pi}{10} + i\sin\frac{\pi}{10}\right)$ ជាទម្រង់ត្រីកោណមាត្រ។`, t`$4\left(\cos\frac{11\pi}{10} + i\sin\frac{11\pi}{10}\right)$។`],
    [t`សរសេរ $\sin\frac{\pi}{12} + i\cos\frac{\pi}{12}$ ជាទម្រង់ត្រីកោណមាត្រ។`, t`$\frac{\pi}{2} - \frac{\pi}{12} = \frac{5\pi}{12}$ ⟹ $\cos\frac{5\pi}{12} + i\sin\frac{5\pi}{12}$។`],
  ],
  keyPoints: [
    t`$z = r(\cos\varphi + i\sin\varphi)$ ដែល $r = |z|$ និង $\varphi = \arg z$។`,
    'លក្ខខណ្ឌ៖ r > 0 សញ្ញាបូក និងមុំដូចគ្នា។',
    t`$\cos\alpha - i\sin\alpha = \cos(-\alpha) + i\sin(-\alpha)$។`,
    t`មេគុណអវិជ្ជមាន៖ បន្ថែម $\pi$ ទៅមុំ។`,
  ],
  questions: [
    mc(t`ទម្រង់ត្រីកោណមាត្រនៃ $1 + i\sqrt{3}$ គឺ៖`, [[t`$2\left(\cos\frac{\pi}{3} + i\sin\frac{\pi}{3}\right)$`, true], [t`$2\left(\cos\frac{\pi}{6} + i\sin\frac{\pi}{6}\right)$`, false], [t`$4\left(\cos\frac{\pi}{3} + i\sin\frac{\pi}{3}\right)$`, false], [t`$2\left(\sin\frac{\pi}{3} + i\cos\frac{\pi}{3}\right)$`, false]], t`$r = 2$, $\varphi = \frac{\pi}{3}$។`),
    mc(t`$2\left(\cos\frac{3\pi}{4} + i\sin\frac{3\pi}{4}\right) =$`, [[t`$-\sqrt{2} + i\sqrt{2}$`, true], [t`$\sqrt{2} + i\sqrt{2}$`, false], [t`$-\sqrt{2} - i\sqrt{2}$`, false], [t`$-1 + i$`, false]], t`$\cos\frac{3\pi}{4} = -\frac{\sqrt{2}}{2}$, $\sin\frac{3\pi}{4} = \frac{\sqrt{2}}{2}$។`),
    trueFalse(t`$-3\left(\cos\frac{\pi}{8} + i\sin\frac{\pi}{8}\right)$ ជាទម្រង់ត្រីកោណមាត្រ។`, false, t`$r$ ត្រូវតែវិជ្ជមាន។`),
    mc(t`កន្សោមណាជាទម្រង់ត្រីកោណមាត្រ?`, [[t`$5\left(\cos\frac{\pi}{9} + i\sin\frac{\pi}{9}\right)$`, true], [t`$5\left(\cos\frac{\pi}{9} - i\sin\frac{\pi}{9}\right)$`, false], [t`$5\left(\cos\frac{\pi}{9} + i\sin\frac{2\pi}{9}\right)$`, false], [t`$5\left(\sin\frac{\pi}{9} + i\cos\frac{\pi}{9}\right)$`, false]], 'r > 0 សញ្ញាបូក និងមុំដូចគ្នា។'),
    numeric(t`ម៉ូឌុលនៃ $-7\left(\cos\frac{\pi}{5} + i\sin\frac{\pi}{5}\right)$ ស្មើប៉ុន្មាន?`, 7, t`$|-7| \times 1$។`, { tolerance: 0 }),
    mc(t`$\cos\frac{\pi}{7} - i\sin\frac{\pi}{7}$ មានអាគុយម៉ង់៖`, [[t`$-\frac{\pi}{7}$`, true], [t`$\frac{\pi}{7}$`, false], [t`$\frac{8\pi}{7}$`, false], [t`$\frac{6\pi}{7}$`, false]], t`$\cos(-\alpha) + i\sin(-\alpha)$។`),
    numeric(t`ផ្នែកពិតនៃ $10\left(\cos\frac{\pi}{3} + i\sin\frac{\pi}{3}\right)$?`, 5, t`$10 \times \frac{1}{2}$។`, { tolerance: 0 }),
    trueFalse(t`$-2 = 2(\cos\pi + i\sin\pi)$។`, true, t`$\cos\pi = -1$, $\sin\pi = 0$។`),
    mc(t`$\sin\frac{\pi}{6} + i\cos\frac{\pi}{6}$ មានអាគុយម៉ង់៖`, [[t`$\frac{\pi}{3}$`, true], [t`$\frac{\pi}{6}$`, false], [t`$-\frac{\pi}{6}$`, false], [t`$\frac{2\pi}{3}$`, false]], t`$\frac{\pi}{2} - \frac{\pi}{6} = \frac{\pi}{3}$។`),
    fillBlank(t`$4i = 4\left(\cos\frac{\pi}{\square} + i\sin\frac{\pi}{\square}\right)$។ បំពេញ ______`, ['2'], t`$\arg(4i) = \frac{\pi}{2}$។`),
  ],
});
