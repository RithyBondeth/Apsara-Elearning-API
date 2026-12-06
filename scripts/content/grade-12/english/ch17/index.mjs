// Chapter 17 — Education in Cambodia (textbook pp. 99–104)
// The online copy of the textbook ends in Chapter 12, so both lessons here are
// original, written from the chapter title.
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

const SOURCE = 'Chapter 17 (pp. 99–104); the online copy ends at Chapter 12, so this is an original lesson on the chapter title';

const unit1 = lesson({
  title: 'Education in Cambodia (1): The School System — First Conditional and unless',
  slug: 'eng-education-school-system',
  minutes: 45,
  source: SOURCE,
  objectives: [
    'ពិពណ៌នាប្រព័ន្ធអប់រំកម្ពុជា (6 + 3 + 3) និងការប្រឡងសំខាន់ៗ ជាភាសាអង់គ្លេស។',
    'ប្រើ **first conditional** (*If + present, will + V*) ដើម្បីនិយាយពីលទ្ធផលដែលអាចកើតឡើង។',
    'ប្រើ **unless** (= if … not) និង **as long as / provided that**។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['primary / secondary school', 'n.', 'បឋមសិក្សា / មធ្យមសិក្សា', 'Primary school lasts six years.'],
  ['lower / upper secondary', 'n.', 'អនុវិទ្យាល័យ / វិទ្យាល័យ', 'Upper secondary covers Grades 10 to 12.'],
  ['compulsory', 'adj.', 'កាតព្វកិច្ច / ចាំបាច់', 'Basic education (Grades 1–9) is compulsory.'],
  ['certificate', 'n.', 'វិញ្ញាបនបត្រ / សញ្ញាបត្រ', 'Students receive a certificate after the exam.'],
  ['national exam', 'n.', 'ការប្រឡងថ្នាក់ជាតិ', 'The Grade 12 national exam is held once a year.'],
  ['vocational training', 'n.', 'បណ្ដុះបណ្ដាលវិជ្ជាជីវៈ', 'Vocational training teaches practical skills.'],
  ['drop out', 'phr. v.', 'បោះបង់ការសិក្សា', 'Some students drop out to work.'],
  ['tertiary / higher education', 'n.', 'ឧត្តមសិក្សា', 'Universities provide higher education.'],
])}

## ២. អាន៖ ពីថ្នាក់ទី១ ដល់ថ្នាក់ទី១២

${reading('Twelve years of school (original text)', [
  'Cambodia’s general education system is often described as **6 + 3 + 3**. Children start **primary school** (Grades 1–6) at about six years old. Then they go to **lower secondary school** (Grades 7–9), and at the end of Grade 9 they take an exam for the lower secondary certificate. The nine years of **basic education** are compulsory.',
  'Students who continue go to **upper secondary school** (Grades 10–12). At the end of Grade 12 they sit the **national upper secondary exam**, often called the *Bac II*. Results are given as grades from **A** to **E** for a pass, and **F** for a fail. **If** you pass with a good grade, you **will** have a better chance of getting a scholarship at a university.',
  'Not everyone goes to university. Many students choose **vocational training** in skills such as electricity, mechanics, cooking or computing. **Unless** young people get some kind of training after school, they **will** find it hard to get a well-paid job. That is why the government and many organisations are working hard to help students who might **drop out**.',
])}

${figure('cambodia-school-system.svg', 'ជណ្ដើរបង្ហាញកម្រិត៖ Pre-school (3–5) → Primary Grades 1–6 → Lower secondary Grades 7–9 → ★ Grade 9 exam → Upper secondary Grades 10–12 → ★ Grade 12 national exam (Bac II; A–E pass, F fail) → ផ្លូវបំបែកពីរ៖ University (bachelor’s degree, 4 years) ឬ Vocational / technical training; វង់ក្រចក "basic education = Grades 1–9 (compulsory)"', 'រូប១៧.១ ប្រព័ន្ធអប់រំទូទៅរបស់កម្ពុជា (6 + 3 + 3)')}

## ៣. វេយ្យាករណ៍៖ First Conditional & unless

