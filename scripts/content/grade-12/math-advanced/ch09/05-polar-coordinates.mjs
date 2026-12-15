// ជំពូក៩ មេរៀនទី១ — កូអរដោនេប៉ូលែ (សៀវភៅ ទំព័រ ២៤១–២៤២)
import { fillBlank, graph, lesson, mc, numeric, polar, trueFalse } from '../helpers.mjs';

const t = String.raw;

const c = (r, th) => [r * Math.cos(th), r * Math.sin(th)];

export default lesson({
  title: 'កូអរដោនេប៉ូលែ៖ ប៉ូល អ័ក្សប៉ូលែ និងការដៅចំណុច',
  slug: 'adv-polar-coordinates',
  minutes: 45,
  pages: '២៤១–២៤២',
  objectives: [
    t`កំណត់តម្រុយកូអរដោនេប៉ូលែ (ប៉ូល $O$ អ័ក្សប៉ូលែ) និងកូអរដោនេ $(r, \theta)$។`,
    'ដៅចំណុចក្នុងតម្រុយប៉ូលែ រួមទាំងមុំអវិជ្ជមាន និង r អវិជ្ជមាន។',
    t`សរសេរកូអរដោនេប៉ូលែផ្សេងទៀតនៃចំណុចតែមួយ $(r, \theta + 2n\pi)$ និង $(-r, \theta + \pi)$។`,
  ],
  body: t`
## ១. តម្រុយប៉ូលែ

ក្រៅពីកូអរដោនេដេកាត $(x, y)$ ទីតាំងចំណុចក្នុងប្លង់អាចកំណត់ដោយ **ចម្ងាយ** និង **ទិស** — ដូចជាការប្រាប់ផ្លូវ «ដើរ ៣ គីឡូម៉ែត្រ ទៅទិសឦសាន»។

### និយមន័យ៖ កូអរដោនេប៉ូលែ

ជ្រើសចំណុច $O$ ហៅថា **ប៉ូល** (គល់តម្រុយ) និងកន្លះបន្ទាត់ចេញពី $O$ ហៅថា **អ័ក្សប៉ូលែ**។ ចំណុច $P$ មានកូអរដោនេប៉ូលែ $(r, \theta)$ ដែល៖

- $r = OP$ ចម្ងាយពីប៉ូល
- $\theta$ មុំមានទិសដៅពីអ័ក្សប៉ូលែទៅ $OP$ (វិជ្ជមានពេលវិលច្រាសទ្រនិចនាឡិកា)

## ២. ដៅចំណុច

### ឧទាហរណ៍ ១

- $A\left(4, \frac{2\pi}{3}\right)$: វិល $120^\circ$ ពីអ័ក្សប៉ូលែ រួចដើរ $4$ ឯកតា។
- $B\left(2, -\frac{\pi}{4}\right)$: វិលតាមទ្រនិចនាឡិកា $45^\circ$ រួចដើរ $2$។
- $C\left(3, \frac{5\pi}{6}\right)$: វិល $150^\circ$ រួចដើរ $3$។

${graph({
  xRange: [-5, 5],
  yRange: [-3, 4],
  caption: 'ចំណុច A(4, 2π/3), B(2, −π/4), C(3, 5π/6) និងរង្វង់ r = 2, 4 (ចំណុចដាច់ៗ)',
  segments: [
    ...polar(() => 2, 0, 2 * Math.PI, { n: 72, color: 'slate', dashed: true }),
    ...polar(() => 4, 0, 2 * Math.PI, { n: 96, color: 'slate', dashed: true }),
    { from: [0, 0], to: [4.6, 0], color: 'amber', arrow: true, label: 'អ័ក្សប៉ូលែ' },
    { from: [0, 0], to: c(4, (2 * Math.PI) / 3), color: 'violet', arrow: true },
    { from: [0, 0], to: c(2, -Math.PI / 4), color: 'cyan', arrow: true },
    { from: [0, 0], to: c(3, (5 * Math.PI) / 6), color: 'emerald', arrow: true },
  ],
  points: [
    { x: c(4, (2 * Math.PI) / 3)[0], y: c(4, (2 * Math.PI) / 3)[1], label: 'A(4, 2π/3)', color: 'violet' },
    { x: c(2, -Math.PI / 4)[0], y: c(2, -Math.PI / 4)[1], label: 'B(2, −π/4)', color: 'cyan' },
    { x: c(3, (5 * Math.PI) / 6)[0], y: c(3, (5 * Math.PI) / 6)[1], label: 'C(3, 5π/6)', color: 'emerald' },
    { x: 0, y: 0, label: 'O' },
  ],
})}

## ៣. ចំណុចមួយ កូអរដោនេច្រើន

### ចំណុចសំខាន់៖ ភាពមិនតែមួយ

ក្នុងតម្រុយដេកាត ចំណុចមួយមានកូអរដោនេតែមួយ ប៉ុន្តែក្នុងតម្រុយប៉ូលែ៖

- $(r, \theta)$ និង $(r, \theta + 2n\pi)$, $n \in \mathbb{Z}$ ជាចំណុចតែមួយ (វិលគ្រប់ជុំ)។
- $(-r, \theta)$ មានន័យថាដើរទិសផ្ទុយ ⟹ $(-r, \theta) = (r, \theta + \pi)$។
- ប៉ូល $O$ គឺ $(0, \theta)$ ចំពោះគ្រប់ $\theta$។
- បើកំណត់ $r > 0$ និង $0 \le \theta < 2\pi$ នោះចំណុចនីមួយៗ (ក្រៅពី $O$) មានកូអរដោនេតែមួយ។

### ឧទាហរណ៍ ២

កូអរដោនេផ្សេងទៀតនៃ $B\left(2, -\frac{\pi}{4}\right)$:

- $n = 1$: $\left(2, -\frac{\pi}{4} + 2\pi\right) = \left(2, \frac{7\pi}{4}\right)$
- $n = -1$: $\left(2, -\frac{9\pi}{4}\right)$
- $r$ អវិជ្ជមាន៖ $\left(-2, -\frac{\pi}{4} + \pi\right) = \left(-2, \frac{3\pi}{4}\right)$

### ឧទាហរណ៍ ៣

$\left(-3, \frac{\pi}{3}\right)$ ជាចំណុចដូច $\left(3, \frac{4\pi}{3}\right)$ — នៅកាដ្រង់ទីបី។

### កំហុសដែលជួបញឹកញាប់

- ដៅ $(-r, \theta)$ ក្នុងទិស $\theta$ ដដែល — ត្រូវដើរទិសផ្ទុយ។
- គិតថាពីរគូ $(r, \theta)$ ខុសគ្នា ត្រូវតែជាចំណុចខុសគ្នា។
`,
  practice: [
    [t`សរសេរកូអរដោនេប៉ូលែពីរផ្សេងទៀតនៃ $\left(5, \frac{\pi}{6}\right)$។`, t`$\left(5, \frac{13\pi}{6}\right)$, $\left(-5, \frac{7\pi}{6}\right)$។`],
    [t`តើ $\left(-4, \frac{\pi}{2}\right)$ នៅទីណា?`, t`ដូច $\left(4, \frac{3\pi}{2}\right)$ — លើអ័ក្សអរដោនេអវិជ្ជមាន។`],
    [t`សរសេរ $\left(3, -\frac{2\pi}{3}\right)$ ជាមួយ $r > 0$ និង $0 \le \theta < 2\pi$។`, t`$\left(3, \frac{4\pi}{3}\right)$។`],
    [t`តើ $\left(2, \frac{\pi}{4}\right)$ និង $\left(-2, \frac{5\pi}{4}\right)$ ជាចំណុចតែមួយទេ?`, t`បាទ/ចាស៖ $\left(-2, \frac{5\pi}{4}\right) = \left(2, \frac{9\pi}{4}\right) = \left(2, \frac{\pi}{4}\right)$។`],
  ],
  keyPoints: [
    'កូអរដោនេប៉ូលែ (r, θ): r ចម្ងាយពីប៉ូល θ មុំពីអ័ក្សប៉ូលែ។',
    t`$(r, \theta) = (r, \theta + 2n\pi)$។`,
    t`$(-r, \theta) = (r, \theta + \pi)$។`,
    'ប៉ូល = (0, θ) គ្រប់ θ។',
  ],
  questions: [
    trueFalse(t`$\left(2, \frac{7\pi}{4}\right)$ និង $\left(2, -\frac{\pi}{4}\right)$ ជាចំណុចតែមួយ។`, true, t`ខុសគ្នា $2\pi$។`),
    mc(
      t`$\left(-3, \frac{\pi}{3}\right)$ ជាចំណុចដូច៖`,
      [
        [t`$\left(3, \frac{4\pi}{3}\right)$`, true],
        [t`$\left(3, \frac{\pi}{3}\right)$`, false],
        [t`$\left(3, -\frac{\pi}{3}\right)$`, false],
        [t`$\left(-3, \frac{4\pi}{3}\right)$`, false],
      ],
      t`$(-r, \theta) = (r, \theta + \pi)$។`,
    ),
    numeric(t`ចម្ងាយពីប៉ូលនៃ $\left(-5, \frac{\pi}{6}\right)$?`, 5, t`$|r|$។`, { tolerance: 0 }),
    trueFalse('ប៉ូលមានកូអរដោនេប៉ូលែតែមួយគត់។', false, '(0, θ) គ្រប់ θ។'),
    mc(
      t`ចំណុច $\left(2, \frac{5\pi}{6}\right)$ នៅកាដ្រង់ទី៖`,
      [
        ['២', true],
        ['១', false],
        ['៣', false],
        ['៤', false],
      ],
      t`$150^\circ$។`,
    ),
    fillBlank(t`$\left(5, \frac{\pi}{6}\right) = \left(5, \frac{\square\pi}{6}\right)$ ជាមួយ $n = 1$។ បំពេញ ______`, ['13'], t`$\frac{\pi}{6} + 2\pi$។`),
    trueFalse(t`$\left(-4, \frac{\pi}{2}\right)$ នៅលើអ័ក្សអរដោនេអវិជ្ជមាន។`, true, t`$= \left(4, \frac{3\pi}{2}\right)$។`),
    mc(
      t`ចំណុច $\left(3, -\frac{2\pi}{3}\right)$ ជាមួយ $0 \le \theta < 2\pi$:`,
      [
        [t`$\left(3, \frac{4\pi}{3}\right)$`, true],
        [t`$\left(3, \frac{2\pi}{3}\right)$`, false],
        [t`$\left(3, \frac{5\pi}{3}\right)$`, false],
        [t`$\left(-3, \frac{2\pi}{3}\right)$ តែម្យ៉ាង`, false],
      ],
      t`$-\frac{2\pi}{3} + 2\pi$។`,
    ),
    numeric(t`មុំ $\frac{2\pi}{3}$ ស្មើប៉ុន្មានដឺក្រេ?`, 120, t`$\frac{2}{3} \times 180$។`, { tolerance: 0 }),
    trueFalse(t`បើ $r > 0$ និង $0 \le \theta < 2\pi$ នោះចំណុចនីមួយៗ (ក្រៅពី $O$) មានកូអរដោនេតែមួយ។`, true, 'ដែនកំណត់។'),
  ],
});
