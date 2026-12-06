// Chapter 5 — Natural Disasters (textbook pp. 27–32)
// Units: 1 Dealing with disasters · 2 Who is responsible? · 3 Friendly relations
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

const unit1 = lesson({
  title: 'Natural Disasters (1): Dealing with Disasters — Time Clauses',
  slug: 'eng-disasters-time-clauses',
  minutes: 45,
  source: 'Chapter 5, Unit 1 (pp. 27–28)',
  objectives: [
    'ស្គាល់ពាក្យអំពីគ្រោះធម្មជាតិ (flood, cyclone, drought, irrigation…)។',
    'ពន្យល់ថាហេតុអ្វីគ្រោះធម្មជាតិដែលកើតជាប្រចាំ (regular) ងាយដោះស្រាយជាងគ្រោះដែលមិនទៀង (irregular)។',
    'ប្រើ **after / before / when** ដើម្បីភ្ជាប់ឃ្លាពេលវេលា (time clauses)។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['natural disaster', 'n.', 'គ្រោះធម្មជាតិ', 'Floods and cyclones are natural disasters.'],
  ['flood', 'n./v.', 'ទឹកជំនន់ / លិចទឹក', 'The flood damaged hundreds of houses.'],
  ['cyclone (typhoon)', 'n.', 'ព្យុះស៊ីក្លូន (ទីហ្វុង)', 'A cyclone brings very strong winds and rain.'],
  ['drought', 'n.', 'គ្រោះរាំងស្ងួត', 'The drought destroyed the rice crop.'],
  ['agriculture', 'n.', 'កសិកម្ម', 'Agriculture is important to Cambodia’s economy.'],
  ['economy', 'n.', 'សេដ្ឋកិច្ច', 'Floods can damage a country’s economy.'],
  ['irrigation / irrigate', 'n. / v.', 'ប្រព័ន្ធធារាសាស្ត្រ / ស្រោចស្រព', 'Farmers irrigate their fields from canals.'],
  ['canal', 'n.', 'ប្រឡាយ', 'Holland has built a complex system of canals.'],
  ['deposit (of soil)', 'n.', 'ដីល្បាប់ (ដែលទឹកនាំមក)', 'Floods leave a deposit of rich soil.'],
  ['regular / irregular', 'adj.', 'ទៀងទាត់ / មិនទៀង', 'Regular floods are easier to deal with.'],
])}

## ២. អាន៖ ការដោះស្រាយគ្រោះធម្មជាតិ

${reading('Living with water (original text)', [
  'Many countries in Asia suffer from floods every year. In Cambodia, the Mekong River and the Tonle Sap Lake rise in the rainy season, and in Bangladesh huge rivers flow down from the Himalayas to the sea.',
  'When a disaster happens **regularly**, people learn to live with it. **After** the rainy season ends, Cambodian farmers plant rice in the rich soil that the flood has left behind. In the Netherlands (Holland), where much of the land lies below sea level, people have built canals, walls and pumps to keep the sea out.',
  'Irregular disasters, such as cyclones, are much harder to control. They come suddenly and are very powerful. **When** a cyclone hits a crowded coast, strong winds blow down houses and trees, and the sea rises up over the land. **Before** people can escape, many lives may be lost.',
])}

${figure('disaster-regular-irregular.svg', 'តារាងពីរជួរដោយមានរូបតំណាង៖ REGULAR (ទៀងទាត់) — seasonal river floods (icon wave), people can plan: canals, irrigation, stilt houses, planting after the flood; IRREGULAR (មិនទៀង) — cyclones, earthquakes, flash floods (icon storm), sudden and powerful, hard to control: warning systems, shelters, emergency aid', 'រូប៥.១ គ្រោះធម្មជាតិទៀងទាត់ ធៀបនឹងមិនទៀង')}

## ៣. វេយ្យាករណ៍៖ ឃ្លាពេលវេលា after / before / when

${forms([
  ['សកម្មភាពទី២ កើតក្រោយ', 'After + S + V, S + V', 'After the flood goes down, farmers plant rice.'],
  ['សកម្មភាពទី២ កើតមុន', 'Before + S + V, S + V', 'Before the Dutch built their canals, Holland was often flooded.'],
  ['ពេលដូចគ្នា / ភ្លាមៗ', 'When + S + V, S + V', 'When countries are hit by cyclones, people lose their homes.'],
  ['ឃ្លាពេលវេលានៅខាងក្រោយ (គ្មាន comma)', 'S + V + after/before/when + S + V', 'Farmers plant rice after the flood goes down.'],
])}

