import { Link } from "wouter";
import { currentJob } from "@/data/experience";
const highlights = [
  [
    "跨模組資料核對",
    "工程變更轉入採購合約時，部分數量未正確帶入。我逐字比對欄位，找出尾端的 CR/LF 隱藏字元，清理歷史資料並統一轉入規則。",
  ],
  [
    "正式環境排查",
    "簽核服務長時間運作後會當機。我追蹤動態元件的生命週期，修正未釋放物件造成的記憶體洩漏。",
  ],
  [
    "營造業 ERP 導入",
    "與客戶釐清實際作業流程，協助清理、比對與轉換歷史資料，並在現場進行操作示範與教育訓練。",
  ],
];
export default function AtmosphereSection() {
  return (
    <section id="atmosphere" className="portfolio-section bg-[#0e192a]">
      <div className="container grid gap-7 lg:grid-cols-[1fr_2fr]">
        <div>
          <h2 className="portfolio-heading">企業實戰與技術成果</h2>
          <p className="mt-4 text-slate-300">{currentJob.company}</p>
          <p className="mt-1 text-sm text-slate-400">
            {currentJob.title} · {currentJob.period}
          </p>
          <Link
            href="/experience"
            className="mt-5 inline-block text-sm text-sky-300 hover:underline"
          >
            查看完整工作經歷 →
          </Link>
        </div>
        <dl className="space-y-5">
          {highlights.map(([title, detail]) => (
            <div key={title} className="grid gap-2 sm:grid-cols-[9rem_1fr]">
              <dt className="font-semibold text-sky-200">{title}</dt>
              <dd className="leading-7 text-slate-300">{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
