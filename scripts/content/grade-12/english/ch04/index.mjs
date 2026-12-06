// Chapter 4 — Health Hazards (textbook pp. 21–26)
// Units: 1 Protect your baby · 2 Sary's husband · 3 At the clinic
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
  title: 'Health Hazards (1): Protect Your Baby — had better',
  slug: 'eng-health-protect-your-baby',
  minutes: 40,
  source: 'Chapter 4, Unit 1 (pp. 21–22)',
  objectives: [
    'ស្គាល់ពាក្យអំពីសុខភាពម្ដាយ និងទារក (breastfeed, newborn, health hazard…)។',
    'ពន្យល់ហេតុអ្វីការបំបៅដោះកូនសំខាន់ និងហេតុអ្វីទឹកមិនស្អាតជាគ្រោះថ្នាក់សម្រាប់ទារក។',
    'ប្រើ **had better (not)** + V ដើម្បីផ្ដល់ដំបូន្មានបន្ទាន់ ហើយឆ្លើយតបនឹងបញ្ហា។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['health hazard', 'n.', 'គ្រោះថ្នាក់ដល់សុខភាព', 'Dirty water is a health hazard for babies.'],
  ['newborn', 'adj./n.', 'ទើបនឹងកើត / ទារកទើបកើត', 'Newborn babies need only breast milk.'],
  ['breastfeed', 'v.', 'បំបៅដោះ', 'Doctors advise mothers to breastfeed their babies.'],
  ['breast milk', 'n.', 'ទឹកដោះម្ដាយ', 'The first breast milk protects babies from disease.'],
  ['contain', 'v.', 'មាន (នៅក្នុង)', 'Breast milk contains everything a baby needs.'],
  ['dizzy / dizziness', 'adj. / n.', 'វិលមុខ / ការវិលមុខ', 'She felt dizzy after the birth.'],
  ['rest', 'n./v.', 'ការសម្រាក / សម្រាក', 'Mothers need a lot of rest.'],
  ['disease', 'n.', 'ជំងឺ', 'Clean water prevents many diseases.'],
  ['protect (from)', 'v.', 'ការពារ (ពី)', 'Vaccines protect children from diseases.'],
])}

## ២. អាន៖ ទារកដំបូងរបស់ Sreypov

${reading('A phone call from the village (original text)', [
  'Sreypov has just had her first baby. She is happy, but she also feels very tired and a little dizzy, so she phones her sister Thida, who is a nurse in Phnom Penh.',
  '“Should I give the baby some water? It’s so hot,” Sreypov asks. “No — you’d better not,” Thida answers. “For the first six months, breast milk is all a baby needs. It contains water, food and special things that protect the baby from disease. Water from the well may be dirty, and dirty water is one of the biggest health hazards for babies.”',
  '“And why do I feel dizzy?” “Having a baby is hard work. You’d better eat well and rest as much as you can. If the dizziness doesn’t stop, you’d better go to the health centre.”',
])}

${figure('breastfeeding-benefits.svg', 'រង្វង់កណ្ដាល «Breast milk (first 6 months)» មានព្រួញចេញទៅប្រអប់ ៤៖ contains water and food; protects from disease (the first milk is special); always clean and the right temperature; free — saves money; ប្រអប់ពណ៌ក្រហមដាច់ដោយឡែក «Dirty water → diarrhoea → danger for babies»', 'រូប៤.១ ហេតុអ្វីការបំបៅដោះកូនក្នុង ៦ ខែដំបូងសំខាន់')}

## ៣. វេយ្យាករណ៍៖ had better

${forms([
  ['ដំបូន្មានសម្រាប់ស្ថានការណ៍ជាក់លាក់ (ឥឡូវ/ឆាប់ៗ)', 'S + had better (’d better) + V', 'You’d better lie down until you feel stronger.'],
  ['បដិសេធ', 'S + had better not + V', 'You’d better not give the baby any water.'],
  ['ស្ថានការណ៍ + ដំបូន្មាន', 'I’m … / My … → You’d better …', 'I’m very hungry. → You’d better eat something soon.'],
])}

