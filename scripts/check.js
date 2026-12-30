// check.js：校验 out/ 构建产物
// - HTML 已压缩（无注释、无空白行）
// - CSS / JS 已独立为文件，HTML 内不再有内联 style 或可执行 script
// - 引用的资源文件均存在
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const OUT = path.join(ROOT, "out");
const issues = [];

const indexPath = path.join(OUT, "index.html");
const assetsDir = path.join(OUT, "assets");

if (!fs.existsSync(indexPath)) {
  issues.push("[缺失] out/index.html");
} else {
  const html = fs.readFileSync(indexPath, "utf8");
  if (/<!--/.test(html)) issues.push("[minify] index.html 残留注释");
  if (/^\s*$/m.test(html)) issues.push("[minify] index.html 残留空白行");
  if (/<style[\s>]/i.test(html)) issues.push("[资源] index.html 仍有内联 <style>");
  if (/cdn\.tailwindcss\.com/.test(html)) {
    issues.push("[资源] index.html 仍引用 Tailwind CDN");
  }
  if (/<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>/i.test(html)) {
    issues.push("[资源] index.html 仍有非 JSON-LD 的内联 <script>");
  }
  const jsonLd =
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/i.exec(html);
  if (!jsonLd) {
    issues.push("[SEO] index.html 缺少 JSON-LD");
  } else {
    if (/[\r\n]/.test(jsonLd[1])) {
      issues.push("[minify] JSON-LD 未压缩（仍含换行）");
    }
    try {
      JSON.parse(jsonLd[1]);
    } catch (e) {
      issues.push("[SEO] JSON-LD 无法解析：" + e.message);
    }
  }
  for (const ref of html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)) {
    const file = path.join(OUT, ref[1]);
    if (!fs.existsSync(file)) issues.push(`[资源] 引用的 ${ref[1]} 不存在`);
  }
}

for (const file of ["style.css", "app.js"]) {
  if (!fs.existsSync(path.join(assetsDir, file))) {
    issues.push(`[缺失] out/assets/${file}`);
  }
}
const cssPath = path.join(assetsDir, "style.css");
if (fs.existsSync(cssPath)) {
  const css = fs.readFileSync(cssPath, "utf8");
  if (!css.includes("--tw-")) {
    issues.push("[资源] style.css 未包含 Tailwind 编译产物");
  }
  if (!css.includes("precision-card")) {
    issues.push("[资源] style.css 未包含自定义样式");
  }
}
for (const file of ["robots.txt", "sitemap.xml"]) {
  if (!fs.existsSync(path.join(OUT, file))) {
    issues.push(`[缺失] out/${file}`);
  }
}

if (issues.length) {
  console.log(`check 未通过：${issues.length} 处差异`);
  issues.forEach((i) => console.log("  " + i));
  process.exit(1);
}
console.log("check 通过：out/ 产物已压缩，CSS/JS 已独立为文件，资源引用完整");
