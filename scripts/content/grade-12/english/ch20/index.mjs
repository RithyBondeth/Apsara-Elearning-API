// Chapter 20 — AIDS Education (textbook pp. 119–)
// The online copy of the textbook ends in Chapter 12, so both lessons here are
// original, written from the chapter title.
import {
  dialogue,
  examples,
  figure,
  fillBlank,
  forms,
  lesson,
  match,
  mc,
  reading,
  table,
  trueFalse,
  vocab,
} from '../helpers.mjs';

const SOURCE = 'Chapter 20 (pp. 119 onwards); the online copy ends at Chapter 12, so this is an original lesson on the chapter title';

const unit1 = lesson({
  title: 'AIDS Education (1): Facts about HIV — can, can’t, may and might',
  slug: 'eng-aids-facts-about-hiv',
  minutes: 45,
  source: SOURCE,
  objectives: [
    'ពន្យល់ភាពខុសគ្នារវាង HIV និង AIDS និងផ្លូវចម្លង/មិនចម្លង ជាភាសាអង់គ្លេស។',
    'ប្រើ **can / can’t / may / might** និង **can be + V3** ដើម្បីនិយាយពីលទ្ធភាព។',
    'អានក្រាហ្វសាមញ្ញអំពីការថយចុះ HIV នៅកម្ពុជា។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['virus', 'n.', 'មេរោគវីរុស', 'HIV is a virus that attacks the immune system.'],
  ['immune system', 'n.', 'ប្រព័ន្ធការពាររាងកាយ (ភាពស៊ាំ)', 'The immune system protects us from disease.'],
  ['infect / infection', 'v./n.', 'ចម្លងមេរោគ / ការឆ្លងមេរោគ', 'A person can be infected without knowing it.'],
  ['transmit / transmission', 'v./n.', 'ចម្លង / ការចម្លង', 'HIV can be transmitted through blood.'],
  ['symptom', 'n.', 'រោគសញ្ញា', 'There may be no symptoms for many years.'],
  ['treatment (ART)', 'n.', 'ការព្យាបាល (ឱសថប្រឆាំងមេរោគ)', 'With treatment, people can live long, healthy lives.'],
  ['test', 'n./v.', 'ការធ្វើតេស្ត / ធ្វើតេស្ត', 'The only way to know is to have a test.'],
  ['prevalence', 'n.', 'អត្រាប្រេវ៉ាឡង់ (ចំនួនករណីក្នុងប្រជាជន)', 'HIV prevalence in Cambodia has fallen.'],
])}

## ២. អាន៖ HIV និង AIDS — ការពិតដែលគួរដឹង

${reading('Know the facts (original text)', [
  '**HIV** (Human Immunodeficiency Virus) is a virus that attacks the body’s **immune system**. Without treatment, the immune system slowly becomes so weak that the body **can’t** fight other infections. This late stage is called **AIDS** (Acquired Immune Deficiency Syndrome). A person with HIV **may** look and feel completely healthy for many years, so the only way to know is to **have a test**.',
  'HIV **can be transmitted** in only a few ways: through unprotected sex with someone who has HIV; through infected blood, for example by sharing needles; and from a mother to her baby during pregnancy, birth or breastfeeding. You **can’t** get HIV by hugging, shaking hands, sharing food or cups, using the same toilet, or from mosquito bites.',
  'There is still no cure, but modern medicine (**ART**) **can** control the virus. People who take their medicine every day **can** live long, healthy lives, and when the virus is kept at a very low level they **can’t** pass it on to their partners. Mothers who receive treatment **can** have babies without HIV. Cambodia has been praised around the world for its success: adult HIV prevalence fell from almost 2 per cent in the late 1990s to about 0.5 per cent in recent years.',
])}

${figure('hiv-transmission.svg', 'រូបពីរផ្នែក៖ ឆ្វេង ពណ៌ក្រហម "HIV CAN be passed on through" — unprotected sex, sharing needles / infected blood, mother to baby (pregnancy, birth, breastfeeding) — ជាមួយរូបតំណាង (សឺរាុំង ម្ដាយ-កូន ដំណក់ឈាម); ស្ដាំ ពណ៌បៃតង "HIV CANNOT be passed on through" — hugging, shaking hands, sharing food & cups, toilets, mosquito bites, swimming pools — ជាមួយរូបតំណាង និងសញ្ញា ✓', 'រូប២០.១ HIV ចម្លងតាមផ្លូវណា និងមិនចម្លងតាមផ្លូវណា')}

