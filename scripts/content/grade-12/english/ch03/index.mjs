// Chapter 3 — A Detective Story (textbook pp. 15–20)
// Units: 1 A rare liquid · 2 At the market · 3 The trial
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
  title: 'A Detective Story (1): A Rare Liquid — Advice with ought to and should',
  slug: 'eng-detective-ought-to',
  minutes: 45,
  source: 'Chapter 3, Unit 1 (pp. 15–16)',
  objectives: [
    'អាន និងសម្ដែងកិច្ចសន្ទនាក្នុងរឿងស៊ើបអង្កេត ហើយឆ្លើយសំណួរយល់ន័យ។',
    'ប្រើ **ought to / should / had better / must** ដើម្បីផ្ដល់ដំបូន្មាន ឬនិយាយពីកាតព្វកិច្ច។',
    'បង្កើតសំណួរ និងទម្រង់បដិសេធនៃ ought to។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['detective', 'n.', 'អ្នកស៊ើបអង្កេត', 'The detective found the missing ring.'],
  ['investigate', 'v.', 'ស៊ើបអង្កេត', 'The police are investigating the robbery.'],
  ['steal (stole, stolen)', 'v.', 'លួច', 'Someone has stolen my bag!'],
  ['invent', 'v.', 'បង្កើត (របស់ថ្មី)', 'She invented a liquid that protects stone.'],
  ['ancient', 'adj.', 'បុរាណ', 'Cambodia has many ancient temples.'],
  ['effective', 'adj.', 'មានប្រសិទ្ធភាព', 'The new medicine is very effective.'],
  ['ensure', 'v.', 'ធានា', 'We must ensure the cooperation of the government.'],
  ['cooperation', 'n.', 'កិច្ចសហប្រតិបត្តិការ', 'Thank you for your cooperation.'],
  ['negotiation', 'n.', 'ការចរចា', 'The negotiations took several weeks.'],
  ['spy', 'n.', 'ចារកម្ម / ចារបុរស', 'At first they thought she was a spy.'],
])}

## ២. អាន និងសម្ដែង

${dialogue('A knock at the door (original dialogue)', [
  ['Narrator', 'It was a quiet Sunday morning in Phnom Penh. Detective Lim Sokha was reading the newspaper when somebody knocked at the door. It was a police officer.'],
  ['Officer', 'Good morning, Detective Lim. I’m sorry to disturb you. We need your help.'],
  ['Sokha', 'Come in, officer. What’s the problem?'],
  ['Officer', 'Dr Vann Dara, the scientist, has lost a bottle of a very special liquid. We think somebody stole it.'],
  ['Sokha', 'What kind of liquid?'],
  ['Officer', 'He invented it to protect old stone from rain and heat. It could save our ancient temples.'],
  ['Sokha', 'Then we **ought to** start at once. Where did he last see it?'],
  ['Officer', 'At his hotel in Siem Reap. You **should** take the afternoon bus — here’s your ticket.'],
  ['Sokha', 'Thank you. I **had better** pack my bag now.'],
])}

## ៣. វេយ្យាករណ៍៖ ផ្ដល់ដំបូន្មាន (giving advice)

${forms([
  ['ដំបូន្មាន / អ្វីដែលត្រឹមត្រូវគួរធ្វើ', 'S + ought to + V', 'You ought to go downstairs and open the door.'],
  ['ដំបូន្មាន (ប្រើញឹកញាប់ជាង)', 'S + should + V', 'You should look at a map.'],
  ['ដំបូន្មានបន្ទាន់ / បើមិនធ្វើនឹងមានបញ្ហា', 'S + had better (’d better) + V', 'You’d better hurry or you’ll miss the bus.'],
  ['កាតព្វកិច្ចខ្លាំង', 'S + must + V', 'You must show your passport at the airport.'],
  ['បដិសេធ', 'ought not to + V · shouldn’t + V · had better not + V', 'You ought not to travel alone at night.'],
])}

${figure('advice-strength-scale.svg', 'របារកម្រិតពណ៌ពីស្រាលទៅខ្លាំង៖ could (យោបល់ស្រាល) → should / ought to (ដំបូន្មាន) → had better (ព្រមាន — បើមិនធ្វើ នឹងមានបញ្ហា) → must / have to (កាតព្វកិច្ច); មានប្រយោគឧទាហរណ៍ខ្លីក្រោមកម្រិតនីមួយៗ', 'រូប៣.១ កម្លាំងនៃពាក្យផ្ដល់ដំបូន្មាន និងកាតព្វកិច្ច')}

