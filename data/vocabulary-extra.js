// Three distinct situations per word for recall plus a read-aloud example.
// Keep the explicit ID stable even if rows are reordered. The review sentence
// and speaking exercise belong to the same vocabulary item.
(() => {
  // Only flag a confusion when this exact form was entered. These distinctions
  // apply to both the initial and spaced-recall blanks.
  const confusions = {
    v163: ['scissor', '가위 한 자루도 scissors라고 해요.'],
    v164: ['leftover', '남은 음식을 명사로 통틀어 말할 때는 복수형 leftovers를 써요.'],
    v170: ['errand', '이 문장에서는 여러 볼일을 가리켜요. 복수형을 써 보세요.'],
    v194: ['custom', 'custom은 관습을 뜻할 수 있어요. 세관은 customs예요.'],
    v196: ['direction', '길을 묻거나 경로를 안내할 때는 보통 복수형 directions를 써요.'],
    v202: [
      'complementary',
      'complementary는 서로 보완해 준다는 뜻이에요. 무료 서비스는 complimentary로 표현해요.',
    ],
    v217: ['feedbacks', '의견을 통틀어 가리키는 feedback에는 보통 복수형 s를 붙이지 않아요.'],
    v222: ['approve of', '공식적으로 결재하는 상황이에요. approve of는 개인적인 찬성에 가까워요.'],
    v237: ['apology', 'apology는 명사예요. 여기에는 사과하는 행동을 나타내는 동사가 필요해요.'],
    v242: ['advise', 'advise는 조언한다는 뜻의 동사예요. 여기에는 명사 advice가 필요해요.'],
    v245: ['rely', '의지하는 대상 앞에는 rely on을 한 묶음으로 써요.'],
    v250: ['confide', '속마음을 털어놓는 상대를 말할 때는 confide in을 써요.'],
    v255: [
      'boring',
      '누군가 지루함을 느낀다는 뜻이라 bored가 어울려요. boring은 남을 지루하게 만드는 쪽이에요.',
    ],
    v256: ['exciting', '신이 난 사람이 주어예요. 이런 감정은 excited로 말해요.'],
    v258: ['worry', '여기서는 be동사 뒤에 걱정하는 상태를 나타내는 worried를 써요.'],
    v262: [
      'embarrassing',
      '민망해하는 사람이 주어예요. embarrassing은 민망함을 유발하는 상황에 어울려요.',
    ],
    v266: [
      'frustrating',
      '답답함을 느끼는 사람이 주어예요. frustrating은 답답함을 유발하는 대상에 써요.',
    ],
    v269: ['overwhelming', '감정이나 일이 벅차게 느껴지는 쪽에는 overwhelmed를 써요.'],
    v277: ['borrow', '빌려주는 쪽이 주어이므로 lend가 필요해요.'],
    v278: ['learn', '다른 사람에게 무언가를 알려 주는 쪽이 주어예요. teach가 어울려요.'],
    v280: ['lasts', 'does나 should 뒤에는 동사원형을 써요.'],
    v281: ['other', '여기서는 하나를 더 권하거나 요청해요. 단수 명사 앞에 another를 써요.'],
    v282: ['most', '거의 어떤 일이 일어나거나 거의 모두라는 뜻은 almost로 표현해요.'],
    v283: ['quite', 'quite는 꽤라는 뜻이에요. 조용하다는 quiet으로 적어요.'],
    v284: ['quiet', 'quiet은 조용하다는 형용사예요. 여기서는 정도를 강조하는 부사 quite가 필요해요.'],
    v285: ['actual', 'actual은 명사를 꾸미는 형용사예요. 동사와 쓰는 부사 actually를 떠올려 보세요.'],
    v287: [
      'attend to',
      'attend to는 일을 돌보거나 처리하는 쪽이에요. 행사 참석에는 attend 뒤에 행사명을 바로 붙여요.',
    ],
    v288: ['discuss about', 'discuss는 주제 앞에 about을 붙이지 않아요. talk about과 구분해 보세요.'],
    v289: ['remember', '스스로 기억하는 일은 remember, 상대에게 떠올리게 하는 일은 remind라고 해요.'],
    v291: ['except', '초대나 사과를 받아들인다는 동사는 accept예요.'],
    v292: ['accept', 'accept는 받아들인다는 동사예요. 제외할 대상을 소개할 때는 except를 써요.'],
    v293: [
      'effect',
      '영향을 주는 동사로는 affect가 어울려요. effect를 동사로 쓰면 변화를 일으키거나 이루어 낸다는 뜻이에요.',
    ],
    v294: ['affect', '여기서는 효과나 영향이라는 명사 effect가 어울려요.'],
    v295: ['sensible', 'sensible은 판단이 합리적이라는 말이에요. 자극에 민감하다면 sensitive를 써요.'],
    v296: ['sensitive', '민감한 성질을 뜻하는 sensitive와 판단이 현명하다는 sensible을 구분해요.'],
    v297: ['economical', '경제 전반을 이야기하고 있어요. economic을 써요.'],
    v298: ['economic', '비용을 아낄 수 있다는 뜻으로는 economical이 자연스러워요.'],
    v299: [
      'compliment',
      '칭찬한다는 말은 compliment예요. 여기서는 서로 잘 맞고 보완하는 관계를 말해요.',
    ],
    v300: ['complement', 'complement는 보완해 주는 것이에요. 칭찬은 가운데 i가 있는 compliment로 써요.'],
  };
  const alternatives = {
    v179: {
      sturdy:
        'sturdy도 튼튼함을 말해요. 이번에는 오래 사용해도 견디는 성질을 d로 시작하는 단어로 표현해 보세요.',
    },
    v199: {
      picturesque:
        'picturesque도 그림같이 아름다운 풍경을 잘 묘사해요. 이번에는 s로 시작하는 단어를 써 보세요.',
    },
    v202: {
      free: 'free도 무료라는 뜻이에요. 서비스 안내에서 자주 쓰는 c로 시작하는 표현을 떠올려 보세요.',
    },
    v288: {
      'talk about': 'talk about도 자연스러워요. 이번에는 전치사가 필요 없는 동사 하나로 바꿔 보세요.',
    },
    v296: { wise: 'wise도 현명한 판단을 잘 표현해요. 이번에는 s로 시작하는 단어로 말해 보세요.' },
  };

  function korean(marked) {
    const [before, hl, after] = marked.split(/[\[\]]/);
    return { ko: before + hl + after, hl };
  }

  function add(
    [id, level, answer, ipa, pos, mean],
    [situation, prompt, en],
    [altSit, altKo, alt],
    [reviewSit, recall, reviewEn],
    [ex, exKo],
    tip,
    acceptedAnswers = []
  ) {
    VPACK[id] = pack;
    TIPS[id] = tip;
    const confusion = confusions[id];
    VOCAB.push({
      id,
      pack,
      level,
      answer,
      ipa,
      pos,
      mean,
      acceptedAnswers,
      src: '[어휘 출처] ' + situation,
      ...korean(prompt),
      en,
      altSit,
      altKo,
      alt,
      ex,
      exKo,
      cmp: [{ w: answer, ok: true, d: mean }],
      mistakes: confusion && { [confusion[0]]: confusion[1] },
      alternatives: alternatives[id],
      review: { ...korean(recall), en: reviewEn, situation: reviewSit },
    });
  }

  let pack;

  // 생활
  pack = 'daily';
  add(
    ['v156', 4, 'laundry', 'ˈlɔːndri', '명사', '세탁물, 빨래'],
    ['주말 집안일', '토요일에 [빨래]를 해.', 'I do {} on Saturdays.'],
    ['비가 오기 전에 가족에게 부탁하며', '널어 둔 빨래 좀 걷어 줄래?', 'Can you bring in the laundry?'],
    ['밀린 집안일', '[빨래]가 한가득 쌓였어.', "There's a huge pile of {}."],
    ["Don't mix the wet laundry with the dry clothes.", '젖은 빨래를 마른 옷과 섞지 마.'],
    '세탁물 전체를 한 덩어리로 보고 a load of laundry라고 해요.'
  );
  add(
    ['v157', 5, 'groceries', 'ˈɡroʊsəriz', '복수 명사', '식료품과 생필품'],
    ['장 본 뒤', '차에 [장 본 것들]을 두고 왔어.', 'I left the {} in the car.'],
    ['장을 보고 집에 돌아와서', '누가 장 본 거 정리할래?', "Who'll put the groceries away?"],
    ['한 주 생활비 점검', '매주 [식료품]에 얼마를 써?', 'How much do you spend on {} each week?'],
    ['We get our groceries delivered on Fridays.', '우리는 금요일에 장 본 물건을 배달받아.'],
    '가게는 a grocery store, 거기서 사 온 물건은 groceries라고 해요.'
  );
  add(
    ['v158', 4, 'charger', 'ˈtʃɑːrdʒər', '명사', '충전기'],
    ['휴대폰 배터리 부족', '네 [충전기] 좀 빌려도 돼?', 'Can I borrow your {}?'],
    ['휴대폰을 충전하다가', '충전기가 너무 뜨거워.', 'My charger is too hot.'],
    ['노트북 구성품 확인', '이 노트북에는 [충전기]가 딸려 와?', 'Does this laptop come with a {}?'],
    ['I keep a spare charger at work.', '회사에 여분의 충전기를 두고 써.'],
    'charge는 충전하다, charger는 충전하는 기기예요.'
  );
  add(
    ['v159', 4, 'sink', 'sɪŋk', '명사', '싱크대, 세면대'],
    ['손님이 컵을 돌려줄 때', '컵은 [싱크대]에 넣어 둬.', 'Leave the cup in the {}.'],
    ['욕실 수리를 요청하며', '세면대 아래가 새고 있어.', "There's a leak under the sink."],
    ['식사 후 부엌 풍경', '[싱크대]에 설거지할 그릇이 가득했어.', 'The {} was full of dirty dishes.'],
    ['I dropped my ring in the sink.', '세면대에 반지를 떨어뜨렸어.'],
    '주방의 싱크대와 욕실의 세면대 모두 sink라고 할 수 있어요.'
  );
  add(
    ['v160', 4, 'blanket', 'ˈblæŋkɪt', '명사', '담요'],
    ['거실에서 잠이 들 때', '소파 위에 [담요]가 있어.', "There's a {} on the couch."],
    ['비행기에서 추울 때', '담요 하나 더 주시겠어요?', 'Could I have another blanket?'],
    ['공원 나들이', '우리는 풀밭에 [담요]를 펼쳤어.', 'We spread a {} on the grass.'],
    ['I wrapped the puppy in a warm blanket.', '강아지를 따뜻한 담요로 감쌌어.'],
    '몸을 덮을 때 cover yourself with a blanket이라고 해요.'
  );
  add(
    ['v161', 5, 'faucet', 'ˈfɔːsɪt', '명사', '수도꼭지'],
    ['수리 요청', '주방 [수도꼭지]에서 물이 똑똑 떨어져.', 'The kitchen {} is dripping.'],
    ['양치 중 물이 계속 나올 때', '수도꼭지 좀 잠가 줘.', 'Please turn off the faucet.'],
    [
      '주방 수리 견적',
      '새 [수도꼭지] 설치하는 데 얼마나 들어요?',
      'How much does it cost to install a new {}?',
    ],
    ['No water came out of the faucet.', '수도꼭지에서 물이 안 나왔어.'],
    '미국식 영어에서 faucet을 흔히 쓰고 영국에서는 tap을 많이 써요.',
    ['tap']
  );
  add(
    ['v162', 4, 'trash', 'træʃ', '명사', '쓰레기'],
    ['분리수거', '나가는 길에 [쓰레기] 좀 버려 줘.', 'Take out the {} on your way out.'],
    ['잃어버린 물건을 찾아서', '그거 쓰레기통에서 찾았어.', 'I found it in the trash.'],
    ['해변 청소', '해변 곳곳에 [쓰레기]가 있었어.', 'There was {} all over the beach.'],
    ['The city collects trash on Mondays.', '시에서 월요일마다 쓰레기를 수거해.'],
    '미국식 표현 take out the trash는 집 밖으로 쓰레기를 내다 버린다는 뜻이에요.',
    ['garbage', 'rubbish']
  );
  add(
    ['v163', 4, 'scissors', 'ˈsɪzərz', '복수 명사', '가위'],
    ['포장지 자르기', '이 [가위]는 잘 안 들어.', 'These {} are dull.'],
    ['선물을 포장하다가', '가위 어디 있어?', 'Where are the scissors?'],
    ['문구점에서 장보기', '[가위] 한 자루를 샀어.', 'I bought a pair of {}.'],
    ['Cut the ribbon with scissors.', '가위로 리본을 자르세요.'],
    '가위 한 자루도 scissors로 쓰고 한 자루임을 강조할 때 a pair of를 붙여요.'
  );
  add(
    ['v164', 5, 'leftovers', 'ˈlɛftoʊvərz', '복수 명사', '먹고 남은 음식'],
    ['저녁 메뉴', '오늘 밤은 [남은 음식]을 먹자.', "Let's have {} tonight."],
    ['집에서 점심을 챙기며', '남은 음식 데워 줄까?', 'Should I heat up the leftovers?'],
    ['식당에서 포장 부탁', '[남은 음식]을 집에 가져가도 될까요?', 'Can I take the {} home?'],
    ['I made soup with the leftovers.', '남은 음식으로 수프를 만들었어.'],
    '명사 leftovers와 명사 앞에서 쓰는 leftover pizza를 비교해 보세요.'
  );
  add(
    ['v165', 6, 'detergent', 'dɪˈtɝːdʒənt', '명사', '세제'],
    ['세탁기 사용법', '[세제]는 얼마나 넣어야 해요?', 'How much {} should I use?'],
    ['장보기 목록을 만들며', '세탁 세제가 더 필요해.', 'We need more laundry detergent.'],
    ['무향 제품 고르기', '이 [세제]는 향이 없어요.', 'This {} has no scent.'],
    ['The stain came out with a little detergent.', '세제를 조금 쓰니 얼룩이 빠졌어.'],
    '세탁 세제는 laundry detergent, 식기세척기 세제는 dishwasher detergent예요.'
  );
  add(
    ['v166', 6, 'drain', 'dreɪn', '명사', '배수구'],
    ['막힌 욕실', '샤워실 [배수구]가 막혔어.', 'The shower {} is clogged.'],
    ['손을 씻다가', '반지가 배수구로 빠졌어.', 'My ring went down the drain.'],
    ['주방 사용 수칙', '[배수구]에 기름을 붓지 마세요.', "Don't pour oil down the {}."],
    ['Hair was blocking the drain.', '머리카락이 배수구를 막고 있었어.'],
    'down the drain은 배수구로 흘러가는 방향을 나타내요.'
  );
  add(
    ['v167', 6, 'outlet', 'ˈaʊtlɛt', '명사', '전기 콘센트'],
    ['카페에서 전원 찾기', '여기 근처에 [콘센트]가 있나요?', 'Is there a power {} nearby?'],
    ['책상 옆에서 휴대폰을 충전하려고', '이 콘센트는 작동하지 않아.', "This outlet doesn't work."],
    [
      '방에 조명 설치하기',
      '책상 뒤 [콘센트]에 전등을 꽂아 줘.',
      'Plug the lamp into the {} behind the desk.',
    ],
    ['The hotel room had only one electrical outlet.', '호텔 방에는 콘센트가 하나뿐이었어.'],
    '벽에 있는 콘센트는 미국에서 outlet, 영국에서는 socket이라고 흔히 말해요.',
    ['socket']
  );
  add(
    ['v168', 6, 'kettle', 'ˈkɛtəl', '명사', '주전자'],
    ['차 준비', '[주전자]에 물을 반만 채워 줘.', 'Fill the {} halfway with water.'],
    ['손님에게 차를 내오며', '찻물 올려 놓을게.', "I'll put the kettle on."],
    ['가전제품 기능 소개', '전기 [주전자]가 자동으로 꺼져요.', 'The electric {} turns itself off.'],
    ['Steam rose from the kettle.', '주전자에서 김이 피어올랐어.'],
    '물을 끓이는 kettle과 차를 우려내는 teapot은 쓰임이 달라요.'
  );
  add(
    ['v169', 5, 'spill', 'spɪl', '동사', '액체를 쏟다'],
    ['출근길 커피', '커피 [쏟지] 않게 조심해.', 'Be careful not to {} your coffee.'],
    ['옷에 젖은 자국을 보고', '내 셔츠에 물 쏟았어?', 'Did you spill water on my shirt?'],
    [
      '아이에게 음료를 맡길 때',
      '걔가 이걸 들고 가면 주스를 [쏟을]지도 몰라.',
      'He might {} the juice if he carries this.',
    ],
    ['I always spill soup when I use this spoon.', '이 숟가락을 쓰면 꼭 수프를 흘려.'],
    '액체를 어디에 쏟았는지는 spill 뒤에 액체를 쓰고 on으로 이어요.'
  );
  add(
    ['v170', 7, 'errands', 'ˈɛrəndz', '복수 명사', '밖에 나가 처리할 볼일'],
    ['주말 계획', '점심 전에 [볼일] 몇 가지 봐야 해.', 'I need to run a few {} before lunch.'],
    ['친구가 어디냐고 묻자', '나 지금 볼일 보러 나와 있어.', "I'm out running errands."],
    [
      '가족끼리 역할 분담',
      '우리는 [볼일]을 나눠서 시간을 아꼈어.',
      'We saved time by splitting up the {}.',
    ],
    ['She runs errands for her neighbor.', '그녀는 이웃의 심부름을 해 줘.'],
    'run errands는 은행, 우체국, 마트 등에 가서 볼일을 처리한다는 표현이에요.'
  );
  add(
    ['v171', 7, 'rinse', 'rɪns', '동사', '물로 헹구다'],
    ['과일 손질', '먹기 전에 포도를 [헹궈] 주세요.', 'Please {} the grapes before eating them.'],
    ['물 마실 컵을 골라 들고', '컵부터 헹궈도 될까?', 'Can I rinse the cup first?'],
    ['머리 감는 순서', '샴푸를 깨끗이 [헹궈 내]세요.', 'Make sure you {} out all the shampoo.'],
    ['Rinse the rice under cold water.', '쌀을 찬물에 헹구세요.'],
    '동사 rinse는 주로 물로 가볍게 씻거나 비눗물을 헹궈 내는 동작이에요.'
  );
  add(
    ['v172', 5, 'fold', 'foʊld', '동사', '접다'],
    ['수건 정리', '수건 [개는] 것 좀 도와줄래?', 'Can you help me {} the towels?'],
    ['종이접기를 가르치며', '종이를 반으로 접으세요.', 'Fold the paper in half.'],
    ['차에 짐 싣기', '이 유모차는 어떻게 [접어요]?', 'How do I {} this stroller?'],
    ['Fold the map along the dotted lines.', '점선을 따라 지도를 접으세요.'],
    '빨래를 갤 때도 접는 동작을 가리키는 fold를 써요.'
  );
  add(
    ['v173', 7, 'unplug', 'ʌnˈplʌɡ', '동사', '플러그를 뽑다'],
    ['외출 전 안전 확인', '다리미 [플러그 뽑는] 거 잊지 마.', "Don't forget to {} the iron."],
    ['인터넷 연결을 점검하며', '이제 공유기 전원선을 뽑아도 돼?', 'Can I unplug the router now?'],
    [
      '전자제품 사용 안내',
      '청소하기 전에 반드시 기기의 [플러그를 뽑으세요].',
      'Always {} the appliance before cleaning it.',
    ],
    ['I usually unplug my phone at breakfast.', '나는 대개 아침을 먹을 때 휴대폰 충전선을 뽑아.'],
    '전원을 끄는 turn off와 플러그를 직접 뽑는 unplug를 구분해요.'
  );
  add(
    ['v174', 8, 'clutter', 'ˈklʌtər', '명사', '어지럽게 쌓인 잡동사니'],
    ['책상 정리', '이 [잡동사니] 때문에 집중이 안 돼.', "I can't focus with all this {}."],
    ['갑자기 찾아온 친구를 맞으며', '어수선한 건 좀 봐줘.', 'Please excuse the clutter.'],
    [
      '수납공간 늘리기',
      '선반을 더 달면 [잡동사니]를 줄이는 데 도움이 돼요.',
      'Extra shelves help reduce {}.',
    ],
    ['I cleared the clutter off my desk.', '책상 위 잡동사니를 치웠어.'],
    '여러 물건이 뒤섞인 상태를 통틀어 clutter라고 불러요.'
  );
  add(
    ['v175', 8, 'thaw', 'θɔː', '동사', '해동하다, 녹다'],
    ['저녁 준비', '닭고기를 냉장실에서 [해동해] 주세요.', 'Please {} the chicken in the fridge.'],
    ['냉동실에서 식재료를 꺼내며', '이거 녹는 데 얼마나 걸려?', 'How long will this take to thaw?'],
    ['따뜻한 봄날', '햇살이 비치자 얼음이 [녹기] 시작했어.', 'The ice began to {} in the sun.'],
    ['Let the frozen berries thaw overnight.', '냉동 베리가 밤새 녹게 두세요.'],
    '사람이 식품을 해동할 때도 언 것이 스스로 녹을 때도 thaw를 써요.'
  );
  add(
    ['v176', 9, 'airtight', 'ˈɛrtaɪt', '형용사', '공기가 통하지 않는'],
    ['원두 보관', '원두는 [밀폐] 용기에 보관하세요.', 'Keep the beans in an {} container.'],
    ['저장 용기를 고르며', '이 병은 밀폐가 되나요?', 'Is this jar airtight?'],
    [
      '뚜껑의 구조',
      '고무 테두리가 [공기가 새지 않도록] 밀봉해 줘요.',
      'The rubber rim creates an {} seal.',
    ],
    ['The lid needs to be airtight.', '뚜껑은 공기가 통하지 않아야 해요.'],
    'airtight는 공기, watertight는 물이 통하지 않는다는 뜻이에요.'
  );
  add(
    ['v177', 10, 'perishable', 'ˈpɛrɪʃəbəl', '형용사', '상하기 쉬운'],
    ['식료품 배송', '이 상자에는 [상하기 쉬운] 식품이 들어 있어요.', 'This box contains {} food.'],
    ['여름철 식품을 보관할 때', '그 치즈는 금방 상해요.', 'That cheese is highly perishable.'],
    ['냉장 식품 안내', '[상하기 쉬운] 물건은 냉장 보관하세요.', 'Keep {} items refrigerated.'],
    ['Fresh seafood is perishable.', '신선한 해산물은 상하기 쉬워요.'],
    '보관 기한이 짧아 변질될 수 있는 식품에 자주 붙는 말이에요.'
  );
  add(
    ['v178', 10, 'mildew', 'ˈmɪlduː', '명사', '습한 곳에 피는 곰팡이'],
    ['장마철 환기', '샤워 커튼에 [곰팡이]가 폈어.', "There's {} on the shower curtain."],
    ['오래 닫아 둔 방에 들어와서', '여기서 곰팡이 냄새가 나.', 'It smells like mildew in here.'],
    [
      '욕실 관리',
      '환기를 잘하면 [곰팡이]를 예방하는 데 도움이 돼요.',
      'Good ventilation helps prevent {}.',
    ],
    ['I spotted mildew on a damp towel.', '젖은 수건에 곰팡이가 핀 걸 봤어.'],
    'mildew는 습기 찬 표면에 얇게 생긴 곰팡이를 가리킬 때 흔히 써요.',
    ['mold', 'mould']
  );
  add(
    ['v179', 9, 'durable', 'ˈdʊrəbəl', '형용사', '오래 견디는, 튼튼한'],
    ['가방 고르기', '좀 더 [튼튼한] 가방이 필요해.', 'I need a more {} bag.'],
    ['원단을 만져 보며', '이 소재 정말 튼튼해.', 'This material is very durable.'],
    [
      '집수리 자재 비교',
      '이 바닥재는 몇 년을 버틸 만큼 [튼튼해요]?',
      'Is this flooring {} enough to last for years?',
    ],
    ['The chairs are light but durable.', '그 의자는 가벼우면서도 튼튼해.'],
    '잦은 사용에도 쉽게 닳거나 망가지지 않는다는 뜻으로 durable을 써요.'
  );

  // 여행
  pack = 'travel';
  add(
    ['v180', 4, 'passport', 'ˈpæspɔːrt', '명사', '여권'],
    ['출입국 심사', '[여권]을 보여 주세요.', 'May I see your {}?'],
    ['출국 전에 유효기간을 보며', '여권이 곧 만료돼.', 'My passport expires soon.'],
    ['해외에서 분실 신고', '분실한 [여권]을 어떻게 신고하죠?', 'How do I report a lost {}?'],
    ['Keep your passport somewhere safe.', '여권은 안전한 곳에 보관해.'],
    '여권을 갱신하는 일은 renew a passport라고 해요.'
  );
  add(
    ['v181', 4, 'platform', 'ˈplætfɔːrm', '명사', '승강장'],
    ['기차 타기', '기차는 3번 [승강장]에서 출발해요.', 'The train leaves from {} three.'],
    ['역에서 전광판을 보며', '우리 어느 승강장으로 가야 하지?', 'Which platform do we need?'],
    [
      '출근길 기차역',
      '기차가 도착하자 사람들이 [승강장]에 몰려들었어.',
      'People crowded onto the {} as the train arrived.',
    ],
    ['Meet me on the platform.', '승강장에서 만나.'],
    '승강장 위에 있다고 할 때 on the platform을 써요.'
  );
  add(
    ['v182', 4, 'ticket', 'ˈtɪkɪt', '명사', '표, 입장권'],
    ['박물관 매표소', '성인용 [표] 한 장 주세요.', 'One adult {}, please.'],
    ['직원에게 입장권을 보여 주며', '내 표는 휴대폰에 있어.', 'My ticket is on my phone.'],
    [
      '관람 범위 확인',
      '이 [표]로 전시도 볼 수 있나요?',
      'Does this {} include admission to the exhibition?',
    ],
    ['The inspector checked my ticket.', '검표원이 내 표를 확인했어.'],
    '목적지나 공연을 붙일 때 a ticket to와 함께 써요.'
  );
  add(
    ['v183', 4, 'map', 'mæp', '명사', '지도'],
    ['관광 안내소', '시내 [지도] 있나요?', 'Do you have a {} of the city?'],
    ['길을 알려 주는 현지인에게', '지도에서 찍어 주실래요?', 'Could you show me on the map?'],
    ['하이킹 코스 선택', '이 [지도]에는 등산로가 세 개 나와요.', 'This {} shows three hiking trails.'],
    ['Download the map before you leave.', '떠나기 전에 지도를 내려받아.'],
    '지도에 나와 있다는 뜻으로 on the map이라고 해요.'
  );
  add(
    ['v184', 4, 'towel', 'ˈtaʊəl', '명사', '수건'],
    ['호텔 욕실', '깨끗한 [수건]을 가져다주시겠어요?', 'Could you bring me a clean {}?'],
    ['샤워하기 전에', '내 수건 아직 젖어 있어.', 'My towel is still wet.'],
    ['해변 나들이 준비', '해변에 갈 때 쓸 큰 [수건]을 챙겨.', 'Pack a large beach {}.'],
    ['I hung the towel on a hook.', '고리에 수건을 걸었어.'],
    '얼굴용은 face towel, 목욕용은 bath towel이라고 해요.'
  );
  add(
    ['v185', 4, 'entrance', 'ˈɛntrəns', '명사', '입구'],
    ['일행과 만나기', '[정문]에서 기다릴게.', "I'll wait at the main {}."],
    ['공연장 밖에서 안내원에게', '입구가 어디예요?', "Where's the entrance?"],
    [
      '공원 근처 약속 장소',
      '공원 [입구] 옆에 작은 카페가 있어요.',
      "There's a small café by the {} to the park.",
    ],
    ['The north entrance is closed today.', '오늘은 북쪽 입구가 닫혀 있어요.'],
    '장소 앞에는 the entrance to를 써서 어디로 들어가는지 밝혀요.'
  );
  add(
    ['v186', 4, 'exit', 'ˈɛɡzɪt', '명사', '출구'],
    ['지하철에서 길 찾기', '2번 [출구]로 나가세요.', 'Take {} two.'],
    ['안내 표지가 안 보여서', '비상구가 어디죠?', "Where's the emergency exit?"],
    ['운전 중 경로 이탈', '고속도로에서 나갈 [출구]를 놓쳤어.', 'We missed our {} on the highway.'],
    ["There's a gift shop near the exit.", '출구 근처에 선물 가게가 있어요.'],
    '건물과 도로에서 밖으로 나가는 곳을 모두 exit이라고 해요.'
  );
  add(
    ['v187', 4, 'menu', 'ˈmɛnjuː', '명사', '메뉴판, 메뉴'],
    ['식당 주문 준비', '영어 [메뉴판] 있을까요?', 'Do you have an English {}?'],
    ['식당을 고르며', '메뉴에 뭐가 있어?', "What's on the menu?"],
    ['단골 식당 소개', '여기 점심 [메뉴]는 매일 바뀌어요.', 'Their lunch {} changes daily.'],
    ['The waiter handed me a menu.', '직원이 내게 메뉴판을 건넸어.'],
    '메뉴에 있는 음식은 on the menu라고 해요.'
  );
  add(
    ['v188', 6, 'shuttle', 'ˈʃʌtəl', '명사', '셔틀버스'],
    ['공항 이동', '호텔 [셔틀버스]는 무료인가요?', 'Is the hotel {} free?'],
    ['호텔에 늦게 도착해서', '마지막 셔틀버스를 탔어.', 'I caught the last shuttle.'],
    [
      '리조트 교통편 확인',
      '해변까지 [셔틀버스]가 얼마나 자주 다녀요?',
      'How often does the {} run to the beach?',
    ],
    ['The shuttle stops at both terminals.', '셔틀버스는 두 터미널에 모두 서요.'],
    '두 지점을 정기적으로 오가는 교통편을 가리켜요.',
    ['shuttle bus']
  );
  add(
    ['v189', 6, 'fare', 'fɛr', '명사', '교통 요금'],
    ['택시비 묻기', '공항까지 택시 [요금]이 얼마죠?', "What's the taxi {} to the airport?"],
    ['대중교통비를 비교하다가', '요금이 또 올랐어.', 'The fare went up again.'],
    ['버스 결제 수단', '버스 [요금]은 카드로 낼 수 있어요?', 'Can I pay the bus {} by card?'],
    ['Children pay half the regular fare.', '아이들은 기본요금의 절반만 내요.'],
    'fare는 이동에 내는 돈이고 ticket은 타기 위해 구입하는 표예요.'
  );
  add(
    ['v190', 7, 'roundabout', 'ˈraʊndəbaʊt', '명사', '회전교차로'],
    ['운전 중 길 안내', '[회전교차로]에서 첫 번째 출구로 나가세요.', 'Take the first exit at the {}.'],
    ['운전 중 길을 잘못 들어서', '회전교차로를 지나쳤어.', 'We drove past the roundabout.'],
    [
      '도심의 랜드마크',
      '[회전교차로] 한가운데에 분수가 있어.',
      "There's a fountain in the middle of the {}.",
    ],
    ['Slow down as you approach the roundabout.', '회전교차로에 다가가면 속도를 줄여.'],
    '회전교차로에서 몇 번째 길로 빠지는지 말할 때 서수와 exit을 함께 써요.',
    ['traffic circle']
  );
  add(
    ['v191', 6, 'transfer', 'trænsˈfɝː', '동사', '갈아타다'],
    ['지하철 환승', '어디서 [갈아타야] 하나요?', 'Where do I need to {}?'],
    ['지하철 노선도를 보고', '여기서 빨간색 노선으로 갈아타자.', "Let's transfer to the Red Line here."],
    [
      '버스 환승 조건',
      '이 표로 다른 버스로 [갈아탈] 수 있나요?',
      'Can I {} to another bus with this ticket?',
    ],
    ['You can transfer at Central Station.', '중앙역에서 갈아타면 돼요.'],
    '환승 장소는 at, 갈아타는 노선은 to로 이어요.'
  );
  add(
    ['v192', 6, 'toll', 'toʊl', '명사', '통행료'],
    ['렌터카 여행', '이 다리에 [통행료]가 있나요?', 'Is there a {} for this bridge?'],
    ['차를 몰고 요금소 근처에서', '통행료는 어디서 내요?', 'Where do I pay the toll?'],
    [
      '공항까지 비용 계산',
      '여기서부터 공항까지 [통행료]가 얼마야?',
      'How much is the {} from here to the airport?',
    ],
    ['We took a toll road to save time.', '시간을 아끼려고 유료 도로를 탔어.'],
    '유료 도로는 toll road, 요금소는 toll booth라고 해요.'
  );
  add(
    ['v193', 6, 'rental', 'ˈrɛntəl', '명사', '대여, 임대'],
    ['자전거 대여점', '자전거 [대여]료는 시간당 얼마예요?', 'How much is bike {} per hour?'],
    ['귀국 전 공항에 도착해서', '렌터카를 반납했어.', 'I returned the rental car.'],
    ['스키장 장비 대여', '스키 [대여]에 부츠도 포함되나요?', 'Does ski {} include boots?'],
    ['The rental period ends tomorrow.', '대여 기간은 내일 끝나요.'],
    '장비 이름 뒤에 rental을 붙이면 그 장비의 대여를 뜻해요.'
  );
  add(
    ['v194', 6, 'customs', 'ˈkʌstəmz', '명사', '세관'],
    ['국제선 도착', '[세관]을 통과하는 데 한 시간이 걸렸어.', 'It took an hour to get through {}.'],
    ['마중 나온 친구에게 연락하며', '세관에서 기다리고 있어.', "I'm waiting at customs."],
    ['입국 심사 후 신고', '이걸 [세관]에 신고해야 하나요?', 'Do I need to declare this at {}?'],
    ['Show your form to the customs officer.', '세관 직원에게 신고서를 보여 주세요.'],
    '세관이라는 뜻에서는 끝에 s가 있는 customs를 써요.'
  );
  add(
    ['v195', 6, 'souvenir', 'ˌsuːvəˈnɪr', '명사', '기념품'],
    ['여행의 추억', '이 자석은 제주도에서 산 [기념품]이야.', 'This magnet is a {} from Jeju.'],
    ['아이와 기념품 가게에서', '기념품 하나만 골라.', 'Pick just one souvenir.'],
    ['여행 추억 남기기', '입장권을 [기념품]으로 간직했어.', 'I kept the ticket as a {}.'],
    ["There's a souvenir shop downstairs.", '아래층에 기념품 가게가 있어.'],
    '기억하고 싶은 여행지를 말할 때 a souvenir from이 자연스러워요.'
  );
  add(
    ['v196', 6, 'directions', 'dəˈrɛkʃənz', '복수 명사', '길 안내'],
    ['약도 요청', '호텔로 가는 [길]을 알려 주시겠어요?', 'Could you give me {} to the hotel?'],
    ['낯선 골목에서 헤매다가', '누구한테 길을 물어보자.', "Let's ask someone for directions."],
    ['일행과 합류하기', '일행이 보내 준 [길 안내]를 따라갔어.', 'I followed the {} my group sent me.'],
    ['The host sent detailed directions.', '집주인이 자세한 길 안내를 보내 줬어.'],
    '경로를 물을 때 ask for directions처럼 복수형을 써요.'
  );
  add(
    ['v197', 7, 'adapter', 'əˈdæptər', '명사', '어댑터, 변환 플러그'],
    [
      '해외 전기용품 사용',
      '여기서 이걸 쓰려면 [어댑터]가 필요한가요?',
      'Do I need an {} to use this here?',
    ],
    ['호텔 프런트 직원에게', '변환 플러그 하나 빌려 주실래요?', 'Could you lend me a plug adapter?'],
    ['숙소에서 충전할 때', '[어댑터]가 콘센트에 안 맞아.', "The {} doesn't fit the outlet."],
    ['I bought a travel adapter at the airport.', '공항에서 여행용 어댑터를 샀어.'],
    'plug adapter는 플러그 모양을 맞춰 주는 장치예요. 전압 변환 기능은 별도로 확인해요.',
    ['adaptor']
  );
  add(
    ['v198', 8, 'detour', 'ˈdiːtʊr', '명사', '우회, 우회로'],
    ['도로 공사', '공사 때문에 [우회]해야 했어.', 'We had to take a {} because of construction.'],
    ['도로 폐쇄 표지판을 보며', '우회로가 얼마나 길어?', 'How long is the detour?'],
    ['즉흥 여행', '호수에 들르려고 잠깐 [돌아갔어].', 'We made a short {} to visit the lake.'],
    ['The detour added an hour to our trip.', '우회하느라 여행 시간이 한 시간 늘었어.'],
    'take a detour는 원래 길에서 벗어나 다른 길로 가는 거예요.'
  );
  add(
    ['v199', 8, 'scenic', 'ˈsiːnɪk', '형용사', '경치가 좋은'],
    ['드라이브 코스', '[경치 좋은] 길로 가자.', "Let's take the {} route."],
    ['여행 사진을 보여 주며', '기차 여행 중 경치가 참 좋았어.', 'The train ride was really scenic.'],
    [
      '해안 도로에서 쉬어 가기',
      '해안의 [경치 좋은] 곳에서 멈췄어.',
      'We stopped at a {} spot on the coast.',
    ],
    ['This is a scenic walk along the river.', '이곳은 강을 따라 경치가 좋은 산책길이에요.'],
    '경치를 감상할 수 있는 길은 scenic route라고 해요.'
  );
  add(
    ['v200', 9, 'itinerary', 'aɪˈtɪnərɛri', '명사', '여행 일정표'],
    ['일정 공유', '나한테 [여행 일정표]를 보내 줄래?', 'Can you send me the {}?'],
    ['다음 목적지를 묻다가', '일정에 뭐가 더 있어?', 'What else is on the itinerary?'],
    ['악천후로 계획 변경', '비 때문에 [여행 일정]을 바꿨어.', 'We changed our {} because of the rain.'],
    ['Our itinerary includes two nights in Busan.', '우리 일정에는 부산에서의 2박이 포함돼.'],
    '방문지와 이동 순서까지 담긴 여행 계획을 itinerary라고 해요.',
    ['travel itinerary']
  );
  add(
    ['v201', 9, 'accommodation', 'əˌkɑːməˈdeɪʃən', '명사', '숙소, 숙박'],
    ['숙박비 확인', '가격에 [숙박]도 포함되나요?', 'Is {} included in the price?'],
    ['여행 준비 상황을 공유하며', '아직 숙소를 못 구했어.', 'I still need to find accommodation.'],
    [
      '교통이 편리한 숙소 찾기',
      '역 근처에 저렴한 [숙소]가 있나요?',
      'Is there affordable {} near the station?',
    ],
    ['The school arranges accommodation for students.', '학교에서 학생들 숙소를 마련해 줘요.'],
    '영국 영어에서는 숙소를 통틀어 단수형 accommodation으로 흔히 써요.'
  );
  add(
    ['v202', 9, 'complimentary', 'ˌkɑːmpləˈmɛntəri', '형용사', '무료로 제공되는'],
    ['호텔 서비스', '객실에 [무료] 생수가 있어요.', "There's {} bottled water in the room."],
    ['호텔에서 체크인하며', '아침 식사는 무료인가요?', 'Is breakfast complimentary?'],
    ['기내 서비스', '항공사에서 [무료] 간식을 줬어.', 'The airline offered a {} snack.'],
    ['Guests receive a complimentary drink.', '투숙객에게 음료 한 잔을 무료로 드려요.'],
    '서비스 안내에서 무료라는 뜻이에요. 철자가 비슷한 complementary는 서로 보완하는 것을 가리켜요.'
  );
  add(
    ['v203', 10, 'surcharge', 'ˈsɝːtʃɑːrdʒ', '명사', '추가 요금, 할증료'],
    ['심야 택시', '자정이 지나면 [할증료]가 붙나요?', 'Is there a {} after midnight?'],
    ['추가 비용 안내를 듣고', '할증료는 얼마예요?', 'How much is the surcharge?'],
    ['항공권 가격 내역', '항공권에 유류 [할증료]가 포함돼 있었어.', 'The ticket included a fuel {}.'],
    ['A surcharge applies to weekend deliveries.', '주말 배송에는 추가 요금이 붙어요.'],
    '기본 요금에 더 붙는 금액을 surcharge라고 해요.'
  );
  add(
    ['v204', 9, 'accessible', 'əkˈsɛsəbəl', '형용사', '접근할 수 있는'],
    ['숙소 접근성', '이 호텔은 지하철로 쉽게 [갈 수 있어요].', 'The hotel is easily {} by subway.'],
    [
      '건물 안내원에게 동선을 물으며',
      '이 입구는 휠체어로 들어갈 수 있나요?',
      'Is this entrance wheelchair accessible?',
    ],
    ['섬으로 가는 교통편', '그 섬에는 배로만 [갈 수 있어].', 'The island is only {} by boat.'],
    ["We need a room that's accessible to everyone.", '누구나 접근할 수 있는 방이 필요해.'],
    '접근하는 수단에는 by, 이용할 수 있는 사람 앞에는 to를 붙여요.'
  );

  // 업무
  pack = 'biz';
  add(
    ['v205', 4, 'shift', 'ʃɪft', '명사', '근무 시간대'],
    ['근무표 확인', '내 [근무]는 여섯 시에 시작해.', 'My {} starts at six.'],
    ['저녁 모임에 갈 수 없는 이유를 말하며', '나 오늘 야간 근무야.', "I'm on the night shift today."],
    ['교대 요청', '내일 내 [근무]를 대신해 줄 수 있어?', 'Can you cover my {} tomorrow?'],
    ['We work the same shift.', '우리는 같은 시간대에 일해.'],
    '교대로 일할 때 한 사람이 맡는 시간대를 shift라고 해요.'
  );
  add(
    ['v206', 4, 'task', 'tæsk', '명사', '과업, 할 일'],
    ['할 일 목록', '이게 오늘 내 마지막 [할 일]이야.', 'This is my last {} today.'],
    ['맡은 업무를 끝내고', '다음에 내가 할 일은 뭐야?', "What's my next task?"],
    [
      '복잡한 일 정리하기',
      '그 [일]을 더 작은 단계들로 나눠 보세요.',
      'Break the {} into smaller steps.',
    ],
    ['She completed the task in ten minutes.', '그녀는 그 일을 십 분 만에 끝냈어.'],
    '일 전체에서 한 가지 구체적인 작업을 꼽을 때 a task라고 해요.'
  );
  add(
    ['v207', 4, 'file', 'faɪl', '명사', '파일'],
    ['문서 오류', '이 [파일]이 안 열려.', "I can't open this {}."],
    ['이메일에 첨부하려다가', '파일 용량이 너무 커.', 'The file is too big.'],
    ['자료 백업', '[파일]을 삭제하기 전에 사본을 만드세요.', 'Make a copy before deleting the {}.'],
    ['I saved the file on my laptop.', '노트북에 파일을 저장했어.'],
    '파일을 여는 건 open, 프로그램을 실행하는 건 run이라고 할 수 있어요.'
  );
  add(
    ['v208', 5, 'client', 'ˈklaɪənt', '명사', '의뢰인, 고객사'],
    ['고객 미팅', '오늘 오후에 새 [의뢰인]을 만나요.', "I'm meeting a new {} this afternoon."],
    ['동료에게 부재중 전화를 전하며', '고객사에서 또 전화했어.', 'The client called again.'],
    ['디자인 선정 결과', '이 디자인을 [고객사]에서 선택했어요.', 'Our {} chose this design.'],
    ['The lawyer spoke to her client in private.', '변호사가 의뢰인과 단둘이 이야기했어.'],
    '전문적인 서비스를 의뢰하거나 제공받는 사람이나 회사를 주로 가리켜요.'
  );
  add(
    ['v209', 5, 'salary', 'ˈsæləri', '명사', '급여, 연봉'],
    ['이직 조건', '새 직장의 [급여]가 더 높아.', 'The new job offers a higher {}.'],
    ['채용 담당자에게', '초봉이 얼마예요?', "What's the starting salary?"],
    ['보상 조건 확인', '[연봉]에 보너스도 포함되나요?', 'Does the annual {} include bonuses?'],
    ['They discussed salary expectations.', '그들은 희망 연봉을 의논했어.'],
    '정기적으로 받는 급여를 말하며 annual salary는 연봉이에요.'
  );
  add(
    ['v210', 4, 'meeting', 'ˈmiːtɪŋ', '명사', '회의'],
    ['업무 전화', '그분은 지금 [회의] 중이에요.', "She's in a {} right now."],
    ['동료와 점심 약속을 잡으며', '회의가 일찍 끝났어.', 'The meeting ended early.'],
    ['아침 일정 제안', '내일 아침에 짧게 [회의]할까요?', 'Can we have a short {} tomorrow morning?'],
    ['I joined the meeting online.', '나는 온라인으로 회의에 참석했어.'],
    '회의에 참석 중이라는 뜻으로 in a meeting을 써요.'
  );
  add(
    ['v211', 4, 'training', 'ˈtreɪnɪŋ', '명사', '교육, 훈련'],
    ['첫 출근', '안전 [교육]은 필수예요.', 'Safety {} is required.'],
    ['새 시스템에 적응하며', '우린 교육을 더 받아야 해.', 'We need more training.'],
    ['연수 기간 안내', '[교육]은 사흘 동안 진행됩니다.', 'The {} lasts three days.'],
    ['New employees get hands-on training.', '신입 직원은 실습 교육을 받아요.'],
    '여러 차례의 교육을 셀 때는 training sessions라고 해요.'
  );
  add(
    ['v212', 4, 'form', 'fɔːrm', '명사', '양식, 서식'],
    ['인사 서류', '이 [양식]을 작성해 주세요.', 'Please fill out this {}.'],
    ['인사 담당자에게 서류를 건네며', '양식은 어디에 서명하죠?', 'Where do I sign the form?'],
    ['온라인 신청', '온라인으로 [신청서]를 제출했어.', 'I submitted the application {} online.'],
    ['You can download the form here.', '여기서 양식을 내려받을 수 있어요.'],
    '서식에 빈칸을 채울 때 fill out 또는 fill in a form을 써요.'
  );
  add(
    ['v213', 6, 'draft', 'dræft', '명사', '초안'],
    ['보고서 작성', '첫 [초안]을 다 썼어.', 'I finished the first {}.'],
    ['동료에게 미완성 문서를 보여 주며', '이건 아직 초안이야.', 'This is still a draft.'],
    [
      '법무팀에 검토 요청',
      '계약서 [초안]을 검토해 주시겠어요?',
      'Could you review the {} of the contract?',
    ],
    ['We shared a rough draft with the team.', '우리는 대략적인 초안을 팀과 공유했어.'],
    '다듬기 전의 초기 안은 rough draft라고 해요.'
  );
  add(
    ['v214', 6, 'agenda', 'əˈdʒɛndə', '명사', '회의 안건, 의제 목록'],
    ['회의 준비', '[안건 목록]에 한 가지만 추가할까요?', 'Can we add one item to the {}?'],
    ['회의실에 들어서며', '오늘 안건은 뭐야?', "What's on the agenda today?"],
    ['회의 자료 공유', '[회의 안건]을 미리 보내 드릴게요.', "I'll send you the {} in advance."],
    ['Hiring was at the top of the agenda.', '채용이 최우선 의제였어.'],
    'agenda는 회의에서 다룰 주제 전체, 각 항목은 agenda item이에요.'
  );
  add(
    ['v215', 7, 'invoice', 'ˈɪnvɔɪs', '명사', '청구서'],
    ['대금 청구', '이메일로 [청구서]를 보내 주세요.', 'Please email me the {}.'],
    ['거래처에 정정을 요청하며', '청구서에 오류가 있어요.', "There's an error on the invoice."],
    ['납부 기한 확인', '이 [청구서]의 결제 기한은 언제예요?', 'When is payment due on this {}?'],
    ['We issued an invoice for the repairs.', '수리비 청구서를 발행했어요.'],
    '결제를 요청하는 문서는 invoice, 결제를 증명하는 영수증은 receipt예요.'
  );
  add(
    ['v216', 7, 'quote', 'kwoʊt', '명사', '가격 견적'],
    ['외주 요청', '인쇄비 [견적]을 받을 수 있을까요?', 'Could I get a {} for printing?'],
    ['업체의 답장을 읽고', '견적이 생각보다 높아.', 'The quote is higher than I expected.'],
    ['단가 재협상', '업체에서 수정된 [견적]을 보냈어요.', 'The supplier sent a revised {}.'],
    ['Their quote includes labor costs.', '그쪽 견적에는 인건비가 포함돼요.'],
    '가격을 묻는 상황에서는 quote가 견적을 뜻해요.',
    ['quotation']
  );
  add(
    ['v217', 6, 'feedback', 'ˈfiːdbæk', '명사', '의견, 피드백'],
    ['발표 연습', '제 발표에 관해 [의견] 좀 주실래요?', 'Could you give me some {} on my presentation?'],
    ['동료가 발표를 평가해 줬을 때', '의견 고마워.', 'Thanks for the feedback.'],
    ['제품 사용 경험 조사', '사용자 [의견]을 어떻게 모으시나요?', 'How do you collect user {}?'],
    ['Your feedback helped us improve the design.', '의견을 주신 덕분에 디자인을 개선했어요.'],
    '의견을 통틀어 말할 때 some feedback이라고 해요. 한 가지라면 a piece of feedback이에요.'
  );
  add(
    ['v218', 6, 'confirm', 'kənˈfɝːm', '동사', '확인하다, 확정하다'],
    ['일정 재확인', '시작 시간을 [확인해] 주시겠어요?', 'Could you {} the start time?'],
    ['일정을 확인해야 할 때', '내일 확답 줄게.', "I'll confirm tomorrow."],
    [
      '행사 참가 신청',
      '금요일까지 참석 여부를 [확정해] 주세요.',
      'Please {} your attendance by Friday.',
    ],
    ['Can you confirm that you received the package?', '택배를 받으셨는지 확인해 주시겠어요?'],
    'confirm 뒤에 that과 문장을 붙여 확인할 내용을 말할 수 있어요.'
  );
  add(
    ['v219', 7, 'revise', 'rɪˈvaɪz', '동사', '수정하다'],
    ['기획안 변경', '기획안을 [수정해야] 해.', 'We need to {} the proposal.'],
    ['공동 집필 중 역할을 나누며', '도입부는 내가 고칠게.', "I'll revise the introduction."],
    ['계획 재검토', '목표를 [수정할] 때가 됐어요.', "It's time to {} our goals."],
    ['Please revise the final paragraph.', '마지막 문단을 수정해 주세요.'],
    '내용을 다시 살펴보고 바꿀 때 revise를 써요.'
  );
  add(
    ['v220', 7, 'launch', 'lɔːntʃ', '동사', '출시하다, 개시하다'],
    ['신제품 공개', '5월에 앱을 [출시할] 예정이에요.', 'We plan to {} the app in May.'],
    ['홍보 일정을 확인하며', '캠페인은 언제 시작해?', 'When do we launch the campaign?'],
    [
      '사업 계획 소개',
      '그들은 내년에 새 서비스를 [선보일] 거야.',
      "They'll {} a new service next year.",
    ],
    ['The team is ready to launch the product.', '팀은 제품을 출시할 준비가 됐어.'],
    '새 제품을 시장에 내놓거나 캠페인을 시작할 때 쓰는 동사예요.'
  );
  add(
    ['v221', 7, 'priority', 'praɪˈɔːrəti', '명사', '우선순위, 우선 과제'],
    ['업무 조율', '안전이 우리의 [최우선 과제]예요.', 'Safety is our top {}.'],
    ['상사에게 업무 순서를 물으며', '어느 일이 먼저야?', 'Which task takes priority?'],
    ['서비스 개선 제안', '접근성을 [우선 과제]로 삼읍시다.', "Let's make accessibility a {}."],
    ['Repairs take priority over upgrades.', '업그레이드보다 수리가 먼저예요.'],
    'A takes priority over B는 B보다 A가 우선이라는 뜻이에요.'
  );
  add(
    ['v222', 7, 'approve', 'əˈpruːv', '동사', '승인하다'],
    ['결재 절차', '누가 제 요청을 [승인할] 수 있나요?', 'Who can {} my request?'],
    ['예산안 처리 결과를 물으며', '예산 승인하셨나요?', 'Did you approve the budget?'],
    [
      '게시물 최종 검토',
      '게시하기 전에 최종 문구를 [승인해] 주세요.',
      'Please {} the final wording before publication.',
    ],
    ['The board voted to approve the plan.', '이사회는 표결로 계획을 승인하기로 했어요.'],
    '공식 승인은 approve the plan, 개인적 찬성은 approve of the plan이라고 해요.'
  );
  add(
    ['v223', 8, 'expense', 'ɪkˈspɛns', '명사', '비용, 지출'],
    ['경비 처리', '이걸 업무 [비용]으로 처리해도 되나요?', 'Can I claim this as a business {}?'],
    ['비용 초과 이유를 설명하며', '예상치 못한 지출이었어.', 'It was an unexpected expense.'],
    ['사내 교육비 규정', '교육비는 회사 [부담]입니다.', "The training is at the company's {}."],
    ['Rent is our biggest monthly expense.', '임대료가 매달 가장 큰 지출이에요.'],
    "at someone's expense는 비용을 누가 부담하는지 알려 줘요."
  );
  add(
    ['v224', 9, 'delegate', 'ˈdɛləɡeɪt', '동사', '업무를 위임하다'],
    ['팀 운영', '이 일을 다른 사람에게 [맡길] 수 있어요?', 'Can you {} this task to someone else?'],
    ['업무가 한 사람에게 몰렸을 때', '일을 좀 더 나눠 맡겨야겠어.', 'I need to delegate more.'],
    [
      '관리자 교육',
      '관리자는 책임을 [위임하는] 법을 배워야 해요.',
      'Managers need to learn how to {} responsibility.',
    ],
    ["I'll delegate scheduling to my assistant.", '일정 관리는 비서에게 위임할게요.'],
    'delegate 뒤에 업무를 쓰고 to 뒤에 맡는 사람을 써요.'
  );
  add(
    ['v225', 8, 'clarify', 'ˈklærəfaɪ', '동사', '분명히 설명하다'],
    ['입장 확인', '무슨 뜻인지 [좀 더 분명히 설명해] 주실래요?', 'Could you {} what you mean?'],
    ['회의에서 오해를 바로잡으며', '한 가지만 명확히 할게요.', 'Let me clarify one thing.'],
    [
      '보고서 자료 설명',
      '이 표를 보면 차이를 더 [분명히 알] 수 있어요.',
      'This chart helps {} the difference.',
    ],
    ["We need to clarify everyone's role.", '각자의 역할을 명확히 해야 해.'],
    '모호한 내용이나 오해를 풀기 위해 더 뚜렷하게 설명한다는 뜻이에요.'
  );
  add(
    ['v226', 10, 'streamline', 'ˈstriːmlaɪn', '동사', '절차를 간소화하다'],
    ['업무 개선', '가입 절차를 [간소화]합시다.', "Let's {} the sign-up process."],
    [
      '주문 절차를 다시 설계하며',
      '어떻게 하면 주문 처리를 간소화할까?',
      'How can we streamline ordering?',
    ],
    [
      '인사 시스템 도입',
      '새 소프트웨어로 급여 처리를 [효율화]할 수 있어요.',
      'The new software can {} payroll processing.',
    ],
    ['We cut two steps to streamline approvals.', '승인 절차를 간소화하려고 두 단계를 줄였어.'],
    '불필요한 단계를 덜어내 더 효율적으로 만드는 상황에 써요.'
  );
  add(
    ['v227', 10, 'contingency', 'kənˈtɪndʒənsi', '명사', '비상 상황, 만일의 사태'],
    [
      '대응 계획',
      '서버 장애에 대비한 [비상] 계획이 있나요?',
      'Do we have a {} plan for server outages?',
    ],
    ['예상치 못한 지출에 대비하며', '비상 자금을 따로 마련했어.', 'We set up a contingency fund.'],
    [
      '위험 관리의 한계',
      '모든 [돌발 상황]에 대비하기는 어려워요.',
      "It's hard to prepare for every {}.",
    ],
    ['Our budget includes a contingency reserve.', '예산에 비상 예비비가 포함돼 있어요.'],
    '가능하지만 확실하지 않은 일에 대비한 계획은 contingency plan이에요.'
  );
  add(
    ['v228', 10, 'turnover', 'ˈtɝːnoʊvər', '명사', '직원 이직률'],
    ['인력 관리', '직원 [이직률]이 떨어졌어요.', 'Staff {} has fallen.'],
    ['퇴사자 수를 보고', '왜 이직률이 이렇게 높지?', 'Why is turnover so high?'],
    [
      '직원 유지 방안',
      '유연 근무가 직원 [이직률]을 낮출 수 있어요.',
      'Flexible hours can reduce employee {}.',
    ],
    ['We track staff turnover by department.', '부서별 직원 이직률을 추적하고 있어요.'],
    'staff turnover는 직원이 나가고 바뀌는 정도예요. 매출을 뜻하는 경우도 있어요.'
  );

  // 관계
  pack = 'people';
  add(
    ['v229', 4, 'neighbor', 'ˈneɪbər', '명사', '이웃'],
    ['이사 인사', '새 [이웃]을 만났어.', 'I met our new {}.'],
    ['택배가 보이지 않을 때', '옆집 사람이 내 소포를 받았어.', 'My neighbor took in my package.'],
    ['어린 시절 회상', '그녀는 내가 어렸을 때 [이웃]이었어.', 'She was my {} when I was a child.'],
    ['We have a quiet neighbor downstairs.', '아래층에 조용한 이웃이 살아요.'],
    '바로 옆집에 사는 사람은 next-door neighbor라고 해요.',
    ['neighbour']
  );
  add(
    ['v230', 4, 'cousin', 'ˈkʌzən', '명사', '사촌'],
    ['가족 모임', '내 [사촌]이 부산에 살아.', 'My {} lives in Busan.'],
    ['모임에서 친척을 가리키며', '저 사람이 내 사촌이야.', "That's my cousin."],
    ['주말 가족 행사', '이번 주말에 [사촌] 결혼식에 가.', "I'm going to my {}'s wedding this weekend."],
    ['My cousin taught me how to swim.', '사촌이 나한테 수영을 가르쳐 줬어.'],
    '나이나 성별을 따로 밝히지 않아도 cousin 하나로 사촌을 가리켜요.'
  );
  add(
    ['v231', 4, 'roommate', 'ˈruːmmeɪt', '명사', '방이나 집을 함께 쓰는 사람'],
    ['집 구하기', '나 [룸메이트]를 구하고 있어.', "I'm looking for a {}."],
    ['새 동거인을 구하는 친구에게', '룸메이트가 이사 나갔어.', 'My roommate moved out.'],
    ['공동생활 규칙', '[룸메이트]와 집안일을 어떻게 나눠?', 'How do you split chores with your {}?'],
    ['My roommate and I share a fridge.', '룸메이트와 나는 냉장고를 같이 써.'],
    '미국에서는 침실이 달라도 같은 집을 쓰는 사람을 roommate라고 부르기도 해요.',
    ['roomie']
  );
  add(
    ['v232', 4, 'invite', 'ɪnˈvaɪt', '동사', '초대하다'],
    ['파티 준비', '누구를 [초대할]까?', 'Who should we {}?'],
    ['모임에 친구를 더 부르고 싶어서', '수진이도 초대해도 돼?', 'Can I invite Sujin too?'],
    ['이웃과 친해지기', '저녁 식사에 이웃들을 [초대하자].', "Let's {} the neighbors over for dinner."],
    ['They want to invite me to their wedding.', '그들은 나를 결혼식에 초대하고 싶어 해.'],
    'invite someone over는 주로 자기 집으로 초대할 때 써요.'
  );
  add(
    ['v233', 4, 'promise', 'ˈprɑːmɪs', '명사', '약속, 다짐'],
    ['신뢰 회복', '난 내 [약속]을 지켰어.', 'I kept my {}.'],
    ['친구를 꼭 안심시키고 싶을 때', '그건 약속이야.', "That's a promise."],
    ['책임 있는 약속', '지킬 수 없는 [약속]은 하지 마.', "Don't make a {} you can't keep."],
    ['She broke her promise to call.', '그녀는 전화하겠다는 약속을 어겼어.'],
    '무언가 하겠다는 다짐은 promise, 시간을 정해 만나는 약속은 appointment나 plans가 어울려요.'
  );
  add(
    ['v234', 4, 'guest', 'ɡɛst', '명사', '초대된 손님'],
    ['초대장', '[동반 손님] 한 명 데려가도 되나요?', 'May I bring a {}?'],
    ['현관 초인종이 울려서', '첫 손님이 왔어.', 'Our first guest is here.'],
    ['방송 출연자 소개', '이번 주 특별 [손님]은 작가예요.', "This week's special {} is a writer."],
    ['Each guest received a name tag.', '손님마다 이름표를 받았어요.'],
    '초대받아 온 사람이나 방송의 초대 출연자를 guest라고 해요.'
  );
  add(
    ['v235', 5, 'trust', 'trʌst', '동사', '믿다, 신뢰하다'],
    ['비밀 이야기', '이 일은 너를 [믿고] 맡겨도 되지?', 'Can I {} you with this?'],
    ['친구가 선택을 망설일 때', '네 판단을 믿어.', 'I trust your judgment.'],
    [
      '깨진 신뢰',
      '약속을 안 지키는 사람을 어떻게 [믿을] 수 있겠어?',
      'How can I {} someone who breaks promises?',
    ],
    ['I trust her to make the right decision.', '그녀가 올바른 결정을 내릴 거라고 믿어.'],
    'trust someone with something은 상대를 믿고 무언가를 맡긴다는 뜻이에요.'
  );
  add(
    ['v236', 4, 'secret', 'ˈsiːkrət', '명사', '비밀'],
    ['깜짝 선물', '[비밀]을 지킬 수 있어?', 'Can you keep a {}?'],
    ['친구와 중요한 이야기를 나누며', '그건 우리 둘만의 비밀이야.', "It's our little secret."],
    [
      '실수로 새어 나간 이야기',
      '남동생이 실수로 [비밀]을 말해 버렸어.',
      'My younger brother accidentally gave away the {}.',
    ],
    ['She told me a secret after school.', '그녀는 방과 후에 내게 비밀을 알려 줬어.'],
    'keep a secret은 비밀을 지키고 give away a secret은 비밀을 누설하는 거예요.'
  );
  add(
    ['v237', 6, 'apologize', 'əˈpɑːlədʒaɪz', '동사', '사과하다'],
    ['말을 끊고 나서', '말을 끊은 것에 대해 [사과드리고] 싶어요.', "I'd like to {} for interrupting."],
    ['친구가 미안해할 때', '사과할 필요 없어.', "You don't need to apologize."],
    [
      '화해 방법 조언',
      '먼저 여동생에게 [사과하는] 게 좋겠어.',
      'You should {} to your younger sister first.',
    ],
    ['I called to apologize for the mix-up.', '착오가 생긴 걸 사과하려고 전화했어요.'],
    '사과할 사람은 to, 사과하는 이유는 for를 써서 이어요.',
    ['apologise']
  );
  add(
    ['v238', 6, 'introduce', 'ˌɪntrəˈduːs', '동사', '소개하다'],
    ['모임에서 인사', '제 친구를 [소개할게요].', 'Let me {} my friend.'],
    ['처음 만난 두 사람 사이에서', '둘이 서로 소개해 줄까?', 'Should I introduce you two?'],
    ['신입 사원 환영회', '팀에 자기[소개]를 해 주실래요?', 'Could you {} yourself to the team?'],
    ["I'll introduce you to my parents.", '부모님께 널 소개할게.'],
    'introduce A to B에서 소개할 사람이 A이고 소개받는 상대가 B예요.'
  );
  add(
    ['v239', 6, 'forgive', 'fərˈɡɪv', '동사', '용서하다'],
    ['다툰 뒤', '날 [용서해] 줄 수 있어?', 'Can you {} me?'],
    ['자신의 실수를 돌아보며', '나 자신을 용서하기가 힘들어.', "It's hard to forgive myself."],
    [
      '오랜 갈등 풀기',
      '그때 했던 말에 대해 그를 [용서할] 준비가 됐어.',
      "I'm ready to {} him for what he said.",
    ],
    ['I hope you can forgive my mistake.', '제 실수를 용서해 주셨으면 좋겠어요.'],
    'forgive 뒤에 바로 사람을 쓰고 그 이유는 for로 이어요.'
  );
  add(
    ['v240', 6, 'support', 'səˈpɔːrt', '동사', '지지하다, 힘이 되어 주다'],
    ['진로 결정', '네 결정을 [지지해].', 'I {} your decision.'],
    ['힘든 일을 겪은 친구에게', '내가 어떻게 힘이 돼 줄까?', 'How can I support you?'],
    ['서로 돕는 모임', '우리는 서로 [도와주기] 위해 모여요.', 'We meet to {} each other.'],
    ['We support local artists by buying their work.', '작품을 사서 지역 예술가들을 후원해요.'],
    'support someone은 정서적으로 응원하거나 실질적으로 돕는다는 뜻으로 써요.'
  );
  add(
    ['v241', 6, 'respect', 'rɪˈspɛkt', '동사', '존중하다'],
    ['의견 차이', '난 네 의견을 [존중해].', 'I {} your opinion.'],
    ['개인적인 질문이 이어질 때', '제 사생활을 존중해 주세요.', 'Please respect my privacy.'],
    [
      '시간 약속 지키기',
      '서로의 시간을 [존중하는] 게 중요해요.',
      "It's important to {} each other's time.",
    ],
    ['You can disagree and still respect each other.', '의견이 달라도 서로를 존중할 수 있어요.'],
    '동의까지 하지는 않아도 상대의 생각을 중요하게 여긴다는 말이에요.'
  );
  add(
    ['v242', 6, 'advice', 'ədˈvaɪs', '명사', '조언'],
    ['친구에게 고민 상담', '[조언]이 좀 필요해.', 'I need some {}.'],
    ['친구에게 결과를 알려 주며', '네 조언대로 했어.', 'I took your advice.'],
    ['부모님과 진로 상담', '아빠가 좋은 [조언]을 하나 해 주셨어.', 'Dad gave me a good piece of {}.'],
    ['Ask your mentor for advice.', '멘토에게 조언을 구해 봐.'],
    '명사 advice의 끝은 s 소리, 동사 advise의 끝은 z 소리예요.'
  );
  add(
    ['v243', 6, 'favor', 'ˈfeɪvər', '명사', '부탁, 호의'],
    ['도움 요청', '작은 [부탁] 하나 해도 될까?', 'Can I ask you a small {}?'],
    ['일을 맡게 된 이유를 묻자', '친구 부탁으로 해 줬어.', 'I did it as a favor.'],
    ['도움을 받고 감사할 때', '언젠가는 꼭 [보답]할게.', "I'll return the {} someday."],
    ['Could you do me a favor and watch my bag?', '부탁 하나만 할게. 내 가방 좀 봐 줄래?'],
    'ask someone a favor는 부탁을 하고 do someone a favor는 그 부탁을 들어주는 거예요.',
    ['favour']
  );
  add(
    ['v244', 6, 'honest', 'ˈɑːnɪst', '형용사', '솔직한, 정직한'],
    ['친구 사이', '나한테 [솔직하게] 말해 줘.', 'Please be {} with me.'],
    ['내 의견을 묻는 친구에게', '솔직히 난 잘 모르겠어.', "To be honest, I'm not sure."],
    ['진심 확인하기', '[솔직한] 답을 듣고 싶어.', "I'd like an {} answer."],
    ['Thanks for being honest about your feelings.', '네 감정을 솔직하게 말해 줘서 고마워.'],
    '첫 h가 소리 나지 않아 an honest answer라고 해요.'
  );
  add(
    ['v245', 7, 'rely on', 'rɪˈlaɪ ɑːn', '동사구', '의지하다, 믿고 맡기다'],
    ['급할 때 부탁', '난 우리 언니에게 [의지할] 수 있어.', 'I can {} my sister.'],
    ['고민하는 친구를 안심시키며', '나한테 기대도 돼.', 'You can rely on me.'],
    [
      '육아와 가족의 도움',
      '그는 육아를 위해 부모님께 [의지해야 해].',
      'He has to {} his parents for childcare.',
    ],
    ['We rely on each other in emergencies.', '우리는 비상시에 서로 의지해.'],
    '대상을 말할 때 rely 뒤의 on까지 붙여서 기억해요.',
    ['rely upon', 'depend on', 'count on']
  );
  add(
    ['v246', 7, 'misunderstand', 'ˌmɪsʌndərˈstænd', '동사', '오해하다'],
    ['말뜻 바로잡기', '내 말을 [오해하지] 마.', "Don't {} me."],
    ['대화 중 잘못 들은 것 같을 때', '내가 뭔가 잘못 이해했어?', 'Did I misunderstand something?'],
    [
      '문자 메시지의 한계',
      '그 농담은 문자로 보면 [오해하기] 쉬워.',
      "It's easy to {} that joke in a text.",
    ],
    ["I don't want to misunderstand your point.", '네 요지를 잘못 이해하고 싶지 않아.'],
    'mis-는 잘못했다는 뜻을 더해요. 과거형은 misunderstood예요.'
  );
  add(
    ['v247', 8, 'compromise', 'ˈkɑːmprəmaɪz', '명사', '타협안, 절충안'],
    [
      '주말 계획 조정',
      '서로 만족할 만한 [타협안]을 찾아보자.',
      "Let's find a {} that works for both of us.",
    ],
    ['양측 모두 수긍할 제안을 듣고', '좋은 절충안이네.', "That's a good compromise."],
    ['협상 결과 공유', '몇 시간 만에 [타협]에 이르렀어.', 'We reached a {} after several hours.'],
    ['Neither side liked the compromise.', '어느 쪽도 타협안을 마음에 들어 하지 않았어.'],
    '타협에 도달했다는 표현은 reach a compromise예요.'
  );
  add(
    ['v248', 9, 'boundary', 'ˈbaʊndəri', '명사', '경계선, 한계'],
    ['개인 시간 지키기', '내겐 그게 중요한 [선]이야.', "That's an important {} for me."],
    ['거절하기 힘든 부탁을 받고', '확실하게 선을 그어야겠어.', 'I need to set a clear boundary.'],
    [
      '개인 연락 시간 정하기',
      '늦은 밤에 전화하는 건 내게는 [선]을 넘는 거야.',
      'Calling late at night crosses a {} for me.',
    ],
    [
      'We agreed on a boundary between work and home life.',
      '우리는 일과 가정생활의 경계를 정하기로 했어.',
    ],
    '개인적으로 허용하는 한계를 말할 때 set a boundary라고 해요.'
  );
  add(
    ['v249', 8, 'thoughtful', 'ˈθɔːtfəl', '형용사', '사려 깊은'],
    ['작은 선물', '정말 [마음이 담긴] 선물이야.', 'What a {} gift!'],
    ['친구가 필요한 물건을 챙겨 줘서', '참 세심하게 챙겨 줬네.', 'That was so thoughtful of you.'],
    [
      '기념일을 기억해 준 상대에게',
      '우리 기념일을 기억해 주다니 참 [자상하구나].',
      'It was {} of you to remember our anniversary.',
    ],
    ['She left a thoughtful note on my desk.', '그녀는 내 책상에 배려가 담긴 쪽지를 남겼어.'],
    '상대가 나를 위해 신경 써 준 행동에 감사를 표현할 때 좋아요.'
  );
  add(
    ['v250', 10, 'confide in', 'kənˈfaɪd ɪn', '동사구', '믿고 속마음을 털어놓다'],
    ['고민을 들어 줄 사람', '[속마음을 털어놓을] 사람이 필요해.', 'I need someone I can {}.'],
    ['힘들 때 찾는 사람이 궁금해서', '누구한테 속얘기를 해?', 'Who do you confide in?'],
    [
      '도움을 청하기로 결심한 순간',
      '그는 마침내 친구에게 [속사정을 털어놓기로] 했어.',
      'He finally decided to {} a friend.',
    ],
    ['I used to confide in my aunt.', '예전엔 이모에게 속마음을 털어놓곤 했어.'],
    '비밀을 믿고 말할 상대를 confide in 뒤에 붙여요.'
  );
  add(
    ['v251', 9, 'acquaintance', 'əˈkweɪntəns', '명사', '아는 사람, 지인'],
    ['사이 설명', '그는 예전에 일로 알게 된 [지인]이에요.', "He's an old business {}."],
    ['친구 목록을 함께 보다가', '우린 공통 지인이 있어.', 'We have a mutual acquaintance.'],
    ['우정의 시작', '그냥 알고 지내던 [지인]이 친한 친구가 됐어.', 'A casual {} became a close friend.'],
    ['I ran into an acquaintance at the airport.', '공항에서 아는 사람을 우연히 만났어.'],
    '알고 지내지만 아주 가깝지는 않은 사람을 가리킬 때가 많아요.'
  );
  add(
    ['v252', 10, 'empathy', 'ˈɛmpəθi', '명사', '공감, 공감 능력'],
    ['갈등 해결', '그는 동료에게 [공감]을 보였어.', 'He showed {} for his colleague.'],
    ['해결책보다 위로가 필요해서', '지금은 공감이 좀 필요해.', 'I could use some empathy right now.'],
    [
      '독서의 장점',
      '소설을 읽으면 [공감 능력]을 기를 수 있어요.',
      'Reading novels can help develop {}.',
    ],
    ['She listened with empathy.', '그녀는 공감하며 이야기를 들었어.'],
    '상대의 입장에서 느끼고 이해하는 데 초점을 둔 말이에요.'
  );

  // 감정
  pack = 'emotion';
  add(
    ['v253', 4, 'proud', 'praʊd', '형용사', '자랑스러운, 뿌듯한'],
    ['가족 격려', '우리 모두 네가 [자랑스러워].', "We're all {} of you."],
    ['도전한 일을 마치고', '내가 해낸 일이 뿌듯해.', "I'm proud of my work."],
    [
      '가족의 고향 이야기',
      '우리 할머니는 고향을 무척 [자랑스러워하셨어].',
      'My grandmother was very {} of her hometown.',
    ],
    ['My parents were proud of my little brother.', '부모님은 남동생을 자랑스러워하셨어.'],
    '자랑스럽게 여기는 사람이나 일을 of 뒤에 붙여요.'
  );
  add(
    ['v254', 4, 'lonely', 'ˈloʊnli', '형용사', '외로운'],
    ['낯선 도시', '이사 온 뒤로 [외로웠어].', "I've been {} since I moved here."],
    ['혼자 보내는 시간이 길어져서', '주말에 가끔 외로워.', 'I get lonely on weekends.'],
    [
      '사람들 사이에서 느끼는 감정',
      '군중 속에서도 [외로울] 수 있어요.',
      'You can feel {} even in a crowd.',
    ],
    ["Calling a friend helps when I'm lonely.", '외로울 때 친구에게 전화하면 도움이 돼.'],
    'alone은 혼자 있는 상태, lonely는 외롭다는 감정에 초점을 둬요.'
  );
  add(
    ['v255', 4, 'bored', 'bɔːrd', '형용사', '지루해하는, 심심한'],
    ['비 오는 날', '집에만 있으니까 [심심해].', "I'm {} just sitting at home."],
    ['같이 놀던 친구가 시계를 보자', '벌써 지루해?', 'Are you bored already?'],
    ['장거리 이동', '아이들이 긴 이동 중에 [지루해했어].', 'The kids got {} on the long drive.'],
    ['I was bored with the same routine.', '똑같은 일과가 지겨웠어.'],
    '지루함을 느끼는 쪽은 bored, 지루함을 주는 쪽은 boring이에요.'
  );
  add(
    ['v256', 4, 'excited', 'ɪkˈsaɪtɪd', '형용사', '기대에 들뜬, 신이 난'],
    ['여행 전날', '우리 여행 생각에 [설레].', "I'm {} about our trip."],
    ['큰 행사를 앞둔 밤', '너무 신나서 잠이 안 와.', "I'm too excited to sleep."],
    ['공연 복귀 소식', '그녀는 다시 무대에 서게 돼서 [신이 났어].', 'She was {} to be back on stage.'],
    ['The kids were excited about the snow.', '아이들은 눈이 내려서 신이 났어.'],
    '신이 난 사람의 감정은 excited, 신나게 하는 경험은 exciting으로 말해요.'
  );
  add(
    ['v257', 4, 'shy', 'ʃaɪ', '형용사', '수줍은, 낯을 가리는'],
    ['새 친구 사귀기', '난 낯선 사람 앞에서 좀 [수줍어해].', "I'm a little {} around strangers."],
    ['어린 시절을 떠올리며', '어릴 때 낯을 가렸어.', 'I was shy as a child.'],
    ['수업 중 질문 독려', '질문하는 걸 [부끄러워하지] 마세요.', "Don't be {} about asking questions."],
    ['He gave me a shy smile.', '그가 나에게 수줍은 미소를 지었어.'],
    '낯을 가리는 사람은 shy around people로 표현할 수 있어요.'
  );
  add(
    ['v258', 5, 'worried', 'ˈwɝːid', '형용사', '걱정하는'],
    ['연락이 안 될 때', '네가 [걱정됐어].', 'I was {} about you.'],
    ['친구 표정이 안 좋아 보여서', '걱정하는 것 같네.', 'You look worried.'],
    ['공항으로 가는 길', '비행기를 놓칠까 봐 [걱정돼].', "I'm {} that we'll miss our flight."],
    ['She sounded worried on the phone.', '전화로 듣기에 그녀는 걱정스러워 보였어.'],
    '걱정하는 대상은 about 뒤에, 걱정하는 상황은 that 뒤에 써요.'
  );
  add(
    ['v259', 5, 'calm', 'kɑːm', '형용사', '침착한, 차분한'],
    ['긴급 상황', '[침착]하세요.', 'Please stay {}.'],
    ['긴장했던 일이 끝난 뒤', '이제 마음이 차분해졌어.', 'I feel calm now.'],
    ['위기 대응', '그는 압박 속에서도 [침착]했어.', 'He remained {} under pressure.'],
    ['Her voice was soft and calm.', '그녀의 목소리는 부드럽고 차분했어.'],
    'stay calm은 침착함을 유지하고 calm down은 흥분을 가라앉히는 거예요.'
  );
  add(
    ['v260', 5, 'curious', 'ˈkjʊriəs', '형용사', '궁금한, 호기심이 많은'],
    ['새로운 기기', '그게 어떻게 작동하는지 [궁금해].', "I'm {} about how it works."],
    ['왜 물었느냐는 질문에', '그냥 궁금했어.', 'I was just curious.'],
    [
      '돌아온 이유 묻기',
      '무엇 때문에 돌아왔는지 [궁금하네요].',
      "I'm {} to know what brought you back.",
    ],
    ["She's curious about other cultures.", '그녀는 다른 문화에 호기심이 많아.'],
    '관심 대상에는 curious about, 알고 싶은 내용에는 curious to know를 쓸 수 있어요.'
  );
  add(
    ['v261', 6, 'relieved', 'rɪˈliːvd', '형용사', '안도한'],
    ['검사 결과 확인', '결과를 들으니 [안심이 됐어].', 'I was {} to hear the results.'],
    ['힘든 일정이 끝나서', '다 끝났다니 안심이야.', "I'm relieved it's over."],
    ['분실물 발견', '열쇠를 찾았을 때 무척 [안도했어].', 'I felt so {} when I found my keys.'],
    ['You look relieved.', '한시름 놓은 표정이네.'],
    '걱정거리가 사라져 마음이 놓일 때 쓰는 말이에요.'
  );
  add(
    ['v262', 6, 'embarrassed', 'ɪmˈbærəst', '형용사', '민망한, 당황한'],
    [
      '이름을 틀렸을 때',
      '이름을 잘못 말해서 너무 [민망했어].',
      'I was so {} when I got her name wrong.',
    ],
    ['어려운 질문을 앞두고', '물어보기가 너무 민망해.', "I'm too embarrassed to ask."],
    [
      '실수 후의 표정',
      '그는 실수를 두고 [쑥스러워하는] 기색이 역력했어.',
      'He was visibly {} about his mistake.',
    ],
    ["Don't be embarrassed about your accent.", '네 억양을 부끄러워하지 마.'],
    '민망함을 느끼는 사람은 embarrassed, 민망한 상황은 embarrassing이에요.'
  );
  add(
    ['v263', 6, 'jealous', 'ˈdʒɛləs', '형용사', '질투하는, 부러워하는'],
    ['친구의 휴가', '네 긴 휴가가 [부러워].', "I'm {} of your long vacation."],
    ['친구가 내 마음을 오해할 때', '나 질투하는 거 아니야.', "I'm not jealous."],
    [
      '동생에게 관심이 쏠릴 때',
      '관심을 다 동생이 받자 그는 [질투가 났어].',
      'He got {} when his sister got all the attention.',
    ],
    ["I was jealous of my friend's new bike.", '친구의 새 자전거가 부러웠어.'],
    "친한 사이에서는 가볍게 부럽다고 할 때도 I'm jealous!라고 해요.",
    ['envious']
  );
  add(
    ['v264', 7, 'anxious', 'ˈæŋkʃəs', '형용사', '불안한, 초조한'],
    ['면접을 앞두고', '면접 때문에 마음이 [불안해].', "I'm {} about the interview."],
    ['결과 발표가 늦어져서', '기다리다 보니 초조해져.', 'Waiting makes me anxious.'],
    [
      '소식을 들은 부모님',
      '그 소식을 듣고 부모님 둘 다 [불안]해하셨어.',
      'Both my parents felt {} after hearing the news.',
    ],
    ['Try breathing slowly when you feel anxious.', '불안할 때 천천히 숨을 쉬어 봐.'],
    '불확실한 일을 앞두고 드는 걱정을 anxious about으로 표현해요.'
  );
  add(
    ['v265', 6, 'confident', 'ˈkɑːnfədənt', '형용사', '자신 있는, 확신하는'],
    ['시합 전', '이길 수 있다고 [확신해].', "I'm {} we can win."],
    ['어제보다 연습이 잘돼서', '오늘은 더 자신 있어.', 'I feel more confident today.'],
    ['능력에 대한 확신', '그녀는 자기 실력에 [자신이 있어요].', "She's {} in her abilities."],
    ['He sounded confident during the interview.', '그는 면접에서 자신감 있게 말했어.'],
    '자기 능력에 대한 확신에는 confident in, 어떤 사실에 대한 확신에는 confident that을 써요.'
  );
  add(
    ['v266', 7, 'frustrated', 'ˈfrʌstreɪtɪd', '형용사', '뜻대로 안 돼 답답한'],
    ['기술 문제', '앱이 자꾸 멈춰서 [답답해].', "I'm {} because the app keeps freezing."],
    ['같은 실수를 반복해서', '나 자신한테 답답함을 느껴.', "I'm frustrated with myself."],
    ['프로젝트 정체', '진전이 없자 팀이 [답답해했어요].', 'The team felt {} by the lack of progress.'],
    ['She got frustrated trying to explain it.', '그녀는 설명하려다가 답답해졌어.'],
    '뭔가 해 보려는데 잘 풀리지 않아 드는 답답함에 어울려요.'
  );
  add(
    ['v267', 7, 'guilty', 'ˈɡɪlti', '형용사', '죄책감이 드는'],
    ['약속 취소', '막판에 취소해서 [죄책감이 들어].', 'I feel {} about canceling at the last minute.'],
    ['사과하는 친구를 위로하며', '그렇게 미안해하지 마.', "Don't feel so guilty."],
    [
      '거짓말한 뒤의 감정',
      '친구에게 거짓말을 한 뒤 [양심에 찔렸어].',
      'I felt {} after lying to my friend.',
    ],
    ['He felt guilty about leaving early.', '그는 일찍 떠난 걸 미안하게 여겼어.'],
    'feel guilty about 뒤에 마음에 걸리는 행동을 동명사로 붙일 수 있어요.'
  );
  add(
    ['v268', 7, 'awkward', 'ˈɔːkwərd', '형용사', '어색한, 곤란한'],
    ['대화가 끊겼을 때', '[어색한] 침묵이 흘렀어.', 'There was an {} silence.'],
    ['낯선 만남을 돌아보며', '그거 좀 어색했어.', 'That was a bit awkward.'],
    ['민감한 대화', '돈 이야기를 꺼내기가 [불편했어].', 'I felt {} bringing up money.'],
    ['The question put me in an awkward position.', '그 질문으로 나는 곤란한 입장에 놓였어.'],
    '어색한 분위기와 불편하게 느끼는 마음 모두에 써요.'
  );
  add(
    ['v269', 8, 'overwhelmed', 'ˌoʊvərˈwɛlmd', '형용사', '벅찬, 감당하기 힘든'],
    ['과중한 업무', '일이 너무 많아 [벅차].', "I'm {} with work."],
    ['도움이 필요하다는 말을 꺼내며', '지금 좀 감당이 안 돼.', 'I feel a little overwhelmed right now.'],
    ['따뜻한 환대를 받고', '모두의 친절에 [가슴이 벅찼어요].', "I was {} by everyone's kindness."],
    ['She felt overwhelmed by the number of choices.', '그녀는 선택지가 너무 많아서 막막했어.'],
    '일이 몰려 힘들 때도 감정이 북받칠 때도 overwhelmed를 써요.'
  );
  add(
    ['v270', 8, 'homesick', 'ˈhoʊmsɪk', '형용사', '고향이나 집이 그리운'],
    ['유학 초기', '처음엔 정말 [집이 그리웠어].', 'I was really {} at first.'],
    ['멀리 이사 간 친구와 통화하며', '가끔 고향이 그리워?', 'Do you ever get homesick?'],
    ['익숙한 노래', '그 노래를 들으니 [집 생각이 났어].', 'That song made me {}.'],
    ["Cooking familiar food helps when I'm homesick.", '집이 그리울 때 익숙한 음식을 만들면 도움이 돼.'],
    '집에서 멀리 떨어져 집이나 가족이 그리운 마음을 가리켜요.'
  );
  add(
    ['v271', 8, 'uneasy', 'ʌnˈiːzi', '형용사', '불편한, 마음이 놓이지 않는'],
    ['직감 설명', '이 계획이 어쩐지 [마음에 걸려].', 'I feel {} about this plan.'],
    ['대답이 돌아오지 않아서', '그 침묵이 불안했어.', 'The silence made me uneasy.'],
    [
      '혼자 남게 된 친구',
      '그녀는 혼자 남겨지는 게 [불안]해 보였어.',
      'She seemed {} about being left alone.',
    ],
    ['We exchanged uneasy glances.', '우리는 불안한 눈빛을 주고받았어.'],
    '이유를 콕 집기 어려운 불안감이나 불편함을 나타낼 수 있어요.'
  );
  add(
    ['v272', 9, 'nostalgic', 'nɑːˈstældʒɪk', '형용사', '옛 시절이 그리운'],
    ['옛 사진 보기', '이 사진들을 보니 [옛날이 그리워].', 'These photos make me {}.'],
    ['동창들과 이야기하며', '학창 시절이 그리워.', "I'm nostalgic for my school days."],
    [
      '예전에 살던 동네 방문',
      '예전에 살던 동네에 다시 가니 [추억에 젖었어].',
      'I felt {} visiting my old neighborhood.',
    ],
    ['He has a nostalgic smile in this photo.', '이 사진 속 그는 옛 추억에 잠긴 듯 미소 짓고 있어.'],
    '그리운 시절이나 대상을 말할 때 nostalgic for를 써요.'
  );
  add(
    ['v273', 10, 'resentful', 'rɪˈzɛntfəl', '형용사', '억울해서 분한'],
    ['불공평한 대우', '무시당해서 [분했어].', 'I felt {} about being ignored.'],
    ['부당한 일을 겪은 친구에게', '아직도 분한 마음이 들어?', 'Do you still feel resentful?'],
    [
      '급여 조정에 대한 반응',
      '잇따른 감봉으로 직원들의 [불만이 깊어졌어요].',
      'Staff grew {} after repeated pay cuts.',
    ],
    ['She was resentful of the unfair treatment.', '그녀는 불공평한 대우에 분개했어.'],
    '불공평하다고 느껴 속에 남은 분함이나 원망을 표현해요.'
  );
  add(
    ['v274', 10, 'apprehensive', 'ˌæprɪˈhɛnsɪv', '형용사', '앞일이 염려되는'],
    ['수술 전', '수술을 앞두고 조금 [걱정돼요].', "I'm a little {} about the surgery."],
    ['중요한 결정을 앞둔 친구에게', '왜 그렇게 걱정스러워 보여?', 'Why do you look so apprehensive?'],
    [
      '새 나라로 떠나기 전',
      '그들은 해외로 이사하는 게 [염려됐어].',
      'They felt {} about moving abroad.',
    ],
    ['The new coach sounded apprehensive about the final.', '새 코치는 결승전을 걱정하는 듯했어.'],
    '아직 일어나지 않은 일이 잘못될까 봐 염려하는 마음이에요.'
  );
  add(
    ['v275', 9, 'content', 'kənˈtɛnt', '형용사', '만족하는, 흡족한'],
    ['현재 생활', '나는 지금 가진 것에 [만족해].', "I'm {} with what I have."],
    ['외출 대신 쉴지 상의하며', '집에 있어도 난 좋아.', "I'm content to stay home."],
    ['이직 후 근황', '그녀는 새 직장에 [만족]하는 듯해.', 'She seems {} with her new job.'],
    ['He looked relaxed and content.', '그는 편안하고 흡족해 보였어.'],
    '만족한다는 형용사는 두 번째 음절에 강세가 와요. 내용이라는 명사는 첫 음절에 와요.'
  );
  add(
    ['v276', 9, 'irritable', 'ˈɪrɪtəbəl', '형용사', '쉽게 짜증을 내는'],
    ['잠이 부족할 때', '피곤하면 [짜증이 많아져].', "I get {} when I'm tired."],
    ['작은 일에도 짜증이 나서', '나 오늘 왜 이렇게 예민하지?', 'Why am I so irritable today?'],
    [
      '소음이 미치는 영향',
      '계속되는 소음에 모두가 [신경이 날카로워졌어].',
      'The constant noise made everyone {}.',
    ],
    ["He becomes irritable when he's hungry.", '그는 배가 고프면 쉽게 짜증을 내.'],
    'irritated는 이미 짜증이 난 상태, irritable은 쉽게 짜증이 나는 상태예요.'
  );

  // 헷갈리기 쉬운 표현
  pack = 'nuance';
  add(
    ['v277', 4, 'lend', 'lɛnd', '동사', '빌려주다'],
    ['친구에게 필기구 요청', '펜 좀 [빌려줄] 수 있어?', 'Could you {} me a pen?'],
    ['친구가 준비물을 두고 왔을 때', '내 거 빌려줄게.', "I'll lend you mine."],
    ['도서관 서비스 문의', '도서관에서는 태블릿도 [빌려주나요]?', 'Does the library {} tablets too?'],
    ['Can you lend your bike to Jae?', '재한테 자전거를 빌려줄 수 있어?'],
    '빌려주는 쪽은 lend, 빌리는 쪽은 borrow를 써요.'
  );
  add(
    ['v278', 4, 'teach', 'tiːtʃ', '동사', '가르치다'],
    ['새로운 취미', '수영을 [가르쳐] 줄래?', 'Can you {} me how to swim?'],
    ['직업을 묻는 사람에게', '나는 수학을 가르쳐.', 'I teach math.'],
    [
      '교육용 게임의 효과',
      '이 게임은 아이들에게 무엇을 [가르치나요]?',
      'What does this game {} children?',
    ],
    ["I'd like to teach you a song.", '네게 노래를 하나 가르쳐 주고 싶어.'],
    '기술을 알려 주는 쪽은 teach, 익히는 쪽은 learn을 써요.'
  );
  add(
    ['v279', 4, 'wear', 'wɛr', '동사', '착용하다, 입고 있다'],
    ['출근 복장', '난 출근할 때 청바지를 [입어].', 'I {} jeans to work.'],
    ['시력 이야기를 하다가', '안경 써?', 'Do you wear glasses?'],
    ['현장 복장 규정', '여기서는 헬멧을 [써야] 해요.', 'You have to {} a helmet here.'],
    ['I rarely wear a watch.', '나는 손목시계를 거의 차지 않아.'],
    'wear는 옷이나 장신구를 착용한 상태, put on은 착용하는 동작에 초점을 둬요.'
  );
  add(
    ['v280', 5, 'last', 'læst', '동사', '지속되다'],
    ['수업 시간', '수업은 얼마나 [오래 해요]?', 'How long does the class {}?'],
    ['일기 예보를 전하며', '폭풍이 오래가지는 않을 거야.', "The storm won't last long."],
    ['배터리 성능 설명', '이 배터리는 온종일 [버틸] 거예요.', 'This battery should {} all day.'],
    ['The flowers can last for weeks.', '그 꽃은 몇 주 동안 시들지 않을 수 있어.'],
    '시간을 주어로 두기보다 얼마나 지속되는지를 묻는 대상 뒤에 last를 써요.'
  );
  add(
    ['v281', 5, 'another', 'əˈnʌðər', '한정사', '하나 더, 또 다른'],
    ['차 권하기', '차 [한 잔 더] 드릴까요?', 'Would you like {} cup of tea?'],
    ['첫 계획이 어려워졌을 때', '다른 방법이 있어.', "There's another way."],
    ['실수 후 부탁', '기회를 [한 번 더] 주세요.', 'Please give me {} chance.'],
    ['We need another chair.', '의자가 하나 더 필요해.'],
    '하나 더 필요할 때 another 뒤에 단수 명사를 붙여요.',
    ['one more']
  );
  add(
    ['v282', 5, 'almost', 'ˈɔːlmoʊst', '부사', '거의'],
    ['기차를 놓칠 뻔했을 때', '기차를 [하마터면] 놓칠 뻔했어.', 'I {} missed my train.'],
    ['도착까지 얼마나 남았느냐고 묻자', '거의 다 왔어.', "We're almost there."],
    ['모임 참석 현황', '오늘은 [거의] 모두가 일찍 도착했어.', 'Today, {} everyone arrived early.'],
    ['Dinner is almost ready.', '저녁이 거의 다 됐어.'],
    'almost everyone과 most people은 자연스러워요. almost people로 줄이면 어색해요.'
  );
  add(
    ['v283', 4, 'quiet', 'ˈkwaɪət', '형용사', '조용한'],
    ['독서 공간', '여기 정말 [조용하다].', "It's really {} here."],
    ['주변 소음이 클 때', '조용한 곳으로 가자.', "Let's go somewhere quiet."],
    ['낮잠 시간', '아기가 자는 동안 [조용히] 해 주세요.', 'Please be {} while the baby sleeps.'],
    ['We spent a quiet evening at home.', '우리는 집에서 조용한 저녁을 보냈어.'],
    'quiet은 두 음절로 읽어요. 꽤라는 뜻의 quite와 철자와 소리가 달라요.'
  );
  add(
    ['v284', 5, 'quite', 'kwaɪt', '부사', '꽤, 제법'],
    ['영화 감상', '그 영화 [꽤] 재밌었어.', 'The movie was {} funny.'],
    ['외출할 친구에게 날씨를 전하며', '밖에 꽤 추워.', "It's quite cold outside."],
    ['두 수치 비교', '차이가 [제법] 크네요.', 'The difference is {} big.'],
    ['I quite like this song.', '난 이 노래가 꽤 마음에 들어.'],
    '한 음절로 읽는 quite는 문맥에 따라 강조하는 정도가 달라져요.'
  );
  add(
    ['v285', 6, 'actually', 'ˈæktʃuəli', '부사', '사실은, 실제로'],
    ['예상과 다른 취향', '나 [사실은] 비 오는 거 좋아해.', 'I {} like the rain.'],
    ['식사를 권하는 친구에게', '사실은 이미 먹었어.', "I've actually eaten already."],
    ['사건 경위 확인', '[실제로] 무슨 일이 있었어?', 'What {} happened?'],
    ['The test was actually pretty easy.', '시험은 의외로 꽤 쉬웠어.'],
    'actually는 예상과 다른 사실을 덧붙이거나 내용을 바로잡을 때 유용해요.'
  );
  add(
    ['v286', 7, 'especially', 'ɪˈspɛʃəli', '부사', '특히'],
    ['음식 취향', '과일 중 [특히] 복숭아를 좋아해.', 'I love fruit, {} peaches.'],
    ['전화가 계속 걸려 와서', '오늘따라 유난히 바쁘네.', "It's especially busy today."],
    ['야간 통행 주의', '이 길은 밤에 [특히] 어두워요.', 'This street is {} dark at night.'],
    ['The trip was fun, especially the boat ride.', '여행이 즐거웠는데 특히 배를 탄 게 좋았어.'],
    '여러 대상 중 하나를 두드러지게 말하고 싶을 때 especially를 써요.'
  );
  add(
    ['v287', 6, 'attend', 'əˈtɛnd', '동사', '참석하다, 다니다'],
    ['행사 참석 확인', '내일 강의에 [참석할] 수 있어?', "Can you {} tomorrow's lecture?"],
    ['두 아이의 공통점을 소개하며', '둘이 같은 학교에 다녀.', 'They attend the same school.'],
    [
      '결혼식 하객 수',
      '얼마나 많은 사람이 결혼식에 [참석할] 예정이야?',
      'How many people will {} the wedding?',
    ],
    ['All staff must attend the workshop.', '직원 전원이 워크숍에 참석해야 해요.'],
    '행사에 참석한다는 뜻은 attend the event예요. attend to는 보살피거나 처리한다는 뜻으로 써요.'
  );
  add(
    ['v288', 6, 'discuss', 'dɪˈskʌs', '동사', '논의하다'],
    ['대화 요청', '그 문제를 내일 [논의할] 수 있을까요?', 'Can we {} the issue tomorrow?'],
    ['다음 일을 함께 정하며', '네 계획에 대해 이야기하자.', "Let's discuss your plans."],
    ['진료 상담', '의사와 선택지를 [상의]하세요.', 'Please {} your options with your doctor.'],
    ['We should discuss the price first.', '가격부터 의논해야 해.'],
    'talk about the issue에서 동사를 discuss로 바꾸면 about 없이 바로 주제를 붙여요.'
  );
  add(
    ['v289', 6, 'remind', 'rɪˈmaɪnd', '동사', '상기시키다, 생각나게 하다'],
    ['할 일 부탁', '나중에 전화하라고 나한테 [다시 알려 줘].', 'Please {} me to call later.'],
    [
      '아는 얼굴인데 이름이 생각나지 않아서',
      '이름이 뭐였죠? 다시 알려 주시겠어요?',
      'Could you remind me of your name?',
    ],
    ['고향을 닮은 풍경', '이 사진들은 나한테 고향을 [떠올리게 해].', 'These photos {} me of home.'],
    ['Will you remind him about the meeting?', '그에게 회의에 대해 다시 알려 줄래?'],
    'remind someone to do는 할 일을 알려 주고 remind someone of는 어떤 대상을 떠올리게 해요.'
  );
  add(
    ['v290', 6, 'expect', 'ɪkˈspɛkt', '동사', '예상하다, 예상하고 기다리다'],
    ['답변 기한', '언제쯤 답변을 [기대할] 수 있을까요?', 'When can I {} a reply?'],
    ['뜻밖의 결과를 보고', '이럴 줄은 몰랐어.', "I didn't expect this."],
    ['물가 전망', '전문가들은 가격이 하락할 것으로 [예상해요].', 'Experts {} prices to fall.'],
    ['We expect about fifty guests.', '손님이 쉰 명쯤 올 거라고 예상해요.'],
    'expect는 일어날 가능성을 예상하고 hope는 그렇게 되기를 바라는 마음을 전해요.'
  );
  add(
    ['v291', 6, 'accept', 'əkˈsɛpt', '동사', '받아들이다, 수락하다'],
    ['초대 답장', '초대를 기꺼이 [수락하겠습니다].', "I'd be happy to {} your invitation."],
    ['계산대에서 지갑을 꺼내며', '여기서 현금 받나요?', 'Do you accept cash here?'],
    ['화해를 위한 시간', '사과를 [받아들일] 준비가 안 됐어.', "I'm not ready to {} his apology."],
    ['Please accept this small gift.', '작은 선물이니 받아 주세요.'],
    'accept는 수락하다, 철자가 비슷한 except는 제외한다는 뜻이에요.'
  );
  add(
    ['v292', 6, 'except', 'ɪkˈsɛpt', '전치사', '~을 제외하고'],
    ['영업일 안내', '월요일을 [빼고] 매일 열어요.', "We're open every day {} Monday."],
    ['나만 모른다는 걸 알고', '나 빼고 다 알았어.', 'Everyone knew except me.'],
    ['외출 후에 깨달은 것', '열쇠[만 빼고] 다 챙겼어.', 'I packed everything {} my keys.'],
    ['All the seats except one were taken.', '한 자리를 빼고는 다 찼어.'],
    'except 뒤에는 제외하는 대상을 써요. 대명사라면 except me처럼 목적격을 써요.',
    ['except for']
  );
  add(
    ['v293', 8, 'affect', 'əˈfɛkt', '동사', '영향을 미치다'],
    ['건강과 습관', '카페인이 수면에 [영향을 미칠] 수 있어.', 'Caffeine can {} your sleep.'],
    ['변경 사항을 듣고', '그게 우리한테 어떤 영향을 줘?', 'How does that affect us?'],
    ['우천 시 일정', '비가 경기 일정에 [영향을 줄] 수도 있어요.', 'Rain may {} the game schedule.'],
    ['Noise can affect your concentration.', '소음이 집중력에 영향을 줄 수 있어.'],
    '영향을 준다는 동사 affect 뒤에 대상을 바로 적어요. have an effect on과 비교해 보세요.',
    ['influence']
  );
  add(
    ['v294', 8, 'effect', 'ɪˈfɛkt', '명사', '효과, 영향'],
    ['약 복용', '약이 [효과]를 내기 시작했어.', 'The medicine started to take {}.'],
    ['해결책을 써 본 뒤', '아무 효과도 없었어.', 'It had no effect.'],
    [
      '변화에 따른 매출 분석',
      '그 변화는 매출에 긍정적인 [영향]을 줬어요.',
      'The change had a positive {} on sales.',
    ],
    ['The new rule takes effect in May.', '새 규정은 5월에 시행돼요.'],
    'take effect는 약효가 나타나거나 규정이 효력을 발휘하기 시작할 때 써요.'
  );
  add(
    ['v295', 8, 'sensitive', 'ˈsɛnsətɪv', '형용사', '민감한, 예민한'],
    ['체질 설명', '나는 밝은 빛에 [민감해].', "I'm {} to bright light."],
    ['화장품을 고르며', '내 피부는 정말 예민해.', 'My skin is very sensitive.'],
    ['평가를 받아들이는 태도', '그는 비판에 [민감한] 편이야.', 'He tends to be {} to criticism.'],
    ['My teeth are sensitive to cold drinks.', '찬 음료를 마시면 이가 시려.'],
    '민감하게 반응하는 대상은 sensitive to 뒤에 붙여요.'
  );
  add(
    ['v296', 8, 'sensible', 'ˈsɛnsəbəl', '형용사', '분별 있는, 현명한'],
    ['현실적인 선택', '그건 [현명한] 선택 같아.', 'That sounds like a {} choice.'],
    ['여러 대안을 검토한 뒤', '그게 가장 합리적인 계획이야.', "That's the most sensible plan."],
    ['여행 예약 조언', '미리 예약해 두는 게 [현명]할 거예요.', 'It would be {} to book ahead.'],
    ['She gave me some sensible advice.', '그녀가 내게 현실적으로 도움이 되는 조언을 해 줬어.'],
    'sensible은 판단이 합리적이라는 칭찬이에요. sensitive와 구분해요.'
  );
  add(
    ['v297', 9, 'economic', 'ˌiːkəˈnɑːmɪk', '형용사', '경제에 관한'],
    ['뉴스 읽기', '보고서가 [경제] 성장을 다뤄요.', 'The report covers {} growth.'],
    ['전문가에게 향후 상황을 물으며', '경제 전망은 어때요?', "What's the economic outlook?"],
    [
      '경기 침체와 자영업',
      '[경제] 위기로 많은 가게가 문을 닫았어요.',
      'Many shops closed during the {} crisis.',
    ],
    ['The city needs a new economic policy.', '그 도시는 새로운 경제 정책이 필요해요.'],
    '경제와 관련된 성장은 economic growth, 경제 정책은 economic policy예요.'
  );
  add(
    ['v298', 9, 'economical', 'ˌiːkəˈnɑːmɪkəl', '형용사', '비용이 적게 드는, 경제적인'],
    ['교통비 비교', '버스를 타는 게 더 [경제적이야].', 'Taking the bus is more {}.'],
    ['두 차의 유지비를 비교하며', '이 차는 연비가 좋아.', 'This car is economical to run.'],
    ['장보기 습관', '대량 구매가 늘 [경제적]일까요?', 'Is buying in bulk always {}?'],
    ['We need an economical way to heat the house.', '집을 저렴하게 난방할 방법이 필요해.'],
    '비용이나 자원을 적게 쓴다는 뜻으로 economical을 써요. 경제 전반에는 economic을 써요.'
  );
  add(
    ['v299', 10, 'complement', 'ˈkɑːmpləmənt', '동사', '보완하다, 잘 어울리다'],
    ['팀원 조합', '우리의 기술은 서로를 [보완해].', 'Our skills {} each other.'],
    ['벽지와 가구 색을 고르며', '두 색이 서로 잘 어울려.', 'The two colors complement each other.'],
    [
      '음식과 향신료의 조화',
      '이 허브는 생선 맛과 잘 [어울려요].',
      'These herbs {} the flavor of the fish.',
    ],
    ['The illustrations complement the text.', '삽화가 글을 잘 보완해 줘요.'],
    '서로의 장점을 살려 주는 건 e가 들어간 complement예요.'
  );
  add(
    ['v300', 9, 'compliment', 'ˈkɑːmpləmənt', '명사', '칭찬, 칭찬의 말'],
    ['칭찬에 답하기', '[칭찬] 고마워.', 'Thanks for the {}.'],
    ['친구가 농담처럼 칭찬했을 때', '칭찬으로 받아들일게.', "I'll take that as a compliment."],
    ['직접 만든 음식을 대접한 뒤', '그녀는 내 요리를 [칭찬]해 줬어.', 'She paid me a {} on my cooking.'],
    ['He meant it as a compliment.', '그 사람은 칭찬으로 한 말이었어.'],
    'pay someone a compliment는 누구에게 칭찬을 건네는 표현이에요. 철자 가운데 i를 확인해요.'
  );
})();
