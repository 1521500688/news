// 通用常量
const MAX_ITEMS_PER_PLATFORM = 8;
const IT8_API_BASE = 'https://api.it8.com.cn';
const RSS2JSON_API = 'https://api.rss2json.com/v1/api.json?rss_url=';
const ALL_ORIGINS_API = 'https://api.allorigins.win/raw?url=';
const FETCH_TIMEOUT_MS = 9000;
// Weather widget removed (location/weather constants not needed)

// 定义分类和平台（支持 it8 / rss 多数据源）
const CATEGORIES = [
    {
        name: '热门平台',
        platforms: [
            { id: 'bilibili', title: 'B站热榜', source: 'it8', homeUrl: 'https://www.bilibili.com/v/popular/rank/all' },
            { id: 'douyin', title: '抖音热榜', source: 'it8', homeUrl: 'https://www.douyin.com/hot' },
            { id: 'douyin_music', title: '抖音音乐榜', source: 'it8', homeUrl: 'https://www.douyin.com/music' },
            { id: 'kuaishou', title: '快手热榜', source: 'it8', homeUrl: 'https://www.kuaishou.com/hot' },
            { id: 'weibo', title: '微博热搜', source: 'it8', homeUrl: 'https://s.weibo.com/top/summary' },
            { id: 'zhihu', title: '知乎热榜', source: 'it8', homeUrl: 'https://www.zhihu.com/hot' },
            { id: 'tieba', title: '贴吧热榜', source: 'it8', homeUrl: 'https://tieba.baidu.com/hottopic/browse/topicList' },
            { id: 'xiaohongshu', title: '小红书热点', source: 'it8', rssUrl: 'https://rsshub.app/xiaohongshu/explore', homeUrl: 'https://www.xiaohongshu.com/explore' }
        ]
    },
    {
        name: '新闻资讯',
        platforms: [
            { id: 'toutiao', title: '今日头条', source: 'it8', homeUrl: 'https://www.toutiao.com/hot-event/' },
            { id: 'baidu', title: '百度热搜', source: 'it8', homeUrl: 'https://top.baidu.com/board' },
            { id: 'newsqq', title: '腾讯新闻', source: 'it8', homeUrl: 'https://news.qq.com/newslist' },
            { id: 'thepaper', title: '澎湃新闻', source: 'it8', homeUrl: 'https://www.thepaper.cn/hot_index.jsp' },
            { id: 'cnr', title: '央广新闻', source: 'it8', homeUrl: 'https://www.cnr.cn/' },
            { id: 'cctv', title: 'CCTV新闻', source: 'it8', homeUrl: 'https://news.cctv.com/' },
            { id: 'ifeng', title: '凤凰新闻', source: 'it8', homeUrl: 'https://news.ifeng.com/hotnews/' },
            { id: 'bjnews', title: '新京报', source: 'it8', homeUrl: 'https://www.bjnews.com.cn/' },
            { id: 'jiemian', title: '界面新闻', source: 'rss', rssUrl: 'https://www.jiemian.com/rss/index.xml', homeUrl: 'https://www.jiemian.com/' },
            { id: 'zaobao', title: '联合早报', source: 'rss', rssUrl: 'https://www.zaobao.com.sg/realtime/china/rss.xml', homeUrl: 'https://www.zaobao.com/' }
        ]
    },
    {
        name: '科技媒体',
        platforms: [
            { id: 'ithome', title: 'IT之家', source: 'it8', homeUrl: 'https://www.ithome.com/' },
            { id: '36kr', title: '36氪', source: 'it8', homeUrl: 'https://www.36kr.com/hot-list' },
            { id: 'huxiu', title: '虎嗅网', source: 'it8', homeUrl: 'https://www.huxiu.com/' },
            { id: 'sspai', title: '少数派', source: 'it8', homeUrl: 'https://sspai.com/' },
            { id: 'znds', title: '智能电视网', source: 'it8', homeUrl: 'https://www.znds.com/' },
            { id: 'im286', title: '口袋数码', source: 'it8', homeUrl: 'https://www.im286.net/' },
            { id: 'leiphone', title: '雷锋网', source: 'rss', rssUrl: 'https://www.leiphone.com/feed' },
            { id: 'pingwest', title: '品玩', source: 'rss', rssUrl: 'https://www.pingwest.com/feed' },
            { id: 'infoq_cn', title: 'InfoQ 中文', source: 'rss', rssUrl: 'https://www.infoq.cn/feed' },
            { id: 'geekpark', title: '极客公园', source: 'rss', rssUrl: 'https://www.geekpark.net/rss', homeUrl: 'https://www.geekpark.net/' }
        ]
    },
    {
        name: '技术社区',
        platforms: [
            { id: 'juejin', title: '掘金', source: 'it8', homeUrl: 'https://juejin.cn/hot/articles/1' },
            { id: 'v2ex', title: 'V2EX', source: 'it8', homeUrl: 'https://www.v2ex.com/?tab=hot' },
            { id: 'csdn_new', title: 'CSDN', source: 'it8', homeUrl: 'https://blog.csdn.net/hot.html' },
            { id: 'oschina', title: '开源中国', source: 'it8', homeUrl: 'https://www.oschina.net/news' },
            { id: 'nodeseek', title: 'NodeSeek', source: 'it8', homeUrl: 'https://www.nodeseek.com/' },
            { id: '52pojie', title: '吾爱破解', source: 'it8', homeUrl: 'https://www.52pojie.cn/forum.php' },
            { id: 'hostloc', title: 'Hostloc', source: 'it8', homeUrl: 'https://hostloc.com/forum.php' },
            { id: 'segmentfault', title: 'SegmentFault', source: 'rss', rssUrl: 'https://segmentfault.com/feeds/blogs', homeUrl: 'https://segmentfault.com/' },
            { id: 'stackoverflow_blog', title: 'Stack Overflow Blog', source: 'rss', rssUrl: 'https://stackoverflow.blog/feed/', homeUrl: 'https://stackoverflow.blog/' }
        ]
    },
    {
        name: '内容创作',
        platforms: [
            { id: 'jianshu', title: '简书', source: 'it8', homeUrl: 'https://www.jianshu.com/trending/now' },
            { id: 'douban_new', title: '豆瓣', source: 'it8', homeUrl: 'https://www.douban.com/explore/' },
            { id: 'cnblog', title: '博客园', source: 'it8', homeUrl: 'https://www.cnblogs.com/' },
            { id: 'hupu', title: '虎扑社区', source: 'it8', homeUrl: 'https://bbs.hupu.com/all-gambia' },
            { id: 'newsmth', title: '水木社区', source: 'it8', homeUrl: 'https://www.newsmth.net/nForum/#!mainpage' }
        ]
    },
    {
        name: '国际资讯',
        platforms: [
            { id: 'bbc', title: 'BBC News', source: 'rss', rssUrl: 'https://feeds.bbci.co.uk/news/rss.xml', homeUrl: 'https://www.bbc.com/news' },
            { id: 'cnn', title: 'CNN', source: 'rss', rssUrl: 'http://rss.cnn.com/rss/edition.rss', homeUrl: 'https://edition.cnn.com/' },
            { id: 'reuters', title: 'Reuters', source: 'rss', rssUrl: 'https://www.reutersagency.com/feed/?best-topics=tech&post_type=best', homeUrl: 'https://www.reuters.com/' },
            { id: 'nytimes', title: 'NYTimes', source: 'rss', rssUrl: 'https://rss.nytimes.com/services/xml/rss/nyt/HomePage.xml', homeUrl: 'https://www.nytimes.com/' },
            { id: 'guardian', title: 'The Guardian', source: 'rss', rssUrl: 'https://www.theguardian.com/world/rss', homeUrl: 'https://www.theguardian.com/' },
            { id: 'apnews', title: 'AP News', source: 'rss', rssUrl: 'https://feeds.apnews.com/apf-topnews', homeUrl: 'https://apnews.com/' },
            { id: 'aljazeera', title: 'Al Jazeera', source: 'rss', rssUrl: 'https://www.aljazeera.com/xml/rss/all.xml', homeUrl: 'https://www.aljazeera.com/' },
            { id: 'npr', title: 'NPR News', source: 'rss', rssUrl: 'https://feeds.npr.org/1001/rss.xml', homeUrl: 'https://www.npr.org/' }
        ]
    },
    {
        name: '国际技术与开发',
        platforms: [
            { id: 'hackernews', title: 'Hacker News', source: 'rss', rssUrl: 'https://hnrss.org/frontpage', homeUrl: 'https://news.ycombinator.com/' },
            { id: 'github_trending', title: 'GitHub Trending', source: 'rss', rssUrl: 'https://mshibanami.github.io/GitHubTrendingRSS/daily/all.xml', homeUrl: 'https://github.com/trending' },
            { id: 'reddit_programming', title: 'Reddit Programming', source: 'rss', rssUrl: 'https://www.reddit.com/r/programming/.rss', homeUrl: 'https://www.reddit.com/r/programming/' },
            { id: 'techcrunch', title: 'TechCrunch', source: 'rss', rssUrl: 'https://techcrunch.com/feed/', homeUrl: 'https://techcrunch.com/' },
            { id: 'theverge', title: 'The Verge', source: 'rss', rssUrl: 'https://www.theverge.com/rss/index.xml', homeUrl: 'https://www.theverge.com/tech' },
            { id: 'producthunt', title: 'Product Hunt', source: 'rss', rssUrl: 'https://www.producthunt.com/feed', homeUrl: 'https://www.producthunt.com/' },
            { id: 'lobsters', title: 'Lobsters', source: 'rss', rssUrl: 'https://lobste.rs/rss', homeUrl: 'https://lobste.rs/' },
            { id: 'devto', title: 'DEV Community', source: 'rss', rssUrl: 'https://dev.to/feed', homeUrl: 'https://dev.to/' },
            { id: 'theregister', title: 'The Register', source: 'rss', rssUrl: 'https://www.theregister.com/headlines.atom', homeUrl: 'https://www.theregister.com/' }
        ]
    }
];