### កំហុស៖ had better ≠ អតីតកាល

ទោះបីមានពាក្យ **had** ក៏ដោយ *had better* និយាយពី **ឥឡូវ ឬអនាគត** មិនមែនអតីតកាលទេ។
- ✘ *You had better ~~to go~~ / ~~going~~.* ✔ *You **had better go** now.*
- ✘ *You ~~hadn’t better~~ go.* ✔ *You **had better not** go.*

### ឧទាហរណ៍៖ ផ្គូផ្គងបញ្ហា និងដំបូន្មាន

${table(
  ['Problem', 'Advice'],
  [
    ['*I’ve just had a baby, doctor.*', '*You’d better make sure you have enough rest.*'],
    ['*I’m feeling rather dizzy.*', '*You’d better lie down until you feel stronger.*'],
    ['*My wife wants to give our newborn baby some water.*', '*She’d better not — she’s breastfeeding.*'],
    ['*I’m very hungry.*', '*You’d better eat something soon.*'],
  ],
)}
`,
  practice: [
    ['Give advice with **had better**: *“I’ve got a terrible headache.”*', '*You’d better take a rest / see a doctor.*'],
    ['Make it negative: *You had better drink the water from the river.*', '*You had better not drink the water from the river.*'],
    ['Why does Thida say the baby doesn’t need water?', '*Because breast milk already contains water and everything the baby needs for the first six months.*'],
    ['What is special about the first breast milk?', '*It contains special things that protect newborn babies from diseases.*'],
    ['Correct: *You had better to see a doctor.*', '*You had better see a doctor.*'],
  ],
  keyPoints: [
    'had better (’d better) + V = ដំបូន្មានបន្ទាន់ — បើមិនធ្វើអាចមានបញ្ហា។',
    'បដិសេធ៖ had better **not** + V។ គ្មាន to និងមិនមែនអតីតកាល។',
    'ទារកក្នុង ៦ ខែដំបូង៖ ទឹកដោះម្ដាយតែមួយមុខគ្រប់គ្រាន់ — ទឹកកខ្វក់ជាគ្រោះថ្នាក់ធំ។',
    'ម្ដាយក្រោយសម្រាលត្រូវញ៉ាំល្អ និងសម្រាកច្រើន។',
  ],
  questions: [
    mc('*You look ill. You ___ see a doctor.*', [['had better', true], ['had better to', false], ['have better', false], ['had to better', false]], 'had better + V។'),
    mc('The negative of *You’d better go* is …', [['You’d better not go.', true], ['You hadn’t better go.', false], ['You’d not better go.', false], ['You’d better don’t go.', false]], 'had better not + V។'),
    mc('*Had better* refers to …', [['now or the future', true], ['only the past', false], ['things that happened yesterday', false], ['finished actions', false]], 'had better និយាយពីឥឡូវ/អនាគត។'),
    mc('According to the text, what does a baby need for the first six months?', [['only breast milk', true], ['water and rice', false], ['fruit juice', false], ['medicine', false]], 'breast milk is all a baby needs។'),
    mc('Why is well water dangerous for babies?', [['It may be dirty and cause disease.', true], ['It is too cold.', false], ['It contains too much milk.', false], ['It makes babies sleep.', false]], 'dirty water is a health hazard។'),
    mc('*I feel very dizzy.* — Best advice:', [['You’d better lie down for a while.', true], ['You’d better run to school.', false], ['You’d better not rest.', false], ['You’d better to sit.', false]], 'ការវិលមុខ → សម្រាក។'),
    fillBlank('Complete: *Mothers who have just had a baby need a lot of ___ .* (sleep and relaxation)', ['rest'], 'rest = ការសម្រាក។'),
    fillBlank('Complete (one word): *You’d ___ not drink that water — it’s dirty.*', ['better'], 'had better not។'),
    trueFalse('The first breast milk contains special things that protect newborn babies from diseases.', true, 'ការពិតសំខាន់ក្នុងមេរៀន។'),
    match('Match the problem and the advice.', [['I’m very hungry.', 'You’d better eat something soon.'], ['I’m very tired.', 'You’d better have a rest.'], ['My baby is thirsty.', 'You’d better breastfeed her.'], ['I’m late for school.', 'You’d better hurry.']], 'had better ក្នុងស្ថានការណ៍។'),
  ],
});

const unit2 = lesson({
  title: 'Health Hazards (2): Smoking — would rather … than and the Third Conditional',
  slug: 'eng-health-smoking-would-rather',
  minutes: 45,
  source: 'Chapter 4, Unit 2 (pp. 23–24)',
  objectives: [
    'ពន្យល់ហេតុអ្វីការជក់បារីជាគ្រោះថ្នាក់ និងហេតុអ្វីពិបាកឈប់។',
    'ប្រើ **would rather + V + than + V** ដើម្បីបង្ហាញការជ្រើសរើស/ចំណូលចិត្ត។',
    'ប្រើ **third conditional** (If + had + V3, would have + V3) ដើម្បីនិយាយពីអតីតកាលដែលមិនបានកើតឡើង។',
    'បញ្ចុះបញ្ចូលមិត្តឱ្យឈប់ជក់បារីក្នុងកិច្ចសន្ទនា។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['smoke / smoker', 'v. / n.', 'ជក់បារី / អ្នកជក់បារី', 'He smoked twenty cigarettes a day.'],
  ['cigarette', 'n.', 'បារី', 'Cigarettes contain many poisons.'],
  ['addicted (to)', 'adj.', 'ញៀន', 'He was addicted to cigarettes.'],
  ['habit', 'n.', 'ទម្លាប់', 'Smoking is a bad habit.'],
  ['poison / poisonous', 'n. / adj.', 'ថ្នាំពុល / មានជាតិពុល', 'Cigarettes are poisonous.'],
  ['heart attack', 'n.', 'គាំងបេះដូង', 'He died of a heart attack.'],
  ['cancer', 'n.', 'ជំងឺមហារីក', 'Smoking causes lung cancer.'],
  ['resign', 'v.', 'លាលែងពីការងារ', 'He had to resign from his job.'],
  ['give up', 'phr. v.', 'ឈប់ (ទម្លាប់)', 'It is hard to give up smoking.'],
  ['persuade', 'v.', 'បញ្ចុះបញ្ចូល', 'She tried to persuade him to stop smoking.'],
])}

## ២. អាន៖ ប្ដីរបស់ Sary

${dialogue('Two friends talk (original dialogue)', [
  ['Bopha', 'How is your neighbour, Mrs Sary?'],
  ['Kanha', 'She’s sad. Her husband, Vuthy, died last month of a heart attack. He was only fifty.'],
  ['Bopha', 'Did he smoke?'],
  ['Kanha', 'Yes, a lot — since he was a teenager. The doctor said that if he **hadn’t smoked**, his heart **would have been** much stronger.'],
  ['Bopha', 'Didn’t he know cigarettes were dangerous?'],
  ['Kanha', 'He knew, but he was addicted. He used to say, “I’**d rather** smoke **than** feel nervous all day.” Sary told him, “You’re spending all our money on poison!”'],
  ['Bopha', 'That’s so sad. If he **had listened** to her, he **might have lived** for many more years.'],
])}

${figure('smoking-harm.svg', 'រូបរាងកាយមនុស្សសាមញ្ញ ដែលមានស្លាកព្រួញចង្អុលទៅសរីរាង្គ៖ brain (stroke), mouth and throat (cancer), lungs (lung cancer, coughing), heart (heart attack), blood vessels; ប្រអប់ខាងស្ដាំ «A cigarette contains: nicotine (addictive), tar, carbon monoxide»; ប្រអប់ខាងក្រោម «Second-hand smoke hurts family members too»', 'រូប៤.២ ការជក់បារីប៉ះពាល់រាងកាយយ៉ាងដូចម្ដេច')}

## ៣. វេយ្យាករណ៍ ១៖ would rather … than

${forms([
  ['ចូលចិត្តជម្រើសមួយជាងមួយទៀត', 'S + would rather (’d rather) + V + than + V', 'He’d rather have a heart attack than give up smoking.'],
  ['សំណួរ', 'Would you rather + V + or + V?', 'Would you rather live in a village or in a city?'],
  ['បដិសេធ', 'S + would rather not + V', 'I’d rather not talk about it.'],
])}

### កំហុស៖ would rather + **V** (គ្មាន to)

- ✘ *I’d rather ~~to stay~~ home.* ✔ *I’d rather **stay** home.*
- ចំណាំ៖ *prefer* ប្រើ **to**៖ *I **prefer** staying home **to** going out.* ប៉ុន្តែ *would rather* ប្រើ **than**។

## ៤. វេយ្យាករណ៍ ២៖ Third conditional

**Third conditional** និយាយពីស្ថានភាព **ក្នុងអតីតកាលដែលមិនបានកើតឡើងពិត** និងលទ្ធផលស្រមៃរបស់វា (ច្រើនតែជាការសោកស្ដាយ)។

${forms([
  ['លក្ខខណ្ឌមិនពិតក្នុងអតីតកាល', 'If + S + had + V3, S + would have + V3', 'If he hadn’t smoked, he would have lived longer.'],
  ['ភាពអាចទៅរួច', '… might / could have + V3', 'If he had stopped earlier, he might have survived.'],
])}

${figure('third-conditional.svg', 'ដ្យាក្រាមផ្លូវបំបែកពីរ៖ ផ្លូវពិត (បន្ទាត់ពេញ) «He smoked → He had a heart attack → He died at 50»; ផ្លូវស្រមៃ (បន្ទាត់ចុច) «If he hadn’t smoked → he wouldn’t have had a heart attack → he would have lived longer»; ស្លាក «PAST — cannot change»', 'រូប៤.៣ Third conditional៖ ការស្រមៃពីអតីតកាលដែលផ្លាស់ប្ដូរមិនបាន')}

### ឧទាហរណ៍

${examples([
  ['If Vuthy **had stopped** smoking, he **wouldn’t have died** so young.', 'ការពិត៖ គាត់មិនបានឈប់ ហើយគាត់បានស្លាប់'],
  ['If I **had studied** harder, I **would have passed** the exam.', 'ការពិត៖ មិនបានរៀនខ្លាំង ហើយធ្លាក់'],
  ['If it **hadn’t rained**, we **could have gone** to the beach.', ''],
])}
`,
  practice: [
    ['Make a sentence with **would rather … than**: (Sary / live with her mother / stay here alone)', '*Sary would rather live with her mother than stay here alone.*'],
    ['Complete (third conditional): *If he ___ (listen) to his wife, he ___ (not die) so young.*', '*If he **had listened** to his wife, he **wouldn’t have died** so young.*'],
    ['What is the real situation behind: *If I had known, I would have helped you.*?', '*I didn’t know, so I didn’t help you.*'],
    ['Give two reasons why it is difficult to stop smoking.', '*Cigarettes are addictive (nicotine), and smoking becomes a habit — people feel nervous without it.*'],
    ['Write two lines to persuade a friend to stop smoking.', 'ឧទាហរណ៍៖ *Smoking is ruining your health and wasting your money. If you stop now, you’ll breathe better and your family won’t breathe your smoke.*'],
  ],
  keyPoints: [
    'would rather + V + than + V (គ្មាន to) · prefer + V-ing + to + V-ing។',
    'Third conditional៖ If + had + V3, would (might/could) have + V3 — អតីតកាលមិនពិត។',
    'ការជក់បារី៖ ញៀននីកូទីន បណ្ដាលឱ្យមហារីក គាំងបេះដូង និងប៉ះពាល់អ្នកនៅជុំវិញ។',
    'give up = ឈប់ទម្លាប់ · persuade = បញ្ចុះបញ្ចូល។',
  ],
  questions: [
    mc('*I’d rather ___ at home than go out tonight.*', [['stay', true], ['to stay', false], ['staying', false], ['stayed', false]], 'would rather + V។'),
    mc('*If he hadn’t smoked so much, he ___ a heart attack.*', [['wouldn’t have had', true], ['won’t have', false], ['didn’t have', false], ['wouldn’t has', false]], 'third conditional៖ would have + V3។'),
    mc('*If I ___ about the party, I would have come.*', [['had known', true], ['knew', false], ['have known', false], ['would know', false]], 'If + had + V3។'),
    mc('What does *If she had taken the bus, she would have arrived on time* tell us?', [['She didn’t take the bus and she was late.', true], ['She took the bus and was on time.', false], ['She will take the bus tomorrow.', false], ['She always takes the bus.', false]], 'third conditional = ផ្ទុយពីការពិត។'),
    mc('Which sentence is correct?', [['He’d rather die than give up smoking.', true], ['He’d rather to die than give up smoking.', false], ['He’d rather dying than giving up smoking.', false], ['He’d rather die to give up smoking.', false]], 'would rather V than V។'),
    mc('Why was it hard for Vuthy to stop smoking?', [['He was addicted, and he felt nervous without cigarettes.', true], ['His wife wanted him to smoke.', false], ['Cigarettes were free.', false], ['The doctor told him to smoke.', false]], 'addicted + nervous។'),
    fillBlank('Complete: *Smoking is very hard to give ___ .* (one word)', ['up'], 'give up = ឈប់។'),
    fillBlank('Complete: *He was ___ to cigarettes, so he couldn’t stop.* (adjective)', ['addicted'], 'addicted to = ញៀន។'),
    trueFalse('The third conditional talks about real situations in the present.', false, 'វានិយាយពីអតីតកាលដែលមិនពិត។'),
    match('Match the beginning and the end.', [['If he had stopped smoking,', 'he would have lived longer.'], ['If I had woken up earlier,', 'I wouldn’t have missed the bus.'], ['If they had studied,', 'they would have passed the test.'], ['If it hadn’t rained,', 'we would have played football.']], 'third conditional។'),
  ],
});

