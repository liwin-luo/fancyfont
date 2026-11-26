"use client";

// 成品示例一键复制:样式页"现成祝福语"分区用(点击复制,短暂反馈)。
// 与符号库工具同一复制模式:剪贴板写入 + lastCopied 状态闪示。

import { useState } from "react";

export function CopyableExamples({ items, copyLabel, copiedLabel }: { items: string[]; copyLabel: string; copiedLabel: string }) {
  const [lastCopied, setLastCopied] = useState<string | null>(null);

  async function copyExample(item: string) {
    try {
      await navigator.clipboard.writeText(item);
      setLastCopied(item);
      window.setTimeout(() => setLastCopied((current) => (current === item ? null : current)), 1200);
    } catch {
      // 复制失败静默处理:用户可以手动长按复制。
    }
  }

  return (
    <ul className="mt-4 flex flex-wrap gap-2.5">
      {items.map((item) => (
        <li key={item}>
          <button
            type="button"
            onClick={() => copyExample(item)}
            aria-label={`${copyLabel}: ${item}`}
            className="sticker cursor-pointer bg-paper transition-transform active:scale-95"
          >
            {/* 渲染参数与生成器预览一致(result-text text-xl,正常字重):
                数学字母区字符在粗体/小字号下会触发回退字体的涂抹伪影 */}
            <span aria-hidden="true" className="result-text block px-1 py-0.5 text-xl leading-relaxed">
              {item}
            </span>
            <span className="sr-only">{lastCopied === item ? copiedLabel : ""}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
