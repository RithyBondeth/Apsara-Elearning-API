// Chapter 6 — Journey To The Moon (textbook pp. 33–38)
// Units: 1 The moon from earth · 2 Going to the moon · 3 The earth from the moon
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
  title: 'Journey to the Moon (1): The Moon from Earth — because, since and as',
  slug: 'eng-moon-from-earth',
  minutes: 45,
  source: 'Chapter 6, Unit 1 (pp. 33–34)',
  objectives: [
    'ពិពណ៌នាព្រះចន្ទ និងចលនារបស់ផែនដី-ព្រះចន្ទជាភាសាអង់គ្លេស។',
    'និយាយពីការរកឃើញរបស់ Galileo ដោយប្រើតេឡេស្កុប។',
    'ភ្ជាប់មូលហេតុ និងលទ្ធផលដោយ **because / since / as** ហើយដាក់ comma ត្រឹមត្រូវ។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['object', 'n.', 'វត្ថុ', 'The moon is the brightest object in the night sky.'],
  ['full moon', 'n.', 'ព្រះចន្ទពេញបូណ៌មី', 'We can see the whole moon when it is full.'],
  ['planet', 'n.', 'ភព', 'The earth is a planet.'],
  ['telescope', 'n.', 'កែវយឹត / តេឡេស្កុប', 'Galileo looked at the moon through a telescope.'],
  ['surface', 'n.', 'ផ្ទៃ', 'The moon’s surface is covered with hills and flat areas.'],
  ['universe', 'n.', 'សកលលោក', 'The earth is a tiny part of the universe.'],
  ['tremendous', 'adj.', 'ធំសម្បើម / ខ្លាំងណាស់', 'The earth moves at a tremendous speed.'],
  ['approximately', 'adv.', 'ប្រហែល', 'It takes approximately 27 days.'],
  ['limit', 'n.', 'ដែនកំណត់', 'They had reached the limit of what they could discover.'],
  ['respond', 'v.', 'ឆ្លើយតប', 'Society did not respond well to his ideas.'],
])}

## ២. អាន៖ ព្រះចន្ទពីផែនដី

${reading('Looking up at the moon (original text)', [
  'The moon is the brightest object in our night sky. When it is full, it looks like a perfect circle, and some people say they can see a face or a rabbit in its light and dark areas. Long ago, people wondered whether it was a light, another world, or even a god.',
  'Real research on the moon began in **1609–1610**, when the Italian scientist **Galileo Galilei** pointed one of the first telescopes at the sky. He saw that the moon’s surface was covered with mountains and large flat areas, which he thought might be seas. Since his ideas were so new, many people in Italy did not accept them.',
  'Today we know much more. The earth travels around the sun at about **107,000 kilometres per hour**. At the same time, the moon goes around the earth once every **27.3 days**, and it turns on itself in exactly the same time — **that is why we always see the same side of the moon**. As the moon has no air and no water, there is no life on it.',
])}

${figure('earth-moon-system.svg', 'ដ្យាក្រាម៖ ផែនដីពណ៌ខៀវធំ ព្រះចន្ទពណ៌ប្រផេះតូច (ប្រហែលមួយភាគបួននៃអង្កត់ផ្ចិតផែនដី); ខ្សែគន្លងរាងរង្វង់ចុច; ស្លាក distance ≈ 384,000 km; orbit = 27.3 days; the moon also turns once in 27.3 days → we always see the same side; ព្រះអាទិត្យនៅជ្រុងឆ្វេង ចាំងពន្លឺ', 'រូប៦.១ ផែនដី និងព្រះចន្ទ (ទំហំ និងចម្ងាយមិនតាមមាត្រដ្ឋានពិត)')}

## ៣. វេយ្យាករណ៍៖ because, since, as

ពាក្យទាំងបីប្រាប់ **មូលហេតុ** (reason)។

${forms([
  ['មូលហេតុថ្មី / សំខាន់ (ច្រើនតែនៅកណ្ដាលប្រយោគ)', 'Result + because + reason', 'There can be no life on the moon because it has neither air nor water.'],
  ['មូលហេតុដែលអ្នកស្ដាប់ដឹងរួច (ច្រើនតែនៅដើម)', 'Since + reason, result', 'Since Galileo used a telescope, he was able to examine the moon carefully.'],
  ['ដូច since (ផ្លូវការជាងបន្តិច)', 'As + reason, result', 'As it is very expensive, not many people have been sent to the moon.'],
])}

