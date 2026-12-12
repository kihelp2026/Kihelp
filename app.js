/* Compatibility for older phones */
if (!Object.fromEntries) Object.fromEntries = function (it) { var o = {}; (it || []).forEach(function (kv) { o[kv[0]] = kv[1]; }); return o; };
const SUPA_URL = 'https://kpaysjsncmpxskahqbab.supabase.co';
const SUPA_KEY = 'sb_publishable_8pyFTVaVuxsmKMaFJeiW7A_66r2XW6O';
const sb = window.supabase ? window.supabase.createClient(SUPA_URL, SUPA_KEY) : null;

const $ = s => document.querySelector(s);
const ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const I = {
  home: ic('<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>'),
  chat: ic('<path d="M4 5h16v11H9l-5 4z"/>'),
  shop: ic('<path d="M4 8h16l-1 12H5zM8 8V6a4 4 0 0 1 8 0v2"/>'),
  bell: ic('<path d="M6 17v-6a6 6 0 0 1 12 0v6l2 2H4zM10 21h4"/>'),
  user: ic('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-6 15-6 16 0"/>'),
  heart: ic('<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/>'),
  repost: ic('<path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 013-3h15"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 01-3 3H3"/>'),
  tmic: ic('<path d="M12 3a3 3 0 00-3 3v6a3 3 0 006 0V6a3 3 0 00-3-3z"/><path d="M5 11a7 7 0 0014 0"/><path d="M12 18v3"/>'),
  tvid: ic('<circle cx="12" cy="12" r="9"/><rect x="7" y="9.6" width="6.6" height="4.8" rx="1.2"/><path d="M13.6 11.4l2.9-1.7v4.6l-2.9-1.7z"/>'),
  cmt: ic('<path d="M4 5h16v11H9l-5 4z"/>'),
  share: ic('<path d="M14 4l7 7-7 7v-4.2c-5.5 0-8.6 1.4-11 5.2.6-6.2 4-9.9 11-10.8z"/>'),
  plus: ic('<path d="M12 5v14M5 12h14"/>'),
  back: ic('<path d="M15 5l-7 7 7 7"/>'),
  send: ic('<path d="M4 12l16-8-6 16-3-7z"/>'),
  save: ic('<path d="M7 4h10v17l-5-4-5 4z"/>'),
  film: ic('<rect x="4" y="5" width="16" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>'),
  volume: ic('<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6"/>'),
  mute: ic('<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l4 6M21 9l-4 6"/>'),
  search: ic('<circle cx="11" cy="11" r="6"/><path d="M20 20l-4-4"/>'),
  phone: ic('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'),
  cam: ic('<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/>'),
  sliders: ic('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>'),
  x: ic('<path d="M6 6l12 12M18 6L6 18"/>'),
  download: ic('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>'),
  expand: ic('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),
  globe: '<span class="gl" aria-hidden="true">🌍</span>',
  lock: ic('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
  users: ic('<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.5 3-5 6-5s6 1.5 6 5M16 5.5a3 3 0 0 1 0 5M18 15c2 .6 3 2 3 5"/>'),
  heartfill: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-8.5-5.4-8.5-11.5A4.7 4.7 0 0 1 12 6.8a4.7 4.7 0 0 1 8.5 2.7C20.5 15.6 12 21 12 21z"/></svg>',
  clip: ic('<path d="M21 11.5l-8.5 8.5a5 5 0 0 1-7-7L14 4.5a3.5 3.5 0 0 1 5 5L10.5 18a2 2 0 0 1-3-3L15 7.5"/>'),
  mic: ic('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
  trash: ic('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'),
  more: ic('<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>')
};
const OPT = { fixed: 'Fixed price', negotiable: 'Negotiable', auction: 'Auction', bulk: 'Bulk discount' };
const CATS = ['All', 'Fashion', 'Phones', 'Home', 'Food', 'Electronics', 'Other'];
const CURS = ['ETB', 'USD', 'EUR', 'GBP', 'KES', 'NGN', 'ZAR', 'AED', 'INR', 'CNY'];
const fmt = (n, c) => { const cur = c || 'ETB', base = Number(n).toLocaleString('en-US') + ' ' + (cur === 'ETB' ? 'Birr' : cur), x = fxConv(n, cur); return x == null ? base : base + ' (≈ ' + x + ')'; };
function fxConv(n, cur) {
  const d = S.dcur; if (!d || d === cur || !S.fx || !S.fx[cur] || !S.fx[d]) return null;
  const v = Number(n) / S.fx[cur] * S.fx[d]; if (!isFinite(v)) return null;
  return v.toLocaleString('en-US', { maximumFractionDigits: v < 10 ? 2 : 0 }) + ' ' + d;
}
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const hue = s => { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];
const fmtDate = d => { d = new Date(d); if (isNaN(d)) return ''; const old = Math.abs(Date.now() - d.getTime()) > 365 * 864e5; return MON[d.getMonth()] + ' ' + String(d.getDate()).padStart(2, '0') + (old ? ', ' + d.getFullYear() : ''); };
const ago = iso => { const m = Math.floor((Date.now() - new Date(iso)) / 60000); if (m < 1) return 'now'; if (m < 60) return m + 'm'; const h = Math.floor(m / 60); if (h < 24) return h + 'h'; return fmtDate(iso); };

const safeUrl = u => (typeof u === 'string' && u.startsWith(SUPA_URL + '/storage/')) ? u : null;

const S = {
  tab: 'home', cat: 'All', opt: 'all', q: '', open: new Set(),
  mode: 'system', accent: 'auto', saver: false, lang: 'en', loaded: new Set(),
  user: null, profile: null, pf: {}, posts: [], products: [], saved: new Set(), threads: [], notes: [],
  me: { posts: 0, following: 0, followers: 0, videos: 0 }, videos: [], myVideos: [], muted: true, viewed: new Set(), focusVideo: null, savedPosts: new Set(), prof: null, profPosts: [], savedList: [], myPosts: [], reqs: [], postVis: 'public', allowDl: false, drafts: [], viewer: null, onePost: [], focusPost: null, share: null, following: new Set(), fl: null, reply: null, editM: null, editC: null, replyC: null, rec: null, sig: {}, stories: { mine: null, others: [] }, sv: null, sc: null, g: null, myGroups: null, gpoll: null, gtab: 'mine', gq: '', greqs: [], evs: [], evf: 'all', evEdit: null, gdraftPriv: 'public', wallet: null, gifts: null, giftSel: null, giftQty: 1, giftTo: null, rate: 1, pc: { phone: null, allow_phone_search: false, allow_email_search: false }, ready: {}, authMode: 'login', openThread: null, sellOpt: 'fixed'
};
const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
try { Object.assign(S, JSON.parse(store.get('kihelp.settings') || '{}')); } catch (e) {}
if (S.mode !== 'light' && S.mode !== 'dark') S.mode = (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
S.xp = new Set(); S.ovStack = []; S.suggest = null; S.navBack = false;
const saveSettings = () => store.set('kihelp.settings', JSON.stringify({ mode: S.mode, accent: S.accent, saver: S.saver, lang: S.lang, tlang: S.tlang, defVis: S.defVis, defComments: S.defComments, defRx: S.defRx, dcur: S.dcur }));
S.txon = new Set(); S.txout = {}; S.txsrc = {};

const LANGS = {
  en: { name: 'English', home: 'Home', chat: 'Chat', videos: 'Videos', video: 'Video', market: 'Market', alerts: 'Alerts', profile: 'Profile', social: 'Social', chats: 'Chats', marketplace: 'Marketplace', post: 'Post', mind: "What's on your mind?", sell: 'Sell', settings: 'Settings', appearance: 'Appearance', mode: 'Mode', system: 'System', light: 'Light', dark: 'Dark', accent: 'Accent color', auto: 'Auto', data: 'Data and storage', saver: 'Data saver', saverDesc: 'Photos and videos load only when you tap them', storage: 'Storage used', clear: 'Clear cache', cleared: 'Cache cleared', language: 'Language', search: 'Search items', mine: 'Your listings', account: 'Account', logout: 'Log out' },
  am: { name: 'አማርኛ', home: 'መነሻ', chat: 'ውይይት', videos: 'ቪዲዮዎች', video: 'ቪዲዮ', market: 'ገበያ', alerts: 'ማሳወቂያ', profile: 'መገለጫ', social: 'ማኅበራዊ', chats: 'ውይይቶች', marketplace: 'ገበያ', post: 'ለጥፍ', mind: 'ምን እያሰቡ ነው?', sell: 'ሽጥ', settings: 'ቅንብሮች', appearance: 'ገጽታ', mode: 'ሁነታ', system: 'የስልክ ቅንብር', light: 'ብሩህ', dark: 'ጨለማ', accent: 'ቀለም', auto: 'ራስ-ሰር', data: 'ዳታ እና ማከማቻ', saver: 'ዳታ ቆጣቢ', saverDesc: 'ፎቶና ቪዲዮ የሚጫነው ሲነኩት ብቻ ነው', storage: 'ጥቅም ላይ የዋለ ማከማቻ', clear: 'ካሽ አጽዳ', cleared: 'ካሽ ጸድቷል', language: 'ቋንቋ', search: 'ዕቃዎችን ፈልግ', mine: 'የእርስዎ ዕቃዎች', account: 'መለያ', logout: 'ውጣ' },
  ar: { name: 'العربية', home: 'الرئيسية', chat: 'الدردشة', videos: 'الفيديوهات', video: 'فيديو', market: 'السوق', alerts: 'الإشعارات', profile: 'حسابي', social: 'اجتماعي', chats: 'المحادثات', marketplace: 'السوق', post: 'نشر', mind: 'ما الذي يدور في بالك؟', sell: 'بيع', settings: 'الإعدادات', appearance: 'المظهر', mode: 'الوضع', system: 'النظام', light: 'فاتح', dark: 'داكن', accent: 'لون التمييز', auto: 'تلقائي', data: 'البيانات والتخزين', saver: 'توفير البيانات', saverDesc: 'تُحمَّل الصور والفيديوهات عند الضغط عليها فقط', storage: 'التخزين المستخدم', clear: 'مسح الذاكرة المؤقتة', cleared: 'تم مسح الذاكرة المؤقتة', language: 'اللغة', search: 'ابحث عن منتجات', mine: 'منتجاتك', account: 'الحساب', logout: 'تسجيل الخروج' },
  fr: { name: 'Français', home: 'Accueil', chat: 'Discussions', videos: 'Vidéos', video: 'Vidéo', market: 'Marché', alerts: 'Alertes', profile: 'Profil', social: 'Social', chats: 'Discussions', marketplace: 'Marché', post: 'Publier', mind: 'Quoi de neuf ?', sell: 'Vendre', settings: 'Réglages', appearance: 'Apparence', mode: 'Mode', system: 'Système', light: 'Clair', dark: 'Sombre', accent: "Couleur d'accent", auto: 'Auto', data: 'Données et stockage', saver: 'Économiseur de données', saverDesc: 'Les photos et vidéos ne se chargent que si vous les touchez', storage: 'Stockage utilisé', clear: 'Vider le cache', cleared: 'Cache vidé', language: 'Langue', search: 'Rechercher des articles', mine: 'Vos annonces', account: 'Compte', logout: 'Se déconnecter' },
  es: { name: 'Español', home: 'Inicio', chat: 'Chat', videos: 'Videos', video: 'Video', market: 'Mercado', alerts: 'Avisos', profile: 'Perfil', social: 'Social', chats: 'Chats', marketplace: 'Mercado', post: 'Publicar', mind: '¿Qué estás pensando?', sell: 'Vender', settings: 'Ajustes', appearance: 'Apariencia', mode: 'Modo', system: 'Sistema', light: 'Claro', dark: 'Oscuro', accent: 'Color de acento', auto: 'Auto', data: 'Datos y almacenamiento', saver: 'Ahorro de datos', saverDesc: 'Las fotos y los videos se cargan solo al tocarlos', storage: 'Almacenamiento usado', clear: 'Borrar caché', cleared: 'Caché borrada', language: 'Idioma', search: 'Buscar artículos', mine: 'Tus artículos', account: 'Cuenta', logout: 'Cerrar sesión' },
  sw: { name: 'Kiswahili', home: 'Mwanzo', chat: 'Gumzo', videos: 'Video', video: 'Video', market: 'Soko', alerts: 'Arifa', profile: 'Wasifu', social: 'Jamii', chats: 'Mazungumzo', marketplace: 'Soko', post: 'Chapisha', mind: 'Unafikiria nini?', sell: 'Uza', settings: 'Mipangilio', appearance: 'Mwonekano', mode: 'Hali', system: 'Mfumo', light: 'Mwanga', dark: 'Giza', accent: 'Rangi kuu', auto: 'Otomatiki', data: 'Data na hifadhi', saver: 'Kiokoa data', saverDesc: 'Picha na video hupakiwa unapozigusa tu', storage: 'Hifadhi inayotumika', clear: 'Futa kache', cleared: 'Kache imefutwa', language: 'Lugha', search: 'Tafuta bidhaa', mine: 'Bidhaa zako', account: 'Akaunti', logout: 'Toka' }
};

const tr = k => (LANGS[S.lang] && LANGS[S.lang][k]) || LANGS.en[k] || k;

const nameOf = id => (S.pf[id] && (S.pf[id].display_name || S.pf[id].username)) || 'Member';
const av = (name, seed, size, url) => url
  ? `<img class="av" src="${esc(url)}" alt="" style="${size ? `width:${size}px;height:${size}px` : ''}">`
  : `<span class="av" style="--h:${hue(seed == null ? name : seed)};${size ? `width:${size}px;height:${size}px` : ''}">${esc((name || '?').trim().charAt(0).toUpperCase())}</span>`;
const avOf = (id, size) => av(nameOf(id), id, size, safeUrl(S.pf[id] && S.pf[id].avatar_url));
const media = (m, cls) => m ? (m.type === 'video' ? `<video class="m ${cls}" src="${esc(m.url)}" controls playsinline preload="${S.saver ? 'none' : 'metadata'}"></video>` : `<img class="m ${cls}" src="${esc(m.url)}" alt="">`) : '';
const smedia = (m, cls, key) => (S.saver && !S.loaded.has(key))
  ? `<button class="ph ${cls} saverph" style="--h:200" data-a="load" data-id="${key}">${m.type === 'video' ? 'Tap to load video' : 'Tap to load photo'}<br><small>Data saver is on</small></button>`
  : media(m, cls);

/* ---------- data ---------- */
async function loadProfiles(ids) {
  ids = [...new Set(ids)].filter(i => i && !S.pf[i]);
  if (!ids.length) return;
  const { data } = await sb.from('profiles').select('id,display_name,username,country,bio,avatar_url,banner_url,links,is_locked,shop_policy,shop_location,verified').in('id', ids);
  (data || []).forEach(p => S.pf[p.id] = p);
}
const RX = { love: '❤️', like: '👍', haha: '😂', wow: '😮', sad: '😢', angry: '😡' };
const RXLIST = ['❤️', '👍', '🔥', '😂', '😮', '😢', '😡', '🙏', '👏', '🎉', '🤔', '💯', '😍', '🤩', '👎', '💔', '🥰', '😎', '🤣', '😭'];
const RXLEG = { love: '❤️', like: '👍', haha: '😂', wow: '😮', sad: '😢', angry: '😡' };
function rxOf(list) {
  const rxs = {}; let mine = null;
  list.forEach(l => { const e = RXLEG[l.reaction] || l.reaction || '❤️'; rxs[e] = (rxs[e] || 0) + 1; if (l.user_id === S.user.id) mine = e; });
  return { rxs, react: mine, liked: !!mine, likes: list.length };
}
const POSTCOLS = 'id,user_id,content,created_at,media_url,media_type,visibility,pinned_at,allow_download,edited_at,allowed_reactions,comments_enabled,repost_of,product_id,is_paid_promo,place,repost_video_id,comment_audience';
async function hydratePosts(posts) {
  const ids = posts.map(p => p.id);
  let likes = [], cms = [], pm = [];
  if (ids.length) {
    const [l, c, m] = await Promise.all([
      sb.from('post_likes').select('post_id,user_id,reaction').in('post_id', ids),
      sb.from('comments').select('id,post_id,user_id,content,created_at,parent_id,edited_at,media_url,media_type,pinned_at').in('post_id', ids).order('created_at', { ascending: true }),
      sb.from('post_media').select('post_id,url,type,position').in('post_id', ids).order('position', { ascending: true })
    ]);
    likes = l.data || []; cms = c.data || []; pm = m.data || [];
  }
  await loadProfiles([...posts.map(p => p.user_id), ...cms.map(c => c.user_id)]);
  const mediaOf = (p, rows) => {
    let media = (rows || []).filter(x => x.post_id === p.id && safeUrl(x.url)).map(x => ({ type: x.type === 'video' ? 'video' : x.type === 'audio' ? 'audio' : 'image', url: x.url }));
    if (!media.length && safeUrl(p.media_url)) media = [{ type: p.media_type === 'video' ? 'video' : p.media_type === 'audio' ? 'audio' : 'image', url: p.media_url }];
    return media;
  };
  const out = posts.map(p => ({
    id: p.id, uid: p.user_id, ts: p.created_at, t: ago(p.created_at), text: p.content, media: mediaOf(p, pm),
    adl: !!p.allow_download, dl: !!p.allow_download || p.user_id === S.user.id, ed: !!p.edited_at,
    allowed: p.allowed_reactions || null, cmOn: p.comments_enabled !== false, repostOf: p.repost_of || null, repostVid: p.repost_video_id || null, productId: p.product_id || null, promo: !!p.is_paid_promo, place: p.place || null,
    vis: p.visibility || 'public', pin: !!p.pinned_at,
    ...rxOf(likes.filter(l => l.post_id === p.id)),
    cm: cms.filter(c => c.post_id === p.id).map(c => ({ id: c.id, uid: c.user_id, w: nameOf(c.user_id), t: c.content, pid: c.parent_id, ed: !!c.edited_at, at: c.created_at, mu: c.media_url, mt: c.media_type, pin: !!c.pinned_at }))
  }));
  const rids = [...new Set(posts.map(p => p.repost_of).filter(Boolean))];
  if (rids.length) {
    try {
      const { data: od } = await sb.from('posts').select(POSTCOLS).in('id', rids);
      const { data: om2 } = await sb.from('post_media').select('post_id,url,type,position').in('post_id', rids).order('position', { ascending: true });
      await loadProfiles((od || []).map(o => o.user_id));
      const map = {}; (od || []).forEach(o => { map[o.id] = { id: o.id, uid: o.user_id, text: o.content, at: o.created_at, media: mediaOf(o, om2) }; });
      out.forEach(p => { if (p.repostOf) p.orig = map[p.repostOf] || null; });
    } catch (e) {}
  }
  try {
    const { data: tg } = await sb.from('post_tags').select('id,post_id,tagged_id,media_index,x,y,status').in('post_id', ids);
    await loadProfiles((tg || []).map(t => t.tagged_id)); out.forEach(p => { p.tags = (tg || []).filter(t => t.post_id === p.id && t.status === 'approved'); });
  } catch (e) {}
  try { const { data: cb } = await sb.from('post_collaborators').select('post_id,user_id,status').in('post_id', ids); await loadProfiles((cb || []).map(c => c.user_id)); out.forEach(p => { p.collabs = (cb || []).filter(c => c.post_id === p.id && c.status === 'accepted').map(c => c.user_id); }); } catch (e) {}
  try {
    const cids = []; out.forEach(p => p.cm.forEach(c => cids.push(c.id)));
    if (cids.length) {
      const { data: cl } = await sb.from('comment_likes').select('comment_id,user_id,emoji').in('comment_id', cids); const by = {};
      (cl || []).forEach(l => { (by[l.comment_id] = by[l.comment_id] || []).push(l); });
      out.forEach(p => p.cm.forEach(c => { const a = by[c.id] || [], rx = {}; a.forEach(l => { rx[l.emoji || '❤️'] = (rx[l.emoji || '❤️'] || 0) + 1; }); const me = a.find(l => l.user_id === S.user.id); c.rx = rx; c.my = me ? (me.emoji || '❤️') : null; c.likes = a.length; c.liked = !!me; c.lbc = a.some(l => l.user_id === p.uid); c.crep = p.cm.some(x => x.pid === c.id && x.uid === p.uid); }));
    }
  } catch (e) {}
  const vids = [...new Set(posts.map(p => p.repost_video_id).filter(Boolean))];
  if (vids.length) {
    try {
      const { data: vd } = await sb.from('videos').select('id,user_id,video_url,caption,created_at').in('id', vids); await loadProfiles((vd || []).map(x => x.user_id)); const vm = {};
      (vd || []).forEach(x => { vm[x.id] = { id: x.id, uid: x.user_id, url: x.video_url, cap: x.caption, at: x.created_at }; });
      out.forEach(p => { if (p.repostVid) p.origV = vm[p.repostVid] || null; });
    } catch (e) {}
  }
  const pids = [...new Set(out.map(p => p.productId).filter(Boolean))];
  if (pids.length) {
    try {
      const { data: pd } = await sb.from('products').select('*').in('id', pids).eq('status', 'active'); const m = {};
      await loadProfiles((pd || []).map(x => x.seller_id)); (pd || []).forEach(x => { m[x.id] = mapProd(x); });
      out.forEach(p => { if (p.productId && m[p.productId]) { p.prod = m[p.productId]; if (!S.products.find(x => x.id === p.prod.id)) S.products.push(p.prod); } });
    } catch (e) {}
  }
  return out.filter(p => !p.repostVid);
}
async function loadFeed() {
  let q = sb.from('posts').select(POSTCOLS).order('created_at', { ascending: false }).limit(40);
  if (S.feedMode === 'following') q = q.in('user_id', [...S.following, S.user.id]);
  const { data, error } = await q;
  if (error) throw error;
  S.posts = await hydratePosts(data); S.ready.home = 1;
}
async function loadSavedIds() {
  const { data } = await sb.from('saved_posts').select('post_id').eq('user_id', S.user.id);
  S.savedPosts = new Set((data || []).map(x => x.post_id));
}
async function loadFollowing() {
  const { data } = await sb.from('follows').select('following_id').eq('follower_id', S.user.id).limit(2000);
  S.following = new Set((data || []).map(x => x.following_id));
  if (S.ready.home || S.ready.me) repaint();
}
async function loadProducts() {
  const { data, error } = await sb.from('products').select('*').eq('status', 'active').order('created_at', { ascending: false }).limit(60);
  if (error) throw error;
  const sv = await sb.from('saved_items').select('product_id').eq('user_id', S.user.id);
  await loadProfiles(data.map(p => p.seller_id));
  S.products = data.map(p => ({
    id: p.id, title: p.title, price: p.price, cur: p.currency, opt: p.price_type, cat: p.category,
    sid: p.seller_id, who: nameOf(p.seller_id), desc: p.description || '', h: hue(p.id + p.title),
    media: safeUrl(p.image_url) ? { type: 'image', url: p.image_url } : null,
    at: p.created_at, disc: p.discount_pct || 0, discUntil: p.discount_until, boosted: p.boosted_until, lat: p.lat, lng: p.lng, place: p.place_name, kind: p.listing_kind || 'sale', rentDay: p.rent_price_day, deposit: p.rent_deposit, cond: p.condition, brand: p.brand, model: p.model, origin: p.origin_country, modes: p.sale_modes || ['retail'],
    pmin: p.min_price, pmax: p.max_price, moq: p.moq || 1, stock: p.stock, tiers: Array.isArray(p.price_tiers) ? p.price_tiers : [],
    sample: p.sample_price, prep: p.prep_days, attrs: p.item_attributes || {}
  }));
  S.saved = new Set((sv.data || []).map(x => x.product_id));
  S.ready.market = 1;
}
const MSGCOLS = 'id,sender_id,receiver_id,body,created_at,reply_to,forwarded,edited_at,deleted_at,media_path,media_type,media_name,media_size,read_at';
const mapMsg = (m, me) => ({ id: m.id, me: m.sender_id === me, t: m.deleted_at ? '' : m.body, at: m.created_at, reply: m.reply_to, fwd: !!m.forwarded, ed: !!m.edited_at, del: !!m.deleted_at, read: !!m.read_at, media: m.media_path ? { path: m.media_path, type: m.media_type, name: m.media_name, size: m.media_size } : null });
const msgPreview = x => x.del ? 'Message deleted' : x.media ? ({ image: '📷 Photo', audio: '🎤 Voice message', video: '🎥 Video', file: '📎 ' + (x.media.name || 'File') }[x.media.type] || '📎 File') : SHARE_RE.test(x.t || '') ? shareLabel(SHARE_RE.exec(x.t)[1]) : (x.t || '');
const hm = at => { try { return new Date(at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; } };
const fsize = n => n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB';
const curThread = () => S.threads.find(x => x.id === S.openThread);
const msgById = id => { const t = curThread(); return t && t.msgs.find(x => String(x.id) === String(id)); };
async function loadThreads() {
  const me = S.user.id;
  const { data, error } = await sb.from('messages').select(MSGCOLS).or(`sender_id.eq.${me},receiver_id.eq.${me}`).order('created_at', { ascending: true }).limit(500);
  if (error) throw error;
  const map = new Map();
  data.forEach(m => {
    const other = m.sender_id === me ? m.receiver_id : m.sender_id;
    if (!map.has(other)) map.set(other, { id: other, msgs: [], last: 0 });
    const t = map.get(other); t.msgs.push(mapMsg(m, me)); t.last = new Date(m.created_at).getTime();
  });
  await loadProfiles([...map.keys()]);
  S.threads = [...map.values()].sort((a, b) => b.last - a.last);
  S.ready.chat = 1;
}
async function loadAlerts() {
  const me = S.user.id;
  try {
    const ag = await sb.from('group_members').select('group_id').eq('user_id', me).eq('status', 'active').in('role', ['owner', 'admin']);
    const gids = (ag.data || []).map(x => x.group_id); S.greqs = [];
    if (gids.length) {
      const pr = await sb.from('group_members').select('group_id,user_id').in('group_id', gids).eq('status', 'pending').limit(50);
      const gr = await sb.from('groups').select('id,name').in('id', gids), gm = Object.fromEntries((gr.data || []).map(g => [g.id, g.name]));
      S.greqs = (pr.data || []).map(x => ({ gid: x.group_id, uid: x.user_id, gname: gm[x.group_id] || 'a group' }));
      await loadProfiles(S.greqs.map(x => x.uid));
    }
  } catch (e) { S.greqs = []; }
  const rq = await sb.from('friendships').select('requester_id').eq('addressee_id', me).eq('status', 'pending').order('created_at', { ascending: false }).limit(30);
  S.reqs = (rq.data || []).map(x => x.requester_id); await loadProfiles(S.reqs);
  const { data: mine } = await sb.from('posts').select('id').eq('user_id', me).limit(100);
  const ids = (mine || []).map(p => p.id);
  let items = [];
  if (ids.length) {
    const [l, c] = await Promise.all([
      sb.from('post_likes').select('post_id,user_id,created_at').in('post_id', ids).neq('user_id', me).order('created_at', { ascending: false }).limit(30),
      sb.from('comments').select('post_id,user_id,content,created_at').in('post_id', ids).neq('user_id', me).order('created_at', { ascending: false }).limit(30)
    ]);
    const L = l.data || [], C = c.data || [];
    await loadProfiles([...L.map(x => x.user_id), ...C.map(x => x.user_id)]);
    items = [
      ...L.map(x => ({ uid: x.user_id, text: nameOf(x.user_id) + ' liked your post', at: x.created_at })),
      ...C.map(x => ({ uid: x.user_id, text: nameOf(x.user_id) + ' commented: ' + x.content.slice(0, 80), at: x.created_at }))
    ];
  }
  const mn = await sb.from('mentions').select('author_id,post_id,created_at').eq('mentioned_id', me).order('created_at', { ascending: false }).limit(30);
  const MN = mn.data || []; await loadProfiles(MN.map(x => x.author_id));
  items = items.concat(MN.map(x => ({ uid: x.author_id, text: nameOf(x.author_id) + ' mentioned you', at: x.created_at, pid: x.post_id })));
  try {
    if (!S.gifts) { const gc = await sb.from('gift_catalog').select('id,name,emoji,price').eq('active', true).order('sort'); S.gifts = gc.data || []; }
    const gt = await sb.from('gift_transactions').select('sender_id,gift_id,qty,created_at').eq('receiver_id', me).order('created_at', { ascending: false }).limit(20);
    const GT = gt.data || []; await loadProfiles(GT.map(x => x.sender_id));
    items = items.concat(GT.map(x => { const g = S.gifts.find(y => y.id === x.gift_id) || { emoji: '🎁', name: 'a gift' }; return { uid: x.sender_id, text: nameOf(x.sender_id) + ' sent you ' + g.emoji + ' ' + g.name + ' x' + x.qty, at: x.created_at }; }));
  } catch (e) {}
  items.sort((a, b) => new Date(b.at) - new Date(a.at));
  S.notes = items.slice(0, 30); S.ready.alerts = 1;
}
async function loadMe() {
  const me = S.user.id;
  const [a, b, c, d, vs] = await Promise.all([
    sb.from('posts').select('id', { count: 'exact', head: true }).eq('user_id', me),
    sb.from('follows').select('following_id', { count: 'exact', head: true }).eq('follower_id', me),
    sb.from('follows').select('follower_id', { count: 'exact', head: true }).eq('following_id', me),
    sb.from('videos').select('id', { count: 'exact', head: true }).eq('user_id', me),
    sb.from('videos').select('id,video_url,views').eq('user_id', me).order('created_at', { ascending: false }).limit(30)
  ]);
  S.me = { posts: a.count || 0, following: b.count || 0, followers: c.count || 0, videos: d.count || 0 };
  S.myVideos = (vs.data || []).filter(v => safeUrl(v.video_url));
  const pin = await sb.from('posts').select(POSTCOLS).eq('user_id', me).not('pinned_at', 'is', null).order('pinned_at', { ascending: false });
  const rec = await sb.from('posts').select(POSTCOLS).eq('user_id', me).is('pinned_at', null).order('created_at', { ascending: false }).limit(20);
  { const base = await hydratePosts([...(pin.data || []), ...(rec.data || [])]); S.myPosts = mergeCollab(base, await collabPosts(S.user.id)); }
  await loadProducts(); S.ready.me = 1;
}
async function loadVideos() {
  const cols = 'id,user_id,video_url,caption,views,created_at,allow_download';
  let vq = sb.from('videos').select(cols).order('created_at', { ascending: false }).limit(30);
  if (S.vmode === 'following') vq = vq.in('user_id', S.following.size ? [...S.following] : ['00000000-0000-0000-0000-000000000000']);
  const { data: vs, error } = await vq;
  if (error) throw error;
  let list = vs;
  if (S.focusVideo && !list.some(v => v.id === S.focusVideo)) {
    const { data: one } = await sb.from('videos').select(cols).eq('id', S.focusVideo).maybeSingle();
    if (one) list = [one, ...list];
  }
  let repMap = {};
  if (S.vmode !== 'following') {
    try {
      const { data: rp } = await sb.from('posts').select('user_id,repost_video_id,created_at').not('repost_video_id', 'is', null).is('deleted_at', null).order('created_at', { ascending: false }).limit(20);
      (rp || []).filter(r => r.user_id !== S.user.id).forEach(r => { if (!repMap[r.repost_video_id]) repMap[r.repost_video_id] = r.user_id; });
      const have = new Set(list.map(v => v.id)), miss = Object.keys(repMap).filter(id => !have.has(id));
      if (miss.length) { const { data: mv } = await sb.from('videos').select(cols).in('id', miss); list = [...(mv || []), ...list]; }
      list = list.filter(v => repMap[v.id]).concat(list.filter(v => !repMap[v.id]));
      await loadProfiles(Object.values(repMap));
    } catch (e) {}
  }
  const ids = list.map(v => v.id); let likes = [], cms = [];
  if (ids.length) {
    const [l, c] = await Promise.all([
      sb.from('video_likes').select('video_id,user_id').in('video_id', ids),
      sb.from('video_comments').select('video_id').in('video_id', ids)
    ]);
    likes = l.data || []; cms = c.data || [];
  }
  await loadProfiles(list.map(v => v.user_id));
  S.videos = list.filter(v => safeUrl(v.video_url)).map(v => ({
    id: v.id, uid: v.user_id, url: v.video_url, at: v.created_at, cap: v.caption, views: Number(v.views) || 0,
    likes: likes.filter(x => x.video_id === v.id).length,
    liked: likes.some(x => x.video_id === v.id && x.user_id === S.user.id),
    cc: cms.filter(x => x.video_id === v.id).length,
    dl: !!v.allow_download || v.user_id === S.user.id, repBy: repMap[v.id] || null
  }));
  S.ready.video = 1;
}
async function refresh() {
  const t = S.tab;
  try {
    if (t === 'home') { await loadFeed(); loadLive().then(afterBg).catch(() => {}); loadSuggest().then(afterBg).catch(() => {}); loadStories().then(afterBg).catch(() => {}); if (!S.ready.video) loadVideos().then(afterBg).catch(() => {}); }
    else if (t === 'market') await loadProducts();
    else if (t === 'chat') await loadThreads();
    else if (t === 'alerts') await loadAlerts();
    else if (t === 'video') await loadVideos();
    else if (t === 'me') await loadMe();
  } catch (e) { S.ready[t] = 'err'; toast('Could not load. Check your internet.'); }
  if (S.tab === t && !$('#over').innerHTML) render(true);
  if (S.restoreScroll && S.tab === t && t !== 'video') { const y = S.restoreScroll; S.restoreScroll = 0; setTimeout(() => { const m = $('#main'); if (m) m.scrollTop = y; }, 80); }
}

/* ---------- auth ---------- */
function showAuth(msg, ok) {
  const m = S.authMode, up = m === 'signup';
  $('#auth').innerHTML = `<div class="authbrand"><img class="logo" src="logo-320.png" width="120" height="120" alt="kihelp logo" onerror="this.style.display='none'"><div class="mark">kihelp</div></div>
    <p class="ls" style="margin:6px 0 20px">Connect, share and trade. All in one app.</p>
    <div class="seg" style="margin-bottom:14px"><button class="${!up ? 'on' : ''}" data-a="amode" data-id="login">Log in</button><button class="${up ? 'on' : ''}" data-a="amode" data-id="signup">Sign up</button></div>
    <form id="af" novalidate>
      ${up ? `<div class="fld"><label for="an">Your name</label><input id="an" autocomplete="name" maxlength="50" placeholder="e.g. Abeneazer"></div>
      <div class="fld"><label for="ac">Country (optional)</label><input id="ac" maxlength="50" placeholder="e.g. Ethiopia"></div>` : ''}
      <div class="fld"><label for="ae">Email</label><input id="ae" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" value="${esc(S.addHint || '')}"></div>
      <div class="fld"><label for="ap">Password</label><input id="ap" type="password" autocomplete="${up ? 'new-password' : 'current-password'}" placeholder="At least 8 characters"></div>
      <div class="err ${ok ? 'okmsg' : ''}" id="aerr" role="alert">${esc(msg || '')}</div>
      <button class="btn" id="abtn" type="submit">${up ? 'Create account' : 'Log in'}</button>
    </form>
    ${S.user ? '<button class="btn alt" style="margin-top:12px" data-a="authcancel">Cancel</button>' : ''}
    <p class="ls" style="margin-top:16px;text-align:center">${up ? 'By creating an account you agree to our ' : 'Read our '}<button class="lk2" data-a="legal" data-id="terms">Terms</button>, <button class="lk2" data-a="legal" data-id="privacy">Privacy Policy</button> and <button class="lk2" data-a="legal" data-id="rules">Community rules</button>.</p>`;
  $('#auth').style.display = 'flex';
}
const hideAuth = () => { S.addHint = ''; $('#auth').style.display = 'none'; $('#auth').innerHTML = ''; };
async function doAuth() {
  if (!sb) return showAuth('Could not load the sign-in service. Check your internet.');
  const email = $('#ae').value.trim(), password = $('#ap').value, up = S.authMode === 'signup';
  const err = m => { $('#aerr').className = 'err'; $('#aerr').textContent = m; };
  if (!/^\S+@\S+\.\S+$/.test(email)) return err('Enter a valid email.');
  if (password.length < 8) return err('Password must be at least 8 characters.');
  const btn = $('#abtn'); btn.disabled = true; btn.textContent = '...';
  try {
    if (up) {
      const display_name = ($('#an').value.trim() || email.split('@')[0]).slice(0, 50), country = $('#ac').value.trim().slice(0, 50) || null;
      const { data, error } = await sb.auth.signUp({ email, password, options: { data: { display_name, country } } });
      if (error) throw error;
      if (data.session) return enter(data.user);
      S.authMode = 'login'; return showAuth('Account created. Check your email to confirm it, then log in.', true);
    }
    const { data, error } = await sb.auth.signInWithPassword({ email, password });
    if (error) throw error;
    await enter(data.user);
  } catch (e) {
    btn.disabled = false; btn.textContent = up ? 'Create account' : 'Log in';
    err(/confirm/i.test(e.message) ? 'Please confirm your email first, then log in.' : (e.message || 'Something went wrong.'));
  }
}
async function ensureProfile(user) {
  const { data } = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle();
  if (data) { S.profile = data; S.pf[user.id] = data; return; }
  const md = user.user_metadata || {};
  const row = { id: user.id, display_name: (md.display_name || (user.email || 'member').split('@')[0]).slice(0, 50), country: md.country || null };
  const { data: ins } = await sb.from('profiles').insert(row).select().single();
  S.profile = ins || row; S.pf[user.id] = S.profile;
}
async function enter(user) {
  S.user = user; S.ready = {}; S.wallet = null;
  try { await ensureProfile(user); } catch (e) { S.profile = { id: user.id, display_name: (user.email || 'Member').split('@')[0] }; S.pf[user.id] = S.profile; }
  loadPrivate().catch(() => {});
  sb.auth.getSession().then(r => { if (r.data && r.data.session) saveAccount(r.data.session); }).catch(() => {});
  loadSavedIds().catch(() => {});
  loadFollowing().catch(() => {});
  computePushOffer(); loadPrefs().catch(() => {}); subscribeCalls(); checkRinging().catch(() => {});
  clearInterval(S.liveT); S.liveT = setInterval(() => { if (S.user && S.tab === 'home' && !$('#over').innerHTML && !S.live && document.visibilityState === 'visible') loadLive().then(afterBg).catch(() => {}); }, 30000);
  if (!store.get('kihelp.tipReact')) { store.set('kihelp.tipReact', '1'); setTimeout(() => toast('Tip: press and hold the heart to pick a reaction'), 3000); }
  hideAuth(); S.tab = S.focusVideo ? 'video' : (S.restoreTab || 'home'); S.restoreTab = null;
  loadFx(); loadSocial(); checkPendingTopup(); setTimeout(checkDeletion, 900); try { sb.rpc('publish_my_due_drafts').then(() => {}, () => {}); } catch (e) {} render(); refresh();
  if (S.focusPost) { const pid = S.focusPost; S.focusPost = null; openPost(pid); }
  if (S.pendingRoute) { const h = S.pendingRoute; S.pendingRoute = null; setTimeout(() => routeHash(h), 400); }
  if (S.focusGroup) { const gid = S.focusGroup; S.focusGroup = null; openGroup(gid); }
}
function clearUserState() {
  try { localStorage.removeItem('kihelp.view'); } catch (e) {} S.ovStack = []; S.suggest = null;
  clearInterval(S.liveT); if (S.live) leaveLive(true); S.lives = [];
  try { if (S.rt) sb.removeChannel(S.rt); } catch (e) {} S.rt = null; S.prefs = null; if (S.call) endCallLocal(); S.incoming = null; const ce = $('#call'); if (ce) { ce.classList.remove('open'); ce.innerHTML = ''; }
  clearInterval(S.poll); clearInterval(S.gpoll); S.openThread = null;
  Object.assign(S, { myGroups: null, g: null, evs: [], greqs: [], user: null, profile: null, pf: {}, posts: [], products: [], saved: new Set(), threads: [], notes: [], videos: [], myVideos: [], savedPosts: new Set(), prof: null, profPosts: [], savedList: [], myPosts: [], reqs: [], following: new Set(), fl: null, stories: { mine: null, others: [] }, ready: {}, authMode: 'login', pc: { phone: null, allow_phone_search: false, allow_email_search: false } });
}
function resetSession() {
  clearUserState(); $('#over').innerHTML = ''; closeSheet(); showAuth();
}

/* ---------- views ---------- */
const TABS = [['home', 'home', 'home'], ['video', 'videos', 'film'], ['market', 'market', 'shop'], ['chat', 'chat', 'chat'], ['me', 'profile', 'user']];
const gate = () => {
  const r = S.ready[S.tab];
  if (r === 'err') return `<div class="empty" style="padding:50px 20px">Could not load.<br><br><button class="btn sm" data-a="retry">Try again</button></div>`;
  if (!r) return `<div class="empty" style="padding:50px 20px">Loading...</div>`;
  return null;
};

function head() {
  const t = S.tab, home = t === 'home';
  const title = tr({ home: 'social', video: 'videos', chat: 'chats', market: 'marketplace', alerts: 'alerts', me: 'profile' }[t]);
  const left = (home || t === 'market' || t === 'video') ? '<div class="brand"></div>' : `<div class="brand"><div class="ttl2">${title}</div></div>`;
  const prof = home && S.user ? `<button class="hav" data-a="tab" data-id="me" aria-label="Profile">${avOf(S.user.id, 34)}</button>` : '';
  const gear = t === 'me' ? `<button class="ibtn" data-a="settings" aria-label="${tr('settings')}">${I.sliders}</button>` : '';
  const sa = t === 'video' ? 'vsearch' : t === 'market' ? 'msearch' : 'search', sl = t === 'video' ? 'Search videos' : t === 'market' ? 'Search items' : 'Search people';
  const bell = (t === 'video' || t === 'chat' || t === 'market') ? '' : `<button class="ibtn" data-a="alerts" aria-label="${tr('alerts')}">${I.bell}</button>`;
  if (t === 'market') return '';
  return `${left}<div class="hr">${t === 'market' ? '' : `<button class="ibtn" data-a="${sa}" aria-label="${sl}">${I.search}</button>`}${bell}${gear}${prof}</div>`;
}
const postLists = () => $('#onep') ? [S.onePost] : $('#pposts') ? [S.profPosts] : $('#spl') ? [S.savedList] : S.tab === 'me' ? [S.myPosts] : [S.posts];
const findPost = id => postLists()[0].find(x => x.id == id) || [...S.posts, ...S.myPosts, ...S.profPosts, ...S.savedList].find(x => x.id == id);
function repaint() { if ($('#onep')) paintOne(); else if ($('#pposts')) paintProfile(); else if ($('#spl')) paintSaved(); else render(true); }
const visIcon = v => v === 'friends' ? `<span class="vis" title="Friends">${I.users}</span>` : v === 'private' ? `<span class="vis" title="Only me">${I.lock}</span>` : `<span class="vis" title="Public">${I.globe}</span>`;
const SHARE_RE = /^kihelp:\/\/(post|video|group)\/([0-9a-f-]+)(?:\n([\s\S]*))?$/i;
const shareLabel = k => ({ video: 'Shared a video', group: 'Group invite' }[String(k).toLowerCase()] || 'Shared a post');
const fmtText0 = t => esc(t).replace(/(^|\s)@([a-z0-9_]{3,20})(?![a-z0-9_])/gi, (m, sp, u) => `${sp}<button class="mention" data-a="umention" data-id="${u.toLowerCase()}">@${u}</button>`);
function mediaBlock(p) {
  const m = p.media; if (!m || !m.length) return '';
  const single = m.length === 1;
  const item = (it, i) => {
    const key = 'p' + p.id + '_' + i;
    if (S.saver && !S.loaded.has(key)) return `<div class="pit"><button class="ph saverph" style="--h:200;width:100%;height:100%;min-height:200px" data-a="load" data-id="${key}">Tap to load ${it.type}<br><small>Data saver is on</small></button></div>`;
    if (it.type === 'audio') return `<div class="pit paud"><audio controls preload="metadata" src="${esc(it.url)}"></audio></div>`;
    return it.type === 'video'
      ? `<div class="pit pvid"><video src="${esc(it.url)}#t=0.1" muted loop playsinline preload="metadata" data-a="pvplay" data-id="${p.id}" data-i="${i}"></video><button class="pvmute" data-a="pvmute" aria-label="Sound">${S.feedMuted === false ? '🔊' : '🔇'}</button></div>`
      : `<div class="pit"><img src="${esc(it.url)}" alt="" loading="lazy" data-dt="p" data-id="${p.id}" data-i="${i}">${tagChips(p, i)}</div>`;
  };
  return `<div class="pcar ${single ? 'single' : ''}${m[0] && m[0].type === 'video' ? ' vidc' : ''}"><div class="rail">${m.map(item).join('')}</div>${single ? '' : `<span class="pcount">1 / ${m.length}</span>`}</div>${single ? '' : `<div class="pdots">${m.map((_, i) => `<i class="${i === 0 ? 'on' : ''}"></i>`).join('')}</div>`}`;
}
function cText(c, kp) {
  if (/^(\p{Extended_Pictographic}\ufe0f?\u200d?){1,3}$/u.test((c.t || '').trim())) return `<div class="bigemoji">${esc(c.t.trim())}</div>`;
  if (c.mu && /^(🎤 Voice message|🎥 Video message|🎬 Video|📷 Photo)$/.test(c.t || '')) return '';
  const key = (kp || 'c') + c.id, shown = txShow(key, c.t), long = shown.length > 200 || (shown.match(/\n/g) || []).length >= 4, open = S.xp.has(key);
  return `<div class="ctext${long && !open ? ' clamp' : ''}">${fmtText(shown)}</div>${long ? `<button class="seemore" data-a="xmore" data-k="${key}" style="padding-inline:0">${open ? 'See less' : 'See more'}</button>` : ''}${txLink(key, c.t)}`;
}
const crxTop = c => { const e = Object.entries(c.rx || {}).sort((a, b) => b[1] - a[1]).slice(0, 2).map(x => x[0]); return e.length ? e.join('') : '♡'; };
function crxHTML(c, o) {
  const act = o.kind === 'v' ? 'vclike' : 'clike';
  return `<button class="crx ${c.my ? 'on' : ''}" data-a="${act}" data-id="${c.id}" data-p="${o.pid}" aria-label="React to this comment"><span class="e">${crxTop(c)}</span>${c.likes ? `<small>${c.likes}</small>` : ''}</button>`;
}
function cRowShared(c, o) {
  const v = o.kind === 'v';
  return `<div class="cmt${o.sub ? ' sub' : ''}${c.pin ? ' pinned' : ''}"><button class="cav" data-a="user" data-id="${c.uid}" aria-label="Profile">${avOf(c.uid, o.sub ? 26 : 34)}</button><div class="cbody"><div class="chead"><b>${esc(c.w)}</b>${vBadge(c.uid)}${c.uid === o.ownerId ? '<span class="cbadge">Creator</span>' : ''}${c.pin ? '<span class="cpin">📌 Pinned</span>' : ''}${c.lbc ? '<span class="lbc">♥ by creator</span>' : ''}<span class="ls">${ago(c.at)}</span></div>${cText(c, v ? 'vc' : 'c')}${cmMedia(c)}
    <div class="cact"><button data-a="${v ? 'vcreply' : 'creply'}" data-id="${c.id}" data-p="${o.pid}">Reply</button><button data-a="${v ? 'vcmore' : 'cmore'}" data-id="${c.id}" data-p="${o.pid}" aria-label="More options">···</button></div></div>${crxHTML(c, o)}</div>`;
}
function commentsHTML(p) {
  const sortNew = S.cmSort === 'new', t0 = c => new Date(c.at).getTime();
  const top = p.cm.filter(c => !c.pid).sort((a, b) => (b.pin ? 1 : 0) - (a.pin ? 1 : 0) || (sortNew ? t0(b) - t0(a) : (cScore(b) - cScore(a) || t0(a) - t0(b))));
  const kids = c => p.cm.filter(x => x.pid === c.id);
  const row = (c, sub) => (S.editC && S.editC.id === c.id)
    ? `<div class="cmt${sub ? ' sub' : ''}"><input id="ec${c.id}" value="${esc(c.t)}" maxlength="1000"><div class="crow"><button class="btn sm2" data-a="csave" data-id="${c.id}" data-p="${p.id}">Save</button><button class="btn alt sm2" data-a="ccancel">Cancel</button></div></div>`
    : cRowShared(c, { sub, ownerId: p.uid, pid: p.id, kind: 'p' });
  return top.map(c => { const ks = kids(c), open = S.cmExp.has(c.id); return row(c, false) + (ks.length ? (open ? ks.map(k => row(k, true)).join('') + `<button class="vrep" data-a="cexp" data-id="${c.id}">Hide replies</button>` : `<button class="vrep" data-a="cexp" data-id="${c.id}">View ${ks.length} repl${ks.length === 1 ? 'y' : 'ies'}</button>`) : ''); }).join('');
}
const replyChip = p => S.replyC && S.replyC.p === p.id ? `<div class="rchip">Replying to <b>${esc(S.replyC.name)}</b><button data-a="creplyx" aria-label="Cancel reply">${I.x}</button></div>` : '';
const fChip = id => (id !== S.user.id && !S.following.has(id)) ? `<button class="fchip" data-a="qfollow" data-id="${id}">${S.requested.has(id) ? 'Requested' : 'Follow'}</button>` : '';
const repKey = p => p.repostVid ? 'v:' + p.repostVid : 'p:' + (p.repostOf || p.id);
const collabIcon = '<span class="collabic" title="Collaboration" aria-label="Collaboration"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="7" r="3"/><circle cx="16" cy="7" r="3"/><path d="M2 20c0-3 2.5-5 6-5 1.3 0 2.4.3 3.4.8"/><path d="M22 20c0-3-2.5-5-6-5-1.3 0-2.4.3-3.4.8"/><path d="M9.5 16.5l2.5 2.5 2.5-2.5"/></svg></span>';
function postHead(p) {
  const meta = `<small>${p.t}${p.vis !== 'public' ? ' · ' + visIcon(p.vis) : ''}${p.repostOf || p.repostVid ? ' · reposted' : ''}${p.promo ? ' · Paid promotion' : ''}${p.place ? ' · 📍 ' + esc(p.place) : ''}</small>`;
  if (p.collabs && p.collabs.length) {
    const a = p.uid, b = p.collabs[0];
    return `<div class="ph-row collab"><span class="cav2"><button data-a="user" data-id="${a}" aria-label="${esc(nameOf(a))}">${avOf(a, 40)}</button><button data-a="user" data-id="${b}" aria-label="${esc(nameOf(b))}">${avOf(b, 40)}</button></span><div><b><button class="nm" data-a="user" data-id="${a}">${esc(nameOf(a))}</button>${vBadge(a)} and <button class="nm" data-a="user" data-id="${b}">${esc(nameOf(b))}</button>${vBadge(b)}${p.collabs.length > 1 ? ' +' + (p.collabs.length - 1) : ''} ${collabIcon}</b>${meta}</div></div>`;
  }
  return `<button class="ph-row" data-a="user" data-id="${p.uid}">${avOf(p.uid)}<div><b>${esc(nameOf(p.uid))}${vBadge(p.uid)}</b>${meta}</div></button>`;
}
function repostCard(p) {
  if (p.repostVid) {
    const v = p.origV; if (!v) return '<div class="rpbox gone">This video is not available.</div>';
    return `<div class="rpbox"><button class="rph" data-a="user" data-id="${v.uid}">${avOf(v.uid, 30)}<span><b>${esc(nameOf(v.uid))}</b><small>${v.at ? esc(fmtDate(v.at)) : ''}</small></span></button>${v.cap ? `<p class="ptext rpt">${fmtText(v.cap)}</p>` : ''}<video class="rpvid" src="${esc(v.url)}" controls playsinline preload="metadata"></video><button class="rpopen" data-a="watch" data-id="${v.id}">Watch in Videos</button></div>`;
  }
  if (!p.repostOf) return '';
  const o = p.orig;
  if (!o) return '<div class="rpbox gone">This post is not available.</div>';
  const key = 'r' + o.id, shown = txShow(key, o.text || ''), long = shown.length > 170 || (shown.match(/\n/g) || []).length >= 3, open = S.xp.has(key);
  const L = o.media || [];
  const media = L.length ? `<div class="pcar rp"><div class="rail">${L.map((m, i) => `<div class="pit">${m.type === 'image' ? `<img src="${esc(m.url)}" alt="" loading="lazy" data-a="rpview" data-id="${p.id}" data-i="${i}">` : m.type === 'audio' ? voiceHTML(`src="${esc(m.url)}"`, m.url) : `<video src="${esc(m.url)}" controls playsinline preload="metadata"></video>`}</div>`).join('')}</div>${L.length > 1 ? `<span class="pcount">1 / ${L.length}</span>` : ''}</div>${L.length > 1 ? `<div class="pdots">${L.map((_, i) => `<i class="${i === 0 ? 'on' : ''}"></i>`).join('')}</div>` : ''}` : '';
  return `<div class="rpbox"><button class="rph" data-a="user" data-id="${o.uid}">${avOf(o.uid, 30)}<span><b>${esc(nameOf(o.uid))}</b><small>${o.at ? esc(fmtDate(o.at)) : ''}</small></span></button>${o.text ? `<p class="ptext rpt${long && !open ? ' clamp' : ''}">${fmtText(shown)}</p>${long ? `<button class="seemore" data-a="xmore" data-k="${key}">${open ? 'See less' : 'See more'}</button>` : ''}<div class="txrow">${txBtn(key, o.text)}</div>` : ''}${media}<button class="rpopen" data-a="openpost" data-id="${o.id}">View original post</button></div>`;
}
function postCard(p) {
  const rxs = Object.entries(p.rxs || {}).filter(e => e[1] > 0).sort((a, b) => b[1] - a[1]);
  const chips = rxs.map(([e, n]) => `<button class="rxchip ${p.react === e ? 'on' : ''}" data-a="rxtap" data-id="${p.id}" data-e="${e}">${e}<span>${n}</span></button>`).join('');
  const canReact = !p.allowed || p.allowed.length > 0, cmOn = p.cmOn !== false;
  return `<article class="post">
    <div class="prow">${postHead(p)}${p.pin ? '<span class="pbadge">Pinned</span>' : ''}<span style="flex:1"></span>${hFollow(p.uid)}<button class="ibtn" data-a="pmenu" data-id="${p.id}" aria-label="More options">${I.more}</button></div>
    ${ptextHTML(p)}
    ${repostCard(p)}
    ${mediaBlock(p)}
    ${prodCard(p)}
    <div class="acts">
      <button class="${p.react === '❤️' ? 'on' : ''}" data-a="like" data-id="${p.id}" aria-label="Love">${I.heart}</button>
      ${cmOn ? `<button data-a="cmt" data-id="${p.id}" aria-label="Comments">${I.cmt}${p.cm.length}</button>` : ''}
      ${p.uid !== S.user.id ? `<button class="${S.myReposts.has(repKey(p)) ? 'on' : ''}" data-a="repost" data-id="${p.id}" aria-label="${S.myReposts.has(repKey(p)) ? 'Un-repost' : 'Repost'}" title="${S.myReposts.has(repKey(p)) ? 'Un-repost' : 'Repost'}">${I.repost}</button>` : ''}
      <button data-a="share" data-id="${p.id}" aria-label="Share">${I.share}</button>
      <button class="sp ${S.savedPosts.has(p.id) ? 'on' : ''}" data-a="psave" data-id="${p.id}" aria-label="Save post">${I.save}</button>
    </div>
    ${chips || canReact ? `<div class="rxrow">${chips}${canReact ? `<button class="rxchip add" data-a="rxadd" data-id="${p.id}" aria-label="Add a reaction">☺<span>+</span></button>` : ''}</div>` : ''}
    ${!cmOn ? '<div class="ls" style="padding:2px 16px 8px">Comments are turned off.</div>' : `<button class="viewcm" data-a="cmt" data-id="${p.id}">${p.cm.length ? 'View all ' + p.cm.length + ' comment' + (p.cm.length === 1 ? '' : 's') : 'Add a comment'}</button>`}
  </article>`;
}
function viewHome() {
  if (gate()) return gate();
  const row = installBar() + notifBar() + composerBox() + quickRow() + storiesRow();
  if (!S.posts.length) return row + `<div class="empty" style="padding:60px 24px">${S.feedMode === 'following' ? 'Nobody you follow has posted yet.<br>Follow people to fill this feed.' : 'No posts yet.<br>Be the first. Share something in the box above.'}</div>` + videoStrip();
  const at = Math.min(2, S.posts.length - 1);
  return row + feedList().map((p, i) => postCard(p) + (i === 0 ? suggestStrip() : '') + (i === at ? videoStrip() : '')).join('');
}
const vgridHTML = list => list.length ? `<div class="vgrid">${list.map(v => `<button data-a="watch" data-id="${v.id}" aria-label="Watch video">${S.saver ? `<div class="ph" style="--h:${hue(v.id)};width:100%;height:100%"></div>` : `<video src="${esc(v.video_url)}#t=0.1" muted playsinline preload="metadata"></video>`}<span>${Number(v.views) || 0} views</span></button>`).join('')}</div>` : '';
function viewVideo() {
  if (gate()) return gate();
  const tabs = `<div class="vtabs"><button class="${S.vmode !== 'following' ? 'on' : ''}" data-a="vfeed" data-id="all">For You</button><button class="${S.vmode === 'following' ? 'on' : ''}" data-a="vfeed" data-id="following">Following</button></div>`;
  const list = (S.pv ? [S.pv] : []).concat(S.videos.filter(v => !S.vnot.has(v.id)));
  if (!list.length) return tabs + `<div class="empty" style="padding:120px 24px 0;color:#fff">${S.vmode === 'following' ? 'No videos from people you follow yet.<br>Follow creators in For You.' : 'No videos yet.<br>Tap <b>+</b> below to post the first video.'}</div>`;
  return tabs + `<div class="vidfeed" id="vf" tabindex="0">${list.map(v => {
    const p = S.pf[v.uid] || {}, own = v.uid === S.user.id, rk = v.pv ? repKey(findPost(v.postId) || { id: v.postId }) : 'v:' + v.id;
    return `<section class="vid" data-vid="${v.id}">
      <video data-dt="v" data-id="${v.id}" data-vid="${v.id}" src="${esc(v.url)}" ${S.vauto ? '' : 'loop'} playsinline preload="${S.saver ? 'none' : 'metadata'}"></video>
      ${S.saver && !v.pv && !S.loaded.has('v' + v.id) ? `<button class="vplay" data-a="vplay" data-id="${v.id}">Tap to play<br><small>Data saver is on</small></button>` : ''}
      <div class="vinfo">${v.repBy ? `<div class="vrepby">🔁 ${esc(nameOf(v.repBy))} reposted</div>` : ''}<b>${esc(nameOf(v.uid))}${vBadge(v.uid)}</b>
        ${v.cap ? `<p>${esc(v.cap)}</p>` : ''}<div style="font-size:13px;opacity:.85;margin-top:4px" ${v.pv ? '' : `data-views="${v.id}"`}>${v.pv ? '' : v.views + ' views'}${v.at ? (v.pv ? '' : ' · ') + fmtDate(v.at) : ''}</div></div>
      <div class="vacts">
        <div class="vav"><button class="va" data-a="user" data-id="${v.uid}" aria-label="Creator">${avOf(v.uid, 48)}</button>${!own && !S.following.has(v.uid) ? `<button class="vplus" data-a="qfollow" data-id="${v.uid}" aria-label="Follow ${esc(nameOf(v.uid))}">${S.requested.has(v.uid) ? '✓' : '+'}</button>` : ''}</div>
        <button class="va ${v.liked ? 'on' : ''}" data-lk="${v.id}" data-a="vlike" data-id="${v.id}" aria-label="Like"><span class="c">${I.heart}</span><span class="n">${v.likes}</span></button>
        <button class="va" data-a="vcmt" data-id="${v.id}" aria-label="Comments"><span class="c">${I.cmt}</span><span data-cc="${v.id}">${v.cc}</span></button>
        ${!own ? `<button class="va ${S.myReposts.has(rk) ? 'on' : ''}" data-a="vrepost" data-id="${v.id}" aria-label="${S.myReposts.has(rk) ? 'Un-repost' : 'Repost'}"><span class="c">${I.repost}</span>${S.myReposts.has(rk) ? 'Reposted' : 'Repost'}</button>` : ''}
        <button class="va" data-a="vshare" data-id="${v.id}" aria-label="Share"><span class="c">${I.share}</span>Share</button>
        <button class="va" data-a="vmore" data-id="${v.id}" aria-label="More options"><span class="c">${I.more}</span></button>
        <button class="vdisc" data-a="vsound" data-id="${v.id}" aria-label="Sound"><span class="vdiscin">${avOf(v.uid, 26)}</span></button>
      </div></section>`;
  }).join('')}</div>`;
}
const dmUnread = t => t.msgs.filter(m => !m.me && !m.read && m.id && !m.del).length;
const chatFilter = () => {
  const q = (S.cq || '').trim().toLowerCase();
  const dms = S.threads.map(t => { const vm0 = visMsgs(t), last = vm0[vm0.length - 1]; return { kind: 'dm', t, at: last && last.at ? new Date(last.at).getTime() : 0, name: nameOf(t.id) }; });
  const grs = (S.gchats || []).map(g => ({ kind: 'g', g, at: g.last_at ? new Date(g.last_at).getTime() : 0, name: g.name || 'Group' }));
  return dms.concat(grs).filter(x => !q || x.name.toLowerCase().includes(q)).sort((a, b) => b.at - a.at);
};
const chatRows = list => list.length ? list.map(x => {
  if (x.kind === 'g') { const g = x.g, snd = g.last_sender ? (g.last_sender === S.user.id ? 'You' : nameOf(g.last_sender)) : ''; return `<button class="thread" data-a="gopen" data-id="${g.id}"><span class="tav"><span class="gav">${safeUrl(g.avatar_url) ? `<img src="${esc(g.avatar_url)}" alt="">` : '👥'}</span></span><span class="tx"><span class="trow"><b>${esc(g.name || 'Group')} <small class="gm">· ${g.members} member${Number(g.members) === 1 ? '' : 's'}</small></b><small class="tt">${g.last_at ? esc(ago(g.last_at)) : ''}</small></span><span class="l">${g.last_body ? esc(snd) + ': ' + esc(SHARE_RE.test(g.last_body) ? 'Shared something' : g.last_body.slice(0, 70)) : 'No messages yet'}</span></span></button>`; }
  const t = x.t, vm1 = visMsgs(t), last = vm1[vm1.length - 1], n = nameOf(t.id), un = dmUnread(t);
  return `<button class="thread${un ? ' unread' : ''}" data-a="thread" data-id="${t.id}"><span class="tav">${avOf(t.id, 52)}</span><span class="tx"><span class="trow"><b>${esc(n)}${vBadge(t.id)}</b><small class="tt">${last && last.at ? esc(ago(last.at)) : ''}</small></span><span class="l">${last ? (last.me ? 'You: ' : '') + esc(msgPreview(last)) : ''}${un ? `<i class="ub">${un}</i>` : ''}</span></span></button>`;
}).join('') : '<div class="empty" style="padding:40px 24px">No chats match.</div>';
async function loadGroupChats() {
  try { const { data } = await sb.rpc('my_group_chats'); S.gchats = data || []; const l = $('#clist'); if (l) l.innerHTML = chatRows(chatFilter()); } catch (e) {}
}
function viewChat() {
  if (gate()) return gate();
  if (!S.gcAt || Date.now() - S.gcAt > 15000) { S.gcAt = Date.now(); loadGroupChats(); }
  if (!S.threads.length && !(S.gchats || []).length) return `<div class="empty" style="padding:60px 24px">No chats yet.<br>Open an item in <b>${tr('market')}</b> and tap <b>Message seller</b>, or open someone's profile to message them.</div>`;
  return `<div class="msearch"><input id="cq" type="search" placeholder="Search chats" value="${esc(S.cq || '')}" aria-label="Search chats"></div><div id="clist">${chatRows(chatFilter())}</div>`;
}
function listingCard(l) {
  const range = l.pmin != null && l.pmax != null;
  const price = range ? fmt(l.pmin, l.cur) + ' – ' + fmt(l.pmax, l.cur) : (l.opt === 'auction' ? 'From ' : '') + fmt(l.price, l.cur) + (l.opt === 'bulk' ? ' / unit' : '');
  const out = l.stock != null && l.stock <= 0, wh = (l.modes || []).indexOf('wholesale') >= 0;
  return `<div class="lc"><div class="lm" data-a="listing" data-id="${l.id}" role="button" tabindex="0">
      ${l.media ? smedia(l.media, '', 'l' + l.id) : `<div class="ph" style="--h:${l.h}"></div>`}
      <span class="tag">${out ? 'Out of stock' : (boostOn(l) ? 'Sponsored' : (wh ? 'Wholesale' : (OPT[l.opt] || l.opt)))}</span>${discOn(l) ? `<span class="disctag">-${l.disc}%</span>` : ''}</div>
    <button class="sv ${S.saved.has(l.id) ? 'on' : ''}" data-a="save" data-id="${l.id}" aria-label="Save item">${I.save}</button>
    <button class="lt" data-a="listing" data-id="${l.id}" style="display:block;width:100%">${esc(l.title)}</button>
    <div class="lp">${discOn(l) ? `<s class="was">${fmt(l.price, l.cur)}</s> ` : ''}${discOn(l) ? fmt(Math.round(l.price * (100 - l.disc)) / 100, l.cur) : price}</div>${(l.moq || 1) > 1 ? `<div class="ls">Min. order ${l.moq}</div>` : ''}<div class="ls">${esc(l.who)} · ${l.cond ? esc(cap(l.cond)) + ' · ' : ''}${esc(l.cat)}</div></div>`;
}
function gridHTML0() {
  const q = S.q.trim().toLowerCase();
  const items = S.products.filter(l => (S.cat === 'All' || l.cat === S.cat) && (S.opt === 'all' || l.opt === S.opt) && (!S.mmode || S.mmode === 'all' || (l.modes || ['retail']).indexOf(S.mmode) >= 0) && (!q || l.title.toLowerCase().includes(q)));
  if (!items.length) return `<div class="empty">${S.products.length ? 'No items match. Clear the filters.' : 'No items for sale yet. Tap + below to sell the first item.'}</div>`;
  return items.map(listingCard).join('');
}
const optChips = () => [['all', 'Any price type'], ...Object.entries(OPT)].map(([k, v]) => `<button class="chip ${S.opt === k ? 'on' : ''}" data-a="opt" data-id="${k}">${v}</button>`).join('');
const catChips = () => CATS.map(c => `<button class="mkcat ${S.cat === c ? 'on' : ''}" data-a="cat" data-id="${c}"><span>${catEmoji(c)}</span><small>${c}</small></button>`).join('');
function viewMarket() {
  if (gate()) return gate();
  const q = S.q.trim(), plain = !q && S.cat === 'All' && S.opt === 'all' && (!S.mmode || S.mmode === 'all');
  const deals = S.products.filter(l => (l.tiers && l.tiers.length) || (l.modes || []).indexOf('wholesale') >= 0).slice(0, 12);
  const fresh = S.products.slice(0, 12);
  const rail = L => `<div class="mrail">${L.map(l => `<button class="mcard" data-a="listing" data-id="${l.id}"><span class="mimg">${l.media ? `<img src="${esc(l.media.url)}" alt="" loading="lazy">` : '<span class="ph0">🛍️</span>'}</span><b>${fmt(l.price, l.cur)}</b><small>${esc(l.title)}</small>${(l.moq || 1) > 1 ? `<em>Min. ${l.moq}</em>` : ''}</button>`).join('')}</div>`;
  return `<div class="mkhead"><div class="mksearch"><span aria-hidden="true">🔎</span><input id="q" type="search" placeholder="Search products, brands, suppliers" value="${esc(S.q)}" aria-label="${tr('search')}"></div><button class="mkcart" data-a="cartopen" aria-label="Cart">🛒${S.cart.length ? `<i>${S.cart.length}</i>` : ''}</button></div>
    <div class="mkquick">${[['🧾', 'Orders', 'openorders'], ['📨', 'Quotes', 'rfqhub'], ['💝', 'Lists', 'listshub'], ['🚚', 'Delivery', 'deliverhub'], ['🏪', 'My shop', 'myshop'], ['💳', 'Wallet', 'moneyhub'], ['🔑', 'Rentals', 'rentalhub'], ['👥', 'Group buy', 'gbhub']].map(([e, l, a]) => `<button data-a="${a}"><span>${e}</span><small>${l}</small></button>`).join('')}</div>
    ${plain ? `<div class="mkbanners"><button class="mkban b1" data-a="mmode" data-id="wholesale"><b>Wholesale prices</b><small>Buy in bulk and pay less per item</small><span>Shop now ›</span></button><button class="mkban b2" data-a="cnew" data-id="sell"><b>Sell on KiHelp</b><small>List your items in minutes</small><span>Start selling ›</span></button><button class="mkban b3" data-a="rfqnew"><b>Request a quote</b><small>Let suppliers compete for your order</small><span>Ask now ›</span></button></div>` : ''}
    <div class="mkcats" id="cats">${catChips()}</div>
    <div class="chips mkmodes">${[['all', 'All'], ['retail', 'Retail'], ['wholesale', 'Wholesale'], ['custom', 'Custom-made']].map(([k, l]) => `<button class="chip ${(S.mmode || 'all') === k ? 'on' : ''}" data-a="mmode" data-id="${k}">${l}</button>`).join('')}</div><div class="chips" id="opts">${optChips()}</div>
    ${plain && deals.length ? `<h3 class="mksec">🔥 Bulk and wholesale deals <button data-a="mmode" data-id="wholesale">See all ›</button></h3>${rail(deals)}` : ''}
    ${plain && fresh.length ? `<h3 class="mksec">✨ New arrivals</h3>${rail(fresh)}` : ''}
    ${q.length >= 2 ? `<div class="mknotify"><button class="chip" data-a="notifyme">🔔 Notify me when "${esc(q)}" is posted</button></div>` : ''}<h3 class="mksec">${q ? 'Results' : 'Recommended for you'}</h3><div class="grid" id="grid">${gridHTML()}</div>`;
}
function viewAlerts() {
  if (gate()) return gate();
  const reqs = S.reqs.map(id => `<div class="reqrow"><button data-a="user" data-id="${id}" aria-label="View profile">${avOf(id, 46)}</button><div class="tx"><b>${esc(nameOf(id))}</b><div class="ls">wants to be your friend</div></div><button class="btn sm2" data-a="fyes" data-id="${id}">Accept</button><button class="btn alt sm2" data-a="fno" data-id="${id}">Decline</button></div>`).join('');
  const greqs = S.greqs.map(x => `<div class="reqrow"><button data-a="user" data-id="${x.uid}" aria-label="View profile">${avOf(x.uid, 46)}</button><div class="tx"><b>${esc(nameOf(x.uid))}</b><div class="ls">wants to join ${esc(x.gname)}</div></div><button class="btn sm2" data-a="garq" data-id="${x.uid}" data-g="${x.gid}">Approve</button><button class="btn alt sm2" data-a="garn" data-id="${x.uid}" data-g="${x.gid}">Decline</button></div>`).join('');
  const notes = S.notes.map(n => n.pid ? `<button class="item" data-a="openpost" data-id="${n.pid}" style="width:100%">${avOf(n.uid)}<p>${esc(n.text)}<small>${ago(n.at)}</small></p></button>` : `<div class="item">${avOf(n.uid)}<p>${esc(n.text)}<small>${ago(n.at)}</small></p></div>`).join('');
  if (!reqs && !greqs && !notes) return `<div class="empty" style="padding:60px 24px">Nothing yet.<br>Friend requests, group requests, likes and comments will show up here.</div>`;
  return (reqs ? `<h3 class="sub">Friend requests</h3>${reqs}` : '') + (greqs ? `<h3 class="sub">Group requests</h3>${greqs}` : '') + (notes ? `<h3 class="sub">Activity</h3>${notes}` : '');
}
function viewMe() {
  if (gate()) return gate();
  const p = S.profile || {}, mine = S.products.filter(l => l.sid === S.user.id);
  return `${bannerHTML(p)}<div class="prof"><button class="avbtn" data-a="avview" data-id="${S.user.id}" aria-label="View profile photo">${avOf(S.user.id)}</button><div><div class="big">${esc(p.display_name || 'Member')}${vBadge(S.user.id)}</div><div class="ls">${p.username ? '@' + esc(p.username) + ' · ' : ''}${esc(p.country || '')}</div>${p.username ? '' : '<div class="ls">Add a username in Edit profile</div>'}</div></div>
    ${p.bio ? `<p style="padding:0 16px 10px;white-space:pre-wrap">${esc(p.bio)}</p>` : ''}${linksHTML(p)}${hlStrip(S.user.id)}<div style="padding:0 16px 8px"><button class="chip" data-a="qr" data-id="me">▦ My QR code</button></div>
    <div class="stats"><div><b>${S.me.videos}</b><span>Videos</span></div><button data-a="flist" data-id="${S.user.id}" data-k="followers"><b>${S.me.followers}</b><span>Followers</span></button><button data-a="flist" data-id="${S.user.id}" data-k="following"><b>${S.me.following}</b><span>Following</span></button><div><b>${S.me.posts}</b><span>Posts</span></div></div>
    <div style="padding:0 16px 8px;display:grid;grid-template-columns:1fr 1fr;gap:10px"><button class="btn alt" data-a="editprofile">Edit profile</button><button class="btn alt" data-a="opensaved">Saved posts</button></div>
    <div style="padding:0 16px 8px;display:grid;grid-template-columns:1fr 1fr;gap:10px"><button class="btn alt" data-a="invite">Invite friends</button><button class="btn alt" data-a="accounts">Switch account</button></div>
    <div style="padding:0 16px 8px"><button class="btn alt" data-a="wallet">🪙 Wallet and gifts</button></div>
    <div style="padding:0 16px 8px"><button class="btn alt" data-a="mylives">🔴 My lives</button></div>
    ${meTabs()}
    <h3 class="sub">${tr('mine')}</h3>
    ${mine.length ? `<div class="grid">${mine.map(listingCard).join('')}</div>` : `<div class="empty" style="padding:20px 16px">Nothing for sale yet. Tap Market, then Sell.</div>`}`;
}
function render(keepScroll) {
  const top = $('#main').scrollTop, vf = $('#vf'), vtop = vf ? vf.scrollTop : 0;
  document.body.classList.toggle('market', S.tab === 'market');
  $('#main').classList.toggle('vmode', S.tab === 'video');
  $('#head').innerHTML = head();
  $('#main').innerHTML = { home: viewHome, video: viewVideo, chat: viewChat, market: viewMarket, alerts: viewAlerts, me: viewMe }[S.tab]();
  $('#nav').innerHTML = [['home', 'home', 'home'], ['video', 'videos', 'film'], ['create', '', 'plus'], ['chat', 'chat', 'chat'], ['market', 'market', 'shop'], ['me', 'profile', 'user']].map(([k, l, i]) => k === 'create' ? `<button class="navplus" data-a="create" aria-label="Create"><span>${I.plus}</span></button>` : `<button class="${S.tab === k ? 'on' : ''}${k === 'me' ? ' desk' : ''}" data-a="tab" data-id="${k}" aria-label="${tr(l)}"><span class="pill">${I[i]}</span>${tr(l)}</button>`).join('');
  $('#main').scrollTop = keepScroll ? top : 0;
  setTimeout(syncHist, 0);
  if (S.tab === 'video') { const nf = $('#vf'); if (nf && keepScroll && vtop) nf.scrollTop = vtop; wireVideos(); }
}
function wireVideos() {
  if (S.vio) { S.vio.disconnect(); S.vio = null; }
  const feed = $('#vf'); if (!feed) return;
  if (S.focusVideo) { const t = feed.querySelector(`.vid[data-vid="${S.focusVideo}"]`); if (t) feed.scrollTop = t.offsetTop; S.focusVideo = null; }
  S.vio = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target.querySelector('video'); if (!v) return;
    if (e.isIntersecting && e.intersectionRatio >= 0.7) {
      if (!(S.saver && !S.loaded.has('v' + v.dataset.id))) { v.muted = S.muted; v.playbackRate = S.rate; v.loop = !S.vauto; const pr = v.play(); if (pr && pr.catch) pr.catch(() => { v.muted = true; v.play().catch(() => {}); if (!S.unmuteHint) { S.unmuteHint = true; toast('Tap the video once to turn the sound on'); } }); }
    } else v.pause();
  }), { root: feed, threshold: [0, 0.7, 1] });
  feed.querySelectorAll('.vid').forEach(el => S.vio.observe(el));
  feed.querySelectorAll('video').forEach(v => v.addEventListener('play', () => setTimeout(() => { if (!v.paused) countView(v.dataset.id); }, 2000)));
}
async function countView(id) {
  if (S.viewed.has(id)) return; S.viewed.add(id);
  const { data } = await sb.rpc('record_video_view', { vid: id });
  if (data) { const v = S.videos.find(x => x.id === id); if (v) { v.views++; const el = document.querySelector(`[data-views="${id}"]`); if (el) el.textContent = v.views + ' views'; } }
}
const videoDuration = url => new Promise(res => { const v = document.createElement('video'); v.preload = 'metadata'; v.onloadedmetadata = () => res(v.duration); v.onerror = () => res(NaN); v.src = url; });
function paintLike(v) { const b = document.querySelector(`[data-lk="${v.id}"]`); if (b) { b.classList.toggle('on', v.liked); b.querySelector('.n').textContent = v.likes; } }
function vcRows() {
  const v = S.videos.find(x => x.id === S.vcOpen), all = S.vcm || [];
  if (!all.length) return '<div class="empty" style="padding:40px 16px">No comments yet.<br>Be the first to comment.</div>';
  const kids = c => all.filter(x => x.pid === c.id);
  return all.filter(c => !c.pid).map(c => { const ks = kids(c), open = S.vcExp.has(c.id); return cRowShared(c, { sub: false, ownerId: v ? v.uid : null, pid: c.vid, kind: 'v' }) + (ks.length ? (open ? ks.map(k => cRowShared(k, { sub: true, ownerId: v ? v.uid : null, pid: k.vid, kind: 'v' })).join('') + `<button class="vrep" data-a="vcexp" data-id="${c.id}">Hide replies</button>` : `<button class="vrep" data-a="vcexp" data-id="${c.id}">View ${ks.length} repl${ks.length === 1 ? 'y' : 'ies'}</button>`) : ''); }).join('');
}
function paintVList() { const box = $('#vcl'); if (box) box.innerHTML = vcRows(); const i = $('#vci'); if (i) i.placeholder = S.vcParent && S.vcParent.v === S.vcOpen ? 'Reply to ' + S.vcParent.name + '...' : 'Add a comment...'; }
async function paintVComments(id) {
  const { data, error } = await sb.from('video_comments').select('id,user_id,content,created_at,parent_id').eq('video_id', id).order('created_at', { ascending: true }).limit(200);
  const box = $('#vcl'); if (!box) return;
  if (error) { box.textContent = 'Could not load comments.'; return; }
  await loadProfiles(data.map(c => c.user_id));
  let lk = []; if (data.length) { try { const r = await sb.from('video_comment_likes').select('comment_id,user_id,emoji').in('comment_id', data.map(c => c.id)); lk = r.data || []; } catch (e) {} }
  S.vcm = data.map(c => { const a = lk.filter(l => l.comment_id === c.id), rx = {}; a.forEach(l => { rx[l.emoji || '❤️'] = (rx[l.emoji || '❤️'] || 0) + 1; }); const me = a.find(l => l.user_id === S.user.id); return { id: c.id, uid: c.user_id, w: nameOf(c.user_id), t: c.content, at: c.created_at, pid: c.parent_id, rx, my: me ? (me.emoji || '❤️') : null, likes: a.length, vid: id }; });
  S.vcOpen = id; paintVList();
  const v = S.videos.find(x => x.id === id); if (v) { v.cc = data.length; const el = document.querySelector(`[data-cc="${id}"]`); if (el) el.textContent = data.length; }
}

/* ---------- sheets, chat, toast ---------- */
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2400); }
function sheet(html) { $('#sheet').innerHTML = `<div class="bd" data-a="close"></div><div class="panel" role="dialog">${html}</div>`; $('#sheet').classList.add('open'); }
function closeSheet() { if (S.draft && S.draft.prev) URL.revokeObjectURL(S.draft.prev); S.draft = null; (S.drafts || []).forEach(d => URL.revokeObjectURL(d.prev)); S.drafts = []; $('#sheet').classList.remove('open'); $('#sheet').innerHTML = ''; if (S.sv && S.sv.paused && !S.sv.held) pauseStory(false); }

/* ---------- uploads ---------- */
const MAXV = 50 * 1024 * 1024;
async function compressImage(file) {
  if (file.type === 'image/gif') return file;
  const maxW = S.saver ? 960 : 1280, q = S.saver ? 0.7 : 0.8;
  let bmp = null; try { bmp = await createImageBitmap(file); } catch (e) {}
  if (!bmp) return file;
  const r = Math.min(1, maxW / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas'); c.width = Math.round(bmp.width * r); c.height = Math.round(bmp.height * r);
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  return await new Promise(res => c.toBlob(b => res(b || file), 'image/jpeg', q));
}
async function uploadMedia(file) {
  const isVid = file.type.startsWith('video');
  let blob = file, ext;
  if (isVid) {
    if (file.size > MAXV) throw new Error('Video is too big. The limit is 50 MB.');
    ext = file.type.includes('webm') ? 'webm' : file.type.includes('quicktime') ? 'mov' : 'mp4';
  } else { blob = await compressImage(file); ext = blob.type === 'image/gif' ? 'gif' : 'jpg'; }
  const path = `${S.user.id}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await sb.storage.from('media').upload(path, blob, { contentType: blob.type || file.type, cacheControl: '31536000' });
  if (error) throw error;
  return { url: sb.storage.from('media').getPublicUrl(path).data.publicUrl, type: isVid ? 'video' : 'image' };
}
const upErr = e => /mime|type/i.test(e.message || '') ? 'This file type is not supported. Use JPG, PNG or MP4.' : (e.message || 'Upload failed');
const uploadField = (accept, label) => `<label class="up"><input type="file" id="file" accept="${accept}" hidden><span id="prev">${I.plus}</span>${label}</label>`;
function bindUpload(o) {
  o = o || {};
  const f = $('#file'); if (!f) return;
  f.onchange = async () => {
    let file = f.files[0]; if (!file) return;
    if (o.edit && file.type.startsWith('image/') && file.type !== 'image/gif') file = (await editImage(file, o.ratio ? { ratio: o.ratio } : {})) || file;
    if (S.draft && S.draft.prev) URL.revokeObjectURL(S.draft.prev);
    const type = file.type.startsWith('video') ? 'video' : 'image', prev = URL.createObjectURL(file);
    S.draft = { file, type, prev };
    $('#prev').innerHTML = type === 'video' ? `<video src="${prev}" muted style="width:56px;height:56px;border-radius:10px;object-fit:cover"></video>` : `<img src="${prev}" alt="Selected photo" style="width:56px;height:56px;border-radius:10px;object-fit:cover">`;
  };
}

async function openThread(id, draft) {
  if (id === S.user.id) return toast('This is your own item');
  await loadProfiles([id]);
  let t = S.threads.find(x => x.id === id);
  if (!t) { t = { id, msgs: [], last: Date.now() }; S.threads.unshift(t); }
  S.openThread = id; S.reply = null; S.editM = null;
  t.unreadFrom = (t.msgs.find(m => !m.me && !m.read && m.id) || {}).id || null;
  const n = nameOf(id);
  $('#over').innerHTML = `<div class="screen"><header><button class="ibtn flip" data-a="back" aria-label="Back">${I.back}</button><button class="thead" data-a="user" data-id="${id}" aria-label="View profile">${avOf(id, 40)}<span class="tn"><b>${esc(n)}${vBadge(id)}</b><small>Tap to view profile</small></span></button><span style="flex:1"></span><button class="ibtn" data-a="call" data-id="${id}" data-k="audio" aria-label="Voice call">${I.phone}</button><button class="ibtn" data-a="call" data-id="${id}" data-k="video" aria-label="Video call">${I.cam}</button></header>
    <div class="msgs" id="msgs"></div>
    <div id="cbar"></div>
    <div id="emop" class="emop" hidden></div>
    <div class="compose" id="compose">
      <button class="ibtn" data-a="attach" aria-label="Attach">${I.clip}</button>
      <textarea id="mi" rows="1" placeholder="Message" maxlength="1000" autocomplete="off">${esc(draft || '')}</textarea>
      <button class="ibtn" data-a="emo" data-t="#mi" data-p="#emop" aria-label="Emoji">😊</button>
      <button class="send" id="sendb" data-a="send" data-id="${id}" aria-label="Send">${I.send}</button>
      ${rbtnHTML('dm', 'send').replace('<button', '<button id="micb"')}
    </div>
    <div class="compose rec" id="recbar" hidden><button class="ibtn" data-a="reccancel" aria-label="Cancel recording">${I.trash}</button><span class="rdot"></span><span id="rtime">0:00</span><span style="flex:1"></span><button class="send" data-a="recsend" aria-label="Send voice message">${I.send}</button></div>
    <input type="file" id="cph" accept="image/*,video/*" hidden><input type="file" id="ccam" accept="image/*" capture="environment" hidden><input type="file" id="cfile" accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,audio/*" hidden></div>`;
  ['cph', 'ccam', 'cfile'].forEach(k => { $('#' + k).onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) sendAttachment(f); }; });
  syncSendBtn(); paintMsgs(t); setTimeout(() => $('#mi') && $('#mi').focus(), 50);
  clearInterval(S.poll); S.poll = setInterval(() => pollThread(id), 5000); pollThread(id); startTyping(id);
}
function syncSendBtn() {
  const i0 = $('#mi'); if (i0 && !i0.value) i0.style.height = 'auto';
  const i = $('#mi'), has = !!(i && i.value.trim()) || !!S.editM, s = $('#sendb'), m = $('#micb');
  if (s) s.hidden = !has; if (m) m.hidden = has;
}
document.addEventListener('input', e => { if (e.target.id === 'mi') syncSendBtn(); });
function paintCbar() {
  const b = $('#cbar'); if (!b) return;
  const t = curThread();
  if (S.editM) b.innerHTML = `<div class="cbar"><span>Editing message</span><button data-a="cbarx" aria-label="Cancel">${I.x}</button></div>`;
  else if (S.reply) { const r = t && t.msgs.find(y => y.id === S.reply.id); b.innerHTML = `<div class="cbar"><span class="qt">Replying to <b>${S.reply.me ? 'yourself' : esc(nameOf(S.openThread))}</b>: ${esc(r ? msgPreview(r).slice(0, 60) : '')}</span><button data-a="cbarx" aria-label="Cancel">${I.x}</button></div>`; }
  else b.innerHTML = '';
  syncSendBtn();
}
function paintMsgs(t) {
  const m = $('#msgs'); if (!m) return;
  const stick = !m.dataset.init || m.scrollHeight - m.scrollTop - m.clientHeight < 140;
  m.innerHTML = visMsgs(t).length ? visMsgs(t).map((x, i, arr) => daySep(arr[i - 1], x) + (t.unreadFrom && x.id === t.unreadFrom ? '<div class="unreaddiv"><span>Unread messages</span></div>' : '') + bubble(x, t)).join('') : `<div class="empty">Say hello.</div>`;
  if (stick) m.scrollTop = m.scrollHeight;
  m.dataset.init = '1'; fillMedia();
}
async function fillMedia() {
  const els = [...document.querySelectorAll('[data-mp]')]; if (!els.length) return;
  const need = [...new Set(els.map(e => e.dataset.mp).filter(p => !S.sig[p] || S.sig[p].exp < Date.now()))];
  if (need.length) {
    const { data } = await sb.storage.from('chat-media').createSignedUrls(need, 3600);
    (data || []).forEach(x => { if (x.signedUrl && x.path) S.sig[x.path] = { url: x.signedUrl, exp: Date.now() + 3300000 }; });
  }
  document.querySelectorAll('[data-mp]').forEach(e => { const s = S.sig[e.dataset.mp]; if (s && e.getAttribute('src') !== s.url) e.setAttribute('src', s.url); });
}
async function pollThread0(id) {
  if (S.openThread !== id) return;
  const me = S.user.id, t = S.threads.find(x => x.id === id);
  const { data } = await sb.from('messages').select(MSGCOLS).or(`and(sender_id.eq.${me},receiver_id.eq.${id}),and(sender_id.eq.${id},receiver_id.eq.${me})`).order('created_at', { ascending: true }).limit(200);
  if (!data || S.openThread !== id || !t || t.sending || S.rec) return;
  const msgs = data.map(m => mapMsg(m, me));
  const sig = a => a.map(m => m.id + (m.ed ? 'e' : '') + (m.del ? 'd' : '') + (m.read ? 'r' : '')).join(',');
  if (sig(msgs) !== sig(t.msgs.filter(m => m.id))) { t.msgs = msgs; paintMsgs(t); }
}
async function insertMsg(to, extra) {
  const t = S.threads.find(x => x.id === to);
  const row = Object.assign({ sender_id: S.user.id, receiver_id: to, body: '', reply_to: S.reply ? S.reply.id : null }, extra);
  const { data, error } = await sb.from('messages').insert(row).select(MSGCOLS).single();
  if (error) throw error;
  const m = mapMsg(data, S.user.id); t.msgs.push(m); t.last = Date.now(); S.reply = null; paintCbar(); paintMsgs(t); return m;
}
async function sendMsg(id) {
  const i = $('#mi'), v = i.value.trim(); if (!v) return;
  if (S.editM) return saveEdit(v);
  const t = S.threads.find(x => x.id === id);
  const tmp = { me: true, t: v, at: new Date().toISOString(), reply: S.reply ? S.reply.id : null };
  i.value = ''; syncSendBtn(); t.msgs.push(tmp); t.sending = 1; paintMsgs(t);
  const { data, error } = await sb.from('messages').insert({ sender_id: S.user.id, receiver_id: id, body: v, reply_to: tmp.reply }).select(MSGCOLS).single();
  t.sending = 0;
  if (error) { t.msgs.splice(t.msgs.indexOf(tmp), 1); paintMsgs(t); i.value = v; syncSendBtn(); return toast('Message not sent'); }
  Object.assign(tmp, mapMsg(data, S.user.id)); S.reply = null; paintCbar(); paintMsgs(t);
}
async function saveEdit(v) {
  const t = curThread(), m = t && S.editM && t.msgs.find(x => x.id === S.editM.id), i = $('#mi');
  if (!m) { S.editM = null; paintCbar(); return; }
  const { error } = await sb.rpc('edit_message', { mid: m.id, new_body: v });
  if (error) return toast('Could not edit this message');
  m.t = v; m.ed = true; S.editM = null; i.value = ''; paintCbar(); paintMsgs(t);
}
async function uploadChat(blob, ext, to) {
  const path = `${S.user.id}/${to}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const ct = ((blob.type || '').split(';')[0]) || 'application/octet-stream';
  const { error } = await sb.storage.from('chat-media').upload(path, blob, { contentType: ct, cacheControl: '3600' });
  if (error) throw error;
  return path;
}
async function sendAttachment(file) {
  const id = S.openThread; if (!id) return;
  if (file.size > 25 * 1024 * 1024) return toast('This file is over 25 MB');
  const type = file.type.startsWith('image/') ? 'image' : file.type.startsWith('video/') ? 'video' : file.type.startsWith('audio/') ? 'audio' : 'file';
  let blob = file, ext = ((file.name.split('.').pop() || 'bin').toLowerCase()).slice(0, 5);
  if (type === 'image' && file.type !== 'image/gif') { blob = await compressImage(file); ext = 'jpg'; }
  toast('Sending...');
  try { const path = await uploadChat(blob, ext, id); await insertMsg(id, { media_path: path, media_type: type, media_name: file.name.slice(0, 120), media_size: blob.size }); }
  catch (e) { toast(/mime|type/i.test(e.message || '') ? 'This file type is not allowed' : 'Could not send the file'); }
}
function paintRec(on) { const r = $('#recbar'), c = $('#compose'); if (r) r.hidden = !on; if (c) c.hidden = on; }
async function startRec() {
  if (S.rec) return;
  if (!navigator.mediaDevices || !window.MediaRecorder) return toast('Voice messages are not supported on this browser');
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mime = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'].find(m => MediaRecorder.isTypeSupported(m)) || '';
    const rec = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined), chunks = [];
    rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
    const r = S.rec = { rec, chunks, stream, start: Date.now(), cancel: false, type: rec.mimeType || mime || 'audio/webm' };
    rec.onstop = () => {
      stream.getTracks().forEach(x => x.stop()); clearInterval(r.timer); S.rec = null; paintRec(false);
      if (r.cancel) return;
      const secs = Math.round((Date.now() - r.start) / 1000);
      if (secs < 1) return toast('Hold on a little longer');
      sendVoice(new Blob(chunks, { type: r.type }), secs, r.type);
    };
    rec.start(); paintRec(true);
    r.timer = setInterval(() => { const s = Math.floor((Date.now() - r.start) / 1000), el = $('#rtime'); if (el) el.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); if (s >= 120) stopRec(false); }, 250);
  } catch (e) { toast('Please allow the microphone to record'); }
}
function stopRec(cancel) { const r = S.rec; if (!r) return; r.cancel = !!cancel; try { r.rec.stop(); } catch (e) {} }
function stopRecCancel() { if (S.rec) stopRec(true); }
async function sendVoice(blob, secs, mime) {
  const id = S.openThread; if (!id) return;
  const base = (mime || 'audio/webm').split(';')[0], ext = base.includes('mp4') ? 'm4a' : base.includes('ogg') ? 'ogg' : base.includes('mpeg') ? 'mp3' : 'webm';
  toast('Sending voice message...');
  try { const path = await uploadChat(new Blob([blob], { type: base }), ext, id); await insertMsg(id, { media_path: path, media_type: 'audio', media_name: 'Voice message ' + secs + 's', media_size: blob.size }); }
  catch (e) { toast('Could not send the voice message'); }
}
const EMO = {
  '😀': '😀 😃 😄 😁 😆 😅 😂 🤣 😊 😇 🙂 😉 😍 🥰 😘 😋 😛 😜 🤪 🤔 🤨 😐 😶 🙄 😏 😴 😌 😎 🤓 🥳 😢 😭 😤 😡 🤯 😱 😨 🥺 🤗 🤭'.split(' '),
  '👍': '👍 👎 👌 ✌️ 🤞 🤝 🙏 👏 🙌 💪 🫶 👋 🤙 ☝️ ✋ 👀 🧠'.split(' '),
  '❤️': '❤️ 🧡 💛 💚 💙 💜 🖤 🤍 💔 💖 💗 💓 💕 💞 🔥 ✨ ⭐ 🌟 💯'.split(' '),
  '🎉': '🎉 🎁 🎂 🍕 ☕ 🍰 🎵 🎶 📷 📌 🛍️ 💰 🚚 🏠 ✅ ❌ ⚡ 💡 🌍 🌙 ☀️ 🌈'.split(' ')
};
function emojiPanel(target, panel, tab) {
  const cats = Object.keys(EMO); tab = tab || cats[0];
  return `<div class="etabs">${cats.map(c => `<button class="${c === tab ? 'on' : ''}" data-a="etab" data-k="${c}" data-t="${target}" data-p="${panel}">${c}</button>`).join('')}</div><div class="egrid">${EMO[tab].map(e => `<button data-a="epick" data-e="${e}" data-t="${target}">${e}</button>`).join('')}</div>`;
}
function mediaBubble(md) {
  if (md.type === 'image') return `<img class="chatimg" data-mp="${esc(md.path)}" alt="Photo" data-a="mview" data-p="${esc(md.path)}">`;
  if (md.type === 'video' && /^video-message/.test(md.name || '')) return vnoteHTML(`data-mp="${esc(md.path)}"`, md.path);
  if (md.type === 'video') return `<video class="chatvid" data-mp="${esc(md.path)}" controls playsinline preload="metadata"></video>`;
  if (md.type === 'audio') return voiceHTML(`data-mp="${esc(md.path)}"`, md.path);
  return `<button class="fileb" data-a="mfile" data-p="${esc(md.path)}" data-n="${esc(md.name || 'file')}"><span>📎</span><span class="fn"><b>${esc(md.name || 'File')}</b><small>${md.size ? fsize(md.size) : ''}</small></span></button>`;
}
async function forwardMsg(mid, to) {
  const m = msgById(mid); if (!m) throw new Error('missing');
  const row = { sender_id: S.user.id, receiver_id: to, body: m.t || '', forwarded: true };
  if (m.media) {
    const ext = m.media.path.split('.').pop() || 'bin', np = `${S.user.id}/${to}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { error: ce } = await sb.storage.from('chat-media').copy(m.media.path, np); if (ce) throw ce;
    Object.assign(row, { media_path: np, media_type: m.media.type, media_name: m.media.name, media_size: m.media.size });
  }
  const { error } = await sb.from('messages').insert(row); if (error) throw error;
}

/* ---------- people search, profiles, privacy ---------- */
async function loadPrivate() {
  const { data } = await sb.from('private_contacts').select('phone,allow_phone_search,allow_email_search').eq('user_id', S.user.id).maybeSingle();
  S.pc = data || { phone: null, allow_phone_search: false, allow_email_search: false };
}
async function savePrivate(patch) {
  const next = { ...S.pc, ...patch };
  const { error } = await sb.from('private_contacts').upsert({ user_id: S.user.id, phone: next.phone || null, allow_phone_search: !!next.allow_phone_search, allow_email_search: !!next.allow_email_search, updated_at: new Date().toISOString() });
  if (error) { toast('Could not save'); return false; }
  S.pc = next; return true;
}
function openSearch() {
  $('#over').innerHTML = `<div class="screen"><header><button class="ibtn flip" data-a="back" aria-label="Back">${I.back}</button>
    <input id="ps" type="search" placeholder="Name, @username, email or phone" aria-label="Search people" maxlength="60" style="flex:1" autocomplete="off"></header>
    <div class="setbody" id="pres"><div class="empty" style="padding:40px 24px">Search people by name or @username.<br><br>You can also find someone by their exact email or phone number, if they allowed it in their privacy settings.</div><div style="padding:6px 16px"><button class="chip" data-a="psearch">Search posts and #hashtags</button></div></div></div>`;
  setTimeout(() => $('#ps') && $('#ps').focus(), 50); paintSuggestList();
}
async function runSearch(q) {
  const box = $('#pres'); if (!box) return;
  q = q.trim();
  if (q.length < 2) { box.innerHTML = '<div class="empty" style="padding:40px 24px">Type at least 2 characters.</div>'; return; }
  box.innerHTML = '<div class="empty" style="padding:40px 24px">Searching...</div>';
  const { data, error } = await sb.rpc('search_people', { q });
  const cur = $('#ps'); if (!cur || cur.value.trim() !== q) return;
  if (error) { box.innerHTML = '<div class="empty" style="padding:40px 24px">Search failed. Try again.</div>'; return; }
  data.forEach(p => { S.pf[p.id] = Object.assign({}, S.pf[p.id], p); });
  box.innerHTML = data.length ? data.map(p => `<button class="thread" data-a="user" data-id="${p.id}">${avOf(p.id, 48)}<span class="tx"><b>${esc(p.display_name || 'Member')}</b><span class="l">${p.username ? '@' + esc(p.username) : ''}${p.country ? (p.username ? ' · ' : '') + esc(p.country) : ''}</span></span></button>`).join('')
    : '<div class="empty" style="padding:40px 24px">No one found.</div>';
}
async function openUser(id) {
  if (id === S.user.id) { closeSheet(); $('#over').innerHTML = ''; S.tab = 'me'; render(); refresh(); return; }
  closeSheet(); clearInterval(S.poll); S.openThread = null;
  await loadProfiles([id]);
  S.prof = { id, loading: true, rel: 'none', following: false, blocked: false, followers: 0, followingN: 0, postsN: 0, vids: [], pinned: [], posts: [], more: false, offset: 0 };
  S.profPosts = [];
  $('#over').innerHTML = `<div class="screen"><header><button class="ibtn flip" data-a="back" aria-label="Back">${I.back}</button><b class="ttl">${esc(nameOf(id))}</b><span style="flex:1"></span><button class="ibtn" data-a="pfmenu" data-id="${id}" aria-label="More options">${I.more}</button></header><div class="setbody" id="pbody"></div></div>`;
  paintProfile();
  loadProfileData(id, true);
}
async function loadProfileData(id, reset) {
  const me = S.user.id, P = S.prof; if (!P || P.id !== id) return;
  try {
    if (reset) {
      const pair = `and(requester_id.eq.${me},addressee_id.eq.${id}),and(requester_id.eq.${id},addressee_id.eq.${me})`;
      const [f, fr, bl, fc, fg, pc, vs] = await Promise.all([
        sb.from('follows').select('follower_id', { count: 'exact', head: true }).eq('follower_id', me).eq('following_id', id),
        sb.from('friendships').select('requester_id,addressee_id,status').or(pair).maybeSingle(),
        sb.from('blocks').select('blocked_id', { count: 'exact', head: true }).eq('blocker_id', me).eq('blocked_id', id),
        sb.from('follows').select('follower_id', { count: 'exact', head: true }).eq('following_id', id),
        sb.from('follows').select('following_id', { count: 'exact', head: true }).eq('follower_id', id),
        sb.from('posts').select('id', { count: 'exact', head: true }).eq('user_id', id),
        sb.from('videos').select('id,video_url,views').eq('user_id', id).order('created_at', { ascending: false }).limit(9)
      ]);
      if (S.prof !== P) return;
      P.following = (f.count || 0) > 0; P.blocked = (bl.count || 0) > 0; P.following ? S.following.add(id) : S.following.delete(id);
      const row = fr.data; P.rel = !row ? 'none' : row.status === 'accepted' ? 'friends' : row.requester_id === me ? 'sent' : 'received';
      P.followers = fc.count || 0; P.followingN = fg.count || 0; P.postsN = pc.count || 0;
      P.vids = (vs.data || []).filter(v => safeUrl(v.video_url));
      const pin = await sb.from('posts').select(POSTCOLS).eq('user_id', id).not('pinned_at', 'is', null).order('pinned_at', { ascending: false });
      P.pinned = await hydratePosts(pin.data || []); P.posts = []; P.offset = 0;
    }
    const r = await sb.from('posts').select(POSTCOLS).eq('user_id', id).is('pinned_at', null).order('created_at', { ascending: false }).range(P.offset, P.offset + 19);
    const rows = r.data || [];
    P.more = rows.length === 20; P.offset += rows.length;
    P.posts = P.posts.concat(await hydratePosts(rows)); if (P.offset === rows.length) P.posts = mergeCollab(P.posts, await collabPosts(id));
    if (S.prof !== P) return;
    S.profPosts = [...P.pinned, ...P.posts];
  } catch (e) { toast('Could not load this profile'); }
  if (S.prof === P) { P.loading = false; paintProfile(); }
}
function paintProfile() {
  const b = $('#pbody'), P = S.prof; if (!b || !P) return;
  const top = b.scrollTop, id = P.id, pr = S.pf[id] || {};
  let acts = '';
  if (!P.loading) {
    if (P.blocked) acts = `<div style="padding:0 16px 12px"><div class="note">You blocked this person. They cannot see your posts or message you.</div><button class="btn alt" data-a="unblock" data-id="${id}">Unblock</button></div>`;
    else {
      const fr = { none: ['fadd', 'Add friend', ''], sent: ['fcancel', 'Request sent', 'alt'], received: ['fyes', 'Accept request', ''], friends: ['funf', 'Friends', 'alt'] }[P.rel];
      acts = `<div style="padding:0 16px 12px"><div class="row2" style="grid-template-columns:1fr 1fr;margin-top:0">
        <button class="btn ${P.following ? 'alt' : ''}" data-a="pfollow" data-id="${id}">${P.following ? 'Following' : (S.requested.has(id) ? 'Requested' : 'Follow')}</button>
        <button class="btn ${fr[2]}" data-a="${fr[0]}" data-id="${id}">${fr[1]}</button></div>
        <div style="display:grid;grid-template-columns:${P.rel === 'received' ? '1fr 1fr' : '1fr'};gap:10px;margin-top:10px"><button class="btn alt" data-a="dm" data-id="${id}">Message</button>${P.rel === 'received' ? `<button class="btn alt" data-a="fno" data-id="${id}">Decline</button>` : ''}</div><button class="btn alt" data-a="gift" data-id="${id}" data-t="profile" style="margin-top:10px">🎁 Send a gift</button></div>`;
    }
  }
  if (pr.is_locked && !P.following && id !== S.user.id && !P.loading && !P.blocked) acts += '<div style="padding:0 16px 12px"><div class="note">🔒 This account is private. Name, photo and bio are public. Send a follow request to see posts, videos and stories.</div></div>';
  const all = [...P.pinned, ...P.posts];
  b.innerHTML = `${bannerHTML(pr)}<div class="pcenter"><button class="avbtn" data-a="avview" data-id="${id}" aria-label="View profile photo">${avOf(id, 88)}</button><div class="big" style="margin-top:10px">${esc(pr.display_name || 'Member')}${vBadge(id)}</div>
      <div class="ls">${pr.username ? '@' + esc(pr.username) : ''}${pr.country ? (pr.username ? ' · ' : '') + esc(pr.country) : ''}</div>
      ${pr.bio ? `<p style="margin-top:10px;white-space:pre-wrap">${esc(pr.bio)}</p>` : ''}${linksHTML(pr)}</div><div style="text-align:center;padding-bottom:6px"><button class="chip" data-a="store" data-id="${id}">🏪 Shop</button>${S.isAdmin ? `<button class="chip" data-a="verify" data-id="${id}">${(S.pf[id] || {}).verified ? 'Remove verified badge' : '✔ Verify this account'}</button>` : ''}</div>${hlStrip(id)}
    <div class="stats" style="justify-content:center"><div><b>${P.postsN}</b><span>Posts</span></div><button data-a="flist" data-id="${id}" data-k="followers"><b>${P.followers}</b><span>Followers</span></button><button data-a="flist" data-id="${id}" data-k="following"><b>${P.followingN}</b><span>Following</span></button></div>
    ${acts}
    ${ptabs(P.tab || 'posts')}
    <div id="pposts">${P.loading ? '<div class="empty" style="padding:30px">Loading...</div>' : all.length ? (P.tab === 'photos' ? mediaGrid(all, 'image') : P.tab === 'videos' ? vgridHTML(P.vids) + mediaGrid(all, 'video') : all.map(postCard).join('')) : `<div class="empty" style="padding:30px 20px">${P.blocked ? '' : 'No posts to show.'}</div>`}</div>
    ${P.more && !P.loading ? `<div style="padding:12px 16px"><button class="btn alt" data-a="pmore" data-id="${id}">Load more</button></div>` : ''}`;
  b.scrollTop = top;
}
async function friendAdd(id) {
  const { error } = await sb.from('friendships').insert({ requester_id: S.user.id, addressee_id: id, status: 'pending' });
  if (error) return toast('Could not send request');
  if (S.prof && S.prof.id === id) { S.prof.rel = 'sent'; paintProfile(); }
  toast('Friend request sent');
}
async function friendEnd(id, msg) {
  const me = S.user.id;
  const { error } = await sb.from('friendships').delete().or(`and(requester_id.eq.${me},addressee_id.eq.${id}),and(requester_id.eq.${id},addressee_id.eq.${me})`);
  if (error) return toast('Could not update');
  S.reqs = S.reqs.filter(x => x !== id);
  if (S.prof && S.prof.id === id) { S.prof.rel = 'none'; paintProfile(); } else if (S.tab === 'alerts' && !$('#over').innerHTML) render(true);
  if (msg) toast(msg);
}
async function friendAccept(id) {
  const { error } = await sb.from('friendships').update({ status: 'accepted' }).eq('requester_id', id).eq('addressee_id', S.user.id);
  if (error) return toast('Could not accept');
  S.reqs = S.reqs.filter(x => x !== id);
  if (S.prof && S.prof.id === id) { S.prof.rel = 'friends'; paintProfile(); } else if (S.tab === 'alerts' && !$('#over').innerHTML) render(true);
  toast('You are now friends');
}
async function blockUser(id) {
  if (!confirm('Block this person? They will not be able to see your posts, message you, or follow you.')) return;
  const { error } = await sb.rpc('block_user', { target: id });
  if (error) return toast('Could not block');
  closeSheet();
  if (S.prof && S.prof.id === id) { Object.assign(S.prof, { blocked: true, rel: 'none', following: false, pinned: [], posts: [], more: false }); S.profPosts = []; paintProfile(); }
  else { try { await loadFeed(); } catch (e) {} repaint(); }
  toast('Blocked');
}
async function openSaved() {
  $('#over').innerHTML = `<div class="screen"><header><button class="ibtn flip" data-a="back" aria-label="Back">${I.back}</button><b class="ttl">Saved posts</b></header><div class="setbody"><div id="spl"><div class="empty" style="padding:40px">Loading...</div></div></div></div>`;
  try {
    const { data } = await sb.from('saved_posts').select('post_id').eq('user_id', S.user.id).order('created_at', { ascending: false }).limit(50);
    const ids = (data || []).map(x => x.post_id); let list = [];
    if (ids.length) { const r = await sb.from('posts').select(POSTCOLS).in('id', ids); const hy = await hydratePosts(r.data || []); list = ids.map(i => hy.find(p => p.id === i)).filter(Boolean); }
    S.savedList = list;
  } catch (e) { S.savedList = []; toast('Could not load saved posts'); }
  paintSaved();
}
function paintSaved() {
  const b = $('#spl'); if (!b) return;
  b.innerHTML = S.savedList.length ? S.savedList.map(postCard).join('') : '<div class="empty" style="padding:50px 24px">No saved posts yet.<br>Tap the bookmark on a post to save it.</div>';
}
async function openBlocked() {
  $('#over').innerHTML = `<div class="screen"><header><button class="ibtn flip" data-a="back" aria-label="Back">${I.back}</button><b class="ttl">Blocked users</b></header><div class="setbody" id="bl"><div class="empty" style="padding:40px">Loading...</div></div></div>`;
  const { data } = await sb.from('blocks').select('blocked_id').eq('blocker_id', S.user.id);
  const ids = (data || []).map(x => x.blocked_id); await loadProfiles(ids);
  const box = $('#bl'); if (!box) return;
  box.innerHTML = ids.length ? ids.map(id => `<div class="reqrow">${avOf(id, 46)}<div class="tx"><b>${esc(nameOf(id))}</b></div><button class="btn alt sm2" data-a="unblock2" data-id="${id}">Unblock</button></div>`).join('') : '<div class="empty" style="padding:50px 24px">You have not blocked anyone.</div>';
}

/* ---------- viewer, taps, sharing, mentions, multi-upload ---------- */
function bubble(x, t) {
  const cls = 'bub' + (x.me ? ' me' : '');
  if (x.del) return `<div class="${cls} del">Message deleted</div>`;
  const sm = !x.media && SHARE_RE.exec(x.t || '');
  let inner = '';
  if (x.reply) { const r = t && t.msgs.find(y => y.id === x.reply); inner += `<div class="quote">${r ? esc(msgPreview(r).slice(0, 120)) : 'Original message'}</div>`; }
  if (x.fwd) inner += '<div class="fwd">Forwarded</div>';
  if (x.media) inner += mediaBubble(x.media);
  if (sm) inner += `<button class="sharecardb" data-a="openshared" data-k="${sm[1].toLowerCase()}" data-id="${sm[2]}"><span><b>${shareLabel(sm[1])}</b><br><small>Tap to open</small></span></button>`;
  else if (x.t) inner += `<div class="bt clamp${S.xp.has('m' + x.id) ? ' open' : ''}" data-xk="m${x.id}">${fmtText(txShow('m' + x.id, x.t))}</div>${txLink('m' + x.id, x.t)}`;
  const core = `<div class="${cls}"${x.id ? ` data-a="mmenu" data-id="${x.id}"` : ''}>${inner}<small class="meta">${x.ed ? 'edited · ' : ''}${hm(x.at)}${x.me ? tickHTML(x) : ''}</small>${mrxChips(t, x)}</div>`;
  if (x.me || !t) return core;
  return `<div class="mrow">${avOf(t.id, 30)}<div class="mcol"><div class="gn">${esc(nameOf(t.id))}</div>${core}</div></div>`;
}
function openViewer(items, idx, dl) {
  if (!items || !items.length) return;
  S.viewer = { items, idx, dl };
  $('#viewer').innerHTML = `<div class="vwtop"><button class="vwb" data-a="vclose" aria-label="Close">${I.x}</button><span id="vwc">${idx + 1} / ${items.length}</span>${dl ? `<button class="vwb" data-a="vdl" aria-label="Save to phone">${I.download}</button>` : '<span style="width:44px"></span>'}</div>
    <div class="vwrail" id="vwr">${items.map(it => `<div class="vwi">${it.type === 'video' ? `<video src="${esc(it.url)}" controls playsinline></video>` : `<img src="${esc(it.url)}" alt="">`}</div>`).join('')}</div>`;
  $('#viewer').classList.add('open');
  const r = $('#vwr'); r.scrollLeft = idx * r.clientWidth;
}
function closeViewer() { const v = $('#viewer'); v.querySelectorAll('video').forEach(x => x.pause()); v.classList.remove('open'); v.innerHTML = ''; S.viewer = null; }
async function downloadMedia(it) {
  try {
    toast('Saving...');
    const r = await fetch(it.url); if (!r.ok) throw new Error('fetch');
    const blob = await r.blob();
    const ext = (it.url.split('?')[0].split('.').pop() || '') || (it.type === 'video' ? 'mp4' : 'jpg');
    const name = 'kihelp-' + Date.now() + '.' + ext, file = new File([blob], name, { type: blob.type });
    const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (ios && navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file] }); return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000); toast('Saved to your downloads');
  } catch (e) {
    if (e && e.name === 'AbortError') return;
    window.open(it.url, '_blank'); toast('Press and hold the file to save it');
  }
}
function heartPop(x, y) {
  const el = document.createElement('div'); el.className = 'hpop'; el.style.left = x + 'px'; el.style.top = y + 'px'; el.innerHTML = I.heartfill;
  document.body.appendChild(el); setTimeout(() => el.remove(), 800);
}
let lastTap = { t: 0, el: null }, tapTimer;
document.addEventListener('click', e => {
  const d = e.target.closest('[data-dt]'); if (!d) return;
  const inner = e.target.closest('[data-a]'); if (inner && inner !== d) return;
  const now = Date.now();
  if (lastTap.el === d && now - lastTap.t < 320) { clearTimeout(tapTimer); lastTap = { t: 0, el: null }; doubleTap(d, e); return; }
  lastTap = { t: now, el: d }; tapTimer = setTimeout(() => singleTap(d), 300);
});
function doubleTap(d, e) {
  const k = d.dataset.dt, id = d.dataset.id;
  if (k === 'v') { const v = S.videos.find(x => x.id === id); if (v) { ACT.vlike(id); if (v.liked) heartPop(e.clientX, e.clientY); } }
  else { const p = findPost(id); if (p) { ACT.like(id); if (p.liked) heartPop(e.clientX, e.clientY); } }
}
function singleTap(d) {
  const k = d.dataset.dt;
  if (k === 'p') { const pit = d.closest ? d.closest('.pit') : null; if (pit && pit.querySelector('.ptag') && !pit.classList.contains('showtags')) { pit.classList.add('showtags'); clearTimeout(pit._tt); pit._tt = setTimeout(() => pit.classList.remove('showtags'), 5000); } else { const p = findPost(d.dataset.id); if (p) openViewer(p.media, +d.dataset.i || 0, p.dl); } }
  else if (k === 'v') { const v = document.querySelector(`video[data-vid="${d.dataset.id}"]`); if (v) ACT.vtoggle(d.dataset.id, v); }
  else if (k === 'pt') { const sm = d.nextElementSibling; if (sm && sm.classList && sm.classList.contains('seemore')) sm.click(); }
}
document.addEventListener('scroll', e => {
  const t = e.target; if (!t || !t.classList) return;
  const i = Math.round(Math.abs(t.scrollLeft) / (t.clientWidth || 1)), n = t.children ? t.children.length : 0;
  if (t.classList.contains('rail')) { const c = t.parentElement.querySelector('.pcount'); if (c) c.textContent = (i + 1) + ' / ' + n; const dd = t.parentElement.nextElementSibling; if (dd && dd.classList.contains('pdots')) [].slice.call(dd.children).forEach((d, k) => d.classList.toggle('on', k === i)); }
  else if (t.id === 'vwr') { const c = $('#vwc'); if (c) c.textContent = (i + 1) + ' / ' + n; if (S.viewer) S.viewer.idx = i; }
}, true);

async function openPost(id) {
  closeSheet(); clearInterval(S.poll); S.openThread = null; S.prof = null;
  $('#over').innerHTML = `<div class="screen"><header><button class="ibtn flip" data-a="back" aria-label="Back">${I.back}</button><b class="ttl">Post</b></header><div class="setbody" id="onep"><div class="empty" style="padding:40px">Loading...</div></div></div>`;
  try {
    const { data } = await sb.from('posts').select(POSTCOLS).eq('id', +id).maybeSingle();
    if (!data) { const b = $('#onep'); if (b) b.innerHTML = '<div class="empty" style="padding:50px 24px">This post is not available.<br>It may have been deleted or made private.</div>'; return; }
    S.onePost = await hydratePosts([data]); paintOne();
  } catch (e) { const b = $('#onep'); if (b) b.innerHTML = '<div class="empty" style="padding:50px 24px">Could not load this post.</div>'; }
}
function paintOne() { const b = $('#onep'); if (b) b.innerHTML = S.onePost.map(postCard).join(''); }

async function openShare(kind, id) {
  S.share = { kind, id };
  const fw = kind === 'msg', gi = kind === 'group', gs = kind === 'post' || kind === 'video';
  sheet(`<h2>${fw ? 'Forward to' : gi ? 'Invite to group' : 'Share'}</h2>
    ${kind === 'post' ? `<button class="optrow" data-a="repost" data-id="${id}">🔁 Repost to my profile</button>` : ''}
    <button class="optrow" data-a="copylink" data-k="${kind}" data-id="${id}">🔗 Copy link</button>
    ${fw ? '' : `<button class="optrow" data-a="shext">${gi ? 'Share link outside KiHelp' : 'Share outside KiHelp'} ${I.share}</button>
    <div class="lbl" style="padding:14px 4px 6px">Send to someone on KiHelp</div>`}
    <input id="shq" placeholder="Search name or @username" maxlength="60" autocomplete="off">
    <div id="shl"><div class="ls" style="padding:12px 4px">Loading...</div></div>
    ${gs ? '<div class="lbl" style="padding:14px 4px 6px">Send to a group</div><div id="shg"><div class="ls" style="padding:8px 4px">Loading...</div></div>' : ''}`);
  try {
    const me = S.user.id;
    if (!S.ready.chat) await loadThreads().catch(() => {});
    const f = await sb.from('follows').select('following_id').eq('follower_id', me).limit(30);
    const ids = [...new Set([...S.threads.map(t => t.id), ...(f.data || []).map(x => x.following_id)])].filter(x => x !== me).slice(0, 40);
    await loadProfiles(ids); paintShareList(ids);
  } catch (e) { paintShareList([]); }
  if (gs) { try { if (!S.myGroups) await loadMyGroups(); paintShareGroups(); } catch (e) { const b = $('#shg'); if (b) b.innerHTML = '<div class="ls">Could not load your groups.</div>'; } }
}
function paintShareGroups() {
  const b = $('#shg'); if (!b) return;
  const list = (S.myGroups || []).filter(m => m.status === 'active');
  b.innerHTML = list.length ? list.map(m => `<div class="reqrow" style="padding-inline:0">${gav(m.g, 42)}<div class="tx"><b>${esc(m.g.name)}</b></div><button class="btn sm2" data-a="shgsend" data-id="${m.group_id}">Send</button></div>`).join('') : '<div class="ls" style="padding:8px 4px">You are not in any group yet.</div>';
}
function paintShareList(ids) {
  const b = $('#shl'); if (!b) return;
  b.innerHTML = ids.length ? ids.map(id => `<div class="reqrow" style="padding-inline:0">${avOf(id, 42)}<div class="tx"><b>${esc(nameOf(id))}</b>${S.pf[id] && S.pf[id].username ? `<div class="ls">@${esc(S.pf[id].username)}</div>` : ''}</div><button class="btn sm2" data-a="shsend" data-id="${id}">Send</button></div>`).join('') : '<div class="ls" style="padding:12px 4px">No people yet. Search above, or follow someone first.</div>';
}
let shTimer;
document.addEventListener('input', e => {
  if (e.target.id !== 'shq') return;
  clearTimeout(shTimer); const q = e.target.value.trim();
  shTimer = setTimeout(async () => {
    if (q.length < 2) return;
    const { data } = await sb.rpc('search_people', { q });
    if (!$('#shq') || $('#shq').value.trim() !== q) return;
    (data || []).forEach(p => { S.pf[p.id] = Object.assign({}, S.pf[p.id], p); });
    paintShareList((data || []).map(p => p.id).filter(i => i !== S.user.id));
  }, 350);
});

async function saveMentions(text, postId) {
  const names = [...new Set((text.match(/(?:^|\s)@([a-z0-9_]{3,20})(?![a-z0-9_])/gi) || []).map(m => m.trim().slice(1).toLowerCase()))].slice(0, 10);
  if (!names.length) return;
  try {
    const { data } = await sb.from('profiles').select('id,username').in('username', names);
    const rows = (data || []).filter(p => p.id !== S.user.id).map(p => ({ mentioned_id: p.id, author_id: S.user.id, post_id: postId }));
    if (rows.length) await sb.from('mentions').insert(rows);
  } catch (e) {}
}
let mTimer;
function hideMbar() { const b = $('#mbar'); if (b) b.remove(); }
document.addEventListener('input', e => {
  const el = e.target; if (!el.matches || !el.matches('[data-mention]')) return;
  const pos = el.selectionStart || 0, m = el.value.slice(0, pos).match(/(^|\s)@([a-z0-9_]{2,20})$/i);
  clearTimeout(mTimer);
  if (!m) { hideMbar(); return; }
  const q = m[2];
  mTimer = setTimeout(async () => {
    const { data } = await sb.rpc('search_people', { q });
    const list = (data || []).filter(p => p.username && p.id !== S.user.id).slice(0, 6);
    hideMbar(); if (!list.length) return;
    list.forEach(p => { S.pf[p.id] = Object.assign({}, S.pf[p.id], p); });
    const bar = document.createElement('div'); bar.id = 'mbar'; bar.className = 'mbar';
    bar.innerHTML = list.map(p => `<button type="button" data-a="mpick" data-id="${esc(p.username)}">${avOf(p.id, 28)}<span>@${esc(p.username)}</span></button>`).join('');
    (el.closest('.cin') || el).insertAdjacentElement('afterend', bar); S.mEl = el; S.mPos = pos;
  }, 250);
});
function renderThumbs() {
  const box = $('#thumbs'); if (!box) return;
  box.innerHTML = S.drafts.map((d, i) => `<div class="th">${d.type === 'audio' ? '<span class="thaud">🎤</span>' : d.type === 'video' ? `<video src="${d.prev}" muted playsinline preload="metadata"></video>` : `<img src="${d.prev}" alt="">`}${d.type === 'image' ? `<button class="thed" data-a="edth" data-id="${i}" aria-label="Edit photo">✎</button>` : ''}<button data-a="rmth" data-id="${i}" aria-label="Remove">${I.x}</button></div>`).join('');
  const t = $('#addtxt'); if (t) t.textContent = S.drafts.length ? 'Add more (' + S.drafts.length + '/10)' : 'Add photos or videos';
}
function bindMulti() {
  const f = $('#files'); if (!f) return;
  f.onchange = () => {
    for (const file of [...f.files]) {
      if (S.drafts.length >= 10) { toast('You can add up to 10 files'); break; }
      const isV = file.type.startsWith('video');
      if (!isV && !file.type.startsWith('image/')) { toast('Only photos and videos'); continue; }
      if (isV && file.size > MAXV) { toast('A video is over 50 MB and was skipped'); continue; }
      S.drafts.push({ file, type: isV ? 'video' : 'image', prev: URL.createObjectURL(file) });
    }
    f.value = ''; renderThumbs();
  };
}

/* ---------- reactions, follow lists ---------- */
async function setReaction(p, r) {
  if (r && p.allowed && !p.allowed.includes(r)) return toast('That reaction is not allowed on this post');
  const snap = { react: p.react, liked: p.liked, likes: p.likes, rxs: { ...p.rxs } }, prev = p.react;
  if (prev) p.rxs[prev] = Math.max(0, (p.rxs[prev] || 0) - 1);
  if (r) p.rxs[r] = (p.rxs[r] || 0) + 1;
  p.react = r; p.liked = !!r; p.likes = Object.values(p.rxs).reduce((a, b) => a + b, 0);
  repaint();
  let error = null;
  if (prev) ({ error } = await sb.from('post_likes').delete().eq('post_id', p.id).eq('user_id', S.user.id));
  if (!error && r) ({ error } = await sb.from('post_likes').insert({ post_id: p.id, user_id: S.user.id, reaction: r }));
  if (error) { Object.assign(p, snap); repaint(); toast('Could not update your reaction'); }
}
function showReactBar(btn) {
  const old = $('#rxbar'); if (old) old.remove();
  const id = btn.dataset.id, p = findPost(id), list = RXLIST.filter(e => !p || !p.allowed || p.allowed.includes(e));
  if (!list.length) return toast('Reactions are turned off for this post');
  const r = btn.getBoundingClientRect(), bar = document.createElement('div'); bar.id = 'rxbar'; bar.className = 'rxbar';
  bar.innerHTML = list.map(e => `<button data-a="react" data-id="${id}" data-r="${e}" aria-label="${e}">${e}</button>`).join('');
  document.body.appendChild(bar);
  const w = bar.offsetWidth; bar.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left)) + 'px'; bar.style.top = Math.max(8, r.top - bar.offsetHeight - 8) + 'px';
}
async function rxWho(id, emoji) {
  const { data } = await sb.from('post_likes').select('user_id').eq('post_id', +id).eq('reaction', emoji).limit(100);
  const ids = (data || []).map(x => x.user_id); await loadProfiles(ids);
  sheet(`<h2>${emoji} ${ids.length}</h2>${ids.length ? ids.map(u => `<div class="reqrow" style="padding-inline:0">${avOf(u, 40)}<div class="tx"><b>${esc(nameOf(u))}</b></div></div>`).join('') : '<div class="ls">No one yet.</div>'}`);
}
document.addEventListener('pointerdown', e => {
  const b = e.target.closest('[data-a="like"],[data-a="rxtap"],[data-a="clike"],[data-a="vclike"]'); if (!b) return;
  S.lpFired = false; clearTimeout(S.lpT);
  S.lpT = setTimeout(() => { S.lpFired = true; if (b.dataset.a === 'like') showReactBar(b); else if (b.dataset.a === 'clike' || b.dataset.a === 'vclike') showCReactBar(b); else rxWho(b.dataset.id, b.dataset.e); }, 450);
});
['pointerup', 'pointercancel', 'scroll'].forEach(ev => document.addEventListener(ev, () => clearTimeout(S.lpT), true));
document.addEventListener('contextmenu', e => { if (e.target.closest('[data-a="like"],[data-a="rxtap"],[data-a="clike"],[data-a="vclike"]')) e.preventDefault(); });
function paintRxEdit() {
  const E = S.rxEdit; if (!E) return;
  sheet(`<h2>Allowed reactions</h2><p class="ls" style="margin-bottom:8px">People can only react with the emojis you pick.</p><div class="rxpick">${RXLIST.map(e => `<button class="${E.sel.has(e) ? 'on' : ''}" data-a="rxsel" data-e="${e}">${e}</button>`).join('')}</div><div class="dots" style="margin:12px 0"><button class="chip" data-a="rxall">All</button><button class="chip" data-a="rxnone">None</button></div><button class="btn" data-a="rxsave">Save</button>`);
}

function syncFollowUI(id) {
  const f = S.following.has(id);
  document.querySelectorAll(`.fchip[data-id="${id}"]`).forEach(b => { if (f) b.remove(); });
  document.querySelectorAll(`.vplus[data-id="${id}"]`).forEach(b => { if (f) b.remove(); });
  document.querySelectorAll(`.fbtn[data-id="${id}"]`).forEach(b => { b.textContent = f ? 'Following' : 'Follow'; b.classList.toggle('alt', f); });
  if (S.prof && S.prof.id === id) { S.prof.following = f; paintProfile(); }
  if ($('#fl')) paintFollowList();
}
async function openFollowList(uid, kind) {
  S.prof = null;
  $('#over').innerHTML = `<div class="screen"><header><button class="ibtn flip" data-a="back" aria-label="Back">${I.back}</button><b class="ttl">${kind === 'followers' ? 'Followers' : 'Following'}</b></header><div class="setbody" id="fl"><div class="empty" style="padding:40px">Loading...</div></div></div>`;
  try {
    const col = kind === 'followers' ? 'follower_id' : 'following_id', fil = kind === 'followers' ? 'following_id' : 'follower_id';
    const { data, error } = await sb.from('follows').select(col + ',created_at').eq(fil, uid).order('created_at', { ascending: false }).limit(200);
    if (error) throw error;
    const ids = (data || []).map(x => x[col]); await loadProfiles(ids);
    S.fl = { uid, kind, ids }; paintFollowList();
  } catch (e) { const b = $('#fl'); if (b) b.innerHTML = '<div class="empty" style="padding:40px">Could not load this list.</div>'; }
}
function paintFollowList() {
  const b = $('#fl'), L = S.fl; if (!b || !L) return;
  b.innerHTML = L.ids.length ? L.ids.map(id => `<div class="reqrow"><button data-a="user" data-id="${id}" style="display:flex;gap:10px;align-items:center;flex:1;min-width:0">${avOf(id, 46)}<span class="tx"><b>${esc(nameOf(id))}</b>${S.pf[id] && S.pf[id].username ? `<span class="ls" style="display:block">@${esc(S.pf[id].username)}</span>` : ''}</span></button>${id === S.user.id ? '' : `<button class="btn sm2 ${S.following.has(id) ? 'alt' : ''}" data-a="qfollow" data-id="${id}">${S.following.has(id) ? 'Following' : 'Follow'}</button>`}</div>`).join('')
    : `<div class="empty" style="padding:50px 24px">${L.kind === 'followers' ? 'No followers yet.' : 'Not following anyone yet.'}</div>`;
}

/* ---------- stories, short-video strip, image editor ---------- */
const afterBg = () => { if (S.tab === 'home' && !$('#over').innerHTML) render(true); };
async function loadStories() {
  const { data, error } = await sb.from('stories').select('id,user_id,kind,media_url,text,bg,caption,poll_q,poll_a,poll_b,question,visibility,created_at,expires_at').gt('expires_at', new Date().toISOString()).order('created_at', { ascending: true }).limit(300);
  if (error) throw error;
  const items = (data || []).filter(s => s.kind === 'text' || safeUrl(s.media_url));
  const ids = items.map(s => s.id); let seen = new Set();
  if (ids.length) { const v = await sb.from('story_views').select('story_id').eq('user_id', S.user.id).in('story_id', ids); seen = new Set((v.data || []).map(x => x.story_id)); }
  await loadProfiles(items.map(s => s.user_id));
  const map = new Map();
  items.forEach(s => { if (!map.has(s.user_id)) map.set(s.user_id, { uid: s.user_id, items: [] }); map.get(s.user_id).items.push(Object.assign({}, s, { seen: seen.has(s.id) || s.user_id === S.user.id })); });
  const groups = [...map.values()].map(g => Object.assign(g, { unseen: g.items.some(i => !i.seen) }));
  const last = g => new Date(g.items[g.items.length - 1].created_at).getTime();
  S.stories = { mine: groups.find(g => g.uid === S.user.id) || null, others: groups.filter(g => g.uid !== S.user.id).sort((a, b) => (Number(b.unseen) - Number(a.unseen)) || (last(b) - last(a))) };
}
function storiesRow() {
  const st = S.stories, me = S.user.id;
  const add = `<button class="story" data-a="snew"><span class="ring add">${avOf(me, 56)}<i class="plusb">+</i></span>Add story</button>`;
  const mine = st.mine ? `<button class="story" data-a="sopen" data-id="${me}"><span class="ring">${avOf(me, 56)}</span>Your story</button>` : '';
  const others = st.others.map(g => `<button class="story" data-a="sopen" data-id="${g.uid}"><span class="ring ${g.unseen ? '' : 'seen'}">${avOf(g.uid, 56)}</span>${esc(nameOf(g.uid).split(' ')[0])}</button>`).join('');
  return `<div class="stories">${add}${liveItems()}${mine}${others}</div>`;
}
function videoStrip() {
  if (!S.videos.length) return '';
  const cards = S.videos.slice(0, 10).map(v => `<button class="vcard" data-a="watch" data-id="${v.id}" aria-label="Watch video">${S.saver ? `<div class="ph" style="--h:${hue(v.id)};position:absolute;inset:0"></div>` : `<video src="${esc(v.url)}#t=0.1" muted playsinline preload="metadata"></video>`}<span class="vcn">${esc(nameOf(v.uid))}</span><span class="vcv">${v.views} views</span></button>`).join('');
  return `<div class="vstrip"><h3 class="sub">Short videos</h3><div class="vrail">${cards}</div></div>`;
}
const storyGroups = () => [S.stories.mine, ...S.stories.others].filter(Boolean);
function openStory(uid, from) {
  const seq = storyGroups(), gi = seq.findIndex(g => g.uid === uid); if (gi < 0) return;
  const first = seq[gi].items.findIndex(i => !i.seen);
  S.sv = { seq, gi, ii: from != null ? from : Math.max(0, first), elapsed: 0, dur: 5000, paused: false, held: false };
  $('#story').classList.add('open'); showStoryItem();
}
function pauseStory(on) { const v = S.sv; if (!v) return; v.paused = on; const m = $('#svv'); if (m) { if (on) m.pause(); else m.play().catch(() => {}); } }
function showStoryItem() {
  const v = S.sv; if (!v) return;
  const g = v.seq[v.gi], it = g && g.items[v.ii]; if (!it) return closeStory();
  clearInterval(v.timer); v.it = it; v.elapsed = 0; v.dur = 5000; v.paused = false;
  const mine = g.uid === S.user.id, name = nameOf(g.uid);
  if (!mine && !it.seen) { it.seen = true; sb.from('story_views').insert({ story_id: it.id, user_id: S.user.id }).then(() => {}); g.unseen = g.items.some(i => !i.seen); }
  const bars = g.items.map((_, i) => `<span class="spb"><i data-pb="${i}" style="width:${i < v.ii ? 100 : 0}%"></i></span>`).join('');
  const body = it.kind === 'text' ? `<div class="sv-text bg-${esc(it.bg || 'teal')}">${esc(it.text)}</div>` : it.kind === 'video' ? `<video id="svv" src="${esc(it.media_url)}" playsinline autoplay></video>` : `<img id="svi" src="${esc(it.media_url)}" alt="">`;
  $('#story').innerHTML = `<div class="sv-wrap">
    <div class="sv-bars">${bars}</div>
    <div class="sv-head"><button class="svu" data-a="suser" data-id="${g.uid}">${avOf(g.uid, 36)}<b>${esc(name)}</b><small>${ago(it.created_at)}</small></button><span style="flex:1"></span><button class="ibtn svb" data-a="smenu" aria-label="More">${I.more}</button><button class="ibtn svb" data-a="sclose" aria-label="Close">${I.x}</button></div>
    <div class="sv-body">${body}</div>
    <div class="sv-zone l" data-a="sprev"></div><div class="sv-zone r" data-a="snext"></div>
    ${it.caption ? `<div class="sv-cap">${esc(it.caption)}</div>` : ''}
    ${it.question ? `<div class="sv-q"><b>${esc(it.question)}</b>${mine ? '<small>Answers arrive in your messages</small>' : '<div class="sv-qa"><input id="sqa" maxlength="300" placeholder="Type your answer"><button class="btn sm2" data-a="sqsend">Send</button></div>'}</div>` : ''}
    ${it.poll_q ? '<div class="sv-poll" id="svpoll"></div>' : ''}
    <div class="sv-foot">${mine ? `<button class="sv-views" data-a="sviews">👁 <span id="svc">...</span> views</button>` : `<div class="sv-rx">${['❤️', '😂', '😮', '😢', '👏', '🔥'].map(e => `<button data-a="sreact" data-e="${e}">${e}</button>`).join('')}</div><div class="sv-reply"><input id="sri" maxlength="500" placeholder="Reply to ${esc(name)}..."><button class="send" data-a="srsend" aria-label="Send reply">${I.send}</button></div>`}</div></div>`;
  const vid = $('#svv'), img = $('#svi');
  if (vid) { vid.onloadedmetadata = () => { v.dur = Math.min(60000, Math.max(1500, vid.duration * 1000)); }; vid.onended = () => storyNext(); }
  if (img) img.onload = () => { v.elapsed = 0; };
  v.timer = setInterval(() => {
    if (S.sv !== v || v.paused) return;
    if (vid && vid.currentTime) v.elapsed = vid.currentTime * 1000; else v.elapsed += 50;
    const bar = document.querySelector(`[data-pb="${v.ii}"]`); if (bar) bar.style.width = Math.min(100, v.elapsed / v.dur * 100) + '%';
    if (v.elapsed >= v.dur) storyNext();
  }, 50);
  storyExtras(it);
}
function storyNext() {
  const v = S.sv; if (!v) return; const g = v.seq[v.gi];
  if (v.ii < g.items.length - 1) { v.ii++; showStoryItem(); }
  else if (v.gi < v.seq.length - 1) { v.gi++; v.ii = Math.max(0, v.seq[v.gi].items.findIndex(i => !i.seen)); showStoryItem(); }
  else closeStory();
}
function storyPrev() {
  const v = S.sv; if (!v) return;
  if (v.ii > 0) { v.ii--; showStoryItem(); } else if (v.gi > 0) { v.gi--; v.ii = v.seq[v.gi].items.length - 1; showStoryItem(); } else showStoryItem();
}
function closeStory() {
  const v = S.sv; if (v) clearInterval(v.timer); S.sv = null;
  const s = $('#story'); s.querySelectorAll('video').forEach(x => x.pause()); s.classList.remove('open'); s.innerHTML = ''; afterBg();
}
async function storyExtras(it) {
  try {
    if (it.poll_q) { const { data } = await sb.from('story_votes').select('choice,user_id').eq('story_id', it.id); it.votes = data || []; paintPoll(it); }
    if (it.user_id === S.user.id) { const { data } = await sb.from('story_views').select('user_id,created_at').eq('story_id', it.id).order('created_at', { ascending: false }); it.viewers = data || []; const c = $('#svc'); if (c && S.sv && S.sv.it === it) c.textContent = it.viewers.length; }
  } catch (e) {}
}
function paintPoll(it) {
  const box = $('#svpoll'); if (!box || !S.sv || S.sv.it !== it) return;
  const votes = it.votes || [], mv = votes.find(x => x.user_id === S.user.id), n1 = votes.filter(x => x.choice === 1).length, n2 = votes.filter(x => x.choice === 2).length, tot = n1 + n2;
  const show = mv || it.user_id === S.user.id, pc = n => tot ? Math.round(n / tot * 100) : 0;
  const opt = (c, label, n) => show ? `<div class="po r ${mv && mv.choice === c ? 'mine' : ''}"><i style="width:${pc(n)}%"></i><span>${esc(label)}</span><b>${pc(n)}%</b></div>` : `<button class="po" data-a="svote" data-c="${c}">${esc(label)}</button>`;
  box.innerHTML = `<div class="pq">${esc(it.poll_q)}</div>${opt(1, it.poll_a, n1)}${opt(2, it.poll_b, n2)}<small>${tot} vote${tot === 1 ? '' : 's'}</small>`;
}
async function storyDM(it, body) { const { error } = await sb.from('messages').insert({ sender_id: S.user.id, receiver_id: it.user_id, body }); return !error; }
document.addEventListener('pointerdown', e => {
  const z = e.target.closest('.sv-zone'); if (!z || !S.sv) return;
  S.sv.held = false; clearTimeout(S.sv.holdT);
  S.sv.holdT = setTimeout(() => { if (S.sv) { S.sv.held = true; pauseStory(true); } }, 220);
});
['pointerup', 'pointercancel'].forEach(ev => document.addEventListener(ev, () => { const v = S.sv; if (!v) return; clearTimeout(v.holdT); if (v.held) pauseStory(false); }));
document.addEventListener('focusin', e => { if (S.sv && e.target.id === 'sqa') pauseStory(true); });
document.addEventListener('focusout', e => { if (S.sv && e.target.id === 'sqa') pauseStory(false); });

/* story composer */
const BGS = ['teal', 'sunset', 'violet', 'night', 'forest', 'rose'];
function openStoryComposer() {
  S.sc = { kind: null, file: null, prev: null, text: '', bg: 'teal', caption: '', poll: null, qOn: false, question: '', vis: 'public' };
  $('#over').innerHTML = `<div class="screen"><header><button class="ibtn flip" data-a="scback" aria-label="Back">${I.back}</button><b class="ttl">New story</b></header><div class="setbody" id="scbody"></div>
    <input type="file" id="scf" accept="image/*,video/mp4,video/webm,video/quicktime" hidden><input type="file" id="scc" accept="image/*" capture="environment" hidden></div>`;
  ['scf', 'scc'].forEach(k => { $('#' + k).onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) storyPicked(f); }; });
  paintStoryComposer();
}
async function storyPicked(file) {
  const c = S.sc; if (!c) return;
  if (file.type.startsWith('video')) {
    if (file.size > MAXV) return toast('This video is over 50 MB');
    const prev = URL.createObjectURL(file), dur = await videoDuration(prev);
    if (isFinite(dur) && dur > 61) { URL.revokeObjectURL(prev); return toast('Story videos can be up to 60 seconds'); }
    if (c.prev) URL.revokeObjectURL(c.prev); Object.assign(c, { kind: 'video', file, prev });
  } else if (file.type.startsWith('image/')) {
    let f = file; if (file.type !== 'image/gif') f = (await editImage(file)) || file;
    if (c.prev) URL.revokeObjectURL(c.prev); Object.assign(c, { kind: 'photo', file: f, prev: URL.createObjectURL(f) });
  } else return toast('Choose a photo or video');
  paintStoryComposer();
}
function paintStoryComposer() {
  const c = S.sc, b = $('#scbody'); if (!c || !b) return;
  if (!c.kind) { b.innerHTML = `<div style="padding:16px;display:grid;gap:12px"><button class="btn" data-a="scpick" data-k="scf">📷 Photo or video</button><button class="btn alt" data-a="scpick" data-k="scc">📸 Take a photo</button><button class="btn alt" data-a="sctype">Aa Text story</button><div class="ls" style="text-align:center">Stories disappear after 24 hours.</div></div>`; return; }
  const prev = c.kind === 'text' ? `<div class="scprev sv-text bg-${c.bg}"><textarea id="sctext" maxlength="300" placeholder="Type your story">${esc(c.text)}</textarea></div>`
    : `<div class="scprev">${c.kind === 'video' ? `<video src="${c.prev}" controls playsinline muted></video>` : `<img src="${c.prev}" alt="">`}</div>`;
  b.innerHTML = `${prev}<div style="padding:0 16px 24px">
    ${c.kind === 'text' ? `<div class="dots" style="margin:8px 0 12px">${BGS.map(k => `<button class="dotb bg-${k} ${c.bg === k ? 'on' : ''}" data-a="scbg" data-id="${k}" aria-label="${k}"></button>`).join('')}</div>` : ''}
    ${c.kind === 'photo' ? `<button class="btn alt" style="margin:8px 0" data-a="sedit">Edit photo</button>` : ''}
    <div class="fld"><label for="sccap">Caption (optional)</label><input id="sccap" maxlength="200" value="${esc(c.caption)}"></div>
    <div class="fld"><label>Add to your story</label><div class="dots"><button class="chip ${c.poll ? 'on' : ''}" data-a="scpoll">Poll</button><button class="chip ${c.qOn ? 'on' : ''}" data-a="scq">Question</button></div></div>
    ${c.poll ? `<div class="fld"><input id="spq" maxlength="100" placeholder="Poll question" value="${esc(c.poll.q)}"><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px"><input id="spa" maxlength="40" placeholder="Option 1" value="${esc(c.poll.a)}"><input id="spb" maxlength="40" placeholder="Option 2" value="${esc(c.poll.b)}"></div></div>` : ''}
    ${c.qOn ? `<div class="fld"><input id="sqq" maxlength="100" placeholder="Ask your friends a question" value="${esc(c.question)}"></div>` : ''}
    <div class="fld"><label>Who can see it?</label><div class="seg">${[['public', 'Public'], ['friends', 'Friends']].map(([k, l]) => `<button class="${c.vis === k ? 'on' : ''}" data-a="scvis" data-id="${k}">${l}</button>`).join('')}</div></div>
    <button class="btn" id="scgo" data-a="sgo">Share story</button></div>`;
}
document.addEventListener('input', e => {
  const c = S.sc; if (!c) return; const id = e.target.id, v = e.target.value;
  if (id === 'sctext') c.text = v; else if (id === 'sccap') c.caption = v; else if (id === 'sqq') c.question = v;
  else if (c.poll && id === 'spq') c.poll.q = v; else if (c.poll && id === 'spa') c.poll.a = v; else if (c.poll && id === 'spb') c.poll.b = v;
});
async function publishStory() {
  const c = S.sc; if (!c || !c.kind) return;
  if (c.kind === 'text' && !c.text.trim()) return toast('Write something first');
  const poll = c.poll && c.poll.q.trim() && c.poll.a.trim() && c.poll.b.trim() ? c.poll : null;
  if (c.poll && !poll) return toast('Fill in the poll question and both options, or remove the poll');
  busy('#scgo', true, c.kind === 'text' ? '...' : 'Uploading...');
  let url = null;
  if (c.kind !== 'text') { try { url = (await uploadMedia(c.file)).url; } catch (e) { busy('#scgo', false, 'Share story'); return toast(upErr(e)); } }
  const row = { user_id: S.user.id, kind: c.kind, media_url: url, text: c.kind === 'text' ? c.text.trim() : null, bg: c.kind === 'text' ? c.bg : null, caption: c.caption.trim() || null, visibility: c.vis };
  if (poll) Object.assign(row, { poll_q: poll.q.trim(), poll_a: poll.a.trim(), poll_b: poll.b.trim() });
  if (c.qOn && c.question.trim()) row.question = c.question.trim();
  const { error } = await sb.from('stories').insert(row);
  if (error) { busy('#scgo', false, 'Share story'); return toast('Could not share your story'); }
  if (c.prev) URL.revokeObjectURL(c.prev); S.sc = null; $('#over').innerHTML = '';
  try { await loadStories(); } catch (e) {} render(true); toast('Story shared');
}

/* image editor: crop, rotate, filters, brightness and contrast */
function pix(d, p) {
  const b = p.b || 1, c = p.c || 1, s = p.s == null ? 1 : p.s, g = p.gray || 0, se = p.sepia || 0, t = p.tint || [1, 1, 1];
  for (let i = 0; i < d.length; i += 4) {
    let r = d[i], gg = d[i + 1], bl = d[i + 2];
    if (se) { const tr2 = .393 * r + .769 * gg + .189 * bl, tg = .349 * r + .686 * gg + .168 * bl, tb = .272 * r + .534 * gg + .131 * bl; r += (tr2 - r) * se; gg += (tg - gg) * se; bl += (tb - bl) * se; }
    if (g) { const l = .299 * r + .587 * gg + .114 * bl; r += (l - r) * g; gg += (l - gg) * g; bl += (l - bl) * g; }
    if (s !== 1) { const l2 = .299 * r + .587 * gg + .114 * bl; r = l2 + (r - l2) * s; gg = l2 + (gg - l2) * s; bl = l2 + (bl - l2) * s; }
    r *= t[0] * b; gg *= t[1] * b; bl *= t[2] * b;
    d[i] = (r - 128) * c + 128; d[i + 1] = (gg - 128) * c + 128; d[i + 2] = (bl - 128) * c + 128;
  }
}
function editImage(file, opts) {
  opts = opts || {};
  return new Promise(async resolve => {
    let bmp; try { bmp = await createImageBitmap(file); } catch (e) { return resolve(null); }
    const st = { rot: 0, flip: false, ratio: opts.ratio || 'orig', filter: 'none', bri: 100, con: 100, zoom: 100 };
    const FL = { none: ['Normal', {}], mono: ['B&W', { gray: 1 }], warm: ['Warm', { sepia: .25, s: 1.2, tint: [1.04, 1, .94] }], cool: ['Cool', { s: 1.1, tint: [.95, 1, 1.06] }], vivid: ['Vivid', { s: 1.5, c: 1.1 }], fade: ['Fade', { c: .85, b: 1.08, s: .8 }] };
    const ratios = opts.ratio ? [[opts.ratio, 'Crop ' + opts.ratio]] : [['orig', 'Original'], ['1:1', 'Square'], ['4:5', '4:5'], ['9:16', 'Story'], ['16:9', 'Wide']];
    const ov = document.createElement('div'); ov.className = 'imged';
    ov.innerHTML = `<div class="ie-top"><button class="ie-b" data-ie="cancel">Skip</button><b>Edit photo</b><button class="ie-b pri" data-ie="done">Done</button></div>
      <div class="ie-stage"><canvas id="iec"></canvas></div>
      <div class="ie-tools">
        <div class="ie-row">${ratios.map(([k, l]) => `<button class="ie-c ${st.ratio === k ? 'on' : ''}" data-ie="ratio" data-v="${k}">${l}</button>`).join('')}<button class="ie-c" data-ie="rot">Rotate</button><button class="ie-c" data-ie="flip">Flip</button></div>
        <div class="ie-row">${Object.entries(FL).map(([k, a]) => `<button class="ie-c ${st.filter === k ? 'on' : ''}" data-ie="filter" data-v="${k}">${a[0]}</button>`).join('')}</div>
        <label class="ie-l">Zoom <input type="range" min="100" max="250" value="100" data-ie="zoom"></label>
        <label class="ie-l">Brightness <input type="range" min="50" max="150" value="100" data-ie="bri"></label>
        <label class="ie-l">Contrast <input type="range" min="50" max="150" value="100" data-ie="con"></label>
      </div>`;
    $('#app').appendChild(ov);
    const renderTo = (cv, maxSide) => {
      const odd = st.rot % 2 === 1, sw = odd ? bmp.height : bmp.width, sh = odd ? bmp.width : bmp.height;
      let rw = sw, rh = sh;
      if (st.ratio !== 'orig') { const [a, b] = st.ratio.split(':').map(Number), r = a / b; if (sw / sh > r) { rh = sh; rw = sh * r; } else { rw = sw; rh = sw / r; } }
      const z = st.zoom / 100, cw = rw / z, ch = rh / z, sc = Math.min(1, maxSide / Math.max(cw, ch));
      cv.width = Math.max(1, Math.round(cw * sc)); cv.height = Math.max(1, Math.round(ch * sc));
      const ctx = cv.getContext('2d');
      ctx.save(); ctx.translate(cv.width / 2, cv.height / 2); ctx.rotate(st.rot * Math.PI / 2); if (st.flip) ctx.scale(-1, 1);
      ctx.drawImage(bmp, -bmp.width * sc / 2, -bmp.height * sc / 2, bmp.width * sc, bmp.height * sc); ctx.restore();
      if (st.filter !== 'none' || st.bri !== 100 || st.con !== 100) {
        const p = Object.assign({}, FL[st.filter][1]); p.b = (p.b || 1) * st.bri / 100; p.c = (p.c || 1) * st.con / 100;
        const d = ctx.getImageData(0, 0, cv.width, cv.height); pix(d.data, p); ctx.putImageData(d, 0, 0);
      }
    };
    const redraw = () => renderTo($('#iec'), 900);
    ov.addEventListener('click', e => {
      const t = e.target.closest('[data-ie]'); if (!t || t.tagName === 'INPUT') return;
      const k = t.dataset.ie;
      if (k === 'cancel') { ov.remove(); resolve(null); return; }
      if (k === 'done') { const cv = document.createElement('canvas'); renderTo(cv, 1600); cv.toBlob(b => { ov.remove(); resolve(b ? new File([b], 'edited.jpg', { type: 'image/jpeg' }) : null); }, 'image/jpeg', 0.9); return; }
      if (k === 'rot') st.rot = (st.rot + 1) % 4; else if (k === 'flip') st.flip = !st.flip;
      else if (k === 'ratio') { st.ratio = t.dataset.v; ov.querySelectorAll('[data-ie=ratio]').forEach(x => x.classList.toggle('on', x === t)); }
      else if (k === 'filter') { st.filter = t.dataset.v; ov.querySelectorAll('[data-ie=filter]').forEach(x => x.classList.toggle('on', x === t)); }
      redraw();
    });
    ov.addEventListener('input', e => { const t = e.target; if (!t.dataset || !t.dataset.ie) return; st[t.dataset.ie] = +t.value; redraw(); });
    redraw();
  });
}

/* ---------- groups and events ---------- */
const composerBox = () => `<div class="comprow">${livePill()}<button class="composer" data-a="newpost">${avOf(S.user.id, 40)}<span class="cp">${esc(tr('mind'))}</span></button></div>`;
const quickRow = () => `<div class="quick"><button class="chip" data-a="groups">👥 Groups</button><button class="chip" data-a="events">📅 Events</button></div>`;
const gav = (g, size) => av(g.name, g.id, size, safeUrl(g.avatar_url));
const privIcon = p => `<span class="vis" title="${p === 'private' ? 'Private' : 'Public'}">${p === 'private' ? I.lock : I.globe}</span>`;
const GCOLS = 'id,name,description,avatar_url,privacy,owner_id,created_at';
const roleLabel = r => r === 'owner' ? 'Owner' : r === 'admin' ? 'Admin' : '';
const EVS = { going: 'Going', maybe: 'Maybe', no: "Can't go" };
const fmtWhen = (a, b) => {
  const s = new Date(a), tm = d => d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); let out = fmtDate(a) + ', ' + tm(s);
  if (b) { const e = new Date(b); out += s.toDateString() === e.toDateString() ? ' – ' + tm(e) : ' – ' + fmtDate(b) + ', ' + tm(e); }
  return out;
};
const eventRow = ev => `<button class="evrow" data-a="eopen" data-id="${ev.id}"><span class="evd"><b>${String(new Date(ev.starts_at).getDate()).padStart(2, '0')}</b><small>${MON[new Date(ev.starts_at).getMonth()]}</small></span><span class="tx"><b>${esc(ev.title)}</b><span class="l">${esc(fmtWhen(ev.starts_at, ev.ends_at))}${ev.location ? ' · ' + esc(ev.location) : ''}</span>${ev.gname ? `<span class="l">${esc(ev.gname)}</span>` : ''}</span>${ev.mine ? `<span class="pbadge">${EVS[ev.mine] || ''}</span>` : ''}</button>`;
const groupRow = (g, m) => `<button class="thread" data-a="gopen" data-id="${g.id}">${gav(g, 52)}<span class="tx"><b>${esc(g.name)} ${privIcon(g.privacy)}</b><span class="l">${m ? (m.status === 'pending' ? 'Request sent' : roleLabel(m.role) || 'Member') : esc(g.description || (g.privacy === 'private' ? 'Private group' : 'Public group'))}</span></span></button>`;

async function loadMyGroups() {
  const { data, error } = await sb.from('group_members').select('group_id,role,status').eq('user_id', S.user.id);
  if (error) throw error;
  const ids = (data || []).map(x => x.group_id); let groups = [];
  if (ids.length) { const r = await sb.from('groups').select(GCOLS).in('id', ids); groups = r.data || []; }
  S.myGroups = (data || []).map(m => Object.assign({}, m, { g: groups.find(x => x.id === m.group_id) })).filter(x => x.g);
}
async function openGroups(tab) {
  if (tab) S.gtab = tab;
  clearInterval(S.gpoll); S.g = null; S.prof = null; clearInterval(S.poll); S.openThread = null;
  $('#over').innerHTML = `<div class="screen"><header><button class="ibtn flip" data-a="back" aria-label="Back">${I.back}</button><b class="ttl">Groups</b><span style="flex:1"></span><button class="hbtn" data-a="gnew">${I.plus}New</button></header>
    <div style="padding:10px 16px 0"><div class="seg">${[['mine', 'My groups'], ['find', 'Discover']].map(([k, l]) => `<button class="${S.gtab === k ? 'on' : ''}" data-a="gtab0" data-id="${k}">${l}</button>`).join('')}</div></div>
    <div style="padding:10px 16px 0" ${S.gtab === 'find' ? '' : 'hidden'}><input id="gq" type="search" placeholder="Search groups" maxlength="40" value="${esc(S.gq)}"></div>
    <div class="setbody" id="glist"><div class="empty" style="padding:40px">Loading...</div></div></div>`;
  await paintGroupsList();
}
async function paintGroupsList() {
  const box = $('#glist'); if (!box) return;
  try {
    if (S.gtab === 'mine') {
      await loadMyGroups();
      const rows = S.myGroups.slice().sort((a, b) => a.g.name.localeCompare(b.g.name));
      box.innerHTML = rows.length ? rows.map(m => groupRow(m.g, m)).join('') : '<div class="empty" style="padding:50px 24px">You are not in any group yet.<br>Tap <b>New</b> to create one, or open <b>Discover</b>.</div>';
    } else {
      const q = (S.gq || '').replace(/[%_\\,()*]/g, '').trim();
      let req = sb.from('groups').select(GCOLS).order('created_at', { ascending: false }).limit(40);
      if (q) req = req.ilike('name', '%' + q + '%');
      const { data, error } = await req; if (error) throw error;
      await loadMyGroups(); const mine = new Set(S.myGroups.map(m => m.group_id));
      const rows = (data || []).filter(g => !mine.has(g.id));
      box.innerHTML = rows.length ? rows.map(g => groupRow(g, null)).join('') : '<div class="empty" style="padding:50px 24px">No groups found.</div>';
    }
  } catch (e) { box.innerHTML = '<div class="empty" style="padding:40px">Could not load groups.</div>'; }
}
let gaT;
document.addEventListener('input', e => {
  if (e.target.id !== 'gaq') return;
  clearTimeout(gaT); const q = e.target.value.trim();
  gaT = setTimeout(async () => {
    const box = $('#gal'); if (!box) return;
    if (q.length < 2) { box.innerHTML = '<div class="ls" style="padding:12px 4px">Type at least 2 characters.</div>'; return; }
    const { data } = await sb.rpc('search_people', { q });
    if (!$('#gaq') || $('#gaq').value.trim() !== q) return;
    const have = new Set((S.g ? S.g.members : []).map(m => m.user_id)), list = (data || []).filter(p => p.id !== S.user.id && !have.has(p.id));
    list.forEach(p => { S.pf[p.id] = Object.assign({}, S.pf[p.id], p); });
    box.innerHTML = list.length ? list.map(p => `<div class="reqrow" style="padding-inline:0">${avOf(p.id, 42)}<div class="tx"><b>${esc(p.display_name || 'Member')}</b>${p.username ? `<div class="ls">@${esc(p.username)}</div>` : ''}</div><button class="btn sm2" data-a="gaddp" data-id="${p.id}">Add</button></div>`).join('') : '<div class="ls" style="padding:12px 4px">No one found.</div>';
  }, 350);
});
document.addEventListener('input', e => { if (e.target.id === 'setq') { S.setq = e.target.value; const l = $('#setlist'); if (l) l.innerHTML = settingsListHTML(); } });
let gqT;
document.addEventListener('input', e => { if (e.target.id === 'gq') { S.gq = e.target.value; clearTimeout(gqT); gqT = setTimeout(paintGroupsList, 300); } });

async function openGroup(gid, from) {
  closeSheet(); clearInterval(S.poll); S.openThread = null; S.prof = null; clearInterval(S.gpoll);
  S.g = { id: gid, from: from || null, tab: 'chat', row: null, me: null, members: [], pend: [], events: [], msgs: [], loading: true };
  $('#over').innerHTML = `<div class="screen"><header><button class="ibtn flip" data-a="gback" aria-label="Back">${I.back}</button><b class="ttl">Group</b><span style="flex:1"></span><button class="ibtn" data-a="gmenu" aria-label="More options">${I.more}</button></header><div class="gbody" id="gbody"></div></div>`;
  paintGroup(); await loadGroup(gid);
}
async function loadGroup(gid) {
  const G = S.g; if (!G || G.id !== gid) return; const me = S.user.id;
  try {
    const { data: g, error } = await sb.from('groups').select(GCOLS).eq('id', gid).maybeSingle();
    if (error || !g) { const b = $('#gbody'); if (b) b.innerHTML = '<div class="empty" style="padding:60px 24px">This group is not available.</div>'; return; }
    const [mr, mem, ev] = await Promise.all([
      sb.from('group_members').select('role,status').eq('group_id', gid).eq('user_id', me).maybeSingle(),
      sb.from('group_members').select('user_id,role,status,joined_at').eq('group_id', gid).order('joined_at', { ascending: true }).limit(500),
      sb.from('events').select('id,title,location,starts_at,ends_at,canceled_at,creator_id,group_id').eq('group_id', gid).is('canceled_at', null).order('starts_at', { ascending: true }).limit(50)
    ]);
    if (S.g !== G) return;
    const rows = mem.data || [];
    Object.assign(G, { row: g, me: mr.data || null, members: rows.filter(x => x.status === 'active'), pend: rows.filter(x => x.status === 'pending'), events: ev.data || [], loading: false });
    await loadProfiles([g.owner_id, ...rows.map(x => x.user_id)]);
    const active = G.me && G.me.status === 'active';
    if (!active && G.tab === 'chat') G.tab = 'about';
  } catch (e) { toast('Could not load this group'); G.loading = false; }
  paintGroup();
}
function paintGroup() {
  const G = S.g, b = $('#gbody'); if (!G || !b) return;
  if (G.loading || !G.row) { b.innerHTML = '<div class="empty" style="padding:50px">Loading...</div>'; return; }
  const g = G.row, me = G.me, active = !!(me && me.status === 'active'), pend = !!(me && me.status === 'pending'), admin = active && (me.role === 'owner' || me.role === 'admin');
  const seeMore = active || g.privacy === 'public';
  const action = active ? '<button class="btn sm2" data-a="gcallbtn" aria-label="Group call">📞 Call</button> <button class="btn alt sm2" data-a="gmenu">Joined</button>' : pend ? '<button class="btn alt sm2" data-a="gcancel">Request sent</button>' : `<button class="btn sm2" data-a="gjoin">${g.privacy === 'public' ? 'Join' : 'Request to join'}</button>`;
  const tabs = [['chat', 'Chat', active], ['members', 'Members', seeMore], ['events', 'Events', seeMore], ['about', 'About', true]].filter(t => t[2]);
  if (!tabs.some(t => t[0] === G.tab)) G.tab = tabs[0][0];
  b.innerHTML = `<div class="ghead"><div class="grow">${gav(g, 52)}<div class="tx"><b>${esc(g.name)}</b><div class="ls">${privIcon(g.privacy)} ${g.privacy === 'private' ? 'Private' : 'Public'} group${seeMore ? ' · ' + G.members.length + ' member' + (G.members.length === 1 ? '' : 's') : ''}</div></div>${action}</div>
    <div class="gtabs">${tabs.map(([k, l]) => `<button class="${G.tab === k ? 'on' : ''}" data-a="gtab" data-id="${k}">${l}${k === 'members' && admin && G.pend.length ? `<i class="gbadge">${G.pend.length}</i>` : ''}</button>`).join('')}</div></div>
    <div class="gtab" id="gtab"></div>`;
  paintGroupTab();
}
function paintGroupTab() {
  const G = S.g, t = $('#gtab'); if (!G || !t) return;
  const g = G.row, me = G.me, active = !!(me && me.status === 'active'), owner = active && me.role === 'owner', admin = active && (owner || me.role === 'admin');
  if (G.tab !== 'chat') clearInterval(S.gpoll);
  if (G.tab === 'chat') {
    t.innerHTML = `<div class="msgs" id="gmsgs"></div><div id="gemop" class="emop" hidden></div><div class="compose"><button class="ibtn" data-a="gmedia" aria-label="Photo or video">📎</button><input id="gi" placeholder="Message the group" maxlength="1000" autocomplete="off"><button class="ibtn" data-a="emo" data-t="#gi" data-p="#gemop" aria-label="Emoji">😊</button>${rbtnHTML('g', 'ibtn')}<button class="send" data-a="gsend" aria-label="Send">${I.send}</button></div>`;
    paintGroupMsgs(); loadGroupMsgs();
    clearInterval(S.gpoll); S.gpoll = setInterval(() => { if (!$('#gmsgs')) { clearInterval(S.gpoll); return; } if (S.g && S.g.tab === 'chat') loadGroupMsgs(); }, 4000);
  } else if (G.tab === 'members') {
    const sp = id => S.pf[id] && S.pf[id].username ? '@' + esc(S.pf[id].username) : '';
    const reqs = admin && G.pend.length ? `<h3 class="sub">Join requests</h3>${G.pend.map(m => `<div class="reqrow"><button data-a="user" data-id="${m.user_id}" aria-label="View profile">${avOf(m.user_id, 46)}</button><div class="tx"><b>${esc(nameOf(m.user_id))}</b><div class="ls">wants to join</div></div><button class="btn sm2" data-a="gappr" data-id="${m.user_id}">Approve</button><button class="btn alt sm2" data-a="gdecl" data-id="${m.user_id}">Decline</button></div>`).join('')}` : '';
    const list = G.members.slice().sort((a, b) => ({ owner: 0, admin: 1, member: 2 }[a.role] - { owner: 0, admin: 1, member: 2 }[b.role]));
    t.innerHTML = `<div style="padding:10px 16px;display:grid;grid-template-columns:${admin ? '1fr 1fr' : '1fr'};gap:10px">${admin ? '<button class="btn alt" data-a="gadd">Add people</button>' : ''}<button class="btn alt" data-a="ginvite">Invite friends</button></div>${reqs}<h3 class="sub">Members</h3>${list.map(m => `<button class="thread" data-a="gmem" data-id="${m.user_id}">${avOf(m.user_id, 46)}<span class="tx"><b>${esc(nameOf(m.user_id))}</b><span class="l">${sp(m.user_id)}${sp(m.user_id) && roleLabel(m.role) ? ' · ' : ''}${roleLabel(m.role)}</span></span></button>`).join('')}`;
  } else if (G.tab === 'events') {
    const evs = G.events.map(e => eventRow(e)).join('');
    t.innerHTML = `${active ? '<div style="padding:10px 16px"><button class="btn alt" data-a="genew">New event</button></div>' : ''}${evs || '<div class="empty" style="padding:40px 24px">No upcoming events.</div>'}`;
  } else {
    t.innerHTML = `<div class="about"><h3 class="sub" style="padding:0 0 6px">About</h3><p style="white-space:pre-wrap">${esc(g.description || 'No description yet.')}</p>
      <p class="ls" style="margin-top:12px">${g.privacy === 'private' ? 'Private group. People need approval to join, and only members can read the chat.' : 'Public group. Anyone can join. Only members can read the chat.'}</p>
      <p class="ls" style="margin-top:8px">Created ${esc(new Date(g.created_at).toLocaleDateString([], { year: 'numeric', month: 'short', day: 'numeric' }))} · Owner: ${esc(nameOf(g.owner_id))}</p></div>`;
  }
}
async function loadGroupMsgs0() {
  const G = S.g; if (!G) return;
  const { data, error } = await sb.from('group_messages').select('id,sender_id,body,created_at,edited_at,deleted_at,media_url,media_type,reply_to').eq('group_id', G.id).order('created_at', { ascending: true }).limit(200);
  if (error || !S.g || S.g.id !== G.id) return;
  await loadProfiles(data.map(m => m.sender_id));
  const msgs = data.map(m => ({ id: m.id, uid: m.sender_id, t: m.deleted_at ? '' : m.body, at: m.created_at, ed: !!m.edited_at, del: !!m.deleted_at, mu: m.deleted_at ? null : m.media_url, mt: m.media_type, rp: m.reply_to }));
  const sig = a => a.map(m => m.id + (m.ed ? 'e' : '') + (m.del ? 'd' : '') + (m.read ? 'r' : '')).join(',');
  if (sig(msgs) !== sig(G.msgs.filter(m => m.id))) { G.msgs = msgs; paintGroupMsgs(); }
}
function gbubble(m) {
  const mine = m.uid === S.user.id, cls = 'bub' + (mine ? ' me' : '');
  if (m.del) return `<div class="${cls} del">Message deleted</div>`;
  const sm = SHARE_RE.exec(m.t || '');
  const body = sm ? `<button class="sharecardb" data-a="openshared" data-k="${sm[1].toLowerCase()}" data-id="${sm[2]}"><span><b>${shareLabel(sm[1])}</b><br><small>Tap to open</small></span></button>` : `<div class="bt clamp${S.xp.has('g' + m.id) ? ' open' : ''}" data-xk="g${m.id}">${fmtText(txShow('g' + m.id, m.t))}</div>${txLink('g' + m.id, m.t)}`;
  const core = `<div class="${cls}"${m.id ? ` data-a="gmmenu" data-id="${m.id}"` : ''}>${m.rp ? gQuote(m) : ''}${m.mu ? cmMedia(m) : ''}${m.mu && /^(🎤|🎬|📷|🎥) /.test(m.t) ? '' : body}<small class="meta">${m.ed ? 'edited · ' : ''}${hm(m.at)}</small>${gChips(m)}</div>`;
  if (mine) return core;
  return `<div class="mrow">${avOf(m.uid, 30)}<div class="mcol"><div class="gn">${esc(nameOf(m.uid))}</div>${core}</div></div>`;
}
function paintGroupMsgs() {
  const el = $('#gmsgs'), G = S.g; if (!el || !G) return;
  const stick = !el.dataset.init || el.scrollHeight - el.scrollTop - el.clientHeight < 140;
  el.innerHTML = G.msgs.length ? visG().map((m, i, a) => daySep(a[i - 1], m) + gbubble(m)).join('') : '<div class="empty">No messages yet. Say hello.</div>';
  if (stick) el.scrollTop = el.scrollHeight; el.dataset.init = '1';
}
const refreshGroupViews = () => { if (S.g && $('#gtab')) loadGroup(S.g.id); };

/* events */
async function loadEventsHub() {
  const since = new Date(Date.now() - 86400000).toISOString();
  const { data, error } = await sb.from('events').select('id,title,location,starts_at,ends_at,group_id,creator_id,canceled_at').is('canceled_at', null).gte('starts_at', since).order('starts_at', { ascending: true }).limit(60);
  if (error) throw error;
  const rows = data || [], ids = rows.map(e => e.id), gids = [...new Set(rows.map(e => e.group_id).filter(Boolean))];
  const rs = ids.length ? await sb.from('event_rsvps').select('event_id,user_id,status').in('event_id', ids) : { data: [] };
  const gs = gids.length ? await sb.from('groups').select('id,name').in('id', gids) : { data: [] };
  const gm = Object.fromEntries((gs.data || []).map(g => [g.id, g.name]));
  return rows.map(e => { const r = (rs.data || []).filter(x => x.event_id === e.id), mine = r.find(x => x.user_id === S.user.id); return Object.assign({}, e, { gname: gm[e.group_id] || null, going: r.filter(x => x.status === 'going').length, mine: mine ? mine.status : null }); });
}
async function openEvents() {
  clearInterval(S.gpoll); S.g = null; S.prof = null; clearInterval(S.poll); S.openThread = null;
  $('#over').innerHTML = `<div class="screen"><header><button class="ibtn flip" data-a="back" aria-label="Back">${I.back}</button><b class="ttl">Events</b><span style="flex:1"></span></header>
    <div class="chips" id="evchips"></div><div class="setbody" id="evlist"><div class="empty" style="padding:40px">Loading...</div></div></div>`;
  if (!S.myGroups) await loadMyGroups().catch(() => {});
  try { S.evs = await loadEventsHub(); } catch (e) { S.evs = []; toast('Could not load events'); }
  paintEventsList();
}
function paintEventsList() {
  const box = $('#evlist'); if (!box) return;
  $('#evchips').innerHTML = [['all', 'Upcoming'], ['going', 'Going'], ['groups', 'My groups']].map(([k, l]) => `<button class="chip ${S.evf === k ? 'on' : ''}" data-a="evf" data-id="${k}">${l}</button>`).join('');
  const myg = new Set((S.myGroups || []).filter(m => m.status === 'active').map(m => m.group_id));
  const list = S.evs.filter(e => S.evf === 'going' ? e.mine === 'going' : S.evf === 'groups' ? (e.group_id && myg.has(e.group_id)) : true);
  box.innerHTML = list.length ? list.map(eventRow).join('') : '<div class="empty" style="padding:50px 24px">No events here yet.<br>Use the <b>+</b> button to create one.</div>';
}
const refreshEventViews = async () => {
  if ($('#evlist')) { try { S.evs = await loadEventsHub(); } catch (e) {} paintEventsList(); }
  if (S.g && $('#gtab')) loadGroup(S.g.id);
};
async function openEvent0(id) {
  const { data: e } = await sb.from('events').select('id,title,description,location,starts_at,ends_at,group_id,creator_id,canceled_at').eq('id', id).maybeSingle();
  if (!e) return toast('This event is not available');
  if (!S.myGroups) await loadMyGroups().catch(() => {});
  const [rs, g] = await Promise.all([sb.from('event_rsvps').select('user_id,status').eq('event_id', id), e.group_id ? sb.from('groups').select('id,name').eq('id', e.group_id).maybeSingle() : Promise.resolve({ data: null })]);
  const r = rs.data || [], going = r.filter(x => x.status === 'going'), maybe = r.filter(x => x.status === 'maybe'), mine = (r.find(x => x.user_id === S.user.id) || {}).status || null;
  await loadProfiles([e.creator_id, ...going.slice(0, 20).map(x => x.user_id)]);
  const mr = (S.myGroups || []).find(m => m.group_id === e.group_id && m.status === 'active');
  const canEdit = e.creator_id === S.user.id || !!(mr && (mr.role === 'owner' || mr.role === 'admin'));
  sheet(`<h2>${esc(e.title)}</h2>
    ${e.canceled_at ? '<div class="note">This event was canceled.</div>' : ''}
    <div class="ls" style="font-size:15px">📅 ${esc(fmtWhen(e.starts_at, e.ends_at))}</div>
    ${e.location ? `<div class="ls" style="font-size:15px">📍 ${esc(e.location)}</div>` : ''}
    <div class="ls" style="margin-top:4px">Hosted by ${esc(nameOf(e.creator_id))} · ${g.data ? esc(g.data.name) : 'Public event'}</div>
    ${e.description ? `<p style="white-space:pre-wrap;margin:12px 0">${esc(e.description)}</p>` : ''}
    <div class="seg c3" style="margin-top:12px">${Object.entries(EVS).map(([k, l]) => `<button class="${mine === k ? 'on' : ''}" data-a="rsvp" data-id="${e.id}" data-s="${k}">${l}</button>`).join('')}</div>
    <div class="ls" style="margin:8px 0">${going.length} going · ${maybe.length} maybe</div>
    ${going.length ? `<div class="ls">${going.slice(0, 20).map(x => esc(nameOf(x.user_id))).join(', ')}${going.length > 20 ? '...' : ''}</div>` : ''}
    ${canEdit ? `<div class="row2" style="grid-template-columns:1fr 1fr"><button class="btn alt" data-a="eedit" data-id="${e.id}">Edit</button><button class="btn alt" data-a="ecancel" data-id="${e.id}" data-c="${e.canceled_at ? '' : '1'}">${e.canceled_at ? 'Restore' : 'Cancel event'}</button></div><button class="optrow red" data-a="edel" data-id="${e.id}">Delete event</button>` : ''}`);
  S.ev = e;
}
async function eventForm(gid, ev) {
  if (!S.myGroups) await loadMyGroups().catch(() => {});
  const groups = (S.myGroups || []).filter(m => m.status === 'active');
  S.evEdit = ev ? ev.id : null;
  const def = new Date(Date.now() + 86400000); def.setMinutes(0, 0, 0);
  const li = d => { const p = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`; };
  sheet(`<h2>${ev ? 'Edit event' : 'New event'}</h2>
    <div class="fld"><label for="evt">Title</label><input id="evt" maxlength="100" value="${esc(ev ? ev.title : '')}" placeholder="e.g. Market day meetup"></div>
    <div class="fld"><label for="evs">Starts</label><input id="evs" type="datetime-local" value="${li(ev ? new Date(ev.starts_at) : def)}"></div>
    <div class="fld"><label for="eve">Ends (optional)</label><input id="eve" type="datetime-local" value="${ev && ev.ends_at ? li(new Date(ev.ends_at)) : ''}"></div>
    <div class="fld"><label for="evl">Place</label><input id="evl" maxlength="120" value="${esc(ev ? ev.location || '' : '')}" placeholder="Address or online link"></div>
    <div class="fld"><label for="evd">Details</label><textarea id="evd" maxlength="1000">${esc(ev ? ev.description || '' : '')}</textarea></div>
    ${ev ? '' : `<div class="fld"><label for="evg">Who can see it?</label><select id="evg"><option value="">Public event (everyone)</option>${groups.map(m => `<option value="${m.group_id}" ${gid === m.group_id ? 'selected' : ''}>${esc(m.g.name)}</option>`).join('')}</select></div>`}
    <button class="btn" id="evbtn" data-a="esave">${ev ? 'Save changes' : 'Create event'}</button>`);
}
async function groupDecide(gid, uid, ok) {
  const { error } = ok ? await sb.rpc('approve_member', { gid, target: uid }) : await sb.rpc('remove_member', { gid, target: uid });
  if (error) return toast('Could not update');
  S.greqs = S.greqs.filter(x => !(x.gid === gid && x.uid === uid));
  if (S.g && S.g.id === gid) loadGroup(gid); else if (S.tab === 'alerts' && !$('#over').innerHTML) render(true);
  toast(ok ? 'Approved' : 'Declined');
}
function groupForm(g) {
  S.gdraftPriv = g ? g.privacy : 'public';
  sheet(`<h2>${g ? 'Edit group' : 'New group'}</h2>
    <div class="fld">${uploadField('image/*', g ? 'Change group photo' : 'Add a group photo (optional)')}</div>
    <div class="fld"><label for="gnn">Group name</label><input id="gnn" maxlength="60" value="${esc(g ? g.name : '')}" placeholder="e.g. Addis Sellers"></div>
    <div class="fld"><label for="gnd">Description</label><textarea id="gnd" maxlength="300" placeholder="What is this group about?">${esc(g ? g.description || '' : '')}</textarea></div>
    <div class="fld"><label>Privacy</label><div class="seg" id="gps"><button data-a="gpriv" data-id="public" class="${S.gdraftPriv === 'public' ? 'on' : ''}">Public</button><button data-a="gpriv" data-id="private" class="${S.gdraftPriv === 'private' ? 'on' : ''}">Private</button></div>
    <div class="ls" id="gpd" style="margin-top:6px">${S.gdraftPriv === 'private' ? 'People must ask to join and an admin approves them.' : 'Anyone can find and join this group.'}</div></div>
    <button class="btn" id="gnbtn" data-a="${g ? 'gsave' : 'gcreate'}">${g ? 'Save changes' : 'Create group'}</button>`);
  bindUpload({ edit: true, ratio: '1:1' });
}

/* ---------- gifts and wallet (TEST MODE: coins have no cash value yet) ---------- */
const coinFmt = n => Number(n || 0).toLocaleString('en-US');
async function loadGiftData() {
  if (!S.gifts) { const { data } = await sb.from('gift_catalog').select('id,name,emoji,price').eq('active', true).order('sort'); S.gifts = data || []; }
  const { data: w, error } = await sb.rpc('ensure_wallet'); if (error) throw error; S.wallet = w;
}
async function openGift(uid, tType, tId) {
  if (uid === S.user.id) return toast('You cannot send a gift to yourself');
  try { await loadGiftData(); } catch (e) { return toast('Gifts are not available right now'); }
  await loadProfiles([uid]);
  S.giftTo = { uid, tType: tType || 'profile', tId: tId || null }; S.giftSel = null; S.giftQty = 1;
  paintGiftSheet();
}
function paintGiftSheet() {
  const T = S.giftTo; if (!T) return;
  const sel = S.gifts.find(g => g.id === S.giftSel), total = sel ? sel.price * S.giftQty : 0, bal = S.wallet ? S.wallet.coins : 0;
  sheet(`<h2>Send a gift</h2>
    <div class="ls" style="margin:-6px 0 10px">To ${esc(nameOf(T.uid))}</div>
    <div class="gbal"><span>🪙 ${coinFmt(bal)} coins</span><button class="chip" data-a="coins">Get coins</button></div>
    <div class="ggrid">${S.gifts.map(g => `<button class="gcard ${S.giftSel === g.id ? 'on' : ''}" data-a="giftsel" data-id="${g.id}"><span class="ge">${g.emoji}</span><b>${esc(g.name)}</b><small>🪙 ${g.price}</small></button>`).join('')}</div>
    <div class="dots" style="margin:12px 0">${[1, 5, 10, 20].map(n => `<button class="chip ${S.giftQty === n ? 'on' : ''}" data-a="giftqty" data-id="${n}">x${n}</button>`).join('')}</div>
    <button class="btn" id="giftgo" data-a="giftsend" ${sel ? '' : 'disabled'}>${sel ? 'Send ' + sel.emoji + ' x' + S.giftQty + ' · 🪙 ' + coinFmt(total) : 'Choose a gift'}</button>
    <p class="ls" style="margin-top:10px">Test mode: coins have no cash value yet.</p>`);
}
function giftBurst(emoji, qty) {
  const n = Math.min(12, 3 + Math.floor(qty / 2));
  for (let i = 0; i < n; i++) {
    const el = document.createElement('div'); el.className = 'gburst'; el.textContent = emoji;
    el.style.left = (15 + Math.random() * 70) + 'vw'; el.style.animationDelay = (i * 90) + 'ms'; el.style.fontSize = (34 + Math.random() * 26) + 'px';
    document.body.appendChild(el); setTimeout(() => el.remove(), 2400 + i * 90);
  }
}
async function openCoins() {
  try { await loadGiftData(); } catch (e) { return toast('Your wallet is not available right now'); }
  const w = S.wallet, last = w.last_claim ? new Date(w.last_claim).getTime() : 0, wait = last + 86400000 - Date.now(), can = wait <= 0;
  sheet(`<h2>Coins</h2><div class="gbal"><span>🪙 ${coinFmt(w.coins)} coins</span></div>
    <button class="btn" data-a="claim" ${can ? '' : 'disabled'}>${can ? 'Claim 50 free test coins' : 'Next free coins in about ' + Math.max(1, Math.ceil(wait / 3600000)) + ' h'}</button>
    <div class="ls" style="margin:16px 0 6px">Buy coins</div>
    ${[['100 coins', 'Starter'], ['500 coins', 'Popular'], ['1,000 coins', 'Best value']].map(([c, l]) => `<div class="packrow"><b>${c}</b><span class="ls">${l}</span><button class="btn alt sm2" disabled>Soon</button></div>`).join('')}
    <p class="ls" style="margin-top:10px">Test mode: practice coins have no cash value. Paying with Chapa and Telebirr is not connected yet.</p>`);
}
const ledgerLabel = x => ({ claim: 'Free test coins', purchase: 'Coins bought', gift_sent: 'Gift sent: ' + (x.note || ''), gift_received: 'Gift received: ' + (x.note || ''), payout: 'Payout', adjust: 'Adjustment' }[x.kind] || x.kind);
async function openWallet() {
  clearInterval(S.gpoll); S.g = null; S.prof = null; clearInterval(S.poll); S.openThread = null;
  $('#over').innerHTML = `<div class="screen"><header><button class="ibtn flip" data-a="back" aria-label="Back">${I.back}</button><b class="ttl">Wallet and gifts</b></header><div class="setbody" id="wbody"><div class="empty" style="padding:40px">Loading...</div></div></div>`;
  try {
    await loadGiftData();
    const [lg, rx] = await Promise.all([
      sb.from('wallet_ledger').select('kind,coins,earnings,note,created_at').order('created_at', { ascending: false }).limit(30),
      sb.from('gift_transactions').select('sender_id,gift_id,qty,created_at').eq('receiver_id', S.user.id).order('created_at', { ascending: false }).limit(20)
    ]);
    const R = rx.data || [], L = lg.data || []; await loadProfiles(R.map(x => x.sender_id));
    const w = S.wallet, emo = id => (S.gifts.find(g => g.id === id) || {}).emoji || '🎁', b = $('#wbody'); if (!b) return;
    b.innerHTML = `<div style="padding:16px;display:grid;grid-template-columns:1fr 1fr;gap:10px">
        <div class="wcard"><small>Coins</small><b>🪙 ${coinFmt(w.coins)}</b><button class="btn sm2" data-a="coins" style="margin-top:8px">Get coins</button></div>
        <div class="wcard"><small>Creator earnings</small><b>⭐ ${coinFmt(w.earnings)}</b><button class="btn alt sm2" disabled style="margin-top:8px">Withdraw soon</button></div></div>
      <p class="ls" style="padding:0 16px 8px">Test mode: coins and earnings have no cash value yet. Creators get 50% of each gift's value as earnings. Withdrawals will open once payments are connected.</p>
      <h3 class="sub">Gifts you received</h3>
      ${R.length ? R.map(x => `<div class="item"><span style="font-size:28px">${emo(x.gift_id)}</span><p>${esc(nameOf(x.sender_id))} sent x${x.qty}<small>${ago(x.created_at)}</small></p></div>`).join('') : '<div class="empty" style="padding:20px 16px">No gifts yet.</div>'}
      <h3 class="sub">Activity</h3>
      ${L.length ? L.map(x => `<div class="item"><p>${esc(ledgerLabel(x))}<small>${ago(x.created_at)}</small></p><b>${x.coins ? (x.coins > 0 ? '+' : '') + x.coins + ' 🪙' : '+' + x.earnings + ' ⭐'}</b></div>`).join('') : '<div class="empty" style="padding:20px 16px">No activity yet.</div>'}`;
  } catch (e) { const b = $('#wbody'); if (b) b.innerHTML = '<div class="empty" style="padding:40px">Could not load your wallet.</div>'; }
}

/* ---------- push notifications ---------- */
const b64uToBytes = s => { const p = '='.repeat((4 - s.length % 4) % 4), r = atob((s + p).replace(/-/g, '+').replace(/_/g, '/')), o = new Uint8Array(r.length); for (let i = 0; i < r.length; i++) o[i] = r.charCodeAt(i); return o; };
const pushCapable = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
async function fetchVapid() { const r = await fetch(SUPA_URL + '/functions/v1/push'); const j = await r.json(); if (!j.publicKey) throw new Error('key'); return j.publicKey; }
async function devicePush() { if (!pushCapable()) return null; const reg = await navigator.serviceWorker.ready; return reg.pushManager.getSubscription(); }
async function pushStatus() {
  if (!pushCapable()) return 'unsupported';
  if (isIOS && !isStandalone()) return 'needs-install';
  if (Notification.permission === 'denied') return 'blocked';
  const sub = await devicePush(); if (!sub) return 'off';
  const { data } = await sb.from('push_subscriptions').select('endpoint').eq('user_id', S.user.id).eq('endpoint', sub.endpoint).maybeSingle();
  return data ? 'on' : 'off';
}
async function enablePush() {
  if (!pushCapable()) throw new Error('unsupported');
  const key = await fetchVapid();
  const perm = await Notification.requestPermission(); if (perm !== 'granted') throw new Error('denied');
  const reg = await navigator.serviceWorker.ready; let sub = await reg.pushManager.getSubscription();
  if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64uToBytes(key) });
  const j = sub.toJSON();
  const { error } = await sb.rpc('save_push_subscription', { p_endpoint: j.endpoint, p_p256dh: j.keys.p256dh, p_auth: j.keys.auth, p_ua: navigator.userAgent });
  if (error) throw error;
}
async function removeDevicePush() { const sub = await devicePush().catch(() => null); if (sub) await sb.rpc('remove_push_subscription', { p_endpoint: sub.endpoint }); }
function computePushOffer() { S.pushOffer = pushCapable() && Notification.permission === 'default' && !(isIOS && !isStandalone()); }
function notifBar() {
  if (!S.pushOffer || store.get('kihelp.notifDismissed')) return '';
  return `<div class="instbar"><span>Get alerts for messages and calls</span><button class="btn sm2" data-a="pushon">Turn on</button><button class="ibtn" data-a="notifx" aria-label="Dismiss">${I.x}</button></div>`;
}
async function loadPrefs() { const { data } = await sb.from('notification_prefs').select('messages,social,activity').eq('user_id', S.user.id).maybeSingle(); S.prefs = data || { messages: true, social: true, activity: true }; }
async function savePref(k, v) {
  S.prefs = Object.assign({ messages: true, social: true, activity: true }, S.prefs, { [k]: v });
  const { error } = await sb.from('notification_prefs').upsert({ user_id: S.user.id, messages: S.prefs.messages, social: S.prefs.social, activity: S.prefs.activity, updated_at: new Date().toISOString() });
  if (error) toast('Could not save');
}
async function paintPushRow() {
  const box = $('#pushrow'); if (!box) return;
  let st = 'unsupported'; try { st = await pushStatus(); } catch (e) {}
  if (!S.prefs) await loadPrefs().catch(() => { S.prefs = { messages: true, social: true, activity: true }; });
  const b2 = $('#pushrow'); if (!b2) return;
  const sw = (on, a, v) => `<button class="switch ${on ? 'on' : ''}" role="switch" aria-checked="${on}" data-a="${a}"${v ? ` data-v="${v}"` : ''}><i></i></button>`;
  const note = { unsupported: 'This browser cannot show notifications.', 'needs-install': 'On iPhone, add KiHelp to your Home Screen first, then turn notifications on.', blocked: 'Notifications are blocked. Allow them in your browser settings for this site.' }[st], p = S.prefs;
  b2.innerHTML = `<div class="srow"><div><div class="lbl">Notifications on this device</div><div class="ls">${note || 'Get alerts for messages, calls and more, even when KiHelp is closed.'}</div></div>${note ? '' : sw(st === 'on', st === 'on' ? 'pushoff' : 'pushon')}</div>
    ${st === 'on' ? `<div class="srow"><div class="lbl">Messages and calls</div>${sw(p.messages, 'prefset', 'messages')}</div><div class="srow"><div class="lbl">Friends, followers and gifts</div>${sw(p.social, 'prefset', 'social')}</div><div class="srow"><div class="lbl">Comments and mentions</div>${sw(p.activity, 'prefset', 'activity')}</div>` : ''}`;
}

/* ---------- opening links from notifications ---------- */
function routeHash(h) {
  if (!S.user || !h) return; let m;
  if ((m = h.match(/^#p=([0-9]{1,15})$/))) openPost(m[1]);
  else if ((m = h.match(/^#v=([0-9a-f-]{36})$/i))) { S.focusVideo = m[1]; ACT.watch(m[1]); }
  else if ((m = h.match(/^#g=([0-9a-f-]{36})$/i))) openGroup(m[1]);
  else if ((m = h.match(/^#c=([0-9a-f-]{36})$/i))) openThread(m[1]);
  else if ((m = h.match(/^#u=([0-9a-f-]{36})$/i))) openUser(m[1]);
  else if ((m = h.match(/^#w=([0-9a-f-]{36})$/i))) openWishlist(m[1]);
  else if ((m = h.match(/^#e=([0-9a-f-]{36})$/i))) openEvent(m[1]);
  else if ((m = h.match(/^#t=([0-9a-f]{20,40})$/i))) openTripPublic(m[1]);
  else if ((m = h.match(/^#m=(\d+)$/))) openListingById(+m[1]);
  else if ((m = h.match(/^#call=([0-9a-f-]{36})$/i))) checkCall(m[1]);
  else if (h === '#n=alerts') { $('#over').innerHTML = ''; closeSheet(); S.tab = 'alerts'; render(); refresh(); }
}
if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', e => { if (e.data && e.data.type === 'kihelp-open') routeHash(e.data.url); });

/* ---------- voice and video calls (peer to peer, signalled through Supabase) ---------- */
const ICE = { iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] }] };
function playRing(on) {
  clearInterval(S.ringT); if (!on) return;
  const beep = () => {
    try { const AC = window.AudioContext || window.webkitAudioContext; S.ac = S.ac || new AC(); const ac = S.ac; if (ac.state === 'suspended') ac.resume(); const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = 440; g.gain.value = 0.08; o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + 0.35); } catch (e) {}
    try { if (navigator.vibrate) navigator.vibrate([300, 150, 300]); } catch (e) {}
  };
  beep(); S.ringT = setInterval(beep, 2200);
}
function subscribeCalls() {
  try {
    if (S.rt) sb.removeChannel(S.rt);
    const me = S.user.id;
    S.rt = sb.channel('kihelp-calls-' + me)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'calls', filter: 'callee_id=eq.' + me }, p => onIncoming(p.new))
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'calls', filter: 'caller_id=eq.' + me }, p => onCallUpdate(p.new))
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'calls', filter: 'callee_id=eq.' + me }, p => onCallUpdate(p.new))
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'call_signals', filter: 'to_id=eq.' + me }, p => handleSignal(p.new))
      .subscribe();
  } catch (e) {}
}
async function checkRinging() {
  const { data } = await sb.from('calls').select('id,caller_id,callee_id,kind,status,created_at').eq('callee_id', S.user.id).eq('status', 'ringing').gt('created_at', new Date(Date.now() - 45000).toISOString()).order('created_at', { ascending: false }).limit(1);
  if (data && data[0]) onIncoming(data[0]);
}
async function checkCall(id) {
  const { data } = await sb.from('calls').select('id,caller_id,callee_id,kind,status,created_at').eq('id', id).eq('callee_id', S.user.id).maybeSingle();
  if (data && data.status === 'ringing' && Date.now() - new Date(data.created_at).getTime() < 60000) onIncoming(data); else toast('That call has ended');
}
function callLabel(t) { const e = $('#cls'); if (e) e.textContent = t; if (S.call) S.call.label = t; }
function paintCall() {
  const c = S.call, el = $('#call'); if (!el) return;
  if (!c) { if (!S.incoming) { el.classList.remove('open'); el.innerHTML = ''; } return; }
  const video = c.kind === 'video';
  el.innerHTML = `<div class="cl-wrap ${video ? 'vid' : ''} ${c.state === 'connected' ? 'on' : ''}"><video id="crv" class="cl-remote" playsinline autoplay></video>
    ${video ? '<video id="clv" class="cl-local" playsinline autoplay muted></video>' : ''}
    <div class="cl-top"><div class="cl-av">${avOf(c.peer, 96)}</div><b>${esc(nameOf(c.peer))}</b><span id="cls">${esc(c.label || 'Calling...')}</span></div>
    <div class="cl-bar"><button class="clb" data-a="cmute" aria-label="Mute"><span>${I.mic}</span><small>Mute</small></button>
      ${video ? `<button class="clb" data-a="ccam" aria-label="Camera"><span>${I.cam}</span><small>Camera</small></button><button class="clb" data-a="cflip" aria-label="Switch camera"><span>&#8635;</span><small>Flip</small></button>` : ''}
      <button class="clb end" data-a="cend" aria-label="End call"><span>${I.phone}</span><small>End</small></button></div></div>`;
  el.classList.add('open');
  const lv = $('#clv'); if (lv) lv.srcObject = c.local;
  const rv = $('#crv'); if (rv && c.remote) { rv.srcObject = c.remote; rv.play().catch(() => {}); }
}
function paintIncoming() {
  const inc = S.incoming, el = $('#call'); if (!el) return;
  if (!inc) { playRing(false); if (!S.call) { el.classList.remove('open'); el.innerHTML = ''; } return; }
  el.innerHTML = `<div class="cl-wrap"><div class="cl-top"><div class="cl-av">${avOf(inc.caller_id, 120)}</div><b>${esc(nameOf(inc.caller_id))}</b><span>${inc.kind === 'video' ? 'Incoming video call' : 'Incoming voice call'}</span></div>
    <div class="cl-bar"><button class="clb end" data-a="cdecline" aria-label="Decline"><span>${I.phone}</span><small>Decline</small></button><button class="clb ok" data-a="caccept" aria-label="Accept"><span>${I.phone}</span><small>Accept</small></button></div></div>`;
  el.classList.add('open'); playRing(true);
}
function dismissIncoming() { if (S.incoming) clearTimeout(S.incoming.timer); S.incoming = null; paintIncoming(); }
async function onIncoming(rec) {
  if (!rec || rec.status !== 'ringing' || Date.now() - new Date(rec.created_at).getTime() > 60000) return;
  if (S.call || S.incoming) { sb.rpc('set_call_status', { p_id: rec.id, p_status: 'declined' }); return; }
  await loadProfiles([rec.caller_id]);
  S.incoming = Object.assign({}, rec, { timer: setTimeout(() => { if (S.incoming && S.incoming.id === rec.id) dismissIncoming(); }, 60000) });
  paintIncoming();
}
function onCallUpdate(rec) {
  const c = S.call;
  if (c && c.id === rec.id) {
    if (rec.status === 'accepted' && c.role === 'caller' && c.state === 'ringing') { c.state = 'connecting'; playRing(false); callLabel('Connecting...'); armConnect(); }
    else if (['declined', 'ended', 'canceled', 'missed'].includes(rec.status)) endCallLocal(rec.status === 'declined' ? nameOf(c.peer) + ' declined the call' : 'Call ended');
  }
  if (S.incoming && S.incoming.id === rec.id && rec.status !== 'ringing') dismissIncoming();
}
function armConnect() {
  const c = S.call; if (!c) return; clearTimeout(c.connT);
  c.connT = setTimeout(() => { if (S.call && S.call.id === c.id && S.call.state !== 'connected') { toast('Could not connect the call. Check your internet.'); hangup(); } }, 30000);
}
function makePC() {
  const c = S.call, pc = new RTCPeerConnection(ICE); c.pc = pc;
  c.local.getTracks().forEach(t => pc.addTrack(t, c.local));
  pc.ontrack = e => { c.remote = e.streams[0]; const v = $('#crv'); if (v) { v.srcObject = c.remote; v.play().catch(() => {}); } };
  pc.onicecandidate = e => { if (e.candidate) sendSignal('ice', e.candidate.toJSON()); };
  pc.onconnectionstatechange = () => {
    if (!S.call || S.call.pc !== pc) return;
    if (pc.connectionState === 'connected') callConnected();
    else if (pc.connectionState === 'failed') { toast('The call lost its connection'); hangup(); }
  };
  return pc;
}
async function sendSignal(kind, payload) { const c = S.call; if (!c) return; await sb.from('call_signals').insert({ call_id: c.id, from_id: S.user.id, to_id: c.peer, kind, payload }); }
async function drainIce() { const c = S.call; while (c && c.pending.length) { try { await c.pc.addIceCandidate(c.pending.shift()); } catch (e) {} } }
async function handleSignal(s) {
  const c = S.call; if (!c || s.call_id !== c.id || !c.pc) return; const pc = c.pc;
  try {
    if (s.kind === 'offer') { if (c.gotOffer) return; c.gotOffer = true; await pc.setRemoteDescription(s.payload); await drainIce(); const ans = await pc.createAnswer(); await pc.setLocalDescription(ans); await sendSignal('answer', { type: ans.type, sdp: ans.sdp }); }
    else if (s.kind === 'answer') { if (c.gotAnswer) return; c.gotAnswer = true; await pc.setRemoteDescription(s.payload); await drainIce(); }
    else if (s.kind === 'ice') { if (pc.remoteDescription) await pc.addIceCandidate(s.payload); else c.pending.push(s.payload); }
  } catch (e) {}
}
function callConnected() {
  const c = S.call; if (!c || c.state === 'connected') return;
  c.state = 'connected'; playRing(false); clearTimeout(c.ringTimer); clearTimeout(c.connT); c.t0 = Date.now();
  const w = document.querySelector('#call .cl-wrap'); if (w) w.classList.add('on');
  clearInterval(c.timer); c.timer = setInterval(() => { const s = Math.floor((Date.now() - c.t0) / 1000); callLabel(Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0')); }, 1000); callLabel('0:00');
}
function endCallLocal(msg) {
  const c = S.call; playRing(false);
  if (c) { clearTimeout(c.ringTimer); clearTimeout(c.connT); clearInterval(c.timer); try { if (c.pc) c.pc.close(); } catch (e) {} try { if (c.local) c.local.getTracks().forEach(t => t.stop()); } catch (e) {} }
  S.call = null; paintCall(); if (msg) toast(msg);
}
async function hangup() {
  const c = S.call; if (!c) return;
  try { await sb.rpc('set_call_status', { p_id: c.id, p_status: c.role === 'caller' && c.state === 'ringing' ? 'canceled' : 'ended' }); } catch (e) {}
  endCallLocal('Call ended');
}
async function startCall(uid, kind) {
  if (S.call || S.incoming || S.live) return toast('Finish your live or call first');
  if (!window.RTCPeerConnection || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return toast('Calls are not supported on this browser');
  await loadProfiles([uid]); let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: kind === 'video' ? { facingMode: 'user' } : false }); }
  catch (e) { return toast('Please allow the ' + (kind === 'video' ? 'camera and microphone' : 'microphone') + ' to call'); }
  const { data: id, error } = await sb.rpc('start_call', { p_callee: uid, p_kind: kind });
  if (error || !id) { stream.getTracks().forEach(t => t.stop()); return toast(/busy/i.test((error && error.message) || '') ? nameOf(uid) + ' is on another call' : 'Could not start the call'); }
  S.call = { id, role: 'caller', peer: uid, kind, local: stream, pending: [], state: 'ringing', label: 'Calling...' };
  paintCall(); playRing(true);
  const pc = makePC();
  try { const offer = await pc.createOffer(); await pc.setLocalDescription(offer); await sendSignal('offer', { type: offer.type, sdp: offer.sdp }); }
  catch (e) { hangup(); return toast('Could not start the call'); }
  S.call.ringTimer = setTimeout(async () => { const cc = S.call; if (cc && cc.id === id && cc.state === 'ringing') { try { await sb.rpc('set_call_status', { p_id: id, p_status: 'missed' }); } catch (e) {} endCallLocal('No answer'); } }, 45000);
}
async function acceptCall() {
  const inc = S.incoming; if (!inc) return; playRing(false); clearTimeout(inc.timer);
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: inc.kind === 'video' ? { facingMode: 'user' } : false }); }
  catch (e) { toast('Please allow the microphone to answer'); return declineCall(); }
  const { error } = await sb.rpc('set_call_status', { p_id: inc.id, p_status: 'accepted' });
  if (error) { stream.getTracks().forEach(t => t.stop()); S.incoming = null; paintIncoming(); return toast('This call has already ended'); }
  S.call = { id: inc.id, role: 'callee', peer: inc.caller_id, kind: inc.kind, local: stream, pending: [], state: 'connecting', label: 'Connecting...' };
  S.incoming = null; paintCall(); makePC(); armConnect();
  const { data } = await sb.from('call_signals').select('id,call_id,kind,payload').eq('call_id', S.call.id).eq('to_id', S.user.id).order('id');
  for (const s of (data || [])) await handleSignal(s);
}
async function declineCall() { const inc = S.incoming; if (!inc) return; try { await sb.rpc('set_call_status', { p_id: inc.id, p_status: 'declined' }); } catch (e) {} dismissIncoming(); }
async function flipCamera() {
  const c = S.call; if (!c || !c.pc) return; c.facing = c.facing === 'environment' ? 'user' : 'environment';
  try {
    const ns = await navigator.mediaDevices.getUserMedia({ video: { facingMode: c.facing } }), nt = ns.getVideoTracks()[0];
    const snd = c.pc.getSenders().find(s => s.track && s.track.kind === 'video'); if (snd) await snd.replaceTrack(nt);
    c.local.getVideoTracks().forEach(t => { t.stop(); c.local.removeTrack(t); }); c.local.addTrack(nt);
    const lv = $('#clv'); if (lv) lv.srcObject = c.local;
  } catch (e) { toast('Could not switch the camera'); }
}

/* ---------- live streaming (Agora) ---------- */
const AGORA_URLS = [
  'https://download.agora.io/sdk/release/AgoraRTC_N-4.23.2.js',
  'https://download.agora.io/sdk/release/AgoraRTC_N-4.22.0.js',
  'https://download.agora.io/sdk/release/AgoraRTC_N-4.20.2.js',
  'https://cdn.jsdelivr.net/npm/agora-rtc-sdk-ng@4.20.2/AgoraRTC_N-production.js',
  'https://cdn.jsdelivr.net/npm/agora-rtc-sdk-ng@4/AgoraRTC_N-production.js'
];
function loadAgora() {
  return new Promise((res, rej) => {
    if (window.AgoraRTC) return res(window.AgoraRTC);
    let i = 0;
    const next = () => {
      if (i >= AGORA_URLS.length) return rej(new Error('agora'));
      const s = document.createElement('script'); s.src = AGORA_URLS[i++];
      s.onload = () => window.AgoraRTC ? res(window.AgoraRTC) : next(); s.onerror = next; document.head.appendChild(s);
    };
    next();
  });
}
async function liveToken(host, role) {
  const { data: { session } } = await sb.auth.getSession();
  const r = await fetch(SUPA_URL + '/functions/v1/agora-token', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + (session ? session.access_token : ''), apikey: SUPA_KEY }, body: JSON.stringify({ channel: 'live-' + host, role }) });
  const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error || 'token'); return j;
}
async function loadLive() {
  const { data, error } = await sb.from('live_streams').select('id,host_id,title,started_at').eq('status', 'live').gt('last_ping', new Date(Date.now() - 90000).toISOString()).order('started_at', { ascending: false }).limit(20);
  if (error) throw error;
  await loadProfiles((data || []).map(x => x.host_id));
  S.lives = (data || []).filter(x => x.host_id !== S.user.id);
}
const liveItems = () => (S.lives || []).map(l => `<button class="story" data-a="livewatch" data-id="${l.id}" data-h="${l.host_id}"><span class="ring live">${avOf(l.host_id, 56)}<i class="livetag">LIVE</i></span>${esc(nameOf(l.host_id).split(' ')[0])}</button>`).join('');
function openGoLive() {
  if (S.live || S.call) return toast('Finish your live or call first');
  S.liveSave = true;
  sheet(`<h2>Live streaming</h2><div class="fld"><label for="lvt">Title (optional)</label><input id="lvt" maxlength="80" placeholder="What is your live about?"></div>
    <div class="note">Anyone on KiHelp can watch. Use Wi-Fi if you can, and keep this screen open while you are live.</div>
    <div class="srow" style="padding:6px 0 14px;border:0"><div><div class="lbl">Save this live</div><div class="ls">Keep a copy in My lives. It uses your storage, about 6 MB per minute.</div></div><button class="switch on" id="lvsave" role="switch" aria-checked="true" data-a="tglsave"><i></i></button></div>
    <button class="btn" id="lvgo" data-a="lvstart">Start streaming</button>`);
}
function paintLive() {
  const L = S.live, el = $('#live'); if (!el) return;
  if (!L) { el.classList.remove('open'); el.innerHTML = ''; return; }
  const host = L.role === 'host';
  el.innerHTML = `<div class="lv-wrap"><div class="lv-video" id="lvv"></div>
    <div class="lv-top">${host ? '' : `<span class="lv-who">${avOf(L.host, 34)}<b>${esc(nameOf(L.host))}</b></span>`}<span class="lv-badge">LIVE</span><span class="lv-n" id="lvn">0 watching</span><span style="flex:1"></span>${host ? '<button class="lv-end" data-a="lvend">End</button>' : `<button class="lv-ic" data-a="lvmenu" aria-label="More options">${I.more}</button><button class="lv-ic" data-a="lvleave" aria-label="Leave">${I.x}</button>`}</div>
    ${L.title ? `<div class="lv-title">${esc(L.title)}</div>` : ''}
    <div class="lv-msgs" id="lvm"></div>
    <div class="lv-bar"><input id="lvi" maxlength="200" placeholder="Say something..." autocomplete="off"><button class="lv-ic" data-a="lvsend" aria-label="Send">${I.send}</button>${host ? '' : '<button class="lv-ic" data-a="lvgift" aria-label="Send a gift">🎁</button>'}<button class="lv-ic" data-a="lvheart" aria-label="Heart">❤️</button></div></div>`;
  el.classList.add('open');
  if (host && L.tracks && L.tracks[1]) L.tracks[1].play($('#lvv'));
  paintLiveMsgs();
}
async function addLiveMsg(row) {
  const L = S.live; if (!L || L.id !== row.stream_id) return;
  await loadProfiles([row.user_id]); if (L.msgs.some(m => m.id === row.id)) return;
  const m = { id: row.id, uid: row.user_id, t: row.body, k: row.kind || 'chat', amt: Number(row.amount) || 0 };
  L.msgs.push(m); if (L.msgs.length > 60) L.msgs.shift();
  if (L.autoTr && m.uid !== S.user.id && !looksEnglish(m.t)) autoTranslateLive(m);
  paintLiveMsgs();
}
function paintLiveMsgs() {
  const b = $('#lvm'), L = S.live; if (!b || !L) return;
  const keep = m => !L.chatTop || m.k === 'superchat' || m.k === 'question' || m.uid === L.host || m.uid === S.user.id || S.following.has(m.uid) || (S.pf[m.uid] && S.pf[m.uid].verified);
  b.innerHTML = L.msgs.filter(keep).slice(-8).map(m => `<div class="lv-m ${m.k === 'superchat' ? 'sc' : m.k === 'question' ? 'qq' : ''}">${m.k === 'superchat' ? `<span class="scamt">${esc(fmt(m.amt, 'ETB'))}</span>` : m.k === 'question' ? '<span class="qtag">Q</span>' : ''}<button class="lvn" data-a="user" data-id="${m.uid}">${esc(nameOf(m.uid))}${vBadge(m.uid)}</button> ${esc((L.tr && L.tr[m.id]) || m.t)}${(!L.autoTr && !L.tr?.[m.id] && m.uid !== S.user.id && txOk(m.t)) ? ` <button class="lvtr" data-a="lvtr" data-id="${m.id}">See translation</button>` : ''}</div>`).join('');
  b.scrollTop = b.scrollHeight;
}
let lastHeart = 0;
function floatHeart() {
  const w = document.querySelector('#live .lv-wrap'); if (!w) return;
  const h = document.createElement('div'); h.className = 'lvh'; h.textContent = ['❤️', '💖', '💗', '💛'][Math.floor(Math.random() * 4)]; h.style.right = (12 + Math.random() * 56) + 'px';
  w.appendChild(h); setTimeout(() => h.remove(), 2300);
}
function joinLiveRoom() {
  const L = S.live;
  L.ch = sb.channel('kihelp-live-' + L.id, { config: { presence: { key: S.user.id }, broadcast: { self: false } } })
    .on('presence', { event: 'sync' }, () => { if (!S.live || S.live.id !== L.id) return; L.viewers = Math.max(0, Object.keys(L.ch.presenceState()).length - 1); const e = $('#lvn'); if (e) e.textContent = L.viewers + ' watching'; })
    .on('broadcast', { event: 'heart' }, () => floatHeart())
    .on('broadcast', { event: 'guest-invite' }, ({ payload }) => { if (payload && payload.uid === S.user.id && S.live && S.live.role === 'viewer') promptGuest(); })
    .on('broadcast', { event: 'guest-kick' }, ({ payload }) => { if (payload && payload.uid === S.user.id && S.live && S.live.guest) stopGuest(true); })
    .on('broadcast', { event: 'kick' }, ({ payload }) => { if (payload && payload.uid === S.user.id) { toast('You were removed from this live'); leaveLive(); } })
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'live_messages', filter: 'stream_id=eq.' + L.id }, p => addLiveMsg(p.new))
    .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'live_streams', filter: 'id=eq.' + L.id }, p => { if (p.new && p.new.status === 'ended' && S.live && S.live.role === 'viewer' && S.live.id === L.id) { toast('The live has ended'); leaveLive(); } })
    .subscribe(st => { if (st === 'SUBSCRIBED') { try { L.ch.track({ at: Date.now() }); } catch (e) {} } });
  sb.from('live_messages').select('id,stream_id,user_id,body').eq('stream_id', L.id).order('id', { ascending: false }).limit(15).then(async ({ data }) => {
    if (!data || !S.live || S.live.id !== L.id) return; await loadProfiles(data.map(x => x.user_id));
    data.reverse().forEach(r => { if (!L.msgs.some(m => m.id === r.id)) L.msgs.push({ id: r.id, uid: r.user_id, t: r.body }); }); paintLiveMsgs();
  });
}
async function leaveLive() {
  const L = S.live; if (!L) return; S.live = null;
  (L.timers || []).forEach(t => clearInterval(t));
  try { if (L.ch) sb.removeChannel(L.ch); } catch (e) {}
  try { if (L.tracks) L.tracks.forEach(t => { t.stop(); t.close(); }); } catch (e) {}
  try { if (L.client) { L.client.removeAllListeners(); await L.client.leave(); } } catch (e) {}
  paintLive();
}
async function startLive() {
  if (S.live) return; const title = ($('#lvt') ? $('#lvt').value.trim() : '').slice(0, 80);
  const fail = m => { busy('#lvgo', false, 'Start streaming'); toast(m); };
  busy('#lvgo', true, 'Starting...');
  let AR; try { AR = await loadAgora(); } catch (e) { return fail('Could not load the live video tool. Check your internet.'); }
  let tracks;
  try { const cfg = S.saver ? { width: 480, height: 854, frameRate: 20, bitrateMax: 600 } : { width: 720, height: 1280, frameRate: 24, bitrateMax: 1500 }; tracks = await AR.createMicrophoneAndCameraTracks({}, { encoderConfig: cfg }); }
  catch (e) { return fail('Please allow the camera and microphone to go live'); }
  const closeAll = () => tracks.forEach(t => { try { t.stop(); t.close(); } catch (x) {} });
  const { data: id, error } = await sb.rpc('start_live', { p_title: title || null });
  if (error || !id) { closeAll(); return fail('Could not start the live'); }
  let tk; try { tk = await liveToken(S.user.id, 'host'); } catch (e) { closeAll(); await sb.rpc('end_live'); return fail('Could not connect to the live service'); }
  const client = AR.createClient({ mode: 'live', codec: 'vp8' }); client.setClientRole('host');
  try { await client.join(tk.appId, tk.channel, tk.token, tk.uid); await client.publish(tracks); }
  catch (e) { closeAll(); try { await client.leave(); } catch (x) {} await sb.rpc('end_live'); return fail('Could not go live (' + ((e && (e.code || e.message)) || 'error') + ')'); }
  client.on('token-privilege-will-expire', async () => { try { const t = await liveToken(S.user.id, 'host'); await client.renewToken(t.token); } catch (e) {} });
  closeSheet();
  S.live = { id, host: S.user.id, role: 'host', client, tracks, title, msgs: [], viewers: 0, started: Date.now(), peak: 0, timers: [] };
  S.live.save = !!S.liveSave; paintLive(); joinLiveRoom(); startReplayRecording(S.live);
  S.live.timers.push(setInterval(() => { const L = S.live; if (L) { L.peak = Math.max(L.peak, L.viewers); sb.rpc('live_ping', { p_stream: L.id, p_viewers: L.peak }); if (L.rec && L.rec.ok > 0) sb.rpc('save_live_replay', { p_stream: L.id, p_parts: L.rec.ok, p_ext: L.rec.ext, p_seconds: Math.floor((Date.now() - L.started) / 1000) }); } }, 20000));
}
async function watchLive(streamId, hostId) {
  if (S.live || S.call) return toast('Finish your live or call first');
  let AR; try { AR = await loadAgora(); } catch (e) { return toast('Could not load the live video tool. Check your internet.'); }
  let tk; try { tk = await liveToken(hostId, 'audience'); } catch (e) { return toast(/removed/i.test(e.message || '') ? 'You were removed from this live' : 'This live is not on right now'); }
  await loadProfiles([hostId]);
  const client = AR.createClient({ mode: 'live', codec: 'vp8' }); client.setClientRole('audience');
  S.live = { id: tk.streamId || streamId, host: hostId, role: 'viewer', client, title: ((S.lives || []).find(l => l.id === streamId) || {}).title || '', msgs: [], viewers: 0, timers: [] };
  paintLive();
  client.on('user-published', async (user, type) => {
    try { await client.subscribe(user, type); } catch (e) { return; }
    if (type === 'video') liveTile(user.uid, user.videoTrack);
    if (type === 'audio') user.audioTrack.play();
  });
  client.on('user-left', user => { if (!(S.live && S.live.client === client)) return; if (user.uid === agoraUid(hostId)) { toast('The live has ended'); leaveLive(); } else dropTile(user.uid); });
  client.on('user-unpublished', (user, type) => { if (type === 'video') dropTile(user.uid); });
  client.on('token-privilege-will-expire', async () => { try { const t = await liveToken(hostId, 'audience'); await client.renewToken(t.token); } catch (e) {} });
  try { await client.join(tk.appId, tk.channel, tk.token, tk.uid); }
  catch (e) { leaveLive(); return toast('Could not join the live'); }
  joinLiveRoom();
}

/* ---------- translation ---------- */
const TLANGS = [['en', 'English'], ['am', 'አማርኛ (Amharic)'], ['om', 'Afaan Oromoo'], ['ti', 'ትግርኛ (Tigrinya)'], ['so', 'Soomaali'], ['sw', 'Kiswahili'], ['ar', 'العربية (Arabic)'], ['fr', 'Français'], ['es', 'Español'], ['pt', 'Português'], ['de', 'Deutsch'], ['it', 'Italiano'], ['ru', 'Русский'], ['zh', '中文 (Chinese)'], ['ja', '日本語'], ['ko', '한국어'], ['hi', 'हिन्दी'], ['bn', 'বাংলা'], ['ur', 'اردو'], ['tr', 'Türkçe'], ['id', 'Bahasa Indonesia'], ['vi', 'Tiếng Việt'], ['th', 'ไทย'], ['nl', 'Nederlands'], ['pl', 'Polski'], ['uk', 'Українська'], ['fa', 'فارسی'], ['he', 'עברית'], ['ha', 'Hausa'], ['yo', 'Yorùbá'], ['ig', 'Igbo'], ['zu', 'isiZulu'], ['af', 'Afrikaans'], ['rw', 'Kinyarwanda'], ['mg', 'Malagasy']];
const tlangName = c => (TLANGS.find(x => x[0] === c) || [c, c])[1];
const txOk = t => typeof t === 'string' && t.trim().length >= 2 && /\p{L}/u.test(t) && !/^kihelp:\/\//.test(t) && !((S.tlang || defTlang()) === 'en' && looksEnglish(t));
const txShow = (k, raw) => (S.txon.has(k) && S.txout[k]) ? S.txout[k] : raw;
function txLink(k, raw) {
  if (!txOk(raw)) return '';
  S.txsrc[k] = raw;
  return S.txon.has(k) ? `<button class="txl" data-a="txt" data-k="${k}">Translated to ${esc(tlangName(S.tlang))} · See original</button><button class="txl" data-a="txchg">Change language</button>` : `<button class="txl" data-a="txt" data-k="${k}">See translation</button>`;
}
async function translateText(text, target) {
  const { data: { session } } = await sb.auth.getSession();
  const r = await fetch(SUPA_URL + '/functions/v1/translate', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + (session ? session.access_token : ''), apikey: SUPA_KEY }, body: JSON.stringify({ text: text.slice(0, 1500), target }) });
  const j = await r.json().catch(() => ({})); if (!r.ok || !j.translated) throw new Error(j.error || 'translate'); return j.translated;
}
function txRepaint() { repaint(); if (S.vcOpen && $('#vcl')) paintVList(); if ($('#msgs')) { const t = curThread(); if (t) paintMsgs(t); } if ($('#gmsgs')) paintGroupMsgs(); }
async function doTranslate(k) {
  const raw = S.txsrc[k]; if (!raw) return;
  if (!S.txout[k]) { toast('Translating...'); try { S.txout[k] = await translateText(raw, S.tlang); } catch (e) { return toast('Could not translate right now. Try again soon.'); } }
  S.txon.add(k); txRepaint();
}
function openTxLang() {
  sheet(`<h2>Translate into</h2><div class="langlist">${TLANGS.map(([c, n]) => `<button class="optrow ${S.tlang === c ? 'sel' : ''}" data-a="txlang" data-id="${c}"><span>${esc(n)}</span><span class="rdio"></span></button>`).join('')}</div>`);
}
function setTlang(c) { S.tlang = c; saveSettings(); S.txon.clear(); S.txout = {}; }
document.addEventListener('change', e => { if (e.target.id === 'tlang') { setTlang(e.target.value); toast('Translation language saved'); } });

/* ---------- profile: banner, links, tabs ---------- */
const bannerHTML = p => safeUrl(p && p.banner_url) ? `<div class="banner"><img src="${esc(p.banner_url)}" alt=""></div>` : '<div class="banner nob"></div>';
const linksHTML = p => {
  const L = (Array.isArray(p && p.links) ? p.links : []).filter(l => l && /^https:\/\//i.test(l.url || ''));
  return L.length ? `<div class="plinks">${L.map(l => { let h = ''; try { h = new URL(l.url).hostname.replace(/^www\./, ''); } catch (e) {} return `<a class="lnk" href="${esc(l.url)}" target="_blank" rel="noopener nofollow ugc">🔗 ${esc(l.label || h)}</a>`; }).join('')}</div>` : '';
};
function mediaGrid(posts, type) {
  const cells = [];
  (posts || []).forEach(p => (p.media || []).forEach((m, i) => { if (m.type === type) cells.push(`<button data-a="gview" data-id="${p.id}" data-i="${i}">${type === 'video' ? `<video src="${esc(m.url)}#t=0.1" muted playsinline preload="metadata"></video>` : `<img src="${esc(m.url)}" alt="" loading="lazy">`}</button>`); }));
  return cells.length ? `<div class="mgrid">${cells.join('')}</div>` : `<div class="empty" style="padding:30px 16px">No ${type === 'video' ? 'videos' : 'photos'} yet.</div>`;
}
const ptabs = cur => `<div class="ptabs">${[['posts', 'Posts'], ['photos', 'Photos'], ['videos', 'Videos']].map(([k, l]) => `<button class="${cur === k ? 'on' : ''}" data-a="ptab" data-id="${k}">${l}</button>`).join('')}</div>`;
function meTabs() {
  const t = S.mtab || 'posts';
  const body = t === 'posts' ? (S.myPosts.length ? S.myPosts.map(postCard).join('') : '<div class="empty" style="padding:20px 16px">No posts yet.</div>')
    : t === 'photos' ? mediaGrid(S.myPosts, 'image') : (vgridHTML(S.myVideos) + mediaGrid(S.myPosts, 'video'));
  return ptabs(t) + body;
}

/* ---------- marketplace: retail + wholesale, orders, quotations, reviews ---------- */
const cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
const ST = { placed: 'Placed', confirmed: 'Confirmed', shipped: 'Shipped', delivered: 'Delivered', completed: 'Completed', canceled: 'Canceled' };
function mkBar() {
  return `<div class="chips mkbar">${[['all', 'All'], ['retail', 'Retail'], ['wholesale', 'Wholesale'], ['custom', 'Custom-made']].map(([k, l]) => `<button class="chip ${(S.mmode || 'all') === k ? 'on' : ''}" data-a="mmode" data-id="${k}">${l}</button>`).join('')}<button class="chip hl" data-a="openorders">🧾 Orders</button><button class="chip hl" data-a="rfqhub">📨 Quotes</button><button class="chip hl" data-a="listshub">💝 Lists</button><button class="chip hl" data-a="deliverhub">🚚 Delivery</button><button class="chip hl" data-a="cartopen">🛒 Cart${S.cart.length ? ' (' + S.cart.length + ')' : ''}</button></div>`;
}
function sellExtras() {
  const v = id => { const e = $('#' + id); return e ? e.value.trim() : ''; };
  const num = id => { const x = parseFloat(v(id)); return isFinite(x) && x >= 0 ? x : null; };
  const tiers = [];
  for (let i = 0; i < 3; i++) { const q = parseInt(v('stq' + i), 10), p = num('stp' + i); if (q >= 2 && p != null) tiers.push({ min_qty: q, price: p }); }
  tiers.sort((a, b) => a.min_qty - b.min_qty);
  const attrs = {}; for (let i = 0; i < 4; i++) { const k = v('sak' + i), val = v('sav' + i); if (k && val) attrs[k.slice(0, 30)] = val.slice(0, 60); }
  const moq = parseInt(v('smoq'), 10), stock = parseInt(v('sstock'), 10), prep = parseInt(v('sprep'), 10);
  const o = { sale_modes: S.sellModes && S.sellModes.size ? [...S.sellModes] : ['retail'], price_tiers: tiers, item_attributes: attrs };
  if (v('scond')) o.condition = v('scond'); if (v('sbrand')) o.brand = v('sbrand'); if (v('smodel')) o.model = v('smodel'); if (v('sorig')) o.origin_country = v('sorig');
  if (moq >= 1) o.moq = moq; if (stock >= 0) o.stock = stock; if (prep >= 0 && prep <= 120) o.prep_days = prep;
  const pmin = num('spmin'), pmax = num('spmax'); if (pmin != null && pmax != null && pmax >= pmin) { o.min_price = pmin; o.max_price = pmax; }
  const sp = num('ssamp'); if (sp != null) o.sample_price = sp;
  const dp = parseInt(v('sdisc'), 10); if (dp > 0 && dp <= 90) { o.discount_pct = dp; if (v('sdiscu')) o.discount_until = new Date(v('sdiscu') + 'T23:59:59').toISOString(); }
  if (v('skind') === 'rental') { o.listing_kind = 'rental'; const rp = num('srent'), dd = num('sdep'); if (rp != null) o.rent_price_day = rp; if (dd != null) o.rent_deposit = dd; }
  if (S.pin) { o.lat = S.pin.lat; o.lng = S.pin.lng; o.place_name = S.pin.name || null; }
  return o;
}
function unitFor(l, q) { let u = l.price, best = 0; (l.tiers || []).forEach(t => { if (t.min_qty <= q && t.min_qty >= best) { best = t.min_qty; u = t.price; } }); return discOn(l) ? Math.round(u * (100 - l.disc)) / 100 : u; }
function paintBuy() {
  const B = S.buy, l = B && S.products.find(x => x.id == B.id); if (!l) return;
  const u = unitFor(l, B.qty), keep = ['#bad', '#bco', '#bno'].map(s => $(s) ? $(s).value : '');
  sheet(`<h2>Buy now</h2><p><b>${esc(l.title)}</b></p>
    <div class="qty"><button data-a="bqty" data-id="-1" aria-label="Fewer">−</button><b>${B.qty}</b><button data-a="bqty" data-id="1" aria-label="More">+</button></div>
    ${(l.moq || 1) > 1 ? `<div class="ls">Minimum order ${l.moq}</div>` : ''}${l.stock != null ? `<div class="ls">${l.stock} in stock</div>` : ''}
    <div class="note"><b>${fmt(u, l.cur)} each</b> · Total <b>${fmt(u * B.qty, l.cur)}</b><br>Delivery cost is agreed with the seller. Online payment is not connected yet, so you arrange payment with the seller.</div>
    <div class="fld"><label for="bad">Delivery address</label><textarea id="bad" maxlength="300" placeholder="Area, city, landmark">${esc(keep[0])}</textarea></div>
    <div class="fld"><label for="bco">Country</label><input id="bco" maxlength="60" value="${esc(keep[1])}"></div>
    <div class="fld"><label for="bno">Note to seller (optional)</label><input id="bno" maxlength="500" value="${esc(keep[2])}"></div>
    <button class="btn" id="bgo" data-a="bgo">Place order</button>`);
}
async function openOrders() {
  const tab = S.otab || 'buy';
  $('#over').innerHTML = `<div class="screen"><header><button class="ibtn flip" data-a="back" aria-label="Back">${I.back}</button><b class="ttl">Orders</b></header><div class="setbody"><div class="seg" style="margin:12px 16px">${[['buy', 'Buying'], ['sell', 'Selling']].map(([k, l]) => `<button class="${tab === k ? 'on' : ''}" data-a="otab" data-id="${k}">${l}</button>`).join('')}</div><div id="olist"><div class="empty" style="padding:40px">Loading...</div></div></div></div>`;
  const { data, error } = await sb.from('orders').select('*').eq(tab === 'buy' ? 'buyer_id' : 'seller_id', S.user.id).order('created_at', { ascending: false }).limit(100);
  const box = $('#olist'); if (!box) return;
  if (error) { box.innerHTML = '<div class="empty" style="padding:40px">Could not load orders.</div>'; return; }
  S.orders = data || []; await loadProfiles(S.orders.map(o => tab === 'buy' ? o.seller_id : o.buyer_id));
  box.innerHTML = S.orders.length ? S.orders.map(o => { const other = tab === 'buy' ? o.seller_id : o.buyer_id; return `<button class="ordrow" data-a="ord" data-id="${o.id}"><span class="tx"><b>${esc(o.title)}</b><span class="ls" style="display:block">x${o.qty} · ${fmt(o.total, o.currency)} · ${esc(nameOf(other))}</span><span class="ls" style="display:block">${new Date(o.created_at).toLocaleDateString()}</span></span><span class="pbadge st-${o.status}">${ST[o.status] || o.status}</span></button>`; }).join('') : `<div class="empty" style="padding:50px 24px">${tab === 'buy' ? 'You have not bought anything yet.<br>Open Market and tap Buy now.' : 'No orders yet.<br>When someone buys your item it appears here.'}</div>`;
  if (tab === 'sell' && S.orders.length) box.insertAdjacentHTML('afterbegin', salesCard());
}
async function openRfqHub() {
  const tab = S.rtab || 'mine';
  $('#over').innerHTML = `<div class="screen"><header><button class="ibtn flip" data-a="back" aria-label="Back">${I.back}</button><b class="ttl">Quotes</b><span style="flex:1"></span><button class="hbtn" data-a="rfqnew">${I.plus}Request</button></header><div class="setbody"><div class="seg" style="margin:12px 16px">${[['mine', 'My requests'], ['open', 'Open requests']].map(([k, l]) => `<button class="${tab === k ? 'on' : ''}" data-a="rtab" data-id="${k}">${l}</button>`).join('')}</div><div id="rlist"><div class="empty" style="padding:40px">Loading...</div></div></div></div>`;
  let q = sb.from('rfqs').select('*').order('created_at', { ascending: false }).limit(60);
  q = tab === 'mine' ? q.eq('buyer_id', S.user.id) : q.eq('status', 'open').neq('buyer_id', S.user.id);
  const { data, error } = await q; const box = $('#rlist'); if (!box) return;
  if (error) { box.innerHTML = '<div class="empty" style="padding:40px">Could not load requests.</div>'; return; }
  S.rfqs = data || [];
  box.innerHTML = S.rfqs.length ? S.rfqs.map(r => `<button class="ordrow" data-a="rfq" data-id="${r.id}"><span class="tx"><b>${esc(r.title)}</b><span class="ls" style="display:block">${r.qty} wanted${r.dest_country ? ' · ' + esc(r.dest_country) : ''}${r.needed_by ? ' · by ' + esc(r.needed_by) : ''}</span></span><span class="pbadge">${r.status === 'open' ? 'Open' : r.status === 'awarded' ? 'Awarded' : 'Closed'}</span></button>`).join('') : `<div class="empty" style="padding:50px 24px">${tab === 'mine' ? 'You have no requests.<br>Tap Request to ask suppliers for a price.' : 'No open requests right now.'}</div>`;
}
function rfqForm(pre) {
  pre = pre || {};
  sheet(`<h2>Request a quote</h2><p class="ls" style="margin-bottom:8px">Describe what you need. Suppliers send you offers, and you choose one.</p>
    <div class="fld"><label for="rt">What do you need?</label><input id="rt" maxlength="100" value="${esc(pre.title || '')}" placeholder="e.g. 500 school notebooks"></div>
    <div class="fld"><label>Quantity and category</label><div class="lkrow"><input id="rq" type="number" inputmode="numeric" min="1" placeholder="Quantity" value="${pre.qty || ''}"><select id="rc">${CATS.slice(1).map(c => `<option ${pre.cat === c ? 'selected' : ''}>${c}</option>`).join('')}</select></div></div>
    <div class="fld"><label for="rd">Details and specifications</label><textarea id="rd" maxlength="1000" placeholder="Size, colour, material, branding, packaging">${esc(pre.desc || '')}</textarea></div>
    <div class="fld"><label>Deliver to</label><div class="lkrow"><input id="rco" maxlength="60" placeholder="Country"><input id="rci" maxlength="60" placeholder="City"></div></div>
    <div class="fld"><label for="rn">Needed by (optional)</label><input id="rn" type="date"></div>
    <button class="btn" id="rgo" data-a="rfqsave">Send request</button>`);
}
async function openRfq(id) {
  const r = (S.rfqs || []).find(x => x.id === id); if (!r) return; const mine = r.buyer_id === S.user.id;
  const head = `<h2>${esc(r.title)}</h2><p class="ls">${r.qty} wanted${r.dest_country ? ' · ' + esc(r.dest_country) + (r.dest_city ? ', ' + esc(r.dest_city) : '') : ''}${r.needed_by ? ' · needed by ' + esc(r.needed_by) : ''}</p>${r.description ? `<p style="white-space:pre-wrap">${esc(r.description)}</p>` : ''}`;
  if (mine) {
    sheet(head + '<div class="ls" id="ofl">Loading offers...</div>');
    const { data } = await sb.from('rfq_offers').select('*').eq('rfq_id', id).order('unit_price', { ascending: true });
    const offers = data || []; await loadProfiles(offers.map(o => o.seller_id)); S.offers = offers; const el = $('#ofl'); if (!el) return;
    el.outerHTML = `<h3 class="sub" style="padding:0">Offers (${offers.length})</h3>${offers.length ? offers.map(o => `<div class="offer"><div class="orow"><b>${esc(nameOf(o.seller_id))}</b><b>${fmt(o.unit_price, o.currency)} each</b></div><div class="ls">Total ${fmt(o.unit_price * o.qty, o.currency)} for ${o.qty} · ready in ${o.lead_days} day${o.lead_days === 1 ? '' : 's'}${o.valid_until ? ' · valid until ' + esc(o.valid_until) : ''}</div>${o.note ? `<p class="ls">${esc(o.note)}</p>` : ''}${r.status === 'open' ? `<div class="row2"><button class="btn sm2" data-a="ofacc" data-id="${o.id}">Accept offer</button><button class="btn alt sm2" data-a="msgu" data-id="${o.seller_id}">Message</button></div>` : `<span class="pbadge">${o.status === 'accepted' ? 'Accepted' : o.status === 'declined' ? 'Not chosen' : 'Sent'}</span>`}</div>`).join('') : '<div class="empty" style="padding:16px">No offers yet. Suppliers will answer here.</div>'}${r.status === 'open' ? `<button class="btn alt" data-a="rfqclose" data-id="${r.id}">Close this request</button>` : ''}`;
  } else {
    const { data } = await sb.from('rfq_offers').select('*').eq('rfq_id', id).eq('seller_id', S.user.id).maybeSingle(); const o = data || {};
    sheet(head + `<h3 class="sub" style="padding:0">Your offer</h3>
      <div class="fld"><label>Price each and currency</label><div class="lkrow"><input id="op" type="number" inputmode="decimal" min="0" placeholder="Price each" value="${o.unit_price != null ? o.unit_price : ''}"><select id="ocu">${CURS.map(c => `<option ${o.currency === c ? 'selected' : ''}>${c}</option>`).join('')}</select></div></div>
      <div class="fld"><label>Quantity and days to prepare</label><div class="lkrow"><input id="oq" type="number" inputmode="numeric" min="1" value="${o.qty || r.qty}"><input id="ol" type="number" inputmode="numeric" min="0" placeholder="Days" value="${o.lead_days != null ? o.lead_days : ''}"></div></div>
      <div class="fld"><label for="ov">Offer valid until</label><input id="ov" type="date" value="${esc(o.valid_until || '')}"></div>
      <div class="fld"><label for="on">Note (customisation, shipping, terms)</label><textarea id="on" maxlength="500">${esc(o.note || '')}</textarea></div>
      <button class="btn" id="ogo" data-a="offsub" data-id="${r.id}">${o.id ? 'Update offer' : 'Send offer'}</button>`);
  }
}
async function openOrder(id) {
  const o = (S.orders || []).find(x => x.id === id); if (!o) return;
  const buyer = o.buyer_id === S.user.id, other = buyer ? o.seller_id : o.buyer_id; S.curOrder = o.id;
  const acts = [];
  if (!buyer) { if (o.status === 'placed') acts.push(['confirmed', 'Confirm order', 1], ['canceled', 'Decline order', 0]); else if (o.status === 'confirmed') acts.push(['shipped', 'Mark as shipped', 1], ['canceled', 'Cancel order', 0]); else if (o.status === 'shipped') acts.push(['delivered', 'Mark as delivered', 1]); }
  else { if (o.status === 'placed' || o.status === 'confirmed') acts.push(['canceled', 'Cancel order', 0]); if (o.status === 'delivered') acts.push(['completed', 'Confirm I received it', 1]); }
  let reviewed = false;
  if (buyer && o.status === 'completed') { const { data } = await sb.from('seller_reviews').select('id').eq('order_id', o.id).maybeSingle(); reviewed = !!data; }
  const steps = ['placed', 'confirmed', 'shipped', 'delivered', 'completed'], at = steps.indexOf(o.status);
  sheet(`<h2>${esc(o.title)}</h2>
    <div class="steps">${o.status === 'canceled' ? '<span class="pbadge st-canceled">Canceled</span>' : steps.map((s, i) => `<span class="${i <= at ? 'on' : ''}">${ST[s]}</span>`).join('')}</div>
    <div class="specs"><div><span>Quantity</span><b>${o.qty}</b></div><div><span>Price each</span><b>${fmt(o.unit_price, o.currency)}</b></div><div><span>Total</span><b>${fmt(o.total, o.currency)}</b></div><div><span>${buyer ? 'Seller' : 'Buyer'}</span><b>${esc(nameOf(other))}</b></div>${o.dest_address ? `<div><span>Deliver to</span><b>${esc(o.dest_address)}${o.dest_country ? ', ' + esc(o.dest_country) : ''}</b></div>` : ''}${o.note ? `<div><span>Note</span><b>${esc(o.note)}</b></div>` : ''}<div><span>Ordered</span><b>${new Date(o.created_at).toLocaleString()}</b></div><div><span>Source</span><b>${o.source === 'quote' ? 'Accepted quotation' : 'Listing'}</b></div></div>
    <p class="ls">Payment is arranged between you and the ${buyer ? 'seller' : 'buyer'} for now. Delivery estimates are not guarantees.</p>
    ${acts.map(([s, l, pri]) => `<button class="btn ${pri ? '' : 'alt'}" data-a="ordset" data-s="${s}">${l}</button>`).join('')}
    ${buyer && o.status === 'completed' && !reviewed ? '<button class="btn" data-a="review">★ Leave a review</button>' : ''}${reviewed ? '<div class="note">Thanks, your review is saved.</div>' : ''}
    <button class="btn alt" data-a="msgu" data-id="${other}">Message ${esc(nameOf(other))}</button>`);
}

function paintReview() {
  const n = S.stars || 5;
  sheet(`<h2>Review the seller</h2><div class="stars">${[1, 2, 3, 4, 5].map(i => `<button class="${i <= n ? 'on' : ''}" data-a="rstar" data-id="${i}" aria-label="${i} star${i === 1 ? '' : 's'}">★</button>`).join('')}</div>
    <div class="dots" style="justify-content:center;margin:6px 0">${RTAGS.map(t => `<button class="chip ${(S.rtags || []).indexOf(t) >= 0 ? 'on' : ''}" data-a="rtag" data-id="${esc(t)}">${t}</button>`).join('')}</div>
    <div class="fld"><label for="rvb">Your feedback (optional)</label><textarea id="rvb" maxlength="500" placeholder="How was the item and the service?">${esc(($('#rvb') || {}).value || '')}</textarea></div><button class="btn" data-a="rsub">Submit review</button><p class="ls">Only buyers with a completed order can review.</p>`);
}

/* ---------- v0.21: currency, delivery, cases, wish lists, compare, QR, highlights, drafts, account safeguard ---------- */
const DCURS = ['USD', 'EUR', 'GBP', 'ETB', 'KES', 'UGX', 'TZS', 'RWF', 'NGN', 'GHS', 'ZAR', 'EGP', 'AED', 'SAR', 'CNY', 'INR', 'TRY', 'CAD', 'AUD'];
async function loadFx() {
  const fill = rows => { S.fx = {}; (rows || []).forEach(x => { S.fx[x.code] = +x.per_usd; }); S.fx.USD = 1; };
  try {
    const { data } = await sb.from('fx_rates').select('code,per_usd,updated_at'); fill(data);
    const age = data && data.length ? Date.now() - Math.max.apply(null, data.map(r => +new Date(r.updated_at))) : Infinity;
    if (age > 24 * 3600e3) {
      fetch(SUPA_URL + '/functions/v1/fx-update', { method: 'POST', headers: { apikey: SUPA_KEY, 'Content-Type': 'application/json' }, body: '{}' })
        .then(() => sb.from('fx_rates').select('code,per_usd')).then(r => { if (r && r.data && r.data.length) { fill(r.data); if (S.dcur) render(true); } }).catch(() => {});
    }
  } catch (e) {}
}
document.addEventListener('change', async e => { if (e.target.id === 'callfrom') { const v = e.target.value; const { error } = await sb.from('profiles').update({ call_from: v }).eq('id', S.user.id); if (error) return toast('Could not save'); S.profile.call_from = v; toast('Saved'); } });
document.addEventListener('change', e => { if (e.target.id === 'dcur') { S.dcur = e.target.value || ''; saveSettings(); render(true); toast('Saved'); } });

/* delivery */
const DMETH = { motorbike: '🏍️ Motorbike', bicycle: '🚲 Bicycle', car: '🚗 Car', van: '🚐 Van', truck: '🚚 Truck', air: '✈️ Air', sea: '🚢 Sea', rail: '🚆 Rail', walking: '🚶 On foot' };
const DJ = { requested: 'Requested', accepted: 'Accepted', picked_up: 'Picked up', delivered: 'Delivered', declined: 'Declined', canceled: 'Canceled' };
const DPCOLS = 'user_id,name,country,areas,scope,methods,max_weight_kg,capacity_note,base_fee,fee_currency,per_km_fee,hours,limits,available';
const DSCOPE = { local: 'Local', international: 'International', both: 'Local and international' };
function fmtWindow(a, b, intl) {
  const d0 = new Date(a), d1 = new Date(b), same = d0.toDateString() === d1.toDateString(), today = d0.toDateString() === new Date().toDateString();
  const tm = d => d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }), dm = d => d.toLocaleDateString([], { month: 'short', day: 'numeric' });
  if (!intl && same) return (today ? 'Estimated arrival today, ' : 'Estimated arrival ' + dm(d0) + ', ') + tm(d0) + ' – ' + tm(d1);
  return 'Estimated delivery, ' + dm(d0) + ' – ' + dm(d1);
}
function estimate(o, pr, tier) {
  const prod = (S.products || []).find(x => x.id === o.product_id), prep = prod && prod.prep ? prod.prep : 0, H = 3600e3, now = Date.now();
  const same = (a, b) => a && b && a.trim().toLowerCase() === b.trim().toLowerCase();
  const intl = !!(o.dest_country && pr.country && !same(o.dest_country, pr.country));
  const t0 = now + ((tier === 'express' ? 1 : 3) + prep * 24) * H;
  const a = intl ? 120 + 48 : (tier === 'express' ? 1 : 2), b = intl ? 240 + 96 : (tier === 'express' ? 3 : 6);
  return { intl, prep, pickup: new Date(t0), from: new Date(t0 + a * H), to: new Date(t0 + b * H) };
}
const delFee = (pr, tier) => Math.round(Number(pr.base_fee || 0) * (tier === 'express' ? 1.5 : 1));
function providerList() {
  const q = (S.dq || '').trim().toLowerCase();
  const L = (S.dprov || []).filter(p => !q || (p.name + ' ' + (p.country || '') + ' ' + (p.areas || []).join(' ')).toLowerCase().includes(q));
  return L.length ? L.map(p => `<button class="ordrow" data-a="dprov" data-id="${p.user_id}"><span class="tx"><b>${esc(p.name)}</b><span class="ls" style="display:block">${(p.methods || []).map(m => DMETH[m] || m).join(' ')} · ${esc((p.areas || []).slice(0, 3).join(', ') || p.country || '')}</span><span class="ls" style="display:block">From ${fmt(p.base_fee, p.fee_currency)} · ${DSCOPE[p.scope] || p.scope}</span></span><span class="pbadge">View</span></button>`).join('') : '<div class="empty" style="padding:40px 24px">No couriers found. Try another area.</div>';
}
document.addEventListener('input', e => { if (e.target.id === 'dq') { S.dq = e.target.value; const l = $('#dlist'); if (l) l.innerHTML = providerList(); } });
async function openDelivery0() {
  const tab = S.dtab || 'find', me = S.user.id;
  $('#over').innerHTML = `<div class="screen"><header><button class="ibtn flip" data-a="back" aria-label="Back">${I.back}</button><b class="ttl">Delivery</b></header><div class="setbody"><div class="seg" style="margin:12px 16px">${[['find', 'Find a courier'], ['jobs', 'Deliveries'], ['me', 'Be a courier'], ['ver', 'Verify ID']].map(([k, l]) => `<button class="${tab === k ? 'on' : ''}" data-a="dtab" data-id="${k}">${l}</button>`).join('')}</div><div id="dbody"><div class="empty" style="padding:40px">Loading...</div></div></div></div>`;
  if (tab === 'find') {
    const { data, error } = await sb.from('delivery_providers').select(DPCOLS).eq('available', true).neq('user_id', me).limit(80);
    const b = $('#dbody'); if (!b) return; if (error) { b.innerHTML = '<div class="empty" style="padding:40px">Could not load couriers.</div>'; return; }
    S.dprov = data || [];
    b.innerHTML = `<div style="padding:0 16px 8px"><input id="dq" type="search" placeholder="Search by area or country" value="${esc(S.dq || '')}"></div><div id="dlist">${providerList()}</div>`;
  } else if (tab === 'jobs') {
    const { data, error } = await sb.from('delivery_jobs').select('*').or('provider_id.eq.' + me + ',requested_by.eq.' + me).order('created_at', { ascending: false }).limit(60);
    const b = $('#dbody'); if (!b) return; if (error) { b.innerHTML = '<div class="empty" style="padding:40px">Could not load deliveries.</div>'; return; }
    S.djobs = data || []; await loadProfiles(S.djobs.map(j => j.provider_id === me ? j.requested_by : j.provider_id));
    b.innerHTML = S.djobs.length ? S.djobs.map(j => { const asC = j.provider_id === me; return `<button class="ordrow" data-a="djob" data-id="${j.id}"><span class="tx"><b>${asC ? 'Job for ' + esc(nameOf(j.requested_by)) : 'Courier: ' + esc(nameOf(j.provider_id))}</b><span class="ls" style="display:block">${esc((j.dest_address || 'Destination not set').slice(0, 60))}</span><span class="ls" style="display:block">${fmt(j.fee, j.currency)}${j.eta_from ? ' · ' + esc(fmtWindow(j.eta_from, j.eta_to, false)) : ''}</span></span><span class="pbadge st-${j.status === 'delivered' ? 'completed' : j.status === 'declined' || j.status === 'canceled' ? 'canceled' : 'shipped'}">${DJ[j.status]}</span></button>`; }).join('') : '<div class="empty" style="padding:50px 24px">No deliveries yet.<br>Open an order and tap Arrange delivery.</div>';
  } else {
    const { data: m } = await sb.from('delivery_providers').select(DPCOLS).eq('user_id', me).maybeSingle();
    let phone = ''; if (m) { const r = await sb.rpc('get_provider_phone', { p_provider: me }); phone = r.data || ''; }
    S.dmeth = new Set((m && m.methods) || ['motorbike']); S.dscope = (m && m.scope) || 'local'; S.davail = m ? m.available : true; S.hasProv = !!m;
    const b = $('#dbody'); if (!b) return; const v = m || {};
    b.innerHTML = `<div style="padding:0 16px 24px"><p class="ls" style="margin-bottom:8px">Register to receive delivery jobs from buyers and sellers. Your phone number is only shown to people who book you.</p>
      <div class="fld"><label for="dn">Name or business name</label><input id="dn" maxlength="60" value="${esc(v.name || '')}"></div>
      <div class="fld"><label for="dph">Phone</label><input id="dph" type="tel" inputmode="tel" maxlength="25" placeholder="+251912345678" value="${esc(phone)}"></div>
      <div class="fld"><label for="dco">Country</label><input id="dco" maxlength="60" value="${esc(v.country || '')}"></div>
      <div class="fld"><label for="dar">Areas you serve (separate with commas)</label><input id="dar" maxlength="300" value="${esc((v.areas || []).join(', '))}" placeholder="Bole, Piassa, Merkato"></div>
      <div class="fld"><label>Service</label><div class="seg c3" id="dsc">${Object.entries(DSCOPE).map(([k, l]) => `<button class="${S.dscope === k ? 'on' : ''}" data-a="dscope" data-id="${k}">${k === 'both' ? 'Both' : l}</button>`).join('')}</div></div>
      <div class="fld"><label>Vehicle or method</label><div class="dots" id="dmt">${Object.entries(DMETH).map(([k, l]) => `<button class="chip ${S.dmeth.has(k) ? 'on' : ''}" data-a="dmeth" data-id="${k}">${l}</button>`).join('')}</div></div>
      <div class="fld"><label>Package capacity</label><div class="lkrow"><input id="dkg" type="number" inputmode="decimal" min="0" placeholder="Max kg" value="${v.max_weight_kg || ''}"><input id="dcn" maxlength="200" placeholder="Capacity notes" value="${esc(v.capacity_note || '')}"></div></div>
      <div class="fld"><label>Prices</label><div class="lkrow"><input id="dfee" type="number" inputmode="decimal" min="0" placeholder="Base fee" value="${v.base_fee != null ? v.base_fee : ''}"><select id="dfc">${CURS.map(c => `<option ${((v.fee_currency || 'ETB') === c) ? 'selected' : ''}>${c}</option>`).join('')}</select></div><input id="dkm" type="number" inputmode="decimal" min="0" placeholder="Extra fee per km (optional)" value="${v.per_km_fee != null ? v.per_km_fee : ''}" style="margin-top:8px"></div>
      <div class="fld"><label for="dhr">Working hours</label><input id="dhr" maxlength="100" placeholder="Mon to Sat, 8 AM to 6 PM" value="${esc(v.hours || '')}"></div>
      <div class="fld"><label for="dlm">Limits (what you do not carry)</label><input id="dlm" maxlength="200" value="${esc(v.limits || '')}"></div>
      <div class="srow" style="border:0;padding:6px 0 14px"><div><div class="lbl">Available for jobs</div></div>${sw2(S.davail, 'davail')}</div>
      <button class="btn" id="dsv" data-a="dsave">${m ? 'Save changes' : 'Register as a courier'}</button>${m ? '<button class="btn alt" data-a="ddel" style="margin-top:8px">Stop being a courier</button>' : ''}</div>`;
  }
}
async function pickProvider(orderId) {
  S.dreqOrder = orderId; sheet('<h2>Choose a courier</h2><div class="empty" style="padding:20px">Loading...</div>');
  const { data } = await sb.from('delivery_providers').select(DPCOLS).eq('available', true).neq('user_id', S.user.id).limit(30); S.dprov = data || [];
  const o = await getOrder(orderId); if (!o) return;
  sheet(`<h2>Choose a courier</h2>${S.dprov.length ? S.dprov.map(p => { const e = estimate(o, p, 'standard'); return `<button class="ordrow" style="padding-inline:0" data-a="dsel" data-id="${p.user_id}"><span class="tx"><b>${esc(p.name)}</b><span class="ls" style="display:block">${(p.methods || []).map(m => DMETH[m] || m).join(' ')} · ${DSCOPE[p.scope]}</span><span class="ls" style="display:block">${fmt(delFee(p, 'standard'), p.fee_currency)} · ${esc(fmtWindow(e.from, e.to, e.intl))}</span></span></button>`; }).join('') : '<div class="empty" style="padding:20px">No couriers are available yet.</div>'}`);
}
async function getOrder(id) {
  let o = (S.orders || []).find(x => x.id === id);
  if (!o) { const { data } = await sb.from('orders').select('*').eq('id', id).maybeSingle(); o = data; }
  return o || null;
}
async function paintDelReq() {
  const R = S.dreq; if (!R) return; const o = await getOrder(R.orderId), pr = (S.dprov || []).find(p => p.user_id === R.provider); if (!o || !pr) return;
  const e = estimate(o, pr, R.tier), keep = ['#dpu', '#ddt', '#dhn'].map(s => $(s) ? $(s).value : null);
  sheet(`<h2>Request ${esc(pr.name)}</h2>
    <div class="seg" style="margin-bottom:10px">${[['standard', 'Standard'], ['express', 'Express']].map(([k, l]) => `<button class="${R.tier === k ? 'on' : ''}" data-a="dtier" data-id="${k}">${l}</button>`).join('')}</div>
    <div class="note"><b>${esc(fmtWindow(e.from, e.to, e.intl))}</b><br>Fee: <b>${fmt(delFee(pr, R.tier), pr.fee_currency)}</b>${pr.per_km_fee ? ' plus ' + fmt(pr.per_km_fee, pr.fee_currency) + ' per km' : ''}<br>
    Preparation ${e.prep} day${e.prep === 1 ? '' : 's'} · pickup by ${e.pickup.toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })} · transit ${e.intl ? '5 to 10 days' : R.tier === 'express' ? '1 to 3 hours' : '2 to 6 hours'}${e.intl ? ' · includes about 2 to 4 days for customs' : ''}.<br><small>Estimates are not guarantees. They can change with traffic, availability and customs.</small></div>
    <div class="fld"><label for="dpu">Pickup address</label><textarea id="dpu" maxlength="300" placeholder="Where the courier collects the package">${esc(keep[0] != null ? keep[0] : '')}</textarea></div>
    <div class="fld"><label for="ddt">Delivery address</label><textarea id="ddt" maxlength="300">${esc(keep[1] != null ? keep[1] : (o.dest_address || ''))}</textarea></div>
    <div class="fld"><label for="dhn">Handling instructions (optional)</label><input id="dhn" maxlength="200" placeholder="Fragile, keep dry..." value="${esc(keep[2] || '')}"></div>
    <div class="dots" style="margin:4px 0 8px"><button class="chip ${(R.pay || 'cash') === 'cash' ? 'on' : ''}" data-a="dpay" data-id="cash">Pay the courier directly</button><button class="chip ${R.pay === 'wallet' ? 'on' : ''}" data-a="dpay" data-id="wallet">Pay from my wallet</button></div><p class="ls" style="margin-bottom:8px">Wallet payments are held safely and released when the delivery is done. A 25% discount applies automatically when the courier is already going to the same area. If you cancel after the courier accepted, a 30 ETB fee goes to the courier.</p>
    <button class="btn" id="dgo" data-a="dgo">Send request</button>`);
}
function openJob(id) {
  const j = (S.djobs || []).find(x => x.id === id); if (!j) return; const me = S.user.id, asC = j.provider_id === me; S.curJob = j;
  const acts = asC ? (j.status === 'requested' ? [['accepted', 'Accept job', 1], ['declined', 'Decline', 0]] : j.status === 'accepted' ? [['picked_up', 'Mark as picked up', 1]] : j.status === 'picked_up' ? [['delivered', 'Mark as delivered', 1]] : []) : (j.status === 'requested' || j.status === 'accepted' ? [['canceled', 'Cancel request', 0]] : []);
  sheet(`<h2>Delivery ${esc(DJ[j.status])}</h2><div class="specs"><div><span>${asC ? 'Requested by' : 'Courier'}</span><b>${esc(nameOf(asC ? j.requested_by : j.provider_id))}</b></div><div><span>Pickup</span><b>${esc(j.pickup_address || 'Not set')}</b></div><div><span>Deliver to</span><b>${esc(j.dest_address || 'Not set')}</b></div>${j.handling ? `<div><span>Package</span><b>${esc(j.handling)}</b></div>` : ''}<div><span>Fee (${j.tier})</span><b>${fmt(j.fee, j.currency)}</b></div>${j.eta_from ? `<div><span>Estimate</span><b>${esc(fmtWindow(j.eta_from, j.eta_to, false))}</b></div>` : ''}${j.proof_url && safeUrl(j.proof_url) ? `<div><span>Proof</span><b><a href="${esc(j.proof_url)}" target="_blank" rel="noopener">Open photo</a></b></div>` : ''}</div>
    ${!asC ? '<div class="ls" id="jph">Loading courier phone...</div>' : ''}
    ${asC && j.status === 'picked_up' ? `<label class="up"><input type="file" id="dproof" accept="image/*" hidden><span>${I.plus}</span>Add a photo as proof of delivery</label>` : ''}
    ${acts.map(([s, l, pri]) => `<button class="btn ${pri ? '' : 'alt'}" data-a="djset" data-s="${s}">${l}</button>`).join('')}
    ${(j.status === 'accepted' || j.status === 'picked_up') ? `<button class="btn alt" data-a="tripshare" data-id="${j.id}">📍 Share live trip link</button><button class="btn alt red" data-a="sos" data-id="${j.id}">🆘 SOS</button>` : ''}${asC && (j.status === 'accepted' || j.status === 'picked_up') ? `<button class="btn alt" data-a="locshare" data-id="${j.id}">${S.locJob === j.id ? 'Stop sharing my location' : 'Share my live location'}</button>` : ''}${!asC && j.status === 'delivered' ? `<button class="btn" data-a="ratecourier" data-id="${j.id}">★ Rate this courier</button>` : ''}${j.fee_held > 0 ? `<div class="ls">Fee held in wallet: ${fmt(j.fee_held, j.currency)}${j.batched ? ' (shared route, 25% off)' : ''}</div>` : ''}
    <button class="btn alt" data-a="msgu" data-id="${asC ? j.requested_by : j.provider_id}">Message</button>`);
  if (!asC) sb.rpc('get_provider_phone', { p_provider: j.provider_id }).then(r => { const el = $('#jph'); if (el) el.innerHTML = r.data ? 'Courier phone: <a href="tel:' + esc(r.data) + '">' + esc(r.data) + '</a>' : ''; });
}

/* returns, refunds and disputes */
const DK = { return: 'Return the item', refund: 'Ask for a refund', not_received: 'Not received', not_as_described: 'Not as described', damaged: 'Damaged', other: 'Other problem' };
const DS = { open: 'Open', seller_replied: 'Seller replied', resolved: 'Resolved', closed: 'Withdrawn' };
async function openCase(id) {
  const [dq, mq] = await Promise.all([sb.from('disputes').select('*').eq('id', id).maybeSingle(), sb.from('dispute_messages').select('*').eq('dispute_id', id).order('created_at', { ascending: true })]);
  const d = dq.data; if (!d) return toast('Case not found'); const ms = mq.data || []; await loadProfiles(ms.map(m => m.sender_id)); S.curCase = d;
  const open = d.status === 'open' || d.status === 'seller_replied';
  sheet(`<h2>Case: ${esc(DK[d.kind] || d.kind)}</h2><span class="pbadge">${DS[d.status]}</span>${d.resolution ? `<div class="note">${esc(d.resolution)}</div>` : ''}
    <div class="thread">${ms.map(m => `<div class="dmsg ${m.sender_id === S.user.id ? 'me' : ''}"><b>${esc(nameOf(m.sender_id))}</b> <small>${esc(new Date(m.created_at).toLocaleString())}</small><p>${esc(m.body)}</p>${m.media_url && safeUrl(m.media_url) ? `<img src="${esc(m.media_url)}" alt="Evidence" loading="lazy">` : ''}</div>`).join('')}</div>
    ${open ? `<div class="fld"><textarea id="dmsg" maxlength="1000" placeholder="Write a message"></textarea></div><label class="up"><input type="file" id="dfile" accept="image/*" hidden><span>${I.plus}</span>Add a photo as evidence</label><button class="btn" id="dsend" data-a="dsend">Send</button><div class="row2"><button class="btn alt" data-a="dres">Mark as resolved</button>${d.opened_by === S.user.id ? '<button class="btn alt" data-a="dwith">Withdraw</button>' : ''}</div>` : ''}
    <p class="ls">KiHelp does not hold payments yet, so returns and refunds are agreed between buyer and seller. Keep messages polite and share clear evidence.</p>`);
}

/* order detail with delivery and cases */
async function openOrder(id) {
  const o = (S.orders || []).find(x => x.id === id); if (!o) return;
  const buyer = o.buyer_id === S.user.id, other = buyer ? o.seller_id : o.buyer_id; S.curOrder = o.id;
  const [rv, jb, dp] = await Promise.all([
    buyer && o.status === 'completed' ? sb.from('seller_reviews').select('id').eq('order_id', o.id).maybeSingle() : Promise.resolve({ data: null }),
    sb.from('delivery_jobs').select('*').eq('order_id', o.id).order('created_at', { ascending: false }).limit(1),
    sb.from('disputes').select('id,status,kind').eq('order_id', o.id).order('created_at', { ascending: false }).limit(1)
  ]);
  const reviewed = !!rv.data, job = (jb.data || [])[0], dis = (dp.data || [])[0];
  const acts = [];
  if (!buyer) { if (o.status === 'placed') acts.push(['confirmed', 'Confirm order', 1], ['canceled', 'Decline order', 0]); else if (o.status === 'confirmed') acts.push(['shipped', 'Mark as shipped', 1], ['canceled', 'Cancel order', 0]); else if (o.status === 'shipped') acts.push(['delivered', 'Mark as delivered', 1]); }
  else { if (o.status === 'placed' || o.status === 'confirmed') acts.push(['canceled', 'Cancel order', 0]); if (o.status === 'delivered') acts.push(['completed', 'Confirm I received it', 1]); }
  const steps = ['placed', 'confirmed', 'shipped', 'delivered', 'completed'], at = steps.indexOf(o.status);
  const active = job && (job.status === 'requested' || job.status === 'accepted' || job.status === 'picked_up');
  sheet(`<h2>${esc(o.title)}</h2>
    <div class="steps">${o.status === 'canceled' ? '<span class="pbadge st-canceled">Canceled</span>' : steps.map((s, i) => `<span class="${i <= at ? 'on' : ''}">${ST[s]}</span>`).join('')}</div>
    <div class="specs"><div><span>Quantity</span><b>${o.qty}</b></div><div><span>Price each</span><b>${fmt(o.unit_price, o.currency)}</b></div><div><span>Total</span><b>${fmt(o.total, o.currency)}</b></div><div><span>${buyer ? 'Seller' : 'Buyer'}</span><b>${esc(nameOf(other))}</b></div>${o.dest_address ? `<div><span>Deliver to</span><b>${esc(o.dest_address)}${o.dest_country ? ', ' + esc(o.dest_country) : ''}</b></div>` : ''}${o.note ? `<div><span>Note</span><b>${esc(o.note)}</b></div>` : ''}<div><span>Ordered</span><b>${esc(new Date(o.created_at).toLocaleString())}</b></div><div><span>Source</span><b>${o.source === 'quote' ? 'Accepted quotation' : 'Listing'}</b></div></div>
    <p class="ls">Payment is arranged between you and the ${buyer ? 'seller' : 'buyer'} for now. Delivery estimates are not guarantees.</p>
    ${acts.map(([s, l, pri]) => `<button class="btn ${pri ? '' : 'alt'}" data-a="ordset" data-s="${s}">${l}</button>`).join('')}
    ${buyer && o.escrow_status === 'none' && (o.status === 'placed' || o.status === 'confirmed') && o.currency === 'ETB' ? `<button class="btn" data-a="paywallet">🔒 Pay securely from my wallet</button>` : ''}${o.escrow_status === 'held' ? `<div class="note">🔒 <b>Payment is held in escrow.</b> ${buyer ? 'It is released to the seller when you confirm receipt, and refunded if the order is canceled.' : 'You receive it when the buyer confirms receipt.'}</div>` : ''}${o.escrow_status === 'released' ? '<div class="note">✅ Paid and released to the seller.</div>' : ''}${o.escrow_status === 'refunded' ? '<div class="note">↩ Refunded to the buyer\'s wallet.</div>' : ''}
    ${job ? `<div class="note"><b>🚚 Delivery: ${DJ[job.status]}</b>${job.eta_from ? '<br>' + esc(fmtWindow(job.eta_from, job.eta_to, false)) : ''}<br>Fee ${fmt(job.fee, job.currency)}</div>${(job.status === 'requested' || job.status === 'accepted') ? `<button class="btn alt" data-a="djcancel" data-id="${job.id}">Cancel delivery</button>` : ''}` : ''}
    ${!active && (o.status === 'placed' || o.status === 'confirmed' || o.status === 'shipped') ? '<button class="btn alt" data-a="dpick">🚚 Arrange delivery</button>' : ''}
    ${buyer && o.status === 'completed' && !reviewed ? '<button class="btn" data-a="review">★ Leave a review</button>' : ''}${reviewed ? '<div class="note">Thanks, your review is saved.</div>' : ''}
    ${dis ? `<button class="btn alt" data-a="dcase" data-id="${dis.id}">⚠️ View case (${DS[dis.status]})</button>` : (buyer && (o.status === 'shipped' || o.status === 'delivered' || o.status === 'completed') ? '<button class="btn alt" data-a="dopen">⚠️ Report a problem or ask for a return</button>' : '')}
    ${buyer && o.product_id && (o.status === 'completed' || o.status === 'canceled') ? '<button class="btn alt" data-a="reorder">🔁 Order again</button>' : ''}
    <button class="btn alt" data-a="msgu" data-id="${other}">Message ${esc(nameOf(other))}</button>`);
}

/* wish lists and comparing */
const mapProd = p => ({ id: p.id, title: p.title, price: Number(p.price), cur: p.currency || 'ETB', opt: p.price_type || 'fixed', cat: p.category || 'Other', sid: p.seller_id, who: nameOf(p.seller_id), desc: p.description || '', h: 100 + (p.id % 5) * 20,
  media: safeUrl(p.image_url) ? { type: 'image', url: p.image_url } : null, at: p.created_at, disc: p.discount_pct || 0, discUntil: p.discount_until, boosted: p.boosted_until, lat: p.lat, lng: p.lng, place: p.place_name, kind: p.listing_kind || 'sale', rentDay: p.rent_price_day, deposit: p.rent_deposit, cond: p.condition, brand: p.brand, model: p.model, origin: p.origin_country, modes: p.sale_modes || ['retail'], pmin: p.min_price, pmax: p.max_price, moq: p.moq || 1, stock: p.stock, tiers: Array.isArray(p.price_tiers) ? p.price_tiers : [], sample: p.sample_price, prep: p.prep_days, attrs: p.item_attributes || {} });
async function openLists() {
  $('#over').innerHTML = `<div class="screen"><header><button class="ibtn flip" data-a="back" aria-label="Back">${I.back}</button><b class="ttl">Wish lists</b><span style="flex:1"></span><button class="hbtn" data-a="wlnew">${I.plus}New list</button></header><div class="setbody" id="wlb"><div class="empty" style="padding:40px">Loading...</div></div></div>`;
  const { data, error } = await sb.from('wishlists').select('id,name,is_shared,wishlist_items(count)').eq('owner_id', S.user.id).order('created_at', { ascending: false });
  const b = $('#wlb'); if (!b) return; if (error) { b.innerHTML = '<div class="empty" style="padding:40px">Could not load your lists.</div>'; return; }
  S.wlists = data || [];
  b.innerHTML = S.wlists.length ? S.wlists.map(l => `<button class="ordrow" data-a="wlopen" data-id="${l.id}"><span class="tx"><b>${esc(l.name)}</b><span class="ls" style="display:block">${(l.wishlist_items && l.wishlist_items[0] ? l.wishlist_items[0].count : 0)} item(s)</span></span><span class="pbadge">${l.is_shared ? 'Shared' : 'Private'}</span></button>`).join('') : '<div class="empty" style="padding:50px 24px">No lists yet.<br>Open an item and tap Add to list.</div>';
}
async function openWishlist(id) {
  $('#over').innerHTML = `<div class="screen"><header><button class="ibtn flip" data-a="back" aria-label="Back">${I.back}</button><b class="ttl" id="wlt">List</b></header><div class="setbody" id="wlb"><div class="empty" style="padding:40px">Loading...</div></div></div>`;
  const { data: L } = await sb.from('wishlists').select('id,owner_id,name,is_shared').eq('id', id).maybeSingle(); const b = $('#wlb'); if (!b) return;
  if (!L) { b.innerHTML = '<div class="empty" style="padding:40px">This list is private or does not exist.</div>'; return; }
  const { data: it } = await sb.from('wishlist_items').select('product_id').eq('list_id', id); const ids = (it || []).map(x => x.product_id);
  let prods = []; if (ids.length) { const r = await sb.from('products').select('*').in('id', ids).eq('status', 'active'); prods = (r.data || []).map(mapProd); }
  await loadProfiles(prods.map(p => p.sid)); prods.forEach(p => { p.who = nameOf(p.sid); if (!S.products.find(x => x.id === p.id)) S.products.push(p); });
  S.curList = L; const own = L.owner_id === S.user.id, t = $('#wlt'); if (t) t.textContent = L.name;
  b.innerHTML = `<div class="dots" style="padding:12px 16px">${own ? `<button class="chip" data-a="wlshare">${L.is_shared ? '🌍 Shared: tap to make private' : '🔒 Private: tap to share'}</button>` : ''}${L.is_shared ? '<button class="chip" data-a="wlcopy">🔗 Copy link</button>' : ''}${own ? '<button class="chip" data-a="wldel">Delete list</button>' : ''}</div>${prods.length ? `<div class="grid">${prods.map(listingCard).join('')}</div>` : '<div class="empty" style="padding:40px 24px">This list is empty.</div>'}`;
}
function openCompare(id) {
  const base = S.products.find(x => x.id == id); if (!base) return;
  const same = S.products.filter(x => x.id !== base.id && x.cat === base.cat);
  const score = x => (base.brand && x.brand === base.brand ? 2 : 0) + (base.model && x.model === base.model ? 2 : 0);
  let items = [base].concat(same.sort((a, b) => score(b) - score(a)).slice(0, 3));
  const low = x => (x.tiers && x.tiers.length ? Math.min.apply(null, x.tiers.map(t => t.price).concat([x.price])) : x.price);
  const sort = S.cmpSort || 'price'; const rest = items.slice(1); if (sort === 'price') rest.sort((a, b) => low(a) - low(b)); items = [base].concat(rest);
  const row = (l, f) => `<tr><th>${l}</th>${items.map(x => `<td>${f(x)}</td>`).join('')}</tr>`;
  S.cmpId = id;
  sheet(`<h2>Compare similar items</h2><p class="ls">Matches use category, brand and model, not pictures.</p><div class="dots" style="margin:6px 0">${[['price', 'Lowest price first'], ['none', 'Best match first']].map(([k, l]) => `<button class="chip ${sort === k ? 'on' : ''}" data-a="cmpsort" data-id="${k}">${l}</button>`).join('')}</div>
    <div class="cmpwrap"><table class="cmp"><tr><th></th>${items.map(x => `<td><button class="lt" data-a="listing" data-id="${x.id}">${esc(x.title)}</button></td>`).join('')}</tr>
    ${row('Match', x => x.id === base.id ? 'This item' : (base.brand && base.model && x.brand === base.brand && x.model === base.model ? 'Exact model' : 'Similar'))}
    ${row('Price', x => esc(fmt(x.price, x.cur)))}${row('Lowest bulk price', x => x.tiers && x.tiers.length ? esc(fmt(low(x), x.cur)) : '—')}
    ${row('Condition', x => esc(cap(x.cond || '') || '—'))}${row('Min. order', x => x.moq || 1)}${row('In stock', x => x.stock != null ? x.stock : '—')}${row('Made in', x => esc(x.origin || '—'))}${row('Prepared in', x => x.prep != null ? x.prep + ' d' : '—')}${row('Seller', x => esc(x.who))}</table></div>`);
}

/* QR code */
function loadQR() {
  return new Promise((res, rej) => {
    if (window.qrcode) return res();
    const urls = ['https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js', 'https://unpkg.com/qrcode-generator@1.4.4/qrcode.js']; let i = 0;
    const next = () => { if (i >= urls.length) return rej(new Error('qr')); const s = document.createElement('script'); s.src = urls[i++]; s.onload = () => res(); s.onerror = next; document.head.appendChild(s); };
    next();
  });
}

/* story highlights */
S.hls = {};
async function loadHighlights(uid) {
  try { const { data } = await sb.from('highlights').select('id,title,cover_url,created_at').eq('owner_id', uid).order('created_at', { ascending: true }); S.hls[uid] = data || []; } catch (e) { S.hls[uid] = []; }
  if ($('#pposts')) paintProfile(); else if (uid === S.user.id && S.tab === 'me' && !$('#over').innerHTML.trim()) render(true);
}
function hlStrip(uid) {
  const L = S.hls[uid];
  if (L === undefined) { S.hls[uid] = null; loadHighlights(uid); return ''; }
  const own = uid === S.user.id; if (!L || (!L.length && !own)) return '';
  return `<div class="hlrow">${own ? '<button class="hl" data-a="hlnew"><span class="hlc">+</span><small>New</small></button>' : ''}${L.map(h => `<button class="hl" data-a="hlopen" data-id="${h.id}"><span class="hlc">${safeUrl(h.cover_url) ? `<img src="${esc(h.cover_url)}" alt="">` : '★'}</span><small>${esc(h.title)}</small></button>`).join('')}</div>`;
}

/* drafts and scheduled posts */
async function saveDraftFrom(text, media, when) {
  let pub = null;
  if (when) { const t = new Date(when); if (isNaN(t) || t.getTime() < Date.now() + 60000) { busy('#postbtn', false, tr('post')); S.asDraft = false; return toast('Pick a time at least a minute from now'); } pub = t.toISOString(); }
  const { error } = await sb.from('post_drafts').insert({ user_id: S.user.id, content: text || null, media: media.map(m => ({ url: m.url, type: m.type })), visibility: S.postVis, allow_download: !!S.allowDl, publish_at: pub });
  S.asDraft = false; if (error) { busy('#postbtn', false, tr('post')); return toast('Could not save'); }
  closeSheet(); toast(pub ? 'Scheduled for ' + new Date(pub).toLocaleString() : 'Draft saved. Find it in Settings, Drafts.');
}
async function openDrafts() {
  $('#over').innerHTML = `<div class="screen"><header><button class="ibtn flip" data-a="back" aria-label="Back">${I.back}</button><b class="ttl">Drafts and scheduled</b></header><div class="setbody" id="dfb"><div class="empty" style="padding:40px">Loading...</div></div></div>`;
  const { data, error } = await sb.from('post_drafts').select('*').eq('user_id', S.user.id).order('created_at', { ascending: false }).limit(50);
  const b = $('#dfb'); if (!b) return; if (error) { b.innerHTML = '<div class="empty" style="padding:40px">Could not load drafts.</div>'; return; }
  S.dfts = data || [];
  b.innerHTML = S.dfts.length ? S.dfts.map(d => `<button class="ordrow" data-a="dfrow" data-id="${d.id}"><span class="tx"><b>${esc((d.content || 'Photo or video post').slice(0, 60))}</b><span class="ls" style="display:block">${(d.media || []).length} attachment(s) · ${d.publish_at ? 'Scheduled for ' + esc(new Date(d.publish_at).toLocaleString()) : 'Draft'}</span></span><span class="pbadge">${d.publish_at ? 'Scheduled' : 'Draft'}</span></button>`).join('') : '<div class="empty" style="padding:50px 24px">No drafts.<br>In a new post, choose Save draft or pick a time.</div>';
}

/* account deletion safeguard */
function checkDeletion() {
  const d = S.profile && S.profile.delete_after; if (!d) return;
  sheet(`<h2>Your account is scheduled for deletion</h2><p>Your profile and posts are hidden. Everything will be deleted on <b>${esc(new Date(d).toLocaleDateString())}</b>.</p><button class="btn" data-a="delcancel">Cancel deletion and keep my account</button><button class="btn alt" data-a="logout">Log out</button>`);
}
const lvExp = s => new Date(s.ended_at || s.started_at).getTime() + 30 * 864e5;
const lvLeft = s => { const d = Math.max(0, Math.ceil((lvExp(s) - Date.now()) / 864e5)); return d + ' day' + (d === 1 ? '' : 's') + ' left'; };

function paintHlPick() {
  const L = S.hlPool || [], keep = ($('#hlt') || {}).value || '';
  sheet(`<h2>New highlight</h2><div class="fld"><label for="hlt">Name</label><input id="hlt" maxlength="30" placeholder="Trip, Work, Family" value="${esc(keep)}"></div>
    <p class="ls"><span id="hlcount">${S.hlSel.size} selected</span> · choose stories to keep on your profile</p>
    ${L.length ? `<div class="mgrid">${L.map(s => `<button class="${S.hlSel.has(s.id) ? 'on' : ''}" data-a="hlsel" data-id="${s.id}">${safeUrl(s.media_url) ? (s.kind === 'video' ? `<video src="${esc(s.media_url)}#t=0.1" muted playsinline preload="metadata"></video>` : `<img src="${esc(s.media_url)}" alt="" loading="lazy">`) : `<span class="txtst">${esc((s.text || '').slice(0, 40))}</span>`}</button>`).join('')}</div>` : '<div class="empty" style="padding:20px">You have no stories to choose from yet.</div>'}
    <button class="btn" id="hlgo" data-a="hlsave">Save highlight</button>`);
}

/* ---------- v0.22: private accounts, interests, hashtags, stores, product links, captions ---------- */
S.requested = new Set(); S.reqIn = []; S.notInt = new Set(); S.intr = new Set(); S.feedMode = 'all';
async function loadSocial() {
  try {
    const [rq, pf] = await Promise.all([sb.from('follow_requests').select('requester_id,target_id'), sb.from('post_prefs').select('post_id,interested')]);
    S.requested = new Set((rq.data || []).filter(r => r.requester_id === S.user.id).map(r => r.target_id));
    S.reqIn = (rq.data || []).filter(r => r.target_id === S.user.id).map(r => r.requester_id);
    S.notInt = new Set((pf.data || []).filter(x => !x.interested).map(x => x.post_id));
    S.intr = new Set((pf.data || []).filter(x => x.interested).map(x => x.post_id));
    try { const rp = await sb.from('posts').select('id,repost_of,repost_video_id').eq('user_id', S.user.id).is('deleted_at', null).or('repost_of.not.is.null,repost_video_id.not.is.null').limit(500); S.myReposts = new Map((rp.data || []).map(r => [r.repost_video_id ? 'v:' + r.repost_video_id : 'p:' + r.repost_of, r.id])); } catch (e) {}
    try { const h1 = await sb.from('message_hides').select('message_id').limit(5000), h2 = await sb.from('group_message_hides').select('message_id').limit(5000); S.mhide = new Set((h1.data || []).map(x => x.message_id)); S.gmhide = new Set((h2.data || []).map(x => x.message_id)); } catch (e) {}
    try { const ad = await sb.rpc('am_i_admin'); S.isAdmin = ad.data === true; } catch (e) {}
    try { const vp = await sb.from('video_prefs').select('video_id,interested'); S.vnot = new Set((vp.data || []).filter(x => !x.interested).map(x => x.video_id)); } catch (e) {}
    try { const w = await sb.from('product_alerts').select('product_id'); S.watch = new Set((w.data || []).map(x => x.product_id)); } catch (e) {}
    if (S.ready.home) render(true);
  } catch (e) {}
}
const feedList = () => S.posts.filter(p => !S.notInt.has(p.id));
const feedTabs = () => `<div class="chips feedtabs">${[['all', 'For you'], ['following', 'Following']].map(([k, l]) => `<button class="chip ${S.feedMode === k ? 'on' : ''}" data-a="feedtab" data-id="${k}">${l}</button>`).join('')}</div>`;
function prodCard(p) {
  const o = p.prod; if (!o) return '';
  return `<button class="prodcard" data-a="listing" data-id="${o.id}">${o.media ? `<img src="${esc(o.media.url)}" alt="" loading="lazy">` : '<span class="pcph">🛍️</span>'}<span class="tx"><b>${esc(o.title)}</b><small>${fmt(o.price, o.cur)}${(o.moq || 1) > 1 ? ' · min. ' + o.moq : ''}</small></span><span class="pbadge">View</span></button>`;
}
function showUndo(pid) {
  const old = $('#undobar'); if (old) old.remove();
  const b = document.createElement('div'); b.id = 'undobar'; b.className = 'undobar';
  b.innerHTML = `Post hidden <button data-a="undoni" data-id="${pid}">Undo</button>`; document.body.appendChild(b); setTimeout(() => { if (b.parentNode) b.remove(); }, 7000);
}
const linkTags = h => h.replace(/(<[^>]*>)|(^|[\s>(])#([\p{L}\p{N}_]{2,30})/gu, (m, tag, pre, w) => tag ? tag : `${pre}<button class="htag" data-a="tag" data-id="${w}">#${w}</button>`);
const fmtText = t => linkTags(fmtText0(t));
function openPostSearch(q) {
  $('#over').innerHTML = `<div class="screen"><header><button class="ibtn flip" data-a="back" aria-label="Back">${I.back}</button><input id="pq" type="search" placeholder="Search posts or #hashtags" aria-label="Search posts" maxlength="60" style="flex:1" autocomplete="off" value="${esc(q || '')}"></header><div class="setbody" id="pqres"><div class="empty" style="padding:40px 24px">Type a word or a #hashtag.</div></div></div>`;
  if (q) runPostSearch(q); else setTimeout(() => $('#pq') && $('#pq').focus(), 50);
}
async function runPostSearch(q) {
  const box = $('#pqres'); if (!box) return; q = q.trim();
  if (q.length < 2) { box.innerHTML = '<div class="empty" style="padding:40px 24px">Type at least 2 characters.</div>'; return; }
  box.innerHTML = '<div class="empty" style="padding:40px 24px">Searching...</div>';
  const like = '%' + q.replace(/[\\%_]/g, m => '\\' + m) + '%';
  const { data, error } = await sb.from('posts').select('id,user_id,content,created_at').ilike('content', like).order('created_at', { ascending: false }).limit(30);
  const cur = $('#pq'); if (!cur || cur.value.trim() !== q) return;
  if (error) { box.innerHTML = '<div class="empty" style="padding:40px 24px">Search failed. Try again.</div>'; return; }
  await loadProfiles((data || []).map(p => p.user_id));
  box.innerHTML = (data || []).length ? data.map(p => `<button class="ordrow" data-a="openpost" data-id="${p.id}">${avOf(p.user_id, 40)}<span class="tx"><b>${esc(nameOf(p.user_id))}</b><span class="ls" style="display:block">${esc((p.content || '').slice(0, 120))}</span></span><span class="ls">${esc(ago(p.created_at))}</span></button>`).join('') : '<div class="empty" style="padding:40px 24px">No posts found.</div>';
}
let pqT; document.addEventListener('input', e => { if (e.target.id === 'pq') { clearTimeout(pqT); const v = e.target.value; pqT = setTimeout(() => runPostSearch(v), 350); } });
async function openFollowReqs() {
  setPage('Follow requests', '<div class="empty" style="padding:40px">Loading...</div>');
  const { data } = await sb.from('follow_requests').select('requester_id,created_at').eq('target_id', S.user.id).order('created_at', { ascending: false });
  const L = data || []; await loadProfiles(L.map(x => x.requester_id)); S.reqIn = L.map(x => x.requester_id);
  const b = $('#spbody'); if (!b) return;
  b.innerHTML = (S.profile && S.profile.is_locked ? '' : '<div class="note" style="margin:12px 16px">Your account is public, so nobody needs approval. Turn on Private account in Privacy and search to use requests.</div>') + (L.length ? L.map(x => `<div class="reqrow">${avOf(x.requester_id, 46)}<button data-a="user" data-id="${x.requester_id}" class="tx" style="flex:1;text-align:start"><b>${esc(nameOf(x.requester_id))}</b></button><button class="btn sm2" data-a="fqok" data-id="${x.requester_id}">Approve</button><button class="btn alt sm2" data-a="fqno" data-id="${x.requester_id}">Decline</button></div>`).join('') : '<div class="empty" style="padding:50px 24px">No follow requests.</div>');
}
async function openStore(uid) {
  $('#over').innerHTML = `<div class="screen"><header><button class="ibtn flip" data-a="back" aria-label="Back">${I.back}</button><b class="ttl">Store</b></header><div class="setbody" id="stb"><div class="empty" style="padding:40px">Loading...</div></div></div>`;
  await loadProfiles([uid]);
  const [pr, st, rv] = await Promise.all([
    sb.from('products').select('*').eq('seller_id', uid).eq('status', 'active').order('created_at', { ascending: false }).limit(60),
    sb.rpc('seller_stats', { p_seller: uid }),
    sb.from('seller_reviews').select('rating,body,reviewer_id,created_at,tags').eq('seller_id', uid).order('created_at', { ascending: false }).limit(10)
  ]);
  const prods = (pr.data || []).map(mapProd); await loadProfiles((rv.data || []).map(r => r.reviewer_id));
  prods.forEach(p => { p.who = nameOf(p.sid); if (!S.products.find(x => x.id === p.id)) S.products.push(p); });
  const b = $('#stb'); if (!b) return; const s = st.data && st.data[0], modes = [...new Set(prods.flatMap(p => p.modes || []))], p0 = S.pf[uid] || {};
  b.innerHTML = `<div class="pcenter" style="padding-top:16px">${avOf(uid, 72)}<div class="big" style="margin-top:8px">${esc(nameOf(uid))}${vBadge(uid)}</div><div class="ls">${s && s.reviews > 0 ? '★ ' + s.avg_rating + ' · ' + s.reviews + ' review' + (s.reviews === 1 ? '' : 's') : 'No reviews yet'}${p0.country ? ' · ' + esc(p0.country) : ''}</div>
    <div class="dots" style="justify-content:center;margin-top:8px">${modes.map(m => `<span class="pbadge">${({ retail: 'Retail', wholesale: 'Wholesale', custom: 'Custom-made' })[m] || ''}</span>`).join('')}</div>
    <div class="row2" style="padding:10px 16px 0"><button class="btn ${S.following.has(uid) ? 'alt' : ''}" data-a="qfollow" data-id="${uid}">${S.following.has(uid) ? 'Following' : (S.requested.has(uid) ? 'Requested' : 'Follow store')}</button><button class="btn alt" data-a="dm" data-id="${uid}">Contact</button></div></div>
    ${p0.shop_location ? `<p class="ls" style="text-align:center">📍 Ships from ${esc(p0.shop_location)}</p>` : ''}${p0.shop_policy ? `<div class="note" style="margin:8px 16px"><b>Shop policies</b><br>${esc(p0.shop_policy)}</div>` : ''}
    <h3 class="sub">Products (${prods.length})</h3>${prods.length ? `<div class="grid">${prods.map(listingCard).join('')}</div>` : '<div class="empty" style="padding:30px">No items for sale right now.</div>'}
    <h3 class="sub">Verified reviews</h3>${(rv.data || []).length ? rv.data.map(r => `<div class="item"><p>${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)} · ${esc(nameOf(r.reviewer_id))}<small>${esc(r.body || '')}</small>${(r.tags || []).length ? `<span class="rtags">${r.tags.map(x => `<em>${esc(x)}</em>`).join('')}</span>` : ''}</p></div>`).join('') : '<div class="empty" style="padding:20px">Reviews appear after completed orders.</div>'}`;
}
/* pinned product in a live */
const _paintLive = typeof paintLive === 'function' ? paintLive : null;
if (_paintLive) paintLive = function () { const r = _paintLive.apply(this, arguments); try { pinUI(); } catch (e) {} return r; };
function pinUI() {
  const L = S.live, root = $('#live'); if (!L || !root) return;
  let el = $('#lvpin'); if (!el) { el = document.createElement('div'); el.id = 'lvpin'; el.className = 'lvpin'; root.appendChild(el); }
  const host = L.role === 'host', p = L.pinned;
  el.innerHTML = (p ? `<button class="lvprod" data-a="lvprod" data-id="${p.id}">${p.media ? `<img src="${esc(p.media.url)}" alt="">` : ''}<span><b>${esc(p.title)}</b><small>${fmt(p.price, p.cur)}</small></span><span class="pbadge">View</span></button>` : '') + (host ? `<button class="chip" data-a="lvpinpick">📌 ${p ? 'Change' : 'Pin'} product</button>` : '');
  if (!L.pinPoll) { L.pinPoll = true; refreshPin(); (L.timers = L.timers || []).push(setInterval(refreshPin, 12000)); }
}
async function refreshPin() {
  const L = S.live; if (!L) return;
  try {
    const { data } = await sb.from('live_streams').select('pinned_product').eq('id', L.id).maybeSingle(); const pid = data && data.pinned_product;
    if (!pid) { if (L.pinned) { L.pinned = null; pinUI(); } return; }
    if (L.pinned && L.pinned.id === pid) return;
    const r = await sb.from('products').select('*').eq('id', pid).maybeSingle();
    if (r.data) { await loadProfiles([r.data.seller_id]); L.pinned = mapProd(r.data); if (!S.products.find(x => x.id === L.pinned.id)) S.products.push(L.pinned); pinUI(); }
  } catch (e) {}
}
const srtToVtt = t => { t = String(t || '').replace(/\r/g, '').trim(); return /^WEBVTT/.test(t) ? t : 'WEBVTT\n\n' + t.replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g, '$1.$2'); };

async function fillProdSelect() {
  try {
    if (!S.myProds) { const { data } = await sb.from('products').select('id,title').eq('seller_id', S.user.id).eq('status', 'active').order('created_at', { ascending: false }).limit(30); S.myProds = data || []; }
    const el = $('#pprod'); if (el) el.innerHTML = '<option value="">None</option>' + S.myProds.map(p => `<option value="${p.id}">${esc(p.title)}</option>`).join('');
  } catch (e) {}
}

/* ---------- v0.23: cart, comment media, tags, group calls, alerts ---------- */
S.cart = (() => { try { return JSON.parse(localStorage.getItem('kihelp.cart') || '[]'); } catch (e) { return []; } })();
S.cmedia = {}; S.cdraft = {}; S.watch = new Set(); S.gc = null;
const cartSave = () => { try { localStorage.setItem('kihelp.cart', JSON.stringify(S.cart)); } catch (e) {} };
document.addEventListener('input', e => { const t = e.target; if (t && t.id && t.id.indexOf('ci') === 0 && /^ci\d+$/.test(t.id)) S.cdraft[t.id.slice(2)] = t.value; });
document.addEventListener('change', e => {
  const t = e.target; if (!t || !t.dataset || !t.dataset.cf) return; const f = t.files && t.files[0]; if (!f) return;
  const type = f.type.indexOf('video') === 0 ? 'video' : f.type.indexOf('image') === 0 ? 'image' : null;
  if (!type) return toast('Choose a photo or video'); if (f.size > 25 * 1048576) return toast('That file is too large (max 25 MB)');
  const id = t.dataset.cf, el = $('#ci' + id); if (el) S.cdraft[id] = el.value; S.cmedia[id] = { file: f, type }; repaint();
});
function cmPrev(id) { const M = S.cmedia[id]; return M ? `<div class="cprev">${M.type === 'audio' ? '🎤 Voice message ready' : M.type === 'video' ? '🎬 ' + esc(M.file.name) : '📷 ' + esc(M.file.name)}<button data-a="cmx" data-id="${id}" aria-label="Remove attachment">${I.x}</button></div>` : ''; }
function cmMedia(c) {
  if (!c.mu || !safeUrl(c.mu)) return '';
  if (c.mt === 'image') return `<img class="cmimg" src="${esc(c.mu)}" alt="Photo in comment" loading="lazy">`;
  if (c.mt === 'video') return /^🎥/.test(c.t || '') ? vnoteHTML(`src="${esc(c.mu)}"`, c.mu) : `<video class="cmimg" src="${esc(c.mu)}" controls playsinline preload="metadata"></video>`;
  return voiceHTML(`src="${esc(c.mu)}"`, c.mu);
}
async function uploadAudio(file) {
  const base = (file.type || 'audio/webm').split(';')[0], ext = base.indexOf('mp4') >= 0 || base.indexOf('m4a') >= 0 ? 'm4a' : base.indexOf('ogg') >= 0 ? 'ogg' : 'webm';
  const path = S.user.id + '/voice-' + Date.now() + '.' + ext;
  const { error } = await sb.storage.from('media').upload(path, file, { contentType: base, cacheControl: '31536000' }); if (error) throw error;
  return { url: sb.storage.from('media').getPublicUrl(path).data.publicUrl, type: 'audio' };
}
const tagChips = (p, i) => { const L = (p.tags || []).filter(t => t.media_index === i); return L.length ? '<span class="tagbadge" aria-hidden="true">👤</span>' + L.map(t => `<button class="ptag" style="left:${Math.round(t.x * 100)}%;top:${Math.round(t.y * 100)}%" data-a="user" data-id="${t.tagged_id}">${esc(nameOf(t.tagged_id))}</button>`).join('') : ''; };
function salesCard() {
  const by = {}; let n = 0; S.orders.forEach(o => { if (o.status === 'canceled') return; n++; if (o.status === 'delivered' || o.status === 'completed') by[o.currency] = (by[o.currency] || 0) + Number(o.total); });
  const open = S.orders.filter(o => o.status === 'placed' || o.status === 'confirmed' || o.status === 'shipped').length;
  return `<div class="dgrid"><div class="dcard"><b>${n}</b><small>Orders (not canceled)</small></div><div class="dcard"><b>${open}</b><small>In progress</small></div>${Object.entries(by).map(([c, v]) => `<div class="dcard"><b>${fmt(v, c)}</b><small>Delivered sales</small></div>`).join('')}</div>`;
}
async function openCart() {
  $('#over').innerHTML = `<div class="screen"><header><button class="ibtn flip" data-a="back" aria-label="Back">${I.back}</button><b class="ttl">Cart</b></header><div class="setbody" id="cartb"><div class="empty" style="padding:40px">Loading...</div></div></div>`;
  const miss = S.cart.map(x => x.id).filter(id => !S.products.find(p => p.id === id));
  if (miss.length) { const { data } = await sb.from('products').select('*').in('id', miss).eq('status', 'active'); await loadProfiles((data || []).map(p => p.seller_id)); (data || []).forEach(p => S.products.push(mapProd(p))); }
  S.cart = S.cart.filter(x => S.products.find(p => p.id === x.id)); cartSave(); paintCart();
}
function paintCart() {
  const b = $('#cartb'); if (!b) return; const keep = ['#cad', '#cco'].map(s => $(s) ? $(s).value : '');
  if (!S.cart.length) { b.innerHTML = '<div class="empty" style="padding:50px 24px">Your cart is empty.<br>Open an item and tap Add to cart.</div>'; return; }
  const totals = {};
  const rows = S.cart.map(it => { const l = S.products.find(p => p.id === it.id), u = unitFor(l, it.qty); totals[l.cur] = (totals[l.cur] || 0) + u * it.qty; return `<div class="ordrow cartrow"><span class="tx"><b>${esc(l.title)}</b><span class="ls" style="display:block">${fmt(u, l.cur)} each · ${esc(l.who)}${(l.moq || 1) > 1 ? ' · min ' + l.moq : ''}</span></span><span class="qty sm"><button data-a="cartqty" data-id="${l.id}" data-d="-1" aria-label="Fewer">−</button><b>${it.qty}</b><button data-a="cartqty" data-id="${l.id}" data-d="1" aria-label="More">+</button></span><button class="ibtn" data-a="cartdel" data-id="${l.id}" aria-label="Remove">${I.x}</button></div>`; }).join('');
  b.innerHTML = rows + `<div class="note" style="margin:12px 16px">${Object.entries(totals).map(([c, v]) => 'Total <b>' + fmt(v, c) + '</b>').join(' · ')}<br>Each item becomes its own order with its seller. Payment and delivery are arranged with each seller.</div>
    <div style="padding:0 16px 24px"><div class="fld"><label for="cad">Delivery address</label><textarea id="cad" maxlength="300">${esc(keep[0])}</textarea></div><div class="fld"><label for="cco">Country</label><input id="cco" maxlength="60" value="${esc(keep[1])}"></div><button class="btn" id="cgo" data-a="cartgo">Place ${S.cart.length} order${S.cart.length === 1 ? '' : 's'}</button></div>`;
}
/* tags */
function paintTagger() {
  const T = S.tg, p = T && findPost(T.post); if (!p) return;
  const imgs = (p.media || []).map((m, i) => ({ m, i })).filter(x => x.m.type === 'image'), cur = (p.media || [])[T.idx];
  sheet(`<h2>Tag people</h2><p class="ls" style="margin-bottom:6px">Tap the photo where the person is, then search their name. They must approve the tag.</p>
    ${imgs.length > 1 ? `<div class="dots" style="margin-bottom:6px">${imgs.map(x => `<button class="chip ${x.i === T.idx ? 'on' : ''}" data-a="tgidx" data-id="${x.i}">Photo ${x.i + 1}</button>`).join('')}</div>` : ''}
    <div class="tagimg"><img src="${esc(cur.url)}" alt="Tap to place a tag"><span id="tgmark" class="tgmark" style="display:${T.x == null ? 'none' : 'block'};left:${(T.x || 0) * 100}%;top:${(T.y || 0) * 100}%"></span></div>
    <div class="fld" style="margin-top:8px"><input id="tgq" type="search" placeholder="Search by name or @username" maxlength="40" autocomplete="off"></div><div id="tgres"></div>`);
}
document.addEventListener('click', e => {
  const t = e.target.closest && e.target.closest('.tagimg'); if (!t || !S.tg) return;
  const r = t.getBoundingClientRect(); S.tg.x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); S.tg.y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
  const m = $('#tgmark'); if (m) { m.style.display = 'block'; m.style.left = S.tg.x * 100 + '%'; m.style.top = S.tg.y * 100 + '%'; }
});
let tgT; document.addEventListener('input', e => {
  if (e.target.id !== 'tgq') return; clearTimeout(tgT); const q = e.target.value.trim().replace(/[%,()]/g, '');
  tgT = setTimeout(async () => {
    const box = $('#tgres'); if (!box) return; if (q.length < 2) { box.innerHTML = ''; return; }
    const { data } = await sb.from('profiles').select('id,display_name,username').or('display_name.ilike.%' + q + '%,username.ilike.%' + q + '%').neq('id', S.user.id).limit(8);
    (data || []).forEach(x => { S.pf[x.id] = Object.assign({}, S.pf[x.id], x); });
    box.innerHTML = (data || []).map(x => `<button class="ordrow" style="padding-inline:0" data-a="tgpick" data-id="${x.id}">${avOf(x.id, 36)}<span class="tx"><b>${esc(x.display_name || 'Member')}</b><span class="ls" style="display:block">${x.username ? '@' + esc(x.username) : ''}</span></span></button>`).join('') || '<div class="ls">No one found.</div>';
  }, 300);
});
async function openTagReqs() {
  setPage('Tag requests', '<div class="empty" style="padding:40px">Loading...</div>');
  const { data } = await sb.from('post_tags').select('id,post_id,status,created_at').eq('tagged_id', S.user.id).order('created_at', { ascending: false }).limit(50);
  const L = data || []; let owners = {};
  if (L.length) { const r = await sb.from('posts').select('id,user_id').in('id', L.map(x => x.post_id)); (r.data || []).forEach(x => { owners[x.id] = x.user_id; }); await loadProfiles(Object.values(owners)); }
  const b = $('#spbody'); if (!b) return;
  b.innerHTML = L.length ? L.map(x => `<div class="reqrow"><div class="tx" style="flex:1"><b>${esc(nameOf(owners[x.post_id]))}</b><span class="ls" style="display:block">${x.status === 'pending' ? 'tagged you in a photo' : 'Approved tag'}</span></div><button class="btn alt sm2" data-a="openpost" data-id="${x.post_id}">View</button>${x.status === 'pending' ? `<button class="btn sm2" data-a="tgok" data-id="${x.id}">Approve</button>` : ''}<button class="btn alt sm2" data-a="tgno" data-id="${x.id}">Remove</button></div>`).join('') : '<div class="empty" style="padding:50px 24px">No tags yet.<br>Tags appear on a photo only after you approve them.</div>';
}
/* group calls */
const curGid = () => S.g && (S.g.id || (S.g.row && S.g.row.id));
const agoraUid = id => (parseInt(String(id).replace(/-/g, '').slice(0, 8), 16) >>> 0) || 1;
async function groupToken(gid) {
  const { data: { session } } = await sb.auth.getSession();
  const r = await fetch(SUPA_URL + '/functions/v1/agora-token', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + (session ? session.access_token : ''), apikey: SUPA_KEY }, body: JSON.stringify({ channel: 'gc-' + gid }) });
  const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error || 'Could not join the call'); return j;
}
async function joinGroupCall(gid, kind) {
  if (S.gc || S.live || S.call) return toast('Finish your current call or live first');
  toast('Connecting...'); let AR; try { AR = await loadAgora(); } catch (e) { return toast('Could not load the call tool. Check your internet.'); }
  let tk; try { tk = await groupToken(gid); } catch (e) { return toast(String(e.message || 'Could not join')); }
  const client = AR.createClient({ mode: 'rtc', codec: 'vp8' });
  const G = S.gc = { gid, kind, client, tracks: [], remote: {}, uidmap: {}, timers: [], callId: tk.callId, myUid: tk.uid, muted: false, camOff: kind === 'audio', start: Date.now() };
  try { const { data } = await sb.from('group_members').select('user_id').eq('group_id', gid).eq('status', 'active'); const ids = (data || []).map(x => x.user_id); await loadProfiles(ids); ids.forEach(u => { G.uidmap[agoraUid(u)] = u; }); } catch (e) {}
  const root = document.createElement('div'); root.id = 'gcall'; root.className = 'gcall'; document.body.appendChild(root);
  setTimeout(syncHist, 0);
  try {
    client.on('user-published', async (user, mt) => { try { await client.subscribe(user, mt); } catch (e) { return; } G.remote[user.uid] = user; if (mt === 'audio' && user.audioTrack) user.audioTrack.play(); paintGroupCall(); });
    client.on('user-unpublished', () => paintGroupCall());
    client.on('user-left', user => { delete G.remote[user.uid]; paintGroupCall(); });
    await client.join(tk.appId, tk.channel, tk.token, tk.uid);
    G.mic = await AR.createMicrophoneAudioTrack(); G.tracks.push(G.mic);
    if (kind === 'video') { G.cam = await AR.createCameraVideoTrack({ encoderConfig: S.saver ? { width: 480, height: 360, frameRate: 15 } : { width: 640, height: 480, frameRate: 24 } }); G.tracks.push(G.cam); }
    await client.publish(G.tracks);
  } catch (e) { await leaveGroupCall(); return toast('Could not start the microphone or camera. Check permissions.'); }
  G.timers.push(setInterval(async () => {
    if (!S.gc) return; try { await sb.rpc('group_call_ping', { p_call: G.callId }); const { data } = await sb.from('group_calls').select('status').eq('id', G.callId).maybeSingle(); if (data && data.status === 'ended') { toast('The call was ended'); leaveGroupCall(); } } catch (e) {}
  }, 25000));
  paintGroupCall();
}
function paintGroupCall() {
  const G = S.gc, root = $('#gcall'); if (!G || !root) return;
  const me = { uid: G.myUid, local: true }, others = Object.values(G.remote), all = [me].concat(others);
  const nm = u => { const id = G.uidmap[u.uid]; return id ? nameOf(id) : 'Participant'; };
  root.innerHTML = `<div class="gtop"><b>${G.kind === 'video' ? 'Video call' : 'Voice call'}</b><span>${all.length} in call</span></div>
    <div class="gtiles n${Math.min(all.length, 6)}">${all.map(u => { const id = u.local ? S.user.id : G.uidmap[u.uid]; return `<div class="gtile" id="gct-${u.uid}"><div class="gav">${id ? avOf(id, 72) : ''}</div><span class="gname">${u.local ? 'You' : esc(nm(u))}</span></div>`; }).join('')}</div>
    <div class="gbar"><button class="gb ${G.muted ? 'off' : ''}" data-a="gcmic" aria-label="Microphone">${G.muted ? '🔇' : '🎤'}</button>${G.kind === 'video' ? `<button class="gb ${G.camOff ? 'off' : ''}" data-a="gccam" aria-label="Camera">${G.camOff ? '🚫' : '📷'}</button><button class="gb" data-a="gcflip" aria-label="Switch camera">🔄</button>` : ''}<button class="gb end" data-a="gcleave" aria-label="Leave">Leave</button><button class="gb" data-a="gcend" aria-label="End for everyone">End all</button></div>`;
  try { if (G.cam && !G.camOff) { const el = $('#gct-' + G.myUid); if (el) { el.querySelector('.gav').style.display = 'none'; G.cam.play(el); } } } catch (e) {}
  others.forEach(u => { try { if (u.videoTrack) { const el = $('#gct-' + u.uid); if (el) { el.querySelector('.gav').style.display = 'none'; u.videoTrack.play(el); } } } catch (e) {} });
}
async function leaveGroupCall() {
  const G = S.gc; if (!G) return; S.gc = null; (G.timers || []).forEach(t => clearInterval(t));
  try { (G.tracks || []).forEach(t => { t.stop(); t.close(); }); } catch (e) {}
  try { if (G.client) { G.client.removeAllListeners(); await G.client.leave(); } } catch (e) {}
  const r = $('#gcall'); if (r) r.remove(); setTimeout(syncHist, 0);
}

/* ---------- v0.24: videos, comments panel, market app, chat, collaboration, live guests ---------- */
S.vmode = 'all'; S.vnot = new Set(); S.vauto = false; S.bgAudio = false; S.cmExp = new Set(); S.cmOpen = null; S.vcOpen = null; S.muted = false; S.cq = '';
const defTlang = () => { const l = ((navigator.language || 'en').slice(0, 2) || 'en').toLowerCase(); return TLANGS.some(x => x[0] === l) ? l : 'en'; };
function txBtn(k, raw) {
  if (!txOk(raw)) return '';
  S.txsrc[k] = raw;
  return S.txon.has(k) ? `<button class="txbtn on" data-a="txt" data-k="${k}">Translated to ${esc(tlangName(S.tlang))} · See original</button><button class="txbtn" data-a="txchg">Change language</button>` : `<button class="txbtn" data-a="txt" data-k="${k}">See translation</button>`;
}
function ptextHTML(p) {
  if (!p.text) return '';
  const key = 'p' + p.id, shown = txShow(key, p.text), long = shown.length > 170 || (shown.match(/\n/g) || []).length >= 3, open = S.xp.has(key);
  return `<p class="ptext${long && !open ? ' clamp' : ''}" data-xk="${key}" data-dt="pt" data-id="${p.id}">${fmtText(shown)}</p>${long ? `<button class="seemore" data-a="xmore" data-k="${key}">${open ? 'See less' : 'See more'}</button>` : ''}<div class="txrow">${txBtn(key, p.text)}</div>`;
}
const collabNames = p => (p.collabs && p.collabs.length) ? ' <span class="with">with ' + p.collabs.map(u => esc(nameOf(u))).join(', ') + '</span>' : '';
const CATEMO = { all: '🛍️', fashion: '👗', phones: '📱', home: '🏠', food: '🍲', electronics: '💻', other: '🏷️' };
const catEmoji = c => CATEMO[String(c).toLowerCase()] || '🏷️';
const daySep = (prev, cur) => { if (!cur || !cur.at) return ''; const d = new Date(cur.at); if (prev && prev.at && new Date(prev.at).toDateString() === d.toDateString()) return ''; const t = new Date(), y = new Date(Date.now() - 864e5); return `<div class="daysep">${d.toDateString() === t.toDateString() ? 'Today' : d.toDateString() === y.toDateString() ? 'Yesterday' : fmtDate(d)}</div>`; };
document.addEventListener('input', e => { if (e.target.id === 'cq') { S.cq = e.target.value; const l = $('#clist'); if (l) l.innerHTML = chatRows(chatFilter()); } });
/* comments panel */
function closeCpanel() { S.cmOpen = null; S.vcOpen = null; const e = $('#cpanel'); if (e) e.remove(); setTimeout(syncHist, 0); }
function cpShell(inner) {
  let el = $('#cpanel'); const fresh = !el;
  if (!el) { el = document.createElement('div'); el.id = 'cpanel'; el.className = 'cpanel'; document.body.appendChild(el); setTimeout(syncHist, 0); }
  const list = $('#cplist'), top = list ? list.scrollTop : 0;
  el.innerHTML = inner; const nl = $('#cplist'); if (nl && !fresh) nl.scrollTop = top; return el;
}
const QEMO = ['❤️', '🙌', '🔥', '👏', '😢', '😍', '😮', '😂'];
const qemoRow = t => `<div class="qemo">${QEMO.map(e => `<button data-a="qemoji" data-t="${t}" data-e="${e}" aria-label="${e}">${e}</button>`).join('')}</div>`;
function paintComments() {
  const id = S.cmOpen; if (!id) { const e = $('#cpanel'); if (e && !S.vcOpen) e.remove(); return; }
  const p = findPost(id); if (!p) { closeCpanel(); return; }
  const keep = $('#ci' + id) ? $('#ci' + id).value : (S.cdraft[id] || ''), rp = S.replyC && S.replyC.p === p.id, full = $('#cpanel .cp-sheet.full') ? ' full' : '';
  cpShell(`<div class="cp-back" data-a="cpclose"></div><div class="cp-sheet${full}"><div class="cp-grab"></div><div class="cp-head"><b>Comments${p.cm.length ? ' · ' + p.cm.length : ''}</b><span><button class="ibtn" data-a="cpexpand" aria-label="Expand">⤢</button><button class="ibtn" data-a="cpclose" aria-label="Close">${I.x}</button></span></div>
    ${p.cmOn !== false && p.cm.length > 1 ? `<div class="cp-sort">Sort: <button class="${S.cmSort !== 'new' ? 'on' : ''}" data-a="csort" data-id="top">Top</button> | <button class="${S.cmSort === 'new' ? 'on' : ''}" data-a="csort" data-id="new">Newest</button></div>` : ''}
    <div class="cp-list" id="cplist">${p.cmOn === false ? '<div class="empty" style="padding:40px 16px">Comments are turned off for this post.</div>' : (commentsHTML(p) || '<div class="empty" style="padding:40px 16px">No comments yet.<br>Be the first to comment.</div>')}</div>
    ${p.cmOn === false ? '' : `${replyChip(p)}${cmPrev(p.id)}<div id="cpemo" class="emop" hidden></div>${qemoRow('#ci' + p.id)}<div class="cp-bar">${avOf(S.user.id, 34)}<div class="cp-in"><input id="ci${p.id}" data-mention placeholder="${rp ? 'Reply to ' + esc(S.replyC.name) + '...' : 'Add a comment...'}" maxlength="1000" value="${esc(keep)}" autocomplete="off"><button class="cattach" data-a="emo" data-t="#ci${p.id}" data-p="#cpemo" aria-label="Emoji">😊</button><button class="cattach" data-a="cmat" data-id="${p.id}" aria-label="Mention someone">@</button><label class="cattach" aria-label="Attach a photo or video"><input type="file" data-cf="${p.id}" accept="image/*,video/*" hidden>📎</label>${rbtnHTML('c:' + p.id, 'cattach')}</div><button class="send" data-a="addcmt" data-id="${p.id}" aria-label="Send comment">${I.send}</button></div>`}</div>`);
}
const _rp = repaint; repaint = function () { _rp.apply(this, arguments); if (S.cmOpen) paintComments(); };
function paintVPanel() {
  const id = S.vcOpen; if (!id) return;
  cpShell(`<div class="cp-back" data-a="cpclose"></div><div class="cp-sheet"><div class="cp-grab"></div><div class="cp-head"><b>Comments</b><span><button class="ibtn" data-a="cpexpand" aria-label="Expand">⤢</button><button class="ibtn" data-a="cpclose" aria-label="Close">${I.x}</button></span></div>
    <div class="cp-list" id="vcl"><div class="ls" style="padding:20px">Loading...</div></div>
    ${qemoRow('#vci')}<div class="cp-bar">${avOf(S.user.id, 34)}<div class="cp-in"><input id="vci" maxlength="1000" placeholder="Add a comment..." autocomplete="off"></div><button class="send" data-a="vaddcmt" data-id="${id}" aria-label="Send comment">${I.send}</button></div></div>`);
}
/* video helpers */
document.addEventListener('play', e => { if (e.target && e.target.matches && e.target.matches('.vid video')) S.lastVid = e.target; }, true);
document.addEventListener('click', e => { if (S.unmuteHint && e.target.closest && e.target.closest('.vid video')) { S.unmuteHint = false; document.querySelectorAll('.vid video').forEach(v => { v.muted = false; }); } });
document.addEventListener('ended', e => {
  const v = e.target; if (!S.vauto || !v || !v.matches || !v.matches('.vid video')) return;
  const sh = $('#sheet'); if (sh && sh.classList.contains('open') || $('#cpanel')) { v.currentTime = 0; v.play().catch(() => {}); return; }
  const nx = v.closest('.vid') && v.closest('.vid').nextElementSibling; if (nx) nx.scrollIntoView({ behavior: 'smooth' }); else { v.currentTime = 0; v.play().catch(() => {}); }
}, true);
document.addEventListener('visibilitychange', () => {
  if (!S.bgAudio) return;
  if (document.hidden) {
    const v = S.lastVid; if (!v || v.ended) return;
    try { const a = S.bgA = new Audio(v.currentSrc || v.src); a.currentTime = v.currentTime; a.play().catch(() => {});
      if (navigator.mediaSession) { navigator.mediaSession.metadata = new MediaMetadata({ title: 'KiHelp video', artist: nameOf(((S.videos || []).find(x => x.id === v.dataset.vid) || {}).uid || '') }); navigator.mediaSession.setActionHandler('pause', () => { try { a.pause(); } catch (e) {} }); navigator.mediaSession.setActionHandler('play', () => { try { a.play(); } catch (e) {} }); } } catch (e) {}
  } else if (S.bgA) { try { if (S.lastVid) { S.lastVid.currentTime = S.bgA.currentTime; S.lastVid.play().catch(() => {}); } S.bgA.pause(); } catch (e) {} S.bgA = null; }
});
function showUndoV(id) {
  const old = $('#undobar'); if (old) old.remove();
  const b = document.createElement('div'); b.id = 'undobar'; b.className = 'undobar'; b.innerHTML = `Video hidden <button data-a="undovn" data-id="${id}">Undo</button>`; document.body.appendChild(b); setTimeout(() => { if (b.parentNode) b.remove(); }, 7000);
}
function openVideoSearch(q) {
  $('#over').innerHTML = `<div class="screen"><header><button class="ibtn flip" data-a="back" aria-label="Back">${I.back}</button><input id="vq" type="search" placeholder="Search videos or creators" aria-label="Search videos" maxlength="60" style="flex:1" autocomplete="off" value="${esc(q || '')}"></header><div class="setbody" id="vqres"><div class="empty" style="padding:40px 24px">Type a word, a #hashtag or a creator's name.</div></div></div>`;
  if (q) runVideoSearch(q); else setTimeout(() => $('#vq') && $('#vq').focus(), 50);
}
async function runVideoSearch(q) {
  const box = $('#vqres'); if (!box) return; q = q.trim(); if (q.length < 2) { box.innerHTML = '<div class="empty" style="padding:40px 24px">Type at least 2 characters.</div>'; return; }
  box.innerHTML = '<div class="empty" style="padding:40px 24px">Searching...</div>';
  const like = '%' + q.replace(/[\\%_,()]/g, m => m === ',' || m === '(' || m === ')' ? ' ' : '\\' + m) + '%';
  const [a, b] = await Promise.all([sb.from('videos').select('id,user_id,caption,views').ilike('caption', like).order('views', { ascending: false }).limit(30), sb.from('profiles').select('id').or('display_name.ilike.' + like + ',username.ilike.' + like).limit(10)]);
  const ids = (b.data || []).map(x => x.id); let more = []; if (ids.length) { const r = await sb.from('videos').select('id,user_id,caption,views').in('user_id', ids).order('views', { ascending: false }).limit(30); more = r.data || []; }
  const cur = $('#vq'); if (!cur || cur.value.trim() !== q) return;
  const seen = new Set(), list = (a.data || []).concat(more).filter(v => !seen.has(v.id) && seen.add(v.id));
  await loadProfiles(list.map(v => v.user_id));
  box.innerHTML = list.length ? list.map(v => `<button class="ordrow" data-a="vplaysearch" data-id="${v.id}">${avOf(v.user_id, 44)}<span class="tx"><b>${esc(nameOf(v.user_id))}</b><span class="ls" style="display:block">${esc((v.caption || 'Video').slice(0, 90))}</span></span><span class="ls">${Number(v.views) || 0} views</span></button>`).join('') : '<div class="empty" style="padding:40px 24px">No videos found.</div>';
}
let vqT; document.addEventListener('input', e => { if (e.target.id === 'vq') { clearTimeout(vqT); const v = e.target.value; vqT = setTimeout(() => runVideoSearch(v), 350); } });
/* collaboration */
async function openCollabs() {
  setPage('Collaborations', '<div class="empty" style="padding:40px">Loading...</div>');
  const { data } = await sb.from('post_collaborators').select('post_id,status,created_at').eq('user_id', S.user.id).order('created_at', { ascending: false }).limit(50);
  const L = data || []; const owners = {};
  if (L.length) { const r = await sb.from('posts').select('id,user_id').in('id', L.map(x => x.post_id)); (r.data || []).forEach(x => { owners[x.id] = x.user_id; }); await loadProfiles(Object.values(owners)); }
  const b = $('#spbody'); if (!b) return;
  b.innerHTML = L.length ? L.map(x => `<div class="reqrow"><div class="tx" style="flex:1"><b>${esc(nameOf(owners[x.post_id]))}</b><span class="ls" style="display:block">${x.status === 'pending' ? 'invited you to collaborate' : 'Shared post'}</span></div><button class="btn alt sm2" data-a="openpost" data-id="${x.post_id}">View</button>${x.status === 'pending' ? `<button class="btn sm2" data-a="cbok" data-id="${x.post_id}">Accept</button>` : ''}<button class="btn alt sm2" data-a="cbno" data-id="${x.post_id}">${x.status === 'pending' ? 'Decline' : 'Leave'}</button></div>`).join('') : '<div class="empty" style="padding:50px 24px">No collaboration invites.<br>Post owners can invite you from their post menu.</div>';
}
let cbT; document.addEventListener('input', e => {
  if (e.target.id !== 'cbq') return; clearTimeout(cbT); const q = e.target.value.trim().replace(/[%,()]/g, '');
  cbT = setTimeout(async () => {
    const box = $('#cbres'); if (!box) return; if (q.length < 2) { box.innerHTML = ''; return; }
    const { data } = await sb.from('profiles').select('id,display_name,username').or('display_name.ilike.%' + q + '%,username.ilike.%' + q + '%').neq('id', S.user.id).limit(8);
    (data || []).forEach(x => { S.pf[x.id] = Object.assign({}, S.pf[x.id], x); });
    box.innerHTML = (data || []).map(x => `<button class="ordrow" style="padding-inline:0" data-a="cbpick" data-id="${x.id}">${avOf(x.id, 36)}<span class="tx"><b>${esc(x.display_name || 'Member')}</b><span class="ls" style="display:block">${x.username ? '@' + esc(x.username) : ''}</span></span></button>`).join('') || '<div class="ls">No one found.</div>';
  }, 300);
});
/* live guests */
function liveTile(uid, track) {
  const box = $('#lvv'); if (!box || !track) return; let t = $('#lvt-' + uid);
  if (!t) { t = document.createElement('div'); t.id = 'lvt-' + uid; t.className = 'lvtile'; box.appendChild(t); }
  track.play(t); layoutLive();
}
function dropTile(uid) { const t = $('#lvt-' + uid); if (t) t.remove(); layoutLive(); }
function layoutLive() { const box = $('#lvv'); if (box) box.className = 'lv-video n' + Math.min(Math.max(box.children.length, 1), 4); }
function hostGuestEvents(L) {
  L.client.on('user-published', async (user, mt) => { try { await L.client.subscribe(user, mt); } catch (e) { return; } if (mt === 'video') liveTile(user.uid, user.videoTrack); if (mt === 'audio' && user.audioTrack) user.audioTrack.play(); });
  L.client.on('user-unpublished', (user, mt) => { if (mt === 'video') dropTile(user.uid); });
  L.client.on('user-left', user => dropTile(user.uid));
}
function liveExtras() {
  const L = S.live; if (!L) return; const top = document.querySelector('#live .lv-top');
  if (top && L.role === 'host' && !$('#lvgb')) { const b = document.createElement('button'); b.id = 'lvgb'; b.className = 'lv-ic'; b.setAttribute('data-a', 'lvguests'); b.setAttribute('aria-label', 'Invite guests'); b.textContent = '👥'; const end = top.querySelector('.lv-end'); if (end) top.insertBefore(b, end); else top.appendChild(b); }
  if (L.role === 'host' && L.client && !L.hostEv) { L.hostEv = true; hostGuestEvents(L); }
  if (top && L.role === 'viewer' && L.guest && !$('#lvgl')) { const b = document.createElement('button'); b.id = 'lvgl'; b.className = 'lv-ic'; b.setAttribute('data-a', 'lvstage'); b.setAttribute('aria-label', 'Leave the stage'); b.textContent = '🎙️'; top.insertBefore(b, top.querySelector('.lv-ic')); }
}
const _pl2 = paintLive; paintLive = function () { const r = _pl2.apply(this, arguments); try { liveExtras(); } catch (e) {} return r; };
function promptGuest() { sheet('<h2>Join the live as a guest?</h2><p>The host invited you on stage. Your camera and microphone will be visible to everyone watching.</p><button class="btn" data-a="lvgjoin">Join as guest</button><button class="btn alt" data-a="lvgno">Not now</button>'); }
async function becomeGuest() {
  const L = S.live; if (!L || L.role !== 'viewer' || L.guest) return;
  const r = await sb.rpc('respond_live_guest', { p_stream: L.id, p_accept: true }); if (r.error) return toast('This invitation is no longer valid');
  try {
    const AR = await loadAgora(), tk = await liveToken(L.host, 'guest'); await L.client.renewToken(tk.token); await L.client.setClientRole('host');
    const mic = await AR.createMicrophoneAudioTrack(), cam = await AR.createCameraVideoTrack({ encoderConfig: S.saver ? { width: 480, height: 360, frameRate: 15 } : { width: 640, height: 480, frameRate: 24 } });
    L.gt = [mic, cam]; await L.client.publish(L.gt); L.guest = true; liveTile(agoraUid(S.user.id), cam); paintLive(); liveTile(agoraUid(S.user.id), cam); toast('You are on stage');
  } catch (e) { toast('Could not start your camera or microphone'); await stopGuest(false); }
}
async function stopGuest(kicked) {
  const L = S.live; if (!L) return;
  try { if (L.gt) { try { await L.client.unpublish(L.gt); } catch (e) {} L.gt.forEach(t => { t.stop(); t.close(); }); } await L.client.setClientRole('audience'); } catch (e) {}
  L.gt = null; L.guest = false; dropTile(agoraUid(S.user.id)); const b = $('#lvgl'); if (b) b.remove();
  try { await sb.rpc('respond_live_guest', { p_stream: L.id, p_accept: false }); } catch (e) {}
  if (kicked) toast('The host ended your guest spot');
}

/* ---------- v0.25: comment and chat polish ---------- */
S.cmSort = 'top'; S.gchats = [];
const tickHTML = x => x.id ? (x.read ? '<span class="tick r"> ✓✓</span>' : '<span class="tick"> ✓</span>') : '<span class="tick"> …</span>';
const mrxChips = (t, x) => {
  const L = t && t.rx && x.id && t.rx[x.id]; if (!L || !L.length) return '';
  const c = {}; L.forEach(r => { c[r.emoji] = (c[r.emoji] || 0) + 1; });
  return `<span class="mrx">${Object.entries(c).map(([e, n]) => e + (n > 1 ? ' ' + n : '')).join(' ')}</span>`;
};
async function pollThread(id) {
  await pollThread0(id);
  const t = S.threads.find(x => x.id === id); if (!t || S.openThread !== id) return;
  if (t.msgs.some(m => !m.me && !m.read && m.id && !m.del)) { try { await sb.rpc('mark_thread_read', { p_peer: id }); t.msgs.forEach(m => { if (!m.me) m.read = true; }); } catch (e) {} }
  const ids = t.msgs.filter(m => m.id).map(m => m.id);
  if (ids.length) {
    try {
      const { data } = await sb.from('message_reactions').select('message_id,user_id,emoji').in('message_id', ids), sig = JSON.stringify(data || []);
      if (sig !== t.rxSig) { t.rxSig = sig; t.rx = {}; (data || []).forEach(r => { (t.rx[r.message_id] = t.rx[r.message_id] || []).push(r); }); paintMsgs(t); }
    } catch (e) {}
  }
}
function startTyping(id) {
  try {
    if (S.tch) { try { sb.removeChannel(S.tch); } catch (e) {} S.tch = null; }
    clearInterval(S.tchT);
    const key = 'typing-' + [S.user.id, id].sort().join('_');
    S.tch = sb.channel(key, { config: { broadcast: { self: false } } }).on('broadcast', { event: 'typing' }, ({ payload }) => { if (payload && payload.from === id && S.openThread === id) showTyping(id); }).subscribe();
    S.tchT = setInterval(() => { if (S.openThread !== id && S.tch) { try { sb.removeChannel(S.tch); } catch (e) {} S.tch = null; clearInterval(S.tchT); } }, 3000);
  } catch (e) {}
}
function showTyping(id) {
  const sub = document.querySelector('.thead small'), box = $('#msgs');
  if (sub) sub.textContent = 'typing...';
  if (box && !$('#typing')) { const d = document.createElement('div'); d.id = 'typing'; d.className = 'typing'; d.innerHTML = '<i></i><i></i><i></i>'; box.appendChild(d); box.scrollTop = box.scrollHeight; }
  clearTimeout(S.tyT); S.tyT = setTimeout(() => { const s2 = document.querySelector('.thead small'); if (s2) s2.textContent = 'Tap to view profile'; const d = $('#typing'); if (d) d.remove(); }, 3500);
}
document.addEventListener('input', e => {
  if (e.target.id !== 'mi') return;
  e.target.style.height = 'auto'; e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px';
  const now = Date.now(); if (S.tch && S.openThread && now - (S.tySent || 0) > 2500) { S.tySent = now; try { S.tch.send({ type: 'broadcast', event: 'typing', payload: { from: S.user.id } }); } catch (x) {} }
});

/* ---------- v0.26: reactions on comments, follow in header, swipe navigation ---------- */
const hFollow = id => (id !== S.user.id && !S.following.has(id)) ? `<button class="fchip hfollow" data-a="qfollow" data-id="${id}">${S.requested.has(id) ? 'Requested' : 'Follow'}</button>` : '';
const CRX = ['❤️', '😂', '😮', '😢', '😡', '👍'];
function showCReactBar(btn) {
  const old = $('#rxbar'); if (old) old.remove();
  const r = btn.getBoundingClientRect(), bar = document.createElement('div'); bar.id = 'rxbar'; bar.className = 'rxbar'; const k = btn.dataset.a === 'vclike' ? 'v' : 'p';
  bar.innerHTML = CRX.map(e => `<button data-a="creact" data-id="${btn.dataset.id}" data-p="${btn.dataset.p}" data-k="${k}" data-e="${e}" aria-label="${e}">${e}</button>`).join('');
  document.body.appendChild(bar);
  const w = bar.offsetWidth; bar.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left - w + r.width)) + 'px'; bar.style.top = Math.max(8, r.top - bar.offsetHeight - 8) + 'px';
}
async function setCReaction(c, emoji, kind) {
  const tbl = kind === 'v' ? 'video_comment_likes' : 'comment_likes', snap = { rx: Object.assign({}, c.rx), my: c.my, likes: c.likes, liked: c.liked }, prev = c.my || null;
  c.rx = c.rx || {};
  if (prev) { c.rx[prev] = Math.max(0, (c.rx[prev] || 1) - 1); if (!c.rx[prev]) delete c.rx[prev]; }
  if (emoji) c.rx[emoji] = (c.rx[emoji] || 0) + 1;
  c.my = emoji; c.likes = Object.values(c.rx).reduce((a, b) => a + b, 0); c.liked = !!emoji;
  if (kind === 'v') paintVList(); else repaint();
  let error = null;
  if (!emoji) ({ error } = await sb.from(tbl).delete().eq('comment_id', c.id).eq('user_id', S.user.id));
  else ({ error } = await sb.from(tbl).upsert({ comment_id: c.id, user_id: S.user.id, emoji }));
  if (error) { Object.assign(c, snap); if (kind === 'v') paintVList(); else repaint(); toast('Could not update'); }
}
const postComment = el => { const p = findPost(el.dataset.p); return p && p.cm.find(x => String(x.id) === String(el.dataset.id)); };
const videoComment = id => (S.vcm || []).find(x => String(x.id) === String(id));
/* swipe between screens: Home, Video, Create (+), Chat, Market */
const SWIPE = ['home', 'video', 'create', 'chat', 'market'];
const _closeSheet = closeSheet; closeSheet = function () { S.createOpen = false; return _closeSheet.apply(this, arguments); };
function slideMain(dir) { const m = $('#main'); if (!m || !m.classList) return; m.classList.remove('slL', 'slR'); void m.offsetWidth; m.classList.add(dir > 0 ? 'slL' : 'slR'); setTimeout(() => m.classList.remove('slL', 'slR'), 260); }
function doSwipe(dir) {
  const cur = S.createOpen ? 'create' : S.tab, i = SWIPE.indexOf(cur); if (i < 0) return false;
  if (cur === 'video') { const modes = ['all', 'following'], ni = modes.indexOf(S.vmode || 'all') + dir; if (ni >= 0 && ni < modes.length) { slideMain(dir); ACT.vfeed(modes[ni]); return true; } }
  const ni = i + dir; if (ni < 0 || ni >= SWIPE.length) return false; const nx = SWIPE[ni];
  if (S.createOpen) closeSheet();
  if (nx === 'create') { slideMain(dir); ACT.create(); S.createOpen = true; return true; }
  slideMain(dir); ACT.tab(nx); return true;
}
function swipeAllowed(el) {
  if (!el || !el.closest || !S.user) return false;
  const ov = $('#over'); if (ov && ov.innerHTML && ov.innerHTML.trim()) return false;
  for (const id of ['viewer', 'story', 'live', 'call']) { const e = document.getElementById(id); if (e && e.classList && e.classList.contains('open')) return false; }
  if ($('#cpanel') || S.gc || document.querySelector('.imged')) return false;
  const sh = $('#sheet'); if (sh && sh.classList && sh.classList.contains('open') && !S.createOpen) return false;
  const ae = document.activeElement; if (ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)) return false;
  for (let n = el; n && n !== document.body; n = n.parentElement) {
    if (n.matches && n.matches('input[type=range],video[controls],audio,.rail,.noswipe')) return false;
    if (n.scrollWidth > n.clientWidth + 4) { const ox = getComputedStyle(n).overflowX; if (ox === 'auto' || ox === 'scroll') return false; }
  }
  return true;
}
let swS = null;
document.addEventListener('touchstart', e => { if (e.touches.length !== 1) { swS = null; return; } const t = e.touches[0]; swS = { x: t.clientX, y: t.clientY, t: Date.now(), el: e.target }; }, { passive: true });
document.addEventListener('touchend', e => {
  const s = swS; swS = null; if (!s || !e.changedTouches || !e.changedTouches[0]) return;
  const t = e.changedTouches[0], dx = t.clientX - s.x, dy = t.clientY - s.y;
  if (Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 1.8 || Date.now() - s.t > 800) return;
  if (s.x < 24 || s.x > innerWidth - 24) return;
  if (!swipeAllowed(s.el)) return;
  doSwipe(dx < 0 ? 1 : -1);
}, { passive: true });

/* ---------- v0.27: reposts, collaboration, recorder, delete for me, event media ---------- */
S.myReposts = new Map(); S.mhide = new Set(); S.gmhide = new Set(); S.pv = null;
const visMsgs = t => t.msgs.filter(m => !m.del && (!m.id || !S.mhide.has(m.id)));
const visG = () => ((S.g && S.g.msgs) || []).filter(m => !m.del && (!m.id || !S.gmhide.has(m.id)));
async function collabPosts(uid) {
  try {
    const { data } = await sb.from('post_collaborators').select('post_id').eq('user_id', uid).eq('status', 'accepted').limit(30); const ids = (data || []).map(x => x.post_id); if (!ids.length) return [];
    const r = await sb.from('posts').select(POSTCOLS).in('id', ids).is('deleted_at', null); return await hydratePosts(r.data || []);
  } catch (e) { return []; }
}
const mergeCollab = (list, extra) => { const seen = new Set(list.map(p => p.id)); return list.concat((extra || []).filter(p => !seen.has(p.id))).sort((a, b) => (b.pin ? 1 : 0) - (a.pin ? 1 : 0) || String(b.ts || '').localeCompare(String(a.ts || ''))); };
function repostSheet() { sheet((S.repostVid ? '<p class="ls" style="margin-bottom:8px">Only people who follow each other with you can see a video repost, and only inside Videos.</p>' : '') + '<h2>Repost</h2><div class="fld"><textarea id="rpt" maxlength="500" placeholder="Add a comment (optional)"></textarea></div><button class="btn" id="rpb" data-a="repostgo">Repost to my profile</button>'); }
async function unrepostKey(key) {
  const pid = S.myReposts.get(key); if (!pid) return toast('Nothing to remove'); if (!confirm('Remove your repost?')) return; closeSheet();
  const { error } = await sb.from('posts').update({ deleted_at: new Date().toISOString() }).eq('id', pid).eq('user_id', S.user.id); if (error) return toast('Could not remove');
  S.myReposts.delete(key); S.posts = S.posts.filter(x => x.id !== pid); S.myPosts = (S.myPosts || []).filter(x => x.id !== pid); render(true); toast('Repost removed');
}
/* uploads: voice messages go to the media bucket as audio */
const _um = uploadMedia; uploadMedia = async function (file) { return (file && (file.type || '').indexOf('audio') === 0) ? uploadAudio(file) : _um.apply(this, arguments); };
/* recorder for voice and video messages */
const fmtSecs = n => Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0');
const recMime = kind => (kind === 'video' ? ['video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4'] : ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg']).find(m => MediaRecorder.isTypeSupported(m)) || '';
function openRecorder(kind, cb) {
  if (!navigator.mediaDevices || !window.MediaRecorder) return toast('Recording is not supported on this browser');
  closeRecorder(); S.rcv = { kind, cb, facing: 'user', secs: 0, chunks: [], blob: null, url: null, state: 'idle', max: kind === 'video' ? 60 : 120 };
  const root = document.createElement('div'); root.id = 'recov'; root.className = 'recov'; document.body.appendChild(root); setTimeout(syncHist, 0); paintRecorder(); startRecStream();
}
async function startRecStream() {
  const R = S.rcv; if (!R) return;
  try { if (R.stream) R.stream.getTracks().forEach(t => t.stop()); R.stream = await navigator.mediaDevices.getUserMedia(R.kind === 'video' ? { video: { facingMode: R.facing }, audio: true } : { audio: true }); paintRecorder(); }
  catch (e) { toast('Camera or microphone permission is needed'); closeRecorder(); }
}
function paintRecorder() {
  const R = S.rcv, root = $('#recov'); if (!R || !root) return; const done = R.state === 'done';
  root.innerHTML = `<div class="rc-top"><button class="ibtn" data-a="rcx" aria-label="Cancel">${I.x}</button><b>${R.kind === 'video' ? 'Video message' : 'Voice message'}</b><span id="rct">${fmtSecs(R.secs)} / ${fmtSecs(R.max)}</span></div>
    <div class="rc-stage">${R.kind === 'video' ? (done ? `<video id="rpv" src="${R.url}" controls playsinline autoplay></video>` : `<video id="rpv" autoplay muted playsinline class="${R.facing === 'user' ? 'mir' : ''}"></video>`) : (done ? `<audio controls src="${R.url}" autoplay></audio>` : `<div class="rc-mic ${R.state === 'rec' ? 'on' : ''}">🎤</div>`)}</div>
    <div class="rc-bar">${done ? '<button class="btn alt" data-a="rcretry">Retake</button><button class="btn" data-a="rcsend">Send</button>' : `${R.kind === 'video' && R.state !== 'rec' ? '<button class="gb" data-a="rcflip" aria-label="Switch camera">🔄</button>' : ''}<button class="rc-rec ${R.state === 'rec' ? 'on' : ''}" data-a="rcgo" aria-label="${R.state === 'rec' ? 'Stop' : 'Record'}"></button>`}</div>`;
  if (!done && R.kind === 'video' && R.stream) { const v = $('#rpv'); if (v) { v.srcObject = R.stream; v.play().catch(() => {}); } }
}
function stopRecording() { const R = S.rcv; if (R && R.rec && R.rec.state !== 'inactive') { try { R.rec.stop(); } catch (e) {} } }
function closeRecorder() {
  const R = S.rcv; if (R) { clearInterval(R.timer); try { stopRecording(); } catch (e) {} try { if (R.stream) R.stream.getTracks().forEach(t => t.stop()); } catch (e) {} if (R.url) URL.revokeObjectURL(R.url); }
  S.rcv = null; const r = $('#recov'); if (r) r.remove(); setTimeout(syncHist, 0);
}
async function sendGroupMedia(file, note) {
  const G = S.g; if (!G) return; const type = file.type.indexOf('audio') === 0 ? 'audio' : file.type.indexOf('video') === 0 ? 'video' : file.type.indexOf('image') === 0 ? 'image' : null;
  if (!type) return toast('Choose a photo, video or voice message'); toast('Sending...'); let up;
  try { up = type === 'audio' ? await uploadAudio(file) : await uploadMedia(file); } catch (e) { return toast(typeof upErr === 'function' ? upErr(e) : 'Upload failed'); }
  const body = type === 'audio' ? '🎤 Voice message' : type === 'video' ? (note ? '🎥 Video message' : '🎬 Video') : '📷 Photo';
  const gid = G.id || (G.row && G.row.id), { data, error } = await sb.from('group_messages').insert({ group_id: gid, sender_id: S.user.id, body, media_url: up.url, media_type: type }).select('id,created_at').single();
  if (error) return toast('Message not sent'); G.msgs.push({ id: data.id, uid: S.user.id, t: body, at: data.created_at, mu: up.url, mt: type }); paintGroupMsgs();
}
document.addEventListener('change', async e => {
  const t = e.target; if (!t || !t.id) return;
  if (t.id === 'gfile' && t.files && t.files[0]) { const f = t.files[0]; t.value = ''; sendGroupMedia(f); }
  if (t.id === 'evfile' && t.files && t.files.length) {
    const id = t.dataset.ev, files = [].slice.call(t.files).slice(0, 6); t.value = ''; toast('Uploading...');
    for (const f of files) { const type = f.type.indexOf('video') === 0 ? 'video' : f.type.indexOf('image') === 0 ? 'image' : null; if (!type) continue; try { const up = await uploadMedia(f); await sb.from('event_media').insert({ event_id: id, user_id: S.user.id, url: up.url, type }); } catch (x) { toast(typeof upErr === 'function' ? upErr(x) : 'Upload failed'); } }
    paintEventMedia(id, true);
  }
});
async function openEvent(id) { await openEvent0(id); try { await paintEventMedia(id); } catch (e) {} }
async function paintEventMedia(id, again) {
  const panel = document.querySelector('#sheet .panel'); if (!panel) return; if (again) { const o = $('#evmedia'); if (o) o.remove(); }
  const { data } = await sb.from('event_media').select('id,user_id,url,type,created_at').eq('event_id', id).order('created_at', { ascending: false }).limit(60);
  const L = data || [], ev = S.ev || {}; S.evm = L; await loadProfiles(L.map(x => x.user_id)); if (!document.querySelector('#sheet .panel')) return;
  const box = document.createElement('div'); box.id = 'evmedia';
  box.innerHTML = `<h3 class="sub" style="padding:14px 0 6px">Photos and videos</h3><label class="btn alt" style="display:block;text-align:center"><input type="file" id="evfile" data-ev="${id}" accept="image/*,video/*" multiple hidden>➕ Add photos or videos</label>
    ${L.length ? `<div class="mgrid" style="padding:8px 0">${L.map((x, i) => `<div class="evm"><button data-a="evview" data-id="${i}">${x.type === 'video' ? `<video src="${esc(x.url)}#t=0.1" muted playsinline preload="metadata"></video><span class="evp">▶</span>` : `<img src="${esc(x.url)}" alt="" loading="lazy">`}</button>${(x.user_id === S.user.id || ev.creator_id === S.user.id) ? `<button class="evx" data-a="evmdel" data-id="${x.id}" aria-label="Delete">✕</button>` : ''}</div>`).join('')}</div>` : '<div class="ls" style="padding:8px 0">No photos or videos yet. Be the first to add one.</div>'}`;
  panel.appendChild(box);
}
const msgOf = id => { const t = curThread(); return t && t.msgs.find(m => String(m.id) === String(id)); };
function chatDeleteSheet(b) {
  const kind = b.dataset.a, id = b.dataset.id;
  if (kind === 'thread') { const n = nameOf(id); sheet(`<h2>Delete chat with ${esc(n)}</h2><p class="ls" style="margin-bottom:8px">Choose how to delete the conversation.</p><button class="optrow red" data-a="dmdel" data-id="${id}" data-e="0">🗑️ Delete for me</button><button class="optrow red" data-a="dmdel" data-id="${id}" data-e="1">🗑️ Delete for me and ${esc(n)}<span class="ls"> (removes your messages for them too)</span></button>`); return; }
  const g = (S.gchats || []).find(x => x.id === id); const mr = (S.myGroups || []).find(m => m.group_id === id && m.status === 'active'); const admin = mr && (mr.role === 'owner' || mr.role === 'admin');
  sheet(`<h2>Delete chat: ${esc((g && g.name) || 'Group')}</h2><button class="optrow red" data-a="gchatme" data-id="${id}">🗑️ Delete for me</button>${admin ? `<button class="optrow red" data-a="gchatall" data-id="${id}">🗑️ Delete for everyone</button>` : '<p class="ls" style="margin-top:6px">Only group admins can delete for everyone.</p>'}`);
}
let cdT; document.addEventListener('pointerdown', e => {
  const b = e.target.closest && e.target.closest('.thread[data-a="thread"],.thread[data-a="gopen"]'); if (!b) return; S.lpFired = false; clearTimeout(cdT);
  cdT = setTimeout(async () => { S.lpFired = true; if (b.dataset.a === 'gopen' && !S.myGroups) { try { await loadMyGroups(); } catch (x) {} } chatDeleteSheet(b); }, 600);
});
['pointerup', 'pointercancel', 'pointermove'].forEach(ev => document.addEventListener(ev, () => clearTimeout(cdT), true));
document.addEventListener('contextmenu', e => { const b = e.target.closest && e.target.closest('.thread[data-a="thread"],.thread[data-a="gopen"]'); if (b) { e.preventDefault(); chatDeleteSheet(b); } });

function addPostFile(f, type) { if (!S.drafts) S.drafts = []; if (S.drafts.length >= 10) return toast('Up to 10 attachments'); S.drafts.push({ file: f, type, prev: URL.createObjectURL(f) }); try { renderThumbs(); } catch (e) {} toast(type === 'audio' ? 'Voice message added' : 'Video message added'); }

/* ---------- v0.28: Telegram-style voice and video messages, verified badge, saved searches ---------- */
const RTAGS = ['Fast delivery', 'Item as described', 'Fair price', 'Friendly', 'Well packed', 'Good communication'];
S.recMode = (() => { try { return localStorage.getItem('kihelp.recmode') || 'voice'; } catch (e) { return 'voice'; } })(); S.rtags = []; S.isAdmin = false;
const BADGE = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="#1d9bf0" d="M12 1.6l2.3 1.7 2.8-.3 1.3 2.5 2.5 1.3-.3 2.8L22.4 12l-1.7 2.3.3 2.8-2.5 1.3-1.3 2.5-2.8-.3L12 22.4l-2.3-1.7-2.8.3-1.3-2.5-2.5-1.3.3-2.8L1.6 12l1.7-2.3-.3-2.8 2.5-1.3 1.3-2.5 2.8.3z"/><path fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M7.8 12.3l2.9 2.9 5.6-5.9"/></svg>';
const vBadge = uid => (S.pf && S.pf[uid] && S.pf[uid].verified) ? `<span class="vbadge" title="Verified account" aria-label="Verified account">${BADGE}</span>` : '';
const rbtnHTML = (ctx, cls) => `<button type="button" class="rbtn ${cls || ''}" data-rb="${ctx}" aria-label="Hold to record. Tap to switch between voice and video message">${S.recMode === 'video' ? I.tvid : I.tmic}</button>`;
function setRecMode(m) { S.recMode = m; try { localStorage.setItem('kihelp.recmode', m); } catch (e) {} document.querySelectorAll('.rbtn').forEach(b => { b.innerHTML = m === 'video' ? I.tvid : I.tmic; }); toast(m === 'video' ? 'Video message: hold to record' : 'Voice message: hold to record'); }
const HR = { st: null };
document.addEventListener('pointerdown', e => {
  const b = e.target.closest && e.target.closest('.rbtn'); if (!b || HR.st || (e.button && e.button !== 0)) return;
  e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch (x) {}
  const st = HR.st = { b, ctx: b.dataset.rb, x: e.clientX, y: e.clientY, pid: e.pointerId, phase: 'wait', mode: S.recMode, secs: 0, chunks: [], locked: false, released: false, send: false };
  st.timer = setTimeout(() => holdBegin(st), 280);
});
document.addEventListener('pointermove', e => {
  const st = HR.st; if (!st || e.pointerId !== st.pid || st.phase !== 'rec' || st.locked) return;
  const dx = e.clientX - st.x, dy = e.clientY - st.y;
  if (dx < -90) holdFinish(false); else if (dy < -70) { st.locked = true; paintHold(); } else { const h = $('#holdhint'); if (h) h.style.opacity = String(Math.max(0.3, 1 + dx / 120)); }
});
document.addEventListener('pointerup', e => {
  const st = HR.st; if (!st || e.pointerId !== st.pid) return; st.released = true; clearTimeout(st.timer);
  if (st.phase === 'wait') { HR.st = null; setRecMode(S.recMode === 'voice' ? 'video' : 'voice'); return; }
  if (st.phase === 'rec' && !st.locked) holdFinish(true);
});
document.addEventListener('pointercancel', e => { const st = HR.st; if (!st || e.pointerId !== st.pid) return; if (st.phase === 'wait') { clearTimeout(st.timer); HR.st = null; } else if (!st.locked) holdFinish(false); });
document.addEventListener('contextmenu', e => { if (e.target.closest && e.target.closest('.rbtn')) e.preventDefault(); });
async function holdBegin(st) {
  if (!navigator.mediaDevices || !window.MediaRecorder) { HR.st = null; return toast('Recording is not supported on this browser'); }
  st.phase = 'starting';
  try { st.stream = await navigator.mediaDevices.getUserMedia(st.mode === 'video' ? { video: { facingMode: 'user', width: 480, height: 480 }, audio: true } : { audio: true }); }
  catch (e) { HR.st = null; return toast('Camera or microphone permission is needed'); }
  if (st.released && !st.locked) { st.stream.getTracks().forEach(t => t.stop()); HR.st = null; return; }
  const mime = recMime(st.mode); let rec; try { rec = new MediaRecorder(st.stream, mime ? { mimeType: mime } : undefined); } catch (e) { st.stream.getTracks().forEach(t => t.stop()); HR.st = null; return toast('Recording is not supported here'); }
  st.rec = rec; st.mime = mime; rec.ondataavailable = ev => { if (ev.data && ev.data.size) st.chunks.push(ev.data); }; rec.onstop = () => holdStopped(st);
  st.phase = 'rec'; st.t1 = Date.now(); rec.start();
  st.tick = setInterval(() => { st.secs = Math.floor((Date.now() - st.t1) / 1000); const t = $('#holdt'); if (t) t.textContent = fmtSecs(st.secs); if (st.secs >= (st.mode === 'video' ? 60 : 300)) holdFinish(true); }, 250);
  paintHold();
}
function holdFinish(send) { const st = HR.st; if (!st || st.phase !== 'rec') return; st.send = send; try { st.rec.stop(); } catch (e) { holdStopped(st); } }
function paintHold() {
  const st = HR.st; if (!st || st.phase !== 'rec') return; let el = $('#hold'); if (!el) { el = document.createElement('div'); el.id = 'hold'; document.body.appendChild(el); }
  el.className = 'hold ' + st.mode + (st.locked ? ' locked' : '');
  el.innerHTML = `${st.mode === 'video' ? '<div class="hold-cam"><video id="holdv" autoplay muted playsinline></video></div>' : ''}<div class="hold-bar"><i class="hold-dot"></i><b id="holdt">${fmtSecs(st.secs)}</b>${st.locked ? '<button class="hold-x" data-a="holdcancel">Cancel</button><button class="hold-send" data-a="holdsend">Send</button>' : '<span id="holdhint" class="hold-hint">‹ Slide to cancel</span><span class="hold-lock">↑ Lock</span>'}</div>`;
  if (st.mode === 'video') { const v = $('#holdv'); if (v) { v.srcObject = st.stream; v.play().catch(() => {}); } }
}
function holdStopped(st) {
  clearInterval(st.tick); try { st.stream.getTracks().forEach(t => t.stop()); } catch (e) {} const el = $('#hold'); if (el) el.remove(); if (HR.st === st) HR.st = null;
  if (!st.send) return; const secs = Math.round((Date.now() - st.t1) / 1000);
  const type = ((st.rec && st.rec.mimeType) || st.mime || '').split(';')[0] || (st.mode === 'video' ? 'video/webm' : 'audio/webm'), blob = new Blob(st.chunks, { type });
  if (secs < 1 || blob.size < 800) return toast('Hold the button while you speak, then release');
  const ext = type.indexOf('mp4') >= 0 ? (st.mode === 'video' ? 'mp4' : 'm4a') : type.indexOf('ogg') >= 0 ? 'ogg' : 'webm', file = new File([blob], (st.mode === 'video' ? 'video-message.' : 'voice-message.') + ext, { type });
  const parts = String(st.ctx).split(':'), kind = parts[0], id = parts[1];
  if (kind === 'dm') sendAttachment(file);
  else if (kind === 'g') sendGroupMedia(file, st.mode === 'video');
  else if (kind === 'c') { const el = $('#ci' + id); if (el) S.cdraft[id] = el.value; S.cmedia[id] = { file, type: st.mode === 'video' ? 'video' : 'audio', note: st.mode === 'video' }; ACT.addcmt(id); }
  else if (kind === 'p') addPostFile(file, st.mode === 'video' ? 'video' : 'audio');
}
/* players that look and behave like Telegram */
function waveBars(key) { let h = 7; for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0; let out = ''; for (let i = 0; i < 30; i++) { h = (h * 1664525 + 1013904223) >>> 0; out += `<i style="height:${22 + (h % 70)}%"></i>`; } return out; }
const voiceHTML = (srcAttr, key) => `<div class="vmsg"><button class="vm-play" type="button" data-a="vmplay" aria-label="Play voice message">▶</button><div class="vm-wave">${waveBars(String(key))}</div><span class="vm-time">0:00</span><button class="vm-spd" type="button" data-a="vmspd" aria-label="Playback speed">1x</button><audio ${srcAttr} preload="metadata"></audio></div>`;
const vnoteHTML = (srcAttr, key) => `<div class="vnote" data-a="vnplay"><video ${srcAttr} muted loop playsinline autoplay preload="metadata"></video><span class="vn-time">0:00</span></div>`;
const vmBox = el => el && el.closest && (el.closest('.vmsg') || el.closest('.vnote'));
document.addEventListener('loadedmetadata', e => { const a = e.target, box = vmBox(a); if (!box || !isFinite(a.duration)) return; const t = box.querySelector('.vm-time') || box.querySelector('.vn-time'); if (t) t.textContent = fmtSecs(Math.round(a.duration)); }, true);
document.addEventListener('timeupdate', e => {
  const a = e.target, box = vmBox(a); if (!box || !a.duration) return; const p = a.currentTime / a.duration;
  if (box.classList.contains('vmsg')) { const bars = box.querySelectorAll('.vm-wave i'), n = Math.round(p * bars.length); bars.forEach((b, i) => b.classList.toggle('on', i < n)); const t = box.querySelector('.vm-time'); if (t) t.textContent = fmtSecs(Math.round(a.currentTime)); }
  else { box.style.setProperty('--p', (p * 360) + 'deg'); const t = box.querySelector('.vn-time'); if (t && box.classList.contains('playing')) t.textContent = fmtSecs(Math.max(0, Math.round(a.duration - a.currentTime))); }
}, true);
function vmReset(box) { if (!box) return; if (box.classList.contains('vmsg')) { const b = box.querySelector('.vm-play'); if (b) b.textContent = '▶'; } else { box.classList.remove('playing'); box.style.setProperty('--p', '0deg'); const v = box.querySelector('video'); if (v) { v.muted = true; v.loop = true; v.currentTime = 0; v.play().catch(() => {}); const t = box.querySelector('.vn-time'); if (t && isFinite(v.duration)) t.textContent = fmtSecs(Math.round(v.duration)); } } }
document.addEventListener('ended', e => { const box = vmBox(e.target); if (box) vmReset(box); }, true);
document.addEventListener('pause', e => { const box = vmBox(e.target); if (box && box.classList.contains('vmsg')) { const b = box.querySelector('.vm-play'); if (b && !e.target.ended) b.textContent = '▶'; } }, true);
document.addEventListener('play', e => { const box = vmBox(e.target); if (box && box.classList.contains('vmsg')) { const b = box.querySelector('.vm-play'); if (b) b.textContent = '⏸'; } }, true);
document.addEventListener('click', e => { const w = e.target.closest && e.target.closest('.vm-wave'); if (!w) return; const a = w.parentElement.querySelector('audio'); if (!a || !isFinite(a.duration)) return; const r = w.getBoundingClientRect(); a.currentTime = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * a.duration; });
async function openSavedSearches() {
  setPage('Saved searches', '<div class="empty" style="padding:40px">Loading...</div>');
  const { data } = await sb.from('saved_searches').select('id,query').order('created_at', { ascending: false }); const b = $('#spbody'); if (!b) return;
  b.innerHTML = (data || []).length ? data.map(x => `<div class="reqrow"><div class="tx" style="flex:1"><b>${esc(x.query)}</b><span class="ls" style="display:block">You get a notification when a new item matches</span></div><button class="btn alt sm2" data-a="ssdel" data-id="${x.id}">Remove</button></div>`).join('') : '<div class="empty" style="padding:50px 24px">No saved searches.<br>Search in Market and tap Notify me.</div>';
}

/* ---------- v0.29: doc features (live tools, group replies, events, emoji, captions, map) ---------- */
S.feedMuted = true; S.vcExp = new Set(); S.vcParent = null; S.gReply = null; S.cap = null; S.pin = null;
const discOn = l => l && l.disc > 0 && (!l.discUntil || new Date(l.discUntil) > new Date());
const boostOn = l => l && l.boosted && new Date(l.boosted) > new Date();
const cScore = c => (c.likes || 0) + (c.lbc ? 6 : 0) + (c.crep ? 4 : 0);
function gridHTML() { const keep = S.products; S.products = keep.slice().sort((a, b) => (boostOn(b) ? 1 : 0) - (boostOn(a) ? 1 : 0)); try { return gridHTML0(); } finally { S.products = keep; } }
const ENG = new Set('the and is are was were to of you your a i it in that for on with this my so be we have not good love thanks thank please hello hi yes no what when where who how why can will just very great nice well best like the there they them he she his her an as at by from or but if all do does did me our us out up one more some now new get got go going know see time day today really happy beautiful amazing'.split(' '));
function looksEnglish(t) {
  const s = String(t || '').replace(/https?:\/\/\S+/g, ' ').replace(/[@#]\w+/g, ' '); if (/[^\u0000-\u024F\s\p{P}\p{S}\p{N}\p{Emoji_Presentation}\u200d\ufe0f]/u.test(s)) return false;
  const w = s.toLowerCase().match(/[a-z']+/g) || []; if (!w.length) return true; const hit = w.filter(x => ENG.has(x)).length; return hit / w.length >= 0.25 || (w.length <= 3 && hit >= 1);
}
async function autoTranslateLive(m) { const L = S.live; if (!L) return; L.tr = L.tr || {}; try { L.tr[m.id] = await translateText(m.t, S.tlang || defTlang()); paintLiveMsgs(); } catch (e) {} }
function livePill() { const n = (S.lives || []).length; return `<button class="livepill" data-a="livefeed" aria-label="Watch live streams"><span class="lp-dot"></span>LIVE${n ? `<i>${n}</i>` : ''}</button>`; }
async function openLiveFeed() {
  try { await loadLive(); } catch (e) {} const L = S.lives || []; closeLiveFeed(); const el = document.createElement('div'); el.id = 'lfeed'; el.className = 'lfeed'; document.body.appendChild(el); setTimeout(syncHist, 0);
  el.innerHTML = `<div class="lf-top"><button class="ibtn" data-a="lfclose" aria-label="Close">${I.x}</button><b>Live now</b><span></span></div>` + (L.length ? `<div class="lf-list">${L.map(l => `<section class="lf-card" data-a="livewatch" data-id="${l.id}" data-h="${l.host_id}"><div class="lf-bg">${avOf(l.host_id, 150)}</div><div class="lf-info"><span class="lp-live">LIVE</span><b>${esc(nameOf(l.host_id))}${vBadge(l.host_id)}</b><p>${esc(l.title || 'Live now')}</p><span class="btn">Watch live</span></div></section>`).join('')}</div>` : '<div class="empty" style="padding:100px 24px;color:#fff">Nobody is live right now.<br>Tap + then Live streaming to go live.</div>');
}
function closeLiveFeed() { const e = $('#lfeed'); if (e) e.remove(); setTimeout(syncHist, 0); }
/* swipe up and down inside a live to move to the next live */
let lsw = null;
document.addEventListener('touchstart', e => { const t = e.touches[0]; lsw = (e.touches.length === 1 && S.live && S.live.role === 'viewer' && e.target.closest && e.target.closest('#live') && !/INPUT|TEXTAREA|BUTTON/.test(e.target.tagName)) ? { x: t.clientX, y: t.clientY } : null; }, { passive: true });
document.addEventListener('touchend', async e => {
  const s = lsw; lsw = null; if (!s || !S.live || S.live.role !== 'viewer') return; const t = e.changedTouches[0], dy = t.clientY - s.y, dx = t.clientX - s.x;
  if (Math.abs(dy) < 110 || Math.abs(dx) > 70) return; const L = S.lives || [], i = L.findIndex(x => x.host_id === S.live.host), n = L[i + (dy < 0 ? 1 : -1)]; if (!n) return toast(dy < 0 ? 'No more lives' : 'This is the first live');
  await leaveLive(); watchLive(n.id, n.host_id);
}, { passive: true });
/* tools inside a live: chat modes, pinned message, polls, questions, Super Chat */
function liveTools() {
  const L = S.live, root = $('#live'); if (!L || !root) return;
  let t = $('#lvtools'); if (!t) { t = document.createElement('div'); t.id = 'lvtools'; t.className = 'lvtools'; root.appendChild(t); }
  let x = $('#lvx'); if (!x) { x = document.createElement('div'); x.id = 'lvx'; x.className = 'lvx'; root.appendChild(x); }
  const host = L.role === 'host';
  t.innerHTML = host ? '<button class="chip" data-a="lvhost">🛠 Live tools</button>' : `<button class="chip ${L.chatTop ? 'on' : ''}" data-a="lvtop">${L.chatTop ? 'Top chat' : 'Live chat'}</button><button class="chip" data-a="lvask">❓ Ask</button><button class="chip" data-a="lvsuper">💸 Super Chat</button><button class="chip ${L.autoTr ? 'on' : ''}" data-a="lvauto">Auto-translate</button>`;
  if (!L.tickT) { L.tickT = true; liveTick(); (L.timers = L.timers || []).push(setInterval(liveTick, 5000)); }
}
async function liveTick() {
  const L = S.live; if (!L) return;
  try {
    const { data: s } = await sb.from('live_streams').select('chat_mode,slow_seconds,pinned_message').eq('id', L.id).maybeSingle(); if (s) { L.mode = s.chat_mode; L.slow = s.slow_seconds; L.pinTxt = s.pinned_message; }
    const { data: p } = await sb.from('live_polls').select('id,question,options,status').eq('stream_id', L.id).order('created_at', { ascending: false }).limit(1); const poll = (p || [])[0];
    if (poll && poll.status === 'open') { const { data: v } = await sb.from('live_poll_votes').select('user_id,option_idx').eq('poll_id', poll.id); poll.votes = v || []; L.poll = poll; } else L.poll = null;
  } catch (e) {}
  paintLiveX();
}
function paintLiveX() {
  const L = S.live, x = $('#lvx'); if (!L || !x) return; const host = L.role === 'host', P = L.poll;
  const pin = L.pinTxt ? `<div class="lvpinmsg">📌 ${esc(L.pinTxt)}</div>` : '';
  let poll = ''; if (P) { const tot = P.votes.length || 0, mine = (P.votes.find(v => v.user_id === S.user.id) || {}).option_idx; poll = `<div class="lvpoll"><b>${esc(P.question)}</b>${P.options.map((o, i) => { const n = P.votes.filter(v => v.option_idx === i).length, pc = tot ? Math.round(n * 100 / tot) : 0; return `<button class="lvopt ${mine === i ? 'on' : ''}" ${host ? '' : `data-a="lvvote" data-id="${i}"`}><i style="width:${pc}%"></i><span>${esc(o)}</span><em>${pc}%</em></button>`; }).join('')}<small>${tot} vote${tot === 1 ? '' : 's'}</small>${host ? '<button class="chip" data-a="lvpollend">End poll</button>' : ''}</div>`; }
  x.innerHTML = pin + poll;
}
const _pl4 = paintLive; paintLive = function () { const r = _pl4.apply(this, arguments); try { liveTools(); } catch (e) {} return r; };
/* group chat replies and reactions */
const GRX = ['❤️', '😂', '😮', '😢', '🙏', '👍'];
const gMsg = id => S.g && S.g.msgs.find(x => String(x.id) === String(id));
function gQuote(m) { const r = gMsg(m.rp); return `<div class="quote">${r ? esc((r.t || '').slice(0, 90)) : 'Original message'}</div>`; }
function gChips(m) { const L = S.g && S.g.rx && S.g.rx[m.id]; if (!L || !L.length) return ''; const c = {}; L.forEach(r => { c[r.emoji] = (c[r.emoji] || 0) + 1; }); return `<span class="mrx">${Object.entries(c).map(([e, n]) => e + (n > 1 ? ' ' + n : '')).join(' ')}</span>`; }
function paintGReply() {
  let c = $('#grchip'); const gi = $('#gi'); if (!gi || !gi.parentElement) return;
  if (!S.gReply) { if (c) c.remove(); return; }
  if (!c) { c = document.createElement('div'); c.id = 'grchip'; c.className = 'replychip'; gi.parentElement.insertAdjacentElement('beforebegin', c); }
  c.innerHTML = `Replying to <b>${esc(nameOf(S.gReply.uid))}</b>: ${esc((S.gReply.t || '').slice(0, 50))}<button data-a="gmreplyx" aria-label="Cancel reply">${I.x}</button>`;
}
async function loadGroupMsgs() {
  const r = await loadGroupMsgs0.apply(this, arguments); const G = S.g; if (!G || !G.msgs) return r;
  try { const ids = G.msgs.filter(m => m.id).map(m => m.id); if (ids.length) { const { data } = await sb.from('group_message_reactions').select('message_id,user_id,emoji').in('message_id', ids); const sig = JSON.stringify(data || []); if (sig !== G.rxSig) { G.rxSig = sig; G.rx = {}; (data || []).forEach(x => { (G.rx[x.message_id] = G.rx[x.message_id] || []).push(x); }); if ($('#gmsgs')) paintGroupMsgs(); } } } catch (e) {}
  return r;
}
/* captions on the video */
function capParse(vtt) {
  const tm = s => { const p = s.replace(',', '.').split(':').map(Number); return p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p[0] * 60 + p[1]; };
  return String(vtt || '').replace(/\r/g, '').split(/\n\n+/).map(b => { const l = b.split('\n').filter(Boolean), i = l.findIndex(x => x.indexOf('-->') >= 0); if (i < 0) return null; const [a, z] = l[i].split('-->').map(x => x.trim().split(' ')[0]); return { a: tm(a), z: tm(z), t: l.slice(i + 1).join(' ') }; }).filter(Boolean);
}
document.addEventListener('timeupdate', e => {
  const v = e.target, C = S.cap; if (!C || !v || !v.dataset || v.dataset.vid !== String(C.vid) || !C.el) return; const t = v.currentTime, c = C.cues.find(x => t >= x.a && t <= x.z); C.el.textContent = c ? c.t : ''; C.el.style.display = c ? 'block' : 'none';
}, true);
/* emoji library */
(function () {
  const R = (a, b, skip) => { const o = []; for (let i = a; i <= b; i++) { if (skip && skip.indexOf(i) >= 0) continue; o.push(String.fromCodePoint(i)); } return o; };
  EMO['😀'] = R(0x1F600, 0x1F64F).concat(R(0x1F910, 0x1F92F)); EMO['👋'] = R(0x1F446, 0x1F450).concat(['🙌', '👏', '🤝', '🙏', '💪', '✌️', '🤞', '🤟', '🤘', '👌', '🤌', '🤏']).concat(R(0x1F466, 0x1F469));
  EMO['🐶'] = R(0x1F400, 0x1F43E).concat(R(0x1F980, 0x1F9A2)); EMO['🍔'] = R(0x1F345, 0x1F37F).concat(['☕', '🍞', '🥐', '🥑', '🥗', '🥘']); EMO['⚽'] = R(0x1F3A0, 0x1F3CA).concat(['⚽', '🏀', '🏈', '⚾', '🎾', '🏐', '🥊', '🎮']);
  EMO['🚗'] = R(0x1F680, 0x1F6A4).concat(R(0x1F30D, 0x1F320)); EMO['💡'] = R(0x1F4A1, 0x1F4FF).concat(['⌚', '📱', '💻', '🎁', '🎉', '🎂']); EMO['❤️'] = ['❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💔', '❣️', '💕', '💞', '💓', '💗', '💖', '💘', '💝', '💯', '✨', '🔥', '⭐', '🌟', '✅', '❌', '⚡', '💥', '💫', '🎯', '🏆'];
})();
/* map for item location (OpenStreetMap, opens in Google Maps too) */
function loadLeaflet() {
  return new Promise((res, rej) => {
    if (window.L && window.L.map) return res(window.L);
    if (!document.getElementById('lfcss')) { const l = document.createElement('link'); l.id = 'lfcss'; l.rel = 'stylesheet'; l.href = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css'; document.head.appendChild(l); }
    const s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js'; s.onload = () => res(window.L); s.onerror = () => rej(new Error('map')); document.head.appendChild(s);
  });
}
const gmapsLink = (lat, lng) => 'https://www.google.com/maps/search/?api=1&query=' + lat + ',' + lng;
const gdirLink = (lat, lng) => 'https://www.google.com/maps/dir/?api=1&destination=' + lat + ',' + lng;
async function openMapPicker() {
  let L; try { L = await loadLeaflet(); } catch (e) { return toast('The map could not load. Check your internet.'); }
  const old = $('#mapov'); if (old) old.remove(); const el = document.createElement('div'); el.id = 'mapov'; el.className = 'mapov'; document.body.appendChild(el);
  el.innerHTML = `<div class="rc-top"><button class="ibtn" data-a="mapx" aria-label="Cancel">${I.x}</button><b>Pin the item location</b><span></span></div><div id="mapbox" class="mapbox"></div><div class="rc-bar"><button class="btn alt" data-a="mapme">📍 Use my location</button><button class="btn" data-a="mapdone">Done</button></div>`;
  const start = S.pin ? [S.pin.lat, S.pin.lng] : [9.03, 38.74], map = S.map = L.map('mapbox').setView(start, S.pin ? 15 : 12);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(map);
  let mk = S.pin ? L.marker(start).addTo(map) : null; const put = (lat, lng) => { S.pinTmp = { lat, lng }; if (mk) mk.setLatLng([lat, lng]); else mk = L.marker([lat, lng]).addTo(map); };
  map.on('click', e => put(e.latlng.lat, e.latlng.lng)); S.mapPut = (lat, lng) => { put(lat, lng); map.setView([lat, lng], 16); }; S.pinTmp = S.pin ? Object.assign({}, S.pin) : null;
}
async function openMapView(lat, lng, name) {
  let L; try { L = await loadLeaflet(); } catch (e) { return window.open(gmapsLink(lat, lng), '_blank'); }
  const old = $('#mapov'); if (old) old.remove(); const el = document.createElement('div'); el.id = 'mapov'; el.className = 'mapov'; document.body.appendChild(el);
  el.innerHTML = `<div class="rc-top"><button class="ibtn" data-a="mapx" aria-label="Close">${I.x}</button><b>${esc(name || 'Item location')}</b><span></span></div><div id="mapbox" class="mapbox"></div><div class="rc-bar"><a class="btn alt" href="${gmapsLink(lat, lng)}" target="_blank" rel="noopener">Open in Google Maps</a><a class="btn" href="${gdirLink(lat, lng)}" target="_blank" rel="noopener">Directions</a></div>`;
  const map = L.map('mapbox').setView([lat, lng], 15); L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(map); L.marker([lat, lng]).addTo(map);
}
async function openListingById(id) { try { const { data } = await sb.from('products').select('*').eq('id', id).maybeSingle(); if (!data) return toast('This item is no longer for sale'); await loadProfiles([data.seller_id]); if (!S.products.find(x => x.id === id)) S.products.push(mapProd(data)); ACT.listing(id); } catch (e) {} }
/* events: reactions, comments and sharing */
const EVRX = ['👍', '❤️', '🔥', '🎉', '😮'];
async function paintEventSocial(id) {
  const panel = document.querySelector('#sheet .panel'); if (!panel) return; const old = $('#evsocial'); if (old) old.remove();
  const [rx, cm] = await Promise.all([sb.from('event_reactions').select('user_id,emoji').eq('event_id', id), sb.from('event_comments').select('id,user_id,body,created_at').eq('event_id', id).order('created_at', { ascending: true }).limit(60)]);
  const R = rx.data || [], C = cm.data || []; await loadProfiles(C.map(x => x.user_id)); if (!document.querySelector('#sheet .panel')) return;
  const mine = (R.find(r => r.user_id === S.user.id) || {}).emoji, cnt = {}; R.forEach(r => { cnt[r.emoji] = (cnt[r.emoji] || 0) + 1; });
  const box = document.createElement('div'); box.id = 'evsocial'; const ev = S.ev || {};
  box.innerHTML = `<div class="dots" style="margin:12px 0 4px">${EVRX.map(e => `<button class="rxchip ${mine === e ? 'on' : ''}" data-a="evrx" data-id="${id}" data-e="${e}">${e}${cnt[e] ? `<span>${cnt[e]}</span>` : ''}</button>`).join('')}<button class="chip" data-a="copylink" data-k="event" data-id="${id}">🔗 Share</button></div>
    <h3 class="sub" style="padding:10px 0 4px">Comments (${C.length})</h3>${C.map(c => `<div class="cmt"><button class="cav" data-a="user" data-id="${c.user_id}">${avOf(c.user_id, 30)}</button><div class="cbody"><div class="chead"><b>${esc(nameOf(c.user_id))}${vBadge(c.user_id)}</b><span class="ls">${ago(c.created_at)}</span></div><div class="ctext">${fmtText(c.body)}</div></div>${(c.user_id === S.user.id || ev.creator_id === S.user.id) ? `<button class="crx" data-a="evcdel" data-id="${c.id}" aria-label="Delete">✕</button>` : ''}</div>`).join('') || '<div class="ls">No comments yet.</div>'}
    <div class="cp-bar" style="padding-inline:0"><input id="evci" maxlength="1000" placeholder="Add a comment..." style="flex:1;border-radius:22px;background:var(--soft);border:0;padding:11px 14px"><button class="send" data-a="evcsend" data-id="${id}" aria-label="Send">${I.send}</button></div>`;
  panel.appendChild(box);
}
const _oe = openEvent; openEvent = async function (id) { await _oe.apply(this, arguments); try { await paintEventSocial(id); } catch (e) {} };

/* ---------- v0.30: wallet, escrow, rentals, group buying, couriers, trip sharing, SOS, Pro ---------- */
S.locJob = null;
const etb = n => Number(n || 0).toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' ETB';
const KIND = { topup: 'Top-up', topup_test: 'Test money', escrow_hold: 'Paid into escrow', sale: 'Sale', refund: 'Refund', delivery_hold: 'Delivery fee held', delivery_earning: 'Delivery earnings', cancellation_fee: 'Cancellation fee', boost: 'Listing promotion', pro: 'KiHelp Pro', rental_hold: 'Rental held', rental_income: 'Rental income', deposit_refund: 'Deposit refund', groupbuy_hold: 'Group buy', groupbuy_payout: 'Group buy payout', super_chat: 'Super Chat', super_chat_income: 'Super Chat income' };
async function chapaConnected() { try { const r = await fetch(SUPA_URL + '/functions/v1/chapa?test=1'); const j = await r.json(); return !!j.connected; } catch (e) { return false; } }
async function openMoney() {
  setPage('Money wallet', '<div class="empty" style="padding:40px">Loading...</div>');
  const [bal, led, con] = await Promise.all([sb.rpc('my_money'), sb.from('money_ledger').select('kind,amount,note,created_at').order('created_at', { ascending: false }).limit(40), chapaConnected()]);
  const b = $('#spbody'); if (!b) return; S.chapa = con; const L = led.data || [];
  b.innerHTML = `<div class="dcard" style="margin:14px 16px"><small>Available balance</small><b style="font-size:32px">${etb(bal.data)}</b></div>
    <div class="note" style="margin:0 16px 10px">${con ? '🔒 Top up with Chapa (Telebirr, CBE Birr and cards).' : '🧪 <b>Test mode.</b> Online payment is not connected yet, so you can add test money that has no cash value. Everything else (escrow, fees, refunds) works the same.'}</div>
    <div class="dots" style="padding:0 16px">${[100, 500, 1000, 2000].map(a => `<button class="chip" data-a="topup" data-id="${a}">+ ${a} ETB</button>`).join('')}</div>
    <h3 class="sub">How your money is protected</h3><p class="ls" style="padding:0 16px">Orders and rentals paid from your wallet are held in escrow. The seller is paid only after you confirm receipt. Deposits come back when the item is returned. SafePay fee: 2.5% on orders of 3,000 ETB or more.</p>
    <h3 class="sub">History</h3>${L.length ? L.map(x => `<div class="item"><p>${esc(KIND[x.kind] || x.kind)}${x.note ? ' · ' + esc(x.note) : ''}<small>${esc(fmtDate(x.created_at))}</small></p><b style="color:${x.amount < 0 ? '#e5484d' : '#12a150'}">${x.amount < 0 ? '' : '+'}${etb(x.amount)}</b></div>`).join('') : '<div class="empty" style="padding:20px">No transactions yet.</div>'}`;
}
async function checkPendingTopup() {
  try { const ref = localStorage.getItem('kihelp.tx'); if (!ref) return; const { data: { session } } = await sb.auth.getSession(); const r = await fetch(SUPA_URL + '/functions/v1/chapa', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + (session ? session.access_token : ''), apikey: SUPA_KEY }, body: JSON.stringify({ action: 'verify', tx_ref: ref }) }); const j = await r.json(); if (j.ok) { localStorage.removeItem('kihelp.tx'); toast('Wallet topped up: ' + etb(j.amount)); } else if (!j.pending) localStorage.removeItem('kihelp.tx'); } catch (e) {}
}
async function openPro() {
  setPage('KiHelp Pro', '<div class="empty" style="padding:40px">Loading...</div>');
  const [{ data: st }, { data: prof }] = await Promise.all([sb.rpc('store_stats', { p_days: 30 }), sb.from('profiles').select('pro_until').eq('id', S.user.id).maybeSingle()]);
  const b = $('#spbody'); if (!b) return; const s = st || {}, pro = prof && prof.pro_until && new Date(prof.pro_until) > new Date();
  const lock = v => pro ? v : '<span class="pbadge">Pro</span>';
  b.innerHTML = `<div class="dcard" style="margin:14px 16px"><b>${pro ? '⭐ You are Pro until ' + esc(fmtDate(prof.pro_until)) : 'Grow your shop with Pro'}</b><small>Unlimited quotes, store analytics and a Pro badge on your shop. Free plan: 5 quotes a week.</small></div>
    <div class="dots" style="padding:0 16px">${[[1, '299 ETB / month'], [3, '807 ETB / 3 months (10% off)'], [12, '2,870 ETB / year (20% off)']].map(([m, l]) => `<button class="chip" data-a="buypro" data-id="${m}">${l}</button>`).join('')}</div>
    <p class="ls" style="padding:8px 16px">Paid from your wallet. Add money in Money wallet first.</p>
    <h3 class="sub">Your store, last 30 days</h3><div class="dgrid"><div class="dcard"><b>${s.views || 0}</b><small>Item views</small></div><div class="dcard"><b>${s.orders || 0}</b><small>Orders</small></div><div class="dcard"><b>${etb(s.revenue)}</b><small>Delivered sales</small></div>
      <div class="dcard"><b>${pro ? (s.offers_sent ? Math.round(100 * s.offers_won / s.offers_sent) + '%' : '—') : lock('')}</b><small>Quote win rate</small></div><div class="dcard"><b>${pro ? s.repeat_customers || 0 : lock('')}</b><small>Repeat customers</small></div><div class="dcard"><b>${pro ? s.offers_sent || 0 : lock('')}</b><small>Quotes sent</small></div></div>
    ${pro && (s.top_products || []).length ? '<h3 class="sub">Most viewed items</h3>' + s.top_products.map(t => `<div class="item"><p>${esc(t.title)}<small>${t.views} views</small></p></div>`).join('') : ''}`;
}
/* rentals */
async function openRentals() {
  const tab = S.rtab2 || 'renter';
  setPage('Rentals', `<div class="seg" style="margin:12px 16px"><button class="${tab === 'renter' ? 'on' : ''}" data-a="rtab2" data-id="renter">I rent</button><button class="${tab === 'owner' ? 'on' : ''}" data-a="rtab2" data-id="owner">My rentals</button></div><div id="rlist2"><div class="empty" style="padding:30px">Loading...</div></div>`);
  const { data } = await sb.from('rentals').select('*').eq(tab === 'renter' ? 'renter_id' : 'owner_id', S.user.id).order('created_at', { ascending: false }).limit(50); const L = data || []; S.rentals = L; const b = $('#rlist2'); if (!b) return;
  await loadProfiles(L.map(r => tab === 'renter' ? r.owner_id : r.renter_id));
  b.innerHTML = L.length ? L.map(r => `<button class="ordrow" data-a="rentopen" data-id="${r.id}"><span class="tx"><b>${esc(r.title)}</b><span class="ls" style="display:block">${esc(fmtDate(r.start_date))} to ${esc(fmtDate(r.end_date))} · ${esc(nameOf(tab === 'renter' ? r.owner_id : r.renter_id))}</span><span class="ls" style="display:block">${etb(r.price_total)} + deposit ${etb(r.deposit)}</span></span><span class="pbadge">${esc(r.status)}</span></button>`).join('') : '<div class="empty" style="padding:40px 24px">No rentals yet.<br>Open a rental listing and tap Request to rent.</div>';
}
const SHOTS = [['front', 'Front'], ['back', 'Back'], ['interior', 'Interior'], ['condition', 'Condition close-up']];
async function openRentalSheet(id) {
  const { data: r } = await sb.from('rentals').select('*').eq('id', id).maybeSingle(); if (!r) return; S.curRental = r; const me = S.user.id, owner = r.owner_id === me;
  const { data: ph } = await sb.from('rental_photos').select('user_id,phase,shot,url,taken_at').eq('rental_id', id); const photos = ph || [];
  const phase = r.status === 'paid' ? 'checkout' : r.status === 'active' ? 'checkin' : null;
  const mineDone = phase ? SHOTS.filter(([k]) => photos.some(p => p.user_id === me && p.phase === phase && p.shot === k)).length : 0;
  const acts = []; if (owner && r.status === 'requested') acts.push('<button class="btn" data-a="rentresp" data-v="1">Accept</button><button class="btn alt" data-a="rentresp" data-v="0">Decline</button>');
  if (!owner && r.status === 'accepted') acts.push(`<button class="btn" data-a="rentpay">🔒 Pay ${etb(r.price_total + r.deposit)} into escrow</button>`);
  if (phase) acts.push(`<h3 class="sub" style="padding:8px 0 4px">${phase === 'checkout' ? 'Hand-over photos' : 'Return photos'} (${mineDone}/4 from you)</h3><p class="ls">Both of you take 4 timestamped photos. The rental ${phase === 'checkout' ? 'starts' : 'can be closed'} when all 8 are in.</p><div class="dots">${SHOTS.map(([k, l]) => `<label class="chip ${photos.some(p => p.user_id === me && p.phase === phase && p.shot === k) ? 'on' : ''}"><input type="file" accept="image/*" capture="environment" hidden data-rp="${id}|${phase}|${k}">📸 ${l}</label>`).join('')}</div>`);
  if (owner && r.status === 'returned') acts.push(`<h3 class="sub" style="padding:8px 0 4px">Close the rental</h3><div class="fld"><input id="rclaim" type="number" inputmode="decimal" min="0" max="${r.deposit}" placeholder="Damage claim from the deposit (0 if none)"><input id="rcnote" maxlength="300" placeholder="Note for the renter" style="margin-top:6px"></div><button class="btn" data-a="rentfin">Close and release payment</button>`);
  if (['requested', 'accepted', 'paid'].indexOf(r.status) >= 0) acts.push('<button class="btn alt red" data-a="rentcancel">Cancel rental</button>');
  sheet(`<h2>${esc(r.title)}</h2><span class="pbadge">${esc(r.status)}</span><div class="specs"><div><span>Dates</span><b>${esc(fmtDate(r.start_date))} to ${esc(fmtDate(r.end_date))}</b></div><div><span>Rent</span><b>${etb(r.price_total)}</b></div><div><span>Deposit</span><b>${etb(r.deposit)}${r.deposit_claim > 0 ? ' (claim ' + etb(r.deposit_claim) + ')' : ''}</b></div></div>
    ${photos.length ? `<div class="mgrid">${photos.map(p => `<a href="${esc(p.url)}" target="_blank" rel="noopener" class="rpph"><img src="${esc(p.url)}" alt=""><small>${p.user_id === me ? 'You' : 'Other'} · ${esc(p.phase)} · ${esc(new Date(p.taken_at).toLocaleString([], { month: 'short', day: '2-digit', hour: 'numeric', minute: '2-digit' }))}</small></a>`).join('')}</div>` : ''}${acts.join('')}<button class="btn alt" data-a="msgu" data-id="${owner ? r.renter_id : r.owner_id}">Message</button>`);
}
document.addEventListener('change', async e => {
  const t = e.target; if (!t || !t.dataset || !t.dataset.rp || !t.files || !t.files[0]) return;
  const [rid, phase, shot] = t.dataset.rp.split('|'), f = t.files[0]; t.value = ''; toast('Uploading photo...');
  try { const up = await uploadMedia(f); const { error } = await sb.rpc('rental_photo', { p_rental: rid, p_phase: phase, p_shot: shot, p_url: up.url }); if (error) throw error; toast('Photo saved with the time'); } catch (x) { toast((x && x.message || 'Could not save the photo').replace(/^.*?:\s*/, '')); }
  openRentalSheet(rid);
});
/* group buying */
async function openGroupBuys() {
  setPage('Group buying', '<div class="empty" style="padding:40px">Loading...</div>');
  const { data } = await sb.from('group_buys').select('*').in('status', ['open', 'funded']).order('deadline', { ascending: true }).limit(40); const L = data || [], ids = L.map(x => x.id);
  const { data: mem } = ids.length ? await sb.from('group_buy_members').select('buy_id,user_id,qty').in('buy_id', ids) : { data: [] }; S.gbs = L; S.gbm = mem || [];
  await loadProfiles(L.map(x => x.creator_id)); const b = $('#spbody'); if (!b) return;
  b.innerHTML = `<div style="padding:12px 16px"><button class="btn" data-a="gbnew">➕ Start a group buy</button></div>` + (L.length ? L.map(g => { const q = S.gbm.filter(m => m.buy_id === g.id).reduce((a, m) => a + m.qty, 0), pc = Math.min(100, Math.round(100 * q / g.target_qty)); return `<button class="ordrow" data-a="gbopen" data-id="${g.id}"><span class="tx"><b>${esc(g.title)}</b><span class="ls" style="display:block">${etb(g.unit_price)} each · by ${esc(nameOf(g.creator_id))} · ends ${esc(fmtDate(g.deadline))}</span><span class="gbbar"><i style="width:${pc}%"></i></span><span class="ls" style="display:block">${q} of ${g.target_qty} joined</span></span><span class="pbadge">${g.status === 'funded' ? 'Target reached' : 'Open'}</span></button>`; }).join('') : '<div class="empty" style="padding:40px 24px">No group buys right now.<br>Start one to buy in bulk at a better price.</div>');
}
function openGroupBuy(id) {
  const g = (S.gbs || []).find(x => x.id === id); if (!g) return; const mem = (S.gbm || []).filter(m => m.buy_id === id), q = mem.reduce((a, m) => a + m.qty, 0), mine = mem.find(m => m.user_id === S.user.id), own = g.creator_id === S.user.id; S.curGb = g;
  sheet(`<h2>${esc(g.title)}</h2>${g.description ? `<p style="white-space:pre-wrap">${esc(g.description)}</p>` : ''}<div class="specs"><div><span>Price each</span><b>${etb(g.unit_price)}</b></div><div><span>Target</span><b>${g.target_qty} items</b></div><div><span>Joined</span><b>${q} items</b></div><div><span>Ends</span><b>${esc(fmtDate(g.deadline))}</b></div></div>
    ${own ? (g.status === 'funded' ? '<button class="btn" data-a="gbdone">Target reached: collect the money</button>' : '<div class="note">Waiting for the target. People pay into escrow when they join.</div>') + '<button class="btn alt red" data-a="gbcancel">Cancel and refund everyone</button>' : `<div class="fld"><label for="gbq">How many do you want?</label><input id="gbq" type="number" inputmode="numeric" min="1" value="${mine ? mine.qty : 1}"></div><button class="btn" data-a="gbjoin">${mine ? 'Update my quantity' : 'Join and pay into escrow'}</button>${mine ? '<button class="btn alt red" data-a="gbleave">Leave and get my money back</button>' : ''}`}<p class="ls">If the target is not reached by the end date, everyone is refunded automatically.</p>`);
}
/* courier documents and admin */
async function openVerify() {
  const { data: v } = await sb.from('courier_verifications').select('*').eq('user_id', S.user.id).maybeSingle();
  $('#over').innerHTML = `<div class="screen"><header><button class="ibtn flip" data-a="back" aria-label="Back">${I.back}</button><b class="ttl">Delivery</b></header><div class="setbody"><div class="seg" style="margin:12px 16px">${[['find', 'Find a courier'], ['jobs', 'Deliveries'], ['me', 'Be a courier'], ['ver', 'Verify ID']].map(([k, l]) => `<button class="${k === 'ver' ? 'on' : ''}" data-a="dtab" data-id="${k}">${l}</button>`).join('')}</div>
    <div style="padding:0 16px 24px"><div class="note">${v ? (v.status === 'approved' ? '✅ <b>Approved.</b> You can go online and receive jobs.' : v.status === 'pending' ? '⏳ <b>Waiting for review.</b> An admin checks your documents before you can go online.' : '❌ <b>Not approved.</b> ' + esc(v.note || '') + ' Send your documents again.') : 'Couriers must be approved before they can go online. Send a clear photo of your ID and, if you drive, your license.'}</div>
      <div class="fld"><label for="vid">ID type</label><select id="vid"><option value="fayda">Fayda national ID</option><option value="kebele_id">Kebele ID</option><option value="passport">Passport</option><option value="driver_license">Driver license</option></select></div>
      <div class="fld"><label class="up"><input type="file" id="vidf" accept="image/*" hidden><span>${I.plus}</span>Photo of your ID</label></div>
      <div class="fld"><label class="up"><input type="file" id="vlicf" accept="image/*" hidden><span>${I.plus}</span>Photo of your driver license (optional)</label></div>
      <div class="fld"><label>Vehicle</label><div class="lkrow"><input id="vveh" maxlength="40" placeholder="Motorbike, car, van..." value="${esc(v ? v.vehicle_type || '' : '')}"><input id="vplt" maxlength="20" placeholder="Plate number" value="${esc(v ? v.vehicle_plate || '' : '')}"></div></div>
      <button class="btn" id="vsend" data-a="versend">Send for review</button></div></div></div>`;
}
async function openAdmin() {
  setPage('Admin tools', '<div class="empty" style="padding:40px">Loading...</div>');
  const ok = await sb.rpc('am_i_admin'); if (ok.data !== true) { const b0 = $('#spbody'); if (b0) b0.innerHTML = '<div class="empty" style="padding:40px">Admins only.</div>'; return; }
  const [pc, so, ps] = await Promise.all([sb.rpc('pending_couriers'), sb.from('sos_alerts').select('id,user_id,lat,lng,note,created_at').order('created_at', { ascending: false }).limit(20), sb.rpc('platform_summary')]);
  const C = pc.data || [], A = so.data || [], R = ps.data || []; await loadProfiles(C.map(x => x.user_id).concat(A.map(x => x.user_id))); const b = $('#spbody'); if (!b) return; S.adminC = C;
  b.innerHTML = `<h3 class="sub">Courier approvals (${C.length})</h3>${C.length ? C.map(c => `<div class="item" style="flex-direction:column;align-items:stretch"><p><b>${esc(nameOf(c.user_id))}</b><small>${esc(c.id_type)} · ${esc(c.vehicle_type || '')} ${esc(c.vehicle_plate || '')} · ${esc(fmtDate(c.created_at))}</small></p><div class="dots"><a class="chip" href="${esc(c.id_photo_url)}" target="_blank" rel="noopener">View ID</a>${c.license_photo_url ? `<a class="chip" href="${esc(c.license_photo_url)}" target="_blank" rel="noopener">View license</a>` : ''}</div><div class="row2"><button class="btn sm2" data-a="crok" data-id="${c.user_id}">Approve</button><button class="btn alt sm2" data-a="crno" data-id="${c.user_id}">Reject</button></div></div>`).join('') : '<div class="ls" style="padding:0 16px">Nobody is waiting.</div>'}
    <h3 class="sub">SOS alerts</h3>${A.length ? A.map(a => `<div class="item"><p><b>${esc(nameOf(a.user_id))}</b><small>${esc(new Date(a.created_at).toLocaleString())}${a.note ? ' · ' + esc(a.note) : ''}</small></p>${a.lat != null ? `<a class="chip" href="${gmapsLink(a.lat, a.lng)}" target="_blank" rel="noopener">Open map</a>` : ''}</div>`).join('') : '<div class="ls" style="padding:0 16px">No alerts.</div>'}
    <h3 class="sub">Platform revenue</h3>${R.length ? R.map(r => `<div class="item"><p>${esc(r.kind.replace(/_/g, ' '))}<small>${r.entries} entries</small></p><b>${etb(r.total)}</b></div>`).join('') : '<div class="ls" style="padding:0 16px">No revenue yet.</div>'}`;
}
async function openEmergency() {
  setPage('Emergency contacts', '<div class="empty" style="padding:40px">Loading...</div>');
  const { data } = await sb.from('emergency_contacts').select('id,name,phone').order('created_at'); const L = data || []; S.emc = L; const b = $('#spbody'); if (!b) return;
  b.innerHTML = `<p class="ls" style="padding:12px 16px">When you press SOS during a delivery, you can send your live location to these people by SMS. Up to 5 contacts.</p>${L.map(c => `<div class="reqrow"><div class="tx" style="flex:1"><b>${esc(c.name)}</b><span class="ls" style="display:block">${esc(c.phone)}</span></div><button class="btn alt sm2" data-a="emdel" data-id="${c.id}">Remove</button></div>`).join('')}<div style="padding:12px 16px"><div class="lkrow"><input id="emn" maxlength="40" placeholder="Name"><input id="emp" type="tel" maxlength="25" placeholder="+2519..."></div><button class="btn" style="margin-top:8px" data-a="emadd">Add contact</button></div>`;
}
async function openTripPublic(token) {
  let L = null; try { L = await loadLeaflet(); } catch (e) {}
  const old = $('#tripv'); if (old) old.remove(); const el = document.createElement('div'); el.id = 'tripv'; el.className = 'mapov'; el.style.zIndex = 300; document.body.appendChild(el);
  el.innerHTML = `<div class="rc-top"><b>Live trip</b><button class="ibtn" data-a="tripclose" aria-label="Close">${I.x}</button></div><div id="tripinfo" class="note" style="margin:8px 12px;color:#111">Loading...</div><div id="mapbox" class="mapbox"></div>`;
  let map = null, mk = null;
  const tick = async () => {
    if (!$('#tripv')) return; const { data } = await sb.rpc('trip_by_token', { p_token: token }); const d = data || {}, info = $('#tripinfo'); if (!info) return;
    if (d.error) { info.textContent = d.error; return; }
    info.innerHTML = `<b>${esc(d.courier || 'Courier')}</b> is ${esc(String(d.status || '').replace('_', ' '))}${d.dest ? ' · going to ' + esc(d.dest) : ''}${d.eta_to ? '<br>' + esc(fmtWindow(d.eta_from, d.eta_to, false)) : ''}${d.updated_at ? '<br><small>Location updated ' + esc(ago(d.updated_at)) + ' ago</small>' : '<br><small>Waiting for the courier to share a location</small>'}`;
    if (L && d.lat != null) { if (!map) { map = L.map('mapbox').setView([d.lat, d.lng], 15); L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(map); mk = L.marker([d.lat, d.lng]).addTo(map); } else { mk.setLatLng([d.lat, d.lng]); map.setView([d.lat, d.lng]); } }
  };
  tick(); const iv = setInterval(() => { if (!$('#tripv')) clearInterval(iv); else tick(); }, 10000);
}
async function openDelivery() { if ((S.dtab || 'find') === 'ver') return openVerify(); return openDelivery0(); }

const CTAGS = ['On time', 'Careful with items', 'Polite', 'Good communication', 'Followed instructions', 'Clean vehicle'];
function paintCourierRate() {
  const n = S.cstars || 5;
  sheet(`<h2>Rate your courier</h2><div class="stars">${[1, 2, 3, 4, 5].map(i => `<button class="${i <= n ? 'on' : ''}" data-a="cstar" data-id="${i}" aria-label="${i} stars">★</button>`).join('')}</div><div class="dots" style="justify-content:center;margin:6px 0">${CTAGS.map(t => `<button class="chip ${(S.ctags || []).indexOf(t) >= 0 ? 'on' : ''}" data-a="ctag" data-id="${esc(t)}">${t}</button>`).join('')}</div><div class="fld"><label for="crv">Comment (optional)</label><textarea id="crv" maxlength="500">${esc(($('#crv') || {}).value || '')}</textarea></div><button class="btn" data-a="csubmit">Submit</button>`);
}

/* ---------- settings + theme ---------- */
function applyTheme() {
  const dark = S.mode === 'dark' || (S.mode === 'system' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
  const b = document.body, st = b.style;
  b.classList.toggle('dark', dark); b.classList.toggle('saver', S.saver);
  const A = { teal: ['#0e6b6b', '#ffffff'], saffron: ['#f0a800', '#241800'], violet: ['#6b46c9', '#ffffff'], rose: ['#d6336c', '#ffffff'] };
  if (A[S.accent]) { st.setProperty('--acc', A[S.accent][0]); st.setProperty('--acc-ink', A[S.accent][1]); st.setProperty('--soft', 'color-mix(in srgb, var(--acc) 24%, var(--paper))'); }
  else ['--acc', '--acc-ink', '--soft'].forEach(k => st.removeProperty(k));
  document.documentElement.lang = S.lang; document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
}
async function showUsage() {
  const el = $('#usage'); if (!el) return;
  try { const e = await navigator.storage.estimate(); el.textContent = (e.usage / 1048576).toFixed(1) + ' MB'; } catch (x) { el.textContent = '-'; }
}
async function clearCache() {
  let before = 0; try { before = (await navigator.storage.estimate()).usage || 0; } catch (e) {}
  try { if (window.caches) for (const k of await caches.keys()) await caches.delete(k); } catch (e) {}
  try { sessionStorage.clear(); } catch (e) {}
  S.loaded.clear(); S.q = ''; S.cat = 'All'; S.opt = 'all'; S.sig = {};
  let after = before; try { after = (await navigator.storage.estimate()).usage || 0; } catch (e) {}
  const freed = Math.max(0, before - after);
  toast(tr('cleared') + (freed > 51200 ? ' · ' + (freed / 1048576).toFixed(1) + ' MB freed' : ''));
  showUsage();
}
let setPageKey = null;
const sw2 = (on, a, v) => `<button class="switch ${on ? 'on' : ''}" role="switch" aria-checked="${on}" data-a="${a}"${v ? ` data-v="${v}"` : ''}><i></i></button>`;
const SET_SECTIONS = [
  { title: 'How you use KiHelp', rows: [['saved', '🔖', 'Saved', 'Posts you saved'], ['notifs', '🔔', 'Notifications', 'Alerts for messages, calls and more'], ['ssearch', '🔔', 'Saved searches', 'Alerts when new items match'], ['lists', '💝', 'Wish lists', 'Saved products in named lists'], ['drafts', '📝', 'Drafts and scheduled posts', 'Finish or publish later'], ['qr', '▦', 'My QR code', 'Let people scan your profile'], ['invite', '📨', 'Invite friends', 'Share KiHelp']] },
  { title: 'Subscription', rows: [['sub', '⭐', 'Subscriptions', 'Verified badge and premium (coming soon)']] },
  { title: 'Creator tools', rows: [['dash', '📈', 'Dashboard', 'Your numbers at a glance'], ['pro', '💼', 'Professional dashboard', 'Reach, audience and earnings'], ['lives', '🔴', 'My lives', 'Watch, share or delete saved lives'], ['wallet', '🪙', 'Wallet and gifts', 'Coins and creator earnings']] },
  { title: 'Who can see you', rows: [['privacy', '🔒', 'Privacy and search', 'Find me by email or phone'], ['defvis', '🌍', 'Default post audience', 'Who sees your new posts'], ['freq', '🔒', 'Follow requests', 'Approve who can follow you'], ['tags', '🏷️', 'Tag requests', 'Approve or remove photo tags'], ['collab', '🤝', 'Collaborations', 'Invites and shared posts'], ['blocked', '⛔', 'Blocked accounts', 'People you blocked']] },
  { title: 'How others can interact with you', rows: [['comments', '💬', 'Comments', 'Turn comments on or off for new posts'], ['react', '❤️', 'Reactions', 'Choose reactions allowed on new posts'], ['mentions', '@', 'Mentions', 'Who can mention you']] },
  { title: 'What you see', rows: [['lang', '🌐', 'App language', 'Language of menus and buttons'], ['tlang', '🈯', 'Translation', 'Language to translate posts into'], ['content', '👀', 'Content and data', 'Data saver and media'], ['currency', '💱', 'Display currency', 'Show prices in the currency you prefer']] },
  { title: 'Your app and media', rows: [['appearance', '🌗', 'Appearance', 'Light or dark, accent colour'], ['media', '🖼️', 'Media, storage and cache', 'Data saver, clear cache'], ['install', '📲', 'Install KiHelp', 'Add it to your home screen']] },
  { title: 'Family center', rows: [['family', '👪', 'Family center', 'Supervision tools (coming soon)']] },
  { title: 'Your orders and funds', rows: [['orders', '🧾', 'Orders', 'Track what you bought and sold'], ['rfq', '📨', 'Quotes (RFQ)', 'Ask suppliers for prices or answer requests'], ['deliver', '🚚', 'Delivery', 'Find a courier or work as one'], ['money', '💳', 'Money wallet', 'Balance, top up and escrow'], ['pro', '⭐', 'KiHelp Pro', 'Unlimited quotes and store analytics'], ['rentals', '🔑', 'Rentals', 'Rent items with a protected deposit'], ['groupbuy', '👥', 'Group buying', 'Buy in bulk with neighbours'], ['sosc', '🆘', 'Emergency contacts', 'People who get your SOS alerts'], ['admin', '🛡️', 'Admin tools', 'Courier approvals, SOS alerts, revenue'], ['funds', '💰', 'Funds and payouts', 'Wallet balance']] },
  { title: 'Help and support', rows: [['help', '❓', 'Help and support', 'Contact us or report a problem'], ['privacypol', '📄', 'Privacy Policy', ''], ['terms', '📜', 'Terms of Use', ''], ['rules', '🤝', 'Community rules', '']] },
  { title: 'Account', rows: [['accounts', '👤', 'Switch or add account', ''], ['logout', '↩️', 'Log out', ''], ['delete', '🗑️', 'Delete my account', 'Hidden for 30 days, then deleted']] }
];
function settingsListHTML() {
  const q = (S.setq || '').trim().toLowerCase();
  const secs = SET_SECTIONS.map(s => ({ title: s.title, rows: s.rows.filter(r => r[0] !== 'admin' || S.isAdmin).filter(r => !q || (r[2] + ' ' + r[3] + ' ' + s.title).toLowerCase().includes(q)) })).filter(s => s.rows.length);
  return secs.length ? secs.map(s => `<h3 class="sub setsec">${s.title}</h3>` + s.rows.map(r => `<button class="setrow" data-a="setgo" data-id="${r[0]}"><span class="si">${r[1]}</span><span class="tx"><b>${r[2]}</b>${r[3] ? `<small>${r[3]}</small>` : ''}</span><span class="chev">›</span></button>`).join('')).join('') : '<div class="empty" style="padding:40px 24px">No settings match.</div>';
}
function openSettingsHub() {
  setPageKey = null; const p = S.profile || {};
  $('#over').innerHTML = `<div class="screen"><header><button class="ibtn flip" data-a="back" aria-label="Back">${I.back}</button><b class="ttl">Settings and activity</b></header><div class="setbody" id="setbody">
    <div style="padding:12px 16px 4px"><input id="setq" type="search" placeholder="Search settings" value="${esc(S.setq || '')}"></div>
    <button class="setacct" data-a="setprof">${avOf(S.user.id, 52)}<span class="tx"><b>${esc(p.display_name || 'Member')}</b><span class="ls" style="display:block">${p.username ? '@' + esc(p.username) + ' · ' : ''}View profile</span></span><span class="chev">›</span></button>
    <div id="setlist">${settingsListHTML()}</div><div class="ls" style="padding:16px">KiHelp</div></div></div>`;
}
function setPage(title, body) {
  $('#over').innerHTML = `<div class="screen"><header><button class="ibtn flip" data-a="back" aria-label="Back">${I.back}</button><b class="ttl">${title}</b></header><div class="setbody" id="spbody">${body}</div></div>`;
}
const infoPage = (title, text) => setPage(title, `<div style="padding:20px 16px"><p>${text}</p></div>`);
function openSetPage(key) {
  setPageKey = key; const pc = S.pc || {}; const AC = { teal: '#0e6b6b', saffron: '#f0a800', violet: '#6b46c9', rose: '#d6336c' };
  if (key === 'notifs') { setPage('Notifications', '<div id="pushrow"><div class="srow"><div class="ls">Checking...</div></div></div>'); paintPushRow(); }
  else if (key === 'privacy') setPage('Privacy and search', `<div class="srow"><div><div class="lbl">Private account</div><div class="ls">Only approved followers see your posts, videos and stories. Your name, photo and bio stay public.</div></div>${sw2(S.profile && S.profile.is_locked, 'tgllock')}</div>
    <div class="srow col"><div class="lbl">Who can call you</div><select id="callfrom" aria-label="Who can call you">${[['everyone', 'Everyone'], ['friends', 'Friends only'], ['nobody', 'Nobody']].map(([k, l]) => `<option value="${k}" ${((S.profile && S.profile.call_from) || 'everyone') === k ? 'selected' : ''}>${l}</option>`).join('')}</select><div class="ls">Applies to voice and video calls. Group calls are always your choice to join.</div></div>
    <div class="srow"><div><div class="lbl">Find me by email</div><div class="ls">Only people who type your exact email can find you</div></div>${sw2(pc.allow_email_search, 'tglemail')}</div>
    <div class="srow col"><div class="lbl">Phone number</div><input id="phone" type="tel" inputmode="tel" placeholder="+251912345678" value="${esc(pc.phone || '')}" maxlength="20" autocomplete="tel"><div class="ls">Include your country code. Only you can see it.</div><button class="btn alt" data-a="savephone">Save phone</button></div>
    <div class="srow"><div><div class="lbl">Find me by phone</div><div class="ls">Only people who type your exact number can find you</div></div>${sw2(pc.allow_phone_search, 'tglphone')}</div>`);
  else if (key === 'defvis') setPage('Default post audience', `<div class="srow col"><div class="lbl">New posts are seen by</div><div class="seg c3">${[['public', 'Public'], ['friends', 'Friends'], ['private', 'Only me']].map(([k, l]) => `<button class="${(S.defVis || 'public') === k ? 'on' : ''}" data-a="defvis" data-id="${k}">${l}</button>`).join('')}</div><div class="ls">You can still change it for each post.</div></div>`);
  else if (key === 'comments') setPage('Comments', `<div class="srow"><div><div class="lbl">Allow comments on new posts</div><div class="ls">Turn this off to start new posts with comments closed. You can change any post later from its menu.</div></div>${sw2(S.defComments !== false, 'tgldefcm')}</div>`);
  else if (key === 'react') setPage('Reactions', `<div style="padding:12px 16px"><p class="ls" style="margin-bottom:8px">Reactions people may use on your new posts.</p><div class="rxpick">${RXLIST.map(e => `<button class="${!S.defRx || S.defRx.includes(e) ? 'on' : ''}" data-a="defrxsel" data-e="${e}">${e}</button>`).join('')}</div><div class="dots" style="margin-top:12px"><button class="chip" data-a="defrxall">All</button><button class="chip" data-a="defrxnone">None</button></div></div>`);
  else if (key === 'mentions') infoPage('Mentions', 'Anyone on KiHelp can mention you with @' + esc((S.profile && S.profile.username) || 'username') + '. If someone bothers you, block or report them from their profile.');
  else if (key === 'lang') setPage('App language', `<div class="srow col"><select id="lang" aria-label="Language">${Object.entries(LANGS).map(([k, v]) => `<option value="${k}" ${S.lang === k ? 'selected' : ''}>${v.name}</option>`).join('')}</select></div>`);
  else if (key === 'tlang') setPage('Translation', `<div class="srow col"><div class="lbl">Translate posts and messages into</div><select id="tlang" aria-label="Translation language"><option value="">Ask me each time</option>${TLANGS.map(([c, n]) => `<option value="${c}" ${S.tlang === c ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select><div class="ls">Tap Translate under any post, comment or message.</div></div>`);
  else if (key === 'content') setPage('Content and data', `<div class="srow"><div><div class="lbl">${tr('saver')}</div><div class="ls">${tr('saverDesc')}</div></div>${sw2(S.saver, 'togglesaver')}</div>`);
  else if (key === 'appearance') setPage('Appearance', `<div class="srow col"><div class="lbl">${tr('mode')}</div><div class="seg">${['light', 'dark'].map(m => `<button class="${S.mode === m ? 'on' : ''}" data-a="mode" data-id="${m}">${tr(m)}</button>`).join('')}</div></div>
    <div class="srow col"><div class="lbl">${tr('accent')}</div><div class="dots"><button class="chip ${S.accent === 'auto' ? 'on' : ''}" data-a="accent" data-id="auto">${tr('auto')}</button>${Object.entries(AC).map(([k, c]) => `<button class="dotb ${S.accent === k ? 'on' : ''}" style="background:${c}" data-a="accent" data-id="${k}" aria-label="${k}"></button>`).join('')}</div></div>`);
  else if (key === 'media') { setPage('Media, storage and cache', `<div class="srow"><div><div class="lbl">${tr('saver')}</div><div class="ls">${tr('saverDesc')}</div></div>${sw2(S.saver, 'togglesaver')}</div>
    <div class="srow"><div><div class="lbl">${tr('storage')}</div><div class="ls" id="usage">...</div></div><button class="btn sm" data-a="clearcache">${tr('clear')}</button></div>`); showUsage(); }
  else if (key === 'currency') setPage('Display currency', `<div class="srow col"><div class="lbl">Show prices also in</div><select id="dcur" aria-label="Display currency"><option value="">Only the seller's currency</option>${DCURS.map(c => `<option value="${c}" ${S.dcur === c ? 'selected' : ''}>${c}</option>`).join('')}</select><div class="ls">Converted prices are estimates from daily exchange rates (source: exchangerate-api.com). The agreed price of an order stays in the seller's currency.${S.fx ? '' : ' Rates are loading.'}</div></div>`);
  else if (key === 'sub') infoPage('Subscriptions', 'KiHelp Verified and creator subscriptions are coming once payments are connected.');
  else if (key === 'family') infoPage('Family center', 'Tools for parents and guardians to supervise teen accounts are coming soon.');
  else if (key === 'orders') infoPage('Orders', 'Your purchases and sales will appear here once checkout and delivery are connected.');
  else if (key === 'help') setPage('Help and support', `<div class="srow"><a class="lbl" href="mailto:${esc(CONTACT_EMAIL)}" style="flex:1">Contact us</a></div><div class="srow"><a class="lbl" href="mailto:${esc(CONTACT_EMAIL)}?subject=Problem%20with%20KiHelp" style="flex:1">Report a problem</a></div><div class="srow"><button class="lbl" data-a="setgo" data-id="privacypol" style="flex:1">Privacy Policy</button></div><div class="srow"><button class="lbl" data-a="setgo" data-id="terms" style="flex:1">Terms of Use</button></div><div class="srow"><button class="lbl" data-a="setgo" data-id="rules" style="flex:1">Community rules</button></div>`);
}
function openSettings() { if (setPageKey) openSetPage(setPageKey); else openSettingsHub(); }
async function openDashboard(pro) {
  setPage(pro ? 'Professional dashboard' : 'Dashboard', '<div class="empty" style="padding:40px">Loading...</div>');
  try {
    const me = S.user.id, cnt = q => q.then(r => r.count || 0);
    const pr = (await sb.from('posts').select('id,content,created_at').eq('user_id', me).order('created_at', { ascending: false }).limit(200)).data || [], pids = pr.map(x => x.id);
    const [fol, fing, rx, cm, vv, lv, gw] = await Promise.all([
      cnt(sb.from('follows').select('follower_id', { count: 'exact', head: true }).eq('following_id', me)),
      cnt(sb.from('follows').select('follower_id', { count: 'exact', head: true }).eq('follower_id', me)),
      pids.length ? sb.from('post_likes').select('post_id').in('post_id', pids).limit(5000) : Promise.resolve({ data: [] }),
      pids.length ? cnt(sb.from('comments').select('id', { count: 'exact', head: true }).in('post_id', pids)) : Promise.resolve(0),
      sb.from('videos').select('views').eq('user_id', me).limit(500),
      sb.from('live_streams').select('peak_viewers').eq('host_id', me).limit(200),
      loadGiftData().then(() => S.wallet).catch(() => null)
    ]);
    const rxs = rx.data || [], views = (vv.data || []).reduce((a, x) => a + (Number(x.views) || 0), 0), peak = (lv.data || []).reduce((a, x) => Math.max(a, x.peak_viewers || 0), 0);
    const card = (n, l) => `<div class="dcard"><b>${coinFmt(n)}</b><small>${l}</small></div>`;
    let extra = '';
    if (pro) {
      const by = {}; rxs.forEach(x => { by[x.post_id] = (by[x.post_id] || 0) + 1; });
      const top = pr.map(x => ({ x, n: by[x.id] || 0 })).sort((a, b) => b.n - a.n).slice(0, 5).filter(t => t.n > 0);
      const tv = (await sb.from('videos').select('id,caption,views').eq('user_id', me).order('views', { ascending: false }).limit(5)).data || [];
      const fl = (await sb.from('follows').select('follower_id').eq('following_id', me).limit(300)).data || [];
      await loadProfiles(fl.map(x => x.follower_id)); const cc = {}; fl.forEach(x => { const c = (S.pf[x.follower_id] || {}).country; if (c) cc[c] = (cc[c] || 0) + 1; });
      const tc = Object.entries(cc).sort((a, b) => b[1] - a[1]).slice(0, 5);
      extra = `<h3 class="sub">Top posts</h3>${top.length ? top.map(t => `<div class="item"><p>${esc((t.x.content || 'Photo or video post').slice(0, 70))}<small>${t.n} reactions</small></p></div>`).join('') : '<div class="empty" style="padding:16px">No reactions yet.</div>'}
        <h3 class="sub">Top videos</h3>${tv.length ? tv.map(v => `<div class="item"><p>${esc((v.caption || 'Video').slice(0, 70))}<small>${Number(v.views) || 0} views</small></p></div>`).join('') : '<div class="empty" style="padding:16px">No videos yet.</div>'}
        <h3 class="sub">Where your followers are</h3>${tc.length ? tc.map(([c, n]) => `<div class="item"><p>${esc(c)}<small>${n} follower${n === 1 ? '' : 's'}</small></p></div>`).join('') : '<div class="empty" style="padding:16px">Followers have not shared a country yet.</div>'}
        <h3 class="sub">Earnings</h3><div class="dgrid">${card(gw ? gw.earnings : 0, 'Creator earnings')}${card(gw ? gw.coins : 0, 'Coins in wallet')}</div><p class="ls" style="padding:0 16px 16px">Test mode: earnings have no cash value yet.</p>`;
    }
    const b = $('#spbody'); if (!b) return;
    b.innerHTML = `<div class="dgrid">${card(fol, 'Followers')}${card(fing, 'Following')}${card(pr.length, 'Posts')}${card(rxs.length, 'Reactions received')}${card(cm, 'Comments received')}${card(views, 'Video views')}${card(peak, 'Best live audience')}${card((S.videos || []).length ? S.myVideos.length : S.myVideos.length, 'Videos posted')}</div>${extra}`;
  } catch (e) { const b = $('#spbody'); if (b) b.innerHTML = '<div class="empty" style="padding:40px">Could not load your numbers.</div>'; }
}

/* ---------- actions ---------- */
const busy = (sel, on, label) => { const b = $(sel); if (b) { b.disabled = on; if (label) b.textContent = label; } };
const ACT = {
  tab: id => { if (id !== 'video') S.pv = null; S.tab = id; render(); refresh(); },
  retry: () => { S.ready[S.tab] = 0; render(true); refresh(); },
  amode: id => { S.authMode = id; showAuth(); },
  settings: () => openSettingsHub(),
  setprof: () => { setPageKey = null; S.ovStack.length = 0; $('#over').innerHTML = ''; S.tab = 'me'; render(); refresh(); },
  setgo: id => {
    const m = { saved: () => openSaved(), wallet: () => openWallet(), funds: () => openWallet(), lives: () => openMyLives(), blocked: () => openBlocked(), dash: () => openDashboard(false), pro: () => openDashboard(true), privacypol: () => openLegal('privacy'), terms: () => openLegal('terms'), rules: () => openLegal('rules'), accounts: () => ACT.accounts(), logout: () => ACT.logout(), delete: () => ACT.delacct(), install: () => ACT.install(), invite: () => ACT.invite(), freq: () => openFollowReqs(), tags: () => openTagReqs(), collab: () => openCollabs(), ssearch: () => openSavedSearches(), money: () => openMoney(), pro: () => openPro(), rentals: () => openRentals(), groupbuy: () => openGroupBuys(), sosc: () => openEmergency(), admin: () => openAdmin(), lists: () => openLists(), drafts: () => openDrafts(), qr: () => ACT.qr('me'), deliver: () => { S.dtab = 'find'; openDelivery(); }, orders: () => { S.otab = 'buy'; openOrders(); }, rfq: () => { S.rtab = 'mine'; openRfqHub(); } };
    if (m[id]) m[id](); else openSetPage(id);
  },
  defvis: id => { S.defVis = id; saveSettings(); openSettings(); },
  tgldefcm: () => { S.defComments = S.defComments === false; saveSettings(); openSettings(); },
  defrxsel: (id, el) => { const e = el.dataset.e, cur = new Set(S.defRx || RXLIST); cur.has(e) ? cur.delete(e) : cur.add(e); S.defRx = cur.size === RXLIST.length ? null : [...cur]; saveSettings(); openSettings(); },
  defrxall: () => { S.defRx = null; saveSettings(); openSettings(); },
  defrxnone: () => { S.defRx = []; saveSettings(); openSettings(); },
  mode: id => { S.mode = id; saveSettings(); applyTheme(); openSettings(); },
  accent: id => { S.accent = id; saveSettings(); applyTheme(); openSettings(); },
  togglesaver: () => { S.saver = !S.saver; S.loaded.clear(); saveSettings(); applyTheme(); openSettings(); },
  clearcache: () => clearCache(),
  logout: async () => {
    if (!S.noConfirmLogout && !confirm('Log out of this account?')) return; S.noConfirmLogout = false;
    try { await removeDevicePush(); } catch (e) {}
    const id = S.user.id; S.switching = true;
    try { await sb.auth.signOut({ scope: 'local' }); } catch (e) {}
    S.switching = false; putAccounts(getAccounts().filter(x => x.id !== id));
    const next = getAccounts()[0];
    if (next) { clearUserState(); closeSheet(); $('#over').innerHTML = ''; switchAccount(next.id); } else resetSession();
  },
  load: id => { S.loaded.add(id); repaint(); },
  vclose: () => closeViewer(),
  vdl: () => { const v = S.viewer; if (v && v.dl) downloadMedia(v.items[v.idx]); },
  vdl2_old: id => { const v = S.videos.find(x => x.id === id); if (v && v.dl) downloadMedia({ type: 'video', url: v.url }); },
  vopen: (id, el) => { const p = findPost(id); if (p) openViewer(p.media, +el.dataset.i || 0, p.dl); },
  umention: async u => {
    const { data } = await sb.from('profiles').select('id').eq('username', u).maybeSingle();
    if (data) openUser(data.id); else toast('Person not found');
  },
  mpick: u => {
    const el = S.mEl; if (!el) return;
    const v = el.value, pos = S.mPos || v.length;
    const before = v.slice(0, pos).replace(/@[a-z0-9_]{2,20}$/i, '@' + u + ' ');
    el.value = before + v.slice(pos); el.focus(); try { el.setSelectionRange(before.length, before.length); } catch (e) {}
    hideMbar();
  },
  rmth: id => { const d = S.drafts.splice(+id, 1)[0]; if (d) URL.revokeObjectURL(d.prev); renderThumbs(); },
  tgldl: () => { S.allowDl = !S.allowDl; const b = $('#dlsw'); if (b) { b.classList.toggle('on', S.allowDl); b.setAttribute('aria-checked', String(S.allowDl)); } },
  shsend: async (id, el) => {
    const sh = S.share; if (!sh) return; el.disabled = true;
    try {
      if (sh.kind === 'msg') await forwardMsg(sh.id, id);
      else { const { error } = await sb.from('messages').insert({ sender_id: S.user.id, receiver_id: id, body: `kihelp://${sh.kind}/${sh.id}` }); if (error) throw error; }
      el.textContent = 'Sent'; el.classList.add('alt');
    } catch (e) { el.disabled = false; toast('Could not send'); }
  },
  shext: () => {
    const sh = S.share; if (!sh) return;
    const url = publicBase() + ({ video: '#v=', group: '#g=' }[sh.kind] || '#p=') + sh.id;
    if (navigator.share) navigator.share({ title: 'KiHelp', text: 'Take a look on KiHelp', url }).catch(() => {});
    else { try { navigator.clipboard.writeText(url); } catch (e) {} toast('Link copied'); }
  },
  openshared: (id, el) => { const k = el.dataset.k; if (k === 'video') ACT.watch(id); else if (k === 'group') openGroup(id); else openPost(id); },
  openpost: id => openPost(id),
  pdl: async id => {
    const p = findPost(id); if (!p) return;
    const v = !p.adl;
    const { error } = await sb.from('posts').update({ allow_download: v }).eq('id', p.id).eq('user_id', S.user.id);
    if (error) return toast('Could not update');
    p.adl = v; p.dl = true; closeSheet(); toast(v ? 'People can now save this' : 'Saving turned off');
  },
  search: () => openSearch(),
  moneyhub: () => openMoney(),
  rentalhub: () => openRentals(),
  gbhub: () => openGroupBuys(),
  tripclose: () => { const e = $('#tripv'); if (e) e.remove(); },
  topup: async id => {
    const amt = +id; if (S.chapa) {
      try { const { data: { session } } = await sb.auth.getSession(); const r = await fetch(SUPA_URL + '/functions/v1/chapa', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + (session ? session.access_token : ''), apikey: SUPA_KEY }, body: JSON.stringify({ action: 'init', amount: amt, return_url: publicBase() }) }); const j = await r.json(); if (!r.ok) throw new Error(j.error || 'Payment failed'); localStorage.setItem('kihelp.tx', j.tx_ref); location.href = j.checkout_url; } catch (e) { toast(String(e.message || 'Could not start the payment')); }
      return;
    }
    const { error } = await sb.rpc('money_topup_test', { p_amount: amt }); if (error) return toast((error.message || 'Could not add').replace(/^.*?:\s*/, '')); toast('Test money added'); openMoney();
  },
  paywallet: async () => {
    const o = (S.orders || []).find(x => x.id === S.curOrder); if (!o) return; const fee = o.total >= 3000 ? Math.round(o.total * 0.025 * 100) / 100 : 0; const { data } = await sb.rpc('my_money');
    sheet(`<h2>Pay from wallet</h2><div class="specs"><div><span>Item</span><b>${etb(o.total)}</b></div>${fee ? `<div><span>SafePay fee (2.5%)</span><b>${etb(fee)}</b></div>` : ''}<div><span>Total</span><b>${etb(o.total + fee)}</b></div><div><span>Your balance</span><b>${etb(data)}</b></div></div><p class="ls">The money is held safely. The seller gets it when you confirm you received the item. If the order is canceled you get everything back.</p><button class="btn" data-a="paygo">Pay ${etb(o.total + fee)}</button><button class="btn alt" data-a="moneyhub">Add money first</button>`);
  },
  paygo: async () => { const { error } = await sb.rpc('pay_order', { p_order: S.curOrder, p_protect: true }); if (error) return toast((error.message || 'Could not pay').replace(/^.*?:\s*/, '')); closeSheet(); toast('Paid. Your money is held in escrow.'); S.otab = 'buy'; openOrders(); },
  dpay: id => { if (S.dreq) { S.dreq.pay = id; paintDelReq(); } },
  boost: id => sheet(`<h2>Promote this listing</h2><p class="ls" style="margin-bottom:8px">Your item appears first in Market with a "Sponsored" label. Paid from your wallet.</p>${[[3, 50], [7, 100], [14, 180]].map(([d, p]) => `<button class="optrow" data-a="boostgo" data-id="${id}" data-d="${d}">${d} days <span class="ls">${p} ETB</span></button>`).join('')}`),
  boostgo: async (id, el) => { const { error } = await sb.rpc('boost_product', { p_product: +id, p_days: +el.dataset.d }); if (error) return toast((error.message || 'Could not promote').replace(/^.*?:\s*/, '')); closeSheet(); try { await loadProducts(); } catch (e) {} render(true); toast('Your listing is promoted'); },
  buypro: async id => { const { error } = await sb.rpc('buy_pro', { p_months: +id }); if (error) return toast((error.message || 'Could not buy').replace(/^.*?:\s*/, '')); toast('Welcome to KiHelp Pro'); openPro(); },
  rtab2: id => { S.rtab2 = id; openRentals(); },
  rentreq: id => { const l = S.products.find(x => x.id == id); if (!l) return; S.rentProd = l; const t = new Date(Date.now() + 864e5).toISOString().slice(0, 10); sheet(`<h2>Request to rent</h2><p><b>${esc(l.title)}</b></p><div class="lkrow"><div class="fld"><label for="rfrom">From</label><input id="rfrom" type="date" value="${t}" min="${t}"></div><div class="fld"><label for="rto">To</label><input id="rto" type="date" value="${t}" min="${t}"></div></div><p class="ls">${etb(l.rentDay)} per day. Refundable deposit ${etb(l.deposit)}.</p><button class="btn" data-a="rentgo">Send request</button>`); },
  rentgo: async () => { const l = S.rentProd, a = ($('#rfrom') || {}).value, b = ($('#rto') || {}).value; if (!l || !a || !b) return; const { error } = await sb.rpc('request_rental', { p_product: l.id, p_start: a, p_end: b }); if (error) return toast((error.message || 'Could not send').replace(/^.*?:\s*/, '')); closeSheet(); toast('Request sent to the owner'); openRentals(); },
  rentopen: id => openRentalSheet(id),
  rentresp: async (id, el) => { const r = S.curRental; if (!r) return; const { error } = await sb.rpc('respond_rental', { p_rental: r.id, p_accept: el.dataset.v === '1' }); if (error) return toast('Could not update'); closeSheet(); openRentals(); },
  rentpay: async () => { const r = S.curRental; if (!r) return; const { error } = await sb.rpc('pay_rental', { p_rental: r.id }); if (error) return toast((error.message || 'Could not pay').replace(/^.*?:\s*/, '')); toast('Paid into escrow'); openRentalSheet(r.id); },
  rentfin: async () => { const r = S.curRental; if (!r) return; const { error } = await sb.rpc('finish_rental', { p_rental: r.id, p_claim: parseFloat(($('#rclaim') || {}).value) || 0, p_note: ($('#rcnote') || {}).value || '' }); if (error) return toast((error.message || 'Could not close').replace(/^.*?:\s*/, '')); closeSheet(); toast('Rental closed. Payments released.'); openRentals(); },
  rentcancel: async () => { const r = S.curRental; if (!r || !confirm('Cancel this rental?')) return; const { error } = await sb.rpc('cancel_rental', { p_rental: r.id }); if (error) return toast('Could not cancel'); closeSheet(); openRentals(); },
  gbnew: () => sheet('<h2>Start a group buy</h2><div class="fld"><label for="gbt">What are you buying?</label><input id="gbt" maxlength="100" placeholder="e.g. 50 kg sack of teff"></div><div class="fld"><label for="gbd">Details</label><textarea id="gbd" maxlength="1000" placeholder="Supplier, pickup place, quality"></textarea></div><div class="lkrow"><div class="fld"><label for="gbu">Price each (ETB)</label><input id="gbu" type="number" inputmode="decimal" min="1"></div><div class="fld"><label for="gbn">Target items</label><input id="gbn" type="number" inputmode="numeric" min="2"></div></div><div class="fld"><label for="gbdays">Days to join</label><input id="gbdays" type="number" inputmode="numeric" min="1" max="60" value="7"></div><button class="btn" data-a="gbmake">Start</button>'),
  gbmake: async () => { const { error } = await sb.rpc('create_group_buy', { p_title: ($('#gbt') || {}).value || '', p_desc: ($('#gbd') || {}).value || '', p_unit: parseFloat(($('#gbu') || {}).value), p_target: parseInt(($('#gbn') || {}).value, 10), p_days: parseInt(($('#gbdays') || {}).value, 10) }); if (error) return toast('Check the title, price and target'); closeSheet(); toast('Group buy started'); openGroupBuys(); },
  gbopen: id => openGroupBuy(id),
  gbjoin: async () => { const g = S.curGb; if (!g) return; const { error } = await sb.rpc('join_group_buy', { p_buy: g.id, p_qty: parseInt(($('#gbq') || {}).value, 10) || 1 }); if (error) return toast((error.message || 'Could not join').replace(/^.*?:\s*/, '')); closeSheet(); toast('You joined. Your payment is held safely.'); openGroupBuys(); },
  gbleave: async () => { const g = S.curGb; if (!g) return; const { error } = await sb.rpc('leave_group_buy', { p_buy: g.id }); if (error) return toast('Could not leave'); closeSheet(); toast('Refunded to your wallet'); openGroupBuys(); },
  gbdone: async () => { const g = S.curGb; if (!g) return; const { error } = await sb.rpc('complete_group_buy', { p_buy: g.id }); if (error) return toast((error.message || 'Could not complete').replace(/^.*?:\s*/, '')); closeSheet(); toast('Done. Payment sent to your wallet.'); openGroupBuys(); },
  gbcancel: async () => { const g = S.curGb; if (!g || !confirm('Cancel and refund everyone?')) return; await sb.rpc('cancel_group_buy', { p_buy: g.id }); closeSheet(); openGroupBuys(); },
  versend: async () => {
    const idf = $('#vidf') && $('#vidf').files[0]; if (!idf) return toast('Add a photo of your ID'); busy('#vsend', true, 'Uploading...');
    try { const a = await uploadMedia(idf), lf = $('#vlicf') && $('#vlicf').files[0], b = lf ? await uploadMedia(lf) : null; const { error } = await sb.rpc('submit_courier_verification', { p_id_type: $('#vid').value, p_id_photo: a.url, p_license: b ? b.url : '', p_vehicle: $('#vveh').value, p_plate: $('#vplt').value }); if (error) throw error; toast('Sent. An admin will review it.'); openVerify(); } catch (e) { busy('#vsend', false, 'Send for review'); toast('Could not send the documents'); }
  },
  crok: async id => { const { error } = await sb.rpc('review_courier', { p_user: id, p_approve: true, p_note: '' }); if (error) return toast('Could not approve'); toast('Courier approved'); openAdmin(); },
  crno: async id => { const n = prompt('Why is it not approved?') || ''; const { error } = await sb.rpc('review_courier', { p_user: id, p_approve: false, p_note: n }); if (error) return toast('Could not update'); openAdmin(); },
  tripshare: async id => {
    const { data, error } = await sb.rpc('create_trip_share', { p_job: id }); if (error) return toast('Could not create the link'); const url = publicBase() + '#t=' + data;
    try { if (navigator.share) { await navigator.share({ title: 'Follow my delivery', text: 'Follow my delivery live:', url }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(url); toast('Trip link copied. Send it to family or friends.'); } catch (e) { prompt('Copy this trip link', url); }
  },
  locshare: id => {
    if (S.locJob === id) { navigator.geolocation.clearWatch(S.locWatch); S.locJob = null; toast('Stopped sharing your location'); return openJob(id); }
    if (!navigator.geolocation) return toast('Location is not available'); S.locJob = id; let last = 0;
    S.locWatch = navigator.geolocation.watchPosition(p => { if (Date.now() - last < 15000) return; last = Date.now(); sb.rpc('update_courier_location', { p_job: id, p_lat: p.coords.latitude, p_lng: p.coords.longitude }).then(() => {}, () => {}); }, () => toast('Location permission was not given'), { enableHighAccuracy: true, maximumAge: 10000 });
    toast('Sharing your live location with the customer'); openJob(id);
  },
  sos: id => { S.sosJob = id; sheet(`<h2>🆘 Emergency</h2><p class="ls" style="margin-bottom:8px">If you are in danger, call now.</p><div class="dots"><a class="btn" style="background:#e5484d" href="tel:991">Police 991</a><a class="btn" style="background:#e5484d" href="tel:907">Ambulance 907</a><a class="btn" style="background:#e5484d" href="tel:939">Fire 939</a></div><button class="btn alt" style="margin-top:10px" data-a="sosgo">Send an SOS alert with my location</button><button class="btn alt" data-a="sosms">Text my emergency contacts</button>`); },
  sosgo: () => { const send = (lat, lng) => sb.rpc('send_sos', { p_job: S.sosJob || null, p_lat: lat, p_lng: lng, p_note: '' }).then(r => { closeSheet(); toast(r.error ? 'Could not send the alert' : 'SOS sent to KiHelp and the other person'); }); if (!navigator.geolocation) return send(null, null); navigator.geolocation.getCurrentPosition(p => send(p.coords.latitude, p.coords.longitude), () => send(null, null), { timeout: 8000 }); },
  sosms: async () => { const { data } = await sb.from('emergency_contacts').select('name,phone'); const L = data || []; if (!L.length) { closeSheet(); toast('Add emergency contacts in Settings first'); return; } const go = (lat, lng) => { const body = encodeURIComponent('I need help. ' + (lat != null ? gmapsLink(lat, lng) : 'My location is unavailable.')); location.href = 'sms:' + L.map(c => c.phone).join(',') + '?body=' + body; }; if (!navigator.geolocation) return go(null, null); navigator.geolocation.getCurrentPosition(p => go(p.coords.latitude, p.coords.longitude), () => go(null, null), { timeout: 8000 }); },
  emadd: async () => { const n = ($('#emn') || {}).value.trim(), p = ($('#emp') || {}).value.trim(); if (!n || p.length < 6) return toast('Add a name and phone number'); const { error } = await sb.from('emergency_contacts').insert({ user_id: S.user.id, name: n, phone: p }); if (error) return toast('You can add up to 5 contacts'); openEmergency(); },
  emdel: async id => { await sb.from('emergency_contacts').delete().eq('id', +id); openEmergency(); },
  ratecourier: id => { S.rateJob = id; S.cstars = 5; S.ctags = []; paintCourierRate(); },
  cstar: id => { S.cstars = +id; paintCourierRate(); },
  ctag: id => { S.ctags = S.ctags || []; const i = S.ctags.indexOf(id); if (i >= 0) S.ctags.splice(i, 1); else if (S.ctags.length < 5) S.ctags.push(id); paintCourierRate(); },
  csubmit: async () => { const { error } = await sb.rpc('submit_courier_review', { p_job: S.rateJob, p_rating: S.cstars || 5, p_body: ($('#crv') || {}).value || '', p_tags: S.ctags || [] }); if (error) return toast((error.message || 'Could not save').replace(/^.*?:\s*/, '')); closeSheet(); toast('Thanks for rating your courier'); },
  pvmute: (id, el) => { S.feedMuted = !S.feedMuted; document.querySelectorAll('.pvid video').forEach(v => { v.muted = S.feedMuted; }); document.querySelectorAll('.pvmute').forEach(b => { b.textContent = S.feedMuted ? '🔇' : '🔊'; }); },
  livefeed: () => openLiveFeed(),
  lfclose: () => closeLiveFeed(),
  lvtop: () => { const L = S.live; if (!L) return; L.chatTop = !L.chatTop; liveTools(); paintLiveMsgs(); },
  lvauto: () => { const L = S.live; if (!L) return; L.autoTr = !L.autoTr; if (L.autoTr) L.msgs.forEach(m => { if (m.uid !== S.user.id && !looksEnglish(m.t)) autoTranslateLive(m); }); liveTools(); paintLiveMsgs(); toast(L.autoTr ? 'Chat is translated for you' : 'Auto-translate off'); },
  lvtr: async id => { const L = S.live, m = L && L.msgs.find(x => String(x.id) === String(id)); if (m) autoTranslateLive(m); },
  lvask: () => sheet('<h2>Ask the host</h2><div class="fld"><textarea id="lvq" maxlength="200" placeholder="Type your question"></textarea></div><button class="btn" data-a="lvasksend">Send question</button>'),
  lvasksend: async () => { const L = S.live, t = (($('#lvq') || {}).value || '').trim(); if (!L || !t) return; const { error } = await sb.from('live_messages').insert({ stream_id: L.id, user_id: S.user.id, body: t, kind: 'question' }); closeSheet(); toast(error ? 'Question not sent' : 'Question sent to the host'); },
  lvsuper: () => sheet(`<h2>Super Chat</h2><p class="ls" style="margin-bottom:8px">Your message is highlighted for the host. The host gets 90%. Paid from your wallet (test money for now).</p><div class="dots">${[20, 50, 100, 200, 500].map(a => `<button class="chip ${S.scAmt === a ? 'on' : ''}" data-a="lvscamt" data-id="${a}">${a} ETB</button>`).join('')}</div><div class="fld" style="margin-top:8px"><input id="lvst" maxlength="200" placeholder="Your message"></div><button class="btn" data-a="lvscgo">Send Super Chat</button>`),
  lvscamt: id => { S.scAmt = +id; document.querySelectorAll('[data-a="lvscamt"]').forEach(b => b.classList.toggle('on', +b.dataset.id === S.scAmt)); },
  lvscgo: async () => { const L = S.live; if (!L) return; const { error } = await sb.rpc('send_super_chat', { p_stream: L.id, p_text: ($('#lvst') || {}).value || '', p_amount: S.scAmt || 20 }); if (error) return toast((error.message || 'Could not send').replace(/^.*?:\s*/, '')); closeSheet(); toast('Super Chat sent'); },
  lvvote: async id => { const L = S.live; if (!L || !L.poll) return; const { error } = await sb.rpc('vote_live_poll', { p_poll: L.poll.id, p_idx: +id }); if (error) return toast('Could not vote'); liveTick(); },
  lvpollend: async () => { const L = S.live; if (!L || !L.poll) return; await sb.rpc('close_live_poll', { p_poll: L.poll.id }); L.poll = null; paintLiveX(); },
  lvhost: async () => {
    const L = S.live; if (!L) return; const { data } = await sb.from('live_messages').select('id,user_id,body').eq('stream_id', L.id).eq('kind', 'question').order('created_at', { ascending: false }).limit(10); const qs = data || []; await loadProfiles(qs.map(q => q.user_id));
    sheet(`<h2>Live tools</h2><h3 class="sub" style="padding:0 0 4px">Who can chat</h3><div class="dots"><button class="chip ${L.mode === 'open' || !L.mode ? 'on' : ''}" data-a="lvmode" data-id="open">Everyone</button><button class="chip ${L.mode === 'followers' ? 'on' : ''}" data-a="lvmode" data-id="followers">Followers only</button><button class="chip ${L.mode === 'slow' ? 'on' : ''}" data-a="lvmode" data-id="slow">Slow mode (10 s)</button></div>
      <h3 class="sub" style="padding:12px 0 4px">Pinned message</h3><div class="fld"><input id="lvpin" maxlength="300" placeholder="Pin a message for everyone" value="${esc(L.pinTxt || '')}"></div><button class="btn alt" data-a="lvpinsave">Save pinned message</button>
      <h3 class="sub" style="padding:12px 0 4px">Start a poll</h3><div class="fld"><input id="lvpq" maxlength="140" placeholder="Question"></div><div class="lkrow"><input id="lvp1" maxlength="40" placeholder="Option 1"><input id="lvp2" maxlength="40" placeholder="Option 2"></div><div class="lkrow" style="margin-top:6px"><input id="lvp3" maxlength="40" placeholder="Option 3 (optional)"><input id="lvp4" maxlength="40" placeholder="Option 4 (optional)"></div><button class="btn alt" style="margin-top:8px" data-a="lvpollgo">Start poll</button>
      <h3 class="sub" style="padding:12px 0 4px">Questions from viewers</h3>${qs.length ? qs.map(q => `<button class="optrow" data-a="lvpinq" data-id="${q.id}"><span>${esc(nameOf(q.user_id))}: ${esc(q.body)}</span><span class="ls">Pin</span></button>`).join('') : '<div class="ls">No questions yet.</div>'}`);
    S.lvQs = qs;
  },
  lvmode: async id => { const { error } = await sb.rpc('set_live_chat_mode', { p_mode: id, p_slow: 10 }); if (error) return toast('Could not change'); if (S.live) S.live.mode = id; closeSheet(); toast(id === 'open' ? 'Everyone can chat' : id === 'followers' ? 'Only followers can chat' : 'Slow mode on'); },
  lvpinsave: async () => { await sb.rpc('pin_live_text', { p_text: ($('#lvpin') || {}).value || '' }); closeSheet(); liveTick(); toast('Pinned'); },
  lvpinq: async id => { const q = (S.lvQs || []).find(x => String(x.id) === String(id)); if (!q) return; await sb.rpc('pin_live_text', { p_text: 'Q: ' + q.body }); closeSheet(); liveTick(); toast('Question pinned'); },
  lvpollgo: async () => { const q = (($('#lvpq') || {}).value || '').trim(), o = [1, 2, 3, 4].map(i => (($('#lvp' + i) || {}).value || '').trim()).filter(Boolean); if (q.length < 3 || o.length < 2) return toast('Add a question and at least 2 options'); const { error } = await sb.rpc('create_live_poll', { p_question: q, p_options: o }); if (error) return toast('Could not start the poll'); closeSheet(); liveTick(); },
  gmreply: id => { const m = gMsg(id); closeSheet(); if (!m) return; S.gReply = m; paintGReply(); const i = $('#gi'); if (i) i.focus(); },
  gmreplyx: () => { S.gReply = null; paintGReply(); },
  gmreact: async (id, el) => {
    const m = gMsg(id), e = el.dataset.e; closeSheet(); const G = S.g; if (!m || !G) return; G.rx = G.rx || {}; const arr = G.rx[m.id] = G.rx[m.id] || [], mine = arr.find(r => r.user_id === S.user.id);
    if (mine && mine.emoji === e) { await sb.from('group_message_reactions').delete().eq('message_id', m.id).eq('user_id', S.user.id); G.rx[m.id] = arr.filter(r => r !== mine); }
    else { const { error } = await sb.from('group_message_reactions').upsert({ message_id: m.id, user_id: S.user.id, emoji: e }); if (error) return toast('Could not react'); if (mine) mine.emoji = e; else arr.push({ message_id: m.id, user_id: S.user.id, emoji: e }); }
    G.rxSig = null; paintGroupMsgs();
  },
  vcexp: id => { const c = +id; if (S.vcExp.has(c)) S.vcExp.delete(c); else S.vcExp.add(c); paintVList(); },
  vaddcmt: async id => {
    const i = $('#vci'), t = i ? i.value.trim() : ''; if (!t) return; const row = { video_id: id, user_id: S.user.id, content: t }; if (S.vcParent && S.vcParent.v === id) row.parent_id = S.vcParent.id;
    const { error } = await sb.from('video_comments').insert(row); if (error) return toast('Could not comment'); i.value = ''; if (row.parent_id) S.vcExp.add(row.parent_id); S.vcParent = null; paintVComments(id);
  },
  cpriv: (id, el) => { const c = postComment(el); closeSheet(); if (!c || c.uid === S.user.id) return toast('Pick a comment from someone else'); closeCpanel(); openThread(c.uid, 'About your comment "' + (c.t || '').slice(0, 50) + '": '); },
  paud: id => sheet(`<h2>Who can comment</h2>${[['everyone', '🌍 Everyone'], ['followers', '👥 People who follow me'], ['friends', '🤝 Friends (follow each other)'], ['off', '🚫 No one']].map(([k, l]) => `<button class="optrow" data-a="paudset" data-id="${id}" data-v="${k}">${l}</button>`).join('')}`),
  paudset: async (id, el) => {
    const v = el.dataset.v, p = findPost(id); closeSheet(); if (!p) return; const patch = v === 'off' ? { comments_enabled: false } : { comments_enabled: true, comment_audience: v };
    const { error } = await sb.from('posts').update(patch).eq('id', p.id).eq('user_id', S.user.id); if (error) return toast('Could not update'); p.cmOn = v !== 'off'; p.aud = v === 'off' ? p.aud : v; repaint(); toast('Saved');
  },
  evrx: async (id, el) => {
    const e = el.dataset.e, { data } = await sb.from('event_reactions').select('emoji').eq('event_id', id).eq('user_id', S.user.id).maybeSingle();
    if (data && data.emoji === e) await sb.from('event_reactions').delete().eq('event_id', id).eq('user_id', S.user.id); else await sb.from('event_reactions').upsert({ event_id: id, user_id: S.user.id, emoji: e }); paintEventSocial(id);
  },
  evcsend: async id => { const i = $('#evci'), t = i ? i.value.trim() : ''; if (!t) return; const { error } = await sb.from('event_comments').insert({ event_id: id, user_id: S.user.id, body: t }); if (error) return toast('Could not comment'); paintEventSocial(id); },
  evcdel: async id => { await sb.from('event_comments').delete().eq('id', +id); if (S.ev) paintEventSocial(S.ev.id); },
  copylink: async (id, el) => {
    const k = el.dataset.k, base = publicBase(), path = { post: '#p=', video: '#v=', event: '#e=', listing: '#m=', product: '#m=', group: '#g=' }[k] || '#p=', url = base + path + id;
    try { if (navigator.share && k !== 'copy') { await navigator.share({ url }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(url); toast('Link copied'); } catch (e) { prompt('Copy this link', url); }
  },
  pinloc: () => openMapPicker(),
  mapx: () => { const e = $('#mapov'); if (e) e.remove(); S.map = null; },
  mapme: () => { if (!navigator.geolocation) return toast('Location is not available'); navigator.geolocation.getCurrentPosition(p => { if (S.mapPut) S.mapPut(p.coords.latitude, p.coords.longitude); }, () => toast('Location permission was not given'), { timeout: 10000 }); },
  mapdone: async () => {
    const t = S.pinTmp; if (!t) return toast('Tap the map to place the pin'); let name = null;
    try { const r = await fetch('https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=16&lat=' + t.lat + '&lon=' + t.lng), j = await r.json(), a = j.address || {}; name = [a.road || a.suburb || a.neighbourhood, a.city || a.town || a.village || a.state].filter(Boolean).join(', ').slice(0, 120) || null; } catch (e) {}
    S.pin = { lat: t.lat, lng: t.lng, name }; const b = $('#pinbtn'); if (b) b.textContent = '📍 ' + (name || 'Location pinned') + ' (tap to change)'; ACT.mapx();
  },
  viewmap: id => { const l = S.products.find(x => x.id == id); if (l && l.lat != null) openMapView(l.lat, l.lng, l.place || l.title); },
  vtrans: id => {
    closeSheet(); const v = S.videos.find(x => x.id === id); if (!v || v.uid !== S.user.id) return;
    setTimeout(() => sheet('<h2>Auto captions</h2><p class="ls" style="margin-bottom:8px">Which language is spoken in this video?</p><button class="optrow" data-a="vtgo" data-id="' + id + '" data-l="auto">🔎 Detect automatically</button><button class="optrow" data-a="vtgo" data-id="' + id + '" data-l="am">አማርኛ Amharic</button><button class="optrow" data-a="vtgo" data-id="' + id + '" data-l="en">English</button><button class="optrow" data-a="vtgo" data-id="' + id + '" data-l="sw">Kiswahili</button><button class="optrow" data-a="vtgo" data-id="' + id + '" data-l="ar">العربية Arabic</button><button class="optrow" data-a="vtgo" data-id="' + id + '" data-l="fr">Français</button>'), 60);
  },
  vtgo: async (id, el) => {
    const lang = el.dataset.l; closeSheet(); toast('Listening to your video. This can take a minute.');
    try {
      const { data: { session } } = await sb.auth.getSession();
      const call = async body => { const r = await fetch(SUPA_URL + '/functions/v1/transcribe', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + (session ? session.access_token : ''), apikey: SUPA_KEY }, body: JSON.stringify(body) }); const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error || 'Could not generate captions'); return j; };
      const st = await call({ action: 'start', video_id: id, language: lang });
      for (let i = 0; i < 60; i++) { await new Promise(r => setTimeout(r, 4000)); const c = await call({ action: 'check', job: st.job }); if (c.status === 'done') { toast('Captions ready: ' + c.label); return ACT.vcc(id); } if (c.status === 'error') throw new Error(c.error || 'No speech found'); }
      toast('Still working. Open Captions again in a minute.');
    } catch (e) { toast(String(e.message || 'Could not generate captions')); }
  },
  rpview: (id, el) => { const p = findPost(id), L = ((p && p.orig && p.orig.media) || []).filter(m => m.type !== 'audio'); if (L.length) openViewer(L, +el.dataset.i || 0, true); },
  holdcancel: () => holdFinish(false),
  holdsend: () => holdFinish(true),
  vmplay: (id, el) => {
    const box = el.closest('.vmsg'), a = box && box.querySelector('audio'); if (!a) return;
    if (a.paused) { document.querySelectorAll('.vmsg audio').forEach(x => { if (x !== a) x.pause(); }); a.playbackRate = S.vmrate || 1; a.play().catch(() => toast('Could not play this message')); } else a.pause();
  },
  vmspd: (id, el) => { const rates = [1, 1.5, 2], i = (rates.indexOf(S.vmrate || 1) + 1) % rates.length; S.vmrate = rates[i]; document.querySelectorAll('.vm-spd').forEach(b => { b.textContent = S.vmrate + 'x'; }); document.querySelectorAll('.vmsg audio').forEach(a => { a.playbackRate = S.vmrate; }); },
  vnplay: (id, el) => {
    const box = el.closest ? el.closest('.vnote') : el, v = box && box.querySelector('video'); if (!v) return;
    if (!box.classList.contains('playing')) { document.querySelectorAll('.vnote.playing').forEach(x => { if (x !== box) vmReset(x); }); box.classList.add('playing'); v.muted = false; v.loop = false; v.currentTime = 0; v.play().catch(() => {}); }
    else if (v.paused) v.play().catch(() => {}); else v.pause();
  },
  verify: async id => {
    const on = !(S.pf[id] || {}).verified; const { error } = await sb.rpc('set_verified', { p_user: id, p_verified: on }); if (error) return toast('Only admins can do this');
    S.pf[id] = Object.assign({}, S.pf[id], { verified: on }); if (S.prof && $('#pposts')) paintProfile(); repaint(); toast(on ? 'Account verified' : 'Badge removed');
  },
  vtrans_old: async id => {
    closeSheet(); const v = S.videos.find(x => x.id === id); if (!v || v.uid !== S.user.id) return; toast('Listening to your video. This can take a minute.');
    try {
      const { data: { session } } = await sb.auth.getSession();
      const call = async body => { const r = await fetch(SUPA_URL + '/functions/v1/transcribe', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + (session ? session.access_token : ''), apikey: SUPA_KEY }, body: JSON.stringify(body) }); const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error || 'Could not generate captions'); return j; };
      const st = await call({ action: 'start', video_id: id });
      for (let i = 0; i < 60; i++) { await new Promise(r => setTimeout(r, 4000)); const c = await call({ action: 'check', job: st.job }); if (c.status === 'done') { toast('Captions ready: ' + c.label); return ACT.vcc(id); } if (c.status === 'error') throw new Error(c.error || 'No speech found'); }
      toast('Still working. Open Captions again in a minute.');
    } catch (e) { toast(String(e.message || 'Could not generate captions')); }
  },
  vtext: id => {
    const caps = (S.capSrc && S.capSrc.caps) || []; const c = caps.find(x => /^Auto/.test(x.label)) || caps[0]; if (!c) return toast('No captions yet');
    const text = c.vtt.split('\n').filter(l => l.trim() && !/^WEBVTT/.test(l) && l.indexOf('-->') < 0 && !/^\d+$/.test(l.trim())).join(' ');
    closeSheet(); setTimeout(() => sheet(`<h2>Transcript</h2><p class="ls" style="margin-bottom:6px">${esc(c.label)}</p><div style="max-height:50dvh;overflow-y:auto;white-space:pre-wrap">${esc(text)}</div>`), 60);
  },
  rtag: id => { S.rtags = S.rtags || []; const i = S.rtags.indexOf(id); if (i >= 0) S.rtags.splice(i, 1); else if (S.rtags.length < 5) S.rtags.push(id); paintReview(); },
  notifyme: async () => {
    const q = S.q.trim().toLowerCase(); if (q.length < 2) return; const { error } = await sb.from('saved_searches').insert({ user_id: S.user.id, query: q.slice(0, 60) });
    toast(error ? (error.code === '23505' ? 'You already have this alert' : 'You can keep up to 10 saved searches') : 'Done. We will notify you when "' + q + '" is posted.');
  },
  ssdel: async id => { await sb.from('saved_searches').delete().eq('id', +id); openSavedSearches(); },
  goorders: () => { closeSheet(); S.otab = 'buy'; openOrders(); },
  repost: id => { const p = findPost(id); if (!p) return; if (S.myReposts.has(repKey(p))) return unrepostKey(repKey(p)); S.repostVid = null; return ACT.repost_old(id); },
  unrepost: id => { const p = findPost(id); if (p) unrepostKey(repKey(p)); },
  vrepost: id => {
    const v = (S.pv && S.pv.id === id) ? S.pv : S.videos.find(x => x.id === id); if (!v) return; closeSheet();
    if (v.pv) return ACT.repost(v.postId);
    if (S.myReposts.has('v:' + id)) return unrepostKey('v:' + id);
    S.repostVid = id; S.repostId = null; setTimeout(repostSheet, 60);
  },
  repostgo: async () => {
    const id = S.repostId, vid = S.repostVid; if (!id && !vid) return; busy('#rpb', true, '...');
    const row = { user_id: S.user.id, content: (($('#rpt') || {}).value || '').trim(), visibility: 'public' }; if (vid) row.repost_video_id = vid; else row.repost_of = id;
    const { data, error } = await sb.from('posts').insert(row).select('id').single();
    if (error) { busy('#rpb', false, 'Repost to my profile'); return toast('Could not repost'); }
    S.myReposts.set(vid ? 'v:' + vid : 'p:' + id, data.id); S.repostVid = null; closeSheet(); toast('Reposted to your profile'); try { await loadFeed(); } catch (e) {} render(true);
  },
  vlike: async (id, el) => {
    if (S.pv && S.pv.id === id) {
      const v = S.pv, p = findPost(v.postId); if (!p) return; await ACT.like(v.postId); v.liked = !!p.react; v.likes = p.likes;
      const b = document.querySelector('[data-lk="' + id + '"]'); if (b) { b.classList.toggle('on', v.liked); const n = b.querySelector('.n'); if (n) n.textContent = v.likes; } return;
    }
    return ACT.vlike_old(id, el);
  },
  vshare: (id, el) => { if (S.pv && S.pv.id === id) return ACT.share(S.pv.postId); return ACT.vshare_old(id, el); },
  vreward: id => { const v = S.videos.find(x => x.id === id); if (!v) return; closeSheet(); setTimeout(() => openGift(v.uid, 'video', v.id), 60); },
  pvplay: (id, el) => {
    const p = findPost(id); if (!p) return; const m = (p.media || [])[+el.dataset.i || 0]; if (!m) return;
    S.pv = { id: 'p' + p.id + '_' + (+el.dataset.i || 0), uid: p.uid, url: m.url, cap: p.text || '', views: 0, likes: p.likes, liked: !!p.react, cc: p.cm.length, dl: !!p.dl, postId: p.id, at: p.ts, pv: true };
    S.vmode = 'all'; S.tab = 'video'; S.ready.video = 1; render(); if (!S.videos.length) loadVideos().then(() => render(true)).catch(() => {});
  },
  mhide: async id => {
    const m = msgOf(id); closeSheet(); if (!m) return; const { error } = await sb.from('message_hides').upsert({ user_id: S.user.id, message_id: m.id }); if (error) return toast('Could not delete');
    S.mhide.add(m.id); paintMsgs(curThread()); toast('Deleted for you');
  },
  gmhide: async id => {
    const m = S.g && S.g.msgs.find(x => String(x.id) === String(id)); closeSheet(); if (!m) return; const { error } = await sb.from('group_message_hides').upsert({ user_id: S.user.id, message_id: m.id }); if (error) return toast('Could not delete');
    S.gmhide.add(m.id); paintGroupMsgs(); toast('Deleted for you');
  },
  dmdel: async (id, el) => {
    const everyone = el.dataset.e === '1'; if (everyone && !confirm('This removes your messages for both of you. Continue?')) return; closeSheet();
    const { error } = await sb.rpc('delete_dm_thread', { p_peer: id, p_everyone: everyone }); if (error) return toast('Could not delete the chat');
    const t = S.threads.find(x => x.id === id); if (t) { t.msgs.forEach(m => { if (m.id) S.mhide.add(m.id); if (everyone && m.me) { m.del = true; m.t = ''; } }); }
    const l = $('#clist'); if (l) l.innerHTML = chatRows(chatFilter()); toast('Chat deleted');
  },
  gchatme: async id => { closeSheet(); const { error } = await sb.rpc('hide_group_chat', { p_group: id }); if (error) return toast('Could not delete the chat'); S.gmhide = new Set(S.gmhide); await loadGroupChats(); toast('Chat deleted for you'); },
  gchatall: async id => { if (!confirm('Delete every message in this group for everyone?')) return; closeSheet(); const { error } = await sb.rpc('clear_group_chat', { p_group: id }); if (error) return toast((error.message || 'Could not delete').replace(/^.*?:\s*/, '')); await loadGroupChats(); toast('Chat deleted for everyone'); },
  gmedia: () => { let i = $('#gfile'); if (!i) { i = document.createElement('input'); i.type = 'file'; i.id = 'gfile'; i.accept = 'image/*,video/*,audio/*'; i.hidden = true; document.body.appendChild(i); } i.click(); },
  gvoice: () => openRecorder('audio', f => sendGroupMedia(f)),
  gvideo: () => openRecorder('video', f => sendGroupMedia(f)),
  vmsg: () => { closeSheet(); setTimeout(() => openRecorder('video', f => sendAttachment(f)), 60); },
  rcom: id => { const el = $('#ci' + id); if (el) S.cdraft[id] = el.value; openRecorder('video', f => { S.cmedia[id] = { file: f, type: 'video' }; repaint(); }); },
  precv: () => openRecorder('video', f => addPostFile(f, 'video')),
  preca: () => openRecorder('audio', f => addPostFile(f, 'audio')),
  rcx: () => closeRecorder(),
  rcflip: () => { const R = S.rcv; if (!R || R.state === 'rec') return; R.facing = R.facing === 'user' ? 'environment' : 'user'; startRecStream(); },
  rcgo: () => {
    const R = S.rcv; if (!R || !R.stream) return;
    if (R.state === 'rec') { stopRecording(); return; }
    const mime = recMime(R.kind); let rec; try { rec = new MediaRecorder(R.stream, mime ? { mimeType: mime } : undefined); } catch (e) { return toast('Recording is not supported here'); }
    R.rec = rec; R.chunks = [];
    rec.ondataavailable = e => { if (e.data && e.data.size) R.chunks.push(e.data); };
    rec.onstop = () => { clearInterval(R.timer); R.blob = new Blob(R.chunks, { type: rec.mimeType || mime || (R.kind === 'video' ? 'video/webm' : 'audio/webm') }); if (R.blob.size < 800) { R.state = 'idle'; toast('Nothing was recorded'); paintRecorder(); return; } R.url = URL.createObjectURL(R.blob); R.state = 'done'; try { R.stream.getTracks().forEach(t => t.stop()); } catch (e) {} paintRecorder(); };
    R.secs = 0; R.state = 'rec'; rec.start(); paintRecorder();
    R.timer = setInterval(() => { R.secs++; const t = $('#rct'); if (t) t.textContent = fmtSecs(R.secs) + ' / ' + fmtSecs(R.max); if (R.secs >= R.max) stopRecording(); }, 1000);
  },
  rcretry: () => { const R = S.rcv; if (!R) return; if (R.url) URL.revokeObjectURL(R.url); R.url = null; R.blob = null; R.state = 'idle'; R.secs = 0; startRecStream(); },
  rcsend: () => {
    const R = S.rcv; if (!R || !R.blob) return; const base = (R.blob.type || '').split(';')[0] || (R.kind === 'video' ? 'video/webm' : 'audio/webm'), ext = base.indexOf('mp4') >= 0 ? (R.kind === 'video' ? 'mp4' : 'm4a') : base.indexOf('ogg') >= 0 ? 'ogg' : 'webm';
    const file = new File([R.blob], (R.kind === 'video' ? 'video-message.' : 'voice-message.') + ext, { type: base }), cb = R.cb; closeRecorder(); if (cb) cb(file);
  },
  evview: id => { const L = S.evm || []; const items = L.map(x => ({ type: x.type, url: x.url })); if (items.length) openViewer(items, +id || 0, true); },
  evmdel: async id => { if (!confirm('Delete this photo or video?')) return; const { error } = await sb.from('event_media').delete().eq('id', +id); if (error) return toast('Could not delete'); toast('Deleted'); if (S.ev) paintEventMedia(S.ev.id, true); },
  vclike: async id => { const c = videoComment(id); if (c) await setCReaction(c, c.my ? null : '❤️', 'v'); },
  creact: async (id, el) => { const bar = $('#rxbar'); if (bar) bar.remove(); const e = el.dataset.e, v = el.dataset.k === 'v', c = v ? videoComment(id) : postComment(el); if (c) await setCReaction(c, c.my === e ? null : e, v ? 'v' : 'p'); },
  vcreply: id => { const c = videoComment(id), i = $('#vci'); if (!c || !i) return; S.vcParent = { id: c.pid || c.id, name: c.w, v: c.vid }; if (c.pid) i.value = '@' + c.w + ' '; paintVList(); i.focus(); },
  vcmore: (id, el) => {
    const c = videoComment(id); if (!c) return; const own = c.uid === S.user.id, v = S.videos.find(x => x.id === c.vid), vOwner = v && v.uid === S.user.id;
    sheet(`<h2>Comment</h2><button class="optrow" data-a="vccopy" data-id="${c.id}">Copy text</button><button class="optrow" data-a="vctr" data-id="${c.id}">See translation</button>
      ${own || vOwner ? `<button class="optrow red" data-a="vcdel" data-id="${c.id}">🗑️ Delete comment</button>` : ''}${own ? '' : `<button class="optrow red" data-a="rep" data-t="comment" data-id="${c.id}" data-o="${c.uid}">🚩 Report</button><button class="optrow red" data-a="block" data-id="${c.uid}">Block ${esc(c.w)}</button>`}`);
  },
  vccopy: id => { const c = videoComment(id); closeSheet(); if (c) { try { navigator.clipboard.writeText(c.t); } catch (e) {} toast('Copied'); } },
  vctr: id => { const c = videoComment(id); closeSheet(); if (!c) return; S.txsrc['vc' + c.id] = c.t; ACT.txt(id, { dataset: { k: 'vc' + c.id } }); },
  vcdel: async id => { const c = videoComment(id); if (!c || !confirm('Delete this comment?')) return; closeSheet(); const { error } = await sb.from('video_comments').delete().eq('id', c.id); if (error) return toast('Could not delete'); S.vcm = S.vcm.filter(x => x.id !== c.id); paintVList(); const v = S.videos.find(x => x.id === c.vid); if (v) { v.cc = Math.max(0, (v.cc || 1) - 1); const el = document.querySelector('[data-cc="' + c.vid + '"]'); if (el) el.textContent = v.cc; } },
  clike: async (id, el) => { const c = postComment(el); if (c) await setCReaction(c, c.my ? null : '❤️', 'p'); },
  cmore: (id, el) => {
    const p = findPost(el.dataset.p), c = p && p.cm.find(x => String(x.id) === String(id)); if (!c) return; const own = c.uid === S.user.id, owner = p.uid === S.user.id;
    sheet(`<h2>Comment</h2><button class="optrow" data-a="ccopy" data-id="${c.id}" data-p="${p.id}">Copy text</button>
      <button class="optrow" data-a="ctr" data-id="${c.id}" data-p="${p.id}">See translation</button>
      ${owner ? `<button class="optrow" data-a="cpin" data-id="${c.id}" data-p="${p.id}">${c.pin ? '📌 Unpin comment' : '📌 Pin comment'}</button><button class="optrow" data-a="cpriv" data-id="${c.id}" data-p="${p.id}">✉️ Reply privately</button>` : ''}
      ${own ? `<button class="optrow" data-a="cedit" data-id="${c.id}">Edit</button>` : ''}${own || owner ? `<button class="optrow red" data-a="cdel" data-id="${c.id}" data-p="${p.id}">🗑️ Delete ${c.pid ? 'reply' : 'comment'}</button>` : ''}${own ? '' : `<button class="optrow red" data-a="rep" data-t="comment" data-id="${c.id}" data-o="${c.uid}">🚩 Report</button><button class="optrow red" data-a="block" data-id="${c.uid}">Block ${esc(c.w)}</button>`}`);
  },
  ccopy: (id, el) => { const p = findPost(el.dataset.p), c = p && p.cm.find(x => String(x.id) === String(id)); closeSheet(); if (c) { try { navigator.clipboard.writeText(c.t); } catch (e) {} toast('Copied'); } },
  ctr: (id, el) => { const p = findPost(el.dataset.p), c = p && p.cm.find(x => String(x.id) === String(id)); closeSheet(); if (!c) return; S.txsrc['c' + c.id] = c.t; ACT.txt(id, { dataset: { k: 'c' + c.id } }); },
  cpin: async (id, el) => {
    const p = findPost(el.dataset.p), c = p && p.cm.find(x => String(x.id) === String(id)); if (!c) return; const pin = !c.pin;
    const { error } = await sb.rpc('pin_comment', { p_comment: c.id, p_pin: pin }); if (error) return toast('Could not pin');
    p.cm.forEach(x => { x.pin = false; }); c.pin = pin; closeSheet(); repaint(); toast(pin ? 'Comment pinned' : 'Comment unpinned');
  },
  csort: id => { S.cmSort = id; paintComments(); },
  cpexpand: () => { const s = document.querySelector('#cpanel .cp-sheet'); if (s) s.classList.toggle('full'); },
  cmat: id => { const i = $('#ci' + id); if (!i) return; i.value += (i.value && !/\s$/.test(i.value) ? ' ' : '') + '@'; i.focus(); i.dispatchEvent(new Event('input', { bubbles: true })); },
  qemoji: (id, el) => { const i = $(el.dataset.t); if (!i) return; i.value += el.dataset.e; i.focus(); if (/^ci\d+$/.test(i.id)) S.cdraft[i.id.slice(2)] = i.value; },
  mreact: async (id, el) => {
    const e = el.dataset.e, t = curThread(), mid = +id; closeSheet(); if (!t) return; t.rx = t.rx || {}; const arr = t.rx[mid] = t.rx[mid] || [], mine = arr.find(r => r.user_id === S.user.id);
    if (mine && mine.emoji === e) { await sb.from('message_reactions').delete().eq('message_id', mid).eq('user_id', S.user.id); t.rx[mid] = arr.filter(r => r !== mine); }
    else { const { error } = await sb.from('message_reactions').upsert({ message_id: mid, user_id: S.user.id, emoji: e }); if (error) return toast('Could not react'); if (mine) mine.emoji = e; else arr.push({ message_id: mid, user_id: S.user.id, emoji: e }); }
    t.rxSig = null; paintMsgs(t);
  },
  xmore: (id, el) => { const k = el.dataset.k, p = el.previousElementSibling; if (S.xp.has(k)) { S.xp.delete(k); if (p) p.classList.add('clamp'); el.textContent = 'See more'; } else { S.xp.add(k); if (p) p.classList.remove('clamp'); el.textContent = 'See less'; } },
  ptr: id => { const k = 'p' + id; const p = findPost(id); if (p) S.txsrc[k] = p.text; closeSheet(); if (!S.txsrc[k]) return toast('This post has no text to translate'); ACT.txt(id, { dataset: { k } }); },
  pdellist: async id => {
    if (!confirm('Delete this listing? You cannot undo this.')) return;
    const { error } = await sb.from('products').delete().eq('id', +id).eq('seller_id', S.user.id); if (error) return toast('Could not delete the listing');
    closeSheet(); try { await loadProducts(); } catch (e) {} render(true); toast('Listing deleted');
  },
  cmt: id => { S.cmOpen = +id; paintComments(); },
  cpclose: () => closeCpanel(),
  cexp: id => { const c = +id; if (S.cmExp.has(c)) S.cmExp.delete(c); else S.cmExp.add(c); if (S.cmOpen) paintComments(); else repaint(); },
  vcmt: async id => { if (S.pv && S.pv.id === id) return ACT.cmt(S.pv.postId); S.vcOpen = id; S.cmOpen = null; paintVPanel(); await paintVComments(id); },
  vfeed: id => { S.vmode = id; S.ready.video = 0; render(true); loadVideos().then(() => render(true)).catch(() => toast('Could not load videos')); },
  vsearch: () => openVideoSearch(''),
  vplaysearch: id => { $('#over').innerHTML = ''; S.ovStack.length = 0; setPageKey = null; ACT.watch(id); },
  msearch: () => { const i = $('#q'); if (i) { try { i.scrollIntoView({ block: 'center' }); } catch (e) {} i.focus(); } },
  myshop: () => openStore(S.user.id),
  vmore: id => {
    const v = (S.pv && S.pv.id === id) ? S.pv : S.videos.find(x => x.id === id); if (!v) return; const own = v.uid === S.user.id;
    sheet(`<h2>Video options</h2>
      ${v.pv ? '' : `<button class="optrow" data-a="vq" data-id="${v.id}">🎞️ Video quality</button>`}
      ${v.dl || own ? `<button class="optrow" data-a="vdl2" data-id="${v.id}">⬇️ Download</button>` : ''}
      ${v.pv ? '' : `<button class="optrow" data-a="vcc" data-id="${v.id}">💬 Captions</button>`}
      <button class="optrow" data-a="vspeedmenu">⏩ Speed <span class="ls">${S.rate}x</span></button>
      <button class="optrow" data-a="vauto">⏭️ Auto-scroll <span class="ls">${S.vauto ? 'On' : 'Off'}</span></button>
      <button class="optrow" data-a="vpip" data-id="${v.id}">🖼️ Picture-in-picture</button>
      <button class="optrow" data-a="vbg">🎧 Background audio <span class="ls">${S.bgAudio ? 'On' : 'Off'}</span></button>
      ${own && !v.pv ? `<button class="optrow" data-a="vtrans" data-id="${v.id}">✨ Auto captions (speech to text)</button>` : ''}
      ${own ? (v.pv ? `<button class="optrow red" data-a="pdel" data-id="${v.postId}">🗑️ Delete post</button>` : `<button class="optrow red" data-a="vdel" data-id="${v.id}">🗑️ Delete video</button>`)
        : `${v.pv ? '' : `<button class="optrow" data-a="vreward" data-id="${v.id}">🎁 Send a reward</button>`}<button class="optrow" data-a="vrepost" data-id="${v.id}">${S.myReposts.has(v.pv ? repKey(findPost(v.postId) || { id: v.postId }) : 'v:' + v.id) ? '↩ Un-repost' : '🔁 Repost'}</button>
        ${v.pv ? '' : `<button class="optrow" data-a="vint" data-id="${v.id}" data-v="1">👍 Interested</button><button class="optrow" data-a="vint" data-id="${v.id}" data-v="0">🙈 Not interested</button>`}
        <button class="optrow red" data-a="rep" data-t="${v.pv ? 'post' : 'video'}" data-id="${v.pv ? v.postId : v.id}" data-o="${v.uid}">🚩 Report</button><button class="optrow red" data-a="block" data-id="${v.uid}">Block ${esc(nameOf(v.uid))}</button>`}`);
  },
  vdl2: id => { const v = S.videos.find(x => x.id === id); if (!v) return; if (!v.dl && v.uid !== S.user.id) return toast('The creator turned off downloads for this video'); closeSheet(); downloadMedia({ type: 'video', url: v.url }); },
  vq: id => {
    const el = document.querySelector('video[data-vid="' + id + '"]'), res = el && el.videoHeight ? el.videoWidth + 'x' + el.videoHeight : 'unknown';
    sheet(`<h2>Video quality</h2><button class="optrow ${S.saver ? '' : 'sel'}" data-a="vqset" data-id="auto"><span>Auto (original quality)</span><span class="rdio"></span></button><button class="optrow ${S.saver ? 'sel' : ''}" data-a="vqset" data-id="saver"><span>Data saver (tap to load videos)</span><span class="rdio"></span></button><p class="ls" style="margin-top:10px">This video plays at ${esc(res)}. Other qualities need extra versions of each video, which uploads do not have yet. Data saver stops videos from loading until you tap them, so you use less data.</p>`);
  },
  vqset: id => { S.saver = id === 'saver'; saveSettings(); closeSheet(); render(true); toast(S.saver ? 'Data saver on' : 'Original quality'); },
  vspeedmenu: () => sheet(`<h2>Playback speed</h2>${[0.5, 1, 1.25, 1.5, 2].map(r => `<button class="optrow ${S.rate === r ? 'sel' : ''}" data-a="vsetspeed" data-id="${r}"><span>${r}x${r === 1 ? ' (normal)' : ''}</span><span class="rdio"></span></button>`).join('')}`),
  vsetspeed: id => { S.rate = +id; document.querySelectorAll('.vid video').forEach(v => { v.playbackRate = S.rate; }); closeSheet(); toast('Speed ' + S.rate + 'x'); },
  vauto: () => { S.vauto = !S.vauto; document.querySelectorAll('.vid video').forEach(v => { v.loop = !S.vauto; }); closeSheet(); toast(S.vauto ? 'Auto-scroll on: the next video plays when one ends' : 'Auto-scroll off'); },
  vpip: id => { const v = document.querySelector('video[data-vid="' + id + '"]'); closeSheet(); if (!v || !document.pictureInPictureEnabled || !v.requestPictureInPicture) return toast('Picture-in-picture is not supported on this browser'); v.requestPictureInPicture().catch(() => toast('Could not open picture-in-picture')); },
  vbg: () => { S.bgAudio = !S.bgAudio; closeSheet(); toast(S.bgAudio ? 'Background audio on. Sound keeps playing when you leave the app, on supported browsers.' : 'Background audio off'); },
  vint: async (id, el) => {
    const v = el.dataset.v === '1'; closeSheet(); const { error } = await sb.from('video_prefs').upsert({ user_id: S.user.id, video_id: id, interested: v }); if (error) return toast('Could not save');
    if (v) { S.vnot.delete(id); toast('We will show you more like this'); } else { S.vnot.add(id); render(true); showUndoV(id); }
  },
  undovn: async id => { const b = $('#undobar'); if (b) b.remove(); await sb.from('video_prefs').delete().eq('user_id', S.user.id).eq('video_id', id); S.vnot.delete(id); render(true); toast('Video is back'); },
  vdel: async id => {
    if (!confirm('Delete this video? You cannot undo this.')) return; closeSheet();
    const { error } = await sb.from('videos').delete().eq('id', id).eq('user_id', S.user.id); if (error) return toast('Could not delete the video');
    S.videos = S.videos.filter(x => x.id !== id); S.myVideos = S.myVideos.filter(x => x.id !== id); render(true); toast('Video deleted');
  },
  vsound: id => { const v = S.videos.find(x => x.id === id); if (!v) return; sheet(`<h2>Original sound</h2><div class="reqrow" style="padding-inline:0">${avOf(v.uid, 46)}<div class="tx"><b>${esc(nameOf(v.uid))}</b><div class="ls">Original sound</div></div></div><button class="btn" data-a="user" data-id="${v.uid}">View profile</button>`); },
  pcollab: async id => {
    const p = findPost(id); if (!p) return; S.cbPost = p.id; closeSheet();
    const { data } = await sb.from('post_collaborators').select('user_id,status').eq('post_id', p.id); const L = data || []; await loadProfiles(L.map(x => x.user_id));
    setTimeout(() => sheet(`<h2>Collaborators</h2><p class="ls" style="margin-bottom:8px">Invited people see the post on their Collaborations list. It shows "with" their name only after they accept. Either of you can end the collaboration at any time.</p>
      ${L.length ? L.map(x => `<div class="reqrow" style="padding-inline:0">${avOf(x.user_id, 40)}<div class="tx" style="flex:1"><b>${esc(nameOf(x.user_id))}</b><span class="ls" style="display:block">${x.status === 'accepted' ? 'Collaborator' : 'Invited'}</span></div><button class="btn alt sm2" data-a="cbrm" data-id="${x.user_id}">Remove</button></div>`).join('') : ''}
      <div class="fld" style="margin-top:8px"><input id="cbq" type="search" placeholder="Search by name or @username" maxlength="40" autocomplete="off"></div><div id="cbres"></div>`), 60);
  },
  cbpick: async id => { const { error } = await sb.rpc('invite_collaborator', { p_post: S.cbPost, p_user: id }); if (error) return toast((error.message || 'Could not invite').replace(/^.*?:\s*/, '')); closeSheet(); toast('Invitation sent'); },
  cbrm: async id => { await sb.rpc('remove_collaborator', { p_post: S.cbPost, p_user: id }); closeSheet(); toast('Removed'); const p = findPost(S.cbPost); if (p) p.collabs = (p.collabs || []).filter(u => u !== id); repaint(); },
  cbok: async id => { const { error } = await sb.rpc('respond_collab', { p_post: +id, p_accept: true }); if (error) return toast('Could not accept'); toast('You are now a collaborator'); openCollabs(); },
  cbno: async id => { await sb.rpc('respond_collab', { p_post: +id, p_accept: false }); toast('Done'); openCollabs(); },
  lvguests: async () => {
    const L = S.live; if (!L || L.role !== 'host') return;
    const ids = Object.keys((L.ch && L.ch.presenceState && L.ch.presenceState()) || {}).filter(k => k !== S.user.id).slice(0, 30); await loadProfiles(ids);
    const { data } = await sb.from('live_guests').select('user_id,status').eq('stream_id', L.id).in('status', ['invited', 'accepted']); const gs = data || []; await loadProfiles(gs.map(x => x.user_id));
    sheet(`<h2>Guests on stage</h2><p class="ls" style="margin-bottom:8px">Invite up to 3 viewers to join you on camera. Everyone watching sees all of you together.</p>
      ${gs.map(x => `<div class="reqrow" style="padding-inline:0">${avOf(x.user_id, 40)}<div class="tx" style="flex:1"><b>${esc(nameOf(x.user_id))}</b><span class="ls" style="display:block">${x.status === 'accepted' ? 'On stage' : 'Invited'}</span></div><button class="btn alt sm2" data-a="lvrmguest" data-id="${x.user_id}">Remove</button></div>`).join('')}
      <h3 class="sub" style="padding:10px 0 4px">Viewers</h3>${ids.length ? ids.filter(u => !gs.some(g => g.user_id === u)).map(u => `<div class="reqrow" style="padding-inline:0">${avOf(u, 40)}<div class="tx" style="flex:1"><b>${esc(nameOf(u))}</b></div><button class="btn sm2" data-a="lvinvite" data-id="${u}">Invite</button></div>`).join('') || '<div class="ls">Everyone is already invited.</div>' : '<div class="ls">No viewers yet.</div>'}`);
  },
  lvinvite: async id => { const L = S.live; if (!L) return; const { error } = await sb.rpc('invite_live_guest', { p_user: id }); if (error) return toast((error.message || 'Could not invite').replace(/^.*?:\s*/, '')); try { L.ch.send({ type: 'broadcast', event: 'guest-invite', payload: { uid: id } }); } catch (e) {} closeSheet(); toast('Invitation sent'); },
  lvrmguest: async id => { const L = S.live; if (!L) return; await sb.rpc('remove_live_guest', { p_user: id }); try { L.ch.send({ type: 'broadcast', event: 'guest-kick', payload: { uid: id } }); } catch (e) {} dropTile(agoraUid(id)); closeSheet(); toast('Removed from the stage'); },
  lvgjoin: () => { closeSheet(); becomeGuest(); },
  lvgno: async () => { closeSheet(); const L = S.live; if (L) { try { await sb.rpc('respond_live_guest', { p_stream: L.id, p_accept: false }); } catch (e) {} } },
  lvstage: () => { if (confirm('Leave the stage and go back to watching?')) stopGuest(false); },
  cmx: id => { delete S.cmedia[id]; repaint(); },
  crec: async id => {
    if (S.crec) { S.crec.stop(); return; }
    if (!navigator.mediaDevices || !window.MediaRecorder) return toast('Voice messages are not supported on this browser');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true }), mime = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'].find(m => MediaRecorder.isTypeSupported(m)) || '';
      const rec = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined), chunks = [];
      rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
      const R = S.crec = { id, stop: () => { try { rec.stop(); } catch (e) {} } };
      rec.onstop = () => { stream.getTracks().forEach(x => x.stop()); clearTimeout(R.t); S.crec = null; const type = (rec.mimeType || mime || 'audio/webm'), blob = new Blob(chunks, { type }); const el = $('#ci' + id); if (el) S.cdraft[id] = el.value; if (blob.size > 500) S.cmedia[id] = { file: new File([blob], 'voice.' + (type.indexOf('mp4') >= 0 ? 'm4a' : 'webm'), { type }), type: 'audio' }; repaint(); };
      const el0 = $('#ci' + id); if (el0) S.cdraft[id] = el0.value;
      rec.start(); R.t = setTimeout(R.stop, 60000); repaint(); toast('Recording. Tap the microphone again to stop.');
    } catch (e) { toast('Microphone permission is needed'); }
  },
  addcmt: async id => {
    const el = $('#ci' + id), v = el ? el.value.trim() : '', M = S.cmedia[id];
    if (!v && !M) return;
    const parent = S.replyC && S.replyC.p === +id ? S.replyC.id : null; let mu = null, mt = null;
    if (M) { toast('Uploading...'); try { const up = M.type === 'audio' ? await uploadAudio(M.file) : await uploadMedia(M.file); mu = up.url; mt = M.type; } catch (e) { return toast(typeof upErr === 'function' ? upErr(e) : 'Upload failed'); } }
    const content = v || (mt === 'audio' ? '🎤 Voice message' : mt === 'video' ? (M && M.note ? '🎥 Video message' : '🎬 Video') : '📷 Photo');
    const { data, error } = await sb.from('comments').insert({ post_id: +id, user_id: S.user.id, content, parent_id: parent, media_url: mu, media_type: mt }).select('id,created_at').single();
    if (error) return toast(error.code === '42501' ? 'The author limited who can comment on this post' : 'Could not comment');
    const p = findPost(id); if (p) p.cm.push({ id: data.id, uid: S.user.id, w: nameOf(S.user.id), t: content, pid: parent, ed: false, at: data.created_at, mu, mt });
    delete S.cmedia[id]; delete S.cdraft[id]; if (parent) S.cmExp.add(parent); S.replyC = null; saveMentions(v, +id); hideMbar(); S.open.add(+id); repaint();
  },
  useplace: () => {
    if (!navigator.geolocation) return toast('Location is not available on this device'); toast('Finding your area...');
    navigator.geolocation.getCurrentPosition(async pos => {
      try { const r = await fetch('https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=10&lat=' + pos.coords.latitude + '&lon=' + pos.coords.longitude); const j = await r.json(), a = j.address || {}; const name = [a.city || a.town || a.village || a.county || a.state_district, a.state, a.country].filter(Boolean).slice(0, 2).join(', '); if (name && $('#pplace')) $('#pplace').value = name.slice(0, 80); else toast('Could not find a place name'); } catch (e) { toast('Could not find a place name'); }
    }, () => toast('Location permission was not given'), { enableHighAccuracy: false, timeout: 10000, maximumAge: 600000 });
  },
  cartopen: () => openCart(),
  cartadd: id => { const l = S.products.find(x => x.id == id); if (!l) return; const it = S.cart.find(x => x.id === l.id), max = l.stock != null ? l.stock : 100000; if (it) it.qty = Math.min(it.qty + 1, max); else S.cart.push({ id: l.id, qty: Math.min(Math.max(1, l.moq || 1), max) }); cartSave(); toast('Added to cart'); },
  cartqty: (id, el) => { const it = S.cart.find(x => x.id == id), l = S.products.find(x => x.id == id); if (!it || !l) return; const min = l.moq || 1, max = l.stock != null ? l.stock : 100000; it.qty = Math.min(max, Math.max(min, it.qty + (+el.dataset.d))); cartSave(); paintCart(); },
  cartdel: id => { S.cart = S.cart.filter(x => x.id != id); cartSave(); paintCart(); },
  cartgo: async () => {
    busy('#cgo', true, '...'); const done = [], fail = [], addr = ($('#cad') || {}).value || '', co = ($('#cco') || {}).value || '';
    for (const it of S.cart.slice()) { const { error } = await sb.rpc('place_order', { p_product: it.id, p_qty: it.qty, p_address: addr, p_country: co, p_note: '' }); if (error) fail.push(((S.products.find(p => p.id === it.id) || {}).title || 'Item') + ': ' + (error.message || '').replace(/^.*?:\s*/, '')); else done.push(it.id); }
    S.cart = S.cart.filter(x => done.indexOf(x.id) < 0); cartSave(); try { await loadProducts(); } catch (e) {}
    if (fail.length) { toast(done.length + ' placed. Problem: ' + fail[0]); paintCart(); } else { toast('All orders placed'); S.otab = 'buy'; openOrders(); }
  },
  reorder: async () => {
    const o = (S.orders || []).find(x => x.id === S.curOrder); if (!o || !o.product_id) return;
    if (!S.products.find(p => p.id === o.product_id)) { const { data } = await sb.from('products').select('*').eq('id', o.product_id).eq('status', 'active').maybeSingle(); if (!data) return toast('This item is no longer for sale'); await loadProfiles([data.seller_id]); S.products.push(mapProd(data)); }
    closeSheet(); setTimeout(() => { ACT.buynow(o.product_id); if (S.buy) { S.buy.qty = Math.max(S.buy.qty, o.qty); paintBuy(); } }, 60);
  },
  pwatch: async id => {
    const pid = +id, on = S.watch.has(pid);
    if (on) { await sb.from('product_alerts').delete().eq('user_id', S.user.id).eq('product_id', pid); S.watch.delete(pid); toast('You will not be notified'); }
    else { const { error } = await sb.from('product_alerts').upsert([{ user_id: S.user.id, product_id: pid, kind: 'price' }, { user_id: S.user.id, product_id: pid, kind: 'stock' }]); if (error) return toast('Could not save'); S.watch.add(pid); toast('We will notify you about price drops and restocks. Turn on notifications in Settings if you have not.'); }
    ACT.listing(id);
  },
  ptag: id => { const p = findPost(id); if (!p) return; const imgs = (p.media || []).map((m, i) => ({ m, i })).filter(x => x.m.type === 'image'); if (!imgs.length) return toast('Tags work on photos'); closeSheet(); S.tg = { post: p.id, idx: imgs[0].i, x: null, y: null }; setTimeout(paintTagger, 60); },
  tgidx: id => { if (S.tg) { S.tg.idx = +id; S.tg.x = null; S.tg.y = null; paintTagger(); } },
  tgpick: async id => {
    const T = S.tg; if (!T) return; if (T.x == null) return toast('Tap the photo first to place the tag');
    const { error } = await sb.rpc('tag_person', { p_post: T.post, p_user: id, p_idx: T.idx, p_x: T.x, p_y: T.y });
    if (error) return toast((error.message || 'Could not tag').replace(/^.*?:\s*/, '')); closeSheet(); S.tg = null; toast('Tag request sent. It shows after they approve.');
  },
  tgok: async id => { const { error } = await sb.rpc('respond_tag', { p_tag: +id, p_approve: true }); if (error) return toast('Could not approve'); toast('Tag approved'); openTagReqs(); },
  tgno: async id => { const { error } = await sb.rpc('remove_tag', { p_tag: +id }); if (error) return toast('Could not remove'); toast('Tag removed'); openTagReqs(); },
  gcallbtn: async () => {
    const gid = curGid(); if (!gid) return; const { data } = await sb.from('group_calls').select('id,kind,started_by').eq('group_id', gid).eq('status', 'active').maybeSingle();
    if (data) { await loadProfiles([data.started_by]); sheet(`<h2>Call in progress</h2><p>${esc(nameOf(data.started_by))} started a ${data.kind === 'video' ? 'video' : 'voice'} call.</p><button class="btn" data-a="gcalljoin" data-id="${data.kind}">Join call</button>`); }
    else sheet('<h2>Group call</h2><p class="ls" style="margin-bottom:8px">Members get a message and choose whether to join.</p><button class="btn" data-a="gcallgo" data-id="video">📹 Start video call</button><button class="btn alt" data-a="gcallgo" data-id="audio">📞 Start voice call</button>');
  },
  gcallgo: async kind => { const gid = curGid(); if (!gid) return; const { error } = await sb.rpc('start_group_call', { p_group: gid, p_kind: kind }); if (error) return toast((error.message || 'Could not start').replace(/^.*?:\s*/, '')); closeSheet(); joinGroupCall(gid, kind); },
  gcalljoin: kind => { const gid = curGid(); closeSheet(); if (gid) joinGroupCall(gid, kind); },
  gcmic: () => { const G = S.gc; if (!G || !G.mic) return; G.muted = !G.muted; try { G.mic.setEnabled(!G.muted); } catch (e) {} paintGroupCall(); },
  gccam: async () => { const G = S.gc; if (!G || !G.cam) return; G.camOff = !G.camOff; try { await G.cam.setEnabled(!G.camOff); } catch (e) {} paintGroupCall(); },
  gcflip: async () => { const G = S.gc; if (!G || !G.cam) return; try { const AR = await loadAgora(), cams = await AR.getCameras(); if (cams.length < 2) return toast('No other camera found'); G.camIdx = ((G.camIdx || 0) + 1) % cams.length; await G.cam.setDevice(cams[G.camIdx].deviceId); } catch (e) { toast('Could not switch the camera'); } },
  gcleave: () => leaveGroupCall(),
  gcend: async () => { const G = S.gc; if (!G) return; if (!confirm('End the call for everyone?')) return; const { error } = await sb.rpc('end_group_call', { p_call: G.callId }); if (error) return toast((error.message || 'Only the starter or an admin can end it').replace(/^.*?:\s*/, '')); leaveGroupCall(); },
  gcalldummy: () => {},
  newpost: () => { ACT.newpost_old(); S.promo = false; fillProdSelect(); },
  tglpromo: (id, el) => { S.promo = !S.promo; el.classList.toggle('on', S.promo); el.setAttribute('aria-checked', String(S.promo)); },
  feedtab: id => { S.feedMode = id; S.ready.home = 0; render(true); loadFeed().then(() => render(true)).catch(() => toast('Could not load the feed')); },
  pint: async (id, el) => {
    const v = el.dataset.v === '1', pid = +id; closeSheet();
    const { error } = await sb.from('post_prefs').upsert({ user_id: S.user.id, post_id: pid, interested: v }); if (error) return toast('Could not save');
    if (v) { S.intr.add(pid); S.notInt.delete(pid); toast('We will show you more like this'); } else { S.notInt.add(pid); S.intr.delete(pid); render(true); showUndo(pid); }
  },
  undoni: async id => { const pid = +id, b = $('#undobar'); if (b) b.remove(); await sb.from('post_prefs').delete().eq('user_id', S.user.id).eq('post_id', pid); S.notInt.delete(pid); render(true); toast('Post is back'); },
  psearch: () => openPostSearch(''),
  tag: id => openPostSearch('#' + id),
  store: id => { closeSheet(); setTimeout(() => openStore(id), 60); },
  tgllock: async () => {
    const v = !(S.profile && S.profile.is_locked); const { error } = await sb.from('profiles').update({ is_locked: v }).eq('id', S.user.id);
    if (error) return toast('Could not update'); S.profile.is_locked = v; S.pf[S.user.id] = S.profile; openSettings(); toast(v ? 'Your account is private' : 'Your account is public');
  },
  fqok: async id => { const { error } = await sb.rpc('approve_follow_request', { p_requester: id }); if (error) return toast('Could not approve'); toast('Approved'); openFollowReqs(); },
  fqno: async id => { await sb.rpc('decline_follow_request', { p_requester: id }); toast('Declined'); openFollowReqs(); },
  qfollow: async id => {
    if (S.following.has(id)) return ACT.qfollow_old(id);
    if (S.requested.has(id)) { await sb.rpc('cancel_follow_request', { p_target: id }); S.requested.delete(id); syncFollowUI(id); render(true); return toast('Request canceled'); }
    const { data, error } = await sb.rpc('request_follow', { p_target: id }); if (error) return toast((error.message || 'Could not follow').replace(/^.*?:\s*/, ''));
    if (data === 'requested') { S.requested.add(id); toast('Follow request sent'); } else { S.following.add(id); if (S.prof && S.prof.id === id) S.prof.followers += 1; }
    syncFollowUI(id); if (S.tab !== 'video') render(true); if ($('#pposts') && S.prof) paintProfile();
  },
  pfollow: async id => {
    const P = S.prof; if (!P || P.id !== id) return; if (P.following) return ACT.pfollow_old(id);
    if (S.requested.has(id)) { await sb.rpc('cancel_follow_request', { p_target: id }); S.requested.delete(id); paintProfile(); return toast('Request canceled'); }
    const { data, error } = await sb.rpc('request_follow', { p_target: id }); if (error) return toast((error.message || 'Could not follow').replace(/^.*?:\s*/, ''));
    if (data === 'requested') { S.requested.add(id); toast('Follow request sent'); } else { P.following = true; P.followers += 1; S.following.add(id); }
    paintProfile();
  },
  follow: async (id, el) => {
    if (el.dataset.f === '1') return ACT.follow_old(id, el);
    const { data, error } = await sb.rpc('request_follow', { p_target: id }); if (error) return toast('Could not update');
    if (data === 'requested') { S.requested.add(id); el.textContent = 'Requested'; } else { el.dataset.f = '1'; el.textContent = 'Following'; S.following.add(id); } el.classList.add('alt');
  },
  lvpinpick: async () => {
    sheet('<h2>Pin a product</h2><div class="empty" style="padding:20px">Loading...</div>');
    const { data } = await sb.from('products').select('id,title,price,currency').eq('seller_id', S.user.id).eq('status', 'active').order('created_at', { ascending: false }).limit(30);
    sheet(`<h2>Pin a product</h2>${(data || []).length ? data.map(p => `<button class="optrow" data-a="lvpinset" data-id="${p.id}">${esc(p.title)} · ${fmt(p.price, p.currency || 'ETB')}</button>`).join('') : '<p class="ls">You have no active listings. Add one with + then Sell.</p>'}<button class="optrow red" data-a="lvpinset" data-id="0">Remove pinned product</button>`);
  },
  lvpinset: async id => {
    const pid = +id || null; const { error } = await sb.rpc('pin_live_product', { p_product: pid }); if (error) return toast((error.message || 'Could not pin').replace(/^.*?:\s*/, ''));
    closeSheet(); const L = S.live; if (!L) return;
    if (!pid) { L.pinned = null; pinUI(); return toast('Removed'); }
    const r = await sb.from('products').select('*').eq('id', pid).maybeSingle(); if (r.data) { L.pinned = mapProd(r.data); L.pinned.who = nameOf(L.pinned.sid); if (!S.products.find(x => x.id === pid)) S.products.push(L.pinned); pinUI(); toast('Pinned for your viewers'); }
  },
  lvprod: id => { const p = S.products.find(x => x.id == id); if (p) ACT.listing(id); },
  vcc: async id => {
    const v = (S.videos || []).find(x => x.id == id), { data } = await sb.from('videos').select('captions').eq('id', id).maybeSingle(); const caps = (data && data.captions) || []; S.capSrc = { id, caps };
    sheet(`<h2>Captions</h2>${caps.length ? `<button class="optrow" data-a="capset" data-id="off">Off</button>${caps.map(c => `<button class="optrow" data-a="capset" data-id="${esc(c.lang)}">${esc(c.label)}</button>`).join('')}` : '<p class="ls">This video has no captions yet.</p>'}${caps.length ? `<button class="optrow" data-a="vtext" data-id="${id}">📝 Show transcript</button>` : ''}${v && v.uid === S.user.id ? `<button class="optrow" data-a="vtrans" data-id="${id}">✨ Generate captions automatically</button><button class="optrow" data-a="capadd" data-id="${id}">➕ Add or replace captions</button>` : ''}`);
  },
  capset: id => {
    closeSheet(); const vid = S.capSrc && S.capSrc.id; if (!vid) return; document.querySelectorAll('.vcap').forEach(e => e.remove()); S.cap = null;
    if (id === 'off') return toast('Captions off');
    const c = S.capSrc.caps.find(x => x.lang === id); if (!c) return; const sec = document.querySelector('.vid[data-vid="' + vid + '"]'); if (!sec) return;
    const d = document.createElement('div'); d.className = 'vcap'; sec.appendChild(d); S.cap = { vid, cues: capParse(c.vtt), el: d }; toast('Captions on: ' + c.label);
  },
  capadd: id => {
    S.capSrc = Object.assign(S.capSrc || {}, { id });
    sheet(`<h2>Add captions</h2><p class="ls" style="margin-bottom:8px">Upload a .vtt or .srt file for one language. Viewers choose their language under CC.</p>
      <div class="fld"><label for="capl">Language</label><select id="capl">${TLANGS.map(([c, n]) => `<option value="${c}" ${c === (S.tlang || 'en') ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></div>
      <div class="fld"><label class="up"><input type="file" id="capf" accept=".vtt,.srt,text/vtt" hidden><span>${I.plus}</span>Choose caption file</label></div>
      <div class="fld"><label for="capt">Or paste the captions here</label><textarea id="capt" maxlength="60000" placeholder="WEBVTT&#10;&#10;00:00.000 --> 00:02.000&#10;Hello"></textarea></div>
      <button class="btn" id="capgo" data-a="capsave">Save captions</button>`);
  },
  capsave: async () => {
    const id = S.capSrc && S.capSrc.id; if (!id) return; const f = $('#capf') && $('#capf').files[0]; let txt = ($('#capt') || {}).value || '';
    if (f) { try { txt = await f.text(); } catch (e) { return toast('Could not read the file'); } }
    if (!txt.trim()) return toast('Choose a file or paste captions'); const vtt = srtToVtt(txt); if (vtt.length > 60000) return toast('Captions file is too large');
    const lang = $('#capl').value, label = tlangName(lang).split(' (')[0].slice(0, 40); busy('#capgo', true, '...');
    const { data } = await sb.from('videos').select('captions').eq('id', id).maybeSingle(); const caps = ((data && data.captions) || []).filter(c => c.lang !== lang); caps.push({ lang, label, vtt });
    const { error } = await sb.rpc('set_video_captions', { p_video: id, p_captions: caps });
    if (error) { busy('#capgo', false, 'Save captions'); return toast((error.message || 'Could not save').replace(/^.*?:\s*/, '')); } closeSheet(); toast('Captions saved');
  },
  listshub: () => openLists(),
  deliverhub: () => { S.dtab = 'find'; openDelivery(); },
  dtab: id => { S.dtab = id; openDelivery(); },
  dscope: id => { S.dscope = id; document.querySelectorAll('#dsc button').forEach(b => b.classList.toggle('on', b.dataset.id === id)); },
  dmeth: (id, el) => { if (!S.dmeth) S.dmeth = new Set(); S.dmeth.has(id) ? S.dmeth.delete(id) : S.dmeth.add(id); el.classList.toggle('on', S.dmeth.has(id)); },
  davail: (id, el) => { S.davail = !S.davail; el.classList.toggle('on', S.davail); el.setAttribute('aria-checked', String(S.davail)); },
  dsave: async () => {
    const name = $('#dn').value.trim(), phone = $('#dph').value.trim();
    if (name.length < 2) return toast('Add your name or business name'); if (phone.length < 6) return toast('Add a phone number');
    const num = id => { const x = parseFloat($(id).value); return isFinite(x) && x >= 0 ? x : null; };
    busy('#dsv', true, '...');
    const row = { user_id: S.user.id, name, phone, country: $('#dco').value.trim() || null, areas: $('#dar').value.split(',').map(x => x.trim()).filter(Boolean).slice(0, 20), scope: S.dscope || 'local', methods: [...(S.dmeth && S.dmeth.size ? S.dmeth : ['motorbike'])], max_weight_kg: num('#dkg') || null, capacity_note: $('#dcn').value.trim() || null, base_fee: num('#dfee') || 0, fee_currency: $('#dfc').value, per_km_fee: num('#dkm'), hours: $('#dhr').value.trim() || null, limits: $('#dlm').value.trim() || null, available: !!S.davail };
    const { error } = await sb.from('delivery_providers').upsert(row);
    busy('#dsv', false, S.hasProv ? 'Save changes' : 'Register as a courier'); if (error) return toast('Could not save. Check your details.');
    S.hasProv = true; toast('Saved. Buyers can now find you.'); openDelivery();
  },
  ddel: async () => { if (!confirm('Stop being a courier? Active jobs are not affected.')) return; const { error } = await sb.from('delivery_providers').delete().eq('user_id', S.user.id); if (error) return toast('Could not remove'); toast('Removed'); openDelivery(); },
  dprov: id => {
    const p = (S.dprov || []).find(x => x.user_id === id); if (!p) return;
    sheet(`<h2>${esc(p.name)}</h2><div class="specs"><div><span>Service</span><b>${DSCOPE[p.scope]}</b></div><div><span>Methods</span><b>${(p.methods || []).map(m => DMETH[m] || m).join(', ')}</b></div>${(p.areas || []).length ? `<div><span>Areas</span><b>${esc(p.areas.join(', '))}</b></div>` : ''}${p.country ? `<div><span>Country</span><b>${esc(p.country)}</b></div>` : ''}${p.max_weight_kg ? `<div><span>Max weight</span><b>${p.max_weight_kg} kg</b></div>` : ''}${p.capacity_note ? `<div><span>Capacity</span><b>${esc(p.capacity_note)}</b></div>` : ''}<div><span>Base fee</span><b>${fmt(p.base_fee, p.fee_currency)}</b></div>${p.per_km_fee ? `<div><span>Per km</span><b>${fmt(p.per_km_fee, p.fee_currency)}</b></div>` : ''}${p.hours ? `<div><span>Hours</span><b>${esc(p.hours)}</b></div>` : ''}${p.limits ? `<div><span>Does not carry</span><b>${esc(p.limits)}</b></div>` : ''}</div>
      <button class="btn" data-a="dforder" data-id="${p.user_id}">Request delivery for an order</button><button class="btn alt" data-a="msgu" data-id="${p.user_id}">Message</button>`);
  },
  dforder: async id => {
    S.dreqProv = id; sheet('<h2>Choose an order</h2><div class="empty" style="padding:20px">Loading...</div>');
    const { data } = await sb.from('orders').select('*').in('status', ['placed', 'confirmed', 'shipped']).order('created_at', { ascending: false }).limit(30);
    const L = data || []; S.orders = (S.orders || []).concat(L.filter(o => !(S.orders || []).find(x => x.id === o.id)));
    sheet(`<h2>Choose an order</h2>${L.length ? L.map(o => `<button class="ordrow" style="padding-inline:0" data-a="dstart" data-id="${o.id}"><span class="tx"><b>${esc(o.title)}</b><span class="ls" style="display:block">x${o.qty} · ${esc(ST[o.status])}</span></span></button>`).join('') : '<div class="empty" style="padding:20px">You have no open orders to deliver.</div>'}`);
  },
  dstart: id => { S.dreq = { orderId: id, provider: S.dreqProv, tier: 'standard' }; paintDelReq(); },
  dpick: () => pickProvider(S.curOrder),
  dsel: id => { S.dreq = { orderId: S.dreqOrder, provider: id, tier: 'standard' }; paintDelReq(); },
  dtier: id => { if (S.dreq) { S.dreq.tier = id; paintDelReq(); } },
  dgo: async () => {
    const R = S.dreq; if (!R) return; const o = await getOrder(R.orderId), pr = (S.dprov || []).find(p => p.user_id === R.provider); if (!o || !pr) return;
    const e = estimate(o, pr, R.tier), note = ($('#dhn') || {}).value || '';
    busy('#dgo', true, '...');
    const { error } = await sb.rpc('request_delivery', { p_order: o.id, p_provider: pr.user_id, p_pickup: ($('#dpu') || {}).value || '', p_dest: ($('#ddt') || {}).value || '', p_handling: ('Item: ' + o.title + ' x' + o.qty + (note ? ' · ' + note : '')).slice(0, 300), p_tier: R.tier, p_fee: delFee(pr, R.tier), p_currency: pr.fee_currency, p_from: e.from.toISOString(), p_to: e.to.toISOString(), p_pay: R.pay || 'cash' });
    if (error) { busy('#dgo', false, 'Send request'); return toast((error.message || 'Could not send').replace(/^.*?:\s*/, '')); }
    closeSheet(); S.dreq = null; toast('Delivery requested. The courier was notified.'); S.otab = S.otab || 'buy'; openOrders();
  },
  djob: id => openJob(id),
  djset: async (id, el) => {
    const j = S.curJob, s = el.dataset.s; if (!j || !s) return; let proof = '';
    if (s === 'delivered') { const f = $('#dproof') && $('#dproof').files[0]; if (f) { try { proof = (await uploadMedia(f)).url; } catch (e) { return toast(upErr(e)); } } }
    const { error } = await sb.rpc('set_delivery_status', { p_job: j.id, p_status: s, p_proof: proof });
    if (error) return toast((error.message || 'Could not update').replace(/^.*?:\s*/, '')); closeSheet(); toast('Delivery ' + (DJ[s] || s).toLowerCase()); openDelivery();
  },
  djcancel: async id => { if (!confirm('Cancel this delivery request?')) return; const { error } = await sb.rpc('set_delivery_status', { p_job: id, p_status: 'canceled', p_proof: '' }); if (error) return toast('Could not cancel'); closeSheet(); toast('Delivery canceled'); openOrders(); },
  dopen: () => sheet(`<h2>Report a problem</h2><p class="ls" style="margin-bottom:8px">Tell the seller what went wrong. You can add photos as evidence in the case.</p><div class="fld"><label for="dk">What happened?</label><select id="dk">${Object.entries(DK).map(([k, l]) => `<option value="${k}">${l}</option>`).join('')}</select></div><div class="fld"><label for="dd">Describe the problem</label><textarea id="dd" maxlength="1000"></textarea></div><button class="btn" id="dgo2" data-a="dsub">Open case</button>`),
  dsub: async () => {
    const desc = $('#dd').value.trim(); if (desc.length < 5) return toast('Describe the problem in a few words'); busy('#dgo2', true, '...');
    const { data, error } = await sb.rpc('open_dispute', { p_order: S.curOrder, p_kind: $('#dk').value, p_desc: desc });
    if (error) { busy('#dgo2', false, 'Open case'); return toast((error.message || 'Could not open').replace(/^.*?:\s*/, '')); }
    closeSheet(); toast('Case opened. The seller was notified.'); setTimeout(() => openCase(data), 80);
  },
  dcase: id => openCase(id),
  dsend: async () => {
    const d = S.curCase; if (!d) return; let body = ($('#dmsg') || {}).value.trim(), url = ''; const f = $('#dfile') && $('#dfile').files[0];
    if (!body && !f) return toast('Write a message or add a photo'); busy('#dsend', true, '...');
    if (f) { try { url = (await uploadMedia(f)).url; } catch (e) { busy('#dsend', false, 'Send'); return toast(upErr(e)); } if (!body) body = 'Photo evidence'; }
    const { error } = await sb.rpc('add_dispute_message', { p_dispute: d.id, p_body: body, p_url: url });
    if (error) { busy('#dsend', false, 'Send'); return toast((error.message || 'Could not send').replace(/^.*?:\s*/, '')); } openCase(d.id);
  },
  dres: async () => { const d = S.curCase; if (!d) return; const txt = prompt('How was it resolved? (for example: refund agreed)') ; if (txt === null) return; const { error } = await sb.rpc('set_dispute_status', { p_dispute: d.id, p_status: 'resolved', p_resolution: txt }); if (error) return toast('Could not update'); openCase(d.id); },
  dwith: async () => { const d = S.curCase; if (!d || !confirm('Withdraw this case?')) return; const { error } = await sb.rpc('set_dispute_status', { p_dispute: d.id, p_status: 'closed', p_resolution: '' }); if (error) return toast('Could not update'); openCase(d.id); },
  wlnew: () => sheet(`<h2>New list</h2><div class="fld"><label for="wln">Name</label><input id="wln" maxlength="40" placeholder="Birthday ideas"></div><button class="btn" data-a="wlmake">Create list</button>`),
  wlmake: async () => {
    const name = ($('#wln') || {}).value.trim(); if (!name) return toast('Give your list a name');
    const { data, error } = await sb.from('wishlists').insert({ owner_id: S.user.id, name }).select('id').single(); if (error || !data) return toast('Could not create the list');
    closeSheet(); if (S.wlPending) { const pid = S.wlPending; S.wlPending = null; await sb.from('wishlist_items').insert({ list_id: data.id, product_id: pid }); toast('Added to ' + name); } else { toast('List created'); openLists(); }
  },
  wlopen: id => openWishlist(id),
  wladd: async id => {
    S.wlPending = id; sheet('<h2>Add to list</h2><div class="empty" style="padding:20px">Loading...</div>');
    const { data } = await sb.from('wishlists').select('id,name').eq('owner_id', S.user.id).order('created_at', { ascending: false });
    sheet(`<h2>Add to list</h2>${(data || []).map(l => `<button class="optrow" data-a="wlpick" data-id="${l.id}">${esc(l.name)}</button>`).join('')}<div class="fld" style="margin-top:10px"><label for="wln">Or start a new list</label><input id="wln" maxlength="40" placeholder="List name"></div><button class="btn alt" data-a="wlmake">Create list and add</button>`);
  },
  wlpick: async id => {
    const pid = S.wlPending; if (!pid) return; const { error } = await sb.from('wishlist_items').insert({ list_id: id, product_id: pid });
    closeSheet(); S.wlPending = null; toast(error ? (error.code === '23505' ? 'Already in that list' : 'Could not add') : 'Added to your list');
  },
  wlshare: async () => { const L = S.curList; if (!L) return; const { error } = await sb.from('wishlists').update({ is_shared: !L.is_shared }).eq('id', L.id); if (error) return toast('Could not update'); openWishlist(L.id); },
  wlcopy: async () => { const L = S.curList; if (!L) return; const link = publicBase() + '#w=' + L.id; try { await navigator.clipboard.writeText(link); toast('Link copied'); } catch (e) { prompt('Copy this link', link); } },
  wldel: async () => { const L = S.curList; if (!L || !confirm('Delete this list?')) return; const { error } = await sb.from('wishlists').delete().eq('id', L.id); if (error) return toast('Could not delete'); toast('List deleted'); S.ovStack.pop(); openLists(); },
  cmp: id => openCompare(id),
  cmpsort: id => { S.cmpSort = id; openCompare(S.cmpId); },
  qr: async id => {
    const uid = id === 'me' ? S.user.id : id, link = publicBase() + '#u=' + uid;
    try { await loadQR(); const q = window.qrcode(0, 'M'); q.addData(link); q.make(); S.qrLink = link;
      sheet(`<h2>Profile QR code</h2><div class="qrbox"><img src="${q.createDataURL(6, 2)}" alt="QR code for the profile link"></div><p class="ls" style="text-align:center">Scanning opens the profile. Privacy settings still decide what people can see.</p><div class="row2"><button class="btn alt" data-a="qrcopy">Copy link</button><button class="btn" data-a="qrshare">Share</button></div>`);
    } catch (e) { toast('Could not make the QR code. Check your connection.'); }
  },
  qrcopy: async () => { try { await navigator.clipboard.writeText(S.qrLink); toast('Link copied'); } catch (e) { prompt('Copy this link', S.qrLink); } },
  qrshare: async () => { try { if (navigator.share) await navigator.share({ title: 'KiHelp profile', url: S.qrLink }); else ACT.qrcopy(); } catch (e) {} },
  hlnew: async () => {
    sheet('<h2>New highlight</h2><div class="empty" style="padding:20px">Loading your stories...</div>');
    const { data } = await sb.from('stories').select('id,kind,media_url,text,bg,caption,created_at').eq('user_id', S.user.id).order('created_at', { ascending: false }).limit(60);
    S.hlPool = (data || []).filter(s => s.kind === 'text' || safeUrl(s.media_url)); S.hlSel = new Set();
    paintHlPick();
  },
  hlsel: id => { if (S.hlSel.has(id)) S.hlSel.delete(id); else S.hlSel.add(id); const b = document.querySelector('[data-a="hlsel"][data-id="' + id + '"]'); if (b) b.classList.toggle('on', S.hlSel.has(id)); const c = $('#hlcount'); if (c) c.textContent = S.hlSel.size + ' selected'; },
  hlsave: async () => {
    const title = ($('#hlt') || {}).value.trim(); if (!title) return toast('Name your highlight'); if (!S.hlSel.size) return toast('Choose at least one story');
    const items = S.hlPool.filter(s => S.hlSel.has(s.id)).reverse(); const cover = (items.find(s => safeUrl(s.media_url) && s.kind !== 'video') || items.find(s => safeUrl(s.media_url)) || {}).media_url || null;
    busy('#hlgo', true, '...');
    const { data: h, error } = await sb.from('highlights').insert({ owner_id: S.user.id, title: title.slice(0, 30), cover_url: cover }).select('id').single();
    if (error || !h) { busy('#hlgo', false, 'Save highlight'); return toast('Could not save'); }
    const r = await sb.from('highlight_items').insert(items.map(s => ({ highlight_id: h.id, kind: s.kind || 'photo', media_url: s.media_url || null, text: s.text || null, bg: s.bg || null, caption: s.caption || null })));
    if (r.error) { await sb.from('highlights').delete().eq('id', h.id); busy('#hlgo', false, 'Save highlight'); return toast('Could not save the stories'); }
    closeSheet(); toast('Highlight saved'); S.hls[S.user.id] = undefined; render(true);
  },
  hlopen: async id => {
    const h = ((S.hls[(S.prof && $('#pposts') && S.prof.id) || S.user.id]) || []).find(x => x.id === id) || Object.values(S.hls).flat().find(x => x && x.id === id); S.curHl = h || { id };
    const { data } = await sb.from('highlight_items').select('*').eq('highlight_id', id).order('id', { ascending: true }); S.hlItems = data || [];
    const own = h && Object.entries(S.hls).some(([u, L]) => u === S.user.id && (L || []).some(x => x.id === id));
    sheet(`<h2>${esc((h && h.title) || 'Highlight')}</h2><p class="ls">${S.hlItems.length} story item(s)</p><button class="btn" data-a="hlview">▶ Watch</button>${own ? '<button class="btn alt" data-a="hldel">Delete highlight</button>' : ''}`);
  },
  hlview: () => { const items = (S.hlItems || []).filter(i => safeUrl(i.media_url)).map(i => ({ type: i.kind === 'video' ? 'video' : 'image', url: i.media_url })); if (!items.length) return toast('This highlight has only text stories'); closeSheet(); setTimeout(() => openViewer(items, 0, false), 60); },
  hldel: async () => { const h = S.curHl; if (!h || !confirm('Delete this highlight?')) return; const { error } = await sb.from('highlights').delete().eq('id', h.id).eq('owner_id', S.user.id); if (error) return toast('Could not delete'); closeSheet(); S.hls[S.user.id] = undefined; render(true); toast('Highlight deleted'); },
  savedraft: () => { S.asDraft = true; ACT.publishpost(); },
  dfrow: id => { const d = (S.dfts || []).find(x => x.id === id); if (!d) return; S.curDraft = d; sheet(`<h2>${d.publish_at ? 'Scheduled post' : 'Draft'}</h2><p style="white-space:pre-wrap">${esc((d.content || 'Photo or video post').slice(0, 300))}</p><button class="btn" data-a="dfnow">Publish now</button><div class="fld" style="margin-top:10px"><label for="dfw">${d.publish_at ? 'Change the time' : 'Schedule it'}</label><input type="datetime-local" id="dfw"></div><button class="btn alt" data-a="dfsched">Set time</button><button class="btn alt" style="margin-top:8px" data-a="dfdel">Delete</button>`); },
  dfnow: async () => { const d = S.curDraft; if (!d) return; const { error } = await sb.rpc('publish_draft_now', { p_draft: d.id }); if (error) return toast('Could not publish'); closeSheet(); toast('Published'); try { await loadFeed(); } catch (e) {} openDrafts(); },
  dfsched: async () => { const d = S.curDraft, v = ($('#dfw') || {}).value; if (!d || !v) return toast('Pick a date and time'); const t = new Date(v); if (isNaN(t) || t.getTime() < Date.now() + 60000) return toast('Pick a time at least a minute from now'); const { error } = await sb.from('post_drafts').update({ publish_at: t.toISOString() }).eq('id', d.id); if (error) return toast('Could not schedule'); closeSheet(); toast('Scheduled'); openDrafts(); },
  dfdel: async () => { const d = S.curDraft; if (!d || !confirm('Delete this draft?')) return; const { error } = await sb.from('post_drafts').delete().eq('id', d.id); if (error) return toast('Could not delete'); closeSheet(); openDrafts(); },
  delacct: () => sheet(`<h2>Delete your account</h2><p>Your profile and posts are hidden right away. After <b>30 days</b> everything is permanently deleted: posts, comments, messages, stories, videos and settings.</p>
    <p class="ls" style="margin:8px 0">Changed your mind? Log in any time during those 30 days and tap Cancel deletion. If you own a group, transfer ownership first.</p>
    <div class="fld"><label for="dtx">Type DELETE to confirm</label><input id="dtx" autocomplete="off" autocapitalize="characters"></div>
    <button class="btn" style="background:var(--coral);color:#fff" id="dbtn" data-a="delgo">Delete my account in 30 days</button>`),
  delgo: async () => {
    if ((($('#dtx') || {}).value || '').trim() !== 'DELETE') return toast('Type DELETE to confirm');
    busy('#dbtn', true, '...'); const { error } = await sb.rpc('request_account_deletion');
    if (error) { busy('#dbtn', false, 'Delete my account in 30 days'); return toast('Could not start the deletion. Try again.'); }
    closeSheet(); toast('Your account is hidden and will be deleted in 30 days. Log in to cancel.'); S.noConfirmLogout = true; ACT.logout();
  },
  delcancel: async () => { const { error } = await sb.rpc('cancel_account_deletion'); if (error) return toast('Could not cancel'); if (S.profile) S.profile.delete_after = null; closeSheet(); toast('Welcome back. Your account is safe.'); },
  mmode: id => { S.mmode = id; render(true); },
  openorders: () => { S.otab = 'buy'; openOrders(); },
  rfqhub: () => { S.rtab = 'mine'; openRfqHub(); },
  smode: (id, el) => { if (!S.sellModes) S.sellModes = new Set(['retail']); if (S.sellModes.has(id)) { if (S.sellModes.size > 1) S.sellModes.delete(id); } else S.sellModes.add(id); document.querySelectorAll('#smodes .chip').forEach(b => b.classList.toggle('on', S.sellModes.has(b.dataset.id))); },
  listing: id => {
    const l = S.products.find(x => x.id == id); if (!l) return;
    const mine = l.sid === S.user.id, tiers = l.tiers || [], out = l.stock != null && l.stock <= 0;
    const priceMain = (l.pmin != null && l.pmax != null) ? fmt(l.pmin, l.cur) + ' – ' + fmt(l.pmax, l.cur) : fmt(l.price, l.cur) + (l.opt === 'bulk' ? ' / unit' : '');
    const info = { fixed: 'The seller set one price.', negotiable: 'Price can be discussed. Send an offer in chat.', auction: 'Bidding opens soon. For now, message the seller.', bulk: 'Larger orders get a lower price each, see the quantity prices.' }[l.opt] || '';
    const rows = [l.cond && ['Condition', cap(l.cond)], l.brand && ['Brand', l.brand], l.model && ['Model', l.model], l.origin && ['Made in or ships from', l.origin], (l.moq || 1) > 1 && ['Minimum order', l.moq + ' items'], l.stock != null && ['In stock', l.stock > 0 ? l.stock : 'Out of stock'], l.prep != null && ['Preparation', l.prep + ' day' + (l.prep === 1 ? '' : 's')], l.sample != null && ['Sample price', fmt(l.sample, l.cur)]].filter(Boolean);
    Object.entries(l.attrs || {}).forEach(([k, v]) => rows.push([k, v]));
    const modes = (l.modes || ['retail']).map(m => ({ retail: 'Retail', wholesale: 'Wholesale', custom: 'Custom-made' })[m]).filter(Boolean);
    const canBuy = !mine && !out && l.kind !== 'rental' && (l.opt === 'fixed' || l.opt === 'bulk' || l.opt === 'negotiable');
    if (!mine) { try { sb.rpc('track_view', { p_product: l.id }).then(() => {}, () => {}); } catch (e) {} }
    sheet(`<div class="dm">${l.media ? media(l.media, '') : `<div class="ph" style="--h:${l.h}"></div>`}</div>
      <h2>${esc(l.title)}</h2><div class="big">${priceMain}</div>
      ${tiers.length ? `<div class="tiers"><b>Quantity prices</b>${tiers.map(t => `<div><span>${t.min_qty}+ items</span><b>${fmt(t.price, l.cur)} each</b></div>`).join('')}</div>` : ''}
      ${l.at ? `<div class="ls">Posted ${esc(fmtDate(l.at))}</div>` : ''}
      <div class="dots" style="margin:6px 0">${modes.map(m => `<span class="pbadge">${m}</span>`).join('')}</div>
      <div class="note"><b>${OPT[l.opt] || esc(l.opt)}.</b> ${info}</div>
      ${rows.length ? `<div class="specs">${rows.map(([k, v]) => `<div><span>${esc(k)}</span><b>${esc(String(v))}</b></div>`).join('')}</div>` : ''}
      <p style="white-space:pre-wrap">${esc(l.desc)}</p>
      <button class="sel" data-a="store" data-id="${l.sid}" style="display:flex;gap:10px;align-items:center;text-align:start;width:100%">${avOf(l.sid, 36)}<div><b>${esc(l.who)}</b> <small>· Visit store</small><div class="ls" id="selrate">${esc(l.cat)}</div></div></button>
      ${mine ? `<button class="btn" data-a="boost" data-id="${l.id}">🚀 Promote this listing</button><button class="btn alt" data-a="sold" data-id="${l.id}">Mark as sold</button><button class="btn alt red" data-a="pdellist" data-id="${l.id}">🗑️ Delete listing</button>` : `${!mine && l.kind === 'rental' ? `<div class="note"><b>${fmt(l.rentDay || 0, l.cur)} per day</b> · refundable deposit ${fmt(l.deposit || 0, l.cur)}. Rent and deposit are held safely until the item comes back.</div><button class="btn" data-a="rentreq" data-id="${l.id}">📅 Request to rent</button>` : ''}${canBuy ? `<button class="btn" data-a="buynow" data-id="${l.id}">Buy now</button><button class="btn alt" data-a="cartadd" data-id="${l.id}">🛒 Add to cart</button>` : ''}
        ${l.opt === 'negotiable' ? `<button class="btn alt" data-a="offer" data-id="${l.id}">Make an offer</button>` : ''}${l.opt === 'auction' ? `<button class="btn alt" data-a="bid" data-id="${l.id}">Place bid</button>` : ''}
        ${out ? '<div class="note">Out of stock. You can still message the seller.</div>' : ''}
        <div class="row2"><button class="btn alt" data-a="rfqfor" data-id="${l.id}">Request a quote</button><button class="btn alt" data-a="msgseller" data-id="${l.id}">Contact seller</button></div>
        <button class="btn alt" data-a="save" data-id="${l.id}">${S.saved.has(l.id) ? 'Saved' : 'Save'}</button>
        <div class="row2">${l.lat != null ? `<button class="btn alt" data-a="viewmap" data-id="${l.id}">📍 View on map</button>` : ''}<button class="btn alt" data-a="wladd" data-id="${l.id}">💝 Add to list</button><button class="btn alt" data-a="cmp" data-id="${l.id}">⚖️ Compare similar</button></div>
        <button class="btn alt" data-a="pwatch" data-id="${l.id}">${S.watch.has(l.id) ? '🔕 Stop watching' : '🔔 Watch price and stock'}</button>`}`);
    if (!mine) sb.rpc('seller_stats', { p_seller: l.sid }).then(({ data }) => { const r = data && data[0], el = $('#selrate'); if (el && r && r.reviews > 0) el.textContent = '★ ' + r.avg_rating + ' · ' + r.reviews + ' review' + (r.reviews === 1 ? '' : 's') + ' · ' + l.cat; });
  },
  buynow: id => { const l = S.products.find(x => x.id == id); if (!l) return; if (l.stock != null && l.stock < (l.moq || 1)) return toast('Not enough stock'); S.buy = { id: l.id, qty: Math.max(1, l.moq || 1) }; paintBuy(); },
  bqty: id => { const B = S.buy, l = B && S.products.find(x => x.id == B.id); if (!l) return; const min = l.moq || 1, max = l.stock != null ? l.stock : 100000; B.qty = Math.min(max, Math.max(min, B.qty + (+id))); paintBuy(); },
  bgo: async () => {
    const B = S.buy; if (!B) return; busy('#bgo', true, '...');
    const { data: newOrder, error } = await sb.rpc('place_order', { p_product: B.id, p_qty: B.qty, p_address: ($('#bad') || {}).value || '', p_country: ($('#bco') || {}).value || '', p_note: ($('#bno') || {}).value || '' });
    if (error) { busy('#bgo', false, 'Place order'); return toast((error.message || 'Could not place order').replace(/^.*?:\s*/, '')); }
    closeSheet(); S.buy = null; try { await loadProducts(); } catch (e) {} S.curOrder = newOrder; S.otab = 'buy'; setTimeout(() => sheet('<h2>Order placed ✔</h2><p>The seller was notified. Want a nearby courier to bring it to you?</p><button class="btn" data-a="dpick">🚚 Add delivery now</button><button class="btn alt" data-a="goorders">Not now, see my orders</button>'), 80);
  },
  otab: id => { S.otab = id; openOrders(); },
  ord: id => openOrder(id),
  ordset: async (id, el) => {
    const s = el.dataset.s; if (!S.curOrder || !s) return;
    if (s === 'canceled' && !confirm('Cancel this order?')) return;
    const { error } = await sb.rpc('set_order_status', { p_order: S.curOrder, p_status: s });
    if (error) return toast((error.message || 'Could not update').replace(/^.*?:\s*/, ''));
    closeSheet(); toast('Order ' + (ST[s] || s).toLowerCase()); openOrders();
  },
  review: () => { S.stars = 5; S.rtags = []; paintReview(); },
  rstar: id => { S.stars = +id; paintReview(); },
  rsub: async () => {
    const body = ($('#rvb') || {}).value || '';
    const { error } = await sb.rpc('submit_review', { p_order: S.curOrder, p_rating: S.stars || 5, p_body: body, p_tags: S.rtags || [] });
    if (error) return toast((error.message || 'Could not save').replace(/^.*?:\s*/, ''));
    closeSheet(); toast('Thanks for your review');
  },
  msgu: id => { closeSheet(); openThread(id); },
  rtab: id => { S.rtab = id; openRfqHub(); },
  rfqnew: () => rfqForm(),
  rfqfor: id => { const l = S.products.find(x => x.id == id); if (!l) return; closeSheet(); setTimeout(() => rfqForm({ title: 'Quote for: ' + l.title, qty: Math.max(l.moq || 1, 10), cat: l.cat, desc: 'About the listing "' + l.title + '"' }), 60); },
  rfqsave: async () => {
    const title = $('#rt').value.trim(), qty = parseInt($('#rq').value, 10);
    if (title.length < 3) return toast('Describe what you need'); if (!(qty >= 1)) return toast('Add a quantity');
    busy('#rgo', true, '...');
    const { error } = await sb.from('rfqs').insert({ buyer_id: S.user.id, title, qty, category: $('#rc').value, description: $('#rd').value.trim() || null, dest_country: $('#rco').value.trim() || null, dest_city: $('#rci').value.trim() || null, needed_by: $('#rn').value || null });
    if (error) { busy('#rgo', false, 'Send request'); return toast('Could not send'); }
    closeSheet(); toast('Request sent. Suppliers can now answer.'); S.rtab = 'mine'; openRfqHub();
  },
  rfq: id => openRfq(id),
  rfqclose: async id => { const { error } = await sb.from('rfqs').update({ status: 'closed' }).eq('id', id).eq('buyer_id', S.user.id); if (error) return toast('Could not close'); closeSheet(); toast('Request closed'); openRfqHub(); },
  offsub: async id => {
    const p = parseFloat($('#op').value); if (!(p >= 0)) return toast('Add your price each');
    busy('#ogo', true, '...');
    const { error } = await sb.rpc('submit_offer', { p_rfq: id, p_price: p, p_currency: $('#ocu').value, p_qty: parseInt($('#oq').value, 10) || 1, p_lead: parseInt($('#ol').value, 10) || 0, p_valid: $('#ov').value || null, p_note: $('#on').value || '' });
    if (error) { busy('#ogo', false, 'Send offer'); return toast((error.message || 'Could not send').replace(/^.*?:\s*/, '')); }
    closeSheet(); toast('Offer sent to the buyer');
  },
  ofacc: id => { S.accOffer = id; sheet(`<h2>Accept this offer</h2><p class="ls">An order is created and the supplier is told. Payment is arranged with the supplier.</p><div class="fld"><label for="bad">Delivery address</label><textarea id="bad" maxlength="300" placeholder="Area, city, landmark"></textarea></div><div class="fld"><label for="bco">Country</label><input id="bco" maxlength="60"></div><button class="btn" id="bgo" data-a="ofaccgo">Confirm order</button>`); },
  ofaccgo: async () => {
    busy('#bgo', true, '...');
    const { error } = await sb.rpc('accept_offer', { p_offer: S.accOffer, p_address: ($('#bad') || {}).value || '', p_country: ($('#bco') || {}).value || '' });
    if (error) { busy('#bgo', false, 'Confirm order'); return toast((error.message || 'Could not accept').replace(/^.*?:\s*/, '')); }
    closeSheet(); toast('Order created from the quotation'); S.otab = 'buy'; openOrders();
  },
  gview: (id, el) => { const p = findPost(id); if (p) openViewer(p.media, +el.dataset.i || 0, p.dl); },
  ptab: id => { if ($('#pposts') && S.prof) { S.prof.tab = id; paintProfile(); } else { S.mtab = id; render(true); } },
  editprofile: () => {
    const p = S.profile || {}, L = Array.isArray(p.links) ? p.links : []; S.bannerDraft = null;
    sheet(`<h2>Edit profile</h2>
      <div class="fld"><label>Banner</label><label class="up"><input type="file" id="bfile" accept="image/*" hidden><span id="bprev">${I.plus}</span>Change banner</label></div>
      <div class="fld">${uploadField('image/*', 'Change profile photo')}</div>
      <div class="fld"><label for="pn">Name</label><input id="pn" maxlength="50" value="${esc(p.display_name || '')}"></div>
      <div class="fld"><label for="pu">Username</label><div style="display:flex;align-items:center;gap:6px"><span class="lbl">@</span><input id="pu" maxlength="20" autocapitalize="none" autocomplete="off" value="${esc(p.username || '')}" placeholder="yourname"></div><div class="ls" style="margin-top:4px">3 to 20 letters, numbers or underscores</div></div>
      <div class="fld"><label for="pc">Country</label><input id="pc" maxlength="50" value="${esc(p.country || '')}"></div>
      <div class="fld"><label for="pb">About you</label><textarea id="pb" maxlength="300">${esc(p.bio || '')}</textarea></div>
      <div class="fld"><label for="psl">Shop location (optional)</label><input id="psl" maxlength="80" placeholder="Where you ship from" value="${esc(p.shop_location || '')}"></div>
      <div class="fld"><label for="psp">Shop policies (optional)</label><textarea id="psp" maxlength="500" placeholder="Returns, delivery times, payment terms">${esc(p.shop_policy || '')}</textarea></div>
      <div class="fld"><label>Links in your bio (up to 3)</label>${[0, 1, 2].map(i => `<div class="lkrow"><input id="lk${i}l" maxlength="30" placeholder="Label" value="${esc((L[i] && L[i].label) || '')}"><input id="lk${i}u" maxlength="200" inputmode="url" placeholder="https://" value="${esc((L[i] && L[i].url) || '')}"></div>`).join('')}</div>
      <button class="btn" id="profbtn" data-a="saveprofile">Save</button>`);
    bindUpload({ edit: true, ratio: '1:1' });
    const bf = $('#bfile');
    if (bf) bf.onchange = async () => {
      let f = bf.files[0]; if (!f) return; f = (await editImage(f, { ratio: '3:1' })) || f;
      S.bannerDraft = { file: f, prev: URL.createObjectURL(f) }; const bp = $('#bprev'); if (bp) bp.innerHTML = `<img src="${S.bannerDraft.prev}" alt="" style="width:56px;height:56px;border-radius:10px;object-fit:cover">`;
    };
  },
  saveprofile: async () => {
    const uname = $('#pu').value.trim().toLowerCase().replace(/^@/, '');
    if (uname && !/^[a-z0-9_]{3,20}$/.test(uname)) return toast('Username: 3 to 20 letters, numbers or _');
    const links = [];
    for (let i = 0; i < 3; i++) {
      const l = $('#lk' + i + 'l').value.trim().slice(0, 30); let u = $('#lk' + i + 'u').value.trim(); if (!u) continue;
      if (!/^https?:\/\//i.test(u)) u = 'https://' + u; u = u.replace(/^http:\/\//i, 'https://');
      if (!/^https:\/\/[^\s.]+\.[^\s]{2,}$/i.test(u)) return toast('Link ' + (i + 1) + ' does not look right');
      links.push({ label: l, url: u.slice(0, 200) });
    }
    busy('#profbtn', true, (S.draft || S.bannerDraft) ? 'Uploading...' : '...');
    const row = { username: uname || null, display_name: $('#pn').value.trim().slice(0, 50) || 'Member', country: $('#pc').value.trim().slice(0, 50) || null, bio: $('#pb').value.trim().slice(0, 300) || null, shop_location: $('#psl').value.trim().slice(0, 80) || null, shop_policy: $('#psp').value.trim().slice(0, 500) || null, links };
    try {
      if (S.draft) row.avatar_url = (await uploadMedia(S.draft.file)).url;
      if (S.bannerDraft) row.banner_url = (await uploadMedia(S.bannerDraft.file)).url;
    } catch (e) { busy('#profbtn', false, 'Save'); return toast(upErr(e)); }
    const { error } = await sb.from('profiles').update(row).eq('id', S.user.id);
    if (error) { busy('#profbtn', false, 'Save'); return toast(error.code === '23505' ? 'That username is taken' : error.code === '23514' ? 'That username or link is not allowed' : 'Could not save'); }
    S.profile = { ...S.profile, ...row }; S.pf[S.user.id] = S.profile; closeSheet(); render(true); toast('Saved');
  },
  create: () => sheet(`<h2>Create</h2><div class="cgrid">
    <button class="ccard" data-a="cnew" data-id="live"><span>🔴</span><b>Live streaming</b><small>Broadcast now</small></button>
    <button class="ccard" data-a="cnew" data-id="video"><span>🎬</span><b>Video</b><small>Short video</small></button>
    <button class="ccard" data-a="cnew" data-id="event"><span>📅</span><b>Event</b><small>Plan a meetup</small></button>
    <button class="ccard" data-a="cnew" data-id="sell"><span>🛍️</span><b>Sell</b><small>Retail or wholesale</small></button>
    <button class="ccard" data-a="cnew" data-id="rfq"><span>📨</span><b>Request a quote</b><small>Ask suppliers</small></button></div>
    <p class="ls" style="margin-top:12px">To write a post, use "What's on your mind?" on Home.</p>`),
  cnew: id => { closeSheet(); setTimeout(() => { const f = { video: ACT.vupload, live: ACT.golive, sell: ACT.sell, rfq: ACT.rfqnew, event: ACT.enew }[id]; if (f) f(); }, 60); },
  avview: id => { const p = S.pf[id], url = safeUrl(p && p.avatar_url); if (url) openViewer([{ type: 'image', url }], 0, false); else toast('No profile photo yet'); },
  xpand: (id, el) => { const t = el.previousElementSibling; if (!t) return; if (t.classList.contains('open')) { t.classList.remove('open'); if (t.dataset.xk) S.xp.delete(t.dataset.xk); el.textContent = 'See more'; } else { t.classList.add('open'); if (t.dataset.xk) S.xp.add(t.dataset.xk); el.textContent = 'See less'; } },
  sgdismiss: id => { S.suggest = (S.suggest || []).filter(p => p.id !== id); render(true); },
  sgall: () => openSearch(),
  tglsave: () => { S.liveSave = !S.liveSave; const b = $('#lvsave'); if (b) { b.classList.toggle('on', S.liveSave); b.setAttribute('aria-checked', String(S.liveSave)); } },
  mylives: () => openMyLives(),
  lvrow: id => {
    const s = (S.myLives || []).find(x => x.id === id); if (!s) return; const has = s.replay_parts > 0 && s.status !== 'live';
    sheet(`<h2>${esc(s.title || 'Live')}</h2><div class="ls" style="margin:-6px 0 8px">${esc(new Date(s.started_at).toLocaleString())}</div>
      ${has ? `<button class="optrow" data-a="lvplay" data-id="${s.id}">▶ Watch the saved live</button><div class="ls" style="padding:4px 0">Expires ${esc(new Date(lvExp(s)).toLocaleDateString())}. Download it before then if you want to keep it.</div><div class="dots">${Array.from({ length: Math.min(s.replay_parts, 12) }, (_, i) => `<a class="chip" href="${replayUrl(s, i)}" download target="_blank" rel="noopener">⬇ Part ${i + 1}</a>`).join('')}</div><button class="optrow" data-a="lvshare" data-id="${s.id}">${s.replay_public ? '🔒 Make it private again' : '🌍 Share it on my profile'}</button><button class="optrow red" data-a="lvdelrep" data-id="${s.id}">Delete the saved video</button>` : '<div class="ls" style="padding:6px 0">No saved video for this live.</div>'}
      ${s.status === 'live' ? '' : `<button class="optrow red" data-a="lvdel" data-id="${s.id}">Delete this live completely</button>`}`);
  },
  lvplay: id => { const s = (S.myLives || []).find(x => x.id === id); if (s) { closeSheet(); openReplay(s); } },
  lvshare: async id => {
    const s = (S.myLives || []).find(x => x.id === id); if (!s) return; closeSheet();
    const { error } = await sb.rpc('set_replay_public', { p_stream: id, p_public: !s.replay_public });
    if (error) return toast('Could not update'); toast(s.replay_public ? 'Now private' : 'Shared on your profile'); openMyLives();
  },
  lvdelrep: async id => {
    const s = (S.myLives || []).find(x => x.id === id); if (!s) return; closeSheet();
    if (!confirm('Delete the saved video of this live? This cannot be undone.')) return;
    await wipeReplayFiles(s); const { error } = await sb.rpc('clear_live_replay', { p_stream: id });
    if (error) return toast('Could not delete'); toast('Saved video deleted'); openMyLives();
  },
  lvdel: async id => {
    const s = (S.myLives || []).find(x => x.id === id); if (!s) return; closeSheet();
    if (!confirm('Delete this live and its saved video? This cannot be undone.')) return;
    await wipeReplayFiles(s); const { error } = await sb.rpc('remove_live', { p_stream: id });
    if (error) return toast('Could not delete'); toast('Live deleted'); openMyLives();
  },
  golive: () => openGoLive(),
  lvstart: () => startLive(),
  livewatch: (id, el) => { closeLiveFeed(); watchLive(id, el.dataset.h); },
  lvleave: () => leaveLive(),
  lvend: async () => {
    const L = S.live; if (!L || L.role !== 'host') return; if (!confirm('End your live now?')) return;
    const secs = Math.floor((Date.now() - L.started) / 1000), peak = Math.max(L.peak || 0, L.viewers || 0);
    let saved = 0; if (L.rec) { toast('Saving your live...'); try { saved = (await finishReplayRecording(L)) || 0; } catch (e) {} }
    try { await sb.rpc('live_ping', { p_stream: L.id, p_viewers: peak }); await sb.rpc('end_live'); } catch (e) {}
    await leaveLive(); toast('Live ended: ' + Math.floor(secs / 60) + ':' + String(secs % 60).padStart(2, '0') + ', up to ' + peak + ' watching' + (saved ? '. Saved to My lives' : ''));
  },
  lvsend: async () => {
    const L = S.live, i = $('#lvi'); if (!L || !i) return; const t = i.value.trim(); if (!t) return; i.value = '';
    const { error } = await sb.from('live_messages').insert({ stream_id: L.id, user_id: S.user.id, body: t.slice(0, 200) });
    if (error) { i.value = t; return toast(error.code === '42501' ? (L.mode === 'followers' ? 'Only followers can chat in this live' : 'Slow mode is on. Wait a few seconds.') : 'Message not sent'); }
  },
  lvheart: () => { const L = S.live; if (!L || Date.now() - lastHeart < 150) return; lastHeart = Date.now(); floatHeart(); try { L.ch.send({ type: 'broadcast', event: 'heart', payload: {} }); } catch (e) {} },
  lvgift: () => { const L = S.live; if (L && L.role === 'viewer') openGift(L.host, 'profile', null); },
  lvmenu: () => { const L = S.live; if (L) sheet(`<h2>${esc(nameOf(L.host))}</h2><button class="optrow red" data-a="lvrpt">Report this live</button>`); },
  lvrpt: () => { const L = S.live; if (L) { closeSheet(); openReport('user', L.host, L.host); } },
  lvmsg: id => { const L = S.live; if (!L || L.role !== 'host' || id === S.user.id) return; sheet(`<h2>${esc(nameOf(id))}</h2><button class="optrow red" data-a="lvban" data-id="${id}">Remove from this live</button>`); },
  lvban: async id => {
    const L = S.live; if (!L) return; closeSheet();
    const { error } = await sb.rpc('ban_live_viewer', { p_stream: L.id, p_user: id });
    if (error) return toast('Could not remove this person');
    try { L.ch.send({ type: 'broadcast', event: 'kick', payload: { uid: id } }); } catch (e) {} toast('Removed from your live');
  },
  call: (id, el) => startCall(id, el.dataset.k),
  caccept: () => acceptCall(),
  cdecline: () => declineCall(),
  cend: () => hangup(),
  cmute: (id, el) => { const c = S.call; if (!c) return; const t = c.local.getAudioTracks(), on = !(t[0] && t[0].enabled); t.forEach(x => { x.enabled = on; }); el.classList.toggle('off', !on); },
  ccam: (id, el) => { const c = S.call; if (!c) return; const t = c.local.getVideoTracks(), on = !(t[0] && t[0].enabled); t.forEach(x => { x.enabled = on; }); el.classList.toggle('off', !on); },
  cflip: () => flipCamera(),
  pushon: async () => {
    try { await enablePush(); S.pushOffer = false; toast('Notifications are on'); }
    catch (e) { toast(e && e.message === 'denied' ? 'Notifications are blocked. Allow them in your browser settings.' : 'Could not turn on notifications'); }
    if ($('#pushrow')) paintPushRow(); else afterBg();
  },
  pushoff: async () => { try { await removeDevicePush(); toast('Notifications are off on this device'); } catch (e) { toast('Could not turn them off'); } paintPushRow(); },
  prefset: async (id, el) => { const k = el.dataset.v; await savePref(k, !(S.prefs && S.prefs[k])); paintPushRow(); },
  notifx: () => { store.set('kihelp.notifDismissed', '1'); render(true); },
  gift: (id, el) => openGift(id, el.dataset.t, el.dataset.i),
  giftsel: id => { S.giftSel = id; paintGiftSheet(); },
  giftqty: id => { S.giftQty = +id; paintGiftSheet(); },
  giftsend: async () => {
    const T = S.giftTo, g = S.gifts && S.gifts.find(x => x.id === S.giftSel); if (!T || !g) return;
    busy('#giftgo', true);
    const { data, error } = await sb.rpc('send_gift', { p_receiver: T.uid, p_gift: g.id, p_qty: S.giftQty, p_target_type: T.tType, p_target_id: T.tId ? String(T.tId) : null });
    if (error) {
      busy('#giftgo', false); const m = error.message || '';
      if (/enough coins/i.test(m)) { toast('Not enough coins'); openCoins(); } else toast(/yourself/i.test(m) ? 'You cannot send a gift to yourself' : 'Could not send the gift');
      return;
    }
    if (S.wallet) S.wallet.coins = data;
    closeSheet(); giftBurst(g.emoji, S.giftQty); toast('Sent ' + g.emoji + ' x' + S.giftQty + ' to ' + nameOf(T.uid));
  },
  coins: () => openCoins(),
  claim: async () => {
    const { data, error } = await sb.rpc('claim_test_coins');
    if (error) return toast(/later/i.test(error.message || '') ? 'You already claimed today' : 'Could not claim coins');
    if (S.wallet) S.wallet.coins = data; toast('50 coins added'); openCoins();
  },
  wallet: () => openWallet(),
  vspeed: () => {
    const r = [1, 1.5, 2, 0.5], i = r.indexOf(S.rate); S.rate = r[(i + 1) % r.length];
    document.querySelectorAll('.vid video').forEach(v => { v.playbackRate = S.rate; });
    document.querySelectorAll('.vspd').forEach(b => { b.textContent = S.rate + 'x'; });
    toast('Speed ' + S.rate + 'x');
  },
  accounts: () => openAccounts(),
  accswitch: id => switchAccount(id),
  accrm: id => { if (!confirm('Remove this account from this device? You can log in again later.')) return; putAccounts(getAccounts().filter(x => x.id !== id)); openAccounts(); },
  accadd: () => { if (getAccounts().length >= 5) return toast('You can add up to 5 accounts'); closeSheet(); S.addHint = ''; startAddAccount(); },
  authcancel: () => { hideAuth(); },
  logoutall: async () => {
    if (!confirm('Log out of all accounts on this device?')) return;
    S.switching = true;
    for (const a of getAccounts()) { try { const r = await sb.auth.refreshSession({ refresh_token: a.rt }); if (r.data && r.data.session) await sb.auth.signOut({ scope: 'local' }); } catch (e) {} }
    S.switching = false; putAccounts([]); closeSheet(); resetSession();
  },
  delacct_old: () => sheet(`<h2>Delete your account</h2><p>This permanently deletes your profile, posts, comments, messages, stories, videos and settings. It cannot be undone.</p>
    <p class="ls" style="margin:8px 0">If you own a group, transfer ownership first. Groups you own are deleted with your account. Photos and videos you uploaded may stay in storage for a short time before they are cleaned up.</p>
    <div class="fld"><label for="dtx">Type DELETE to confirm</label><input id="dtx" autocomplete="off" autocapitalize="characters"></div>
    <button class="btn" style="background:var(--coral);color:#fff" id="dbtn" data-a="delgo">Delete my account</button>`),
  delgo_old: async () => {
    if ((($('#dtx') || {}).value || '').trim() !== 'DELETE') return toast('Type DELETE to confirm');
    busy('#dbtn', true, '...'); const id = S.user.id;
    const { error } = await sb.rpc('delete_my_account');
    if (error) { busy('#dbtn', false, 'Delete my account'); return toast('Could not delete the account. If you own a group, transfer it first.'); }
    S.switching = true; try { await sb.auth.signOut({ scope: 'local' }); } catch (e) {} S.switching = false;
    putAccounts(getAccounts().filter(x => x.id !== id)); closeSheet(); $('#over').innerHTML = '';
    const next = getAccounts()[0];
    if (next) { clearUserState(); switchAccount(next.id); } else resetSession();
    toast('Your account was deleted');
  },
  legal: id => openLegal(id),
  legalx: () => { const l = $('#legal'); l.classList.remove('open'); l.innerHTML = ''; },
  rep: (id, el) => { closeSheet(); openReport(el.dataset.t, id, el.dataset.o); },
  rreason: id => { if (!S.report) return; S.report.reason = id; document.querySelectorAll('#rr .optrow').forEach(b => b.classList.toggle('sel', b.dataset.id === id)); },
  rsubmit: async () => {
    const r = S.report; if (!r) return; if (!r.reason) return toast('Choose a reason');
    busy('#rsend', true, '...');
    const { error } = await sb.from('reports').insert({ reporter_id: S.user.id, target_type: r.type, target_id: r.id, target_user_id: r.owner || null, reason: r.reason, details: ($('#rd').value || '').trim() || null });
    if (error) { busy('#rsend', false, 'Send report'); return toast(error.code === '23505' ? 'You already reported this' : 'Could not send the report'); }
    closeSheet(); S.report = null; toast('Thank you. We will review your report.');
  },
  vmore_old: id => { const v = S.videos.find(x => x.id === id); if (!v) return; sheet(`<h2>Video</h2><button class="optrow red" data-a="rep" data-t="video" data-id="${v.id}" data-o="${v.uid}">Report video</button><button class="optrow red" data-a="block" data-id="${v.uid}">Block ${esc(nameOf(v.uid))}</button>`); },
  install: async () => {
    if (isStandalone()) return toast('KiHelp is already installed');
    if (deferredInstall) { deferredInstall.prompt(); try { await deferredInstall.userChoice; } catch (e) {} deferredInstall = null; render(true); return; }
    sheet(`<h2>Install KiHelp</h2>${isIOS ? '<p>1. Tap the <b>Share</b> button in Safari.<br>2. Scroll down and tap <b>Add to Home Screen</b>.<br>3. Tap <b>Add</b>.</p><p class="ls" style="margin-top:10px">On iPhone, this only works in Safari.</p>' : '<p>1. Open your browser menu (the three dots).<br>2. Tap <b>Install app</b> or <b>Add to Home screen</b>.<br>3. Tap <b>Install</b>.</p>'}<button class="btn" data-a="close" style="margin-top:14px">Got it</button>`);
  },
  instx: () => { store.set('kihelp.installDismissed', '1'); render(true); },
  reload: () => location.reload(),
  groups: () => openGroups(),
  events: () => openEvents(),
  gtab0: id => { S.gtab = id; openGroups(); },
  gopen: id => openGroup(id, 'groups'),
  gnew: () => groupForm(null),
  gpriv: id => { S.gdraftPriv = id; document.querySelectorAll('#gps button').forEach(b => b.classList.toggle('on', b.dataset.id === id)); const d = $('#gpd'); if (d) d.textContent = id === 'private' ? 'People must ask to join and an admin approves them.' : 'Anyone can find and join this group.'; },
  gcreate: async () => {
    const name = $('#gnn').value.trim(); if (name.length < 1) return toast('Give your group a name');
    busy('#gnbtn', true, '...'); let avatar = null;
    try { if (S.draft) avatar = (await uploadMedia(S.draft.file)).url; } catch (e) { busy('#gnbtn', false, 'Create group'); return toast(upErr(e)); }
    const { data, error } = await sb.rpc('create_group', { p_name: name, p_desc: $('#gnd').value.trim(), p_privacy: S.gdraftPriv, p_avatar: avatar });
    if (error || !data) { busy('#gnbtn', false, 'Create group'); return toast('Could not create the group'); }
    closeSheet(); S.myGroups = null; toast('Group created'); openGroup(data, 'groups');
  },
  gsave: async () => {
    const G = S.g; if (!G) return; const name = $('#gnn').value.trim(); if (!name) return toast('Give your group a name');
    busy('#gnbtn', true, '...'); const row = { name, description: $('#gnd').value.trim() || null, privacy: S.gdraftPriv };
    try { if (S.draft) row.avatar_url = (await uploadMedia(S.draft.file)).url; } catch (e) { busy('#gnbtn', false, 'Save changes'); return toast(upErr(e)); }
    const { error } = await sb.from('groups').update(row).eq('id', G.id);
    if (error) { busy('#gnbtn', false, 'Save changes'); return toast('Could not save the group'); }
    closeSheet(); S.myGroups = null; toast('Group updated'); loadGroup(G.id);
  },
  gback: () => { if (layers().length) history.back(); else legacyBack(); },
  gtab: id => { if (S.g) { S.g.tab = id; paintGroup(); } },
  gjoin: async () => {
    const G = S.g; if (!G || !G.row) return;
    const { error } = await sb.from('group_members').insert({ group_id: G.id, user_id: S.user.id, role: 'member', status: G.row.privacy === 'public' ? 'active' : 'pending' });
    if (error) return toast('Could not join this group');
    S.myGroups = null; toast(G.row.privacy === 'public' ? 'You joined the group' : 'Request sent'); G.tab = 'chat'; loadGroup(G.id);
  },
  gcancel: async () => {
    const G = S.g; if (!G) return; if (!confirm('Cancel your request to join?')) return;
    const { error } = await sb.from('group_members').delete().eq('group_id', G.id).eq('user_id', S.user.id);
    if (error) return toast('Could not cancel'); S.myGroups = null; loadGroup(G.id);
  },
  gleave: async () => {
    const G = S.g; if (!G) return; closeSheet(); if (!confirm('Leave this group?')) return;
    const { error } = await sb.from('group_members').delete().eq('group_id', G.id).eq('user_id', S.user.id);
    if (error) return toast('Could not leave the group'); S.myGroups = null; toast('You left the group'); ACT.gback();
  },
  gdel: async () => {
    const G = S.g; if (!G) return; closeSheet();
    if (!confirm('Delete this group for everyone? Its chat and events will be removed. This cannot be undone.')) return;
    const { error } = await sb.from('groups').delete().eq('id', G.id);
    if (error) return toast('Could not delete the group'); S.myGroups = null; toast('Group deleted'); ACT.gback();
  },
  gmenu: () => {
    const G = S.g; if (!G || !G.row) return; const me = G.me, active = !!(me && me.status === 'active'), owner = active && me.role === 'owner', admin = active && (owner || me.role === 'admin');
    sheet(`<h2>${esc(G.row.name)}</h2>
      ${admin ? '<button class="optrow" data-a="gedit">Edit group</button><button class="optrow" data-a="gadd">Add people</button>' : ''}
      <button class="optrow" data-a="ginvite">Invite friends</button>
      ${!owner ? `<button class="optrow red" data-a="rep" data-t="group" data-id="${G.id}" data-o="${G.row.owner_id}">Report group</button>` : ''}
      ${active && !owner ? '<button class="optrow red" data-a="gleave">Leave group</button>' : ''}
      ${owner ? '<button class="optrow red" data-a="gdel">Delete group</button>' : ''}`);
  },
  gedit: () => { const G = S.g; if (G && G.row) { closeSheet(); groupForm(G.row); } },
  ginvite: () => { const G = S.g; if (G) openShare('group', G.id); },
  gadd: () => {
    closeSheet();
    sheet(`<h2>Add people</h2><input id="gaq" placeholder="Search name or @username" maxlength="60" autocomplete="off"><div id="gal"><div class="ls" style="padding:12px 4px">Type a name to search.</div></div>`);
  },
  gaddp: async (id, el) => {
    const G = S.g; if (!G) return; el.disabled = true;
    const { error } = await sb.rpc('add_member', { gid: G.id, target: id });
    if (error) { el.disabled = false; return toast('Could not add this person'); }
    el.textContent = 'Added'; el.classList.add('alt'); loadGroup(G.id);
  },
  gmem: id => {
    const G = S.g; if (!G) return; const m = G.members.find(x => x.user_id === id); if (!m) return;
    const me = G.me, owner = !!(me && me.role === 'owner' && me.status === 'active'), admin = !!(me && me.status === 'active' && (me.role === 'owner' || me.role === 'admin'));
    sheet(`<h2>${esc(nameOf(id))}</h2>
      <button class="optrow" data-a="user" data-id="${id}">View profile</button>
      ${id !== S.user.id && owner && m.role !== 'owner' ? `<button class="optrow" data-a="grole" data-id="${id}" data-r="${m.role === 'admin' ? 'member' : 'admin'}">${m.role === 'admin' ? 'Remove admin role' : 'Make admin'}</button><button class="optrow" data-a="gxfer" data-id="${id}">Transfer ownership</button>` : ''}
      ${id !== S.user.id && admin && m.role !== 'owner' && !(m.role === 'admin' && !owner) ? `<button class="optrow red" data-a="grem" data-id="${id}">Remove from group</button>` : ''}`);
  },
  grole: async (id, el) => {
    const G = S.g; if (!G) return; closeSheet();
    const { error } = await sb.rpc('set_member_role', { gid: G.id, target: id, new_role: el.dataset.r });
    if (error) return toast('Could not change the role'); toast('Role updated'); loadGroup(G.id);
  },
  gxfer: async id => {
    const G = S.g; if (!G) return; closeSheet();
    if (!confirm('Make ' + nameOf(id) + ' the owner? You will become an admin.')) return;
    const { error } = await sb.rpc('transfer_group', { gid: G.id, target: id });
    if (error) return toast('Could not transfer ownership'); toast('Ownership transferred'); loadGroup(G.id);
  },
  grem: async id => {
    const G = S.g; if (!G) return; closeSheet();
    if (!confirm('Remove ' + nameOf(id) + ' from the group?')) return;
    const { error } = await sb.rpc('remove_member', { gid: G.id, target: id });
    if (error) return toast('Could not remove this person'); toast('Removed'); loadGroup(G.id);
  },
  gappr: id => { const G = S.g; if (G) groupDecide(G.id, id, true); },
  gdecl: id => { const G = S.g; if (G) groupDecide(G.id, id, false); },
  garq: (id, el) => groupDecide(el.dataset.g, id, true),
  garn: (id, el) => groupDecide(el.dataset.g, id, false),
  gsend: async () => {
    setTimeout(() => { S.gReply = null; paintGReply(); }, 0);
    const i = $('#gi'), v = i && i.value.trim(), G = S.g; if (!v || !G) return;
    i.value = ''; const tmp = { uid: S.user.id, t: v, at: new Date().toISOString() }; G.msgs.push(tmp); paintGroupMsgs();
    const { data, error } = await sb.from('group_messages').insert({ reply_to: (S.gReply && S.gReply.id) || null,  group_id: G.id, sender_id: S.user.id, body: v }).select('id,created_at').single();
    if (error) { G.msgs.splice(G.msgs.indexOf(tmp), 1); paintGroupMsgs(); i.value = v; return toast('Message not sent'); }
    tmp.id = data.id; tmp.at = data.created_at; paintGroupMsgs();
  },
  gmmenu: id => {
    const G = S.g; if (!G) return; const m = G.msgs.find(x => String(x.id) === String(id)); if (!m || m.del) return;
    const mine = m.uid === S.user.id, admin = !!(G.me && G.me.status === 'active' && (G.me.role === 'owner' || G.me.role === 'admin')), textual = m.t && !SHARE_RE.test(m.t);
    sheet(`<h2>Message</h2><div class="qemo big">${GRX.map(e => `<button data-a="gmreact" data-id="${m.id}" data-e="${e}">${e}</button>`).join('')}</div><button class="optrow" data-a="gmreply" data-id="${m.id}">Reply</button>${textual ? `<button class="optrow" data-a="gmcopy" data-id="${m.id}">Copy text</button>` : ''}
      ${mine && textual ? `<button class="optrow" data-a="gmedit" data-id="${m.id}">Edit</button>` : ''}
      ${mine || admin ? `<button class="optrow red" data-a="gmhide" data-id="${m.id}">🗑️ Delete for me</button><button class="optrow red" data-a="gmdel" data-id="${m.id}">🗑️ Delete for everyone</button>` : ''}`);
  },
  gmcopy: id => { const m = S.g && S.g.msgs.find(x => String(x.id) === String(id)); closeSheet(); if (m) { try { navigator.clipboard.writeText(m.t); } catch (e) {} toast('Copied'); } },
  gmedit: id => {
    const m = S.g && S.g.msgs.find(x => String(x.id) === String(id)); if (!m) return; closeSheet();
    sheet(`<h2>Edit message</h2><div class="fld"><textarea id="gme" maxlength="1000">${esc(m.t)}</textarea></div><button class="btn" id="gmebtn" data-a="gmsave" data-id="${m.id}">Save</button>`);
  },
  gmsave: async id => {
    const m = S.g && S.g.msgs.find(x => String(x.id) === String(id)), v = ($('#gme') || {}).value; if (!m || !v || !v.trim()) return;
    const { error } = await sb.rpc('edit_group_message', { mid: m.id, new_body: v.trim() });
    if (error) return toast('Could not edit this message');
    m.t = v.trim(); m.ed = true; closeSheet(); paintGroupMsgs();
  },
  gmdel: async id => {
    const m = S.g && S.g.msgs.find(x => String(x.id) === String(id)); closeSheet(); if (!m) return;
    if (!confirm('Delete this message?')) return;
    const { error } = await sb.rpc('delete_group_message', { mid: m.id });
    if (error) return toast('Could not delete'); m.del = true; m.t = ''; paintGroupMsgs();
  },
  shgsend: async (id, el) => {
    const sh = S.share; if (!sh) return; el.disabled = true;
    const { error } = await sb.from('group_messages').insert({ group_id: id, sender_id: S.user.id, body: `kihelp://${sh.kind}/${sh.id}` });
    if (error) { el.disabled = false; return toast('Could not send'); }
    el.textContent = 'Sent'; el.classList.add('alt');
  },
  evf: id => { S.evf = id; paintEventsList(); },
  enew: () => eventForm(null, null),
  genew: () => { const G = S.g; if (G) eventForm(G.id, null); },
  eopen: id => openEvent(id),
  eedit: () => { const e = S.ev; if (e) { closeSheet(); eventForm(e.group_id, e); } },
  esave: async () => {
    const title = $('#evt').value.trim(), s = $('#evs').value, e = $('#eve').value;
    if (!title) return toast('Add a title'); if (!s) return toast('Choose a start time');
    const starts = new Date(s), ends = e ? new Date(e) : null; if (ends && ends < starts) return toast('The end must be after the start');
    busy('#evbtn', true, '...');
    const fields = { title, description: $('#evd').value.trim() || null, location: $('#evl').value.trim() || null, starts_at: starts.toISOString(), ends_at: ends ? ends.toISOString() : null };
    let error;
    if (S.evEdit) ({ error } = await sb.from('events').update(fields).eq('id', S.evEdit));
    else { const g = $('#evg') ? $('#evg').value : ''; ({ error } = await sb.from('events').insert(Object.assign({ creator_id: S.user.id, group_id: g || null }, fields))); }
    if (error) { busy('#evbtn', false, S.evEdit ? 'Save changes' : 'Create event'); return toast('Could not save the event'); }
    closeSheet(); toast(S.evEdit ? 'Event updated' : 'Event created'); refreshEventViews();
  },
  ecancel: async (id, el) => {
    const { error } = await sb.from('events').update({ canceled_at: el.dataset.c ? new Date().toISOString() : null }).eq('id', id);
    if (error) return toast('Could not update the event'); closeSheet(); toast(el.dataset.c ? 'Event canceled' : 'Event restored'); refreshEventViews();
  },
  edel: async id => {
    if (!confirm('Delete this event?')) return;
    const { error } = await sb.from('events').delete().eq('id', id);
    if (error) return toast('Could not delete the event'); closeSheet(); toast('Event deleted'); refreshEventViews();
  },
  rsvp: async (id, el) => {
    const s = el.dataset.s, { data: cur } = await sb.from('event_rsvps').select('status').eq('event_id', id).eq('user_id', S.user.id).maybeSingle();
    let error;
    if (cur && cur.status === s) ({ error } = await sb.from('event_rsvps').delete().eq('event_id', id).eq('user_id', S.user.id));
    else if (cur) ({ error } = await sb.from('event_rsvps').update({ status: s }).eq('event_id', id).eq('user_id', S.user.id));
    else ({ error } = await sb.from('event_rsvps').insert({ event_id: id, user_id: S.user.id, status: s }));
    if (error) return toast('Could not save your reply');
    openEvent(id); refreshEventViews();
  },
  snew: () => openStoryComposer(),
  sopen: id => openStory(id),
  sclose: () => closeStory(),
  sprev: () => storyPrev(),
  snext: () => storyNext(),
  suser: id => { closeStory(); openUser(id); },
  smenu: () => {
    const v = S.sv; if (!v) return; pauseStory(true); const it = v.it, mine = v.seq[v.gi].uid === S.user.id;
    sheet(mine ? `<h2>Your story</h2><button class="optrow" data-a="sviews">Who viewed it</button><button class="optrow red" data-a="sdel">Delete story</button>`
      : `<h2>Story</h2><button class="optrow red" data-a="rep" data-t="story" data-id="${it.id}" data-o="${it.user_id}">Report story</button><button class="optrow red" data-a="block" data-id="${it.user_id}">Block ${esc(nameOf(it.user_id))}</button>`);
  },
  sviews: async () => {
    const v = S.sv; if (!v) return; const list = v.it.viewers || []; closeSheet(); pauseStory(true);
    await loadProfiles(list.map(x => x.user_id));
    sheet(`<h2>Viewed by ${list.length}</h2>${list.length ? list.map(x => `<div class="reqrow" style="padding-inline:0">${avOf(x.user_id, 40)}<div class="tx"><b>${esc(nameOf(x.user_id))}</b><div class="ls">${ago(x.created_at)}</div></div></div>`).join('') : '<div class="ls">No views yet.</div>'}`);
  },
  sdel: async () => {
    const v = S.sv; if (!v) return; const it = v.it; closeSheet();
    if (!confirm('Delete this story?')) return;
    const { error } = await sb.from('stories').delete().eq('id', it.id).eq('user_id', S.user.id);
    if (error) return toast('Could not delete');
    const g = v.seq[v.gi]; g.items = g.items.filter(x => x.id !== it.id);
    if (!g.items.length) { S.stories.mine = null; closeStory(); toast('Story deleted'); return; }
    v.ii = Math.min(v.ii, g.items.length - 1); showStoryItem(); toast('Story deleted');
  },
  svote: async (id, el) => {
    const v = S.sv; if (!v || !v.it) return; const it = v.it, c = +el.dataset.c;
    const { error } = await sb.from('story_votes').insert({ story_id: it.id, user_id: S.user.id, choice: c });
    if (error) return toast('Could not vote');
    it.votes = (it.votes || []).concat([{ choice: c, user_id: S.user.id }]); paintPoll(it);
  },
  sreact: async (id, el) => { const it = S.sv && S.sv.it; if (!it) return; const ok = await storyDM(it, `${el.dataset.e} Reacted to your story`); toast(ok ? 'Reaction sent' : 'Could not send'); },
  srsend: async () => { const it = S.sv && S.sv.it, i = $('#sri'), t = i && i.value.trim(); if (!it || !t) return; const ok = await storyDM(it, `↩️ Replied to your story: ${t}`); if (ok) { i.value = ''; i.blur(); toast('Reply sent'); } else toast('Could not send'); },
  sqsend: async () => { const it = S.sv && S.sv.it, i = $('#sqa'), t = i && i.value.trim(); if (!it || !t) return; const ok = await storyDM(it, `💬 ${it.question}\n${t}`); if (ok) { i.value = ''; i.blur(); toast('Answer sent'); } else toast('Could not send'); },
  scback: () => { const c = S.sc; if (c && c.prev) URL.revokeObjectURL(c.prev); S.sc = null; $('#over').innerHTML = ''; },
  scpick: (id, el) => { const f = $('#' + el.dataset.k); if (f) f.click(); },
  sctype: () => { if (S.sc) { S.sc.kind = 'text'; paintStoryComposer(); } },
  scbg: id => { if (S.sc) { S.sc.bg = id; paintStoryComposer(); } },
  scpoll: () => { const c = S.sc; if (c) { c.poll = c.poll ? null : { q: '', a: '', b: '' }; paintStoryComposer(); } },
  scq: () => { const c = S.sc; if (c) { c.qOn = !c.qOn; paintStoryComposer(); } },
  scvis: id => { if (S.sc) { S.sc.vis = id; paintStoryComposer(); } },
  sedit: async () => { const c = S.sc; if (!c || !c.file) return; const f = await editImage(c.file); if (f) { URL.revokeObjectURL(c.prev); c.file = f; c.prev = URL.createObjectURL(f); paintStoryComposer(); } },
  sgo: () => publishStory(),
  edth: async id => {
    const d = S.drafts[+id]; if (!d || d.type !== 'image') return;
    const f = await editImage(d.file); if (!f) return;
    URL.revokeObjectURL(d.prev); d.file = f; d.prev = URL.createObjectURL(f); renderThumbs();
  },
  opensaved: () => openSaved(),
  blocked: () => openBlocked(),
  unblock2: async id => { const { error } = await sb.from('blocks').delete().eq('blocker_id', S.user.id).eq('blocked_id', id); if (error) return toast('Could not unblock'); toast('Unblocked'); openBlocked(); },
  invite: () => {
    const url = publicBase(), text = 'Join me on KiHelp: connect, share videos and trade in one app.';
    if (navigator.share) navigator.share({ title: 'KiHelp', text, url }).catch(() => {});
    else { try { navigator.clipboard.writeText(url); } catch (e) {} toast('Invite link copied'); }
  },
  pmore: id => loadProfileData(id, false),
  pfollow_old: async id => {
    const P = S.prof; if (!P || P.id !== id) return;
    const was = P.following; P.following = !was; P.followers += was ? -1 : 1; was ? S.following.delete(id) : S.following.add(id); paintProfile();
    const q = was ? sb.from('follows').delete().eq('follower_id', S.user.id).eq('following_id', id) : sb.from('follows').insert({ follower_id: S.user.id, following_id: id });
    const { error } = await q;
    if (error) { P.following = was; P.followers += was ? 1 : -1; was ? S.following.add(id) : S.following.delete(id); paintProfile(); toast('Could not update'); }
  },
  fadd: id => friendAdd(id),
  fcancel: id => friendEnd(id, 'Request cancelled'),
  fyes: id => friendAccept(id),
  fno: id => friendEnd(id, 'Request declined'),
  funf: id => { if (confirm('Remove this friend?')) friendEnd(id, 'Friend removed'); },
  block: id => blockUser(id),
  pblock: id => blockUser(id),
  unblock: async id => {
    const { error } = await sb.from('blocks').delete().eq('blocker_id', S.user.id).eq('blocked_id', id);
    if (error) return toast('Could not unblock');
    if (S.prof && S.prof.id === id) { S.prof.blocked = false; S.prof.loading = true; paintProfile(); loadProfileData(id, true); }
    toast('Unblocked');
  },
  pfmenu: id => sheet(`<h2>${esc(nameOf(id))}</h2>
    <button class="optrow" data-a="invite">Invite friends to KiHelp</button>
    <button class="optrow red" data-a="rep" data-t="user" data-id="${id}" data-o="${id}">Report ${esc(nameOf(id))}</button>
    ${S.prof && S.prof.blocked ? `<button class="optrow" data-a="unblock" data-id="${id}">Unblock</button>` : `<button class="optrow red" data-a="block" data-id="${id}">Block ${esc(nameOf(id))}</button>`}`),
  psave: async id => {
    id = +id; const was = S.savedPosts.has(id);
    was ? S.savedPosts.delete(id) : S.savedPosts.add(id);
    if (was && $('#spl')) S.savedList = S.savedList.filter(p => p.id !== id);
    closeSheet(); repaint();
    const q = was ? sb.from('saved_posts').delete().eq('user_id', S.user.id).eq('post_id', id) : sb.from('saved_posts').insert({ user_id: S.user.id, post_id: id });
    const { error } = await q;
    if (error) { was ? S.savedPosts.add(id) : S.savedPosts.delete(id); repaint(); toast('Could not save'); }
    else toast(was ? 'Removed from saved' : 'Post saved');
  },
  pmenu: id => {
    const p = findPost(id); if (!p) return;
    if (p.uid === S.user.id) {
      sheet(`<h2>Your post</h2>
        <button class="optrow red" data-a="pdel" data-id="${p.id}">🗑️ Delete post</button>
        <button class="optrow" data-a="ptr" data-id="${p.id}">See translation</button>
        <button class="optrow" data-a="pedit" data-id="${p.id}">Edit post</button>
        <button class="optrow" data-a="pcm" data-id="${p.id}">${p.cmOn === false ? '💬 Turn on comments' : '🚫 Turn off comments'}</button>
        <button class="optrow" data-a="paud" data-id="${p.id}">👥 Who can comment</button>
        <button class="optrow" data-a="prx" data-id="${p.id}">☺ Choose allowed reactions</button>
        <button class="optrow" data-a="ptag" data-id="${p.id}">🏷️ Tag people in photos</button>
        <button class="optrow" data-a="pcollab" data-id="${p.id}">🤝 Invite a collaborator</button>
        <button class="optrow" data-a="ppin" data-id="${p.id}">${p.pin ? 'Unpin from your profile' : 'Pin to your profile'}</button>
        ${p.media.length ? `<button class="optrow" data-a="pdl" data-id="${p.id}">${p.adl ? 'Saving is allowed. Tap to turn off' : 'Saving is off. Tap to allow'}</button>` : ''}
        <div class="lbl" style="padding:14px 4px 6px">Who can see this post</div>
        <div class="seg c3">${[['public', 'Public'], ['friends', 'Friends'], ['private', 'Only me']].map(([k, l]) => `<button class="${p.vis === k ? 'on' : ''}" data-a="pvis" data-id="${p.id}" data-v="${k}">${l}</button>`).join('')}</div>
        <button class="optrow red" style="margin-top:12px" data-a="pdel" data-id="${p.id}">Delete post</button>`);
    } else {
      sheet(`<h2>Post options</h2>
        <button class="optrow" data-a="psave" data-id="${p.id}">${S.savedPosts.has(p.id) ? 'Remove from saved' : 'Save post'}</button>
        <button class="optrow" data-a="ptr" data-id="${p.id}">See translation</button>
        ${S.myReposts.has(repKey(p)) ? `<button class="optrow" data-a="unrepost" data-id="${p.id}">Un-repost</button>` : ''}
        <button class="optrow" data-a="pint" data-id="${p.id}" data-v="1">👍 Interested</button>
        <button class="optrow" data-a="pint" data-id="${p.id}" data-v="0">🙈 Not interested</button>
        <button class="optrow" data-a="user" data-id="${p.uid}">View profile</button>
        <button class="optrow red" data-a="rep" data-t="post" data-id="${p.id}" data-o="${p.uid}">Report post</button>
        <button class="optrow" data-a="gift" data-id="${p.uid}" data-t="post" data-i="${p.id}">🎁 Send a gift to ${esc(nameOf(p.uid))}</button>
        <button class="optrow red" data-a="pblock" data-id="${p.uid}">Block ${esc(nameOf(p.uid))}</button>`);
    }
  },
  ppin: async id => {
    const p = findPost(id); if (!p) return;
    const { error } = await sb.from('posts').update({ pinned_at: p.pin ? null : new Date().toISOString() }).eq('id', p.id).eq('user_id', S.user.id);
    if (error) return toast(/pin up to/i.test(error.message || '') ? 'You can pin up to 3 posts' : 'Could not update');
    closeSheet(); toast(p.pin ? 'Unpinned' : 'Pinned');
    try { await loadMe(); } catch (e) {} try { await loadFeed(); } catch (e) {} repaint();
  },
  pvis: async (id, el) => {
    const p = findPost(id), v = el.dataset.v; if (!p || p.vis === v) return closeSheet();
    const { error } = await sb.from('posts').update({ visibility: v }).eq('id', p.id).eq('user_id', S.user.id);
    if (error) return toast('Could not update');
    p.vis = v; closeSheet(); repaint(); toast('Updated');
  },
  pdel: async id => {
    const p = findPost(id); if (!p) return;
    if (!confirm('Delete this post? You cannot undo this.')) return;
    const { error } = await sb.from('posts').update({ deleted_at: new Date().toISOString() }).eq('id', p.id).eq('user_id', S.user.id);
    if (error) return toast('Could not delete');
    for (const k of ['posts', 'myPosts', 'profPosts', 'savedList']) S[k] = S[k].filter(x => x.id !== p.id);
    closeSheet(); repaint(); toast('Deleted');
  },
  pvsel: (id, el) => { S.postVis = id; document.querySelectorAll('#pvs button').forEach(b => b.classList.toggle('on', b.dataset.id === id)); },
  alerts: () => { S.tab = 'alerts'; render(); refresh(); },
  watch: id => { closeSheet(); $('#over').innerHTML = ''; S.focusVideo = id; S.tab = 'video'; S.ready.video = 0; render(); refresh(); },
  vtoggle: (id, el) => { if (el.paused) { el.muted = S.muted; el.play().catch(() => {}); } else el.pause(); },
  vplay: (id, el) => {
    S.loaded.add('v' + id); el.remove();
    const v = document.querySelector(`video[data-vid="${id}"]`); if (v) { v.preload = 'auto'; v.muted = S.muted; v.playbackRate = S.rate; v.play().catch(() => {}); }
  },
  vmute: () => {
    S.muted = !S.muted;
    document.querySelectorAll('.vid video').forEach(v => { v.muted = S.muted; });
    document.querySelectorAll('.vmute').forEach(b => { b.innerHTML = S.muted ? I.mute : I.volume; });
  },
  vlike_old: async id => {
    const v = S.videos.find(x => x.id === id), was = v.liked;
    v.liked = !was; v.likes += was ? -1 : 1; paintLike(v);
    const q = was ? sb.from('video_likes').delete().eq('video_id', id).eq('user_id', S.user.id) : sb.from('video_likes').insert({ video_id: id, user_id: S.user.id });
    const { error } = await q;
    if (error) { v.liked = was; v.likes += was ? 1 : -1; paintLike(v); toast('Could not update like'); }
  },
  vcmt_old: async id => {
    sheet(`<h2>Comments</h2><div id="vcl"><div class="ls">Loading...</div></div>
      <div class="cin" style="margin-top:12px"><input id="vci" maxlength="1000" placeholder="Write a comment"><button class="send" data-a="vaddcmt" data-id="${id}" aria-label="Send comment">${I.send}</button></div>`);
    await paintVComments(id);
  },
  vaddcmt_old: async id => {
    const el = $('#vci'), v = el.value.trim(); if (!v) return;
    const { error } = await sb.from('video_comments').insert({ video_id: id, user_id: S.user.id, content: v });
    if (error) return toast('Could not comment');
    el.value = ''; await paintVComments(id);
  },
  vshare_old: id => openShare('video', id),
  vupload: () => {
    S.allowDl = false;
    sheet(`<h2>New video</h2>
      <div class="fld">${uploadField('video/mp4,video/webm,video/quicktime', 'Choose a video')}</div>
      <div class="ls" style="margin:-4px 0 12px">Up to 10 minutes and 50 MB. Shorter or lower-quality videos upload faster.</div>
      <div class="fld"><label for="vc">Caption</label><textarea id="vc" maxlength="300" placeholder="Say something about your video"></textarea></div>
      <div class="srow" style="padding:6px 0 14px;border:0"><div><div class="lbl">Allow saving</div><div class="ls">Let people save this video to their phone</div></div><button class="switch" id="dlsw" role="switch" aria-checked="false" data-a="tgldl"><i></i></button></div>
      <button class="btn" id="vbtn" data-a="vpublish">Post video</button>`);
    bindUpload();
  },
  vpublish: async () => {
    if (!S.draft || S.draft.type !== 'video') return toast('Choose a video first');
    const dur = await videoDuration(S.draft.prev);
    if (isFinite(dur) && dur > 601) return toast('Video must be 10 minutes or less');
    busy('#vbtn', true, 'Uploading...');
    let m;
    try { m = await uploadMedia(S.draft.file); } catch (e) { busy('#vbtn', false, 'Post video'); return toast(upErr(e)); }
    const { error } = await sb.from('videos').insert({ user_id: S.user.id, video_url: m.url, caption: ($('#vc') ? $('#vc').value : '').trim().slice(0, 300), allow_download: !!S.allowDl });
    if (error) { busy('#vbtn', false, 'Post video'); return toast('Could not post video'); }
    closeSheet(); S.tab = 'video'; S.ready.video = 0; render(); refresh(); toast('Video posted');
  },
  user: id => openUser(id),
  dm: id => { closeSheet(); openThread(id); },
  follow_old: async (id, el) => {
    const was = el.dataset.f === '1'; el.disabled = true;
    const q = was ? sb.from('follows').delete().eq('follower_id', S.user.id).eq('following_id', id) : sb.from('follows').insert({ follower_id: S.user.id, following_id: id });
    const { error } = await q; el.disabled = false;
    if (error) return toast('Could not update');
    el.dataset.f = was ? '0' : '1'; el.textContent = was ? 'Follow' : 'Following'; el.classList.toggle('alt', !was);
  },
  tglemail: async () => { if (await savePrivate({ allow_email_search: !S.pc.allow_email_search })) openSettings(); },
  tglphone: async () => {
    if (!S.pc.phone && !S.pc.allow_phone_search) return toast('Save your phone number first');
    if (await savePrivate({ allow_phone_search: !S.pc.allow_phone_search })) openSettings();
  },
  savephone: async () => {
    const raw = $('#phone').value.replace(/[\s\-()]/g, '');
    if (raw && !/^\+[0-9]{7,15}$/.test(raw)) return toast('Use the format +251912345678');
    if (await savePrivate({ phone: raw || null, allow_phone_search: raw ? S.pc.allow_phone_search : false })) { toast('Saved'); openSettings(); }
  },

  like: id => {
    const p = findPost(id); if (!p) return;
    if (p.allowed && !p.allowed.length) return toast('Reactions are turned off for this post');
    const heart = (p.allowed && !p.allowed.includes('❤️')) ? p.allowed[0] : '❤️';
    setReaction(p, p.react ? null : heart);
  },
  react: (id, el) => { const bar = $('#rxbar'); if (bar) bar.remove(); const p = findPost(id), r = el.dataset.r; if (p && r) setReaction(p, p.react === r ? null : r); },
  rxtap: (id, el) => { const p = findPost(id), r = el.dataset.e; if (p && r) setReaction(p, p.react === r ? null : r); },
  rxadd: (id, el) => showReactBar(el),
  pcm: async id => {
    const p = findPost(id); if (!p) return; const on = p.cmOn === false;
    const { error } = await sb.from('posts').update({ comments_enabled: on }).eq('id', p.id).eq('user_id', S.user.id);
    if (error) return toast('Could not update'); p.cmOn = on; closeSheet(); repaint(); toast(on ? 'Comments are on' : 'Comments are off');
  },
  prx: id => { const p = findPost(id); if (!p) return; S.rxEdit = { id: p.id, sel: new Set(p.allowed || RXLIST) }; paintRxEdit(); },
  rxsel: (id, el) => { const E = S.rxEdit; if (!E) return; const e = el.dataset.e; E.sel.has(e) ? E.sel.delete(e) : E.sel.add(e); paintRxEdit(); },
  rxall: () => { if (S.rxEdit) { S.rxEdit.sel = new Set(RXLIST); paintRxEdit(); } },
  rxnone: () => { if (S.rxEdit) { S.rxEdit.sel = new Set(); paintRxEdit(); } },
  rxsave: async () => {
    const E = S.rxEdit; if (!E) return; const p = findPost(E.id); if (!p) return;
    const allowed = E.sel.size === RXLIST.length ? null : [...E.sel];
    const { error } = await sb.from('posts').update({ allowed_reactions: allowed }).eq('id', p.id).eq('user_id', S.user.id);
    if (error) return toast('Could not save'); p.allowed = allowed; closeSheet(); repaint(); toast('Saved');
  },
  repost_old: id => {
    closeSheet(); const p = findPost(id); if (!p) return;
    const base = p.repostOf ? p.orig : p; if (!base) return toast('This post is not available');
    if (!p.repostOf && p.vis !== 'public') return toast('Only public posts can be reposted');
    S.repostId = p.repostOf || p.id;
    setTimeout(() => sheet(`<h2>Repost</h2><div class="fld"><textarea id="rpt" maxlength="500" placeholder="Add a comment (optional)"></textarea></div><button class="btn" id="rpb" data-a="repostgo">Repost to my profile</button>`), 60);
  },
  txt: async (id, el) => { const k = el.dataset.k; if (S.txon.has(k)) { S.txon.delete(k); return txRepaint(); } if (!S.tlang) { S.tlang = defTlang(); saveSettings(); } doTranslate(k); },
  txchg: () => openTxLang(),
  txlang: id => { setTlang(id); closeSheet(); if (S.txPending) { const k = S.txPending; S.txPending = null; doTranslate(k); } else txRepaint(); },
  qfollow_old: async id => {
    const was = S.following.has(id);
    was ? S.following.delete(id) : S.following.add(id); syncFollowUI(id);
    const q = was ? sb.from('follows').delete().eq('follower_id', S.user.id).eq('following_id', id) : sb.from('follows').insert({ follower_id: S.user.id, following_id: id });
    const { error } = await q;
    if (error) { was ? S.following.add(id) : S.following.delete(id); syncFollowUI(id); toast('Could not update'); }
    else if (S.prof && S.prof.id === id) { S.prof.followers += was ? -1 : 1; paintProfile(); }
  },
  flist: (id, el) => openFollowList(id, el.dataset.k),
  cmt_old: id => { id = +id; S.open.has(id) ? S.open.delete(id) : S.open.add(id); repaint(); },
  addcmt_old: async id => {
    const el = $('#ci' + id), v = el.value.trim(); if (!v) return;
    const parent = S.replyC && S.replyC.p === +id ? S.replyC.id : null;
    const { data, error } = await sb.from('comments').insert({ post_id: +id, user_id: S.user.id, content: v, parent_id: parent }).select('id,created_at').single();
    if (error) return toast(error.code === '42501' ? 'The author limited who can comment on this post' : 'Could not comment');
    const p = findPost(id); if (p) p.cm.push({ id: data.id, uid: S.user.id, w: nameOf(S.user.id), t: v, pid: parent, ed: false, at: data.created_at });
    S.replyC = null; saveMentions(v, +id); hideMbar();
    S.open.add(+id); repaint();
  },
  creply: (id, el) => {
    const p = findPost(el.dataset.p); if (!p) return;
    const c = p.cm.find(x => String(x.id) === String(id)); if (!c) return;
    S.replyC = { p: p.id, id: c.pid || c.id, name: c.w }; S.open.add(p.id); repaint();
    setTimeout(() => { const i = $('#ci' + p.id); if (i) i.focus(); }, 30);
  },
  creplyx: () => { S.replyC = null; repaint(); },
  cedit: id => { S.editC = { id: +id }; repaint(); setTimeout(() => { const i = $('#ec' + id); if (i) i.focus(); }, 30); },
  ccancel: () => { S.editC = null; repaint(); },
  csave: async (id, el) => {
    const text = (($('#ec' + id) || {}).value || '').trim(); if (!text) return toast('Write something first');
    const { error } = await sb.from('comments').update({ content: text, edited_at: new Date().toISOString() }).eq('id', +id).eq('user_id', S.user.id);
    if (error) return toast('Could not save');
    const p = findPost(el.dataset.p), c = p && p.cm.find(x => String(x.id) === String(id)); if (c) { c.t = text; c.ed = true; }
    S.editC = null; repaint();
  },
  cdel: async (id, el) => {
    if (!confirm('Delete this comment?')) return;
    const { error } = await sb.from('comments').delete().eq('id', +id);
    if (error) return toast('Could not delete');
    const p = findPost(el.dataset.p); if (p) p.cm = p.cm.filter(x => String(x.id) !== String(id) && String(x.pid) !== String(id));
    repaint(); toast('Comment deleted');
  },
  pedit: id => {
    const p = findPost(id); if (!p) return;
    sheet(`<h2>Edit post</h2><div class="fld"><textarea id="et" data-mention maxlength="3000">${esc(p.text || '')}</textarea></div><button class="btn" id="etbtn" data-a="psaveedit" data-id="${p.id}">Save</button>`);
  },
  psaveedit: async id => {
    const p = findPost(id); if (!p) return; const v = $('#et').value.trim();
    if (!v && !p.media.length) return toast('A post needs text or photos');
    busy('#etbtn', true, '...');
    const { error } = await sb.from('posts').update({ content: v, edited_at: new Date().toISOString() }).eq('id', p.id).eq('user_id', S.user.id);
    if (error) { busy('#etbtn', false, 'Save'); return toast('Could not save'); }
    p.text = v; p.ed = true; closeSheet(); repaint(); saveMentions(v, p.id); toast('Post updated');
  },

  attach: () => sheet(`<h2>Send</h2>
    <button class="optrow" data-a="pick" data-k="cph">📷 Photo or video</button>
    <button class="optrow" data-a="pick" data-k="ccam">📸 Camera</button>
    <button class="optrow" data-a="pick" data-k="cfile">📎 File or music</button>`),
  pick: (id, el) => { closeSheet(); const f = $('#' + el.dataset.k); if (f) f.click(); },
  mic: () => startRec(),
  recsend: () => stopRec(false),
  reccancel: () => stopRec(true),
  cbarx: () => { if (S.editM) { const i = $('#mi'); if (i) i.value = ''; } S.reply = null; S.editM = null; paintCbar(); },
  emo: (id, el) => { const panel = $(el.dataset.p); if (!panel) return; panel.hidden = !panel.hidden; if (!panel.hidden) panel.innerHTML = emojiPanel(el.dataset.t, el.dataset.p); },
  etab: (id, el) => { const panel = $(el.dataset.p); if (panel) panel.innerHTML = emojiPanel(el.dataset.t, el.dataset.p, el.dataset.k); },
  epick: (id, el) => {
    const i = $(el.dataset.t); if (!i) return;
    const s = i.selectionStart == null ? i.value.length : i.selectionStart, e2 = i.selectionEnd == null ? s : i.selectionEnd, em = el.dataset.e;
    i.value = i.value.slice(0, s) + em + i.value.slice(e2);
    try { i.selectionStart = i.selectionEnd = s + em.length; } catch (x) {}
    i.dispatchEvent(new Event('input', { bubbles: true }));
  },
  mview: (id, el) => { const s = S.sig[el.dataset.p]; if (s) openViewer([{ type: 'image', url: s.url }], 0, true); },
  mfile: async (id, el) => {
    const { data, error } = await sb.storage.from('chat-media').createSignedUrl(el.dataset.p, 120, { download: el.dataset.n });
    if (error || !data) return toast('Could not open this file');
    location.assign(data.signedUrl);
  },
  mmenu: id => {
    const m = msgById(id); if (!m || m.del) return;
    const textual = m.t && !SHARE_RE.test(m.t);
    sheet(`<h2>Message</h2>
      <div class="qemo big">${['❤️', '😂', '😮', '😢', '🙏', '👍'].map(e => `<button data-a="mreact" data-id="${m.id}" data-e="${e}">${e}</button>`).join('')}</div>
      <button class="optrow" data-a="mreply" data-id="${m.id}">Reply</button>
      ${textual ? `<button class="optrow" data-a="mcopy" data-id="${m.id}">Copy text</button>` : ''}
      <button class="optrow" data-a="mfwd" data-id="${m.id}">Forward</button>
      ${m.me && !m.media && textual ? `<button class="optrow" data-a="medit" data-id="${m.id}">Edit</button>` : ''}
      <button class="optrow red" data-a="mhide" data-id="${m.id}">🗑️ Delete for me</button>${m.me ? `<button class="optrow red" data-a="mdel" data-id="${m.id}">🗑️ Delete for everyone</button>` : ''}`);
  },
  mreply: id => { const m = msgById(id); closeSheet(); if (!m) return; S.reply = { id: m.id, me: m.me }; S.editM = null; paintCbar(); const i = $('#mi'); if (i) i.focus(); },
  mcopy: id => { const m = msgById(id); closeSheet(); if (m && m.t) { try { navigator.clipboard.writeText(m.t); } catch (e) {} toast('Copied'); } },
  mfwd: id => { const m = msgById(id); if (!m) return; closeSheet(); openShare('msg', m.id); },
  medit: id => { const m = msgById(id); closeSheet(); if (!m) return; S.editM = { id: m.id }; S.reply = null; const i = $('#mi'); if (i) { i.value = m.t; i.focus(); } paintCbar(); },
  mdel: async id => {
    const m = msgById(id); closeSheet(); if (!m) return;
    if (!confirm('Delete this message for everyone?')) return;
    const { error } = await sb.rpc('delete_message', { mid: m.id });
    if (error) return toast('Could not delete');
    m.del = true; m.t = ''; m.media = null; paintMsgs(curThread()); toast('Message deleted');
  },
  share: id => openShare('post', id),
  thread: id => openThread(id),
  back: () => { if (layers().length) history.back(); else legacyBack(); },
  send: id => sendMsg(id),
  cat: id => { S.cat = id; $('#cats').innerHTML = catChips(); $('#grid').innerHTML = gridHTML(); },
  opt: id => { S.opt = id; $('#opts').innerHTML = optChips(); $('#grid').innerHTML = gridHTML(); },
  save: async id => {
    id = +id; const was = S.saved.has(id);
    was ? S.saved.delete(id) : S.saved.add(id);
    S.tab === 'market' ? $('#grid').innerHTML = gridHTML() : render(true);
    const q = was ? sb.from('saved_items').delete().eq('user_id', S.user.id).eq('product_id', id) : sb.from('saved_items').insert({ user_id: S.user.id, product_id: id });
    const { error } = await q;
    if (error) { was ? S.saved.add(id) : S.saved.delete(id); S.tab === 'market' ? $('#grid').innerHTML = gridHTML() : render(true); toast('Could not save'); }
    else toast(was ? 'Removed from saved' : 'Saved');
  },
  close: closeSheet,

  listing_old: id => {
    const l = S.products.find(x => x.id == id); if (!l) return;
    const mine = l.sid === S.user.id;
    const price = `<div class="big">${fmt(l.price, l.cur)}${l.opt === 'bulk' ? ' / unit' : ''}</div>`;
    const info = { fixed: 'The seller set one price.', negotiable: 'Price can be discussed. Send an offer in chat.', auction: 'Bidding opens soon. For now, message the seller.', bulk: 'Ask the seller about discounts for larger orders.' }[l.opt] || '';
    const primary = mine ? ['sold', 'Mark as sold'] : { fixed: ['order', 'Order now'], bulk: ['order', 'Order now'], negotiable: ['offer', 'Make an offer'], auction: ['bid', 'Place bid'] }[l.opt] || ['order', 'Order now'];
    sheet(`<div class="dm">${l.media ? media(l.media, '') : `<div class="ph" style="--h:${l.h}"></div>`}</div>
      <h2>${esc(l.title)}</h2>${price}
      <div class="note"><b>${OPT[l.opt] || esc(l.opt)}.</b> ${info}</div>
      <p style="white-space:pre-wrap">${esc(l.desc)}</p>
      <div class="sel">${avOf(l.sid, 36)}<div><b>${esc(l.who)}</b><div class="ls">${esc(l.cat)}</div></div></div>
      <button class="btn" data-a="${primary[0]}" data-id="${l.id}">${primary[1]}</button>
      ${mine ? '' : `<div class="row2"><button class="btn alt" data-a="save" data-id="${l.id}">${S.saved.has(l.id) ? 'Saved' : 'Save'}</button>
      <button class="btn alt" data-a="msgseller" data-id="${l.id}">Message seller</button></div>`}`);
  },
  msgseller: id => { const l = S.products.find(x => x.id == id); closeSheet(); openThread(l.sid, `Hi, is "${l.title}" still available?`); },
  offer: id => { const l = S.products.find(x => x.id == id); closeSheet(); openThread(l.sid, `Hi, would you take ___ ${l.cur === 'ETB' ? 'Birr' : l.cur} for "${l.title}"?`); },
  order: () => { closeSheet(); toast('Orders and payments come in the next step'); },
  bid: () => toast('Bidding opens soon. Message the seller for now.'),
  sold: async id => {
    const { error } = await sb.from('products').update({ status: 'sold' }).eq('id', +id).eq('seller_id', S.user.id);
    if (error) return toast('Could not update');
    closeSheet(); try { await loadProducts(); } catch (e) {} render(true); toast('Marked as sold');
  },

  sell: () => {
    S.sellOpt = 'fixed'; S.sellModes = new Set(['retail']);
    sheet(`<h2>Sell an item</h2>
      <div class="fld">${uploadField('image/*', 'Add a photo')}</div>
      <div class="fld"><label for="st">What are you selling?</label><input id="st" maxlength="120" placeholder="e.g. Wooden chair"></div>
      <div class="fld"><label>How do you want to price it?</label><div class="seg" id="so">${Object.entries(OPT).map(([k, v]) => `<button data-a="sopt" data-id="${k}" class="${k === 'fixed' ? 'on' : ''}">${v}</button>`).join('')}</div></div>
      <div class="fld"><label for="sp">Price</label><div style="display:grid;grid-template-columns:1.4fr 1fr;gap:8px"><input id="sp" type="number" inputmode="decimal" min="0" placeholder="0"><select id="scur" aria-label="Currency">${CURS.map(c => `<option>${c}</option>`).join('')}</select></div></div>
      <div class="fld"><label for="sc">Category</label><select id="sc">${CATS.slice(1).map(c => `<option>${c}</option>`).join('')}</select></div>
      <div class="fld"><label for="sd">Description</label><textarea id="sd" maxlength="1000" placeholder="Condition, size, pickup or delivery"></textarea></div>
      <details class="more"><summary>More details: wholesale, stock, specifications</summary>
        <div class="fld"><label>Sold as</label><div class="dots" id="smodes">${[['retail', 'Retail'], ['wholesale', 'Wholesale'], ['custom', 'Custom-made']].map(([k, l]) => `<button class="chip ${k === 'retail' ? 'on' : ''}" type="button" data-a="smode" data-id="${k}">${l}</button>`).join('')}</div></div>
        <div class="fld"><label for="scond">Condition</label><select id="scond"><option value="">Not stated</option><option value="new">New</option><option value="used">Used</option><option value="refurbished">Refurbished</option></select></div>
        <div class="fld"><label>Brand and model</label><div class="lkrow"><input id="sbrand" maxlength="60" placeholder="Brand"><input id="smodel" maxlength="60" placeholder="Model"></div></div>
        <div class="fld"><label for="sorig">Made in or shipped from</label><input id="sorig" maxlength="60" placeholder="Country"></div>
        <div class="fld"><label>Minimum order and stock</label><div class="lkrow"><input id="smoq" type="number" inputmode="numeric" min="1" placeholder="Min. order"><input id="sstock" type="number" inputmode="numeric" min="0" placeholder="In stock"></div></div>
        <div class="fld"><label>Price range (optional)</label><div class="lkrow"><input id="spmin" type="number" inputmode="decimal" min="0" placeholder="From"><input id="spmax" type="number" inputmode="decimal" min="0" placeholder="To"></div></div>
        <div class="fld"><label>Quantity discounts (optional)</label>${[0, 1, 2].map(i => `<div class="lkrow"><input id="stq${i}" type="number" inputmode="numeric" min="2" placeholder="From quantity"><input id="stp${i}" type="number" inputmode="decimal" min="0" placeholder="Price each"></div>`).join('')}</div>
        <div class="fld"><label>Sample price and preparation time</label><div class="lkrow"><input id="ssamp" type="number" inputmode="decimal" min="0" placeholder="Sample price"><input id="sprep" type="number" inputmode="numeric" min="0" max="120" placeholder="Days to prepare"></div></div>
        <div class="fld"><label>Discount (optional)</label><div class="lkrow"><input id="sdisc" type="number" inputmode="numeric" min="0" max="90" placeholder="Percent off"><input id="sdiscu" type="date" aria-label="Discount ends"></div></div>
        <div class="fld"><label>Listing type</label><select id="skind"><option value="sale">For sale</option><option value="rental">For rent (car, house, camera...)</option></select><div class="lkrow" style="margin-top:8px"><input id="srent" type="number" inputmode="decimal" min="0" placeholder="Rent per day (ETB)"><input id="sdep" type="number" inputmode="decimal" min="0" placeholder="Security deposit (ETB)"></div></div>
        <div class="fld"><label>Where is the item?</label><button class="btn alt" type="button" id="pinbtn" data-a="pinloc">📍 Pin the location on the map</button></div>
      <div class="fld"><label>Specifications (optional)</label>${[0, 1, 2, 3].map(i => `<div class="lkrow"><input id="sak${i}" maxlength="30" placeholder="e.g. Color"><input id="sav${i}" maxlength="60" placeholder="e.g. Brown"></div>`).join('')}</div>
      </details>
      <button class="btn" id="pubbtn" data-a="publish">Publish item</button>`);
    bindUpload({ edit: true });
  },
  sopt: id => { S.sellOpt = id; document.querySelectorAll('#so button').forEach(b => b.classList.toggle('on', b.dataset.id === id)); },
  publish: async () => {
    if (!S.draft) return toast('Add at least one real photo of your item');
    const title = $('#st').value.trim(), price = parseFloat($('#sp').value);
    if (!title) return toast('Add a title');
    if (!(price >= 0)) return toast('Add a price');
    busy('#pubbtn', true, S.draft ? 'Uploading...' : '...');
    let m = null;
    try { if (S.draft) m = await uploadMedia(S.draft.file); } catch (e) { busy('#pubbtn', false, 'Publish item'); return toast(upErr(e)); }
    const { error } = await sb.from('products').insert({ seller_id: S.user.id, title, description: $('#sd').value.trim(), price, category: $('#sc').value, price_type: S.sellOpt, currency: $('#scur').value, image_url: m ? m.url : null, ...sellExtras() });
    if (error) { busy('#pubbtn', false, 'Publish item'); return toast('Could not publish'); }
    closeSheet(); S.cat = 'All'; S.opt = 'all'; S.q = '';
    try { await loadProducts(); } catch (e) {}
    render(); toast('Published');
  },

  newpost_old: () => {
    S.postVis = S.defVis || 'public'; S.allowDl = false; S.drafts = [];
    sheet(`<h2>New post</h2>
      <div class="fld"><textarea id="pt" data-mention maxlength="3000" placeholder="What's on your mind? Type @ to mention someone"></textarea><button class="chip" type="button" style="margin-top:8px" data-a="emo" data-t="#pt" data-p="#emop2">😊 Emoji</button><div id="emop2" class="emop" hidden></div></div>
      <div class="fld"><label class="up"><input type="file" id="files" accept="image/*,video/mp4,video/webm,video/quicktime" multiple hidden><span id="prev">${I.plus}</span><span id="addtxt">Add photos or videos</span></label><div class="thumbs" id="thumbs"></div></div>
      <div class="fld"><label>Who can see this post?</label><div class="seg c3" id="pvs">${[['public', 'Public'], ['friends', 'Friends'], ['private', 'Only me']].map(([k, l]) => `<button data-a="pvsel" data-id="${k}" class="${k === S.postVis ? 'on' : ''}">${l}</button>`).join('')}</div></div>
      <div class="srow" style="padding:6px 0 14px;border:0"><div><div class="lbl">Allow saving</div><div class="ls">Let people save your photos and videos to their phone</div></div><button class="switch" id="dlsw" role="switch" aria-checked="false" data-a="tgldl"><i></i></button></div>
      <div class="fld"><label>Record a message</label><div class="dots" style="align-items:center">${rbtnHTML('p', 'chip')}<span class="ls">Hold to record, release to add. Tap to switch voice and video.</span></div></div>
      <div class="fld"><label for="pplace">Place (optional)</label><div style="display:flex;gap:8px"><input id="pplace" maxlength="80" placeholder="City or area" style="flex:1"><button class="btn alt sm2" type="button" data-a="useplace">📍 My area</button></div><div class="ls">Never shared automatically. Only the city name is saved, not your exact location.</div></div>
      <div class="fld"><label for="pprod">Attach one of your listings (optional)</label><select id="pprod"><option value="">None</option></select></div>
      <div class="srow" style="padding:4px 0 10px;border:0"><div><div class="lbl">Paid promotion</div><div class="ls">Turn on if you were paid or received free products to post this</div></div><button class="switch" id="ppromo" role="switch" aria-checked="false" data-a="tglpromo"><i></i></button></div>
      <div class="fld"><label for="pwhen">Publish later (optional)</label><input type="datetime-local" id="pwhen"></div>
      <button class="btn" id="postbtn" data-a="publishpost">${tr('post')}</button>
      <button class="btn alt" style="margin-top:8px" data-a="savedraft">Save as draft</button>`);
    bindMulti();
  },
  publishpost: async () => {
    const text = $('#pt').value.trim(), files = S.drafts.slice();
    if (!text && !files.length) { S.asDraft = false; return toast('Write something or add photos or videos'); }
    const when = ($('#pwhen') || {}).value;
    busy('#postbtn', true, files.length ? 'Uploading 1 of ' + files.length + '...' : '...');
    const media = [];
    try { for (let i = 0; i < files.length; i++) { busy('#postbtn', true, 'Uploading ' + (i + 1) + ' of ' + files.length + '...'); media.push(await uploadMedia(files[i].file)); } }
    catch (e) { busy('#postbtn', false, tr('post')); return toast(upErr(e)); }
    if (when || S.asDraft) return saveDraftFrom(text, media, S.asDraft ? '' : when);
    const row = { user_id: S.user.id, content: text, visibility: S.postVis, allow_download: !!S.allowDl, comments_enabled: S.defComments !== false, product_id: ($('#pprod') && $('#pprod').value) ? +$('#pprod').value : null, is_paid_promo: !!S.promo, place: (($('#pplace') || {}).value || '').trim().slice(0, 80) || null, allowed_reactions: S.defRx || null, media_url: media[0] ? media[0].url : null, media_type: media[0] ? media[0].type : null };
    const { data: post, error } = await sb.from('posts').insert(row).select('id').single();
    if (error || !post) { busy('#postbtn', false, tr('post')); return toast('Could not post'); }
    if (media.length) {
      const r = await sb.from('post_media').insert(media.map((m, i) => ({ post_id: post.id, user_id: S.user.id, url: m.url, type: m.type, position: i })));
      if (r.error) { await sb.from('posts').update({ deleted_at: new Date().toISOString() }).eq('id', post.id); busy('#postbtn', false, tr('post')); return toast('Could not save your photos. Try again.'); }
    }
    saveMentions(text, post.id);
    closeSheet(); try { await loadFeed(); } catch (e) {} render(); toast('Posted');
  },

  editprofile_old: () => {
    const p = S.profile || {};
    sheet(`<h2>Edit profile</h2>
      <div class="fld">${uploadField('image/*', 'Change profile photo')}</div>
      <div class="fld"><label for="pn">Name</label><input id="pn" maxlength="50" value="${esc(p.display_name || '')}"></div>
      <div class="fld"><label for="pu">Username</label><div style="display:flex;align-items:center;gap:6px"><span class="lbl">@</span><input id="pu" maxlength="20" autocapitalize="none" autocomplete="off" value="${esc(p.username || '')}" placeholder="yourname"></div><div class="ls" style="margin-top:4px">3 to 20 letters, numbers or underscores</div></div>
      <div class="fld"><label for="pc">Country</label><input id="pc" maxlength="50" value="${esc(p.country || '')}"></div>
      <div class="fld"><label for="pb">About you</label><textarea id="pb" maxlength="300">${esc(p.bio || '')}</textarea></div>
      <button class="btn" id="profbtn" data-a="saveprofile">Save</button>`);
    bindUpload({ edit: true, ratio: '1:1' });
  },
  saveprofile_old: async () => {
    const uname = $('#pu').value.trim().toLowerCase().replace(/^@/, '');
    if (uname && !/^[a-z0-9_]{3,20}$/.test(uname)) return toast('Username: 3 to 20 letters, numbers or _');
    const row = { username: uname || null, display_name: $('#pn').value.trim().slice(0, 50) || 'Member', country: $('#pc').value.trim().slice(0, 50) || null, bio: $('#pb').value.trim().slice(0, 300) || null };
    busy('#profbtn', true, S.draft ? 'Uploading...' : '...');
    try { if (S.draft) row.avatar_url = (await uploadMedia(S.draft.file)).url; } catch (e) { busy('#profbtn', false, 'Save'); return toast(upErr(e)); }
    const { error } = await sb.from('profiles').update(row).eq('id', S.user.id);
    if (error) { busy('#profbtn', false, 'Save'); return toast(error.code === '23505' ? 'That username is taken' : error.code === '23514' ? 'That username is not allowed' : 'Could not save'); }
    S.profile = { ...S.profile, ...row }; S.pf[S.user.id] = S.profile;
    closeSheet(); render(true); toast('Saved');
  }
};

document.addEventListener('click', e => {
  const rb = $('#rxbar'); if (rb && !e.target.closest('#rxbar')) rb.remove();
  const a = e.target.closest('[data-a]'); if (!a) return;
  if (a.classList.contains('bd') && e.target !== a) return;
  if ((a.dataset.a === 'like' || a.dataset.a === 'rxtap' || a.dataset.a === 'clike' || a.dataset.a === 'vclike' || a.dataset.a === 'thread' || a.dataset.a === 'gopen') && S.lpFired) { S.lpFired = false; return; }
  if (a.dataset.a === 'mmenu' && e.target.closest('audio,video')) return;
  if ((a.dataset.a === 'sprev' || a.dataset.a === 'snext') && S.sv && S.sv.held) { S.sv.held = false; return; }
  const f = ACT[a.dataset.a]; if (f) f(a.dataset.id, a);
});
document.addEventListener('submit', e => { if (e.target.id === 'af') { e.preventDefault(); doAuth(); } });
let searchTimer;
document.addEventListener('input', e => { if (e.target.id === 'ps') { clearTimeout(searchTimer); const v = e.target.value; searchTimer = setTimeout(() => runSearch(v), 350); }
  if (e.target.id === 'q') { S.q = e.target.value; $('#grid').innerHTML = gridHTML(); } });
document.addEventListener('change', e => { if (e.target.id === 'lang') { S.lang = e.target.value; saveSettings(); applyTheme(); render(true); openSettings(); } });
if (window.matchMedia) { const mq = matchMedia('(prefers-color-scheme: dark)'); if (mq.addEventListener) mq.addEventListener('change', () => { if (S.mode === 'system') applyTheme(); }); }
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.id === 'mi' && !e.shiftKey) { e.preventDefault(); const b = document.querySelector('[data-a="send"]'); if (b) b.click(); }
  if (e.key === 'Enter' && e.target.id === 'gi') ACT.gsend();
  if (e.key === 'Enter' && e.target.id === 'lvi') ACT.lvsend();
  if (e.key === 'Enter' && e.target.matches && e.target.matches('.lm')) e.target.click();
  if (e.key === 'Escape') { if (S.viewer) closeViewer(); else closeSheet(); }
  if (S.sv && !/INPUT|TEXTAREA/.test(e.target.tagName || '')) { if (e.key === 'ArrowRight') storyNext(); else if (e.key === 'ArrowLeft') storyPrev(); else if (e.key === 'Escape') closeStory(); }
  if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && S.tab === 'video' && $('#vf') && !$('#over').innerHTML && !$('#sheet').classList.contains('open') && !/INPUT|TEXTAREA|SELECT/.test((e.target.tagName || ''))) {
    e.preventDefault(); $('#vf').scrollBy({ top: (e.key === 'ArrowDown' ? 1 : -1) * $('#vf').clientHeight, behavior: 'smooth' });
  }
});

/* ---------- multiple accounts ---------- */
const ACC_KEY = 'kihelp.accounts';
const getAccounts = () => { try { return JSON.parse(store.get(ACC_KEY) || '[]') || []; } catch (e) { return []; } };
const putAccounts = a => store.set(ACC_KEY, JSON.stringify(a));
function saveAccount(session) {
  if (!session || !session.user || !session.refresh_token) return;
  const list = getAccounts(), u = session.user, p = (S.user && S.user.id === u.id && S.profile) ? S.profile : {}, cur = list.find(x => x.id === u.id);
  const rec = { id: u.id, email: u.email || '', name: p.display_name || (cur && cur.name) || (u.email || 'Member').split('@')[0], avatar: safeUrl(p.avatar_url) || (cur && cur.avatar) || null, rt: session.refresh_token };
  if (cur) Object.assign(cur, rec); else list.push(rec);
  putAccounts(list);
}
function openAccounts() {
  const list = getAccounts(), me = S.user && S.user.id;
  sheet(`<h2>Accounts</h2>${list.length ? list.map(a => `<div class="reqrow" style="padding-inline:0"><button data-a="accswitch" data-id="${a.id}" style="display:flex;gap:10px;align-items:center;flex:1;min-width:0">${av(a.name, a.id, 44, a.avatar)}<span class="tx"><b>${esc(a.name)}</b><span class="ls" style="display:block">${esc(a.email)}</span></span></button>${a.id === me ? '<span class="pbadge">Active</span>' : `<button class="ibtn" data-a="accrm" data-id="${a.id}" aria-label="Remove account">${I.x}</button>`}</div>`).join('') : '<div class="ls">No saved accounts yet.</div>'}
    <button class="btn alt" style="margin-top:12px" data-a="accadd">Add another account</button>
    <button class="optrow red" style="margin-top:8px" data-a="logoutall">Log out of all accounts</button>`);
}
function startAddAccount() { S.addingAccount = true; S.authMode = 'login'; showAuth(); }
async function switchAccount(id) {
  if (S.user && S.user.id === id) return closeSheet();
  const acc = getAccounts().find(x => x.id === id); if (!acc) return;
  S.switching = true; toast('Switching account...');
  try {
    const { data, error } = await sb.auth.refreshSession({ refresh_token: acc.rt });
    if (error || !data || !data.session) throw error || new Error('expired');
    closeSheet(); closeViewer(); closeStory(); $('#over').innerHTML = '';
    clearUserState(); await enter(data.session.user); toast('Switched to ' + acc.name);
  } catch (e) {
    putAccounts(getAccounts().filter(x => x.id !== id)); closeSheet();
    toast('Please log in to this account again'); S.addHint = acc.email; startAddAccount();
  } finally { S.switching = false; }
}

/* ---------- reports ---------- */
const REPORT_REASONS = [['spam', 'Spam or scam'], ['harassment', 'Harassment or bullying'], ['hate', 'Hate speech'], ['nudity', 'Nudity or sexual content'], ['violence', 'Violence or dangerous content'], ['fake', 'Fake account or impersonation'], ['illegal', 'Illegal items or activity'], ['other', 'Something else']];
function openReport(type, id, owner) {
  S.report = { type, id: String(id), owner: owner || null, reason: null };
  sheet(`<h2>Report</h2><p class="ls" style="margin:-4px 0 10px">Why are you reporting this? Your report is private.</p>
    <div id="rr">${REPORT_REASONS.map(([k, l]) => `<button class="optrow" data-a="rreason" data-id="${k}"><span>${l}</span></button>`).join('')}</div>
    <div class="fld" style="margin-top:10px"><textarea id="rd" maxlength="500" placeholder="Add details (optional)"></textarea></div>
    <button class="btn" id="rsend" data-a="rsubmit">Send report</button>`);
}

/* ---------- terms, privacy and community rules ---------- */
const CONTACT_EMAIL = 'kihelpcompany@gmail.com'; /* put your support email here, for example 'support@yourname.com' */
const LEGAL_DATE = 'October 2026';
const LEGAL = {
  terms: { title: 'Terms of Use', sections: [
    ['Agreeing to these terms', [`By creating an account or using KiHelp you agree to these Terms, the Privacy Policy and the Community rules. If you do not agree, please do not use KiHelp.`]],
    ['Who can use KiHelp', [`KiHelp is for people aged 13 and over, or the minimum age in your country if it is higher. You must give true information when you sign up.`]],
    ['Your account', [`You are responsible for everything that happens under your account. Keep your password private and tell us if you think someone else has used your account. You may keep more than one account, but you must not use accounts to avoid a ban or to mislead people.`]],
    ['Your content', [`You own what you post. When you post, you give KiHelp permission to store it and show it inside the service to the people you chose, so that the service can work. You promise that you have the right to post it and that it follows the Community rules.`, `This permission ends when you delete the content or your account, except for copies in backups, and for content that other people have already shared or saved.`]],
    ['What you must not do', [`Do not break the law, harass or threaten people, post harmful or sexual content, impersonate others, spread spam or scams, copy other people's work without permission, or try to hack, overload, scrape or misuse KiHelp. The Community rules explain this in more detail.`]],
    ['Marketplace', [`KiHelp lets people list items and talk to each other. KiHelp is not part of any sale, does not check items or sellers, and does not handle payment or delivery unless the app clearly says so. Check items before you pay, meet in safe places, and follow your local laws. Listings for prohibited items will be removed.`]],
    ['Reports and enforcement', [`You can report content in the app. We may remove content, limit features, suspend or close accounts that break these terms or the Community rules, or when this is needed to protect people or to follow the law.`]],
    ['Changes to the service', [`KiHelp is still growing. We may change, pause or stop features, and the service may sometimes have errors or be unavailable.`]],
    ['No promises about the service', [`KiHelp is provided as it is and as available. We do not promise that it will always work without errors or interruptions.`]],
    ['Limits on responsibility', [`As far as the law allows, KiHelp and its team are not responsible for losses that come from your use of the service, from content posted by other people, or from dealings between users. Nothing in these terms limits rights that you have under the law and that cannot be limited.`]],
    ['Ending your use', [`You can stop using KiHelp at any time. You can delete your account in Settings.`]],
    ['Changes to these terms', [`We may update these terms. If you keep using KiHelp after an update, you accept the new terms. The date at the top shows the latest version.`]]
  ] },
  privacy: { title: 'Privacy Policy', sections: [
    ['About this policy', [`KiHelp is a social network, short-video, groups and marketplace service that runs in your browser. This policy explains what information we collect, why we collect it, and the choices you have.`]],
    ['What we collect', [`Account details: your email address, your password (kept only in scrambled form by our sign-in service), your name, and optionally your username, country, bio and profile photo.`, `Things you post or send: posts, comments, photos, videos, stories, short videos, group chats, direct messages, files and voice messages, marketplace listings, events, likes, follows, friend requests, blocks, saved items and reports.`, `Optional contact details: if you add a phone number, only you can see it. It is used only so that people who already know your exact number can find you, and only if you turn that option on. The same applies to finding you by email.`, `Technical data: our hosting and service providers may record technical information such as IP address, browser type and visit times to keep the service running and secure.`, `On your device: we store your sign-in session, the accounts you added for quick switching, and your settings (such as dark mode and language) in your browser's local storage.`]],
    ['How we use it', [`We use your information to run and improve KiHelp, to show your content to the people you choose, to keep the service safe (for example, handling reports and stopping spam), and to contact you about your account. We do not sell your personal data.`]],
    ['Who can see what', [`Public posts, public profiles, public groups and public stories can be seen by anyone who uses KiHelp. Friends-only content is seen only by your accepted friends. Posts set to Only me are seen only by you.`, `Direct messages are seen by the people in the conversation. Files sent in direct chats are stored privately. Group chats are seen by group members.`, `Photos and videos you upload to posts, profiles, stories and listings are stored at web addresses that are hard to guess but are not password-protected. Anyone who has an address can open the file, even if the post was later hidden or deleted. Do not upload anything you need to keep secret.`]],
    ['Service providers', [`We use Supabase for the database, sign-in and file storage (our database is hosted in the European Union, in Ireland), GitHub Pages to host the website, and content delivery services (jsDelivr or unpkg) and Google Fonts to load code and fonts. These providers process data for us under their own terms. We may also share information when the law requires it or to protect people's safety.`]],
    ['How long we keep it', [`We keep your information while your account exists. You can delete posts, comments and messages you sent at any time. You can delete your account in Settings, which removes your profile and the content linked to it. Uploaded files may stay in storage for a short time before they are cleaned up, and copies may remain briefly in backups.`]],
    ['Your choices', [`You can edit your profile, choose who sees each post, turn email and phone search on or off, block people, report content, and delete your account. If you have questions about your information, contact us.`]],
    ['Children', [`KiHelp is for people aged 13 and over, or the minimum age in your country if it is higher. If you believe a younger child has an account, please report it or contact us and we will remove it.`]],
    ['Security', [`We use reasonable technical measures such as encrypted connections and access rules in our database. No service is completely secure, so please use a strong password and keep it private.`]],
    ['Changes to this policy', [`We may update this policy. If we make important changes we will tell you in the app. The date at the top shows the latest version.`]]
  ] },
  rules: { title: 'Community rules', sections: [
    ['Be kind', [`Treat people with respect. No bullying, harassment or threats. No hate against people because of who they are, such as their race, ethnicity, nationality, religion, gender, sexual orientation or disability.`]],
    ['Keep people safe', [`No violence, graphic gore, or content that encourages self-harm, dangerous acts or crime. No nudity or sexually explicit content.`, `Sexual content involving children is never allowed. We remove it, close the account, and may report it to the authorities.`]],
    ['Be real', [`No fake accounts, impersonation, scams, spam, fake reviews or misleading offers. Never ask people for their passwords or trick them into sending money.`]],
    ['Respect privacy', [`Do not share other people's private information, such as phone numbers, addresses, private photos or private messages, without their permission.`]],
    ['Respect creators', [`Only post photos, videos, music and writing that you made or have permission to share.`]],
    ['Marketplace rules', [`Do not sell weapons, illegal drugs, stolen or counterfeit goods, dangerous materials, or anything that is illegal where you live. Describe items honestly, use real photos and state clear prices.`]],
    ['Groups and events', [`Group admins are responsible for keeping their groups within these rules and for removing members who break them. Events must not be used to plan harm.`]],
    ['Reporting and what happens next', [`Use Report on posts, comments, videos, stories, groups and profiles. Reports are private. You can also Block anyone to stop them contacting you.`, `If something breaks these rules we may remove it, warn you, limit features, suspend or close accounts. If you think we made a mistake, please contact us.`]]
  ] }
};
function openLegal(k) {
  const d = LEGAL[k]; if (!d) return;
  $('#legal').innerHTML = `<div class="legal-wrap"><header><button class="ibtn flip" data-a="legalx" aria-label="Close">${I.back}</button><b class="ttl">${esc(d.title)}</b></header>
    <div class="legal-body"><p class="ls">Last updated: ${LEGAL_DATE}</p>${d.sections.map(([h, ps]) => `<h3>${esc(h)}</h3>${ps.map(p => `<p>${esc(p)}</p>`).join('')}`).join('')}
    ${CONTACT_EMAIL ? `<h3>Contact</h3><p>${esc(CONTACT_EMAIL)}</p>` : ''}
    <p class="ls" style="margin-top:20px"><button class="lk2" data-a="legal" data-id="terms">Terms</button> · <button class="lk2" data-a="legal" data-id="privacy">Privacy</button> · <button class="lk2" data-a="legal" data-id="rules">Rules</button></p></div></div>`;
  $('#legal').classList.add('open'); $('#legal').scrollTop = 0;
}

/* ---------- install as an app, updates, offline notice ---------- */
let deferredInstall = null;
const isStandalone = () => (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
function installBar() {
  if (isStandalone() || store.get('kihelp.installDismissed')) return '';
  if (!deferredInstall && !isIOS) return '';
  return `<div class="instbar"><span>Install KiHelp on your phone</span><button class="btn sm2" data-a="install">Install</button><button class="ibtn" data-a="instx" aria-label="Dismiss">${I.x}</button></div>`;
}
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstall = e; if (S.user && S.tab === 'home' && !$('#over').innerHTML) render(true); });
window.addEventListener('appinstalled', () => { deferredInstall = null; toast('KiHelp is installed'); if (S.user && S.tab === 'home' && !$('#over').innerHTML) render(true); });
function showUpdateBar() {
  if ($('#upd')) return;
  const d = document.createElement('div'); d.id = 'upd'; d.className = 'upd';
  d.innerHTML = 'A new version is ready <button data-a="reload">Refresh</button>';
  document.body.appendChild(d);
}
document.addEventListener('kihelp-update', showUpdateBar);
if (window.__kihelpUpdate) showUpdateBar();
window.addEventListener('offline', () => toast('You are offline'));
window.addEventListener('online', () => toast('Back online'));

/* ---------- back button, double-back to exit, staying in place after refresh ---------- */
const H = { n: 0, ignore: 0, last: 0 };
function layers() {
  const L = [], on = id => { const e = $('#' + id); return !!(e && e.classList.contains('open')); };
  if (on('call')) L.push('call');
  if (document.querySelector('.imged')) L.push('imged');
  if (on('sheet')) L.push('sheet');
  if (on('story')) L.push('story');
  if (on('live')) L.push('live');
  if (S.gc) L.push('gcall');
  if ($('#cpanel')) L.push('cpanel');
  if ($('#recov')) L.push('recov');
  if ($('#lfeed')) L.push('lfeed');
  if (on('viewer')) L.push('viewer');
  const ov = $('#over') && $('#over').innerHTML.trim() ? Math.max(1, S.ovStack.length) : 0;
  for (let i = 0; i < ov; i++) L.push('over');
  if (S.user && S.tab !== 'home') L.push('tab');
  return L;
}
function legacyBack() {
  clearInterval(S.gpoll); S.g = null; stopRecCancel(); S.reply = null; S.editM = null; clearInterval(S.poll); S.openThread = null; S.prof = null;
  S.ovStack.length = 0; setPageKey = null; $('#over').innerHTML = ''; render(true); if (S.tab === 'chat') refresh();
}
function closeTop(name) {
  if (name === 'call') { if (S.incoming && !S.call) { declineCall(); return true; } toast('End the call first'); return false; }
  if (name === 'imged') { const b = document.querySelector('.imged [data-ie="cancel"]'); if (b) b.click(); return true; }
  if (name === 'sheet') { closeSheet(); return true; }
  if (name === 'story') { closeStory(); return true; }
  if (name === 'live') { if (S.live && S.live.role === 'viewer') { leaveLive(); return true; } toast('Tap End to finish your live'); return false; }
  if (name === 'gcall') { toast('Tap Leave to leave the call'); return false; }
  if (name === 'cpanel') { closeCpanel(); return true; }
  if (name === 'recov') { closeRecorder(); return true; }
  if (name === 'lfeed') { closeLiveFeed(); return true; }
  if (name === 'viewer') { closeViewer(); return true; }
  if (name === 'over') {
    clearInterval(S.gpoll); clearInterval(S.poll); S.openThread = null; stopRecCancel(); S.reply = null; S.editM = null;
    if (S.ovStack.length > 1) {
      S.ovStack.pop(); const top = S.ovStack[S.ovStack.length - 1]; S.g = null; S.prof = null; S.navBack = true; setPageKey = null;
      try { top.fn(); } catch (e) {} finally { S.navBack = false; }
      return true;
    }
    legacyBack(); return true;
  }
  if (name === 'tab') { S.tab = 'home'; render(); refresh(); return true; }
  return true;
}
function syncHist() {
  if (!S.user) return;
  if (!$('#over').innerHTML.trim()) { S.ovStack.length = 0; setPageKey = null; }
  const d = layers().length;
  if (d > H.n) { for (let i = H.n; i < d; i++) history.pushState({ k: 'l' }, ''); H.n = d; }
  else if (d < H.n) { const diff = H.n - d; H.n = d; H.ignore++; history.go(-diff); }
}
function exitBack() {
  const now = Date.now();
  if (now - H.last < 2200) { history.back(); return; }
  H.last = now; toast('Press back again to exit'); history.pushState({ k: 'guard' }, '');
}
window.addEventListener('popstate', () => {
  if (H.ignore > 0) { H.ignore--; return; }
  if (!S.user) return;
  const L = layers();
  if (L.length) { H.n = Math.max(0, H.n - 1); if (!closeTop(L[0])) { history.pushState({ k: 'l' }, ''); H.n++; } setTimeout(syncHist, 0); return; }
  const k = history.state && history.state.k;
  if (!k || k === 'base') exitBack(); else history.back();
});
(function () {
  const st = history.state && history.state.k;
  if (st === 'guard') { /* page was refreshed: keep the stack */ }
  else if (st === 'l') history.replaceState({ k: 'guard' }, '');
  else { history.replaceState({ k: 'base' }, ''); history.pushState({ k: 'guard' }, ''); }
  const hq = () => setTimeout(syncHist, 0);
  ['sheet', 'viewer', 'story', 'call', 'live'].forEach(id => { const e = document.getElementById(id); if (e) new MutationObserver(hq).observe(e, { attributes: true, attributeFilter: ['class'] }); });
  new MutationObserver(hq).observe(document.getElementById('over'), { childList: true });
  new MutationObserver(hq).observe(document.getElementById('app'), { childList: true });
  ['openThread', 'openUser', 'openPost', 'openGroup', 'openGroups', 'openEvents', 'openSaved', 'openBlocked', 'openWallet', 'openSearch', 'openSettingsHub', 'openSetPage', 'openDashboard', 'openOrders', 'openRfqHub', 'openLists', 'openWishlist', 'openCart', 'openTagReqs', 'openCollabs', 'openVideoSearch', 'openPostSearch', 'openStore', 'openFollowReqs', 'openDelivery', 'openDrafts', 'openFollowList', 'openStoryComposer', 'openMyLives'].forEach(name => {
    const f = window[name]; if (typeof f !== 'function') return;
    window[name] = function () {
      const args = [].slice.call(arguments), sig = name + JSON.stringify(args.filter(a => typeof a !== 'object'));
      if (!S.navBack && S.user) { const top = S.ovStack[S.ovStack.length - 1]; if (!top || top.sig !== sig) S.ovStack.push({ sig, name, args, fn: () => f.apply(null, args) }); }
      return f.apply(this, arguments);
    };
  });
  const save = () => {
    try {
      const top = S.ovStack[S.ovStack.length - 1], pre = top && ({ openUser: '#u=', openThread: '#c=', openPost: '#p=', openGroup: '#g=' })[top.name];
      const route = pre && typeof top.args[0] === 'string' ? pre + top.args[0] : '';
      if (S.user) localStorage.setItem('kihelp.view', JSON.stringify({ tab: S.tab, route, sc: ($('#main') || {}).scrollTop || 0, t: Date.now() }));
    } catch (e) {}
  };
  window.addEventListener('pagehide', save);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') save(); });
  try {
    const v = JSON.parse(localStorage.getItem('kihelp.view') || 'null');
    if (v && Date.now() - v.t < 3600000 && !location.hash) { S.restoreTab = v.tab; S.restoreScroll = v.sc || 0; if (v.route) S.pendingRoute = v.route; }
  } catch (e) {}
})();

/* ---------- see more, post frame, suggested people ---------- */
let clampQ = 0;
function fitClamps() {
  document.querySelectorAll('.clamp').forEach(el => {
    const nx = el.nextElementSibling;
    if (nx && nx.classList.contains('seemore')) return;
    const lh = parseFloat(getComputedStyle(el).lineHeight) || 20, lines = el.classList.contains('bt') ? 4 : 3;
    if (!el.classList.contains('open')) {
      if (el.scrollHeight > el.clientHeight + 2) { const b = document.createElement('button'); b.className = 'seemore'; b.setAttribute('data-a', 'xpand'); b.textContent = 'See more'; el.insertAdjacentElement('afterend', b); }
    } else if (el.scrollHeight > lh * lines + 6) {
      const b = document.createElement('button'); b.className = 'seemore'; b.setAttribute('data-a', 'xpand'); b.textContent = 'See less'; el.insertAdjacentElement('afterend', b);
    }
  });
}
function setPostRatio(t) {
  const car = t.closest && t.closest('.pcar'); if (!car || car.dataset.ar) return;
  const first = car.querySelector('.pit'); if (!first || !first.contains(t)) return;
  const w = t.naturalWidth || t.videoWidth, h = t.naturalHeight || t.videoHeight; if (!w || !h) return;
  car.style.setProperty('--ar', Math.min(1.91, Math.max(0.8, w / h)).toFixed(3)); car.dataset.ar = '1';
}
document.addEventListener('load', e => { if (e.target && e.target.tagName === 'IMG') setPostRatio(e.target); }, true);
document.addEventListener('loadedmetadata', e => { if (e.target && e.target.tagName === 'VIDEO') setPostRatio(e.target); }, true);
async function loadSuggest() {
  const { data, error } = await sb.rpc('suggest_people', { p_limit: 15 }); if (error) throw error;
  S.suggest = data || []; S.suggest.forEach(p => { S.pf[p.id] = Object.assign({}, S.pf[p.id], p); });
}
function suggestStrip() {
  if (S.hideSuggest || !S.suggest) return '';
  const cards = S.suggest.filter(p => !S.following.has(p.id)).slice(0, 12).map(p => `<div class="sgcard"><button class="sgx" data-a="sgdismiss" data-id="${p.id}" aria-label="Hide">${I.x}</button><button class="sgav" data-a="user" data-id="${p.id}">${avOf(p.id, 64)}</button><b>${esc(p.display_name || 'Member')}</b><small>${Number(p.mutual) > 0 ? p.mutual + ' mutual' : p.username ? '@' + esc(p.username) : 'Suggested'}</small><button class="btn sm2 fbtn" data-a="qfollow" data-id="${p.id}">Follow</button></div>`).join('');
  return cards ? `<div class="sgstrip"><div class="sgh"><h3 class="sub" style="padding:0">Suggested for you</h3><button class="chip" data-a="sgall">See all</button></div><div class="vrail">${cards}</div></div>` : '';
}
async function paintSuggestList() {
  const box = $('#pres'); if (!box) return;
  try { if (!S.suggest) await loadSuggest(); } catch (e) { return; }
  const list = (S.suggest || []).filter(p => !S.following.has(p.id)); if (!$('#pres') || !list.length || ($('#ps') && $('#ps').value.trim())) return;
  $('#pres').innerHTML = `<h3 class="sub">Suggested for you</h3>` + list.map(p => `<div class="reqrow"><button data-a="user" data-id="${p.id}" style="display:flex;gap:10px;align-items:center;flex:1;min-width:0">${avOf(p.id, 46)}<span class="tx"><b>${esc(p.display_name || 'Member')}</b><span class="ls" style="display:block">${p.username ? '@' + esc(p.username) : ''}${Number(p.mutual) > 0 ? ' · ' + p.mutual + ' mutual' : ''}</span></span></button><button class="btn sm2 fbtn" data-a="qfollow" data-id="${p.id}">Follow</button></div>`).join('');
}

/* ---------- saving lives and looking after them ---------- */
function startReplayRecording(L) {
  if (!L.save || !window.MediaRecorder || !L.tracks || !L.tracks[0] || !L.tracks[1]) return;
  const mime = ['video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4'].find(m => MediaRecorder.isTypeSupported(m)); if (!mime) return;
  const R = L.rec = { mime, ext: mime.indexOf('mp4') >= 0 ? 'mp4' : 'webm', n: 0, ok: 0, stop: false, queue: Promise.resolve() };
  let stream; try { stream = new MediaStream([L.tracks[0].getMediaStreamTrack(), L.tracks[1].getMediaStreamTrack()]); } catch (e) { L.rec = null; return; }
  const part = () => {
    if (R.stop) return;
    let mr; try { mr = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: S.saver ? 450000 : 800000, audioBitsPerSecond: 64000 }); } catch (e) { return; }
    const chunks = []; R.cur = mr;
    mr.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
    mr.onstop = () => { const idx = R.n++, blob = new Blob(chunks, { type: mime.split(';')[0] }); if (blob.size > 1000) R.queue = R.queue.then(() => uploadReplayPart(L, idx, blob)).catch(() => {}); if (!R.stop) part(); };
    try { mr.start(); } catch (e) { return; }
    R.timer = setTimeout(() => { try { if (mr.state !== 'inactive') mr.stop(); } catch (e) {} }, 60000);
  };
  part();
}
async function uploadReplayPart(L, idx, blob) {
  const R = L.rec; if (!R) return; const path = `${S.user.id}/live/${L.id}/${idx}.${R.ext}`;
  for (let a = 0; a < 3; a++) {
    const { error } = await sb.storage.from('media').upload(path, blob, { contentType: blob.type, cacheControl: '31536000' });
    if (!error || /exist|duplicate/i.test(error.message || '')) { R.ok = Math.max(R.ok, idx + 1); return; }
    await new Promise(r => setTimeout(r, 1500 * (a + 1)));
  }
}
async function finishReplayRecording(L) {
  const R = L.rec; if (!R) return 0; R.stop = true; clearTimeout(R.timer);
  await new Promise(res => {
    const mr = R.cur;
    if (mr && mr.state !== 'inactive') { const prev = mr.onstop; mr.onstop = () => { try { prev(); } catch (e) {} res(); }; try { mr.stop(); } catch (e) { res(); } } else res();
  });
  await R.queue.catch(() => {});
  if (R.ok > 0) await sb.rpc('save_live_replay', { p_stream: L.id, p_parts: R.ok, p_ext: R.ext, p_seconds: Math.floor((Date.now() - L.started) / 1000) });
  return R.ok;
}
const replayUrl = (s, i) => `${SUPA_URL}/storage/v1/object/public/media/${s.host_id}/live/${s.id}/${i}.${s.replay_ext}`;
const mmss = n => Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0');
async function openMyLives() {
  $('#over').innerHTML = `<div class="screen"><header><button class="ibtn flip" data-a="back" aria-label="Back">${I.back}</button><b class="ttl">My lives</b></header><div class="setbody" id="mlbody"><div class="empty" style="padding:40px">Loading...</div></div></div>`;
  const { data, error } = await sb.from('live_streams').select('id,host_id,title,started_at,ended_at,peak_viewers,replay_parts,replay_ext,replay_seconds,replay_public,status').eq('host_id', S.user.id).order('started_at', { ascending: false }).limit(50);
  const b = $('#mlbody'); if (!b) return;
  if (error) { b.innerHTML = '<div class="empty" style="padding:40px">Could not load your lives.</div>'; return; }
  S.myLives = data || [];
  for (const s of S.myLives) { if (s.replay_parts > 0 && s.status !== 'live' && lvExp(s) < Date.now()) { try { await wipeReplayFiles(s); await sb.rpc('clear_live_replay', { p_stream: s.id }); s.replay_parts = 0; s.replay_public = false; } catch (e) {} } }
  b.innerHTML = S.myLives.length ? `<p class="ls" style="padding:12px 16px">Lives you saved stay here. You can watch them, share them to your profile, or delete them anytime.</p>` + S.myLives.map(s => {
    const secs = s.replay_seconds || (s.ended_at ? Math.max(0, Math.floor((new Date(s.ended_at) - new Date(s.started_at)) / 1000)) : 0);
    return `<button class="evrow" data-a="lvrow" data-id="${s.id}"><span class="evd"><b>${new Date(s.started_at).getDate()}</b><small>${esc(new Date(s.started_at).toLocaleString([], { month: 'short' }))}</small></span><span class="tx"><b>${esc(s.title || 'Live')}</b><span class="l">${mmss(secs)} · up to ${s.peak_viewers} watching</span></span><span class="pbadge">${s.status === 'live' ? 'Live now' : s.replay_parts > 0 ? (s.replay_public ? 'Shared' : 'Saved') + ' · ' + lvLeft(s) : 'No copy'}</span></button>`;
  }).join('') : '<div class="empty" style="padding:50px 24px">No lives yet.<br>Tap Create, then Go live.</div>';
}
function openReplay(s) {
  S.viewer = { items: [], idx: 0, dl: false }; const v = $('#viewer');
  v.innerHTML = `<div class="vwtop"><button class="vwb" data-a="vclose" aria-label="Close">${I.x}</button><span id="rpn">Part 1 / ${s.replay_parts}</span><span style="width:44px"></span></div><div class="vwrail" style="display:grid;place-items:center"><video id="rpv" controls autoplay playsinline style="max-width:100%;max-height:100%"></video></div>`;
  v.classList.add('open'); let i = 0; const el = $('#rpv');
  const play = () => { el.src = replayUrl(s, i); el.play().catch(() => {}); const n = $('#rpn'); if (n) n.textContent = 'Part ' + (i + 1) + ' / ' + s.replay_parts; };
  const next = () => { if (i < s.replay_parts - 1) { i++; play(); } };
  el.onended = next; el.onerror = next; play();
}
async function wipeReplayFiles(s) {
  const paths = []; for (let i = 0; i < (s.replay_parts || 0); i++) paths.push(`${S.user.id}/live/${s.id}/${i}.${s.replay_ext}`);
  for (let k = 0; k < paths.length; k += 50) { try { await sb.storage.from('media').remove(paths.slice(k, k + 50)); } catch (e) {} }
}

/* Link base for sharing: inside an Android or iOS app the address is local, so use the public website address from index.html */
function publicBase() {
  const m = document.querySelector('meta[name="kihelp-public-url"]'), u = m && m.content ? m.content.trim() : '';
  return u ? u.replace(/\/?$/, '/') : location.origin + location.pathname;
}
async function boot() {
  try { const tm = /^#t=([0-9a-f]{20,40})$/i.exec(location.hash || ''); if (tm) setTimeout(() => openTripPublic(tm[1]), 300); } catch (e) {}
  const hm = location.hash.match(/^#v=([0-9a-f-]{36})$/i); if (hm) S.focusVideo = hm[1];
  const hp = location.hash.match(/^#p=([0-9]{1,15})$/); if (hp) S.focusPost = hp[1];
  const hr = location.hash.match(/^#(c|u|call|n)=/); if (hr) S.pendingRoute = location.hash;
  const hg = location.hash.match(/^#g=([0-9a-f-]{36})$/i); if (hg) S.focusGroup = hg[1];
  const lg = location.hash.match(/^#(privacy|terms|rules)$/i); if (lg) S.focusLegal = lg[1].toLowerCase();
  applyTheme(); render();
  if (S.focusLegal) { openLegal(S.focusLegal); S.focusLegal = null; }
  if (!sb) return showAuth('Could not load the sign-in service. Check your internet and refresh.');
  sb.auth.onAuthStateChange((ev, session) => {
    if (session && session.user && (ev === 'SIGNED_IN' || ev === 'TOKEN_REFRESHED' || ev === 'INITIAL_SESSION')) saveAccount(session);
    if (ev === 'SIGNED_OUT' && S.user && !S.switching) resetSession();
  });
  const { data } = await sb.auth.getSession();
  if (data && data.session) enter(data.session.user); else showAuth();
}
boot();


/* end of app.js */
