// Chapter 11 — Living Abroad (textbook pp. 63–68)
// Units: 1 A visitor from New Zealand · 2 Life in Wellington · 3 Letter from New Zealand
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
  title: 'Living Abroad (1): A Visitor from New Zealand — Giving Reasons with as and since',
  slug: 'eng-abroad-visitor-new-zealand',
  minutes: 40,
  source: 'Chapter 11, Unit 1 (pp. 63–64)',
  objectives: [
    'សួរ និងឆ្លើយអំពីសាច់ញាតិ/មិត្តដែលរស់នៅបរទេស។',
    'ប្រើ **present perfect** ជាមួយ **ever since / for** ដើម្បីនិយាយពីរយៈពេលរស់នៅ។',
    'ប្រើ **as / because / since** នៅដើមប្រយោគ ដើម្បីផ្ដល់មូលហេតុ ហើយបង្កើតសំណួរ *Why …?*',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['abroad', 'adv.', 'នៅបរទេស', 'Do you have any relatives who live abroad?'],
  ['refugee', 'n.', 'ជនភៀសខ្លួន', 'She became a refugee in 1979.'],
  ['escape', 'v.', 'រត់គេចខ្លួន', 'She managed to escape to the Thai border.'],
  ['bring up (a family)', 'phr. v.', 'ចិញ្ចឹមបីបាច់ (កូន)', 'She has been busy bringing up her family.'],
  ['collect funds', 'v.', 'រៃអង្គាសថវិកា', 'She collects funds for a hospital in Cambodia.'],
  ['retire', 'v.', 'ចូលនិវត្តន៍', 'When I retire, I’ll visit Cambodia more often.'],
  ['developed', 'adj.', 'អភិវឌ្ឍន៍', 'New Zealand is a developed country.'],
  ['capital (city)', 'n.', 'រាជធានី', 'Wellington is the capital of New Zealand.'],
])}

## ២. កិច្ចសន្ទនា៖ ភ្ញៀវមកពីនូវែលសេឡង់

${dialogue('In a café in Phnom Penh (original dialogue)', [
  ['Lina', 'So, Neary, what’s New Zealand like?'],
  ['Neary', 'Oh, it’s lovely. I live in Wellington. Although it’s the capital, it isn’t very big, and the people are friendly.'],
  ['Lina', 'How did you come to live there?'],
  ['Neary', 'After the Khmer Rouge years I escaped to the Thai border. As I was a refugee, I was given the chance to go to New Zealand.'],
  ['Lina', 'So you’ve lived there for a long time.'],
  ['Neary', 'Yes, **ever since** 1980 — more than forty years.'],
  ['Lina', 'And do you visit Cambodia often?'],
  ['Neary', 'No, this is my first visit. **Since** I’ve been so busy — first studying, then working and bringing up my family — I haven’t been able to come before.'],
  ['Dr Malis', 'Neary also helped me to study medicine, and now she collects funds for our hospital.'],
  ['Neary', 'When I retire, I hope I’ll be able to visit more often.'],
])}

${figure('cambodia-new-zealand-map.svg', 'ផែនទីតំបន់អាស៊ីអាគ្នេយ៍-ប៉ាស៊ីហ្វិក៖ កម្ពុជា (ពណ៌ក្រហម) នៅខាងលើឆ្វេង, ឥណ្ឌូនេស៊ី, អូស្ត្រាលីធំនៅកណ្ដាល, នូវែលសេឡង់ (កោះខាងជើង និងកោះខាងត្បូង) នៅខាងក្រោមស្ដាំ មានចំណុច Wellington; ខ្សែកោងចុចពី Phnom Penh ឆ្លងកាត់ Bangkok ទៅ Wellington; ខ្សែអេក្វាទ័រ ចុចពណ៌ប្រផេះ', 'រូប១១.១ ពីកម្ពុជាទៅនូវែលសេឡង់ (ផែនទីគ្រោង)')}

## ៣. វេយ្យាករណ៍៖ ផ្ដល់មូលហេតុ — as / because / since

