// Keep opt-in settings separate from microphone consent and saved lessons.
const VOICE_OPTIONS = {
  input: ['both', 'keyboard', 'voice'],
  autoGrade: [false, true],
  handsFree: [false, true],
  seconds: [7, 5, 10, 15, 0],
  advance: [true, false],
  answerAudio: [true, false],
  echo: [1, 0, 2, 3],
  englishRate: [1, 0.5, 0.75, 0.9, 1.25],
  koreanRate: [1, 0.5, 0.75, 0.8, 0.9, 1.1, 1.2, 1.25, 1.5],
  koreanVoice: ['sunhi', 'injoon', 'hyunsu'],
  explain: [true, false],
  narrate: ['manual', 'wrong', 'all'],
  korean: [true, false],
  detail: ['brief', 'full'],
  repeats: [1, 2, 3, 4, 5, 10],
};
function voicePrefs() {
  const saved = readJSON('vl.voice.v23') || {};
  return Object.fromEntries(
    Object.entries(VOICE_OPTIONS).map(([name, options]) => [
      name,
      options.includes(saved[name]) ? saved[name] : options[0],
    ])
  );
}
// 선희는 기본값이므로 저장된 이름이 없을 때도 이 성우를 씁니다.
const KO_VOICE_LABEL = {
  sunhi: '선희 · 여성 (기본)',
  injoon: '인준 · 남성',
  hyunsu: '현수 · 남성',
};
function setVoicePref(key, value) {
  if (!Object.hasOwn(VOICE_OPTIONS, key)) return;
  const normalized = VOICE_OPTIONS[key].find((x) => String(x) === String(value));
  if (normalized === undefined) return;
  LS.set('vl.voice.v23', JSON.stringify({ ...voicePrefs(), [key]: normalized }));
  if (S.screen === 'voice') {
    render();
    document.getElementById('vp-' + key)?.focus({ preventScroll: true });
  }
}
function voiceSelect(key, label, choices) {
  const selected = voicePrefs()[key];
  return `<label class="vp-field"><span>${esc(label)}</span>
    <select id="vp-${key}" onchange="setVoicePref('${key}',this.value)">
    ${choices.map(([k, name]) => `<option value="${esc(String(k))}" ${k === selected ? 'selected' : ''}>${esc(name)}</option>`).join('')}
    </select></label>`;
}
function voiceSettings() {
  const pref = voicePrefs();
  const onOff = [
    [true, '켜기'],
    [false, '끄기'],
  ];
  const privacy = voiceConsented()
    ? '<button class="voice-link" onclick="voiceRevoke();render()">음성 인식 동의 철회</button>'
    : '<p>첫 음성 답변 전에 동의를 받아요. 마이크 권한은 그때 요청해요.</p>';
  return `<main class="wrap voice-settings">
   <div class="nav"><button class="iconbtn" onclick="goTab('my')" aria-label="마이로 돌아가기">${ic('back', 20)}</button><h1>음성 학습 · 해설</h1></div>
   <section class="surface">
    <h2>${ic('mic', 20)} 답변 방식</h2>
    ${voiceSelect('input', '기본 입력', [
      ['keyboard', '키보드'],
      ['voice', '음성'],
      ['both', '둘 다'],
    ])}
    ${voiceSelect('autoGrade', '음성 답변 채점', [
      [false, '확인 후 채점'],
      [true, '자동 채점'],
    ])}
    ${voiceSelect(
      'seconds',
      '답변 제한 시간',
      [5, 7, 10, 15, 0].map((n) => [n, n ? n + '초' : '제한 없음'])
    )}
    ${voiceSelect('advance', '답변 후 자동 진행', onOff)}
    <p>자동 진행은 음성 자동 채점과 음성 전용 학습에 적용돼요. 인식이 불확실하면 직접 확인해 주세요.</p>
   </section>
   <section class="surface">
    <h2>${ic('play', 20)} 음성 전용 학습</h2>
    ${voiceSelect('handsFree', '문제에서 시작 버튼 표시', onOff)}
    ${voiceSelect('answerAudio', '정답 음성 재생', onOff)}
    ${voiceSelect(
      'echo',
      '정답 따라 말하기',
      [0, 1, 2, 3].map((n) => [n, n + '회'])
    )}
    <p>전용 학습을 시작하면 문제를 읽고 신호음 뒤에 답을 들어요. 확실하게 인식된 답은 자동으로 채점해요. 화면이 꺼지면 마이크가 멈춰요.</p>
    ${pref.handsFree ? '<button class="voice-link" onclick="startHandsFree()">오늘의 음성 학습 시작 ' + ic('chev', 18) + '</button>' : ''}
   </section>
   <section class="surface"><h2>${ic('speaker', 20)} 음성 해설</h2>${narrationSettings()}
   <p>음성 전용 학습에서는 자동 해설이 수동이어도 해설을 들려줘요. 기기 음성은 브라우저와 설치된 언어에 따라 달라져요.</p>
   </section>
   <section class="surface"><h2>내 목소리와 개인정보</h2>
   <p>영어 답변은 브라우저가 인식하며 기기 설정에 따라 외부 서버에서 처리될 수 있어요. 보카랩은 답변 음성 원본을 저장하지 않아요. 쉐도잉 녹음은 직접 저장한 경우에만 이 기기에 남아요.</p>${privacy}</section>
   </main>${tabBar('my')}`;
}