const ALL_PLATFORMS = CATEGORIES.flatMap(category => category.platforms);
const PLATFORM_MAP = ALL_PLATFORMS.reduce((acc, platform) => {
    acc[platform.id] = platform;
    return acc;
}, {});
const DATA_CACHE_TTL = 5 * 60 * 1000;
const STALE_CACHE_TTL = 24 * 60 * 60 * 1000;
const CACHE_STORAGE_KEY = 'platformDataCacheV2';
const REQUEST_RETRY_COUNT = 1;
const platformDataCache = new Map();
const FILTER_DEBOUNCE_MS = 220;
let filterDebounceTimer = null;
const uiFilters = {
    keyword: '',
    category: 'all',
    region: 'all'
};

function normalizeDataItem(item) {
    return {
        title: item.title || item.name || '未命名内容',
        url: item.url || item.link || '#'
    };
}

function isCacheExpired(ts, ttl) {
    return Date.now() - ts > ttl;
}

function safeJsonParse(raw) {
    try {
        return JSON.parse(raw);
    } catch {
        return null;
    }
}

function hydrateCacheFromStorage() {
    try {
        const raw = localStorage.getItem(CACHE_STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        Object.entries(parsed).forEach(([platformId, entry]) => {
            if (!entry || !Array.isArray(entry.data) || !entry.ts) return;
            if (isCacheExpired(entry.ts, STALE_CACHE_TTL)) return;
            platformDataCache.set(platformId, entry);
        });
    } catch (error) {
        console.warn('缓存恢复失败，已忽略:', error);
    }
}

function persistCacheToStorage() {
    try {
        const payload = {};
        platformDataCache.forEach((value, key) => {
            if (!isCacheExpired(value.ts, STALE_CACHE_TTL)) {
                payload[key] = value;
            }
        });
        localStorage.setItem(CACHE_STORAGE_KEY, JSON.stringify(payload));
    } catch (error) {
        console.warn('缓存持久化失败，已忽略:', error);
    }
}

function setCacheEntry(platformId, data) {
    platformDataCache.set(platformId, { ts: Date.now(), data });
    persistCacheToStorage();
}

async function withRetry(task, retries = REQUEST_RETRY_COUNT) {
    let lastError = null;
    for (let attempt = 0; attempt <= retries; attempt += 1) {
        try {
            return await task();
        } catch (error) {
            lastError = error;
            if (attempt < retries) {
                await new Promise(resolve => setTimeout(resolve, 300 * (attempt + 1)));
            }
        }
    }
    throw lastError;
}

async function fetchWithTimeout(url, options = {}, timeoutMs = FETCH_TIMEOUT_MS) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
        return await fetch(url, { ...options, signal: controller.signal });
    } finally {
        clearTimeout(timer);
    }
}

