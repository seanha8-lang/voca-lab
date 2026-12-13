/* g151~g250 — 실전 문법 확장(문제 2배 확충). 어휘 v156~v300과 같은 방식으로
   GRAMMAR에 덧붙이고 주제 팩은 GPACK에 등록합니다. 각 항목은 복습 변형
   (data/review-variants-extra.js), 연습 문장(data/practice.js), 사용 메모
   (data/grammar-notes-extra.js)와 함께 동작합니다. */
(() => {
  const added = [];
  const add = (id, level, pack, tag, ko, tiles, answers, model, explain, title, points, tip, extra) => {
    const row = { id, level, pack, tag, ko, tiles, answers, model, explain, dict: { title, points }, tip, ...(extra || {}) };
    GRAMMAR.push(row);
    added.push(row);
  };

  add(
    'g151', '9-1', 'tense', '현재완료 + since',
    '나는 2019년부터 이 회사에서 일하고 있어.',
    ['I', 'have', 'worked', 'at', 'this', 'company', 'since', '2019', 'work'],
    [['I', 'have', 'worked', 'at', 'this', 'company', 'since', '2019']],
    'I have worked at this company since 2019.',
    'since 뒤에는 일이 시작된 시점을 둬요. 2019년 같은 연도, last May, I was in college처럼 특정 시점이 와요. 지금까지 이어지는 일이라서 have worked를 써요.',
    '현재완료 + since + 시작 시점',
    [
      'since 2019는 “2019년부터 지금까지”라는 뜻이에요.',
      '기간을 말할 때는 for three years를 써요. since와 for를 바꿔 쓰지 않아요.',
      '의문문은 How long have you worked here?예요.',
    ],
    'since last year, since I moved here처럼 절이 와도 같은 방식으로 말해요.'
  );

  add(
    'g152', '8-2', 'tense', '현재완료 + ever (경험)',
    '서핑을 해 본 적 있어?',
    ['Have', 'you', 'ever', 'tried', 'surfing', 'try', 'did'],
    [['Have', 'you', 'ever', 'tried', 'surfing']],
    'Have you ever tried surfing?',
    '지금까지의 경험을 묻는 의문문이에요. Have와 주어를 바꾸고 ever를 과거분사 앞에 둬요. tried는 try의 과거분사예요.',
    'Have you ever + p.p.?',
    [
      'ever는 “지금까지 한 번이라도”라는 뜻으로 과거분사 앞에 와요.',
      '대답은 Yes, I have. / No, I haven’t.로 짧게 해요.',
      '경험을 말할 때는 I’ve been to Jeju처럼 have + p.p.를 써요.',
    ],
    '처음 만난 사람과 취미를 이야기할 때 가장 자주 쓰는 틀 중 하나예요.',
    {
      mistakes: {
        'Did you ever tried surfing?':
          '경험을 묻는 현재완료 의문문에서는 Did 대신 Have를 쓰고, 뒤에는 과거분사 tried가 와요.',
      },
    }
  );

  add(
    'g153', '8-2', 'tense', '현재완료 + never',
    '나는 제주도에 한 번도 가 본 적이 없어.',
    ['I', 'have', 'never', 'been', 'to', 'Jeju', 'went', 'go'],
    [['I', 'have', 'never', 'been', 'to', 'Jeju']],
    'I have never been to Jeju.',
    'never를 have와 과거분사 사이에 넣으면 “한 번도 ~한 적이 없다”가 돼요. “가 본 경험”은 have been to로 말해요.',
    'have never + p.p.',
    [
      'never에는 부정의 뜻이 담겨 있어서 don’t를 함께 쓰지 않아요.',
      'have gone to는 “가서 지금 없음”, have been to는 “가 본 적 있음”이에요.',
      '구어에서는 I’ve never been으로 줄여 말해요.',
    ],
    'I’ve never been there.처럼 there로 받으면 도시 이름을 반복하지 않아도 돼요.',
    {
      mistakes: {
        'I haven’t never been to Jeju.':
          'never 하나로 이미 부정이에요. haven’t를 함께 쓰면 이중 부정이 돼요.',
      },
    }
  );

  add(
    'g154', '9-2', 'tense', '미완료 기간 + 현재완료',
    '이번 주에 그 보고서를 세 번이나 다시 썼어.',
    ['I', 'have', 'rewritten', 'rewrote', 'the', 'report', 'three', 'times', 'this', 'week'],
    [['I', 'have', 'rewritten', 'the', 'report', 'three', 'times', 'this', 'week']],
    'I have rewritten the report three times this week.',
    '아직 끝나지 않은 기간(this week) 안의 일은 현재완료로 말해요. 지난주처럼 끝난 기간이면 과거형 rewrote를 써요.',
    '미완료 기간 + 현재완료',
    [
      'this week, today, this month처럼 아직 이어지는 기간에는 현재완료가 어울려요.',
      'yesterday, last week처럼 끝난 기간에는 과거형을 써요.',
      'rewrite의 과거분사는 rewritten이에요.',
    ],
    '오늘 몇 번 했는지 말할 때도 I’ve called him twice today처럼 현재완료를 써요.',
    {
      mistakes: {
        'I have rewritten the report last week.':
          '끝난 기간인 last week에는 현재완료를 쓰지 않고 rewrote를 써요.',
      },
    }
  );

  add(
    'g155', '7-2', 'tense', '현재진행으로 말하는 예정',
    '나는 내일 세 시에 치과에 가기로 되어 있어.',
    ['I', 'am', 'seeing', 'see', 'the', 'dentist', 'at', 'three', 'tomorrow'],
    [['I', 'am', 'seeing', 'the', 'dentist', 'at', 'three', 'tomorrow']],
    'I am seeing the dentist at three tomorrow.',
    '이미 정해 둔 약속은 현재진행형으로 말해요. 미래를 나타내는 tomorrow가 있어도 be -ing를 쓸 수 있어요.',
    '현재진행으로 말하는 예정',
    [
      'see a doctor, meet someone처럼 사람을 만나는 약속에 자주 써요.',
      'will은 그 자리에서 정한 일, be -ing는 이미 잡아 둔 일에 어울려요.',
      'at three tomorrow처럼 시간 표현이 미래임을 분명히 해 줘요.',
    ],
    '일정을 확인할 때 What are you doing tomorrow?라고 물으면 약속을 자연스럽게 물을 수 있어요.',
    {
      mistakes: {
        'I am see the dentist tomorrow.': '현재진행형은 be동사 뒤에 -ing가 와요. am seeing으로 써요.',
      },
    }
  );

  add(
    'g156', '7-1', 'tense', 'be about to + 동사원형',
    '우리는 막 출발하려던 참이야.',
    ['We', 'are', 'about', 'to', 'leave', 'leaving', 'will'],
    [['We', 'are', 'about', 'to', 'leave']],
    'We are about to leave.',
    'be about to + 동사원형은 “막 ~하려는 참”이라는 뜻이에요. 아주 가까운 미래를 말할 때 써요.',
    'be about to + 동사원형',
    [
      'to 뒤에는 동사원형 leave가 와요.',
      'just를 넣어 We’re just about to leave라고 하면 “막 나가려던 참”을 강조해요.',
      '과거형 was about to는 “하려던 참이었다”로, 실제로 했는지는 말해 주지 않아요.',
    ],
    '전화로 “지금 나가려는 중”이라고 할 때 I’m about to head out이라고 해요.',
    {
      mistakes: {
        'We are about to leaving.': 'about to 뒤에는 동사원형이 와요. leaving이 아니라 leave예요.',
      },
    }
  );

  add(
    'g157', '9-1', 'prep', 'be due + 마감 시점',
    '그 보고서는 금요일까지 내야 해.',
    ['The', 'report', 'is', 'due', 'on', 'Friday', 'by', 'will'],
    [['The', 'report', 'is', 'due', 'on', 'Friday']],
    'The report is due on Friday.',
    'be due는 제출 기한이 정해져 있다는 뜻이에요. 마감일 앞에는 on을 써요. due to는 “~때문에”라는 전치사구로도 쓰여서 문맥을 봐야 해요.',
    'be due + 마감 시점',
    [
      'is due on Friday는 “금요일이 마감”이라는 뜻이에요.',
      'be due to + 동사원형은 “~할 예정”이라는 뜻도 있어요. The train is due to arrive at six.',
      '급여나 청구서에도 Payment is due tomorrow처럼 써요.',
    ],
    '업무 메일에서 When is it due?라고 물으면 마감일을 바로 확인할 수 있어요.',
    {
      mistakes: {
        'The report is due until Friday.':
          '마감일 하나를 가리킬 때는 until이 아니라 on Friday 또는 by Friday를 써요.',
      },
    }
  );

  add(
    'g158', '8-1', 'tense', 'be supposed to + 동사원형',
    '나는 여섯 시에 그를 만나기로 되어 있어.',
    ['I', 'am', 'supposed', 'to', 'meet', 'him', 'at', 'six', 'meeting'],
    [['I', 'am', 'supposed', 'to', 'meet', 'him', 'at', 'six']],
    'I am supposed to meet him at six.',
    'be supposed to + 동사원형은 약속이나 규칙에 따라 “~하기로 되어 있다”는 뜻이에요. 내 의지보다 정해진 일이라는 점이 will과 달라요.',
    'be supposed to + 동사원형',
    [
      '“~해야 한다”지만 must보다 부드럽게 규칙이나 기대를 말해요.',
      '부정형 be not supposed to는 “~하면 안 된다”예요. You’re not supposed to park here.',
      '과거형 was supposed to는 “하기로 했는데 하지 않았다”는 뉘앙스가 자주 생겨요.',
    ],
    '상사가 시킨 일을 전할 때 I’m supposed to finish this by noon이라고 해요.',
    {
      mistakes: {
        'I am supposed to meeting him at six.': 'be supposed to 뒤에는 동사원형 meet이 와요.',
      },
    }
  );

  add(
    'g159', '10-1', 'tense', 'be likely to + 동사원형',
    '다음 달에 물가가 오를 것 같아.',
    ['Prices', 'are', 'likely', 'to', 'rise', 'rises', 'next', 'month', 'will'],
    [['Prices', 'are', 'likely', 'to', 'rise', 'next', 'month']],
    'Prices are likely to rise next month.',
    'be likely to + 동사원형은 “~할 것 같다”는 뜻으로, 근거 있는 예상을 말해요. to 뒤에는 동사원형 rise가 와요.',
    'be likely to + 동사원형',
    [
      'likely는 형용사라서 be동사 뒤에 와요.',
      'very likely, highly likely처럼 정도를 붙일 수 있어요.',
      '반대 뜻은 be unlikely to예요.',
    ],
    'It is likely that prices will rise처럼 that절로 바꿔 쓸 수도 있어요.',
    {
      mistakes: {
        'Prices are likely rise next month.': 'likely 뒤에는 to가 필요해요. are likely to rise로 써요.',
      },
    }
  );

  add(
    'g160', '8-1', 'mistake', 'tend to + 동사원형',
    '사람들은 이름을 잘 잊어버리는 경향이 있어.',
    ['People', 'tend', 'to', 'forget', 'forgets', 'names', 'usually'],
    [['People', 'tend', 'to', 'forget', 'names']],
    'People tend to forget names.',
    'tend to + 동사원형은 “~하는 경향이 있다”는 뜻이에요. 일반적인 성향을 말하므로 to 뒤에는 주어에 상관없이 forget을 써요.',
    'tend to + 동사원형',
    [
      'tend to는 습관적인 성향을 부드럽게 일반화할 때 써요.',
      'to 뒤에는 동사원형이 와요.',
      '물건에도 쓸 수 있어요. Cheap shoes tend to wear out fast.',
    ],
    'I tend to agree는 “대체로 동의해”라는 부드러운 찬성 표현이에요.',
    {
      mistakes: { 'People tend forget names.': 'tend 뒤에는 to가 필요해요. tend to forget으로 써요.' },
    }
  );

  for (const q of added) GPACK[q.id] = q.pack;
})();

