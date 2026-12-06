// Chapter 13 — Living in London (textbook pp. 75–80)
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

const SOURCE = 'Chapter 13 (pp. 75–80); the online copy ends at Chapter 12, so this is an original lesson on the chapter title';

const unit1 = lesson({
  title: 'Living in London (1): A Cambodian Student Abroad — used to, be used to, get used to',
  slug: 'eng-london-used-to',
  minutes: 45,
  source: SOURCE,
  objectives: [
    'និយាយពីទម្លាប់អតីតកាល និងការសម្របខ្លួនពេលរស់នៅទីក្រុងបរទេស។',
    'បែងចែក **used to + V**, **be used to + V-ing/noun** និង **get used to + V-ing/noun**។',
    'ស្គាល់ទីកន្លែងល្បីៗខ្លះនៅទីក្រុងឡុងដ៍។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['homesick', 'adj.', 'នឹករលឹកផ្ទះ', 'Sokha felt homesick during her first month.'],
  ['scholarship', 'n.', 'អាហារូបករណ៍', 'She won a scholarship to study in London.'],
  ['accommodation', 'n.', 'កន្លែងស្នាក់នៅ', 'Accommodation in London is very expensive.'],
  ['queue', 'n./v.', 'ជួរ / តម្រង់ជួរ', 'People queue patiently for the bus.'],
  ['the Underground (the Tube)', 'n.', 'រថភ្លើងក្រោមដី', 'She goes to university by Underground.'],
  ['multicultural', 'adj.', 'ពហុវប្បធម៌', 'London is a very multicultural city.'],
  ['drizzle', 'n./v.', 'ភ្លៀងរលឹម', 'It often drizzles in London.'],
  ['adjust (to)', 'v.', 'សម្របខ្លួន (ទៅនឹង)', 'It took her a few months to adjust.'],
])}

## ២. អាន៖ សំបុត្រអ៊ីមែលពីឡុងដ៍

${reading('An email from Sokha (original text)', [
  'Hi Bopha, I have been in London for three months now. When I first arrived I felt very homesick. In Phnom Penh I **used to** ride my motorbike everywhere and eat noodle soup for breakfast at a stall near my house. Here I take the Tube, and breakfast is usually bread and tea!',
  'At first I **wasn’t used to** the weather. It isn’t very cold in October, but it drizzles almost every day and it gets dark at about five o’clock in winter. I am **getting used to** it slowly — I always carry an umbrella now. I also had to **get used to** queuing: people here wait in a line for everything, even at the bus stop.',
  'The best thing about London is that it is so multicultural. In my class there are students from twenty countries, and I can find Cambodian food in a small restaurant in the south of the city. I **am used to** speaking English all day now, so my English has improved a lot. Write soon! Sokha',
])}

${figure('used-to-three-forms.svg', 'តារាងបីជួរពណ៌ខុសគ្នា៖ (1) used to + V = past habit, not now — រូបម៉ូតូ "I used to ride a motorbike"; (2) be used to + V-ing/noun = it is normal for me now — រូបឆ័ត្រ "I am used to the rain"; (3) get used to + V-ing/noun = becoming normal (a process) — ព្រួញឡើងជាជណ្ដើរ "I am getting used to queuing"', 'រូប១៣.១ used to · be used to · get used to')}

## ៣. វេយ្យាករណ៍

${forms([
  ['ទម្លាប់ក្នុងអតីតកាល (ឥឡូវលែងហើយ)', 'S + used to + V (base form)', 'I used to ride a motorbike to school.'],
  ['អវិជ្ជមាន / សំណួរ', 'didn’t use to + V · Did … use to + V?', 'Did you use to eat bread? — No, I didn’t.'],
  ['ធ្លាប់ស៊ាំ (ជារឿងធម្មតា)', 'S + be used to + V-ing / noun', 'She is used to speaking English all day.'],
  ['កំពុងចាប់ផ្ដើមស៊ាំ', 'S + get used to + V-ing / noun', 'She is getting used to the cold weather.'],
])}

