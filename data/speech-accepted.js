/* V2.2 말하기 허용 답안 — 연결 말하기 360문항 전부에 같은 뜻의 다른 문장을 둡니다.
 *
 * accepted: 같은 상황·같은 목표 표현을 다른 문장으로 말한 형태(목표 성공으로 인정)
 * naturals: 자연스럽지만 뉘앙스가 조금 다른 문장. 판정은 성공으로 하되 이유를 설명합니다.
 * alts: 이번 목표 표현과 다른 표현(성공으로 치지 않고 연습을 권합니다)
 * omissions: 검토한 누락 입력. 여기에 없어도 조사·전치사가 빠진 답은 판정기가 찾아냅니다.
 */
(function () {
  var ACCEPTED = {
    s_v1_alt: ['You can finish it easily before dinner.'],
    s_v2_alt: ['Our customers asked us to add more vegetarian options.'],
    s_v3_alt: ['Wash this sweater by hand. The fabric is very delicate.'],
    s_v4_alt: ['Could I borrow a charger until noon?'],
    s_v5_alt: ['I felt exhausted from just watching the game.'],
    s_v6_alt: ['No one was able to persuade him to stay.'],
    s_v7_alt: ['He canceled his appointment at the hair salon.'],
    s_v8_alt: ['That was definitely the best part of it.'],
    s_v9_alt: ['Ticket sales revenue covered the costs.'],
    s_v10_alt: ['They were reluctant about changing the plan.'],
    s_v11_alt: ['The schedule changed at the last moment.'],
    s_v12_alt: ['The new train line makes commuting more convenient for me.'],
    s_v13_alt: ['I recommend that you book a table first.'],
    s_v14_alt: ['I asked for a refund for the ticket.'],
    s_v15_alt: ['The deadline has been moved to Friday.'],
    s_v16_alt: ['She is a colleague on the design team.'],
    s_v17_alt: ['Will Dr. Kim be available this afternoon?'],
    s_v18_alt: ['I was disappointed that you did not call.'],
    s_v19_alt: ["We're grateful to everyone who came."],
    s_v20_alt: ['Try not to be nervous about the test.'],
    s_v21_alt: ['My luggage was too heavy for me to carry.'],
    s_v22_alt: ['I have my boarding pass on my phone.'],
    s_v23_alt: ['We canceled our hotel reservation.'],
    s_v24_alt: ['Paris is a popular tourist destination.'],
    s_v25_alt: ['She finished the writing assignment ahead of time.'],
    s_v26_alt: ['She concentrated on the map for a moment.'],
    s_v27_alt: ['He summarized the entire story in one sentence.'],
    s_v28_alt: ['We need a more efficient way of packing.'],
    s_v29_alt: ['She negotiated her salary before she started.'],
    s_v30_alt: ['We kept a small budget for the party.'],
    s_v31_alt: ['In good weather I usually commute on foot.'],
    s_v32_alt: ['You can apply in five minutes online.'],
    s_v33_alt: ['Can you estimate how big the room is?'],
    s_v34_alt: ['The pain is temporary and will go away soon.'],
    s_v35_alt: ['The change was small but it was significant.'],
    s_v36_alt: ['The shop sells various types of tea.'],
    s_v37_alt: ["We still maintain a close friendship even though we're far apart."],
    s_v38_alt: ['Music changes the atmosphere in a room.'],
    s_v39_alt: ['My boss was furious about that mistake.'],
    s_v40_alt: ['There was a huge line in front of the counter.'],
    s_v41_alt: ['It was a generous gift to give a coworker.'],
    s_v42_alt: ['It is essential that you check the address twice.'],
    s_v43_alt: ['Is this a permanent position?'],
    s_v44_alt: ['We had a brief chat in the hallway.'],
    s_run_out_01: ["We've run out of time.", 'We have run out of time.'],
    s_v46_alt: ['We grabbed a bite to eat at the station.'],
    s_v47_alt: ["Let's catch up while you're in town."],
    s_v48_alt: ['Drop by whenever you want.'],
    s_v49_alt: ['Want to hang out later?'],
    s_v50_alt: ['I kept an eye on the oven the whole time.'],
    s_v51_alt: ['I took a short nap on the train.'],
    s_v52_alt: ['She left in a big hurry.'],
    s_v53_alt: ["This sentence doesn't make any sense."],
    s_v54_alt: ["I can't figure out how it works."],
    s_v55_alt: ['He gave all of us a ride to the airport.'],
    s_v56_alt: ['Half the class never showed up.'],
    s_v57_alt: ['The game was put off because of the rain.'],
    s_v58_alt: ['She works out three days a week.'],
    s_v59_alt: ['It turned out that we had the wrong address.'],
    s_v60_alt: ['We need to deal with this first.'],
    s_v61_alt: ["They don't really get along."],
    s_v62_alt: ['We look forward to hearing from you.'],
    s_v63_alt: ["No wonder you're hungry."],
    s_v64_alt: ['By the way, the meeting has been moved to three.'],
    s_v65_alt: ['Sooner or later, it will happen.'],
    s_v66_alt: ['He was supposed to give me a call.'],
    s_v67_alt: ['We take turns making dinner.'],
    s_v68_alt: ['She got used to living on her own.'],
    s_v69_alt: ['Please follow up on that request.'],
    s_v70_alt: ['For two years, he was in charge of the team.'],
    s_v71_alt: ['He touched base with the supplier this morning.'],
    s_v72_alt: ['The team is finally all on the same page.'],
    s_v73_alt: ['The train got in ahead of schedule.'],
    s_v74_alt: ["We're running two days behind schedule."],
    s_v75_alt: ['Who took over your old job?'],
    s_v76_alt: ['Sorry, I forgot to get back to him about it.'],
    s_v77_alt: ['The director signed off on the new hire.'],
    s_v78_alt: ['He came up with a simple fix.'],
    s_v79_alt: ['They put together the event in a week.'],
    s_v80_alt: ['Let me sort out the schedule.'],
    s_v81_alt: ['She brought up the budget over lunch.'],
    s_v82_alt: ['The police have narrowed down the suspect list.'],
    s_v83_alt: ['She handed in her resignation letter.'],
    s_v84_alt: ['They called off the game.'],
    s_v85_alt: ['The company is looking into the accident.'],
    s_v86_alt: ['He filled in for the manager while she was on vacation.'],
    s_v87_alt: ['It took me a week to get the hang of it.'],
    s_v88_alt: ['She went over the numbers a second time.'],
    s_v89_alt: ["It's hard to keep track of every email."],
    s_v90_alt: ['They cut down on their expenses.'],
    s_v91_alt: ['The bus is running about ten minutes late.'],
    s_v92_alt: ['He worked on the report all night long.'],
    s_v93_alt: ['What time are we allowed to check in?'],
    s_v94_alt: ['Our flight takes off at twelve.'],
    s_v95_alt: ['We had a quick layover in Dubai.'],
    s_v96_alt: ['I booked a one-way ticket.'],
    s_v97_alt: ['It takes about six hours round trip.'],
    s_v98_alt: ['Could I move to an aisle seat?'],
    s_v99_alt: ['You get a great view from the window seat.'],
    s_v100_alt: ['He missed the connecting flight.'],
    s_v101_alt: ['It took me three days to get over the jet lag.'],
    s_v102_alt: ['My bag never came out at baggage claim.'],
    s_v103_alt: ['The departure gate changed at the last minute.'],
    s_v104_alt: ['Our train was delayed by about an hour.'],
    s_v105_alt: ['Are you having this for here or to go?'],
    s_v106_alt: ['They always split the bill between them.'],
    s_v107_alt: ['He asked the server for a refill.'],
    s_v108_alt: ['He always orders his steak medium rare.'],
    s_v109_alt: ["She's allergic to all seafood."],
    s_v110_alt: ['She turned vegetarian last year.'],
    s_v111_alt: ['The receipt is inside the bag.'],
    s_v112_alt: ['Could you check my change?'],
    s_v113_alt: ['We found a hotel with a vacancy near the station.'],
    s_v114_alt: ['The guests complained about the cold water.'],
    s_v115_alt: ['The walking tour combines sightseeing and history.'],
    s_v116_alt: ['Getting around without a car is hard.'],
    s_v117_alt: ['If you get lost, ask someone for help.'],
    s_v118_alt: ['Where can I find the exchange rate?'],
    s_v119_alt: ['Can I take this bag as a carry-on?'],
    s_v120_alt: ['We got stuck in traffic on the way here.'],
    s_v121_alt: ['Could I order now?'],
    s_v122_alt: ['Is the tip included in that?'],
    s_v123_alt: ['The lost and found is on the first floor.'],
    s_v124_alt: ['She packed everything into one bag.'],
    s_v125_alt: ['A rise in prices is inevitable.'],
    s_v126_alt: ['We put down a substantial deposit on the apartment.'],
    s_v127_alt: ['Try to avoid ambiguous wording in contracts.'],
    s_v128_alt: ['They carried out a comprehensive review.'],
    s_v129_alt: ['Relations between the two sides have deteriorated.'],
    s_v130_alt: ['They took steps to mitigate the damage to the building.'],
    s_v131_alt: ['The report provides compelling evidence.'],
    s_v132_alt: ['That seems feasible with our budget.'],
    s_v133_alt: ['This belief is still very prevalent among older people.'],
    s_v134_alt: ['There was a small but important discrepancy.'],
    s_v135_alt: ['The funds have been allocated to each team.'],
    s_v136_alt: ['The group advocates for stricter laws.'],
    s_v137_alt: ['There is some inherent risk in investing.'],
    s_v138_alt: ['She won a lucrative contract.'],
    s_v139_alt: ['The plans showed meticulous detail.'],
    s_v140_alt: ['The software went obsolete last year.'],
    s_v141_alt: ['You have to be persistent if you want an answer.'],
    s_v142_alt: ['That extra copy is completely redundant.'],
    s_v143_alt: ['Our community stayed resilient after the storm.'],
    s_v144_alt: ['He looked at me with a skeptical look.'],
    s_v145_alt: ['The company thrived in the boom years.'],
    s_v146_alt: ['The scandal seriously undermined his authority.'],
    s_v147_alt: ['She has a very versatile voice.'],
    s_v148_alt: ['There were no adverse effects from the treatment.'],
    s_v149_alt: ["Her notes don't yet form a coherent plan."],
    s_v150_alt: ['There was an implicit threat in his tone.'],
    s_v151_alt: ["She's prone to making mistakes when tired."],
    s_v152_alt: ['The two of them reconciled after ten years.'],
    s_v153_alt: ['The company came under close public scrutiny.'],
    s_v154_alt: ['We planted trees to offset the carbon emissions.'],
    s_v155_alt: ['Is the new product commercially viable yet?'],
    s_v156_alt: ['Could you bring in the laundry?'],
    s_v157_alt: ['Who is going to put the groceries away?'],
    s_v158_alt: ['My charger gets too hot.'],
    s_v159_alt: ['There is water leaking under the sink.'],
    s_v160_alt: ['Could I get another blanket?'],
    s_v161_alt: ['Please turn the faucet off.'],
    s_v162_alt: ['I found it in the trash can.'],
    s_v163_alt: ['Where did the scissors go?'],
    s_v164_alt: ['Do you want me to heat up the leftovers?'],
    s_v165_alt: ['We need to buy more laundry detergent.'],
    s_v166_alt: ['My ring fell down the drain.'],
    s_v167_alt: ["This outlet isn't working."],
    s_v168_alt: ["I'll put the kettle on for tea."],
    s_v169_alt: ['Did you spill water all over my shirt?'],
    s_v170_alt: ["I'm out running a few errands."],
    s_v171_alt: ['Can I rinse out the cup first?'],
    s_v172_alt: ['Fold the paper in two.'],
    s_v173_alt: ['Is it okay if I unplug the router now?'],
    s_v174_alt: ['Sorry about the clutter.'],
    s_v175_alt: ['How long does this need to thaw?'],
    s_v176_alt: ['Does this jar stay airtight?'],
    s_v177_alt: ['That cheese is very perishable.'],
    s_v178_alt: ['It smells of mildew in here.'],
    s_v179_alt: ['This material is really durable.'],
    s_v180_alt: ['My passport will expire soon.'],
    s_v181_alt: ['Which platform should we go to?'],
    s_v182_alt: ['I have my ticket on my phone.'],
    s_v183_alt: ['Could you point it out on the map?'],
    s_v184_alt: ['My towel is still soaking wet.'],
    s_v185_alt: ['Where is the entrance?'],
    s_v186_alt: ['Where is the emergency exit?'],
    s_v187_alt: ['What is on the menu tonight?'],
    s_v188_alt: ['I made it onto the last shuttle.'],
    s_v189_alt: ['The fare has gone up again.'],
    s_v190_alt: ['We drove right past the roundabout.'],
    s_v191_alt: ['We can transfer to the Red Line here.'],
    s_v192_alt: ['Where do we pay the toll?'],
    s_v193_alt: ['I dropped off the rental car.'],
    s_v194_alt: ["I'm standing in line at customs."],
    s_v195_alt: ['Pick one souvenir only.'],
    s_v196_alt: ['Let us ask someone to give us directions.'],
    s_v197_alt: ['Could I borrow a plug adapter?'],
    s_v198_alt: ['How long does the detour take?'],
    s_v199_alt: ['The train ride was very scenic.'],
    s_v200_alt: ['What else is there on the itinerary?'],
    s_v201_alt: ["I still haven't found accommodation."],
    s_v202_alt: ['Is the breakfast complimentary?'],
    s_v203_alt: ['What is the surcharge?'],
    s_v204_alt: ['Is this entrance accessible for wheelchairs?'],
    s_v205_alt: ["I'm working the night shift today."],
    s_v206_alt: ['What is my next task?'],
    s_v207_alt: ['The file is too large.'],
    s_v208_alt: ['Our client called again.'],
    s_v209_alt: ['What is the starting salary?'],
    s_v210_alt: ['The meeting finished early.'],
    s_v211_alt: ['We need more training on this.'],
    s_v212_alt: ['Where should I sign the form?'],
    s_v213_alt: ['This is only a draft.'],
    s_v214_alt: ["What is on today's agenda?"],
    s_v215_alt: ['I found an error on the invoice.'],
    s_v216_alt: ['The quote came in higher than I expected.'],
    s_v217_alt: ['Thank you for the feedback.'],
    s_v218_alt: ["I'll confirm it tomorrow."],
    s_v219_alt: ["I'll revise the introduction myself."],
    s_v220_alt: ['When are we launching the campaign?'],
    s_v221_alt: ['Which task has priority?'],
    s_v222_alt: ['Have you approved the budget?'],
    s_v223_alt: ['That was an unexpected expense.'],
    s_v224_alt: ['I need to delegate more work.'],
    s_v225_alt: ['Let me clarify just one thing.'],
    s_v226_alt: ['How can we streamline the ordering process?'],
    s_v227_alt: ['We set aside a contingency fund.'],
    s_v228_alt: ['Why is staff turnover so high?'],
    s_v229_alt: ['My neighbor picked up my package.'],
    s_v230_alt: ["That's my cousin over there."],
    s_v231_alt: ['My roommate has moved out.'],
    s_v232_alt: ['Is it okay if I invite Sujin too?'],
    s_v233_alt: ["That's a promise, okay?"],
    s_v234_alt: ['Our first guest has arrived.'],
    s_v235_alt: ['I trust your judgment completely.'],
    s_v236_alt: ['It can be our little secret.'],
    s_v237_alt: ["You don't have to apologize."],
    s_v238_alt: ['Shall I introduce you two?'],
    s_v239_alt: ["It's hard for me to forgive myself."],
    s_v240_alt: ['How can I best support you?'],
    s_v241_alt: ["I'd like you to respect my privacy."],
    s_v242_alt: ['I followed your advice.'],
    s_v243_alt: ['I did it as a favor to a friend.'],
    s_v244_alt: ["To be honest with you, I'm not sure."],
    s_v245_alt: ['You can rely on me for that.'],
    s_v246_alt: ['Did I misunderstand you?'],
    s_v247_alt: ['That sounds like a good compromise.'],
    s_v248_alt: ['I need to draw a clear boundary.'],
    s_v249_alt: ['That was really thoughtful of you.'],
    s_v250_alt: ['Who do you usually confide in?'],
    s_v251_alt: ['We share a mutual acquaintance.'],
    s_v252_alt: ['I need a little empathy right now.'],
    s_v253_alt: ["I'm proud of the work I did."],
    s_v254_alt: ['I sometimes get lonely on weekends.'],
    s_v255_alt: ['Are you bored with it already?'],
    s_v256_alt: ["I'm so excited I can't sleep."],
    s_v257_alt: ['I used to be shy as a child.'],
    s_v258_alt: ['You look a little worried.'],
    s_v259_alt: ['My mind feels calm now.'],
    s_v260_alt: ['I was only curious.'],
    s_v261_alt: ["I'm so relieved that it's over."],
    s_v262_alt: ["I'm too embarrassed to even ask."],
    s_v263_alt: ["I'm not jealous at all."],
    s_v264_alt: ['All this waiting makes me anxious.'],
    s_v265_alt: ["I'm feeling more confident today."],
    s_v266_alt: ['I get frustrated with myself.'],
    s_v267_alt: ["You don't need to feel so guilty."],
    s_v268_alt: ['That felt a bit awkward.'],
    s_v269_alt: ["I'm a little overwhelmed right now."],
    s_v270_alt: ['Do you get homesick sometimes?'],
    s_v271_alt: ['The silence made me feel uneasy.'],
    s_v272_alt: ['I feel nostalgic about my school days.'],
    s_v273_alt: ['Are you still feeling resentful?'],
    s_v274_alt: ['Why do you look apprehensive?'],
    s_v275_alt: ["I'm perfectly content to stay home."],
    s_v276_alt: ['Why do I feel so irritable today?'],
    s_v277_alt: ['I can lend you mine.'],
    s_v278_alt: ['I teach mathematics.'],
    s_v279_alt: ['Do you usually wear glasses?'],
    s_v280_alt: ["The storm won't last very long."],
    s_v281_alt: ['There is another way to do it.'],
    s_v282_alt: ["We're almost at the station."],
    s_v283_alt: ["Let's find somewhere quiet."],
    s_v284_alt: ["It's quite cold out there."],
    s_v285_alt: ["Actually, I've already eaten."],
    s_v286_alt: ['Today is especially busy.'],
    s_v287_alt: ['They both attend the same school.'],
    s_v288_alt: ["Let's discuss your plans together."],
    s_v289_alt: ['Could you remind me what your name is?'],
    s_v290_alt: ["I didn't expect this at all."],
    s_v291_alt: ['Do you accept cash in here?'],
    s_v292_alt: ['Everyone knew about it except me.'],
    s_v293_alt: ['How will that affect us?'],
    s_v294_alt: ['It had no effect at all.'],
    s_v295_alt: ['My skin is really sensitive.'],
    s_v296_alt: ['That sounds like the most sensible plan.'],
    s_v297_alt: ['What is the economic outlook for next year?'],
    s_v298_alt: ['This car is very economical to run.'],
    s_v299_alt: ['Those two colors complement each other well.'],
    s_v300_alt: ["I'll take that as a compliment for sure."],
    s_e2_alt: ['Could we get the check, please?'],
    s_e3_alt: ["I'm just following up on the schedule I sent yesterday."],
    s_e4_alt: ['Can we circle back after lunch?'],
    s_e5_alt: ['Could you speak up a little, please?'],
    s_e6_alt: ["Something came up, so I'll be a bit late."],
    s_e7_alt: ['Is this available in a bigger size?'],
    s_e8_alt: ['My son has a sore throat.'],
    s_e9_alt: ['Could we check in early?'],
    s_e10_alt: ['How can I get to the airport from here?'],
    s_e11_alt: ['I really appreciate you taking the time.'],
    s_e12_alt: ["I'm sorry for the late reply. I was traveling."],
    s_e13_alt: ['I see your point, though the timing worries me.'],
    s_e14_alt: ["I would love to, but I'm tied up this weekend."],
    s_e15_alt: ["Let's play it by ear if it rains."],
    s_e16_alt: ['Could I take a rain check on dinner?'],
    s_e17_alt: ["Today's lunch is on me."],
    s_e18_alt: ['Are you done using the printer?'],
    s_e19_alt: ['Give me just a second to find the file.'],
    s_e20_alt: ["I'll run a few errands before work.", "I'll run errands before work."],
    s_e21_alt: ['The train is running about ten minutes late.'],
    s_e22_alt: ["I've never skated, but I'll give it a shot anyway."],
    s_e23_alt: ['A good host knows how to read a room.'],
    s_e24_alt: ['We have to change trains twice.'],
    s_e25_alt: ['Sorry, both of those seats are taken.'],
    s_e26_alt: ["Let's meet at baggage claim."],
    s_e27_alt: ['Can I get snacks on board?'],
    s_e28_alt: ['I can drop you off at the hotel.'],
    s_e29_alt: ["They don't take any walk-ins on weekends."],
    s_e30_alt: ['There is no extra charge for delivery.'],
    s_e31_alt: ['We had to switch to another room because of the noise.'],
    s_e32_alt: ['Please hold on to your receipt for now.'],
    s_e33_alt: ["I can't make it to lunch."],
    s_e34_alt: ['Could you send it again, please?'],
    s_e35_alt: ['Could I get back to you tomorrow?'],
    s_e36_alt: ["I'll keep you posted about the repairs."],
    s_e37_alt: ["Let's check that we're on the same page."],
    s_e38_alt: ['Friday might be a bit of a stretch for us.'],
    s_e39_alt: ['Can we go over the numbers together?'],
    s_e40_alt: ['Could you weigh in on the design?'],
    s_e41_alt: ['Could we wrap up by five?'],
    s_e42_alt: ['Now the ball is in your court.'],
    s_e43_alt: ['How have you been doing since the move?'],
    s_e44_alt: ['Can you give me a hand with these boxes?'],
    s_e45_alt: ['I feel left out at work sometimes.'],
    s_e46_alt: ["I didn't mean to interrupt you."],
    s_e47_alt: ["What a relief that you're safe!"],
    s_e48_alt: ['Getting that off my chest felt good.'],
    s_e49_alt: ["Lately I've been too hard on myself."],
    s_e50_alt: ['I know I can count on you for help.'],
    s_e51_alt: ['Please, after you.'],
    s_e52_alt: ['Does Friday work for you?'],
    s_e53_alt: ["I have no idea where he's gone."],
    s_e54_alt: ['I always mix those two stations up.'],
    s_e55_alt: ["I'm leaning towards staying home."],
    s_e56_alt: ['Your explanation makes sense to me.'],
    s_e57_alt: ["Don't get me wrong, I really love the idea."],
    s_e58_alt: ['If I heard you right, we leave at six.'],
    s_e59_alt: ["I think we're onto something."],
    s_e60_alt: ['Camping is not really my thing.'],
  };

  // 자연스럽지만 뉘앙스가 다른 답: 성공으로 인정하고 차이를 설명합니다.
  var NATURALS = {
    s_v180_alt: [
      {
        en: 'My passport is about to expire.',
        note: 'is about to는 곧·막 ~하려는 임박을 강조해요. expires soon보다 조금 더 급한 느낌이고, 둘 다 자연스러워요.',
      },
    ],
  };

  // 이번 목표 표현과 다른 표현. 성공으로 치지 않고 모범 표현을 한 번 더 권합니다.
  var ALTS = {
    s_v4_alt: [
      {
        en: 'Could you lend me your charger until noon?',
        note: '빌려 주는 사람이 주어인 lend도 자연스러워요. borrow로 같은 부탁을 하려면 빌리는 사람인 I가 주어예요.',
      },
    ],
    s_v66_alt: [
      {
        en: 'He was meant to call me.',
        note: 'be meant to도 예정된 일을 말하지만, 이번에는 be supposed to를 연습해 보세요.',
      },
    ],
  };

  var OMISSIONS = {
    s_v10_alt: { to: ['They were reluctant change the plan.'] },
    s_v26_alt: { on: ['She concentrated the map for a minute.'] },
    s_v50_alt: { on: ['I kept an eye the oven.'] },
    s_v54_alt: { out: ['I can’t figure how this works.'] },
    s_v69_alt: { up: ['Please follow on the request.'] },
    s_v109_alt: { to: ['She is allergic seafood.'] },
    s_v122_alt: { in: ['Is the tip included that?'] },
    s_v137_alt: { in: ['Some risk is inherent investing.'] },
    s_v151_alt: { to: ['She is prone mistakes when tired.'] },
    s_v245_alt: { on: ['You can rely me.'] },
  };

  var byId = typeof SPEECH_BY_ID !== 'undefined' ? SPEECH_BY_ID : {};
  Object.keys(ACCEPTED).forEach(function (id) {
    var item = byId[id];
    if (!item) return;
    item.accepted = Array.from(new Set([].concat(item.accepted || [], ACCEPTED[id])));
  });
  Object.keys(NATURALS).forEach(function (id) {
    var item = byId[id];
    if (!item) return;
    item.naturals = (item.naturals || []).concat(NATURALS[id]);
  });
  Object.keys(ALTS).forEach(function (id) {
    var item = byId[id];
    if (!item) return;
    item.alts = Array.from(
      new Set(
        [].concat(
          item.alts || [],
          ALTS[id].map(function (a) {
            return a.en;
          })
        )
      )
    );
    item.altNotes = Object.assign(
      {},
      item.altNotes || {},
      Object.fromEntries(
        ALTS[id].map(function (a) {
          return [a.en, a.note];
        })
      )
    );
  });
  Object.keys(OMISSIONS).forEach(function (id) {
    var item = byId[id];
    if (!item) return;
    item.omissions = Object.assign({}, item.omissions || {}, OMISSIONS[id]);
  });

  // More polite to-go requests still practice the exact target.
  byId.s_e1_alt.altNotes = {
    'Can I have this to go?': 'have는 get과 같은 뜻으로 주문에서 자연스러워요.',
    'Could I get this to go?': 'Could는 Can보다 한 단계 공손한 주문이에요.',
  };
  for (const item of EXPR) {
    const target = item.keys[0];
    byId['s_' + item.id + '_alt'].keys = [[target.w, target.m]];
  }
  byId.s_e7_alt.keys = [['in a bigger size', '더 큰 사이즈로']];
  Object.assign(byId.s_v180_alt, {
    nuance:
      'My passport는 단수라서 현재형은 expires, will 뒤에서는 expire가 돼요. 여권을 갱신할 때는 renew a passport라고 해요.',
    opposites: ["My passport doesn't expire soon.", "My passport isn't about to expire."],
    recognitionForms: ["My passport'll expire soon."],
  });
})();

