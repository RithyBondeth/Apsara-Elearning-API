// Chapter 9 — Fire (textbook pp. 51–56)
// Units: 1 How fire began · 2 A fire in Battambang · 3 A fire at home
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
  title: 'Fire (1): How Fire Began — must have + V3 and in order to',
  slug: 'eng-fire-how-it-began',
  minutes: 45,
  source: 'Chapter 9, Unit 1 (pp. 51–52)',
  objectives: [
    'និយាយពីគុណសម្បត្តិ និងគុណវិបត្តិរបស់ភ្លើង។',
    'ពន្យល់ «ត្រីកោណភ្លើង» (heat, fuel, oxygen) និងរបៀបពន្លត់ភ្លើង។',
    'ប្រើ **must have + V3** ដើម្បីសន្និដ្ឋានអំពីអតីតកាល ហើយប្រើ **in order to / until / unless**។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['advantage / disadvantage', 'n.', 'គុណសម្បត្តិ / គុណវិបត្តិ', 'Fire has many advantages, but it is also dangerous.'],
  ['by accident / on purpose', 'adv.', 'ដោយចៃដន្យ / ដោយចេតនា', 'Fire was probably discovered by accident.'],
  ['rub', 'v.', 'ត្រដុស', 'They rubbed two dry sticks together.'],
  ['spark', 'n.', 'ផ្កាភ្លើង', 'Suddenly a spark was produced.'],
  ['flame', 'n.', 'អណ្ដាតភ្លើង', 'The spark became a flame.'],
  ['spread', 'v.', 'រាលដាល', 'The fire spread to the next house.'],
  ['achievement', 'n.', 'សមិទ្ធផល', 'Making fire was a great achievement.'],
  ['put out', 'phr. v.', 'ពន្លត់', 'Water can be used to put out a fire.'],
  ['energy', 'n.', 'ថាមពល', 'Fire contains energy.'],
  ['frighten', 'v.', 'បំភ័យ', 'Fire was used to frighten wild animals.'],
])}

## ២. អាន៖ ភ្លើងចាប់ផ្ដើមយ៉ាងម៉េច?

${reading('The first fire (original text)', [
  'Long ago, nobody knew how to make fire. Perhaps the first fire was started by lightning, or perhaps some children, playing with two dry sticks, rubbed them together until — suddenly — a spark jumped out. They **must have been** very surprised!',
  'The spark grew into a flame, and the flame moved and spread. It was hot and bright, like a small sun. People **must have thought** it was magic, or even alive.',
  'It took a long time to learn to control fire. Until people could control it, they couldn’t use it. Once they could, they used it **in order to** cook food, keep warm, make bricks and frighten wild animals. They also discovered that water could be used **to put it out**. Fire became helpful — but it is still dangerous, because nobody can control it completely all the time.',
])}

${figure('fire-triangle.svg', 'ត្រីកោណមានជ្រុងបី៖ HEAT (កម្ដៅ) — sparks, matches, the sun; FUEL (ឥន្ធនៈ) — wood, paper, gas, cloth; OXYGEN (អុកស៊ីសែន) — the air around us; ភ្លើងនៅកណ្ដាល; ខាងក្រោមមានប្រអប់បីបង្ហាញវិធីពន្លត់៖ remove heat → water cools it; remove fuel → move things away; remove oxygen → cover with a blanket / sand', 'រូប៩.១ ត្រីកោណភ្លើង — ដកផ្នែកមួយចេញ ភ្លើងនឹងរលត់')}

## ៣. វេយ្យាករណ៍ ១៖ must have + V3 (ការសន្និដ្ឋានអំពីអតីតកាល)

${forms([
  ['ប្រាកដស្ទើរ ១០០% ថាបានកើតឡើង', 'S + must have + V3', 'They must have been very surprised.'],
  ['ប្រហែលជា (មិនប្រាកដ)', 'S + might / may / could have + V3', 'The first fire might have been started by lightning.'],
  ['ប្រាកដថាមិនបានកើតឡើង', 'S + can’t / couldn’t have + V3', 'They can’t have known what it was.'],
])}

## ៤. វេយ្យាករណ៍ ២៖ in order to, until, unless

${forms([
  ['គោលបំណង', '… must be + V3 + in order to + V', 'Two dry sticks must be rubbed together in order to produce fire.'],
  ['រហូតដល់', 'S + couldn’t + V + until + S + V2', 'Fire couldn’t be used until people learned to control it.'],
  ['លុះត្រាតែ / បើមិន (= if … not)', 'Unless + S + V, S + V', 'Unless water is poured over a fire, it can’t be put out.'],
])}

