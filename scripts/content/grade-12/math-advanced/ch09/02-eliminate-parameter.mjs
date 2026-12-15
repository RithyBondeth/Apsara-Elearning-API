// ជំពូក៩ មេរៀនទី១ — បំបាត់ប៉ារ៉ាម៉ែត្រ និងរកសមីការប៉ារ៉ាម៉ែត្រ (សៀវភៅ ទំព័រ ២៣៧–២៤០)
import { curve, fillBlank, graph, lesson, mc, numeric, trueFalse } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'បំបាត់ប៉ារ៉ាម៉ែត្រ និងរកសមីការប៉ារ៉ាម៉ែត្រនៃខ្សែកោង',
  slug: 'adv-eliminate-parameter',
  minutes: 50,
  pages: '២៣៧–២៤០',
  objectives: [
    'បំប្លែងសមីការប៉ារ៉ាម៉ែត្រទៅជាសមីការដេកាត ដោយបំបាត់ t ហើយកំណត់ដែនឱ្យត្រឹមត្រូវ។',
    t`ប្រើ $\cos^2\theta + \sin^2\theta = 1$ និង $1 + \tan^2\theta = \frac{1}{\cos^2\theta}$ សម្រាប់រង្វង់ អេលីប និងអ៊ីពែបូល។`,
    'រកសមីការប៉ារ៉ាម៉ែត្រនៃខ្សែកោងដែលឱ្យ (ប៉ារ៉ាម៉ែត្រ t = x ឬមេគុណប្រាប់ទិស)។',
  ],
  body: t`
## ១. បំបាត់ប៉ារ៉ាម៉ែត្រ

### រូបមន្ត៖ ជំហាន

ដោះស្រាយរក $t$ ក្នុងសមីការមួយ → ជំនួសក្នុងសមីការទីពីរ → បានសមីការដេកាត → **ពិនិត្យដែន** ($x$, $y$ អាចយកតម្លៃបានត្រឹមណា)។

### ឧទាហរណ៍ ១៖ បន្ទាត់

$x = 2t - 1$, $y = 3t + 2$: $t = \frac{x + 1}{2}$ ⟹ $y = \frac{3(x + 1)}{2} + 2 = \frac{3}{2}x + \frac{7}{2}$។

### ឧទាហរណ៍ ២៖ ដែនត្រូវកាត់បន្ថយ

$x = \sqrt{t}$, $y = 4 - t$, $t \ge 0$: $t = x^2$ ⟹ $y = 4 - x^2$។ ប៉ុន្តែ $x = \sqrt{t} \ge 0$ ដូច្នេះក្រាបគឺ **ពាក់កណ្ដាលស្ដាំ** នៃប៉ារ៉ាបូលប៉ុណ្ណោះ៖ $y = 4 - x^2$, $x \ge 0$។

## ២. ប៉ារ៉ាម៉ែត្រត្រីកោណមាត្រ

### ឧទាហរណ៍ ៣៖ រង្វង់

$x = 2 + 3\cos\theta$, $y = -1 + 3\sin\theta$, $0 \le \theta \le 2\pi$: $\cos\theta = \frac{x - 2}{3}$, $\sin\theta = \frac{y + 1}{3}$ ⟹

$$
(x - 2)^2 + (y + 1)^2 = 9
$$

រង្វង់ផ្ចិត $(2, -1)$ កាំ $3$ គូសម្ដងតាមទិសដៅច្រាសទ្រនិចនាឡិកា។

### ឧទាហរណ៍ ៤៖ អេលីប

$x = 4\cos\theta$, $y = 2\sin\theta$: $\left(\frac{x}{4}\right)^2 + \left(\frac{y}{2}\right)^2 = 1$ ⟹ $\frac{x^2}{16} + \frac{y^2}{4} = 1$ — កំពូល $(\pm 4, 0)$, $(0, \pm 2)$។

${graph({
  xRange: [-6, 6],
  yRange: [-3.6, 3.6],
  caption: 'x = 4cos θ, y = 2sin θ — អេលីប x²/16 + y²/4 = 1 (ច្រាសទ្រនិចនាឡិកា)',
  segments: curve((s) => 4 * Math.cos(s), (s) => 2 * Math.sin(s), 0, 2 * Math.PI, { n: 96, arrowAt: 0.12 }),
  points: [
    { x: 4, y: 0, label: 'θ = 0' },
    { x: 0, y: 2, label: 'θ = π/2' },
  ],
})}

### ចំណុចសំខាន់៖ ទម្រង់ទូទៅ

- $x = h + a\cos\theta$, $y = k + b\sin\theta$ ($0 \le \theta \le 2\pi$) ⟹ $\frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1$ (អេលីប; $a = b$ ⟹ រង្វង់)។
- $x = \frac{a}{\cos\theta}$, $y = b\tan\theta$ ⟹ $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ (អ៊ីពែបូល) ព្រោះ $\frac{1}{\cos^2\theta} - \tan^2\theta = 1$។

### ឧទាហរណ៍ ៥

$x = \frac{3}{\cos\theta}$, $y = 2\tan\theta$ ⟹ $\frac{x^2}{9} - \frac{y^2}{4} = 1$។

## ៣. រកសមីការប៉ារ៉ាម៉ែត្រ

### ឧទាហរណ៍ ៦

ក្រាប $y = x^2 + 1$:

- **ក.** យក $t = x$: $x = t$, $y = t^2 + 1$។
- **ខ.** យកមេគុណប្រាប់ទិស $m = \frac{dy}{dx} = 2x$ ជាប៉ារ៉ាម៉ែត្រ៖ $x = \frac{m}{2}$, $y = \frac{m^2}{4} + 1$, $m \in \mathbb{R}$។

### កំហុសដែលជួបញឹកញាប់

- បំបាត់ $t$ ហើយភ្លេចដែន (ឧ. $x = \sqrt{t}$ ⟹ $x \ge 0$)។
- សរសេរ $\cos\theta = x - 2$ ភ្លេចចែកនឹងកាំ $3$។
`,
  practice: [
    [t`បំបាត់ $t$: $x = t - 3$, $y = 2t^2$។`, t`$t = x + 3$ ⟹ $y = 2(x + 3)^2$។`],
    [t`បំបាត់ $\theta$: $x = 5\cos\theta$, $y = 5\sin\theta$។`, t`$x^2 + y^2 = 25$។`],
    [t`បំបាត់ $\theta$: $x = 1 + 2\cos\theta$, $y = 3\sin\theta$។`, t`$\frac{(x - 1)^2}{4} + \frac{y^2}{9} = 1$។`],
    [t`រកសមីការប៉ារ៉ាម៉ែត្រនៃ $y = 3 - x^2$ ដោយប៉ារ៉ាម៉ែត្រ $m = \frac{dy}{dx}$។`, t`$m = -2x$ ⟹ $x = -\frac{m}{2}$, $y = 3 - \frac{m^2}{4}$។`],
  ],
  keyPoints: [
    'បំបាត់ t: ដោះស្រាយរក t រួចជំនួស ហើយពិនិត្យដែន។',
    t`$\cos^2\theta + \sin^2\theta = 1$ ⟹ រង្វង់/អេលីប។`,
    t`$\frac{1}{\cos^2\theta} - \tan^2\theta = 1$ ⟹ អ៊ីពែបូល។`,
    'អាចយក t = x ឬ m = dy/dx ជាប៉ារ៉ាម៉ែត្រ។',
  ],
  questions: [
    mc(
      t`បំបាត់ $t$ ក្នុង $x = 2t - 1$, $y = 3t + 2$:`,
      [
        [t`$y = \frac{3}{2}x + \frac{7}{2}$`, true],
        [t`$y = \frac{3}{2}x + 2$`, false],
        [t`$y = \frac{2}{3}x + \frac{7}{2}$`, false],
        [t`$y = 3x + 1$`, false],
      ],
      t`$t = \frac{x + 1}{2}$។`,
    ),
    trueFalse(t`ក្រាប $x = \sqrt{t}$, $y = 4 - t$ គឺប៉ារ៉ាបូល $y = 4 - x^2$ ទាំងមូល។`, false, t`តែ $x \ge 0$។`),
    numeric(t`$x = 2 + 3\cos\theta$, $y = -1 + 3\sin\theta$។ កាំរង្វង់?`, 3, t`$(x - 2)^2 + (y + 1)^2 = 9$។`, { tolerance: 0 }),
    mc(
      t`$x = 4\cos\theta$, $y = 2\sin\theta$ ជាក្រាប៖`,
      [
        [t`អេលីប $\frac{x^2}{16} + \frac{y^2}{4} = 1$`, true],
        [t`រង្វង់កាំ 4`, false],
        [t`អ៊ីពែបូល $\frac{x^2}{16} - \frac{y^2}{4} = 1$`, false],
        [t`អេលីប $\frac{x^2}{4} + \frac{y^2}{16} = 1$`, false],
      ],
      t`$\cos^2 + \sin^2 = 1$។`,
    ),
    mc(
      t`$x = \frac{3}{\cos\theta}$, $y = 2\tan\theta$ ជា៖`,
      [
        [t`$\frac{x^2}{9} - \frac{y^2}{4} = 1$`, true],
        [t`$\frac{x^2}{9} + \frac{y^2}{4} = 1$`, false],
        [t`$\frac{y^2}{4} - \frac{x^2}{9} = 1$`, false],
        [t`$x^2 - y^2 = 5$`, false],
      ],
      t`$\frac{1}{\cos^2\theta} - \tan^2\theta = 1$។`,
    ),
    numeric(t`$x = 2 + 3\cos\theta$, $y = -1 + 3\sin\theta$។ អាប់ស៊ីសនៃផ្ចិត?`, 2, 'ផ្ចិត (2, −1)។', { tolerance: 0 }),
    trueFalse(t`$x = \frac{m}{2}$, $y = \frac{m^2}{4} + 1$ តាងក្រាប $y = x^2 + 1$។`, true, t`$m = 2x$។`),
    numeric(t`$x = t - 3$, $y = 2t^2$។ $y$ ពេល $x = 0$?`, 18, t`$t = 3$, $y = 18$។`, { tolerance: 0 }),
    fillBlank(t`$x = 5\cos\theta$, $y = 5\sin\theta$ ⟹ $x^2 + y^2 =$ ______`, ['25'], t`$5^2$។`),
    numeric(t`$\frac{(x - 1)^2}{4} + \frac{y^2}{9} = 1$ ពី $x = 1 + 2\cos\theta$, $y = b\sin\theta$។ រក $b$ ($b > 0$)។`, 3, t`$b^2 = 9$។`, { tolerance: 0 }),
  ],
});