// Merge the reviewed answers onto the stable prompt IDs. Never replace native or ko.
// The linked practice builder reads these same rows after both vocabulary files load.
function applySpeakingAnswers(rows) {
  const keyOf = (text) => text.replace(/[’‘]/g, "'").trim().toLowerCase();
  for (const [id, answers] of Object.entries(rows)) {
    const prompt =
      SPEECH_BY_ID[id.startsWith('s') ? id : id === 'v45' ? 's_run_out_01' : 's_' + id + '_alt'];
    if (!prompt || (prompt.sourceId || prompt.id) !== id) throw new Error('Unknown speech source ' + id);
    const combine = (original = [], added = []) => [...new Set([...original, ...added])];
    for (const key of ['accepted', 'alts', 'recognitionForms', 'opposites', 'reversed']) {
      if (answers[key]) prompt[key] = combine(prompt[key], answers[key]);
    }
    // A few older independent alts actually contain the target and now earn full credit.
    const target = new Set([keyOf(prompt.native)]);
    prompt.accepted = prompt.accepted.filter((text) => {
      const key = keyOf(text);
      if (target.has(key)) return false;
      target.add(key);
      return true;
    });
    prompt.alts = prompt.alts.filter((text) => !target.has(keyOf(text)));
    for (const key of ['sit', 'nuance', 'alternativeNote', 'roleNote']) {
      if (answers[key]) prompt[key] = answers[key];
    }
    for (const [part, examples] of Object.entries(answers.omissions || {})) {
      prompt.omissions ??= {};
      prompt.omissions[part] = combine(prompt.omissions[part], examples);
    }
  }
  const prompts = Object.values(SPEECH_BY_ID);
  globalThis.SPEECH_ACCEPTED_COUNTS = Object.fromEntries(
    ['accepted', 'naturals', 'alts', 'omissions'].map((key) => [
      key,
      prompts.filter((item) => Object.keys(item[key] || {}).length).length,
    ])
  );
}

