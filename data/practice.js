// Each pair uses the same grammar ID. The slash separates word groups used in ordering exercises.
// General rule, independent setting, then a conversational cue and its reply.
// Each exercise includes a Korean prompt, English model, focused note and accepted reorderings.
const PRACTICE_GRAMMAR = {
  g1: [
    "미래에 일어날 일을 말할 때 will 뒤에 동사원형을 붙여요.",
    ["기온 변화", "밤새 기온이 떨어질 거예요.", "Temperatures/will/drop/overnight.", "기온이 내려간다고 할 때 drop을 써요."],
    ["Who do you think will win?", "파란 팀이 이길 거야.", "The blue team/will/win.", "이길 것이라는 예상에 win을 붙여요."],
  ],
  g2: [
    "미래의 약속이나 예측은 will 다음에 동사원형을 써요.",
    ["배송 안내", "주문하신 물건은 금요일에 도착할 거예요.", "Your order/will/arrive/on Friday.", "도착할 날짜는 on Friday로 나타내요.", "On Friday,/your order/will/arrive."],
    ["Who can pick up our guests?", "제가 손님들을 마중 나갈게요.", "I/will/pick up/the guests.", "지금 맡겠다고 나설 때도 will을 써요."],
  ],
  g3: [
    "지금까지 일어나지 않은 일을 말할 때 현재완료 부정문과 yet을 함께 써요.",
    ["급여 확인", "아직 월급을 못 받았어요.", "I/haven’t/been paid/yet.", "급여를 받는 입장이라 been paid라고 해요.", "I/haven’t/yet/been paid."],
    ["Has Jisu replied?", "아직 답장이 안 왔어.", "She/hasn’t/replied/yet.", "주어가 한 사람이라 hasn’t를 써요.", "She/hasn’t/yet/replied."],
  ],
  g4: [
    "능력이나 기능을 나타내는 can 뒤에는 동사원형이 와요.",
    ["프린터 안내", "이 프린터는 양면 인쇄가 돼요.", "This printer/can/print/on both sides.", "on both sides는 종이 양쪽 면을 뜻해요."],
    ["Who could interpret for us?", "저희 누나가 통역할 수 있어요.", "My older sister/can/interpret.", "말을 옮기는 통역에는 interpret를 써요."],
  ],
  g5: [
    "앞일을 조건으로 제시할 때 if절은 현재형으로, 결과는 will로 표현할 수 있어요.",
    ["관객 수 확인", "좌석이 다 차면 발코니를 개방할 거예요.", "If/the seats/fill up,/we/will open/the balcony.", "seats가 복수라서 fill을 써요.", "We/will open/the balcony/if/the seats/fill up."],
    ["What if you lose your passport?", "여권을 잃어버리면 대사관에 연락할 거야.", "I/will contact/the embassy/if/I/lose/my passport.", "여권 분실은 조건이므로 lose라고 해요.", "If/I/lose/my passport,/I/will contact/the embassy."],
  ],
  g6: [
    "끝난 일을 부정할 때 didn’t 뒤에는 동사원형을 써요.",
    ["피아노 발표회", "실수 하나도 안 했어.", "I/didn’t/make/a single mistake.", "단 한 번의 실수도 없다는 뜻으로 a single을 넣었어요."],
    ["Did you catch the first bus?", "우리는 첫차를 못 탔어.", "We/didn’t/catch/the first bus.", "과거를 didn’t로 나타냈으므로 caught 대신 catch를 써요."],
  ],
  g7: [
    "필요한 행동은 must나 have to 다음에 동사원형을 붙여 말해요.",
    ["연구실 출입", "방문객은 보안경을 착용해야 합니다.", "Visitors/must/wear/safety glasses.", "안전 규정을 알려 줄 때 must를 쓸 수 있어요."],
    ["Shall we go in?", "표부터 사야 해요.", "We/have to/buy/tickets/first.", "표가 있어야 하는 상황이라 have to를 썼어요.", "First,/we/have to/buy/tickets."],
  ],
  g8: [
    "현재까지 이어진 기간은 현재완료와 for로 나타내요.",
    ["반려동물 입양", "이 고양이를 키운 지 6개월 됐어요.", "We/have had/this cat/for six months.", "have had에서 뒤의 had는 키워 왔다는 뜻의 과거분사예요.", "For six months,/we/have had/this cat."],
    ["How long have you been captain?", "두 시즌째 주장을 맡고 있어요.", "I/have been/captain/for two seasons.", "역할을 맡아 온 기간에 have been을 써요.", "For two seasons,/I/have been/captain."],
  ],
  g9: [
    "과거에 어떤 동작을 받은 대상을 주어로 놓으면 was나 were 뒤에 과거분사를 써요.",
    ["소포 배달", "상자들은 아래층에 놓여 있었어요.", "The boxes/were/left/downstairs.", "복수인 boxes에는 were가 맞아요."],
    ["Where was the opening ceremony?", "개막식은 실내에서 열렸습니다.", "The opening ceremony/was/held/indoors.", "행사를 열다는 hold이고 과거분사는 held예요."],
  ],
  g10: [
    "사람을 꾸미는 절에서 who는 그 사람을 대신해 주어가 될 수 있어요.",
    ["독서 모임", "이 소설을 쓴 작가가 우리 모임에 왔어요.", "The author/who/wrote this novel/joined/our group.", "소설을 쓴 사람은 앞의 author예요."],
    ["Who lives next door?", "우리를 도와준 간호사가 옆집에 살아.", "The nurse/who/helped us/lives/next door.", "전체 문장의 동사는 lives예요."],
  ],
  g11: [
    "앞의 명사가 뒤 절에서 목적어일 때 관계대명사 that을 생략할 수도 있어요.",
    ["분실물 센터", "제가 잃어버린 우산은 줄무늬예요.", "The umbrella/that/I lost/has/stripes.", "잃어버린 물건은 the umbrella예요.", "The umbrella/I lost/has/stripes."],
    ["Which route should we take?", "네가 추천한 길로 가자.", "Let’s/take/the route/that/you recommended.", "추천한 사람은 you이고 추천받은 길은 the route예요.", "Let’s/take/the route/you recommended."],
  ],
  g12: [
    "실제와 다른 상황을 가정할 때 if절에 were, 결과에 would를 써요.",
    ["집 구조 바꾸기", "부엌이 더 넓다면 식탁을 놓을 텐데.", "If/the kitchen/were bigger,/I/would add/a dining table.", "지금은 식탁을 놓을 공간이 부족하다는 뜻이에요.", "I/would add/a dining table/if/the kitchen/were bigger."],
    ["What if you had lots of money?", "내가 부자라면 장학금을 만들 거야.", "I/would start/a scholarship/if/I/were rich.", "지금 부자가 아닌 상황을 가정했어요.", "If/I/were rich,/I/would start/a scholarship."],
  ],
  g13: [
    "지금과 다른 상황을 바랄 때 I wish 뒤에 과거형을 써요.",
    ["층간 소음", "위층 이웃들이 좀 더 조용하면 좋겠어.", "I/wish/my upstairs neighbors/were/quieter.", "여기서 were는 과거 사실이 아니라 현재의 바람을 나타내요."],
    ["What’s in this dish?", "재료를 알면 좋겠는데.", "I/wish/I/knew/the ingredients.", "지금은 몰라서 know의 과거형 knew를 써요."],
  ],
  g14: [
    "두 동작의 주체가 같으면 진행 중인 동작을 현재분사로 시작해 연결할 수 있어요.",
    ["주방에서", "양파를 다지다가 손가락을 베었어.", "Chopping/onions,/I/cut/my finger.", "칼질한 사람과 손을 벤 사람이 모두 나예요.", "I/cut/my finger/chopping/onions."],
    ["What did you find while cleaning?", "서랍을 정리하다가 오래된 엽서를 찾았어.", "Sorting through/my drawers,/I/found/an old postcard.", "sorting through는 물건을 하나씩 살펴 정리하는 동작이에요.", "I/found/an old postcard/sorting through/my drawers."],
  ],
  g15: [
    "어떤 행동을 한 목적은 to 뒤에 동사원형을 붙여 나타내요.",
    ["일출 여행", "우리는 일출을 보려고 일찍 일어났어.", "We/got up early/to/watch/the sunrise.", "해가 뜨는 모습을 보려고 일찍 일어난 거예요.", "To/watch/the sunrise,/we/got up early."],
    ["Why did you slow down?", "표지판을 읽으려고 속도를 줄였어요.", "I/slowed down/to/read/the sign.", "read는 여기서 현재형과 같은 소리로 읽어요.", "To/read/the sign,/I/slowed down."],
  ],
  g16: [
    "활동 하나를 가리키는 동명사구를 주어로 쓰면 단수 동사가 어울려요.",
    ["집중력 관리", "짧게 쉬면 집중력이 좋아져요.", "Taking/short breaks/improves/concentration.", "breaks가 복수여도 주어 전체는 휴식하는 활동이에요."],
    ["How do you save money on food?", "집에서 요리하면 돈이 절약돼.", "Cooking/at home/saves/money.", "요리하는 일이 주어이므로 saves라고 해요."],
  ],
  g17: [
    "서로 다른 두 대상을 비교할 때 비교급 뒤에 than을 붙여요.",
    ["교통편 선택", "지하철이 택시보다 빨라요.", "The subway/is/faster/than/a taxi.", "fast에 -er를 붙여 faster를 만들어요."],
    ["Why did you change the material?", "이 소재가 유리보다 가벼워.", "This material/is/lighter/than/glass.", "무게가 가볍다는 뜻의 light를 비교급으로 바꿨어요."],
  ],
  g18: [
    "비교 범위 안에서 가장 두드러지는 대상을 the와 최상급으로 나타내요.",
    ["산악 코스", "여기가 등산로에서 가장 가파른 구간이에요.", "This/is/the steepest/section/on the trail.", "steep에 -est를 붙여요."],
    ["Which day is busiest for you?", "금요일이 우리한테는 한 주 중 가장 바쁜 날이야.", "Friday/is/our busiest/day/of the week.", "소유격 our가 있어서 최상급 앞에 the를 더하지 않아요."],
  ],
  g19: [
    "구체적인 시각은 at, 요일은 on, 달은 in과 함께 써요.",
    ["수영 강습", "초급 수업은 토요일 정오에 시작해요.", "The beginner class/starts/at noon/on Saturday.", "정오를 나타내는 noon 앞에도 at이 와요.", "The beginner class/starts/on Saturday/at noon.", "On Saturday,/the beginner class/starts/at noon.", "At noon/on Saturday,/the beginner class/starts.", "On Saturday/at noon,/the beginner class/starts."],
    ["When can I apply?", "접수는 3월에 시작합니다.", "Applications/open/in/March.", "월만 지정할 때는 in을 써요."],
  ],
  g20: [
    "조언할 때는 should 뒤에 동사원형을 써요.",
    ["수면 습관", "자기 전에 화면 보는 시간을 줄이는 게 좋겠어.", "You/should/limit/screen time/before bed.", "시간을 제한하라는 조언에 limit를 붙여요.", "Before bed,/you/should/limit/screen time."],
    ["What should I bring to the interview?", "이력서 사본을 가져가세요.", "You/should/bring/a copy/of your résumé.", "bring은 필요한 것을 가져오는 동작이에요."],
  ],
  g21: [
    "지금 진행 중인 동작을 나타낼 때 be동사와 동사의 -ing형을 써요.",
    ["생방송", "기자들이 지금 시장님을 인터뷰하고 있어요.", "Reporters/are/interviewing/the mayor/now.", "기자 여러 명이라 are를 써요.", "Now,/reporters/are/interviewing/the mayor.", "Reporters/are/now/interviewing/the mayor."],
    ["Can you talk?", "나 지금 운전 중이야.", "I/am/driving/right now.", "drive는 끝의 e를 빼고 driving이 돼요.", "Right now,/I/am/driving."],
  ],
  g22: [
    "예정된 일을 말할 때 be going to 뒤에 동사원형을 써요.",
    ["도서관 공지", "도서관에서 열람실을 확장할 예정이에요.", "The library/is going to/expand/the reading room.", "단수인 the library에 is를 맞춰요."],
    ["Any plans for your birthday?", "저녁 식사에 친구들을 초대할 거야.", "I/am going to/invite/my friends/over for dinner.", "집으로 초대할 때 invite someone over라고 해요."],
  ],
  g23: [
    "문장 안에 들어간 질문은 의문사 다음에 주어와 동사를 차례로 놓아요.",
    ["농구 경기", "경기가 몇 시에 끝나는지 아세요?", "Do you know/what time/the game/ends?", "경기가 끝나는 시각을 묻는 what time 뒤에 the game이 와요."],
    ["Can we buy tickets here?", "표를 어디에서 사는지 물어보자.", "Let’s/ask/where/we/can buy tickets.", "조동사 can은 주어 we 뒤에 놓아요."],
  ],
  g24: [
    "무언가가 누군가를 행동하게 한다고 말할 때 make 뒤에 목적어와 동사원형을 붙여요.",
    ["공포 체험", "갑작스러운 소음에 우리가 펄쩍 뛰었어.", "The sudden noise/made/us/jump.", "놀라서 뛴 사람은 us예요."],
    ["What made you try again?", "선생님 말씀이 나를 다시 도전하게 했어.", "My teacher’s words/made/me/try again.", "다시 도전하게 했다는 뜻으로 try 앞에 to를 넣지 않아요."],
  ],
  g25: [
    "너무 심해서 어떤 행동을 하기 어려울 때 too와 형용사 뒤에 to부정사를 붙여요.",
    ["커피 맛보기", "커피가 너무 뜨거워서 못 마시겠어요.", "The coffee/is/too hot/to drink.", "drink의 대상은 앞의 커피예요."],
    ["Can we fly a kite?", "바람이 너무 약해서 연이 안 떠.", "The wind/is/too light/to lift the kite.", "연을 들어 올리기에는 바람이 부족하다는 뜻이에요."],
  ],
  g26: [
    "although 뒤에는 예상과 다른 결과의 배경이 되는 절을 붙여요.",
    ["새 식당", "서비스가 느렸지만 음식은 훌륭했어.", "Although/service was slow,/the food/was excellent.", "slow는 서비스가 느리다는 뜻이에요.", "The food/was excellent/although/service was slow."],
    ["Did you get the scholarship?", "열심히 공부했지만 장학금을 받지 못했어.", "I/didn’t get/the scholarship/although/I studied hard.", "두 절을 이을 때 but을 더 넣지 않아요.", "Although/I studied hard,/I/didn’t get/the scholarship."],
  ],
  g27: [
    "이미 계획한 일을 be going to와 동사원형으로 나타내요.",
    ["창업 준비", "누나가 빵집을 열려고 해요.", "My sister/is going to/open/a bakery.", "open은 여기서 가게를 연다는 동사예요."],
    ["What will you do with your savings?", "중고차를 살 계획이야.", "I/am going to/buy/a used car.", "used car는 누군가 탔던 자동차예요."],
  ],
  g28: [
    "기대했던 일이 벌써 끝났을 때 현재완료에 already를 더해요.",
    ["여행 준비", "이미 숙소를 예약했어.", "I/have/already/booked/a room.", "already를 have와 booked 사이에 놓을 수 있어요.", "I/have/booked/a room/already."],
    ["Should I feed the dog?", "아빠가 벌써 밥을 주셨어.", "Dad/has/already/fed/the dog.", "feed의 과거분사는 fed예요.", "Dad/has/fed/the dog/already."],
  ],
  g29: [
    "지금까지 계속해 온 동작은 have나 has 뒤에 been과 동사의 -ing형을 붙여요.",
    ["공사 소음", "아침 7시부터 인부들이 구멍을 뚫고 있어요.", "Workers/have been/drilling/since seven this morning.", "시작 시각은 since로 이어 줘요.", "Since seven this morning,/workers/have been/drilling."],
    ["Why are you out of breath?", "한 시간째 자전거를 타고 있어.", "I/have been/cycling/for an hour.", "타고 있던 활동이 지금 상태에 영향을 줬어요.", "For an hour,/I/have been/cycling."],
  ],
  g30: [
    "과거의 한 시점보다 앞서 끝난 일은 had와 과거분사로 나타낼 수 있어요.",
    ["콘서트 예매", "로그인했을 때 표는 이미 다 팔린 뒤였어.", "The tickets/had sold out/when/I logged in.", "표가 팔린 일이 로그인보다 먼저예요.", "When/I logged in,/the tickets/had sold out."],
    ["Did you catch the bus?", "정류장에 도착했을 때 버스는 이미 떠났어.", "When/I reached the stop,/the bus/had left.", "left는 leave의 과거분사예요.", "The bus/had left/when/I reached the stop."],
  ],
  g31: [
    "상대에게 정중하게 부탁할 때 Would you 뒤에 동사원형을 붙여요.",
    ["사진 촬영", "우리 사진 좀 찍어 주시겠어요?", "Would/you/take/a photo of us?", "사진을 찍다는 take a photo예요."],
    ["How can I help?", "이 상자를 들어 주시겠어요?", "Would/you/lift/this box?", "lift는 물건을 들어 올린다는 말이에요."],
  ],
  g32: [
    "과거에 갖고 있던 능력은 could와 동사원형으로 표현해요.",
    ["음악 수업", "여섯 살 때 악보를 읽을 줄 알았어.", "I/could/read music/at six.", "read music은 악보를 읽는다는 뜻이에요.", "At six,/I/could/read music."],
    ["How fast could you run?", "예전에는 1마일을 6분에 달릴 수 있었어.", "I/could/run a mile/in six minutes.", "걸린 시간은 in 뒤에 붙여요."],
  ],
  g33: [
    "상황이나 규칙 때문에 해야 할 일은 have to와 동사원형으로 말해요.",
    ["도서관 반납", "오늘 이 책들을 반납해야 해.", "I/have to/return/these books/today.", "반납할 대상은 return 뒤에 와요.", "Today,/I/have to/return/these books."],
    ["Why do I need my ID?", "모든 방문객은 입구에서 신분증을 보여 줘야 해요.", "All visitors/have to/show ID/at the entrance.", "규정에 따라 필요한 행동을 나타내요.", "At the entrance,/all visitors/have to/show ID."],
  ],
  g34: [
    "지난 행동에 대한 후회나 아쉬움은 should have와 과거분사로 표현해요.",
    ["캠핑 실수", "여분의 배터리를 챙겼어야 했어.", "We/should have/packed/spare batteries.", "짐을 챙긴다는 pack의 과거분사는 packed예요."],
    ["Did you lose the file?", "사본을 저장했어야 했어.", "I/should have/saved/a copy.", "미리 저장하지 못한 일에 대한 후회예요."],
  ],
  g35: [
    "과거에 있었을지도 모르는 일을 말할 때 may have와 과거분사를 써요.",
    ["주차장 찾기", "다른 층에 주차했을지도 몰라.", "We/may have/parked/on another floor.", "건물 층을 나타낼 때 on을 써요."],
    ["Why did she miss the meeting?", "그녀가 날짜를 잊었을지도 몰라.", "She/may have/forgotten/the date.", "forget의 과거분사는 forgotten이에요."],
  ],
  g36: [
    "예전에 반복했거나 지금은 달라진 일을 말할 때 used to와 동사원형을 써요.",
    ["어린 시절", "우리는 방과 후에 공원에서 놀곤 했어.", "We/used to/play in the park/after school.", "반복하던 놀이를 play로 나타냈어요.", "After school,/we/used to/play in the park."],
    ["What used to be here?", "여기 영화관이 있었어.", "There/used to/be/a cinema here.", "예전에는 존재했다는 뜻으로 be를 붙여요."],
  ],
  g37: [
    "현재 진행 중인 일은 주어에 맞는 be동사와 동사의 -ing형으로 말해요.",
    ["이삿날", "이웃들이 가구 옮기는 걸 돕고 있어.", "Our neighbors/are/helping/us move furniture.", "도와주는 사람이 여러 명이어서 are를 써요."],
    ["Is the cake ready?", "엄마가 장식하고 계셔.", "Mom/is/decorating/it.", "decorate의 마지막 e를 빼고 -ing를 붙여요."],
  ],
  g38: [
    "앞으로 특정 시점에 하고 있을 일을 will be와 동사의 -ing형으로 나타내요.",
    ["장거리 비행", "내일 이맘때 우리는 태평양 위를 날고 있을 거야.", "This time tomorrow,/we/will be/flying over/the Pacific.", "비행 중인 모습을 flying으로 그려요.", "We/will be/flying over/the Pacific/this time tomorrow."],
    ["Can I call you at eight?", "8시에는 수업을 하고 있을 거야.", "I/will be/teaching/at eight.", "전화하려는 시각에 진행 중일 활동이에요.", "At eight,/I/will be/teaching."],
  ],
  g39: [
    "과거부터 지금까지 이어진 상태의 길이는 현재완료와 for로 말해요.",
    ["가게 단골", "저는 7년째 이곳 단골이에요.", "I/have been/a regular here/for seven years.", "단골손님은 a regular예요.", "For seven years,/I/have been/a regular here."],
    ["When did you get that laptop?", "이 노트북을 산 지 4년 됐어.", "I/have owned/this laptop/for four years.", "소유 기간을 own의 현재완료로 나타냈어요.", "For four years,/I/have owned/this laptop."],
  ],
  g40: [
    "지금까지의 경험을 물을 때 Have you ever 뒤에 과거분사를 붙여요.",
    ["스포츠 체험", "암벽 등반을 해 본 적 있어?", "Have/you/ever/tried rock climbing?", "처음 도전해 보는 활동에는 try를 써요."],
    ["Any ideas for a trip?", "북극광을 본 적 있어?", "Have/you/ever/seen the northern lights?", "see의 과거분사는 seen이에요."],
  ],
  g41: [
    "이미 끝난 특정 시점을 말할 때 단순과거를 써요.",
    ["가계부 작성", "지난달에 자전거를 팔았어요.", "I/sold/my bike/last month.", "sell은 과거형이 sold예요.", "Last month,/I/sold/my bike."],
    ["When did you graduate?", "2021년에 졸업했어요.", "I/graduated/in/2021.", "연도를 말할 때는 in을 붙여요.", "In/2021,/I/graduated."],
  ],
  g42: [
    "어려움 속에서도 해낸 일을 be able to의 과거형으로 나타낼 수 있어요.",
    ["컴퓨터 복구", "삭제된 사진들을 복구할 수 있었어요.", "We/were able to/recover/the deleted photos.", "복구에 성공한 결과를 말해요."],
    ["What about the locked door?", "열쇠 없이도 문을 열 수 있었어.", "I/was able to/open the door/without a key.", "without은 무엇이 없는 상태를 나타내요."],
  ],
  g43: [
    "과거에 그랬을 리 없다고 강하게 판단할 때 cannot have와 과거분사를 써요.",
    ["봉투가 아직 봉해진 편지", "톰이 편지를 읽었을 리 없어.", "Tom/cannot have/read/the letter.", "봉투가 그대로라는 근거로 단정하는 말이에요."],
    ["I heard Yuna is here.", "유나가 벌써 도착했을 리 없어.", "Yuna/cannot have/arrived/already.", "도착했다는 말을 믿기 어려워하는 상황이에요.", "Yuna/cannot have/already/arrived."],
  ],
  g44: [
    "어떤 일을 할 필요가 없을 때 don’t have to 뒤에 동사원형을 붙여요.",
    ["자유 복장", "넥타이를 맬 필요는 없어요.", "You/don’t have to/wear/a tie.", "착용을 금지한다는 뜻은 아니에요."],
    ["Do I need to pay now?", "오늘 결제하실 필요는 없어요.", "You/don’t have to/pay/today.", "나중에 결제해도 된다는 안내예요.", "Today,/you/don’t have to/pay."],
  ],
  g45: [
    "미래의 기준 시점까지 끝날 일은 will have와 과거분사로 표현해요.",
    ["점심 준비", "정오까지는 손님들이 도착해 있을 거예요.", "The guests/will have/arrived/by noon.", "by noon은 정오까지라는 뜻이에요.", "By noon,/the guests/will have/arrived."],
    ["Will you still be working when I get back?", "네가 돌아올 때쯤이면 나는 퇴근했을 거야.", "By the time/you return,/I/will have/left work.", "미래의 시점을 정하는 절은 현재형 return을 써요.", "I/will have/left work/by the time/you return."],
  ],
  g46: [
    "방금 끝난 일은 현재완료에서 have나 has 다음에 just를 넣어 말해요.",
    ["진료 대기", "의사 선생님이 방금 저를 부르셨어요.", "The doctor/has just/called/my name.", "주어가 의사 한 명이라 has를 써요."],
    ["Did you miss the bus?", "방금 막 탔어.", "I/have just/gotten/on the bus.", "미국식 영어에서는 get의 과거분사로 gotten을 써요."],
  ],
  g47: [
    "시각에는 at, 요일이 붙은 시간대에는 on을 써요.",
    ["식당 예약", "금요일 저녁 7시에 만나요.", "Let’s/meet/at seven/on Friday evening.", "evening 앞에 요일이 붙으면 on Friday evening이에요.", "Let’s/meet/on Friday evening/at seven.", "on Friday evening/let’s/meet/at seven.", "at seven/on Friday evening/let’s/meet.", "on Friday evening/at seven/let’s/meet."],
    ["When is the ceremony?", "화요일 오후 두 시에 시작해요.", "It/starts/at two/on Tuesday afternoon.", "at two가 시작 시각이에요.", "It/starts/on Tuesday afternoon/at two.", "on Tuesday afternoon/it/starts/at two.", "at two/on Tuesday afternoon/it/starts.", "on Tuesday afternoon/at two/it/starts."],
  ],
  g48: [
    "표면 위에 놓여 있거나 붙어 있는 위치는 on으로 표현해요.",
    ["전시 안내", "벽에 그림이 한 점 있어요.", "A painting/is/on/the wall.", "벽에 붙어 있는 경우도 on을 써요."],
    ["Where did you leave the keys?", "부엌 조리대 위에 뒀어.", "I/left the keys/on/the kitchen counter.", "평평한 면 위에 놓인 열쇠를 떠올려요."],
  ],
  g49: [
    "전치사 뒤에 활동을 붙일 때는 동명사로 나타낼 수 있어요.",
    ["동아리 모집", "별을 관찰하는 데 관심이 있어요.", "I/am interested in/observing/the stars.", "interested in 다음에 observing이 와요."],
    ["What’s Minsu good at?", "퍼즐을 잘 풀어.", "He/is good at/solving/puzzles.", "good at 다음에 활동을 나타내는 solving을 써요."],
  ],
  g50: [
    "despite 뒤에는 명사구를, although 뒤에는 주어와 동사가 있는 절을 붙여요.",
    ["악천후 운항", "강풍에도 불구하고 비행기는 착륙했어요.", "The plane/landed/despite/the strong winds.", "강풍을 가리키는 the strong winds는 명사구예요.", "Despite/the strong winds,/the plane/landed."],
    ["Were you nervous on your first day?", "긴장했지만 발표를 무사히 마쳤어요.", "Although/I was nervous,/I/finished my presentation/successfully.", "I was nervous에는 주어와 동사가 모두 있어요.", "I/finished my presentation/successfully/although/I was nervous.", "Although/I was nervous,/I/successfully/finished my presentation."],
  ],
  g51: [
    "이유를 나타내는 명사구는 because of 뒤에 붙여요.",
    ["항공편 지연", "안개 때문에 출발이 늦어졌어요.", "Our departure/was delayed/because of/the fog.", "날씨를 뜻하는 fog를 명사로 썼어요.", "Because of/the fog,/our departure/was delayed."],
    ["Why did you move?", "소음 때문에 이사했어요.", "I/moved/because of/the noise.", "소음은 noise 한 단어로 나타낼 수 있어요.", "Because of/the noise,/I/moved."],
  ],
  g52: [
    "목적을 말할 때 so that 뒤에 주어와 동사가 있는 절을 연결해요.",
    ["어린이 공연", "아이들이 볼 수 있도록 앞줄을 비워 뒀어요.", "We/left the front row empty/so that/the children/could see.", "볼 수 있어야 하는 사람은 아이들이에요.", "So that/the children/could see,/we/left the front row empty."],
    ["Why did you whisper?", "아기가 깨지 않도록 속삭였어요.", "I/whispered/so that/the baby/wouldn’t wake up.", "방지하려는 일에는 부정형 wouldn’t를 썼어요.", "So that/the baby/wouldn’t wake up,/I/whispered."],
  ],
  g53: [
    "행동의 목적을 분명하게 밝힐 때 in order to 뒤에 동사원형이 와요.",
    ["장학금 준비", "등록금을 마련하려고 아르바이트를 해요.", "I/work part-time/in order to/pay/for tuition.", "학비를 내는 것이 일하는 목적이에요.", "In order to/pay/for tuition,/I/work part-time."],
    ["Why did you leave early?", "혼잡한 시간을 피하려고 일찍 나왔어요.", "I/left early/in order to/avoid/rush hour.", "교통이 붐비는 시간은 rush hour예요.", "In order to/avoid/rush hour,/I/left early."],
  ],
  g54: [
    "unless는 예외가 되는 조건을 나타내며 ‘~하지 않는 한’으로 옮길 수 있어요.",
    ["도서 대출", "회원증이 없으면 책을 빌릴 수 없어요.", "You/can’t borrow books/unless/you have/a library card.", "unless 뒤에는 회원증이 있다는 긍정문이 와요.", "Unless/you have/a library card,/you/can’t borrow books."],
    ["Are we still going hiking?", "눈이 오지 않는 한 갈 거예요.", "We/will go/unless/it snows.", "조건절에서는 미래 날씨도 snows라고 해요.", "Unless/it snows,/we/will go."],
  ],
  g55: [
    "일이 일어난 동안을 나타낼 때 during 뒤에는 명사를, while 뒤에는 절을 쓸 수 있어요.",
    ["공연 예절", "공연 중에는 사진을 찍지 마세요.", "Please/don’t take photos/during/the performance.", "the performance는 행사 이름을 나타내는 명사구예요.", "During/the performance,/please/don’t take photos.", "Don’t take photos/during/the performance,/please."],
    ["When did the power go out?", "제가 샤워하는 동안 정전됐어요.", "The power/went out/while/I was showering.", "진행 중이던 일을 과거진행으로 말해요.", "While/I was showering,/the power/went out."],
  ],
  g56: [
    "by는 일을 끝낼 기한을, until은 상태가 이어지는 마지막 시점을 말해요.",
    ["신청 마감", "정오까지 양식을 제출하세요.", "Submit/the form/by/noon.", "서류 제출이 끝나야 할 기한이에요."],
    ["How late are you open?", "밤 10시까지 영업해요.", "We/stay open/until/ten at night.", "문이 열린 상태가 10시까지 이어져요."],
  ],
  g57: [
    "둘 사이의 위치에는 between을, 무리 속에 섞여 있는 상황에는 among을 써요.",
    ["골목길 찾기", "약국은 은행과 빵집 사이에 있어요.", "The pharmacy/is/between/the bank/and the bakery.", "두 건물을 and로 이어요."],
    ["Where did you find my ring?", "조약돌들 틈에서 찾았어요.", "I/found it/among/the pebbles.", "개별 돌의 위치를 하나씩 구분하지 않아요."],
  ],
  g58: [
    "서로 대조되는 두 내용을 but으로 연결할 수 있어요.",
    ["상품 평가", "카메라는 작지만 사진은 아주 잘 나와요.", "The camera/is small,/but/it takes great photos.", "작다는 점과 사진 품질을 대비해요."],
    ["Did you enjoy the play?", "연기는 좋았지만 결말은 실망스러웠어요.", "The acting/was good,/but/the ending/was disappointing.", "결말이 실망을 줘서 disappointing을 써요."],
  ],
  g59: [
    "예상과 어긋나는 두 사실의 대비를 강조할 때 even though를 써요.",
    ["운동 경기", "발목이 아팠는데도 경기를 끝까지 뛰었어.", "I/finished the game/even though/my ankle hurt.", "과거에 아팠다는 뜻의 hurt도 철자가 같아요.", "Even though/my ankle hurt,/I/finished the game."],
    ["Did the alarm wake you?", "알람이 울렸는데도 계속 잤어.", "Even though/the alarm rang,/I/kept sleeping.", "ring의 과거형은 rang이에요.", "I/kept sleeping/even though/the alarm rang."],
  ],
  g60: [
    "뒤따르는 일이 즉시 일어남을 나타낼 때 as soon as를 써요.",
    ["배송 알림", "상품을 보내는 즉시 이메일을 드릴게요.", "We/will email you/as soon as/we ship/the item.", "미래를 말하지만 시간을 정하는 절에는 ship을 써요.", "As soon as/we ship/the item,/we/will email you."],
    ["When did you recognize her?", "그녀가 말하자마자 알아봤어요.", "I/recognized her/as soon as/she spoke.", "두 일이 이미 지나서 둘 다 과거형이에요.", "As soon as/she spoke,/I/recognized her."],
  ],
  g61: [
    "과거에 어떤 동작을 얼마나 오래 했는지는 for와 기간을 붙여 나타내요.",
    ["고장 수리", "기술자들이 세 시간 동안 작업했어요.", "The technicians/worked/for/three hours.", "작업한 길이를 three hours로 나타내요.", "The technicians/worked/three hours.", "For/three hours,/the technicians/worked."],
    ["How long did you stay abroad?", "해외에서 8개월간 지냈어요.", "I/stayed abroad/for/eight months.", "abroad 앞에 in을 붙이지 않아요.", "I/stayed abroad/eight months.", "For/eight months,/I/stayed abroad."],
  ],
  g62: [
    "걸어서 이동했다는 뜻은 on foot으로 표현해요.",
    ["자동차 없는 휴가", "우리는 구시가지를 걸어서 둘러봤어요.", "We/explored/the old town/on foot.", "explore는 곳곳을 살펴보는 동작이에요.", "On foot,/we/explored/the old town."],
    ["Can we walk to the beach?", "해변까지 걸어서 5분이에요.", "The beach/is/five minutes away/on foot.", "거리를 이동 시간으로 말했어요.", "On foot,/the beach/is/five minutes away."],
  ],
  g63: [
    "일상적으로 밤에는 at night, 아침에는 in the morning이라고 해요.",
    ["동물 관찰", "박쥐는 밤에 사냥해요.", "Bats/hunt/at/night.", "일반적인 습성을 현재형으로 나타냈어요.", "At/night,/bats/hunt."],
    ["When do you take your vitamins?", "아침에 먹어요.", "I/take them/in/the morning.", "앞에서 말한 비타민을 them으로 받아요.", "In/the morning,/I/take them."],
  ],
  g64: [
    "둘 다 해당하지 않는다는 뜻은 neither로 시작해 nor로 이어 말해요.",
    ["알레르기 안내", "이 수프에는 우유도 달걀도 안 들어가요.", "This soup/contains/neither/milk/nor eggs.", "두 재료를 명사 형태로 나란히 놓아요."],
    ["Who got a ticket?", "엄마도 아빠도 표를 못 구하셨어.", "Neither/my mom/nor my dad/got a ticket.", "neither가 이미 부정이어서 didn’t를 덧붙이지 않아요."],
  ],
  g65: [
    "who로 시작하는 절을 사람을 가리키는 명사 바로 뒤에 붙여요.",
    ["행사 도우미", "안내 데스크에서 일하는 분께 물어보세요.", "Ask/the person/who/works/at the front desk.", "일하는 사람을 나타내는 person을 꾸며요."],
    ["Which player scored?", "빨간색 옷을 입고 있는 선수가 득점했어요.", "The player/who/is wearing red/scored.", "누가 득점했는지 옷 색으로 알려 줘요."],
  ],
  g66: [
    "사물을 꾸미는 절에서 선행사가 주어 역할을 할 때 which를 쓸 수 있어요.",
    ["재활용 가게", "물을 절약해 주는 기기를 찾았어요.", "I/found/a device/which/saves water.", "기기 한 대를 가리켜 saves를 써요."],
    ["What did you install?", "지출을 기록해 주는 앱을 설치했어요.", "I/installed/an app/which/tracks my spending.", "어떤 앱인지 기능으로 설명해요."],
  ],
  g67: [
    "사람과 그 사람에게 속한 대상을 연결할 때 whose 뒤에 명사를 붙여요.",
    ["미술 강연", "작품이 전시된 화가를 만났어요.", "I/met/the painter/whose/work was on display.", "work는 화가의 작품을 가리켜요."],
    ["Who needs a new key?", "방 열쇠를 잃어버린 손님에게 하나 필요해요.", "The guest/whose/room key/is missing/needs one.", "one은 새 열쇠 한 개를 대신해요."],
  ],
  g68: [
    "어떤 일이 일어난 장소를 꾸밀 때 장소 명사 뒤에 where를 써요.",
    ["고향 방문", "우리가 처음 만났던 카페가 없어졌어.", "The café/where/we first met/has closed.", "서로 만났던 장소가 카페예요."],
    ["Which school is that?", "저곳이 우리 아버지가 가르치셨던 학교야.", "That/is/the school/where/my father taught.", "가르쳤다는 teach의 과거형은 taught예요."],
  ],
  g69: [
    "앞에서 말한 사실 전체를 받아 부연할 때 쉼표 뒤에 which를 써요.",
    ["경기 결과", "경기가 취소돼서 팬들이 실망했어요.", "The game/was canceled,/which/disappointed/the fans.", "팬들을 실망시킨 것은 경기 취소 자체예요."],
    ["How did the meeting go?", "회의가 일찍 끝나서 시간이 좀 생겼어요.", "The meeting/ended early,/which/gave me/extra time.", "일찍 끝났다는 사실을 which로 받아요."],
  ],
  g70: [
    "간접의문문의 의문사 뒤에는 주어와 동사 순서로 이어 가요.",
    ["택배 추적", "소포가 왜 늦는지 궁금해요.", "I/wonder/why/the package/is late.", "is를 package 뒤에 놓아요."],
    ["Did Mia explain it?", "이 기계가 어떻게 작동하는지 보여 줬어요.", "She/showed us/how/this machine/works.", "works 앞에 기계가 주어로 와요."],
  ],
  g71: [
    "문장 안에서 무엇을 묻는지 나타내려면 what 뒤에 주어와 동사를 붙여요.",
    ["장보기 부탁", "우리가 뭘 사야 하는지 적어 줘.", "Write down/what/we/need to buy.", "적어야 할 내용이 what 뒤에 이어져요."],
    ["Why are they laughing?", "그 사람들이 무슨 말을 했는지 못 들었어.", "I/didn’t hear/what/they said.", "말한 주체 they가 said보다 앞에 와요."],
  ],
  g72: [
    "의문사에 to와 동사원형을 붙이면 무엇을 어떻게 해야 할지 짧게 표현할 수 있어요.",
    ["설명서 읽기", "이걸 조립하는 법을 알아냈어.", "I/figured out/how/to assemble/this.", "how to는 방법을 나타내요."],
    ["Have you packed yet?", "뭘 챙겨야 할지 모르겠어.", "I/don’t know/what/to pack.", "무엇을 챙길지에 해당하는 부분이 what to pack이에요."],
  ],
  g73: [
    "어떤 일로 누군가의 상태가 바뀌면 make 뒤에 목적어와 형용사를 붙여요.",
    ["무대 공포", "밝은 조명 때문에 긴장했어.", "The bright lights/made/me/nervous.", "긴장을 느낀 사람은 me예요."],
    ["How was your first day?", "팀원들 덕분에 편안했어요.", "My teammates/made/me/comfortable.", "comfortable은 편해진 상태를 나타내요."],
  ],
  g74: [
    "허락을 나타내는 let은 목적어 뒤에 동사원형을 받아요.",
    ["반려견 돌보기", "강아지가 밖에 나가게 해 줘.", "Let/the dog/go/outside.", "밖에 나가는 주체는 the dog예요."],
    ["Can you stay longer?", "부모님이 더 있어도 된다고 하셨어.", "My parents/let/me/stay longer.", "let의 과거형은 현재형과 철자가 같아요."],
  ],
  g75: [
    "hear 뒤에 들은 대상과 동작을 붙여요. 진행 중인 소리는 -ing형으로 나타낼 수 있어요.",
    ["새벽 기상", "밖에서 새들이 지저귀는 소리를 들었어요.", "I/heard/birds/singing/outside.", "듣는 동안 노랫소리가 계속됐어요."],
    ["What woke you up?", "문이 쾅 닫히는 소리를 들었어.", "I/heard/the door/slam.", "한순간에 일어난 동작을 원형 slam으로 붙여요."],
  ],
  g76: [
    "명사 뒤에서 어떤 일을 할 대상인지 알려 줄 때 to부정사를 쓸 수 있어요.",
    ["이사 준비", "싸야 할 상자가 세 개 남았어.", "I/have/three boxes/to pack.", "짐을 쌀 대상은 boxes예요."],
    ["Can you come outside?", "마쳐야 할 숙제가 있어.", "I/have/some homework/to finish.", "homework 뒤에서 할 일을 덧붙여요."],
  ],
  g77: [
    "동작 자체를 주어로 삼을 때 동명사구를 쓸 수 있어요.",
    ["외국 생활", "새 친구를 사귀려면 시간이 걸려요.", "Making/new friends/takes/time.", "friends의 수에 관계없이 한 활동이므로 takes를 써요."],
    ["Why do you keep a journal?", "감정을 글로 쓰는 게 도움이 돼.", "Writing down/my feelings/helps/me.", "글로 적는 활동 전체가 주어예요."],
  ],
  g78: [
    "한쪽의 변화에 따라 다른 쪽도 달라지면 두 비교급 앞에 각각 the를 붙여요.",
    ["악기 연습", "연습할수록 실력이 좋아져요.", "The more/you practice,/the better/you get.", "향상된다는 뜻으로 get better를 써요."],
    ["Should we leave now?", "일찍 떠날수록 교통 체증이 덜할 거야.", "The earlier/we leave,/the less traffic/we’ll face.", "traffic의 양을 줄여 말할 때 less를 써요."],
  ],
  g79: [
    "두 대상의 정도가 같으면 as 사이에 형용사나 부사의 원형을 넣어요.",
    ["가격 비교", "배송비가 책값만큼 비싸요.", "Shipping/is/as expensive/as/the book.", "비교급인 more expensive를 넣지 않아요."],
    ["Can your dog keep up?", "우리 개는 나만큼 빨리 달려.", "My dog/runs/as fast/as/I do.", "do는 앞의 run을 대신해요."],
  ],
  g80: [
    "한 범위에서 가장 두드러진 대상은 최상급으로 말하고 범위 앞에 in을 붙일 수 있어요.",
    ["박물관 관람", "이것이 소장품 중 가장 오래된 시계예요.", "This/is/the oldest clock/in/the collection.", "old의 최상급은 oldest예요."],
    ["Where should we eat?", "동네에서 가장 인기 있는 식당으로 가자.", "Let’s/go to/the most popular restaurant/in/the neighborhood.", "popular의 최상급에는 most를 써요."],
  ],
  g81: [
    "부정의 뜻을 강조해 Never를 맨 앞에 두면 조동사가 주어보다 앞에 와요.",
    ["경치 감탄", "이렇게 맑은 물은 처음 봐요.", "Never/have I/seen/such clear water.", "have를 I보다 먼저 말해 본 적 없음을 강조해요."],
    ["Did the crowd cheer?", "그렇게 큰 환호성은 처음 들었어요.", "Never/have I/heard/such a loud cheer.", "heard는 hear의 과거분사예요."],
  ],
  g82: [
    "이유를 나타내는 분사구문은 주절의 주어가 그 상태에 있을 때 쓸 수 있어요.",
    ["초행길", "길을 몰라서 지도를 확인했어요.", "Not knowing/the way,/I/checked/the map.", "몰랐다는 부정은 knowing 앞에 not을 붙여요.", "I/checked/the map,/not knowing/the way."],
    ["Why did Leo sit down?", "레오는 어지러워서 의자를 찾아 앉았어요.", "Feeling dizzy,/Leo/found a chair/and sat down.", "어지러웠던 주체와 앉은 주체가 모두 Leo예요.", "Leo/found a chair/and sat down,/feeling dizzy."],
  ],
  g83: [
    "조언을 나타내는 should의 바로 뒤에는 동사원형이 와요.",
    ["개인 정보 보호", "비밀번호를 바꾸는 게 좋겠어요.", "You/should/change/your password.", "change 앞에 to를 더하지 않아요."],
    ["What should I do before the trip?", "여행자 보험에 드는 게 좋겠어.", "You/should/get/travel insurance.", "여행자 보험에 가입하는 행동을 get으로 표현해요."],
  ],
  g84: [
    "다른 문장 안에 들어가는 질문은 의문사 뒤에 주어를 먼저 써요.",
    ["환전 문의", "가장 가까운 환전소가 어디인지 알려 주실래요?", "Could you tell me/where/the nearest exchange office/is?", "is를 건물 이름 뒤에 놓아요."],
    ["What did they ask?", "우리가 왜 떠나는지 물었어.", "They/asked/why/we were leaving.", "질문이 들어간 절의 주어는 we예요."],
  ],
  g85: [
    "과거에 일어난 일을 대상 중심으로 말할 때 was나 were 뒤에 과거분사를 붙여요.",
    ["행사 기록", "초대장은 손으로 썼어요.", "The invitations/were/written/by hand.", "write의 과거분사는 written이에요."],
    ["What happened to your bike?", "어젯밤에 도난당했어요.", "It/was/stolen/last night.", "누가 훔쳤는지 몰라도 도난 사실은 설명할 수 있어요.", "Last night,/it/was/stolen."],
  ],
  g86: [
    "얼마 동안 지금 상태가 이어졌는지 현재완료와 for로 말해요.",
    ["영업 공지", "수영장은 두 달째 문을 닫은 상태예요.", "The pool/has been/closed/for two months.", "닫힌 상태가 계속돼서 has been closed예요.", "For two months,/the pool/has been/closed."],
    ["Do you still play together?", "저희는 1년째 같은 팀이에요.", "We/have been/on the same team/for a year.", "같은 팀에 속한 상태를 나타내요.", "For a year,/we/have been/on the same team."],
  ],
  g87: [
    "사실을 인정하면서 다른 결과를 말하려면 although로 두 절을 이어요.",
    ["발표 결과", "초보자였지만 대회에서 우승했어.", "Although/I was a beginner,/I/won/the contest.", "대회에서 우승했다는 동사는 won이에요.", "I/won/the contest/although/I was a beginner."],
    ["Was the concert crowded?", "입장료가 무료였는데도 온 사람이 별로 없었어요.", "Few people/came/although/admission was free.", "few는 기대보다 적다는 느낌이에요.", "Although/admission was free,/few people/came."],
  ],
  g88: [
    "give 뒤에 받는 사람을 먼저 쓰면 그다음에 주는 것을 놓아요.",
    ["진료 후", "의사 선생님이 저한테 조언을 좀 해 주셨어요.", "The doctor/gave/me/some advice.", "advice는 여기서 셀 수 없어서 some을 써요."],
    ["Did you find a seat?", "승객 한 명이 내게 자리를 양보했어.", "A passenger/gave/me/her seat.", "자리를 받은 사람은 me예요."],
  ],
  g89: [
    "주어가 3인칭 단수인 현재 문장에서는 일반동사에 -s나 -es를 붙여요.",
    ["버스 노선", "이 버스는 시청 앞에 정차해요.", "This bus/stops/in front of/city hall.", "this bus는 버스 한 대를 가리켜요."],
    ["Who does the dishes?", "남동생이 설거지를 해요.", "My younger brother/washes/the dishes.", "wash는 끝이 sh라서 -es를 붙여요."],
  ],
  g90: [
    "news는 보통 단수 명사로 쓰고 동사의 시제는 말하는 시점에 맞춰요.",
    ["라디오 편성", "뉴스가 6시에 시작해요.", "The news/starts/at/six.", "현재형이므로 starts로 수를 맞춰요."],
    ["How did you hear about it?", "그 소식이 금방 퍼졌어.", "The news/spread/quickly.", "spread는 과거형의 철자도 같아요."],
  ],
  g91: [
    "information은 낱개를 셀 때도 자체에 복수형 어미를 붙이지 않아요.",
    ["시설 안내", "이 웹사이트에 유용한 정보가 있어요.", "This website/provides/useful/information.", "유용한 정보 앞에 a를 따로 붙이지 않아요."],
    ["Is that everything?", "정보 한 가지가 빠졌어요.", "One piece/of information/is/missing.", "한 가지는 one piece of로 나타내요."],
  ],
  g92: [
    "시간을 어디에 썼는지 말하려면 spend 뒤에 시간과 동명사를 붙여요.",
    ["입학 준비", "장학금을 찾는 데 이틀을 썼어요.", "I/spent/two days/looking for/scholarships.", "spend의 과거형은 spent예요."],
    ["What do you do on the train?", "통근 시간에 팟캐스트를 들어요.", "I/spend/my commute/listening to/podcasts.", "통근하는 시간은 my commute로 나타냈어요."],
  ],
  g93: [
    "look forward to에서 to는 전치사라서 다음에 활동을 말할 때 동명사를 써요.",
    ["가족 방문", "조카를 다시 볼 날이 기다려져요.", "I/look forward to/seeing/my nephew again.", "see를 seeing으로 바꿔요."],
    ["Are you excited about your new job?", "새 팀과 함께 일할 게 기대돼요.", "I/am looking forward to/working/with my new team.", "지금의 기대감은 진행형으로도 말해요."],
  ],
  g94: [
    "be used to 뒤에 동명사를 붙이면 어떤 활동에 익숙하다는 뜻이에요.",
    ["원격 수업", "아이들은 온라인으로 배우는 데 익숙해요.", "The children/are used to/learning/online.", "children이 복수라서 are를 써요."],
    ["Can you handle the night shift?", "야간에 일하는 데 익숙해요.", "I/am used to/working/at night.", "지금 익숙한 상태를 나타내려면 am이 있어야 해요."],
  ],
  g95: [
    "too 뒤의 정도 때문에 하기 어려운 일은 to부정사로 나타내요.",
    ["소음 문제", "여기는 너무 시끄러워서 집중할 수 없어.", "It/is/too noisy here/to concentrate.", "소음 때문에 집중하기 어렵다는 뜻이에요."],
    ["Does this jacket fit?", "너무 꽉 껴서 재킷 단추가 안 잠겨요.", "The jacket/is/too tight/to button up.", "button up은 옷의 단추를 채운다는 뜻이에요."],
  ],
  g96: [
    "정도가 충분하다는 뜻의 enough는 형용사나 부사 뒤에 놓아요.",
    ["입장 기준", "그 아이는 롤러코스터를 탈 만큼 키가 커요.", "She/is/tall enough/to ride/the roller coaster.", "tall을 먼저 쓰고 enough를 붙여요."],
    ["Can the kids hear us?", "모두 들을 만큼 크게 말해 주세요.", "Please/speak/loudly enough/for everyone/to hear.", "말하는 방식은 부사 loudly로 나타내요."],
  ],
  g97: [
    "everyone은 여러 사람을 뜻하지만 동사 형태는 단수에 맞춰요.",
    ["입장권 검사", "다들 표가 있어요.", "Everyone/has/a ticket.", "현재형 have 대신 has를 써요."],
    ["Is anyone missing?", "모두 도착했어요.", "Everyone/has/arrived.", "완료를 나타내는 조동사도 has를 써요."],
  ],
  g98: [
    "셀 수 없는 것의 양이 조금 있다고 말할 때 a little을 붙여요.",
    ["요리 지시", "소금을 조금 넣으세요.", "Add/a little/salt.", "여기서 salt는 양으로 말하는 재료예요."],
    ["Do we have to leave now?", "아직 시간이 조금 남았어요.", "We/still have/a little/time left.", "time은 이 문장에서 남은 시간의 양을 뜻해요."],
  ],
  g99: [
    "비교급 자체에 더하다는 뜻이 담겨 있으면 more를 한 번 더 붙이지 않아요.",
    ["길 찾기", "이 길은 터널을 지나는 길보다 짧아요.", "This route/is/shorter/than/the tunnel route.", "short 뒤에 -er를 붙이면 비교급이 돼요."],
    ["How’s your cold?", "어제보다 더 심해요.", "It/is/worse/than yesterday.", "bad의 비교급은 worse예요."],
  ],
  g100: [
    "듣는 사람이 바로 뒤에 오면 tell을, 한 말을 직접 전할 때는 say를 쓸 수 있어요.",
    ["기차 안내", "차장이 다음 정거장 이름을 알려 줬어요.", "The conductor/told/us/the name of the next stop.", "알려 준 대상 us가 told 바로 뒤에 와요."],
    ["What did Hana say?", "하나는 늦을 거라고 했어.", "Hana/said/she would/be late.", "said 뒤에 전달할 내용을 바로 붙여요."],
  ],
  g101: [
    "일반동사의 현재 부정문은 주어에 따라 don’t나 doesn’t 뒤에 동사원형을 놓아요.",
    ["주차 규칙", "이곳은 현금을 받지 않아요.", "They/don’t/accept/cash here.", "복수 주어 they에는 don’t가 와요."],
    ["Does this bus stop downtown?", "이 버스는 시내로 가지 않아요.", "This bus/doesn’t/go/downtown.", "3인칭 단수 표시는 doesn’t에 있으니 go를 써요."],
  ],
  g102: [
    "진행 중이던 배경은 과거진행으로, 그때 발생한 사건은 과거형으로 말해요.",
    ["출근길 소나기", "비가 오기 시작했을 때 나는 걸어서 출근 중이었어.", "I/was walking to work/when/it started to rain.", "걷는 중에 비가 오기 시작했어요.", "When/it started to rain,/I/was walking to work."],
    ["Where were the kids when I arrived?", "네가 도착했을 때 아이들은 마당에서 놀고 있었어.", "The kids/were playing in the yard/when/you arrived.", "아이 여러 명이라 were를 써요.", "When/you arrived,/the kids/were playing in the yard."],
  ],
  g103: [
    "내가 해도 되는지 정중히 물을 때 May I 뒤에 동사원형을 붙여요.",
    ["박물관 방문", "여기서 사진을 찍어도 될까요?", "May/I/take photos/here?", "May I 뒤의 take photos는 사진을 찍는다는 뜻이에요."],
    ["Any questions before we begin?", "이 수업을 녹음해도 될까요?", "May/I/record/this class?", "녹음하고 싶은 대상을 record 뒤에 붙여요."],
  ],
  g104: [
    "지금까지 몇 번 해 본 경험인지 현재완료와 횟수로 나타내요.",
    ["마라톤 참가", "마라톤을 세 번 완주했어요.", "I/have finished/a marathon/three times.", "세 번부터는 숫자와 times를 써요."],
    ["Have you met my aunt?", "이모님을 한 번 뵌 적 있어요.", "I/have met/her/once.", "한 번을 짧게 말하면 once예요."],
  ],
  g105: [
    "지금 무엇을 하고 있을지 추측할 때 might be 뒤에 동사의 -ing형을 써요.",
    ["연락 기다리기", "그녀는 고객과 통화 중일지도 몰라요.", "She/might be/talking to/a client/on the phone.", "통화 중이라는 뜻으로 on the phone을 붙여요."],
    ["Where are the others?", "아직 주차할 곳을 찾고 있을지도 몰라요.", "They/might/still/be looking for/parking.", "still은 찾는 일이 이어지고 있음을 나타내요.", "They/still/might/be looking for/parking."],
  ],
  g106: [
    "과거의 어느 순간 무엇을 막 하려 했을 때 was나 were 뒤에 about to와 동사원형을 붙여요.",
    ["퇴실 직전", "우리는 막 방에서 나오려던 참이었어.", "We/were about to/leave/the room.", "주어가 we라서 were를 써요."],
    ["Did I interrupt you?", "막 질문을 하려던 참이었어요.", "I/was about to/ask/a question.", "아직 질문을 하지는 않은 시점이에요."],
  ],
  g107: [
    "실제로 일어나지 않았어도 가능했던 과거의 일은 could have와 과거분사로 나타내요.",
    ["정전 대비", "데이터를 전부 잃을 수도 있었어.", "We/could have/lost/all our data.", "lose의 과거분사는 lost예요."],
    ["Was taking the map worth it?", "지도 없이는 길을 잃을 수도 있었어.", "We/could have/gotten lost/without the map.", "get lost는 길을 잃는다는 뜻이에요.", "Without the map,/we/could have/gotten lost."],
  ],
  g108: [
    "조동사가 있는 수동태는 조동사 뒤에 be와 과거분사를 붙여요.",
    ["개인 물품", "귀중품은 사물함에 보관해야 합니다.", "Valuables/must/be kept/in a locker.", "보관되는 대상이 주어라서 keep의 과거분사 kept를 써요."],
    ["Can I change my appointment?", "예약은 온라인으로 변경할 수 있어요.", "Your appointment/can/be changed/online.", "바꿀 수 있는 대상을 주어로 삼았어요."],
  ],
  g109: [
    "지금까지 이루어진 일의 결과에 초점을 두는 수동태에는 have나 has 뒤에 been과 과거분사가 와요.",
    ["계정 안내", "비밀번호가 변경되었습니다.", "Your password/has been/changed.", "비밀번호 하나라서 has를 써요."],
    ["Are my shoes ready?", "네 신발은 수선이 끝났어.", "Your shoes/have been/repaired.", "복수 주어 shoes에는 have가 와요."],
  ],
  g110: [
    "지난 일을 다르게 가정할 때 조건은 had와 과거분사, 결과는 would have와 과거분사로 말해요.",
    ["기차표 예매", "일찍 예약했다면 돈을 아꼈을 텐데.", "If/we had booked/earlier,/we would have/saved money.", "실제로는 일찍 예약하지 않아 아쉽다는 뜻이에요.", "We would have/saved money/if/we had booked/earlier."],
    ["Why didn’t you bring an umbrella?", "일기예보를 확인했더라면 우산을 챙겼을 거야.", "I/would have/brought an umbrella/if/I had checked/the forecast.", "bring의 과거분사는 brought예요.", "If/I had checked/the forecast,/I/would have/brought an umbrella."],
  ],
  g111: [
    "미래의 기준 시점까지 어떤 활동이 얼마나 이어질지를 will have been과 -ing형으로 나타내요.",
    ["합창단 기념일", "12월이면 우리가 함께 노래한 지 5년이 돼요.", "By December,/we/will have been/singing together/for five years.", "기준은 12월이고 기간은 5년이에요.", "We/will have been/singing together/for five years/by December."],
    ["Will you need a break at noon?", "정오가 되면 세 시간째 운전하는 셈이야.", "By noon,/I/will have been/driving/for three hours.", "운전이 계속된 시간을 강조해요.", "I/will have been/driving/for three hours/by noon."],
  ],
  g112: [
    "과거의 한 시점 전까지 이어져 온 활동은 had been과 -ing형을 써요.",
    ["요리 대회", "타이머가 울렸을 때 한 시간째 굽고 있었어요.", "I/had been/baking for an hour/when/the timer rang.", "굽기 시작한 일이 알림보다 앞서요.", "When/the timer rang,/I/had been/baking for an hour."],
    ["Was the ground wet?", "우리가 도착할 때까지 밤새 비가 내리고 있었어요.", "It/had been/raining all night/when/we arrived.", "도착하기 전부터 비가 내린 상황이에요.", "When/we arrived,/it/had been/raining all night."],
  ],
  g113: [
    "이동 방향을 말할 때 go, walk, get 같은 동사와 방향을 나타내는 말을 함께 써요.",
    ["박물관 길 찾기", "다리를 건너서 오른쪽으로 도세요.", "Walk/across/the bridge/and turn right.", "across는 한쪽에서 반대쪽까지 건너는 움직임이에요."],
    ["Where should I get off?", "다음 정류장에서 버스에서 내리세요.", "Get/off/the bus/at the next stop.", "버스에서 내릴 때 get off라고 해요."],
  ],
  g114: [
    "길이나 광장을 사이에 두고 마주한 위치는 across from 뒤에 기준 장소를 넣어 말해요.",
    ["사무실 이전", "새 사무실이 공원 맞은편에 있어요.", "Our new office/is/across from/the park.", "길 건너 공원이 있다는 설명이에요.", "The park/is/across from/our new office."],
    ["Where should we wait?", "극장 맞은편에서 기다려 주세요.", "Please/wait/across from/the theater.", "기다릴 위치를 극장을 기준으로 안내해요.", "Wait/across from/the theater,/please."],
  ],
  g115: [
    "일반적인 교통수단을 말할 때 by 뒤에 관사 없이 교통수단 이름을 붙여요.",
    ["섬 여행", "배로 섬에 갈 수 있어요.", "You/can reach/the island/by boat.", "reach는 목적지를 바로 뒤에 받아요."],
    ["How do you usually get around?", "보통 자전거로 다녀요.", "I/usually/get around/by bike.", "get around는 여러 곳을 오가는 동작이에요.", "Usually,/I/get around/by bike."],
  ],
  g116: [
    "wait 뒤에 기다리는 대상이 있으면 for로 연결해요.",
    ["호텔 로비", "택시를 기다리고 있어요.", "We/are waiting/for/a taxi.", "기다리는 대상은 a taxi예요."],
    ["Are you ready to order?", "친구 한 명을 더 기다려도 될까요?", "Can we/wait/for/one more friend?", "더 기다릴 인원을 one more friend라고 해요."],
  ],
  g117: [
    "두 일의 순서를 설명할 때 before 뒤에 나중에 일어나는 일을 붙여요.",
    ["조리 준비", "요리를 시작하기 전에 손을 씻으세요.", "Wash your hands/before/you start/cooking.", "먼저 할 일은 손 씻기예요.", "Before/you start/cooking,/wash your hands."],
    ["When should I call you?", "비행기에 타기 전에 전화해 줘.", "Call me/before/you board/the plane.", "board는 탈 교통수단을 바로 뒤에 받아요.", "Before/you board/the plane,/call me."],
  ],
  g118: [
    "재료가 무엇인지 알아볼 수 있는 물건은 made of 뒤에 재료를 붙여 설명할 수 있어요.",
    ["공예 수업", "이 바구니들은 대나무로 만들었어요.", "These baskets/are made/of/bamboo.", "바구니가 여러 개라서 are를 써요."],
    ["Is that ring gold?", "이 반지는 은으로 만들었어.", "This ring/is made/of/silver.", "은이라는 재료는 silver 한 단어로 충분해요."],
  ],
  g119: [
    "책임을 맡은 사람을 주어로 놓고 be in charge of 뒤에 담당 업무를 붙여요.",
    ["팀 분담", "저는 자원봉사자 교육을 담당해요.", "I/am in charge of/training/volunteers.", "of 뒤에는 교육하는 일인 training이 와요."],
    ["Who handles deliveries?", "우리 언니가 배송 담당이야.", "My older sister/is/in charge of/deliveries.", "담당 업무는 deliveries로 나타냈어요."],
  ],
  g120: [
    "apologize 뒤에 사과하는 이유를 붙일 때 for와 명사나 동명사를 써요.",
    ["서비스 안내", "불편을 드려 죄송합니다.", "We/apologize/for/the inconvenience.", "불편을 뜻하는 명사구를 붙였어요."],
    ["Why did you call him?", "회의를 놓친 걸 사과했어.", "I/apologized/for/missing/the meeting.", "이미 한 사과라서 apologized를 써요."],
  ],
  g121: [
    "둘 중 무엇인지 확실하지 않을 때 whether 뒤에 선택지를 or로 이어 말해요.",
    ["교통수단 결정", "걷는 게 좋을지 버스를 탈지 결정하지 못했어.", "I/can’t decide/whether to walk/or take the bus.", "행동 둘을 walk와 take로 나란히 놓았어요."],
    ["Is the store open?", "가게가 열었는지 닫았는지 확인해 볼게.", "I’ll/check/whether/the store is open/or closed.", "확인할 두 상태는 open과 closed예요."],
  ],
  g122: [
    "정해진 시간 범위 안에 일어나는 일은 within과 기간으로 나타내요.",
    ["배송 보장", "주문하신 물건이 24시간 내에 도착할 거예요.", "Your order/will arrive/within/24 hours.", "정확히 24시간 뒤라는 뜻보다 넓은 범위예요.", "Within/24 hours,/your order/will arrive."],
    ["How long do I have to return it?", "30일 안에 반품하시면 돼요.", "You/can return it/within/thirty days.", "반품 가능한 기간을 정하는 표현이에요.", "Within/thirty days,/you/can return it."],
  ],
  g123: [
    "허락이나 약속의 조건을 밝힐 때 as long as로 조건절을 이어요.",
    ["공원 이용 수칙", "목줄을 하고 있으면 반려견을 데려와도 돼요.", "Dogs/are welcome/as long as/they’re on a leash.", "허용 조건은 목줄 착용이에요.", "As long as/they’re on a leash,/dogs/are welcome."],
    ["Can we play outside?", "어두워지기 전에 돌아오면 돼.", "You/can play outside/as long as/you’re back/before dark.", "돌아올 시각을 조건으로 걸었어요.", "As long as/you’re back/before dark,/you/can play outside."],
  ],
  g124: [
    "두 상황의 차이를 나란히 보여 줄 때 whereas로 두 절을 이어 말해요.",
    ["아침 습관", "나는 커피를 좋아하지만 남편은 차를 더 좋아해요.", "I/like coffee,/whereas/my husband/prefers tea.", "기호가 다른 두 사람을 비교해요.", "Whereas/my husband/prefers tea,/I/like coffee."],
    ["Are the two plans similar?", "첫 번째 요금제는 무료지만 두 번째는 월 10달러예요.", "The first plan/is free,/whereas/the second/costs ten dollars a month.", "서로 다른 요금 조건을 대비해요.", "Whereas/the second/costs ten dollars a month,/the first plan/is free."],
  ],
  g125: [
    "가격을 물을 때 How much 뒤의 be동사를 물건의 수에 맞춰요.",
    ["장터에서", "이 목도리는 얼마인가요?", "How much/is/this scarf?", "목도리 한 장이라 is예요."],
    ["Can I help you?", "저 부츠는 얼마예요?", "How much/are/those boots?", "boots가 복수여서 are를 써요."],
  ],
  g126: [
    "누구의 것인지 말할 때는 명사를 반복하지 않고 소유대명사를 쓸 수 있어요.",
    ["자리 확인", "창가 자리는 우리 자리예요.", "The seats/by the window/are/ours.", "ours는 our seats를 대신해요."],
    ["Whose keys are these?", "저 열쇠는 그녀 거예요.", "Those keys/are/hers.", "hers 뒤에 keys를 덧붙이지 않아요."],
  ],
  g127: [
    "빈도를 나타내는 부사는 일반동사 앞이나 be동사 뒤에 자주 와요.",
    ["온라인 쇼핑", "우리 부모님은 온라인으로 거의 쇼핑하지 않으세요.", "My parents/rarely/shop/online.", "드물게 한다는 뜻의 rarely를 shop 앞에 붙여요."],
    ["Is the library busy?", "오전에는 대개 한산해요.", "It/is/usually/quiet/in the morning.", "빈도를 나타내는 usually는 보통 be동사 뒤에 놓아요.", "In the morning,/it/is/usually/quiet.", "It/usually/is/quiet/in the morning."],
  ],
  g128: [
    "의문사 who 자체가 주어인 과거 질문에서는 did를 따로 쓰지 않아도 돼요.",
    ["회의실 정리", "누가 조명을 껐나요?", "Who/turned off/the lights?", "불을 끈 사람을 묻고 있어요."],
    ["The schedule changed.", "누가 날짜를 바꿨어요?", "Who/changed/the date?", "changed가 과거를 나타내요."],
  ],
  g129: [
    "누군가에게 행동을 부탁할 때 ask 뒤에 사람과 to부정사를 붙여요.",
    ["식사 주문", "저는 직원에게 양파를 빼 달라고 부탁했어요.", "I/asked/the server/to leave out/the onions.", "무언가를 빼 달라고 할 때 leave out을 써요."],
    ["Who will look after your cat?", "이웃에게 고양이 밥을 부탁했어요.", "I/asked/my neighbor/to feed/my cat.", "밥을 줄 사람은 my neighbor예요."],
  ],
  g130: [
    "suggest 뒤에 활동을 바로 제안할 때는 동명사를 써요.",
    ["주말 계획", "친구가 산에 가자고 제안했어요.", "My friend/suggested/going/hiking.", "go hiking을 suggested 뒤에 넣으면 going hiking이 돼요."],
    ["What did Coach Kim suggest?", "스트레칭부터 시작하자고 했어요.", "She/suggested/starting/with stretches.", "무엇부터 시작할지는 with로 이어요."],
  ],
  g131: [
    "목적어를 중간에 넣을 수 있는 구동사에서 대명사 목적어는 두 말 사이에 놓아요.",
    ["전등 끄기", "그거 좀 꺼 줄래요?", "Could you/turn/it/off?", "불을 끄는 turn off 사이에 it을 넣어요."],
    ["Do you know what it means?", "사전에서 찾아볼게요.", "I’ll/look/it/up/in the dictionary.", "look up은 정보를 찾아본다는 뜻이에요."],
  ],
  g132: [
    "시각을 간접적으로 물을 때 what time 뒤에 주어와 동사를 놓아요.",
    ["호텔 문의", "아침 식사가 몇 시에 끝나는지 아세요?", "Do you know/what time/breakfast/ends?", "식사를 나타내는 breakfast가 ends 앞에 와요."],
    ["What did the client ask?", "통화가 몇 시에 시작되는지 물었어요.", "He/asked/what time/the call/would start.", "과거에 예정된 일을 전달해서 would를 써요."],
  ],
  g133: [
    "다른 사람에게 일을 맡겼다면 have 뒤에 대상과 과거분사를 붙여요.",
    ["미용실 방문", "앞머리를 다듬었어요.", "I/had/my bangs/trimmed.", "trim은 끝의 m을 한 번 더 쓰고 -ed를 붙여요."],
    ["Is the car safe to drive?", "브레이크를 점검받았어요.", "I/had/the brakes/checked.", "점검받은 대상이 the brakes예요."],
  ],
  g134: [
    "관계절 안에서 목적어를 대신하는 that은 생략할 수 있어요.",
    ["분실물 보관", "내가 두고 온 가방은 파란색이야.", "The bag/that/I left behind/is/blue.", "가방이 left behind의 목적어예요.", "The bag/I left behind/is/blue."],
    ["Which song won?", "네가 뽑은 노래가 이겼어.", "The song/that/you chose/won.", "chose는 choose의 과거형이에요.", "The song/you chose/won."],
  ],
  g135: [
    "이미 누구인지 아는 사람에게 설명을 덧붙일 때 쉼표 사이에 who절을 넣어요.",
    ["여행 일행", "요리사인 제 삼촌이 저녁을 준비하셨어요.", "My uncle,/who/is a chef,/prepared/dinner.", "삼촌 직업을 중간에 덧붙였어요."],
    ["Is Mia joining us?", "방금 일을 마친 미아가 오는 중이야.", "Mia,/who/just finished work,/is on her way.", "누가 오는지 정해져 있고 퇴근 사실을 덧붙여요."],
  ],
  g136: [
    "Only로 시작하는 시간절을 강조하면 뒤 주절에서 조동사를 주어 앞으로 보내요.",
    ["기차 출발", "기차가 떠나고 나서야 내가 잘못 탄 걸 알았어요.", "Only after/the train left/did I/realize/I was on the wrong train.", "did가 있으므로 realize는 원형이에요."],
    ["When did she relax?", "결과를 듣고 나서야 긴장을 풀었어.", "Only when/she heard the result/did she/relax.", "시간절 안의 heard는 그대로 두고 주절만 도치해요."],
  ],
  g137: [
    "과거에 일어나지 않은 조건을 if 없이 가정할 때 Had를 주어 앞으로 보낼 수 있어요.",
    ["비행편 놓치기", "더 일찍 출발했더라면 비행기를 탔을 텐데.", "Had/we left earlier,/we/would have caught/the flight.", "Had we left는 If we had left에 해당해요.", "We/would have caught/the flight/had/we left earlier."],
    ["Could you have helped?", "네가 부탁했더라면 도와줬을 거야.", "Had/you asked,/I/would have helped.", "부탁했다는 가정에 대한 결과가 뒤에 와요.", "I/would have helped/had/you asked."],
  ],
  g138: [
    "수를 셀 수 있는 명사가 두 개 이상이면 보통 복수형을 써요.",
    ["장보기", "사과 세 개 주세요.", "I’d like/three/apples.", "세 개를 뜻해서 apples로 써요."],
    ["How many chairs do we need?", "의자 네 개가 더 필요해요.", "We/need/four more/chairs.", "수량 뒤에 more를 넣으면 그만큼 더 필요하다는 뜻이에요."],
  ],
  g139: [
    "이미 언급한 동물이나 사물의 소유 관계에는 아포스트로피 없는 its를 써요.",
    ["동물원", "새가 날개를 펼쳤어요.", "The bird/spread/its/wings.", "새의 날개라서 its wings예요."],
    ["Why is the store closed?", "영업시간이 바뀌었어.", "The store/changed/its/hours.", "가게의 영업시간을 its hours로 나타내요."],
  ],
  g140: [
    "확인하고 싶은 내용 뒤에는 앞부분의 동사와 긍정·부정에 맞는 짧은 질문을 덧붙여요.",
    ["여행 인원", "미나도 오는 거지?", "Mina/is coming too,/isn’t/she?", "앞에 is가 있어서 반대 형태인 isn’t를 써요."],
    ["Did I miss anything?", "지갑 안 잊어버렸지?", "You/didn’t forget your wallet,/did/you?", "앞이 부정이라 뒤에서 did로 확인해요."],
  ],
  g141: [
    "luggage는 가방이 여러 개여도 보통 셀 수 없는 명사로 다뤄요.",
    ["수하물 한도", "제 짐은 전부 택시에 있어요.", "All my luggage/is/in/the taxi.", "가방이 몇 개라도 luggage를 주어로 쓸 때는 is를 써요."],
    ["Are you traveling light?", "짐이 많지 않아요.", "I/don’t have/much/luggage.", "많지 않은 양을 뜻하는 not much를 써요."],
  ],
  g142: [
    "discuss 뒤에는 논의할 주제를 전치사 없이 바로 붙여요.",
    ["업무 배정", "내일 일정을 논의해야 합니다.", "We/need to discuss/tomorrow’s schedule.", "논의할 대상은 내일 일정이에요."],
    ["What did the neighbors talk about?", "주차 문제를 논의했어요.", "They/discussed/the parking/problem.", "talk about과 달리 discussed 바로 다음에 주제가 와요."],
  ],
  g143: [
    "받아 빌리면 borrow, 남에게 빌려주면 lend를 써요.",
    ["도서 대출", "한 번에 책을 몇 권 빌릴 수 있나요?", "How many books/can I/borrow/at a time?", "직접 책을 빌리는 사람은 I예요."],
    ["Do you have a spare pen?", "내가 하나 빌려줄 수 있어.", "I/can lend/you/one.", "빌려주는 사람이 주어라서 lend를 써요."],
  ],
  g144: [
    "일부러 귀 기울이는 대상은 listen to 뒤에, 들리는 것은 hear 뒤에 바로 놓아요.",
    ["수업 시작", "녹음 내용을 주의 깊게 들으세요.", "Listen/to/the recording/carefully.", "녹음이 듣는 대상이라 to를 붙여요.", "Listen/carefully/to/the recording."],
    ["Is someone outside?", "발소리가 들려요.", "I/can/hear/footsteps.", "hear 뒤에 들리는 소리를 바로 붙여요."],
  ],
  g145: [
    "explain 뒤에는 설명할 내용을 놓고, 설명을 듣는 사람 앞에는 to를 붙여요.",
    ["초보자 안내", "코치가 우리에게 규칙을 설명해 줬어요.", "The coach/explained/the rules/to us.", "설명을 들은 사람은 us예요."],
    ["Does Mina know about the change?", "제가 미나에게 변경 사항을 설명할게요.", "I’ll/explain/the change/to Mina.", "설명할 내용은 the change예요."],
  ],
  g146: [
    "stop 뒤에 동명사가 오면 하던 행동을 그만둔다는 뜻이에요.",
    ["생활 습관", "밤늦게 간식 먹는 걸 그만뒀어.", "I/stopped/snacking/late at night.", "먹던 습관을 멈췄다는 말이에요."],
    ["Why is it so quiet?", "아이들이 웃음을 멈췄어.", "The children/stopped/laughing.", "웃으려고 멈췄다는 뜻은 stopped to laugh예요."],
  ],
  g147: [
    "이전에 했던 행동이 기억나면 remember 뒤에 동명사를 붙여요.",
    ["사진 정리", "여기서 이 사진을 찍은 기억이 나.", "I/remember/taking/this photo here.", "사진을 찍은 일이 기억하는 시점보다 앞서요."],
    ["Have we met before?", "행사에서 악수한 기억이 나요.", "I/remember/shaking hands/at the event.", "악수했다는 행동이 기억에 남은 거예요."],
  ],
  g148: [
    "정도의 차이가 크다는 뜻은 비교급 앞에 much나 far를 붙여 강조해요.",
    ["날씨 변화", "오늘은 어제보다 훨씬 더워.", "Today/is/much hotter/than yesterday.", "hot의 비교급은 t가 두 개인 hotter예요."],
    ["How was the test?", "예상보다 훨씬 쉬웠어요.", "It/was/far easier/than I expected.", "여기서 far는 거리보다 차이가 큰 정도를 나타내요."],
  ],
  g149: [
    "the number of 뒤에 복수 명사가 와도 수 자체가 주어이면 동사를 단수로 맞춰요.",
    ["통계 발표", "방문객 수가 줄고 있습니다.", "The number/of visitors/is/falling.", "주어의 중심은 단수인 number예요."],
    ["Do we have enough seats?", "좌석 수가 제한되어 있어요.", "The number/of seats/is/limited.", "좌석 자체보다 좌석의 수를 말해요."],
  ],
  g150: [
    "요구나 제안을 전달하는 that절에서는 주어가 단수여도 동사원형을 쓸 수 있어요.",
    ["의사 권고", "의사는 제가 집에서 쉬도록 권했어요.", "The doctor/recommended/that/I/rest at home.", "권고의 내용은 rest at home이에요.", "The doctor/recommended/I/rest at home."],
    ["What does the school require?", "학교에서는 모든 학생에게 배지를 착용하라고 요구해요.", "The school/requires/that/every student/wear a badge.", "every student 뒤에 원형 wear를 쓴 요구문이에요.", "The school/requires/every student/wear a badge."],
  ],
};

