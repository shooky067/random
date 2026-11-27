/* =========================================================
   나의 뽑기 기계 — 시리즈·피규어 데이터와 확률 설정
   ---------------------------------------------------------
   · 이 파일만 고치면 피규어 추가·수정, 확률 변경이 가능해요.
   · 모든 캐릭터는 이 앱을 위해 새로 만든 오리지널 디자인입니다.
   · 수정한 뒤에는 sw.js 맨 위의 CACHE_VERSION 숫자를 올려 주세요.
   ========================================================= */

/* ---------- 1. 확률·보장(천장)·조각 설정 (확률 정보 화면에 그대로 표시) ---------- */
window.GACHA_CONFIG = {
  // 등급별 확률(%) — 합계 100이 되도록. 같은 등급 안에서는 모든 피규어가 같은 확률.
  rates: { common: 60, rare: 28, epic: 9, legend: 3 },
  // 반짝이(홀로그램) 버전으로 변형될 확률(%) — 등급과 상관없이 추가로 적용
  shinyRate: 2,
  // 보장(천장): N회 안에 해당 등급 이상이 최소 1개 나오도록 보장
  pity: { rare: 10, epic: 30, legend: 80 },
  // 중복 1개당 얻는 조각
  dupPieces: { common: 1, rare: 3, epic: 8, legend: 20 },
  // 조각 교환에 필요한 조각 수 (도감에 아직 없는 피규어와 교환)
  exchangeCost: { common: 10, rare: 30, epic: 80, legend: 200 },
  // 코인
  coins: {
    start: 100,          // 처음 시작 코인
    single: 10,          // 1회 뽑기
    ten: 90,             // 10연뽑
    dailyBase: 30,       // 출석 보너스 기본값
    dailyStep: 5,        // 연속 출석 하루당 추가
    dailyMax: 60,        // 출석 보너스 상한
    seriesComplete: 100, // 시리즈 완성 보상
    allComplete: 300     // 전체 완성 보상
  },
  // 인형뽑기 모드
  claw: { freePerDay: 3, cost: 10, maxChance: 85, minChance: 5 }
};

/* ---------- 2. 등급 이름·색 ---------- */
window.RARITIES = {
  common: { name: '일반', short: 'N',  color: '#7BC8A4', order: 0 },
  rare:   { name: '레어', short: 'R',  color: '#5AA9F2', order: 1 },
  epic:   { name: '에픽', short: 'E',  color: '#B57BF0', order: 2 },
  legend: { name: '전설', short: 'L',  color: '#F5B731', order: 3 }
};

/* ---------- 3. 시리즈 ---------- */
// capsule: 시리즈를 완성하면 해금되는 특별 캡슐 색 [위, 아래]
window.SERIES = [
  { id: 'animal', name: '동글동글 동물 친구들', emoji: '🐾', capsule: ['#FFB5C8', '#FFE7A8'] },
  { id: 'snack',  name: '간식 요정',           emoji: '🍡', capsule: ['#FFD3A5', '#FFF3F0'] },
  { id: 'space',  name: '우주 탐험대',         emoji: '🚀', capsule: ['#6F7BF7', '#C9F0FF'] },
  { id: 'forest', name: '숲속 정령',           emoji: '🌿', capsule: ['#8FD18B', '#F3FFD9'] },
  { id: 'sea',    name: '바다 친구들',         emoji: '🌊', capsule: ['#5CC8E8', '#E3FBFF'] },
  { id: 'retro',  name: '레트로 장난감',       emoji: '🧸', capsule: ['#F28B82', '#FFF0B3'] }
];

