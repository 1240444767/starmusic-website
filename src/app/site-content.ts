import { Localized } from './core/i18n';

/**
 * GitHub 账号与「官网仓库」。
 *
 * App 源码是闭源的，所以官网上所有 GitHub 入口都指向这个**公开的官网仓库**：
 * 它只放官网源码，Release 页当网盘用，专门挂 APK —— 访客下载 Release 资产不需要登录。
 * 仓库建好后只要改这里的 repo 一处，全站链接跟着变。
 */
export const GITHUB = {
  owner: '1240444767',
  repo: 'starmusic-website',
} as const;

/** 公开的官网仓库地址（官网源码 + APK Releases 都在这里） */
export const SITE_REPO_URL = `https://github.com/${GITHUB.owner}/${GITHUB.repo}`;

/** 应用与仓库的固定信息（改这里就能全站生效） */
export const APP = {
  name: { zh: '星音乐', en: 'StarMusic' } satisfies Localized,
  /** 兜底版本号：有 releases.json 时以它为准 */
  version: '2.4.3',
  packageId: 'com.starbox.starmusic',
  siteRepoUrl: SITE_REPO_URL,
  releasesUrl: `${SITE_REPO_URL}/releases`,
  latestReleaseUrl: `${SITE_REPO_URL}/releases/latest`,
  issuesUrl: `${SITE_REPO_URL}/issues`,
} as const;

/** 某个版本的 APK 直链；url 优先（网盘等），其次 GitHub 资产，最后退回该版本的 Release 页面 */
export function releaseDownloadUrl(entry: { tag: string; asset?: string; url?: string }): string {
  if (entry.url) return entry.url;
  return entry.asset
    ? `${APP.releasesUrl}/download/${entry.tag}/${entry.asset}`
    : `${APP.releasesUrl}/tag/${entry.tag}`;
}

/**
 * 下载线路（多源镜像开关）。
 *
 * GitHub 的 Release 资产在国内常连不上，所以除了直连，再并列几条第三方公益加速线路供访客切换：
 * 它们只把 GitHub 链接原样转发（`前缀 + GitHub 原始链接`），不保存任何文件。
 * 线路由第三方维护、随时可能失效，因此默认永远是 GitHub 直连，某条不通就换一条或换回直连。
 */
export interface DownloadSource {
  id: string;
  label: Localized;
  /** 空字符串 = GitHub 直连；其它是转发前缀，直接拼在 GitHub 原始链接前面 */
  prefix: string;
  /** 固定下载地址（如网盘）：填了就直接用它，不再拼接 GitHub 链接 */
  url?: string;
}

export const DOWNLOAD_SOURCES: DownloadSource[] = [
  { id: 'github', label: { zh: 'GitHub 直连', en: 'GitHub' }, prefix: '' },
  { id: 'gh-proxy', label: { zh: 'gh-proxy', en: 'gh-proxy' }, prefix: 'https://gh-proxy.com/' },
  { id: 'llkk', label: { zh: 'llkk', en: 'llkk' }, prefix: 'https://gh.llkk.cc/' },
  { id: 'ghfast', label: { zh: 'ghfast', en: 'ghfast' }, prefix: 'https://ghfast.top/' },
  { id: 'ghproxy', label: { zh: 'ghproxy', en: 'ghproxy' }, prefix: 'https://ghproxy.net/' },
  {
    id: 'feijipan',
    label: { zh: '小飞机网盘', en: 'Feijipan' },
    prefix: '',
    url: 'https://share.feijipan.com/s/qOg7S2Vx',
  },
];

/** 记住访客选的线路 */
export const SOURCE_STORAGE_KEY = 'st-dl-source';

/** 把某条线路的前缀套到 GitHub 原始链接上；固定网盘地址直接返回 */
export function sourceDownloadUrl(source: DownloadSource, url: string): string {
  if (source.url) return source.url;
  return source.prefix ? source.prefix + url : url;
}

/** 镜像线路的说明文案 */
export const MIRROR_NOTE: Localized = {
  zh: '镜像为第三方公益加速线路，只转发 GitHub 链接、不保存文件；小飞机网盘为独立备份线路。某条线路不通时换一条即可。',
  en: 'Mirrors are community-run GitHub proxies that only forward the link and store nothing; Feijipan is a separate backup download. Switch to another source if a route fails.',
};