${forms([
  ['មូលហេតុនៅដើម (+ comma)', 'As / Since / Because + reason, result', 'As Neary has a husband and children in Wellington, it is now her home.'],
  ['មូលហេតុនៅក្រោយ', 'Result + because + reason', 'She likes Wellington because it is small and friendly.'],
  ['ឆ្លើយសំណួរ Why?', 'Why …? — Because …', 'Why isn’t she able to visit often? — Because she leads a busy life.'],
])}

### ឧទាហរណ៍៖ ផ្គូផ្គងតារាង A + B

${examples([
  ['**As** Neary has a husband and children in Wellington, **she thinks of it as her home.**', ''],
  ['**As** she leads a busy life in Wellington, **she isn’t able to visit Cambodia very often.**', ''],
  ['**Because** she studied hard and did well, **she was able to get a good job.**', ''],
  ['**Because** Wellington is a small, attractive and friendly place, **she likes it.**', ''],
  ['**Since** she has lived in New Zealand for many years, **it is now her country.**', ''],
])}

### ចំណុចសំខាន់៖ ever since

**ever since** = តាំងពីពេលនោះរហូតមក (សង្កត់ធ្ងន់)៖ *She has lived there **ever since** (1980).* — ប្រើជាមួយ **present perfect**។
`,
  practice: [
    ['Make a question and answer: *(Why / Neary / think of Wellington as her home?)*', '*Why does Neary think of Wellington as her home? — Because she has a husband, two daughters and a son living there.*'],
    ['Complete: *She ___ (live) in New Zealand ever since 1980.*', '*has lived*'],
    ['Why hadn’t Neary visited Cambodia before?', '*Because she had been busy studying, working and bringing up her family.*'],
    ['Join with **As**: *She was a refugee. She was given the chance to go to New Zealand.*', '*As she was a refugee, she was given the chance to go to New Zealand.*'],
    ['Do you have relatives or friends abroad? Write two sentences about them.', 'ឧទាហរណ៍៖ *My uncle lives in South Korea. He has worked in a factory there for five years.*'],
  ],
  keyPoints: [
    'As / Since / Because + reason, result — comma ក្រោយឃ្លាមូលហេតុ។',
    'ever since + present perfect = តាំងពីពេលនោះរហូតមក។',
    'abroad · refugee · escape · bring up · collect funds · retire · capital។',
    'Wellington ជារាជធានីនូវែលសេឡង់ (ខាងត្បូងកោះខាងជើង)។',
  ],
  questions: [
    mc('*___ she leads a busy life, she can’t visit Cambodia often.*', [['As', true], ['Although', false], ['Unless', false], ['So', false]], 'As = ពីព្រោះ។'),
    mc('*She ___ in New Zealand ever since 1980.*', [['has lived', true], ['lives', false], ['is living', false], ['lived since', false]], 'ever since + present perfect។'),
    mc('What is Wellington?', [['the capital of New Zealand', true], ['a city in Australia', false], ['a province of Cambodia', false], ['a hospital', false]], 'Wellington = រាជធានី។'),
    mc('How did Neary come to live in New Zealand?', [['She was a refugee and was given the chance to go there.', true], ['She won a holiday competition.', false], ['She was born there.', false], ['She went there to study medicine.', false]], 'refugee។'),
    mc('*Neary has been busy ___ her family.*', [['bringing up', true], ['bring up', false], ['brought up', false], ['to bring up', false]], 'busy + V-ing។'),
    mc('*When I ___, I’ll visit Cambodia more often.* (stop working because of age)', [['retire', true], ['retired', false], ['will retire', false], ['escape', false]], 'time clause → present simple។'),
    fillBlank('Complete: *Do you have any relatives who live ___ ?* (in another country)', ['abroad'], 'abroad = នៅបរទេស។'),
    fillBlank('Complete (one word): *She has lived there ever ___ 1980.*', ['since'], 'ever since។'),
    trueFalse('Neary visits Cambodia every year.', false, 'This is her first visit។'),
    match('Match the reasons and results.', [['As she has a family in Wellington,', 'she thinks of it as her home.'], ['As she leads a busy life,', 'she isn’t able to visit often.'], ['Because she studied hard,', 'she got a good job.'], ['Since she has lived there for years,', 'it is now her country.']], 'as/because/since។'),
  ],
});

const unit2 = lesson({
  title: 'Living Abroad (2): Life in Wellington — Adapting to a New Country',
  slug: 'eng-abroad-life-in-wellington',
  minutes: 45,
  source: 'Chapter 11, Unit 2 (pp. 65–66)',
  objectives: [
    'ពិពណ៌នាការលំបាក និងការសម្របខ្លួនពេលរស់នៅប្រទេសថ្មី (culture, climate, food, language)។',
    'ប្រើ **feel as though / as if** និង **by the time + past perfect (continuous)** ក្នុងការនិទានរឿង។',
    'ពន្យល់ពីរដូវនៅអឌ្ឍគោលខាងត្បូង (southern hemisphere)។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['get used to', 'phr. v.', 'ស៊ាំនឹង', 'She soon got used to the cold weather.'],
  ['familiar / strange', 'adj.', 'ធ្លាប់ស្គាល់ / ចម្លែក', 'Nothing was familiar, so it felt strange at first.'],
  ['gradually', 'adv.', 'បន្តិចម្ដងៗ', 'Gradually, her English improved.'],
  ['climate', 'n.', 'អាកាសធាតុ (រយៈពេលវែង)', 'The climate in Wellington is cool and windy.'],
  ['suffer from a lack of', 'v.', 'ខ្វះ', 'She never suffered from a lack of friends.'],
  ['crowded / industrial', 'adj.', 'ចង្អៀតមនុស្ស / ឧស្សាហកម្ម', 'The city was neither crowded nor industrial.'],
  ['enclose', 'v.', 'ព័ទ្ធជុំវិញ', 'Green hills enclose the city.'],
  ['keep in touch (with)', 'v.', 'រក្សាទំនាក់ទំនង', 'She kept in touch with her relatives by letter.'],
  ['part-time', 'adj.', 'ក្រៅម៉ោង / មិនពេញម៉ោង', 'She found a part-time job at the weekends.'],
])}

## ២. អាន៖ ជីវិតនៅ Wellington

${reading('Starting again (original text)', [
  'Neary flew from Bangkok to New Zealand when she was eighteen. For her first three years she went to a secondary school and learned about life in her new country. Everything was so different from her old life that at first it felt strange. Gradually, however, her English improved and she got used to the new society, the culture, the food and the cool, windy climate.',
  '**By the time** she went to university in Wellington, she felt **as though she had lived there all her life**. Her studies were a pleasure and she never suffered from a lack of friends. Although Wellington was a capital city with tall, modern buildings, it was neither crowded nor industrial, and like Phnom Penh it was built on the edge of the water. She loved the green hills that enclosed the city **as though they were protecting it**.',
  'Neary regularly visited a pagoda with her Cambodian friends and kept studying Khmer. She also kept in touch with her younger sister Malis. When Malis wrote that she wanted to become a doctor but couldn’t afford the college fees, Neary found a part-time job at the weekends and started sending her money.',
])}

${figure('hemisphere-seasons.svg', 'ផែនដីមានខ្សែអេក្វាទ័រ៖ អឌ្ឍគោលខាងជើង (Cambodia, Japan, Europe) និងអឌ្ឍគោលខាងត្បូង (Australia, New Zealand); ប្រអប់ពីរ៖ December–February = winter in the north / summer in New Zealand; June–August = summer in the north / winter in New Zealand; កំណត់ចំណាំ Cambodia is tropical: hot all year, with a rainy season and a dry season', 'រូប១១.២ រដូវនៅអឌ្ឍគោលខាងជើង និងខាងត្បូង')}

## ៣. វេយ្យាករណ៍៖ feel as though + by the time

${forms([
  ['អារម្មណ៍ (មិនពិត)', 'S + felt as though + S + had + V3', 'She felt as though she had lived there all her life.'],
  ['ការប្រៀបធៀប', '… as though + S + were + V-ing', 'The hills enclosed the city as though they were protecting it.'],
  ['មុនពេលមួយក្នុងអតីតកាល', 'By the time + S + V2, S + had + V3', 'By the time she went to university, she had made many friends.'],
  ['រយៈពេលមុនពេលនោះ', 'By the time + S + V2, S + had been + V-ing + for …', 'By the time she graduated, she had been living there for six years.'],
])}

### ឧទាហរណ៍៖ ផ្គូផ្គងតារាង A + B

${examples([
  ['The hills enclose Wellington **as though they want to protect it**.', ''],
  ['When Neary looks at the hills around Wellington, **she feels as though she is in the countryside**.', ''],
  ['When Neary is at the pagoda, **she feels as though she is back in Cambodia**.', ''],
  ['When Neary is with her classmates at university, **she feels as though she has been studying there all her life**.', ''],
  ['When Neary writes to Malis, **she feels as though she is talking to her**.', ''],
])}

### ចំណុចសំខាន់៖ get used to + noun / V-ing

- *She **got used to** the cold.* · *She **got used to** speaking English every day.*
- ខុសពី **used to + V** (ធ្លាប់ធ្វើពីមុន)៖ *She **used to** live in Battambang.* — មើលលម្អិតក្នុង Chapter 13។
`,
  practice: [
    ['Complete: *By the time she went to university, she ___ (learn) good English.*', '*had learned / had learnt*'],
    ['Complete: *When she writes to her sister, she feels as though she ___ (talk) to her.*', '*is talking* (ឬ *were talking*)'],
    ['Give three reasons why Neary felt at home in Wellington.', '*Her studies were a pleasure; she had many friends; Wellington was small, attractive and not crowded, and built by the water like Phnom Penh.*'],
    ['How did Neary keep in touch with Cambodian culture?', '*She visited a pagoda with Cambodian friends, continued to study Khmer and wrote letters to her sister.*'],
    ['If it is July, what season is it in New Zealand?', '*Winter.*'],
  ],
  keyPoints: [
    'feel as though + had V3 (unreal past) / is/were V-ing (comparison)។',
    'By the time + past simple, past perfect (continuous)។',
    'get used to + noun / V-ing = ស៊ាំនឹង · keep in touch with = រក្សាទំនាក់ទំនង។',
    'អឌ្ឍគោលខាងត្បូង៖ ខែមិថុនា–សីហា ជារដូវរងា។',
  ],
  questions: [
    mc('*By the time she went to university, she ___ many friends.*', [['had made', true], ['has made', false], ['makes', false], ['will make', false]], 'by the time + past → past perfect។'),
    mc('*She felt as though she ___ there all her life.*', [['had lived', true], ['lives', false], ['will live', false], ['has living', false]], 'feel as though + had V3។'),
    mc('*She soon got used to ___ English every day.*', [['speaking', true], ['speak', false], ['spoke', false], ['to speak', false]], 'get used to + V-ing។'),
    mc('What helped Neary keep Cambodian culture in her life?', [['visiting a pagoda and studying Khmer', true], ['forgetting her language', false], ['never meeting Cambodians', false], ['working in a factory', false]], 'pagoda + Khmer។'),
    mc('In New Zealand, December to February is …', [['summer', true], ['winter', false], ['the rainy season', false], ['the dry season', false]], 'អឌ្ឍគោលខាងត្បូង។'),
    mc('Why did Neary start a part-time job?', [['to send money so that her sister could study medicine', true], ['to buy a car', false], ['because she failed university', false], ['to pay for a holiday', false]], 'ជួយប្អូនស្រី។'),
    fillBlank('Complete: *Her English ___ improved, step by step.* (slowly, little by little)', ['gradually'], 'gradually = បន្តិចម្ដងៗ។'),
    fillBlank('Complete (one word): *She kept in ___ with her sister by writing letters.*', ['touch'], 'keep in touch។'),
    trueFalse('Wellington is a very crowded industrial city.', false, 'neither crowded nor industrial។'),
    match('Match the halves.', [['When she is at the pagoda,', 'she feels as though she is back in Cambodia.'], ['When she writes to Malis,', 'she feels as though she is talking to her.'], ['When she looks at the hills,', 'she feels as though she is in the countryside.'], ['The hills enclose the city', 'as though they were protecting it.']], 'as though។'),
  ],
});