// Situation, partner's question, Korean reply, English frame, missing words, note, acceptable variants.
const PRACTICE_TURNS = {
    v1: ['작은 공연장 예약', 'Is the room big enough for our group?', '여기에는 서른 명도 거뜬히 앉을 수 있어요.',
      'We can {} seat thirty people here.', 'easily',
      'can과 seat 사이에 easily를 넣으면 그만큼의 인원을 수용하는 데 무리가 없다는 뜻이에요.'],
    v8: ['두 디자인 중 하나 고르기', 'Which logo should we use?', '나는 확실히 파란색이 더 좋아.',
      'I {} prefer the blue one.', 'definitely',
      'prefer 앞에서 자신의 취향이 분명하다는 점을 강조해요.'],
    v18: ['공연 취소 소식', 'How did your kids take the news?', '아이들은 콘서트가 취소돼서 실망했어.',
      'They were {} that the concert was canceled.', 'disappointed',
      '실망한 사람은 disappointed, 실망을 안겨 준 일은 disappointing으로 표현해요.'],
    v20: ['첫 독주회', 'Are you ready to go onstage?', '사람들 앞에서 연주하려니 좀 긴장돼.',
      "I'm a little {} about playing in public.", 'nervous',
      'nervous about 다음에 긴장되는 일을 동명사로 붙일 수 있어요.'],
    v54: ['퍼즐 맞추기', 'Did you finish the puzzle?', '방금 마지막 조각이 어디에 들어가는지 알아냈어.',
      'I just {} where the last piece goes.', 'figured out',
      '알아낸 내용은 where로 시작하는 절로 이어져요. figure와 out을 함께 써요.'],
    v56: ['유기 동물을 찾은 날', 'Did anyone find your missing cat?', '어젯밤에 우리 집 현관 앞에 나타났어.',
      'She {} at our front door last night.', 'showed up',
      '찾던 고양이가 불쑥 나타난 상황이에요. last night에 맞게 show를 과거형으로 써요.'],
    v57: ['집수리 계획', 'Why is the fence still broken?', '수리를 봄까지 미뤘어.',
      'We {} the repairs until spring.', 'put off',
      'put은 과거에도 형태가 같아요. 수리할 시점을 뒤로 옮겼다는 뜻으로 off를 붙여요.', ['have put off']],
    v59: ['직접 구운 빵', 'How was your first attempt at sourdough?', '빵이 생각보다 훨씬 잘 나왔어.',
      'The bread {} much better than I expected.', 'turned out',
      '완성된 결과가 어땠는지 말할 때 turn out 뒤에 better 같은 평가를 붙여요.'],
    v62: ['첫 출근을 앞두고', 'How do you feel about Monday?', '새 팀을 만나는 게 기대돼요.',
      "I'm {} meeting my new team.", 'looking forward to',
      '기대하는 일을 말할 때 쓰는 to는 전치사예요. 그래서 뒤에 meeting이 와요.'],
    v65: ['친구와의 갈등', 'Can we just avoid the subject?', '우린 조만간 이 얘기를 해야 해.',
      "We'll need to talk about it {}.", 'sooner or later',
      '지금 피하더라도 언젠가는 이야기해야 한다는 뜻이에요. sooner와 later를 or로 이어요.'],
    v66: ['공연장 입장', 'Why are we waiting outside?', '표를 미리 출력해 왔어야 했어.',
      'We {} print our tickets in advance.', 'were supposed to',
      '미리 하기로 되어 있던 일을 놓쳤어요. 주어가 We이므로 과거형 were를 써요.'],
    v68: ['새집의 밤 소음', 'Do the trains still wake you up?', '기차 소리에 서서히 익숙해지고 있어.',
      "I'm slowly {} the sound of the trains.", 'getting used to',
      '익숙해지는 과정은 am getting used to로 말해요. 여기서 to 다음에는 소리를 뜻하는 명사가 와요.'],
    v94: ['이륙 시간 확인', 'Can we still grab breakfast?', '안 돼, 우리 비행기는 6시 10분에 이륙해.',
      'No, our plane {} at six ten.', 'takes off',
      '확정된 운항 시간은 현재형으로 말할 수 있어요. 단수 주어 plane에 맞춰 takes를 써요.', ['will take off', 'is taking off']],
    v98: ['마트에서 장보기', 'Where can I find the peanut butter?', '5번 통로에 있어요. 잼 바로 옆이에요.',
      "It's in {} five, right next to the jam.", 'aisle',
      '마트에서 진열대 사이의 통로도 aisle이에요. 뒤에 통로 번호를 붙여요.'],
    v100: ['수업 결석', 'Why do you need my lecture notes?', '아파서 어제 수업을 못 들었어.',
      'I {} class yesterday because I was sick.', 'missed',
      '수업에 참석하지 못한 일을 miss class로 말해요. yesterday가 있으므로 과거형을 써요.'],
    v108: ['양갈비 굽기', 'How should I cook the lamb chops?', '미디엄 레어로 구워 주세요.',
      'Could you cook them {}?', 'medium rare',
      '고기의 익힘 정도를 목적어 them 뒤에 붙여요.', ['medium-rare']],
    v110: ['도시락 고르기', 'Can I have the mushroom wrap?', '그건 채식주의자인 제 동료를 위한 거예요.',
      "That's for my coworker, who's a {}.", 'vegetarian',
      '음식이 아닌 사람을 가리키는 명사예요. 한 사람이므로 앞에 a가 있어요.'],
    v115: ['항구에 잠시 정박했을 때', 'What did you do while the ship was in port?', '오전 내내 구시가지를 관광했어요.',
      'We spent the morning {} in the old town.', 'sightseeing',
      '시간을 어떻게 보냈는지는 spend 뒤에 시간과 활동을 이어 말해요. 관광은 sightseeing 한 단어예요.'],
    v117: ['등산 중 길 찾기', 'Why were you so late getting back?', '안개 속에서 길을 잃었어.',
      'We {} in the fog.', 'got lost',
      '길을 잃게 된 사건을 말할 때 get lost를 써요. 이미 일어난 일이므로 got을 사용해요.'],
    v167: ['이사할 집 둘러보기', 'Where could we put the fridge?', '싱크대 근처에 콘센트가 하나 있어.',
      "There's an {} near the sink.", 'outlet',
      '미국 영어에서는 전기 플러그를 꽂는 곳을 outlet이라고 해요.', ['electrical outlet','electric outlet']],
    v191: ['공항에서 환승하기', 'Is it a direct flight to Oslo?', '아니요, 암스테르담에서 갈아타야 해요.',
      'No, we have to {} in Amsterdam.', 'transfer',
      '비행기를 갈아타는 경우에도 transfer를 써요. 도시 이름 앞에는 in을 써요.'],
    v196: ['택시 기사에게 길 알려 주기', 'Does the driver know the way?', '내가 기사님께 한국어로 길을 알려 드렸어.',
      'I gave the driver {} in Korean.', 'directions',
      '길을 안내해 줄 때는 복수형 directions를 써요. give someone directions는 누군가에게 길을 알려 준다는 뜻이에요.'],
    v240: ['새로운 일을 시작하는 친구', "What if my business doesn't work out?", '무슨 일이 있어도 널 응원할게.',
      "I'll {} you no matter what happens.", 'support',
      '사람을 지지하거나 응원한다는 뜻으로 support 바로 뒤에 그 사람을 붙여요.'],
    v93: ['첫 해외여행', 'Is everyone ready for the flight?', '우리 모두 어젯밤에 온라인으로 체크인했어.', 'We all {} online last night.', 'checked in', '과거의 탑승 수속을 나타내는 checked in 뒤에 방법과 시간을 붙여요.'],
    v114: ['예약한 숙소', 'What did the guests say?', '그들은 욕실이 더럽다고 항의했어요.', 'They {} about the dirty bathroom.', 'complained', '불편했던 내용은 complained about 뒤에 놓아요.'],
    v237: ['고객 응대', 'What should I say to the customer?', '먼저 배송 지연에 대해 사과하세요.', 'First, {} for the delivery delay.', 'apologize', '잘못의 내용은 apologize for 다음에 붙여요.', ['apologise']],
    v109: ['꽃집에서', 'Do you want these lilies?', '고마운데, 나는 백합에 알레르기가 있어.', "Thanks, but I'm {} lilies.", 'allergic to', '알레르기를 일으키는 대상 앞에는 전치사 to가 필요해요.'],
    v189: ['버스 안내', 'Can I pay with my card?', '네, 이 카드로 버스 요금을 내실 수 있어요.', 'Yes, you can pay the bus {} with this card.', 'fare', '교통수단을 이용하는 대가는 fare라고 해요.'],
    v195: ['공연을 마치고', 'Why did you keep that ticket?', '기념품으로 간직하고 싶었어.', 'I wanted to keep it as a {}.', 'souvenir', '기억에 남기기 위해 간직하는 물건 하나라 a souvenir라고 해요.'],
    v213: ['논문 집필', 'Are you ready to submit it?', '아직은 아니야. 두 번째 초안을 쓰고 있어.', 'Not yet. I am working on the second {}.', 'draft', '완성 전에 고쳐 쓰는 원고를 draft라고 해요.'],
    v239: ['약속을 어긴 친구', 'Are you still angry with him?', '그를 용서하려면 시간이 필요해.', 'I need time to {} him.', 'forgive', '용서할 상대를 목적어로 바로 붙여요.'],
    v103: ['공항 안내', 'Where should we meet?', '출발 게이트에서 만나자.', "Let's meet at the {}.", 'departure gate', '출발을 뜻하는 departure로 탑승구를 설명해요.'],
    v107: ['브런치 카페', 'Is there anything else you need?', '차 한 잔 리필해 주실 수 있나요?', 'Could I get a {} on my tea?', 'refill', 'refill을 명사로 쓸 때 한 번 더 받는다는 뜻으로 a refill이라고 해요.'],
    v192: ['운전 중', 'Why did we take the long way?', '통행료를 아끼고 싶었거든.', 'I wanted to avoid the {}.', 'toll', '다리나 도로를 지날 때 드는 돈은 toll이에요.'],
    v217: ['시제품 테스트', 'What did you learn from the interviews?', '사용자들에게 유용한 의견을 많이 받았어요.', 'We got a lot of useful {} from users.', 'feedback', '여러 의견을 받았어도 feedback은 단수 형태로 써요.'],
    v60: ['팀 회의', 'Should we call the manager?', '우리가 이 문제를 직접 처리할 수 있어요.', 'We can {} this issue ourselves.', 'deal with', '처리할 일은 deal with 뒤에 놓아요.'],
    v67: ['강아지 돌보기', 'Who walks your dog?', '우린 번갈아 가며 개를 산책시켜.', 'We {} walking the dog.', 'take turns', '번갈아 하는 행동은 take turns 뒤에 동명사로 붙여요.'],
    v102: ['해외 공항', 'Where is the information desk?', '수하물 찾는 곳 바로 옆이에요.', "It's right next to {}.", 'baggage claim', '맡긴 가방을 받는 곳이 baggage claim이에요.'],
    v194: ['입국 절차', 'Should I declare this watch?', '네, 세관에서 신고하세요.', 'Yes, declare it at {}.', 'customs', '세관이라는 뜻일 때 customs의 마지막 s를 빼지 않아요.'],
    v45: ['긴 줄을 기다리며', 'Can we wait a little longer?', '나 슬슬 참을성이 바닥나고 있어.', "I'm {} patience.", 'running out of', '지금 점점 바닥나고 있는 상태라 running out of를 써요. patience처럼 추상적인 대상에도 쓸 수 있어요.'],
    e1: ['빵집에서', 'For here or to go?', '이 샌드위치는 포장해 주세요.', 'I’ll have this sandwich {}.', 'to go', '포장할 음식을 말한 뒤 to go를 붙여요.'],
    e2: ['식사 후', 'Do you need anything else?', '계산서를 가져다주실래요?', 'Could you bring us the {}?', 'check', '식당 계산서는 미국에서는 check, 영국에서는 bill이 자연스러워요.', ['bill']],
    e3: ['견적을 확인하는 통화', 'How can I help?', '저희가 보낸 견적에 대해 다시 연락드렸습니다.', 'I’m calling to {} on the quote we sent.', 'follow up', '앞서 보낸 내용에 대해 다시 연락할 때 follow up on을 써요.'],
    e4: ['예산안 논의', 'Do we have time to discuss costs?', '내일 비용 얘기로 돌아가죠.', 'Let’s {} to costs tomorrow.', 'circle back', '잠깐 다른 이야기를 한 뒤 돌아올 주제 앞에 to를 써요.'],
    e5: ['시끄러운 길에서 통화', 'Can you hear me now?', '조금 더 크게 말해 줄래요?', 'Could you {} a bit louder?', 'speak', '더 큰 목소리로 말해 달라는 부탁은 speak a bit louder로 해요.', ['talk']],
    e6: ['갑작스러운 일정 변경', 'Why did you cancel lunch?', '회사에 급한 일이 생겼어.', 'Something urgent {} at work.', 'came up', '예상하지 못했던 일이 생겼다는 뜻으로 came up을 써요.'],
    e7: ['구두 가게', 'Are those too tight?', '네, 이거 한 사이즈 크게 있나요?', 'Yes, do you have these {} a larger size?', 'in', '원하는 크기나 색깔 앞에 전치사 in을 써요.'],
    e8: ['진료 전화', 'How long have you felt sick?', '월요일부터 기침이 나요.', 'I’ve {} a cough since Monday.', 'had', '과거부터 지금까지 이어진 증상이라 현재완료 have had를 써요.'],
    e9: ['밤늦은 호텔 도착', 'When is your train due?', '자정 이후에도 체크인할 수 있나요?', 'Can I {} after midnight?', 'check in', '호텔 투숙 수속을 할 때 동사 check in을 써요.'],
    e10: ['관광 안내소', 'Where are you headed?', '여기서 성까지 어떻게 가나요?', 'How do I {} the castle from here?', 'get to', '도착할 장소 앞에 to가 필요해요.'],
    e11: ['추천서 부탁 후', 'I sent the letter.', '시간을 내 주셔서 정말 감사해요.', 'I really {} you taking the time.', 'appreciate', '감사한 행동을 appreciate 뒤에 연결할 수 있어요.'],
    e12: ['업무 메일 확인', 'Did my message reach you?', '네, 답이 늦어서 죄송합니다.', 'Yes, sorry for the {} response.', 'late', '늦은 답장이라는 뜻으로 late reply나 late response를 써요.', ['delayed']],
    e13: ['신제품 회의', 'Should we launch today?', '무슨 말씀인지 알지만 테스트가 더 필요해요.', 'I {} your point, but we need more tests.', 'see', '상대의 의견을 이해한다고 밝힌 다음 반대 이유를 설명해요.', ['get','understand']],
    e14: ['전시회 초대', 'Are you free this afternoon?', '미안하지만 오후 내내 바빠.', 'Sorry, I’m {} all afternoon.', 'tied up', '다른 일정으로 시간을 낼 수 없다는 뜻이에요.'],
    e15: ['산책 계획', 'When should we head home?', '상황을 봐 가면서 결정하자.', 'Let’s {} by ear.', 'play it', '결정을 미뤄 두고 그때그때 정할 때 쓰는 관용표현이에요.'],
    e16: ['영화 초대', 'Do you want to see a movie?', '영화는 다음 기회로 미뤄도 될까?', 'Can I take a {} on the movie?', 'rain check', '초대에 응할 마음은 있지만 날짜를 옮기고 싶을 때 써요.'],
    e22: ['암벽 등반 체험', 'Do you want to try climbing?', '좋아, 한번 해 볼게!', 'Sure, I’ll {} a shot!', 'give it', '처음 해 보는 일에 도전할 때 give it a shot이라고 해요.'],
    e25: ['기차에서', 'Do you need a place to sit?', '저 파란 좌석은 누가 쓰고 있나요?', 'Is that blue seat {}?', 'taken', '누가 쓰는 자리인지 묻는 정해진 표현은 Is this seat taken이에요.', ['occupied']],
    e29: ['식당에 예약 문의', 'We’re fully booked.', '저녁에 예약 없이 오는 손님을 받으시나요?', 'Do you take {} for dinner?', 'walk-ins', '예약 없이 바로 방문한 손님을 walk-in이라고 해요.'],
    e37: ['프로젝트 회의', 'When do you want to start?', '먼저 우리가 일정에 대해 같은 생각인지 확인하죠.', 'Let’s make sure we’re on the {} about the schedule first.', 'same page', '같은 내용을 공유하고 이해하는 사람들은 on the same page라고 해요.'],
    e43: ['수술 후 안부 묻기', 'It’s good to see you again.', '수술 후로 어떻게 지냈어?', 'How have you {} since the surgery?', 'been', '그때부터 지금까지의 안부를 물을 때 have you been을 써요.'],
    e51: ['좁은 복도에서', 'Should I wait here?', '아니요, 먼저 지나가세요.', 'No, after {}, please.', 'you', '상대를 먼저 보내며 정중하게 양보할 때 After you라고 해요.'],
    e56: ['수학 수업', 'Did that example help?', '네, 이제 공식이 이해돼요.', 'Yes, the formula makes {} now.', 'sense', '이해가 된다는 뜻으로 makes sense를 써요.'],
    e26: ['공항에서 짐을 찾다가', 'Have you seen my suitcase?', '수하물 찾는 곳에서 기다려 볼게.', 'I’ll wait at {}.', 'baggage claim', '짐을 받는 장소는 미국 공항에서 baggage claim이라고 불러요.'],
    e27: ['기내 안내', 'Can I use the internet during the flight?', '네, 기내에 와이파이가 있어요.', 'Yes, we have Wi-Fi {}.', 'on board', '탑승 중인 비행기 안을 가리키는 말이에요.'],
    e31: ['창문이 없는 객실', 'Can we do anything for you?', '창문이 있는 방으로 바꾸고 싶습니다.', 'We’d like to {} to a room with a window.', 'switch', '옮길 방을 말할 때 switch to 뒤에 그 방을 붙여요.', ['move','change']],
    e20: ['외근 전', 'Can you come to lunch?', '점심시간에 볼일을 좀 봐야 해.', 'I need to {} some errands at lunchtime.', 'run', '볼일을 보면 run errands라고 해요.'],
    e21: ['병원 대기실', 'Is the doctor ready?', '진료가 20분 늦어지고 있어요.', 'The doctor is {} twenty minutes late.', 'running', '예상했던 일정보다 늦어지는 중이라고 할 때 running late라고 해요.'],
    e35: ['비용 문의', 'Do you know the price?', '정확한 금액을 확인해서 다시 연락드리겠습니다.', 'I’ll {} to you with the exact amount.', 'get back', '확인 후 연락할 상대 앞에는 to를 써요.'],
    e30: ['조식 배달 주문', 'Would you like breakfast in your room?', '객실 배달은 추가 요금이 있나요?', 'Is there an {} for room service?', 'extra charge', '기본 가격 외에 더 내는 요금은 an extra charge예요.', ['additional charge','extra fee','additional fee']],
};

