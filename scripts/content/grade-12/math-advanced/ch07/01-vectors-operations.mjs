// ជំពូក៧ (រំលឹកមូលដ្ឋាន) — វ៉ិចទ័រក្នុងលំហ និងប្រមាណវិធី (សៀវភៅ ទំព័រ ១៧៣ ៖ មូលដ្ឋានដូចវ៉ិចទ័រក្នុងប្លង់)
import { fillBlank, graph, lesson, mc, numeric, trueFalse } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'រំលឹក៖ វ៉ិចទ័រក្នុងលំហ និងប្រមាណវិធី',
  slug: 'adv-vectors-operations',
  minutes: 45,
  pages: '១៧៣ (មូលដ្ឋានពីថ្នាក់ទី១១)',
  objectives: [
    t`សរសេរវ៉ិចទ័រក្នុងតម្រុយអរតូណរម៉ាល់ $(O, \vec{i}, \vec{j}, \vec{k})$ ជាកូអរដោនេ $(u_1, u_2, u_3)$។`,
    t`គណនា $\overrightarrow{AB}$ ផលបូក ផលដក ផលគុណនឹងចំនួនពិត និងប្រវែង $|\vec{u}|$។`,
    'ស្គាល់វ៉ិចទ័រកូលីនេអ៊ែរ និងចំណុចកណ្ដាលនៃអង្កត់។',
  ],
  body: t`
## ១. តម្រុយក្នុងលំហ

ក្នុងលំហ យើងប្រើអ័ក្សបី $Ox, Oy, Oz$ កែងគ្នាពីរៗ ជាមួយវ៉ិចទ័រឯកតា $\vec{i}, \vec{j}, \vec{k}$។ ចំណុច $M(x, y, z)$ មានវ៉ិចទ័រទីតាំង

$$
\overrightarrow{OM} = x\vec{i} + y\vec{j} + z\vec{k}
$$

### និយមន័យ៖ កូអរដោនេនៃវ៉ិចទ័រ

$\vec{u} = u_1\vec{i} + u_2\vec{j} + u_3\vec{k}$ សរសេរខ្លី $\vec{u} = (u_1, u_2, u_3)$។ ចំពោះពីរចំណុច $A(x_A, y_A, z_A)$ និង $B(x_B, y_B, z_B)$:

$$
\overrightarrow{AB} = (x_B - x_A,\; y_B - y_A,\; z_B - z_A)
$$

## ២. ប្រមាណវិធី

### រូបមន្ត៖ ប្រមាណវិធីលើកូអរដោនេ

ចំពោះ $\vec{u} = (u_1, u_2, u_3)$, $\vec{v} = (v_1, v_2, v_3)$ និង $k \in \mathbb{R}$:

- $\vec{u} + \vec{v} = (u_1 + v_1,\; u_2 + v_2,\; u_3 + v_3)$
- $k\vec{u} = (ku_1,\; ku_2,\; ku_3)$
- $|\vec{u}| = \sqrt{u_1^2 + u_2^2 + u_3^2}$
- ចំណុចកណ្ដាល $I$ នៃ $[AB]$: $I\left(\frac{x_A + x_B}{2}, \frac{y_A + y_B}{2}, \frac{z_A + z_B}{2}\right)$

${graph({
  xRange: [-1, 5],
  yRange: [-1, 4],
  xLabel: 'x',
  yLabel: 'y',
  segments: [
    { from: [0, 0], to: [3, 1], color: 'violet', arrow: true, label: 'u' },
    { from: [0, 0], to: [1, 2], color: 'emerald', arrow: true, label: 'v' },
    { from: [0, 0], to: [4, 3], color: 'rose', arrow: true, label: 'u + v' },
    { from: [3, 1], to: [4, 3], color: 'emerald', dashed: true },
    { from: [1, 2], to: [4, 3], color: 'violet', dashed: true },
  ],
  caption: 'ក្បួនប្រលេឡូក្រាម៖ ដូចក្នុងប្លង់ ប៉ុន្តែមានកូអរដោនេទីបី z',
})}

### ឧទាហរណ៍ ១

$A(1, 0, 2)$, $B(3, -2, 3)$។

- $\overrightarrow{AB} = (2, -2, 1)$, $|\overrightarrow{AB}| = \sqrt{4 + 4 + 1} = 3$
- ចំណុចកណ្ដាល $I(2, -1, 2.5)$

### ឧទាហរណ៍ ២

$\vec{u} = (1, -1, 2)$, $\vec{v} = (0, 3, -1)$: $2\vec{u} - \vec{v} = (2, -5, 5)$។

### ឧទាហរណ៍ ៣៖ វ៉ិចទ័រឯកតា

វ៉ិចទ័រឯកតាទិសដៅដូច $\vec{u} = (2, -1, 2)$: $|\vec{u}| = 3$ ⟹ $\frac{\vec{u}}{|\vec{u}|} = \left(\frac{2}{3}, -\frac{1}{3}, \frac{2}{3}\right)$។

## ៣. វ៉ិចទ័រកូលីនេអ៊ែរ

### និយមន័យ៖ កូលីនេអ៊ែរ

$\vec{u}$ និង $\vec{v} \ne \vec{0}$ **កូលីនេអ៊ែរ** (ស្របគ្នា) បើមាន $k$ ដែល $\vec{u} = k\vec{v}$ — កូអរដោនេសមាមាត្រគ្នា។ ចំណុច $A, B, C$ រត់លើបន្ទាត់តែមួយ ⟺ $\overrightarrow{AB}$ និង $\overrightarrow{AC}$ កូលីនេអ៊ែរ។

### ឧទាហរណ៍ ៤

$\vec{u} = (2, -1, 3)$ និង $\vec{v} = (-4, 2, -6)$: $\vec{v} = -2\vec{u}$ ⟹ កូលីនេអ៊ែរ (ទិសដៅផ្ទុយ)។ រក $m$ ដែល $(1, m, 3)$ កូលីនេអ៊ែរនឹង $(2, 4, 6)$: សមាមាត្រ $\frac{1}{2}$ ⟹ $m = 2$។

### កំហុសដែលជួបញឹកញាប់

- គណនា $\overrightarrow{AB}$ ជា $A - B$ (ត្រូវជា $B - A$)។
- ភ្លេចកូអរដោនេទីបីពេលគណនាប្រវែង។
`,
  practice: [
    [t`$A(2, 1, -1)$, $B(4, -1, 0)$។ រក $\overrightarrow{AB}$ និង $AB$។`, t`$(2, -2, 1)$, $AB = 3$។`],
    [t`រកវ៉ិចទ័រឯកតាទិសដៅ $\vec{u} = (0, 3, 4)$។`, t`$\left(0, \frac{3}{5}, \frac{4}{5}\right)$។`],
    [t`តើ $A(1, 2, 3)$, $B(2, 4, 4)$, $C(4, 8, 6)$ រត់លើបន្ទាត់តែមួយទេ?`, t`$\overrightarrow{AB} = (1, 2, 1)$, $\overrightarrow{AC} = (3, 6, 3) = 3\overrightarrow{AB}$ ⟹ បាទ/ចាស។`],
    [t`$I(1, 1, 1)$ ជាចំណុចកណ្ដាលនៃ $[AB]$ ដែល $A(3, -1, 0)$។ រក $B$។`, t`$B(-1, 3, 2)$។`],
  ],
  keyPoints: [
    t`$\overrightarrow{AB} = B - A$ (តាមកូអរដោនេ)។`,
    t`$|\vec{u}| = \sqrt{u_1^2 + u_2^2 + u_3^2}$។`,
    t`កូលីនេអ៊ែរ ⟺ $\vec{u} = k\vec{v}$ (កូអរដោនេសមាមាត្រ)។`,
  ],
  questions: [
    numeric(t`$A(1, 0, 2)$, $B(3, -2, 3)$។ $AB = ?$`, 3, t`$\sqrt{4 + 4 + 1}$។`),
    mc(
      t`$\vec{u} = (1, -1, 2)$, $\vec{v} = (0, 3, -1)$។ $2\vec{u} - \vec{v} = ?$`,
      [
        [t`$(2, -5, 5)$`, true],
        [t`$(2, 1, 3)$`, false],
        [t`$(2, -5, 3)$`, false],
        [t`$(1, -4, 3)$`, false],
      ],
      t`$(2, -2, 4) - (0, 3, -1)$។`,
    ),
    numeric(t`$|\vec{u}|$ ដែល $\vec{u} = (2, -1, 2)$?`, 3, t`$\sqrt{9}$។`),
    numeric(t`$(1, m, 3)$ កូលីនេអ៊ែរនឹង $(2, 4, 6)$។ $m = ?$`, 2, t`សមាមាត្រ $\frac{1}{2}$។`),
    trueFalse(t`$(2, -1, 3)$ និង $(-4, 2, -6)$ កូលីនេអ៊ែរ។`, true, t`$-2$ ដង។`),
    mc(
      t`ចំណុចកណ្ដាលនៃ $A(1, 4, -2)$ និង $B(3, 0, 6)$:`,
      [
        [t`$(2, 2, 2)$`, true],
        [t`$(1, -2, 4)$`, false],
        [t`$(4, 4, 4)$`, false],
        [t`$(2, 2, 4)$`, false],
      ],
      'មធ្យមនៃកូអរដោនេនីមួយៗ។',
    ),
    numeric(t`$|\vec{u}|$ ដែល $\vec{u} = (0, 3, 4)$?`, 5, t`$\sqrt{25}$។`),
    trueFalse(t`$\overrightarrow{AB} = (x_A - x_B, y_A - y_B, z_A - z_B)$។`, false, 'ចុង − ដើម។'),
    numeric(t`$A(1,2,3)$, $\overrightarrow{AB} = (2,-1,4)$។ $z_B = ?$`, 7, t`$3 + 4$។`),
    fillBlank(t`$\overrightarrow{OM} = x\vec{i} + y\vec{j} + z\,\square$។ បំពេញ (k)៖ ______`, ['k', '\\vec{k}'], 'វ៉ិចទ័រឯកតាអ័ក្ស Oz។'),
  ],
});
