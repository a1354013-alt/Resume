import { Workflow, PanelsTopLeft, Database } from "lucide-react";
const skills = [
  {
    icon: Workflow,
    title: "遺留系統分析",
    detail:
      "從 Delphi 事件、表單與資料表還原商業規則，拆分畫面操作與流程邏輯。",
  },
  {
    icon: PanelsTopLeft,
    title: "Web 全端開發",
    detail: "以 Vue 3 拆解複雜表單，串接 Go RESTful API，整合權限與資料驗證。",
  },
  {
    icon: Database,
    title: "資料庫與效能",
    detail: "分析 SQL Server 查詢路徑，減少重複存取，核對跨模組的數量與金額。",
  },
];
export default function CoreLayersSection() {
  return (
    <section id="core" className="portfolio-section">
      <div className="container">
        <h2 className="portfolio-heading">核心技術能力</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {skills.map(({ icon: Icon, title, detail }) => (
            <div key={title}>
              <h3 className="flex items-center gap-3 text-lg">
                <Icon size={21} className="text-sky-300" />
                {title}
              </h3>
              <p className="mt-2 leading-7 text-slate-300">{detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