### ចំណុចសំខាន់៖ ប្រយោគពីរ → មួយ

${examples([
  ['*The moon looks like a face. There are light and dark areas on it.* → The moon looks like a face **because** there are light and dark areas on it.', ''],
  ['*Scientists had reached the limit of what they could discover. They needed to send someone.* → **As** scientists had reached the limit of what they could discover, they needed to send someone to the moon.', ''],
  ['*People have been able to explore the moon. They have found out more about it.* → **Since** people have been able to explore the moon, they have found out more about it.', ''],
])}

### កំហុស៖ because of + noun / because + clause

- ✔ *The flight was delayed **because of** the rain.* (noun)
- ✔ *The flight was delayed **because** it was raining.* (S + V)
- ✘ *… because ~~of it was raining~~.*
`,
  practice: [
    ['Join with **because**: *There can be no life on the moon. It has neither air nor water.*', '*There can be no life on the moon because it has neither air nor water.*'],
    ['Join with **since** at the start: *Galileo used a telescope. He was able to see the moon’s mountains.*', '*Since Galileo used a telescope, he was able to see the moon’s mountains.*'],
    ['Why do we always see the same side of the moon?', '*Because the moon turns on itself in the same time that it takes to go around the earth (27.3 days).*'],
    ['Complete with **because** or **because of**: *Italian society did not accept Galileo’s ideas ___ they were so new.*', '*because* (ក្រោយវាមាន S + V)។'],
    ['Write a sentence about the full moon using **as**.', 'ឧទាហរណ៍៖ *As the moon was full, we could see the path clearly.*'],
  ],
  keyPoints: [
    'because / since / as + clause = ពីព្រោះ; because of + noun។',
    'Since/As ច្រើននៅដើមប្រយោគ + comma; because ច្រើននៅកណ្ដាល។',
    'Galileo (1609–1610) ប្រើតេឡេស្កុបមើលព្រះចន្ទ។',
    'ព្រះចន្ទវិលជុំវិញផែនដី 27.3 ថ្ងៃ ហើយវិលជុំវិញខ្លួនក្នុងរយៈពេលដូចគ្នា → ឃើញតែម្ខាង។',
  ],
  questions: [
    mc('*There is no life on the moon ___ it has no air or water.*', [['because', true], ['because of', false], ['so', false], ['although', false]], 'because + S + V។'),
    mc('*The match was cancelled ___ the rain.*', [['because of', true], ['because', false], ['since', false], ['as', false]], 'because of + noun។'),
    mc('Who first studied the moon with a telescope (around 1609–1610)?', [['Galileo', true], ['Newton', false], ['Armstrong', false], ['Gagarin', false]], 'Galileo Galilei។'),
    mc('How long does the moon take to go around the earth?', [['about 27.3 days', true], ['one day', false], ['one year', false], ['about 7 days', false]], '27.3 days។'),
    mc('Why do we always see the same side of the moon?', [['It turns on itself in the same time as it goes around the earth.', true], ['It does not move at all.', false], ['The other side is always dark.', false], ['The earth stops it from turning.', false]], 'ការវិលស្របគ្នា (synchronous rotation)។'),
    mc('Which sentence is punctuated correctly?', [['As it was very expensive, few people went to the moon.', true], ['As it was very expensive few, people went to the moon.', false], ['As, it was very expensive few people went to the moon.', false], ['As it was very expensive few people, went to the moon.', false]], 'comma ក្រោយឃ្លាមូលហេតុ។'),
    fillBlank('Complete: *Galileo looked at the moon through a ___ .*', ['telescope'], 'telescope = តេឡេស្កុប។'),
    fillBlank('Complete with **because**, **since** or **as** (one answer accepted from any): *___ it was dark, we used a torch.*', ['since', 'as', 'because'], 'ទាំងបីប្រាប់មូលហេតុ (Since/As ធម្មតាជាងនៅដើមប្រយោគ)។'),
    trueFalse('The moon has air, but no water.', false, 'ព្រះចន្ទគ្មានទាំងខ្យល់ ទាំងទឹក។'),
    match('Match the words.', [['surface', 'the outside or top layer of something'], ['universe', 'everything that exists in space'], ['planet', 'a large round object that goes around a star'], ['telescope', 'an instrument that makes far things look nearer']], 'ពាក្យថ្មី។'),
  ],
});

const unit2 = lesson({
  title: 'Journey to the Moon (2): Going to the Moon — in order to, so as to, so that',
  slug: 'eng-moon-going-purpose',
  minutes: 45,
  source: 'Chapter 6, Unit 2 (pp. 35–36)',
  objectives: [
    'ពិពណ៌នាការប្រណាំងចូលអវកាស (space race) និងព្រឹត្តិការណ៍សំខាន់ៗ ១៩៥៧–១៩៦៩។',
    'ពន្យល់ហេតុអ្វីអវកាសយានិកត្រូវការសម្លៀកបំពាក់ អាហារ និងឥន្ធនៈពិសេស។',
    'ប្រើ **in order to / so as to + V** និង **so that + clause** ដើម្បីបង្ហាញ **គោលបំណង** (purpose)។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['launch', 'v./n.', 'បាញ់បង្ហោះ', 'Russia launched the first satellite in 1957.'],
  ['satellite', 'n.', 'ផ្កាយរណប', 'Satellites sent back information about the moon.'],
  ['spaceship / spacecraft', 'n.', 'យានអវកាស', 'A spaceship must travel very fast.'],
  ['astronaut', 'n.', 'អវកាសយានិក', 'Astronauts need special clothes.'],
  ['gravity', 'n.', 'ទំនាញ', 'A rocket must escape the earth’s gravity.'],
  ['pressure', 'n.', 'សម្ពាធ', 'On the moon, the pressure is very low.'],
  ['fuel', 'n.', 'ឥន្ធនៈ', 'Most of a rocket’s weight is fuel.'],
  ['sufficient', 'adj.', 'គ្រប់គ្រាន់', 'They needed sufficient information.'],
  ['equipment', 'n.', 'ឧបករណ៍', 'Dust could damage the spaceship’s equipment.'],
  ['crash', 'v.', 'ធ្លាក់បុក', 'A satellite crashed onto the moon’s surface.'],
])}

## ២. អាន៖ ទៅព្រះចន្ទ

${reading('The space race (original text)', [
  'Before anyone could go to the moon, scientists had to know what it was like on its surface. Was it covered in deep dust that could swallow a spaceship? **In order to** find out, they sent metal explorers called **satellites**.',
  'The Space Age began on **4 October 1957**, when the Soviet Union (Russia) launched **Sputnik 1**, the world’s first man-made satellite. The United States launched its first satellite in January 1958. In September 1959 the Soviet **Luna 2** crashed onto the moon, and a few weeks later **Luna 3** flew around it and photographed the far side for the first time.',
  'The satellites showed that no one could live on the moon for more than a few seconds without protection: there is no air, the pressure is very low, and in full sunlight the temperature rises above 100 °C. So astronauts must wear special suits **so that** their bodies are protected. A rocket must also travel extremely fast **so as to** escape the earth’s gravity, which is why most of its weight is fuel.',
  'Finally, on **20 July 1969**, the American astronauts **Neil Armstrong** and **Buzz Aldrin** of **Apollo 11** became the first people to walk on the moon.',
])}

${figure('space-race-timeline.svg', 'បន្ទាត់ពេលវេលាពីឆ្នាំ 1609 ដល់ 1969 (ផ្នែក 1957–1969 ពង្រីក)៖ 1609 Galileo’s telescope; 4 Oct 1957 Sputnik 1 (USSR) — first satellite; Jan 1958 Explorer 1 (USA); Sep 1959 Luna 2 hits the moon; Oct 1959 Luna 3 photographs the far side; 1961 Yuri Gagarin — first person in space; 20 Jul 1969 Apollo 11 — Armstrong and Aldrin walk on the moon; ពណ៌ក្រហមសម្រាប់ USSR ពណ៌ខៀវសម្រាប់ USA', 'រូប៦.២ ការប្រណាំងចូលអវកាស (space race) ១៩៥៧–១៩៦៩')}

## ៣. វេយ្យាករណ៍៖ ឃ្លាគោលបំណង (purpose)

${forms([
  ['គោលបំណង (ទូទៅ)', 'S + V … + to + V', 'Galileo made a telescope to study the moon.'],
  ['គោលបំណង (ផ្លូវការជាង)', '… in order to / so as to + V', 'Astronauts wear special suits in order to protect themselves.'],
  ['គោលបំណងបដិសេធ', '… in order not to / so as not to + V', 'Walk slowly so as not to fall.'],
  ['គោលបំណងដែលមានប្រធានផ្សេង', '… so that + S + can/could/will/would + V', 'Satellites were sent so that scientists could get information.'],
])}

${figure('purpose-clauses.svg', 'ដ្យាក្រាមផ្លូវពីរ៖ ផ្លូវទី១ «same subject» — Astronauts wear suits → in order to / so as to / to → protect themselves; ផ្លូវទី២ «new subject» — Russia sent satellites → so that → scientists could study the moon; កំណត់សម្គាល់ in order not to / so as not to សម្រាប់បដិសេធ', 'រូប៦.៣ របៀបបង្ហាញគោលបំណង៖ to / in order to / so as to / so that')}

### កំហុស៖ for + V ✘

- ✘ *He went to the shop ~~for buy~~ rice.* ✔ *He went to the shop **to buy** rice.*
- **for + noun** ប្រើបាន៖ *He went to the shop **for** some rice.*
- ✘ *… so that ~~to~~ protect…* — ក្រោយ so that ត្រូវមាន **S + V**។
`,
  practice: [
    ['Complete: *Galileo made a ___ in order to ___ the moon.*', '*Galileo made a **telescope** in order to **study / examine** the moon.*'],
    ['Join with **so that**: *Satellites were sent into space. Scientists could learn more about the moon.*', '*Satellites were sent into space so that scientists could learn more about the moon.*'],
    ['Why do rockets need so much fuel?', '*Because they must travel very fast to escape the earth’s gravity.*'],
    ['Correct: *Astronauts wear special clothes for protect themselves.*', '*Astronauts wear special clothes **to / in order to / so as to protect** themselves.*'],
    ['When did the Space Age begin, and with which satellite?', '*On 4 October 1957, when the Soviet Union launched Sputnik 1.*'],
  ],
  keyPoints: [
    'to / in order to / so as to + V = ដើម្បី (ប្រធានដូចគ្នា)។',
    'so that + S + can/could/will/would + V = ដើម្បីឱ្យ (អាចមានប្រធានផ្សេង)។',
    'បដិសេធ៖ in order not to / so as not to + V។ កុំប្រើ for + V។',
    '1957 Sputnik 1 · 1959 Luna 2 & 3 · 1969 Apollo 11 (Armstrong & Aldrin)។',
  ],
  questions: [
    mc('*Astronauts wear special suits ___ protect themselves.*', [['in order to', true], ['for', false], ['so that', false], ['because', false]], 'in order to + V។'),
    mc('*Satellites were sent ___ scientists could study the moon’s surface.*', [['so that', true], ['in order to', false], ['so as to', false], ['for', false]], 'so that + S + could + V។'),
    mc('*He left early so as ___ the bus.*', [['not to miss', true], ['to not missing', false], ['not miss', false], ['don’t miss', false]], 'so as not to + V។'),
    mc('What was the first man-made satellite, launched in 1957?', [['Sputnik 1', true], ['Apollo 11', false], ['Luna 3', false], ['Explorer 1', false]], 'Sputnik 1 (USSR)។'),
    mc('Who were the first people to walk on the moon in 1969?', [['Neil Armstrong and Buzz Aldrin', true], ['Galileo and Newton', false], ['Yuri Gagarin and Valentina Tereshkova', false], ['Sputnik and Luna', false]], 'Apollo 11, 20 July 1969។'),
    mc('Why must a spaceship reach a tremendous speed?', [['to escape the earth’s gravity', true], ['to stay warm', false], ['to save fuel', false], ['to take photographs', false]], 'ដើម្បីរួចផុតពីទំនាញផែនដី។'),
    fillBlank('Complete with one word: *We went to the market ___ buy vegetables.*', ['to'], 'to + V បង្ហាញគោលបំណង។'),
    fillBlank('Complete: *Most of a rocket’s weight is ___ .* (what it burns to move)', ['fuel'], 'fuel = ឥន្ធនៈ។'),
    trueFalse('In full sunlight, the temperature on the moon can rise above 100 °C.', true, 'ការពិតក្នុងអត្ថបទ។'),
    match('Match the dates and the events.', [['1609–1610', 'Galileo studies the moon with a telescope'], ['1957', 'Sputnik 1 is launched'], ['1959', 'Luna 3 photographs the far side of the moon'], ['1969', 'Apollo 11 lands on the moon']], 'ប្រវត្តិការរុករកព្រះចន្ទ។'),
  ],
});

