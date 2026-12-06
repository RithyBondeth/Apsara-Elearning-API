// Chapter 8 — After The Nightmare (textbook pp. 45–50)
// Units: 1 Learning from the past · 2 The way of peace · 3 The past in the present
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
  title: 'After the Nightmare (1): Learning from the Past — If I were you …',
  slug: 'eng-nightmare-if-i-were',
  minutes: 45,
  source: 'Chapter 8, Unit 1 (pp. 45–46)',
  objectives: [
    'និយាយអំពីរបប Khmer Rouge (1975–1979) ជាភាសាអង់គ្លេសដោយការពិត និងការគោរពចំពោះជនរងគ្រោះ។',
    'ពន្យល់ហេតុអ្វីការរៀនពីអតីតកាលសំខាន់ដើម្បីការពារកុំឱ្យវាកើតឡើងម្ដងទៀត។',
    'ប្រើ **second conditional** (If + past, would + V) និង **If I were you …** ដើម្បីស្រមៃ និងផ្ដល់ដំបូន្មាន។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['nightmare', 'n.', 'សុបិនអាក្រក់ / ស្ថានភាពដ៏គួរឱ្យភ័យខ្លាច', 'For Cambodians, 1975–1979 was a nightmare.'],
  ['regime', 'n.', 'របប', 'Millions suffered under the Khmer Rouge regime.'],
  ['genocide', 'n.', 'អំពើប្រល័យពូជសាសន៍', 'The court found leaders guilty of genocide.'],
  ['ancestor', 'n.', 'ដូនតា', 'People go to the pagoda to pay respect to their ancestors.'],
  ['border camp', 'n.', 'ជំរំតាមព្រំដែន', 'Many refugees lived in border camps.'],
  ['bear (bore, borne)', 'v.', 'ទ្រាំ', 'Some stories are very hard to bear.'],
  ['creep up on', 'phr. v.', 'លបលូនចូលជិត', 'If we close our eyes, danger may creep up on us.'],
  ['turn upside down', 'phr. v.', 'ផ្លាស់ប្ដូរទាំងស្រុង / ក្រឡាប់ចាក់', 'The regime turned the country upside down.'],
])}

## ២. កិច្ចសន្ទនា៖ រៀនពីអតីតកាល

${dialogue('At Pchum Ben (original dialogue)', [
  ['Emma', 'Why is everyone going to the pagoda today, Vannak?'],
  ['Vannak', 'It’s Pchum Ben. We pay our respects to our ancestors. I especially remember my grandparents. They died during the Khmer Rouge regime.'],
  ['Emma', 'I’m so sorry. I read about that time when I worked with an aid group near the border.'],
  ['Vannak', 'From 1975 to 1979 the whole country was turned upside down. Cities were emptied, schools and pagodas were closed, and around two million people died.'],
  ['Emma', 'Some of the stories are so hard to bear. **If I were you, I would** try to forget.'],
  ['Vannak', 'No — I want to remember. If we close our eyes, a dangerous animal can creep up on us. We must know the past in order to learn from it.'],
])}

${figure('khmer-rouge-timeline.svg', 'បន្ទាត់ពេលវេលា៖ 17 April 1975 — Khmer Rouge take Phnom Penh; 1975–1979 (ផ្នែកពណ៌ក្រហមងងឹត) — cities emptied, schools and pagodas closed, around 2 million deaths; 7 January 1979 — the regime falls; 1980 — Tuol Sleng becomes a genocide museum; 1991 — Paris Peace Agreements; 1993 — UN-organised elections; 2006–2022 — Khmer Rouge Tribunal (ECCC) tries senior leaders', 'រូប៨.១ ពីរបប Khmer Rouge ទៅកាន់សន្តិភាព (ព្រឹត្តិការណ៍សំខាន់ៗ)')}

## ៣. វេយ្យាករណ៍៖ Second conditional

**Second conditional** ប្រើនិយាយពីស្ថានភាព **មិនពិត ឬមិនទំនង** នៅពេលបច្ចុប្បន្ន/អនាគត។ **If I were you** គឺជាវិធីផ្ដល់ដំបូន្មាន។

