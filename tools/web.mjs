// 설치형 웹앱(PWA)으로 올릴 파일을 dist/web/에 모으고 dist/oneul-web.zip을 만듭니다.
// 사용: node tools/web.mjs  → dist/web 폴더를 https 정적 호스팅(Netlify, Cloudflare Pages 등)에 그대로 올리면 됩니다.
import { cpSync, rmSync, mkdirSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
execFileSync("node", ["tools/pwa.mjs"], { stdio: "inherit" });
const out = "dist/web"; rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true });
for (const f of ["index.html", "manifest.webmanifest", "sw.js", "data", "icons"]) cpSync(f, `${out}/${f}`, { recursive: true });
// 내려받기 안내 페이지: REL을 설치 파일이 있는 GitHub 릴리스 주소로 바꿈(환경 변수 REL, 없으면 이 저장소)
const REL = process.env.REL || "https://github.com/dhy03059-ops/dailyrogeo/releases/latest/download";
writeFileSync(`${out}/download.html`, readFileSync("download.html", "utf8").replaceAll("REL/", REL + "/"));
if (existsSync("dist/oneul-web.zip")) rmSync("dist/oneul-web.zip");
try { execFileSync("zip", ["-qr", "../oneul-web.zip", "."], { cwd: out }); } catch (e) { console.log("zip 없음: dist/web 폴더만 만듦"); }
console.log("dist/web/ · dist/oneul-web.zip 만듦");
