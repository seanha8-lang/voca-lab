// Extra usage and contrast notes for entries without a comparison in cmp.
// Keep these outside grading, scheduling, and the original TIPS and example data.
const VOCAB_NOTES = {
  v54: {
    usage: "고민하던 문제의 답을 찾았다면 “I figured it out.”이라고 해요. 대명사 it은 두 단어 사이에 넣어요.",
    term: "sort out",
    difference: "뒤엉킨 일정이나 문제를 정리하고 해결하는 데 초점이 있어요. 원인을 알아내는 데에는 figure out이 잘 어울려요.",
  },
  v156: {
    usage: "빨래를 하는 일과 세탁할 옷을 모두 가리켜요. 옷을 빨고 말리는 일을 통틀어 do the laundry라고 해요.",
    term: "clothes",
    difference: "지금 입은 옷도 clothes예요. 빨거나 널거나 개야 할 옷이라면 laundry가 더 구체적이에요.",
  },
  v157: {
    usage: "장을 볼 때 사는 우유나 채소, 세제 등을 한데 묶어 말해요. 한 봉지에 담았어도 “The groceries are here.”처럼 복수로 써요.",
    term: "ingredients",
    difference: "한 요리에 들어갈 재료예요. 마트에서 산 것 중 저녁 요리에 쓸 것만 따로 말할 때 어울려요.",
  },
  v158: {
    usage: "기기를 충전할 때 쓰는 장치예요. 빌릴 때는 a phone charger처럼 충전할 기기 이름을 앞에 붙이면 분명해요.",
    term: "charging cable",
    difference: "충전할 때 연결하는 선을 말해요. 콘센트에 꽂는 부분이 필요하면 어댑터도 있는지 따로 물어보세요.",
  },
  v159: {
    usage: "컵을 안쪽에 내려놓으면 in the sink, 가장자리에 걸쳐 두면 on the edge of the sink라고 해요.",
    term: "counter",
    difference: "싱크대 옆에서 음식을 준비하거나 식기를 올려놓는 평평한 조리대예요.",
  },
  v160: {
    usage: "소파에서 무릎에 덮거나 잔디에 깔 수 있는 천이에요. 깔개로 쓰는 담요는 picnic blanket이라고도 해요.",
    term: "sheet",
    difference: "침대에 까는 얇은 천이에요. 호텔에서 추워서 덮을 것이 더 필요할 때는 담요를 부탁하는 편이 정확해요.",
  },
  v161: {
    usage: "물을 틀거나 잠글 때 돌리는 부분을 가리켜요. 물이 한 방울씩 계속 새면 a dripping faucet이라고 해요.",
    term: "sink",
    difference: "수도꼭지 아래에서 물을 받아 쓰는 곳이에요. 물이 고여 빠지지 않으면 이쪽의 배수구를 확인하게 돼요.",
  },
  v162: {
    usage: "버릴 물건을 통틀어 말하는 셀 수 없는 명사예요. 봉투 수를 셀 때는 two bags of trash처럼 말해요.",
    term: "litter",
    difference: "길이나 공원에 함부로 버린 쓰레기에 잘 어울려요. 집 안 쓰레기통에 모아 둔 쓰레기는 보통 trash라고 해요.",
  },
  v163: {
    usage: "양쪽 날을 한 쌍으로 봐서 “These scissors are sharp.”처럼 복수 동사를 써요.",
    term: "a pair of scissors",
    difference: "한 자루를 셀 때는 주어의 중심이 pair가 돼요. “This pair is sharp.”처럼 단수 동사를 써요.",
  },
  v164: {
    usage: "이미 준비한 음식 중 식사를 마치고 남은 몫이에요. 다음 끼니에 다시 먹을 수 있다는 느낌도 담겨요.",
    term: "food scraps",
    difference: "채소 껍질이나 접시에 남은 작은 음식 조각을 가리켜요. 따로 보관해 뒀다가 한 끼로 먹을 음식과는 쓰임이 달라요.",
  },
  v165: {
    usage: "얼마나 넣을지 물을 때는 양으로 보아 how much detergent라고 해요. 한 병을 살 때는 a bottle of detergent라고 할 수 있어요.",
    term: "fabric softener",
    difference: "빨래를 부드럽게 해 주는 섬유 유연제예요. 때를 빼는 역할은 세제가 해요.",
  },
  v166: {
    usage: "물이 빠져나가는 입구를 가리켜요. 배수구가 막혀 물이 고이면 “The drain is clogged.”라고 해요.",
    term: "pipe",
    difference: "벽 안이나 바닥 밑으로 물을 보내는 관이에요. 배수구 바로 아래로 이어지는 관은 drainpipe라고도 해요.",
  },
  v167: {
    usage: "충전할 곳을 찾을 때 쓰는 말이에요. 전기 제품의 선을 꽂는 곳이라는 점을 분명히 하려면 power outlet이라고 해요.",
    term: "plug",
    difference: "전선 끝에 달려 콘센트에 꽂는 부분이에요. 벽에 있는 쪽은 outlet이고 손으로 잡고 꽂는 쪽은 plug예요.",
  },
  v168: {
    usage: "영국에서는 차 한잔하자며 물부터 올릴 때 “I’ll put the kettle on.”이라고 흔히 말해요.",
    term: "pot",
    difference: "수프를 끓이거나 파스타를 삶는 냄비도 가리키는 말이에요. 물을 끓여 따르는 주전자는 kettle이 정확해요.",
  },
  v169: {
    usage: "보통 의도치 않게 음료가 컵 밖으로 흘러나온 상황에 써요. 소금이나 쌀처럼 작은 알갱이를 쏟을 때도 쓸 수 있어요.",
    term: "pour",
    difference: "컵에 물을 따라 주듯 액체를 한 곳에서 다른 곳으로 붓는 동작이에요. 커피를 따르다가 실수로 흘린 부분은 spill로 표현해요.",
  },
  v170: {
    usage: "나가서 처리할 일이 하나라면 run an errand라고 해요. 여러 곳을 들를 때는 run a few errands가 자연스러워요.",
    term: "chores",
    difference: "설거지나 청소처럼 정기적으로 해야 하는 집안일을 말할 때 자주 써요.",
  },
  v171: {
    usage: "물줄기에 대고 씻을 때 rinse under running water라고 해요. 컵 안쪽을 헹구는 동작은 rinse out a cup이라고도 해요.",
    term: "soak",
    difference: "때가 불거나 물이 배도록 한동안 담가 두는 동작이에요. 흐르는 물에 짧게 헹구는 동작과 구분해요.",
  },
  v172: {
    usage: "종이나 천의 한쪽을 다른 쪽에 포개는 동작이에요. 반으로 접을 때는 fold in half라고 해요.",
    term: "roll up",
    difference: "수건이나 포스터를 둥글게 마는 동작이에요. 접는 자국을 남기고 싶지 않을 때 이렇게 말아 두곤 해요.",
  },
  v173: {
    usage: "전선을 어디서 뽑는지도 말하려면 unplug the charger from the wall처럼 from 뒤에 연결된 곳을 붙여요.",
    term: "plug in",
    difference: "기기를 연결하는 반대 동작이에요. 대명사를 쓸 때는 plug it in, unplug it처럼 어순이 달라져요.",
  },
  v174: {
    usage: "제자리를 찾지 못한 물건이 쌓여 공간이 좁고 산만하게 느껴질 때 써요. 내다 버릴 물건일 필요는 없어요.",
    term: "mess",
    difference: "어질러진 상태를 더 넓게 가리켜요. 커피 한 잔을 쏟아서 생긴 엉망인 상태에도 쓸 수 있어요.",
  },
  v175: {
    usage: "얼었던 식품이 본래의 부드러운 상태로 돌아오는 과정에 잘 어울려요. 냉동실에서 꺼낸 고기가 그 예예요.",
    term: "melt",
    difference: "고체가 액체로 변할 때 써요. 얼음이나 버터가 녹아 흐르는 모습을 떠올려 보세요.",
  },
  v176: {
    usage: "원두나 과자에 공기가 닿지 않게 보관할 때 흔히 써요. 밀폐 용기는 an airtight container라고 해요.",
    term: "tightly closed",
    difference: "뚜껑을 단단히 닫았다는 뜻이에요. 공기가 전혀 드나들지 않는다는 보장까지 담기진 않아요.",
  },
  v177: {
    usage: "냉장 보관이나 빠른 배송이 필요한 물품을 안내할 때 자주 보여요. 상자 겉면의 표시로도 쓰여요.",
    term: "expired",
    difference: "표시된 기한이 이미 지났다는 말이에요. 상하기 쉬운 식품도 막 포장했을 때는 기한이 넉넉할 수 있어요.",
  },
  v178: {
    usage: "덜 마른 수건이나 욕실에서 곰팡이 냄새가 난다면 “It smells like mildew.”라고 해요. 눈에 보이지 않을 때도 쓸 수 있어요.",
    term: "musty",
    difference: "오랫동안 환기하지 않은 방이나 오래된 책에서 나는 퀴퀴한 냄새를 묘사하는 형용사예요.",
  },
  v179: {
    usage: "가방의 천이나 바닥재가 오래도록 제 기능을 하는지 설명할 때 써요. 가볍고 얇은 소재도 내구성이 좋을 수 있어요.",
    term: "wear-resistant",
    difference: "마찰을 받아도 잘 닳지 않는다는 구체적인 특징을 말해요. 오래 써도 튼튼하다는 성질을 두루 가리킬 때는 durable이 어울려요.",
  },
  v180: {
    usage: "유효기간이 남은 여권은 a valid passport라고 해요. 입국 전에 남은 유효기간을 확인할 때 자주 보는 표현이에요.",
    term: "visa",
    difference: "방문할 나라에서 정해진 목적과 기간에 맞춰 발급하는 비자예요. 여권이 있어도 방문지에 따라 별도로 필요할 수 있어요.",
  },
  v181: {
    usage: "기차에 오르기 위해 기다리는 곳이에요. 번호로 안내할 때는 platform three처럼 번호를 뒤에 붙여요.",
    term: "track",
    difference: "기차가 다니는 선로예요. 미국의 일부 역에서는 승강장 대신 선로 번호로 타는 곳을 안내해요.",
  },
  v182: {
    usage: "교통수단을 이용하거나 공연장에 들어갈 수 있는 표예요. 종이 표와 휴대전화로 받은 전자 표에 모두 쓸 수 있어요.",
    term: "boarding pass",
    difference: "항공편에 체크인한 뒤 받는 탑승권이에요. 항공권을 구매한 다음 실제로 탑승할 때 제시해요.",
  },
  v183: {
    usage: "길이나 지역의 배치를 그림으로 보여 줘요. 어느 지역의 지도인지 말할 때는 a map of Seoul처럼 of를 넣어요.",
    term: "directions",
    difference: "목적지까지 가는 순서와 길을 알려 주는 안내예요. 지도가 없어도 말로 알려 줄 수 있어요.",
  },
  v184: {
    usage: "호텔에서 수건을 더 부탁할 때는 extra towels라고 해요. 이미 쓴 수건을 바꾸고 싶을 때는 fresh towels가 잘 어울려요.",
    term: "napkin",
    difference: "식사할 때 입이나 손을 닦는 냅킨이에요. 손을 씻고 물기를 닦을 때는 보통 수건을 써요.",
  },
  v185: {
    usage: "건물뿐 아니라 공원이나 행사장으로 들어가는 지점도 가리켜요. 정문에서 약속을 잡을 때는 at the main entrance라고 해요.",
    term: "door",
    difference: "직접 여닫는 문이에요. 넓은 공원의 입구처럼 실제 문이 없어도 entrance라고 할 수 있어요.",
  },
  v186: {
    usage: "길 안내에서 출구를 이용하라고 할 때는 take the exit이라고 해요. 고속도로에서 빠져나가는 길에도 같은 표현을 써요.",
    term: "way out",
    difference: "일상 대화에서 밖으로 나가는 길을 물을 때 자연스러워요. 곤란한 상황에서 벗어날 방법에도 쓸 수 있어요.",
  },
  v187: {
    usage: "손님이 고를 수 있는 음식의 목록이에요. 주문하기 전에 “Can I see the menu?”라고 부탁해 보세요.",
    term: "dish",
    difference: "메뉴판에서 고른 요리 한 가지예요. 식당의 대표 요리는 signature dish라고 해요.",
  },
  v188: {
    usage: "공항과 호텔 사이처럼 짧은 구간을 반복해서 운행하는 교통편이에요. 배차 간격은 “How often does it run?”이라고 물어봐요.",
    term: "pickup",
    difference: "약속한 장소로 데리러 오는 서비스예요. 미리 도착 시간을 정해 두고 한 번만 이용하는 경우에도 써요.",
  },
  v189: {
    usage: "택시나 기차 같은 교통수단을 이용하는 대가로 내는 돈이에요. 편도 요금만 물을 때는 the one-way fare라고 해요.",
    term: "fee",
    difference: "예약이나 수하물 위탁 같은 서비스에 내는 돈이에요. 표에 적힌 운임 외에 별도로 붙을 수 있어요.",
  },
  v190: {
    usage: "가운데 섬을 따라 돌다가 원하는 방향으로 빠져나가는 교차로예요. 길 안내에서는 at the roundabout이 위치를 알려 줘요.",
    term: "intersection",
    difference: "두 길 이상이 만나는 곳을 두루 가리켜요. 신호등이 있는 일반 사거리에도 쓰는 넓은 말이에요.",
  },
  v191: {
    usage: "한 교통편에서 내려 다음 교통편으로 갈아타는 동작이에요. 한 장의 표로 환승할 수 있는지 물을 때도 써요.",
    term: "change trains",
    difference: "기차에서 다른 기차로 갈아탄다는 말이에요. 버스에서 지하철로 갈아탈 때는 transfer to the subway가 더 구체적이에요.",
  },
  v192: {
    usage: "다리나 터널을 통과하거나 특정 도로를 이용할 때 부과되는 요금이에요. 통행료가 없는 길은 a toll-free road라고 해요.",
    term: "fare",
    difference: "버스나 택시를 타는 승객이 내는 운임이에요. 택시를 타고 유료 도로를 지나면 통행료가 별도로 붙을 수도 있어요.",
  },
  v193: {
    usage: "일정 시간 물건을 빌려 쓰는 서비스에 잘 어울려요. rental car처럼 앞에 붙이면 빌려 쓰는 차를 가리켜요.",
    term: "rent",
    difference: "동사로는 돈을 내고 빌리는 행동을 나타내요. 명사로는 집이나 사무실에 매달 내는 임대료를 흔히 뜻해요.",
  },
  v194: {
    usage: "입국할 때 가져온 물건이나 신고할 품목을 확인하는 곳이에요. 세관 절차를 마치는 일은 clear customs라고 해요.",
    term: "immigration",
    difference: "여권과 입국 자격 등을 확인하는 입국 심사예요. 공항에서 짐을 신고하는 세관 절차와 구분해요.",
  },
  v195: {
    usage: "어떤 장소나 경험을 떠올리게 해 주는 물건이에요. 돈을 주고 산 물건 외에 보관해 둔 입장권도 기념품이 될 수 있어요.",
    term: "gift",
    difference: "다른 사람에게 준다는 점이 중요한 선물이에요. 여행에서 산 기념품을 자신이 간직할 수도 있어요.",
  },
  v196: {
    usage: "길을 따라 어디에서 꺾을지 같은 구체적인 이동 방법을 말해요. 목적지는 directions to the station처럼 붙여요.",
    term: "a sense of direction",
    difference: "길을 찾는 감각이에요. 길눈이 어둡다면 “I have a poor sense of direction.”이라고 할 수 있어요.",
  },
  v197: {
    usage: "기기와 연결 방식이 맞지 않을 때 사이에 끼워 주는 장치예요. 모음 소리로 시작하므로 하나를 가리킬 때 an adapter라고 해요.",
    term: "voltage converter",
    difference: "전압을 바꿔 주는 장치예요. 여행지에서 필요한 기능이 전압 변환이라면 이 표현을 찾아보세요.",
  },
  v198: {
    usage: "공사 때문에 돌아가는 길에도, 중간에 호수를 보러 잠깐 경로를 바꾼 경우에도 써요. 우회한 이유를 덧붙이면 뜻이 분명해져요.",
    term: "shortcut",
    difference: "시간이나 거리를 줄이려고 택한 지름길이에요. 우회하면 오히려 원래 경로보다 더 멀어질 수도 있어요.",
  },
  v199: {
    usage: "눈앞에 아름다운 풍경이 펼쳐지는 길이나 장소를 묘사해요. scenic drive라고 하면 경치를 즐기며 차를 타고 가는 느낌이에요.",
    term: "scenery",
    difference: "눈에 보이는 풍경 자체를 가리키는 명사예요. 경치가 아름답다고 할 때 beautiful scenery라고 해요.",
  },
  v200: {
    usage: "여행지에서 무엇을 할지 이야기하며 일정을 추가할 때는 add a stop to the itinerary라고 해요.",
    term: "timetable",
    difference: "기차나 버스가 언제 출발하고 도착하는지 정리한 시간표예요. 여행 중 이동 시간을 확인할 때 찾아봐요.",
  },
  v201: {
    usage: "숙박이 요금에 포함되는지 묻거나 머무를 곳을 알아볼 때 써요. 호텔과 기숙사 등 여러 숙소를 두루 가리킬 수 있어요.",
    term: "room",
    difference: "방 한 칸을 예약할 때 쓰기 좋은 말이에요. 방 두 개는 two rooms처럼 수를 바로 붙일 수 있어요.",
  },
  v202: {
    usage: "호텔에서 손님에게 별도 요금을 받지 않고 제공하는 조식이나 음료를 안내할 때 자주 보여요. 정중하게 대접하는 느낌이 있어요.",
    term: "included",
    difference: "지불한 금액에 이미 들어 있다는 뜻이에요. 패키지 가격에 식사비가 포함됐을 때도 이 말을 써요.",
  },
  v203: {
    usage: "심야 운행이나 주말 배송처럼 특정 조건에서 요금이 더 붙을 때 써요. 추가 금액은 a surcharge of ten dollars처럼 나타내요.",
    term: "deposit",
    difference: "물건을 빌리거나 방을 예약할 때 미리 맡겨 두는 돈이에요. 조건에 따라 돌려받거나 최종 결제액에서 빠지기도 해요.",
  },
  v204: {
    usage: "목적지까지 갈 수 있는지, 시설을 이용할 수 있는지를 표현해요. 휠체어로 출입할 수 있는지도 이 말로 확인해요.",
    term: "available",
    difference: "원하는 때에 이용할 수 있는 여유가 있는지를 나타내요. 휠체어로 들어갈 수 있는 방도 예약이 꽉 찼다면 이용할 수 없어요.",
  },
  v205: {
    usage: "내가 맡은 근무 시간에 대신 일해 달라고 부탁할 때는 “Can you cover my shift?”라고 해요.",
    term: "work schedule",
    difference: "한 주에 어느 날 몇 시에 일하는지 정리한 근무표예요. 근무표 한 장에 여러 사람의 근무 시간대가 담길 수 있어요.",
  },
  v206: {
    usage: "업무를 맡고 끝내는 과정에서 자주 쓰는 말이에요. assign a task는 일을 맡기고 complete a task는 그 일을 마치는 거예요.",
    term: "project",
    difference: "여러 단계를 거쳐 달성하는 더 큰 규모의 일을 가리켜요. 새 매장을 여는 프로젝트 안에 간판을 주문하는 과제가 있을 수 있어요.",
  },
  v207: {
    usage: "문서나 사진처럼 이름을 붙여 저장하는 자료 하나를 가리켜요. 메일에 첨부할 때는 attach a file이라고 해요.",
    term: "folder",
    difference: "여러 파일을 분류해 넣어 두는 공간이에요. 한 폴더에 보고서와 사진을 함께 담을 수 있어요.",
  },
  v208: {
    usage: "법률 상담을 맡기거나 디자인을 의뢰할 때처럼 담당자와 관계를 맺고 서비스를 받는 쪽이에요. 한 회사 전체가 고객일 수도 있어요.",
    term: "customer",
    difference: "가게에서 물건을 사거나 식당에서 주문하는 손님처럼 구매자라는 점을 강조할 때 자연스러워요.",
  },
  v209: {
    usage: "채용 조건을 이야기할 때 많이 쓰는 말이에요. 처음 입사할 때의 급여는 starting salary, 급여 범위는 salary range라고 해요.",
    term: "hourly wage",
    difference: "한 시간 일할 때 받는 금액이에요. 정해진 기간마다 받는 급여와 달리 일한 시간에 따라 총액이 달라질 수 있어요.",
  },
  v210: {
    usage: "동료와 의논할 시간을 따로 잡을 때는 set up a meeting이라고 해요. 둘이서만 만나는 짧은 업무 회의에도 쓸 수 있어요.",
    term: "appointment",
    difference: "병원 진료나 상담을 받으려고 미리 정한 약속에 자주 써요. 상대를 밝힐 때는 an appointment with my doctor처럼 말해요.",
  },
  v211: {
    usage: "업무에 필요한 기술이나 절차를 익히는 과정이에요. 장비를 직접 다뤄 보며 익히는 교육은 hands-on training이라고 해요.",
    term: "orientation",
    difference: "처음 온 사람에게 조직이나 시설의 이용 방법을 소개하는 자리예요. 이후에 직무 교육이 따로 이어질 수 있어요.",
  },
  v212: {
    usage: "기입할 항목과 형식이 정해진 문서예요. 종이에 적든 웹사이트에서 입력하든 제출할 때는 submit the form이라고 해요.",
    term: "application",
    difference: "어떤 자격이나 자리를 신청하는 행위 또는 신청 자료를 가리켜요. 신청할 때 작성하는 서식은 application form이에요.",
  },
  v213: {
    usage: "아직 내용을 고칠 수 있는 단계의 문서예요. 동료에게 의견을 부탁하며 “This is still a draft.”라고 미리 알려 줄 수 있어요.",
    term: "final version",
    difference: "의견을 반영하고 수정을 마친 최종본이에요. 초안을 여러 번 고친 뒤에 나오는 결과물을 가리켜요.",
  },
  v214: {
    usage: "회의에서 다룰 주제는 on the agenda라고 해요. 그 주제가 오늘 회의 안건에 없다면 “It’s not on the agenda.”라고 말할 수 있어요.",
    term: "minutes",
    difference: "회의에서 실제로 논의하고 결정한 사항을 정리한 회의록이에요. 회의 전에 공유하는 안건 목록과 구분해요.",
  },
  v215: {
    usage: "거래한 품목과 청구 금액을 적어 상대방에게 보내는 문서예요. 발행할 때는 issue an invoice, 대금을 낼 때는 pay an invoice라고 해요.",
    term: "bill",
    difference: "식당 계산서나 매달 내는 전기 요금 고지서처럼 일상에서 받는 청구서에도 흔히 써요.",
  },
  v216: {
    usage: "업체에 일을 맡기기 전에 그 조건으로 얼마를 받는지 제시해 달라고 할 때 써요. 견적에 무엇이 포함되는지도 확인해 보세요.",
    term: "estimate",
    difference: "현재 정보로 가늠한 예상 금액이에요. 실제 작업량에 따라 가격이 달라질 수 있다는 여지를 남겨요.",
  },
  v217: {
    usage: "이미 한 일이나 만든 결과물을 보고 주는 반응이에요. 발표나 보고서처럼 의견을 받고 싶은 대상은 on 뒤에 붙여요.",
    term: "advice",
    difference: "앞으로 무엇을 하면 좋을지 제안하는 조언이에요. 발표를 준비하기 전에도 조언을 구할 수 있어요.",
  },
  v218: {
    usage: "정해진 시각이나 참석 여부가 맞는지 분명한 답을 받고 싶을 때 쓰는 말이에요. 예약 확인 메일에서도 자주 보여요.",
    term: "check",
    difference: "사실이 맞는지 살펴보는 과정에 초점이 있어요. 일정을 먼저 살펴본 뒤 상대에게 확답을 줄 수 있어요.",
  },
  v219: {
    usage: "새로운 의견이나 상황을 반영해 기존 안을 고쳐요. 글의 구성뿐 아니라 예산이나 목표를 조정할 때도 쓸 수 있어요.",
    term: "proofread",
    difference: "문서를 내기 전에 맞춤법과 오타 등을 살펴보는 일이에요. 글의 주장이나 구성을 바꾸는 작업은 revise가 더 잘 맞아요.",
  },
  v220: {
    usage: "사람들이 새 서비스나 제품을 이용할 수 있게 공개하는 순간에 자주 써요. 출시 날짜는 launch date라고 해요.",
    term: "announce",
    difference: "소식을 공식적으로 알리는 일이에요. 다음 달에 출시할 제품을 오늘 미리 발표할 수도 있어요.",
  },
  v221: {
    usage: "여러 일이 있을 때 무엇부터 처리해야 할지 이야기하는 말이에요. 최우선 과제라면 top priority라고 강조해요.",
    term: "deadline",
    difference: "일을 마쳐야 하는 기한이에요. 마감이 가장 이른 일과 가장 중요한 일이 서로 다를 수도 있어요.",
  },
  v222: {
    usage: "권한을 가진 사람이 진행해도 좋다고 허락할 때 써요. 승인을 기다리는 요청은 waiting for approval이라고 표현해요.",
    term: "review",
    difference: "내용을 검토하는 단계예요. 검토 결과에 따라 승인하거나 수정을 요청할 수 있어요.",
  },
  v223: {
    usage: "교통비나 숙박비처럼 실제로 지출한 항목 하나를 말할 때도 써요. 여러 경비를 정리해 제출하는 문서는 expense report예요.",
    term: "budget",
    difference: "미리 정해 둔 예산이에요. 출장이 끝나면 실제로 쓴 경비가 예산 안에 들어오는지 확인할 수 있어요.",
  },
  v224: {
    usage: "자신이 책임지고 있는 업무의 일부나 결정 권한을 다른 사람에게 맡길 때 어울려요. 함께 일하는 팀을 관리할 때 자주 써요.",
    term: "assign",
    difference: "처음부터 담당자를 정해 역할이나 일을 배정할 때도 써요. 원래 내 일이었다는 뜻은 담기지 않아요.",
  },
  v225: {
    usage: "방금 들은 설명에서 어느 부분이 불분명한지 짚어 다시 물을 때 좋아요. 마감 시각이 모호하면 “Could you clarify the deadline?”이라고 해요.",
    term: "repeat",
    difference: "잘 못 들은 말을 그대로 한 번 더 들려 달라는 요청에 어울려요. 뜻을 더 풀어 설명해 달라는 요청과는 달라요.",
  },
  v226: {
    usage: "승인 절차나 가입 과정처럼 여러 단계가 연결된 업무를 더 매끄럽게 바꿀 때 어울려요. 같은 정보를 두 번 입력하는 일을 없애는 게 한 예예요.",
    term: "automate",
    difference: "사람이 하던 일을 기계나 프로그램이 처리하게 만드는 거예요. 자동화하지 않고 서류만 줄여도 절차를 간소화할 수 있어요.",
  },
  v227: {
    usage: "예상 밖의 사태가 생길 가능성을 염두에 둘 때 쓰는 말이에요. 대비용으로 남겨 두는 자금은 contingency fund라고 해요.",
    term: "emergency",
    difference: "즉시 대처해야 하는 긴급 상황이에요. 미리 대비하는 모든 상황이 긴급한 사태로 이어지지는 않아요.",
  },
  v228: {
    usage: "일정 기간에 직원이 얼마나 자주 바뀌는지 말해요. high turnover라면 직원을 자주 새로 뽑아야 할 수 있어요.",
    term: "retention",
    difference: "기존 직원이 계속 근무하도록 유지하는 데 초점이 있어요. 오래 근무하는 직원이 많을수록 직원 유지율이 높아져요.",
  },
  v229: {
    usage: "같은 건물의 위층이나 아래층 주민도 이렇게 불러요. 몇 집 건너 사는 이웃은 a neighbor down the street라고 할 수 있어요.",
    term: "neighborhood",
    difference: "사람들이 모여 사는 동네예요. 이웃 한 사람을 만났다면 neighbor, 주변 지역을 둘러봤다면 neighborhood를 써요.",
  },
  v230: {
    usage: "부모님의 형제자매가 낳은 자녀를 가리켜요. 어느 쪽 사촌인지 덧붙이려면 a cousin on my mom’s side처럼 말해요.",
    term: "sibling",
    difference: "나의 형제나 자매 한 명을 가리켜요. 가족 관계를 영어로 소개할 때 사촌과 구분해요.",
  },
  v231: {
    usage: "같이 사는 사람과 월세나 집안일을 나누는 상황에 잘 어울려요. 함께 사는 사람을 구하면 “I’m looking for a roommate.”라고 해요.",
    term: "housemate",
    difference: "한집에서 산다는 점을 분명히 해요. 침실 하나를 함께 쓴다고 오해할까 봐 걱정될 때 쓸 수 있어요.",
  },
  v232: {
    usage: "함께 하자고 권할 행동은 invite someone to join us처럼 사람 뒤에 to와 동사를 붙여 말할 수 있어요.",
    term: "invitation",
    difference: "초대 자체나 초대장을 뜻하는 명사예요. 친구를 초대하는 행동은 invite, 초대장을 보내는 일은 send an invitation이라고 해요.",
  },
  v233: {
    usage: "앞으로 하겠다고 한 일에 책임을 진다는 느낌이 있어요. 약속을 지키면 keep a promise, 어기면 break a promise라고 해요.",
    term: "plan",
    difference: "어떻게 할지 미리 세운 계획이에요. 계획이 있다고 해서 꼭 누군가에게 그렇게 하겠다고 다짐한 것은 아니에요.",
  },
  v234: {
    usage: "내가 초대받은 자리에 동반자를 데려가도 되는지 물을 때도 써요. 호텔에서는 객실에 묵는 사람을 가리키기도 해요.",
    term: "host",
    difference: "손님을 맞이하는 주인이나 행사를 진행하는 사람이에요. 한 행사에서 초대하는 쪽과 초대받은 쪽을 구분할 수 있어요.",
  },
  v235: {
    usage: "상대가 제대로 행동하거나 판단할 거라고 믿는 마음을 나타내요. “I trust your judgment.”라고 하면 상대의 판단을 존중하는 느낌도 줘요.",
    term: "believe",
    difference: "“I believe you.”는 상대가 지금 하는 말을 사실로 받아들인다는 뜻이에요. “I trust you.”는 그 사람에 대한 신뢰를 더 넓게 표현해요.",
  },
  v236: {
    usage: "아는 사람이 한정돼 있고 남에게 알리지 않으려는 내용이에요. 둘 사이에만 간직하고 싶을 때는 “It’s our little secret.”이라고 할 수 있어요.",
    term: "surprise",
    difference: "예상하지 못한 일이나 선물을 말해요. 깜짝 선물은 주기 전까지 비밀로 해 두기도 해요.",
  },
  v237: {
    usage: "직장이나 공식적인 자리에서 무엇을 잘못했는지 밝히며 사과하기에 어울려요. “I apologize for the delay.”는 지연에 대해 사과하는 말이에요.",
    term: "I’m sorry",
    difference: "일상에서 짧게 사과할 때 자주 써요. 상대가 힘든 일을 겪었다는 이야기에 안타까움을 전할 때도 쓸 수 있어요.",
  },
  v238: {
    usage: "처음 만나는 두 사람이 서로 알게 해 줄 때 쓰는 말이에요. 자기소개를 할 때는 “Let me introduce myself.”라고 시작할 수 있어요.",
    term: "meet",
    difference: "소개를 통해 실제로 상대를 만나는 쪽에서 써요. 친구가 두 사람을 소개해 주면 두 사람은 서로 처음 만나게 돼요.",
  },
  v239: {
    usage: "누군가의 잘못에 대해 품었던 원망을 내려놓는다는 뜻이에요. 스스로를 용서할 때는 forgive myself라고 해요.",
    term: "forget",
    difference: "기억에서 사라지거나 잊어버린다는 뜻이에요. 상대를 용서해도 무슨 일이 있었는지 기억할 수 있어요.",
  },
  v240: {
    usage: "상대의 결정에 힘을 실어 주거나 필요한 도움을 줄 때 써요. “How can I support you?”는 어떤 도움이 필요한지 상대에게 먼저 묻는 말이에요.",
    term: "encourage",
    difference: "용기를 북돋아 어떤 일을 해 보도록 격려하는 데 초점이 있어요. 비용을 내 주는 등 실질적인 도움까지 포괄할 때는 support가 어울려요.",
  },
  v241: {
    usage: "사람 외에 사생활이나 시간도 목적어로 올 수 있어요. 누군가의 시간을 존중한다는 말에는 함부로 시간을 빼앗지 않겠다는 뜻이 담겨요.",
    term: "admire",
    difference: "상대의 능력이나 행동에 감탄하며 우러러본다는 뜻이에요. 예를 들어 “I admire your courage.”는 상대의 용기에 감탄하는 말이에요.",
  },
  v242: {
    usage: "조언은 양으로 보아 some advice라고 해요. 조언 한 가지를 셀 때는 a piece of advice라고 표현해요.",
    term: "suggestion",
    difference: "한 가지 제안은 a suggestion처럼 바로 셀 수 있어요. 회의에서 가능한 방법을 여럿 제안할 때도 쓰기 좋아요.",
  },
  v243: {
    usage: "의무가 없는데도 상대를 위해 해 주는 도움에 잘 어울려요. 나중에 그 호의를 갚을 때는 return the favor라고 해요.",
    term: "request",
    difference: "무언가를 해 달라는 요청 자체예요. 회사에 서류를 요청하는 것처럼 절차에 따른 일에도 써요.",
  },
  v244: {
    usage: "감정을 숨기지 않고 털어놓거나 사실대로 대답할 때 써요. To be honest로 말을 열면 조심스럽게 속내를 밝히는 느낌이 나요.",
    term: "blunt",
    difference: "표현을 돌리지 않고 직설적으로 말한다는 뜻이에요. 사실을 말하더라도 듣는 사람에게는 다소 무뚝뚝하게 들릴 수 있어요.",
  },
  v245: {
    usage: "도움이나 약속 이행을 기대하고 맡길 때 써요. “You can rely on me.”라고 하면 내가 맡겠다고 상대를 안심시키는 느낌이에요.",
    term: "ask for help",
    difference: "도움을 요청하는 행동이에요. 직접 부탁하지 않아도 늘 곁에서 돕는 사람에게 의지할 수 있어요.",
  },
  v246: {
    usage: "상대가 의도한 뜻과 다르게 받아들일 때 써요. “Did I misunderstand?”라고 물으면 내 해석이 맞는지 부드럽게 확인할 수 있어요.",
    term: "mishear",
    difference: "말소리를 잘못 들었다는 뜻이에요. 정확히 들었어도 농담을 진담으로 받아들였다면 misunderstand가 어울려요.",
  },
  v247: {
    usage: "원하는 것이 다를 때 양쪽이 조금씩 양보해서 만든 합의안이에요. 양쪽 모두에게 완벽한 결과일 필요는 없어요.",
    term: "agreement",
    difference: "서로 의견이 일치하거나 합의한 결과를 폭넓게 가리켜요. 처음부터 뜻이 같아서 양보할 필요가 없을 때도 써요.",
  },
  v248: {
    usage: "사람 사이에서 어디까지 편하게 받아들일 수 있는지를 말해요. 상대가 그 선을 넘었을 때는 cross a boundary라고 해요.",
    term: "rule",
    difference: "어떤 행동을 하거나 하지 말아야 한다고 정해 놓은 규칙이에요. 개인이 편하게 느끼는 선은 사람마다 다를 수 있어요.",
  },
  v249: {
    usage: "내 취향을 기억해 골라 준 선물처럼 상대의 세심한 배려가 느껴질 때 써요. 선물 자체와 선물을 고른 사람 모두를 꾸밀 수 있어요.",
    term: "generous",
    difference: "돈이나 시간 등을 아낌없이 내어 준다는 뜻이에요. 작은 선물에도 세심한 마음을 담을 수 있어요.",
  },
  v250: {
    usage: "쉽게 꺼내기 어려운 걱정이나 비밀을 누군가에게만 말할 때 어울려요. 상대가 그 이야기를 지켜 줄 거라는 믿음이 담겨요.",
    term: "talk to",
    difference: "어떤 이야기를 나누든 상대방과 대화한다는 뜻으로 폭넓게 써요. 사적인 이야기를 털어놓았다는 뜻까지 담기진 않아요.",
  },
  v251: {
    usage: "만나면 인사를 나누는 정도의 관계에 잘 어울려요. 두 사람이 공통으로 아는 지인은 a mutual acquaintance라고 해요.",
    term: "close friend",
    difference: "서로 가깝게 지내며 속이야기도 나눌 만한 친구예요. 알고 지낸 기간이 길다고 해서 꼭 친한 사이는 아니에요.",
  },
  v252: {
    usage: "상대의 감정이나 처지를 헤아리며 들어 주는 태도를 말해요. listen with empathy는 상대가 무엇을 느끼는지 살피며 듣는 거예요.",
    term: "sympathy",
    difference: "상대가 겪은 어려움을 안타깝게 여기고 위로하는 마음을 표현할 때 잘 어울려요.",
  },
  v253: {
    usage: "노력한 결과가 뿌듯하거나 가까운 사람이 한 일을 자랑스럽게 여길 때 써요. “I’m proud of you.”는 따뜻한 격려가 될 수 있어요.",
    term: "satisfied",
    difference: "결과가 기대에 맞아 만족한다는 뜻이에요. 그 과정과 성취가 뿌듯하다는 마음을 담을 때는 proud가 잘 어울려요.",
  },
  v254: {
    usage: "누군가와 마음을 나누고 싶지만 그럴 상대가 없어 허전할 때 써요. 사람이 많은 자리에서도 이런 기분이 들 수 있어요.",
    term: "homesick",
    difference: "떠나온 집이나 고향이 그립다는 뜻이에요. 타지에서 친구들과 즐겁게 지내면서도 느낄 수 있는 감정이에요.",
  },
  v255: {
    usage: "할 일이 없거나 같은 일이 반복돼 흥미가 떨어질 때 써요. “I’m bored.”는 같이 할 만한 일을 찾는 말이 되기도 해요.",
    term: "tired of",
    difference: "반복되는 일에 질렸다는 뜻이에요. 지루함보다 더는 참기 힘들다는 짜증이 묻어날 수 있어요.",
  },
  v256: {
    usage: "기다리던 여행이나 무대처럼 생각만 해도 기분이 들뜰 때 써요. 다시 만나서 신이 난다면 “I’m excited to see you again.”이라고 해요.",
    term: "looking forward to",
    difference: "앞으로 있을 일을 즐겁게 기다린다는 말이에요. 업무 메일에서 만남에 대한 기대를 차분하게 전할 때도 어울려요.",
  },
  v257: {
    usage: "낯선 사람 앞에서 선뜻 말을 못 하거나 주목받는 것이 쑥스러울 때 써요. 평소 성격과 순간적인 반응에 모두 어울려요.",
    term: "quiet",
    difference: "말수가 적거나 조용하다는 뜻이에요. 말을 별로 하지 않는 이유가 수줍음인지는 이 단어만으로 알 수 없어요.",
  },
  v258: {
    usage: "좋지 않은 일이 생길까 봐 신경 쓰이는 마음이에요. 연락이 끊겼던 친구에게 “I was worried about you.”라고 말할 수 있어요.",
    term: "concerned",
    difference: "걱정되는 문제를 차분히 제기할 때도 자주 써요. 회의에서 일정에 대한 우려를 전할 때 잘 어울려요.",
  },
  v259: {
    usage: "급한 상황에서도 당황하지 않고 목소리나 행동이 안정돼 있을 때 어울려요. 차분한 목소리는 a calm voice라고 해요.",
    term: "quiet",
    difference: "소리가 작거나 말수가 적다는 뜻이에요. 큰 목소리로 지시를 내리면서도 침착함을 유지할 수 있어요.",
  },
  v260: {
    usage: "어떤 것이 흥미로워 더 알고 싶은 마음이에요. 질문한 이유를 가볍게 설명할 때 “I was just curious.”라고 덧붙일 수 있어요.",
    term: "nosy",
    difference: "다른 사람의 사적인 일에 지나치게 관심을 보인다는 느낌이 있어요. 상대에게 직접 쓰면 무례하게 들릴 수 있어요.",
  },
  v261: {
    usage: "검사 결과를 듣거나 잃어버린 물건을 찾은 순간처럼 긴장이 풀리는 변화를 담아요. “I’m so relieved.”는 이제야 마음이 놓인다는 말이에요.",
    term: "relaxed",
    difference: "몸과 마음이 편안한 상태를 두루 가리켜요. 그전에 걱정거리가 있었는지와 상관없이 쓸 수 있어요.",
  },
  v262: {
    usage: "다른 사람 앞에서 이름을 잘못 부르는 등 실수 때문에 얼굴이 화끈거릴 때 써요. 시선이 부담스러운 순간에도 잘 어울려요.",
    term: "ashamed",
    difference: "자기 행동이 옳지 않았다고 느끼며 부끄러워하는 마음이 더 강해요. 약속을 일부러 어긴 일이 한 예예요.",
  },
  v263: {
    usage: "다른 사람이 가진 것이 탐나거나 누군가의 관심을 빼앗긴 것 같을 때 써요. 부러움인지 질투인지는 말투와 상황을 함께 살펴요.",
    term: "envious",
    difference: "남이 가진 것을 자신도 갖고 싶다는 마음에 초점이 있어요. 연인의 관심을 잃을까 하는 질투에는 jealous가 더 잘 맞아요.",
  },
  v264: {
    usage: "결과를 기다리며 생각이 많아지고 마음이 조마조마할 때 써요. 원인을 주어로 두면 “Waiting makes me anxious.”처럼 말할 수 있어요.",
    term: "nervous",
    difference: "면접장에 들어가거나 발표를 시작하기 직전처럼 긴장이 몸으로 느껴질 때 특히 잘 어울려요.",
  },
  v265: {
    usage: "해낼 수 있다는 믿음이 있을 때 써요. “I’m confident we can do it.”이라고 하면 함께하는 사람에게도 확신을 전할 수 있어요.",
    term: "overconfident",
    difference: "실력이나 준비 정도에 비해 자신감이 지나친 상태예요. 자칫 방심할 수 있다는 부정적인 느낌이 있어요.",
  },
  v266: {
    usage: "여러 번 시도해도 같은 문제가 생기면 진전이 없어 답답해져요. 스스로에게 답답함을 느낄 때는 frustrated with myself라고 해요.",
    term: "annoyed",
    difference: "반복되는 소음처럼 거슬리는 일 때문에 짜증이 난 상태예요. 애쓰던 일이 막혔다는 뜻까지 들어 있지는 않아요.",
  },
  v267: {
    usage: "상대에게 미안하거나 스스로 잘못했다고 느껴 마음이 무거울 때 써요. 사소한 일에도 마음이 쓰인다면 “I feel a little guilty.”라고 해요.",
    term: "sorry",
    difference: "상대에게 미안하다고 직접 사과할 때 자주 써요. “I feel guilty.”는 내 마음에 남은 죄책감을 표현해요.",
  },
  v268: {
    usage: "무슨 말을 해야 할지 모르겠는 순간이나 대하기 곤란한 상황을 묘사해요. 대화가 뚝 끊겨 어색해지면 an awkward silence라고 해요.",
    term: "uncomfortable",
    difference: "마음이 불편할 때도 쓰지만 의자가 딱딱하거나 옷이 꽉 끼는 등 몸이 불편할 때도 자연스러워요.",
  },
  v269: {
    usage: "한꺼번에 밀려드는 것을 다 받아들이기 어렵다는 느낌이에요. 일의 양이나 선택지가 감당하기 힘들 만큼 많을 때 어울려요.",
    term: "busy",
    difference: "할 일이 많아 바쁘다는 뜻이에요. 일이 많아도 충분히 처리할 수 있다면 busy만으로 표현할 수 있어요.",
  },
  v270: {
    usage: "낯선 곳에서 지내다가 익숙한 음식이나 노래를 접하고 집 생각이 날 때 써요. 향수병이 들기 시작하면 get homesick이라고 해요.",
    term: "miss home",
    difference: "집이 그립다는 마음을 동사로 표현해요. “I miss home.”에서는 집이 그리움의 대상이라 home을 뒤에 바로 붙여요.",
  },
  v271: {
    usage: "제안이 왠지 꺼림칙할 때 “I feel uneasy about it.”이라고 말할 수 있어요. 반대한다는 결론을 내리기 전에 불편한 마음부터 전하는 말이에요.",
    term: "unsure",
    difference: "정보가 부족하거나 판단이 서지 않아 확신하지 못한다는 뜻이에요. 마음이 불편하다는 느낌이 꼭 따르지는 않아요.",
  },
  v272: {
    usage: "오래된 사진이나 음악 때문에 지난날의 즐거움과 아쉬움이 함께 떠오를 때 어울려요. 멀리 떠나지 않아도 느낄 수 있어요.",
    term: "homesick",
    difference: "지금 떨어져 있는 집이나 가족이 그리울 때 써요. 돌아가고 싶은 대상이 어린 시절 같은 과거라면 nostalgic이 잘 맞아요.",
  },
  v273: {
    usage: "계속 무시당하거나 혼자만 손해를 본 것 같아 원망이 쌓일 때 써요. 점점 감정이 쌓이는 과정은 grow resentful이라고 해요.",
    term: "angry",
    difference: "순간적으로 화난 경우까지 넓게 표현해요. 부당한 대우에 대한 앙금이 남았다는 뜻은 resentful에 더 잘 드러나요.",
  },
  v274: {
    usage: "수술이나 이사처럼 큰 변화를 앞두고 어떤 결과가 생길지 걱정될 때 어울려요. 조심스럽게 우려를 전할 때도 써요.",
    term: "worried",
    difference: "이미 벌어진 일과 앞으로 생길 일 모두에 두루 쓰는 일상적인 말이에요. apprehensive는 특히 앞으로 닥칠 일에 대한 염려를 나타내요.",
  },
  v275: {
    usage: "지금 상태로도 충분하다고 느끼는 잔잔한 만족감을 나타내요. 다른 계획 없이 집에 있어도 좋다면 “I’m content to stay home.”이라고 해요.",
    term: "satisfied",
    difference: "기대나 요구가 충족됐다는 점에 초점이 있어요. 서비스에 만족했는지 묻는 설문에서 자주 볼 수 있어요.",
  },
  v276: {
    usage: "피곤하거나 배가 고파 작은 일에도 예민하게 반응할 때 써요. “I get irritable when I’m tired.”라고 하면 어떤 상황에서 그러는지 알 수 있어요.",
    term: "irritating",
    difference: "듣는 사람을 짜증 나게 하는 소리나 행동을 묘사해요. 누군가가 예민해지는 원인을 설명하는 말이에요.",
  },
  v277: {
    usage: "잠시 쓰고 돌려받을 물건에 잘 어울려요. lend me a pen과 lend a pen to me는 펜을 받는 사람이 같아요.",
    term: "give",
    difference: "물건을 건네거나 주는 행동이에요. 돌려받기를 기대한다는 뜻까지 명확히 전하고 싶을 때는 lend가 잘 맞아요.",
  },
  v278: {
    usage: "방법을 가르칠 때는 teach me how to swim처럼 배우는 사람 뒤에 방법을 붙여요. 학교에서 가르치는 과목만 말할 수도 있어요.",
    term: "show",
    difference: "시범을 보이거나 눈으로 확인하게 할 때 어울려요. 수영을 가르치는 과정에서 팔 동작을 직접 보여 줄 수 있어요.",
  },
  v279: {
    usage: "안경과 시계는 물론 향수에도 쓰는 말이에요. “I wear glasses.”는 평소에 안경을 쓴다는 뜻이고 “I’m wearing glasses.”는 지금 쓰고 있다는 뜻이에요.",
    term: "carry",
    difference: "손에 들고 다니거나 몸에 지니고 있다는 뜻이에요. 모자를 쓰고 있으면 wear, 손에 들고 있으면 carry가 어울려요.",
  },
  v280: {
    usage: "수업이나 폭풍이 이어지는 시간, 배터리나 꽃이 버티는 기간을 말해요. “The battery lasts all day.”는 배터리가 하루 종일 간다는 뜻이에요.",
    term: "take",
    difference: "일을 끝내는 데 필요한 시간을 말할 때 써요. 영화의 상영 시간에는 last, 영화관까지 가는 데 걸리는 시간에는 take가 잘 어울려요.",
  },
  v281: {
    usage: "차 한 잔을 더 권할 때도, 지금과 다른 방법을 제시할 때도 써요. 어떤 뜻인지는 뒤에 오는 명사와 상황을 함께 봐요.",
    term: "the other",
    difference: "둘 중 한쪽을 이미 골랐다면 남은 한쪽을 가리켜요. 여러 선택지 중 다른 하나를 막연히 말할 때는 another가 어울려요.",
  },
  v282: {
    usage: "어떤 일이 일어나기 직전까지 갔다는 뜻으로도 써요. “I almost missed my train.”은 아슬아슬했지만 결국 기차를 탔다는 말이에요.",
    term: "nearly",
    difference: "거의 다 왔다고 할 때 “We’re nearly there.”와 “We’re almost there.”는 둘 다 자연스러워요. 거의 아무도 없다는 말에는 almost nobody가 어울려요.",
  },
  v283: {
    usage: "소리가 작을 때도, 특별한 일 없이 한가할 때도 써요. a quiet evening은 집에서 느긋하게 보낸 저녁을 떠올리게 해요.",
    term: "silent",
    difference: "아무 소리도 내지 않거나 말을 전혀 하지 않는다는 뜻이 더 강해요. 조용한 방에서 작은 음악 소리가 들릴 수는 있어요.",
  },
  v284: {
    usage: "형용사의 정도를 높일 때도 쓰고 “I quite like it.”처럼 좋아하는 마음을 표현할 때도 써요. 지역과 억양에 따라 강도가 달라져요.",
    term: "very",
    difference: "정도가 높다는 점을 분명히 드러내요. 영국 영어에서는 quite good이 very good보다 가벼운 칭찬으로 들리기도 해요.",
  },
  v285: {
    usage: "사실을 새롭게 밝힐 때 문장 맨 앞에 둘 수 있어요. “Actually, I’ve already eaten.”은 식사를 권한 사람에게 이미 먹었다고 알리는 말이에요.",
    term: "currently",
    difference: "바로 지금의 상황을 말하는 부사예요. 현재 어디에 사는지 말할 때는 “I currently live in Seoul.”처럼 써요.",
  },
  v286: {
    usage: "“I love fruit, especially peaches.”에서는 과일 중 복숭아를 콕 집어 말해요. 형용사 앞에 오면 especially busy처럼 평소보다 두드러지는 정도를 나타내요.",
    term: "specially",
    difference: "어떤 목적을 위해 특별히 준비하거나 만든 경우에 자주 써요. specially made는 따로 맞춰 만들었다는 뜻이에요.",
  },
  v287: {
    usage: "회의나 강연에 자리를 함께했다는 점에 초점이 있어요. attend school은 정기적으로 학교에 다닌다는 뜻으로도 써요.",
    term: "participate in",
    difference: "활동에 직접 참여해 역할을 한다는 느낌이 있어요. 토론 자리에 참석한 사람 중 몇 명만 실제 토론에 참여할 수도 있어요.",
  },
  v288: {
    usage: "의견을 나누고 검토할 대상을 먼저 말해요. discuss the plan with a colleague라고 하면 동료와 계획을 논의하는 거예요.",
    term: "mention",
    difference: "어떤 주제를 짧게 언급하는 거예요. 회의에서 가격 이야기를 잠깐 꺼내고 자세한 논의는 다음으로 미룰 수 있어요.",
  },
  v289: {
    usage: "깜빡할 만한 내용을 다시 떠올리게 하는 말이에요. “Please remind me.”에서 me는 기억해야 할 사람이 누구인지 알려 줘요.",
    term: "reminder",
    difference: "기억을 돕는 알림이나 메모를 뜻하는 명사예요. 휴대전화에 알림을 설정할 때는 set a reminder라고 해요.",
  },
  v290: {
    usage: "어떤 일이 생길 거라고 생각하거나 누군가 올 거라고 보고 있을 때 써요. 손님 수처럼 예상하는 수량을 바로 뒤에 붙일 수도 있어요.",
    term: "wait for",
    difference: "직접 기다리는 행동에 초점이 있어요. 택배가 오늘 올 거라고 예상하면서도 집에서 기다리지 않고 외출할 수 있어요.",
  },
  v291: {
    usage: "상대의 제안이나 사과를 받아들인다고 말할 때 써요. 가게에서는 어떤 결제 수단을 받는지 물을 때도 쓰여요.",
    term: "receive",
    difference: "무언가 도착해 내게 전달됐다는 뜻이에요. 초대장을 받았어도 아직 초대에 응할지 정하지 않았을 수 있어요.",
  },
  v292: {
    usage: "먼저 전체 범위를 밝힌 뒤 예외를 빼는 말이에요. every day except Monday라고 하면 월요일만 빠져요.",
    term: "including",
    difference: "뒤에 오는 대상도 범위 안에 들어간다고 분명히 해요. including Monday라고 하면 월요일도 포함돼요.",
  },
  v293: {
    usage: "소음이 집중에, 날씨가 일정에 변화를 주는 관계를 말해요. 좋은 영향인지 나쁜 영향인지는 문장 전체를 봐야 알 수 있어요.",
    term: "influence",
    difference: "생각이나 선택이 어떤 방향으로 달라지게 할 때 잘 어울려요. 친구가 진로 선택에 영향을 줬다는 말이 한 예예요.",
  },
  v294: {
    usage: "변화로 생긴 결과를 가리키는 명사예요. 영향을 받은 대상은 the effect on sales처럼 on 뒤에 붙여요.",
    term: "cause",
    difference: "변화를 일으킨 원인이에요. 광고 덕분에 주문이 늘었다면 광고가 원인이고 주문 증가는 그 결과예요.",
  },
  v295: {
    usage: "작은 자극에도 반응이 크게 나타날 때 써요. 밝은 빛에 대한 눈의 반응과 비판을 들었을 때의 마음을 모두 묘사할 수 있어요.",
    term: "allergic to",
    difference: "특정 물질에 알레르기가 있다는 뜻이에요. 자극에 예민하다는 말만으로 알레르기가 있는지는 알 수 없어요.",
  },
  v296: {
    usage: "비용과 위험 등 현실적인 조건을 따져 무리 없이 정한 계획에 잘 어울려요. 미리 예약하자는 조언을 할 때도 쓸 수 있어요.",
    term: "practical",
    difference: "실제로 해 볼 수 있고 쓸모 있다는 데 초점이 있어요. sensible은 그 상황에서 현명한 판단이라는 평가를 담아요.",
  },
  v297: {
    usage: "나라나 지역에서 생산과 소비가 어떻게 달라지는지 이야기할 때 써요. 향후 경기를 내다보는 말은 economic outlook이에요.",
    term: "financial",
    difference: "돈이나 자금 관리와 직접 관련된다는 뜻이에요. 회사의 자금 사정을 말할 때는 financial situation이 자연스러워요.",
  },
  v298: {
    usage: "사고 난 뒤 유지하는 비용이나 쓰는 자원까지 고려해 실속이 좋을 때 써요. 연료를 적게 쓰는 차가 좋은 예예요.",
    term: "cheap",
    difference: "사는 값 자체가 싸다는 말이에요. 구입비는 낮아도 수리비가 자주 든다면 장기적으로 경제적이라고 하긴 어려워요.",
  },
  v299: {
    usage: "서로 다른 두 요소가 어우러져 각각의 장점이 더 잘 드러날 때 써요. 음식 맛과 향신료, 글과 삽화의 관계에도 잘 어울려요.",
    term: "match",
    difference: "색이나 무늬가 같거나 잘 맞는다는 뜻으로도 써요. 색이 서로 달라도 함께 놓여 더 돋보인다면 complement가 잘 맞아요.",
  },
  v300: {
    usage: "옷차림이나 실력을 좋게 말해 주는 한마디예요. 칭찬할 대상을 덧붙일 때는 a compliment on your cooking처럼 말해요.",
    term: "praise",
    difference: "칭찬을 두루 가리키는 명사로 쓸 때는 보통 셀 수 없어요. 몇 마디인지 세어 말하려면 two compliments처럼 표현할 수 있어요.",
  },
};