### ឧទាហរណ៍៖ ស្ថានការណ៍ → ដំបូន្មាន

${examples([
  ['“I can hear a knock on the door.” → Then you **ought to** go and open it.', ''],
  ['“I don’t know where the hotel is.” → Then you **ought to** look at a map.', ''],
  ['“I’m carrying a rare liquid in my bag.” → Then you **ought to** look after it very carefully.', ''],
  ['“The liquid has disappeared somewhere in Cambodia.” → Then we **ought to** contact the government.', ''],
])}

### កំហុស៖ ought **to** + V មិនមែន ought + V-ing

- ✘ *You ought ~~going~~ now.* ✘ *You ought ~~go~~ now.*
- ✔ *You **ought to go** now.* — ought ត្រូវតែមាន **to**; should/must/had better **គ្មាន to**៖ ✔ *You should go.* ✘ *You should ~~to~~ go.*
- សំណួរ៖ *Ought we to call the police?* (ផ្លូវការ) ប៉ុន្តែគេនិយាយញឹកញាប់ជាង *Should we call the police?*
`,
  practice: [
    ['Give advice with **ought to**: *“Simone needs to investigate this in Cambodia.”*', '*Then she ought to fly out there to investigate.*'],
    ['Correct the mistake: *You should to see a doctor.*', '*You should see a doctor.* — should មិនមាន to ទេ។'],
    ['Make negative: *You ought to tell everybody about the liquid.*', '*You ought not to tell everybody about the liquid.*'],
    ['Why did the officer think the liquid was important?', '*Because it could protect old stone, so it could save the ancient temples.*'],
    ['Your friend says, *“I have an English test tomorrow.”* Give two pieces of advice.', 'ឧទាហរណ៍៖ *You ought to review your vocabulary tonight.* · *You’d better go to bed early.*'],
  ],
  keyPoints: [
    'ought to / should + V = ដំបូន្មាន · had better + V = ព្រមាន · must + V = កាតព្វកិច្ចខ្លាំង។',
    'ought ត្រូវមាន **to** · should, must, had better **គ្មាន** to។',
    'បដិសេធ៖ ought not to · shouldn’t · had better not · mustn’t។',
    'detective → investigate → evidence; steal – stole – stolen។',
  ],
  questions: [
    mc('*It’s raining heavily. You ___ take an umbrella.*', [['ought to', true], ['ought', false], ['ought taking', false], ['should to', false]], 'ought to + V។'),
    mc('Which sentence is correct?', [['You should call the police.', true], ['You should to call the police.', false], ['You ought call the police.', false], ['You ought calling the police.', false]], 'should + V (គ្មាន to)។'),
    mc('*The bus leaves in five minutes. We ___ hurry!*', [['had better', true], ['ought', false], ['had better to', false], ['should to', false]], 'had better + V — ព្រមានបន្ទាន់។'),
    mc('The negative of *You ought to go alone* is …', [['You ought not to go alone.', true], ['You don’t ought to go alone.', false], ['You ought to not going alone.', false], ['You oughtn’t go to alone.', false]], 'ought not to + V។'),
    mc('Which is the strongest (an obligation, not just advice)?', [['You must show your ticket.', true], ['You could show your ticket.', false], ['You ought to show your ticket.', false], ['You should show your ticket.', false]], 'must = កាតព្វកិច្ច។'),
    mc('In the dialogue, why did the police officer come to see the detective?', [['A scientist had lost a special liquid.', true], ['The detective had stolen a liquid.', false], ['The officer wanted to read the newspaper.', false], ['A temple had fallen down.', false]], 'អ្នកវិទ្យាសាស្ត្របានបាត់ដបទឹកពិសេស។'),
    fillBlank('Complete with one word: *You ought ___ see a doctor.*', ['to'], 'ought **to** + V។'),
    fillBlank('Complete: *The police are trying to find out who stole the ring. They are ___ the theft.* (V-ing)', ['investigating'], 'investigate = ស៊ើបអង្កេត។'),
    trueFalse('*Had better* is often used when something bad may happen if you don’t follow the advice.', true, 'ឧ. You’d better hurry or you’ll miss the bus.'),
    match('Match each problem with the best advice.', [['I can hear a knock on the door.', 'You ought to go and open it.'], ['I don’t know where Cambodia Street is.', 'You ought to look at a map.'], ['I have a terrible toothache.', 'You ought to see a dentist.'], ['I’m always tired in class.', 'You ought to go to bed earlier.']], 'ផ្គូផ្គងបញ្ហា និងដំបូន្មាន។'),
  ],
});

const unit2 = lesson({
  title: 'A Detective Story (2): At the Market — By the Time and the Future Perfect',
  slug: 'eng-detective-future-perfect',
  minutes: 45,
  source: 'Chapter 3, Unit 2 (pp. 17–18)',
  objectives: [
    'អានរឿងស៊ើបអង្កេតបន្ត ហើយទាញសេចក្ដីសន្និដ្ឋានពីតម្រុយ (clues)។',
    'ប្រើ **future perfect** (will have + V3) ដើម្បីនិយាយពីអ្វីដែលនឹង **ចប់រួច** មុនពេលមួយក្នុងអនាគត។',
    'បង្កើតប្រយោគ **By the time …, … will have …** ឱ្យត្រឹមត្រូវ។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['witness', 'n.', 'សាក្សី', 'Two witnesses saw a woman take the bag.'],
  ['shoplifter', 'n.', 'អ្នកលួចឥវ៉ាន់ក្នុងហាង', 'There are a lot of shoplifters in busy markets.'],
  ['suspect', 'v./n.', 'សង្ស័យ / ជនសង្ស័យ', 'You couldn’t suspect her — she’s so helpful!'],
  ['lock', 'n./v.', 'សោ / ចាក់សោ', 'The lock on my door was broken.'],
  ['damage', 'v.', 'ធ្វើឱ្យខូច', 'Somebody had damaged the lock.'],
  ['mend', 'v.', 'ជួសជុល', 'She offered to mend the lock for me.'],
  ['luggage / baggage', 'n.', 'ឥវ៉ាន់ (ធ្វើដំណើរ)', 'Her baggage had been checked through to London.'],
  ['trap', 'n.', 'អន្ទាក់', 'The police will have prepared their trap.'],
  ['relief', 'n.', 'ការធូរចិត្ត', 'What a relief! The problem is solved.'],
])}

## ២. អាន៖ នៅផ្សារ

${reading('The missing bottle (original text)', [
  'In Siem Reap, Detective Lim met Dr Vann at his hotel. “I bought a scarf at the Old Market,” he explained, “and when I went to put it in my bag, the bottle **had disappeared**.”',
  '“I saw a woman take it,” said the stall-keeper, “but I thought she was your wife.” “I came with a colleague, Ms Kanha,” said Dr Vann, “but by the time I’d paid for the scarf, she **had already left**. She said she had a headache.”',
  '“Is Ms Kanha a scientist?” asked the detective. “Yes — she’s attending the same conference. Yesterday the lock on my door was damaged, and she kindly offered to mend it. But I changed rooms instead.”',
  'Back at the hotel, Detective Lim checked the broken lock and phoned the police. Ms Kanha was not a scientist at all — she was a well-known thief. She was waiting at the airport for the next flight to Bangkok. “By the time she lands,” the detective thought, “the police **will have prepared** their trap.”',
])}

**គិត**៖ តម្រុយមួយណាខ្លះដែលបង្ហាញថា Ms Kanha ជាចោរ? (*She left early · She offered to mend the lock · The lock had been damaged*)

## ៣. វេយ្យាករណ៍៖ Future perfect

**Future perfect** ប្រាប់ពីសកម្មភាពដែលនឹង **បញ្ចប់រួចហើយ** នៅមុន ឬនៅពេលមួយក្នុងអនាគត។

${forms([
  ['បញ្ចប់មុនពេលមួយក្នុងអនាគត', 'S + will have + V3', 'The police will have prepared their trap.'],
  ['ជាមួយ by the time + present simple', 'By the time + S + V(s), S + will have + V3', 'By the time she arrives, the police will have prepared a trap.'],
  ['ជាមួយ by + ពេល', 'by + time, S + will have + V3', 'By 2030, I will have finished university.'],
  ['បដិសេធ / សំណួរ', 'won’t have + V3 · Will + S + have + V3?', 'Will you have finished by six?'],
])}

${figure('future-perfect-timeline.svg', 'បន្ទាត់ពេលវេលា៖ NOW នៅខាងឆ្វេង; ចំណុច X «police prepare the trap» នៅពាក់កណ្ដាល; បន្ទាត់បញ្ឈរពណ៌ក្រហម «she arrives at Heathrow» នៅខាងស្ដាំ; ស្លាក «will have prepared = finished before this point»', 'រូប៣.២ Future perfect៖ ចប់រួចហើយមុនពេលមួយក្នុងអនាគត')}

### កំហុស៖ ក្រោយ by the time / when ប្រើ present simple

ក្នុងឃ្លាពេលវេលា (time clause) ដែលនិយាយពីអនាគត យើង **មិនប្រើ will** ទេ៖
- ✘ *By the time she ~~will arrive~~, …*
- ✔ *By the time she **arrives**, the police **will have prepared** their trap.*

### ឧទាហរណ៍៖ ប្រៀបធៀប tense ទាំងបី

${examples([
  ['*By the time I **arrived**, the film **had started**.* (past perfect — អតីតកាល)', ''],
  ['*I **have** just **finished** my homework.* (present perfect — ឥឡូវ)', ''],
  ['*By the time you **get** home, I **will have cooked** dinner.* (future perfect — អនាគត)', ''],
])}
`,
  practice: [
    ['Complete: *By the time Ms Kanha reaches the airport, Dr Vann ___ (lose) his rare liquid.*', '*will have lost*'],
    ['Correct: *By the time she will arrive, we will have left.*', '*By the time she **arrives**, we will have left.*'],
    ['Make a sentence with **by 2030**: (I / finish / university)', '*By 2030, I will have finished university.*'],
    ['Why didn’t Dr Vann suspect Ms Kanha?', '*Because she was a colleague and seemed kind and helpful — she even offered to mend his lock.*'],
    ['Ask a question: *(you / finish / the report / by Friday?)*', '*Will you have finished the report by Friday?*'],
  ],
  keyPoints: [
    'Future perfect = will have + V3 — ចប់រួចហើយមុនពេលមួយក្នុងអនាគត។',
    'By the time + **present simple**, … will have + V3។ (មិនដាក់ will ក្នុងឃ្លា by the time)',
    'by + ពេល (by Friday, by 2030) ទៅជាមួយ future perfect ញឹកញាប់។',
    'Past perfect (had V3) · Present perfect (have V3) · Future perfect (will have V3)។',
  ],
  questions: [
    mc('*By the time Linda arrives at the airport, the police ___ their trap.*', [['will have prepared', true], ['have prepared', false], ['will prepare', false], ['prepared', false]], 'ចប់មុនពេលអនាគត → future perfect។'),
    mc('*By the time she ___, we will have left.*', [['arrives', true], ['will arrive', false], ['arrived', false], ['will have arrived', false]], 'time clause អនាគត → present simple។'),
    mc('*By next June, I ___ English for six years.*', [['will have studied', true], ['will study', false], ['have studied', false], ['had studied', false]], 'by next June → future perfect។'),
    mc('*By the time I got to the market, the woman ___.*', [['had left', true], ['will have left', false], ['has left', false], ['leaves', false]], 'អតីតកាល → past perfect។'),
    mc('Which word means *a person who sees a crime happen*?', [['witness', true], ['shoplifter', false], ['detective', false], ['lawyer', false]], 'witness = សាក្សី។'),
    mc('In the story, what did Ms Kanha offer to do?', [['mend the broken lock', true], ['buy a scarf', false], ['call the police', false], ['carry the liquid to London', false]], 'She offered to mend the lock។'),
    fillBlank('Write the future perfect (3 words): *By Friday, I ___ (finish) the book.*', ['will have finished', "'ll have finished"], 'will have + V3។'),
    fillBlank('Complete: *Someone had ___ the lock, so the door wouldn’t close.* (past participle of damage)', ['damaged'], 'damage → damaged។'),
    trueFalse('We use *will* after *by the time* when we talk about the future.', false, 'ក្រោយ by the time ប្រើ present simple។'),
    match('Match the time expressions with the tense they usually go with.', [['by the time I arrived', 'past perfect'], ['by the time I arrive', 'future perfect'], ['two years ago', 'past simple'], ['since 2020', 'present perfect']], 'ទម្លាប់ប្រើ tense ជាមួយពាក្យពេលវេលា។'),
  ],
});

