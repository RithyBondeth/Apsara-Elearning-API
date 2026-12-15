// ជំពូក១ មេរៀនទី១ — លីមីតតាមការប្រៀបធៀប (សៀវភៅ ទំព័រ ១១–១២)
import { graph, lesson, mc, numeric, trueFalse, fillBlank } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'លីមីតតាមការប្រៀបធៀប',
  slug: 'basic-limit-comparison',
  minutes: 40,
  pages: '១១–១២',
  objectives: [
    'ប្រើវិសមភាព f(x) ≥ g(x) ដើម្បីបង្ហាញថា f(x) → +∞ (ឬ −∞)។',
    'អនុវត្តទ្រឹស្ដីបទកៀប (ទ្រឹស្ដីបទប្រៀបធៀប) g ≤ f ≤ h។',
    'គណនាលីមីតនៃអនុគមន៍មាន sin ឬ cos ដែលជាប់ព្រំដែន។',
  ],
  body: t`
## ១. លីមីតអនន្តតាមការប្រៀបធៀប

ពេលខ្លះ $f$ ស្មុគស្មាញ តែយើងអាចប្រៀបធៀបវាជាមួយអនុគមន៍ងាយ។

### ទ្រឹស្ដីបទ៖ ប្រៀបធៀបទៅ +∞ និង −∞

- បើ $f(x) \ge g(x)$ ចំពោះគ្រប់ $x \ge A$ ហើយ $\lim_{x \to +\infty} g(x) = +\infty$ នោះ $\lim_{x \to +\infty} f(x) = +\infty$។
- បើ $f(x) \le g(x)$ ចំពោះគ្រប់ $x \ge A$ ហើយ $\lim_{x \to +\infty} g(x) = -\infty$ នោះ $\lim_{x \to +\infty} f(x) = -\infty$។

រូបភាព៖ បើ $g$ ឡើងទៅ $+\infty$ ហើយ $f$ នៅពីលើ $g$ ជានិច្ច នោះ $f$ ក៏ឡើងទៅ $+\infty$ ដែរ។

### ឧទាហរណ៍ ១

$f(x) = x^2 + \sin x$។ ដោយ $\sin x \ge -1$ គេបាន $f(x) \ge x^2 - 1$ ហើយ $\lim_{x \to +\infty} (x^2 - 1) = +\infty$ ⟹ $\lim_{x \to +\infty} f(x) = +\infty$។

### ឧទាហរណ៍ ២

$f(x) = -3x + \cos x$។ ដោយ $\cos x \le 1$ គេបាន $f(x) \le -3x + 1 \to -\infty$ ⟹ $\lim_{x \to +\infty} f(x) = -\infty$។

## ២. ទ្រឹស្ដីបទកៀប

### ទ្រឹស្ដីបទ៖ កៀប

បើ $g(x) \le f(x) \le h(x)$ ចំពោះគ្រប់ $x \ge A$ ហើយ $\lim_{x \to +\infty} g(x) = \lim_{x \to +\infty} h(x) = \lambda$ នោះ $\lim_{x \to +\infty} f(x) = \lambda$។

$f$ ត្រូវបាន «កៀប» រវាងអនុគមន៍ពីរដែលទៅរកតម្លៃតែមួយ ដូច្នេះ $f$ គ្មានជម្រើសផ្សេងទេ។ (ទ្រឹស្ដីបទនេះក៏ពិតចំពោះ $x \to -\infty$ ឬ $x \to a$ ដែរ។)

### ឧទាហរណ៍ ៣

គណនា $\lim_{x \to +\infty} \dfrac{\sin x}{x}$។

ចំពោះ $x > 0$: $-1 \le \sin x \le 1$ ⟹ $-\dfrac{1}{x} \le \dfrac{\sin x}{x} \le \dfrac{1}{x}$។ អនុគមន៍ទាំងពីរខាងចុង $\to 0$ ⟹ $\lim_{x \to +\infty} \dfrac{\sin x}{x} = 0$។

${graph({
  xRange: [0.5, 20],
  yRange: [-1.2, 1.2],
  functions: [
    { fn: 'sin(x)/x', color: 'violet', label: 'y = sin x / x' },
    { fn: '1/x', color: 'cyan', dashed: true, label: 'y = 1/x' },
    { fn: '-1/x', color: 'cyan', dashed: true, label: 'y = −1/x' },
  ],
  caption: 'sin x / x ត្រូវបានកៀបរវាង −1/x និង 1/x ដែលទាំងពីរទៅរក 0',
})}

### ឧទាហរណ៍ ៤

គណនា $\lim_{x \to +\infty} \dfrac{2x + \cos x}{x}$។

$2x - 1 \le 2x + \cos x \le 2x + 1$ ⟹ ចែកនឹង $x > 0$:

$$
2 - \frac{1}{x} \le \frac{2x + \cos x}{x} \le 2 + \frac{1}{x}
$$

អនុគមន៍ទាំងពីរខាងចុង $\to 2$ ⟹ លីមីតស្មើ $2$។

### ទ្រឹស្ដីបទ៖ រក្សាវិសមភាព

បើ $f(x) \le g(x)$ ចំពោះ $x \ge A$ ហើយ $\lim f = \lambda$, $\lim g = \lambda'$ (ត្រង់ $+\infty$) នោះ $\lambda \le \lambda'$។

### កំហុសដែលជួបញឹកញាប់

- ប្រើលក្ខណៈផលចែក $\lim \frac{\sin x}{x} = \frac{\lim \sin x}{\lim x}$ — តែ $\lim_{x \to +\infty} \sin x$ គ្មាន!
- ចែកវិសមភាពនឹងចំនួនអវិជ្ជមាន ដោយមិនប្ដូរទិសវិសមភាព។
`,
  practice: [
    [t`បង្ហាញថា $\lim_{x \to +\infty} (x + 2\sin x) = +\infty$។`, t`$2\sin x \ge -2$ ⟹ $f(x) \ge x - 2 \to +\infty$។`],
    [t`គណនា $\lim_{x \to +\infty} \dfrac{\cos x}{x^2}$។`, t`$-\frac{1}{x^2} \le \frac{\cos x}{x^2} \le \frac{1}{x^2}$ ⟹ $0$។`],
    [t`គណនា $\lim_{x \to +\infty} \dfrac{3x - \sin x}{x}$។`, t`$3 - \frac{1}{x} \le f(x) \le 3 + \frac{1}{x}$ ⟹ $3$។`],
    [t`បង្ហាញថា $\lim_{x \to +\infty} (\cos x - x^2) = -\infty$។`, t`$\cos x - x^2 \le 1 - x^2 \to -\infty$។`],
  ],
  keyPoints: [
    t`$f \ge g$ និង $g \to +\infty$ ⟹ $f \to +\infty$។`,
    t`$f \le g$ និង $g \to -\infty$ ⟹ $f \to -\infty$។`,
    t`កៀប៖ $g \le f \le h$, $g, h \to \lambda$ ⟹ $f \to \lambda$។`,
    t`ប្រើ $-1 \le \sin x \le 1$, $-1 \le \cos x \le 1$ ដើម្បីសង់វិសមភាព។`,
  ],
  questions: [
    numeric(t`គណនា $\lim_{x \to +\infty} \dfrac{\sin x}{x}$។`, 0, 'កៀបរវាង −1/x និង 1/x។', { tolerance: 0 }),
    numeric(t`គណនា $\lim_{x \to +\infty} \dfrac{2x + \cos x}{x}$។`, 2, t`$2 \pm \frac{1}{x} \to 2$។`, { tolerance: 0 }),
    mc(
      t`$\lim_{x \to +\infty} (x^2 + \sin x)$ ស្មើ៖`,
      [
        [t`$+\infty$`, true],
        [t`គ្មាន ព្រោះ $\sin x$ គ្មានលីមីត`, false],
        [t`$0$`, false],
        [t`$1$`, false],
      ],
      t`$f(x) \ge x^2 - 1 \to +\infty$។`,
    ),
    trueFalse(t`$\lim_{x \to +\infty} \sin x$ មាន។`, false, 'sin x យោលរវាង −1 និង 1 ជានិច្ច។'),
    mc(
      t`វិសមភាពណាប្រើបាន ដើម្បីបង្ហាញ $\lim_{x \to +\infty} (-3x + \cos x) = -\infty$?`,
      [
        [t`$-3x + \cos x \le -3x + 1$`, true],
        [t`$-3x + \cos x \ge -3x - 1$`, false],
        [t`$-3x + \cos x \ge 0$`, false],
        [t`$\cos x \ge 1$`, false],
      ],
      'ត្រូវការព្រំដែនខាងលើដែលទៅ −∞។',
    ),
    numeric(t`គណនា $\lim_{x \to +\infty} \dfrac{\cos x}{x^2}$។`, 0, 'កៀបរវាង ±1/x²។', { tolerance: 0 }),
    numeric(t`គណនា $\lim_{x \to +\infty} \dfrac{3x - \sin x}{x}$។`, 3, t`$3 \pm \frac{1}{x}$។`, { tolerance: 0 }),
    trueFalse(t`បើ $f(x) \le g(x)$ ហើយ $\lim f = 5$, $\lim g = 4$ (ត្រង់ $+\infty$) នោះមិនអាចទៅរួចទេ។`, true, 'លីមីតរក្សាវិសមភាព ⟹ 5 ≤ 4 ខុស។'),
    fillBlank(t`$-1 \le \sin x \le$ ______`, ['1'], 'ព្រំដែននៃស៊ីនុស។'),
    mc(
      t`ទ្រឹស្ដីបទកៀបត្រូវការ៖`,
      [
        ['អនុគមន៍ខាងក្រោម និងខាងលើ មានលីមីតដូចគ្នា', true],
        ['អនុគមន៍ខាងក្រោមទៅ +∞', false],
        ['f ជាពហុធា', false],
        ['f ជាអនុគមន៍កើន', false],
      ],
      'g ≤ f ≤ h និង g, h → λ ដូចគ្នា។',
    ),
  ],
});