// Independent 7-second questions.
applySpeakingAnswers({
  s01: {
    accepted: ["I've been pretty swamped recently."],
    alternativeNote:
      'busy보다 swamped가 일이 몰려 감당하기 힘든 느낌을 살려요. slammed도 비슷한 강도의 구어체예요.',
  },
  s02: {
    accepted: ['Are you free at all this weekend?'],
    alternativeNote:
      '시간이 있는지 have time으로 물어도 돼요. free를 쓰면 약속을 잡을 수 있을 만큼 일정이 비었는지 묻는 말이 돼요.',
  },
  s03: {
    accepted: ["Today's on me."],
    alternativeNote:
      '계산을 맡겠다는 뜻으로 get this one이나 my treat도 잘 어울려요. on me는 비용을 누가 낼지 알려 줘요.',
  },
  s04: {
    accepted: ['Sure, I can take care of it.'],
    alternativeNote: 'handle은 일을 맡아 처리하겠다는 말이에요. take care of 뒤에는 맡을 일을 붙여요.',
  },
  s05: {
    accepted: ['Can you hang on a second?'],
    alternativeNote:
      '잠시 기다려 달라고 할 때 시간만 말할 수도 있어요. hang on은 기다려 달라는 동작을 직접 표현해요.',
  },
  s06: {
    accepted: ['I got off work just now.'],
    alternativeNote: 'finish work도 퇴근할 때 쓸 수 있어요. get off work는 근무가 끝난 시점에 초점을 둬요.',
  },
  s07: {
    omissions: {
      on: ['How do I turn this?', 'How can I turn this?'],
    },
    accepted: ['How can I turn this on?', 'How does this turn on?'],
    alternativeNote: 'switch on도 전원을 켠다는 뜻이에요. turn을 쓸 때도 this는 turn과 on 사이에 들어가요.',
  },
  s08: {
    accepted: ["I'm beat, so I'll just stay in tonight."],
    alternativeNote:
      'wiped out도 많이 지친 상태예요. beat와 stay in을 이어 피곤해서 외출하지 않는다는 뜻을 연습해 보세요.',
  },
  s09: {
    accepted: ["Isn't that a little steep?"],
    alternativeNote:
      'expensive나 pricey로도 가격을 평가해요. steep에는 가격이 예상보다 높다는 느낌이 있어요.',
  },
  s10: {
    accepted: ['That was a really good movie.'],
    alternativeNote: '영화를 좋아했거나 재미있었다고 해도 어울려요. good은 영화 전반에 대한 호평을 담아요.',
  },
  s11: {
    accepted: ['Excuse me, do you know any good spots to eat around here?'],
    alternativeNote:
      'restaurant는 식당을 직접 가리켜요. 먹을 곳을 찾는 상황에선 좋은 장소를 뜻하는 good spots도 통해요.',
  },
  s12: {
    accepted: ['This is my first time trying this.', "This is the first time I've done this."],
    alternativeNote:
      '해 본 적이 없다고 말해도 같은 뜻이에요. first time 뒤에 동작을 덧붙일 때는 doing을 써 보세요.',
  },
  s13: {
    accepted: ['My apologies for the late reply.'],
    alternativeNote:
      '다시 연락하거나 답하는 동작을 강조할 수도 있어요. late reply는 늦은 답장 자체를 가리켜요.',
  },
  s14: {
    accepted: ['Would you take a look at this?'],
    alternativeNote:
      'have a look과 check out도 확인을 부탁하는 말이에요. take a look 뒤에는 at으로 검토할 대상을 이어요.',
  },
  s15: {
    accepted: ['Could you slow down a little?'],
    alternativeNote:
      '말하는 속도를 직접 표현하려면 speak more slowly가 어울려요. slow down은 속도를 늦춰 달라는 말이에요.',
  },
  s16: {
    accepted: ["I'll check on that and get back to you."],
    alternativeNote:
      'let you know는 알리겠다는 약속이고 get back to you는 나중에 다시 연락하겠다는 뜻이에요.',
  },
  s17: {
    accepted: ["Don't make such a big deal out of it."],
    alternativeNote:
      'exaggerate는 사실을 부풀리는 말에 초점을 둬요. make a big deal out of는 일을 크게 받아들이는 태도도 가리켜요.',
  },
  s18: {
    accepted: ["I'm absolutely stuffed."],
    alternativeNote:
      '배불러 더 못 먹겠다고 말해도 자연스러워요. stuffed 한 단어로도 배가 꽉 찼다는 느낌을 전할 수 있어요.',
  },
  s19: {
    accepted: ['Are you being serious?'],
    alternativeNote:
      '놀라서 묻는 are you for real과 비슷해요. serious를 쓰면 상대의 말이 진심인지 묻게 돼요.',
  },
  s20: {
    accepted: ['I was just spacing out.'],
    alternativeNote:
      'zoned out도 멍했던 상태예요. space out의 진행형은 당시 집중을 놓치고 있었음을 보여 줘요.',
  },
  s21: {
    accepted: ["Let's keep this between us.", 'This stays between us.'],
    alternativeNote:
      '비밀을 다른 사람에게 말하지 말라고 해도 같은 부탁이에요. between us는 우리끼리라는 점을 강조해요.',
    opposites: ['Tell everyone about this.'],
  },
  s22: {
    accepted: ['Either way is fine with me.', 'Either one is fine with me.'],
    alternativeNote:
      '두 선택지를 모두 괜찮다고 할 수 있어요. either way는 어느 한 쪽을 골라도 좋다는 뜻이에요.',
  },
  s23: {
    accepted: ["I'm on my way now.", "I'm on my way there."],
    alternativeNote:
      'heading over도 그쪽으로 가는 중이라는 말이에요. on my way로 이미 출발했다는 뜻을 간단히 전해요.',
  },
  s24: {
    accepted: ["It's been quite a while!"],
    alternativeNote:
      '오랜만에 친구를 만났을 때 쓰는 다른 인사도 있어요. a while은 만나지 못한 시간을 가리켜요.',
  },
  s25: {
    accepted: ['Have you got this in another color?', 'Does this come in another color?'],
    alternativeNote: '같은 물건의 다른 색을 찾을 때 a different color와 another color를 모두 쓸 수 있어요.',
    opposites: ['Do you have this in the same color?'],
  },
  s26: {
    accepted: ['Could I get one iced Americano, please?', 'Can I get one iced Americano?'],
    alternativeNote:
      '원하는 음료를 말하며 주문해도 돼요. Could I get으로 시작하면 음료를 받을 수 있는지 정중하게 물어요.',
  },
  s27: {
    accepted: ['Can I book a table for seven this evening?'],
    alternativeNote:
      'reserve와 make a reservation도 예약을 뜻해요. book a table 뒤에 저녁 시간임을 덧붙이면 인원수와 구별돼요.',
  },
  s28: {
    accepted: ['Can you hold my bags for a while?'],
    alternativeNote:
      '짐을 여기에 두어도 되는지 물을 수도 있어요. hold my bags는 잠시 보관을 부탁하는 말이에요.',
  },
  s29: {
    accepted: ['I have a slight headache.', 'I’ve got a bit of a headache.'],
    alternativeNote:
      'My head hurts는 아픈 부위를 주어로 써요. headache를 쓰면 가벼운 두통은 a bit of a headache가 돼요.',
  },
  s30: {
    accepted: ['Thanks, that helped a lot.'],
    alternativeNote:
      '고마움을 직접 표현하거나 도움을 명사로 말할 수도 있어요. helped는 그 행동이 실제로 도움이 됐다는 말이에요.',
  },
  s31: {
    accepted: ['Try not to stress too much about it.'],
    alternativeNote:
      '걱정을 덜라는 위로도 잘 맞아요. stress를 동사로 쓸 때는 about 뒤에 걱정거리를 말해요.',
  },
  s32: {
    alts: ['Sorry, something unexpected happened.'],
    accepted: [
      'Sorry, something just came up.',
      'Sorry, something came up at work.',
      'Sorry, I have to cancel. Something came up.',
    ],
    alternativeNote:
      '예상 밖의 일이 생겼다고 직접 말해도 돼요. something came up은 갑자기 일정이 바뀐 이유를 짧게 전하는 말이에요.',
  },
  s33: {
    accepted: ["I'm feeling a little upset."],
    alternativeNote:
      'hurt는 마음을 다쳤다는 뜻이에요. upset은 속상하고 기분이 상한 감정을 폭넓게 표현해요.',
  },
  s34: {
    accepted: ["I'm not too sure about that.", "I'm not sure that's the best idea."],
    alternativeNote:
      'I don’t think로도 반대 의견을 전할 수 있어요. not sure about that은 확신이 없다는 말로 의견을 부드럽게 전해요.',
  },
  s35: {
    accepted: ['Would you like to grab dinner?', 'Wanna grab some dinner?'],
    alternativeNote:
      'get dinner도 함께 저녁을 먹자는 제안이에요. grab dinner는 부담 없이 먹자는 느낌이에요.',
  },
  s36: {
    accepted: ["I'm so sorry I'm late."],
    alternativeNote:
      'for 뒤에는 being late가 어울려요. Sorry I’m late처럼 사과하는 일을 문장으로 바로 이을 수도 있어요.',
  },
  s37: {
    accepted: ['There are only two eggs left.'],
    alternativeNote:
      'down to는 수량이 줄어든 결과를 나타내요. left를 수량 뒤에 붙이면 남은 양을 알 수 있어요.',
  },
  s38: {
    accepted: ['Can I get a bag for this?'],
    alternativeNote:
      '담을 용도를 동사로 풀어 말해도 돼요. a bag for this는 이 물건을 담을 봉투라는 뜻이에요.',
  },
  s39: {
    accepted: ['Are you done with the washing machine?'],
    alternativeNote:
      '이제 써도 되는지 물으면 같은 의도를 전할 수 있어요. done with는 상대가 사용을 마쳤는지 확인해요.',
  },
  s40: {
    accepted: ['You can leave it at the door.'],
    alternativeNote: 'put은 놓는 동작이에요. leave it은 그 자리에 두고 가도 된다는 뜻을 전해요.',
    opposites: ["Don't leave it by the door."],
  },
  s41: {
    accepted: ['Shall I top up your coffee?'],
    alternativeNote: '커피를 더 마실지 물어도 잘 맞아요. top up은 마시던 잔을 다시 채우는 동작을 가리켜요.',
  },
  s42: {
    accepted: ['Can I exchange this for a new one?'],
    alternativeNote:
      'replacement는 대신 받을 새 물건이에요. exchange 뒤에 반납할 것, for 뒤에 새로 받을 것을 말해요.',
  },
  s43: {
    accepted: ['Can you pick up the mail on your way home?'],
    alternativeNote:
      'grab도 가져온다는 뜻으로 쓸 수 있어요. pick up은 지나가다 들러서 챙기는 느낌이 있어요.',
  },
  s44: {
    accepted: ['Did the power go out at your place too?'],
    alternativeNote: '지금 전기가 끊긴 상태를 묻는 방법도 있어요. go out은 전기가 나간 사건을 가리켜요.',
  },
  s45: {
    accepted: ['Are you able to see my screen?'],
    alternativeNote:
      '화면이 보이는 상태를 visible로 나타내도 돼요. see my screen에서는 화면을 보는 상대가 주어예요.',
    reversed: ['Can I see your screen?'],
    roleNote: '상대방이 내 화면을 볼 수 있는지 묻고 있어요. 보는 쪽은 you, 화면은 my screen이에요.',
  },
  s46: {
    accepted: ["I think you're on mute."],
    alternativeNote:
      '마이크의 상태를 muted로 알려 줘도 돼요. on mute는 회의에서 음소거된 사람을 주어로 말할 수 있어요.',
  },
  s47: {
    accepted: ['I sent you the draft.'],
    alternativeNote:
      '이메일로 보냈다고 구체적으로 말할 수도 있어요. draft는 아직 고칠 수 있는 초안을 가리켜요.',
    reversed: ['You sent me the draft.', "You've sent me the draft."],
    roleNote: '초안을 보낸 사람은 나예요. I sent you 뒤에 보낸 자료를 붙여요.',
  },
  s48: {
    accepted: ['I can take the minutes.'],
    alternativeNote:
      '회의 내용을 적겠다는 말도 잘 어울려요. take the minutes는 회의록을 맡는다는 표현이에요.',
  },
  s49: {
    accepted: ['Can you fill me in on the meeting?'],
    alternativeNote: '놓친 내용을 알려 달라는 말이에요. fill과 in 사이에 내용을 전해 들을 사람을 넣어요.',
  },
  s50: {
    accepted: ["I'll need until Friday to finish this."],
    alternativeNote: '금요일까지 시간을 달라고 요청할 수도 있어요. need until 뒤에는 필요한 기한이 와요.',
  },
  s51: {
    accepted: ['In the meantime, I can cover for you.'],
    alternativeNote:
      'step in은 누군가의 자리에 대신 나서는 말이에요. cover for 뒤에는 그 일을 맡아 줄 상대를 말해요.',
  },
  s52: {
    accepted: ['Can we take that offline?'],
    alternativeNote:
      '별도로 이야기해도 되느냐는 뜻이에요. 회의에서 take that offline은 참석자 전체의 논의에서 잠시 빼자는 뜻으로 써요.',
  },
  s53: {
    accepted: ['We hit a little snag.'],
    alternativeNote:
      '진행 중에 문제가 생겼다는 말이에요. hit a snag는 뜻밖의 장애물에 부딪혔다는 느낌을 줘요.',
  },
  s54: {
    accepted: ["First, I need to get my manager's sign-off."],
    alternativeNote: 'approval도 승인이에요. sign-off는 결재나 최종 확인이 필요함을 강조해요.',
  },
  s55: {
    accepted: ['Could you tell me where the taxi stand is?'],
    alternativeNote: '택시를 탈 수 있는 곳을 물어도 돼요. taxi stand는 승강장 자체를 찾는 표현이에요.',
  },
  s56: {
    accepted: ['Will this bus go to the airport?'],
    alternativeNote:
      '이 버스를 타고 공항에 갈 수 있는지 물어도 돼요. go to 앞에 버스를 주어로 두면 행선지를 묻게 돼요.',
  },
  s57: {
    accepted: ["It's booked under my name."],
    alternativeNote:
      'in my name은 내 이름으로 예약했다는 말이에요. 예약을 찾을 때는 under 뒤에 이름을 이어 보세요.',
  },
  s58: {
    accepted: ['Does the room come with breakfast?'],
    alternativeNote: '포함 여부를 included로 물어도 돼요. come with는 어떤 서비스가 따라오는지 알려 줘요.',
  },
  s59: {
    accepted: ['Can I switch to an aisle seat?'],
    alternativeNote: '통로 옆으로 옮기고 싶다고 해도 돼요. an aisle seat는 통로와 맞닿은 좌석을 말해요.',
    opposites: ['Could I switch to a window seat?'],
  },
  s60: {
    accepted: ['How often does the shuttle bus run?'],
    alternativeNote:
      'how frequently도 빈도를 물어요. how often 뒤에 운행 수단과 run을 넣으면 배차 간격을 묻게 돼요.',
  },
  s61: {
    accepted: ['I filled the tank up.'],
    alternativeNote: '반납 당시 가득 찬 상태를 말해도 돼요. filled up은 연료를 채운 동작을 나타내요.',
  },
  s62: {
    accepted: ['My flight was delayed by two hours.'],
    alternativeNote:
      'behind schedule은 예정된 시각보다 늦다는 뜻이에요. delayed by 뒤에서는 지연된 시간의 길이를 말해요.',
  },
  s63: {
    accepted: ['Am I headed the wrong way?'],
    alternativeNote:
      'direction으로 방향을 물어도 돼요. the wrong way는 잘못된 방향으로 가고 있다는 뜻이에요.',
  },
  s64: {
    accepted: ['Could I extend my stay by one night?'],
    alternativeNote:
      '하룻밤 더 묵어도 되는지 물어도 돼요. extend my stay는 기존 숙박 기간을 늘리는 표현이에요.',
  },
  s65: {
    accepted: ['Do I need to collect my luggage during the layover?'],
    alternativeNote:
      '비행편을 갈아타는 사이를 between flights라고 할 수 있어요. during the layover는 경유 시간을 가리켜요.',
  },
  s66: {
    accepted: ['Is it possible this came into contact with nuts?'],
    alternativeNote:
      'touch도 접촉을 뜻해요. come into contact with는 준비 과정에서 간접적으로 닿은 가능성까지 물을 수 있어요.',
  },
  s67: {
    accepted: ['Could I be put on standby for the next flight?'],
    alternativeNote:
      '빈자리를 기다리는 명단에 올려 달라는 말이에요. 항공편의 빈자리를 기다릴 때 on standby라고 해요.',
  },
  s68: {
    accepted: ['Thanks so much for inviting me!'],
    alternativeNote:
      'invitation은 초대 자체를 뜻하는 명사예요. thanks for 뒤에는 inviting me처럼 초대해 준 행동을 붙일 수도 있어요.',
  },
  s69: {
    accepted: ['Send me a text when you get home.'],
    alternativeNote:
      '집에 있을 때를 once you’re home으로 말해도 돼요. get home은 집에 도착하는 순간을 나타내요.',
  },
  s70: {
    accepted: ['Say hi to your folks for me.', 'Please say hi to your parents for me.'],
    alternativeNote: 'regards를 전하는 말도 좋아요. say hi to는 가볍게 안부를 전할 때 써요.',
  },
  s71: {
    accepted: ['Help yourself to a slice of cake.'],
    alternativeNote:
      '원하는 만큼 먹으라는 권유예요. help yourself to 뒤에는 직접 가져다 먹을 음식을 말해요.',
  },
  s72: {
    accepted: ['Could we talk about it later?'],
    alternativeNote:
      '대화를 다른 때로 미루자는 제안이에요. talk about it에 later를 붙이면 나중에 이야기하겠다는 뜻을 전해요.',
  },
  s73: {
    accepted: ["I hope we'll stay in touch."],
    alternativeNote: 'keep in touch와 stay in touch 모두 헤어진 뒤에도 계속 연락하자는 말이에요.',
  },
  s74: {
    accepted: ['Could I bring my little brother along?'],
    alternativeNote:
      '동생이 함께 가도 되겠냐고 물어도 돼요. bring someone along에서는 동생을 데려가는 내가 주어예요.',
  },
  s75: {
    accepted: ['Do you remember how we first met?'],
    alternativeNote:
      'recall도 기억한다는 뜻이에요. 의문문 안에 들어간 how we met의 어순은 그대로 유지해요.',
  },
  s76: {
    accepted: ["You really don't owe me an apology."],
    alternativeNote: '사과할 필요가 없다는 말과 같은 위로예요. owe 뒤에 사과를 받을 사람을 먼저 놓아요.',
  },
  s77: {
    accepted: ['I never meant to stand you up.'],
    alternativeNote:
      '기다리게 할 생각이 없었다는 말이에요. stand you up은 약속 장소에 나타나지 않아 상대를 기다리게 한다는 뜻이에요.',
  },
  s78: {
    accepted: ['Try not to take it to heart.'],
    alternativeNote:
      'let it get to you는 남의 말에 신경이 쓰인다는 뜻이에요. take it to heart는 마음에 깊이 담아 두는 느낌이에요.',
  },
  s79: {
    accepted: ['There are no hard feelings, right?'],
    alternativeNote:
      '관계를 확인하는 말도 좋아요. no hard feelings는 마음에 남은 서운함이 없는지 묻는 표현이에요.',
  },
  s80: {
    accepted: ["I really can't wait for tomorrow!"],
    alternativeNote:
      '설레는 감정을 직접 말해도 좋아요. can’t wait for에는 기다리기 힘들 만큼 기대된다는 느낌이 있어요.',
  },
  s81: {
    alts: ['I wish you were still here with me.'],
    accepted: ['I already miss you.', "I'm already missing you."],
    alternativeNote:
      '아직 같이 있었으면 좋겠다는 말로도 그리움을 전할 수 있어요. miss 뒤에는 보고 싶은 사람을 바로 붙여요.',
    reversed: ['You miss me already.'],
    roleNote: '보고 싶은 감정을 느끼는 사람이 나예요. I miss 다음에 보고 싶은 사람인 you를 말해요.',
  },
  s82: {
    accepted: ['That gave me goosebumps!'],
    alternativeNote:
      'chills도 강한 감동을 나타낼 수 있어요. goosebumps는 피부에 소름이 돋는 반응을 말해요.',
  },
  s83: {
    accepted: ['I have butterflies in my stomach.'],
    alternativeNote:
      '긴장한 느낌을 직접 설명해도 돼요. butterflies in my stomach는 배 속이 간질거리는 듯한 비유예요.',
  },
  s84: {
    accepted: ["Oh, you really shouldn't have!"],
    alternativeNote:
      '애쓰지 않아도 됐다는 말로 고마움을 전해요. You shouldn’t have!는 뜻밖의 선물을 받았을 때 자주 쓰는 짧은 말이에요.',
  },
  s85: {
    accepted: ['I can imagine how disappointed you must be.'],
    alternativeNote:
      'let down도 실망한 기분이에요. I can imagine은 상대의 마음을 헤아리고 있다는 뜻을 전해요.',
  },
  s86: {
    accepted: ["I still haven't made up my mind."],
    alternativeNote: '아직 결정하지 못했다는 뜻이에요. make up my mind는 마음을 정한다는 말이에요.',
  },
  s87: {
    accepted: ["That's such a weight off my shoulders."],
    alternativeNote:
      '마음이 가벼워졌다고 직접 말해도 돼요. a weight off my shoulders는 짐을 내려놓은 기분을 나타내요.',
    opposites: ['That put a weight on my shoulders.'],
  },
  s88: {
    accepted: ['That offer really caught me off guard.'],
    alternativeNote:
      '예상하지 못해 당황했다는 뜻이에요. caught me off guard 앞에는 나를 놀라게 한 상황이 와요.',
  },
  s89: {
    accepted: ["I'm really torn between those two offers."],
    alternativeNote:
      '결정하기 힘들다고 할 수도 있어요. torn between은 두 선택지 사이에서 마음이 갈리는 느낌을 전해요.',
  },
  s90: {
    accepted: ['Hearing you say that means a lot to me.'],
    alternativeNote:
      '격려가 된다는 말로도 고마움을 전해요. means a lot은 그 말이 내게 소중하다는 뜻이에요.',
  },
  s91: {
    accepted: ['I left my glasses back at home.'],
    alternativeNote:
      '가져오는 걸 잊었다고 해도 돼요. left 뒤에 물건과 장소를 붙이면 어디 두고 왔는지도 알 수 있어요.',
  },
  s92: {
    accepted: ['I just got a haircut.'],
    alternativeNote:
      'had my hair cut도 머리를 잘랐다는 뜻이에요. get a haircut은 미용실에 다녀온 일을 가볍게 말할 때 써요.',
  },
  s93: {
    accepted: ['Can I ask a question?'],
    alternativeNote:
      '무언가 물어도 되는지 물을 수도 있어요. ask a question에서는 질문을 뜻하는 명사 앞에 a가 와요.',
  },
  s94: {
    accepted: ["In an hour, I'm meeting my cousin."],
    alternativeNote:
      'an hour from now도 한 시간 뒤예요. in an hour를 쓰면 짧게 같은 시점을 말할 수 있어요.',
  },
  s95: {
    accepted: ['Does this wallet belong to you?'],
    alternativeNote: 'yours도 소유자를 묻는 표현이에요. belong은 to 뒤에 누구 것인지 말해요.',
    reversed: ['Does this belong to me?'],
    roleNote: '물건이 상대방 것인지 물을 때는 to 뒤에 you를 써요.',
  },
  s96: {
    accepted: ['Could you recommend a movie to me?'],
    alternativeNote:
      'recommendation은 추천이라는 명사예요. 동사 recommend 뒤에는 추천하는 영화를 먼저 말해요.',
  },
  s97: {
    accepted: ['The meeting is over already.', "The meeting's already over."],
    alternativeNote: 'ended는 끝난 사건을 말해요. be over는 지금 이미 끝난 상태에 초점을 둬요.',
  },
  s98: {
    accepted: ['I used to walk to work back then.'],
    alternativeNote: '과거의 일을 말해도 돼요. used to는 예전엔 반복했지만 지금은 달라진 습관을 보여 줘요.',
  },
  s99: {
    accepted: ["I'm worried that I might miss the train."],
    alternativeNote: '제때 타지 못할까 걱정한다는 뜻이에요. miss the train은 기차를 놓치는 일을 나타내요.',
  },
  s100: {
    accepted: ["I've already got plans that day."],
    alternativeNote:
      '다른 일정이 정해졌다고 말해도 돼요. have plans는 그날 이미 약속이 있다는 편한 표현이에요.',
  },
});

