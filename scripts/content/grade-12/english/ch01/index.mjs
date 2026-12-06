// Chapter 1 — Applying For A Job (textbook pp. 1–8)
// Units: 1 Applying for a job (part one) · 2 (part two) · 3 (part three)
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
  title: 'Applying for a Job (1): Job Adverts, CVs and Relative Clauses',
  slug: 'eng-job-adverts-relative-clauses',
  minutes: 45,
  source: 'Chapter 1, Unit 1 (pp. 1–3)',
  objectives: [
    'និយាយអំពីការងារដែលខ្លួនចង់ធ្វើក្រោយបញ្ចប់ការសិក្សា (I want to be… / I’m interested in…)។',
    'អានការផ្សាយពាណិជ្ជកម្មការងារ (job advertisement) ហើយរកព័ត៌មានសំខាន់ៗ។',
    'ពន្យល់ថា CV (curriculum vitae) ជាអ្វី និងមានព័ត៌មានអ្វីខ្លះ។',
    'ប្រើ relative clauses ជាមួយ **who** (មនុស្ស) និង **which** (វត្ថុ) ដើម្បីភ្ជាប់ប្រយោគពីរជាមួយ។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['career', 'n.', 'អាជីព', 'Teaching is a good career for patient people.'],
  ['tour guide', 'n.', 'មគ្គុទ្ទេសក៍ទេសចរណ៍', 'A tour guide shows visitors around Angkor Wat.'],
  ['reporter', 'n.', 'អ្នកយកព័ត៌មាន', 'The reporter interviewed the farmers after the flood.'],
  ['interpreter', 'n.', 'អ្នកបកប្រែផ្ទាល់មាត់', 'She works as an interpreter at international meetings.'],
  ['advertisement (advert, ad)', 'n.', 'ការផ្សាយពាណិជ្ជកម្ម / សេចក្ដីជូនដំណឹង', 'I saw an advertisement for the job in the newspaper.'],
  ['application form', 'n.', 'ពាក្យស្នើសុំ (ទម្រង់បំពេញ)', 'Fill in the application form in clear handwriting.'],
  ['CV (curriculum vitae)', 'n.', 'ប្រវត្តិរូបសង្ខេប', 'Send your CV with a recent photograph.'],
  ['qualification', 'n.', 'សញ្ញាបត្រ / គុណវុឌ្ឍិ', 'The main qualification is a Grade 12 certificate.'],
  ['experience', 'n.', 'បទពិសោធន៍', 'Do you have any experience of working in a hotel?'],
  ['candidate / applicant', 'n.', 'បេក្ខជន / អ្នកដាក់ពាក្យ', 'Candidates must be between 18 and 30 years old.'],
  ['public relations', 'n.', 'ទំនាក់ទំនងសាធារណៈ', 'Good public relations skills help you deal with customers.'],
  ['circumstances', 'n. (pl.)', 'កាលៈទេសៈ / ស្ថានភាព', 'Guides must work in difficult circumstances.'],
])}

## ២. និយាយអំពីការងារដែលអ្នកចង់ធ្វើ

នៅពេលចង់និយាយពីបំណងអាជីព យើងប្រើឃ្លាងាយៗទាំងនេះ៖

${table(
  ['ឃ្លា', 'ឧទាហរណ៍'],
  [
    ['I want to be / become + a job', '*I want to become a nurse.*'],
    ['I’m interested in + noun / V-ing', '*I’m interested in the news.* · *I’m interested in helping people.*'],
    ['I love / enjoy + V-ing, so I want to …', '*I love sightseeing, so I want to be a tour guide.*'],
    ['I’d like to work as + a job', '*I’d like to work as an interpreter.*'],
  ],
)}

### កំហុស៖ interested in + V-ing មិនមែន + to V

- ✘ *I’m interested in ~~to help~~ people.*
- ✔ *I’m interested in **helping** people.* — ក្រោយ preposition (in, on, at, of…) កិរិយាសព្ទត្រូវប្រើទម្រង់ **V-ing**។

${dialogue('Two students talk about the future (original dialogue)', [
  ['Dara', 'What do you want to do when you leave school, Malis?'],
  ['Malis', 'I’m interested in foreign languages, so I’d like to work as an interpreter.'],
  ['Dara', 'That sounds great. Which languages do you study?'],
  ['Malis', 'English and Japanese. What about you?'],
  ['Dara', 'I enjoy fixing things, so I want to become an engineer who builds bridges.'],
])}