function parseXmlItems(xmlText) {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlText, 'text/xml');
    const itemNodes = Array.from(xmlDoc.querySelectorAll('item'));

    // 兼容 Atom
    const atomEntryNodes = itemNodes.length ? [] : Array.from(xmlDoc.querySelectorAll('entry'));
    const nodes = itemNodes.length ? itemNodes : atomEntryNodes;

    return nodes.slice(0, MAX_ITEMS_PER_PLATFORM).map(node => {
        const title = node.querySelector('title')?.textContent?.trim() || '未命名内容';
        let link = '#';
        const rssLink = node.querySelector('link')?.textContent?.trim();
        const atomLink = node.querySelector('link')?.getAttribute('href');
        if (rssLink) link = rssLink;
        else if (atomLink) link = atomLink;
        return { title, url: link };
    });
}


function getPlatformRegion(categoryName) {
    return categoryName.startsWith('国际') ? 'international' : 'domestic';
}

function platformMatchesFilters(platform, categoryName, filters) {
    if (filters.category !== 'all' && filters.category !== categoryName) return false;
    if (filters.region !== 'all' && filters.region !== getPlatformRegion(categoryName)) return false;
    if (filters.keyword) {
        const text = `${platform.title} ${platform.id} ${categoryName}`.toLowerCase();
        if (!text.includes(filters.keyword.toLowerCase())) return false;
    }
    return true;
}

