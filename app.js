'use strict';
/* 인생피자 · Slice of Life — game flow */

const $ = id => document.getElementById(id);
const T = (o) => (o && typeof o === 'object' && 'ko' in o) ? o[state.lang] : o;

/* ---------------- content ---------------- */
const STEPS = [
  {
    id: 'base', multi: true, skip: true,
    name: { ko: '나의 바탕', en: 'My Base' },
    q: { ko: '요즘의 나는 어떤 모습인가요?', en: 'What are you like these days?' },
    sub: { ko: '마음이 가는 재료를 골라주세요. 여러 개여도, 하나도 없어도 괜찮아요.', en: 'Pick whatever feels like you. One, a few, or none.' },
    host: { ko: '주문 받았어요. 오늘은 당신의 이야기로 피자를 만들 거예요. 우선 재료부터 골라볼까요.', en: "Got it. Let's make a pizza out of your day. Toppings first." },
    caption: { ko: '도우는 삶의 바탕이에요.', en: 'The dough is the ground you stand on.' },
    next: { ko: '기억으로 넘어가기', en: 'On to a memory' },
    namePh: { ko: '예: 아직 찾는 중인 나', en: 'e.g. Me, still looking' },
    options: [
      { id: 'curious', sprite: 'mushroom', label: { ko: '호기심 많은 나', en: 'Curious me' }, sub: { ko: '새로운 것에 마음이 가요', en: 'New things pull me in' }, ing: { ko: '버섯', en: 'Mushroom' }, tag: { ko: '호기심', en: 'curiosity' } },
      { id: 'kind', sprite: 'basil', label: { ko: '다정한 나', en: 'Caring me' }, sub: { ko: '누군가를 챙길 때 나다워요', en: 'I feel most like me when I look after someone' }, ing: { ko: '바질', en: 'Basil' }, tag: { ko: '다정함', en: 'kindness' } },
      { id: 'doer', sprite: 'pepper', label: { ko: '움직이는 나', en: 'Doer me' }, sub: { ko: '일단 한 번 해보고 싶어요', en: "I'd rather just try it" }, ing: { ko: '피망', en: 'Bell pepper' }, tag: { ko: '용기', en: 'courage' } },
      { id: 'steady', sprite: 'olive', label: { ko: '꾸준한 나', en: 'Steady me' }, sub: { ko: '작은 일들을 오래 이어가요', en: 'I keep small things going for a long time' }, ing: { ko: '올리브', en: 'Olive' }, tag: { ko: '꾸준함', en: 'steadiness' } },
      { id: 'laugh', sprite: 'tomato', label: { ko: '잘 웃는 나', en: 'Laughing me' }, sub: { ko: '작은 일에도 웃음이 나요', en: 'Little things make me laugh' }, ing: { ko: '토마토', en: 'Tomato' }, tag: { ko: '웃음', en: 'laughter' } },
      { id: 'think', sprite: 'spinach', label: { ko: '생각이 많은 나', en: 'Thinking me' }, sub: { ko: '요즘 이런저런 고민이 많아요', en: "My head's been full lately" }, ing: { ko: '시금치', en: 'Spinach' }, tag: { ko: '고민', en: 'thoughtfulness' } },
      { id: 'tired', sprite: 'onion', label: { ko: '조금 지친 나', en: 'A little tired me' }, sub: { ko: '잠깐 쉬고 싶은 요즘이에요', en: 'I could use a pause lately' }, ing: { ko: '양파', en: 'Onion' }, tag: { ko: '쉼', en: 'rest' } },
    ],
  },
  {
    id: 'memory', multi: true, skip: true,
    name: { ko: '기억 한 조각', en: 'A Piece of Memory' },
    q: { ko: '최근, 간직하고 싶은 순간이 있나요?', en: 'Is there a recent moment you want to keep?' },
    sub: { ko: '그 순간은 어떤 맛을 닮았나요?', en: 'What does that moment taste like?' },
    host: { ko: '아주 사소한 기억이어도 좋아요.', en: 'A small one is fine.' },
    caption: { ko: '잊고 싶지 않은 순간을 올려요.', en: "Adding a moment you want to keep." },
    next: { ko: '기억을 올려두기', en: 'Place the memory' },
    namePh: { ko: '예: 친구와 밤늦게 먹은 저녁', en: 'e.g. A late dinner with a friend' },
    options: [
      { id: 'warm', sprite: 'meatball', label: { ko: '따뜻했던 순간', en: 'A warm moment' }, sub: { ko: '함께 먹었던 밥, 익숙한 온기', en: 'A shared meal, a familiar warmth' }, ing: { ko: '미트볼', en: 'Meatball' }, tag: { ko: '온기', en: 'warmth' } },
      { id: 'proud', sprite: 'corn', label: { ko: '뿌듯했던 순간', en: 'A proud moment' }, sub: { ko: '작아도 내가 해낸 일', en: 'Something I did, however small' }, ing: { ko: '옥수수', en: 'Corn' }, tag: { ko: '뿌듯함', en: 'pride' } },
      { id: 'first', sprite: 'pineapple', label: { ko: '처음 만난 순간', en: 'A first time' }, sub: { ko: '낯선 길, 새로운 발견', en: 'A strange road, a new discovery' }, ing: { ko: '파인애플', en: 'Pineapple' }, tag: { ko: '설렘', en: 'discovery' } },
      { id: 'dear', sprite: 'pepperoni', label: { ko: '소중한 사람과의 순간', en: 'A moment with someone dear' }, sub: { ko: '다시 떠올리고 싶은 얼굴', en: 'A face I want to remember' }, ing: { ko: '페퍼로니', en: 'Pepperoni' }, tag: { ko: '그리움', en: 'someone dear' } },
      { id: 'quiet', sprite: 'shrimp', label: { ko: '고요했던 순간', en: 'A quiet moment' }, sub: { ko: '혼자만의 조용한 시간', en: 'Time alone, in peace' }, ing: { ko: '새우', en: 'Shrimp' }, tag: { ko: '고요', en: 'stillness' } },
    ],
  },
  {
    id: 'worry', skip: true,
    name: { ko: '걱정을 담는 자리', en: 'A Place for Worry' },
    q: { ko: '지금 마음에 품고 있는 걱정이 있나요?', en: 'Is there a worry you are carrying right now?' },
    sub: { ko: '걱정은 가장자리 크러스트에 감싸 담아요.', en: 'Worries go into the crust, around the edge.' },
    host: { ko: '가장자리에 조심히 담아둘게요. 지금은 말하지 않아도 괜찮아요.', en: "I'll tuck it into the edge. You don't have to tell me what it is." },
    caption: { ko: '걱정이 있어도, 한 판은 완성돼요.', en: 'A pizza still works with a worry in it.' },
    next: { ko: '이 모습도 담아두기', en: 'Keep this too' },
    namePh: { ko: '예: 졸업 다음의 나', en: 'e.g. Me, after graduation' },
    options: [
      { id: 'future', crust: 'future', label: { ko: '앞으로의 일', en: "What's ahead" }, sub: { ko: '진로, 졸업, 다음 걸음', en: 'Career, graduation, the next step' }, ing: { ko: '앞날을 품은 크러스트', en: 'Crust holding the future' }, tag: { ko: '앞날', en: 'the future' } },
      { id: 'people', crust: 'people', label: { ko: '사람 사이의 일', en: 'Between people' }, sub: { ko: '관계, 거리, 서로의 마음', en: 'Relationships, distance, each other' }, ing: { ko: '관계를 품은 크러스트', en: 'Crust holding relationships' }, tag: { ko: '관계', en: 'relationships' } },
      { id: 'self', crust: 'self', label: { ko: '나에 대한 일', en: 'About myself' }, sub: { ko: '내가 누구인지, 잘하고 있는지', en: "Who I am, whether I'm doing okay" }, ing: { ko: '나를 품은 크러스트', en: 'Crust holding myself' }, tag: { ko: '나', en: 'myself' } },
      { id: 'none', label: { ko: '오늘은 담지 않을래요', en: 'Not today' }, sub: { ko: '크러스트 없이 가볍게', en: 'Light, with a plain edge' } },
    ],
  },
  {
    id: 'dream', skip: true,
    name: { ko: '내일을 잇는 치즈', en: 'Cheese for Tomorrow' },
    q: { ko: '앞으로 어떤 사람이 되고 싶나요?', en: 'Who would you like to become?' },
    sub: { ko: '치즈는 지금의 재료와 앞으로의 바람을 이어줘요.', en: "Cheese ties today's you to the one you hope to be." },
    host: { ko: '크고 멋진 답이 아니어도 돼요. 오늘 바라는 모습이면 충분해요.', en: "It doesn't have to be a big answer. Just what you hope for today." },
    caption: { ko: '원하는 내일을, 살며시 연결해요.', en: 'Melting in a little of tomorrow.' },
    next: { ko: '내일을 연결하기', en: 'Link to tomorrow' },
    namePh: { ko: '예: 무서워도 한 걸음', en: 'e.g. One step, even scared' },
    options: [
      { id: 'courage', cheese: 'courage', label: { ko: '용기 있는 사람', en: 'Someone brave' }, sub: { ko: '조금 무서워도 한 걸음', en: 'One step, even if scared' }, ing: { ko: '용기를 잇는 치즈', en: 'Cheese of courage' }, tag: { ko: '용기', en: 'courage' } },
      { id: 'self', cheese: 'self', label: { ko: '나답게 사는 사람', en: 'Someone true to myself' }, sub: { ko: '내 마음을 놓치지 않기', en: 'Not losing track of my heart' }, ing: { ko: '나답게 잇는 치즈', en: 'Cheese of being myself' }, tag: { ko: '나다움', en: 'being myself' } },
      { id: 'kind', cheese: 'kind', label: { ko: '다정한 사람', en: 'Someone gentle' }, sub: { ko: '나에게도, 다른 사람에게도', en: 'To myself, and to others' }, ing: { ko: '다정함을 잇는 치즈', en: 'Cheese of gentleness' }, tag: { ko: '다정함', en: 'gentleness' } },
      { id: 'none', label: { ko: '아직 잘 모르겠어요', en: "I don't know yet" }, sub: { ko: '오늘은 치즈 없이', en: 'No cheese today' } },
    ],
  },
  {
    id: 'fire', required: true,
    name: { ko: '나에게 맞는 속도', en: 'My Own Pace' },
    q: { ko: '지금 나에게 필요한 속도는 어떤가요?', en: 'What pace do you need right now?' },
    sub: { ko: '어떤 불이어도 피자는 완성돼요.', en: 'Any fire will finish the pizza.' },
    host: { ko: '빨리 가는 날도, 천천히 쉬어가는 날도 있죠. 오늘의 불을 골라주세요.', en: 'Some days you rush, some days you rest. How hot today?' },
    caption: { ko: '센 불도, 작은 불도. 각자의 속도로.', en: "Hot or slow, it'll get done." },
    next: { ko: '내 속도로 굽기', en: 'Bake at my pace' },
    options: [
      { id: 'challenge', ms: 3600, label: { ko: '새로운 도전', en: 'A new challenge' }, sub: { ko: '조금 뜨겁게, 힘껏 해보기', en: 'A little hotter, giving it my all' }, ing: { ko: '도전의 불', en: 'Fire of challenge' }, bake: { ko: '새로운 시작을 향해, 조금 뜨겁게.', en: 'Turning it up a bit.' } },
      { id: 'steady', ms: 4800, label: { ko: '꾸준한 걸음', en: 'Steady steps' }, sub: { ko: '서두르지 않고 계속 가기', en: 'Keep going without rushing' }, ing: { ko: '꾸준한 불', en: 'Steady fire' }, bake: { ko: '서두르지 않고, 조금씩 익어가는 중.', en: 'No rush. Slow and even.' } },
      { id: 'rest', ms: 6500, label: { ko: '천천히 회복', en: 'Slow recovery' }, sub: { ko: '낮은 불에서 잠시 숨 고르기', en: 'Catching my breath on a low flame' }, ing: { ko: '회복의 불', en: 'Fire of rest' }, bake: { ko: '잠시, 숨을 고르는 시간.', en: 'Low and slow. Take a breather.' } },
    ],
  },
  {
    id: 'table', required: true,
    name: { ko: '함께하는 식탁', en: 'The Shared Table' },
    q: { ko: '지금 가장 생각나는 사람은 누구인가요?', en: 'Who comes to mind right now?' },
    sub: { ko: '실제로 연락하거나 보내지 않아요. 마음속 식탁이에요.', en: "Nothing gets sent. It's just a table in your head." },
    host: { ko: '그 사람과 나누어도, 오늘은 혼자 음미해도 좋아요.', en: 'Share it, or keep it to yourself today. Either is fine.' },
    caption: { ko: '이제, 맛볼 시간이에요.', en: "Okay. Time to eat." },
    next: { ko: '내 피자 맛보러 가기', en: 'Go taste my pizza' },
    field: { key: 'person', label: { ko: '누구와 오늘을 함께했나요, 혹은 나누고 싶나요? (선택)', en: 'Who did you spend today with, or want to share it with? (optional)' }, ph: { ko: '이름 대신 별명을 적어도 좋아요.', en: 'A nickname works too.' } },
    options: [
      { id: 'alone', label: { ko: '오늘은 나 혼자', en: 'Just me today' }, sub: { ko: '오롯이 나를 위한 식탁', en: 'A table just for me' }, table: { ko: '오롯이 나를 위한 식탁.', en: 'A table just for you.' } },
      { id: 'family', label: { ko: '가족', en: 'Family' }, sub: { ko: '익숙한 마음과 함께', en: 'The people at home' }, table: { ko: '익숙한 마음과 함께하는 식탁.', en: 'A table with family.' } },
      { id: 'friend', label: { ko: '친구', en: 'A friend' }, sub: { ko: '나를 아는 얼굴과 함께', en: 'Someone who gets me' }, table: { ko: '나를 아는 얼굴과 함께하는 식탁.', en: 'A table with someone who gets you.' } },
      { id: 'someone', label: { ko: '떠오르는 사람', en: 'Someone on my mind' }, sub: { ko: '마음에 놓인 누군가와', en: 'Someone I keep thinking of' }, table: { ko: '마음에 놓인 누군가와 함께하는 식탁.', en: 'A table with someone you keep thinking of.' } },
    ],
  },
];

