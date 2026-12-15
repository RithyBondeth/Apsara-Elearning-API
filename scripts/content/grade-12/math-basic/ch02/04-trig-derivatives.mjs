// ជំពូក២ មេរៀនទី១ — ដេរីវេនៃអនុគមន៍ត្រីកោណមាត្រ (សៀវភៅ ទំព័រ ៤៦–៥០)
import { graph, lesson, mc, numeric, trueFalse, fillBlank } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'ដេរីវេនៃអនុគមន៍ត្រីកោណមាត្រ',
  slug: 'basic-trig-derivatives',
  minutes: 55,
  pages: '៤៦–៥០',
  objectives: [
    'ទាញរកដេរីវេនៃ sin x និង cos x ពីនិយមន័យ ដោយប្រើលីមីតគោល។',
    'ទាញរកដេរីវេនៃ tan x និង cot x ដោយរូបមន្តផលចែក។',
    'គណនាដេរីវេនៃ sin u, cos u, tan u, cot u និងផលបូក ផលគុណ របស់វា។',
  ],
  body: t`
## ១. ដេរីវេនៃ sin x និង cos x

### ទ្រឹស្ដីបទ៖ ដេរីវេនៃ sin និង cos

$$
(\sin x)' = \cos x, \qquad (\cos x)' = -\sin x
$$

**សម្រាយ** (សម្រាប់ $\sin$): តាមរូបមន្តផលដក $\sin A - \sin B = 2\cos\frac{A + B}{2}\sin\frac{A - B}{2}$:

$$
\frac{\sin(x + h) - \sin x}{h} = \frac{2\cos\left(x + \frac{h}{2}\right)\sin\frac{h}{2}}{h} = \cos\left(x + \frac{h}{2}\right) \cdot \frac{\sin\frac{h}{2}}{\frac{h}{2}} \xrightarrow[h \to 0]{} \cos x \cdot 1
$$

សម្រាយ $(\cos x)' = -\sin x$ ធ្វើដូចគ្នាដោយ $\cos A - \cos B = -2\sin\frac{A + B}{2}\sin\frac{A - B}{2}$។

${graph({
  xRange: [-1, 7],
  yRange: [-1.6, 1.6],
  functions: [
    { fn: 'sin(x)', color: 'violet', label: 'y = sin x' },
    { fn: 'cos(x)', color: 'cyan', dashed: true, label: "y = (sin x)′ = cos x" },
  ],
  points: [
    { x: Math.PI / 2, y: 1, label: 'កំពូល π/2', color: 'rose' },
    { x: Math.PI / 2, y: 0, color: 'cyan' },
  ],
  caption: 'ត្រង់កំពូលនៃ sin x (x = π/2) បន្ទាត់ប៉ះដេក ហើយ cos x = 0',
})}

### ឧទាហរណ៍ ១

$f(x) = 3\sin x - 2\cos x$ ⟹ $f'(x) = 3\cos x + 2\sin x$។ ត្រង់ $x = 0$: $f'(0) = 3$។

## ២. អនុគមន៍បណ្ដាក់ sin u និង cos u

### រូបមន្ត៖ ដេរីវេនៃ sin u និង cos u

$$
(\sin u)' = u'\cos u, \qquad (\cos u)' = -u'\sin u
$$

### ឧទាហរណ៍ ២

- $y = \sin(5x)$ ⟹ $y' = 5\cos 5x$
- $y = \cos(x^2 + 1)$ ⟹ $y' = -2x\sin(x^2 + 1)$
- $y = \sin^3 x = (\sin x)^3$ ⟹ $y' = 3\sin^2 x \cos x$

### ឧទាហរណ៍ ៣៖ ផលគុណ

$$
f(x) = x^2\sin x \;\Rightarrow\; f'(x) = 2x\sin x + x^2\cos x
$$

## ៣. ដេរីវេនៃ tan x និង cot x

$$
(\tan x)' = \left(\frac{\sin x}{\cos x}\right)' = \frac{\cos x \cos x - \sin x(-\sin x)}{\cos^2 x} = \frac{1}{\cos^2 x} = 1 + \tan^2 x
$$

### រូបមន្ត៖ ដេរីវេនៃ tan និង cot

$$
(\tan x)' = \frac{1}{\cos^2 x} = 1 + \tan^2 x, \qquad (\cot x)' = -\frac{1}{\sin^2 x} = -(1 + \cot^2 x)
$$

$$
(\tan u)' = \frac{u'}{\cos^2 u}, \qquad (\cot u)' = -\frac{u'}{\sin^2 u}
$$

### ឧទាហរណ៍ ៤

- $y = \tan(4x - 1)$ ⟹ $y' = \dfrac{4}{\cos^2(4x - 1)}$
- $y = x\cot x$ ⟹ $y' = \cot x - \dfrac{x}{\sin^2 x}$
- $y = (1 + \tan x)^2$ ⟹ $y' = 2(1 + \tan x)(1 + \tan^2 x)$

### ឧទាហរណ៍ ៥៖ តម្លៃលេខ

$f(x) = \tan x$ ត្រង់ $x = \frac{\pi}{4}$: $f'\left(\frac{\pi}{4}\right) = 1 + \tan^2\frac{\pi}{4} = 2$។ បន្ទាត់ប៉ះ៖ $y = 2\left(x - \frac{\pi}{4}\right) + 1$។

### កំហុសដែលជួបញឹកញាប់

- សរសេរ $(\cos x)' = \sin x$ — ភ្លេចសញ្ញាដក។
- $(\sin 5x)' = \cos 5x$ — ភ្លេចគុណនឹង $5$។
- មុំត្រូវគិតជារ៉ាដ្យង់ ទើបរូបមន្តទាំងនេះពិត។
`,
  practice: [
    [t`គណនាដេរីវេនៃ $f(x) = \sin x - x\cos x$។`, t`$\cos x - (\cos x - x\sin x) = x\sin x$។`],
    [t`គណនាដេរីវេនៃ $f(x) = \cos^2 x + \sin 2x$។`, t`$-2\cos x\sin x + 2\cos 2x = -\sin 2x + 2\cos 2x$។`],
    [t`គណនាដេរីវេនៃ $f(x) = x^3\tan x$។`, t`$3x^2\tan x + \frac{x^3}{\cos^2 x}$។`],
    [t`គណនា $f'\left(\frac{\pi}{2}\right)$ ចំពោះ $f(x) = 2\sin x + \cos 2x$។`, t`$f'(x) = 2\cos x - 2\sin 2x$ ⟹ $0 - 0 = 0$។`],
  ],
  keyPoints: [
    t`$(\sin u)' = u'\cos u$, $(\cos u)' = -u'\sin u$។`,
    t`$(\tan u)' = \frac{u'}{\cos^2 u} = u'(1 + \tan^2 u)$។`,
    t`$(\cot u)' = -\frac{u'}{\sin^2 u} = -u'(1 + \cot^2 u)$។`,
    'មុំជារ៉ាដ្យង់ ហើយកុំភ្លេចសញ្ញាដកនៃ cos និង cot។',
  ],
  questions: [
    mc(
      t`$(\cos x)'$ ស្មើ៖`,
      [
        [t`$-\sin x$`, true],
        [t`$\sin x$`, false],
        [t`$\cos x$`, false],
        [t`$-\cos x$`, false],
      ],
      'រូបមន្តគោល។',
    ),
    numeric(t`ចំពោះ $f(x) = 3\sin x - 2\cos x$ គណនា $f'(0)$។`, 3, t`$3\cos 0 + 2\sin 0$។`, { tolerance: 0 }),
    mc(
      t`ដេរីវេនៃ $\cos(x^2 + 1)$ គឺ៖`,
      [
        [t`$-2x\sin(x^2 + 1)$`, true],
        [t`$-\sin(x^2 + 1)$`, false],
        [t`$2x\sin(x^2 + 1)$`, false],
        [t`$-\sin(2x)$`, false],
      ],
      t`$-u'\sin u$ ជាមួយ $u' = 2x$។`,
    ),
    numeric(t`ចំពោះ $f(x) = \tan x$ គណនា $f'\left(\frac{\pi}{4}\right)$។`, 2, t`$1 + \tan^2\frac{\pi}{4}$។`, { tolerance: 0 }),
    trueFalse(t`$(\sin 5x)' = \cos 5x$។`, false, t`ត្រូវជា $5\cos 5x$។`),
    mc(
      t`$(\cot x)'$ ស្មើ៖`,
      [
        [t`$-\dfrac{1}{\sin^2 x}$`, true],
        [t`$\dfrac{1}{\sin^2 x}$`, false],
        [t`$-\dfrac{1}{\cos^2 x}$`, false],
        [t`$1 + \cot^2 x$`, false],
      ],
      'ផលចែក cos/sin។',
    ),
    numeric(t`ចំពោះ $f(x) = x^2\sin x$ គណនា $f'(0)$។`, 0, t`$2x\sin x + x^2\cos x$ ត្រង់ 0។`, { tolerance: 0 }),
    numeric(t`ចំពោះ $f(x) = 2\sin x + \cos 2x$ គណនា $f'\left(\frac{\pi}{2}\right)$។`, 0, t`$2\cos\frac{\pi}{2} - 2\sin\pi$។`, { tolerance: 0 }),
    fillBlank(t`$(\tan x)' = 1 +$ ______`, ['tan^2 x', 'tan²x', 'tan^2x', 'tan² x'], t`$\frac{1}{\cos^2 x} = 1 + \tan^2 x$។`),
    numeric(t`ចំពោះ $y = \sin^3 x$ គណនា $y'\left(\frac{\pi}{2}\right)$។`, 0, t`$3\sin^2 x\cos x$, $\cos\frac{\pi}{2} = 0$។`, { tolerance: 0 }),
  ],
});
