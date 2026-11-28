/* ==========================================================================
   명리 기초 상수 테이블
   - 천간/지지, 오행, 십신, 지장간, 십이운성, 납음오행, 신살, 합충
   ========================================================================== */

export type Element = "목" | "화" | "토" | "금" | "수";
export type Polarity = "양" | "음";
export type Gender = "M" | "F";
export type TenGod =
  | "비견" | "겁재" | "식신" | "상관" | "편재"
  | "정재" | "편관" | "정관" | "편인" | "정인";
export type Stage =
  | "장생" | "목욕" | "관대" | "건록" | "제왕" | "쇠"
  | "병" | "사" | "묘" | "절" | "태" | "양";

export interface Stem {
  ko: string;
  han: string;
  element: Element;
  polarity: Polarity;
  symbol: string;
}
export interface Branch {
  ko: string;
  han: string;
  animal: string;
  element: Element;
  polarity: Polarity;
}

export const STEMS: Stem[] = [
  { ko: "갑", han: "甲", element: "목", polarity: "양", symbol: "큰 소나무" },
  { ko: "을", han: "乙", element: "목", polarity: "음", symbol: "화초와 덩굴" },
  { ko: "병", han: "丙", element: "화", polarity: "양", symbol: "한낮의 태양" },
  { ko: "정", han: "丁", element: "화", polarity: "음", symbol: "촛불과 별빛" },
  { ko: "무", han: "戊", element: "토", polarity: "양", symbol: "큰 산과 제방" },
  { ko: "기", han: "己", element: "토", polarity: "음", symbol: "기름진 밭" },
  { ko: "경", han: "庚", element: "금", polarity: "양", symbol: "무쇠와 바위" },
  { ko: "신", han: "辛", element: "금", polarity: "음", symbol: "보석과 은침" },
  { ko: "임", han: "壬", element: "수", polarity: "양", symbol: "바다와 큰 강" },
  { ko: "계", han: "癸", element: "수", polarity: "음", symbol: "이슬과 봄비" },
];

export const BRANCHES: Branch[] = [
  { ko: "자", han: "子", animal: "쥐", element: "수", polarity: "양" },
  { ko: "축", han: "丑", animal: "소", element: "토", polarity: "음" },
  { ko: "인", han: "寅", animal: "호랑이", element: "목", polarity: "양" },
  { ko: "묘", han: "卯", animal: "토끼", element: "목", polarity: "음" },
  { ko: "진", han: "辰", animal: "용", element: "토", polarity: "양" },
  { ko: "사", han: "巳", animal: "뱀", element: "화", polarity: "음" },
  { ko: "오", han: "午", animal: "말", element: "화", polarity: "양" },
  { ko: "미", han: "未", animal: "양", element: "토", polarity: "음" },
  { ko: "신", han: "申", animal: "원숭이", element: "금", polarity: "양" },
  { ko: "유", han: "酉", animal: "닭", element: "금", polarity: "음" },
  { ko: "술", han: "戌", animal: "개", element: "토", polarity: "양" },
  { ko: "해", han: "亥", animal: "돼지", element: "수", polarity: "음" },
];

export const ELEMENTS: Element[] = ["목", "화", "토", "금", "수"];

export const ELEMENT_META: Record<
  Element,
  { han: string; season: string; color: string; colorSoft: string; keyword: string; organ: string; taste: string; direction: string }
> = {
  목: { han: "木", season: "봄", color: "#3F7A57", colorSoft: "#E7EFE6", keyword: "성장·기획", organ: "간·눈", taste: "신맛", direction: "동쪽" },
  화: { han: "火", season: "여름", color: "#B8452C", colorSoft: "#F8E7E0", keyword: "열정·표현", organ: "심장·혈관", taste: "쓴맛", direction: "남쪽" },
  토: { han: "土", season: "환절기", color: "#9C7C3C", colorSoft: "#F3EAD6", keyword: "중심·신뢰", organ: "위장·근육", taste: "단맛", direction: "중앙" },
  금: { han: "金", season: "가을", color: "#6E7887", colorSoft: "#E9ECF0", keyword: "결단·질서", organ: "폐·피부", taste: "매운맛", direction: "서쪽" },
  수: { han: "水", season: "겨울", color: "#33556F", colorSoft: "#E4EBF1", keyword: "지혜·유연", organ: "신장·귀", taste: "짠맛", direction: "북쪽" },
};

