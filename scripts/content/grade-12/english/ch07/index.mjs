// Chapter 7 — Funerals (textbook pp. 39–44)
// Units: 1 Sann's funeral · 2 At a funeral · 3 After the funeral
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
  title: 'Funerals (1): A Khmer Funeral — Customs and Making Suggestions',
  slug: 'eng-funerals-khmer-funeral',
  minutes: 40,
  source: 'Chapter 7, Unit 1 (pp. 39–40)',
  objectives: [
    'ពិពណ៌នាទំនៀមទម្លាប់បុណ្យសពខ្មែរជាភាសាអង់គ្លេសដោយគោរព។',
    'ប្រើពាក្យ coffin, cremation, relatives, custom, afford, speech ក្នុងប្រយោគ។',
    'ឆ្លើយតបទៅនឹងសេចក្ដីថ្លែងរបស់មិត្តដោយផ្ដល់ដំបូន្មាន (**You’d better …** / **You ought to …**)។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['funeral', 'n.', 'បុណ្យសព', 'Many people came to the funeral.'],
  ['coffin', 'n.', 'មឈូស', 'The coffin was simple but beautiful.'],
  ['cremate / cremation', 'v. / n.', 'បូជាសព / ការបូជាសព', 'In Cambodia, the body is usually cremated.'],
  ['relative', 'n.', 'សាច់ញាតិ', 'All the relatives came from the provinces.'],
  ['custom', 'n.', 'ទំនៀមទម្លាប់', 'It is our custom to invite monks.'],
  ['afford', 'v.', 'មានលទ្ធភាព', 'It depends on what the family can afford.'],
  ['make a speech', 'v.', 'ថ្លែងសុន្ទរកថា', 'His old boss made a speech about him.'],
  ['respect', 'n.', 'ការគោរព', 'Villagers come to show their respect.'],
  ['appropriate', 'adj.', 'សមរម្យ', 'It is appropriate to wear dark or white clothes.'],
  ['display', 'n.', 'ការតាំងបង្ហាញ', 'The flowers made quite a display!'],
])}

## ២. កិច្ចសន្ទនា៖ រូបថតបុណ្យសព

${dialogue('Looking at a photo (original dialogue)', [
  ['Lisa', 'Phew, it’s hot today!'],
  ['Chanthy', 'You’d better sit under the fan. Here — this is a photo of my grandfather’s funeral last year.'],
  ['Lisa', 'Is that the coffin with the flowers?'],
  ['Chanthy', 'Yes. The photo was taken on the third day, when the body was taken to the pagoda to be cremated.'],
  ['Lisa', 'Do Khmer funerals always last three days?'],
  ['Chanthy', 'Not always. It’s our custom to keep the body at home for a few days while monks pray, but it also depends on what the family can afford. Relatives, friends and neighbours all come to show respect, so it can be expensive.'],
  ['Lisa', 'Why are some people wearing only white?'],
  ['Chanthy', 'They are close family. White is the colour of mourning in Cambodia. Some of them have shaved their heads too.'],
  ['Lisa', 'And who is the man making a speech?'],
  ['Chanthy', 'My grandfather’s best friend. He told everyone about his life.'],
])}

${figure('khmer-funeral-steps.svg', 'ដ្យាក្រាមលំដាប់ ៥ ជំហាន (មានរូបតំណាងសាមញ្ញ)៖ 1 at home — the body is washed and placed in a coffin; monks chant and relatives visit (several days); 2 procession — the coffin is carried to the pagoda; 3 cremation; 4 the ashes and bones are collected and kept in a stupa (chedey) or at home; 5 ceremonies on the 7th and 100th day to make merit; កំណត់ចំណាំ «customs differ between families and regions»', 'រូប៧.១ លំដាប់បុណ្យសពខ្មែរ (ទម្រង់ទូទៅ — ទំនៀមខុសគ្នាតាមគ្រួសារ និងតំបន់)')}

## ៣. ផ្ដល់ការឆ្លើយតបសមរម្យ

នៅពេលមិត្តប្រាប់ពីស្ថានភាព ឬបញ្ហារបស់គេ យើងអាចឆ្លើយតបដោយ **ដំបូន្មាន**៖