// Contrast pairs. Each distractor is tied to a reason specific to this sentence.
const PRACTICE_PAIRS = {
  v45: ['유류 경고등', '차에 기름이 다 떨어졌어.', 'We {} gas.', 'ran out of', 'ran into', '다 써서 없어진 것은 run out of, 우연히 마주친 것은 run into로 구별해요.'],
  v54: ['출장 정산', '우리는 왜 금액이 안 맞는지 알아냈어.', 'We {} why the totals didn’t match.', 'figured out', 'filled out', 'figure out은 알아내다, fill out은 양식을 작성한다는 뜻이에요.'],
  v57: ['예약 변경', '경기를 취소한 게 아니라 금요일로 미뤘어.', 'They {} the game until Friday.', 'put off', 'called off', 'put off는 일정을 뒤로 미뤄요. call off는 취소한다는 뜻이에요.'],
  v65: ['고장 난 냉장고', '언젠가는 새로 사야 해.', 'We’ll have to replace it {}.', 'sooner or later', 'so far', '언젠가는 sooner or later, 지금까지는 so far예요.'],
  v68: ['등교 첫 주', '아침 일찍 일어나는 것에 익숙해지는 중이야.', 'I’m {} waking up early.', 'getting used to', 'used to', '이미 익숙한 be used to와 익숙해지는 과정인 get used to를 구별해요.'],
  v94: ['기내 방송', '우리 비행기는 5분 후에 이륙합니다.', 'Our plane will {} in five minutes.', 'take off', 'touch down', '이륙은 take off, 착륙은 touch down이에요.'],
  v114: ['도착 지연', '손님은 늦은 배송에 항의했어.', 'The customer {} about the late delivery.', 'complained', 'complied', 'complain about은 불만을 말하고, comply with는 지시에 따르는 거예요.'],
  e6: ['갑자기 일정이 생겼을 때', '어젯밤 뜻밖의 일이 생겼어.', 'Something unexpected {} last night.', 'came up', 'came over', 'come up은 일이 생기다, come over는 누군가 방문한다는 뜻이에요.'],
  e13: ['클라이언트와 의견 조율', '무슨 말씀인지 알지만 비용이 걱정됩니다.', 'I see your {}, but I’m worried about the cost.', 'point', 'appointment', 'I see your point는 의견을 이해한다는 뜻이고 appointment는 만날 약속을 뜻해요.'],
  e1: ['수업에 늦은 아침', '커피 두 잔 포장할게요.', 'I’ll have two coffees {}.', 'to go', 'for here', '가져갈 때는 to go, 매장에서 마실 때는 for here를 써요.'],
  e3: ['거래처 연락', '이번 주에 주문 건을 다시 확인하겠습니다.', 'I’ll {} on the order this week.', 'follow up', 'give up', '다시 확인하거나 연락할 때는 follow up on을 써요. give up on은 포기한다는 뜻이에요.'],
  e4: ['제품 개발 회의', '출시 후에 이 질문으로 돌아가죠.', 'Let’s {} to this question after the launch.', 'circle back', 'move on', 'circle back to는 다시 다루고, move on to는 다음으로 넘어가요.'],
  e8: ['약국 방문', '어제부터 두통이 있어요.', 'I’ve had a headache {} yesterday.', 'since', 'for', '시작점을 말할 때는 since, 기간을 말할 때는 for를 써요.'],
  e11: ['도움에 감사하며', '친절에 진심으로 감사드립니다.', 'I truly {} your kindness.', 'appreciate', 'thank', 'appreciate 뒤에는 고마운 일, thank 뒤에는 사람을 바로 붙여요.'],
  e14: ['상담 신청', '내일 아침은 시간이 안 돼요.', 'I’m {} tomorrow morning.', 'tied up', 'free', 'tied up은 일정이 있어 바쁘고, free는 시간이 비는 거예요.'],
  e15: ['야외 결혼식', '날씨를 보며 그때 결정해야겠어.', 'We’ll have to {} with the weather.', 'play it by ear', 'play it safe', 'play it by ear는 상황에 맞게 정하고, play it safe는 위험을 피하는 거예요.'],
  e16: ['공연 초대', '오늘 밤은 다음으로 미룰게.', 'I’ll take a {} on tonight.', 'rain check', 'raincoat', 'rain check은 초대를 다음으로 미루는 표현이고 raincoat는 비옷이에요.'],
  e22: ['처음 하는 요리', '이 요리법으로 한번 해 보자.', 'Let’s {} this recipe a shot.', 'give', 'take', '시도할 대상이 뒤에 오면 give something a shot을 써요. take a shot at 뒤에도 대상을 붙일 수 있어요.'],
  e26: ['공항에서 길 찾기', '수하물 찾는 곳이 어느 층인가요?', 'What floor is {} on?', 'baggage claim', 'bag drop', '짐을 찾는 곳은 baggage claim, 출발 전에 짐을 맡기는 곳은 bag drop이에요.'],
  e27: ['탑승 수속', '이 가방을 기내에 들고 타도 돼요?', 'Can I bring this bag {}?', 'on board', 'abroad', '비행기 안은 on board, 외국으로 간다는 뜻은 abroad예요.'],
  e31: ['호텔 프런트', '다른 층 방으로 바꿀 수 있을까요?', 'Could I {} to a room on another floor?', 'switch', 'exchange', 'switch to 뒤에는 바꿀 대상을 붙여요. exchange는 보통 바꾸려는 물건을 먼저 말해요.'],
  g4: ['새 기기', '이 카메라는 수중에서 촬영할 수 있어요.', 'This camera can {} underwater.', 'film', 'films', '주어가 단수여도 can 다음에는 동사원형을 써요.'],
  g29: ['대회 준비', '우리는 5월부터 훈련해 왔어요.', 'We have been training {} May.', 'since', 'for', '훈련을 시작한 시점이라 since를 써요. for는 기간 앞에 와요.'],
  g30: ['다 끝난 공연', '내가 도착했을 때 공연은 이미 끝나 있었다.', 'The show {} already ended when I arrived.', 'had', 'has', '도착한 과거 시점보다 더 앞서 끝난 일은 had와 과거분사로 말해요.'],
  g34: ['열차를 놓친 뒤', '우리는 더 일찍 출발했어야 해.', 'We should {} left earlier.', 'have', 'of', '소리가 비슷해도 should have 뒤에 과거분사를 써야 해요.'],
  g35: ['분실한 열쇠', '내가 집에 두고 왔을지도 몰라.', 'I may {} left them at home.', 'have', 'has', 'may 다음은 원형 have이고 그다음에 과거분사가 와요.'],
  g43: ['매진된 티켓', '그가 표를 구했을 리가 없어.', 'He cannot {} bought a ticket.', 'have', 'has', '주어가 he여도 cannot 다음에는 have를 써요.'],
  g45: ['마감일', '다음 달이면 공사가 끝나 있을 거예요.', 'Construction will {} finished by next month.', 'have', 'has', '미래완료는 주어와 관계없이 will have 다음에 과거분사를 써요.'],
  g49: ['취미 이야기', '우리는 농구를 하는 데 관심이 있어요.', 'We’re interested in {} basketball.', 'playing', 'play', '전치사 in 다음에는 동사원형 대신 동명사를 붙여요.'],
  g50: ['공원 산책', '비가 왔지만 계속 걸었어요.', 'We kept walking {} the rain.', 'despite', 'although', '명사인 the rain 앞에는 despite를 써요. although 뒤에는 절이 와요.'],
  g51: ['경기 취소', '바람 때문에 경기가 취소됐어요.', 'The game was canceled {} the wind.', 'because of', 'because', '명사구 앞에는 because of를 써요. because 뒤에는 주어와 동사가 와요.'],
  g52: ['극장 매표소', '함께 앉으려고 일찍 도착했어요.', 'We arrived early {} we could sit together.', 'so that', 'in order to', '목적을 나타내는 절 앞에는 so that, 동사원형 앞에는 in order to를 써요.'],
  g54: ['급한 예약', '지금 예약하지 않으면 자리가 없을 거야.', 'There won’t be any seats left {} we book now.', 'unless', 'if', 'unless는 만약 하지 않으면이라는 뜻이라 조건의 방향이 달라져요.'],
  g55: ['회의 안내', '회의 중에는 휴대폰을 꺼 주세요.', 'Please turn off your phone {} the meeting.', 'during', 'while', '명사인 the meeting 앞에는 during을 써요. while 뒤에는 보통 절이 와요.'],
  g56: ['학교 과제', '금요일까지 제출하세요.', 'Hand it in {} Friday.', 'by', 'until', '제출하는 기한은 by로 말해요. 어떤 상태가 계속되는 종점은 until이에요.'],
  g59: ['망설인 끝에', '겁이 났지만 해 봤어.', 'I tried it {} I was scared.', 'even though', 'despite', '주어와 동사가 이어져서 even though가 알맞아요. despite 뒤에는 명사가 와요.'],
  g60: ['결과 알림', '결과를 받는 대로 알려 줄게.', 'I’ll let you know as soon as I {} the results.', 'get', 'will get', '앞으로 받을 결과라도 as soon as 다음에는 현재형을 써요.'],
  g64: ['반려동물 규정', '고양이도 개도 들어올 수 없습니다.', 'Neither cats {} dogs are allowed.', 'nor', 'or', '둘 다 부정하려면 neither와 nor를 짝지어요.'],
  g67: ['악단 소개', '난 아버지가 피아니스트인 소년을 알아.', 'I know a boy {} father is a pianist.', 'whose', 'who', '아버지와 소년의 관계를 나타내는 소유격 whose가 필요해요.'],
  g82: ['피곤한 밤', '피곤해서 나는 일찍 잤어.', '{} tired, I went to bed early.', 'Feeling', 'Felt', '피곤함을 느낀 주체가 주어 I와 같으므로 현재분사로 시작해요.'],
  g103: ['도서관', '이 컴퓨터를 사용해도 될까요?', 'May I {} this computer?', 'use', 'using', '허락을 구하는 May I 다음에는 원형을 써요.'],
  g104: ['수상 경험', '우리는 두 번 우승했어요.', 'We {} won twice.', 'have', 'has', 'We는 복수 주어라 현재완료를 have로 만들어요.'],
  g116: ['역 앞에서', '동생을 기다리고 있어.', 'I’m waiting {} my little brother.', 'for', 'to', 'wait 뒤에 기다릴 사람을 말할 때 for를 써요.'],
  g117: ['요리하기 전', '물을 넣기 전에 잘 저으세요.', 'Stir well before you {} water.', 'add', 'will add', '앞으로 일어날 행동이어도 시간 부사절에서는 현재형을 써요.'],
  g118: ['가구점', '이 의자는 나무로 만들어졌어요.', 'This chair is made {} wood.', 'of', 'by', '재료는 of로, 만든 사람은 by로 나타내요.'],
  g119: ['면접', '제가 채용을 담당하고 있습니다.', 'I’m in charge {} recruiting.', 'of', 'for', 'in charge of 뒤에 담당하는 일을 말해요.'],
  g120: ['배송 지연 안내', '배송이 지연되어 죄송합니다.', 'We apologize {} the shipping delay.', 'for', 'to', '사과하는 이유는 for, 사과의 상대는 to로 연결해요.'],
  g127: ['등교길', '그는 보통 걸어서 학교에 간다.', 'He {} to school.', 'usually walks', 'usually walk', '빈도부사 usually는 일반동사 앞에 놓고 단수 주어에 맞춰 walks를 써요.'],
  g129: ['카페 주문', '점원에게 얼음을 넣지 말라고 부탁했어요.', 'I asked the barista {} add ice.', 'not to', 'not', '하지 말라고 부탁할 때 ask 다음에 사람과 not to, 동사원형을 이어 말해요.'],
  g142: ['팀 면담', '급여에 대해 논의합시다.', 'Let’s {} salaries.', 'discuss', 'discuss about', 'discuss 바로 뒤에 논의할 주제를 말해요. talk about과 구별하세요.'],
  g143: ['은행 창구', '여기서 돈을 빌릴 수 있나요?', 'Can I {} money here?', 'borrow', 'lend', '내가 빌릴 때는 borrow, 다른 사람에게 빌려줄 때는 lend예요.'],
};