/* ---------------- intro: the colourless street of 2035 ---------------- */
const INTRO = [
  {
    label: { ko: '2035년의 거리', en: 'A street in 2035' }, narrator: true, doc: 'street',
    q: { ko: '2035년. 사람들은 더 이상 고민하지 않아요.', en: "It's 2035, and nobody really decides things anymore." },
    sub: { ko: '무엇을 먹을지, 무엇을 입을지, 자기소개까지 추천이 대신 골라줘요. 피드도, AI도 모두에게 비슷한 것을 보여주고, 세상은 조금씩 색을 잃었어요.', en: 'Recommendations pick what to eat, what to wear, even how to introduce yourself. Feeds and AI show everyone the same things, and bit by bit the world lost its colour.' },
    say: { ko: '나를 아는 일마저, 바깥에 맡겼어요.', en: 'We outsourced even knowing ourselves.' },
  },
  {
    label: { ko: '광고판', en: 'The big screen' }, narrator: true, doc: 'billboard',
    q: { ko: '“뭘 좋아하세요?”', en: '“What do you like?”' },
    sub: { ko: '이 질문에 바로 답하는 사람은 이제 많지 않아요. 다들 잠깐 화면을 내려다봐요.', en: 'Hardly anyone can answer straight away. They check their phone first.' },
    say: { ko: '사람마다 색은 분명히 있어요. 다만, 그걸 찾아갈 이유를 잃었을 뿐이에요.', en: "People still have their own colour. They've just stopped looking for it." },
  },
  {
    label: { ko: '골목 끝', en: 'End of the alley' }, narrator: true, doc: 'alley',
    q: { ko: '그러던 어느 날, 골목 끝에 작은 피자가게가 생겼어요.', en: 'Then one day, a little pizza shop opened at the end of an alley.' },
    sub: { ko: 'AI 추천을 꺼 본 사람들 사이에서 소문이 돌았어요. 하루를 기록하고 되돌아볼 수 있는 피자집이래요. 누가 열었는지는 아무도 몰라요.', en: "People who'd switched off their recommendations started talking about it. A place where you can write down your day and look back at it. Nobody knows who runs it." },
    say: { ko: '흑백인 거리에서, 그 가게 창문만 따뜻한 색이었어요.', en: 'On that grey street, only the shop window glowed warm.' },
  },
  {
    label: { ko: '가게 앞 안내판', en: 'The sign by the door' }, doc: 'sign',
    q: { ko: '여기서는 아무것도 추천하지 않습니다.', en: 'Nothing is recommended here.' },
    sub: { ko: '추천 메뉴도, 정답 재료도 없어요. 오늘을 직접 골라야 하는 가게예요.', en: 'No set menu, no right toppings. You pick your own day.' },
    say: { ko: '어서 오세요. 여기엔 추천 메뉴가 없어요. 천천히 둘러보세요.', en: "Come in. There's no set menu here, so take your time." },
  },
  {
    label: { ko: '익명 레시피 보드', en: 'Anonymous recipe board' }, doc: 'board',
    q: { ko: '먼저 다녀간 사람들이 남긴 재료들.', en: 'Toppings left by those who came before.' },
    sub: { ko: '손님들은 고른 재료에 자기 말로 이름을 붙여요. 이 벽만은 색이 가득해요.', en: "Guests name their own toppings. It's the only wall around with any colour on it." },
    say: { ko: '다들 각자의 하루로 다녀갔어요. 같은 피자는 하나도 없어요.', en: 'Everyone brought a different day, so no two pizzas match.' },
  },
];

const VISITS = [
  { id: 'grad', label: { ko: '졸업', en: 'Graduation' }, sub: { ko: '한 시기를 마치는 날', en: 'The end of a chapter' } },
  { id: 'work', label: { ko: '새 일 · 이직', en: 'New job' }, sub: { ko: '새로운 자리로 가는 날', en: 'Moving to a new place of work' } },
  { id: 'part', label: { ko: '이별', en: 'A parting' }, sub: { ko: '누군가와 멀어진 날', en: 'Growing apart from someone' } },
  { id: 'move', label: { ko: '이사', en: 'Moving' }, sub: { ko: '새 동네에서의 첫날', en: 'A first day somewhere new' } },
  { id: 'today', label: { ko: '그냥 오늘', en: 'Just today' }, sub: { ko: '특별한 이유는 없어요', en: 'No special reason' } },
  { id: 'custom', label: { ko: '직접 쓰기', en: 'Write my own' }, sub: { ko: '오늘 온 이유를 내 말로', en: 'In my own words' } },
];
function visitText() {
  const v = VISITS.find(x => x.id === state.visit);
  if (!v) return '';
  return v.id === 'custom' ? state.notes.visit.trim() : T(v.label);
}
function orderReady() { return !!state.visit && (state.visit !== 'custom' || state.notes.visit.trim().length > 0); }

