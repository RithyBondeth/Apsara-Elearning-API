// Chapter 16 — Living in Cambodia (textbook pp. 93–98)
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

const SOURCE = 'Chapter 16 (pp. 93–98); the online copy ends at Chapter 12, so this is an original lesson on the chapter title';

const unit1 = lesson({
  title: 'Living in Cambodia (1): City Life and Country Life — Comparing with as … as and the … the',
  slug: 'eng-cambodia-city-and-country',
  minutes: 45,
  source: SOURCE,
  objectives: [
    'ប្រៀបធៀបជីវិតនៅទីក្រុង និងជនបទនៅកម្ពុជា (គុណសម្បត្តិ និងគុណវិបត្តិ)។',
    'ប្រើ **(not) as … as**, **twice as … as**, **the same as / different from** និង **the + comparative, the + comparative**។',
    'សរសេរកថាខណ្ឌប្រៀបធៀប (comparison paragraph) ដោយប្រើ *whereas / while / on the other hand*។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['rural / urban', 'adj.', 'ជនបទ / ទីក្រុង', 'Most Cambodians still live in rural areas.'],
  ['migrate', 'v.', 'ធ្វើចំណាកស្រុក', 'Many young people migrate to the city for work.'],
  ['peaceful', 'adj.', 'ស្ងប់ស្ងាត់', 'Village life is more peaceful.'],
  ['opportunity', 'n.', 'ឱកាស', 'There are more job opportunities in the city.'],
  ['cost of living', 'n.', 'ថ្លៃជីវភាព', 'The cost of living is higher in Phnom Penh.'],
  ['pollution', 'n.', 'ការបំពុល', 'Traffic causes air pollution.'],
  ['facilities', 'n.', 'សេវា / ហេដ្ឋារចនាសម្ព័ន្ធ (មន្ទីរពេទ្យ សាលា…)', 'Cities have better health facilities.'],
  ['community', 'n.', 'សហគមន៍', 'In the village, the community helps each other.'],
])}

## ២. អាន៖ ទីក្រុង ឬជនបទ?

${reading('Two cousins (original text)', [
  'Vanna lives in Phnom Penh, **whereas** her cousin Rith lives in a village in Prey Veng. According to the 2019 census, about six in ten Cambodians still live in rural areas, but every year thousands of young people **migrate** to the city to look for work.',
  'Vanna’s life is busy. There are more **opportunities** in Phnom Penh: better schools, universities, hospitals and many kinds of jobs. On the other hand, rents are **twice as high as** in a provincial town, the traffic is heavy and the air is **not as clean as** in the countryside.',
  'Rith’s village is **not as convenient as** the city — the nearest hospital is an hour away — but it is far more **peaceful**. Food is cheaper, the air is fresher, and neighbours know and help each other. Rith says, "**The more** I visit Phnom Penh, **the more** I appreciate my village!" Vanna laughs: "**The longer** I live in the city, **the busier** I get."',
])}

${figure('city-vs-country.svg', 'រូបបំបែកជាពីរ៖ ឆ្វេង CITY (អគារខ្ពស់ ម៉ូតូ រថយន្ត ពណ៌ប្រផេះ-ខៀវ) បញ្ជី + jobs, universities, hospitals / − traffic, pollution, high rent; ស្ដាំ COUNTRYSIDE (វាលស្រែ ដើមត្នោត ផ្ទះឈើលើសសរ ពណ៌បៃតង) បញ្ជី + fresh air, cheap food, strong community / − fewer jobs, far from hospitals; កណ្ដាល ព្រួញ "migration" ពីស្ដាំទៅឆ្វេង', 'រូប១៦.១ ជីវិតទីក្រុង និងជនបទ៖ គុណសម្បត្តិ (+) និងគុណវិបត្តិ (−)')}

## ៣. វេយ្យាករណ៍៖ ការប្រៀបធៀបកម្រិតខ្ពស់

${forms([
  ['ស្មើ / មិនស្មើ', '(not) as + adj + as', 'The air is not as clean as in the countryside.'],
  ['ច្រើនដង', 'twice / three times + as + adj + as', 'Rents are twice as high as in a provincial town.'],
  ['ការប្រែប្រួលទៅតាមគ្នា', 'The + comparative …, the + comparative …', 'The more I visit the city, the more I love my village.'],
  ['ដូច / ខុស', 'the same as · similar to · different from', 'Life in Battambang is different from life in Phnom Penh.'],
  ['ភ្ជាប់ការផ្ទុយ', 'whereas / while / on the other hand', 'Vanna lives in the city, whereas Rith lives in a village.'],
])}

