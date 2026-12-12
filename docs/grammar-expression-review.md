# 문법과 실전 표현 검수 기록

기준 커밋은 `421b084`이다. 문법 100개와 실전 표현 14개의 기존 ID를 유지했다. 문법 50개와 표현 46개를 추가해 각각 150개, 60개로 늘렸다. 같은 표현의 빈칸 문제와 문장 조립 문제는 학습 항목 하나에 속한다. 각각의 예문과 연결된 말하기도 개수에서 제외했다.

## 검수 기준과 확인 범위

- 기존 모범 문장, 우리말 뜻, 시제, 문장에 맞는 자연스러운 어순, 허용할 답변, 타일과 보충 설명을 대조했다. 예컨대 g57에서 직접 비교하는 둘 사이의 차이를 의견 차이로 한정할 근거가 없어 번역을 고쳤다. e9에서 예약 이름은 영문에 있는 성만 남겼다.
- 문법은 응답에 따라 같은 의미의 어순을 수용하거나 연습하려는 문법과의 차이를 안내한다. 예를 들어 g3의 미국식 단순과거와 g22의 진행형 미래는 재시도 대상으로 뒀다. 표현 퀴즈에서는 e2의 bill과 e22의 give it a try 등을 정답으로 인정한다. 목록에 없는 자유 응답의 의미까지 자동 판정하지는 않는다.
- 구어체, 미국식·영국식 차이, 상황에 따른 공손함은 대표적인 쓰임을 설명했다. 특히 e1–e14의 특정 국적 화자에 대한 일반화를 걷어냈다. 발음 표기는 미국식 예시다. 외부 원어민 감수와 녹음 전수 청취는 하지 않았다.
- `node tests/validate-content.cjs --baseline /tmp/v21-before`로 데이터와 문장 조립 가능 여부를 검사했다. `node --test tests/grading.test.cjs`의 채점 테스트 8개도 통과했다.
- 로컬 Chromium의 320px, 390px 화면에서 표현 카드 60개, 문법 150문제, 표현 120문제를 순회했다. 모범 답안과 허용 답안 468개를 채점 함수에 넣었고, 문항별 한 답씩 실제 학습 화면에 제출했다. 한국어 문장과 해설의 팁, 모범 문장 듣기 버튼, 가로 넘침, 선택한 날짜의 노출을 확인했다. 모든 표현 완료 후 60일 동안 서로 다른 60개 표현이 나왔다.
- 새로 만든 문법은 시제와 조동사, 전치사와 접속사, 어순과 구문, 자주 헷갈리는 문법으로 구성했다. 실전 표현은 생활과 관계 23개, 여행 13개, 업무 15개, 뉘앙스 9개로 구성했다. 예를 들어 e6은 갑자기 일이 생겼을 때, e15는 상황을 봐 가며 결정할 때, e16은 초대를 다음으로 미룰 때 쓰는 표현이다.

## 기존 녹음과 달라진 대사

다음 아홉 문장은 재녹음 대상이다. 예전 녹음은 다른 문장에서 사용할 수 있으므로 보존한다. 현재 문구로 음원을 조회하며 일치하는 녹음이 없으면 기기 음성 합성을 시도한다. 지원하지 않는 기기에서는 안내를 표시한다. 신규 문장과 허용 답안의 전체 대사 목록은 검증 도구의 `--audio-list` 옵션으로 CSV로 추출할 수 있다.

| ID | 구분 | 이전 녹음 | 새 대사 | 이전 파일 |
| --- | --- | --- | --- | --- |
| g83 | 문법 조립 1 | You should see a doctor. | You should take a break. | clips/s_1c45840f5761eb97.mp3 |
| g84 | 문법 조립 1 | Do you know where she lives? | Do you know when the museum opens? | clips/s_68ad66f5ee9829bf.mp3 |
| g85 | 문법 조립 1 | The bridge was built in 2005. | My bag was found at the airport. | clips/s_61763cf5171f8964.mp3 |
| g86 | 문법 조립 1 | I have lived here for three years. | We have known each other for ten years. | clips/s_b17157ef5f588514.mp3 |
| g87 | 문법 조립 1 | Although it rained, we went out. | Although it was expensive, the hotel was fully booked. | clips/s_e35bd51c1f6e1a08.mp3 |
| g92 | 문법 조립 1 | I spend my weekend reading. | I spend my weekends reading. | clips/s_4b028f8883fd0f50.mp3 |
| g95 | 문법 조립 1 | He is too tired to walk. | My phone is too big to fit in my pocket. | clips/s_6f3085f9d868a857.mp3 |
| e8 | 예문 | I’ve had a headache since this morning. | My son woke up with a sore throat. | clips/s_d71fcd83231c8c59.mp3 |
| e9 | 예문 | I’d like to check out at eleven. | Can we check in early? | clips/s_c336b2410b39326a.mp3 |

## 기존 문법 문항

수정 전후에서 달라진 부분만 표시했다. 타일 배열과 답안은 대소문자·문장부호를 정리하여 비교한다. 예전 팁은 `data/vocabulary.js`의 `TIPS`에서 가져왔다. 이번에는 각 문항의 `tip`으로 옮겼다. ‘추가 허용’ 행에는 기존 답안을 유지하면서 새로 인정하는 어순만 실었다.

