// Chapter 10 — Writing Official Letters (textbook pp. 57–62)
// Units: 1 As if by magic · 2 Peter writes his letter · 3 Peter wins a prize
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
  title: 'Official Letters (1): As If by Magic — as if and as though',
  slug: 'eng-letters-as-if',
  minutes: 40,
  source: 'Chapter 10, Unit 1 (pp. 57–58)',
  objectives: [
    'អានការផ្សាយប្រកួតប្រជែង (competition) ហើយរកលក្ខខណ្ឌសម្រាប់ដាក់ពាក្យ។',
    'ប្រើ **as if / as though** ដើម្បីប្រៀបធៀប ឬពិពណ៌នាអារម្មណ៍/រូបរាង។',
    'បែងចែក as if + **present/past** (អាចពិត) និង as if + **past/were** (មិនពិត)។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['competition', 'n.', 'ការប្រកួតប្រជែង', 'She entered a writing competition.'],
  ['applicant', 'n.', 'អ្នកដាក់ពាក្យ', 'Applicants had to write about a place.'],
  ['return ticket', 'n.', 'សំបុត្រទៅ-មក', 'The prize is a free return air ticket.'],
  ['article', 'n.', 'អត្ថបទ', 'He has written six articles for the university magazine.'],
  ['destination', 'n.', 'គោលដៅ', 'Mondulkiri is one of the ten holiday destinations.'],
  ['destiny', 'n.', 'វាសនា', 'He felt it must be his destiny to go there.'],
  ['nervous', 'adj.', 'ភ័យ', 'He felt nervous about writing to the director.'],
  ['director', 'n.', 'នាយក', 'Send your letter to the director of the company.'],
])}

## ២. អាន៖ ដូចជាវេទមន្ត

${reading('A lucky advertisement (original text)', [
  'Vichea, a second-year university student, had always wanted to visit **Mondulkiri**, where his aunt and uncle work. He had heard about its green hills and waterfalls so many times that he felt **as if** he had already been there.',
  'One morning in the library he found an advertisement in a travel magazine. **Mekong Journeys** was offering ten free return tickets to ten destinations. Applicants had to write a letter explaining which destination they would prefer, what they would like to write about, and why they should be chosen. Winners would be paid for any articles they wrote for the company’s magazine.',
  '**As if by magic**, Mondulkiri was one of the ten destinations! Vichea, who had written about six articles for his university magazine, talked about the trip with his aunt **as though** he were a professional travel writer. But when he thought about writing to the company director, he felt nervous, **as if** he were back at school taking an exam.',
])}

## ៣. វេយ្យាករណ៍៖ as if / as though

**as if** និង **as though** មានន័យដូចគ្នា៖ «ដូចជា / ហាក់ដូចជា»។

${forms([
  ['ស្ថានភាពដែលអាចពិត (មើលទៅ)', 'S + look/seem/sound + as if + S + V (normal tense)', 'It looks as if it is going to rain.'],
  ['ស្ថានភាពមិនពិតឥឡូវ', 'S + V + as if + S + V2 / were', 'He talks as if he were a professional writer. (គាត់មិនមែន)'],
  ['ស្ថានភាពមិនពិតក្នុងអតីតកាល', 'S + V + as if + S + had + V3', 'He felt as if he had already been there. (គាត់មិនទាន់ទៅ)'],
  ['ឃ្លាខ្លី', 'as if by magic', 'As if by magic, the door opened.'],
])}

${figure('as-if-as-though.svg', 'ពីរផ្ទាំង៖ ផ្ទាំងឆ្វេង «REAL / POSSIBLE» — ពពកខ្មៅ និងប្រយោគ It looks as if it is going to rain (probably true); ផ្ទាំងស្ដាំ «UNREAL» — សិស្សម្នាក់មានពពកគំនិតជាអ្នកសរសេរអាជីព និងប្រយោគ He talks as if he were a professional writer (but he is a student); ខាងក្រោម tense shift: is → were, has been → had been', 'រូប១០.១ as if ជាមួយស្ថានភាពពិត ធៀបនឹងស្ថានភាពមិនពិត')}

