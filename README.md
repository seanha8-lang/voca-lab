# 보카랩 V2.5.0

빌드 과정이 없는 정적 웹 앱입니다. GitHub Pages의 하위 경로에서도 HTML, 스타일, 스크립트, 음원을 상대 경로로 읽습니다.

## 운영 데이터와 분리한 미리보기

저장소 루트에서 실행합니다. Python 3.12 표준 라이브러리만 사용합니다.

```sh
python3 tests/export_preview.py /tmp/vocalab-v23
python3 -m zipfile -e /tmp/vocalab-v23/vocalab-preview.zip /tmp/vocalab-v23/site
python3 -m http.server 3721 --bind 127.0.0.1 --directory /tmp/vocalab-v23/site
```

- [처음부터 학습](http://127.0.0.1:3721/)과 [상점 체험](http://127.0.0.1:3721/#shop)은 각각 새 탭에서 여세요. 같은 탭에서 주소 뒤의 `#shop`만 바꾼 경우 새로고침하세요. 상점은 처음에 데모용 3,000골드를 지급하고 ‘동물’에서 시작합니다. 일반 학습, 상점 체험, 기존 사용자의 저장 키를 서로 분리했습니다.
- 내보낸 파일에서는 Supabase 통신을 차단합니다. 실제 친구·대결·리그 서버는 연결되지 않습니다. 원본 저장소를 직접 서비스하면 기존 `js/api.js` 설정으로 프로필과 점수가 동기화되므로 격리 테스트에는 위 미리보기를 사용하세요.
- 함께 생성된 `preview.html`은 미디어와 글꼴을 내장한 단일 HTML입니다. 서비스 워커 없이 브라우저에서 열 수 있습니다. 파일 주소의 마이크·저장소 제한이 있으면 위 로컬 서버를 사용하세요. 주소 끝에 `#home`, `#talk`, `#commute`, `#shadow`, `#review`, `#voice`를 붙여 새 탭에서 해당 화면으로 바로 갈 수 있습니다.

## V2.5.0 영어 해설 음원·성우 선택·스포일러 제거

- **해설의 영어 문장이 모두 녹음으로 재생됩니다.** 더보기의 비교·추가 예문·실전 팁에 나오는 영어 3,635개가 `data/term-audio.js`·`data/dictionary.js`에 없어 기기 음성으로 넘어가던 문제를 고쳤습니다. `en-US-JennyNeural`(rate -6%, 22.05 kHz mono 32 kbps)로 `clips/explain/`에 만들고 `data/explain-audio.js`에 대응표를 두었습니다. 이제 `explanationSteps()`가 만드는 영어·한국어 문장 중 음원이 없는 문장은 0개입니다. iOS 사파리·홈화면 앱에서 영어 mp3 뒤에 기기 음성이 막히거나 2~6초를 기다리던 끊김이 사라집니다.
- **한영 전환을 다듬었습니다.** `js/audio.js`는 다음 문장의 mp3를 미리 받아 두고(최대 6개), 구두점·공백만 다른 문장도 같은 녹음을 찾도록 `clipKeys()`로 후보 키를 넓혔습니다. `termClip()`은 사전 음원 → 해설 음원 순서로 찾습니다.
- **답을 고르기 전에는 정답 음성을 들려주지 않습니다.** 어휘 학습과 문법 학습의 문제 화면에서 `듣기` 버튼을 없앴습니다. 받아쓰기(`dictation`)의 `문장 듣기`는 문제를 푸는 데 필요하므로 그대로 두었고, 답을 고른 뒤의 `해설 듣기`·`영어 문장 듣기`도 그대로입니다.
- **한국어 내레이션 성우를 고릅니다.** 마이 → 음성 학습 · 해설 → `한국어 내레이션 성우`에서 선희(여성, 기본)·인준(남성)·현수(남성)를 선택합니다. 세 성우는 같은 문장 목록과 같은 파일 이름을 쓰고 폴더만 달라(`clips/ko/`, `clips/ko-injoon/`, `clips/ko-hyunsu/`) `data/ko-audio.js` 하나로 경로를 만듭니다. 성우당 9,286문장입니다.
- **새 버전이 바로 적용됩니다.** `sw.js`에 `self.skipWaiting()`을 넣고 캐시 버전을 `v2.5.0`으로 올렸습니다. `js/app.js`는 이미 워커가 있던 탭에서 `controllerchange`가 오면 한 번 새로고침합니다.
- 새 검사: `node --test tests/*.test.cjs`, `python3 tests/voices_browser.py`, `python3 tests/audit_explanation_audio.py`, `python3 tests/ko_audio_browser.py`. 음원 생성기는 `tests/generate_explain_audio.py`(영어 해설)와 `tests/generate_ko_audio.py --voice injoon|hyunsu`(추가 성우)입니다.

## V2.4.0 어휘 빈칸과 한국어 내레이션

- 어휘 학습·복습은 상황이 바뀌어도 **정답 어휘 자리만 빈칸**으로 물어봅니다. 문장 전체 영작·받아쓰기·말하기·어순·뜻 고르기는 어휘 문제에서 더 나오지 않고, 이미 있던 유사 표현 선택과 대화 빈칸은 그대로 둡니다. 복습 상황이 문장 전체로 적혀 있으면 그 문장 안에서 어휘 자리를 다시 찾아 빈칸으로 만듭니다(`js/practice.js`). [상황과 형식](docs/practice.md)
- **해설 듣기의 한국어도 미리 녹음한 MP3**로 재생합니다. 세련된 여성 표준 한국어 음성 `ko-KR-SunHiNeural`(rate -3%, 22.05 kHz mono 32 kbps)로 어휘 학습·문법 학습·오늘의 표현의 한국어 해설 9,286문장을 `clips/ko/`에 만들고 `data/ko-audio.js`에 대응표를 두었습니다. 기기 음성이 막히던 iOS 사파리·홈화면 앱에서도 영어와 같은 방식으로 재생됩니다. [한국어 음성 해설](docs/narration.md)
- 새 검사: `node --test tests/ko-audio.test.cjs`, `python3 tests/ko_audio_browser.py`, `python3 tests/practice_browser.py`. 음원 생성기는 `tests/generate_ko_audio.py`입니다.

## V2.3.1 해설과 음성 답변

- 문제 입력란 옆의 중복 마이크를 제거했습니다. 음성 답변으로 인식한 내용도 제출 전에 고쳐 쓸 수 있습니다.
- 정답 문장과 해석, 핵심 표현과 뉘앙스는 바로 보여 줍니다. 더보기를 열면 비교와 추가 예문, 원래 문항의 실전 팁을 볼 수 있습니다. [이전 버전 비교](docs/feedback-audit.md)에 복습에서 누락된 항목과 검사 방법을 정리했습니다.
- [해설 플레이어](docs/narration.md)는 같은 설명을 문장별로 읽습니다. 한국어는 기기 음성을 고르거나 자동 선택할 수 있습니다. [한국어 합성 서비스 검토](docs/tts-options.md)에 비용 계산 예시와 도입 조건이 있습니다.

## V2.3에서 시작하기

- **홈**은 기기 날짜와 목표, 실제 복습 및 오답 기록을 이용합니다. [아침 학습과 선택형 알림](docs/morning.md)의 예약 서버는 기본으로 연결되지 않습니다. 서버 주소와 VAPID 키를 설정한 환경에서 사용자가 구독해야 앱이 닫혔을 때 알림을 보낼 수 있습니다.
- **학습과 복습**은 510개 원래 ID 안에서 2,148개 상황과 8가지 연습 방식을 순환합니다. [상황별 문제](docs/practice.md)와 [취약도 기준](docs/insights.md)을 확인하세요. 처음에는 검토 후 채점하고 해설 버튼을 눌렀을 때만 설명을 읽습니다.
- **말하기**에서 7초 영어, 파형 위의 구간 반복과 쉐도잉, 출퇴근 자동 듣기, 바로 배운 표현, 상황별 연습을 선택합니다. [쉐도잉과 로컬 녹음](docs/shadow.md), [음성 전용 학습과 자동 듣기](docs/voice-v23.md)에서 조작법과 지원 범위를 확인하세요.
- **마이 → 음성 학습 · 해설 설정**에서 입력 방법과 속도, 자동 채점, 해설 언어, 반복과 진행 방식을 조절합니다. [음성 인식 동의와 처리](docs/recognition.md), [해설 규칙](docs/narration.md)을 참고하세요. 키보드가 대체 수단입니다.
- **모범 발음**은 말하기 460문항과 쉐도잉 전용 예문에 한 화자의 사전 생성 음원을 사용합니다. V2.2의 원래 음원 파일은 유지했습니다. 대사와 경로는 [음원 대응표](docs/speech-audio.csv)에 있습니다. V2.3의 일괄 생성기는 `tools/build-speech.py`입니다.
- [동일한 시드로 비교한 30일·90일 결과](docs/v23-verification.md)에는 일일 학습 수, 전날 오답, 대기 수와 실제로 본 서로 다른 문장 수를 기록했습니다.

## V2.2 변경 이력

- 복습은 같은 항목 ID를 유지한 채 상황·문장·문제 형식을 바꿔 냅니다. 어휘 300·문법 150·실전 표현 60 모두에 검토한 변형이 있고, 직전 상황을 피하고 아직 보지 않은 상황을 먼저 고릅니다. `data/review-variants.js`, `tests/variants_check.py`, `tests/variants_browser.py`.
- 말하기 460문항 전부에 검토한 허용 답안이 있습니다. 조동사·get/have·please·축약형 차이는 같은 뜻으로 인정하고, 부정 반전·역할 교체·조사 누락은 따로 안내합니다. `data/speech-accepted.js`, `tests/speaking_grade_browser.py`.
- 말하기 모범 답안 460개가 모두 한 화자 녹음으로 재생됩니다. `tests/generate_speech_audio.py`, `tests/audio_browser.py`.
- 상점 캐릭터 탭 순서를 동물 → 피부 → 눈 → 표정 → 모자 → 의상 → 등 장식 → 소품 → 배경 → 세트로 맞췄습니다. `tests/shop_order_browser.py`.

## 검증

Node.js 24와 Python 3.12, Python Playwright와 Chromium을 사용합니다. 브라우저 테스트는 임시 로컬 주소에서 Supabase에 테스트용 응답을 보냅니다. 시스템 Chromium이 없으면 `python3 -m playwright install chromium`으로 설치하거나 `CHROMIUM` 환경 변수에 실행 파일 경로를 지정하세요.

```sh
node --test tests/*.test.cjs
node tests/validate-content.cjs
python3 tests/browser_smoke.py
python3 tests/adaptive_browser.py
python3 tests/grading_browser.py
python3 tests/search_browser.py
python3 tests/shop_browser.py
python3 tests/shop_order_browser.py
python3 tests/variants_check.py
python3 tests/variants_browser.py
python3 tests/speaking_grade_browser.py
python3 tests/audio_browser.py
python3 tests/model_audio_browser.py
python3 tests/morning_browser.py
python3 tests/insights_browser.py
python3 tests/practice_browser.py
python3 tests/narration_browser.py
python3 tests/feedback_browser.py
python3 tests/shadow_browser.py
python3 tests/recognition_browser.py
python3 tests/listening_browser.py
python3 tests/simulate_browser.py . --goals 10 --scenarios seed80 --days 90
```

브라우저 검사는 순차 실행을 권장합니다. `V23_SCREENS`, `VOCA_CAPTURE`, `NARRATION_SCREENS`, `VOCA_SHOTS`를 출력 폴더로 설정하면 비교 스크린샷을 저장할 수 있습니다. 알림 서버 테스트는 `server/morning`에서 `npm ci --ignore-scripts` 후 `npm test`로 실행합니다. 실제 외부 발송은 하지 않습니다.

아래 명령은 기존 파일이나 브랜치를 변경하지 않고 두 버전을 비교합니다. 서비스 워커 업데이트 검사는 구버전 탭을 닫고 새 워커가 활성화될 때까지 기다립니다.

```sh
before=$(mktemp -d)
git archive 3e9b26c253db03cb46e111530febffaf3badf2d7 | tar -x -C "$before"
python3 tests/upgrade_browser.py --baseline "$before"
python3 tests/render_shop.py /tmp/vocalab-v23/screens --baseline "$before"
node tests/validate-content.cjs --baseline "$before" --audio-list /tmp/vocalab-v23/audio-needed.csv
TZ=Asia/Seoul node tests/simulate.cjs "$before" /tmp/vocalab-v23/baseline
TZ=Asia/Seoul node tests/simulate.cjs . /tmp/vocalab-v23/adaptive
```

## 학습 규칙

- `data/learning-config.js`의 기본 복습 비율은 40%입니다. 기한이 지난 날짜, 대기량, 오답과 향후 복습량에 따라 목표 안에서 늘립니다. 전날 오답을 우선 제시하고 오래 밀린 문항의 자리도 남깁니다. [30일·90일 실험과 설정](docs/adaptive.md)을 참고하세요.
- 같은 ID는 기기 현지 날짜 기준으로 하루 한 번만 목표와 보상에 반영합니다. 한 어휘의 다른 상황 복습과 한 실전 표현의 두 연습은 각각 원래 ID를 공유합니다. 자연스러운 대안은 재시도할 수 있습니다. [채점 방식과 데이터 검사](docs/grading.md)에 예시가 있습니다.
- 정답 공개와 건너뛰기는 다음 날 복습 대상이며 목표와 보상에서 제외합니다. 첫 체험은 기록을 남기지 않는 연습입니다. `vl.resume.*`에 일반 세트의 진행과 입력을 저장합니다. 자정에 날짜가 바뀐 세트는 종료합니다. 대결, 말하기, 체험은 이어하기 대상에서 제외합니다.
- 말하기는 각 문항에서 인식된 응답 또는 ‘직접 말했어요’와 유효한 자기 평가가 있어야 세트가 완료됩니다. 선택한 한 문항 연습도 세트로 처리하며, 하루 첫 유효 세트에만 5골드를 줍니다. 자기 평가는 자동 판정 성공과 별도로 기록합니다. [말하기 판정과 기존 36문항 검수](docs/speech-review.md)에 이전 기록 처리 방식을 정리했습니다.
- 학습 탭에서 한국어·영어로 어휘 300개, 문법 150개, 실전 표현 60개, 독립 말하기 100개와 연결 말하기 360개를 검색할 수 있습니다. 문항별 변경은 [기존 어휘](docs/vocabulary-review.md), [신규 어휘](docs/vocabulary-new.md), [문법·실전 표현](docs/grammar-expression-review.md)에 기록했습니다.
- `js/storage.js`의 마이그레이션은 기존 `vl.*` 키를 유지합니다. 이전 버전에서 저장하지 않은 과거 말하기 날짜는 복구할 수 없습니다. 데이터는 브라우저와 사이트 주소별로 분리됩니다.

## 피팅과 구매

- `js/wardrobe.js`가 같은 레이어로 단품과 착용 그림을 만듭니다. `js/mascot.js`의 동물별 기준점과 개별 보정값으로 위치를 정합니다. 모자와 소매, 손 소품은 머리나 팔의 움직임을 따릅니다.
- 세트 미리보기는 보고 있는 동물과 미포함 슬롯을 유지합니다. 실제 구매는 저장된 캐릭터에 구성품만 적용합니다. 일부 보유 시 기존 세트 가격을 그대로 안내하고, 전체 보유 시 재구매 없이 장착할 수 있습니다. 보유 필터와 초기화는 저장된 소유권을 바꾸지 않습니다.
- `tests/render_shop.py`는 두 버전의 390px 화면, 네 동물과 41상품의 착용 비교표, 모션 중간 장면을 PNG로 만듭니다. `tests/shop_browser.py`가 폭 320~1366px의 조작, 결제와 복원, SVG 참조, 모션을 확인합니다.
- 새 파일은 `index.html`의 의존 순서와 `sw.js`의 캐시 목록에 모두 반영하고 릴리스마다 캐시 버전을 올립니다. 앱의 정적 파일만 미리 저장합니다. 녹음이 없거나 오프라인인 경우 기기 음성 합성을 사용합니다.

## 지표와 서버

- `Analytics.events()`에서 최근 1,200건을 확인합니다. `await Analytics.flush(send)`는 전송 함수가 성공한 경우에만 해당 이벤트를 큐에서 지웁니다. 전송 함수는 서버 거부 시 예외를 반환해야 합니다. 기본 자동 전송은 없습니다.
- `supabase/migrations/202612130001_learning_events.sql`은 검토용입니다. 서버가 사용자 권한과 이벤트 유형, 세부 항목의 자료형, 길이, 허용 값을 검증하고 이벤트 ID별로 한 번만 저장하도록 구현한 뒤 적용합니다. 서버 전용 키를 브라우저에 두지 않습니다.
- `vl_daily_metrics`는 이벤트가 있는 고유 설치 수와 복습·말하기 시작 비율, 완료한 세트의 평균 시간과 실제 답한 문제 비율을 제공합니다. 같은 세트를 재개하면 기존 세트 ID를 씁니다.
- `vl_first_lesson_metrics`는 온보딩을 시작한 설치 중 첫 세트를 끝낸 비율입니다. `vl_learning_retention`은 첫 학습일에 따라 묶고 정확히 1일, 7일, 30일 후 문제 풀이 또는 말하기를 완료한 비율을 집계합니다. 계정 간 기기 통합이 필요하면 서버에서 계정별 가명 ID에 연결해야 합니다.
- 학습 알림은 사용자가 켤 때만 권한을 요청합니다. 예약 발송에는 Web Push 구독과 서버 스케줄러가 필요합니다.