/** 상생(생) / 상극(극) 관계 */
export const GENERATES: Record<Element, Element> = { 목: "화", 화: "토", 토: "금", 금: "수", 수: "목" };
export const CONTROLS: Record<Element, Element> = { 목: "토", 화: "금", 토: "수", 금: "목", 수: "화" };

export const TEN_GODS: TenGod[] = ["비견", "겁재", "식신", "상관", "편재", "정재", "편관", "정관", "편인", "정인"];

export const TEN_GOD_META: Record<TenGod, { han: string; group: "비겁" | "식상" | "재성" | "관성" | "인성"; keyword: string; oneLine: string }> = {
  비견: { han: "比肩", group: "비겁", keyword: "자존·동료", oneLine: "나와 같은 기운으로 서는 사람. 스스로의 기준이 또렷한 자리" },
  겁재: { han: "劫財", group: "비겁", keyword: "경쟁·추진", oneLine: "판을 키우는 경쟁심. 사람과 부딪히며 성장하는 자리" },
  식신: { han: "食神", group: "식상", keyword: "재능·여유", oneLine: "내 안에서 저절로 우러나는 재능과 먹을복" },
  상관: { han: "傷官", group: "식상", keyword: "표현·혁신", oneLine: "틀을 깨는 표현력. 남이 못 하는 방식을 찾아내는 자리" },
  편재: { han: "偏財", group: "재성", keyword: "모험·유통", oneLine: "크게 벌이고 크게 굴리는 사업형 재물" },
  정재: { han: "正財", group: "재성", keyword: "축적·성실", oneLine: "땀의 크기만큼 쌓이는 알짜 자산" },
  편관: { han: "偏官", group: "관성", keyword: "돌파·책임", oneLine: "압박을 이겨내는 카리스마와 현장의 책임" },
  정관: { han: "正官", group: "관성", keyword: "명예·질서", oneLine: "신뢰와 규칙으로 쌓는 반듯한 이름" },
  편인: { han: "偏印", group: "인성", keyword: "탐구·전문", oneLine: "남들이 지나치는 것을 파고드는 전문성" },
  정인: { han: "正印", group: "인성", keyword: "배움·후원", oneLine: "나를 길러주는 배움과 조건 없는 후원" },
};

/** 지장간 (여기·중기·본기 순) */
export const HIDDEN_STEMS: Record<string, string[]> = {
  자: ["계"],
  축: ["계", "신", "기"],
  인: ["무", "병", "갑"],
  묘: ["갑", "을"],
  진: ["을", "계", "무"],
  사: ["무", "경", "병"],
  오: ["병", "기", "정"],
  미: ["정", "을", "기"],
  신: ["무", "임", "경"],
  유: ["경", "신"],
  술: ["신", "정", "무"],
  해: ["무", "갑", "임"],
};

/** 십이운성: 간지 순서(자~해) */
export const TWELVE_STAGES: Record<string, Stage[]> = {
  갑: ["목욕", "관대", "건록", "제왕", "쇠", "병", "사", "묘", "절", "태", "양", "장생"],
  을: ["병", "쇠", "제왕", "건록", "관대", "목욕", "장생", "양", "태", "절", "묘", "사"],
  병: ["태", "양", "장생", "목욕", "관대", "건록", "제왕", "쇠", "병", "사", "묘", "절"],
  정: ["절", "묘", "사", "병", "쇠", "제왕", "건록", "관대", "목욕", "장생", "양", "태"],
  무: ["태", "양", "장생", "목욕", "관대", "건록", "제왕", "쇠", "병", "사", "묘", "절"],
  기: ["절", "묘", "사", "병", "쇠", "제왕", "건록", "관대", "목욕", "장생", "양", "태"],
  경: ["사", "묘", "절", "태", "양", "장생", "목욕", "관대", "건록", "제왕", "쇠", "병"],
  신: ["장생", "양", "태", "절", "묘", "사", "병", "쇠", "제왕", "건록", "관대", "목욕"],
  임: ["제왕", "쇠", "병", "사", "묘", "절", "태", "양", "장생", "목욕", "관대", "건록"],
  계: ["건록", "관대", "목욕", "장생", "양", "태", "절", "묘", "사", "병", "쇠", "제왕"],
};

