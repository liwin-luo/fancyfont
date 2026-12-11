import { textStyles } from "./text-styles";
import { cjkStyles } from "./cjk-styles";
// 全站 UI 文案:按语言集中管理。组件通过 getUi(locale) 取用,
// 服务端组装后只把纯字符串下发到客户端。

export interface HomeFaq {
  q: string;
  a: string;
}

export interface StartLink {
  title: string;
  description: string;
  href: string;
}

export interface UiStrings {
  nav: {
    styles: string;
    stylesHeading: string;
    cjkHeading: string;
    platforms: string;
    guides: string;
    popular: string;
    allStyles: string;
    allPlatforms: string;
    menu: string;
    /** 语言切换器按钮的无障碍标签。 */
    language: string;
  };
  /** 中间层 hub 页(分类目录)。 */
  hub: {
    styles: {
      title: string;
      h1: string;
      description: string;
      intro: string;
      /** 独有正文:按场景选风格决策表。 */
      guideHeading: string;
      guideIntro: string;
      guideColumns: [string, string, string];
      guideRows: [string, string, string][];
      /** 独有正文:选型方法论(2026-12-11 审计 P2:hub 页补独有正文)。 */
      bodyHeading: string;
      body: string[];
    };
    platforms: {
      title: string;
      h1: string;
      description: string;
      intro: string;
      limitsHeading: string;
      limitsIntro: string;
      limitsColumns: [string, string, string];
      /** 独有正文:改名成本与风险对比(hub 合成结论,非叶子页搬运)。 */
      renameHeading: string;
      renameIntro: string;
      renameColumns: [string, string, string];
      renameRows: [string, string, string][];
      /** 独有正文:字段两分法与计数规则(2026-12-11 审计 P2 同项)。 */
      bodyHeading: string;
      body: string[];
    };
    styleGroups: Record<"script" | "gothic" | "cute" | "bold" | "small", string>;
    platformGroups: Record<"social" | "games" | "chat", string>;
  };
  ticker: string;
  skip: string;
  footerTagline: string;
  copyright: string;
  footerCols: { styles: string; platforms: string; guides: string; about: string; allStyles: string; allPlatforms: string; allGuides: string };
  tool: {
    inputLabel: string;
    inputPlaceholder: string;
    charCount: string;
    reset: string;
    tabs: { styles: string; favorites: string; recent: string };
    copy: string;
    copied: string;
    all: string;
    favAria: string;
    unfavAria: string;
    cjkHeading: string;
    cjkSub: string;
    cjkBanner: string;
    cjkBannerLink: string;
    favoritesEmpty: string;
    recentEmpty: string;
    /** 网格折叠态的展开按钮;{n} 为全目录样式数。 */
    showAll: string;
    clear: string;
    removeAria: string;
    searchPlaceholder: string;
    infoAria: string;
    details: {
      title: string;
      coverage: string;
      block: string;
      chars: string;
      charsHint: string;
      screenReader: string;
      hashtag: string;
      close: string;
    };
    cleaner: {
      heading: string;
      intro: string;
      inputLabel: string;
      inputPlaceholder: string;
      idle: string;
      removedPrefix: string;
      removedSuffix: string;
      clear: string;
      copyResult: string;
      copied: string;
    };
    /** emoji 装饰档标签(场景页生成器用)。 */
    emojiDecor: string;
    /** 收藏/最近项的编辑入口标签。 */
    edit: string;
  };
  /** 装饰组合名称键 -> 各语言标签。 */
  wrapperLabels: {
    hearts: string;
    sparkles: string;
    softBrackets: string;
    skull: string;
    blades: string;
    vaporwave: string;
    haze: string;
    retroSweet: string;
    flowers: string;
    bows: string;
    gamerFrame: string;
    christmasTree: string;
    snowflake: string;
    sparkleBorder: string;
  };
  sections: {
    toc: string;
    steps: string;
    faq: string;
    relatedTools: string;
    relatedGuides: string;
    swapStyles: string;
    tryIt: string;
    combos: string;
    combosIntro: (sample: string) => string;
    structure: string;
  };
  breadcrumb: { home: string; guides: string };
  platform: {
    limits: (platform: string) => string;
    compat: string;
    examples: string;
    examplesIntro: string;
    faq: (platform: string) => string;
  };
  guideIndex: {
    h1: string;
    intro: string;
    cardLabel: string;
  };
  home: {
    badge: string;
    h1: string;
    defHeading: string;
    defParagraphs: string[];
    h1Sub: string;
    intro: string;
    statStyles: string;
    statCjk: string;
    statLocal: string;
    stylesHeading: string;
    stylesIntro: string;
    platformsHeading: string;
    platformsIntro: string;
    platformCard: string;
    guidesHeading: string;
    guidesIntro: string;
    guidesAll: string;
    gameTextHeading: string;
    gameTextIntro: string;
    faqHeading: string;
    faq: HomeFaq[];
    startHeading: string;
    startLinks: StartLink[];
  };
  notFound: {
    badge: string;
    h1: string;
    body: string;
    back: string;
    secondary: string;
  };
  compatNote: string;
  datePublished: string;
  dateUpdated: string;
}

