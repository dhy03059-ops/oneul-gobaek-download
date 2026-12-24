// 교회력 계산. 날짜를 적어 두지 않고 연도에서 계산합니다.
// 부활절: 그레고리력 부활절 계산법(Anonymous Gregorian algorithm, Meeus/Jones/Butcher).
// 날짜는 모두 그 나라 달력의 연·월·일로만 다루려고 UTC 자정 Date로 씁니다.
(function (G) {
  const D = (y, m, d) => new Date(Date.UTC(y, m - 1, d));
  const add = (d, n) => new Date(d.getTime() + n * 864e5);
  const diff = (a, b) => Math.round((a - b) / 864e5);
  const ymd = d => d.toISOString().slice(0, 10);
  function easter(y) {
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4,
      f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30,
      i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
      mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1;
    return D(y, mo, da);
  }
  // 대강절 첫 주일 = 성탄절 전 네 번째 주일(11월 27일–12월 3일)
  function adventStart(y) { const x = D(y, 12, 25), w = x.getUTCDay() || 7; return add(x, -w - 21); }
  function keyDates(y) {
    const e = easter(y), ep = D(y, 1, 6), bw = ep.getUTCDay(), ash = add(e, -46), pent = add(e, 49), adv = adventStart(y);
    return {
      epiphany: ep, baptism: add(ep, 7 - bw), // 1월 6일 다음 첫 주일(1월 7–13일)
      transfig: add(ash, -3), ashwed: ash, lent1: add(ash, 4), palm: add(e, -7),
      maundy: add(e, -3), goodfri: add(e, -2), holysat: add(e, -1), easter: e,
      ascension: add(e, 39), pentecost: pent, trinity: add(pent, 7), king: add(adv, -7),
      advent: adv, christmas: D(y, 12, 25),
    };
  }
  const NAMES = { epiphany: "주현절", baptism: "주님의 수세주일", transfig: "산상변모주일", ashwed: "재의 수요일", lent1: "사순절 첫 주일", palm: "종려주일",
    maundy: "성목요일", goodfri: "성금요일", holysat: "성토요일", easter: "부활절", ascension: "승천일", pentecost: "성령강림주일", trinity: "삼위일체주일",
    king: "왕이신 그리스도 주일", advent: "대강절 첫 주일", christmas: "성탄절" };
  // 한 날의 교회력: {season, key, label, color, special}
  // season: 대강절|성탄절기|주현절|주현절 이후|사순절|부활절기|성령강림절 이후, key: data/seasons.js의 키
  function day(d, opt) {
    opt = opt || {};
    const y = d.getUTCFullYear(), K = keyDates(y), sun = d.getUTCDay() === 0, t = ymd(d), is = k => ymd(K[k]) === t;
    const R = (season, key, label, color, special) => ({ season, key, label, color, special: !!special, date: t });
    if (d >= K.advent) {
      if (d < K.christmas) { const n = Math.floor(diff(d, K.advent) / 7) + 1; return R("대강절", "advent", `대강절 ${n}주`, "purple", sun && n === 1); }
      return R("성탄절기", "christmas", is("christmas") ? "성탄절" : "성탄절기", "white", is("christmas"));
    }
    if (d < K.epiphany) return R("성탄절기", "christmas", "성탄절기", "white");
    if (is("epiphany")) return R("주현절", "epiphany", "주현절", "white", true);
    if (d < K.ashwed) {
      if (is("baptism")) return R("주현절 이후", "baptism", "주님의 수세주일", "white", true);
      if (is("transfig")) return R("주현절 이후", "transfig", "산상변모주일", "white", true);
      if (d < K.baptism) return R("주현절 이후", "epiph", "주현절 이후", "green");
      return R("주현절 이후", "epiph", `주현절 후 ${Math.floor(diff(d, K.baptism) / 7) + 1}주`, "green");
    }
    if (d < K.easter) {
      if (is("ashwed")) return R("사순절", "ashwed", "재의 수요일", "purple", true);
      if (is("maundy")) return R("사순절", "maundy", "고난주간 · 성목요일", "purple", true);
      if (is("goodfri")) return R("사순절", "goodfri", "고난주간 · 성금요일", "purple", true);
      if (is("holysat")) return R("사순절", "holysat", "고난주간 · 성토요일", "purple", true);
      if (is("palm")) return R("사순절", "palm", "종려주일", "purple", true);
      if (d > K.palm) return R("사순절", "holyweek", "고난주간", "purple");
      if (d < K.lent1) return R("사순절", "lent", "사순절 (재의 수요일 주간)", "purple");
      return R("사순절", "lent", `사순절 ${Math.floor(diff(d, K.lent1) / 7) + 1}주`, "purple");
    }
    if (d <= K.pentecost) {
      if (is("easter")) return R("부활절기", "easter", "부활절", "white", true);
      if (is("ascension")) return R("부활절기", "ascension", "승천일", "white", true);
      if (is("pentecost")) return R("부활절기", "pentecost", "성령강림주일", "red", true);
      return R("부활절기", "eastertide", `부활절 ${Math.floor(diff(d, K.easter) / 7) + 1}주`, "white");
    }
    if (is("trinity")) return R("성령강림절 이후", "trinity", "삼위일체주일", "white", true);
    if (opt.king !== false && is("king")) return R("성령강림절 이후", "king", "왕이신 그리스도 주일", "white", true);
    return R("성령강림절 이후", "ordinary", `성령강림절 후 ${Math.floor(diff(d, K.pentecost) / 7)}주`, "green");
  }
  G.CY = { easter, adventStart, keyDates, day, NAMES, D, add, ymd };
})(typeof window !== "undefined" ? window : globalThis);