| ID | 변경 항목 | 수정 전 | 수정 후 | 이유 |
| --- | --- | --- | --- | --- |
| g1 | 보충 설명 | will 뒤에는 인칭과 수에 상관없이 동사원형이 와요. rains는 쓸 수 없어요. · 시간 표현은 문장 끝에 두는 게 자연스러워요. 강조할 때만 쉼표와 함께 앞으로 보내요. · 부정문은 will not (won’t), 의문문은 Will + 주어 + 동사원형? | will 뒤에는 동사원형 rain이 와요. · 시간 표현을 먼저 두면 언제 일어날 일인지 먼저 알려 줄 수 있어요. · 의문문은 Will it rain next Sunday?예요. | 문맥에 맞춰 문법의 적용 범위와 예시를 구체화한다. |
| g1 | 실전 팁 | 실제 회화에선 will보다 “It's going to rain”을 더 많이 써요. will은 예측·약속의 느낌이 강해요. | 일기예보에서 It’ll rain처럼 줄이면 it과 will이 한 덩어리로 들려요. | 문항과 직접 관련된 쓰임을 설명한다. |
| g2 | 추가 허용 | 미인정 | tomorrow he will arrive in seoul | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g2 | 실전 팁 | 도착을 말할 땐 “I'll be there”가 가장 흔해요. arrive는 격식 있는 느낌이에요. | 공항을 말한다면 arrive at the airport를 써 보세요. | 문항과 직접 관련된 쓰임을 설명한다. |
| g3 | 추가 허용 | 미인정 | i haven’t yet finished the book | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g3 | 해설 | “아직 ~하지 않았다”는 현재완료 have/has not + 과거분사 + yet으로 말해요. 과거의 한 시점을 가리키는 didn’t는 yet과 함께 쓰지 않습니다. | 지금까지도 다 읽지 못했다는 뜻으로 현재완료를 연습해요. 미국식 구어에서는 단순과거와 yet을 함께 쓰기도 해요. | 현재완료와 미국식 단순과거를 구분한다. |
| g3 | 다른 표현 | 없음 | “I didn’t finish the book yet” 미국식 대화에서 들을 수 있는 표현이에요. 이번에는 지금까지 이어지는 상태를 현재완료로 말해 보세요. | 의미가 통하는 다른 표현은 목표와의 차이를 안내하고 재시도한다. |
| g3 | 보충 설명 | have/has not + 과거분사 + yet으로 “아직 ~하지 않았다”를 말해요. · yet은 보통 문장 끝에 붙여요. · didn’t는 과거의 한 시점을 말할 때 쓰고, yet과는 어울리지 않아요. | have not + 과거분사로 현재와 이어지는 일을 말해요. · yet은 문장 끝이나 haven’t와 finished 사이에 올 수 있어요. · finish의 과거분사는 finished예요. | 현재완료와 미국식 단순과거를 구분한다. |
| g3 | 실전 팁 | yet은 부정문·의문문 끝에 붙어요. 회화에선 “not yet”만으로도 충분해요. | 다 읽었냐는 질문에는 Not yet.이라고 짧게 답할 수 있어요. | 문항과 직접 관련된 쓰임을 설명한다. |
| g4 | 추가 허용 | 미인정 | she can play piano | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g4 | 해설 | can 뒤에는 항상 동사원형이 와요. 악기를 연주한다는 뜻일 때는 악기 앞에 정관사 the를 붙입니다. | can으로 연주할 수 있는 능력을 나타내요. can 뒤에는 동사원형 play를 씁니다. | 악기 앞 관사 사용의 차이를 반영한다. |
| g4 | 다른 표현 | 없음 | “She can play a piano” 특정 피아노 한 대를 가리키는 문맥에서는 가능해요. 여기서는 악기를 다룰 줄 안다는 뜻으로 play the piano 또는 play piano를 써 보세요. | 의미가 통하는 다른 표현은 목표와의 차이를 안내하고 재시도한다. |
| g4 | 보충 설명 | 조동사 뒤에는 동사원형이 와요. plays는 쓸 수 없어요. · 악기 앞에는 the를 붙여요. play the piano · 능력·가능을 말할 때 can을 써요. | play the piano와 play piano 모두 연주할 줄 안다는 의미로 쓰여요. · play a piano는 피아노 한 대를 가리킬 때 쓸 수 있어요. | 악기 앞 관사 사용의 차이를 반영한다. |
| g4 | 실전 팁 | can은 능력·허락 모두 돼요. 정중하게 부탁할 땐 “Could you~?”가 더 부드러워요. | 악기와 달리 축구는 play soccer처럼 주로 관사 없이 말해요. | 문항과 직접 관련된 쓰임을 설명한다. |
| g5 | 해설 | 조건을 나타내는 if절에서는 미래의 일이라도 현재형을 쓴다. will은 주절에 한 번만 넣습니다. | 날씨를 조건으로 앞으로의 계획을 말할 때 if절은 현재형 rains, 결과를 말하는 절은 will stay로 써요. | 조건절과 간접의문문에서 if의 쓰임을 구분한다. |
| g5 | 보충 설명 | if절에서는 미래라도 현재형을 써요. if it will rain은 틀려요. · will은 주절에 한 번만 써요. · if절이 앞에 오면 쉼표로 끊어 줘요. | if절이 먼저 오면 쉼표를 넣어 구분할 수 있어요. · 여기서는 조건이 성립할 때 무엇을 할지 말해요. if가 “~인지”를 뜻할 때는 I wonder if it will rain처럼 will도 가능해요. | 조건절과 간접의문문에서 if의 쓰임을 구분한다. |
| g5 | 실전 팁 | if절에는 미래라도 현재형을 써요. “If it rains, we'll stay in”이 자연스러워요. | 집에 머문다는 뜻으로 stay in도 자주 써요. | 문항과 직접 관련된 쓰임을 설명한다. |
| g6 | 추가 허용 | 미인정 | yesterday they didn’t go to the party | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g6 | 보충 설명 | didn’t 뒤에는 언제나 동사원형이 와요. didn’t went ✗ · 과거를 가리키는 말(yesterday)이 있으면 과거형 부정을 써요. · went는 긍정문에서만 쓰는 과거형이에요. | didn’t에서 과거가 표시되므로 go를 써요. · 긍정문은 They went to the party yesterday.예요. | 문맥에 맞춰 문법의 적용 범위와 예시를 구체화한다. |
| g6 | 실전 팁 | 과거 부정은 didn't + 동사원형이에요. 회화에선 “We skipped it”으로도 말해요. | didn’t go와 달리 skipped the party라고 하면 일부러 빠졌다는 느낌을 줄 수 있어요. | 문항과 직접 관련된 쓰임을 설명한다. |
| g7 | 실전 팁 | must는 강한 의무, have to는 상황 때문의 의무예요. 회화에선 have to가 훨씬 흔해요. | the news는 끝에 s가 있지만 하나의 소식도 가리킬 수 있어요. | 문항과 직접 관련된 쓰임을 설명한다. |
| g8 | 추가 허용 | 미인정 | for five years i have lived in seoul · i have lived for five years in seoul | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g8 | 오답 해설 | 없음 | “I live in Seoul for five years.” 과거에 시작한 일이 지금까지 이어질 때는 현재완료(have + 과거분사)를 써요. for 뒤에는 기간이, since 뒤에는 시작한 시점이 옵니다. | 제시된 오류에 맞는 해설을 연결한다. |
| g8 | 실전 팁 | for + 기간은 현재완료와 짝이에요. “I've lived here for five years”가 정석이에요. | 시작점을 기억한다면 since I moved here처럼 절을 이어 보세요. | 문항과 직접 관련된 쓰임을 설명한다. |
| g9 | 추가 허용 | 미인정 | in 1990 the bridge was built | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g9 | 오답 해설 | 없음 | “The bridge were built in 1990.” 다리(bridge)는 짓는 대상이므로 수동태 was built를 써요. 주어가 단수라 was를 고르고, in + 연도로 시점을 나타냅니다. | 제시된 오류에 맞는 해설을 연결한다. |
| g9 | 실전 팁 | 수동태는 누가 했는지가 중요하지 않을 때 써요. 회화에선 능동태를 더 자주 써요. | build의 과거형과 과거분사는 모두 built예요. | 문항과 직접 관련된 쓰임을 설명한다. |
| g10 | 보충 설명 | 사람에는 who, 사물·동물에는 which를 써요. · 관계대명사 뒤에는 꾸며 주는 문장이 이어져요. who called you · 관계대명사는 생략할 수 없어요. 주격일 때는 특히요. | 이 문장에서 who가 called의 주어라서 생략할 수 없어요. · who called you는 앞의 the man을 꾸며요. · 목적어로 쓰인 관계대명사는 생략 가능한 경우가 있어요. | 문맥에 맞춰 문법의 적용 범위와 예시를 구체화한다. |
| g10 | 실전 팁 | 사람에는 who, 사물에는 which지만 회화에선 둘 다 that으로 퉁치는 경우가 많아요. | 전화를 받은 사람이 삼촌일 때는 the man you called로 역할이 바뀌어요. | 문항과 직접 관련된 쓰임을 설명한다. |
| g11 | 실전 팁 | that은 who/which를 대신할 수 있어요. 다만 쉼표 뒤에 덧붙여 설명할 땐 which만 써요. | the book that arrived처럼 that이 주어라면 생략할 수 없어요. | 문항과 직접 관련된 쓰임을 설명한다. |
| g12 | 추가 허용 | 미인정 | i would apologize if i were you | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g12 | 해설 | 사실이 아닌 것을 가정할 때는 If + 주어 + were(과거형), 주절에는 would + 동사원형을 써요. was가 아니라 were를 쓰는 것이 정석입니다. | 사실과 다른 상황을 가정해 조언할 때 If I were you를 자주 써요. 조언하는 행동은 would 뒤에 동사원형으로 표현해요. | 조언을 위한 가정법과 구어체를 구분한다. |
| g12 | 다른 표현 | 없음 | “If I was you I would apologize” 일상 대화에서 was도 들을 수 있어요. 여기서는 격식을 갖춘 가정법 were를 연습해 보세요. · “I would apologize if I was you” 구어에서 들을 수 있는 말이에요. 조언할 때 자주 쓰는 if I were you로 연습해 볼까요? | 의미가 통하는 다른 표현은 목표와의 차이를 안내하고 재시도한다. |
| g12 | 오답 해설 | 없음 | “If I was you, I will apologize.” 사실과 다른 상황을 가정해 조언할 때 If I were you를 자주 써요. 조언하는 행동은 would 뒤에 동사원형으로 표현해요. | 제시된 오류에 맞는 해설을 연결한다. |
| g12 | 실전 팁 | 가정법은 실제와 반대인 상상이에요. “If I were you”는 굳어 버린 표현이라 그대로 외워 두세요. | 친구에게 조언을 시작할 때 If I were you, I’d …로 이어 보세요. | 문항과 직접 관련된 쓰임을 설명한다. |
| g13 | 실전 팁 | I wish 뒤에는 실제와 반대되는 시제를 써요. “I wish I had more time”처럼요. | 시간이 있었으면 하는 바람과 달리 시간이 있기를 기대한다면 I hope I have time.이 어울려요. | 문항과 직접 관련된 쓰임을 설명한다. |
| g14 | 해설 | “길을 걷다가”처럼 동시에 일어난 일은 현재분사(Walking)로 시작하는 분사구문으로 표현해요. 주절의 주어와 분사의 주어가 같아야 합니다. | 길을 걷는 사람과 친구를 만난 사람이 같아서 Walking down the street로 앞부분을 줄일 수 있어요. | 문맥에 맞춰 문법의 적용 범위와 예시를 구체화한다. |
| g14 | 실전 팁 | 분사구문은 글에서 자연스러워요. 말할 땐 “When I was walking, I ran into ~”가 편해요. | 우연히 만났다는 뜻을 강조하려면 I ran into an old friend라고 해 보세요. | 문항과 직접 관련된 쓰임을 설명한다. |
| g15 | 추가 허용 | 미인정 | to buy milk she went to the store | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g15 | 실전 팁 | 목적의 to부정사는 “in order to”로 강조할 수 있어요. | 목적을 묻는 Why did she go?에는 To buy milk.만으로도 답할 수 있어요. | 문항과 직접 관련된 쓰임을 설명한다. |
| g16 | 실전 팁 | 동명사 주어는 단수로 받아요. “Reading books makes me calm”이 맞는 형태예요. | helps me to relax처럼 to를 넣어도 자연스러워요. | 문항과 직접 관련된 쓰임을 설명한다. |
| g17 | 해설 | 짧은 형용사의 비교급은 -er을 붙이고, 비교 대상 앞에는 than을 써요. more cheap처럼 두 가지를 함께 쓰지 않습니다. | cheap에 -er를 붙이면 cheaper가 돼요. 비교 대상 앞에는 than을 써요. | 문맥에 맞춰 문법의 적용 범위와 예시를 구체화한다. |
| g17 | 보충 설명 | 짧은 단어는 -er, 긴 단어는 more + 형용사로 비교급을 만들어요. · 비교 대상 앞에는 than을 써요. · more cheaper처럼 두 번 겹쳐 쓰지 않아요. | 짧은 형용사 중에는 -er를 붙여 비교하는 말이 많아요. · cheaper 앞에는 more를 덧붙이지 않아요. | 문맥에 맞춰 문법의 적용 범위와 예시를 구체화한다. |
| g17 | 실전 팁 | 비교급은 than과 짝이에요. “It's cheaper than that one”처럼요. | 가격 차이가 크면 much cheaper로 강조해요. | 문항과 직접 관련된 쓰임을 설명한다. |
| g18 | 번역 | 그는 우리 반에서 가장 키가 크다. | 그는 우리 반 남학생 중에서 가장 키가 크다. | 남학생이라는 비교 범위를 명시한다. |
| g18 | 실전 팁 | 최상급에는 the를 붙여요. “He's the tallest in our class”가 기본 형태예요. | 여기서 tallest는 키를, highest는 보통 위치나 수치를 비교해요. | 문항과 직접 관련된 쓰임을 설명한다. |
| g19 | 추가 허용 | 미인정 | the meeting starts on monday at nine · on monday the meeting starts at nine · on monday at nine the meeting starts · at nine on monday the meeting starts | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g19 | 해설 | 시각 앞에는 at, 요일·날짜 앞에는 on, 월·연도·계절 앞에는 in을 써요. 작은 단위가 먼저 오는 순서가 자연스럽습니다. | 시각 앞에는 at, 요일 앞에는 on을 써요. at nine on Monday와 on Monday at nine 모두 자연스러워요. | 문맥에 맞춰 문법의 적용 범위와 예시를 구체화한다. |
| g19 | 보충 설명 | 시각: at nine, 요일: on Monday, 월·연도: in May · 작은 시간 단위부터 말해요. at nine on Monday · at Monday는 틀린 표현이에요. | at nine은 9시에, on Monday는 월요일에라는 뜻이에요. · 요일을 먼저 강조할 때는 On Monday로 문장을 시작해도 돼요. | 문맥에 맞춰 문법의 적용 범위와 예시를 구체화한다. |
| g19 | 실전 팁 | 시각엔 at, 요일·날짜엔 on, 달·연도엔 in — 회화에서도 그대로 지켜요. | 9시쯤이라면 around nine으로 범위를 열어 두세요. | 문항과 직접 관련된 쓰임을 설명한다. |
| g20 | 오답 해설 | 없음 | “You should to see a doctor.” 조동사 should 뒤에는 동사를 그대로 써요. to를 붙이지 않습니다. 충고나 권유를 나타냅니다. | 제시된 오류에 맞는 해설을 연결한다. |
| g20 | 실전 팁 | should는 조언, must는 강한 의무예요. “You should see a doctor”가 자연스러운 조언이에요. | You might want to see a doctor.는 조금 더 조심스러운 권유예요. | 문항과 직접 관련된 쓰임을 설명한다. |
| g21 | 추가 허용 | 미인정 | she is now studying for the exam · now she is studying for the exam | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g21 | 실전 팁 | 지금 하는 일은 be -ing. 회화에선 “She's hitting the books”로도 말해요. | study for는 시험을 준비한다는 뜻이에요. study English처럼 공부하는 과목은 바로 이어 써요. | 문항과 직접 관련된 쓰임을 설명한다. |
| g22 | 추가 허용 | 미인정 | next month we are going to move | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g22 | 다른 표현 | 없음 | “We are moving next month” 확정된 일정을 현재진행형으로도 표현할 수 있어요. 이번에는 be going to로 계획을 말해 볼까요? · “Next month we are moving” 정해진 일정에 쓰는 현재진행형이에요. 이번에는 be going to를 써 보세요. | 의미가 통하는 다른 표현은 목표와의 차이를 안내하고 재시도한다. |
| g22 | 실전 팁 | 이미 정해 둔 계획은 be going to, 그 자리에서 정한 건 will을 써요. | 실제 이사 날짜가 정해졌다면 We’re moving next month.도 자연스러워요. | 문항과 직접 관련된 쓰임을 설명한다. |
| g23 | 오답 해설 | 없음 | “Do you know where does he live?” 의문문이 문장 안에 들어가면 “의문사 + 주어 + 동사” 순서로 바뀌어요. 그래서 does he live가 아니라 he lives가 됩니다. | 제시된 오류에 맞는 해설을 연결한다. |
| g23 | 실전 팁 | 간접의문문은 “Where does he live?” → “Do you know where he lives?”처럼 어순이 바뀌어요. | 질문의 끝을 올리더라도 where he lives 순서는 그대로예요. | 문항과 직접 관련된 쓰임을 설명한다. |
| g24 | 보충 설명 | make + 사람 + 동사원형이에요. made me cry · let, have도 같은 방식으로 써요. · 수동태로 바뀌면 to가 살아나요. I was made to cry | 능동태에서는 made me cry처럼 동사원형을 써요. · make를 이 뜻으로 수동태로 바꾸면 I was made to cry처럼 to를 넣어요. | 문맥에 맞춰 문법의 적용 범위와 예시를 구체화한다. |
| g24 | 실전 팁 | 사역동사 make는 “make + 목적어 + 동사원형”이에요. “It made me cry”가 딱 이 형태예요. | 명사 movie는 단수지만 과거형 made에는 -s를 붙이지 않아요. | 문항과 직접 관련된 쓰임을 설명한다. |
| g25 | 실전 팁 | too ~ to는 “너무 ~해서 못 한다”는 뜻이에요. “so ~ that I can't”로 바꿔 말할 수 있어요. | 걸을 힘이 충분하다면 strong enough to walk라고 해요. | 문항과 직접 관련된 쓰임을 설명한다. |
| g26 | 번역 | 비가 왔지만 우리는 나갔다. | 비가 내리고 있었지만 우리는 나갔다. | 비가 내리던 중인 상황을 옮긴다. |
| g26 | 해설 | although는 “비록 ~이지만”이라는 뜻의 접속사예요. 접속사이므로 뒤에 주어와 동사가 오고, But처럼 두 문장을 따로 잇지 않습니다. | 비가 내리던 중에도 나갔다는 대조예요. although절을 앞에 놓을 때는 보통 쉼표로 두 절을 구분해요. | 비가 내리던 중인 상황을 옮긴다. |
| g26 | 다른 표현 | 없음 | “It was raining but we went out” but으로 두 사실을 연결해도 자연스러워요. 이번에는 although로 시작하는 절을 만들어 보세요. | 의미가 통하는 다른 표현은 목표와의 차이를 안내하고 재시도한다. |
| g26 | 실전 팁 | although는 문장 앞·중간 모두 돼요. 회화에선 문장 끝에 though를 붙이는 게 흔해요. | 문장 끝에 though를 붙인 We went out, though.는 앞서 들은 상황과 대조할 때 써요. | 문항과 직접 관련된 쓰임을 설명한다. |
| g27 | 추가 허용 | 미인정 | tomorrow i am going to meet my friend | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g27 | 해설 | 이미 정해 둔 계획은 be going to를 써요. 말하는 순간에 정한 일에는 will을 써요. | 미리 계획한 약속이라 be going to를 써 볼게요. will로도 미래를 말할 수 있지만 계획을 이미 세웠다는 느낌은 약해질 수 있어요. | 미리 정한 계획이라는 맥락을 살린다. |
| g27 | 다른 표현 | 없음 | “I will meet my friend tomorrow” will로도 미래를 말할 수 있어요. 이번에는 이미 정해 둔 계획을 be going to로 표현해 보세요. · “Tomorrow I will meet my friend” 미래의 일로 이야기할 수 있어요. 이번에는 be going to를 연습해 보세요. | 의미가 통하는 다른 표현은 목표와의 차이를 안내하고 재시도한다. |
| g27 | 실전 팁 | 없음 | 계획을 말하는 I’m going to meet와 장소로 이동하는 I’m going to school을 구별해요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g28 | 추가 허용 | 미인정 | i have seen the movie already | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g28 | 해설 | 이미 끝난 일이 지금과 이어지는 느낌은 현재완료(have + 과거분사)로 말해요. “언제”를 밝히면 과거형 saw를 써요. | 지금까지 그 영화를 봤다는 경험을 현재완료로 말해요. already는 have 뒤나 문장 끝에 올 수 있어요. | 문맥에 맞춰 문법의 적용 범위와 예시를 구체화한다. |
| g28 | 다른 표현 | 없음 | “I already saw the movie” 구어에서 흔히 쓰는 과거형이에요. 이번에는 현재완료로 말해 볼까요? · “I saw the movie already” 미국식 구어에서 쓰이는 표현이에요. 이번에는 현재완료로 연습해요. | 의미가 통하는 다른 표현은 목표와의 차이를 안내하고 재시도한다. |
| g28 | 실전 팁 | 없음 | 아직 못 봤다면 I haven’t seen it yet.이라고 답할 수 있어요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g29 | 추가 허용 | 미인정 | for two hours he has been waiting | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g29 | 실전 팁 | 없음 | 기다리기 시작한 시각을 안다면 since noon처럼 바꿔 보세요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g30 | 추가 허용 | 미인정 | when i arrived he had already left · when i arrived he had left already · he had left already when i arrived | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g30 | 실전 팁 | 없음 | 이미 가고 없었다는 뜻으로 He was already gone.이라고도 해요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g31 | 추가 허용 | 미인정 | would you please open the window · please would you open the window | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g31 | 다른 표현 | 없음 | “Will you open the window please” will로도 부탁할 수 있어요. 이번에는 would로 조금 더 조심스럽게 물어보세요. · “Will you please open the window” will로도 부탁할 수 있어요. 이번에는 would로 조금 더 조심스럽게 물어보세요. | 의미가 통하는 다른 표현은 목표와의 차이를 안내하고 재시도한다. |
| g31 | 실전 팁 | 없음 | 상대방에게 허락을 구할 때는 May I open the window?가 어울려요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g32 | 추가 허용 | 미인정 | when i was young i could swim | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g32 | 실전 팁 | 없음 | 어릴 때 딱 한 번 성공한 일이라면 I managed to …가 더 분명해요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g33 | 추가 허용 | 미인정 | tomorrow i have to get up early · tomorrow i must get up early | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g33 | 해설 | must와 have to는 둘 다 “~해야 한다”예요. 회화에서는 주변 상황 때문에 하는 의무인 have to가 훨씬 자주 쓰여요. | 둘 다 의무를 표현할 수 있어요. 출근 시간 같은 사정 때문에 일찍 일어나야 한다면 have to가 자연스러워요. | 문맥에 맞춰 문법의 적용 범위와 예시를 구체화한다. |
| g33 | 실전 팁 | 없음 | wake up은 잠이 깨는 일이고 get up은 실제로 일어나는 일이에요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g34 | 실전 팁 | 없음 | 회화에서는 should’ve told처럼 should와 have를 이어 말하기도 해요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g35 | 추가 허용 | 미인정 | he may have already left · he may already have left | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g35 | 보충 설명 | 과거 추측은 may have + 과거분사예요. · maybe는 부사라 이 자리에 올 수 없어요. · 확신이 더 강하면 must have + p.p., 부정이면 can’t have + p.p.예요. | 과거 추측은 may have + 과거분사예요. · maybe는 부사예요. Maybe he already left.처럼 문장 앞에 둘 수 있어요. · may not have left는 아직 떠나지 않았을 가능성을 말해요. | 문맥에 맞춰 문법의 적용 범위와 예시를 구체화한다. |
| g35 | 실전 팁 | 없음 | 떠났는지 확신이 없을 때 may 대신 might도 쓸 수 있어요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g36 | 추가 허용 | 미인정 | when i was young i used to live in this neighborhood | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g36 | 보충 설명 | 과거 습관은 used to + 동사원형이에요. · d를 빼먹은 use to는 틀린 형태예요. · “익숙하다”는 be used to + 명사·ing라서 전혀 달라요. | 예전에 하던 일을 말할 때 used to 뒤에는 동사원형을 써요. · 과거 의문문은 Did you use to live here?처럼 말해요. · 익숙하다는 뜻일 때는 be used to + 명사나 동명사를 써요. | 문맥에 맞춰 문법의 적용 범위와 예시를 구체화한다. |
| g36 | 실전 팁 | 없음 | 과거 습관을 물어볼 때는 Did you use to …?로 시작해요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g37 | 추가 허용 | 미인정 | he is now having a meeting · now he is having a meeting | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g37 | 실전 팁 | 없음 | 전화를 대신 받을 때는 He’s in a meeting.이라고도 해요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g38 | 추가 허용 | 미인정 | at this time tomorrow i will be working · tomorrow at this time i will be working · i will be working tomorrow at this time · tomorrow i will be working at this time | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g38 | 실전 팁 | 없음 | 통화 가능 여부는 Will you be working then?으로 확인할 수 있어요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g39 | 추가 허용 | 미인정 | for three years i have worked at this company · i have worked for three years at this company | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g39 | 실전 팁 | 없음 | I’ve worked here since May.에서는 시작 시점을 밝혀요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g40 | 번역 | 너는 그 책을 읽어 본 적이 있니? | 너는 이 책을 읽어 본 적이 있니? | this가 가리키는 대상을 바로잡는다. |
| g40 | 다른 표현 | 없음 | “Did you ever read this book” 구어에서 과거의 경험이나 기회를 물을 때도 써요. 이번에는 지금까지의 경험을 Have you ever로 물어보세요. | 의미가 통하는 다른 표현은 목표와의 차이를 안내하고 재시도한다. |
| g40 | 실전 팁 | 없음 | 한 번도 안 읽었다면 No, I haven’t.처럼 짧게 답할 수 있어요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g41 | 추가 허용 | 미인정 | yesterday i met him | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g41 | 보충 설명 | yesterday처럼 과거 시점이 있으면 과거형을 써요. · meet의 과거형은 met이에요. · 현재완료는 “언제”를 밝히지 않을 때 써요. | yesterday는 이미 끝난 어제의 일이므로 met을 써요. · meet의 과거형과 과거분사는 모두 met이에요. · 현재완료는 I’ve met him before.처럼 지금까지의 경험을 말할 수 있어요. | 문맥에 맞춰 문법의 적용 범위와 예시를 구체화한다. |
| g41 | 실전 팁 | 없음 | 처음 만난 것이 아니라 우연히 마주쳤다면 ran into him도 가능해요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g42 | 실전 팁 | 없음 | 실제로 해결했다고 강조하고 싶을 때는 He managed to solve it.도 자연스러워요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g43 | 보충 설명 | cannot(can’t) have + 과거분사는 “~했을 리 없다”예요. · 과거분사 said를 써요. · 추측의 강도는 must have(틀림없다) → may have(그럴지도) → can’t have(그럴 리 없다) 순서예요. | cannot have + 과거분사는 과거에 일어난 일에 대해 강하게 부정할 때 써요. · may not have said는 말하지 않았을 가능성을 좀 더 조심스럽게 이야기해요. | 문맥에 맞춰 문법의 적용 범위와 예시를 구체화한다. |
| g43 | 실전 팁 | 없음 | cannot을 줄이면 can’t have said가 돼요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g44 | 실전 팁 | 없음 | 사도 되지만 꼭 살 필요는 없다는 뜻이라면 don’t have to를 택해요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g45 | 추가 허용 | 미인정 | by next week i will have finished the work | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g45 | 다른 표현 | 없음 | “I will finish the work by next week” 기한을 지키겠다는 미래형도 자연스러워요. 이번에는 끝난 상태를 떠올리며 미래완료를 써 보세요. | 의미가 통하는 다른 표현은 목표와의 차이를 안내하고 재시도한다. |
| g45 | 실전 팁 | 없음 | 진행 중일 모습을 예상한다면 will be working을 써요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g46 | 다른 표현 | 없음 | “He just left the office” 구어에서는 단순과거로도 자연스럽게 말해요. 이번엔 has just + 과거분사를 써 보세요. | 의미가 통하는 다른 표현은 목표와의 차이를 안내하고 재시도한다. |
| g46 | 실전 팁 | 없음 | 방금 도착한 상황에도 He’s just arrived.처럼 쓸 수 있어요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g47 | 추가 허용 | 미인정 | the meeting starts on monday morning at nine · on monday morning the meeting starts at nine · on monday morning at nine the meeting starts · at nine on monday morning the meeting starts | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g47 | 해설 | 시각에는 at, 요일·날짜에는 on, 달·연도에는 in을 써요. 작은 단위부터 큰 단위로 늘어놓으면 자연스러워요. | 요일이 붙은 아침은 on Monday morning이에요. 시각과 요일 중 어느 쪽을 먼저 말해도 돼요. | 시각과 요일의 어순을 유연하게 인정한다. |
| g47 | 보충 설명 | 시각 at nine, 요일 on Monday예요. · 순서는 작은 단위(시각)에서 큰 단위(요일)로 가요. · 달·연도에는 in July, in 2026을 써요. | 월요일 아침은 on Monday morning, 일반적인 아침은 in the morning이에요. · 9시에 해당하는 at nine은 앞이나 뒤에 둘 수 있어요. | 시각과 요일의 어순을 유연하게 인정한다. |
| g47 | 실전 팁 | 없음 | 요일이 빠진 일반적인 아침은 in the morning이라고 해요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g48 | 실전 팁 | 없음 | 책장 위 선반에는 on the shelf를 써요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g49 | 실전 팁 | 없음 | 명사를 붙여 He’s fond of coffee.라고도 해요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g50 | 추가 허용 | 미인정 | despite the rain we went for a walk · we went for a walk although it rained | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g50 | 실전 팁 | 없음 | despite 대신 in spite of를 쓰면 of까지 필요해요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g51 | 번역 | 교통 때문에 늦었어. | 차가 막혀서 늦었어. | 늦은 원인을 자연스러운 우리말로 표현한다. |
| g51 | 추가 허용 | 미인정 | because of the traffic i was late | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g51 | 실전 팁 | 없음 | 교통량이 많았다고 설명할 때는 because traffic was heavy를 써요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g52 | 추가 허용 | 미인정 | so that he could understand i spoke slowly | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g52 | 해설 | “~하도록”이라는 목적은 so that + 주어 + can/could로 말해요. 과거 문장에서는 could를 써요. | 과거에 천천히 말한 목적을 밝히므로 so that he could understand를 써요. | 문맥에 맞춰 문법의 적용 범위와 예시를 구체화한다. |
| g52 | 보충 설명 | 목적은 so that + 주어 + can/could로 말해요. · 주절이 과거면 so that절도 could로 맞춰요. · for 뒤에는 명사나 동사-ing만 와요. | 목적을 나타내는 so that 뒤에는 주어와 동사가 와요. · 여기서 과거 상황의 가능성을 나타낼 때는 could가 어울려요. | 문맥에 맞춰 문법의 적용 범위와 예시를 구체화한다. |
| g52 | 실전 팁 | 없음 | 목적을 말할 때 so that의 that은 회화에서 생략하기도 해요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g53 | 추가 허용 | 미인정 | in order to stay healthy i exercise every day | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g53 | 실전 팁 | 없음 | 짧게 말할 땐 to stay healthy만으로도 목적이 드러나요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g54 | 추가 허용 | 미인정 | unless you help me i cannot finish | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g54 | 해설 | unless는 “~하지 않으면”이라는 뜻이에요. if not과 같은 뜻이지만 unless 뒤에는 부정어를 쓰지 않아요. | 여기서 unless you help me는 if you don’t help me와 같은 조건을 표현해요. | 문맥에 맞춰 문법의 적용 범위와 예시를 구체화한다. |
| g54 | 보충 설명 | unless는 “~하지 않으면”이에요. · unless절에는 not을 넣지 않아요. · 미래 일이라도 조건절에는 현재형 help를 써요. | unless가 “~하지 않는 한”에 해당하는 의미를 담고 있어요. · 여기서 not을 더하면 조건의 의미가 달라져요. | 문맥에 맞춰 문법의 적용 범위와 예시를 구체화한다. |
| g54 | 실전 팁 | 없음 | 조건을 긍정형으로 바꾸려면 I can finish if you help me.라고 해요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g55 | 추가 허용 | 미인정 | during the meeting the phone rang · the phone rang while we met · while we met the phone rang | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g55 | 해설 | during 뒤에는 명사, while 뒤에는 주어+동사가 와요. | during은 회의라는 명사와, while은 우리가 만났다는 절과 연결해요. | 명사와 절에 맞는 두 연결 방식 모두 인정한다. |
| g55 | 보충 설명 | during + 명사예요. during the meeting. · while + 주어·동사예요. while we were meeting. · “회의 중에”는 during the meeting이 가장 자연스러워요. | during the meeting은 회의 중이라는 뜻이에요. · while we met은 우리가 만나는 동안을 가리켜요. 진행 상황을 강조하려면 while we were meeting도 좋아요. | 명사와 절에 맞는 두 연결 방식 모두 인정한다. |
| g55 | 실전 팁 | 없음 | 회의 도중 언제였는지 밝힐 때는 halfway through the meeting도 좋아요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g56 | 추가 허용 | 미인정 | by friday i have to finish the report | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g56 | 실전 팁 | 없음 | 금요일을 포함해 그때까지라는 기한을 풀어 말하면 no later than Friday예요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g57 | 번역 | 두 사람 사이에 의견 차이가 있어. | 두 사람 사이에 차이가 있어. | 의견으로 범위를 좁히지 않고 개별 대상의 비교를 설명한다. |
| g57 | 해설 | 둘 사이는 between, 셋 이상 사이는 among을 써요. | 개별 대상을 구별해 비교할 때 between을 써요. among은 여럿을 하나의 집단으로 볼 때 자주 써요. | 의견으로 범위를 좁히지 않고 개별 대상의 비교를 설명한다. |
| g57 | 보충 설명 | 둘 사이는 between이에요. · 셋 이상 사이는 among이에요. · “차이”는 a difference between A and B로 써요. | 두 사람을 직접 비교하면 between the two people이 자연스러워요. · 셋 이상이어도 각각을 구별해 비교하면 between을 쓸 수 있어요. | 의견으로 범위를 좁히지 않고 개별 대상의 비교를 설명한다. |
| g57 | 실전 팁 | 없음 | 의견 차이라면 a difference of opinion이라고 구체적으로 말해요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g58 | 실전 팁 | 없음 | 대조되는 생각을 두 문장으로 나눠도 돼요. He was tired. He kept working, though. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g59 | 추가 허용 | 미인정 | even though he is rich he is frugal | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g59 | 보충 설명 | even though 뒤에는 주어+동사가 와요. · although보다 “그런데도”라는 강조가 세요. · despite 뒤에는 명사만 와요. | even though는 실제 사실을 인정하며 그와 대조되는 내용을 강조해요. · despite 뒤에는 명사나 동명사를 붙일 수 있어요. | 문맥에 맞춰 문법의 적용 범위와 예시를 구체화한다. |
| g59 | 실전 팁 | 없음 | 사실을 말하는 even though와 가정하는 even if를 구별해요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g60 | 번역 | 도착하는 대로 연락할게. | 도착하자마자 전화할게. | 전화한다는 동작과 즉시성을 표시한다. |
| g60 | 추가 허용 | 미인정 | as soon as i arrive i will call you | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g60 | 실전 팁 | 없음 | 도착하면 문자를 보내겠다면 I’ll text you.라고 해요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g61 | 추가 허용 | 미인정 | i waited two hours · for two hours i waited | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g61 | 해설 | 기간 전체는 for, 특정 기간 “동안”은 during을 써요. | 얼마나 오래 기다렸는지 말할 때 for two hours를 써요. wait 뒤의 for는 생략하기도 해요. | 시간 길이를 나타내는 for의 생략을 반영한다. |
| g61 | 보충 설명 | 기간은 for two hours예요. · during은 “그 기간 중 어느 때”를 말해요. · during two hours는 어색해요. | for two hours는 시간의 길이를 말해요. · during the meeting은 회의가 진행되는 동안을 말해요. | 시간 길이를 나타내는 for의 생략을 반영한다. |
| g61 | 실전 팁 | 없음 | 얼마나 기다렸는지는 How long did you wait?으로 물어요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g62 | 추가 허용 | 미인정 | usually i go to work on foot | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g62 | 다른 표현 | 없음 | “I usually go to work by foot” by foot도 들을 수 있지만 걷는 이동에는 on foot이 더 일반적이에요. on을 써 볼까요? · “Usually I go to work by foot” 걸어간다고 표현할 때 on foot을 써 보세요. | 의미가 통하는 다른 표현은 목표와의 차이를 안내하고 재시도한다. |
| g62 | 보충 설명 | 걸어서는 on foot이에요. · by foot은 쓰지 않아요. · 버스·차는 by bus, by car예요. | 걸어서 갈 때는 on foot이 널리 쓰여요. · I usually walk to work.로도 표현할 수 있어요. | 문맥에 맞춰 문법의 적용 범위와 예시를 구체화한다. |
| g62 | 실전 팁 | 없음 | 시간을 함께 말하려면 It’s ten minutes on foot.을 써 보세요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g63 | 번역 | 나는 밤에 책을 읽어. | 나는 밤에 독서를 해. | 영문에 없는 읽을거리를 특정하지 않는다. |
| g63 | 추가 허용 | 미인정 | at night i read | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g63 | 보충 설명 | 밤은 at night이에요. · 아침은 in the morning이에요. · in the night는 “그날 밤중에”라는 특별한 경우에만 써요. | 밤에 하는 습관을 말할 때 at night가 자연스러워요. · in the night는 특정한 밤에 일어난 일을 이야기할 때 자주 써요. | 영문에 없는 읽을거리를 특정하지 않는다. |
| g63 | 실전 팁 | 없음 | 구체적인 요일의 밤은 on Friday night처럼 on을 써요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g64 | 추가 허용 | 미인정 | neither i nor he went there | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g64 | 해설 | “둘 다 아니다”는 neither A nor B예요. 동사는 가까운 주어(I)에 맞춰요. | neither A nor B는 A도 B도 아니라는 뜻이에요. 여기서는 과거형 went를 써요. | 문맥에 맞춰 문법의 적용 범위와 예시를 구체화한다. |
| g64 | 보충 설명 | neither A nor B는 “A도 B도 아니다”예요. · 동사는 B에 맞춰요. Neither he nor I went. · either A or B는 “둘 중 하나”라는 전혀 다른 뜻이에요. | neither로 두 사람을 모두 부정하므로 didn’t를 더하지 않아요. · 현재형에서 수가 다르면 동사를 가까운 주어에 맞추는 경우가 많아요. | 문맥에 맞춰 문법의 적용 범위와 예시를 구체화한다. |
| g64 | 실전 팁 | 없음 | Neither of us went there.라고 하면 두 사람을 한 묶음으로 말할 수 있어요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g65 | 실전 팁 | 없음 | the man standing there처럼 who is를 줄여 표현해도 돼요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g66 | 해설 | 사물을 꾸미는 관계대명사는 which(또는 that)예요. 사람이면 who를 써요. | 사물을 꾸미는 관계대명사로 which를 쓸 수 있어요. 이 문장에서 which는 뒤에 오는 was의 주어예요. | 문맥에 맞춰 문법의 적용 범위와 예시를 구체화한다. |
| g66 | 실전 팁 | 없음 | 한정하는 관계절이라면 which 대신 that을 쓰기도 해요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g67 | 보충 설명 | 소유는 whose예요. whose father. · whose 뒤에는 명사가 바로 와요. · who’s는 “who is”의 줄임말이라 달라요. | whose father는 그 친구의 아버지를 가리켜요. · who’s는 who is 또는 who has의 줄임말이에요. | 문맥에 맞춰 문법의 적용 범위와 예시를 구체화한다. |
| g67 | 실전 팁 | 없음 | whose는 사람과 관련된 소유 관계를 한 단어로 연결해 줘요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g68 | 보충 설명 | 장소에는 where를 써요. · where 뒤에는 주어+동사가 완전히 와요. I grew up. · which를 쓰면 “in which”가 되어야 해요. | 자란 곳을 말할 때 where를 써요. · the town in which I grew up이나 the town I grew up in으로도 표현할 수 있어요. | 문맥에 맞춰 문법의 적용 범위와 예시를 구체화한다. |
| g68 | 실전 팁 | 없음 | 동네를 말하는 neighborhood도 where로 꾸밀 수 있어요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g69 | 실전 팁 | 없음 | 앞 문장과의 경계를 살려 which 앞에서 잠깐 쉬어 읽어 보세요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g70 | 실전 팁 | 없음 | 직접 묻는 Why is he angry?는 is가 he 앞으로 가요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g71 | 보충 설명 | what she wants 순서예요. · 간접의문문에는 does를 쓰지 않아요. · 명령문이라 끝은 마침표예요. | 무엇을 원하는지 묻는 부분은 what she wants예요. · 이 문장에서는 does를 앞세우지 않아요. · Tell me로 시작하는 요청이므로 마침표를 써요. | 문맥에 맞춰 문법의 적용 범위와 예시를 구체화한다. |
| g71 | 실전 팁 | 없음 | Tell me 대신 Could you tell me로 시작하면 조금 더 공손해요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g72 | 실전 팁 | 없음 | 길을 잃었을 땐 I don’t know which way to go.도 유용해요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g73 | 실전 팁 | 없음 | 기분이 좋아진 일을 말할 때 That made my day.도 쓸 수 있어요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g74 | 번역 | 나를 좀 해 보게 해 줘. | 내가 한번 해 보게 해 줘. | 자기에게 기회를 달라는 부탁으로 옮긴다. |
| g74 | 실전 팁 | 없음 | 다시 한번 해 보겠다면 Let me try again.이라고 해요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g75 | 번역 | 나는 그가 노래하는 것을 들었어. | 나는 그가 노래 한 곡을 부르는 걸 들었어. | 노래 한 곡과 진행 중인 동작의 차이를 나타낸다. |
| g75 | 해설 | 지각동사(hear, see, watch) 뒤에는 목적어 + 동사원형(처음부터 끝까지) 또는 동사-ing(진행 중)이 와요. | heard him sing은 노래하는 사건 전체에, heard him singing은 진행 중인 모습에 초점을 둬요. | 노래 한 곡과 진행 중인 동작의 차이를 나타낸다. |
| g75 | 실전 팁 | 없음 | 직접 들은 노래와 달리 소문으로 들었다면 I heard that …을 써요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g76 | 실전 팁 | 없음 | 마칠 일이 많을 때는 I have a lot to finish.도 가능해요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g77 | 추가 허용 | 미인정 | for me getting up early is hard | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g77 | 다른 표현 | 없음 | “To get up early is hard for me” to부정사도 주어가 될 수 있어요. 이번엔 동명사로 시작해 봐요. | 의미가 통하는 다른 표현은 목표와의 차이를 안내하고 재시도한다. |
| g77 | 실전 팁 | 없음 | It’s hard for me to get up early.처럼 it으로 시작해도 자연스러워요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g78 | 실전 팁 | 없음 | The earlier, the better.처럼 두 절을 짧게 줄일 수도 있어요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g79 | 해설 | “~만큼”은 as + 원급 + as예요. 긍정문에서는 so ~ as를 쓰지 않아요. | 키가 같다고 할 때 긍정문에서는 as tall as를 주로 써요. | 문맥에 맞춰 문법의 적용 범위와 예시를 구체화한다. |
| g79 | 실전 팁 | 없음 | as tall as I am은 비교의 뒷부분을 절로 풀어 말한 형태예요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g80 | 해설 | 최상급 앞에는 the를 붙여요. 장소의 범위는 in the city처럼 in으로 표시해요. | 여기서는 가장 유명한 식당 한 곳을 가리키므로 the most famous restaurant라고 해요. 장소의 범위는 in the city로 표시해요. | 문맥에 맞춰 문법의 적용 범위와 예시를 구체화한다. |
| g80 | 실전 팁 | 없음 | 유명한 식당 중 하나라면 one of the most famous restaurants처럼 복수로 써요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g81 | 다른 표현 | 없음 | “I have never seen that movie” 일상적으로 쓰는 어순이에요. 이번에는 Never를 맨 앞으로 보내 강조해 보세요. | 의미가 통하는 다른 표현은 목표와의 차이를 안내하고 재시도한다. |
| g81 | 실전 팁 | 없음 | 평소 말투에서는 I’ve never seen that movie.를 써도 돼요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g82 | 추가 허용 | 미인정 | he went to bed early feeling tired | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g82 | 실전 팁 | 없음 | 일상 대화에서는 He was tired, so he went to bed early.라고 풀어 말해도 좋아요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g83 | 번역 | 너는 의사에게 진찰을 받아야 해. | 너는 잠깐 쉬는 게 좋겠어. | g20과 겹친 진료 권유를 휴식 권유로 바꾼다. |
| g83 | 주제 | should 뒤에 to 금지 | should와 동사원형 | g20과 겹친 진료 권유를 휴식 권유로 바꾼다. |
| g83 | 모범 문장 | You should see a doctor. | You should take a break. | g20과 겹친 진료 권유를 휴식 권유로 바꾼다. |
| g83 | 타일 | you · should · see · a doctor · to see · should to | you · should · take · a break · to take · should to | g20과 겹친 진료 권유를 휴식 권유로 바꾼다. |
| g83 | 허용 답안 | you should see a doctor | you should take a break | g20과 겹친 진료 권유를 휴식 권유로 바꾼다. |
| g83 | 해설 | 조동사 should 뒤에는 동사원형이 와요. to를 붙이면 틀려요. | should 뒤에 동사원형을 붙여 휴식을 권할 수 있어요. | g20과 겹친 진료 권유를 휴식 권유로 바꾼다. |
| g83 | 보충 설명 | 조동사 뒤에는 동사원형이에요. · should to see는 한국인이 가장 자주 하는 실수예요. · 부정은 should not see예요. | take a break는 잠시 쉬다는 뜻이에요. · should to take처럼 중간에 to를 넣지 않아요. | g20과 겹친 진료 권유를 휴식 권유로 바꾼다. |
| g83 | 실전 팁 | 없음 | 함께 쉬자고 권하면 Let’s take a break.가 자연스러워요. | g20과 겹친 진료 권유를 휴식 권유로 바꾼다. |
| g84 | 번역 | 그녀가 어디에 사는지 알아? | 박물관이 언제 문을 여는지 알아요? | g23과 거의 같은 거주지 질문을 운영 시간 질문으로 바꾼다. |
| g84 | 모범 문장 | Do you know where she lives? | Do you know when the museum opens? | g23과 거의 같은 거주지 질문을 운영 시간 질문으로 바꾼다. |
| g84 | 타일 | do you know · where · she · lives · does she live · where she lives | Do you know · when · the museum · opens · does the museum open · open | g23과 거의 같은 거주지 질문을 운영 시간 질문으로 바꾼다. |
| g84 | 허용 답안 | do you know where she lives | do you know when the museum opens | g23과 거의 같은 거주지 질문을 운영 시간 질문으로 바꾼다. |
| g84 | 해설 | 의문문이 문장 안에 들어가면 “의문사 + 주어 + 동사”로 어순이 바뀌어요. does도 사라져요. | 질문이 Do you know 안에 들어가면 when 뒤에 주어 the museum을 놓고 동사 opens를 이어 써요. | g23과 거의 같은 거주지 질문을 운영 시간 질문으로 바꾼다. |
| g84 | 보충 설명 | where she lives 순서예요. · 간접의문문에서는 does를 쓰지 않아요. · lives에 이미 3인칭 -s가 붙어 있어요. | 직접 물을 때는 When does the museum open?이라고 해요. · 간접의문문에서는 does를 빼고 opens에 3인칭 단수를 표시해요. | g23과 거의 같은 거주지 질문을 운영 시간 질문으로 바꾼다. |
| g84 | 실전 팁 | 없음 | 닫는 시간은 Do you know when the museum closes?라고 물어요. | g23과 거의 같은 거주지 질문을 운영 시간 질문으로 바꾼다. |
| g85 | 번역 | 그 다리는 2005년에 지어졌어. | 제 가방은 공항에서 발견됐어요. | g9와 연도만 다른 수동태를 분실 수하물 상황으로 바꾼다. |
| g85 | 모범 문장 | The bridge was built in 2005. | My bag was found at the airport. | g9와 연도만 다른 수동태를 분실 수하물 상황으로 바꾼다. |
| g85 | 타일 | the bridge · was · built · in 2005 · were · building | My bag · was · found · at the airport · were · find | g9와 연도만 다른 수동태를 분실 수하물 상황으로 바꾼다. |
| g85 | 허용 답안 | the bridge was built in 2005 | my bag was found at the airport · at the airport my bag was found | g9와 연도만 다른 수동태를 분실 수하물 상황으로 바꾼다. |
| g85 | 해설 | 수동태는 be + 과거분사예요. 주어 the bridge가 단수라 was를 써요. | 가방이 발견된 상황이라 be동사 뒤에 find의 과거분사 found를 붙여요. | g9와 연도만 다른 수동태를 분실 수하물 상황으로 바꾼다. |
| g85 | 보충 설명 | 수동태는 be + 과거분사예요. · 단수 주어에는 was를 써요. · building은 진행형이라 수동태가 안 돼요. | 단수인 my bag에는 was가 어울려요. · 공항은 at the airport로 표시해요. | g9와 연도만 다른 수동태를 분실 수하물 상황으로 바꾼다. |
| g85 | 실전 팁 | 없음 | 발견한 사람을 밝히고 싶다면 by a passenger처럼 덧붙일 수 있어요. | g9와 연도만 다른 수동태를 분실 수하물 상황으로 바꾼다. |
| g86 | 번역 | 나는 여기서 3년째 살고 있어. | 우리는 서로 안 지 10년이 되었어. | g8과 비슷한 거주 기간을 두 사람이 알고 지낸 기간으로 바꾼다. |
| g86 | 모범 문장 | I have lived here for three years. | We have known each other for ten years. | g8과 비슷한 거주 기간을 두 사람이 알고 지낸 기간으로 바꾼다. |
| g86 | 타일 | I · have lived · here · for · three years · live · since | We · have known · each other · for · ten years · know · since | g8과 비슷한 거주 기간을 두 사람이 알고 지낸 기간으로 바꾼다. |
| g86 | 허용 답안 | i have lived here for three years | we have known each other for ten years · for ten years we have known each other | g8과 비슷한 거주 기간을 두 사람이 알고 지낸 기간으로 바꾼다. |
| g86 | 해설 | 지금까지 이어지는 일은 현재완료로, 기간은 for로 말해요. since는 시작 시점에 써요. | 처음 만나 지금까지 서로 안 기간을 현재완료 have known과 for로 나타내요. | g8과 비슷한 거주 기간을 두 사람이 알고 지낸 기간으로 바꾼다. |
| g86 | 보충 설명 제목 | have lived + for | have known + for | g8과 비슷한 거주 기간을 두 사람이 알고 지낸 기간으로 바꾼다. |
| g86 | 보충 설명 | 지금까지 이어지는 일은 have lived예요. · 기간에는 for three years를 써요. · I live here for three years는 틀린 문장이에요. | 서로는 each other라고 해요. · since 뒤에는 시작 시점이 와요. 예를 들면 since high school이에요. | g8과 비슷한 거주 기간을 두 사람이 알고 지낸 기간으로 바꾼다. |
| g86 | 실전 팁 | 없음 | 처음 만난 시점을 말할 때는 We met ten years ago.라고 해요. | g8과 비슷한 거주 기간을 두 사람이 알고 지낸 기간으로 바꾼다. |
| g87 | 번역 | 비록 비가 왔지만 우리는 나갔어. | 가격은 비쌌지만 그 호텔은 만실이었어요. | g26과 반복되던 외출 상황을 호텔 예약 상황으로 바꾼다. |
| g87 | 주제 | although와 but 동시 사용 금지 | although로 양보 나타내기 | g26과 반복되던 외출 상황을 호텔 예약 상황으로 바꾼다. |
| g87 | 모범 문장 | Although it rained, we went out. | Although it was expensive, the hotel was fully booked. | g26과 반복되던 외출 상황을 호텔 예약 상황으로 바꾼다. |
| g87 | 타일 | although · it rained · we · went out · but · so | Although · it was expensive · the hotel · was fully booked · but · so | g26과 반복되던 외출 상황을 호텔 예약 상황으로 바꾼다. |
| g87 | 허용 답안 | although it rained we went out | although it was expensive the hotel was fully booked · the hotel was fully booked although it was expensive | g26과 반복되던 외출 상황을 호텔 예약 상황으로 바꾼다. |
| g87 | 해설 | although와 but은 뜻이 겹쳐서 한 문장에 같이 쓰지 않아요. 하나만 골라요. | 두 사실을 대비할 때 한쪽 절을 although로 시작하면 절을 잇기 위해 but을 더 붙이지 않아요. | g26과 반복되던 외출 상황을 호텔 예약 상황으로 바꾼다. |
| g87 | 다른 표현 | 없음 | “It was expensive but the hotel was fully booked” but으로도 두 사실을 대비할 수 있어요. 여기서는 although를 붙여 연습해 보세요. | 의미가 통하는 다른 표현은 목표와의 차이를 안내하고 재시도한다. |
| g87 | 보충 설명 제목 | although / but 하나만 | although로 두 사실 대비하기 | g26과 반복되던 외출 상황을 호텔 예약 상황으로 바꾼다. |
| g87 | 보충 설명 | although가 있으면 but은 쓰지 않아요. · 쉼표로 두 절을 나눠요. · but만 쓸 땐 It rained, but we went out이에요. | although절이 앞에 오면 보통 쉼표로 주절과 구분해요. · 두 절을 but으로 이을 때는 The hotel was expensive, but it was fully booked.처럼 말해요. | g26과 반복되던 외출 상황을 호텔 예약 상황으로 바꾼다. |
| g87 | 실전 팁 | 없음 | 숙소나 식당에 빈자리가 없다면 fully booked라고 해요. | g26과 반복되던 외출 상황을 호텔 예약 상황으로 바꾼다. |
| g88 | 추가 허용 | 미인정 | i gave a gift to him | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g88 | 해설 | give, send, show는 “동사 + 사람 + 물건” 순서로 바로 써요. 사람 앞에 to를 넣지 않아요. | 받는 사람을 먼저 두면 gave him a gift, 물건을 먼저 두면 gave a gift to him이에요. | 수여동사의 두 어순을 모두 인정한다. |
| g88 | 보충 설명 | give + 사람 + 물건 순서예요. · gave a gift to him도 맞지만 gave to him a gift는 틀려요. · for는 “~을 위해”라는 뜻이라 여기선 안 맞아요. | 전달한 대상과 물건의 순서에 따라 to의 자리가 달라져요. · for him은 그 사람을 위해서라는 뜻이라 직접 받은 사람이 누구인지는 분명하지 않아요. | 수여동사의 두 어순을 모두 인정한다. |
| g88 | 실전 팁 | 없음 | 선물을 사 줬다고 말할 때는 bought a gift for him을 쓸 수 있어요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g89 | 추가 허용 | 미인정 | every day she goes to school | 같은 의미의 자연스러운 표현을 정답으로 인정한다. |
| g89 | 해설 | 주어가 3인칭 단수이고 현재 시제면 동사에 -es를 붙여요. go는 goes가 돼요. | 주어가 3인칭 단수인 현재형에서 go는 goes가 돼요. 일반동사의 어미에 따라 -s나 -es를 붙여요. | 문맥에 맞춰 문법의 적용 범위와 예시를 구체화한다. |
| g89 | 실전 팁 | 없음 | 학교 건물에 가는 의미라면 to the school이라고 할 수도 있어요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g90 | 주제 | news는 단수 취급 | news와 동사의 시제 | 과거형을 단수 일치로 설명한 오류를 고친다. |
| g90 | 해설 | news는 -s로 끝나지만 단수로 취급해요. 동사도 단수형 surprised를 써요. | news는 단수 취급하는 명사예요. 여기서는 이미 놀란 일이므로 과거형 surprised를 써요. | 과거형을 단수 일치로 설명한 오류를 고친다. |
| g90 | 보충 설명 | news는 단수로 취급해요. · 과거형 동사 surprised를 써요. · were는 복수형이라 틀려요. | 일반동사 과거형 surprised는 주어의 수에 따라 바뀌지 않아요. · 현재형이라면 The news surprises me.로 말해요. | 과거형을 단수 일치로 설명한 오류를 고친다. |
| g90 | 실전 팁 | 없음 | news 한 건을 세어 말할 때는 a piece of news를 써요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g91 | 실전 팁 | 없음 | 정보 두 가지를 말할 때는 two pieces of information이 자연스러워요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g92 | 번역 | 나는 주말에 독서를 하며 시간을 보내. | 나는 주말마다 독서를 하며 시간을 보내. | 반복되는 주말 습관을 복수로 표현한다. |
| g92 | 모범 문장 | I spend my weekend reading. | I spend my weekends reading. | 반복되는 주말 습관을 복수로 표현한다. |
| g92 | 타일 | I · spend · my weekend · reading · to read · read | I · spend · my weekends · reading · to read · read | 반복되는 주말 습관을 복수로 표현한다. |
| g92 | 허용 답안 | i spend my weekend reading | i spend my weekends reading | 반복되는 주말 습관을 복수로 표현한다. |
| g92 | 해설 | spend + 시간 + 동사-ing는 “~하며 시간을 보내다”예요. to부정사는 오지 않아요. | 주말마다 하는 활동을 말하려면 my weekends처럼 복수를 쓰는 것이 자연스러워요. 활동은 reading으로 이어져요. | 반복되는 주말 습관을 복수로 표현한다. |
| g92 | 실전 팁 | 없음 | 주말을 어떻게 보내는지 물을 땐 How do you spend your weekends?를 써요. | 반복되는 주말 습관을 복수로 표현한다. |
| g93 | 실전 팁 | 없음 | 만남 대신 답장을 기다린다면 I look forward to hearing from you.가 어울려요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g94 | 실전 팁 | 없음 | 아직 적응하는 중이라면 I’m getting used to …로 시작해요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g95 | 번역 | 그는 너무 피곤해서 걸을 수 없어. | 내 휴대폰은 너무 커서 주머니에 안 들어가. | g25와 겹친 피곤함을 휴대폰 크기 상황으로 바꾼다. |
| g95 | 모범 문장 | He is too tired to walk. | My phone is too big to fit in my pocket. | g25와 겹친 피곤함을 휴대폰 크기 상황으로 바꾼다. |
| g95 | 타일 | he · is · too tired · to walk · walking · so tired | my phone · is · too big · to fit · in my pocket · so big | g25와 겹친 피곤함을 휴대폰 크기 상황으로 바꾼다. |
| g95 | 허용 답안 | he is too tired to walk | my phone is too big to fit in my pocket | g25와 겹친 피곤함을 휴대폰 크기 상황으로 바꾼다. |
| g95 | 해설 | too + 형용사 + to부정사는 “너무 ~해서 …할 수 없다”예요. so ~ that과 헷갈리지 않게 조심해요. | 전화기 크기 때문에 주머니에 들어가지 않는다는 뜻으로 too big to fit을 써요. | g25와 겹친 피곤함을 휴대폰 크기 상황으로 바꾼다. |
| g95 | 보충 설명 | too + 형용사 + to부정사예요. · 뜻은 “너무 ~해서 …할 수 없다”예요. · so tired to walk는 틀린 형태예요. so ~ that I can’t walk가 맞아요. | too + 형용사 + to부정사로 불가능한 이유를 말할 수 있어요. · so big that it won’t fit으로도 풀어 말할 수 있어요. | g25와 겹친 피곤함을 휴대폰 크기 상황으로 바꾼다. |
| g95 | 실전 팁 | 없음 | 공간이 충분하면 It’s small enough to fit.으로 바꿀 수 있어요. | g25와 겹친 피곤함을 휴대폰 크기 상황으로 바꾼다. |
| g96 | 실전 팁 | 없음 | 혼자라는 뜻의 alone은 외로운 감정을 뜻하는 lonely와 달라요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g97 | 실전 팁 | 없음 | 여럿에게 물어도 Is everyone ready?라고 해요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g98 | 실전 팁 | 없음 | 거의 남지 않았다면 There’s very little water left.라고 해요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g99 | 실전 팁 | 없음 | 차이가 훨씬 크면 much better라고 강조할 수 있어요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |
| g100 | 보충 설명 | 사람에게 말할 땐 tell + 사람이에요. · say를 쓰려면 said the truth to me처럼 to me를 붙여요. · tell의 과거형은 told예요. | tell the truth는 진실을 말한다는 뜻이에요. · say를 쓰면 He said something to me.처럼 사람 앞에 to를 붙일 수 있어요. · tell의 과거형은 told예요. | 문맥에 맞춰 문법의 적용 범위와 예시를 구체화한다. |
| g100 | 실전 팁 | 없음 | 사실대로 말해 달라고 할 때는 Tell me the truth.라고 해요. | 같은 문법을 다른 상황에 적용하는 단서를 추가한다. |