### ឧទាហរណ៍៖ ប្ដូរទៅប្រើ in order to

${examples([
  ['*Until two dry sticks were rubbed together, fire couldn’t be produced.* → Two dry sticks **had to be rubbed together in order to** produce fire.', ''],
  ['*Until people could control fire, it couldn’t be used.* → People **had to control** fire **in order to** use it.', ''],
  ['*Unless water is poured over a fire, it can’t be put out.* → Water **must be poured** over a fire **in order to** put it out.', ''],
])}

### កំហុស៖ unless + បដិសេធ

**unless** មានន័យ «if … not» រួចហើយ ដូច្នេះកុំដាក់ not ម្ដងទៀត។
- ✘ *Unless you ~~don’t~~ hurry, you’ll be late.* ✔ *Unless you hurry, you’ll be late.*
`,
  practice: [
    ['Rewrite with **must have**: *I’m sure the first people were surprised when they saw fire.*', '*The first people must have been surprised when they saw fire.*'],
    ['Rewrite with **in order to**: *Until people could produce and control fire, they couldn’t cook food.*', '*People had to produce and control fire in order to cook food.*'],
    ['Rewrite with **unless**: *If you don’t remove the fuel, the fire will keep burning.*', '*Unless you remove the fuel, the fire will keep burning.*'],
    ['Name the three sides of the fire triangle.', '*heat, fuel and oxygen*'],
    ['Give two advantages and one disadvantage of fire.', 'ឧទាហរណ៍៖ *Advantages: we can cook food and keep warm. Disadvantage: it can destroy houses and hurt people.*'],
  ],
  keyPoints: [
    'must have + V3 = ប្រាកដថាបានកើតឡើង · might have + V3 = ប្រហែល · can’t have + V3 = មិនអាចទៅរួច។',
    'unless = if … not (កុំដាក់ not ម្ដងទៀត) · until = រហូតដល់។',
    'ត្រីកោណភ្លើង៖ heat + fuel + oxygen — ដកមួយចេញ ភ្លើងរលត់។',
    'spark → flame → fire spreads · put out a fire = ពន្លត់ភ្លើង។',
  ],
  questions: [
    mc('*When people first saw fire, they ___ very surprised.*', [['must have been', true], ['must be', false], ['must have be', false], ['must had been', false]], 'must have + V3 សម្រាប់អតីតកាល។'),
    mc('*Fire was probably first discovered ___ .*', [['by chance', true], ['by scientists', false], ['on purpose with matches', false], ['with a telescope', false]], 'by accident / by chance។'),
    mc('*___ water is poured over a fire, it can’t be put out.*', [['Unless', true], ['Until', false], ['Because', false], ['In order to', false]], 'unless = if not។'),
    mc('*People couldn’t cook food ___ they learned to control fire.*', [['until', true], ['unless', false], ['in order to', false], ['so that', false]], 'until = រហូតដល់។'),
    mc('Which is NOT part of the fire triangle?', [['water', true], ['heat', false], ['fuel', false], ['oxygen', false]], 'water ពន្លត់ភ្លើង មិនមែនជាផ្នែកនៃត្រីកោណ។'),
    mc('Why does covering a small fire with a wet blanket put it out?', [['It stops oxygen from reaching the fire.', true], ['It adds fuel.', false], ['It makes the fire hotter.', false], ['It creates sparks.', false]], 'ដកអុកស៊ីសែន។'),
    fillBlank('Complete: *Water can be used to put ___ a fire.*', ['out'], 'put out = ពន្លត់។'),
    fillBlank('Write two words: *It is possible that lightning started the first fire.* → *The first fire ___ been started by lightning.*', ['might have', 'may have', 'could have'], 'might / may / could have + V3 = ប្រហែលជា (អតីតកាល)។'),
    trueFalse('*Unless you hurry* means *if you don’t hurry*.', true, 'unless = if … not។'),
    match('Match the action with the side of the fire triangle it removes.', [['Pour water on the fire', 'heat'], ['Cover it with sand', 'oxygen'], ['Move the wood away', 'fuel'], ['Close the gas tap', 'fuel (gas)']], 'វិធីពន្លត់ភ្លើង។'),
  ],
});

const unit2 = lesson({
  title: 'Fire (2): A Fire in Battambang — News Reports and not … until',
  slug: 'eng-fire-news-report',
  minutes: 45,
  source: 'Chapter 9, Unit 2 (pp. 53–54)',
  objectives: [
    'ស្ដាប់ និងអានរបាយការណ៍ព័ត៌មាន (news report) ហើយទាញព័ត៌មានសំខាន់ (who, what, where, when, why, how)។',
    'ស្គាល់រចនាសម្ព័ន្ធ «ពីរ៉ាមីតបញ្ច្រាស» (inverted pyramid) នៃអត្ថបទព័ត៌មាន។',
    'ប្រើ **not … until** និង **until** ក្នុងប្រយោគ។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['fire engine', 'n.', 'ឡានពន្លត់អគ្គិភ័យ', 'Three fire engines arrived at the scene.'],
  ['crew', 'n.', 'ក្រុមការងារ', 'The crew pumped water onto the fire.'],
  ['blame (for)', 'v.', 'បន្ទោស', 'People blamed the officer for the delay.'],
  ['location', 'n.', 'ទីតាំង', 'They couldn’t reach the location quickly.'],
  ['destroy', 'v.', 'បំផ្លាញ', 'The fire destroyed twelve houses.'],
  ['punctual', 'adj.', 'ទៀងពេល', 'Some people said the fire engines weren’t punctual.'],
  ['collision', 'n.', 'ការប៉ះទង្គិច', 'The road was so narrow that they risked a collision.'],
  ['delay / delayed', 'n. / adj.', 'ការយឺតយ៉ាវ / យឺត', 'That is why we were delayed.'],
  ['careless', 'adj.', 'ធ្វេសប្រហែស', 'A careless cigarette may have started the fire.'],
])}

## ២. អាន៖ របាយការណ៍ព័ត៌មាន

${reading('Radio news — original example', [
  '**Fire destroys twelve homes in Battambang.** A large fire broke out in a crowded area of Battambang town at about two o’clock this morning and destroyed twelve wooden houses. Nobody was killed, but four people were taken to hospital with burns.',
  'Fire engines **did not arrive until** almost half past two, because the narrow road was blocked by parked motorbikes. The crews **couldn’t** spray water on the fire **until** they had cleared the way. It **wasn’t until** five o’clock that the fire was finally put out.',
  'Some residents blamed the fire service for arriving late. “When we got the call, we went there immediately,” said the senior officer. “But the road was so narrow that we could hardly pass without a collision.” The police do not yet know what started the fire, but they think it may have been a gas cooker. Remember: **protection is better than cure** — keep a bucket of water or sand near your kitchen.',
])}

${figure('news-inverted-pyramid.svg', 'ពីរ៉ាមីតបញ្ច្រាសបីស្រទាប់៖ ស្រទាប់ធំខាងលើ «Headline + first sentence: WHO, WHAT, WHERE, WHEN» (most important); ស្រទាប់កណ្ដាល «Details: HOW and WHY, quotes from witnesses and officials»; ស្រទាប់តូចខាងក្រោម «Background and advice» (least important); ខាងស្ដាំមានឧទាហរណ៍ខ្លីពីរបាយការណ៍អគ្គិភ័យ', 'រូប៩.២ រចនាសម្ព័ន្ធអត្ថបទព័ត៌មាន៖ ព័ត៌មានសំខាន់ជាងគេនៅខាងលើ')}

## ៣. វេយ្យាករណ៍៖ not … until

**not … until** សង្កត់ថាអ្វីមួយកើតឡើង **យឺតជាងការរំពឹង**។

${forms([
  ['រហូតដល់ពេលនោះ មិនទាន់កើត', 'S + did not + V + until + time / clause', 'The fire engines didn’t arrive until half past two.'],
  ['មិនអាច… រហូតដល់', 'S + couldn’t + V + until + S + V2', 'They couldn’t spray water until they had cleared the road.'],
  ['សង្កត់ធ្ងន់ (It was not until)', 'It was not until + time/clause + that + S + V2', 'It wasn’t until five o’clock that the fire was put out.'],
  ['until ជាមួយ affirmative (បន្តរហូតដល់)', 'S + V + until + …', 'The fire continued until early morning.'],
])}

### ឧទាហរណ៍៖ ប្រើពាក្យ continue, destroy, know, reach, stop

${examples([
  ['The fire engines didn’t arrive until the fire **had destroyed** many houses.', ''],
  ['The crew couldn’t spray water until their fire engines **had reached** the location.', ''],
  ['The fire **continued** until early morning.', ''],
  ['The officer didn’t speak to reporters until he was sure that the fire **had stopped**.', ''],
  ['Nobody **knew** who had started the fire until the police finished their investigation.', ''],
])}

### ចំណុចសំខាន់៖ សំណួរ 5W + 1H

ពេលអានព័ត៌មាន សួរ៖ **Who?** (អ្នកណា) **What?** (អ្វី) **Where?** (ឯណា) **When?** (ពេលណា) **Why?** (ហេតុអ្វី) **How?** (យ៉ាងដូចម្ដេច) — ចម្លើយភាគច្រើននៅក្នុងកថាខណ្ឌទីមួយ។
`,
  practice: [
    ['Answer from the report: *When did the fire start and when was it put out?*', '*It started at about two o’clock in the morning and was put out at five o’clock.*'],
    ['Why were the fire engines late?', '*Because the narrow road was blocked by parked motorbikes.*'],
    ['Rewrite with **It wasn’t until … that**: *The fire engines didn’t arrive until 2:30.*', '*It wasn’t until 2:30 that the fire engines arrived.*'],
    ['What does *protection is better than cure* mean?', '*It is better to prevent a problem than to fix it after it happens.*'],
    ['Write the first sentence of a news report about a flood in your province (answer who/what/where/when).', 'ឧទាហរណ៍៖ *Heavy rain flooded more than 200 homes in Prey Veng province on Monday night, but no one was hurt.*'],
  ],
  keyPoints: [
    'not … until = មិនទាន់ … រហូតដល់ (យឺតជាងរំពឹង); It wasn’t until … that … (សង្កត់ធ្ងន់)។',
    'អត្ថបទព័ត៌មាន៖ ព័ត៌មានសំខាន់បំផុត (5W) នៅខាងលើ → ព័ត៌មានលម្អិត → ប្រវត្តិ/ដំបូន្មាន។',
    'fire engine · crew · location · destroy · blame · collision · careless។',
    'Protection is better than cure = ការការពារប្រសើរជាងការព្យាបាល។',
  ],
  questions: [
    mc('*The fire engines ___ arrive until 2:30.*', [['didn’t', true], ['did', false], ['weren’t', false], ['haven’t', false]], 'not … until។'),
    mc('*It wasn’t until five o’clock ___ the fire was put out.*', [['that', true], ['when', false], ['which', false], ['until', false]], 'It wasn’t until … that …'),
    mc('In a news report, the most important information is usually …', [['at the beginning', true], ['at the end', false], ['in the middle only', false], ['not included', false]], 'inverted pyramid។'),
    mc('Why couldn’t the crews reach the fire quickly?', [['The road was narrow and blocked.', true], ['They had no water.', false], ['They were sleeping.', false], ['It was raining heavily.', false]], 'narrow road + parked motorbikes។'),
    mc('*The residents ___ the fire service for the delay.*', [['blamed', true], ['blamed on', false], ['blame to', false], ['were blamed', false]], 'blame someone for something។'),
    mc('*Protection is better than cure* means …', [['It is better to prevent problems before they happen.', true], ['Medicine is better than doctors.', false], ['Fire is better than water.', false], ['You should wait until something breaks.', false]], 'ការការពារប្រសើរជាង។'),
    fillBlank('Complete: *The ___ pumped water onto the burning houses.* (the team working on a fire engine)', ['crew', 'crews'], 'crew = ក្រុមការងារ។'),
    fillBlank('Complete (one word): *The fire continued ___ early morning.*', ['until', 'till'], 'until = រហូតដល់។'),
    trueFalse('According to the report, several people were killed in the fire.', false, 'Nobody was killed។'),
    match('Match the question word with the information from the report.', [['Where?', 'in Battambang town'], ['When?', 'at about two o’clock in the morning'], ['What?', 'twelve houses were destroyed'], ['Why late?', 'the road was blocked']], '5W + 1H។'),
  ],
});