/* g151~g250 연습 문장 — 규칙, 예문, 대화. 같은 ID의 복습에 이어집니다. */
Object.assign(PRACTICE_GRAMMAR, {
  g151: [
    '시작한 시점을 말할 때는 since, 기간을 말할 때는 for를 써요.',
    ['회사 생활', '그는 2021년부터 이 프로젝트를 맡고 있어요.', 'He/has/run/this/project/since/2021.', '시작한 해 앞에는 since를 써요.'],
    ['How long have you known her?', '우리는 대학 때부터 친구예요.', 'We/have/been/friends/since/college.', 'college는 시작 시점이라 since를 붙여요.'],
  ],
  g152: [
    '지금까지의 경험을 물을 때는 Have you ever + 과거분사를 써요.',
    ['여행 경험', '혹시 그 섬에 가 본 적 있어요?', 'Have/you/ever/been/to/that/island?', '가 본 경험은 been to로 말해요.'],
    ['Have you ever tried raw fish?', '아니, 한 번도 먹어 본 적 없어.', 'No,/I/have/never/tried/it.', '한 번도 없다는 never로 대답해요.'],
  ],
  g153: [
    'never를 have와 과거분사 사이에 넣어 한 번도 없었던 경험을 말해요.',
    ['해외 경험', '그녀는 해외에서 산 적이 없어요.', 'She/has/never/lived/abroad.', 'has 뒤에 never를 넣어요.'],
    ['Do you like seafood?', '나는 회를 한 번도 먹어 본 적이 없어.', 'I/have/never/tried/raw/fish.', '먹어 본 경험은 tried로 말해요.'],
  ],
  g154: [
    '아직 끝나지 않은 기간에는 현재완료로 횟수를 말해요.',
    ['바쁜 하루', '오늘 회의를 두 번 했어요.', 'I/have/had/two/meetings/today.', 'today는 아직 이어지는 기간이라 현재완료를 써요.'],
    ['You look tired.', '이번 주에 밤을 세 번 새웠어.', 'I/have/stayed/up/three/nights/this/week.', 'this week도 아직 끝나지 않은 기간이에요.'],
  ],
  g155: [
    '이미 정해 둔 약속은 현재진행형으로 말해요.',
    ['주말 계획', '우리는 토요일에 부모님을 만나기로 했어요.', 'We/are/visiting/my/parents/on/Saturday.', '이미 정한 방문이라 현재진행형을 써요.'],
    ['Are you free tonight?', '미안, 나는 여덟 시에 친구를 만나.', 'Sorry,/I/am/meeting/a/friend/at/eight.', '정해 둔 약속을 알려 줄 때 be -ing를 써요.'],
  ],
  g156: [
    'be about to + 동사원형은 곧 일어날 일을 말해요.',
    ['회의 시작 전', '회의가 곧 시작하려 해요.', 'The/meeting/is/about/to/start.', 'about to 뒤에는 동사원형이 와요.'],
    ['Can you talk now?', '미안, 나 지금 나가려던 참이야.', 'Sorry,/I/am/about/to/leave.', '지금 막 나가려는 상황이에요.'],
  ],
  g157: [
    '제출 기한이 정해진 일은 be due로 말하고 마감일 앞에는 on을 써요.',
    ['업무 마감', '이번 달 보고서는 수요일이 마감이에요.', 'This/month’s/report/is/due/on/Wednesday.', '마감일 앞에는 on을 써요.'],
    ['When do we need to submit it?', '다음 주 월요일까지 내야 해요.', 'It/is/due/on/next/Monday.', 'due on으로 마감일을 말해요.'],
  ],
  g158: [
    'be supposed to + 동사원형은 정해진 규칙이나 약속을 말해요.',
    ['출근 규칙', '우리는 9시까지 출근하기로 되어 있어요.', 'We/are/supposed/to/be/at/work/by/nine.', '정해진 규칙이라 be supposed to를 써요.'],
    ['Why are you still here?', '나는 여섯 시에 아이를 데리러 가기로 되어 있어.', 'I/am/supposed/to/pick/up/my/kid/at/six.', '정해 둔 일정을 be supposed to로 말해요.'],
  ],
  g159: [
    '근거 있는 예상은 be likely to + 동사원형으로 말해요.',
    ['날씨 예보', '오후에 비가 올 것 같아요.', 'It/is/likely/to/rain/this/afternoon.', 'likely 뒤에는 to와 동사원형이 와요.'],
    ['Do you think she will get the job?', '그녀가 뽑힐 가능성이 높아.', 'She/is/likely/to/get/the/job.', '가능성이 높다는 likely to로 말해요.'],
  ],
  g160: [
    'tend to + 동사원형은 ~하는 경향이 있다는 뜻이에요.',
    ['성격 이야기', '그는 약속 시간에 늦는 편이에요.', 'He/tends/to/be/late/for/appointments.', '주어가 he라서 tends로 써요.'],
    ['Why do you drink tea at night?', '나는 밤에 커피를 피하는 편이야.', 'I/tend/to/avoid/coffee/at/night.', 'to 뒤에는 동사원형 avoid가 와요.'],
  ],
});

