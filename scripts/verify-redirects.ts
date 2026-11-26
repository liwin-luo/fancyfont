// 重定向回归测试:对 vercel.json 里全部 redirects 逐条请求,跟随重定向
// (最多 5 跳),断言最终落地路径与预期 destination 一致,且落地页 200。
// 平台对 redirects 与 trailingSlash 规范化的先后顺序未承诺,中间可能多一跳
// 308 加尾斜杠,因此按"最终落地"断言,不依赖单跳 Location。
// 用法:npx tsx scripts/verify-redirects.ts https://<deployment-url>

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const base = process.argv[2];
if (!base) {
  console.error("用法: npx tsx scripts/verify-redirects.ts <base-url>");
  process.exit(2);
}
const origin = base.replace(/\/$/, "");

const vercelJson = JSON.parse(
  readFileSync(join(dirname(fileURLToPath(import.meta.url)), "..", "vercel.json"), "utf8"),
);
const redirects: { source: string; destination: string }[] = vercelJson.redirects;

const pathOf = (loc: string): string => {
  const p = loc.startsWith("http") ? new URL(loc).pathname + new URL(loc).search : loc;
  return p;
};

let failures = 0;
const fail = (msg: string) => {
  failures += 1;
  console.error(`  ✗ ${msg}`);
};

async function currentPath(pathname: string, maxHops = 5): Promise<string | null> {
  let url = `${origin}${encodeURI(pathname)}`;
  for (let hop = 0; hop <= maxHops; hop++) {
    const res = await fetch(url, { redirect: "manual" });
    if ([301, 302, 303, 307, 308].includes(res.status)) {
      const loc = res.headers.get("location");
      if (!loc) return null;
      url = loc.startsWith("http") ? loc : `${new URL(url).origin}${loc}`;
      continue;
    }
    if (res.status === 200) return pathOf(url);
    return null; // 404/500 等异常
  }
  return null;
}

async function checkRedirect(source: string, destination: string) {
  const landed = await currentPath(source);
  if (landed === null) {
    fail(`${source}: 未按预期重定向(非 2xx 链路)`);
    return;
  }
  const expect = destination.includes(":path*")
    ? destination // 通配模板:字面请求原样回显即可
    : destination;
  if (landed !== expect) {
    fail(`${source}: 落地 ${landed},期望 ${expect}`);
    return;
  }
  // 落地页可达性(通配字面路径没有对应页面,跳过)
  if (!landed.includes(":")) {
    const res = await fetch(`${origin}${encodeURI(landed)}`);
    if (res.status !== 200) {
      fail(`${source}: 落地页 ${landed} HTTP ${res.status}`);
      return;
    }
  }
  console.log(`  ✓ ${source} → ${landed}`);
}

// 附加抽查:trailingSlash 规范化、通配规则真实路径、静态产物。
const extraChecks: { url: string; expect: string }[] = [
  { url: "/styles", expect: "/styles/" },
  { url: "/zhinan/what-are-unicode-fonts", expect: "/zh/zhinan/what-are-unicode-fonts" },
  { url: "/sitemap.xml", expect: "/sitemap.xml" },
  { url: "/robots.txt", expect: "/robots.txt" },
  { url: "/llms.txt", expect: "/llms.txt" },
  { url: "/cursive-fonts/", expect: "/cursive-fonts/" },
];

async function pool<T>(items: T[], n: number, fn: (item: T) => Promise<void>) {
  let i = 0;
  await Promise.all(
    Array.from({ length: n }, async () => {
      while (i < items.length) {
        const item = items[i++];
        await fn(item);
      }
    }),
  );
}

async function main() {
  const t0 = Date.now();
  // 通配模板(/zhinan/:path*)的字面请求无对应静态页,用 extraChecks 里的
  // 真实路径覆盖,主循环只测字面 source。
  const literal = redirects.filter((r) => !r.source.includes(":"));
  console.log(`— 重定向 ${literal.length} 条(通配 ${redirects.length - literal.length} 条走抽查)@ ${origin} —`);
  await pool(literal, 12, (r) => checkRedirect(r.source, r.destination));

  console.log("— trailingSlash / 通配 / 静态产物抽查 —");
  await pool(extraChecks, 6, async (c) => {
    const landed = await currentPath(c.url);
    // 通配捕获路径允许落地时补尾斜杠(平台规范化顺序不确定)
    const okForms = [c.expect, ...(c.expect.endsWith("/") ? [] : [`${c.expect}/`])];
    if (landed === null || !okForms.includes(landed)) fail(`${c.url}: 落地 ${landed ?? "异常"},期望 ${c.expect}`);
    else console.log(`  ✓ ${c.url} → ${landed}`);
  });

  const secs = ((Date.now() - t0) / 1000).toFixed(1);
  console.log(failures === 0 ? `\n全部通过 ✓ (${secs}s)` : `\n${failures} 项失败 ✗ (${secs}s)`);
  process.exit(failures === 0 ? 0 : 1);
}

void main();