${table(
  ['Statement', 'Appropriate response'],
  [
    ['*I’m feeling very hungry.*', '*Then you’d better eat something quickly.*'],
    ['*My sister’s in hospital.*', '*You ought to visit her this afternoon.*'],
    ['*I want to find out about the National Museum.*', '*You’d better look on its website or go there.*'],
    ['*I’m not very good at writing.*', '*You should practise a little every day.*'],
    ['*My brother’s addicted to cigarettes.*', '*He’d better see a doctor — he ought to stop now.*'],
    ['*I’ve got an English test tomorrow.*', '*You’d better not stay up late tonight.*'],
  ],
)}

### ចំណុចសំខាន់៖ ពាក្យសមរម្យពេលមានការបាត់បង់

- *I’m so sorry for your loss.* — ខ្ញុំសោកស្ដាយចំពោះការបាត់បង់របស់អ្នក។
- *My deepest sympathy to you and your family.* — ខ្ញុំសូមចូលរួមរំលែកទុក្ខយ៉ាងជ្រាលជ្រៅ។
- *He will be greatly missed.* — គាត់នឹងត្រូវបាននឹករលឹកជានិច្ច។

### ឧទាហរណ៍៖ ប្រយោគពិពណ៌នាទំនៀមទម្លាប់

${examples([
  ['It is **appropriate** to wear black, white or dark clothes at a funeral.', ''],
  ['The body **is** usually **cremated** at the pagoda.', 'passive សម្រាប់ទំនៀម'],
  ['How long a funeral lasts **depends on** the family’s wishes and what it can **afford**.', ''],
])}
`,
  practice: [
    ['Respond with advice: *“I’m feeling very tired.”*', '*You’d better have a rest / go to bed early.*'],
    ['Why can Khmer funerals be expensive?', '*Because relatives, friends and neighbours all come to show respect, and the family usually provides food and invites monks for several days.*'],
    ['What colour shows mourning in Cambodia, and who usually wears it?', '*White — usually the close relatives of the person who has died.*'],
    ['Say something appropriate to a friend whose grandmother has just died.', '*I’m so sorry for your loss. Is there anything I can do to help?*'],
    ['Write two sentences describing a funeral custom in your area (use a passive verb).', 'ឧទាហរណ៍៖ *In my village, the monks are invited to the house every evening. The ashes are kept in a small stupa at the pagoda.*'],
  ],
  keyPoints: [
    'funeral · coffin · cremation · relatives · custom · afford · make a speech · mourning។',
    'បុណ្យសពខ្មែរ៖ ធ្វើនៅផ្ទះ (ព្រះសង្ឃសូត្រ) → ដង្ហែទៅវត្ត → បូជា → រក្សាអដ្ឋិធាតុ → បុណ្យ ៧ថ្ងៃ ១០០ថ្ងៃ។',
    'ពណ៌សជាពណ៌កាន់ទុក្ខសម្រាប់សាច់ញាតិជិតស្និទ្ធ។',
    'ឆ្លើយតបដោយ had better / ought to / should + V; ពេលកាន់ទុក្ខ៖ I’m so sorry for your loss.',
  ],
  questions: [
    mc('In Cambodia, what is usually done with the body at the pagoda?', [['It is cremated.', true], ['It is sent abroad.', false], ['It is kept forever in the house.', false], ['It is put in the river.', false]], 'cremation = ការបូជាសព។'),
    mc('Which colour do close relatives often wear at a Khmer funeral?', [['white', true], ['red', false], ['bright yellow', false], ['green', false]], 'ពណ៌សជាពណ៌កាន់ទុក្ខ។'),
    mc('*I’ve got an English test tomorrow.* — Best response:', [['You’d better review your notes tonight.', true], ['You’d better to sleep late.', false], ['You ought watch a film.', false], ['Then you had better not study.', false]], 'ដំបូន្មានសមរម្យ + ទម្រង់ត្រឹមត្រូវ។'),
    mc('What is the most appropriate thing to say to someone whose father has died?', [['I’m so sorry for your loss.', true], ['Congratulations!', false], ['Have a nice day!', false], ['That’s funny.', false]], 'ពាក្យរំលែកទុក្ខ។'),
    mc('*How long a funeral lasts ___ what the family can afford.*', [['depends on', true], ['depends of', false], ['depend at', false], ['is depending in', false]], 'depend on។'),
    mc('A box in which a dead body is placed is a …', [['coffin', true], ['stupa', false], ['speech', false], ['custom', false]], 'coffin = មឈូស។'),
    fillBlank('Complete: *All the ___ — aunts, uncles and cousins — came to the funeral.*', ['relatives'], 'relatives = សាច់ញាតិ។'),
    fillBlank('Complete: *His best friend made a ___ about his life.*', ['speech'], 'make a speech។'),
    trueFalse('Funeral customs are exactly the same in every Cambodian family.', false, 'ទំនៀមខុសគ្នាតាមគ្រួសារ និងតំបន់។'),
    match('Match the statement with the appropriate response.', [['My sister’s in hospital.', 'You ought to visit her.'], ['I’m very hungry.', 'You’d better eat something.'], ['I’m not good at writing.', 'You should practise every day.'], ['I feel cold.', 'You’d better put on a jacket.']], 'ការឆ្លើយតបដោយដំបូន្មាន។'),
  ],
});

const unit2 = lesson({
  title: 'Funerals (2): At a Funeral — Reading for Main Ideas',
  slug: 'eng-funerals-main-ideas',
  minutes: 40,
  source: 'Chapter 7, Unit 2 (pp. 40–42)',
  objectives: [
    'អានអត្ថបទបែបទស្សនវិជ្ជា ហើយផ្គូផ្គងកថាខណ្ឌនីមួយៗជាមួយ **គំនិតសំខាន់** (main idea) របស់វា។',
    'ពន្យល់គំនិត «ធាតុទាំងបួន» (earth, water, fire, air) ជាភាសាអង់គ្លេស។',
    'សរសេរ **topic sentence** សម្រាប់កថាខណ្ឌ។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['ceremony', 'n.', 'ពិធី', 'A funeral is a regular ceremony in our culture.'],
  ['tradition', 'n.', 'ប្រពៃណី', 'We learn from our ancient traditions.'],
  ['element', 'n.', 'ធាតុ', 'The body is made up of four elements.'],
  ['bone / ash', 'n.', 'ឆ្អឹង / ផេះ', 'After the cremation, only bones and ash remain.'],
  ['scatter', 'v.', 'ពង្រាយ / បាចសាច', 'The ashes were scattered on the river.'],
  ['examine', 'v.', 'ពិនិត្យ / ពិចារណា', 'Let us examine who we really are.'],
  ['recognise', 'v.', 'ទទួលស្គាល់ / ស្គាល់ឃើញ', 'We may begin to recognise something else.'],
  ['mind', 'n.', 'ចិត្ត / គំនិត', 'We should examine both our body and our mind.'],
])}

## ២. អាន៖ អ្វីដែលបុណ្យសពបង្រៀនយើង

${reading('What a funeral can teach us (original text — four paragraphs)', [
  '**(a)** In Cambodia, a funeral is not a rare event. Every family attends many funerals during their lives, and each one is part of our old culture and traditions. If we pay attention, we can learn something from them.',
  '**(b)** At the cremation, someone we knew — someone who talked, laughed and worked beside us — becomes bone and ash. The old idea is that the body is made of **four elements**: earth, water, fire and air. When it is burned, it returns to them. The ashes may go into a river, the wind or the ground.',
  '**(c)** Standing at a funeral, we naturally think about our own lives. We arrive in this world with nothing and we leave with nothing. So what is the meaning of our life? People have asked this question for thousands of years, and the Buddha gave his own answer.',
  '**(d)** Whatever is born will die — that is the story of the body. But if we look carefully at who we are, and do not believe that we are only our body, we may begin to notice something that is not simply born and does not simply die.',
])}

${figure('four-elements.svg', 'រង្វង់បួនជុំវិញរូបមនុស្សគ្រោងនៅកណ្ដាល៖ earth (ដី) — bones and flesh; water (ទឹក) — blood and other liquids; fire (ភ្លើង) — body heat; air (ខ្យល់) — breath; ព្រួញពីមនុស្សត្រឡប់ទៅធាតុនីមួយៗ «after cremation, the body returns to the four elements»', 'រូប៧.២ គំនិតបុរាណអំពីធាតុទាំងបួន')}

## ៣. ជំនាញអាន៖ រក main idea

${table(
  ['ជំហាន', 'អ្វីត្រូវធ្វើ'],
  [
    ['1', 'អានកថាខណ្ឌទាំងមូលលឿនៗ (skim) — កុំឈប់នៅពាក្យដែលមិនស្គាល់'],
    ['2', 'មើល **ប្រយោគទីមួយ** និង **ប្រយោគចុងក្រោយ** — ច្រើនតែមាន main idea'],
    ['3', 'សួរ៖ *What is this paragraph mostly about?*'],
    ['4', 'ជ្រើសចម្លើយដែលគ្របដណ្ដប់ **កថាខណ្ឌទាំងមូល** មិនមែនតែព័ត៌មានលម្អិតមួយ'],
  ],
)}

### ឧទាហរណ៍៖ ផ្គូផ្គងកថាខណ្ឌ និង main idea

- **(a)** → *We can learn something from a Khmer funeral.*
- **(b)** → *The body is made up of the four elements.*
- **(c)** → *Funerals can make us think about what life means.*
- **(d)** → *There is something which is not born and does not die.*

### ចំណុចសំខាន់៖ Topic sentence

**Topic sentence** ជាប្រយោគ (ច្រើនតែទីមួយ) ដែលប្រាប់ main idea នៃកថាខណ្ឌ។ ប្រយោគផ្សេងទៀតគាំទ្រវាដោយឧទាហរណ៍ ឬការពន្យល់។ ឧ. *A Khmer funeral is both a ceremony and a lesson.* → បន្ទាប់មកពន្យល់ថាហេតុអ្វី។

### ឧទាហរណ៍៖ ពាក្យសួរត្រឡប់

${examples([
  ['*Why should we be able to learn something from Khmer funerals?* — Because they are a regular part of our culture and tradition.', ''],
  ['*How does our body return to the four elements?* — When it is cremated, it becomes ash, heat, gas and water again.', ''],
])}
`,
  practice: [
    ['What is the main idea of paragraph (b)?', '*The body is made up of four elements, and it returns to them after cremation.*'],
    ['Name the four elements in English and Khmer.', '*earth (ដី), water (ទឹក), fire (ភ្លើង), air (ខ្យល់)*'],
    ['Complete: *A Khmer funeral is both a ___ and part of our ___ .*', '*ceremony … culture / tradition*'],
    ['What does *We come into the world with nothing and we leave with nothing* mean?', '*We cannot take money or things with us when we die, so material things are not the most important part of life.*'],
    ['Write a topic sentence for a paragraph about the Pchum Ben festival.', 'ឧទាហរណ៍៖ *Pchum Ben is a festival when Cambodians remember and make offerings for their ancestors.*'],
  ],
  keyPoints: [
    'Main idea = គំនិតសំខាន់នៃកថាខណ្ឌទាំងមូល — ច្រើនតែនៅក្នុងប្រយោគទីមួយ (topic sentence)។',
    'ធាតុទាំងបួន៖ earth, water, fire, air។',
    'skim (អានលឿនរកគំនិតទូទៅ) មុននឹង scan (រកព័ត៌មានលម្អិត)។',
    'ceremony · tradition · element · ash · scatter · examine · recognise។',
  ],
  questions: [
    mc('The main idea of a paragraph is usually found in …', [['the topic sentence, often the first sentence', true], ['the longest word', false], ['the last word only', false], ['the title of the book', false]], 'topic sentence។'),
    mc('Which list shows the four elements?', [['earth, water, fire, air', true], ['wood, metal, stone, glass', false], ['sun, moon, stars, sky', false], ['bone, ash, smoke, dust', false]], 'ធាតុទាំងបួន។'),
    mc('Which is the best main idea for: *We arrive with nothing and leave with nothing. What does our life mean?*', [['Funerals make us think about the meaning of life.', true], ['Funerals are expensive.', false], ['Monks wear orange.', false], ['People like to travel.', false]], 'គំនិតសំខាន់គឺអត្ថន័យជីវិត។'),
    mc('*Skimming* a text means …', [['reading quickly to get the general idea', true], ['reading every word very slowly', false], ['looking for one number only', false], ['translating every sentence', false]], 'skim = អានលឿនរកគំនិតទូទៅ។'),
    mc('After a cremation, what remains?', [['bones and ash', true], ['the coffin', false], ['the flowers', false], ['nothing at all', false]], 'bone and ash។'),
    mc('*The ashes were ___ on the river.* (spread over an area)', [['scattered', true], ['examined', false], ['recognised', false], ['cremated', false]], 'scatter = បាចសាច។'),
    fillBlank('Complete: *A funeral reminds us that we are alive now and will ___ one day.* (opposite of live)', ['die'], 'live ↔ die។'),
    fillBlank('Complete: *If we want to examine ourselves, we must examine both our body and our ___ .*', ['mind'], 'body and mind។'),
    trueFalse('A good main idea describes only one small detail of the paragraph.', false, 'main idea គ្របដណ្ដប់កថាខណ្ឌទាំងមូល។'),
    match('Match each paragraph with its main idea.', [['Paragraph (a)', 'We can learn something from a Khmer funeral.'], ['Paragraph (b)', 'The body is made up of four elements.'], ['Paragraph (c)', 'Funerals make us think about what life means.'], ['Paragraph (d)', 'Something is not born and does not die.']], 'ផ្គូផ្គង main ideas។'),
  ],
});