(() => {
  const added = [];
  const add = (id, level, pack, tag, ko, tiles, answers, model, explain, title, points, tip, extra) => {
    const row = { id, level, pack, tag, ko, tiles, answers, model, explain, dict: { title, points }, tip, ...(extra || {}) };
    GRAMMAR.push(row);
    added.push(row);
  };

  add(
    'g161', '9-2', 'tense', 'had better + 동사원형',
    '너는 병원에 가 보는 게 좋겠어.',
    ['You', 'had', 'better', 'see', 'a', 'doctor', 'have', 'should'],
    [['You', 'had', 'better', 'see', 'a', 'doctor']],
    'You had better see a doctor.',
    'had better + 동사원형은 “~하는 게 좋겠다”는 뜻으로, 하지 않으면 안 좋은 일이 생긴다는 경고가 담겨 있어요. 말할 때는 You’d better로 줄여요.',
    'had better + 동사원형',
    [
      '형태는 과거지만 뜻은 지금이나 앞으로의 일이에요.',
      '부정은 had better not + 동사원형이에요.',
      'should보다 강하게 권고할 때 써요.',
    ],
    'You’d better not be late는 “늦지 마”라는 단단한 경고예요.',
    {
      mistakes: { 'You had better to see a doctor.': 'had better 뒤에는 to 없이 동사원형이 와요.' },
    }
  );

  add(
    'g162', '9-1', 'tense', 'ought to + 동사원형',
    '너는 그녀에게 사과하는 게 마땅해.',
    ['You', 'ought', 'to', 'apologize', 'to', 'her', 'should', 'apologizing'],
    [['You', 'ought', 'to', 'apologize', 'to', 'her']],
    'You ought to apologize to her.',
    'ought to + 동사원형은 도리나 마땅함을 말해요. 뜻은 should와 비슷하지만 to가 붙는 점이 달라요.',
    'ought to + 동사원형',
    [
      '부정은 ought not to예요.',
      '의문문은 Ought I to call her?처럼 ought를 앞으로 보내요.',
      '회화에서는 should를 더 많이 써요.',
    ],
    'You ought to be proud of yourself는 “자랑스러워할 만해”라는 격려예요.',
    {
      mistakes: { 'You ought apologize to her.': 'ought 뒤에는 to가 필요해요. ought to apologize로 써요.' },
    }
  );

  add(
    'g163', '10-2', 'tense', 'must have + 과거분사',
    '그녀는 버스를 놓쳤음에 틀림없어.',
    ['She', 'must', 'have', 'missed', 'the', 'bus', 'has', 'miss'],
    [['She', 'must', 'have', 'missed', 'the', 'bus']],
    'She must have missed the bus.',
    'must have + 과거분사는 과거 일에 대한 강한 추측이에요. “~였음에 틀림없다”라는 뜻으로, 근거를 보고 확신할 때 써요.',
    'must have + p.p.',
    [
      '과거 사실을 강하게 추측해요.',
      '부정 추측은 must not have가 아니라 cannot have를 써요.',
      '과거분사 missed를 붙여요.',
    ],
    '그가 아직 안 왔다는 상황에서 He must have forgotten.이라고 하면 거의 확신하는 거예요.',
    {
      mistakes: { 'She must has missed the bus.': 'must 뒤에는 원형 have가 와요. 주어가 she여도 has가 아니에요.' },
    }
  );

  add(
    'g164', '11-1', 'tense', 'needn’t have + 과거분사',
    '너는 서두를 필요가 없었어. 시간이 넉넉했거든.',
    ['You', 'needn’t', 'have', 'hurried', 'need', 'didn’t', 'hurry'],
    [['You', 'needn’t', 'have', 'hurried']],
    'You needn’t have hurried.',
    'needn’t have + 과거분사는 “(실제로 했지만) 할 필요가 없었다”는 뜻이에요. 실제로 하지 않았다면 didn’t need to를 써요.',
    'needn’t have p.p. vs didn’t need to',
    [
      'needn’t have hurried는 서둘렀지만 안 서둘러도 됐다는 뜻이에요.',
      'didn’t need to hurry는 서두를 필요가 없어서 서두르지 않았다는 뜻이에요.',
      'needn’t는 need not의 축약형이에요.',
    ],
    '상대가 괜히 수고했을 때 You needn’t have!라고 짧게 말하기도 해요.',
    {
      mistakes: {
        'You needn’t have to hurry.': 'needn’t 자체가 need not이라서 뒤에 have to를 붙이지 않아요.',
      },
    }
  );

  add(
    'g165', '8-2', 'tense', 'would rather + 동사원형',
    '나는 오늘 밤에는 집에 있는 게 낫겠어.',
    ['I', 'would', 'rather', 'stay', 'home', 'tonight', 'better', 'prefer'],
    [['I', 'would', 'rather', 'stay', 'home', 'tonight']],
    'I would rather stay home tonight.',
    'would rather + 동사원형은 “차라리 ~하는 게 낫겠다”는 뜻이에요. 두 선택을 비교할 때는 would rather A than B를 써요.',
    'would rather + 동사원형',
    [
      'than 뒤에도 동사원형이 와요. I’d rather walk than take a taxi.',
      '말할 때는 I’d rather로 줄여요.',
      '상대에게는 Would you rather stay home?으로 물어요.',
    ],
    'I’d rather not은 “사양할게”라는 부드러운 거절이에요.',
    {
      mistakes: { 'I would rather to stay home.': 'would rather 뒤에는 to 없이 동사원형이 와요.' },
    }
  );

  add(
    'g166', '8-1', 'mistake', 'prefer A to B',
    '나는 커피보다 차를 더 좋아해.',
    ['I', 'prefer', 'tea', 'to', 'coffee', 'than', 'better'],
    [['I', 'prefer', 'tea', 'to', 'coffee']],
    'I prefer tea to coffee.',
    'prefer A to B는 “B보다 A를 더 좋아하다”예요. 비교 대상 앞에는 than이 아니라 to를 써요.',
    'prefer A to B',
    [
      'to 뒤에는 명사나 동명사가 와요. I prefer walking to driving.',
      '“차라리 ~하겠다”는 would rather와 구분해요.',
      '훨씬 더 좋아한다면 I much prefer tea to coffee처럼 much를 붙여요.',
    ],
    '어느 쪽이든 괜찮다면 Either is fine with me라고 해요.',
    {
      mistakes: { 'I prefer tea than coffee.': 'prefer와 함께 비교할 때는 than이 아니라 to를 써요.' },
    }
  );

  add(
    'g167', '9-2', 'tense', 'be willing to + 동사원형',
    '그녀는 기꺼이 우리를 도와줄 의향이 있어.',
    ['She', 'is', 'willing', 'to', 'help', 'us', 'will', 'helps'],
    [['She', 'is', 'willing', 'to', 'help', 'us']],
    'She is willing to help us.',
    'be willing to + 동사원형은 “기꺼이 ~할 의향이 있다”는 뜻이에요. 상대의 부탁을 흔쾌히 받아들일 때 써요.',
    'be willing to + 동사원형',
    [
      'willing은 “마음이 있는”이라는 형용사예요.',
      '부정형 be not willing to는 “할 생각이 없다”예요.',
      'Would you be willing to는 정중한 부탁 표현이에요.',
    ],
    '업무 메일에서 Would you be willing to join the call?이라고 정중히 부탁해요.',
    {
      mistakes: { 'She is willing to helps us.': 'to 뒤에는 동사원형 help가 와요.' },
    }
  );

  add(
    'g168', '10-1', 'tense', 'be bound to + 동사원형',
    '그는 곧 진실을 알게 될 거야.',
    ['He', 'is', 'bound', 'to', 'find', 'out', 'will', 'finds'],
    [['He', 'is', 'bound', 'to', 'find', 'out']],
    'He is bound to find out.',
    'be bound to + 동사원형은 “틀림없이 ~할 것이다”라는 뜻이에요. 거의 확실한 결과를 말할 때 써요.',
    'be bound to + 동사원형',
    [
      'bound는 여기서 “묶인”이 아니라 “확실한”이라는 뜻으로 쓰여요.',
      'find out은 “알게 되다”라는 구동사예요.',
      'be sure to와 뜻이 비슷해요.',
    ],
    'It’s bound to rain은 “비 올 게 뻔해”라는 예상이에요.',
    {
      mistakes: { 'He is bound find out.': 'bound 뒤에는 to가 필요해요. be bound to find out으로 써요.' },
    }
  );

  add(
    'g169', '9-1', 'order', 'Would you mind + -ing?',
    '창문 좀 열어 주시겠어요?',
    ['Would', 'you', 'mind', 'opening', 'the', 'window', 'open', 'to'],
    [['Would', 'you', 'mind', 'opening', 'the', 'window']],
    'Would you mind opening the window?',
    'Would you mind + 동명사는 “~해 주시겠어요?”라는 정중한 부탁이에요. mind 뒤에는 동명사가 와요.',
    'Would you mind + -ing?',
    [
      'mind 뒤에는 동명사가 와요.',
      '“싫다”는 대답은 No, not at all.이에요. “네, 좀 불편해요”는 Yes, I do.',
      'Would you mind if I opened the window?처럼 내가 할 일을 양해 구할 때도 써요.',
    ],
    '부탁을 거절할 때는 Actually, I’m a bit cold.처럼 이유를 붙이면 부드러워요.',
    {
      mistakes: { 'Would you mind to open the window?': 'mind 뒤에는 동명사가 와요. to open이 아니라 opening이에요.' },
    }
  );

  add(
    'g170', '7-2', 'mistake', 'be worth + 동명사',
    '이 박물관은 방문할 가치가 있어.',
    ['This', 'museum', 'is', 'worth', 'visiting', 'visit', 'worthy'],
    [['This', 'museum', 'is', 'worth', 'visiting']],
    'This museum is worth visiting.',
    'be worth + 동명사는 “~할 가치가 있다”는 뜻이에요. worth 뒤에는 동명사가 와요. 가치의 정도는 very가 아니라 well worth로 꾸며요.',
    'be worth + -ing',
    [
      'worth 뒤에는 동명사가 와요.',
      '가치의 정도는 well worth, definitely worth로 표현해요.',
      'It’s worth a try는 “해 볼 만해”라는 짧은 표현이에요.',
    ],
    '값을 치를 만하다는 뜻으로 The view alone is worth the trip이라고도 해요.',
    {
      mistakes: { 'This museum is worth to visit.': 'worth 뒤에는 to부정사가 아니라 동명사가 와요. worth visiting이에요.' },
    }
  );

  for (const q of added) GPACK[q.id] = q.pack;
})();