export const STAGE_MEANING: Record<Stage, { keyword: string; text: string }> = {
  장생: { keyword: "시작·총애", text: "갓 태어난 생명처럼 주변의 돌봄과 기회가 따르는 자리입니다. 새로 시작하는 일에서 특히 힘이 납니다." },
  목욕: { keyword: "인기·변모", text: "많은 사람 앞에 서고 시선을 받는 자리입니다. 감정의 기복과 마무리의 흐트러짐을 스스로 다스려야 합니다." },
  관대: { keyword: "성장·도전", text: "관을 쓰고 세상에 나서는 청년의 기세입니다. 배움을 실전으로 옮길 때 성취가 빠릅니다." },
  건록: { keyword: "자립·안정", text: "스스로 밥벌이를 일구는 단단한 자리입니다. 남에게 기대지 않고 자기 몫을 만들어 냅니다." },
  제왕: { keyword: "전성·주도", text: "기운이 정점에 이른 자리입니다. 주도권이 강한 만큼 독선으로 흐르지 않도록 살피는 것이 관건입니다." },
  쇠: { keyword: "노련·정리", text: "힘을 아껴 요긴하게 쓰는 법을 아는 자리입니다. 물러설 때와 밀어붙일 때를 구분하면 오래갑니다." },
  병: { keyword: "감수성·돌봄", text: "남의 마음을 잘 읽고 돌보는 자리입니다. 감정을 혼자 삼키지 말고 표현의 통로를 만들어 두십시오." },
  사: { keyword: "사색·몰입", text: "밖으로 뻗기보다 안으로 모으는 자리입니다. 한 분야를 깊이 파고들 때 남이 못 하는 결과가 나옵니다." },
  묘: { keyword: "저축·내실", text: "실속을 챙기고 조용히 쌓아 두는 자리입니다. 드러내지 않아도 결국 남는 것은 이 사람의 몫이 됩니다." },
  절: { keyword: "반전·전환", text: "끊어지고 다시 이어지는 자리입니다. 막힌 지점에서 방향을 바꾸는 결단이 곧 재기의 시작이 됩니다." },
  태: { keyword: "가능성·상상", text: "아직 모습을 드러내지 않은 씨앗의 자리입니다. 상상하고 설계하는 힘이 실제 성취의 크기를 만듭니다." },
  양: { keyword: "보호·충전", text: "보호받으며 힘을 기르는 자리입니다. 서두르지 않고 때를 기다릴 때 가장 멀리 갑니다." },
};

/** 60갑자 납음오행 */
export const NAYIN: [string, string][] = [
  ["해중금", "海中金"], ["노중화", "爐中火"], ["대림목", "大林木"], ["노방토", "路傍土"], ["검봉금", "劍鋒金"],
  ["산두화", "山頭火"], ["간하수", "澗下水"], ["성두토", "城頭土"], ["백랍금", "白蠟金"], ["양류목", "楊柳木"],
  ["천중수", "泉中水"], ["옥상토", "屋上土"], ["벽력화", "霹靂火"], ["송백목", "松柏木"], ["장류수", "長流水"],
  ["사중금", "沙中金"], ["산하화", "山下火"], ["평지목", "平地木"], ["벽상토", "壁上土"], ["금박금", "金箔金"],
  ["복등화", "覆燈火"], ["천하수", "天河水"], ["대역토", "大驛土"], ["차전금", "釵釧金"], ["상자목", "桑柘木"],
  ["대계수", "大溪水"], ["사중토", "沙中土"], ["천상화", "天上火"], ["석류목", "石榴木"], ["대해수", "大海水"],
];

/** 천간합 / 지지육합 / 삼합 / 방합 / 충 / 형 / 파 / 해 */
export const STEM_COMBOS: { pair: [string, string]; element: Element; name: string }[] = [
  { pair: ["갑", "기"], element: "토", name: "갑기합" },
  { pair: ["을", "경"], element: "금", name: "을경합" },
  { pair: ["병", "신"], element: "수", name: "병신합" },
  { pair: ["정", "임"], element: "목", name: "정임합" },
  { pair: ["무", "계"], element: "화", name: "무계합" },
];

export const BRANCH_COMBOS: { pair: [string, string]; element: Element; name: string }[] = [
  { pair: ["자", "축"], element: "토", name: "자축합" },
  { pair: ["인", "해"], element: "목", name: "인해합" },
  { pair: ["묘", "술"], element: "화", name: "묘술합" },
  { pair: ["진", "유"], element: "금", name: "진유합" },
  { pair: ["사", "신"], element: "수", name: "사신합" },
  { pair: ["오", "미"], element: "토", name: "오미합" },
];

export const TRIPLE_COMBOS: { members: string[]; element: Element; name: string }[] = [
  { members: ["신", "자", "진"], element: "수", name: "신자진 삼합" },
  { members: ["인", "오", "술"], element: "화", name: "인오술 삼합" },
  { members: ["사", "유", "축"], element: "금", name: "사유축 삼합" },
  { members: ["해", "묘", "미"], element: "목", name: "해묘미 삼합" },
];

