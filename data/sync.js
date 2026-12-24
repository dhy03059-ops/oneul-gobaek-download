// 기기 간 동기화: 구글로 로그인하면 묵상 기록·마침 표시·북마크·시작일·색 테마를
// Firestore 문서 users/{로그인 번호} 하나에 두고, 폰·컴퓨터가 같이 읽고 씁니다.
// 기기에는 늘 먼저 저장하고(localStorage), 인터넷이 될 때 맞춥니다. 합칠 때는 항목마다 더 나중에 바꾼 쪽을 씁니다.
// 앱(index.html)이 window.HCM_SYNC = {pack, merge, ui} 를 열어 둡니다.
import { initializeApp } from "./fb/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithRedirect, getRedirectResult, onAuthStateChanged, signOut } from "./fb/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc } from "./fb/firebase-firestore-lite.js";

const H = window.HCM_SYNC;
if (H && window.FB_CFG) {
  const app = initializeApp(window.FB_CFG);
  const auth = getAuth(app), db = getFirestore(app);
  let user = null, busy = false, again = false, timer = 0, last = "";

  async function run() {
    if (!user) return;
    if (busy) { again = true; return; }
    busy = true; H.ui({ state: "busy", user });
    try {
      const ref = doc(db, "users", user.uid);
      const snap = await getDoc(ref);
      let remote = null;
      if (snap.exists()) { try { remote = JSON.parse(snap.data().d || "null"); } catch (e) { remote = null; } }
      if (remote) H.merge(remote);
      const mine = JSON.stringify(H.pack());
      const theirs = remote ? JSON.stringify(remote) : "";
      if (mine !== theirs) {
        if (mine.length > 900000) throw new Error("big");
        await setDoc(ref, { d: mine, at: Date.now(), v: 1 });
      }
      last = mine; H.ui({ state: "ok", user, at: Date.now() });
    } catch (e) {
      H.ui({ state: "err", user, msg: e && e.message === "big" ? "기록이 너무 많아 올리지 못했어요." : (navigator.onLine === false ? "인터넷이 없어요. 연결되면 다시 맞춥니다." : "맞추지 못했어요. 잠시 뒤 다시 해 볼게요."), err: String(e && (e.code || e.message)) });
    } finally {
      busy = false;
      if (again) { again = false; run(); }
    }
  }

  H.dirty = () => { if (!user) return; clearTimeout(timer); timer = setTimeout(run, 2500); };
  H.now = run;
  H.login = async () => {
    const p = new GoogleAuthProvider();
    p.setCustomParameters({ prompt: "select_account" });
    try { await signInWithPopup(auth, p); }
    catch (e) {
      const c = e && e.code || "";
      if (c === "auth/popup-blocked" || c === "auth/operation-not-supported-in-this-environment") { await signInWithRedirect(auth, p); return; }
      if (c === "auth/popup-closed-by-user" || c === "auth/cancelled-popup-request") { H.ui({ state: "out", msg: "로그인을 취소했어요." }); return; }
      H.ui({ state: "out", msg: c === "auth/unauthorized-domain" ? "이 주소는 아직 로그인이 허용되지 않았어요(Firebase 설정 필요)." : "로그인하지 못했어요. 잠시 뒤 다시 해 주세요.", err: c });
    }
  };
  H.logout = async () => { await signOut(auth); };

  getRedirectResult(auth).catch(e => H.ui({ state: "out", msg: "로그인하지 못했어요.", err: e && e.code }));
  onAuthStateChanged(auth, u => {
    user = u || null;
    if (user) { H.ui({ state: "in", user }); run(); } else H.ui({ state: "out" });
  });
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") run(); });
  window.addEventListener("online", run);
  H.ready = true;
  H.ui({ state: "ready" });
}
