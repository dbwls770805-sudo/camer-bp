import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { marked } from "marked";

const docs = [
  { md: "docs/plan.md", html: "plan.html", title: "기획서" },
  { md: "docs/requirements.md", html: "requirements.html", title: "요구사항 정의서" },
  { md: "docs/todo.md", html: "todo.html", title: "To-Do List" },
];

const style = `
:root { --ink:#161616; --paper:#f3f0e8; --lime:#d8ff43; --line:rgba(22,22,22,.14); }
* { box-sizing:border-box; }
body { max-width:980px; margin:0 auto; padding:24px 28px 64px; background:var(--paper); font-family:"Pretendard","Malgun Gothic",sans-serif; line-height:1.75; color:var(--ink); }
nav { height:68px; display:flex; align-items:center; gap:8px; border-bottom:1px solid var(--line); margin-bottom:36px; }
nav a { padding:8px 12px; border-radius:999px; color:var(--ink); font-size:13px; font-weight:800; text-decoration:none; }
nav a:first-child { background:var(--ink); color:white; }
nav a:hover { background:var(--lime); }
h1,h2,h3 { line-height:1.25; letter-spacing:-1px; }
h1 { font-size:48px; margin:28px 0 22px; }
h2 { margin-top:48px; border-bottom:1px solid var(--line); padding-bottom:10px; }
table { border-collapse:collapse; width:100%; display:block; overflow-x:auto; background:rgba(255,255,255,.45); }
th,td { border:1px solid var(--line); padding:9px 12px; }
th { background:var(--lime); }
code { background:#e7e3d8; padding:2px 5px; border-radius:4px; }
blockquote { border-left:4px solid var(--lime); margin-left:0; padding-left:16px; color:#666; }
`;

const page = (title, body) => `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<style>${style}</style>
</head>
<body>
<nav><a href="index.html">PHOTO SHOOT</a>${docs.map((d) => `<a href="${d.html}">${d.title}</a>`).join("")}</nav>
${body}
</body>
</html>`;

mkdirSync("site", { recursive: true });
for (const d of docs) {
  const md = readFileSync(d.md, "utf-8").replace(/(\d)~(\d)/g, "$1\\~$2");
  writeFileSync(`site/${d.html}`, page(d.title, marked.parse(md)));
}

console.log("site 폴더의 문서 페이지를 카메라 테마로 만들었습니다.");