const EN: UiStrings = {
  nav: {
    styles: "Font styles",
    stylesHeading: "Letter & number styles",
    cjkHeading: "Chinese decorations",
    platforms: "By platform",
    guides: "Guides",
    popular: "Popular",
    menu: "Open menu",
    language: "Switch language",
    allStyles: "All styles",
    allPlatforms: "All platforms",
  },
  ticker: "Copy & paste · No font files · Your text never leaves your device",
  skip: "Skip to content",
  footerTagline: "Fancy text is converted locally in your browser. What you type never leaves your device.",
  copyright: "All rights reserved.",
  footerCols: {
    styles: "Font styles",
    platforms: "Platforms",
    guides: "Guides",
    about: "About",
    allStyles: "View all styles →",
    allPlatforms: "View all platforms →",
    allGuides: "All guides →",
  },
  tool: {
    inputLabel: "Your text",
    inputPlaceholder: "Type a nickname, phrase or word…",
    charCount: "/120 characters",
    reset: "Reset example",
    tabs: { styles: "Styles", favorites: "Favorites", recent: "Recent" },
    copy: "Copy",
    copied: "Copied ✓",
    all: "All",
    favAria: "Favorite",
    unfavAria: "Remove favorite",
    cjkHeading: "Chinese decorations",
    cjkSub: "Frames work on any characters, including Han",
    cjkBanner:
      "Chinese detected: styled glyphs only cover Latin letters, so Han characters pass through unchanged. To dress up Chinese text, use the",
    cjkBannerLink: "nickname decorator",
    favoritesEmpty:
      "No favorites yet. Tap the ☆ on a style card to save it — data stays on this device only.",
    recentEmpty: "Results you copy appear here, so you can find them again.",
    showAll: "Show all {n} styles →",
    clear: "Clear",
    removeAria: "Remove this entry",
    searchPlaceholder: "Search styles…",
    infoAria: "Style details",
    details: {
      title: "Style details",
      coverage: "Coverage",
      block: "Unicode block",
      chars: "Characters when pasted",
      charsHint:
        "Strike/zalgo stack invisible combining marks — strict counters may double. Regular styles stay one-for-one.",
      screenReader:
        "Screen readers may spell styled letters by their full Unicode names. Avoid for essential text.",
      hashtag: "Hashtags and @handles only match plain characters — keep lookups plain.",
      close: "Close",
    },
    cleaner: {
      heading: "Zalgo cleaner",
      intro: "Paste corrupted text here and strip the stacked marks in one tap. Everything runs in your browser.",
      inputLabel: "Paste corrupted text",
      inputPlaceholder: "Paste the corrupted text to clean…",
      idle: "Waiting for input",
      removedPrefix: "Stripped",
      removedSuffix: "stacked marks",
      clear: "Clear",
      copyResult: "Copy result",
      copied: "Copied ✓",
    },
    emojiDecor: "Emoji",
    edit: "Edit",
  },
  wrapperLabels: {
    hearts: "Hearts",
    sparkles: "Sparkles",
    softBrackets: "Soft brackets",
    skull: "Skulls",
    blades: "Blades",
    vaporwave: "Vaporwave",
    haze: "Haze",
    retroSweet: "Retro sweet",
    flowers: "Flowers",
    bows: "Bows",
    gamerFrame: "Gamer frames",
    christmasTree: "Christmas trees",
    snowflake: "Snowflakes",
    sparkleBorder: "Sparkle borders",
  },
  sections: {
    steps: "How to use",
    toc: 'On this page',
    faq: "FAQ",
    relatedTools: "Related tools",
    relatedGuides: "Related guides",
    swapStyles: "Try another style",
    tryIt: "Try it yourself",
    combos: "Decoration combos",
    combosIntro: (sample: string) =>
      `Using “${sample}” as the sample: the main style wrapped in each decoration pair. Copy, then swap in your own text.`,
    structure: "Structure",
  },
  hub: {
    styles: {
      title: "All Font Styles & Generators",
      h1: "All font styles",
      description: "Browse every fancy font style — cursive, gothic, cute, bold, small and glitch generators — grouped by look. Copy and paste, free.",
      intro: `Every generator on FancyFont, grouped by look. Open one, type, and copy — every page carries the full ${textStyles.length}-style catalog with honest notes on where each look works.`,
      guideHeading: "Which style fits your goal?",
      guideIntro: "A quick way to choose: match what you're posting to the look that survives it. Details live on each generator page.",
      guideColumns: ["You're posting", "Start with", "Why"],
      guideRows: [
        ["Instagram or TikTok bio", "Cursive fonts", "Reads as elegant at small sizes; keeps letters countable within bio limits."],
        ["Gaming username (Fortnite, COD, Roblox)", "Gothic fonts", "Dark, aggressive looks stand out in lobbies — but check the game's rename rules first."],
        ["Display name in chat apps", "Bold fonts", "Bold Unicode survives Discord and WhatsApp formatting without getting stripped."],
        ["Quiet, minimal username", "Small fonts", "Small caps and superscript read as understated — see the tiny-text page for glyph gaps."],
        ["Cute or soft aesthetic profile", "Cute fonts", "Rounded, decorated letters; pairs well with heart and sparkle symbols."],
      ],
      bodyHeading: "How to pick a style that survives where you paste it",
      body: [
        "Start from the destination, not the look. The big families — bold, italic, small caps, fullwidth — draw almost everywhere, because most modern devices carry their glyphs. The rarer families lean on uncommon code points: they look striking in a bio viewed on a current phone, but they are the first to turn into boxes in games, older devices and some chat apps.",
        "One style per block reads better than three styles on one line. The pattern that works: style the headline, keep the sentence under it plain, and let a divider or a couple of symbols from the symbols library do the decorating — punctuation-based symbols travel better than letter styles.",
        "A practical rule of thumb: bios and captions take any style — paste, preview, step down a family if boxes appear. Usernames are stricter: bold and small caps are the styles most likely to be accepted, so test the exact string before you commit it. Documents and design files are the exception — there, use the app's own font picker, because styled letters are the wrong tool for real fonts.",
      ],
    },
    platforms: {
      title: "Fancy Fonts for Every Platform",
      h1: "Fonts by platform",
      description: "Fancy fonts and nicknames for Instagram, TikTok, Discord, Roblox and more — character limits and compatibility for each platform.",
      intro: "Each platform page is built for its app: name limits, what renders safely, and ready-made combos. Pick where you're posting.",
      limitsColumns: ["Platform", "Field", "Approximate limit"],
      limitsHeading: "Character limits at a glance",
      limitsIntro: "Approximate field limits, collected from each platform page. Numbers are published values, not tested here — the platform page has the details and the rules.",
      renameHeading: "How costly is a mistake?",
      renameIntro: "Before you commit a fancy name, know what changing it later costs. This comparison is the short version — each platform page has the exact steps.",
      renameColumns: ["Platform", "Changing your name", "Takeaway"],
      renameRows: [
        ["Discord", "Free, any time", "The best place to experiment — try risky styles here first."],
        ["Instagram", "Free, limited rate", "Safe to style, but space changes out before switching back repeatedly."],
        ["Roblox", "Free, moderate rate", "Fine for display names; the username itself is the expensive part."],
        ["Fortnite", "Bound to Epic account", "One careful choice — Epic-level changes are the slowest to undo."],
        ["Call of Duty / Warzone", "Costs COD Points", "Treat renames as purchases: test the exact string in Discord first."],
      ],
      bodyHeading: "Why the same text behaves differently on each platform",
      body: [
        "Every app splits its fields into two kinds. Display fields — bios, display names, signatures, captions — accept styled Unicode and usually count each styled letter as one character. Lookup fields — @handles, user IDs, hashtags — only accept plain letters, because they have to match exactly when someone searches or mentions you. Styling a handle doesn't just look odd; it breaks the lookup.",
        "Counting rules differ more than people expect. Most social apps treat a styled letter as one character; X is the known exception that counts many of them as two. Games are their own world: many accept styled display names but whitelist plain letters for the account name — the rename table above shows what a bad paste costs on each one.",
        "The workflow that avoids all of this: pick the platform below, style your text on the generator, paste into the display field, and check the live preview there. If boxes show up, come back and step down to a plainer family — each platform page lists which fields accept what, so you only have to test once.",
      ],
    },
    styleGroups: {
      script: "Cursive & script", gothic: "Gothic & dark", cute: "Cute & aesthetic",
      bold: "Bold & cool", small: "Small & weird",
    },
    platformGroups: {
      social: "Social platforms", games: "Games", chat: "Chat apps",
    },
  },
  breadcrumb: { home: "Home", guides: "Guides" },
  platform: {
    limits: (p) => `${p}: limits & rules`,
    compat: "Where it works — and where it doesn't",
    examples: "Ready-made nickname examples",
    examplesIntro: "Copy as-is, or use them as templates for your own name.",
    faq: (p) => `${p} FAQ`,
  },
  guideIndex: {
    h1: "Guides",
    intro:
      "Principles, box troubleshooting, platform rules and style pairing — built on one fact: the output is plain Unicode text. Nothing we cannot verify.",
    cardLabel: "Guide",
  },
  home: {
    badge: "Free · No sign-up · Nothing uploaded",
    h1: "Fancy Font Generator",
    defHeading: 'What is fancy text?',
    defParagraphs: [
      'Fancy text is ordinary text whose letters have been swapped one-for-one for styled Unicode characters — 𝒍𝒊𝒌𝒆 𝒕𝒉𝒊𝒔 or ʟɪᴋᴇ ᴛʜɪꜱ. The style is part of each character, not a font file, so it survives every copy and paste into names, bios and messages.',
      'There is no magic and no upload: a generator like this one replaces each letter with the styled character at the same code position. That is also the boundary — only letters and digits have styled forms, and lookup fields such as @handles reject them.',
    ],
    h1Sub: `${textStyles.length} styles for letters & numbers, ${cjkStyles.length} decorations for nicknames — copy and paste anywhere`,
    intro:
      "Type a nickname, phrase or word and every style renders live. Tap a card to copy, then paste it into Instagram, TikTok, Discord, WhatsApp or your game ID — the output is Unicode text, so no font files are needed and it displays no matter what fonts the app has.",
    statStyles: "letter & number styles",
    statCjk: "nickname decorations",
    statLocal: "data uploaded — everything runs locally",
    stylesHeading: "Style pages",
    stylesIntro:
      "One page per look: a filtered generator, how-to steps, compatibility notes and an FAQ.",
    platformsHeading: "Platform pages",
    platformsIntro:
      "Character limits, what works where, and ready-made nickname examples for your platform.",
    platformCard: "fancy text for",
    guidesHeading: "Guides",
    guidesIntro: "Principles, limits & compatibility",
    guidesAll: "All guides →",
    gameTextHeading: "Game and roleplay text",
    gameTextIntro:
      "Short styles for in-game names, signs and roleplay. Account usernames stay plain letters — save only text the game itself accepts.",
    faqHeading: "FAQ",
    faq: [
      {
        q: "Do I need to install these “fonts”?",
        a: "No. The results are special Unicode characters — the style travels with the text when you copy and paste, and neither you nor the reader has to install anything.",
      },
      {
        q: "Can I style non-Latin scripts?",
        a: "Unicode has no styled glyphs for scripts like Chinese, Japanese or Arabic, so those characters pass through unchanged. Nickname decorations (frames and symbols) work on any characters, though.",
      },
      {
        q: "Is my text uploaded anywhere?",
        a: "No. Conversion happens entirely in your browser. There is no server involved, so what you type never leaves your device.",
      },
      {
        q: "Where can I paste fancy text?",
        a: "Display spots generally accept it: display names, bios, signatures, chat nicknames. Lookup spots generally don't: @handles, username IDs and hashtags only take plain characters. Each platform page spells out the details.",
      },
      {
        q: "Why does some text show boxes (□) on other devices?",
        a: "A box means the other device's fonts lack that glyph. Switching styles usually fixes it — fullwidth letters and common symbols are the safest picks. Risk notes are printed on every style card.",
      },
    ],
    startHeading: "Start here",
    startLinks: [
      { title: "Signature font", description: "Script styles for a name. Not an ink or legal signature.", href: "/signature-font-generator/" },
      { title: "Cursive converter", description: "The classic script look for English words.", href: "/cursive-fonts/" },
      { title: "Why boxes appear", description: "Compatibility, explained simply.", href: "/learn/why-boxes-appear/" },
      { title: "Pick your style", description: "Match a look to your scenario.", href: "/learn/pick-your-style/" },
      { title: "Random Object Generator — random objects, words & names", description: "A free sister tool from the same maker: random pictures, words, letters, and names for drawing prompts, classroom games, and icebreakers.", href: "https://randomobject.app/" },
    ],
  },
  notFound: {
    badge: "404",
    h1: "This page got copied away",
    body: "The address may be mistyped, or the page has moved. Head back home — every generator and guide lives there.",
    back: "Back home",
    secondary: "Nickname decorator",
  },
  compatNote:
    "Styled characters display fine on most modern devices; old devices or exotic symbols may render as boxes (□). Style cards carry ⚠ risk notes — post a test on the target platform before you commit.",
  datePublished: "Published",
  dateUpdated: "Updated",
};