${figure('hiv-cambodia-trend.svg', 'ក្រាហ្វខ្សែ (line chart) "Adult HIV prevalence in Cambodia (ages 15–49), approximate" អ័ក្សផ្ដេក 1995–2020 អ័ក្សឈរ 0–2%: ខ្សែឡើងដល់ចំណុចកំពូលប្រហែល 1.7–2% ជុំវិញឆ្នាំ 1998 បន្ទាប់មកចុះជាលំដាប់ដល់ប្រហែល 0.5% នៅឆ្នាំ 2020; ចំណាំ "approximate values; source: UNAIDS estimates"', 'រូប២០.២ អត្រា HIV ក្នុងចំណោមមនុស្សពេញវ័យនៅកម្ពុជាបានថយចុះ (តួលេខប្រហាក់ប្រហែល)')}

## ៣. វេយ្យាករណ៍៖ លទ្ធភាព

${forms([
  ['អាច / មិនអាច (ពិត)', 'can / can’t + V', 'You can’t get HIV by shaking hands.'],
  ['ប្រហែល (មិនប្រាកដ)', 'may / might + V', 'A person with HIV may have no symptoms.'],
  ['Passive', 'can / can’t + be + V3', 'HIV can be transmitted through blood. It can’t be passed on by hugging.'],
  ['ការសន្និដ្ឋាន', 'must be / can’t be', 'He takes his medicine every day, so he must be feeling better.'],
])}

### កំហុស៖ HIV ≠ AIDS

- **HIV** = ឈ្មោះ **វីរុស**៖ *She **has HIV**.* / *She is **HIV-positive**.*
- **AIDS** = **ដំណាក់កាលចុងក្រោយ** ពេលប្រព័ន្ធការពារខ្សោយខ្លាំង (មិនមែនជាវីរុស)។
- ❌ *You can catch AIDS from a cup.* → ✅ *You **can’t** get HIV from a cup.*

### ឧទាហរណ៍