export const CLASHES: [string, string][] = [
  ["자", "오"], ["축", "미"], ["인", "신"], ["묘", "유"], ["진", "술"], ["사", "해"],
];

export const HARM_PAIRS: [string, string][] = [
  ["자", "미"], ["축", "오"], ["인", "사"], ["묘", "진"], ["신", "해"], ["유", "술"],
];

export const BREAK_PAIRS: [string, string][] = [
  ["자", "유"], ["오", "묘"], ["진", "축"], ["미", "술"], ["인", "해"], ["사", "신"],
];

/** 신살 기준표 */
export const CHEONEUL: Record<string, string[]> = {
  갑: ["축", "미"], 을: ["자", "신"], 병: ["해", "자"], 정: ["유", "해"], 무: ["축", "미"],
  기: ["자", "신"], 경: ["축", "미"], 신: ["인", "오"], 임: ["묘", "사"], 계: ["묘", "사"],
};
export const MUNCHANG: Record<string, string[]> = {
  갑: ["사"], 을: ["오"], 병: ["신"], 정: ["유"], 무: ["신"], 기: ["유"], 경: ["해"], 신: ["자"], 임: ["인"], 계: ["묘"],
};
/** 삼합국 기준 도화·역마·화개 */
export const SAMHAP_GROUP: Record<string, { members: string[]; dohwa: string; yeokma: string; hwagae: string; name: string }> = {
  신: { members: ["신", "자", "진"], dohwa: "유", yeokma: "인", hwagae: "진", name: "수국" },
  자: { members: ["신", "자", "진"], dohwa: "유", yeokma: "인", hwagae: "진", name: "수국" },
  진: { members: ["신", "자", "진"], dohwa: "유", yeokma: "인", hwagae: "진", name: "수국" },
  인: { members: ["인", "오", "술"], dohwa: "묘", yeokma: "신", hwagae: "술", name: "화국" },
  오: { members: ["인", "오", "술"], dohwa: "묘", yeokma: "신", hwagae: "술", name: "화국" },
  술: { members: ["인", "오", "술"], dohwa: "묘", yeokma: "신", hwagae: "술", name: "화국" },
  사: { members: ["사", "유", "축"], dohwa: "오", yeokma: "해", hwagae: "축", name: "금국" },
  유: { members: ["사", "유", "축"], dohwa: "오", yeokma: "해", hwagae: "축", name: "금국" },
  축: { members: ["사", "유", "축"], dohwa: "오", yeokma: "해", hwagae: "축", name: "금국" },
  해: { members: ["해", "묘", "미"], dohwa: "자", yeokma: "사", hwagae: "미", name: "목국" },
  묘: { members: ["해", "묘", "미"], dohwa: "자", yeokma: "사", hwagae: "미", name: "목국" },
  미: { members: ["해", "묘", "미"], dohwa: "자", yeokma: "사", hwagae: "미", name: "목국" },
};
export const HONGYEOM: Record<string, string> = {
  갑: "오", 을: "오", 병: "인", 정: "미", 무: "진", 기: "진", 경: "술", 신: "유", 임: "자", 계: "신",
};
export const YANGIN: Record<string, string> = { 갑: "묘", 병: "오", 무: "오", 경: "유", 임: "자" };
export const GOEGANG = ["경진", "경술", "임진", "임술"];
export const BAEGHO = ["갑진", "을미", "병술", "정축", "무진", "임술", "계축"];
export const CHEONDEOK: Record<string, string> = {
  인: "정", 묘: "신", 진: "임", 사: "신", 오: "해", 미: "갑", 신: "계", 유: "인", 술: "병", 해: "을", 자: "사", 축: "경",
};
export const WOLDDEOK: Record<string, string> = {
  인: "병", 오: "병", 술: "병", 신: "임", 자: "임", 진: "임", 해: "갑", 묘: "갑", 미: "갑", 사: "경", 유: "경", 축: "경",
};

export const SEASON_OF_BRANCH: Record<string, string> = {
  인: "봄", 묘: "봄", 진: "봄",
  사: "여름", 오: "여름", 미: "여름",
  신: "가을", 유: "가을", 술: "가을",
  해: "겨울", 자: "겨울", 축: "겨울",
};

export const MONTH_BRANCH_KO: Record<number, string> = {
  1: "축", 2: "인", 3: "묘", 4: "진", 5: "사", 6: "오",
  7: "미", 8: "신", 9: "유", 10: "술", 11: "해", 12: "자",
};