Object.assign(PRACTICE_GRAMMAR, {
  g161: [
    'had better + 동사원형은 강한 권고나 경고를 나타내요.',
    ['늦은 밤', '너는 지금 자는 게 좋겠어.', 'You/had/better/go/to/bed/now.', 'had better 뒤에는 동사원형이 와요.'],
    ['Should I call him?', '그에게 지금 알려 주는 게 좋겠어.', 'You/had/better/tell/him/now.', '강하게 권할 때 had better를 써요.'],
  ],
  g162: [
    'ought to + 동사원형은 마땅히 해야 할 일을 말해요.',
    ['예의', '우리는 어른에게 자리를 양보해야 해요.', 'We/ought/to/give/up/our/seats/to/older/people.', 'ought to 뒤에는 동사원형이 와요.'],
    ['What should I do?', '너는 그녀에게 직접 말하는 게 좋겠어.', 'You/ought/to/talk/to/her/in/person.', 'ought to 뒤에는 동사원형이 와요.'],
  ],
  g163: [
    '과거 일에 대한 강한 추측은 must have + 과거분사로 말해요.',
    ['택시 안', '그녀는 지갑을 택시에 두고 내렸음에 틀림없어요.', 'She/must/have/left/her/wallet/in/the/taxi.', '확신에 가까운 추측이에요.'],
    ['Why is the office dark?', '모두 퇴근했음에 틀림없어.', 'Everyone/must/have/gone/home.', '과거에 일어난 일을 추측해요.'],
  ],
  g164: [
    '이미 한 일에 “할 필요 없었는데”라고 할 때 needn’t have + 과거분사를 써요.',
    ['택시를 탄 뒤', '택시를 탈 필요 없었는데.', 'You/needn’t/have/taken/a/taxi.', '이미 탔다는 사실이 담겨 있어요.'],
    ['Did you wait long?', '기다릴 필요 없었는데.', 'You/needn’t/have/waited.', '상대가 괜히 기다렸을 때 써요.'],
  ],
  g165: [
    '두 가지 중 하나를 고를 때 would rather A than B를 써요.',
    ['주말 선택', '나는 집에서 쉬는 게 낫겠어.', 'I/would/rather/rest/at/home.', 'rather 뒤에는 동사원형이 와요.'],
    ['Do you want to drive?', '아니, 나는 걷는 게 낫겠어.', 'No,/I/would/rather/walk.', '차라리 걷겠다는 뜻이에요.'],
  ],
  g166: [
    'prefer A to B는 than이 아니라 to로 비교해요.',
    ['음료 취향', '나는 탄산수보다 생수를 더 좋아해요.', 'I/prefer/still/water/to/sparkling/water.', '비교 대상 앞에는 to를 써요.'],
    ['Coffee or tea?', '그녀는 차보다 커피를 더 좋아해.', 'She/prefers/coffee/to/tea.', '주어가 she라서 prefers를 써요.'],
  ],
  g167: [
    '기꺼이 하겠다는 의향은 be willing to로 말해요.',
    ['새 프로젝트', '그는 새 프로젝트를 맡을 의향이 있어요.', 'He/is/willing/to/take/on/the/new/project.', 'to 뒤에는 동사원형이 와요.'],
    ['Can you stay a bit longer?', '네, 저는 기꺼이 남을 수 있어요.', 'Yes,/I/am/willing/to/stay.', '기꺼이 하겠다는 뜻이에요.'],
  ],
  g168: [
    '거의 확실한 결과는 be bound to + 동사원형으로 말해요.',
    ['시험 전', '이번 시험은 어려울 게 뻔해요.', 'This/exam/is/bound/to/be/hard.', 'bound to 뒤에는 동사원형이 와요.'],
    ['Should I tell him now?', '그는 틀림없이 화낼 거야.', 'He/is/bound/to/get/mad.', '확신하는 예상이에요.'],
  ],
  g169: [
    'Would you mind + 동명사로 정중하게 부탁해요.',
    ['문 닫기', '문을 닫아 주시겠어요?', 'Would/you/mind/closing/the/door?', 'mind 뒤에는 동명사가 와요.'],
    ['It’s a bit loud.', '음량을 줄여 주시겠어요?', 'Would/you/mind/turning/it/down?', '구동사 it down도 그대로 이어요.'],
  ],
  g170: [
    'be worth + 동명사는 ~할 가치가 있다는 뜻이에요.',
    ['전시회', '이 전시는 볼 가치가 있어요.', 'This/exhibition/is/worth/seeing.', 'worth 뒤에는 동명사가 와요.'],
    ['Is the book good?', '읽을 가치가 있어.', 'It/is/worth/reading.', '가치가 있다는 뜻이에요.'],
  ],
});

