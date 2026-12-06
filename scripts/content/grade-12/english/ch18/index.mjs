// Chapter 18 — Poverty (textbook pp. 105–110)
// The online copy of the textbook ends in Chapter 12, so both lessons here are
// original, written from the chapter title.
import {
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

const SOURCE = 'Chapter 18 (pp. 105–110); the online copy ends at Chapter 12, so this is an original lesson on the chapter title';

const unit1 = lesson({
  title: 'Poverty (1): The Poverty Cycle — Cause and Effect',
  slug: 'eng-poverty-cause-effect',
  minutes: 45,
  source: SOURCE,
  objectives: [
    'ពន្យល់មូលហេតុ និងផលវិបាកនៃភាពក្រីក្រ និង "វដ្ដភាពក្រីក្រ" (poverty cycle)។',
    'ប្រើពាក្យភ្ជាប់មូលហេតុ–ផល៖ **because of, due to, as a result, therefore, so … that, lead to, cause**។',
    'អាន និងពន្យល់ទិន្នន័យសាមញ្ញអំពីភាពក្រីក្រ។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['poverty', 'n.', 'ភាពក្រីក្រ', 'Poverty has fallen in Cambodia since the 2000s.'],
  ['income', 'n.', 'ប្រាក់ចំណូល', 'Many rural families have a low income.'],
  ['debt', 'n.', 'បំណុល', 'The family fell into debt after the flood.'],
  ['malnutrition', 'n.', 'កង្វះអាហារូបត្ថម្ភ', 'Malnutrition makes children weak.'],
  ['unemployment', 'n.', 'ភាពអត់ការងារធ្វើ', 'Unemployment forces people to migrate.'],
  ['landless', 'adj.', 'គ្មានដីធ្លី', 'Landless farmers must rent land.'],
  ['poverty line', 'n.', 'បន្ទាត់ភាពក្រីក្រ', 'They live below the poverty line.'],
  ['cycle', 'n.', 'វដ្ដ', 'It is hard to break the cycle of poverty.'],
])}

## ២. អាន៖ វដ្ដភាពក្រីក្រ

${reading('Why is it hard to escape poverty? (original text)', [
  'Poverty is not only a lack of money. Poor families often cannot afford good food, health care or education, and **as a result** they have fewer chances to improve their lives. This is called the **poverty cycle**.',
  'Imagine a farming family with very little land. A bad harvest **due to** drought leaves them without enough rice, **so** they borrow money. **Because of** the debt, the oldest daughter leaves school to work. Without education, she will probably earn a low income when she grows up, **therefore** her own children may also grow up poor. Illness can have the same effect: a family member becomes **so** ill **that** the family has to sell its land to pay the hospital.',
  'The good news is that the cycle can be broken. Cambodia has reduced poverty a great deal since the early 2000s; according to the World Bank, the share of people below the national poverty line was about **18 per cent** in 2019/20. Better roads, schools, health centres and jobs in towns have all **led to** higher incomes.',
])}

${figure('poverty-cycle.svg', 'វដ្ដរង្វង់ព្រួញ ៦ ដំណាក់កាល៖ low income → poor food & health care → illness / malnutrition → children leave school → few skills → low-paid work → (ត្រឡប់ទៅ low income); ព្រួញក្រហមចេញពីកណ្ដាលរង្វង់ "BREAK THE CYCLE" ទៅប្រអប់បៃតង៖ education, health care, rural roads, jobs & training', 'រូប១៨.១ វដ្ដភាពក្រីក្រ និងវិធីបំបែកវា')}

## ៣. វេយ្យាករណ៍៖ ពាក្យភ្ជាប់មូលហេតុ–ផល

${forms([
  ['មូលហេតុ + នាម', 'because of / due to + noun', 'Due to the drought, the harvest failed.'],
  ['ផល (ប្រយោគថ្មី)', 'As a result, … / Therefore, …', 'She left school. As a result, she earns very little.'],
  ['ផលក្នុងប្រយោគតែមួយ', '…, so …', 'The harvest failed, so they borrowed money.'],
  ['កម្រិតខ្លាំងនាំឱ្យមានផល', 'so + adj + that …', 'He was so ill that he couldn’t work.'],
  ['កិរិយាសព្ទមូលហេតុ', 'A leads to / causes / results in B', 'Debt often leads to more poverty.'],
])}

### ចំណុចសំខាន់៖ cause ↔ result

${table(
  ['ផ្ដើមពីមូលហេតុ (cause → effect)', 'ផ្ដើមពីផល (effect ← cause)'],
  [
    ['Drought **causes** poor harvests.', 'Poor harvests **are caused by** drought.'],
    ['Education **leads to** better jobs.', 'Better jobs **result from** education.'],
  ],
)}

### ឧទាហរណ៍

${examples([
  ['**Due to** malnutrition, many children are too small for their age.', 'ដោយសារកង្វះអាហារូបត្ថម្ភ កុមារជាច្រើនតូចជាងអាយុពិត។'],
  ['The roads were **so** bad **that** farmers could not sell their vegetables.', 'ផ្លូវអាក្រក់ខ្លាំងណាស់ ដល់ថ្នាក់កសិករមិនអាចលក់បន្លែបាន។'],
  ['New roads have **led to** more trade between villages and towns.', 'ផ្លូវថ្មីបាននាំឱ្យមានពាណិជ្ជកម្មច្រើនរវាងភូមិ និងទីប្រជុំជន។'],
])}
`,
  practice: [
    ['Join with **Due to**: *There was a flood. The rice crop was destroyed.*', '*Due to the flood, the rice crop was destroyed.*'],
    ['Join with **so … that**: *The family was very poor. They couldn’t pay the school fees.*', '*The family was so poor that they couldn’t pay the school fees.*'],
    ['Rewrite with **leads to**: *Because people have no education, they earn low incomes.*', '*Lack of education leads to low incomes.*'],
    ['Explain the poverty cycle in two sentences.', '*Poor families cannot afford food, health care and school, so their children have few skills. As a result, the children also earn low incomes and stay poor.*'],
    ['Name two things that can help break the cycle.', '*Education and health care* (ឬ *rural roads, jobs and training*)'],
  ],
  keyPoints: [
    'because of / due to + noun · As a result, / Therefore, + clause · so + adj + that។',
    'A leads to / causes / results in B · B is caused by / results from A។',
    'Poverty cycle៖ low income → poor health & education → low skills → low income។',
    'Cambodia៖ ភាពក្រីក្រធ្លាក់ចុះច្រើនតាំងពីដើមទសវត្សរ៍ 2000 (≈ 18% in 2019/20, World Bank)។',
  ],
  questions: [
    mc('*___ the drought, the harvest was very poor.*', [['Due to', true], ['Because', false], ['Therefore', false], ['So that', false]], 'due to + noun។'),
    mc('*She left school early. ___, she found it hard to get a good job.*', [['As a result', true], ['Because of', false], ['Due to', false], ['Although', false]], 'result → As a result។'),
    mc('*He was ___ ill ___ he couldn’t work.*', [['so … that', true], ['such … as', false], ['too … that', false], ['very … so', false]], 'so + adj + that។'),
    mc('*Debt often ___ more poverty.*', [['leads to', true], ['results from', false], ['is caused', false], ['due to', false]], 'cause → leads to។'),
    mc('Which is part of the poverty cycle?', [['Children leave school to work, so they have few skills.', true], ['A family wins a scholarship and gets rich.', false], ['Better roads bring more trade.', false], ['Health centres are built.', false]], 'cycle។'),
    mc('Which has helped reduce poverty in Cambodia?', [['better roads, schools and jobs', true], ['more debt', false], ['fewer health centres', false], ['children leaving school', false]], 'ways out។'),
    fillBlank('Complete: *Families who earn less than a minimum amount live below the poverty ___.*', ['line'], 'poverty line។'),
    fillBlank('Complete (one word): *Poor harvests are caused ___ drought.*', ['by'], 'caused by។'),
    trueFalse('Poverty means only a lack of money; it has nothing to do with health or education.', false, 'Poverty includes food, health, education។'),
    match('Match the cause with its effect.', [['drought', 'a poor harvest'], ['debt', 'children leaving school to work'], ['malnutrition', 'weak, sick children'], ['education', 'better-paid jobs']], 'cause → effect។'),
  ],
});

const unit2 = lesson({
  title: 'Poverty (2): Wishes and Solutions — I wish, If only and the Second Conditional',
  slug: 'eng-poverty-wishes-solutions',
  minutes: 45,
  source: SOURCE,
  objectives: [
    'បង្ហាញបំណងប្រាថ្នាអំពីស្ថានភាពបច្ចុប្បន្នដោយប្រើ **I wish / If only + past simple** និង **could**។',
    'ប្រើ **second conditional** (*If + past, would + V*) ដើម្បីស្នើដំណោះស្រាយ។',
    'ពិភាក្សាពីដំណោះស្រាយភាពក្រីក្រ (education, microfinance, health care, rural development)។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['microfinance', 'n.', 'មីក្រូហិរញ្ញវត្ថុ', 'Microfinance lends small amounts to poor families.'],
  ['interest rate', 'n.', 'អត្រាការប្រាក់', 'High interest rates can trap borrowers in debt.'],
  ['irrigation', 'n.', 'ប្រព័ន្ធធារាសាស្ត្រ', 'Irrigation allows two harvests a year.'],
  ['skill', 'n.', 'ជំនាញ', 'Vocational training gives young people useful skills.'],
  ['afford', 'v.', 'មានលទ្ធភាពចំណាយ', 'They can’t afford to send all their children to school.'],
  ['donate', 'v.', 'បរិច្ចាគ', 'People donated rice after the flood.'],
  ['self-sufficient', 'adj.', 'ពឹងលើខ្លួនឯងបាន', 'The project helps villages become self-sufficient.'],
  ['volunteer', 'n./v.', 'អ្នកស្ម័គ្រចិត្ត / ស្ម័គ្រចិត្ត', 'Students volunteered to teach in the village.'],
])}

## ២. អាន៖ បំណងប្រាថ្នារបស់ Srey Mom

${reading('A girl’s wishes (original text)', [
  'Srey Mom is fifteen. She lives with her grandmother in a village in Kampong Speu, while her parents work in a garment factory in Phnom Penh. "**I wish** my parents **lived** at home," she says. "**If only** we **had** more land, they **could** stay here and farm."',
  'Srey Mom wants to be a nurse. "**I wish** I **could** go to the high school in town, but it’s twenty kilometres away and we don’t have a bicycle. **If I had** a bicycle, I **would ride** to school every day."',
  'Last year a local organisation started a small project in her village. It built a well, trained farmers to grow vegetables with drip irrigation and gave bicycles to girls who live far from school. "**If** every village **had** projects like this," says the organiser, "fewer young people **would need** to leave home."',
])}

${figure('ways-out-of-poverty.svg', 'រូបជណ្ដើរឡើងពី "POVERTY" (ខាងក្រោម) ទៅ "A BETTER LIFE" (ខាងលើ) មាន ៥ កាំ៖ (1) clean water & health care, (2) school & vocational skills, (3) irrigation & better farming, (4) roads & markets, (5) fair loans & savings; រូបតំណាងតូចៗសម្រាប់កាំនីមួយៗ (អណ្ដូង សៀវភៅ ដំណក់ទឹក ផ្លូវ កាក់)', 'រូប១៨.២ ជណ្ដើរចេញពីភាពក្រីក្រ')}

## ៣. វេយ្យាករណ៍៖ wish / if only & second conditional

${forms([
  ['បំណងអំពីបច្ចុប្បន្ន (មិនពិត)', 'I wish / If only + S + past simple', 'I wish my parents lived at home.'],
  ['បំណងអំពីសមត្ថភាព', 'I wish + S + could + V', 'I wish I could go to the high school in town.'],
  ['be → were', 'I wish + S + were …', 'I wish the school were nearer.'],
  ['ស្ថានភាពស្រមៃ', 'If + past simple, S + would/could + V', 'If I had a bicycle, I would ride to school.'],
])}

${figure('wish-real-vs-unreal.svg', 'តារាងពីរជួរ៖ REALITY (ពណ៌ប្រផេះ) — "My parents work in the city." / "I don’t have a bicycle." / "The school is far."; ព្រួញទៅ WISH (ពណ៌ខៀវ, ពពកគំនិត) — "I wish my parents lived at home." / "If only I had a bicycle!" / "I wish the school were nearer."; ចំណាំ "present reality → past tense after wish"', 'រូប១៨.៣ ការពិត ↔ បំណងប្រាថ្នា (I wish + past)')}

### កំហុស

- ❌ *I wish I **have** a bicycle.* → ✅ *I wish I **had** a bicycle.*
- ❌ *If I **would have** money, I would help.* → ✅ *If I **had** money, I would help.*

### ឧទាហរណ៍

${examples([
  ['**If** the government **built** more schools in rural areas, more girls **would** finish secondary school.', 'បើរដ្ឋាភិបាលសាងសង់សាលាច្រើនទៀតនៅជនបទ ក្មេងស្រីច្រើនទៀតនឹងបញ្ចប់មធ្យមសិក្សា។'],
  ['**If only** loans **were** cheaper!', 'ប្រាថ្នាថាកម្ចីថោកជាងនេះ!'],
])}
`,
  practice: [
    ['Complete: *I wish I ___ (have) more time to study.*', '*had*'],
    ['Complete: *If only the hospital ___ (be) closer!*', '*were*'],
    ['Complete: *If I ___ (be) the Minister of Education, I ___ (build) more schools.*', '*were … would build*'],
    ['What does Srey Mom wish? Give two wishes.', '*She wishes her parents lived at home and that she could go to the high school in town.*'],
    ['Write a sentence with **If … would** about a solution to poverty.', 'ឧ. *If more young people had vocational skills, they would find better jobs.*'],
  ],
  keyPoints: [
    'I wish / If only + past simple = បំណងប្រាថ្នាអំពីបច្ចុប្បន្ន · I wish … could + V។',
    'Second conditional៖ If + past simple, would/could + V (ស្ថានភាពស្រមៃ)។',
    'ក្រោយ I wish / If ប្រើ *were* សម្រាប់គ្រប់ subject (I were, it were)។',
    'ដំណោះស្រាយ៖ education, health care, irrigation, roads, fair microfinance។',
  ],
  questions: [
    mc('*I wish I ___ a bicycle.*', [['had', true], ['have', false], ['will have', false], ['having', false]], 'wish + past។'),
    mc('*If only the school ___ nearer!*', [['were', true], ['is', false], ['will be', false], ['been', false]], 'If only + were។'),
    mc('*If I had more money, I ___ my family.*', [['would help', true], ['will help', false], ['help', false], ['helped', false]], 'second conditional។'),
    mc('*I wish I ___ go to the high school in town.*', [['could', true], ['can', false], ['will', false], ['would to', false]], 'wish + could។'),
    mc('Why can’t Srey Mom go to the high school?', [['It is twenty kilometres away and she has no bicycle.', true], ['She doesn’t want to study.', false], ['Her grandmother won’t let her.', false], ['The school is closed.', false]], 'distance + no bicycle។'),
    mc('What did the local project NOT do?', [['build a factory', true], ['build a well', false], ['train farmers in drip irrigation', false], ['give bicycles to girls', false]], 'project activities។'),
    fillBlank('Complete (one word): *If every village ___ (have) a project like this, fewer people would leave.*', ['had'], 'If + past simple។'),
    fillBlank('Complete: *Small loans for poor families are called ___.*', ['microfinance', 'microcredit', 'micro-finance'], 'microfinance។'),
    trueFalse('*I wish I have more land* is correct English.', false, 'I wish I had more land។'),
    match('Match the reality with the wish.', [['I don’t have a bicycle.', 'I wish I had a bicycle.'], ['My parents work far away.', 'I wish my parents lived at home.'], ['The school is far.', 'I wish the school were nearer.'], ['I can’t afford books.', 'I wish I could afford books.']], 'wish + past។'),
  ],
});

export const CHAPTER_18 = {
  title: 'Chapter 18: Poverty — ភាពក្រីក្រ',
  description:
    'មូលហេតុ ផលវិបាក និងវដ្ដភាពក្រីក្រ ព្រមទាំងដំណោះស្រាយ · វេយ្យាករណ៍៖ because of / due to / as a result / so … that / lead to, I wish / If only និង second conditional។',
  lessons: [unit1, unit2],
};