const unit3 = lesson({
  title: 'Living Abroad (3): A Letter from New Zealand — Informal and Formal Replies',
  slug: 'eng-abroad-letter-from-new-zealand',
  minutes: 45,
  source: 'Chapter 11, Unit 3 (pp. 67–68)',
  objectives: [
    'អានលិខិតមិនផ្លូវការ (informal letter) ពីសាច់ញាតិ ហើយឆ្លើយសំណួរ។',
    'សរសេរលិខិតផ្លូវការអរគុណ/ឆ្លើយតបទៅរដ្ឋមន្ត្រី ឬអង្គការ។',
    'ប្រើ tense ផ្សេងៗក្នុងលិខិត (present perfect for news, past simple for events, future for plans)។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['minister', 'n.', 'រដ្ឋមន្ត្រី', 'I met the Minister for International Development.'],
  ['developing country', 'n.', 'ប្រទេសកំពុងអភិវឌ្ឍ', 'Cambodia is a developing country.'],
  ['invest', 'v.', 'វិនិយោគ', 'Companies may invest in Cambodia’s economy.'],
  ['promise', 'v./n.', 'សន្យា / ការសន្យា', 'They have promised to send the money.'],
  ['decorate', 'v.', 'តុបតែង', 'Richard decorated the kitchen.'],
  ['take-away (food)', 'n.', 'ម្ហូបខ្ចប់យកទៅផ្ទះ', 'We ate take-away food for a week.'],
  ['mess', 'n.', 'ភាពរញ៉េរញ៉ៃ', 'The kitchen was in a terrible mess.'],
  ['improvement', 'n.', 'ការកែលម្អ', 'The improvements to the hospital will take a year.'],
  ['journalist', 'n.', 'អ្នកកាសែត', 'They want to send a journalist to write an article.'],
])}

