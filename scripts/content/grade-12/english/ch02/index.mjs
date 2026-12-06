// Chapter 2 — Buddhism (textbook pp. 9–14)
// Units: 1 How did Buddhism begin? · 2 The Buddha, the Buddhist path and the Buddhist
// community · 3 Buddhism in Cambodia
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

const unit1 = lesson({
  title: 'Buddhism (1): How Did Buddhism Begin? — Past Simple and Past Perfect',
  slug: 'eng-how-buddhism-began',
  minutes: 45,
  source: 'Chapter 2, Unit 1 (pp. 9–10)',
  objectives: [
    'និយាយអំពីសាសនាធំៗក្នុងពិភពលោក និងសាសនានៅកម្ពុជាជាភាសាអង់គ្លេស។',
    'អានអត្ថបទពីប្រភពដើមនៃព្រះពុទ្ធសាសនា ហើយឆ្លើយសំណួរយល់ន័យ។',
    'ប្រើ **past perfect** (had + V3) ដើម្បីបង្ហាញថាព្រឹត្តិការណ៍មួយកើតឡើង **មុន** ព្រឹត្តិការណ៍មួយទៀតក្នុងអតីតកាល។',
    'រៀបលំដាប់ប្រយោគក្នុងអត្ថបទឱ្យត្រឹមត្រូវ ដោយប្រើពាក្យភ្ជាប់។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['religion', 'n.', 'សាសនា', 'Buddhism is the main religion in Cambodia.'],
  ['belief', 'n.', 'ជំនឿ', 'People have many different beliefs.'],
  ['culture', 'n.', 'វប្បធម៌', 'Religion is an important part of Khmer culture.'],
  ['majority', 'n.', 'ភាគច្រើន', 'The majority of Cambodians are Buddhist.'],
  ['material things', 'n.', 'វត្ថុធាតុ / ទ្រព្យសម្បត្តិ', 'Material things bring only short pleasure.'],
  ['greedy', 'adj.', 'លោភលន់', 'When we have things, we want more — we become greedy.'],
  ['jealous', 'adj.', 'ច្រណែន', 'He felt jealous when his friend got a new phone.'],
  ['suffer / suffering', 'v. / n.', 'រងទុក្ខ / ទុក្ខ', 'The Buddha taught how to end suffering.'],
  ['examine', 'v.', 'ពិនិត្យ / ពិចារណាយ៉ាងល្អិត', 'He decided to examine the problem carefully.'],
  ['deliver (from)', 'v.', 'រំដោះ (ចេញពី)', 'The path can deliver us from suffering.'],
])}

## ២. សាសនាក្នុងពិភពលោក

${table(
  ['Religion', 'អ្នកកាន់សាសនា (Follower)', 'កន្លែងគោរពបូជា (Place of worship)'],
  [
    ['Buddhism — ព្រះពុទ្ធសាសនា', 'a Buddhist', 'a pagoda / temple'],
    ['Hinduism — ព្រហ្មញ្ញសាសនា', 'a Hindu', 'a temple'],
    ['Islam — សាសនាឥស្លាម', 'a Muslim', 'a mosque'],
    ['Christianity — គ្រិស្តសាសនា', 'a Christian', 'a church'],
  ],
)}

## ៣. អាន៖ ព្រះពុទ្ធសាសនាចាប់ផ្ដើមយ៉ាងដូចម្ដេច?

${reading('The search for happiness (original text)', [
  'Everybody wants to be happy. Many people believe that money, a big house or a new car will make them happy. But when they get these things, they soon want more. If they cannot get what they want, they become angry; if their neighbours have more, they become jealous.',
  'About 2,500 years ago, in northern India, a young prince called **Siddhartha Gautama** looked at this problem. He **had grown up** in a beautiful palace and **had never seen** real suffering. When he finally went outside, he saw an old man, a sick man and a dead body. He left the palace to find out why people suffer.',
  'For several years he **had tried** many difficult methods, but none of them worked. At last, while he was meditating under a Bodhi tree, he understood the cause of suffering and the way to end it. From then on, people called him **the Buddha**, which means “the one who has woken up”.',
  'The Buddha taught for about forty-five years. He explained that if we work hard, respect all living things, live honestly and look inside ourselves, we can be free from suffering.',
])}