## ៣. អានការផ្សាយការងារ (Reading a job advert)

${reading('Advertisement — Riverside Hotel, Siem Reap (original example)', [
  '**RIVERSIDE HOTEL** is looking for **three receptionists** and **one driver**.',
  'We need young men or women **between 20 and 28 years old** with: (1) a Grade 12 certificate; (2) good spoken English; (3) a friendly manner and good public relations skills; (4) the ability to work evenings and weekends.',
  'Interested candidates should send a completed **application form** with a **CV** and a recent photograph to the Manager **by 15 March**.',
])}

ការផ្សាយការងារភាគច្រើនមាន **៥ ផ្នែក**៖ ១) ឈ្មោះអ្នកជ្រើសរើស ២) មុខតំណែង និងចំនួន ៣) លក្ខខណ្ឌ (អាយុ សញ្ញាបត្រ ជំនាញ) ៤) ឯកសារត្រូវផ្ញើ ៥) ថ្ងៃផុតកំណត់ (deadline)។

${figure('job-advert-anatomy.svg', 'ផ្ទាំងការផ្សាយការងារគំរូ មានព្រួញចង្អុលប្រាប់ផ្នែកនីមួយៗ៖ ឈ្មោះក្រុមហ៊ុន មុខតំណែង លក្ខខណ្ឌ ឯកសារត្រូវផ្ញើ និងថ្ងៃផុតកំណត់; នៅខាងស្ដាំមានក្រដាស CV ដែលមានផ្នែក Personal details, Education, Skills, Experience', 'រូប១.១ ផ្នែកសំខាន់ៗនៃការផ្សាយការងារ និង CV')}

### និយមន័យ៖ CV (curriculum vitae)

**CV** គឺជាឯកសារខ្លីមួយ (១–២ ទំព័រ) ដែលប្រាប់និយោជក (employer) អំពី **ព័ត៌មានផ្ទាល់ខ្លួន** (personal details), **ការសិក្សា** (education), **ជំនាញ** (skills — ភាសា កុំព្យូទ័រ…), **បទពិសោធន៍ការងារ** (experience) និង **ចំណង់ចំណូលចិត្ត** (interests)។ គេផ្ញើ CV ជាមួយ application form ឬលិខិតសុំការងារ។

## ៤. វេយ្យាករណ៍៖ Relative clauses — who / which

**Relative clause** គឺជាឃ្លាដែលពន្យល់បន្ថែមអំពីនាម (noun) ដែលនៅពីមុខវា។ វាជួយ **ភ្ជាប់ប្រយោគពីរ** ជាប្រយោគតែមួយ ដោយមិនបាច់និយាយនាមដដែលពីរដង។

${forms([
  ['មនុស្ស (people)', 'noun + who + verb …', 'The manager who interviewed Bora was kind.'],
  ['វត្ថុ / សត្វ / គំនិត (things)', 'noun + which + verb …', 'The hotel which needs guides is in Phnom Penh.'],
  ['មនុស្ស ឬវត្ថុ (ក្នុងការនិយាយ)', 'noun + that + verb …', 'The job that I want is in a hotel.'],
])}

${figure('relative-who-which.svg', 'ដ្យាក្រាមភ្ជាប់ប្រយោគពីរ៖ ប្រយោគ A «The hotel needs guides.» និងប្រយោគ B «It is in Phnom Penh.»; ពាក្យ It ត្រូវបានជំនួសដោយ which ហើយបញ្ចូលទៅក្រោយ The hotel ដើម្បីបង្កើត «The hotel which needs guides is in Phnom Penh.»; ខាងក្រោមមានប្រអប់ពណ៌ who = មនុស្ស និង which = វត្ថុ', 'រូប១.២ របៀបភ្ជាប់ប្រយោគពីរដោយ who / which')}

### ឧទាហរណ៍៖ ភ្ជាប់ប្រយោគពីរ

${examples([
  ['A CV is necessary for the employer. It gives information about you. → A CV, **which** gives information about you, is necessary for the employer.', ''],
  ['Mr Narith is the manager. He works at the hotel. → Mr Narith is the manager **who** works at the hotel.', ''],
  ['The advert was in the newspaper. My brother read it. → The advert **which** my brother read was in the newspaper.', 'ពេល which ជាកម្មបទ (object) អាចលុបចោលបាន៖ *The advert my brother read…*'],
])}

