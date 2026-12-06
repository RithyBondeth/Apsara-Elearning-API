// Chapter 12 — Cambodian History (textbook pp. 69–74)
// Units: 1 How history is born · 2 Angkor · 3 Protecting our heritage
// The online copy of the textbook ends after Unit 2 (p. 71), so Unit 3 is an
// original lesson written from the chapter title and the Unit 1 reading theme.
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
  title: 'Cambodian History (1): How History Is Born — Evidence, Legends and for/since',
  slug: 'eng-history-how-history-is-born',
  minutes: 40,
  source: 'Chapter 12, Unit 1 (pp. 69–70)',
  objectives: [
    'ពន្យល់ពីរបៀបដែលអ្នកប្រវត្តិវិទូដឹងពីអតីតកាល (សិលាចារឹក ឯកសារបរទេស បុរាណវត្ថុ)។',
    'បែងចែក **legend** (រឿងព្រេង) ពី **history** (ប្រវត្តិសាស្ត្រមានភស្តុតាង)។',
    'ប្រើ **for + រយៈពេល** និង **since + ចំណុចពេល** ជាមួយ present perfect។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['legend', 'n.', 'រឿងព្រេង', 'The legend of Kaundinya explains how the kingdom began.'],
  ['evidence', 'n.', 'ភស្តុតាង', 'Inscriptions give us evidence about the past.'],
  ['inscription', 'n.', 'សិលាចារឹក', 'The oldest Khmer inscription is from the 7th century.'],
  ['Sanskrit', 'n.', 'ភាសាសំស្ក្រឹត', 'Many early inscriptions are in Sanskrit.'],
  ['occupy', 'v.', 'កាន់កាប់ / រស់នៅលើ', 'People have occupied this land for thousands of years.'],
  ['irrigate', 'v.', 'ស្រោចស្រព (ដោយប្រព័ន្ធទឹក)', 'Farmers irrigated their fields with canals.'],
  ['archaeologist', 'n.', 'អ្នកបុរាណវិទ្យា', 'Archaeologists dig the ground to learn about the past.'],
  ['conflict (with)', 'v.', 'ផ្ទុយគ្នា (នឹង)', 'Some stories conflict with other evidence.'],
])}

## ២. អាន៖ តើប្រវត្តិសាស្ត្រកើតឡើងយ៉ាងដូចម្ដេច?

${reading('How do we know? (original text)', [
  'People have lived in the land that is now Cambodia **for** thousands of years, but written history began much later. Our earliest written evidence comes from two places: stone inscriptions in **Sanskrit** and old Khmer, and reports by **Chinese** visitors and officials who came to the kingdom they called *Funan*.',
  'One famous story says that an Indian Brahmin called **Kaundinya** arrived by sea and married **Soma**, the daughter of a Naga king. Together they founded a new state. This is a **legend**, not history: it tells us something true — that ideas from India, such as Hinduism, writing and new forms of government, reached the region early — but we cannot prove that the people in the story really lived.',
  'To build real history we need **evidence**. Archaeologists dig the ground and find tools, pottery and the remains of canals, which show that early farmers were already **irrigating** their rice fields. Historians compare inscriptions with Chinese records, and when the sources **conflict with** each other, they look for more evidence. History is not finished: it is still being written today.',
])}

${figure('history-evidence-sources.svg', 'រូបបួនប្រអប់ ព្រួញទាំងអស់ចូលទៅកណ្ដាល "HISTORY": (1) stone inscription — Sanskrit & old Khmer; (2) Chinese records — reports about Funan; (3) archaeology — digging, pottery, canals; (4) temples & art — carvings show daily life; ប្រអប់ពណ៌ប្រផេះខាងក្រៅ "legend (e.g. Kaundinya & Soma) — a story, not proof"', 'រូប១២.១ ប្រភពនៃភស្តុតាងប្រវត្តិសាស្ត្រ')}

## ៣. វេយ្យាករណ៍៖ for និង since

${forms([
  ['រយៈពេល (how long)', 'have/has + V3 + for + period', 'People have lived here for thousands of years.'],
  ['ចំណុចចាប់ផ្ដើម (since when)', 'have/has + V3 + since + point in time', 'Farmers have irrigated their fields since the time of Funan.'],
  ['since + ឃ្លា (past simple)', '… since + S + V2', 'We have learned much more since Angkor was reclaimed from the jungle.'],
])}