Object.assign(PRACTICE_GRAMMAR, {
  g171: [
    'can’t help + 동명사는 ~하지 않을 수 없다는 뜻이에요.',
    ['웃긴 영상', '그 영상을 보고 웃지 않을 수 없었어요.', 'I/couldn’t/help/laughing/at/the/video.', 'help 뒤에는 동명사가 와요.'],
    ['Why are you smiling?', '그 생각만 하면 웃음이 나.', 'I/can’t/help/smiling/at/the/thought.', '어쩔 수 없이 웃음이 난다는 뜻이에요.'],
  ],
  g172: [
    'be busy + 동명사로 ~하느라 바쁘다는 뜻을 말해요.',
    ['연말', '그는 세금 신고를 준비하느라 바빠요.', 'He/is/busy/preparing/his/tax/return.', 'busy 뒤에는 동명사가 와요.'],
    ['Can you talk now?', '미안, 나 지금 회의 준비하느라 바빠.', 'Sorry,/I/am/busy/getting/ready/for/a/meeting.', '하느라 바쁘다는 뜻이에요.'],
  ],
  g173: [
    'avoid 뒤에는 동명사를 붙여 피하는 행동을 말해요.',
    ['건강', '그는 기름진 음식을 피해요.', 'He/avoids/eating/fatty/food.', 'avoid 뒤에는 동명사가 와요.'],
    ['Any advice for the trip?', '관광객이 많은 시간대는 피하세요.', 'Avoid/traveling/during/peak/hours.', '피하라는 조언에 동명사를 써요.'],
  ],
  g174: [
    'consider 뒤에는 동명사를 붙여 검토 중인 일을 말해요.',
    ['여행 계획', '우리는 제주도 여행을 고려하고 있어요.', 'We/are/considering/taking/a/trip/to/Jeju.', 'consider 뒤에는 동명사가 와요.'],
    ['Are you buying the house?', '아직 고려 중이야.', 'We/are/still/considering/buying/it.', '검토 중이라는 뜻이에요.'],
  ],
  g175: [
    'keep + 동명사로 계속 이어지는 행동을 말해요.',
    ['수업 중', '그 학생은 계속 질문했어요.', 'The/student/kept/asking/questions.', 'keep 뒤에는 동명사가 와요.'],
    ['Did he stop calling?', '아니, 계속 전화했어.', 'No,/he/kept/calling/me.', '계속했다는 뜻이에요.'],
  ],
  g176: [
    'instead of 뒤에는 동명사를 붙여 “~하는 대신”을 말해요.',
    ['교통', '버스를 타는 대신 걸었어요.', 'I/walked/instead/of/taking/the/bus.', 'of 뒤에는 동명사가 와요.'],
    ['Aren’t you having coffee?', '커피 대신 차를 마실게.', 'I’ll/have/tea/instead/of/coffee.', '명사가 올 때도 instead of를 써요.'],
  ],
  g177: [
    'without 뒤에는 동명사를 붙여 ~하지 않고를 말해요.',
    ['출근길', '아침을 먹지 않고 나왔어요.', 'I/left/without/eating/breakfast.', 'without 뒤에는 동명사가 와요.'],
    ['Did you say goodbye?', '인사도 없이 갔어.', 'He/left/without/saying/goodbye.', '~하지 않고 떠났다는 뜻이에요.'],
  ],
  g178: [
    'by + 동명사로 수단과 방법을 말해요.',
    ['시험 공부', '나는 요약을 만들어서 시험을 준비해요.', 'I/prepare/for/exams/by/making/summaries.', 'by 뒤에는 동명사가 와요.'],
    ['How did you get here?', '지하철을 타서 왔어.', 'I/got/here/by/taking/the/subway.', '교통수단도 by -ing로 방법을 말해요.'],
  ],
  g179: [
    'on + 동명사는 ~하자마자라는 뜻이에요.',
    ['회의 시작', '회의를 시작하자마자 문제가 드러났어요.', 'The/problem/appeared/on/starting/the/meeting.', 'on 뒤에는 동명사가 와요.'],
    ['When did you call him?', '소식을 듣자마자 전화했어.', 'I/called/him/on/hearing/the/news.', '~하자마자라는 뜻이에요.'],
  ],
  g180: [
    'have + 목적어 + 과거분사로 일을 맡긴 결과를 말해요.',
    ['세탁', '나는 코트를 세탁했어요.', 'I/had/my/coat/cleaned.', '목적어 뒤에는 과거분사가 와요.'],
    ['Your hair looks different.', '머리를 잘랐어.', 'I/got/my/hair/cut.', 'get + 목적어 + p.p. 형태예요.'],
  ],
});

