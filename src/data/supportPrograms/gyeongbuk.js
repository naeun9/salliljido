// 경북 지자체 체류지원 프로그램. 필드 뜻과 넣는 기준은 ../supportPrograms.js 머리말 참고.
import { PROGRAM_TYPE } from "./types.js";

export const GYEONGBUK_PROGRAMS = [
  {
    id: "yeongdeok-heal-stay-2026-4",
    type: PROGRAM_TYPE.STAY_TRIP,
    name: "영덕 치유 이음스테이션 (영덕 일주일 살기) 4회차",
    city: "경북 영덕군",
    benefits: [
      "숙박비 1일 6만 원, 최대 36만 원 지원",
      "체험비 4박 6만 원 / 6박 10만 원 지원",
      "참가비 5만 원은 영덕사랑상품권으로 전액 환급",
      "웨이마크 프리미엄 커리어 진단 지원",
    ],
    // 공고에 "~ 2026. 9. 13.(일) 23:59까지"만 적혀 있고 접수 시작일
    // 표기가 없다. 비워 두면 카드 신청 기간이 "~ 9.13"으로 나온다.
    // (기사에는 "4·5회차 9월 14일부터 모집"으로 나오는데 공고와 맞지
    //  않아 공고 쪽을 따랐다. 5회차 공고는 아직 올라오지 않았다.)
    start: "",
    end: "2026-09-13",
    target: "영덕군 외 타 지역 거주 만 20세 이상 청년·직장인 (SNS 홍보 가능자)",
    quota: "최대 20명",
    stayWeeks: "4박 또는 6박 (여행 10.1~10.7)",
    contact: "054-730-5883",
    url: "https://ydstay.kr/trip-info/tourProgram/detail?id=101",
    posted: "",
    checkedAt: "2026-09-12",
  },
  {
    id: "yeongdeok-heal-stay-2026",
    type: PROGRAM_TYPE.STAY_TRIP,
    name: "영덕 치유 이음스테이션 (영덕 일주일 살기) 2·3회차",
    city: "경북 영덕군",
    benefits: [
      "숙박비 1일 4만 원, 6박 기준 최대 24만 원 지원",
      "체험비 6박 기준 최대 10만 원 지원",
      "선상낚시 체험·로컬 네트워킹 프로그램 제공",
      "참가비 5만 원은 영덕사랑상품권으로 전액 환급",
    ],
    // 기본 모집은 7.27~8.13이고, 3회차 추가모집이 8.27까지였다. 마지막으로
    // 접수를 받은 날을 end로 둔다.
    start: "2026-07-27",
    end: "2026-08-27",
    target: "영덕군 외 타 지역 거주 만 20세 이상 청년·직장인 (SNS 홍보 가능자)",
    quota: "회차당 최대 20명",
    stayWeeks: "4박 또는 6박 7일",
    contact: "054-730-5883",
    url: "https://ydstay.kr/trip-info/tourProgram/detail?id=95",
    posted: "2026-07-27",
    checkedAt: "2026-09-12",
  },
  {
    id: "uiseong-live-2026-3",
    type: PROGRAM_TYPE.RURAL_LIFE,
    name: "2026년 의성 농촌에서 살아보기 (일산자두골마을 3기)",
    city: "경북 의성군",
    benefits: ["주거 공간 제공 (60박 61일)", "1인당 연수비 최대 30만 원 지원", "농촌 체험 프로그램 제공"],
    start: "2026-06-15",
    end: "2026-08-20",
    target: "만 65세 이하 도시(동)지역 거주자",
    quota: "4팀 (팀당 2명)",
    stayWeeks: "60박 61일 (운영 8.24~10.23)",
    contact: "054-830-6726",
    // ⚠️ 이 항목만 공식 공고 URL이 없다. 의성군 누리집(고시/공고,
    // 귀농귀촌정보센터, 농업기술센터)을 훑었지만 2026년 모집 공고를 찾지
    // 못했다. 모집 기간·인원·연수비는 한달러(monthler.kr) 프로그램 상세에
    // 적힌 값이고, 공고 원문으로 대조하지는 못했다.
    //
    // 그런데도 넣은 이유: 신청 기간이 확인돼 상태 자동 판정이 거짓말을
    // 하지 않고(이미 마감이다), 경북에 이런 사업이 있다는 사실 자체가
    // 내년을 준비하는 사람에게 쓸모가 있다. url을 비우면 카드가
    // "신청 페이지로 이동" 대신 "공고 확인 필요 · 문의처로 확인해 주세요"를
    // 보여 준다(components/support/ProgramCard.jsx).
    //
    // 한달러 링크를 url에 넣지 않는 이유: 공고 원문이 아니라 재가공된
    // 정보라 신청 근거가 될 수 없다. 대신 문의처를 남긴다 — 054-830-6726은
    // 의성군 농업기술센터 귀농귀촌팀 번호로, 이 사업 공고문에 적힌 담당
    // 번호가 아니라 귀농귀촌 사업을 맡는 부서 번호다.
    url: "",
    posted: "",
    checkedAt: "2026-09-13",
  },
  {
    id: "bonghwa-live-2026",
    type: PROGRAM_TYPE.RURAL_LIFE,
    name: "2026년 봉화愛살래 (체류형 귀농인의 집)",
    city: "경북 봉화군",
    benefits: ["소천면 모듈러주택 제공", "귀농·귀촌 교육 프로그램 제공 (월 10일 이상 참석 필수)"],
    start: "2026-01-20",
    end: "2026-03-13",
    target: "귀농·귀촌에 관심 있는 만 18~65세 도시민",
    quota: "8가구 (16명)",
    // 우리 서비스가 다루는 며칠~한 달보다 훨씬 길다. 그래도 지자체가 내건
    // 체류지원이라 빼지 않고, 유형 배지와 이 칸으로 성격을 드러낸다.
    stayWeeks: "8개월",
    contact: "054-679-6857",
    url: "https://www.bonghwa.go.kr/gobonghwa/bbs/board.php?bo_table=gotic&wr_id=568",
    posted: "2026-01-26",
    checkedAt: "2026-09-12",
  },
  // ── 2026-12-25 추가분 ──────────────────────────────────────
  // 아래 다섯 마을은 그린대로 신청 시스템 값으로 대조했다. 대조 방법과
  // url을 비운 이유, contact가 시군 귀농귀촌지원센터 번호인 이유는
  // supportPrograms/gangwon.js의 같은 날짜 주석 참고.
  {
    id: "andong-bongjeongsa-2026-3",
    type: PROGRAM_TYPE.RURAL_LIFE,
    name: "2026년 농촌에서 살아보기 (안동 봉정사국화마을 3기)",
    city: "경북 안동시",
    benefits: ["마을 숙소 제공", "연수비 30만 원 (기타소득 원천징수 후 지급)"],
    start: "2026-08-10",
    end: "2026-08-23",
    target: "2026년 최초 참가자 우선",
    quota: "5가구 (10명)",
    stayWeeks: "3주 (운영 9.2~9.23)",
    contact: "054-840-5854",
    url: "",
    posted: "",
    checkedAt: "2026-12-25",
  },
  {
    id: "yeongju-pikkeut-2026-2",
    type: PROGRAM_TYPE.RURAL_LIFE,
    name: "2026년 농촌에서 살아보기 (영주 피끝마을 2기)",
    city: "경북 영주시",
    benefits: ["마을 숙소 제공", "연수비 30만 원 (마지막 달은 만족도 조사 응답자에 한함)"],
    start: "2026-05-31",
    end: "2026-06-24",
    target: "2026년 최초 참가자 우선 (월 15일 의무 참여)",
    quota: "3가구 (3명)",
    stayWeeks: "3개월 (운영 7.1~9.30)",
    contact: "054-639-7323",
    url: "",
    posted: "",
    checkedAt: "2026-12-25",
  },
  {
    id: "cheongsong-goejeong-2026-1",
    type: PROGRAM_TYPE.RURAL_LIFE,
    name: "2026년 농촌에서 살아보기 (청송 괴정꽃돌마을 1기)",
    city: "경북 청송군",
    // 그린대로에 지원 금액·대상 항목이 없다. 숙박시설만 등록돼 있다.
    benefits: ["마을 숙소 제공"],
    start: "2026-05-26",
    end: "2026-06-15",
    target: "",
    quota: "3가구 (4명)",
    stayWeeks: "4개월 (운영 7.1~10.31)",
    contact: "054-870-6259",
    url: "",
    posted: "",
    checkedAt: "2026-12-25",
  },
  {
    id: "cheongdo-dangho-2026-2",
    type: PROGRAM_TYPE.RURAL_LIFE,
    name: "2026년 농촌에서 살아보기 (청도 당호리마을 2기)",
    city: "경북 청도군",
    benefits: ["마을 숙소 제공", "마을 프로그램 참여 시 연수비 30만 원", "식비·교통비·생활비는 본인 부담"],
    start: "2026-07-29",
    end: "2026-08-09",
    target: "타 시(동) 지역 거주 만 18세 이상 도시민",
    quota: "2가구 (4명)",
    stayWeeks: "1개월 (운영 8.18~9.16)",
    contact: "054-370-6523",
    url: "",
    posted: "",
    checkedAt: "2026-12-25",
  },
  {
    id: "uljin-baegam-2026-1",
    type: PROGRAM_TYPE.RURAL_LIFE,
    name: "2026년 농촌에서 살아보기 (울진 백암온천마을 1기)",
    city: "경북 울진군",
    // 그린대로에 지원 금액 항목이 없다. 숙박시설(펜션·카라반)만 등록돼 있다.
    benefits: ["마을 숙소 제공 (신청 시 배정)"],
    start: "2026-06-17",
    end: "2026-06-19",
    target: "도시지역 거주 만 65세 이하 (월 15일 이상 프로그램 참여 필수)",
    quota: "1가구 (2명)",
    stayWeeks: "약 2.5개월 (운영 6.19~8.30)",
    contact: "054-789-6752",
    url: "",
    posted: "",
    checkedAt: "2026-12-25",
  },
];