export const STEM_INDEX: Record<string, number> = Object.fromEntries(STEMS.map((s, i) => [s.ko, i]));
export const BRANCH_INDEX: Record<string, number> = Object.fromEntries(BRANCHES.map((b, i) => [b.ko, i]));
export const STEM_BY_KO: Record<string, Stem> = Object.fromEntries(STEMS.map((s) => [s.ko, s]));
export const BRANCH_BY_KO: Record<string, Branch> = Object.fromEntries(BRANCHES.map((b) => [b.ko, b]));
export const STEM_BY_HAN: Record<string, Stem> = Object.fromEntries(STEMS.map((s) => [s.han, s]));
export const BRANCH_BY_HAN: Record<string, Branch> = Object.fromEntries(BRANCHES.map((b) => [b.han, b]));

/** 한자 간지 1글자 → 한글 */
export function stemKo(x: string): string {
  return STEM_BY_KO[x] ? x : (STEM_BY_HAN[x]?.ko ?? x);
}
export function branchKo(x: string): string {
  return BRANCH_BY_KO[x] ? x : (BRANCH_BY_HAN[x]?.ko ?? x);
}

export function relation(from: Element, to: Element): "same" | "generate" | "generated" | "control" | "controlled" {
  if (from === to) return "same";
  if (GENERATES[from] === to) return "generate";
  if (GENERATES[to] === from) return "generated";
  if (CONTROLS[from] === to) return "control";
  return "controlled";
}

export function tenGodOf(dayStem: string, targetStem: string): TenGod {
  const me = STEM_BY_KO[dayStem];
  const you = STEM_BY_KO[targetStem];
  const rel = relation(me.element, you.element);
  const same = me.polarity === you.polarity;
  switch (rel) {
    case "same": return same ? "비견" : "겁재";
    case "generate": return same ? "식신" : "상관";
    case "control": return same ? "편재" : "정재";
    case "controlled": return same ? "편관" : "정관";
    case "generated": return same ? "편인" : "정인";
  }
}

/** 일간 → 대상 오행의 십신(음양 무관, 지지 십신 표기용) */
export function tenGodOfElement(dayStem: string, element: Element): TenGod {
  const me = STEM_BY_KO[dayStem];
  const rel = relation(me.element, element);
  switch (rel) {
    case "same": return "비견";
    case "generate": return "식신";
    case "control": return "편재";
    case "controlled": return "편관";
    case "generated": return "정인";
  }
}

export function stageOf(dayStem: string, branch: string): Stage {
  return TWELVE_STAGES[dayStem][BRANCH_INDEX[branch]];
}

export function nayinOf(index60: number): { ko: string; han: string } {
  const [ko, han] = NAYIN[Math.floor(index60 / 2) % 30];
  return { ko, han };
}

/** 60갑자 index (0-based) */
export function sexagenaryIndex(stem: string, branch: string): number {
  const s = STEM_INDEX[stem];
  const b = BRANCH_INDEX[branch];
  for (let i = 0; i < 60; i++) {
    if (i % 10 === s && i % 12 === b) return i;
  }
  return 0;
}

/** 공망(空亡): 일주 기준 */
export function emptinessOf(dayStem: string, dayBranch: string): string[] {
  const idx = sexagenaryIndex(dayStem, dayBranch);
  const groupStart = idx - (idx % 10);
  const usedBranches = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => (groupStart + k) % 12);
  const all = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  return all.filter((b) => !usedBranches.includes(b)).map((b) => BRANCHES[b].ko);
}

export const HOUR_OPTIONS: { value: number; label: string }[] = [
  { value: 0, label: "자시 子時 · 23:00–00:59" },
  { value: 1, label: "축시 丑時 · 01:00–02:59" },
  { value: 3, label: "인시 寅時 · 03:00–04:59" },
  { value: 5, label: "묘시 卯時 · 05:00–06:59" },
  { value: 7, label: "진시 辰時 · 07:00–08:59" },
  { value: 9, label: "사시 巳時 · 09:00–10:59" },
  { value: 11, label: "오시 午時 · 11:00–12:59" },
  { value: 13, label: "미시 未時 · 13:00–14:59" },
  { value: 15, label: "신시 申時 · 15:00–16:59" },
  { value: 17, label: "유시 酉時 · 17:00–18:59" },
  { value: 19, label: "술시 戌時 · 19:00–20:59" },
  { value: 21, label: "해시 亥時 · 21:00–22:59" },
];
