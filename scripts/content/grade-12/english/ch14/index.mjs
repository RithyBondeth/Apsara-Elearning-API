// Chapter 14 — Human Rights (textbook pp. 81–86)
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

const SOURCE = 'Chapter 14 (pp. 81–86); the online copy ends at Chapter 12, so this is an original lesson on the chapter title';

const unit1 = lesson({
  title: 'Human Rights (1): The Universal Declaration — must, have to, be allowed to',
  slug: 'eng-rights-universal-declaration',
  minutes: 45,
  source: SOURCE,
  objectives: [
    'ពន្យល់ពីសេចក្ដីប្រកាសជាសកលស្ដីពីសិទ្ធិមនុស្ស (UDHR ឆ្នាំ 1948) ជាភាសាអង់គ្លេស។',
    'ប្រើ **must / have to / mustn’t / don’t have to / be allowed to** ដើម្បីនិយាយពីកាតព្វកិច្ច និងការអនុញ្ញាត។',
    'ភ្ជាប់សិទ្ធិ (rights) ជាមួយការទទួលខុសត្រូវ (responsibilities)។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['right', 'n.', 'សិទ្ធិ', 'Everyone has the right to education.'],
  ['declaration', 'n.', 'សេចក្ដីប្រកាស', 'The Declaration was adopted in 1948.'],
  ['adopt', 'v.', 'អនុម័ត', 'The United Nations adopted the Declaration.'],
  ['dignity', 'n.', 'សេចក្ដីថ្លៃថ្នូរ', 'All people are equal in dignity.'],
  ['discrimination', 'n.', 'ការរើសអើង', 'Discrimination because of race or religion is wrong.'],
  ['torture', 'n./v.', 'ការធ្វើទារុណកម្ម', 'No one shall be subjected to torture.'],
  ['freedom of expression', 'n.', 'សេរីភាពក្នុងការបញ្ចេញមតិ', 'Freedom of expression is a basic right.'],
  ['responsibility', 'n.', 'ការទទួលខុសត្រូវ', 'Rights come with responsibilities.'],
])}

## ២. អាន៖ សេចក្ដីប្រកាសដែលផ្លាស់ប្ដូរពិភពលោក

${reading('A promise to every person (original text)', [
  'After the terrible suffering of the Second World War, the countries of the new United Nations wanted to make sure that such things never happened again. On **10 December 1948**, in Paris, the UN General Assembly adopted the **Universal Declaration of Human Rights** (UDHR). That is why 10 December is celebrated every year as **Human Rights Day**.',
  'The Declaration has **30 articles**. Its first article says that all human beings are born free and equal in dignity and rights. Other articles say that everyone has the right to life, liberty and safety; that no one may be kept as a slave or tortured; that everyone is equal before the law; and that everyone has the right to work, to rest, to education and to take part in the government of their country.',
  'The Declaration is not a law by itself, but it has inspired many laws and constitutions. Cambodia’s 1993 Constitution (Article 31) says that the Kingdom recognises and respects human rights as stated in the UN Charter and the Universal Declaration. Rights also bring responsibilities: if I have the right to express my opinion, I **must** respect other people’s right to disagree.',
])}

${figure('udhr-rights-groups.svg', 'ក្រាហ្វិករាងរង្វង់កណ្ដាល "UDHR — 10 Dec 1948 — 30 articles" ជុំវិញដោយប្រអប់បួន៖ CIVIL (life, no slavery, no torture, fair trial); POLITICAL (vote, free expression, peaceful assembly); ECONOMIC (work, fair pay, rest); SOCIAL & CULTURAL (education, health care, culture); រូបតំណាងតូចៗសម្រាប់នីមួយៗ', 'រូប១៤.១ ក្រុមសិទ្ធិនៅក្នុងសេចក្ដីប្រកាសជាសកល')}

## ៣. វេយ្យាករណ៍៖ កាតព្វកិច្ច និងការអនុញ្ញាត

${forms([
  ['កាតព្វកិច្ចខ្លាំង (ច្បាប់/អ្នកនិយាយ)', 'must + V', 'Governments must protect people’s rights.'],
  ['កាតព្វកិច្ចពីខាងក្រៅ', 'have to / has to + V', 'Children have to go to school.'],
  ['ហាមឃាត់', 'mustn’t + V', 'You mustn’t treat people differently because of their religion.'],
  ['មិនចាំបាច់', 'don’t / doesn’t have to + V', 'You don’t have to agree with me.'],
  ['ការអនុញ្ញាត', 'be (not) allowed to + V', 'Everyone is allowed to join a peaceful meeting.'],
])}

