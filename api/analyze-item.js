const crypto = require('node:crypto');
const dns = require('node:dns').promises;
const net = require('node:net');

const SUPABASE_URL = (process.env.SUPABASE_URL || 'https://qlsqsfhqblvaodgehzna.supabase.co').replace(/\/+$/, '');
const SUPABASE_PUBLIC_KEY = process.env.SUPABASE_ANON_KEY || process.env.SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_vvqrcwN8zskRsfHd9irI0w_gDxNdTFZ';
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

const VALID_CATEGORIES = [
  '책상·의자',
  '수납·행거',
  '소파·침대·매트',
  '식탁·주방·생활',
  '조명·거울',
  '무타공·욕실',
  '데스크테리어',
  '집청소·세탁',
  '구강·욕실케어',
  '소형가전·주방'
];

const VALID_TONES = [
  'white-minimal',
  'oak-natural',
  'walnut-vintage',
  'steel-modern',
  'butter-pastel',
  'sage-terracotta'
];

function isPrivateIp(ip) {
  if (!ip) return true;
  const clean = ip.replace(/^::ffff:/i, '');
  if (net.isIPv4(clean)) {
    const parts = clean.split('.').map(Number);
    if (parts[0] === 10 || parts[0] === 127 || parts[0] === 0) return true;
    if (parts[0] === 169 && parts[1] === 254) return true;
    if (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) return true;
    if (parts[0] === 192 && parts[1] === 168) return true;
    if (parts[0] === 100 && parts[1] >= 64 && parts[1] <= 127) return true;
    return false;
  }
  const lower = clean.toLowerCase();
  return lower === '::1' || lower.startsWith('fc') || lower.startsWith('fd') || lower.startsWith('fe80');
}

async function validatePublicUrl(rawUrl) {
  let parsed;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    const err = new Error('Malformed URL');
    err.code = 'MALFORMED_URL';
    throw err;
  }
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    const err = new Error('Only http(s) URLs allowed');
    err.code = 'BLOCKED_PROTOCOL';
    throw err;
  }
  const host = parsed.hostname.toLowerCase();
  if (!host || host === 'localhost' || host.endsWith('.local') || host.endsWith('.internal')) {
    const err = new Error('Blocked local or private host');
    err.code = 'BLOCKED_PRIVATE';
    throw err;
  }
  if (net.isIP(host)) {
    if (isPrivateIp(host)) {
      const err = new Error('Blocked private IP');
      err.code = 'BLOCKED_PRIVATE';
      throw err;
    }
  } else {
    const records = await dns.lookup(host, { all: true });
    if (!records.length || records.some((r) => isPrivateIp(r.address))) {
      const err = new Error('Blocked private DNS target');
      err.code = 'BLOCKED_PRIVATE';
      throw err;
    }
  }
  return parsed;
}