(() => {
  const added = [];
  const add = (id, level, pack, tag, ko, tiles, answers, model, explain, title, points, tip, extra) => {
    const row = { id, level, pack, tag, ko, tiles, answers, model, explain, dict: { title, points }, tip, ...(extra || {}) };
    GRAMMAR.push(row);
    added.push(row);
  };

  add(
    'g171', '9-2', 'mistake', 'can’t help + 동명사',
    '그 농담에 웃지 않을 수 없었어.',
    ['I', 'couldn’t', 'help', 'laughing', 'laugh', 'at', 'the', 'joke'],
    [['I', 'couldn’t', 'help', 'laughing', 'at', 'the', 'joke']],
    'I couldn’t help laughing at the joke.',
    'can’t help + 동명사는 “~하지 않을 수 없다”는 뜻이에요. help를 “돕다”가 아니라 “피하다”로 이해하면 쉬워요.',
    'can’t help + -ing',
    ['help 뒤에는 동명사가 와요.', '과거에는 couldn’t help를 써요.', 'I couldn’t help it은 “어쩔 수 없었어”라는 짧은 표현이에요.'],
    '웃음이 터질 때 I couldn’t help but smile이라고도 해요.',
    {
      mistakes: { 'I couldn’t help to laugh.': 'help 뒤에는 to부정사가 아니라 동명사가 와요. laughing이에요.' },
    }
  );

  add(
    'g172', '8-1', 'mistake', 'be busy + 동명사',
    '그녀는 보고서를 준비하느라 바빠.',
    ['She', 'is', 'busy', 'preparing', 'the', 'report', 'prepare', 'to'],
    [['She', 'is', 'busy', 'preparing', 'the', 'report']],
    'She is busy preparing the report.',
    'be busy + 동명사는 “~하느라 바쁘다”는 뜻이에요. busy 뒤에는 동명사가 와요.',
    'be busy + -ing',
    [
      'busy 뒤에는 동명사가 와요.',
      '전치사 with를 넣어 busy with the report라고도 해요.',
      '“바빠서 ~할 수 없다”는 too busy to prepare예요.',
    ],
    '연락이 늦을 때 Sorry, I’ve been busy getting ready for the trip이라고 해요.',
    {
      mistakes: { 'She is busy to prepare the report.': 'be busy 뒤에는 to부정사가 아니라 동명사가 와요.' },
    }
  );

  add(
    'g173', '8-1', 'mistake', 'avoid + 동명사',
    '나는 늦게 먹는 것을 피해.',
    ['I', 'avoid', 'eating', 'late', 'at', 'night', 'eat', 'to'],
    [['I', 'avoid', 'eating', 'late', 'at', 'night']],
    'I avoid eating late at night.',
    'avoid + 동명사는 “~하는 것을 피하다”예요. avoid 뒤에는 동명사가 와요.',
    'avoid + -ing',
    [
      'avoid 뒤에는 동명사가 와요.',
      '명사도 올 수 있어요. avoid the traffic.',
      '비슷한 뜻의 prevent는 prevent someone from -ing 형태로 써요.',
    ],
    '건강 조언에서 avoid drinking too much coffee처럼 자주 써요.',
    {
      mistakes: { 'I avoid to eat late.': 'avoid 뒤에는 to부정사가 아니라 동명사가 와요.' },
    }
  );

  add(
    'g174', '9-1', 'mistake', 'consider + 동명사',
    '우리는 부산으로 이사하는 것을 고려하고 있어.',
    ['We', 'are', 'considering', 'moving', 'to', 'Busan', 'move', 'consider'],
    [['We', 'are', 'considering', 'moving', 'to', 'Busan']],
    'We are considering moving to Busan.',
    'consider + 동명사는 “~하는 것을 고려하다”예요. 진행형과 함께 쓰면 “지금 검토 중”이라는 뜻이 돼요.',
    'consider + -ing',
    [
      'consider 뒤에는 동명사가 와요.',
      'consider me to be는 “~라고 여기다”라는 다른 뜻이에요.',
      '검토 중이라는 뜻으로 We’re looking into it이라고도 해요.',
    ],
    '결정을 미룰 때 We’re still considering our options.이라고 해요.',
    {
      mistakes: {
        'We are considering to move to Busan.': 'consider 뒤에는 to부정사가 아니라 동명사가 와요.',
      },
    }
  );

  add(
    'g175', '8-1', 'mistake', 'keep + 동명사 (계속)',
    '그는 같은 질문을 계속했어.',
    ['He', 'kept', 'asking', 'the', 'same', 'question', 'ask', 'keeps'],
    [['He', 'kept', 'asking', 'the', 'same', 'question']],
    'He kept asking the same question.',
    'keep + 동명사는 “계속 ~하다”예요. 과거에는 kept를 써요. keep on -ing로도 말해요.',
    'keep + -ing',
    [
      'keep 뒤에는 동명사가 와요.',
      'keep someone waiting은 “누군가를 계속 기다리게 하다”예요.',
      '같은 일이 반복된다는 뉘앙스가 생겨요.',
    ],
    '응원할 때 Keep going!이라고 짧게 말해요.',
    {
      mistakes: { 'He kept to ask the same question.': 'keep 뒤에는 to부정사가 아니라 동명사가 와요. kept asking이에요.' },
    }
  );

  add(
    'g176', '7-2', 'prep', 'instead of + 동명사',
    '나는 운전하는 대신 걸어서 갔어.',
    ['I', 'walked', 'instead', 'of', 'driving', 'drive', 'than'],
    [['I', 'walked', 'instead', 'of', 'driving']],
    'I walked instead of driving.',
    'instead of는 전치사구라서 뒤에 동명사가 와요. “~하는 대신에”라는 뜻으로 두 행동을 비교해요.',
    'instead of + -ing',
    [
      'of 뒤에는 명사나 동명사가 와요.',
      'instead만 쓰면 “그 대신”이라는 부사예요. I stayed home instead.',
      'rather than + 동사원형과도 비교해 보세요.',
    ],
    '커피 대신 차를 마실 때 I had tea instead of coffee라고 해요.',
    {
      mistakes: { 'I walked instead of to drive.': 'instead of 뒤에는 to부정사가 아니라 동명사가 와요.' },
    }
  );

  add(
    'g177', '7-2', 'prep', 'without + 동명사',
    '그녀는 인사도 없이 자리를 떴어.',
    ['She', 'left', 'without', 'saying', 'goodbye', 'say', 'to'],
    [['She', 'left', 'without', 'saying', 'goodbye']],
    'She left without saying goodbye.',
    'without + 동명사는 “~하지 않고”라는 뜻이에요. 전치사 뒤라서 동명사가 와요.',
    'without + -ing',
    [
      'without 뒤에는 동명사가 와요.',
      '“말없이”는 without a word처럼 명사로도 써요.',
      '이미 부정의 뜻이라서 don’t를 따로 넣지 않아요.',
    ],
    '확인 없이 결정할 때 We can’t move on without checking first라고 해요.',
    {
      mistakes: { 'She left without say goodbye.': 'without 뒤에는 동사원형이 아니라 동명사가 와요. saying이에요.' },
    }
  );

  add(
    'g178', '8-2', 'prep', 'by + 동명사 (수단)',
    '나는 매일 일기를 써서 영어를 늘려.',
    ['I', 'improve', 'my', 'English', 'by', 'writing', 'a', 'journal', 'every', 'day', 'write'],
    [['I', 'improve', 'my', 'English', 'by', 'writing', 'a', 'journal', 'every', 'day']],
    'I improve my English by writing a journal every day.',
    'by + 동명사는 “~함으로써”라는 수단을 나타내요. 어떻게 하는지 설명할 때 써요.',
    'by + -ing',
    [
      'by 뒤에는 동명사가 와요.',
      'with는 도구, by는 방법이라는 차이가 있어요.',
      '“~해서 고마워”는 Thank you for -ing예요.',
    ],
    '스트레스를 푸는 방법을 말할 때 I relax by taking a walk라고 해요.',
    {
      mistakes: { 'I improve my English by write a journal.': 'by 뒤에는 동사원형이 아니라 동명사가 와요.' },
    }
  );

  add(
    'g179', '11-2', 'prep', 'on + 동명사 (하자마자)',
    '그 소식을 듣자마자 그녀는 울음을 터뜨렸어.',
    ['She', 'burst', 'into', 'tears', 'on', 'hearing', 'the', 'news', 'hear'],
    [['She', 'burst', 'into', 'tears', 'on', 'hearing', 'the', 'news']],
    'She burst into tears on hearing the news.',
    'on + 동명사는 “~하자마자”라는 뜻이에요. upon + 동명사로도 써요. 일상 회화에서는 as soon as가 더 흔해요.',
    'on + -ing (하자마자)',
    [
      'on이나 upon 뒤에는 동명사가 와요.',
      'as soon as + 절과 같은 뜻이에요.',
      '주로 글말이나 격식 있는 말에서 써요.',
    ],
    '이메일에서 On receiving your message, I called him.처럼 격식 있게 써요.',
    {
      mistakes: { 'She burst into tears on hear the news.': 'on 뒤에는 동사원형이 아니라 동명사가 와요. hearing이에요.' },
    }
  );

  add(
    'g180', '9-2', 'mistake', 'have + 목적어 + 과거분사',
    '나는 자전거를 수리했어. (사람에게 맡겨서)',
    ['I', 'had', 'my', 'bike', 'repaired', 'repair', 'fix'],
    [['I', 'had', 'my', 'bike', 'repaired']],
    'I had my bike repaired.',
    'have + 목적어 + 과거분사는 “(다른 사람에게) ~을 맡겨 하게 하다”예요. 목적어와 과거분사 사이에 by someone이 생략된 형태예요.',
    'have + 목적어 + p.p.',
    [
      '시킨 사람을 말하려면 by a mechanic을 붙여요.',
      'get + 목적어 + p.p.도 같은 뜻이에요.',
      'have someone repair it은 사람이 직접 할 때 쓰는 형태예요.',
    ],
    '머리를 자를 때 I got my hair cut이라고 해요.',
    {
      mistakes: { 'I had my bike repair.': '목적어 뒤에는 과거분사가 와요. repaired가 맞아요.' },
    }
  );

  for (const q of added) GPACK[q.id] = q.pack;
})();

(() => {
  const added = [];
  const add = (id, level, pack, tag, ko, tiles, answers, model, explain, title, points, tip, extra) => {
    const row = { id, level, pack, tag, ko, tiles, answers, model, explain, dict: { title, points }, tip, ...(extra || {}) };
    GRAMMAR.push(row);
    added.push(row);
  };

  add(
    'g181', '9-1', 'order', '관계대명사 what',
    '이게 내가 찾던 바로 그거야.',
    ['This', 'is', 'what', 'I', 'was', 'looking', 'for', 'that', 'which'],
    [['This', 'is', 'what', 'I', 'was', 'looking', 'for']],
    'This is what I was looking for.',
    'what은 “~하는 것”이라는 뜻의 관계대명사예요. 앞에 명사가 없고 그 자체가 명사 역할을 해요. that이나 which는 앞에 명사가 있어야 해요.',
    '관계대명사 what',
    [
      'what은 the thing that으로 바꿔 볼 수 있어요.',
      'what 뒤에서 looking for의 목적어 자리가 비어 있어요.',
      '“무엇”이라는 의문사 what과 구분해요.',
    ],
    '필요한 걸 정확히 말할 때 This is exactly what I needed.라고 해요.',
    {
      mistakes: { 'This is that I was looking for.': '앞에 명사가 없을 때는 that이 아니라 what을 써요.' },
    }
  );

  add(
    'g182', '10-1', 'order', '목적격 관계대명사 whom',
    '그분이 내가 어제 만난 선생님이야.',
    ['She', 'is', 'the', 'teacher', 'whom', 'I', 'met', 'yesterday', 'who', 'which'],
    [['She', 'is', 'the', 'teacher', 'whom', 'I', 'met', 'yesterday']],
    'She is the teacher whom I met yesterday.',
    '관계대명사 목적격은 whom이나 who를 써요. whom은 격식을 차린 글에서 잘 보이고, 회화에서는 who나 that이 흔해요. 목적격 관계대명사는 생략할 수도 있어요.',
    '목적격 관계대명사 whom',
    [
      '전치사 뒤에서는 whom을 써요. the person to whom I spoke.',
      '회화에서는 who나 that으로 바꿔도 돼요.',
      '목적격은 생략할 수 있어요. the teacher I met yesterday.',
    ],
    '이메일 첫 줄의 To whom it may concern은 “관계자분께”라는 격식 표현이에요.',
    {
      mistakes: {
        'She is the teacher who I met her yesterday.':
          '관계대명사가 목적어 역할을 하므로 her를 다시 쓰지 않아요.',
      },
    }
  );

  add(
    'g183', '11-1', 'order', '전치사 + 관계대명사 whom',
    '그분이 내가 이야기했던 사람이야.',
    ['He', 'is', 'the', 'person', 'to', 'whom', 'I', 'spoke', 'who', 'that'],
    [['He', 'is', 'the', 'person', 'to', 'whom', 'I', 'spoke']],
    'He is the person to whom I spoke.',
    '전치사가 관계대명사 앞에 오면 사람에는 whom을 써요. 회화에서는 전치사를 문장 끝에 두고 who나 that을 쓰는 편이 자연스러워요.',
    '전치사 + whom',
    [
      '전치사 뒤에는 that을 쓸 수 없어요.',
      '회화에서는 the person I spoke to가 자연스러워요.',
      '사물이면 the book about which we talked처럼 which를 써요.',
    ],
    '격식 있는 편지에서는 the person to whom this may concern처럼 써요.',
    {
      mistakes: { 'He is the person to who I spoke.': '전치사 뒤에서는 who가 아니라 whom을 써요.' },
    }
  );

  add(
    'g184', '10-2', 'order', '복합관계대명사 whoever',
    '누구든 준비된 사람은 들어와도 돼.',
    ['Whoever', 'is', 'ready', 'can', 'come', 'in', 'Who', 'whomever'],
    [['Whoever', 'is', 'ready', 'can', 'come', 'in']],
    'Whoever is ready can come in.',
    'whoever는 “누구든 ~하는 사람”이라는 뜻이에요. 문장에서 주어 역할을 하면 whoever를 써요.',
    '복합관계대명사 whoever',
    [
      'whoever는 anyone who로 바꿔 볼 수 있어요.',
      '목적어 자리에는 whomever를 쓰지만 회화에서는 whoever가 흔해요.',
      'whatever, whenever, wherever도 같은 방식이에요.',
    ],
    '문을 열어 둘 때 Whoever comes first can wait inside.라고 해요.',
    {
      mistakes: { 'Whoever are ready can come in.': 'whoever는 단수처럼 다뤄서 is를 써요.' },
    }
  );

  add(
    'g185', '9-2', 'order', '관계부사 when',
    '그날이 내가 처음 그녀를 만난 날이야.',
    ['That', 'was', 'the', 'day', 'when', 'I', 'first', 'met', 'her', 'which', 'that'],
    [['That', 'was', 'the', 'day', 'when', 'I', 'first', 'met', 'her']],
    'That was the day when I first met her.',
    '관계부사 when은 시간을 나타내는 명사 뒤에서 “~했던 때”를 이어 줘요. when 뒤에는 완전한 문장이 옵니다.',
    '관계부사 when',
    [
      'the day when, the time when처럼 시간 명사 뒤에 써요.',
      'when은 on which로 바꿀 수 있어요.',
      'the day that I met her처럼 that으로도 쓸 수 있어요.',
    ],
    '장소를 이을 때는 where를 쓰는 것과 구분해요.',
    {
      mistakes: { 'That was the day which I first met her.': '때를 나타내는 the day 뒤에는 which가 아니라 when을 써요.' },
    }
  );

  add(
    'g186', '8-2', 'order', '관계부사 why',
    '그게 내가 그를 믿는 이유야.',
    ['That', 'is', 'the', 'reason', 'why', 'I', 'trust', 'him', 'which', 'because'],
    [['That', 'is', 'the', 'reason', 'why', 'I', 'trust', 'him']],
    'That is the reason why I trust him.',
    'the reason why는 “~하는 이유”예요. 회화에서는 the reason을 빼고 That’s why I trust him.이라고 더 자주 말해요.',
    '관계부사 why',
    [
      'the reason why 뒤에는 완전한 문장이 와요.',
      'That’s why는 “그래서”라는 뜻의 연결 표현이에요.',
      'the reason that으로도 쓸 수 있어요.',
    ],
    '이유를 설명한 뒤 That’s why I asked.라고 마무리하면 자연스러워요.',
    {
      mistakes: { 'That is the reason because I trust him.': '이유를 이어 말할 때는 because가 아니라 why를 써요.' },
    }
  );

  add(
    'g187', '8-1', 'order', '의문문의 전치사 위치',
    '누구와 이야기했어?',
    ['Who', 'did', 'you', 'talk', 'to', 'whom', 'talked'],
    [['Who', 'did', 'you', 'talk', 'to']],
    'Who did you talk to?',
    '의문사가 목적어일 때는 Who did you talk to?처럼 전치사를 문장 끝에 두는 것이 자연스러워요. 격식을 차리면 To whom did you talk?이라고 해요.',
    '의문문의 전치사 위치',
    [
      '회화에서는 전치사를 끝에 남겨요.',
      '격식 있는 글에서는 To whom did you talk?처럼 앞에 둬요.',
      '대답할 때는 I talked to the manager.처럼 전치사를 다시 써요.',
    ],
    '전화로 Who am I speaking to?라고 물으면 담당자를 확인할 수 있어요.',
    {
      mistakes: { 'Whom did you talk to him?': '의문사가 이미 목적어 역할을 하므로 him을 다시 쓰지 않아요.' },
    }
  );

  add(
    'g188', '7-1', 'order', 'look like로 생김새 묻기',
    '그거 어떻게 생겼어?',
    ['What', 'does', 'it', 'look', 'like', 'is', 'looks'],
    [['What', 'does', 'it', 'look', 'like']],
    'What does it look like?',
    'look like는 “~처럼 보이다”예요. What does it look like?는 모양이나 생김새를 묻는 표현이고, like는 문장 끝에 남아요.',
    'What does it look like?',
    [
      'look like 뒤에 명사가 와요. It looks like a cat.',
      '“어떤 사람이야?”는 What is he like?처럼 be like를 써요.',
      '과거에는 What did it look like?예요.',
    ],
    '잃어버린 물건을 찾을 때 What does it look like?라고 먼저 물어요.',
    {
      mistakes: { 'What does it look?': 'look like는 한 묶음이라 like를 빼면 안 돼요.' },
    }
  );

  add(
    'g189', '7-2', 'order', 'How long does it take?',
    '거기까지 가는 데 얼마나 걸려?',
    ['How', 'long', 'does', 'it', 'take', 'to', 'get', 'there', 'takes'],
    [['How', 'long', 'does', 'it', 'take', 'to', 'get', 'there']],
    'How long does it take to get there?',
    '걸리는 시간을 물을 때는 How long does it take to + 동사원형을 써요. take 뒤에 사람이 오면 How long does it take you to get there?가 돼요.',
    'How long does it take?',
    [
      'take 뒤에는 시간이 오고, to부정사가 그 일을 설명해요.',
      '사람을 넣으면 take you to get there처럼 돼요.',
      '답은 It takes about twenty minutes.예요.',
    ],
    '택시를 탈 때 How long will it take?라고 물으면 도착 시간을 가늠할 수 있어요.',
    {
      mistakes: { 'How long does it take to getting there?': 'to 뒤에는 동사원형 get이 와요.' },
    }
  );

  add(
    'g190', '7-1', 'order', 'So / Neither로 동의하기',
    '나도 매운 음식을 못 먹어.',
    ['Neither', 'do', 'I', 'So', 'either'],
    [['Neither', 'do', 'I']],
    'Neither do I.',
    '앞사람의 부정문에 “나도 그래”라고 할 때 Neither + 조동사 + 주어를 써요. 앞 문장이 긍정이면 So do I.를 써요.',
    'So / Neither + 조동사 + 주어',
    [
      '앞 문장의 조동사를 그대로 가져와요. be동사면 Neither am I.',
      '긍정은 So do I, 부정은 Neither do I예요.',
      'too, either만으로도 짧게 답할 수 있어요.',
    ],
    '상대가 I’m not hungry.라고 하면 Neither am I.라고 받아요.',
    {
      mistakes: { 'Neither I do.': 'Neither 뒤에 조동사 do, 그다음 주어 I가 와요.' },
    }
  );

  for (const q of added) GPACK[q.id] = q.pack;
})();

