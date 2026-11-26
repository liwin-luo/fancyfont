// 工具页(符号库 / 空白字符)的英文文案。这两个页面从旧站迁移,首版仅英文;
// 本地化时再拆成按 locale 的 Record 结构。

import type { PageMeta } from "../i18n";
// 符号页 TDK 里的数量从库数据动态取,扩容不再过期(与首页同规矩)。
import { symbols } from "../symbols-data";

export interface ToolCopy {
  meta: PageMeta;
  h1: string;
  intro: string;
  stepsHeading: string;
  steps: string[];
  aboutHeading: string;
  about: string[];
  /** 符号页:分类锚点区(可选,空白页无)。 */
  categoriesHeading?: string;
  categoriesIntro?: string;
  categoryNotes?: Record<string, string>;
  /** 符号页:组合装饰分区(可选)。 */
  combosHeading?: string;
  combosIntro?: string;
  comboGroups?: { label: string; note: string; ids: string[] }[];
  /** 空白页:码点对比表(可选,符号页无)。 */
  table?: {
    heading: string;
    intro: string;
    columns: string[];
    rows: string[][];
  };
  faqHeading: string;
  faq: { q: string; a: string }[];
  related: { href: string; title: string; description: string }[];
}

export const symbolsEn: ToolCopy = {
  meta: {
    title: `Text Symbols & Cool Symbols — Copy and Paste (${symbols.length})`,
    description: `Copy and paste ${symbols.length} text symbols: hearts, stars, crowns, arrows, kaomoji and cool decorative symbols for names, bios and messages. Click to copy. Free.`,
  },
  h1: "Symbols to Copy and Paste",
  intro:
    "Browse the symbol library — hearts, stars, arrows, crowns, wings, kaomoji and more. Search by name, click any symbol to copy it, then paste it into your name, bio or message. No sign-up needed.",
  stepsHeading: "How to use it",
  steps: [
    "Search by name — like “star” or “crown” — or browse a category.",
    "Click a symbol to copy it instantly.",
    "Paste it into your name, bio or message.",
  ],
  aboutHeading: "About the collection",
  about: [
    "Every symbol here is a standard Unicode character, so it copies as plain text and travels with your message. The collection spans categories like hearts, stars, arrows, crowns, flowers, wings & bows, brackets, lines & borders, faces, music & vibes and invisible characters.",
    "The decorative combos are ready-made pairs of symbols and lines — handy as dividers in bios or around a nickname you have already styled. This page does not restyle letters; to change A–Z, use the fancy text generator.",
  ],
  categoriesHeading: "Browse symbols by category",
  categoriesIntro:
    "Every category in the library, with a few samples from each. Open a category to see all of its symbols in the tool above.",
  categoryNotes: {
    hearts: "Heart suits, colored heart emoji and decorative hearts like ❥ — the most-pasted family in bios and couple names.",
    stars: "Filled, outlined and sparkling stars for accents and dividers.",
    arrows: "Simple, ornamental and feather-style arrows for pointing and decorating.",
    crowns: "King, queen and prince crowns for gamer tags and prestige names.",
    flowers: "Roses, cherry blossoms and abstract blooms for soft, cute looks.",
    wings: "Wings, bows and angel-style pairs that frame a name from both sides.",
    brackets: "Corner brackets and frames like 【 】and ꧁ ꧂ to wrap a nickname.",
    lines: "Horizontal dividers and borders to separate bio sections.",
    faces: "Small text faces built from punctuation.",
    kaomoji: "Full Japanese-style emoticons (shrug, sparkle, sadness and more).",
    vibes: "Music notes, moons, sparkles and other mood markers.",
    checks: "Check marks and crosses for lists, votes and yes/no chips.",
    math: "Plus, minus, multiplication and comparison signs that double as decorations.",
    greek: "Greek letters often read as “aesthetic” or mystical letters.",
    currency: "Currency signs used as stylized letters in names.",
    numbers: "Circled, parenthesized and Roman numerals for lists and badges.",
    dots: "Bullet points, diamonds and geometric marks.",
    invisible: "Zero-width characters — they occupy a position but draw nothing.",
  },
  combosHeading: "Ready-made symbol combos",
  combosIntro:
    "Prebuilt pairs, dividers and frames copied as one piece. They are plain text too — paste them around a nickname you already styled.",
  comboGroups: [
    {
      label: "Aesthetic accents",
      note: "Short sparkle trails for bios and captions.",
      ids: ["combo-sparkle-accent", "combo-aesthetic-mist", "combo-magic-trail", "combo-cute-row"],
    },
    {
      label: "Dividers",
      note: "One-line separators between bio sections or list rows.",
      ids: ["combo-star-divider", "combo-bold-divider", "combo-moon-line", "combo-star-thread"],
    },
    {
      label: "Borders & waves",
      note: "Repeating patterns that frame a whole line.",
      ids: ["combo-stripe-wave", "combo-zigzag", "combo-curly-wave", "combo-curly-wave-r"],
    },
    {
      label: "Arrows",
      note: "Directional runs for pointing at links or names.",
      ids: ["combo-arrow-burst", "combo-arrow-burst-r"],
    },
    {
      label: "Dark & gothic",
      note: "Crosses, skulls and moons in the blackletter spirit — the same family the dark font generator decorates with.",
      ids: ["combo-goth-cross", "combo-goth-skull-line", "combo-goth-moon-pair", "combo-goth-frame"],
    },
    {
      label: "Cute & soft",
      note: "Hearts and flowers for gentle profiles.",
      ids: ["combo-cute-hearts", "combo-cute-flower-row", "combo-cute-bow-pair"],
    },
  ],
  faqHeading: "Frequently asked questions",
  faq: [
    {
      q: "How do I copy a symbol?",
      a: "Click or tap the symbol once — you will see a short “copied” confirmation. Then paste it wherever you need it.",
    },
    {
      q: "Why does the symbol look different after pasting?",
      a: "Every app draws symbols with its own fonts, so the same character can look slightly different — bolder, thinner or colorful — depending on where you paste it. The character itself stays the same.",
    },
    {
      q: "Can I use these symbols in my username or bio?",
      a: "Most bios, display names and messages accept them freely. Usernames are usually more restricted — many platforms only allow letters, digits and underscores there. Test in the app before you commit.",
    },
    {
      q: "Are these symbols free to use?",
      a: "Yes. They are standard Unicode characters — plain text that belongs to everyone. No app, brand or license owns a symbol, so you can use them in names, bios, messages and designs.",
    },
    {
      q: "What are the decorative combos for?",
      a: "They are ready-made frames and dividers — lines, borders and symbol pairs. Put one around a nickname you already styled, or drop a divider between sections of a bio or profile.",
    },
    {
      q: "Why isn't there a key for these on my keyboard?",
      a: "A standard keyboard only covers letters, digits and a little punctuation. Symbols live across thousands of Unicode blocks, so copy and paste is the practical way to use them.",
    },
  ],
  related: [
    {
      href: "/blank-space/",
      title: "Blank Space Copy and Paste",
      description: "Copy a run of invisible-width blanks, or place that blank between fancy letters.",
    },
    {
      href: "/game-name-generator/",
      title: "Game Name Generator",
      description: "Combine your name with symbols and styles in one tap.",
    },
    {
      href: "/cursive-fonts/",
      title: "Cursive Font Generator",
      description: "Turn plain text into flowing script styles.",
    },
  ],
};