// Everyday expressions, linked to e1–e60.
applySpeakingAnswers({
  e1: {
    sit: '남은 음식을 가져가려고 직원에게 부탁하며',
    nuance:
      '주문하거나 음식을 포장해 달라고 할 때 this to go라고 해요. for here는 매장에서 먹겠다는 뜻이에요.',
    accepted: [
      'Could I get this to go?',
      'Can I have this to go?',
      'Could I have this to go?',
      'May I get this to go?',
      'May I have this to go?',
      'Can I get this to go, please?',
      'Could I get this to go, please?',
    ],
    alts: ['Could you pack this up for me?', 'Can you wrap this up for me?'],
    alternativeNote:
      'pack up과 wrap up은 음식을 싸 달라는 부탁이에요. to go는 매장에서 먹지 않고 가져간다는 뜻을 전해요.',
    opposites: ['Can I get this for here?', 'Could I have this for here?', 'Can I have this for here?'],
    omissions: {
      'to go': ['Can I get this?', 'Can I have this?', 'Could I get this?'],
    },
  },
  e2: {
    sit: '식사를 마치고 직원에게 결제를 요청하며',
    accepted: ["Can we get the check? We're ready to pay."],
    alts: ["We're ready to pay. Could we have the bill?"],
    alternativeNote: 'bill도 계산서예요. 미국 식당에서는 계산서를 check라고도 해요.',
    opposites: ["We're not ready to pay."],
  },
  e3: {
    sit: '어제 보낸 메일에 아직 답이 없어서',
    accepted: ["I'm following up on the schedule I sent yesterday."],
    alts: ["I'm checking in about the schedule I sent you yesterday."],
    alternativeNote:
      'check in about도 진행 상황을 확인하는 말이에요. follow up on은 이전에 보낸 내용에 관해 다시 연락한다는 뜻이에요.',
    omissions: {
      up: ["I'm just following on the schedule I sent yesterday."],
    },
  },
  e4: {
    sit: '점심을 앞두고 회의가 길어지자',
    accepted: ['We can circle back after lunch.'],
    alts: ["Let's come back to this after lunch."],
    alternativeNote: '논의하던 주제로 돌아가자는 말이에요. 회의에서는 circle back도 자주 써요.',
    omissions: {
      back: ["Let's circle after lunch."],
    },
  },
  e5: {
    sit: '전화에서 상대 목소리가 잘 들리지 않아',
    accepted: ['Could you speak up a bit?', 'Can you speak up a little?'],
    alts: ['Would you mind speaking a little louder?'],
    alternativeNote:
      'louder를 쓰면 원하는 소리의 크기를 직접 말해요. speak up은 목소리를 더 크게 해 달라는 뜻이에요.',
    opposites: ['Could you speak more quietly?', 'Could you speak a little more quietly?'],
    omissions: {
      up: ['Could you speak a little?'],
    },
  },
  e6: {
    sit: '약속 시간에 맞추지 못할 것 같아서',
    accepted: ["I'll be a bit late because something came up."],
    alts: ["Something unexpected happened, so I'll be running a little late."],
    alternativeNote:
      '뜻밖의 일이 생겼다고 말해도 자연스러워요. something came up은 구체적인 사정을 생략할 수 있는 표현이에요.',
  },
  e7: {
    sit: '옷을 입어 보니 너무 작아서',
    nuance:
      '같은 제품의 더 큰 사이즈를 물을 때는 in a bigger size라고 해요. 더 작은 사이즈는 in a smaller size예요.',
    accepted: ['Do you have this in a larger size?'],
    alts: ['Does this come in a size up?'],
    alternativeNote:
      '한 치수 큰 것을 찾을 때 a size up을 써요. in a bigger size는 지금 보는 제품보다 큰 사이즈라는 뜻이에요.',
    opposites: ['Do you have this in a smaller size?', 'Does this come in a smaller size?'],
  },
  e8: {
    sit: '아침에 소아과에 전화해서 증상을 전하며',
    nuance: 'woke up with 뒤에 증상을 놓으면 잠에서 깼을 때 그 증상이 있었다는 뜻이에요.',
    accepted: ['My son had a sore throat when he woke up.'],
    alts: ["My son's throat hurt when he woke up."],
    alternativeNote:
      '목이 아프다고 풀어 설명해도 돼요. a sore throat는 증상을 한 덩어리로 말하는 표현이에요.',
  },
  e9: {
    sit: '예약한 호텔에 일찍 도착해서',
    nuance:
      'check in은 입실 수속을 하는 말이에요. early를 덧붙이면 정해진 시각보다 일찍 입실할 수 있는지 물어요.',
    accepted: ['Could we check in a little early?'],
    alts: ['Would early check-in be possible for us?'],
    alternativeNote:
      'early check-in은 서비스 이름처럼 쓸 수 있어요. 동사 check in으로도 도착 수속을 앞당길 수 있는지 물어요.',
    opposites: ['Can we check out early?', 'Could we check out early?'],
  },
  e10: {
    sit: '시내 관광을 마치고 현지인에게 길을 물으며',
    nuance:
      'How do I get to 뒤에 목적지를, from 뒤에 출발지를 말해요. 여기서는 공항까지 가는 방법을 묻고 있어요.',
    accepted: ['How can I get to the airport from here?'],
    alts: ['Which way is the airport from here?'],
    alternativeNote: '방향을 물어도 좋아요. get to는 목적지까지 가는 방법을 묻는 말이에요.',
    reversed: ['How do I get here from the airport?'],
    roleNote: '출발지는 여기, 목적지는 공항이에요. to 뒤에는 목적지를, from 뒤에는 출발지를 말해요.',
  },
  e11: {
    sit: '바쁜 중에 만나 준 상대에게',
    nuance: 'appreciate 뒤에 you taking the time을 붙여 상대가 시간을 내 준 일에 감사할 수 있어요.',
    accepted: ['I really appreciate you taking the time.'],
    alts: ['Thank you for making time for me.'],
    alternativeNote: '시간 내 준 데 감사하다는 말이에요. appreciate 뒤에 고마운 행동을 바로 이어요.',
  },
  e12: {
    sit: '여행을 마치고 밀린 메시지에 답하며',
    accepted: ["I'm sorry for the late reply. I was traveling."],
    alts: ['Sorry it took me so long to respond. I was away on a trip.'],
    alternativeNote:
      '답장하는 데 오래 걸렸다고 해도 돼요. late reply를 쓰면 늦은 답장 자체에 대해 사과해요.',
  },
  e13: {
    sit: '일정 변경을 제안한 동료에게 답하며',
    accepted: ["I see your point, but I'm worried about the timing."],
    alts: ["I understand what you mean, but I'm concerned about the timing."],
    alternativeNote:
      '상대의 의견을 이해한다는 뜻이에요. I see your point 다음에 but을 붙여 우려를 전할 수 있어요.',
  },
  e14: {
    sit: '주말 모임에 초대받았지만 다른 일정이 있어서',
    accepted: ["I'd love to go, but I'm tied up this weekend."],
    alts: ["I'd like to come, but I'm busy this weekend."],
    alternativeNote:
      '이미 일정이 있어 바쁘다는 말이에요. tied up은 다른 일로 시간을 내기 어렵다는 뜻이에요.',
  },
  e15: {
    sit: '비 예보를 보고 나들이 계획을 정하며',
    accepted: ["Let's play it by ear if it rains."],
    alts: ["If it rains, let's decide what to do then."],
    alternativeNote:
      '비가 올 때 정하자는 말이에요. play it by ear는 계획을 확정하지 않고 그때 상황에 맞추겠다는 뜻이에요.',
    omissions: {
      it: ["If it rains, let's play by ear."],
    },
  },
  e16: {
    sit: '저녁 초대를 받은 날 다른 일정이 생겨서',
    accepted: ['Could I take a rain check on dinner?'],
    alts: ['Could we have dinner another time?'],
    alternativeNote:
      '다음에 저녁을 먹자고 제안해도 돼요. take a rain check에는 지금은 어렵지만 다음에 응하고 싶다는 뜻이 있어요.',
    omissions: {
      a: ['Can I take rain check on dinner?'],
    },
  },
  e17: {
    sit: '식당 계산대에서 친구에게',
    accepted: ["Today's lunch is on me."],
    alts: ['Let me treat you to lunch today.'],
    alternativeNote:
      'treat는 식사를 사 주는 행동을 나타내요. on me를 쓰면 비용을 내가 부담한다고 말할 수 있어요.',
    reversed: ['Lunch is on you today.'],
    roleNote: '점심값을 내가 낼 때는 on me라고 해요. on you라고 하면 상대가 돈을 내는 상황이 돼요.',
  },
  e18: {
    sit: '공용 프린터를 사용하려고 동료에게 물을 때',
    nuance: 'Are you done with 뒤에 물건을 놓으면 상대가 그 물건을 다 썼는지 물을 수 있어요.',
    accepted: ['Are you all done with the printer?'],
    alts: ['Have you finished using the printer?'],
    alternativeNote: '사용을 마쳤는지 물어도 같은 뜻이에요. done with 뒤에는 사용하던 물건을 붙여요.',
  },
  e19: {
    sit: '회의 자료를 열어 달라는 부탁을 받았을 때',
    accepted: ['Give me a sec to find the file.'],
    alts: ['I just need a moment to locate the file.'],
    alternativeNote:
      '잠깐 시간이 필요하다는 말이에요. give me a second 뒤에 to를 붙여 그 시간이 필요한 이유를 알려 줘요.',
  },
  e20: {
    sit: '아침에 잠깐 외출하며 가족에게',
    accepted: ["I'm going to run a few errands before work."],
    alts: ['I have a few things to take care of before work.'],
    alternativeNote: '처리할 일이 있다는 뜻이에요. run errands는 보통 밖에 나가서 볼일을 본다는 말이에요.',
  },
  e21: {
    sit: '역에서 도착 안내를 확인한 뒤',
    nuance: 'running과 late 사이에 늦어진 시간을 넣어요. 평소 시간보다 빠르면 early로 말해요.',
    accepted: ['Our train is running ten minutes late.', "The train's running ten minutes late."],
    alts: ['The train is delayed by ten minutes.'],
    alternativeNote: '지연됐다는 뜻이에요. run late 사이에 시간을 넣어 얼마나 늦는지 말할 수 있어요.',
    recognitionForms: ['The train is running 10 minutes late.'],
    opposites: ['The train is running ten minutes early.', 'The train is running 10 minutes early.'],
  },
  e22: {
    sit: '스케이트장에 가자는 친구에게',
    nuance: 'give it a shot은 아직 해 본 적이 없어도 일단 시도하겠다는 뜻으로 쓸 수 있어요.',
    accepted: ["I've never been skating, but I'll give it a shot."],
    alts: ["It's my first time skating, but I'll try it."],
    alternativeNote: '시도하겠다는 뜻이에요. give it a shot은 가볍게 한번 해 보겠다는 말이에요.',
  },
  e23: {
    sit: '행사 진행에 필요한 역량을 설명하며',
    nuance: 'read the room은 참석자들의 표정과 반응을 보고 분위기를 파악한다는 뜻이에요.',
    accepted: ['A good host can read the room.'],
    alts: ['A skilled host can sense the mood of the audience.'],
    alternativeNote:
      '청중의 분위기를 알아챌 수 있다는 말이에요. read the room은 주변 반응을 살핀다는 표현이에요.',
  },
  e24: {
    sit: '여행 동료와 노선도를 보며',
    accepted: ['We have to change trains twice.'],
    alts: ['We need to make two transfers.'],
    alternativeNote:
      '두 번 환승한다는 뜻이에요. change trains는 한 기차에서 다른 기차로 갈아타는 동작을 말해요.',
    recognitionForms: ['We need to change trains 2 times.'],
  },
  e25: {
    sit: '기차에서 옆자리에 앉아도 되냐는 질문을 받고',
    nuance: '두 자리를 모두 일행을 위해 맡아 두었다면 both seats are taken이라고 해요.',
    accepted: ['Sorry, these two seats are both taken.'],
    alts: ["I'm sorry, I'm saving both seats for friends."],
    alternativeNote:
      '일행을 위해 자리를 맡아 두었다고 할 수도 있어요. taken은 이미 다른 사람이 쓸 자리라는 뜻이에요.',
    opposites: ['Both seats are free.'],
  },
  e26: {
    sit: '공항 도착 뒤 일행과 만날 곳을 정하며',
    accepted: ["Let's meet at baggage claim."],
    alts: ["I'll meet you where we pick up our bags."],
    alternativeNote:
      '가방을 찾는 곳이라고 풀어 말해도 돼요. 공항 안내 표지에서는 baggage claim을 찾아보세요.',
  },
  e27: {
    sit: '비행기에서 승무원에게 간식이 있는지 물을 때',
    nuance: 'available은 구할 수 있다는 뜻이에요. 비행기를 타고 있는 동안은 on board로 말해요.',
    accepted: ['Can I get snacks on board?'],
    alts: ['Do you have snacks on the plane?'],
    alternativeNote:
      '비행기 안을 on the plane으로 표현해도 돼요. on board는 비행기나 배에 탄 상태를 가리켜요.',
  },
  e28: {
    sit: '공항에 마중 나와 친구를 차에 태우며',
    nuance: 'drop과 off 사이에 내려 줄 사람을 놓아요. 목적지는 at 뒤에 붙여요.',
    accepted: ['I can drop you off at your hotel.'],
    alts: ["I'll give you a ride to the hotel.", "I'll drop you at the hotel."],
    alternativeNote:
      '태워 주겠다는 뜻이에요. drop you off는 목적지에 데려다주고 내려 주는 일까지 나타내요.',
    reversed: ["You'll drop me off at the hotel."],
    roleNote: '내가 상대를 호텔에 데려다줄 때는 I’ll drop you off라고 해요.',
  },
  e29: {
    sit: '주말 식당 방문을 계획하는 친구에게',
    accepted: ["They don't take walk-ins on the weekend."],
    alts: ['You need a reservation there on weekends.'],
    alternativeNote:
      '예약 필수라는 뜻이에요. take walk-ins는 미리 예약하지 않은 손님을 받는다는 말이라 여기서는 부정형을 써요.',
    recognitionForms: ["They don't take walk ins on weekends."],
  },
  e30: {
    sit: '주문한 손님에게 배송비를 안내하며',
    nuance:
      'no extra charge는 비용이 추가로 들지 않는다는 뜻이에요. for 뒤에는 비용이 적용되는 서비스를 말해요.',
    accepted: [
      'There is no extra charge for delivery.',
      'There is no extra charge for having it delivered.',
    ],
    alts: ['Delivery is free.'],
    alternativeNote:
      '배달이 무료라는 말이에요. no extra charge는 기본 금액 외에 더 내는 돈이 없다는 뜻이에요.',
    opposites: ["There's an extra charge for delivery.", 'There is an extra charge for delivery.'],
  },
  e31: {
    sit: '호텔에서 있었던 불편을 이야기하며',
    accepted: ['Because of the noise, we had to switch rooms.'],
    alts: ['We had to move to another room because it was noisy.'],
    alternativeNote: '다른 방으로 옮겼다는 말이에요. switch rooms는 방을 바꾼 일을 간결하게 전해요.',
  },
  e32: {
    sit: '환불 규정을 설명하는 매장 직원으로서',
    nuance:
      'hold on to your receipt는 필요할 때 다시 꺼낼 수 있게 영수증을 버리지 말고 보관하라는 말이에요.',
    accepted: ['Please hold onto your receipt.', 'Make sure you hold on to your receipt.'],
    alts: ['Please keep your receipt somewhere safe.'],
    alternativeNote:
      '영수증을 안전하게 간직하라는 뜻이에요. hold on to는 버리지 말고 계속 가지고 있으라는 말이에요.',
    omissions: {
      to: ['Please hold on your receipt.'],
    },
  },
  e33: {
    sit: '일정이 겹쳐 점심 약속을 취소해야 할 때',
    nuance:
      'make it to는 예정된 자리에 참석한다는 말이에요. won’t be able to를 붙이면 참석이 어렵다는 뜻이 돼요.',
    accepted: ["I can't make it to lunch."],
    alts: ["I won't be able to join you for lunch."],
    alternativeNote: '참석하지 못한다는 뜻이에요. make it to 뒤에는 참석할 약속이나 장소를 붙여요.',
    opposites: ['I can make it to lunch.'],
  },
  e34: {
    sit: '동료가 보내 준 파일을 열 수 없어서',
    accepted: ['The link has expired. Could you send it again?'],
    alts: ["The link's expired. Could you resend it?"],
    alternativeNote: 'resend와 send again은 다시 보내 달라는 같은 부탁이에요.',
  },
  e35: {
    sit: '문의 내용을 확인할 시간이 더 필요해서',
    accepted: ['Could I get back to you tomorrow?'],
    alts: ['Would it be okay if I contacted you again tomorrow?'],
    alternativeNote:
      '다시 연락하겠다는 뜻이에요. get back to you는 상대의 문의에 대한 답을 나중에 전하는 말이에요.',
    reversed: ['Can you get back to me tomorrow?'],
    roleNote: '다시 연락할 사람이 나일 때는 Can I get back to you로 시작해요.',
  },
  e36: {
    sit: '수리를 맡긴 고객에게 연락을 약속하며',
    nuance:
      'I’ll keep you posted는 내가 상대에게 계속 소식을 전하겠다는 약속이에요. on 뒤에는 소식의 주제를 붙여요.',
    accepted: ["I'll keep you posted about the repairs."],
    alts: ["I'll update you on the progress of the repairs."],
    alternativeNote:
      '수리 진행 상황을 알려 준다는 뜻이에요. keep you posted는 계속 소식을 전하겠다는 말이에요.',
    reversed: ["You'll keep me posted on the repairs."],
    roleNote: '수리 소식을 전할 사람은 나이고, 그 소식을 들을 상대는 you예요.',
  },
  e37: {
    sit: '팀 회의에서 합의 내용을 정리하며',
    accepted: ["Let's check that we're on the same page."],
    alts: ["Let's make sure we understand this the same way."],
    alternativeNote:
      '같은 내용으로 이해했는지 확인하는 말이에요. on the same page는 서로의 생각이나 이해가 일치한다는 뜻이에요.',
    omissions: {
      on: ["Let's make sure we're the same page."],
    },
  },
  e38: {
    sit: '금요일 마감을 제안받았지만 시간이 촉박해서',
    accepted: ['Friday would be a bit of a stretch for us.', "Friday's a bit of a stretch for us."],
    alts: ['Friday might be hard for us to manage.'],
    alternativeNote:
      '일정을 맞추기 어렵다는 말이에요. a bit of a stretch는 조금 무리라는 의견을 부드럽게 전해요.',
  },
  e39: {
    sit: '회의 자료의 계산이 맞는지 점검하며',
    accepted: ['Can we go over the numbers together?'],
    alts: ['Could we review the figures together?'],
    alternativeNote: '수치를 검토하자는 말이에요. go over 뒤에 함께 살펴볼 자료를 붙여요.',
  },
  e40: {
    sit: '시안을 본 동료의 의견을 듣고 싶어서',
    nuance:
      'weigh in on은 논의에 의견을 보탠다는 말이에요. Can you로 시작하면 상대에게 의견을 요청하는 질문이 돼요.',
    accepted: ['Could you weigh in on the design?'],
    alts: ['Could you share your thoughts on the design?'],
    alternativeNote:
      '생각을 들려 달라는 말이에요. weigh in on은 논의 중인 주제에 의견을 보태 달라는 뜻이에요.',
    omissions: {
      in: ['Can you weigh on the design?'],
    },
  },
  e41: {
    sit: '다음 일정이 있어 회의 종료 시각을 조율하며',
    nuance: 'wrap up은 진행 중인 일을 마무리한다는 말이에요. by five는 늦어도 다섯 시까지라는 뜻이에요.',
    accepted: ['Could we wrap up by five?'],
    alts: ['Can we finish by five?'],
    alternativeNote: '마무리하자는 뜻이에요. wrap up은 진행하던 일을 정리하고 끝낸다는 말이에요.',
    recognitionForms: ['Can we wrap up by 5?', 'Could we wrap up by 5?'],
  },
  e42: {
    sit: '제안을 모두 설명하고 친구의 선택을 기다리며',
    accepted: ['Now the ball is in your court.'],
    alts: ["It's up to you to decide now."],
    alternativeNote:
      '결정이 상대에게 달렸다는 말이에요. the ball is in your court는 다음 행동을 할 차례가 상대에게 넘어갔다는 뜻이에요.',
    reversed: ['The ball is in my court now.'],
    roleNote: '결정할 차례인 사람은 상대방이에요. my court라고 하면 내가 결정할 차례가 돼요.',
  },
  e43: {
    sit: '새집으로 이사한 친구와 오랜만에 통화하며',
    accepted: ['How have you been since you moved?'],
    alts: ["How's life been since you moved?"],
    alternativeNote:
      '이사 뒤 생활이 어떤지 묻는 말이에요. How have you been은 그동안의 안부를 묻는 표현이에요.',
  },
  e44: {
    sit: '무거운 짐을 옮기다 친구에게 부탁할 때',
    accepted: ['I need a hand moving these boxes.'],
    alts: ['Could you help me move these boxes?'],
    alternativeNote:
      '옮기는 일을 도와 달라는 부탁이에요. need a hand 뒤에 도움이 필요한 일을 붙일 수 있어요.',
    reversed: ['You need a hand with these boxes.'],
    roleNote: '도움이 필요한 사람은 나예요. I need a hand로 상대에게 부탁해요.',
  },
  e45: {
    sit: '팀에서 느끼는 소외감을 친구에게 털어놓으며',
    accepted: ['Sometimes I feel left out at work.'],
    alts: ['I feel excluded at work sometimes.'],
    alternativeNote: '배제됐다고 느낀다는 뜻이에요. feel left out은 함께 어울리지 못하는 기분을 말해요.',
  },
  e46: {
    sit: '회의에서 둘이 동시에 말을 시작해서',
    accepted: ["I didn't mean to cut you off."],
    alts: ["Sorry, interrupting you wasn't my intention."],
    alternativeNote: '말을 끊을 의도가 없었다는 뜻이에요. didn’t mean to 뒤에 의도하지 않은 행동을 붙여요.',
    opposites: ['I meant to interrupt.'],
  },
  e47: {
    sit: '태풍이 지나간 뒤 친구에게서 연락이 와서',
    accepted: ["What a relief to know you're safe!"],
    alts: ["I'm so relieved to hear you're safe!"],
    alternativeNote:
      '마음이 놓였다고 말할 수도 있어요. What a relief는 안도감이라는 명사를 사용한 감탄이에요.',
  },
  e48: {
    sit: '걱정거리를 친구에게 이야기하고 난 뒤',
    nuance:
      'get that off my chest는 속에 담아 둔 말을 꺼내는 일이에요. It felt good으로 후련했던 기분을 전해요.',
    accepted: ['It felt so good to get that off my chest.'],
    alts: ['I felt relieved after talking about it.'],
    alternativeNote:
      '말하고 나니 후련했다는 뜻이에요. get that off my chest는 그동안 담아 두었던 말을 꺼낸다는 표현이에요.',
  },
  e49: {
    sit: '쉬지 않고 일하던 생활을 돌아보며',
    nuance:
      'hard on myself는 자신에게 엄격하다는 뜻이에요. I’ve been과 lately를 함께 쓰면 최근까지 이어진 상태를 말해요.',
    accepted: ["I've been a little too hard on myself lately."],
    alts: ["I've been pushing myself too much lately."],
    alternativeNote:
      '자신을 몰아붙인 상황이에요. hard on myself는 스스로에게 지나치게 엄격했다는 느낌을 전해요.',
  },
  e50: {
    sit: '힘들 때마다 도와준 친구에게',
    nuance:
      'I can count on you는 내가 상대를 믿고 의지할 수 있다는 뜻이에요. 주어와 on 뒤의 사람을 구별해요.',
    accepted: ['I know that I can count on you.'],
    alts: ['I know I can rely on you.'],
    alternativeNote: 'rely on도 믿고 의지한다는 말이에요. count on 뒤에 믿을 수 있는 사람을 붙여요.',
    reversed: ['I know you can count on me.'],
    roleNote: '내가 의지하는 사람이 상대라서 I can count on you라고 해요.',
    omissions: {
      on: ['I know I can count you.'],
    },
  },
  e51: {
    sit: '출입문 앞에서 먼저 들어가라는 권유를 받고',
    accepted: ['No, after you, please.'],
    alts: ['No, you go first.'],
    alternativeNote:
      '먼저 가라고 양보하는 뜻이에요. after you는 상대가 먼저 가도록 권하는 정중한 말이에요.',
  },
  e52: {
    sit: '다음 약속 날짜를 정하며',
    nuance:
      'work for you는 상대방에게 맞는다는 뜻이에요. Would로 시작하면 일정을 조심스럽게 제안할 수 있어요.',
    accepted: ['Does Friday work for you?'],
    alts: ['Is Friday good for you?'],
    alternativeNote: '금요일이 괜찮은지 묻는 말이에요. work for you는 일정이 상대에게 맞는다는 뜻이에요.',
    reversed: ['Would Friday work for me?'],
    roleNote: '상대방 일정이 괜찮은지 물을 때는 for you라고 해요.',
  },
  e53: {
    sit: '일행 중 한 사람을 찾는 친구에게',
    accepted: ["I've got no idea where he went."],
    alts: ["I haven't a clue where he went."],
    alternativeNote: '행방을 전혀 모른다는 뜻이에요. have no idea 뒤에서는 where he went의 어순을 써요.',
  },
  e54: {
    sit: '이름이 비슷한 두 역을 보고',
    nuance: 'mix up은 두 대상을 혼동한다는 뜻이에요. always를 붙여 반복되는 일을 말해요.',
    accepted: ['I always mix those two stations up.'],
    alts: ['I keep confusing those two stations.'],
    alternativeNote: '두 역을 혼동한다는 뜻이에요. mix up은 두 대상을 서로 잘못 기억하는 상황에 써요.',
    recognitionForms: ['I always mix up those 2 stations.'],
  },
  e55: {
    sit: '나갈지 집에서 쉴지 고민하며',
    accepted: ["I'm leaning towards staying home."],
    alts: ["I'm more inclined to stay home."],
    alternativeNote:
      '집에 있는 편을 선호한다는 말이에요. lean toward는 아직 정하지 않았지만 한쪽에 마음이 기운 상태예요.',
  },
  e56: {
    sit: '친구의 설명을 듣고 이해했을 때',
    accepted: ['Your explanation makes sense to me.'],
    alts: ['I can see the logic in your explanation.'],
    alternativeNote: '설명에 일리가 있다는 말이에요. make sense는 설명이 이해되고 논리적이라는 뜻이에요.',
  },
  e57: {
    sit: '제안의 일부를 지적하기 전에',
    accepted: ["Don't get me wrong. I really like the idea."],
    alts: ["Please don't misunderstand me. I love the idea."],
    alternativeNote:
      '오해하지 말라는 말이에요. Don’t get me wrong은 상대가 내 의도를 잘못 이해할까 봐 덧붙이는 표현이에요.',
  },
  e58: {
    sit: '출발 시간을 다시 확인하면서',
    accepted: ["We're leaving at six, if I heard you right."],
    alts: ['If I understood you correctly, we leave at six.'],
    alternativeNote:
      '맞게 알아들었는지 확인하는 뜻이에요. heard you right는 들은 내용이 맞는지에 초점을 둬요.',
    recognitionForms: ["If I heard you right, we're leaving at 6."],
  },
  e59: {
    sit: '복잡한 문제를 함께 풀다가 실마리가 보여서',
    nuance: 'we’re onto something은 함께 의미 있는 단서나 해결책을 찾았을지도 모른다는 뜻이에요.',
    accepted: ['I think we might be onto something here.'],
    alts: ["I think we've found an important clue."],
    alternativeNote:
      '중요한 단서를 찾은 듯하다는 말이에요. be onto something은 의미 있는 발견에 가까워졌다는 기대를 담아요.',
  },
  e60: {
    sit: '캠핑 여행을 제안한 친구에게 취향을 설명하며',
    accepted: ["Camping really isn't my thing.", "Camping's not really my thing."],
    alts: ["I'm not much of a camper."],
    alternativeNote:
      '캠핑을 즐기지 않는다는 말이에요. not really my thing은 취향에 잘 맞지 않는다고 부드럽게 전하는 표현이에요.',
    opposites: ['Camping is really my thing.', "Camping's really my thing."],
  },
});

