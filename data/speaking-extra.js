// Keep linked replies on their source IDs. Accepted answers exercise the
// target, while alternatives get sentence-specific feedback after speaking.
applySpeakingAnswers({
  // 일상
  v156: {
    accepted: [
      'Could you bring in the laundry?',
      'Can you bring the laundry in?',
      'Could you bring the laundry in?',
      'Would you mind bringing in the laundry?',
    ],
    alts: ['Could you take the clothes off the line?'],
    alternativeNote:
      'take the clothes off the line은 빨랫줄에서 걷는 동작을, bring in the laundry는 안으로 가져오는 일까지 말해요.',
    omissions: { in: ['Can you bring the laundry?', 'Could you bring the laundry?'] },
    reversed: ['Can I bring in the laundry?', 'Could I bring in the laundry?'],
    roleNote:
      '상대에게 빨래를 걷어 달라고 부탁하는 상황이에요. 내가 걷어도 되는지 묻는 Can I 대신 Can you로 시작해요.',
  },
  v157: {
    accepted: [
      "Who's going to put the groceries away?",
      "Who'll put away the groceries?",
      'Who can put the groceries away?',
    ],
    alts: ["Who's going to put away everything we bought?"],
    alternativeNote:
      'everything we bought는 산 물건 전체예요. 식료품과 생필품을 사 왔다면 groceries로 간단히 말할 수 있어요.',
    omissions: { away: ["Who'll put the groceries?"] },
  },
  v158: {
    accepted: ['My charger is getting too hot.', 'This charger is too hot.'],
    alts: ['My charger is overheating.'],
    alternativeNote:
      'overheat는 기기가 과열되는 현상을 가리켜요. 만져 보니 너무 뜨겁다는 느낌은 too hot으로 말해요.',
  },
  v159: {
    accepted: [
      "Something's leaking under the sink.",
      "There's a leak underneath the sink.",
      "It's leaking under the sink.",
      'Water is leaking under the sink.',
    ],
    alts: ["Water's leaking under the washbasin."],
    alternativeNote:
      'washbasin은 욕실 세면대를 구체적으로 가리켜요. sink는 욕실 세면대와 부엌 싱크대에 모두 써요.',
  },
  v160: {
    accepted: [
      'Can I have another blanket?',
      'Could I get another blanket?',
      'Can I get another blanket?',
      'Could I have one more blanket?',
      'May I have another blanket?',
      'Could you bring me another blanket?',
      'Can I get an extra blanket?',
    ],
    alts: ['Could you bring me something else to cover up with?'],
    alternativeNote:
      'something to cover up with는 몸을 덮을 것을 폭넓게 가리켜요. 담요 한 장을 더 받고 싶을 때는 another blanket이 분명해요.',
  },
  v161: {
    accepted: [
      'Could you turn off the faucet?',
      'Please turn the faucet off.',
      'Can you turn off the faucet?',
      'Turn off the faucet, please.',
    ],
    alts: ['Please turn off the tap.'],
    alternativeNote: '수도꼭지는 영국에서는 tap, 미국에서는 faucet이라고 흔히 말해요.',
    omissions: { off: ['Please turn the faucet.', 'Could you turn the faucet?'] },
  },
  v162: {
    accepted: ['I found it in the trash can.', 'I found it in the trash bin.'],
    alts: ['I found it in the garbage.'],
    alternativeNote:
      '미국에서는 쓰레기를 garbage라고도 해요. in the trash는 버린 것들 사이에서 찾았다는 말이에요.',
  },
  v163: {
    accepted: ['Can you tell me where the scissors are?', 'Do you know where the scissors are?'],
    alts: ["Where's the pair of scissors?"],
    alternativeNote:
      'a pair를 한 묶음으로 보면 is를 써요. scissors만 주어로 쓰면 복수로 보아 are가 와요.',
  },
  v164: {
    accepted: [
      'Shall I heat up the leftovers?',
      'Should I warm up the leftovers?',
      'Do you want me to heat up the leftovers?',
      'Would you like me to heat up the leftovers?',
      'Should I reheat the leftovers?',
    ],
    alts: ["Should I heat up what's left?"],
    alternativeNote:
      'what’s left는 남아 있는 것을 가리켜요. 식사 후 남겨 둔 음식을 한 단어로 말하면 leftovers예요.',
  },
  v165: {
    accepted: [
      'We need some more laundry detergent.',
      'We need to get more laundry detergent.',
      "We're going to need more laundry detergent.",
    ],
    alts: ['We need more laundry soap.'],
    alternativeNote:
      'laundry soap은 세탁용 비누를 뜻해요. 일반적인 세탁용 세제를 찾을 때는 laundry detergent가 잘 맞아요.',
  },
  v166: {
    accepted: ['My ring fell down the drain.', 'My ring slipped down the drain.'],
    alts: ['I dropped my ring down the drain.'],
    alternativeNote:
      'I dropped는 내가 실수로 떨어뜨렸다는 말이에요. 반지가 어떻게 됐는지에 초점을 맞추면 My ring went down으로 시작해요.',
    omissions: { down: ['My ring went the drain.'] },
  },
  v167: {
    accepted: ["This outlet isn't working.", "This power outlet doesn't work."],
    alts: ["This socket isn't working."],
    alternativeNote: '콘센트를 영국에서는 socket, 미국에서는 outlet이라고 흔히 불러요.',
    opposites: ['This outlet works.', 'This outlet is working.', 'This outlet works fine.'],
  },
  v168: {
    accepted: ["I'll put on the kettle.", "I'm going to put the kettle on."],
    alts: ["I'll boil some water for tea."],
    alternativeNote:
      'boil some water는 물을 끓이는 일을 직접 말해요. put the kettle on은 차 마실 물을 준비하겠다는 일상 표현이에요.',
  },
  v169: {
    accepted: ['Did you spill some water on my shirt?', 'Did you spill water onto my shirt?'],
    alts: ['Did you get water on my shirt?'],
    alternativeNote:
      'get water on은 물이 묻게 했다는 말이에요. spill은 컵 같은 데 담긴 물을 엎지른 상황에 써요.',
    reversed: ['Did I spill water on your shirt?'],
    roleNote: '상대가 내 셔츠에 물을 쏟았는지 묻고 있어요. 동작의 주체는 you, 젖은 것은 my shirt예요.',
  },
  v170: {
    accepted: [
      "I'm out running some errands.",
      "I'm out doing errands.",
      "I'm running errands right now.",
    ],
    alts: ["I'm out taking care of a few things."],
    alternativeNote:
      'take care of a few things는 할 일을 두루 가리켜요. 은행, 우체국 등에 들르는 볼일은 run errands라고 해요.',
  },
  v171: {
    accepted: [
      'Could I rinse the cup first?',
      'Can I rinse out the cup first?',
      'May I rinse the cup first?',
    ],
    alts: ['Can I give the cup a quick wash first?'],
    alternativeNote: 'wash는 씻는 일을 폭넓게 가리켜요. 물로 헹구는 정도라면 rinse가 더 정확해요.',
  },
  v172: {
    accepted: ['Fold this paper in half.'],
    alts: ['Bring the two edges of the paper together and crease it.'],
    alternativeNote:
      '양쪽 끝을 맞대고 접힌 자국을 내는 과정을 풀어 말했어요. 반으로 접으라는 지시는 fold it in half로 줄일 수 있어요.',
    omissions: { in: ['Fold the paper half.'] },
  },
  v173: {
    accepted: [
      'Could I unplug the router now?',
      'Is it okay to unplug the router now?',
      'Can I unplug the router yet?',
      'May I unplug the router now?',
    ],
    alts: ['Can I disconnect the router from the power supply now?'],
    alternativeNote:
      'disconnect from the power supply는 전원 연결을 끊는다는 말이에요. 플러그를 직접 뽑을 때는 unplug를 써요.',
  },
  v174: {
    accepted: ['Sorry about the clutter.'],
    alts: ['Please excuse the mess.'],
    alternativeNote:
      'mess는 어지러운 상태 전반을, clutter는 여기저기 쌓인 물건 때문에 어수선한 상태를 나타내요.',
  },
  v175: {
    accepted: ['How long does this take to thaw?', 'How long will it take for this to thaw?'],
    alts: ['How long will this take to defrost?'],
    alternativeNote:
      'defrost는 냉동 식품을 해동할 때 자주 써요. thaw는 얼어 있던 것이 녹는 과정에도 자연스러워요.',
    omissions: { to: ['How long will this take thaw?'] },
  },
  v176: {
    accepted: [
      'Does this jar have an airtight seal?',
      'Is the seal on this jar airtight?',
      'Is this an airtight jar?',
    ],
    alts: ['Does this jar keep air out?'],
    alternativeNote:
      'keep air out은 공기가 들어오는 걸 막는다는 뜻이에요. 공기가 통하지 않는 성질을 한 단어로 말하면 airtight예요.',
  },
  v177: {
    accepted: ['That cheese is very perishable.', 'That kind of cheese is highly perishable.'],
    alts: ['That cheese goes bad quickly.'],
    alternativeNote:
      'go bad quickly는 빨리 상한다는 일상 표현이에요. 보관할 때 주의해야 하는 식품의 성질은 perishable로 설명해요.',
  },
  v178: {
    accepted: ['It smells of mildew in here.', 'I can smell mildew in here.'],
    alts: ['It smells musty in here.'],
    alternativeNote:
      'musty는 눅눅하고 퀴퀴한 냄새를 나타내요. 곰팡이 냄새로 짐작한다면 smells like mildew라고 해요.',
  },
  v179: {
    accepted: ['This material is really durable.', 'This is a very durable material.'],
    alts: ['This material holds up really well.'],
    alternativeNote:
      'hold up well은 써 봤더니 잘 견딘다는 느낌이에요. 소재 자체가 튼튼하다는 설명에는 durable을 써요.',
  },
  // 여행
  v180: {
    accepted: [
      'My passport will expire soon.',
      'My passport is expiring soon.',
      'My passport expires very soon.',
      'My passport is going to expire soon.',
    ],
    alts: ["My passport won't be valid much longer."],
    alternativeNote:
      '유효한 기간이 얼마 남지 않았다는 말이에요. 여권의 만료일이 가까워졌다는 뜻을 expires soon으로도 전해 보세요.',
  },
  v181: {
    accepted: [
      'Which platform should we go to?',
      'What platform do we need?',
      'Which platform do we go to?',
      'Which platform do we need to go to?',
      'What platform should we go to?',
      'Which platform are we supposed to go to?',
      'Which platform should we head to?',
    ],
    alts: ['Where do we catch our train?'],
    alternativeNote:
      'where는 열차를 탈 장소를 넓게 물어요. 어느 승강장인지 확인하려면 which platform으로 시작해요.',
  },
  v182: {
    accepted: ["I've got my ticket on my phone.", 'I have my ticket on my phone.'],
    alts: ['I can show you my e-ticket on my phone.'],
    alternativeNote:
      'show you는 직원에게 전자표를 보여 주겠다는 뜻도 전해요. 표가 어디에 있는지만 알려 줄 때는 My ticket is on my phone이라고 해요.',
  },
  v183: {
    accepted: [
      'Can you show me on the map?',
      'Could you point it out on the map?',
      'Could you show me where it is on the map?',
      'Would you show me on the map?',
      'Can you point it out on the map?',
    ],
    alts: ['Could you mark it on the map for me?'],
    alternativeNote:
      'mark는 위치에 표시를 남겨 달라는 부탁이에요. 손으로 가리켜 알려 주면 될 때는 show me로 충분해요.',
    reversed: ['Could I show you on the map?', 'Can I show you on the map?'],
    roleNote: '내가 길을 묻고 있어요. 위치를 알려 줄 사람은 you, 안내를 받는 사람은 me예요.',
  },
  v184: {
    accepted: ['My towel still feels wet.', "My towel hasn't dried yet."],
    alts: ['My towel is still damp.'],
    alternativeNote:
      'damp는 물기가 조금 남아 축축한 상태예요. 아직 다 마르지 않았다는 말에는 still wet이 잘 맞아요.',
  },
  v185: {
    accepted: [
      'Which way is the entrance?',
      'Could you tell me where the entrance is?',
      'Where can I find the entrance?',
      'Excuse me, where is the entrance?',
      'Could you show me where the entrance is?',
    ],
    alts: ['Where do I go in?'],
    alternativeNote:
      'go in은 들어가는 행동을 중심으로 물어요. 입구의 위치를 물을 때는 entrance라는 명사를 써요.',
    omissions: { the: ["Where's entrance?"] },
  },
  v186: {
    accepted: [
      'Where can I find the emergency exit?',
      'Which way is the emergency exit?',
      'Where is the nearest emergency exit?',
      'Could you tell me where the emergency exit is?',
      'Where can I find an emergency exit?',
    ],
    alts: ['How do I get out in an emergency?'],
    alternativeNote:
      'how do I get out은 비상시에 나가는 방법을 물어요. 비상구의 위치는 where와 emergency exit을 함께 써서 물어요.',
  },
  v187: {
    accepted: ['What do you have on the menu?', "What's on the menu today?"],
    alts: ['What are they serving?'],
    alternativeNote:
      'serve를 쓰면 실제로 어떤 음식을 내는지 물어요. 메뉴에 적힌 선택지가 궁금하면 on the menu라고 해요.',
  },
  v188: {
    accepted: [
      'I took the last shuttle.',
      'I caught the last shuttle bus.',
      'I took the last shuttle bus.',
    ],
    alts: ['I managed to catch the last hotel bus.'],
    alternativeNote:
      '호텔버스를 간신히 탔다는 느낌을 더했어요. 두 지점을 오가는 버스는 shuttle이라고 해요.',
  },
  v189: {
    accepted: ['The fare has gone up again.', 'The fare increased again.'],
    alts: ['They raised the fare again.'],
    alternativeNote:
      'raise는 요금을 올린 쪽을 주어로 둬요. 요금 자체가 오른 변화는 The fare went up이라고 해요.',
    opposites: ['The fare went down again.', 'The fare decreased again.'],
  },
  v190: {
    accepted: ['We went past the roundabout.', "We've driven past the roundabout."],
    alts: ['We drove past the traffic circle.'],
    alternativeNote:
      '미국에서는 원형 교차로를 traffic circle이라고도 해요. 영국의 길 안내에서는 roundabout을 자주 들어요.',
  },
  v191: {
    accepted: [
      "Let's transfer here to the Red Line.",
      'We should transfer to the Red Line here.',
      "Let's make the transfer to the Red Line here.",
    ],
    alts: ["Let's switch to the Red Line here."],
    alternativeNote:
      'switch는 다른 것으로 바꾼다는 일상적인 말이에요. 교통수단이나 노선을 갈아탈 때는 transfer to를 써요.',
    omissions: { to: ["Let's transfer the Red Line here."] },
  },
  v192: {
    accepted: ['Where can I pay the toll?', 'Where should I pay the toll?'],
    alts: ["Where's the tollbooth?"],
    alternativeNote:
      'tollbooth는 요금을 받는 부스를 뜻해요. 결제 장소를 물을 때는 Where do I pay the toll이라고 해요.',
  },
  v193: {
    accepted: [
      "I've returned the rental car.",
      'I took the rental car back.',
      'I brought the rental car back.',
    ],
    alts: ['I dropped off the car I rented.'],
    alternativeNote:
      'drop off는 지정한 곳에 차를 두고 왔다는 느낌이에요. 빌린 차를 가리키는 짧은 명사 표현은 rental car예요.',
  },
  v194: {
    accepted: ["I'm waiting at customs right now.", "I'm still waiting at customs."],
    alts: ["I'm in line at customs."],
    alternativeNote:
      'in line은 줄을 서 있다는 뜻까지 담아요. 어디서 기다리는지 전할 때는 waiting at customs라고 해요.',
  },
  v195: {
    accepted: ['Choose just one souvenir.', 'Just pick one souvenir.', 'Pick only one souvenir.'],
    alts: ['Pick one keepsake from the trip.'],
    alternativeNote:
      'keepsake는 추억을 간직하려고 남기는 물건이에요. 여행지에서 사는 기념품에는 souvenir를 자주 써요.',
  },
  v196: {
    accepted: [
      "Let's ask somebody for directions.",
      "Why don't we ask someone for directions?",
      'Should we ask someone for directions?',
    ],
    alts: ["Let's ask someone how to get there."],
    alternativeNote:
      'how to get there는 목적지에 가는 방법을 풀어 말해요. 길을 묻자는 제안은 ask for directions로 줄여 말해요.',
  },
  v197: {
    accepted: [
      'Can you lend me a plug adapter?',
      'Could you lend me a travel adapter?',
      'Could you lend me an adapter?',
      'Would you lend me a plug adapter?',
      'Could I borrow a plug adapter?',
      'Can I borrow a plug adapter?',
      'May I borrow a plug adapter?',
    ],
    alts: ['Could I use one of your plug adapters?'],
    alternativeNote:
      '변환 플러그를 써도 되는지 묻는 말이에요. 빌리는 내가 주어일 때는 I borrow, 빌려주는 상대가 주어일 때는 you lend me로 말해요.',
    reversed: [
      'Could you borrow a plug adapter from me?',
      'Could I lend you a plug adapter?',
      'Can I lend you a plug adapter?',
    ],
    roleNote:
      '내가 어댑터를 빌리려는 상황이에요. 상대가 빌려 주면 you lend me, 내가 빌리면 I borrow라고 해요.',
    recognitionForms: ['Could you lend me a plug adaptor?'],
  },
  v198: {
    accepted: ['How long is this detour?', 'How long will the detour take?'],
    alts: ['How far out of our way will this take us?'],
    alternativeNote:
      'out of our way는 원래 길에서 얼마나 벗어나는지에 초점을 둬요. 우회 구간의 길이는 How long is the detour라고 물어요.',
  },
  v199: {
    accepted: ['The train ride was very scenic.', 'It was a really scenic train ride.'],
    alts: ['The views from the train were beautiful.'],
    alternativeNote:
      'views를 주어로 두면 창밖의 풍경에 초점이 가요. 경치가 좋았던 여정 자체는 scenic train ride라고 표현해요.',
  },
  v200: {
    accepted: ['What else is on our itinerary?', 'What else do we have on the itinerary?'],
    alts: ['What else have we got planned?'],
    alternativeNote:
      'have planned는 계획한 일을 넓게 말해요. 여행 일정표에 남은 항목은 on the itinerary라고 해요.',
  },
  v201: {
    accepted: [
      "I still haven't found accommodation.",
      "I haven't found accommodation yet.",
      'I still need to find accommodations.',
      "I haven't found accommodations yet.",
    ],
    alts: ['I still need to find a place to stay.'],
    alternativeNote:
      'a place to stay는 묵을 곳이라는 편한 표현이에요. 숙소를 통틀어 말하는 accommodation은 영국 영어에서 보통 셀 수 없는 명사예요.',
  },
  v202: {
    accepted: [
      'Is the breakfast complimentary?',
      'Do you offer complimentary breakfast?',
      'Is breakfast here complimentary?',
      'Do you provide complimentary breakfast?',
      'Is there a complimentary breakfast?',
    ],
    alts: ['Is breakfast free?', 'Does the room rate include breakfast?', 'Is breakfast included?'],
    alternativeNote:
      'free는 무료인지, include breakfast는 객실료에 포함되는지 물어요. 호텔에서 무료로 제공하는 서비스에는 complimentary를 자주 써요.',
  },
  v203: {
    accepted: [
      "What's the surcharge?",
      'How much is that surcharge?',
      'How much is the surcharge going to be?',
    ],
    alts: ['How much extra do I have to pay?'],
    alternativeNote:
      'pay extra는 내가 더 낼 금액에 초점을 둬요. 기본 요금에 붙는 할증료는 surcharge라고 해요.',
  },
  v204: {
    accepted: [
      'Is this entrance accessible to wheelchair users?',
      'Is this entrance accessible by wheelchair?',
    ],
    alts: ['Can I use this entrance with a wheelchair?'],
    alternativeNote:
      'Can I use는 내가 이용할 수 있는지 묻는 말이에요. 입구 자체에 휠체어로 접근할 수 있는지는 wheelchair accessible로 표현해요.',
    recognitionForms: ['Is this entrance wheelchair-accessible?'],
  },
  // 업무
  v205: {
    accepted: [
      "I'm working the night shift today.",
      'I have the night shift today.',
      "I'm working the night shift tonight.",
    ],
    alts: ["I'm working tonight."],
    alternativeNote:
      'working tonight는 오늘 밤에 일한다고 전해요. 근무표에 야간조로 배정됐다고 말하려면 on the night shift를 써요.',
  },
  v206: {
    accepted: [
      'Which task should I do next?',
      'What task should I work on next?',
      'What task is next for me?',
    ],
    alts: ['What should I do next?'],
    alternativeNote:
      'What should I do next는 다음 행동을 두루 물어요. 배정받을 업무를 묻는다면 next task라고 해요.',
  },
  v207: {
    accepted: ['This file is too big.', 'The file is too large.', 'This file is too large.'],
    alts: ['The attachment is too large.'],
    alternativeNote:
      '이메일에 첨부한 자료는 attachment예요. 컴퓨터에 있는 파일 자체를 말할 때는 file을 써요.',
  },
  v208: {
    accepted: [
      'Our client called again.',
      'The client has called again.',
      'The client just called again.',
    ],
    alts: ['We got another call from the customer.'],
    alternativeNote:
      'got another call은 전화를 받은 쪽에서 설명해요. 업무를 의뢰한 고객사를 주어로 말하면 The client called again이 돼요.',
    reversed: ['I called the client again.', 'We called the client again.'],
    roleNote: '고객사에서 걸려 온 전화예요. 전화를 건 쪽인 The client가 called 앞에 와요.',
  },
  v209: {
    accepted: [
      'How much is the starting salary?',
      'What starting salary do you offer?',
      'Could you tell me the starting salary?',
      'May I ask what the starting salary is?',
    ],
    alts: ["What's the starting pay?"],
    alternativeNote:
      'starting pay는 시급이나 주급도 포함할 수 있어요. 정기적으로 받는 초임을 묻는다면 starting salary가 어울려요.',
  },
  v210: {
    accepted: [
      'The meeting finished early.',
      'Our meeting ended early.',
      'The meeting wrapped up early.',
    ],
    alts: ['We wrapped up ahead of schedule.'],
    alternativeNote:
      'wrap up은 하던 일을 마무리한다는 말이에요. 무엇이 일찍 끝났는지 밝히려면 The meeting ended early라고 해요.',
    opposites: ['The meeting ended late.', 'The meeting ran late.'],
  },
  v211: {
    accepted: ['We need some more training.', 'We need additional training.'],
    alts: ['We need more instruction on this.'],
    alternativeNote:
      'instruction은 구체적인 가르침이나 지도를 뜻해요. 기술을 익히는 교육과 실습 전반에는 training을 써요.',
  },
  v212: {
    accepted: [
      'Where should I sign the form?',
      'Where on the form do I sign?',
      'Where do I sign this form?',
      'Could you show me where to sign the form?',
    ],
    alts: ['Where does my signature go?'],
    alternativeNote:
      'signature는 서명이라는 명사예요. 양식에 서명할 위치를 물을 때는 sign the form처럼 sign을 동사로 쓸 수 있어요.',
  },
  v213: {
    accepted: ["It's still a draft.", 'This is still in draft form.', 'This is just a draft.'],
    alts: ["This isn't the final version yet."],
    alternativeNote:
      'final version은 최종본이에요. 아직 다듬는 단계라는 점은 draft라는 말로 직접 나타낼 수 있어요.',
  },
  v214: {
    accepted: ["What's on today's agenda?", 'What do we have on the agenda today?'],
    alts: ['What are we discussing today?'],
    alternativeNote:
      'discuss를 쓰면 오늘 논의할 내용을 직접 물어요. 회의 안건 목록은 agenda라고 불러요.',
  },
  v215: {
    accepted: [
      "There's a mistake on the invoice.",
      'The invoice has an error.',
      "There's an error on this invoice.",
    ],
    alts: ["There's a mistake on the bill."],
    alternativeNote:
      'bill은 일상에서 받은 계산서에도 써요. 거래 내역과 청구 금액을 적은 업무용 문서라면 invoice가 정확해요.',
  },
  v216: {
    accepted: ['The quote is higher than I thought.', 'The quote is more than I expected.'],
    alts: ["That's more than I expected to pay."],
    alternativeNote:
      'expected to pay는 내가 예상했던 지출을 말해요. 업체가 제시한 견적에 초점을 맞추면 The quote is higher로 시작해요.',
    opposites: ['The quote is lower than I expected.'],
  },
  v217: {
    accepted: [
      'Thank you for the feedback.',
      'Thanks for your feedback.',
      'Thank you for your feedback.',
      'I appreciate your feedback.',
    ],
    alts: ['Thanks for letting me know what you think.'],
    alternativeNote:
      'what you think는 상대의 생각을 편하게 풀어 말해요. 작업을 보고 전해 준 의견에는 feedback을 자주 써요.',
  },
  v218: {
    accepted: [
      "I'll confirm it tomorrow.",
      "I'll confirm that tomorrow.",
      "I'll confirm with you tomorrow.",
    ],
    alts: ["I'll give you a definite answer tomorrow."],
    alternativeNote:
      'a definite answer는 확실한 답이라는 뜻이에요. 참석 여부나 일정을 확정해 알려 줄 때는 confirm을 써요.',
  },
  v219: {
    accepted: ["I'm going to revise the introduction.", "I'll revise the opening section."],
    alts: ["I'll rework the intro."],
    alternativeNote:
      'rework는 내용을 제법 손본다는 느낌이에요. 글의 도입부를 검토하고 수정하는 일은 revise the introduction이라고 해요.',
  },
  v220: {
    accepted: [
      'When are we launching the campaign?',
      'When will we launch the campaign?',
      'When does the campaign launch?',
    ],
    alts: ['When does the campaign kick off?'],
    alternativeNote:
      'kick off는 행사가 시작된다는 편한 표현이에요. 준비한 캠페인을 공식적으로 시작하는 일에는 launch가 잘 맞아요.',
  },
  v221: {
    accepted: [
      'Which task has priority?',
      'Which task is the priority?',
      'Which task is our top priority?',
      'Which task should take priority?',
    ],
    alts: ['Which one should we do first?'],
    alternativeNote:
      'do first는 실제로 할 순서를 물어요. 일의 중요도나 우선순위는 take priority로 표현해요.',
  },
  v222: {
    accepted: ['Have you approved the budget?', 'Did you already approve the budget?'],
    alts: ['Did you sign off on the budget?'],
    alternativeNote:
      'sign off on은 최종적으로 동의하고 결재했다는 업무 표현이에요. 공식적으로 승인한다는 동사는 approve예요.',
  },
  v223: {
    accepted: [
      'That was an unexpected expense.',
      "It was an expense I hadn't expected.",
      'That expense was unexpected.',
    ],
    alts: ["I hadn't budgeted for that."],
    alternativeNote:
      'budget for는 지출을 예상해 예산에 넣는다는 뜻이에요. 뜻밖에 든 비용 자체는 an unexpected expense라고 해요.',
  },
  v224: {
    accepted: [
      'I should delegate more.',
      'I need to delegate more work.',
      'I need to delegate more tasks.',
    ],
    alts: ['I need to hand off more of my work.'],
    alternativeNote:
      'hand off는 맡은 일을 넘겨준다는 편한 말이에요. 일을 나눠 맡기고 권한도 주는 상황에서는 delegate를 써요.',
  },
  v225: {
    accepted: [
      "I'd like to clarify one thing.",
      'Let me clarify one point.',
      "I'd like to clarify one point.",
      'Can I clarify one thing?',
      'Could I clarify one thing?',
    ],
    alts: ['Let me clear one thing up.'],
    alternativeNote:
      'clear up은 오해나 의문을 푸는 일상적인 말이에요. 회의에서 한 가지를 분명히 할 때는 clarify one thing이 잘 어울려요.',
  },
  v226: {
    accepted: ['How can we streamline the ordering process?', 'How could we streamline ordering?'],
    alts: ['How can we make ordering more efficient?'],
    alternativeNote:
      'make more efficient는 효율을 높인다는 뜻이에요. 불필요한 단계를 줄여 절차를 간소화하는 일은 streamline이라고 해요.',
  },
  v227: {
    accepted: ['We established a contingency fund.', "We've set up a contingency fund."],
    alts: ['We put some money aside for emergencies.'],
    alternativeNote:
      'put money aside는 돈을 따로 모아 둔다는 말이에요. 돌발 상황에 대비해 마련한 자금은 a contingency fund라고 불러요.',
  },
  v228: {
    accepted: [
      'Why is staff turnover so high?',
      'Why is employee turnover so high?',
      'Why is the turnover rate so high?',
    ],
    alts: ['Why are so many people leaving the company?'],
    alternativeNote:
      'leave the company는 직원들이 떠나는 일에 초점을 둬요. 일정 기간에 인력이 바뀌는 비율은 turnover로 표현해요.',
    opposites: ['Why is turnover so low?'],
  },
  // 관계
  v229: {
    accepted: [
      'My neighbor accepted my package for me.',
      'My neighbor took delivery of my package.',
      'My next-door neighbor took in my package.',
    ],
    alts: ['The person next door took in my package.'],
    alternativeNote:
      'the person next door는 바로 옆집에 사는 사람이에요. 같은 동네에 사는 이웃까지 가리킬 수 있는 단어는 neighbor예요.',
    reversed: ['I took in my neighbor’s package.'],
    roleNote:
      '소포를 대신 받은 사람은 옆집 이웃이에요. My neighbor로 시작하고 받은 물건은 my package라고 해요.',
    recognitionForms: ['My neighbour took in my package.'],
  },
  v230: {
    accepted: [
      'That person is my cousin.',
      "That's a cousin of mine.",
      'That person over there is my cousin.',
    ],
    alts: ["We're cousins."],
    alternativeNote:
      'We’re cousins는 두 사람의 관계를 설명해요. 눈앞의 친척을 가리키며 소개할 때는 That’s my cousin이라고 해요.',
  },
  v231: {
    accepted: ['My roommate has moved out.', 'My roommate moved out of our place.'],
    alts: ['The person I lived with moved out.'],
    alternativeNote:
      'the person I lived with는 함께 살던 사람을 가리켜요. 방이나 집을 나눠 쓰던 사이라면 roommate라고 해요.',
    opposites: ['My roommate moved in.'],
  },
  v232: {
    accepted: [
      'Could I invite Sujin too?',
      'Can I also invite Sujin?',
      'Can I invite Sujin as well?',
      'May I invite Sujin too?',
      'Could I invite Sujin as well?',
    ],
    alts: ['Can I ask Sujin to come too?'],
    alternativeNote:
      'ask someone to come은 와 달라고 부탁한다는 말이에요. 모임에 초대하는 상황에서는 invite 뒤에 사람을 바로 붙여요.',
    recognitionForms: ['Can I invite Su-jin too?', 'Can I invite Soo Jin too?'],
  },
  v233: {
    accepted: ['I promise.', "That's a promise I intend to keep."],
    alts: ['You have my word.'],
    alternativeNote:
      'give someone your word는 꼭 지키겠다는 다짐이에요. 일상에서 약속을 분명히 할 때는 I promise라고도 해요.',
  },
  v234: {
    accepted: [
      'Our first guest has arrived.',
      'The first guest is here.',
      'The first guest has arrived.',
    ],
    alts: ['The first of our visitors just arrived.'],
    alternativeNote:
      'visitor는 찾아온 사람을, guest는 초대받아 대접을 받는 손님을 가리켜요. 손님을 반길 때는 Our first guest is here라고 해요.',
  },
  v235: {
    accepted: ['I trust your judgment on this.', 'I trust your judgment here.'],
    alts: ['I have faith in your judgment.'],
    alternativeNote:
      'have faith in은 상대에게 믿음을 둔다는 표현이에요. 판단을 믿는다고 직접 전할 때는 trust 뒤에 your judgment를 써요.',
    reversed: ['You trust my judgment.'],
    roleNote:
      '내가 상대의 판단을 믿는다는 뜻이에요. 믿는 사람은 I, 믿음을 두는 대상은 your judgment예요.',
    recognitionForms: ['I trust your judgement.'],
  },
  v236: {
    accepted: [
      "That's our little secret.",
      "It's a secret between us.",
      'This is our little secret.',
      "It's just a secret between the two of us.",
    ],
    alts: ["It's just between you and me."],
    alternativeNote:
      'between you and me는 너와 나만 아는 얘기라는 뜻이에요. 둘만의 작은 비밀이라고 친근하게 말할 때는 our little secret을 써요.',
  },
  v237: {
    accepted: ["You don't have to apologize.", "There's no need to apologize.", 'No need to apologize.'],
    alts: ["You don't have to say you're sorry."],
    alternativeNote:
      'say you’re sorry는 미안하다고 말하는 행동을 풀어 표현해요. 사과한다는 동사 하나로 말하면 apologize예요.',
    opposites: ['You need to apologize.', 'You have to apologize.'],
    recognitionForms: ["You don't need to apologise."],
  },
  v238: {
    accepted: [
      'Shall I introduce you two?',
      'Would you like me to introduce you two?',
      'Do you want me to introduce you two?',
    ],
    alts: ['Would you like to meet each other?'],
    alternativeNote:
      'meet each other는 두 사람이 만나 보는 데 초점을 둬요. 내가 소개해 주겠다고 제안할 때는 introduce you two를 써요.',
  },
  v239: {
    accepted: ['I find it hard to forgive myself.', "I'm finding it difficult to forgive myself."],
    alts: ["It's hard to stop blaming myself."],
    alternativeNote:
      'stop blaming myself는 자책을 멈추는 데 초점을 둬요. 스스로를 용서하는 일은 forgive myself라고 해요.',
  },
  v240: {
    accepted: [
      'What can I do to support you?',
      'How can I best support you?',
      'How could I support you?',
    ],
    alts: ['How can I help you?', 'What can I do for you?'],
    alternativeNote:
      'help는 구체적인 도움을 주는 상황에 두루 써요. 힘든 시기에 곁에서 힘이 되어 준다는 뜻은 support에 잘 담겨요.',
    omissions: { I: ['How can support you?'] },
    reversed: ['How can you support me?', 'How could you support me?'],
    roleNote: '친구에게 도움을 주려고 해요. 도우려는 내가 I, 도움을 받을 상대가 you예요.',
  },
  v241: {
    accepted: [
      'Could you please respect my privacy?',
      'Please respect my right to privacy.',
      'Can you please respect my privacy?',
    ],
    alts: ["I'd like to keep my personal life private."],
    alternativeNote:
      'keep my personal life private는 내 사생활을 공개하고 싶지 않다는 말이에요. 상대에게 존중을 요청할 때는 respect my privacy를 써요.',
  },
  v242: {
    accepted: ['I followed your advice.', "I've taken your advice."],
    alts: ['I did what you suggested.'],
    alternativeNote:
      'what you suggested는 상대가 제안한 일을 가리켜요. 조언을 받아들여 따랐다고 할 때는 take your advice라고 해요.',
    reversed: ['You took my advice.', 'You followed my advice.'],
    roleNote: '친구의 조언을 따른 사람은 나예요. I를 주어로, 친구의 조언은 your advice로 표현해요.',
  },
  v243: {
    accepted: [
      'I did it as a favor for a friend.',
      'I did it as a favor to a friend.',
      'I did it as a favor to my friend.',
    ],
    alts: ['I did it to help a friend out.'],
    alternativeNote:
      'help a friend out은 친구를 도와줬다는 뜻이에요. 부탁을 들어준 호의였다는 점은 as a favor로 나타내요.',
    recognitionForms: ['I did it as a favour.'],
  },
  v244: {
    accepted: [
      "I'm not sure, to be honest.",
      "To be honest, I don't know.",
      "If I'm honest, I'm not sure.",
    ],
    alts: ["Honestly, I'm not sure."],
    alternativeNote:
      'honestly는 솔직한 마음을 한 단어로 덧붙여요. to be honest는 말머리나 문장 끝에 붙여도 자연스러워요.',
  },
  v245: {
    accepted: [
      'You can always rely on me.',
      'You can rely on me for support.',
      'You can rely on me whenever you need to.',
    ],
    alts: ['You can count on me.', 'You can lean on me.'],
    alternativeNote:
      'count on me는 나를 믿고 맡겨도 된다는 말이고 lean on me는 마음을 의지해도 된다는 말이에요. rely on은 두 상황에 모두 써요.',
    omissions: { on: ['You can rely me.', 'You can always rely me.'] },
    reversed: ['I can rely on you.', 'I can count on you.'],
    roleNote: '상대가 나에게 기대도 된다는 말이에요. 도움을 받을 사람은 you, 의지할 대상은 me예요.',
  },
  v246: {
    accepted: ['Have I misunderstood something?', 'Did I misunderstand something here?'],
    alts: ['Did I get something wrong?'],
    alternativeNote:
      'get something wrong은 잘못 알거나 실수했다는 뜻이에요. 상대의 뜻을 잘못 이해했을 때는 misunderstand를 써요.',
  },
  v247: {
    accepted: ['That sounds like a good compromise.', "That's a great compromise."],
    alts: ['That sounds like a good middle ground.'],
    alternativeNote:
      'middle ground는 양쪽 사이의 접점을 가리켜요. 서로 조금씩 양보해서 찾은 해결책은 a compromise예요.',
  },
  v248: {
    accepted: ['I have to set a clear boundary.', 'I need to establish a clear boundary.'],
    alts: ['I need to draw the line.'],
    alternativeNote:
      'draw the line은 여기까지만 허용하겠다는 결심을 전해요. 지킬 기준을 명확히 세울 때는 set a clear boundary라고 해요.',
  },
  v249: {
    accepted: [
      'That was very thoughtful of you.',
      'That was really thoughtful of you.',
      'How thoughtful of you!',
      'It was so thoughtful of you.',
    ],
    alts: ['That was so considerate of you.'],
    alternativeNote:
      'considerate는 상대의 처지를 배려했다는 칭찬이에요. 필요한 것을 미리 생각해 챙겨 줬다면 thoughtful이 잘 어울려요.',
  },
  v250: {
    accepted: ['Who do you usually confide in?', 'Whom do you confide in?'],
    alts: ['Who do you open up to?'],
    alternativeNote:
      'open up to는 마음을 열고 이야기한다는 말이에요. 믿는 사람에게 비밀이나 고민을 털어놓을 때는 confide in을 써요.',
    omissions: { in: ['Who do you confide?', 'Who do you usually confide?'] },
    reversed: ['Who confides in you?'],
    roleNote:
      '상대가 누구에게 마음을 여는지 묻고 있어요. 속얘기를 꺼내는 사람은 you이고 그 이야기를 듣는 사람은 who예요.',
  },
  v251: {
    accepted: ['We have an acquaintance in common.', 'It turns out we have a mutual acquaintance.'],
    alts: ['We both know the same person.'],
    alternativeNote:
      'both know the same person은 같은 사람을 안다는 뜻이에요. 둘이 공통으로 아는 지인은 a mutual acquaintance라고 해요.',
  },
  v252: {
    accepted: ['I need some empathy right now.', 'I could use a little empathy right now.'],
    alts: ['I just need someone to understand how I feel right now.'],
    alternativeNote:
      'understand how I feel은 내 마음을 알아줬으면 한다는 뜻이에요. 그런 공감이 필요하다는 말은 I could use some empathy로 줄일 수 있어요.',
  },
  // 감정
  v253: {
    accepted: [
      'I feel proud of my work.',
      "I'm proud of what I've done.",
      "I'm proud of what I've accomplished.",
    ],
    alts: ['I take pride in my work.'],
    alternativeNote:
      'take pride in은 평소 자기 일에 자부심을 갖는다는 느낌이에요. 해낸 일이 뿌듯한 지금 마음은 be proud of로 전할 수 있어요.',
    omissions: { of: ["I'm proud my work."] },
  },
  v254: {
    accepted: [
      'Sometimes I get lonely on weekends.',
      'I sometimes feel lonely on weekends.',
      'I get lonely at weekends.',
    ],
    alts: ['Sometimes I miss having company on weekends.'],
    alternativeNote:
      'miss having company는 함께 있을 사람이 아쉽다는 말이에요. 외로운 기분 자체를 말할 때는 feel lonely라고 해요.',
  },
  v255: {
    accepted: [
      'Are you already bored?',
      'Are you getting bored already?',
      'Are you feeling bored already?',
    ],
    alts: ['Have you lost interest already?'],
    alternativeNote:
      'lose interest는 흥미가 사라졌다는 뜻이에요. 지금 지루함을 느끼는지 물을 때는 Are you bored라고 해요.',
  },
  v256: {
    accepted: ["I'm so excited I can't sleep.", "I'm so excited that I can't sleep."],
    alts: ["I'm too wound up to sleep."],
    alternativeNote:
      'wound up은 들뜨거나 긴장해서 진정이 안 되는 상태예요. 즐거운 기대감 때문에 잠이 안 온다면 excited가 더 분명해요.',
  },
  v257: {
    accepted: ['I was shy when I was a kid.', 'I used to be shy as a child.', 'I was a shy child.'],
    alts: ['I was pretty reserved around strangers as a kid.'],
    alternativeNote:
      'reserved는 말이나 감정 표현을 아끼는 성향이에요. 어릴 때 낯을 가려 쑥스러웠다면 shy가 잘 맞아요.',
  },
  v258: {
    accepted: [
      'You seem worried.',
      "You look like you're worried.",
      'You look a little worried.',
      "It looks like you're worried.",
    ],
    alts: ['You seem concerned.'],
    alternativeNote:
      'concerned는 걱정하는 마음을 조금 차분하게 표현해요. 표정에서 걱정이 보이면 You look worried라고 해요.',
  },
  v259: {
    accepted: ["I'm calm now.", 'I feel calmer now.', 'I feel calm again.'],
    alts: ["I'm feeling more at ease now."],
    alternativeNote:
      'at ease는 긴장이 풀려 편안하다는 뜻이에요. 마음이 가라앉은 상태는 calm으로 표현해요.',
  },
  v260: {
    accepted: ['I was only curious.', 'I was just curious about it.'],
    alts: ['I was just wondering.'],
    alternativeNote:
      'just wondering은 궁금해서 물어봤다고 부드럽게 덧붙일 때 써요. 호기심 때문이었다고 설명하려면 I was just curious라고 해요.',
  },
  v261: {
    accepted: [
      "I'm relieved that it's over.",
      "I'm so relieved it's over.",
      "I'm relieved it's all over.",
      'I feel relieved that it’s over.',
    ],
    alts: ["What a relief that it's over!"],
    alternativeNote:
      'What a relief는 안도감을 감탄으로 전해요. 내가 안심했다는 말은 I’m relieved로 시작해요.',
  },
  v262: {
    accepted: ["I'm so embarrassed I can't ask.", 'I feel too embarrassed to ask.'],
    alts: ['I feel too awkward to ask.'],
    alternativeNote:
      'awkward는 질문하기가 어색하고 불편하다는 말이에요. 창피하거나 민망한 마음이 크다면 embarrassed가 잘 맞아요.',
  },
  v263: {
    accepted: ["I'm not jealous at all.", "I'm really not jealous."],
    alts: ["I'm not envious."],
    alternativeNote:
      'envious는 상대가 가진 것을 부러워하는 마음을 가리켜요. 질투하는 게 아니라고 말할 때는 I’m not jealous가 더 잘 맞아요.',
    opposites: ["I'm jealous.", "I'm really jealous."],
  },
  v264: {
    accepted: [
      'I get anxious waiting.',
      "I feel anxious while I'm waiting.",
      "I'm getting anxious waiting.",
      'All this waiting makes me anxious.',
    ],
    alts: ['The wait is making me nervous.'],
    alternativeNote:
      'nervous는 긴장되고 마음이 조마조마하다는 느낌이에요. 결과를 걱정하며 초조해질 때는 anxious를 써요.',
  },
  v265: {
    accepted: ["I'm more confident today.", 'Today I feel more confident.'],
    alts: ['I feel more sure of myself today.'],
    alternativeNote:
      'sure of myself는 자신의 능력이나 판단을 믿는다는 말이에요. 전보다 자신이 생겼다면 more confident가 잘 맞아요.',
    opposites: ['I feel less confident today.'],
  },
  v266: {
    accepted: ['I feel frustrated with myself.', "I'm getting frustrated with myself."],
    alts: ["I'm annoyed with myself."],
    alternativeNote:
      'annoyed는 자신에게 짜증이 난다는 말이에요. 뜻대로 되지 않아 답답한 기분은 frustrated에 더 잘 담겨요.',
  },
  v267: {
    accepted: ["You don't have to feel so guilty.", "There's no need to feel so guilty."],
    alts: ["Don't be so hard on yourself."],
    alternativeNote:
      'be hard on yourself는 자신을 심하게 탓한다는 뜻이에요. 죄책감을 덜어 주고 싶다면 Don’t feel so guilty라고 해요.',
  },
  v268: {
    accepted: ['That was a little awkward.', 'That was kind of awkward.', 'That felt a bit awkward.'],
    alts: ['That was a little uncomfortable.'],
    alternativeNote:
      'uncomfortable은 불편한 느낌을 폭넓게 말해요. 사람 사이의 어색한 분위기에는 awkward를 자주 써요.',
  },
  v269: {
    accepted: [
      "I'm a little overwhelmed right now.",
      "I'm feeling a bit overwhelmed right now.",
      'I feel a bit overwhelmed at the moment.',
      "I'm feeling a little overwhelmed right now.",
    ],
    alts: ["It's a bit much for me right now."],
    alternativeNote:
      'a bit much for me는 내가 감당하기 버겁다는 편한 말이에요. 벅찬 내 상태를 직접 묘사할 때는 overwhelmed를 써요.',
  },
  v270: {
    accepted: ['Do you ever feel homesick?', 'Do you sometimes get homesick?'],
    alts: ['Do you ever miss home?'],
    alternativeNote:
      'miss home은 집이나 고향이 그립다는 말이에요. 멀리 떨어져 지내며 향수병을 느끼는지는 get homesick으로 물을 수 있어요.',
  },
  v271: {
    accepted: ['I felt uneasy in the silence.', 'The silence left me feeling uneasy.'],
    alts: ['The silence put me on edge.'],
    alternativeNote:
      'on edge는 신경이 곤두선 긴장을 나타내요. 왠지 불안하고 마음이 편치 않다면 uneasy가 잘 맞아요.',
  },
  v272: {
    accepted: [
      'I feel nostalgic for my school days.',
      'I get nostalgic about my school days.',
      'I feel nostalgic about my school days.',
    ],
    alts: ['I miss my school days.'],
    alternativeNote:
      'miss는 그 시절이 그립다는 말이에요. 옛일을 떠올리며 추억에 잠기는 기분에는 nostalgic을 써요.',
    omissions: { for: ["I'm nostalgic my school days."] },
  },
  v273: {
    accepted: ['Are you still resentful?', 'Do you still feel resentful about it?'],
    alts: ['Are you still bitter about it?'],
    alternativeNote:
      'bitter는 쓰라린 감정이 오래 남았다는 느낌이에요. 부당한 일을 겪어 분한 마음은 resentful로 표현해요.',
  },
  v274: {
    accepted: ['Why do you seem so apprehensive?', 'Why are you looking so apprehensive?'],
    alts: ['Why do you look so worried?'],
    alternativeNote:
      'worried는 걱정하는 상태를 넓게 가리켜요. 앞으로 벌어질 일을 염려하는 모습에는 apprehensive가 알맞아요.',
  },
  v275: {
    accepted: ["I'm content to stay at home.", "I'm perfectly content to stay home."],
    alts: ["I'm fine with staying home.", "I'm happy to stay home."],
    alternativeNote:
      'fine with는 괜찮다는 뜻이고 happy to는 기꺼이 그러겠다는 느낌이에요. 집에 있는 것만으로 만족할 때는 content to를 써요.',
  },
  v276: {
    accepted: ['Why do I feel so irritable today?', 'Why am I feeling so irritable today?'],
    alts: ['Why am I so touchy today?'],
    alternativeNote:
      'touchy는 말에 쉽게 발끈하는 상태에 가까워요. 작은 일에도 짜증이 나는 날에는 irritable이 어울려요.',
  },
  // 헷갈리는 어휘
  v277: {
    accepted: ['I can lend you mine.', "I'll lend mine to you.", 'I can lend mine to you.'],
    alts: ['You can borrow mine.'],
    alternativeNote:
      'borrow는 물건을 가져가는 쪽이 주어예요. 내가 빌려 주겠다고 하면 I’ll lend you mine이라고 해요.',
    reversed: [
      "You'll lend me yours.",
      'You can lend me yours.',
      'I can borrow yours.',
      "I'll borrow yours.",
    ],
    roleNote:
      '내 물건을 상대에게 빌려 주는 상황이에요. 빌려 주는 사람은 I, 받을 사람은 you, 내 물건은 mine이에요.',
  },
  v278: {
    accepted: ['I teach mathematics.', 'I teach maths.', 'Math is the subject I teach.'],
    alts: ["I'm a math teacher."],
    alternativeNote:
      'a math teacher는 직업을 말해요. 어떤 과목을 가르치는지에 초점을 맞추면 I teach math라고 해요.',
  },
  v279: {
    accepted: [
      'Do you usually wear glasses?',
      'Do you wear eyeglasses?',
      'Do you normally wear glasses?',
    ],
    alts: ['Do you use glasses?'],
    alternativeNote:
      'use glasses도 안경 사용 여부를 물을 수 있어요. 평소 안경을 쓰는지 물을 때는 wear glasses가 흔해요.',
  },
  v280: {
    accepted: ["The storm isn't going to last long.", "The storm won't last very long."],
    alts: ['The storm will pass soon.'],
    alternativeNote:
      'pass soon은 폭풍이 곧 지나간다는 말이에요. 오래 지속되지 않을 거라는 뜻은 won’t last long으로 전해요.',
    opposites: ['The storm will last a long time.'],
  },
  v281: {
    accepted: ["There's another way to do it.", 'We have another way.', 'We could try another way.'],
    alts: ["There's a different way to do it."],
    alternativeNote:
      'different는 기존 방법과 다르다는 점을 강조해요. 대안 하나가 더 있다고 말할 때는 another way를 써요.',
  },
  v282: {
    accepted: ["We're almost at our destination.", "We've almost made it.", "We're almost there now."],
    alts: ["We're nearly there.", "We're just about there."],
    alternativeNote:
      'nearly와 just about도 목적지에 다 왔다는 뜻이에요. almost는 도착까지 조금 남았을 때 there 앞에 바로 쓸 수 있어요.',
  },
  v283: {
    accepted: [
      "Let's go to a quiet place.",
      'How about going somewhere quiet?',
      "Let's find somewhere quiet.",
    ],
    alts: ["Let's go somewhere with less noise."],
    alternativeNote:
      'less noise는 지금보다 덜 시끄러운 곳을 뜻해요. 조용한 곳을 찾는다면 somewhere 뒤에 quiet을 붙여요.',
  },
  v284: {
    accepted: ["It's quite cold out.", "It's quite chilly outside."],
    alts: ["It's pretty cold outside."],
    alternativeNote:
      'pretty cold는 꽤 춥다는 일상적인 말이에요. quite도 형용사 cold 앞에 놓여 정도를 나타내요.',
  },
  v285: {
    accepted: [
      "Actually, I've already eaten.",
      "I've actually already eaten.",
      'Actually, I already ate.',
      'I actually ate already.',
      'I actually already ate.',
    ],
    alts: ["As a matter of fact, I've already eaten."],
    alternativeNote:
      'as a matter of fact는 사실을 덧붙이거나 바로잡는 표현이에요. 대화에서는 actually 한 단어로 가볍게 시작할 수 있어요.',
  },
  v286: {
    accepted: ['Today is especially busy.', "It's been especially busy today."],
    alts: ["It's busier than usual today."],
    alternativeNote:
      'busier than usual은 평소와 직접 비교해요. 유난히 바쁜 날이라는 느낌은 especially busy로 전할 수 있어요.',
  },
  v287: {
    accepted: ['They both attend the same school.', 'The two of them attend the same school.'],
    alts: ['They go to the same school.', 'They both go to the same school.'],
    alternativeNote:
      'go to school은 일상적인 표현이에요. 어느 학교에 다니는지를 조금 더 격식 있게 말하면 attend 뒤에 학교가 바로 와요.',
  },
  v288: {
    accepted: [
      "Let's discuss your plans together.",
      'Shall we discuss your plans?',
      'Can we discuss your plans?',
    ],
    alts: ["Let's talk about your plans.", "Let's go over your plans."],
    alternativeNote:
      'talk about은 이야기를 나누고 go over는 계획을 하나씩 살펴보자는 뜻이에요. discuss에는 about 없이 your plans를 바로 붙여요.',
  },
  v289: {
    accepted: [
      'Can you remind me of your name?',
      'Would you remind me of your name?',
      'Would you mind reminding me of your name?',
    ],
    alts: ['What was your name again?', 'Could you tell me your name again?'],
    alternativeNote:
      'What was your name again은 다시 묻는 편한 말이에요. 한 번 들었다는 점을 담아 정중하게 물으려면 remind me of를 써요.',
    omissions: { of: ['Could you remind me your name?', 'Can you remind me your name?'] },
    reversed: ['Could I remind you of my name?', 'Can I remind you of my name?'],
    roleNote:
      '상대의 이름을 다시 듣고 싶어요. 알려 주는 사람은 you, 듣는 사람은 me, 궁금한 이름은 your name이에요.',
  },
  v290: {
    accepted: [
      "I wasn't expecting this.",
      'I did not expect this to happen.',
      "I didn't expect it to turn out this way.",
    ],
    alts: ["I didn't see this coming."],
    alternativeNote:
      'not see something coming은 일이 이렇게 될 줄 몰랐다는 구어 표현이에요. 예상하지 못했다는 기본 동사는 expect예요.',
    opposites: ['I expected this.'],
  },
  v291: {
    accepted: [
      'Do you accept cash?',
      'Is cash accepted here?',
      'Do you accept cash payments here?',
      'Do you accept cash payments?',
    ],
    alts: ['Do you take cash?', 'Can I pay in cash here?'],
    alternativeNote:
      'take cash는 가게에서 현금을 받는지 편하게 묻는 말이에요. accept cash도 같은 상황에 쓰고, pay in cash는 내 결제 방법을 중심으로 물어요.',
  },
  v292: {
    accepted: [
      'Everyone except me knew.',
      'Everyone knew about it except me.',
      'Everybody knew except me.',
    ],
    alts: ['Everyone but me knew.', "I was the only one who didn't know."],
    alternativeNote:
      'but me도 나만 제외한다는 뜻이에요. except 뒤에 나를 가리키는 목적격 me를 놓으면 같은 의미가 돼요.',
  },
  v293: {
    accepted: ['How does this affect us?', 'In what way does that affect us?'],
    alts: ['What effect does that have on us?', 'How does that impact us?'],
    alternativeNote:
      'effect는 have an effect on에 쓰는 명사이고 impact는 동사로도 써요. affect 뒤에는 영향을 받는 us가 바로 와요.',
    reversed: ['How do we affect that?'],
    roleNote: '변화가 우리에게 미칠 영향을 묻고 있어요. 영향을 주는 쪽은 that, 영향을 받는 쪽은 us예요.',
  },
  v294: {
    accepted: [
      'It had no effect at all.',
      "It didn't have any effect.",
      'There was no effect.',
      "It didn't have an effect.",
    ],
    alts: ['It made no difference.', "It didn't work at all."],
    alternativeNote:
      'make no difference는 달라진 게 없다는 말이에요. 기대한 결과가 전혀 없었다면 have no effect로 표현할 수 있어요.',
    opposites: ['It had an effect.', 'It had a big effect.'],
  },
  v295: {
    accepted: [
      'I have very sensitive skin.',
      'My skin is really sensitive.',
      'My skin is extremely sensitive.',
    ],
    alts: ['My skin reacts very easily.'],
    alternativeNote:
      'react easily는 피부에 반응이 쉽게 나타난다는 설명이에요. 피부 타입을 한마디로 나타낼 때는 sensitive skin이라고 해요.',
  },
  v296: {
    accepted: ["That's the most sensible option.", "I think that's the most sensible plan."],
    alts: ["That's the most reasonable plan.", 'That plan makes the most sense.'],
    alternativeNote:
      'reasonable은 이치에 맞는다는 뜻이에요. 현실적으로 판단이 현명하다는 느낌은 sensible에 잘 담겨요.',
  },
  v297: {
    accepted: [
      "How's the economic outlook?",
      "What's your take on the economic outlook?",
      'What do you think of the economic outlook?',
    ],
    alts: ["How's the economy looking?", "What's the outlook for the economy?"],
    alternativeNote:
      'economy는 경제라는 명사예요. 경제의 향후 전망을 짧게 말하면 형용사 economic과 outlook을 붙여요.',
  },
  v298: {
    accepted: ['This car is very economical on fuel.', 'This car is economical to drive.'],
    alts: ['This car gets good gas mileage.', 'This car is fuel-efficient.'],
    alternativeNote:
      'get good gas mileage는 연료 한 단위로 멀리 간다는 말이에요. 운행 비용이 적다는 뜻까지 담으면 economical to run이라고 해요.',
  },
  v299: {
    accepted: [
      'These two colors complement each other.',
      'The two colors complement one another.',
      'These colors complement each other well.',
    ],
    alts: [
      'The two colors go well together.',
      'These two colors look good together.',
      'These two colors go well together.',
    ],
    alternativeNote:
      'go well together는 조화롭다는 뜻이에요. 두 색이 서로의 장점을 살린다는 느낌을 더하면 complement each other라고 해요.',
    opposites: ['The two colors clash.'],
    recognitionForms: ['The two colours complement each other.'],
  },
  v300: {
    accepted: [
      "I'll take it as a compliment.",
      'I take that as a compliment.',
      "I'm going to take that as a compliment.",
    ],
    alts: ["I'll take that as praise."],
    alternativeNote:
      'praise는 칭찬이나 찬사를 통틀어 가리켜요. 상대가 건넨 말 한마디를 칭찬으로 받아들일 때는 a compliment라고 해요.',
    omissions: { as: ["I'll take that a compliment."] },
  },
});