**សំណួរយល់ន័យ**៖ *What do many people think will make them happy? — Why did Siddhartha leave the palace? — What does "Buddha" mean?*

## ៤. វេយ្យាករណ៍៖ Past simple និង past perfect

នៅពេលនិទានរឿងក្នុងអតីតកាល ហើយចង់និយាយពីរឿង **ដែលកើតមុនទៀត** យើងប្រើ **past perfect**។

${forms([
  ['ព្រឹត្តិការណ៍ក្នុងអតីតកាល (ចំណុចសំខាន់នៃរឿង)', 'S + V2', 'He left the palace.'],
  ['ព្រឹត្តិការណ៍ដែលកើត **មុន** ចំណុចនោះ', 'S + had + V3', 'He had lived as a prince before he left.'],
  ['សំណួរ', 'Had + S + V3 …?', 'Had he seen suffering before?'],
  ['បដិសេធ', 'S + had not (hadn’t) + V3', 'He hadn’t seen an old man before.'],
])}

${figure('past-perfect-timeline.svg', 'បន្ទាត់ពេលវេលា៖ NOW នៅខាងស្ដាំ; ចំណុច X ទីមួយ «had lived in the palace» (past perfect) នៅឆ្ងាយខាងឆ្វេង; ចំណុច X ទីពីរ «left the palace» (past simple) នៅចន្លោះ; ព្រួញបង្ហាញលំដាប់ 1 → 2', 'រូប២.១ Past perfect = «អតីតកាលនៃអតីតកាល» — រឿងទី១ កើតមុនរឿងទី២')}

### ឧទាហរណ៍៖ before, after, when, by the time

${examples([
  ['**After** he **had searched** for many years, he **found** an answer.', 'ស្វែងរកមុន → រកឃើញក្រោយ'],
  ['**Before** Buddhism **came** to Cambodia, people **had followed** Hinduism.', ''],
  ['**By the time** the Buddha **died**, he **had taught** for about 45 years.', ''],
  ['When we **arrived**, the ceremony **had** already **started**.', 'យើងមកដល់ពេលពិធីចាប់ផ្ដើមរួចហើយ'],
])}

### កំហុស៖ កុំប្រើ past perfect គ្រប់ទីកន្លែង