## ២. អាន៖ លិខិតពីនូវែលសេឡង់

${reading('An informal letter (original text)', [
  'Dear Malis,',
  'Thank you very much for your letter, which arrived a few weeks ago. I would have answered sooner, but I was very busy during the school holidays while the children were at home. Now they’re back at school and Tom and I are back at work.',
  'Last week I **met** the Minister for International Development and **told** her about your hospital. She was so friendly that I felt as if I had known her all my life! She knows that Cambodia is a developing country, and New Zealand **is interested** in helping. I **have** just **received** a letter from her office — you should receive the money they have promised by the end of May. Isn’t that wonderful?',
  'During the holidays we stayed in Wellington. It was sunny but very windy most of the time. Tom redecorated the kitchen, and for about a week it was such a mess that we ate take-away food — luckily there are very good Thai, Indian, Chinese and even Cambodian restaurants here.',
  'Write soon and let me know when the money arrives. All my love, Neary',
])}

${figure('informal-vs-formal-letter.svg', 'លិខិតពីរនៅជាប់គ្នា៖ ឆ្វេង INFORMAL — Dear Malis, friendly news, short forms (I’m, isn’t), exclamations!, ending All my love / Write soon; ស្ដាំ FORMAL — addresses and date, Dear Minister, full forms (I am, I would like to), polite and clear purpose, ending Yours sincerely + full name; ព្រួញបង្ហាញភាពខុសគ្នានីមួយៗ', 'រូប១១.៣ លិខិតមិនផ្លូវការ ធៀបនឹងលិខិតផ្លូវការ')}

