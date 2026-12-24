// 충남 지자체 체류지원 프로그램. 필드 뜻과 넣는 기준은 ../supportPrograms.js 머리말 참고.
import { PROGRAM_TYPE } from "./types.js";

export const CHUNGNAM_PROGRAMS = [
  {
    id: "yesan-week-2026",
    type: PROGRAM_TYPE.STAY_TRIP,
    name: "2026년 예산군 일주일살기 관광",
    city: "충남 예산군",
    benefits: [
      "1인 최대 56만 원 지원 (완료보고서·영수증 심사 후 실비 정산)",
      "성지혜윰길·시나브로 치유길과 주요 관광지 자유 체험",
      "지원 한도를 넘는 금액은 참가자 부담",
    ],
    // 2026-09-09에 올라온 재공고(공고일 9.8)가 첫 공고(8.24, 신청 8.31~,
    // 90명, 여행 9.7~11.30)를 대신한다. 참여 자격을 완화하고(나이 조건·
    // 구독자 1천 명 요건 삭제) 신청 9.14~, 70명, 여행 10.1~11.30으로
    // 다시 냈다. 지금 유효한 공고는 재공고라 그 값을 싣는다.
    start: "2026-09-14",
    // 첫 공고와 재공고 모두 신청 기간을 "○○ 09:00 ~"로만 적고 마감일이
    // 없다(선착순, 조기 마감 가능). 예전에는 end를 비워 "상시 모집"으로
    // 띄웠는데, 사업이 끝난 뒤에도 "모집 중"으로 남아서 여행 종료일
    // (11.30)을 마감일로 넣었다. 공고에 적힌 마감일이 아니다. 집계
    // 사이트의 "11.23 마감"은 공고에서 확인되지 않아 쓰지 않았다.
    end: "2026-11-30",
    target: "충남 외 주소지, SNS·블로그·유튜브 등 운영자 (구독자 수 제한 없음)",
    quota: "총 70명 (선착순)",
    stayWeeks: "6박 7일 (여행 10.1~11.30)",
    contact: "041-339-8930",
    url: "https://www.yesan.go.kr/bbs/BBSMSTR_000000000475/view.do?nttId=B000000178947Us1bC9",
    posted: "2026-09-09",
    checkedAt: "2026-12-25",
  },
  {
    id: "seocheon-halfprice-2026-2",
    type: PROGRAM_TYPE.STAY_TRIP,
    name: "2026 서천에 반하다 반값여행 (2차)",
    city: "충남 서천군",
    benefits: [
      "인정 여행경비의 50%를 모바일 서천사랑상품권으로 환급",
      "청년은 최대 70%까지 환급",
      "여행 전 전용 누리집에서 사전 신청·승인 필수",
    ],
    // 차수제라 지금 신청할 수 있는 회차만 싣는다. 1차(신청 9.7~9.13,
    // 여행 9.14~9.30)는 곧 끝나고, 3차는 신청 10.26~10.31·여행 11월이다.
    start: "2026-09-21",
    end: "2026-09-30",
    target: "서천·부여·보령·군산·익산 외 지역 거주자",
    // 인원 제한이 아니라 예산 범위 안에서 선착순이라 비워 둔다.
    quota: "",
    stayWeeks: "당일·숙박 모두 가능 (여행 10.1~10.31)",
    contact: "1660-1746",
    url: "https://seocheontour.kr/apply/1",
    posted: "",
    checkedAt: "2026-09-12",
  },
  {
    id: "boryeong-month-2026-h1",
    type: PROGRAM_TYPE.STAY_TRIP,
    name: "2026년 보령 한달살기 (상반기)",
    city: "충남 보령시",
    benefits: [
      "숙박비 팀당 1박 5만 원 이내",
      "부대비(식비·교통비) 팀당 1일 2만 원 이내",
      "체험활동비 1인 10만 원(7~10일) / 15만 원(11~30일)",
      "여행자보험비 1인 2만 원 이내",
    ],
    start: "2026-03-03",
    end: "2026-03-11",
    target: "충남 외 거주 만 19세 이상 1~2인 여행팀 (SNS 홍보 가능자)",
    quota: "10팀 이내 (팀당 1~2인)",
    stayWeeks: "6박 7일 ~ 29박 30일 (여행 3.30~6.14)",
    contact: "041-930-6564",
    url: "https://eminwon.brcn.go.kr/emwp/gov/mogaha/ntis/web/ofr/action/OfrAction.do?context=NTIS&jndinm=OfrNotAncmtEJB&method=selectOfrNotAncmt&methodnm=selectOfrNotAncmtRegst&not_ancmt_mgt_no=54813&not_ancmt_se_code=01%2C02%2C04&subCheck=N",
    posted: "2026-02-24",
    checkedAt: "2026-09-12",
  },
  {
    id: "buyeo-month-2026",
    type: PROGRAM_TYPE.STAY_TRIP,
    name: "2026 부여 한달살기 관광",
    city: "충남 부여군",
    benefits: ["팀당 최대 299만 원 지원", "숙박비·부대비·체험활동비·여행자보험비 지원"],
    start: "2026-04-01",
    end: "2026-04-10",
    // 모집 대상 조건은 첨부 공고문에만 있어 확인하지 못했다.
    target: "",
    quota: "10팀 내외 (팀당 1~2인)",
    stayWeeks: "6~29박 (여행 4.20~6.30)",
    contact: "041-830-2219",
    url: "https://www.buyeo.go.kr/html/kr/news/news_040202.html?GotoPage=80&mng_no=1918453&mode=V",
    posted: "2026-03-30",
    checkedAt: "2026-09-12",
  },
  {
    id: "nonsan-month-2026",
    type: PROGRAM_TYPE.STAY_TRIP,
    name: "2026년 논산 한달살기 관광",
    city: "충남 논산시",
    benefits: [
      "숙박비·부대비(식비·교통비)·체험활동비·여행자보험비 지원",
      "여행 경비의 절반 이상을 논산시에서 사용하는 조건",
    ],
    start: "2026-03-04",
    end: "2026-03-18",
    target: "공고일 기준 충남 외 주민등록 성인 (1팀 2명 이내)",
    quota: "10여 팀",
    stayWeeks: "최소 7일 ~ 최대 30일 (여행 3.23~6.30)",
    contact: "041-746-5152",
    url: "https://chaeun.nonsan.go.kr/kor/html/sub03/030106.html?mode=V&no=90c949f3a6f6db71dec6da0a6e7290c9",
    posted: "2026-03-04",
    checkedAt: "2026-09-12",
  },
  {
    id: "taean-week-2026",
    type: PROGRAM_TYPE.STAY_TRIP,
    name: "2026년 태안 일주일살기 관광사업",
    city: "충남 태안군",
    benefits: [
      "1인팀 최대 56만 원 / 2인팀 최대 68만 원 지원",
      "숙박비·부대비(식비·교통비)·체험활동비·여행자보험 실비 지원",
    ],
    start: "2026-03-16",
    end: "2026-04-08",
    target: "공고일 기준 충남 외 거주 만 19세 이상",
    quota: "25팀 이내 (팀당 1~2인)",
    stayWeeks: "6박 7일 (여행 4.20~5.31)",
    // 공고문에 담당자 이메일(dmsskf97@korea.kr)만 있고 전화번호가 없다.
    contact: "",
    url: "https://www.taean.go.kr/cop/bbs/BBSMSTR_000000000058/selectBoardArticle.do?kind=%EA%B4%80%EA%B4%91&nttId=1514305683",
    posted: "2026-03-20",
    checkedAt: "2026-09-12",
  },
  // ── 2026-12-25 추가분 ──────────────────────────────────────
  // 아래 세 마을은 그린대로 신청 시스템 값으로 대조했다. 대조 방법과 url을
  // 비운 이유, contact가 시군 귀농귀촌지원센터 번호인 이유는
  // supportPrograms/gangwon.js의 같은 날짜 주석 참고.
  {
    id: "gongju-sorangi-2026-2",
    type: PROGRAM_TYPE.RURAL_LIFE,
    name: "2026년 농촌에서 미리 살아보기 (공주 소랭이마을 2기)",
    city: "충남 공주시",
    benefits: [
      "숙소이용료·농촌체험 프로그램 비용 지원",
      "연수비 월 30만 원/인",
      "식비·교통비·생활용품은 미지급",
    ],
    start: "2026-07-20",
    end: "2026-07-31",
    target: "타 도시(동) 지역 거주 만 18~65세 세대주 (인접 시군 제외)",
    // 서울시농업기술센터 홍보글(agro.seoul.go.kr/archives/56493)에는
    // "3가구, 체험 9.1~11.27"로 나오지만, 그린대로 신청 시스템에는
    // "4가구 7명, 운영 9.7~11.27"로 올라 있고 같은 화면의 일정표도
    // 입소일을 9.7로 적었다. 신청을 받는 쪽의 값을 따랐다.
    quota: "4가구 (7명)",
    stayWeeks: "약 3개월 (운영 9.7~11.27)",
    contact: "041-840-8848",
    url: "",
    posted: "",
    checkedAt: "2026-12-25",
  },
  {
    id: "geumsan-jeokbyeok-2026-2",
    type: PROGRAM_TYPE.RURAL_LIFE,
    name: "2026년 농촌에서 살아보기 (금산 적벽강마을 2기)",
    city: "충남 금산군",
    // 그린대로에 지원 금액 항목이 없다. 숙박시설(201~204호)만 등록돼 있다.
    benefits: ["마을 숙소 제공"],
    start: "2026-10-19",
    end: "2026-10-28",
    target: "금산 귀농귀촌 의지가 있는 사람 (타 지역 살아보기 참여 경험자 불가)",
    quota: "3가구 (3명)",
    stayWeeks: "약 1개월 (운영 11.1~11.27)",
    contact: "041-750-3891",
    url: "",
    posted: "",
    checkedAt: "2026-12-25",
  },
  {
    id: "cheongyang-janggok-2026-2",
    type: PROGRAM_TYPE.RURAL_LIFE,
    name: "2026년 청양에서 살아보기 (칠갑산장곡마을 2기)",
    city: "충남 청양군",
    benefits: ["임시주거(숙소이용료) 지원", "프로그램 체험·운영 비용 지원"],
    start: "2026-09-01",
    end: "2026-09-16",
    target: "도시지역 거주 도시민 (2026년 최초 참가자 우선, 이전 참가자 불가)",
    quota: "2가구 (4명)",
    stayWeeks: "약 1.5개월 (운영 9.29~11.12)",
    contact: "041-940-4742",
    url: "",
    posted: "",
    checkedAt: "2026-12-25",
  },
];