const unit3 = lesson({
  title: 'Health Hazards (3): At the Clinic — Malaria and the Past Perfect Continuous',
  slug: 'eng-health-at-the-clinic',
  minutes: 45,
  source: 'Chapter 4, Unit 3 (pp. 25–26)',
  objectives: [
    'ពិពណ៌នាមូលហេតុ និងវិធីការពារជំងឺគ្រុនចាញ់ (malaria) ជាភាសាអង់គ្លេស។',
    'ប្រើ **past perfect continuous** និង **past perfect** ក្នុងការនិទានរឿង (had been staying, had found out…)។',
    'សរសេរកថាខណ្ឌខ្លីអំពីមណ្ឌលសុខភាពក្នុងតំបន់របស់ខ្លួន។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['clinic / health centre', 'n.', 'គ្លីនិក / មណ្ឌលសុខភាព', 'She took her baby to the government clinic.'],
  ['admire', 'v.', 'កោតសរសើរ', 'The nurse admired the beautiful baby.'],
  ['malaria', 'n.', 'ជំងឺគ្រុនចាញ់', 'Malaria is spread by mosquitoes.'],
  ['mosquito (pl. mosquitoes)', 'n.', 'មូស', 'Mosquitoes breed in still water.'],
  ['mosquito net', 'n.', 'មុង', 'Sleep under a mosquito net every night.'],
  ['breed', 'v.', 'បង្កាត់ពូជ / ពងកូន', 'Mosquitoes breed in dirty pools.'],
  ['get rid of', 'phr. v.', 'កម្ចាត់', 'They couldn’t get rid of the mosquitoes completely.'],
  ['afford', 'v.', 'មានលទ្ធភាព (ទិញ)', 'Some families can’t afford a net.'],
  ['parcel', 'n.', 'កញ្ចប់', 'She gave the nurse a parcel of nets.'],
])}