${figure('for-since-history.svg', 'បន្ទាត់ពេលវេលាផ្ដេក ពី "1st century AD" ដល់ "NOW"៖ ធ្នូពណ៌ខៀវគ្របលើរយៈពេលទាំងមូល សរសេរ "for about 2,000 years" (= length); ចំណុចពណ៌ក្រហមនៅ "the time of Funan" ព្រួញទៅ NOW សរសេរ "since the time of Funan" (= starting point)', 'រូប១២.២ for = រយៈពេល · since = ចំណុចចាប់ផ្ដើម')}

### ឧទាហរណ៍

${examples([
  ['Hindus and Buddhists lived together **for** many centuries.', 'ហិណ្ឌូ និងពុទ្ធសាសនិកបានរស់នៅជាមួយគ្នាអស់ជាច្រើនសតវត្ស។'],
  ['Historians have studied these inscriptions **since** the early 20th century.', 'អ្នកប្រវត្តិវិទូសិក្សាសិលាចារឹកទាំងនេះតាំងពីដើមសតវត្សទី២០។'],
  ['Cambodian farmers have grown rice **for** more than two thousand years.', 'កសិករខ្មែរបានដាំស្រូវអស់រយៈពេលជាងពីរពាន់ឆ្នាំ។'],
])}

### កំហុស៖ for ≠ since