function decodeHtmlEntities(str) {
  return String(str || '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractMetaContent(html, key) {
  const esc = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const rx1 = new RegExp(`<meta[^>]+(?:property|name)=["']${esc}["'][^>]+content=["']([^"']+)["']`, 'i');
  const rx2 = new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${esc}["']`, 'i');
  const m = html.match(rx1) || html.match(rx2);
  return m ? decodeHtmlEntities(m[1]) : '';
}

function extractSlugHintFromUrl(parsed) {
  const host = parsed.hostname.toLowerCase();
  const isShort = /ozip\.me|link\.coupang\.com|coupa\.ng|bit\.ly|me2\.do|naver\.me|han\.gl/.test(host);
  if (isShort) return '';
  const tokens = parsed.pathname
    .split('/')
    .map((s) => decodeURIComponent(s).replace(/[-_]+/g, ' ').trim())
    .filter((s) => s && s.length >= 3 && !/^\d+$/.test(s) && !/^(vp|products|productions|np|search|catalog|p|kr|ko|en|us|item|items|re|view|detail)$/i.test(s));
  const raw = tokens.join(' ').replace(/\b\d{6,}\b/g, '').replace(/\s+/g, ' ').trim();
  if (!raw || /^[a-z0-9]{1,8}$/i.test(raw)) return '';
  return raw;
}

function cleanProductTitle(rawTitle) {
  if (!rawTitle) return '';
  return rawTitle
    .replace(/\s*[:|\-–—]\s*(쿠팡!|쿠팡|오늘의집|네이버\s*쇼핑|스마트스토어|SSG\.COM|G마켓|11번가|IKEA|이케아|무신사|올리브영|YouTube).*$/i, '')
    .replace(/\s*\|\s*.*$/, '')
    .trim();
}

function isGenericStoreTitle(title) {
  return !title
    || /^(쿠팡|오늘의집|네이버|이케아|IKEA|무인양품|MUJI|YouTube)$/i.test(title)
    || /좋은 품질과 합리적인 가격|오직\s*IKEA|홈퍼니싱|로켓배송|국내\s*1등/i.test(title);
}

async function fetchUrlMetadata(rawUrl) {
  const parsed = await validatePublicUrl(rawUrl);
  const slugHint = extractSlugHintFromUrl(parsed);
  const res = await fetch(parsed.toString(), {
    method: 'GET',
    redirect: 'follow',
    signal: AbortSignal.timeout(4500),
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
      'Accept-Language': 'ko-KR,ko;q=0.9,en-US;q=0.8'
    }
  });
  if (!res.ok) {
    return {
      urlStatus: slugHint ? 'slug_fallback' : `http_${res.status}`,
      host: parsed.hostname,
      title: slugHint,
      description: ''
    };
  }
  const html = (await res.text()).slice(0, 180000);
  const ogTitle = extractMetaContent(html, 'og:title');
  const titleTagMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  const rawTitle = ogTitle || (titleTagMatch ? decodeHtmlEntities(titleTagMatch[1]) : '');
  const description = extractMetaContent(html, 'og:description') || extractMetaContent(html, 'description');
  const cleaned = cleanProductTitle(rawTitle);
  const blockedOrGeneric = /access denied|robot|captcha|잠시만|로봇|보안|403 forbidden/i.test(cleaned) || isGenericStoreTitle(cleaned);
  const resolvedTitle = blockedOrGeneric ? slugHint : cleaned;
  return {
    urlStatus: resolvedTitle ? (blockedOrGeneric ? 'slug_fallback' : 'ok') : 'blocked_or_empty',
    host: parsed.hostname,
    title: resolvedTitle,
    description: blockedOrGeneric ? '' : description
  };
}

function isValidYoutubeSeed(seed) {
  const s = String(seed || '').trim();
  if (!s || s.length < 2 || /<[^>]+>/.test(s) || /^https?:\/\//i.test(s)) return false;
  if (/^[\s\p{Emoji}\p{P}\p{S}]+$/u.test(s)) return false;
  const meaningful = s.match(/[가-힣a-zA-Z]{2,}/g) || [];
  return meaningful.length > 0 && !/^(test|admin|localhost|re)$/i.test(meaningful.join(' '));
}

function extractYoutubeVideosFromHtml(html) {
  const marker = 'var ytInitialData = ';
  const idx = html.indexOf(marker);
  if (idx === -1) return [];
  const start = idx + marker.length;
  const end = html.indexOf(';</script>', start);
  if (end === -1) return [];
  try {
    const data = JSON.parse(html.slice(start, end));
    const sections = data?.contents?.twoColumnSearchResultsRenderer?.primaryContents?.sectionListRenderer?.contents || [];
    const results = [];
    for (const sec of sections) {
      const items = sec?.itemSectionRenderer?.contents || [];
      for (const node of items) {
        const vr = node.videoRenderer;
        if (!vr || !vr.videoId) continue;
        const title = (vr.title?.runs || []).map((r) => r.text).join('').trim();
        const channel = (vr.ownerText?.runs || []).map((r) => r.text).join('').trim();
        const views = vr.shortViewCountText?.simpleText || vr.viewCountText?.simpleText || '';
        const duration = vr.lengthText?.simpleText || '';
        if (!title || !channel) continue;
        const hasCautionCue = /단점|솔직|비추|후회|내돈내산|비교|추천|주의|리뷰/.test(title);
        results.push({
          videoId: vr.videoId,
          title,
          channel,
          views,
          duration,
          hasCautionCue,
          url: `https://www.youtube.com/watch?v=${vr.videoId}`
        });
        if (results.length >= 4) break;
      }
      if (results.length >= 4) break;
    }
    return results;
  } catch {
    return [];
  }
}

async function fetchYoutubeReviewVideos(searchKeyword) {
  if (!isValidYoutubeSeed(searchKeyword)) return [];
  try {
    const q = encodeURIComponent(`${searchKeyword.trim()} 후기 단점 내돈내산`);
    const res = await fetch(`https://www.youtube.com/results?search_query=${q}&hl=ko&gl=KR`, {
      signal: AbortSignal.timeout(3800),
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
        'Accept-Language': 'ko-KR,ko;q=0.9'
      }
    });
    if (!res.ok) return [];
    const html = await res.text();
    return extractYoutubeVideosFromHtml(html);
  } catch {
    return [];
  }
}

function normalizeUrlForCache(rawUrl) {
  try {
    const u = new URL(rawUrl.trim());
    const keep = new Set(['q', 'query', 'sword', 'keyword', 'itemid', 'vendoritemid', 'nvmid']);
    const kept = [];
    for (const [k, v] of u.searchParams.entries()) {
      if (keep.has(k.toLowerCase())) kept.push(`${encodeURIComponent(k)}=${encodeURIComponent(v)}`);
    }
    const qs = kept.length ? `?${kept.join('&')}` : '';
    return `${u.protocol.toLowerCase()}//${u.host.toLowerCase()}${u.pathname.replace(/\/+$/, '')}${qs}`;
  } catch {
    return rawUrl.trim();
  }
}

function sha256Hex(str) {
  return crypto.createHash('sha256').update(String(str || '')).digest('hex');
}

function inferCategoryServer(text) {
  const compact = String(text || '').toLowerCase().replace(/\s+/g, '');
  const rules = [
    ['데스크테리어', /키보드|마우스|웹캠|스피커|모니터암|장패드|usb허브|독|덱스/],
    ['구강·욕실케어', /칫솔|치약|치실|구강|가글|워터픽|혀클리너|면도/],
    ['집청소·세탁', /청소|물걸레|세제|캡슐|탈취|섬유유연|돌돌이|브러시|건조기시트|곰팡이/],
    ['소형가전·주방', /가습기|제습기|서큘레이터|선풍기|청정기|커피|캡슐머신|에스프레소|드롱기|포트|전기주전자|모슈|에어프라이|전자렌|토스터|발뮤다|오븐|믹서|밥솥|정수기|식세기|식기세척기|인덕션/],
    ['책상·의자', /책상|데스크|의자|체어|모니터|타공판|좌식|스탠딩/],
    ['수납·행거', /행거|옷장|드레스룸|서랍|선반|책장|수납|리빙박스|정리함|트롤리|캐비닛/],
    ['소파·침대·매트', /소파|카우치|빈백|스툴|침대|프레임|매트리스|토퍼|러그|카페트|매트/],
    ['식탁·주방·생활', /식탁|테이블|홈바|렌지대|주방|싱크대|식기|휴지통|물통|브리타/],
    ['조명·거울', /조명|무드등|스탠드|램프|전구|거울|미러|선셋|센서등/],
    ['무타공·욕실', /무타공|꼭꼬핀|코맨드|커튼|블라인드|욕실|샤워기|변기|수건|발매트|규조토|배수구/]
  ];
  for (const [cat, rx] of rules) {
    if (rx.test(compact)) return cat;
  }
  return '수납·행거';
}

function sanitizeSpecs(specs = {}) {
  const clamp = (v, fallback) => {
    const n = Number(v);
    if (!Number.isFinite(n)) return fallback;
    return Math.max(1, Math.min(5, Math.round(n)));
  };
  return {
    dust: clamp(specs.dust, 2),
    deposit: clamp(specs.deposit, 1),
    trouble: clamp(specs.trouble, 2)
  };
}

function mapSupabaseRowToItem(row) {
  if (!row) return null;
  return {
    id: row.id,
    brand: row.brand,
    name: row.name,
    category: row.category,
    verdict: row.verdict,
    priceTier: row.price_tier || '실시간 분석',
    chips: Array.isArray(row.chips) ? row.chips : [],
    oneLiner: row.one_liner || '',
    specs: sanitizeSpecs(row.specs || {}),
    goodLine: row.good_line || '',
    checkLine: row.check_line || '',
    checks: [row.one_liner, row.check_line].filter(Boolean),
    tones: Array.isArray(row.tones) && row.tones.length ? row.tones : ['white-minimal'],
    altName: row.alt_name || '',
    altSearchKeyword: row.alt_search_keyword || row.name,
    sourceUrl: row.source_url || ''
  };
}

function buildSupabaseAuthHeaders() {
  if (SUPABASE_SERVICE_KEY) {
    const headers = { apikey: SUPABASE_SERVICE_KEY };
    if (SUPABASE_SERVICE_KEY.startsWith('eyJ')) {
      headers.Authorization = `Bearer ${SUPABASE_SERVICE_KEY}`;
    }
    return headers;
  }
  return { apikey: SUPABASE_PUBLIC_KEY };
}

async function lookupSupabaseCache(cacheKey) {
  if (!SUPABASE_URL || !SUPABASE_PUBLIC_KEY || !cacheKey) return null;
  try {
    const endpoint = `${SUPABASE_URL}/rest/v1/products?cache_key=eq.${encodeURIComponent(cacheKey)}&select=*&limit=1`;
    const headers = buildSupabaseAuthHeaders();
    const res = await fetch(endpoint, {
      signal: AbortSignal.timeout(2500),
      headers
    });
    if (!res.ok) return null;
    const rows = await res.json();
    if (!Array.isArray(rows) || !rows.length) return null;
    const row = rows[0];
    // Never serve stale rule_fallback rows when live Gemini AI is enabled
    if (row.source === 'rule_fallback' && (process.env.GEMINI_API_KEY || '').trim()) {
      return null;
    }
    if (SUPABASE_SERVICE_KEY) {
      fetch(`${SUPABASE_URL}/rest/v1/products?id=eq.${encodeURIComponent(row.id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...headers
        },
        body: JSON.stringify({
          hit_count: Number(row.hit_count || 1) + 1,
          last_accessed_at: new Date().toISOString()
        })
      }).catch(() => {});
    }
    return mapSupabaseRowToItem(row);
  } catch {
    return null;
  }
}

async function saveSupabaseCache(cacheKey, item, sourceKind, cleanUrl) {
  if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY || !cacheKey || !item) return false;
  try {
    const resp = await fetch(`${SUPABASE_URL}/rest/v1/products?on_conflict=cache_key`, {
      method: 'POST',
      signal: AbortSignal.timeout(2500),
      headers: {
        'Content-Type': 'application/json',
        ...buildSupabaseAuthHeaders(),
        Prefer: 'resolution=merge-duplicates'
      },
      body: JSON.stringify({
        id: item.id,
        cache_key: cacheKey,
        source: sourceKind === 'gemini_live' ? 'gemini_live' : 'rule_fallback',
        verified: false,
        hit_count: 1,
        source_url: cleanUrl || null,
        brand: String(item.brand || 'LIVE SPEC').slice(0, 60),
        name: String(item.name || '분석 상품').slice(0, 120),
        category: VALID_CATEGORIES.includes(item.category) ? item.category : '수납·행거',
        verdict: ['PASS', 'WARN', 'NOPE'].includes(item.verdict) ? item.verdict : 'WARN',
        price_tier: String(item.priceTier || '실시간 판독').slice(0, 40),
        chips: Array.isArray(item.chips) ? item.chips.slice(0, 3) : [],
        one_liner: String(item.oneLiner || '').slice(0, 240),
        specs: sanitizeSpecs(item.specs || {}),
        good_line: item.goodLine ? String(item.goodLine).slice(0, 240) : null,
        check_line: item.checkLine ? String(item.checkLine).slice(0, 240) : null,
        tones: Array.isArray(item.tones) ? item.tones : ['white-minimal'],
        alt_name: item.altName ? String(item.altName).slice(0, 120) : null,
        alt_search_keyword: item.altSearchKeyword ? String(item.altSearchKeyword).slice(0, 100) : null,
        last_accessed_at: new Date().toISOString()
      })
    });
    return resp.ok;
  } catch {
    return false;
  }
}

async function analyzeWithGemini({ query, rawUrl, meta, youtubeVideos, imageBase64, mimeType, imageNote, roomProfile }) {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) return { item: null, aiStatus: 'no_key' };

  const ytLines = (youtubeVideos || [])
    .slice(0, 4)
    .map((v, i) => `${i + 1}. [${v.channel}] ${v.title}${v.views ? ` (${v.views})` : ''}`)
    .join('\n');

  const promptText = [
    "너는 자취생·1인가구·생활소비재 스펙 판독 서비스 'NOPE!'의 정밀 분석 엔진이다.",
    '아래 사용자 입력·상품 URL 메타데이터·유튜브 실후기 영상 제목·첨부 이미지를 종합해 토스(Toss)처럼 알기 쉽고 객관적인 JSON 리포트를 작성하라.',
    '배달 지연·개인 취향 외에 구조·소재·소음·세탁·타공·내구성·AS·가격 대비 완성도 팩트만 간결하게 정리하라. 확인되지 않은 가짜 수치나 허위 평점은 지어내지 마라.',
    '',
    `- 검색어: ${query}`,
    `- URL: ${rawUrl}`,
    `- 추출 상품명: ${meta.title || ''}`,
    `- 추출 설명: ${meta.description || ''}`,
    `- 이미지 메모: ${imageNote || ''}`,
    `- 사용자 방 조건: ${JSON.stringify(roomProfile || {})}`,
    ytLines ? `- 확인된 유튜브 후기 영상:\n${ytLines}` : '- 확인된 유튜브 후기 영상: 없음',
    `- category 허용값: ${VALID_CATEGORIES.join(', ')}`,
    `- tones 허용값: ${VALID_TONES.join(', ')}`
  ].join('\n');

  const parts = [{ text: promptText }];
  if (imageBase64 && mimeType) {
    parts.push({
      inlineData: {
        mimeType,
        data: imageBase64
      }
    });
  }

  const schema = {
    type: 'OBJECT',
    properties: {
      brand: { type: 'STRING' },
      name: { type: 'STRING' },
      category: { type: 'STRING', enum: VALID_CATEGORIES },
      verdict: { type: 'STRING', enum: ['PASS', 'WARN', 'NOPE'] },
      priceTier: { type: 'STRING' },
      chips: { type: 'ARRAY', items: { type: 'STRING' } },
      oneLiner: { type: 'STRING' },
      specs: {
        type: 'OBJECT',
        properties: {
          dust: { type: 'INTEGER' },
          deposit: { type: 'INTEGER' },
          trouble: { type: 'INTEGER' }
        },
        required: ['dust', 'deposit', 'trouble']
      },
      goodLine: { type: 'STRING' },
      checkLine: { type: 'STRING' },
      praised: { type: 'STRING' },
      complaint: { type: 'STRING' },
      deepSpecs: {
        type: 'ARRAY',
        items: {
          type: 'OBJECT',
          properties: {
            k: { type: 'STRING' },
            v: { type: 'STRING' }
          },
          required: ['k', 'v']
        }
      },
      tones: { type: 'ARRAY', items: { type: 'STRING' } },
      altName: { type: 'STRING' },
      altSearchKeyword: { type: 'STRING' }
    },
    required: ['brand', 'name', 'category', 'verdict', 'priceTier', 'chips', 'oneLiner', 'specs', 'goodLine', 'checkLine', 'tones', 'altName', 'altSearchKeyword']
  };

  const modelsToTry = [
    { id: 'gemini-3.5-flash-lite', timeoutMs: 6000 },
    { id: 'gemini-3.6-flash', timeoutMs: 7500 },
    { id: 'gemini-3.8-flash', timeoutMs: 7500 }
  ];
  const errReasons = [];

  for (const { id: modelId, timeoutMs } of modelsToTry) {
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent`, {
        method: 'POST',
        signal: AbortSignal.timeout(timeoutMs),
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey
        },
        body: JSON.stringify({
          contents: [{ parts }],
          generationConfig: {
            responseMimeType: 'application/json',
            responseSchema: schema,
            temperature: 0.25
          }
        })
      });
      if (!res.ok) {
        let errCode = `http_${res.status}`;
        try {
          const errJson = await res.json();
          const msg = errJson?.error?.message || '';
          if (msg) errCode = `${errCode}:${msg.slice(0, 60)}`;
        } catch {
          // ignore error body parse failure
        }
        errReasons.push(`${modelId}:${errCode}`);
        continue;
      }
      const payload = await res.json();
      const rawText = payload?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) {
        errReasons.push(`${modelId}:empty_text`);
        continue;
      }
      const parsed = JSON.parse(rawText);
      const specs = sanitizeSpecs(parsed.specs);
      const tones = (parsed.tones || []).filter((t) => VALID_TONES.includes(t));
      const chips = (parsed.chips || []).map((c) => String(c).slice(0, 18)).slice(0, 3);
      const deepSpecs = Array.isArray(parsed.deepSpecs) ? parsed.deepSpecs.slice(0, 5) : [];
      const item = {
        brand: String(parsed.brand || meta.host || 'GEMINI 분석').slice(0, 50),
        name: String(parsed.name || meta.title || query || '실시간 분석 상품').slice(0, 90),
        category: VALID_CATEGORIES.includes(parsed.category) ? parsed.category : inferCategoryServer(`${query} ${meta.title}`),
        verdict: ['PASS', 'WARN', 'NOPE'].includes(parsed.verdict) ? parsed.verdict : 'WARN',
        priceTier: String(parsed.priceTier || '실시간 판독').slice(0, 32),
        chips,
        oneLiner: String(parsed.oneLiner || '').slice(0, 200),
        specs,
        goodLine: String(parsed.goodLine || '').slice(0, 200),
        checkLine: String(parsed.checkLine || '').slice(0, 200),
        checks: [parsed.oneLiner, parsed.checkLine].filter(Boolean),
        deepSpecs,
        tones: tones.length ? tones : ['white-minimal'],
        altName: String(parsed.altName || '').slice(0, 90),
        altSearchKeyword: String(parsed.altSearchKeyword || parsed.name || query).slice(0, 80),
        reviewPulse: {
          market: (youtubeVideos && youtubeVideos.length) ? '유튜브 · 쇼핑몰 교차 요약' : 'AI 스펙·후기 판독',
          ratingSummary: meta.host ? `${meta.host} · AI 스펙 해부` : 'AI 실시간 스펙 해부',
          praised: parsed.praised || parsed.goodLine || '',
          complaint: parsed.complaint || ''
        }
      };
      return { item, aiStatus: `ok:${modelId}` };
    } catch (err) {
      errReasons.push(`${modelId}:${err && err.name ? err.name : 'fetch_error'}`);
    }
  }
  return { item: null, aiStatus: errReasons.join(' | ') || 'unknown_error' };
}

