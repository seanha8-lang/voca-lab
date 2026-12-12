var _mseq = 0;

/* 피부 '기본'을 고르면 동물마다 이 몸빛을 써요 */
var ANIMAL_TONE = {
  duck: { c1: '#FFECA6', c2: '#FFD147' },
  penguin: { c1: '#625DA8', c2: '#31296D' },
  cat: { c1: '#FFF4DC', c2: '#F7B24A' },
  otter: { c1: '#F9E2C0', c2: '#B57F52' },
};
var ANIMAL_NAME = {
  duck: '말랑 아기 오리',
  penguin: '네이비 아기 펭귄',
  cat: '모찌 치즈냥',
  otter: '아기 수달',
};

function animalKeyOf(opt) {
  var it = catById(opt && opt.animal);
  var k = it && it.animal ? it.animal : 'duck';
  return ANIMAL_TONE[k] ? k : 'duck';
}
function bodyToneOf(opt, key) {
  var it = catById(opt && opt.body);
  if (it && it.c1) return { c1: it.c1, c2: it.c2, ear: it.ear || '#F7B3D3' };
  return { c1: ANIMAL_TONE[key].c1, c2: ANIMAL_TONE[key].c2, ear: '#F7B3D3' };
}
function animalNameOf(opt) {
  var it = catById(opt && opt.animal);
  if (it && it.name) return it.name;
  return ANIMAL_NAME[animalKeyOf(opt)] || '말랑 아기 오리';
}

