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

// All coordinates below are in mascot units. A hat sits at y=0 on the
// forehead, clothing starts at the neck, and a prop pivots about the grip.
const FABRICS = {
  iris: 'dfd4ff a586ff 6943da 382098',
  violet: 'b1a4ff 7855dc 48279e 251666',
  ink: '8289af 464d7d 2c2d54 18172f',
  wine: 'ffbb9e f56659 c63345 831737',
  cherry: 'ffdfdb ff9ab3 f3457c b71b54',
  apricot: 'fff0ba ffbd61 e37b2d a0401d',
  latte: 'fff9da f3cd92 d89d58 a25a2d',
  mocha: 'eabc90 b26c45 754332 442333',
  sea: 'affcf2 48d8c2 19a6a2 06657e',
  leaf: 'e0ff96 87dc74 3daa6a 10755d',
  ocean: 'd5f9ff 76c9ff 4483e2 2747a1',
  frost: 'ffffff f3f8ff c7d8fa 8194c2',
  denim: 'ccd8ff 729aff 425fd1 263888',
  milk: 'ffffff fff9ec f7dbae d29d68',
  gold: 'ab511f ffd05b fff7c4 f4a423 ffea86 c46a15',
  silver: '6377a6 e2efff ffffff 91add9 e0e9ff 586398',
  sun: 'fffed2 ffe879 ffbd2d e4730f',
  star: 'fffcce ffe997 f5ac1c c66114',
  pearl: 'ffffff eaf5ff acc7fa 536bab',
  cocoa: 'bd896e 723e28 452215 2b160e',
};
function atelier(prefix) {
  const nodes = new Map();
  const paint = (key) => {
    if (key === 'none' || key.startsWith('#') || key.startsWith('url(')) return key;
    const id = prefix + key;
    if (!nodes.has(id)) {
      const name = key.replace(/-bar$/, '');
      const linear = name !== key || name === 'gold' || name === 'silver';
      const shadow = name === 'shadow';
      const colors = shadow ? ['401338', '441534', '40143a'] : FABRICS[name].split(' ');
      const stops = colors
        .map(
          (color, i) =>
            `<stop offset="${i / (colors.length - 1)}" stop-color="#${color}" stop-opacity="${shadow ? [0.45, 0.21, 0][i] : 1}"/>`
        )
        .join('');
      nodes.set(
        id,
        linear
          ? `<linearGradient id="${id}" x1="0%" x2="100%" y1="0%" y2="5%">${stops}</linearGradient>`
          : `<radialGradient id="${id}" cx="${shadow ? 50 : 31}%" cy="${shadow ? 50 : 17}%" r="${shadow ? 50 : 88}%">${stops}</radialGradient>`
      );
    }
    return `url(#${id})`;
  };
  const fill = (key, opacity = 1) => `fill="${paint(key)}" opacity="${opacity}"`;
  const p = (d, key, op) => `<path d="${d}" ${fill(key, op)}/>`;
  const l = (d, key, w = 4, op = 1) =>
    `<path d="${d}" stroke="${paint(key)}" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="${w}" opacity="${op}"/>`;
  const e = (x, y, rx, ry, key, op) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${fill(key, op)}/>`;
  const r = (x, y, w, h, s, key, op) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${s}" ${fill(key, op)}/>`;
  const g = (transform, body) => `<g transform="${transform}">${body}</g>`;
  const mirror = (body) => body + g('scale(-1 1)', body);
  const glint = (d, w = 5, op = 0.68) => l(d, '#fff', w, op);
  const stud = (x, y, s, shade = 'sun') =>
    e(x + 1, y + 4, s * 1.36, s, 'shadow') +
    e(x, y, s, s, shade) +
    e(x - s * 0.32, y - s * 0.42, s * 0.28, s * 0.2, '#fff', 0.83);
  const gem = (x, y, size, key = 'sun') =>
    g(
      `translate(${x} ${y}) scale(${size / 50})`,
      p(
        'M-8 -41Q0 -55 8 -41L19 -20 42 -16Q56 -13 45 -1L29 15 32 39Q33 52 20 45L0 35 -20 45Q-33 52-32 39L-29 15-45-1Q-56-13-42-16L-19-20Z',
        key
      ) +
        glint('M-38-8L-15-12 -2-36', 5) +
        p('M0 4L26 16 26 38Z', '#fff', 0.32)
    );
  return { p, l, e, r, g, mirror, stud, gem, glint, paint, defs: () => [...nodes.values()].join('') };
}