### ចំណុចសំខាន់៖ កុំដាក់សព្វនាមពីរដង

ពេលប្រើ who/which រួចហើយ **កុំដាក់ he/she/it/them ម្ដងទៀត**។
- ✘ *The man who ~~he~~ teaches English is Mr Neak.*
- ✔ *The man who teaches English is Mr Neak.*
`,
  practice: [
    ['Join the sentences with **who** or **which**: *The hotel wants five tour guides. It is near the river.*', '*The hotel which is near the river wants five tour guides.* (ឬ *The hotel, which is near the river, wants five tour guides.*) — hotel ជាវត្ថុ ដូច្នេះប្រើ which។'],
    ['Join: *Bora has a brother. His brother is interested in the job.* (use who)', '*Bora has a brother who is interested in the job.* — brother ជាមនុស្ស → who; លុប His brother ចេញ។'],
    ['Correct the mistake: *I’m interested in to work as a reporter.*', '*I’m interested in **working** as a reporter.* — ក្រោយ in ប្រើ V-ing។'],
    ['Name four kinds of information that a CV usually contains.', 'Personal details (name, age, address), education/qualifications, skills (languages, computers), work experience — និងអាចមាន interests។'],
    ['Write one sentence about the job you want, with a reason.', 'ឧទាហរណ៍៖ *I enjoy working with numbers, so I want to become an accountant who helps small businesses.*'],
  ],
  keyPoints: [
    'និយាយពីអាជីព៖ *I want to be…*, *I’m interested in + noun/V-ing*, *I’d like to work as…*។',
    'ការផ្សាយការងារ៖ មុខតំណែង · លក្ខខណ្ឌ · ឯកសារត្រូវផ្ញើ · ថ្ងៃផុតកំណត់។',
    'CV = ព័ត៌មានផ្ទាល់ខ្លួន ការសិក្សា ជំនាញ បទពិសោធន៍ ចំណង់ចំណូលចិត្ត។',
    '**who** សម្រាប់មនុស្ស · **which** សម្រាប់វត្ថុ · **that** ប្រើបានទាំងពីរ (defining clause)។',
    'កុំដាក់ he/she/it ក្រោយ who/which ម្ដងទៀត។',
  ],
  questions: [
    mc('Choose the correct word: *The woman ___ interviewed me was very friendly.*', [['who', true], ['which', false], ['where', false], ['whose', false]], 'woman ជាមនុស្ស ហើយជាប្រធាន (subject) នៃ interviewed → who។'),
    mc('Choose the correct word: *The application form ___ I filled in was two pages long.*', [['which', true], ['who', false], ['where', false], ['when', false]], 'application form ជាវត្ថុ → which (ឬ that)។'),
    mc('Which sentence is correct?', [['I’m interested in becoming a nurse.', true], ['I’m interested in become a nurse.', false], ['I’m interested to becoming a nurse.', false], ['I’m interest in becoming a nurse.', false]], 'be interested **in** + V-ing។'),
    mc('What is a CV?', [['A short document about your education, skills and experience', true], ['A letter from the manager offering you a job', false], ['A newspaper advertisement for a job', false], ['A certificate you get after Grade 12', false]], 'CV (curriculum vitae) ប្រាប់និយោជកពីប្រវត្តិរូបរបស់អ្នក។'),
    mc('Which sentence has a mistake?', [['The man who he teaches us is Mr Neak.', true], ['The man who teaches us is Mr Neak.', false], ['The book which I bought is useful.', false], ['The job that she wants is in Siem Reap.', false]], 'មិនត្រូវដាក់ he ក្រោយ who ទេ។'),
    fillBlank('Complete: *A person who shows visitors around a city or temple is a tour ___.*', ['guide'], 'tour guide = មគ្គុទ្ទេសក៍ទេសចរណ៍។'),
    fillBlank('Complete with one relative pronoun: *This is the advert ___ my brother saw in the newspaper.* (thing)', ['which', 'that'], 'advert ជាវត្ថុ → which ឬ that។'),
    trueFalse('In a job advert, the "deadline" is the last day you can send your application.', true, 'deadline = ថ្ងៃផុតកំណត់។'),
    trueFalse('We use **which** for people and **who** for things.', false, 'ផ្ទុយវិញ៖ who = មនុស្ស, which = វត្ថុ។'),
    match('Match each job with what the person does.', [['reporter', 'collects and writes the news'], ['interpreter', 'translates spoken language'], ['tour guide', 'shows visitors around places'], ['receptionist', 'welcomes guests at the front desk']], 'ពាក្យអាជីពក្នុងមេរៀន។'),
  ],
});

const unit2 = lesson({
  title: 'Applying for a Job (2): Application Forms, Letters and Tenses',
  slug: 'eng-application-form-letter',
  minutes: 45,
  source: 'Chapter 1, Unit 2 (pp. 4–6)',
  objectives: [
    'បំពេញពាក្យស្នើសុំការងារ (application form) ដោយត្រឹមត្រូវ។',
    'ស្គាល់ទម្រង់លិខិតសុំការងារផ្លូវការ (letter of application) និងលិខិតឆ្លើយតប។',
    'ជ្រើសរើស tense ត្រឹមត្រូវ៖ present simple, present continuous, past simple, past continuous និង present perfect។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['personal data / details', 'n.', 'ព័ត៌មានផ្ទាល់ខ្លួន', 'Write your personal details at the top of the form.'],
  ['nationality', 'n.', 'សញ្ជាតិ', 'Nationality: Cambodian.'],
  ['married / single', 'adj.', 'រៀបការហើយ / នៅលីវ', 'Married: No.'],
  ['receptionist', 'n.', 'បុគ្គលិកទទួលភ្ញៀវ', 'The receptionist gave us our room key.'],
  ['enclose', 'v.', 'ភ្ជាប់មកជាមួយ (ក្នុងស្រោមសំបុត្រ)', 'I enclose my CV and a photograph.'],
  ['attitude', 'n.', 'អាកប្បកិរិយា / ផ្នត់គំនិត', 'She has a positive attitude to studying.'],
  ['chairperson', 'n.', 'ប្រធាន (គណៈកម្មការ)', 'The chairperson of the committee will interview you.'],
  ['selection committee', 'n.', 'គណៈកម្មការជ្រើសរើស', 'The selection committee chose four candidates.'],
  ['punctual', 'adj.', 'ទៀងពេល', 'Please be punctual: the interview starts at 8:00.'],
  ['appeal to someone (to do)', 'v.', 'អំពាវនាវ / សុំឱ្យ', 'We appeal to all applicants to arrive on time.'],
])}

## ២. ពាក្យស្នើសុំការងារ (Application form)

ទម្រង់បំពេញភាគច្រើនមានផ្នែកដូចខាងក្រោម។ ត្រូវសរសេរឱ្យ **ច្បាស់ ខ្លី និងពិត**។

${table(
  ['ផ្នែក', 'អ្វីត្រូវសរសេរ', 'ឧទាហរណ៍'],
  [
    ['Job applied for', 'មុខតំណែងដែលចង់បាន', 'Tour guide'],
    ['Personal data', 'ឈ្មោះ អាយុ សញ្ជាតិ ស្ថានភាពគ្រួសារ', 'Name: Chan Sophea · Age: 21 · Nationality: Cambodian'],
    ['Educational background', 'សាលា សញ្ញាបត្រ និងកម្រិត', 'Grade 12 certificate (Level: Good)'],
    ['Languages', 'Speaking / Reading / Writing', 'English — Good / Very good / Good'],
    ['Skills and experience', 'ជំនាញ និងការងារពីមុន', 'Basic computer skills; part-time receptionist'],
  ],
)}

## ៣. លិខិតសុំការងារ (Letter of application)

${reading('A letter of application (original example)', [
  'Dear Sir or Madam,',
  'I would like to apply for the job of **receptionist**, which appeared in your advertisement in last Saturday’s newspaper. I **enclose** my completed application form, my CV and a photograph.',
  'I **passed** my Grade 12 exam last year. Since then I **have studied** English and computing at evening classes. At the moment I **am working** part-time at a guesthouse in Battambang, where I **welcome** foreign guests every evening.',
  'I believe this experience would help me to work well at your hotel. I look forward to hearing from you.',
  'Yours faithfully,  Chan Sophea',
])}

${figure('application-letter-layout.svg', 'ប្លង់លិខិតសុំការងារ៖ អាសយដ្ឋានអ្នកផ្ញើ និងកាលបរិច្ឆេទនៅជ្រុងស្ដាំខាងលើ; ឈ្មោះ និងអាសយដ្ឋានអ្នកទទួលនៅខាងឆ្វេង; Dear Sir or Madam; កថាខណ្ឌ ១ ហេតុអ្វីសរសេរ; កថាខណ្ឌ ២ ការសិក្សា និងបទពិសោធន៍; កថាខណ្ឌ ៣ ហេតុអ្វីសមនឹងការងារ; I look forward to hearing from you; Yours faithfully និងហត្ថលេខា', 'រូប១.៣ ប្លង់លិខិតសុំការងារផ្លូវការ (៣ កថាខណ្ឌ)')}

### ចំណុចសំខាន់៖ Yours faithfully ឬ Yours sincerely?

- ចាប់ផ្ដើម **Dear Sir / Dear Madam / Dear Sir or Madam** (មិនស្គាល់ឈ្មោះ) → បញ្ចប់ **Yours faithfully**។
- ចាប់ផ្ដើម **Dear Mr Narith / Dear Ms Hardy** (ស្គាល់ឈ្មោះ) → បញ្ចប់ **Yours sincerely**។

## ៤. វេយ្យាករណ៍៖ ពិនិត្យ tense ក្នុងលិខិតការងារ

លិខិតខាងលើប្រើ tense ច្រើនប្រភេទ។ ចូរកត់សម្គាល់ **ហេតុអ្វី** ប្រើ tense នីមួយៗ៖

${forms([
  ['ទម្លាប់ / ការពិតទូទៅ (present simple)', 'S + V(s/es)', 'Borin enjoys studying.'],
  ['កំពុងកើតឡើងឥឡូវ ឬអំឡុងពេលនេះ (present continuous)', 'S + am/is/are + V-ing', 'He is working as a receptionist now.'],
  ['ចប់ហើយក្នុងអតីតកាល ពេលច្បាស់ (past simple)', 'S + V2', 'He passed his exam two years ago.'],
  ['កំពុងកើតឡើងនៅពេលមួយក្នុងអតីតកាល (past continuous)', 'S + was/were + V-ing', 'He was working at the Champa Hotel when he applied.'],
  ['ពីអតីតកាលមកដល់ឥឡូវ (present perfect)', 'S + have/has + V3', 'He has continued to study since then.'],
  ['អនាគត / ផែនការ (future)', 'S + will + V · am/is/are + V-ing', 'The committee will interview him on 15 December.'],
])}

${figure('tense-review-timeline.svg', 'បន្ទាត់ពេលវេលាពីអតីតកាលទៅអនាគត មានចំណុច NOW នៅកណ្ដាល៖ past simple ជាសញ្ញា X មួយនៅខាងឆ្វេង; past continuous ជារលកវែងមានសញ្ញា X តូចកាត់ពីលើ; present perfect ជាព្រួញពីអតីតកាលមកដល់ NOW; present continuous ជារលកជុំវិញ NOW; future ជាសញ្ញា X នៅខាងស្ដាំ', 'រូប១.៤ tense ទាំង ៦ នៅលើបន្ទាត់ពេលវេលា')}

### កំហុស៖ ពាក្យ «ago» និង «since»

- **ago** (មុននេះ…) ទៅជាមួយ **past simple**៖ *I passed the exam two years **ago**.* (✘ *I have passed … ago*)
- **since** (តាំងពី…) ទៅជាមួយ **present perfect**៖ *I **have studied** English **since** 2024.*
`,
  practice: [
    ['Choose the tense: *Borin ___ (work) as a receptionist when he applied for the new job.*', '*was working* — សកម្មភាពកំពុងកើតឡើងនៅពេលមួយក្នុងអតីតកាល (past continuous)។'],
    ['Choose the tense: *I ___ (pass) my Grade 12 exam two years ago.*', '*passed* — មាន ago → past simple។'],
    ['Choose the tense: *She ___ (study) English since she left school.*', '*has studied* (ឬ *has been studying*) — since → present perfect។'],
    ['A letter begins *Dear Ms Hardy*. How should it end?', '*Yours sincerely* — ព្រោះស្គាល់ឈ្មោះអ្នកទទួល។'],
    ['Write the first sentence of a letter applying for a job as a driver that you saw in yesterday’s newspaper.', 'ឧទាហរណ៍៖ *I would like to apply for the job of driver, which appeared in your advertisement in yesterday’s newspaper.*'],
  ],
  keyPoints: [
    'Application form៖ ព័ត៌មានផ្ទាល់ខ្លួន · ការសិក្សា · ភាសា · ជំនាញ និងបទពិសោធន៍ — សរសេរខ្លី ច្បាស់ និងពិត។',
    'លិខិតសុំការងារមាន ៣ កថាខណ្ឌ៖ ហេតុអ្វីសរសេរ → ការសិក្សា/បទពិសោធន៍ → ហេតុអ្វីសម + I look forward to hearing from you។',
    'Dear Sir or Madam → Yours faithfully · Dear Mr/Ms + ឈ្មោះ → Yours sincerely។',
    'ago → past simple · since/for (រហូតដល់ឥឡូវ) → present perfect។',
    'past continuous = សកម្មភាពកំពុងបន្តនៅពេលមួយក្នុងអតីតកាល។',
  ],
  questions: [
    mc('*Borin ___ for a job as a tour guide at the moment.*', [['is applying', true], ['applied', false], ['has applied yesterday', false], ['was apply', false]], 'at the moment → present continuous។'),
    mc('*I ___ my Grade 12 exam two years ago.*', [['passed', true], ['have passed', false], ['am passing', false], ['pass', false]], 'ago → past simple។'),
    mc('*Since he left school, Borin ___ to study English and computers.*', [['has continued', true], ['continued yesterday', false], ['continues since', false], ['is continue', false]], 'since + ពីអតីតកាលមកដល់ឥឡូវ → present perfect។'),
    mc('*Mr Narith and the committee ___ Borin next month on 15 December.*', [['will interview', true], ['interviewed', false], ['have interviewed', false], ['were interviewing', false]], 'next month → អនាគត។'),
    mc('Which ending goes with *Dear Sir or Madam*?', [['Yours faithfully', true], ['Yours sincerely', false], ['Best wishes', false], ['All my love', false]], 'មិនស្គាល់ឈ្មោះ → Yours faithfully។'),
    mc('In a formal letter, *I enclose my CV* means …', [['I am sending my CV in the same envelope', true], ['I am closing my CV', false], ['I will send my CV later', false], ['I don’t have a CV', false]], 'enclose = ភ្ជាប់មកជាមួយ។'),
    fillBlank('Complete: *Please be ___ — the interviews start exactly at eight o’clock.* (on time)', ['punctual'], 'punctual = ទៀងពេល។'),
    fillBlank('Write the past continuous: *He ___ (work) at the Champa Hotel when the manager asked him to be a guide.*', ['was working'], 'was/were + V-ing។'),
    trueFalse('A good letter of application ends with *I look forward to hearing from you*.', true, 'ជាឃ្លាបញ្ចប់ផ្លូវការធម្មតា។'),
    match('Match each part of the form with an example answer.', [['Nationality', 'Cambodian'], ['Qualification', 'Grade 12 certificate'], ['Married', 'No'], ['Job you are interested in', 'Tour guide']], 'ផ្នែកនៃ application form។'),
  ],
});