const unit3 = lesson({
  title: 'Funerals (3): After the Funeral — Reported Speech',
  slug: 'eng-funerals-reported-speech',
  minutes: 45,
  source: 'Chapter 7, Unit 3 (pp. 43–44)',
  objectives: [
    'អានរឿងអំពីភាពសោកសៅក្រោយការបាត់បង់ និងការលួងលោមចិត្ត។',
    'ប្ដូរពី **direct speech** ទៅ **reported speech** (statements, questions)។',
    'អនុវត្តការប្ដូរ tense (backshift) និងសព្វនាម/ពាក្យពេលវេលា។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['shock / shocked', 'n. / adj.', 'ការតក់ស្លុត / តក់ស្លុត', 'His death came as a shock.'],
  ['permanent', 'adj.', 'អចិន្ត្រៃយ៍', 'Nothing is permanent.'],
  ['accept', 'v.', 'ទទួលយក', 'It was hard to accept that he had gone.'],
  ['hold onto', 'phr. v.', 'កាន់ជាប់ / មិនព្រមលែង', 'We suffer because we hold onto things.'],
  ['let go', 'phr. v.', 'លែង / ដោះលែង', 'When we let go, the mind becomes clear.'],
  ['pond', 'n.', 'ស្រះ', 'The mind is like a deep pond.'],
  ['reflect', 'v.', 'ឆ្លុះបញ្ចាំង', 'Clear water reflects everything like a mirror.'],
  ['truth', 'n.', 'សច្ចៈ / ការពិត', 'The Buddha taught four truths.'],
])}

