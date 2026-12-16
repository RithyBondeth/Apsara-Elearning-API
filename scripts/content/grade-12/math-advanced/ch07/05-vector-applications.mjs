// ជំពូក៧ មេរៀនទី១ — ផ្ទៃក្រឡាប្រលេឡូក្រាម ត្រីកោណ និងម៉ូម៉ង់នៃកម្លាំង (សៀវភៅ ទំព័រ ១៧៧–១៨១)
import { fillBlank, graph, lesson, mc, numeric, trueFalse } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'អនុវត្តន៍ផលគុណវ៉ិចទ័រ៖ ផ្ទៃក្រឡា និងម៉ូម៉ង់នៃកម្លាំង',
  slug: 'adv-vector-applications',
  minutes: 50,
  pages: '១៧៧–១៨១',
  objectives: [
    t`គណនាផ្ទៃក្រឡាប្រលេឡូក្រាម $S = |\vec{u}\times\vec{v}|$ និងត្រីកោណ $S = \frac{1}{2}|\vec{u}\times\vec{v}|$ ក្នុងលំហ។`,
    'បង្ហាញថាចតុកោណមួយជាប្រលេឡូក្រាម ហើយរកផ្ទៃក្រឡារបស់វា។',
    t`គណនាម៉ូម៉ង់នៃកម្លាំង $\vec{M} = \overrightarrow{PQ}\times\vec{F}$ ក្នុងរូបវិទ្យា។`,
  ],
  body: t`
## ១. ផ្ទៃក្រឡា

ប្រលេឡូក្រាមដែលសង់លើ $\vec{u}$ និង $\vec{v}$ មានបាត $|\vec{u}|$ និងកម្ពស់ $|\vec{v}|\sin\theta$ ដូច្នេះ៖

### រូបមន្ត៖ ផ្ទៃក្រឡា

- ប្រលេឡូក្រាមសង់លើ $\vec{u}, \vec{v}$: $\;S = |\vec{u}\times\vec{v}|$
- ត្រីកោណសង់លើ $\vec{u}, \vec{v}$: $\;S = \frac{1}{2}\,|\vec{u}\times\vec{v}|$

ចំពោះត្រីកោណ $ABC$: $S = \frac{1}{2}\,|\overrightarrow{AB}\times\overrightarrow{AC}|$។

### ឧទាហរណ៍ ១៖ ត្រីកោណ

$A(1, 1, 0)$, $B(3, 1, 2)$, $C(2, 3, 1)$។

- $\overrightarrow{AB} = (2, 0, 2)$, $\overrightarrow{AC} = (1, 2, 1)$
- $\overrightarrow{AB}\times\overrightarrow{AC} = (0 - 4,\; -(2 - 2),\; 4 - 0) = (-4, 0, 4)$
- $S = \frac{1}{2}\sqrt{16 + 16} = \frac{4\sqrt{2}}{2} = 2\sqrt{2} \approx 2.83$ ឯកតាផ្ទៃក្រឡា

### ឧទាហរណ៍ ២៖ បង្ហាញថាជាប្រលេឡូក្រាម

ចំណុច $A(1, 2, 0)$, $B(3, 3, 1)$, $C(4, 5, 4)$, $D(2, 4, 3)$។

- $\overrightarrow{AB} = (2, 1, 1)$ និង $\overrightarrow{DC} = (2, 1, 1)$ ⟹ $\overrightarrow{AB} = \overrightarrow{DC}$ ⟹ $ABCD$ ជាប្រលេឡូក្រាម
- $\overrightarrow{AD} = (1, 2, 3)$, $\;\overrightarrow{AB}\times\overrightarrow{AD} = (3 - 2,\; -(6 - 1),\; 4 - 1) = (1, -5, 3)$
- $S = \sqrt{1 + 25 + 9} = \sqrt{35} \approx 5.92$ ឯកតាផ្ទៃក្រឡា

${graph({
  xRange: [-0.5, 6.5],
  yRange: [-0.5, 3.5],
  segments: [
    { from: [0.5, 0.5], to: [4.5, 0.5], color: 'violet', arrow: true, label: 'AB' },
    { from: [0.5, 0.5], to: [2, 3], color: 'emerald', arrow: true, label: 'AD' },
    { from: [4.5, 0.5], to: [6, 3], color: 'slate', dashed: true },
    { from: [2, 3], to: [6, 3], color: 'slate', dashed: true },
    { from: [0.5, 0.5], to: [6, 3], color: 'rose', dashed: true, label: 'AC' },
  ],
  points: [
    { x: 0.5, y: 0.5, label: 'A' },
    { x: 4.5, y: 0.5, label: 'B' },
    { x: 6, y: 3, label: 'C' },
    { x: 2, y: 3, label: 'D' },
  ],
  caption: 'S(ABCD) = |AB × AD|; S(ABC) = ½|AB × AC| = ពាក់កណ្ដាលប្រលេឡូក្រាម',
})}

### ចំណុចសំខាន់៖ ប្រើកំពូលរួម

វ៉ិចទ័រទាំងពីរត្រូវ **ចេញពីកំពូលតែមួយ** ($\overrightarrow{AB}$ និង $\overrightarrow{AD}$) មិនមែន $\overrightarrow{AB}$ និង $\overrightarrow{CD}$ ទេ (ពីរវ៉ិចទ័រនោះស្របគ្នា ⟹ ផលគុណ $\vec{0}$)។

## ២. ម៉ូម៉ង់នៃកម្លាំង

### និយមន័យ៖ ម៉ូម៉ង់

បើកម្លាំង $\vec{F}$ មានចំណុចចាប់នៅ $Q$ នោះ **ម៉ូម៉ង់** នៃ $\vec{F}$ ធៀបនឹងចំណុច $P$ គឺ

$$
\vec{M} = \overrightarrow{PQ}\times\vec{F}, \qquad |\vec{M}| = |\overrightarrow{PQ}|\,|\vec{F}|\sin\varphi
$$

ដែល $\varphi$ ជាមុំរវាង $\overrightarrow{PQ}$ និង $\vec{F}$។ ឯកតា៖ ញូតុន-ម៉ែត្រ (N·m)។ $\vec{M}$ ជាអ័ក្សដែលវត្ថុមានទំនោរវិលជុំវិញ។

### ឧទាហរណ៍ ៣៖ គន្លឹះមួល

ដៃគន្លឹះប្រវែង $0.25$ m តាមអ័ក្ស $Ox$: $\overrightarrow{PQ} = (0.25, 0, 0)$ ហើយសង្កត់ចុះ $60$ N: $\vec{F} = (0, 0, -60)$។

$$
\vec{M} = \begin{vmatrix} \vec{i} & \vec{j} & \vec{k} \\ 0.25 & 0 & 0 \\ 0 & 0 & -60 \end{vmatrix} = 0\,\vec{i} - (-15)\,\vec{j} + 0\,\vec{k} = 15\,\vec{j}
$$

$|\vec{M}| = 15$ N·m (ផ្ទៀងផ្ទាត់៖ $0.25 \times 60 \times \sin 90^\circ = 15$)។

### ឧទាហរណ៍ ៤៖ ដៃលើកផ្អៀង

ដៃប្រវែង $0.3$ m ក្នុងប្លង់ $yOz$ ផ្អៀង $30^\circ$ ពីផ្ដេក៖ $\overrightarrow{PQ} = (0,\; 0.15\sqrt{3},\; 0.15)$, កម្លាំង $\vec{F} = (0, 0, -40)$:

$$
\vec{M} = \left(0.15\sqrt{3}\,(-40) - 0.15\cdot 0\right)\vec{i} - 0\,\vec{j} + 0\,\vec{k} = -6\sqrt{3}\,\vec{i}
$$

$|\vec{M}| = 6\sqrt{3} \approx 10.39$ N·m — តិចជាង $0.3 \times 40 = 12$ ព្រោះកម្លាំងមិនកែងនឹងដៃ ($\varphi = 120^\circ$)។

### កំហុសដែលជួបញឹកញាប់

- ភ្លេចកត្តា $\frac{1}{2}$ សម្រាប់ត្រីកោណ។
- ប្រើវ៉ិចទ័រពីរដែលមិនចេញពីកំពូលរួម។
`,
  practice: [
    [t`រកផ្ទៃក្រឡាត្រីកោណ $A(2, 0, 1)$, $B(3, 1, 1)$, $C(2, 2, 3)$។`, t`$\overrightarrow{AB} = (1, 1, 0)$, $\overrightarrow{AC} = (0, 2, 2)$, ផលគុណ $(2, -2, 2)$ ⟹ $S = \frac{1}{2}\cdot 2\sqrt{3} = \sqrt{3}$។`],
    [t`រកផ្ទៃក្រឡាប្រលេឡូក្រាមសង់លើ $\vec{u} = (1, 0, 2)$, $\vec{v} = (0, 3, 0)$។`, t`$\vec{u}\times\vec{v} = (-6, 0, 3)$ ⟹ $\sqrt{45} = 3\sqrt{5}$។`],
    [t`$A(1, 0, 2)$, $B(3, 1, 2)$, $D(1, 2, 3)$។ រកផ្ទៃក្រឡាប្រលេឡូក្រាម $ABCD$ និងកូអរដោនេ $C$។`, t`$\overrightarrow{AB}\times\overrightarrow{AD} = (1, -2, 4)$ ⟹ $S = \sqrt{21}$; $C = B + \overrightarrow{AD} = (3, 3, 3)$។`],
    [t`កម្លាំង $50$ N កែងនឹងដៃប្រវែង $0.4$ m។ ម៉ូម៉ង់?`, t`$0.4 \times 50 = 20$ N·m។`],
  ],
  keyPoints: [
    t`ប្រលេឡូក្រាម៖ $S = |\vec{u}\times\vec{v}|$; ត្រីកោណ៖ $S = \frac{1}{2}|\overrightarrow{AB}\times\overrightarrow{AC}|$។`,
    t`$ABCD$ ប្រលេឡូក្រាម ⟺ $\overrightarrow{AB} = \overrightarrow{DC}$។`,
    t`ម៉ូម៉ង់ $\vec{M} = \overrightarrow{PQ}\times\vec{F}$, $|\vec{M}| = |\overrightarrow{PQ}||\vec{F}|\sin\varphi$។`,
  ],
  questions: [
    numeric(
      t`ត្រីកោណ $A(1, 1, 0)$, $B(3, 1, 2)$, $C(2, 3, 1)$។ ផ្ទៃក្រឡា (ទសភាគ ២ ខ្ទង់)?`,
      2.83,
      t`$2\sqrt{2}$។`,
    ),
    numeric(
      t`ប្រលេឡូក្រាមសង់លើ $(2, 1, 1)$ និង $(1, 2, 3)$។ ផ្ទៃក្រឡា (ទសភាគ ២ ខ្ទង់)?`,
      5.92,
      t`$|(1, -5, 3)| = \sqrt{35}$។`,
    ),
    mc(
      t`ផ្ទៃក្រឡាត្រីកោណ $ABC$ គឺ៖`,
      [
        [t`$\frac{1}{2}|\overrightarrow{AB}\times\overrightarrow{AC}|$`, true],
        [t`$|\overrightarrow{AB}\times\overrightarrow{AC}|$`, false],
        [t`$\frac{1}{2}\overrightarrow{AB}\cdot\overrightarrow{AC}$`, false],
        [t`$|\overrightarrow{AB}||\overrightarrow{AC}|$`, false],
      ],
      'ពាក់កណ្ដាលប្រលេឡូក្រាម។',
    ),
    trueFalse(
      t`ចំពោះប្រលេឡូក្រាម $ABCD$ គេអាចប្រើ $|\overrightarrow{AB}\times\overrightarrow{DC}|$ ជាផ្ទៃក្រឡា។`,
      false,
      t`$\overrightarrow{AB} = \overrightarrow{DC}$ ⟹ ផលគុណ $\vec{0}$។`,
    ),
    numeric(t`ដៃ $0.25$ m, កម្លាំង $60$ N កែង។ $|\vec{M}|$ (N·m)?`, 15, t`$0.25 \times 60$។`),
    numeric(
      t`ដៃ $0.3$ m, កម្លាំង $40$ N, $\varphi = 120^\circ$។ $|\vec{M}|$ (ទសភាគ ២ ខ្ទង់)?`,
      10.39,
      t`$12\sin 120^\circ = 6\sqrt{3}$។`,
      { tolerance: 0.02 },
    ),
    numeric(
      t`ផ្ទៃក្រឡាប្រលេឡូក្រាមសង់លើ $\vec{u} = (1, 0, 2)$, $\vec{v} = (0, 3, 0)$ (ទសភាគ ២ ខ្ទង់)?`,
      6.71,
      t`$3\sqrt{5}$។`,
    ),
    mc(
      t`$A(1, 2, 0)$, $B(3, 3, 1)$, $D(2, 4, 3)$។ កំពូល $C$ នៃប្រលេឡូក្រាម $ABCD$:`,
      [
        [t`$(4, 5, 4)$`, true],
        [t`$(0, 3, 2)$`, false],
        [t`$(6, 9, 4)$`, false],
        [t`$(2, 1, 1)$`, false],
      ],
      t`$C = B + \overrightarrow{AD}$។`,
    ),
    numeric(t`ត្រីកោណ $O$, $(2, 0, 0)$, $(0, 3, 0)$។ ផ្ទៃក្រឡា?`, 3, t`$\frac{1}{2}|(0, 0, 6)|$។`),
    fillBlank(t`ម៉ូម៉ង់ $\vec{M} = \overrightarrow{PQ}\times\square$។ បំពេញ (F)៖ ______`, ['F', '\\vec{F}'], 'កម្លាំង។'),
  ],
});
