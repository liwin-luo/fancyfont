// Gap pages: dedicated pages for keyword families with 50k+ demand but no
// page (keyword-clusters analysis 2026-11, content-gaps.md P0). English-only
// first version, same pattern as the migration landing pages.

import type { Locale } from "../i18n";
import type { StylePageCopy } from "../style-pages";

export const stylePagesGapEn: Record<string, { [L in Locale]?: StylePageCopy }> = {
  "superscript-subscript-generator": {
    en: {
      navName: "Superscript",
      h1: "Superscript & Subscript Generator",
      title: "Superscript & Subscript Generator — Small Raised Text",
      description:
        "Type x2 and get ˣ² — fancy superscript and subscript letters for math notes, chemistry and bios. Live preview, copy in one tap, notes on missing glyphs.",
      intro: [
        "Type x2 below and the superscript version ˣ² appears on the card — raised letters, lowered letters, no formatting attached. Tap to copy and paste it into a note, a bio, a homework doc or a chat message.",
        "These are real Unicode characters, not a font: the small raised ˣ and the small lowered ₂ each have their own code point. That is why they survive copy and paste everywhere — and why a few rare letters simply do not exist and stay normal-size, which we mark instead of hiding.",
      ],
      steps: [
        "Type the letter or formula fragment you need in the box.",
        "Compare the superscript row ˣ² with the subscript row ₓ₂ on the cards.",
        "Tap the card that fits — it copies instantly.",
        "Paste into your note, bio or message and check the glyphs all drew.",
      ],
      about: {
        heading: "How raised and lowered letters work",
        paragraphs: [
          "Unicode ships a small set of raised and lowered Latin letters scattered across legacy blocks — phonetic extensions, superscript digits and a handful of others. A generator swaps each normal letter for the raised or lowered character at the same position, so order, length and case stay identical.",
          "Coverage is the honest caveat: every digit and most lowercase letters have a raised form, but the full uppercase alphabet does not — W in particular has no superscript glyph in Unicode. Where a glyph is missing, the letter stays normal-size rather than silently changing your text into something else.",
        ],
      },
      faq: [
        {
          q: "Why do some letters stay normal-size?",
          a: "Unicode simply has no raised or lowered glyph for every letter — superscript W, for example, does not exist. The generator keeps the original character instead of faking it, so your text stays honest and editable.",
        },
        {
          q: "Is x² here the same as the ² on my keyboard?",
          a: "The ² key inserts one ready-made superscript digit — fine for digits, useless for letters. This page converts whole words letter by letter, so ˢᵘᵖᵉʳˢᶜʳⁱᵖᵗ is possible, not just ¹²³.",
        },
        {
          q: "Where can I paste raised and lowered text?",
          a: "Almost anywhere plain text goes — notes apps, bios, chats, document titles. Code editors and terminals usually render them too. When an app lacks the glyph you get a box, same as any rare character.",
        },
        {
          q: "Does superscript text help with SEO or search?",
          a: "No — raised letters are different code points, so ˢᵘᵖᵉʳ does not match a search for super. Use it for looks, never for keywords, handles or anything people will type into a search box.",
        },
      ],
    },
  },
  "signature-font-generator": {
    en: {
      navName: "Signature",
      h1: "Signature Font Generator",
      title: "Signature Font Generator — Script Styles for Your Name",
      description:
        "Turn your name into a handwritten-style fancy signature for email sign-offs, Discord, streams and bios. Copy in one tap. Not an ink or legal signature.",
      intro: [
        "Type your name and watch it become a flowing script signature — 𝒮𝒾𝓃𝒸𝑒𝓇𝑒𝓁𝓎, 𝒜𝓁𝑒𝓍 or 𝕊𝕡𝕒𝕣𝕜 — live on the cards as you type. Tap the one that feels like you and it is on your clipboard.",
        "A text signature is plain Unicode, not an image and not a font file: it pastes into email sign-offs, Discord profiles, stream titles and bios anywhere. It will never replace an ink signature on paper — this page is for the fun, everyday kind.",
      ],
      steps: [
        "Type the name or initials you sign with in the box.",
        "Compare the flowing script with the bolder script and the italic rows.",
        "Tap the card you like — it copies instantly.",
        "Paste it into your email sign-off, profile bio or chat and check it drew cleanly.",
      ],
      about: {
        heading: "What a text signature can and cannot be",
        paragraphs: [
          "The script looks are Unicode math-alphanumeric letters — the same technology as every cursive style on this site. Because they are plain characters, your signature travels with the text: it survives copy and paste into any app that renders Unicode, with nothing to install and nothing uploaded.",
          "What it cannot do is be legally yours: an e-mail sign-off in 𝓈𝒸𝓇𝒾𝓅𝓉 has no more legal weight than typed text. Real signatures — contracts, banks, deliveries — need ink or a proper e-signature service. For everything social and personal, a text signature is the quick middle ground.",
          "No image export here, by design: this page produces characters, not pictures, so there is no PNG to download. If you want a copy you can keep, screenshot the card — or paste the signature into a document and use the browser's print → Save as PDF, which preserves the styling because it is text.",
        ],
      },

      extraSections: [
        {
          heading: "Save your signature as an image or PDF",
          paragraphs: [
            "Searches for a signature font download usually want an image to drop into an email or a document. This page outputs text, not files — the honest path: convert your name above, screenshot the card you like, and crop it in any image editor.",
            "For documents and PDFs, paste the styled name straight into the file instead: it is text, so it prints cleanly and stays sharp at any size. Note the boundary — this is a stylized name for email sign-offs and profiles, not an ink or legally binding signature.",
          ],
          links: [
            { slug: "cursive-fonts", label: "Cursive Font Generator" },
          ],
        },
      ],
      faq: [
        {
          q: "Can I use this as my legal or email signature?",
          a: "Legally, no — a styled-text signature carries no more weight than plain typed text, and contracts need ink or a real e-signature tool. For email sign-offs, Discord, bios and stream titles, it works everywhere plain text does.",
        },
        {
          q: "Why does my signature look different on my friend's phone?",
          a: "Every device draws Unicode with its own fonts, so the same script can look slightly bolder, thinner or rounder elsewhere. The characters stay identical — only the rendering changes.",
        },
        {
          q: "Which style looks most like real handwriting?",
          a: "The flowing script and bold script rows are the closest — keep the name short (first name, or initials) and it reads as a signature rather than a word. Long phrases always look like decorated text, not a signature.",
        },
        {
          q: "Will the signature work in my email client?",
          a: "Most modern clients render it fine in HTML mode. Plain-text mode and some corporate filters strip it back to normal letters — paste a test mail to yourself before relying on it.",
        },
        {
          q: "Can I download my signature as a PNG or image?",
          a: "No — the generator outputs styled characters, not images, so there is nothing to download. For a picture, screenshot the card you like; for anything printable, paste the signature into a document and print it to PDF — the style survives because it is text.",
        },
        {
          q: "How do I save or print my signature for later?",
          a: "Copy your favorite into a note or document and it keeps the look wherever Unicode renders. To file a reusable copy, screenshot it; to put it on paper, paste into any document and use print → Save as PDF — no image file needed.",
        },
      ],
    },
  },
  "nickname-generator": {
    en: {
      navName: "Nicknames",
      h1: "Nickname Generator",
      title: "Nickname Generator — Fancy Name Maker & Fonts",
      description:
        "Fancy nicknames in one place: styled fonts, ꧁꧂ gamer frames and name ideas — Instagram ~30, Roblox 3–20, Discord ~32. Live preview, favorites, one-tap copy.",
      intro: [
        "Type a name once and watch it become 𝒮𝓉𝒶𝓇𝓁𝒾𝑔𝒽𝓉, ᴛʜᴇ ꧁ɢʀɪᴍ꧂ or ♡ ｍｉｌｋｔｅａ ♡ — styled fonts on top, gamer frames and symbol pairs layered underneath. Star your favorites, compare on one screen, copy the winner in one tap.",
        "Two honest notes before you commit: platforms cap nicknames differently (Instagram ~30, TikTok 30, Roblox 3–20, Discord ~32 — decorations count toward every one of them), and whitelisted games refuse exotic characters entirely. Build the shortlist here, test in the app, then rename.",
      ],
      steps: [
        "Type the name or word you want to turn into a nickname.",
        "Pick a font style, then add a ꧁꧂ frame or a ♡ pair from the decoration rows.",
        "Star 2–3 candidates — the character counter keeps each one inside real platform limits.",
        "Paste into the app, save one test post, and confirm every glyph drew before renaming.",
      ],
      about: {
        heading: "Fonts, frames and ideas — what this page actually does",
        paragraphs: [
          "The font rows swap each letter for a styled Unicode character — script, bold, small caps, fullwidth — which is why the result pastes anywhere as plain text. The decoration rows wrap whatever you typed in ꧁꧂ gamer frames, ♡ hearts or 『』 brackets; every symbol counts as a character, so ꧁ACE꧂ costs 7, not 3.",
          "As for ideas: the best nicknames are short, pronounceable and personal — a hobby, a mains' verb, an old gamer tag with the numbers dropped. Generate from a real word, not random syllables; random strings fail the friend-test (nobody can find or remember them), and styled text is already hard to search, so keep the base name simple.",
        ],
      },
      faq: [
        {
          q: "Why do some games refuse my decorated nickname?",
          a: "Anti-impersonation whitelists only allow known characters — exotic frames get refused with an “invalid characters” error. It's a save-block, not a ban: strip the decorations back to fonts or plain letters.",
        },
        {
          q: "Do frames and symbols count toward the nickname limit?",
          a: "Yes, every one: ꧁꧂ adds 2, ♡…♡ adds 2–6 depending on the pair. Keep the base name inside the platform cap minus decorations — the counter on this page shows the real length as you go.",
        },
        {
          q: "Can I use the same nickname on Instagram, TikTok and Discord?",
          a: "Usually, if you design for the smallest cap you'll use (Roblox allows 3–20) and keep @handles separate — handles are plain usernames and never accept styles. The display name and bio are where decorated nicknames live.",
        },
        {
          q: "Why does my nickname show boxes on some devices?",
          a: "Older devices and rare fonts lack glyphs for exotic symbols — the ꧁꧂ family and ♡ ♛ ✧ render almost everywhere; that is why this page features them. Test on a friend's phone before committing anywhere permanent.",
        },
        {
          q: "Is the generator free — do I need an account?",
          a: "Free, no account, nothing uploaded — the styles are Unicode characters converted locally in your browser, and favorites are saved on your device only.",
        },
        {
          q: "Will a styled nickname hurt my searchability?",
          a: "Yes, somewhat — 𝒮𝓉𝒶𝓇𝓁𝒾𝑔𝒽𝓉 does not match a search for starlight. Keep your @handle and one plain-text mention somewhere findable, and treat the styled nickname as the display layer.",
        },
      ],
    },
  },
  "medieval-fonts": {
    en: {
      navName: "Medieval",
      h1: "Medieval Font Generator",
      title: "Medieval Font Generator (𝕮𝖔𝖕𝖞 𝖆𝖓𝖉 𝖕𝖆𝖘𝖙𝖊)",
      description:
        "Turn text into 𝖒𝖊𝖉𝖎𝖊𝖛𝖆𝖑 fonts — Fraktur and Old English styles for clan tags, guild names, D&D characters and bios. Free, no sign-up, copy in one tap.",
      intro: [
        "Type a word and watch it turn 𝕮𝖆𝖒𝖊𝖑𝖔𝖙 — blackletter lettering, the ornate fraktur look people call Old English. Every row below converts as you type, and tapping a card copies it instantly.",
        "These styles fit clan tags, guild names, tabletop character sheets and gothic bios. One honest quirk: the regular Fraktur row borrows ℭ, ℌ, ℑ, ℜ, ℨ for C, H, I, R and Z — real letterlike symbols that read slightly differently. The bold row has no such substitutes.",
      ],
      steps: [
        "Type your word — a clan tag, guild name or character name — in the box.",
        "Compare the regular Fraktur row with the bold one and the decorated variants: underline, halo, wavy, arrows.",
        "Tap the card you like — it copies instantly. Star a few to keep a shortlist.",
        "Paste it where it's going and check every letter drew — read the boundaries note below before taking it into a game.",
      ],
      about: {
        heading: "Where medieval fonts fit — and where they draw boxes",
        paragraphs: [
          "The lettering comes from the Mathematical Fraktur block: ornate capitals born for old math papers, adopted everywhere as the gothic, Old English look. Because the letters are plain Unicode characters, your text travels like any copy-and-paste font — nothing installs, nothing uploads, and the decorated variants just add combining marks around the same letters.",
          "Where it does not work is inside game engines with fixed font packs: Minecraft chat, Roblox in-game text and most console UIs render 𝖌𝖔𝖙𝖍𝖎𝖈 as boxes, because the game ships its own alphabet. Use medieval styles around the games — platform bios, Discord names, clan tags on services that accept them — and test in the actual field before committing anywhere permanent.",
        ],
      },
      extraSections: [
        {
          heading: "A lettering style with a real history",
          paragraphs: [
            "Fraktur is not a fantasy design — it is a real blackletter style that dominated German-language printing for roughly four centuries, from early printing through the early 20th century, which is why 𝕱𝖗𝖆𝖐𝖙𝖚𝖗 still reads as authority and tradition to modern eyes. Newspaper mastheads, old books and certificates kept the look alive long after the medieval period it gestures at.",
            "That history is worth knowing for one practical reason: the style reads formal and old-world, not playful. It suits guild names, clan tags and tabletop characters perfectly; it tends to clash with cutesy bios and pastel aesthetics, where rounded or script styles carry the mood better.",
          ],
        },
        {
          heading: "Clan tag frames that fit the letters",
          paragraphs: [
            "Medieval names read strongest with frames from the same dark register: ♜ ♞ ♛ chess pieces, ⚔ and 🛡 arms, ✠ crosses — all ordinary Unicode symbols, one character each against the name-length limit. A bracketed clan-tag format like [𝕲𝖚𝖎𝖑𝖉]𝕹𝖆𝖒𝖊 keeps the tag searchable-ish and the styled name visible at once.",
            "Pair frames deliberately: one symbol pair per name is usually enough — ♜𝕮𝖆𝖒𝖊𝖑𝖔𝖙♜ says more than a stack of five marks, and every extra symbol costs a character and a compatibility risk. The symbols library has the full dark-register collection with search.",
          ],
          links: [
            { slug: "symbols", label: "Symbols to Copy and Paste" },
            { slug: "gothic-fonts", label: "Gothic Font Generator" },
          ],
        },
      ],
      faq: [
        {
          q: "Is this the same as your Gothic fonts page?",
          a: "Related, not duplicates. The gothic page mixes blackletter with skulls, strikes and glitch for a dark aesthetic; this page stays inside the Fraktur family — regular, bold and its decorated variants — for the medieval, Old English look specifically.",
        },
        {
          q: "Can I use medieval fonts inside Minecraft, Roblox or other games?",
          a: "Inside the game, usually no — chat, nametags and menus use the engine's fixed font pack, so fraktur letters draw as boxes. Around the game it works: profile bios, Discord names, clan tags on platforms that accept Unicode.",
        },
        {
          q: "Why do some letters look different in the regular Fraktur row?",
          a: "Unicode defines proper blackletter shapes for only a few capitals — C, H, I, R and Z exist as the letterlike symbols ℭ ℌ ℑ ℜ ℨ, so the converter uses them. They carry the same gothic flavor with a slightly different skeleton; the bold Fraktur row needs no substitutes at all.",
        },
        {
          q: "Which medieval style is boldest?",
          a: "Bold Fraktur and its decorated variants (bold underline, bold strike) carry the most weight — start there for short clan tags. Regular Fraktur reads lighter and more manuscript-like; halo, wavy and arrow variants add ornament, not thickness.",
        },
        {
          q: "Do medieval fonts work in Discord server names and channel names?",
          a: "Server names behave like a display name and take styled characters. Channel names do not — Discord slugifies them to plain lowercase, so 𝖌𝖚𝖎𝖑𝖉-𝖍𝖆𝖑𝖑 becomes guild-hall regardless. Keep the lettering in the server name, nicknames and messages.",
        },
        {
          q: "Will 𝕮𝖆𝖒𝖊𝖑𝖔𝖙 render on phones?",
          a: "Modern iOS and Android ship fonts for the Fraktur blocks, so it draws on most phones you'll meet. Very old devices may miss some decorated variants — paste a test message before renaming anything permanent.",
        },
      ],
    },
  },

  "japanese-font-generator": {
    en: {
      navName: "Japanese",
      h1: "Japanese Font Generator",
      title: "Japanese Font Generator — Katakana & Vaporwave Text",
      description:
        "Type romaji, get katakana — sakura becomes サクラ — plus vaporwave fullwidth text for bios, usernames and Discord. Honest note: transliteration, not translation.",
      intro: [
        "Type a word in English letters and it comes out as katakana — sakura turns into サクラ, hello into ヘルロ — while the vaporwave row re-renders it as ｗｉｄｅ aesthetic text. Tap any card to copy.",
        "Two honest notes before you paste: this is transliteration — it spells your word with Japanese sounds, it does not translate meaning — and real Japanese (kanji and all) needs a translator, not a font generator. Everything here is decoration-grade Unicode.",
      ],
      steps: [
        "Type your word in romaji — English letters — in the box.",
        "Compare the katakana row with the wide ｆｕｌｌｗｉｄｔｈ row and the rest of the aesthetic styles.",
        "Tap the card you like — it copies instantly. Star favorites to keep a shortlist.",
        "Paste it into your bio or profile and check every glyph drew — see the boundaries note below for games.",
      ],
      about: {
        heading: "What this generator actually does — and what it doesn't",
        paragraphs: [
          "The katakana row spells your word syllable by syllable using the standard romaji-to-katakana chart: sa-ku-ra becomes サクラ, and doubled consonants pick up the small ッ (sakka → サッカ). Letters with no Japanese sound — q, x — pass through as themselves. The output is plain Unicode, so it pastes into any app that renders Japanese text.",
          "Where it does not work: games with character whitelists often refuse katakana in names, and nothing here translates — ａｅｓｔｈｅｔｉｃ in katakana still just spells aesthetic. Use it for bios, display names and decorative captions; keep anything a Japanese speaker must actually read in real Japanese.",
        ],
      },
      extraSections: [
        {
          heading: "Katakana or fullwidth: which row for which job",
          paragraphs: [
            "The two signature rows solve different problems. Katakana サクラ reads as real Japanese sound-units — the strongest Japan-flavor, and it renders on virtually every device because Japanese fonts ship everywhere. Fullwidth ｓａｋｕｒａ keeps your English letters readable letter by letter, so bilingual readers catch the word at a glance — the aesthetic vaporwave look with zero decoding.",
            "A quick chooser: display name where recognition matters → fullwidth (your word stays readable); bio accent line or full-commitment aesthetic → katakana; captions mixing English and Japanese → fullwidth keyword plus real Japanese elsewhere, since both share the same character width. Games with whitelists treat both rows the same way — test in the field before committing.",
          ],
          links: [
            { slug: "aesthetic-fonts", label: "Aesthetic Font Generator" },
          ],
        },
      ],
      faq: [
        {
          q: "Is this real Japanese?",
          a: "It is real katakana characters spelling your word phonetically — サクラ really reads sakura. What it is not: a translation. Your English sentence stays an English sentence, just written in Japanese sound-units.",
        },
        {
          q: "Can a Japanese speaker read my katakana name?",
          a: "Usually yes — they would pronounce it as your word. That also means it is not private or secret code; it is styling. Avoid spelling anything you would not say out loud.",
        },
        {
          q: "Why do games refuse my katakana nickname?",
          a: "Anti-impersonation whitelists only allow characters the game's font pack knows — many refuse kana entirely, with an invalid characters error. It is a save-block, not a ban: test in the actual field before committing.",
        },
        {
          q: "What does this have to do with vaporwave text?",
          a: "The ｗｉｄｅ fullwidth row is the vaporwave look — letters pulled from the same halfwidth/fullwidth Unicode block as halfwidth katakana, which is why aesthetic Japanese and ｗｉｄｅ text travel together. Both rows are on this page.",
        },
        {
          q: "Can I use katakana in my Instagram @handle?",
          a: "No — @handles allow plain letters, digits, periods and underscores only. Katakana works in your display name and bio; keep the handle plain so people can find and mention you.",
        },
        {
          q: "Will サクラ show up on phones?",
          a: "Yes — Japanese fonts ship on virtually every phone and computer, so katakana is among the safest styled text you can paste. Halfwidth decorations and rare small kana are the only spots older devices may miss.",
        },
      ],
    },
  },
  "korean-font-generator": {
    en: {
      navName: "Korean",
      h1: "Korean Font Generator",
      title: "Korean Font Generator — Hangul-Style Text Copy & Paste",
      description:
        "Turn text into look-alike Korean letters — sarang becomes ㅅㅏㄹㅏㄴㄱ — for bios, nicknames and profiles. One-tap copy; honest note inside: decoration, not Korean.",
      intro: [
        "Type a word and each letter swaps for a similar-looking Hangul letter — sarang comes out ㅅㅏㄹㅏㄴㄱ, close enough to the real word 사랑 to fool the eye at a glance. Tap any card to copy.",
        "The honest note, up front: these are Hangul letters chosen for shape, not sound — ㅅㅏㄹㅏㄴㄱ is not a Korean word and a Korean speaker cannot read it as one. It is decoration that borrows the alphabet's look, nothing more.",
      ],
      steps: [
        "Type the word you want to Korean-ify in the box.",
        "Compare the jamo row with small caps, circled and the other aesthetic styles.",
        "Tap your favorite — it copies instantly. Star a few to compare later.",
        "Paste where it's going and check it drew — the boundaries note below covers games and handles.",
      ],
      about: {
        heading: "How the look-alike mapping works — and where it trips",
        paragraphs: [
          "Every letter maps to the Hangul Compatibility Jamo block by shape: B takes ㅂ because the curves match, M takes ㅁ because of the box, R takes ㄹ for the zigzag. A few letters share a look-alike — L and N both take ㄴ — because the Korean alphabet simply has fewer corner shapes than Latin. Spaces, digits and punctuation pass through untouched.",
          "The result pastes anywhere Korean text renders, but two things trip: character whitelists in games often refuse jamo outright, and the spelling is shape-based, so it will not read as Korean words. Use it for bios, display names and aesthetic captions — not for anything a Korean speaker needs to read.",
        ],
      },
      extraSections: [
        {
          heading: "Mixed-script bios: real Hangul plus styled Latin",
          paragraphs: [
            "The strongest K-styled bios don't fake the language — they pair it. A real Hangul word (사랑, 안녕) types correctly from any Korean keyboard and renders everywhere Hangul fonts ship, while the look-alike jamo row handles the Latin name beside it: 사랑 ✧ sarang reads as a bilingual pair, not an impostor.",
            "Why not jamo-only? Two reasons this page is honest about: the look-alike spelling ㅅㅏㄹㅏㄴㄱ is decoration a native reader cannot parse as a word, and game whitelists refuse jamo more readily than full syllable blocks. So the working convention — real Hangul for the meaningful word, styled Latin for the name, one ✧ or ♡ between them — keeps the bio legible, aesthetic and platform-safe at once.",
          ],
          links: [
            { slug: "aesthetic-fonts", label: "Aesthetic Font Generator" },
          ],
        },
      ],
      faq: [
        {
          q: "Is this real Korean?",
          a: "No — and the page says so plainly. The letters are genuine Hangul jamo, but they are picked for shape, not sound, so the output is a look-alike pattern, not Korean words. For real Korean, use a translator or type Korean directly.",
        },
        {
          q: "Can Korean speakers read my ㅅㅏㄹㅏㄴㄱ name?",
          a: "Not as a word — ㅅㅏㄹㅏㄴㄱ is jamo spelled out letter by letter, while real Korean composes them into syllable blocks (사랑). They will recognize the style instantly and read nothing beyond the shapes.",
        },
        {
          q: "Why do games refuse my Korean-style name?",
          a: "Many games whitelist exactly which characters a name may contain, and jamo letters usually are not on the list — you get an invalid characters error at save. It is a save-block, not a ban: test before you commit.",
        },
        {
          q: "Can I use these letters in my @handle?",
          a: "No — handles on Instagram, TikTok and X allow plain Latin letters, digits, periods and underscores only. The jamo style belongs in display names and bios; keep your handle searchable.",
        },
        {
          q: "Why do L and N turn into the same letter?",
          a: "Both take ㄴ, the corner-shaped jamo — Hangul has fewer distinct shapes than the Latin alphabet, so two letters sometimes share one look-alike. The mapping on this page favors the closest shape over uniqueness.",
        },
        {
          q: "Does ㅅㅏㄹㅏㄴㄱ render on phones?",
          a: "Yes — Hangul ships on every modern phone and computer, and the compatibility jamo block is decades old. Like all styled text, paste a test first if the destination is anything permanent.",
        },
      ],
    },
  },
  "christmas-fonts": {
    en: {
      navName: "Christmas",
      h1: "Christmas Font Generator",
      title: "Christmas Font Generator — Copy & Paste Festive Text Styles",
      description:
        "Merry Christmas fonts you can copy and paste — festive scripts, gothic lettering, snowflake decorations and ready-made greetings for bios and captions.",
      intro: [
        "Type your holiday greeting once and watch it turn into festive Unicode styles — flowing scripts for a card feel, fraktur for old-world lettering, fullwidth for captions that spread out. Every result is plain text: tap to copy and paste it straight into an Instagram bio, a WhatsApp message, a Discord name or anywhere else you type.",
        "No font files, no downloads, no sign-up — and the greeting chips below are ready-made: if you just want a styled Merry Christmas without typing anything, tap one and it is on your clipboard.",
      ],
      steps: [
        "Type your greeting — Merry Christmas, Happy Holidays, a loved one's name, anything.",
        "Compare the styles: script for a card feel, fraktur for an old-world look, fullwidth for loud captions.",
        "Tap to copy — or skip typing and grab a ready-made greeting from the chips below.",
        "Paste it where it's going. If a platform draws boxes, drop to a plainer style — small caps or spaced survive more apps than scripts.",
      ],
      about: {
        heading: "What Christmas fonts actually are",
        paragraphs: [
          "There is no Christmas font in Unicode — and no font files on this page. What looks like festive lettering is your own text converted into styled characters: mathematical scripts that read as calligraphy, fraktur letters that read as Victorian print, fullwidth forms that stretch for emphasis. They travel as plain text, so they paste anywhere text is allowed — which is exactly what a card image cannot do.",
          "That is the honest boundary: these characters are letters, not pictures. If you need printable card artwork — snow-capped letters, candy-cane strokes, Santa graphics — that is an image job, and this generator deliberately does not make images. The workable trick: style the text here, screenshot the preview, and drop the image into your card design.",
        ],
      },
      extraSections: [
        {
          heading: "Merry Christmas in different fonts — ready to copy",
          paragraphs: [
            "The most-searched holiday phrase, already converted. Each chip below is a live Unicode rendering of Merry Christmas in one of this page's styles — tap once and it is on your clipboard, ready for a bio, caption, message or status. They are generated by the same engine as the tool above, so what you copy is exactly what the preview shows.",
          ],
          examples: [
            "ℳℯ𝓇𝓇𝓎 𝒞𝒽𝓇𝒾𝓈𝓉𝓂𝒶𝓈",
            "𝓜𝓮𝓻𝓻𝔂 𝓒𝓱𝓻𝓲𝓼𝓽𝓶𝓪𝓼",
            "𝑴𝒆𝒓𝒓𝒚 𝑪𝒉𝒓𝒊𝒔𝒕𝒎𝒂𝒔",
            "𝔐𝔢𝔯𝔯𝔶 ℭ𝔥𝔯𝔦𝔰𝔱𝔪𝔞𝔰",
            "𝕸𝖊𝖗𝖗𝖞 𝕮𝖍𝖗𝖎𝖘𝖙𝖒𝖆𝖘",
            "𝕄𝕖𝕣𝕣𝕪 ℂ𝕙𝕣𝕚𝕤𝕥𝕞𝕒𝕤",
            "Ⓜⓔⓡⓡⓨ Ⓒⓗⓡⓘⓢⓣⓜⓐⓢ",
            "Ｍｅｒｒｙ　Ｃｈｒｉｓｔｍａｓ",
            "🅜🅔🅡🅡🅨 🅒🅗🅡🅘🅢🅣🅜🅐🅢",
            "ᴍᴇʀʀʏ ᴄʜʀɪꜱᴛᴍᴀꜱ",
            "M e r r y  C h r i s t m a s",
          ],
        },
        {
          heading: "Holiday greetings beyond English",
          paragraphs: [
            "Spanish, French and German greetings, styled the same way — handy for group chats and cards that reach more than one language. Spanish Feliz Navidad is the most-used non-English holiday greeting worldwide, and it styles cleanly because its letters all have Unicode look-alikes.",
          ],
          examples: [
            "ℱℯ𝓁𝒾𝓏 𝒩𝒶𝓋𝒾𝒹𝒶𝒹",
            "ꜰᴇʟɪᴢ ɴᴀᴠɪᴅᴀᴅ",
            "𝒥ℴ𝓎ℯ𝓊𝓍 𝒩ℴë𝓁",
            "ᴊᴏʏᴇᴜx ɴᴏëʟ",
            "ℱ𝓇ℴ𝒽ℯ 𝒲ℯ𝒾𝒽𝓃𝒶𝒸𝒽𝓉ℯ𝓃",
            "ꜰʀᴏʜᴇ ᴡᴇɪʜɴᴀᴄʜᴛᴇɴ",
          ],
        },
        {
          heading: "Festive decorations beyond the letters",
          paragraphs: [
            "A greeting reads more festive with a frame. The combos below pair this page's styles with trees, snowflakes and sparkles — all plain characters, so they copy in one tap too. One distinction worth knowing: 🎄 and ❄️ are emoji (drawn by your phone's emoji set, identical on every platform), while the styled letters are character mappings that depend on the reader's fonts. Mixing them is fine — the emoji stays colorful everywhere, the letters carry the font feel.",
            "For bigger festive collections — stars, hearts, dividers, kaomoji — the symbols library keeps hundreds of characters organized by category.",
          ],
          links: [
            { slug: "symbols", label: "Text Symbols Library" },
            { slug: "aesthetic-fonts", label: "Aesthetic Fonts" },
          ],
        },
        {
          heading: "Where Christmas text works — and where it doesn't",
          paragraphs: [
            "Unicode styles paste into Instagram bios and captions, WhatsApp and Telegram messages, Discord names and status, X posts, TikTok bios and most game chat — anywhere plain text is accepted. The strict spots: game name fields that whitelist characters often reject script and fraktur letters, and older system fonts may draw the fancy styles as boxes. Plainer styles (small caps, spaced, circled) survive more places than the fancy ones.",
            "One accessibility note worth a second of thought: screen readers read styled letters one odd character at a time, so 𝓜𝓮𝓻𝓻𝔂 sounds nothing like Merry to a listener. For a message to one specific person, plain text plus an emoji is the kinder choice — keep the styled text for bios, names and captions, where it shines and nobody has to listen to it.",
          ],
          links: [{ slug: "blank-space", label: "Blank Space Copy & Paste" }],
        },
      ],
      faq: [
        {
          q: "Can I copy and paste these Christmas fonts?",
          a: "Yes — every style on this page is Unicode text, and so are the ready-made greeting chips. Tap a style or chip to copy it, then paste into a bio, caption, message or name field like any other text.",
        },
        {
          q: "Why does my Christmas font show as boxes (□□□)?",
          a: "The app or device lacks glyphs for those styled characters — the letters exist but your font cannot draw them. Switch to a plainer style: small caps or spaced text usually render where scripts and fraktur fail.",
        },
        {
          q: "Can I use these fonts for Christmas cards I print?",
          a: "Not directly — this generator makes text, not images, and there are no font files to download. Style the greeting here, screenshot the preview, and place that image in your card design; that also works for Cricut and similar tools.",
        },
        {
          q: "How do I write Merry Christmas in cursive?",
          a: "Pick the script style at the top of the generator — it converts any text into calligraphic Unicode letters, no font install needed. For the full handwriting family, the cursive fonts page has every script variant this site can produce.",
        },
        {
          q: "Do these styles work in WhatsApp and Instagram?",
          a: "Yes for WhatsApp messages, Instagram bios and captions — all three accept Unicode text. Rendering quality depends on each reader's device fonts, which is why the live preview matters more than the style's name.",
        },
        {
          q: "Is it safe to use fancy fonts in my accounts?",
          a: "The styles are plain characters with no code attached, so they cannot carry malware or break an account by themselves. The real risks are cosmetic: strict name fields may refuse to save, and heavily styled text is harder for screen readers. Test short first.",
        },
      ],
    },
  },
  "stranger-things-font-generator": {
    en: {
      navName: "Stranger Things",
      h1: "Stranger Things Font Generator",
      title: "Stranger Things Font Generator — Upside-Down Text",
      description:
        "Flip text Upside Down and copy eerie Stranger Things-style looks — plus the real logo story: ITC Benguiat, its stretched S and R, why Unicode can't copy it.",
      intro: [
        "Type below and the first card flips your words Upside Down — the fan-favorite nod to the show — with spaced, gothic and small-caps looks behind it. Everything copies as plain text: paste it into a bio, a caption or a profile name.",
        "One honest note first: the actual Stranger Things logo is set in a real font — ITC Benguiat — and no generator can turn your text into that letterform. What Unicode can do is the vibe: flipped letters, wide spacing and gothic serifs that travel with the text instead of living inside an image.",
      ],
      steps: [
        "Type the line you want — a name, a quote, friends don't lie.",
        "The upside-down card leads; scan the spaced and gothic rows for the retro-horror feel.",
        "Tap the look you want — it copies instantly.",
        "Paste it into Instagram, TikTok or Discord and confirm every flipped glyph drew.",
      ],
      about: {
        heading: "The real font: ITC Benguiat, bent for the Upside Down",
        paragraphs: [
          "The title is set in ITC Benguiat, a swaggering serif Ed Benguiat designed for the International Typeface Corporation in 1977. The title designers at Imaginary Forces worked from twelve vintage Stephen King covers the Duffer brothers supplied, then bent the letterforms: the S and R stretch below the baseline, which is why the wordmark feels stretched and wrong in exactly the right way.",
          "A logo like that is artwork, not text — it exists where the image goes and nowhere else. Styled Unicode works the other way: each flipped or fraktur letter is a real character, so your text stays text. It will never be Benguiat, but it pastes into places a PNG can't — bios, usernames, captions, chat nicknames.",
        ],
      },
      extraSections: [
        {
          heading: "Where the looks survive",
          paragraphs: [
            "Upside-down text swaps letters for flipped lookalikes, so it works almost anywhere plain text does — Instagram and TikTok bios, Discord nicknames, YouTube channel descriptions. The gothic fraktur looks use the math-alphabet block: fine in most apps, boxes in a few games. Skip heavy cursed text in profiles; small screens and screen readers choke on stacked marks.",
            "For the full-depth version of the flip — per-letter notes and more variants — the upside-down generator is the umbrella page.",
          ],
          links: [{ slug: "upside-down-text", label: "Upside-down text generator" }],
        },
        {
          heading: "Before you download \"free Benguiat\"",
          paragraphs: [
            "ZIPs offering the logo font free usually contain an old digitization with unclear licensing — ITC Benguiat is a commercial typeface you license through Monotype. For design work, license it properly. For bios and posts, the looks on this page cost nothing and stay text: no font file to install, embed or redistribute.",
          ],
        },
      ],
      faq: [
        {
          q: "What font is the Stranger Things logo?",
          a: "ITC Benguiat — designed by Ed Benguiat, released by the International Typeface Corporation in 1977. The title sequence modified the letterforms so the S and R dip below the baseline; season 2 got a custom spiky numeral 2, and the cast credits are set in ITC Avant Garde Gothic Bold.",
        },
        {
          q: "Is this an official Stranger Things generator?",
          a: "No — it's a fan tool. It produces Unicode text in moods adjacent to the show's look; the name describes the style, and nothing here is affiliated with or endorsed by the show or Netflix.",
        },
        {
          q: "Why does upside-down text show boxes for some letters?",
          a: "Flipped text swaps each letter for a rotated lookalike, and a few of those glyphs are missing from some apps' fonts, so they draw a box. Test in the target app before committing a name — unmapped characters stay unchanged rather than breaking the word.",
        },
        {
          q: "Can I use flipped text as my game name?",
          a: "It depends on the game: some accept styled display names, most reject styled usernames outright, and name changes can be limited. Check the platform page for your game and never spend a rare rename on an untested glyph.",
        },
      ],
    },
  },
  "horror-font-generator": {
    en: {
      navName: "Horror",
      h1: "Horror Font Generator",
      title: "Horror Font Generator — Cursed & Scary Text",
      description:
        "Copy zalgo cursed text, gothic caps and glitched looks — plus what Ghastly Panic really is (Sinister Fonts, 2005) and how to use horror styles safely.",
      intro: [
        "Type below for cursed text: creeping Zalgo corruption in three intensities, spidery gothic caps, slashed and inverted looks. Every card is plain characters — copy it and the corruption travels with the text, no font install needed on the other end.",
        "Hunting Ghastly Panic — the spindly horror caps all over edit accounts? That's a real font file, not Unicode. This page hands you the closest copy-paste lookalikes and the facts about what the actual font is.",
      ],
      steps: [
        "Type the word, name or tag you want cursed.",
        "Start at light Zalgo and step up — compare against the gothic and slashed rows.",
        "Tap a card to copy. Went too far? Drop the text in the cleaner below to strip the marks.",
        "Paste into a Discord name, Halloween caption or bio — heavy stacks can clip in tight layouts.",
      ],
      about: {
        heading: "Horror fonts vs cursed text",
        paragraphs: [
          "Ghastly Panic is the reference point: a free horror typeface from the Sinister Fonts foundry, published in 2005 — thin, narrow, pointy caps-only letterforms, 228 glyphs in the set. Install it and your machine draws the spiky caps; send the plain text to a friend without the font installed, and it renders normal again — font files don't travel with text.",
          "Cursed text inverts that. Zalgo stacks combining marks above and below each letter, so the decay lives inside the characters themselves and survives copy and paste anywhere Unicode goes. The cost is control: heavy stacks clip in small line heights, and strict name fields or games can strip the marks entirely.",
        ],
      },
      extraSections: [
        {
          heading: "The Ghastly Panic look, in characters",
          paragraphs: [
            "The font's vibe — thin, pointy, caps-only — sits closest to the fraktur gothic looks on this page; add slashes and strikethroughs for the scratched, eroded feel it's known for. One spec worth knowing: it is caps-only, so its \"lowercase\" is just the same shapes scaled down — while Unicode gothic gives you real upper and lower case.",
          ],
          links: [
            { slug: "gothic-fonts", label: "Gothic fonts" },
            { slug: "zalgo-text", label: "Zalgo text generator" },
          ],
        },
        {
          heading: "Cursed, not unreadable",
          paragraphs: [
            "Keep horror styles to short names, tags and one-line captions. Stacked combining marks scramble screen readers and strain eyes at small sizes, so anything people actually need to read deserves a plain version nearby.",
          ],
        },
      ],
      faq: [
        {
          q: "What is the Ghastly Panic font?",
          a: "A free display horror typeface from Sinister Fonts, out since 2005: 228 glyphs of thin, spidery, caps-only letterforms that spread from font download sites to TikTok edits. dafont lists it as personal-use while 1001fonts lists commercial use allowed — read the license file in the ZIP before any commercial project.",
        },
        {
          q: "Why does cursed text break in some apps?",
          a: "Zalgo piles dozens of combining marks on each letter, and apps with tight line heights clip the stack. Some games' fonts lack the marks entirely, and strict name filters strip them at input. Light intensity survives most places — save the heavy stacks for images and bios.",
        },
        {
          q: "Is cursed text okay for screen readers?",
          a: "Mostly no — stacked combining marks get spelled out, skipped or read as gibberish. Decorate short labels with it, never information anyone needs to read, and keep a plain-text version for anything important.",
        },
        {
          q: "How do I remove Zalgo from text?",
          a: "Paste it into the cleaner on this page: it strips the combining marks and returns the original letters. It also fixes text from other cursed-text generators — any zalgo input cleans up the same way.",
        },
      ],
    },
  },
  "new-year-fonts": {
    en: {
      navName: "New Year",
      h1: "New Year Font Generator",
      title: "New Year Font Generator — Copy & Paste Happy New Year Text",
      description:
        "Happy New Year fonts to copy and paste — styled greetings, sparkler decorations and ready-made wishes for Instagram bios, captions and messages. Free.",
      intro: [
        "Type your New Year wish once and watch it turn into festive Unicode styles — flowing scripts for the midnight-post feel, fraktur for an old-calendar look, fullwidth for captions that stretch across the screen. Every result is plain text: tap to copy and paste it straight into an Instagram bio, a WhatsApp message, a Discord name or anywhere else you type.",
        "No font files, no downloads, no sign-up — and the greeting chips below are ready-made. If you just want a styled Happy New Year without typing anything, tap one and it is on your clipboard.",
      ],
      steps: [
        "Type your wish — Happy New Year, someone's name, your resolution, anything.",
        "Compare the styles: script for the midnight-post feel, fullwidth for loud captions, small caps for a clean bio.",
        "Tap to copy — or skip typing and grab a ready-made greeting from the chips below.",
        "Paste it where it's going. If a platform draws boxes, drop to a plainer style — small caps or spaced survive more apps than scripts.",
      ],
      about: {
        heading: "What New Year fonts actually are",
        paragraphs: [
          "There is no New Year font in Unicode — and no font files on this page. What looks like festive lettering is your own text converted into styled characters: mathematical scripts that read as calligraphy, fraktur letters that read as vintage print, fullwidth forms that stretch for emphasis. They travel as plain text, so they paste anywhere text is allowed — which is exactly what a greeting-card image cannot do.",
          "That is the honest boundary: search results full of \"new year font\" downloads point at real typefaces for design software — installable files with licenses. If you are posting a bio, a story or a message, you do not need a font file at all; you need text, and that is what this generator makes. For printable cards and posters, style the line here, screenshot the preview, and drop that image into your design.",
        ],
      },
      extraSections: [
        {
          heading: "Happy New Year in different fonts — ready to copy",
          paragraphs: [
            "The most-searched New Year phrase, already converted. Each chip below is a live Unicode rendering of Happy New Year in one of this page's styles — tap once and it is on your clipboard, ready for a bio, caption, message or status. They are generated by the same engine as the tool above, so what you copy is exactly what the preview shows.",
          ],
          examples: [
            "ℋ𝒶𝓅𝓅𝓎 𝒩ℯ𝓌 𝒴ℯ𝒶𝓇",
            "𝓗𝓪𝓹𝓹𝔂 𝓝𝓮𝔀 𝓨𝓮𝓪𝓻",
            "𝑯𝒂𝒑𝒑𝒚 𝑵𝒆𝒘 𝒀𝒆𝒂𝒓",
            "𝙃𝙖𝙥𝙥𝙮 𝙉𝙚𝙬 𝙔𝙚𝙖𝙧",
            "ℌ𝔞𝔭𝔭𝔶 𝔑𝔢𝔴 𝔜𝔢𝔞𝔯",
            "𝕳𝖆𝖕𝖕𝖞 𝕹𝖊𝖜 𝖄𝖊𝖆𝖗",
            "ℍ𝕒𝕡𝕡𝕪 ℕ𝕖𝕨 𝕐𝕖𝕒𝕣",
            "Ⓗⓐⓟⓟⓨ Ⓝⓔⓦ Ⓨⓔⓐⓡ",
            "Ｈａｐｐｙ　Ｎｅｗ　Ｙｅａｒ",
            "ʜᴀᴘᴘʏ ɴᴇᴡ ʏᴇᴀʀ",
            "H a p p y  N e w  Y e a r",
          ],
        },
        {
          heading: "New Year greetings around the world",
          paragraphs: [
            "German and Portuguese greetings convert cleanly because every letter has a styled lookalike — Frohes neues Jahr and Feliz Ano Novo style end to end. Spanish Feliz Año Nuevo almost makes it: the ñ has no styled lookalike in Unicode's math alphabets, so it passes through unchanged while the rest converts — 𝐅𝐞𝐥𝐢𝐳 𝐀ñ𝐨 𝐍𝐮𝐞𝐯𝐨. That is the honest behavior everywhere, not a glitch: accented letters (ñ, é, ã) stay plain, and most people never notice at caption size.",
          ],
          examples: [
            "ꜰʀᴏʜᴇꜱ ɴᴇᴜᴇꜱ ᴊᴀʜʀ",
            "ℱ𝓇ℴ𝒽ℯ𝓈 𝓃ℯ𝓊ℯ𝓈 𝒥𝒶𝒽𝓇",
            "ℱℯ𝓁𝒾𝓏 𝒜𝓃ℴ 𝒩ℴ𝓋ℴ",
            "𝐅𝐞𝐥𝐢𝐳 𝐀ñ𝐨 𝐍𝐮𝐞𝐯𝐨",
          ],
        },
        {
          heading: "Sparkles and the emoji boundary",
          paragraphs: [
            "A wish reads more festive with a frame. The combos below pair this page's styles with sparkle borders — all plain characters, so they copy in one tap — and the generator's emoji option wraps any style in 🎉 ✨ 🥂. One distinction worth knowing: 🎉 and ✨ are emoji (drawn by your phone's emoji set, identical on every platform), while the styled letters are character mappings that depend on the reader's fonts. Mixing them is fine — the emoji stays colorful everywhere, the letters carry the font feel.",
            "For bigger collections — stars, hearts, dividers, kaomoji — the symbols library keeps hundreds of characters organized by category.",
          ],
          links: [
            { slug: "symbols", label: "Text Symbols Library" },
            { slug: "aesthetic-fonts", label: "Aesthetic Fonts" },
          ],
        },
        {
          heading: "Where New Year text works — and where it doesn't",
          paragraphs: [
            "Unicode styles paste into Instagram bios, captions and stories, WhatsApp and Telegram messages, Discord names, X posts and TikTok bios — anywhere plain text is accepted. The strict spots: game name fields that whitelist characters often reject script and fraktur letters, and older system fonts may draw the fancy styles as boxes. Plainer styles (small caps, spaced, circled) survive more places than the fancy ones.",
            "One accessibility note worth a second of thought: screen readers read styled letters one odd character at a time, so 𝓗𝓪𝓹𝓹𝔂 sounds nothing like Happy to a listener. For a message to one specific person, plain text plus an emoji is the kinder choice — keep the styled text for bios, names and captions, where it shines and nobody has to listen to it.",
          ],
          links: [{ slug: "blank-space", label: "Blank Space Copy & Paste" }],
        },
      ],
      faq: [
        {
          q: "Can I copy and paste these New Year fonts?",
          a: "Yes — every style on this page is Unicode text, and so are the ready-made greeting chips. Tap a style or chip to copy it, then paste into a bio, caption, message or name field like any other text.",
        },
        {
          q: "Can I download a Happy New Year font here?",
          a: "No — this page makes text, not font files. The new year fonts offered for download on typeface sites are installable files for design software, with their own licenses. For posts, bios and messages you don't need one: copy the styled text here and it works anywhere, no install on your side or the reader's.",
        },
        {
          q: "Why does my New Year font show as boxes (□□□)?",
          a: "The app or device lacks glyphs for those styled characters — the letters exist but your font cannot draw them. Switch to a plainer style: small caps or spaced text usually render where scripts and fraktur fail.",
        },
        {
          q: "How do I write Happy New Year in cursive?",
          a: "Pick the script style at the top of the generator — it converts the phrase into calligraphic Unicode letters, no font install needed. For the full handwriting family, the cursive fonts page has every script variant this site can produce.",
        },
        {
          q: "Does the ñ in Feliz Año Nuevo convert?",
          a: "No — ñ, é and other accented letters have no lookalikes in Unicode's styled math alphabets, so they pass through unchanged while the rest of the word converts. Greetings written without accents, like Feliz Ano Novo, style end to end.",
        },
        {
          q: "Do these styles work on Instagram and WhatsApp?",
          a: "Yes for Instagram bios, captions and stories, and for WhatsApp messages — all accept Unicode text. Rendering depends on each reader's device fonts, which is why the live preview matters more than the style's name.",
        },
      ],
    },
  },
  "y2k-font-generator": {
    en: {
      navName: "Y2K",
      h1: "Y2K Font Generator",
      title: "Y2K Font Generator — Vaporwave & Retro 2000s Text",
      description:
        "Y2K font generator — fullwidth ｖａｐｏｒｗａｖｅ text, spaced and retro styles you can copy and paste into bios, usernames and captions. Free, no download.",
      intro: [
        "Type below and the first cards give your text the Y2K look: ｆｕｌｌｗｉｄｔｈ letters that stretch like the ａｅｓｔｈｅｔｉｃ meme, spaced-out retro type, circled and squared 2000s bubble shapes. Everything copies as plain text — paste it into a bio, a username, a caption or a Discord name and the millennium travels with it.",
        "One honest note first: the chrome, pixel and liquid-metal fonts sold on font sites as \"Y2K fonts\" are real font files for design software. What this page makes is the text version of the look — Unicode characters that need no install and paste anywhere a font file can't go.",
      ],
      steps: [
        "Type your word or name — a nickname, a brand line, y2k baby, anything.",
        "The fullwidth card leads with the vaporwave look; scan spaced, circled and squared rows for the rest of the era.",
        "Tap the look you want — it copies instantly.",
        "Paste it into Instagram, TikTok or Discord and confirm every glyph drew on your device.",
      ],
      about: {
        heading: "What the Y2K text look actually is",
        paragraphs: [
          "The signature Ｙ２Ｋ styling is fullwidth: Latin letters and digits remapped to wide forms that occupy the same space CJK text does — that is why ａｅｓｔｈｅｔｉｃ spreads across the line the way it does. The look crossed from vaporwave and seapunk edits into the broader Y2K revival, and it survives copy and paste because every wide letter is a real character, not styling applied by an app.",
          "The rest of the era comes from neighboring Unicode families: spaced letters for the retro-tracker feel, circled and negative-squared shapes for the bubble-and-badge look, monospace for the early-web terminal mood. They are all letter-for-letter mappings — your text stays text, editable and searchable in the apps that keep plain characters.",
        ],
      },
      extraSections: [
        {
          heading: "Ｙ２Ｋ styles ready to copy",
          paragraphs: [
            "The page's signatures already converted — tap any chip to copy it. Notice how the digits behave: fullwidth, circled and monospace have styled digits (ｙ２ｋ, ⓨ②ⓚ, 𝚢𝟸𝚔), while the squared styles often leave numbers plain — that is real glyph coverage, shown as-is rather than hidden.",
          ],
          examples: [
            "ｙ２ｋ　ｂａｂｙ",
            "Ｙ２Ｋ",
            "ａｅｓｔｈｅｔｉｃ",
            "v a p o r  g i r l",
            "ⓨ②ⓚ ⓑⓐⓑⓨ",
            "𝚢𝟸𝚔 𝚋𝚊𝚋𝚢",
            "ʏ2ᴋ ʙᴀʙʏ",
            "𝕪𝟚𝕜 𝕓𝕒𝕓𝕪",
            "🅈2🄺 🄱🄰🄱🅈",
            "🆈2🅺 🅱🅰🅱🆈",
          ],
        },
        {
          heading: "Where Y2K text counts double",
          paragraphs: [
            "Fullwidth letters occupy wide slots, and platforms that count text by weight treat them accordingly: on X, a fullwidth letter costs 2 of the 280 weighted characters, so a fully wide post runs out of room twice as fast. Instagram bios, TikTok captions and Discord names count one-for-one and take the look happily.",
            "The practical split that works: wide or spaced styling for the display name and bio lines, plainer styles for anything long. Search is literal — ｙ２ｋ does not match a search for y2k — so keep one plain keyword line where being found matters.",
          ],
          links: [
            { slug: "aesthetic-fonts", label: "Aesthetic Font Generator" },
            { slug: "symbols", label: "Text Symbols Library" },
          ],
        },
        {
          heading: "Build the full Y2K profile",
          paragraphs: [
            "The look stacks: a fullwidth name, a ✧・vaporwave ・✧ frame from the combos row, sparkles or 💾 from the emoji option. For the Japanese-city-pop side of the era, the Japanese generator maps letters to katakana-style lookalikes; for a cleaner small-caps Y2K bio line, the small fonts page has the quiet versions.",
          ],
          links: [
            { slug: "japanese-font-generator", label: "Japanese Font Generator" },
            { slug: "small-fonts", label: "Small Fonts" },
          ],
        },
      ],
      faq: [
        {
          q: "What is a Y2K font?",
          a: "Two different things share the name. The font files sold on typeface sites — chrome, pixel, liquid metal — are installable designs for software. The look on this page is the text version: fullwidth and retro Unicode styles that copy and paste like ordinary characters, no install needed.",
        },
        {
          q: "Can I copy and paste Y2K text?",
          a: "Yes — every style here is Unicode text. Tap a card or a chip to copy, then paste into a bio, username, caption or chat. What pastes is exactly what the preview shows.",
        },
        {
          q: "Why do some letters or numbers show as boxes?",
          a: "Fullwidth and spaced letters render almost everywhere because their glyphs are common. The rarer framed shapes — negative squares, some circled digits — are missing from a few apps' fonts. Check the preview on your own device before committing a name, and drop to a plainer style if boxes appear.",
        },
        {
          q: "Does Y2K text work on Instagram and TikTok?",
          a: "Yes — bios, captions and display names accept Unicode styles and count them one-for-one. X is the exception that counts many styled letters as two, so keep the wide look out of long posts there.",
        },
        {
          q: "Is this the chrome or pixel Y2K font I saw on TikTok?",
          a: "Probably not — those are image or font-file looks. This generator makes the text version of the era: wide, spaced and bubble Unicode styles. If you need the chrome lettering for a logo, that is a design-software job with a licensed font file.",
        },
        {
          q: "Why did my numbers stay plain in some styles?",
          a: "Real coverage: the squared families style most letters but leave many digits unchanged, so Cyber stays styled while 2000 stays plain. Fullwidth, circled and monospace cover digits — pick one of those when numbers matter to the look.",
        },
      ],
    },
  },
};