## 기존 실전 표현

표현의 수준과 주제 분류는 개인별 추천에 쓰인다. 응용 문제의 빈칸 뜻은 문장 전체의 맥락에 맞게 수정했다.

| ID | 변경 항목 | 수정 전 | 수정 후 | 이유 |
| --- | --- | --- | --- | --- |
| e1 | 수준과 주제 | 미지정 | 4 · daily | 추천 문항을 고를 때 난이도와 관심사를 반영한다. |
| e1 | 뉘앙스 | 한국인은 “Take out, please”라고 직역하기 쉬운데, 미국 카페에서는 “to go”를 씁니다. “Take out”도 통하지만 요즘은 “to go”가 훨씬 흔해요. | 포장 주문은 음료 이름 뒤에 to go를 붙이면 돼요. 매장에서 마실 때는 for here라고 해요. | 화자 집단에 대한 일반화를 피하고 상황별 쓰임을 설명한다. |
| e1 | 팁 | “Can I get ~?”은 주문할 때 가장 편하게 쓸 수 있는 표현이에요. “Could I get ~?”은 조금 더 공손해요. | Could I get a latte?라고 하면 조금 더 공손하게 주문할 수 있어요. | 실제로 붙여 쓸 수 있는 문장을 제안한다. |
| e1 | 응용 1 문장 | Can I get an iced americano {}? | Can I get an iced Americano {}? | 음료명의 첫 글자를 대문자로 표기한다. |
| e1 | 응용 1 추가 허용 | 없음 | for takeout | 문맥에 어울리는 다른 답도 인정한다. |
| e1 | 추가 허용 | 미인정 | can i please get a latte | 일상에서 쓰이는 다른 어순을 허용한다. |
| e2 | 수준과 주제 | 미지정 | 4 · travel | 추천 문항을 고를 때 난이도와 관심사를 반영한다. |
| e2 | 뉘앙스 | 한국인은 “Calculate, please”나 “How much is it?”으로 직역하기 쉬운데, 미국 식당에서는 계산서를 “the check”라고 해요. 영국은 “the bill”이에요. | 미국 식당에서 계산서는 the check라고 많이 해요. the bill도 같은 뜻으로 쓸 수 있어요. | 화자 집단에 대한 일반화를 피하고 상황별 쓰임을 설명한다. |
| e2 | 응용 1 추가 허용 | 없음 | bill | 문맥에 어울리는 다른 답도 인정한다. |
| e2 | 추가 허용 | 미인정 | can we please get separate checks | 일상에서 쓰이는 다른 어순을 허용한다. |
| e3 | 수준과 주제 | 미지정 | 7 · biz | 추천 문항을 고를 때 난이도와 관심사를 반영한다. |
| e3 | 뉘앙스 | 한국인은 “I send email again”처럼 직역하기 쉬운데, 원어민은 “following up”이라고 짧게 써요. 재촉이 아니라 “확인차 다시 연락드려요”라는 부드러운 느낌이에요. | 이미 보낸 메일을 다시 언급할 때 쓰는 짧은 도입부예요. just를 붙여 재촉하는 느낌을 줄여요. | 화자 집단에 대한 일반화를 피하고 상황별 쓰임을 설명한다. |
| e3 | 팁 | “Did you get a chance to read my email?”을 뒤에 붙이면 더 자연스러워요. | 문장으로 쓰려면 맨 앞에 I’m을 붙이세요. 확인하고 싶은 내용을 on 뒤에 넣으면 돼요. | 실제로 붙여 쓸 수 있는 문장을 제안한다. |
| e4 | 수준과 주제 | 미지정 | 7 · biz | 추천 문항을 고를 때 난이도와 관심사를 반영한다. |
| e4 | 뉘앙스 | 한국인은 “Let’s talk about it later”로 직역하기 쉬운데, 회의에서는 “circle back”이 자주 쓰여요. “한 바퀴 돌아 다시 오자”는 이미지예요. | circle back은 잠시 미뤄 둔 화제로 다시 돌아오자는 뜻이에요. later 대신 after lunch처럼 시간을 정할 수도 있어요. | 화자 집단에 대한 일반화를 피하고 상황별 쓰임을 설명한다. |
| e4 | 응용 1 뜻 | 빙 돌아오다 | 다시 논의하다 (circle back) | 낱말이 결합된 상태의 의미를 설명한다. |
| e4 | 응용 1 추가 허용 | 없음 | come | 문맥에 어울리는 다른 답도 인정한다. |
| e5 | 수준과 주제 | 미지정 | 4 · daily | 추천 문항을 고를 때 난이도와 관심사를 반영한다. |
| e5 | 뉘앙스 | 한국인은 “Say loudly”로 직역하기 쉬운데, 원어민은 “speak up”을 써요. 목소리를 올려 달라는 부탁이에요. | 목소리를 키워 달라는 부탁이에요. 회의에서 speak up은 자기 의견을 내라는 뜻으로도 쓰여요. | 화자 집단에 대한 일반화를 피하고 상황별 쓰임을 설명한다. |
| e5 | 응용 1 뜻 | 말하다 | 더 크게 말하다 (speak up) | 낱말이 결합된 상태의 의미를 설명한다. |
| e6 | 수준과 주제 | 미지정 | 7 · daily | 추천 문항을 고를 때 난이도와 관심사를 반영한다. |
| e6 | 뉘앙스 | 한국인은 “I have a thing”으로 직역하기 쉬운데, 원어민은 “Something came up.”이라고 해요. 구체적으로 말하지 않아도 실례가 아니에요. | 갑자기 생긴 일을 구체적으로 밝히기 어려울 때 쓸 수 있어요. 약속을 바꾸려면 대안을 함께 제안해 보세요. | 화자 집단에 대한 일반화를 피하고 상황별 쓰임을 설명한다. |
| e7 | 수준과 주제 | 미지정 | 4 · travel | 추천 문항을 고를 때 난이도와 관심사를 반영한다. |
| e7 | 뉘앙스 | 한국인은 “Smaller size is?”처럼 직역하기 쉬운데, “Do you have this in a smaller size?”가 정석이에요. 색깔도 “in black”처럼 in을 써요. | 같은 상품의 다른 사이즈를 물을 때 in a smaller size를 붙여요. 색상을 바꿀 때도 in black처럼 말할 수 있어요. | 화자 집단에 대한 일반화를 피하고 상황별 쓰임을 설명한다. |
| e8 | 수준과 주제 | 미지정 | 7 · daily | 추천 문항을 고를 때 난이도와 관심사를 반영한다. |
| e8 | 뉘앙스 | 한국인은 “My throat is sick”으로 직역하기 쉬운데, 원어민은 “I have a sore throat”라고 해요. 기간은 “for three days”로 붙여요. | 며칠 전부터 지금까지 증상이 이어져서 I’ve had를 써요. for 뒤에는 아팠던 기간이 와요. | 화자 집단에 대한 일반화를 피하고 상황별 쓰임을 설명한다. |
| e8 | 예문 | I’ve had a headache since this morning. | My son woke up with a sore throat. | 연결 말하기에서도 같은 핵심 표현을 다른 상황에 적용한다. |
| e8 | 예문 번역 | 오늘 아침부터 머리가 아파요. | 아들이 자고 일어나더니 목이 아프대요. | 변경한 예문과 번역을 일치시킨다. |
| e8 | 응용 1 추가 허용 | 없음 | scratchy | 문맥에 어울리는 다른 답도 인정한다. |
| e8 | 추가 허용 | 미인정 | twice a day i take this medicine | 일상에서 쓰이는 다른 어순을 허용한다. |
| e9 | 수준과 주제 | 미지정 | 4 · travel | 추천 문항을 고를 때 난이도와 관심사를 반영한다. |
| e9 | 뉘앙스 | 한국인은 “I want check in”으로 직역하기 쉬운데, 공손한 “I’d like to ~”를 써요. 호텔에서는 예약 이름을 말하면 수속이 끝나요. | I’d like to는 하고 싶은 일을 공손하게 전하는 말이에요. check in은 숙소에 도착해 입실 수속을 밟는다는 뜻이에요. | 화자 집단에 대한 일반화를 피하고 상황별 쓰임을 설명한다. |
| e9 | 예문 | I’d like to check out at eleven. | Can we check in early? | 연결 말하기에서도 같은 핵심 표현을 다른 상황에 적용한다. |
| e9 | 예문 번역 | 11시에 체크아웃하고 싶습니다. | 조금 일찍 체크인할 수 있을까요? | 변경한 예문과 번역을 일치시킨다. |
| e9 | 응용 1 뜻 | 확인하다 | 입실 수속을 하다 (check in) | 낱말이 결합된 상태의 의미를 설명한다. |
| e9 | 응용 2 번역 | 예약은 김준세 이름으로 되어 있어요. | 예약은 김 씨 이름으로 되어 있어요. | 영문에 없는 이름을 빼고 성만 남긴다. |
| e10 | 수준과 주제 | 미지정 | 4 · travel | 추천 문항을 고를 때 난이도와 관심사를 반영한다. |
| e10 | 뉘앙스 | 한국인은 “Where is station?”으로 직역하기 쉬운데, 길을 물을 땐 “How do I get to ~?”가 자연스러워요. 방향과 방법을 묻는 말이에요. | 위치만 알고 싶다면 Where’s the station?이라고 물어요. How do I get to는 가는 방법까지 묻는 말이에요. | 화자 집단에 대한 일반화를 피하고 상황별 쓰임을 설명한다. |
| e10 | 응용 1 추가 허용 | 없음 | go | 문맥에 어울리는 다른 답도 인정한다. |
| e11 | 수준과 주제 | 미지정 | 7 · biz | 추천 문항을 고를 때 난이도와 관심사를 반영한다. |
| e11 | 뉘앙스 | 한국인은 “Thank you very much”만 쓰기 쉬운데, 원어민은 “I appreciate it”을 자주 써요. 격식 있는 자리에서 특히 좋아요. | 상대가 도와준 일에 감사를 표하는 말이에요. appreciate 뒤에 your help처럼 고마운 이유를 바로 넣어요. | 화자 집단에 대한 일반화를 피하고 상황별 쓰임을 설명한다. |
| e11 | 응용 1 추가 허용 | 없음 | value | 문맥에 어울리는 다른 답도 인정한다. |
| e12 | 수준과 주제 | 미지정 | 4 · biz | 추천 문항을 고를 때 난이도와 관심사를 반영한다. |
| e12 | 뉘앙스 | 한국인은 “I’m sorry to reply late”로 직역하기 쉬운데, “sorry for the late reply”가 굳어진 표현이에요. | 메일 답장이 늦었을 때 첫머리에 쓸 수 있는 사과예요. for 뒤에 늦어진 일을 나타내는 명사구가 와요. | 화자 집단에 대한 일반화를 피하고 상황별 쓰임을 설명한다. |
| e12 | 응용 1 추가 허용 | 없음 | delayed | 문맥에 어울리는 다른 답도 인정한다. |
| e13 | 수준과 주제 | 미지정 | 7 · biz | 추천 문항을 고를 때 난이도와 관심사를 반영한다. |
| e13 | 뉘앙스 | 한국인은 “I disagree”로 직역하기 쉬운데, 회의에서는 “I see your point”로 먼저 인정한 뒤 반대를 말해요. 훨씬 부드러워요. | 상대의 요점을 이해했다는 뜻이에요. 그 의견에 꼭 동의한다는 의미는 아니어서 뒤에 다른 관점을 덧붙여도 좋아요. | 화자 집단에 대한 일반화를 피하고 상황별 쓰임을 설명한다. |
| e14 | 수준과 주제 | 미지정 | 7 · daily | 추천 문항을 고를 때 난이도와 관심사를 반영한다. |
| e14 | 뉘앙스 | 한국인은 “I’m busy”로 직역하기 쉬운데, 원어민은 “I’m tied up”이라고 해요. “일이 묶여 있다”는 이미지라 부드러워요. | tied up은 다른 일에 매여 시간을 내기 어렵다는 뜻이에요. I’d love to로 먼저 고마운 마음을 전할 수 있어요. | 화자 집단에 대한 일반화를 피하고 상황별 쓰임을 설명한다. |
| e14 | 팁 | 다음 약속을 붙이면 거절이 훨씬 좋아 보여요. “Let’s go together next time.” | 다음에 함께하고 싶다면 Let’s go together next time.이라고 덧붙여 보세요. | 실제로 붙여 쓸 수 있는 문장을 제안한다. |
| e14 | 응용 1 번역 | 그날은 일이 있어서 어려울 것 같아요. | 가고 싶지만 그날은 일이 있어서 어려울 것 같아요. | 영문의 의미 전체를 전달한다. |
| e14 | 응용 1 뜻 | 묶인 | 다른 일로 바쁜 (tied up) | 낱말이 결합된 상태의 의미를 설명한다. |
| e14 | 응용 1 추가 허용 | 없음 | booked | 문맥에 어울리는 다른 답도 인정한다. |
| e14 | 추가 허용 | 미인정 | next time let’s go together · let’s go next time together | 일상에서 쓰이는 다른 어순을 허용한다. |