${forms([
  ['លក្ខខណ្ឌពិត/អាចកើតមាន', 'If + present simple, will + V', 'If you study every day, you will pass the exam.'],
  ['unless = if … not', 'Unless + present simple, will + V', 'Unless you revise, you won’t get a good grade.'],
  ['លក្ខខណ្ឌតែមួយ', 'as long as / provided that + present', 'You can borrow my notes as long as you return them tomorrow.'],
  ['ឃ្លា if នៅក្រោយ (គ្មាន comma)', 'will + V + if + present', 'You will get a scholarship if you pass with an A.'],
])}

${figure('first-conditional-unless.svg', 'ដ្យាក្រាមផ្លូវពីរ៖ ចំណុចចាប់ផ្ដើម "study every day?" → YES → "If you study every day, you will pass." (ពណ៌បៃតង); → NO → "Unless you study, you won’t pass." = "If you don’t study, you won’t pass." (ពណ៌ក្រហម); ប្រអប់ចំណាំ "unless = if … not — never use will after if/unless"', 'រូប១៧.២ If និង Unless')}

### កំហុស៖ will នៅក្នុងឃ្លា if

- ❌ *If you **will study**, you will pass.* → ✅ *If you **study**, you will pass.*
- ❌ *Unless you **don’t** hurry, you’ll be late.* (អវិជ្ជមានពីរដង) → ✅ *Unless you hurry, you’ll be late.*

### ឧទាហរណ៍

