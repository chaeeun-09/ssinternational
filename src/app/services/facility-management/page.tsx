import ServiceDetail from "@/components/services/ServiceDetail";
import { businessOverview, equipment, history, projectGroups, subcontractGroups } from "@/lib/publicContent";

export const metadata = { title: "건물종합관리" };

// 도급 현황에서 지금("현재") 맡고 있는 현장
const nowSites = (title: string) =>
  (subcontractGroups.find((g) => g.title.startsWith(title))?.items ?? []).filter(([s]) => s === "현재").map(([, n]) => n);
const associations = (history.find((g) => g.era === "2019")?.items ?? []).length;
const cleaningWorks = projectGroups.find((g) => g.id === "cleaning")?.names ?? [];
const cleaningGear = equipment.cleaning.flatMap((e) => (e.photo ? [{ label: e.label, file: e.photo.file, alt: e.photo.alt }] : []));

export default function FacilityManagementPage() {
  return (
    <ServiceDetail
      id="fm"
      title="건물종합관리"
      hero={{ folder: "business", file: businessOverview.facilities.photo.file }}
      lead={"경비부터 미화, 주차, 시설 점검까지\n건물 운영을 한 회사에 맡기세요"}
      intro={{
        title: "건물종합관리란?",
        text: "경비, 미화, 주차, 시설 점검을 업체마다 따로 맡기지 않고,\n한 회사가 건물 운영에 필요한 인력을 함께 배치하고 관리하는 서비스입니다.",
      }}
      facts={[
        { label: "경찰청 경비업 허가", value: "제318호" },
        { label: "위생관리 실적", value: `${cleaningWorks.length}곳` },
        { label: "지금 미화를 맡은 곳", value: `${nowSites("미화").length}곳` },
        { label: "협회 회원사", value: `${associations}개` },
      ]}
      worries={{
        title: "이런 고민, 건물종합관리로 해결하세요",
        items: [
          { photo: { folder: "fields", file: "930552948" }, q: "경비와 미화 업체를\n따로 관리하기 번거로워요" },
          { photo: { folder: "business", file: "1966896194" }, q: "건물 청결 상태가\n들쭉날쭉해요" },
          { photo: { folder: "business", file: "1263806159" }, q: "주차장 운영이\n늘 혼잡해요" },
          { photo: { folder: "fields", file: "128985853" }, q: "시설이 낡아 가는 게\n걱정돼요" },
        ],
      }}
      parts={{
        title: "건물종합관리 서비스 구성",
        items: [
          { photo: { folder: "fields", file: "139945233" }, title: "시설 경비", desc: "출입 통제와 CCTV 관제로\n건물 안팎을 지킵니다" },
          { photo: { folder: "business", file: "1966896194" }, title: "미화", desc: "전문 장비를 갖춘 인력이\n근무 환경을 깨끗하게" },
          { photo: { folder: "business", file: "1263806159" }, title: "주차·차량 통제", desc: "주차시설 운영과\n차량 흐름 관리" },
          { photo: { folder: "business", file: "967681953" }, title: "시설 점검", desc: "예방점검과 시설물 자재 관리로\n수명 연장" },
        ],
      }}
      band={{
        photo: { folder: "fields", file: "139945233", alt: "기둥에 설치된 실외 CCTV 두 대" },
        title: "경비업 허가를 받은 회사가\n직접 운영하는 시설 관리",
        text: "광주경찰청 경비업 허가(제318호)를 받은 경비업체가 경비 인력을 직접 배치하고 관리합니다.",
      }}
      cards={[
        {
          kind: "sites",
          title: "보안과 미화를\n한 현장에서 함께",
          text: "업체가 하나라 연락 창구도 하나입니다. 지금 함께 맡고 있는 현장입니다.",
          sites: subcontractGroups.flatMap((g) =>
            g.items.filter(([s]) => s === "현재").map(([, n]) => ({ tag: g.title.split(" ")[0], name: n })),
          ),
        },
        { kind: "gear", title: "미화 장비를\n직접 보유", text: "바닥 세척부터 광택까지 필요한 장비를 가지고 현장에 갑니다.", gear: cleaningGear },
      ]}
      contact={["건물 규모와 필요한 업무를 알려 주시면", "맞는 인력 구성을 제안해 드립니다"]}
    />
  );
}
