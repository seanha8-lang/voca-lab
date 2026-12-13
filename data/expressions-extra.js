/* e61~e120 — 오늘의 표현 확장(문제 2배 확충). data/expressions.js와 같은 규격이며
   복습 변형은 data/review-variants-extra.js에, 연결 말하기는 data/speaking.js가
   같은 방식으로 만들어 줍니다. */
(() => {
  const add = (id, day, pack, level, title, sit, expr, ko, ipa, keys, nuance, tip, ex, exKo, blank, order) => {
    EXPR.push({
      id,
      day,
      title,
      sit,
      expr,
      ko,
      ipa,
      keys: keys.map(([w, m]) => ({ w, m })),
      nuance,
      tip,
      ex,
      exKo,
      qs: [
        {
          kind: 'blank',
          ko: blank[0],
          en: blank[1],
          answer: blank[2],
          mean: blank[3],
          ...(blank[4] ? { acceptedAnswers: blank[4] } : {}),
        },
        {
          kind: 'order',
          ko: order[0],
          tiles: order[1].split('|'),
          answers: [order[1].split('|')],
          model: order[1].split('|').join(' '),
        },
      ],
      level,
      pack,
    });
  };

  add(
    'e61', 61, 'biz', 7, '일정이 맞는지 묻기', '상대와 회의 시간을 잡을 때',
    'Does Friday afternoon work for you?', '금요일 오후 괜찮으세요?',
    'dʌz ˈfraɪdeɪ ˌæftərˈnuːn wɜːrk fər juː',
    [['work for you', '시간이 괜찮다'], ['afternoon', '오후']],
    'work for you는 “당신 일정에 맞다”는 뜻이에요. 시간을 제안할 때 가장 자주 쓰는 표현이에요.',
    '안 될 때는 Friday doesn’t work for me.라고 이유와 함께 말해요.',
    'Does Tuesday morning work for you?', '화요일 오전은 괜찮으세요?',
    ['다음 주 월요일은 어떠세요?', 'Does next Monday {} for you?', 'work', '괜찮다'],
    ['금요일 오후 괜찮으세요?', 'Does|Friday|afternoon|work|works|for|you']
  );

  add(
    'e62', 62, 'biz', 4, '회의 시작 알리기', '참석자들이 자리에 앉았을 때',
    'Let’s get started, shall we?', '그럼 시작해 볼까요?',
    'lets ɡet ˈstɑːrtɪd ʃæl wiː',
    [['get started', '시작하다'], ['shall we', '~할까요']],
    '회의를 열 때 Let’s get started라고 하면 자연스러워요. shall we를 붙이면 가볍게 동의를 구하는 느낌이에요.',
    '참석자가 늦으면 Let’s give it a few more minutes.라고 해요.',
    'Let’s get started with the first item.', '첫 번째 안건부터 시작하죠.',
    ['이제 시작해 볼까요?', 'Let’s get {}, shall we?', 'started', '시작하다'],
    ['회의를 시작하죠.', 'Let’s|get|started|with|the|meeting']
  );

  add(
    'e63', 63, 'biz', 7, '마감 연장 요청', '일정이 빠듯해 하루 더 필요할 때',
    'Could we push the deadline back by a day?', '마감을 하루 미룰 수 있을까요?',
    'kʊd wi pʊʃ ðə ˈdedlaɪn bæk baɪ ə deɪ',
    [['push back', '미루다'], ['deadline', '마감일']],
    'push back은 일정을 뒤로 미룬다는 뜻이에요. by a day는 “하루만큼”이라는 뜻이에요.',
    '더 긴 연장이 필요하면 by a week, until Friday처럼 기간이나 시점을 써요.',
    'Could we push the meeting back to three?', '회의를 세 시로 미룰 수 있을까요?',
    ['마감을 이틀 미룰 수 있을까요?', 'Could we push the deadline back {} two days?', 'by', '만큼'],
    ['회의를 하루 미룰 수 있을까요?', 'Could|we|push|the|meeting|back|by|a|day']
  );

  add(
    'e64', 64, 'biz', 7, '업무 분담 제안', '일이 너무 많아 둘로 나누려 할 때',
    'Why don’t we split this up?', '이거 나눠서 하면 어떨까요?',
    'waɪ doʊnt wi splɪt ðɪs ʌp',
    [['split up', '나누다'], ['why don’t we', '~하는 게 어때요']],
    'Why don’t we는 제안을 부드럽게 꺼내는 표현이에요. split up은 일이나 물건을 나눌 때 써요.',
    '역할을 정할 때 I’ll take the first half.이라고 먼저 나서면 좋아요.',
    'Why don’t we split the work between us?', '일을 둘이 나눠서 하면 어떨까요?',
    ['업무를 나눠서 하면 어떨까요?', 'Why don’t we {} the work up?', 'split', '나누다'],
    ['일을 둘이 나눠서 하면 어떨까요?', 'Why|don’t|we|split|the|work|between|us']
  );

  add(
    'e65', 65, 'biz', 7, '피드백 요청', '동료에게 자료 검토를 부탁할 때',
    'Could you take a look at this when you get a chance?', '시간 되실 때 이거 한번 봐 주시겠어요?',
    'kʊd ju teɪk ə lʊk æt ðɪs wen ju ɡet ə tʃæns',
    [['take a look at', '~을 한번 보다'], ['get a chance', '시간이 나다']],
    'when you get a chance를 붙이면 상대의 시간을 배려하는 부탁이 돼요.',
    '급할 때는 Could you take a quick look at this?라고 짧게 줄여요.',
    'Could you take a look at the draft when you get a chance?', '시간 되실 때 초안 한번 봐 주시겠어요?',
    ['시간 되실 때 이거 한번 봐 주시겠어요?', 'Could you take a look at this when you {} a chance?', 'get', '얻다'],
    ['이 보고서를 한번 봐 주시겠어요?', 'Could|you|take|a|look|at|this|report']
  );

  add(
    'e66', 66, 'biz', 7, '휴가 요청', '다음 달에 쉬고 싶어 상사에게 말할 때',
    'I’d like to request some time off next month.', '다음 달에 휴가를 좀 내고 싶습니다.',
    'aɪd laɪk tə rɪˈkwest sʌm taɪm ɔːf nekst mʌnθ',
    [['time off', '휴가'], ['request', '요청하다']],
    'time off는 일을 쉬는 시간 전체를 뜻해요. take a day off는 하루 쉬는 거예요.',
    '이유를 붙일 때 to visit my family처럼 to부정사를 써요.',
    'I’d like to request two days off in May.', '5월에 이틀 휴가를 내고 싶습니다.',
    ['다음 주에 하루 휴가를 내고 싶어요.', 'I’d like to request a day {} next week.', 'off', '쉬는'],
    ['다음 달에 휴가를 내고 싶습니다.', 'I’d|like|to|request|some|time|off|next|month']
  );

  add(
    'e67', 67, 'biz', 11, '인수인계', '새로 온 동료에게 프로젝트를 설명할 때',
    'I’ll bring you up to speed on the project.', '프로젝트 상황을 알려 드릴게요.',
    'aɪl brɪŋ ju ʌp tə spiːd ɑːn ðə ˈprɑːdʒekt',
    [['bring up to speed', '상황을 알려 주다'], ['project', '프로젝트']],
    'bring someone up to speed는 “최신 상황을 알게 하다”라는 뜻의 업무 표현이에요.',
    '새로 온 동료에게 Let me bring you up to speed.라고 먼저 말해요.',
    'Let me bring you up to speed before the call.', '통화 전에 상황을 알려 드릴게요.',
    ['프로젝트 상황을 알려 드릴게요.', 'I’ll bring you up to {} on the project.', 'speed', '속도'],
    ['통화 전에 상황을 알려 드릴게요.', 'Let|me|bring|you|up|to|speed|before|the|call']
  );

  add(
    'e68', 68, 'biz', 11, '결정 보류', '자료가 아직 없어 결정을 미룰 때',
    'Let’s hold off on that until we get the numbers.', '숫자가 나올 때까지 그건 보류하죠.',
    'lets hoʊld ɔːf ɑːn ðæt ənˈtɪl wi ɡet ðə ˈnʌmbərz',
    [['hold off', '보류하다'], ['numbers', '수치']],
    'hold off on + 명사는 “~을 잠시 미루다”예요. until + 절로 언제까지 미룰지 붙여요.',
    '결정을 미룰 때 Let’s revisit this next week.라고도 해요.',
    'Let’s hold off on the decision until Friday.', '금요일까지 결정을 보류하죠.',
    ['숫자가 나올 때까지 보류하죠.', 'Let’s hold {} on that until we get the numbers.', 'off', '미루다'],
    ['금요일까지 결정을 보류하죠.', 'Let’s|hold|off|on|the|decision|until|Friday']
  );

  add(
    'e69', 69, 'daily', 7, '동의 강조하기', '회의에서 상대 의견이 마음에 들 때',
    'That’s exactly what I was thinking.', '제가 생각하던 것과 똑같아요.',
    'ðæts ɪɡˈzæktli wʌt aɪ wəz ˈθɪŋkɪŋ',
    [['exactly', '정확히'], ['what I was thinking', '내가 생각하던 것']],
    'exactly를 넣으면 강한 동의가 돼요. 상대 의견을 받아 줄 때 자주 써요.',
    '짧게는 Exactly. 또는 That’s what I thought.라고 해요.',
    'That’s exactly what I was going to say.', '제가 하려던 말과 똑같아요.',
    ['제가 생각하던 것과 똑같아요.', 'That’s exactly what I {} thinking.', 'was', '였다'],
    ['제가 생각하던 것과 똑같아요.', 'That’s|exactly|what|I|was|thinking']
  );

  add(
    'e70', 70, 'biz', 11, '부드럽게 이견 말하기', '상대 계획과 다르게 생각할 때',
    'I’d approach it a little differently.', '저는 조금 다른 방식으로 접근하겠습니다.',
    'aɪd əˈproʊtʃ ɪt ə ˈlɪtl ˈdɪfrəntli',
    [['approach', '접근하다'], ['a little differently', '조금 다르게']],
    '반대 의견을 말할 때 I’d approach it differently라고 하면 사람이 아니라 방법을 두고 이야기하는 느낌이라 부드러워요.',
    '이유를 붙일 때 because it saves time처럼 근거를 바로 말해요.',
    'I’d approach the problem a little differently.', '저는 그 문제를 조금 다르게 접근하겠습니다.',
    ['저는 조금 다르게 접근하겠습니다.', 'I’d approach it a little {}.', 'differently', '다르게'],
    ['저는 그 문제를 다르게 접근하겠습니다.', 'I’d|approach|the|problem|differently']
  );

  add(
    'e71', 71, 'biz', 7, '회의 후 요약 약속', '회의를 마치며 정리본을 보내기로 할 때',
    'I’ll send you a summary by end of day.', '오늘 업무 시간 안에 요약을 보내 드릴게요.',
    'aɪl send ju ə ˈsʌməri baɪ end əv deɪ',
    [['summary', '요약'], ['by end of day', '오늘 중으로']],
    'by end of day는 그날 일이 끝날 때까지라는 뜻이에요. 업무 메일에서 EOD로 줄여 쓰기도 해요.',
    '조금 더 구체적으로 by six p.m. today라고 해도 좋아요.',
    'I’ll send you a summary by end of day tomorrow.', '내일 업무 시간 안에 요약을 보내 드릴게요.',
    ['오늘 중으로 요약을 보내 드릴게요.', 'I’ll send you a {} by end of day.', 'summary', '요약'],
    ['오늘 중으로 요약을 보내 드릴게요.', 'I’ll|send|you|a|summary|by|end|of|day']
  );

  add(
    'e72', 72, 'biz', 11, '가격 조정 여지 묻기', '견적을 받고 가격을 상의할 때',
    'Is there any room on the price?', '가격을 조금 조정할 여지가 있을까요?',
    'ɪz ðer ˈeni ruːm ɑːn ðə praɪs',
    [['room', '여지'], ['price', '가격']],
    'room은 “여유, 여지”라는 뜻이에요. 가격 협상에서 얼마나 조정할 수 있는지 부드럽게 물을 때 써요.',
    '수량을 붙이면 설득이 쉬워요. If we order ten, is there any room on the price?',
    'Is there any room on the price if we order more?', '더 주문하면 가격 조정이 가능할까요?',
    ['가격에 조정 여지가 있을까요?', 'Is there any {} on the price?', 'room', '여지'],
    ['가격을 조정할 여지가 있을까요?', 'Is|there|any|room|on|the|price']
  );

  add(
    'e73', 73, 'biz', 7, '견적 요청', '수량을 정해 가격을 문의할 때',
    'Could you send me a quote for ten units?', '열 개 기준 견적을 보내 주시겠어요?',
    'kʊd ju send mi ə kwoʊt fər ten ˈjuːnɪts',
    [['quote', '견적'], ['units', '개수 단위']],
    'quote는 가격을 적어 보내는 견적이에요. estimate는 대략적인 추정 금액이라는 차이가 있어요.',
    '납기도 함께 물으면 좋아요. and let me know the lead time.',
    'Could you send me a quote for fifty units by Friday?', '금요일까지 50개 견적을 보내 주시겠어요?',
    ['열 개 견적을 보내 주시겠어요?', 'Could you send me a {} for ten units?', 'quote', '견적'],
    ['50개 견적을 보내 주시겠어요?', 'Could|you|send|me|a|quote|for|fifty|units']
  );

  add(
    'e74', 74, 'biz', 4, '방문 목적 말하기', '회사 프런트에서 방문을 알릴 때',
    'I’m here to see Ms. Park from accounting.', '회계팀 박 부장님을 만나러 왔습니다.',
    'aɪm hɪr tə siː mɪz pɑːrk frəm əˈkaʊntɪŋ',
    [['I’m here to', '~하러 왔습니다'], ['accounting', '회계']],
    '방문 목적을 말할 때 I’m here to see + 사람이 가장 간단해요. 예약 시간을 함께 말하면 더 좋아요.',
    '프런트에서 I have an appointment at two.를 덧붙여요.',
    'I’m here to see Mr. Kim from the sales team.', '영업팀 김 대리를 만나러 왔습니다.',
    ['회계팀 박 부장님을 만나러 왔습니다.', 'I’m here to {} Ms. Park from accounting.', 'see', '만나다'],
    ['영업팀 김 대리를 만나러 왔습니다.', 'I’m|here|to|see|Mr.|Kim|from|the|sales|team']
  );

  add(
    'e75', 75, 'biz', 4, '전화 연결 요청', '대표번호로 걸어 담당자를 찾을 때',
    'Could you put me through to the sales team?', '영업팀으로 연결해 주시겠어요?',
    'kʊd ju pʊt mi θru tə ðə seɪlz tiːm',
    [['put through', '연결하다'], ['sales team', '영업팀']],
    'put someone through는 전화를 담당자에게 연결한다는 뜻이에요.',
    '연결이 안 될 때 Could I leave a message?라고 해요.',
    'Could you put me through to extension 204?', '내선 204번으로 연결해 주시겠어요?',
    ['영업팀으로 연결해 주시겠어요?', 'Could you put me {} to the sales team?', 'through', '연결'],
    ['영업팀으로 연결해 주시겠어요?', 'Could|you|put|me|through|to|the|sales|team']
  );

  add(
    'e76', 76, 'biz', 7, '메일 확인 재촉하기', '답장이 없어 확인할 때',
    'Did you get a chance to read my email?', '제 메일 읽어 보실 시간 있으셨어요?',
    'dɪd ju ɡet ə tʃæns tə riːd maɪ ˈiːmeɪl',
    [['get a chance', '시간이 나다'], ['email', '메일']],
    'Did you get a chance to…?는 상대를 압박하지 않고 확인을 재촉하는 표현이에요.',
    '답이 없을 때 I just wanted to follow up on my email.이라고 해요.',
    'Did you get a chance to look at my email?', '제 메일 한번 보실 시간 있으셨어요?',
    ['제 메일 읽어 보실 시간 있으셨어요?', 'Did you get a {} to read my email?', 'chance', '기회'],
    ['제 메일 한번 보실 시간 있으셨어요?', 'Did|you|get|a|chance|to|look|at|my|email']
  );

  add(
    'e77', 77, 'biz', 7, '일정 변경 사과', '갑자기 일이 생겨 약속을 옮겨야 할 때',
    'I hate to do this, but can we move our meeting?', '정말 죄송한데, 회의를 옮길 수 있을까요?',
    'aɪ heɪt tə duː ðɪs bʌt kæn wi muːv aʊər ˈmiːtɪŋ',
    [['I hate to do this', '죄송하지만'], ['move', '옮기다']],
    'I hate to do this를 먼저 말하면 상대에게 미안한 마음이 전해져요. 일정을 바꿀 때 자주 써요.',
    '새 시간을 바로 제안하면 상대가 편해요. Could we do three instead?',
    'I hate to do this, but can we move our meeting to Friday?', '정말 죄송한데, 회의를 금요일로 옮길 수 있을까요?',
    ['죄송한데, 회의를 옮길 수 있을까요?', 'I hate to do this, but can we {} our meeting?', 'move', '옮기다'],
    ['회의를 금요일로 옮길 수 있을까요?', 'Can|we|move|our|meeting|to|Friday']
  );

  add(
    'e78', 78, 'biz', 7, '차근차근 설명 부탁', '절차를 이해하지 못했을 때',
    'Could you walk me through that again?', '그거 다시 하나씩 설명해 주시겠어요?',
    'kʊd ju wɔːk mi θru ðæt əˈɡen',
    [['walk through', '차근차근 설명하다'], ['again', '다시']],
    'walk someone through는 단계별로 차근차근 알려 준다는 뜻이에요. 처음 듣는 절차를 이해할 때 써요.',
    '일부만 다시 들을 때 Could you go over the last step again?이라고 해요.',
    'Could you walk me through the process once more?', '그 절차를 한 번 더 설명해 주시겠어요?',
    ['그거 다시 하나씩 설명해 주시겠어요?', 'Could you walk me {} that again?', 'through', '통과'],
    ['그 절차를 한 번 더 설명해 주시겠어요?', 'Could|you|walk|me|through|the|process|again']
  );

  add(
    'e79', 79, 'biz', 4, '자료 공유 알리기', '파일을 보내고 알려 줄 때',
    'I’ve shared the file with you.', '파일을 공유해 드렸습니다.',
    'aɪv ʃerd ðə faɪl wɪð ju',
    [['share with', '~와 공유하다'], ['file', '파일']],
    'share something with someone 형태로 쓰고, 이메일에서는 I’ve shared the file with you.가 자연스러워요.',
    '링크를 다시 보낼 때 I’ll resend the link.이라고 해요.',
    'I’ve shared the folder with the whole team.', '폴더를 팀 전체와 공유했습니다.',
    ['파일을 공유해 드렸습니다.', 'I’ve {} the file with you.', 'shared', '공유했다'],
    ['폴더를 팀 전체와 공유했습니다.', 'I’ve|shared|the|folder|with|the|whole|team']
  );

  add(
    'e80', 80, 'biz', 7, '마감이 촉박하다고 말하기', '일정을 앞당겨 달라는 부탁의 근거로',
    'We’re on a tight deadline.', '마감이 촉박해요.',
    'wɪr ɑːn ə taɪt ˈdedlaɪn',
    [['tight deadline', '촉박한 마감'], ['on', '~에 임하다']],
    'on a tight deadline은 시간이 거의 없다는 뜻이에요. 일정을 당겨 달라고 할 때 근거로 써요.',
    '조금 더 정중하게 We’re working against a tight deadline.이라고 해요.',
    'We’re on a tight deadline this week.', '이번 주는 마감이 촉박해요.',
    ['마감이 촉박해요.', 'We’re on a {} deadline.', 'tight', '빡빡한'],
    ['이번 주는 마감이 촉박해요.', 'We’re|on|a|tight|deadline|this|week']
  );

  add(
    'e81', 81, 'daily', 7, '은행에서 계좌 만들기', '은행 창구에서 통장을 만들 때',
    'I’d like to open a savings account.', '적금 통장을 하나 만들고 싶어요.',
    'aɪd laɪk tə ˈoʊpən ə ˈseɪvɪŋz əˈkaʊnt',
    [['open an account', '계좌를 만들다'], ['savings', '저축']],
    'open an account는 계좌를 개설한다는 뜻이에요. checking account는 입출금, savings account는 저축 통장이에요.',
    '신분증을 건네며 Here’s my ID.를 덧붙여요.',
    'I’d like to open a checking account.', '입출금 통장을 만들고 싶어요.',
    ['계좌를 하나 만들고 싶어요.', 'I’d like to {} an account.', 'open', '개설하다'],
    ['적금 통장을 만들고 싶어요.', 'I’d|like|to|open|a|savings|account']
  );

  add(
    'e82', 82, 'daily', 7, '배달 주소 바꾸기', '주문한 뒤 주소를 잘못 적은 걸 알았을 때',
    'Could you change the delivery address?', '배달 주소를 바꿔 주시겠어요?',
    'kʊd ju tʃeɪndʒ ðə dɪˈlɪvəri əˈdres',
    [['delivery address', '배달 주소'], ['change', '바꾸다']],
    'change the delivery address는 주문이 이미 접수된 상태에서 주소를 고쳐 달라는 말이에요.',
    '가능한 빨리 말할 때 as soon as possible을 붙여요.',
    'Could you change the delivery address to my office?', '배달 주소를 회사로 바꿔 주시겠어요?',
    ['배달 주소를 바꿔 주시겠어요?', 'Could you change the {} address?', 'delivery', '배달'],
    ['배달 주소를 회사로 바꿔 주시겠어요?', 'Could|you|change|the|delivery|address|to|my|office']
  );

  add(
    'e83', 83, 'daily', 7, '택배가 아직 안 왔을 때', '주문한 물건이 안 와서 문의할 때',
    'My package hasn’t arrived yet.', '제 택배가 아직 도착하지 않았어요.',
    'maɪ ˈpækɪdʒ ˈhæznt əˈraɪvd jet',
    [['package', '택배'], ['arrive', '도착하다']],
    'package는 택배 상자, delivery는 배달 자체를 뜻해요. hasn’t arrived yet은 아직 안 왔다는 뜻이에요.',
    '주문 번호를 붙이면 확인이 빨라요. The order number is 4821.',
    'My package hasn’t arrived yet, and it was supposed to come Monday.', '월요일에 오기로 한 택배가 아직 안 왔어요.',
    ['제 택배가 아직 도착하지 않았어요.', 'My package hasn’t {} yet.', 'arrived', '도착했다'],
    ['제 택배가 아직 도착하지 않았어요.', 'My|package|hasn’t|arrived|yet']
  );

  add(
    'e84', 84, 'daily', 7, '반품하고 환불받기', '산 물건이 마음에 안 들어 반품할 때',
    'I’d like to return this and get a refund.', '이거 반품하고 환불받고 싶어요.',
    'aɪd laɪk tə rɪˈtɜːrn ðɪs ænd ɡet ə ˈriːfʌnd',
    [['return', '반품하다'], ['refund', '환불']],
    'return은 물건을 돌려보내는 것, refund는 돈을 돌려받는 것이에요. 두 단어를 함께 쓰면 뜻이 분명해져요.',
    '영수증이 있을 때 Here’s the receipt.라고 해요.',
    'I’d like to return these shoes and get a refund.', '이 신발을 반품하고 환불받고 싶어요.',
    ['이거 반품하고 환불받고 싶어요.', 'I’d like to return this and get a {}.', 'refund', '환불'],
    ['이거 반품하고 환불받고 싶어요.', 'I’d|like|to|return|this|and|get|a|refund']
  );

  add(
    'e85', 85, 'daily', 7, '보증 기간 확인하기', '고장 난 제품을 수리 맡기러 갈 때',
    'Is this still under warranty?', '이거 아직 보증 기간이 남았나요?',
    'ɪz ðɪs stɪl ˈʌndər ˈwɔːrənti',
    [['under warranty', '보증 기간 중'], ['still', '아직']],
    'under warranty는 보증 기간 안에 있다는 뜻이에요. warranty는 제품 보증이에요.',
    '구매일을 말할 때 I bought it last March.를 붙여요.',
    'Is this laptop still under warranty?', '이 노트북 아직 보증 기간이 남았나요?',
    ['이거 아직 보증 기간이 남았나요?', 'Is this still {} warranty?', 'under', '아래에'],
    ['이 노트북 아직 보증 기간이 남았나요?', 'Is|this|laptop|still|under|warranty']
  );

  add(
    'e86', 86, 'daily', 4, '친구와 약속 잡기', '오랜만에 친구에게 연락할 때',
    'Are you free for coffee on Thursday?', '목요일에 커피 한잔할 시간 있어?',
    'ɑːr ju friː fər ˈkɔːfi ɑːn ˈθɜːrzdeɪ',
    [['be free for', '~할 시간이 있다'], ['coffee', '커피']],
    'be free for + 명사는 그 일을 할 시간이 있는지 묻는 표현이에요.',
    '시간을 제안할 때 How about three?라고 해요.',
    'Are you free for lunch on Friday?', '금요일에 점심할 시간 있어?',
    ['목요일에 커피 한잔할 시간 있어?', 'Are you free {} coffee on Thursday?', 'for', '위해'],
    ['금요일에 점심할 시간 있어?', 'Are|you|free|for|lunch|on|Friday']
  );

  add(
    'e87', 87, 'daily', 4, '오랜만에 만났을 때', '몇 달 만에 친구를 만나며',
    'Long time no see!', '오랜만이야!',
    'lɔːŋ taɪm noʊ siː',
    [['long time', '오랜 시간'], ['no see', '못 봤다']],
    'Long time no see는 오랜만에 만났을 때 쓰는 관용 표현이에요. It’s been a while!도 같은 뜻이에요.',
    '이어서 How have you been?이라고 안부를 물어요.',
    'Long time no see! How have you been?', '오랜만이야! 잘 지냈어?',
    ['오랜만이야!', 'Long time no {}!', 'see', '보다'],
    ['오랜만이야! 잘 지냈어?', 'Long|time|no|see|How|have|you|been']
  );

  add(
    'e88', 88, 'daily', 4, '소개받았을 때', '지인에게 새 사람을 소개받으며',
    'I’ve heard so much about you.', '이야기 많이 들었어요.',
    'aɪv hɜːrd soʊ mʌtʃ əˈbaʊt ju',
    [['hear about', '~에 대해 듣다'], ['so much', '많이']],
    'I’ve heard so much about you는 소개받은 사람에게 친근하게 말하는 인사예요.',
    '이어서 It’s nice to finally meet you.라고 해요.',
    'I’ve heard so much about you from Jenny.', '제니에게 이야기 많이 들었어요.',
    ['이야기 많이 들었어요.', 'I’ve heard so {} about you.', 'much', '많이'],
    ['제니에게 이야기 많이 들었어요.', 'I’ve|heard|so|much|about|you|from|Jenny']
  );

  add(
    'e89', 89, 'daily', 4, '집에 초대하기', '친구에게 저녁을 대접하고 싶을 때',
    'Do you want to come over for dinner?', '저녁 먹으러 우리 집에 올래?',
    'du ju wɑːnt tə kʌm ˈoʊvər fər ˈdɪnər',
    [['come over', '집에 오다'], ['for dinner', '저녁 식사로']],
    'come over는 상대가 있는 곳으로 오라는 뜻이에요. 초대할 때 편하게 쓰는 표현이에요.',
    '날짜를 붙일 때 on Saturday night처럼 말해요.',
    'Do you want to come over for dinner on Saturday?', '토요일 저녁 먹으러 우리 집에 올래?',
    ['저녁 먹으러 우리 집에 올래?', 'Do you want to come {} for dinner?', 'over', '너머'],
    ['토요일 저녁 먹으러 우리 집에 올래?', 'Do|you|want|to|come|over|for|dinner|on|Saturday']
  );

  add(
    'e90', 90, 'daily', 7, '말투가 세졌던 것 사과하기', '친구에게 짜증을 낸 뒤',
    'I’m sorry I snapped at you.', '너에게 짜증을 내서 미안해.',
    'aɪm ˈsɑːri aɪ snæpt æt ju',
    [['snap at', '~에게 짜증을 내다'], ['sorry', '미안한']],
    'snap at someone은 짧게 화를 내며 말한다는 뜻이에요. 사과할 때 이유를 콕 집어 말하면 진심이 전해져요.',
    '이어서 That was unfair of me.라고 하면 책임을 인정하는 말이 돼요.',
    'I’m sorry I snapped at you this morning.', '아침에 너에게 짜증을 내서 미안해.',
    ['너에게 짜증을 내서 미안해.', 'I’m sorry I {} at you.', 'snapped', '화를 냈다'],
    ['아침에 너에게 짜증을 내서 미안해.', 'I’m|sorry|I|snapped|at|you|this|morning']
  );

  add(
    'e91', 91, 'daily', 4, '친구 응원하기', '면접을 앞둔 친구에게',
    'You’ve got this.', '너라면 잘할 거야.',
    'juːv ɡɑːt ðɪs',
    [['have got this', '해낼 수 있다'], ['you', '너']],
    'You’ve got this는 상대가 충분히 해낼 수 있다고 응원하는 짧은 표현이에요.',
    '조금 더 길게 말할 때 I believe in you.라고 해요.',
    'You’ve got this. Just be yourself.', '너라면 잘할 거야. 그냥 너답게 해.',
    ['너라면 잘할 거야.', 'You’ve {} this.', 'got', '얻었다'],
    ['너라면 잘할 거야. 그냥 너답게 해.', 'You’ve|got|this|Just|be|yourself']
  );

  add(
    'e92', 92, 'daily', 4, '승진 축하하기', '동료가 승진했다는 소식을 들었을 때',
    'Congratulations on the promotion!', '승진 축하해요!',
    'kənˌɡrætʃəˈleɪʃənz ɑːn ðə prəˈmoʊʃən',
    [['congratulations', '축하'], ['promotion', '승진']],
    'congratulations on + 명사로 무엇을 축하하는지 붙여요. new job, award도 잘 어울려요.',
    '격식 있는 자리에서는 My sincere congratulations.라고 해요.',
    'Congratulations on your new job!', '새 직장 축하해요!',
    ['승진 축하해요!', 'Congratulations {} the promotion!', 'on', '~에 대해'],
    ['새 직장 축하해요!', 'Congratulations|on|your|new|job']
  );

  add(
    'e93', 93, 'daily', 7, '힘든 친구 위로하기', '친구가 어려운 일을 털어놓을 때',
    'That sounds really tough.', '정말 힘들었겠다.',
    'ðæt saʊndz ˈrɪəli tʌf',
    [['sound tough', '힘들게 들리다'], ['really', '정말']],
    'That sounds tough는 상대의 상황을 인정하며 위로하는 말이에요. 해결책보다 공감이 먼저일 때 써요.',
    '이어서 I’m here if you want to talk.라고 해요.',
    'That sounds really tough. I’m sorry you’re going through that.', '정말 힘들었겠다. 그런 일을 겪어서 미안해.',
    ['정말 힘들었겠다.', 'That sounds really {}.', 'tough', '힘든'],
    ['정말 힘들었겠다.', 'That|sounds|really|tough']
  );

  add(
    'e94', 94, 'daily', 7, '비밀 유지 부탁하기', '민감한 이야기를 꺼낸 뒤',
    'Could you keep this to yourself?', '이 얘기는 너만 알고 있어 줄 수 있어?',
    'kʊd ju kiːp ðɪs tə jərˈself',
    [['keep to yourself', '혼자만 알고 있다'], ['this', '이것']],
    'keep something to yourself는 다른 사람에게 말하지 말라는 뜻이에요. between us도 같은 뜻이에요.',
    '조금 더 가볍게 This stays between us.라고 해요.',
    'Could you keep this to yourself for now?', '일단 이 얘기는 너만 알고 있어 줄래?',
    ['이 얘기는 너만 알고 있어 줄 수 있어?', 'Could you keep this to {}?', 'yourself', '너 자신'],
    ['일단 이 얘기는 너만 알고 있어 줄래?', 'Could|you|keep|this|to|yourself|for|now']
  );

  add(
    'e95', 95, 'daily', 7, '부탁을 정중히 거절하기', '일이 너무 많아 부탁을 들어주기 어려울 때',
    'I wish I could, but I’m swamped.', '해 주고 싶은데 지금 일이 너무 많아.',
    'aɪ wɪʃ aɪ kʊd bʌt aɪm swɑːmpt',
    [['I wish I could', '그러고 싶지만'], ['swamped', '일이 몰려 바쁜']],
    'I wish I could, but…으로 시작하면 거절이 부드러워져요. swamped는 일이 밀려 정신없이 바쁘다는 뜻이에요.',
    '대신 할 수 있는 일을 제안할 때 Could we do it next week?라고 해요.',
    'I wish I could, but I’m swamped this week.', '해 주고 싶은데 이번 주는 일이 너무 많아.',
    ['해 주고 싶은데 지금 일이 너무 많아.', 'I wish I could, but I’m {}.', 'swamped', '일이 몰린'],
    ['해 주고 싶은데 이번 주는 일이 너무 많아.', 'I|wish|I|could|but|I’m|swamped|this|week']
  );

  add(
    'e96', 96, 'biz', 7, '다음에 다시 연락하기', '대화를 마치며 다음 연락을 약속할 때',
    'Let’s touch base next week.', '다음 주에 다시 연락하죠.',
    'lets tʌtʃ beɪs nekst wiːk',
    [['touch base', '연락하다'], ['next week', '다음 주']],
    'touch base는 짧게 상황을 확인하는 연락을 뜻하는 업무 표현이에요.',
    '구체적인 날을 붙이면 좋아요. How about Tuesday?',
    'Let’s touch base next week after the launch.', '출시 뒤에 다음 주에 다시 연락하죠.',
    ['다음 주에 다시 연락하죠.', 'Let’s {} base next week.', 'touch', '닿다'],
    ['출시 뒤에 다음 주에 다시 연락하죠.', 'Let’s|touch|base|next|week|after|the|launch']
  );

  add(
    'e97', 97, 'daily', 4, '날씨로 대화 시작하기', '엘리베이터에서 이웃과 마주쳤을 때',
    'It’s freezing out there, isn’t it?', '밖이 정말 춥네요, 그죠?',
    'ɪts ˈfriːzɪŋ aʊt ðer ˈɪznt ɪt',
    [['freezing', '몹시 추운'], ['out there', '밖에']],
    'freezing은 “얼어붙을 듯 추운”이라는 강한 말이에요. isn’t it?를 붙이면 상대의 동의를 구하는 가벼운 대화가 돼요.',
    '더울 때는 It’s boiling out there.라고 해요.',
    'It’s freezing out there today, isn’t it?', '오늘 밖이 정말 춥네요, 그죠?',
    ['밖이 정말 춥네요, 그죠?', 'It’s {} out there, isn’t it?', 'freezing', '몹시 추운'],
    ['오늘 밖이 정말 춥네요, 그죠?', 'It’s|freezing|out|there|today|isn’t|it']
  );

  add(
    'e98', 98, 'travel', 4, '길을 잃었을 때', '낯선 동네에서 목적지를 못 찾을 때',
    'I think I’m lost. Could you help me?', '길을 잃은 것 같아요. 도와주실 수 있나요?',
    'aɪ θɪŋk aɪm lɔːst kʊd ju help miː',
    [['be lost', '길을 잃다'], ['help', '돕다']],
    'I think I’m lost라고 하면 부담 없이 도움을 청할 수 있어요. 이어서 목적지를 말해요.',
    '지도에 손가락으로 짚으며 Could you show me on the map?이라고 해요.',
    'I think I’m lost. Could you show me where the station is?', '길을 잃은 것 같아요. 역이 어디인지 알려 주시겠어요?',
    ['길을 잃은 것 같아요.', 'I think I’m {}.', 'lost', '잃어버린'],
    ['길을 잃은 것 같아요. 역이 어디인지 알려 주시겠어요?', 'I|think|I’m|lost|Could|you|show|me|where|the|station|is']
  );

  add(
    'e99', 99, 'travel', 4, '보안 검색 줄 확인하기', '공항에서 어느 줄에 서야 할지 모를 때',
    'Is this the line for security?', '이 줄이 보안 검색 줄인가요?',
    'ɪz ðɪs ðə laɪn fər səˈkjʊrəti',
    [['line', '줄'], ['security', '보안 검색']],
    'line은 줄, security는 보안 검색대를 뜻해요. 미국 공항에서 자주 쓰는 말이에요.',
    '영국식으로는 queue라고 해요. Is this the queue for security?',
    'Excuse me, is this the line for security?', '실례합니다, 이 줄이 보안 검색 줄인가요?',
    ['이 줄이 보안 검색 줄인가요?', 'Is this the line for {}?', 'security', '보안'],
    ['이 줄이 보안 검색 줄인가요?', 'Is|this|the|line|for|security']
  );

  add(
    'e100', 100, 'travel', 4, '기내에서 물 요청하기', '비행기에서 목이 말라 승무원을 부를 때',
    'Could I get some water, please?', '물 좀 주시겠어요?',
    'kʊd aɪ ɡet sʌm ˈwɔːtər pliːz',
    [['could I get', '~을 주시겠어요'], ['water', '물']],
    'Could I get…?은 기내나 카페에서 정중하게 무언가를 요청할 때 써요.',
    '얼음을 빼 달라고 할 때 with no ice를 붙여요.',
    'Could I get some water with no ice, please?', '얼음 빼고 물 좀 주시겠어요?',
    ['물 좀 주시겠어요?', 'Could I get some {}, please?', 'water', '물'],
    ['얼음 빼고 물 좀 주시겠어요?', 'Could|I|get|some|water|with|no|ice|please']
  );

  add(
    'e101', 101, 'travel', 7, '호텔 에어컨 고장', '방이 더워 프런트에 알릴 때',
    'The air conditioning isn’t working.', '에어컨이 작동하지 않아요.',
    'ði ˈer kənˌdɪʃənɪŋ ˈɪznt ˈwɜːrkɪŋ',
    [['air conditioning', '에어컨'], ['work', '작동하다']],
    'isn’t working은 기계가 고장 나 작동하지 않는다는 뜻이에요. broken보다 부드러워요.',
    '해결을 요청할 때 Could you send someone up?이라고 해요.',
    'The air conditioning in my room isn’t working.', '제 방 에어컨이 작동하지 않아요.',
    ['에어컨이 작동하지 않아요.', 'The air conditioning isn’t {}.', 'working', '작동하는'],
    ['제 방 에어컨이 작동하지 않아요.', 'The|air|conditioning|in|my|room|isn’t|working']
  );

  add(
    'e102', 102, 'travel', 4, '운영 시간 묻기', '관광지에 들어가기 전에',
    'What time does it open?', '몇 시에 문을 열어요?',
    'wʌt taɪm dʌz ɪt ˈoʊpən',
    [['what time', '몇 시'], ['open', '문을 열다']],
    'open은 동사로 “문을 열다”예요. 운영 시간을 물을 때 What time does it open?이 자연스러워요.',
    '닫는 시간을 함께 물으면 And what time does it close?',
    'What time does the museum open?', '박물관은 몇 시에 문을 열어요?',
    ['몇 시에 문을 열어요?', 'What time does it {}?', 'open', '열다'],
    ['박물관은 몇 시에 문을 열어요?', 'What|time|does|the|museum|open']
  );

  add(
    'e103', 103, 'travel', 4, '택시 소요 시간 묻기', '택시에 타고 목적지까지 시간을 확인할 때',
    'How long will it take to get there?', '거기까지 얼마나 걸릴까요?',
    'haʊ lɔːŋ wɪl ɪt teɪk tə ɡet ðer',
    [['how long', '얼마나 오래'], ['get there', '거기 도착하다']],
    'how long은 시간의 길이를 묻는 말이에요. 택시나 이동 시간을 확인할 때 써요.',
    '교통 상황을 붙일 때 with traffic을 붙여요.',
    'How long will it take to get there with traffic?', '교통 상황 고려하면 거기까지 얼마나 걸릴까요?',
    ['거기까지 얼마나 걸릴까요?', 'How long will it take to {} there?', 'get', '도착하다'],
    ['교통 상황 고려하면 거기까지 얼마나 걸릴까요?', 'How|long|will|it|take|to|get|there|with|traffic']
  );

  add(
    'e104', 104, 'travel', 7, '렌터카 빌리기', '여행지에서 차가 필요할 때',
    'I’d like to rent a car for three days.', '사흘 동안 차를 빌리고 싶어요.',
    'aɪd laɪk tə rent ə kɑːr fər θriː deɪz',
    [['rent', '빌리다'], ['for three days', '사흘 동안']],
    'rent는 돈을 내고 빌리는 것이에요. borrow는 무료로 빌리는 경우가 많아요.',
    '보험을 함께 물을 때 Does that include insurance?',
    'I’d like to rent a car for the weekend.', '주말 동안 차를 빌리고 싶어요.',
    ['사흘 동안 차를 빌리고 싶어요.', 'I’d like to rent a car {} three days.', 'for', '동안'],
    ['주말 동안 차를 빌리고 싶어요.', 'I’d|like|to|rent|a|car|for|the|weekend']
  );

  add(
    'e105', 105, 'travel', 4, '식당 예약하기', '전화나 프런트에서 자리를 잡을 때',
    'I’d like to book a table for four at seven.', '일곱 시에 네 명 자리를 예약하고 싶어요.',
    'aɪd laɪk tə bʊk ə ˈteɪbl fər fɔːr æt ˈsevən',
    [['book a table', '자리를 예약하다'], ['for four', '네 명']],
    'book a table은 식당 자리를 예약한다는 뜻이에요. for four는 인원, at seven은 시간이에요.',
    '이름을 말할 때 The reservation is under Kim.이라고 해요.',
    'I’d like to book a table for two at eight.', '여덟 시에 두 명 자리를 예약하고 싶어요.',
    ['일곱 시에 네 명 자리를 예약하고 싶어요.', 'I’d like to book a table {} four at seven.', 'for', '위해'],
    ['여덟 시에 두 명 자리를 예약하고 싶어요.', 'I’d|like|to|book|a|table|for|two|at|eight']
  );

  add(
    'e106', 106, 'travel', 7, '알레르기 말하기', '음식을 주문하기 전에',
    'I’m allergic to peanuts.', '저는 땅콩 알레르기가 있어요.',
    'aɪm əˈlɜːrdʒɪk tə ˈpiːnʌts',
    [['be allergic to', '~에 알레르기가 있다'], ['peanuts', '땅콩']],
    'allergic to 뒤에는 알레르기를 일으키는 대상이 와요. to를 꼭 붙여요.',
    '주문할 때 Does this contain peanuts?라고 확인해요.',
    'I’m allergic to shellfish.', '저는 조개류 알레르기가 있어요.',
    ['저는 땅콩 알레르기가 있어요.', 'I’m allergic {} peanuts.', 'to', '~에'],
    ['저는 조개류 알레르기가 있어요.', 'I’m|allergic|to|shellfish']
  );

  add(
    'e107', 107, 'travel', 4, '음료 재료 바꾸기', '카페에서 우유 종류를 바꿀 때',
    'Could I get that with oat milk instead?', '그거 우유 대신 오트밀로 바꿔 주시겠어요?',
    'kʊd aɪ ɡet ðæt wɪð oʊt mɪlk ɪnˈsted',
    [['instead', '대신'], ['oat milk', '오트 밀크']],
    'with oat milk instead는 원래 재료 대신 다른 것을 달라는 말이에요.',
    '얼음 양을 조절할 때 with less ice라고 해요.',
    'Could I get a latte with oat milk instead?', '라떼를 오트 밀크로 바꿔 주시겠어요?',
    ['우유 대신 오트밀로 바꿔 주시겠어요?', 'Could I get that with oat milk {}?', 'instead', '대신'],
    ['라떼를 오트 밀크로 바꿔 주시겠어요?', 'Could|I|get|a|latte|with|oat|milk|instead']
  );

  add(
    'e108', 108, 'daily', 7, '계산 나누기', '친구들과 식사 후 계산할 때',
    'Let’s split the bill.', '계산은 나눠서 하죠.',
    'lets splɪt ðə bɪl',
    [['split the bill', '계산을 나누다'], ['let’s', '~하자']],
    'split the bill은 계산을 똑같이 나누는 것이에요. 각자 먹은 만큼 내는 건 separate checks예요.',
    '한 명이 대신 낼 때 I’ll get this one.이라고 해요.',
    'Let’s split the bill evenly.', '계산은 똑같이 나눠서 하죠.',
    ['계산은 나눠서 하죠.', 'Let’s {} the bill.', 'split', '나누다'],
    ['계산은 똑같이 나눠서 하죠.', 'Let’s|split|the|bill|evenly']
  );

  add(
    'e109', 109, 'travel', 7, '시장에서 흥정하기', '시장에서 가격을 깎고 싶을 때',
    'Can you give me a discount?', '깎아 주실 수 있나요?',
    'kæn ju ɡɪv mi ə ˈdɪskaʊnt',
    [['discount', '할인'], ['give', '주다']],
    'give me a discount는 가격을 깎아 달라는 직접적인 말이에요. 시장에서 흥정할 때 써요.',
    '조금 더 부드럽게 Is there any discount?라고 해요.',
    'Can you give me a discount if I buy two?', '두 개 사면 깎아 주실 수 있나요?',
    ['깎아 주실 수 있나요?', 'Can you give me a {}?', 'discount', '할인'],
    ['두 개 사면 깎아 주실 수 있나요?', 'Can|you|give|me|a|discount|if|I|buy|two']
  );

  add(
    'e110', 110, 'travel', 4, '사이즈 교환하기', '옷이 맞지 않아 다른 사이즈로 바꿀 때',
    'Can I exchange this for a different size?', '이거 다른 사이즈로 교환할 수 있나요?',
    'kæn aɪ ɪksˈtʃeɪndʒ ðɪs fər ə ˈdɪfrənt saɪz',
    [['exchange', '교환하다'], ['size', '사이즈']],
    'exchange A for B는 A를 B로 바꾼다는 뜻이에요. 환불은 refund예요.',
    '영수증을 보이며 I have the receipt.라고 해요.',
    'Can I exchange this for a larger size?', '이거 더 큰 사이즈로 교환할 수 있나요?',
    ['이거 다른 사이즈로 교환할 수 있나요?', 'Can I exchange this for a different {}?', 'size', '사이즈'],
    ['이거 더 큰 사이즈로 교환할 수 있나요?', 'Can|I|exchange|this|for|a|larger|size']
  );

  add(
    'e111', 111, 'daily', 4, '미용실에서 다듬기', '머리 끝만 정리하고 싶을 때',
    'Just a trim, please.', '그냥 다듬기만 해 주세요.',
    'dʒʌst ə trɪm pliːz',
    [['trim', '다듬기'], ['just', '그냥']],
    'a trim은 끝만 조금 다듬는 것이에요. 많이 자르지 말라고 할 때 just를 붙여요.',
    '길이를 말할 때 About an inch off.라고 해요.',
    'Just a trim, please. About an inch off.', '그냥 다듬어 주세요. 한 인치 정도만요.',
    ['그냥 다듬기만 해 주세요.', 'Just a {}, please.', 'trim', '다듬기'],
    ['그냥 다듬어 주세요. 한 인치 정도만요.', 'Just|a|trim|please|About|an|inch|off']
  );

  add(
    'e112', 112, 'travel', 4, '예약 확인하기', '식당이나 호텔에서 예약을 말할 때',
    'I have a reservation under Kim.', '김이라는 이름으로 예약했어요.',
    'aɪ hæv ə ˌrezərˈveɪʃən ˈʌndər kɪm',
    [['reservation', '예약'], ['under', '~라는 이름으로']],
    'under + 이름은 예약이 그 이름으로 잡혀 있다는 뜻이에요.',
    '예약 시간을 붙일 때 for seven o’clock이라고 해요.',
    'I have a reservation under Kim for seven o’clock.', '일곱 시로 김이라는 이름에 예약했어요.',
    ['김이라는 이름으로 예약했어요.', 'I have a reservation {} Kim.', 'under', '아래에'],
    ['일곱 시로 김이라는 이름에 예약했어요.', 'I|have|a|reservation|under|Kim|for|seven|o’clock']
  );

  add(
    'e113', 113, 'daily', 7, '병원 예약하기', '진료를 받고 싶어 전화할 때',
    'I’d like to make an appointment.', '진료 예약을 하고 싶어요.',
    'aɪd laɪk tə meɪk ən əˈpɔɪntmənt',
    [['make an appointment', '예약하다'], ['appointment', '예약']],
    'make an appointment는 병원이나 상담 예약을 잡는다는 뜻이에요.',
    '급하면 It’s a bit urgent.라고 덧붙여요.',
    'I’d like to make an appointment for next week.', '다음 주로 진료 예약을 하고 싶어요.',
    ['진료 예약을 하고 싶어요.', 'I’d like to make an {}.', 'appointment', '예약'],
    ['다음 주로 진료 예약을 하고 싶어요.', 'I’d|like|to|make|an|appointment|for|next|week']
  );

  add(
    'e114', 114, 'daily', 4, '약국에서 약 묻기', '두통이 심해 약국에 들렀을 때',
    'Do you have anything for a headache?', '두통에 먹는 약 있나요?',
    'du ju hæv ˈeniθɪŋ fər ə ˈhedeɪk',
    [['anything for', '~에 쓸 것'], ['headache', '두통']],
    'anything for + 증상은 그 증상에 쓸 약이 있는지 묻는 표현이에요.',
    '처방전이 필요 없다고 확인할 때 Is it over the counter?라고 해요.',
    'Do you have anything for a sore throat?', '목이 아플 때 먹는 약 있나요?',
    ['두통에 먹는 약 있나요?', 'Do you have anything for a {}?', 'headache', '두통'],
    ['목이 아플 때 먹는 약 있나요?', 'Do|you|have|anything|for|a|sore|throat']
  );

  add(
    'e115', 115, 'daily', 7, '헬스장 등록 고민', '새 헬스장 가격과 조건을 물을 때',
    'I’m thinking about signing up for a membership.', '회원권 등록을 고민 중이에요.',
    'aɪm ˈθɪŋkɪŋ əˈbaʊt ˈsaɪnɪŋ ʌp fər ə ˈmembərʃɪp',
    [['sign up', '등록하다'], ['membership', '회원권']],
    'sign up for + 명사는 등록한다는 뜻이에요. thinking about -ing는 아직 고민 중이라는 말이에요.',
    '가격을 물을 때 How much is the monthly fee?',
    'I’m thinking about signing up for a three-month membership.', '석 달짜리 회원권 등록을 고민 중이에요.',
    ['회원권 등록을 고민 중이에요.', 'I’m thinking about signing {} for a membership.', 'up', '위로'],
    ['석 달짜리 회원권 등록을 고민 중이에요.', 'I’m|thinking|about|signing|up|for|a|three-month|membership']
  );

  add(
    'e116', 116, 'daily', 7, '이사한다고 말하기', '친구에게 이사 소식을 전할 때',
    'I’m moving to a new place next month.', '다음 달에 새집으로 이사해요.',
    'aɪm ˈmuːvɪŋ tə ə nuː pleɪs nekst mʌnθ',
    [['move', '이사하다'], ['a new place', '새 집']],
    'move to + 장소는 그곳으로 이사한다는 뜻이에요. move in은 입주하다예요.',
    '도와줄 사람을 구할 때 Could you help me move?라고 해요.',
    'I’m moving to a new apartment next month.', '다음 달에 새 아파트로 이사해요.',
    ['다음 달에 새집으로 이사해요.', 'I’m moving to a new place next {}.', 'month', '달'],
    ['다음 달에 새 아파트로 이사해요.', 'I’m|moving|to|a|new|apartment|next|month']
  );

  add(
    'e117', 117, 'daily', 7, '층간 소음 부탁', '윗집 소리가 커서 이웃에게 부탁할 때',
    'Could you keep the noise down after ten?', '열 시 이후에는 소리를 줄여 주시겠어요?',
    'kʊd ju kiːp ðə nɔɪz daʊn ˈæftər ten',
    [['keep the noise down', '소리를 줄이다'], ['after ten', '열 시 이후']],
    'keep the noise down은 소리를 낮춰 달라는 부탁이에요. keep it down이 더 짧아요.',
    '조금 더 부드럽게 Would you mind keeping it down?이라고 해요.',
    'Could you keep the noise down after ten at night?', '밤 열 시 이후에는 소리를 줄여 주시겠어요?',
    ['열 시 이후에는 소리를 줄여 주시겠어요?', 'Could you keep the {} down after ten?', 'noise', '소리'],
    ['밤 열 시 이후에는 소리를 줄여 주시겠어요?', 'Could|you|keep|the|noise|down|after|ten|at|night']
  );

  add(
    'e118', 118, 'daily', 7, '인터넷 설치 일정', '설치 기사에게 방문 시간을 물을 때',
    'When can you come and install it?', '언제 오셔서 설치해 주실 수 있나요?',
    'wen kæn ju kʌm ænd ɪnˈstɔːl ɪt',
    [['come and install', '와서 설치하다'], ['when', '언제']],
    'come and install은 와서 설치한다는 뜻이에요. come to install도 같은 뜻이에요.',
    '오전·오후를 정할 때 In the morning would work.이라고 해요.',
    'When can you come and install the internet?', '언제 오셔서 인터넷을 설치해 주실 수 있나요?',
    ['언제 오셔서 설치해 주실 수 있나요?', 'When can you come and {} it?', 'install', '설치하다'],
    ['언제 오셔서 인터넷을 설치해 주실 수 있나요?', 'When|can|you|come|and|install|the|internet']
  );

  add(
    'e119', 119, 'daily', 7, '휴대폰 액정 고장', '수리점에서 휴대폰 상태를 말할 때',
    'My phone screen is cracked.', '제 휴대폰 액정이 깨졌어요.',
    'maɪ foʊn skriːn ɪz krækt',
    [['screen', '화면'], ['cracked', '금이 간']],
    'cracked는 금이 가거나 깨진 상태예요. broken은 완전히 망가진 느낌이에요.',
    '수리 가능한지 물을 때 Can this be repaired?라고 해요.',
    'My phone screen is cracked. Can it be repaired?', '제 휴대폰 액정이 깨졌어요. 수리할 수 있나요?',
    ['제 휴대폰 액정이 깨졌어요.', 'My phone screen is {}.', 'cracked', '금이 간'],
    ['제 휴대폰 액정이 깨졌어요. 수리할 수 있나요?', 'My|phone|screen|is|cracked|Can|it|be|repaired']
  );

  add(
    'e120', 120, 'daily', 4, '날씨 보고 약속하기', '야외 약속을 날씨에 맞춰 잡을 때',
    'Let’s grab lunch if the weather clears up.', '날씨가 갠다면 점심 먹으러 가자.',
    'lets ɡræb lʌntʃ ɪf ðə ˈweðər klɪrz ʌp',
    [['grab lunch', '점심을 먹다'], ['clear up', '개다']],
    'grab lunch는 가볍게 점심을 먹는다는 뜻이에요. clear up은 날씨가 개다예요.',
    '시간을 붙일 때 around noon을 붙여요.',
    'Let’s grab lunch around noon if the weather clears up.', '날씨가 갠다면 정오쯤 점심 먹으러 가자.',
    ['날씨가 갠다면 점심 먹으러 가자.', 'Let’s grab lunch if the weather {} up.', 'clears', '개다'],
    ['날씨가 갠다면 정오쯤 점심 먹으러 가자.', 'Let’s|grab|lunch|around|noon|if|the|weather|clears|up']
  );
})();
