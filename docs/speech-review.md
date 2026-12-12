# 7초 말하기 검수와 음성 목록

## 수정 전과 후

기준 커밋 `421b084`에서는 s02의 부자연스러운 직역이 말하기 전 화면에 노출됐다. 모범 답안 확인과 다음만 세 번 눌러도 초기 골드 120이 125가 되고 연속 학습과 말하기 미션이 0에서 1로 올랐다. 같은 경로로 수정 후 세 수치는 120, 0, 0으로 유지됐다. 기존 ID를 유지했으며 이전 자기 평가도 불러온다.

| v45의 연결 문항 `s_run_out_01` | 이전 결과 | 현재 결과 |
|---|---|---|
| We ran out of time. | 최고 단계 100% | 목표 표현 성공 |
| We never ran out of time. | 최고 단계 100% | 긍정과 부정의 반대 의미 안내 |
| We ran time. | 최고 단계 100% | out of 누락 안내 |
| Time ran out. | 2단계 67% | 자연스러운 대안으로 인정하고 주어와 구문 차이 안내 |
| 무응답 | 0단계 0% | 미판정, 오답 기록 없음 |

- `native`는 모범 답안, `accepted`는 문항별 목표 표현의 허용형, `recognitionForms`는 숫자나 하이픈 등 음성 인식 표기 변형이다. `alts`는 자연스러운 다른 표현, `caution`은 직역 시 주의할 예, `omissions`는 누락 부분별로 검토한 입력이다. `opposites`와 `reversed`에는 부정형과 주어·목적어가 바뀐 예를 각각 명시할 수 있다.
- 영어 문장 전체를 어순대로 비교한다. 대소문자·일부 문장부호와 뜻이 분명한 축약형을 정규화한다. 낱말이 같아도 순서가 바뀌면 자동 성공을 주지 않는다. 부정의 영향이나 다른 표현의 의미가 불분명하면 미판정으로 두고 직접 평가할 수 있다. 전문적인 발음 평가나 자유 발화의 의미 판정 기능은 없다.
- 문장마다 인식된 발화 또는 ‘직접 말했어요’ 선택과 자기 평가가 필요하다. ‘말하지 못했어요’는 다음 연습을 예약하며 시도로 세지 않는다. ‘어려웠어요’는 시도와 다음 연습을 함께 기록한다. 단순 답안 열람이나 세트 중단에는 보상이 없다.
- 모든 문장을 연습한 세트만 미션과 학습일에 반영한다. 당일 첫 유효 세트에 5골드를 지급한다. 스스로 말한 문장은 직접 연습으로 표시하고 목표 표현의 자동 성공으로 세지 않는다.
- `vl.spk.self.*`의 이전 점수 0과 1은 다음 현지 날짜부터 우선 제시한다. 일반 연습에는 어휘·실전 표현의 연결 문항도 포함하고 특정 주제 안에서는 그 주제에 해당하는 문항을 우선한다. 이전 평가를 낮게 남긴 문장을 다음 시도에서 목표 표현으로 말하면 이전 점수를 보존한 채 복습 대기를 해제한다. 모든 주제에서 처음 보는 표현을 먼저 고르고, 전부 연습했다면 가장 오래전에 연습한 순으로 순환한다.
- `vl.spk.last.*`는 날짜, 시도 방식과 자기 평가, 시도·목표 성공 여부, 판정 분류만 기기에 보관한다. 인식 원문과 녹음은 앱 저장소 및 분석 이벤트에 남기지 않는다. 음성 인식 자체의 처리 방식은 브라우저에 따라 달라질 수 있다.

## V2.2 허용 답안과 판정 규칙

연결 말하기 360문항에는 검토한 허용 답안이 없어, 뜻이 같은 정중한 문장도 미판정이 됐다. V2.2에서 **460문항 전부**(독립 100 + 연결 360)에 검토한 답안을 두었다.

- `accepted` 383개 문항: 같은 상황·같은 목표 표현을 다른 문장으로 말한 형태. 목표 성공으로 인정한다.
- `naturals` 2개 문항: 자연스럽지만 뉘앙스가 다른 답. 성공으로 인정하고 차이를 설명한다. 여권 문항은 `My passport will expire soon.`을 허용형으로, `My passport is about to expire.`를 자연스러운 답으로 두고 임박함의 차이를 알려 준다.
- `alts` 105개 문항: 이번 목표 표현과 다른 표현. 성공으로 치지 않고 모범 표현을 한 번 더 권한다.

판정은 문장 전체를 어순대로 비교하며, 다음 차이만 뜻이 같은 것으로 본다. 유사도 점수로 통과시키지 않는다.