## ២. អាន៖ នៅមណ្ឌលសុខភាព

${reading('A visit to the village clinic (original text)', [
  'Dr Chan Sopheak **had been staying** with her cousin in Kratie for a week when they visited the village health centre together. The nurse there was delighted to see the cousin’s new baby.',
  '“One of the worst health hazards in this area is malaria,” the nurse explained. “Before I arrived, many people **had been dying** from it, because nobody **had explained** how it spreads. Now people know that mosquitoes carry malaria and that they breed in still, dirty water. So families keep the area around their houses clean and empty old pots and tyres.”',
  '“But we still can’t get rid of all the mosquitoes,” she added, “and not every family can afford a mosquito net.” Dr Sopheak smiled and gave her a large parcel. “Then you’d better have these — sixty treated nets for the village.”',
])}

${figure('malaria-prevention.svg', 'វដ្ដសាមញ្ញ៖ still dirty water → mosquitoes breed → a mosquito bites a sick person → the mosquito bites a healthy person → malaria spreads; ប្រអប់ពណ៌បៃតងចំនួនបី ដែលកាត់វដ្ដ៖ empty standing water / keep the area clean, sleep under a treated mosquito net, go to the health centre quickly if you have a fever', 'រូប៤.៤ ជំងឺគ្រុនចាញ់ឆ្លងយ៉ាងដូចម្ដេច និងកន្លែងដែលយើងអាចកាត់វដ្ដ')}