### ឧទាហរណ៍៖ ផ្គូផ្គងតារាង

${examples([
  ['Vichea wouldn’t be able to write to the director **as if** he were writing to his sister.', ''],
  ['He has heard about Mondulkiri so many times that he feels **as if** he has already been there many times.', ''],
  ['When he read about the free return ticket, he felt **as if** he were already flying there.', ''],
  ['When he thought about the letter, he felt **as if** he were back at school taking an examination.', ''],
  ['When he saw that Mondulkiri was one of the destinations, he felt **as if** it must be his destiny to go there.', ''],
])}

### ចំណុចសំខាន់៖ were សម្រាប់គ្រប់ប្រធាន

ក្នុងស្ថានភាពមិនពិត ភាសាផ្លូវការប្រើ **were** សូម្បីតែជាមួយ I/he/she/it៖ *She acts as if she **were** the boss.* (ក្នុងការនិយាយធម្មតា គេក៏ប្រើ *was* ដែរ)។
`,
  practice: [
    ['Complete: *He walked into the room as if he ___ (own) the place.* (he doesn’t)', '*owned*'],
    ['Complete: *She looks as if she ___ (not sleep) for days.* (unreal past)', '*hadn’t slept*'],
    ['What did the applicants have to write about?', '*Which destination they would prefer, what they would like to write about there, and why they should be chosen.*'],
    ['Why did Vichea feel as if he had already been to Mondulkiri?', '*Because he had heard about it so many times from his aunt and uncle.*'],
    ['Write a sentence about the weather with **It looks as if**.', 'ឧទាហរណ៍៖ *It looks as if it’s going to be very hot today.*'],
  ],
  keyPoints: [
    'as if = as though = ដូចជា / ហាក់ដូចជា។',
    'ស្ថានភាពអាចពិត → tense ធម្មតា (It looks as if it is going to rain)។',
    'មិនពិតឥឡូវ → V2 / were · មិនពិតអតីតកាល → had + V3។',
    'competition · applicant · destination · return ticket · article · director។',
  ],
  questions: [
    mc('*He talks as if he ___ a professional writer, but he’s only a student.*', [['were', true], ['is', false], ['will be', false], ['has been', false]], 'unreal → were។'),
    mc('*Look at those dark clouds! It looks as if it ___ rain.*', [['is going to', true], ['were going to', false], ['had', false], ['would have', false]], 'អាចពិត → tense ធម្មតា។'),
    mc('*She felt as if she ___ there before.* (she hadn’t)', [['had been', true], ['has been', false], ['is', false], ['will be', false]], 'unreal past → had + V3។'),
    mc('*As though* means the same as …', [['as if', true], ['although', false], ['as soon as', false], ['so that', false]], 'as though = as if។'),
    mc('What was the prize in the competition?', [['a free return ticket to a destination', true], ['a new car', false], ['a job as director', false], ['a university place', false]], 'free return ticket។'),
    mc('*He felt nervous about writing to the ___ of the company.*', [['director', true], ['destiny', false], ['destination', false], ['article', false]], 'director = នាយក។'),
    fillBlank('Complete with one word: *___ if by magic, the rain stopped.*', ['as'], 'as if by magic។'),
    fillBlank('Complete: *Mondulkiri was one of the ten holiday ___ .* (places people travel to)', ['destinations'], 'destination = គោលដៅ។'),
    trueFalse('*He acts as if he were rich* tells us that he is really rich.', false, 'were → មិនពិត។'),
    match('Match the halves.', [['He feels as if', 'he has already been there.'], ['It looks as if', 'it is going to rain.'], ['She talks as if', 'she were the teacher.'], ['As if by magic,', 'the door opened.']], 'as if។'),
  ],
});

const unit2 = lesson({
  title: 'Official Letters (2): Writing the Letter — Layout and Time Connectors',
  slug: 'eng-letters-layout-time-connectors',
  minutes: 45,
  source: 'Chapter 10, Unit 2 (pp. 59–60)',
  objectives: [
    'ដឹងប្លង់លិខិតផ្លូវការ (official/formal letter)៖ អាសយដ្ឋាន កាលបរិច្ឆេទ ការស្វាគមន៍ តួលិខិត និងការបញ្ចប់។',
    'បែងចែកកម្រិតផ្លូវការ (formal) និងមិនផ្លូវការ (informal)។',
    'ប្រើពាក្យភ្ជាប់ពេលវេលា **after, as soon as, before, until, when, while** ឱ្យត្រឹមត្រូវ។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['draft', 'n./v.', 'សេចក្ដីព្រាង / ព្រាង', 'Write a draft first, then a final copy.'],
  ['formal / informal', 'adj.', 'ផ្លូវការ / មិនផ្លូវការ', 'A letter to a director must be formal.'],
  ['organise', 'v.', 'រៀបចំ', 'Notes help you organise your ideas.'],
  ['get beneath the surface', 'idiom', 'ស្វែងយល់ឱ្យស៊ីជម្រៅ', 'I want to get beneath the surface of a country.'],
  ['sunbathe', 'v.', 'ហាលថ្ងៃ', 'I’m not only interested in sunbathing on beaches.'],
  ['signature', 'n.', 'ហត្ថលេខា', 'Write your signature at the bottom.'],
  ['satisfied', 'adj.', 'ពេញចិត្ត', 'He changed bits until he was fully satisfied.'],
])}

## ២. ប្លង់លិខិតផ្លូវការ

${figure('formal-letter-layout.svg', 'ក្រដាសលិខិតមានស្លាកពណ៌៖ (1) sender’s address — top right; (2) date — under the address; (3) receiver’s name, title and address — left; (4) salutation Dear Ms Hardy / Dear Sir or Madam; (5) paragraph 1 — why you are writing; (6) paragraph 2–3 — details, reasons, experience; (7) final line — I look forward to hearing from you; (8) closing Yours sincerely / Yours faithfully; (9) signature and full name', 'រូប១០.២ ប្លង់លិខិតផ្លូវការ (ទម្រង់អង់គ្លេស)')}

${table(
  ['Formal (ផ្លូវការ)', 'Informal (មិនផ្លូវការ)'],
  [
    ['*Dear Ms Hardy / Dear Sir or Madam*', '*Dear Chenda / Hi Chenda*'],
    ['*I would like to apply for …*', '*I want to …*'],
    ['*I am writing to …* (no short forms)', '*I’m writing to …* (short forms OK)'],
    ['*I look forward to hearing from you.*', '*Write soon! / See you soon!*'],
    ['*Yours sincerely / Yours faithfully*', '*Love / Best wishes / All my love*'],
  ],
)}

## ៣. អាន៖ សរសេរសេចក្ដីព្រាង

${reading('Vichea writes a draft (original text)', [
  'Vichea’s aunt gave him some paper and went back to her work. **While** she was in the office, he started his draft letter. **Before** writing the main part, he wrote his address, the date, and the director’s name and address on the left. **After** doing that, he made a few notes, because they would help him organise his ideas.',
  'Half an hour later, **when** he had finished, he read his letter carefully and changed bits **until** he was satisfied. **As soon as** he had signed it, he took it to his aunt to check.',
])}

## ៤. វេយ្យាករណ៍៖ ពាក្យភ្ជាប់ពេលវេលា

${figure('time-connectors.svg', 'បន្ទាត់ពេលវេលាដែលមានសកម្មភាព A «write notes» និង B «write the letter»៖ before — A មុន B; after — B ក្រោយ A; as soon as — B ភ្លាមៗក្រោយ A (ព្រួញខ្លី); while — A និង B ក្នុងពេលតែមួយ (របារត្រួតគ្នា); when — នៅពេល (ចំណុច); until — បន្តរហូតដល់ចំណុចមួយ (ព្រួញឈប់ត្រង់បន្ទាត់)', 'រូប១០.៣ before, after, as soon as, while, when, until')}

${forms([
  ['ភ្លាមៗក្រោយ', 'As soon as + S + V, S + V', 'As soon as she had gone, he started his draft.'],
  ['ក្នុងពេលជាមួយគ្នា (សកម្មភាពវែង)', 'While + S + was/were V-ing, …', 'While he was writing, Mary was working in her office.'],
  ['មុន / ក្រោយ + V-ing', 'Before / After + V-ing, S + V', 'Before writing the main part, he wrote the address.'],
  ['រហូតដល់', 'S + V + until + S + V', 'He changed bits until he was satisfied.'],
])}

### កំហុស៖ while ធៀប during

- **while** + clause (S + V)៖ *while he was writing*
- **during** + noun៖ *during the holiday* — ✘ *during he was writing*
`,
  practice: [
    ['Fill in: *___ she had gone, Vichea started his draft letter.* (immediately after)', '*As soon as*'],
    ['Fill in: *He changed bits here and there ___ he was fully satisfied.*', '*until*'],
    ['Where does the sender’s address go in an English formal letter?', '*In the top right-hand corner, with the date under it.*'],
    ['Make this informal sentence formal: *I want to say thanks for your letter.*', '*I would like to thank you for your letter.*'],
    ['Correct: *During he was writing, his aunt was at work.*', '*While he was writing, his aunt was at work.*'],
  ],
  keyPoints: [
    'Formal letter៖ sender’s address + date (ស្ដាំ) · receiver’s address (ឆ្វេង) · Dear … · paragraphs · I look forward to hearing from you · Yours sincerely/faithfully + signature។',
    'Formal = គ្មាន short forms, ពាក្យគួរសម; informal = ពាក្យធម្មតា short forms បាន។',
    'as soon as = ភ្លាមៗក្រោយ · while + clause · during + noun · until = រហូតដល់។',
    'Before/After + V-ing ក៏ប្រើបាន (Before writing…)។',
  ],
  questions: [
    mc('*___ she had gone, he started writing.* (immediately after)', [['As soon as', true], ['Until', false], ['While', false], ['Before', false]], 'as soon as។'),
    mc('*He kept changing the letter ___ he was satisfied.*', [['until', true], ['while', false], ['as if', false], ['during', false]], 'until។'),
    mc('*___ he was writing, his aunt was working in her office.*', [['While', true], ['During', false], ['Until', false], ['As soon as', false]], 'while + clause។'),
    mc('In a formal English letter, where do you write your own address?', [['top right', true], ['bottom left', false], ['in the middle', false], ['you never write it', false]], 'sender’s address = top right។'),
    mc('Which closing goes with *Dear Ms Hardy*?', [['Yours sincerely', true], ['Yours faithfully', false], ['Love', false], ['See you!', false]], 'ស្គាល់ឈ្មោះ → Yours sincerely។'),
    mc('Which sentence is the most formal?', [['I would like to apply for the competition.', true], ['I wanna join your competition.', false], ['Hi! Can I join?', false], ['I’m gonna apply.', false]], 'ពាក្យផ្លូវការ។'),
    fillBlank('Complete with **during** or **while**: *I visited my uncle ___ the holidays.*', ['during'], 'during + noun។'),
    fillBlank('Complete: *Write a ___ first, then a final copy.* (first version)', ['draft'], 'draft = សេចក្ដីព្រាង។'),
    trueFalse('Short forms like *I’m* and *don’t* are best avoided in a formal letter.', true, 'formal letter ជៀសវាង short forms។'),
    match('Match the formal and informal expressions.', [['I would like to thank you', 'Thanks a lot'], ['I look forward to hearing from you', 'Write soon'], ['Yours sincerely', 'Love'], ['I am writing to inform you', 'Just to let you know']], 'formal ↔ informal។'),
  ],
});