const ZH: UiStrings = {
  nav: {
    styles: "字体样式",
    stylesHeading: "英文/数字样式",
    cjkHeading: "中文装饰",
    platforms: "平台专区",
    guides: "装扮指南",
    popular: "热门样式",
    menu: "打开菜单",
    language: "切换语言",
    allStyles: "全部样式",
    allPlatforms: "全部平台",
  },
  ticker: "复制即用 · 无需下载字体 · 文本永不上传 · 全平台可用 · 字数统计 · 收藏同步本机",
  skip: "跳到主要内容",
  footerTagline: "花式文字在浏览器本地转换,你输入的文本不会离开设备。",
  copyright: "保留所有权利。",
  footerCols: {
    styles: "字体样式",
    platforms: "平台专区",
    guides: "装扮指南",
    about: "关于",
    allStyles: "查看全部样式 →",
    allPlatforms: "查看全部平台 →",
    allGuides: "全部指南 →",
  },
  tool: {
    inputLabel: "输入文字",
    inputPlaceholder: "输入昵称、短句或单词…",
    charCount: "/120 字符",
    reset: "重置为示例",
    tabs: { styles: "样式", favorites: "收藏", recent: "最近" },
    copy: "复制",
    copied: "已复制 ✓",
    all: "全部",
    favAria: "收藏",
    unfavAria: "取消收藏",
    cjkHeading: "中文装饰",
    cjkSub: "环绕框对汉字同样生效",
    cjkBanner: "检测到中文:带样式字形只覆盖英文字母,汉字保持原样。想让中文也出彩?试试",
    cjkBannerLink: "花式昵称装饰",
    favoritesEmpty: "还没有收藏。点样式卡片右侧的 ☆ 把喜欢的存下来,数据只留在本机。",
    recentEmpty: "复制过一次的结果会出现在这里,方便回找。",
    showAll: "展开全部 {n} 种样式 →",
    clear: "清空",
    removeAria: "删除这条记录",
    searchPlaceholder: "搜索样式…",
    infoAria: "样式详情",
    details: {
      title: "样式详情",
      coverage: "覆盖范围",
      block: "Unicode 区段",
      chars: "粘贴后的字符数",
      charsHint: "删除线/乱码会叠加不可见符号,严格计数的平台统计会翻倍;常规样式一换一。",
      screenReader: "屏幕阅读器可能把带样式字母按全名朗读,重要信息请用普通字符。",
      hashtag: "话题标签和 @账号 只匹配普通字符,检索位请保持普通写法。",
      close: "关闭",
    },
    cleaner: {
      heading: "乱码清洗器",
      intro: "把带乱码的文字粘贴进来,一键剥离叠加符号。清洗完全在你的浏览器里进行。",
      inputLabel: "粘贴乱码文字",
      inputPlaceholder: "粘贴需要清洗的乱码文字…",
      idle: "等待输入",
      removedPrefix: "已剥离",
      removedSuffix: "个叠加符号",
      clear: "清空",
      copyResult: "复制结果",
      copied: "已复制 ✓",
    },
    emojiDecor: "Emoji 装饰",
    edit: "编辑",
  },
  wrapperLabels: {
    hearts: "爱心",
    sparkles: "星光",
    softBrackets: "软括弧",
    skull: "骷髅",
    blades: "双剑",
    vaporwave: "蒸汽波",
    haze: "星雾",
    retroSweet: "复古甜",
    flowers: "小花",
    bows: "蝴蝶结",
    gamerFrame: "电竞框",
    christmasTree: "圣诞树",
    snowflake: "雪花",
    sparkleBorder: "星光边",
  },
  sections: {
    steps: "使用步骤",
    toc: '本页内容',
    faq: "常见问题",
    relatedTools: "相关工具",
    relatedGuides: "相关指南",
    swapStyles: "继续换样式",
    tryIt: "动手试试",
    combos: "装饰组合",
    combosIntro: (sample: string) =>
      `以「${sample}」为例,主样式套上装饰对的效果,复制后替换成你自己的文字。`,
    structure: "结构",
  },
  hub: {
    styles: {
      title: "全部字体样式生成器",
      h1: "全部样式",
      description: "浏览全部花式字体样式——花体、哥特、可爱、粗体、小字与乱码生成器,按风格分组,复制即用。",
      intro: `FancyFont 的全部生成器按风格分组。打开即用,每页收录全部 ${textStyles.length} 种样式,并诚实标注各样式的适用范围。`,
      guideHeading: "按用途选风格",
      guideIntro: "快速选型:先想你要发在哪里,再挑能活下来的样式。细节见各生成器页。",
      guideColumns: ["使用场景", "推荐起点", "理由"],
      guideRows: [
        ["小红书 / 抖音简介", "花体字", "小字号下仍显精致,字母可数,不挤爆简介限制。"],
        ["游戏昵称(原神、和平精英、Roblox)", "哥特字体", "暗黑系在大厅里辨识度最高——先查游戏的改名规则。"],
        ["微信 / QQ 昵称", "粗体字体", "粗体 Unicode 在聊天工具里不会被吞格式。"],
        ["低调极简昵称", "小字字体", "小型大写与上标显得克制——注意缺字问题见小字页说明。"],
        ["可爱系资料页", "可爱字体", "圆润带装饰,搭配爱心和星星符号效果最好。"],
      ],
      bodyHeading: "怎么选一个「贴过去还能活」的样式",
      body: [
        "先看贴到哪里,再挑样式。大家族——粗体、斜体、小型大写、全角——几乎处处能显示,因为主流设备都自带这些字形;冷门字形靠的是少用的码位,在新手机上看很惊艳,但到了游戏、旧设备和部分聊天工具里,它们是最先变方块的一批。",
        "一个段落只用一种样式,比一行混三种更耐看。常见搭配:标题行用样式,正文保持普通字,装饰交给符号库里的分隔线或星星——基于标点的符号比字母样式存活率更高。",
        "实用规则:简介和文案随便挑,贴上后看一眼预览,出现方块就降级到更朴素的家族;昵称字段更严格,粗体和小型大写被接受的概率最高,提交前一定先测完整字符串;文档和设计文件是例外——那边请用应用自带的字体功能,样式字母替代不了真字体。",
      ],
    },
    platforms: {
      title: "各平台花式字体",
      h1: "按平台选字体",
      description: "抖音、小红书、微信、QQ、B 站等平台的花式字体与昵称——各平台字数限制与兼容性一目了然。",
      intro: "每个平台专页针对对应应用:昵称字数、安全渲染与现成组合。选你要发的平台。",
      limitsColumns: ["平台", "字段", "近似上限"],
      renameHeading: "改错名的代价有多大?",
      renameIntro: "起花式昵称前,先知道以后改回来要付出什么。这是精简对比——完整步骤见各平台页。",
      renameColumns: ["平台", "改名规则", "结论"],
      renameRows: [
        ["QQ / 微信", "免费,随时可改", "最适合试验——激进样式先在这里试。"],
        ["抖音", "免费,有频率限制", "可以放心改样式,但别反复横跳。"],
        ["小红书", "免费,有频率限制", "昵称安全,注意 ID 号改动次数更少。"],
        ["B 站", "免费,有冷却期", "改之前把完整字符串先在别处试好。"],
        ["游戏(和平精英 / 原神)", "部分游戏收费或限次", "把改名当消费:先在 QQ 里验证精确字符。"],
      ],
      limitsHeading: "各平台字数限制速览",
      limitsIntro: "汇总自各平台专页的字段上限,均为公开值、未在本站实测——细节与规则见对应平台页。",
      bodyHeading: "同一段文字,为什么换个平台就不一样",
      body: [
        "每个应用的字段都分两类。展示字段——简介、昵称、签名、文案——接受样式 Unicode,通常每个样式字母按 1 个字计数;查找字段——@句柄、用户 ID、话题标签——只认普通字母,因为别人搜你、@你时需要精确匹配。给 ID 加样式不只是难看,会直接让搜索和@失效。",
        "计数规则的差异比想象中大:多数社交平台把样式字母算 1 个字;游戏普遍只允许账号名用普通字母,展示名才接受样式——上方的改名对照表列出了贴错一次的代价。",
        "推荐流程:在下方选好平台 → 在生成器里做出样式 → 贴进展示字段 → 在对方界面看实时预览。出现方块就回来换更朴素的家族——每个平台页都写清了哪些字段收什么,一次就能测准。",
      ],
    },
    styleGroups: {
      script: "花体手写", gothic: "哥特暗黑", cute: "可爱美学",
      bold: "粗体利落", small: "小字怪趣",
    },
    platformGroups: {
      social: "社交平台", games: "游戏昵称", chat: "通讯办公",
    },
  },
  breadcrumb: { home: "首页", guides: "装扮指南" },
  platform: {
    limits: (p) => `${p}的字数与规则`,
    compat: "哪里能用,哪里不能用",
    examples: "现成昵称示例",
    examplesIntro: "直接复制,或当作模板替换成你的名字。",
    faq: (p) => `${p}常见问题`,
  },
  guideIndex: {
    h1: "装扮指南",
    intro:
      "用得明白,装饰得放心。这里有花式字体的原理科普、兼容性排查、平台规则解读和场景搭配教程,全部基于「结果就是普通 Unicode 字符」这一事实展开,不做无法核实的承诺。",
    cardLabel: "指南",
  },
  home: {
    badge: "免费 · 无需注册 · 文本不上传",
    h1: "花式字体生成器",
    defHeading: '什么是花式字体？',
    defParagraphs: [
      '花式字体就是普通文本：把每个字母一对一换成带样式的 Unicode 字符。样式属于字符本身，不是字体文件，所以复制粘贴到昵称、简介、消息里都不会丢。',
      '没有任何上传和魔法：生成器只是把每个字母换成同一码位的带样式字符。边界也在这里——只有拉丁字母和数字有样式形态，@用户名 这类查找字段会拒绝它们。',
    ],
    h1Sub: `英文变 ${textStyles.length} 种样式,中文套 ${cjkStyles.length} 种装饰 —— 复制直接用`,
    intro:
      "输入昵称、短句或名字,所有样式实时生成。点击卡片复制,粘贴到抖音、微信、QQ、微博、游戏 ID—— 本质是 Unicode 字符,不需要下载字体,平台装什么字体都显示。",
    statStyles: "种英文/数字样式",
    statCjk: "种中文环绕装饰",
    statLocal: "数据上传 · 全程本地转换",
    stylesHeading: "字体样式专页",
    stylesIntro: "每种风格一个专页:筛选后的生成器、使用步骤、兼容性说明和 FAQ。",
    platformsHeading: "平台专页",
    platformsIntro: "每个平台的字数限制、兼容性边界、现成昵称示例,进场前先看一眼。",
    platformCard: "的花式昵称方案",
    guidesHeading: "装扮指南",
    guidesIntro: "原理、兼容性、平台规则——用得明白,装饰得放心。",
    guidesAll: "查看全部指南 →",
    gameTextHeading: "游戏与角色名文本",
    gameTextIntro: "给游戏内名字、告示和角色扮演用的短文本。账号用户名保持普通字符，只保存游戏自己接受的内容。",
    faqHeading: "常见问题",
    faq: [
      {
        q: "这些「字体」需要下载安装吗?",
        a: "不需要。生成的结果本身就是特殊 Unicode 字符,复制后粘贴到哪里都自带样式,你和看到它的人都不用装任何字体文件。",
      },
      {
        q: "中文名字能用花式字体吗?",
        a: "汉字在 Unicode 里只有一种常规形态,没有花体/斜体变化。中文昵称的个性化靠环绕装饰——꧁名字꧂、『名字』这类装饰框,在「花式昵称装饰」页一键生成。",
      },
      {
        q: "我输入的文字会被上传吗?",
        a: "不会。转换完全在你的浏览器里完成,没有服务器参与,输入的任何内容都不离开你的设备。",
      },
      {
        q: "花式文字在哪些平台能用?",
        a: "昵称、个性签名、简介、群名片等展示位普遍支持;@账号ID、话题标签等检索位只接受普通字符。每个平台的细节见对应平台专页。",
      },
      {
        q: "为什么粘贴到某些设备显示成方框?",
        a: "方框说明对方设备缺少该字符的字形,换一种样式通常能解决。低风险的样式(全角、基本符号装饰)几乎全平台正常,风险提示在样式卡片上都有标注。",
      },
    ],
    startHeading: "从这几个页面开始",
    startLinks: [
      { title: "花式昵称装饰", description: "中文昵称的 27 种环绕装饰。", href: "/zh/decorated-nicknames/" },
      { title: "花体字转换器", description: "最经典的英文花体样式。", href: "/zh/cursive-fonts/" },
      { title: "中文花式昵称教程", description: "三个技巧做出风格。", href: "/zh/zhinan/chinese-nickname-guide/" },
      { title: "场景选样式", description: "按场景匹配风格组合。", href: "/zh/zhinan/pick-your-style/" },
      { title: "随机物品生成器 — 物品、单词与名字", description: "同一家制作的免费姊妹工具：随机图片、单词、字母、名字，适合速写练习、课堂游戏与破冰。", href: "https://randomobject.app/" },
    ],
  },
  notFound: {
    badge: "404",
    h1: "这个页面被复制走了",
    body: "地址可能输错了,或者页面已经搬家。回到首页,所有生成器和指南都在那里。",
    back: "回首页",
    secondary: "花式昵称装饰",
  },
  compatNote:
    "带样式字符在绝大多数主流设备上正常显示;老旧机型或冷门装饰符号可能显示为方框□。样式卡片上的 ⚠ 标注了对应风险,收藏前先在目标平台发一条测试内容。",
  datePublished: "发布于",
  dateUpdated: "更新于",
};