const unit3 = lesson({
  title: 'Fire (3): A Fire at Home — Burns, First Aid and the Modal Passive',
  slug: 'eng-fire-at-home',
  minutes: 45,
  source: 'Chapter 9, Unit 3 (pp. 55–56)',
  objectives: [
    'ពិពណ៌នាគ្រោះថ្នាក់ភ្លើង និងទឹកក្ដៅនៅផ្ទះ ហើយផ្ដល់ការសង្គ្រោះបឋមចំពោះរលាក (burns)។',
    'ប្រើ **must be + V3 / must be kept away from** ដើម្បីនិយាយពីច្បាប់សុវត្ថិភាព។',
    'សួរ និងឆ្លើយ *What must … be kept away from? Why?*',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['burn', 'n./v.', 'របួសរលាក / រលាក', 'He has a bad burn on his arm.'],
  ['dress (a wound)', 'v.', 'រុំរបួស', 'The burn must be dressed immediately.'],
  ['first aid', 'n.', 'ការសង្គ្រោះបឋម', 'Everyone should learn basic first aid.'],
  ['knock over', 'phr. v.', 'ធ្វើឱ្យដួលកំពប់', 'He knocked hot water over himself.'],
  ['look after', 'phr. v.', 'មើលថែ', 'Young children must be looked after carefully.'],
  ['temporary', 'adj.', 'បណ្ដោះអាសន្ន', 'It was only a temporary arrangement.'],
  ['sharp', 'adj.', 'មុត', 'Sharp knives must be kept away from children.'],
  ['sacrifice', 'v.', 'លះបង់', 'Doctors often sacrifice their free time.'],
  ['trust in luck', 'v.', 'ពឹងលើសំណាង', 'We can’t simply trust in luck.'],
])}