function star4(cx, cy, r, fill) {
  var k = r * 0.2;
  return (
    '<path d="M' +
    cx +
    ' ' +
    (cy - r) +
    ' Q' +
    (cx + k) +
    ' ' +
    (cy - k) +
    ' ' +
    (cx + r) +
    ' ' +
    cy +
    ' Q' +
    (cx + k) +
    ' ' +
    (cy + k) +
    ' ' +
    cx +
    ' ' +
    (cy + r) +
    ' Q' +
    (cx - k) +
    ' ' +
    (cy + k) +
    ' ' +
    (cx - r) +
    ' ' +
    cy +
    ' Q' +
    (cx - k) +
    ' ' +
    (cy - k) +
    ' ' +
    cx +
    ' ' +
    (cy - r) +
    ' Z" fill="' +
    (fill || '#FFE07A') +
    '"/>'
  );
}
function heartPath(cx, cy, r, fill) {
  return (
    '<path d="M' +
    cx +
    ' ' +
    (cy + r * 0.8) +
    ' C' +
    (cx - r * 1.5) +
    ' ' +
    (cy - r * 0.3) +
    ' ' +
    (cx - r * 0.55) +
    ' ' +
    (cy - r * 1.5) +
    ' ' +
    cx +
    ' ' +
    (cy - r * 0.45) +
    ' C' +
    (cx + r * 0.55) +
    ' ' +
    (cy - r * 1.5) +
    ' ' +
    (cx + r * 1.5) +
    ' ' +
    (cy - r * 0.3) +
    ' ' +
    cx +
    ' ' +
    (cy + r * 0.8) +
    ' Z" fill="' +
    fill +
    '"/>'
  );
}
/* 뒤에 걸리는 것 : 오라 · 날개 · 등 */
function drawBack(id, g) {
  if (!id) return '';
  if (id === 'aura_star') {
    return (
      '<circle cx="60" cy="64" r="52" fill="#FFD873" opacity=".18"/>' +
      star4(15, 30, 8) +
      star4(106, 34, 6) +
      star4(104, 92, 5) +
      star4(16, 90, 4.5) +
      star4(60, 7, 5) +
      star4(26, 58, 3.4) +
      star4(95, 64, 3.4)
    );
  }
  if (id === 'back_angel') {
    var w =
      '<path d="M47 79 C33 78 17 69 7 42 C24 47 37 55 44 63 C48 68 50 74 47 79 Z" fill="#FFFFFF" stroke="#CFD9F0" stroke-width="1.7"/>' +
      '<path d="M44 77 C34 73 24 64 16 51" stroke="#DCE4F6" stroke-width="1.7" fill="none"/>' +
      '<path d="M46 82 C37 80 28 73 21 62" stroke="#DCE4F6" stroke-width="1.5" fill="none"/>';
    return '<g>' + w + '<g transform="translate(120,0) scale(-1,1)">' + w + '</g></g>';
  }
  if (id === 'back_devil') {
    var d =
      '<path d="M48 76 C34 74 19 64 10 41 C21 48 29 48 33 54 C35 48 40 51 43 57 C46 52 50 58 49 64 Z" fill="#4A2E5C" stroke="#33203F" stroke-width="1.2"/>';
    return '<g>' + d + '<g transform="translate(120,0) scale(-1,1)">' + d + '</g></g>';
  }
  if (id === 'back_fairy') {
    var f =
      '<ellipse cx="26" cy="60" rx="21" ry="11" transform="rotate(-30 26 60)" fill="#C7E9FF" opacity=".82" stroke="#A9D8FA" stroke-width="1.2"/>' +
      '<ellipse cx="33" cy="84" rx="15" ry="8" transform="rotate(16 33 84)" fill="#E3D1FF" opacity=".8" stroke="#CDB6FF" stroke-width="1.2"/>';
    return '<g>' + f + '<g transform="translate(120,0) scale(-1,1)">' + f + '</g></g>';
  }
  if (id === 'back_pack') {
    return (
      '<g><rect x="18" y="66" width="27" height="40" rx="12" fill="#C0763F" stroke="#9A5A2A" stroke-width="1.5"/>' +
      '<path d="M18 79h27" stroke="#9A5A2A" stroke-width="1.7"/>' +
      '<rect x="23" y="87" width="16" height="12" rx="4" fill="#E0A46C" stroke="#B87A44" stroke-width="1"/>' +
      '<path d="M45 73q9 7 2 16" stroke="#9A5A2A" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>'
    );
  }
  if (id === 'back_starlight') {
    return (
      '<g><path d="M45 72 C34 86 27 102 24 114 L96 114 C93 102 86 86 75 72 Z" fill="#4A2FA8" opacity=".92"/>' +
      star4(35, 95, 4, '#FFE07A') +
      star4(85, 99, 3.4, '#FFE07A') +
      star4(60, 108, 3, '#FFE9A8') +
      '</g>'
    );
  }
  if (id === 'back_rocket') {
    var r =
      '<g><rect x="16" y="74" width="16" height="27" rx="7.5" fill="#D7DDE9" stroke="#A3AEC3" stroke-width="1.3"/>' +
      '<path d="M17 100 q7 14 14 0z" fill="#FF9E3C"/><path d="M20 101 q4 9 8 0z" fill="#FFE07A"/>' +
      '<rect x="19" y="78" width="10" height="7" rx="3.5" fill="#6D8FD6"/>' +
      '<path d="M16 94l-4 7h4z" fill="#B8C3D6"/></g>';
    return '<g>' + r + '<g transform="translate(120,0) scale(-1,1)">' + r + '</g></g>';
  }
  return '';
}
function drawEyes(id, opt) {
  var dk = '#2B1B55';
  var l = '<ellipse cx="48.5" cy="70" rx="4.4" ry="5.2" fill="' + dk + '"/>';
  var r = '<ellipse cx="71.5" cy="70" rx="4.4" ry="5.2" fill="' + dk + '"/>';
  var gl = '<circle cx="49.9" cy="68" r="1.7" fill="#fff"/><circle cx="72.9" cy="68" r="1.7" fill="#fff"/>';
  if (id === 'eyes_sparkle') {
    return (
      '<g><ellipse cx="48.5" cy="70" rx="5.4" ry="6.2" fill="' +
      dk +
      '"/><ellipse cx="71.5" cy="70" rx="5.4" ry="6.2" fill="' +
      dk +
      '"/>' +
      '<circle cx="50.4" cy="67.6" r="2.1" fill="#fff"/><circle cx="73.4" cy="67.6" r="2.1" fill="#fff"/>' +
      '<circle cx="46.6" cy="72.6" r="1.1" fill="#fff" opacity=".85"/><circle cx="69.6" cy="72.6" r="1.1" fill="#fff" opacity=".85"/>' +
      star4(57, 61, 3.4, '#FFE07A') +
      star4(80, 60, 2.6, '#FFE07A') +
      '</g>'
    );
  }
  if (id === 'eyes_wink') {
    return (
      '<g>' +
      l +
      '<circle cx="49.9" cy="68" r="1.7" fill="#fff"/>' +
      '<path d="M65.5 71.5q6-6 12 0" stroke="' +
      dk +
      '" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>'
    );
  }
  if (id === 'eyes_sleepy') {
    return (
      '<g><path d="M43 70q5.5 6 11 0" stroke="' +
      dk +
      '" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
      '<path d="M66 70q5.5 6 11 0" stroke="' +
      dk +
      '" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
      '<path d="M41 63q4-2.6 8 0M68 63q4-2.6 8 0" stroke="' +
      dk +
      '" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".45"/></g>'
    );
  }
  if (id === 'eyes_heart') {
    return (
      '<g>' +
      heartPath(48.5, 70, 6.2, '#FF5A7E') +
      heartPath(71.5, 70, 6.2, '#FF5A7E') +
      '<circle cx="46.4" cy="67.4" r="1.5" fill="#fff" opacity=".9"/><circle cx="69.4" cy="67.4" r="1.5" fill="#fff" opacity=".9"/></g>'
    );
  }
  if (id === 'eyes_star') {
    return (
      '<g>' +
      star4(48.5, 70, 7, '#FFC93C') +
      star4(71.5, 70, 7, '#FFC93C') +
      '<circle cx="48.5" cy="71" r="1.6" fill="#8A5A00"/><circle cx="71.5" cy="71" r="1.6" fill="#8A5A00"/></g>'
    );
  }
  if (id === 'face_round') {
    return (
      '<g>' +
      l +
      r +
      gl +
      '<g stroke="#3B4A6B" stroke-width="2.4" fill="rgba(255,255,255,.28)">' +
      '<circle cx="48.5" cy="70" r="9.6"/><circle cx="71.5" cy="70" r="9.6"/><path d="M58.1 70h3.8"/></g></g>'
    );
  }
  if (id === 'face_sun') {
    return (
      '<g>' +
      l +
      r +
      gl +
      '<g fill="#2B1B55"><rect x="37.5" y="63" width="21" height="13.5" rx="6.7"/>' +
      '<rect x="61" y="63" width="21" height="13.5" rx="6.7"/><rect x="56" y="67.5" width="8" height="3" rx="1.5"/></g></g>'
    );
  }
  return '<g>' + l + r + gl + '</g>';
}