${figure('obligation-modals.svg', 'ស្កេលពណ៌ពីបៃតងទៅក្រហម៖ "don’t have to" (not necessary — ✓ optional) · "be allowed to" (permitted) · "have to / must" (necessary) · "mustn’t" (forbidden — ✗); សញ្ញាចរាចរណ៍តំណាងនីមួយៗ៖ រង្វង់បៃតង, ព្រួញខៀវ, រង្វង់ក្រហមមានឆ្នូត', 'រូប១៤.២ ពី "មិនចាំបាច់" ដល់ "ហាមឃាត់"')}

### កំហុស៖ mustn’t ≠ don’t have to

- *You **mustn’t** copy in the exam.* = ហាមឃាត់។
- *You **don’t have to** wear a tie.* = មិនចាំបាច់ ប៉ុន្តែអាចធ្វើបាន។

### ឧទាហរណ៍

${examples([
  ['Nobody **is allowed to** keep another person as a slave.', 'គ្មាននរណាម្នាក់ត្រូវបានអនុញ្ញាតឱ្យទុកអ្នកដទៃជាទាសករឡើយ។'],
  ['The police **must** treat everyone equally.', 'ប៉ូលិសត្រូវតែប្រព្រឹត្តចំពោះមនុស្សគ្រប់គ្នាដោយស្មើភាព។'],
  ['In the past, people in many countries **had to** work without pay.', 'កាលពីមុន មនុស្សនៅប្រទេសជាច្រើនត្រូវធ្វើការដោយគ្មានប្រាក់ឈ្នួល។'],
])}
`,
  practice: [
    ['When was the UDHR adopted, and where?', '*On 10 December 1948, in Paris, by the UN General Assembly.*'],
    ['How many articles does it have?', '*Thirty.*'],
    ['Choose *mustn’t* or *don’t have to*: *You ___ discriminate against people with disabilities.*', '*mustn’t*'],
    ['Choose *mustn’t* or *don’t have to*: *You ___ share your opinion if you don’t want to.*', '*don’t have to*'],
    ['Write one right and the responsibility that goes with it.', 'ឧ. *I have the right to education, so I have a responsibility to study and respect my teachers.*'],
  ],
  keyPoints: [
    'UDHR៖ 10 December 1948, Paris, 30 articles · 10 Dec = Human Rights Day។',
    'must / have to = ត្រូវតែ · mustn’t = ហាម · don’t have to = មិនចាំបាច់ · be allowed to = ត្រូវបានអនុញ្ញាត។',
    'Constitution 1993, Article 31 ទទួលស្គាល់ UDHR។',
    'សិទ្ធិ (rights) តែងមកជាមួយការទទួលខុសត្រូវ (responsibilities)។',
  ],
  questions: [
    mc('When was the Universal Declaration of Human Rights adopted?', [['10 December 1948', true], ['24 October 1945', false], ['20 November 1989', false], ['9 November 1953', false]], '10 Dec 1948។'),
    mc('How many articles does the UDHR have?', [['30', true], ['10', false], ['54', false], ['100', false]], '30 articles។'),
    mc('*You ___ copy in the exam — it’s forbidden.*', [['mustn’t', true], ['don’t have to', false], ['are allowed to', false], ['have to', false]], 'forbidden → mustn’t។'),
    mc('*You ___ wear a uniform on Saturday, but you can if you want.*', [['don’t have to', true], ['mustn’t', false], ['must', false], ['aren’t allowed', false]], 'not necessary។'),
    mc('*Everyone ___ to join a peaceful meeting.*', [['is allowed', true], ['allows', false], ['must allowed', false], ['has allowed', false]], 'be allowed to។'),
    mc('Which right is a SOCIAL right?', [['the right to education', true], ['the right to vote', false], ['the right to a fair trial', false], ['freedom from torture', false]], 'education = social/cultural។'),
    fillBlank('Complete: *All human beings are born free and equal in ___ and rights.*', ['dignity'], 'Article 1។'),
    fillBlank('Complete (one word): *Treating people unfairly because of their race is called ___.*', ['discrimination'], 'discrimination។'),
    trueFalse('Cambodia’s 1993 Constitution recognises the Universal Declaration of Human Rights.', true, 'Article 31។'),
    match('Match the modal with its meaning.', [['must', 'it is necessary'], ['mustn’t', 'it is forbidden'], ['don’t have to', 'it is not necessary'], ['be allowed to', 'it is permitted']], 'modals។'),
  ],
});

const unit2 = lesson({
  title: 'Human Rights (2): The Rights of the Child — Passive with Modals',
  slug: 'eng-rights-of-the-child',
  minutes: 45,
  source: SOURCE,
  objectives: [
    'និយាយពីអនុសញ្ញាស្ដីពីសិទ្ធិកុមារ (CRC ឆ្នាំ 1989) និងគោលការណ៍សំខាន់ៗ។',
    'ប្រើ **passive ជាមួយ modal**៖ *must be protected, should be given, can’t be forced*។',
    'សរសេរកថាខណ្ឌខ្លីស្ដីពីសិទ្ធិកុមារនៅកម្ពុជា។',
  ],
  body: `