async function fetchFromIt8(platform) {
    const response = await fetchWithTimeout(`${IT8_API_BASE}/${platform.id}/`);
    if (!response.ok) {
        if (response.status === 404) {
            // it8 未覆盖的平台尝试降级到 RSS 源
            if (platform.rssUrl) {
                return fetchFromRss(platform);
            }
            return [];
        }
        throw new Error(`网络响应不正常: ${response.status}`);
    }
    const data = await response.json();
    return (data.data || []).slice(0, MAX_ITEMS_PER_PLATFORM).map(normalizeDataItem);
}

async function fetchFromRss(platform) {
    if (!platform.rssUrl) return [];
    const rssCandidates = [platform.rssUrl, ...(platform.rssBackupUrls || [])];

    for (const rssUrl of rssCandidates) {
        // 方案 A：rss2json 转换
        try {
            const response = await fetchWithTimeout(`${RSS2JSON_API}${encodeURIComponent(rssUrl)}`);
            if (response.ok) {
                const data = await response.json();
                const items = (data.items || []).slice(0, MAX_ITEMS_PER_PLATFORM).map(normalizeDataItem);
                if (items.length > 0) return items;
            }
        } catch (error) {
            console.warn(`rss2json 拉取失败(${platform.title}):`, error);
        }

        // 方案 B：allorigins 直拉 XML 并本地解析
        try {
            const rawResponse = await fetchWithTimeout(`${ALL_ORIGINS_API}${encodeURIComponent(rssUrl)}`);
            if (rawResponse.ok) {
                const xmlText = await rawResponse.text();
                const items = parseXmlItems(xmlText).map(normalizeDataItem);
                if (items.length > 0) return items;
            }
        } catch (error) {
            console.warn(`allorigins 拉取失败(${platform.title}):`, error);
        }
    }

    return [];
}

function getCachedPlatformData(platformId) {
    const cached = platformDataCache.get(platformId);
    if (!cached) return null;
    if (isCacheExpired(cached.ts, STALE_CACHE_TTL)) {
        platformDataCache.delete(platformId);
        persistCacheToStorage();
        return null;
    }
    return cached;
}

async function getPlatformDataWithCache(platform, options = {}) {
    const { forceRefresh = false, allowStaleFallback = true } = options;
    const cached = getCachedPlatformData(platform.id);
    const hasFreshCache = cached && !isCacheExpired(cached.ts, DATA_CACHE_TTL);

    if (!forceRefresh && hasFreshCache) {
        return {
            data: cached.data,
            fromCache: true,
            isStale: false,
            updatedAt: cached.ts
        };
    }

    try {
        const data = await withRetry(() => fetchPlatformData(platform));
        if (data.length > 0) {
            setCacheEntry(platform.id, data);
            return {
                data,
                fromCache: false,
                isStale: false,
                updatedAt: Date.now()
            };
        }

        if (allowStaleFallback && cached) {
            return {
                data: cached.data,
                fromCache: true,
                isStale: true,
                updatedAt: cached.ts
            };
        }

        return {
            data: [],
            fromCache: false,
            isStale: false,
            updatedAt: null
        };
    } catch (error) {
        if (allowStaleFallback && cached) {
            return {
                data: cached.data,
                fromCache: true,
                isStale: true,
                updatedAt: cached.ts
            };
        }
        throw error;
    }
}

async function runWithConcurrency(items, worker, limit = 8) {
    const queue = [...items];
    const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
        while (queue.length > 0) {
            const item = queue.shift();
            if (!item) break;
            try {
                await worker(item);
            } catch (error) {
                console.error('并发任务执行失败:', error);
            }
        }
    });
    await Promise.all(runners);
}

// 获取平台数据（支持多数据源）
async function fetchPlatformData(platform) {
    try {
        if (platform.source === 'rss') {
            return await fetchFromRss(platform);
        }
        const it8Data = await fetchFromIt8(platform);
        // it8 返回空时，若有 RSS 备用源则自动降级
        if (it8Data.length === 0 && platform.rssUrl) {
            return await fetchFromRss(platform);
        }
        return it8Data;
    } catch (error) {
        console.error(`获取${platform.title}数据失败:`, error);
        if (platform.rssUrl) {
            try {
                return await fetchFromRss(platform);
            } catch (rssError) {
                console.error(`降级 RSS 获取${platform.title}失败:`, rssError);
            }
        }
        return [];
    }
}