## ២. អាន៖ ក្រោយបុណ្យសព

${reading('A conversation at the pagoda (original text)', [
  'After her husband’s funeral, Sophal felt very sad. Although he had been ill for a long time, his death still came as a shock. Her mother said, “It’s natural to feel like this, but the feeling won’t last forever.”',
  '“I felt the same when your father died,” her mother told her. “I used to go to the pagoda, because it was quiet there. One day a monk asked me, ‘Why are you so sad?’ I answered, ‘Because I have lost the person I loved.’”',
  '“The monk said, ‘Our mind is like a deep pond. Thoughts and feelings jump about like fish and make the water muddy. When we let them settle, the water becomes clear and reflects everything like a mirror.’”',
])}

## ៣. វេយ្យាករណ៍៖ Reported speech

ពេលយើង **រាយការណ៍** ពាក្យដែលអ្នកដទៃបាននិយាយ (ជាពិសេសក្រោយ *said / told / asked*) tense ច្រើនតែ **ថយក្រោយមួយជំហាន** (backshift)។

${table(
  ['Direct speech', 'Reported speech'],
  [
    ['present simple — *“I **feel** sad.”*', 'past simple — She said (that) she **felt** sad.'],
    ['present continuous — *“I **am looking** for you.”*', 'past continuous — He said he **was looking** for me.'],
    ['present perfect — *“I **have lost** my ring.”*', 'past perfect — She said she **had lost** her ring.'],
    ['past simple — *“I **felt** the same.”*', 'past perfect — She said she **had felt** the same.'],
    ['will — *“It **won’t last**.”*', 'would — She said it **wouldn’t last**.'],
    ['can — *“I **can** help.”*', 'could — He said he **could** help.'],
  ],
)}