const unit3 = lesson({
  title: 'Journey to the Moon (3): The Earth from the Moon — the Passive with Modals',
  slug: 'eng-moon-earth-from-moon',
  minutes: 45,
  source: 'Chapter 6, Unit 3 (pp. 37–38)',
  objectives: [
    'និយាយពីអ្វីដែលអវកាសយានិកឃើញ និងមានអារម្មណ៍នៅលើព្រះចន្ទ។',
    'ពន្យល់ថាហេតុអ្វីការមើលផែនដីពីព្រះចន្ទ ប្រាប់យើងថា «one world, one people»។',
    'ប្រើ **passive** ជាមួយ modal និង future (can be seen, will be used, ought to be done) និងទម្រង់ **be able to**។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['journey', 'n.', 'ដំណើរ', 'A journey to the moon is certainly no holiday.'],
  ['leave (n.)', 'n.', 'ការឈប់សម្រាក (ពីការងារ)', 'After his journey, he took some leave.'],
  ['carry out', 'phr. v.', 'អនុវត្ត / ធ្វើ (ការស្រាវជ្រាវ)', 'Scientists will carry out research on the rocks.'],
  ['load', 'v.', 'ផ្ទុក', 'Moon rocks were loaded onto the spaceship.'],
  ['measure', 'v.', 'វាស់', 'Instruments were used to measure the temperature.'],
  ['benefit', 'n.', 'ផលប្រយោជន៍', 'The research may bring medical benefits.'],
  ['film / footage', 'n.', 'ខ្សែភាពយន្ត / រូបភាពវីដេអូ', 'He made a film of the earth from the moon.'],
  ['strange', 'adj.', 'ចម្លែក', 'The earth looked strange from the moon.'],
])}