/* ---------- 4. 피규어 ----------
   look(그림 설정값):
   body   몸통: round 동글 | square 네모 | drop 물방울 | star 별 | tri 삼각 | bean 콩 | cloud 구름
               | dome 반구 | egg 오뚝이 | cone 콘 | ufo 비행접시
   c, c2  몸 색, 보조 색(배·무늬·귀 안쪽)
   pattern 무늬: none | belly | dots | sprinkle | crater | stars | scale | bark | hex | wave | stripe
               | studs | dice | buttons | clock | spikes
   eyes   눈: dot | happy | sparkle | sleepy | wink | big | line | reel | pixel | screen
   mouth  입: smile | open | cat | o | tongue | flat | beak | teeth | none
   cheek  볼터치: true / false
   ears   귀·더듬이: none | cat | bear | bunny | mouse | antenna | horn | sprout | antler | unihorn | fin | tuft
   wings  날개: none | angel | fairy | bat | panel
   tail   꼬리: none | round | long | fish | tentacle
   acc    소품: none | hat | crown | glasses | ribbon | helmet | flower | scarf | bowtie | leafhat | wizard
               | cherry | ring | acorncap | shroom | shell | sailor | tallhat | pinwheel | clam | lure | headphone
   a      소품 색
*/
window.FIGURES = [
  /* ── 동글동글 동물 친구들 ── */
  { id: 'animal-01', series: 'animal', rarity: 'common', name: '말랑곰 몽이', desc: '주머니에 꿀 대신 뭉게구름을 넣고 다녀요.',
    look: { body: 'round', c: '#C99A6E', c2: '#F2DCC2', pattern: 'belly', eyes: 'dot', mouth: 'smile', cheek: true, ears: 'bear', acc: 'none' } },
  { id: 'animal-02', series: 'animal', rarity: 'common', name: '귀쫑긋 토토', desc: '당근보다 당근 모양 젤리를 더 좋아해요.',
    look: { body: 'egg', c: '#FFF4F6', c2: '#FFC2D1', eyes: 'big', mouth: 'cat', cheek: true, ears: 'bunny', tail: 'round', acc: 'none' } },
  { id: 'animal-03', series: 'animal', rarity: 'common', name: '낮잠냥 나비', desc: '하루 스무 시간 자고, 남은 네 시간은 하품해요.',
    look: { body: 'bean', c: '#F7C873', c2: '#FFE9C2', pattern: 'stripe', eyes: 'sleepy', mouth: 'cat', cheek: true, ears: 'cat', tail: 'long', acc: 'none' } },
  { id: 'animal-04', series: 'animal', rarity: 'common', name: '꿀꿀 핑핑', desc: '코를 킁킁하면 맛있는 냄새를 1km 밖에서도 찾아요.',
    look: { body: 'round', c: '#FFB3C1', c2: '#FF8FA6', eyes: 'dot', mouth: 'o', cheek: true, ears: 'cat', acc: 'none' } },
  { id: 'animal-05', series: 'animal', rarity: 'common', name: '볼빵빵 다람', desc: '볼에 도토리를 넣으면 대답을 못 해요.',
    look: { body: 'drop', c: '#D9A066', c2: '#FFF1DD', pattern: 'belly', eyes: 'sparkle', mouth: 'smile', cheek: true, ears: 'mouse', tail: 'long', acc: 'none' } },
  { id: 'animal-06', series: 'animal', rarity: 'common', name: '꽥꽥 오리 뽀', desc: '비 오는 날 웅덩이 점프 대회 3년 연속 1등.',
    look: { body: 'drop', c: '#FFE066', c2: '#FFF6C4', eyes: 'dot', mouth: 'beak', cheek: true, ears: 'tuft', acc: 'none' } },
  { id: 'animal-07', series: 'animal', rarity: 'rare', name: '안경 부엉 박사', desc: '밤마다 별자리 숙제를 대신 해 준대요.',
    look: { body: 'round', c: '#A98467', c2: '#E9D8C4', pattern: 'belly', eyes: 'big', mouth: 'beak', cheek: false, ears: 'tuft', acc: 'glasses', a: '#4A4A6A' } },
  { id: 'animal-08', series: 'animal', rarity: 'rare', name: '리본 양 몽글', desc: '털을 쓰다듬으면 그날 밤 포근한 꿈을 꿔요.',
    look: { body: 'cloud', c: '#FFFFFF', c2: '#FFE3EC', eyes: 'happy', mouth: 'smile', cheek: true, ears: 'bear', acc: 'ribbon', a: '#FF8FB1' } },
  { id: 'animal-09', series: 'animal', rarity: 'rare', name: '목도리 너구 덕', desc: '손 씻기를 세상에서 제일 좋아하는 깔끔쟁이.',
    look: { body: 'round', c: '#9AA0B5', c2: '#E8EAF2', pattern: 'belly', eyes: 'dot', mouth: 'smile', cheek: true, ears: 'bear', tail: 'long', acc: 'scarf', a: '#F28B82' } },
  { id: 'animal-10', series: 'animal', rarity: 'epic', name: '왕관 사자 루루', desc: '갈기를 부풀리면 두 배로 커 보여요. 사실은 겁쟁이래요.',
    look: { body: 'cloud', c: '#F5A35C', c2: '#FFE2B8', pattern: 'belly', eyes: 'sparkle', mouth: 'cat', cheek: true, ears: 'bear', acc: 'crown', a: '#FFD23F' } },
  { id: 'animal-11', series: 'animal', rarity: 'epic', name: '날개냥 솜솜', desc: '꿈속에서만 날 수 있다는 소문이 있어요.',
    look: { body: 'egg', c: '#E6E0FF', c2: '#FFFFFF', eyes: 'wink', mouth: 'cat', cheek: true, ears: 'cat', wings: 'angel', tail: 'long', acc: 'none' } },
  { id: 'animal-12', series: 'animal', rarity: 'legend', name: '별빛 망아지 오로라', desc: '지나간 자리에 무지개 발자국이 반짝반짝 남아요.',
    look: { body: 'egg', c: '#FFFFFF', c2: '#C7B8FF', eyes: 'sparkle', mouth: 'smile', cheek: true, ears: 'unihorn', wings: 'angel', tail: 'long', acc: 'flower', a: '#FF9ECF' } },

  /* ── 간식 요정 ── */
  { id: 'snack-01', series: 'snack', rarity: 'common', name: '딸기 찹쌀 모찌몽', desc: '쭈욱 늘어나는 게 특기, 다시 동글해지는 건 더 특기.',
    look: { body: 'round', c: '#FFD1DC', c2: '#FF7A93', pattern: 'dots', eyes: 'happy', mouth: 'smile', cheek: true, ears: 'sprout', acc: 'none' } },
  { id: 'snack-02', series: 'snack', rarity: 'common', name: '바삭 쿠키 콩이', desc: '부서져도 우유에 퐁당 하면 금방 기운 차려요.',
    look: { body: 'round', c: '#E3B07B', c2: '#7A4B2A', pattern: 'dots', eyes: 'dot', mouth: 'open', cheek: true, ears: 'none', acc: 'none' } },
  { id: 'snack-03', series: 'snack', rarity: 'common', name: '푸딩 탱탱', desc: '흔들면 춤추는 줄 알고 더 신나게 흔들려요.',
    look: { body: 'dome', c: '#FFE08A', c2: '#B5712E', pattern: 'top', eyes: 'dot', mouth: 'cat', cheek: true, ears: 'none', acc: 'none' } },
  { id: 'snack-04', series: 'snack', rarity: 'common', name: '솜사탕 뭉게', desc: '비를 맞으면 작아져서 우산을 꼭 챙겨요.',
    look: { body: 'cloud', c: '#FFC4E1', c2: '#C4E4FF', eyes: 'happy', mouth: 'smile', cheek: true, ears: 'none', acc: 'none' } },
  { id: 'snack-05', series: 'snack', rarity: 'common', name: '젤리곰 말랑', desc: '햇빛에 비추면 몸이 투명하게 반짝여요.',
    look: { body: 'round', c: '#8FE3B0', c2: '#D6FFE6', pattern: 'belly', eyes: 'dot', mouth: 'smile', cheek: true, ears: 'bear', acc: 'none' } },
  { id: 'snack-06', series: 'snack', rarity: 'common', name: '도넛 링링', desc: '가운데 구멍으로 세상을 보는 게 취미예요.',
    look: { body: 'round', c: '#F2C18D', c2: '#FF9EC4', pattern: 'sprinkle', eyes: 'sparkle', mouth: 'open', cheek: true, ears: 'none', acc: 'none' } },
  { id: 'snack-07', series: 'snack', rarity: 'rare', name: '아이스크림 콘콘', desc: '녹기 전에 하고 싶은 말을 빨리빨리 해요.',
    look: { body: 'cone', c: '#BFE7FF', c2: '#E7B36A', eyes: 'happy', mouth: 'tongue', cheek: true, ears: 'none', acc: 'cherry', a: '#FF5C7A' } },
  { id: 'snack-08', series: 'snack', rarity: 'rare', name: '마카롱 쌍둥 롱롱', desc: '위아래가 서로 자기가 더 달콤하다고 우겨요.',
    look: { body: 'bean', c: '#C9B6FF', c2: '#FFF5FB', pattern: 'stripe', eyes: 'dot', mouth: 'smile', cheek: true, ears: 'none', acc: 'ribbon', a: '#FF8FB1' } },
  { id: 'snack-09', series: 'snack', rarity: 'rare', name: '붕어빵 붕붕', desc: '속이 팥인지 슈크림인지 본인도 몰라요.',
    look: { body: 'bean', c: '#E9A75A', c2: '#C47A34', pattern: 'scale', eyes: 'big', mouth: 'o', cheek: true, ears: 'fin', tail: 'fish', acc: 'none' } },
  { id: 'snack-10', series: 'snack', rarity: 'epic', name: '생크림 공주 케이', desc: '생일 노래만 들리면 어디서든 달려와요.',
    look: { body: 'dome', c: '#FFFFFF', c2: '#FF9EB5', pattern: 'top', eyes: 'sparkle', mouth: 'smile', cheek: true, ears: 'none', acc: 'cherry', a: '#FF4D6D' } },
  { id: 'snack-11', series: 'snack', rarity: 'epic', name: '초코 마법사 카카', desc: '주문을 외우면 숟가락이 초코 숟가락이 돼요.',
    look: { body: 'drop', c: '#8A5A3C', c2: '#C89B7B', pattern: 'belly', eyes: 'wink', mouth: 'smile', cheek: true, ears: 'none', acc: 'wizard', a: '#6C5CE7' } },
  { id: 'snack-12', series: 'snack', rarity: 'legend', name: '황금 꿀단지 허니', desc: '한 방울만 떨어뜨려도 온 동네가 달콤해져요.',
    look: { body: 'round', c: '#FFC83D', c2: '#FFE9A3', pattern: 'belly', eyes: 'sparkle', mouth: 'open', cheek: true, ears: 'antenna', wings: 'fairy', acc: 'crown', a: '#FFF3B0' } },

  /* ── 우주 탐험대 ── */
  { id: 'space-01', series: 'space', rarity: 'common', name: '외계 꼬마 뿅', desc: '지구어는 "안녕"이랑 "배고파"만 알아요.',
    look: { body: 'drop', c: '#9BE88B', c2: '#D8FFD0', eyes: 'big', mouth: 'o', cheek: true, ears: 'antenna', acc: 'none' } },
  { id: 'space-02', series: 'space', rarity: 'common', name: '별똥 반짝', desc: '소원을 들어주느라 매일 밤 야근 중이에요.',
    look: { body: 'star', c: '#FFE066', c2: '#FFF6BF', eyes: 'happy', mouth: 'smile', cheek: true, ears: 'none', acc: 'none' } },
  { id: 'space-03', series: 'space', rarity: 'common', name: '달토끼 콩콩', desc: '달에서 떡 대신 쿠키를 굽기 시작했대요.',
    look: { body: 'egg', c: '#F4F1FF', c2: '#FFC9E0', eyes: 'dot', mouth: 'cat', cheek: true, ears: 'bunny', acc: 'helmet', a: '#BDE6FF' } },
  { id: 'space-04', series: 'space', rarity: 'common', name: '로봇 삐삐', desc: '기분이 좋으면 머리에서 삐빅 소리가 나요.',
    look: { body: 'square', c: '#B8C4D6', c2: '#7EE0D2', pattern: 'buttons', eyes: 'screen', mouth: 'flat', cheek: true, ears: 'antenna', acc: 'none' } },
  { id: 'space-05', series: 'space', rarity: 'common', name: '운석 데굴', desc: '울퉁불퉁하지만 마음은 누구보다 동글해요.',
    look: { body: 'round', c: '#A99BC9', c2: '#7D6EA8', pattern: 'crater', eyes: 'dot', mouth: 'smile', cheek: true, ears: 'none', acc: 'none' } },
  { id: 'space-06', series: 'space', rarity: 'common', name: '혜성 슝슝', desc: '너무 빨라서 사진엔 꼬리만 찍혀요.',
    look: { body: 'drop', c: '#7CC6FF', c2: '#E0F4FF', eyes: 'wink', mouth: 'open', cheek: true, ears: 'none', tail: 'long', acc: 'none' } },
  { id: 'space-07', series: 'space', rarity: 'rare', name: '우주비행사 펭', desc: '헬멧에 김이 서려도 씩씩하게 전진!',
    look: { body: 'round', c: '#4B5A8C', c2: '#FFFFFF', pattern: 'belly', eyes: 'dot', mouth: 'beak', cheek: true, ears: 'none', acc: 'helmet', a: '#BDE6FF' } },
  { id: 'space-08', series: 'space', rarity: 'rare', name: '고리 행성 링고', desc: '고리를 훌라후프처럼 돌리는 게 자랑이에요.',
    look: { body: 'round', c: '#FFB27A', c2: '#FFD9B8', pattern: 'stripe', eyes: 'happy', mouth: 'smile', cheek: true, ears: 'none', acc: 'ring', a: '#C7A6FF' } },
  { id: 'space-09', series: 'space', rarity: 'rare', name: '통신 위성 핑', desc: '하루에 별 편지를 천 통씩 배달해요.',
    look: { body: 'square', c: '#E3E8F0', c2: '#6FA8FF', eyes: 'dot', mouth: 'smile', cheek: true, ears: 'antenna', wings: 'panel', acc: 'none' } },
  { id: 'space-10', series: 'space', rarity: 'epic', name: '은하 고래 미리', desc: '헤엄칠 때마다 등에서 작은 별이 뿜어져 나와요.',
    look: { body: 'bean', c: '#3E4C9E', c2: '#9FB3FF', pattern: 'stars', eyes: 'happy', mouth: 'smile', cheek: true, ears: 'none', tail: 'fish', acc: 'none' } },
  { id: 'space-11', series: 'space', rarity: 'epic', name: '비행접시 선장 둥실', desc: '주차를 못 해서 늘 공중에 떠 있어요.',
    look: { body: 'ufo', c: '#C9F2E4', c2: '#9AA7C7', eyes: 'big', mouth: 'smile', cheek: true, ears: 'antenna', acc: 'none' } },
  { id: 'space-12', series: 'space', rarity: 'legend', name: '별의 왕 코스모', desc: '밤하늘 별을 하나하나 이름 붙여 외우고 있어요.',
    look: { body: 'star', c: '#FFD447', c2: '#FFF3B0', pattern: 'stars', eyes: 'sparkle', mouth: 'open', cheek: true, ears: 'none', wings: 'angel', acc: 'crown', a: '#FF9ECF' } },

  /* ── 숲속 정령 ── */
  { id: 'forest-01', series: 'forest', rarity: 'common', name: '도토리 꼬마 톡', desc: '모자가 벗겨지면 부끄러워서 데굴데굴 굴러가요.',
    look: { body: 'egg', c: '#D9A066', c2: '#FFE6C7', eyes: 'dot', mouth: 'smile', cheek: true, ears: 'none', acc: 'acorncap', a: '#8B5E3C' } },
  { id: 'forest-02', series: 'forest', rarity: 'common', name: '버섯 몽실', desc: '비가 오면 키가 한 뼘씩 쑥 자라요.',
    look: { body: 'egg', c: '#FFF3E2', c2: '#FFD1B0', eyes: 'sleepy', mouth: 'smile', cheek: true, ears: 'none', acc: 'shroom', a: '#FF6B6B' } },
  { id: 'forest-03', series: 'forest', rarity: 'common', name: '새싹 뾰롱', desc: '물 한 컵이면 하루 종일 기분이 좋아요.',
    look: { body: 'drop', c: '#B6E388', c2: '#E8FFD2', eyes: 'happy', mouth: 'smile', cheek: true, ears: 'sprout', acc: 'none' } },
  { id: 'forest-04', series: 'forest', rarity: 'common', name: '이끼 뭉치 폭신', desc: '앉으면 푹신해서 다들 낮잠을 자고 가요.',
    look: { body: 'cloud', c: '#7FC77A', c2: '#BCEBB3', pattern: 'dots', eyes: 'sleepy', mouth: 'flat', cheek: true, ears: 'none', acc: 'none' } },
  { id: 'forest-05', series: 'forest', rarity: 'common', name: '솔방울 또르', desc: '건조한 날엔 비늘을 활짝 펴고 기지개를 켜요.',
    look: { body: 'drop', c: '#B07A4F', c2: '#8A5A36', pattern: 'scale', eyes: 'dot', mouth: 'o', cheek: true, ears: 'none', acc: 'none' } },
  { id: 'forest-06', series: 'forest', rarity: 'common', name: '꽃잎 하늘', desc: '바람이 부는 쪽으로 인사하는 게 습관이에요.',
    look: { body: 'round', c: '#FFC6D9', c2: '#FFF0F5', eyes: 'happy', mouth: 'cat', cheek: true, ears: 'none', acc: 'flower', a: '#FFE066' } },
  { id: 'forest-07', series: 'forest', rarity: 'rare', name: '반딧불 깜빡', desc: '길 잃은 친구가 있으면 엉덩이 불빛으로 안내해요.',
    look: { body: 'bean', c: '#FFE97A', c2: '#5E6B3A', pattern: 'stripe', eyes: 'big', mouth: 'smile', cheek: true, ears: 'antenna', wings: 'fairy', acc: 'none' } },
  { id: 'forest-08', series: 'forest', rarity: 'rare', name: '잎사귀 우산 비비', desc: '소나기가 오면 개미 친구들을 우산 아래 모아 줘요.',
    look: { body: 'round', c: '#A8E6CF', c2: '#E5FFF3', eyes: 'dot', mouth: 'smile', cheek: true, ears: 'none', acc: 'leafhat', a: '#5DBB63' } },
  { id: 'forest-09', series: 'forest', rarity: 'rare', name: '여우불 살랑', desc: '꼬리를 흔들 때마다 따뜻한 빛이 퍼져요.',
    look: { body: 'drop', c: '#FF9F5A', c2: '#FFF0E0', pattern: 'belly', eyes: 'wink', mouth: 'cat', cheek: true, ears: 'cat', tail: 'long', acc: 'none' } },
  { id: 'forest-10', series: 'forest', rarity: 'epic', name: '고목 할아버지 무무', desc: '숲에서 제일 오래 살았지만 아직도 옛날얘기가 남았대요.',
    look: { body: 'square', c: '#A47551', c2: '#7A5236', pattern: 'bark', eyes: 'sleepy', mouth: 'smile', cheek: true, ears: 'none', acc: 'leafhat', a: '#7BC67E' } },
  { id: 'forest-11', series: 'forest', rarity: 'epic', name: '이슬 요정 방울', desc: '아침마다 거미줄에 이슬 구슬을 꿰어 놓아요.',
    look: { body: 'drop', c: '#BDEBFF', c2: '#FFFFFF', eyes: 'sparkle', mouth: 'smile', cheek: true, ears: 'none', wings: 'fairy', acc: 'none' } },
  { id: 'forest-12', series: 'forest', rarity: 'legend', name: '숲지기 사슴 엘림', desc: '뿔에 핀 꽃이 지지 않는 한 숲은 늘 푸르러요.',
    look: { body: 'egg', c: '#F2DCC0', c2: '#FFFFFF', pattern: 'dots', eyes: 'sparkle', mouth: 'smile', cheek: true, ears: 'antler', acc: 'flower', a: '#FF9ECF' } },

  /* ── 바다 친구들 ── */
  { id: 'sea-01', series: 'sea', rarity: 'common', name: '문어 꼬물', desc: '다리 여덟 개로 동시에 박수를 칠 수 있어요.',
    look: { body: 'dome', c: '#FF9AA2', c2: '#FFD3D7', pattern: 'dots', eyes: 'happy', mouth: 'o', cheek: true, ears: 'none', tail: 'tentacle', acc: 'none' } },
  { id: 'sea-02', series: 'sea', rarity: 'common', name: '복어 빵빵', desc: '놀라면 부풀지만 금방 바람 빠지듯 웃어요.',
    look: { body: 'round', c: '#FFE38A', c2: '#FFFFFF', pattern: 'spikes', eyes: 'big', mouth: 'o', cheek: true, ears: 'fin', acc: 'none' } },
  { id: 'sea-03', series: 'sea', rarity: 'common', name: '해파리 둥둥', desc: '물결 따라 둥둥, 오늘의 목적지는 없어요.',
    look: { body: 'dome', c: '#E7C6FF', c2: '#FFFFFF', eyes: 'sleepy', mouth: 'smile', cheek: true, ears: 'none', tail: 'tentacle', acc: 'none' } },
  { id: 'sea-04', series: 'sea', rarity: 'common', name: '소라게 집콕', desc: '집이 마음에 안 들면 이사를 자주 다녀요.',
    look: { body: 'round', c: '#FF8A7A', c2: '#FFD7CF', eyes: 'dot', mouth: 'smile', cheek: true, ears: 'antenna', acc: 'shell', a: '#FFE0B5' } },
  { id: 'sea-05', series: 'sea', rarity: 'common', name: '불가사리 반디', desc: '해변에서 별인 척하다가 들키면 웃어요.',
    look: { body: 'star', c: '#FFA680', c2: '#FFE1D2', pattern: 'dots', eyes: 'dot', mouth: 'smile', cheek: true, ears: 'none', acc: 'none' } },
  { id: 'sea-06', series: 'sea', rarity: 'common', name: '물방울 금붕 꼬리', desc: '기억력이 짧다는 건 오해래요. 생일은 다 외워요.',
    look: { body: 'bean', c: '#FF9F43', c2: '#FFE1B8', pattern: 'scale', eyes: 'big', mouth: 'o', cheek: true, ears: 'fin', tail: 'fish', acc: 'none' } },
  { id: 'sea-07', series: 'sea', rarity: 'rare', name: '조개 해달 솔솔', desc: '배 위에 조개를 올려놓고 둥둥 떠서 쉬어요.',
    look: { body: 'round', c: '#B08968', c2: '#F1E3D3', pattern: 'belly', eyes: 'happy', mouth: 'cat', cheek: true, ears: 'bear', acc: 'clam', a: '#C9E4FF' } },
  { id: 'sea-08', series: 'sea', rarity: 'rare', name: '거북 느릿 등딱', desc: '천천히 가도 결국 제일 멀리 가요.',
    look: { body: 'round', c: '#9ED39A', c2: '#5E9E63', pattern: 'hex', eyes: 'sleepy', mouth: 'smile', cheek: true, ears: 'none', acc: 'none' } },
  { id: 'sea-09', series: 'sea', rarity: 'rare', name: '펭귄 선원 뒤뚱', desc: '배를 조종할 땐 뒤뚱거림이 멈춰요. 정말로요!',
    look: { body: 'drop', c: '#3D4F7A', c2: '#FFFFFF', pattern: 'belly', eyes: 'dot', mouth: 'beak', cheek: true, ears: 'none', acc: 'sailor', a: '#FFFFFF' } },
  { id: 'sea-10', series: 'sea', rarity: 'epic', name: '진주 물결 마리', desc: '노래를 부르면 조개들이 진주를 하나씩 선물해요.',
    look: { body: 'bean', c: '#7FD8D0', c2: '#E6FFFB', pattern: 'scale', eyes: 'sparkle', mouth: 'smile', cheek: true, ears: 'fin', tail: 'fish', acc: 'crown', a: '#FFF3F8' } },
  { id: 'sea-11', series: 'sea', rarity: 'epic', name: '깊은 바다 등불 반짝', desc: '깜깜한 바닷속 친구들의 밤길을 밝혀 줘요.',
    look: { body: 'round', c: '#4A5C9C', c2: '#8FA3E8', eyes: 'big', mouth: 'teeth', cheek: true, ears: 'fin', acc: 'lure', a: '#FFF27A' } },
  { id: 'sea-12', series: 'sea', rarity: 'legend', name: '파도의 왕 고래 해솔', desc: '숨을 내쉬면 하늘에 작은 무지개가 떠요.',
    look: { body: 'bean', c: '#5DA9E9', c2: '#E3F4FF', pattern: 'wave', eyes: 'happy', mouth: 'smile', cheek: true, ears: 'none', tail: 'fish', acc: 'crown', a: '#FFD447' } },

  /* ── 레트로 장난감 ── */
  { id: 'retro-01', series: 'retro', rarity: 'common', name: '태엽 병정 딸깍', desc: '태엽을 감으면 딱 세 걸음 행진해요.',
    look: { body: 'square', c: '#F28B82', c2: '#FFE08A', pattern: 'buttons', eyes: 'dot', mouth: 'flat', cheek: true, ears: 'none', acc: 'tallhat', a: '#3D4F7A' } },
  { id: 'retro-02', series: 'retro', rarity: 'common', name: '오뚝이 벌떡', desc: '넘어져도 넘어져도 웃으면서 일어나요.',
    look: { body: 'egg', c: '#FF6F61', c2: '#FFF1E6', pattern: 'belly', eyes: 'happy', mouth: 'open', cheek: true, ears: 'none', acc: 'none' } },
  { id: 'retro-03', series: 'retro', rarity: 'common', name: '팽이 뱅글', desc: '어지럼증이 뭔지 한 번도 느껴 본 적 없대요.',
    look: { body: 'tri', c: '#7EC8E3', c2: '#FFD166', pattern: 'stripe', eyes: 'dot', mouth: 'smile', cheek: true, ears: 'none', acc: 'none' } },
  { id: 'retro-04', series: 'retro', rarity: 'common', name: '주사위 데굴', desc: '오늘 운세는 굴려 봐야 알 수 있어요.',
    look: { body: 'square', c: '#FFFFFF', c2: '#FF5C7A', pattern: 'dice', eyes: 'dot', mouth: 'smile', cheek: true, ears: 'none', acc: 'none' } },
  { id: 'retro-05', series: 'retro', rarity: 'common', name: '요요 통통', desc: '멀리 갔다가도 꼭 다시 돌아오는 의리파.',
    look: { body: 'round', c: '#B39DDB', c2: '#FFE0F0', pattern: 'stripe', eyes: 'wink', mouth: 'smile', cheek: true, ears: 'none', acc: 'none' } },
  { id: 'retro-06', series: 'retro', rarity: 'common', name: '블록 쌓기 네모', desc: '다른 블록만 보면 붙고 싶어서 근질근질해요.',
    look: { body: 'square', c: '#6FB7FF', c2: '#A8D4FF', pattern: 'studs', eyes: 'dot', mouth: 'open', cheek: true, ears: 'none', acc: 'none' } },
  { id: 'retro-07', series: 'retro', rarity: 'rare', name: '카세트 테이프 감감', desc: '연필로 감아 주면 옛날 노래를 흥얼거려요.',
    look: { body: 'square', c: '#FFB86B', c2: '#5B4B6E', eyes: 'reel', mouth: 'smile', cheek: true, ears: 'none', acc: 'headphone', a: '#5B4B6E' } },
  { id: 'retro-08', series: 'retro', rarity: 'rare', name: '깡통 로봇 덜컹', desc: '걸을 때마다 덜컹덜컹, 그게 바로 박자예요.',
    look: { body: 'square', c: '#C3CCD6', c2: '#FF8C8C', pattern: 'buttons', eyes: 'big', mouth: 'teeth', cheek: true, ears: 'antenna', acc: 'bowtie', a: '#FF5C7A' } },
  { id: 'retro-09', series: 'retro', rarity: 'rare', name: '바람개비 빙빙', desc: '바람 한 점 없는 날엔 스스로 입으로 불어요.',
    look: { body: 'round', c: '#FFF3B0', c2: '#FFFFFF', eyes: 'happy', mouth: 'o', cheek: true, ears: 'none', acc: 'pinwheel', a: '#FF7EB6' } },
  { id: 'retro-10', series: 'retro', rarity: 'epic', name: '휴대 게임기 픽셀', desc: '최고 점수를 깨면 화면 속 눈이 하트로 바뀌어요.',
    look: { body: 'square', c: '#9EE6C9', c2: '#2F4858', pattern: 'buttons', eyes: 'pixel', mouth: 'none', cheek: true, ears: 'none', acc: 'none' } },
  { id: 'retro-11', series: 'retro', rarity: 'epic', name: '오르골 발레 사르르', desc: '뚜껑을 열면 한 바퀴 빙그르르 돌고 인사해요.',
    look: { body: 'dome', c: '#FFC8DD', c2: '#FFFFFF', pattern: 'top', eyes: 'sparkle', mouth: 'smile', cheek: true, ears: 'none', acc: 'ribbon', a: '#BDB2FF' } },
  { id: 'retro-12', series: 'retro', rarity: 'legend', name: '황금 태엽 시계 째깍', desc: '하루에 딱 1초를 몰래 더 만들어 준대요.',
    look: { body: 'round', c: '#FFCF4A', c2: '#FFF7DA', pattern: 'clock', eyes: 'sparkle', mouth: 'smile', cheek: true, ears: 'antenna', wings: 'angel', acc: 'crown', a: '#FF8FB1' } }
];
