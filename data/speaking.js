/* ---------------- 7초 영어 말하기 ---------------- */
var SPEAK = [
  {
    id: 's01',
    w: 'swamped',
    sit: '친구가 “요즘 어때?” 하고 물었을 때',
    ko: '나는 요즘 일이 너무 많아서 정신이 없어.',
    lit: "I'm very busy these days.",
    native: "I've been swamped lately.",
    alts: ["I've been slammed lately.", "I've been really busy lately."],
    keys: [
      ['swamped', '일에 파묻힌'],
      ['lately', '요즘'],
    ],
    nuance:
      'busy는 그냥 ‘바쁘다’지만, swamped는 일에 파묻혀 숨 쉴 틈이 없다는 느낌까지 담아요. 최근 상황이면 lately를 꼭 붙입니다.',
  },
  {
    id: 's02',
    w: 'free',
    sit: '주말 약속을 잡으려고 할 때',
    ko: '이번 주말에 시간 있어?',
    lit: 'Do you have time in this weekend?',
    native: 'Are you free this weekend?',
    alts: ['Are you around this weekend?', 'Do you have any time this weekend?'],
    keys: [
      ['free', '시간이 되는'],
      ['weekend', '주말'],
    ],
    nuance:
      'have time도 틀린 말은 아니지만, 약속을 잡을 때 원어민은 free나 around를 훨씬 자주 써요. in this weekend가 아니라 this weekend입니다.',
  },
  {
    id: 's03',
    w: 'treat',
    sit: '식당에서 친구와 계산할 때',
    ko: '오늘은 내가 살게.',
    lit: 'I will buy today.',
    native: "It's on me today.",
    alts: ['Let me get this one.', "This one's my treat."],
    keys: [
      ['on me', '내가 낼게'],
      ['treat', '한턱'],
    ],
    nuance:
      'buy는 물건을 사는 느낌이라 밥값에는 어색해요. 계산은 It’s on me / Let me get this / It’s my treat로 말합니다.',
  },
  {
    id: 's04',
    w: 'handle',
    sit: '상사가 급한 일을 부탁했을 때',
    ko: '네, 제가 처리할게요.',
    lit: 'Yes, I will process it.',
    native: "Sure, I'll take care of it.",
    alts: ["I'll handle it.", "I'll take care of that."],
    keys: [
      ['take care of', '처리하다'],
      ['handle', '맡아 하다'],
    ],
    nuance:
      'process는 공장이나 시스템이 절차를 처리한다는 느낌이에요. 사람이 일을 맡을 때는 take care of나 handle을 씁니다.',
  },
  {
    id: 's05',
    w: 'second',
    sit: '친구가 급하게 재촉할 때',
    ko: '조금만 기다려 줘.',
    lit: 'Please wait a little.',
    native: 'Hang on a sec.',
    alts: ['Give me a second.', 'Just a moment.'],
    keys: [
      ['hang on', '잠깐 기다려'],
      ['sec', '잠깐'],
    ],
    nuance:
      'wait a little은 번역투예요. 입에 붙는 건 Hang on a sec / Give me a second입니다. 친한 사이일수록 짧게 말해요.',
  },
  {
    id: 's06',
    w: 'off work',
    sit: '퇴근하고 집에 들어와서',
    ko: '나 방금 퇴근했어.',
    lit: 'I finished work just now.',
    native: 'I just got off work.',
    alts: ['I just got out of work.', 'I just finished work.'],
    keys: [
      ['got off', '퇴근했다'],
      ['just', '방금'],
    ],
    nuance:
      'get off work가 ‘퇴근하다’의 기본 표현이에요. finished work는 일을 끝냈다는 뜻이라 야근 중 잠깐 끝낸 느낌도 됩니다.',
  },
  {
    id: 's07',
    w: 'turn on',
    sit: '새 기기가 켜지지 않아서',
    ko: '이거 어떻게 켜는 거야?',
    lit: 'How do I turn on this?',
    native: 'How do I turn this on?',
    alts: ['How does this turn on?', 'Where do I turn this on?'],
    keys: [
      ['turn on', '켜다'],
      ['how', '어떻게'],
    ],
    nuance:
      '전화나 컴퓨터처럼 작은 물건은 turn this on처럼 목적어를 사이에 넣어요. turn on this라고 하면 어색하게 들립니다.',
  },
  {
    id: 's08',
    w: 'beat',
    sit: '친구가 저녁 약속을 잡자고 할 때',
    ko: '나 오늘 너무 피곤해서 그냥 집에 있을래.',
    lit: "I'm a little tired so I will just stay at home.",
    native: "I'm beat, so I'm just gonna stay in tonight.",
    alts: ["I'm wiped out, so I'm staying in tonight.", "I'm too tired, so I'll just stay home tonight."],
    keys: [
      ['beat', '녹초가 된'],
      ['stay in', '집에 있다'],
    ],
    nuance:
      'tired는 ‘피곤하다’의 기본형, beat는 말 그대로 녹초가 된 느낌이에요. stay in은 밖에 안 나가고 집에 있는다는 뜻입니다.',
  },
  {
    id: 's09',
    w: 'steep',
    sit: '가격표를 보고 친구에게',
    ko: '이거 좀 비싸지 않아?',
    lit: "Isn't this a little expensive?",
    native: "That's a bit steep, isn't it?",
    alts: ["That's a bit pricey, isn't it?", "That's kind of expensive."],
    keys: [
      ['steep', '가격이 센'],
      ['a bit', '조금'],
    ],
    nuance:
      'expensive는 사실을 딱 말하는 느낌이고, steep은 ‘가격이 세다’는 놀라움이 담겨요. pricey는 가볍게 ‘좀 비싸다’입니다.',
  },
  {
    id: 's10',
    w: 'good',
    sit: '친구가 어제 본 영화를 물을 때',
    ko: '그 영화 진짜 좋았어.',
    lit: 'That movie was really fun.',
    native: 'That movie was really good.',
    alts: ['That movie was so good.', 'I really liked that movie.'],
    keys: [
      ['good', '좋은'],
      ['really', '정말'],
    ],
    nuance:
      'fun은 ‘재미있다’는 뜻이라 코미디에는 맞지만, 감동이나 완성도까지 좋았다면 good이 자연스러워요.',
  },
  {
    id: 's11',
    w: 'spot',
    sit: '낯선 동네에서 길을 물을 때',
    ko: '저기요, 이 근처에 맛집 있어요?',
    lit: 'Excuse me, is there a delicious restaurant near here?',
    native: 'Excuse me, know any good spots around here?',
    alts: ['Excuse me, any good places to eat around here?', 'Is there a good restaurant near here?'],
    keys: [
      ['good spots', '맛집'],
      ['around here', '이 근처'],
    ],
    nuance:
      'delicious restaurant는 뜻은 통하지만 원어민은 good spots / good places to eat처럼 훨씬 가볍게 물어요.',
  },
  {
    id: 's12',
    w: 'first time',
    sit: '새로운 일을 시작하며',
    ko: '저는 이 일이 처음이에요.',
    lit: 'This is my first time to do this work.',
    native: 'This is my first time doing this.',
    alts: ["It's my first time doing this.", "I've never done this before."],
    keys: [
      ['first time', '처음'],
      ['doing', '하는 것'],
    ],
    nuance:
      'first time 뒤에는 to do가 아니라 -ing가 와요. 일 자체가 처음이면 I’ve never done this before가 더 자연스럽습니다.',
  },
  {
    id: 's13',
    w: 'reply',
    sit: '친구에게 늦게 답장하며',
    ko: '미안, 답장이 늦었어.',
    lit: 'Sorry, my reply was late.',
    native: 'Sorry for the late reply.',
    alts: ["Sorry I didn't get back to you sooner.", 'Sorry for replying so late.'],
    keys: [
      ['late reply', '늦은 답장'],
      ['sorry', '미안'],
    ],
    nuance:
      '메일이나 문자에서는 Sorry for the late reply가 정석이에요. get back to you는 ‘다시 연락하다’라는 뜻입니다.',
  },
  {
    id: 's14',
    w: 'look',
    sit: '동료에게 서류를 보여 주며',
    ko: '이거 한번 봐 줄 수 있어?',
    lit: 'Can you see this once?',
    native: 'Can you take a look at this?',
    alts: ['Could you have a look at this?', 'Can you check this out?'],
    keys: [
      ['take a look', '한번 보다'],
      ['check', '확인하다'],
    ],
    nuance:
      'see는 눈에 들어오는 것, take a look은 일부러 살펴봐 달라는 부탁이에요. once를 붙이지 않아도 ‘한번’의 뜻이 살아요.',
  },
  {
    id: 's15',
    w: 'slow down',
    sit: '전화로 영어가 너무 빨리 들릴 때',
    ko: '조금 더 천천히 말해 줄래?',
    lit: 'Please speak more slowly a little.',
    native: 'Could you slow down a bit?',
    alts: ['Could you speak a little slower?', 'Can you slow down a little?'],
    keys: [
      ['slow down', '천천히 하다'],
      ['a bit', '조금'],
    ],
    nuance:
      'slow down은 말하는 속도를 늦춰 달라는 가장 흔한 표현이에요. more slowly와 a little을 겹쳐 쓰면 어색합니다.',
  },
  {
    id: 's16',
    w: 'check',
    sit: '회의에서 바로 답하기 어려울 때',
    ko: '그건 제가 확인하고 알려 드릴게요.',
    lit: 'I will confirm it and let you know.',
    native: 'Let me check and get back to you.',
    alts: ["I'll check and get back to you.", 'Let me look into it and let you know.'],
    keys: [
      ['check', '확인하다'],
      ['get back to', '다시 알려 주다'],
    ],
    nuance:
      'confirm은 확정한다는 뉘앙스가 강해요. 아직 모르는 걸 확인할 때는 check, 다시 연락은 get back to you입니다.',
  },
  {
    id: 's17',
    w: 'big deal',
    sit: '친구가 사소한 일을 크게 말할 때',
    ko: '너무 과장하지 마.',
    lit: "Don't exaggerate too much.",
    native: "Don't make a big deal out of it.",
    alts: ["Don't blow it out of proportion.", "It's not a big deal."],
    keys: [['big deal', '큰일']],
    nuance:
      'exaggerate는 ‘과장해서 말하다’는 사전적 표현이에요. 일상에서는 make a big deal out of it이 훨씬 자연스럽습니다.',
  },
  {
    id: 's18',
    w: 'stuffed',
    sit: '식사 후 친구가 더 먹자고 할 때',
    ko: '나 너무 배불러.',
    lit: "I'm too full.",
    native: "I'm stuffed.",
    alts: ["I'm so full I can't eat another bite.", "I couldn't eat another bite."],
    keys: [['stuffed', '배부른']],
    nuance:
      'full도 맞지만 stuffed는 ‘배가 터질 듯 부르다’는 느낌까지 살아요. 격식 있는 자리에서는 I’m full이 더 무난합니다.',
  },
  {
    id: 's19',
    w: 'serious',
    sit: '믿기 힘든 소식을 들었을 때',
    ko: '이거 실화야?',
    lit: 'Is this a true story?',
    native: 'Are you serious?',
    alts: ['No way!', 'Are you for real?'],
    keys: [
      ['serious', '진심인'],
      ['real', '진짜'],
    ],
    nuance:
      'true story는 실제 사건 이야기라는 뜻이라 지금 상황에는 안 맞아요. 놀랐을 때는 Are you serious? / No way!가 바로 나옵니다.',
  },
  {
    id: 's20',
    w: 'spacing',
    sit: '대화 도중에 멍하니 있었을 때',
    ko: '나 지금 딴생각하고 있었어.',
    lit: 'I was thinking other thoughts.',
    native: 'I was spacing out.',
    alts: ['I was zoned out.', 'I kind of blanked out.'],
    keys: [
      ['spacing out', '딴생각하다'],
      ['zoned out', '멍때리다'],
    ],
    nuance: 'spacing out과 zoning out은 둘 다 ‘멍때리다’예요. 다른 생각을 했다고 직역하면 어색합니다.',
  },
  {
    id: 's21',
    w: 'between',
    sit: '친구에게 비밀을 말하며',
    ko: '이건 우리끼리만 아는 거야.',
    lit: 'This is only us knowing.',
    native: 'Keep this between us.',
    alts: ['This stays between us.', "Don't tell anyone about this."],
    keys: [
      ['keep', '유지하다'],
      ['between us', '우리끼리'],
    ],
    nuance:
      '‘우리끼리’는 between us로 굳어졌어요. keep이 없으면 문장이 되지 않습니다. Don’t tell anyone도 자연스러워요.',
  },
  {
    id: 's22',
    w: 'either',
    sit: '둘 중 하나를 골라 달라고 할 때',
    ko: '둘 다 괜찮아.',
    lit: 'Both are okay.',
    native: 'Either way works for me.',
    alts: ['Either one is fine with me.', "I'm easy."],
    keys: [
      ['either way', '어느 쪽이든'],
      ['works for me', '나한테 괜찮다'],
    ],
    nuance:
      'both are okay는 ‘둘 다 좋다’는 뜻이라 선택을 맡기는 느낌이 약해요. Either way works for me가 딱 ‘아무거나 괜찮아’입니다.',
  },
  {
    id: 's23',
    w: 'way',
    sit: '친구가 어디쯤이냐고 물을 때',
    ko: '나 지금 이동 중이야.',
    lit: "I'm moving now.",
    native: "I'm on my way.",
    alts: ["I'm heading over now.", "I'm almost there."],
    keys: [
      ['on my way', '가는 중'],
      ['heading', '향하는'],
    ],
    nuance:
      'moving은 이사를 가거나 몸을 움직인다는 뜻이에요. 오고 있다는 말은 I’m on my way 하나면 충분합니다.',
  },
  {
    id: 's24',
    w: 'while',
    sit: '오랜만에 만난 친구에게',
    ko: '진짜 오랜만이다!',
    lit: 'It is really a long time no see.',
    native: "It's been a while!",
    alts: ["It's been forever!", 'Long time no see!'],
    keys: [
      ['been a while', '오랜만'],
      ['forever', '정말 오래'],
    ],
    nuance: 'long time no see는 실제 회화에서도 쓰지만, 가장 자연스러운 건 It’s been a while!입니다.',
  },
  {
    id: 's25',
    w: 'another',
    sit: '옷가게에서',
    ko: '이거 다른 색 있어요?',
    lit: 'Is there other color?',
    native: 'Do you have this in another color?',
    alts: ['Does this come in another color?', 'Do you have this in a different color?'],
    keys: [
      ['another color', '다른 색'],
      ['in', '~로'],
    ],
    nuance: '색이나 사이즈를 물을 때는 Do you have this in ~? 틀을 통째로 외워 두면 바로 나옵니다.',
  },
  {
    id: 's26',
    w: 'get',
    sit: '카페에서 주문할 때',
    ko: '아이스 아메리카노 하나 주세요.',
    lit: 'Give me one iced Americano.',
    native: 'Could I get an iced Americano, please?',
    alts: ['I’d like an iced Americano, please.', 'Can I get one iced Americano?'],
    keys: [
      ['could i get', '주세요'],
      ['iced', '아이스'],
    ],
    nuance: 'Give me는 명령처럼 들려요. 주문할 때는 Could I get / I’d like가 기본 공식입니다.',
  },
  {
    id: 's27',
    w: 'book',
    sit: '식당에 전화로 예약할 때',
    ko: '7시로 예약할 수 있을까요?',
    lit: 'Can I reserve at 7?',
    native: 'Could I book a table for seven?',
    alts: ['Can I make a reservation for seven?', 'I’d like a table for seven, please.'],
    keys: [
      ['book a table', '자리를 예약하다'],
      ['for seven', '7시로'],
    ],
    nuance: '식당 예약은 book a table이 자연스러워요. 시간 앞에는 at이 아니라 for를 씁니다.',
  },
  {
    id: 's28',
    w: 'hold',
    sit: '호텔 체크아웃 후 짐을 맡기며',
    ko: '짐을 좀 맡아 주실 수 있어요?',
    lit: 'Can you take my luggage?',
    native: 'Could you hold my bags for me?',
    alts: ['Can I leave my bags here?', 'Could you keep my luggage for me?'],
    keys: [
      ['hold', '맡아 두다'],
      ['bags', '짐'],
    ],
    nuance:
      'take my luggage는 가져간다는 뜻이 돼요. 잠깐 맡아 달라는 건 hold / keep / leave my bags입니다.',
  },
  {
    id: 's29',
    w: 'headache',
    sit: '몸이 안 좋아서 병원에 갔을 때',
    ko: '머리가 좀 아파요.',
    lit: 'My head hurts a little.',
    native: 'I have a bit of a headache.',
    alts: ['I’ve got a bit of a headache.', 'My head is killing me.'],
    keys: [
      ['headache', '두통'],
      ['a bit of', '약간의'],
    ],
    nuance:
      'My head hurts도 틀리지 않지만, 증상을 말할 때는 I have a headache가 병원에서 가장 자연스럽습니다.',
  },
  {
    id: 's30',
    w: 'appreciate',
    sit: '도움을 받고 고마울 때',
    ko: '정말 도움 많이 됐어요.',
    lit: 'It was really a lot of help.',
    native: 'That really helped, thanks.',
    alts: ['I really appreciate it.', 'Thanks, that was a big help.'],
    keys: [
      ['appreciate', '고마워하다'],
      ['helped', '도움이 됐다'],
    ],
    nuance:
      'a lot of help는 직역투예요. 가볍게는 That helped / Thanks, 무게 있게는 I appreciate it을 씁니다.',
  },
  {
    id: 's31',
    w: 'stress',
    sit: '친구가 시험 걱정을 할 때',
    ko: '너무 스트레스 받지 마.',
    lit: "Don't receive too much stress.",
    native: "Don't stress too much about it.",
    alts: ["Don't beat yourself up over it.", 'Try not to worry too much.'],
    keys: [
      ['stress', '스트레스받다'],
      ['too much', '너무 많이'],
    ],
    nuance: '한국어 ‘스트레스 받다’를 receive로 옮기면 안 돼요. 영어에서는 stress가 동사로 바로 쓰입니다.',
  },
  {
    id: 's32',
    w: 'came up',
    sit: '약속을 취소해야 할 때',
    ko: '미안, 갑자기 일이 생겼어.',
    lit: 'Sorry, work suddenly happened.',
    native: 'Sorry, something came up.',
    alts: ['Sorry, something came up at work.', 'Sorry, I have to cancel. Something came up.'],
    keys: [
      ['came up', '생겼다'],
      ['something', '무슨 일'],
    ],
    nuance:
      '갑자기 일이 생겼다는 말은 something came up으로 굳어 있어요. 무엇인지 자세히 말하고 싶지 않을 때도 딱 좋습니다.',
  },
  {
    id: 's33',
    w: 'upset',
    sit: '친구가 실수해서 기분이 상했을 때',
    ko: '나 지금 좀 화가 났어.',
    lit: 'I have anger now.',
    native: "I'm a bit upset.",
    alts: ["I'm kind of annoyed.", "I'm pretty mad right now."],
    keys: [
      ['upset', '속상한'],
      ['annoyed', '짜증난'],
    ],
    nuance:
      'anger는 명사라 ‘화’라는 감정 자체를 말해요. 내 상태를 말할 때는 I’m upset / I’m annoyed가 자연스럽습니다.',
  },
  {
    id: 's34',
    w: 'sure',
    sit: '동료의 제안이 마음에 들지 않을 때',
    ko: '그건 좀 아닌 것 같아.',
    lit: 'That seems not a little.',
    native: "I'm not sure about that.",
    alts: ["I'm not sure that's the best idea.", "I don't think that's quite right."],
    keys: [
      ['not sure', '확신이 없는'],
      ['about that', '그것에 대해'],
    ],
    nuance:
      '‘아닌 것 같다’를 부드럽게 말하는 공식이 I’m not sure about that이에요. 회의에서 반대할 때 가장 안전합니다.',
  },
  {
    id: 's35',
    w: 'grab',
    sit: '친구에게 저녁을 제안할 때',
    ko: '우리 저녁 먹을래?',
    lit: 'Do we want to eat dinner?',
    native: 'Do you want to grab dinner?',
    alts: ['Wanna grab some dinner?', 'Do you want to get dinner?'],
    keys: [
      ['grab', '간단히 먹다'],
      ['dinner', '저녁'],
    ],
    nuance:
      'Do we want는 같이 물을 때 어색해요. 상대에게 권할 때는 Do you want to ~, 캐주얼하게는 Wanna ~를 씁니다.',
  },
  {
    id: 's36',
    w: 'late',
    sit: '회의에 늦어서 들어가며',
    ko: '늦어서 죄송합니다.',
    lit: 'I am sorry because I am late.',
    native: 'Sorry I am late.',
    alts: ['Sorry for being late.', 'I apologize for being late.'],
    keys: [
      ['sorry', '죄송'],
      ['late', '늦은'],
    ],
    nuance:
      'because로 이유를 붙이면 번역투예요. Sorry I am late / Sorry for being late 두 가지면 충분합니다.',
  },
];
// Links are reviewed by expression ID. Alternate examples supply a second context.
// These replacements keep the same sense when a phrase has several meanings.
const SPEECH_VARIANTS = {
  v39: ['My boss was furious about the mistake.', '상사는 그 실수 때문에 몹시 화가 났어.'],
  v45: ['We ran out of time.', '시간이 다 됐어.', '발표 중에 시간이 부족했을 때'],
  v51: ['I took a nap on the train.', '기차에서 낮잠을 잤어.'],
  v81: ['She brought up the budget at lunch.', '점심때 그 친구가 예산 얘기를 꺼냈어.'],
  v94: ['Our flight takes off at noon.', '우리 비행기는 정오에 이륙해.'],
  v104: ['Our train was delayed by an hour.', '기차가 한 시간 지연됐어.'],
  v122: ['Does that include the tip?', '팁도 포함된 금액인가요?'],
};
const EXISTING_SPEECH = { v76: ['s16'], v120: ['s23'], e6: ['s32'], e12: ['s13'] };
const SPEECH_TOPICS = {
  daily: {
    name: '일상과 친구',
    ids: [2, 3, 5, 7, 8, 10, 12, 17, 18, 19, 20, 21, 22, 23, 24, 29, 30, 31, 32, 33, 34, 35, 36],
  },
  work: { name: '회사와 업무', ids: [1, 4, 6, 13, 14, 16] },
  travel: { name: '여행과 주문', ids: [9, 11, 15, 25, 26, 27, 28] },
};
const SPEECH_BY_ID = Object.fromEntries(SPEAK.map((s) => [s.id, s]));
for (const item of VOCAB.concat(EXPR)) {
  const [native, ko, sit] = SPEECH_VARIANTS[item.id] || [item.alt || item.ex, item.altKo || item.exKo];
  const id = item.id === 'v45' ? 's_run_out_01' : 's_' + item.id + '_alt';
  const word = item.expr ? item.keys[0].w : item.target || item.answer;
  item.speakingIds = [...(EXISTING_SPEECH[item.id] || []), id];
  SPEECH_BY_ID[id] = {
    id,
    native,
    ko,
    sourceId: item.id,
    sit: sit || item.sit || '다른 상황에서 배운 표현을 써 보세요',
    nuance: item.nuance || tipOf(item) || item.mean,
    keys: [[word, item.mean || item.ko]],
    alts: [],
  };
}