const ES: UiStrings = {
  nav: {
    styles: "Estilos de letra",
    stylesHeading: "Letras y números",
    cjkHeading: "Decoraciones chinas",
    platforms: "Por plataforma",
    guides: "Guías",
    popular: "Populares",
    menu: "Abrir menú",
    language: "Cambiar idioma",
    allStyles: "Todos los estilos",
    allPlatforms: "Todas las plataformas",
  },
  ticker: "Copia y pega · Sin archivos de fuente · Tu texto nunca sale de tu dispositivo",
  skip: "Saltar al contenido",
  footerTagline: "El texto fancy se convierte en tu navegador. Lo que escribes nunca sale de tu dispositivo.",
  copyright: "Todos los derechos reservados.",
  footerCols: {
    styles: "Estilos",
    platforms: "Plataformas",
    guides: "Guías",
    about: "Acerca de",
    allStyles: "Ver todos los estilos →",
    allPlatforms: "Ver todas las plataformas →",
    allGuides: "Todas las guías →",
  },
  tool: {
    inputLabel: "Tu texto",
    inputPlaceholder: "Escribe un apodo, frase o palabra…",
    charCount: "/120 caracteres",
    reset: "Restaurar ejemplo",
    tabs: { styles: "Estilos", favorites: "Favoritos", recent: "Recientes" },
    copy: "Copiar",
    copied: "Copiado ✓",
    all: "Todos",
    favAria: "Guardar en favoritos",
    unfavAria: "Quitar de favoritos",
    cjkHeading: "Decoraciones chinas",
    cjkSub: "Los marcos funcionan con cualquier carácter",
    cjkBanner:
      "Chino detectado: los glifos con estilo solo cubren letras latinas, los caracteres chinos se quedan igual. Para decorarlos usa el",
    cjkBannerLink: "decorador de apodos",
    favoritesEmpty:
      "Aún no hay favoritos. Toca la ☆ de una tarjeta para guardarla — los datos se quedan en este dispositivo.",
    recentEmpty: "Lo que copies aparece aquí para que lo encuentres de nuevo.",
    showAll: "Ver los {n} estilos →",
    clear: "Vaciar",
    removeAria: "Eliminar esta entrada",
    searchPlaceholder: "Buscar estilos…",
    infoAria: "Detalles del estilo",
    details: {
      title: "Detalles del estilo",
      coverage: "Cobertura",
      block: "Bloque Unicode",
      chars: "Caracteres al pegar",
      charsHint:
        "Tachado/zalgo añaden marcas invisibles — los contadores estrictos pueden duplicarse. Los estilos normales cambian uno a uno.",
      screenReader:
        "Los lectores de pantalla pueden deletrear las letras con estilo. Evita el texto esencial.",
      hashtag: "Los hashtags y @usuarios solo coinciden con caracteres normales.",
      close: "Cerrar",
    },
    cleaner: {
      heading: "Limpiador zalgo",
      intro: "Pega aquí el texto dañado y elimina los símbolos superpuestos de un toque. Todo corre en tu navegador.",
      inputLabel: "Pega el texto dañado",
      inputPlaceholder: "Pega el texto dañado para limpiar…",
      idle: "Esperando texto",
      removedPrefix: "Eliminados",
      removedSuffix: "símbolos superpuestos",
      clear: "Vaciar",
      copyResult: "Copiar resultado",
      copied: "Copiado ✓",
    },
    emojiDecor: "Con emoji",
    edit: "Editar",
  },
  wrapperLabels: {
    hearts: "Corazones",
    sparkles: "Destellos",
    softBrackets: "Paréntesis suaves",
    skull: "Calaveras",
    blades: "Espadas",
    vaporwave: "Vaporwave",
    haze: "Bruma",
    retroSweet: "Dulce retro",
    flowers: "Flores",
    bows: "Moños",
    gamerFrame: "Marcos gamer",
    christmasTree: "Árboles de Navidad",
    snowflake: "Copos de nieve",
    sparkleBorder: "Bordes de destellos",
  },
  sections: {
    steps: "Cómo usarlo",
    toc: 'En esta página',
    faq: "Preguntas frecuentes",
    relatedTools: "Herramientas relacionadas",
    relatedGuides: "Guías relacionadas",
    swapStyles: "Prueba otro estilo",
    tryIt: "Pruébalo",
    combos: "Combinaciones decorativas",
    combosIntro: (sample: string) =>
      `Usando «${sample}» como ejemplo: el estilo principal envuelto en cada par decorativo. Copia y cambia el texto por el tuyo.`,
    structure: "Estructura",
  },
  hub: {
    styles: {
      title: "Todos los estilos de letra",
      h1: "Todos los estilos",
      description: "Explora todos los generadores: cursiva, gótica, mono, negrita, pequeña y glitch, agrupados por estilo. Copia y pega gratis.",
      intro: `Todos los generadores de FancyFont agrupados por estilo. Abre uno, escribe y copia: cada página incluye los ${textStyles.length} estilos completos.`,
      guideHeading: "¿Qué estilo encaja con tu objetivo?",
      guideIntro: "Elección rápida: piensa dónde vas a publicar y elige el estilo que sobrevive ahí. Los detalles están en cada página.",
      guideColumns: ["Dónde publicas", "Empieza con", "Por qué"],
      guideRows: [
        ["Bio de Instagram o TikTok", "Letras cursivas", "Se leen elegantes en tamaño pequeño y mantienen las letras contables dentro del límite."],
        ["Nombre de juego (Free Fire, Roblox)", "Letras góticas", "Los estilos oscuros destacan en el lobby — revisa antes las reglas de cambio de nombre."],
        ["Nombre en apps de chat", "Letras en negrita", "El Unicode en negrita sobrevive al formato de WhatsApp y Discord sin perderse."],
        ["Usuario discreto y minimalista", "Letras pequeñas", "Small caps y superíndices se leen sutiles — mira los caracteres faltantes en la página de texto pequeño."],
        ["Perfil estético y tierno", "Letras bonitas / cute", "Letras redondeadas y decoradas; combinan bien con símbolos de corazones y destellos."],
      ],
      bodyHeading: "Cómo elegir un estilo que sobreviva donde lo pegues",
      body: [
        "Piensa primero en el destino. Las familias grandes — negrita, cursiva, small caps, ancho completo — se dibujan casi en todas partes, porque los dispositivos actuales traen sus glifos. Las familias raras dependen de puntos de código poco comunes: lucen en una bio vista en un móvil reciente, pero son las primeras en volverse cuadros en juegos, equipos viejos y algunas apps de chat.",
        "Un estilo por bloque se lee mejor que tres estilos en la misma línea. El patrón que funciona: estiliza el titular, deja el texto de abajo normal y deja la decoración a un divisor o a un par de símbolos de la biblioteca — los símbolos hechos de puntuación viajan mejor que las letras estilizadas.",
        "Regla práctica: bios y captions admiten cualquier estilo — pega, mira la vista previa y baja a una familia más simple si aparecen cuadros. Los nombres de usuario son más estrictos: negrita y small caps son los que más se aceptan; prueba la cadena exacta antes de guardarla. En documentos y archivos de diseño usa el selector de fuentes de la propia app — ahí las letras estilizadas no sustituyen a una fuente real.",
      ],
    },
    platforms: {
      title: "Letras para cada plataforma",
      h1: "Letras por plataforma",
      description: "Letras fancy para Instagram, TikTok, Discord, Free Fire y más: límites de caracteres y compatibilidad de cada plataforma.",
      intro: "Cada página se ajusta a su app: límites de nombre, renderizado seguro y combinaciones listas. Elige dónde vas a publicar.",
      limitsColumns: ["Plataforma", "Campo", "Límite aproximado"],
      renameHeading: "¿Cuánto cuesta equivocarse?",
      renameIntro: "Antes de comprometer un nombre fancy, sabe qué cuesta cambiarlo después. Comparación breve — los pasos exactos están en cada página.",
      renameColumns: ["Plataforma", "Cambiar el nombre", "Conclusión"],
      renameRows: [
        ["Discord", "Gratis, cuando quieras", "El mejor sitio para experimentar — prueba aquí los estilos arriesgados."],
        ["Instagram", "Gratis, con límite de frecuencia", "Seguro para estilizar, pero no vayas cambiando de un lado a otro."],
        ["Free Fire", "Gratis, con cooldown", "Prueba la cadena exacta en otro sitio antes de cambiarla aquí."],
        ["Roblox", "Gratis, ritmo moderado", "Bien para el nombre visible; el username es lo caro."],
        ["PUBG / Call of Duty", "Cuesta WC / COD Points", "Trata los cambios como compras: valida antes en Discord."],
      ],
      limitsHeading: "Límites de caracteres de un vistazo",
      limitsIntro: "Límites aproximados recopilados de cada página de plataforma. Son valores publicados, no probados aquí — la página de cada plataforma tiene los detalles.",
      bodyHeading: "Por qué el mismo texto se comporta distinto en cada plataforma",
      body: [
        "Cada app separa sus campos en dos tipos. Los campos de visualización — bio, nombre visible, firma, captions — aceptan Unicode estilizado y suelen contar cada letra como un carácter. Los campos de búsqueda — @usuario, ID, hashtags — solo aceptan letras normales: tienen que coincidir exactamente cuando alguien te busca o te menciona. Estilizar un @usuario no queda raro solamente: rompe la búsqueda.",
        "Las reglas de conteo cambian más de lo que parece: la mayoría de las redes cuentan cada letra estilizada como un carácter, y los juegos suelen limitar el nombre de cuenta a letras normales mientras el nombre visible admite estilos. La tabla de cambios de arriba muestra cuánto cuesta pegar mal en cada una.",
        "El flujo que evita sorpresas: elige la plataforma abajo, genera tu estilo, pégalo en el campo de visualización y comprueba la vista previa allí. Si salen cuadros, vuelve y baja a una familia más simple — cada página de plataforma detalla qué campo acepta qué, así solo pruebas una vez.",
      ],
    },
    styleGroups: {
      script: "Cursiva y script", gothic: "Gótica y oscura", cute: "Mono y estética",
      bold: "Negrita y cool", small: "Pequeñas y raras",
    },
    platformGroups: {
      social: "Redes sociales", games: "Juegos", chat: "Apps de chat",
    },
  },
  breadcrumb: { home: "Inicio", guides: "Guías" },
  platform: {
    limits: (p) => `Reglas y límites de ${p}`,
    compat: "Dónde funciona y dónde no",
    examples: "Apodos listos para copiar",
    examplesIntro: "Córialos tal cual o úsalos como plantilla para el tuyo.",
    faq: (p) => `${p}: preguntas frecuentes`,
  },
  guideIndex: {
    h1: "Guías",
    intro:
      "Principios, solución de cuadros □, reglas de plataformas y combinaciones de estilo — el resultado es texto Unicode normal, verificado.",
    cardLabel: "Guía",
  },
  home: {
    badge: "Gratis · Sin registro · Nada se sube",
    h1: "Generador de Letras Bonitas",
    defHeading: '¿Qué es el texto fancy?',
    defParagraphs: [
      'El texto fancy es texto ordinario cuyas letras fueron cambiadas una a una por caracteres Unicode con estilo. El estilo es parte de cada carácter, no un archivo de fuente, así que sobrevive a cualquier copiado y pegado en nombres, bios y mensajes.',
      'Sin magia ni subidas: un generador como este cambia cada letra por el carácter estilizado de la misma posición de código. El límite también: solo letras y dígitos tienen forma estilizada, y los campos de búsqueda como los @usuarios los rechazan.',
    ],
    h1Sub: `${textStyles.length} estilos para letras y números, ${cjkStyles.length} marcos para apodos — copia y pega donde quieras`,
    intro:
      "Escribe un apodo, frase o palabra y todos los estilos se generan al instante. Toca una tarjeta para copiar y pégalo en Instagram, TikTok, Discord, WhatsApp o en tu ID de juego — el resultado es texto Unicode, sin archivos de fuente, y se ve igual pase lo que pase con las fuentes de la app.",
    statStyles: "estilos para letras y números",
    statCjk: "marcos de decoración",
    statLocal: "datos subidos — todo se procesa en local",
    stylesHeading: "Páginas de estilos",
    stylesIntro:
      "Una página por estilo: generador filtrado, pasos de uso, notas de compatibilidad y FAQ.",
    platformsHeading: "Páginas por plataforma",
    platformsIntro:
      "Límites de caracteres, qué funciona y dónde, y apodos listos para copiar en tu plataforma.",
    platformCard: "letras fancy para",
    guidesHeading: "Guías",
    guidesIntro: "Principios, límites y compatibilidad",
    guidesAll: "Todas las guías →",
    gameTextHeading: "Texto para juegos y roleplay",
    gameTextIntro:
      "Estilos cortos para nombres dentro del juego, carteles y roleplay. El usuario de la cuenta se queda en letras normales: guarda solo lo que el juego acepte.",
    faqHeading: "Preguntas frecuentes",
    faq: [
      {
        q: "¿Hay que instalar estas «fuentes»?",
        a: "No. Los resultados son caracteres Unicode especiales: el estilo viaja con el texto al copiar y pegar, y nadie necesita instalar nada.",
      },
      {
        q: "¿Funciona con escritura no latina?",
        a: "Unicode no tiene glifos con estilo para chino, japonés o árabe, así que esos caracteres se quedan igual. Los marcos decorativos sí funcionan con cualquier carácter.",
      },
      {
        q: "¿Mi texto se sube a algún sitio?",
        a: "No. La conversión ocurre por completo en tu navegador, sin servidor: lo que escribes nunca sale de tu dispositivo.",
      },
      {
        q: "¿Dónde puedo pegar texto fancy?",
        a: "Los espacios de visualización suelen aceptarlo: nombres visibles, bios, firmas. Los de búsqueda no: @usuarios, IDs y hashtags solo aceptan caracteres normales. Cada página de plataforma detalla los casos.",
      },
      {
        q: "¿Por qué se ven cuadros (□) en otros dispositivos?",
        a: "Un cuadro significa que las fuentes del otro dispositivo no tienen ese glifo. Cambiar de estilo suele bastar; las letras fullwidth y los símbolos comunes son lo más seguro. Cada tarjeta marca sus riesgos con ⚠.",
      },
    ],
    startHeading: "Empieza por aquí",
    startLinks: [
      { title: "Letras coquette", description: "Lazo y script para copiar. No cambia el usuario de la cuenta.", href: "/es/coquette-font-generator/" },
      { title: "Conversor a cursiva", description: "El clásico estilo script para palabras.", href: "/es/cursive-fonts/" },
      { title: "Por qué salen cuadros", description: "Compatibilidad explicada sin lío.", href: "/es/guia/why-boxes-appear/" },
      { title: "Límites de longitud", description: "Cuántos caracteres caben en un nombre.", href: "/es/guia/name-length-limits/" },
      { title: "Generador de objetos aleatorios — objetos, palabras y nombres", description: "Otra herramienta gratuita del mismo creador: fotos, palabras, letras y nombres al azar para dibujar, jugar en clase y romper el hielo.", href: "https://randomobject.app/" },
    ],
  },
  notFound: {
    badge: "404",
    h1: "Esta página se copió y se fue",
    body: "La dirección puede estar mal escrita o la página se movió. Vuelve al inicio: ahí están todos los generadores y guías.",
    back: "Al inicio",
    secondary: "Decorador de apodos",
  },
  compatNote:
    "Los caracteres con estilo se ven bien en la mayoría de dispositivos modernos; en equipos viejos o con símbolos exóticos pueden verse cuadros (□). Las tarjetas marcan los riesgos con ⚠ — haz una prueba en la plataforma antes de decidirte.",
  datePublished: "Publicado",
  dateUpdated: "Actualizado",
};