${forms([
  ['ស្ថានភាពស្រមៃ (មិនពិតឥឡូវ)', 'If + S + V2 (past), S + would + V', 'If I had wings, I would fly home.'],
  ['ផ្ដល់ដំបូន្មាន', 'If I were you, I would (not) + V', 'If I were you, I would talk to your teacher.'],
  ['were សម្រាប់ប្រធានទាំងអស់ (ផ្លូវការ)', 'If he / she / it were …', 'If she were here, she would help us.'],
  ['would rather ក្នុងការស្រមៃ', 'If I were …, I would rather + V', 'If I were them, I would rather be a politician.'],
])}

${figure('conditionals-compare.svg', 'តារាងបីជួរ៖ FIRST «real future» If it rains, I will stay home; SECOND «unreal present/future» If I were rich, I would build a school; THIRD «unreal past» If I had studied, I would have passed; ជួរនីមួយៗមានរូបតំណាងតូច (ពពកភ្លៀង ប្រាក់ សៀវភៅ) និងព្រួញលើបន្ទាត់ពេលវេលា (future / now / past)', 'រូប៨.២ ប្រៀបធៀប conditional ទាំងបី')}

### ឧទាហរណ៍

${examples([
  ['Sokha and Dara are journalists, but **if I were** them, **I would rather be** a politician.', ''],
  ['Dara works in an office in Phnom Penh, but **if I were** him, **I would rather** work in Kampot.', ''],
  ['Some people ignore the past, but **if I were** them, **I would rather** know as much as possible about it.', ''],
])}

### កំហុស៖ would ក្នុងឃ្លា if