### ចំណុចសំខាន់៖ comma

បើឃ្លា **after/before/when** នៅ **មុខ** ប្រយោគ ត្រូវដាក់ comma (,) ចន្លោះឃ្លាទាំងពីរ។ បើវានៅ **ក្រោយ** មិនចាំបាច់ដាក់ comma ទេ។

### ឧទាហរណ៍

${examples([
  ['**When** natural disasters are regular, they are easier to deal with.', ''],
  ['**After** trees have been cut down in Nepal, the topsoil is washed down the rivers to Bangladesh.', ''],
  ['**After** a flood, there is a fresh deposit of rich soil on the land.', 'after + noun ក៏បាន'],
])}

### កំហុស៖ will ក្នុងឃ្លាពេលវេលា

- ✘ *When the flood ~~will come~~, we will move to higher ground.*
- ✔ *When the flood **comes**, we will move to higher ground.*
`,
  practice: [
    ['Fill in **after, before** or **when**: (a) ___ the Dutch built their canals, Holland was often flooded. (b) ___ countries are hit by cyclones, people lose their homes.', '(a) Before (b) When'],
    ['Why are regular disasters easier to deal with?', '*Because people know they will come, so they can prepare — for example by building canals or irrigation systems.*'],
    ['How can a flood help agriculture?', '*It leaves a fresh deposit of rich soil, and the water can be used for irrigation.*'],
    ['Correct: *When the rain will stop, we will go home.*', '*When the rain **stops**, we will go home.*'],
    ['Write one sentence about the rainy season in your area with **after**.', 'ឧទាហរណ៍៖ *After the rainy season starts, my parents prepare the rice fields.*'],
  ],
  keyPoints: [
    'flood · cyclone · drought · irrigation · canal · agriculture · economy។',
    'Regular disasters = ងាយត្រៀម · irregular disasters (cyclones) = ខ្លាំង និងពិបាកគ្រប់គ្រង។',
    'after / before / when + S + V — ឃ្លានៅមុខ → មាន comma។',
    'ក្នុងឃ្លាពេលវេលាអំពីអនាគត ប្រើ present simple មិនមែន will។',
  ],
  questions: [
    mc('*___ the Dutch built their canals, Holland was often flooded.*', [['Before', true], ['After', false], ['Since', false], ['Until then', false]], 'Holland លិចទឹក **មុន** ពេលសាងសង់ប្រឡាយ។'),
    mc('*___ a cyclone hits the coast, many trees are blown down.*', [['When', true], ['Before', false], ['Since', false], ['Although', false]], 'ពេលដូចគ្នា → when។'),
    mc('*After the water ___ down, the farmers will plant rice.*', [['goes', true], ['will go', false], ['went', false], ['going', false]], 'time clause អនាគត → present simple។'),
    mc('Which disaster is usually **irregular**?', [['a cyclone', true], ['the yearly Mekong flood', false], ['the rainy season', false], ['the dry season', false]], 'cyclone មកភ្លាមៗ និងមិនទៀង។'),
    mc('A long period without rain is a …', [['drought', true], ['flood', false], ['cyclone', false], ['canal', false]], 'drought = គ្រោះរាំងស្ងួត។'),
    mc('According to the text, how has Holland protected itself?', [['It has built canals, walls and pumps.', true], ['It has moved all its people to the mountains.', false], ['It has stopped farming.', false], ['It has planted rice everywhere.', false]], 'canals, walls and pumps។'),
    fillBlank('Complete: *Farmers ___ their fields with water from the canals.* (bring water to)', ['irrigate'], 'irrigate = ស្រោចស្រព។'),
    fillBlank('Complete: *Agriculture is very important to most countries’ ___ .* (money, trade and jobs)', ['economy', 'economies'], 'economy = សេដ្ឋកិច្ច។'),
    trueFalse('A flood can bring some benefits, such as rich soil for farming.', true, 'deposit of rich soil។'),
    match('Match the word and the meaning.', [['canal', 'a man-made waterway'], ['cyclone', 'a very strong storm with rain and wind'], ['irrigation', 'bringing water to fields'], ['deposit', 'soil left behind by water']], 'ពាក្យថ្មី។'),
  ],
});

const unit2 = lesson({
  title: 'Natural Disasters (2): Who Is Responsible? — must be + Past Participle',
  slug: 'eng-disasters-must-be-passive',
  minutes: 45,
  source: 'Chapter 5, Unit 2 (pp. 29–30)',
  objectives: [
    'ពន្យល់ពីរបៀបដែលការកាប់ព្រៃនៅតំបន់ខ្ពង់រាប (ឧ. នេប៉ាល់) អាចបណ្ដាលឱ្យមានទឹកជំនន់នៅតំបន់ទាប (ឧ. បង់ក្លាដែស)។',
    'បែងចែក **natural disaster** និង **man-made disaster**។',
    'ប្រើ **modal passive** (must be / should be / can be + V3) ជាមួយ **if** ដើម្បីបង្ហាញលក្ខខណ្ឌ និងតម្រូវការ។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['man-made', 'adj.', 'ដែលមនុស្សបង្កើត', 'Some disasters are actually man-made.'],
  ['forest / forestry', 'n.', 'ព្រៃឈើ / ការគ្រប់គ្រងព្រៃឈើ', 'Farmers need to learn more about forestry.'],
  ['cut down', 'phr. v.', 'កាប់រំលំ', 'Trees have been cut down on the hills.'],
  ['topsoil', 'n.', 'ដីស្រទាប់លើ (ដីល្អ)', 'Without trees, the topsoil is washed away.'],
  ['wash away / down', 'phr. v.', 'ហូរកួច / នាំទៅតាមទឹក', 'Heavy rain washes the soil down the rivers.'],
  ['threaten', 'v.', 'គំរាមកំហែង', 'Floods threaten the farms in Bangladesh.'],
  ['environment', 'n.', 'បរិស្ថាន', 'Our environment must be respected.'],
  ['responsible (for)', 'adj.', 'ទទួលខុសត្រូវ', 'Who is responsible for the floods?'],
  ['survive', 'v.', 'រស់រានមានជីវិត', 'Poor farmers need wood to survive.'],
])}

## ២. អាន៖ អ្នកណាទទួលខុសត្រូវ?

${reading('From the hills to the sea (original text)', [
  'Several big rivers start in the mountains of **Nepal** and flow through India into **Bangladesh**. In Nepal, many poor farmers cut down trees for firewood and to make new fields. They do not want to damage the environment — they simply need wood and land to survive.',
  'But when the trees have gone, nothing holds the soil. Heavy rain **washes the topsoil** into the rivers, the river beds fill up with mud, and the water rises more quickly. Farther down, in Bangladesh, the rivers overflow and the floods become worse. So a disaster which people call “natural” is partly **man-made**.',
  'Who is responsible? Not only the farmers. They need **education** about forestry and **other ways to earn a living**. The problem can only be solved if the whole of society — and neighbouring countries — work together.',
])}

${figure('deforestation-flood-chain.svg', 'ផែនទីគ្រោងសាមញ្ញ៖ Nepal នៅខាងលើ (ភ្នំ) India នៅកណ្ដាល Bangladesh នៅខាងក្រោមជាប់ឈូងសមុទ្រ Bengal; ទន្លេ Ganges និងដៃទន្លេហូរពីនេប៉ាល់ទៅបង់ក្លាដែស; ខាងស្ដាំមានខ្សែសង្វាក់មូលហេតុ-ផល ៥ ប្រអប់៖ trees cut down in Nepal → no roots to hold the soil → rain washes topsoil into rivers → river beds fill with mud, water rises faster → worse floods in Bangladesh', 'រូប៥.២ ពីការកាប់ព្រៃនៅនេប៉ាល់ ដល់ទឹកជំនន់នៅបង់ក្លាដែស (ផែនទីគ្រោង)')}

## ៣. វេយ្យាករណ៍៖ Modal passive — must be + V3

នៅពេលយើងចង់និយាយថា **អ្វីមួយត្រូវតែត្រូវគេធ្វើ** (មិនសំខាន់ថាអ្នកណាធ្វើ) យើងប្រើ **modal + be + past participle**។

${forms([
  ['កាតព្វកិច្ច (passive)', 'S + must be + V3', 'Our environment must be respected.'],
  ['ដំបូន្មាន (passive)', 'S + should / ought to be + V3', 'Farmers should be given education.'],
  ['លទ្ធភាព (passive)', 'S + can / could be + V3', 'The problem can be solved.'],
  ['ជាមួយ if', 'S + must be + V3 + if + S + V', 'Our environment must be respected if we want to avoid man-made disasters.'],
])}

${figure('modal-passive.svg', 'ប្រអប់រូបមន្ត៖ Subject + modal (must / should / can / will) + be + past participle; ឧទាហរណ៍ពណ៌៖ «The forests | must | be | protected»; ប្រៀបធៀប active «People must protect the forests» → passive «The forests must be protected (by people)»', 'រូប៥.៣ រូបមន្ត modal passive')}

### ឧទាហរណ៍៖ ពីតម្រុយទៅប្រយោគ

${examples([
  ['(we / want / solve / complex problem / variety / possible solutions / explored) → *If we want to solve a complex problem, a variety of possible solutions **must be explored**.*', ''],
  ['(farmers / given / education / want them / know more about the situation) → *Farmers **must be given** education if we want them to know more about the situation.*', ''],
  ['(problems caused by man-made disasters / shared / everyone / want / solve them) → *Problems caused by man-made disasters **must be shared** by everyone if we want to solve them.*', ''],
])}

### កំហុស៖ ភ្លេច be

- ✘ *The forest must ~~protected~~.* ✔ *The forest must **be** protected.*
- ✘ *The forest must be ~~protect~~.* ✔ *… must be **protected**.* (V3)
`,
  practice: [
    ['Change to the passive: *People must respect the environment.*', '*The environment must be respected (by people).*'],
    ['Make a sentence with **must be** and **if**: (our lives / changed / environment / changed)', '*Our lives must be changed if the environment is to be changed.* (ឬ *Our way of life must be changed if we want to change the environment.*)'],
    ['Why do farmers in Nepal cut down trees?', '*Because they are poor and need firewood and land to survive.*'],
    ['Explain why the floods in Bangladesh are partly man-made.', '*Because trees are cut down upstream; without trees the soil is washed into the rivers, so the water rises faster and the floods are worse.*'],
    ['What two things do the farmers need, according to the text?', '*Education about forestry, and other ways to earn a living.*'],
  ],
  keyPoints: [
    'Modal passive = modal + **be** + V3 (must be done, should be given, can be solved)។',
    'ការកាប់ព្រៃ → ដីហូរកួច → ទន្លេរាក់ → ទឹកជំនន់កាន់តែធ្ងន់។',
    'Man-made disaster = គ្រោះដែលបណ្ដាលពីសកម្មភាពមនុស្ស។',
    'ដំណោះស្រាយ៖ ការអប់រំ ការងារជំនួស និងសហប្រតិបត្តិការរបស់សង្គមទាំងមូល។',
  ],
  questions: [
    mc('*Our environment must ___ if we want to avoid man-made disasters.*', [['be respected', true], ['respected', false], ['be respect', false], ['respecting', false]], 'must + be + V3។'),
    mc('Passive of *We should give the farmers education*:', [['The farmers should be given education.', true], ['The farmers should give education.', false], ['The farmers should been given education.', false], ['The farmers should be give education.', false]], 'should + be + V3។'),
    mc('*This problem ___ by one country alone.*', [['cannot be solved', true], ['cannot solved', false], ['cannot be solve', false], ['not can be solved', false]], 'cannot + be + V3។'),
    mc('Why does the soil wash away after the trees are cut down?', [['There are no roots to hold it.', true], ['The trees were too big.', false], ['The farmers carry it to the river.', false], ['It never rains in Nepal.', false]], 'ឫសឈើកាន់ដី។'),
    mc('A disaster that is caused by people is …', [['man-made', true], ['regular', false], ['natural', false], ['irregular', false]], 'man-made។'),
    mc('According to the text, who is responsible for the problem?', [['the whole of society, not only the farmers', true], ['only the farmers in Nepal', false], ['only the people of Bangladesh', false], ['nobody', false]], 'The whole of society។'),
    fillBlank('Complete with the past participle: *A lot of trees have been ___ down in the hills.* (cut)', ['cut'], 'cut – cut – cut។'),
    fillBlank('Complete (one word): *The environment must ___ protected.*', ['be'], 'modal passive ត្រូវមាន be។'),
    trueFalse('The Nepalese farmers want to damage the environment.', false, 'ពួកគេត្រូវការឈើ និងដីដើម្បីរស់ មិនមែនចង់បំផ្លាញទេ។'),
    match('Put the chain of cause and effect in order: match each step with the next one.', [['Trees are cut down.', 'Nothing holds the soil.'], ['Nothing holds the soil.', 'Rain washes topsoil into rivers.'], ['Rain washes topsoil into rivers.', 'River beds fill with mud.'], ['River beds fill with mud.', 'Floods become worse downstream.']], 'ខ្សែសង្វាក់មូលហេតុ-ផល។'),
  ],
});