const PT: UiStrings = {
  nav: {
    styles: "Estilos de letra",
    stylesHeading: "Letras e números",
    cjkHeading: "Decorações chinesas",
    platforms: "Por plataforma",
    guides: "Guias",
    popular: "Populares",
    menu: "Abrir menu",
    language: "Mudar idioma",
    allStyles: "Todos os estilos",
    allPlatforms: "Todas as plataformas",
  },
  ticker: "Copie e cole · Sem arquivos de fonte · Seu texto nunca sai do dispositivo",
  skip: "Pular para o conteúdo",
  footerTagline: "O texto estilizado é convertido no seu navegador. O que você digita nunca sai do dispositivo.",
  copyright: "Todos os direitos reservados.",
  footerCols: {
    styles: "Estilos",
    platforms: "Plataformas",
    guides: "Guias",
    about: "Sobre",
    allStyles: "Ver todos os estilos →",
    allPlatforms: "Ver todas as plataformas →",
    allGuides: "Todos os guias →",
  },
  tool: {
    inputLabel: "Seu texto",
    inputPlaceholder: "Digite um apelido, frase ou palavra…",
    charCount: "/120 caracteres",
    reset: "Restaurar exemplo",
    tabs: { styles: "Estilos", favorites: "Favoritos", recent: "Recentes" },
    copy: "Copiar",
    copied: "Copiado ✓",
    all: "Todos",
    favAria: "Favoritar",
    unfavAria: "Remover dos favoritos",
    cjkHeading: "Decorações chinesas",
    cjkSub: "As molduras funcionam com qualquer caractere",
    cjkBanner:
      "Chinês detectado: os glifos estilizados cobrem apenas letras latinas — caracteres chineses ficam como estão. Para decorá-los use o",
    cjkBannerLink: "decorador de apelidos",
    favoritesEmpty:
      "Nenhum favorito ainda. Toque na ☆ de um cartão para salvar — os dados ficam só neste dispositivo.",
    recentEmpty: "O que você copiar aparece aqui para achar de novo.",
    showAll: "Ver todos os {n} estilos →",
    clear: "Limpar",
    removeAria: "Remover este item",
    searchPlaceholder: "Buscar estilos…",
    infoAria: "Detalhes do estilo",
    details: {
      title: "Detalhes do estilo",
      coverage: "Cobertura",
      block: "Bloco Unicode",
      chars: "Caracteres ao colar",
      charsHint:
        "Riscado/zalgo adicionam marcas invisíveis — contadores estritos podem dobrar. Estilos normais trocam um por um.",
      screenReader:
        "Leitores de tela podem soletrar letras estilizadas pelos nomes completos. Evite em texto essencial.",
      hashtag: "Hashtags e @usuários só coincidem com caracteres normais.",
      close: "Fechar",
    },
    cleaner: {
      heading: "Limpador zalgo",
      intro: "Cole o texto danificado aqui e remova os símbolos sobrepostos num toque. Tudo roda no seu navegador.",
      inputLabel: "Cole o texto danificado",
      inputPlaceholder: "Cole o texto danificado para limpar…",
      idle: "Aguardando texto",
      removedPrefix: "Removidos",
      removedSuffix: "símbolos sobrepostos",
      clear: "Limpar",
      copyResult: "Copiar resultado",
      copied: "Copiado ✓",
    },
    emojiDecor: "Com emoji",
    edit: "Editar",
  },
  wrapperLabels: {
    hearts: "Corações",
    sparkles: "Brilhos",
    softBrackets: "Parênteses macios",
    skull: "Caveiras",
    blades: "Espadas",
    vaporwave: "Vaporwave",
    haze: "Névoa",
    retroSweet: "Doce retrô",
    flowers: "Flores",
    bows: "Laços",
    gamerFrame: "Molduras gamer",
    christmasTree: "Árvores de Natal",
    snowflake: "Flocos de neve",
    sparkleBorder: "Bordas de brilho",
  },
  sections: {
    steps: "Como usar",
    toc: 'Nesta página',
    faq: "Perguntas frequentes",
    relatedTools: "Ferramentas relacionadas",
    relatedGuides: "Guias relacionadas",
    swapStyles: "Teste outro estilo",
    tryIt: "Experimente",
    combos: "Combinações decorativas",
    combosIntro: (sample: string) =>
      `Usando “${sample}” como exemplo: o estilo principal envolto em cada par decorativo. Copie e troque pelo seu texto.`,
    structure: "Estrutura",
  },
  hub: {
    styles: {
      title: "Todos os estilos de letra",
      h1: "Todos os estilos",
      description: "Explore todos os geradores: cursiva, gótica, fofa, negrito, pequena e glitch, agrupados por estilo. Copie e cole de graça.",
      intro: `Todos os geradores do FancyFont agrupados por estilo. Abra um, digite e copie: cada página inclui os ${textStyles.length} estilos completos.`,
      guideHeading: "Qual estilo combina com seu objetivo?",
      guideIntro: "Escolha rápida: pense onde você vai postar e escolha o estilo que sobrevive lá. Os detalhes ficam em cada página.",
      guideColumns: ["Onde você posta", "Comece com", "Por quê"],
      guideRows: [
        ["Bio do Instagram ou TikTok", "Fontes cursivas", "Ficam elegantes em tamanho pequeno e mantêm as letras contáveis dentro do limite."],
        ["Nome de jogo (Free Fire, Roblox)", "Fontes góticas", "Estilos dark se destacam no lobby — confira antes as regras de troca de nome."],
        ["Nome em apps de chat", "Fontes em negrito", "Unicode em negrito sobrevive à formatação do WhatsApp e Discord sem sumir."],
        ["Nome discreto e minimalista", "Fontes pequenas", "Small caps e sobrescritos parecem sutis — veja os caracteres faltantes na página de letras pequenas."],
        ["Perfil fofo / aesthetic", "Fontes fofas", "Letras arredondadas e decoradas; combinam com símbolos de corações e brilhos."],
      ],
      bodyHeading: "Como escolher um estilo que sobrevive onde você colar",
      body: [
        "Pense primeiro no destino. As famílias grandes — negrito, itálico, small caps, largura total — aparecem em quase todo lugar, porque os aparelhos atuais trazem esses glifos. As famílias raras dependem de pontos de código incomuns: brilham numa bio vista num celular novo, mas são as primeiras a virar quadradinhos em jogos, aparelhos antigos e alguns apps de chat.",
        "Um estilo por bloco fica melhor que três estilos na mesma linha. O padrão que funciona: estilize o título, deixe o texto abaixo normal e deixe a decoração para um divisor ou dois símbolos da biblioteca — símbolos feitos de pontuação viajam melhor que letras estilizadas.",
        "Regra prática: bios e legendas aceitam qualquer estilo — cole, veja a prévia e desça para uma família mais simples se aparecerem quadradinhos. Nomes de usuário são mais rígidos: negrito e small caps são os mais aceitos; teste a string exata antes de salvar. Em documentos e arquivos de design use o seletor de fontes do próprio app — ali, letras estilizadas não substituem uma fonte de verdade.",
      ],
    },
    platforms: {
      title: "Fontes para cada plataforma",
      h1: "Fontes por plataforma",
      description: "Letras estilizadas para Instagram, TikTok, Discord, Free Fire e mais: limites de caracteres e compatibilidade.",
      intro: "Cada página é feita para o app: limites de nome, renderização segura e combinações prontas. Escolha onde você vai postar.",
      limitsColumns: ["Plataforma", "Campo", "Limite aproximado"],
      renameHeading: "Quanto custa errar?",
      renameIntro: "Antes de escolher um nome estilizado, saiba o que custa trocar depois. Comparação curta — os passos exatos ficam em cada página.",
      renameColumns: ["Plataforma", "Trocar o nome", "Conclusão"],
      renameRows: [
        ["Discord", "Grátis, quando quiser", "O melhor lugar para testar — experimente aqui os estilos arriscados."],
        ["Instagram", "Grátis, com limite de frequência", "Seguro para estilizar, mas evite ficar trocando de volta."],
        ["Free Fire", "Grátis, com cooldown", "Teste a string exata em outro lugar antes de trocar aqui."],
        ["Roblox", "Grátis, ritmo moderado", "Vale para o nome visível; o username é a parte cara."],
        ["PUBG / Call of Duty", "Custa WC / COD Points", "Trate trocas como compras: valide antes no Discord."],
      ],
      limitsHeading: "Limites de caracteres de relance",
      limitsIntro: "Limites aproximados coletados de cada página de plataforma. São valores publicados, não testados aqui — a página de cada plataforma tem os detalhes.",
      bodyHeading: "Por que o mesmo texto se comporta diferente em cada plataforma",
      body: [
        "Todo app divide os campos em dois tipos. Campos de exibição — bio, nome visível, assinatura, legendas — aceitam Unicode estilizado e costumam contar cada letra como um caractere. Campos de busca — @usuário, ID, hashtags — só aceitam letras normais: precisam bater exatamente quando alguém busca ou menciona você. Estilizar um @usuário não fica só estranho — quebra a busca.",
        "As regras de contagem mudam mais do que parecem: a maioria das redes conta cada letra estilizada como um caractere, e os jogos costumam reservar letras normais para o nome da conta, aceitando estilos só no nome visível. A tabela de trocas acima mostra quanto custa colar errado em cada uma.",
        "O fluxo sem surpresas: escolha a plataforma abaixo, gere seu estilo, cole no campo de exibição e confira a prévia lá. Se aparecerem quadradinhos, volte e desça para uma família mais simples — cada página de plataforma diz qual campo aceita o quê, então você testa uma vez só.",
      ],
    },
    styleGroups: {
      script: "Cursiva e script", gothic: "Gótica e sombria", cute: "Fofa e estética",
      bold: "Negrito e legal", small: "Pequenas e estranhas",
    },
    platformGroups: {
      social: "Redes sociais", games: "Jogos", chat: "Apps de chat",
    },
  },
  breadcrumb: { home: "Início", guides: "Guias" },
  platform: {
    limits: (p) => `Limites e regras do ${p}`,
    compat: "Onde funciona — e onde não",
    examples: "Apelidos prontos para copiar",
    examplesIntro: "Copie como estão ou use como modelo para o seu.",
    faq: (p) => `${p}: perguntas frequentes`,
  },
  guideIndex: {
    h1: "Guias",
    intro:
      "Princípios, solução dos quadradinhos □, regras das plataformas e combinações de estilo — o resultado é texto Unicode comum, verificado.",
    cardLabel: "Guia",
  },
  home: {
    badge: "Grátis · Sem cadastro · Nada é enviado",
    h1: "Gerador de Letras Diferentes",
    defHeading: 'O que é texto fancy?',
    defParagraphs: [
      'Texto fancy é texto comum cujas letras foram trocadas uma a uma por caracteres Unicode estilizados. O estilo faz parte de cada caractere, não é um arquivo de fonte, por isso sobrevive a qualquer copiar e colar em nomes, bios e mensagens.',
      'Sem mágica e sem envio: um gerador como este substitui cada letra pelo caractere estilizado da mesma posição de código. O limite também: só letras e dígitos têm forma estilizada, e campos de busca como @usuários os rejeitam.',
    ],
    h1Sub: `${textStyles.length} estilos para letras e números, ${cjkStyles.length} molduras para apelidos — copie e cole onde quiser`,
    intro:
      "Digite um apelido, frase ou palavra e todos os estilos aparecem na hora. Toque em um cartão para copiar e cole no Instagram, TikTok, Discord, WhatsApp ou no seu ID de jogo — o resultado é texto Unicode, sem arquivo de fonte, e aparece igual independente das fontes do app.",
    statStyles: "estilos para letras e números",
    statCjk: "molduras de decoração",
    statLocal: "dados enviados — tudo roda no seu aparelho",
    stylesHeading: "Páginas de estilos",
    stylesIntro:
      "Uma página por estilo: gerador filtrado, passos de uso, notas de compatibilidade e FAQ.",
    platformsHeading: "Páginas por plataforma",
    platformsIntro:
      "Limites de caracteres, o que funciona onde e apelidos prontos para a sua plataforma.",
    platformCard: "letras fancy para",
    guidesHeading: "Guias",
    guidesIntro: "Princípios, limites e compatibilidade",
    guidesAll: "Todos os guias →",
    gameTextHeading: "Texto para jogos e roleplay",
    gameTextIntro:
      "Estilos curtos para nomes dentro do jogo, placas e roleplay. O usuário da conta continua em letras comuns — salve só o que o jogo aceitar.",
    faqHeading: "Perguntas frequentes",
    faq: [
      {
        q: "Preciso instalar essas “fontes”?",
        a: "Não. Os resultados são caracteres Unicode especiais: o estilo viaja junto com o texto ao copiar e colar, e ninguém precisa instalar nada.",
      },
      {
        q: "Funciona com escrita não latina?",
        a: "O Unicode não tem glifos estilizados para chinês, japonês ou árabe — esses caracteres ficam como estão. As molduras decorativas funcionam com qualquer caractere.",
      },
      {
        q: "Meu texto é enviado para algum servidor?",
        a: "Não. A conversão acontece inteiramente no seu navegador, sem servidor: o que você digita nunca sai do dispositivo.",
      },
      {
        q: "Onde posso colar texto estilizado?",
        a: "Campos de exibição geralmente aceitam: nome exibido, bio, assinatura. Campos de busca não: @usuário, ID e hashtag só aceitam caracteres comuns. Cada página de plataforma detalha os casos.",
      },
      {
        q: "Por que aparecem quadradinhos (□) em outros aparelhos?",
        a: "O quadradinho significa que as fontes do outro aparelho não têm aquele glifo. Trocar o estilo normalmente resolve; letras fullwidth e símbolos comuns são os mais seguros. Cada cartão marca os riscos com ⚠.",
      },
      {
        q: "Funciona no WhatsApp?",
        a: "Sim — e o Brasil é o maior mercado do WhatsApp, então as páginas foram pensadas para ele: nome do perfil (aprox. 25 caracteres), About e nomes de grupo aceitam os estilos. Para contatos de trabalho, deixe o nome em escrita comum e guarde o estilo para o About. A página do WhatsApp detalha os limites.",
      },
      {
        q: "E nos jogos — Free Fire, Roblox, Adopt Me?",
        a: "Depende do campo: o nickname do Free Fire aceita estilos (aprox. 6–12 caracteres, molduras ꧁꧂ inclusas), enquanto o ID da conta e o @usuário do Roblox ficam sempre em caracteres comuns. Cada página de jogo lista o que passa no filtro e o que ele recusa.",
      },
      {
        q: "Serve para Berry Avenue e roleplay?",
        a: "Sim — nomes curtos com molduras leves são o padrão do roleplay em jogos de vida. A página de Berry Avenue mostra combinações prontas, e as molduras de decoração funcionam com qualquer caractere, sem trocar as letras.",
      },
    ],
    startHeading: "Comece por aqui",
    startLinks: [
      { title: "Letras coquette", description: "Laço e script para copiar. Não muda o usuário da conta.", href: "/pt-br/coquette-font-generator/" },
      { title: "Conversor cursivo", description: "O clássico estilo script para palavras.", href: "/pt-br/cursive-fonts/" },
      { title: "Por que aparecem quadradinhos", description: "Compatibilidade explicada sem enrolação.", href: "/pt-br/guia/why-boxes-appear/" },
      { title: "Limites de caracteres", description: "Quantos caracteres cabem em um nome.", href: "/pt-br/guia/name-length-limits/" },
      { title: "Gerador de objetos aleatórios — objetos, palavras e nomes", description: "Mais uma ferramenta gratuita do mesmo criador: fotos, palavras, letras e nomes para desenhar, jogar em sala e quebrar o gelo.", href: "https://randomobject.app/" },
    ],
  },
  notFound: {
    badge: "404",
    h1: "Esta página foi copiada e sumiu",
    body: "O endereço pode estar errado ou a página mudou de lugar. Volte ao início — todos os geradores e guias estão lá.",
    back: "Voltar ao início",
    secondary: "Decorador de apelidos",
  },
  compatNote:
    "Os caracteres estilizados aparecem bem na maioria dos aparelhos modernos; aparelhos antigos ou símbolos exóticos podem virar quadradinhos (□). Os cartões marcam riscos com ⚠ — faça um teste na plataforma antes de decidir.",
  datePublished: "Publicado em",
  dateUpdated: "Atualizado em",
};