## ២. កិច្ចសន្ទនា៖ អគ្គិភ័យនៅផ្ទះ

${dialogue('At the doctor’s door (original dialogue)', [
  ['Mrs Leakhena', 'Doctor, please help! My son has been badly burnt.'],
  ['Dr Rith', 'Let me see. It must be cooled at once. [Holds the boy’s arm under cool running water.] How did it happen?'],
  ['Mrs Leakhena', 'I was cooking when I heard a scream. He had knocked a pot of hot water over himself.'],
  ['Dr Rith', 'How old is he?'],
  ['Mrs Leakhena', 'Four. His cousin was looking after him, but she’s only nine. It was a temporary arrangement — I had to cook for a wedding.'],
  ['Dr Rith', 'Young children must be looked after by an adult. Accidents like this happen all the time; we can’t simply trust in luck. I’ve covered the burn, but he must be taken to hospital tomorrow morning.'],
  ['Mrs Leakhena', 'Thank you so much. I’m sorry to disturb you on a Sunday.'],
  ['Dr Rith', 'That’s all right. Doctors often have to sacrifice their free time.'],
])}

${figure('burn-first-aid.svg', 'ជំហានសង្គ្រោះបឋមបួនដែលមានលេខ និងរូបតំណាង៖ 1 COOL — hold the burn under cool running water for 20 minutes; 2 REMOVE — take off rings, watches or tight clothes near the burn (not clothes stuck to the skin); 3 COVER — cover loosely with a clean cloth or plastic wrap; 4 GET HELP — go to a health centre for large or deep burns, or burns on children; ប្រអប់ពណ៌ក្រហម DON’T — ice, toothpaste, oil, butter, breaking blisters', 'រូប៩.៣ ការសង្គ្រោះបឋមចំពោះរបួសរលាក')}

