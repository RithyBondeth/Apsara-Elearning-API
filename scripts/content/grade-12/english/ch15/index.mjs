// Chapter 15 — The Monarchy (textbook pp. 87–92)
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

const SOURCE = 'Chapter 15 (pp. 87–92); the online copy ends at Chapter 12, so this is an original lesson on the chapter title';

const unit1 = lesson({
  title: 'The Monarchy (1): A Constitutional Monarchy — Relative Clauses with whose, where, when',
  slug: 'eng-monarchy-constitutional',
  minutes: 45,
  source: SOURCE,
  objectives: [
    'ពន្យល់ពីរបបរាជានិយមអាស្រ័យរដ្ឋធម្មនុញ្ញ និងតួនាទីព្រះមហាក្សត្រ ជាភាសាអង់គ្លេស។',
    'ស្គាល់អំណាចទាំងបី (legislative, executive, judicial)។',
    'ប្រើ relative clauses ជាមួយ **whose**, **where**, **when**។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['monarchy', 'n.', 'រាជាធិបតេយ្យ / របបរាជានិយម', 'Cambodia is a constitutional monarchy.'],
  ['constitution', 'n.', 'រដ្ឋធម្មនុញ្ញ', 'The Constitution was adopted in 1993.'],
  ['reign', 'v./n.', 'សោយរាជ្យ / រជ្ជកាល', 'The King reigns but does not govern.'],
  ['govern', 'v.', 'គ្រប់គ្រង (រដ្ឋ)', 'The Royal Government governs the country.'],
  ['throne', 'n.', 'រាជបល្ល័ង្ក', 'The Royal Council of the Throne chooses the King.'],
  ['symbol', 'n.', 'និមិត្តរូប', 'The King is a symbol of national unity.'],
  ['legislative / executive / judicial', 'adj.', 'នីតិប្បញ្ញត្តិ / នីតិប្រតិបត្តិ / តុលាការ', 'There are three separate powers.'],
  ['coronation', 'n.', 'ពិធីគ្រងរាជ្យ', 'The coronation took place in October 2004.'],
])}

## ២. អាន៖ ព្រះមហាក្សត្រសោយរាជ្យ តែមិនគ្រប់គ្រង

${reading('A king who reigns (original text)', [
  'In **1993**, after many years of war, Cambodia adopted a new **Constitution**, which made the country a **constitutional monarchy**. Article 7 of the Constitution says that the King shall **reign** but shall not **govern**. This means that the King is the Head of State and a **symbol** of national unity, but the country is run by elected politicians.',
  'Power is divided into three parts. The **legislative** power, **whose** job is to make laws, belongs to the National Assembly and the Senate. The **executive** power belongs to the Royal Government, led by the Prime Minister. The **judicial** power belongs to the courts, **where** cases are judged independently.',
  'Cambodia’s king is not chosen simply by birth. When the throne is empty, the **Royal Council of the Throne** chooses a new king from the royal descendants of King Ang Duong, King Norodom and King Sisowath. This happened in **October 2004**, **when** King Norodom Sihamoni was chosen to succeed his father, King Norodom Sihanouk.',
])}

${figure('constitutional-monarchy-structure.svg', 'ដ្យាក្រាមរចនាសម្ព័ន្ធ៖ ខាងលើ "THE KING — Head of State, symbol of unity (reigns, does not govern)"; ខាងក្រោម ជួរឈរបី៖ LEGISLATIVE — National Assembly + Senate (make laws); EXECUTIVE — Royal Government, Prime Minister & ministers (carry out laws); JUDICIAL — courts (judge cases); ខាងក្រោមបំផុត "THE PEOPLE — vote in elections" ព្រួញឡើងទៅ National Assembly; ចំហៀង "Constitution 1993"', 'រូប១៥.១ រចនាសម្ព័ន្ធរាជាធិបតេយ្យអាស្រ័យរដ្ឋធម្មនុញ្ញ')}

## ៣. វេយ្យាករណ៍៖ whose · where · when

