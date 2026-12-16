// ជំពូក៧ មេរៀនទី២ — ចម្ងាយពីចំណុចមួយទៅបន្ទាត់មួយក្នុងលំហ (សៀវភៅ ទំព័រ ១៩៤–១៩៥)
import { fillBlank, graph, lesson, mc, numeric, trueFalse } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'ចម្ងាយពីចំណុចទៅបន្ទាត់ និងរវាងបន្ទាត់ពីរ',
  slug: 'adv-distance-point-line',
  minutes: 50,
  pages: '១៩៤–១៩៥',
  objectives: [
    t`ទាញរក ហើយប្រើ $D = \frac{|\overrightarrow{PQ}\times\vec{u}|}{|\vec{u}|}$ សម្រាប់ចម្ងាយពីចំណុចទៅបន្ទាត់។`,
    'រកជើងកែង (ចំណោលកែង) នៃចំណុចលើបន្ទាត់ ជាវិធីទីពីរ។',
    'គណនាចម្ងាយរវាងបន្ទាត់ស្រប និងបន្ទាត់ខ្វែងគ្នា។',
  ],
  body: t`
## ១. រូបមន្ត

បន្ទាត់ $L$ កាត់តាម $P$ មានវ៉ិចទ័រប្រាប់ទិស $\vec{u}$។ ចំណុច $Q$ នៅក្រៅ $L$។ តាង $\theta$ ជាមុំរវាង $\vec{u}$ និង $\overrightarrow{PQ}$។ ក្នុងត្រីកោណកែង ចម្ងាយ $D = |\overrightarrow{PQ}|\sin\theta$។ ប៉ុន្តែ $|\vec{u}|\,|\overrightarrow{PQ}|\sin\theta = |\overrightarrow{PQ}\times\vec{u}|$ ដូច្នេះ៖

### រូបមន្ត៖ ចម្ងាយពីចំណុចទៅបន្ទាត់

$$
D = |\overrightarrow{PQ}|\sin\theta = \frac{|\overrightarrow{PQ}\times\vec{u}|}{|\vec{u}|}
$$

${graph({
  xRange: [-0.5, 6.5],
  yRange: [-0.8, 3.5],
  segments: [
    { from: [-0.3, 0], to: [6.3, 0], color: 'slate', label: 'L' },
    { from: [0.5, 0], to: [2.2, 0], color: 'emerald', arrow: true, label: 'u' },
    { from: [0.5, 0], to: [4, 2.8], color: 'violet', arrow: true, label: 'PQ' },
    { from: [4, 2.8], to: [4, 0], color: 'rose', dashed: true, label: 'D = |PQ| sin θ' },
  ],
  points: [
    { x: 0.5, y: 0, label: 'P' },
    { x: 4, y: 2.8, label: 'Q', color: 'violet' },
    { x: 4, y: 0, label: 'H', color: 'rose' },
  ],
  caption: 'D = QH = ផ្ទៃក្រឡាប្រលេឡូក្រាមសង់លើ PQ និង u ចែកនឹងបាត |u|',
})}

**អត្ថន័យ៖** $|\overrightarrow{PQ}\times\vec{u}|$ ជាផ្ទៃក្រឡាប្រលេឡូក្រាម ហើយ $|\vec{u}|$ ជាបាត ⟹ ផលចែកជាកម្ពស់ = ចម្ងាយ។

### ឧទាហរណ៍ ១

$Q(3, 3, 0)$ ទៅ $L$: $x = t$, $y = 1 + 2t$, $z = -1 + 2t$។

- $P(0, 1, -1)$ ($t = 0$), $\vec{u} = (1, 2, 2)$, $|\vec{u}| = 3$
- $\overrightarrow{PQ} = (3, 2, 1)$
- $\overrightarrow{PQ}\times\vec{u} = (4 - 2,\; -(6 - 1),\; 6 - 2) = (2, -5, 4)$, ប្រវែង $\sqrt{45} = 3\sqrt{5}$
- $D = \frac{3\sqrt{5}}{3} = \sqrt{5} \approx 2.24$

## ២. វិធីទីពីរ៖ ជើងកែង

ជើងកែង $H$ នៅលើ $L$: $H = P + t\vec{u}$ ដែល $\overrightarrow{QH} \perp \vec{u}$ ⟹ $t = \frac{\overrightarrow{PQ}\cdot\vec{u}}{|\vec{u}|^2}$។

### ឧទាហរណ៍ ២ (ផ្ទៀងផ្ទាត់ឧទាហរណ៍ ១)

$t = \frac{(3, 2, 1)\cdot(1, 2, 2)}{9} = \frac{9}{9} = 1$ ⟹ $H(1, 3, 1)$, $\overrightarrow{QH} = (-2, 0, 1)$, $QH = \sqrt{5}$ ✓។ វិធីនេះផ្ដល់ទាំង **ចម្ងាយ** ទាំង **ចំណុចជិតបំផុត** $H$។

### ឧទាហរណ៍ ៣

$Q(1, 2, 3)$ ទៅ $x = 1 + t$, $y = -t$, $z = 2 + 2t$: $P(1, 0, 2)$, $\vec{u} = (1, -1, 2)$, $\overrightarrow{PQ} = (0, 2, 1)$។

$\overrightarrow{PQ}\times\vec{u} = (4 + 1,\; -(0 - 1),\; 0 - 2) = (5, 1, -2)$ ⟹ $D = \frac{\sqrt{30}}{\sqrt{6}} = \sqrt{5}$។ (នៅទីនេះ $\overrightarrow{PQ}\cdot\vec{u} = 0$ ដូច្នេះជើងកែងគឺ $P$ ផ្ទាល់ ហើយ $D = PQ = \sqrt{5}$ ✓)។

## ៣. ចម្ងាយរវាងបន្ទាត់ពីរ

### ចំណុចសំខាន់៖ ពីរករណី

- **បន្ទាត់ស្រប**៖ យកចំណុចមួយលើបន្ទាត់ទីមួយ ហើយគណនាចម្ងាយទៅបន្ទាត់ទីពីរ (រូបមន្តខាងលើ)។
- **បន្ទាត់ខ្វែងគ្នា** ($P_1, \vec{u}_1$) និង ($P_2, \vec{u}_2$)៖ ចំណោល $\overrightarrow{P_1P_2}$ លើទិសកែងរួម $\vec{u}_1\times\vec{u}_2$:

$$
D = \frac{|\overrightarrow{P_1P_2}\cdot(\vec{u}_1\times\vec{u}_2)|}{|\vec{u}_1\times\vec{u}_2|}
$$

### ឧទាហរណ៍ ៤៖ បន្ទាត់ខ្វែងគ្នា

$L_1$: កាត់តាម $(1, 0, 0)$, $\vec{u}_1 = (1, 1, 0)$; $\;L_2$: កាត់តាម $(2, 0, 3)$, $\vec{u}_2 = (0, 1, 1)$។

- $\vec{u}_1\times\vec{u}_2 = (1, -1, 1)$, $\;\overrightarrow{P_1P_2} = (1, 0, 3)$
- $D = \frac{|1 + 0 + 3|}{\sqrt{3}} = \frac{4}{\sqrt{3}} \approx 2.31$

(បើលទ្ធផលស្មើ $0$ បន្ទាត់ទាំងពីរប្រសព្វគ្នា)។

### កំហុសដែលជួបញឹកញាប់

- ភ្លេចចែកនឹង $|\vec{u}|$។
- យក $\overrightarrow{PQ}\cdot\vec{u}$ (ផលគុណស្កាលែ) ជំនួស $\overrightarrow{PQ}\times\vec{u}$ — ផលគុណស្កាលែផ្ដល់ចំណោល **តាមបន្ទាត់** មិនមែនចម្ងាយកែងទេ។
`,
  practice: [
    [t`រកចម្ងាយពី $(0, 0, 0)$ ទៅ $x = 1 + t$, $y = 1 - t$, $z = 2$។`, t`$P(1, 1, 2)$, $\vec{u} = (1, -1, 0)$, $\overrightarrow{PO} = (-1, -1, -2)$, ផលគុណ $(-2, -2, 2)$ ⟹ $D = \frac{2\sqrt{3}}{\sqrt{2}} = \sqrt{6}$។`],
    [t`រកជើងកែងពី $(2, 4, 1)$ ទៅអ័ក្ស $Ox$។`, t`$H(2, 0, 0)$, $D = \sqrt{16 + 1} = \sqrt{17}$។`],
    [t`រកចម្ងាយរវាងបន្ទាត់ស្រប $L_1$: $(t, 0, 0)$ និង $L_2$: $(s, 3, 4)$។`, t`ចំណុច $(0, 3, 4)$ ទៅ $L_1$ (អ័ក្ស $Ox$)៖ $\sqrt{9 + 16} = 5$។`],
    [t`រកចម្ងាយរវាងបន្ទាត់ខ្វែង $L_1$: $(t, 0, 0)$ និង $L_2$: $(0, s, 2)$។`, t`$\vec{u}_1\times\vec{u}_2 = (0, 0, 1)$, $\overrightarrow{P_1P_2} = (0, 0, 2)$ ⟹ $D = 2$។`],
  ],
  keyPoints: [
    t`$D = \frac{|\overrightarrow{PQ}\times\vec{u}|}{|\vec{u}|}$ (ចំណុចទៅបន្ទាត់)។`,
    t`ជើងកែង៖ $H = P + t\vec{u}$, $t = \frac{\overrightarrow{PQ}\cdot\vec{u}}{|\vec{u}|^2}$។`,
    t`ខ្វែង៖ $D = \frac{|\overrightarrow{P_1P_2}\cdot(\vec{u}_1\times\vec{u}_2)|}{|\vec{u}_1\times\vec{u}_2|}$។`,
  ],
  questions: [
    numeric(
      t`ចម្ងាយពី $Q(3, 3, 0)$ ទៅ $(t, 1 + 2t, -1 + 2t)$ (ទសភាគ ២ ខ្ទង់)?`,
      2.24,
      t`$\sqrt{5}$។`,
    ),
    mc(
      'ចម្ងាយពីចំណុច Q ទៅបន្ទាត់ (P, u)៖',
      [
        [t`$\frac{|\overrightarrow{PQ}\times\vec{u}|}{|\vec{u}|}$`, true],
        [t`$\frac{|\overrightarrow{PQ}\cdot\vec{u}|}{|\vec{u}|}$`, false],
        [t`$|\overrightarrow{PQ}\times\vec{u}|$`, false],
        [t`$|\overrightarrow{PQ}|\cos\theta$`, false],
      ],
      'ផ្ទៃក្រឡា ÷ បាត។',
    ),
    numeric(
      t`ជើងកែងពី $Q(3,3,0)$ ទៅ $(t, 1 + 2t, -1 + 2t)$ មាន $t = ?$`,
      1,
      t`$\frac{9}{9}$។`,
    ),
    numeric(t`ចម្ងាយពី $(2, 4, 1)$ ទៅអ័ក្ស $Ox$ (ទសភាគ ២ ខ្ទង់)?`, 4.12, t`$\sqrt{17}$។`),
    numeric(
      t`ចម្ងាយរវាងបន្ទាត់ខ្វែង $(1,0,0) + t(1,1,0)$ និង $(2,0,3) + s(0,1,1)$ (ទសភាគ ២ ខ្ទង់)?`,
      2.31,
      t`$\frac{4}{\sqrt{3}}$។`,
    ),
    trueFalse(
      t`បើ $\overrightarrow{P_1P_2}\cdot(\vec{u}_1\times\vec{u}_2) = 0$ (បន្ទាត់មិនស្រប) នោះបន្ទាត់ទាំងពីរប្រសព្វគ្នា។`,
      true,
      'ចម្ងាយ 0 ⟹ មានចំណុចរួម។',
    ),
    numeric(t`ចម្ងាយពី $O$ ទៅ $(1 + t, 1 - t, 2)$ (ទសភាគ ២ ខ្ទង់)?`, 2.45, t`$\sqrt{6}$។`),
    numeric(t`ចម្ងាយរវាង $(t, 0, 0)$ និង $(s, 3, 4)$?`, 5, t`$\sqrt{9 + 16}$។`),
    trueFalse(
      t`$\overrightarrow{PQ}\cdot\vec{u} = 0$ មានន័យថា $P$ ជាជើងកែងពី $Q$ ទៅបន្ទាត់។`,
      true,
      t`$t = 0$។`,
    ),
    fillBlank(t`$D = |\overrightarrow{PQ}|\,\square\,\theta$។ បំពេញ (sin ឬ cos)៖ ______`, ['sin'], 'ជ្រុងឈមនឹងមុំ θ។'),
  ],
});
