/* 한국사 자료 탐색기 132 — 서비스워커(오프라인 지원)
   · 핵심 파일(index.html·manifest·정적 CSS·아이콘)을 먼저 저장하고 바로 활성화합니다.
   · 앱을 열 때(창 이동)는 저장해 둔 index.html 을 즉시 보여 주고, 새 화면은 뒤에서 조용히 갱신합니다.
   · 사진 250장(images/*.webp)은 화면이 한가할 때(로드 5초 뒤 유휴)에만, 한 번에 3장씩 천천히 저장합니다.
     사용자가 화면을 만지거나 스크롤하는 동안에는 멈췄다가 조용해지면 이어서 받습니다.
   · 화면에서 요청되는 사진도 받는 즉시 저장해 두어 다음부터는 오프라인에서도 보입니다.
   · 다른 사이트(네이버·백과사전 링크 등) 요청은 저장하지 않습니다.
   · [129] 추가 도식 95장(images/decks/*.webp)은 프리캐시 목록에 넣지 않고, 화면에 뜰 때 요청되는 즉시 자동으로 저장합니다(온디맨드 캐시).
   · [130] 전개 과정 도식 124장을 새로 그렸습니다(기본 글씨체·큰 글씨·높이 가변 — 전부 ?v=130 으로 새로 받습니다).
   · [131] 본자료 검색 시 변천사(전개 과정) 카드 맨 앞 정렬 · 카드는 항상 1/N 첫 장 · 사진 크기 조절 규정(1:1) 하한선.
   · [132] 문제 데이터 2,698제(오답 4건·라벨·시대·해설 수정 + 한능검 81·74회 누락 4 + 69~65회 237 + 2023 국가직 9급 8번) · 텍스트 <보기> 박스 렌더.
 */
const VERSION = 'khist-pwa-132-v1';
/* [103] 설명서 그림 캐시 버스터 — 사진 요청·사전저장 모두 이 쿼리를 붙여 옛 그림과 캐시 키를 나눕니다. */
const IMG_Q = '?v=132';
const CORE = [
  './index.html',
  './manifest.json',
  './vendor/app-tw.css',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];
