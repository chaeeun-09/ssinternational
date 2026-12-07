export type NavItem = {
  label: string;
  href: string;
  children?: NavItem[];
};

// V2 정보구조(IA) 기준 GNB. 메뉴명/경로 변경은 이 파일에서만 한다.
export const NAV: NavItem[] = [
  {
    label: "회사소개",
    href: "/about",
    children: [
      { label: "인사말·비전", href: "/about" },
      { label: "회사 연혁", href: "/about/history" },
      { label: "인증·면허", href: "/about/certifications" },
      { label: "오시는 길", href: "/about/location" },
    ],
  },
  {
    label: "사업영역",
    href: "/services",
    children: [
      { label: "장비 현황", href: "/services/equipment" },
      { label: "도급 서비스", href: "/services/subcontract" },
      { label: "진행 프로세스", href: "/services/process" },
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
