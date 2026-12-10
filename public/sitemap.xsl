<?xml version="1.0" encoding="UTF-8"?>
<!--
  Sitemap 美化样式表(纯展示层,搜索引擎忽略)。
  同一份 XSL 兼容两种文档:urlset(URL 清单)与 sitemapindex(子文件目录)。
  由 scripts/gen-locale-sitemaps.ts 生成的 6 个 sitemap 通过
  <?xml-stylesheet?> 指令引用本文件;Vercel 静态服务 /sitemap.xsl。
-->
<xsl:stylesheet
  version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:s="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
>
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>

  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="utf-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <meta name="robots" content="noindex"/>
        <title>Sitemap — fancyfont.tools</title>
        <style>
          :root { color-scheme: light dark; }
          * { box-sizing: border-box; }
          body {
            margin: 0; padding: 32px 16px 64px;
            font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
            background: #fdf8f1; color: #1c1c1a; line-height: 1.5;
          }
          .wrap { max-width: 960px; margin: 0 auto; }
          h1 { font-size: 26px; font-weight: 900; letter-spacing: -0.02em; margin: 0 0 4px; }
          p.sub { margin: 0 0 24px; color: #6b6b63; font-size: 14px; }
          .badge {
            display: inline-block; padding: 2px 10px; border-radius: 999px;
            border: 1.5px solid #d9d2c5; background: #fff; font-size: 12px; font-weight: 700;
            margin-left: 8px; vertical-align: middle; color: #6b6b63;
          }
          table { width: 100%; border-collapse: collapse; background: #fff;
            border: 1.5px solid #e4ddd0; border-radius: 12px; overflow: hidden; }
          th { text-align: left; font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em;
            color: #6b6b63; background: #f6efe3; padding: 10px 14px; border-bottom: 1.5px solid #e4ddd0; }
          td { padding: 10px 14px; font-size: 14px; border-bottom: 1px solid #f0e9dc; vertical-align: top; }
          tr:last-child td { border-bottom: none; }
          tr:hover td { background: #fffaf2; }
          td.url { font-weight: 600; word-break: break-all; }
          td.url a { color: #1c1c1a; text-decoration: none; border-bottom: 1.5px solid #f5c5d0; }
          td.url a:hover { border-bottom-color: #1c1c1a; }
          td.muted, .muted { color: #6b6b63; font-size: 13px; }
          .lang { display: inline-block; padding: 1px 8px; margin: 1px 3px 1px 0; border-radius: 999px;
            border: 1px solid #e4ddd0; background: #f6efe3; font-size: 12px; font-weight: 600; }
          footer { margin-top: 20px; font-size: 13px; color: #6b6b63; }
          footer a { color: inherit; }
        </style>
      </head>
      <body>
        <div class="wrap">
          <h1>Sitemap <span class="badge">fancyfont.tools</span></h1>
          <p class="sub">Machine-readable index for search engines — rendered for humans by a stylesheet. Google reads the raw XML.</p>

          <!-- sitemapindex:子文件目录 -->
          <xsl:if test="s:sitemapindex">
            <table>
              <tr><th>Child sitemap</th><th>Last modified</th></tr>
              <xsl:for-each select="s:sitemapindex/s:sitemap">
                <tr>
                  <td class="url"><a href="{s:loc}"><xsl:value-of select="s:loc"/></a></td>
                  <td class="muted"><xsl:value-of select="s:lastmod"/></td>
                </tr>
              </xsl:for-each>
            </table>
            <footer>Open a child file to see that language's URL list. Site: <a href="https://fancyfont.tools/">fancyfont.tools</a></footer>
          </xsl:if>

          <!-- urlset:URL 清单 -->
          <xsl:if test="s:urlset">
            <table>
              <tr><th>URL</th><th>Languages (hreflang)</th><th>Last modified</th><th>Priority</th></tr>
              <xsl:for-each select="s:urlset/s:url">
                <tr>
                  <td class="url"><a href="{s:loc}"><xsl:value-of select="s:loc"/></a></td>
                  <td>
                    <xsl:for-each select="xhtml:link[@rel='alternate']">
                      <span class="lang"><xsl:value-of select="@hreflang"/></span>
                    </xsl:for-each>
                    <xsl:if test="count(xhtml:link[@rel='alternate']) = 0"><span class="muted">—</span></xsl:if>
                  </td>
                  <td class="muted"><xsl:value-of select="s:lastmod"/></td>
                  <td class="muted"><xsl:value-of select="s:priority"/></td>
                </tr>
              </xsl:for-each>
            </table>
            <footer><xsl:value-of select="count(s:urlset/s:url)"/> URLs. Site: <a href="https://fancyfont.tools/">fancyfont.tools</a></footer>
          </xsl:if>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