const unit3 = lesson({
  title: 'Applying for a Job (3): The Interview and Non-defining Relative Clauses',
  slug: 'eng-job-interview-relative-clauses',
  minutes: 45,
  source: 'Chapter 1, Unit 3 (pp. 7–8)',
  objectives: [
    'ត្រៀមខ្លួន និងឆ្លើយសំណួរសម្ភាសន៍ការងារ (job interview) បានល្អ។',
    'បែងចែក **defining** និង **non-defining** relative clauses ហើយដាក់សញ្ញាក្បៀស (comma) ត្រឹមត្រូវ។',
    'ប្រើ **who / which / where / whose** ក្នុងប្រយោគពិពណ៌នា។',
    'ប្រើ **neither … nor** ដើម្បីនិយាយថា «មិន… ហើយក៏មិន…»។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['interview', 'n./v.', 'ការសម្ភាសន៍ / សម្ភាសន៍', 'The interview lasted twenty minutes.'],
  ['architect', 'n.', 'ស្ថាបត្យករ', 'A French architect designed the building.'],
  ['architecture', 'n.', 'ស្ថាបត្យកម្ម', 'Borin is interested in history and architecture.'],
  ['achievement', 'n.', 'សមិទ្ធផល', 'The new bridge is a rare achievement.'],
  ['submit', 'v.', 'ដាក់ជូន / ប្រគល់', 'He submitted his application form last week.'],
  ['junior', 'adj.', 'កម្រិតដំបូង / ថ្នាក់ក្រោម', 'He was offered a job as a junior guide.'],
  ['confident', 'adj.', 'មានទំនុកចិត្ត', 'Look confident and smile.'],
  ['strength / weakness', 'n.', 'ចំណុចខ្លាំង / ចំណុចខ្សោយ', 'What are your strengths?'],
])}

