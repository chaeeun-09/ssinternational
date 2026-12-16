export type NavItem = {
  label: string;
  href: string;
  children?: NavItem[];
};

// V2 정보구조(IA) 기준 GNB. 메뉴명/경로 변경은 이 파일에서만 한다.
// V1 실제 서브메뉴(화면 확인): 회사소개 3개, 장비현황 = 경호·경비 / 청소·미화
export const NAV: NavItem[] = [
  {
    label: "회사소개",
    href: "/about",
    children: [
      { label: "대표이사 인사말", href: "/about" },
      { label: "회사 연혁", href: "/about/history" },
      { label: "조직도", href: "/about/organization" },
      { label: "오시는 길", href: "/about/location" },
    ],
  },
  {
    label: "사업영역",
    href: "/services",
    children: [
      { label: "경호·경비", href: "/services/security" },
      { label: "건물종합관리", href: "/services/facility-management" },
      { label: "청소·미화", href: "/services/cleaning" },
      { label: "주차·차량통제", href: "/services/parking-control" },
      { label: "도급 현황", href: "/services/subcontract" },
    ],
  },
  {
    label: "주요실적",
    href: "/projects",
    children: [{ label: "실적 목록", href: "/projects" }],
  },
  {
    label: "견적문의",
    href: "/quote",
    children: [
      { label: "문의 폼", href: "/quote" },
      { label: "문의 완료", href: "/quote/complete" },
      { label: "문의 내역", href: "/quote/lookup" },
    ],
  },
  {
    label: "고객센터",
    href: "/support/notice",
    children: [
      { label: "공지사항", href: "/support/notice" },
      { label: "FAQ", href: "/support/faq" },
      { label: "보도자료", href: "/support/press" },
    ],
  },
];
