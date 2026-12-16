// ជំពូក៧ (រំលឹកមូលដ្ឋាន) — ផលគុណស្កាលែ (ត្រូវការក្នុងសម្រាយ |u × v| និងសមីការប្លង់ ទំព័រ ១៧៨, ១៨៨)
import { fillBlank, lesson, mc, numeric, trueFalse } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'រំលឹក៖ ផលគុណស្កាលែ និងមុំរវាងវ៉ិចទ័រ',
  slug: 'adv-dot-product',
  minutes: 45,
  pages: '១៧៨, ១៨៨ (ប្រើផលគុណស្កាលែ)',
  objectives: [
    t`គណនាផលគុណស្កាលែ $\vec{u}\cdot\vec{v} = u_1v_1 + u_2v_2 + u_3v_3$។`,
    t`រកមុំរវាងវ៉ិចទ័រ ដោយ $\cos\theta = \frac{\vec{u}\cdot\vec{v}}{|\vec{u}||\vec{v}|}$។`,
    t`ប្រើលក្ខខណ្ឌកែង $\vec{u}\cdot\vec{v} = 0$ និងចំណោលកែង។`,
  ],
  body: t`
## ១. និយមន័យ

### និយមន័យ៖ ផលគុណស្កាលែ

$$
\vec{u}\cdot\vec{v} = |\vec{u}|\,|\vec{v}|\cos\theta = u_1v_1 + u_2v_2 + u_3v_3
$$

ដែល $\theta \in [0, \pi]$ ជាមុំរវាង $\vec{u}$ និង $\vec{v}$។ លទ្ធផលជា **ចំនួនពិត** (មិនមែនវ៉ិចទ័រ)។

### ឧទាហរណ៍ ១

$\vec{u} = (1, 2, -2)$, $\vec{v} = (3, 0, 4)$:

- $\vec{u}\cdot\vec{v} = 3 + 0 - 8 = -5$
- $|\vec{u}| = 3$, $|\vec{v}| = 5$ ⟹ $\cos\theta = -\frac{5}{15} = -\frac{1}{3}$ ⟹ $\theta \approx 109.5^\circ$ (មុំទាល)

### រូបមន្ត៖ លក្ខណៈ

- $\vec{u}\cdot\vec{v} = \vec{v}\cdot\vec{u}$
- $\vec{u}\cdot(\vec{v} + \vec{w}) = \vec{u}\cdot\vec{v} + \vec{u}\cdot\vec{w}$
- $\vec{u}\cdot\vec{u} = |\vec{u}|^2$
- $\vec{u} \perp \vec{v} \iff \vec{u}\cdot\vec{v} = 0$
- $\vec{i}\cdot\vec{j} = \vec{j}\cdot\vec{k} = \vec{k}\cdot\vec{i} = 0$, $\vec{i}\cdot\vec{i} = \vec{j}\cdot\vec{j} = \vec{k}\cdot\vec{k} = 1$

## ២. មុំ និងភាពកែង

### ឧទាហរណ៍ ២

រក $m$ ដែល $\vec{u} = (2, m, 1)$ កែងនឹង $\vec{v} = (1, 3, -5)$:

$$
2 + 3m - 5 = 0 \;\Longrightarrow\; m = 1
$$

### ឧទាហរណ៍ ៣៖ មុំនៃត្រីកោណ

$A(1, 0, 0)$, $B(0, 1, 0)$, $C(0, 0, 1)$។ $\overrightarrow{AB} = (-1, 1, 0)$, $\overrightarrow{AC} = (-1, 0, 1)$:

$$
\cos\widehat{BAC} = \frac{1}{\sqrt{2}\sqrt{2}} = \frac{1}{2} \;\Longrightarrow\; \widehat{BAC} = 60^\circ
$$

(ត្រីកោណ $ABC$ ជាត្រីកោណសម័ង្ស — ជ្រុងទាំងបីស្មើ $\sqrt{2}$)។

## ៣. ចំណោលកែង

### រូបមន្ត៖ ចំណោល

ប្រវែងចំណោលនៃ $\vec{u}$ លើទិស $\vec{v}$ គឺ $\frac{|\vec{u}\cdot\vec{v}|}{|\vec{v}|}$ — រូបមន្តនេះនឹងផ្ដល់ **ចម្ងាយពីចំណុចទៅប្លង់** នៅមេរៀនខាងមុខ។

### ឧទាហរណ៍ ៤

ចំណោលនៃ $\vec{u} = (3, 1, 2)$ លើ $\vec{v} = (0, 0, 1)$ (អ័ក្ស $Oz$): $\frac{|2|}{1} = 2$ — ជាកម្ពស់ $z$ ពិតប្រាកដ។

### ឧទាហរណ៍ ៥៖ កម្មន្តនៃកម្លាំង (រូបវិទ្យា)

កម្លាំងថេរ $\vec{F}$ (N) រំកិលវត្ថុតាមវ៉ិចទ័រ $\vec{d}$ (m) ធ្វើ **កម្មន្ត** $W = \vec{F}\cdot\vec{d}$ (J)។ ឧ. $\vec{F} = (10, 0, 5)$, វត្ថុរំកិលពី $A(0, 0, 0)$ ទៅ $B(4, 3, 0)$:

$$
W = (10, 0, 5)\cdot(4, 3, 0) = 40 \text{ J}
$$

សមាសធាតុ $5$ N តាមអ័ក្ស $Oz$ មិនធ្វើកម្មន្តទេ ព្រោះវាកែងនឹងការរំកិល។

### កំហុសដែលជួបញឹកញាប់

- សរសេរ $\vec{u}\cdot\vec{v}$ ជាវ៉ិចទ័រ $(u_1v_1, u_2v_2, u_3v_3)$ — ត្រូវ **បូក** ទាំងបី។
- $\cos\theta < 0$ មិនមែនខុសទេ៖ វាមានន័យថាមុំទាល។
`,
  practice: [
    [t`គណនា $(2, -1, 3)\cdot(1, 4, 2)$។`, t`$2 - 4 + 6 = 4$។`],
    [t`រកមុំរវាង $(1, 1, 0)$ និង $(0, 1, 1)$។`, t`$\cos\theta = \frac{1}{2}$ ⟹ $60^\circ$។`],
    [t`រក $a$ ដែល $(a, 2, -1) \perp (3, a, 4)$។`, t`$3a + 2a - 4 = 0$ ⟹ $a = 0.8$។`],
    [t`$|\vec{u}| = 2$, $|\vec{v}| = 3$, $\theta = 60^\circ$។ គណនា $|\vec{u} + \vec{v}|$។`, t`$|\vec{u} + \vec{v}|^2 = 4 + 9 + 2(3) = 19$ ⟹ $\sqrt{19}$។`],
  ],
  keyPoints: [
    t`$\vec{u}\cdot\vec{v} = u_1v_1 + u_2v_2 + u_3v_3 = |\vec{u}||\vec{v}|\cos\theta$។`,
    t`កែង ⟺ $\vec{u}\cdot\vec{v} = 0$។`,
    t`$\vec{u}\cdot\vec{u} = |\vec{u}|^2$។`,
  ],
  questions: [
    numeric(t`$(1, 2, -2)\cdot(3, 0, 4) = ?$`, -5, t`$3 - 8$។`),
    numeric(t`$m$ ដែល $(2, m, 1) \perp (1, 3, -5)$?`, 1, t`$3m - 3 = 0$។`),
    mc(
      t`មុំរវាង $(1, 1, 0)$ និង $(0, 1, 1)$:`,
      [
        [t`$60^\circ$`, true],
        [t`$45^\circ$`, false],
        [t`$90^\circ$`, false],
        [t`$30^\circ$`, false],
      ],
      t`$\cos\theta = \frac{1}{2}$។`,
    ),
    trueFalse(t`ផលគុណស្កាលែនៃវ៉ិចទ័រពីរ ជាវ៉ិចទ័រ។`, false, 'វាជាចំនួនពិត។'),
    numeric(t`$(2, -1, 3)\cdot(1, 4, 2) = ?$`, 4, t`$2 - 4 + 6$។`),
    mc(
      t`បើ $\vec{u}\cdot\vec{v} < 0$ នោះមុំរវាងវាជា៖`,
      [
        ['មុំទាល', true],
        ['មុំស្រួច', false],
        ['មុំកែង', false],
        ['មុំសូន្យ', false],
      ],
      t`$\cos\theta < 0$។`,
    ),
    numeric(t`$\vec{i}\cdot\vec{k} = ?$`, 0, 'ពីរអ័ក្សកែងគ្នា។'),
    numeric(t`$|\vec{u}| = 2$, $|\vec{v}| = 3$, $\theta = 60^\circ$។ $\vec{u}\cdot\vec{v} = ?$`, 3, t`$6 \times \frac{1}{2}$។`),
    trueFalse(t`$\vec{u}\cdot\vec{u} = |\vec{u}|^2$។`, true, t`$u_1^2 + u_2^2 + u_3^2$។`),
    fillBlank(t`$\cos\theta = \frac{\vec{u}\cdot\vec{v}}{\square}$។ បំពេញ (|u||v|)៖ ______`, ['|u||v|', '|u| |v|', '|\\vec{u}||\\vec{v}|'], 'ផលគុណប្រវែង។'),
  ],
});