// e61~e120 연결 말하기의 허용 답안과 자연스러운 대안.
applySpeakingAnswers({
  e61: {
    accepted: ['Is Tuesday morning good for you?'],
    alts: ['Can we meet Tuesday morning?'],
    alternativeNote: 'be good for you도 일정이 괜찮은지 묻는 자연스러운 표현이에요. work for you는 시간이 맞는지에 초점을 둬요.',
  },
  e62: {
    accepted: ['Shall we get started with the first item?'],
    alts: ['Let’s begin with the first item.'],
    alternativeNote: 'begin은 get started와 같은 뜻이에요. Shall we는 가볍게 동의를 구하는 말이에요.',
  },
  e63: {
    accepted: ['Could we move the meeting to three?'],
    alts: ['Can we reschedule the meeting for three?'],
    alternativeNote: 'reschedule은 일정을 다시 잡는다는 격식 있는 표현이에요.',
  },
  e64: {
    accepted: ['How about we split the work between us?'],
    alts: ['Let’s divide the work between us.'],
    alternativeNote: 'divide도 나눈다는 뜻이지만 split up이 회화에서 더 편하게 들려요.',
  },
  e65: {
    accepted: ['Could you check the draft when you have a moment?'],
    alts: ['Could you review the draft later?'],
    alternativeNote: 'review는 더 꼼꼼히 검토한다는 느낌이에요. take a look은 가볍게 한번 봐 달라는 부탁이에요.',
  },
  e66: {
    accepted: ['I’d like to ask for two days off in May.'],
    alts: ['I’d like to take a short break in May.'],
    alternativeNote: 'take a short break는 휴가를 낸다는 뜻이지만 업무 일정과는 연결되지 않아요.',
  },
  e67: {
    accepted: ['Let me update you before the call.'],
    alts: ['Let me explain the project before the call.'],
    alternativeNote: 'update you는 최신 상황만 알려 준다는 뜻이라 bring you up to speed와 결이 비슷해요.',
  },
  e68: {
    accepted: ['Let’s wait on the decision until Friday.'],
    alts: ['Let’s decide after Friday.'],
    alternativeNote: 'wait on은 결정을 잠시 미룬다는 뜻이에요. after Friday는 금요일이 지난 뒤라는 뜻이라 조금 달라요.',
  },
  e69: {
    accepted: ['That’s just what I thought.'],
    alts: ['I was thinking the same thing.'],
    alternativeNote: 'I was thinking the same thing은 상대 의견에 공감한다는 자연스러운 말이에요.',
  },
  e70: {
    accepted: ['I’d take a different approach to the problem.'],
    alts: ['I see it a bit differently.'],
    alternativeNote: 'see it differently는 사람이 아니라 관점이 다르다고 말해서 부드러워요.',
  },
  e71: {
    accepted: ['I’ll send you a summary by tomorrow evening.'],
    alts: ['I’ll put together a summary tomorrow.'],
    alternativeNote: 'put together는 자료를 정리해 만든다는 뜻이에요. by tomorrow evening은 기한을 분명히 해 줘요.',
  },
  e72: {
    accepted: ['Could you do anything on the price if we order more?'],
    alts: ['Is the price negotiable if we order more?'],
    alternativeNote: 'negotiable은 협상할 수 있다는 격식 있는 말이에요.',
  },
  e73: {
    accepted: ['Could you quote me for fifty units by Friday?'],
    alts: ['Could you send pricing for fifty units by Friday?'],
    alternativeNote: 'pricing은 가격표 전반을 뜻해요. quote는 그 수량에 맞춘 견적이에요.',
  },
  e74: {
    accepted: ['I’ve come to see Mr. Kim from the sales team.'],
    alts: ['I have an appointment with Mr. Kim from the sales team.'],
    alternativeNote: 'have an appointment는 예약이 잡혀 있다는 사실을 먼저 알려 주는 표현이에요.',
  },
  e75: {
    accepted: ['Could you connect me to extension 204?'],
    alts: ['Could I have extension 204, please?'],
    alternativeNote: 'connect me to도 전화를 연결해 달라는 뜻이에요. Could I have는 더 짧고 부드러운 부탁이에요.',
  },
  e76: {
    accepted: ['Did you have a chance to look at my email?'],
    alts: ['Have you seen my email yet?'],
    alternativeNote: 'Have you seen은 조금 더 직접적인 확인이에요.',
  },
  e77: {
    accepted: ['I’m sorry to ask, but can we move our meeting to Friday?'],
    alts: ['Can we reschedule our meeting for Friday?'],
    alternativeNote: 'reschedule은 일정을 다시 잡는다는 뜻으로, 사과 없이 일정만 바꿀 때 써요.',
  },
  e78: {
    accepted: ['Could you explain the process to me once more?'],
    alts: ['Could you go over the process again step by step?'],
    alternativeNote: 'go over는 다시 훑어 설명한다는 뜻이에요. walk me through는 단계별로 안내한다는 느낌이 강해요.',
  },
  e79: {
    accepted: ['I’ve given the whole team access to the folder.'],
    alts: ['The folder is now available to the whole team.'],
    alternativeNote: 'access를 주었다고 하면 권한까지 넘겼다는 뜻이 분명해져요.',
  },
  e80: {
    accepted: ['We’re working to a tight deadline this week.'],
    alts: ['We’re really short on time this week.'],
    alternativeNote: 'short on time은 남은 시간이 부족하다는 뜻으로 더 일상적인 표현이에요.',
  },
});