export interface NavItem {
  /** 锚点 id，同时也是滚动定位目标 */
  id: string;
  label: Localized;
}

export const NAV: NavItem[] = [
  { id: 'features', label: { zh: '功能', en: 'Features' } },
  { id: 'preview', label: { zh: '界面预览', en: 'Screenshots' } },
  { id: 'play', label: { zh: '玩一玩', en: 'Playground' } },
  { id: 'platforms', label: { zh: '音乐平台', en: 'Platforms' } },
  { id: 'changelog', label: { zh: '更新日志', en: 'Changelog' } },
  { id: 'download', label: { zh: '下载', en: 'Download' } },
];

// -----------------------------------------------------------------------------
// 「玩一玩」区块：主题种子色 + 猜你想搜，两段纯前端演示
// -----------------------------------------------------------------------------

export interface ThemeSeedPreset {
  name: Localized;
  hex: string;
}

/** App 设置页的 12 套主题种子色，取值与 `ThemeSeed.kt` 的 presets 一一对应 */
export const THEME_SEEDS: ThemeSeedPreset[] = [
  { name: { zh: '默认蓝', en: 'Default blue' }, hex: '#2f6fed' },
  { name: { zh: '靛蓝', en: 'Indigo' }, hex: '#4f46e5' },
  { name: { zh: '青蓝', en: 'Cyan blue' }, hex: '#0097a7' },
  { name: { zh: '翠绿', en: 'Emerald' }, hex: '#2e9e5b' },
  { name: { zh: '墨绿', en: 'Deep green' }, hex: '#2f6f5e' },
  { name: { zh: '柠檬', en: 'Lime' }, hex: '#8fbf2e' },
  { name: { zh: '橙', en: 'Orange' }, hex: '#f28c28' },
  { name: { zh: '珊瑚红', en: 'Coral' }, hex: '#e5534b' },
  { name: { zh: '玫红', en: 'Rose' }, hex: '#e0489b' },
  { name: { zh: '紫', en: 'Violet' }, hex: '#8b5cf6' },
  { name: { zh: '棕', en: 'Brown' }, hex: '#8d6e63' },
  { name: { zh: '灰蓝', en: 'Slate blue' }, hex: '#5a6b8c' },
];

/** App 的默认种子色（ThemeSeed.DEFAULT） */
export const DEFAULT_SEED = THEME_SEEDS[0].hex;

/** 访客选过的种子色存这里 */
export const SEED_STORAGE_KEY = 'st-seed';

/** 「猜你想搜」演示用的联想词池（真实 App 是四个平台接口并发返回） */
export const SEARCH_HINTS: Localized[] = [
  { zh: '周杰伦', en: 'Jay Chou' },
  { zh: '林俊杰', en: 'JJ Lin' },
  { zh: '陈奕迅', en: 'Eason Chan' },
  { zh: '邓紫棋', en: 'G.E.M.' },
  { zh: '五月天', en: 'Mayday' },
  { zh: '李荣浩', en: 'Li Ronghao' },
  { zh: '毛不易', en: 'Mao Buyi' },
  { zh: '薛之谦', en: 'Joker Xue' },
  { zh: '张韶涵', en: 'Angela Chang' },
  { zh: '王菲', en: 'Faye Wong' },
  { zh: '民谣', en: 'Folk' },
  { zh: '摇滚', en: 'Rock' },
  { zh: '粤语', en: 'Cantopop' },
  { zh: '古风', en: 'Guofeng' },
  { zh: '电子', en: 'Electronic' },
  { zh: '钢琴', en: 'Piano' },
  { zh: '爵士', en: 'Jazz' },
  { zh: '纯音乐', en: 'Instrumental' },
  { zh: '轻音乐', en: 'Easy listening' },
  { zh: '华语', en: 'Mandopop' },
  { zh: '欧美', en: 'Western pop' },
  { zh: '日系', en: 'J-pop' },
  { zh: '深夜', en: 'Late night' },
  { zh: '通勤', en: 'Commute' },
  { zh: '学习', en: 'Study' },
  { zh: '助眠', en: 'Sleep' },
  { zh: '运动', en: 'Workout' },
  { zh: '怀旧', en: 'Nostalgic' },
];

