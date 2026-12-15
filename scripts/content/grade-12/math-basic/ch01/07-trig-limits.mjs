// ជំពូក១ មេរៀនទី១ — លីមីតនៃអនុគមន៍ត្រីកោណមាត្រ (សៀវភៅ ទំព័រ ១៦–១៧)
import { graph, lesson, mc, numeric, trueFalse, fillBlank } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'លីមីតនៃអនុគមន៍ត្រីកោណមាត្រ',
  slug: 'basic-trig-limits',
  minutes: 50,
  pages: '១៦–១៧',
  objectives: [
    'គណនាលីមីតនៃ sin x, cos x, tan x ត្រង់ចំនួនកំណត់ ដោយជំនួសផ្ទាល់។',
    'ស្គាល់និងស្រាយលីមីតគោល lim sin x / x = 1 និង lim (1 − cos x)/x = 0។',
    'ប្ដូររាងកន្សោម (ប្ដូរអថេរ ផលគុណ) ដើម្បីប្រើលីមីតគោល។',
  ],
  body: t`
## ១. លីមីតត្រង់ចំនួនកំណត់

ពីរង្វង់ត្រីកោណមាត្រ កាលណាមុំ $x$ ខិតជិត $a$ ចំណុច $M$ លើរង្វង់ក៏ខិតជិតចំណុចនៃមុំ $a$ ដែរ។ ដូច្នេះ

$$
\lim_{x \to a} \sin x = \sin a, \qquad \lim_{x \to a} \cos x = \cos a, \qquad \lim_{x \to a} \tan x = \tan a
$$

(ចំពោះ $\tan$: $a \ne \frac{\pi}{2} + k\pi$)។ ឧ. $\lim_{x \to \frac{\pi}{3}} (2\cos x + \sin^2 x) = 2\left(\frac{1}{2}\right) + \frac{3}{4} = \frac{7}{4}$។

## ២. លីមីតគោល sin x / x

ត្រង់ $x \to 0$ កន្សោម $\frac{\sin x}{x}$ មានរាង $\frac{0}{0}$។ តារាងតម្លៃ ($x$ ជារ៉ាដ្យង់)៖

| $x$ | $0.5$ | $0.1$ | $0.01$ | $0.001$ |
| --- | --- | --- | --- | --- |
| $\frac{\sin x}{x}$ | $0.9589$ | $0.9983$ | $0.99998$ | $0.9999998$ |

### ទ្រឹស្ដីបទ៖ លីមីតគោលត្រីកោណមាត្រ

$$
\lim_{x \to 0} \frac{\sin x}{x} = 1, \qquad \lim_{x \to 0} \frac{1 - \cos x}{x} = 0
$$

**គំនិតសម្រាយ៖** ក្នុងរង្វង់កាំ $1$ ចំពោះ $0 < x < \frac{\pi}{2}$ ប្រៀបធៀបក្រឡាផ្ទៃ៖ ត្រីកោណតូច $\le$ ចម្រៀក $\le$ ត្រីកោណធំ ⟹ $\sin x \le x \le \tan x$។ ចែកនឹង $\sin x > 0$ ហើយយកច្រាស ⟹ $\cos x \le \frac{\sin x}{x} \le 1$។ កាលណា $x \to 0$, $\cos x \to 1$ ⟹ តាមទ្រឹស្ដីបទកៀប $\frac{\sin x}{x} \to 1$ (ខាងអវិជ្ជមានដូចគ្នា ព្រោះ $\frac{\sin x}{x}$ ជាអនុគមន៍គូ)។

ចំពោះលីមីតទីពីរ៖ $1 - \cos x = 2\sin^2 \frac{x}{2}$ ⟹ $\frac{1 - \cos x}{x} = \frac{\sin \frac{x}{2}}{\frac{x}{2}} \cdot \sin \frac{x}{2} \to 1 \cdot 0 = 0$។

${graph({
  xRange: [-10, 10],
  yRange: [-0.5, 1.3],
  functions: [{ fn: 'sin(x)/x', color: 'violet', label: 'y = sin x / x' }],
  points: [{ x: 0, y: 1, label: '(0, 1)', color: 'rose', open: true }],
  caption: 'sin x / x មិនកំណត់ត្រង់ 0 តែខិតជិត 1 ពីសងខាង',
})}

## ៣. ការប្រើលីមីតគោល

### រូបមន្ត៖ ទម្រង់ទូទៅ

ចំពោះ $k \ne 0$:

$$
\lim_{x \to 0} \frac{\sin kx}{kx} = 1, \qquad \lim_{x \to 0} \frac{\sin kx}{x} = k, \qquad \lim_{x \to 0} \frac{\tan x}{x} = 1
$$

($\frac{\tan x}{x} = \frac{\sin x}{x} \cdot \frac{1}{\cos x} \to 1$)។

### ឧទាហរណ៍ ១

$$
\lim_{x \to 0} \frac{\sin 5x}{2x} = \lim_{x \to 0} \frac{5}{2} \cdot \frac{\sin 5x}{5x} = \frac{5}{2}
$$

### ឧទាហរណ៍ ២

$$
\lim_{x \to 0} \frac{\sin 4x}{\sin 3x} = \lim_{x \to 0} \frac{\frac{\sin 4x}{4x} \cdot 4x}{\frac{\sin 3x}{3x} \cdot 3x} = \frac{4}{3}
$$

### ឧទាហរណ៍ ៣៖ $\frac{1 - \cos x}{x^2}$

$$
\lim_{x \to 0} \frac{1 - \cos x}{x^2} = \lim_{x \to 0} \frac{2\sin^2 \frac{x}{2}}{x^2} = \lim_{x \to 0} \frac{1}{2}\left(\frac{\sin \frac{x}{2}}{\frac{x}{2}}\right)^2 = \frac{1}{2}
$$

### ឧទាហរណ៍ ៤៖ ប្ដូរអថេរ

គណនា $\lim_{x \to \pi} \dfrac{\sin x}{x - \pi}$។ តាង $h = x - \pi \to 0$: $\sin x = \sin(h + \pi) = -\sin h$ ⟹

$$
\lim_{h \to 0} \frac{-\sin h}{h} = -1
$$

### កំហុសដែលជួបញឹកញាប់

- ប្រើ $\frac{\sin x}{x} \to 1$ ពេល $x$ មិនខិតជិត $0$ (ឧ. ត្រង់ $\pi$ ត្រូវប្ដូរអថេរសិន)។
- គណនាមុំជាដឺក្រេ — លីមីតគោលពិតតែជារ៉ាដ្យង់។
`,
  practice: [
    [t`គណនា $\lim_{x \to 0} \dfrac{\sin 3x}{x}$ និង $\lim_{x \to 0} \dfrac{x}{\sin 2x}$។`, t`$3$; $\frac{1}{2}$។`],
    [t`គណនា $\lim_{x \to 0} \dfrac{\tan 2x}{\sin 6x}$។`, t`$\frac{2x}{6x} \to \frac{1}{3}$។`],
    [t`គណនា $\lim_{x \to 0} \dfrac{1 - \cos 2x}{x^2}$។`, t`$1 - \cos 2x = 2\sin^2 x$ ⟹ $2$។`],
    [t`គណនា $\lim_{x \to \frac{\pi}{2}} \dfrac{\cos x}{x - \frac{\pi}{2}}$។`, t`$h = x - \frac{\pi}{2}$: $\cos x = -\sin h$ ⟹ $-1$។`],
  ],
  keyPoints: [
    t`$\lim_{x \to a} \sin x = \sin a$, $\lim_{x \to a} \cos x = \cos a$។`,
    t`$\lim_{x \to 0} \frac{\sin x}{x} = 1$, $\lim_{x \to 0} \frac{1 - \cos x}{x} = 0$ (x ជារ៉ាដ្យង់)។`,
    t`$\lim_{x \to 0} \frac{\sin kx}{x} = k$, $\lim_{x \to 0} \frac{\tan x}{x} = 1$។`,
    t`ត្រង់ $a \ne 0$ ប្ដូរអថេរ $h = x - a \to 0$។`,
  ],
  questions: [
    numeric(t`គណនា $\lim_{x \to 0} \dfrac{\sin 5x}{2x}$។`, 2.5, t`$\frac{5}{2}$។`, { tolerance: 0.001 }),
    numeric(t`គណនា $\lim_{x \to 0} \dfrac{\sin 3x}{x}$។`, 3, t`$k = 3$។`, { tolerance: 0 }),
    mc(
      t`$\lim_{x \to 0} \dfrac{1 - \cos x}{x^2}$ ស្មើ៖`,
      [
        [t`$\frac{1}{2}$`, true],
        [t`$0$`, false],
        [t`$1$`, false],
        [t`$2$`, false],
      ],
      t`$2\sin^2 \frac{x}{2}$ ⟹ $\frac{1}{2}$។`,
    ),
    trueFalse(t`$\lim_{x \to 0} \dfrac{1 - \cos x}{x} = 0$។`, true, 'លីមីតគោល។'),
    numeric(t`គណនា $\lim_{x \to 0} \dfrac{\sin 4x}{\sin 3x}$ (ទសភាគ)។`, 1.3333, t`$\frac{4}{3}$។`, { tolerance: 0.001 }),
    mc(
      t`$\lim_{x \to \pi} \dfrac{\sin x}{x - \pi}$ ស្មើ៖`,
      [
        [t`$-1$`, true],
        [t`$1$`, false],
        [t`$0$`, false],
        [t`$\pi$`, false],
      ],
      t`$\sin(h + \pi) = -\sin h$។`,
    ),
    numeric(t`គណនា $\lim_{x \to \frac{\pi}{3}} (2\cos x + \sin^2 x)$ (ទសភាគ)។`, 1.75, t`$1 + \frac{3}{4}$។`, { tolerance: 0.001 }),
    trueFalse(t`$\lim_{x \to 0} \dfrac{\tan x}{x} = 1$។`, true, t`$\frac{\sin x}{x} \cdot \frac{1}{\cos x}$។`),
    numeric(t`គណនា $\lim_{x \to 0} \dfrac{1 - \cos 2x}{x^2}$។`, 2, t`$\frac{2\sin^2 x}{x^2}$។`, { tolerance: 0 }),
    fillBlank(t`$\lim_{x \to 0} \dfrac{x}{\sin 2x} =$ ______ (ប្រភាគ ឬទសភាគ)`, ['1/2', '0.5', '½'], t`$\frac{1}{2} \cdot \frac{2x}{\sin 2x}$។`),
  ],
});