បើព្រឹត្តិការណ៍កើត **តាមលំដាប់** ហើយយើងនិទានតាមលំដាប់នោះ ប្រើ past simple ធម្មតាគឺគ្រប់គ្រាន់៖ *He **woke up**, **washed** and **went** to the pagoda.* ប្រើ past perfect តែពេលត្រូវ **ត្រឡប់ក្រោយ** ទៅរឿងមុនជាងនេះប៉ុណ្ណោះ។
`,
  practice: [
    ['Put the verbs in the correct tense: *When Siddhartha (see) the sick man, he (never see) suffering before.*', '*When Siddhartha **saw** the sick man, he **had never seen** suffering before.*'],
    ['Join with **after**: *He searched for years. He became the Buddha.*', '*After he had searched for years, he became the Buddha.*'],
    ['What is the follower of Islam called, and where does he or she pray?', 'A **Muslim**; he or she prays in a **mosque**។'],
    ['According to the text, why do people become jealous?', '*Because they see that other people (their neighbours) have more than they do.*'],
    ['Write one sentence about your morning using **by the time**.', 'ឧទាហរណ៍៖ *By the time I got to school, the first lesson had already begun.*'],
  ],
  keyPoints: [
    'Buddhism → a Buddhist → pagoda · Islam → a Muslim → mosque · Christianity → a Christian → church · Hinduism → a Hindu → temple។',
    'Past perfect = had + V3 — សម្រាប់រឿងដែលកើតមុនរឿងមួយទៀតក្នុងអតីតកាល។',
    'ពាក្យដែលទៅជាមួយ past perfect ញឹកញាប់៖ before, after, by the time, already, never … before។',
    'និទានតាមលំដាប់ → past simple គ្រប់គ្រាន់។',
    'Buddha មានន័យថា «អ្នកដែលបានភ្ញាក់ (ត្រាស់ដឹង)»។',
  ],
  questions: [
    mc('*When the prince went outside, he ___ an old man for the first time.*', [['saw', true], ['had seen', false], ['has seen', false], ['sees', false]], 'ជាព្រឹត្តិការណ៍សំខាន់នៃរឿង → past simple។'),
    mc('*Before Buddhism came to Cambodia, people ___ Hinduism.*', [['had followed', true], ['have followed', false], ['follow', false], ['will follow', false]], 'កើតមុនរឿង came → past perfect។'),
    mc('*By the time we arrived at the pagoda, the monks ___ their prayers.*', [['had finished', true], ['finish', false], ['have finished', false], ['will finish', false]], 'by the time + past simple → past perfect។'),
    mc('A follower of Christianity is called …', [['a Christian', true], ['a Christianity', false], ['a Christ', false], ['a Christianist', false]], 'Christianity → a Christian។'),
    mc('Where do Muslims pray?', [['in a mosque', true], ['in a pagoda', false], ['in a church', false], ['in a palace', false]], 'mosque = វិហារឥស្លាម។'),
    mc('According to the text, what happens when people cannot get what they want?', [['They become angry.', true], ['They become happy.', false], ['They become monks.', false], ['They become rich.', false]], 'អត្ថបទ៖ If they cannot get what they want, they become angry។'),
    fillBlank('Write the past perfect of **teach**: *By the time he died, the Buddha ___ ___ for about 45 years.* (two words)', ['had taught'], 'had + V3 (teach → taught)។'),
    fillBlank('Complete: *People who want more and more things are ___.* (adjective, = លោភលន់)', ['greedy'], 'greedy = លោភលន់។'),
    trueFalse('We use the past perfect for the action that happened **later** of two past actions.', false, 'Past perfect គឺសម្រាប់សកម្មភាពដែលកើត **មុន**។'),
    match('Match each religion with its follower.', [['Buddhism', 'a Buddhist'], ['Islam', 'a Muslim'], ['Christianity', 'a Christian'], ['Hinduism', 'a Hindu']], 'ឈ្មោះអ្នកកាន់សាសនា។'),
  ],
});

const unit2 = lesson({
  title: 'Buddhism (2): The Buddha, the Dharma and the Sangha — Past Perfect Continuous',
  slug: 'eng-buddha-dharma-sangha',
  minutes: 45,
  source: 'Chapter 2, Unit 2 (pp. 11–12)',
  objectives: [
    'ពន្យល់ពាក្យ **the Buddha, the Dharma, the Sangha** (ត្រៃរតន៍) ជាភាសាអង់គ្លេស។',
    'ពិពណ៌នាទំនាក់ទំនងរវាងព្រះសង្ឃ និងប្រជាជនក្នុងសង្គមពុទ្ធសាសនា។',
    'ប្រើ **past perfect continuous** (had been + V-ing) ដើម្បីនិយាយពីសកម្មភាពដែលបានបន្តមួយរយៈពេល **មុន** ពេលមួយក្នុងអតីតកាល។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['pay respect to', 'v.', 'គោរព / សំពះ', 'All Buddhists pay respect to the Buddha, the Dharma and the Sangha.'],
  ['the Dharma', 'n.', 'ព្រះធម៌ (សេចក្ដីបង្រៀន)', 'The Dharma is the teaching of the Buddha.'],
  ['the Sangha', 'n.', 'ព្រះសង្ឃ (សហគមន៍អ្នកបួស)', 'The Sangha is the community of monks.'],
  ['dedicate (to)', 'v.', 'ឧទ្ទិស / លះបង់ពេលទាំងស្រុងសម្រាប់', 'Monks dedicate their lives to the Dharma.'],
  ['monastery', 'n.', 'វត្ត / អារាម', 'Young monks study in the monastery.'],
  ['ceremony', 'n.', 'ពិធី', 'Monks perform ceremonies for the people.'],
  ['grateful', 'adj.', 'ដឹងគុណ', 'People are grateful to the monks for their teaching.'],
  ['influence', 'v./n.', 'មានឥទ្ធិពលលើ / ឥទ្ធិពល', 'Religions are influenced by the societies around them.'],
  ['practise', 'v. (BrE)', 'អនុវត្ត', 'Buddhism is practised in many countries.'],
])}

## ២. ត្រៃរតន៍ (The Three Jewels)

${figure('three-jewels.svg', 'ត្រីកោណមានរង្វង់បីនៅកំពូល៖ the Buddha (អ្នករកឃើញ និងបង្រៀន), the Dharma (ផ្លូវ/សេចក្ដីបង្រៀន), the Sangha (សហគមន៍អ្នកដើរតាមផ្លូវ); ខាងក្រោមមានព្រួញពីរទិស៖ monks → teach the Dharma, perform ceremonies → people; people → give food, look after the monks → monks', 'រូប២.២ ត្រៃរតន៍ និងទំនាក់ទំនងទៅវិញទៅមករវាងព្រះសង្ឃ និងប្រជាជន')}

${reading('The Buddhist community (original text)', [
  'Buddhists pay respect to three things: **the Buddha**, the person who discovered the path and taught it; **the Dharma**, which is the path itself; and **the Sangha**, the community of people who follow it.',
  'Some people decide to give their whole lives to the Dharma and become monks. In the monastery they do not have to worry about a family or a job, so they can spend all their time learning and practising. But monks are not separated from society. They teach the people and perform important ceremonies, and in return the people bring them food and look after them. In this way the monks help the people, and the people help the monks.',
  'Buddhism is not practised in exactly the same way everywhere, because every religion is influenced by the society around it. Before Buddhism appeared, people in India **had been following** Hinduism for a very long time, and many Hindu ideas stayed in Buddhist countries. Even today, Cambodians and Thais still show respect to some Hindu gods.',
])}

## ៣. វេយ្យាករណ៍៖ Past perfect continuous

**Past perfect continuous** ប្រាប់ថាសកម្មភាពមួយបាន **បន្តមួយរយៈពេល** រហូតដល់ (ឬមុន) ពេលមួយក្នុងអតីតកាល។ វាសង្កត់ធ្ងន់លើ **រយៈពេល** (how long)។

${forms([
  ['សកម្មភាពបន្តមុនពេលមួយក្នុងអតីតកាល', 'S + had been + V-ing', 'People had been following Hinduism for centuries.'],
  ['ជាមួយ for / since', '… had been V-ing for/since …', 'He had been sitting under the tree for many days.'],
  ['សំណួរ', 'How long had + S + been + V-ing?', 'How long had he been searching?'],
])}

${figure('past-perfect-continuous.svg', 'បន្ទាត់ពេលវេលា៖ ខ្សែរលកវែងពណ៌ស្វាយ «had been sitting under the Bodhi tree» ចាប់ពីខាងឆ្វេង ហើយបញ្ចប់នៅចំណុច X «he discovered the truth» ក្នុងអតីតកាល; NOW នៅខាងស្ដាំឆ្ងាយ; ស្លាក «for many days» នៅលើរលក', 'រូប២.៣ Past perfect continuous៖ សកម្មភាពបន្តរហូតដល់ពេលមួយក្នុងអតីតកាល')}

### ឧទាហរណ៍៖ ផ្គូផ្គងប្រយោគ «Before …»

${examples([
  ['**Before** the Buddha discovered the truth, he **had been sitting** under the Bodhi tree for a long time.', ''],
  ['**Before** he was born, his mother **had been dreaming** a wonderful dream.', ''],
  ['**Before** the Buddha lived in the forest, he **had been living** as a prince in a palace.', ''],
  ['She was tired because she **had been working** all night.', 'មូលហេតុនៃស្ថានភាពក្នុងអតីតកាល'],
])}

### កំហុស៖ past perfect ឬ past perfect continuous?

- **had + V3** → សកម្មភាព **ចប់** ឬលទ្ធផល (*He **had read** three books.*)
- **had been + V-ing** → **រយៈពេល** នៃសកម្មភាព (*He **had been reading** for three hours.*)
- កិរិយាស័ព្ទស្ថានភាព (know, believe, own…) ជាធម្មតាមិនប្រើ continuous៖ ✔ *He **had known** her for years.*
`,
  practice: [
    ['Complete: *Before Buddhism came to Cambodia, the Cambodian people ___ (follow) Hinduism for a long time.*', '*had been following*'],
    ['Why do monks not have to worry about family or career, according to the text?', '*Because they live in the monastery and dedicate their lives to the Dharma.*'],
    ['Explain in English what the Sangha does for the people and what the people do for the Sangha.', '*The monks teach the Dharma and perform ceremonies; the people give them food and look after them.*'],
    ['Choose: *By 2020, she had (written / been writing) four books.*', '*had written* — ចំនួនជាលទ្ធផលដែលបានបញ្ចប់ (four books)។'],
    ['Ask a question with **How long**: *He had been studying in the monastery.*', '*How long had he been studying in the monastery?*'],
  ],
  keyPoints: [
    'ត្រៃរតន៍៖ the Buddha (អ្នកបង្រៀន) · the Dharma (សេចក្ដីបង្រៀន/ផ្លូវ) · the Sangha (សហគមន៍)។',
    'ព្រះសង្ឃ និងប្រជាជនជួយគ្នាទៅវិញទៅមក។',
    'Past perfect continuous = had been + V-ing — សង្កត់លើ **រយៈពេល** មុនពេលមួយក្នុងអតីតកាល។',
    'Past perfect simple = had + V3 — សង្កត់លើ **លទ្ធផល/ចំនួន**។',
    'កិរិយាស័ព្ទស្ថានភាព (know, own, believe) មិនប្រើទម្រង់ continuous។',
  ],
  questions: [
    mc('What is the Dharma?', [['The teaching of the Buddha, the Buddhist path', true], ['The community of monks', false], ['A Buddhist ceremony', false], ['A kind of monastery', false]], 'Dharma = ព្រះធម៌។'),
    mc('What is the Sangha?', [['The community of people who follow the Dharma', true], ['The Buddha’s palace', false], ['A Hindu god', false], ['A holy tree', false]], 'Sangha = ព្រះសង្ឃ / សហគមន៍។'),
    mc('*He was tired because he ___ under the tree all day.*', [['had been sitting', true], ['has been sitting', false], ['is sitting', false], ['sits', false]], 'មូលហេតុក្នុងអតីតកាល + រយៈពេល → past perfect continuous។'),
    mc('*By the end of the year, she ___ three ceremonies.*', [['had attended', true], ['had been attending', false], ['has been attending', false], ['attends', false]], 'ចំនួនលទ្ធផល (three) → past perfect simple។'),
    mc('*They ___ each other for ten years when they got married.*', [['had known', true], ['had been knowing', false], ['have known', false], ['knew since', false]], 'know ជាកិរិយាស័ព្ទស្ថានភាព → មិនប្រើ continuous។'),
    mc('Why is Buddhism not followed in exactly the same way in every country?', [['Because religions are influenced by the societies where they are practised', true], ['Because the Buddha taught different things to each country', false], ['Because monks do not read the Dharma', false], ['Because there are no monks in some countries', false]], 'អត្ថបទ៖ every religion is influenced by the society around it។'),
    fillBlank('Write two words to complete: *How long had he ___ ___ (search) for the answer?*', ['been searching'], 'How long had + S + been + V-ing?'),
    fillBlank('Complete: *People are ___ to the monks because of their teaching.* (thankful)', ['grateful'], 'grateful = ដឹងគុណ។'),
    trueFalse('According to the text, monks are completely separated from society.', false, 'ព្រះពុទ្ធចង់ឱ្យព្រះសង្ឃចូលរួមក្នុងសង្គម។'),
    match('Match the beginning (Before …) with the past perfect continuous ending.', [['Before the Buddha lived in the forest,', 'he had been living in a palace.'], ['Before he was born,', 'his mother had been dreaming a wonderful dream.'], ['Before Buddhism came to Cambodia,', 'people had been following Hinduism.'], ['Before he found the truth,', 'he had been sitting under the Bodhi tree.']], 'ផ្គូផ្គងតាមន័យនៃរឿង។'),
  ],
});