function drawMouth(id) {
  var dk = '#2B1B55';
  if (id === 'mouth_nyang') {
    return (
      '<path d="M53.5 80.5q3.2 5.4 6.5 0q3.2 5.4 6.5 0" stroke="' +
      dk +
      '" stroke-width="2.2" fill="none" stroke-linecap="round"/>'
    );
  }
  if (id === 'mouth_whisker') {
    return (
      '<path d="M55.5 80.5q4.5 5.4 9 0" stroke="' +
      dk +
      '" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
      '<g stroke="' +
      dk +
      '" stroke-width="1.2" stroke-linecap="round" opacity=".6">' +
      '<path d="M36 78h-9M36 82h-9M84 78h9M84 82h9"/></g>'
    );
  }
  if (id === 'mouth_kiss') {
    return (
      '<ellipse cx="60" cy="82" rx="4" ry="3.2" fill="#F0577E"/>' +
      '<ellipse cx="60" cy="81.4" rx="2.2" ry="1.2" fill="#FF9DB5"/>'
    );
  }
  if (id === 'mouth_tongue') {
    return (
      '<path d="M53 79.5q7 7 14 0q-7 9.5-14 0z" fill="' +
      dk +
      '"/>' +
      '<path d="M57 84.5q3 5 6 0z" fill="#FF7FA0"/>'
    );
  }
  if (id === 'mouth_pout') {
    return (
      '<path d="M54 84.5q6-6 12 0" stroke="' +
      dk +
      '" stroke-width="2.4" fill="none" stroke-linecap="round"/>'
    );
  }
  if (id === 'mouth_grin') {
    return (
      '<path d="M50 78.5q10 10 20 0q-10 4-20 0z" fill="' +
      dk +
      '"/>' +
      '<path d="M50.6 79.2q9.4 3.4 18.8 0" stroke="#fff" stroke-width="1.8" fill="none"/>'
    );
  }
  return (
    '<path d="M55.5 80.5q4.5 5.4 9 0" stroke="' +
    dk +
    '" stroke-width="2.2" fill="none" stroke-linecap="round"/>'
  );
}

