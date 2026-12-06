// Chapter 19 — Our National Museum (textbook pp. 111–118)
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

const SOURCE = 'Chapter 19 (pp. 111–118); the online copy ends at Chapter 12, so this is an original lesson on the chapter title';

const unit1 = lesson({
  title: 'Our National Museum (1): A Treasure House of Khmer Art — Impersonal Passive',
  slug: 'eng-museum-treasure-house',
  minutes: 45,
  source: SOURCE,
  objectives: [
    'ពិពណ៌នាប្រវត្តិ និងស្ថាបត្យកម្មនៃសារមន្ទីរជាតិ ជាភាសាអង់គ្លេស។',
    'ប្រើ **impersonal passive**៖ *It is said that … / X is believed to …*។',
    'ពិពណ៌នាវត្ថុសិល្បៈ (material, age, origin)៖ *made of, dates from, comes from*។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['museum', 'n.', 'សារមន្ទីរ', 'The National Museum is next to the Royal Palace.'],
  ['collection', 'n.', 'សម្រាំងវត្ថុ / ការប្រមូល', 'The museum has a collection of more than 14,000 objects.'],
  ['sculpture', 'n.', 'ចម្លាក់', 'Most sculptures are made of sandstone.'],
  ['sandstone / bronze', 'n.', 'ថ្មភក់ / សំរិទ្ធ', 'The reclining Vishnu is made of bronze.'],
  ['date from', 'v.', 'មានតាំងពី', 'This statue dates from the 6th century.'],
  ['exhibit', 'n./v.', 'វត្ថុតាំងពិព័រណ៍ / តាំងបង្ហាញ', 'The most famous exhibit is in the east gallery.'],
  ['architect', 'n.', 'ស្ថាបត្យករ', 'The architect was George Groslier.'],
  ['courtyard', 'n.', 'ទីធ្លាកណ្ដាល', 'There are lotus ponds in the courtyard.'],
])}

## ២. អាន៖ ឃ្លាំងទ្រព្យសម្បត្តិសិល្បៈខ្មែរ

${reading('The red building by the palace (original text)', [
  'The **National Museum of Cambodia** stands just north of the Royal Palace in Phnom Penh. The building **was designed by** the French artist and historian **George Groslier** in the style of a traditional Khmer temple, with red walls and curved roofs. It **was built** between **1917 and 1920** and **was opened** during Khmer New Year in April 1920.',
  'The museum is laid out around a peaceful **courtyard** with lotus ponds. Its collection of more than **14,000** objects is the largest collection of Khmer art in the world. **It is said that** the eight-armed **Vishnu** from Phnom Da, which **dates from** the 6th century, is one of the finest early sculptures in South-East Asia. Another treasure, the huge bronze **Reclining Vishnu**, **is believed to** have come from the West Mebon temple at Angkor.',
  'During the Khmer Rouge years, the museum **was closed** and badly damaged, and many of its staff died. It **was reopened** in April 1979. Since then it has been carefully restored, and many statues that **had been stolen** from Cambodia have been returned to it.',
])}

${figure('national-museum-plan.svg', 'ប្លង់សាមញ្ញមើលពីលើ៖ អគាររាងអក្សរ U/ចតុកោណជុំវិញ courtyard (ពណ៌បៃតង មានស្រះឈូកបួន និងអាគារតូចកណ្ដាល); ច្រកចូលខាងកើត (Entrance, Street 13); វិចិត្រសាលនៅជុំវិញ courtyard មានស្លាកទូទៅ៖ pre-Angkor sculpture, Angkor-period sandstone, bronzes, post-Angkor art & ceramics (មិនកំណត់ទិសជាក់លាក់); ព្រួញទិសខាងជើង; ចំហៀងខាងត្បូងសរសេរ "Royal Palace"', 'រូប១៩.១ ប្លង់គ្រោងនៃសារមន្ទីរជាតិ (ប្រហាក់ប្រហែល)')}

## ៣. វេយ្យាករណ៍៖ Impersonal Passive

${forms([
  ['It + passive + that-clause', 'It is said / believed / thought that + S + V', 'It is said that the Vishnu is one of the finest sculptures.'],
  ['Subject + passive + to-infinitive (present)', 'S + is said / believed + to + V', 'The statue is believed to be 1,400 years old.'],
  ['Subject + passive + to have + V3 (past)', 'S + is believed + to have + V3', 'The bronze is believed to have come from the West Mebon.'],
])}