export interface Stat {
  value: string;
  label: Localized;
}

export const STATS: Stat[] = [
  { value: '5', label: { zh: '个音乐平台聚合', en: 'music platforms' } },
  { value: '12', label: { zh: '套主题种子色', en: 'theme seed colors' } },
  { value: '30', label: { zh: '首每日推荐', en: 'daily picks' } },
  { value: 'M3E', label: { zh: 'Material 3 Expressive', en: 'Material 3 Expressive' } },
];

export interface Feature {
  icon: string;
  title: Localized;
  desc: Localized;
}

export const FEATURES: Feature[] = [
  {
    icon: 'layers',
    title: { zh: '五平台聚合', en: 'Five platforms, one app' },
    desc: {
      zh: '搜索、歌单、榜单与歌手一次汇总，覆盖酷我、酷狗、QQ 音乐与网易云音乐，切换平台不用换应用。',
      en: 'Search, playlists, charts and artists from Kuwo, Kugou, QQ Music and NetEase Cloud Music in a single client.',
    },
  },
  {
    icon: 'search',
    title: { zh: '猜你想搜', en: 'Search suggestions' },
    desc: {
      zh: '边打字边联想：五个平台并发取词、轮流混排再去重，点一下关键词直接开搜。',
      en: 'Type-ahead suggestions fetched from all five providers in parallel, interleaved, de-duplicated and one tap away from a search.',
    },
  },
  {
    icon: 'sparkle',
    title: { zh: '每日推荐 · 新歌速递', en: 'Daily picks & new songs' },
    desc: {
      zh: '每天固定一份 30 首推荐并缓存在本地，与「新歌速递」跨区块自动去重，素材不足时用榜单补位。',
      en: 'A stable 30-track daily mix cached on device, de-duplicated against the new-release row and topped up from charts when needed.',
    },
  },
  {
    icon: 'palette',
    title: { zh: '主题种子色', en: 'Theme seed colors' },
    desc: {
      zh: '内置 12 套预设配色（默认蓝 #2F6FED 起），选中一个种子色即可全应用即时换肤。',
      en: 'Twelve built-in palettes starting from the default blue #2F6FED — pick a seed colour and the whole app re-themes instantly.',
    },
  },
  {
    icon: 'star',
    title: { zh: 'Material 3 Expressive', en: 'Material 3 Expressive' },
    desc: {
      zh: '大圆角形状、胶囊按钮、形状化图标与动态配色，界面全部按 M3E 规范实现。',
      en: 'Expressive shapes, pill-shaped controls, shape morphing and dynamic colour, all built to the Material 3 Expressive spec.',
    },
  },
  {
    icon: 'music',
    title: { zh: '标签歌单', en: 'Tag playlists' },
    desc: {
      zh: '民谣、摇滚、经典、古风等 12 个标签，一键进入跨平台聚合歌单。',
      en: 'Twelve moods and genres — folk, rock, classics, guofeng and more — one tap into an aggregated playlist.',
    },
  },
  {
    icon: 'cloud-download',
    title: { zh: '离线下载', en: 'Offline download' },
    desc: {
      zh: '支持批量下载，保存目录与文件名规则自动跟随应用名称生成。',
      en: 'Batch downloads with a save folder and naming rule derived from the app name.',
    },
  },
  {
    icon: 'lyrics',
    title: { zh: '歌词与播放器', en: 'Lyrics & player' },
    desc: {
      zh: '全屏播放器、歌词随曲滚动，并从封面提取主色生成渐变背景。',
      en: 'A full-screen player with scrolling lyrics and a gradient backdrop extracted from the cover art.',
    },
  },
  {
    icon: 'heart',
    title: { zh: '我的音乐', en: 'Your library' },
    desc: {
      zh: '我喜欢、最近播放、本地歌单与下载管理集中在一处。',
      en: 'Liked songs, recently played, local playlists and download management in one place.',
    },
  },
];

export interface Shot {
  /** public/screenshots/<file> —— 把截图按这个名字丢进去即可自动显示 */
  file: string;
  label: Localized;
  desc: Localized;
}