const unit3 = lesson({
  title: 'Buddhism (3): Buddhism in Cambodia — for, since and the Present Perfect',
  slug: 'eng-buddhism-in-cambodia',
  minutes: 45,
  source: 'Chapter 2, Unit 3 (pp. 13–14)',
  objectives: [
    'និយាយអំពីតួនាទីព្រះពុទ្ធសាសនាក្នុងប្រវត្តិសាស្ត្រ និងសង្គមកម្ពុជា។',
    'ប្រើ **for** (រយៈពេល) និង **since** (ចំណុចចាប់ផ្ដើម) ឱ្យត្រឹមត្រូវ។',
    'ប្រើ **present perfect (continuous)** និង **past perfect** ក្នុងរឿងជីវប្រវត្តិ។',
    'សរសេរកថាខណ្ឌខ្លីបញ្ចេញមតិអំពីសុភាសិតមួយ។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['heritage', 'n.', 'បេតិកភណ្ឌ', 'Angkor Wat is part of our heritage.'],
  ['constitution', 'n.', 'រដ្ឋធម្មនុញ្ញ', 'The constitution allows freedom of belief.'],
  ['state religion', 'n.', 'សាសនារបស់រដ្ឋ', 'Buddhism is the state religion of Cambodia.'],
  ['abandon', 'v.', 'បោះបង់', 'Buddhism was almost abandoned during the Khmer Rouge years.'],
  ['strength', 'n.', 'កម្លាំង', 'A society needs strength as well as peace.'],
  ['provide', 'v.', 'ផ្ដល់', 'Buddhism provides answers to many questions.'],
  ['medical college', 'n.', 'មហាវិទ្យាល័យវេជ្ជសាស្ត្រ', 'She studied medicine at a medical college.'],
])}