## ១. ពាក្យថ្មី (Vocabulary)

${vocab([
  ['convention', 'n.', 'អនុសញ្ញា', 'The Convention on the Rights of the Child was adopted in 1989.'],
  ['ratify', 'v.', 'ផ្ដល់សច្ចាប័ន', 'Cambodia ratified the Convention in 1992.'],
  ['exploit / exploitation', 'v./n.', 'កេងប្រវ័ញ្ច / ការកេងប្រវ័ញ្ច', 'Children must not be exploited at work.'],
  ['abuse', 'n./v.', 'ការរំលោភបំពាន', 'Children must be protected from abuse.'],
  ['best interests', 'n.', 'ផលប្រយោជន៍ឧត្តម', 'Decisions should be made in the best interests of the child.'],
  ['under-18', 'n./adj.', 'អាយុក្រោម ១៨ ឆ្នាំ', 'A child is anyone under 18.'],
  ['birth registration', 'n.', 'ការចុះសំបុត្រកំណើត', 'Every child should be given birth registration.'],
  ['child labour', 'n.', 'ពលកម្មកុមារ', 'Dangerous child labour is illegal.'],
])}

## ២. អាន៖ សិទ្ធិសម្រាប់កុមារគ្រប់រូប

${reading('Rights for every child (original text)', [
  'Children need special protection because they cannot always speak or act for themselves. On **20 November 1989**, the UN General Assembly adopted the **Convention on the Rights of the Child** (CRC). It says that a child is anyone under the age of 18, and it has been signed by almost every country in the world. Cambodia **ratified** it in **1992**.',
  'The Convention is based on four main ideas. First, every child **must be treated** equally, without discrimination. Second, in every decision about a child, the child’s **best interests** must come first. Third, every child has the right to life, survival and development. Fourth, children’s views **should be listened to** when decisions are made about them.',
  'This means that children **should be given** a name and a birth certificate, **must be protected** from abuse and dangerous work, and **should be allowed** to go to school and to play. They **can’t be forced** to fight in wars. 20 November is now celebrated around the world as **World Children’s Day**.',
])}

${figure('crc-four-principles.svg', 'រូបផ្ទះមួយ៖ ដំបូលសរសេរ "Convention on the Rights of the Child — 20 Nov 1989"; សសរបួន៖ (1) non-discrimination, (2) best interests of the child, (3) life, survival & development, (4) respect for the child’s views; គ្រឹះផ្ទះ "every person under 18"; រូបកុមារតូចៗនៅក្នុងផ្ទះ', 'រូប១៤.៣ គោលការណ៍គ្រឹះបួននៃអនុសញ្ញាសិទ្ធិកុមារ')}

## ៣. វេយ្យាករណ៍៖ Passive ជាមួយ Modal

${forms([
  ['កាតព្វកិច្ច', 'must + be + V3', 'Children must be protected from abuse.'],
  ['ដំបូន្មាន', 'should + be + V3', 'Children’s views should be listened to.'],
  ['មិនអាច/មិនត្រូវ', 'can’t / mustn’t + be + V3', 'Children can’t be forced to fight.'],
  ['លទ្ធភាព', 'can + be + V3', 'Child labour can be reduced through education.'],
])}