/* 모자 · 머리장식 11종 : 새 머리(중심 60,48 · 반지름 30)에 맞춰 다시 앉혔어요 */
function drawHat(id, g) {
  if (!id) return '';
  if (id === 'hat_straw') {
    return (
      '<g><ellipse cx="60" cy="26" rx="33" ry="7.2" fill="#EFC271"/>' +
      '<path d="M39 26 C40.4 10 48 3.6 60 3.6 C72 3.6 79.6 10 81 26 Z" fill="#FFD98A"/>' +
      '<path d="M40 22.4h40" stroke="#E2A94E" stroke-width="4"/>' +
      '<path d="M50 24.4q10 2.6 20 0" stroke="#F5E3BE" stroke-width="1.4" fill="none"/></g>'
    );
  }
  if (id === 'hat_wizard') {
    return (
      '<g><path d="M60 2 82.6 26.6 Q60 32.4 37.4 26.6 Z" fill="#5A45D6"/>' +
      '<ellipse cx="60" cy="27" rx="30" ry="6.4" fill="#4A34BE"/>' +
      star4(64, 15, 6.4) +
      '</g>'
    );
  }
  if (id === 'hat_phone') {
    return (
      '<g><path d="M28 44q1-38 32-38t32 38" stroke="#3B4A6B" stroke-width="6.2" fill="none" stroke-linecap="round"/>' +
      '<rect x="20.5" y="34" width="14.5" height="24" rx="7" fill="#3B4A6B"/>' +
      '<rect x="85" y="34" width="14.5" height="24" rx="7" fill="#3B4A6B"/>' +
      '<circle cx="27.8" cy="46" r="3.6" fill="#8B72FF"/>' +
      '<circle cx="92.2" cy="46" r="3.6" fill="#8B72FF"/></g>'
    );
  }
  if (id === 'hat_crown') {
    return (
      '<g><path d="M38 26 L38 10 L48.5 18 L60 4 L71.5 18 L82 10 L82 26 Z" fill="#FFD34E" stroke="#E0A312" stroke-width="1.6" stroke-linejoin="round"/>' +
      '<rect x="38" y="21.6" width="44" height="5" rx="2" fill="#F2B01E"/>' +
      '<circle cx="48.5" cy="21.8" r="2.4" fill="#F0526E"/><circle cx="60" cy="21.8" r="2.6" fill="#4FA8F5"/><circle cx="71.5" cy="21.8" r="2.4" fill="#42C48A"/></g>'
    );
  }
  if (id === 'hat_beret') {
    return (
      '<g><ellipse cx="60" cy="15" rx="27" ry="12.5" transform="rotate(-8 60 15)" fill="#C0392B"/>' +
      '<ellipse cx="60" cy="17.6" rx="26" ry="6" transform="rotate(-8 60 17.6)" fill="#A93226"/>' +
      '<circle cx="56" cy="3.4" r="4.2" fill="#A93226"/></g>'
    );
  }
  if (id === 'hat_ribbon') {
    return (
      '<g><path d="M45 19 L29 9.4 L29 28 Z" fill="#FF8DB4"/><path d="M45 19 L61 9.4 L61 28 Z" fill="#FF8DB4"/>' +
      '<circle cx="45" cy="19" r="4.6" fill="#F0618E"/></g>'
    );
  }
  if (id === 'hat_sprout') {
    return (
      '<g><path d="M60 22q-.6-8 2-12.6" stroke="#3E9E58" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<path d="M62.6 11.4q1-9 10-11 1 9-7 12z" fill="#57C46F"/>' +
      '<path d="M61.6 6.4q-7-6-14-3 3 8 12 6z" fill="#7BD98E"/></g>'
    );
  }
  if (id === 'hat_cat') {
    return (
      '<g><path d="M33 26 L36 3.6 L53 16 Z" fill="' +
      g[1] +
      '" stroke="' +
      g[1] +
      '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M87 26 L84 3.6 L67 16 Z" fill="' +
      g[1] +
      '" stroke="' +
      g[1] +
      '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M38.4 22.4 L40 9.6 L48.6 17.4 Z" fill="#FFB8D2"/><path d="M81.6 22.4 L80 9.6 L71.4 17.4 Z" fill="#FFB8D2"/></g>'
    );
  }
  if (id === 'hat_flower') {
    var pet = '';
    for (var i = 0; i < 5; i++) {
      var a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
      pet +=
        '<circle cx="' +
        (41 + Math.cos(a) * 5.4).toFixed(1) +
        '" cy="' +
        (17 + Math.sin(a) * 5.4).toFixed(1) +
        '" r="4" fill="#FFFFFF" stroke="#F3C7D8" stroke-width="1"/>';
    }
    return '<g>' + pet + '<circle cx="41" cy="17" r="3.6" fill="#FFD34E"/></g>';
  }
  if (id === 'hat_band') {
    return (
      '<g><path d="M34 24.4 Q60 1.6 86 24.4" stroke="#FF5E86" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<circle cx="86" cy="22.4" r="3.4" fill="#E8436C"/></g>'
    );
  }
  if (id === 'hat_helmet') {
    return (
      '<g><circle cx="60" cy="47" r="33" fill="rgba(214,236,255,.36)" stroke="#B8CCE8" stroke-width="2"/>' +
      '<path d="M36 34a28 28 0 0 1 18-13" stroke="#FFFFFF" stroke-width="2.6" fill="none" opacity=".8" stroke-linecap="round"/>' +
      '<rect x="30" y="72" width="60" height="9" rx="4.5" fill="#DDE6F5" stroke="#B8CCE8" stroke-width="1.2"/></g>'
    );
  }
  return '';
}