// 添加获取随机主题的函数
function getRandomTheme() {
    const themes = [
        'theme-1',
        'theme-2',
        'theme-3',
        'theme-4',
        'theme-5',
        'theme-6',
        'theme-7',
        'theme-8'
    ];
    return themes[Math.floor(Math.random() * themes.length)];
}

// 修改创建平台卡片的函数
function formatTime(ts) {
    if (!ts) return '';
    const d = new Date(ts);
    const hh = d.getHours().toString().padStart(2, '0');
    const mm = d.getMinutes().toString().padStart(2, '0');
    return `${hh}:${mm}`;
}

function createPlatformCard(platform, data, options = {}) {
    const card = document.createElement('div');
    card.className = 'platform-card';
    const theme = getRandomTheme();
    
    const newsItems = data.map(item => `
        <div class="news-item">
            <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="news-link">
                ${item.title}
            </a>
        </div>
    `).join('');

    card.innerHTML = `
        <div class="platform-header ${theme}">
            <span>${platform.title}</span>
            <div class="header-actions">
                <button class="refresh-btn" title="刷新" onclick="refreshPlatform('${platform.id}', this)">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                </button>
            </div>
        </div>
        <div class="news-list">
            ${data.length ? newsItems : '<div class="no-data"><span>暂无数据</span></div>'}
        </div>
        ${data.length ? `
            <div class="card-footer">
                <a href="${getPlatformUrl(platform.id)}" target="_blank" rel="noopener noreferrer" class="view-more">
                    查看更多
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                    </svg>
                </a>
            </div>
        ` : ''}
    `;

    return card;
}

// 修改刷新平台数据的函数
async function refreshPlatform(platformId, button) {
    const card = button.closest('.platform-card');
    
    // 如果正在刷新，则返回
    if (card.classList.contains('refreshing') || button.classList.contains('is-disabled')) return;
    
    // 添加刷新状态
    button.classList.add('is-loading');
    button.classList.add('is-disabled');
    button.setAttribute('aria-disabled', 'true');
    card.classList.add('refreshing');
    card.setAttribute('aria-busy', 'true');
    
    try {
        const platform = PLATFORM_MAP[platformId];
        
        if (!platform) throw new Error('Platform not found');
        
        // 等待动画效果
        await new Promise(resolve => setTimeout(resolve, 300));

        // 主动刷新时跳过缓存，拿最新数据
        platformDataCache.delete(platform.id);
        persistCacheToStorage();
        const result = await getPlatformDataWithCache(platform, {
            forceRefresh: true,
            allowStaleFallback: true
        });
        if (!result.data.length) {
            const grid = card.closest('.category-grid');
            card.remove();
            hideSectionIfEmpty(grid);
            syncRenderedPlatformCount();
            return;
        }
        const newCard = createPlatformCard(platform, result.data, result);
        
        // 添加过渡动画
        card.classList.add('is-exit');
        
        // 等待淡出动画
        await new Promise(resolve => setTimeout(resolve, 200));
        
        // 替换卡片
        card.parentNode.replaceChild(newCard, card);
        
        // 触发重排并添加淡入动画
        newCard.classList.add('is-enter');
        requestAnimationFrame(() => {
            newCard.classList.remove('is-enter');
        });
        syncRenderedPlatformCount();
        
    } catch (error) {
        console.error('刷新失败:', error);
        
        // 显示错误提示
        const newslist = card.querySelector('.news-list');
        newslist.innerHTML = `
            <div class="error">
                刷新失败，请重试
                <button onclick="refreshPlatform('${platformId}', this.closest('.platform-card').querySelector('.refresh-btn'))">
                    重试
                </button>
            </div>
        `;
        
        // 移除加载状态
        card.classList.remove('refreshing');
        button.classList.remove('is-loading');
        button.classList.remove('is-disabled');
        button.removeAttribute('aria-disabled');
        card.removeAttribute('aria-busy');
    }
}

// 获取平台首页URL的函数
function getPlatformUrl(platformId) {
    return PLATFORM_MAP[platformId]?.homeUrl || '#';
}

// 创建分类区块
function createCategorySection(category) {
    const section = document.createElement('div');
    section.innerHTML = `
        <h2 class="category-title">${category.name}</h2>
        <div class="category-grid" id="${category.name}"></div>
    `;
    return section;
}

function createLoadingCard(platform) {
    const placeholder = document.createElement('div');
    placeholder.className = 'platform-card is-loading';
    placeholder.dataset.platformId = platform.id;
    placeholder.innerHTML = `
        <div class="platform-header">
            <span>${platform.title}</span>
        </div>
        <div class="loading">
            <span class="loading-dot"></span>
            <span>正在加载...</span>
        </div>
    `;
    return placeholder;
}