export const SHOTS: Shot[] = [
  {
    file: 'home',
    label: { zh: '首页', en: 'Home' },
    desc: { zh: '随心榜单 · 每日推荐 · 新歌速递', en: 'Charts, daily picks, new songs' },
  },
  {
    file: 'player',
    label: { zh: '播放器', en: 'Player' },
    desc: { zh: '封面取色与滚动歌词', en: 'Cover colours and lyrics' },
  },
  {
    file: 'search',
    label: { zh: '搜索', en: 'Search' },
    desc: { zh: '五平台聚合与猜你想搜', en: 'Five-platform search' },
  },
  {
    file: 'playlist',
    label: { zh: '歌单', en: 'Playlists' },
    desc: { zh: '标签歌单与歌单详情', en: 'Tag playlists and details' },
  },
];

export interface Platform {
  name: Localized;
  color: string;
  tags: Localized;
}

export const PLATFORMS: Platform[] = [
  {
    name: { zh: '酷我音乐', en: 'Kuwo Music' },
    color: '#ffd200',
    tags: { zh: '搜索 · 歌单 · 榜单', en: 'Search · Playlists · Charts' },
  },
  {
    name: { zh: '酷狗音乐', en: 'Kugou Music' },
    color: '#22b8ff',
    tags: { zh: '搜索 · 歌单 · 歌手', en: 'Search · Playlists · Artists' },
  },
  {
    name: { zh: 'QQ 音乐', en: 'QQ Music' },
    color: '#31c27c',
    tags: { zh: '搜索 · 歌单 · 分类', en: 'Search · Playlists · Categories' },
  },
  {
    name: { zh: '网易云音乐', en: 'NetEase Cloud Music' },
    color: '#e60026',
    tags: { zh: '搜索 · 歌单 · 榜单', en: 'Search · Playlists · Charts' },
  },
  {
    name: { zh: '咪咕音乐', en: 'Migu Music' },
    color: '#ff6a2b',
    tags: { zh: '搜索 · 歌单 · 榜单 · 歌手', en: 'Search · Playlists · Charts · Artists' },
  },
];

export interface ChangelogEntry {
  version: string;
  badge: Localized;
  items: Localized[];
}

/**
 * 内置的更新日志，同时是 `public/releases.json` 读取失败时的兜底数据。
 * 正常发版只需要改 `website/public/releases.json`，不用碰这个文件。
 */