const unit3 = lesson({
  title: 'A Detective Story (3): The Trial — Law Vocabulary and Past Perfect Questions',
  slug: 'eng-detective-the-trial',
  minutes: 45,
  source: 'Chapter 3, Unit 3 (pp. 19–20)',
  objectives: [
    'ស្គាល់ពាក្យទាក់ទងនឹងតុលាការ៖ trial, judge, jury, lawyer, proof, confession, guilty, sentence។',
    'ពិពណ៌នាដំណើរការជំនុំជម្រះសាមញ្ញមួយជាភាសាអង់គ្លេស។',
    'បង្កើតសំណួរ និងចម្លើយជាមួយ **past perfect** និង **future perfect** (What had happened by…? What will have…by…?)។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['trial', 'n.', 'ការកាត់ក្ដី / ការជំនុំជម្រះ', 'Her trial lasted two days.'],
  ['judge', 'n.', 'ចៅក្រម', 'The judge sentenced her to twenty years in prison.'],
  ['jury', 'n.', 'គណៈវិនិច្ឆ័យ (ពលរដ្ឋ)', 'The jury decided that she was guilty.'],
  ['lawyer', 'n.', 'មេធាវី', 'She asked to see her lawyer.'],
  ['proof / evidence', 'n.', 'ភស្តុតាង', 'The bottle in her bag was the proof.'],
  ['confess / confession', 'v. / n.', 'សារភាព / ការសារភាព', 'She refused to make a confession.'],
  ['guilty / innocent', 'adj.', 'មានទោស / គ្មានទោស', 'The court found him guilty.'],
  ['sentence (to)', 'v.', 'កាត់ទោស', 'He was sentenced to five years in prison.'],
  ['arrest', 'v.', 'ចាប់ខ្លួន', 'The police arrested her at the airport.'],
  ['prison', 'n.', 'ពន្ធនាគារ', 'She will spend twenty years in prison.'],
])}

