// ជំពូក៧ មេរៀនទី១ — និយមន័យផលគុណនៃពីរវ៉ិចទ័រក្នុងលំហ (សៀវភៅ ទំព័រ ១៧៤–១៧៥)
import { fillBlank, lesson, mc, numeric, trueFalse } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'ផលគុណវ៉ិចទ័រ u × v៖ និយមន័យ និងការគណនាដោយដេទែរមីណង់',
  slug: 'adv-cross-product',
  minutes: 50,
  pages: '១៧៤–១៧៥',
  objectives: [
    t`កំណត់ផលគុណវ៉ិចទ័រ $\vec{u}\times\vec{v}$ តាមកូអរដោនេ។`,
    'គណនាវាដោយដេទែរមីណង់លំដាប់ ៣ ពន្លាតតាមជួរដេកទី ១។',
    t`ស្គាល់ $\vec{i}\times\vec{j} = \vec{k}$ ហើយផ្ទៀងផ្ទាត់ថា $\vec{u}\times\vec{v}$ កែងនឹង $\vec{u}$ និង $\vec{v}$។`,
  ],
  body: t`
## ១. និយមន័យ

ផលគុណស្កាលែផ្ដល់ **ចំនួន**។ ផលគុណមួយទៀតនៃវ៉ិចទ័រពីរក្នុងលំហ ផ្ដល់ **វ៉ិចទ័រ** ដែលកែងនឹងវ៉ិចទ័រទាំងពីរ — មានប្រយោជន៍ខ្លាំងសម្រាប់ផ្ទៃក្រឡា មាឌ និងសមីការប្លង់។

### និយមន័យ៖ ផលគុណវ៉ិចទ័រ

បើ $\vec{u} = (u_1, u_2, u_3)$ និង $\vec{v} = (v_1, v_2, v_3)$ នោះ **ផលគុណវ៉ិចទ័រ** (ផលគុណនៃពីរវ៉ិចទ័រ) គឺ

$$
\vec{u}\times\vec{v} = (u_2v_3 - u_3v_2)\,\vec{i} - (u_1v_3 - u_3v_1)\,\vec{j} + (u_1v_2 - u_2v_1)\,\vec{k}
$$

## ២. គណនាដោយដេទែរមីណង់

ដើម្បីចាំងាយ គេសរសេរជាដេទែរមីណង់លំដាប់ ៣ ហើយពន្លាតតាមជួរដេកទី ១:

$$
\vec{u}\times\vec{v} =
\begin{vmatrix} \vec{i} & \vec{j} & \vec{k} \\ u_1 & u_2 & u_3 \\ v_1 & v_2 & v_3 \end{vmatrix}
= \begin{vmatrix} u_2 & u_3 \\ v_2 & v_3 \end{vmatrix}\vec{i}
- \begin{vmatrix} u_1 & u_3 \\ v_1 & v_3 \end{vmatrix}\vec{j}
+ \begin{vmatrix} u_1 & u_2 \\ v_1 & v_2 \end{vmatrix}\vec{k}
$$

**ល្បិច៖** ដើម្បីបានមេគុណនៃ $\vec{i}$ គ្របជួរឈរ $\vec{i}$ ចោល ហើយគណនាដេទែរមីណង់ $2\times 2$ ដែលនៅសល់ (ដូចគ្នាសម្រាប់ $\vec{j}, \vec{k}$)។ **កុំភ្លេចសញ្ញាដក** នៅមុខ $\vec{j}$!

### ឧទាហរណ៍ ១

$\vec{u} = (1, 2, -1)$, $\vec{v} = (3, 0, 2)$:

$$
\vec{u}\times\vec{v} = \begin{vmatrix} 2 & -1 \\ 0 & 2 \end{vmatrix}\vec{i} - \begin{vmatrix} 1 & -1 \\ 3 & 2 \end{vmatrix}\vec{j} + \begin{vmatrix} 1 & 2 \\ 3 & 0 \end{vmatrix}\vec{k} = 4\vec{i} - 5\vec{j} - 6\vec{k}
$$

**ផ្ទៀងផ្ទាត់ភាពកែង៖** $(4, -5, -6)\cdot(1, 2, -1) = 4 - 10 + 6 = 0$ ✓ និង $(4, -5, -6)\cdot(3, 0, 2) = 12 - 12 = 0$ ✓។

### ឧទាហរណ៍ ២៖ ប្ដូរលំដាប់

$\vec{v}\times\vec{u} = (-4, 5, 6) = -(\vec{u}\times\vec{v})$ — ផលគុណវ៉ិចទ័រ **មិនត្រលប់** ទេ៖ ប្ដូរលំដាប់ ប្ដូរសញ្ញា។

### ឧទាហរណ៍ ៣៖ វ៉ិចទ័រកូលីនេអ៊ែរ

$\vec{u} = (2, -1, 3)$, $\vec{v} = (-4, 2, -6) = -2\vec{u}$: គណនាបាន $\vec{u}\times\vec{v} = (6 - 6,\; -(-12 + 12),\; 4 - 4) = \vec{0}$។ ជាពិសេស $\vec{u}\times\vec{u} = \vec{0}$ ជានិច្ច។

## ៣. ផលគុណនៃវ៉ិចទ័រឯកតា

### រូបមន្ត៖ $\vec{i}, \vec{j}, \vec{k}$

$$
\vec{i}\times\vec{j} = \vec{k}, \qquad \vec{j}\times\vec{k} = \vec{i}, \qquad \vec{k}\times\vec{i} = \vec{j}
$$

ហើយលំដាប់ផ្ទុយផ្ដល់សញ្ញាដក៖ $\vec{j}\times\vec{i} = -\vec{k}$, $\vec{k}\times\vec{j} = -\vec{i}$, $\vec{i}\times\vec{k} = -\vec{j}$។ ចាំតាមវដ្ដ $i \to j \to k \to i$ (តាមវដ្ដ = បូក, ច្រាសវដ្ដ = ដក)។

**ឧ.** $\vec{i}\times\vec{j}$: $\begin{vmatrix} \vec{i} & \vec{j} & \vec{k} \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{vmatrix} = 0\vec{i} - 0\vec{j} + 1\vec{k} = \vec{k}$ ✓។

### ចំណុចសំខាន់៖ ពិនិត្យចម្លើយជានិច្ច

ក្រោយគណនា $\vec{w} = \vec{u}\times\vec{v}$ គណនា $\vec{w}\cdot\vec{u}$ និង $\vec{w}\cdot\vec{v}$ — ទាំងពីរត្រូវស្មើ $0$។ បើមិនស្មើ ប្រហែលជាភ្លេចសញ្ញាដកនៃ $\vec{j}$។

### កំហុសដែលជួបញឹកញាប់

- ភ្លេចសញ្ញា $-$ នៅមុខមេគុណ $\vec{j}$។
- គុណកូអរដោនេម្ដងមួយៗ $(u_1v_1, u_2v_2, u_3v_3)$ — នោះមិនមែនផលគុណវ៉ិចទ័រទេ។
- គិតថា $\vec{u}\times\vec{v} = \vec{v}\times\vec{u}$។
`,
  practice: [
    [t`$\vec{u} = (1, -3, 2)$, $\vec{v} = (2, 1, -1)$។ គណនា $\vec{u}\times\vec{v}$។`, t`$(3 - 2,\; -(-1 - 4),\; 1 + 6) = (1, 5, 7)$។`],
    [t`ពីលំហាត់ខាងលើ គណនា $\vec{v}\times\vec{u}$ និង $\vec{v}\times\vec{v}$។`, t`$(-1, -5, -7)$ និង $\vec{0}$។`],
    [t`គណនា $(2\vec{i} + \vec{j})\times\vec{k}$។`, t`$2(\vec{i}\times\vec{k}) + \vec{j}\times\vec{k} = -2\vec{j} + \vec{i} = (1, -2, 0)$។`],
    [t`$\vec{u} = (0, 1, 2)$, $\vec{v} = (1, 0, -1)$។ គណនា $\vec{u}\times\vec{v}$ ហើយផ្ទៀងផ្ទាត់ភាពកែង។`, t`$(-1, 2, -1)$; $(-1,2,-1)\cdot(0,1,2) = 0$, $(-1,2,-1)\cdot(1,0,-1) = 0$ ✓។`],
  ],
  keyPoints: [
    t`$\vec{u}\times\vec{v}$ ជាវ៉ិចទ័រ គណនាដោយដេទែរមីណង់ (សញ្ញា $-$ នៅ $\vec{j}$)។`,
    t`$\vec{u}\times\vec{v}$ កែងនឹង $\vec{u}$ និង $\vec{v}$។`,
    t`$\vec{v}\times\vec{u} = -(\vec{u}\times\vec{v})$; $\vec{u}\times\vec{u} = \vec{0}$។`,
    t`$\vec{i}\times\vec{j} = \vec{k}$, $\vec{j}\times\vec{k} = \vec{i}$, $\vec{k}\times\vec{i} = \vec{j}$។`,
  ],
  questions: [
    mc(
      t`$(1, 2, -1)\times(3, 0, 2) = ?$`,
      [
        [t`$(4, -5, -6)$`, true],
        [t`$(4, 5, -6)$`, false],
        [t`$(3, 0, -2)$`, false],
        [t`$(-4, 5, 6)$`, false],
      ],
      t`កុំភ្លេចសញ្ញាដកនៃ $\vec{j}$។`,
    ),
    mc(
      t`$\vec{j}\times\vec{i} = ?$`,
      [
        [t`$-\vec{k}$`, true],
        [t`$\vec{k}$`, false],
        [t`$\vec{0}$`, false],
        [t`$\vec{i}$`, false],
      ],
      'ច្រាសវដ្ដ ⟹ ដក។',
    ),
    trueFalse(t`$\vec{u}\times\vec{v} = \vec{v}\times\vec{u}$ ចំពោះគ្រប់ $\vec{u}, \vec{v}$។`, false, 'ប្ដូរសញ្ញា។'),
    numeric(
      t`$\vec{u} = (1, -3, 2)$, $\vec{v} = (2, 1, -1)$។ កូអរដោនេ $z$ នៃ $\vec{u}\times\vec{v}$?`,
      7,
      t`$u_1v_2 - u_2v_1 = 1 + 6$។`,
    ),
    numeric(
      t`ពីសំណួរមុន កូអរដោនេ $y$ នៃ $\vec{u}\times\vec{v}$?`,
      5,
      t`$-(u_1v_3 - u_3v_1) = -(-1 - 4)$។`,
    ),
    trueFalse(t`$\vec{u}\times\vec{u} = \vec{0}$។`, true, 'ជួរដេកពីរដូចគ្នា។'),
    numeric(
      t`$\vec{w} = \vec{u}\times\vec{v}$។ $\vec{w}\cdot\vec{u} = ?$`,
      0,
      t`$\vec{w} \perp \vec{u}$។`,
    ),
    mc(
      t`$(2, -1, 3)\times(-4, 2, -6) = ?$`,
      [
        [t`$\vec{0}$`, true],
        [t`$(12, 0, 0)$`, false],
        [t`$(-8, -2, -18)$`, false],
        [t`$(0, 12, 0)$`, false],
      ],
      'វ៉ិចទ័រកូលីនេអ៊ែរ។',
    ),
    mc(
      t`$(0, 1, 2)\times(1, 0, -1) = ?$`,
      [
        [t`$(-1, 2, -1)$`, true],
        [t`$(1, -2, 1)$`, false],
        [t`$(-1, -2, -1)$`, false],
        [t`$(0, 0, -2)$`, false],
      ],
      t`$(1\cdot(-1) - 2\cdot 0,\; -(0 - 2),\; 0 - 1)$។`,
    ),
    fillBlank(t`$\vec{j}\times\vec{k} = \vec{\square}$។ បំពេញ៖ ______`, ['i'], 'តាមវដ្ដ i → j → k → i។'),
  ],
});
