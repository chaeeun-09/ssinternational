import ServiceDetail from "@/components/services/ServiceDetail";
import { projectGroups } from "@/lib/publicContent";

export const metadata = { title: "주차·차량통제" };

const events = projectGroups.find((g) => g.id === "events");
const eventWorks = events?.names ?? [];
// "행사역할대행, 교통통제, 주정차 관리, 교통정리, 안전관리"
const eventTasks = (events && "description" in events ? events.description : "").split(", ").filter(Boolean);

export default function ParkingControlPage() {
  return (
    <ServiceDetail
      theme="signal"
      worryStyle="list"
      partsStyle="steps"
      id="parking"
      title="주차·차량통제"
      hero={{ folder: "business", file: "1263806159" }}
      lead={"주차시설 운영부터 축제 교통통제까지\n차량 흐름을 책임집니다"}
      intro={{
        title: "주차·차량통제란?",
        text: "주차시설을 원활하게 운영하고, 행사장과 축제 현장의 교통을 통제·정리하는 서비스입니다.\n행사역할대행과 안전관리까지 함께 맡습니다.",
      }}
      facts={[
        { label: "행사용역 실적", value: `${eventWorks.length}곳` },
        { label: "맡는 일", value: `${eventTasks.length}가지` },
        { label: "경찰청 경비업 허가", value: "제318호" },
        { label: "산업 안전관리", value: "회원사" },
      ]}
      worries={{
        title: "이런 고민, 주차·차량통제로 해결하세요",
        items: [
          { photo: { folder: "business", file: "1263806159" }, q: "주차장 입구가\n늘 막혀요" },
          { photo: { folder: "fields", file: "196702098" }, q: "쇼핑시설 주차가\n혼잡해요" },
          { photo: { folder: "fields", file: "654550424" }, q: "축제 기간 교통과\n관람객 안전이 걱정돼요" },
          { photo: { folder: "fields", file: "1745611378" }, q: "행사장 주정차를\n정리할 사람이 필요해요" },
        ],
      }}
      parts={{
        title: "주차·차량통제 서비스 구성",
        items: [
          { photo: { folder: "business", file: "1263806159" }, title: "주차시설 운영", desc: "입출차와 주차 공간을\n원활하게 관리합니다" },
          { photo: { folder: "fields", file: "1745611378" }, title: "교통통제·교통정리", desc: "행사장 주변의\n차량 흐름을 정리합니다" },
          { photo: { folder: "fields", file: "196702098" }, title: "주정차 관리", desc: "불법 주정차를 막고\n동선을 확보합니다" },
          { photo: { folder: "fields", file: "654550424" }, title: "행사 안전관리", desc: "관람객이 모이는 현장의\n안전을 지킵니다" },
        ],
      }}
      band={{
        photo: { folder: "fields", file: "654550424", alt: "푸른 무대 조명 아래 손을 든 관객" },
        title: `행사 현장 ${eventWorks.length}곳의\n교통과 안전을 맡았습니다`,
        text: `${eventWorks.slice(0, 2).join(", ")} 등 행사 현장에서 교통통제와 안전관리를 맡았습니다.`,
      }}
      cards={[
        { kind: "list", title: "행사용역을\n맡았던 곳", text: "지역 축제와 전시회의 교통과 안전을 맡았습니다.", items: eventWorks },
        { kind: "list", title: "현장에서\n맡는 일", text: "행사 하나에 필요한 일을 함께 맡습니다.", items: eventTasks },
      ]}
      contact={["현장과 행사 일정을 알려 주시면", "필요한 통제 인력을 제안해 드립니다"]}
    />
  );
}