${examples([
  ['**If** I **pass** Bac II, I **will study** engineering.', 'បើខ្ញុំប្រឡងជាប់បាក់ឌុប ខ្ញុំនឹងរៀនវិស្វកម្ម។'],
  ['**Unless** she **gets** a scholarship, she **will look** for a job.', 'បើនាងមិនបានអាហារូបករណ៍ទេ នាងនឹងរកការងារធ្វើ។'],
  ['You can use the library **as long as** you **keep** quiet.', 'អ្នកអាចប្រើបណ្ណាល័យ ដរាបណាអ្នកនៅស្ងៀម។'],
])}
`,
  practice: [
    ['Describe the 6 + 3 + 3 system in one sentence.', '*Six years of primary school, three years of lower secondary and three years of upper secondary school.*'],
    ['Complete: *If you ___ (not / revise), you ___ (fail).*', '*don’t revise … will fail*'],
    ['Rewrite with **unless**: *If you don’t hurry, you will miss the exam.*', '*Unless you hurry, you will miss the exam.*'],
    ['What grades are passing grades in the Grade 12 national exam?', '*A, B, C, D and E (F is a fail).*'],
    ['Write a sentence about your plan after Grade 12 using **If …**.', 'ឧ. *If I pass the national exam, I will study medicine in Phnom Penh.*'],
  ],
  keyPoints: [
    '6 + 3 + 3៖ primary 1–6 · lower secondary 7–9 · upper secondary 10–12 · basic education 1–9 compulsory។',
    'Grade 12 national exam (Bac II)៖ A–E = ជាប់ · F = ធ្លាក់។',
    'If + present, will + V · unless = if … not · គ្មាន will ក្នុងឃ្លា if/unless។',
    'as long as / provided that = ដរាបណា / បើតែ។',
  ],
  questions: [
    mc('How many years is primary school in Cambodia?', [['six', true], ['three', false], ['five', false], ['nine', false]], '6 + 3 + 3។'),
    mc('Which grades are lower secondary school?', [['Grades 7–9', true], ['Grades 1–6', false], ['Grades 10–12', false], ['Grades 4–9', false]], 'lower secondary។'),
    mc('*If you ___ hard, you will pass.*', [['study', true], ['will study', false], ['studied', false], ['studying', false]], 'If + present simple។'),
    mc('*___ you hurry, you will be late.*', [['Unless', true], ['If', false], ['As long as', false], ['Provided', false]], 'unless = if not។'),
    mc('*Unless she ___ a scholarship, she will work for a year.*', [['gets', true], ['doesn’t get', false], ['will get', false], ['got', false]], 'unless + positive verb។'),
    mc('In the Grade 12 national exam, which grade means FAIL?', [['F', true], ['E', false], ['C', false], ['A', false]], 'F = fail។'),
    fillBlank('Complete: *Basic education, from Grade 1 to Grade 9, is ___.* (required by law)', ['compulsory'], 'compulsory។'),
    fillBlank('Complete (three words): *You can borrow my book ___ ___ ___ you give it back tomorrow.* (= only if)', ['as long as', 'so long as'], 'as long as។'),
    trueFalse('*Unless you study* means *If you don’t study*.', true, 'unless = if … not។'),
    match('Match the stage with the grades.', [['primary school', 'Grades 1–6'], ['lower secondary school', 'Grades 7–9'], ['upper secondary school', 'Grades 10–12'], ['higher education', 'university or institute']], '6 + 3 + 3។'),
  ],
});

const unit2 = lesson({
  title: 'Education in Cambodia (2): Preparing for the National Exam — Future Time Clauses',
  slug: 'eng-education-exam-preparation',
  minutes: 45,
  source: SOURCE,
  objectives: [
    'និយាយពីផែនការរៀនសូត្រ និងយុទ្ធសាស្ត្ររៀនត្រៀមប្រឡង ជាភាសាអង់គ្លេស។',
    'ប្រើ **future time clauses** (*when, as soon as, before, after, until + present*)។',
    'ប្រើ **future continuous** (*will be + V-ing*) សម្រាប់សកម្មភាពកំពុងកើតនៅពេលមួយក្នុងអនាគត។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['revise', 'v.', 'រំលឹកមេរៀន', 'I revise chemistry every evening.'],
  ['timetable', 'n.', 'កាលវិភាគ', 'Make a revision timetable.'],
  ['past paper', 'n.', 'វិញ្ញាសាឆ្នាំមុនៗ', 'Practise with past papers.'],
  ['concentrate (on)', 'v.', 'ផ្ចង់អារម្មណ៍', 'Turn off your phone so you can concentrate.'],
  ['summarise', 'v.', 'សង្ខេប', 'Summarise each chapter on one page.'],
  ['anxious', 'adj.', 'ព្រួយបារម្ភ', 'It is normal to feel anxious before an exam.'],
  ['invigilator', 'n.', 'គណៈកម្មការមេប្រយោគ / អ្នកឃ្លាំមើលប្រឡង', 'The invigilator checks every student’s ID card.'],
  ['cheat', 'v.', 'បន្លំ / លួចចម្លង', 'Students who cheat will be disqualified.'],
])}

## ២. កិច្ចសន្ទនា៖ ផែនការរៀនត្រៀមប្រឡង

${dialogue('Two weeks before the exam (original dialogue)', [
  ['Srey Neang', 'I feel so anxious. The exam is in two weeks!'],
  ['Pheak', 'Me too. But I’ve made a revision timetable. **As soon as I get** home every day, I study maths for an hour.'],
  ['Srey Neang', 'That’s a good idea. What do you do for history?'],
  ['Pheak', 'I summarise each chapter on one page. **Before I go** to bed, I read the summary again.'],
  ['Srey Neang', 'And **when** the exam **starts**, what **will** you **do** first?'],
  ['Pheak', 'I’ll read all the questions carefully and do the easiest ones first. I won’t leave the room **until I have checked** all my answers.'],
  ['Srey Neang', 'This time next month we **will be waiting** for our results!'],
  ['Pheak', 'And this time next year we **will be studying** at university, I hope!'],
])}

${figure('exam-revision-week.svg', 'កាលវិភាគប្រចាំសប្ដាហ៍ (Mon–Sun × Morning/Afternoon/Evening) ក្រឡាពណ៌ខុសគ្នាតាមមុខវិជ្ជា (Maths ខៀវ, Khmer ក្រហម, Physics ស្វាយ, Chemistry បៃតង, History មាស, English ទឹកក្រូច); ក្រឡាប្រផេះ "rest / sport"; Sunday evening "past paper practice"; ខាងក្រោម ៥ គន្លឹះ៖ plan · summarise · practise past papers · sleep 7–8 hours · ask teachers', 'រូប១៧.៣ ឧទាហរណ៍កាលវិភាគរៀនត្រៀមប្រឡង')}

## ៣. វេយ្យាករណ៍៖ Future Time Clauses

${forms([
  ['ឃ្លាពេល = present simple', 'when / as soon as / before / after + present, will + V', 'As soon as I get the results, I will call you.'],
  ['មុនពេលចប់', 'until + present (perfect)', 'I won’t leave until I have checked my answers.'],
  ['សកម្មភាពកំពុងកើតនៅពេលអនាគតមួយ', 'will be + V-ing', 'This time next month we will be waiting for the results.'],
])}

### កំហុស៖ will ក្នុងឃ្លាពេល

- ❌ *When the exam **will start**, I will read the questions.* → ✅ *When the exam **starts**, …*
- ❌ *I’ll call you as soon as I **will get** home.* → ✅ *… as soon as I **get** home.*

${table(
  ['គន្លឹះ (tip)', 'ហេតុអ្វី (why)'],
  [
    ['Make a timetable.', 'You will cover every subject.'],
    ['Practise with past papers.', 'You will get used to the types of question.'],
    ['Sleep 7–8 hours.', 'Your brain remembers more when it is rested.'],
    ['Never cheat.', 'Cheating can cancel your result — and it is unfair to others.'],
  ],
)}

### ឧទាហរណ៍

${examples([
  ['**After** I **finish** Grade 12, I **will take** a computer course.', 'ក្រោយពេលខ្ញុំបញ្ចប់ថ្នាក់ទី១២ ខ្ញុំនឹងរៀនវគ្គកុំព្យូទ័រ។'],
  ['At nine o’clock tomorrow I **will be sitting** the maths exam.', 'ម៉ោង៩ព្រឹកស្អែក ខ្ញុំនឹងកំពុងប្រឡងគណិតវិទ្យា។'],
])}
`,
  practice: [
    ['Complete: *As soon as I ___ (get) home, I will start revising.*', '*get*'],
    ['Complete: *I won’t go out until I ___ (finish) my homework.*', '*finish* ឬ *have finished*'],
    ['Complete: *This time tomorrow, I ___ (sit) the English exam.*', '*will be sitting*'],
    ['Give two good revision tips from the lesson.', '*Make a timetable; summarise each chapter; practise past papers; sleep well.* (any two)'],
    ['Write what you will be doing this time next year.', 'ឧ. *This time next year I will be studying at a university in Phnom Penh.*'],
  ],
  keyPoints: [
    'when / as soon as / before / after / until + present simple (មិនប្រើ will)។',
    'will be + V-ing = កំពុងធ្វើនៅពេលជាក់លាក់មួយក្នុងអនាគត។',
    'revise · timetable · past paper · concentrate · summarise · invigilator។',
    'គន្លឹះ៖ ផែនការ · សង្ខេប · ហាត់វិញ្ញាសា · គេងគ្រប់គ្រាន់ · កុំបន្លំ។',
  ],
  questions: [
    mc('*As soon as I ___ the results, I will tell you.*', [['get', true], ['will get', false], ['got', false], ['am getting', false]], 'time clause → present។'),
    mc('*When the exam ___, read all the questions first.*', [['starts', true], ['will start', false], ['started', false], ['will be starting', false]], 'when + present។'),
    mc('*This time next week we ___ for our results.*', [['will be waiting', true], ['wait', false], ['will wait for to', false], ['are waited', false]], 'future continuous។'),
    mc('*I won’t leave the room until I ___ my answers.*', [['have checked', true], ['will check', false], ['will have check', false], ['checking', false]], 'until + present perfect។'),
    mc('Which is a good revision strategy?', [['practising with past papers', true], ['studying all night without sleep', false], ['cheating in the exam', false], ['revising only the night before', false]], 'past papers។'),
    mc('What does an *invigilator* do?', [['watches students during an exam', true], ['writes the textbook', false], ['sells exam papers', false], ['teaches revision classes', false]], 'invigilator។'),
    fillBlank('Complete (one word): *Before I ___ (go) to bed, I read my summary.*', ['go'], 'before + present។'),
    fillBlank('Complete: *It is normal to feel ___ (worried) before an exam.*', ['anxious', 'nervous', 'worried'], 'anxious។'),
    trueFalse('We use *will* after *when* and *as soon as* when we talk about the future.', false, 'present simple in time clauses។'),
    match('Match the halves.', [['As soon as I get home,', 'I will start revising.'], ['After I finish Grade 12,', 'I will look for a scholarship.'], ['This time next year,', 'I will be studying at university.'], ['I won’t stop', 'until I have checked my answers.']], 'future time clauses។'),
  ],
});

export const CHAPTER_17 = {
  title: 'Chapter 17: Education in Cambodia — ការអប់រំនៅកម្ពុជា',
  description:
    'ប្រព័ន្ធអប់រំ 6 + 3 + 3 ការប្រឡងថ្នាក់ជាតិ និងយុទ្ធសាស្ត្ររៀនត្រៀមប្រឡង · វេយ្យាករណ៍៖ first conditional, unless, as long as, future time clauses និង future continuous។',
  lessons: [unit1, unit2],
};