## ២. កិច្ចសន្ទនា៖ ផែនដីពីព្រះចន្ទ

${dialogue('An interview with an astronaut (original dialogue)', [
  ['Reporter', 'Commander Reyes, welcome home. What was it like on the moon?'],
  ['Astronaut', 'Very busy! Life on a spaceship isn’t exactly a holiday. Every minute was planned.'],
  ['Reporter', 'What did the earth look like from there?'],
  ['Astronaut', 'Strange — and beautiful. It looked about four times bigger than the moon looks from the earth. From that distance, no borders **could be seen** — just blue sea, white clouds and brown land.'],
  ['Reporter', 'What will happen to the rocks you brought back?'],
  ['Astronaut', 'They **will be studied** in laboratories. Perhaps new medicines **will be developed** from this research.'],
  ['Reporter', 'And what message would you like to give us?'],
  ['Astronaut', 'From the moon you **are able to** see that the earth is one world, with one people. Everyone **ought to** have that experience — but since most people can’t go, they **can be shown** my film.'],
])}

${figure('earth-from-moon.svg', 'រូបគំនូរ៖ ផ្ទៃព្រះចន្ទពណ៌ប្រផេះមានរណ្ដៅនៅខាងក្រោម អវកាសយានិកតូចមួយ និងទង់; នៅលើមេឃខ្មៅ ផែនដីពណ៌ខៀវ-បៃតងមានពពកស ធំជាងព្រះចន្ទដែលយើងឃើញពីផែនដីប្រហែល ៤ ដង; ស្លាក «no borders can be seen — one world, one people»', 'រូប៦.៤ ផែនដីដែលមើលពីព្រះចន្ទ')}