## ២. ការសម្ភាសន៍ការងារ (The job interview)

${dialogue('At the interview (original dialogue)', [
  ['Manager', 'Good morning, Ms Sophea. Please sit down. Tell us a little about yourself.'],
  ['Sophea', 'Good morning. I’m twenty-one and I come from Battambang, where I finished upper secondary school last year.'],
  ['Chairperson', 'Why do you want to work at this hotel?'],
  ['Sophea', 'I enjoy meeting people from other countries, and your hotel, which is famous for its service, is a good place to learn.'],
  ['Manager', 'What experience do you have?'],
  ['Sophea', 'I’ve worked part-time at a guesthouse for six months. I’m the person who welcomes the guests and answers the phone.'],
  ['Chairperson', 'Thank you. We’ll let you know our decision by Friday.'],
])}

${figure('interview-tips.svg', 'តារាងពីរជួរ៖ ជួរពណ៌បៃតង DO — arrive early, dress neatly, listen carefully, answer with examples, ask a question at the end; ជួរពណ៌ក្រហម DON’T — arrive late, interrupt, give one-word answers, say bad things about your old job, look at your phone', 'រូប១.៥ គន្លឹះសម្ភាសន៍ការងារ៖ គួរធ្វើ និងមិនគួរធ្វើ')}