## 추가한 문법 50개

| ID | 문법 | 새 문장 | 우리말 |
| --- | --- | --- | --- |
| g101 | 일반동사 현재 부정 | I don’t drink coffee. | 나는 커피를 마시지 않아. |
| g102 | 과거진행과 과거시제 | I was cooking when you called. | 네가 전화했을 때 나는 요리 중이었어. |
| g103 | 조동사로 허락 구하기 | May I sit here? | 여기 앉아도 될까요? |
| g104 | 현재완료와 횟수 | I have been to Jeju twice. | 나는 제주도에 두 번 가 봤어. |
| g105 | 조동사로 현재 상황 추측 | He might be driving now. | 그는 지금 운전 중일지도 몰라. |
| g106 | 과거의 예정 | I was about to leave. | 막 나가려던 참이었어요. |
| g107 | 조동사로 과거의 가능성 표현 | We could have missed the train. | 우리 기차를 놓칠 수도 있었어. |
| g108 | 조동사와 수동태 | This ticket cannot be refunded. | 이 표는 환불이 안 됩니다. |
| g109 | 현재완료 수동태 | My flight has been canceled. | 제 항공편이 취소됐습니다. |
| g110 | 가정법 과거완료 | If I had known, I would have called you. | 알았더라면 내가 너한테 전화했을 텐데. |
| g111 | 미래완료진행 | By June, I will have been working here for a year. | 6월이면 여기서 일한 지 일 년이 돼요. |
| g112 | 과거완료진행 | We had been waiting for an hour when the doctor arrived. | 의사가 왔을 때 우리는 한 시간째 기다리고 있었어. |
| g113 | 전치사와 이동 방향 | Get off the elevator and turn left. | 엘리베이터에서 내려서 왼쪽으로 도세요. |
| g114 | 전치사 across from | The bank is across from the post office. | 은행은 우체국 맞은편에 있어요. |
| g115 | 전치사와 교통수단 | Let’s go to Busan by train. | 우리 기차로 부산에 가자. |
| g116 | 전치사와 기다리는 대상 | Who are you waiting for? | 누구 기다리고 있어? |
| g117 | 접속사 before | Check your address before you pay. | 결제하기 전에 주소를 확인하세요. |
| g118 | 전치사와 재료 | This table is made of recycled wood. | 이 탁자는 재활용 목재로 만들어졌어요. |
| g119 | 전치사와 책임 | Who is in charge of this project? | 이 프로젝트는 누가 담당하나요? |
| g120 | 전치사와 사과 | I apologize for being late. | 늦어서 죄송해요. |
| g121 | 접속사 whether | I don’t know whether she will come or not. | 그녀가 올지 안 올지 모르겠어. |
| g122 | 전치사와 기한의 범위 | You will receive a reply within two business days. | 영업일 기준 이틀 안에 답장을 받으실 거예요. |
| g123 | 접속사와 조건 | You can borrow my car as long as you drive carefully. | 네가 조심해서 운전한다면 내 차를 빌려도 돼. |
| g124 | 접속사와 대비 | I work from home, whereas my younger brother goes to the office. | 나는 집에서 일하는 반면 남동생은 회사에 출근해. |
| g125 | 의문사와 가격 | How much are these postcards? | 이 엽서들은 얼마인가요? |
| g126 | 어순과 소유대명사 | This umbrella is mine. | 이 우산은 내 거야. |
| g127 | 빈도부사의 위치 | I rarely skip breakfast. | 나는 아침 식사를 거의 거르지 않아. |
| g128 | 의문사 주어 | Who made these cookies? | 누가 이 쿠키를 만들었어? |
| g129 | to부정사와 부탁 | I asked my coworker to swap shifts. | 동료에게 교대 근무를 바꿔 달라고 부탁했어. |
| g130 | 동명사와 제안 | She suggested taking a taxi. | 그녀는 택시를 타자고 제안했어. |
| g131 | 분리되는 구동사 | Can I try it on? | 그거 입어 봐도 돼요? |
| g132 | 간접의문문과 시간 | Could you tell me what time the last train leaves? | 막차가 몇 시에 출발하는지 알려 주시겠어요? |
| g133 | 사역동사와 수리 의뢰 | I had my phone screen repaired yesterday. | 어제 휴대폰 화면을 수리 맡겨서 고쳤어. |
| g134 | 관계대명사와 생략 | The restaurant that you recommended has closed. | 네가 추천한 식당이 문을 닫았어. |
| g135 | 관계대명사와 부연 설명 | My older sister, who lives in London, is coming to visit. | 런던에 사는 우리 언니가 놀러 와요. |
| g136 | only 부사절 도치 | Only when I got home did I realize I’d lost my keys. | 집에 와서야 열쇠를 잃어버린 걸 알았어. |
| g137 | 가정법 조건절 도치 | Had I had more time, I would have stayed there longer. | 시간이 더 있었더라면 그곳에 더 머물렀을 거예요. |
| g138 | 셀 수 있는 명사의 복수 | I need two tickets. | 표 두 장이 필요해요. |
| g139 | 소유격 its | The puppy is wagging its tail. | 강아지가 꼬리를 흔들고 있어. |
| g140 | 부가의문문 | You like spicy food, don’t you? | 넌 매운 음식 좋아하지? |
| g141 | 셀 수 없는 luggage | Where is my luggage? | 내 짐은 어디에 있나요? |
| g142 | 타동사 discuss | Let’s discuss the budget. | 예산을 논의해 봅시다. |
| g143 | 빌리다와 빌려주다 | Could I borrow your charger? | 충전기 좀 빌릴 수 있을까요? |
| g144 | listen과 hear | I listen to music on the bus. | 나는 버스에서 음악을 들어. |
| g145 | 타동사 explain | Could you explain this rule to me? | 이 규칙을 저에게 설명해 주시겠어요? |
| g146 | 동명사와 하던 일 중단 | He stopped texting while driving. | 그는 운전하면서 문자 보내는 걸 그만뒀어. |
| g147 | 동명사와 기억 | I remember locking the door. | 문을 잠근 기억이 나. |
| g148 | 비교급 수식 | It was much more expensive than I expected. | 생각보다 훨씬 비쌌어. |
| g149 | 수량 표현과 수 일치 | The number of applicants has increased. | 지원자 수가 늘었어요. |
| g150 | 주장과 제안의 동사 형태 | The team leader insisted that every team member attend. | 팀장님은 모든 팀원이 참석해야 한다고 요구했어. |