## ៣. វេយ្យាករណ៍៖ Passive ជាមួយ modal និង future

${forms([
  ['present passive', 'am/is/are + V3', 'The moon is visited by very few people.'],
  ['future passive', 'will be + V3', 'The rocks will be studied in laboratories.'],
  ['modal passive', 'can / could / should / ought to / must + be + V3', 'No borders could be seen from the moon.'],
  ['passive + to (purpose)', 'S + be + used + to + V', 'Instruments were used to measure the temperature.'],
])}

${table(
  ['Active', 'Passive'],
  [
    ['*Scientists will study the rocks.*', '*The rocks will be studied (by scientists).*'],
    ['*We can see the earth from the moon.*', '*The earth can be seen from the moon.*'],
    ['*They loaded the rocks onto the spaceship.*', '*The rocks were loaded onto the spaceship.*'],
    ['*People ought to see this film.*', '*This film ought to be seen.*'],
  ],
)}

### ចំណុចសំខាន់៖ can ឬ be able to?

- **can** មានតែ present (can) និង past (could)។
- សម្រាប់ tense ផ្សេង ប្រើ **be able to**៖ *One day, you **will be able to** see it on television.* · *I **have** never **been able to** swim.*

### ឧទាហរណ៍ — ពាក្យក្នុងកថាខណ្ឌ (carry, ought, load, measure, see, use)