${examples([
  ['A test **can** tell you if you have HIV.', 'ការធ្វើតេស្តអាចប្រាប់អ្នកថា អ្នកមាន HIV ឬអត់។'],
  ['Someone who looks healthy **might** still have the virus.', 'អ្នកដែលមើលទៅមានសុខភាពល្អ ប្រហែលជានៅតែមានវីរុស។'],
])}
`,
  practice: [
    ['What is the difference between HIV and AIDS?', '*HIV is the virus; AIDS is the late stage of the illness when the immune system is very weak.*'],
    ['Name the three main ways HIV can be transmitted.', '*Unprotected sex; infected blood (e.g. sharing needles); from mother to baby.*'],
    ['Complete: *You ___ get HIV from a mosquito bite.* (can / can’t)', '*can’t*'],
    ['Complete: *A person with HIV ___ look healthy for years.* (may / mustn’t)', '*may*'],
    ['Why is having a test important?', '*Because a person may have HIV without any symptoms; a test is the only way to know, and treatment can start early.*'],
  ],
  keyPoints: [
    'HIV = វីរុសវាយប្រហារប្រព័ន្ធការពារ · AIDS = ដំណាក់កាលចុងក្រោយ។',
    'ចម្លង៖ unprotected sex · infected blood/needles · mother to baby · មិនចម្លង៖ hugging, food, toilets, mosquitoes។',
    'can / can’t · may / might · can be + V3។',
    'ART គ្រប់គ្រងវីរុសបាន · កម្ពុជាកាត់បន្ថយអត្រា HIV បានយ៉ាងច្រើន។',
  ],
  questions: [
    mc('What does HIV attack?', [['the immune system', true], ['the bones', false], ['the eyes only', false], ['the hair', false]], 'immune system។'),
    mc('Which is a way HIV CAN be transmitted?', [['sharing needles', true], ['shaking hands', false], ['sharing a cup', false], ['a mosquito bite', false]], 'blood/needles។'),
    mc('Which is NOT a way HIV is transmitted?', [['hugging', true], ['infected blood', false], ['unprotected sex', false], ['from mother to baby without treatment', false]], 'hugging is safe។'),
    mc('*You ___ get HIV by using the same toilet.*', [['can’t', true], ['can', false], ['must', false], ['have to', false]], 'impossible → can’t។'),
    mc('*A person with HIV ___ have no symptoms for many years.*', [['may', true], ['mustn’t', false], ['can’t to', false], ['don’t', false]], 'possibility → may។'),
    mc('*HIV can ___ through infected blood.*', [['be transmitted', true], ['transmit', false], ['transmitted', false], ['be transmit', false]], 'can be + V3។'),
    fillBlank('Complete (one word): *The only way to know if you have HIV is to have a ___.*', ['test'], 'test។'),
    fillBlank('Complete: *AIDS is the late stage of HIV, when the ___ system is very weak.*', ['immune'], 'immune system។'),
    trueFalse('With modern treatment, people with HIV can live long, healthy lives.', true, 'ART។'),
    match('Match the word with its meaning.', [['HIV', 'a virus that attacks the immune system'], ['AIDS', 'the late stage of the illness'], ['ART', 'medicine that controls the virus'], ['symptom', 'a sign of illness']], 'key terms។'),
  ],
});

const unit2 = lesson({
  title: 'AIDS Education (2): Prevention and Compassion — Gerunds after Prepositions',
  slug: 'eng-aids-prevention-compassion',
  minutes: 45,
  source: SOURCE,
  objectives: [
    'ពន្យល់វិធីការពារ HIV និងសារៈសំខាន់នៃការមិនរើសអើង (stigma)។',
    'ប្រើ **preposition + V-ing**៖ *by using, instead of judging, without knowing, afraid of being*។',
    'សរសេរសារខ្លីសម្រាប់យុទ្ធនាការយល់ដឹង (awareness campaign)។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['prevent / prevention', 'v./n.', 'ការពារ / ការបង្ការ', 'Prevention is better than cure.'],
  ['condom', 'n.', 'ស្រោមអនាម័យ', 'Using condoms prevents the transmission of HIV.'],
  ['stigma', 'n.', 'ការប្រកាន់ / ការមាក់ងាយ', 'Stigma stops people from having a test.'],
  ['discriminate (against)', 'v.', 'រើសអើង', 'We must not discriminate against people with HIV.'],
  ['compassion', 'n.', 'សេចក្ដីមេត្តាករុណា', 'People living with HIV need compassion, not fear.'],
  ['confidential', 'adj.', 'រក្សាការសម្ងាត់', 'HIV tests are confidential.'],
  ['awareness', 'n.', 'ការយល់ដឹង', 'The campaign raises awareness among young people.'],
  ['peer educator', 'n.', 'អ្នកអប់រំមិត្តភក្ដិ', 'Peer educators talk to students of their own age.'],
])}

## ២. កិច្ចសន្ទនា៖ ថ្ងៃ World AIDS Day នៅសាលា

${dialogue('Planning a school event on 1 December (original dialogue)', [
  ['Teacher', 'World AIDS Day is on **1 December**. What can our class do?'],
  ['Visal', 'We could make posters. Many people still think they can get HIV **by sharing** food. We can correct that.'],
  ['Chenda', 'And we should talk about stigma. Some people are afraid **of being** tested because their neighbours might find out.'],
  ['Teacher', 'Good point. What would you say to them?'],
  ['Chenda', 'That tests are **confidential** and free at many health centres. **Instead of worrying**, it’s better to know.'],
  ['Visal', 'We can also explain how to protect yourself — **by using** condoms, **by never sharing** needles, and **by getting** tested.'],
  ['Teacher', 'Excellent. And remember: people living with HIV can study, work and marry like anyone else. They need friends, not fear.'],
])}

${figure('stigma-vs-support.svg', 'រូបពីរជួរ៖ ជួរក្រហម STIGMA — "don’t sit with him", "she can’t work here", gossip, fear → people hide and don’t get tested; ជួរបៃតង SUPPORT — "you can sit with us", equal jobs and school, confidential testing, treatment → people get tested early and stay healthy; ព្រួញកណ្ដាល "choose compassion"; រូបមនុស្សតូចៗ (stick figures) ជុំគ្នាដោយក្ដីស្រឡាញ់', 'រូប២០.៣ ការមាក់ងាយ ធៀបនឹងការគាំទ្រ')}

## ៣. វេយ្យាករណ៍៖ Preposition + V-ing

${forms([
  ['វិធីធ្វើ (how)', 'by + V-ing', 'You can protect yourself by using condoms.'],
  ['ជំនួស', 'instead of + V-ing', 'Instead of judging people, try to understand them.'],
  ['ដោយគ្មាន', 'without + V-ing', 'You can’t know your status without having a test.'],
  ['adj + preposition', 'afraid of / interested in / good at + V-ing', 'Some people are afraid of being tested.'],
  ['មុន / ក្រោយ', 'before / after + V-ing', 'After talking to the counsellor, he felt calmer.'],
])}

${figure('preposition-gerund.svg', 'ប្រអប់កណ្ដាល "PREPOSITION + V-ING" ព្រួញចេញទៅប្រអប់ ៥៖ by using · instead of worrying · without knowing · afraid of being · after talking; ខាងក្រោម កំហុសទូទៅ "✗ by use → ✓ by using"', 'រូប២០.៤ ក្រោយ preposition ប្រើ V-ing')}

### ចំណុចសំខាន់៖ ABC នៃការការពារ និងលើសពីនេះ

${table(
  ['វិធានការ', 'English'],
  [
    ['ប្រើស្រោមអនាម័យរាល់ពេល', 'Use a condom every time.'],
    ['កុំប្រើម្ជុល/សឺរាុំងរួមគ្នា', 'Never share needles or razors.'],
    ['ធ្វើតេស្ត និងដឹងស្ថានភាពខ្លួន', 'Get tested and know your status.'],
    ['ម្ដាយមានផ្ទៃពោះធ្វើតេស្ត និងព្យាបាល', 'Pregnant women should be tested and treated.'],
    ['ប្រើឱសថ ART រាល់ថ្ងៃ (បើមាន HIV)', 'Take ART every day if you have HIV.'],
  ],
)}

### ឧទាហរណ៍

${examples([
  ['We can stop the spread of HIV **by talking** openly about it.', 'យើងអាចបញ្ឈប់ការរីករាលដាលនៃ HIV ដោយនិយាយអំពីវាដោយបើកចំហ។'],
  ['He was worried **about losing** his job.', 'គាត់ព្រួយបារម្ភពីការបាត់បង់ការងារ។'],
])}
`,
  practice: [
    ['Complete: *You can protect yourself by ___ (use) condoms.*', '*using*'],
    ['Complete: *Instead of ___ (gossip) about people, we should support them.*', '*gossiping*'],
    ['Complete: *Some people are afraid of ___ (be) tested.*', '*being*'],
    ['What is stigma, and why is it dangerous?', '*Stigma is treating people badly because of a condition such as HIV. It is dangerous because people hide and don’t get tested or treated.*'],
    ['Write a two-line poster message for World AIDS Day.', 'ឧ. *Know the facts, not the fears! Get tested — it’s free and confidential.*'],
  ],
  keyPoints: [
    'preposition (by, instead of, without, of, about, after) + V-ing។',
    'ការការពារ៖ condoms · never share needles · get tested · treatment for mothers · ART។',
    'stigma = ការមាក់ងាយ → មនុស្សលាក់ខ្លួន · compassion & support → តេស្តឆាប់ ព្យាបាលឆាប់។',
    'World AIDS Day = 1 December។',
  ],
  questions: [
    mc('When is World AIDS Day?', [['1 December', true], ['10 December', false], ['1 June', false], ['20 November', false]], '1 Dec។'),
    mc('*You can protect yourself by ___ condoms.*', [['using', true], ['use', false], ['to use', false], ['used', false]], 'by + V-ing។'),
    mc('*Instead of ___ people, try to understand them.*', [['judging', true], ['judge', false], ['to judge', false], ['judged', false]], 'instead of + V-ing។'),
    mc('*Some people are afraid of ___ tested.*', [['being', true], ['be', false], ['to be', false], ['been', false]], 'afraid of + V-ing។'),
    mc('Why is stigma harmful?', [['People may hide their status and avoid testing and treatment.', true], ['It makes the virus weaker.', false], ['It helps people get tested.', false], ['It has no effect on health.', false]], 'stigma → hiding។'),
    mc('Which is a good way to prevent HIV?', [['never sharing needles', true], ['avoiding hugging', false], ['not eating with friends', false], ['staying away from swimming pools', false]], 'needles។'),
    fillBlank('Complete (one word): *HIV tests are ___, so nobody else will know your result.*', ['confidential', 'private', 'secret'], 'confidential។'),
    fillBlank('Complete (V-ing): *You can’t know your HIV status without ___ (have) a test.*', ['having'], 'without + V-ing។'),
    trueFalse('People living with HIV should be allowed to study and work like anyone else.', true, 'no discrimination។'),
    match('Match the halves.', [['You can protect yourself', 'by using condoms.'], ['Instead of worrying,', 'it is better to have a test.'], ['You can’t know your status', 'without having a test.'], ['Some people are afraid', 'of being tested.']], 'preposition + V-ing។'),
  ],
});

export const CHAPTER_20 = {
  title: 'Chapter 20: AIDS Education — ការអប់រំអំពីជំងឺអេដស៍',
  description:
    'ការពិតអំពី HIV និង AIDS ផ្លូវចម្លង ការការពារ និងការមិនរើសអើង · វេយ្យាករណ៍៖ can / can’t / may / might, can be + V3 និង preposition + V-ing។',
  lessons: [unit1, unit2],
};