const TASTES = [
  { id: 'okay', ko: '생각보다 괜찮네요.', en: 'Better than I thought.' },
  { id: 'strange', ko: '조금 낯설어요.', en: 'A little unfamiliar.' },
  { id: 'unsure', ko: '아직 잘 모르겠어요.', en: "I'm not sure yet." },
];

const UI = {
  brand: { ko: '인생피자', en: 'Slice of Life' },
  tagline: { ko: '오늘의 나를 한 판에.', en: 'Your day, in one pizza.' },
  host: { ko: '가게 주인', en: 'Shop owner' },
  kitchenTab: { ko: '나의 작은 피자 가게', en: 'My little pizza shop' },
  ingTitle: { ko: '오늘의 재료', en: "Today's toppings" },
  ingEmpty: { ko: '당신의 이야기로 채워질 자리예요.', en: 'Your toppings will show up here.' },
  dough: { ko: '도우', en: 'Dough' }, doughTag: { ko: '삶의 바탕', en: 'the ground of life' },
  sauce: { ko: '토마토 소스', en: 'Tomato sauce' }, sauceTag: { ko: '오늘의 시작', en: "today's start" },
  back: { ko: '이전', en: 'Back' }, skip: { ko: '건너뛰기', en: 'Skip' },
  chooseHint: { ko: '정답은 없어요. 오늘 마음에 가까운 것을 골라주세요.', en: "No right answers. Just pick what's closest today." },
  multiHint: { ko: '여러 개를 골라도 돼요. 다시 누르면 내려놓아요.', en: 'You can pick several. Tap again to take one off.' },
  requiredHint: { ko: '하나를 골라야 다음으로 갈 수 있어요.', en: 'Pick one to continue.' },
  sound: { ko: '♪ 소리', en: '♪ SOUND' },
  baking: { ko: '오븐 안', en: 'In the oven' },
  bakingQ: { ko: '굽는 중…', en: 'Baking…' },
  bakingFoot: { ko: '잠깐 쉬어가도 괜찮아요.', en: "Take a breather while it bakes." },
  eatTab: { ko: '오늘의 한 판', en: "Today's pizza" },
  eatQ: { ko: '이게, 오늘의 당신이에요.', en: "Here's your day." },
  eatSub: { ko: '어떤 맛일 것 같아요? 마음이 가는 조각을 골라 한 입 맛보세요.', en: 'What do you think it tastes like? Pick a slice and take a bite.' },
  eatHost: { ko: '따뜻할 때 드세요. 천천히요.', en: "Eat it while it's warm. No hurry." },
  eatHow: { ko: '조각을 한 번 누르면 집어 들고, 한 번 더 누르면 한 입 먹어요.', en: 'Tap a slice to pick it up, tap again to take a bite.' },
  eatFoot: { ko: '다 먹지 않아도 괜찮아요. 한 입만 맛보고 남겨도 돼요.', en: "You don't have to finish it. One bite is plenty." },
  slice: { ko: '조각', en: 'Slice' },
  sliceState: [{ ko: '그대로', en: 'whole' }, { ko: '한 입', en: '1 bite' }, { ko: '두 입', en: '2 bites' }, { ko: '다 먹음', en: 'eaten' }],
  sliceAriaPick: { ko: '번째 조각 집기', en: ': pick up' },
  sliceAriaBite: { ko: '번째 조각 한 입 먹기', en: ': take a bite' },
  remember: { ko: '이 맛을 기억하기', en: 'Remember this taste' },
  enough: { ko: '오늘은 여기까지', en: "That's enough for today" },
  tasteQ: { ko: '오늘의 나는, 어떤 맛이었나요?', en: 'So, how did today taste?' },
  tasteSub: { ko: '좋아하는 마음도, 아직 낯선 마음도 여기에 놓아도 괜찮아요.', en: "Liked it? Found it a bit strange? Either is fine." },
  tasteHost: { ko: '어땠어요?', en: 'How was it?' },
  moreTaste: { ko: '조금 더 맛보기', en: 'Taste a little more' },
  tellHost: { ko: '가게 주인에게 말하기', en: 'Tell the owner' },
  finalWords: { ko: '오늘은 이런 맛이었군요.\n다음에 오실 땐,\n다른 재료를 골라도 괜찮아요.', en: "So that's how today tasted.\nNext time,\nyou can pick different toppings." },
  finalSub: { ko: '피자는 먹어도, 오늘의 이야기는 간직할 수 있어요.', en: "The pizza's gone, but you can keep the day." },
  saveQ: { ko: '오늘의 나에게 이름을 붙여주세요.', en: "What would you call today's pizza?" },
  saveSub: { ko: '먹기 전의 피자와 당신이 고르고 이름 붙인 재료들을 한 장의 레시피로 담아드릴게요.', en: "I'll put the pizza, before you ate it, on a recipe card with the toppings you picked and named." },
  saveHost: { ko: '레시피 카드에 옮겨 적어 둘게요.', en: "I'll write it down on a recipe card." },
  nameLabel: { ko: '피자 이름 (최대 40자)', en: 'Pizza name (up to 40 characters)' },
  download: { ko: '레시피 이미지 내려받기', en: 'Download recipe image' },
  downloading: { ko: '만드는 중…', en: 'Making it…' },
  goBack: { ko: '돌아가기', en: 'Go back' },
  nameEmpty: { ko: '이름을 한 글자 이상 적어주세요.', en: 'Please write at least one character.' },
  saved: { ko: '레시피를 내려받았어요.', en: 'Recipe downloaded.' },
  saveFail: { ko: '이미지를 만들지 못했어요. 다시 시도해 주세요.', en: "Couldn't make the image. Please try again." },
  doneHost: { ko: '잘 먹었습니다. 또 만나러 와주세요.', en: 'Thanks for coming. Drop by again sometime.' },
  introNext: { ko: '다음', en: 'Next' },
  introEnter: { ko: '가게에 들어가기', en: 'Step inside' },
  introSkip: { ko: '인트로 건너뛰기', en: 'Skip intro' },
  introFoot: { ko: '2035년, 골목 끝 작은 피자가게 이야기.', en: '2035. A little pizza shop at the end of an alley.' },
  orderTab: { ko: '주문표', en: 'Order slip' },
  orderQ: { ko: '오늘은 어떤 하루였나요?', en: 'What kind of day was today?' },
  orderSub: { ko: '주문표에 적어둘게요. 꼭 맞는 게 없으면 직접 적어도 좋아요.', en: "I'll note it on your order slip. If nothing fits, write your own." },
  orderHost: { ko: '주문표부터 써볼까요. 제가 골라드리진 않아요. 오늘이 어떤 하루였는지, 직접 하나만 골라주세요.', en: "Let's start with your order. I won't choose for you. What kind of day was it?" },
  orderNext: { ko: '주문하기', en: 'Place the order' },
  orderPick: { ko: '하나를 골라야 주문할 수 있어요.', en: 'Pick one to place the order.' },
  takeR: { ko: '레시피 받아가기', en: 'Take the recipe' },
  leaveR: { ko: '그냥 나가기', en: 'Just leave' },
  hostChoice: { ko: '레시피는 가져가도 되고, 두고 가도 돼요.', en: 'You can take the recipe with you, or leave it here.' },
  outTab: { ko: '가게 밖', en: 'Outside' },
  outQ: { ko: '가게 문을 나서자, 거리는 여전히 흑백이에요.', en: 'Outside the shop, the street is still grey.' },
  outSub: { ko: '세상이 달라진 건 아니에요. 오늘 하루를 직접 고르고, 한 번 더 곱씹었을 뿐이에요.', en: "Nothing out here has changed. You just picked your own day and chewed it over." },
  question: { ko: '나를 아는 일마저 바깥에 맡긴 세상에서, 하루를 직접 고르고 곱씹는 일만으로 나를 되찾을 수 있을까?', en: "In a world where we've outsourced even knowing ourselves, can choosing and chewing over a single day bring us back?" },
  nameTitle: { ko: '고른 재료에 내 말로 이름을 붙여볼까요? (선택)', en: 'Want to give your toppings names of your own? (optional)' },
  rVisit: { ko: '방문 사유', en: 'Reason for visit' },
  visitLabel: { ko: '오늘 온 이유 (최대 30자)', en: 'Why you came today (up to 30 characters)' },
  visitPh: { ko: '예: 첫 월급을 받은 날', en: 'e.g. My first paycheck' },
  orderWrite: { ko: '이유를 적으면 주문할 수 있어요.', en: 'Write a reason to place the order.' },
  narrator: { ko: '이야기', en: 'Story' },
  rSub: { ko: '이 카드에는 오늘 하루의 당신이 담겨 있어요.', en: 'Everything you picked today, on one card.' },
  rSelf: { ko: '나의 바탕', en: 'My base' }, rFire: { ko: '나의 속도', en: 'My pace' },
  notesTitle: { ko: '남긴 말', en: 'Your words' },
  again: { ko: '새로운 한 판 만들기', en: 'Make a new pizza' },
  redownload: { ko: '레시피 다시 받기', en: 'Download recipe again' },
  footer: { ko: '오늘 만든 피자가 평생의 당신을 정하지는 않아요.', en: "Today's pizza doesn't decide who you are." },
  recipe: { ko: '오늘 하루의 레시피', en: 'A RECIPE OF TODAY' },
  rToppings: { ko: '재료와 의미', en: 'Toppings & meanings' },
  rMemory: { ko: '기억', en: 'Memory' }, rWorry: { ko: '걱정', en: 'Worry' }, rDream: { ko: '꿈', en: 'Dream' }, rPerson: { ko: '함께한 사람', en: 'Shared with' },
  rTable: { ko: '식탁', en: 'Table' }, rTaste: { ko: '오늘의 맛', en: "Today's taste" }, rWords: { ko: '가게 주인의 말', en: "The owner's words" },
  pizzaAria: { ko: '선택한 재료로 만들어지는 픽셀 피자', en: 'A pixel pizza made from your choices' },
};