## ២. ព្រះពុទ្ធសាសនានៅកម្ពុជា

${reading('Buddhism in Cambodia (original text)', [
  'Hinduism reached the land that is now Cambodia many centuries ago, and Buddhism arrived at about the same time. For hundreds of years the two religions **lived side by side**, and Angkor kings supported one or the other. From around the thirteenth century, Theravada Buddhism gradually became the religion of most Khmer people.',
  'In the past, the pagoda was also the village school. Families sent their sons to live there as novice monks, because that was the best way for a boy to get an education.',
  'During the Khmer Rouge regime (1975–1979) monks were forced to leave the monasteries and many pagodas were destroyed, so Buddhism was **almost abandoned**. Since 1979 the pagodas have been rebuilt, and today the Constitution names Buddhism as the **state religion** while also allowing people to follow **any religion they choose**.',
])}

${figure('buddhism-cambodia-timeline.svg', 'បន្ទាត់ពេលវេលាដ៏សាមញ្ញ៖ សតវត្សដំបូង «Hinduism and Buddhism arrive»; សម័យអង្គរ «kings support Hinduism or Buddhism»; ប្រហែលសតវត្សទី១៣ «Theravada Buddhism becomes the main religion»; 1975–1979 ផ្នែកពណ៌ក្រហម «Khmer Rouge: Buddhism almost abandoned»; 1979 ទៅមុខ «pagodas rebuilt»; 1993 «Constitution: Buddhism is the state religion, freedom of belief»', 'រូប២.៤ ព្រះពុទ្ធសាសនាក្នុងប្រវត្តិសាស្ត្រកម្ពុជា (គ្រោងសង្ខេប)')}