function drawHat(id, a) {
  const { p, l, e, r, g, mirror, stud, gem, glint } = a;
  if (id === 'hat_wizard')
    return {
      rear: e(0, 0, 186, 38, 'violet'),
      main:
        e(0, 12, 186, 40, 'violet') +
        e(0, 0, 186, 37, 'iris') +
        e(0, 1, 155, 26, 'shadow') +
        p(
          'M-125 -3C-92-63-89-131-10-153Q30-171 96-176C125-177 125-159 101-149Q53-130 79-94Q113-44 125-3Q7 41-125-3Z',
          'iris'
        ) +
        p('M-107-32Q-60-87-58-104Q-40-146 49-161Q-23-136-40-75Z', '#fff', 0.14) +
        p('M-120-24Q-9 9 113-29L126-4Q0 34-127-4Z', 'violet') +
        p('M-115-27Q-6-1 113-31L122-14Q3 16-121-11Z', 'gold') +
        gem(11, -23, 30) +
        star4(-50, -69, 20, '#fff4b9') +
        star4(34, -107, 14, '#ffdf69') +
        glint('M-77-92Q-54-133 1-144', 7, 0.45) +
        glint('M-162 -5Q-149-13-128-15'),
    };
  if (id === 'hat_beret')
    return {
      main: g(
        'rotate(-10)',
        e(-4, 0, 136, 28, 'wine') +
          p('M-129 1Q-164 -15-140-58C-104-127 81-129 133-62C174-12 122 8 90 4Q0-20-129 1Z', 'wine') +
          p('M-126-3Q-18-30 111-8Q-8-19-126 5Z', '#6d1731', 0.7) +
          l('M-16-102Q-15-116-22-123', 'wine', 23) +
          glint('M-109-57Q-87-83-43-88', 9, 0.45) +
          l('M31-100Q106-74 104-22', '#93213a', 3, 0.38) +
          g(
            'translate(77 -38) rotate(28)',
            e(1, 4, 22, 16, 'shadow') + e(0, 0, 18, 13, 'gold') + l('M-12 3Q-7-9 2-1T13-4', 'mocha', 4)
          )
      ),
    };
  if (id === 'hat_helmet')
    return {
      rear: e(0, 0, 230, 200, 'silver') + e(0, 0, 215, 180, 'ocean'),
      main:
        e(0, -3, 218, 183, 'ocean', 0.095) +
        l('M-1-190A222 190 0 1 1-2-190', 'silver', 18) +
        l('M-207-58C-161-201 58-228 167-118', '#fff', 7, 0.83) +
        p('M-185-50Q-177-120-71-155Q-38-164-49-143Q-124-117-161-47Q-184-20-185-50', '#fff', 0.52) +
        mirror(
          g(
            'translate(-218 17)',
            r(-27, -39, 48, 84, 22, 'ink-bar') +
              r(-30, -34, 44, 71, 20, 'frost') +
              e(-14, -1, 12, 21, 'ocean') +
              glint('M-22-21Q-16-30-9-29', 4)
          )
        ) +
        p('M-139 141Q0 197 139 141L142 168Q0 228-142 168Z', 'silver') +
        l('M-138 155Q0 210 138 155', '#f9fdff', 9) +
        r(-30, 170, 60, 25, 9, 'ink') +
        r(-18, 176, 36, 9, 5, 'sea'),
    };
  return drawOtherHat(id, a);
}