| 차이 | 처리 | 예 |
| --- | --- | --- |
| 요청문의 첫 조동사 can·could·may | 자연스러운 답(성공) | `Can I get this to go?` · `Could I get this to go?` |
| 요청문의 get·have | 자연스러운 답(성공) | `Can I have this to go?` |
| please 유무, 명확한 축약형(there's, let's, don't …) | 자연스러운 답(성공) | `There's another way to do it.` |
| 부정어 반전 | 긍정·부정 확인(성공 아님) | `We never ran out of time.` |
| 주어·목적어 교체 | 역할 확인(성공 아님) | `Could you borrow my charger until noon?` |
| 조사·전치사 누락 | 필수 표현 누락(성공 아님) | `We ran time.`, `You can rely me.` |
| 그 밖의 문장 | 미판정 + 자기 평가 | — |

검증은 `tests/speaking_grade_browser.py`가 맡는다. 460문항의 모범 답안·허용형·자연스러운 답이 모두 성공인지, 부정어를 넣거나 주어를 바꾼 문장이 성공하지 않는지, 여행·일상·업무 혼합 12건과 실제 첫 학습 뒤 ‘배운 표현 말하기’ 화면까지 확인한다. 같은 규칙으로 조동사 교체 24/24, please 추가 460/460, 축약형 75/75가 성공했다.

## 모범 답안 음성

V2.1까지 460문항 중 165개만 녹음이 있었다. V2.2에서 나머지 295개를 저장소가 이미 쓰던 무료 음성(edge-tts `en-US-AriaNeural`, rate -8%, 22.05kHz 모노 32kbps, 앞뒤 무음 제거)으로 만들어 `AUDIO_MAP`에 등록해 **460/460**이 파일로 재생된다. 기존 165개는 같은 화자·같은 설정이지만 뒤에 0.88초의 무음이 남아 있어, 새 파일과 같은 기준(뒤 0.19초)으로 다시 다듬었다. 재생 파일이 없거나 오프라인이면 브라우저 음성 합성을 그대로 쓴다. 대응표는 `tests/generate_speech_audio.py --list`로 만들고, `--verify`가 등록된 파일이 모두 해독되는지 확인한다.

## 기존 독립 문항 36개

기존 `lit`의 12개는 대안에 포함하고 24개는 직역 주의 예로 옮겼다. 주의 예에는 다른 맥락에서 쓸 수 있는 문장도 있어 해당 상황을 설명했다. 답안 공개 전에 한국어 상황과 말할 내용만 보여 준다. 아래에 기존 문구와 공개 후의 처리 방식, 해설의 수정 근거를 적었다.

| ID | 기존 lit | 공개 후 분류 | 수정 이유 |
|---|---|---|---|
| s01 | I'm very busy these days. | 자연스러운 대안 | 최근임이 질문에 이미 드러난다. lately 생략을 허용하고 very busy도 인정했다. |
| s02 | Do you have time in this weekend? | 직역 주의 | 주말의 일정을 묻는 두 자연스러운 방법을 함께 제시하고 in this weekend를 주의 예로 분리했다. |
| s03 | I will buy today. | 직역 주의 | 식사비를 내겠다는 제안과 물건을 산다는 뜻을 구별했다. |
| s04 | Yes, I will process it. | 직역 주의 | 급한 일을 맡는 상황과 정해진 절차에 따라 주문을 처리하는 상황을 구별했다. |
| s05 | Please wait a little. | 자연스러운 대안 | Please wait a little도 기다려 달라는 요청이다. 편한 사이에서 쓰는 짧은 표현을 함께 실었다. |
| s06 | I finished work just now. | 자연스러운 대안 | 퇴근을 finish work로 표현할 수 있다. just now의 위치도 문법상 가능하다. |
| s07 | How do I turn on this? | 직역 주의 | 기기를 켜는 방법과 스위치 위치를 묻는 질문을 구별했다. 목적 대명사의 위치를 설명했다. |
| s08 | I'm a little tired so I will just stay at home. | 직역 주의 | 피곤함의 강도와 외출하지 않겠다는 의도를 모두 고려했다. gonna와 going to를 함께 허용했다. |
| s09 | Isn't this a little expensive? | 자연스러운 대안 | expensive도 의견을 묻는 질문에 적절해서 인정했다. steep의 뉘앙스를 명시했다. |
| s10 | That movie was really fun. | 자연스러운 대안 | 영화에 대한 호평에는 즐거웠다는 반응도 가능하다. good과 fun의 느낌을 구분했다. |
| s11 | Excuse me, is there a delicious restaurant near here? | 직역 주의 | 먹을 곳을 추천받는 상황을 분명히 하고 음식과 가게에 쓰는 형용사를 구분했다. |
| s12 | This is my first time to do this work. | 직역 주의 | 첫 경험을 말할 때 first time 뒤의 동명사와 현재완료 절을 예로 들었다. |
| s13 | Sorry, my reply was late. | 자연스러운 대안 | reply가 주어인 사과도 가능한 상황이다. get back to someone의 의미를 보충했다. |
| s14 | Can you see this once? | 직역 주의 | 문서 검토 요청과 화면이 보이는지 확인하는 질문을 구별했다. |
| s15 | Please speak more slowly a little. | 직역 주의 | 속도를 낮추라는 부탁에서 a little과 more slowly의 어순을 짚었다. |
| s16 | I will confirm it and let you know. | 자연스러운 대안 | 확인 후 다시 연락하겠다는 약속과 기존 정보 확인의 뉘앙스를 구분했다. |
| s17 | Don't exaggerate too much. | 자연스러운 대안 | 사실을 과장하는 말에 대한 부탁을 살렸다. 별일 아니라는 진술은 요청과 달라 제외했다. |
| s18 | I'm too full. | 자연스러운 대안 | 더 먹으라는 권유를 거절하는 상황이므로 too full도 자연스럽다. |
| s19 | Is this a true story? | 직역 주의 | 사실 여부를 묻는 경우와 놀란 반응을 구분했다. |
| s20 | I was thinking other thoughts. | 직역 주의 | 과거진행형에 맞게 방금 전의 상황을 묘사했다. 기억이 나지 않는다는 뜻으로도 읽히는 blanked out을 바꿨다. |
| s21 | This is only us knowing. | 직역 주의 | 평서문을 비밀을 지키자는 부탁으로 수정했다. |
| s22 | Both are okay. | 자연스러운 대안 | 두 선택지를 제시한 맥락에서는 Both are okay도 적절하다. 다른 의미도 있는 I’m easy는 제외했다. |
| s23 | I'm moving now. | 직역 주의 | 목적지로 향하는 중이라는 의미를 살렸다. 도착 직전까지 뜻하는 almost there는 범위가 좁다. |
| s24 | It is really a long time no see. | 직역 주의 | Long time no see!가 그 자체로 쓰이는 인사임을 명시했다. |
| s25 | Is there other color? | 직역 주의 | 단수 가산 명사 color에 필요한 한정사를 안내했다. |
| s26 | Give me one iced Americano. | 직역 주의 | 주문에서 Give me가 말투에 따라 명령처럼 들릴 수 있어 정중한 방식을 제안했다. |
| s27 | Can I reserve at 7? | 직역 주의 | for seven이 일곱 명 예약으로도 들린다. 한국어·영어·키워드에 저녁 시간임을 명시했다. |
| s28 | Can you take my luggage? | 직역 주의 | 일시 보관과 운반을 구별했다. 가방을 받아 달라는 뜻으로도 쓰이는 take는 문맥 주의로 옮겼다. |
| s29 | My head hurts a little. | 자연스러운 대안 | 가벼운 두통과 극심한 두통을 구분했다. killing me를 추천 목록에서 뺐다. |
| s30 | It was really a lot of help. | 자연스러운 대안 | 도움을 많이 받았다는 뜻의 명사구 a lot of help도 인정했다. |
| s31 | Don't receive too much stress. | 직역 주의 | receive stress 직역을 피하고 동사와 감정 상태를 나타내는 형용사를 구별했다. |
| s32 | Sorry, work suddenly happened. | 직역 주의 | 갑자기 생긴 일이 반드시 직장 일은 아니다. 일반적인 사정과 직장 예시를 구분했다. |
| s33 | I have anger now. | 직역 주의 | upset이 나타내는 속상한 감정과 강한 분노를 구별했다. |
| s34 | That seems not a little. | 직역 주의 | 조심스러운 반대와 상당한 정도를 뜻하는 not a little을 구별했다. 직역은 추천 예시에서 뺐다. |
| s35 | Do we want to eat dinner? | 직역 주의 | 상대가 먹고 싶은지 묻는 제안과 함께 계획을 정하는 질문을 구분했다. |
| s36 | I am sorry because I am late. | 직역 주의 | 늦은 사실을 짧게 사과하는 대화와 그 이유를 설명하는 문장을 구별했다. |

### 해설 원문 대비

| ID | 수정 전 | 수정 후 |
|---|---|---|
| s01 | busy는 그냥 ‘바쁘다’지만, swamped는 일에 파묻혀 숨 쉴 틈이 없다는 느낌까지 담아요. 최근 상황이면 lately를 꼭 붙입니다. | swamped는 일이 밀려 정신없이 바쁜 느낌이에요. lately로 최근 상황임을 강조할 수 있고, 이미 요즘 이야기라면 생략해도 돼요. |
| s02 | have time도 틀린 말은 아니지만, 약속을 잡을 때 원어민은 free나 around를 훨씬 자주 써요. in this weekend가 아니라 this weekend입니다. | free는 일정이 빈 상태를 뜻해요. have time으로도 물을 수 있고, this weekend 앞에는 보통 전치사를 붙이지 않아요. |
| s03 | buy는 물건을 사는 느낌이라 밥값에는 어색해요. 계산은 It’s on me / Let me get this / It’s my treat로 말합니다. | 계산을 맡겠다고 할 때 on me나 my treat를 써요. buy를 쓰려면 Let me buy you lunch처럼 무엇을 사 줄지 말하면 좋아요. |
| s04 | process는 공장이나 시스템이 절차를 처리한다는 느낌이에요. 사람이 일을 맡을 때는 take care of나 handle을 씁니다. | 일을 맡겠다는 뜻은 take care of it으로 전해요. process는 신청서나 주문처럼 정해진 절차가 있는 대상에 잘 어울려요. |
| s05 | wait a little은 번역투예요. 입에 붙는 건 Hang on a sec / Give me a second입니다. 친한 사이일수록 짧게 말해요. | hang on a sec은 친한 사이에서 잠깐만 기다려 달라는 말이에요. a little은 기다리는 시간의 길이를 조금 더 강조해요. |
| s06 | get off work가 ‘퇴근하다’의 기본 표현이에요. finished work는 일을 끝냈다는 뜻이라 야근 중 잠깐 끝낸 느낌도 됩니다. | get off work는 근무를 마친 시점에 초점을 둬요. finish work도 퇴근하는 상황에 쓸 수 있어요. |
| s07 | 전화나 컴퓨터처럼 작은 물건은 turn this on처럼 목적어를 사이에 넣어요. turn on this라고 하면 어색하게 들립니다. | 여기서 this는 기기를 가리키는 대명사라 turn this on이 자연스러워요. 기기 이름을 붙이면 turn on this laptop처럼 쓸 수 있어요. |
| s08 | tired는 ‘피곤하다’의 기본형, beat는 말 그대로 녹초가 된 느낌이에요. stay in은 밖에 안 나가고 집에 있는다는 뜻입니다. | beat는 녹초가 된 상태라 a little tired보다 강해요. stay in은 외출하지 않고 집에 있는 거예요. gonna는 편한 대화에서 자주 들려요. |
| s09 | expensive는 사실을 딱 말하는 느낌이고, steep은 ‘가격이 세다’는 놀라움이 담겨요. pricey는 가볍게 ‘좀 비싸다’입니다. | 가격에 steep을 쓰면 생각보다 비싸다는 느낌이 나요. expensive를 써서 상대의 동의를 구해도 자연스러워요. |
| s10 | fun은 ‘재미있다’는 뜻이라 코미디에는 맞지만, 감동이나 완성도까지 좋았다면 good이 자연스러워요. | 영화 전체에 대한 평가는 good으로, 특히 즐거웠다는 점은 fun으로 전할 수 있어요. |
| s11 | delicious restaurant는 뜻은 통하지만 원어민은 good spots / good places to eat처럼 훨씬 가볍게 물어요. | 먹을 곳을 찾는 상황에서 good spots는 괜찮은 식당을 가리켜요. delicious는 주로 음식의 맛을 묘사해요. |
| s12 | first time 뒤에는 to do가 아니라 -ing가 와요. 일 자체가 처음이면 I’ve never done this before가 더 자연스럽습니다. | 직접 무언가를 처음 해 보는 상황에는 my first time doing this가 잘 맞아요. This is the first time I’ve done this처럼 절로도 말해요. |
| s13 | 메일이나 문자에서는 Sorry for the late reply가 정석이에요. get back to you는 ‘다시 연락하다’라는 뜻입니다. | Sorry for the late reply는 메일이나 메시지의 첫 문장으로 쓰기 좋아요. get back to you는 다시 연락한다는 뜻이에요. |
| s14 | see는 눈에 들어오는 것, take a look은 일부러 살펴봐 달라는 부탁이에요. once를 붙이지 않아도 ‘한번’의 뜻이 살아요. | 서류를 검토해 달라면 take a look at을 써요. Can you see this?는 화면이나 글자가 보이는지 묻는 상황에 더 잘 맞아요. |
| s15 | slow down은 말하는 속도를 늦춰 달라는 가장 흔한 표현이에요. more slowly와 a little을 겹쳐 쓰면 어색합니다. | 속도를 늦춰 달라고 할 때 slow down a bit이라고 해요. speak를 쓰면 a little more slowly처럼 정도를 more 앞에 놓아요. |
| s16 | confirm은 확정한다는 뉘앙스가 강해요. 아직 모르는 걸 확인할 때는 check, 다시 연락은 get back to you입니다. | check는 정보를 알아보겠다는 뜻이고, confirm은 이미 나온 내용이 맞는지 확인할 때 좋아요. get back to you는 확인한 뒤 다시 연락하겠다는 뜻이에요. |
| s17 | exaggerate는 ‘과장해서 말하다’는 사전적 표현이에요. 일상에서는 make a big deal out of it이 훨씬 자연스럽습니다. | make a big deal out of it은 일을 크게 받아들이거나 떠들썩하게 만든다는 뜻이에요. 사실을 부풀려 말하는 상황에는 exaggerate도 어울려요. |
| s18 | full도 맞지만 stuffed는 ‘배가 터질 듯 부르다’는 느낌까지 살아요. 격식 있는 자리에서는 I’m full이 더 무난합니다. | stuffed는 배가 꽉 찼다는 편한 말이에요. too full은 보통 더 먹기 어려운 상황을 가리켜요. |
| s19 | true story는 실제 사건 이야기라는 뜻이라 지금 상황에는 안 맞아요. 놀랐을 때는 Are you serious? / No way!가 바로 나옵니다. | 놀라서 상대가 진심인지 확인하는 말이에요. Is this a true story?는 이야기의 내용이 실제 사건인지 물을 때 잘 맞아요. |
| s20 | spacing out과 zoning out은 둘 다 ‘멍때리다’예요. 다른 생각을 했다고 직역하면 어색합니다. | space out은 잠깐 멍해져 집중을 놓치는 거예요. 다른 생각에 빠져 있었다면 My mind was somewhere else도 자연스러워요. |
| s21 | ‘우리끼리’는 between us로 굳어졌어요. keep이 없으면 문장이 되지 않습니다. Don’t tell anyone도 자연스러워요. | Keep this between us는 비밀을 지켜 달라는 부탁이에요. This stays between us라고 하면 단호하게 약속을 확인하는 느낌이 나요. |
| s22 | both are okay는 ‘둘 다 좋다’는 뜻이라 선택을 맡기는 느낌이 약해요. Either way works for me가 딱 ‘아무거나 괜찮아’입니다. | either way는 두 선택지 중 어느 쪽이든 괜찮다는 말이에요. 둘 다 가능하다는 뜻으로 Both are okay도 쓸 수 있어요. |
| s23 | moving은 이사를 가거나 몸을 움직인다는 뜻이에요. 오고 있다는 말은 I’m on my way 하나면 충분합니다. | on my way는 약속 장소로 가고 있다는 뜻이에요. moving만으로는 이동할 목적지가 분명하지 않고 이사로도 들릴 수 있어요. |
| s24 | long time no see는 실제 회화에서도 쓰지만, 가장 자연스러운 건 It’s been a while!입니다. | It’s been a while은 만난 지 시간이 꽤 흘렀다는 인사예요. Long time no see!도 오랜만에 만난 사이에서 쓸 수 있어요. |
| s25 | 색이나 사이즈를 물을 때는 Do you have this in ~? 틀을 통째로 외워 두면 바로 나옵니다. | in another color는 같은 제품을 다른 색으로 찾는다는 말이에요. 단수 color 앞에는 another나 a different를 쓸 수 있어요. |
| s26 | Give me는 명령처럼 들려요. 주문할 때는 Could I get / I’d like가 기본 공식입니다. | Could I get은 정중한 주문에 잘 맞아요. Give me로 바로 시작하면 말투에 따라 지시하는 느낌이 날 수 있어요. |
| s27 | 식당 예약은 book a table이 자연스러워요. 시간 앞에는 at이 아니라 for를 씁니다. | for seven만 말하면 7명인지 7시인지 모호할 수 있어요. 시간을 말할 때 p.m.이나 tonight을 덧붙이면 저녁 예약임이 분명해져요. |
| s28 | take my luggage는 가져간다는 뜻이 돼요. 잠깐 맡아 달라는 건 hold / keep / leave my bags입니다. | 가방을 잠시 보관해 달라고 할 때 hold나 keep을 써요. take는 가방을 받아 들거나 옮겨 달라는 뜻으로도 들릴 수 있어요. |
| s29 | My head hurts도 틀리지 않지만, 증상을 말할 때는 I have a headache가 병원에서 가장 자연스럽습니다. | a bit of a headache와 My head hurts a little은 모두 가벼운 두통에 쓸 수 있어요. My head is killing me는 훨씬 심한 통증을 뜻해요. |
| s30 | a lot of help는 직역투예요. 가볍게는 That helped / Thanks, 무게 있게는 I appreciate it을 씁니다. | That really helped는 구체적으로 도움이 됐다고 전하는 말이에요. 도움 자체를 강조할 때 a lot of help도 쓸 수 있어요. |
| s31 | 한국어 ‘스트레스 받다’를 receive로 옮기면 안 돼요. 영어에서는 stress가 동사로 바로 쓰입니다. | 여기서 stress는 걱정하거나 스트레스받는다는 뜻의 동사예요. 감정 상태를 말하려면 feel stressed라고 해도 좋아요. |
| s32 | 갑자기 일이 생겼다는 말은 something came up으로 굳어 있어요. 무엇인지 자세히 말하고 싶지 않을 때도 딱 좋습니다. | something came up은 예상 밖의 일이 생겼다는 말이에요. 개인 사정을 자세히 밝히지 않고도 약속을 바꾸는 이유를 전할 수 있어요. |
| s33 | anger는 명사라 ‘화’라는 감정 자체를 말해요. 내 상태를 말할 때는 I’m upset / I’m annoyed가 자연스럽습니다. | upset은 속상하거나 마음이 상한 상태예요. 짜증이 났다면 annoyed로 표현할 수 있어요. |
| s34 | ‘아닌 것 같다’를 부드럽게 말하는 공식이 I’m not sure about that이에요. 회의에서 반대할 때 가장 안전합니다. | not sure about that은 확신이 없거나 조심스럽게 반대할 때 써요. not a little은 ‘상당히’라는 뜻으로 쓰이기도 해서 이 상황의 ‘좀 아닌 것 같아’와 달라요. |
| s35 | Do we want는 같이 물을 때 어색해요. 상대에게 권할 때는 Do you want to ~, 캐주얼하게는 Wanna ~를 씁니다. | grab dinner는 편하게 저녁을 먹자는 말이에요. Do you want to …?는 상대에게 제안할 때, Do we want to …?는 함께 계획을 정할 때 쓸 수 있어요. |
| s36 | because로 이유를 붙이면 번역투예요. Sorry I am late / Sorry for being late 두 가지면 충분합니다. | 늦은 일 자체를 사과할 때 Sorry I’m late나 Sorry for being late가 간결해요. because는 이유를 풀어서 설명할 때 써요. |

### 상황, 번역, 대안과 목표 표현

분류 기준이 달라진 `lit`와 모든 문항에 추가한 주제·난이도 외의 세부 변경이다. 허용형에는 기존 대안에서 이동한 표현도 있다. 인식 표기 변형은 추천 목록에 중복 노출하지 않는다.

| ID | 대상 | 수정 전 | 수정 후 |
|---|---|---|---|
| s01 | 대안 | I've been slammed lately.<br>I've been really busy lately. | I've been slammed lately.<br>I've been really busy lately.<br>I'm very busy these days. |
| s01 | 추가 허용형 | 없음 | I've been swamped.<br>I've been swamped with work lately. |
| s02 | 대안 | Are you around this weekend?<br>Do you have any time this weekend? | Do you have time this weekend?<br>Do you have any time this weekend?<br>Are you around this weekend? |
| s02 | 추가 허용형 | 없음 | Are you free this weekend to meet up? |
| s03 | 핵심 표현 | treat | on me |
| s03 | 추가 허용형 | 없음 | It's on me. |
| s04 | 핵심 표현 | handle | take care of |
| s04 | 대안 | I'll handle it.<br>I'll take care of that. | I'll handle it.<br>Sure, I'll handle it. |
| s04 | 추가 허용형 | 없음 | I'll take care of it.<br>I'll take care of that. |
| s05 | 핵심 표현 | second | hang on |
| s05 | 대안 | Give me a second.<br>Just a moment. | Give me a second.<br>Just a moment.<br>Please wait a little. |
| s05 | 추가 허용형 | 없음 | Hang on a second. |
| s06 | 핵심 표현 | off work | get off work |
| s06 | 대안 | I just got out of work.<br>I just finished work. | I just got out of work.<br>I just finished work.<br>I finished work just now. |
| s06 | 추가 허용형 | 없음 | I've just got off work. |
| s07 | 대안 | How does this turn on?<br>Where do I turn this on? | How do I switch this on?<br>How does this turn on? |
| s08 | 추가 허용형 | 없음 | I'm beat, so I'm just going to stay in tonight. |
| s09 | 대안 | That's a bit pricey, isn't it?<br>That's kind of expensive. | That's a bit pricey, isn't it?<br>That's kind of expensive.<br>Isn't this a little expensive? |
| s09 | 추가 허용형 | 없음 | Isn't this a bit steep? |
| s10 | 대안 | That movie was so good.<br>I really liked that movie. | I really liked that movie.<br>That movie was really fun. |
| s10 | 추가 허용형 | 없음 | That movie was so good. |
| s11 | 상황 | 낯선 동네에서 길을 물을 때 | 점심 먹을 곳을 찾으며 현지인에게 물을 때 |
| s11 | 추가 허용형 | 없음 | Excuse me, do you know any good spots around here? |
| s12 | 대안 | It's my first time doing this.<br>I've never done this before. | I've never done this before.<br>This is the first time I've done this. |
| s12 | 추가 허용형 | 없음 | It's my first time doing this. |
| s13 | 대안 | Sorry I didn't get back to you sooner.<br>Sorry for replying so late. | Sorry I didn't get back to you sooner.<br>Sorry for replying so late.<br>Sorry, my reply was late. |
| s13 | 추가 허용형 | 없음 | I'm sorry for the late reply. |
| s14 | 핵심 표현 | look | take a look at |
| s14 | 추가 허용형 | 없음 | Could you take a look at this? |
| s15 | 대안 | Could you speak a little slower?<br>Can you slow down a little? | Could you speak a little slower?<br>Could you speak a little more slowly? |
| s15 | 추가 허용형 | 없음 | Can you slow down a little? |
| s16 | 핵심 표현 | check | get back to |
| s16 | 대안 | I'll check and get back to you.<br>Let me look into it and let you know. | Let me look into it and let you know.<br>I will confirm it and let you know. |
| s16 | 추가 허용형 | 없음 | I'll check and get back to you. |
| s17 | 대안 | Don't blow it out of proportion.<br>It's not a big deal. | Don't blow it out of proportion.<br>Don't exaggerate too much. |
| s18 | 대안 | I'm so full I can't eat another bite.<br>I couldn't eat another bite. | I'm so full I can't eat another bite.<br>I couldn't eat another bite.<br>I'm too full. |
| s20 | 한국어 | 나 지금 딴생각하고 있었어. | 나 방금 멍하니 있었어. |
| s20 | 대안 | I was zoned out.<br>I kind of blanked out. | I was zoned out.<br>My mind was somewhere else. |
| s21 | 한국어 | 이건 우리끼리만 아는 거야. | 이건 우리끼리만 알자. |
| s22 | 대안 | Either one is fine with me.<br>I'm easy. | Either one is fine with me.<br>Both are okay. |
| s23 | 한국어 | 나 지금 이동 중이야. | 나 지금 가는 중이야. |
| s23 | 대안 | I'm heading over now.<br>I'm almost there. | I'm heading over now.<br>I'm on my way there. |
| s24 | 추가 허용형 | 없음 | It has been a while! |
| s26 | 추가 허용형 | 없음 | Could I get an iced Americano? |
| s27 | 한국어 | 7시로 예약할 수 있을까요? | 저녁 7시로 예약할 수 있을까요? |
| s27 | 모범 답안 | Could I book a table for seven? | Could I book a table for seven p.m.? |
| s27 | 뜻풀이 | book a table · 자리를 예약하다<br>for seven · 7시로 | book a table · 자리를 예약하다<br>for seven p.m. · 저녁 7시로 |
| s27 | 대안 | Can I make a reservation for seven?<br>I’d like a table for seven, please. | Can I make a reservation for seven this evening?<br>Could I reserve a table for seven tonight? |
| s27 | 추가 허용형 | 없음 | Could I book a table for seven tonight? |
| s27 | 인식 표기 | 없음 | Could I book a table for 7 p.m.?<br>Could I book a table for 7 pm?<br>Could I book a table for seven pm? |
| s29 | 대안 | I’ve got a bit of a headache.<br>My head is killing me. | I’ve got a bit of a headache.<br>My head hurts a little. |
| s30 | 핵심 표현 | appreciate | helped |
| s30 | 대안 | I really appreciate it.<br>Thanks, that was a big help. | I really appreciate it.<br>Thanks, that was a big help.<br>It was really a lot of help. |
| s31 | 대안 | Don't beat yourself up over it.<br>Try not to worry too much. | Try not to worry too much.<br>Don't get too stressed about it. |
| s32 | 추가 허용형 | 없음 | Something came up.<br>I'm sorry, something came up. |
| s33 | 한국어 | 나 지금 좀 화가 났어. | 나 지금 좀 속상해. |
| s33 | 대안 | I'm kind of annoyed.<br>I'm pretty mad right now. | I'm a little hurt.<br>I'm feeling a little down about it. |
| s34 | 추가 허용형 | 없음 | I'm not so sure about that. |
| s35 | 추가 허용형 | 없음 | Do you want to grab some dinner? |
| s36 | 추가 허용형 | 없음 | I'm sorry I'm late. |

## 독립 문항 수와 추가 녹음 대본

문항별 회화 상황, 한국어 의도, 모범 답안, 대안과 해설을 대조했다. 이전 36개에 새로 작성한 64개를 더해 독립 문항은 100개다. 어휘·실전 표현으로부터 생성되는 문항은 이 집계에서 제외했다.

| 주제 | 1단계 | 2단계 | 3단계 | 합계 |
|---|---|---|---|---|
| 일상과 생활 | 12 | 3 | 2 | 17 |
| 회사와 업무 | 7 | 6 | 4 | 17 |
| 여행과 교통 | 5 | 8 | 4 | 17 |
| 사람과 관계 | 7 | 7 | 3 | 17 |
| 감정과 위로 | 4 | 8 | 5 | 17 |
| 헷갈리는 표현 | 4 | 8 | 3 | 15 |

s01~s26과 s28~s36은 기존 모범 대사를 그대로 사용한다. 이 35개는 `clipOf`가 가리키는 로컬 파일이 존재한다. s27은 대사를 바꿔 기존 음성을 연결하지 않는다. 아래 65개는 녹음 전까지 지원 기기의 영어 음성 합성을 사용한다. 녹음 연결은 대본 키와 실제 파일 유무를 확인했고 녹음을 귀로 전수 청취하지는 않았다.

| ID | 작업 | 주제와 단계 | 한국어 | 녹음할 대사 |
|---|---|---|---|---|
| s27 | 재녹음 | 여행과 교통 2 | 저녁 7시로 예약할 수 있을까요? | Could I book a table for seven p.m.? |
| s37 | 신규 | 일상과 생활 1 | 달걀이 두 개밖에 안 남았어. | We only have two eggs left. |
| s38 | 신규 | 일상과 생활 1 | 이거 담을 봉투 하나 주실래요? | Could I get a bag for this? |
| s39 | 신규 | 일상과 생활 1 | 세탁기 다 썼어? | Are you done with the washer? |
| s40 | 신규 | 일상과 생활 2 | 문 앞에 두셔도 돼요. | You can leave it by the door. |
| s41 | 신규 | 일상과 생활 2 | 커피 좀 더 따라 줄까? | Can I top up your coffee? |
| s42 | 신규 | 일상과 생활 2 | 이걸 새것으로 바꿀 수 있을까요? | Could I exchange this for a new one? |
| s43 | 신규 | 일상과 생활 3 | 집에 가는 길에 우편물 좀 가져와 줄래? | Could you pick up the mail on your way home? |
| s44 | 신규 | 일상과 생활 3 | 댁에도 전기가 나갔나요? | Did your power go out too? |
| s45 | 신규 | 회사와 업무 1 | 제 화면 보이세요? | Can you see my screen? |
| s46 | 신규 | 회사와 업무 1 | 마이크가 꺼져 있어요. | You're on mute. |
| s47 | 신규 | 회사와 업무 1 | 초안 보내 드렸어요. | I've sent you the draft. |
| s48 | 신규 | 회사와 업무 2 | 제가 회의록을 작성할게요. | I'll take the minutes. |
| s49 | 신규 | 회사와 업무 2 | 회의 내용 좀 알려 줄래요? | Could you fill me in on the meeting? |
| s50 | 신규 | 회사와 업무 2 | 금요일까지 시간이 더 필요해요. | I need until Friday to finish this. |
| s51 | 신규 | 회사와 업무 2 | 그동안 제가 대신 맡아도 돼요. | I can cover for you in the meantime. |
| s52 | 신규 | 회사와 업무 3 | 그건 따로 논의할까요? | Could we take that offline? |
| s53 | 신규 | 회사와 업무 3 | 작은 문제가 하나 생겼어요. | We've hit a snag. |
| s54 | 신규 | 회사와 업무 3 | 먼저 팀장님 승인을 받아야 해요. | I need my manager's sign-off first. |
| s55 | 신규 | 여행과 교통 1 | 택시 승강장이 어디예요? | Where is the taxi stand? |
| s56 | 신규 | 여행과 교통 1 | 이 버스 공항에 가나요? | Does this bus go to the airport? |
| s57 | 신규 | 여행과 교통 1 | 예약은 제 이름으로 했어요. | The reservation is under my name. |
| s58 | 신규 | 여행과 교통 1 | 객실 요금에 아침 식사도 포함되나요? | Does breakfast come with the room? |
| s59 | 신규 | 여행과 교통 2 | 통로 쪽 좌석으로 바꿀 수 있나요? | Could I switch to an aisle seat? |
| s60 | 신규 | 여행과 교통 2 | 셔틀은 얼마나 자주 다니나요? | How often does the shuttle run? |
| s61 | 신규 | 여행과 교통 2 | 기름을 가득 채워 왔어요. | I filled up the tank. |
| s62 | 신규 | 여행과 교통 2 | 비행기가 두 시간이나 지연됐어요. | My flight has been delayed by two hours. |
| s63 | 신규 | 여행과 교통 2 | 제가 반대 방향으로 가고 있나요? | Am I going the wrong way? |
| s64 | 신규 | 여행과 교통 3 | 숙박을 하루 더 연장하고 싶어요. | I'd like to extend my stay by one night. |
| s65 | 신규 | 여행과 교통 3 | 경유지에서 짐을 다시 찾아야 하나요? | Do I have to collect my bags during the layover? |
| s66 | 신규 | 여행과 교통 3 | 견과류와 닿았을 가능성이 있나요? | Could this have come into contact with nuts? |
| s67 | 신규 | 여행과 교통 3 | 다음 항공편 대기 명단에 올려 주실 수 있나요? | Could you put me on standby for the next flight? |
| s68 | 신규 | 사람과 관계 1 | 불러 줘서 고마워! | Thanks for inviting me! |
| s69 | 신규 | 사람과 관계 1 | 집에 도착하면 문자해. | Text me when you get home. |
| s70 | 신규 | 사람과 관계 1 | 부모님께 안부 전해 줘. | Say hi to your parents for me. |
| s71 | 신규 | 사람과 관계 1 | 케이크 마음껏 먹어. | Help yourself to some cake. |
| s72 | 신규 | 사람과 관계 2 | 그 얘긴 나중에 해도 될까? | Can we talk about it later? |
| s73 | 신규 | 사람과 관계 2 | 우리 계속 연락하고 지내자. | Let's stay in touch. |
| s74 | 신규 | 사람과 관계 2 | 남동생도 데려가도 돼? | Can I bring my younger brother along? |
| s75 | 신규 | 사람과 관계 2 | 우리 어떻게 처음 만났는지 기억나? | Do you remember how we met? |
| s76 | 신규 | 사람과 관계 2 | 나한테 사과할 필요 없어. | You don't owe me an apology. |
| s77 | 신규 | 사람과 관계 3 | 널 바람맞힐 생각은 없었어. | I didn't mean to stand you up. |
| s78 | 신규 | 사람과 관계 3 | 그 말은 마음에 담아 두지 마. | Don't take it to heart. |
| s79 | 신규 | 사람과 관계 3 | 우리 사이에 앙금은 없지? | No hard feelings, right? |
| s80 | 신규 | 감정과 위로 1 | 빨리 내일이 왔으면 좋겠어! | I can't wait for tomorrow! |
| s81 | 신규 | 감정과 위로 1 | 벌써 네가 보고 싶어. | I miss you already. |
| s82 | 신규 | 감정과 위로 1 | 소름이 돋았어! | I got goosebumps! |
| s83 | 신규 | 감정과 위로 2 | 긴장돼서 배가 살살 떨려. | I've got butterflies in my stomach. |
| s84 | 신규 | 감정과 위로 2 | 이렇게까지 안 해도 됐는데! | You shouldn't have! |
| s85 | 신규 | 감정과 위로 2 | 얼마나 실망했을지 알 것 같아. | I can imagine how disappointed you are. |
| s86 | 신규 | 감정과 위로 2 | 아직 마음을 못 정했어. | I haven't made up my mind yet. |
| s87 | 신규 | 감정과 위로 3 | 말하고 나니 마음이 한결 가벼워. | That's a weight off my shoulders. |
| s88 | 신규 | 감정과 위로 3 | 그 제안에 좀 당황했어. | The offer caught me off guard. |
| s89 | 신규 | 감정과 위로 3 | 두 제안 사이에서 갈등 중이야. | I'm torn between the two offers. |
| s90 | 신규 | 감정과 위로 3 | 네가 그렇게 말해 주니 정말 힘이 돼. | It means a lot to hear you say that. |
| s91 | 신규 | 헷갈리는 표현 1 | 안경을 집에 두고 왔어. | I left my glasses at home. |
| s92 | 신규 | 헷갈리는 표현 1 | 머리 잘랐어. | I got a haircut. |
| s93 | 신규 | 헷갈리는 표현 1 | 질문 하나 해도 될까요? | May I ask a question? |
| s94 | 신규 | 헷갈리는 표현 2 | 한 시간 뒤에 사촌을 만나기로 했어. | I'm meeting my cousin in an hour. |
| s95 | 신규 | 헷갈리는 표현 2 | 이거 네 거 맞아? | Does this belong to you? |
| s96 | 신규 | 헷갈리는 표현 2 | 영화 하나 추천해 줄래? | Can you recommend a movie to me? |
| s97 | 신규 | 헷갈리는 표현 2 | 회의는 벌써 끝났어요. | The meeting is already over. |
| s98 | 신규 | 헷갈리는 표현 3 | 예전에는 걸어서 출근했어요. | I used to walk to work. |
| s99 | 신규 | 헷갈리는 표현 3 | 기차를 놓칠까 봐 걱정돼요. | I'm worried I might miss the train. |
| s100 | 신규 | 헷갈리는 표현 3 | 그날은 선약이 있어. | I already have plans that day. |

## 연결 문항의 범위

v4에서는 충전기를 빌리는 사람과 빌려 주는 사람을 뒤바꾼 답을 구별하고 v17의 Dr.와 Doctor 표기를 함께 허용한다. e15의 play it by ear와 e16의 take a rain check에 추가 대화 상황, 허용형과 빠뜨리기 쉬운 부분을 넣었다.

기존 어휘에서 다의어나 활용 맥락에 맞게 별도로 두었던 7개 말하기 문장을 유지했다. v45에는 개인과 시간 중 무엇을 주어로 말하는지에 대한 설명, 현재완료형, 두 가지 자연스러운 대안과 누락별 입력을 추가했다. `s16`·`s23`·`s32`·`s13`의 옛 연결도 유지했다.

| 원본 ID | 연결 대사 | 연습 맥락 |
|---|---|---|
| v39 | My boss was furious about the mistake. | 사람의 격한 분노 |
| v45 | We ran out of time. | 상황을 우유에서 발표 시간으로 확장 |
| v51 | I took a nap on the train. | take a nap 묶음 |
| v81 | She brought up the budget at lunch. | 주제 꺼내기 |
| v94 | Our flight takes off at noon. | 비행기의 이륙 |
| v104 | Our train was delayed by an hour. | 열차 지연 |
| v122 | Does that include the tip? | 명사 팁 |

### 연결 문항에서 새로 녹음할 대사

독립 문항과 별개로 어휘·실전 표현의 실제 연결 대사를 음성 사전과 대조했다. 같은 문장의 녹음이 있으면 파일을 재사용한다. 아래는 음성 합성으로 제공하는 연결 대사다.

| 원본 ID | 말하기 ID | 대사 |
|---|---|---|
| v2 | s_v2_alt | Our customers asked for more vegetarian options. |
| v3 | s_v3_alt | Wash this sweater by hand. The fabric is delicate. |
| v12 | s_v12_alt | This new train line makes my commute more convenient. |
| v17 | s_v17_alt | Is Dr. Kim available this afternoon? |
| v37 | s_v37_alt | We still maintain a close friendship despite the distance. |
| v39 | s_v39_alt | My boss was furious about the mistake. |
| v43 | s_v43_alt | Is this a permanent job? |
| v45 | s_run_out_01 | We ran out of time. |
| v47 | s_v47_alt | Let's catch up while you're in town. |
| v51 | s_v51_alt | I took a nap on the train. |
| v59 | s_v59_alt | It turned out we had the wrong address. |
| v64 | s_v64_alt | By the way, the meeting was moved to three. |
| v75 | s_v75_alt | Who took over your old role? |
| v81 | s_v81_alt | She brought up the budget at lunch. |
| v82 | s_v82_alt | The police narrowed down the list of suspects. |
| v86 | s_v86_alt | He filled in for the manager during her vacation. |
| v94 | s_v94_alt | Our flight takes off at noon. |
| v104 | s_v104_alt | Our train was delayed by an hour. |
| v112 | s_v112_alt | Can you check my change? |
| v113 | s_v113_alt | We found a hotel with a vacancy near the station. |
| v115 | s_v115_alt | The walking tour combines sightseeing with a history lesson. |
| v119 | s_v119_alt | Is this bag small enough to take as a carry-on? |
| v122 | s_v122_alt | Does that include the tip? |
| v126 | s_v126_alt | We paid a substantial deposit on the apartment. |
| v131 | s_v131_alt | The report offers compelling evidence. |
| v132 | s_v132_alt | It seems feasible within our budget. |
| v133 | s_v133_alt | This belief is still prevalent among older adults. |
| v137 | s_v137_alt | Some risk is inherent in investing. |
| v138 | s_v138_alt | She landed a lucrative contract. |
| v139 | s_v139_alt | The plans showed meticulous attention to detail. |
| v141 | s_v141_alt | You have to be persistent to get an answer. |
| v143 | s_v143_alt | Our community proved resilient after the storm. |
| v148 | s_v148_alt | The treatment had no adverse effects. |
| v149 | s_v149_alt | Her notes don’t form a coherent plan yet. |
| v150 | s_v150_alt | The threat was implicit in his tone. |
| v153 | s_v153_alt | The company came under public scrutiny. |
| v154 | s_v154_alt | We planted trees to offset our carbon emissions. |
| v155 | s_v155_alt | Is the new product commercially viable? |
| v156 | s_v156_alt | Can you bring in the laundry? |
| v157 | s_v157_alt | Who'll put the groceries away? |
| v158 | s_v158_alt | My charger is too hot. |
| v159 | s_v159_alt | There's a leak under the sink. |
| v160 | s_v160_alt | Could I have another blanket? |
| v161 | s_v161_alt | Please turn off the faucet. |
| v162 | s_v162_alt | I found it in the trash. |
| v163 | s_v163_alt | Where are the scissors? |
| v164 | s_v164_alt | Should I heat up the leftovers? |
| v165 | s_v165_alt | We need more laundry detergent. |
| v166 | s_v166_alt | My ring went down the drain. |
| v167 | s_v167_alt | This outlet doesn't work. |
| v168 | s_v168_alt | I'll put the kettle on. |
| v169 | s_v169_alt | Did you spill water on my shirt? |
| v170 | s_v170_alt | I'm out running errands. |
| v171 | s_v171_alt | Can I rinse the cup first? |
| v172 | s_v172_alt | Fold the paper in half. |
| v173 | s_v173_alt | Can I unplug the router now? |
| v174 | s_v174_alt | Please excuse the clutter. |
| v175 | s_v175_alt | How long will this take to thaw? |
| v176 | s_v176_alt | Is this jar airtight? |
| v177 | s_v177_alt | That cheese is highly perishable. |
| v178 | s_v178_alt | It smells like mildew in here. |
| v179 | s_v179_alt | This material is very durable. |
| v180 | s_v180_alt | My passport expires soon. |
| v181 | s_v181_alt | Which platform do we need? |
| v182 | s_v182_alt | My ticket is on my phone. |
| v183 | s_v183_alt | Could you show me on the map? |
| v184 | s_v184_alt | My towel is still wet. |
| v185 | s_v185_alt | Where's the entrance? |
| v186 | s_v186_alt | Where's the emergency exit? |
| v187 | s_v187_alt | What's on the menu? |
| v188 | s_v188_alt | I caught the last shuttle. |
| v189 | s_v189_alt | The fare went up again. |
| v190 | s_v190_alt | We drove past the roundabout. |
| v191 | s_v191_alt | Let's transfer to the Red Line here. |
| v192 | s_v192_alt | Where do I pay the toll? |
| v193 | s_v193_alt | I returned the rental car. |
| v194 | s_v194_alt | I'm waiting at customs. |
| v195 | s_v195_alt | Pick just one souvenir. |
| v196 | s_v196_alt | Let's ask someone for directions. |
| v197 | s_v197_alt | Could you lend me a plug adapter? |
| v198 | s_v198_alt | How long is the detour? |
| v199 | s_v199_alt | The train ride was really scenic. |
| v200 | s_v200_alt | What else is on the itinerary? |
| v201 | s_v201_alt | I still need to find accommodation. |
| v202 | s_v202_alt | Is breakfast complimentary? |
| v203 | s_v203_alt | How much is the surcharge? |
| v204 | s_v204_alt | Is this entrance wheelchair accessible? |
| v205 | s_v205_alt | I'm on the night shift today. |
| v206 | s_v206_alt | What's my next task? |
| v207 | s_v207_alt | The file is too big. |
| v208 | s_v208_alt | The client called again. |
| v209 | s_v209_alt | What's the starting salary? |
| v210 | s_v210_alt | The meeting ended early. |
| v211 | s_v211_alt | We need more training. |
| v212 | s_v212_alt | Where do I sign the form? |
| v213 | s_v213_alt | This is still a draft. |
| v214 | s_v214_alt | What's on the agenda today? |
| v215 | s_v215_alt | There's an error on the invoice. |
| v216 | s_v216_alt | The quote is higher than I expected. |
| v217 | s_v217_alt | Thanks for the feedback. |
| v218 | s_v218_alt | I'll confirm tomorrow. |
| v219 | s_v219_alt | I'll revise the introduction. |
| v220 | s_v220_alt | When do we launch the campaign? |
| v221 | s_v221_alt | Which task takes priority? |
| v222 | s_v222_alt | Did you approve the budget? |
| v223 | s_v223_alt | It was an unexpected expense. |
| v224 | s_v224_alt | I need to delegate more. |
| v225 | s_v225_alt | Let me clarify one thing. |
| v226 | s_v226_alt | How can we streamline ordering? |
| v227 | s_v227_alt | We set up a contingency fund. |
| v228 | s_v228_alt | Why is turnover so high? |
| v229 | s_v229_alt | My neighbor took in my package. |
| v230 | s_v230_alt | That's my cousin. |
| v231 | s_v231_alt | My roommate moved out. |
| v232 | s_v232_alt | Can I invite Sujin too? |
| v233 | s_v233_alt | That's a promise. |
| v234 | s_v234_alt | Our first guest is here. |
| v235 | s_v235_alt | I trust your judgment. |
| v236 | s_v236_alt | It's our little secret. |
| v237 | s_v237_alt | You don't need to apologize. |
| v238 | s_v238_alt | Should I introduce you two? |
| v239 | s_v239_alt | It's hard to forgive myself. |
| v240 | s_v240_alt | How can I support you? |
| v241 | s_v241_alt | Please respect my privacy. |
| v242 | s_v242_alt | I took your advice. |
| v243 | s_v243_alt | I did it as a favor. |
| v244 | s_v244_alt | To be honest, I'm not sure. |
| v245 | s_v245_alt | You can rely on me. |
| v246 | s_v246_alt | Did I misunderstand something? |
| v247 | s_v247_alt | That's a good compromise. |
| v248 | s_v248_alt | I need to set a clear boundary. |
| v249 | s_v249_alt | That was so thoughtful of you. |
| v250 | s_v250_alt | Who do you confide in? |
| v251 | s_v251_alt | We have a mutual acquaintance. |
| v252 | s_v252_alt | I could use some empathy right now. |
| v253 | s_v253_alt | I'm proud of my work. |
| v254 | s_v254_alt | I get lonely on weekends. |
| v255 | s_v255_alt | Are you bored already? |
| v256 | s_v256_alt | I'm too excited to sleep. |
| v257 | s_v257_alt | I was shy as a child. |
| v258 | s_v258_alt | You look worried. |
| v259 | s_v259_alt | I feel calm now. |
| v260 | s_v260_alt | I was just curious. |
| v261 | s_v261_alt | I'm relieved it's over. |
| v262 | s_v262_alt | I'm too embarrassed to ask. |
| v263 | s_v263_alt | I'm not jealous. |
| v264 | s_v264_alt | Waiting makes me anxious. |
| v265 | s_v265_alt | I feel more confident today. |
| v266 | s_v266_alt | I'm frustrated with myself. |
| v267 | s_v267_alt | Don't feel so guilty. |
| v268 | s_v268_alt | That was a bit awkward. |
| v269 | s_v269_alt | I feel a little overwhelmed right now. |
| v270 | s_v270_alt | Do you ever get homesick? |
| v271 | s_v271_alt | The silence made me uneasy. |
| v272 | s_v272_alt | I'm nostalgic for my school days. |
| v273 | s_v273_alt | Do you still feel resentful? |
| v274 | s_v274_alt | Why do you look so apprehensive? |
| v275 | s_v275_alt | I'm content to stay home. |
| v276 | s_v276_alt | Why am I so irritable today? |
| v277 | s_v277_alt | I'll lend you mine. |
| v278 | s_v278_alt | I teach math. |
| v279 | s_v279_alt | Do you wear glasses? |
| v280 | s_v280_alt | The storm won't last long. |
| v281 | s_v281_alt | There's another way. |
| v282 | s_v282_alt | We're almost there. |
| v283 | s_v283_alt | Let's go somewhere quiet. |
| v284 | s_v284_alt | It's quite cold outside. |
| v285 | s_v285_alt | I've actually eaten already. |
| v286 | s_v286_alt | It's especially busy today. |
| v287 | s_v287_alt | They attend the same school. |
| v288 | s_v288_alt | Let's discuss your plans. |
| v289 | s_v289_alt | Could you remind me of your name? |
| v290 | s_v290_alt | I didn't expect this. |
| v291 | s_v291_alt | Do you accept cash here? |
| v292 | s_v292_alt | Everyone knew except me. |
| v293 | s_v293_alt | How does that affect us? |
| v294 | s_v294_alt | It had no effect. |
| v295 | s_v295_alt | My skin is very sensitive. |
| v296 | s_v296_alt | That's the most sensible plan. |
| v297 | s_v297_alt | What's the economic outlook? |
| v298 | s_v298_alt | This car is economical to run. |
| v299 | s_v299_alt | The two colors complement each other. |
| v300 | s_v300_alt | I'll take that as a compliment. |
| e8 | s_e8_alt | My son woke up with a sore throat. |
| e9 | s_e9_alt | Can we check in early? |
| e15 | s_e15_alt | If it rains, let’s play it by ear. |
| e16 | s_e16_alt | Can I take a rain check on dinner? |
| e17 | s_e17_alt | Lunch is on me today. |
| e18 | s_e18_alt | Are you done with the printer? |
| e19 | s_e19_alt | Give me a second to find the file. |
| e20 | s_e20_alt | I’ll run some errands before work. |
| e21 | s_e21_alt | The train is running ten minutes late. |
| e22 | s_e22_alt | I’ve never skated, but I’ll give it a shot. |
| e23 | s_e23_alt | A good host knows how to read the room. |
| e24 | s_e24_alt | We need to change trains twice. |
| e25 | s_e25_alt | Sorry, both seats are taken. |
| e26 | s_e26_alt | I’ll meet you at baggage claim. |
| e27 | s_e27_alt | Are snacks available on board? |
| e28 | s_e28_alt | I’ll drop you off at the hotel. |
| e29 | s_e29_alt | They don’t take walk-ins on weekends. |
| e30 | s_e30_alt | There’s no extra charge for delivery. |
| e31 | s_e31_alt | We had to switch rooms because of the noise. |
| e32 | s_e32_alt | Please hold on to your receipt. |
| e33 | s_e33_alt | I won’t be able to make it to lunch. |
| e34 | s_e34_alt | The link expired. Can you send it again? |
| e35 | s_e35_alt | Can I get back to you tomorrow? |
| e36 | s_e36_alt | I’ll keep you posted on the repairs. |
| e38 | s_e38_alt | Friday is a bit of a stretch for us. |
| e39 | s_e39_alt | Could we go over the numbers together? |
| e40 | s_e40_alt | Can you weigh in on the design? |
| e41 | s_e41_alt | Can we wrap up by five? |
| e42 | s_e42_alt | The ball is in your court now. |
| e43 | s_e43_alt | How have you been since the move? |
| e44 | s_e44_alt | I need a hand with these boxes. |
| e45 | s_e45_alt | I sometimes feel left out at work. |
| e46 | s_e46_alt | I didn’t mean to interrupt. |
| e47 | s_e47_alt | What a relief to hear you’re safe! |
| e48 | s_e48_alt | It felt good to get that off my chest. |
| e49 | s_e49_alt | I’ve been too hard on myself lately. |
| e50 | s_e50_alt | I know I can count on you. |
| e51 | s_e51_alt | No, please, after you. |
| e52 | s_e52_alt | Would Friday work for you? |
| e53 | s_e53_alt | I have no idea where he went. |
| e54 | s_e54_alt | I always mix up those two stations. |
| e55 | s_e55_alt | I’m leaning toward staying home. |
| e56 | s_e56_alt | Your explanation makes sense. |
| e57 | s_e57_alt | Don’t get me wrong. I love the idea. |
| e58 | s_e58_alt | If I heard you right, we’re leaving at six. |
| e59 | s_e59_alt | I think we’re onto something here. |
| e60 | s_e60_alt | Camping isn’t really my thing. |

## 검증 방법과 한계

- `node --test tests/speech.test.cjs`에서 문장 판정, 기존 ID, 자기 평가, 다음 날 우선순위, 열람 및 반복 보상, 인식 거부·재시도·중단과 저장 내용을 검사한다.
- 별도 로컬 서버에서 Chromium으로 s02의 수정 전 노출과 수정 후 답안 공개 화면을 비교했다. 320px 라이트·다크와 390px 라이트로 독립 100개와 연결 360개 모두 문제와 답안 화면을 열어 한국어 발문, 답안 노출 여부, 누락 값과 가로 넘침을 검사했다.
- 실제 마이크와 사람의 발음을 사용하지 않았다. 음성 인식 이벤트를 흉내 내어 마이크 접근 거부, 문장 인식과 미인식 경로를 확인했다. 새로운 표현의 어법을 일반화하거나 인식 엔진의 정확도를 보장하지 않는다.