## ៣. សរសេរលិខិតផ្លូវការឆ្លើយតប

Dr Malis បានទទួលលិខិតពីរដ្ឋមន្ត្រីថា៖ *We are very pleased to give fifty thousand US dollars to help with the improvements at your hospital. Please let us know how you will spend this money and when the work will be completed. When it is finished, we would like to send a journalist to take some photos and write an article.*

${reading('Model reply (formal)', [
  'Dear Minister,',
  'First of all, I would like to thank you and the government of New Zealand very much for your generous gift of fifty thousand US dollars.',
  'We plan to spend the money on three things: a new operating room, clean water for the whole hospital, and training for ten nurses. The building work will start in June, and we expect to complete all the improvements by the end of next year.',
  'We would be very happy to welcome your journalist when the work is finished. I will contact your office as soon as the new rooms are open.',
  'Thank you once again for your kindness. Yours sincerely, Dr Malis Keo',
])}

### ចំណុចសំខាន់៖ tense ក្នុងលិខិត

${table(
  ['ប្រើពេល', 'Tense', 'ឧទាហរណ៍'],
  [
    ['ព័ត៌មានថ្មីៗ (មិនប្រាប់ពេល)', 'present perfect', '*I have just received a letter.*'],
    ['ព្រឹត្តិការណ៍មានពេលច្បាស់', 'past simple', '*Last week I met the Minister.*'],
    ['ផែនការ', 'will / be going to / present continuous', '*The work will start in June.*'],
    ['សំណើគួរសម', 'would like to', '*I would like to thank you.*'],
  ],
)}