export const CHANGELOG: ChangelogEntry[] = [
  {
    version: '2.4.3',
    badge: { zh: '最新', en: 'Latest' },
    items: [
      { zh: '修复 - 首次启动引导「下一步」没反应：协议步骤不再把按钮静默置灰，未勾选时给出明确提示并自动定位到勾选行', en: 'Fixed - the first-run Next button doing nothing: the agreement step no longer silently disables it, and now shows a clear hint and scrolls to the checkbox' },
      { zh: '修复 - MIUI 样式下禁用按钮与可用按钮外观相同，容易被误认为「按钮坏了」', en: 'Fixed - disabled buttons looking identical to enabled ones under the MIUI style' },
      { zh: '修复 - 引导页与翻页状态偶发错位（画面停在欢迎页，按钮却按协议页逻辑处理）', en: 'Fixed - occasional desync between the onboarding page and its step state' },
      { zh: '优化 - 引导层移出启动动画的触摸拦截层，避免个别机型整页点不动', en: 'Improved - onboarding moved out of the splash touch-blocking layer to avoid unresponsive pages on some devices' },
    ],
  },
  {
    version: '2.4.2',
    badge: { zh: '最新', en: 'Latest' },
    items: [
      { zh: '新增 - 音质档位全面对齐解析网关：新增「高品质 320K（exhigh）」，并支持全景声 / 全景声 Plus / 母带 / 清澈人声 / 沉浸声 / 空间音效 / 环绕声等平台特色音效，取不到时自动降级', en: 'New - Audio quality now mirrors the resolver gateway: added High 320K (exhigh) plus platform effect levels (Atmos, Atmos Plus, Master, Clear Voice, Immersive, Spatial, Surround) with automatic fallback' },
      { zh: '新增 - 下载音质改为底部弹窗：只列当前平台真正支持的档位，点选即开始下载；批量下载自动只给各平台共同支持的档位', en: 'New - Download quality is now a bottom sheet listing only what the platform really offers; tap to download, and batch downloads only offer the levels every selected platform shares' },
      { zh: '新增 - 平板横屏播放页改为双栏：左侧播放区、右侧整栏歌词，对齐星盒 PC 版「当前音乐」', en: 'New - Tablet landscape player is now two columns: playback panel on the left, full-height lyrics on the right, matching StarBox PC "Now Playing"' },
      { zh: '优化 - 设置页「优先播放音质」按 全部平台 / 各平台 / 自定义源 分类查看，当前生效的脚本与插件音质一目了然', en: 'Improved - Playback quality settings are grouped by all platforms / single platform / custom sources, with the active script and plugin quality shown at a glance' },
      { zh: '优化 - 设置页「随心播放设置」拆成 平台权重 / 来源与我的 / 队列与屏蔽 三组卡片', en: 'Improved - Shuffle-play settings split into platform weights, sources, and queue and blocklist cards' },
      { zh: '优化 - 酷我播放改回自有接口优先解析，失败再回退网关，换源更快、可用档位更多', en: 'Improved - Kuwo tracks resolve through its own API first and fall back to the gateway, for faster switching and more available levels' },
      { zh: '修复 - 子页面的底部弹窗被迷你播放条遮挡（MIUI 样式下弹层宿主提到最外层）', en: 'Fixed - bottom sheets opened from child pages being covered by the mini player under the MIUI style' },
      { zh: '修复 - 导入旧版本备份时报错或丢列：按当前表结构补齐缺失列与空值', en: 'Fixed - importing backups from older versions failing or losing columns: missing columns and empty values are now filled from the current schema' },
    ],
  },
  {
    version: '2.4.1',
    badge: { zh: '最新', en: 'Latest' },
    items: [
      { zh: '新增 - 桌面歌词快捷开关：全屏播放器「更多」和歌词页设置菜单都能直接开关，无悬浮窗权限时引导授权', en: 'New - Desktop lyrics toggle in the player More menu and the lyrics page settings menu, with overlay permission guidance' },
      { zh: '修复 - 「我的」页数据为空时顶部工具栏消失：喜欢 / 网络歌单 / 我的歌单 / 最近播放的空态也保留随机播放、导入、排序、搜索等工具栏', en: 'Fixed - missing toolbars on empty My-page tabs: shuffle, import, sort and search now stay visible on all empty states' },
      { zh: '修复 - 横屏 / 平板「我的」页内容钻到标题栏下面：改用与星盒影视一致的页面结构', en: 'Fixed - My-page content sliding under the top bar in landscape/tablet mode: now uses the same page structure as StarBox Video' },
      { zh: '优化 - 平板 / 横屏迷你播放条限制最大宽度并居中，不再整条占满', en: 'Improved - mini player is capped to a centered max width on tablets/landscape instead of stretching edge to edge' },
      { zh: '优化 - 歌词景深模糊默认关闭（需要时可在「歌词样式」里手动开启）', en: 'Improved - lyrics depth blur is now off by default and can be enabled in Lyrics Style' },
      { zh: '新增 - 本地歌曲播放：扫描手机音乐，支持本地歌曲列表、播放与歌单管理', en: 'New - Local playback: scan device music and play local tracks with playlist management' },
      { zh: '新增 - MusicFree 插件：支持导入插件，搜索、榜单、推荐歌单与播放全部可用', en: 'New - MusicFree plugins: import plugins for search, charts, recommended playlists and playback' },
      { zh: '新增 - 汽水歌单导入：粘贴汽水音乐歌单链接即可自动拉取歌曲', en: 'New - Qishui playlist import: paste a Qishui playlist link to import all tracks' },
      { zh: '新增 - 卡拉OK 歌词：逐字歌词按演唱进度扫色，支持翻译与音译', en: 'New - Karaoke lyrics: word-by-word coloring with translation and transliteration' },
      { zh: '新增 - 全屏播放页与歌词页重做：新布局、封面取色、歌词动画与沉浸式控制栏', en: 'New - Redesigned full-screen player and lyrics page: new layout, cover-based colors, lyric animations and immersive controls' },
      { zh: '新增 - MIUI 控件样式：设置可切换 Material 3 / MIUI（HyperOS）双引擎', en: 'New - MIUI widget style: switch between Material 3 and MIUI (HyperOS) in Settings' },
      { zh: '新增 - 听歌识曲：录制环境声音识别正在播放的歌曲', en: 'New - Song recognition: identify music playing around you from a short recording' },
      { zh: '修复 - 冷启动白屏与首帧卡顿：补齐启动窗口底色/Splash 主题，音乐运行时首帧后初始化', en: 'Fixed - cold start white flash and first-frame jank: splash theme/background added and music runtime initialized after the first frame' },
      { zh: '修复 - 网易云逐字歌词残缺：覆盖率低于 95% 自动改用完整普通歌词，并补齐缺失行', en: 'Fixed - incomplete NetEase word-by-word lyrics: fall back to complete LRC below 95% coverage and fill missing lines' },
      { zh: '修复 - 网易云歌词被同名 live/翻唱替换：同平台不再跨版本匹配，时长差收紧到 2 秒', en: 'Fixed - NetEase lyrics replaced by same-name live/cover versions: skip same-platform matching and tighten duration tolerance to 2 seconds' },
      { zh: '修复 - MusicFree 榜单/歌单详情分组识别与 MIUI 圆角：兼容平铺/分组/多层结构，首尾圆角', en: 'Fixed - MusicFree chart/playlist grouping and MIUI corner radius: support flat/grouped/nested data and rounded first/last rows' },
      { zh: '修复 - MIUI 自定义音源页闪退与 Release 崩溃页打不开：玻璃页签移入顶栏，补 R8 keep', en: 'Fixed - MIUI custom-source crash and release crash page: move the glass tab row to the top bar and add R8 keep rules' },
      { zh: '优化 - 每次启动后台拉配置，维护/更新弹窗全局常驻，进入首页不消失', en: 'Improved - background config refresh on every launch, maintenance/update dialogs stay global and remain visible after entering the home screen' },
    ],
  },
  {
    version: '2.4.0',
    badge: { zh: '最新', en: 'Latest' },
    items: [
      { zh: '新增 - 本地歌曲播放：扫描手机音乐，支持本地歌曲列表、播放与歌单管理', en: 'New - Local playback: scan device music and play local tracks with playlist management' },
      { zh: '新增 - MusicFree 插件：支持导入插件，搜索、榜单、推荐歌单与播放全部可用', en: 'New - MusicFree plugins: import plugins for search, charts, recommended playlists and playback' },
      { zh: '新增 - 汽水歌单导入：粘贴汽水音乐歌单链接即可自动拉取歌曲', en: 'New - Qishui playlist import: paste a Qishui playlist link to import all tracks' },
      { zh: '新增 - 卡拉OK 歌词：逐字歌词按演唱进度扫色，支持翻译与音译', en: 'New - Karaoke lyrics: word-by-word coloring with translation and transliteration' },
      { zh: '新增 - 全屏播放页与歌词页重做：新布局、封面取色、歌词动画与沉浸式控制栏', en: 'New - Redesigned full-screen player and lyrics page: new layout, cover-based colors, lyric animations and immersive controls' },
      { zh: '新增 - MIUI 控件样式：设置可切换 Material 3 / MIUI（HyperOS）双引擎', en: 'New - MIUI widget style: switch between Material 3 and MIUI (HyperOS) in Settings' },
      { zh: '新增 - 听歌识曲：录制环境声音识别正在播放的歌曲', en: 'New - Song recognition: identify music playing around you from a short recording' },
      { zh: '修复 - 冷启动白屏与首帧卡顿：补齐启动窗口底色/Splash 主题，音乐运行时首帧后初始化', en: 'Fixed - cold start white flash and first-frame jank: splash theme/background added and music runtime initialized after the first frame' },
      { zh: '修复 - 网易云逐字歌词残缺：覆盖率低于 95% 自动改用完整普通歌词，并补齐缺失行', en: 'Fixed - incomplete NetEase word-by-word lyrics: fall back to complete LRC below 95% coverage and fill missing lines' },
      { zh: '修复 - 网易云歌词被同名 live/翻唱替换：同平台不再跨版本匹配，时长差收紧到 2 秒', en: 'Fixed - NetEase lyrics replaced by same-name live/cover versions: skip same-platform matching and tighten duration tolerance to 2 seconds' },
      { zh: '修复 - MusicFree 榜单/歌单详情分组识别与 MIUI 圆角：兼容平铺/分组/多层结构，首尾圆角', en: 'Fixed - MusicFree chart/playlist grouping and MIUI corner radius: support flat/grouped/nested data and rounded first/last rows' },
      { zh: '修复 - MIUI 自定义音源页闪退与 Release 崩溃页打不开：玻璃页签移入顶栏，补 R8 keep', en: 'Fixed - MIUI custom-source crash and release crash page: move the glass tab row to the top bar and add R8 keep rules' },
      { zh: '优化 - 每次启动后台拉配置，维护/更新弹窗全局常驻，进入首页不消失', en: 'Improved - background config refresh on every launch, maintenance/update dialogs stay global and remain visible after entering the home screen' },
    ],
  },
  {
    version: '2.3.0',
    badge: { zh: '最新', en: 'Latest' },
    items: [
      { zh: '新增 - 第五个音乐平台「咪咕音乐」：搜索、歌单、榜单、歌手、每日推荐与随心播放全部接入', en: 'New - Migu Music joins as the fifth platform: search, playlists, charts, artists, daily picks and shuffle-play' },
      { zh: '新增 - WebDAV 云同步：把设置、喜欢、歌单、音源备份到自己的 WebDAV，换机一键恢复', en: 'New - WebDAV cloud sync: back up settings, likes, playlists and sources to your own WebDAV and restore on a new device' },
      { zh: '新增 - 播放页「更多操作」加入应用独立音量，可单独调整本 App 的播放声音，不影响系统音量', en: 'New - Per-app volume in the More menu of the player, adjust this app output without touching system volume' },
      { zh: '新增 - 本地歌单支持重命名；导入网络歌单时可选择「存到我的 → 网络歌单」或「直接加入某个歌单」', en: 'New - Rename local playlists; imported network playlists can be saved to your own list or appended to an existing one' },
      { zh: '修复 - 咪咕歌曲的歌名、歌词、时长缺失', en: 'Fixed - missing titles, lyrics and durations for Migu tracks' },
      { zh: '修复 - 咪咕分享短链导入提示「未找到歌单 id」', en: 'Fixed - playlist id not found when importing Migu short share links' },
      { zh: '修复 - 歌单封面拼贴的负 padding 导致部分机型闪退；空歌单页补上顶部栏', en: 'Fixed - crash caused by negative padding in the playlist cover collage on some devices; empty playlist pages now have a top bar' },
      { zh: '修复 - 通知栏「下一首」按钮偶发消失（显示改由播放队列决定，与地址预解析解耦）', en: 'Fixed - notification next button occasionally disappearing; visibility now follows the playback queue instead of URL resolution' },
      { zh: '优化 - 咪咕榜单与歌手页补上封面，歌手详情改用真实接口并支持翻页', en: 'Improved - Migu charts and artist pages now show artwork; artist pages use the real API with paging' },
      { zh: '优化 - 咪咕歌单导入改为全量拉取（原来只取前 30 首），并修复详情页分页重复加载', en: 'Improved - Migu playlist import now fetches the full list instead of the first 30 tracks, and duplicate paging is fixed' },
    ],
  },
  {
    version: '2.1.0',
    badge: { zh: '最新', en: 'Latest' },
    items: [
      { zh: '新增 - 播放缓存：边播边缓存，播放过的歌下次直接读本地（断网也能播）', en: 'New - play-through cache: songs are stored as they play and replay from local storage, even offline' },
      { zh: '新增 - 内置音源改为云端下发（加密配置 + 三条线路回退），换接口不用发版', en: 'New - built-in sources now come from an encrypted cloud config with three fallback routes, so endpoints can change without an update' },
      { zh: '新增 - 云端配置里的 lx 音源自动导入到自定义音源列表（按名称与版本去重）', en: 'New - LX source scripts declared in the cloud config are imported into custom sources automatically, de-duplicated by name and version' },
      { zh: '优化 - 设置页新增「播放缓存」分组：开关、缓存上限、已占用空间与清除', en: 'Improved - new Play cache section in Settings: on/off switch, size limit, used space and clear' },
    ],
  },
  {
    version: '2.0.0',
    badge: { zh: '最新', en: 'Latest' },
    items: [
      { zh: '新增 - 主题切换：跟随系统 / 浅色 / 深色三档，含 OLED 纯黑模式', en: 'New - Theme switcher: system / light / dark, plus an OLED true-black mode' },
      { zh: '新增 - 下载支持选择音质（批量多选时也能一次指定），下载文件可内嵌歌词与封面', en: 'New - Choose audio quality for downloads, even batch selections, with embedded lyrics and cover art' },
      { zh: '修复 - 酷狗歌单导入：超过 2000 首的歌单现在能完整取回全部歌曲', en: 'Fixed - Kugou playlist import now retrieves lists with 2000+ tracks in full' },
      { zh: '修复 - 歌单里同一首歌重复出现时，批量下载弹窗闪退的问题', en: 'Fixed - a crash in the batch-download dialog when a playlist contains duplicate tracks' },
      { zh: '修复 - 设置页打包报错（单个方法超过 64 KB 上限）的问题', en: 'Fixed - packaging failure caused by an oversized (64 KB) settings method' },
      { zh: '优化 - 全屏播放页歌单队列按 Material 3 Expressive 重做：封面列表、正在播放胶囊、长按拖动排序', en: 'Improved - the play-queue sheet rebuilt with Material 3 Expressive: cover thumbnails, a now-playing pill and long-press reordering' },
      { zh: '优化 - 评论弹窗、下载弹窗与全屏下载权限弹窗的显示问题；首页、搜索页、关于页与启动页整体优化', en: 'Improved - display problems in the comment, download and full-screen download-permission dialogs; general polish across home, search, about and splash' },
    ],
  },
  {
    version: '1.9.0',
    badge: { zh: '最新', en: 'Latest' },
    items: [
      { zh: '首页新增「每日推荐」「新歌速递」与标签歌单入口', en: 'New daily picks, new-release row and tag-playlist entry on the home page' },
      { zh: '搜索页新增「猜你想搜」，四平台聚合取词并去重', en: 'Type-ahead search suggestions aggregated and de-duplicated across four providers' },
      { zh: '搜索页与关于页按 Material 3 Expressive 重新实现', en: 'Search and About screens rebuilt with Material 3 Expressive' },
      { zh: '主题种子色支持 12 套预设配色，切换即时生效', en: 'Twelve seed colours with instant app-wide re-theming' },
      { zh: '下载目录自动跟随应用名称生成，不再写死路径', en: 'Download folder now derives from the app name instead of a hard-coded path' },
      { zh: '启动页、首页与播放器细节优化，切换更顺滑', en: 'Splash, home and player polish for smoother transitions' },
    ],
  },
];