- ❌ *We have lived here **since** ten years.* → ✅ *… **for** ten years.*
- ❌ *She has studied history **for** 2020.* → ✅ *… **since** 2020.*
`,
  practice: [
    ['Fill in: *People have occupied what is now Cambodia ___ thousands of years.*', '*for*'],
    ['Fill in: *Farmers have irrigated their land ___ the time of Funan.*', '*since*'],
    ['Why is the story of Kaundinya called a legend, not history?', '*Because we have no evidence that the people in it really lived; it is a traditional story.*'],
    ['Name two kinds of written evidence about early Cambodia.', '*Stone inscriptions (in Sanskrit and old Khmer) and records written by Chinese visitors.*'],
    ['What do archaeologists do?', '*They dig the ground and study objects such as tools, pottery and canals to learn about the past.*'],
  ],
  keyPoints: [
    'for + រយៈពេល (ten years, centuries) · since + ចំណុចពេល (802, the time of Funan)។',
    'legend = រឿងព្រេង (គ្មានភស្តុតាង) · history = ផ្អែកលើភស្តុតាង។',
    'ប្រភព៖ inscriptions (Sanskrit/Khmer), Chinese records, archaeology, temples។',
    'Kaundinya + Soma (Naga princess) = រឿងព្រេងកំណើត Funan។',
  ],
  questions: [
    mc('*People have lived here ___ thousands of years.*', [['for', true], ['since', false], ['ago', false], ['during', false]], 'for + period។'),
    mc('*Historians have studied the stones ___ 1900.*', [['since', true], ['for', false], ['ago', false], ['from', false]], 'since + point in time។'),
    mc('Which is a legend rather than history?', [['Kaundinya marrying the daughter of the Naga king', true], ['the remains of ancient canals', false], ['a dated stone inscription', false], ['pottery found by archaeologists', false]], 'legend = គ្មានភស្តុតាង។'),
    mc('In which languages are many early inscriptions written?', [['Sanskrit and old Khmer', true], ['English and French', false], ['Thai and Lao', false], ['Chinese only', false]], 'Sanskrit + Khmer។'),
    mc('What did the Chinese call the early kingdom in the Mekong delta area?', [['Funan', true], ['Angkor', false], ['Champa', false], ['Ayutthaya', false]], 'Funan។'),
    mc('What does the legend tell us that is probably true?', [['Ideas from India reached the region early.', true], ['Nagas really existed.', false], ['Kaundinya built Angkor Wat.', false], ['Cambodia had no farmers.', false]], 'Indian influence។'),
    fillBlank('Complete: *An ___ studies the past by digging and examining old objects.*', ['archaeologist'], 'archaeologist។'),
    fillBlank('Complete (one word): *We need ___ (proof) before we can call a story history.*', ['evidence', 'proof'], 'evidence។'),
    trueFalse('The history of Cambodia is completely finished and nothing new can be learned.', false, 'History is still being written។'),
    match('Match the source with what it tells us.', [['stone inscriptions', 'what kings and temples recorded'], ['Chinese records', 'what foreign visitors saw'], ['old canals', 'how farmers irrigated rice'], ['a legend', 'a traditional story of beginnings']], 'ប្រភពប្រវត្តិសាស្ត្រ។'),
  ],
});

const unit2 = lesson({
  title: 'Cambodian History (2): Angkor — Rise and Decline of an Empire',
  slug: 'eng-history-angkor',
  minutes: 45,
  source: 'Chapter 12, Unit 2 (pp. 71–72)',
  objectives: [
    'និយាយពីការចាប់ផ្ដើម ការរីកចម្រើន និងការធ្លាក់ចុះនៃអង្គរ ជាភាសាអង់គ្លេស។',
    'ប្រើ **because / because of** និង **so as to / in order to** ដើម្បីពន្យល់មូលហេតុ និងគោលបំណង។',
    'ប្រើ **though / although** ដើម្បីបង្ហាញភាពផ្ទុយ។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['god-king (devaraja)', 'n.', 'ទេវរាជ', 'Jayavarman II was declared a god-king in 802.'],
  ['ceremony', 'n.', 'ពិធី', 'A Hindu ceremony was held on Phnom Kulen.'],
  ['take advantage of', 'v.', 'ទាញយកប្រយោជន៍ពី', 'The king took advantage of the water from the lake.'],
  ['reservoir (baray)', 'n.', 'អាងស្តុកទឹក (បារាយណ៍)', 'The West Baray is a huge reservoir.'],
  ['essential', 'adj.', 'ចាំបាច់បំផុត', 'Water was essential to the economy.'],
  ['collapse', 'v./n.', 'ដួលរលំ', 'Why did the empire collapse?'],
  ['threaten', 'v.', 'គំរាមកំហែង', 'Enemies threatened Angkor.'],
  ['abandon', 'v.', 'បោះបង់ចោល', 'The capital was later abandoned.'],
])}

## ២. កិច្ចសន្ទនា៖ តើអង្គរចាប់ផ្ដើមនៅពេលណា?

${dialogue('At home after school (original dialogue)', [
  ['Dara', 'Mum, when did the Angkor period start?'],
  ['Mrs Chan', 'Most historians say **802**. In that year Jayavarman the Second held a ceremony on Phnom Kulen and was declared a *devaraja*, or god-king, and an independent ruler.'],
  ['Dara', 'Why did the kings build their capital near the Tonle Sap?'],
  ['Mrs Chan', '**Because of** the water. They built huge reservoirs and canals **so as to** grow rice even in the dry season.'],
  ['Dara', 'So water made Angkor rich?'],
  ['Mrs Chan', 'Exactly. With more rice they could feed more people and build bigger temples — Angkor Wat was built in the 12th century by Suryavarman the Second.'],
  ['Dara', 'Then why did it decline?'],
  ['Mrs Chan', 'There were several reasons. **Although** the empire was strong, the water system slowly failed. Enemies attacked too — the Chams captured Angkor in **1177**, **though** Jayavarman the Seventh drove them out a few years later and built Angkor Thom. In the 15th century the capital moved south, towards Phnom Penh.'],
])}

${figure('angkor-timeline.svg', 'បន្ទាត់ពេលវេលាបញ្ឈរ ឬផ្ដេក៖ 1st–6th c. Funan · 6th–8th c. Chenla · 802 Jayavarman II devaraja on Phnom Kulen · c. 889 Yasovarman I founds Yasodharapura (Angkor) · early 12th c. Suryavarman II builds Angkor Wat · 1177 Cham attack · 1181 Jayavarman VII, Angkor Thom & Bayon · 15th c. capital moves south; ផ្ទៃពណ៌មាសសម្គាល់ "Angkor period 802 – 15th century"', 'រូប១២.៣ ខ្សែបន្ទាត់ពេលវេលានៃសម័យអង្គរ')}

${figure('angkor-water-system.svg', 'ដ្យាក្រាមប្រព័ន្ធទឹកអង្គរ៖ Phnom Kulen (ភ្នំ) → river → East/West Baray (ចតុកោណធំ ពណ៌ខៀវ) → canals → rice fields (ពណ៌បៃតង) → more rice → more people → bigger temples; ប្រអប់ក្រហមខាងក្រោម "when canals silted up and broke → less rice → weaker state"', 'រូប១២.៤ ទឹក = មូលដ្ឋាននៃអំណាចអង្គរ')}

## ៣. វេយ្យាករណ៍៖ មូលហេតុ គោលបំណង និងភាពផ្ទុយ

${forms([
  ['មូលហេតុ + ឃ្លា', 'because + S + V', 'They chose the region because it was near the Great Lake.'],
  ['មូលហេតុ + នាម', 'because of + noun', 'They chose the region because of its central location.'],
  ['គោលបំណង', 'so as to / in order to + V', 'They built reservoirs so as to store water.'],
  ['ភាពផ្ទុយ', 'Although / Though + S + V, …', 'Although Angkor was attacked, it recovered.'],
])}

### ចំណុចសំខាន់៖ because vs because of

- **because** + subject + verb៖ *Angkor grew rich **because** it controlled the water.*
- **because of** + noun phrase៖ *Angkor grew rich **because of** its water system.*

${table(
  ['ពេល', 'ព្រឹត្តិការណ៍', 'English sentence'],
  [
    ['802', 'ជ័យវរ្ម័នទី២ ប្រកាសជាទេវរាជ', 'Jayavarman II was declared a god-king.'],
    ['ដើមសតវត្សទី១២', 'សូរ្យវរ្ម័នទី២ សាងសង់អង្គរវត្ត', 'Angkor Wat was built.'],
    ['1177', 'ចាម្បាវាយលុកអង្គរ', 'Angkor was attacked by the Chams.'],
    ['1181', 'ជ័យវរ្ម័នទី៧ ឡើងគ្រងរាជ្យ', 'Jayavarman VII became king and built Angkor Thom.'],
  ],
)}
`,
  practice: [
    ['Join with **because of**: *They chose the Angkor region. It had a central location.*', '*They chose the Angkor region because of its central location.*'],
    ['Join with **so as to**: *They built canals. They wanted to irrigate rice fields.*', '*They built canals so as to irrigate rice fields.*'],
    ['Join with **Although**: *The Chams captured Angkor in 1177. Jayavarman VII defeated them.*', '*Although the Chams captured Angkor in 1177, Jayavarman VII defeated them.*'],
    ['Give two reasons why Angkor declined.', '*The irrigation system gradually failed, and enemies such as the Chams attacked it.*'],
    ['What does *devaraja* mean?', '*God-king — a king believed to have a special link with a god.*'],
  ],
  keyPoints: [
    '802 = ចាប់ផ្ដើមសម័យអង្គរ (Jayavarman II, devaraja, Phnom Kulen)។',
    'ទឹក (baray + canals) = មូលដ្ឋានសេដ្ឋកិច្ចអង្គរ។',
    'because + clause · because of + noun · so as to / in order to + V · although + clause។',
    '1177 Cham attack · Jayavarman VII → Angkor Thom, Bayon។',
  ],
  questions: [
    mc('When do most historians say the Angkor period began?', [['802', true], ['1177', false], ['1431', false], ['1953', false]], '802។'),
    mc('*They built reservoirs ___ store water for the dry season.*', [['so as to', true], ['because of', false], ['although', false], ['since', false]], 'purpose → so as to។'),
    mc('*They chose the region ___ its central location.*', [['because of', true], ['because', false], ['so as to', false], ['although', false]], 'because of + noun។'),
    mc('*___ Angkor was attacked in 1177, it became powerful again.*', [['Although', true], ['Because', false], ['So as to', false], ['Because of', false]], 'contrast។'),
    mc('Who built Angkor Wat?', [['Suryavarman II', true], ['Jayavarman II', false], ['Kaundinya', false], ['Jayavarman VII', false]], 'Suryavarman II, 12th century។'),
    mc('Why was water so important to Angkor?', [['It allowed more rice to be grown, which supported a large population.', true], ['It was used only for swimming.', false], ['It kept enemies away completely.', false], ['It was sold to China.', false]], 'water → rice → people។'),
    fillBlank('Complete: *Jayavarman II was declared a ___ in 802.* (two words joined by a hyphen, meaning devaraja)', ['god-king', 'god king'], 'devaraja = god-king។'),
    fillBlank('Complete (one word): *In 1177 Angkor was attacked by the ___.*', ['Chams', 'Cham'], 'Chams។'),
    trueFalse('Jayavarman VII drove out the Chams and built Angkor Thom.', true, 'Angkor Thom + Bayon។'),
    match('Match the date with the event.', [['802', 'Jayavarman II becomes god-king'], ['12th century', 'Angkor Wat is built'], ['1177', 'the Chams attack Angkor'], ['1181', 'Jayavarman VII becomes king']], 'timeline។'),
  ],
});

