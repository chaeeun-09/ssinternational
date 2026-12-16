import ServiceDetail from "@/components/services/ServiceDetail";
import { equipment, projectGroups, subcontractGroups } from "@/lib/publicContent";

export const metadata = { title: "청소·미화" };

const cleaningWorks = projectGroups.find((g) => g.id === "cleaning")?.names ?? [];
const nowCleaning = (subcontractGroups.find((g) => g.title.startsWith("미화"))?.items ?? [])
  .filter(([s]) => s === "현재")
  .map(([, n]) => n);
const cleaningGear = equipment.cleaning.flatMap((e) => (e.photo ? [{ label: e.label, file: e.photo.file, alt: e.photo.alt }] : []));

export default function CleaningPage() {
  return (
    <ServiceDetail
      theme="fresh"
      heroStyle="split"
      partsStyle="rows"
      id="cleaning"
      title="청소·미화"
      hero={{ folder: "fields", file: "196702098" }}
      lead={"병원부터 모델하우스, 상업시설까지\n전문 장비로 깨끗하게 관리합니다"}
      intro={{
        title: "청소·미화란?",
        text: "근무 환경을 깨끗하게 유지하고, 체계적인 관리로 건물의 가치를 높이는 서비스입니다.\n전문 장비를 갖춘 미화 인력이 현장에 맞춰 일합니다.",
      }}
      facts={[
        { label: "위생관리 실적", value: `${cleaningWorks.length}곳` },
        { label: "지금 미화를 맡은 곳", value: `${nowCleaning.length}곳` },
        { label: "보유 장비", value: `${equipment.cleaning.length}종` },
        { label: "한국 건물위생관리", value: "회원사" },
      ]}
      worries={{
        title: "이런 고민, 청소·미화로 해결하세요",
        items: [
          { photo: { folder: "fields", file: "115749233" }, q: "병원 위생 관리가\n까다로워요" },
          { photo: { folder: "business", file: "1966896194" }, q: "넓은 바닥을\n관리하기 힘들어요" },
          { photo: { folder: "fields", file: "128985853" }, q: "입주 전 청소와\n점검이 필요해요" },
          { photo: { folder: "fields", file: "196702098" }, q: "매장이 넓어\n청소 인력이 많이 필요해요" },
        ],
      }}
      parts={{
        title: "청소·미화 서비스 구성",
        items: [
          { photo: { folder: "business", file: "1966896194" }, title: "건물 청소", desc: "사무실과 공용 공간을\n매일 깨끗하게" },
          { photo: { folder: "fields", file: "115749233" }, title: "병원 위생관리", desc: "병원과 요양시설의\n위생 기준에 맞춰 관리" },
          { photo: { folder: "fields", file: "128985853" }, title: "모델하우스·입주 청소", desc: "오픈 전 준비부터\n입주 점검까지" },
          { photo: { folder: "equipment", file: "1310481663" }, title: "바닥 세척·광택", desc: "고압세척기와 광택기로\n바닥을 관리합니다" },
        ],
      }}
      band={{
        photo: { folder: "fields", file: "115749233", alt: "병실에서 환자를 살피는 의료진" },
        title: `지금 ${nowCleaning.length}곳의 미화를\n직접 맡고 있습니다`,
        text: `${nowCleaning.map((n) => n.replace(/^광주 광산구 /, "")).join(", ")}의 미화를 직접 계약해 맡고 있습니다.`,
      }}
      cards={[
        { kind: "list", title: "위생관리를\n맡았던 곳", text: "병원, 모델하우스, 상업시설의 위생관리를 맡았습니다.", items: cleaningWorks },
        { kind: "gear", title: "미화 장비를\n직접 보유", text: "바닥 세척부터 광택까지 필요한 장비를 가지고 현장에 갑니다.", gear: cleaningGear },
      ]}
      contact={["청소할 공간과 주기를 알려 주시면", "맞는 미화 인력을 제안해 드립니다"]}
    />
  );
}