function analyzeViaServerRules({ query, rawUrl, meta, imageNote, hasImage, roomProfile, youtubeVideos }) {
  const combined = [query, meta.title, meta.description, imageNote].filter(Boolean).join(' ').trim();
  const compact = combined.toLowerCase().replace(/\s+/g, '');
  const category = inferCategoryServer(combined);

  const rules = [
    [/허니콤|종이|초저가|저가|1만원대|2만원대/, '내구성·심재 주의', 0, 0, 2, '초기 비용 부담이 적은 입문 사양', '종이심재·얇은 PB 소재는 모니터암 클램프나 무거운 하중에 꺼질 수 있습니다.'],
    [/시트지|필름|pb|mdf/, '습기·까짐 주의', 0, 1, 1, '깔끔한 시트지 마감 외관', 'PVC 시트지는 습기·열기에 모서리가 들뜨기 쉬워 LPM 방수 마감 여부를 확인하세요.'],
    [/원목|고무나무|애쉬|오크|월넛|스텐|304/, '탄탄한 소재', -1, 0, -1, '내구성과 위생성이 검증된 원목·스텐 304 계열', '무게나 가격대가 조금 높지만 오래 쓸수록 만족도가 높습니다.'],
    [/오픈|행거|선반|사다리|메쉬|와이어/, '먼지 노출 관리', 2, 0, 0, '시야가 트여 좁은 방에서도 답답함이 적음', '오픈형 구조라 먼지가 금방 쌓이므로 불투명 정리함이나 커버를 함께 두는 편이 좋습니다.'],
    [/타공|못질|벽선반|벽거울|벽걸이|드레스룸/, '보증금 타공 위험', 0, 3, 0, '벽면을 활용해 바닥 공간을 아끼는 구조', '벽 타공 설치는 전월세 퇴실 시 원상복구 비용 분쟁 위험이 큽니다.'],
    [/무타공|접착|테이프|코맨드|흡착|압축/, '벽지·타일 낙하 체크', 0, 1, 1, '못질 없이 설치 가능한 무타공 방식', '실크벽지 접착 시 뜯김이나 욕실 습기에 따른 낙하 여부를 먼저 확인하세요.'],
    [/부클레|패브릭|러그|샤기|소파|커튼|이불|쿠션|빈백/, '커버 세탁·먼지', 2, 0, 1, '포근한 분위기와 촉감을 주는 패브릭 소재', '겉커버 분리 물세탁 가능 여부와 발수·이지클린 원단인지 꼭 확인하세요.'],
    [/가습기|제습기|청소기|포트|커피|서큘레이터/, '세척·소모품 체크', 1, 0, 1, '생활 편의를 크게 높여주는 소형가전', '내부 수조·필터 완전 분리 세척 가능 여부와 소음(dB)·소모품 가격을 확인하세요.'],
    [/키보드|마우스|웹캠|스피커|모니터/, '스펙·연결 호환', 0, 0, 1, '작업·데스크 환경 효율을 높이는 제품군', '배터리/유무선 지연, 키감·소음, 맥/윈도우 호환과 AS 보증 기간을 확인하세요.']
  ];

  let dust = 2;
  let deposit = 1;
  let trouble = 2;
  const chips = [];
  const goods = [];
  const checks = [];

  for (const [rx, chip, d, dep, trb, good, check] of rules) {
    if (rx.test(compact)) {
      dust = Math.max(1, Math.min(5, dust + d));
      deposit = Math.max(1, Math.min(5, deposit + dep));
      trouble = Math.max(1, Math.min(5, trouble + trb));
      if (!chips.includes(chip)) chips.push(chip);
      goods.push(good);
      checks.push(check);
    }
  }

  const contract = String((roomProfile && roomProfile.contractLabel) || '');
  if ((/월세|원룸|못질/.test(contract)) && /타공|벽|블라인드|선반|거울|시트지/.test(compact)) {
    deposit = Math.min(5, deposit + 1);
    checks.unshift('원상복구 필수 조건에서는 벽지·타일 손상 없는 무타공·압축 방식인지 먼저 확인하세요.');
  }

  const title = meta.title || query || (hasImage ? `첨부 이미지 분석 (${category})` : '입력 상품 분석');
  const brand = meta.host
    ? (meta.host.includes('ohou.se') ? '오늘의집' : (meta.host.includes('coupang') ? '쿠팡' : meta.host))
    : (hasImage ? '사진 분석' : '실시간 판독');
  const verdict = (deposit >= 4 || trouble >= 4) ? 'NOPE' : ((dust <= 2 && deposit <= 1 && trouble <= 1) ? 'PASS' : 'WARN');
  const toneId = roomProfile && VALID_TONES.includes(roomProfile.toneId) ? roomProfile.toneId : 'white-minimal';

  return {
    brand,
    name: title.slice(0, 80),
    category,
    verdict,
    priceTier: rawUrl ? '링크 실시간 판독' : (hasImage ? '이미지 스펙 판독' : '키워드 실시간 판독'),
    chips: chips.length ? chips.slice(0, 3) : ['소재·마감 확인', '최저평점 대조'],
    oneLiner: checks[0] || '아래 확인된 유튜브 실후기와 쇼핑몰 최저평점 리뷰를 함께 대조해 보세요.',
    specs: { dust, deposit, trouble },
    goodLine: goods[0] || `${category} 용도에서 활용하기 좋은 구성`,
    checkLine: checks[1] || checks[0] || '',
    checks: checks.slice(0, 3),
    tones: [toneId],
    altName: `${title.slice(0, 32)} 대체 스펙 찾아보기`,
    altSearchKeyword: title.slice(0, 60),
    isGenericFallback: checks.length === 0,
    reviewPulse: {
      market: (youtubeVideos && youtubeVideos.length) ? '유튜브 실후기 연결됨' : '실시간 스펙 추정',
      ratingSummary: meta.host ? `${meta.host} 메타·유튜브 대조` : '실시간 키워드·후기 대조',
      praised: goods[0] || '',
      complaint: checks[0] || ''
    }
  };
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const rawUrl = String(body.url || '').trim();
    const rawQuery = String(body.query || '').trim();
    const imageBase64 = String(body.imageBase64 || '').trim();
    const mimeType = String(body.mimeType || '').trim();
    const imageNote = String(body.imageNote || '').trim();
    const roomProfile = body.roomProfile && typeof body.roomProfile === 'object' ? body.roomProfile : {};

    let meta = { urlStatus: 'no_url', host: '', title: '', description: '' };
    if (rawUrl) {
      try {
        meta = await fetchUrlMetadata(rawUrl);
      } catch (err) {
        const statusCodeMap = {
          BLOCKED_PRIVATE: 'blocked_private',
          BLOCKED_PROTOCOL: 'malformed_url',
          MALFORMED_URL: 'malformed_url'
        };
        meta = {
          urlStatus: statusCodeMap[err && err.code] || 'fetch_error',
          host: '',
          title: '',
          description: ''
        };
      }
    }

    if (meta.urlStatus === 'blocked_private' || meta.urlStatus === 'malformed_url') {
      res.status(200).json({
        detectedTitle: '',
        descriptionSnippet: '',
        host: '',
        urlStatus: meta.urlStatus,
        youtubeVideos: []
      });
      return;
    }

    const cleanUrl = rawUrl ? normalizeUrlForCache(rawUrl) : '';
    const compactQ = rawQuery.toLowerCase().replace(/\s+/g, '');
    const hasImage = Boolean(imageBase64 && mimeType);
    const cacheKey = cleanUrl
      ? `url:${sha256Hex(cleanUrl).slice(0, 16)}`
      : (compactQ && !hasImage ? `q:${compactQ.slice(0, 64)}` : '');

    const searchSeed = meta.title || (rawUrl ? '' : rawQuery);
    const youtubeVideos = isValidYoutubeSeed(searchSeed) ? await fetchYoutubeReviewVideos(searchSeed) : [];

    // 1) Check Supabase public.products cache first for text/URL queries
    if (cacheKey && !hasImage) {
      const cachedItem = await lookupSupabaseCache(cacheKey);
      if (cachedItem) {
        if (youtubeVideos.length) {
          cachedItem.youtubeVideos = youtubeVideos;
          cachedItem.creatorPick = {
            source: `유튜브 '${youtubeVideos[0].channel}' 외 실후기 ${youtubeVideos.length}건`,
            sponsored: false,
            crossCount: youtubeVideos.length
          };
        }
        res.status(200).json({
          item: cachedItem,
          source: 'supabase_cache',
          engineLabel: '실서버 누적 DB 캐시 불러옴',
          cached: true,
          detectedTitle: cachedItem.name,
          descriptionSnippet: meta.description ? meta.description.slice(0, 180) : '',
          host: meta.host || '',
          urlStatus: meta.urlStatus,
          youtubeVideos
        });
        return;
      }
    }

    // 2) Try Gemini live analysis (if GEMINI_API_KEY is configured), else server rule engine
    const aiRes = await analyzeWithGemini({
      query: rawQuery,
      rawUrl: cleanUrl,
      meta,
      youtubeVideos,
      imageBase64,
      mimeType,
      imageNote,
      roomProfile
    });
    const geminiItem = aiRes ? aiRes.item : null;
    const aiStatus = aiRes ? aiRes.aiStatus : 'skipped';

    const sourceKind = geminiItem ? 'gemini_live' : 'rule_fallback';
    const item = geminiItem || analyzeViaServerRules({
      query: rawQuery,
      rawUrl: cleanUrl,
      meta,
      imageNote,
      hasImage,
      roomProfile,
      youtubeVideos
    });

    item.id = `auto-${sha256Hex(cacheKey || `${rawQuery}:${Date.now()}`).slice(0, 10)}`;
    if (cleanUrl) item.sourceUrl = cleanUrl;
    if (youtubeVideos.length) {
      item.youtubeVideos = youtubeVideos;
      item.creatorPick = {
        source: `유튜브 '${youtubeVideos[0].channel}' 외 실후기 ${youtubeVideos.length}건`,
        sponsored: false,
        crossCount: youtubeVideos.length
      };
    }

    // 3) Save ONLY verified Gemini live analyses into Supabase public.products (never cache generic fallback)
    let cacheSaved = false;
    if (cacheKey && !hasImage && geminiItem) {
      cacheSaved = await saveSupabaseCache(cacheKey, item, sourceKind, cleanUrl);
    }

    const engineLabel = geminiItem
      ? (youtubeVideos.length ? `Gemini AI + 유튜브 ${youtubeVideos.length}건 실시간 판독` : 'Gemini AI 실시간 스펙 판독')
      : (youtubeVideos.length ? `실시간 스펙 · 유튜브 ${youtubeVideos.length}건 연결` : '실시간 후기 · 스펙 요약');

    res.status(200).json({
      item,
      source: sourceKind,
      engineLabel,
      aiStatus,
      cached: false,
      cacheSaved,
      detectedTitle: meta.title || item.name || '',
      descriptionSnippet: meta.description ? meta.description.slice(0, 180) : '',
      host: meta.host || '',
      urlStatus: meta.urlStatus,
      youtubeVideos
    });
  } catch {
    res.status(200).json({
      detectedTitle: '',
      descriptionSnippet: '',
      host: '',
      urlStatus: 'fallback',
      youtubeVideos: []
    });
  }
};