(() => {
  const added = [];
  const add = (id, level, pack, tag, ko, tiles, answers, model, explain, title, points, tip, extra) => {
    const row = { id, level, pack, tag, ko, tiles, answers, model, explain, dict: { title, points }, tip, ...(extra || {}) };
    GRAMMAR.push(row);
    added.push(row);
  };

  add(
    'g191', '7-1', 'order', 'both A and B',
    '관리자와 직원 모두 동의했어.',
    ['Both', 'the', 'manager', 'and', 'the', 'staff', 'agreed', 'either'],
    [['Both', 'the', 'manager', 'and', 'the', 'staff', 'agreed']],
    'Both the manager and the staff agreed.',
    'both A and B는 “A와 B 둘 다”예요. 동사는 두 대상 전체를 받아 복수로 맞춰요.',
    'both A and B',
    [
      'both를 첫 대상 앞에, and를 둘째 대상 앞에 둬요.',
      '동사는 복수형 agreed를 써요.',
      '부정문에서는 both 대신 neither를 써요.',
    ],
    '두 가지를 함께 강조할 때 The plan is both cheap and effective.처럼 형용사도 연결해요.',
    {
      mistakes: {
        'Both the manager and the staff agrees.': '두 대상 전체라서 복수 동사 agree를 써요.',
      },
    }
  );

  add(
    'g192', '7-2', 'order', 'either A or B',
    '우리는 토요일이나 일요일에 만날 수 있어.',
    ['We', 'can', 'meet', 'either', 'Saturday', 'or', 'Sunday', 'both', 'and'],
    [['We', 'can', 'meet', 'either', 'Saturday', 'or', 'Sunday']],
    'We can meet either Saturday or Sunday.',
    'either A or B는 “A 또는 B 중 하나”예요. 동사는 가까운 쪽 명사에 맞추는 경우가 많아요.',
    'either A or B',
    [
      'either를 첫 대상 앞에, or를 둘째 앞에 둬요.',
      '동사는 보통 가까운 명사에 맞춰요.',
      '둘 다 부정할 때는 neither A nor B를 써요.',
    ],
    '메뉴에서 고를 때 Either is fine with me.라고 해요.',
    {
      mistakes: { 'We can meet either Saturday and Sunday.': '둘 중 하나를 고를 때는 and가 아니라 or를 써요.' },
    }
  );

  add(
    'g193', '10-1', 'order', 'not only A but also B',
    '그녀는 영어뿐 아니라 중국어도 가르쳐.',
    ['She', 'teaches', 'not', 'only', 'English', 'but', 'also', 'Chinese', 'and'],
    [['She', 'teaches', 'not', 'only', 'English', 'but', 'also', 'Chinese']],
    'She teaches not only English but also Chinese.',
    'not only A but also B는 “A뿐 아니라 B도”예요. 말할 때는 but also를 but으로 줄이기도 해요.',
    'not only A but also B',
    [
      '강조하는 대상이 B 쪽으로 옮겨 가요.',
      '문장 앞에 쓰면 도치가 일어나요. Not only did she teach, but…',
      '회화에서는 but also 대신 but을 쓰기도 해요.',
    ],
    '장점을 강조할 때 It’s not only cheap but also durable.이라고 해요.',
    {
      mistakes: { 'She teaches not only English and also Chinese.': 'not only 뒤에는 but also로 이어요.' },
    }
  );

  add(
    'g194', '10-2', 'mistake', 'as well as (뿐 아니라)',
    '그는 영어뿐 아니라 스페인어도 해.',
    ['He', 'speaks', 'Spanish', 'as', 'well', 'as', 'English', 'and', 'too'],
    [['He', 'speaks', 'Spanish', 'as', 'well', 'as', 'English']],
    'He speaks Spanish as well as English.',
    'as well as는 “~뿐 아니라”라는 뜻이에요. 동사는 앞에 나온 주어에 맞춰요.',
    'as well as',
    [
      '동사는 첫 번째 주어에 맞춰요. He speaks…',
      'too, also보다 격식 있는 느낌이에요.',
      '주어가 길어져도 앞 주어에 동사를 맞춰요. The teacher, as well as the students, was…',
    ],
    '이메일에서 Please send the file as well as the photos.라고 해요.',
    {
      mistakes: { 'He speak Spanish as well as English.': '동사는 앞의 주어 He에 맞춰 speaks를 써요.' },
    }
  );

  add(
    'g195', '8-1', 'mistake', 'few vs a few',
    '이 도시에는 좋은 카페가 거의 없어.',
    ['There', 'are', 'few', 'good', 'cafes', 'in', 'this', 'city', 'a'],
    [['There', 'are', 'few', 'good', 'cafes', 'in', 'this', 'city']],
    'There are few good cafes in this city.',
    'few는 “거의 없다”는 부정적인 뜻이고, a few는 “몇 개 있다”는 긍정적인 뜻이에요. 셀 수 있는 명사에 써요.',
    'few vs a few',
    [
      'few good cafes는 좋은 카페가 거의 없다는 뜻이에요.',
      'a few good cafes는 좋은 카페가 몇 개 있다는 뜻이에요.',
      '셀 수 없는 명사에는 little과 a little을 써요.',
    ],
    '시간이 거의 없을 때 I have few options.라고 하고, 조금 있을 때는 a few options예요.',
    {
      mistakes: {
        'There are a few good cafes, so it is hard to find one.':
          '찾기 어렵다는 뜻에는 “거의 없다”는 few를 써요.',
      },
    }
  );

  add(
    'g196', '8-1', 'mistake', 'little vs a little',
    '나는 시간이 거의 없어.',
    ['I', 'have', 'little', 'time', 'a', 'few', 'times'],
    [['I', 'have', 'little', 'time']],
    'I have little time.',
    'little은 셀 수 없는 명사 앞에서 “거의 없다”는 뜻이고, a little은 “조금 있다”는 뜻이에요.',
    'little vs a little',
    [
      'little time은 시간이 거의 없다는 뜻이에요.',
      'a little time은 시간이 조금 있다는 뜻이에요.',
      '셀 수 있는 명사에는 few와 a few를 써요.',
    ],
    '커피를 조금 더 원할 때 Just a little, please.라고 해요.',
    {
      mistakes: { 'I have few time.': 'time은 셀 수 없어서 few가 아니라 little을 써요.' },
    }
  );

  add(
    'g197', '8-2', 'mistake', 'most of the + 복수명사',
    '직원 대부분이 재택근무를 원해.',
    ['Most', 'of', 'the', 'employees', 'want', 'wants', 'to', 'work', 'from', 'home'],
    [['Most', 'of', 'the', 'employees', 'want', 'to', 'work', 'from', 'home']],
    'Most of the employees want to work from home.',
    'most of the + 복수명사는 “~의 대부분”이에요. 특정 집단을 말할 때는 of the를 붙이고, 일반적으로 말할 때는 Most employees처럼 of 없이 써요.',
    'most of the',
    [
      'most of the employees는 그 직원들 대부분이라는 뜻이에요.',
      'Most employees는 일반적인 직원 대부분이에요.',
      '동사는 복수명사에 맞춰 want를 써요.',
    ],
    '의견을 물을 때 Most of us agree.라고 하면 “우리 대부분 동의해”예요.',
    {
      mistakes: {
        'Most of employees want to work from home.': '특정 집단이면 most of the employees처럼 the를 넣어요.',
      },
    }
  );

  add(
    'g198', '9-1', 'mistake', 'each of the + 복수명사',
    '각 팀에게 예산이 배정됐어.',
    ['Each', 'of', 'the', 'teams', 'was', 'were', 'given', 'a', 'budget'],
    [['Each', 'of', 'the', 'teams', 'was', 'given', 'a', 'budget']],
    'Each of the teams was given a budget.',
    'each of the + 복수명사는 “~ 각각”이에요. 뜻은 복수지만 각각을 하나씩 보므로 동사는 단수 was를 써요.',
    'each of the + 복수명사',
    [
      'each는 하나씩 보므로 단수 동사를 써요.',
      'each of the teams는 팀 하나하나라는 뜻이에요.',
      'all of the teams라면 복수 동사 were를 써요.',
    ],
    '각자 확인할 때 Please check each of the items.라고 해요.',
    {
      mistakes: { 'Each of the teams were given a budget.': 'each는 하나씩 보므로 단수 was가 맞아요.' },
    }
  );

  add(
    'g199', '6-2', 'mistake', 'every + 단수명사',
    '모든 학생이 시험을 봐야 해.',
    ['Every', 'student', 'has', 'have', 'to', 'take', 'the', 'exam', 'students'],
    [['Every', 'student', 'has', 'to', 'take', 'the', 'exam']],
    'Every student has to take the exam.',
    'every + 단수명사는 “모든 ~”이에요. 형태는 단수라서 동사도 has처럼 단수로 맞춰요.',
    'every + 단수명사',
    [
      'every student는 복수 뜻이지만 단수 취급해요.',
      'every of는 쓰지 않아요. every student 또는 all of the students예요.',
      'every day, every morning처럼 시간·장소를 붙여 쓸 수 있어요.',
    ],
    '주기적으로 열리는 회의는 every other week처럼 격주를 뜻해요.',
    {
      mistakes: {
        'Every students have to take the exam.': 'every 뒤에는 단수명사 student를 쓰고 동사도 has로 맞춰요.',
      },
    }
  );

  add(
    'g200', '9-2', 'order', 'one of the + 최상급 + 복수명사',
    '이건 내가 본 최고의 영화 중 하나야.',
    ['This', 'is', 'one', 'of', 'the', 'best', 'movies', 'I', 'have', 'ever', 'seen', 'movie'],
    [['This', 'is', 'one', 'of', 'the', 'best', 'movies', 'I', 'have', 'ever', 'seen']],
    'This is one of the best movies I have ever seen.',
    'one of the + 최상급 + 복수명사 형태예요. “~중 하나”라서 명사는 복수 movies를 써요.',
    'one of the + 최상급 + 복수',
    [
      '하나를 고르지만 전체가 복수라 movies를 써요.',
      '경험을 붙이면 I have ever seen이 와요.',
      '동사는 one에 맞춰 단수 is예요.',
    ],
    '평가할 때 It’s one of the most useful apps I’ve tried.라고 해요.',
    {
      mistakes: {
        'This is one of the best movie I have ever seen.': '~중 하나라서 movie가 아니라 복수 movies를 써요.',
      },
    }
  );

  for (const q of added) GPACK[q.id] = q.pack;
})();