## ៣. វេយ្យាករណ៍៖ ច្បាប់សុវត្ថិភាពជាមួយ must be + V3

${forms([
  ['ច្បាប់ (passive)', 'S + must be + V3', 'Young children must be looked after carefully.'],
  ['កុំឱ្យជិត', 'S + must be kept away from + noun', 'Young children must be kept away from busy roads.'],
  ['សំណួរ', 'What must + S + be + V3 + from?', 'What must young children be kept away from?'],
  ['បដិសេធ', 'S + must not (mustn’t) be + V3', 'Matches mustn’t be left where children can reach them.'],
])}

### ឧទាហរណ៍៖ សួរ-ឆ្លើយពីគ្រោះថ្នាក់

${table(
  ['Danger', 'Why is it dangerous?'],
  [
    ['busy roads', 'There is a lot of traffic; children may get run over and injured or even killed.'],
    ['hot water', 'It can cause serious burns.'],
    ['sharp knives', 'Children can cut themselves badly.'],
    ['deep water', 'Children can fall in and drown.'],
    ['medicine', 'Children may think it is sweets and be poisoned.'],
    ['the kitchen fire', 'Clothes can catch fire.'],
  ],
)}

${examples([
  ['**Student 1:** *What must young children be kept away from?* **Student 2:** *Busy roads.* **Student 1:** *Why?* **Student 2:** *Because they’re dangerous. There is a lot of traffic, and children may get run over.*', ''],
])}