applySpeakingAnswers({
  e81: {
    accepted: ['I’d like to set up a savings account.'],
    alts: ['Can I open a savings account here?'],
    alternativeNote: 'set up은 계좌를 만든다는 뜻으로 open과 비슷해요. Can I open…?은 더 짧은 부탁이에요.',
  },
  e82: {
    accepted: ['Could you send it to a different address?'],
    alts: ['I need to update the shipping address.'],
    alternativeNote: 'update the shipping address는 주소를 새 주소로 바꾼다는 뜻이에요.',
  },
  e83: {
    accepted: ['I still haven’t received my package.'],
    alts: ['My delivery is late.'],
    alternativeNote: 'delivery is late는 배달 자체가 늦었다는 뜻이라 택배 상자를 가리키지 않아요.',
  },
  e84: {
    accepted: ['I’d like to send this back and get my money back.'],
    alts: ['Can I exchange this for something else?'],
    alternativeNote: 'exchange는 다른 물건으로 바꾸는 것이지 환불은 아니에요.',
  },
  e85: {
    accepted: ['Does this still have warranty coverage?'],
    alts: ['Can I get this repaired for free?'],
    alternativeNote: '무상 수리를 물을 때는 get this repaired for free라고 해요.',
  },
  e86: {
    accepted: ['Do you have time for coffee on Thursday?'],
    alts: ['Shall we grab a coffee on Thursday?'],
    alternativeNote: 'grab a coffee는 가볍게 커피 한잔하자는 구어 표현이에요.',
  },
  e87: {
    accepted: ['It’s been a while!'],
    alts: ['Fancy seeing you here!'],
    alternativeNote: 'Fancy seeing you here는 예상 밖의 장소에서 만났을 때 쓰는 말이에요.',
  },
  e88: {
    accepted: ['I’ve heard a lot about you.'],
    alts: ['Your name comes up often.'],
    alternativeNote: 'Your name comes up often은 이야기가 자주 나온다는 뜻이에요.',
  },
  e89: {
    accepted: ['Would you like to come over for dinner?'],
    alts: ['Shall I cook dinner for you?'],
    alternativeNote: '내가 요리하겠다는 제안이라 초대의 뜻이 조금 달라요.',
  },
  e90: {
    accepted: ['I’m sorry for snapping at you.'],
    alts: ['I didn’t mean to sound harsh.'],
    alternativeNote: '말투가 세게 들렸다는 점을 사과하는 표현이에요.',
  },
  e91: {
    accepted: ['You can do this.'],
    alts: ['Good luck!'],
    alternativeNote: 'Good luck은 행운을 비는 말이라 해낼 수 있다는 확신은 덜 담겨요.',
  },
  e92: {
    accepted: ['Congratulations on your promotion!'],
    alts: ['Well done on the new role!'],
    alternativeNote: 'Well done은 해낸 일을 칭찬하는 말이에요.',
  },
  e93: {
    accepted: ['That sounds really hard.'],
    alts: ['That must be exhausting.'],
    alternativeNote: 'That must be exhausting은 상대가 지쳤을 것이라고 헤아리는 말이에요.',
  },
  e94: {
    accepted: ['Could you keep this between us?'],
    alts: ['Please don’t tell anyone.'],
    alternativeNote: 'Please don’t tell anyone은 더 직접적인 부탁이에요.',
  },
  e95: {
    accepted: ['I’d love to, but I’m swamped.'],
    alts: ['I’m afraid I can’t this time.'],
    alternativeNote: 'I’m afraid I can’t는 이유를 말하지 않는 짧은 거절이에요.',
  },
  e96: {
    accepted: ['Let’s check in with each other next week.'],
    alts: ['I’ll follow up next week.'],
    alternativeNote: 'follow up은 내가 먼저 연락하겠다는 뜻이에요.',
  },
  e97: {
    accepted: ['It’s really cold out there, isn’t it?'],
    alts: ['Some weather we’re having, huh?'],
    alternativeNote: 'Some weather we’re having은 날씨가 심하다는 뜻을 가볍게 던지는 말이에요.',
  },
  e98: {
    accepted: ['I think I’ve lost my way. Could you help me?'],
    alts: ['I’m trying to find the station.'],
    alternativeNote: '찾고 있는 장소를 먼저 말하는 방식이에요.',
  },
  e99: {
    accepted: ['Is this line for security?'],
    alts: ['Where do I go through security?'],
    alternativeNote: '보안 검색대가 어디인지 묻는 다른 방식이에요.',
  },
  e100: {
    accepted: ['Could I have some water, please?'],
    alts: ['Is it possible to get a glass of water?'],
    alternativeNote: 'Is it possible to…는 아주 공손한 요청이에요.',
  },
});