${figure('reported-speech-backshift.svg', 'ជណ្ដើរបីជាន់ដែលមានព្រួញចុះក្រោម៖ present → past; present perfect / past → past perfect; will → would, can → could, may → might; ខាងស្ដាំ ប្ដូរពាក្យ៖ now → then, today → that day, tomorrow → the next day, yesterday → the day before, here → there, this → that', 'រូប៧.៣ ការប្ដូរ tense និងពាក្យពេលវេលាក្នុង reported speech')}

### សំណួរក្នុង reported speech

${forms([
  ['Wh- question', 'asked + (O) + wh-word + S + V (គ្មាន do/did, គ្មាន ?)', '“Why are you so sad?” → A monk asked her why she was so sad.'],
  ['Yes/No question', 'asked + (O) + if / whether + S + V', '“Is it permanent?” → She asked if it was permanent.'],
  ['ពាក្យបញ្ជា / សំណើ', 'told / asked + O + (not) to + V', '“Don’t worry.” → She told me not to worry.'],
])}

### កំហុស៖ said ឬ told?

- **said** + (that) + clause៖ *She **said** that she was tired.* (✘ *said me*)
- **told** + មនុស្ស + clause៖ *She **told me** that she was tired.*
- សំណួររាយការណ៍ **គ្មានលំដាប់សំណួរ**៖ ✘ *He asked why ~~was I~~ sad.* ✔ *He asked why **I was** sad.*