${forms([
  ['កម្មសិទ្ធិ (របស់…)', 'noun + whose + noun + verb', 'The Assembly, whose members are elected, makes laws.'],
  ['ទីកន្លែង', 'place + where + S + V', 'The Royal Palace is the place where the King lives.'],
  ['ពេលវេលា', 'time + when + S + V', '1993 was the year when the monarchy was restored.'],
])}

### ឧទាហរណ៍

${examples([
  ['The King is the person **whose** role is to unite the nation.', 'ព្រះមហាក្សត្រជាបុគ្គលដែលមានតួនាទីបង្រួបបង្រួមជាតិ។'],
  ['Phnom Penh is the city **where** the National Assembly meets.', 'ភ្នំពេញជាទីក្រុងដែលរដ្ឋសភាប្រជុំ។'],
  ['October 2004 was the month **when** King Norodom Sihamoni was crowned.', 'ខែតុលា ២០០៤ ជាខែដែលព្រះបាទនរោត្តម សីហមុនី ឡើងគ្រងរាជ្យ។'],
])}

### កំហុស៖ whose ≠ who’s

- **whose** = របស់អ្នកណា (possessive)៖ *the king **whose** father …*
- **who’s** = who is / who has៖ ***Who’s** the Prime Minister?*
`,
  practice: [
    ['Join with **whose**: *The Senate is part of the legislature. Its members review laws.*', '*The Senate, whose members review laws, is part of the legislature.*'],
    ['Join with **where**: *This is the hall. The King receives foreign visitors there.*', '*This is the hall where the King receives foreign visitors.*'],
    ['Join with **when**: *1993 was the year. Cambodia adopted its new Constitution then.*', '*1993 was the year when Cambodia adopted its new Constitution.*'],
    ['What does "the King reigns but does not govern" mean?', '*The King is Head of State and a symbol, but the elected government runs the country.*'],
    ['Who chooses a new king in Cambodia?', '*The Royal Council of the Throne.*'],
  ],
  keyPoints: [
    'Constitution 1993 → constitutional monarchy · King reigns but does not govern (Article 7)។',
    'អំណាចបី៖ legislative (Assembly + Senate) · executive (Royal Government) · judicial (courts)។',
    'Royal Council of the Throne ជ្រើសរើសព្រះមហាក្សត្រ · King Norodom Sihamoni ចាប់ពីឆ្នាំ 2004។',
    'whose = ម្ចាស់ · where = ទីកន្លែង · when = ពេលវេលា។',
  ],
  questions: [
    mc('What kind of state is Cambodia?', [['a constitutional monarchy', true], ['an absolute monarchy', false], ['a republic with a president', false], ['a colony', false]], 'constitutional monarchy។'),
    mc('Which body makes the laws?', [['the National Assembly and the Senate', true], ['the courts', false], ['the Royal Council of the Throne only', false], ['the army', false]], 'legislative។'),
    mc('*The Royal Palace is the place ___ the King lives.*', [['where', true], ['whose', false], ['when', false], ['which', false]], 'place → where។'),
    mc('*The Assembly, ___ members are elected, meets in Phnom Penh.*', [['whose', true], ['who’s', false], ['where', false], ['which', false]], 'possession → whose។'),
    mc('*2004 was the year ___ a new king was crowned.*', [['when', true], ['where', false], ['whose', false], ['who', false]], 'time → when។'),
    mc('Who chooses the King when the throne is empty?', [['the Royal Council of the Throne', true], ['the people in a referendum', false], ['the courts', false], ['foreign countries', false]], 'Royal Council of the Throne។'),
    fillBlank('Complete (one word): *The King shall ___ but shall not govern.*', ['reign'], 'Article 7។'),
    fillBlank('Complete (year): *Cambodia adopted its present Constitution in ___.*', ['1993'], '1993។'),
    trueFalse('Under the Constitution, the King runs the government day by day.', false, 'The Royal Government governs។'),
    match('Match each power with who holds it.', [['legislative', 'the National Assembly and the Senate'], ['executive', 'the Royal Government'], ['judicial', 'the courts'], ['Head of State', 'the King']], 'separation of powers។'),
  ],
});

const unit2 = lesson({
  title: 'The Monarchy (2): Two Kings — Writing a Biography with Past Tenses',
  slug: 'eng-monarchy-two-kings',
  minutes: 45,
  source: SOURCE,
  objectives: [
    'អាន និងសរសេរជីវប្រវត្តិខ្លី (biography) ដោយប្រើ past simple, past perfect និង passive (*was born, was crowned*)។',
    'រៀបរាប់ព្រឹត្តិការណ៍សំខាន់ៗក្នុងជីវិតព្រះមហាក្សត្រពីរអង្គ។',
    'ប្រើ time expressions៖ *in, on, at the age of, after, later, until*។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['be born', 'v.', 'ប្រសូត / កើត', 'King Norodom Sihamoni was born in 1953.'],
  ['be crowned', 'v.', 'ឡើងគ្រងរាជ្យ (ទទួលមកុដ)', 'He was crowned in 2004.'],
  ['independence', 'n.', 'ឯករាជ្យ', 'Cambodia gained independence in 1953.'],
  ['abdicate', 'v.', 'ដាក់រាជ្យ', 'King Sihanouk abdicated in 1955 and in 2004.'],
  ['ambassador', 'n.', 'ឯកអគ្គរដ្ឋទូត', 'He was Cambodia’s ambassador to UNESCO.'],
  ['succeed (sb)', 'v.', 'ស្នងរាជ្យ / ស្នងតំណែង', 'He succeeded his father as king.'],
  ['classical dance', 'n.', 'របាំបុរាណ', 'He taught classical dance in Paris.'],
  ['mourn', 'v.', 'កាន់ទុក្ខ', 'The whole nation mourned his death.'],
])}

## ២. អាន៖ ព្រះមហាក្សត្រពីរអង្គ

${reading('The King-Father (original text)', [
  'King **Norodom Sihanouk** was born on **31 October 1922**. He was crowned in 1941, when he was only eighteen. At that time Cambodia was a French protectorate, and he led the campaign that won the country’s **independence** on **9 November 1953** — the day Cambodians celebrate as Independence Day.',
  'He **abdicated** in 1955 so that he could take part in politics, and he led the country for many years. After the long years of war, he **became** king again in 1993, when the new Constitution was adopted. In 2004, after he **had reigned** for more than ten years, he abdicated for the second time and was given the title **King-Father**. He died in October 2012, and the whole nation mourned him.',
])}

${reading('King Norodom Sihamoni (original text)', [
  'King **Norodom Sihamoni** was born in Phnom Penh on **14 May 1953**. As a young man he studied in Prague, where he learned classical dance and music, and later he studied film-making. He then lived in France for many years, where he taught classical dance and led a ballet company.',
  'In 1993 he **was appointed** Cambodia’s ambassador to **UNESCO** in Paris. In October 2004, after his father **had abdicated**, the Royal Council of the Throne **chose** him as the new King, and he **was crowned** on **29 October 2004**.',
])}

${figure('two-kings-timeline.svg', 'ខ្សែពេលវេលាពីរជួរស្របគ្នា៖ ជួរលើ (ពណ៌មាស) King Norodom Sihanouk — 1922 born · 1941 crowned · 1953 independence (9 Nov) · 1955 abdicates · 1993 king again · 2004 abdicates, King-Father · 2012 dies; ជួរក្រោម (ពណ៌ខៀវ) King Norodom Sihamoni — 1953 born (14 May) · studies in Prague · teaches dance in France · 1993 ambassador to UNESCO · 2004 crowned (29 Oct); ខ្សែបញ្ឈរចុចតភ្ជាប់ឆ្នាំ 1953, 1993, 2004', 'រូប១៥.២ ខ្សែពេលវេលានៃព្រះមហាក្សត្រពីរអង្គ')}

## ៣. វេយ្យាករណ៍៖ tense ក្នុងជីវប្រវត្តិ

${forms([
  ['ព្រឹត្តិការណ៍តាមលំដាប់', 'past simple', 'He studied in Prague. He taught dance in France.'],
  ['ព្រឹត្តិការណ៍មុនព្រឹត្តិការណ៍មួយទៀត', 'past perfect: had + V3', 'After his father had abdicated, he was chosen as King.'],
  ['ព្រឹត្តិការណ៍ដែលគេធ្វើចំពោះគាត់', 'past passive: was/were + V3', 'He was born in 1953. He was crowned in 2004.'],
])}

### ចំណុចសំខាន់៖ Preposition នៃពេល

${table(
  ['preposition', 'ប្រើជាមួយ', 'ឧទាហរណ៍'],
  [
    ['in', 'ឆ្នាំ / ខែ', 'in 1953 · in October'],
    ['on', 'ថ្ងៃ / កាលបរិច្ឆេទពេញ', 'on 9 November 1953'],
    ['at the age of', 'អាយុ', 'at the age of eighteen'],
    ['from … until / to', 'រយៈពេល', 'from 1993 until 2004'],
  ],
)}
`,
  practice: [
    ['When did Cambodia gain independence?', '*On 9 November 1953.*'],
    ['Complete: *King Sihamoni ___ (bear) on 14 May 1953.*', '*was born*'],
    ['Complete: *After his father ___ (abdicate), he was chosen as King.*', '*had abdicated*'],
    ['Where did King Sihamoni study dance and music?', '*In Prague.*'],
    ['Write a three-sentence biography of a person you admire, using *was born*, past simple and *after … had …*.', 'ឧ. *My grandmother was born in Kampong Cham in 1950. She worked as a teacher for thirty years. After she had retired, she opened a small library.*'],
  ],
  keyPoints: [
    'Norodom Sihanouk៖ born 1922 · independence 9 Nov 1953 · King-Father ពីឆ្នាំ 2004 · died 2012។',
    'Norodom Sihamoni៖ born 14 May 1953 · Prague · UNESCO ambassador 1993 · crowned 29 Oct 2004។',
    'Biography = past simple + past perfect + past passive (was born, was crowned)។',
    'in + year/month · on + date · at the age of + number។',
  ],
  questions: [
    mc('When is Independence Day in Cambodia?', [['9 November', true], ['10 December', false], ['14 April', false], ['29 October', false]], '9 Nov 1953។'),
    mc('*King Norodom Sihamoni ___ in 1953.*', [['was born', true], ['born', false], ['has born', false], ['is born', false]], 'was born។'),
    mc('*After his father ___, he was chosen as King.*', [['had abdicated', true], ['has abdicated', false], ['abdicates', false], ['was abdicating', false]], 'earlier past → past perfect។'),
    mc('When was King Norodom Sihamoni crowned?', [['29 October 2004', true], ['9 November 1953', false], ['24 September 1993', false], ['31 October 1922', false]], '29 Oct 2004។'),
    mc('Where did King Sihamoni serve as ambassador?', [['UNESCO in Paris', true], ['the United Nations in New York', false], ['ASEAN in Jakarta', false], ['Bangkok', false]], 'UNESCO។'),
    mc('Choose the correct preposition: *He was crowned ___ 29 October 2004.*', [['on', true], ['in', false], ['at', false], ['by', false]], 'on + date។'),
    fillBlank('Complete (one word): *In 2004 King Sihanouk ___ and was given the title King-Father.* (gave up the throne)', ['abdicated'], 'abdicate។'),
    fillBlank('Complete: *King Sihanouk was crowned at the ___ of eighteen.*', ['age'], 'at the age of។'),
    trueFalse('King Norodom Sihamoni studied classical dance and music in Prague.', true, 'Prague។'),
    match('Match the year with the event.', [['1922', 'King Norodom Sihanouk is born'], ['1953', 'Cambodia gains independence'], ['1993', 'the new Constitution restores the monarchy'], ['2004', 'King Norodom Sihamoni is crowned']], 'timeline។'),
  ],
});

export const CHAPTER_15 = {
  title: 'Chapter 15: The Monarchy — រាជាធិបតេយ្យ',
  description:
    'របបរាជានិយមអាស្រ័យរដ្ឋធម្មនុញ្ញ អំណាចទាំងបី និងជីវប្រវត្តិព្រះមហាក្សត្រពីរអង្គ · វេយ្យាករណ៍៖ whose / where / when, past simple, past perfect, past passive និង preposition នៃពេល។',
  lessons: [unit1, unit2],
};