/* ---------------- state ---------------- */
const fresh = (skipIntro = false) => ({
  lang: state ? state.lang : (navigator.language || 'ko').startsWith('ko') ? 'ko' : 'en',
  sound: state ? state.sound : false,
  scene: skipIntro ? 'order' : 'intro', // intro | order | q | baking | eat | taste | host | save | out
  intro: 0,
  visit: null,
  orderNo: 100 + Math.floor(Math.random() * 900),
  step: 0,
  answers: [[], [], null, null, null, null],
  notes: { visit: '', person: '' },
  names: {},           // 'step:optionId' -> the player's own name for that topping
  baked: false,
  bites: [0, 0, 0, 0, 0, 0],
  selected: null,
  taste: null,
  name: '',
  nameTouched: false,
  recipeMade: false,
});
let state = null;
state = fresh();

let bakeTimer = null, bakeRAF = null, bakeStart = 0;
let typeTimer = null, lastBubble = '';
let busy = false;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------- helpers ---------------- */
// the game takes place in 2035: today's month and day, nine years on
function worldDate() { const d = new Date(); d.setFullYear(2035); return d; }
function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function btn(text, cls, fn, disabled = false) { const b = el('button', cls, text); b.type = 'button'; b.disabled = disabled; b.addEventListener('click', fn); return b; }
function opt(stepIdx, id) { return STEPS[stepIdx].options.find(o => o.id === id); }
function chosen(stepIdx) {
  const a = state.answers[stepIdx];
  if (Array.isArray(a)) return a.map(id => opt(stepIdx, id));
  return a ? [opt(stepIdx, a)] : [];
}
function toast(msg) {
  const t = $('toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toast.t); toast.t = setTimeout(() => { t.hidden = true; }, 2600);
}

/* ---------------- sound (off by default; only after a click) ---------------- */
let audio = null;
function sfx(kind) {
  if (!state.sound) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    audio.resume();
    const now = audio.currentTime;
    if (kind === 'bite') {
      const len = 0.09, buf = audio.createBuffer(1, audio.sampleRate * len, audio.sampleRate), ch = buf.getChannelData(0);
      for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / ch.length, 2);
      const src = audio.createBufferSource(), g = audio.createGain(), f = audio.createBiquadFilter();
      f.type = 'lowpass'; f.frequency.value = 1800; g.gain.value = 0.18;
      src.buffer = buf; src.connect(f); f.connect(g); g.connect(audio.destination); src.start();
      return;
    }
    const o = audio.createOscillator(), g = audio.createGain();
    o.type = 'square';
    const f = kind === 'done' ? [660, 880] : kind === 'off' ? [440, 330] : [520, 660];
    o.frequency.setValueAtTime(f[0], now); o.frequency.setValueAtTime(f[1], now + 0.05);
    g.gain.setValueAtTime(0.035, now); g.gain.exponentialRampToValueAtTime(0.0008, now + 0.13);
    o.connect(g); g.connect(audio.destination); o.start(now); o.stop(now + 0.14);
  } catch (e) { /* sound is optional */ }
}

/* ---------------- speech bubble ---------------- */
function say(text, instant = false) {
  const p = $('bubble-text');
  clearInterval(typeTimer);
  if (instant || reduceMotion || text === lastBubble) { p.textContent = text; lastBubble = text; $('bubble-more').hidden = true; return; }
  lastBubble = text;
  const chars = [...text]; let i = 0;
  p.textContent = ''; $('bubble-more').hidden = false;
  typeTimer = setInterval(() => {
    i++; p.textContent = chars.slice(0, i).join('');
    if (i >= chars.length) { clearInterval(typeTimer); $('bubble-more').hidden = true; }
  }, 32);
}
function finishTyping() { clearInterval(typeTimer); $('bubble-text').textContent = lastBubble; $('bubble-more').hidden = true; }

/* ---------------- pizza ---------------- */
function pizzaLayers(forRecipe = false) {
  const tops = [...chosen(0), ...chosen(1)].map(o => ({ id: o.id, sprite: o.sprite }));
  const crust = chosen(2)[0]?.crust || 'plain';
  const cheese = chosen(3)[0]?.cheese || null;
  const sauce = tops.length > 0 || state.step > 0 || !['q', 'intro', 'order'].includes(state.scene);
  return { tops, toppings: tops, crust, cheese, sauce, baked: state.baked || forRecipe && state.baked };
}
let pizzaCache = { key: '', canvas: null };
function pizzaCanvas() {
  const L = pizzaLayers();
  const key = JSON.stringify(L);
  if (pizzaCache.key !== key) pizzaCache = { key, canvas: PX.renderPizza(L) };
  return pizzaCache.canvas;
}
function drawStage() {
  const cv = $('pizza'), ctx = cv.getContext('2d');
  if (state.scene === 'baking') return; // the oven loop draws
  const eating = ['eat', 'taste', 'host', 'save'].includes(state.scene);
  PX.composePizza(ctx, pizzaCanvas(), { cut: eating, selected: state.scene === 'eat' ? state.selected : null, bites: state.bites });
  cv.classList.toggle('clickable', state.scene === 'eat');
}

/* ---------------- ingredients list ---------------- */
function ingredientItems() {
  const items = [];
  if (visitText()) items.push({ icon: PX.iconURL('slip'), name: T(UI.rVisit), tag: visitText() });
  items.push({ icon: PX.iconURL('dough'), name: T(UI.dough), tag: T(UI.doughTag) });
  if (pizzaLayers().sauce) items.push({ icon: PX.iconURL('tomato'), name: T(UI.sauce), tag: T(UI.sauceTag) });
  const tagOf = (s, o) => nameOf(s, o) ? { tag: `“${nameOf(s, o)}”`, named: true } : { tag: '#' + T(o.tag) };
  [0, 1].forEach(s => chosen(s).forEach(o => items.push({ icon: PX.iconURL(o.sprite), name: T(o.ing), ...tagOf(s, o), key: true })));
  const cr = chosen(2)[0]; if (cr && cr.crust) items.push({ icon: PX.iconURL('ring', ringPal(cr.crust)), name: T(cr.ing), ...tagOf(2, cr), key: true });
  const chz = chosen(3)[0]; if (chz && chz.cheese) items.push({ icon: PX.iconURL('cheese', cheesePal(chz.cheese)), name: T(chz.ing), ...tagOf(3, chz), key: true });
  const fire = chosen(4)[0]; if (fire) items.push({ icon: PX.iconURL('flame'), name: T(fire.ing), tag: T(fire.label), key: true });
  const tb = chosen(5)[0]; if (tb) items.push({ icon: PX.iconURL('heart'), name: T(tb.label), tag: state.notes.person.trim() || T(tb.sub), key: true });
  return items;
}
function ringPal(c) { return { future: { k: '#e3a93f', K: '#f9d47a' }, people: { k: '#b678a8', K: '#dba6cf' }, self: { k: '#ecc87e', K: '#fff0b8' } }[c]; }
function cheesePal(c) { return { courage: { c: '#f4c84a', C: '#fde59a' }, self: { c: '#f3e6c4', C: '#ffffff', h: '#d8c79a' }, kind: { c: '#f7d98a', C: '#fff1c4', h: '#f0a248' } }[c]; }
function renderIngredients() {
  const list = $('ing-list'); list.replaceChildren();
  const items = ingredientItems();
  const n = items.filter(i => i.key).length;
  $('ing-count').textContent = n ? (state.lang === 'ko' ? `${n}가지 이야기` : `${n} ${n === 1 ? 'story' : 'stories'}`) : '';
  items.forEach(it => {
    const li = el('li', it.key ? 'ing key' : 'ing');
    const img = el('img'); img.src = it.icon; img.alt = ''; img.width = 28; img.height = 28;
    li.append(img, el('span', 'ing-name', it.name), el('span', 'ing-tag' + (it.named ? ' named' : ''), it.tag));
    list.append(li);
  });
  if (n === 0) list.append(el('li', 'ing-empty', T(UI.ingEmpty)));
  NOTE_KEYS.forEach(([k, label]) => {
    const v = state.notes[k].trim();
    if (!v) return;
    const li = el('li', 'ing-note');
    li.append(el('span', 'note-label', T(UI[label])), el('span', 'note-text', `“${v}”`));
    list.append(li);
  });
}
const NOTE_KEYS = [['person', 'rPerson']];
function nameOf(step, o) { return (state.names[`${step}:${o.id}`] || '').trim(); }
function nameable(step) { return step <= 3 ? chosen(step).filter(o => o.sprite || o.crust || o.cheese) : []; }