- ✘ *If I ~~would be~~ you, I would study harder.*
- ✔ *If I **were** you, I **would** study harder.* — would នៅក្នុង **ឃ្លាលទ្ធផល** តែប៉ុណ្ណោះ។
`,
  practice: [
    ['Complete: *Susan likes classical music, but if I ___ her, I ___ rather listen to pop music.*', '*were … would*'],
    ['Give advice with **If I were you**: *“I don’t understand this lesson.”*', '*If I were you, I would ask the teacher to explain it again.*'],
    ['Why does Vannak not want to forget the past?', '*Because he believes we must know the past in order to learn from it and stop it from happening again.*'],
    ['What does *turned upside down* mean in the dialogue?', '*Completely changed in a terrible way — normal life was destroyed.*'],
    ['Write one second-conditional sentence about what you would do if you were the Minister of Education.', 'ឧទាហរណ៍៖ *If I were the Minister of Education, I would build more libraries in rural schools.*'],
  ],
  keyPoints: [
    'Second conditional៖ If + past simple, would + V — ស្ថានភាពមិនពិតបច្ចុប្បន្ន/អនាគត។',
    'If I were you, I would … = ដំបូន្មាន។ ប្រើ **were** សម្រាប់ I/he/she/it ក្នុងភាសាផ្លូវការ។',
    'កុំដាក់ would ក្នុងឃ្លា if។',
    'Khmer Rouge regime៖ 17 April 1975 – 7 January 1979; ការចងចាំជួយការពារកុំឱ្យប្រវត្តិសាស្ត្រកើតឡើងម្ដងទៀត។',
  ],
  questions: [
    mc('*If I ___ you, I would ask for help.*', [['were', true], ['am', false], ['would be', false], ['have been', false]], 'If I were you។'),
    mc('*If she had more time, she ___ volunteer at the museum.*', [['would', true], ['will', false], ['has', false], ['had', false]], 'second conditional៖ would + V។'),
    mc('Which sentence is correct?', [['If I were rich, I would build a school.', true], ['If I would be rich, I would build a school.', false], ['If I am rich, I would build a school.', false], ['If I were rich, I will build a school.', false]], 'If + past, would + V។'),
    mc('When did the Khmer Rouge regime end?', [['7 January 1979', true], ['17 April 1975', false], ['1993', false], ['2006', false]], 'the regime fell on 7 January 1979។'),
    mc('Why do people go to the pagoda at Pchum Ben?', [['to pay respect to their ancestors', true], ['to buy new clothes', false], ['to vote in an election', false], ['to celebrate the New Year', false]], 'Pchum Ben = បុណ្យភ្ជុំបិណ្ឌ។'),
    mc('*If we close our eyes, a dangerous animal may creep up on us.* This means …', [['If we ignore the past, the same danger can return.', true], ['We should sleep less.', false], ['Animals are dangerous at night.', false], ['We should keep our eyes closed.', false]], 'ការប្រៀបធៀប (metaphor)។'),
    fillBlank('Complete: *If I ___ you, I would rather work in the countryside.*', ['were'], 'If I were you។'),
    fillBlank('Complete: *The regime turned the country upside ___ .*', ['down'], 'turn upside down។'),
    trueFalse('The second conditional talks about unreal or unlikely situations in the present or future.', true, 'ជាការស្រមៃ។'),
    match('Match the condition to the type.', [['If it rains, I will stay home.', 'first conditional'], ['If I were rich, I would travel.', 'second conditional'], ['If I had studied, I would have passed.', 'third conditional'], ['If you heat ice, it melts.', 'zero conditional']], 'ប្រភេទ conditionals។'),
  ],
});

const unit2 = lesson({
  title: 'After the Nightmare (2): The Way of Peace — would rather … than',
  slug: 'eng-nightmare-way-of-peace',
  minutes: 40,
  source: 'Chapter 8, Unit 2 (pp. 47–48)',
  objectives: [
    'និយាយអំពីការដើរដង្ហែសន្តិភាព (peace marches) និងការគ្រប់គ្រងកំហឹង។',
    'ប្រើ **would rather + V + than + V** ដើម្បីបង្ហាញជម្រើស ឬចំណូលចិត្ត។',
    'ពិភាក្សា និងបញ្ចេញមតិអំពីសន្តិភាពក្នុងចិត្ត និងសន្តិភាពក្នុងសង្គម។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['peace / peaceful', 'n. / adj.', 'សន្តិភាព / ប្រកបដោយសន្តិភាព', 'The march was long but peaceful.'],
  ['march', 'n./v.', 'ការដើរដង្ហែ / ដើរដង្ហែ', 'Monks led peace marches across Cambodia.'],
  ['violence / violent', 'n. / adj.', 'អំពើហិង្សា / ហិង្សា', 'We must stop violence in society.'],
  ['control oneself', 'v.', 'ទប់ចិត្តខ្លួនឯង', 'When people are angry, they can’t always control themselves.'],
  ['threaten', 'v.', 'គំរាម', 'Never threaten anybody with violence.'],
  ['crisis', 'n.', 'វិបត្តិ', 'Our country has been through a crisis.'],
  ['recover', 'v.', 'ងើបឡើងវិញ', 'Now we have the opportunity to recover.'],
  ['positive', 'adj.', 'វិជ្ជមាន', 'We should be positive about the future.'],
])}

## ២. អាន៖ ផ្លូវនៃសន្តិភាព

${reading('Walking for peace (original text)', [
  'In 1992, a Cambodian monk named **Maha Ghosananda** led the first **Dhammayietra**, a peace walk from the Thai border to Phnom Penh. Hundreds of monks, nuns and ordinary people walked for weeks through areas that had been damaged by war. For many years afterwards, similar walks were held to ask for an end to fighting and for the removal of landmines.',
  'Why were these marches necessary? Because violence does not come from nowhere — it comes from people. When people become angry, they cannot always control themselves. Buddhism teaches that peace in society begins with **peace in our own minds**.',
  'After so much suffering, many Cambodians would rather look forward **than** look back in anger. As one walker said, “I **would rather** follow the path of peace **than** the path of fear and violence.”',
])}

${figure('anger-to-peace.svg', 'ផ្លូវពីរចេញពីប្រអប់ «I feel angry»៖ ផ្លូវឆ្វេងពណ៌ក្រហម — lose control → shout / hit → violence → more anger (ព្រួញវិលត្រឡប់); ផ្លូវស្ដាំពណ៌បៃតង — stop and breathe → think → talk calmly / walk away → peace; ខាងក្រោម «Peace in society starts with peace in ourselves»', 'រូប៨.៣ ពីកំហឹងទៅអំពើហិង្សា ឬទៅសន្តិភាព')}

## ៣. វេយ្យាករណ៍៖ would rather … than

${forms([
  ['ចំណូលចិត្ត', 'S + would rather + V1 + than + V2', 'I would rather control myself than get angry.'],
  ['ចំណូលចិត្ត (រំលងកិរិយាស័ព្ទដដែល)', 'S + would rather + V + noun + than + noun', 'I’d rather follow Buddhism than the Khmer Rouge.'],
  ['សួរ', 'Would you rather + V or + V?', 'Would you rather investigate the past or forget it?'],
])}

### ឧទាហរណ៍៖ ពីតារាង A + B

${examples([
  ['I would rather **control** myself when I get angry **than threaten** anybody with violence.', ''],
  ['I would rather **enjoy** conditions in Cambodia now **than** those during the Khmer Rouge regime.', ''],
  ['I would rather **investigate** the past **than ignore** what happened.', ''],
  ['I would rather **respect** my culture and religion **than forget** all about them.', ''],
])}

### ចំណុចសំខាន់៖ ទម្រង់ប្រៀបធៀប

${table(
  ['would rather', 'prefer', 'would prefer'],
  [
    ['+ V **than** + V', '+ V-ing **to** + V-ing', '+ to V **rather than** + V'],
    ['*I’d rather walk than drive.*', '*I prefer walking to driving.*', '*I’d prefer to walk rather than drive.*'],
  ],
)}
`,
  practice: [
    ['Make a sentence: *(I / talk calmly / shout)* with would rather … than.', '*I would rather talk calmly than shout.*'],
    ['Rewrite with **prefer**: *I’d rather read than watch TV.*', '*I prefer reading to watching TV.*'],
    ['Who led the first Dhammayietra and when?', '*The monk Maha Ghosananda led it in 1992.*'],
    ['According to the text, where does peace in society begin?', '*It begins with peace in our own minds.*'],
    ['Do you think we can have peace in society if we don’t have peace in ourselves? Give your opinion in two sentences.', 'ឧទាហរណ៍៖ *I don’t think so. If people cannot control their anger, small arguments can grow into violence.*'],
  ],
  keyPoints: [
    'would rather + V + than + V (គ្មាន to) · prefer + V-ing + to + V-ing។',
    'peace · violence · control oneself · crisis · recover · positive។',
    'Dhammayietra (peace walk) ដឹកនាំដោយ Maha Ghosananda ចាប់ពីឆ្នាំ 1992។',
    'សន្តិភាពក្នុងសង្គមចាប់ផ្ដើមពីសន្តិភាពក្នុងចិត្ត។',
  ],
  questions: [
    mc('*I would rather ___ calmly than shout.*', [['talk', true], ['to talk', false], ['talking', false], ['talked', false]], 'would rather + V។'),
    mc('*She prefers walking ___ driving.*', [['to', true], ['than', false], ['rather', false], ['from', false]], 'prefer V-ing to V-ing។'),
    mc('*Would you rather ___ the past or forget it?*', [['investigate', true], ['investigating', false], ['to investigate', false], ['investigated', false]], 'would rather + V។'),
    mc('What was the Dhammayietra?', [['a peace walk led by monks', true], ['a Khmer Rouge army', false], ['a type of temple', false], ['a festival for the New Year', false]], 'peace walk។'),
    mc('According to the text, where does violence come from?', [['from people who cannot control their anger', true], ['from the weather', false], ['from the pagodas', false], ['from peace marches', false]], 'violence comes from people។'),
    mc('*Our country has been through a ___, but now we can recover.*', [['crisis', true], ['march', false], ['peace', false], ['monk', false]], 'crisis = វិបត្តិ។'),
    fillBlank('Complete (one word): *I’d rather follow the path of peace ___ the path of violence.*', ['than'], 'would rather … than។'),
    fillBlank('Complete: *When people get angry, they can’t always ___ themselves.*', ['control'], 'control oneself។'),
    trueFalse('*I would rather to stay at home* is correct.', false, 'would rather + V (គ្មាន to)។'),
    match('Match the halves.', [['I would rather control myself', 'than threaten anybody.'], ['I would rather investigate the past', 'than ignore what happened.'], ['I would rather enjoy life now', 'than live in fear.'], ['I would rather respect my culture', 'than forget all about it.']], 'would rather … than។'),
  ],
});