Object.assign(PRACTICE_GRAMMAR, {
  g181: [
    '관계대명사 what은 ~하는 것이라는 뜻으로 명사 역할을 해요.',
    ['선물', '이게 내가 원하던 거예요.', 'This/is/what/I/wanted.', 'what 앞에 명사가 없어요.'],
    ['Did you find your keys?', '그게 그녀에게 필요한 거야.', 'That/is/what/she/needs.', 'what이 필요한 대상을 이어 줘요.'],
  ],
  g182: [
    '목적격 관계대명사는 whom이나 who로 사람을 이어요.',
    ['소개', '저분이 제가 말씀드린 변호사예요.', 'That/is/the/lawyer/whom/I/mentioned.', '목적격이라 whom을 써요.'],
    ['Do you know him?', '그분이 우리가 상담한 의사야.', 'He/is/the/doctor/whom/we/consulted.', '목적어 자리를 whom이 채워요.'],
  ],
  g183: [
    '전치사가 앞에 오면 사람에는 whom을 써요.',
    ['의뢰인', '그분이 우리가 일한 의뢰인이에요.', 'He/is/the/client/with/whom/we/worked.', '전치사 with 뒤에 whom이 와요.'],
    ['Is this the manager?', '네, 제가 이야기한 사람이에요.', 'Yes,/he/is/the/person/to/whom/I/spoke.', '격식 있는 자리에서 whom을 써요.'],
  ],
  g184: [
    'whoever는 누구든 ~하는 사람이라는 뜻이에요.',
    ['면접', '먼저 오는 사람이 기다리면 돼요.', 'Whoever/comes/first/can/wait.', 'whoever가 주어 역할을 해요.'],
    ['Who can join?', '누구든 관심 있는 사람은 환영이에요.', 'Whoever/is/interested/is/welcome.', '누구든이라는 뜻이에요.'],
  ],
  g185: [
    '시간 명사 뒤에서 when으로 때를 이어 줘요.',
    ['추억', '그때가 내가 처음 서울에 온 때였어.', 'That/was/the/time/when/I/first/came/to/Seoul.', 'the time when 형태예요.'],
    ['When did you start?', '그날이 내가 이 일을 시작한 날이야.', 'That/was/the/day/when/I/started/this/job.', 'when 뒤에는 완전한 문장이 와요.'],
  ],
  g186: [
    'the reason why로 이유를 이어 말해요.',
    ['설명', '그게 우리가 계획을 바꾼 이유예요.', 'That/is/the/reason/why/we/changed/the/plan.', 'why 뒤에는 완전한 문장이 와요.'],
    ['Why did you call?', '그게 내가 전화한 이유야.', 'That/is/why/I/called.', '회화에서는 the reason을 빼기도 해요.'],
  ],
  g187: [
    '의문사가 목적어면 전치사를 문장 끝에 둬요.',
    ['상담', '누구와 상담했어요?', 'Who/did/you/consult/with?', '전치사 with가 끝에 와요.'],
    ['I heard she came with someone.', '그녀는 누구와 왔어?', 'Who/did/she/come/with?', '전치사 with가 문장 끝에 와요.'],
  ],
  g188: [
    '생김새를 물을 때 What does it look like?를 써요.',
    ['분실물', '그 가방은 어떻게 생겼어요?', 'What/does/the/bag/look/like?', 'like가 문장 끝에 와요.'],
    ['My brother is coming.', '그는 어떻게 생겼어?', 'What/does/he/look/like?', '사람의 생김새를 물을 때 써요.'],
  ],
  g189: [
    '걸리는 시간은 How long does it take to + 동사원형으로 물어요.',
    ['이동', '공항까지 얼마나 걸려요?', 'How/long/does/it/take/to/get/to/the/airport?', 'to부정사가 걸리는 일을 설명해요.'],
    ['Should we take a taxi?', '지하철로 얼마나 걸려?', 'How/long/does/it/take/by/subway?', '수단을 붙여 물을 수도 있어요.'],
  ],
  g190: [
    '앞말에 동의할 때 So나 Neither 뒤에 조동사를 되풀이해요.',
    ['취향', '나도 그 카페 좋아해.', 'So/do/I.', '앞 문장이 긍정이라 So를 써요.'],
    ['I can’t swim.', '나도 못 해.', 'Neither/can/I.', '부정에 동의할 때 Neither를 써요.'],
  ],
});

Object.assign(PRACTICE_GRAMMAR, {
  g191: [
    'both A and B는 둘 다를 뜻하고 동사는 복수로 맞춰요.',
    ['회의', '두 팀 모두 준비됐어요.', 'Both/teams/are/ready.', '복수 주어라 are를 써요.'],
    ['Did everyone enjoy it?', '아이들과 부모 모두 즐거워했어.', 'Both/the/children/and/the/parents/enjoyed/it.', 'both A and B 형태예요.'],
  ],
  g192: [
    'either A or B는 둘 중 하나를 뜻해요.',
    ['일정', '금요일이나 월요일에 보내 주세요.', 'Please/send/it/either/Friday/or/Monday.', 'or로 두 선택을 이어요.'],
    ['When are you free?', '토요일이나 일요일은 괜찮아.', 'Either/Saturday/or/Sunday/works/for/me.', '둘 중 아무 날이나 괜찮다는 뜻이에요.'],
  ],
  g193: [
    'not only A but also B로 둘 다 강조해요.',
    ['자기소개', '그녀는 노래뿐 아니라 작곡도 해요.', 'She/not/only/sings/but/also/writes/songs.', 'B 쪽이 더 강조돼요.'],
    ['Does he speak Japanese?', '일본어뿐 아니라 한국어도 해.', 'He/speaks/not/only/Japanese/but/also/Korean.', '두 언어 모두 가능하다는 뜻이에요.'],
  ],
  g194: [
    'as well as는 ~뿐 아니라라는 뜻이에요.',
    ['업무', '그는 디자인뿐 아니라 개발도 해요.', 'He/does/development/as/well/as/design.', 'as well as로 덧붙여요.'],
    ['Does she teach adults?', '성인뿐 아니라 아이들도 가르쳐.', 'She/teaches/kids/as/well/as/adults.', '둘 다 가르친다는 뜻이에요.'],
  ],
  g195: [
    'few는 거의 없음, a few는 조금 있음을 뜻해요.',
    ['동네', '우리 동네에는 카페가 거의 없어요.', 'There/are/few/cafes/in/my/neighborhood.', '거의 없다는 부정의 뜻이에요.'],
    ['Do you have time?', '몇 분 정도는 있어.', 'I/have/a/few/minutes.', '조금 있다는 긍정의 뜻이에요.'],
  ],
  g196: [
    'little은 거의 없음, a little은 조금 있음을 뜻해요.',
    ['바쁜 아침', '시간이 거의 없어요.', 'We/have/little/time.', '거의 없다는 뜻이에요.'],
    ['Do you need help?', '조금만 도와주면 돼.', 'A/little/help/would/be/great.', '조금이라는 긍정의 뜻이에요.'],
  ],
  g197: [
    'most of the + 복수명사로 특정 집단의 대부분을 말해요.',
    ['회의', '회의 참석자 대부분이 찬성했어요.', 'Most/of/the/attendees/agreed.', 'of the 뒤에 복수명사가 와요.'],
    ['What do students prefer?', '학생 대부분이 온라인 수업을 선호해.', 'Most/of/the/students/prefer/online/classes.', 'prefer는 복수에 맞춘 형태예요.'],
  ],
  g198: [
    'each of the + 복수명사 뒤에는 단수 동사를 써요.',
    ['업무 분담', '각 담당자에게 안내를 보냈어요.', 'Each/of/the/managers/was/notified.', '단수 동사 was를 써요.'],
    ['Did everyone get a badge?', '각 참가자가 배지를 받았어.', 'Each/of/the/participants/was/given/a/badge.', 'each는 단수 취급이에요.'],
  ],
  g199: [
    'every 뒤에는 단수명사와 단수 동사를 써요.',
    ['공항', '모든 승객이 보안 검색을 받아요.', 'Every/passenger/goes/through/security.', '단수 동사 goes를 써요.'],
    ['Do I need a ticket?', '모든 방문객이 표를 사야 해.', 'Every/visitor/has/to/buy/a/ticket.', 'every + 단수명사예요.'],
  ],
  g200: [
    'one of the + 최상급 + 복수명사 형태로 “~중 하나”를 말해요.',
    ['여행', '이건 내가 가 본 가장 조용한 도시 중 하나예요.', 'This/is/one/of/the/quietest/cities/I/have/visited.', 'cities는 복수예요.'],
    ['Is this restaurant good?', '여기 내가 아는 최고의 식당 중 하나야.', 'It/is/one/of/the/best/restaurants/I/know.', '복수 restaurants를 써요.'],
  ],
});

