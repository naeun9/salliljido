// 강원 지자체 체류지원 프로그램. 필드 뜻과 넣는 기준은 ../supportPrograms.js 머리말 참고.
import { PROGRAM_TYPE } from "./types.js";

export const GANGWON_PROGRAMS = [
  {
    id: "yeongwol-live-2026",
    type: PROGRAM_TYPE.RURAL_LIFE,
    name: "2026년 강원에서 살아보기 (귀촌형)",
    city: "강원 영월군",
    benefits: [
      "예밀포도마을 주거 공간 1개월 무료 제공",
      "마을 프로그램 참여 시 연수비 월 10만 원",
      "영농 실습·지역민 교류 활동 지원",
      "수당 지급형 농작업 일자리 연계 가능",
    ],
    // 3기 신청 기간. 1기(5.20~7.1)·2기(7.10~8.3)는 이미 끝났고, 지금
    // 열려 있는 회차만 싣는다 — 끝난 회차까지 늘어놓으면 어느 걸 신청해야
    // 하는지 알 수 없다.
    start: "2026-08-10",
    end: "2026-09-14",
    target: "영월군 이주를 희망하는 타 지역 거주 도시민 (만 18세 이상)",
    quota: "5가구",
    stayWeeks: "1개월 (3기 9.28~10.27)",
    contact: "033-370-7883",
    url: "https://www.yw.go.kr/agri/selectBbsNttView.do?key=700&bbsNo=68&nttNo=154160",
    posted: "2026-05-27",
    checkedAt: "2026-09-12",
  },
  // ── 2026-12-25 추가분 ──────────────────────────────────────
  // 아래 "농촌에서 살아보기" 마을(산양·황룡·졸드루·황토구들)은 그린대로
  // (greendaero.go.kr, 농식품부 운영) 신청 시스템 값으로 대조했다. 상세
  // 화면 HTML은 견본 마을만 보여 주지만(../supportPrograms.js 머리말),
  // 그 화면이 불러오는 /svc/rfph/edc/live/apply/detail.do?vlg_mngno=…
  // &vlg_oper_mngno=… 응답(JSON)에는 마을별 신청·운영 기간과 모집
  // 가구·인원이 그대로 들어 있다. 날짜·인원·지원 내용은 그 응답 값이다.
  //
  // url을 비운 이유: 시군 공식 공고를 찾지 못했고, 그린대로 상세 링크는
  // 위 이유로 엉뚱한 마을을 보여 준다. 카드는 "공고 확인 필요"로 나온다.
  // contact는 그린대로에 마을마다 등록된 시군 귀농귀촌지원센터 번호다
  // (마을 운영자 개인 번호는 넣지 않는다).
  {
    id: "samcheok-sanyang-2026-2",
    type: PROGRAM_TYPE.RURAL_LIFE,
    name: "2026년 강원에서 살아보기 (삼척 산양마을 2기)",
    city: "강원 삼척시",
    benefits: [
      "마을 숙소 제공 (오리엔테이션 때 배정)",
      "연수비 10만 원 (마지막 달은 만족도 조사 응답자에 한함)",
      "참가자 보증금 30만 원",
    ],
    start: "2026-08-10",
    end: "2026-08-20",
    target: "2026년 최초 참가자 우선 (귀농형)",
    quota: "5가구 (7명)",
    stayWeeks: "3개월 (운영 9.1~11.30)",
    contact: "033-572-7727",
    url: "",
    posted: "",
    checkedAt: "2026-12-25",
  },
  {
    id: "yangyang-hwangryong-2026-2",
    type: PROGRAM_TYPE.RURAL_LIFE,
    name: "2026년 양양에서 살아보기 (황룡마을 2기)",
    city: "강원 양양군",
    benefits: [
      "숙박 제공 (1인 1실)",
      "체험비 제공 (식사·기타 비용은 참가자 부담)",
      "보증금 30만 원 선납 (정상 수료 시 환급)",
    ],
    start: "2026-07-15",
    end: "2026-08-17",
    target: "2026년 최초 참가자, 도시(동) 지역 거주 만 65세 미만, 자가차량 보유자",
    quota: "6가구 (6명)",
    stayWeeks: "2개월 (운영 9.1~10.30)",
    contact: "033-670-2863",
    url: "",
    posted: "",
    checkedAt: "2026-12-25",
  },
  {
    id: "jeongseon-joldru-2026-1",
    type: PROGRAM_TYPE.RURAL_LIFE,
    name: "2026년 강원에서 살아보기 (정선 졸드루마을 1기)",
    city: "강원 정선군",
    benefits: [
      "마을 숙소 제공 (분리형 원룸)",
      "연수비 지급 (마지막 달은 만족도 조사 응답자에 한함)",
      "참가자 보증금 30만 원",
    ],
    start: "2026-07-06",
    end: "2026-07-20",
    target: "2026년 살아보기 이력이 없는 신청자 우선",
    quota: "4가구 (6명)",
    stayWeeks: "약 4개월 (운영 8.3~11.30)",
    contact: "033-562-3245",
    url: "",
    posted: "",
    checkedAt: "2026-12-25",
  },
  {
    id: "pyeongchang-hwangto-2026-2",
    type: PROGRAM_TYPE.RURAL_LIFE,
    name: "2026년 강원에서 살아보기 (평창 황토구들마을 2기)",
    city: "강원 평창군",
    benefits: [
      "황토벽돌 독채 숙박 제공",
      "귀농귀촌 교육 프로그램 제공",
      "참가자 보증금 30만 원 (종료 후 반환)",
      "공동 경작 농사 비용은 참가자 부담",
    ],
    start: "2026-09-07",
    end: "2026-09-26",
    target: "평창 귀농귀촌 의지가 있는 당해 연도 최초 참가자 우선 (귀농형, 현장 면접)",
    quota: "3가구 (3명)",
    stayWeeks: "1개월 (운영 10.1~10.31)",
    contact: "033-330-1387",
    url: "",
    posted: "",
    checkedAt: "2026-12-25",
  },
  // 이하 세 건은 시군 공식 공고 원문으로 대조했다.
  {
    id: "yeongwol-farmhouse-rent-2027",
    type: PROGRAM_TYPE.RURAL_LIFE,
    name: "2027년 귀농인의 집 임대료 지원사업 입주자 모집",
    city: "강원 영월군",
    benefits: [
      "군 지정 귀농인의 집 월 임대료 50% 지원 (최대 월 20만 원)",
      "공과금·보증금은 별도 (입주자 부담)",
    ],
    // 공고가 "2026. 12. 21.(월) ~ 모집 완료 시까지"라 마감일이 없다.
    // 예산 일주일살기와 같은 방식으로 end를 비워 "상시 모집"으로 띄운다.
    start: "2026-12-21",
    end: null,
    target: "만 65세 이하 예비 귀농·귀촌인 (직장 재직자·사업자 등록자·기수혜자 등 제외)",
    quota: "6세대",
    stayWeeks: "2027년 1~12월 지원",
    contact: "033-370-7883",
    url: "https://www.yw.go.kr/www/selectBbsNttView.do?key=273&bbsNo=17&nttNo=160929",
    posted: "2026-12-21",
    checkedAt: "2026-12-25",
  },
  {
    id: "taebaek-month-2026-h2",
    type: PROGRAM_TYPE.RURAL_LIFE,
    name: "2026년 귀농·귀촌 유치 지원사업 (귀농인을 위한 태백 한 달 살기) 하반기",
    city: "강원 태백시",
    benefits: ["거주·체험 프로그램비 1인(팀)당 1일 5만 원 지원"],
    start: "2026-07-24",
    end: "2026-08-07",
    target: "태백시 외 지역에 주민등록을 둔 태백 귀농·귀촌 희망자",
    quota: "6팀 (9월 3팀·10월 3팀)",
    stayWeeks: "최소 2주 ~ 최대 1개월 (9~10월)",
    contact: "033-550-2995",
    url: "https://www.taebaek.go.kr/www/selectBbsNttView.do?key=352&bbsNo=25&nttNo=182705",
    posted: "2026-07-20",
    checkedAt: "2026-12-25",
  },
  {
    id: "hongcheon-farmhouse-2026-pungam",
    type: PROGRAM_TYPE.RURAL_LIFE,
    name: "귀농인의 집 입주 희망자 모집 (서석면 풍암2리, 3호)",
    city: "강원 홍천군",
    benefits: [
      "서석면 단독주택(40.74㎡) 임시 거주 시설 제공",
      "보증금 100만 원·월세 20만 원 (입주자 부담)",
      "전기·수도·가스 등 운영 경비는 입주자 부담",
    ],
    // 게시글 본문에는 연도 없이 "9. 29. ~ 11. 9."만 있다. 첨부 공고문
    // (2026년 9월 29일자)에 "2026. 9. 29. ~ 11. 9."로 적혀 있어 확정했다.
    start: "2026-09-29",
    end: "2026-11-09",
    target: "읍·면 외 지역 1년 이상 거주, 홍천 정착 희망 1961.1.1 이후 출생자",
    quota: "1동",
    stayWeeks: "1년 (1회 3개월 한도 연장 가능)",
    contact: "033-430-4165",
    url: "https://www.hongcheon.go.kr/agri/selectBbsNttView.do?key=1102&bbsNo=25&nttNo=144873",
    posted: "2026-09-30",
    checkedAt: "2026-12-25",
  },
];
