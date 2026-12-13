function pokeMascot() {
  S.welcome = false;
  const left = Math.max(0, goalV() - dailyCount());
  const lines = [
    left ? '오늘 ' + left + '문제, 같이 풀어 봐요!' : '오늘 목표를 다 채웠어요!',
    srsDueCount() ? '복습할 문제가 ' + srsDueCount() + '개 있어요.' : '7초만 영어로 말해 볼까요?',
    streak() ? '벌써 ' + streak() + '일 연속이에요!' : '오늘부터 함께 시작해요!',
  ];
  S.line = (S.line + 1) % lines.length;
  var b = document.querySelector('.hero-bubble');
  if (b) {
    b.textContent = lines[S.line];
    b.style.animation = 'none';
    void b.offsetWidth;
    b.style.animation = '';
  }
  mascotShock('.mascot-btn .mascot-svg');
}
/* 톡 치면 깜짝 놀라는 동작 — 페이지를 다시 그리지 않고 지금 그림 위에서만 재생 */
function mascotShock(sel) {
  var el = document.querySelector(sel || '.mascot-btn .mascot-svg');
  if (!el || !el.classList) return;
  el.classList.remove('surprised');
  void el.getBoundingClientRect().width; /* 리플로우를 걸어 연속으로 눌러도 매번 처음부터 */
  el.classList.add('surprised');
  if (el._shockT) clearTimeout(el._shockT);
  el._shockT = setTimeout(function () {
    el.classList.remove('surprised');
    el._shockT = 0;
  }, 980);
}
// Coordinates follow the full-size design sheet, centered on each face.
// Each anchor is [x, y, scale, rotation, optional vertical scale] in mascot units.
const RIGS = {
  duck: {
    eye: 323,
    gap: 77,
    tilt: 0,
    hat: 198,
    head: [0, 215, 1],
    ear: [-115, 235, 0.95, -19],
    neck: [0, 492, 1],
    spine: [0, 535, 1],
    grip: {
      left: [-106, 535, 32],
      shoulder: [117, 522, -115],
      right: [190, 512, 0.94, 6],
      rod: [176, 498, 0.95, 26],
    },
    adjust: {
      hat_phone: [0, 332],
      hat_band: [0, 242],
      hand_book: [190, 519, 0.77, 9],
      hat_helmet: [0, 336, 1.01, 0, 0.98],
      hat_beret: [-8, 209, 1, 2],
    },
    collar: 495,
    coat: ['#fff099', '#ffda48', '#ffb51a', '#ef8705'],
    foot: ['#ffca41', '#ff8701', '#d84a00'],
  },
  penguin: {
    eye: 353,
    gap: 73,
    tilt: -8,
    hat: 210,
    head: [0, 226, 0.97],
    ear: [-115, 249, 0.95, -18],
    neck: [0, 498, 1],
    spine: [0, 544, 1],
    grip: {
      left: [-118, 533, 108],
      shoulder: [118, 533, -108],
      right: [199, 528, 0.94, 5],
      rod: [179, 505, 0.92, 24],
    },
    adjust: {
      hat_phone: [0, 345],
      hat_band: [0, 253],
      hand_book: [195, 523, 0.75, 7],
      hat_helmet: [0, 350, 1, 5, 0.96],
      hat_beret: [0, 218, 1, 5],
    },
    collar: 502,
    coat: ['#8881ce', '#474595', '#32296b', '#201444'],
    foot: ['#ffe363', '#ffaa00', '#e06400'],
  },
  cat: {
    eye: 336,
    gap: 74,
    tilt: -6,
    hat: 206,
    head: [0, 220, 0.8],
    ear: [-123, 220, 0.88, -17],
    neck: [0, 494, 1],
    spine: [0, 534, 1],
    grip: {
      left: [-111, 539, 32],
      shoulder: [119, 524, -106],
      right: [185, 509, 0.94, 6],
      rod: [170, 493, 0.91, 29],
    },
    adjust: {
      hat_phone: [0, 331],
      hat_band: [0, 241, 0.97],
      hand_book: [192, 515, 0.74, 4],
      hat_helmet: [0, 313, 1.02, 4, 1.13],
      hat_beret: [-14, 226, 0.85, 1],
    },
    collar: 497,
    coat: ['#ffdb94', '#ffb34c', '#ff941c', '#df6106'],
    foot: ['#fff5d5', '#ffd68b', '#f39330'],
  },
  otter: {
    eye: 305,
    gap: 78,
    tilt: -3,
    hat: 186,
    head: [0, 191, 0.92],
    ear: [-114, 221, 0.87, -18],
    neck: [0, 476, 1.03, 0, 1.07],
    spine: [0, 525, 1.02],
    grip: {
      left: [-97, 526, -38],
      shoulder: [97, 526, 38],
      right: [88, 565, 0.77, 5],
      rod: [82, 552, 0.76, 56],
    },
    adjust: {
      hat_phone: [0, 301],
      hat_band: [0, 218, 0.94],
      hat_sprout: [0, 183],
      hat_helmet: [0, 317, 1.03, 2, 0.98],
      hat_beret: [0, 191, 0.95],
      hand_mic: [90, 558, 0.76, 30],
    },
    collar: 478,
    coat: ['#e8ad88', '#c77848', '#9e4b29', '#6c2a12'],
    foot: ['#d78553', '#aa5529', '#64290f'],
  },
};