Object.assign(PRACTICE_GRAMMAR, {
  g201: [
    'so + 형용사 + that으로 정도와 결과를 이어요.',
    ['카페', '커피가 너무 뜨거워서 마실 수 없었어요.', 'The/coffee/was/so/hot/that/I/couldn’t/drink/it.', 'so 뒤에는 형용사 hot이 와요.'],
    ['Why are you late?', '길이 너무 막혀서 늦었어.', 'The/traffic/was/so/bad/that/I/was/late.', '결과를 that절로 이어요.'],
  ],
  g202: [
    'such + 명사구 + that으로 정도와 결과를 이어요.',
    ['여행', '너무 멋진 여행이라서 다시 가고 싶어요.', 'It/was/such/a/great/trip/that/we/want/to/go/again.', '단수명사라 such a great trip이에요.'],
    ['Why are you so happy?', '너무 좋은 소식이라서 기뻐.', 'It/is/such/good/news/that/I/am/happy.', 'news는 셀 수 없어서 a를 쓰지 않아요.'],
  ],
  g203: [
    'enough는 형용사 뒤에 두고 to부정사로 결과를 이어요.',
    ['이사', '이 가방은 혼자 들 만큼 가벼워요.', 'This/bag/is/light/enough/to/carry/alone.', 'light enough to carry 형태예요.'],
    ['Can she drive?', '그녀는 운전할 만큼 나이가 들었어.', 'She/is/old/enough/to/drive.', 'enough가 형용사 뒤에 와요.'],
  ],
  g204: [
    '미래의 기간은 in + 기간으로 말해요.',
    ['배송', '주문은 사흘 뒤에 도착할 거예요.', 'Your/order/will/arrive/in/three/days.', 'in + 기간은 미래 시점이에요.'],
    ['When is the doctor available?', '한 시간 뒤에 보실 수 있어요.', 'She/will/be/available/in/an/hour.', '지금부터 한 시간 뒤라는 뜻이에요.'],
  ],
  g205: [
    'within + 기간은 그 기간 안에라는 뜻이에요.',
    ['고객 안내', '환불은 7일 안에 처리돼요.', 'The/refund/is/processed/within/seven/days.', '기간 안이라는 뜻이에요.'],
    ['When will I hear back?', '이틀 안에 연락드릴게요.', 'We/will/contact/you/within/two/days.', '기간이 끝나기 전에 연락한다는 뜻이에요.'],
  ],
  g206: [
    'as long as로 조건을 부드럽게 말해요.',
    ['규칙', '규칙을 지키는 한 이용할 수 있어요.', 'You/can/use/it/as/long/as/you/follow/the/rules.', '조건을 나타내요.'],
    ['Can I borrow your car?', '금요일까지 돌려준다면 빌려줄 수 있어.', 'As/long/as/you/return/it/by/Friday.', '조건을 붙여 허락해요.'],
  ],
  g207: [
    'whereas로 두 사실을 뚜렷하게 대조해요.',
    ['취향', '나는 고기를 먹는데 아내는 채식만 해요.', 'I/eat/meat/whereas/my/wife/is/vegetarian.', '두 절을 대조해요.'],
    ['Do you have the same schedule?', '나는 아침형인데 그는 저녁형이야.', 'I/am/a/morning/person/whereas/he/is/a/night/owl.', '차이를 강조해요.'],
  ],
  g208: [
    'in addition to 뒤에는 명사나 동명사를 붙여요.',
    ['업무', '회의 외에도 보고서도 준비해 주세요.', 'In/addition/to/the/meeting/prepare/the/report.', 'to 뒤에 명사가 와요.'],
    ['Does she teach only adults?', '성인 외에도 아이들을 가르쳐.', 'In/addition/to/adults/she/teaches/kids.', '~외에도라는 뜻이에요.'],
  ],
  g209: [
    'thanks to + 명사로 좋은 결과의 이유를 말해요.',
    ['성과', '팀 덕분에 목표를 달성했어요.', 'Thanks/to/the/team/we/hit/the/target.', '좋은 결과의 이유예요.'],
    ['Did the event go well?', '네 덕분에 잘됐어.', 'Thanks/to/you/it/went/well.', '고마움을 담은 표현이에요.'],
  ],
  g210: [
    'according to + 명사로 정보의 출처를 밝혀요.',
    ['뉴스', '뉴스에 따르면 내일 눈이 와요.', 'According/to/the/news/it/will/snow/tomorrow.', '출처를 먼저 말해요.'],
    ['How do you know?', '안내문에 따르면 9시에 문을 열어.', 'According/to/the/notice/it/opens/at/nine.', '안내문이 출처예요.'],
  ],
});

Object.assign(PRACTICE_GRAMMAR, {
  g211: [
    'It takes + 시간 + to부정사로 걸리는 시간을 말해요.',
    ['업무', '이 작업은 두 시간쯤 걸려요.', 'It/takes/about/two/hours/to/finish/this/task.', 'It은 형식 주어예요.'],
    ['How long did it take?', '정리하는 데 한 시간 걸렸어.', 'It/took/an/hour/to/clean/up.', '과거에는 took를 써요.'],
  ],
  g212: [
    'It is + 형용사 + to부정사로 평가를 말해요.',
    ['여행', '혼자 여행하는 것은 재미있어요.', 'It/is/fun/to/travel/alone.', 'to부정사가 진짜 주어예요.'],
    ['Is the exam hard?', '합격하기는 어려워.', 'It/is/hard/to/pass.', '평가를 먼저 말해요.'],
  ],
  g213: [
    'seem + 형용사 또는 seem to + 동사원형으로 보이는 상태를 말해요.',
    ['관찰', '그 계획은 위험해 보여요.', 'The/plan/seems/risky.', 'seem 뒤에 형용사가 와요.'],
    ['Is he okay?', '그는 좀 지쳐 보여.', 'He/seems/a/bit/tired.', '보이는 상태를 말해요.'],
  ],
  g214: [
    'make sure 뒤에 절을 붙여 확인을 당부해요.',
    ['출발 전', '여권을 챙겼는지 확인해.', 'Make/sure/you/have/your/passport.', '절이 이어져요.'],
    ['Anything else?', '창문이 닫혔는지 확인해 줘.', 'Make/sure/the/windows/are/closed.', '상태를 확인해 달라는 뜻이에요.'],
  ],
  g215: [
    'be sure to + 동사원형으로 꼭 하라고 당부해요.',
    ['예약', '꼭 예약을 확인해.', 'Be/sure/to/confirm/the/booking.', 'to 뒤에 동사원형이 와요.'],
    ['Do I need anything?', '꼭 신분증을 가져가.', 'Be/sure/to/bring/your/ID.', '당부하는 표현이에요.'],
  ],
  g216: [
    'advise + 사람 + to부정사로 조언을 전해요.',
    ['상담', '변호사가 계약서를 읽어 보라고 했어요.', 'The/lawyer/advised/me/to/read/the/contract.', '사람 다음에 to부정사가 와요.'],
    ['Any tips for the interview?', '준비를 많이 하라고 조언했어.', 'She/advised/me/to/prepare/a/lot.', '조언의 내용이 to부정사로 와요.'],
  ],
  g217: [
    'remind + 사람 + to부정사로 잊지 않게 일러 줘요.',
    ['약속', '그에게 열 시에 전화하라고 알려 줘.', 'Remind/him/to/call/at/ten.', 'to부정사가 할 일을 알려 줘요.'],
    ['I might forget.', '내가 알려 줄게.', 'I’ll/remind/you/to/send/it.', '상대에게 일러 주는 표현이에요.'],
  ],
  g218: [
    'allow + 사람 + to부정사로 허용을 말해요.',
    ['사무실', '회사는 점심시간에 외출을 허락해요.', 'The/company/allows/us/to/leave/at/lunch.', '사람 다음에 to부정사가 와요.'],
    ['Can I take photos?', '여기서는 사진 촬영이 허용돼.', 'You/are/allowed/to/take/photos/here.', '수동태 be allowed to 형태예요.'],
  ],
  g219: [
    'encourage + 사람 + to부정사로 격려를 말해요.',
    ['수업', '선생님이 우리에게 더 많이 읽으라고 했어요.', 'The/teacher/encouraged/us/to/read/more.', '격려의 내용이 to부정사로 와요.'],
    ['I’m nervous about the speech.', '잘할 거라고 격려해 줄게.', 'I’ll/encourage/you/to/try.', '용기를 주는 표현이에요.'],
  ],
  g220: [
    'tell + 사람 + to부정사로 말을 전해요.',
    ['지시', '상사가 나에게 보고서를 보내라고 했어요.', 'My/boss/told/me/to/send/the/report.', 'tell 뒤에 사람이 와요.'],
    ['What did she say?', '그녀가 나에게 앉으라고 했어.', 'She/told/me/to/sit/down.', '전달에는 told me to를 써요.'],
  ],
});

Object.assign(PRACTICE_GRAMMAR, {
  g221: [
    'the + 형용사는 사람들 집단을 가리켜요.',
    ['사회', '가난한 사람들도 교육을 받을 권리가 있어요.', 'The/poor/also/have/the/right/to/education.', '복수 뜻이라 have를 써요.'],
    ['What does the policy do?', '그 정책은 젊은 사람들을 돕습니다.', 'It/helps/the/young.', 'the young은 젊은 사람들이에요.'],
  ],
  g222: [
    '관사는 첫 소리로 정해요.',
    ['기다림', '삼십 분을 기다렸어요.', 'I/waited/for/thirty/minutes.', '숫자 앞에서도 첫 소리로 관사를 골라요.'],
    ['How long is the class?', '한 시간이에요.', 'It/is/an/hour/long.', 'an hour가 맞아요.'],
  ],
  g223: [
    'advice는 셀 수 없어서 pieces of advice로 세요.',
    ['상담', '좋은 조언을 들었어요.', 'I/got/some/good/advice.', 'some과 함께 써요.'],
    ['Any suggestions?', '조언 좀 해 줄래?', 'Can/you/give/me/some/advice?', 'advice는 불가산이에요.'],
  ],
  g224: [
    'furniture는 불가산이라 pieces로 세요.',
    ['집', '가구를 좀 사야 해요.', 'We/need/to/buy/some/furniture.', 'some furniture 형태예요.'],
    ['Is the apartment furnished?', '가구가 거의 없어요.', 'There/is/little/furniture.', 'furniture는 단수 취급이에요.'],
  ],
  g225: [
    '무생물의 소유·관계는 of로 표현해요.',
    ['건물', '건물의 색이 마음에 들어요.', 'I/like/the/color/of/the/building.', '무생물이라 of를 써요.'],
    ['Whose office is this?', '매니저 사무실이에요.', 'It/is/the/manager’s/office.', '사람이라 ’s를 써요.'],
  ],
  g226: [
    'there is/are 뒤 명사의 수에 맞춰 동사를 골라요.',
    ['주차장', '주차장에 차가 세 대 있어요.', 'There/are/three/cars/in/the/parking/lot.', '복수라 are를 써요.'],
    ['Is there any milk?', '아니, 냉장고에 우유가 없어.', 'No,/there/is/no/milk/in/the/fridge.', '불가산은 is를 써요.'],
  ],
  g227: [
    '금액·기간·거리는 하나로 묶어 단수 동사를 써요.',
    ['가격', '이십 달러면 충분해요.', 'Twenty/dollars/is/enough.', '금액은 단수 취급해요.'],
    ['How far is it?', '오 킬로미터는 걸어가기엔 멀어.', 'Five/kilometers/is/far/to/walk.', '거리도 단수 취급해요.'],
  ],
  g228: [
    '집합명사는 하나의 단위로 보면 단수 동사를 써요.',
    ['회의', '우리 팀은 매주 월요일에 만나요.', 'Our/team/meets/every/Monday.', '단수 동사 meets를 써요.'],
    ['How is the group?', '가족 모두 잘 지내.', 'My/family/is/doing/well.', '하나의 단위로 봐요.'],
  ],
  g229: [
    'I’d like로 정중하게 원하는 것을 말해요.',
    ['호텔', '조용한 방을 원해요.', 'I’d/like/a/quiet/room.', '명사가 바로 와요.'],
    ['Can I help you?', '커피 한 잔 주세요.', 'I’d/like/a/coffee/please.', '정중한 주문이에요.'],
  ],
  g230: [
    'afraid of + 동명사로 두려움의 대상을 말해요.',
    ['고소공포', '그녀는 높은 곳이 무서워요.', 'She/is/afraid/of/heights.', '명사가 와도 돼요.'],
    ['Why doesn’t he speak up?', '그는 말하는 것을 두려워해.', 'He/is/afraid/of/speaking/up.', 'of 뒤에 동명사가 와요.'],
  ],
});

Object.assign(PRACTICE_GRAMMAR, {
  g231: [
    'said that 뒤의 시제를 한 단계 과거로 맞춰요.',
    ['전언', '그는 준비됐다고 했어요.', 'He/said/that/he/was/ready.', '현재 is가 was로 바뀌어요.'],
    ['What did she say?', '그녀는 올 거라고 했어.', 'She/said/that/she/would/come.', 'will이 would로 바뀌어요.'],
  ],
  g232: [
    'tell 뒤에는 사람이 바로 오고 그다음 that절이 와요.',
    ['업무', '상사가 회의가 취소됐다고 했어요.', 'My/boss/told/me/that/the/meeting/was/canceled.', 'told me that 형태예요.'],
    ['Did she call?', '그녀가 늦는다고 했어.', 'She/told/me/that/she/was/running/late.', '사람이 바로 와요.'],
  ],
  g233: [
    '간접의문문은 의문사 뒤에 평서문 어순을 써요.',
    ['상담', '그녀는 내가 무엇을 원하는지 물었어요.', 'She/asked/what/I/wanted.', 'do를 쓰지 않아요.'],
    ['What did he ask?', '어디서 일하냐고 물었어.', 'He/asked/where/I/worked.', '어순이 평서문이에요.'],
  ],
  g234: [
    '예·아니오 질문은 asked if + 평서문으로 전해요.',
    ['예약', '손님이 방이 있는지 물었어요.', 'The/guest/asked/if/a/room/was/available.', 'if로 이어요.'],
    ['What did she ask?', '내가 혼자인지 물었어.', 'She/asked/if/I/was/alone.', '평서문 어순이에요.'],
  ],
  g235: [
    'suggest that절에는 동사원형을 써요.',
    ['회의', '그는 회의를 미루자고 제안했어요.', 'He/suggested/that/we/postpone/the/meeting.', 'postpone이 원형이에요.'],
    ['Any suggestions?', '점심을 일찍 먹자고 제안했어.', 'I/suggested/that/we/eat/lunch/early.', 'that절에 원형이 와요.'],
  ],
  g236: [
    'recommend 뒤에는 동명사나 명사가 와요.',
    ['여행', '일찍 예약하라고 추천해요.', 'I/recommend/booking/early.', 'recommend 뒤에 동명사가 와요.'],
    ['What should I order?', '파스타를 추천해.', 'I/recommend/the/pasta.', '명사도 바로 와요.'],
  ],
  g237: [
    'It is no use + 동명사로 소용없음을 말해요.',
    ['고민', '지금 걱정해도 소용없어요.', 'It/is/no/use/worrying/now.', 'no use 뒤에 동명사가 와요.'],
    ['Should I call again?', '다시 전화해도 소용없어.', 'It/is/no/use/calling/again.', '같은 뜻이에요.'],
  ],
  g238: [
    'try to는 애쓰다, try -ing는 시험 삼아 해 보다예요.',
    ['시도', '열쇠를 바꿔 보려고 했어요.', 'I/tried/to/change/the/key.', '애썼다는 뜻이에요.'],
    ['How did you fix it?', '재부팅을 해 봤어.', 'I/tried/restarting/it.', '시험 삼아 해 봤다는 뜻이에요.'],
  ],
  g239: [
    '재료의 모습이 남으면 of, 가공되면 from을 써요.',
    ['가구', '이 의자는 가죽으로 만들어졌어요.', 'This/chair/is/made/of/leather.', '가죽 모습이 보여 of를 써요.'],
    ['Is it handmade?', '이건 장인이 만든 거예요.', 'It/is/made/by/a/craftsman.', '만든 사람은 by로 이어요.'],
  ],
  g240: [
    'by the time 뒤 과거 절보다 앞선 일은 과거완료로 써요.',
    ['공항', '공항에 도착했을 때 비행기는 이미 떠났어요.', 'The/plane/had/left/by/the/time/we/arrived.', '먼저 일어난 일은 had left예요.'],
    ['Was the store open?', '갔을 때는 이미 닫혔더라고.', 'It/had/closed/by/the/time/I/got/there.', '과거완료로 먼저 일어난 일을 말해요.'],
  ],
});

Object.assign(PRACTICE_GRAMMAR, {
  g241: [
    '부정 의문문에는 사실에 맞춰 Yes/No를 골라요.',
    ['확인', '너 그 소식 못 들었어?', 'Didn’t/you/hear/the/news?', '놀라서 되묻는 형태예요.'],
    ['Didn’t you call him?', '아니, 안 했어.', 'No,/I/didn’t.', '사실이 부정이라 No예요.'],
  ],
  g242: [
    'How come 뒤에는 평서문 어순이 와요.',
    ['의아함', '왜 아직 안 갔어?', 'How/come/you/are/still/here?', '평서문 어순이에요.'],
    ['I quit my job.', '왜 그랬어?', 'How/come/you/quit?', '부담 없이 이유를 물어요.'],
  ],
  g243: [
    'Let’s 뒤에는 동사원형을 써요.',
    ['주문', '같이 메뉴를 보자.', 'Let’s/look/at/the/menu/together.', '동사원형 look이 와요.'],
    ['Should we go now?', '조금 더 기다리자.', 'Let’s/wait/a/bit/longer.', '청유문이에요.'],
  ],
  g244: [
    'don’t have to는 필요 없음, mustn’t는 금지예요.',
    ['급한 일', '오늘은 서두를 필요 없어요.', 'We/don’t/have/to/rush/today.', '필요 없다는 뜻이에요.'],
    ['Can I take a photo?', '여기서는 사진을 찍으면 안 돼.', 'You/mustn’t/take/photos/here.', '금지의 뜻이에요.'],
  ],
  g245: [
    'not ~ until로 어떤 시점에야 일이 일어났음을 말해요.',
    ['도착', '나는 여섯 시가 돼서야 도착했어요.', 'I/didn’t/arrive/until/six.', '그 전에는 도착하지 않았다는 뜻이에요.'],
    ['Did you finish early?', '자정이 돼서야 끝냈어.', 'I/didn’t/finish/until/midnight.', '그때서야 끝냈다는 뜻이에요.'],
  ],
  g246: [
    'It was not until A that B로 늦게 알게 된 일을 강조해요.',
    ['발견', '집에 와서야 지갑을 잃어버린 걸 알았어요.', 'It/was/not/until/I/got/home/that/I/realized/it/was/missing.', 'that 뒤에 비로소 알게 된 일이 와요.'],
    ['When did you find out?', '그가 말해 주고 나서야 알았어.', 'It/was/not/until/he/told/me/that/I/knew.', '강조 구문이에요.'],
  ],
  g247: [
    'I was wondering if로 부탁을 부드럽게 꺼내요.',
    ['부탁', '혹시 창문을 닫아 주실 수 있나요?', 'I/was/wondering/if/you/could/close/the/window.', 'could로 공손하게 말해요.'],
    ['Could I ask a favor?', '혹시 문을 열어 주실 수 있나요?', 'I/was/wondering/if/you/could/open/the/door.', '부탁을 꺼내는 표현이에요.'],
  ],
  g248: [
    'so far는 현재완료와 함께 써요.',
    ['진행', '지금까지 세 개를 끝냈어요.', 'So/far/we/have/finished/three.', '현재완료와 함께 써요.'],
    ['How is the project?', '지금까지는 순조로워.', 'So/far/so/good.', '짧은 관용 표현이에요.'],
  ],
  g249: [
    'hardly ever는 부정의 뜻을 담고 있어요.',
    ['습관', '그녀는 거의 늦지 않아요.', 'She/hardly/ever/is/late.', 'be동사 뒤에 와요.'],
    ['Do you go to the gym?', '거의 안 가.', 'I/hardly/ever/go.', '거의 안 한다는 뜻이에요.'],
  ],
  g250: [
    'almost는 “거의”, most는 “대부분의”예요.',
    ['준비', '거의 준비됐어요.', 'We/are/almost/ready.', '형용사 ready를 꾸며요.'],
    ['Are we there yet?', '거의 다 왔어.', 'We’re/almost/there.', '거의라는 뜻이에요.'],
  ],
});
