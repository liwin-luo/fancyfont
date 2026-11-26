"use client";

// 花式文本编辑器:分段块(每块独立文本+样式)→ 实时拼接预览 → 一键复制。
// 与"整段统一变换"的生成器互补:这里解决混排需求(逐词换样式/加 emoji/删除线等)。
// 首版仅英文(symbols/blank-space 同批的自定义工具页),文案硬编码英语。
// 诚实边界:样式只作用于块内"可映射的基础字符";已带样式的字符(粘贴进来的
// 花体字)会原样穿过变换——可删可补,但不能再套新样式。

import { useEffect, useMemo, useRef, useState } from "react";
import {
  convertText,
  styleCategories,
  textStyles,
  type StyleCategory,
  type TextStyleId,
} from "@/lib/text-styles";
import { getStyleMeta } from "@/lib/style-meta";

interface Block {
  id: number;
  text: string;
  styleId: TextStyleId;
}

/** emoji 快捷档:点击追加到当前块(块内文本可继续编辑挪位)。 */
const EMOJI_PALETTE = ["✨", "🎄", "❤️", "🔥", "⭐", "💜", "💀", "🎀", "🌸", "🥀"];

const MAX_BLOCK_CHARS = 80;

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      return true;
    } catch {
      return false;
    }
  }
}