## ៣. វេយ្យាករណ៍៖ past perfect continuous ក្នុងរឿង

${forms([
  ['សកម្មភាពបន្តមួយរយៈ មុនព្រឹត្តិការណ៍មួយក្នុងអតីតកាល', 'S + had been + V-ing (+ for …) + when + S + V2', 'She had been staying there for a week when she visited the clinic.'],
  ['ស្ថានភាពមុនពេលមួយក្នុងអតីតកាល', 'Before + S + V2, S + had been + V-ing', 'Before the nurse arrived, many people had been dying from malaria.'],
  ['លទ្ធផលដែលបានសម្រេចរួច', 'S + had + V3', 'They had found out how to deal with it.'],
])}

### ឧទាហរណ៍៖ សរសេរប្រយោគពីតម្រុយ

${examples([
  ['(Sopheak / stay / cousin / week / visit / clinic) → *Sopheak **had been staying** with her cousin for a week when she visited the clinic.*', ''],
  ['(nurse / admire / baby / some time / when / Sopheak / introduce / cousin) → *The nurse **had been admiring** the baby for some time when Sopheak introduced her cousin.*', ''],
  ['(before / clinic / build / few people / use / mosquito nets) → *Before the clinic **was built**, few people **had been using** mosquito nets.*', ''],
])}

