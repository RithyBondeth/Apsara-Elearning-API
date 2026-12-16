// ជំពូក៤ មេរៀនទី១ — អាំងតេក្រាលមិនកំណត់នៃអនុគមន៍ត្រីកោណមាត្រ (សៀវភៅ ទំព័រ ១១៧–១១៨)
import { lesson, mc, numeric, trueFalse, fillBlank } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'អាំងតេក្រាលមិនកំណត់នៃអនុគមន៍ត្រីកោណមាត្រ',
  slug: 'basic-trig-integrals',
  minutes: 50,
  pages: '១១៧–១១៨',
  objectives: [
    t`ទាញរូបមន្ត $\int \sin x\,dx$, $\int \cos x\,dx$, $\int \frac{dx}{\cos^2 x}$, $\int \frac{dx}{\sin^2 x}$ ពីតារាងដេរីវេ។`,
    t`គណនា $\int \sin(ax + b)\,dx$ និង $\int \cos(ax + b)\,dx$។`,
    'ប្រើរូបមន្តត្រីកោណមាត្រ (tan², sin², sin 2x) ដើម្បីបំប្លែងមុនធ្វើអាំងតេក្រាល។',
  ],
  body: t`
## ១. រូបមន្តគ្រឹះ

អានតារាងដេរីវេពីស្ដាំទៅឆ្វេង៖ $(-\cos x)' = \sin x$, $(\sin x)' = \cos x$, $(\tan x)' = \frac{1}{\cos^2 x}$, $(-\cot x)' = \frac{1}{\sin^2 x}$។

### រូបមន្ត៖ អាំងតេក្រាលត្រីកោណមាត្រ

$$
\int \sin x\,dx = -\cos x + c, \qquad \int \cos x\,dx = \sin x + c
$$

$$
\int \frac{dx}{\cos^2 x} = \int (1 + \tan^2 x)\,dx = \tan x + c, \qquad \int \frac{dx}{\sin^2 x} = \int (1 + \cot^2 x)\,dx = -\cot x + c
$$

### ឧទាហរណ៍ ១

- $\int (4\cos x - 2\sin x)\,dx = 4\sin x + 2\cos x + c$
- $\int \left(\frac{3}{\cos^2 x} - \frac{1}{\sin^2 x}\right)dx = 3\tan x + \cot x + c$
- $\int (x^2 + \sin x)\,dx = \frac{x^3}{3} - \cos x + c$

## ២. មុំ ax + b

ព្រោះ $\left(\sin(ax + b)\right)' = a\cos(ax + b)$:

### រូបមន្ត៖ មុំលីនេអ៊ែរ

$$
\int \cos(ax + b)\,dx = \frac{1}{a}\sin(ax + b) + c, \qquad \int \sin(ax + b)\,dx = -\frac{1}{a}\cos(ax + b) + c \quad (a \ne 0)
$$

### ឧទាហរណ៍ ២

- $\int \cos 3x\,dx = \frac{1}{3}\sin 3x + c$
- $\int \sin\left(2x - \frac{\pi}{4}\right)dx = -\frac{1}{2}\cos\left(2x - \frac{\pi}{4}\right) + c$
- $\int \frac{dx}{\cos^2 5x} = \frac{1}{5}\tan 5x + c$

## ៣. បំប្លែងមុនធ្វើអាំងតេក្រាល

### ឧទាហរណ៍ ៣៖ tan² និង cot²

$$
\int \tan^2 x\,dx = \int \left(\frac{1}{\cos^2 x} - 1\right)dx = \tan x - x + c
$$

ដូចគ្នា $\int \cot^2 x\,dx = -\cot x - x + c$។

### ឧទាហរណ៍ ៤៖ ធ្វើលីនេអ៊ែរ sin² និង cos²

ប្រើ $\sin^2 x = \frac{1 - \cos 2x}{2}$ និង $\cos^2 x = \frac{1 + \cos 2x}{2}$:

$$
\int \sin^2 x\,dx = \frac{x}{2} - \frac{\sin 2x}{4} + c, \qquad \int \cos^2 x\,dx = \frac{x}{2} + \frac{\sin 2x}{4} + c
$$

### ឧទាហរណ៍ ៥៖ ផលគុណ

- $\int \sin x\cos x\,dx = \frac{1}{2}\int \sin 2x\,dx = -\frac{1}{4}\cos 2x + c$
- $\int (\sin x + \cos x)^2 dx = \int (1 + \sin 2x)\,dx = x - \frac{1}{2}\cos 2x + c$

### កំហុសដែលជួបញឹកញាប់

- $\int \sin x\,dx = \cos x + c$ — ខុសសញ្ញា (ត្រូវ $-\cos x$)។
- $\int \cos 3x\,dx = \sin 3x + c$ — ភ្លេចចែកនឹង $3$។
- $\int \sin^2 x\,dx = \frac{\sin^3 x}{3} + c$ — ខុស ព្រោះ $\left(\frac{\sin^3 x}{3}\right)' = \sin^2 x\cos x$។
`,
  practice: [
    [t`គណនា $\int (6\sin x + \cos x - 1)\,dx$។`, t`$-6\cos x + \sin x - x + c$។`],
    [t`គណនា $\int \cos\left(\frac{x}{2}\right)dx$។`, t`$2\sin\frac{x}{2} + c$។`],
    [t`គណនា $\int (\cos^2 x - \sin^2 x)\,dx$។`, t`$\cos^2 x - \sin^2 x = \cos 2x$ ⟹ $\frac{1}{2}\sin 2x + c$។`],
    [t`រកព្រីមីទីវ $F$ នៃ $f(x) = \cos 2x$ ដែល $F\left(\frac{\pi}{4}\right) = 1$។`, t`$F = \frac{1}{2}\sin 2x + c$, $\frac{1}{2} + c = 1$ ⟹ $F = \frac{1}{2}\sin 2x + \frac{1}{2}$។`],
  ],
  keyPoints: [
    t`$\int \sin x = -\cos x$, $\int \cos x = \sin x$ (បូក $c$)។`,
    t`$\int \frac{dx}{\cos^2 x} = \tan x$, $\int \frac{dx}{\sin^2 x} = -\cot x$។`,
    t`មុំ $ax + b$: ចែកនឹង $a$។`,
    t`$\sin^2$, $\cos^2$: ធ្វើលីនេអ៊ែរដោយ $\cos 2x$ ជាមុន។`,
  ],
  questions: [
    mc(
      t`$\int \sin x\,dx$ ស្មើ៖`,
      [
        [t`$-\cos x + c$`, true],
        [t`$\cos x + c$`, false],
        [t`$-\sin x + c$`, false],
        [t`$\sin x + c$`, false],
      ],
      t`$(-\cos x)' = \sin x$។`,
    ),
    mc(
      t`$\int \cos 3x\,dx$ ស្មើ៖`,
      [
        [t`$\frac{1}{3}\sin 3x + c$`, true],
        [t`$3\sin 3x + c$`, false],
        [t`$\sin 3x + c$`, false],
        [t`$-\frac{1}{3}\sin 3x + c$`, false],
      ],
      'ចែកនឹង a = 3។',
    ),
    mc(
      t`$\int \frac{dx}{\cos^2 x}$ ស្មើ៖`,
      [
        [t`$\tan x + c$`, true],
        [t`$-\cot x + c$`, false],
        [t`$\frac{1}{\cos x} + c$`, false],
        [t`$\ln|\cos x| + c$`, false],
      ],
      t`$(\tan x)' = \frac{1}{\cos^2 x}$។`,
    ),
    mc(
      t`$\int \tan^2 x\,dx$ ស្មើ៖`,
      [
        [t`$\tan x - x + c$`, true],
        [t`$\frac{\tan^3 x}{3} + c$`, false],
        [t`$\tan x + c$`, false],
        [t`$\tan x + x + c$`, false],
      ],
      t`$\tan^2 = \frac{1}{\cos^2} - 1$។`,
    ),
    trueFalse(t`$\int \cos^2 x\,dx = \frac{\cos^3 x}{3} + c$។`, false, 'ដេរីវេវាមិនស្មើ cos²x។'),
    mc(
      t`$\int \cos^2 x\,dx$ ស្មើ៖`,
      [
        [t`$\frac{x}{2} + \frac{\sin 2x}{4} + c$`, true],
        [t`$\frac{x}{2} - \frac{\sin 2x}{4} + c$`, false],
        [t`$\frac{\sin^2 x}{2} + c$`, false],
        [t`$x + \sin 2x + c$`, false],
      ],
      t`$\cos^2 x = \frac{1 + \cos 2x}{2}$។`,
    ),
    numeric(t`$F$ ព្រីមីទីវនៃ $\cos 2x$ ដែល $F\left(\frac{\pi}{4}\right) = 1$។ $F(0) = ?$`, 0.5, t`$F = \frac{1}{2}\sin 2x + \frac{1}{2}$។`, { tolerance: 0.001 }),
    mc(
      t`$\int \sin x\cos x\,dx$ ស្មើ៖`,
      [
        [t`$-\frac{1}{4}\cos 2x + c$`, true],
        [t`$\frac{1}{2}\cos 2x + c$`, false],
        [t`$\sin x \cos x + c$`, false],
        [t`$-\cos x \sin x + c$`, false],
      ],
      t`$\sin x\cos x = \frac{1}{2}\sin 2x$។`,
    ),
    numeric(t`$F(x) = -\cos x + c$ និង $F(0) = 0$។ $F(\pi) = ?$`, 2, t`$c = 1$ ⟹ $1 - \cos\pi$។`, { tolerance: 0 }),
    fillBlank(t`$\int \frac{dx}{\sin^2 x} = $ ______ $+ c$`, ['-cot x', '−cot x', '-cotx', '-cot(x)'], t`$(-\cot x)' = \frac{1}{\sin^2 x}$។`),
  ],
});