function drawCloth(id, a) {
  const { p, l, e, r, g, mirror, stud, gem, glint } = a;
  if (id === 'cloth_cape')
    return {
      rear: p(
        'M-83-12Q-120-4-138 102L-187 200Q-113 239 0 200Q123 235 187 200Q129 96 119 48Q101-7 83-12Z',
        'violet'
      ),
      main: mirror(
        p('M-96 -21Q-32 17 0 22Q-83 73-66 168L-116 206Q-174 111-96-21Z', 'iris') +
          l('M-104 188Q-76 159-81 121T-8 23', 'gold', 8) +
          p('M-99-20Q-37 7 1 21Q-52 18-94 76Z', 'violet')
      ),
      trim: l('M-77 0Q0 56 77 0', 'gold', 9) + stud(0, 27, 24) + stud(0, 26, 15, 'sea'),
    };
  if (id === 'cloth_apron')
    return {
      main:
        mirror(
          l('M-63-14L-42 60', 'mocha', 17) +
            l('M-67-14L-46 60', 'latte', 5) +
            l('M-143 89Q-77 107 0 92', 'mocha', 25) +
            glint('M-141 81L-84 90', 3)
        ) +
        p('M-68 31Q0 41 68 31Q68 83 111 156Q0 207-111 156Q-67 83-68 31Z', 'mocha') +
        p('M-63 33Q0 45 63 33Q67 84 108 149Q0 194-108 149Q-67 84-63 33Z', 'latte') +
        l('M-94 144Q0 182 94 144', '#fff3bb', 3) +
        mirror(stud(-46, 48, 8)) +
        p('M-56 93Q0 103 56 93L50 131Q0 162-50 131Z', 'mocha') +
        l('M-52 98Q0 109 52 98', '#e7b076', 4) +
        g(
          'translate(0 120) rotate(-30)',
          e(0, 0, 17, 11, 'milk') + l('M-13 0Q-7-7 0 0T13 0', '#a57046', 3)
        ),
    };
  if (id === 'cloth_spacesuit')
    return {
      main:
        p('M-91-15Q0 22 91-15L157 153Q0 288-157 153Z', 'frost') +
        mirror(l('M-102 33L-104 145', 'ocean', 21) + l('M-95 33L-98 145', '#d5dffc', 9)) +
        p('M-151 131Q0 167 151 131V152Q0 191-151 152Z', 'silver') +
        r(-62, 52, 124, 75, 18, 'silver') +
        r(-55, 56, 110, 60, 15, 'ink') +
        r(-41, 65, 82, 12, 4, 'sea') +
        stud(-26, 94, 10, 'wine') +
        stud(0, 94, 10) +
        stud(26, 94, 10, 'sea'),
      trim: l('M-87 3Q0 41 87 3', 'denim', 22) + l('M-78 4Q0 35 78 4', '#fff', 8),
      sleeve: 'frost',
    };
  return drawOtherCloth(id, a);
}
function drawBack(id, a) {
  const { p, l, e, r, g, mirror, stud, gem, glint } = a;
  if (id === 'back_starlight')
    return {
      rear:
        p(
          'M0-48Q-141-76-175 26Q-190 84-246 128Q-177 207 0 165Q155 212 246 128Q185 75 180 24Q142-75 0-48Z',
          'violet'
        ) +
        mirror(
          p('M-98-39Q-192-9-243 128Q-171 126-98-39Z', 'iris') +
            l('M-242 130Q-183 182-54 169', 'gold', 9) +
            gem(-180, 102, 23) +
            star4(-155, 61, 13, '#fff')
        ),
    };
  if (id === 'back_rocket')
    return {
      rear:
        r(-157, -67, 314, 168, 32, 'ink') +
        mirror(
          g(
            'translate(-178 4) rotate(12)',
            p('M-30 71Q-28 122 0 154Q35 119 30 71Z', 'apricot') +
              p('M-17 75Q-13 110 0 128Q13 108 18 75Z', 'sun') +
              r(-34, 61, 68, 29, 10, 'ink-bar') +
              r(-43, -92, 86, 170, 39, 'silver') +
              p('M-43-42C-43-125 43-125 43-42Z', 'wine') +
              r(-46, -50, 92, 18, 9, 'ink-bar') +
              r(-41, 27, 82, 25, 7, 'wine-bar') +
              r(-45, 50, 90, 17, 7, 'denim-bar') +
              glint('M-20-69L-18-63', 8) +
              glint('M-24 -18V18', 8, 0.88)
          )
        ),
    };
  return drawOtherBack(id, a);
}
function drawHand(id, a) {
  const { p, l, e, r, g, mirror, stud, gem, glint } = a;
  if (id === 'hand_coffee')
    return {
      main:
        p('M-47-58L-38 46Q-32 66 34 49L47-58Z', 'milk') +
        p('M-44-29Q0-16 44-29L40 23Q0 36-40 23Z', 'mocha-bar') +
        l('M-46-26Q0-13 46-26', '#ffe2bf', 3) +
        r(-54, -72, 108, 23, 9, 'mocha-bar') +
        e(0, -69, 54, 10, 'mocha') +
        r(-47, -85, 94, 18, 6, 'cocoa-bar') +
        e(0, -83, 47, 9, 'mocha') +
        e(0, -84, 37, 5, 'cocoa') +
        glint('M-42-65Q-24-59 1-60', 5) +
        g(
          'translate(5 0) rotate(-30)',
          e(0, 0, 22, 22, 'sea') + e(0, 0, 15, 10, 'milk') + l('M-12 1Q-8-8 0 0T12-2', 'mocha', 3)
        ),
    };
  if (id === 'hand_wand' || id === 'hand_starwand') {
    const magic = id === 'hand_wand';
    return {
      main:
        r(-11, -113, 22, 183, 11, magic ? 'mocha-bar' : 'cherry-bar') +
        glint('M-5-68V48', 3, 0.53) +
        r(-14, 43, 28, 19, 7, 'gold') +
        r(-15, -99, 30, 26, 8, 'gold') +
        gem(0, -134, 49, magic ? 'gold' : 'cherry') +
        gem(0, -135, 35, magic ? 'iris' : 'sun') +
        star4(-3, -140, 15, '#fff') +
        star4(42, -164, 11, '#ffdf65') +
        star4(-47, -100, 12, '#fff5ab'),
    };
  }
  return drawOtherHand(id, a);
}

