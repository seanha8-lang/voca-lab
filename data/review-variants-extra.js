/* g151~g250 · e61~e120 복습 변형. data/review-variants.js와 같은 형식으로,
   복습 때 상황과 문장을 바꿔 냅니다. 원래 문항(0번)은 그대로 두고 덧붙입니다. */
(function () {
  var tok = function (text) {
    return String(text)
      .toLowerCase()
      .replace(/[.,!?;:]/g, '')
      .split(/\s+/)
      .filter(Boolean);
  };
  // 문법 변형: 한국어, 단어(|로 구분, 오답 보기 포함), 모범 문장, (선택) 다른 어순
  function g(ko, tiles, model, alt) {
    var answers = [tok(model)];
    if (alt) answers.push(tok(alt));
    return { ko: ko, tiles: String(tiles).split('|'), answers: answers, model: alt ? model + ' / ' + alt : model };
  }
  // 표현 빈칸 변형
  function b(situation, ko, en, answer, extra) {
    return Object.assign({ kind: 'blank', situation: situation, ko: ko, en: en, answer: answer }, extra || {});
  }
  // 표현 어순 변형
  function o(situation, ko, tiles, model, alt) {
    var answers = [tok(model)];
    if (alt) answers.push(tok(alt));
    return {
      kind: 'order',
      situation: situation,
      ko: ko,
      tiles: String(tiles).split('|'),
      answers: answers,
      model: alt ? model + ' / ' + alt : model,
    };
  }

  var GRAMMAR_VARIANTS_EXTRA = {
    g151: [g('그는 2020년부터 우리 팀에서 일하고 있어.', 'he|has|have|worked|work|with|our|team|since|2020', 'He has worked with our team since 2020.')],
    g152: [g('너 그 영화 봤어?', 'have|you|seen|see|that|movie|did', 'Have you seen that movie?')],
    g153: [g('그는 해산물을 한 번도 먹어 본 적이 없어.', 'he|has|have|never|eaten|ate|seafood', 'He has never eaten seafood.')],
    g154: [g('나는 오늘 커피를 세 잔 마셨어.', 'i|have|had|drank|three|cups|of|coffee|today', 'I have had three cups of coffee today.')],
    g155: [g('그녀는 내일 아침에 변호사를 만나기로 했어.', 'she|is|meeting|meet|her|lawyer|tomorrow|morning', 'She is meeting her lawyer tomorrow morning.')],
    g156: [g('기차가 곧 도착하려 해.', 'the|train|is|about|to|arrive|arriving', 'The train is about to arrive.')],
    g157: [g('세금 신고는 4월 30일까지예요.', 'the|tax|return|is|due|on|April|30|by', 'The tax return is due on April 30.')],
    g158: [g('우리는 9시에 문을 열기로 되어 있어.', 'we|are|supposed|to|open|opening|at|nine', 'We are supposed to open at nine.')],
    g159: [g('그 회사는 내년에 확장할 것 같아.', 'the|company|is|likely|to|expand|expands|next|year', 'The company is likely to expand next year.')],
    g160: [g('나는 사람이 많은 곳을 피하는 편이야.', 'i|tend|to|avoid|avoids|crowded|places', 'I tend to avoid crowded places.')],
  };

  var EXPR_VARIANTS_EXTRA = {};

  Object.assign(GRAMMAR_VARIANTS_EXTRA, {
    g161: [g('너는 우산을 챙기는 게 좋겠어.', 'you|had|better|take|an|umbrella|have', 'You had better take an umbrella.')],
    g162: [g('우리는 그에게 진실을 말해야 해.', 'we|ought|to|tell|him|the|truth|should', 'We ought to tell him the truth.')],
    g163: [g('그는 열쇠를 집에 두고 온 게 틀림없어.', 'he|must|have|left|his|keys|at|home|has', 'He must have left his keys at home.')],
    g164: [g('너는 그렇게 많이 살 필요가 없었어.', 'you|needn’t|have|bought|so|much|need', 'You needn’t have bought so much.')],
    g165: [g('그녀는 차라리 기차를 타겠대.', 'she|would|rather|take|the|train|better', 'She would rather take the train.')],
    g166: [g('그는 영화보다 책을 더 좋아해.', 'he|prefers|prefer|books|to|movies|than', 'He prefers books to movies.')],
    g167: [g('나는 주말에 일할 의향이 있어.', 'i|am|willing|to|work|on|the|weekend|will', 'I am willing to work on the weekend.')],
    g168: [g('그 영화는 틀림없이 인기를 끌 거야.', 'the|movie|is|bound|to|be|a|hit|will', 'The movie is bound to be a hit.')],
    g169: [g('제가 여기 앉아도 될까요?', 'would|you|mind|if|i|sat|sit|here', 'Would you mind if I sat here?')],
    g170: [g('그 영화는 볼 가치가 있어.', 'the|movie|is|worth|watching|watch|worthy', 'The movie is worth watching.')],
  });

  Object.assign(GRAMMAR_VARIANTS_EXTRA, {
    g171: [g('그 소식을 듣고 울지 않을 수 없었어.', 'i|couldn’t|help|crying|when|i|heard|the|news', 'I couldn’t help crying when I heard the news.')],
    g172: [g('나는 이사 준비하느라 바빠.', 'i|am|busy|packing|for|the|move|pack', 'I am busy packing for the move.')],
    g173: [g('그는 사람이 많은 곳을 피해.', 'he|avoids|avoid|crowded|places|to', 'He avoids crowded places.')],
    g174: [g('그는 직장을 옮기는 것을 고려하고 있어.', 'he|is|considering|changing|jobs|change|to', 'He is considering changing jobs.')],
    g175: [g('비가 계속 내렸어.', 'it|kept|raining|rain|all|night|keeps', 'It kept raining all night.')],
    g176: [g('그는 이메일 대신 전화를 했어.', 'he|called|instead|of|sending|an|email|send', 'He called instead of sending an email.')],
    g177: [g('그는 숙제를 하지 않고 학교에 갔어.', 'he|went|to|school|without|doing|his|homework|do', 'He went to school without doing his homework.')],
    g178: [g('그는 아르바이트를 해서 학비를 벌어.', 'he|pays|for|school|by|working|part|time|work', 'He pays for school by working part time.')],
    g179: [g('도착하자마자 짐을 풀었어.', 'we|unpacked|on|arriving|at|the|hotel|arrive', 'We unpacked on arriving at the hotel.')],
    g180: [g('그녀는 사진을 다시 찍었어.', 'she|had|her|photo|retaken|retake|again', 'She had her photo retaken.')],
  });

  Object.assign(GRAMMAR_VARIANTS_EXTRA, {
    g181: [g('그게 내가 가장 좋아하는 거야.', 'that|is|what|i|like|the|most|which', 'That is what I like the most.')],
    g182: [g('그가 내가 존경하는 감독이야.', 'he|is|the|director|whom|i|admire|who', 'He is the director whom I admire.')],
    g183: [g('그분이 내가 편지를 보낸 사람이야.', 'she|is|the|person|to|whom|i|sent|the|letter', 'She is the person to whom I sent the letter.')],
    g184: [g('무엇이든 필요한 게 있으면 말해.', 'whatever|you|need|just|ask|what', 'Whatever you need, just ask.')],
    g185: [g('봄이 내가 가장 좋아하는 계절이야.', 'spring|is|the|season|when|i|feel|most|alive', 'Spring is the season when I feel most alive.')],
    g186: [g('그게 내가 여기 온 이유야.', 'that|is|the|reason|why|i|came|here|which', 'That is the reason why I came here.')],
    g187: [g('어느 병원에 가니?', 'which|hospital|do|you|go|to|to which', 'Which hospital do you go to?')],
    g188: [g('그 가게는 어떻게 생겼어?', 'what|does|the|shop|look|like|is', 'What does the shop look like?')],
    g189: [g('이 보고서를 쓰는 데 얼마나 걸려?', 'how|long|does|it|take|to|write|this|report', 'How long does it take to write this report?')],
    g190: [g('나도 그 영화 봤어.', 'so|did|i|neither|too', 'So did I.')],
  });

  Object.assign(GRAMMAR_VARIANTS_EXTRA, {
    g191: [g('그 영화는 재미있고 감동적이야.', 'the|movie|is|both|funny|and|moving|either', 'The movie is both funny and moving.')],
    g192: [g('택시나 버스로 갈 수 있어.', 'we|can|go|either|by|taxi|or|by|bus|and', 'We can go either by taxi or by bus.')],
    g193: [g('그는 요리도 잘하고 청소도 잘해.', 'he|not|only|cooks|well|but|also|cleans|and', 'He not only cooks well but also cleans.')],
    g194: [g('그녀는 요리뿐 아니라 베이킹도 잘해.', 'she|is|good|at|baking|as|well|as|cooking|too', 'She is good at baking as well as cooking.')],
    g195: [g('나는 그 책을 몇 권 가지고 있어.', 'i|have|a|few|copies|of|the|book|few', 'I have a few copies of the book.')],
    g196: [g('나는 아직 돈이 조금 있어.', 'i|still|have|a|little|money|little', 'I still have a little money.')],
    g197: [g('학생 대부분이 시험을 통과했어.', 'most|of|the|students|passed|pass|all', 'Most of the students passed the exam.')],
    g198: [g('각 학생에게 책이 한 권씩 있어.', 'each|of|the|students|has|have|a|book', 'Each of the students has a book.')],
    g199: [g('모든 좌석이 예약됐어.', 'every|seat|is|are|booked', 'Every seat is booked.')],
    g200: [g('그는 내가 만난 가장 친절한 사람 중 한 명이야.', 'he|is|one|of|the|kindest|people|i|have|met|person', 'He is one of the kindest people I have met.')],
  });

  Object.assign(GRAMMAR_VARIANTS_EXTRA, {
    g201: [g('너무 추워서 밖에 나갈 수 없었어.', 'it|was|so|cold|that|we|couldn’t|go|out|such', 'It was so cold that we couldn’t go out.')],
    g202: [g('그는 너무 좋은 친구라서 항상 도와줘.', 'he|is|such|a|good|friend|that|he|always|helps|so', 'He is such a good friend that he always helps.')],
    g203: [g('이 상자는 들 만큼 가벼워.', 'this|box|is|light|enough|to|carry|too', 'This box is light enough to carry.')],
    g204: [g('회의는 십 분 뒤에 시작해.', 'the|meeting|will|start|in|ten|minutes|after', 'The meeting will start in ten minutes.')],
    g205: [g('주문은 30일 안에 취소할 수 있어.', 'you|can|cancel|the|order|within|30|days|in', 'You can cancel the order within 30 days.')],
    g206: [g('네가 원한다면 같이 갈 수 있어.', 'we|can|go|together|as|long|as|you|want|if', 'We can go together as long as you want.')],
    g207: [g('그 도시는 여름에 덥고, 겨울에는 춥다.', 'the|city|is|hot|in|summer|whereas|it|is|cold|in|winter', 'The city is hot in summer, whereas it is cold in winter.')],
    g208: [g('요리 외에도 그는 청소를 도와.', 'in|addition|to|cooking|he|helps|with|the|cleaning|also', 'In addition to cooking, he helps with the cleaning.')],
    g209: [g('비 덕분에 공기가 맑아졌어.', 'thanks|to|the|rain|the|air|is|clearer|because', 'Thanks to the rain, the air is clearer.')],
    g210: [g('보고서에 따르면 매출이 늘었어.', 'according|to|the|report|sales|increased|because', 'According to the report, sales increased.')],
  });

  Object.assign(GRAMMAR_VARIANTS_EXTRA, {
    g211: [g('그 편지를 읽는 데 한 시간이 걸렸어.', 'it|took|an|hour|to|read|the|letter|spent', 'It took an hour to read the letter.')],
    g212: [g('그 사람과 일하는 것은 즐거워.', 'it|is|fun|to|work|with|him|for', 'It is fun to work with him.')],
    g213: [g('그녀는 그 소식을 이미 알고 있는 것 같아.', 'she|seems|to|know|the|news|already|knows', 'She seems to know the news already.')],
    g214: [g('내일 회의 시간을 꼭 확인해.', 'make|sure|you|check|the|meeting|time|tomorrow|be', 'Make sure you check the meeting time tomorrow.')],
    g215: [g('꼭 우산을 챙겨.', 'be|sure|to|take|an|umbrella|make', 'Be sure to take an umbrella.')],
    g216: [g('그녀는 나에게 일찍 예약하라고 조언했어.', 'she|advised|me|to|book|early|booking', 'She advised me to book early.')],
    g217: [g('그에게 내일 회의가 있다고 알려 줘.', 'remind|him|about|the|meeting|tomorrow|remember', 'Remind him about the meeting tomorrow.')],
    g218: [g('규정은 학생들이 휴대폰을 쓰도록 허락해.', 'the|rules|allow|students|to|use|phones|allows', 'The rules allow students to use phones.')],
    g219: [g('부모님은 내가 유학 가도록 격려하셨어.', 'my|parents|encouraged|me|to|study|abroad|encourage', 'My parents encouraged me to study abroad.')],
    g220: [g('그는 우리에게 조용히 하라고 했어.', 'he|told|us|to|keep|quiet|said', 'He told us to keep quiet.')],
  });

  Object.assign(GRAMMAR_VARIANTS_EXTRA, {
    g221: [g('노인들은 더 나은 돌봄이 필요해.', 'the|elderly|need|better|care|needs|old', 'The elderly need better care.')],
    g222: [g('그는 유럽 회사에서 일해.', 'he|works|for|a|European|company|an', 'He works for a European company.')],
    g223: [g('그는 나에게 유용한 조언을 두 가지 해 줬어.', 'he|gave|me|two|pieces|of|advice|advices', 'He gave me two pieces of advice.')],
    g224: [g('그 방에는 새 가구가 몇 개 있어.', 'the|room|has|a|few|pieces|of|furniture|furnitures', 'The room has a few pieces of furniture.')],
    g225: [g('그 회사의 본사는 서울에 있어.', 'the|headquarters|of|the|company|is|in|Seoul|company’s', 'The headquarters of the company is in Seoul.')],
    g226: [g('책상 위에 노트북이 한 대 있어.', 'there|is|a|laptop|on|the|desk|are', 'There is a laptop on the desk.')],
    g227: [g('십 년은 긴 시간이야.', 'ten|years|is|are|a|long|time', 'Ten years is a long time.')],
    g228: [g('그 회사는 직원이 이백 명이야.', 'the|company|has|two|hundred|employees|have', 'The company has two hundred employees.')],
    g229: [g('저는 두 시에 예약하고 싶어요.', 'i’d|like|to|book|a|table|for|two|want', 'I’d like to book a table for two.')],
    g230: [g('그는 실수하는 것을 두려워해.', 'he|is|afraid|of|making|mistakes|make|to', 'He is afraid of making mistakes.')],
  });

  Object.assign(GRAMMAR_VARIANTS_EXTRA, {
    g231: [g('그녀는 파리에 살고 있다고 말했어.', 'she|said|that|she|lived|in|Paris|lives', 'She said that she lived in Paris.')],
    g232: [g('그는 우리에게 기다리라고 했어.', 'he|told|us|that|we|should|wait|said', 'He told us that we should wait.')],
    g233: [g('그는 우리에게 언제 시작하는지 물었어.', 'he|asked|us|when|we|started|did', 'He asked us when we started.')],
    g234: [g('그녀는 내가 커피를 마시는지 물었어.', 'she|asked|if|I|drank|coffee|that', 'She asked if I drank coffee.')],
    g235: [g('그녀는 우리가 예산을 다시 확인하자고 했어.', 'she|suggested|that|we|check|the|budget|again|checked', 'She suggested that we check the budget again.')],
    g236: [g('그는 그 호텔을 추천했어.', 'he|recommended|that|hotel|recommend|to', 'He recommended that hotel.')],
    g237: [g('지난 일을 후회해도 소용없어.', 'it|is|no|use|regretting|the|past|regret', 'It is no use regretting the past.')],
    g238: [g('나는 시험 삼아 그 카페에 가 봤어.', 'i|tried|going|to|the|cafe|go', 'I tried going to the cafe.')],
    g239: [g('종이는 나무로 만들어져.', 'paper|is|made|from|wood|of|by', 'Paper is made from wood.')],
    g240: [g('우리가 출발했을 때쯤 비가 그쳤어.', 'the|rain|had|stopped|by|the|time|we|left|has', 'The rain had stopped by the time we left.')],
  });

  Object.assign(GRAMMAR_VARIANTS_EXTRA, {
    g241: [g('너 아직 안 먹었어?', 'haven’t|you|eaten|yet|did', 'Haven’t you eaten yet?')],
    g242: [g('왜 그렇게 생각해?', 'how|come|you|think|so|do', 'How come you think so?')],
    g243: [g('여기서 기다리자.', 'let’s|wait|here|to|let', 'Let’s wait here.')],
    g244: [g('여기서 주차하면 안 돼.', 'you|mustn’t|park|here|don’t', 'You mustn’t park here.')],
    g245: [g('나는 일요일이 돼서야 그 소식을 들었어.', 'I|didn’t|hear|the|news|until|Sunday|by', 'I didn’t hear the news until Sunday.')],
    g246: [g('회의가 끝나고 나서야 나는 문제를 알았어.', 'it|was|not|until|the|meeting|ended|that|i|noticed|the|problem', 'It was not until the meeting ended that I noticed the problem.')],
    g247: [g('혹시 내일 시간 되세요?', 'i|was|wondering|if|you|are|free|tomorrow|were', 'I was wondering if you are free tomorrow.')],
    g248: [g('지금까지 아무 문제 없었어.', 'so|far|there|have|been|no|problems|was', 'So far, there have been no problems.')],
    g249: [g('나는 거의 TV를 안 봐.', 'I|hardly|ever|watch|TV|don’t|hard', 'I hardly ever watch TV.')],
    g250: [g('거의 모든 학생이 참석했어.', 'almost|all|the|students|came|most', 'Almost all the students came.')],
  });

  for (var i = 0; i < GRAMMAR.length; i++) {
    var q = GRAMMAR[i];
    var more = GRAMMAR_VARIANTS_EXTRA[q.id];
    if (more) q.reviews = (q.review ? [q.review] : []).concat(more);
  }
  Object.assign(EXPR_VARIANTS_EXTRA, {
    e61: [b('회의 시간 조율', '목요일 오전은 괜찮으세요?', 'Is Thursday morning {} for you?', 'good')],
    e62: [b('회의 시작', '회의를 시작할까요?', 'Shall we {} started?', 'get')],
    e63: [b('일정 조정', '마감을 금요일까지 미룰 수 있을까요?', 'Could we push the deadline back {} Friday?', 'until')],
    e64: [b('업무 분담', '일을 나누는 게 어때요?', 'Why don’t we {} up the work?', 'split')],
    e65: [b('검토 부탁', '이메일 한번 봐 주시겠어요?', 'Could you take a {} at my email?', 'look')],
    e66: [b('휴가 신청', '다음 주에 이틀 쉬고 싶어요.', 'I’d like to take two days {} next week.', 'off')],
    e67: [b('새 프로젝트', '새 팀원에게 상황을 알려 줄게요.', 'I’ll bring the new member up to {}.', 'speed')],
    e68: [b('결정 미루기', '자료가 나올 때까지 기다리죠.', 'Let’s hold {} until we have the data.', 'off')],
    e69: [b('동의', '바로 그게 내 생각이야.', 'That’s {} what I thought.', 'exactly')],
    e70: [b('의견 제시', '저는 다르게 볼 것 같아요.', 'I’d {} it differently.', 'approach')],
    e71: [b('요약 약속', '회의록을 오늘 중으로 보낼게요.', 'I’ll send the notes by end of {}.', 'day')],
    e72: [b('가격 협상', '가격을 조정해 주실 수 있나요?', 'Could you do anything on the {}?', 'price')],
    e73: [b('견적', '이십 개 견적을 주시겠어요?', 'Could you send a {} for twenty units?', 'quote')],
    e74: [b('방문', '대표님을 만나러 왔습니다.', 'I’m here to {} the CEO.', 'see')],
    e75: [b('전화', '김 대리님 연결해 주시겠어요?', 'Could you put me {} to Mr. Kim?', 'through')],
    e76: [b('메일 확인', '제 이메일 보셨어요?', 'Have you {} my email yet?', 'seen')],
    e77: [b('일정 변경', '회의를 미룰 수 있을까요?', 'Can we {} our meeting?', 'move')],
    e78: [b('설명 부탁', '이 절차를 다시 설명해 주시겠어요?', 'Could you {} me through this process?', 'walk')],
    e79: [b('자료 공유', '파일을 방금 공유했어요.', 'I’ve just {} the file with you.', 'shared')],
    e80: [b('마감', '이번 달은 마감이 촉박해요.', 'We’re on a {} deadline this month.', 'tight')],
  });

  Object.assign(EXPR_VARIANTS_EXTRA, {
    e81: [b('은행 창구', '새 통장을 만들고 싶어요.', 'I’d like to open a new {}.', 'account')],
    e82: [b('주문 수정', '배달 주소를 바꿔야 해요.', 'I need to change the {} address.', 'delivery')],
    e83: [b('택배 문의', '제 소포를 아직 못 받았어요.', 'I still haven’t {} my package.', 'received')],
    e84: [b('반품', '이거 환불받을 수 있을까요?', 'Can I get a {} for this?', 'refund')],
    e85: [b('수리 문의', '보증 기간이 아직 남았나요?', 'Is it still under {}?', 'warranty')],
    e86: [b('친구 초대', '금요일에 시간 있어?', 'Are you {} on Friday?', 'free')],
    e87: [b('재회', '정말 오랜만이야!', 'It’s been a {}!', 'while')],
    e88: [b('소개', '말씀 많이 들었어요.', 'I’ve heard a lot {} you.', 'about')],
    e89: [b('초대', '우리 집에 올래?', 'Do you want to come {}?', 'over')],
    e90: [b('사과', '어제 짜증을 내서 미안해.', 'I’m sorry I {} at you yesterday.', 'snapped')],
    e91: [b('응원', '너라면 해낼 수 있어.', 'You can {} this.', 'do')],
    e92: [b('축하', '졸업 축하해!', 'Congratulations {} your graduation!', 'on')],
    e93: [b('위로', '그건 정말 힘들겠다.', 'That {} really hard.', 'sounds')],
    e94: [b('비밀', '이 얘기는 우리끼리만 하자.', 'Let’s keep this between {}.', 'us')],
    e95: [b('거절', '해 주고 싶은데 이번 주는 바빠.', 'I’d love to, but I’m {} this week.', 'swamped')],
    e96: [b('재연락', '금요일에 다시 연락하죠.', 'Let’s {} base on Friday.', 'touch')],
    e97: [b('날씨', '오늘 정말 춥네요.', 'It’s {} today.', 'freezing')],
    e98: [b('길 찾기', '길을 잃은 것 같아요.', 'I’m afraid I’m {}.', 'lost')],
    e99: [b('공항', '보안 검색 줄은 어디예요?', 'Where is the line for {}?', 'security')],
    e100: [b('기내', '물 한 잔 주시겠어요?', 'Could I get a glass of {}, please?', 'water')],
  });

  Object.assign(EXPR_VARIANTS_EXTRA, {
    e101: [b('호텔 방', '에어컨이 안 돼요.', 'The air conditioning doesn’t {}.', 'work')],
    e102: [b('관광지', '몇 시에 닫아요?', 'What time does it {}?', 'close')],
    e103: [b('이동', '공항까지 얼마나 걸려요?', 'How long does it take to get to the {}?', 'airport')],
    e104: [b('렌터카', '이틀 동안 차를 빌릴 수 있나요?', 'Can I rent a car for two {}?', 'days')],
    e105: [b('식당 예약', '세 명 자리를 예약하고 싶어요.', 'I’d like to book a table for {}, please.', 'three')],
    e106: [b('음식 주문', '견과류 알레르기가 있어요.', 'I’m allergic {} nuts.', 'to')],
    e107: [b('카페', '두유로 바꿔 주시겠어요?', 'Could I get that with soy milk {}?', 'instead')],
    e108: [b('계산', '우리 계산 나눠서 하자.', 'Let’s split the {}, shall we?', 'bill')],
    e109: [b('시장', '조금만 깎아 주세요.', 'Could you give me a small {}?', 'discount')],
    e110: [b('옷 가게', '이거 다른 색으로 교환할 수 있나요?', 'Can I {} this for another color?', 'exchange')],
    e111: [b('미용실', '끝만 조금 다듬어 주세요.', 'Just a trim, {}, not too short.', 'please')],
    e112: [b('호텔', '박이라는 이름으로 예약했어요.', 'I have a reservation {} Park.', 'under')],
    e113: [b('병원', '오늘 예약할 수 있을까요?', 'Can I make an {} for today?', 'appointment')],
    e114: [b('약국', '기침에 먹는 약 있나요?', 'Do you have anything for a {}?', 'cough')],
    e115: [b('헬스장', '연간 회원권도 있나요?', 'Do you offer a yearly {}?', 'membership')],
    e116: [b('이사', '다음 주에 이사해요.', 'I’m {} next week.', 'moving')],
    e117: [b('이웃', '밤에는 소리를 줄여 주세요.', 'Could you keep it {} at night?', 'down')],
    e118: [b('설치', '내일 설치하러 오실 수 있나요?', 'Can you come and {} tomorrow?', 'install')],
    e119: [b('수리점', '액정이 깨졌어요.', 'My screen is {}.', 'cracked')],
    e120: [b('약속', '날씨가 좋으면 산책하자.', 'Let’s take a walk if the weather {} up.', 'clears')],
  });

  for (var j = 0; j < EXPR.length; j++) {
    var e = EXPR[j];
    var extra = EXPR_VARIANTS_EXTRA[e.id];
    if (extra) e.reviews = (e.review ? [e.review] : []).concat(extra);
  }
})();
