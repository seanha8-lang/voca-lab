/* V2.2 복습 변형 — 같은 학습 ID 안에서 상황·문장·문제 형식을 바꿉니다.
 *
 * 원래 문항(0번)은 그대로 두고, reviews 배열의 항목을 복습 때 로테이션합니다.
 * - 어휘/표현: kind 'blank'(빈칸) · 'say'(한국어 보고 영어로 말하기) · 'dialog'(짧은 대화 완성)
 * - 문법: 단어 배열(order) 문항. tiles/answers/model만 바꾸고 해설은 문법 항목의 것을 씁니다.
 * 복습 일정·코인·일일 목표는 기존 항목 ID로만 집계되므로 변형이 늘어도 중복 지급되지 않습니다.
 */
(function () {
  var tok = (text) =>
    String(text)
      .toLowerCase()
      .replace(/[.,!?;:]/g, '')
      .split(/\s+/)
      .filter(Boolean);

  // 문법 변형: 한국어, 단어(|로 구분, 오답 보기 포함), 모범 문장, (선택) 다른 어순
  function g(ko, tiles, model, alt) {
    var answers = [tok(model)];
    if (alt) answers.push(tok(alt));
    return { ko: ko, tiles: String(tiles).split('|'), answers: answers, model: alt ? model + ' / ' + alt : model };
  }
  // 어휘·표현 빈칸 변형
  function b(situation, ko, en, answer, extra) {
    return Object.assign({ kind: 'blank', situation: situation, ko: ko, en: en, answer: answer }, extra || {});
  }
  // 한국어를 보고 영어 문장 전체를 말하는 변형
  function say(situation, ko, answer, extra) {
    return Object.assign({ kind: 'say', situation: situation, ko: ko, answer: answer }, extra || {});
  }
  // 짧은 대화 완성 변형. 빈칸({})이 있는 줄을 그대로 보여 줍니다.
  function dlg(situation, lines, ko, answer, extra) {
    return Object.assign({ kind: 'dialog', situation: situation, dialog: lines, ko: ko, answer: answer }, extra || {});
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

  var GRAMMAR_VARIANTS = {
    g1: [g('내일 아침에는 눈이 올 겁니다.', 'it|snow|snows|tomorrow|morning|will', 'It will snow tomorrow morning.')],
    g2: [g('그녀는 다음 주에 부산에 도착할 겁니다.', 'she|will|arrive|arrives|in|Busan|next|week', 'She will arrive in Busan next week.')],
    g3: [g('나는 아직 저녁을 먹지 않았다.', "i|haven't|had|hasn't|dinner|yet|already", "I haven't had dinner yet.")],
    g4: [g('그는 프랑스어를 할 수 있다.', 'he|can|speak|speaks|French|could', 'He can speak French.')],
    g5: [g('비가 오면 우리는 소풍을 취소할 것이다.', 'if|it|rains|rain|we|will|cancel|the|picnic', 'If it rains, we will cancel the picnic.')],
    g6: [g('그녀는 어제 회의에 참석하지 않았다.', "she|didn't|attend|attended|the|meeting|yesterday", "She didn't attend the meeting yesterday.")],
    g7: [g('나는 오늘 밤까지 이 보고서를 끝내야 한다.', 'i|have|has|to|finish|finishes|this|report|by|tonight', 'I have to finish this report by tonight.')],
    g8: [g('그는 10년째 이 회사에서 일하고 있다.', 'he|has|have|worked|work|at|this|company|for|ten|years', 'He has worked at this company for ten years.')],
    g9: [g('이 집은 1980년에 지어졌다.', 'this|house|was|were|built|build|in|1980', 'This house was built in 1980.')],
    g10: [g('저기서 가르치는 여자가 내 이모다.', 'the|woman|who|which|teaches|teach|there|is|my|aunt', 'The woman who teaches there is my aunt.')],
    g11: [g('이곳은 내가 지난주에 들른 카페다.', 'this|is|the|cafe|that|which|i|visited|last|week', 'This is the cafe that I visited last week.')],
    g12: [g('그가 부자라면 돈은 문제되지 않을 거야.', 'if|he|were|was|rich|money|would|will|not|matter', 'If he were rich, money would not matter.')],
    g13: [g('내 방이 더 넓었으면 좋겠다.', 'i|wish|my|room|were|was|bigger|big', 'I wish my room were bigger.')],
    g14: [g('음악을 들으면서 그는 저녁을 요리했다.', 'listening|listen|to|music|he|cooked|cook|dinner', 'Listening to music, he cooked dinner.')],
    g15: [g('그녀는 우유를 사러 나갔다.', 'she|went|go|out|to|buy|some|milk', 'She went out to buy some milk.')],
    g16: [g('일찍 자면 다음 날 내 기분이 더 좋아져.', 'going|go|to|bed|early|makes|make|me|feel|better|the|next|day', 'Going to bed early makes me feel better the next day.')],
    g17: [g('이 가방이 저 가방보다 가볍다.', 'this|bag|is|lighter|light|than|that|one', 'This bag is lighter than that one.')],
    g18: [g('그녀는 우리 팀에서 가장 빠른 주자다.', 'she|is|the|fastest|fast|runner|on|in|our|team', 'She is the fastest runner on our team.')],
    g19: [g('수업은 화요일 10시에 시작해.', 'the|class|starts|at|on|in|ten|tuesday', 'The class starts at ten on Tuesday.')],
    g20: [g('너는 그에게 먼저 사과해야 해.', 'you|should|apologize|apologizes|to|him|first', 'You should apologize to him first.')],
    g21: [g('그는 지금 저녁을 만들고 있다.', 'he|is|making|make|dinner|now', 'He is making dinner now.')],
    g22: [g('그녀는 다음 주에 새 직장을 시작할 예정이다.', 'she|is|going|to|start|starts|a|new|job|next|week', 'She is going to start a new job next week.')],
    g23: [g('그녀가 무엇을 원하는지 아니?', 'do|you|know|what|she|wants|want', 'Do you know what she wants?')],
    g24: [g('그 말은 나를 화나게 했다.', 'those|words|made|make|me|angry', 'Those words made me angry.')],
    g25: [g('그 상자는 너무 무거워서 들 수가 없다.', 'the|box|is|too|heavy|to|lift', 'The box is too heavy to lift.')],
    g26: [g('늦은 시간이었지만 우리는 계속 일했다.', 'although|it|was|late|we|kept|keep|working', 'Although it was late, we kept working.')],
    g27: [g('우리는 내일 박물관에 갈 거야.', 'we|are|going|to|visit|the|museum|tomorrow', 'We are going to visit the museum tomorrow.')],
    g28: [g('그는 이미 숙제를 끝냈어.', 'he|has|have|already|finished|finish|his|homework', 'He has already finished his homework.')],
    g29: [g('그녀는 세 시간째 공부하고 있어.', 'she|has|have|been|studying|study|for|three|hours', 'She has been studying for three hours.')],
    g30: [g('내가 전화했을 때 그녀는 이미 잠들었었다.', 'she|had|has|already|fallen|fall|asleep|when|i|called', 'She had already fallen asleep when I called.')],
    g31: [g('불 좀 켜 주시겠어요?', 'would|will|you|turn|on|the|light|please', 'Would you turn on the light, please?')],
    g32: [g('우리 방에서 바다가 보였어.', 'we|could|can|see|the|ocean|from|our|room', 'We could see the ocean from our room.')],
    g33: [g('그녀는 오늘 야근해야 해.', 'she|has|have|to|work|late|today', 'She has to work late today.')],
    g34: [g('너는 그에게 진실을 말했어야 했어.', 'you|should|have|told|tell|him|the|truth', 'You should have told him the truth.')],
    g35: [g('그녀는 소식을 이미 들었을지도 몰라.', 'she|may|might|have|heard|hear|the|news|already', 'She may have heard the news already.')],
    g36: [g('그들은 시골에 살았었다.', 'they|used|use|to|live|lived|in|the|countryside', 'They used to live in the countryside.')],
    g37: [g('그녀는 지금 통화하고 있어.', 'she|is|talking|talks|on|the phone|now', 'She is talking on the phone now.', 'She is now talking on the phone.')],
    g38: [g('내일 이 시간에 우리는 비행기를 타고 있을 거야.', 'we|will|be|flying|fly|at|this|time|tomorrow', 'We will be flying at this time tomorrow.')],
    g39: [g('그는 5년째 이 도시에 살고 있어.', 'he|has|have|lived|live|in|this|city|for|five|years', 'He has lived in this city for five years.')],
    g40: [g('너는 그 영화를 본 적이 있니?', 'have|has|you|ever|seen|see|that|movie', 'Have you ever seen that movie?')],
    g41: [g('그녀는 지난주에 부산에 갔어.', 'she|went|go|to|Busan|last|week', 'She went to Busan last week.')],
    g42: [g('그녀는 마침내 그 시험을 통과할 수 있었다.', 'she|was|were|finally|able|to|pass|passed|the|exam', 'She was finally able to pass the exam.')],
    g43: [g('그녀가 그 비밀을 알았을 리가 없어.', 'she|cannot|can|have|known|know|the|secret', 'She cannot have known the secret.')],
    g44: [g('너는 오늘 서두를 필요 없어.', 'you|do|does|not|have|to|hurry|hurried|today', 'You do not have to hurry today.')],
    g45: [g('금요일까지 나는 그 보고서를 끝냈을 거야.', 'i|will|have|finished|finish|the|report|by|friday', 'I will have finished the report by Friday.')],
    g46: [g('그녀는 방금 전화를 끊었어.', 'she|has|have|just|hung|hang|up', 'She has just hung up.')],
    g47: [g('우리 수업은 수요일 오후 3시에 시작해.', 'our|class|starts|at|on|in|three|wednesday|afternoon', 'Our class starts at three on Wednesday afternoon.')],
    g48: [g('내 열쇠는 식탁 위에 있어.', 'my|keys|are|is|on|in|the|table', 'My keys are on the table.')],
    g49: [g('그는 스페인어 배우는 것에 관심이 있어.', 'he|is|interested|interesting|in|learning|learn|spanish', 'He is interested in learning Spanish.')],
    g50: [g('우리는 소음에도 불구하고 계속 이야기했다.', 'we|kept|keep|talking|despite|although|the|noise', 'We kept talking despite the noise.')],
    g51: [g('폭설 때문에 우리 비행기가 지연됐어.', 'our|flight|was|were|delayed|because|of|heavy|snow', 'Our flight was delayed because of heavy snow.')],
    g52: [g('그녀가 들을 수 있도록 더 크게 말했어.', 'i|spoke|speak|louder|so|that|she|could|can|hear', 'I spoke louder so that she could hear.')],
    g53: [g('차를 사려고 돈을 모았어.', 'i|saved|save|money|in|order|to|buy|a|car', 'I saved money in order to buy a car.')],
    g54: [g('지금 출발하지 않으면 기차를 놓칠 거야.', 'you|will|miss|the|train|unless|if|we|leave|right|now', 'You will miss the train unless we leave right now.')],
    g55: [g('여행 중에 그녀는 감기에 걸렸어.', 'she|caught|catch|a|cold|during|while|the|trip', 'She caught a cold during the trip.')],
    g56: [g('다음 주 월요일까지 이 서류를 제출해야 해.', 'i|need|to|submit|these|papers|by|until|next|monday', 'I need to submit these papers by next Monday.')],
    g57: [g('돈은 세 형제에게 나눠졌어.', 'money|was|were|divided|among|between|the|three|brothers', 'Money was divided among the three brothers.')],
    g58: [g('그 방은 작았지만 깨끗했다.', 'the|room|was|small|but|clean|dirty', 'The room was small but clean.')],
    g59: [g('우리 삼촌은 부유하지만 소박하게 산다.', 'my|uncle|lives|live|simply|even|though|he|is|rich', 'My uncle lives simply even though he is rich.')],
    g60: [g('그녀가 도착하면 바로 알려 줘.', 'tell|me|as|soon|she|arrives|arrive|when|as', 'Tell me as soon as she arrives.')],
    g61: [g('그는 세 시간 동안 기다렸어.', 'he|waited|wait|for|during|three|hours', 'He waited for three hours.')],
    g62: [g('그는 보통 걸어서 학교에 가.', 'he|usually|goes|go|to|school|on|by|foot', 'He usually goes to school on foot.')],
    g63: [g('그녀는 아침에 커피를 마셔.', 'she|drinks|drink|coffee|in|at|the|morning', 'She drinks coffee in the morning.')],
    g64: [g('그녀도 나도 그 소식을 몰랐어.', 'neither|she|nor|i|knew|know|the|news', 'Neither she nor I knew the news.')],
    g65: [g('저기 서 있는 남자가 우리 회사에서 일해.', 'the|man|who|which|is|standing|there|works|work|for|us', 'The man who is standing there works for us.')],
    g66: [g('그녀는 아주 비싼 가방을 샀어.', 'she|bought|buy|a|bag|which|who|was|very|expensive', 'She bought a bag which was very expensive.')],
    g67: [g('나는 개가 밤새 짖는 이웃이 있어.', 'i|have|has|a|neighbor|whose|who|dog|barks|all|night', 'I have a neighbor whose dog barks all night.')],
    g68: [g('이곳은 우리가 결혼한 교회야.', 'this|is|the|church|where|which|we|got|married', 'This is the church where we got married.')],
    g69: [g('그녀는 새 일자리를 구했는데, 그것은 부모님을 기쁘게 했어.', 'she|found|find|a|new|job|which|that|made|her|parents|happy', 'She found a new job, which made her parents happy.')],
    g70: [g('그녀가 왜 그 회의를 취소했는지 알아?', 'do|you|know|why|she|canceled|cancel|the|meeting', 'Do you know why she canceled the meeting?')],
    g71: [g('그가 무엇을 필요로 하는지 물어봐 줘.', 'ask|him|what|that|he|needs|need', 'Ask him what he needs.')],
    g72: [g('나는 무엇을 먼저 해야 할지 모르겠어.', "i|don't|do|not|know|what|to|do|first", "I don't know what to do first.")],
    g73: [g('그 소식은 그녀를 슬프게 했다.', 'the|news|made|make|her|sad', 'The news made her sad.')],
    g74: [g('그가 잠깐 쉬게 해 줘.', 'let|lets|him|take|takes|a|short|break', 'Let him take a short break.')],
    g75: [g('나는 그녀가 계단에서 노래하는 걸 들었어.', 'i|heard|hear|her|singing|sing|in|the|stairwell', 'I heard her singing in the stairwell.')],
    g76: [g('나는 너에게 할 말이 있어.', 'i|have|has|something|anything|to|tell|you', 'I have something to tell you.')],
    g77: [g('혼자 사는 것은 때때로 외롭다.', 'living|live|alone|is|are|sometimes|lonely', 'Living alone is sometimes lonely.')],
    g78: [g('일찍 시작할수록 더 빨리 끝난다.', 'the|earlier|early|you|start|sooner|soon|finish|the|you', 'The earlier you start, the sooner you finish.')],
    g79: [g('그는 아버지만큼 키가 크다.', 'he|is|as|tall|taller|his|father|as', 'He is as tall as his father.')],
    g80: [g('이곳은 마을에서 가장 오래된 건물이야.', 'this|is|the|oldest|old|building|in|on|town', 'This is the oldest building in town.')],
    g81: [g('그는 한 번도 비행기를 놓친 적이 없어.', 'never|has|have|he|missed|miss|a|flight', 'Never has he missed a flight.')],
    g82: [g('배가 고파서 우리는 음식을 주문했다.', 'feeling|feel|hungry|we|ordered|order|some|food', 'Feeling hungry, we ordered some food.')],
    g83: [g('너는 오늘 밤 일찍 자는 게 좋겠어.', 'you|should|go|goes|to|bed|early|tonight', 'You should go to bed early tonight.')],
    g84: [g('그 전시회가 언제 끝나는지 알아요?', 'do|you|know|when|the|exhibition|ends|end', 'Do you know when the exhibition ends?')],
    g85: [g('내 지갑은 지하철에서 도난당했어.', 'my|wallet|was|were|stolen|steal|on|the|subway', 'My wallet was stolen on the subway.')],
    g86: [g('우리는 5년째 함께 일하고 있어.', 'we|have|has|worked|work|together|for|five|years', 'We have worked together for five years.')],
    g87: [g('날씨는 추웠지만 사람들이 많이 왔어요.', 'although|the|weather|was|cold|many|people|came|come', 'Although the weather was cold, many people came.')],
    g88: [g('그는 우리에게 좋은 조언을 해 줬어.', 'he|gave|give|us|we|some|good|advice', 'He gave us some good advice.')],
    g89: [g('그는 매일 아침 커피를 마신다.', 'he|drinks|drink|coffee|every|morning', 'He drinks coffee every morning.')],
    g90: [g('그 뉴스는 우리 모두를 충격에 빠뜨렸어.', 'the|news|shocked|shock|us|all|everyone', 'The news shocked us all.')],
    g91: [g('이 문제에 대해 더 많은 정보가 필요해요.', 'we|need|needs|more|information|informations|about|this|issue', 'We need more information about this issue.')],
    g92: [g('그는 저녁마다 게임을 하며 시간을 보내.', 'he|spends|spend|his|evenings|playing|play|games', 'He spends his evenings playing games.')],
    g93: [g('다음 주에 너를 만나기를 기대하고 있어.', 'i|am|is|looking|look|forward|to|seeing|see|you|next|week', 'I am looking forward to seeing you next week.')],
    g94: [g('그녀는 혼자 사는 것에 익숙해.', 'she|is|used|use|to|living|live|alone', 'She is used to living alone.')],
    g95: [g('이 커피는 너무 뜨거워서 마실 수가 없어.', 'this|coffee|is|too|hot|to|drink', 'This coffee is too hot to drink.')],
    g96: [g('이 방은 두 사람이 지내기에 충분히 넓어.', 'this|room|is|big|enough|too|for|two|people', 'This room is big enough for two people.')],
    g97: [g('모두가 그 소식을 들었어.', 'everyone|has|have|heard|hear|the|news', 'Everyone has heard the news.')],
    g98: [g('식탁 위에 우유가 조금 남아 있어.', 'there|is|are|a|little|few|milk|left|on|the|table', 'There is a little milk left on the table.')],
    g99: [g('오늘이 어제보다 낫다.', 'today|is|better|good|than|yesterday', 'Today is better than yesterday.')],
    g100: [g('그녀는 나에게 그 소식을 말해 줬어.', 'she|told|tell|said|me|the|news', 'She told me the news.')],
    g101: [g("그녀는 고기를 먹지 않아.", "she|doesn't|don't|eat|eats|meat", "She doesn't eat meat.")],
    g102: [g('내가 도착했을 때 그들은 저녁을 먹고 있었어.', 'they|were|was|having|have|dinner|when|i|arrived', 'They were having dinner when I arrived.')],
    g103: [g('이 책을 가져가도 될까요?', 'may|can|i|take|takes|this|book', 'May I take this book?')],
    g104: [g('그녀는 그 영화를 세 번 봤어.', 'she|has|have|seen|saw|that|movie|three|times', 'She has seen that movie three times.')],
    g105: [g('그녀는 지금 회의 중일지도 몰라.', 'she|might|may|be|in|at|a|meeting|now', 'She might be in a meeting now.')],
    g106: [g('우리는 막 저녁을 먹으려던 참이었어.', 'we|were|was|about|to|have|having|dinner', 'We were about to have dinner.')],
    g107: [g('우리는 표를 잃어버릴 수도 있었어.', 'we|could|can|have|lost|lose|the|tickets', 'We could have lost the tickets.')],
    g108: [g('이 상품은 교환할 수 없습니다.', 'this|product|cannot|can|be|exchanged|exchange', 'This product cannot be exchanged.')],
    g109: [g('열차 운행이 중단됐습니다.', 'the|train|service|has|have|been|suspended|suspend', 'The train service has been suspended.')],
    g110: [g('네가 알았더라면 전화했을 텐데.', 'if|you|had|have|known|know|would|called|call|you', 'If you had known, you would have called.')],
    g111: [g('12월이면 나는 여기서 2년째 일하고 있을 거야.', 'by|December|i|will|have|been|working|work|here|for|two|years', 'By December, I will have been working here for two years.')],
    g112: [g('그가 도착했을 때 우리는 두 시간째 기다리고 있었어.', 'we|had|have|been|waiting|wait|for|two|hours|when|he|arrived', 'We had been waiting for two hours when he arrived.')],
    g113: [g('버스에서 내려서 오른쪽으로 도세요.', 'get|off|the|bus|and|turn|right|left', 'Get off the bus and turn right.')],
    g114: [g('카페는 시청 맞은편에 있어요.', 'the|cafe|is|across|from|city|hall|next|to', 'The cafe is across from city hall.')],
    g115: [g('우리 버스로 시청에 가자.', 'let|us|go|to|city|hall|by|on|bus', 'Let us go to City Hall by bus.')],
    g116: [g('그녀는 누구를 기다리고 있어?', 'who|is|she|waiting|wait|for|to', 'Who is she waiting for?')],
    g117: [g('떠나기 전에 창문을 닫아 주세요.', 'close|the|windows|before|after|you|leave', 'Close the windows before you leave.')],
    g118: [g('이 의자는 플라스틱으로 만들어졌어요.', 'this|chair|is|made|make|of|from|plastic', 'This chair is made of plastic.')],
    g119: [g('그녀는 마케팅 팀을 담당하고 있어요.', 'she|is|in|charge|of|for|the|marketing|team', 'She is in charge of the marketing team.')],
    g120: [g('제가 실수해서 죄송합니다.', 'i|apologize|apology|for|about|the|mistake', 'I apologize for the mistake.')],
    g121: [g('그가 서류를 제출했는지 모르겠어요.', "i|don't|do|not|know|whether|if|he|submitted|submit|the|papers", "I don't know whether he submitted the papers.")],
    g122: [g('일주일 안에 결과를 받으실 거예요.', 'you|will|get|the|results|within|in|a|week', 'You will get the results within a week.')],
    g123: [g('모두가 있으면 시작해도 돼.', 'we|can|start|as|long|everyone|is|if|here|as', 'We can start as long as everyone is here.')],
    g124: [g('그녀는 고기를 좋아하는 반면 남편은 채식주의자야.', 'she|likes|like|meat|whereas|while|her|husband|is|a|vegetarian', 'She likes meat, whereas her husband is a vegetarian.')],
    g125: [g('이 사과들은 얼마예요?', 'how|much|many|are|is|these|apples', 'How much are these apples?')],
    g126: [g('저 가방은 그녀 거야.', 'that|bag|is|hers|her|she', 'That bag is hers.')],
    g127: [g('그는 항상 아침에 커피를 마셔.', 'he|always|drinks|drink|coffee|in|at|the|morning', 'He always drinks coffee in the morning.')],
    g128: [g('누가 이 편지를 보냈어?', 'who|whom|sent|send|this|letter', 'Who sent this letter?')],
    g129: [g('그녀에게 보고서를 검토해 달라고 부탁했어.', 'i|asked|ask|her|to|review|reviews|the|report', 'I asked her to review the report.')],
    g130: [g('그는 회의를 미루자고 제안했어.', 'he|suggested|suggest|postponing|postpone|the|meeting', 'He suggested postponing the meeting.')],
    g131: [g('이 신발을 신어 봐도 돼요?', 'can|may|i|try|these|shoes|on|off', 'Can I try these shoes on?')],
    g132: [g('첫차가 몇 시에 출발하는지 알려 주시겠어요?', 'could|can|you|tell|me|what|time|the|first|train|leaves|leave', 'Could you tell me what time the first train leaves?')],
    g133: [g('나는 어제 에어컨을 청소 맡겼어.', 'i|had|have|my|air|conditioner|cleaned|clean|yesterday', 'I had my air conditioner cleaned yesterday.')],
    g134: [g('네가 고른 호텔이 만실이었어.', 'the|hotel|you|chose|choose|was|were|fully|booked', 'The hotel you chose was fully booked.')],
    g135: [g('파리에 사는 우리 사촌이 다음 달에 와요.', 'my|cousin|who|which|lives|live|in|Paris|is|coming|come|next|month', 'My cousin, who lives in Paris, is coming next month.')],
    g136: [g('그가 말하고 나서야 나는 문제를 이해했다.', 'only|after|he|spoke|speak|did|do|i|understand|the|problem', 'Only after he spoke did I understand the problem.')],
    g137: [g('네가 도와주지 않았더라면 우리는 실패했을 거야.', 'had|have|you|not|helped|help|us|we|would|failed|fail', 'Had you not helped us, we would have failed.')],
    g138: [g('의자 세 개가 필요해요.', 'i|need|needs|three|chairs|chair', 'I need three chairs.')],
    g139: [g('그 새는 날개를 펴고 있어.', 'the|bird|is|opening|open|its|wings|wing', 'The bird is opening its wings.')],
    g140: [g('그 영화는 지루했지, 그렇지?', "the|movie|was|boring|bored|wasn't|it", "The movie was boring, wasn't it?")],
    g141: [g('내 짐이 너무 무거워.', 'my|luggage|luggages|is|are|too|heavy', 'My luggage is too heavy.')],
    g142: [g('우리 계획에 대해 논의해 봅시다.', "let|us|discuss|discusses|about|our|plan", 'Let us discuss our plan.')],
    g143: [g('우산 하나 빌려줄 수 있어요?', 'could|can|you|lend|borrow|me|an|umbrella', 'Could you lend me an umbrella?')],
    g144: [g('나는 라디오에서 그 노래를 들었어.', 'i|heard|hear|that|song|on|in|the|radio', 'I heard that song on the radio.')],
    g145: [g('그가 나에게 그 계획을 설명했어.', 'he|explained|explain|the|plan|to|me|for', 'He explained the plan to me.')],
    g146: [g('그녀는 늦게까지 일하는 걸 그만뒀어.', 'she|stopped|stop|working|work|to|late', 'She stopped working late.')],
    g147: [g('나는 그에게 이메일을 보낸 기억이 나.', 'i|remember|remembered|sending|send|him|an|email', 'I remember sending him an email.')],
    g148: [g('이 호텔은 생각보다 훨씬 조용했어.', 'this|hotel|was|much|more|quieter|quiet|than|i|expected', 'This hotel was much quieter than I expected.')],
    g149: [g('참석자 수가 지난해보다 늘었어요.', 'the|number|of|attendees|has|have|increased|since|last|year', 'The number of attendees has increased since last year.')],
    g150: [g('그녀는 회의가 금요일로 옮겨져야 한다고 주장했어.', 'she|insisted|insist|that|the|meeting|be|is|moved|move|to|friday', 'She insisted that the meeting be moved to Friday.')],
  };

  var EXPR_VARIANTS = {
    e1: [b('카페에서 남은 케이크를 포장하려고', '이 케이크도 포장해 주실 수 있나요?', 'Can I get this cake {} too?', 'to go')],
    e2: [b('식사를 마치고 카드를 꺼내며', '여기 계산서 좀 주세요.', 'Can we get the {} now?', 'check')],
    e3: [b('두 번째 확인 메일을 보내며', '지난 메일에 대해 다시 한번 연락드립니다.', 'I am just {} up on my previous email.', 'following')],
    e4: [b('안건이 너무 많아 시간이 부족할 때', '이 얘기는 다음 회의에서 다시 다루면 좋겠어요.', 'Can we {} to this at the next meeting?', 'circle back')],
    e5: [b('화상 회의에서 소리가 끊길 때', '목소리가 잘 안 들려요. 조금만 크게 말씀해 주시겠어요?', 'I cannot hear you well. Could you {} up a little?', 'speak')],
    e6: [b('아이가 갑자기 아파서 약속을 바꿔야 할 때', '갑자기 일이 생겨서 오늘은 어려울 것 같아요.', 'Something {} up, so today does not work for me.', 'came')],
    e7: [b('바지가 짧아서 다른 사이즈를 찾을 때', '이거 더 큰 사이즈로 있나요?', 'Is this available in a {} size?', 'larger')],
    e8: [b('몸살 기운으로 약국에 들렀을 때', '이틀째 열이 나요.', 'I have had a {} for two days.', 'fever')],
    e9: [b('예약 확인서를 보여 주며', '예약했는데 체크인하고 싶어요.', 'I have a reservation and would like to {} in.', 'check')],
    e10: [b('공항에서 시내로 가는 방법을 물을 때', '여기서 시내까지 어떻게 가나요?', 'How do I {} downtown from here?', 'get')],
    e11: [o('동료가 대신 야근해 줬을 때', '그렇게 해 주셔서 정말 고마워요.', 'i|really|appreciate|it|that', 'I really appreciate it.')],
    e12: [b('며칠 만에 답장을 보내며', '답장이 늦어서 죄송합니다.', 'I apologize for the {} reply.', 'late')],
    e13: [b('동료의 계획에 의문이 들 때', '무슨 말인지 알겠지만, 저는 조금 다르게 생각해요.', 'I see your {}, but I see it differently.', 'point')],
    e14: [b('주말 모임 초대를 정중히 거절하며', '가고 싶지만 주말에는 아이를 봐야 해요.', 'I would love to, but I am {} up with the kids that day.', 'tied')],
    e15: [b('주말 여행 계획을 세우며', '도착하면 상황을 봐 가며 정해도 돼.', 'We can {} by ear when we get there.', 'play it')],
    e16: [b('친구의 여행 제안을 다음으로 미루며', '이번 여행은 다음 기회로 미뤄야겠어요.', 'I will have to take a {} on this trip.', 'rain check')],
    e17: [b('동료가 점심을 사겠다고 할 때', '오늘 점심은 제가 낼게요.', 'This lunch is {} me.', 'on')],
    e18: [b('직원이 빈 접시를 가리키며', '이건 다 먹었어요. 가져가셔도 돼요.', 'I am {} with this one. You can take it.', 'done')],
    e19: [b('은행에서 서류를 찾는 동안', '잠시만 기다려 주시겠어요?', 'Could you give me a {}?', 'second')],
    e20: [b('주말 아침에 나가려는 룸메이트에게', '나도 볼일 좀 보고 올게.', 'I need to {} some errands too.', 'run')],
    e21: [b('지하철이 지연된다는 안내를 듣고', '나 10분 정도 늦을 것 같아.', 'I am running about ten minutes {}.', 'late')],
    e22: [b('처음 가 보는 카페 앞에서', '한번 가 보자.', 'Let us give it a {}.', 'shot')],
    e23: [b('회의에서 농담을 하려는 동료에게', '지금은 농담할 분위기가 아니야.', 'This is not the time. Try to read the {}.', 'room')],
    e24: [b('버스를 갈아타야 하는지 확인하며', '여기서 버스를 갈아타야 하나요?', 'Do I need to {} buses here?', 'change')],
    e25: [b('극장에서 옆자리를 가리키며', '여기 자리 비었나요?', 'Is this seat {}?', 'taken')],
    e26: [b('공항 안내 데스크에서', '짐 찾는 곳이 어디예요?', 'Where is the baggage {}?', 'claim')],
    e27: [b('기내에 작은 가방을 들고', '이 가방도 기내에 가져가도 되나요?', 'Can I take this bag {} board?', 'on')],
    e28: [b('택시가 목적지에 가까워졌을 때', '저기 편의점 앞에서 세워 주시겠어요?', 'Could you {} me off in front of the convenience store?', 'drop')],
    e29: [b('미용실에 예약 없이 들어가며', '예약 없이도 되나요?', 'Do you {} walk-ins?', 'take')],
    e30: [b('호텔에서 조식 가격을 확인하며', '조식도 추가 요금이 있나요?', 'Is there an extra {} for breakfast?', 'charge')],
    e31: [b('방 온도가 너무 추워서', '다른 방으로 바꿔 주실 수 있을까요?', 'Could we {} to another room?', 'switch')],
    e32: [b('체크아웃 후 짐을 맡기며', '저녁까지 이 가방을 맡아 주실 수 있나요?', 'Could you hold on to this bag {} this evening?', 'until')],
    e33: [b('워크숍 참석 여부를 확인하며', '내일 워크숍에 참석할 수 있나요?', 'Can you {} it to the workshop tomorrow?', 'make')],
    e34: [b('파일이 열리지 않는다는 답장에', '다른 형식으로 다시 보내 주시겠어요?', 'Could you {} it in another format?', 'send')],
    e35: [b('자료를 검토한 뒤 고객에게', '확인한 뒤 내일 다시 연락드리겠습니다.', 'I will {} back to you tomorrow.', 'get')],
    e36: [b('배송 일정을 물으며', '배송 상황을 계속 알려 주시겠어요?', 'Could you keep me {} on the delivery?', 'posted')],
    e37: [b('회의를 마치며 이해를 확인할 때', '우리 같은 이해를 하고 있는 거죠?', 'Are we on the same {}?', 'page')],
    e38: [b('이번 주 안에 납품이 어렵다고 말하며', '이번 주 안에 끝내는 건 무리일 것 같아요.', 'Finishing this week might be a bit of a {}.', 'stretch')],
    e39: [b('회의 자료를 넘기며', '오늘 안건을 하나씩 살펴봅시다.', 'Let’s {} over the agenda items one by one.', 'go')],
    e40: [b('새 프로젝트 회의에서', '이번 건에 저도 의견을 보태고 싶습니다.', 'I would like to weigh {} on this one.', 'in')],
    e41: [b('회의 시간이 다 됐을 때', '이쯤에서 정리하고 다음에 이어서 합시다.', 'Let us wrap {} up and continue next time.', 'this')],
    e42: [b('제안서를 보낸 뒤 동료에게', '이제 상대 회사의 결정을 기다리면 돼요.', 'The ball is in {} court now.', 'their')],
    e43: [b('몇 달 만에 만난 지인에게', '그동안 어떻게 지냈어요?', 'How have you {}?', 'been')],
    e44: [b('이삿짐을 옮기는 친구에게', '이사 좀 도와줄까?', 'Do you need a {} with the move?', 'hand')],
    e45: [b('모임 사진을 나중에 보고', '나만 빠진 것 같아서 서운했어.', 'I felt left {} when I saw the photos.', 'out')],
    e46: [b('농담이 지나쳤다는 걸 깨닫고', '기분 상하게 할 생각은 아니었어.', 'I did not {} to upset you.', 'mean')],
    e47: [b('잃어버린 지갑을 찾았다는 전화를 받고', '지갑을 찾았다니 정말 다행이다!', 'They found my wallet. What a {}!', 'relief')],
    e48: [b('오래 고민한 일을 친구에게 털어놓으며', '이 이야기를 누군가에게 털어놓고 싶었어.', 'I needed to get this off my {}.', 'chest')],
    e49: [b('시험을 망친 친구에게', '자신을 너무 탓하지 마.', 'Do not be too hard on {}.', 'yourself')],
    e50: [b('혼자 이사하는 친구에게', '필요하면 언제든 나를 믿고 연락해.', 'You can count on {} anytime.', 'me')],
    e51: [b('엘리베이터 문 앞에서', '먼저 타세요.', 'After {}.', 'you')],
    e52: [b('약속 시간을 조율하며', '나는 3시도 괜찮아.', 'Three o’clock {} for me.', 'works')],
    e53: [b('택배 위치를 물어보는 친구에게', '그게 어디 있는지 전혀 몰라.', 'I have no {} where it is.', 'idea')],
    e54: [b('두 사람 이름을 계속 헷갈릴 때', '나는 사람 이름을 자주 헷갈려.', 'I often {} up people’s names.', 'mix')],
    e55: [b('두 아파트를 비교하며', '나는 두 번째 집 쪽으로 마음이 기울어.', 'I am leaning {} the second place.', 'toward')],
    e56: [b('규정을 듣고 나서', '이제 왜 그런지 이해가 돼요.', 'That makes {} now.', 'sense')],
    e57: [b('가격이 비싸다는 말을 꺼내기 전에', '오해하지 마세요. 저는 이 제품이 마음에 들어요.', 'Do not get me {}: I do like it.', 'wrong')],
    e58: [b('합격 소식을 다시 확인하며', '내가 제대로 들은 거야? 합격했다고?', 'Did I hear you {}? I passed?', 'right')],
    e59: [b('원인을 짚은 동료에게', '그 설명이 맞을지도 몰라.', 'You might be {} something there.', 'onto')],
    e60: [b('새로 나온 공포 영화를 권하는 친구에게', '공포 영화는 나랑 안 맞아.', 'Horror movies are not my {}.', 'thing')],
  };

  // 자주 출제되는 어휘의 추가 상황. 기존 review(1개)까지 합쳐 3~5개가 됩니다.
  var VOCAB_VARIANTS = {
    v45: [
      dlg('아침에 커피를 내리려고 할 때', ['A: Is there any coffee left?', 'B: No, we {} it.'], '아니, 커피를 다 써 버렸어.', 'ran out of'),
      say('발표 시간이 다 된 순간', '발표할 시간이 다 됐어.', 'We have run out of time to present.'),
      b('여행 경비를 다 쓴 상황', '여행 경비가 다 떨어졌어.', 'We {} our travel money.', 'ran out of'),
      say('출장 중 배터리가 떨어진 상황', '휴대폰 배터리가 다 떨어져서 지도도 못 봤어.', 'My phone ran out of battery, so I could not even check the map.'),
    ],
    v1: [
      b('짐을 싸면서', '이 옷들은 가방에 쉽게 들어가.', 'These clothes fit {} in the bag.', 'easily'),
      say('친구가 시험을 걱정할 때', '그 시험은 쉽게 통과할 수 있어.', 'You can easily pass that test.'),
    ],
  };

  function attach(list, extra) {
    var added = 0;
    for (var i = 0; i < list.length; i++) {
      var q = list[i];
      var variants = [];
      if (q.review) variants.push(q.review);
      var more = extra[q.id] || [];
      for (var j = 0; j < more.length; j++) variants.push(more[j]);
      if (variants.length) {
        q.reviews = variants;
        added += variants.length;
      }
    }
    return added;
  }

  attach(VOCAB, VOCAB_VARIANTS);
  attach(GRAMMAR, GRAMMAR_VARIANTS);
  attach(EXPR, EXPR_VARIANTS);
  globalThis.VARIANT_COUNTS = {
    vocab: Object.keys(VOCAB_VARIANTS).length,
    grammar: Object.keys(GRAMMAR_VARIANTS).length,
    expr: Object.keys(EXPR_VARIANTS).length,
  };
})();