const unit3 = lesson({
  title: 'Official Letters (3): Winning a Prize — Writing a Letter from Notes',
  slug: 'eng-letters-from-notes',
  minutes: 45,
  source: 'Chapter 10, Unit 3 (pp. 61–62)',
  objectives: [
    'បំប្លែងកំណត់ត្រា (notes) ទៅជាលិខិតផ្លូវការពេញលេញ។',
    'ប្រើពាក្យភ្ជាប់លទ្ធផល **consequently, as a consequence, therefore, as a result**។',
    'ពិនិត្យ និងកែលម្អសេចក្ដីព្រាង (editing)។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['suggestion', 'n.', 'សំណូមពរ / យោបល់', 'She made a useful suggestion.'],
  ['improvement', 'n.', 'ការកែលម្អ', 'He made a few further improvements.'],
  ['select', 'v.', 'ជ្រើសរើស', 'Only the best letters were selected.'],
  ['impress', 'v.', 'ធ្វើឱ្យចាប់អារម្មណ៍ / កោតសរសើរ', 'He impressed the director with his ideas.'],
  ['positive attitude', 'n.', 'អាកប្បកិរិយាវិជ្ជមាន', 'She liked his positive attitude.'],
  ['award', 'v.', 'ផ្ដល់រង្វាន់', 'He was awarded a return ticket.'],
  ['consequently', 'adv.', 'ជាលទ្ធផល', 'His ideas were excellent. Consequently, he was invited for an interview.'],
])}