// 初始化页面
async function initializePage() {
    const app = document.getElementById('app');
    app.innerHTML = '';

    const orderedCategories = userSettings.order
        .map(categoryName => CATEGORIES.find(cat => cat.name === categoryName))
        .filter(Boolean);

    const loadTasks = [];
    const appFragment = document.createDocumentFragment();
    let visiblePlatformCount = 0;

    orderedCategories.forEach(category => {
        const section = createCategorySection(category);
        appFragment.appendChild(section);

        const grid = section.querySelector('.category-grid');
        const enabledPlatforms = category.platforms.filter(platform =>
            userSettings.platforms[platform.id]
        ).filter(platform => platformMatchesFilters(platform, category.name, uiFilters));

        if (enabledPlatforms.length === 0) {
            section.style.display = 'none';
            return;
        }

        visiblePlatformCount += enabledPlatforms.length;

        const gridFragment = document.createDocumentFragment();
        enabledPlatforms.forEach(platform => {
            const placeholder = createLoadingCard(platform);
            const cached = getCachedPlatformData(platform.id);
            if (cached?.data?.length) {
                const cachedCard = createPlatformCard(platform, cached.data, {
                    fromCache: true,
                    isStale: isCacheExpired(cached.ts, DATA_CACHE_TTL),
                    updatedAt: cached.ts
                });
                cachedCard.dataset.platformId = platform.id;
                gridFragment.appendChild(cachedCard);
            } else {
                gridFragment.appendChild(placeholder);
            }
            loadTasks.push({
                categoryName: category.name,
                platform,
                hasFreshCache: Boolean(cached && !isCacheExpired(cached.ts, DATA_CACHE_TTL))
            });
        });
        grid.appendChild(gridFragment);
    });

    app.appendChild(appFragment);
    updateResultMeta(visiblePlatformCount);

    if (visiblePlatformCount === 0) {
        app.innerHTML = `
            <section class="empty-state">
                <h3>没有匹配的平台</h3>
                <p>请尝试调整关键词、分类、地区或数据源筛选条件。</p>
            </section>
        `;
        return;
    }

    await runWithConcurrency(loadTasks, async ({ categoryName, platform, hasFreshCache }) => {
        if (hasFreshCache) return;
        const grid = document.getElementById(categoryName);
        if (!grid) return;
        const currentCard = grid.querySelector(`[data-platform-id="${platform.id}"]`) || grid.querySelector(`.platform-card[data-platform-id="${platform.id}"]`);
        const result = await getPlatformDataWithCache(platform, {
            forceRefresh: true,
            allowStaleFallback: true
        });
        if (!result.data.length) {
            const pendingPlaceholder = grid.querySelector(`[data-platform-id="${platform.id}"]`);
            if (currentCard) currentCard.remove();
            if (pendingPlaceholder) pendingPlaceholder.remove();
            hideSectionIfEmpty(grid);
            return;
        }
        const card = createPlatformCard(platform, result.data, result);
        card.dataset.platformId = platform.id;
        if (currentCard) {
            currentCard.replaceWith(card);
        } else {
            const pendingPlaceholder = grid.querySelector(`[data-platform-id="${platform.id}"]`);
            if (pendingPlaceholder) pendingPlaceholder.replaceWith(card);
            else grid.appendChild(card);
        }
    }, 10);
    syncRenderedPlatformCount();
}

// 添加农历日期处理函数
function getLunarDate() {
    // 这里使用简单的农历年份数组，实际使用时建议使用完整的农历库
    const lunar = {
        yearTail: '年',
        monthTail: '月',
        dayTail: '日',
        gan: ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"],
        zhi: ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"],
        animals: ["鼠", "牛", "虎", "兔", "龙", "蛇", "马", "羊", "猴", "鸡", "狗", "猪"],
        monthCn: ["正", "二", "三", "四", "五", "六", "七", "八", "九", "十", "冬", "腊"],
        dayCn: ["一", "二", "三", "四", "五", "六", "七", "八", "九", "十",
                "十一", "十二", "十三", "十四", "十五", "十六", "十七", "十八", "十九", "二十",
                "廿一", "廿二", "廿三", "廿四", "廿五", "廿六", "廿七", "廿八", "廿九", "三十"]
    };
    
    // 这里返回一个示例值，实际使用时需要真实计算农历日期
    return `农历${lunar.monthCn[new Date().getMonth()]}月${lunar.dayCn[new Date().getDate() - 1]}`;
}