## ៣. វេយ្យាករណ៍៖ for និង since

${table(
  ['', '**for** + រយៈពេល', '**since** + ចំណុចចាប់ផ្ដើម'],
  [
    ['សំណួរ', 'How long?', 'Since when?'],
    ['ឧទាហរណ៍ពាក្យ', 'for ten years, for three months, for a long time, for ages', 'since 1979, since Monday, since I was a child, since she left school'],
    ['ប្រយោគ', '*She has worked here **for** ten years.*', '*She has worked here **since** 2016.*'],
  ],
)}

${figure('for-since.svg', 'បន្ទាត់ពេលវេលាពីឆ្វេងទៅ NOW៖ ចំណុចចាប់ផ្ដើម «2016» មានស្លាក since 2016 (ចង្អុលទៅចំណុច); តង្កៀបវែងពី 2016 ដល់ NOW មានស្លាក for ten years (រយៈពេលទាំងមូល); ប្រយោគ She has worked here since 2016 = for ten years', 'រូប២.៥ since ចង្អុលទៅ «ចំណុច» · for វាស់ «រយៈពេល»')}

${forms([
  ['ពីអតីតកាល រហូតដល់ឥឡូវ', 'S + have/has + V3 + for/since', 'Dr Chenda has worked at the hospital for more than ten years.'],
  ['សង្កត់លើសកម្មភាពកំពុងបន្ត', 'S + have/has been + V-ing', 'She has been working there since 2015.'],
  ['មុនពេលមួយក្នុងអតីតកាល', 'S + had + V3 + for', 'She had studied in Bangkok for six years before she returned.'],
])}

