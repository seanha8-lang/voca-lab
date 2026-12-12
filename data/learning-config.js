const LEARNING = {
  weights: { review: 0.4, level: 0.25, purpose: 0.2, topic: 0.15 },
  levels: { beginner: 4, inter: 7, advanced: 11 },
  purposes: {
    daily: ['daily', 'tense', 'e1', 'e6', 'e8', 'e11', 'e12'],
    travel: ['travel', 'prep', 'e1', 'e2', 'e5', 'e7', 'e9', 'e10'],
    work: ['biz', 'order', 'e3', 'e4', 'e5', 'e13', 'e14'],
    exam: ['adv', 'mistake', 'order', 'e3', 'e13'],
  },
  topics: {
    cafe: ['v105', 'v106', 'v107', 'v108', 'v109', 'v110', 'v111', 'v121', 'v122', 'e1', 'e9'],
    biz: ['biz', 'e3', 'e4', 'e14'],
    nuance: ['adv', 'mistake', 'e13'],
    grammar: ['g'],
    emergency: ['v117', 'v123', 'e8', 'e10'],
    interview: ['v32', 'v20', 'v35', 'v70', 'v87', 'v13'],
    media: ['v1', 'v39', 'v47', 'v49', 'v63', 'e6'],
    smalltalk: ['daily', 'e11', 'e12'],
  },
  // Review spaces come first. Distribute the remaining slots across the three formats.
  mix: { 5: 'vge', 10: 'vgvgev', 20: 'vgvgevvgvgev' },
};
const BANKS = { v: VOCAB, g: GRAMMAR, e: EXPR };
const BY_ID = Object.fromEntries(
  Object.values(BANKS)
    .flat()
    .map((q) => [q.id, q])
);
BY_ID.v1.situation = '과제 분량을 이야기할 때';
BY_ID.v45.expression = 'run out of';
BY_ID.v45.review = {
  ko: '휴대폰 배터리가 다 떨어졌어.',
  hl: '다 떨어졌어',
  en: 'My phone {} battery.',
  src: '외출 중 연락이 끊긴 이유',
  acceptedAnswers: ['has run out of'],
};
BY_ID.v45.acceptedAnswers = ['have run out of'];
BY_ID.v27.acceptedAnswers = ['summarise'];
BY_ID.v144.acceptedAnswers = ['sceptical'];
