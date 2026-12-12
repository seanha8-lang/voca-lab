const LEARNING = {
  weights: { review: 0.4, level: 0.25, purpose: 0.2, topic: 0.15 },
  levels: { beginner: 4, inter: 7, advanced: 11 },
  purposes: {
    daily: ['daily', 'people', 'emotion', 'tense', 'e1', 'e6', 'e8', 'e11', 'e12'],
    travel: ['travel', 'prep', 'e1', 'e2', 'e5', 'e7', 'e9', 'e10'],
    work: ['biz', 'order', 'e3', 'e4', 'e5', 'e13', 'e14'],
    exam: ['adv', 'nuance', 'mistake', 'order', 'e3', 'e13'],
  },
  topics: {
    cafe: ['v105', 'v106', 'v107', 'v108', 'v109', 'v110', 'v111', 'v121', 'v122', 'e1', 'e9'],
    biz: ['biz', 'e3', 'e4', 'e14'],
    nuance: ['adv', 'mistake', 'nuance', 'e13'],
    grammar: ['g'],
    emergency: ['v117', 'v123', 'e8', 'e10'],
    interview: ['v32', 'v20', 'v35', 'v70', 'v87', 'v13'],
    media: ['v1', 'v39', 'v47', 'v49', 'v63', 'e6'],
    smalltalk: ['daily', 'people', 'emotion', 'e11', 'e12'],
  },
  // Number of questions reserved for review can rise as the queue grows.
  review: {
    baseShare: 0.4,
    excessWeight: 2 / 3, // share of the queue above the base allocation
    overduePerDay: 0.1, // fraction of the goal added per day of oldest lateness
    wrongWeight: 0.5,
    loadThreshold: 0.6, // projected work relative to one mature review cycle
    loadWeight: 0.5,
    olderShare: 0.3, // keep places for older rows even after many mistakes yesterday
    maxReviewOnlyDays: 3,
  },
  // Order for available fresh slots after the adaptive review allocation.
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
BY_ID.v45.alternatives = {
  'are out of':
    "We're out of milk는 지금 우유가 없는 상태를, We ran out of milk는 우유를 다 쓴 일을 강조해요. 이번에는 run out of를 써 볼까요?",
  'have no':
    'We have no milk는 지금 우유가 없다는 뜻이에요. 다 써 버린 일을 run out of로 표현해 보세요.',
  'used up the':
    'We used up the milk도 자연스러워요. 이번에는 남은 우유가 없다는 뜻을 run out of로 표현해 보세요.',
};
BY_ID.v45.mistakes = {
  'ran out': '뒤에 다 쓴 물건이 이어지면 of가 필요해요. ran out of milk라고 말해요.',
  'run out of': '다 써 버린 일을 과거형 ran out of나 현재완료 have run out of로 나타내요.',
  'has run out of': '주어가 We이므로 현재완료에는 have를 써요.',
};
BY_ID.v45.review = {
  ko: '휴대폰 배터리가 다 떨어졌어.',
  hl: '다 떨어졌어',
  en: 'My phone {} battery.',
  src: '외출 중 연락이 끊긴 이유',
  acceptedAnswers: ['has run out of'],
  alternatives: {
    'is out of':
      'My phone is out of battery는 현재 배터리가 없는 상태를 나타내요. 배터리가 다 닳은 일을 run out of로 말해 보세요.',
  },
  mistakes: {
    'ran out': '무엇이 다 떨어졌는지 말할 때는 of를 넣어 ran out of battery라고 해요.',
    'run out of': '배터리가 다 닳은 일을 과거형이나 현재완료로 표현해요.',
    'have run out of': 'My phone은 단수이므로 현재완료에는 has를 써요.',
  },
  cmp: [
    { w: 'ran out of', ok: true, d: '배터리 잔량을 다 써 버렸다는 뜻이에요.' },
    { w: 'ran off', ok: false, d: 'ran off는 여기서 배터리가 다 떨어진 뜻을 나타낼 수 없어요.' },
  ],
};
BY_ID.v45.acceptedAnswers = ['have run out of'];
BY_ID.v27.acceptedAnswers = ['summarise'];
BY_ID.v144.acceptedAnswers = ['sceptical'];