const unit3 = lesson({
  title: 'Natural Disasters (3): Friendly Relations — the Future Perfect Passive',
  slug: 'eng-disasters-friendly-relations',
  minutes: 45,
  source: 'Chapter 5, Unit 3 (pp. 31–32)',
  objectives: [
    'ពិភាក្សាពីសារៈសំខាន់នៃសហប្រតិបត្តិការអន្តរជាតិ និងជំនួយ (aid) ពេលមានគ្រោះមហន្តរាយ។',
    'បង្កើតសំណួរ Why / What / Who ពីចម្លើយដែលផ្ដល់ឱ្យ។',
    'ប្រើ **future perfect passive** (will have been + V3) ជាមួយ **by the time**។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['aid', 'n.', 'ជំនួយ', 'The country received aid from richer countries.'],
  ['international', 'adj.', 'អន្តរជាតិ', 'International cooperation is necessary.'],
  ['relations', 'n. (pl.)', 'ទំនាក់ទំនង', 'Friendly relations between countries must be established.'],
  ['establish', 'v.', 'បង្កើត / ចងទំនាក់ទំនង', 'The two countries established a joint committee.'],
  ['depend on', 'v.', 'ពឹងផ្អែកលើ', 'All countries depend on each other.'],
  ['enemy', 'n.', 'សត្រូវ', 'Some governments see other countries as enemies.'],
  ['defeat', 'n./v.', 'ការបរាជ័យ / យកឈ្នះ', 'They think being friendly is a kind of defeat.'],
  ['fair', 'adj.', 'យុត្តិធម៌', 'It isn’t fair that poor farmers suffer the most.'],
  ['realize', 'v.', 'ដឹងច្បាស់ / យល់', 'People have realized that we need cooperation.'],
])}