${figure('courtroom.svg', 'គំនូរបន្ទប់តុលាការពីលើ៖ judge អង្គុយលើវេទិកាខ្ពស់នៅកណ្ដាលខាងក្រោយ; jury អង្គុយជាជួរនៅខាងឆ្វេង; defence lawyer និង prosecutor នៅតុមុខ; the accused (defendant) នៅកន្លែងជនជាប់ចោទ; witness ឈរនៅកន្លែងសាក្សី; public នៅខាងក្រោយ — ស្លាកជាភាសាអង់គ្លេស និងខ្មែរ', 'រូប៣.៣ អ្នកណានៅឯណាក្នុងការជំនុំជម្រះ (court system ខ្លះមាន jury ខ្លះគ្មាន)')}

## ២. អាន៖ ការជំនុំជម្រះ

${reading('The end of the case (original text)', [
  'By the time Detective Lim **had returned** to Phnom Penh, Ms Kanha **had been arrested** at the airport. A customs officer **had found** Dr Vann’s bottle in her suitcase. “This is our proof,” said the police officer, but she refused to make a **confession**. Instead, she demanded to see her **lawyer**.',
  'At her **trial**, she told the **judge** that she would say nothing. However, the **jury** looked at the evidence and found her **guilty**, and the judge **sentenced** her to twelve years in **prison**.',
  'Detective Lim put down the newspaper. “She is clever,” she thought. “By the end of next year she **will have tried** to escape.” Just then her phone rang. It was Dr Vann. “Thanks to you, the temples **will have been protected** before the next rainy season.”',
])}

