// ជំពូក៧ មេរៀនទី១ — លក្ខណៈ និងចំណាប់ស្រាយធរណីមាត្រនៃផលគុណវ៉ិចទ័រ (សៀវភៅ ទំព័រ ១៧៦–១៧៩)
import { fillBlank, graph, lesson, mc, numeric, trueFalse } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'លក្ខណៈ និងអត្ថន័យធរណីមាត្រនៃ u × v',
  slug: 'adv-cross-product-properties',
  minutes: 50,
  pages: '១៧៦–១៧៩',
  objectives: [
    t`ប្រើលក្ខណៈពិជគណិតនៃ $\times$ (ប្ដូរសញ្ញា បំបែក ចំនួនថេរ)។`,
    t`ដឹងថា $\vec{u}\times\vec{v}$ កែងនឹង $\vec{u}, \vec{v}$ ហើយ $|\vec{u}\times\vec{v}| = |\vec{u}||\vec{v}|\sin\theta$។`,
    'ប្រើវាដើម្បីពិនិត្យភាពស្រប និងរកវ៉ិចទ័រឯកតាកែងនឹងវ៉ិចទ័រពីរ (ច្បាប់ដៃស្ដាំ)។',
  ],
  body: t`
## ១. លក្ខណៈពិជគណិត

### រូបមន្ត៖ លក្ខណៈ

ចំពោះ $\vec{u}, \vec{v}, \vec{w}$ ក្នុងលំហ និង $c \in \mathbb{R}$:

1. $\vec{u}\times\vec{v} = -(\vec{v}\times\vec{u})$
2. $\vec{u}\times(\vec{v} + \vec{w}) = \vec{u}\times\vec{v} + \vec{u}\times\vec{w}$
3. $c(\vec{u}\times\vec{v}) = (c\vec{u})\times\vec{v} = \vec{u}\times(c\vec{v})$
4. $\vec{u}\times\vec{0} = \vec{0}\times\vec{u} = \vec{0}$
5. $\vec{u}\times\vec{u} = \vec{0}$
6. $\vec{u}\cdot(\vec{v}\times\vec{w}) = (\vec{u}\times\vec{v})\cdot\vec{w}$

លក្ខណៈទាំងនេះស្រាយបានដោយសរសេរកូអរដោនេ ហើយប្រៀបធៀបអង្គទាំងពីរ (ឧ. លក្ខណៈ ១៖ ប្ដូរ $u$ និង $v$ ក្នុងរូបមន្ត ប្ដូរសញ្ញាគ្រប់កូអរដោនេ)។

### ឧទាហរណ៍ ១

$\vec{u}\times\vec{v} = (1, -2, 3)$។ គណនា $(2\vec{u})\times(-\vec{v})$ និង $(\vec{u} + \vec{v})\times\vec{v}$។

- $(2\vec{u})\times(-\vec{v}) = -2(\vec{u}\times\vec{v}) = (-2, 4, -6)$
- $(\vec{u} + \vec{v})\times\vec{v} = \vec{u}\times\vec{v} + \vec{v}\times\vec{v} = (1, -2, 3)$

## ២. អត្ថន័យធរណីមាត្រ

### រូបមន្ត៖ ធរណីមាត្រនៃ $\vec{u}\times\vec{v}$

បើ $\vec{u}, \vec{v}$ ខុសពី $\vec{0}$ ហើយ $\theta$ ជាមុំរវាងវា៖

1. $\vec{u}\times\vec{v}$ កែងនឹង $\vec{u}$ ផង និង $\vec{v}$ ផង (កែងនឹងប្លង់ដែលកំណត់ដោយ $\vec{u}, \vec{v}$)។
2. $|\vec{u}\times\vec{v}| = |\vec{u}|\,|\vec{v}|\sin\theta$។
3. $\vec{u}\times\vec{v} = \vec{0}$ ⟺ $\vec{u}$ និង $\vec{v}$ កូលីនេអ៊ែរ (ស្របគ្នា)។
4. ទិសដៅកំណត់ដោយ **ច្បាប់ដៃស្ដាំ**៖ ម្រាមដៃបត់ពី $\vec{u}$ ទៅ $\vec{v}$ មេដៃចង្អុលទិស $\vec{u}\times\vec{v}$។

**សម្រាយ (២)៖** ពន្លាតកូអរដោនេ យើងទទួលបាន **អត្តសញ្ញាណឡាក្រង់**

$$
|\vec{u}\times\vec{v}|^2 = |\vec{u}|^2|\vec{v}|^2 - (\vec{u}\cdot\vec{v})^2 = |\vec{u}|^2|\vec{v}|^2(1 - \cos^2\theta) = |\vec{u}|^2|\vec{v}|^2\sin^2\theta
$$

ហើយ $\sin\theta \ge 0$ ព្រោះ $\theta \in [0, \pi]$។

${graph({
  xRange: [-0.5, 6],
  yRange: [-0.5, 3.5],
  segments: [
    { from: [0, 0], to: [4, 0], color: 'violet', arrow: true, label: 'u' },
    { from: [0, 0], to: [1.5, 2.6], color: 'emerald', arrow: true, label: 'v' },
    { from: [4, 0], to: [5.5, 2.6], color: 'emerald', dashed: true },
    { from: [1.5, 2.6], to: [5.5, 2.6], color: 'violet', dashed: true },
    { from: [1.5, 2.6], to: [1.5, 0], color: 'rose', dashed: true, label: 'h = |v| sin θ' },
  ],
  caption: 'កម្ពស់ប្រលេឡូក្រាម h = |v| sin θ ⟹ ផ្ទៃក្រឡា = |u|·h = |u × v|',
})}

### ឧទាហរណ៍ ២៖ រក $\sin\theta$

$\vec{u} = (2, 1, -2)$, $\vec{v} = (1, 0, 1)$: $\vec{u}\times\vec{v} = (1, -4, -1)$, $|\vec{u}\times\vec{v}| = \sqrt{18} = 3\sqrt{2}$, $|\vec{u}||\vec{v}| = 3\sqrt{2}$ ⟹ $\sin\theta = 1$, $\theta = 90^\circ$ (ពិនិត្យ៖ $\vec{u}\cdot\vec{v} = 2 - 2 = 0$ ✓)។

## ៣. វ៉ិចទ័រឯកតាកែងនឹងវ៉ិចទ័រពីរ

### ឧទាហរណ៍ ៣

រកវ៉ិចទ័រឯកតាកែងនឹង $\vec{u} = (1, 1, 0)$ និង $\vec{v} = (0, 1, 2)$:

- $\vec{u}\times\vec{v} = (2 - 0,\; -(2 - 0),\; 1 - 0) = (2, -2, 1)$, ប្រវែង $3$
- វ៉ិចទ័រឯកតា៖ $\pm\left(\frac{2}{3}, -\frac{2}{3}, \frac{1}{3}\right)$ (មានពីរ ទិសដៅផ្ទុយគ្នា)

### ឧទាហរណ៍ ៤៖ ពិនិត្យភាពស្រប

តើ $\vec{u} = (3, -6, 9)$ និង $\vec{v} = (-1, 2, -3)$ ស្របគ្នាទេ? $\vec{u}\times\vec{v} = (18 - 18,\; -(-9 + 9),\; 6 - 6) = \vec{0}$ ⟹ ស្រប ($\vec{u} = -3\vec{v}$)។

### កំហុសដែលជួបញឹកញាប់

- យក $|\vec{u}\times\vec{v}| = |\vec{u}||\vec{v}|\cos\theta$ — ត្រូវជា $\sin$ ($\cos$ សម្រាប់ផលគុណស្កាលែ)។
- ផ្ដល់វ៉ិចទ័រឯកតាតែមួយ ពេលសំណួរសួររកទាំងអស់ (មាន $\pm$)។
`,
  practice: [
    [t`$\vec{u}\times\vec{v} = (2, 0, -1)$។ គណនា $\vec{v}\times(3\vec{u})$។`, t`$-3(\vec{u}\times\vec{v}) = (-6, 0, 3)$។`],
    [t`$|\vec{u}| = 4$, $|\vec{v}| = 5$, $\theta = 30^\circ$។ រក $|\vec{u}\times\vec{v}|$។`, t`$20 \times \frac{1}{2} = 10$។`],
    [t`រកវ៉ិចទ័រឯកតាកែងនឹង $\vec{u} = \vec{i} + 2\vec{j} - \vec{k}$ និង $\vec{v} = 2\vec{i} + \vec{k}$។`, t`$\vec{u}\times\vec{v} = (2, -3, -4)$, ប្រវែង $\sqrt{29}$ ⟹ $\pm\frac{1}{\sqrt{29}}(2, -3, -4)$។`],
    [t`ផ្ទៀងផ្ទាត់អត្តសញ្ញាណឡាក្រង់ជាមួយ $\vec{u} = (1, 1, 0)$, $\vec{v} = (0, 1, 2)$។`, t`$|\vec{u}\times\vec{v}|^2 = 9$; $|\vec{u}|^2|\vec{v}|^2 - (\vec{u}\cdot\vec{v})^2 = 2 \cdot 5 - 1 = 9$ ✓។`],
  ],
  keyPoints: [
    t`$\vec{u}\times\vec{v} \perp \vec{u}, \vec{v}$ (ច្បាប់ដៃស្ដាំ)។`,
    t`$|\vec{u}\times\vec{v}| = |\vec{u}||\vec{v}|\sin\theta$។`,
    t`ស្រប ⟺ $\vec{u}\times\vec{v} = \vec{0}$។`,
    t`វ៉ិចទ័រឯកតាកែងនឹងទាំងពីរ៖ $\pm\frac{\vec{u}\times\vec{v}}{|\vec{u}\times\vec{v}|}$។`,
  ],
  questions: [
    mc(
      t`$|\vec{u}\times\vec{v}|$ ស្មើ៖`,
      [
        [t`$|\vec{u}||\vec{v}|\sin\theta$`, true],
        [t`$|\vec{u}||\vec{v}|\cos\theta$`, false],
        [t`$|\vec{u}| + |\vec{v}|$`, false],
        [t`$\vec{u}\cdot\vec{v}$`, false],
      ],
      'ផ្ទៃក្រឡាប្រលេឡូក្រាម។',
    ),
    numeric(t`$|\vec{u}| = 4$, $|\vec{v}| = 5$, $\theta = 30^\circ$។ $|\vec{u}\times\vec{v}| = ?$`, 10, t`$20\sin 30^\circ$។`),
    trueFalse(t`បើ $\vec{u}\times\vec{v} = \vec{0}$ ($\vec{u}, \vec{v} \ne \vec{0}$) នោះ $\vec{u}$ និង $\vec{v}$ ស្របគ្នា។`, true, t`$\sin\theta = 0$។`),
    mc(
      t`$\vec{u}\times\vec{v} = (1, -2, 3)$។ $(2\vec{u})\times(-\vec{v}) = ?$`,
      [
        [t`$(-2, 4, -6)$`, true],
        [t`$(2, -4, 6)$`, false],
        [t`$(-1, 2, -3)$`, false],
        [t`$(2, 4, 6)$`, false],
      ],
      t`$-2(\vec{u}\times\vec{v})$។`,
    ),
    numeric(t`ប្រវែងនៃ $(1, 1, 0)\times(0, 1, 2)$?`, 3, t`$|(2, -2, 1)|$។`),
    numeric(
      t`$\vec{u} = (2, 1, -2)$, $\vec{v} = (1, 0, 1)$។ $\sin\theta = ?$`,
      1,
      t`$\frac{3\sqrt{2}}{3\sqrt{2}}$។`,
    ),
    trueFalse(t`$\vec{u}\cdot(\vec{v}\times\vec{w}) = (\vec{u}\times\vec{v})\cdot\vec{w}$។`, true, 'លក្ខណៈទី ៦។'),
    mc(
      'ទិសដៅនៃ u × v កំណត់ដោយ៖',
      [
        ['ច្បាប់ដៃស្ដាំ', true],
        ['ច្បាប់ដៃឆ្វេង', false],
        ['ទិសនៃ u + v', false],
        ['ទិសនៃ u − v', false],
      ],
      'ម្រាមដៃពី u ទៅ v មេដៃ = u × v។',
    ),
    numeric(
      t`$|\vec{u}|^2 = 2$, $|\vec{v}|^2 = 5$, $\vec{u}\cdot\vec{v} = 1$។ $|\vec{u}\times\vec{v}|^2 = ?$`,
      9,
      'អត្តសញ្ញាណឡាក្រង់៖ 10 − 1។',
    ),
    fillBlank(t`$|\vec{u}\times\vec{v}|^2 = |\vec{u}|^2|\vec{v}|^2 - (\vec{u}\cdot\vec{v})^{\square}$។ បំពេញ៖ ______`, ['2'], 'អត្តសញ្ញាណឡាក្រង់។'),
  ],
});