### ឧទាហរណ៍៖ រឿងជីវប្រវត្តិ (original)

${reading('Dr Malis Keo', [
  'Dr Malis Keo **works** at the provincial hospital in Kampong Cham. She **has worked** there **for** twelve years. Before that, she **had worked** at a clinic in Phnom Penh **for** about three years.',
  'She **decided** to become a doctor when she **was** fifteen, because her village **had** no health centre. She **has been helping** people in rural areas **since** she **finished** her training.',
])}

### កំហុស៖ for/since ជាមួយ tense

- ✘ *I **am** living here **since** 2020.* → ✔ *I **have been living** / **have lived** here since 2020.*
- ✘ *She has worked here **since** ten years.* → ✔ *… **for** ten years.*
`,
  practice: [
    ['Complete with **for** or **since**: (a) ___ 1979 (b) ___ two hundred years (c) ___ she was born (d) ___ ages', '(a) since (b) for (c) since (d) for'],
    ['Correct: *Cambodian farmers irrigate their fields since one thousand five hundred years.*', '*Cambodian farmers **have irrigated** (have been irrigating) their fields **for** one thousand five hundred years.*'],
    ['Why did families want their sons to become monks in the past?', '*Because the pagoda was the village school, so boys could get a good education there.*'],
    ['Write two sentences about yourself: one with **for**, one with **since**.', 'ឧទាហរណ៍៖ *I have studied English for six years.* · *I have lived in Takeo since I was born.*'],
    ['“It is easy to cut down a tree, but not so easy to grow one.” What could this mean for Buddhism in Cambodia? (2–3 sentences)', 'ឧទាហរណ៍៖ *It was easy to destroy pagodas and drive away monks in a few years, but it takes a very long time to rebuild them and train new monks. Cambodia has been rebuilding Buddhism since 1979.*'],
  ],
  keyPoints: [
    'Buddhism និង Hinduism មកដល់ស្រុកខ្មែរប្រហាក់ប្រហែលគ្នា; Theravada Buddhism ក្លាយជាសាសនាភាគច្រើនប្រហែលពីសតវត្សទី១៣។',
    'រដ្ឋធម្មនុញ្ញ៖ Buddhism ជាសាសនារបស់រដ្ឋ ប៉ុន្តែមនុស្សមានសិទ្ធិកាន់សាសនាណាក៏បាន។',
    '**for** + រយៈពេល · **since** + ចំណុចចាប់ផ្ដើម។',
    'for/since + រហូតដល់ឥឡូវ → present perfect (continuous) មិនមែន present simple ទេ។',
    'had + V3 + for … → រយៈពេលដែលចប់មុនពេលមួយក្នុងអតីតកាល។',
  ],
  questions: [
    mc('*Dr Chenda has worked at the hospital ___ more than ten years.*', [['for', true], ['since', false], ['ago', false], ['during', false]], 'more than ten years ជារយៈពេល → for។'),
    mc('*Pagodas have been rebuilt ___ 1979.*', [['since', true], ['for', false], ['ago', false], ['from', false]], '1979 ជាចំណុចចាប់ផ្ដើម → since។'),
    mc('*I ___ in this village since I was a child.*', [['have lived', true], ['live', false], ['am living', false], ['lived', false]], 'since + រហូតដល់ឥឡូវ → present perfect។'),
    mc('*Before she returned to Cambodia, she ___ in Thailand for almost ten years.*', [['had lived', true], ['has lived', false], ['lives', false], ['is living', false]], 'រយៈពេលដែលចប់មុនការត្រឡប់មកវិញ → past perfect។'),
    mc('According to the text, what does the Cambodian Constitution say?', [['Buddhism is the state religion, but people can follow any religion.', true], ['Everybody must become a monk.', false], ['Hinduism is the state religion.', false], ['Only Buddhists can live in Cambodia.', false]], 'អត្ថបទ៖ state religion + freedom of belief។'),
    mc('In the past, the pagoda was also …', [['the village school', true], ['the village market', false], ['the hospital', false], ['the police station', false]], 'វត្តធ្លាប់ជាសាលារៀនរបស់ភូមិ។'),
    fillBlank('Complete with **for** or **since**: *People have lived here ___ thousands of years.*', ['for'], 'thousands of years ជារយៈពេល។'),
    fillBlank('Complete with **for** or **since**: *She has been waiting ___ eight o’clock.*', ['since'], 'eight o’clock ជាចំណុចពេល។'),
    trueFalse('*She has worked here since ten years.* is a correct sentence.', false, 'ត្រូវប្រើ for ten years។'),
    match('Match the word with its meaning.', [['heritage', 'things from the past that a country keeps and values'], ['abandon', 'to leave something completely'], ['constitution', 'the basic law of a country'], ['provide', 'to give something that people need']], 'ពាក្យថ្មីក្នុងមេរៀន។'),
  ],
});

export const CHAPTER_02 = {
  title: 'Chapter 2: Buddhism — ព្រះពុទ្ធសាសនា',
  description:
    'ប្រភពដើមនៃព្រះពុទ្ធសាសនា ត្រៃរតន៍ និងព្រះពុទ្ធសាសនានៅកម្ពុជា · វេយ្យាករណ៍៖ past perfect, past perfect continuous, for/since និង present perfect។',
  lessons: [unit1, unit2, unit3],
};
