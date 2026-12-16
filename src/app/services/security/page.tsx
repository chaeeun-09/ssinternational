import ServiceDetail from "@/components/services/ServiceDetail";
import { businessOverview, equipment, projectGroups, subcontractGroups } from "@/lib/publicContent";

export const metadata = { title: "경호·경비" };

const securityWorks = projectGroups.find((g) => g.id === "security")?.names ?? [];
const securitySites = subcontractGroups.find((g) => g.title.startsWith("보안"))?.items ?? [];
const withPhoto = equipment.security.flatMap((e) => (e.photo ? [{ label: e.label, file: e.photo.file, alt: e.photo.alt }] : []));
const withoutPhoto = equipment.security.filter((e) => !e.photo).map((e) => e.label);

export default function SecurityPage() {
  return (
    <ServiceDetail
      theme="dark"
      worryStyle="list"
      partsStyle="grid"
      id="security"
      title="경호·경비"
      hero={{ folder: "fields", file: "139945233" }}
      lead={"현장 경호부터 출입 통제, CCTV 관제까지\n경찰청 허가를 받은 경비업체가 맡습니다"}
      intro={{
        title: "경호·경비란?",
        text: `${businessOverview.security.description}하는 서비스입니다.\n재개발 총회, 행사장, 병원, 호텔 등 현장에 맞춰 경호·경비 인력을 배치합니다.`,
      }}
      facts={[
        { label: "경찰청 경비업 허가", value: "제318호" },
        { label: "재개발·경호 실적", value: `${securityWorks.length}곳` },
        { label: "보안 도급 현장", value: `${securitySites.length}곳` },
        { label: "보유 장비", value: `${equipment.security.length}종` },
      ]}
      worries={{
        title: "이런 고민, 경호·경비로 해결하세요",
        items: [
          { photo: { folder: "fields", file: "654550424" }, q: "사람이 많이 모이는\n총회·행사가 걱정돼요" },
          { photo: { folder: "fields", file: "930552948" }, q: "건물 출입 관리가\n허술해요" },
          { photo: { folder: "fields", file: "139945233" }, q: "CCTV는 있지만\n지켜볼 사람이 없어요" },
          { photo: { folder: "business", file: "388728281" }, q: "중요한 분의 이동을\n안전하게 모시고 싶어요" },
        ],
      }}
      parts={{
        title: "경호·경비 서비스 구성",
        items: [
          { photo: { folder: "fields", file: "654550424" }, title: "현장 경호", desc: "재개발 총회, 행사장 등\n사람이 모이는 현장의 질서 유지" },
          { photo: { folder: "business", file: "388728281" }, title: "신변보호", desc: "의전 차량과 경호 인력으로\n이동과 일정을 함께합니다" },
          { photo: { folder: "fields", file: "930552948" }, title: "출입 통제", desc: "건물과 현장의 출입을 확인하고\n외부인을 관리합니다" },
          { photo: { folder: "fields", file: "139945233" }, title: "CCTV 관제", desc: "CCTV와 감지기로\n현장을 지켜봅니다" },
        ],
      }}
      band={{
        photo: { folder: "business", file: "388728281", alt: "검은색 차량 행렬 양옆에 정장 차림의 사람들이 걷는 모습" },
        title: "경찰청 허가를 받은\n경비업체가 직접 배치",
        text: "광주경찰청 경비업 허가(제318호)를 받았고, 한국 경비협회와 한국 민간경호협회 회원사입니다.",
      }}
      cards={[
        {
          kind: "sites",
          title: "직접 계약한\n보안 현장",
          text: "보안을 맡고 있거나 맡았던 곳입니다.",
          sites: securitySites.map(([state, name]) => ({ tag: state, name, off: state !== "현재" })),
        },
        {
          kind: "gear",
          title: "경호 장비를\n직접 보유",
          text: "차량과 무전기 등 현장에 필요한 장비를 갖추고 있습니다.",
          gear: withPhoto,
          note: `그 밖에 ${withoutPhoto.join(", ")}`,
        },
      ]}
      contact={["현장 규모와 일정을 알려 주시면", "필요한 경호·경비 인력을 제안해 드립니다"]}
    />
  );
}