const DE: UiStrings = {
  nav: {
    styles: "Schriftstile",
    stylesHeading: "Buchstaben- & Zahlenstile",
    cjkHeading: "Chinesische Dekorationen",
    platforms: "Nach Plattform",
    guides: "Guides",
    popular: "Beliebt",
    menu: "Menü öffnen",
    language: "Sprache wechseln",
    allStyles: "Alle Stile",
    allPlatforms: "Alle Plattformen",
  },
  ticker: "Kopieren & einfügen · Keine Font-Dateien · Dein Text verlässt dein Gerät nie",
  skip: "Zum Inhalt springen",
  footerTagline: "Fancy-Text wird direkt in deinem Browser umgewandelt. Was du eingibst, verlässt dein Gerät nie.",
  copyright: "Alle Rechte vorbehalten.",
  footerCols: {
    styles: "Schriftstile",
    platforms: "Plattformen",
    guides: "Guides",
    about: "Über uns",
    allStyles: "Alle Stile ansehen →",
    allPlatforms: "Alle Plattformen ansehen →",
    allGuides: "Alle Guides →",
  },
  tool: {
    inputLabel: "Dein Text",
    inputPlaceholder: "Nickname, Satz oder Wort eingeben…",
    charCount: "/120 Zeichen",
    reset: "Beispiel zurücksetzen",
    tabs: { styles: "Stile", favorites: "Favoriten", recent: "Zuletzt" },
    copy: "Kopieren",
    copied: "Kopiert ✓",
    all: "Alle",
    favAria: "Zu Favoriten hinzufügen",
    unfavAria: "Aus Favoriten entfernen",
    cjkHeading: "Chinesische Dekorationen",
    cjkSub: "Die Rahmen funktionieren mit beliebigen Zeichen, auch mit Han",
    cjkBanner:
      "Chinesisch erkannt: Die gestylten Glyphen decken nur lateinische Buchstaben ab, Han-Zeichen bleiben unverändert. Um chinesischen Text zu verschönern, nutze den",
    cjkBannerLink: "Nickname-Dekorator",
    favoritesEmpty:
      "Noch keine Favoriten. Tippe auf einer Stilkarte auf ☆, um sie zu speichern — die Daten bleiben nur auf diesem Gerät.",
    recentEmpty: "Kopierte Ergebnisse erscheinen hier, damit du sie wiederfindest.",
    showAll: "Alle {n} Stile anzeigen →",
    clear: "Leeren",
    removeAria: "Diesen Eintrag entfernen",
    searchPlaceholder: "Stile suchen…",
    infoAria: "Stildetails",
    details: {
      title: "Stildetails",
      coverage: "Abdeckung",
      block: "Unicode-Block",
      chars: "Zeichen nach dem Einfügen",
      charsHint:
        "Durchgestrichen/Zalgo stapeln unsichtbare Kombinationszeichen — strenge Zähler können doppelt zählen. Normale Stile bleiben eins zu eins.",
      screenReader:
        "Screenreader buchstabieren gestylte Buchstaben eventuell mit ihren vollen Unicode-Namen. Für wichtigen Text nicht verwenden.",
      hashtag: "Hashtags und @Handles matchen nur einfache Zeichen — halte Suchbegriffe schlicht.",
      close: "Schließen",
    },
    cleaner: {
      heading: "Zalgo-Reiniger",
      intro: "Füge hier kaputten Text ein und entferne die gestapelten Zeichen mit einem Tipp. Alles läuft in deinem Browser.",
      inputLabel: "Kaputten Text einfügen",
      inputPlaceholder: "Den kaputten Text zum Bereinigen einfügen…",
      idle: "Warte auf Eingabe",
      removedPrefix: "Entfernt:",
      removedSuffix: "gestapelte Zeichen",
      clear: "Leeren",
      copyResult: "Ergebnis kopieren",
      copied: "Kopiert ✓",
    },
    emojiDecor: "Mit Emoji",
    edit: "Bearbeiten",
  },
  wrapperLabels: {
    hearts: "Herzen",
    sparkles: "Funkeln",
    softBrackets: "Weiche Klammern",
    skull: "Totenköpfe",
    blades: "Klingen",
    vaporwave: "Vaporwave",
    haze: "Dunst",
    retroSweet: "Retro Sweet",
    flowers: "Blumen",
    bows: "Schleifen",
    gamerFrame: "Gamer-Rahmen",
    christmasTree: "Weihnachtsbäume",
    snowflake: "Schneeflocken",
    sparkleBorder: "Funkelränder",
  },
  sections: {
    steps: "So funktioniert’s",
    toc: 'Auf dieser Seite',
    faq: "FAQ",
    relatedTools: "Weitere Tools",
    relatedGuides: "Weitere Guides",
    swapStyles: "Anderen Stil ausprobieren",
    tryIt: "Probiere es selbst",
    combos: "Deko-Kombinationen",
    combosIntro: (sample: string) =>
      `Mit „${sample}“ als Beispiel: der Hauptstil, umhüllt von jedem Deko-Paar. Kopiere und ersetze ihn durch deinen eigenen Text.`,
    structure: "Aufbau",
  },
  hub: {
    styles: {
      title: "Alle Schriftstile & Generatoren",
      h1: "Alle Schriftstile",
      description: "Stöbere durch alle Fancy-Schriftstile — Schreibschrift, Gothic, Cute, Bold, Small und Glitch — gruppiert nach Look. Kostenlos kopieren und einfügen.",
      intro: `Alle Generatoren auf FancyFont, gruppiert nach Look. Einen öffnen, tippen, kopieren — jede Seite enthält den kompletten Katalog mit ${textStyles.length} Stilen und ehrlichen Hinweisen, wo jeder Look funktioniert.`,
      guideHeading: "Welcher Stil passt zu deinem Ziel?",
      guideIntro: "Schnelle Auswahl: Überlege, wo du postest, und nimm den Stil, der dort überlebt. Details stehen auf jeder Generator-Seite.",
      guideColumns: ["Wo du postest", "Beginne mit", "Warum"],
      guideRows: [
        ["Instagram- oder TikTok-Bio", "Schreibschrift-Fonts", "Wirkt elegant in kleiner Größe und bleibt innerhalb der Bio-Limits zählbar."],
        ["Gaming-Name (Fortnite, Roblox)", "Gothic-Fonts", "Dunkle Looks fallen in der Lobby auf — prüfe zuerst die Umbenennungsregeln des Spiels."],
        ["Anzeigename in Chat-Apps", "Bold-Fonts", "Fettes Unicode überlebt Discord- und WhatsApp-Formatierung ohne Verlust."],
        ["Ruhiger, minimaler Name", "Small-Fonts", "Small Caps und Hochzeichen wirken dezent — fehlende Glyphen stehen auf der Tiny-Text-Seite."],
        ["Niedriges, ästhetisches Profil", "Cute-Fonts", "Runde, verzierte Buchstaben; passt gut zu Herz- und Glitzer-Symbolen."],
      ],
      bodyHeading: "So wählst du einen Stil, der beim Einfügen überlebt",
      body: [
        "Bedenke zuerst das Ziel. Die großen Familien — Bold, Italic, Small Caps, Fullwidth — laufen fast überall, weil aktuelle Geräte diese Glyphen mitbringen. Die selteneren Familien hängen an ungewöhnlichen Codepunkten: In einer Bio auf einem aktuellen Handy wirken sie stark, in Games, auf älteren Geräten und in manchen Chat-Apps sind sie die ersten, die zu Kästchen werden.",
        "Ein Stil pro Block liest sich besser als drei Stile in einer Zeile. Das Muster, das funktioniert: Die Titelzeile stylen, den Text darunter normal lassen und die Dekoration einem Trenner oder ein paar Symbolen aus der Symbolbibliothek überlassen — Symbole aus Satzzeichen überleben öfter als gestylte Buchstaben.",
        "Faustregel: Bios und Captions vertragen jeden Stil — einfügen, Vorschau prüfen, bei Kästchen eine schlichtere Familie nehmen. Nutzernamen sind strenger: Bold und Small Caps werden am ehesten akzeptiert; teste den exakten String, bevor du speicherst. In Dokumenten und Design-Dateien nimm den eigenen Font-Picker der App — dort ersetzen gestylte Buchstaben keine echte Schrift.",
      ],
    },
    platforms: {
      title: "Fancy Fonts für jede Plattform",
      h1: "Fonts nach Plattform",
      description: "Fancy Fonts und Nicknames für Instagram, TikTok, Discord, Roblox und mehr — Zeichenlimits und Kompatibilität für jede Plattform.",
      intro: "Jede Plattform-Seite ist auf ihre App zugeschnitten: Namens-Limits, was sicher gerendert wird und fertige Kombinationen. Wähle, wo du postest.",
      limitsColumns: ["Plattform", "Feld", "Ungefähres Limit"],
      renameHeading: "Wie teuer ist ein Fehler?",
      renameIntro: "Bevor du einen Namen festlegst, weiß, was eine spätere Änderung kostet. Kurzvergleich — die genauen Schritte stehen auf jeder Plattform-Seite.",
      renameColumns: ["Plattform", "Namen ändern", "Fazit"],
      renameRows: [
        ["Discord", "Kostenlos, jederzeit", "Der beste Spielplatz — probiere riskante Stile zuerst hier."],
        ["Instagram", "Kostenlos, mit Frequenzlimit", "Unbedenklich zum Stylen, aber nicht ständig hin und her wechseln."],
        ["Roblox", "Kostenlos, moderates Tempo", "Okay für den Anzeigenamen; der Username selbst ist der teure Teil."],
        ["Fortnite", "An Epic-Konto gebunden", "Einmal sorgfältig wählen — Epic-Änderungen sind am langsamsten rückgängig."],
        ["Call of Duty / Warzone", "Kostet COD Points", "Umbenennungen wie Einkäufe behandeln: String vorher in Discord testen."],
      ],
      limitsHeading: "Zeichenlimits auf einen Blick",
      limitsIntro: "Ungefähre Feld-Limits aus den jeweiligen Plattform-Seiten. Es sind veröffentlichte Werte, hier nicht getestet — Details und Regeln stehen auf der Plattform-Seite.",
      bodyHeading: "Warum derselbe Text sich auf jeder Plattform anders verhält",
      body: [
        "Jede App trennt ihre Felder in zwei Arten. Anzeigefelder — Bio, Anzeigename, Signatur, Captions — nehmen gestyltes Unicode und zählen jeden gestylten Buchstaben meist als ein Zeichen. Suchfelder — @Handle, Nutzer-ID, Hashtags — nehmen nur normale Buchstaben: Sie müssen exakt passen, wenn dich jemand sucht oder erwähnt. Ein gestyltes @Handle sieht nicht nur seltsam aus — es bricht die Suche.",
        "Die Zählregeln unterscheiden sich mehr, als man denkt: Die meisten Netzwerke zählen jeden gestylten Buchstaben als ein Zeichen, und Games erlauben gestylte Zeichen meist nur im Anzeigenamen, während der Account-Name bei normalen Buchstaben bleibt. Die Umbenennungs-Tabelle oben zeigt, was ein falscher Paste auf jeder Plattform kostet.",
        "Der Ablauf ohne Überraschungen: Plattform unten wählen, Stil erzeugen, ins Anzeigefeld einfügen und die Vorschau dort prüfen. Bei Kästchen zurück und eine schlichtere Familie nehmen — jede Plattform-Seite sagt, welches Feld was akzeptiert, damit du nur einmal testest.",
      ],
    },
    styleGroups: {
      script: "Schreibschrift & Script", gothic: "Gothic & Dark", cute: "Cute & Ästhetisch",
      bold: "Bold & Cool", small: "Klein & Seltsam",
    },
    platformGroups: {
      social: "Soziale Plattformen", games: "Games", chat: "Chat-Apps",
    },
  },
  breadcrumb: { home: "Start", guides: "Guides" },
  platform: {
    limits: (p) => `${p}: Limits & Regeln`,
    compat: "Wo es funktioniert — und wo nicht",
    examples: "Fertige Nickname-Beispiele",
    examplesIntro: "Kopiere sie direkt oder nutze sie als Vorlage für deinen eigenen Namen.",
    faq: (p) => `${p} FAQ`,
  },
  guideIndex: {
    h1: "Guides",
    intro:
      "Grundprinzipien, Kästchen-Fehlerbehebung, Plattform-Regeln und Stil-Kombis — das Ergebnis ist einfacher Unicode-Text, belegbar.",
    cardLabel: "Guide",
  },
  home: {
    badge: "Kostenlos · Keine Anmeldung · Nichts wird hochgeladen",
    h1: "Zierfont Generator",
    defHeading: 'Was ist Fancy-Text?',
    defParagraphs: [
      'Fancy-Text ist gewöhnlicher Text, dessen Buchstaben eins-zu-eins gegen stilisierte Unicode-Zeichen getauscht wurden — 𝒍𝒊𝒌𝒆 𝒕𝒉𝒊𝒔 oder ʟɪᴋᴇ ᴛʜɪꜱ. Der Stil steckt im Zeichen selbst, nicht in einer Font-Datei, darum überlebt er jedes Kopieren und Einfügen in Namen, Bios und Nachrichten.',
      'Keine Magie und kein Upload: Ein Generator wie dieser ersetzt jeden Buchstaben durch das stilisierte Zeichen an derselben Codeposition. Das ist auch die Grenze — nur Buchstaben und Ziffern haben stilisierte Formen, und Nachschlage-Felder wie @Handles lehnen sie ab.',
    ],
    h1Sub: `${textStyles.length} Stile für Buchstaben & Zahlen, ${cjkStyles.length} Dekorationen für Nicknames — kopieren und überall einfügen`,
    intro:
      "Gib einen Nickname, einen Satz oder ein Wort ein und jeder Stil wird live gerendert. Tippe auf eine Karte zum Kopieren und füge es in Instagram, TikTok, Discord, WhatsApp oder deine Game-ID ein — das Ergebnis ist Unicode-Text, daher werden keine Font-Dateien benötigt und es wird angezeigt, egal welche Fonts die App mitbringt.",
    statStyles: "Buchstaben- & Zahlenstile",
    statCjk: "Nickname-Dekorationen",
    statLocal: "Daten hochgeladen — alles läuft lokal",
    stylesHeading: "Stil-Seiten",
    stylesIntro:
      "Eine Seite pro Look: gefilterter Generator, Schritt-für-Schritt-Anleitung, Kompatibilitätshinweise und FAQ.",
    platformsHeading: "Plattform-Seiten",
    platformsIntro:
      "Zeichenlimits, was wo funktioniert, und fertige Nickname-Beispiele für deine Plattform.",
    platformCard: "Fancy-Text für",
    guidesHeading: "Guides",
    guidesIntro: "Grundprinzipien, Limits & Kompatibilität",
    guidesAll: "Alle Guides →",
    gameTextHeading: "Text für Spiele und Roleplay",
    gameTextIntro:
      "Kurze Stile für Namen im Spiel, Schilder und Roleplay. Account-Nutzernamen bleiben einfache Buchstaben — speichere nur, was das Spiel selbst annimmt.",
    faqHeading: "FAQ",
    faq: [
      {
        q: "Muss ich diese „Fonts“ installieren?",
        a: "Nein. Die Ergebnisse sind spezielle Unicode-Zeichen — der Stil reist beim Kopieren und Einfügen mit dem Text mit, und weder du noch die Leserin oder der Leser muss etwas installieren.",
      },
      {
        q: "Kann ich nicht-lateinische Schriften stylen?",
        a: "Unicode hat keine gestylten Glyphen für Schriften wie Chinesisch, Japanisch oder Arabisch, daher bleiben diese Zeichen unverändert. Nickname-Dekorationen (Rahmen und Symbole) funktionieren aber mit beliebigen Zeichen.",
      },
      {
        q: "Wird mein Text irgendwo hochgeladen?",
        a: "Nein. Die Umwandlung findet vollständig in deinem Browser statt. Es ist kein Server beteiligt, also verlässt nichts, was du tippst, dein Gerät.",
      },
      {
        q: "Wo kann ich Fancy-Text einfügen?",
        a: "Anzeigefelder akzeptieren ihn in der Regel: Anzeigenamen, Bios, Signaturen, Chat-Nicknames. Suchfelder meist nicht: @Handles, Benutzername-IDs und Hashtags nehmen nur einfache Zeichen. Jede Plattform-Seite erklärt die Details.",
      },
      {
        q: "Warum zeigen manche Geräte Kästchen (□) an?",
        a: "Ein Kästchen bedeutet, dass die Fonts des anderen Geräts diese Glyphe nicht haben. Ein Stilwechsel löst es meist — vollbreite Buchstaben und gängige Symbole sind am sichersten. Risikohinweise stehen auf jeder Stilkarte.",
      },
    ],
    startHeading: "Hier starten",
    startLinks: [
      { title: "Coquette", description: "Schleife und Script zum Kopieren. Der Account-Nutzername bleibt unverändert.", href: "/de/coquette-font-generator/" },
      { title: "Schreibschrift-Konverter", description: "Der klassische Script-Look für Wörter.", href: "/de/cursive-fonts/" },
      { title: "Warum Kästchen erscheinen", description: "Kompatibilität, einfach erklärt.", href: "/de/anleitung/why-boxes-appear/" },
      { title: "Zeichenlimits", description: "Wie viele Zeichen in einen Namen passen.", href: "/de/anleitung/name-length-limits/" },
      { title: "Zufallsobjekt-Generator — Objekte, Wörter & Namen", description: "Ein weiteres kostenloses Werkzeug desselben Makers: zufällige Bilder, Wörter, Buchstaben und Namen für Zeichnen, Klassenspiele und Eisbrecher.", href: "https://randomobject.app/" },
    ],
  },
  notFound: {
    badge: "404",
    h1: "Diese Seite wurde wegkopiert",
    body: "Die Adresse ist vielleicht falsch geschrieben, oder die Seite ist umgezogen. Zurück zur Startseite — alle Generatoren und Guides findest du dort.",
    back: "Zur Startseite",
    secondary: "Nickname-Dekorator",
  },
  compatNote:
    "Gestylte Zeichen werden auf den meisten modernen Geräten korrekt angezeigt; auf alten Geräten oder bei exotischen Symbolen können Kästchen (□) erscheinen. Stilkarten tragen ⚠ Risikohinweise — teste vorher auf der Zielplattform, bevor du dich festlegst.",
  datePublished: "Veröffentlicht",
  dateUpdated: "Aktualisiert",
};

const STRINGS: Record<string, UiStrings> = { en: EN, "zh-cn": ZH, es: ES, "pt-br": PT, de: DE };

export function getUi(locale: string): UiStrings {
  return STRINGS[locale] ?? EN;
}