(() => {
  const added = [];
  const add = (id, level, pack, tag, ko, tiles, answers, model, explain, title, points, tip, extra) => {
    const row = { id, level, pack, tag, ko, tiles, answers, model, explain, dict: { title, points }, tip, ...(extra || {}) };
    GRAMMAR.push(row);
    added.push(row);
  };

  add(
    'g201', '8-2', 'order', 'so + 형용사 + that',
    '그 상자는 너무 무거워서 들 수가 없었어.',
    ['The', 'box', 'was', 'so', 'heavy', 'that', 'I', 'couldn’t', 'lift', 'it', 'such'],
    [['The', 'box', 'was', 'so', 'heavy', 'that', 'I', 'couldn’t', 'lift', 'it']],
    'The box was so heavy that I couldn’t lift it.',
    'so + 형용사 + that절은 “너무 ~해서 …하다”예요. 형용사나 부사가 오면 so, 명사가 오면 such를 써요.',
    'so + 형용사 + that',
    [
      'so 뒤에는 형용사 heavy가 와요.',
      'that절에는 결과가 와요.',
      'such a heavy box that처럼 명사구면 such를 써요.',
    ],
    '날씨가 너무 더워서 잠을 못 잤을 때 It was so hot that I couldn’t sleep.이라고 해요.',
    {
      mistakes: {
        'The box was such heavy that I couldn’t lift it.': '형용사 heavy 앞에는 such가 아니라 so를 써요.',
      },
    }
  );

  add(
    'g202', '9-1', 'order', 'such + 명사 + that',
    '날씨가 너무 좋아서 우리는 하루 종일 밖에 있었어.',
    ['It', 'was', 'such', 'nice', 'weather', 'that', 'we', 'stayed', 'outside', 'all', 'day', 'so'],
    [['It', 'was', 'such', 'nice', 'weather', 'that', 'we', 'stayed', 'outside', 'all', 'day']],
    'It was such nice weather that we stayed outside all day.',
    'such + 형용사 + 명사 + that절은 “너무 ~한 …라서”예요. 명사가 있을 때 such를 써요.',
    'such + 명사 + that',
    [
      'weather는 셀 수 없는 명사라 a 없이 such nice weather예요.',
      '셀 수 있는 단수명사라면 such a good day예요.',
      'so는 형용사나 부사만 받아요.',
    ],
    '칭찬할 때 It was such a great trip that we want to go again.이라고 해요.',
    {
      mistakes: {
        'It was so nice weather that we stayed outside.':
          '명사 weather가 있으므로 so가 아니라 such nice weather를 써요.',
      },
    }
  );

  add(
    'g203', '8-2', 'mistake', '형용사 + enough to',
    '그는 혼자서 그 일을 할 만큼 나이가 들었어.',
    ['He', 'is', 'old', 'enough', 'to', 'do', 'it', 'alone', 'too'],
    [['He', 'is', 'old', 'enough', 'to', 'do', 'it', 'alone']],
    'He is old enough to do it alone.',
    'enough는 형용사 뒤에 와요. old enough to do는 “~할 만큼 충분히 나이가 들었다”는 뜻이고, too old to do는 반대 뜻이에요.',
    '형용사 + enough to',
    [
      'enough는 형용사나 부사 뒤에 와요.',
      '명사 앞에서는 enough money처럼 앞에 와요.',
      'too old to do는 “너무 늙어서 할 수 없다”예요.',
    ],
    '좌석이 충분할 때 There are enough seats for everyone.이라고 해요.',
    {
      mistakes: { 'He is enough old to do it alone.': 'enough는 형용사 old 뒤에 와요.' },
    }
  );

  add(
    'g204', '7-2', 'prep', 'in + 기간 (미래)',
    '그는 두 주 뒤에 돌아올 거야.',
    ['He', 'will', 'be', 'back', 'in', 'two', 'weeks', 'after', 'for'],
    [['He', 'will', 'be', 'back', 'in', 'two', 'weeks']],
    'He will be back in two weeks.',
    '미래의 시점까지 얼마나 걸리는지는 in + 기간으로 말해요. after는 특정 시점 뒤를 말할 때 써요.',
    'in + 기간 (미래)',
    [
      'in two weeks는 두 주 뒤에라는 뜻이에요.',
      'within two weeks는 2주 안에라는 뜻이에요.',
      'after two weeks는 2주가 지난 뒤로 조금 어색한 경우가 많아요.',
    ],
    '배송 안내에서 It will arrive in three days.라고 해요.',
    {
      mistakes: { 'He will be back after two weeks.': '미래의 “~뒤에”는 after가 아니라 in two weeks로 말해요.' },
    }
  );

  add(
    'g205', '9-2', 'prep', 'within + 기간',
    '일주일 안에 답변을 받을 거야.',
    ['You', 'will', 'get', 'an', 'answer', 'within', 'a', 'week', 'in'],
    [['You', 'will', 'get', 'an', 'answer', 'within', 'a', 'week']],
    'You will get an answer within a week.',
    'within + 기간은 “~안에”라는 뜻으로, 그 기간이 끝나기 전을 말해요. by는 특정 시점까지, within은 기간 전체를 뜻해요.',
    'within + 기간',
    [
      'within a week는 일주일 안에라는 뜻이에요.',
      'by Friday는 금요일까지라는 시점이에요.',
      'within은 기한을 넘기지 않는다는 느낌이 강해요.',
    ],
    '회신 기한을 약속할 때 We’ll reply within 24 hours.라고 해요.',
    {
      mistakes: { 'You will get an answer until a week.': '기간 안을 말할 때는 until이 아니라 within을 써요.' },
    }
  );

  add(
    'g206', '9-2', 'prep', 'as long as (조건)',
    '네가 조용히 해 준다면 여기 있어도 돼.',
    ['You', 'can', 'stay', 'here', 'as', 'long', 'as', 'you', 'keep', 'quiet', 'if'],
    [['You', 'can', 'stay', 'here', 'as', 'long', 'as', 'you', 'keep', 'quiet']],
    'You can stay here as long as you keep quiet.',
    'as long as는 “~한다면”이라는 조건을 나타내요. if와 비슷하지만 조건이 지켜지는 동안이라는 뜻이 담겨 있어요.',
    'as long as',
    [
      'as long as + 절은 조건이에요.',
      '“~하는 동안”이라는 시간의 뜻도 있어요.',
      'only if처럼 강한 조건을 만들 수도 있어요.',
    ],
    '동의할 때 As long as you’re happy, I’m happy.라고 해요.',
    {
      mistakes: {
        'You can stay here as long as you will keep quiet.': '조건을 나타내는 절에는 will을 쓰지 않고 현재형 keep을 써요.',
      },
    }
  );

  add(
    'g207', '10-1', 'prep', 'whereas (대조)',
    '나는 커피를 좋아하는데 동생은 차를 좋아해.',
    ['I', 'like', 'coffee', 'whereas', 'my', 'brother', 'likes', 'tea', 'but'],
    [['I', 'like', 'coffee', 'whereas', 'my', 'brother', 'likes', 'tea']],
    'I like coffee, whereas my brother likes tea.',
    'whereas는 두 사실을 대조할 때 쓰는 접속사예요. but보다 격식 있고, 두 절이 뚜렷이 대비될 때 어울려요.',
    'whereas',
    [
      'whereas 앞뒤에는 완전한 절이 와요.',
      'but은 짧은 대조, whereas는 뚜렷한 차이를 보여 줘요.',
      '보고서 같은 글말에서 특히 자주 써요.',
    ],
    '비교 보고서에서 Sales rose in Seoul, whereas they fell in Busan.처럼 써요.',
    {
      mistakes: { 'I like coffee, whereas my brother like tea.': 'whereas 뒤에도 주어에 맞는 동사 likes가 필요해요.' },
    }
  );

  add(
    'g208', '9-1', 'prep', 'in addition to',
    '그는 영어 외에도 일본어를 가르쳐.',
    ['In', 'addition', 'to', 'English', 'he', 'teaches', 'Japanese', 'Besides', 'also'],
    [['In', 'addition', 'to', 'English', 'he', 'teaches', 'Japanese']],
    'In addition to English, he teaches Japanese.',
    'in addition to + 명사는 “~외에도”예요. to 뒤에는 명사나 동명사가 와요.',
    'in addition to',
    [
      'to 뒤에는 명사나 동명사가 와요.',
      'besides와 뜻이 비슷해요.',
      '문장 앞이나 뒤에 붙일 수 있어요.',
    ],
    '이메일에서 In addition to the report, I’ve attached the data.라고 해요.',
    {
      mistakes: {
        'In addition to teach English, he teaches Japanese.': 'in addition to 뒤에는 동명사 teaching이 와요.',
      },
    }
  );

  add(
    'g209', '8-1', 'prep', 'thanks to',
    '네 덕분에 일정을 맞췄어.',
    ['Thanks', 'to', 'you', 'we', 'finished', 'on', 'time', 'because', 'for'],
    [['Thanks', 'to', 'you', 'we', 'finished', 'on', 'time']],
    'Thanks to you, we finished on time.',
    'thanks to + 명사는 “~덕분에”라는 뜻이에요. 좋은 결과의 이유를 말할 때 써요. because of는 좋고 나쁜 이유 모두에 쓸 수 있어요.',
    'thanks to',
    ['thanks to 뒤에는 명사가 와요.', '좋은 결과에 주로 써요.', 'because of는 중립적이에요.'],
    '성과를 돌릴 때 Thanks to the team, we hit the target.이라고 해요.'
  );

  add(
    'g210', '9-1', 'prep', 'according to',
    '일기예보에 따르면 내일 비가 와.',
    ['According', 'to', 'the', 'forecast', 'it', 'will', 'rain', 'tomorrow', 'because'],
    [['According', 'to', 'the', 'forecast', 'it', 'will', 'rain', 'tomorrow']],
    'According to the forecast, it will rain tomorrow.',
    'according to + 명사는 “~에 따르면”이라는 뜻으로 정보의 출처를 밝혀요. 내 생각을 말할 때는 according to me를 쓰지 않고 In my opinion을 써요.',
    'according to',
    [
      '출처가 명사로 와요. according to the report.',
      '내 의견에는 쓰지 않아요.',
      '앞에 두고 쉼표로 이어 절을 써요.',
    ],
    '기사에서 According to officials, the road will reopen tonight.처럼 써요.',
    {
      mistakes: { 'According to me, this is the best option.': '내 의견을 말할 때는 according to me가 아니라 In my opinion을 써요.' },
    }
  );

  for (const q of added) GPACK[q.id] = q.pack;
})();

