// ជំពូក៥ លំហាត់ ARN ២ — បកប្រែក្រមដោយតារាងក្រមសេនេទិច (អនុវត្តលើ សៀវភៅ ទំព័រ ១៦២–១៦៩)
import { fig, lesson, mc, numeric, trueFalse, fillBlank } from '../helpers.mjs';

export default lesson({
  title: 'លំហាត់ ARN ២៖ បកប្រែក្រមដោយតារាងកូដុង',
  slug: 'bio-translation-exercises',
  minutes: 60,
  pages: '១៦២–១៦៩',
  objectives: [
    'បកប្រែពីច្រវាក់ ADN ទៅ ARNm ទៅប៉ិបទីត ដោយរកកូដុងផ្ដើម និងកូដុងស្តុបឱ្យត្រូវ។',
    'សរសេរអង់ទីកូដុងនៃ ARNt និងប្រើអង់ទីកូដុងដើម្បីរកប៉ិបទីត។',
    'រាប់ចំនួន ARNm ឬសែនដែលអាចកំណត់ប៉ិបទីតមួយ ដោយសារអាស៊ីតអាមីណេមានកូដុងច្រើន។',
  ],
  body: `
## វិធីដោះស្រាយ ៥ ជំហាន

1. **កំណត់ច្រវាក់៖** ច្រវាក់ពុម្ពគំរូ → បំពេញបាស (A→U, T→A, G→C, C→G); ច្រវាក់មិនចម្លង → ប្ដូរតែ T → U
2. **រក AUG ដំបូង** នៅលើ ARNm
3. **កាត់ជាកូដុង** រាប់បីៗ ចាប់ពី AUG
4. **បកប្រែ** កូដុងនីមួយៗដោយតារាងក្រមសេនេទិច
5. **ឈប់** នៅកូដុងស្តុបដំបូង (UAA, UAG, UGA) ដែលស្ថិតក្នុងស៊ុមអាន

${fig('bio-c5-flow', 'ពី ADN ទៅប៉ិបទីត', 'ច្រវាក់ពុម្ពគំរូ → ARNm (ចម្លងក្រម) → អង់ទីកូដុង ARNt → អាស៊ីតអាមីណេ (បកប្រែក្រម)')}

## ក. ពី ADN ទៅប៉ិបទីត

### ឧទាហរណ៍ ១ — ច្រវាក់ពុម្ពគំរូ

ច្រវាក់ពុម្ពគំរូ៖ TAC AAA CGG TTC ACT

- ARNm៖ AUG UUU GCC AAG UGA
- ប៉ិបទីត៖ **Met – Phe – Ala – Lys** (UGA = ស្តុប)

### ឧទាហរណ៍ ២ — ច្រវាក់មិនចម្លង ដែលមានបាសនៅមុខ

ច្រវាក់មិនចម្លង៖ G C A T G G A A C A T T A G T

- ARNm៖ G C A U G G A A C A U U A G U
- AUG ដំបូងនៅទីតាំងទី៣៖ GC | **AUG GAA CAU UAG** U
- ប៉ិបទីត៖ **Met – Glu – His** (UAG = ស្តុប)

**ចំណាំ៖** ARNm មាន «UAG» ឬ «UGA» ផ្សេងទៀតដែលនៅក្រៅស៊ុមអាន — វាមិនមែនជាកូដុងស្តុបទេ។

## ខ. អង់ទីកូដុង

### ឧទាហរណ៍ ៣

ARNm ក្នុងឧទាហរណ៍ ១៖ AUG UUU GCC AAG → អង់ទីកូដុង៖ **UAC, AAA, CGG, UUC**។

**សង្កេត៖** អង់ទីកូដុងមានលំដាប់ដូច **ច្រវាក់ពុម្ពគំរូ** ដែរ (ប្ដូរ T → U)។

### ឧទាហរណ៍ ៤ — ពីអង់ទីកូដុងទៅប៉ិបទីត

ARNt ដែលចូលរួមតាមលំដាប់មានអង់ទីកូដុង៖ UAC, CCG, AAU, ACC។

- កូដុង៖ AUG, GGC, UUA, UGG
- ប៉ិបទីត៖ **Met – Gly – Leu – Trp**

## គ. ពីប៉ិបទីតទៅ ARNm

### ឧទាហរណ៍ ៥ — ARNm តែមួយ

ប៉ិបទីត Met – Trp ត្រូវតែមកពី **AUG UGG** (Met និង Trp មានកូដុងតែមួយ)។

### ឧទាហរណ៍ ៦ — រាប់ ARNm ដែលអាចមាន

ប៉ិបទីត Met – Ser – Gly – Lys (រួមកូដុងស្តុបនៅចុង)៖

- Met 1 × Ser 6 × Gly 4 × Lys 2 × ស្តុប 3 = **144** លំដាប់ ARNm

### ឧទាហរណ៍ ៧ — សរសេរសែនមួយ

ប៉ិបទីត Met – Lys – Phe៖ ជ្រើស ARNm មួយ AUG AAA UUU UAA → ច្រវាក់ពុម្ពគំរូ **TAC TTT AAA ATT**; ច្រវាក់មិនចម្លង **ATG AAA TTT TAA**។

## ឃ. លំហាត់រួម

### ឧទាហរណ៍ ៨

សែនមួយមានច្រវាក់ពុម្ពគំរូ៖ TAC GTA CCG GAA TCG ATC។

- ARNm៖ AUG CAU GGC CUU AGC UAG
- ប៉ិបទីត៖ Met – His – Gly – Leu – Ser → **5 អាស៊ីតអាមីណេ, 4 ចំណងប៉ិបទីត**
- ARNt ចូលរួម៖ **5** (អង់ទីកូដុង UAC GUA CCG GAA UCG)

### កំហុសដែលជួបញឹកញាប់

- ចាប់ផ្ដើមកាត់កូដុងពីបាសទីមួយ ជំនួសឱ្យពី AUG។
- ប្រើ T ក្នុងអង់ទីកូដុង — ARNt ជា ARN ត្រូវប្រើ U។
`,
  practice: [
    ['ច្រវាក់ពុម្ពគំរូ៖ TAC CTT GGA CGA ATT។ រក ARNm និងប៉ិបទីត។', 'AUG GAA CCU GCU UAA → Met – Glu – Pro – Ala។'],
    ['ច្រវាក់មិនចម្លង៖ C C A T G T G G C A C T G A A។ រកប៉ិបទីត។', 'ARNm CC | AUG UGG CAC UGA → Met – Trp – His។'],
    ['អង់ទីកូដុង UAC, GUU, CUC, AUA តាមលំដាប់។ រកប៉ិបទីត។', 'កូដុង AUG CAA GAG UAU → Met – Gln – Glu – Tyr។'],
    ['ប៉ិបទីត Met – Pro – Trp – Ala (គ្មានកូដុងស្តុប)។ រកចំនួនលំដាប់ ARNm ដែលអាចមាន។', '1 × 4 × 1 × 4 = 16។'],
    ['ARNm៖ AUG UCA UAU GGG UAA។ រកអង់ទីកូដុង និងចំនួនចំណងប៉ិបទីត។', 'UAC AGU AUA CCC; ប៉ិបទីត Met – Ser – Tyr – Gly មាន 3 ចំណង។'],
  ],
  keyPoints: [
    'ច្រវាក់ពុម្ពគំរូ → បំពេញបាស; ច្រវាក់មិនចម្លង → ប្ដូរ T ជា U។',
    'ចាប់ពី AUG ដំបូង រាប់បីៗ ឈប់នៅកូដុងស្តុបក្នុងស៊ុម។',
    'អង់ទីកូដុង = បំពេញនឹងកូដុង (ដូចច្រវាក់ពុម្ពគំរូ តែមាន U)។',
    'ចំនួន ARNm ដែលអាចមាន = ផលគុណចំនួនកូដុងនៃអាស៊ីតអាមីណេនីមួយៗ។',
  ],
  questions: [
    mc(
      'ច្រវាក់ពុម្ពគំរូ TAC GGG ATC ផ្ដល់ប៉ិបទីត៖',
      [
        ['Met – Pro', true],
        ['Met – Gly', false],
        ['Met – Pro – Stop – Ala', false],
        ['Tyr – Gly', false],
      ],
      'ARNm AUG CCC UAG។',
    ),
    mc(
      'ច្រវាក់មិនចម្លង ATG AAG TGA ផ្ដល់ប៉ិបទីត៖',
      [
        ['Met – Lys', true],
        ['Met – Lys – Trp', false],
        ['Tyr – Phe', false],
        ['Met – Asn', false],
      ],
      'ARNm AUG AAG UGA។',
    ),
    mc(
      'ARNt ដែលមានអង់ទីកូដុង CCA នាំអាស៊ីតអាមីណេ៖',
      [
        ['Gly (កូដុង GGU)', true],
        ['Pro (កូដុង CCA)', false],
        ['Trp (កូដុង UGG)', false],
        ['Thr (កូដុង ACC)', false],
      ],
      'អង់ទីកូដុង CCA ផ្គូនឹង GGU។',
    ),
    mc(
      'ARNm G G A U G U U U U A A C ផ្ដល់៖',
      [
        ['Met – Phe', true],
        ['Gly – Cys – Phe', false],
        ['Met – Phe – Asn', false],
        ['Met – Leu', false],
      ],
      'GG | AUG UUU UAA C។',
    ),
    trueFalse('អង់ទីកូដុងនៃ ARNt មានលំដាប់ដូចច្រវាក់មិនចម្លងនៃ ADN។', false, 'វាដូចច្រវាក់ពុម្ពគំរូ (T → U)។'),
    numeric('ប៉ិបទីត Met – Leu មាន ARNm ប៉ុន្មានលំដាប់ (គ្មានស្តុប)?', 6, 'Met 1 × Leu 6 = 6។'),
    numeric('ប៉ិបទីត Met – Val – Asp រួមកូដុងស្តុប មាន ARNm ប៉ុន្មានលំដាប់?', 24, '1 × 4 × 2 × 3 = 24។'),
    numeric('ច្រវាក់ពុម្ពគំរូ TAC TTA CCC AGA CTT ATT ផ្ដល់ប៉ិបទីតមានអាស៊ីតអាមីណេប៉ុន្មាន?', 5, 'ARNm AUG AAU GGG UCU GAA UAA → 5។'),
    numeric('ARNm AUG CGA GCU ACU UUC GAU UGA ត្រូវការ ARNt ប៉ុន្មាន?', 6, '6 កូដុងមុនស្តុប។'),
    fillBlank('កូដុង UGG កំណត់អាស៊ីតអាមីណេ____ ។', ['Trp', 'ទ្រីបតូផាន'], 'UGG = Trp (កូដុងតែមួយ)។'),
  ],
});