/* 의상 10종 : 몸(중심 60,92 · 25×20)에 맞춰 다시 그렸어요 */
function drawCloth(id) {
  if (!id) return '';
  if (id === 'cloth_cape') {
    return (
      '<g><path d="M42 74 Q60 84 78 74 L92 112 Q60 120 28 112 Z" fill="#6C4DF6" opacity=".95"/>' +
      '<circle cx="60" cy="80" r="3.4" fill="#FFD34E"/></g>'
    );
  }
  if (id === 'cloth_hoodie') {
    return (
      '<g><path d="M39 80 Q60 92 81 80 L79 109 Q60 117 41 109 Z" fill="#5B8DEF"/>' +
      '<path d="M39 80 Q60 92 81 80 L80 86 Q60 96 40 86 Z" fill="#4C7FE0"/>' +
      '<rect x="52" y="96" width="16" height="9" rx="4" fill="#4C7FE0" opacity=".55"/>' +
      '<path d="M55.6 88v9M64.4 88v9" stroke="#E8F0FF" stroke-width="1.9" stroke-linecap="round"/></g>'
    );
  }
  if (id === 'cloth_scarf') {
    return (
      '<g><path d="M41 70 Q60 82 79 70 Q79 80 60 88 Q41 80 41 70 Z" fill="#EF6F6F"/>' +
      '<path d="M70 82 L79 100 L70 104 L64 84 Z" fill="#E05A5A"/>' +
      '<path d="M44 76q16 11 32 0" stroke="#FFD9D9" stroke-width="1.6" fill="none" opacity=".8"/></g>'
    );
  }
  if (id === 'cloth_bowtie') {
    return (
      '<g><path d="M60 84 L45 76.4 L45 91.6 Z" fill="#E0568C"/><path d="M60 84 L75 76.4 L75 91.6 Z" fill="#E0568C"/>' +
      '<circle cx="60" cy="84" r="4" fill="#C13C6F"/></g>'
    );
  }
  if (id === 'cloth_suspenders') {
    return (
      '<g><path d="M49 78 L44 104" stroke="#5C6BC0" stroke-width="5.5" stroke-linecap="round"/>' +
      '<path d="M71 78 L76 104" stroke="#5C6BC0" stroke-width="5.5" stroke-linecap="round"/>' +
      '<rect x="42" y="96" width="36" height="6" rx="3" fill="#44539E"/>' +
      '<rect x="55" y="95.4" width="10" height="7.2" rx="2" fill="#FFD34E"/>' +
      '<circle cx="49" cy="84" r="2.2" fill="#FFD34E"/><circle cx="71" cy="84" r="2.2" fill="#FFD34E"/></g>'
    );
  }
  if (id === 'cloth_tie') {
    return (
      '<g><path d="M55.4 79.6h9.2l1.6 4.2-6.2 3.6-6.2-3.6z" fill="#2E3E6E"/>' +
      '<path d="M60 87.4l5.6 11-5.6 6.6-5.6-6.6z" fill="#3B4F8A"/>' +
      '<path d="M60 91.4l3.4 7-3.4 3" stroke="#7B8FC9" stroke-width="1.2" fill="none"/></g>'
    );
  }
  if (id === 'cloth_sailor') {
    return (
      '<g><path d="M41 78 L60 97 L79 78 L73 75.6 L60 89 L47 75.6 Z" fill="#FFFFFF" stroke="#D6DEEF" stroke-width="1.2"/>' +
      '<path d="M44.6 80 L60 94 L75.4 80" stroke="#3B6ED6" stroke-width="2.4" fill="none"/>' +
      '<path d="M60 89 L56.6 94 L63.4 94 Z" fill="#3B6ED6"/></g>'
    );
  }
  if (id === 'cloth_apron') {
    return (
      '<g><path d="M52 82h16l4.6 24q-12.6 4.4 -25.2 0z" fill="#F7EBD6" stroke="#DCC6A2" stroke-width="1.3"/>' +
      '<path d="M52 82 L48 74 M68 82 L72 74" stroke="#DCC6A2" stroke-width="2.2" stroke-linecap="round"/>' +
      '<path d="M47.6 88 L39 92 M72.4 88 L81 92" stroke="#DCC6A2" stroke-width="2.2" stroke-linecap="round"/>' +
      '<rect x="54" y="95" width="12" height="8" rx="2" fill="#E8D3B0" stroke="#D7BE95" stroke-width=".9"/>' +
      '<path d="M60 82v7" stroke="#E3CFAD" stroke-width="1.4"/></g>'
    );
  }
  if (id === 'cloth_ninja') {
    return (
      '<g><path d="M40 80 Q60 92 80 80 L78 108 Q60 115 42 108 Z" fill="#2C3350" opacity=".96"/>' +
      '<path d="M53 82 L60 92 L67 82" stroke="#48527D" stroke-width="2.6" fill="none" stroke-linejoin="round"/>' +
      '<path d="M45 97 L75 103" stroke="#8C2A3E" stroke-width="4"/>' +
      '<rect x="55" y="98.6" width="9" height="5.4" rx="2" fill="#6B2A38"/></g>'
    );
  }
  if (id === 'cloth_spacesuit') {
    return (
      '<g><path d="M41 78 Q60 90 79 78 L78 108 Q60 116 42 108 Z" fill="#EAF0FB" stroke="#C6D2E8" stroke-width="1.2"/>' +
      '<rect x="51" y="90" width="18" height="12" rx="3.4" fill="#C6D2E8"/>' +
      '<circle cx="55.4" cy="96" r="1.9" fill="#42C48A"/><circle cx="60" cy="96" r="1.9" fill="#F2B01E"/><circle cx="64.6" cy="96" r="1.9" fill="#EF6F6F"/></g>'
    );
  }
  return '';
}