**សំណួរសម្ភាសន៍ដែលគេសួរញឹកញាប់**៖ *Tell me about yourself.* · *Why do you want this job?* · *What are your strengths?* · *What experience do you have?* · *Where do you see yourself in five years?* · *Do you have any questions for us?*

## ៣. វេយ្យាករណ៍៖ Defining និង non-defining relative clauses

${table(
  ['', 'Defining (កំណត់)', 'Non-defining (បន្ថែម)'],
  [
    ['តួនាទី', 'ប្រាប់ **ថាមួយណា** — បើលុបចេញ ន័យមិនពេញ', 'ផ្ដល់ **ព័ត៌មានបន្ថែម** — បើលុបចេញ ប្រយោគនៅតែពេញន័យ'],
    ['សញ្ញាក្បៀស', 'គ្មាន comma', 'មាន comma ទាំងសងខាង'],
    ['that', 'ប្រើបាន', '**មិនប្រើ that ទេ**'],
    ['ឧទាហរណ៍', '*The man who teaches us is kind.*', '*Mr Neak, who teaches us, is kind.*'],
  ],
)}

${figure('defining-nondefining.svg', 'ប្រយោគពីរប្រៀបធៀប៖ ខាងលើ «The hotel which was built by a French architect is seventy years old» ដែល clause ពណ៌ខៀវគ្មាន comma និងមានស្លាក «which hotel?»; ខាងក្រោម «The hotel, which is seventy years old, was built by a French architect» ដែល clause ពណ៌ទឹកក្រូចនៅក្នុងវង់ក្រចក comma និងមានស្លាក «extra information — can be removed»', 'រូប១.៦ Defining (គ្មាន comma) ធៀបនឹង non-defining (មាន comma)')}