### ឧទាហរណ៍

${examples([
  ['**The earlier** you leave, **the less** traffic you will meet.', 'ចេញកាន់តែព្រឹក ជួបការកកស្ទះកាន់តែតិច។'],
  ['A house in the city is **three times as expensive as** one in the village.', 'ផ្ទះនៅទីក្រុងថ្លៃជាងនៅភូមិបីដង។'],
  ['Village food is **as delicious as** city food, but much cheaper.', 'ម្ហូបភូមិឆ្ងាញ់ដូចម្ហូបទីក្រុង ប៉ុន្តែថោកជាងច្រើន។'],
])}
`,
  practice: [
    ['Complete: *The air in the city is not ___ clean ___ in the village.*', '*as … as*'],
    ['Complete: *___ more you practise English, ___ better you speak.*', '*The … the*'],
    ['Rewrite with **twice as … as**: *Rent in Phnom Penh is 200 US dollars; in Takeo it is 100 US dollars.*', '*Rent in Phnom Penh is twice as high as in Takeo.*'],
    ['Join with **whereas**: *Cities have many jobs. Villages have fewer.*', '*Cities have many jobs, whereas villages have fewer.*'],
    ['Where would you prefer to live, and why? (two sentences)', 'ឧ. *I would prefer to live in a provincial town. It is not as crowded as Phnom Penh, but there are still good schools.*'],
  ],
  keyPoints: [
    '(not) as … as · twice/three times as … as · the same as · different from។',
    'The + comparative, the + comparative = កាន់តែ … កាន់តែ …។',
    'whereas / while / on the other hand = ភ្ជាប់ការផ្ទុយ។',
    'ជំរឿន 2019៖ ប្រហែល ៦ នាក់ក្នុង ១០ នាក់រស់នៅជនបទ។',
  ],
  questions: [
    mc('*The air in the city is not ___ clean ___ in the countryside.*', [['as … as', true], ['so … than', false], ['more … as', false], ['as … than', false]], 'not as … as។'),
    mc('*___ more you read, ___ more you learn.*', [['The … the', true], ['A … a', false], ['More … more', false], ['As … as', false]], 'the … the …'),
    mc('*Rent here is ___ in my home town.*', [['twice as high as', true], ['two times higher as', false], ['twice higher than as', false], ['as twice high', false]], 'twice as … as។'),
    mc('*Vanna lives in the city, ___ Rith lives in a village.*', [['whereas', true], ['because', false], ['so that', false], ['unless', false]], 'contrast → whereas។'),
    mc('Which is an advantage of village life in the text?', [['fresh air and a strong community', true], ['heavy traffic', false], ['many universities', false], ['high rents', false]], 'peaceful village។'),
    mc('Why do many young people migrate to Phnom Penh?', [['to look for work and study opportunities', true], ['because the air is cleaner', false], ['because food is cheaper', false], ['to find fewer jobs', false]], 'opportunities។'),
    fillBlank('Complete (one word): *Life in Kep is very different ___ life in Phnom Penh.*', ['from'], 'different from។'),
    fillBlank('Complete: *Most Cambodians still live in ___ areas.* (countryside)', ['rural'], 'rural។'),
    trueFalse('According to the 2019 census, most Cambodians live in the city.', false, 'About six in ten live in rural areas។'),
    match('Match the halves.', [['The harder you study,', 'the better your results will be.'], ['The bigger the city,', 'the heavier the traffic.'], ['The earlier you leave,', 'the sooner you will arrive.'], ['The more you save,', 'the more you will have.']], 'the … the …'),
  ],
});

const unit2 = lesson({
  title: 'Living in Cambodia (2): Customs and Festivals — Gerund or Infinitive?',
  slug: 'eng-cambodia-customs-gerund-infinitive',
  minutes: 45,
  source: SOURCE,
  objectives: [
    'ពន្យល់ពីទំនៀមទម្លាប់ និងពិធីបុណ្យខ្មែរដល់ភ្ញៀវបរទេស ជាភាសាអង់គ្លេស។',
    'ប្រើ **V-ing (gerund)** និង **to + V (infinitive)** បន្ទាប់ពីកិរិយាសព្ទត្រឹមត្រូវ (enjoy doing, want to do …)។',
    'បែងចែកន័យ **stop / remember / try + V-ing** និង **+ to V**។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['custom', 'n.', 'ទំនៀមទម្លាប់', 'It is a Khmer custom to greet people with a sampeah.'],
  ['greet', 'v.', 'ស្វាគមន៍ / គំនាប់', 'We greet older people by joining our hands.'],
  ['festival', 'n.', 'ពិធីបុណ្យ', 'The Water Festival takes place in November.'],
  ['ancestor', 'n.', 'ដូនតា', 'During Pchum Ben we remember our ancestors.'],
  ['offering', 'n.', 'គ្រឿងសំណែន / ទេយ្យទាន', 'People take offerings to the pagoda.'],
  ['boat race', 'n.', 'ការប្រណាំងទូក', 'Thousands watch the boat races.'],
  ['respect', 'n./v.', 'ការគោរព', 'We show respect to older people.'],
  ['avoid', 'v.', 'ជៀសវាង', 'Visitors should avoid touching people’s heads.'],
])}

## ២. កិច្ចសន្ទនា៖ ពន្យល់ទំនៀមទម្លាប់ដល់ភ្ញៀវ

${dialogue('Showing a visitor around (original dialogue)', [
  ['Emma', 'I **enjoy learning** about Cambodian customs. How should I greet people?'],
  ['Kosal', 'We usually do the *sampeah* — we join our hands in front of the chest and bow a little. The older the person, the higher the hands.'],
  ['Emma', 'Is there anything I should **avoid doing**?'],
  ['Kosal', 'Yes. Try **not to touch** anyone’s head, and don’t point your feet at people or at a Buddha statue. And please **remember to take off** your shoes before you go into a house or a temple.'],
  ['Emma', 'When is the biggest festival?'],
  ['Kosal', 'Khmer New Year, in the middle of April. Families **love going** to the pagoda, playing traditional games and throwing water at each other. In September or October there is Pchum Ben, when people take food to the monks **to remember** their ancestors. And in November we have the Water Festival with boat races in Phnom Penh.'],
  ['Emma', 'I’d love **to see** the boat races!'],
  ['Kosal', 'Then you must **plan to come** back in November!'],
])}

${figure('khmer-festival-calendar.svg', 'ប្រតិទិនរង្វង់ ១២ ខែ៖ April — Khmer New Year (3 days; water, games, pagoda); September/October — Pchum Ben (15 days; offerings for ancestors); October/November — Water Festival (boat races, illuminated boats); May — Royal Ploughing Ceremony; ពណ៌ចាំងលើខែនីមួយៗ និងរូបតំណាងតូច (ថ្ងៃ ទូក ចាន ក្របី); ចំណាំ "dates follow the lunar calendar, so they change each year"', 'រូប១៦.២ ពិធីបុណ្យធំៗរបស់ខ្មែរក្នុងមួយឆ្នាំ')}

## ៣. វេយ្យាករណ៍៖ Gerund ឬ Infinitive?

${table(
  ['+ V-ing (gerund)', '+ to + V (infinitive)'],
  [
    ['enjoy, avoid, finish, mind', 'want, hope, decide, plan'],
    ['practise, suggest, keep, miss', 'agree, promise, learn, need'],
    ['love / like / hate (+ V-ing ឬ to V)', 'would like / would love (+ to V ប៉ុណ្ណោះ)'],
    ['after prepositions: *before going, by learning*', 'purpose: *to remember our ancestors*'],
  ],
)}

${forms([
  ['stop + V-ing', 'ឈប់ធ្វើ (សកម្មភាពនោះ)', 'He stopped smoking last year.'],
  ['stop + to V', 'ឈប់ (សកម្មភាពមួយ) ដើម្បីធ្វើមួយទៀត', 'We stopped to buy some fruit.'],
  ['remember + to V', 'ចាំថាត្រូវធ្វើ (មុនធ្វើ)', 'Remember to take off your shoes.'],
  ['remember + V-ing', 'ចាំថាបានធ្វើ (ក្រោយធ្វើ)', 'I remember watching the boat races as a child.'],
])}

${figure('gerund-infinitive-stop-remember.svg', 'ខ្សែពេលពីរ៖ (1) "stop + V-ing" — រូបបារីមានសញ្ញាខ្វែង "stopped smoking = no more smoking"; "stop + to V" — រូបម៉ូតូឈប់ ព្រួញទៅតូបផ្លែឈើ "stopped to buy fruit = stopped in order to buy"; (2) "remember + to V" — ព្រួញទៅមុខ (future duty); "remember + V-ing" — ព្រួញថយក្រោយ (memory of the past)', 'រូប១៦.៣ stop និង remember៖ ន័យប្រែប្រួលតាម V-ing / to V')}
`,
  practice: [
    ['Complete: *I enjoy ___ (learn) about Khmer customs.*', '*learning*'],
    ['Complete: *They decided ___ (visit) Angkor during the holiday.*', '*to visit*'],
    ['Complete: *Visitors should avoid ___ (touch) people’s heads.*', '*touching*'],
    ['Explain the difference: *He stopped to eat.* / *He stopped eating.*', '*He stopped (what he was doing) in order to eat.* / *He was eating and then he finished; he no longer ate.*'],
    ['Write two pieces of advice for a foreign visitor to a pagoda.', 'ឧ. *Remember to take off your shoes. Avoid pointing your feet at the Buddha statue.*'],
  ],
  keyPoints: [
    'enjoy / avoid / finish / practise + V-ing · want / decide / plan / hope + to V។',
    'stop + V-ing = ឈប់ធ្វើ · stop + to V = ឈប់ដើម្បីធ្វើ។',
    'remember + to V = កុំភ្លេចធ្វើ · remember + V-ing = ចាំថាបានធ្វើ។',
    'Khmer New Year (April) · Pchum Ben (Sept/Oct) · Water Festival (Oct/Nov) · sampeah។',
  ],
  questions: [
    mc('*I enjoy ___ traditional games at New Year.*', [['playing', true], ['to play', false], ['play', false], ['played', false]], 'enjoy + V-ing។'),
    mc('*We decided ___ to the pagoda early.*', [['to go', true], ['going', false], ['go', false], ['gone', false]], 'decide + to V។'),
    mc('*Please remember ___ off your shoes before entering the temple.*', [['to take', true], ['taking', false], ['take', false], ['took', false]], 'duty → remember to V។'),
    mc('*I remember ___ the boat races when I was six.*', [['watching', true], ['to watch', false], ['watch', false], ['to watching', false]], 'memory → remember + V-ing។'),
    mc('*He stopped ___ because it was bad for his health.*', [['smoking', true], ['to smoke', false], ['smoke', false], ['smoked', false]], 'quit → stop + V-ing។'),
    mc('When is Khmer New Year usually celebrated?', [['in the middle of April', true], ['on 1 January', false], ['in November', false], ['in September', false]], 'mid-April។'),
    fillBlank('Complete (one word, V-ing): *Visitors should avoid ___ (point) their feet at a Buddha statue.*', ['pointing'], 'avoid + V-ing។'),
    fillBlank('Complete: *During Pchum Ben, people make offerings to remember their ___.*', ['ancestors'], 'ancestors។'),
    trueFalse('*would like* is followed by the gerund (V-ing).', false, 'would like + to V។'),
    match('Match the festival with the activity.', [['Khmer New Year', 'throwing water and playing traditional games'], ['Pchum Ben', 'taking food to monks for the ancestors'], ['Water Festival', 'watching boat races'], ['Royal Ploughing Ceremony', 'predicting the year’s harvest']], 'festivals។'),
  ],
});

export const CHAPTER_16 = {
  title: 'Chapter 16: Living in Cambodia — ការរស់នៅប្រទេសកម្ពុជា',
  description:
    'ជីវិតទីក្រុង និងជនបទ ទំនៀមទម្លាប់ និងពិធីបុណ្យខ្មែរ · វេយ្យាករណ៍៖ (not) as … as, twice as … as, the … the …, whereas និង gerund vs infinitive (stop/remember)។',
  lessons: [unit1, unit2],
};
