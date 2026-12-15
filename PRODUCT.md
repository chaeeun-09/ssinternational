# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- Primary: people who need security services. This covers private security (개인경호), event security (행사 경호), personal protection (신변보호) for individuals, and facility managers who need guards or cleaning staff. Confirmed by the user.
- Secondary: building, facility, and institution managers who need staffing (인력배치) and cleaning services (청소 서비스). Confirmed by the user as an ongoing service line.
- Job: find the right service for a specific situation, judge whether the company is trustworthy, and contact it.

## Product Purpose
Company homepage for (주)에스에스인터내셔널. It presents the business areas and builds trust with visitors, then moves them to inquiry and consultation. Success means a visitor understands which service fits their need and contacts the company.

## Positioning
[Open: the user has not stated a mechanism or claim that a competitor could not copy. Record it when confirmed.]

## Operating Context
Visitors arrive from search or referral, read service descriptions, look for proof of trust (licenses, track record, history), and then call, use KakaoTalk, or submit an inquiry. The consultation path is the main conversion route.

## Capabilities and Constraints
- Four business areas: 건물종합관리, 미화전문인력, 경호·경비·보안, 주차·차량통제.
- Eight service fields listed on the homepage: 스포츠, 의료기관, 건물 시설 관리, 쇼핑시설, 연예·이벤트, 기계 경비, 인력 경비, 관공서.
- Existing stack: Next.js 16 app with React 19 and TypeScript; company data lives in `src/lib/publicContent.ts`.
- Undecided facts (placeholders in code, do not invent): 사업자등록번호, 상담 시간, 경비업 허가번호.

## Brand Commitments
- Name: (주)에스에스인터내셔널. Representative and contact data are in `src/lib/publicContent.ts`.
- Values in the company's own order: 신뢰 (투명한 경영으로 미래지향적인 기업), 환경 (청결하고 행복한 환경을 만드는 기업), 안전 (전문인력 배치 및 양성기업), 고객 만족 (고객을 먼저 생각하는 기업).

## Evidence on Hand
- Service photos in `public/company/` (business, equipment, fields, organization). The user confirmed usage rights.
- Company history (연혁) in `src/lib/publicContent.ts` (`history`, 2018 창립부터 2021까지 확인된 항목). The user approved showing it on the homepage.
- Business descriptions for each area in `src/lib/publicContent.ts`.
- Track record (실적) and certifications (인증): the user has not confirmed which materials to use; treat as open until supplied.

## Product Principles
1. Show the business areas first, then back each one with proof the company has.
2. Every page leads toward inquiry or consultation, with phone and KakaoTalk as the main routes.
3. Claims must come from confirmed facts. Use placeholders where data is missing, and do not add testimonials, pricing, or certifications that the company has not supplied.
4. Serve both the individual asking for protection and the manager buying staffing or cleaning.