// The same layers are used for fitted art and the isolated shop thumbnails.
const GARMENT_FRAMES = {
  hat_wizard: [-198, -188, 396, 250],
  hat_beret: [-171, -145, 342, 208],
  hat_helmet: [-259, -213, 518, 434],
  cloth_apron: [-156, -32, 312, 244],
  cloth_spacesuit: [-198, -28, 396, 265],
  cloth_cape: [-195, -34, 390, 269],
  hand_coffee: [-65, -99, 130, 170],
  hand_wand: [-77, -200, 154, 284],
  hand_starwand: [-77, -200, 154, 284],
  back_rocket: [-257, -117, 514, 301],
  back_starlight: [-259, -81, 518, 291],
};
const GARMENT_DRAW = { hat: drawHat, cloth: drawCloth, back: drawBack, hand: drawHand };
function garmentSVG(item) {
  const prefix = 'piece' + ++_mseq + '-';
  const a = atelier(prefix);
  const { rear = '', main = '', trim = '', sleeve } = GARMENT_DRAW[item.slot](item.id, a);
  // In a flat lay both cuffs are visible. On the mascot each sleeve is
  // clipped to its own moving wing or paw.
  const cuffs = sleeve
    ? a.mirror(
        a.p('M-61 4Q-149-19-184 95L-128 122Q-88 66-61 4Z', sleeve) +
          a.l('M-177 93L-135 110', sleeve === 'frost' ? 'silver' : 'denim', 22) +
          a.glint('M-159 65Q-150 35-123 24', 8, 0.65)
      )
    : '';
  const frame = GARMENT_FRAMES[item.id];
  return `<svg class="product-art" aria-hidden="true" viewBox="${frame.join(' ')}"><defs>${a.defs()}</defs>${rear}${cuffs}${main}${trim}</svg>`;
}
function outfitLayers(prefix, opt, rig, animal) {
  const a = atelier(prefix + 'wear-');
  const hat = drawHat(opt.hat, a),
    back = drawBack(opt.back, a),
    coat = drawCloth(opt.cloth, a),
    prop = drawHand(opt.hand, a);
  const position = ([x, y, scale = 1, angle = 0, sy = scale]) =>
    `translate(${x} ${y}) rotate(${angle}) scale(${scale} ${sy})`;
  const transform = (art, pose) => (art ? a.g(position(pose), art) : '');
  const { head, neck, spine, grip } = rig;
  const badge = ['hat_flower', 'hat_ribbon'].includes(opt.hat);
  const hatPose = rig.adjust[opt.hat] || (badge ? rig.ear : head);
  const tall = ['hand_wand', 'hand_starwand', 'hand_mic', 'hand_carrot'].includes(opt.hand);
  const handPose = rig.adjust[opt.hand] || (tall ? grip.rod : grip.right);
  const [x, y, k] = handPose;
  const handArt = prop.main ? transform(prop.main, handPose) : '';
  const pawPad = handArt
    ? a.g(
        `translate(${x} ${y}) scale(${k})`,
        a.e(tall ? -7 : -32, 12, 27, 18, 'shadow') +
          a.p(
            tall
              ? 'M-27-15Q-3-24 10-10Q18 0 9 11Q-5 23-28 13Z'
              : 'M-50-18Q-17-15-15 0Q-13 17-46 19Q-72 6-50-18Z',
            `url(#${prefix}limb)`
          ) +
          a.glint(tall ? 'M-18-10Q-11-14 0-11' : 'M-48-10L-39-8', 4, 0.43)
      )
    : '';
  const under =
    hat.main && !['hat_helmet', 'hat_phone', 'hat_band', 'hat_sprout'].includes(opt.hat)
      ? a.e(0, 22, badge ? 55 : 162, badge ? 24 : 50, 'shadow', 0.78)
      : '';
  const layers = {
    hatBack: transform(hat.rear, hatPose),
    hatShade: transform(under, hatPose),
    hat: transform(hat.main, hatPose),
    back: transform(back.rear, spine) + transform(coat.rear, neck),
    shirt: transform(coat.main, neck),
    trim: transform(back.trim, neck) + transform(coat.trim, neck),
    hand: handArt + pawPad,
  };
  if (coat.sleeve) {
    for (const side of ['left', 'right']) {
      const [cx, cy, angle] = side === 'left' ? grip.left : grip.shoulder;
      layers[side] = a.g(
        `translate(${cx} ${cy}) rotate(${angle})`,
        a.r(-46, -44, 94, 72, 26, coat.sleeve) +
          a.r(-46, 8, 94, 19, 9, coat.sleeve === 'frost' ? 'silver' : 'denim') +
          a.glint('M-33 8H21', 4)
      );
    }
  }
  layers.defs = a.defs();
  return layers;
}
function drawOtherHat(id, a) {
  const { p, l, e, r, g, mirror, stud, gem, glint } = a;
  if (id === 'hat_straw') {
    const braid = Array.from({ length: 15 }, (_, i) =>
      l(`M${i * 22 - 161} ${2 - i * (i - 14) * 0.23}l12 6`, '#fff5c2', 4, 0.68)
    ).join('');
    return {
      rear: e(0, 2, 199, 41, 'latte'),
      main:
        e(0, 15, 200, 39, 'apricot') +
        e(0, 3, 201, 39, 'latte') +
        e(0, 3, 184, 33, 'sun') +
        e(0, 0, 177, 30, 'latte') +
        braid +
        p('M-118 0Q-115-119-60-125Q-13-134 62-126Q113-118 118 0Q-2 27-118 0Z', 'latte') +
        [-97, -84, -71, -58]
          .map((y, i) =>
            l(`M-${91 + 4 * i} ${y} Q-15 ${y + 14} ${91 + 4 * i} ${y - 4}`, '#d98d37', 4, 0.41)
          )
          .join('') +
        glint('M-84-83Q-78-113-49-115', 9) +
        p('M-115-37Q-10-17 115-37L118 1Q-9 25-118 0Z', 'wine-bar') +
        g('translate(77 -9)', mirror(p('M0 0C-57-35-49 40 1 9Z', 'wine')) + stud(1, 2, 14)),
    };
  }
  if (id === 'hat_phone')
    return {
      rear: l('M-197 22C-209-242 208-242 197 22', 'ink', 47),
      main:
        l('M-201-24C-190-242 190-242 201-24', 'ink', 34) +
        l('M-202-32C-188-245 188-245 202-32', 'iris', 23) +
        glint('M-180-111Q-142-176-67-179', 6, 0.6) +
        mirror(
          g(
            'translate(-199 9) rotate(-7)',
            r(-28, -63, 58, 128, 27, 'ink-bar') +
              r(-50, -57, 62, 115, 29, 'iris') +
              e(-20, 0, 25, 40, 'violet') +
              e(-21, -2, 21, 34, 'iris') +
              star4(-21, -1, 16, '#fff6cc') +
              glint('M-38-32Q-33-49-18-49', 5)
          )
        ),
    };
  if (id === 'hat_crown')
    return {
      main:
        p(
          'M-113-100Q-113-123-95-109L-49-70 -9-134Q0-148 9-134L49-70 95-109Q114-120 113-97L94 12Q0 38-95 12Z',
          'gold'
        ) +
        p('M-89-79L-44-41 0-110 44-41 89-79 80-7Q0 10-80-7Z', 'sun') +
        p('M-101-15Q0 2 101-15L98 17Q0 40-98 17Z', 'gold') +
        l('M-92-10Q0 6 92-10', '#fff6b8', 6) +
        mirror(stud(-105, -110, 16) + stud(-65, 2, 13, 'sea')) +
        stud(0, -137, 18) +
        g(
          'translate(0 -20) rotate(45)',
          r(-29, -29, 58, 58, 11, 'gold') + r(-21, -21, 42, 42, 9, 'cherry') + glint('M-12 0V-10H5', 6)
        ) +
        star4(-83, -24, 15, '#fff'),
    };
  if (id === 'hat_ribbon')
    return {
      main:
        mirror(
          p('M-5-13C-63-89-103-49-88 3C-79 59-51 55-3 17Z', 'cherry') +
            p('M-12 4Q-83-27-62 9Q-51 29-12 4Z', 'wine') +
            glint('M-73-21Q-65-43-40-26', 7)
        ) +
        r(-22, -28, 44, 59, 18, 'cherry') +
        glint('M-10-8Q-12-16-3-17', 5),
    };
  if (id === 'hat_sprout')
    return {
      main:
        l('M-3 0Q8-47-11-92', 'leaf', 18) +
        p('M-4-65C-67-47-98-86-107-126Q-14-145-4-65Z', 'leaf') +
        p('M-1-45Q17-141 119-120Q104-47-1-45Z', 'leaf') +
        glint('M-87-118Q-35-121-20-87M35-86Q56-110 95-111', 7, 0.6) +
        e(0, -3, 31, 9, 'leaf'),
    };
  if (id === 'hat_cat')
    return {
      main:
        mirror(
          p('M-184 56Q-222-125-173-112Q-81-82-57-15Z', 'mocha') +
            p('M-165 29Q-197-86-165-83Q-107-59-89-17Z', 'cherry') +
            glint('M-186-59Q-190-107-163-96', 7)
        ) +
        l('M-134 28Q0-48 134 28', 'mocha', 26) +
        l('M-113 13Q0-41 113 13', 'latte', 8),
    };
  if (id === 'hat_flower')
    return {
      main: g(
        'rotate(-11)',
        p('M-25-13Q-65-65-104-52Q-102-7-34-6ZM21 21Q68 4 99 37Q59 62 21 21', 'leaf') +
          Array.from({ length: 6 }, (_, i) =>
            g(`rotate(${60 * i})`, e(0, -35, 25, 36, 'cherry') + glint('M-13-45Q-10-63-1-61', 5))
          ).join('') +
          stud(0, 0, 25)
      ),
    };
  if (id === 'hat_band')
    return {
      rear: p('M137-4Q242-85 245-14Q229-18 172 7Q248 12 234 81Q194 51 140 41Z', 'wine'),
      main:
        p('M-169 17Q-165-13-141-37Q0-20 141-37Q161-18 169 17Q0 44-169 17Z', 'ink-bar') +
        l('M-155 11Q0 34 155 11', '#7889bd', 4) +
        r(-82, -32, 164, 64, 16, 'silver') +
        glint('M-68-23H24', 4, 0.88) +
        mirror(stud(-63, 1, 7, 'ink')) +
        p('M-29 0L12-22 6-4 32-2 -12 23 -5 3Z', 'ink'),
    };
  return {};
}