const unit3 = lesson({
  title: 'Cambodian History (3): Protecting Our Heritage — The Passive Voice',
  slug: 'eng-history-protecting-heritage',
  minutes: 45,
  source: 'Chapter 12 (the online copy ends before Unit 3; original lesson on the chapter theme)',
  objectives: [
    'ពន្យល់ពីសារៈសំខាន់នៃការការពារបេតិកភណ្ឌ និងគ្រោះថ្នាក់នៃការលួចបុរាណវត្ថុ។',
    'ប្រើ **passive voice** ក្នុង present simple, past simple និង present perfect។',
    'ដឹងពីកាលបរិច្ឆេទសំខាន់៖ Angkor ជាបេតិកភណ្ឌពិភពលោក UNESCO ឆ្នាំ 1992។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['heritage', 'n.', 'បេតិកភណ្ឌ', 'Angkor is part of our national heritage.'],
  ['looting / looter', 'n.', 'ការលួចប្លន់ / ចោរលួចបុរាណវត្ថុ', 'Looting destroyed many temple statues.'],
  ['artefact', 'n.', 'វត្ថុបុរាណ', 'Stolen artefacts were sold abroad.'],
  ['smuggle', 'v.', 'រត់ពន្ធ / នាំចេញដោយខុសច្បាប់', 'The statue was smuggled across the border.'],
  ['return (to)', 'v.', 'ប្រគល់ត្រឡប់មកវិញ', 'Several statues have been returned to Cambodia.'],
  ['restore', 'v.', 'ជួសជុលឡើងវិញ', 'The temple is being restored.'],
  ['World Heritage Site', 'n.', 'តំបន់បេតិកភណ្ឌពិភពលោក', 'Angkor became a World Heritage Site in 1992.'],
  ['reputation', 'n.', 'កេរ្តិ៍ឈ្មោះ', 'Khmer art has an international reputation.'],
])}