### ចំណុចសំខាន់៖ សរសេរអំពីមណ្ឌលសុខភាពក្នុងតំបន់អ្នក

នៅពេលសរសេរពីមណ្ឌលសុខភាព សួរខ្លួនឯងថា៖ *Is there a government clinic in your area? What is it like? What do you like and dislike about it? Why?* — ឆ្លើយជាកថាខណ្ឌ ៥–៦ ប្រយោគ។
`,
  practice: [
    ['Use the clues: *(nurse / work / village / three years / when / Sopheak / visit)*', '*The nurse had been working in the village for three years when Sopheak visited.*'],
    ['How does malaria spread?', '*Mosquitoes carry it from one person to another; they breed in still, dirty water.*'],
    ['Give three ways to prevent malaria.', '*Sleep under a mosquito net; keep the area around the house clean and empty standing water; go to the health centre quickly if you have a fever.*'],
    ['Why couldn’t all families protect themselves?', '*Because some families couldn’t afford a mosquito net.*'],
    ['Write 3–4 sentences about a clinic or health centre near you.', 'ឧទាហរណ៍៖ *There is a health centre about two kilometres from my house. It is small but clean, and the nurses are friendly. I don’t like waiting for a long time, but the medicine is cheap.*'],
  ],
  keyPoints: [
    'had been + V-ing … when + V2 — សកម្មភាពកំពុងបន្ត ហើយមានរឿងមួយទៀតកើតឡើង។',
    'malaria ឆ្លងតាមមូស; មូសពងកូនក្នុងទឹកនៅស្ងៀម។',
    'ការការពារ៖ មុងដែលមានថ្នាំ · សម្អាតបរិវេណ · ទៅពិនិត្យឆាប់ពេលក្ដៅខ្លួន។',
    'get rid of = កម្ចាត់ · afford = មានលទ្ធភាព · breed = ពងកូន។',
  ],
  questions: [
    mc('*She ___ with her cousin for a week when they visited the clinic.*', [['had been staying', true], ['has been staying', false], ['is staying', false], ['stays', false]], 'past perfect continuous + when + past simple។'),
    mc('*Before the nurse arrived, many people ___ from malaria.*', [['had been dying', true], ['have been dying', false], ['are dying', false], ['die', false]], 'ស្ថានភាពបន្តមុនពេលមួយក្នុងអតីតកាល។'),
    mc('What carries malaria from one person to another?', [['mosquitoes', true], ['dirty food', false], ['cold weather', false], ['flies', false]], 'មូសជាអ្នកចម្លងមេរោគ។'),
    mc('Where do mosquitoes breed?', [['in still, dirty water', true], ['in fast rivers only', false], ['in dry sand', false], ['in clean bottles of drinking water', false]], 'ទឹកនៅស្ងៀម។'),
    mc('*Some families can’t ___ a mosquito net.* (have enough money for)', [['afford', true], ['admire', false], ['breed', false], ['protect', false]], 'afford = មានលទ្ធភាពទិញ។'),
    mc('Which is NOT a good way to prevent malaria?', [['Keep old water in open pots near the house.', true], ['Sleep under a treated net.', false], ['Keep the area around the house clean.', false], ['See a health worker quickly if you have a fever.', false]], 'ទឹកក្នុងឆ្នាំងចំហ ជាកន្លែងមូសពងកូន។'),
    fillBlank('Complete: *They couldn’t get ___ of the mosquitoes completely.*', ['rid'], 'get rid of = កម្ចាត់។'),
    fillBlank('Complete with the past participle: *Nobody had ___ how malaria spreads.* (explain)', ['explained'], 'had + V3។'),
    trueFalse('Malaria is spread by dirty drinking water.', false, 'malaria ឆ្លងតាមការខាំរបស់មូស។'),
    match('Match the word with the meaning.', [['clinic', 'a small place where you see a doctor or nurse'], ['mosquito net', 'something you sleep under to stop insects'], ['breed', 'to produce young animals'], ['parcel', 'something wrapped up to be carried or sent']], 'ពាក្យថ្មី។'),
  ],
});

export const CHAPTER_04 = {
  title: 'Chapter 4: Health Hazards — គ្រោះថ្នាក់ដល់សុខភាព',
  description:
    'ការការពារទារកទើបកើត ការជក់បារី និងជំងឺគ្រុនចាញ់ · វេយ្យាករណ៍៖ had better, would rather … than, third conditional និង past perfect continuous។',
  lessons: [unit1, unit2, unit3],
};
