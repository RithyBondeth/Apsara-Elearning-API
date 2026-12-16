// ជំពូក៣ មេរៀនទី៣ — ដេរីវេនៃអនុគមន៍លោការីតនេពែ (សៀវភៅ ទំព័រ ៩៦–៩៧)
import { lesson, mc, numeric, trueFalse, fillBlank } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'ដេរីវេនៃ ln x និង ln U(x)',
  slug: 'basic-logarithm-derivatives',
  minutes: 50,
  pages: '៩៦–៩៧',
  objectives: [
    t`ទាញរក $(\ln x)' = \frac{1}{x}$ ពី $e^{\ln x} = x$។`,
    t`ប្រើ $(\ln U)' = \frac{U'}{U}$ ជាមួយរូបមន្តផលគុណ និងផលចែក។`,
    'ប្រើលោការីតជួយគណនាដេរីវេនៃផលគុណ/ផលចែកស្មុគស្មាញ។',
  ],
  body: t`
## ១. ដេរីវេនៃ ln x

ចំពោះ $x > 0$: $e^{\ln x} = x$។ ដេរីវេអង្គទាំងពីរ (អនុគមន៍បណ្ដាក់)៖

$$
(\ln x)' \cdot e^{\ln x} = 1 \;\Rightarrow\; (\ln x)' \cdot x = 1 \;\Rightarrow\; (\ln x)' = \frac{1}{x}
$$

### រូបមន្ត៖ ដេរីវេនៃ ln

$$
(\ln x)' = \frac{1}{x} \;\; (x > 0), \qquad \left(\ln U(x)\right)' = \frac{U'(x)}{U(x)} \;\; (U(x) > 0)
$$

### ឧទាហរណ៍ ១

- $y = x^2 + 3\ln x$ ⟹ $y' = 2x + \frac{3}{x}$
- $y = x\ln x$ ⟹ $y' = \ln x + x \cdot \frac{1}{x} = \ln x + 1$
- $y = (\ln x)^2$ ⟹ $y' = 2\ln x \cdot \frac{1}{x} = \frac{2\ln x}{x}$
- $y = \dfrac{\ln x}{x}$ ⟹ $y' = \dfrac{\frac{1}{x} \cdot x - \ln x}{x^2} = \dfrac{1 - \ln x}{x^2}$

### ឧទាហរណ៍ ២៖ ln U(x)

- $y = \ln(x^2 + 4)$ ⟹ $y' = \dfrac{2x}{x^2 + 4}$
- $y = \ln(3x - 1)$ ⟹ $y' = \dfrac{3}{3x - 1}$ ($x > \frac{1}{3}$)
- $y = \ln(\cos x)$ ⟹ $y' = \dfrac{-\sin x}{\cos x} = -\tan x$ (ពេល $\cos x > 0$)
- $y = \ln(5x) = \ln 5 + \ln x$ ⟹ $y' = \frac{1}{x}$ (ចំនួនថេរ $\ln 5$ បាត់)

### ឧទាហរណ៍ ៣៖ បន្ទាត់ប៉ះ

បន្ទាត់ប៉ះនឹង $y = \ln x$ ត្រង់ $x = e$: $y(e) = 1$, $y'(e) = \frac{1}{e}$ ⟹ $y = \frac{1}{e}(x - e) + 1 = \frac{x}{e}$ — បន្ទាត់នេះកាត់តាមគល់ $O$។

## ២. ដេរីវេដោយប្រើលោការីត

ចំពោះផលគុណ/ផលចែកនៃកត្តាច្រើន៖ យក $\ln$ អង្គទាំងពីរ បំបែកដោយលក្ខណៈលោការីត រួចដេរីវេ។

### ឧទាហរណ៍ ៤

$f(x) = \dfrac{x^3\sqrt{2x + 1}}{(x + 4)^2}$ ($x > 0$)។

$$
\ln f(x) = 3\ln x + \frac{1}{2}\ln(2x + 1) - 2\ln(x + 4)
$$

ដេរីវេ (អង្គឆ្វេង $\frac{f'}{f}$)៖

$$
\frac{f'(x)}{f(x)} = \frac{3}{x} + \frac{1}{2x + 1} - \frac{2}{x + 4}
$$

$$
f'(x) = \frac{x^3\sqrt{2x + 1}}{(x + 4)^2}\left(\frac{3}{x} + \frac{1}{2x + 1} - \frac{2}{x + 4}\right)
$$

ឧ. ត្រង់ $x = 4$: $f(4) = \frac{64 \cdot 3}{64} = 3$ ហើយវង់ក្រចក $= \frac{3}{4} + \frac{1}{9} - \frac{1}{4} = \frac{11}{18}$ ⟹ $f'(4) = \frac{11}{6}$។

### កំហុសដែលជួបញឹកញាប់

- $(\ln(x^2 + 4))' = \frac{1}{x^2 + 4}$ — ភ្លេចភាគយក $U' = 2x$។
- $(\ln 5)' = \frac{1}{5}$ — តាមពិត $\ln 5$ ជាចំនួនថេរ ដេរីវេស្មើ $0$។
`,
  practice: [
    [t`គណនាដេរីវេនៃ $y = x + 2\ln x$ និង $y = x^4\ln x$។`, t`$1 + \frac{2}{x}$; $4x^3\ln x + x^3 = x^3(4\ln x + 1)$។`],
    [t`គណនាដេរីវេនៃ $f(x) = \ln(x^2 + 3x)$។`, t`$\frac{2x + 3}{x^2 + 3x}$។`],
    [t`គណនាដេរីវេនៃ $y = \ln(x^2 - 4)^3$។`, t`$y = 3\ln(x^2 - 4)$ ⟹ $y' = \frac{6x}{x^2 - 4}$។`],
    [t`សរសេរសមីការបន្ទាត់ប៉ះនឹង $y = \ln x$ ត្រង់ $x = 1$។`, t`$y = x - 1$។`],
  ],
  keyPoints: [
    t`$(\ln x)' = \frac{1}{x}$, $(\ln U)' = \frac{U'}{U}$។`,
    t`$(x\ln x)' = \ln x + 1$; $\left(\frac{\ln x}{x}\right)' = \frac{1 - \ln x}{x^2}$។`,
    t`បំបែក $\ln$ មុនដេរីវេ ងាយជាង (ឧ. $\ln(5x) = \ln 5 + \ln x$)។`,
    t`ដេរីវេដោយលោការីត៖ $\frac{f'}{f} = (\ln f)'$។`,
  ],
  questions: [
    mc(
      t`$(\ln x)'$ ស្មើ៖`,
      [
        [t`$\dfrac{1}{x}$`, true],
        [t`$\ln x$`, false],
        [t`$\dfrac{1}{\ln x}$`, false],
        [t`$e^x$`, false],
      ],
      'រូបមន្តគោល។',
    ),
    mc(
      t`$(\ln(x^2 + 4))'$ ស្មើ៖`,
      [
        [t`$\dfrac{2x}{x^2 + 4}$`, true],
        [t`$\dfrac{1}{x^2 + 4}$`, false],
        [t`$\dfrac{2}{x^2 + 4}$`, false],
        [t`$2x\ln(x^2 + 4)$`, false],
      ],
      t`$\frac{U'}{U}$។`,
    ),
    numeric(t`ចំពោះ $y = x\ln x$ គណនា $y'(1)$។`, 1, t`$\ln 1 + 1$។`, { tolerance: 0 }),
    numeric(t`ចំពោះ $y = \dfrac{\ln x}{x}$ គណនា $y'(1)$។`, 1, t`$\frac{1 - 0}{1}$។`, { tolerance: 0 }),
    trueFalse(t`$(\ln 5)' = \dfrac{1}{5}$។`, false, 'ចំនួនថេរ ⟹ 0។'),
    numeric(t`ចំពោះ $y = \ln(3x - 1)$ គណនា $y'(1)$។`, 1.5, t`$\frac{3}{2}$។`, { tolerance: 0.001 }),
    mc(
      t`បន្ទាត់ប៉ះនឹង $y = \ln x$ ត្រង់ $x = e$ គឺ៖`,
      [
        [t`$y = \dfrac{x}{e}$`, true],
        [t`$y = x - e$`, false],
        [t`$y = ex - 1$`, false],
        [t`$y = \dfrac{x}{e} + 1$`, false],
      ],
      t`$\frac{1}{e}(x - e) + 1$។`,
    ),
    mc(
      t`$(\ln(\cos x))'$ ស្មើ៖`,
      [
        [t`$-\tan x$`, true],
        [t`$\tan x$`, false],
        [t`$\dfrac{1}{\cos x}$`, false],
        [t`$-\cot x$`, false],
      ],
      t`$\frac{-\sin x}{\cos x}$។`,
    ),
    numeric(t`$f(x) = \dfrac{x^3\sqrt{2x + 1}}{(x + 4)^2}$។ គណនា $f'(4)$ (ខ្ទង់ទសភាគ ៣)។`, 1.833, t`$3 \times \frac{11}{18} = \frac{11}{6}$។`, { tolerance: 0.002 }),
    fillBlank(t`$(\ln U)' = \dfrac{\;\_\_\;}{U}$`, ["U'", 'U′', "u'"], 'ដេរីវេនៃ U លើ U។'),
  ],
});