(() => {
  const added = [];
  const add = (id, level, pack, tag, ko, tiles, answers, model, explain, title, points, tip, extra) => {
    const row = { id, level, pack, tag, ko, tiles, answers, model, explain, dict: { title, points }, tip, ...(extra || {}) };
    GRAMMAR.push(row);
    added.push(row);
  };

  add(
    'g211', '8-1', 'mistake', 'It takes + 시간 + to부정사',
    '그 보고서를 끝내는 데 세 시간이 걸렸어.',
    ['It', 'took', 'three', 'hours', 'to', 'finish', 'the', 'report', 'spent'],
    [['It', 'took', 'three', 'hours', 'to', 'finish', 'the', 'report']],
    'It took three hours to finish the report.',
    'It takes + 시간 + to부정사는 “~하는 데 시간이 걸리다”예요. 주어 자리에 It을 두고 실제 일은 to부정사로 뒤에 써요.',
    'It takes + 시간 + to',
    [
      'It은 형식 주어라 뜻이 없어요.',
      'take 뒤에 사람을 넣으면 It took me three hours.가 돼요.',
      'spend는 사람이 주어예요. I spent three hours on it.',
    ],
    '이동 시간을 말할 때 It takes about an hour by bus.라고 해요.',
    {
      mistakes: {
        'I took three hours to finish the report.':
          '사람이 주어일 때는 It took me three hours 또는 I spent three hours로 말해요.',
      },
    }
  );

  add(
    'g212', '7-1', 'order', 'It is + 형용사 + to부정사',
    '그 문제를 혼자 푸는 것은 어려워.',
    ['It', 'is', 'difficult', 'to', 'solve', 'the', 'problem', 'alone', 'for'],
    [['It', 'is', 'difficult', 'to', 'solve', 'the', 'problem', 'alone']],
    'It is difficult to solve the problem alone.',
    'It is + 형용사 + to부정사는 “~하는 것은 …하다”예요. to부정사의 의미상 주어가 필요하면 for me를 넣어요.',
    'It is + 형용사 + to',
    [
      'It은 형식 주어, to부정사가 진짜 주어예요.',
      '성격을 말하는 형용사 kind, nice에는 of me를 써요.',
      'for는 일반적인 대상, of는 그 사람의 성격을 말해요.',
    ],
    '의견을 말할 때 It’s important to check the details.라고 해요.',
    {
      mistakes: { 'It is difficult solve the problem alone.': 'to부정사라서 to를 붙여 to solve로 써요.' },
    }
  );

  add(
    'g213', '6-2', 'tense', 'seem + 형용사',
    '그는 피곤해 보여.',
    ['He', 'seems', 'tired', 'seem', 'is', 'tiring'],
    [['He', 'seems', 'tired']],
    'He seems tired.',
    'seem은 “~해 보이다”라는 동사예요. seem + 형용사 또는 seem to + 동사원형으로 써요. 주어가 he라서 seems를 써요.',
    'seem + 형용사 / seem to',
    [
      'seem 뒤에 형용사가 바로 와요.',
      'seem to know는 “~인 것 같다”예요.',
      'It seems that절로 바꿀 수 있어요.',
    ],
    '확신이 서지 않을 때 It seems like a good idea.라고 해요.',
    {
      mistakes: { 'He seem tired.': '주어가 he라서 seems로 써요.' },
    }
  );

  add(
    'g214', '8-1', 'mistake', 'make sure (that)',
    '문이 잠겼는지 꼭 확인해.',
    ['Make', 'sure', 'the', 'door', 'is', 'locked', 'lock', 'be'],
    [['Make', 'sure', 'the', 'door', 'is', 'locked']],
    'Make sure the door is locked.',
    'make sure (that) + 절은 “~인지 꼭 확인하다”예요. that은 생략할 수 있어요.',
    'make sure (that)',
    [
      '뒤에 절이 와요.',
      '과거 일은 Make sure you locked it.처럼 써요.',
      'be sure to + 동사원형은 “꼭 ~해라”라는 뜻이에요.',
    ],
    '일정을 확인할 때 Make sure we have the right address.라고 해요.',
    {
      mistakes: {
        'Make sure to the door is locked.': 'make sure 뒤에는 절을 붙여 Make sure the door is locked.로 써요.',
      },
    }
  );

  add(
    'g215', '8-1', 'order', 'be sure to + 동사원형',
    '도착하면 꼭 연락해.',
    ['Be', 'sure', 'to', 'let', 'me', 'know', 'when', 'you', 'arrive', 'make'],
    [['Be', 'sure', 'to', 'let', 'me', 'know', 'when', 'you', 'arrive']],
    'Be sure to let me know when you arrive.',
    'be sure to + 동사원형은 “꼭 ~해라”라는 당부예요. make sure that절과 뜻이 비슷해요.',
    'be sure to + 동사원형',
    [
      'to 뒤에는 동사원형이 와요.',
      '과거에는 was sure to로 “틀림없이 ~했다”는 뜻도 돼요.',
      '명령문 Be sure to…가 가장 흔해요.',
    ],
    '여행 전에 Be sure to check the weather.라고 해요.',
    {
      mistakes: { 'Be sure to bringing your ID.': 'to 뒤에는 동사원형 bring이 와요.' },
    }
  );

  add(
    'g216', '9-1', 'mistake', 'advise + 사람 + to부정사',
    '의사가 그에게 더 쉬라고 했어.',
    ['The', 'doctor', 'advised', 'him', 'to', 'rest', 'more', 'advise', 'resting'],
    [['The', 'doctor', 'advised', 'him', 'to', 'rest', 'more']],
    'The doctor advised him to rest more.',
    'advise + 사람 + to부정사는 “~에게 …하라고 조언하다”예요. advise 뒤에 사람이 오면 to부정사가 이어져요.',
    'advise + 사람 + to',
    [
      'advise 뒤에는 사람, 그다음 to부정사가 와요.',
      'advice는 명사라서 advise와 구별해요.',
      'recommend는 recommend + -ing 또는 that절을 써요.',
    ],
    '업무에서 I’d advise you to check the contract.이라고 해요.',
    {
      mistakes: {
        'The doctor advised him resting more.': 'advise 뒤에 사람이 오면 동명사가 아니라 to부정사가 와요.',
      },
    }
  );

  add(
    'g217', '8-1', 'mistake', 'remind + 사람 + to부정사',
    '그에게 우유를 사 오라고 알려 줘.',
    ['Remind', 'him', 'to', 'buy', 'some', 'milk', 'remember', 'buying'],
    [['Remind', 'him', 'to', 'buy', 'some', 'milk']],
    'Remind him to buy some milk.',
    'remind + 사람 + to부정사는 “~에게 …하라고 일러 주다”예요. 내가 기억하는 것은 remember, 남에게 일러 주는 것은 remind예요.',
    'remind + 사람 + to',
    [
      '사람 다음에 to부정사가 와요.',
      'remind someone of는 “~을 떠올리게 하다”예요.',
      'remember는 스스로 기억할 때 써요.',
    ],
    '회의 전에 Remind me to send the file.이라고 부탁해요.',
    {
      mistakes: { 'Remind him buying some milk.': 'remind 뒤에 사람이 오면 동명사가 아니라 to부정사가 와요.' },
    }
  );

  add(
    'g218', '9-1', 'mistake', 'allow + 사람 + to부정사',
    '회사는 직원들이 재택근무를 하도록 허용해.',
    ['The', 'company', 'allows', 'employees', 'to', 'work', 'from', 'home', 'allow'],
    [['The', 'company', 'allows', 'employees', 'to', 'work', 'from', 'home']],
    'The company allows employees to work from home.',
    'allow + 사람 + to부정사는 “~가 …하도록 허용하다”예요. allow 뒤에 사람이 오면 to부정사가 이어져요.',
    'allow + 사람 + to',
    [
      'allow 뒤에 사람, 그다음 to부정사가 와요.',
      '사람 없이 allow smoking처럼 동명사만 올 수도 있어요.',
      '수동태는 be allowed to + 동사원형이에요.',
    ],
    '규정 안내에서 Visitors are not allowed to park here.처럼 써요.',
    {
      mistakes: {
        'The company allows employees work from home.': 'allow 뒤에 사람이 오면 to를 붙여 to work로 써요.',
      },
    }
  );

  add(
    'g219', '9-1', 'mistake', 'encourage + 사람 + to부정사',
    '선생님이 학생들에게 질문하도록 격려했어.',
    ['The', 'teacher', 'encouraged', 'the', 'students', 'to', 'ask', 'questions', 'encourage'],
    [['The', 'teacher', 'encouraged', 'the', 'students', 'to', 'ask', 'questions']],
    'The teacher encouraged the students to ask questions.',
    'encourage + 사람 + to부정사는 “~가 …하도록 격려하다”예요.',
    'encourage + 사람 + to',
    [
      '사람 다음에 to부정사가 와요.',
      '반대는 discourage someone from -ing예요.',
      '명사 encouragement는 “격려”라는 뜻이에요.',
    ],
    '동료에게 You should encourage her to apply.라고 해요.',
    {
      mistakes: {
        'The teacher encouraged the students ask questions.': 'encourage 뒤에 사람이 오면 to를 붙여 to ask로 써요.',
      },
    }
  );

  add(
    'g220', '8-1', 'mistake', 'tell + 사람 + to부정사',
    '그녀는 나에게 기다리라고 했어.',
    ['She', 'told', 'me', 'to', 'wait', 'said', 'waiting'],
    [['She', 'told', 'me', 'to', 'wait']],
    'She told me to wait.',
    'tell + 사람 + to부정사는 “~에게 …하라고 말하다”예요. say는 사람을 바로 붙이지 않아요. say to me라고 해야 해요.',
    'tell + 사람 + to',
    [
      'tell 뒤에는 사람이 바로 와요.',
      'say to me to wait는 어색해서 told me to wait를 써요.',
      '부정은 tell someone not to wait예요.',
    ],
    '지시를 전달할 때 He told me to send the report by noon.이라고 해요.',
    {
      mistakes: { 'She said me to wait.': 'say는 사람을 바로 받지 않아요. told me to wait로 써요.' },
    }
  );

  for (const q of added) GPACK[q.id] = q.pack;
})();

