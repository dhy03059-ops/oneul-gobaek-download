// 신학 주제 틀 (개혁파 교의학 순서). 사용자가 고쳐 쓰는 파일입니다.
// id는 data/tags.js와 data/seasons.js가 씁니다. 이름(n)은 자유롭게 고쳐도 되지만 id를 바꾸면 그 두 파일도 함께 고칩니다.
// 요청서의 틀에 "성육신"(5)과 "성령"(6), "율법과 그 쓰임"(7), "성례 일반"(8)을 더했습니다(절기 추천·문항 분류에 필요).
const TOPICS = [
  { id: "scr", n: "성경", sub: [["scr.rev", "계시"], ["scr.auth", "성경의 권위와 충족성"]] },
  { id: "god", n: "하나님", sub: [["god.attr", "하나님의 속성"], ["god.trinity", "삼위일체"], ["god.decree", "작정과 예정"]] },
  { id: "cre", n: "창조와 섭리", sub: [["cre.creation", "창조"], ["cre.providence", "섭리"], ["cre.angels", "천사"]] },
  { id: "man", n: "사람과 죄", sub: [["man.image", "하나님의 형상"], ["man.cow", "행위언약"], ["man.fall", "타락"], ["man.orig", "원죄"], ["man.misery", "비참"]] },
  { id: "chr", n: "그리스도", sub: [["chr.cog", "은혜언약"], ["chr.incarn", "성육신"], ["chr.person", "그리스도의 인격과 두 본성"], ["chr.office", "삼중직"], ["chr.states", "낮아지심과 높아지심"], ["chr.atone", "대속"]] },
  { id: "sal", n: "구원과 은혜", sub: [["sal.spirit", "성령"], ["sal.call", "부르심"], ["sal.regen", "중생"], ["sal.faith", "믿음"], ["sal.just", "칭의"], ["sal.adopt", "양자"], ["sal.sanct", "성화와 회개"], ["sal.persev", "견인"], ["sal.assure", "확신"], ["sal.works", "선행과 감사"]] },
  { id: "law", n: "율법과 그리스도인의 삶", sub: [["law.moral", "율법과 그 쓰임"], ["law.ten", "십계명"], ["law.prayer", "기도"], ["law.lord", "주기도문"], ["law.sabbath", "안식일"]] },
  { id: "ch", n: "교회와 성례", sub: [["ch.church", "교회"], ["ch.office", "직분"], ["ch.discipline", "권징"], ["ch.word", "말씀"], ["ch.sacr", "성례 일반"], ["ch.baptism", "세례"], ["ch.supper", "성찬"]] },
  { id: "esc", n: "종말", sub: [["esc.death", "죽음과 중간 상태"], ["esc.resur", "부활"], ["esc.return", "재림"], ["esc.judg", "최후 심판"], ["esc.life", "영생"]] },
];