export const blankSpaceEn: ToolCopy = {
  meta: {
    title: "Blank Space Copy and Paste — Invisible Characters",
    description:
      "Copy a Hangul filler (U+3164), Braille blank (U+2800) or ideographic space (U+3000): one, a line of 20, or a block of 100 — or 0–5 blanks between letters.",
  },
  h1: "Blank Space Copy and Paste",
  intro:
    "Pick one blank character and copy it, or place that same blank between letters in any of the fancy Unicode styles. No sign-up.",
  stepsHeading: "How to use it",
  steps: [
    "Choose Hangul filler, Braille blank or ideographic space.",
    "Copy 1, 20 or 100 of that character.",
    "To space out fancy letters, type a name, set the gap from 0 to 5, and copy a style. The count includes the blanks.",
  ],
  aboutHeading: "What gets copied",
  about: [
    "Hangul filler is U+3164, Braille blank is U+2800 and ideographic space is U+3000. Each one takes a character position. Hangul filler and Braille blank draw nothing; ideographic space is a wide space.",
    "Fancy letters are the same Unicode styles as the fancy text generator. The style is applied first; the blank is then inserted between grapheme clusters, so a strikethrough or glitch mark stays on its letter.",
    "With the gap at 0, the line matches that style and keeps the spaces you typed. Above 0, those spaces are removed and the selected blank is used for every gap.",
    "People also use these blanks to send a message that looks empty in chat apps. Whether a given app accepts a particular blank is up to that app and is not tested here — copy one and send it to yourself in that app first.",
  ],
  table: {
    heading: "The three blank characters compared",
    intro:
      "All three occupy one character position, but they come from different scripts and behave differently across apps. None is tested on any platform here — always paste a test into the target app first.",
    columns: ["Character", "Unicode", "Width when displayed", "Typical use"],
    rows: [
      ["Hangul filler", "U+3164", "Draws nothing (blank)", "Blank nicknames and empty chat messages — the most widely accepted blank"],
      ["Braille blank", "U+2800", "Draws nothing (blank)", "Alternative blank when an app filters the Hangul filler"],
      ["Ideographic space", "U+3000", "One wide space", "Visible spacing between letters and words"],
    ],
  },
  faqHeading: "Frequently asked questions",
  faq: [
    {
      q: "Why does the box look empty?",
      a: "These characters draw blank. The border shows where the 20-character line is. The buttons copy the real character — 1, 20 or 100 of them.",
    },
    {
      q: "What does the number on each style mean?",
      a: "It counts Unicode code points. Bold “Luna” with 3 blanks between the letters is 13. A strikethrough or glitch mark is its own character, so those rows are longer.",
    },
    {
      q: "Where are zero-width characters?",
      a: "They stay in the invisible category of the symbol library. This page does not insert them: repeating a zero-width character still takes no space, and between letters it can change how marks or emoji display.",
    },
    {
      q: "Can I send a blank message with these?",
      a: "People use them for that in chat apps. Whether WhatsApp, Messenger or any other app accepts a particular blank is up to that app and is not tested here — copy the blank and send it to yourself in that app first.",
    },
    {
      q: "Can I make an invisible name on TikTok, Discord or Instagram?",
      a: "Often yes. Replace your whole display name with one blank character, save, and check the app's own preview. Some apps accept a blank name; others strip it on save or reject it — the rules change, so test in the app you are styling.",
    },
    {
      q: "Why was my invisible name rejected?",
      a: "Blank-only names are a common thing for apps to filter. Try the Hangul filler (U+3164) first — it is the most widely accepted — or keep one real letter and pad with blanks. If the app removes it, there is no workaround; the rule is theirs.",
    },
  ],
  related: [
    {
      href: "/symbols/",
      title: "Symbols to Copy and Paste",
      description: "Hearts, stars, crowns, wings, kaomoji and invisible characters in one library.",
    },
    {
      href: "/cursive-fonts/",
      title: "Cursive Font Generator",
      description: "Turn plain text into flowing script styles.",
    },
    {
      href: "/zalgo-text/",
      title: "Glitch Text Generator",
      description: "Cursed Zalgo text in three intensities, plus a cleaner.",
    },
  ],
};