### ពាក្យ relative ផ្សេងទៀត

${forms([
  ['ទីកន្លែង', 'place + where + S + V', 'Champa is the town where Borin went to school.'],
  ['កម្មសិទ្ធិ (របស់…)', 'noun + whose + noun', 'Mr Neak, whose friend is the manager, taught Borin English.'],
  ['ពេលវេលា', 'time + when + S + V', 'I remember the day when I got my first job.'],
])}

### ឧទាហរណ៍៖ neither … nor

*Neither the manager **nor** the chairperson **likes** the building.* — «ទាំងអ្នកគ្រប់គ្រង ទាំងប្រធាន **មិន** ចូលចិត្តអគារនេះ»។ កិរិយាស័ព្ទចុះសម្រុងជាមួយប្រធាន **ដែលនៅជិតបំផុត** (the chairperson → likes)។
`,
  practice: [
    ['Add commas where necessary: *Mr Neak who used to teach Borin English is a friend of the manager.*', '*Mr Neak, who used to teach Borin English, is a friend of the manager.* — ឈ្មោះមនុស្សបានកំណត់រួចហើយ ដូច្នេះ clause ជា non-defining → មាន comma។'],
    ['Join with **where**: *This is the school. Borin studied there.*', '*This is the school where Borin studied.*'],
    ['Join with **whose**: *Sophea is a student. Her English is very good.*', '*Sophea is a student whose English is very good.*'],
    ['Why is *Angkor Wat, that is in Siem Reap, …* wrong?', 'Non-defining clause (មាន comma) មិនអាចប្រើ that បានទេ → *Angkor Wat, which is in Siem Reap, …*។'],
    ['Give an answer to *Why do you want this job?* in one or two sentences.', 'ឧទាហរណ៍៖ *I enjoy helping visitors and I speak good English, so I think this job matches my skills. It is also a chance to learn more about tourism.*'],
  ],
  keyPoints: [
    'Defining clause ប្រាប់ថា «មួយណា» — គ្មាន comma — ប្រើ that បាន។',
    'Non-defining clause ផ្ដល់ព័ត៌មានបន្ថែម — មាន comma — មិនប្រើ that។',
    'where = ទីកន្លែង · whose = របស់ (កម្មសិទ្ធិ) · when = ពេលវេលា។',
    'neither A nor B = មិនមែន A ហើយក៏មិនមែន B — កិរិយាស័ព្ទតាមប្រធានដែលនៅជិតបំផុត។',
    'សម្ភាសន៍៖ មកមុនម៉ោង ស្លៀកពាក់សមរម្យ ឆ្លើយពេញប្រយោគ ដោយមានឧទាហរណ៍។',
  ],
  questions: [
    mc('*Champa is the town ___ Borin went to school.*', [['where', true], ['which', false], ['who', false], ['whose', false]], 'town ជាទីកន្លែង ហើយក្រោយវាមានប្រធាន + កិរិយាស័ព្ទ → where។'),
    mc('*Mr Neak, ___ friend is the manager, taught Borin English.*', [['whose', true], ['who', false], ['which', false], ['that', false]], 'friend របស់ Mr Neak → whose។'),
    mc('Which sentence is punctuated correctly?', [['Phnom Penh, which is the capital, is busy.', true], ['Phnom Penh which is the capital is busy.', false], ['Phnom Penh, that is the capital, is busy.', false], ['Phnom Penh which, is the capital, is busy.', false]], 'ឈ្មោះទីក្រុងបានកំណត់រួច → non-defining → comma + which។'),
    mc('In which sentence can you use **that** instead of **who**?', [['The candidate who arrived first was Sophea.', true], ['Sophea, who arrived first, was nervous.', false], ['My mother, who is a nurse, works nights.', false], ['Mr Narith, who is the manager, is kind.', false]], 'that ប្រើបានតែ defining clause (គ្មាន comma)។'),
    mc('*Neither Borin nor his brothers ___ late for the interview.*', [['were', true], ['was', false], ['is', false], ['be', false]], 'ប្រធានជិតបំផុតគឺ brothers (ពហុវចនៈ) → were។'),
    mc('Which is the best answer to *What are your strengths?*', [['I’m hard-working and good with people; at my last job I solved guests’ problems quickly.', true], ['Yes.', false], ['I don’t know.', false], ['My last boss was terrible.', false]], 'ចម្លើយល្អ៖ ពេញប្រយោគ មានឧទាហរណ៍ និងវិជ្ជមាន។'),
    fillBlank('Complete with one word: *The hotel, ___ was built by a French architect, is about seventy years old.*', ['which'], 'non-defining + វត្ថុ → which (មិនមែន that)។'),
    fillBlank('Complete: *He ___ his application form last week.* (gave it in — past simple of "submit")', ['submitted'], 'submit → submitted។'),
    trueFalse('A non-defining relative clause can be removed and the sentence still makes sense.', true, 'វាជាព័ត៌មានបន្ថែមប៉ុណ្ណោះ។'),
    trueFalse('It is a good idea to give one-word answers in a job interview.', false, 'ត្រូវឆ្លើយពេញប្រយោគ និងពន្យល់។'),
  ],
});

export const CHAPTER_01 = {
  title: 'Chapter 1: Applying For A Job — ការដាក់ពាក្យសុំការងារ',
  description:
    'ការនិយាយពីអាជីពអនាគត ការអានការផ្សាយការងារ CV ពាក្យស្នើសុំ លិខិតសុំការងារ និងការសម្ភាសន៍ · វេយ្យាករណ៍៖ relative clauses (who, which, that, where, whose), defining/non-defining និងការពិនិត្យ tense។',
  lessons: [unit1, unit2, unit3],
};