/* ---------------- colour: the world is grey; choosing and eating bring it back ---------------- */
function choiceCount() {
  return state.answers.reduce((n, a) => n + (Array.isArray(a) ? a.length : a && a !== 'none' ? 1 : 0), 0);
}
function colourAmounts() {
  const s = state.scene;
  if (s === 'intro' || s === 'order') return { world: 0, pizza: 0 };
  const ch = choiceCount(), bites = state.bites.reduce((a, b) => a + b, 0);
  let world = Math.min(0.22, ch * 0.03) + (state.baked ? 0.08 : 0) + Math.min(0.55, bites * 0.032) + (state.taste ? 0.08 : 0);
  if (['host', 'save', 'out'].includes(s)) world += 0.07;
  const pizza = Math.min(1, 0.12 + ch * 0.13 + (state.baked ? 0.2 : 0));
  return { world: Math.min(1, world), pizza };
}
function applyColour() {
  const { world, pizza } = colourAmounts();
  const r = document.documentElement.style;
  r.setProperty('--grey', (1 - world).toFixed(3));
  r.setProperty('--pizza-grey', (1 - pizza).toFixed(3));
  const street = state.scene === 'intro' || state.scene === 'out';
  if (document.body.classList.contains('street') !== street || drawBg.key !== bgKey()) drawBg();
  document.body.classList.toggle('street', street);
}
function bgKey() { return state.scene === 'intro' ? 'street' + (state.intro >= 2 ? '+shop' : '') : state.scene === 'out' ? 'street+shop' : 'shop'; }
function drawBg() {
  const k = bgKey(), ctx = $('bg').getContext('2d');
  ctx.clearRect(0, 0, 320, 180);
  if (k === 'shop') PX.drawScene(ctx); else PX.drawStreet(ctx, { shop: k.endsWith('+shop') });
  drawBg.key = k;
}

/* ---------------- main render ---------------- */
function render(opts = {}) {
  document.documentElement.lang = state.lang;
  $('brand-name').textContent = T(UI.brand);
  $('tagline').textContent = T(UI.tagline);
  $('host-name').textContent = T(UI.host);
  $('curtain-icon').style.visibility = '';
  $('ing-title').textContent = T(UI.ingTitle);
  $('lang').textContent = state.lang === 'ko' ? 'EN' : '한국어';
  $('lang').setAttribute('aria-label', state.lang === 'ko' ? 'Switch to English' : '한국어로 바꾸기');
  $('sound').textContent = `${T(UI.sound)} ${state.sound ? 'ON' : 'OFF'}`;
  $('sound').setAttribute('aria-pressed', String(state.sound));
  $('pizza').setAttribute('aria-label', T(UI.pizzaAria));
  $('oven-bar').hidden = state.scene !== 'baking';

  const controls = $('controls'), actions = $('actions');
  controls.replaceChildren(); actions.replaceChildren();
  renderProgress();

  const s = state.scene, st = STEPS[state.step];
  let host = '';
  $('kitchen-tab').textContent = T(UI.kitchenTab);

  const intro = s === 'intro' || s === 'order' || s === 'out';
  $('pizza').hidden = intro;
  $('doc').hidden = !intro;
  document.querySelector('.ingredients').hidden = intro;
  $('progress').hidden = intro;

  if (s === 'intro') {
    const f = INTRO[state.intro];
    host = T(f.say);
    if (f.narrator) { $('host-name').textContent = T(UI.narrator); $('curtain-icon').style.visibility = 'hidden'; }
    $('kitchen-tab').textContent = T(f.label);
    $('talk-tab').textContent = `${state.intro + 1} / ${INTRO.length}`;
    $('chapter').textContent = T(f.label);
    $('q-title').textContent = T(f.q);
    $('q-sub').textContent = T(f.sub);
    $('stage-caption').textContent = '';
    $('doc').replaceChildren(buildDoc(f.doc));
    const dots = el('div', 'intro-dots');
    INTRO.forEach((_, i) => dots.append(el('i', i === state.intro ? 'cur' : i < state.intro ? 'done' : '')));
    controls.append(dots);
    if (state.intro > 0) actions.append(btn(T(UI.back), 'pbtn ghost', () => { state.intro--; render({ focusTitle: true }); }));
    else actions.append(btn(T(UI.introSkip), 'pbtn ghost', () => { state.scene = 'order'; render({ focusTitle: true }); }));
    const last = state.intro === INTRO.length - 1;
    actions.append(btn(last ? T(UI.introEnter) : T(UI.introNext), 'pbtn main', () => {
      sfx('pick');
      if (last) state.scene = 'order'; else state.intro++;
      render({ focusTitle: true });
    }));
    $('footnote').textContent = T(UI.introFoot);
  }
  else if (s === 'order') {
    host = T(UI.orderHost);
    $('kitchen-tab').textContent = T(UI.orderTab);
    $('talk-tab').textContent = T(UI.orderTab);
    $('chapter').textContent = T(UI.orderTab);
    $('q-title').textContent = T(UI.orderQ);
    $('q-sub').textContent = T(UI.orderSub);
    $('stage-caption').textContent = '';
    $('doc').replaceChildren(buildDoc('order'));
    const grid = el('div', 'options'); grid.setAttribute('role', 'group'); grid.setAttribute('aria-label', T(UI.orderTab));
    VISITS.forEach(v => {
      const on = state.visit === v.id;
      const b = btn('', 'option' + (on ? ' on' : ''), () => {
        state.visit = v.id; sfx('pick'); render({ instantBubble: true });
        if (v.id === 'custom') $('f-visit')?.focus();
      });
      b.setAttribute('aria-pressed', String(on));
      const txt = el('span', 'opt-text'); txt.append(el('strong', '', T(v.label)), el('small', '', T(v.sub)));
      b.append(el('span', 'opt-icon check' + (on ? ' on' : '')), txt);
      grid.append(b);
    });
    controls.append(grid);
    if (state.visit === 'custom') controls.append(field('visit', T(UI.visitLabel), T(UI.visitPh), 30));
    actions.append(btn(T(UI.back), 'pbtn ghost', () => { state.scene = 'intro'; state.intro = INTRO.length - 1; render({ focusTitle: true }); }));
    const ob = btn(T(UI.orderNext), 'pbtn main', () => { if (!orderReady()) return; sfx('pick'); state.scene = 'q'; state.step = 0; render({ focusTitle: true }); }, !orderReady());
    ob.id = 'order-btn';
    actions.append(ob);
    $('footnote').textContent = orderFoot();
  }
  else if (s === 'q') {
    host = T(st.host);
    $('talk-tab').textContent = `${String(state.step + 1).padStart(2, '0')} / 06`;
    $('chapter').textContent = T(st.name);
    $('q-title').textContent = T(st.q);
    $('q-sub').textContent = T(st.sub);
    const tb = state.step === 5 && chosen(5)[0];
    $('stage-caption').textContent = tb ? T(tb.table) : T(st.caption);
    const grid = el('div', 'options'); grid.setAttribute('role', 'group'); grid.setAttribute('aria-label', T(st.name));
    st.options.forEach(o => {
      const on = st.multi ? state.answers[state.step].includes(o.id) : state.answers[state.step] === o.id;
      const b = btn('', 'option' + (on ? ' on' : ''), () => choose(o.id));
      b.setAttribute('aria-pressed', String(on));
      const ic = iconFor(o);
      if (ic) { const img = el('img', 'opt-icon'); img.src = ic; img.alt = ''; b.append(img); }
      else b.append(el('span', 'opt-icon blank'));
      const txt = el('span', 'opt-text'); txt.append(el('strong', '', T(o.label)), el('small', '', T(o.sub)));
      b.append(txt);
      grid.append(b);
    });
    controls.append(grid);
    if (st.namePh && nameable(state.step).length) controls.append(namers(state.step));
    if (st.field) controls.append(field(st.field.key, T(st.field.label), T(st.field.ph), 100));
    actions.append(btn(T(UI.back), 'pbtn ghost', goBack));
    if (st.skip) actions.append(btn(T(UI.skip), 'pbtn ghost', skip));
    const ready = !st.required || state.answers[state.step];
    actions.append(btn(T(st.next), 'pbtn main', next, !ready));
    $('footnote').textContent = st.required && !ready ? T(UI.requiredHint) : st.multi ? T(UI.multiHint) : T(UI.chooseHint);
  }
  else if (s === 'baking') {
    const f = chosen(4)[0];
    host = T(f.bake);
    $('talk-tab').textContent = '05 / 06';
    $('chapter').textContent = T(UI.baking);
    $('q-title').textContent = T(UI.bakingQ);
    $('q-sub').textContent = T(f.bake);
    $('stage-caption').textContent = T(STEPS[4].caption);
    $('footnote').textContent = T(UI.bakingFoot);
  }
  else if (s === 'eat') {
    host = T(UI.eatHost);
    $('talk-tab').textContent = T(UI.eatTab);
    $('chapter').textContent = T(UI.eatTab);
    $('q-title').textContent = T(UI.eatQ);
    $('q-sub').textContent = T(UI.eatSub);
    $('stage-caption').textContent = tableLine();
    controls.append(el('p', 'how', T(UI.eatHow)));
    const grid = el('div', 'slices'); grid.setAttribute('role', 'group');
    for (let i = 0; i < 6; i++) {
      const b = state.bites[i];
      const isSel = state.selected === i;
      const sb = btn('', 'slice-btn' + (isSel ? ' on' : '') + (b >= 3 ? ' gone' : ''), () => bite(i), b >= 3);
      sb.setAttribute('aria-label', state.lang === 'ko'
        ? `${i + 1}${isSel ? T(UI.sliceAriaBite) : T(UI.sliceAriaPick)} (${T(UI.sliceState[b])})`
        : `${T(UI.slice)} ${i + 1}${isSel ? T(UI.sliceAriaBite) : T(UI.sliceAriaPick)} (${T(UI.sliceState[b])})`);
      sb.append(el('strong', '', `${T(UI.slice)} ${i + 1}`), el('small', '', T(UI.sliceState[b])));
      grid.append(sb);
    }
    controls.append(grid);
    const eaten = state.bites.some(b => b > 0);
    actions.append(btn(eaten ? T(UI.remember) : T(UI.enough), 'pbtn main', () => go('taste')));
    $('footnote').textContent = T(UI.eatFoot);
  }
  else if (s === 'taste') {
    host = T(UI.tasteHost);
    $('talk-tab').textContent = T(UI.eatTab);
    $('chapter').textContent = T(UI.eatTab);
    $('q-title').textContent = T(UI.tasteQ);
    $('q-sub').textContent = T(UI.tasteSub);
    $('stage-caption').textContent = tableLine();
    const grid = el('div', 'options single');
    TASTES.forEach(t => {
      const on = state.taste === t.id;
      const b = btn('', 'option' + (on ? ' on' : ''), () => { state.taste = t.id; sfx('pick'); render(); });
      b.setAttribute('aria-pressed', String(on));
      const txt = el('span', 'opt-text'); txt.append(el('strong', '', t[state.lang]));
      b.append(txt); grid.append(b);
    });
    controls.append(grid);
    actions.append(btn(T(UI.moreTaste), 'pbtn ghost', () => go('eat')));
    actions.append(btn(T(UI.tellHost), 'pbtn main', () => { sfx('done'); go('host'); }, !state.taste));
    $('footnote').textContent = T(UI.footer);
  }
  else if (s === 'host') {
    host = T(UI.finalWords).replace(/\n/g, ' ');
    $('talk-tab').textContent = T(UI.eatTab);
    $('chapter').textContent = T(UI.host);
    $('q-title').textContent = '';
    $('q-sub').textContent = '';
    $('stage-caption').textContent = tableLine();
    const quote = el('blockquote', 'final');
    T(UI.finalWords).split('\n').forEach((line, i) => { if (i) quote.append(el('br')); quote.append(document.createTextNode(line)); });
    controls.append(quote, el('p', 'final-sub', T(UI.hostChoice)));
    actions.append(btn(T(UI.leaveR), 'pbtn ghost', () => { sfx('off'); go('out'); }));
    actions.append(btn(T(UI.takeR), 'pbtn main', () => go('save')));
    $('footnote').textContent = T(UI.footer);
  }
  else if (s === 'save') {
    host = T(UI.saveHost);
    $('talk-tab').textContent = T(UI.recipe);
    $('chapter').textContent = T(UI.recipe);
    $('q-title').textContent = T(UI.saveQ);
    $('q-sub').textContent = T(UI.saveSub);
    $('stage-caption').textContent = tableLine();
    if (!state.nameTouched) state.name = defaultName();
    controls.append(field('__name', T(UI.nameLabel), defaultName(), 40));
    const prev = el('div', 'preview'); const pimg = el('img'); pimg.id = 'preview-img'; pimg.alt = T(UI.recipe); prev.append(pimg);
    controls.append(prev);
    actions.append(btn(T(UI.goBack), 'pbtn ghost', () => go('host')));
    const dl = btn(T(UI.download), 'pbtn main', download); dl.id = 'dl-btn';
    actions.append(dl);
    $('footnote').textContent = T(UI.finalSub);
    schedulePreview();
  }
  else if (s === 'out') {
    host = T(UI.doneHost);
    $('kitchen-tab').textContent = T(UI.outTab);
    $('talk-tab').textContent = T(UI.outTab);
    $('chapter').textContent = T(UI.outTab);
    $('q-title').textContent = T(UI.outQ);
    $('q-sub').textContent = T(UI.outSub);
    $('stage-caption').textContent = '';
    $('doc').replaceChildren(buildDoc('out'));
    controls.append(el('p', 'question', T(UI.question)));
    if (state.recipeMade) actions.append(btn(T(UI.redownload), 'pbtn ghost', download));
    actions.append(btn(T(UI.again), 'pbtn main', restart));
    $('footnote').textContent = T(UI.footer);
  }

  say(host, !!opts.instantBubble);
  renderIngredients();
  drawStage();
  applyColour();
  if (opts.focusTitle) $('q-title').focus({ preventScroll: true });
}

