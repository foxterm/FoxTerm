// build.js：读取 src/ → 压缩 HTML / CSS / JS → 输出 out/
// - HTML: html-minifier-terser（去注释、折叠空白、去冗余属性）
// - CSS: Tailwind CLI 生成 utilities + clean-css 压缩自定义样式，合并输出 style.css
// - JS: terser（compress）
// - public/ 下的静态文件原样复制到 out/
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");
const { minify } = require("html-minifier-terser");
const { minify: terserMinify } = require("terser");
const CleanCSS = require("clean-css");

const ROOT = path.join(__dirname, "..");
const SRC = path.join(ROOT, "src");
const ASSETS = path.join(SRC, "assets");
const PUBLIC = path.join(ROOT, "public");
const OUT = path.join(ROOT, "out");

function kb(n) {
  return (n / 1024).toFixed(1) + " KB";
}

// JSON-LD 结构化数据也压缩成单行（保持内联，SEO 要求）
function minifyJsonLd(html) {
  return html.replace(
    /(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/gi,
    (match, open, body, close) => {
      try {
        const json = JSON.stringify(JSON.parse(body)).replace(
          /<\//g,
          "<\\/",
        );
        return open + json + close;
      } catch (e) {
        throw new Error("JSON-LD 解析失败: " + e.message);
      }
    },
  );
}

async function main() {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(path.join(OUT, "assets"), { recursive: true });

  // CSS：自定义样式在前、Tailwind 在后，保持原页面（CDN 注入在 <head> 末尾）的层叠顺序
  const customCss = fs.readFileSync(path.join(ASSETS, "style.css"), "utf8");
  const cssResult = new CleanCSS({ level: 1 }).minify(customCss);
  if (cssResult.errors.length) {
    throw new Error("CSS 压缩失败: " + cssResult.errors.join("; "));
  }
  const tailwindOut = path.join(os.tmpdir(), `foxterm-tailwind-${process.pid}.css`);
  try {
    execFileSync(
      process.execPath,
      [
        require.resolve("tailwindcss/lib/cli.js"),
        "-c",
        path.join(ROOT, "tailwind.config.js"),
        "-i",
        path.join(SRC, "input.css"),
        "-o",
        tailwindOut,
        "--minify",
      ],
      { cwd: ROOT, encoding: "utf8", stdio: "pipe" },
    );
  } catch (e) {
    throw new Error(
      "Tailwind CSS 编译失败: " + (e.stderr || e.message || e),
    );
  }
  const tailwindCss = fs.readFileSync(tailwindOut, "utf8");
  fs.rmSync(tailwindOut, { force: true });
  fs.writeFileSync(
    path.join(OUT, "assets", "style.css"),
    cssResult.styles + "\n" + tailwindCss,
  );

  // JS
  for (const file of ["app.js"]) {
    const code = fs.readFileSync(path.join(ASSETS, file), "utf8");
    const result = await terserMinify(code, { compress: { defaults: true } });
    if (result.error) throw result.error;
    fs.writeFileSync(path.join(OUT, "assets", file), result.code);
  }

  // HTML
  const html = fs.readFileSync(path.join(SRC, "index.html"), "utf8");
  const minified = await minify(html, {
    collapseWhitespace: true,
    removeComments: true,
    removeRedundantAttributes: true,
    collapseBooleanAttributes: true,
    removeEmptyAttributes: true,
    sortAttributes: false,
    keepClosingSlash: false,
  });
  fs.writeFileSync(path.join(OUT, "index.html"), minifyJsonLd(minified));

  // 静态文件
  if (fs.existsSync(PUBLIC)) {
    for (const entry of fs.readdirSync(PUBLIC, { withFileTypes: true })) {
      fs.cpSync(
        path.join(PUBLIC, entry.name),
        path.join(OUT, entry.name),
        { recursive: true },
      );
    }
  }

  const sizes = [
    ["index.html", fs.statSync(path.join(OUT, "index.html")).size],
    ["assets/style.css", fs.statSync(path.join(OUT, "assets", "style.css")).size],
    ["assets/app.js", fs.statSync(path.join(OUT, "assets", "app.js")).size],
  ];
  console.log("build 完成 → out/");
  for (const [name, size] of sizes) console.log(`- ${name}  ${kb(size)}`);
}

main().catch((e) => {
  console.error("build 失败:", e);
  process.exit(1);
});