### ឧទាហរណ៍៖ Active → Passive

${examples([
  ['Active: *Parents should register every baby.* → Passive: *Every baby **should be registered**.*', 'ទារកគ្រប់រូបគួរតែត្រូវបានចុះសំបុត្រកំណើត។'],
  ['Active: *Factories must not employ young children.* → Passive: *Young children **must not be employed** in factories.*', 'កុមារតូចៗមិនត្រូវបានជួលឱ្យធ្វើការនៅរោងចក្រឡើយ។'],
  ['Active: *Schools can teach children their rights.* → Passive: *Children **can be taught** their rights.*', 'កុមារអាចត្រូវបានបង្រៀនពីសិទ្ធិរបស់ខ្លួន។'],
])}

${table(
  ['UDHR', 'CRC'],
  [
    ['10 December 1948', '20 November 1989'],
    ['for every human being', 'for every person under 18'],
    ['a declaration (not a treaty)', 'a convention (a treaty that countries ratify)'],
    ['Human Rights Day', 'World Children’s Day'],
  ],
)}
`,
  practice: [
    ['Make passive: *We must protect children from violence.*', '*Children must be protected from violence.*'],
    ['Make passive: *Adults should listen to children’s opinions.*', '*Children’s opinions should be listened to.*'],
    ['When did Cambodia ratify the CRC?', '*In 1992.*'],
    ['Name two of the four main principles of the CRC.', '*Non-discrimination; the best interests of the child; life, survival and development; respect for the child’s views.* (any two)'],
    ['Write one sentence about a children’s right that is important in your village or town.', 'ឧ. *Every child should be allowed to finish secondary school.*'],
  ],
  keyPoints: [
    'CRC៖ 20 November 1989 · child = under 18 · Cambodia ratified 1992។',
    'គោលការណ៍ ៤៖ non-discrimination · best interests · life & development · views of the child។',
    'modal + be + V3៖ must be protected · should be given · can’t be forced។',
    'ratify · exploit · abuse · birth registration · child labour។',
  ],
  questions: [
    mc('When was the Convention on the Rights of the Child adopted?', [['20 November 1989', true], ['10 December 1948', false], ['1 June 1992', false], ['20 November 2000', false]], 'CRC 1989។'),
    mc('According to the CRC, a child is anyone under the age of …', [['18', true], ['12', false], ['15', false], ['21', false]], 'under 18។'),
    mc('*Children must ___ from abuse.*', [['be protected', true], ['protect', false], ['protected', false], ['be protecting', false]], 'must + be + V3។'),
    mc('*Children’s views should ___ to.*', [['be listened', true], ['listen', false], ['be listen', false], ['listened', false]], 'should be + V3 (+ to)។'),
    mc('Which is one of the four main principles of the CRC?', [['the best interests of the child', true], ['children must work to help the economy', false], ['only boys may go to school', false], ['children have no opinions', false]], 'best interests។'),
    mc('What does *ratify* mean?', [['to officially agree to a treaty so that it applies to your country', true], ['to break a law', false], ['to write a story', false], ['to vote for a president', false]], 'ratify = ផ្ដល់សច្ចាប័ន។'),
    fillBlank('Make passive (three words): *They can’t force children to fight.* → *Children ___ ___ ___ to fight.*', ['can’t be forced', "can't be forced", 'cannot be forced'], 'can’t + be + V3។'),
    fillBlank('Complete (year): *Cambodia ratified the CRC in ___.*', ['1992'], '1992។'),
    trueFalse('The CRC says that dangerous work is acceptable for children if the family is poor.', false, 'Children must be protected from dangerous work។'),
    match('Match the document with the fact.', [['UDHR', '10 December 1948'], ['CRC', '20 November 1989'], ['Cambodian Constitution', '1993'], ['World Children’s Day', '20 November']], 'dates។'),
  ],
});

export const CHAPTER_14 = {
  title: 'Chapter 14: Human Rights — សិទ្ធិមនុស្ស',
  description:
    'សេចក្ដីប្រកាសជាសកលស្ដីពីសិទ្ធិមនុស្ស (1948) និងអនុសញ្ញាសិទ្ធិកុមារ (1989) · វេយ្យាករណ៍៖ must / have to / mustn’t / don’t have to / be allowed to និង passive ជាមួយ modal។',
  lessons: [unit1, unit2],
};