### កំហុស៖ សញ្ញាលុយ

ក្នុងលិខិតផ្លូវការ សរសេរចំនួនលុយឱ្យច្បាស់៖ *fifty thousand US dollars* ឬ *USD 50,000*។ ពាក្យ *dollars* មាន **s** ពេលច្រើនជាងមួយ។
`,
  practice: [
    ['Who is Tom, do you think?', '*Neary’s husband.*'],
    ['Why did Neary want to speak to the New Zealand Minister?', '*To tell her about her sister’s hospital and ask the government to help it.*'],
    ['What was the weather like in Wellington during the holidays?', '*It was sunny but very windy most of the time.*'],
    ['Why did the family eat take-away food?', '*Because Tom was redecorating the kitchen and it was in a mess.*'],
    ['Write the first sentence of a formal thank-you letter to an organisation that gave books to your school.', '*I would like to thank you very much for the two hundred books you kindly gave to our school library.*'],
  ],
  keyPoints: [
    'Informal letter៖ Dear + ឈ្មោះ · ព័ត៌មានផ្ទាល់ខ្លួន · short forms · All my love / Write soon។',
    'Formal reply៖ អរគុណ → ផែនការ (how/when) → ចម្លើយតបសំណើ → Yours sincerely។',
    'present perfect = ព័ត៌មានថ្មី · past simple = ពេលច្បាស់ · will = ផែនការ។',
    'minister · developing country · invest · promise · improvement · journalist។',
  ],
  questions: [
    mc('Which ending is suitable for a letter to your sister?', [['All my love', true], ['Yours faithfully', false], ['Yours sincerely, Dr …', false], ['I look forward to your reply, Sir', false]], 'informal ending។'),
    mc('*I ___ just ___ a letter from her office.*', [['have / received', true], ['had / receive', false], ['am / receiving', false], ['did / received', false]], 'present perfect + just។'),
    mc('*Last week I ___ the Minister.*', [['met', true], ['have met', false], ['meet', false], ['am meeting', false]], 'last week → past simple។'),
    mc('Why did the family eat take-away food?', [['The kitchen was being redecorated and was in a mess.', true], ['They didn’t like cooking.', false], ['The restaurants were closed.', false], ['They were in Cambodia.', false]], 'kitchen redecorated។'),
    mc('What does the Minister want to know in her letter?', [['how the money will be spent and when the work will be finished', true], ['how old Dr Malis is', false], ['the weather in Phnom Penh', false], ['the name of Neary’s children', false]], 'how and when។'),
    mc('Which is the best first line of a formal reply to the Minister?', [['I would like to thank you very much for your generous gift.', true], ['Hi! Thanks for the cash!', false], ['Hey Minister, guess what?', false], ['Thanks a lot, love Malis', false]], 'formal + polite។'),
    fillBlank('Complete: *Cambodia is a ___ country, so New Zealand wants to help.* (not yet fully developed)', ['developing'], 'developing country។'),
    fillBlank('Complete: *They want to send a ___ to write an article about the hospital.*', ['journalist', 'reporter'], 'journalist / reporter។'),
    trueFalse('An informal letter to a family member often uses short forms like *I’m* and *isn’t*.', true, 'informal style។'),
    match('Match the purpose with the tense.', [['recent news without a time', 'present perfect'], ['an event last week', 'past simple'], ['a plan for June', 'will / be going to'], ['a polite request', 'would like to']], 'tense ក្នុងលិខិត។'),
  ],
});

export const CHAPTER_11 = {
  title: 'Chapter 11: Living Abroad — ការរស់នៅបរទេស',
  description:
    'ភ្ញៀវមកពីនូវែលសេឡង់ ការសម្របខ្លួននៅប្រទេសថ្មី និងលិខិតមិនផ្លូវការ/ផ្លូវការ · វេយ្យាករណ៍៖ as/because/since, ever since, feel as though, by the time + past perfect និង tense ក្នុងលិខិត។',
  lessons: [unit1, unit2, unit3],
};
