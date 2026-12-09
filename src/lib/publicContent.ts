// https://ssinternational.kr/ 및 https://ssinternational.kr/pages/hello
export const company = {
  name: "(주)에스에스인터내셔널",
  representative: "황정희",
  description: "경호 경비, 건물위생관리 전문회사",
  address: "전남광주통합특별시 광산구 마항6길 26",
  phone: "062 - 264 - 0112",
  phoneHref: "tel:062-264-0112",
  fax: "050-4479-1863",
};

// 핵심 가치 표기와 순서: https://ssinternational.kr/
export const companyValues = [
  ["신뢰", "투명한 경영으로 미래지향적인 기업"],
  ["환경", "청결하고 행복한 환경을 만드는 기업"],
  ["안전", "전문인력 배치 및 양성기업"],
  ["고객 만족", "고객을 먼저 생각하는 기업"],
] as const;

// 서비스 분야와 사진 순서: https://ssinternational.kr/의 분야별 사진 목록
export const serviceFields = [
  { title: "스포츠", description: "[골프장, 스포츠경기장 등]", photo: { file: "640780332", width: 179, height: 179, alt: "골프장에서 스윙하는 사람" } },
  { title: "의료기관", description: "[병원, 요양원 등]", photo: { file: "115749233", width: 320, height: 320, alt: "병실에서 환자를 살피는 의료진" } },
  { title: "건물 시설 관리", description: "[아파트, 오피스텔, 주상복합]", photo: { file: "128985853", width: 500, height: 333, alt: "도로에 접한 고층 건물 두 동" } },
  { title: "쇼핑시설", description: "[백화점, 아울렛]", photo: { file: "196702098", width: 1280, height: 853, alt: "여러 층의 매장이 보이는 백화점 내부" } },
  { title: "연예, 이벤트", description: "[콘서트, 팬싸인회 등]", photo: { file: "654550424", width: 320, height: 320, alt: "푸른 무대 조명 아래 손을 든 관객" } },
  { title: "기계 경비", description: "[CCTV관제, 감지기 등]", photo: { file: "139945233", width: 1471, height: 1107, alt: "기둥에 설치된 실외 CCTV 두 대" } },
  { title: "인력 경비", description: "[출입통제, 신변보호 등]", photo: { file: "930552948", width: 257, height: 196, alt: "경비 근무복을 입은 사람의 뒷모습" } },
  { title: "관공서", description: "[국가,지방자치단체]", photo: { file: "1745611378", width: 320, height: 320, alt: "광장에서 바라본 공공청사" } },
] as const;

// 주요 사업 제목·설명과 사진 순서: https://ssinternational.kr/
export const businessOverview = {
  facilities: {
    title: "건물종합관리",
    href: "/services/facility-management",
    description: "효율적인 시설물자재 사용 및 예방점검 수명연장, 관리서비스",
    photo: { file: "967681953", width: 1280, height: 960, alt: "유리 외벽의 고층 건물을 아래에서 본 모습" },
  },
  cleaning: {
    title: "미화전문인력",
    href: "/services/cleaning",
    description: "근무환경 청결 및 체계적인 관리시스템 건물가치상승",
    photo: { file: "1966896194", width: 200, height: 200, alt: "작업자들이 넓은 실내 바닥을 청소하는 모습" },
  },
  security: {
    title: "경호,경비,보안",
    href: "/services/security",
    description: "고객의 안전과 보호 및 위험요소를 사전에 차단",
    photo: { file: "388728281", width: 277, height: 182, alt: "검은색 차량 행렬 양옆에 정장 차림의 사람들이 걷는 모습" },
  },
  parking: {
    title: "주차, 차량통제",
    href: "/services/parking-control",
    description: "주차시설의 원활한 운영 및 철저한 관리시스템",
    photo: { file: "1263806159", width: 200, height: 200, alt: "실내 주차장 입구에서 차단기 앞에 대기 중인 차량" },
  },
} as const;

// 서비스 표기와 설명: https://ssinternational.kr/ 및 /pages/service
export const services = [
  { id: "security", title: "경호 경비", href: businessOverview.security.href, desc: businessOverview.security.description },
  { id: "cleaning", title: "청소 미화", href: businessOverview.cleaning.href, desc: businessOverview.cleaning.description },
  { id: "subcontract", title: "도급현황", href: "/services/subcontract", desc: "보안 Security · 미화 Cleaning" },
] as const;

type EquipmentItem = {
  label: string;
  photo?: { file: string; width: number; height: number; alt: string };
};

