// ជំពូក៨ មេរៀនទី៣ — ពហុគុណរួមតូចបំផុត និងទំនាក់ទំនង GCD × LCM (សៀវភៅ ទំព័រ ២២៧–២៣២)
import { fillBlank, lesson, mc, numeric, trueFalse } from '../helpers.mjs';

const t = String.raw;

export default lesson({
  title: 'ពហុគុណរួមតូចបំផុត (LCM) និងទំនាក់ទំនង GCD × LCM = ab',
  slug: 'adv-lcm-applications',
  minutes: 55,
  pages: '២២៧–២៣២',
  objectives: [
    t`កំណត់ និងរក $\operatorname{lcm}(a, b)$ តាមកត្តាបឋម និងតាមរូបមន្ត $\gcd(a, b) \cdot \operatorname{lcm}(a, b) = ab$។`,
    'ប្រើលក្ខណៈនៃ LCM និង LCM នៃច្រើនចំនួន។',
    'ដោះស្រាយបញ្ហារកពីរចំនួនដែលដឹង GCD និង LCM និងបញ្ហាជាក់ស្ដែង។',
  ],
  body: t`
## ១. និយមន័យ

### និយមន័យ៖ ពហុគុណរួមតូចបំផុត

ពហុគុណរួមតូចបំផុតនៃចំនួនគត់ធម្មជាតិ $a$ និង $b$ គឺជាចំនួនគត់ធម្មជាតិតូចជាងគេ ក្នុងចំណោមពហុគុណរួមវិជ្ជមាននៃ $a$ និង $b$។ គេកំណត់សរសេរ $\mu = \operatorname{lcm}(a, b)$ (ឬ PPCM)។

ឧ. ពហុគុណនៃ $12$: $12, 24, 36, \ldots$; នៃ $18$: $18, 36, \ldots$ ⟹ $\operatorname{lcm}(12, 18) = 36$។

### រូបមន្ត៖ LCM តាមកត្តាបឋម

បំបែកជាកត្តាបឋម ហើយគុណ **គ្រប់** កត្តាបឋម (រួម និងមិនរួម) ដោយយកនិទស្សន្ត **ធំជាងគេ**។

### ឧទាហរណ៍ ១

$12 = 2^2 \cdot 3$, $18 = 2 \cdot 3^2$, $30 = 2 \cdot 3 \cdot 5$ ⟹ $\operatorname{lcm}(12, 18, 30) = 2^2 \cdot 3^2 \cdot 5 = 180$។

## ២. លក្ខណៈ

### ចំណុចសំខាន់៖ លក្ខណៈនៃ LCM

- គ្រប់ពហុគុណរួមនៃ $a$ និង $b$ ជាពហុគុណនៃ $\operatorname{lcm}(a, b)$។
- $\operatorname{lcm}(a, a) = a$, $\operatorname{lcm}(1, a) = a$, $\operatorname{lcm}(a, na) = na$។
- $\operatorname{lcm}(na, nb) = n\operatorname{lcm}(a, b)$; $\operatorname{lcm}\left(\frac{a}{d}, \frac{b}{d}\right) = \frac{\operatorname{lcm}(a, b)}{d}$។
- បើ $a$ និង $b$ បឋមរវាងគ្នា នោះ $\operatorname{lcm}(a, b) = ab$។

ឧ. $\operatorname{lcm}(35, 21) = 7 \operatorname{lcm}(5, 3) = 7 \times 15 = 105$។

## ៣. ទំនាក់ទំនង GCD និង LCM

### ទ្រឹស្ដីបទ៖ GCD × LCM

$$
\gcd(a, b) \times \operatorname{lcm}(a, b) = ab
$$

**សម្រាយ៖** $a = \delta a'$, $b = \delta b'$ ដែល $\gcd(a', b') = 1$។ $\operatorname{lcm}(a, b) = \delta \operatorname{lcm}(a', b') = \delta a'b'$ ⟹ $\delta \cdot \delta a'b' = (\delta a')(\delta b') = ab$។

### ឧទាហរណ៍ ២៖ ចំនួនធំ

$\operatorname{lcm}(2340, 1386)$: អាល់ក្លរីតអឺគ្លីត $2340 = 1386 + 954$, $1386 = 954 + 432$, $954 = 2 \times 432 + 90$, $432 = 4 \times 90 + 72$, $90 = 72 + 18$, $72 = 4 \times 18$ ⟹ $\gcd = 18$។

$$
\operatorname{lcm}(2340, 1386) = \frac{2340 \times 1386}{18} = 130 \times 1386 = 180180
$$

### ឧទាហរណ៍ ៣៖ ដឹង GCD និង LCM

រក $a < b$ ដែល $\gcd(a, b) = 6$ និង $\operatorname{lcm}(a, b) = 72$។

$ab = 6 \times 72 = 432$; $a = 6a'$, $b = 6b'$ ⟹ $a'b' = 12$ និង $\gcd(a', b') = 1$ ⟹ $(1, 12)$ ឬ $(3, 4)$ ($(2, 6)$ មិនបាន)។

ចម្លើយ៖ $(6, 72)$ និង $(18, 24)$។

## ៤. អនុវត្តន៍

### ឧទាហរណ៍ ៤៖ កណ្ដឹង

កណ្ដឹងបីរោទ៍រៀងរាល់ $12$, $18$ និង $30$ នាទី។ ពួកវារោទ៍ព្រមគ្នាម៉ោង $7{:}00$។ ពេលព្រមគ្នាលើកក្រោយ៖ ក្រោយ $\operatorname{lcm}(12, 18, 30) = 180$ នាទី = $3$ ម៉ោង ⟹ ម៉ោង $10{:}00$។

### ឧទាហរណ៍ ៥៖ បូកប្រភាគ

$\frac{5}{12} + \frac{7}{18}$: ភាគបែងរួមតូចបំផុត $\operatorname{lcm}(12, 18) = 36$ ⟹ $\frac{15}{36} + \frac{14}{36} = \frac{29}{36}$។

### កំហុសដែលជួបញឹកញាប់

- យក $ab$ ជា LCM ពេល $a, b$ មិនបឋមរវាងគ្នា (ឧ. $\operatorname{lcm}(12, 18) \ne 216$)។
- ក្នុងវិធីកត្តាបឋម ភ្លេចកត្តាដែលមានតែក្នុងចំនួនមួយ។
`,
  practice: [
    [t`រក $\operatorname{lcm}(84, 90)$។`, t`$2^2 3 \cdot 7$ និង $2 \cdot 3^2 5$ ⟹ $2^2 3^2 5 \cdot 7 = 1260$។`],
    [t`$\gcd(a, b) = 15$, $ab = 6750$។ រក $\operatorname{lcm}(a, b)$។`, t`$6750 / 15 = 450$។`],
    [t`រក $a < b$ ដែល $\gcd = 4$ និង $\operatorname{lcm} = 60$។`, t`$a'b' = 15$: $(1, 15), (3, 5)$ ⟹ $(4, 60)$, $(12, 20)$។`],
    [t`គណនា $\frac{3}{8} + \frac{5}{12}$។`, t`$\operatorname{lcm} = 24$: $\frac{9 + 10}{24} = \frac{19}{24}$។`],
  ],
  keyPoints: [
    'LCM៖ គ្រប់កត្តាបឋម និទស្សន្តធំជាងគេ។',
    t`$\gcd(a, b) \cdot \operatorname{lcm}(a, b) = ab$។`,
    t`$\gcd(a, b) = 1$ ⟹ $\operatorname{lcm}(a, b) = ab$។`,
    t`ដឹង GCD និង LCM: $a'b' = \operatorname{lcm}/\gcd$ ជាមួយ $\gcd(a', b') = 1$។`,
  ],
  questions: [
    numeric(t`$\operatorname{lcm}(12, 18, 30)$?`, 180, t`$2^2 3^2 5$។`, { tolerance: 0 }),
    numeric(t`$\operatorname{lcm}(2340, 1386)$?`, 180180, t`$2340 \cdot 1386 / 18$។`, { tolerance: 0 }),
    numeric(t`$\gcd(a, b) = 15$, $ab = 6750$។ $\operatorname{lcm}$?`, 450, 'ចែក ab នឹង gcd។', { tolerance: 0 }),
    mc(
      t`$\gcd = 6$, $\operatorname{lcm} = 72$។ គូណាត្រឹមត្រូវ?`,
      [
        ['(18, 24)', true],
        ['(12, 36)', false],
        ['(6, 12)', false],
        ['(24, 36)', false],
      ],
      t`$\gcd(18, 24) = 6$, $\operatorname{lcm} = 72$។`,
    ),
    trueFalse(t`$\operatorname{lcm}(12, 18) = 216$។`, false, '36។'),
    trueFalse(t`បើ $\gcd(a, b) = 1$ នោះ $\operatorname{lcm}(a, b) = ab$។`, true, 'ពីទំនាក់ទំនង GCD × LCM។'),
    numeric(t`$\operatorname{lcm}(35, 21)$?`, 105, t`$7 \cdot 15$។`, { tolerance: 0 }),
    numeric('កណ្ដឹងរោទ៍រៀងរាល់ 12, 18, 30 នាទី។ ព្រមគ្នាលើកក្រោយក្រោយប៉ុន្មាននាទី?', 180, 'LCM។', { tolerance: 0 }),
    fillBlank(t`$\frac{5}{12} + \frac{7}{18} = \frac{\square}{36}$។ បំពេញ ______`, ['29'], t`$15 + 14$។`),
    numeric(t`$\operatorname{lcm}(84, 90)$?`, 1260, t`$2^2 3^2 5 \cdot 7$។`, { tolerance: 0 }),
  ],
});