(() => {
  const added = [];
  const add = (id, level, pack, tag, ko, tiles, answers, model, explain, title, points, tip, extra) => {
    const row = { id, level, pack, tag, ko, tiles, answers, model, explain, dict: { title, points }, tip, ...(extra || {}) };
    GRAMMAR.push(row);
    added.push(row);
  };

  add(
    'g221', '10-1', 'order', 'the + 형용사 (집단)',
    '부유한 사람들이 항상 행복한 것은 아니야.',
    ['The', 'rich', 'are', 'not', 'always', 'happy', 'is', 'riches'],
    [['The', 'rich', 'are', 'not', 'always', 'happy']],
    'The rich are not always happy.',
    'the + 형용사는 “~한 사람들”이라는 복수 명사 역할을 해요. 동사는 복수 are를 써요.',
    'the + 형용사',
    [
      'the rich는 부유한 사람들이라는 뜻이에요.',
      '복수 뜻이라 동사는 복수형을 써요.',
      'the young, the elderly처럼 집단을 가리켜요.',
    ],
    '정책을 이야기할 때 The elderly need better care.라고 해요.',
    {
      mistakes: { 'The rich is not always happy.': 'the rich는 복수 뜻이라 are를 써요.' },
    }
  );

  add(
    'g222', '5-2', 'mistake', 'a / an은 소리로',
    '나는 한 시간 동안 기다렸어.',
    ['I', 'waited', 'for', 'an', 'hour', 'a', 'hours'],
    [['I', 'waited', 'for', 'an', 'hour']],
    'I waited for an hour.',
    '관사는 철자가 아니라 소리로 고릅니다. hour는 h를 읽지 않아 모음 소리로 시작하므로 an을 써요. university는 /juː/로 시작해 a를 써요.',
    'a / an은 소리로',
    [
      '모음 소리로 시작하면 an, 자음 소리면 a예요.',
      'an hour, an honest man처럼 h를 읽지 않는 말에 an을 써요.',
      'a university, a European처럼 철자가 모음이어도 소리가 자음이면 a예요.',
    ],
    '이메일에서 an hour ago, a unique idea처럼 소리로 판단해요.',
    {
      mistakes: { 'I waited for a hour.': 'hour는 모음 소리로 시작해서 an hour로 써요.' },
    }
  );

  add(
    'g223', '8-2', 'mistake', 'advice는 셀 수 없음',
    '그가 해 준 조언이 정말 도움이 됐어.',
    ['The', 'advice', 'he', 'gave', 'me', 'was', 'were', 'really', 'helpful', 'advices'],
    [['The', 'advice', 'he', 'gave', 'me', 'was', 'really', 'helpful']],
    'The advice he gave me was really helpful.',
    'advice는 셀 수 없는 명사라서 복수형 advices를 쓰지 않아요. “하나의 조언”은 a piece of advice예요.',
    'advice는 셀 수 없음',
    [
      'advice에는 s를 붙이지 않아요.',
      '개수는 a piece of advice로 세요.',
      '동사는 단수 was를 써요.',
    ],
    '조언을 구할 때 Can I ask you for some advice?라고 해요.',
    {
      mistakes: {
        'He gave me many advices.': 'advice는 셀 수 없어서 many advices 대신 a lot of advice를 써요.',
      },
    }
  );

  add(
    'g224', '8-2', 'mistake', 'furniture는 셀 수 없음',
    '그 아파트에는 가구가 거의 없어.',
    ['There', 'is', 'very', 'little', 'furniture', 'in', 'the', 'apartment', 'are', 'few'],
    [['There', 'is', 'very', 'little', 'furniture', 'in', 'the', 'apartment']],
    'There is very little furniture in the apartment.',
    'furniture는 셀 수 없는 명사예요. 복수형 furnitures를 쓰지 않고, 하나는 a piece of furniture라고 해요.',
    'furniture는 셀 수 없음',
    ['furniture에는 s를 붙이지 않아요.', '하나의 가구는 a piece of furniture예요.', '동사는 단수 is를 써요.'],
    '이사할 때 We need to buy some furniture.라고 해요.',
    {
      mistakes: {
        'There are many furnitures.': 'furniture는 불가산이라 many pieces of furniture로 세요.',
      },
    }
  );

  add(
    'g225', '8-1', 'mistake', 'of vs ’s (무생물)',
    '회의 시작 시간이 바뀌었어.',
    ['The', 'start', 'of', 'the', 'meeting', 'has', 'changed', 'meeting’s'],
    [['The', 'start', 'of', 'the', 'meeting', 'has', 'changed']],
    'The start of the meeting has changed.',
    '무생물에는 보통 of를 써서 소유 관계를 나타내요. the start of the meeting이 자연스러워요. 사람이나 동물에는 the manager’s office처럼 ’s를 써요.',
    'of vs ’s',
    [
      '무생물에는 of를 주로 써요.',
      '사람·동물·시간에는 ’s를 써요. today’s news.',
      'the meeting’s start도 가능하지만 덜 자연스러워요.',
    ],
    '보고서에서 the results of the survey라고 써요.',
    {
      mistakes: {
        'The meeting’s start has changed.': '무생물의 시작은 the start of the meeting처럼 of로 표현하는 것이 자연스러워요.',
      },
    }
  );

  add(
    'g226', '4-2', 'mistake', 'there is / there are',
    '냉장고에 달걀이 두 개 있어.',
    ['There', 'are', 'two', 'eggs', 'in', 'the', 'fridge', 'is', 'have'],
    [['There', 'are', 'two', 'eggs', 'in', 'the', 'fridge']],
    'There are two eggs in the fridge.',
    'there is/are는 “~이 있다”예요. 뒤에 오는 명사가 복수면 are를 써요.',
    'there is / there are',
    [
      '뒤에 복수명사가 오면 are를 써요.',
      'there have는 “~이 있다”라는 뜻이 아니에요.',
      '의문문은 Are there any eggs?예요.',
    ],
    '길을 안내할 때 There’s a cafe around the corner.라고 해요.',
    {
      mistakes: {
        'There have two eggs in the fridge.': '“~이 있다”는 there is/are를 써요. have는 소유를 말할 때 써요.',
      },
    }
  );

  add(
    'g227', '8-2', 'mistake', '금액·기간은 단수 취급',
    '오백 달러는 큰돈이야.',
    ['Five', 'hundred', 'dollars', 'is', 'are', 'a', 'lot', 'of', 'money'],
    [['Five', 'hundred', 'dollars', 'is', 'a', 'lot', 'of', 'money']],
    'Five hundred dollars is a lot of money.',
    '금액·거리·시간을 하나의 덩어리로 볼 때는 복수처럼 보여도 단수 동사를 써요. Five hundred dollars is…, ten years is…처럼요.',
    '금액·기간은 단수 취급',
    [
      'Five hundred dollars is a lot.처럼 단수 동사를 써요.',
      'Ten kilometers is a long walk도 같은 방식이에요.',
      '개별 동전을 하나씩 셀 때는 복수로 볼 수 있어요.',
    ],
    '가격을 말할 때 Twenty dollars is too much.라고 해요.',
    {
      mistakes: { 'Five hundred dollars are a lot of money.': '금액 전체를 하나로 보므로 단수 is를 써요.' },
    }
  );

  add(
    'g228', '9-1', 'mistake', '집합명사 team / family',
    '우리 팀은 다음 주에 발표해.',
    ['Our', 'team', 'is', 'presenting', 'next', 'week', 'are', 'present'],
    [['Our', 'team', 'is', 'presenting', 'next', 'week']],
    'Our team is presenting next week.',
    'team, family 같은 집합명사는 하나의 단위로 보면 단수 동사를 써요. 구성원 각각을 생각하면 복수 동사도 가능해요.',
    '집합명사 team / family',
    [
      '하나의 단위로 보면 is를 써요.',
      '구성원을 각각 생각하면 are도 가능해요.',
      '한 문장 안에서는 한 가지로 일관해요.',
    ],
    '회사 소개에서 Our team is based in Seoul.라고 해요.',
    {
      mistakes: { 'My family are large.': '가족 전체를 하나의 단위로 볼 때는 단수 is를 써요.' },
    }
  );

  add(
    'g229', '5-1', 'order', 'I’d like (정중한 요청)',
    '저는 창가 자리를 원해요.',
    ['I’d', 'like', 'a', 'table', 'by', 'the', 'window', 'want', 'to'],
    [['I’d', 'like', 'a', 'table', 'by', 'the', 'window']],
    'I’d like a table by the window.',
    'I’d like는 I would like의 줄임말로 “~을 원해요”를 정중하게 말해요. want보다 부드러워서 식당·호텔에서 자주 써요.',
    'I’d like + 명사/to부정사',
    [
      'I’d like a table처럼 명사가 바로 와요.',
      'I’d like to book a table처럼 to부정사도 와요.',
      'Would you like…?는 상대에게 권하는 표현이에요.',
    ],
    '주문할 때 I’d like the same, please.라고 해요.',
    {
      mistakes: { 'I’d like to a table by the window.': '명사가 올 때는 to 없이 I’d like a table로 써요.' },
    }
  );

  add(
    'g230', '8-1', 'mistake', 'afraid of + 동명사',
    '그녀는 혼자 밤에 걷는 것이 두려워.',
    ['She', 'is', 'afraid', 'of', 'walking', 'alone', 'at', 'night', 'to'],
    [['She', 'is', 'afraid', 'of', 'walking', 'alone', 'at', 'night']],
    'She is afraid of walking alone at night.',
    'be afraid of + 동명사는 “~하는 것이 두렵다”예요. be afraid to + 동사원형은 “~하기를 꺼리다”라는 뜻으로 조금 달라요.',
    'afraid of -ing / afraid to',
    [
      'afraid of 뒤에는 동명사나 명사가 와요.',
      'afraid to speak는 “말하기를 꺼리다”예요.',
      'I’m afraid that절은 “유감이지만”이라는 뜻이에요.',
    ],
    '거절할 때 I’m afraid I can’t make it.이라고 부드럽게 말해요.',
    {
      mistakes: { 'She is afraid of walk alone at night.': 'of 뒤에는 동명사 walking이 와요.' },
    }
  );

  for (const q of added) GPACK[q.id] = q.pack;
})();

(() => {
  const added = [];
  const add = (id, level, pack, tag, ko, tiles, answers, model, explain, title, points, tip, extra) => {
    const row = { id, level, pack, tag, ko, tiles, answers, model, explain, dict: { title, points }, tip, ...(extra || {}) };
    GRAMMAR.push(row);
    added.push(row);
  };

  add(
    'g231', '10-1', 'tense', 'said that + 시제 일치',
    '그는 피곤하다고 말했어.',
    ['He', 'said', 'that', 'he', 'was', 'tired', 'is', 'told'],
    [['He', 'said', 'that', 'he', 'was', 'tired']],
    'He said that he was tired.',
    'said that으로 남의 말을 전할 때 뒤 절의 시제는 보통 한 단계 과거로 물러나요. 지금도 사실이면 was 대신 is를 써도 돼요.',
    'said that + 시제',
    [
      '전달하는 동사가 과거면 뒤 절도 과거로 맞춰요.',
      '여전히 사실인 내용은 현재형도 가능해요.',
      'told는 사람이 바로 와요. told me that…',
    ],
    '전언을 정리할 때 He said he would call.처럼 would를 써요.',
    {
      mistakes: {
        'He said that he is tired yesterday.': '전달하는 동사가 과거라서 뒤 절도 was로 맞추는 것이 자연스러워요.',
      },
    }
  );

  add(
    'g232', '10-1', 'mistake', 'told me that',
    '그녀는 나에게 준비됐다고 말했어.',
    ['She', 'told', 'me', 'that', 'she', 'was', 'ready', 'said', 'is'],
    [['She', 'told', 'me', 'that', 'she', 'was', 'ready']],
    'She told me that she was ready.',
    'told는 사람을 바로 받아요. told me that…처럼 쓰고, said는 said to me that… 또는 said that…으로 써요.',
    'tell vs say',
    [
      'tell + 사람 + that절이에요.',
      'say + that절, 또는 say to 사람이에요.',
      '전달하는 내용이 같아도 형태가 달라요.',
    ],
    '회의에서 She told me that the deadline moved.라고 전해요.',
    {
      mistakes: { 'She told that she was ready.': 'tell 뒤에는 사람이 필요해요. told me that으로 써요.' },
    }
  );

  add(
    'g233', '10-2', 'order', '간접의문문 (의문사)',
    '그녀는 나에게 어디에 사는지 물었어.',
    ['She', 'asked', 'me', 'where', 'I', 'lived', 'do', 'live'],
    [['She', 'asked', 'me', 'where', 'I', 'lived']],
    'She asked me where I lived.',
    '간접의문문에서는 의문사 뒤에 주어와 동사가 평서문 순서로 와요. do를 쓰지 않고 lived처럼 시제도 한 단계 과거로 맞춰요.',
    'asked + 의문사 + 주어 + 동사',
    [
      'where I lived처럼 어순이 평서문이에요.',
      'do, did를 쓰지 않아요.',
      '의문사가 주어면 where he lives처럼 그대로 둬요.',
    ],
    '면접에서 They asked me where I saw the posting.처럼 말해요.',
    {
      mistakes: { 'She asked me where did I live.': '간접의문문에서는 did를 쓰지 않고 where I lived로 써요.' },
    }
  );

  add(
    'g234', '10-1', 'order', 'asked if (예·아니오 질문)',
    '그는 내가 준비됐는지 물었어.',
    ['He', 'asked', 'if', 'I', 'was', 'ready', 'that', 'am'],
    [['He', 'asked', 'if', 'I', 'was', 'ready']],
    'He asked if I was ready.',
    '예·아니오로 답하는 질문을 전할 때는 if 또는 whether를 써요. 어순은 평서문 그대로예요.',
    'asked if / whether',
    [
      'if 뒤에 주어와 동사가 평서문 순서로 와요.',
      'whether를 쓰면 더 격식 있어요.',
      'or not을 붙이면 whether I was ready or not이에요.',
    ],
    '일정 확인에서 She asked if the room was available.이라고 전해요.',
    {
      mistakes: { 'He asked if was I ready.': 'if 뒤에는 주어 I, 동사 was 순서로 써요.' },
    }
  );

  add(
    'g235', '10-2', 'order', 'suggest that + 동사원형',
    '그는 우리가 일찍 시작하자고 제안했어.',
    ['He', 'suggested', 'that', 'we', 'start', 'early', 'started', 'should'],
    [['He', 'suggested', 'that', 'we', 'start', 'early']],
    'He suggested that we start early.',
    'suggest that + 주어 + 동사원형은 “~하자고 제안하다”예요. should를 넣어 that we should start로도 써요.',
    'suggest that + 동사원형',
    [
      'that절 동사는 원형 start를 써요.',
      'should start도 같은 뜻이에요.',
      'suggest 뒤에 사람을 바로 붙이지 않아요.',
    ],
    '회의에서 I suggest that we take a short break.라고 해요.',
    {
      mistakes: { 'He suggested that we started early.': 'suggest that절에는 과거형이 아니라 동사원형 start를 써요.' },
    }
  );

  add(
    'g236', '9-2', 'mistake', 'recommend + 동명사',
    '나는 아침 기차를 타는 것을 추천해.',
    ['I', 'recommend', 'taking', 'the', 'early', 'train', 'take', 'to'],
    [['I', 'recommend', 'taking', 'the', 'early', 'train']],
    'I recommend taking the early train.',
    'recommend + 동명사는 “~하는 것을 추천하다”예요. 사람을 말하려면 recommend that you take the early train처럼 that절을 써요.',
    'recommend + -ing',
    [
      'recommend 뒤에는 동명사가 와요.',
      'recommend you to take는 어색해요.',
      'recommend that you take도 자연스러워요.',
    ],
    '여행 팁에서 I recommend booking tickets in advance.라고 해요.',
    {
      mistakes: {
        'I recommend you to take the early train.':
          'recommend 뒤에 사람을 바로 붙이지 않아요. recommend taking으로 써요.',
      },
    }
  );

  add(
    'g237', '10-1', 'order', 'It is no use + 동명사',
    '그에게 다시 물어봐도 소용없어.',
    ['It', 'is', 'no', 'use', 'asking', 'him', 'again', 'ask', 'worth'],
    [['It', 'is', 'no', 'use', 'asking', 'him', 'again']],
    'It is no use asking him again.',
    'It is no use + 동명사는 “~해도 소용없다”예요. It은 형식 주어이고 실제 내용은 동명사가 담아요.',
    'It is no use + -ing',
    [
      'no use 뒤에는 동명사가 와요.',
      'There is no point in -ing도 같은 뜻이에요.',
      'It’s not worth asking은 “물어볼 가치가 없다”예요.',
    ],
    '걱정할 때 It’s no use worrying about it now.이라고 해요.',
    {
      mistakes: { 'It is no use to ask him again.': 'no use 뒤에는 to부정사가 아니라 동명사가 와요.' },
    }
  );

  add(
    'g238', '9-2', 'mistake', 'try to vs try -ing',
    '나는 그에게 연락해 보려고 했어.',
    ['I', 'tried', 'to', 'call', 'him', 'calling', 'called'],
    [['I', 'tried', 'to', 'call', 'him']],
    'I tried to call him.',
    'try to + 동사원형은 “~하려고 애쓰다”예요. try -ing는 “시험 삼아 해 보다”라는 뜻이에요.',
    'try to vs try -ing',
    [
      'tried to call은 전화하려고 애썼다는 뜻이에요.',
      'tried calling은 시험 삼아 전화해 봤다는 뜻이에요.',
      'remember, forget도 형태에 따라 뜻이 달라져요.',
    ],
    '새 운동을 권할 때 Try swimming.이라고 해요.',
    {
      mistakes: { 'I tried to calling him.': 'try to 뒤에는 동사원형 call이 와요.' },
    }
  );

  add(
    'g239', '8-2', 'prep', 'be made of / from',
    '이 탁자는 나무로 만들어졌어.',
    ['This', 'table', 'is', 'made', 'of', 'wood', 'from', 'by'],
    [['This', 'table', 'is', 'made', 'of', 'wood']],
    'This table is made of wood.',
    'made of는 재료의 형태가 그대로 보일 때, made from은 가공되어 원래 모습이 남지 않을 때 써요. made by는 만든 사람이에요.',
    'be made of / from / by',
    [
      '나무 탁자는 made of wood예요.',
      '종이는 나무로 만들어져 made from wood예요.',
      '만든 사람은 made by him이에요.',
    ],
    '제품 설명에서 This bag is made from recycled plastic.이라고 해요.',
    {
      mistakes: { 'This table is made from wood.': '나무의 모습이 그대로 보이는 가구는 made of wood로 말해요.' },
    }
  );

  add(
    'g240', '10-2', 'tense', 'by the time + 과거완료',
    '내가 도착했을 때쯤에는 회의가 끝나 있었어.',
    ['The', 'meeting', 'had', 'ended', 'by', 'the', 'time', 'I', 'arrived', 'has'],
    [['The', 'meeting', 'had', 'ended', 'by', 'the', 'time', 'I', 'arrived']],
    'The meeting had ended by the time I arrived.',
    'by the time + 과거 절은 “~했을 때쯤”이에요. 그보다 먼저 끝난 일은 과거완료 had ended로 말해요.',
    'by the time',
    [
      'by the time I arrived는 내가 도착했을 때쯤이라는 뜻이에요.',
      '먼저 일어난 일은 had + p.p.로 써요.',
      '미래에는 By the time you get there, it will be closed.처럼 써요.',
    ],
    '보고서에서 By the time we launched, the market had changed.라고 해요.',
    {
      mistakes: { 'The meeting ended by the time I arrived.': '도착보다 먼저 끝난 일이라 had ended로 써요.' },
    }
  );

  for (const q of added) GPACK[q.id] = q.pack;
})();