const IMAGES = [
  './images/img_001.webp',
  './images/img_002.webp',
  './images/img_003.webp',
  './images/img_004.webp',
  './images/img_005.webp',
  './images/img_006.webp',
  './images/img_007.webp',
  './images/img_008.webp',
  './images/img_009.webp',
  './images/img_010.webp',
  './images/img_011.webp',
  './images/img_012.webp',
  './images/img_013.webp',
  './images/img_014.webp',
  './images/img_015.webp',
  './images/img_016.webp',
  './images/img_017.webp',
  './images/img_018.webp',
  './images/img_019.webp',
  './images/img_020.webp',
  './images/img_021.webp',
  './images/img_022.webp',
  './images/img_023.webp',
  './images/img_024.webp',
  './images/img_025.webp',
  './images/img_026.webp',
  './images/img_027.webp',
  './images/img_028.webp',
  './images/img_029.webp',
  './images/img_030.webp',
  './images/img_031.webp',
  './images/img_032.webp',
  './images/img_033.webp',
  './images/img_034.webp',
  './images/img_035.webp',
  './images/img_036.webp',
  './images/img_037.webp',
  './images/img_038.webp',
  './images/img_039.webp',
  './images/img_040.webp',
  './images/img_041.webp',
  './images/img_042.webp',
  './images/img_043.webp',
  './images/img_044.webp',
  './images/img_045.webp',
  './images/img_046.webp',
  './images/img_047.webp',
  './images/img_048.webp',
  './images/img_049.webp',
  './images/img_050.webp',
  './images/img_051.webp',
  './images/img_052.webp',
  './images/img_053.webp',
  './images/img_054.webp',
  './images/img_055.webp',
  './images/img_056.webp',
  './images/img_057.webp',
  './images/img_058.webp',
  './images/img_059.webp',
  './images/img_060.webp',
  './images/img_061.webp',
  './images/img_062.webp',
  './images/img_063.webp',
  './images/img_064.webp',
  './images/img_065.webp',
  './images/img_066.webp',
  './images/img_067.webp',
  './images/img_068.webp',
  './images/img_069.webp',
  './images/img_070.webp',
  './images/img_071.webp',
  './images/img_072.webp',
  './images/img_073.webp',
  './images/img_074.webp',
  './images/img_075.webp',
  './images/img_076.webp',
  './images/img_077.webp',
  './images/img_078.webp',
  './images/img_079.webp',
  './images/img_080.webp',
  './images/img_081.webp',
  './images/img_082.webp',
  './images/img_083.webp',
  './images/img_084.webp',
  './images/img_085.webp',
  './images/img_086.webp',
  './images/img_087.webp',
  './images/img_088.webp',
  './images/img_089.webp',
  './images/img_090.webp',
  './images/img_091.webp',
  './images/img_092.webp',
  './images/img_093.webp',
  './images/img_094.webp',
  './images/img_095.webp',
  './images/img_096.webp',
  './images/img_097.webp',
  './images/img_098.webp',
  './images/img_099.webp',
  './images/img_100.webp',
  './images/img_101.webp',
  './images/img_102.webp',
  './images/img_103.webp',
  './images/img_104.webp',
  './images/img_105.webp',
  './images/img_106.webp',
  './images/img_107.webp',
  './images/img_108.webp',
  './images/img_109.webp',
  './images/img_110.webp',
  './images/img_111.webp',
  './images/img_112.webp',
  './images/img_113.webp',
  './images/img_114.webp',
  './images/img_115.webp',
  './images/img_116.webp',
  './images/img_117.webp',
  './images/img_118.webp',
  './images/img_119.webp',
  './images/img_120.webp',
  './images/img_121.webp',
  './images/img_122.webp',
  './images/img_123.webp',
  './images/img_124.webp',
  './images/img_125.webp',
  './images/img_127.webp',
  './images/img_128.webp',
  './images/img_129.webp',
  './images/img_130.webp',
  './images/img_131.webp',
  './images/img_132.webp',
  './images/img_133.webp',
  './images/img_134.webp',
  './images/img_135.webp',
  './images/img_136.webp',
  './images/img_137.webp',
  './images/img_138.webp',
  './images/img_139.webp',
  './images/img_140.webp',
  './images/img_141.webp',
  './images/img_142.webp',
  './images/img_143.webp',
  './images/img_144.webp',
  './images/img_145.webp',
  './images/img_146.webp',
  './images/img_147.webp',
  './images/img_148.webp',
  './images/img_149.webp',
  './images/img_150.webp',
  './images/img_151.webp',
  './images/img_152.webp',
  './images/img_153.webp',
  './images/img_154.webp',
  './images/img_155.webp',
  './images/img_156.webp',
  './images/img_157.webp',
  './images/img_158.webp',
  './images/img_159.webp',
  './images/img_160.webp',
  './images/img_161.webp',
  './images/img_162.webp',
  './images/img_163.webp',
  './images/img_164.webp',
  './images/img_165.webp',
  './images/img_166.webp',
  './images/img_167.webp',
  './images/img_168.webp',
  './images/img_169.webp',
  './images/img_170.webp',
  './images/img_171.webp',
  './images/img_172.webp',
  './images/img_173.webp',
  './images/img_174.webp',
  './images/img_175.webp',
  './images/img_176.webp',
  './images/img_177.webp',
  './images/img_178.webp',
  './images/img_179.webp',
  './images/img_180.webp',
  './images/img_181.webp',
  './images/img_182.webp',
  './images/img_183.webp',
  './images/img_184.webp',
  './images/img_185.webp',
  './images/img_186.webp',
  './images/img_187.webp',
  './images/img_188.webp',
  './images/img_189.webp',
  './images/img_190.webp',
  './images/img_191.webp',
  './images/img_192.webp',
  './images/img_193.webp',
  './images/img_194.webp',
  './images/img_195.webp',
  './images/img_196.webp',
  './images/img_197.webp',
  './images/img_198.webp',
  './images/img_199.webp',
  './images/img_200.webp',
  './images/img_201.webp',
  './images/img_202.webp',
  './images/img_203.webp',
  './images/img_204.webp',
  './images/img_205.webp',
  './images/img_206.webp',
  './images/img_207.webp',
  './images/img_208.webp',
  './images/img_209.webp',
  './images/img_210.webp',
  './images/img_211.webp',
  './images/img_212.webp',
  './images/img_213.webp',
  './images/img_214.webp',
  './images/img_215.webp',
  './images/img_216.webp',
  './images/img_217.webp',
  './images/img_218.webp',
  './images/img_219.webp',
  './images/img_220.webp',
  './images/img_221.webp',
  './images/img_222.webp',
  './images/img_223.webp',
  './images/img_224.webp',
  './images/img_225.webp',
  './images/img_226.webp',
  './images/img_227.webp',
  './images/img_228.webp',
  './images/img_229.webp',
  './images/img_230.webp',
  './images/img_231.webp',
  './images/img_232.webp',
  './images/img_233.webp',
  './images/img_234.webp',
  './images/img_235.webp',
  './images/img_236.webp',
  './images/img_237.webp',
  './images/img_238.webp',
  './images/img_239.webp',
  './images/img_240.webp',
  './images/img_241.webp',
  './images/img_242.webp',
  './images/img_243.webp',
  './images/img_244.webp',
  './images/img_245.webp',
  './images/img_246.webp',
  './images/img_247.webp',
  './images/img_248.webp',
  './images/img_249.webp',
  './images/img_250.webp',
  './images/bungdang_diagram.webp',
  './images/decks/bungdang_01.webp',
  './images/decks/bungdang_02.webp',
  './images/decks/bungdang_03.webp',
  './images/decks/bungdang_04.webp',
  './images/decks/bungdang_05.webp',
  './images/decks/hwangguk_01.webp',
  './images/decks/hwangguk_02.webp',
  './images/decks/hwangguk_03.webp',
  './images/decks/hwangguk_04.webp',
  './images/decks/okpo_01.webp',
  './images/decks/okpo_02.webp',
  './images/decks/okpo_03.webp',
  './images/decks/okpo_04.webp',
  './images/decks/sujo_01.webp',
  './images/decks/sujo_02.webp',
  './images/decks/sujo_03.webp',
  './images/decks/sujo_04.webp',
  './images/decks/sujo_05.webp',
  './images/decks/gaheon_01.webp',
  './images/decks/gaheon_02.webp',
  './images/decks/gaheon_03.webp',
  './images/decks/gaheon_04.webp',
  './images/decks/gaheon_05.webp',
  './images/decks/gaheon_06.webp',
  './images/decks/gyoyuk_01.webp',
  './images/decks/gyoyuk_02.webp',
  './images/decks/gyoyuk_03.webp',
  './images/decks/gyoyuk_04.webp',
  './images/decks/gyoyuk_05.webp'
];