const unit3 = lesson({
  title: 'After the Nightmare (3): The Past in the Present — the more … the more',
  slug: 'eng-nightmare-past-in-present',
  minutes: 45,
  source: 'Chapter 8, Unit 3 (pp. 49–50)',
  objectives: [
    'អានរឿងអំពីការចងចាំ និងការយល់ពីអតីតកាល ហើយបញ្ចេញមតិ។',
    'ប្រើ **the + comparative …, the + comparative …** (the more …, the more …)។',
    'រាយការណ៍ប្រយោគ conditional (*She said that if she were …, she would …*)។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['memory / memories', 'n.', 'ការចងចាំ / អនុស្សាវរីយ៍', 'She still has terrible memories of that time.'],
  ['scream', 'n./v.', 'ការស្រែក / ស្រែក', 'She can still hear the screams.'],
  ['unusual', 'adj.', 'មិនធម្មតា / កម្រ', 'It wasn’t unusual — it happened all the time.'],
  ['imagine', 'v.', 'ស្រមៃ', 'It is hard to imagine what life was like.'],
  ['confused', 'adj.', 'ច្របូកច្របល់', 'Rathana felt somewhat confused.'],
  ['terrible', 'adj.', 'ដ៏អាក្រក់', 'However terrible it was, we should try to understand it.'],
  ['museum', 'n.', 'សារមន្ទីរ', 'Tuol Sleng is now a genocide museum.'],
])}