// https://ssinternational.kr/pages/gc 및 /pages/cw
export const equipment: Record<"security" | "cleaning", readonly EquipmentItem[]> = {
  security: [
    { label: "수송 버스", photo: { file: "563640432", width: 320, height: 320, alt: "검은색 승합 버스" } },
    { label: "출동 차량", photo: { file: "38592981", width: 320, height: 320, alt: "지붕이 높은 검은색 승합차" } },
    { label: "의전 차량", photo: { file: "799211468", width: 320, height: 320, alt: "검은색 세단" } },
    { label: "무전기", photo: { file: "1132955143", width: 372, height: 372, alt: "화면과 안테나가 있는 휴대용 무전기" } },
    { label: "리볼버 가스총" },
    { label: "삼단봉" },
    { label: "금속탐지기" },
    { label: "전기충격기" },
    { label: "도청탐지기" },
  ],
  cleaning: [
    { label: "고압세척기", photo: { file: "1866068230", width: 340, height: 274, alt: "바퀴가 달린 녹색 세척기" } },
    { label: "광택기", photo: { file: "1310481663", width: 340, height: 358, alt: "파란색 탑승형 바닥 관리 장비" } },
    { label: "건식 청소기", photo: { file: "785433152", width: 620, height: 653, alt: "앞쪽에 회전 솔이 달린 회색 탑승형 청소기" } },
    { label: "세제광택기", photo: { file: "1341027947", width: 340, height: 340, alt: "세제통과 원형 바닥 패드가 달린 장비" } },
    { label: "진공청소기", photo: { file: "1852823450", width: 340, height: 397, alt: "호스가 달린 노란색 진공청소기" } },
  ],
};

// https://ssinternational.kr/pages/service
export const subcontractGroups = [
  {
    title: "보안 Security",
    items: [
      ["현재", "광주 광산구 첨단종합병원"],
      ["종료", "광주 서구 다사랑병원"],
      ["종료", "광주 서구 서광주농협"],
      ["종료", "광주 테크노파크"],
      ["종료", "광주 보훈병원"],
    ],
  },
  {
    title: "미화 Cleaning",
    items: [
      ["현재", "광주 광산구 첨단종합병원"],
      ["현재", "광주 광산구 첨단재활요양병원"],
      ["현재", "광주 광산구 첨단 CMC타워"],
    ],
  },
] as const;

// https://ssinternational.kr/pages/history
export const history = [
  {
    era: "2020 ~",
    items: [
      ["2020-01", "산업 안전관리 회원사"],
      ["2021-01", "광주지역 청소년 선도단"],
      ["2021-05", "광주지방보훈청 제대군인센터 협력사"],
    ],
  },
  {
    era: "2019",
    items: [
      ["2019-01", "한국 경비협회 회원사"],
      ["2019-01", "한국 민간경호협회 회원사"],
      ["2019-07", "한국 건물위생관리 회원사"],
    ],
  },
  { era: "2018", items: [["2018-10", "주식회사 에스에스인터내셔널 창립"]] },
] as const;

// https://ssinternational.kr/pages/sss
export const projectGroups = [
  {
    id: "security",
    label: "[재개발, 재건축, 범죄예방, 경호실적]",
    featuredIndex: 0,
    names: [
      "순천 에코그라드호텔 시설경비",
      "화정 주공 분양사무실",
      "염주동 재개발 총회",
      "여수호텔 유치권",
      "산수동 재개발 재건축현장",
      "신가동 재개발 재건축현장",
      "학동 주택재개발 총회",
      "광주 동구주택재개발 총회",
    ],
  },
  {
    id: "cleaning",
    label: "[위생관리용역 실적]",
    featuredIndex: 1,
    names: [
      "상무 골프연습장",
      "빛고을 문화예술회관",
      "광주 서구 다온 한방병원",
      "광주 장수 한방병원",
      "한양수자인 모델하우스",
      "에듀파크 모델하우스",
      "힐스테이트 모델하우스",
      "푸르지오 모델하우스",
      "롯데 캐슬 모델하우스",
      "포스코 더 샵 모델하우스",
      "라인건설 입주점검",
      "세정아울렛",
    ],
  },
  {
    id: "events",
    label: "[행사용역 실적]",
    description: "행사역할대행, 교통통제, 주정차 관리, 교통정리, 안전관리",
    featuredIndex: 1,
    names: [
      "황룡강 길동무 꽃길 축제",
      "나주 읍성 문화축제",
      "장성군 노란꽃잔치",
      "장성군 꿈드림 캘리그라피 전시회",
      "백양단풍축제",
      "상상한마당축제",
    ],
  },
] as const;

// https://ssinternational.kr/pages/news
export const notice = {
  id: "notice-2024-04-29",
  title: "안녕하세요. 에스에스인터내셔널 홈페이지에 오신걸 환영합니다.",
  author: "관리자",
  date: "2024-04-29",
  href: "https://ssinternational.kr/boards/11/view?referer=%2Fpages%2Fnews",
};