## 추가한 실전 표현 46개

| ID | 상황 | 새 표현 | 다른 상황의 예문 |
| --- | --- | --- | --- |
| e15 | 상황을 보고 결정하기 | I’ll play it by ear. | If it rains, let’s play it by ear. |
| e16 | 초대를 다음으로 미루기 | I’ll take a rain check. | Can I take a rain check on dinner? |
| e17 | 계산을 자청하기 | This one is on me. | Lunch is on me today. |
| e18 | 다 먹은 접시 치워 달라고 하기 | I’m done with this. | Are you done with the printer? |
| e19 | 잠깐 기다려 달라고 하기 | Give me a second. | Give me a second to find the file. |
| e20 | 볼일 보러 나가기 | I need to run a few errands. | I’ll run some errands before work. |
| e21 | 예정보다 늦는다고 알리기 | I’m running a little late. | The train is running ten minutes late. |
| e22 | 처음 해 보는 일 제안하기 | Let’s give it a shot. | I’ve never skated, but I’ll give it a shot. |
| e23 | 분위기 파악하기 | Try to read the room. | A good host knows how to read the room. |
| e24 | 환승할 역 묻기 | Where should I change trains? | We need to change trains twice. |
| e25 | 자리 사용 여부 묻기 | Is this seat taken? | Sorry, both seats are taken. |
| e26 | 수하물 찾는 곳 묻기 | Where is baggage claim? | I’ll meet you at baggage claim. |
| e27 | 기내 반입 확인하기 | Can I bring this on board? | Are snacks available on board? |
| e28 | 택시에서 하차 요청하기 | Could you drop me off here? | I’ll drop you off at the hotel. |
| e29 | 예약 없이 들어갈 수 있는지 묻기 | Do you take walk-ins? | They don’t take walk-ins on weekends. |
| e30 | 추가 요금 확인하기 | Is there an extra charge for that? | There’s no extra charge for delivery. |
| e31 | 호텔 방을 바꿔 달라고 하기 | Could we switch rooms? | We had to switch rooms because of the noise. |
| e32 | 숙소에 짐 맡기기 | Could you hold on to our bags for us? | Please hold on to your receipt. |
| e33 | 회의에 참여 가능한지 묻기 | Can you make it to the meeting? | I won’t be able to make it to lunch. |
| e34 | 파일 다시 보내 달라고 하기 | Could you send it again? | The link expired. Can you send it again? |
| e35 | 확인한 뒤 연락하겠다고 하기 | I’ll get back to you shortly. | Can I get back to you tomorrow? |
| e36 | 진행 상황 알려 달라고 하기 | Please keep me posted. | I’ll keep you posted on the repairs. |
| e37 | 서로 이해한 내용 확인하기 | Are we on the same page? | Let’s make sure we’re on the same page. |
| e38 | 현실적인 일정을 제안하기 | That might be a bit of a stretch. | Friday is a bit of a stretch for us. |
| e39 | 안건을 차근히 살펴보기 | Let’s go over the agenda. | Could we go over the numbers together? |
| e40 | 필요한 곳에 의견 보태기 | I’d like to weigh in on this. | Can you weigh in on the design? |
| e41 | 논의를 마무리하기 | Let’s wrap this up. | Can we wrap up by five? |
| e42 | 상대에게 다음 결정 맡기기 | The ball is in their court. | The ball is in your court now. |
| e43 | 친구의 안부 묻기 | How have you been? | How have you been since the move? |
| e44 | 친구를 도와주겠다고 하기 | Do you need a hand? | I need a hand with these boxes. |
| e45 | 서운했던 마음 전하기 | I felt left out. | I sometimes feel left out at work. |
| e46 | 말실수 사과하기 | I didn’t mean to hurt you. | I didn’t mean to interrupt. |
| e47 | 한시름 놓았다고 하기 | What a relief! | What a relief to hear you’re safe! |
| e48 | 감정을 털어놓고 싶을 때 | I need to get this off my chest. | It felt good to get that off my chest. |
| e49 | 자책하는 친구 다독이기 | Don’t be too hard on yourself. | I’ve been too hard on myself lately. |
| e50 | 친구에게 의지해도 된다고 하기 | You can count on me. | I know I can count on you. |
| e51 | 먼저 가라고 양보하기 | After you, please. | No, please, after you. |
| e52 | 상대의 제안 수락하기 | That works for me. | Would Friday work for you? |
| e53 | 모르겠다고 편하게 말하기 | I have no idea. | I have no idea where he went. |
| e54 | 헷갈린 두 이름 구분하기 | I mixed up their names. | I always mix up those two stations. |
| e55 | 한 가지 선택에 마음이 기울 때 | I’m leaning toward the second option. | I’m leaning toward staying home. |
| e56 | 이해가 됐다고 말하기 | That makes sense now. | Your explanation makes sense. |
| e57 | 오해하지 말아 달라고 하기 | Don’t get me wrong. | Don’t get me wrong. I love the idea. |
| e58 | 잘못 들었는지 확인하기 | Did I hear you right? | If I heard you right, we’re leaving at six. |
| e59 | 실마리를 찾은 친구 격려하기 | You might be onto something. | I think we’re onto something here. |
| e60 | 취향에 맞지 않는다고 하기 | Horror movies aren’t really my thing. | Camping isn’t really my thing. |