applySpeakingAnswers({
  e101: {
    accepted: ['The air conditioning in my room is broken.'],
    alts: ['My room is too warm.'],
    alternativeNote: 'My room is too warm은 방이 덥다는 사실만 말해요. 원인을 짚으려면 air conditioning을 써요.',
  },
  e102: {
    accepted: ['When does it open?'],
    alts: ['Is it open now?'],
    alternativeNote: 'Is it open now?는 지금 문을 열었는지만 묻는 말이에요.',
  },
  e103: {
    accepted: ['How long does it take to get there?'],
    alts: ['Will it take long to get there?'],
    alternativeNote: 'Will it take long?은 오래 걸리는지 짧게 묻는 표현이에요.',
  },
  e104: {
    accepted: ['I’d like to hire a car for three days.'],
    alts: ['Do you have cars available for three days?'],
    alternativeNote: 'hire a car는 영국식 표현이에요. available은 빌릴 차가 있는지 묻는 말이에요.',
  },
  e105: {
    accepted: ['Could I reserve a table for four at seven?'],
    alts: ['Do you have a table for four at seven?'],
    alternativeNote: 'Do you have a table…?은 예약 가능 여부를 묻는 자연스러운 표현이에요.',
  },
  e106: {
    accepted: ['I have a peanut allergy.'],
    alts: ['I can’t eat peanuts.'],
    alternativeNote: 'I can’t eat peanuts는 알레르기라는 이유까지는 말하지 않아요.',
  },
  e107: {
    accepted: ['Could I have that with oat milk instead?'],
    alts: ['Can you make it with oat milk?'],
    alternativeNote: 'make it with는 재료를 바꿔 달라는 뜻이에요.',
  },
  e108: {
    accepted: ['Let’s go halves on the bill.'],
    alts: ['I’ll pay for my own.'],
    alternativeNote: 'go halves는 반씩 나눈다는 구어 표현이고, I’ll pay for my own은 내 몫만 낸다는 뜻이에요.',
  },
  e109: {
    accepted: ['Could you lower the price a little?'],
    alts: ['That’s a bit expensive for me.'],
    alternativeNote: 'That’s a bit expensive는 가격이 부담스럽다는 간접적인 신호예요.',
  },
  e110: {
    accepted: ['Could I swap this for a different size?'],
    alts: ['Can I get a refund instead?'],
    alternativeNote: 'swap은 교환, refund는 환불이라는 차이가 있어요.',
  },
  e111: {
    accepted: ['Just take a little off, please.'],
    alts: ['Not too short, please.'],
    alternativeNote: 'Not too short는 길이를 지켜 달라는 부탁이에요.',
  },
  e112: {
    accepted: ['The reservation is under Kim.'],
    alts: ['I booked a table for seven.'],
    alternativeNote: 'I booked a table은 예약했다는 사실만 말해요. 이름은 under Kim으로 붙여요.',
  },
  e113: {
    accepted: ['I’d like to book an appointment.'],
    alts: ['Can I see a doctor today?'],
    alternativeNote: 'see a doctor today는 오늘 진료가 가능한지 묻는 직접적인 말이에요.',
  },
  e114: {
    accepted: ['Do you have something for a headache?'],
    alts: ['What do you recommend for a headache?'],
    alternativeNote: 'What do you recommend는 약사에게 추천을 구하는 표현이에요.',
  },
  e115: {
    accepted: ['I’m considering a membership.'],
    alts: ['Can I try a day pass first?'],
    alternativeNote: 'day pass는 하루 이용권이라 등록 전에 시험해 볼 수 있어요.',
  },
  e116: {
    accepted: ['I’m moving into a new place next month.'],
    alts: ['I’m changing apartments next month.'],
    alternativeNote: 'move into는 새집에 들어간다는 뜻이에요.',
  },
  e117: {
    accepted: ['Would you mind keeping the noise down after ten?'],
    alts: ['The noise is a bit loud at night.'],
    alternativeNote: '소리가 크다는 사실만 말하는 간접적인 부탁이에요.',
  },
  e118: {
    accepted: ['When are you able to come and install it?'],
    alts: ['What times are available for installation?'],
    alternativeNote: 'What times are available은 가능한 시간대를 묻는 표현이에요.',
  },
  e119: {
    accepted: ['There’s a crack in my phone screen.'],
    alts: ['My phone screen is broken.'],
    alternativeNote: 'broken은 더 심하게 망가진 느낌이고, cracked는 금이 간 상태예요.',
  },
  e120: {
    accepted: ['Let’s grab lunch if the weather improves.'],
    alts: ['We can have lunch outside if it stays dry.'],
    alternativeNote: 'stays dry는 비가 오지 않는 상태를 말해요.',
  },
});
