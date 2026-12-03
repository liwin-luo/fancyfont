// English guides: 6 condensed guides for the international audience.
// Platform limits use "about" wording; the platform's own counter rules.

import type { GuideDef } from "../guides";
// 符号库数量单一事实来源,与 /symbols 页 TDK 同步。
import { symbols } from "../symbols-data";

export const guidesEn: GuideDef[] = [
  {
    locale: "en",
    slug: "what-are-unicode-fonts",
    navName: "What are Unicode fonts?",
    h1: "What Are Unicode Fonts? The Principle in Plain Words",
    title: "What Are Unicode Fonts? How Fancy Text Actually Works",
    description:
      "Fancy fonts aren't font files — they're styled Unicode characters. The principle behind them, where they work, where they fail, and what makes them differ.",
    published: "2026-11-07",
    updated: "2026-11-07",
    intro: [
      "Every “fancy font” you've seen — 𝓱𝓮𝓵𝓵𝓸, ꧁ace꧂ — is not a font at all. Those are ordinary characters from the Unicode table, exactly like the letters in this sentence: text, not formatting.",
      "Once you internalize that one fact, most mysteries solve themselves: why the style survives pasting, why some devices show boxes, why search can't find styled names, and why @handles refuse them.",
    ],
    sections: [
      {
        heading: "A second alphabet inside the character table",
        paragraphs: [
          "Unicode is the global catalog that gives every character in every writing system a number. Around 2001 it added a full set of styled Latin letters for mathematical typesetting — bold, italic, script, outline and gothic each got A–Z and a–z, followed later by bubble, circled and squared decorations.",
          "Those letters were meant for formulas, but because they look like a different typeface, they were borrowed for personal text. [A generator](/cursive-fonts/) does exactly one thing: swap each ordinary letter for the styled character at the same position. The text is identical; only the glyphs change.",
        ],
      },
      {
        heading: "Why the style survives every paste",
        paragraphs: [
          "Bold in a word processor is a formatting flag — it disappears when the destination doesn't support it. A styled letter simply IS bold: boldness is a property of the character, not the environment. Every place that accepts the text accepts the style.",
          "It also explains counting: one styled letter is still one character (except strike/zalgo, where invisible combining marks are counted too).",
        ],
      },
      {
        heading: "Where the boundaries are",
        bullets: [
          "Limited coverage: styled glyphs exist only for Latin letters and digits. Other scripts have no second form — Chinese nicknames use decorative frames instead.",
          "Search mismatch: styled characters aren't plain letters; verbatim search, @mentions and hashtags may fail.",
          "Display depends on fonts: a device without the glyph shows a box — see the boxes guide.",
          "Accessibility cost: screen readers may spell out the full character names. Never use for essential information.",
        ],
      },
    ],
    faq: [
      {
        q: "Does the reader need to install anything?",
        a: "No installation — but their font library must contain the glyphs. Mainstream systems cover the popular styles; exotic symbols are where boxes come from.",
      },
      {
        q: "Will other scripts ever get styled forms?",
        a: "Unicode could add them, but for huge scripts the work never materialized. Frames and decorations are the practical route — which is exactly what the nickname decorator does.",
      },
      {
        q: 'Is fancy text the same as a font?',
        a: 'No — a font is a file your device uses to draw letters; fancy text is a set of different characters. You copy characters, not files, so nothing needs installing and the style travels with the text.',
      },
      {
        q: 'Why does Unicode even have styled letters?',
        a: 'They were added for mathematical typesetting around 2001, so formulas could tell variables apart. People noticed they look like decorative fonts and borrowed them for nicknames and bios.',
      },
      {
        q: 'Can every letter be styled?',
        a: 'Only Latin letters and digits have styled forms. Accented letters, Chinese, Japanese and Arabic have no styled Unicode, so they pass through a generator unchanged.',
      },
    ],
    relatedTools: [
      { href: "/cursive-fonts/", title: "Cursive generator", description: "Try character substitution yourself." },
      { href: "/fancy-numbers/", title: "Nickname decorator", description: "Frames that work on any text." },
      { href: "/italic-text-generator/", title: "Italic", description: "Open it and try it as you read." },
    ],
    appearOn: ["cursive-fonts", "bold-fonts", "fancy-numbers", "upside-down-text", "italic-text-generator", "cool-font-generator", "chicano-font-generator", "medieval-fonts", "japanese-font-generator", "korean-font-generator", "stranger-things-font-generator"],
  },
  {
    locale: "en",
    slug: "why-boxes-appear",
    navName: "Why boxes appear",
    h1: "Why Fancy Text Shows Boxes (□) on Some Devices",
    title: "Why Fancy Text Shows Boxes (□) — and How to Fix It",
    description:
      "Boxes mean the receiving device lacks the glyph — not a broken copy. The mechanism, the high-risk styles, the safe ones, and what to do when it happens.",
    published: "2026-11-07",
    updated: "2026-11-07",
    intro: [
      "It looks fine on your screen, then arrives as a row of boxes □ on an older phone — the classic fancy-text failure. Boxes aren't corruption and nothing was lost in copying: the other device simply has no drawing for that character.",
      "This guide covers the mechanism, which styles are risky, which are near-bulletproof, and the recovery order.",
    ],
    sections: [
      {
        heading: "Missing glyph, not missing data",
        paragraphs: [
          "To display a character, the device's font library needs a drawing for it. Unicode catalogs tens of thousands of characters and no device ships drawings for all of them. The character arrived intact — the device just can't paint it, so it draws a placeholder box saying “there's a character here I can't draw”.",
          "That's why boxes are always a receiver-side issue: you see it fine, they see boxes — your fonts cover it, theirs don't.",
        ],
      },
      {
        heading: "High-risk vs low-risk styles",
        bullets: [
          "Exotic-script decorations: ꧁ ꧇ ᨳ from Javanese and Lontara — great gamer energy, high box rate on old devices.",
          "Emoji-presentation characters: 🅱 ⚜ get forced into color emoji on some platforms, not what you designed.",
          "Dense combining marks: zalgo stacks dozens of marks; old renderers choke.",
          "Low-risk picks: fullwidth letters (a CJK staple), circled digits ①, and basic symbols ♡ ★ ✿ — near-universal coverage.",
        ],
      },
      {
        heading: "The recovery order",
        paragraphs: [
          "First [swap the style](/bold-fonts/) — every intent has a safer twin (꧁꧂ → 『』, 🅱 → 𝗕). Then swap the symbol — exotic decorations → basic ♡ ★. Finally accept the limit — on a ten-year-old device anything fancy can fail, so keep important messages plain.",
          "The cheapest insurance: view your own post on a second device before you commit.",
        ],
      },
    ],
    faq: [
      {
        q: "Can the other person copy the boxed text correctly?",
        a: "Yes — the box is only a display placeholder; the data is intact. Forwarded to a device with better fonts, it shows perfectly.",
      },
      {
        q: "Is there a style that displays everywhere?",
        a: "Fullwidth letters, circled digits and basic symbols come close — but nothing is 100%. Choose with “works on almost everything” expectations.",
      },
      {
        q: 'Why do I see boxes while my friend sees the style?',
        a: "You are looking at the same characters, but your device's fonts lack the glyph and your friend's has it. The characters are identical — only the drawing differs.",
      },
      {
        q: 'Which styles are safest against boxes?',
        a: 'Bold, italic, fullwidth, small caps and common symbols render almost everywhere. Exotic decorations from rare Unicode blocks are where boxes concentrate; every style card here carries a risk note.',
      },
      {
        q: 'Does updating my phone fix boxes?',
        a: 'Sometimes — newer system fonts cover more Unicode. But the person receiving your text needs the newer fonts too, so for public names prefer the safest styles rather than hoping for updates.',
      },
    ],
    relatedTools: [
      { href: "/zalgo-text/", title: "Zalgo cleaner", description: "Strip stacked marks from broken text." },
      { href: "/zalgo-text/", title: "Nickname decorator", description: "Risk labels on every decoration." },
      { href: "/crazy-font-generator/", title: "Crazy", description: "Open it and try it as you read." },
    ],
    appearOn: ["zalgo-text", "cute-fonts", "decorated-nicknames", "crazy-font-generator", "horror-font-generator", "stranger-things-font-generator"],
  },
  {
    locale: "en",
    slug: "name-length-limits",
    navName: "Name length limits",
    h1: "Name Character Limits, Platform by Platform",
    title: "Name Length Limits by Platform — IG, TikTok, Discord & More",
    description:
      "Nickname and bio character limits for Instagram, TikTok, Discord, WhatsApp, Roblox and shooters — how fancy characters count, and what to do at the limit.",
    published: "2026-11-07",
    updated: "2026-11-07",
    intro: [
      "Fancy characters don't add visible length (one letter swaps for one character), but decoration frames do — 1–2 symbols per side. Tight platforms need decoration plans that fit the cap.",
      "The table below collects common values. Rules shift over time, numbers are “about”, and the input box's live counter is always the final judge.",
    ],
    sections: [
      {
        heading: "The quick reference",
        table: {
          head: ["Platform", "Name limit (about)", "Decoration advice"],
          rows: [
            ["Instagram", "Name 30 / Bio 150", "Name for the style, Bio for a plain-text lookup line"],
            ["TikTok", "Up to 30 (Bio 80)", "Single-symbol frames ✧ ⋆ keep room for text"],
            ["Discord", "About 32 (display name)", "Room for double frames ꧁༺༻꧂"],
            ["WhatsApp", "About 25 (About ~139)", "Thin frames ━ ✧ fit the tight field"],
            ["Roblox", "3–20 display name", "Validation is strict — plain glyphs pass most often"],
            ["Shooters (PUBG & co.)", "About 5–16", "Two-letter IDs + ꧁꧂ fit perfectly; count first"],
            ["Steam", "About 32", "Generous; long frames fit"],
            ["Telegram", "About 64", "The most generous — anything fits"],
          ],
        },
      },
      {
        heading: "Two counting traps",
        bullets: [
          "Combining marks count: strike/zalgo add 1–4 invisible symbols per visible character — counters double and strict fields overflow.",
          "Fullwidth counting varies: most platforms count one per letter, some count display width as two — watch the counter after pasting.",
        ],
      },
      {
        heading: "When you're over the limit",
        paragraphs: [
          "Shorten the text, not the decoration — the frame is the style's core. ꧁starlight꧂ that doesn't fit becomes ꧁star꧂, which beats dropping to plain text.",
          "Keeping one name across platforms? [Design for the strictest game you play](/game-name-generator/) and the rest follow.",
        ],
      },
    ],
    faq: [
      {
        q: "Where are the official numbers?",
        a: "Each platform's help center documents them. This table is community-maintained “about” values — the input box counter never lies.",
      },
      {
        q: "Why does my count differ from a friend's?",
        a: "Combining-mark counting differs: some platforms count each mark, some merge to grapheme clusters. Trust the counter where you paste.",
      },
      {
        q: 'Do fancy characters count as more than one character?',
        a: 'In most profile fields no — each styled letter occupies one code point. The exceptions are mark-adding styles (strikethrough, zalgo), and X posts use weighted counting, so some styled letters count as two there.',
      },
      {
        q: 'Why do different sites list different limits?',
        a: 'Platforms set their own numbers and sometimes change them; several are undocumented and only community-measured. Pages here say "about" for exactly that reason, and the app\'s own field is always the final judge.',
      },
      {
        q: 'How do I test a limit myself?',
        a: "Type a long styled string in the app's field until the counter stops you, or paste and watch for truncation on save. Do it once per platform — it takes a minute and beats guessing.",
      },
    ],
    relatedTools: [
      { href: "/fancy-numbers/", title: "Nickname decorator", description: "Pick frames to fit the budget." },
      { href: "/fancy-numbers/", title: "Fancy numbers", description: "Short numbered decorations." },
      { href: "/blank-space/", title: "blank-space", description: "Open it and try it as you read." },
    ],
    appearOn: ["instagram-fonts", "tiktok-fonts", "game-name-generator", "discord-fonts", "fortnite-name-generator", "facebook-fonts", "blank-space", "fancy-numbers", "fancy-numbers", "twitter-fonts", "minecraft-fonts", "free-fire-name-generator", "pokemon-fonts"],
  },
  {
    locale: "en",
    slug: "screen-reader-safety",
    navName: "Screen reader safety",
    h1: "Fancy Text and Screen Readers: the Accessibility Cost",
    title: "Fancy Text and Screen Readers — the Accessibility Cost",
    description:
      "Screen readers may announce 𝗕𝗼𝗹𝗱 as “mathematical bold capital B…” — cool for you, noise for blind users. The real costs and the boundaries.",
    published: "2026-11-07",
    updated: "2026-11-07",
    intro: [
      "Fancy characters carry a hidden cost for blind users: screen readers don't recognize decorated letters and many announce the full table name — 𝗕𝗼𝗹𝗱 becomes “mathematical sans bold B, mathematical sans bold o”, completely unintelligible.",
      "This isn't a ban on fancy text — it's a boundary map: where to use it freely, where to hold back, and where never to.",
    ],
    sections: [
      {
        heading: "How screen readers read styled letters",
        paragraphs: [
          "Screen readers turn characters into speech using name tables. Ordinary letters have short names (“B”); styled math letters carry formal names like “MATHEMATICAL BOLD CAPITAL B” — announced as a description string.",
          "Support varies by reader and version; newer ones try to fold the names, but coverage is patchy. The safe assumption: styled characters come out as noise.",
        ],
      },
      {
        heading: "Where to draw your own lines",
        bullets: [
          "Free to decorate: display names, bios, signatures — identity decoration, and assistive tech locates you by your ID anyway.",
          "Use sparingly in content: one or two stressed words in a post; full styled paragraphs are an readability disaster.",
          "Never in function fields: verification codes, payment details, critical notices — systems validate plain characters only.",
          "Combining marks are the worst: strike/zalgo add per-character noise; avoid where information density matters.",
        ],
      },
      {
        heading: "Better tools for emphasis",
        paragraphs: [
          "To emphasize without sacrificing readability, prefer the platform's native formatting: [Discord markdown](/discord-fonts/), WhatsApp *bold*, Reddit formatting. Those are layout-level and read correctly.",
          "Give fancy characters the identity job: make the nickname recognizable and the signature stylish — they exist to be seen, not read aloud.",
        ],
      },
    ],
    faq: [
      {
        q: "Will a fancy nickname make blind users block me?",
        a: "No. Assistive tech finds people by their handle; keep @IDs and important info plain and a decorated nickname is perfectly reasonable.",
      },
      {
        q: "Is there a screen-reader-friendly style?",
        a: "Relatively: some readers treat fullwidth letters as ordinary. Combining-mark styles are the least friendly — it's the character table's design, not a style choice.",
      },
    ],
    relatedTools: [
      { href: "/strikethrough-text/", title: "Strikethrough generator", description: "See how combining marks work." },
      { href: "/zalgo-text/", title: "Zalgo cleaner", description: "Undo over-stacked marks." },
      { href: "/tiny-text-generator/", title: "Tiny", description: "Open it and try it as you read." },
    ],
    appearOn: ["strikethrough-text", "zalgo-text", "bold-fonts", "tiny-text-generator", "superscript-subscript-generator", "horror-font-generator"],
  },
  {
    locale: "en",
    slug: "account-safety",
    navName: "Ban risks",
    h1: "Can Fancy Names Get You Banned? The Real Rules",
    title: "Can Fancy Names Get You Banned? Platform Rules, Explained",
    description:
      "Fancy names are ordinary text — they don't trigger bans. Where platforms actually draw lines: whitelists, search mismatch, and impersonation.",
    published: "2026-11-07",
    updated: "2026-11-07",
    intro: [
      "“Will a fancy name get me banned?” is the most-asked question. Answer: fancy characters are ordinary text with no code inside — no platform bans you for the characters themselves.",
      "Real restrictions cluster in three kinds: character whitelists (some games), lookup mismatch (search fails), and impersonation (styled text pretending to be official). Only the last one is a genuine ban risk.",
    ],
    sections: [
      {
        heading: "Three shapes of platform rules",
        bullets: [
          "Open: Discord, WhatsApp, Telegram and most bios accept fancy characters; checks look at content, not glyph style.",
          "Whitelist validation: some games allow only a known character set — “invalid characters” means a refused save, not a ban.",
          "Context-sensitive: the name itself is legal, but styling it to impersonate staff or dodge filters is treated as the violation it is.",
        ],
      },
      {
        heading: "The three things worth worrying about",
        paragraphs: [
          "Impersonation: styling “Official Support” to look like a verified account is a clear violation — the ban reason is the impersonation, not the glyphs.",
          "Evasion: writing slurs or ads in styled characters to slip past filters is punished as filter evasion.",
          "Scam contexts: styled characters in payment details or verification codes — never do this, and teach family not to trust “official notices” written in fancy text.",
        ],
      },
      {
        heading: "The safe-use checklist",
        bullets: [
          "Nicknames, bios, signatures: decorate freely — that's identity expression.",
          "Critical info (contacts, IDs, amounts): always plain characters.",
          "“Invalid characters” error: switch characters or platforms; don't hunt for bypasses.",
          "After a rename, post one test: confirm both display and search still work.",
        ],
      },
    ],
    faq: [
      {
        q: "Someone said a fancy nickname got them throttled — real?",
        a: "Throttling targets content and behavior, not glyph shapes. The timing coincidence is easy to blame on the new name; check the actual post that got limited.",
      },
      {
        q: "Do styled characters interfere with account security checks?",
        a: "No — security binds to phone/email/ID verification. Display names are display-only and never enter security flows.",
      },
      {
        q: 'Can fancy text get my account banned?',
        a: 'Styled characters are ordinary text, so they do not break platform rules by themselves. Bans come from other behavior — impersonation, spam, or evading filters — not from the characters in a nickname.',
      },
      {
        q: 'Why did my styled name get reverted then?',
        a: 'Some fields run character filters: a form rejects or strips what it cannot store. That is validation, not punishment — re-save with plainer styling and it usually sticks.',
      },
      {
        q: 'Is using a font generator against the terms of service?',
        a: 'No clause anywhere forbids typing Unicode characters — they are just characters. What platforms do forbid is pretending to be someone else or hiding text to slip past moderation, and no styling tool should be used for that.',
      },
    ],
    relatedTools: [
      { href: "/game-name-generator/", title: "Nickname decorator", description: "Safe decoration ideas." },
      { href: "/game-name-generator/", title: "Game name generator", description: "Whitelist-friendly styles." },
      { href: "/cod-name-generator/", title: "COD", description: "Open it and try it as you read." },
    ],
    appearOn: ["game-name-generator", "pubg-name-generator", "roblox-name-generator", "tiktok-fonts", "cod-name-generator", "adopt-me-fonts", "pokemon-fonts"],
  },
  {
    locale: "en",
    slug: "pick-your-style",
    navName: "Pick your style",
    h1: "Pick Your Style: From Game IDs to Work Signatures",
    title: "How to Choose a Fancy Style — Match the Look to the Place",
    description:
      "Game IDs, social nicknames, work signatures, matching names — different places call for different styles. Six scenarios with ready-made formulas.",
    published: "2026-11-07",
    updated: "2026-11-07",
    intro: [
      "Thirty styles and twenty-seven frames, all at once — and suddenly choosing is hard. Styles aren't better or worse, they're matched or not: game IDs want presence, work signatures want restraint, matching names come in pairs.",
      "Six high-frequency scenarios, recommended combos, ready-made formulas — choosing drops from ten minutes to one.",
    ],
    sections: [
      {
        heading: "Six scenarios, six combos",
        table: {
          head: ["Scenario", "Recommended", "Formula examples"],
          rows: [
            ["Game ID", "Gamer frame / gothic", "꧁ace꧂, ☠Knight☠"],
            ["Short-video name", "Book frame / script", "『sunset archivist』, 𝒮𝓊𝓃𝓈ℯ𝓉"],
            ["Creator communities", "Sweet frame / bubble", "୨୧peachy୨୧, ♡sugar high♡"],
            ["Work signature", "Small caps / thin line", "ᴏɴɢᴏɪɴɢ ᴘʀᴏᴊᴇᴄᴛ, ━focus mode━"],
            ["Matching names", "Paired sweet frames / script", "♡sugar♡ / ♡spice♡, 𝒮𝓊𝓃 & ℳℴℴ𝓃"],
            ["Dark/horror copy", "Zalgo / upside down", "light zalgo, ʇxǝʇ dᴉlɟ"],
          ],
        },
      },
      {
        heading: "The one-highlight rule",
        paragraphs: [
          "At most one “wow” element per name: a gamer frame is already loud — don't add zalgo to the text; [script](/cursive-fonts/) is already elegant — pick thin-line decorations, not solid blocks. Competing highlights erase each other.",
          "Same logic for symbol families: keep sweet (♡ ୨୧ ✿) with sweet, dark (☠ ⚔ ☬) with dark; cross-family mixes need a bridge symbol (★ ✧ go with everything).",
        ],
      },
      {
        heading: "A/B test with favorites",
        paragraphs: [
          "Don't commit on day one: [star 3–5 candidates](/cool-font-generator/), rotate through them for a week, and see which one people ask about — the answer surfaces on its own.",
          "Favorites live in your browser only and don't follow you across devices — keep a copy of the important ones in a notes app.",
        ],
      },
    ],
    faq: [
      {
        q: "Is there a universal style?",
        a: "Closest candidates are the book frame 『』 and small caps ᴛᴇxᴛ — restrained, durable, compatible. The price of universal is unremarkable; for big moments, match the scenario.",
      },
      {
        q: "Do styles go out of fashion?",
        a: "The character table never changes; only popular pairings do. Yesterday's ﹏wave reads as retro today. Pick what you enjoy looking at — that never dates.",
      },
    ],
    relatedTools: [
      { href: "/gothic-fonts/", title: "Nickname decorator", description: "The full frame collection." },
      { href: "/cursive-fonts/", title: "Cursive generator", description: "The classic starting point." },
      { href: "/elegant-font-generator/", title: "Elegant", description: "Open it and try it as you read." },
    ],
    appearOn: ["cursive-fonts", "bold-fonts", "gothic-fonts", "decorated-nicknames", "elegant-font-generator", "dark-font-generator", "bubble-fonts", "signature-font-generator", "nickname-generator"],
  },
  {
    locale: "en",
    slug: "fancy-text-usernames",
    navName: "Fancy text in usernames",
    h1: "Fancy Fonts in Usernames: Where They Work and Where They Fail",
    title: "Fancy Fonts in Usernames — What Works on Every Platform",
    description:
      "Usernames, display names and bios follow three different rulebooks. Per-field and per-platform verdicts for IG, TikTok, Discord, WhatsApp, Roblox and shooters.",
    published: "2026-11-07",
    updated: "2026-11-08",
    intro: [
      "The fastest way to waste a name change is pasting fancy text into the wrong field. Platforms split your identity into several fields — handle, display name, bio — and each one has its own rulebook for styled Unicode characters.",
      "This guide gives the per-field verdicts, then the per-platform verdicts, then one pattern that passes everywhere. No trial-and-error required.",
    ],
    heroImage: {
      src: "/guides/usernames-panels.png",
      alt: "Three panels comparing a plain @handle, a decorated display name and a mixed bio",
      width: 1200,
      height: 675,
      caption: "Three fields, three rulebooks: the handle is for lookup, the display name is for style, the bio takes both.",
    },
    sections: [
      {
        heading: "The three name fields, decoded",
        table: {
          head: ["Field", "Fancy text?", "What it's actually for"],
          rows: [
            ["@handle / username ID", "❌ Never", "Login and lookup — systems match it as plain characters"],
            ["Display name / nickname", "✅ Yes", "What other people see — pure presentation"],
            ["Bio / signature / About", "✅ Mostly", "Presentation plus search on some platforms"],
          ],
        },
        paragraphs: [
          "The pattern behind the table: fields that machines match (login, lookup, mentions) validate strict character sets; fields that only humans read accept ordinary Unicode. Fancy characters are text, so display fields wave them through while lookup fields refuse them.",
          "The expensive mistake is decorating the handle: it doesn't just fail the save, on some platforms a decorated-looking name breaks friend search forever. Handles stay plain — always.",
        ],
      },
      {
        heading: "Per-platform verdicts",
        image: {
          src: "/guides/username-matrix.png",
          alt: "Matrix of platforms versus name fields with verdict marks",
          width: 1200,
          height: 675,
          caption: "Verdicts by platform: green means fancy text passes, red means the field is plain-only.",
        },
        bullets: [
          "Instagram: display Name ✅ (30 chars), bio ✅ (150), @username ❌ plain only.",
          "TikTok: nickname ✅ (up to 30), bio ✅ (about 80), @handle ❌.",
          "Discord: display name ✅ and per-server nicknames ✅ (about 32), messages ✅, @mentions ❌.",
          "WhatsApp: profile name ✅ (about 25), About ✅ (about 139).",
          "Roblox: display name ✅ but the filter is strict — whole-glyph styles pass, combining marks usually fail. @username ❌ plain.",
          "Shooters (PUBG, Free Fire & co.): whitelist validation — common frames pass, exotic symbols get “invalid characters”. Esports accounts: plain names only.",
        ],
      },
      {
        heading: "The pattern that always works",
        paragraphs: [
          "Keep the handle plain, decorate the display name with one frame (꧁꧂ or ★彡 彡★), and put a plain-text version of your name in the bio's first line. That combination passes every platform above, stays searchable, and still reads styled at first glance.",
          "Before spending a rename card or a cooldown, [star two candidates in the generator](/game-name-generator/) and paste-test the first — if a whitelist refuses it, the backup is one paste away.",
        ],
      },
      {
        heading: "Aesthetic username formulas (handles included)",
        bullets: [
          "The twist: aesthetic usernames are NOT fancy Unicode \u2014 they are plain characters arranged well, which is exactly why they live in @handles that refuse styled text.",
          "lowercase + dots: milk.tea \u00b7 soft.rain \u00b7 luna.jpg \u00b7 petal.wav \u00b7 mint.milk",
          "lowercase + underscores: moon_base \u00b7 hazy_days \u00b7 june_bug \u00b7 late_nineties",
          "word-pair recipes: soft noun + concrete noun (cloud.curtain), time + noun (3am.notes), place.jpg (rooftop.jpg)",
          "keep it type-able: every character must exist on a keyboard \u2014 that is the whole trick",
        ],
      },
    ],
    faq: [
      {
        q: "Can I put fancy fonts in my @username anywhere?",
        a: "No. Handles are machine-matched identifiers — Instagram, TikTok, Discord, WhatsApp and Roblox all restrict them to letters, digits and a couple of punctuation marks. Styled characters belong in display fields.",
      },
      {
        q: "My styled name saved fine — why can't people find me?",
        a: "Search matches the exact characters. A decorated name no longer matches the plain spelling, so keep a plain version in your bio and share your @handle for lookups.",
      },
      {
        q: "Do fancy characters risk a ban?",
        a: "No — they're ordinary text. The real violations are impersonation and filter evasion; validation failures just refuse the save.",
      },
      {
        q: "What makes a username aesthetic?",
        a: "Lowercase everything, dots or underscores as joints, and soft concrete nouns \u2014 milk.tea, luna.jpg, hazy_days. It reads as style precisely because every character is plain and keyboard-typeable.",
      },
    ],
    relatedTools: [
      { href: "/game-name-generator/", title: "Game name generator", description: "Whitelist-friendly styles for shooters." },
      { href: "/instagram-fonts/", title: "Instagram fonts", description: "IG name/bio limits and ready examples." },
      { href: "/discord-fonts/", title: "Discord fonts", description: "Names, nicknames and message text." },
      { href: "/youtube-fonts/", title: "YouTube", description: "Open it and try it as you read." },
    ],
    appearOn: ["instagram-fonts", "tiktok-fonts", "discord-fonts", "whatsapp-fonts", "roblox-name-generator", "pubg-name-generator", "game-name-generator", "youtube-fonts"],
  },
  {
    locale: "en",
    slug: "discord-fonts-guide",
    navName: "Discord fonts deep-dive",
    h1: "Discord Fonts: What Actually Works (Names, Nicknames, Messages)",
    title: "Discord Fonts Guide — Markdown vs Unicode & Zones",
    description:
      "Discord has two styling systems — markdown and Unicode — and they do different jobs. Where fancy fonts land in names, nicknames, statuses and messages.",
    published: "2026-11-07",
    updated: "2026-11-07",
    intro: [
      "Discord is unusual: it ships its own formatting system (markdown) AND accepts styled Unicode characters everywhere plain text goes. Mixing them up is why so many attempts look broken.",
      "The short version: markdown formats ordinary text inside messages; Unicode characters carry their style into names, nicknames, statuses — places markdown can't reach. This guide maps both.",
    ],
    heroImage: {
      src: "/guides/discord-chat.png",
      alt: "A Discord-style chat mockup with styled display names and a markdown versus Unicode comparison",
      width: 1200,
      height: 675,
      caption: "Markdown formats the message text; the styled display names come from Unicode characters that need no Nitro.",
    },
    sections: [
      {
        heading: "Two systems, two jobs",
        table: {
          head: ["", "Discord markdown", "Unicode characters"],
          rows: [
            ["What it is", "**bold**, _italic_, `code` syntax", "Styled characters (𝗕𝗼𝗹𝗱, 𝔡𝔞𝔯𝔨)"],
            ["Where it works", "Messages only", "Display name, server nick, status, messages"],
            ["Survives copy-paste", "No — formatting stays behind", "Yes — the style is in the characters"],
            ["Needs Nitro", "No", "No"],
          ],
        },
        paragraphs: [
          "Use markdown when you're writing a message you control end-to-end. Use Unicode characters when the style must travel — [your display name](/discord-fonts/), a server-specific nickname, your status, or text that will be copied onward.",
        ],
      },
      {
        heading: "Where fancy text lands in Discord",
        image: {
          src: "/guides/discord-zones.png",
          alt: "Panel showing green check marks for display name, server nickname, status and messages, and red crosses for mentions and bot commands",
          width: 1200,
          height: 675,
          caption: "Display name, server nickname, status and messages take styled characters; mentions and bot commands need the plain handle.",
        },
        bullets: [
          "Display name (about 32 characters) — the main stage; whole-glyph styles read best.",
          "Server nickname — set per server, same character rules; useful for role-flavored names.",
          "Status — supports styled characters, but very long stacks may clip on mobile.",
          "Messages — styled characters survive, though dense combining marks can wrap oddly.",
          "@mentions and slash commands — match your plain handle; styled text won't ping anyone.",
        ],
      },
      {
        heading: "What to avoid",
        paragraphs: [
          "Two traps cover most of the failures. First, zalgo and strike stacks in names: they save, but they're the styles most likely to wrap badly in the member list and to be refused by auto-mod filters that treat mark-stacks as spam signals. Second, decorating your handle to look official — that's impersonation regardless of the characters used, and moderators ban for the behavior, not the glyphs.",
          "The readable sweet spot: whole-glyph styles ([bold](/bold-fonts/), script, small caps) for the name, one thin frame if you want flair, and markdown for emphasis inside messages.",
        ],
      },
    ],
    faq: [
      {
        q: "Do I need Nitro for a styled Discord name?",
        a: "No. Nitro covers server-wide emoji and other perks; styled characters are ordinary text and work on every account, server nickname included.",
      },
      {
        q: "Why did my fancy name show boxes to one friend?",
        a: "Their system fonts lack those glyphs. Popular styles (bold, small caps, ꧁꧂ frames) have near-universal coverage; exotic script mixes are the box-makers.",
      },
      {
        q: "Can I @mention someone by their styled name?",
        a: "No — mentions resolve against the plain handle. Type @ and pick the user from the list; the styled display name is display-only.",
      },
      {
        q: 'Do Discord fonts need Nitro?',
        a: 'No. Nitro buys animated avatars and bigger uploads — styling your name with Unicode characters has always been free, because the characters are just text.',
      },
      {
        q: 'Why do my fonts break in one specific server?',
        a: "Some servers run bots that normalize nicknames, or the server owner has set a nickname for you that overrides yours. The characters are fine — check the server's rules before restyling.",
      },
      {
        q: 'Can I use fancy text in slash commands?',
        a: 'No — slash commands match your actual handle and their arguments are matched as typed. Keep the handle plain; style only display names, statuses and messages.',
      },
    ],
    relatedTools: [
      { href: "/discord-fonts/", title: "Discord font generator", description: "Styles with Discord limits baked in." },
      { href: "/bold-fonts/", title: "Bold text generator", description: "The safe whole-glyph workhorse." },
      { href: "/zalgo-text/", title: "Zalgo cleaner", description: "Undo mark-stacks gone wrong." },
      { href: "/symbols/", title: "Symbols", description: "Open it and try it as you read." },
    ],
    appearOn: ["discord-fonts", "symbols", "bold-fonts", "zalgo-text"],
  },
  {
    locale: "en",
    slug: "instagram-bio-fonts",
    navName: "Instagram bio fonts",
    h1: "Instagram Bio Fonts: What Works in the Name, Bio and Captions",
    title: "Instagram Bio Fonts — Name vs Bio vs Captions",
    description:
      "Three text zones with three personalities: the 30-character Name, the 150-character Bio, and captions. Where fancy fonts belong — and a bio layout that works.",
    published: "2026-11-07",
    updated: "2026-11-07",
    intro: [
      "Instagram treats its text zones differently, and the difference decides where fancy fonts help you and where they quietly cost you reach. The Name and Bio are display-first — styles shine there. Captions and hashtags are retrieval-first — plain characters win.",
      "This guide maps the three zones, then walks through a bio layout that keeps the pretty AND the searchable.",
    ],
    heroImage: {
      src: "/guides/ig-profile.png",
      alt: "An Instagram profile mockup with a styled display name and a formatted bio",
      width: 1200,
      height: 675,
      caption: "Styled characters in the Name and Bio; the @username underneath stays plain for lookup.",
    },
    sections: [
      {
        heading: "The three text zones",
        table: {
          head: ["Zone", "Limit", "Fancy fonts", "Watch out"],
          rows: [
            ["Name (display)", "30 characters", "✅ The best stage", "Search matches exact characters"],
            ["Bio", "150 characters", "✅ Styles + line breaks", "Combining marks can misalign in IG's font"],
            ["Captions", "2,200 characters", "⚠️ OK for a word", "Hashtags inside captions must stay plain"],
            ["@username", "30 characters", "❌ Never", "Plain characters only, always"],
          ],
        },
      },
      {
        heading: "A bio layout that works",
        image: {
          src: "/guides/ig-bio-layout.png",
          alt: "Anatomy of an Instagram bio: styled name line, decorated descriptor, small-caps interest line and location line",
          width: 1200,
          height: 675,
          caption: "Line one styles the identity, line two says what you do, line three adds character, line four anchors with plain text.",
        },
        paragraphs: [
          "The layout above balances pretty and findable: the display name carries the style (𝓈𝓊𝓃𝓈ℯ𝓉), the first bio line states what you do in decorated plain text, [small caps](/small-fonts/) add a quiet signature line, and the last line keeps location or contact in ordinary characters.",
          "The plain-text rule matters more than it looks: IG search and tag pages match ordinary characters, so one plain line in the bio keeps you discoverable while everything else stays styled.",
          "On TikTok? The fields work differently — see [TikTok bio fonts](/learn/tiktok-bio-fonts/).",
        ],
      },
      {
        heading: "Limits and the lookup trade-off",
        bullets: [
          "Name: 30 characters, and decorations count — a double frame eats 4 of them.",
          "Bio: 150 characters; use line breaks instead of symbol walls for structure.",
          "Whole-glyph styles (script, fullwidth, small caps) survive IG's rendering better than combining-mark styles like strikethrough.",
          "After saving, search your own plain name once — if it fails, add the plain spelling to the bio.",
        ],
      },
    ],
    faq: [
      {
        q: "Do Instagram bio fonts need an app?",
        a: "No. Styled characters are ordinary text — generate, copy, paste. Apps that 'add fonts' to your profile are just dressing up the same Unicode characters.",
      },
      {
        q: "Can I use fancy fonts in my captions?",
        a: "Yes for a stressed word or a sign-off. Keep hashtags plain — styled characters break tag matching — and avoid full styled paragraphs: readability and reach both suffer.",
      },
      {
        q: "Why did my bio font look different on my friend's phone?",
        a: "IG renders text with its own font stack; a few glyphs draw slightly thinner or offset. Whole-glyph styles are the stable picks — that's why the bio layout above avoids combining marks.",
      },
      {
        q: 'Do Instagram fonts work in comments and captions?',
        a: 'Yes — captions and comments are plain text, so styled characters survive there too. Only the @username field is restricted to letters, digits, underscores and periods.',
      },
      {
        q: "Why doesn't my styled bio match search?",
        a: "Instagram's search indexes ordinary letters. A bio written fully in styled characters can still be found via your @handle or name — keep at least one plain-text field findable.",
      },
      {
        q: 'How many lines fit in an Instagram bio?',
        a: 'Instagram allows about 150 characters total; line count comes from how you break them. Styled letters are one character each, so a styled bio fits the same as a plain one — line breaks included.',
      },
    ],
    relatedTools: [
      { href: "/instagram-fonts/", title: "Instagram font generator", description: "IG-ready styles with limits in view." },
      { href: "/aesthetic-fonts/", title: "Aesthetic font generator", description: "The fullwidth vaporwave look." },
      { href: "/small-fonts/", title: "Small text generator", description: "Quiet small-caps signature lines." },
      { href: "/coquette-font-generator/", title: "Coquette", description: "Open it and try it as you read." },
    ],
    appearOn: ["instagram-fonts", "aesthetic-fonts", "small-fonts", "coquette-font-generator", "preppy-font-generator", "heart-font-generator", "berry-avenue-fonts", "christmas-fonts"],
  },
  {
    locale: "en",
    slug: "tiktok-bio-fonts",
    navName: "TikTok bio fonts",
    h1: "How to Change Your TikTok Bio and Name Font",
    title: "How to Change Your TikTok Bio & Name Font (No App)",
    description:
      "Fancy fonts work in your TikTok Name and Bio, but not your @username. Copy styled text, paste it in Edit profile, then check the 30 and 80 character counters.",
    published: "2026-11-10",
    updated: "2026-11-10",
    intro: [
      "TikTok doesn't have a font menu, so “changing the font” means pasting Unicode characters that look styled. Generate them in a tool like FancyFont, copy, then go to Profile → Edit profile → Name or Bio, paste and save — the Name takes up to 30 characters and can be changed once every 7 days. Your @username can't be styled: TikTok only allows letters, numbers, underscores and periods there.",
      "This guide shows where styled text works on TikTok, a bio layout that stays readable, and what to do when TikTok won't save your new name. FancyFont is a free tool and isn't affiliated with TikTok.",
    ],
    heroImage: {
      src: "/guides/tiktok-profile-fields.png",
      alt: "Diagram of a TikTok profile: styled Name, styled Bio, plain @username",
      width: 1200,
      height: 675,
      caption:
        "Illustration, not a TikTok screenshot: the Name and Bio take styled characters, the @username underneath stays plain for lookup.",
    },
    sections: [
      {
        heading: "Where fancy fonts work on TikTok",
        table: {
          head: ["Field", "Limit", "Fancy fonts", "Changes"],
          rows: [
            ["Name (nickname)", "Up to 30 characters", "✅ Yes — the best place", "Once every 7 days"],
            ["Bio", "80 characters (check your counter)", "✅ Most styles", "Any time"],
            ["@username", "2–24 characters", "❌ Letters, numbers, _ and . only", "Once every 30 days"],
            ["Captions & comments", "Not published in TikTok Help", "⚠️ A styled word is fine", "—"],
            ["Hashtags", "—", "❌ Keep plain so the tag matches", "—"],
          ],
        },
        paragraphs: [
          "The Name is what people see on the For You feed, in comments and in direct messages — it's the display layer. The @username is different: it's what your profile link is made of, so it stays plain. Other apps split the fields the same way — see [how other apps handle usernames](/learn/fancy-text-usernames/).",
          "Source: [TikTok Help: Changing your nickname](https://support.tiktok.com/en/getting-started/setting-up-your-profile/changing-your-nickname) and [Changing your username](https://support.tiktok.com/en/getting-started/setting-up-your-profile/changing-your-username).",
        ],
      },
      {
        heading: "How to change your TikTok name font, step by step",
        paragraphs: [
          "Step one happens outside TikTok: type your name in the [TikTok font generator](/tiktok-fonts/) and pick a style you like — the remaining steps are pastes and taps.",
        ],
        bullets: [
          "Tap the result to copy it.",
          "In TikTok: Profile → Edit profile → Name.",
          "Paste, watch the counter, tap Save.",
          "Check your profile from another phone or the web before you settle — you can't change it again for 7 days.",
        ],
        image: {
          src: "/guides/tiktok-fonts-tool.png",
          alt: "FancyFont TikTok font generator showing styled versions of \"Mia Daily Vlogs\"",
          width: 1200,
          height: 675,
          caption: "FancyFont's TikTok page: type once, tap a style to copy.",
        },
      },
      {
        heading: "How to change your TikTok bio font",
        paragraphs: [
          "The Bio takes most styles too, and there's no 7-day cooldown on it — if a paste doesn't land, you can fix it right away.",
        ],
        bullets: [
          "In TikTok: Profile → Edit profile → Bio.",
          "Paste the styled line you generated.",
          "Watch the counter — the Bio cap is 80 characters (your counter is the final word).",
          "Tap Save. On the web it's the same fields: tiktok.com → Profile → Edit profile.",
        ],
      },
      {
        heading: "Copy-ready examples (made with FancyFont)",
        table: {
          head: ["Style", "Example", "Notes"],
          rows: [
            ["Script", "ℳ𝒾𝒶 𝒟𝒶𝒾𝓁𝓎 𝒱𝓁ℴℊ𝓈", "Name · 25 UTF-16 units"],
            ["Bold script", "𝓜𝓲𝓪 𝓓𝓪𝓲𝓵𝔂 𝓥𝓵𝓸𝓰𝓼", "Name · 28 UTF-16 units"],
            ["Sans bold", "𝗠𝗶𝗮 𝗗𝗮𝗶𝗹𝘆 𝗩𝗹𝗼𝗴𝘀", "Name or bio keyword · 28 UTF-16 units"],
            ["Small caps", "ᴍɪᴀ ᴅᴀɪʟʏ ᴠʟᴏɢꜱ", "Name or bio · 15 UTF-16 units"],
            ["Fullwidth", "Ｍｉａ　Ｄａｉｌｙ　Ｖｌｏｇｓ", "Name (very wide) · 15 UTF-16 units"],
            ["Double-struck", "𝕄𝕚𝕒 𝔻𝕒𝕚𝕝𝕪 𝕍𝕝𝕠𝕘𝕤", "Name · 28 UTF-16 units"],
            ["Mixed", "𝓜𝓲𝓪 ✨ ᴅᴀɪʟʏ ᴠʟᴏɢꜱ", "Name · 20 UTF-16 units"],
            ["Frame ꧁꧂", "꧁𝓜𝓲𝓪꧂", "Name · 8 UTF-16 units"],
            ["Frame ★彡", "★彡𝗠𝗶𝗮彡★", "Name · 10 UTF-16 units"],
            ["Bio line (small caps)", "ᴅᴀɪʟʏ ᴠʟᴏɢꜱ & ꜱᴛᴜᴅʏ ɴᴏᴛᴇꜱ", "Bio · 25 UTF-16 units"],
            ["Bio line (italic)", "𝑐𝑜𝑓𝑓𝑒𝑒 𝑓𝑖𝑟𝑠𝑡, 𝑡ℎ𝑒𝑛 𝑐ℎ𝑎𝑜𝑠", "Bio · 42 UTF-16 units"],
            ["Bio keyword", "𝗡𝗘𝗪 𝗩𝗜𝗗𝗘𝗢 every friday", "Bio · 30 UTF-16 units"],
            ["Avoid: strike", "M̶i̶a̶ ̶V̶l̶o̶g̶s̶", "Avoid — marks double the length and screen readers stumble · 18 UTF-16 units"],
            ["Avoid: upside down", "sƃolɅ ɐᴉW", "Avoid — hard to read · 9 UTF-16 units"],
            ["@username", "mia.creates", "Plain only — the only form the field accepts"],
          ],
        },
      },
      {
        heading: "A bio layout that stays readable",
        paragraphs: [
          "Four lines cover both pretty and findable: a styled identity line, a small-caps line that says what you do, one bold keyword for energy, and a plain last line — because TikTok search and screen readers both work on ordinary characters ([how screen readers read styled text](/learn/screen-reader-safety/)).",
        ],
        table: {
          head: ["Line", "Content", "Style"],
          rows: [
            ["1 · Identity", "𝓜𝓲𝓪 𝓓𝓪𝓲𝓵𝔂 𝓥𝓵𝓸𝓰𝓼", "Bold script · 28 UTF-16 units"],
            ["2 · What you do", "ᴅᴀɪʟʏ ᴠʟᴏɢꜱ & ꜱᴛᴜᴅʏ ɴᴏᴛᴇꜱ", "Small caps · 25 UTF-16 units"],
            ["3 · Keyword", "𝗡𝗘𝗪 𝗩𝗜𝗗𝗘𝗢 every friday", "Sans bold + plain · 30 UTF-16 units"],
            ["4 · Plain anchor", "📍 NYC · mia.creates@email", "Plain text — searchable and screen-reader safe"],
          ],
        },
      },
      {
        heading: "Why the counter jumps (and why your name won't fit)",
        paragraphs: [
          "Most styled letters live on Unicode's supplementary planes, so each one takes two UTF-16 units. The bold-script 𝓜𝓲𝓪 𝓓𝓪𝓲𝓵𝔂 𝓥𝓵𝓸𝓰𝓼 in the table above is 15 characters but 28 UTF-16 units, while the small-caps ᴍɪᴀ ᴅᴀɪʟʏ ᴠʟᴏɢꜱ is 15 either way — fullwidth letters are one unit each too. TikTok hasn't published which counting its counter uses, so treat the edit screen as the truth: if the counter jumps by two per letter, switch the long part of your name to small caps and it stops growing. The same accounting shows up in the [character limits on other platforms](/learn/name-length-limits/).",
        ],
      },
      {
        heading: "TikTok won't save my name — what to check",
        bullets: [
          "Over the limit → shorten the text or switch the long part to small caps.",
          "Changed in the last 7 days → TikTok only allows a nickname change once every 7 days.",
          "Trying to style the @username → not allowed; style the Name instead.",
          "A word or symbol breaks the Community Guidelines → remove it.",
          "Looks like boxes on another phone → switch to script, bold or small caps.",
        ],
        paragraphs: [
          "The 7-day cooldown is official — see [TikTok Help: Changing your nickname](https://support.tiktok.com/en/getting-started/setting-up-your-profile/changing-your-nickname) — and boxes on a friend's phone mean that device lacks the glyph for the character, not that your copy broke: [why fancy text shows boxes](/learn/why-boxes-appear/).",
        ],
      },
    ],
    faq: [
      {
        q: "Can you change the font on TikTok without an app?",
        a: "Yes. TikTok has no built-in font picker for profiles; styled text is just Unicode characters. Copy them from a browser tool and paste them into Edit profile — nothing to install.",
      },
      {
        q: "Why can't I use fancy fonts in my TikTok username?",
        a: "TikTok's rules allow only letters, numbers, underscores and periods in the @username, which is also your profile link. Put the style in your Name instead.",
      },
      {
        q: "How often can I change my TikTok name?",
        a: "TikTok lets you change your nickname once every 7 days and your username once every 30 days, so check the result before you save.",
      },
      {
        q: "Why does my TikTok name show boxes on some phones?",
        a: "The phone is missing a font for that character. Script, bold and small caps show up on the most devices; see why fancy text shows boxes.",
      },
      {
        q: "Do fancy fonts hurt my TikTok reach?",
        a: "We're not aware of any TikTok rule against styled characters, but people searching for your name type plain letters. Keep a plain spelling in your bio so they can still find you.",
      },
      {
        q: "Do fancy letters count as more than one character?",
        a: "Some do. Most styled letters take two UTF-16 units, while small caps and fullwidth take one. If TikTok's counter fills up fast, switch part of your name to small caps.",
      },
    ],
    relatedTools: [
      { href: "/tiktok-fonts/", title: "TikTok font generator", description: "Styles sized for the 30-character Name." },
      { href: "/small-fonts/", title: "Small caps", description: "One UTF-16 unit per letter — saves room." },
      { href: "/cursive-fonts/", title: "Cursive / script", description: "The classic styled-name look." },
      { href: "/symbols/", title: "Symbols", description: "Frames and sparkles for your Name." },
    ],
    appearOn: ["tiktok-fonts", "small-fonts", "cursive-fonts"],
  },
  {
    locale: "en",
    slug: "free-fire-name-styles",
    navName: "Free Fire name styles",
    h1: "Free Fire Name Styles: How the ꧁꧂ Names Are Built",
    title: "Free Fire Name Styles — Frames, Fonts & Real Limits",
    description:
      "How Free Fire nicknames work: the 6–12 character field, which styled letters survive the in-game font, how ꧁꧂ frames are assembled — plus ready examples.",
    published: "2026-11-08",
    updated: "2026-11-08",
    intro: [
      "The names that look uncopyable — ꧁༺ ᴅᴇᴍᴏɴ ༻꧂, ⚡ 𝐒𝐧𝐢𝐩𝐞𝐫 ⚡, ᴄʀᴇᴡ ᴍᴀɪɴ — are three tricks stacked together: a decorative frame, styled Unicode letters and a symbol accent. None of it is a mod or an app; it is plain text assembled piece by piece.",
      "Free Fire is friendlier to styled text than most shooters — the in-game font renders the popular letter styles — but the name field is short (about 6–12 characters), so every character has to earn its place. This guide shows the assembly rules and what to avoid.",
    ],
    sections: [
      {
        heading: "The field you are working with",
        bullets: [
          "Nickname length: about 6–12 characters — a full frame like ꧁༺…༻꧂ eats 8 of them before your name starts. Short frames ꧁…꧂ (4 characters) are the practical pick.",
          "Renaming costs: changing your nickname later usually costs diamonds, so assemble and test the name before you commit it.",
          "Counting: styled letters count as one character each, but combining-mark styles (strike, zalgo) add invisible marks that count too.",
          "Clan tags are a separate, shorter field — the clean small-cap styles fit there better than full frames.",
        ],
      },
      {
        heading: "The three building blocks",
        paragraphs: [
          "Block one is the frame: ꧁…꧂, ▄︻…︻▄, ⚡…⚡, ✦…✦. Frames wrap the name and do the visual work, which is why almost every memorable Free Fire name has one. Block two is the letter style — bold 𝐁𝐨𝐥𝐝, script 𝓈𝓬𝓻𝓲𝓹𝓽, small caps ᴄʟᴇᴀɴ — generated letter by letter from plain text. Block three is a symbol accent: a single ⚡, ♞ or ✧ placed where a space would be.",
          "A [name generator](/game-name-generator/) does all three in one pass: type the base name, pick a style, and the frames are pre-assembled so the result already fits the field. That is also the fastest way to test five candidates in a minute before spending diamonds on a rename.",
        ],
      },
      {
        heading: "Ready examples by look",
        bullets: [
          "Classic frames: ꧁ᴅᴇᴍᴏɴ꧂ · ꧁༺ sɴɪᴘᴇʀ ༻꧂ · ꧁ 𝐊𝐈𝐍𝐆 ꧂",
          "Clean small caps: ᴄʀᴇᴡ ᴍᴀɪɴ · ᴘʀᴏ sɴɪᴘᴇ · ʟᴏɴᴇ ᴡᴏʟғ",
          "Bold with accent: ⚡ 𝐒𝐧𝐢𝐩𝐞𝐫 ⚡ · ♞ 𝐑𝐨𝐲𝐚𝐥 ♞ · ✧ 𝐃𝐚𝐫𝐤 ✧",
          "Symbol wings: ⚡ Vortex ⚡ · ⛧ Rebel ⛧ · 乪 Shadow 乫",
          "Compact one-liners for the 6-character squeeze: ᴠᴏɪᴅ · ꧁ᴢᴇᴄ꧂ · 𝕬𝖝𝖊",
        ],
      },
      {
        heading: "What to avoid",
        bullets: [
          "Exotic symbols beyond the popular sets risk drawing as boxes on some devices — test on a teammate's screen before renaming.",
          "Zalgo stacks overflow the small field and render badly — they belong on Discord, not in the nickname box.",
          "Impersonation styling (fancy versions of pro players' names) is the fastest route to reports — keep the name yours.",
        ],
      },
    ],
    faq: [
      {
        q: "Why does my styled name show boxes for some players?",
        a: "Their device font lacks that glyph. The popular styles — bold, script, small caps and the ꧁꧂ frames — render on nearly everything; rare decorative symbols are where boxes come from.",
      },
      {
        q: "Can a stylish name get my Free Fire account banned?",
        a: "No — styled names are ordinary text characters, not a modification. What does get reported is impersonation or offensive wording; the styling itself is cosmetic.",
      },
      {
        q: "How do I change my Free Fire name after making one?",
        a: "In-game: profile → your nickname → edit. The change usually costs diamonds, which is why it pays to generate and compare several candidates first — a name generator assembles framed candidates in seconds.",
      },
    ],
    relatedTools: [
      { href: "/game-name-generator/", title: "Game name generator", description: "Frames pre-assembled for short name fields." },
      { href: "/pubg-name-generator/", title: "PUBG name generator", description: "The same ꧁꧂ builds for PUBG & BGMI." },
      { href: "/fancy-numbers/", title: "Fancy numbers", description: "Styled digits for squad numbers and IDs." },
    ],
    appearOn: ["game-name-generator", "pubg-name-generator", "fortnite-name-generator", "cod-name-generator", "discord-fonts", "fancy-numbers"],
  },
  {
    locale: "en",
    slug: "lingojam-alternatives",
    navName: "LingoJam alternatives",
    h1: "LingoJam Alternatives: Fancy Text Tools Compared Honestly",
    title: "LingoJam Alternatives — Fancy Text Tools Compared",
    description:
      "LingoJam still works — but when it's down or too basic for you: honest alternatives compared, symbol libraries, IG-focused tools and live-preview generators.",
    published: "2026-11-08",
    updated: "2026-11-08",
    intro: [
      "LingoJam has been the default answer to \"fancy text generator\" for a decade, and searches for it — and for alternatives to it — are still huge. This page is the honest version of that comparison: what LingoJam does well, where it falls short, and which tool fits which job, including our own.",
      "One fact up front, because it shapes everything: every tool in this category does the same core trick — swapping letters for styled Unicode characters. The differences are in the workflow (live preview vs. translate-a-copy), the extras (symbols, blank characters, favorites) and how well the site holds up.",
    ],
    sections: [
      {
        heading: "Quick answer",
        bullets: [
          "LingoJam still works and is free: a two-box translator — paste left, get a styled list right. No sign-up, familiar, fine for a one-off copy.",
          "Want to see your text rendered in many styles at once, with one-tap copy per card? That is what [our homepage generator](/) does — 180 letter & number styles plus 27 nickname frames, live as you type.",
          `Need single symbols rather than styled words — hearts, stars, arrows, kaomoji? A symbol library beats a text generator: ours is [${symbols.length} symbols](/symbols/) with click-to-copy.`,
          "Want an invisible name or empty bio line? That is a blank-character job, not a font job — see [blank space copy and paste](/blank-space/).",
        ],
      },
      {
        heading: "When LingoJam is the right pick",
        paragraphs: [
          "Credit where due: LingoJam is free, requires no account, and has outlived most of its contemporaries. Its translator layout is genuinely good for one job — rewriting the same sentence into several different styles at once, including translated-style output that no plain generator attempts.",
          "If you know its URL, trust it, and just need a quick copy — there is nothing wrong with using it. Tools in this category are commodities; habit and uptime are legitimate reasons to stay.",
        ],
      },
      {
        heading: "When to reach for an alternative",
        bullets: [
          "Downtime and maintenance: it is a single long-running service, and when it is slow or unreachable there is no fallback on the same site. Every search for \"LingoJam alternative\" is someone hitting exactly this.",
          "No live preview: the translator pattern means typing your text into a box and reading a flat list — you cannot watch the styles render as you type or tap-to-copy straight off a card.",
          "Depth of toolkit: one generator page, no symbol library, no blank-character tool, no glitch cleaner — multi-step decorating means multiple sites.",
          "Language: an English-only interface, while the underlying trick is language-independent — Spanish, Portuguese, Chinese and German users get a localized workflow elsewhere.",
        ],
      },
      {
        heading: "The wider landscape, honestly sorted",
        bullets: [
          "Instagram-branded generators (igfonts, instafonts and cousins): same Unicode swap, packaged for IG bio/name workflows. Convenient branding, same output characters.",
          "Symbol libraries (coolsymbol and similar): the right tool for single characters and kaomoji, not for styling whole words.",
          "Logo and image text makers (cooltext, fontmeme): a different intent entirely — they produce images, not copy-paste text. If your paste target is a bio field, they are the wrong category.",
          "Font download sites (fontspace and friends): real font files for design software. Nothing there can be pasted into a nickname field — different job again.",
        ],
      },
    ],
    faq: [
      {
        q: "Is LingoJam down?",
        a: "It has outages like any single-hosted service, but it has not shut down. If it will not load for you, try again later or use any generator that does the same character swap — the output text is identical technology.",
      },
      {
        q: "Are fancy text generators safe to use?",
        a: "The reputable ones, yes — they run the conversion in your browser and produce ordinary text. Pick tools that do not ask for login or app installs, and be skeptical of any \"generator\" that wants account access to your social profiles.",
      },
      {
        q: "Do all these tools give the same result?",
        a: "For the popular styles — bold, script, bubble, small caps — yes: they map to the same Unicode characters, so output is interchangeable. Toolkits differ in how many exotic styles they include and in what surrounds the generator (symbols, cleaners, guides).",
      },
    ],
    relatedTools: [
      { href: "/cursive-fonts/", title: "Cursive font generator", description: "Live-preview script styles, tap to copy." },
      { href: "/symbols/", title: "Symbols copy and paste", description: `${symbols.length} symbols — hearts, stars, wings, kaomoji.` },
      { href: "/blank-space/", title: "Blank space copy and paste", description: "Invisible characters for empty names and bios." },
    ],
    appearOn: ["cursive-fonts", "symbols", "blank-space"],
  },
  {
    locale: "en",
    slug: "whatsapp-fonts-guide",
    navName: "WhatsApp text guide",
    h1: "WhatsApp Text Tricks: Native Formatting Meets Unicode Fonts",
    title: "WhatsApp Fonts Guide — Native Formatting & Unicode Limits",
    description:
      "WhatsApp has native *bold* and _italic_ codes most people never use — plus where Unicode fonts work: name ~25, About ~139, messages ~65,536. Honest limits.",
    published: "2026-11-08",
    updated: "2026-11-08",
    intro: [
      "Most people who search for a \u201cWhatsApp font changer\u201d never learn that WhatsApp ships with four text formats built in \u2014 bold, italic, strikethrough and monospace \u2014 triggered by nothing more than punctuation. They are codes, not characters: the recipient sees the style, never the asterisk.",
      "Beyond those native codes, styled Unicode characters travel through WhatsApp end to end, because in WhatsApp \u2014 unlike most apps \u2014 the characters ARE the style. This guide maps the native formats first, then exactly where fonts, symbols and blank characters work, with the numbers.",
    ],
    sections: [
      {
        heading: "The four formats WhatsApp ships with",
        bullets: [
          "*bold* \u2014 wrap the word in asterisks: *hello* sends as bold hello.",
          "_italic_ \u2014 underscores on both sides.",
          "~strikethrough~ \u2014 tildes on both sides.",
          "```monospace``` \u2014 three backticks before and after the text; handy for code, IDs and coordinates.",
        ],
        paragraphs: [
          "These are formatting flags, the same idea as bold in a word processor: invisible markup that WhatsApp renders on the receiving end. They work in every chat, group and reply, need no settings, and they survive forwarding.",
          "Everything else people call \u201cWhatsApp fonts\u201d is the second trick \u2014 swapping letters for styled Unicode characters. Unlike the native codes, those are real characters: they count toward length, they survive copy and paste anywhere, and they render even where WhatsApp's own formatting does not (like your profile name).",
        ],
      },
      {
        heading: "Where Unicode fonts actually work",
        bullets: [
          "Profile name: about 25 characters \u2014 styled fonts supported, visible to every chat.",
          "About line: about 139 characters \u2014 supported, shows on your contact card.",
          "Messages: about 65,536 characters \u2014 styles survive the whole way; the characters are the style.",
          "Groups: your name displays per group \u2014 keep it recognizable in work and family groups.",
        ],
      },
      {
        heading: "Symbols and the invisible trick",
        bullets: [
          "Text symbols \u2014 \u2661 \u2605 \u2727 \u2014 render as monochrome glyphs; emoji like \u2764\ufe0f render colored. Both are plain characters and copy the same way.",
          "An invisible name or empty About uses a blank character (the Hangul filler U+3164) \u2014 see the blank space tool; it is one paste, no app.",
          "Restraint scales: thin frames and small caps age better in a contact list you share with family and coworkers than heavy gamer stacks.",
        ],
      },
      {
        heading: "What not to do",
        bullets: [
          "No font apps needed \u2014 anything claiming to \u201cinstall fonts on WhatsApp\u201d is repackaging the same Unicode characters.",
          "Skip zalgo and heavy glitch stacks: screen readers spell them out letter by letter, and old devices draw boxes.",
          "Keep one findable anchor: a styled name does not match search \u2014 leave the plain spelling in a message to yourself or in your About.",
        ],
      },
    ],
    faq: [
      {
        q: "Does WhatsApp have a built-in font changer?",
        a: "Yes \u2014 four formats via punctuation: *bold*, _italic_, ~strikethrough~ and ```monospace```. Everything beyond those is styled Unicode characters, which need no app either \u2014 generate, copy, paste.",
      },
      {
        q: "Why do my fancy fonts show as boxes to some contacts?",
        a: "Their device font lacks the glyph for that character. Popular styles \u2014 script, bold, small caps, thin frames \u2014 render on nearly everything; exotic symbols are where boxes come from.",
      },
      {
        q: "Can I use a styled name on WhatsApp Business?",
        a: "Yes \u2014 the name and About fields work the same. For a business profile keep the styled part subtle and leave the actual business name readable: customers search for the plain spelling.",
      },
      {
        q: 'What font does WhatsApp use?',
        a: "WhatsApp's app UI uses its own system fonts — you cannot change them. What you can change is your text: native codes for messages and Unicode characters for name, About and message content.",
      },
      {
        q: "Do WhatsApp fonts show on the receiver's phone?",
        a: "Native *bold* and friends always render on any receiver. Unicode styles depend on the receiver's fonts: common styles render nearly everywhere, exotic symbols can draw boxes on older devices.",
      },
      {
        q: 'Can I style my WhatsApp status?',
        a: 'Text statuses accept the same native formatting codes as messages. Unicode characters also work in a text status, though photo and video statuses are images — no text styling applies there.',
      },
    ],
    relatedTools: [
      { href: "/whatsapp-fonts/", title: "WhatsApp font generator", description: "Name & About sized styles, limits in view." },
      { href: "/symbols/", title: "Symbols copy and paste", description: `${symbols.length} symbols that render in chats.` },
      { href: "/blank-space/", title: "Blank space copy and paste", description: "Invisible characters for empty names." },
    ],
    appearOn: ["whatsapp-fonts", "symbols", "blank-space"],
  },
  {
    locale: "en",
    slug: "nickname-ideas",
    navName: "Nickname ideas",
    h1: "50 Nickname Ideas \u2014 and the Formulas Behind Them",
    title: "50 Nickname Ideas \u2014 Formulas, Frames & Examples",
    description:
      "Nickname formulas that beat random syllables \u2014 hobby + verb, mains, real-name derivatives, frames ꧁꧂ \u2014 with 50 examples grouped by look, sized for real limits.",
    published: "2026-11-08",
    updated: "2026-11-08",
    intro: [
      "Random syllable generators produce names that fail the friend-test: nobody can pronounce them, nobody remembers them, and six months later you are renaming again. Nicknames that stick come from small formulas applied to something personal \u2014 then dressed with a frame and a font.",
      "This page gives the five formulas first, the dressing rules second, and 50 ready examples grouped by look \u2014 every one sized for real platform limits (6\u201316 in most games, up to 30 on TikTok, 3\u201320 on Roblox). Take one as-is or rebuild it with your own base word.",
    ],
    sections: [
      {
        heading: "Five formulas that produce usable nicknames",
        bullets: [
          "Hobby + verb: PixelRuns, ByteForge, ClayShots \u2014 a thing you do plus an action reads as a person, not a product.",
          "Main + role: AshMain, SupportQueen, IGLShadow \u2014 instant identity in team games.",
          "Real-name derivative: Alexandra \u2192 Xander, Nicholas \u2192 Nick- oto \u2014 personal without exposing your full name.",
          "Adjective + noun: QuietWolf, IronPigeon, SleepyTac \u2014 the adjective does the character work.",
          "Old tag minus numbers: NightWolf92 \u2192 NightWolf \u2014 retire the digits; they are what made it look dated.",
        ],
      },
      {
        heading: "Dress the winner: frames and fonts",
        paragraphs: [
          "The frame does the visual work and costs characters: ꧁꧂ adds 2, \u2661\u2026\u2661 pairs add 2\u20136. A 6\u201312 character field fits ꧁ACE꧂ (7) but not ꧁\u2550 sɴɪᴘᴇʀ \u2550꧂ (12+). Fonts are free by comparison \u2014 swapping letters for bold or small caps adds zero characters \u2014 so the cheap upgrade path is: plain name \u2192 styled font \u2192 light frame, in that order.",
          "The [nickname generator](/nickname-generator/) does all three layers at once and counts characters as you go, which is the fastest way to see what actually fits your target platform's field.",
        ],
      },
      {
        heading: "50 examples, grouped by look",
        bullets: [
          "Gamer frames: ꧁ACE꧂ \u00b7 ꧁\u1d85\u1d49\u1d50\u1d0f\u1d3f꧂ \u00b7 ꧁\u0280\u1d49\u1d05꧂ \u00b7 ꧁\u1d5c\u1d0f\u1d58\u1d48꧂ \u00b7 ꧁\u1d22\u1d07\u1d04꧂ \u00b7 ꧁\u0274\u1d0f\u1d20\u1d00꧂ \u00b7 ꧁\u0262\u029f\u1d00\u0280\u1d07꧂ \u00b7 ꧁\u1d0b\u026a\u0280\u026a\u1d1b\u1d0f꧂ \u00b7 \u0f3a sᴛᴏʀᴍ \u0f3b \u00b7 ꧁\u1d0d\u026as\u1d1b꧂",
          "Clean small caps: \u1d04\u0280\u1d07\u1d21 ᴍᴀɪɴ \u00b7 \u1d18\u0280\u1d0f sɴɪᴘᴇ \u00b7 ʟᴏɴᴇ ᴡᴏʟꜰ \u00b7 ǫᴜɪᴇᴛ sᴛᴏʀᴍ \u00b7 ᴅᴀʀᴋ ᴍᴀᴛᴛᴇʀ \u00b7 ꜰɪɴᴀʟ ʟᴀᴘ \u00b7 ꜰɪʀsᴛ ʙʟᴏᴏᴅ \u00b7 ɴɪɢʜᴛ ᴏᴡʟ \u00b7 ɪʀᴏɴ ᴍᴏᴏɴ \u00b7 ꜱᴏꜰᴛ ʟᴀᴜɴᴄʜ",
          "Bold with accent: ⚡ 𝐒𝐧𝐢𝐩𝐞𝐫 ⚡ \u00b7 ♞ 𝐑𝐨𝐲𝐚𝐥 ♞ \u00b7 ✧ 𝐃𝐚𝐫𝐤 ✧ \u00b7 ★ 𝐀𝐜𝐞 ★ \u00b7 ❖ 𝐕𝐞𝐧𝐨𝐦 ❖ \u00b7 ⚡ 𝐒𝐭𝐨𝐫𝐦 ⚡ \u00b7 ✦ 𝐋𝐮𝐧𝐚 ✦ \u00b7 ♆ 𝐓𝐢𝐝𝐞 ♆ \u00b7 ⚔ 𝐈𝐫𝐨𝐧 ⚔ \u00b7 ✰ 𝐍𝐞𝐨𝐧 ✰",
          "Soft and cute: ♡ milktea ♡ \u00b7 ୨୧ petal ୨୧ \u00b7 ✿ blossom ✿ \u00b7 ♡ softbaby ♡ \u00b7 ୨୧ mochi ୨୧ \u00b7 ✿ june ✿ \u00b7 ♡ cloudnine ♡ \u00b7 ୨୧ berry ୨୧ \u00b7 ✿ peachy ✿ \u00b7 ♡ lullaby ♡",
          "Minimal one-word: ᴠᴏɪᴅ \u00b7 ᴀsʜᴇs \u00b7 ɴᴇʙᴜʟᴀ \u00b7 ᴅʀɪꜰᴛ \u00b7 ᴏɴʏx \u00b7 ᴇᴄʜᴏ \u00b7 ᴢᴇɴ \u00b7 ʀᴜꜱᴛ \u00b7 ꜰᴏɢ \u00b7 ᴀᴛʟᴀꜱ",
        ],
      },
      {
        heading: "The friend-test",
        bullets: [
          "Pronounceable beats clever: if a teammate cannot say it on voice chat, it is a screen name, not a nickname.",
          "Two words maximum: the styled alphabet already adds visual noise; the base name should stay simple.",
          "Search honesty: 𝒮𝓉𝒶𝓇𝓁𝒾𝑔𝒽𝓉 does not match a search for starlight \u2014 keep the @handle plain and a plain spelling somewhere findable.",
          "Never impersonate: styling a pro player's or staff member's name reads as a violation even when the characters differ.",
        ],
      },
    ],
    faq: [
      {
        q: "How long should a nickname be?",
        a: "The sweet spot is 4\u201312 characters: short enough for every field (most games cap 6\u201316, TikTok 30, Instagram ~30), long enough to be pronounceable. Decorations count toward every limit.",
      },
      {
        q: "Are styled nicknames bad for being found?",
        a: "Partly \u2014 search matches exact characters, so styled text breaks name search everywhere. Keep the @handle plain and drop a plain-text spelling in a bio line; the styled version is the display layer.",
      },
      {
        q: "Why not just use a random generator?",
        a: "Random output fails the friend-test \u2014 unpronounceable, unmemorable, replaceable. Formulas produce a base that is yours; the generator's job is the fonts, frames and limits around that base.",
      },
    ],
    relatedTools: [
      { href: "/nickname-generator/", title: "Nickname generator", description: "Frames + fonts with a live counter." },
      { href: "/game-name-generator/", title: "Game name generator", description: "Whitelist-friendly styles for shooters." },
      { href: "/fancy-numbers/", title: "Fancy numbers", description: "Styled digits for squad numbers." },
    ],
    appearOn: ["nickname-generator", "game-name-generator", "fancy-numbers"],
  },

  // 2026-11-17 新增:日韩风格文字指南(P0 缺口,copy-paste 簇日韩词族)。
  // 所有字形示例与 src/lib/text-styles.ts 的 KATAKANA_ROMAJI_MAP / KOREAN_JAMO_MAP / fullwidth transform 一致。
  {
    locale: "en",
    slug: "japanese-korean-style-text",
    navName: "Japanese & Korean style text",
    h1: "Japanese & Korean Style Text: What It Actually Is (and What It Isn't)",
    title: "Japanese & Korean Style Text: What It Is and Isn't",
    description:
      "Katakana transliteration, Hangul look-alikes and fullwidth text: what each engine really does, who can read the output, and where each style survives.",
    published: "2026-11-17",
    updated: "2026-11-17",
    intro: [
      "Type “sakura” into a Japanese font generator and out comes サクラ — real Japanese characters you can paste anywhere text goes. Type the same word into a Korean one and you get ㅅㅏㅋㅜㄹㅏ — something that looks Korean but isn't. Both are called “font generators,” and neither is a font or a translation.",
      "This guide separates the four different things sold under that one label, explains exactly what each engine does to your letters, answers the question almost every competitor dodges — can a Japanese or Korean speaker actually read it? — and maps where each style survives, from Instagram bios to game name fields.",
    ],
    heroImage: {
      src: "/guides/jpkr-styles.png",
      alt: "The input sakura rendered three ways: katakana サクラ, Hangul look-alike ㅅㅏㅋㅜㄹㅏ and fullwidth ｓａｋｕｒａ",
      width: 1200,
      height: 675,
      caption: "One input, three engines. All three outputs are ordinary Unicode characters — text, not images.",
    },
    sections: [
      {
        heading: "Four different things are called a “Japanese font generator”",
        paragraphs: [
          "Search for a Japanese or Korean font generator and you land on pages doing completely different jobs. Picking the right kind first saves more time than comparing features:",
          "The fourth kind exists because “fake Japanese text” has a second meaning: designers use Japanese-looking placeholder text (like Lorem Ipsum), and writers invent fake brand names that merely look Japanese. Those tools generate words; the first kind transforms your own. Everything below is about the first kind — the one that produces copy-paste text.",
        ],
        table: {
          head: ["What you actually want", "What the page gives you", "Example output"],
          rows: [
            ["Styled text for bios, names and chats", "A Unicode character swap — what this guide covers", "サクラ, ｓａｋｕｒａ, ㅅㅏㅋㅜㄹㅏ"],
            ["A real Japanese typeface for design work", "A font file (TTF/OTF) to install", "An image rendered in a brush or mincho font"],
            ["Text as a picture", "A rendered PNG/SVG export", "A downloadable image — works where styled text can't be typed"],
            ["Invented Japanese-sounding words", "A random word generator", "Made-up names for anime brands or game characters"],
          ],
        },
      },
      {
        heading: "What the katakana engine actually does",
        paragraphs: [
          "The Japanese-style row on our [Japanese font generator](/japanese-font-generator/) runs a romaji-to-katakana chart. It reads your word as syllables and spells each one with a real katakana character: sa-ku-ra becomes サクラ, hello becomes ヘルロ. Doubled consonants get the small ッ — sakka becomes サッカ — the same rule written Japanese itself uses for foreign loanwords like スカンク (skunk).",
          "Two boundaries follow from the mechanism. First, it is transliteration, not translation: サクラ spells the sound “sakura,” but typing “hello” gives ヘルロ, a Japanese-readable spelling of an English word — the meaning is still yours, not Japan's. Second, letters with no Japanese sound pass through unchanged: q and x have no katakana syllable of their own, so they stay Latin.",
        ],
      },
      {
        heading: "What the Korean engine actually does — and why it's different",
        paragraphs: [
          "The Korean-style row works nothing like the Japanese one. Instead of spelling sounds, it swaps each Latin letter for a Hangul letter of similar shape: s→ㅅ, a→ㅏ, r→ㄹ, so sarang comes out ㅅㅏㄹㅏㄴㄱ. That string is assembled from real Korean letters (jamo), but it is not a Korean word — a Korean speaker sees loose letters, not 사랑, the actual word for love.",
          "This shape-based swap is honest decoration: nobody can misread it as real Korean, because it isn't readable as Korean at all. If you want your name spelled so a Korean speaker can pronounce it, you need a real transliteration — 사랑 is the spelling of “sarang,” and it comes from Korean spelling rules, not a font generator. Our [Korean font generator](/korean-font-generator/) does the shape look-alike and says so plainly; treat anything claiming to “translate” a name into Korean with suspicion.",
        ],
      },
      {
        heading: "Can Japanese and Korean speakers actually read it?",
        image: {
          src: "/guides/jpkr-readability.png",
          alt: "Readability comparison: katakana ヘルロ can be read aloud, fullwidth ｈｅｌｌｏ is just wide Latin, Hangul look-alike ㅅㅏㄹㅏㄴㄱ is loose letters not 사랑",
          width: 1200,
          height: 675,
          caption: "The three engines read very differently to a native speaker — this is the question most generator pages dodge.",
        },
        paragraphs: [
          "Katakana: yes. A Japanese reader sounds out サクラ as “sakura” exactly as intended — that is what katakana is for; Japan uses it daily for foreign names and brands. Your styled name is not secret code, so don't put anything there you wouldn't say out loud.",
          "Fullwidth text — the ｗｉｄｅ aesthetic style — is also readable: it is your ordinary Latin letters re-drawn wide, borrowed from the same Unicode region as halfwidth katakana, which is why “aesthetic Japanese” and vaporwave text travel together. Anyone literate in English reads ｓａｋｕｒａ without effort; it just looks like it belongs in a Japanese setting.",
          "Hangul look-alikes: no — and that is by construction. ㅅㅏㄹㅏㄴㄱ is a letter-shape costume, not Korean. If readability matters, the only honest route is real spelling in the real script.",
        ],
      },
      {
        heading: "Where each style actually works",
        paragraphs: [
          "Because all three styles are plain Unicode, the rules are the ones that govern every fancy text style: display names and bios take them, @handles and search fields don't. The Japanese-family styles have one extra advantage — kana glyphs ship on virtually every phone and computer, so they are among the least likely styled text to arrive as boxes □. The detailed per-platform rules live in the [name-length limits guide](/learn/name-length-limits/); the short version:",
          "One caveat deserves spelling out before the table: game name fields run on anti-impersonation whitelists that only accept characters the game's own font pack knows, and many refuse kana outright with an “invalid characters” error. That refusal is a save-block, not a ban — test in the actual name field before committing anything permanent.",
        ],
        table: {
          head: ["Field", "Katakana", "Fullwidth", "Hangul shapes"],
          rows: [
            ["Instagram / TikTok display name", "Works", "Works", "Works"],
            ["Instagram / TikTok @handle", "Refused — plain letters only", "Refused", "Refused"],
            ["Discord nickname & server name", "Works", "Works", "Works"],
            ["WhatsApp / Telegram profile name", "Works", "Works", "Works"],
            ["Most shooter & mobile game name fields", "Often refused — whitelist", "Mixed", "Mixed"],
            ["Search, mentions, hashtags", "Mismatch — keep plain spelling somewhere", "Same", "Same"],
          ],
        },
      },
      {
        heading: "The awkward asks, answered honestly",
        bullets: [
          "Vertical Japanese text: real Japanese is traditionally written top-to-bottom, and you can imitate it with one character per line in a bio or multi-line caption. No generator produces “vertical Unicode” — vertical is layout, not characters. (The autocomplete demand for “japanese font generator vertical” is real, but the honest answer is line breaks.)",
          "PNG / image export: some sites render your text into a picture. We don't export images — a picture can't be pasted as a name or bio text anyway. If you need an image (video thumbnail, logo mock), screenshot the rendered text or print-to-PDF from the browser.",
          "Tattoos: do not tattoo generator output. Katakana transliteration is at least phonetically honest, but a permanent mark deserves a real translation checked by a native speaker — generator pages, including ours, are decoration tools.",
          "Does Japanese have spaces? No — written Japanese normally has none, since kanji and kana boundaries make words self-separating. That's why there is no “spaced Japanese” style, and why fullwidth Latin (which does keep letter boundaries) is the practical stand-in for the aesthetic.",
          "What does this Japanese writing say? If you received styled katakana and want it back in Latin, reverse the sound: read each character from the chart and type what you hear — サクラ is sa-ku-ra. Fullwidth text needs no decoding at all; Hangul look-alikes decode letter-by-letter through the same shape map that made them.",
        ],
      },
    ],
    faq: [
      {
        q: "Is this real Japanese?",
        a: "The katakana output uses real katakana characters spelling your word phonetically — サクラ genuinely reads sakura. What it is not: a translation. Your meaning stays whatever you typed; only the spelling changed.",
      },
      {
        q: "Can Google Translate read it back?",
        a: "Katakana often survives a round-trip, because it is real Japanese text spelling a sound — Google Translate may return “sakura” or a phonetic guess. Fullwidth text also translates, since it is ordinary Latin. Hangul look-alikes come back as garbage or not at all: ㅅㅏㄹㅏㄴㄱ is not a Korean word, so there is nothing to translate.",
      },
      {
        q: "Why do some characters show as boxes (□)?",
        a: "Boxes mean the receiving device lacks the glyph. Katakana and fullwidth Latin ship with virtually every modern OS, so they are among the safest styles; rare small kana and some Hangul jamo renderings on very old devices are the usual exceptions. The full recovery guide is in our boxes explainer.",
      },
      {
        q: "Can I use katakana in my Instagram @handle?",
        a: "No — handles allow plain letters, digits, periods and underscores only, in every language we tested. Katakana works in your display name and bio. Keep the handle plain so people can find and mention you, and put a plain-text spelling somewhere searchable.",
      },
      {
        q: "Is a Korean look-alike name offensive to Korean speakers?",
        a: "It reads as decoration, not as a statement — loose jamo aren't words, so there is nothing to misinterpret. The failure is practical, not social: it cannot be read aloud or searched. The same etiquette applies to any script: don't style real religious or national phrases you don't understand.",
      },
      {
        q: "Which style should I pick for a game nickname?",
        a: "Test first, in the actual name field. Katakana is the most likely to survive (real Japanese glyphs, widest device support), fullwidth is close behind, and many games refuse all three. A refusal is a character whitelist, not a penalty — see the game naming guide for whitelist-friendly fallbacks.",
      },
    ],
    relatedTools: [
      { href: "/japanese-font-generator/", title: "Japanese font generator", description: "Romaji to katakana, plus fullwidth rows." },
      { href: "/korean-font-generator/", title: "Korean font generator", description: "Hangul look-alike styles, honestly labeled." },
      { href: "/aesthetic-fonts/", title: "Aesthetic fonts", description: "The vaporwave and fullwidth family." },
    ],
    appearOn: ["japanese-font-generator", "korean-font-generator", "aesthetic-fonts"],
  },
  {
    locale: "en",
    slug: "best-fancy-font-generator",
    navName: "Best fancy font generator",
    h1: "What Makes the Best Fancy Font Generator? A Selection Checklist",
    title: "Best Fancy Font Generator: an Honest Selection Checklist",
    description:
      "What separates a good fancy font generator from a bad one: style depth, live preview, safety, extras and cost — a checklist you can apply to any tool.",
    published: "2026-11-17",
    updated: "2026-11-17",
    intro: [
      "Search \"fancy font generator\" and you get dozens of tools that all claim to be the best. Here is the uncomfortable truth that makes the comparison honest: they all do the same core trick — swapping your letters for styled Unicode characters. The output characters for 𝓼𝓬𝓻𝓲𝓹𝓽 are identical no matter which site produces them.",
      "So \"best\" is not about output. It is about everything around the output: how many styles you can browse, whether you see them live as you type, what happens when you need a symbol or an invisible character, whether the tool is safe and whether it costs anything. This page is the checklist we hold every generator to — including [our own](/).",
    ],
    sections: [
      {
        heading: "The checklist: five things that actually differ",
        table: {
          head: ["Criterion", "Weak tool", "Strong tool"],
          rows: [
            ["Style depth", "10–20 common styles", "150+ styles including decorated frames, fullwidth, small caps"],
            ["Workflow", "Type → click convert → read flat list", "Live preview: every style renders as you type"],
            ["Copying", "Select text manually, no per-style copy", "One-tap copy button on every style card"],
            ["Toolkit breadth", "Generator only — symbols and cleaners live on other sites", "Symbols, blank characters, glitch cleaner on the same site"],
            ["Cost & privacy", "Ad-walls, popups, or a paid tier for basic styles", "Free, no sign-up, conversion runs in your browser"],
          ],
        },
      },
      {
        heading: "Free vs paid: why paying makes no sense here",
        paragraphs: [
          "Fancy text is character substitution — a lookup table from A to 𝔄. There is no server, no rendering engine and no font file involved, so there is nothing meaningful to charge for. Any tool that gates common styles behind a subscription is charging for arithmetic your browser can do for free.",
          "The legitimate costs in this category are hosting and curation — keeping 180 styles organized, maintaining a symbol library, writing honest platform guides. Most established tools (including LingoJam, and every serious competitor) cover that with unobtrusive ads rather than paywalls. If a generator asks for your social account access or an app install, that is the exit signal — the swap needs neither.",
        ],
      },
      {
        heading: "How common tools score against the checklist",
        bullets: [
          "Two-box translators (LingoJam and cousins): honest and free, but the translate-a-copy workflow fails the live-preview and one-tap-copy rows. Fine for a one-off.",
          "Platform-branded generators (igfonts, instafonts): same characters with Instagram packaging; style depth is usually mid, toolkit breadth low.",
          "Symbol libraries (CoolSymbol and similar): win the breadth row for single characters — but they are the wrong category for styling whole words.",
          "AI text-art and image makers: a different intent — they produce pictures you cannot paste into a nickname field. Exclude them from this comparison entirely.",
          "[Our generator](/): 180 letter & number styles plus 27 nickname frames, live preview, one-tap copy, free, no sign-up, conversion local to your browser — the rows above are the reasons we built it that way.",
        ],
      },
      {
        heading: "A 30-second test you can run on any generator",
        bullets: [
          "Type a word and watch: do all styles update as you type (live preview) or only after a button press?",
          "Search the style list for \"fullwidth\" and \"small caps\" — depth test. If both exist, the library is likely curated beyond the top-10 clichés.",
          "Copy a style into a real Instagram bio draft — does it survive? (It should; if not, the tool is producing images or broken characters.)",
          "Open the site's symbol or blank-character page, if it has one. A toolkit beats a lone generator the moment you decorate a second thing.",
          "Check the price: if there is a login wall before you see a single output character, close the tab.",
        ],
      },
    ],
    faq: [
      {
        q: "Which fancy font generator is actually the best?",
        a: "The one whose workflow you like, with enough style depth and a free, no-login experience — because the output characters are identical everywhere. Judge tools on live preview, one-tap copy, toolkit breadth and safety, not on which produces \"better\" bold.",
      },
      {
        q: "Do I need to pay for fancy fonts?",
        a: "No. Fancy text is Unicode character substitution that runs in your browser; there is nothing to license or render server-side. Every reputable generator in this category is free — be suspicious of paywalls, required logins or apps that ask for social account access.",
      },
      {
        q: "Is it safe to use an online font generator?",
        a: "Yes, when the conversion happens client-side and the tool never asks for accounts or installs. Your text never needs to leave the browser to be styled — a generator that requests more than that is overreaching.",
      },
    ],
    relatedTools: [
      { href: "/", title: "Fancy font generator", description: "180 styles + 27 frames, live preview, free." },
      { href: "/symbols/", title: "Symbols copy and paste", description: `${symbols.length} symbols with click-to-copy.` },
      { href: "/blank-space/", title: "Blank space copy and paste", description: "Invisible characters for empty names." },
    ],
    appearOn: ["cursive-fonts", "symbols", "blank-space", "cool-font-generator"],
  },
  {
    locale: "en",
    slug: "fancy-text-copy-and-paste",
    navName: "Copy and paste guide",
    h1: "Fancy Text Copy and Paste: Why It Works Everywhere (and Where It Doesn't)",
    title: "Fancy Text Copy and Paste — How It Works, Where It Breaks",
    description:
      "How copy-paste fancy text works under the hood, why the style survives pasting into Instagram, TikTok, Discord and games, and the few places it genuinely fails.",
    published: "2026-11-17",
    updated: "2026-11-17",
    intro: [
      "The whole appeal of fancy text is one sentence: you copy it here, paste it there, and the style comes along. No font install, no image export, no formatting that the destination can strip. This page explains why that works, which destinations accept it, and the short list of places where pasting styled text genuinely fails.",
      "If you just want the text: [the generator](/) renders 180 styles live — type, tap copy on the card you like, paste anywhere. Everything below is the why.",
    ],
    sections: [
      {
        heading: "Why the style survives the paste",
        paragraphs: [
          "You are not copying a font — you are copying characters. 𝗯𝗼𝗹𝗱 is not the word \"bold\" with formatting applied; it is five entirely different code points from Unicode's mathematical alphanumerics block. When you paste them, the destination receives ordinary text and renders it with whatever glyphs its current font provides.",
          "That is why no app can \"strip\" the style the way it strips bold or color: to remove the style, it would have to rewrite your characters, and none do. It also means the style counts toward character limits — one styled letter is still one character (strike-through and glitch text are exceptions; their invisible combining marks count too).",
        ],
      },
      {
        heading: "Where pasting works — and the exact boundaries",
        table: {
          head: ["Destination", "Styled text", "Watch out for"],
          rows: [
            ["Instagram display name", "Yes", "Styles count toward the ~30-character limit"],
            ["Instagram bio", "Yes", "~150-character limit; keep hashtags plain"],
            ["TikTok nickname & bio", "Yes", "Test exotic frames in the real field"],
            ["Discord nickname & messages", "Yes", "Channel names are slugified — styles only survive in server name, nickname, messages"],
            ["WhatsApp messages", "Yes", "Some older Android WebView render gaps"],
            ["Game nicknames (Roblox, Free Fire…)", "Mixed", "Many games whitelist plain characters; a rejection is a filter, not a ban"],
            ["@handles and hashtags", "No", "Handles allow letters/digits/dots/underscores only; styled hashtags break tag matching"],
          ],
        },
      },
      {
        heading: "The paste failures that are actually device gaps",
        paragraphs: [
          "When a styled character shows as a box (□) after pasting, the copy-paste did not fail — the receiving device's font lacks a glyph for that code point. Rare mathematical styles fail this way more often than script or bold, which have been in platform fonts for two decades. If your audience skews toward older Android devices, prefer the mainstream families.",
          "The second real failure is search: styled characters do not match plain-letter queries, so a styled name cannot be found by typing it normally. Keep one searchable plain-text spelling in your bio, and keep the @handle itself plain — that rule fixes both.",
        ],
      },
      {
        heading: "Copying cleanly: three habits",
        bullets: [
          "Use the per-card copy button on the generator instead of hand-selecting — combining marks (in strike and zalgo styles) are invisible and easy to partially select.",
          "Paste into the destination's plain text field, not into a rich-text box that might auto-link or autocorrect the first characters.",
          "If a game rejects a name, swap the style family (katakana-based and fullwidth survive most whitelists) rather than resubmitting the same one — see the [Free Fire name styles guide](/learn/free-fire-name-styles/).",
        ],
      },
    ],
    faq: [
      {
        q: "Why does fancy text work with copy and paste?",
        a: "Because styled text is real Unicode characters, not formatting. The destination app receives ordinary text and displays it as-is — there is no style layer for it to keep or drop.",
      },
      {
        q: "Can I paste fancy text into Instagram, TikTok and Discord?",
        a: "Yes — display names, nicknames, bios and messages all accept styled Unicode. The exceptions are @handles/hashtags (keep them plain) and Discord channel names (slugified to lowercase).",
      },
      {
        q: "Why do some pasted characters show as boxes?",
        a: "The device you pasted onto lacks a font glyph for those code points. The text itself is intact — pick a more mainstream style family (script, bold, fullwidth) and it will render for virtually all readers.",
      },
    ],
    relatedTools: [
      { href: "/", title: "Fancy text generator", description: "Type, tap copy, paste anywhere — 180 styles." },
      { href: "/small-fonts/", title: "Small text", description: "Subscript/superscript sized letters, tap to copy." },
      { href: "/symbols/", title: "Symbols copy and paste", description: `${symbols.length} single symbols with click-to-copy.` },
    ],
    appearOn: ["cursive-fonts", "small-fonts", "symbols", "bold-fonts"],
  },

  // 2026-11-20 新增:空白字符指南(blog-topics B10,blank space 500k 头词)。
  // 字符行为与 src/lib/blank-space.ts 的 BLANK_KINDS(U+3164/U+2800/U+3000)一致;零宽 U+200B 只作机理对照,不在工具页提供。
  {
    locale: "en",
    slug: "blank-space-copy-paste",
    navName: "Blank space copy & paste",
    h1: "Blank Space Copy and Paste: Which Invisible Character Works Where",
    title: "Blank Space Copy & Paste: Which Character Works Where",
    description:
      "Why one blank pastes fine and another vanishes: the five invisible characters compared, with per-platform recipes and a troubleshooting matrix.",
    published: "2026-11-20",
    updated: "2026-11-20",
    intro: [
      "A “blank space you can copy and paste” is not one character — it is at least five, and they fail in completely different ways. The ordinary space bar character gets stripped by almost every form and chat. The Hangul filler takes a full character position, draws nothing, and is the one that actually holds a blank name. The zero-width space takes no position at all, so it defeats the trick it is usually copied for.",
      "This guide explains the mechanism — why apps trim one blank and keep another — then walks each scenario (blank Instagram bio, empty WhatsApp message, invisible Discord or game name), and finishes with a troubleshooting matrix for the four ways a blank “doesn't work.” Every platform treats these characters by its own rules; nothing here replaces a 10-second test paste into the field you actually care about.",
    ],
    heroImage: {
      src: "/guides/blank-chars.png",
      alt: "Comparison of five blank Unicode characters — space, Hangul filler U+3164, Braille blank U+2800, ideographic space U+3000 and zero-width space U+200B — by width, character class and best use",
      width: 1200,
      height: 675,
      caption: "Five characters that all “look blank.” Only the two full-width invisible ones hold a blank name or an empty message.",
    },
    sections: [
      {
        heading: "Why one blank works and another gets deleted",
        paragraphs: [
          "Apps don't see “a blank” — they see a Unicode code point, and they sort code points into buckets with different rules. The regular space (U+0020) is whitespace, and trimming leading and trailing whitespace is what forms are supposed to do; that is why a space pasted into a name field vanishes on save. The zero-width space (U+200B) is a format control, not content: it occupies no position, so an “empty name” built from it is genuinely empty — many fields refuse it, and it adds nothing to a blank message.",
          "The characters that work take a position but draw nothing. The [Hangul filler](/blank-space/) (U+3164) is classified as a letter, the [Braille blank](/blank-space/) (U+2800) as a symbol, so neither falls under whitespace trimming — the field counts a character, and the screen shows blank. That combination is the entire trick.",
          "One more wrinkle explains the boxes: U+3164 is a letter from the Korean alphabet block. On devices whose font pack has no Korean glyphs it can render as a box □ — harmless in a name field, visible in chat. The Braille blank needs a Braille-capable font for the same reason. Pick by where the text is going, not by which character a random listicle put first.",
        ],
      },
      {
        heading: "Which character to pick, per scenario",
        paragraphs: [
          "The short decision table — the same three characters our [blank space tool](/blank-space/) offers, with the two ordinary-space cases for contrast:",
        ],
        table: {
          head: ["You want…", "Use", "Why"],
          rows: [
            ["Invisible profile or game name", "U+3164, fallback U+2800", "Counts as a letter, draws nothing; Braille is the backup when filtered"],
            ["An empty-looking chat message", "U+3164 or U+2800, try both", "Some clients strip one and keep the other — no universal winner"],
            ["A blank Instagram bio", "U+3164 (bio must not be empty)", "The field validates non-empty; a position-taking blank satisfies it"],
            ["Spacing between styled letters", "U+2800 or U+3000", "Position-taking blanks that survive where plain spaces get collapsed"],
            ["Visible indent in a caption", "U+3000 ideographic space", "It's a real wide space — the point is that people see it"],
          ],
        },
      },
      {
        heading: "The recipes, scenario by scenario",
        paragraphs: [
          "Blank Instagram bio: Instagram refuses an empty bio field, but a single position-taking blank passes validation and renders as nothing. Copy one ㅤ from the [blank space tool](/blank-space/), paste it into the bio, save. To push text down inside the bio (fake line spacing), use a line holding one blank instead of a fully empty line — empty lines can be collapsed, the blank line keeps its height.",
          "Empty WhatsApp / Messenger message: the send button disables on whitespace-only input, but a Braille blank or Hangul filler is not whitespace, so the message sends and shows as an empty bubble. Client behavior differs — some builds strip one of the two characters — so send both variants to yourself first and keep the one that arrived.",
          "Invisible Discord nickname or status: both the nickname field and the custom status accept a position-taking blank, and the display shows nothing where other members see a gap. Mind the field split: a server nickname is separate from your account-wide display name, and channel names are slugified to plain text no matter what you paste.",
          "Invisible game name (Free Fire and similar): paste one Hangul filler — two or three if the field rejects one — and save. Two honesty notes: single-character names created this way are why “name already taken” sometimes persists even for a blank, so try 2–3 fillers; and community reports circulate about games penalizing fully invisible names, but these are unverified — check the game's current naming policy before committing an account you care about.",
        ],
      },
      {
        heading: "Troubleshooting: the four ways a blank “doesn't work”",
        table: {
          head: ["Symptom", "Cause", "Fix"],
          rows: [
            ["Blank vanished after saving", "Field treated it as whitespace and trimmed", "Switch to U+3164 or U+2800 — position-taking, not whitespace"],
            ["Shows as a box □", "Device lacks the glyph (Korean/Braille font missing)", "Display-side only; in names it's harmless, in chat try U+2800 or U+3000"],
            ["“Name already taken” won't clear", "One-blank names collide; some servers dedupe them", "Use 2–3 blanks, or add one styled letter"],
            ["Paste did nothing at all", "Input rejected control characters or the copy missed", "Re-copy from the tool with one tap; check the field's counter incremented"],
          ],
        },
        paragraphs: [
          "A general diagnostic that beats every guess: paste the blank into the same app's message or search box first. If the counter increments or the cursor moves twice, the character survived the paste — the failure is then in the target field's rules, not your clipboard.",
        ],
      },
      {
        heading: "Counting, detecting and cleaning blanks",
        paragraphs: [
          "Every blank that takes a position counts toward character limits — a 20-character run of Hangul fillers is 20 characters toward an Instagram bio's 150. Zero-width characters count too on most platforms, even though they show nothing, which is why a “clean-looking” bio can still be near its limit. The [name-length limits guide](/learn/name-length-limits/) lists the per-field caps.",
          "To see invisible characters in text you already have, paste it into a code-point counter or the [symbol library](/symbols/), where every character is listed with its code point — U+200B and U+3164 stop being mysterious. If a styled nickname came out with stray blanks between letters, regenerating it with the gap setting at zero is faster than hand-deleting invisible characters.",
        ],
      },
    ],
    faq: [
      {
        q: "Is using invisible characters against the rules?",
        a: "No major platform documents a ban on blank characters in names or bios. The realistic risks are practical: some games' anti-impersonation filters refuse characters they don't recognize, and community reports about penalties for fully invisible game names exist but are unverified. Use them for your own profile's presentation, not to impersonate or evade moderation.",
      },
      {
        q: "What is the difference between U+3164 and U+200B?",
        a: "U+3164 takes a full character position and draws nothing; U+200B takes no position at all. Anything that needs the field to be non-empty — a blank name, a sendable empty message — needs U+3164 (or U+2800). U+200B only makes text invisible without adding width, which is a different job.",
      },
      {
        q: "Why did my blank message reach one friend but not another?",
        a: "The sender's app builds and strips characters before sending; the receiver's client decides how to render what arrives. If one contact's app filters the character on their side, try the other blank — that is exactly why the tool offers two.",
      },
      {
        q: "Do blank characters count toward the character limit?",
        a: "Yes — every position-taking blank counts as one character, and even zero-width characters usually count on major platforms. Budget for them like visible letters.",
      },
      {
        q: "Can I get an invisible @handle?",
        a: "No. Handle fields apply the strictest validation everywhere: plain letters, digits, periods, underscores. Invisible characters work in display names and bios, not in handles or search fields.",
      },
      {
        q: "How do I remove invisible characters from text?",
        a: "Paste the text into a code-point viewer to see them, then delete like normal characters — or regenerate the styled text with spacing off so no blanks are inserted in the first place.",
      },
    ],
    relatedTools: [
      { href: "/blank-space/", title: "Blank space tool", description: "Copy U+3164 / U+2800 / U+3000 — 1, 20 or 100 at a time." },
      { href: "/symbols/", title: "Symbol library", description: `${symbols.length} symbols plus invisible characters with code points.` },
      { href: "/game-name-generator/", title: "Game name generator", description: "Whitelist-friendly styles for name fields." },
    ],
    appearOn: ["blank-space", "symbols", "game-name-generator"],
  },
  {
    locale: "en",
    slug: "what-is-a-serif-font",
    navName: "What is a serif",
    h1: "What Is a Serif Font? The Little Feet, Explained",
    title: "What Is a Serif Font? Serif vs Sans, Simply",
    description:
      "Serif fonts explained: the small stroke-ends, the four classic families, when serif beats sans, and how to get serif-style text you can copy and paste.",
    published: "2026-11-22",
    updated: "2026-11-22",
    intro: [
      "A serif font is a font whose letters carry small strokes — feet, tails and caps — at the ends of their main lines. Times New Roman, Garamond and Georgia are serifs; Helvetica and Arial are sans-serifs: \"sans\" is French for without, and they go without the feet.",
      "This page explains what the feet are for, the classic serif families you'll meet in font menus, and the honest answer about when serif actually reads better.",
    ],
    sections: [
      {
        heading: "Where the feet come from",
        paragraphs: [
          "Serifs trace back to Roman stone inscriptions — the capitals carved on monuments like Trajan's Column are the ancestor every serif classification still refers to. The exact origin is debated: the strokes may echo brush marks made before chiseling, or the flaring a chisel leaves at the end of a cut. Either way, the feet were never decoration for its own sake: they guide the eye along the line of text and give each letter a stable base.",
          "That heritage is why serifs read as classic, editorial and trustworthy — newspapers, books, law firms and luxury brands reach for them when they want history on their side.",
        ],
      },
      {
        heading: "The four serif families in every font menu",
        table: {
          head: ["Family", "Look", "Famous examples"],
          rows: [
            ["Old-style", "Calligraphic, angled stress, modest contrast", "Garamond, Baskerville's ancestors, EB Garamond"],
            ["Transitional", "More upright, sharper serifs", "Times New Roman, Georgia"],
            ["Didone (modern)", "Extreme thick-thin contrast, hairline serifs", "Bodoni, Didot — fashion magazines"],
            ["Slab serif", "Rectangular, brick-like serifs", "Roboto Slab, courier types"],
          ],
        },
      },
      {
        heading: "Serif or sans: what actually matters",
        paragraphs: [
          "The old rule — serif for print, sans for screens — has faded: modern screens render both cleanly, and large bodies of research find no consistent readability winner at normal sizes. What survives is convention and context: longform editorial leans serif, app interfaces lean sans, and mixing them well is a design skill, not a law.",
          "One concrete distinction you can see in plain text: Unicode's math letters ship in both flavors. 𝐁 is a serif bold, 𝗕 is a sans bold — the same letter with and without the typographic tradition, which is why style cards on this site label them separately.",
        ],
      },
      {
        heading: "Serif vibes in copy-paste text",
        paragraphs: [
          "Unicode can't reproduce a specific serif like Garamond, but it has moods: script for handwriting elegance, blackletter-style fraktur for old-world weight, small caps for engraved-plate formality. They're lookalikes, not the fonts — right for bios, names and captions, not for print work.",
          "Try them as you read: the [bold pair](/bold-fonts/), the [script family](/cursive-fonts/) and the [gothic set](/gothic-fonts/) each carry the serif-vs-sans labeling on every card.",
        ],
      },
    ],
    faq: [
      {
        q: "What is the difference between serif and sans-serif?",
        a: "The stroke-ends: serifs have small feet and caps at line endings; sans-serifs have plain, uniform stroke ends. It changes the letter's silhouette and the mood — serif reads classic, sans reads modern and neutral.",
      },
      {
        q: "Is Times New Roman a serif font?",
        a: "Yes — a transitional serif, designed in 1931 for The Times of London. Georgia and Garamond are serifs too; Arial, Helvetica and Calibri are the sans side.",
      },
      {
        q: "Which serif style can I copy and paste?",
        a: "The Unicode serif bold (𝐥𝐢𝐤𝐞 𝐭𝐡𝐢𝐬) and small caps are the closest pasteable looks — real serifs like Garamond are font files that only change text on machines where they're installed.",
      },
      {
        q: "Are serif fonts easier to read?",
        a: "Not reliably — studies find no consistent winner at normal screen sizes. Legibility comes more from size, spacing and line length than from the feet. Choose by context and taste, not by rule.",
      },
    ],
    relatedTools: [
      { href: "/bold-fonts/", title: "Bold generator", description: "Serif 𝐁 vs sans 𝗕, side by side." },
      { href: "/cursive-fonts/", title: "Cursive generator", description: "The handwriting end of the family." },
      { href: "/gothic-fonts/", title: "Gothic fonts", description: "Blackletter weight in characters." },
    ],
    appearOn: ["bold-fonts", "cursive-fonts", "gothic-fonts", "elegant-font-generator", "italic-text-generator"],
  },
  {
    locale: "en",
    slug: "how-to-change-font-on-iphone",
    navName: "Fonts on iPhone",
    h1: "How to Change Fonts on iPhone — What Actually Works",
    title: "How to Change Fonts on iPhone — What Actually Works",
    description:
      "iOS has no system-wide font switch — what you can change (text size, bold, per-app fonts), what font apps really do, and where fancy text works.",
    published: "2026-11-22",
    updated: "2026-11-22",
    intro: [
      "The honest answer first: the iPhone has no setting that changes the system font. Every menu, message and app label draws in Apple's own typeface (SF Pro), and iOS offers no built-in way to swap it — the setting people find changes size and weight, not the typeface.",
      "What you can do falls into three buckets: adjust how text renders system-wide, install fonts for apps that support them, and use Unicode text for the places that matter most day to day — bios, names and messages.",
    ],
    sections: [
      {
        heading: "What the Settings actually change",
        bullets: [
          "Display & Brightness → Text Size: drag for bigger or smaller text across most apps.",
          "Accessibility → Display & Text Size → Larger Text: goes bigger than Text Size, with an even-larger option for accessibility sizes.",
          "Accessibility → Display & Text Size → Bold Text: renders the system face heavier — a weight change, still not a new font.",
          "Control Center → Text Size: add a quick size slider for per-app control.",
        ],
      },
      {
        heading: "Fonts inside apps — the real font installs",
        paragraphs: [
          "Apps that let you import fonts do exist: document and design apps (Apple's Pages and Keynote, Microsoft Word, Canva and friends) can install font files and use them inside the document. Those fonts live in the app's document world — they don't reface the operating system.",
          "That's the boundary to remember: a font file changes text only where the app draws it. iMessage, Safari and the home screen will never show your installed font.",
        ],
      },
      {
        heading: "What \"font apps\" in the App Store really do",
        paragraphs: [
          "Most apps ranking for \"change font on iPhone\" are Unicode helpers: they convert your text into styled characters (𝐥𝐢𝐤𝐞 𝐭𝐡𝐢𝐬) that you paste into Instagram, TikTok or WhatsApp — the same thing this site's generator does in a browser, with no app and no install.",
          "The keyboard variants deserve one caution: keyboards with \"Full Access\" can theoretically see everything you type, including passwords. If you only need styled bios and captions, a copy-paste generator avoids that trade entirely.",
        ],
      },
      {
        heading: "Where styled text actually works on iOS",
        paragraphs: [
          "Instagram bios, TikTok names, WhatsApp messages, YouTube channel descriptions — anywhere plain text goes, Unicode styles paste in and stay. The app renders them with its own fonts, so results can vary slightly per device; the live preview matters more than the style's name.",
          "The platforms with the tightest fields have their own pages — start from [Instagram](/instagram-fonts/) or [TikTok](/tiktok-fonts/) if that's your destination.",
        ],
      },
    ],
    faq: [
      {
        q: "Can I change the system font on iPhone?",
        a: "No — iOS ships one system typeface and offers no built-in switch. Settings change size and weight (Bold Text); jailbreak tweaks that swap fonts exist but break the security model and aren't worth it for most people.",
      },
      {
        q: "How do I get fancy fonts in my Instagram bio on iPhone?",
        a: "Generate the styled text in a browser (type once, tap a style, it copies), then paste it into Instagram → Edit profile → Bio. The characters are Unicode, so no app or font install is involved.",
      },
      {
        q: "Are font keyboard apps safe?",
        a: "The styled text itself is harmless — plain characters. The risk sits in permissions: a keyboard granted Full Access can read what you type. Copy-paste from a web generator gives the same result without that permission.",
      },
      {
        q: "Why does styled text look different on my friend's Android?",
        a: "Each device draws Unicode characters with its own fonts. Common styles (bold, small caps) render almost everywhere; rarer ones can arrive as boxes on devices that lack the glyph. Preview on the device you actually use.",
      },
    ],
    relatedTools: [
      { href: "/instagram-fonts/", title: "Instagram fonts", description: "Bio-safe styles, previewed live." },
      { href: "/tiktok-fonts/", title: "TikTok fonts", description: "Name and bio looks that paste in." },
      { href: "/whatsapp-fonts/", title: "WhatsApp fonts", description: "Message styles for iOS chats." },
    ],
    appearOn: ["instagram-fonts", "tiktok-fonts", "whatsapp-fonts", "cool-font-generator"],
  },
  {
    locale: "en",
    slug: "famous-font-lookalikes",
    navName: "Famous font lookalikes",
    h1: "Famous Fonts and Their Copy-Paste Lookalikes",
    title: "Famous Fonts and Their Copy-Paste Lookalikes",
    description:
      "Cinzel, Canela, Anton, Permanent Marker, Calibri, Inter and more — what each famous font is, where you've seen it, and the closest Unicode you can paste.",
    published: "2026-11-22",
    updated: "2026-11-22",
    intro: [
      "Font-trend searches keep spiking — Canela, Cinzel, Anton, Permanent Marker, Calibri, Inter. Most searchers want one of two things: what the font is, or a way to get the look. This page answers both, and is honest about the ceiling: a named font is a licensed file, while what you can paste anywhere is Unicode — a lookalike mood, never the letterforms.",
      "One line per famous font: what it is, where you've seen it, and the closest style on this site.",
    ],
    sections: [
      {
        heading: "The lookup table",
        table: {
          head: ["Font", "Where you've seen it", "Closest pasteable look"],
          rows: [
            ["ITC Benguiat", "The Stranger Things logo", "Upside-down / spaced — see the dedicated generator"],
            ["Cinzel / Trajan", "Movie posters, epic titles", "Small caps ᴛᴇxᴛ — engraved-capitals energy"],
            ["Canela", "Editorial covers, luxury brands", "Script 𝓈𝓉𝓎𝓁𝑒 for the soft-serif mood"],
            ["Anton", "YouTube thumbnails, posters", "Sans bold 𝗧𝗘𝗫𝗧 — condensed impact"],
            ["Permanent Marker", "Casual handwriting memes", "Script / bold script 𝒷𝓊𝓃𝒸𝒽"],
            ["Calibri", "Office documents since 2007", "Sans bold — the neutral-office flavor"],
            ["Inter", "App interfaces, Figma", "Monospace or small caps for the UI feel"],
            ["Pokemon Solid", "Fan logos, thumbnails", "Bold framed names — see the Pokémon page"],
          ],
        },
      },
      {
        heading: "Why a lookalike is the ceiling",
        paragraphs: [
          "A named font is a file with licensed letterforms; Unicode styles are standard characters that render with whatever font each device owns. That's why the same 𝗯𝗼𝗹𝗱 text looks slightly different on your phone and your laptop — you sent characters, not drawings. For bios, usernames and captions that's exactly what you want: it survives copy and paste everywhere.",
          "For design work — a poster, a logo, a thumbnail you export as an image — license the real font instead. Most of the fonts above are free to license: Cinzel, Anton, Permanent Marker and Inter are on Google Fonts; Calibri ships with Office; Canela is commercial.",
        ],
      },
      {
        heading: "Fast routes by look",
        paragraphs: [
          "Poster-weight titles: the [sans and serif bold pair](/bold-fonts/). Elegant editorial: [script](/cursive-fonts/) and the [elegant set](/elegant-font-generator/). Engraved classics: [gothic](/gothic-fonts/) and [medieval](/medieval-fonts/). Screen-icon homages like Stranger Things: the [dedicated generator](/stranger-things-font-generator/).",
        ],
      },
    ],
    faq: [
      {
        q: "What font is used in movie posters like Gladiator?",
        a: "That classical capitals look is Trajan (designed by Carol Twombly, 1989) and its free relative Cinzel — both all-capitals serifs descended from Roman inscriptions. The closest pasteable mood is small caps.",
      },
      {
        q: "Is Calibri still the default Office font?",
        a: "It was from 2007 until Microsoft began rolling a new default set (Aptos) in 2023. Either way, both are sans-serifs — Calibri remains on billions of documents.",
      },
      {
        q: "Why do designers say Inter everywhere?",
        a: "Inter is a free, screen-first sans designed for UI legibility, so it became the default in design tools and startups. Its pasteable cousin is plain small caps or monospace.",
      },
      {
        q: "Can I download these fonts for free?",
        a: "Several: Cinzel, Anton, Permanent Marker and Inter are open fonts on Google Fonts. Canela and ITC Benguiat are commercial licenses. Downloaded fonts change text only where you install and use them — they never travel with pasted text.",
      },
    ],
    relatedTools: [
      { href: "/stranger-things-font-generator/", title: "Stranger Things", description: "The Benguiat mood, pasteable." },
      { href: "/bold-fonts/", title: "Bold generator", description: "Poster weight in characters." },
      { href: "/cursive-fonts/", title: "Cursive generator", description: "Editorial script looks." },
      { href: "/gothic-fonts/", title: "Gothic fonts", description: "Engraved and blackletter moods." },
    ],
    appearOn: ["stranger-things-font-generator", "bold-fonts", "cursive-fonts", "gothic-fonts", "elegant-font-generator", "medieval-fonts", "cool-font-generator"],
  },
  {
    locale: "en",
    slug: "yellow-font-tiktok",
    navName: "Yellow font on TikTok",
    h1: "What Does Yellow Font Mean on TikTok?",
    title: "What Does Yellow Font Mean on TikTok? — Explained",
    description:
      "The yellow font meme on TikTok explained: what it signals, where it started, how creators color captions — and why you can't paste colored text anywhere.",
    published: "2026-11-22",
    updated: "2026-11-22",
    intro: [
      "On TikTok, yellow font means the caption is meant to read as sincere: creators color their on-screen text yellow to signal emotional honesty — real, introspective, unguarded thoughts. Half the time it's used straight; the other half it's used ironically, tagged \"yellow font btw\" under a joke.",
      "This page covers what the signal is, where the trend came from, how creators actually make text yellow (it's a built-in tool, not an app), and why you can't paste yellow-colored text the way you paste fancy fonts.",
    ],
    sections: [
      {
        heading: "The meaning: yellow = sincere (and often ironic)",
        paragraphs: [
          "The convention is known as the yellow font theory: text rendered in yellow frames the caption as vulnerable and genuine — a confession, an unpopular opinion, something you'd only say honestly. It's a self-appointed label, not a platform feature: TikTok doesn't mark sincere posts, creators just pick the color.",
          "Because the label is self-appointed, irony was inevitable. Parody creators attach yellow text to obviously unserious captions — \"yellow font btw\" became a punchline for fake sincerity. If you see yellow on a joke, that's the joke.",
        ],
      },
      {
        heading: "Where the trend started",
        paragraphs: [
          "Per Know Your Meme's entry on the trend, it grew out of late-2025 US TikTok: candid, confessional captions set in yellow went viral, parody accounts followed within weeks, and by December 2025 posts explicitly naming the \"yellow font theory\" were pulling multi-million view counts. The surge is why searches for \"what does yellow font mean on tiktok\" spiked through 2026.",
          "Myths worth retiring: the trend has nothing to do with live-gift badges, TikTok Shop labels or personality-quiz color meanings — those explanations circulate but trace to no source.",
        ],
      },
      {
        heading: "How creators actually make text yellow",
        paragraphs: [
          "It's built in: when you add a text sticker on TikTok, the editor's color palette includes yellow — type the caption, tap the yellow swatch, post. That's the entire mechanism. Nothing is installed and no username setting is involved; the color lives in the sticker, not in your account.",
          "For video captions burned into the edit, creators pick yellow in their editing app the same way — CapCut, the native editor and most alternatives all have the swatch.",
        ],
      },
      {
        heading: "Why you can't paste yellow text",
        paragraphs: [
          "Styled fonts work by swapping letters for styled characters — but no such thing exists for color: Unicode characters carry no color property at all. A caption in 𝐲𝐞𝐥𝐥𝐨𝐰 fancy letters is still white on your screen, because the app, not the character, decides the paint.",
          "The pasteable workaround is emoji accents: 🟡💛✨ read as yellow anywhere and copy like any symbol — pair one with your bio or caption from the [symbol library](/symbols/) and the vibe carries, even where the color can't. For the words themselves, the [TikTok fonts page](/tiktok-fonts/) covers every style that does paste.",
        ],
      },
    ],
    faq: [
      {
        q: "What does yellow font mean on TikTok?",
        a: "By the yellow font theory convention, yellow captions signal sincerity — emotional, honest, introspective thoughts. It's frequently used ironically on jokes, usually tagged \"yellow font btw.\"",
      },
      {
        q: "Who started the yellow font trend?",
        a: "It emerged from late-2025 US TikTok, per Know Your Meme: candid yellow-caption posts went viral, parody accounts mocked the format within weeks, and December 2025 posts naming the \"theory\" hit millions of views.",
      },
      {
        q: "How do I make my caption yellow?",
        a: "Use TikTok's own text tool: add a text sticker, tap the yellow swatch in the color palette, and post. No app, no username setting — the color belongs to the text sticker.",
      },
      {
        q: "Can I paste yellow text into my TikTok bio?",
        a: "No — bios take characters, and characters carry no color. The workaround is yellow emoji accents (🟡💛) plus a styled font if you want extra personality; the text itself will render in the app's default color.",
      },
    ],
    relatedTools: [
      { href: "/tiktok-fonts/", title: "TikTok fonts", description: "Every style that pastes into names and bios." },
      { href: "/symbols/", title: "Symbols to copy", description: "🟡💛✨ yellow accents that copy anywhere." },
    ],
    appearOn: ["tiktok-fonts", "symbols", "instagram-fonts", "blank-space"],
  },
  {
    locale: "en",
    slug: "dyslexia-font",
    navName: "Dyslexia fonts",
    h1: "Dyslexia Fonts: What the Evidence Actually Says",
    title: "Dyslexia Fonts: What the Evidence Actually Says",
    description:
      "Do OpenDyslexic and Dyslexie help reading? What studies found, what guidance recommends instead, and why fancy text works against readability.",
    published: "2026-11-22",
    updated: "2026-11-22",
    intro: [
      "Fonts designed for dyslexic readers — OpenDyslexic, Dyslexie — keep trending in search, promising easier reading through heavier bottoms and wider letterforms. The honest summary of the research: the promises haven't held up in trials, and the tweaks that do help are simpler than a special font.",
      "This page walks through what these fonts are, what studies actually found, what accessibility guidance recommends instead, and where decorative text fits in — mostly, it doesn't.",
    ],
    sections: [
      {
        heading: "The fonts people are searching for",
        paragraphs: [
          "OpenDyslexic is a free, open-licensed typeface released in 2011 by Abbie Gonzalez; Dyslexie is a commercial font from 2008 by Dutch designer Christian Boer, who has dyslexia. Both reshape letters — weighted bottoms, extra spacing, distinct forms — aiming to stop letters from rotating or blurring together.",
          "They're well-made fonts with a huge user base, and trying them costs nothing (OpenDyslexic is free). The catch is what the trials found, not how they look.",
        ],
      },
      {
        heading: "What the studies found",
        paragraphs: [
          "Short version: no reliable reading benefit. An eye-tracking study by Rello and Baeza-Yates found OpenDyslexic did not significantly improve reading time or reduce fixations. A 2018 trial in Annals of Dyslexia titled its result plainly — \"Dyslexie font does not benefit reading in children with or without dyslexia\" — and found children actually preferred Arial; across studies, a reader's own preferred font tends to perform best.",
          "Wikipedia's summary of the field is blunt: no research to date has found a statistically significant beneficial effect on reading for dyslexic readers from any font specifically designed for dyslexia. That doesn't make the fonts harmful — just not the lever people hope for.",
        ],
      },
      {
        heading: "What actually helps",
        paragraphs: [
          "The levers with evidence are typographic, not cosmetic: a 2020 Annals of Dyslexia study found letter and word spacing drives readability — spacing and size beat typeface choice. British Dyslexia Association style guidance, as widely cited, points to familiar sans-serif fonts like Arial, Verdana and Comic Sans.",
          "So the practical recipe is plain: go bigger (larger text sizes), add breathing room (spacing, shorter lines), keep strong contrast, left-align text — and let each reader use whichever familiar font they prefer, since preference itself predicted the best results.",
        ],
      },
      {
        heading: "Where decorative text fits — mostly, it doesn't",
        paragraphs: [
          "Styled Unicode is the opposite of dyslexia-friendly text: unusual letterforms slow decoding for every reader, and screen readers spell styled characters out or skip them. Keep fancy text where it belongs — short names, bios, one-line captions — and never for anything a person needs to actually read.",
          "The same honesty applies to size: shrunken styles like the tiny and small-caps looks are decoration for accents, not for messages. If you style anything, style a label — and leave the reading plain.",
        ],
      },
    ],
    faq: [
      {
        q: "Do dyslexia fonts work?",
        a: "Trials haven't found a reliable benefit: OpenDyslexic showed no significant improvement in eye-tracking studies, and a 2018 Annals of Dyslexia trial found Dyslexie did not benefit reading — participants preferred Arial. Spacing and size have better evidence than any typeface swap.",
      },
      {
        q: "What font is best for dyslexic readers?",
        a: "Familiar sans-serif fonts — Arial, Verdana, Comic Sans are the commonly cited picks in accessibility guidance — and, per the trials, whichever font the reader personally prefers performed best. There's no magic typeface.",
      },
      {
        q: "What helps more than the font?",
        a: "Bigger text, extra letter and word spacing, shorter lines, strong contrast and left alignment — the factors studies actually found driving readability, rather than the typeface itself.",
      },
      {
        q: "Is fancy text bad for dyslexic readers?",
        a: "It works against readability for everyone — unusual letterforms slow decoding, and screen readers handle styled characters poorly. Use styled text only for short decorative labels, and keep anything meant to be read in plain text.",
      },
    ],
    relatedTools: [
      { href: "/bold-fonts/", title: "Bold generator", description: "Weight, not typeface — the lever with evidence." },
    ],
    appearOn: ["bold-fonts", "small-fonts", "tiny-text-generator", "instagram-fonts"],
  },

  // 2026-11-24 新增:coquette/preppy 美学文字指南(blog-topics B9,coquette/preppy 各 50k)。
  // 外部事实引 Wikipedia "Coquette aesthetic" 与 marksimonson.com 官方字体页;风格区分与 style-pages-migration-en.ts 两工具页一致。
  {
    locale: "en",
    slug: "coquette-preppy-aesthetic-text",
    navName: "Coquette & preppy text",
    h1: "Coquette Fonts: What the Aesthetic Is, and What You're Actually Copying",
    title: "Coquette & Preppy Fonts: What They Are, What to Copy",
    description:
      "What the coquette aesthetic is, why there is no official coquette font, the ribbon-and-heart character kit behind it, and how coquette differs from preppy.",
    published: "2026-11-24",
    updated: "2026-11-24",
    intro: [
      "Coquette is the bow-and-lace aesthetic that took over TikTok around 2021 — ribbons, pearls, soft pink, everything gently feminine. Search for a “coquette font” and you find two different products sold under one name: real font files to install, and copy-paste text where script letters get wrapped in ribbon bows like ୨୧ 𝓵𝓲𝓵𝓪 ୨୧. They are unrelated, and almost no page explains the difference.",
      "This guide covers what the aesthetic is (with sources), the font question answered honestly, the character kit that makes the look, and how coquette differs from its neighbors preppy and cute — so you can pick the right one and paste it where it will actually survive.",
    ],
    heroImage: {
      src: "/guides/coquette-vs.png",
      alt: "The name Lila styled three ways: coquette script with ribbon bows, preppy small caps with a heart, and cute bubble capitals",
      width: 1200,
      height: 675,
      caption: "One name, three aesthetics. Every character shown is plain Unicode — no font file involved.",
    },
    sections: [
      {
        heading: "What the coquette aesthetic actually is",
        paragraphs: [
          "Coquette (French for “flirtatious”) is a Gen-Z fashion and decor aesthetic built from sweet, romantic, deliberately girlish elements — lace, ruffles, pastel pink, and above all bows and ribbons. Per Wikipedia's overview, it grew out of early-2010s Tumblr and broke out on TikTok around 2021, drawing on Japanese Lolita fashion and mixing Victorian, Rococo and 1950s touches; Lana Del Rey, Bridgerton and the Barbie wave are its usual pop-culture anchors. Sister aesthetics include balletcore, cottagecore, soft girl and princesscore.",
          "For text, that translates to one recipe: flowing script for the letters, exactly one ribbon-and-bow ornament for the frame. A name like Lila becomes ୨୧ 𝓵𝓲𝓵𝓪 ୨୧. One pair — not a stack: the bow is the tell, and the name should stay the point.",
        ],
      },
      {
        heading: "So what font does coquette use?",
        paragraphs: [
          "Honest answer, in two layers. There IS a typeface named Coquette — designed by Mark Simonson, released in 2001 and expanded in 2017, an upright script (its letterforms stand rather than fully connect, mixing French script proportion with geometric sans structure). It is a commercial font for design work, and it is what Canva templates and font-download sites usually mean.",
          "What social media calls a “coquette font” is not that, and not any font: it is ordinary letters swapped for styled Unicode characters — bold script, with ribbon bows, hearts and flowers pasted around them. Unicode has no coquette style; generators just combine a script alphabet with bow symbols. That is why the text copies and pastes into Instagram and TikTok at all — a real installed font could never travel as text.",
          "So the split is simple: making a graphic, invitation or Canva template → you want the actual Coquette (or a free script font) installed. Naming yourself or dressing up a bio → you want the copy-paste characters, and the [coquette font generator](/coquette-font-generator/) does exactly that in your browser.",
        ],
      },
      {
        heading: "The character kit behind the look",
        paragraphs: [
          "The coquette look is assembled from a small set of characters, all plain Unicode:",
          "Two mechanics matter before you paste. First, every decoration is an extra character: Instagram display names run about 30 characters and Roblox display names about 20, and a name plus a bow pair fits — a name plus three ornament sets usually doesn't. Second, rare glyphs are where boxes come from: the bow digits and 𐙚 have patchy font coverage on older phones, so if a bow shows as □ on your reader's device, the heart and sparkle rows are the safe fallback — the [boxes guide](/learn/why-boxes-appear/) explains why this happens and how to test.",
        ],
        table: {
          head: ["Character", "Name", "Role"],
          rows: [
            ["୨୧", "Ribbon-bow pair (Oriya digits)", "The coquette signature — one pair frames the name"],
            ["౨ৎ", "Ribbon pair variant (Telugu digits)", "Softer single-bow look, popular on Pinterest"],
            ["♡ / ✧", "Plain heart / four-pointed sparkle", "The preppy marks — one, never a row"],
            ["𐙚", "Spy formula sign", "A newer heart-like flourish on TikTok"],
            ["𝜗𝜚", "Mathematical script pair", "A delicate curly bracket frame"],
            ["꒰꒱", "Vertical kana brackets", "Soft brackets, common in Japanese-influenced bios"],
          ],
        },
      },
      {
        heading: "Coquette vs preppy vs cute: pick by the tell",
        paragraphs: [
          "They get searched interchangeably, but the three styles have distinct signatures, and each of our pages commits to one:",
          "Composition advice is the same for all three, and it is where most bios go wrong: keep the base name to one short word, use exactly one ornament pair, and leave the @handle plain. If you want the small-caps preppy look, the [preppy font generator](/preppy-font-generator/) keeps decorations deliberately plain for exactly the Adopt Me name-length reason; for the bow look, the [coquette page](/coquette-font-generator/) wraps only the bold-script row, because the heavier script keeps letters like e, g and o in their proper shapes.",
        ],
        table: {
          head: ["Style", "The look", "The signature ornament", "Where it lives"],
          rows: [
            ["Coquette", "Flowing script, romantic", "Ribbon-bow pair ୨୧", "Instagram names, TikTok, Pinterest-adjacent bios"],
            ["Preppy", "Small caps, tidy, sporty-clean", "One plain heart ♡ or sparkle ✧", "Adopt Me display names, TikTok bios"],
            ["Cute", "Round bubble letters", "None, or a small heart", "Friendly nicknames, chat displays"],
          ],
        },
      },
      {
        heading: "Where the look survives",
        paragraphs: [
          "The platform rules are the usual ones: display names and bios take styled text; usernames and handles don't — Instagram, TikTok and Roblox all keep the handle to plain letters, digits and a few marks. Roblox deserves its own note since “preppy fonts for Adopt Me” is a real search: Adopt Me shows your Roblox display name (about 20 characters, changeable every 7 days per Roblox's support pages), and the username itself can't be styled at all. Paste the styled name into Roblox's own preview and confirm before saving — and keep a plain-text backup, both for accessibility and because game filters can reject emoji hearts first.",
        ],
      },
    ],
    faq: [
      {
        q: "What is dark coquette?",
        a: "A moodier offshoot of the same aesthetic — black replaces pink, lace and bows stay. The character recipe is identical: script letters, one ornament pair, darker or sharper symbols if you want the edge.",
      },
      {
        q: "Is there an official coquette font?",
        a: "There is a commercial typeface named Coquette (Mark Simonson, 2001/2017), used in design tools. For Instagram, TikTok and game names there is no official font at all — the “coquette font” you copy is styled Unicode text, not an installed font.",
      },
      {
        q: "Why does my bow show as a box?",
        a: "The bow characters ୨୧ are digits borrowed from the Oriya script, and 𐙚 is rare — some phones lack the glyphs. Switch to ♡ or ✧, which ship almost everywhere; nothing was lost in the copy.",
      },
      {
        q: "Can I put a coquette name in my username?",
        a: "No. Handles on Instagram, TikTok and Roblox accept plain letters, digits, periods and underscores only. The styled name goes in the display name or bio, and you keep the handle plain so people can find you.",
      },
      {
        q: "How do I get coquette fonts on Canva?",
        a: "In Canva you want real fonts, not Unicode: search Coquette (the Mark Simonson face, if your plan includes it) or free delicate scripts and dainty serifs. That path makes graphics; only the Unicode route makes text that pastes into a bio.",
      },
      {
        q: "Is coquette still popular, or should I use preppy?",
        a: "Search interest in both has cooled from their 2023–2024 peaks, but both remain common on TikTok and in game names — and they read differently, so the choice is stylistic, not trend-chasing: bows for romantic, small caps with one heart for tidy.",
      },
    ],
    relatedTools: [
      { href: "/coquette-font-generator/", title: "Coquette generator", description: "Bold script with the ୨୧ ribbon-bow pair." },
      { href: "/preppy-font-generator/", title: "Preppy generator", description: "Small caps with one tidy heart ♡." },
      { href: "/symbols/", title: "Symbol library", description: "388 symbols — bows, hearts and sparkles included." },
    ],
    appearOn: ["coquette-font-generator", "preppy-font-generator", "cute-fonts", "heart-font-generator"],
  },

  // 2026-12-02 新增:Roblox display name 指南(11-24 研究裁决:display name 词 SERP Pinterest 占前 2,官方文档+视频主导,无一站式图文对比页)。
  // 官方事实(免费改/7 天冷却/可重名/违规重置/日文 beta)引 Roblox 支持文章 4401938870292 与 203313130;1000 Robux 数值标注二手来源。
  {
    locale: "en",
    slug: "roblox-display-name-guide",
    navName: "Roblox display names",
    h1: "Roblox Display Names: Rules, What's Allowed, and How to Pick One",
    title: "Roblox Display Names: Rules, Symbols, and Ideas",
    description:
      "Display name vs username in Roblox: what the 7-day rule really means, what spaces and symbols pass, and how filters treat styled text.",
    published: "2026-12-02",
    updated: "2026-12-02",
    intro: [
      "Every Roblox account carries two names: the username you log in with, and the display name everyone else sees. They run on completely different rules — the display name is free to change but locks for a week after each change; the username is permanent-ish but costs Robux. Almost all the confusion around “changing my Roblox name” comes from mixing the two up.",
      "This guide separates the rulebooks, answers the 7-day question honestly, covers what display names can actually contain (spaces, symbols, styled text, Japanese characters in beta), and gives a naming recipe built for the 20-character box — so you don't burn your one change a week on a name the filter resets.",
    ],
    heroImage: {
      src: "/guides/roblox-dn-vs.png",
      alt: "Comparison table of Roblox display name and username rules — duplicates, change cost, cooldown, spaces and filter risk",
      width: 1200,
      height: 675,
      caption: "Two names, two rulebooks — per Roblox's own support pages. Styling lives in the display name; the username stays plain.",
    },
    sections: [
      {
        heading: "Display name vs username: the rulebook",
        paragraphs: [
          "The username is your account's identifier: it is unique across all of Roblox, it is what you log in with, and Roblox's support pages note that previous usernames can still surface through People search after you change. Changing it costs Robux each time — widely cited at around 1,000, but check the current price in the app before budgeting. It takes plain characters only: letters, digits and a single underscore, no spaces.",
          "The display name is the face. Per Roblox's own support pages: it is free to change, other players are allowed to have the same one, and it can only be changed once every 7 days. It also carries the filter risk in the other direction — if Roblox's moderation decides a display name breaks the community standards, it gets reset back to your username, no Robux refunded because none was spent, but your week is gone.",
          "The practical consequence: experiments belong in the display name, not the username. A styled name you might get tired of, a seasonal joke, a clan tag — display name, where the worst case is a free revert after a week. The username should be the plain, findable, never-changing layer.",
          "One caveat on size: Roblox doesn't publish an exact display-name cap; existing names run 3–20 characters, which is why this guide says “about 20.” Budget decorations against 20 and you will always fit.",
        ],
      },
      {
        heading: "The 7-day rule, honestly",
        paragraphs: [
          "The cooldown is exactly what the support page says: one display name change, then a 7-day wait. There is no bypass — no setting, no trick, and nothing to pay; the “change it before 7 days” searches come from players hoping otherwise. What you can control is not wasting the change:",
        ],
        bullets: [
          "Decide in Roblox's own edit screen, where the live preview shows the real result — not in a generator tab.",
          "Check the character count before saving: display names run about 20 characters, and decorations count.",
          "Save your previous name somewhere — reverting is a full change, and it starts its own 7-day clock.",
          "If the new name violates the standards, moderation resets it — a week lost plus the reset. One test paste before saving is cheaper.",
        ],
      },
      {
        heading: "What a display name can contain",
        paragraphs: [
          "Spaces: yes — the single biggest functional difference from usernames, which allow an underscore only. That is why “display name space copy and paste” is a real search: a name like Luna Star reads as two words on your profile. The invisible variants live on a different page: position-taking blanks like the [Hangul filler](/blank-space/) paste into other platforms' fields, but Roblox validates display names against its own character rules, and whether an invisible character passes its filter is not something any list can promise — paste a test and look at the preview before committing the change.",
          "Symbols and styled text: this is where Roblox is stricter than Instagram or TikTok. Display names go through Roblox's text filter continuously, and names outside the allowed character set get refused at save — or accepted and reset later. Community lists of “symbols that work” circulate and age quickly, because the filter is Roblox's to change; treat any fixed list, including older ones, as unverified. The durable strategy: keep the base name plain letters and digits, and put styling where Roblox can't touch it — group names, game descriptions, or games like Adopt Me that render your display name as-is.",
          "Japanese characters: Roblox's support pages note Japanese character support is in beta for display names. Real kana from the [Japanese generator](/japanese-font-generator/) may therefore save where Fraktur fails — it is still subject to the same filter and the same reset risk, so the test-first rule applies double.",
        ],
      },
      {
        heading: "A naming recipe built for the 20-character box",
        paragraphs: [
          "Listicles of 300 display names solve the wrong problem — duplicates are allowed, so the name being “taken” is never the issue; fitting the box and surviving the filter is. The formulas from our [nickname guide](/learn/nickname-ideas/) compress well:",
          "If you want the styled look for the display name itself, generate it in the [Roblox name generator](/roblox-name-generator/) — it biases toward styles that survive strict fields — and confirm the result in Roblox's preview before saving. Games that show your display name, like Adopt Me, run their own extra filters, which is why the preppy look there stays deliberately plain.",
        ],
        table: {
          head: ["Formula", "Example", "Fits 20 chars?"],
          rows: [
            ["Name + title", "Luna the Builder", "Yes, room to spare"],
            ["Two short words", "Mint Cloud", "Yes — reads as a phrase"],
            ["Name + number tag", "Riko404", "Yes, very short"],
            ["Adjective + noun", "SleepyKnight", "Yes, no space needed"],
            ["Aesthetic one-word + symbol", "୨୧ Luna Blossom", "Only if the symbol stays 1–2 chars"],
          ],
        },
      },
    ],
    faq: [
      {
        q: "Can I change my display name before 7 days?",
        a: "No. Roblox's support pages state one change per 7 days, with no bypass. Plan the change in Roblox's own preview screen, and keep your previous name saved — reverting counts as a new change with its own cooldown.",
      },
      {
        q: "Does changing a display name cost Robux?",
        a: "No — display name changes are free. Only username changes cost Robux, and they are a different field with different rules.",
      },
      {
        q: "Can two players have the same display name?",
        a: "Yes. Roblox allows duplicate display names; only usernames are unique. That is why the search for a “not taken” display name is solving a non-problem — fit and filter survival are the real constraints.",
      },
      {
        q: "What symbols are allowed in a Roblox display name?",
        a: "Roblox validates display names against its own character rules and filters them continuously; fixed community lists of “working symbols” age quickly because the filter is Roblox's to change. The reliable core is spaces plus plain letters and digits; treat anything exotic as test-first, and expect a violation to reset the name to your username.",
      },
      {
        q: "Why did my display name reset itself?",
        a: "Moderation. Display names that end up violating the community standards get reverted to your username automatically — Roblox notes names go through continuous filtering even after saving. Nothing was charged, but the 7-day clock still applies to your next change.",
      },
      {
        q: "Can I use fancy fonts in my Roblox username?",
        a: "No — usernames accept plain letters, digits and one underscore only. Styled Unicode text belongs in the display name, and even there Roblox's filter is stricter than Instagram's, so test the exact string in Roblox's own preview.",
      },
    ],
    relatedTools: [
      { href: "/roblox-name-generator/", title: "Roblox name generator", description: "Styles biased toward strict name fields." },
      { href: "/blank-space/", title: "Blank space tool", description: "Invisible-width characters, per-character facts." },
      { href: "/symbols/", title: "Symbol library", description: "388 symbols with code points — test one at a time." },
    ],
    appearOn: ["roblox-name-generator", "game-name-generator", "preppy-font-generator"],
  },
];