### កំហុស៖ to នៅក្នុង be/get used to ជា preposition

- ❌ *I am used to **speak** English.* → ✅ *I am used to **speaking** English.*
- ❌ *She is used to ride a motorbike.* (ចង់និយាយអតីតកាល) → ✅ *She **used to ride** a motorbike.*

${figure('london-landmarks.svg', 'ផែនទីគ្រោងសាមញ្ញនៃកណ្ដាលទីក្រុងឡុងដ៍៖ ទន្លេ Thames ពណ៌ខៀវកោងឆ្លងផែនទី; ចំណុចសម្គាល់ Houses of Parliament & Big Ben, London Eye, Buckingham Palace, British Museum, St Paul’s Cathedral, Tower of London, Tower Bridge; រូបសញ្ញា Underground (រង្វង់ក្រហម + របារខៀវ) ពីរបីកន្លែង', 'រូប១៣.២ ទីកន្លែងល្បីៗនៅកណ្ដាលទីក្រុងឡុងដ៍ (ផែនទីគ្រោង)')}
`,
  practice: [
    ['Complete: *In Phnom Penh, Sokha ___ (ride) a motorbike everywhere.*', '*used to ride*'],
    ['Complete: *She isn’t used to ___ (wait) in queues.*', '*waiting*'],
    ['Complete: *It took him months to get used to ___ (drive) on the left.*', '*driving*'],
    ['Write one thing you used to do as a child but don’t do now.', 'ឧ. *I used to play marbles with my friends every evening.*'],
    ['Why does Sokha think London is multicultural?', '*Because there are students from twenty countries in her class and food from many countries.*'],
  ],
  keyPoints: [
    'used to + V = ទម្លាប់អតីតកាល (ឥឡូវលែងធ្វើ)។',
    'be used to + V-ing/noun = ស៊ាំហើយ · get used to + V-ing/noun = កំពុងស៊ាំ។',
    'homesick · scholarship · accommodation · queue · the Tube · multicultural។',
    'London៖ Thames, Big Ben, Tower Bridge, British Museum, the Underground។',
  ],
  questions: [
    mc('*When I was young, I ___ swim in the river every day.*', [['used to', true], ['am used to', false], ['get used to', false], ['was used to', false]], 'past habit → used to + V។'),
    mc('*She is used to ___ English all day.*', [['speaking', true], ['speak', false], ['spoke', false], ['to speak', false]], 'be used to + V-ing។'),
    mc('*I am slowly ___ the cold weather.*', [['getting used to', true], ['used to', false], ['use to', false], ['being use', false]], 'process → get used to។'),
    mc('*___ you use to live in Battambang?*', [['Did', true], ['Were', false], ['Are', false], ['Have', false]], 'Did … use to …?'),
    mc('What did Sokha find strange in London at first?', [['the drizzle, early darkness and queuing', true], ['eating noodle soup', false], ['riding a motorbike', false], ['speaking Khmer', false]], 'weather + queues។'),
    mc('What does *homesick* mean?', [['missing your home and family', true], ['ill in hospital', false], ['happy to travel', false], ['tired of studying', false]], 'នឹកផ្ទះ។'),
    fillBlank('Complete (one word): *I’m not used to ___ (get) up so early.*', ['getting'], 'be used to + V-ing។'),
    fillBlank('Complete: *Londoners call the Underground "the ___".*', ['Tube'], 'the Tube។'),
    trueFalse('*used to + V* describes something you still do every day now.', false, 'used to = past, not now។'),
    match('Match the sentence with its meaning.', [['I used to live in Kampot.', 'I lived there before, but not now.'], ['I am used to the rain.', 'The rain is normal for me.'], ['I am getting used to the rain.', 'The rain is becoming normal for me.'], ['I didn’t use to drink tea.', 'In the past I did not drink tea.']], 'used to forms។'),
  ],
});

const unit2 = lesson({
  title: 'Living in London (2): Getting Around — Comparing Cities',
  slug: 'eng-london-comparing-cities',
  minutes: 45,
  source: SOURCE,
  objectives: [
    'សួរ និងប្រាប់ផ្លូវ ព្រមទាំងនិយាយពីមធ្យោបាយធ្វើដំណើរក្នុងទីក្រុង។',
    'ប្រើ **comparatives / superlatives**, **(not) as … as** និង **It takes … to …**។',
    'ប្រៀបធៀបទីក្រុងឡុងដ៍ និងភ្នំពេញ។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['fare', 'n.', 'ថ្លៃធ្វើដំណើរ', 'Bus fares in London are quite high.'],
  ['rush hour', 'n.', 'ម៉ោងមមាញឹក', 'The Tube is crowded during the rush hour.'],
  ['change (trains)', 'v.', 'ប្ដូររថភ្លើង', 'Change at Oxford Circus for the Central line.'],
  ['convenient', 'adj.', 'ងាយស្រួល', 'The Underground is very convenient.'],
  ['population', 'n.', 'ចំនួនប្រជាជន', 'London has a population of about nine million.'],
  ['pedestrian', 'n.', 'អ្នកថ្មើរជើង', 'Pedestrians must use the crossing.'],
  ['traffic jam', 'n.', 'ការកកស្ទះចរាចរណ៍', 'There are traffic jams in both cities.'],
  ['crossing', 'n.', 'កន្លែងឆ្លងថ្នល់', 'Wait at the crossing until the light is green.'],
])}

## ២. កិច្ចសន្ទនា៖ សួរផ្លូវ

${dialogue('At a Tube station (original dialogue)', [
  ['Sokha', 'Excuse me, could you tell me how to get to the British Museum?'],
  ['Man', 'Sure. Take the Central line to Tottenham Court Road. It’s only three stops from here.'],
  ['Sokha', 'Do I need to change trains?'],
  ['Man', 'No, it’s direct. When you come out of the station, turn left and walk for about five minutes.'],
  ['Sokha', 'How long does it take?'],
  ['Man', '**It takes about fifteen minutes** altogether. It’s **quicker than** the bus at this time of day — the roads are **more crowded** during the rush hour.'],
  ['Sokha', 'Thank you very much.'],
  ['Man', 'You’re welcome. Enjoy the museum — it’s one of **the most interesting** places in London, and it’s free!'],
])}

## ៣. អាន៖ ទីក្រុងពីរ

${reading('London and Phnom Penh (original text)', [
  'London is **much bigger than** Phnom Penh. About nine million people live in Greater London, while Phnom Penh has a little over two million. London is also **older**: it was founded by the Romans almost two thousand years ago, and its Underground, opened in 1863, is **the oldest** underground railway in the world.',
  'Phnom Penh is **not as cold as** London, of course. Its average temperature is about 28°C all year, but in London the summers are mild and the winters are cool and wet. Life in London is **more expensive**: a single bus ride costs **more than** a whole bowl of noodle soup in Phnom Penh. However, both cities sit beside a great river — the Thames and the Mekong — and both have **the same** problem: too much traffic.',
])}

${figure('london-vs-phnom-penh.svg', 'ក្រាហ្វរបារផ្ដេកប្រៀបធៀបពីរ៖ (1) population — London ≈ 9 million (របារវែង) / Phnom Penh ≈ 2.3 million; (2) average temperature — London ≈ 12°C / Phnom Penh ≈ 28°C; (3) river — Thames ≈ 346 km / Mekong ≈ 4,900 km; ពណ៌ខៀវ = London, ពណ៌ក្រហម = Phnom Penh; ចំណាំ "approximate figures"', 'រូប១៣.៣ ការប្រៀបធៀបឡុងដ៍ និងភ្នំពេញ (តួលេខប្រហាក់ប្រហែល)')}

## ៤. វេយ្យាករណ៍៖ ការប្រៀបធៀប

${forms([
  ['ពាក្យខ្លី', 'adj + -er + than / the + adj + -est', 'London is bigger than Phnom Penh. / the oldest railway'],
  ['ពាក្យវែង', 'more + adj + than / the most + adj', 'Life is more expensive in London. / the most interesting museum'],
  ['ស្មើគ្នា / មិនស្មើ', '(not) as + adj + as', 'Phnom Penh is not as cold as London.'],
  ['រយៈពេល', 'It takes (sb) + time + to + V', 'It takes fifteen minutes to get there.'],
])}

### ចំណុចសំខាន់៖ ពង្រឹងការប្រៀបធៀប

ប្រើ **much / far / a lot / a bit** មុន comparative៖ *London is **much** bigger.* · *The Tube is **a bit** quicker than the bus.*

${table(
  ['adjective', 'comparative', 'superlative'],
  [
    ['big', 'bigger', 'the biggest'],
    ['busy', 'busier', 'the busiest'],
    ['expensive', 'more expensive', 'the most expensive'],
    ['good / bad', 'better / worse', 'the best / the worst'],
  ],
)}
`,
  practice: [
    ['Complete: *London is ___ (big) than Phnom Penh.*', '*bigger*'],
    ['Complete: *Phnom Penh is not as ___ (cold) as London.*', '*cold*'],
    ['Complete: *The British Museum is one of ___ (interesting) places in London.*', '*the most interesting*'],
    ['Write: how long does it take you to get to school?', 'ឧ. *It takes me about twenty minutes to get to school by bicycle.*'],
    ['Ask politely for directions to the post office.', '*Excuse me, could you tell me how to get to the post office, please?*'],
  ],
  keyPoints: [
    'adj-er than / more adj than · the adj-est / the most adj។',
    '(not) as … as = ស្មើ / មិនស្មើ · much/far/a bit + comparative។',
    'It takes + time + to + V = ចំណាយពេល …។',
    'សួរផ្លូវ៖ Could you tell me how to get to …? · Take … · Turn left/right …។',
  ],
  questions: [
    mc('*London is ___ than Phnom Penh.*', [['much bigger', true], ['more big', false], ['biggest', false], ['as big', false]], 'much + comparative។'),
    mc('*Phnom Penh is not ___ London.*', [['as cold as', true], ['colder as', false], ['as colder than', false], ['so cold than', false]], 'not as … as។'),
    mc('*It is ___ museum I have ever visited.*', [['the most interesting', true], ['more interesting', false], ['the interestingest', false], ['most interest', false]], 'superlative។'),
    mc('*It ___ about fifteen minutes to get there.*', [['takes', true], ['spends', false], ['costs', false], ['lasts to', false]], 'It takes + time។'),
    mc('Which is the polite way to ask for directions?', [['Could you tell me how to get to the station?', true], ['Where station? Tell me!', false], ['You show me station.', false], ['Station is where, you know?', false]], 'Could you tell me …'),
    mc('When did the London Underground open?', [['1863', true], ['1963', false], ['1763', false], ['2003', false]], 'oldest underground railway។'),
    fillBlank('Complete: *Travel is slow during the ___ hour, when everyone goes to work.*', ['rush'], 'rush hour។'),
    fillBlank('Complete (comparative): *Life in London is ___ ___ than in Phnom Penh.* (expensive)', ['more expensive'], 'more + long adj។'),
    trueFalse('Both London and Phnom Penh are built beside a great river.', true, 'Thames & Mekong។'),
    match('Match the adjective with its superlative.', [['good', 'the best'], ['bad', 'the worst'], ['busy', 'the busiest'], ['expensive', 'the most expensive']], 'irregular & long forms។'),
  ],
});

export const CHAPTER_13 = {
  title: 'Chapter 13: Living in London — ការរស់នៅទីក្រុងឡុងដ៍',
  description:
    'ជីវិតនិស្សិតខ្មែរនៅឡុងដ៍ ការធ្វើដំណើរ និងការប្រៀបធៀបទីក្រុង · វេយ្យាករណ៍៖ used to / be used to / get used to, comparatives & superlatives, (not) as … as និង It takes … to …។',
  lessons: [unit1, unit2],
};