// 更新时间显示
function updateDateTime() {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');
    const datetimeInline = document.querySelector('.datetime-inline');
    if (datetimeInline) {
        datetimeInline.textContent = `${now.getFullYear()}年${(now.getMonth() + 1).toString().padStart(2, '0')}月${now.getDate().toString().padStart(2, '0')}日 ${hours}:${minutes}:${seconds}`;
    }
    
    // 更新农历
    document.querySelector('.lunar').textContent = getLunarDate();
}

function updateResultMeta(count) {
    const resultMeta = document.getElementById('resultMeta');
    if (!resultMeta) return;
    resultMeta.textContent = `当前展示 ${count} 个平台`;
}

function syncRenderedPlatformCount() {
    const count = document.querySelectorAll('#app .category-grid .platform-card').length;
    updateResultMeta(count);
}

function hideSectionIfEmpty(grid) {
    if (!grid) return;
    const section = grid.parentElement;
    if (!section) return;
    section.style.display = grid.querySelector('.platform-card') ? '' : 'none';
}

function applyFiltersFromControls() {
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const regionFilter = document.getElementById('regionFilter');
    if (!searchInput || !categoryFilter || !regionFilter) return;

    uiFilters.keyword = searchInput.value.trim();
    uiFilters.category = categoryFilter.value;
    uiFilters.region = regionFilter.value;
}

function scheduleInitialize() {
    if (filterDebounceTimer) {
        clearTimeout(filterDebounceTimer);
    }
    filterDebounceTimer = setTimeout(() => {
        initializePage();
    }, FILTER_DEBOUNCE_MS);
}

function populateCategoryFilter() {
    const categoryFilter = document.getElementById('categoryFilter');
    if (!categoryFilter) return;
    categoryFilter.innerHTML = `
        <option value="all">全部分类</option>
        ${CATEGORIES.map(category => `<option value="${category.name}">${category.name}</option>`).join('')}
    `;
}

function resetFilters() {
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const regionFilter = document.getElementById('regionFilter');
    if (!searchInput || !categoryFilter || !regionFilter) return;

    searchInput.value = '';
    categoryFilter.value = 'all';
    regionFilter.value = 'all';
    applyFiltersFromControls();
    initializePage();
}

function initFilters() {
    populateCategoryFilter();

    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const regionFilter = document.getElementById('regionFilter');
    const resetFiltersBtn = document.getElementById('resetFiltersBtn');
    if (!searchInput || !categoryFilter || !regionFilter || !resetFiltersBtn) return;

    const onFilterChange = () => {
        applyFiltersFromControls();
        scheduleInitialize();
    };

    searchInput.addEventListener('input', onFilterChange);
    categoryFilter.addEventListener('change', onFilterChange);
    regionFilter.addEventListener('change', onFilterChange);
    resetFiltersBtn.addEventListener('click', resetFilters);
}

// 添加设置相关的代码
let userSettings = {
    platforms: {},
    order: []
};

function getDefaultSettings() {
    const defaults = {
        platforms: {},
        order: CATEGORIES.map(category => category.name)
    };

    ALL_PLATFORMS.forEach(platform => {
        defaults.platforms[platform.id] = true;
    });

    return defaults;
}

function normalizeUserSettings(rawSettings) {
    const defaults = getDefaultSettings();
    const normalized = {
        platforms: { ...defaults.platforms, ...(rawSettings?.platforms || {}) },
        order: Array.isArray(rawSettings?.order) ? rawSettings.order.filter(name => defaults.order.includes(name)) : []
    };

    // 自动补齐新增分类，避免老用户看不到新分组
    defaults.order.forEach(categoryName => {
        if (!normalized.order.includes(categoryName)) {
            normalized.order.push(categoryName);
        }
    });

    return normalized;
}

// 初始化设置
function initSettings() {
    // 从localStorage加载设置
    const savedSettings = localStorage.getItem('userSettings');
    if (savedSettings) {
        try {
            userSettings = normalizeUserSettings(JSON.parse(savedSettings));
        } catch (error) {
            console.warn('用户设置解析失败，已回退默认设置:', error);
            userSettings = getDefaultSettings();
        }
    } else {
        userSettings = getDefaultSettings();
    }
    
    // 生成设置面板内容
    generateSettingsContent();
}

// 切换设置面板
function toggleSettings() {
    const panel = document.getElementById('settingsPanel');
    panel.classList.toggle('active');
    document.body.classList.toggle('settings-open', panel.classList.contains('active'));
}