function drawOtherCloth(id, a) {
  const { p, l, e, r, g, mirror, stud, gem, glint } = a;
  const shell = (key) => p('M-95-19Q0 10 95-19Q169 63 133 164C83 208-83 208-133 164Q-169 63-95-19Z', key);
  const knot = (key) =>
    g(
      'translate(0 35)',
      mirror(
        p('M-6-10C-97-86-103 72-12 15Z', key) +
          l('M-49-5L-10 6', '#771437', 5, 0.42) +
          glint('M-67-9Q-63-27-44-18', 6)
      ) +
        r(-19, -20, 38, 43, 13, key) +
        glint('M-9-3Q-11-12-3-11', 4)
    );
  if (id === 'cloth_bowtie') return { trim: l('M-86 0Q0 61 86 0', 'wine', 20) + knot('cherry') };
  if (id === 'cloth_hoodie')
    return {
      rear: mirror(p('M-47-1Q-197-65-123 69Q-65 64-47-1Z', 'ocean')),
      main:
        shell('ocean') +
        l('M-130 154Q0 208 130 154', 'denim', 18) +
        p('M-50 97Q0 104 50 97Q55 121 87 138Q0 174-87 138Q-55 121-50 97Z', 'denim') +
        p('M-47 96Q0 104 47 96Q52 119 82 134Q0 165-82 134Q-52 119-47 96Z', 'ocean') +
        mirror(glint('M-48 99Q-56 120-76 130', 5)),
      trim: mirror(
        l('M-101 0Q-54 34 0 39', 'denim', 33) +
          l('M-97 -5Q-44 25 0 32', 'ocean', 25) +
          l('M-36 30L-35 82', '#fafaff', 7) +
          r(-41, 70, 13, 19, 5, 'gold')
      ),
      sleeve: 'ocean',
    };
  if (id === 'cloth_scarf')
    return {
      trim:
        p('M47 11Q60 94 108 113L73 147Q23 111 19 27Z', 'wine') +
        l('M71 140L103 110M60 127L91 100', '#ffcea1', 9) +
        p('M-100-11Q-19 17 99-11Q122 25 72 42Q-23 79-98 28Q-114 13-100-11Z', 'wine') +
        l('M-76 15Q-10 48 67 20', '#ff9d87', 6, 0.8) +
        e(68, 29, 30, 26, 'wine') +
        glint('M51 22Q56 12 67 14', 6),
    };
  if (id === 'cloth_suspenders')
    return {
      main:
        shell('milk') +
        mirror(
          l('M-81 -18L-70 146', 'denim', 29) +
            l('M-83 -15L-75 140', '#bddcff', 4, 0.8) +
            r(-86, 80, 33, 38, 8, 'gold') +
            r(-80, 87, 21, 21, 5, 'denim')
        ) +
        p('M-146 118Q0 146 146 118V181Q0 232-146 181Z', 'denim') +
        mirror(stud(-73, 139, 10)),
    };
  if (id === 'cloth_tie')
    return {
      main:
        shell('frost') +
        p('M0 25L-30 124 0 151 31 124Z', 'wine') +
        l('M-19 110L17 88M-24 130L23 101', '#ffcd68', 8),
      trim:
        mirror(p('M-102-8L0 18 -59 70Z', 'frost') + glint('M-92 1L-60 56', 5)) +
        p('M-28 16Q0 10 28 16L15 49H-15Z', 'wine'),
    };
  if (id === 'cloth_sailor')
    return {
      main:
        shell('milk') +
        p('M-132-2L0 97 132-2Q4 19-132-2Z', 'denim') +
        l('M-90 14L0 79 90 14', '#fff', 8) +
        p('M0 49L-30 140 0 124 27 143Z', 'wine'),
      trim: g('translate(0 29) scale(.76)', knot('wine')),
    };
  if (id === 'cloth_ninja')
    return {
      main:
        shell('ink') +
        p('M-108-27Q-93 42 44 128L113 28Z', 'violet') +
        l('M102-6L-53 110', 'ink', 35) +
        l('M96-8L-66 112', 'iris', 9) +
        p('M-140 100Q0 126 140 100L141 143Q0 169-141 143Z', 'wine-bar') +
        stud(0, 129, 20, 'gold') +
        star4(0, 128, 15, '#4e2845'),
      trim: p('M-84-15Q0 27 84-15L72 38Q0 75-78 35Z', 'ink') + l('M-63 24Q0 51 59 17', '#8f8ebb', 6, 0.6),
      sleeve: 'ink',
    };
  return {};
}

