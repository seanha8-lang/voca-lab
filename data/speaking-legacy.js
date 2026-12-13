// 기존 어휘와 연결된 말하기. 문장 전체의 의미와 화자, 목표 표현을 기준으로 분류합니다.
applySpeakingAnswers({
  v1: {
    accepted: ['You can easily get it done before dinner.', 'You can easily finish that before dinner.'],
    alts: ['You can finish it before dinner with no trouble.'],
    alternativeNote:
      'with no trouble은 어려움 없이 해낼 수 있다는 뜻이에요. 같은 의미의 easily는 동사 앞에도 놓을 수 있어요.',
  },
  v2: {
    accepted: ['Our customers requested more vegetarian choices.'],
    alts: ['People who eat here asked us to add more vegetarian dishes.'],
    alternativeNote:
      '식당에서 먹는 사람들을 풀어 설명했어요. 구매하거나 서비스를 이용하는 손님을 한 단어로 부르면 customers예요.',
  },
  v3: {
    accepted: [
      'Hand-wash this sweater because the fabric is delicate.',
      'Please wash this sweater by hand. The fabric is delicate.',
    ],
    alts: ['Wash this sweater by hand. The fabric is fragile.'],
    alternativeNote:
      'fragile은 옷감이 쉽게 손상된다는 뜻이에요. 조심히 다뤄야 할 만큼 여리다는 느낌은 delicate로도 표현해요.',
  },
  v4: {
    accepted: [
      'Can I borrow your charger until noon?',
      'May I borrow your charger until noon?',
      'Could I borrow your charger until twelve?',
      'Could I borrow your charger till noon?',
      'Could I borrow your charger until noon, please?',
      'Can I borrow your charger till noon?',
    ],
    alts: ['Could you lend me your charger until noon?', 'Can I use your charger until noon?'],
    alternativeNote:
      'lend는 빌려주는 사람이 주어이고 use는 쓰는 행동에 초점을 둬요. 내가 빌릴 때는 I borrow를 써요.',
    omissions: {
      until: ['Could I borrow your charger noon?'],
    },
  },
  v5: {
    accepted: ['Just watching the game left me exhausted.', 'I was exhausted just watching the game.'],
    alts: ['I was worn out just from watching the game.'],
    alternativeNote:
      'worn out은 지쳤다는 편한 표현이에요. 기운이 다 빠졌다는 느낌을 한 단어로 표현하면 exhausted예요.',
  },
  v6: {
    accepted: ['Nobody was able to persuade him to stay.', 'Nobody could persuade him to stay.'],
    alts: ['No one could talk him into staying.'],
    alternativeNote: 'talk him into 뒤에는 staying을 써요. persuade him 뒤에는 to stay가 와요.',
    opposites: [
      'Everyone could persuade him to stay.',
      'Someone could persuade him to stay.',
      'Anyone could persuade him to stay.',
    ],
    roleNote: '붙잡고 싶은 사람이 him이에요. 설득하려는 사람이 주어, 설득당하는 사람이 목적어로 와요.',
    reversed: ['He could persuade no one to stay.'],
    omissions: {
      to: ['No one could persuade him stay.'],
    },
  },
  v7: {
    accepted: ['He canceled his appointment at the hair salon.', 'He cancelled his hair appointment.'],
    alts: ['He called off his visit to the hairdresser.'],
    alternativeNote:
      'visit은 방문에 초점을 둬요. 미리 정한 시간을 취소했다는 뜻을 분명히 하려면 appointment를 써요.',
  },
  v8: {
    accepted: ['That was definitely the highlight.', 'That definitely was the best part.'],
    alts: ['That was the best part for sure.'],
    alternativeNote:
      'for sure를 끝에 두면 확신을 편하게 드러내요. definitely는 was 뒤에 넣어도 자연스러워요.',
  },
  v9: {
    accepted: ['The revenue from ticket sales covered the costs.'],
    alts: ['We sold enough tickets to pay for everything.'],
    alternativeNote: '표를 충분히 팔았다는 말이에요. 판매로 들어온 돈에 초점을 두면 ticket revenue가 돼요.',
  },
  v10: {
    accepted: ['They were reluctant to make changes to the plan.'],
    alts: ["They didn't really want to change the plan."],
    alternativeNote:
      "didn't really want to는 별로 하고 싶지 않았다는 말이에요. 꺼리는 태도를 형용사 reluctant로도 나타내요.",
  },
  v11: {
    accepted: ['There was a last-minute change to the schedule.'],
    alts: ['The plans changed at the very last moment.'],
    alternativeNote:
      'plans는 예정한 일 전반을 말해요. 시간표나 일정이 바뀌었다는 점은 schedule이 더 분명해요.',
  },
  v12: {
    accepted: ['My commute is more convenient with this new train line.'],
    alts: ['The new train line makes getting to work easier.'],
    alternativeNote:
      'easier는 수고가 줄었다는 뜻이에요. 이용하기 편리해졌다는 점을 말하려면 more convenient를 써요.',
  },
  v13: {
    accepted: [
      "I'd recommend reserving a table first.",
      'I recommend that you book a table first.',
      'I recommend reserving a table first.',
    ],
    alts: ['You should book a table first.'],
    alternativeNote:
      'should는 상대에게 바로 조언하는 말이에요. 추천하는 입장을 밝힐 때는 I recommend 뒤에 booking을 이어요.',
  },
  v14: {
    accepted: ['I requested a refund for the ticket.', 'I asked for a refund for my ticket.'],
    alts: ['I asked for my money back on the ticket.'],
    alternativeNote:
      'ask for my money back은 돈을 돌려 달라는 일상 표현이에요. 환불금을 명사 refund로도 말할 수 있어요.',
    omissions: {
      for: ['I asked a refund on the ticket.'],
    },
  },
  v15: {
    accepted: ['They moved the deadline to Friday.'],
    alts: ["It's due on Friday now."],
    alternativeNote:
      'due는 언제까지 내야 하는지를 말해요. 마감 시한 자체가 옮겨졌다면 deadline을 주어로 쓸 수 있어요.',
  },
  v16: {
    accepted: [
      'She is a colleague on the design team.',
      "She's one of my colleagues from the design team.",
    ],
    alts: ["She's a coworker from the design team."],
    alternativeNote:
      'coworker도 직장 동료예요. 업무상 함께 일하는 사람을 소개할 때 colleague라고 할 수도 있어요.',
  },
  v17: {
    accepted: [
      'Will Dr. Kim be available this afternoon?',
      'Is Dr. Kim available to see me this afternoon?',
    ],
    alts: ['Can I see Dr. Kim this afternoon?', 'Can I see Doctor Kim this afternoon?'],
    alternativeNote:
      'Can I see는 진료를 받을 수 있는지 직접 물어요. 선생님에게 빈 시간이 있는지는 available로 물어봐요.',
    recognitionForms: [
      'Will Doctor Kim be available this afternoon?',
      'Is Doctor Kim available to see me this afternoon?',
    ],
  },
  v18: {
    accepted: ["I'm disappointed you didn't call."],
    alts: ["I'm sad you didn't call."],
    alternativeNote:
      'sad는 슬픈 감정을 드러내요. 기다리던 전화가 오지 않아 서운한 마음은 disappointed로 표현해요.',
    roleNote: '전화하지 않은 쪽이 you이고 서운한 쪽이 I예요.',
    reversed: ["You're disappointed that I didn't call."],
  },
  v19: {
    accepted: ["We're grateful to everyone who showed up.", "We're grateful to all of you for coming."],
    alts: ['Thank you all for coming.'],
    alternativeNote:
      '직접 고맙다고 인사한 문장이에요. grateful을 쓰면 감사하는 마음에 초점을 두고 to 뒤에 사람을 넣어요.',
  },
  v20: {
    accepted: ['Try not to be nervous about the test.'],
    alts: ["Don't worry about the test."],
    alternativeNote: "worry는 걱정하는 마음을 말해요. 긴장을 풀라고 할 때는 Don't be nervous라고도 해요.",
    opposites: ['Be nervous about the test.', 'You should be nervous about the test.'],
  },
  v21: {
    accepted: ['My luggage was too heavy for me to carry.'],
    alts: ["I couldn't carry my bags because they were too heavy."],
    alternativeNote:
      '여러 가방을 bags라고 셀 수 있어요. 짐 전체를 가리키는 luggage에는 단수 동사 was를 써요.',
    opposites: ['My luggage was light enough to carry.'],
  },
  v22: {
    accepted: ['I have my boarding pass on my phone.'],
    alts: ['I have a mobile pass for my flight.'],
    alternativeNote: '비행기 탑승에 필요한 모바일 표를 설명했어요. 탑승권의 이름은 boarding pass예요.',
  },
  v23: {
    accepted: [
      'We canceled our hotel reservation.',
      'We cancelled the hotel reservation.',
      'We cancelled our hotel reservation.',
    ],
    alts: ['We canceled our hotel booking.'],
    alternativeNote:
      '숙소에 방을 잡은 일은 booking으로도 말해요. 예약을 취소하는 표현 cancel a reservation도 연습해 보세요.',
  },
  v24: {
    accepted: ['Paris is a popular tourist destination.'],
    alts: ['Lots of tourists like to visit Paris.'],
    alternativeNote:
      '관광객의 행동을 풀어 말했어요. 파리를 인기 있는 여행지로 소개하려면 tourist destination을 써요.',
  },
  v25: {
    accepted: ['She completed her writing assignment early.'],
    alts: ['She got her writing homework done early.'],
    alternativeNote:
      'homework는 숙제 전체를 뜻해요. 정해진 글쓰기 과제 한 건을 말할 때는 writing assignment가 잘 맞아요.',
  },
  v26: {
    accepted: ['For a moment, she concentrated on the map.'],
    alts: ['She focused on the map for a moment.'],
    alternativeNote:
      'focus와 concentrate는 모두 한곳에 주의를 모은다는 뜻이에요. 두 동사 모두 대상 앞에 on을 써요.',
  },
  v27: {
    accepted: [
      'He summarized the entire story in a single sentence.',
      'He summarised the whole story in one sentence.',
    ],
    alts: ['He summed up the whole story in one sentence.'],
    alternativeNote: 'sum up은 간추려 말할 때 쓰는 구동사예요. 한 단어로 요약했다고 하면 summarized예요.',
  },
  v28: {
    accepted: ['We need to find a more efficient way of packing.'],
    alts: ['We need a way to pack that wastes less time.'],
    alternativeNote:
      '시간을 덜 낭비하는 방법이라는 뜻이에요. 효율을 말하는 efficient는 노력이나 자재를 아끼는 뜻도 담을 수 있어요.',
  },
  v29: {
    accepted: ['She negotiated her pay before starting the job.'],
    alts: ['She worked out her pay with them before starting.'],
    alternativeNote:
      'worked out은 의논해 정했다는 결과를 말해요. 조건을 놓고 협상했다는 점은 negotiated가 더 선명해요.',
  },
  v30: {
    accepted: ['We set a low budget for the party.'],
    alts: ['We set aside a little money for the party.'],
    alternativeNote:
      'set aside는 돈을 따로 마련했다는 말이에요. 쓸 수 있는 금액을 계획했다면 set a budget이라고 해요.',
  },
  v31: {
    accepted: ['When the weather is nice, I usually commute on foot.'],
    alts: ["I usually walk to work when it's nice out."],
    alternativeNote:
      'walk to work는 걸어서 출근한다는 일상 표현이에요. commute는 집과 직장을 오가는 일을 가리켜요.',
  },
  v32: {
    accepted: ['It takes five minutes to apply online.'],
    alts: ['You can submit your application online in five minutes.'],
    alternativeNote:
      'submit your application은 신청서를 제출하는 단계에 초점을 둬요. 신청 절차 전체는 apply로 표현할 수 있어요.',
  },
  v33: {
    accepted: ['Could you estimate how big the room is?', 'Could you estimate the size of the room?'],
    alts: ["Can you give me a rough idea of the room's size?"],
    alternativeNote:
      'a rough idea는 대략 어느 정도인지 알려 달라는 말이에요. 어림잡는 동작을 동사 estimate로도 나타내요.',
  },
  v34: {
    accepted: ["This pain is temporary. It'll go away soon.", 'The pain is temporary. It will pass.'],
    alts: ["The pain won't last long."],
    alternativeNote:
      "won't last long은 오래가지 않을 거라는 말이에요. 일시적이라는 성격을 형용사 temporary로 표현해도 돼요.",
    opposites: ["The pain is permanent and won't go away."],
  },
  v35: {
    accepted: ['It was a small but significant change.'],
    alts: ['The change was minor, but it mattered.'],
    alternativeNote:
      'it mattered는 그 변화에 의미가 있었다는 말이에요. significant가 꼭 규모가 크다는 뜻은 아니에요.',
  },
  v36: {
    accepted: ['The store sells various types of tea.'],
    alts: ['The shop sells lots of different teas.'],
    alternativeNote:
      'different teas는 종류가 서로 다르다는 말이에요. 다양한 종류라는 표현은 various kinds of tea예요.',
  },
  v37: {
    accepted: ['Despite the distance, we still maintain a close friendship.'],
    alts: ["We've stayed close friends despite the distance."],
    alternativeNote:
      'stay close friends는 친구 사이가 여전히 가깝다는 편한 말이에요. 관계를 유지한다는 동사는 maintain이에요.',
  },
  v38: {
    accepted: ["Music changes a room's atmosphere."],
    alts: ['Music changes the mood in a room.'],
    alternativeNote:
      'mood는 공간에서 느끼는 기분을 강조해요. atmosphere는 그 공간의 전반적인 분위기를 가리켜요.',
  },
  v39: {
    accepted: ['My boss was furious over the mistake.', 'My boss was furious about that mistake.'],
    alts: ['My boss was really angry about the mistake.'],
    alternativeNote:
      'really angry처럼 화가 난 정도를 강조할 수 있어요. furious는 한 단어로 강한 분노를 나타내요.',
  },
  v40: {
    accepted: ['There was a huge queue at the counter.'],
    alts: ['There was a really long line at the counter.'],
    alternativeNote: 'really long은 줄의 길이에 초점을 둬요. huge도 줄이 엄청 길었다는 느낌을 줘요.',
  },
  v41: {
    accepted: ['That was a generous present for a colleague.'],
    alts: ["That was quite a lot to spend on a coworker's gift."],
    alternativeNote:
      '쓴 금액이 컸다는 말이에요. generous는 돈이나 마음을 넉넉히 쓴 태도까지 표현할 수 있어요.',
  },
  v42: {
    accepted: ['Checking the address twice is essential.'],
    alts: ['You really need to double-check the address.'],
    alternativeNote:
      'really need to는 꼭 하라고 직접 당부해요. essential은 그 행동이 필수라는 점을 말해요.',
  },
  v43: {
    accepted: ['Is this a permanent position?'],
    alts: ['Is this a job with no fixed end date?'],
    alternativeNote:
      '종료일이 정해져 있지 않은 고용 조건을 풀어 말했어요. permanent는 고용 기간과 관련된 말이에요.',
    opposites: ['Is this a temporary job?'],
  },
  v44: {
    accepted: ['We had a brief conversation in the hall.', 'We had a brief talk in the hallway.'],
    alts: ['We talked for a bit in the hallway.'],
    alternativeNote:
      'for a bit은 대화한 시간이 잠깐이었다는 말이에요. 짧은 대화 자체를 가리키면 a brief chat이에요.',
  },
  v45: {
    accepted: ["We've run out of time.", 'We just ran out of time.'],
    alts: ['Time ran out.', "We're out of time."],
    alternativeNote:
      'Time ran out은 시간 자체가 다 됐다는 뜻이고, We’re out of time은 남은 시간이 없는 상태예요. 이번에는 we를 주어로 run out of를 써 보세요.',
  },
  v46: {
    accepted: ['We grabbed a bite to eat at the station.'],
    alts: ['We had a quick snack at the station.'],
    alternativeNote:
      'snack은 간식이라는 뜻이에요. grab a bite는 간식이나 간단한 식사를 할 때 모두 쓸 수 있어요.',
    omissions: {
      a: ['We grabbed bite at the station.'],
    },
  },
  v47: {
    accepted: ["Why don't we catch up while you're in town?", "Let's catch up while you're here."],
    alts: ["Let's get together and trade news while you're here."],
    alternativeNote:
      '만나서 소식을 나누자는 말이에요. 오랜만에 만나 밀린 이야기를 주고받는 일을 catch up으로 표현해요.',
    omissions: {
      up: ["Let's catch while you're in town."],
    },
  },
  v48: {
    accepted: ['Drop by whenever you like.', 'Feel free to drop by anytime.'],
    alts: ['Stop by whenever you want.'],
    alternativeNote: 'stop by도 잠시 방문한다는 말이에요. drop by는 편하게 들르라는 초대에 잘 어울려요.',
    omissions: {
      by: ['Drop anytime you want.'],
    },
  },
  v49: {
    accepted: [
      'Would you like to hang out later?',
      'Want to hang out later?',
      'Do you wanna hang out later?',
    ],
    alts: ['Do you want to get together later?', 'Do you want to hang later?'],
    alternativeNote:
      '같이 시간을 보내자는 말이에요. 친한 사이에서는 hang만 쓰기도 해요. 이번에는 두 단어를 모두 넣어 hang out을 연습해 보세요.',
  },
  v50: {
    accepted: ['I was keeping an eye on the oven.'],
    alts: ['I watched the oven.'],
    alternativeNote:
      'watched는 지켜봤다는 뜻이에요. keep an eye on은 문제가 생기지 않게 살피는 느낌도 담아요.',
    omissions: {
      on: ['I kept an eye the oven.'],
      an: ['I kept eye on the oven.'],
    },
  },
  v51: {
    accepted: ['I took a short nap on the train.'],
    alts: ['I napped on the train.'],
    alternativeNote: 'nap을 동사로 쓰면 napped예요. 명사로 쓸 때는 take a nap이라고 해요.',
    omissions: {
      a: ['I took nap on the train.'],
    },
  },
  v52: {
    accepted: ['She was in a hurry when she left.'],
    alts: ['She rushed out.'],
    alternativeNote:
      'rushed out은 서둘러 나가는 동작을 말해요. in a hurry는 그때 마음이 급한 상태를 설명해요.',
    omissions: {
      a: ['She left in hurry.'],
    },
  },
  v53: {
    accepted: ["This sentence doesn't make any sense."],
    alts: ['This sentence is illogical.'],
    alternativeNote:
      "illogical은 논리에 맞지 않는다는 말이에요. 일상에서는 내용이 이해되지 않을 때도 doesn't make sense라고 해요.",
    opposites: ['This sentence makes sense.', 'This sentence makes perfect sense.'],
  },
  v54: {
    accepted: ["I can't figure out how this thing works.", 'I can’t figure out how it works.'],
    alts: ["I don't understand how this works."],
    alternativeNote:
      "이해하지 못했다는 상태를 말했어요. can't figure out에는 생각해 봐도 알아내지 못한다는 느낌이 있어요.",
    opposites: ['I can figure out how this works.'],
  },
  v55: {
    accepted: ['He gave us a ride out to the airport.'],
    alts: ['He drove us to the airport.', 'He gave us a lift to the airport.'],
    alternativeNote:
      '차로 데려다줬다는 말이에요. give someone a ride와 give someone a lift는 차에 태워 주는 상황에 잘 어울려요.',
    roleNote: '공항까지 태워 준 사람이 주어 He, 차를 얻어 탄 사람들이 목적어 us예요.',
    reversed: ['We gave him a ride to the airport.'],
    omissions: {
      a: ['He gave us ride to the airport.'],
    },
  },
  v56: {
    accepted: ["Half of the class didn't show up."],
    alts: ['Half the class was absent.', "Half the class didn't show."],
    alternativeNote:
      'absent는 결석한 상태를 말해요. 나타나지 않았다는 뜻으로 didn’t show라고도 하지만 이번에는 show up을 써 보세요.',
  },
  v57: {
    accepted: ['They put off the game because of the rain.', 'The game was put off because of the rain.'],
    alts: ['The game was postponed due to rain.'],
    alternativeNote: 'postpone도 일정을 뒤로 미룬다는 뜻이에요. put off를 수동태로 쓰면 was put off예요.',
    opposites: ['The game went ahead despite the rain.'],
    omissions: {
      off: ['The game was put because of rain.'],
    },
  },
  v58: {
    accepted: ['She works out three times each week.', 'Three times a week, she works out.'],
    alts: ['She exercises three times a week.'],
    alternativeNote:
      'exercise와 work out은 모두 운동한다는 뜻이에요. 구동사로 쓸 때는 work와 out을 띄어 써요.',
    omissions: {
      out: ['She works three times a week.'],
    },
  },
  v59: {
    accepted: ['It turned out that we had the wrong address.'],
    alts: ['We found out we had the wrong address.'],
    alternativeNote:
      'found out은 우리가 알아냈다는 말이에요. it turned out은 뒤늦게 드러난 사실을 앞세워요.',
    omissions: {
      out: ['It turned we had the wrong address.'],
    },
  },
  v60: {
    accepted: ['We need to deal with this first.'],
    alts: ['We have to handle this first.'],
    alternativeNote: 'handle은 문제를 맡아 처리한다는 말이에요. deal을 쓰면 대상 앞에 with가 필요해요.',
    omissions: {
      with: ['We have to deal this first.'],
    },
  },
  v61: {
    accepted: ["They don't get along too well."],
    alts: ["They don't get on very well."],
    alternativeNote:
      'get on도 영국 영어 등에서 사이가 좋다는 뜻이에요. get along 역시 같은 관계를 표현할 수 있어요.',
    opposites: ['They get along very well.'],
    omissions: {
      along: ["They don't get very well."],
    },
  },
  v62: {
    accepted: ['We look forward to hearing from you.', "We're looking forward to your reply."],
    alts: ['We hope to hear from you soon.'],
    alternativeNote:
      '답장이 오기를 바란다는 뜻이에요. 기대하는 마음을 드러낼 때는 look forward to 뒤에 명사나 동명사를 써요.',
    omissions: {
      to: ['We look forward your reply.'],
    },
  },
  v63: {
    accepted: ["It's no wonder you're hungry."],
    alts: ["That explains why you're hungry."],
    alternativeNote:
      '이제 배고픈 이유를 알겠다는 말이에요. 그럴 만하다는 반응은 No wonder로 짧게 표현할 수 있어요.',
    omissions: {
      No: ["Wonder you're hungry."],
    },
  },
  v64: {
    accepted: [
      'By the way, they moved the meeting to three.',
      'By the way, the meeting has been moved to three.',
    ],
    alts: ["Oh, the meeting's been moved to three."],
    alternativeNote:
      'Oh로 생각난 소식을 덧붙였어요. 화제를 바꾼다는 표시로 By the way를 앞에 붙일 수도 있어요.',
    omissions: {
      the: ['By way, the meeting was moved to three.'],
    },
  },
  v65: {
    accepted: ['Sooner or later, it will happen.'],
    alts: ["It'll happen eventually."],
    alternativeNote:
      'eventually는 결국 일어난다는 뜻이에요. sooner or later는 정확한 시기는 몰라도 언젠가라는 느낌을 줘요.',
  },
  v66: {
    accepted: ['He was supposed to give me a call.'],
    alts: ['He was meant to call me.'],
    alternativeNote:
      'was meant to도 원래 하기로 돼 있던 일을 말해요. 약속이나 기대를 나타내는 was supposed to도 연습해 보세요.',
    roleNote: '전화하기로 한 사람이 He이고 전화를 받을 사람이 me예요.',
    reversed: ['I was supposed to call him.'],
    omissions: {
      to: ['He was supposed call me.'],
    },
  },
  v67: {
    accepted: ['We take turns making dinner.'],
    alts: ['We alternate who cooks dinner.'],
    alternativeNote:
      '누가 저녁을 맡는지 번갈아 정한다는 말이에요. take turns 뒤에는 cooking처럼 동명사를 쓸 수 있어요.',
  },
  v68: {
    accepted: ['She got used to living by herself.'],
    alts: ['She adjusted to living alone.'],
    alternativeNote:
      'adjusted to는 새 환경에 적응했다는 말이에요. get used to는 점차 익숙하게 느끼는 상태가 됐다는 뜻이에요.',
    omissions: {
      to: ['She got used living alone.'],
    },
  },
  v69: {
    accepted: [
      'Could you follow up on the request?',
      'Please follow up on that request.',
      'Can you follow up on the request?',
      'Could you please follow up on the request?',
      'Would you please follow up on the request?',
    ],
    alts: ['Please take further action on that request.'],
    alternativeNote:
      '추가 조치를 해 달라는 말이에요. 앞서 처리한 일의 진행을 다시 확인할 때도 follow up on을 써요.',
  },
  v70: {
    accepted: ['For two years, he was in charge of the team.'],
    alts: ['He led the team for two years.'],
    alternativeNote:
      'led는 팀을 이끌었다는 뜻이에요. in charge of는 관리와 책임을 맡은 역할에 초점을 둬요.',
    omissions: {
      of: ['He was in charge the team for two years.'],
    },
  },
  v71: {
    accepted: [
      'He touched base with the supplier to check on progress.',
      'He touched base with our supplier.',
    ],
    alts: ['He got in touch with the supplier.'],
    alternativeNote:
      'get in touch는 연락을 취한다는 말이에요. touch base는 간단히 안부나 진행 상황을 확인하는 느낌이 있어요.',
    omissions: {
      with: ['He touched base the supplier.'],
    },
  },
  v72: {
    accepted: ['Everyone on the team is finally on the same page.'],
    alts: ['The team finally sees eye to eye.'],
    alternativeNote:
      'see eye to eye는 의견이 일치한다는 뜻이에요. on the same page는 상황을 같은 방식으로 이해하는 경우에도 써요.',
    omissions: {
      the: ['The team is finally on same page.'],
    },
  },
  v73: {
    accepted: ['The train got in ahead of schedule.'],
    alts: ['The train arrived earlier than scheduled.'],
    alternativeNote:
      'earlier than scheduled는 예정 시각보다 일렀다는 말이에요. 같은 의미로 ahead of schedule을 문장 끝에 둘 수 있어요.',
    opposites: ['The train arrived behind schedule.', 'The train arrived late.'],
    omissions: {
      of: ['The train arrived ahead schedule.'],
    },
  },
  v74: {
    accepted: ["We're running two days behind schedule."],
    alts: ["We're two days late."],
    alternativeNote:
      'two days late는 이틀 늦었다는 뜻이에요. 계획된 일정이 밀린 상황을 구체적으로 말할 때 behind schedule을 써요.',
    opposites: ['We are two days ahead of schedule.'],
  },
  v75: {
    accepted: ['Who took over your previous position?'],
    alts: ['Who replaced you in your old role?'],
    alternativeNote:
      'replaced you는 누가 자리를 대신했는지 물어요. take over는 그 역할을 넘겨받는 행동에 초점을 둬요.',
  },
  v76: {
    accepted: ["I'm sorry I forgot to get back to him.", 'Sorry, I forgot to get back to him about that.'],
    alts: ['Sorry, I forgot to reply to him.'],
    alternativeNote:
      'reply는 받은 말이나 연락에 답한다는 뜻이에요. get back to는 나중에 다시 연락하는 경우에 잘 맞아요.',
    roleNote: '내가 그에게 다시 연락하지 못해 사과하는 상황이에요.',
    reversed: ['Sorry, he forgot to get back to me.'],
    omissions: {
      to: ['Sorry, I forgot to get back him.'],
    },
  },
  v77: {
    accepted: ['The director signed off on the hiring decision.'],
    alts: ['The director approved the hire.'],
    alternativeNote:
      'approved는 승인을 뜻해요. 책임자가 최종 결정을 내린 상황이라면 signed off on도 잘 어울려요.',
  },
  v78: {
    accepted: ['He came up with a straightforward solution.'],
    alts: ['He thought of a simple solution.'],
    alternativeNote:
      'thought of는 해결책을 떠올렸다는 말이에요. came up with는 아이디어를 새로 찾아냈을 때도 써요.',
    omissions: {
      with: ['He came up a simple solution.'],
    },
  },
  v79: {
    accepted: ['They put together the event in a week.'],
    alts: ['They organized the event in one week.'],
    alternativeNote:
      'organized는 행사를 기획하고 준비했다는 뜻이에요. 필요한 요소를 모아 완성했다는 느낌은 put together로 표현해요.',
  },
  v80: {
    accepted: ["I'll sort out the schedule."],
    alts: ["I'll take care of the scheduling.", 'Let me sort the schedule.'],
    alternativeNote:
      'take care of는 맡아서 처리하겠다는 말이에요. sort는 순서를 정하는 뜻도 있어요. 일정이 꼬여서 바로잡을 때는 sort out이 어울려요.',
  },
  v81: {
    accepted: ['She brought up the budget over lunch.'],
    alts: ['She mentioned the budget at lunch.'],
    alternativeNote:
      'mentioned는 예산을 언급했다는 말이에요. 대화에 새 화제를 꺼냈다는 점은 brought up이 더 잘 드러내요.',
    omissions: {
      up: ['She brought the budget at lunch.'],
    },
  },
  v82: {
    accepted: ['The police narrowed the list of suspects down.'],
    alts: ['The police reduced the number of suspects.'],
    alternativeNote:
      '용의자 수가 줄었다는 결과를 표현했어요. narrow down은 검토하면서 후보를 추리는 과정을 보여 줘요.',
  },
  v83: {
    accepted: ['She handed in her letter of resignation.', 'She handed her resignation in.'],
    alts: ['She submitted her resignation.', 'She turned in her resignation.'],
    alternativeNote:
      '세 표현 모두 사직서를 냈다는 뜻이에요. submit은 격식을 갖춘 상황에, hand in은 일상적인 설명에 잘 맞아요.',
    omissions: {
      in: ['She handed her resignation.'],
    },
  },
  v84: {
    accepted: ['They called off the game.', 'The game has been called off.'],
    alts: ['The game was canceled.', 'The game was cancelled.'],
    alternativeNote:
      'canceled와 cancelled는 모두 취소됐다는 뜻이에요. 구동사로 표현할 때는 called 뒤에 off를 넣어요.',
    opposites: ['The game went ahead as planned.'],
    omissions: {
      off: ['The game was called.'],
    },
  },
  v85: {
    accepted: ['The company looked into what happened in the accident.'],
    alts: ['The company investigated the accident.'],
    alternativeNote:
      'investigate는 사건을 조사한다는 말이에요. 일상에서 원인을 알아볼 때는 look into도 쓸 수 있어요.',
    omissions: {
      into: ['The company looked the accident.'],
    },
  },
  v86: {
    accepted: ['He filled in for the manager while she was on vacation.'],
    alts: ['He covered for the manager while she was on vacation.'],
    alternativeNote:
      'covered for도 업무를 대신한 상황에 어울려요. fill in for는 빈자리를 일시적으로 맡는다는 점이 분명해요.',
    roleNote: '휴가 중인 매니저를 대신해 일한 사람이 He예요.',
    reversed: ['The manager filled in for him during his vacation.'],
    omissions: {
      for: ['He filled in the manager during her vacation.'],
    },
  },
  v87: {
    accepted: [
      'I got the hang of the system in a week.',
      'It took me one week to get the hang of the system.',
    ],
    alts: ['It took me a week to learn how to use the system.'],
    alternativeNote:
      '사용법을 배웠다는 뜻이에요. get the hang of는 직접 해 보면서 요령을 익힌 느낌을 줘요.',
    omissions: {
      of: ['It took me a week to get the hang the system.'],
    },
  },
  v88: {
    accepted: ['She went over the figures twice.'],
    alts: ['She reviewed the numbers twice.'],
    alternativeNote:
      'reviewed는 검토했다는 말이에요. 같은 내용을 일상적으로 말할 때 go over를 과거형 went over로 써요.',
    omissions: {
      over: ['She went the numbers twice.'],
    },
  },
  v89: {
    accepted: [
      'Keeping track of all the emails is hard.',
      'It is difficult to keep track of all the emails.',
    ],
    alts: ["It's difficult to stay on top of all the emails."],
    alternativeNote:
      'stay on top of는 업무를 밀리지 않게 처리하는 뜻도 담아요. keep track of는 계속 확인하고 파악하는 데 초점을 둬요.',
    opposites: ["It's easy to keep track of all the emails."],
    omissions: {
      of: ["It's hard to keep track all the emails."],
    },
  },
  v90: {
    accepted: ['They cut down on their expenses.'],
    alts: ['They reduced their spending.', 'They cut down expenses.'],
    alternativeNote:
      'reduce와 cut down 모두 지출을 줄이는 뜻에 쓸 수 있어요. 어떤 지출을 줄였는지 on 뒤에 붙여 보는 연습이에요.',
    opposites: ['They increased their expenses.'],
  },
  v91: {
    accepted: ['The bus is running about ten minutes late.'],
    alts: ['The bus is ten minutes behind schedule.'],
    alternativeNote:
      'behind schedule은 예정표와 비교해 얼마나 늦은지 나타내요. running late는 이동 중 지연된 상황에 잘 어울려요.',
    opposites: ['The bus is running ten minutes early.'],
  },
  v92: {
    accepted: ['He worked on the report all night long.'],
    alts: ['He spent the whole night writing the report.'],
    alternativeNote:
      'writing은 보고서를 썼다는 구체적인 행동이에요. work on은 자료 준비나 수정 같은 작업도 포함할 수 있어요.',
    omissions: {
      on: ['He worked the report all night.'],
    },
  },
  v93: {
    accepted: [
      'When can we check in?',
      'What time are we able to check in?',
      'What time may we check in?',
      'When are we able to check in?',
      'What time could we check in?',
    ],
    alts: ['When can we register at the front desk?'],
    alternativeNote:
      '프런트에서 접수할 수 있는 시각을 물었어요. 숙소에서 입실 수속을 할 때는 check in이 더 일반적이에요.',
  },
  v94: {
    accepted: [
      'Our flight will take off at noon.',
      'Our plane takes off at noon.',
      'Our flight is taking off at noon.',
    ],
    alts: ['Our flight leaves at noon.'],
    alternativeNote:
      'leaves는 항공편의 출발을 말해요. 바퀴가 땅에서 떨어져 뜨는 순간은 takes off로 표현해요.',
    omissions: {
      off: ['Our flight takes at noon.'],
    },
  },
  v95: {
    accepted: ['We had a brief layover in Dubai.'],
    alts: ['We stopped briefly in Dubai between flights.'],
    alternativeNote:
      '환승편 사이에 잠시 머물렀다는 뜻이에요. 비행편을 바꿀 때 기다리는 시간은 layover라고 해요.',
  },
  v96: {
    accepted: ['I booked a one-way plane ticket.', 'I booked a one-way ticket for the flight.'],
    alts: ['I booked a flight without a return ticket.'],
    alternativeNote: '돌아오는 표가 없다는 점을 풀어 말했어요. 편도 항공편은 a one-way flight라고 해요.',
    opposites: ['I booked a round-trip flight.'],
  },
  v97: {
    accepted: ['It takes about six hours to make the round trip.'],
    alts: ['It takes around six hours there and back.'],
    alternativeNote:
      'there and back은 갔다 오는 길을 말해요. 왕복 전체를 한 번의 여정으로 묶어 말할 때 round trip을 써요.',
  },
  v98: {
    accepted: [
      'Can I switch to an aisle seat?',
      'Could I switch to an aisle seat?',
      'Can I change to an aisle seat?',
      'May I change to an aisle seat?',
      'Could I move to an aisle seat?',
      'Can I move to an aisle seat?',
    ],
    alts: ['Could I move to a seat on the aisle?'],
    alternativeNote:
      '통로 쪽에 있는 좌석이라고 풀어 말했어요. 좌석의 종류를 묻거나 바꿀 때는 aisle seat라고 해요.',
  },
  v99: {
    accepted: ["There's a great view from the window seat."],
    alts: ['You get a great view sitting by the window.'],
    alternativeNote: 'by the window는 창문 옆이라는 위치를 나타내요. 그 자리 자체는 window seat라고 해요.',
  },
  v100: {
    accepted: ['He missed the connecting flight.', 'He missed his connecting plane.'],
    alts: ["He didn't make his connection."],
    alternativeNote:
      'make a connection은 다음 교통편을 제때 탄다는 뜻이에요. 놓친 비행기를 분명히 하려면 missed his connecting flight라고 해요.',
    opposites: ['He made his connecting flight.'],
  },
  v101: {
    accepted: [
      'It took three days to get over jet lag.',
      'It took me three days to recover from the jet lag.',
    ],
    alts: ['I needed three days to adjust to the time difference.'],
    alternativeNote:
      '시간대 차이에 적응했다는 뜻이에요. 그 차이로 생긴 피로와 수면 문제는 jet lag이라고 해요.',
  },
  v102: {
    accepted: ['My suitcase never showed up at baggage claim.', 'My bag never showed up at baggage claim.'],
    alts: ['My bag never came out on the carousel.'],
    alternativeNote:
      'carousel은 가방이 나오는 회전 벨트예요. 공항에서 수하물을 찾는 구역 전체는 baggage claim이라고 해요.',
    opposites: ['My bag arrived at baggage claim.', 'My suitcase showed up at baggage claim.'],
  },
  v103: {
    accepted: ['They changed the departure gate at the last minute.'],
    alts: ['They switched gates at the last minute.'],
    alternativeNote:
      '공항에서는 gates만으로도 탑승구가 통해요. 출발 탑승구임을 분명히 하려면 departure gate라고 해요.',
  },
  v104: {
    accepted: ['Our train was delayed for an hour.', 'Our train was delayed an hour.'],
    alts: ['Our train was an hour late.'],
    alternativeNote:
      'an hour late는 예정 시각보다 한 시간 늦었다는 말이에요. 지연된 일을 설명할 때는 was delayed by an hour도 써요.',
    opposites: ['Our train was an hour early.', 'Our train arrived an hour early.'],
  },
  v105: {
    accepted: [
      'Is that for here or to go?',
      'Will that be for here or to go?',
      'Would you like that for here or to go?',
      'For here or to go?',
      'Will this be for here or to go?',
      'Would you like this for here or to go?',
    ],
    alts: ['Are you eating in or taking it away?', 'Is that to eat in or take away?'],
    alternativeNote:
      '손님이 먹고 갈지 가져갈지 묻는 말이에요. 미국 매장에서는 for here와 to go를 짝지어 물을 수 있어요.',
  },
  v106: {
    accepted: ['They split the bill every time.', 'They always split the check.'],
    alts: ['They always go Dutch.'],
    alternativeNote:
      'go Dutch는 각자 자기 몫을 내는 말이에요. split the bill은 총액을 여러 사람이 나눠 내는 상황에 두루 써요.',
    omissions: {
      the: ['They always split bill.'],
    },
  },
  v107: {
    accepted: ['He asked for a water refill.', 'He asked for a refill on his water.'],
    alts: ['He asked for more water.'],
    alternativeNote: '물을 더 달라는 말이에요. 마신 물을 다시 채워 달라고 할 때는 a refill을 써요.',
  },
  v108: {
    accepted: ['He always asks for his beef medium rare.'],
    alts: ['He always asks for his beef to be cooked with a warm red center.'],
    alternativeNote: '중심부가 따뜻하면서 붉게 남아 있기를 주문했어요. 익힘 정도의 이름은 medium rare예요.',
  },
  v109: {
    accepted: ['Seafood is what she is allergic to.'],
    alts: ['She has a seafood allergy.', 'She has an allergy to seafood.'],
    alternativeNote:
      '명사 allergy를 써서 알레르기가 있다고 말했어요. 형용사 allergic을 쓰면 대상 앞에 to가 와요.',
    omissions: {
      to: ['She is allergic seafood.'],
    },
  },
  v110: {
    accepted: ['Last year, she became a vegetarian.', 'She became vegetarian last year.'],
    alts: ['She stopped eating meat and fish last year.'],
    alternativeNote:
      '고기와 생선을 끊었다고 설명했어요. 채식을 하는 사람을 가리키는 명사는 a vegetarian이에요.',
  },
  v111: {
    accepted: ["You'll find the receipt in the bag."],
    alts: ['Your proof of purchase is in the bag.'],
    alternativeNote:
      'proof of purchase는 구매 사실을 보여 주는 자료예요. 결제할 때 받은 영수증을 구체적으로 말하려면 receipt를 써요.',
  },
  v112: {
    accepted: [
      'Could you check my change?',
      'Can you double-check my change?',
      'Could you double-check my change?',
      'Could you check my change, please?',
    ],
    alts: ['Could you check that you gave me the right amount back?'],
    alternativeNote: '돌려받은 금액이 맞는지 풀어 물었어요. 거스름돈을 한 단어로 가리키면 change예요.',
    roleNote: '거스름돈을 받은 사람이 내 금액이 맞는지 확인해 달라고 부탁하고 있어요.',
    reversed: ['Can I check your change?'],
  },
  v113: {
    accepted: ['Near the station, we found a hotel with a vacancy.'],
    alts: ['We found a hotel near the station with a room available.'],
    alternativeNote: '이용할 수 있는 객실을 풀어서 표현했어요. 호텔의 빈방은 a vacancy라고도 해요.',
  },
  v114: {
    accepted: ['The guests complained about the cold water.', 'Guests complained that the water was cold.'],
    alts: ["Guests said they weren't happy with the cold water."],
    alternativeNote:
      '손님들이 만족하지 못했다고 전하는 말이에요. 불만을 직접 제기한 행동은 complained로 나타내요.',
  },
  v115: {
    accepted: ['You get to enjoy sightseeing and a history lesson on the walking tour.'],
    alts: ['You see the sights and learn about history on the walk.'],
    alternativeNote:
      '명소를 보는 행동을 see the sights로 풀어 말했어요. 관광이라는 활동을 명사로 부르면 sightseeing이에요.',
  },
  v116: {
    accepted: ['Getting around without a car is hard.', "It's difficult to get around without a car."],
    alts: ["It's hard to go from place to place without a car."],
    alternativeNote:
      '여러 장소 사이를 오간다는 뜻이에요. 한 지역 안을 돌아다니는 일은 get around로 간단히 말해요.',
    opposites: ["It's easy to get around without a car."],
    omissions: {
      around: ["It's hard to get without a car."],
    },
  },
  v117: {
    accepted: ['If you get lost, ask someone.', 'Ask someone for help if you get lost.'],
    alts: ['Ask someone for directions if you lose your way.'],
    alternativeNote: 'lose your way도 길을 잃는다는 뜻이에요. get lost는 방향을 잃게 되는 상황을 나타내요.',
  },
  v118: {
    accepted: [
      'Where can I find the exchange rate?',
      'Where can I look up the exchange rate?',
      'Could you tell me where I can check the exchange rate?',
    ],
    alts: ['Where can I see how much my money is worth in the local currency?'],
    alternativeNote:
      '내 돈을 현지 통화로 바꾼 가치를 묻는 말이에요. 두 통화의 교환 비율은 exchange rate라고 해요.',
  },
  v119: {
    accepted: [
      'Is this bag small enough to use as a carry-on?',
      'Is this bag small enough to be a carry-on?',
      'Is this bag small enough for a carry-on?',
    ],
    alts: ['Is this bag small enough to take on board?'],
    alternativeNote:
      '비행기 안으로 가져갈 수 있는 크기인지 물었어요. 기내 반입 짐을 가리키는 명사는 a carry-on이에요.',
  },
  v120: {
    accepted: ['On the way, we got stuck in traffic.'],
    alts: ['We hit a traffic jam getting there.'],
    alternativeNote: '교통 체증을 만났다는 말이에요. 목적지로 가던 중임을 나타낼 때는 on the way를 써요.',
    omissions: {
      the: ['We got stuck in traffic on way.'],
    },
  },
  v121: {
    accepted: [
      'Could I order now?',
      'May I order now?',
      'Can I place my order now?',
      'Could I place my order now?',
      'May I place my order now?',
    ],
    alts: ['Could you take my order now?', 'Could I tell you what I’d like now?'],
    alternativeNote:
      'take my order는 직원이 주문을 받는 관점에서 한 부탁이에요. 직접 원하는 것을 말해도 되는지 물을 수도 있어요. 손님이 주문하는 동작은 order로 표현해요.',
  },
  v122: {
    accepted: [
      'Is the tip included?',
      'Does that price include the tip?',
      'Is the tip included in that?',
      'Does that include a tip?',
    ],
    alts: ['Does that include gratuity?'],
    alternativeNote:
      'gratuity는 계산서에서 팁을 가리키는 말이에요. 대화 중에는 tip이라고 해도 자연스러워요.',
  },
  v123: {
    accepted: [
      'The lost and found is on the first floor.',
      "You'll find lost and found on the first floor.",
    ],
    alts: ['The lost property office is on the first floor.'],
    alternativeNote:
      '분실물 보관소를 영국에서는 lost property office라고도 해요. 미국에서는 lost and found라는 이름을 자주 봐요.',
  },
  v124: {
    accepted: ['She packed everything into one bag.', 'She packed it all in a single bag.'],
    alts: ['She fit everything into one bag.'],
    alternativeNote:
      'fit은 한 가방에 모두 들어갔다는 결과에 초점을 둬요. packed는 짐을 챙겨 넣는 행동을 말해요.',
  },
  v125: {
    accepted: ['A rise in prices is inevitable.', "It's inevitable that prices will go up."],
    alts: ["There's no avoiding a rise in prices."],
    alternativeNote:
      '가격 상승을 피할 수 없다고 풀어 말했어요. 불가피하다는 형용사 inevitable도 같은 상황에서 쓸 수 있어요.',
    opposites: ['It is inevitable that prices will fall.'],
  },
  v126: {
    accepted: ['We paid a substantial deposit for the apartment.'],
    alts: ['We put down a large deposit on the apartment.'],
    alternativeNote:
      'large는 금액이 크다는 뜻이에요. 상당한 액수임을 강조할 때는 substantial이 잘 어울려요.',
  },
  v127: {
    accepted: [
      'Avoid using ambiguous language in contracts.',
      'Please avoid ambiguous wording in contracts.',
      'Avoid ambiguous phrases in contracts.',
    ],
    alts: ["Don't use wording that could be read two ways in contracts."],
    alternativeNote: '두 가지로 해석될 수 있는 문구를 피하라는 뜻이에요. 이런 모호함을 ambiguous라고 해요.',
  },
  v128: {
    accepted: ['They carried out a comprehensive review.', 'They conducted a comprehensive review.'],
    alts: ['They examined everything thoroughly.'],
    alternativeNote:
      'thoroughly는 꼼꼼히 조사했다는 방식에 초점을 둬요. comprehensive는 검토 범위가 넓다는 점을 강조해요.',
  },
  v129: {
    accepted: ['The relationship between the two sides deteriorated.'],
    alts: ['Relations between the two sides got worse.'],
    alternativeNote:
      'got worse는 사이가 나빠졌다는 일상적인 표현이에요. 격식 있는 보고에서는 deteriorated를 쓸 수 있어요.',
    opposites: ['Relations between the two sides improved.'],
  },
  v130: {
    accepted: ['They took action to mitigate the damage.'],
    alts: ['They took steps to reduce the damage.'],
    alternativeNote:
      'reduce도 피해를 줄인다는 뜻이에요. mitigate는 피해나 악영향을 완화한다는 격식 있는 표현이에요.',
  },
  v131: {
    accepted: ['The report presents compelling evidence.'],
    alts: ['The report provides convincing evidence.'],
    alternativeNote:
      'convincing은 믿게 할 만큼 설득력 있다는 뜻이에요. compelling은 쉽게 무시하기 힘들 정도로 강한 근거를 말할 때 잘 어울려요.',
  },
  v132: {
    accepted: ['It looks feasible within our budget.', 'That seems feasible on our budget.'],
    alts: ['I think we can do it with the money we have.'],
    alternativeNote:
      '가진 돈으로 해낼 수 있을 것 같다는 직접적인 표현이에요. 실제 조건을 고려한 실행 가능성은 feasible로 말해요.',
  },
  v133: {
    accepted: ['This belief remains prevalent among older adults.'],
    alts: ['Many older people still hold this belief.'],
    alternativeNote:
      '그렇게 믿는 사람이 많다는 말이에요. 믿음이 집단에 널리 퍼진 상태를 나타내면 prevalent among을 써요.',
  },
  v134: {
    accepted: ['It was a small but important discrepancy.', 'The discrepancy was minor but important.'],
    alts: ['The difference was minor, but it mattered.'],
    alternativeNote:
      'difference는 일반적인 차이예요. 서로 맞아야 할 정보가 다른 상황은 discrepancy가 더 구체적이에요.',
  },
  v135: {
    accepted: ['Each team was allocated funds.'],
    alts: ['Each team received a share of the money.'],
    alternativeNote:
      '각 팀이 돈을 받았다는 말이에요. 자금을 배정받았다는 사실은 was allocated로 표현할 수 있어요.',
  },
  v136: {
    accepted: ['The group advocates tougher laws.'],
    alts: ['The group calls for stricter laws.'],
    alternativeNote:
      'calls for는 법을 강화해 달라고 요구하는 말이에요. advocates는 그 방안을 공개적으로 지지한다는 뜻이에요.',
  },
  v137: {
    accepted: ['A certain amount of risk is inherent in investing.'],
    alts: ['Investing always involves some risk.'],
    alternativeNote:
      '투자에는 위험이 따른다는 말이에요. inherent in은 그 성질이 대상에 본래 들어 있음을 나타내요.',
  },
  v138: {
    accepted: ['She secured a lucrative contract.', 'She won a lucrative contract.'],
    alts: ['She landed a very profitable contract.'],
    alternativeNote:
      'profitable은 이익이 나는 계약이라는 뜻이에요. lucrative는 큰 수입을 기대할 수 있다는 느낌이 있어요.',
  },
  v139: {
    accepted: ['The plans reflected meticulous attention to detail.'],
    alts: ["You could tell from the plans that they'd thought of every little detail."],
    alternativeNote:
      '작은 부분까지 챙겼다고 풀어 말했어요. meticulous는 세세한 부분을 꼼꼼히 다루는 태도를 나타내요.',
  },
  v140: {
    accepted: ['Last year, the software became obsolete.'],
    alts: ['The software fell out of use last year.'],
    alternativeNote:
      'fell out of use는 더는 쓰지 않게 됐다는 뜻이에요. obsolete는 기술이 낡아 쓸모가 줄었다는 뜻도 담아요.',
  },
  v141: {
    accepted: ['You need to be persistent to get an answer.'],
    alts: ['You have to keep asking to get an answer.'],
    alternativeNote:
      'keep asking은 계속 질문하는 행동을 말해요. 포기하지 않는 성향은 persistent로 표현해요.',
  },
  v142: {
    accepted: ['That extra copy is redundant.'],
    alts: ["We don't need the extra copy."],
    alternativeNote:
      '추가 사본이 필요 없다는 뜻이에요. redundant는 이미 있는 것과 겹쳐 불필요하다는 점을 드러내요.',
  },
  v143: {
    accepted: ['After the storm, our community proved resilient.'],
    alts: ['Our community bounced back after the storm.'],
    alternativeNote:
      'bounced back은 다시 일어선 과정을 말해요. resilient는 그 일을 통해 드러난 회복력을 표현해요.',
  },
  v144: {
    accepted: ['He gave me a sceptical look.', 'He looked at me with a skeptical expression.'],
    alts: ['He looked at me doubtfully.'],
    alternativeNote:
      'doubtfully는 의심을 품고 바라보는 태도를 강조해요. 어떤 표정이었는지 말할 때는 a skeptical look이라고 해요.',
    roleNote: '의심스러운 눈길을 보낸 사람이 he이고, 그 눈길을 받은 사람이 me예요.',
    reversed: ['I gave him a skeptical look.'],
  },
  v145: {
    accepted: ['During the boom, the company thrived.'],
    alts: ['The company flourished during the boom.'],
    alternativeNote:
      'flourished와 thrived 모두 사업이 잘되고 번창했다는 뜻이에요. thrive의 과거형으로 thrived를 쓰면 돼요.',
  },
  v146: {
    accepted: ['His authority was undermined by the scandal.'],
    alts: ['The scandal weakened his authority.'],
    alternativeNote:
      'weakened는 권위가 약해졌다는 결과를 말해요. undermined는 권위를 떠받치던 신뢰까지 흔들린 느낌을 줘요.',
  },
  v147: {
    accepted: ['Her voice is versatile.'],
    alts: ['She can sing in many different styles.'],
    alternativeNote:
      '여러 방식으로 노래할 수 있다고 풀어 말했어요. 여러 장르에 어울리는 목소리를 versatile로 묘사할 수 있어요.',
  },
  v148: {
    accepted: ['There were no adverse effects from the treatment.'],
    alts: ["The treatment didn't cause any side effects."],
    alternativeNote:
      'side effects는 의도한 효과 외에 생기는 작용이에요. adverse effects는 그중 좋지 않은 영향에 초점을 둬요.',
    opposites: ['The treatment had adverse effects.', 'The treatment had some adverse effects.'],
  },
  v149: {
    accepted: ["Her notes don't yet add up to a coherent plan."],
    alts: ["Her notes still don't fit together into a logical plan."],
    alternativeNote:
      '메모가 논리적인 계획으로 이어지지 않는다는 말이에요. coherent는 각 부분이 서로 잘 이어지는지를 강조해요.',
    opposites: ['Her notes form a coherent plan now.'],
  },
  v150: {
    accepted: ['There was an implicit threat in his tone.'],
    alts: ['His tone hinted at a threat.'],
    alternativeNote:
      'hinted at은 말투가 위협을 넌지시 내비쳤다는 뜻이에요. 말로 드러내지 않은 내용이 담겨 있을 때는 implicit을 써요.',
  },
  v151: {
    accepted: [
      "She's prone to making mistakes when she's tired.",
      "When she's tired, she's prone to mistakes.",
      'She is prone to mistakes when she is tired.',
    ],
    alts: ["She tends to make mistakes when she's tired."],
    alternativeNote:
      'tends to 뒤에는 동사원형 make가 와요. prone to 뒤에는 명사 mistakes나 동명사 making을 쓸 수 있어요.',
    omissions: {
      to: ['She is prone mistakes when tired.'],
    },
  },
  v152: {
    accepted: ['After ten years, they reconciled.'],
    alts: ['They made up after ten years.'],
    alternativeNote:
      'made up은 사이가 풀렸다는 일상 표현이에요. 오래된 갈등 끝에 화해했다는 뜻으로 reconciled도 잘 어울려요.',
  },
  v153: {
    accepted: ['The company came under scrutiny from the public.'],
    alts: ['The public started looking closely at the company.'],
    alternativeNote:
      '사람들이 회사를 자세히 살피기 시작했다는 뜻이에요. 검증받는 대상에 초점을 두면 come under scrutiny를 써요.',
  },
  v154: {
    accepted: ['To offset our carbon emissions, we planted trees.'],
    alts: ['We planted trees to make up for the carbon we released.'],
    alternativeNote:
      'make up for는 부족한 부분이나 손해를 메운다는 말이에요. 탄소 배출을 상쇄한다는 뜻으로 offset을 쓸 수 있어요.',
  },
  v155: {
    accepted: ['Is this new product commercially viable?', 'Is the new product viable commercially?'],
    alts: ['Can the new product succeed in the marketplace?'],
    alternativeNote:
      '시장에서 성공할 수 있는지 직접 물었어요. commercially viable은 수익을 내면서 사업을 이어 갈 수 있는지도 따져요.',
  },
});