// 修改生成设置面板内容的函数
function generateSettingsContent() {
    const platformsContainer = document.getElementById('platformSettings');
    const orderContainer = document.getElementById('orderList');
    
    // 生成平台选择项
    platformsContainer.innerHTML = CATEGORIES.map(category => 
        category.platforms.map(platform => `
            <label class="platform-item">
                <input type="checkbox" 
                    data-platform="${platform.id}" 
                    ${userSettings.platforms[platform.id] ? 'checked' : ''}>
                ${platform.title}
            </label>
        `).join('')
    ).join('');
    
    // 生成排序列表（添加移动按钮）
    orderContainer.innerHTML = userSettings.order.map((categoryName, index) => `
        <div class="order-item" draggable="true" data-category="${categoryName}">
            <div class="order-item-content">
                <span class="drag-handle">⋮</span>
                ${categoryName}
            </div>
            <div class="order-actions">
                <button class="move-btn" onclick="moveCategory('${categoryName}', 'up')" 
                    ${index === 0 ? 'disabled' : ''}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"/>
                    </svg>
                </button>
                <button class="move-btn" onclick="moveCategory('${categoryName}', 'down')"
                    ${index === userSettings.order.length - 1 ? 'disabled' : ''}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                    </svg>
                </button>
            </div>
        </div>
    `).join('');
    
    // 添加拖拽排序功能
    initDragAndDrop();
}

// 添加移动分类的函数
function moveCategory(categoryName, direction) {
    const currentIndex = userSettings.order.indexOf(categoryName);
    if (currentIndex === -1) return;
    
    const newIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    if (newIndex < 0 || newIndex >= userSettings.order.length) return;
    
    // 交换位置
    [userSettings.order[currentIndex], userSettings.order[newIndex]] = 
    [userSettings.order[newIndex], userSettings.order[currentIndex]];
    
    // 重新生成排序列表
    generateSettingsContent();
}

// 初始化拖拽排序
function initDragAndDrop() {
    const orderList = document.getElementById('orderList');
    const items = orderList.getElementsByClassName('order-item');
    
    Array.from(items).forEach(item => {
        item.addEventListener('dragstart', handleDragStart);
        item.addEventListener('dragover', handleDragOver);
        item.addEventListener('drop', handleDrop);
    });
}

// 保存设置
async function saveSettings() {
    // 保存平台显示设置
    const checkboxes = document.querySelectorAll('#platformSettings input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        userSettings.platforms[checkbox.dataset.platform] = checkbox.checked;
    });
    
    // 保存排序设置
    const orderItems = document.querySelectorAll('#orderList .order-item');
    userSettings.order = Array.from(orderItems).map(item => item.dataset.category);
    
    // 保存到localStorage
    localStorage.setItem('userSettings', JSON.stringify(userSettings));
    
    // 关闭设置面板
    const panel = document.getElementById('settingsPanel');
    panel.classList.remove('active');
    document.body.classList.remove('settings-open');
    
    // 重新加载页面内容
    await initializePage();
}

// 重置设置
async function resetSettings() {
    localStorage.removeItem('userSettings');
    const panel = document.getElementById('settingsPanel');
    panel.classList.remove('active');
    document.body.classList.remove('settings-open');
    await initSettings();
    await initializePage();
}

// 拖拽相关函数
function handleDragStart(e) {
    e.dataTransfer.setData('text/plain', e.target.dataset.category);
    e.target.classList.add('dragging');
}

function handleDragOver(e) {
    e.preventDefault();
}

function handleDrop(e) {
    e.preventDefault();
    const draggedCategory = e.dataTransfer.getData('text/plain');
    const dropTarget = e.target.closest('.order-item');
    
    if (dropTarget && draggedCategory !== dropTarget.dataset.category) {
        const orderList = document.getElementById('orderList');
        const draggedItem = document.querySelector(`[data-category="${draggedCategory}"]`);
        const dropTargetRect = dropTarget.getBoundingClientRect();
        const dropTargetMiddle = dropTargetRect.top + dropTargetRect.height / 2;
        
        if (e.clientY < dropTargetMiddle) {
            dropTarget.parentNode.insertBefore(draggedItem, dropTarget);
        } else {
            dropTarget.parentNode.insertBefore(draggedItem, dropTarget.nextSibling);
        }
    }
}

// 添加主题切换功能
function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
}

// 在页面加载时初始化主题
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = savedTheme || (prefersDark ? 'dark' : 'light');
    
    document.documentElement.setAttribute('data-theme', theme);
}

// 在页面加载完成后的初始化代码中添加主题初始化
document.addEventListener('DOMContentLoaded', () => {
    hydrateCacheFromStorage();
    initTheme();
    initSettings();
    initFilters();
    applyFiltersFromControls();
    updateDateTime();
    setInterval(updateDateTime, 1000);
    initializePage();
}); 