### ឧទាហរណ៍

${examples([
  ['“It’s usual to feel shocked,” her mother said. → Her mother said (that) **it was** usual to feel shocked.', ''],
  ['“I felt the same way.” → She told Sophal (that) **she had felt** the same way.', ''],
  ['“Afraid of what?” Sophal asked her mother. → Sophal asked her mother **what she was** afraid of.', ''],
])}
`,
  practice: [
    ['Report: *“Nothing lasts forever,” the monk said.*', '*The monk said (that) nothing lasted forever.*'],
    ['Report: *“Why are you looking so sad?” a monk asked me.*', '*A monk asked me why I was looking so sad.*'],
    ['Report: *“Did you go to the pagoda?” she asked.*', '*She asked if / whether I had gone to the pagoda.*'],
    ['Report: *“I will come back tomorrow,” he said.*', '*He said (that) he would come back the next day.*'],
    ['Correct: *She said me that she was tired.*', '*She told me that she was tired.* / *She said that she was tired.*'],
  ],
  keyPoints: [
    'Reported speech៖ present → past · past/present perfect → past perfect · will → would · can → could។',
    'now → then · today → that day · tomorrow → the next day · yesterday → the day before។',
    'Questions៖ asked + wh-word/if + S + V (លំដាប់ប្រយោគធម្មតា)។',
    'said (that) … · told + someone (that) … · told/asked + someone + to V។',
  ],
  questions: [
    mc('*“I feel tired,” she said.* → *She said that she ___ tired.*', [['felt', true], ['feels', false], ['has felt', false], ['will feel', false]], 'present → past។'),
    mc('*“I have lost my ring,” he said.* → *He said he ___ his ring.*', [['had lost', true], ['has lost', false], ['lost', false], ['loses', false]], 'present perfect → past perfect។'),
    mc('*“Why are you sad?” the monk asked.* → *The monk asked ___ .*', [['why I was sad', true], ['why was I sad', false], ['why am I sad?', false], ['why I am sad?', false]], 'លំដាប់ប្រយោគ + backshift។'),
    mc('*“Will you come?” she asked me.* → *She asked me ___ .*', [['if I would come', true], ['will I come', false], ['if would I come', false], ['that I will come', false]], 'yes/no → if + S + would។'),
    mc('Which sentence is correct?', [['He told me that he was busy.', true], ['He said me that he was busy.', false], ['He told that he was busy.', false], ['He said to me he is busy yesterday.', false]], 'told + someone។'),
    mc('*“I’ll see you tomorrow.”* → *He said he would see me ___ .*', [['the next day', true], ['tomorrow ago', false], ['yesterday', false], ['the day before', false]], 'tomorrow → the next day។'),
    fillBlank('Report (one word): *“I can help,” he said.* → *He said he ___ help.*', ['could'], 'can → could។'),
    fillBlank('Report (one word): *“Don’t worry,” she told me.* → *She told me not ___ worry.*', ['to'], 'told + O + not to + V។'),
    trueFalse('In reported questions we still use the question order (e.g. *asked why was I sad*).', false, 'ប្រើលំដាប់ធម្មតា៖ why I was sad។'),
    match('Match the direct word with the reported word.', [['today', 'that day'], ['yesterday', 'the day before'], ['here', 'there'], ['will', 'would']], 'ការប្ដូរពាក្យ។'),
  ],
});

export const CHAPTER_07 = {
  title: 'Chapter 7: Funerals — បុណ្យសព',
  description:
    'ទំនៀមបុណ្យសពខ្មែរ អ្វីដែលបុណ្យសពបង្រៀនយើង និងការលួងលោមចិត្ត · ជំនាញ៖ ឆ្លើយតបដោយដំបូន្មាន រក main idea · វេយ្យាករណ៍៖ reported speech (statements, questions)។',
  lessons: [unit1, unit2, unit3],
};