const imgState = { started: false, done: false, cached: 0, failed: 0, running: null, pauseUntil: 0 };

function markUserActive() { imgState.pauseUntil = Date.now() + 1800; }

async function putResponse(cache, url, res) {
  try { if (res) await cache.put(url, res.clone()); return true; } catch (e) { return false; }
}

async function precacheCore(cache) {
  // 본체는 한 번만 받아 './' 와 './index.html' 두 이름으로 저장합니다(모바일 데이터 절약).
  try {
    const res = await fetch('./index.html', { cache: 'reload' });
    if (res && res.ok) { await putResponse(cache, './index.html', res); await putResponse(cache, './', res); }
  } catch (e) {}
  await Promise.all(CORE.filter((u) => u !== './index.html').map(async (u) => {
    try { const res = await fetch(u, { cache: 'reload' }); if (res && res.ok) await putResponse(cache, u, res); } catch (e) {}
  }));
}

async function precacheImages() {
  if (imgState.running) return imgState.running;
  imgState.started = true;
  imgState.running = (async () => {
    let cache;
    try { cache = await caches.open(VERSION); } catch (e) { return; }
    // [089] 한 번에 3장씩만, 사용자가 화면을 만지는 동안은 쉬었다가 조용해지면 이어서 저장합니다.
    async function worker89(list) {
      for (let i = 0; i < list.length; i++) {
        let guard = 0;
        while (Date.now() < imgState.pauseUntil && guard < 60) {
          await new Promise((r) => setTimeout(r, 250));
          guard++;
        }
        const url = list[i] + IMG_Q;
        try {
          const hit = await cache.match(url);
          if (!hit) {
            const res = await fetch(url, { cache: 'reload' });
            if (res && res.ok) await cache.put(url, res.clone()); else imgState.failed++;
          }
          imgState.cached++;
        } catch (e) { imgState.failed++; }
        if (i % 8 === 7) { try { await new Promise((r) => setTimeout(r, 60)); } catch (e) {} }
      }
    }
    const groups = [[], [], []];
    for (let i = 0; i < IMAGES.length; i++) groups[i % 3].push(IMAGES[i]);
    try { await Promise.all(groups.map((g) => worker89(g))); } catch (e) {}
    imgState.done = true;
  })();
  return imgState.running;
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    try {
      const cache = await caches.open(VERSION);
      await precacheCore(cache);
    } catch (e) {}
    try { await self.skipWaiting(); } catch (e) {}
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    try {
      const keys = await caches.keys();
      for (const k of keys) { if (k !== VERSION) { try { await caches.delete(k); } catch (e) {} } }
    } catch (e) {}
    try { await self.clients.claim(); } catch (e) {}
    // [089] 설치(활성화)는 여기서 끝. 사진은 화면이 한가할 때 페이지가 보내는 메시지로만 받습니다.
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;   // 다른 사이트 요청은 손대지 않습니다

  if (req.mode === 'navigate') {
    /* [089] 앱을 새로 열 때(WebAPK 시작) 저장해 둔 화면을 '즉시' 보여 줍니다(타이거 스플래시가 바로 걷힘).
       새로 받은 화면은 뒤에서 조용히 받아 두었다가 다음 실행부터 씁니다(stale-while-revalidate). */
    const cacheP = caches.open(VERSION).catch(() => null);
    const refreshP = (async () => {
      try {
        const res = await fetch(req);
        if (res && res.ok) {
          const c = await cacheP;
          if (c) { await putResponse(c, './index.html', res); await putResponse(c, './', res); }
          return res;
        }
        return null;
      } catch (e) { return null; }
    })();
    try { event.waitUntil(refreshP.catch(() => {})); } catch (e) {}
    event.respondWith((async () => {
      try {
        const c = await cacheP;
        let hit = null;
        if (c) { try { hit = (await c.match('./index.html')) || (await c.match('./')); } catch (e) {} }
        if (hit) return hit;              // 저장본 있음 → 네트워크를 기다리지 않고 바로 첫 화면
        const netRes = await refreshP;    // 첫 방문(저장본 없음) → 새로 받기
        if (netRes) return netRes;
        return new Response('오프라인 상태이며 저장된 화면이 없습니다. 인터넷을 켜고 한 번 열어 주세요.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
      } catch (e) {
        try {
          const c = await cacheP;
          const hit = c ? ((await c.match('./index.html')) || (await c.match('./'))) : null;
          if (hit) return hit;
        } catch (e2) {}
        return new Response('오프라인 상태이며 저장된 화면이 없습니다. 인터넷을 켜고 한 번 열어 주세요.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
      }
    })());
    return;
  }

  event.respondWith((async () => {
    let cache = null;
    try { cache = await caches.open(VERSION); } catch (e) {}
    const matchReq = () => (url.search ? cache.match(req) : cache.match(req, { ignoreSearch: true }));
    if (cache) {
      const hit = await matchReq();
      if (hit) return hit;
    }
    try {
      const res = await fetch(req);
      if (res && res.ok && cache) {
        try { await cache.put(req, res.clone()); } catch (e) {}
      }
      return res;
    } catch (e) {
      const alt = cache ? await matchReq() : null;
      if (alt) return alt;
      return new Response('', { status: 504, statusText: 'offline' });
    }
  })());
});

self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type === 'PRECACHE_IMAGES') {
    event.waitUntil(precacheImages().catch(() => {}));
  } else if (data.type === 'USER_ACTIVE') {
    markUserActive();
  } else if (data.type === 'GET_STATUS' || data.type === 'PRECACHE_STATUS') {
    const payload = {
      version: VERSION, coreReady: true,
      images: { total: IMAGES.length, cached: imgState.cached, failed: imgState.failed, done: imgState.done, started: imgState.started, pausedUntil: imgState.pauseUntil }
    };
    try {
      if (event.ports && event.ports[0]) event.ports[0].postMessage(payload);
      else if (event.source && event.source.postMessage) event.source.postMessage(payload);
    } catch (e) {}
  }
});