## ២. អាន៖ ការការពារបេតិកភណ្ឌរបស់យើង

${reading('Bringing the gods home (original text)', [
  'Khmer art has an international reputation, and that has been both good and bad for Cambodia. During the years of war, many statues **were cut** from temple walls and **smuggled** out of the country. Some of them **were sold** to collectors and museums abroad for huge sums of money. When an artefact **is taken** from its temple, historians lose information that can never be recovered.',
  'Since the 1990s, things have improved. In **1992** Angkor **was listed** as a UNESCO World Heritage Site, and in **1995** the APSARA Authority **was set up** to manage and protect the park. Many temples **have been restored** with help from countries such as Japan, France, India and Germany. In 2004 Angkor **was removed** from the list of World Heritage in Danger.',
  'In recent years, dozens of stolen statues **have been returned** to Cambodia, and many **are** now **displayed** in the National Museum in Phnom Penh. Protecting heritage is not only the job of the government: visitors should never touch or climb on carvings, and anyone who **is offered** an "old statue" for sale should report it.',
])}

${figure('heritage-dos-donts.svg', 'ប៉ុស្ទ័រពីរជួរ៖ ✓ DO — stay on paths, report looting, visit the National Museum, learn the history, keep temples clean; ✗ DON’T — touch or climb on carvings, buy "antique" statues, take stones home, write on walls; រូបតំណាងតូចៗ (temple, statue, hand, eye) និងសញ្ញាធីក/ខ្វែង', 'រូប១២.៥ អ្វីដែលគួរធ្វើ និងមិនគួរធ្វើនៅតំបន់បេតិកភណ្ឌ')}

## ៣. វេយ្យាករណ៍៖ Passive Voice

${forms([
  ['Present simple passive', 'am/is/are + V3', 'Many statues are displayed in the museum.'],
  ['Past simple passive', 'was/were + V3', 'Angkor was listed as a World Heritage Site in 1992.'],
  ['Present perfect passive', 'has/have been + V3', 'Dozens of statues have been returned.'],
  ['Present continuous passive', 'am/is/are being + V3', 'The temple is being restored.'],
])}

${figure('active-passive-heritage.svg', 'ដ្យាក្រាមបំប្លែង Active → Passive៖ ជួរខាងលើ "Looters (subject) | stole (verb) | the statue (object)"; ព្រួញកោងពីរ ផ្លាស់ object ទៅដើម; ជួរខាងក្រោម "The statue (subject) | was stolen (be + V3) | (by looters)"; កំណត់ចំណាំ "use passive when the doer is unknown or unimportant"', 'រូប១២.៦ របៀបប្ដូរពី Active ទៅ Passive')}

### ចំណុចសំខាន់៖ ពេលណាប្រើ passive?