## ២. អាន៖ ឈ្នះរង្វាន់

${reading('The letter that won (original text)', [
  'Vichea’s aunt read his draft carefully. “It’s good,” she said. “My only suggestion is to remove the sentence about me. Just say you have always wanted to visit Mondulkiri.” Vichea made the change, added a few more improvements, and posted the final copy that evening.',
  'Mekong Journeys received hundreds of letters, but only the best were passed to the director, Ms Sreymom. One of them was from a Vichea Chan. His ideas were clear and interesting; **consequently**, he was invited for an interview. There he impressed her with his knowledge and his positive attitude. **As a result**, he was selected as one of the ten winners and awarded a return ticket to Mondulkiri.',
])}

## ៣. ពីកំណត់ត្រាទៅលិខិត

${table(
  ['Notes', 'Full sentence in the letter'],
  [
    ['*have wanted to go to Mondulkiri for a long time*', '*I have wanted to visit Mondulkiri for a long time.*'],
    ['*interested in other places — people, way of life, culture*', '*I am interested in other places, especially their people, way of life and culture.*'],
    ['*can speak some Bunong*', '*I can also speak a little Bunong, the language of many people in the province.*'],
    ['*experience: 6 articles, university magazine*', '*I have written six articles for my university magazine.*'],
    ['*like adventure, enjoy writing*', '*I enjoy adventure and writing, so this trip would be ideal for me.*'],
  ],
)}