## ២. កិច្ចសន្ទនា៖ ទំនាក់ទំនងល្អ

${dialogue('A class discussion (original dialogue)', [
  ['Teacher', 'Yesterday we saw that some disasters are partly man-made. So who is responsible for them?'],
  ['Rathana', 'The whole society. The farmers can’t solve it alone, because they don’t have the knowledge or the money.'],
  ['Teacher', 'And what about the farmers downstream, whose fields are flooded?'],
  ['Bora', 'They need help from their government — for example, houses that can float or stand on high stilts.'],
  ['Rathana', 'But the water comes from the country upstream. Isn’t that its responsibility too?'],
  ['Teacher', 'Yes, but if both countries are poor, how can one pay for the other? That’s why **international cooperation** matters. When Mozambique, a poor country in southern Africa, suffered terrible floods in 2000, it received aid from richer countries.'],
  ['Kim Seng', 'Some governments think that asking for help is a kind of defeat.'],
  ['Teacher', 'Perhaps. But **by the time** the need for cooperation **has been fully realized**, attitudes **will have been changed**.'],
])}

${figure('cooperation-web.svg', 'បណ្ដាញទំនាក់ទំនង៖ រង្វង់កណ្ដាល «A shared river» ភ្ជាប់ទៅ «upstream country: protect forests, share water data», «downstream country: flood warnings, safe houses», «richer countries and international organisations: aid, training, technology», «local people: education, new jobs»; ព្រួញពីរទិសបង្ហាញថាគ្រប់គ្នាពឹងផ្អែកលើគ្នា', 'រូប៥.៤ ហេតុអ្វីបញ្ហាទន្លេរួមត្រូវការសហប្រតិបត្តិការ')}