/* evidence documents: things on the shop's walls (pixel-styled HTML) */
function buildDoc(kind) {
  const ko = state.lang === 'ko';
  const L = (k, e) => ko ? k : e;
  const wrap = el('div', 'doc doc-' + kind);
  if (kind === 'street' || kind === 'alley' || kind === 'out') {
    const cv = el('canvas', 'street'); cv.width = cv.height = 150;
    PX.drawStreet(cv.getContext('2d'), { shop: kind !== 'street', walker: kind === 'out', card: state.recipeMade });
    cv.setAttribute('role', 'img');
    cv.setAttribute('aria-label', kind === 'street' ? L('흑백이 된 2035년의 거리. 모두 화면을 내려다보고 있다.', 'A grey street in 2035. Everyone is looking down at a screen.')
      : kind === 'alley' ? L('흑백 거리의 골목 끝, 창문만 따뜻한 색인 작은 피자가게.', 'At the end of a grey alley, a little pizza shop with a warmly lit window.')
      : L('흑백 거리로 나선 한 사람만 색을 띠고 있다.', 'One person stepping out onto the grey street still has some colour.'));
    wrap.append(cv);
  } else if (kind === 'billboard') {
    wrap.classList.add('mono');
    const screen = el('div', 'screen');
    screen.append(el('strong', '', 'AI PICK · 2035'), el('span', 'big', L('고민하지 마세요.\n오늘의 당신에게 맞는 선택을 골라드립니다.', "Don't overthink it.\nWe'll choose what suits you today.")));
    const ul = el('ul');
    [L('오늘의 점심', "Today's lunch"), L('오늘의 옷', "Today's outfit"), L('오늘의 플레이리스트', "Today's playlist"), L('자기소개 (자동 작성)', 'Self-introduction (auto-written)')].forEach(t => ul.append(el('li', '', '✓ ' + t)));
    screen.append(ul);
    const chat = el('div', 'paper chat');
    chat.append(el('span', '', L('— 뭘 좋아하세요?', 'What do you like?')), el('span', '', L('— 음… 잠깐만요, 물어볼게요.', 'Hmm… hang on, let me ask.')));
    const ticker = el('div', 'ticker');
    ticker.append(el('b', '', L('속보', 'NEWS')), el('span', '', L('AI 추천을 끈 사람, 올해 2.8%로 늘어', '2.8% of people have now turned off AI picks')));
    wrap.append(screen, ticker, chat);
  } else if (kind === 'sign') {
    const sign = el('div', 'sign');
    sign.append(el('strong', '', L('인생피자', 'Slice of Life')), el('span', '', L('오늘 하루를 한 판으로', 'Your day, in one pizza')));
    const why = el('div', 'paper why');
    why.append(el('strong', '', L('문 옆 작은 안내판', 'A small board by the door')),
      el('span', '', L('여기서는 아무것도 추천하지 않습니다. 오늘을 직접 골라 보세요.', 'Nothing is recommended here. Choose your day yourself.')));
    const rules = el('div', 'plaque');
    rules.append(el('strong', '', L('가게 규칙', 'House rules')));
    [L('추천 메뉴는 없습니다.', 'There is no recommended menu.'),
     L('정답 재료는 없습니다.', 'There are no right toppings.'),
     L('같은 재료여도, 같은 사람은 아닙니다.', 'Same toppings do not mean the same person.'),
     L('답하지 않아도 피자는 완성됩니다.', 'The pizza is finished even if you don’t answer.')].forEach(t => rules.append(el('span', '', '· ' + t)));
    wrap.append(sign, why, rules);
  } else if (kind === 'board') {
    const board = el('div', 'cork');
    [[L('그냥 화요일', 'Just a Tuesday'), L('바질', 'Basil'), L('아무 일 없어서 좋았던 날', 'Nothing happened, and that was nice')],
     [L('이사 온 첫날', 'First day after moving'), L('버섯', 'Mushroom'), L('골목을 처음 걸어본 기분', 'Walking this alley for the first time')],
     [L('첫 월급', 'First paycheck'), L('페퍼로니', 'Pepperoni'), L('엄마한테 산 저녁', 'The dinner I bought Mum')],
     [L('시험 끝난 날', 'The day exams ended'), L('치즈', 'Cheese'), L('오랜만에 내가 고른 노래', 'A song I picked myself, for once')]].forEach(([h, ing, name], i) => {
      const card = el('div', 'pin p' + i);
      card.append(el('strong', '', h), el('span', '', ing), el('span', 'named', `“${name}”`));
      board.append(card);
    });
    wrap.append(board);
  } else if (kind === 'order') {
    const slip = el('div', 'slip');
    slip.append(el('div', 'slip-head', L('주문표', 'ORDER SLIP')), el('div', 'slip-no', `No. ${state.orderNo}`));
    const d = worldDate();
    slip.append(el('div', 'slip-date', ko ? `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}` : d.toLocaleDateString('en-GB')));
    slip.append(el('div', 'slip-q', L('방문 사유', 'Reason for visit')));
    VISITS.forEach(v => {
      const line = el('div', 'slip-line' + (state.visit === v.id ? ' on' : ''));
      const written = v.id === 'custom' && state.notes.visit.trim();
      line.append(el('span', 'box'), el('span', written ? 'slip-written' : '', written ? `“${state.notes.visit.trim()}”` : T(v.label)));
      slip.append(line);
    });
    slip.append(el('div', 'slip-foot', L('메뉴: 오늘의 나 · 1판', 'Menu: Today’s me · 1 pizza')));
    wrap.append(slip);
  }
  return wrap;
}