${figure('letter-paragraph-plan.svg', 'ផែនការលិខិត ៤ ប្រអប់ពីលើចុះក្រោម៖ OPENING — why I am writing (reply to the advertisement in The Phnom Penh Post this morning); PARAGRAPH 2 — about me (interests, languages, experience); PARAGRAPH 3 — what I would write about and why I should be chosen; CLOSING — thank you + I look forward to hearing from you + Yours sincerely; ព្រួញពីកំណត់ត្រាខ្លីៗនៅខាងឆ្វេងចូលប្រអប់ត្រូវគ្នា', 'រូប១០.៤ ពីកំណត់ត្រា (notes) ទៅផែនការកថាខណ្ឌនៃលិខិត')}

### ឧទាហរណ៍៖ លិខិតពេញ (គំរូ)

${reading('Model letter', [
  'Dear Ms Sreymom,',
  'I would like to reply to the advertisement your company placed in this morning’s newspaper.',
  'I have wanted to visit Mondulkiri for a long time. I am interested in other places — the people, their way of life and their culture. I have written six articles for my university magazine, and I can speak a little Bunong.',
  'In Mondulkiri I would like to write about everyday life in a Bunong village rather than only about the waterfalls. Consequently, I believe my articles would help your readers get beneath the surface of the province.',
  'Thank you for considering my application. I look forward to hearing from you.',
  'Yours sincerely,  Vichea Chan',
])}

## ៤. វេយ្យាករណ៍៖ ពាក្យភ្ជាប់លទ្ធផល

${forms([
  ['ប្រយោគថ្មី', 'Cause. Consequently, / As a result, / Therefore, + result', 'His ideas were excellent. Consequently, he was invited for an interview.'],
  ['ក្នុងប្រយោគតែមួយ', 'Cause, so + result', 'His ideas were excellent, so he was invited.'],
  ['as a consequence of + noun', 'As a consequence of + noun, result', 'As a consequence of his hard work, he won the prize.'],
])}