- ពេល **មិនដឹង** អ្នកធ្វើ៖ *The statue **was stolen** in the 1970s.*
- ពេលអ្នកធ្វើ **មិនសំខាន់**៖ *The temple **is visited** by millions of people.*
- ពេលចង់ផ្ដោតលើ **វត្ថុ**៖ *Angkor Wat **was built** in the 12th century.*

### ឧទាហរណ៍

${examples([
  ['Active: *Japanese experts restored the library.* → Passive: *The library **was restored** by Japanese experts.*', 'បណ្ណាល័យត្រូវបានជួសជុលដោយអ្នកជំនាញជប៉ុន។'],
  ['Active: *They have returned three statues.* → Passive: *Three statues **have been returned**.*', 'រូបចម្លាក់បីត្រូវបានប្រគល់មកវិញ។'],
  ['Active: *Guides show visitors the carvings.* → Passive: *Visitors **are shown** the carvings.*', 'ភ្ញៀវត្រូវបានគេបង្ហាញចម្លាក់។'],
])}
`,
  practice: [
    ['Make passive: *Someone stole the head of the statue.*', '*The head of the statue was stolen.*'],
    ['Make passive: *Many countries have helped to restore Angkor.*', '*Angkor has been helped / restored with help from many countries.* (ឬ *Many temples have been restored with help from many countries.*)'],
    ['Make passive: *Workers are repairing the bridge.*', '*The bridge is being repaired.*'],
    ['When did Angkor become a UNESCO World Heritage Site?', '*In 1992.*'],
    ['Write two things a tourist should NOT do at a temple.', '*Don’t climb on the carvings; don’t buy or take away old stones or statues.*'],
  ],
  keyPoints: [
    'Passive = be + V3 · tense បង្ហាញដោយ be (is / was / has been / is being)។',
    'ប្រើ passive ពេលអ្នកធ្វើមិនដឹង ឬមិនសំខាន់ · by + អ្នកធ្វើ (បើចាំបាច់)។',
    'Angkor → UNESCO 1992 · APSARA Authority 1995 · ចេញពីបញ្ជី "in Danger" 2004។',
    'heritage · looting · artefact · smuggle · restore · return។',
  ],
  questions: [
    mc('*Angkor ___ a World Heritage Site in 1992.*', [['was listed as', true], ['listed as', false], ['has listing', false], ['is list', false]], 'past simple passive។'),
    mc('*Dozens of stolen statues ___ to Cambodia.*', [['have been returned', true], ['have returned', false], ['are returning', false], ['returned by', false]], 'present perfect passive។'),
    mc('*The temple ___ at the moment.*', [['is being restored', true], ['is restoring', false], ['was restored', false], ['restores', false]], 'present continuous passive។'),
    mc('Why do we often use the passive in history texts?', [['because the doer is unknown or not important', true], ['because it is always shorter', false], ['because active sentences are wrong', false], ['because it is informal', false]], 'focus on the thing។'),
    mc('What organisation was set up in 1995 to protect Angkor?', [['the APSARA Authority', true], ['the United Nations', false], ['the Khmer Rouge', false], ['the Red Cross', false]], 'APSARA Authority។'),
    mc('Why is looting so harmful?', [['Information about the past is lost forever when artefacts are removed.', true], ['It makes temples bigger.', false], ['It helps museums abroad and Cambodia equally.', false], ['It has no effect.', false]], 'lost information។'),
    fillBlank('Make passive (two words): *They built Angkor Wat in the 12th century.* → *Angkor Wat ___ ___ in the 12th century.*', ['was built'], 'was + V3។'),
    fillBlank('Complete: *Statues were ___ (taken secretly and illegally) across the border.*', ['smuggled'], 'smuggle។'),
    trueFalse('Visitors may climb on temple carvings if they are careful.', false, 'Never touch or climb on carvings។'),
    match('Match the active sentence with its passive form.', [['They stole the statue.', 'The statue was stolen.'], ['They are restoring the temple.', 'The temple is being restored.'], ['They have returned the statue.', 'The statue has been returned.'], ['They display the statues.', 'The statues are displayed.']], 'active → passive។'),
  ],
});

export const CHAPTER_12 = {
  title: 'Chapter 12: Cambodian History — ប្រវត្តិសាស្ត្រកម្ពុជា',
  description:
    'ភស្តុតាង និងរឿងព្រេងនៃប្រវត្តិសាស្ត្រ សម័យអង្គរ និងការការពារបេតិកភណ្ឌ · វេយ្យាករណ៍៖ for/since, because/because of, so as to, although និង passive voice។',
  lessons: [unit1, unit2, unit3],
};