## ៣. វេយ្យាករណ៍៖ សំណួរ past perfect និង future perfect

${forms([
  ['សួរពីអ្វីដែលបានកើតរួចមុនពេលមួយក្នុងអតីតកាល', 'What had + S + V3 + by the time …?', 'What had the officer found by the time she was arrested?'],
  ['ចម្លើយ', 'S + had + V3', 'He had found the bottle in her suitcase.'],
  ['សួរពីអ្វីដែលនឹងចប់រួចនៅពេលមួយក្នុងអនាគត', 'What will + S + have + V3 + by …?', 'What will she have done by the end of the year?'],
  ['ចម្លើយ', 'S + will have + V3', 'She will have tried to escape.'],
])}

### ចំណុចសំខាន់៖ passive ជាមួយ perfect tenses

*She **had been arrested**.* (past perfect passive = had been + V3) — គេមិនប្រាប់អ្នកណាចាប់ ព្រោះវាច្បាស់ (ប៉ូលិស)។
*The temples **will have been protected**.* (future perfect passive = will have been + V3)

### ឧទាហរណ៍៖ ប្រើពាក្យច្បាប់ក្នុងប្រយោគ

${examples([
  ['The police knew she was **guilty**, because they had found the **proof** in her bag.', ''],
  ['She didn’t want to make a **confession**, because she didn’t respect the police.', ''],
  ['At the end of the **trial**, the **judge** sentenced her to twelve years.', ''],
])}
`,
  practice: [
    ['Answer: *What had happened to Ms Kanha by the time Detective Lim returned to Phnom Penh?*', '*She had been arrested at the airport.*'],
    ['Make a question with **What will … have … by …?** about Dr Vann and the temples.', '*What will Dr Vann have done by the next rainy season?* — *He will have protected the temples.*'],
    ['Explain the difference between a **judge** and a **jury**.', '*The jury decides if the person is guilty or innocent; the judge controls the trial and decides the punishment (the sentence).*'],
    ['Complete: *Because she didn’t respect the judge, she remained ___ .* (said nothing)', '*silent*'],
    ['Write three sentences that summarise the trial, using **arrested, guilty, sentenced**.', 'ឧទាហរណ៍៖ *The police arrested the thief at the airport. The jury found her guilty. The judge sentenced her to twelve years in prison.*'],
  ],
  keyPoints: [
    'trial · judge · jury · lawyer · witness · proof/evidence · confession · guilty/innocent · sentence · prison។',
    'What had … by the time …? → had + V3 (អតីតកាល)។',
    'What will … have … by …? → will have + V3 (អនាគត)។',
    'Perfect passive៖ had been + V3 · will have been + V3។',
  ],
  questions: [
    mc('Who decides the punishment at the end of a trial?', [['the judge', true], ['the witness', false], ['the shoplifter', false], ['the customs officer', false]], 'judge កាត់ទោស (sentence)។'),
    mc('A person who has done nothing wrong is …', [['innocent', true], ['guilty', false], ['arrested', false], ['sentenced', false]], 'innocent = គ្មានទោស។'),
    mc('*By the time the detective returned, the thief ___ at the airport.*', [['had been arrested', true], ['has arrested', false], ['will be arrested', false], ['arrests', false]], 'past perfect passive។'),
    mc('*What ___ you ___ by the end of this year?*', [['will / have done', true], ['had / do', false], ['have / did', false], ['will / did', false]], 'future perfect question៖ What will you have done…?'),
    mc('*She refused to make a ___ .* (say that she did it)', [['confession', true], ['proof', false], ['jury', false], ['lawyer', false]], 'confession = ការសារភាព។'),
    mc('In the story, where was the stolen bottle found?', [['in the thief’s suitcase', true], ['in the market', false], ['in the detective’s flat', false], ['in a temple', false]], 'customs officer found it in her suitcase។'),
    fillBlank('Complete: *The court found him ___ and sent him to prison.* (opposite of innocent)', ['guilty'], 'guilty = មានទោស។'),
    fillBlank('Complete the passive: *The temples will have ___ protected before the rainy season.*', ['been'], 'will have **been** + V3។'),
    trueFalse('A lawyer is a person who helps people with the law and speaks for them in court.', true, 'lawyer = មេធាវី។'),
    match('Match the word and its meaning.', [['arrest', 'to take a person to the police station'], ['sentence', 'to give a punishment in court'], ['witness', 'a person who saw what happened'], ['proof', 'something that shows what is true']], 'ពាក្យច្បាប់។'),
  ],
});

export const CHAPTER_03 = {
  title: 'Chapter 3: A Detective Story — រឿងស៊ើបអង្កេត',
  description:
    'រឿងស៊ើបអង្កេតដ៏ខ្លីមួយ៖ ទឹកពិសេសបាត់ នៅផ្សារ និងការជំនុំជម្រះ · វេយ្យាករណ៍៖ ought to/should/had better, future perfect (by the time), past perfect & perfect passive និងពាក្យច្បាប់។',
  lessons: [unit1, unit2, unit3],
};