function drawOtherBack(id, a) {
  const { p, l, e, r, g, mirror, stud, gem, glint } = a;
  if (id === 'aura_star')
    return {
      rear:
        [
          [-211, -111, 49],
          [-221, 12, 33],
          [-179, 103, 43],
          [166, 91, 38],
          [233, 4, 30],
          [202, -125, 56],
          [15, -120, 59],
        ]
          .map(([x, y, s]) => gem(x, y, s))
          .join('') + mirror(star4(-188, -53, 29, '#ffb44f') + star4(-238, 76, 23, '#ffb84a')),
    };
  if (id === 'back_angel')
    return {
      rear: mirror(
        g(
          'translate(-85 74)',
          [0, 1, 2, 3]
            .map((i) =>
              g(
                `rotate(${-i * 13}) scale(${1 - i * 0.066})`,
                p('M5 4C-78 19-194-61-173-190Q-137-128-64-119Q-5-97 5 4Z', 'pearl') +
                  l('M-173-190Q-137-128-64-119', '#93b4ed', 4, 0.68) +
                  glint('M-155-140Q-140-90-83-71', 9)
              )
            )
            .join('') + p('M-8-4Q-71-12-82-79Q-12-78-8-4Z', 'frost')
        )
      ),
    };
  if (id === 'back_devil')
    return {
      rear: mirror(
        p('M-52 13Q-218-201-271-93Q-231-97-244-4Q-194-46-194 62Q-160 28-112 84Z', 'wine') +
          p('M-64 32Q-220-100-244-4Q-191-39-194 62Z', 'violet') +
          l('M-89 66Q-208-150-264-92M-236-90Q-196-88-194 48', 'ink', 13)
      ),
    };
  if (id === 'back_fairy')
    return {
      rear: mirror(
        p('M-22 74C-286 88-319-210-217-149Q-134-118-22 74Z', 'iris', 0.89) +
          p('M-76 74C-96-11-267-16-241 100Q-199 177-76 74Z', 'sea', 0.87) +
          p('M-103 50Q-233 0-237-128Q-153-67-103 50Z', 'cherry', 0.75) +
          glint('M-231-104Q-194 18-79 60M-206 102L-98 68', 6, 0.74) +
          star4(-203, -35, 24, '#fff7bb') +
          star4(-209, 74, 19, '#fff')
      ),
    };
  if (id === 'back_pack')
    return {
      rear:
        r(-189, -82, 378, 241, 74, 'mocha') +
        r(-183, -81, 366, 184, 77, 'sea') +
        r(-177, 0, 354, 145, 56, 'ocean') +
        r(-176, 4, 352, 51, 25, 'denim') +
        mirror(
          g(
            'translate(-181 30)',
            r(-27, -26, 65, 143, 27, 'sea') +
              r(-27, 0, 61, 90, 18, 'apricot') +
              r(-30, -4, 67, 38, 17, 'latte') +
              stud(1, 29, 13, 'mocha') +
              glint('M-14 7H9', 5)
          )
        ),
      trim: mirror(
        l('M-72-8Q-126 58-78 126', 'mocha', 21) +
          l('M-77-6Q-124 49-87 116', 'latte', 6) +
          r(-104, 80, 28, 27, 7, 'gold')
      ),
    };
  return {};
}

