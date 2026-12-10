// Gap pages (platform): twitter-fonts + minecraft-fonts — 50k+ keyword
// families with no competitor coverage in the 29-site SERP archive
// (content-gaps.md P0). English-only first, migration-page pattern.

import type { Locale } from "../i18n";
import type { PlatformPageCopy } from "../platform-pages";

export const platformPagesGapEn: Record<string, { [L in Locale]?: PlatformPageCopy }> = {
  "twitter-fonts": {
    en: {
      navName: "X (Twitter)",
      h1: "Twitter Font Generator",
      title: "Fonts for Twitter & X — Bio 160 & Display Name 50",
      description:
        "Fonts for Twitter and X: style your display name (50 characters) and bio (160) with real Unicode, preview live, copy in one tap. The @handle stays plain.",
      platform: "X (Twitter)",
      intro: [
        "X has no font picker, but your display name and bio are plain text — so 𝒮𝓉𝒶𝓇𝓁𝒾𝑔𝒽𝓉, ᴅᴀɪʟʏ ᴛʜʀᴇᴀᴅs and ✦ moonbase ✦ show up on your profile as-is. Type below, tap a card to copy.",
        "Two boundaries to respect: the @handle is a plain lowercase username that never takes styles, and posts use weighted counting — many styled letters count as 2 toward the 280 limit, so keep heavy styling to the name and bio.",
      ],
      limits: [
        { label: "Display name", value: "About 50 characters — the field that takes styles best" },
        { label: "Bio", value: "About 160 characters, styled text and line breaks work" },
        { label: "@handle", value: "4–15 characters, plain lowercase letters/digits/underscores only" },
        { label: "Posts", value: "280 weighted characters — styled letters often count as 2" },
      ],
      compat: [
        "Display name: styled text saves and renders on your profile — confirm after saving",
        "Bio: styled text and line breaks both work; keep one plain keyword line for search",
        "Posts and replies: Unicode styles render, but weighted counting eats the budget fast",
        "Hashtags and @mentions: plain only — styled characters break matching and search",
      ],
      examples: ["𝒮𝓉𝒶𝓇𝓁𝒾𝑔𝒽𝓉", "ᴅᴀɪʟʏ ᴛʜʀᴇᴀᴅs", "✦ moonbase ✦", "𝕏 𝗗𝗲𝘃", "♡ soft launches ♡", "ｖａｐｏｒ ｆｍ", "⚡ 𝗦𝗽𝗮𝗿𝗸 ⚡"],
      steps: [
        "Style your display name or bio line here and copy the favorite.",
        "Open X → your profile → Edit — paste into Name or Bio.",
        "Save, then view your public profile and confirm every glyph drew.",
        "Leave the @handle untouched — it is plain by design and never resolves styled.",
      ],

      extraSections: [
        {
          heading: "Bold fonts for Twitter and X",
          paragraphs: [
            "Unicode bold — 𝗹𝗶𝗸𝗲 𝘁𝗵𝗶𝘀 — works in your display name and bio because both are plain text fields. It also works in posts, but remember posts count styled letters by weight: many bold glyphs count as 2 toward the 280 limit, so a fully bold post loses half its room.",
            "Serif and sans bold include digits; bold italic covers letters only. Type your name below, pick the bold row and copy — the @handle below your name never takes styles.",
          ],
          links: [
            { slug: "bold-fonts", label: "Bold Font Generator" },
          ],
        },
        {
          heading: "Tiny and small text for bios",
          paragraphs: [
            "Small caps give a bio a clean, quiet look — ʟɪᴋᴇ ᴛʜɪs — and they count as one character each, so a 160-character bio still fits. Superscript letters are smaller still but cover fewer characters; check the preview card before copying.",
            "Because X counts some styled letters as two in posts, small caps are safest in the bio and display name, where counting stays one-for-one.",
          ],
          links: [
            { slug: "small-fonts", label: "Small Text Generator" },
            { slug: "tiny-text-generator", label: "Tiny Text Generator" },
          ],
        },
        {
          heading: "Aesthetic fonts for X profiles",
          paragraphs: [
            "Fullwidth letters — ｌｉｋｅ ｔｈｉｓ — are the classic vaporwave look for display names. They are one character each in name and bio, but they count as two per letter in posts, another reason to keep heavy styles out of the timeline.",
            "Combine the style with a sparkle or star symbol from the symbol library for the full aesthetic profile without losing readability.",
          ],
          links: [
            { slug: "aesthetic-fonts", label: "Aesthetic Font Generator" },
            { slug: "symbols", label: "Symbols to Copy and Paste" },
          ],
        },
      ],
      faq: [
        {
          q: "Does X allow fancy fonts in my name and bio?",
          a: "Yes — the display name and bio are plain text fields and render Unicode styles. The @handle is the exception: it is a lowercase username and only accepts letters, digits and underscores.",
        },
        {
          q: "Why does my styled post count toward the limit twice as fast?",
          a: "X uses weighted counting: most characters cost 1, but many styled letters cost 2 because the platform classifies them like CJK. A post that looks 140 characters long can hit the 280 weighted limit — keep heavy styling out of posts.",
        },
        {
          q: "Can people still find me if my name is styled?",
          a: "Partly — search matches the literal characters, so 𝒮𝓉𝒶𝓇𝓁𝒾𝑔𝒽𝓉 does not match a search for starlight. Keep your @handle plain and put searchable words in the bio so people can still find you.",
        },
        {
          q: "Why do some letters show as boxes for other people?",
          a: "Their device or app lacks the glyph for that rare character. Common styles like bold, script and small caps render almost everywhere; exotic frames are the ones that risk boxes.",
        },
      ],
    },
  },
  "minecraft-fonts": {
    en: {
      navName: "Minecraft",
      h1: "Minecraft Font Generator",
      title: "Minecraft Fonts — Where Styled Text Actually Works",
      description:
        "Minecraft renders a fixed font, so most fancy letters turn to boxes in-game. Style your server Discord, clan tag and video titles instead — copy in one tap.",
      platform: "Minecraft",
      intro: [
        "Honest answer first: inside Minecraft the chat, nametags and the username all render one fixed font, so 𝐟𝐚𝐧𝐜𝐲 letters and 𝔤𝔬𝔱𝔥𝔦𝔠 mostly draw as boxes — that is the game's font pack, not a bug you can fix with a generator.",
        "Where styled text does work: the server's Discord, clan and crew tags, video titles, launcher profiles that allow it, and anywhere else plain Unicode goes. Style those here — tap a card to copy.",
      ],
      limits: [
        { label: "Username", value: "Java: 3–16 characters, plain a–z 0–9 _ only — set at Microsoft account level" },
        { label: "In-game chat & nametags", value: "Vanilla font renders plain and accented letters — styled A–Z draw as boxes" },
        { label: "Server MOTD", value: "Uses § color/format codes in the host panel — not Unicode styles" },
        { label: "Server Discord & clan tags", value: "Styled Unicode works — this is where the generator helps" },
      ],
      compat: [
        "Java Edition: chat and nametags follow the resource pack font; math-alphanumeric letters are not in the vanilla set",
        "Bedrock Edition: same story — the built-in font has no styled Latin alphabet",
        "Server MOTD: use your host's § code editor for colors and formatting instead",
        "Around the game: Discord names, clan tags, video titles and forum signatures all render styled Unicode",
      ],
      examples: ["꧁ᴍɪɴᴇʀ꧂", "⛏ MinerMax ⛏", "✦ Bedwood ✦", "[PRO] 𝐒𝐭𝐞𝐯𝐞", "⚡Creeper⚡", "ᴄʀᴇᴡ ᴍᴀɪɴ", "꧁ Redstone ꧂"],
      steps: [
        "Style your clan tag or crew name here and copy the favorite.",
        "Paste it into the server's Discord nickname, roster sheet or video title.",
        "For the in-game name: that is your Microsoft/Xbox account name — plain letters only, changed there not here.",
        "For a colored MOTD: use the § codes in your server host's panel, then preview in the server list.",
      ],
      faq: [
        {
          q: "Can I style my Minecraft username?",
          a: "No — Java usernames are 3–16 plain characters (a–z, 0–9, underscore) tied to your Microsoft account, and Bedrock uses the Xbox gamertag. Both reject styled characters at input, not just at render.",
        },
        {
          q: "Why do fancy fonts show as boxes in-game?",
          a: "Minecraft draws text with its own fixed font, which only covers the letters it ships with. Styled Unicode letters are different code points the font has no picture for, so you get the missing-glyph box — every client does it.",
        },
        {
          q: "How do servers get colored, formatted MOTD text?",
          a: "With § section-sign color and format codes typed into the server.properties MOTD line or the host panel's editor. Those codes are Minecraft-specific formatting, separate from Unicode character styles.",
        },
        {
          q: "So where should I actually use a styled name?",
          a: "Everywhere around the game: the server's Discord, clan and crew tags, YouTube and Twitch titles, forum signatures and team rosters. Those are plain-text fields, and that is what this generator is for.",
        },
      ],
    },
  },
  "free-fire-name-generator": {
    en: {
      navName: "Free Fire",
      h1: "Free Fire Name Generator",
      title: "Free Fire Name Generator — Stylish Nickname Styles",
      description:
        "Stylish Free Fire nicknames — ꧁꧂ frames, fonts and symbols sized for the 6–12 field. Live preview, favorites, copy in one tap. Honest box-risk notes.",
      platform: "Free Fire",
      intro: [
        "꧁ᴅᴇᴍᴏɴ꧂, ⚡ 𝐒𝐧𝐢𝐩𝐞𝐫 ⚡, ᴄʀᴇᴡ ᴍᴀɪɴ — the Free Fire look is a short styled name inside a frame. Type your base name below and the cards are sized for the game's tight nickname field before you copy.",
        "The field is short (about 6–12 characters) and renames usually cost diamonds, so build a shortlist here first. Free Fire renders the popular letter styles well; exotic symbols are the ones that risk boxes on some devices.",
      ],
      limits: [
        { label: "Nickname", value: "About 6–12 characters — every decoration counts toward it" },
        { label: "Rename cost", value: "Usually diamonds — preview here before spending" },
        { label: "Clan tag", value: "Separate, shorter field — small caps fit better than frames" },
        { label: "Counting", value: "Styled letters count as one; strike/zalgo add invisible marks" },
      ],
      compat: [
        "Nickname: popular styles (script, bold, small caps) render in-game on nearly all devices",
        "Exotic symbols: risk boxes on some phones — test on a teammate's screen first",
        "Server/community Discord: styled Unicode works — the safest place for heavy frames",
        "Clan tag: keep it plain small caps; frames eat the short budget",
      ],
      examples: ["꧁ᴅᴇᴍᴏɴ꧂", "⚡ 𝐒𝐧𝐢𝐩𝐞𝐫 ⚡", "ᴄʀᴇᴡ ᴍᴀɪɴ", "꧁༺ sɴɪᴘᴇʀ ༻꧂", "✧ 𝐃𝐚𝐫𝐤 ✧", "ᴠᴏɪᴅ", "꧁ᴢᴇᴄ꧂"],
      steps: [
        "Type your base name and star 2–3 framed candidates.",
        "Check the counter — the whole name, frame included, must fit the 6–12 field.",
        "Open Free Fire → profile → nickname, paste the winner.",
        "If it draws badly on your phone, paste the next candidate — don't spend diamonds twice.",
      ],
      faq: [
        {
          q: "Why does my styled name show boxes for some players?",
          a: "Their device font lacks that glyph. The popular styles — script, bold, small caps, the ꧁꧂ frame — render on nearly everything; rare decorative symbols are where boxes come from.",
        },
        {
          q: "Can a stylish name get my Free Fire account banned?",
          a: "No — styled names are ordinary text characters, not a modification. What gets reported is impersonation or offensive wording; the styling itself is cosmetic.",
        },
        {
          q: "How much does it cost to change my Free Fire name?",
          a: "The rename usually costs diamonds via an in-game name-change item. Because it is a paid action, generate and compare several candidates here before you commit one.",
        },
        {
          q: "Which characters does Free Fire actually allow?",
          a: "Letters, digits and most common symbols; the field rejects nothing at input for ordinary Unicode, but the in-game font decides what draws. Frames ꧁꧂ and the popular styled alphabets are the safe picks.",
        },
        {
          q: "How do pros make those ꧁꧂ names?",
          a: "They assemble them: a base name, a frame from a generator, a symbol accent — exactly what the cards above produce. Nothing is hand-typed; it is copy and paste like here.",
        },
        {
          q: "What about my clan tag?",
          a: "It is a separate, shorter field. Keep it readable — small caps like ᴄʀᴇᴡ ᴍᴀɪɴ survive every device, while full frames rarely fit the tag budget.",
        },
      ],
    },
  },
  "pokemon-fonts": {
    en: {
      navName: "Pokémon",
      h1: "Pokémon Font Generator",
      title: "Pokémon Font Generator — Where Styled Text Works",
      description:
        "The Pokémon logo is custom lettering, not a font — style your Discord server, stream titles and fan-community names instead. Copy in one tap, honest limits.",
      platform: "Pokémon",
      intro: [
        "Honest answer first: the Pokémon logo is hand-drawn lettering from the original 1996 branding — there is no official font, so no generator can output \"the Pokémon font\" as characters. Fan recreations exist (Pokemon Solid, Pokemon Hollow), but those are font files that change text only on the machine where they are installed.",
        "Where styled text does work: the Discord server you run for trades and raids, your Twitch and YouTube titles, fan-forum signatures, trainer-card captions — anywhere plain Unicode goes. Style those here — tap a card to copy.",
      ],
      limits: [
        { label: "Pokémon GO nickname", value: "Goes through a strict name filter — plain letters and digits are the safe zone, styled letters risk rejection" },
        { label: "Console game names", value: "Typed on the console's on-screen keyboard — styled characters cannot be entered at all" },
        { label: "Pokémon HOME & official apps", value: "Names come from the game keyboard — no styled input" },
        { label: "Trademark", value: "Pokémon is a Nintendo/Game Freak/Creatures trademark — styled text is fan homage, not official branding" },
      ],
      compat: [
        "Pokémon GO: the nickname filter rejects most non-standard code points — keep the trainer name plain",
        "Switch games: the in-game keyboard has no styled alphabet, so fancy names are impossible by design",
        "Discord: server names, nicknames and channel topics render styled Unicode fine",
        "Streams and clips: titles and overlays accept styled text — check how your platform weighs characters",
      ],
      examples: ["꧁ Pika Squad ꧂", "⚡ Volt Tackle ⚡", "𝐌𝐚𝐬𝐭𝐞𝐫 ʙᴀʟʟ", "★ Team Instinct ★", "ᴘᴏᴋᴇ ꜰᴀɴ", "Kanto ✦ 1996", "Shiny Hunter"],
      steps: [
        "Style your team, stream or community name here and copy the favorite.",
        "Paste it into the Discord server name, stream title or forum signature.",
        "For Pokémon GO and the Switch games: keep the in-game name plain — the keyboard and filter have no styled letters.",
        "For logo-style artwork: install a fan font (Pokemon Solid/Hollow) and render it in an image — never in a name field.",
      ],
      extraSections: [
        {
          heading: "About those \"Pokémon font\" downloads",
          paragraphs: [
            "The names that come up are Pokemon Solid (the filled logo look) and Pokemon Hollow (the outlined version), plus Pokemon GB for the Game Boy screen typeface — all fan-made recreations, most labeled personal-use on the font sites that host them. They are files for artwork, thumbnails and fan projects; none of them helps in a name field, because name fields take characters, not fonts.",
          ],
        },
      ],
      faq: [
        {
          q: "What font is the Pokémon logo?",
          a: "None — it is custom hand-drawn lettering from the original branding, which is why font sites can only offer approximations. The popular recreations are the fan fonts Pokemon Solid and Pokemon Hollow, made for download, not for pasting.",
        },
        {
          q: "Can I use fancy fonts in my Pokémon GO name?",
          a: "Practically no — the trainer nickname goes through a strict filter that expects ordinary letters and digits. Style the community side instead: your Discord server, stream titles, clip captions and forum signatures all render styled Unicode.",
        },
        {
          q: "Why do fancy letters show as boxes in games?",
          a: "Game text draws from a fixed font pack that only has pictures for the characters it ships with. Styled Unicode letters are different code points with no picture, so you get the missing-glyph box — the styled text itself still copies fine, it just cannot draw there.",
        },
        {
          q: "Is it safe to use a styled Pokémon name?",
          a: "The characters are ordinary text — nothing to ban, and styling has no special effect in games. The real constraints are filters (in-game names) and trademark (don't brand a public server or channel as official Pokémon).",
        },
      ],
    },
  },
  "snapchat-fonts": {
    en: {
      navName: "Snapchat",
      h1: "Snapchat Font Generator",
      title: "Snapchat Fonts — Styled Names & Chat Text, Copy & Paste",
      description:
        "Snapchat has no font option — paste styled Unicode instead: fonts for your display name, group names and chats, previewed live and copied in one tap. Free.",
      platform: "Snapchat",
      intro: [
        "Snapchat ships no font picker, but your display name, group names and chat messages are plain text — so 𝒮𝓃𝒶𝓅𝓆𝓊ℯℯ𝓃, ᴄʟᴏᴜᴅ ʙᴀʙᴇ and ｍｏｏｎ　ｃｈａｔ show up as-is once pasted. Type below, tap a card to copy.",
        "Two boundaries to respect: the @username never takes styles — it is a plain letters-digits-underscores field by design — and chat rendering depends on each reader's device fonts, so test one short line before styling anything important.",
      ],
      limits: [
        { label: "Display name", value: "Short by design (around 15 characters) — the field that takes styles" },
        { label: "Username", value: "Letters, digits and underscores only — never takes styles" },
        { label: "Chat messages", value: "Plain text; styled Unicode pastes and renders per device fonts" },
        { label: "Group names", value: "Plain text — styled characters render like the display name" },
      ],
      compat: [
        "Display name: paste styled text, save, and confirm it in your profile preview",
        "Username: stays plain by design — that is what keeps you searchable",
        "Chat: styles render message by message; keep anything important in plain text too",
        "Snap captions: the in-app text options are layout presets, not fonts — pasted Unicode renders as characters",
      ],
      examples: ["𝒮𝓃𝒶𝓅𝓆𝓊ℯℯ𝓃", "𝓢𝓷𝓪𝓹𝓼𝓽𝓪𝓻", "👻 𝐆𝐨𝐥𝐝𝐒𝐧𝐚𝐩 👻", "ᴄʟᴏᴜᴅ ʙᴀʙᴇ ✨", "g h o s t  m o d e", "ｍｏｏｎ　ｃｈａｔ", "✨ 𝒮𝓃𝒶𝓅𝓆𝓊ℯℯ𝓃 ✨"],
      steps: [
        "Style your display name or a chat line here and copy the favorite.",
        "Open Snapchat → your profile → the name field — paste into your display name.",
        "Save, then view your profile and confirm every glyph drew on your device.",
        "Leave the username untouched — it is plain by design and never resolves styled.",
      ],
      extraSections: [
        {
          heading: "Bold fonts on Snapchat",
          paragraphs: [
            "Unicode bold — 𝗹𝗶𝗸𝗲 𝘁𝗵𝗶𝘀 — is the most reliable style for a display name: its glyphs ship on virtually every device, so what you save is what friends see. Bold covers letters and digits, which matters because display names are short — one styled word is usually the whole name.",
            "Paste it into the display name field, save, and check your profile. The username below it never takes styles — that field is letters, digits and underscores only, by design.",
          ],
          links: [{ slug: "bold-fonts", label: "Bold Font Generator" }],
        },
        {
          heading: "Small caps and soft looks",
          paragraphs: [
            "Small caps — ʟɪᴋᴇ ᴛʜɪꜱ — read cleanly at display-name size and match Snapchat's low-key vibe better than loud frames. They also survive more devices than exotic framed styles, which is worth caring about on a platform where every reader sees the name on a phone screen.",
            "For the soft aesthetic look, pair a script or small-caps name with a sparkle from the symbol library — both are plain characters, so the combo copies in one piece.",
          ],
          links: [
            { slug: "small-fonts", label: "Small Text Generator" },
            { slug: "symbols", label: "Symbols to Copy and Paste" },
          ],
        },
      ],
      faq: [
        {
          q: "Does Snapchat have a font option?",
          a: "No — names, group names and chats are plain text with no font picker. The text options you see on Snap captions are layout presets (size and placement), not fonts. Styled text on Snapchat comes from pasting Unicode characters like the ones on this page.",
        },
        {
          q: "Can I change my Snapchat username font?",
          a: "No — usernames accept only letters, digits and underscores, so styled characters are out by design. The display name is the field that takes styles: style it here, paste it in, and save.",
        },
        {
          q: "Will people still find me if my name is styled?",
          a: "Yes where it matters — search runs against the plain username, which stays unstyled. Display-name search is literal, so 𝒮𝓃𝒶𝓅𝓆𝓊ℯℯ𝓃 will not match a search for Snapqueen; keep the username plain and searchable.",
        },
        {
          q: "Why does my friend see boxes instead of my styled name?",
          a: "Their device lacks glyphs for those characters. Common styles — bold, script, small caps — render on virtually every phone; exotic frames are the ones that risk boxes. Test on the devices you care about before committing.",
        },
        {
          q: "Can I send styled text in Snapchat chats?",
          a: "Yes — chat messages accept pasted Unicode, and each message renders with the reader's fonts. It works for fun lines and signatures; for anything someone needs to actually read, send plain text — screen readers spell styled letters one character at a time.",
        },
        {
          q: "Is it safe to put styled text in my Snapchat name?",
          a: "The characters are ordinary text with no code attached — styling itself cannot compromise an account. The real risks are cosmetic: save limits are tight, and a bad glyph shows as a box until you change it. Test short first.",
        },
      ],
    },
  },
};
