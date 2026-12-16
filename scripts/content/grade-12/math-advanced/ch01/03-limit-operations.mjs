// ជំពូក១ មេរៀន១ (ផ្នែក ៣) — ប្រមាណវិធីលើលីមីតនៃស៊ីត (សៀវភៅ ទំព័រ ៤–៥ និងលំហាត់ ២–៣ ទំព័រ ១៥)
import { fillBlank, lesson, mc, numeric, trueFalse } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'ប្រមាណវិធីលើលីមីតនៃស៊ីត',
  slug: 'adv-sequence-limit-operations',
  minutes: 55,
  pages: '៤–៥ និង ១៥',
  objectives: [
    'អនុវត្ត **ទ្រឹស្តីបទគ្រឹះ** លើលីមីតនៃផលបូក ផលដក ផលគុណ និងផលចែកនៃស៊ីតរួម។',
    t`គណនាលីមីតនៃប្រភាគសនិទានក្នុង $n$ ដោយចែកភាគយក និងភាគបែងនឹងស្វ័យគុណខ្ពស់បំផុតនៃ $n$។`,
    t`ដោះស្រាយរាងមិនកំណត់ $\frac{\infty}{\infty}$ និង $\infty - \infty$ ដោយដាក់កត្តា ឬគុណនឹងកន្សោមឆ្លាស់ (conjugate)។`,
  ],
  body: t`
## ១. ទ្រឹស្តីបទគ្រឹះ

### រូបមន្ត៖ ប្រមាណវិធីលើលីមីត

គេមានស៊ីត $(a_n)$ និង $(b_n)$ ដែល $\lim_{n \to +\infty} a_n = M$ និង $\lim_{n \to +\infty} b_n = N$ (ចំនួនពិត)។ គេបាន៖

$$
\lim_{n \to +\infty} k\,a_n = kM
$$

(ដែល $k$ ជាចំនួនថេរ)

$$
\lim_{n \to +\infty} (a_n \pm b_n) = M \pm N, \qquad \lim_{n \to +\infty} (a_n b_n) = MN
$$

$$
\lim_{n \to +\infty} \frac{a_n}{b_n} = \frac{M}{N}
$$

(លុះត្រាតែ $N \ne 0$)

និយាយខ្លីៗ៖ **លីមីតនៃផលបូក = ផលបូកនៃលីមីត** ។ល។ ប៉ុន្តែទ្រឹស្តីបទនេះប្រើបានតែពេល **លីមីតទាំងពីរជាចំនួនពិត**។

### ឧទាហរណ៍ ១

គណនា $\lim_{n \to +\infty} U_n$ ដែល $U_n = \dfrac{3n+1}{n} + \dfrac{5}{n^2}$។

បំបែក $\dfrac{3n+1}{n} = 3 + \dfrac{1}{n} \to 3$ និង $\dfrac{5}{n^2} \to 0$។ តាមទ្រឹស្តីបទផលបូក៖ $\lim U_n = 3 + 0 = 3$។

## ២. រាងមិនកំណត់

បើលីមីតមួយ ឬទាំងពីរជា $\pm\infty$ គេមិនអាចអនុវត្តទ្រឹស្តីបទដោយផ្ទាល់បានទេ។ រាងខាងក្រោមហៅថា **រាងមិនកំណត់** — ចម្លើយអាស្រ័យលើស៊ីតជាក់ស្ដែង៖

$$
\frac{\infty}{\infty}, \qquad \infty - \infty, \qquad 0 \cdot \infty, \qquad \frac{0}{0}
$$

ឧទាហរណ៍៖ $\frac{n}{n} \to 1$, $\frac{n^2}{n} \to +\infty$, $\frac{n}{n^2} \to 0$ — សុទ្ធតែជារាង $\frac{\infty}{\infty}$ តែលីមីតខុសគ្នា!

## ៣. ប្រភាគសនិទាន៖ ចែកនឹងស្វ័យគុណខ្ពស់បំផុត

**វិធី៖** ចែកភាគយក និងភាគបែងនឹង $n^k$ ដែល $k$ ជាដឺក្រេខ្ពស់បំផុតក្នុង **ភាគបែង** រួចប្រើ $\frac{1}{n^p} \to 0$។

### ឧទាហរណ៍ ២

$$
\lim_{n \to +\infty} \frac{5n+1}{3n+2} = \lim_{n \to +\infty} \frac{5 + \frac{1}{n}}{3 + \frac{2}{n}} = \frac{5}{3}
$$

### ឧទាហរណ៍ ៣

$$
\lim_{n \to +\infty} \frac{2n}{n^2+1} = \lim_{n \to +\infty} \frac{\frac{2}{n}}{1 + \frac{1}{n^2}} = \frac{0}{1} = 0
$$

### ឧទាហរណ៍ ៤

$$
\lim_{n \to +\infty} \frac{5n^3 + n^2 - n}{n^2 + n - 1} = \lim_{n \to +\infty} \frac{5n + 1 - \frac{1}{n}}{1 + \frac{1}{n} - \frac{1}{n^2}} = +\infty
$$

### ចំណុចសំខាន់៖ ក្បួនប្រៀបធៀបដឺក្រេ

សម្រាប់ $\dfrac{a_p n^p + \dots}{b_q n^q + \dots}$ ($a_p, b_q \ne 0$)៖

| ករណី | លីមីត |
|---|---|
| $p < q$ (ភាគយកដឺក្រេតូចជាង) | $0$ |
| $p = q$ (ដឺក្រេស្មើ) | $\dfrac{a_p}{b_q}$ (ផលធៀបមេគុណខ្ពស់) |
| $p > q$ (ភាគយកដឺក្រេធំជាង) | $\pm\infty$ (តាមសញ្ញា $\frac{a_p}{b_q}$) |

ឧ. $\lim \dfrac{n^2+n+1}{2n^2+1} = \dfrac{1}{2}$ (ដឺក្រេស្មើ)។

## ៤. កន្សោមមានឫស៖ គុណនឹងកន្សោមឆ្លាស់

រាង $\infty - \infty$ ដែលមានឫសការេ ត្រូវបំបាត់ដោយ **គុណ និងចែកនឹងកន្សោមឆ្លាស់** (conjugate) ដោយប្រើ $(A - B)(A + B) = A^2 - B^2$។

### ឧទាហរណ៍ ៥

គណនា $\lim_{n \to +\infty} \left(\sqrt{n+1} - \sqrt{n}\right)$។

$$
\sqrt{n+1} - \sqrt{n} = \frac{(\sqrt{n+1} - \sqrt{n})(\sqrt{n+1} + \sqrt{n})}{\sqrt{n+1} + \sqrt{n}} = \frac{1}{\sqrt{n+1} + \sqrt{n}}
$$

ភាគបែងទៅ $+\infty$ ⟹ លីមីត $= 0$។

### ឧទាហរណ៍ ៦

គណនា $\lim_{n \to +\infty} \sqrt{n}\left(\sqrt{n+3} - \sqrt{n}\right)$។

$$
\sqrt{n}\left(\sqrt{n+3} - \sqrt{n}\right) = \frac{3\sqrt{n}}{\sqrt{n+3} + \sqrt{n}} = \frac{3}{\sqrt{1 + \frac{3}{n}} + 1} \to \frac{3}{2}
$$

(ចែកភាគយក និងភាគបែងនឹង $\sqrt{n}$)។

### កំហុសដែលជួបញឹកញាប់

- ចែកនឹង $n$ តែភាគយក មិនចែកភាគបែង — ត្រូវចែកទាំងពីរដោយចំនួនដូចគ្នា។
- សរសេរ $\lim \frac{a_n}{b_n} = \frac{\lim a_n}{\lim b_n}$ ពេល $\lim b_n = 0$ ឬ $\infty$ — ទ្រឹស្តីបទមិនអនុញ្ញាតទេ។
`,
  practice: [
    [t`គណនា $\lim_{n \to +\infty} \dfrac{n^2 + 3n - 1}{8n^2 - n + 1}$។`, t`ដឺក្រេស្មើ ⟹ $\dfrac{1}{8}$។`],
    [t`គណនា $\lim_{n \to +\infty} \dfrac{2n+1}{3n\sqrt{3}}$។`, t`$\dfrac{2 + \frac{1}{n}}{3\sqrt{3}} \to \dfrac{2}{3\sqrt{3}} = \dfrac{2\sqrt{3}}{9}$។`],
    [t`គណនា $\lim_{n \to +\infty} \dfrac{4n - 7}{n^2 + 5}$។`, t`ដឺក្រេភាគយក $1 <$ ដឺក្រេភាគបែង $2$ ⟹ $0$។`],
    [t`គណនា $\lim_{n \to +\infty} \dfrac{(2n+1)(n-3)}{n^2}$។`, t`$= \left(2 + \frac{1}{n}\right)\left(1 - \frac{3}{n}\right) \to 2$។`],
    [t`គណនា $\lim_{n \to +\infty} \left(\sqrt{n^2 + n} - n\right)$។`, t`$= \dfrac{n}{\sqrt{n^2+n} + n} = \dfrac{1}{\sqrt{1 + \frac{1}{n}} + 1} \to \dfrac{1}{2}$។`],
    [t`គណនា $\lim_{n \to +\infty} \left(n\sqrt{n^2+1} - n^2\right)$។`, t`$= \dfrac{n(n^2 + 1 - n^2)}{\sqrt{n^2+1} + n} = \dfrac{n}{\sqrt{n^2+1} + n} = \dfrac{1}{\sqrt{1 + \frac{1}{n^2}} + 1} \to \dfrac{1}{2}$។`],
  ],
  keyPoints: [
    'លីមីតនៃផលបូក ផលដក ផលគុណ ផលចែក = ផលបូក ... នៃលីមីត — តែពេលលីមីតជាចំនួនពិត (និងភាគបែងមិនសូន្យ)។',
    t`$\frac{\infty}{\infty}$, $\infty - \infty$, $0 \cdot \infty$, $\frac{0}{0}$ ជារាងមិនកំណត់។`,
    'ប្រភាគសនិទាន៖ ចែកនឹងស្វ័យគុណខ្ពស់បំផុតនៃភាគបែង; ដឺក្រេតូចជាង → 0, ស្មើ → ផលធៀបមេគុណ, ធំជាង → ±∞។',
    t`ឫសការេដែលដក៖ គុណនឹងកន្សោមឆ្លាស់ $(A - B)(A + B) = A^2 - B^2$។`,
  ],
  questions: [
    numeric(
      t`គណនា $\lim_{n \to +\infty} \left(\dfrac{3n+1}{n} + \dfrac{5}{n^2}\right)$។`,
      3,
      t`$3 + \frac{1}{n} + \frac{5}{n^2} \to 3$។`,
      { tolerance: 0 },
    ),
    numeric(
      t`គណនា $\lim_{n \to +\infty} \dfrac{5n+1}{3n+2}$ (ទសភាគ ២ ខ្ទង់)។`,
      1.67,
      t`ដឺក្រេស្មើ ⟹ $\frac{5}{3} \approx 1.67$។`,
    ),
    numeric(
      t`គណនា $\lim_{n \to +\infty} \dfrac{2n}{n^2+1}$។`,
      0,
      t`ដឺក្រេភាគយកតូចជាង ⟹ $0$។`,
      { tolerance: 0 },
    ),
    numeric(
      t`គណនា $\lim_{n \to +\infty} \dfrac{n^2+n+1}{2n^2+1}$។`,
      0.5,
      t`ផលធៀបមេគុណខ្ពស់ $\frac{1}{2}$។`,
    ),
    mc(
      t`$\lim_{n \to +\infty} \dfrac{5n^3 + n^2 - n}{n^2 + n - 1}$ ស្មើ៖`,
      [
        [t`$+\infty$`, true],
        [t`$5$`, false],
        [t`$0$`, false],
        [t`$-\infty$`, false],
      ],
      t`ដឺក្រេភាគយក ៣ ធំជាងភាគបែង ២ ហើយ $\frac{5}{1} > 0$។`,
    ),
    numeric(
      t`គណនា $\lim_{n \to +\infty}\left(\sqrt{n+1} - \sqrt{n}\right)$។`,
      0,
      t`$= \frac{1}{\sqrt{n+1} + \sqrt{n}} \to 0$។`,
      { tolerance: 0 },
    ),
    numeric(
      t`គណនា $\lim_{n \to +\infty}\left(\sqrt{n^2 + n} - n\right)$។`,
      0.5,
      t`គុណនឹងកន្សោមឆ្លាស់ ⟹ $\frac{1}{\sqrt{1 + 1/n} + 1} \to \frac{1}{2}$។`,
    ),
    mc(
      'រាងណាមិនមែនជារាងមិនកំណត់?',
      [
        [t`$\frac{1}{\infty}$ (ស្មើ 0)`, true],
        [t`$\frac{\infty}{\infty}$`, false],
        [t`$\infty - \infty$`, false],
        [t`$0 \cdot \infty$`, false],
      ],
      t`ភាគយកថេរ ភាគបែងទៅ $\infty$ ⟹ ប្រភាគទៅ $0$ ជានិច្ច។`,
    ),
    trueFalse(
      t`បើ $a_n \to 2$ និង $b_n \to 0$ នោះ $\frac{a_n}{b_n} \to \frac{2}{0}$ ហើយគេអាចប្រើទ្រឹស្តីបទផលចែកបាន។`,
      false,
      'ទ្រឹស្តីបទផលចែកទាមទារលីមីតភាគបែងខុសពីសូន្យ។',
    ),
    fillBlank(
      t`ដើម្បីគណនា $\lim \frac{3n^2 + 1}{n^2 - 4}$ គេចែកភាគយក និងភាគបែងនឹង $n^k$ ដែល $k$ = ______។`,
      ['2'],
      'ស្វ័យគុណខ្ពស់បំផុតក្នុងភាគបែងគឺ n²។ លីមីតគឺ 3។',
    ),
  ],
});
