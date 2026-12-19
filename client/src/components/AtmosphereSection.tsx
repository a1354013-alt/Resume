import { ArrowUpRight, Building2 } from "lucide-react";
import { profile } from "@/data/profile";
import { useCardEntrance } from "@/hooks/useCardEntrance";
import { Link } from "wouter";
import { currentJob } from "@/data/experience";
const highlights = [
  [
    "跨模組資料一致性",
    "工程變更轉入採購合約時，部分數量未正確帶入。我逐字比對欄位，找出尾端的 CR/LF 隱藏字元，清理歷史資料並統一轉入規則。",
  ],
  [
    "正式環境可靠性",
    "簽核服務長時間運作後會當機。我追蹤動態元件的生命週期，修正未釋放物件造成的記憶體洩漏。",
  ],
  [
    "營造業 ERP 導入",
    "與客戶釐清實際作業流程，協助清理、比對與轉換歷史資料，並在現場進行操作示範與教育訓練。",
  ],
];

function Milestone({ title, detail }: { title: string; detail: string }) {
  const ref = useCardEntrance<HTMLLIElement>();
  return (
    <li ref={ref} className="case-step relative pb-5 pl-8 last:pb-0">
      <h3 className="text-lg font-semibold text-sky-100">{title}</h3>
      <p className="mt-1 leading-7 text-slate-300">{detail}</p>
    </li>
  );
}
export default function AtmosphereSection() {
  return (
    <section
      id="atmosphere"
      aria-labelledby="practice-title"
      className="portfolio-section bg-[#0e192a]"
    >
      <div className="container">
        <h2 id="practice-title" className="portfolio-heading">
          企業實戰與技術成果
        </h2>
        <div className="mt-6 grid items-center gap-8 lg:grid-cols-[minmax(20rem,1fr)_2fr] lg:gap-12">
          <div className="rounded-2xl border border-sky-300/20 bg-linear-to-br from-[#192e46] to-[#111c30] p-5 sm:p-6">
            <p className="flex items-center gap-2 text-sm font-medium text-sky-300">
              <Building2 size={19} aria-hidden />
              目前職位
            </p>
            <h3 className="mt-3 text-xl">
              {currentJob.company.split("（")[0]}
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              {currentJob.title} · {currentJob.period}
            </p>
            <div className="my-5 flex flex-wrap items-baseline gap-x-3 border-t border-white/10 pt-4">
              <strong className="text-2xl font-semibold text-sky-300">
                {profile.erpExperience}
              </strong>
              <span className="text-sm text-slate-300">企業 ERP 開發經驗</span>
            </div>
            <Link
              href="/experience"
              className="inline-flex items-center gap-1 text-sm text-sky-200 hover:underline"
            >
              查看完整工作經歷
              <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>
          <ol aria-label="技術案例時間軸">
            {highlights.map(([title, detail]) => (
              <Milestone key={title} title={title} detail={detail} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