${examples([
  ['After his journey, he **ought** to be able to take some leave.', ''],
  ['Scientists will be **carrying** out research on the soil and rocks that were **loaded** onto the spaceship.', ''],
  ['The instruments that were **used** on the surface will be **measured** and checked again.', ''],
  ['People ought to **see** his film, since they can’t actually go to the moon.', ''],
])}
`,
  practice: [
    ['Change to the passive: *Scientists will carry out research on the rocks.*', '*Research will be carried out on the rocks (by scientists).*'],
    ['Change to the passive: *You can see the earth from the moon.*', '*The earth can be seen from the moon.*'],
    ['Complete with **will be able to**: *One day, ordinary people ___ (visit) the moon.*', '*will be able to visit*'],
    ['Why does the astronaut say the earth is “one world, one people”?', '*Because from the moon no borders can be seen — the earth looks like one place, not many separate countries.*'],
    ['Write one sentence about a benefit of space research using a passive form.', 'ឧទាហរណ៍៖ *New medicines may be developed from space research.*'],
  ],
  keyPoints: [
    'Future passive៖ will be + V3 · Modal passive៖ can/should/ought to/must + be + V3។',
    'Passive ប្រើពេលអ្នកធ្វើមិនសំខាន់ ឬមិនស្គាល់។',
    'can → could; tense ផ្សេង → be able to (will be able to, have been able to)។',
    'ពីព្រះចន្ទ ផែនដីមើលទៅធំជាងព្រះចន្ទ (ពីផែនដី) ប្រហែល ៤ ដង ហើយមើលមិនឃើញព្រំដែនប្រទេស។',
  ],
  questions: [
    mc('Passive: *They will study the rocks.* → *The rocks ___ .*', [['will be studied', true], ['will studied', false], ['will be study', false], ['are going study', false]], 'will be + V3។'),
    mc('*No borders ___ from the moon.*', [['could be seen', true], ['could see', false], ['could been seen', false], ['could be see', false]], 'could + be + V3។'),
    mc('*One day, ordinary people ___ travel to the moon.*', [['will be able to', true], ['will can', false], ['can will', false], ['are able', false]], 'can មិនប្រើជាមួយ will → will be able to។'),
    mc('*Instruments were used ___ the temperature.*', [['to measure', true], ['measuring', false], ['for measure', false], ['measured', false]], 'be used + to + V (គោលបំណង)។'),
    mc('From the moon, the earth looks …', [['about four times bigger than the moon looks from the earth', true], ['the same size as a star', false], ['smaller than the moon', false], ['completely black', false]], 'ផែនដីមានអង្កត់ផ្ចិតធំជាងព្រះចន្ទប្រហែល ៤ ដង។'),
    mc('What does the astronaut want everybody to understand?', [['that the earth is one world with one people', true], ['that the moon is a holiday place', false], ['that rockets are cheap', false], ['that the moon has water', false]], 'one world, one people។'),
    fillBlank('Complete (one word): *Research will be carried ___ on the moon rocks.*', ['out'], 'carry out = អនុវត្ត។'),
    fillBlank('Write the passive (3 words): *People ought to see this film.* → *This film ___ ___ ___ seen.*', ['ought to be'], 'ought to be + V3។'),
    trueFalse('*Can* can be used with *will* (e.g. *will can*).', false, 'ត្រូវប្រើ will be able to។'),
    match('Match the active sentence with its passive.', [['They loaded the rocks.', 'The rocks were loaded.'], ['They will study the rocks.', 'The rocks will be studied.'], ['We can see the earth.', 'The earth can be seen.'], ['They use satellites.', 'Satellites are used.']], 'active → passive។'),
  ],
});

export const CHAPTER_06 = {
  title: 'Chapter 6: Journey To The Moon — ដំណើរទៅព្រះចន្ទ',
  description:
    'ព្រះចន្ទពីផែនដី ការប្រណាំងចូលអវកាស និងផែនដីពីព្រះចន្ទ · វេយ្យាករណ៍៖ because/since/as, in order to/so as to/so that, passive ជាមួយ modal និង be able to។',
  lessons: [unit1, unit2, unit3],
};