export function FancyTextEditor() {
  const meta = getStyleMeta("en");
  const [blocks, setBlocks] = useState<Block[]>([
    { id: 1, text: "Merry ", styleId: "script" },
    { id: 2, text: "Christmas", styleId: "bold" },
  ]);
  const [activeId, setActiveId] = useState<number>(2);
  const [category, setCategory] = useState<StyleCategory | "all">("all");
  const [copied, setCopied] = useState(false);
  const nextId = useRef(3);

  const activeBlock = blocks.find((b) => b.id === activeId) ?? blocks[0];

  /** ?text= 入口(收藏/最近项"编辑"跳转):带文本进来的作单块承接,消费后清理 URL。 */
  useEffect(() => {
    if (typeof window === "undefined") return;
    const incoming = new URLSearchParams(window.location.search).get("text");
    if (!incoming) return;
    const id = nextId.current++;
    setBlocks([{ id, text: incoming.slice(0, MAX_BLOCK_CHARS), styleId: "script" }]);
    setActiveId(id);
    window.history.replaceState(null, "", window.location.pathname);
  }, []);

  const output = useMemo(
    () => blocks.map((b) => convertText(b.text, b.styleId)).join(""),
    [blocks],
  );
  const charCount = useMemo(() => Array.from(output).length, [output]);

  /** 样式调色盘选项:按分类过滤引擎目录(全部/单类)。 */
  const styleOptions = useMemo(
    () => (category === "all" ? textStyles : textStyles.filter((s) => s.category === category)),
    [category],
  );

  const updateBlock = (id: number, patch: Partial<Block>) =>
    setBlocks((bs) => bs.map((b) => (b.id === id ? { ...b, ...patch } : b)));

  const moveBlock = (id: number, dir: -1 | 1) =>
    setBlocks((bs) => {
      const i = bs.findIndex((b) => b.id === id);
      const j = i + dir;
      if (i < 0 || j < 0 || j >= bs.length) return bs;
      const copy = [...bs];
      [copy[i], copy[j]] = [copy[j], copy[i]];
      return copy;
    });

  const removeBlock = (id: number) =>
    setBlocks((bs) => (bs.length > 1 ? bs.filter((b) => b.id !== id) : bs));

  const addBlock = () => {
    const id = nextId.current++;
    setBlocks((bs) => [...bs, { id, text: "", styleId: "script" }]);
    setActiveId(id);
  };

  const insertEmoji = (e: string) => {
    if (!activeBlock) return;
    updateBlock(activeBlock.id, { text: (activeBlock.text + e).slice(0, MAX_BLOCK_CHARS) });
  };

  const applyStyle = (styleId: TextStyleId) => {
    if (!activeBlock) return;
    updateBlock(activeBlock.id, { styleId });
  };

  async function handleCopy() {
    const ok = await copyToClipboard(output);
    if (!ok) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  }

  const activeIndex = blocks.findIndex((b) => b.id === activeId) + 1;

  return (
    <div className="card-pop p-4 sm:p-5">
      {/* 分段块列表 */}
      <ul className="space-y-2.5">
        {blocks.map((block, index) => (
          <li
            key={block.id}
            className={`rounded-xl border-2 p-3 transition-colors ${
              block.id === activeId ? "border-ink bg-pop-yellow/30" : "border-ink/20 bg-paper"
            }`}
          >
            <div className="flex items-center gap-2">
              <input
                value={block.text}
                onFocus={() => setActiveId(block.id)}
                onChange={(e) => updateBlock(block.id, { text: e.target.value.slice(0, MAX_BLOCK_CHARS) })}
                placeholder="Type here…"
                aria-label={`Block ${index + 1} text`}
                className="min-w-0 flex-1 rounded-lg border-2 border-ink bg-paper px-3 py-2 text-base font-bold outline-none focus:shadow-pop-sm"
              />
              <span className="shrink-0 rounded border border-ink bg-paper px-1.5 py-0.5 text-[10px] font-bold text-ink-soft">
                {meta.names[block.styleId] ?? block.styleId}
              </span>
              <button
                type="button"
                onClick={() => moveBlock(block.id, -1)}
                disabled={index === 0}
                aria-label={`Move block ${index + 1} up`}
                className="rounded border border-ink px-1.5 py-1 text-xs disabled:opacity-30"
              >
                ↑
              </button>
              <button
                type="button"
                onClick={() => moveBlock(block.id, 1)}
                disabled={index === blocks.length - 1}
                aria-label={`Move block ${index + 1} down`}
                className="rounded border border-ink px-1.5 py-1 text-xs disabled:opacity-30"
              >
                ↓
              </button>
              <button
                type="button"
                onClick={() => removeBlock(block.id)}
                aria-label={`Remove block ${index + 1}`}
                className="rounded border border-ink px-1.5 py-1 text-xs hover:bg-pop-pink hover:text-paper disabled:opacity-30"
                disabled={blocks.length === 1}
              >
                ✕
              </button>
            </div>
            {block.text ? (
              <p className="result-text mt-1.5 truncate text-lg" aria-hidden="true">
                {convertText(block.text, block.styleId)}
              </p>
            ) : null}
          </li>
        ))}
      </ul>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={addBlock}
          className="rounded-lg border-2 border-ink bg-surface px-3 py-1.5 text-xs font-black hover:bg-pop-yellow"
        >
          + Add block
        </button>
        <span className="text-xs text-ink-soft">Click a block, then pick a style or emoji below.</span>
      </div>

      {/* emoji 快捷档 */}
      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        <span className="text-xs font-black text-ink-soft">Emoji:</span>
        {EMOJI_PALETTE.map((e) => (
          <button
            key={e}
            type="button"
            onClick={() => insertEmoji(e)}
            aria-label={`Insert ${e}`}
            className="rounded-lg border-2 border-ink bg-surface px-2 py-1 text-base leading-none hover:bg-pop-yellow"
          >
            {e}
          </button>
        ))}
      </div>

      {/* 样式调色盘:分类筛选 + 全量样式网格,作用于当前选中块 */}
      <div className="mt-4">
        <p className="text-xs font-black text-ink-soft">Style for block {activeIndex}:</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setCategory("all")}
            className={`rounded-lg border-2 border-ink px-2.5 py-1 text-xs font-black ${
              category === "all" ? "bg-pop-yellow" : "bg-surface"
            }`}
          >
            All
          </button>
          {styleCategories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategory(c.id)}
              className={`rounded-lg border-2 border-ink px-2.5 py-1 text-xs font-black ${
                category === c.id ? "bg-pop-yellow" : "bg-surface"
              }`}
            >
              {meta.categories[c.id]}
            </button>
          ))}
        </div>
        <div className="pop-scroll mt-2.5 flex max-h-44 flex-wrap gap-1.5 overflow-y-auto">
          {styleOptions.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => applyStyle(s.id)}
              className={`rounded-lg border-2 border-ink px-2 py-1 text-xs font-bold ${
                activeBlock?.styleId === s.id ? "bg-pop-yellow" : "bg-surface"
              }`}
            >
              {meta.names[s.id] ?? s.name}
            </button>
          ))}
        </div>
      </div>

      {/* 拼接预览 + 复制 */}
      <div className="mt-5 rounded-xl border-2 border-ink bg-paper p-4">
        <p className="text-xs font-black tracking-widest text-ink-soft">PREVIEW</p>
        <p className="result-text mt-2 min-h-9 break-words text-2xl leading-relaxed">
          {output || <span className="text-ink-soft/50">Your mixed-style text appears here…</span>}
        </p>
        <div className="mt-3 flex items-center justify-between gap-3">
          <span className="text-xs text-ink-soft">
            {charCount} characters{charCount > 0 ? " · combining marks add length" : ""}
          </span>
          <button type="button" onClick={handleCopy} className="btn-pop h-10 px-6 text-sm">
            {copied ? "Copied ✓" : "Copy all"}
          </button>
        </div>
      </div>
    </div>
  );
}