function orderFoot() { return !state.visit ? T(UI.orderPick) : !orderReady() ? T(UI.orderWrite) : T(UI.chooseHint); }

function iconFor(o) {
  if (o.sprite) return PX.iconURL(o.sprite);
  if (o.crust) return PX.iconURL('ring', ringPal(o.crust));
  if (o.cheese) return PX.iconURL('cheese', cheesePal(o.cheese));
  if (o.ms) return PX.iconURL('flame');
  if (o.table) return PX.iconURL('heart');
  return null;
}
function tableLine() {
  const tb = chosen(5)[0];
  const who = state.notes.person.trim();
  if (who && tb && tb.id !== 'alone') return state.lang === 'ko' ? `${who}, 그리고 나의 식탁.` : `A table for you and ${who}.`;
  return tb ? T(tb.table) : '';
}
function renderProgress() {
  const p = $('progress'); p.replaceChildren();
  for (let i = 0; i < 6; i++) {
    const done = state.scene !== 'q' ? (state.scene === 'baking' ? i < 4 : true) : i < state.step;
    const cur = (state.scene === 'q' && i === state.step) || (state.scene === 'baking' && i === 4);
    const d = el('i', done ? 'done' : cur ? 'cur' : ''); d.title = T(STEPS[i].name);
    p.append(d);
  }
  p.setAttribute('aria-label', state.scene === 'q' ? `${state.step + 1} / 6` : '6 / 6');
}
function field(key, label, ph, max) {
  const wrap = el('div', 'field');
  const id = 'f-' + key;
  const l = el('label', '', label); l.htmlFor = id;
  const input = el('input'); input.id = id; input.type = 'text'; input.maxLength = max; input.placeholder = ph; input.autocomplete = 'off';
  input.value = key === '__name' ? state.name : state.notes[key];
  const count = el('span', 'count', `${[...input.value].length}/${max}`);
  input.addEventListener('input', () => {
    if (key === '__name') { state.name = input.value; state.nameTouched = true; schedulePreview(); }
    else if (key === 'visit') {
      state.notes.visit = input.value;
      $('doc').replaceChildren(buildDoc('order'));
      $('order-btn').disabled = !orderReady();
      $('footnote').textContent = orderFoot();
    }
    else { state.notes[key] = input.value; if (key === 'person') { $('stage-caption').textContent = tableLine() || $('stage-caption').textContent; renderIngredients(); } }
    count.textContent = `${[...input.value].length}/${max}`;
  });
  input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); const m = document.querySelector('.pbtn.main:not([disabled])'); if (m) m.click(); } });
  wrap.append(l, input, count);
  return wrap;
}

/* naming rows: one small input per chosen topping */
function namers(step) {
  const box = el('div', 'namers');
  box.append(el('p', 'namers-title', T(UI.nameTitle)));
  nameable(step).forEach(o => {
    const key = `${step}:${o.id}`, id = 'n-' + key.replace(':', '-');
    const row = el('div', 'namer');
    const img = el('img'); img.src = iconFor(o); img.alt = ''; img.width = 28; img.height = 28;
    const l = el('label', '', T(o.ing)); l.htmlFor = id;
    const input = el('input'); input.id = id; input.type = 'text'; input.maxLength = 24; input.autocomplete = 'off';
    input.placeholder = T(STEPS[step].namePh); input.value = state.names[key] || '';
    input.addEventListener('input', () => { state.names[key] = input.value; renderIngredients(); });
    input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); const m = document.querySelector('.pbtn.main:not([disabled])'); if (m) m.click(); } });
    row.append(img, l, input);
    box.append(row);
  });
  return box;
}

/* ---------------- actions ---------------- */
function choose(id) {
  const i = state.step, st = STEPS[i];
  if (st.multi) {
    const arr = state.answers[i];
    state.answers[i] = arr.includes(id) ? arr.filter(x => x !== id) : [...arr, id];
  } else {
    state.answers[i] = state.answers[i] === id && !st.required ? null : id;
  }
  if (i <= 3) state.baked = false;
  sfx('pick');
  render({ instantBubble: true });
}
function next() {
  sfx('pick');
  if (state.step === 4) return startBake();
  if (state.step === 5) return go('eat');
  state.step++;
  render({ focusTitle: true });
}
function goBack() {
  sfx('off');
  if (state.step > 0) state.step--; else state.scene = 'order';
  render({ focusTitle: true });
}
function skip() {
  const i = state.step;
  state.answers[i] = STEPS[i].multi ? [] : null;
  if (i <= 3) state.baked = false;
  state.step++;
  render({ focusTitle: true });
}
function go(scene) {
  state.scene = scene;
  if (scene === 'eat' && state.bites.every(b => b >= 3)) state.selected = null;
  render({ focusTitle: true });
}
function startBake() {
  stopBake();
  const f = chosen(4)[0];
  if (!f) return;
  state.scene = 'baking';
  render();
  const ctx = $('pizza').getContext('2d');
  bakeStart = performance.now();
  const loop = (now) => {
    const t = now - bakeStart;
    PX.drawOven(ctx, reduceMotion ? null : t, f.id);
    $('oven-fill').style.width = Math.min(100, t / f.ms * 100) + '%';
    if (t < f.ms) bakeRAF = requestAnimationFrame(loop);
  };
  bakeRAF = requestAnimationFrame(loop);
  bakeTimer = setTimeout(() => {
    stopBake();
    state.baked = true;
    state.scene = 'q';
    state.step = 5;
    sfx('done');
    render({ focusTitle: true });
  }, f.ms);
}
function stopBake() { clearTimeout(bakeTimer); cancelAnimationFrame(bakeRAF); bakeTimer = bakeRAF = null; }
function bite(i) {
  if (state.scene !== 'eat' || state.bites[i] >= 3) return;
  if (state.selected !== i) { state.selected = i; sfx('pick'); }
  else {
    state.bites[i]++;
    sfx('bite');
    if (state.bites[i] >= 3) state.selected = null;
  }
  render({ instantBubble: true });
  const focusTarget = document.querySelectorAll('.slice-btn')[i];
  if (focusTarget && !focusTarget.disabled) focusTarget.focus({ preventScroll: true });
}
function restart() {
  stopBake();
  clearTimeout(previewTimer);
  state = fresh(true);
  pizzaCache = { key: '', canvas: null };
  lastBubble = '';
  render({ focusTitle: true });
}

/* ---------------- naming ---------------- */
function hasBatchim(word) {
  const c = word.charCodeAt(word.length - 1);
  if (c < 0xAC00 || c > 0xD7A3) return false;
  return (c - 0xAC00) % 28 !== 0;
}
function defaultName() {
  const first = chosen(0)[0] || chosen(3)[0] || chosen(1)[0];
  if (!first || !first.tag) return state.lang === 'ko' ? '오늘의 나의 피자' : "Today's pizza of me";
  const tag = first.tag[state.lang];
  return state.lang === 'ko' ? `${tag}${hasBatchim(tag) ? '을' : '를'} 담은 나의 피자` : `My pizza of ${tag}`;
}