## ២. អាន៖ អតីតកាលក្នុងបច្ចុប្បន្ន

${reading('A conversation between two generations (original text)', [
  '“Why do people describe the Khmer Rouge years as genocide?” Kanha asked her grandmother. “Because so many people were killed,” she answered quietly. “Even now, more than forty years later, I sometimes dream about that time. It wasn’t unusual for people to disappear in the night.”',
  'Kanha had read books and visited the Tuol Sleng museum, but it was still hard to imagine what life had really been like. “I want to know about it,” she said, “but if I were you, I wouldn’t want to talk about it.” “I understand,” said her grandmother. “But unless young people understand the past, they won’t understand the present.”',
  '“Sometimes I feel that **the more** I learn about it, **the less** I understand,” Kanha said. Her grandmother smiled. “Maybe some things really are impossible to understand. But usually, **the more** you know, **the more** you can understand. And when we try to understand the past, we are also trying to understand ourselves.”',
])}

## ៣. វេយ្យាករណ៍៖ The more …, the more …

ទម្រង់នេះបង្ហាញថា **ពេលរឿងមួយផ្លាស់ប្ដូរ រឿងមួយទៀតក៏ផ្លាស់ប្ដូរតាម** (ទំនាក់ទំនងសមាមាត្រ)។

${forms([
  ['ទាំងពីរកើន', 'The + comparative + S + V, the + comparative + S + V', 'The more you read, the more you learn.'],
  ['មួយកើន មួយថយ', 'The more …, the less …', 'The more I know, the less I understand.'],
  ['ជាមួយ adjective', 'The + adj-er …, the + adj-er …', 'The older he gets, the wiser he becomes.'],
  ['ប្រយោគខ្លី', 'The + comparative, the + comparative', 'The sooner, the better.'],
])}

${figure('the-more-the-more.svg', 'ក្រាបពីរតូច៖ ក្រាបទី១ បន្ទាត់ឡើង «The more you practise → the better you speak» (អ័ក្ស x practice, អ័ក្ស y speaking skill); ក្រាបទី២ បន្ទាត់ចុះ «The more you smoke → the less healthy you are»; ខាងក្រោមរូបមន្ត The + comparative …, the + comparative …', 'រូប៨.៤ The more …, the more … / the less …')}

## ៤. រាយការណ៍ប្រយោគ conditional

ក្នុង reported speech ប្រយោគ **second conditional** ជាធម្មតា **មិនប្ដូរ tense** ទេ៖

${examples([
  ['“If I were you, I wouldn’t talk about it.” → Kanha said that **if she were** her grandmother, **she wouldn’t** talk about it.', ''],
  ['“If it were possible, I would visit Tuol Sleng.” → She said that **if it were** possible, **she would** visit Tuol Sleng.', ''],
  ['“If I were interested in that time, I would ask people who lived through it.” → He said that if he **were** interested, he **would** ask people who had lived through it.', ''],
])}

