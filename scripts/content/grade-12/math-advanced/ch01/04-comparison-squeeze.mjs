// ជំពូក១ មេរៀន១ (ផ្នែក ៤) — លក្ខណៈប្រៀបធៀប ទ្រឹស្តីបទសង្កត់ និងស៊ីតម៉ូណូតូនទាល់ (សៀវភៅ ទំព័រ ៥–៦)
import { fillBlank, graph, lesson, mc, numeric, trueFalse } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'លក្ខណៈប្រៀបធៀប និងទ្រឹស្តីបទសង្កត់',
  slug: 'adv-sequence-monotone',
  minutes: 55,
  pages: '៥–៦',
  objectives: [
    'ប្រើលក្ខណៈប្រៀបធៀបលីមីតនៃស៊ីតពីរ ដែលមួយតូចជាងមួយទៀត។',
    t`អនុវត្ត **ទ្រឹស្តីបទសង្កត់** ដើម្បីគណនាលីមីតនៃស៊ីតដែលមាន $\sin$, $\cos$ ឬ $(-1)^n$។`,
    'សិក្សាអថេរភាព (កើន/ចុះ) នៃស៊ីត ហើយស្គាល់ថាស៊ីតម៉ូណូតូនដែលទាល់ ជាស៊ីតរួម។',
  ],
  body: t`
## ១. លក្ខណៈប្រៀបធៀប

### ចំណុចសំខាន់៖ លក្ខណៈគ្រឹះ

ឧបមាថា $a_n \le b_n$ ចំពោះគ្រប់ $n$ ដែលធំគ្រប់គ្រាន់។

1. បើ $\lim a_n = \alpha$ និង $\lim b_n = \beta$ នោះ $\alpha \le \beta$។
2. បើ $\lim a_n = +\infty$ នោះ $\lim b_n = +\infty$ (ស៊ីតធំជាង «ត្រូវរុញ» ឡើងដែរ)។
3. បើ $\lim b_n = -\infty$ នោះ $\lim a_n = -\infty$។

### ឧទាហរណ៍ ១

បង្ហាញថា $b_n = n + \sin n \to +\infty$។

ដោយ $\sin n \ge -1$ គេបាន $b_n \ge n - 1$។ ដោយ $n - 1 \to +\infty$ តាមលក្ខណៈទី២ គេបាន $b_n \to +\infty$។

### កំហុសដែលជួបញឹកញាប់៖ វិសមភាពតឹងរឹង

បើ $a_n < b_n$ (តឹងរឹង) គេ **មិនអាច** សន្និដ្ឋានថា $\alpha < \beta$ ទេ — បានត្រឹមតែ $\alpha \le \beta$។ ឧ. $a_n = 1 - \frac{1}{n}$ និង $b_n = 1 + \frac{1}{n}$ មាន $a_n < b_n$ គ្រប់ $n$ ប៉ុន្តែលីមីតទាំងពីរស្មើ $1$។

${graph({
  xRange: [0, 8],
  yRange: [0, 2.2],
  xLabel: 'n',
  points: [
    ...[1, 2, 3, 4, 5, 6, 7].map((n) => ({ x: n, y: 1 + 1 / n, color: 'violet' })),
    ...[1, 2, 3, 4, 5, 6, 7].map((n) => ({ x: n, y: 1 - 1 / n, color: 'rose' })),
  ],
  hAsymptotes: [{ y: 1, label: 'លីមីតរួម 1' }],
  caption: 'aₙ = 1 − 1/n (ក្រហម) < bₙ = 1 + 1/n (ស្វាយ) ប៉ុន្តែលីមីតស្មើគ្នា',
})}

## ២. ទ្រឹស្តីបទសង្កត់ (ទ្រឹស្តីបទអាវុធហត្ថ)

### រូបមន្ត៖ ទ្រឹស្តីបទសង្កត់

ឧបមាថា $a_n \le b_n \le c_n$ ចំពោះគ្រប់ $n$ ដែលធំគ្រប់គ្រាន់។ បើ

$$
\lim_{n \to +\infty} a_n = \lim_{n \to +\infty} c_n = \alpha
$$

នោះ $\lim_{n \to +\infty} b_n = \alpha$ ដែរ។

ស៊ីត $(b_n)$ ត្រូវ «សង្កត់» នៅចន្លោះស៊ីតពីរ ដែលទៅលីមីតតែមួយ ដូច្នេះវាគ្មានជម្រើសផ្សេងទេ។ ទ្រឹស្តីបទនេះមានប្រយោជន៍ខ្លាំងពេលស៊ីតមាន $\sin$, $\cos$ ឬ $(-1)^n$ ដែលមិនមានលីមីតដោយខ្លួនឯង តែជាប់ព្រំដែន៖

$$
-1 \le \sin x \le 1, \qquad -1 \le \cos x \le 1, \qquad -1 \le (-1)^n \le 1
$$

### ឧទាហរណ៍ ២

គណនា $\lim_{n \to +\infty} U_n$ ដែល $U_n = \dfrac{1}{n}\sin\dfrac{n\pi}{6}$។

ចំពោះគ្រប់ $n$៖ $-1 \le \sin\frac{n\pi}{6} \le 1$ ⟹ $-\dfrac{1}{n} \le U_n \le \dfrac{1}{n}$។ ដោយ $-\frac{1}{n} \to 0$ និង $\frac{1}{n} \to 0$ តាមទ្រឹស្តីបទសង្កត់ $\lim U_n = 0$។

${graph({
  xRange: [0, 25],
  yRange: [-1.1, 1.1],
  xLabel: 'n',
  functions: [
    { fn: '1/x', color: 'slate', dashed: true, label: '1/n' },
    { fn: '-1/x', color: 'slate', dashed: true, label: '−1/n' },
  ],
  points: Array.from({ length: 24 }, (_, i) => i + 1).map((n) => ({
    x: n,
    y: Math.sin((n * Math.PI) / 6) / n,
    color: 'violet',
  })),
  caption: 'Uₙ = (1/n)·sin(nπ/6) ត្រូវសង្កត់ចន្លោះ −1/n និង 1/n ដូច្នេះទៅ 0',
})}

### ឧទាហរណ៍ ៣

គណនា $\lim_{n \to +\infty} U_n$ ដែល $U_n = \dfrac{n + (-1)^n}{2n}$។

ដោយ $-1 \le (-1)^n \le 1$៖

$$
\frac{n-1}{2n} \le U_n \le \frac{n+1}{2n}
$$

ដោយ $\frac{n-1}{2n} \to \frac{1}{2}$ និង $\frac{n+1}{2n} \to \frac{1}{2}$ ⟹ $\lim U_n = \dfrac{1}{2}$។

### ឧទាហរណ៍ ៤

គណនា $\lim_{n \to +\infty} \dfrac{\sin n}{\sqrt{n}}$។

$-\dfrac{1}{\sqrt{n}} \le \dfrac{\sin n}{\sqrt{n}} \le \dfrac{1}{\sqrt{n}}$ ហើយព្រំដែនទាំងពីរ $\to 0$ ⟹ លីមីត $= 0$។

## ៣. ស៊ីតម៉ូណូតូន និងស៊ីតទាល់ (បន្ថែម)

- $(a_n)$ **កើន** បើ $a_{n+1} \ge a_n$; **ចុះ** បើ $a_{n+1} \le a_n$ ចំពោះគ្រប់ $n$។ ស៊ីតដែលកើនជានិច្ច ឬចុះជានិច្ច ហៅថា **ម៉ូណូតូន**។
- $(a_n)$ **ទាល់លើ** បើមាន $M$ ដែល $a_n \le M$ គ្រប់ $n$; **ទាល់ក្រោម** បើមាន $m$ ដែល $a_n \ge m$។

**វិធីសិក្សាអថេរភាព៖** ពិនិត្យសញ្ញា $a_{n+1} - a_n$ ឬ (ពេល $a_n > 0$) ប្រៀបធៀប $\frac{a_{n+1}}{a_n}$ ជាមួយ $1$។

### ឧទាហរណ៍ ៥

$a_n = \dfrac{n}{n+1}$៖ $a_{n+1} - a_n = \dfrac{n+1}{n+2} - \dfrac{n}{n+1} = \dfrac{1}{(n+1)(n+2)} > 0$ ⟹ កើន។ ម្យ៉ាងទៀត $a_n < 1$ ⟹ ទាល់លើដោយ $1$។

### ចំណុចសំខាន់៖ ទ្រឹស្តីបទស៊ីតម៉ូណូតូន

ស៊ីត **កើន និងទាល់លើ** ជាស៊ីតរួម។ ស៊ីត **ចុះ និងទាល់ក្រោម** ជាស៊ីតរួម។

ទ្រឹស្តីបទនេះប្រាប់ថា **មានលីមីត** តែមិនប្រាប់តម្លៃលីមីតទេ។ ក្នុងឧទាហរណ៍ ៥ លីមីតគឺ $1$ ($\frac{n}{n+1} = \frac{1}{1 + 1/n}$)។ វានឹងមានប្រយោជន៍ជាមួយស៊ីតកំណើនវិលជុំ (មេរៀនទី៨) ដូចជាស៊ីត $\sqrt{3}, \sqrt{3 + \sqrt{3}}, \dots$ នៅដើមជំពូក។
`,
  practice: [
    [t`គណនា $\lim_{n \to +\infty} \dfrac{1}{n}\cos(n\pi)$។`, t`$-\frac{1}{n} \le \frac{\cos(n\pi)}{n} \le \frac{1}{n}$ ⟹ លីមីត $= 0$។`],
    [t`គណនា $\lim_{n \to +\infty} \dfrac{n \sin n}{n^2 + 1}$។`, t`$\left|\dfrac{n\sin n}{n^2+1}\right| \le \dfrac{n}{n^2+1} \to 0$ ⟹ លីមីត $= 0$។`],
    [t`គណនា $\lim_{n \to +\infty} \dfrac{n^2 + \sin n}{5n^2 + \cos(\pi n)}$។`, t`ចែកនឹង $n^2$៖ $\dfrac{1 + \frac{\sin n}{n^2}}{5 + \frac{\cos(\pi n)}{n^2}}$ ហើយ $\frac{\sin n}{n^2}, \frac{\cos(\pi n)}{n^2} \to 0$ (សង្កត់) ⟹ $\dfrac{1}{5}$។`],
    [t`បង្ហាញថា $b_n = n^2 - \cos^2(\pi n) \to +\infty$។`, t`$\cos^2 \le 1$ ⟹ $b_n \ge n^2 - 1 \to +\infty$ ⟹ $b_n \to +\infty$។`],
    [t`សិក្សាអថេរភាពនៃ $a_n = \dfrac{2^n}{n!}$ ចំពោះ $n \ge 2$។`, t`$\dfrac{a_{n+1}}{a_n} = \dfrac{2}{n+1} < 1$ ចំពោះ $n \ge 2$ ⟹ ចុះ; ហើយ $a_n > 0$ ⟹ ទាល់ក្រោម ⟹ រួម។`],
    [t`តើ $a_n = 3 - \dfrac{2}{n}$ ម៉ូណូតូនទាល់ឬទេ? រកលីមីត។`, t`$a_{n+1} - a_n = \dfrac{2}{n} - \dfrac{2}{n+1} > 0$ ⟹ កើន; $a_n < 3$ ⟹ ទាល់លើ; លីមីត $= 3$។`],
  ],
  keyPoints: [
    t`បើ $a_n \le b_n$ និងស៊ីតទាំងពីររួម នោះ $\lim a_n \le \lim b_n$ (វិសមភាពតឹងរឹងអាចក្លាយជាស្មើ)។`,
    t`បើ $a_n \le b_n$ និង $a_n \to +\infty$ នោះ $b_n \to +\infty$។`,
    t`ទ្រឹស្តីបទសង្កត់៖ $a_n \le b_n \le c_n$ និង $a_n, c_n \to \alpha$ ⟹ $b_n \to \alpha$។`,
    t`ប្រើ $-1 \le \sin, \cos, (-1)^n \le 1$ ដើម្បីបង្កើតស៊ីតសង្កត់។`,
    'ស៊ីតកើនទាល់លើ ឬចុះទាល់ក្រោម ជាស៊ីតរួម។',
  ],
  questions: [
    numeric(
      t`គណនា $\lim_{n \to +\infty} \dfrac{1}{n}\sin\dfrac{n\pi}{6}$។`,
      0,
      t`សង្កត់ចន្លោះ $-\frac{1}{n}$ និង $\frac{1}{n}$។`,
      { tolerance: 0 },
    ),
    numeric(
      t`គណនា $\lim_{n \to +\infty} \dfrac{n + (-1)^n}{2n}$។`,
      0.5,
      t`$\frac{n-1}{2n} \le U_n \le \frac{n+1}{2n}$ ហើយព្រំដែនទាំងពីរ $\to \frac{1}{2}$។`,
    ),
    trueFalse(
      t`បើ $a_n < b_n$ ចំពោះគ្រប់ $n$ ហើយស៊ីតទាំងពីររួម នោះ $\lim a_n < \lim b_n$ ជានិច្ច។`,
      false,
      t`ឧ. $1 - \frac{1}{n} < 1 + \frac{1}{n}$ តែលីមីតទាំងពីរ $= 1$។ គេបានត្រឹម $\le$។`,
    ),
    mc(
      t`ដើម្បីគណនា $\lim \frac{\sin n}{\sqrt{n}}$ គួរប្រើ៖`,
      [
        ['ទ្រឹស្តីបទសង្កត់ ជាមួយ ±1/√n', true],
        ['ទ្រឹស្តីបទផលចែក lim sin n / lim √n', false],
        ['ចែកនឹង n²', false],
        ['គុណនឹងកន្សោមឆ្លាស់', false],
      ],
      t`$\sin n$ គ្មានលីមីត ដូច្នេះមិនអាចប្រើទ្រឹស្តីបទផលចែក; តែ $|\sin n| \le 1$។`,
    ),
    mc(
      t`$\lim_{n \to +\infty} (n + \sin n)$ ស្មើ៖`,
      [
        [t`$+\infty$`, true],
        ['គ្មានលីមីត ព្រោះ sin n ឆ្លាស់', false],
        [t`$0$`, false],
        [t`$1$`, false],
      ],
      t`$n + \sin n \ge n - 1 \to +\infty$។`,
    ),
    numeric(
      t`គណនា $\lim_{n \to +\infty} \dfrac{n^2 + \sin n}{5n^2 + \cos(\pi n)}$ (ទសភាគ)។`,
      0.2,
      t`ចែកនឹង $n^2$ ⟹ $\frac{1}{5} = 0.2$។`,
    ),
    trueFalse(
      'ស៊ីតដែលកើន និងទាល់លើ ជាស៊ីតរួម។',
      true,
      'នេះជាទ្រឹស្តីបទស៊ីតម៉ូណូតូន។',
    ),
    mc(
      t`ស៊ីត $a_n = \frac{n}{n+1}$៖`,
      [
        ['កើន ហើយទាល់លើដោយ 1', true],
        ['ចុះ ហើយទាល់ក្រោមដោយ 0', false],
        ['កើន ហើយរីកទៅ +∞', false],
        ['មិនម៉ូណូតូន', false],
      ],
      t`$a_{n+1} - a_n = \frac{1}{(n+1)(n+2)} > 0$ និង $a_n < 1$។`,
    ),
    fillBlank(
      t`ទ្រឹស្តីបទដែលនិយាយថា «$a_n \le b_n \le c_n$ និង $a_n, c_n \to \alpha$ ⟹ $b_n \to \alpha$» ហៅថាទ្រឹស្តីបទ______។`,
      ['សង្កត់', 'ទ្រឹស្តីបទសង្កត់'],
      'វាជាទ្រឹស្តីបទសង្កត់ (squeeze theorem)។',
    ),
    numeric(
      t`គណនា $\lim_{n \to +\infty} \dfrac{n\sin n}{n^2+1}$។`,
      0,
      t`$|U_n| \le \frac{n}{n^2+1} \to 0$។`,
      { tolerance: 0 },
    ),
  ],
});