export const fancyTextEditorEn: ToolCopy = {
  meta: {
    title: "Fancy Text Editor — Mix Fonts & Emoji, Copy & Paste",
    description:
      "Mix fancy fonts in one text: script, bold, gothic, upside down, strike-through and emoji, word by word. Free browser editor — copy the result anywhere.",
  },
  h1: "Fancy Text Editor",
  intro:
    "Generators apply one style to everything. This editor goes further: split your text into blocks, give each block its own font style, sprinkle emoji between words, and copy the mixed result as plain text. Fancy letters that keyboards cannot type are one click away in the style palette — no font files, everything runs in your browser.",
  stepsHeading: "How to use the editor",
  steps: [
    "Type in the blocks — each block is a piece of your text with its own style.",
    "Click a block, then pick a style from the palette: script, bold, gothic, circled, upside down, strike-through and more.",
    "Tap an emoji to append it to the active block, and use the arrows to reorder blocks.",
    "Watch the preview update live, check the character count, then copy the whole thing in one tap.",
  ],
  aboutHeading: "What the editor can and can't do",
  about: [
    "Every block carries its own style, and styles stack with emoji however you like — a script greeting, a bold name, an upside-down punchline in one string. Strike-through, underline and glitch effects work block by block: the engine attaches their marks to each character in that block, which is why the character count can grow beyond what you typed.",
    "One honest limit: styles transform plain letters. If you paste already-styled characters into a block, they pass through untouched — you can delete them or add new letters around them, but a script letter cannot be re-transformed into a gothic one. For a whole-phrase single style, the style generators above the footer do it in one click.",
  ],
  faqHeading: "Frequently asked questions",
  faq: [
    {
      q: "How is this different from the font generators?",
      a: "Generators apply one style to all of your text. The editor mixes styles inside one string — word by word or letter by letter — and adds emoji wherever you want.",
    },
    {
      q: "Can I edit fancy text I already copied?",
      a: "Yes — paste it into a block. The styled characters are ordinary text: delete them, retype around them, and use the style palette to insert new fancy letters. The pasted characters keep their original look.",
    },
    {
      q: "Where does the mixed text work?",
      a: "Anywhere plain text is accepted — Instagram bios and captions, WhatsApp messages, Discord names, X posts. Mixed styles follow the same rendering rules as any Unicode text: some strict game fields reject them, and very old devices may draw boxes.",
    },
    {
      q: "Why did my character count go up so much?",
      a: "Strike-through, underline and glitch styles attach invisible combining marks to every character, and emoji count as two units on many platforms. The counter shows the real length your target platform will measure.",
    },
    {
      q: "Is there a limit to how long my text can be?",
      a: "The editor itself allows 80 characters per block and as many blocks as you need. Your destination platform is the real limit — bios and names have their own caps, so the live counter helps you stay inside them.",
    },
  ],
  related: [
    {
      href: "/symbols/",
      title: "Text Symbols Library",
      description: "Hundreds of characters organized by category, one-tap copy.",
    },
    {
      href: "/cursive-fonts/",
      title: "Cursive Font Generator",
      description: "Apply one script style to a whole phrase in one click.",
    },
    {
      href: "/zalgo-text/",
      title: "Zalgo Text Generator",
      description: "Three glitch intensities plus a one-tap cleaner.",
    },
    {
      href: "/blank-space/",
      title: "Blank Space Copy & Paste",
      description: "Invisible characters for empty names and clean line breaks.",
    },
  ],
};
