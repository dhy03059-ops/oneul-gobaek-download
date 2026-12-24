// 절기 → 추천 주제(data/topics.js의 id)와 절기 색. 사용자가 고쳐 쓰는 파일입니다.
// "사용자" 표시는 요청서에 있던 짝, "Claude 제안"은 요청서에 없어 제가 임시로 넣은 것입니다.
const SEASON_COLORS = { purple: "#7b4fa0", white: "#e9e4d4", red: "#c0392b", green: "#3f8f4f" };
const SEASON_TOPICS = {
  advent:    ["chr.incarn", "esc.return"],   // 대강절 — 사용자
  christmas: ["chr.person", "chr.incarn"],   // 성탄절기 — 사용자
  epiphany:  ["chr.office", "scr.rev"],      // 주현절 — Claude 제안
  baptism:   ["ch.baptism", "god.trinity"],  // 주님의 수세주일 — Claude 제안
  epiph:     [],                             // 주현절 이후 — 추천 없음
  transfig:  ["chr.person", "chr.states"],   // 산상변모주일 — Claude 제안
  ashwed:    ["man.misery", "sal.sanct"],    // 재의 수요일 — 사용자(비참) + Claude 제안(회개)
  lent:      ["chr.atone", "man.misery"],    // 사순절 — 사용자
  palm:      ["chr.office", "chr.atone"],    // 종려주일 — Claude 제안(왕) + 사용자(대속)
  holyweek:  ["chr.atone", "man.misery"],    // 고난주간 — 사용자
  maundy:    ["ch.supper", "chr.atone"],     // 성목요일 — Claude 제안
  goodfri:   ["chr.atone", "chr.states"],    // 성금요일 — 사용자(대속) + Claude 제안
  holysat:   ["chr.states", "esc.death"],    // 성토요일 — Claude 제안
  easter:    ["esc.resur", "sal.just"],      // 부활절 — 사용자
  eastertide:["esc.resur", "sal.just"],      // 부활절기 — 사용자
  ascension: ["chr.states"],                 // 승천일 — 사용자
  pentecost: ["sal.spirit", "ch.church"],    // 성령강림주일 — 사용자
  trinity:   ["god.trinity"],                // 삼위일체주일 — 사용자
  ordinary:  [],                             // 성령강림절 이후 — 추천 없음
  king:      ["chr.office", "esc.return"],   // 왕이신 그리스도 주일 — Claude 제안
};