/* 손 소품 8종 : 새 몸 오른쪽(손 위치 88,86)에 맞춰 조금 옮겼어요 */
function drawHand(id) {
  if (!id) return '';
  if (id === 'hand_carrot') {
    return (
      '<g><path d="M97 70q7 0 7 7l-7 19-7-19q0-7 7-7z" fill="#F5872B" stroke="#D96D17" stroke-width="1.2"/>' +
      '<path d="M97 69q-2-7 2-9 1 6 4 3 1 5-2 7z" fill="#4FBF6A"/>' +
      '<path d="M94 81h6M93 87h8" stroke="#D96D17" stroke-width="1.2"/></g>'
    );
  }
  if (id === 'hand_wand') {
    return (
      '<g><path d="M88 100 L101 71" stroke="#7A5B3D" stroke-width="3.6" stroke-linecap="round"/>' +
      star4(103, 68, 8, '#C9A6FF') +
      '<circle cx="103" cy="68" r="2.6" fill="#7B5BE0"/></g>'
    );
  }
  if (id === 'hand_cat') {
    return (
      '<g><ellipse cx="101" cy="91" rx="9" ry="8" fill="#B7BECD"/>' +
      '<path d="M94 85 L95 77 L101 82 Z" fill="#B7BECD"/><path d="M108 85 L107 77 L101 82 Z" fill="#B7BECD"/>' +
      '<circle cx="98" cy="90" r="1.3" fill="#2B1B55"/><circle cx="104" cy="90" r="1.3" fill="#2B1B55"/>' +
      '<path d="M100 93q1.6 1.8 3.2 0" stroke="#2B1B55" stroke-width="1" fill="none"/></g>'
    );
  }
  if (id === 'hand_coffee') {
    return (
      '<g><path d="M90 78h15l-2 17h-11z" fill="#FFFFFF" stroke="#D6DEEF" stroke-width="1.3"/>' +
      '<rect x="88" y="74" width="19" height="5" rx="2.4" fill="#8A5A32"/>' +
      '<rect x="91" y="84" width="13" height="6" fill="#C98B5A"/>' +
      '<path d="M94 70q2-4 0-6M99 70q2-4 0-6" stroke="#C6CEDD" stroke-width="1.4" fill="none" stroke-linecap="round"/></g>'
    );
  }
  if (id === 'hand_book') {
    return (
      '<g><path d="M85 81q8-4 12 0v17q-4-3-12 0z" fill="#FFFFFF" stroke="#A9B6CE" stroke-width="1.5"/>' +
      '<path d="M109 81q-8-4-12 0v17q4-3 12 0z" fill="#EFF4FF" stroke="#A9B6CE" stroke-width="1.5"/>' +
      '<path d="M97 81v17" stroke="#A9B6CE" stroke-width="1.5"/>' +
      '<path d="M88 86h6M88 90h6M100 86h6M100 90h6" stroke="#BFCBE0" stroke-width="1.2"/></g>'
    );
  }
  if (id === 'hand_starwand') {
    return (
      '<g><path d="M88 100 L99 75" stroke="#FFB3CB" stroke-width="3.4" stroke-linecap="round"/>' +
      star4(102, 70, 7.6, '#FF7FB2') +
      '<circle cx="102" cy="70" r="2.4" fill="#FFF3F8"/></g>'
    );
  }
  if (id === 'hand_mic') {
    return (
      '<g><circle cx="100" cy="73" r="7.6" fill="#4A5266"/>' +
      '<path d="M95 70h10M95 74h10M96 77h8" stroke="#8C97AC" stroke-width="1.2"/>' +
      '<rect x="97.6" y="80" width="4.8" height="17" rx="2.2" fill="#2E3547"/></g>'
    );
  }
  if (id === 'hand_shuriken') {
    var pts = '';
    for (var i = 0; i < 4; i++) {
      var a = (i * Math.PI) / 2;
      pts +=
        (i ? 'L' : 'M') +
        (98 + Math.cos(a) * 11).toFixed(1) +
        ' ' +
        (86 + Math.sin(a) * 11).toFixed(1) +
        ' ' +
        (98 + Math.cos(a + Math.PI / 4) * 3.6).toFixed(1) +
        ' ' +
        (86 + Math.sin(a + Math.PI / 4) * 3.6).toFixed(1) +
        ' ';
    }
    return (
      '<g><path d="' +
      pts +
      'Z" fill="#B9C2D2" stroke="#8C97AC" stroke-width="1.2"/>' +
      '<circle cx="98" cy="86" r="2.6" fill="#EDF1F8" stroke="#8C97AC" stroke-width="1"/></g>'
    );
  }
  return '';
}