### កំហុស៖ the more + noun/adjective

- ✘ *The more I study, ~~more~~ I understand.* → ✔ *… **the** more I understand.* (ត្រូវមាន the ទាំងពីរ)
- ✘ *The more ~~easy~~ …* → ✔ *The **easier** …* (adjective ខ្លីប្រើ -er)
`,
  practice: [
    ['Complete: *The more you practise English, the ___ (good) you will speak.*', '*better*'],
    ['Join with **the … the**: *You study hard. You will do well in the exam.*', '*The harder you study, the better you will do in the exam.*'],
    ['Report: *“If I were you, I would visit the museum,” said Dara.*', '*Dara said that if he were me, he would visit the museum.*'],
    ['What does the grandmother mean by *unless young people understand the past, they won’t understand the present*?', '*Today’s society was shaped by what happened before, so we need to know history to understand why things are the way they are now.*'],
    ['Write one sentence with **the more … the less …**.', 'ឧទាហរណ៍៖ *The more time I spend on my phone, the less time I have for homework.*'],
  ],
  keyPoints: [
    'The + comparative …, the + comparative … = កាន់តែ… កាន់តែ…។',
    'ត្រូវមាន **the** នៅផ្នែកទាំងពីរ; adjective ខ្លីប្រើ -er (the easier, the better)។',
    'Second conditional ក្នុង reported speech ជាធម្មតារក្សា tense ដដែល (were/would)។',
    'ការយល់ពីអតីតកាល ជួយយើងយល់ពីបច្ចុប្បន្ន និងខ្លួនយើង។',
  ],
  questions: [
    mc('*The more you read, ___ you learn.*', [['the more', true], ['more', false], ['the most', false], ['much more', false]], 'the more … the more។'),
    mc('*The harder you work, ___ your results will be.*', [['the better', true], ['better', false], ['the good', false], ['the best', false]], 'the + comparative។'),
    mc('*The more I learn about it, the ___ I understand.* (understanding goes down)', [['less', true], ['more', false], ['least', false], ['fewer', false]], 'the more … the less។'),
    mc('Report: *“If I were you, I would rest,” the doctor said.*', [['The doctor said that if he were me, he would rest.', true], ['The doctor said that if I am you, I will rest.', false], ['The doctor said if he was me he rests.', false], ['The doctor said me to be rest.', false]], 'second conditional រក្សា were/would។'),
    mc('What is Tuol Sleng today?', [['a genocide museum', true], ['a hotel', false], ['a market', false], ['a school for monks', false]], 'Tuol Sleng Genocide Museum។'),
    mc('Why was it hard for Kanha to understand the past?', [['She hadn’t lived through it, so it was hard to imagine.', true], ['She didn’t want to read books.', false], ['Her grandmother refused to speak.', false], ['There were no museums.', false]], 'ពិបាកស្រមៃ។'),
    fillBlank('Complete: *The ___ (old) you get, the wiser you become.*', ['older'], 'the + comparative។'),
    fillBlank('Complete with one word: *The sooner, the ___ .* (good → comparative)', ['better'], 'good → better។'),
    trueFalse('*The more I study, more I know* is a correct sentence.', false, 'ត្រូវ៖ the more I know។'),
    match('Match the halves.', [['The more you practise,', 'the better you get.'], ['The more you smoke,', 'the less healthy you are.'], ['The earlier you leave,', 'the sooner you arrive.'], ['The more you know,', 'the more you can understand.']], 'the … the …'),
  ],
});

export const CHAPTER_08 = {
  title: 'Chapter 8: After The Nightmare — ក្រោយសុបិនអាក្រក់',
  description:
    'រៀនពីរបប Khmer Rouge (1975–1979) ផ្លូវនៃសន្តិភាព និងអតីតកាលក្នុងបច្ចុប្បន្ន · វេយ្យាករណ៍៖ second conditional (If I were you), would rather … than និង the more …, the more …។',
  lessons: [unit1, unit2, unit3],
};