### ចំណុចសំខាន់៖ ពិពណ៌នាវត្ថុបុរាណ

${table(
  ['សំណួរ', 'ទម្រង់ចម្លើយ', 'ឧទាហរណ៍'],
  [
    ['What is it made of?', 'It is made of + material', 'It is made of sandstone.'],
    ['How old is it?', 'It dates from + period', 'It dates from the 12th century.'],
    ['Where does it come from?', 'It comes from + place', 'It comes from Phnom Da, in Takeo.'],
    ['Who made it?', 'It was made / carved by …', 'It was carved by unknown Khmer artists.'],
  ],
)}

### ឧទាហរណ៍

${examples([
  ['**It is thought that** the seated statue shows King Jayavarman VII.', 'គេគិតថា រូបចម្លាក់អង្គុយនោះតំណាងឱ្យព្រះបាទជ័យវរ្ម័នទី៧។'],
  ['The museum **is said to** have the best collection of Khmer art in the world.', 'គេនិយាយថា សារមន្ទីរនេះមានសម្រាំងសិល្បៈខ្មែរល្អបំផុតក្នុងពិភពលោក។'],
])}
`,
  practice: [
    ['Who designed the National Museum, and when was it built?', '*George Groslier designed it; it was built between 1917 and 1920.*'],
    ['Rewrite: *People say that the museum is very beautiful.* → *It …*', '*It is said that the museum is very beautiful.*'],
    ['Rewrite: *People believe that the statue came from Angkor.* → *The statue …*', '*The statue is believed to have come from Angkor.*'],
    ['Describe an object in three sentences (material, age, origin).', 'ឧ. *This statue is made of sandstone. It dates from the 12th century. It comes from Angkor Wat.*'],
    ['What happened to the museum during the Khmer Rouge years?', '*It was closed and damaged; it was reopened in 1979.*'],
  ],
  keyPoints: [
    'National Museum៖ designed by George Groslier · built 1917–1920 · opened April 1920 · 14,000+ objects។',
    'It is said / believed / thought that … · S is said to + V · S is believed to have + V3។',
    'made of + material · dates from + time · comes from + place។',
    'Treasures៖ eight-armed Vishnu (Phnom Da, 6th c.) · bronze Reclining Vishnu (West Mebon)។',
  ],
  questions: [
    mc('Who designed the National Museum?', [['George Groslier', true], ['Henri Mouhot', false], ['Jayavarman VII', false], ['Zhou Daguan', false]], 'George Groslier។'),
    mc('When was the museum built?', [['1917–1920', true], ['1863–1866', false], ['1953–1955', false], ['1979–1980', false]], '1917–1920។'),
    mc('*It ___ that the statue is 1,400 years old.*', [['is believed', true], ['believes', false], ['is believing', false], ['believed to', false]], 'It is believed that…'),
    mc('*The bronze is thought ___ from the West Mebon.*', [['to have come', true], ['that it came', false], ['to coming', false], ['has come', false]], 'S + is thought + to have + V3។'),
    mc('*This statue ___ the 6th century.*', [['dates from', true], ['is made of', false], ['comes to', false], ['dates on', false]], 'dates from។'),
    mc('About how many objects are in the museum’s collection?', [['more than 14,000', true], ['about 140', false], ['about 1,400', false], ['more than one million', false]], '14,000+។'),
    fillBlank('Complete (one word): *Most of the sculptures are made of ___ (a brown or grey stone used at Angkor).*', ['sandstone'], 'sandstone។'),
    fillBlank('Complete: *The museum is built around a ___ with lotus ponds.* (an open space in the middle of a building)', ['courtyard'], 'courtyard។'),
    trueFalse('The National Museum was opened during Khmer New Year in 1920.', true, 'April 1920។'),
    match('Match the question with the answer.', [['What is it made of?', 'It is made of bronze.'], ['How old is it?', 'It dates from the 11th century.'], ['Where does it come from?', 'It comes from the West Mebon.'], ['Who designed the building?', 'It was designed by George Groslier.']], 'describing objects។'),
  ],
});

const unit2 = lesson({
  title: 'Our National Museum (2): A Museum Visit — Indirect Questions and Directions',
  slug: 'eng-museum-visit-indirect-questions',
  minutes: 45,
  source: SOURCE,
  objectives: [
    'សួរព័ត៌មានដោយគួរសមនៅសារមន្ទីរ ដោយប្រើ **indirect questions** (*Could you tell me where … is?*)។',
    'ប្រាប់ផ្លូវក្នុងអគារ (*go through, on your left, at the end of, opposite*)។',
    'ស្គាល់ច្បាប់ទូទៅពេលទស្សនាសារមន្ទីរ។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['ticket office', 'n.', 'កន្លែងលក់សំបុត្រ', 'Buy your ticket at the ticket office.'],
  ['gallery', 'n.', 'វិចិត្រសាល / បន្ទប់តាំង', 'The bronzes are shown in their own gallery.'],
  ['guide', 'n.', 'មគ្គុទ្ទេសក៍', 'A guide can explain the history of each statue.'],
  ['audio guide', 'n.', 'ឧបករណ៍ពន្យល់ជាសំឡេង', 'The audio guide is available in Khmer and English.'],
  ['opposite', 'prep.', 'ទល់មុខ', 'The shop is opposite the entrance.'],
  ['at the end of', 'prep.', 'នៅចុងបញ្ចប់', 'The statue is at the end of the corridor.'],
  ['flash photography', 'n.', 'ការថតរូបប្រើពន្លឺហ្វ្លាស', 'Flash photography is not allowed.'],
  ['souvenir', 'n.', 'វត្ថុអនុស្សាវរីយ៍', 'She bought a souvenir at the museum shop.'],
])}

## ២. កិច្ចសន្ទនា៖ នៅតុព័ត៌មាន

${dialogue('At the information desk (original dialogue)', [
  ['Visitor', 'Good morning. **Could you tell me where** the Reclining Vishnu **is**?'],
  ['Staff', 'Certainly. It’s in the bronze gallery. Go through the courtyard, turn right, and it’s **at the end of** the gallery, on your left.'],
  ['Visitor', 'Thank you. **Do you know when** the museum **closes** today?'],
  ['Staff', 'It closes at five o’clock, but the last entry is at half past four.'],
  ['Visitor', 'And **I was wondering if** I **could take** photos.'],
  ['Staff', 'You can take photos in the courtyard, but not inside the galleries, I’m afraid.'],
  ['Visitor', 'I see. **Could you tell me whether** there **is** an audio guide in English?'],
  ['Staff', 'Yes, there is — you can get one at the ticket office, **opposite** the entrance.'],
])}

${figure('indirect-questions.svg', 'តារាងបំប្លែងពីរជួរ៖ DIRECT (ពណ៌ក្រហម) "Where is the Vishnu?" / "When does the museum close?" / "Is there an audio guide?"; ព្រួញ → INDIRECT (ពណ៌បៃតង) "Could you tell me where the Vishnu is?" / "Do you know when the museum closes?" / "Could you tell me if/whether there is an audio guide?"; ចំណាំ "word order: subject + verb (no do/does)"', 'រូប១៩.២ ពីសំណួរផ្ទាល់ ទៅសំណួរដោយប្រយោល')}

## ៣. វេយ្យាករណ៍៖ Indirect Questions

${forms([
  ['Wh-question', 'Could you tell me / Do you know + wh- + S + V?', 'Could you tell me where the toilets are?'],
  ['Yes/No question', '… + if / whether + S + V?', 'Do you know if the shop is open?'],
  ['គួរសមបំផុត', 'I was wondering if + S + could + V', 'I was wondering if I could take photos.'],
])}

### កំហុស៖ លំដាប់ពាក្យ

- ❌ *Could you tell me where **is the gallery**?* → ✅ *… where **the gallery is**?*
- ❌ *Do you know when **does it close**?* → ✅ *… when **it closes**?*

## ៤. ប្រាប់ផ្លូវក្នុងអគារ

${figure('museum-directions.svg', 'ប្លង់សាមញ្ញនៃវិចិត្រសាល៖ Entrance ខាងក្រោម; ticket office opposite the entrance; courtyard កណ្ដាល; ព្រួញពណ៌ក្រហមបង្ហាញផ្លូវ "go through the courtyard → turn right → at the end of the gallery, on your left" ទៅកាន់ ★ Reclining Vishnu; ស្លាកផ្សេងទៀត៖ shop next to the exit, toilets on the right', 'រូប១៩.៣ ការប្រាប់ផ្លូវក្នុងសារមន្ទីរ')}

${table(
  ['ពាក្យប្រាប់ផ្លូវ', 'អត្ថន័យ'],
  [
    ['go through the courtyard', 'ដើរកាត់ទីធ្លាកណ្ដាល'],
    ['turn left / right', 'បត់ឆ្វេង / ស្ដាំ'],
    ['on your left / right', 'នៅខាងឆ្វេង / ស្ដាំអ្នក'],
    ['at the end of the corridor', 'នៅចុងច្រករបៀង'],
    ['opposite / next to', 'ទល់មុខ / នៅជាប់'],
  ],
)}

### ចំណុចសំខាន់៖ ច្បាប់ទូទៅនៅសារមន្ទីរ

${examples([
  ['Please **don’t touch** the exhibits.', 'សូមកុំប៉ះវត្ថុតាំង។'],
  ['Flash photography **is not allowed** inside the galleries.', 'មិនអនុញ្ញាតឱ្យថតរូបប្រើហ្វ្លាសក្នុងវិចិត្រសាល។'],
  ['Visitors **should dress** respectfully.', 'ភ្ញៀវគួរស្លៀកពាក់សមរម្យ។'],
])}
`,
  practice: [
    ['Make indirect: *Where is the museum shop?* (Could you tell me …)', '*Could you tell me where the museum shop is?*'],
    ['Make indirect: *What time does the museum open?* (Do you know …)', '*Do you know what time the museum opens?*'],
    ['Make indirect: *Is there a guide who speaks Khmer?* (Could you tell me …)', '*Could you tell me if/whether there is a guide who speaks Khmer?*'],
    ['Give directions from the entrance to the bronze gallery (use the dialogue).', '*Go through the courtyard and turn right. The bronze gallery is at the end, on your left.*'],
    ['Name two rules for museum visitors.', '*Don’t touch the exhibits; don’t use flash photography.*'],
  ],
  keyPoints: [
    'Indirect questions៖ Could you tell me / Do you know + wh-/if + S + V (គ្មាន do/does)។',
    'I was wondering if I could … = សំណើគួរសមបំផុត។',
    'Directions៖ go through · turn left/right · on your left · at the end of · opposite · next to។',
    'Museum rules៖ don’t touch · no flash · dress respectfully។',
  ],
  questions: [
    mc('Choose the correct indirect question.', [['Could you tell me where the gallery is?', true], ['Could you tell me where is the gallery?', false], ['Could you tell me where does the gallery be?', false], ['Could you tell me the gallery where is?', false]], 'S + V order។'),
    mc('*Do you know when the museum ___?*', [['closes', true], ['does close', false], ['does it close', false], ['close it', false]], 'no do/does in indirect questions។'),
    mc('*Could you tell me ___ there is an audio guide?*', [['whether', true], ['what', false], ['where does', false], ['that', false]], 'yes/no → if/whether។'),
    mc('*I was wondering ___ I could take photos.*', [['if', true], ['that', false], ['what', false], ['when does', false]], 'I was wondering if …'),
    mc('Where is the ticket office in the dialogue?', [['opposite the entrance', true], ['at the end of the bronze gallery', false], ['in the courtyard', false], ['next to the Royal Palace', false]], 'opposite the entrance។'),
    mc('Which is NOT allowed inside the galleries in the dialogue?', [['taking photos', true], ['walking', false], ['using an audio guide', false], ['looking at statues', false]], 'no photos inside។'),
    fillBlank('Complete (one word): *The statue is at the ___ of the gallery, on your left.*', ['end'], 'at the end of។'),
    fillBlank('Make indirect (three words): *Where are the toilets?* → *Could you tell me where ___ ___ ___?*', ['the toilets are'], 'S + V order។'),
    trueFalse('In an indirect question we use the same word order as in a direct question.', false, 'Indirect → subject + verb។'),
    match('Match the direct question with the indirect question.', [['Where is the shop?', 'Could you tell me where the shop is?'], ['When does it open?', 'Do you know when it opens?'], ['Is it free?', 'Do you know if it is free?'], ['Can I take photos?', 'I was wondering if I could take photos.']], 'direct → indirect។'),
  ],
});

export const CHAPTER_19 = {
  title: 'Chapter 19: Our National Museum — សារមន្ទីរជាតិរបស់យើង',
  description:
    'ប្រវត្តិ ស្ថាបត្យកម្ម និងវត្ថុសិល្បៈនៃសារមន្ទីរជាតិ និងការទស្សនាសារមន្ទីរ · វេយ្យាករណ៍៖ impersonal passive (It is said that / is believed to), made of / dates from, indirect questions និងការប្រាប់ផ្លូវ។',
  lessons: [unit1, unit2],
};