/* ---------------- recipe image ---------------- */
let previewTimer = null;
function schedulePreview() {
  clearTimeout(previewTimer);
  previewTimer = setTimeout(async () => {
    try {
      const cv = await buildRecipe();
      const img = $('preview-img'); if (img) img.src = cv.toDataURL('image/png');
    } catch (e) { /* preview is optional */ }
  }, 250);
}
function wrapLines(ctx, text, maxW) {
  const out = [];
  String(text).split('\n').forEach(para => {
    const words = para.split(/(\s+)/);
    let line = '';
    for (const w of words) {
      const test = line + w;
      if (ctx.measureText(test).width <= maxW) { line = test; continue; }
      if (line.trim()) out.push(line.trimEnd());
      line = w.trimStart();
      while (ctx.measureText(line).width > maxW) { // break long words / long Korean runs
        let k = line.length;
        while (k > 1 && ctx.measureText(line.slice(0, k)).width > maxW) k--;
        out.push(line.slice(0, k)); line = line.slice(k);
      }
    }
    out.push(line.trimEnd());
  });
  return out;
}
async function buildRecipe() {
  try { await document.fonts.ready; } catch (e) { /* fall back to system fonts */ }
  const K = 2, W = 560, M = 36;
  const PIX = '"Galmuri11", "Galmuri9", "Noto Sans KR", system-ui, sans-serif';
  const BODY = '"Noto Sans KR", "Apple SD Gothic Neo", system-ui, sans-serif';
  const name = state.name.trim() || defaultName();
  const date = worldDate();
  const dateStr = state.lang === 'ko' ? `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일` : date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  // one section per step: chosen toppings + the words the player wrote
  const rows = [];
  const n = state.notes;
  if (visitText()) rows.push({ h: T(UI.rVisit), lines: [{ t: visitText() }] });
  const sec = (h, items, note) => {
    const lines = items.flatMap(it => typeof it === 'string' ? [{ t: '· ' + it }]
      : [{ t: '· ' + it.t }, ...(it.name ? [{ t: `   “${it.name}”`, note: true }] : [])]);
    if (note && note.trim()) lines.push({ t: `“${note.trim()}”`, note: true });
    if (lines.length) rows.push({ h, lines });
  };
  const named = (step, withTag) => nameable(step).map(o => ({ t: `${T(o.ing)}: ${T(o.label)}${withTag ? ' #' + T(o.tag) : ''}`, name: nameOf(step, o) }));
  sec(T(UI.rSelf), named(0, true));
  sec(T(UI.rMemory), named(1, true));
  sec(T(UI.rWorry), named(2));
  sec(T(UI.rDream), named(3));
  sec(T(UI.rFire), chosen(4).map(o => `${T(o.ing)}: ${T(o.label)}`));
  const tb = chosen(5)[0];
  sec(T(UI.rTable), tb ? [T(tb.label)] : [], n.person);
  const taste = TASTES.find(t => t.id === state.taste);
  if (taste) rows.push({ h: T(UI.rTaste), lines: [{ t: taste[state.lang] }] });
  rows.push({ h: T(UI.rWords), lines: [{ t: T(UI.finalWords) }], quote: true });

  const measure = document.createElement('canvas').getContext('2d');
  // layout pass
  const layout = [];
  let y = 0;
  y += 84; // header band
  measure.font = `24px ${PIX}`;
  const nameLines = wrapLines(measure, name, W - M * 2);
  y += 22 + nameLines.length * 32;
  y += 22; // date
  measure.font = `13px ${BODY}`;
  const subLines = wrapLines(measure, T(UI.rSub), W - M * 2);
  y += subLines.length * 20;
  const pizzaSize = 360; y += 16; const pizzaY = y; y += pizzaSize + 10;
  rows.forEach(r => {
    y += 18; const hy = y; y += 22;
    measure.font = `15px ${BODY}`;
    const lines = r.lines.flatMap(l => wrapLines(measure, l.t, W - M * 2).map(t => ({ t, note: l.note })));
    layout.push({ r, hy, ly: y, lines }); y += lines.length * 23;
  });
  y += 30; const footY = y; y += 50;
  const H = y + 14;

  const cv = document.createElement('canvas'); cv.width = W * K; cv.height = H * K;
  const c = cv.getContext('2d'); c.scale(K, K); c.imageSmoothingEnabled = false;
  // paper with zigzag bottom
  c.fillStyle = '#5a3a22'; c.fillRect(0, 0, W, H);
  c.fillStyle = '#fbf0d9';
  c.beginPath(); c.moveTo(8, 8); c.lineTo(W - 8, 8); c.lineTo(W - 8, H - 18);
  for (let x = W - 8; x > 8; x -= 12) { c.lineTo(x - 6, H - 10); c.lineTo(x - 12, H - 18); }
  c.closePath(); c.fill();
  // header band
  c.fillStyle = '#c2493a'; c.fillRect(8, 8, W - 16, 64);
  for (let x = 8; x < W - 8; x += 16) { c.fillStyle = (x / 16) % 2 ? '#fbf0d9' : '#c2493a'; c.fillRect(x, 72, 16, 8); }
  c.drawImage(PX.sprite('slice'), M - 4, 22, 32, 32);
  c.fillStyle = '#fff6e4'; c.font = `22px ${PIX}`; c.textBaseline = 'top';
  c.fillText(state.lang === 'ko' ? '인생피자' : 'Slice of Life', M + 38, 22);
  c.font = `12px ${PIX}`; c.fillStyle = '#ffd9b8';
  c.fillText(state.lang === 'ko' ? 'SLICE OF LIFE · ' + T(UI.recipe) : '인생피자 · ' + T(UI.recipe), M + 38, 50);
  // name + date
  let yy = 84 + 22;
  c.fillStyle = '#3e2618'; c.font = `24px ${PIX}`;
  nameLines.forEach(l => { c.fillText(l, M, yy); yy += 32; });
  c.font = `13px ${PIX}`; c.fillStyle = '#9a6a45'; c.fillText(dateStr, M, yy); yy += 22;
  c.font = `13px ${BODY}`; c.fillStyle = '#7a5236';
  subLines.forEach(l => { c.fillText(l, M, yy); yy += 20; });
  // pizza (whole, before eating)
  const view = document.createElement('canvas'); view.width = view.height = PX.VIEW;
  PX.composePizza(view.getContext('2d'), PX.renderPizza(pizzaLayers(true)), { cut: false });
  c.drawImage(view, (W - pizzaSize) / 2, pizzaY, pizzaSize, pizzaSize);
  // rows
  layout.forEach(({ r, hy, ly, lines }) => {
    c.strokeStyle = '#d9c3a0'; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(M, hy - 9); c.lineTo(W - M, hy - 9); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#c2493a'; c.font = `13px ${PIX}`; c.fillText(r.h, M, hy);
    c.fillStyle = r.quote ? '#5a3a22' : '#3e2618'; c.font = `${r.quote ? 'italic ' : ''}15px ${BODY}`;
    lines.forEach((l, k) => {
      c.fillStyle = l.note ? '#2f6b4a' : r.quote ? '#5a3a22' : '#3e2618';
      c.fillText(l.t, M, ly + k * 23);
    });
  });
  c.fillStyle = '#9a6a45'; c.font = `12px ${PIX}`;
  wrapLines(c, T(UI.finalSub), W - M * 2).forEach((l, k) => c.fillText(l, M, footY + k * 18));
  return cv;
}
async function download() {
  if (busy) return;
  if (state.scene === 'save' && !state.name.trim()) { toast(T(UI.nameEmpty)); $('f-__name')?.focus(); return; }
  busy = true;
  const b = document.activeElement && document.activeElement.tagName === 'BUTTON' ? document.activeElement : $('dl-btn');
  const old = b ? b.textContent : '';
  if (b) { b.disabled = true; b.textContent = T(UI.downloading); }
  try {
    const cv = await buildRecipe();
    const blob = await new Promise((res, rej) => cv.toBlob(bb => bb ? res(bb) : rej(new Error('blob')), 'image/png'));
    const a = document.createElement('a');
    const safe = (state.name.trim() || defaultName()).replace(/[\\/:*?"<>|]+/g, '').slice(0, 40);
    a.download = `slice-of-life_${safe}.png`;
    a.href = URL.createObjectURL(blob);
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    state.recipeMade = true;
    toast(T(UI.saved));
    sfx('done');
    if (state.scene === 'save') { busy = false; go('out'); return; }
  } catch (e) {
    toast(T(UI.saveFail));
  }
  busy = false;
  if (b && b.isConnected) { b.disabled = false; b.textContent = old; }
}

/* ---------------- canvas interaction ---------------- */
function canvasSlice(e) {
  const cv = $('pizza'), r = cv.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width * PX.VIEW, y = (e.clientY - r.top) / r.height * PX.VIEW;
  return PX.hitSlice(x, y);
}

/* ---------------- boot ---------------- */
function boot() {
  const bi = $('brand-icon').getContext('2d'); bi.drawImage(PX.sprite('slice'), 0, 0);
  const ci = $('curtain-icon').getContext('2d'); ci.drawImage(PX.sprite('curtain'), 0, 0);
  $('favicon').href = PX.faviconURL();

  $('lang').addEventListener('click', () => { state.lang = state.lang === 'ko' ? 'en' : 'ko'; if (!state.nameTouched) state.name = ''; render({ instantBubble: true }); });
  $('sound').addEventListener('click', () => { state.sound = !state.sound; render({ instantBubble: true }); sfx('pick'); });
  $('bubble').addEventListener('click', finishTyping);
  $('bubble').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); finishTyping(); } });
  $('pizza').addEventListener('click', e => { if (state.scene !== 'eat') return; const s = canvasSlice(e); if (s != null && state.bites[s] < 3) bite(s); });
  $('pizza').addEventListener('mousemove', e => { if (state.scene !== 'eat') return; const s = canvasSlice(e); $('pizza').style.cursor = s != null && state.bites[s] < 3 ? 'pointer' : 'default'; });
  $('q-title').tabIndex = -1;
  render();
  if (document.fonts) document.fonts.ready.then(() => drawStage());
}
document.addEventListener('DOMContentLoaded', boot);