### កំហុស៖ comma splice

- ✘ *His ideas were good, consequently he was invited.*
- ✔ *His ideas were good. **Consequently,** he was invited.* ឬ *… good; consequently, he was invited.*
`,
  practice: [
    ['Turn the note into a sentence: *enjoy writing — want to be a journalist*', '*I enjoy writing, and I would like to become a journalist.*'],
    ['Join with **Consequently**: *He impressed the director. He was selected.*', '*He impressed the director. Consequently, he was selected.*'],
    ['Why did the aunt suggest removing the sentence about her?', '*Because it wasn’t necessary; the letter only needed to say he had always wanted to visit Mondulkiri.*'],
    ['Why was the letter called a *draft*?', '*Because it was a first version, not the final copy.*'],
    ['Write the opening sentence of a letter replying to a job advert in yesterday’s newspaper.', '*I would like to reply to the advertisement for a receptionist which appeared in yesterday’s newspaper.*'],
  ],
  keyPoints: [
    'Notes → ប្រយោគពេញ៖ បន្ថែមប្រធាន កិរិយាស័ព្ទ និងពាក្យភ្ជាប់។',
    'ផែនការ៖ Opening → About me → Why me / what I will do → Closing។',
    'Consequently / As a result / Therefore + comma — ចាប់ផ្ដើមប្រយោគថ្មី។',
    'ពិនិត្យសេចក្ដីព្រាង៖ លុបព័ត៌មានមិនចាំបាច់ កែវេយ្យាករណ៍ និងអក្ខរាវិរុទ្ធ។',
  ],
  questions: [
    mc('*His ideas were excellent. ___, he was invited for an interview.*', [['Consequently', true], ['Although', false], ['Unless', false], ['While', false]], 'លទ្ធផល។'),
    mc('Which is punctuated correctly?', [['He worked hard. As a result, he won.', true], ['He worked hard, as a result he won.', false], ['He worked hard as a result, he won.', false], ['He worked hard. As a result he, won.', false]], 'ចាប់ផ្ដើមប្រយោគថ្មី + comma។'),
    mc('*As a consequence ___ his hard work, he won the prize.*', [['of', true], ['to', false], ['from', false], ['for', false]], 'as a consequence of + noun។'),
    mc('What did the aunt think of Vichea’s draft?', [['It was good, with one small change needed.', true], ['It was terrible.', false], ['It was too short.', false], ['It should be informal.', false]], 'one suggestion only។'),
    mc('Why was Vichea selected?', [['His ideas were excellent and he impressed the director.', true], ['He knew the director’s family.', false], ['He paid for the ticket.', false], ['He was the only applicant.', false]], 'ideas + positive attitude។'),
    mc('Which note best becomes *I can speak a little Bunong*?', [['can speak some Bunong', true], ['like adventure', false], ['enjoy writing', false], ['6 articles', false]], 'notes → sentence។'),
    fillBlank('Complete: *He was ___ a free return ticket.* (given as a prize)', ['awarded'], 'award = ផ្ដល់រង្វាន់។'),
    fillBlank('Complete: *She liked his positive ___ .* (way of thinking)', ['attitude'], 'positive attitude។'),
    trueFalse('A draft is the final copy of a letter that you post.', false, 'draft = សេចក្ដីព្រាងដំបូង។'),
    match('Match each part of the letter plan with its content.', [['Opening', 'why I am writing'], ['Paragraph 2', 'my interests and experience'], ['Paragraph 3', 'why I should be chosen'], ['Closing', 'I look forward to hearing from you']], 'ផែនការលិខិត។'),
  ],
});

export const CHAPTER_10 = {
  title: 'Chapter 10: Writing Official Letters — ការសរសេរលិខិតផ្លូវការ',
  description:
    'ការប្រកួតសរសេរ ប្លង់លិខិតផ្លូវការ ពីកំណត់ត្រាទៅលិខិត និងការកែសេចក្ដីព្រាង · វេយ្យាករណ៍៖ as if/as though, time connectors (after, as soon as, before, until, when, while) និង consequently/as a result។',
  lessons: [unit1, unit2, unit3],
};