## ៣. វេយ្យាករណ៍៖ Future perfect passive

${forms([
  ['active', 'S + will have + V3 + O', 'By then, people will have planted the trees.'],
  ['passive', 'O + will have been + V3', 'By then, the trees will have been planted.'],
  ['ជាមួយ by the time', 'By the time + S + V(present), O + will have been + V3', 'By the time the trees have grown, a lot of topsoil will have been lost.'],
])}

### ឧទាហរណ៍

${examples([
  ['By the time aid **is received**, many forests **will have been cut** down.', ''],
  ['By the time the problems in Nepal **are solved**, many farms in Bangladesh **will have been destroyed** by floods.', ''],
  ['By the time the trees **have been planted**, the farmers **will have learned** a lot about forestry.', 'active + passive ក្នុងប្រយោគតែមួយ'],
])}

### ចំណុចសំខាន់៖ ពីចម្លើយទៅសំណួរ

ពេលហាត់បង្កើតសំណួរ សូមមើល **ផ្នែកដែលជាចម្លើយ** ហើយជ្រើស question word៖ *Because …* → **Why**; *a country in Africa* → **What / Where**; *Neither* → **Do / Does … ?**
- *Because the floods that destroy their farms come from Nepal.* → *Why did Mr Neak say the farmers in Bangladesh must be helped?*
- *It is a country in southern Africa.* → *What is Mozambique?*
`,
  practice: [
    ['Change to the passive: *By 2030, people will have planted a million trees.*', '*By 2030, a million trees will have been planted.*'],
    ['Complete: *By the time the need for cooperation is realized, our attitudes ___ (change).*', '*will have changed* (ឬ passive *will have been changed*)។'],
    ['Write the question for this answer: *Because all countries depend on each other.*', '*Why must all countries help each other?*'],
    ['Why can’t a poor country easily give aid to its neighbour?', '*Because it doesn’t have enough money to help even its own people.*'],
    ['Do you think asking for help is a defeat? Give your opinion in two sentences.', 'ឧទាហរណ៍៖ *No, I don’t. Every country needs help sometimes, and accepting aid can save many lives.*'],
  ],
  keyPoints: [
    'Future perfect passive = will have **been** + V3។',
    'By the time + present simple/present perfect, … will have (been) + V3។',
    'aid · international cooperation · relations · depend on each other · establish។',
    'ពីចម្លើយទៅសំណួរ៖ Because → Why; ព័ត៌មានពីវត្ថុ → What; មនុស្ស → Who។',
  ],
  questions: [
    mc('*By the time help arrives, many farms ___ by the floods.*', [['will have been destroyed', true], ['will have destroyed', false], ['will be destroy', false], ['have been destroying', false]], 'future perfect passive។'),
    mc('Passive of *By June they will have built the bridge*:', [['By June the bridge will have been built.', true], ['By June the bridge will been built.', false], ['By June the bridge will have built.', false], ['By June the bridge has been built.', false]], 'will have been + V3។'),
    mc('Choose the question for the answer *Because they are too poor.*', [['Why can’t they help Bangladesh?', true], ['Who can help Bangladesh?', false], ['Where is Bangladesh?', false], ['What is Bangladesh?', false]], 'Because → Why។'),
    mc('In the dialogue, what did Mozambique receive after its floods in 2000?', [['aid from richer countries', true], ['a new river', false], ['nothing at all', false], ['soldiers from Nepal', false]], 'ជំនួយពីប្រទេសមាន។'),
    mc('*All countries, rich and poor, depend ___ each other.*', [['on', true], ['in', false], ['at', false], ['with', false]], 'depend on។'),
    mc('Which word is the opposite of *friend* in international relations?', [['enemy', true], ['aid', false], ['partner', false], ['neighbour', false]], 'enemy = សត្រូវ។'),
    fillBlank('Complete (one word): *By next year, a lot of trees will have ___ planted.*', ['been'], 'will have been + V3។'),
    fillBlank('Complete: *Friendly relations between countries must be ___ .* (set up)', ['established'], 'establish = បង្កើត។'),
    trueFalse('In a *by the time* clause about the future, we use *will*.', false, 'ប្រើ present simple / present perfect។'),
    match('Match each answer with the best question word.', [['Because the floods come from Nepal.', 'Why'], ['A country in southern Africa.', 'What'], ['Rathana and Bora.', 'Who'], ['In the Himalayas.', 'Where']], 'ជ្រើស question word តាមចម្លើយ។'),
  ],
});

export const CHAPTER_05 = {
  title: 'Chapter 5: Natural Disasters — គ្រោះធម្មជាតិ',
  description:
    'គ្រោះធម្មជាតិទៀងទាត់ និងមិនទៀង ការកាប់ព្រៃ និងទឹកជំនន់ និងសហប្រតិបត្តិការអន្តរជាតិ · វេយ្យាករណ៍៖ after/before/when, modal passive (must be + V3) និង future perfect passive។',
  lessons: [unit1, unit2, unit3],
};
