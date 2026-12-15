// ជំពូក៩ មេរៀនទី១ — ទំនាក់ទំនងរវាងកូអរដោនេដេកាត និងកូអរដោនេប៉ូលែ (សៀវភៅ ទំព័រ ២៤៣–២៤៤)
import { fillBlank, lesson, mc, numeric, trueFalse } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'បំប្លែងរវាងកូអរដោនេប៉ូលែ និងកូអរដោនេដេកាត',
  slug: 'adv-polar-cartesian',
  minutes: 50,
  pages: '២៤៣–២៤៤',
  objectives: [
    t`ប្រើ $x = r\cos\theta$, $y = r\sin\theta$, $r^2 = x^2 + y^2$, $\tan\theta = \frac{y}{x}$។`,
    'បំប្លែងចំណុចពីប៉ូលែទៅដេកាត និងច្រាសមកវិញ ដោយពិនិត្យកាដ្រង់។',
    'បំប្លែងសមីការដេកាតទៅប៉ូលែ និងសមីការប៉ូលែទៅដេកាត។',
  ],
  body: t`
## ១. រូបមន្ត

ដាក់ប៉ូលត្រួតលើគល់ $O$ និងអ័ក្សប៉ូលែត្រួតលើអ័ក្សអាប់ស៊ីសវិជ្ជមាន។ ក្នុងត្រីកោណកែង៖

### រូបមន្ត៖ ប៉ូលែ ↔ ដេកាត

$$
x = r\cos\theta, \qquad y = r\sin\theta
$$

$$
r^2 = x^2 + y^2, \qquad \tan\theta = \frac{y}{x} \quad (x \ne 0)
$$

**ប្រុងប្រយ័ត្ន៖** $\tan\theta = \frac{y}{x}$ ផ្ដល់មុំពីរក្នុង $[0, 2\pi)$ — ត្រូវជ្រើសមុំដែលនៅ **កាដ្រង់ដូចចំណុច**។

## ២. បំប្លែងចំណុច

### ឧទាហរណ៍ ១៖ ប៉ូលែ → ដេកាត

- $\left(4, \frac{2\pi}{3}\right)$: $x = 4\cos\frac{2\pi}{3} = -2$, $y = 4\sin\frac{2\pi}{3} = 2\sqrt{3}$ ⟹ $(-2, 2\sqrt{3})$។
- $\left(6, -\frac{\pi}{6}\right)$: $x = 6 \cdot \frac{\sqrt{3}}{2} = 3\sqrt{3}$, $y = 6 \cdot \left(-\frac{1}{2}\right) = -3$ ⟹ $(3\sqrt{3}, -3)$។

### ឧទាហរណ៍ ២៖ ដេកាត → ប៉ូលែ

- $(-3, 3)$: $r = \sqrt{9 + 9} = 3\sqrt{2}$; $\tan\theta = -1$ ហើយចំណុចនៅកាដ្រង់ទី២ ⟹ $\theta = \frac{3\pi}{4}$ ⟹ $\left(3\sqrt{2}, \frac{3\pi}{4}\right)$។
- $(1, -\sqrt{3})$: $r = 2$; $\tan\theta = -\sqrt{3}$, កាដ្រង់ទី៤ ⟹ $\theta = \frac{5\pi}{3}$ (ឬ $-\frac{\pi}{3}$)។
- $(-2\sqrt{3}, -2)$: $r = \sqrt{12 + 4} = 4$; $\tan\theta = \frac{1}{\sqrt{3}}$, កាដ្រង់ទី៣ ⟹ $\theta = \frac{7\pi}{6}$ (មិនមែន $\frac{\pi}{6}$ ទេ)។

## ៣. បំប្លែងសមីការ

### ចំណុចសំខាន់៖ ដេកាត → ប៉ូលែ

ជំនួស $x = r\cos\theta$, $y = r\sin\theta$ (និង $x^2 + y^2 = r^2$) រួចសម្រួល។

### ឧទាហរណ៍ ៣

- $x^2 + y^2 = 25$ ⟹ $r^2 = 25$ ⟹ $r = 5$ (រង្វង់)។
- $x = 3$ ⟹ $r\cos\theta = 3$ ⟹ $r = \frac{3}{\cos\theta}$ (បន្ទាត់ឈរ)។
- $y = x$ ⟹ $\tan\theta = 1$ ⟹ $\theta = \frac{\pi}{4}$ (បន្ទាត់កាត់តាមប៉ូល)។
- $x^2 + y^2 = 6y$ ⟹ $r^2 = 6r\sin\theta$ ⟹ $r = 6\sin\theta$ (រង្វង់ផ្ចិត $(0, 3)$ កាំ $3$)។
- $xy = 4$ ⟹ $r^2\cos\theta\sin\theta = 4$ ⟹ $r^2\sin 2\theta = 8$ (អ៊ីពែបូល)។

### ចំណុចសំខាន់៖ ប៉ូលែ → ដេកាត

គុណ ឬរៀបចំឱ្យលេចចេញ $r\cos\theta$, $r\sin\theta$ ឬ $r^2$ រួចជំនួស។

### ឧទាហរណ៍ ៤

- $r = 4\cos\theta$: គុណនឹង $r$ ⟹ $r^2 = 4r\cos\theta$ ⟹ $x^2 + y^2 = 4x$ ⟹ $(x - 2)^2 + y^2 = 4$ — រង្វង់ផ្ចិត $(2, 0)$ កាំ $2$។
- $r = \frac{2}{1 - \cos\theta}$: $r - r\cos\theta = 2$ ⟹ $r = 2 + x$ ⟹ $x^2 + y^2 = (2 + x)^2$ ⟹ $y^2 = 4x + 4$ — ប៉ារ៉ាបូល។
- $r\sin\theta = -2$ ⟹ $y = -2$ — បន្ទាត់ដេក។

### កំហុសដែលជួបញឹកញាប់

- យក $\theta = \tan^{-1}\frac{y}{x}$ ដោយមិនពិនិត្យកាដ្រង់ (ខុសសម្រាប់កាដ្រង់ទី២ និងទី៣)។
- ចែកនឹង $r$ ហើយបាត់ប៉ូល — ក្នុង $r = 6\sin\theta$ ប៉ូលនៅតែលើក្រាប ($\theta = 0$)។
`,
  practice: [
    [t`បំប្លែង $\left(2, \frac{3\pi}{4}\right)$ ទៅដេកាត។`, t`$(-\sqrt{2}, \sqrt{2})$។`],
    [t`បំប្លែង $(-1, -1)$ ទៅប៉ូលែ ($r > 0$, $0 \le \theta < 2\pi$)។`, t`$\left(\sqrt{2}, \frac{5\pi}{4}\right)$។`],
    [t`បំប្លែង $x^2 + y^2 = 8x$ ទៅប៉ូលែ។`, t`$r = 8\cos\theta$។`],
    [t`បំប្លែង $r = 2\sin\theta$ ទៅដេកាត។`, t`$x^2 + y^2 = 2y$ ⟹ $x^2 + (y - 1)^2 = 1$។`],
  ],
  keyPoints: [
    t`$x = r\cos\theta$, $y = r\sin\theta$។`,
    t`$r^2 = x^2 + y^2$, $\tan\theta = \frac{y}{x}$ (ពិនិត្យកាដ្រង់)។`,
    t`$r = a\cos\theta$, $r = a\sin\theta$ ជារង្វង់កាត់តាមប៉ូល។`,
    'គុណនឹង r ដើម្បីបង្កើត r² ឬ r cos θ។',
  ],
  questions: [
    mc(
      t`$\left(4, \frac{2\pi}{3}\right)$ ក្នុងកូអរដោនេដេកាត៖`,
      [
        [t`$(-2, 2\sqrt{3})$`, true],
        [t`$(2, 2\sqrt{3})$`, false],
        [t`$(-2\sqrt{3}, 2)$`, false],
        [t`$(2\sqrt{3}, -2)$`, false],
      ],
      t`$\cos\frac{2\pi}{3} = -\frac{1}{2}$។`,
    ),
    numeric(t`$r$ នៃចំណុច $(-2\sqrt{3}, -2)$?`, 4, t`$\sqrt{16}$។`, { tolerance: 0 }),
    mc(
      t`មុំ $\theta \in [0, 2\pi)$ នៃ $(-2\sqrt{3}, -2)$:`,
      [
        [t`$\frac{7\pi}{6}$`, true],
        [t`$\frac{\pi}{6}$`, false],
        [t`$\frac{5\pi}{6}$`, false],
        [t`$\frac{11\pi}{6}$`, false],
      ],
      'កាដ្រង់ទី៣។',
    ),
    mc(
      t`$x^2 + y^2 = 6y$ ក្នុងប៉ូលែ៖`,
      [
        [t`$r = 6\sin\theta$`, true],
        [t`$r = 6\cos\theta$`, false],
        [t`$r = 6$`, false],
        [t`$r^2 = 6\sin\theta$`, false],
      ],
      t`ចែកនឹង $r$។`,
    ),
    numeric(t`$r = 4\cos\theta$ ជារង្វង់កាំប៉ុន្មាន?`, 2, t`$(x - 2)^2 + y^2 = 4$។`, { tolerance: 0 }),
    trueFalse(t`$y = x$ ក្នុងប៉ូលែគឺ $\theta = \frac{\pi}{4}$។`, true, t`$\tan\theta = 1$ (រួមទាំង r អវិជ្ជមាន)។`),
    mc(
      t`$r = \frac{2}{1 - \cos\theta}$ ក្នុងដេកាត៖`,
      [
        [t`$y^2 = 4x + 4$`, true],
        [t`$x^2 = 4y + 4$`, false],
        [t`$x^2 + y^2 = 4$`, false],
        [t`$y = 2 + x$`, false],
      ],
      t`$r = 2 + x$ រួចការេ។`,
    ),
    numeric(t`$\left(6, -\frac{\pi}{6}\right)$: រក $y$។`, -3, t`$6\sin\left(-\frac{\pi}{6}\right)$។`, { tolerance: 0 }),
    fillBlank(t`$x = 3$ ⟹ $r\cos\theta =$ ______`, ['3'], t`$x = r\cos\theta$។`),
    trueFalse(t`$xy = 4$ ក្នុងប៉ូលែគឺ $r^2\sin 2\theta = 8$។`, true, t`$\sin\theta\cos\theta = \frac{1}{2}\sin 2\theta$។`),
  ],
});