function mascotPaint(prefix, rig, skin, penguin) {
  const coat =
    skin && skin.c1
      ? [skin.c1, mixHex(skin.c1, skin.c2, 0.5), skin.c2, mixHex(skin.c2, '#411837', 0.32)]
      : rig.coat;
  function gradient(name, colors, cx = 42, cy = 28, radius = 74) {
    const stops = colors.map((entry, index) => {
      const [color, opacity = 1] = entry.split('/');
      return `<stop offset="${index / (colors.length - 1)}" stop-color="${color}" stop-opacity="${opacity}"/>`;
    });
    return `<radialGradient id="${prefix}${name}" cx="${cx}%" cy="${cy}%" r="${radius}%">${stops.join('')}</radialGradient>`;
  }
  return (
    gradient('fur', coat, 46, 20, 90) +
    gradient('limb', coat, 39, 20, 98) +
    gradient('toe', rig.foot, 46, 32, 73) +
    gradient('bill', ['#ffcd3c', '#ff9606', '#e45700'], 48, 20, 77) +
    gradient(
      'belly',
      penguin ? ['#fffefa', '#fff2e5', '#e9b893'] : ['#fff7de', '#ffe3ba', '#edaa68'],
      49,
      32,
      79
    ) +
    gradient('mask', ['#fffefa', '#fff2e5', '#ffe6d4', '#dea384'], 51, 35, 72) +
    gradient('shine', ['#ffffff/.9', '#ffffff/.5', '#ffffff/0'], 50, 50, 54) +
    gradient('shade', ['#5c1536/.44', '#511338/.20', '#411233/0'], 50, 50, 50) +
    gradient('cheek', ['#ff815f/.65', '#ff9370/.38', '#ff9664/0'], 50, 50, 50) +
    gradient('eye', ['#49417d', '#262050', '#171038'], 42, 19, 84) +
    gradient('nose', ['#995239', '#5f2917', '#361008']) +
    gradient('rose', ['#ffb6b6', '#ff756d', '#ee4745']) +
    gradient('smile', ['#5b0d13', '#9e1b16', '#ec412a'], 50, 10, 95) +
    gradient('floor', ['#532a81/.55', '#6d4395/.27', '#663385/0'], 50, 50, 51)
  );
}