### ចំណុចសំខាន់៖ ការសង្គ្រោះបឋមពេលរលាក

ចាក់ទឹក **ត្រជាក់ (មិនមែនទឹកកក)** លើកន្លែងរលាកប្រហែល **20 នាទី** · កុំលាប ថ្នាំដុសធ្មេញ ប្រេង ឬប៊ឺ · គ្របដោយក្រណាត់ស្អាត · ទៅមណ្ឌលសុខភាពបើរបួសធំ ជ្រៅ ឬជាកុមារ។
`,
  practice: [
    ['Write a rule with **must be kept away from**: (young children / sharp knives)', '*Young children must be kept away from sharp knives.*'],
    ['Change to the passive: *An adult must look after young children.*', '*Young children must be looked after by an adult.*'],
    ['What should you do first if someone has a burn?', '*Cool it under cool running water for about 20 minutes.*'],
    ['Why shouldn’t you put toothpaste or oil on a burn?', '*Because they keep the heat in and can cause infection; they don’t help the burn heal.*'],
    ['What does *We can’t trust in luck* mean in the dialogue?', '*We can’t just hope that nothing bad will happen — we must take care to prevent accidents.*'],
  ],
  keyPoints: [
    'must be + V3 = ច្បាប់/កាតព្វកិច្ច (passive) · must be kept away from = ត្រូវដាក់ឱ្យឆ្ងាយពី។',
    'សង្គ្រោះបឋមរលាក៖ cool (20 នាទី) → remove → cover → get help។',
    'កុំប្រើទឹកកក ថ្នាំដុសធ្មេញ ប្រេង ឬប៊ឺ។',
    'burn · first aid · dress a wound · knock over · look after · temporary · sacrifice។',
  ],
  questions: [
    mc('*Young children ___ by an adult.*', [['must be looked after', true], ['must look after', false], ['must be look after', false], ['must looked after', false]], 'must be + V3។'),
    mc('*Medicine must be kept away ___ children.*', [['from', true], ['of', false], ['with', false], ['to', false]], 'kept away from។'),
    mc('What is the first thing to do for a small burn?', [['Hold it under cool running water.', true], ['Put toothpaste on it.', false], ['Put ice directly on it.', false], ['Break the blisters.', false]], 'cool the burn។'),
    mc('How long should a burn be cooled with running water?', [['about 20 minutes', true], ['about 10 seconds', false], ['about 2 hours', false], ['it should not be cooled', false]], 'ប្រហែល 20 នាទី។'),
    mc('In the dialogue, how did the boy get burnt?', [['He knocked hot water over himself.', true], ['He touched the fire engine.', false], ['He played with matches.', false], ['He fell into the river.', false]], 'knocked hot water over himself។'),
    mc('*Accidents happen all the time; we can’t simply ___ .*', [['trust in luck', true], ['look after', false], ['knock over', false], ['dress the burn', false]], 'trust in luck។'),
    fillBlank('Complete: *The doctor ___ the burn with a clean bandage.* (covered — past simple of "dress")', ['dressed'], 'dress a wound។'),
    fillBlank('Complete (one word): *Sharp knives must be kept ___ from young children.*', ['away'], 'kept away from។'),
    trueFalse('Putting butter or oil on a burn helps it to heal.', false, 'កុំលាបប៊ឺ ឬប្រេង។'),
    match('Match the danger with the reason.', [['busy roads', 'children may get run over'], ['deep water', 'children can drown'], ['sharp knives', 'children can cut themselves'], ['hot water', 'it can cause serious burns']], 'គ្រោះថ្នាក់នៅផ្ទះ។'),
  ],
});

export const CHAPTER_09 = {
  title: 'Chapter 9: Fire — ភ្លើង',
  description:
    'ប្រភពដើមនៃភ្លើង ត្រីកោណភ្លើង របាយការណ៍ព័ត៌មានអំពីអគ្គិភ័យ និងការសង្គ្រោះបឋមពេលរលាក · វេយ្យាករណ៍៖ must have + V3, in order to/until/unless, not … until និង must be + V3។',
  lessons: [unit1, unit2, unit3],
};