export interface Requirement {
  label: Localized;
  value: Localized;
  /** 该行由 releases.json 的最新版本填值（version / size），没有时用 value 兜底 */
  from?: 'version' | 'size';
}

export const REQUIREMENTS: Requirement[] = [
  { label: { zh: '版本', en: 'Version' }, value: { zh: APP.version, en: APP.version }, from: 'version' },
  {
    label: { zh: '系统要求', en: 'Requires' },
    value: { zh: 'Android 7.0 (API 24) 及以上', en: 'Android 7.0 (API 24) or newer' },
  },
  {
    label: { zh: '包名', en: 'Package' },
    value: { zh: APP.packageId, en: APP.packageId },
  },
  {
    label: { zh: '体积', en: 'Size' },
    value: { zh: '以 GitHub Release 为准', en: 'As listed on GitHub Releases' },
    from: 'size',
  },
];

export interface Step {
  title: Localized;
  desc: Localized;
}

export const INSTALL_STEPS: Step[] = [
  {
    title: { zh: '下载 APK', en: 'Download the APK' },
    desc: {
      zh: '从 GitHub Releases 页面下载最新版本的 APK 安装包。',
      en: 'Grab the newest APK from the GitHub Releases page.',
    },
  },
  {
    title: { zh: '允许安装未知应用', en: 'Allow unknown sources' },
    desc: {
      zh: '首次安装时，系统会提示授权「安装未知应用」，允许当前浏览器即可。',
      en: 'On first install Android asks you to allow installing unknown apps — approve it for your browser.',
    },
  },
  {
    title: { zh: '安装并打开', en: 'Install and enjoy' },
    desc: {
      zh: '安装完成后打开星音乐，选一个主题种子色就可以开始听了。',
      en: 'Open StarMusic, pick a theme seed colour and start listening.',
    },
  },
];
