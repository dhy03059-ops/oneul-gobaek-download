// 앱 파일 내용이 바뀌면 sw.js의 VER를 바꿉니다. 설치한 앱이 새 버전을 받게 하려면 배포 전에 돌립니다.
// 사용: node tools/pwa.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
const files = ["index.html", "manifest.webmanifest", "data/confessions.js", "data/plan.js", "data/vermigli.js", "data/bible-krv.js", "data/topics.js", "data/tags.js", "data/seasons.js", "data/churchyear.js", "data/sync-config.js", "data/sync.js",
  "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "icons/favicon-32.png"];
const h = createHash("sha256"); for (const f of files) h.update(readFileSync(f));
const ver = h.digest("hex").slice(0, 10);
const sw = readFileSync("sw.js", "utf8"), next = sw.replace(/const VER = "[^"]*";/, `const VER = "${ver}";`);
if (next === sw) console.log("sw.js VER 그대로:", ver); else { writeFileSync("sw.js", next); console.log("sw.js VER →", ver); }