function drawOtherHand(id, a) {
  const { p, l, e, r, g, mirror, stud, gem, glint } = a;
  if (id === 'hand_carrot')
    return {
      main:
        g(
          'translate(0 -68)',
          [-39, 0, 39]
            .map((angle) => g('rotate(' + angle + ')', p('M-5 8Q-51-61-6-65Q20-74 5 8Z', 'leaf')))
            .join('')
        ) +
        p('M-43-35C-51-88 46-94 45-35Q26 38 4 74Q-4 88-17 52Z', 'apricot') +
        glint('M-28-32Q-29-56-6-60', 8) +
        l('M42-33L16-29M32-1L18 1M-18 35L-5 37', '#c75d19', 5, 0.7),
    };
  if (id === 'hand_mic')
    return {
      main:
        p('M-28-65L-14 64Q0 74 15 64L29-65Z', 'ink-bar') +
        r(-26, -54, 52, 22, 7, 'gold') +
        e(0, -93, 51, 52, 'ink') +
        [-2, -1, 0, 1, 2]
          .map((i) =>
            l(
              `M${-40 + Math.abs(i) * 6} ${-93 + i * 16}q40 12 ${80 - Math.abs(i) * 12} 0M${i * 16} ${-131 + Math.abs(i) * 7}q-14 32 0 ${78 - Math.abs(i) * 12}`,
              '#a5b1d5',
              4,
              0.66
            )
          )
          .join('') +
        glint('M-35-114Q-24-134-3-133', 6) +
        l('M-46-81Q0-61 46-81', 'silver', 10) +
        r(-8, -21, 16, 25, 6, 'sea'),
    };
  if (id === 'hand_book')
    return {
      main:
        mirror(
          p('M0-48Q-50-79-88-55V46Q-45 39-4 67H0Z', 'mocha') +
            p('M0-46Q-34-77-79-61V34Q-47 28-1 52Z', 'milk') +
            p('M0-29Q-59-60-87-40V42Q-44 31 0 61Z', 'denim') +
            l('M0-39Q-45-69-78-51', '#bb9163', 4) +
            glint('M-74-32Q-53-43-14-26', 4)
        ) +
        r(-9, -32, 18, 96, 7, 'silver') +
        gem(42, -1, 21),
    };
  if (id === 'hand_cat')
    return {
      main:
        e(0, 28, 48, 45, 'apricot') +
        e(0, 32, 27, 31, 'milk') +
        mirror(p('M-58-36Q-75-135-20-63Z', 'apricot') + p('M-54-53Q-55-109-32-62Z', 'cherry')) +
        e(0, -25, 64, 54, 'latte') +
        mirror(e(-24, -32, 8, 11, 'ink') + e(-26, -36, 3, 3, '#fff') + e(-34, 62, 21, 15, 'apricot')) +
        e(0, -12, 22, 17, 'milk') +
        e(0, -18, 9, 6, 'wine') +
        l('M-12 -9Q0 0 12-9', '#663442', 4),
    };
  if (id === 'hand_shuriken')
    return {
      main:
        [0, 90, 180, 270]
          .map((v) =>
            g('rotate(' + v + ')', p('M-31 0Q-8-28 0-75L33-4Z', 'silver') + p('M0-66L31 0H-4Z', 'ink'))
          )
          .join('') +
        stud(0, 0, 27, 'gold') +
        e(0, 1, 15, 15, 'ink'),
    };
  return {};
}
Object.assign(GARMENT_FRAMES, {
  hat_straw: [-216, -145, 432, 216],
  hat_phone: [-267, -219, 534, 310],
  hat_crown: [-134, -171, 268, 221],
  hat_ribbon: [-108, -71, 216, 142],
  hat_sprout: [-126, -149, 252, 180],
  hat_cat: [-218, -129, 436, 205],
  hat_flower: [-112, -87, 224, 174],
  hat_band: [-255, -61, 510, 158],
  cloth_hoodie: [-198, -45, 396, 262],
  cloth_scarf: [-119, -29, 238, 193],
  cloth_bowtie: [-107, -27, 214, 128],
  cloth_suspenders: [-164, -40, 328, 270],
  cloth_tie: [-163, -40, 326, 259],
  cloth_sailor: [-162, -39, 324, 263],
  cloth_ninja: [-198, -43, 396, 270],
  aura_star: [-269, -199, 538, 370],
  back_angel: [-281, -142, 562, 294],
  back_devil: [-286, -147, 572, 264],
  back_fairy: [-287, -171, 574, 343],
  back_pack: [-225, -97, 450, 277],
  hand_carrot: [-87, -147, 174, 251],
  hand_mic: [-79, -161, 158, 251],
  hand_book: [-102, -88, 204, 172],
  hand_cat: [-83, -112, 166, 204],
  hand_shuriken: [-86, -86, 172, 172],
});
