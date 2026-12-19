import { FileCode2, PanelsTopLeft, Server, Database } from "lucide-react";
import { useCardEntrance } from "@/hooks/useCardEntrance";

const layers = [
  {
    icon: FileCode2,
    title: "Legacy System Analysis",
    detail:
      "從 Delphi 表單事件與資料表還原商業規則，區分畫面操作與後端驗證條件。",
    tags: ["Delphi", "PAS / DFM", "ERP"],
  },
  {
    icon: PanelsTopLeft,
    title: "Frontend",
    detail: "將預算扣抵拆成表單元件，依流程狀態顯示可執行的操作。",
    tags: ["Vue 3", "表單驗證", "狀態管理"],
  },
  {
    icon: Server,
    title: "Backend",
    detail: "透過 API 核對角色權限與簽核關卡，防止同一關卡重複簽核。",
    tags: ["Go", "RESTful API", "JWT"],
  },
  {
    icon: Database,
    title: "Data & Reliability",
    detail: "以批次查詢減少資料庫往返，核對變更與採購金額，追查正式環境異常。",
    tags: ["SQL Server", "查詢優化", "資料一致性"],
  },
];
function Layer({ icon: Icon, title, detail, tags }: (typeof layers)[number]) {
  const ref = useCardEntrance<HTMLLIElement>();
  return (
    <li
      ref={ref}
      className="system-layer relative rounded-xl border px-5 py-4 sm:px-6"
    >
      <span className="layer-link" aria-hidden="true" />
      {title === "Data & Reliability" && (
        <span className="layer-link hidden md:block" aria-hidden="true" />
      )}
      <div>
        <h3
          lang="en"
          className="flex items-center gap-3 text-lg font-semibold text-white"
        >
          <Icon size={21} aria-hidden className="shrink-0 text-sky-300" />
          {title}
        </h3>
        <p className="mt-2 text-[0.95rem] leading-6 text-slate-300">{detail}</p>
      </div>
      <ul aria-label={title + " 技術"} className="mt-3 flex flex-wrap gap-2">
        {tags.map(tag => (
          <li
            key={tag}
            className="rounded-md bg-sky-200/8 px-2.5 py-1 text-xs text-sky-100"
          >
            {tag}
          </li>
        ))}
      </ul>
    </li>
  );
}

export default function CoreLayersSection() {
  return (
    <section
      id="core"
      aria-labelledby="skills-title"
      className="portfolio-section"
    >
      <div className="container">
        <h2 id="skills-title" className="portfolio-heading">
          核心技術能力
        </h2>
        <p className="mt-2 text-slate-400">
          從 Delphi 到 Web，讓表單、API 與資料庫遵循相同的商業規則。
        </p>
        <ol className="mt-6 grid gap-x-5 gap-y-8 md:grid-cols-2">
          {layers.map(layer => (
            <Layer key={layer.title} {...layer} />
          ))}
        </ol>
      </div>
    </section>
  );
}
