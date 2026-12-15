// ជំពូក១ មេរៀនទី១ — លីមីតរាងមិនកំណត់ 0/0, ∞/∞, ∞ − ∞ (សៀវភៅ ទំព័រ ១៣–១៥)
import { lesson, mc, numeric, trueFalse, fillBlank } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'លីមីតរាងមិនកំណត់',
  slug: 'basic-indeterminate-forms',
  minutes: 55,
  pages: '១៣–១៥',
  objectives: [
    'សម្គាល់រាងមិនកំណត់ 0/0, ∞/∞ និង ∞ − ∞។',
    'លើករាង 0/0 ដោយបំបែកជាកត្តា ឬគុណនឹងកន្សោមឆ្លាស់។',
    'លើករាង ∞/∞ និង ∞ − ∞ ដោយដាក់តួដឺក្រេខ្ពស់បំផុតជាកត្តារួម។',
  ],
  body: t`
## ១. អ្វីជារាងមិនកំណត់?

ពេលជំនួសផ្ទាល់ ហើយបានកន្សោមដូចជា $\frac{0}{0}$, $\frac{\infty}{\infty}$, $\infty - \infty$ ឬ $0 \times \infty$ យើងមិនទាន់ដឹងលីមីតទេ — វាអាចជាចំនួនណាក៏បាន។ ឧ. ត្រង់ $x \to 0$:

- $\frac{x}{x} \to 1$, $\frac{2x}{x} \to 2$, $\frac{x^2}{x} \to 0$ — ទាំងអស់ជារាង $\frac{0}{0}$ តែលីមីតខុសគ្នា!

ដូច្នេះត្រូវ **ប្ដូររាងកន្សោម** មុនគណនា។

## ២. រាង 0/0

### វិធី៖ បំបែកជាកត្តា

ភាគយក និងភាគបែងសូន្យត្រង់ $x = a$ ⟹ ទាំងពីរចែកដាច់នឹង $(x - a)$។ បំបែក ហើយសម្រួល $(x - a)$។

### ឧទាហរណ៍ ១

$$
\lim_{x \to 3} \frac{x^3 - 27}{x - 3} = \lim_{x \to 3} \frac{(x - 3)(x^2 + 3x + 9)}{x - 3} = 9 + 9 + 9 = 27
$$

### ឧទាហរណ៍ ២

$$
\lim_{x \to 2} \frac{x^2 - 5x + 6}{x^2 - 4} = \lim_{x \to 2} \frac{(x - 2)(x - 3)}{(x - 2)(x + 2)} = \frac{-1}{4}
$$

### វិធី៖ គុណនឹងកន្សោមឆ្លាស់ (ឫស)

### ឧទាហរណ៍ ៣

$$
\lim_{x \to 9} \frac{\sqrt{x} - 3}{x - 9} = \lim_{x \to 9} \frac{(\sqrt{x} - 3)(\sqrt{x} + 3)}{(x - 9)(\sqrt{x} + 3)} = \lim_{x \to 9} \frac{1}{\sqrt{x} + 3} = \frac{1}{6}
$$

## ៣. រាង ∞/∞

### វិធី៖ ដាក់តួដឺក្រេខ្ពស់បំផុតជាកត្តារួម

### ឧទាហរណ៍ ៤

$$
\lim_{x \to +\infty} \frac{3x^2 - x + 1}{x^2 + 4} = \lim_{x \to +\infty} \frac{x^2\left(3 - \frac{1}{x} + \frac{1}{x^2}\right)}{x^2\left(1 + \frac{4}{x^2}\right)} = 3
$$

### រូបមន្ត៖ អនុគមន៍សនិទានត្រង់ ±∞

លីមីតស្មើលីមីតនៃ **ផលធៀបតួដឺក្រេខ្ពស់បំផុត**៖

- ដឺក្រេភាគយក $<$ ដឺក្រេភាគបែង ⟹ $0$ (ឧ. $\frac{5x + 1}{x^2 - 3} \to 0$)
- ដឺក្រេស្មើគ្នា ⟹ ផលធៀបមេគុណនាំមុខ (ឧ. ឧទាហរណ៍ ៤ ⟹ $3$)
- ដឺក្រេភាគយក $>$ ដឺក្រេភាគបែង ⟹ $\pm\infty$ (ឧ. $\frac{x^3}{x + 1} \to +\infty$ ត្រង់ $+\infty$)

### ឧទាហរណ៍ ៥៖ មានឫស ត្រង់ −∞

$$
\lim_{x \to -\infty} \frac{\sqrt{4x^2 + 1}}{x - 2} = \lim_{x \to -\infty} \frac{|x|\sqrt{4 + \frac{1}{x^2}}}{x\left(1 - \frac{2}{x}\right)} = \lim_{x \to -\infty} \frac{-x\sqrt{4 + \frac{1}{x^2}}}{x\left(1 - \frac{2}{x}\right)} = -2
$$

ចំណាំ៖ $\sqrt{x^2} = |x| = -x$ កាលណា $x < 0$។

## ៤. រាង ∞ − ∞

### ឧទាហរណ៍ ៦៖ ពហុធា

$\lim_{x \to +\infty} (x^3 - 5x^2 + 2) = \lim x^3\left(1 - \frac{5}{x} + \frac{2}{x^3}\right) = +\infty$។ ពហុធាត្រង់ $\pm\infty$ មានលីមីតដូចតួដឺក្រេខ្ពស់បំផុត។

### ឧទាហរណ៍ ៧៖ មានឫស — គុណនឹងកន្សោមឆ្លាស់

$$
\lim_{x \to +\infty} \left(\sqrt{x^2 + 4x} - x\right) = \lim_{x \to +\infty} \frac{(x^2 + 4x) - x^2}{\sqrt{x^2 + 4x} + x} = \lim_{x \to +\infty} \frac{4x}{x\left(\sqrt{1 + \frac{4}{x}} + 1\right)} = \frac{4}{2} = 2
$$

### កំហុសដែលជួបញឹកញាប់

- សរសេរ $\frac{0}{0} = 1$ ឬ $\infty - \infty = 0$។
- ភ្លេច $\sqrt{x^2} = -x$ ត្រង់ $-\infty$ ដែលធ្វើឱ្យខុសសញ្ញា។
`,
  practice: [
    [t`គណនា $\lim_{x \to 1} \dfrac{x^2 + 2x - 3}{x - 1}$។`, t`$\frac{(x - 1)(x + 3)}{x - 1} \to 4$។`],
    [t`គណនា $\lim_{x \to 4} \dfrac{\sqrt{x} - 2}{x - 4}$។`, t`$\frac{1}{\sqrt{x} + 2} \to \frac{1}{4}$។`],
    [t`គណនា $\lim_{x \to +\infty} \dfrac{2x^3 - x}{5x^3 + 7}$ និង $\lim_{x \to +\infty} \dfrac{x + 1}{x^2}$។`, t`$\frac{2}{5}$; $0$។`],
    [t`គណនា $\lim_{x \to +\infty} \left(\sqrt{x^2 + 6x} - x\right)$។`, t`$\frac{6x}{\sqrt{x^2 + 6x} + x} \to \frac{6}{2} = 3$។`],
  ],
  keyPoints: [
    t`រាងមិនកំណត់៖ $\frac{0}{0}$, $\frac{\infty}{\infty}$, $\infty - \infty$, $0 \times \infty$ — ត្រូវប្ដូររាងសិន។`,
    t`$\frac{0}{0}$: បំបែកជាកត្តា ឬគុណនឹងកន្សោមឆ្លាស់។`,
    t`$\frac{\infty}{\infty}$: ដាក់តួដឺក្រេខ្ពស់បំផុតជាកត្តារួម។`,
    t`$\sqrt{x^2} = |x|$; ត្រង់ $-\infty$ វាស្មើ $-x$។`,
  ],
  questions: [
    numeric(t`គណនា $\lim_{x \to 3} \dfrac{x^3 - 27}{x - 3}$។`, 27, t`$x^2 + 3x + 9 \to 27$។`, { tolerance: 0 }),
    numeric(t`គណនា $\lim_{x \to 2} \dfrac{x^2 - 5x + 6}{x^2 - 4}$។`, -0.25, t`$\frac{x - 3}{x + 2} \to -\frac{1}{4}$។`, { tolerance: 0.001 }),
    mc(
      t`$\lim_{x \to 9} \dfrac{\sqrt{x} - 3}{x - 9}$ ស្មើ៖`,
      [
        [t`$\frac{1}{6}$`, true],
        [t`$\frac{1}{3}$`, false],
        [t`$0$`, false],
        [t`$6$`, false],
      ],
      t`$\frac{1}{\sqrt{x} + 3}$។`,
    ),
    numeric(t`គណនា $\lim_{x \to +\infty} \dfrac{3x^2 - x + 1}{x^2 + 4}$។`, 3, 'ផលធៀបមេគុណនាំមុខ។', { tolerance: 0 }),
    mc(
      t`$\lim_{x \to +\infty} \dfrac{5x + 1}{x^2 - 3}$ ស្មើ៖`,
      [
        [t`$0$`, true],
        [t`$5$`, false],
        [t`$+\infty$`, false],
        [t`$-\frac{1}{3}$`, false],
      ],
      'ដឺក្រេភាគយកតូចជាង។',
    ),
    numeric(t`គណនា $\lim_{x \to -\infty} \dfrac{\sqrt{4x^2 + 1}}{x - 2}$។`, -2, t`$\sqrt{x^2} = -x$ ត្រង់ $-\infty$។`, { tolerance: 0 }),
    numeric(t`គណនា $\lim_{x \to +\infty} \left(\sqrt{x^2 + 4x} - x\right)$។`, 2, 'គុណនឹងកន្សោមឆ្លាស់។', { tolerance: 0 }),
    trueFalse(t`$\infty - \infty = 0$ ជានិច្ច។`, false, 'ជារាងមិនកំណត់។'),
    mc(
      t`$\lim_{x \to +\infty} (x^3 - 5x^2 + 2)$ ស្មើ៖`,
      [
        [t`$+\infty$`, true],
        [t`$-\infty$`, false],
        [t`$0$`, false],
        [t`$2$`, false],
      ],
      t`ដូចតួ $x^3$។`,
    ),
    fillBlank(t`ចំពោះ $x < 0$: $\sqrt{x^2} =$ ______`, ['-x', '−x', '|x|'], t`$\sqrt{x^2} = |x| = -x$។`),
  ],
});