function mascotSVG(size = 150, opt = {}, noAnim = false, mood = 'idle') {
  const animal = animalKeyOf(opt);
  const rig = RIGS[animal];
  const { eye, gap, tilt, collar, hat } = rig;
  const duck = animal === 'duck',
    penguin = animal === 'penguin';
  const cat = animal === 'cat',
    otter = animal === 'otter';
  const prefix = 'pet' + ++_mseq + '-';
  const excited = ['correct', 'combo', 'goal'].includes(mood);
  const wear = outfitLayers(prefix, opt, rig, animal);
  const paint = (id) => (id.startsWith('#') ? id : `url(#${prefix}${id})`);
  const shape = (d, color) => `<path d="${d}" fill="${paint(color)}"/>`;
  const oval = (x, y, rx, ry, color) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${paint(color)}"/>`;
  const group = (part, art, transform = '') =>
    art ? `<g class="pet-${part}" transform="${transform}">${art}</g>` : '';
  const mirror = (art) => art + group('mirror', art, 'scale(-1 1)');
  const line = (d, color, weight) =>
    `<path d="${d}" fill="none" stroke="${color}" stroke-linecap="round" stroke-width="${weight}"/>`;
  const fit = (x, y, sx, sy, u, v) => `translate(${x} ${y}) scale(${sx} ${sy}) translate(${-u} ${-v})`;
  const torso = otter
    ? 'M-81 460C-114 493-169 659-120 699C-64 747 72 732 118 697C168 654 116 495 82 460Z'
    : 'M-65 466C-115 495-176 632-99 687C-48 721 55 724 99 687C176 632 115 495 65 466Z';
  const head = duck
    ? 'M-187 326C-168 229-81 186 0 188C98 187 163 231 184 326C246 415 172 505 0 502C-159 506-251 424-187 326Z'
    : penguin
      ? 'M-198 366C-196 261-112 197 0 198C118 196 199 277 199 365C199 454 117 509 0 509C-130 510-202 458-198 366Z'
      : cat
        ? 'M-200 374C-196 270-105 193 0 193C115 193 196 264 199 374C202 466 111 502 0 503C-103 504-205 469-200 374Z'
        : 'M-179 297C-148 198-72 166 0 166C95 166 151 215 178 303C240 430 119 485 0 482C-126 485-238 424-179 297Z';
  const defs =
    mascotPaint(prefix, rig, catById(opt.body), penguin) +
    `<clipPath id="${prefix}face">${shape(head, '#fff')}</clipPath><clipPath id="${prefix}body">${shape(torso, '#fff')}</clipPath>`;
  const clip = (name, art) => `<g clip-path="url(#${prefix}${name})">${art}</g>`;

  function ears() {
    if (
      (duck || penguin) &&
      [
        'hat_straw',
        'hat_wizard',
        'hat_beret',
        'hat_helmet',
        'hat_phone',
        'hat_cat',
        'hat_sprout',
        'hat_crown',
      ].includes(opt.hat)
    )
      return '';
    if (cat && opt.hat === 'hat_cat') return '';
    if (cat && ['hat_helmet', 'hat_phone'].includes(opt.hat))
      return mirror(
        shape('M-168 321Q-198 252-157 204Q-138 181-124 184Q-100 187-70 213Z', 'limb') +
          shape('M-160 262Q-160 211-132 200Q-117 196-92 218Z', 'rose')
      );
    if (otter && opt.hat === 'hat_phone') return '';
    if (duck)
      return (
        shape(
          'M-48 206C-49 104 58 151 66 87Q69 73 86 97C107 133 77 163 53 169Q87 170 106 155C126 151 114 207 66 205Z',
          'limb'
        ) + shape('M-42 179Q-37 139 27 129Q-24 147-42 179', 'shine')
      );
    if (penguin) return shape('M-32 222C-130 189-64 113-27 174C-34 130 14 117 42 205Z', 'limb');
    if (cat)
      return mirror(
        shape('M-165 321Q-217 280-186 150Q-180 121-155 129Q-77 151-42 211Z', 'limb') +
          shape('M-159 282Q-191 217-166 160Q-160 147-143 156Q-99 175-72 218Z', 'rose')
      );
    return mirror(oval(-170, 285, 42, 39, 'limb') + oval(-170, 287, 23, 24, 'nose'));
  }
  function markings() {
    if (penguin)
      return shape(
        'M0 306C-63 222-182 296-171 397C-167 462-95 510 0 511C103 511 175 464 175 384C175 285 60 217 8 304Q5 310 0 306Z',
        'mask'
      );
    if (duck) return '';
    const stripes = cat
      ? mirror(
          shape(
            'M-205 323Q-136 326-146 345Q-150 357-204 356ZM-204 377Q-134 366-146 387Q-153 407-196 414ZM-83 189Q-46 291-42 199Z',
            '#e57011'
          )
        ) + shape('M-24 185Q-6 246 5 252Q23 258 18 185Z', '#e9791a')
      : '';
    return stripes + oval(0, otter ? 412 : 419, otter ? 168 : 113, otter ? 93 : 74, 'belly');
  }
  function face() {
    const cheek = opt.mouth === 'mouth_blush' ? 53 : 34;
    const blush = mirror(oval(-134, eye + 48, cheek, cheek * 0.91, 'cheek'));
    const shopEyes = opt.eyes && !['eyes_default', 'face_round', 'face_sun'].includes(opt.eyes);
    let pupils = mirror(
      oval(-gap, eye + 21, 25, 13, 'shade') +
        oval(-gap, eye, 20, 28, 'eye') +
        oval(-gap + 5, eye - 13, 6, 7.7, '#fffdff') +
        oval(-gap - 5, eye + 15, 4, 2, 'shine')
    );
    if (shopEyes) pupils = group('custom', drawEyes(opt.eyes), fit(0, eye, gap / 11.5, 5.4, 60, 70));
    const lid = mirror(line(`M${-gap - 21} ${eye + 4}q20 -32 42 0`, '#26173c', 11));
    const brows = mirror(line(`M${-gap - 18} ${eye - 35}q24 1 33 -12`, '#623646', 6));
    const glasses =
      opt.eyes === 'face_round'
        ? mirror(
            `<circle cx="${-gap}" cy="${eye}" r="48" fill="#fafaff" fill-opacity=".15" stroke="#3b3458" stroke-width="9"/>`
          ) + line(`M${-gap + 48} ${eye}q28 -12 ${gap * 2 - 96} 0`, '#3b3458', 8)
        : opt.eyes === 'face_sun'
          ? group('shades', drawEyes(opt.eyes), fit(0, eye, gap / 11.5, 5.8, 60, 70))
          : '';
    const y = eye + (duck ? 59 : penguin ? 47 : cat ? 39 : 60);
    const mouth =
      shape('M-50 0Q-42 64 0 65Q43 65 50 0Z', 'smile') +
      shape('M-33 42Q-24 28 0 34Q23 28 33 42Q0 85-33 42', 'rose');
    // 부리 자체(아래·위)는 입 표정과 분리해 두어, 놀란 표정에서도 부리가 남습니다.
    const billLower = shape(duck ? 'M-80 2Q0 158 80 2Z' : 'M-42 1Q0 116 42 1Z', 'bill');
    const billUpper = shape(
      duck
        ? 'M-78-16C-36-9-32-44 0-44C33-44 37-10 78-16C105-14 99 21 62 13Q0-4-62 13C-99 21-105-14-78-16'
        : 'M-44-1C-24-11-14-36 1-36C17-36 29-10 45-1Q57 19 24 10Q0 3-24 10Q-57 19-44-1',
      'bill'
    );
    const bill = billLower + group('laugh', mouth, duck ? 'scale(1.22 1)' : 'scale(.77 .75)') + billUpper;
    const muzzle =
      mirror(
        oval(-32, 7, 44, 27, 'shade') +
          oval(-31, -6, 35, 28, 'belly') +
          (otter
            ? oval(-43, -8, 2.6, 2.6, '#cb7d54') +
              oval(-48, 3, 2, 2, '#cb7d54') +
              oval(-36, 1, 2, 2, '#cb7d54')
            : '')
      ) +
      group(
        'nose',
        shape('M-24-24C-34-49 34-49 24-24Q0 7-24-24', cat ? 'rose' : 'nose'),
        otter ? 'translate(0 -5) scale(1.3)' : 'scale(.85)'
      );
    const whiskers = mirror(line('M104 1Q140-10 165 1M104 20Q145 26 165 47', '#fff4d9', 6));
    const custom = opt.mouth && !['mouth_default', 'mouth_blush'].includes(opt.mouth);
    const kitty = opt.mouth === 'mouth_nyang';
    // 상점 표정을 골라도 캐릭터 고유의 부리·주둥이·코·수염은 그대로 남깁니다.
    // (drawMouth가 입 모양만 덧그리고, 받쳐 주는 얼굴 부분은 여기서 깔아 줍니다.)
    const base =
      duck || penguin
        ? oval(0, 28, duck ? 73 : 52, 31, 'bill') + oval(-18, 12, 18, 5, 'shine')
        : muzzle + (opt.mouth === 'mouth_whisker' ? '' : whiskers);
    const smile = custom
      ? base + group('expression', drawMouth(opt.mouth), fit(0, kitty ? 24 : 26, 5, 5, 60, 82))
      : duck || penguin
        ? bill
        : group('laugh', mouth, 'translate(0 5) scale(.86 .92)') + muzzle + whiskers;
    const mouthTf = `translate(0 ${y}) scale(${mood === 'wrong' ? 0.83 : 1})`;
    const mouthShadow = oval(0, 42, duck ? 92 : 54, 36, 'shade');
    // 놀란 표정(.surprised)은 .pet-mouth를 숨기므로, 코·주둥이·수염·부리는
    // .pet-gasp 쪽에도 같은 자리로 한 번 더 그려 입만 'O'로 바뀌게 합니다.
    const faceBase = custom ? base : duck || penguin ? billLower + billUpper : muzzle + whiskers;
    return (
      group('blush', blush) +
      group('eyes', excited ? lid : pupils) +
      group('lids', mood === 'wrong' ? brows : '') +
      group('glasses', glasses) +
      group('mouth', mouthShadow + smile, mouthTf) +
      (noAnim
        ? ''
        : group(
            'gasp',
            group('face', mouthShadow + faceBase, mouthTf) +
              oval(0, y + 21, 26, 34, duck || penguin ? 'bill' : 'belly') +
              oval(0, y + 21, 18, 24, 'smile')
          ))
    );
  }
  function tail() {
    if (cat)
      return (
        shape('M81 663Q170 638 151 598C129 540 202 526 220 575Q252 679 92 711Z', 'limb') +
        shape(
          'M116 646Q158 666 157 691L188 670Q175 636 140 622ZM151 601Q186 596 224 621C247 544 127 508 151 601Z',
          '#df6813'
        )
      );
    if (otter) return shape('M89 626C187 652 152 563 198 586C246 641 173 760 91 722Z', 'limb');
    return '';
  }
  function arm(side) {
    const left = side === 'left';
    if (otter)
      return shape(
        'M-99 495C-149 528-129 627-46 595Q-8 582-22 562Q-2 547-21 530Q-21 498-64 509C-90 525-70 477-99 495Z',
        'limb'
      );
    if (penguin)
      return shape('M-79 507C-131 524-184 432-205 483Q-228 540-118 581C-90 576-54 501-79 507Z', 'limb');
    if (!left && duck)
      return shape('M-72 497C-119 488-139 410-170 457C-205 423-250 484-176 541Q-147 569-110 572Z', 'limb');
    if (!left && cat)
      return (
        shape('M-76 491Q-114 495-134 455L-194 488Q-200 531-132 575Z', 'limb') +
        oval(-160, 483, 48, 46, 'belly') +
        oval(-158, 495, 23, 20, 'rose') +
        [-30, -11, 9, 27].map((x, i) => oval(-160 + x, [482, 464, 459, 469][i], 9, 11, 'rose')).join('')
      );
    return (
      shape('M-78 487C-141 494-212 620-161 621C-159 649-122 649-119 617Q-105 558-76 509Z', 'limb') +
      shape('M-161 587Q-132 514-88 507Q-122 517-161 587', 'shine')
    );
  }
  function paw(side) {
    const transform = side === 'right' ? 'scale(-1 1)' : '';
    const limb = group('arm', arm(side), transform);
    const silhouette = arm(side)
      .replaceAll('<path ', `<path transform="${transform}" `)
      .replaceAll('<ellipse ', `<ellipse transform="${transform}" `);
    const sleeve = wear[side]
      ? `<defs><clipPath id="${prefix}${side}">${silhouette}</clipPath></defs>${clip(side, wear[side])}`
      : '';
    return group(side, limb + sleeve + (side === 'right' ? group('prop', wear.hand) : ''));
  }
  function scene() {
    if (!opt.scene) return '';
    if (opt.scene === 'scene_moon')
      return (
        oval(0, 402, 270, 314, '#5d5597') +
        shape('M-222 210Q-205 76-68 65C-126 158-71 189-28 193Q-134 270-222 210Z', '#fff0ab') +
        star4(-228, 310, 19) +
        star4(212, 216, 26) +
        star4(239, 424, 15, '#fff')
      );
    if (opt.scene === 'scene_spring')
      return (
        oval(0, 402, 270, 314, '#ffdfed') +
        oval(0, 603, 271, 111, '#a2dac5') +
        mirror(
          shape('M-195 656Q-258 626-236 554Q-196 587-195 656Z', '#479e80') +
            shape('M-235 528Q-265 495-233 489Q-200 458-208 505Q-174 518-214 535Z', '#fa83a4') +
            oval(-223, 513, 12, 12, '#fff3cc')
        )
      );
    return '';
  }
  const legs = mirror(
    oval(-80, 706, 36, 21, duck || penguin ? 'bill' : 'limb') +
      oval(-80, 725, 61, 25, 'toe') +
      [0, 1, 2].map((i) => oval(-116 + i * 31, 727, 24 + i * 3, 20 + i, 'toe')).join('')
  );
  const belly = shape(
    'M-18 487C-45 499-103 584-85 645C-65 725 73 728 88 644C105 570 41 475-18 487Z',
    penguin ? 'mask' : 'belly'
  );
  const headArt =
    group('hat-back', wear.hatBack) +
    group('ears', ears()) +
    shape(head, 'fur') +
    clip('face', markings()) +
    shape(
      `M-158 ${hat + 105}Q-145 ${hat + 54}-79 ${hat + 22}C-39 ${hat + 4}-36 ${hat + 33}-76 ${hat + 41}Q-126 ${hat + 64}-158 ${hat + 105}`,
      'shine'
    ) +
    clip('face', wear.hatShade) +
    face() +
    group('hat', wear.hat);
  const body =
    shape(torso, 'limb') +
    clip(
      'body',
      belly +
        (cat ? mirror(oval(-122, 615, 25, 13, '#e27319') + oval(-122, 652, 26, 14, '#e27319')) : '') +
        group('cloth', wear.shirt) +
        oval(0, collar, 165, 34, 'shade')
    );
  const bodyArt =
    group('torso', group('back', wear.back) + group('tail', tail()) + body + group('trim', wear.trim)) +
    group('legs', legs) +
    group('head', group('tilt', headArt, `rotate(${tilt} 0 350)`)) +
    paw('left') +
    paw('right');
  const sparkles = excited ? star4(-219, 284, 37) + star4(214, 194, 34) + star4(239, 335, 17) : '';
  const confetti =
    mood === 'goal'
      ? Array.from(
          { length: 18 },
          (_, i) =>
            `<rect x="${(i % 2 ? 1 : -1) * (155 + ((i * 31) % 102))}" y="${88 + ((i * 67) % 341)}" width="13" height="28" fill="${['#ff798f', '#8061ff', '#1bbf94', '#ffcf47'][i % 4]}" style="animation-delay:${i * 0.06}s"/>`
        ).join('')
      : '';
  return `<svg aria-hidden="true" class="mascot-svg species-${animal} ${noAnim ? 'still' : 'live'} ${mood}" width="${size}" height="${size}" viewBox="-267 24 534 766" xmlns="http://www.w3.org/2000/svg">
    <defs>${defs}${wear.defs}</defs>${group('scene', scene())}${oval(0, 739, 202, 29, 'floor')}
    ${group('jump', group('pose', bodyArt))}${group('sparkles', sparkles)}${group('party', confetti)}</svg>`;
}