(() => {
  const added = [];
  const add = (id, level, pack, tag, ko, tiles, answers, model, explain, title, points, tip, extra) => {
    const row = { id, level, pack, tag, ko, tiles, answers, model, explain, dict: { title, points }, tip, ...(extra || {}) };
    GRAMMAR.push(row);
    added.push(row);
  };

  add(
    'g241', '8-1', 'mistake', '부정 의문문의 대답',
    '너 어제 안 왔지?',
    ['Didn’t', 'you', 'come', 'yesterday', 'do', 'did'],
    [['Didn’t', 'you', 'come', 'yesterday']],
    'Didn’t you come yesterday?',
    '부정 의문문에 “아니, 안 했어”라고 할 때는 No, I didn’t.라고 해요. 영어 대답은 질문의 형식이 아니라 사실에 맞춰 Yes/No를 골라요.',
    '부정 의문문의 대답',
    [
      '사실을 긍정하면 Yes, 부정하면 No예요.',
      '한국어 “응, 안 갔어”는 영어로 No, I didn’t.예요.',
      'Didn’t you…?는 놀라움이나 확인의 느낌이 있어요.',
    ],
    '대답이 헷갈릴 때는 Yes, I did. 또는 No, I didn’t.를 문장으로 끝까지 말해 보세요.',
    {
      mistakes: {
        'Didn’t you come yesterday? Yes, I didn’t.':
          'Yes 뒤에는 긍정 문장이 와야 해요. 아니면 No, I didn’t.로 써요.',
      },
    }
  );

  add(
    'g242', '8-2', 'order', 'How come + 평서문',
    '왜 어제 안 왔어?',
    ['How', 'come', 'you', 'didn’t', 'come', 'yesterday', 'why', 'did'],
    [['How', 'come', 'you', 'didn’t', 'come', 'yesterday']],
    'How come you didn’t come yesterday?',
    'How come은 “왜”를 뜻하는 구어 표현이에요. 뒤에는 의문문 어순이 아니라 평서문 어순이 와요.',
    'How come + 평서문',
    [
      'How come you didn’t come?처럼 평서문 어순이에요.',
      'Why did you…?와 뜻은 같지만 어순이 달라요.',
      '회화에서 가볍게 이유를 물을 때 써요.',
    ],
    '갑자기 일이 생겼을 때 How come you didn’t tell me?라고 물어요.',
    {
      mistakes: { 'How come did you come late?': 'How come 뒤에는 did를 쓰지 않고 평서문으로 써요.' },
    }
  );

  add(
    'g243', '5-1', 'mistake', 'Let’s + 동사원형',
    '택시를 타자.',
    ['Let’s', 'take', 'a', 'taxi', 'to', 'let'],
    [['Let’s', 'take', 'a', 'taxi']],
    'Let’s take a taxi.',
    'Let’s + 동사원형은 “~하자”라는 청유문이에요. 부정은 Let’s not take a taxi예요.',
    'Let’s + 동사원형',
    ['Let’s 뒤에는 동사원형이 와요.', '부정은 Let’s not이에요.', '정중한 제안은 Shall we…?예요.'],
    '결정할 때 Let’s decide later.라고 미룰 수 있어요.',
    {
      mistakes: { 'Let’s taking a taxi.': 'Let’s 뒤에는 동명사가 아니라 동사원형 take가 와요.' },
    }
  );

  add(
    'g244', '8-2', 'mistake', 'don’t have to vs mustn’t',
    '너는 서두를 필요 없어. 시간 있어.',
    ['You', 'don’t', 'have', 'to', 'hurry', 'mustn’t', 'has'],
    [['You', 'don’t', 'have', 'to', 'hurry']],
    'You don’t have to hurry.',
    'don’t have to는 “~할 필요가 없다”예요. mustn’t는 “~하면 안 된다”라는 금지라서 뜻이 전혀 달라요.',
    'don’t have to vs mustn’t',
    ['don’t have to는 필요 없다예요.', 'mustn’t는 하면 안 된다예요.', 'needn’t도 필요 없음을 뜻해요.'],
    '안내에서 You don’t have to pay now.는 지금 안 내도 된다는 뜻이에요.',
    {
      mistakes: {
        'You don’t have to smoke in here.': '금지는 don’t have to가 아니라 mustn’t로 써요.',
      },
    }
  );

  add(
    'g245', '9-1', 'prep', 'not ~ until (그제서야)',
    '그는 열두 시가 돼서야 잤어.',
    ['He', 'didn’t', 'go', 'to', 'bed', 'until', 'twelve', 'by', 'goes'],
    [['He', 'didn’t', 'go', 'to', 'bed', 'until', 'twelve']],
    'He didn’t go to bed until twelve.',
    'not ~ until은 “~해야 비로소 …하다”라는 뜻이에요. until 뒤 시점 전에는 그 일이 일어나지 않았어요.',
    'not ~ until',
    [
      'didn’t sleep until twelve는 열두 시가 돼서야 잤다는 뜻이에요.',
      'by는 “~까지 완료”라서 뜻이 달라요.',
      'It was not until… that 강조 구문도 있어요.',
    ],
    '연락이 늦었을 때 I didn’t hear from him until Monday.라고 해요.',
    {
      mistakes: { 'He didn’t go to bed by twelve.': '“열두 시가 돼서야”라는 뜻에는 by가 아니라 until을 써요.' },
    }
  );

  add(
    'g246', '11-1', 'order', 'It was not until A that B',
    '그가 전화하고 나서야 나는 사실을 알았어.',
    ['It', 'was', 'not', 'until', 'he', 'called', 'that', 'I', 'learned', 'the', 'truth', 'when'],
    [['It', 'was', 'not', 'until', 'he', 'called', 'that', 'I', 'learned', 'the', 'truth']],
    'It was not until he called that I learned the truth.',
    'It was not until A that B는 “A하고 나서야 비로소 B했다”는 강조 구문이에요.',
    'It was not until A that B',
    [
      'A에는 시점이나 절이 와요.',
      'that 뒤에 비로소 일어난 일을 써요.',
      '회화에서는 I didn’t know until he called.로 더 간단히 말해요.',
    ],
    '보고서에서 It was not until the audit that we found the error.라고 써요.',
    {
      mistakes: {
        'It was not until he called when I learned the truth.': '이 구문에서는 when이 아니라 that을 써요.',
      },
    }
  );

  add(
    'g247', '9-1', 'order', 'I was wondering if',
    '혹시 이거 도와주실 수 있나요?',
    ['I', 'was', 'wondering', 'if', 'you', 'could', 'help', 'me', 'can'],
    [['I', 'was', 'wondering', 'if', 'you', 'could', 'help', 'me']],
    'I was wondering if you could help me.',
    'I was wondering if…는 “혹시 ~해 주실 수 있을까요”라는 정중한 부탁이에요. 과거형 was를 써서 부담을 낮춰요.',
    'I was wondering if',
    [
      'if절에는 could를 써요.',
      '지금 상황인데도 was를 써서 공손하게 말해요.',
      'I wonder if…보다 부드러워요.',
    ],
    '이메일 첫 문장으로 I was wondering if you had a moment.이라고 해요.',
    {
      mistakes: { 'I was wondering if could you help me.': 'if절은 평서문 어순이라 you could로 써요.' },
    }
  );

  add(
    'g248', '9-2', 'tense', 'so far + 현재완료',
    '지금까지 세 명에게 물어봤어.',
    ['So', 'far', 'I’ve', 'asked', 'three', 'people', 'I', 'ask'],
    [['So', 'far', 'I’ve', 'asked', 'three', 'people']],
    'So far, I’ve asked three people.',
    'so far는 “지금까지”라는 뜻으로 현재완료와 함께 써요. 지금까지 이어진 상황을 말해요.',
    'so far + 현재완료',
    ['so far는 지금까지라는 뜻이에요.', '현재완료와 잘 어울려요.', '지난 일을 콕 집으면 과거형을 써요.'],
    '진행 상황을 알릴 때 So far, so good.이라고 해요.',
    {
      mistakes: { 'So far, I asked three people.': '지금까지 이어진 일이라 현재완료 I’ve asked를 써요.' },
    }
  );

  add(
    'g249', '7-2', 'mistake', 'hardly ever',
    '그는 거의 운동을 안 해.',
    ['He', 'hardly', 'ever', 'exercises', 'exercise', 'doesn’t', 'hard'],
    [['He', 'hardly', 'ever', 'exercises']],
    'He hardly ever exercises.',
    'hardly ever는 “거의 ~하지 않다”예요. 부정의 뜻이 담겨 있어서 doesn’t를 함께 쓰지 않아요.',
    'hardly ever',
    [
      'hardly ever는 거의 안 함이라는 뜻이에요.',
      '일반동사 앞, be동사 뒤에 와요.',
      'hardly는 “열심히”라는 hard와 다른 말이에요.',
    ],
    '커피를 거의 안 마실 때 I hardly ever drink coffee.라고 해요.',
    {
      mistakes: {
        'He doesn’t hardly ever exercise.': 'hardly ever만으로 부정이라 doesn’t를 함께 쓰지 않아요.',
      },
    }
  );

  add(
    'g250', '7-1', 'mistake', 'almost vs most',
    '거의 다 끝났어.',
    ['It’s', 'almost', 'finished', 'most', 'finish'],
    [['It’s', 'almost', 'finished']],
    'It’s almost finished.',
    'almost는 “거의”라는 부사예요. most는 “대부분의”라는 형용사·대명사라서 finished를 꾸밀 수 없어요.',
    'almost vs most',
    [
      'almost는 부사로 형용사나 동사를 꾸며요.',
      'most는 명사 앞에 와요. most people.',
      '“거의 모든”은 almost all이에요.',
    ],
    '시간을 말할 때 It’s almost noon.이라고 해요.',
    {
      mistakes: { 'It’s most finished.': '형용사 finished를 꾸밀 때는 most가 아니라 almost를 써요.' },
    }
  );

  for (const q of added) GPACK[q.id] = q.pack;
})();
