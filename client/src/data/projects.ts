import { approvalCasePath } from "@/data/projectCasePaths";

export interface Project {
  id: string;
  name: string;
  tagline: string;
  role: string;
  category: "enterprise" | "ai" | "learning";
  tier: "enterprise" | "flagship" | "selected";
  tierLabel: string;
  technologies: string[];
  metrics: string;
  featured: boolean;
  casePath?: string;
  showcase?: {
    order: number;
    focus: string;
    problem: string;
    contribution: string;
    result: string;
    technologies: string[];
  };
  productionEnvironment?: string;
  demoEnvironment?: string;
  images?: ProjectImage[];
  details: {
    problem: string;
    solution: string;
    contribution: string;
    highlights: string[];
    result: string;
    challenges: string;
    nextSteps: string;
    demoUrl?: string;
    githubUrl?: string;
  };
}

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
}

export const projects: Project[] = [
  {
    id: "erp-change-management",
    name: "工程變更追加減管理系統",
    tagline: "從工程變更申請到採購發包，分階段管理預算追加減。",
    role: "全端工程師",
    category: "enterprise",
    tier: "enterprise",
    tierLabel: "企業實戰專案",
    technologies: ["Go", "Vue", "SQL Server", "MySQL", "JWT", "RESTful API"],
    metrics: "拆分工料後，可逐項核對預算與採發的數量、單價及金額。",
    featured: true,
    showcase: {
      order: 2,
      focus: "企業 ERP 現代化",
      problem: "工程變更後，預算與採購的數量、單價容易出現落差。",
      contribution:
        "將 Delphi 流程移至 Web，依申請、預算審核和發包狀態驗證資料。",
      result: "可逐項核對工料的預算與採購金額，追蹤變更進度。",
      technologies: ["Vue 3", "Go", "SQL Server"],
    },
    productionEnvironment: "Microsoft SQL Server",
    demoEnvironment: "MySQL",
    images: [
      {
        src: "/images/projects/erp-change-management/overview.png",
        alt: "工程變更系統首頁的變更申請、預算編列與採購發包入口",
        caption: "流程總覽依序呈現變更申請、預算編列與審核、採購發包。",
      },
      {
        src: "/images/projects/erp-change-management/workflow1.jpg",
        alt: "變更申請查詢清單與右側的申請明細欄位",
        caption: "查詢變更申請後，可在同頁查看該筆申請的欄位與相關操作。",
      },
      {
        src: "/images/projects/erp-change-management/workflow2.png",
        alt: "變更申請的追加減項目表格",
        caption: "逐項編列追加減內容，並在表格上方送出或確認。",
      },
      {
        src: "/images/projects/erp-change-management/approval.png",
        alt: "採購發包階段的拆工料採發畫面",
        caption: "在採發畫面對照預算與採發的數量、單價及金額。",
      },
    ],
    details: {
      problem:
        "工程變更與追加減資料量大且流程複雜，若以人工或分散工具管理，容易造成狀態不一致、追蹤困難與維護成本升高。",
      solution:
        "建置 Web 化工程變更管理系統，整合資料管理、預算調整與流程狀態追蹤，並以角色權限與資料驗證確保流程一致性。",
      contribution:
        "負責前後端整合與核心流程設計，包含 RESTful API、JWT 驗證、角色權限、資料驗證與流程狀態控制。",
      highlights: [
        "依申請、預算審核與發包階段控制流程狀態",
        "依工料數量與單價核對追加減金額",
        "以版本控管降低併發更新時的資料衝突風險",
      ],
      result:
        "完成工程變更流程 Web 化，使複雜工程資料流程可視化並提升維護效率。",
      challenges:
        "需在高資料量情境下維持流程狀態一致性，並避免併發更新造成版本衝突與資料不一致。",
      nextSteps:
        "導入更完整的歷程稽核與報表模組，提升跨部門查詢效率與追蹤能力。",
    },
  },
  {
    id: "erp-procurement-system",
    name: "預算採購請款系統",
    tagline: "串接預算、合約、採購申請與請款作業。",
    role: "前端工程師",
    category: "enterprise",
    tier: "enterprise",
    tierLabel: "企業實戰專案",
    technologies: [
      "Go",
      "Vue",
      "SQL Server",
      "MySQL",
      "JWT",
      "Swagger",
      "RESTful API",
    ],
    metrics: "可在 Web 介面追蹤採購進度，依角色限制各階段操作。",
    featured: true,
    productionEnvironment: "Microsoft SQL Server",
    demoEnvironment: "MySQL",
    images: [
      {
        src: "/images/projects/erp-procurement-system/overview.png",
        alt: "預算採購請款系統 - 總覽畫面",
      },
      {
        src: "/images/projects/erp-procurement-system/budget.png",
        alt: "預算採購請款系統 - 預算管理畫面",
      },
      {
        src: "/images/projects/erp-procurement-system/contract.png",
        alt: "預算採購請款系統 - 合約畫面",
      },
      {
        src: "/images/projects/erp-procurement-system/payment.png",
        alt: "預算採購請款系統 - 請款畫面",
      },
    ],
    details: {
      problem:
        "採購流程涉及多角色、多階段狀態與大量表單資料，若缺乏一致的流程控管與權限管理，易造成追蹤困難與操作風險。",
      solution:
        "建置採購流程管理系統，提供 Web 化操作介面與模組化資料模型，並以 JWT 驗證、角色權限與流程狀態機制確保流程可控。",
      contribution:
        "負責前後端功能開發與 API 設計，整合 Swagger 文件，強化表單驗證與錯誤處理，提升可維護性與交付品質。",
      highlights: [
        "以 Swagger 文件定義 RESTful API 契約",
        "將採購資料模型模組化，整合表單驗證與錯誤處理",
        "以 JWT 驗證登入身分",
      ],
      result: "提升採購流程透明度與系統維護效率，使資料與流程更容易追蹤。",
      challenges:
        "流程狀態與權限交錯複雜，需避免越權操作與錯誤流轉，並維持前後端規則一致。",
      nextSteps:
        "擴充採購分析報表與通知機制，並將常用流程抽象為可配置的流程模板。",
    },
  },
  {
    id: "erp-approval-system",
    name: "企業簽核管理系統",
    tagline: "依關卡與角色權限控制單據送簽、核准與退簽。",
    role: "全端工程師",
    category: "enterprise",
    tier: "enterprise",
    tierLabel: "企業實戰專案",
    technologies: ["Go", "Vue", "SQL Server", "MySQL", "JWT", "RESTful API"],
    metrics: "可查詢單據目前關卡、各關簽核歷程與處理結果。",
    featured: true,
    casePath: approvalCasePath,
    showcase: {
      order: 1,
      focus: "企業流程與系統可靠性",
      problem: "多關卡簽核須避免越權與重複操作，逐筆查詢也拖慢頁面。",
      contribution:
        "依角色權限與關卡狀態防止重複簽核，將 N+1 查詢改為批次讀取。",
      result: "可追蹤各關簽核歷程與處理結果，減少查詢時的資料庫往返。",
      technologies: ["Vue 3", "Go", "SQL Server"],
    },
    productionEnvironment: "Microsoft SQL Server",
    demoEnvironment: "MySQL",
    images: [
      {
        src: "/images/projects/erp-approval-system/flow.png",
        alt: "去識別化的簽核作業清單，顯示待簽核篩選與各關進度",
        caption: "簽核清單可依狀態篩選，並直接查看送簽單據走到哪一關。",
      },
      {
        src: "/images/projects/erp-approval-system/form.png",
        alt: "去識別化的簽核查詢明細，顯示已簽與待簽關卡，以及核准與退簽操作",
        caption: "單筆明細列出已簽與待簽的關卡，並提供核准與退簽入口。",
      },
    ],
    details: {
      problem:
        "同一張單據需由不同角色依序處理，送簽後要能查到目前關卡，也要避免越權或重複簽核。",
      solution:
        "建置多層簽核系統，透過角色權限、簽核狀態流轉與歷程追蹤，讓流程可視化並降低錯誤操作風險。",
      contribution:
        "設計簽核狀態機制與權限控管（admin/manager/user），並落實重複簽核防護與流程查詢/追蹤功能。",
      highlights: [
        "依簽核狀態限制下一步操作",
        "檢查 admin、manager、user 的操作權限",
        "防止同一關卡重複簽核",
      ],
      result: "完成多關卡簽核與歷程查詢，讓使用者可追蹤目前關卡與處理結果。",
      challenges:
        "簽核流程需嚴格限制狀態轉移，並處理併發操作與例外狀況，避免流程卡死或資料不一致。",
      nextSteps:
        "加入簽核規則配置與通知（Email/IM），並擴充跨系統整合的簽核入口。",
    },
  },
  {
    id: "erp-leave-system",
    name: "企業請假管理系統",
    tagline: "依假別規則處理請假申請，串接多層簽核。",
    role: "全端工程師",
    category: "enterprise",
    tier: "enterprise",
    tierLabel: "企業實戰專案",
    technologies: ["Go", "Vue", "SQL Server", "MySQL", "JWT", "RESTful API"],
    metrics: "支援員工整月輪休建檔，可在行事曆查看假單。",
    featured: true,
    productionEnvironment: "Microsoft SQL Server",
    demoEnvironment: "MySQL",
    images: [
      {
        src: "/images/projects/erp-leave-system/overview.png",
        alt: "企業請假管理系統 - 總覽畫面",
      },
      {
        src: "/images/projects/erp-leave-system/calendar.png",
        alt: "企業請假管理系統 - 行事曆/假單畫面",
      },
      {
        src: "/images/projects/erp-leave-system/calendar2.png",
        alt: "企業請假管理系統 - 行事曆/假單畫面",
      },
      {
        src: "/images/projects/erp-leave-system/calendar3.png",
        alt: "企業請假管理系統 - 員工整月輪休假建檔",
      },
    ],
    details: {
      problem:
        "請假申請涉及假別規則、簽核層級與狀態追蹤，若缺乏一致流程與權限控管，容易造成管理負擔與資料難以追溯。",
      solution:
        "建置請假管理系統，整合請假申請、假別管理與多層簽核流程，並以角色權限與狀態機制確保流程一致與可追蹤。",
      contribution:
        "負責前後端功能開發、流程狀態設計與權限控管，並建立假別管理與歷程查詢機制。",
      highlights: ["依角色控管各層簽核操作", "記錄假單狀態變化，提供歷程查詢"],
      result: "成功建立完整請假流程管理系統，使請假流程透明化並提升管理效率。",
      challenges:
        "需兼顧不同角色的操作權限、簽核路徑與假別規則，並避免狀態錯誤導致流程無法完成。",
      nextSteps:
        "擴充行事曆整合與報表匯出，並加入更細緻的假別規則與自動化審核條件。",
    },
  },
  {
    id: "pdf-annotation-engine",
    name: "PDF 註記與渲染引擎",
    tagline: "以 PDF.js、Web Worker 與 Canvas 渲染高解析 PDF 並加上註記。",
    role: "全端工程師",
    category: "enterprise",
    tier: "flagship",
    tierLabel: "旗艦作品",
    technologies: [
      "TypeScript",
      "PDF.js",
      "Canvas",
      "Vite",
      "Vitest",
      "GitHub Actions",
    ],
    metrics: "封裝為支援 ESM / CJS 的 npm 套件，透過 CI 執行煙霧測試。",
    featured: true,
    images: [
      {
        src: "/images/projects/pdf-engine/cover.png",
        alt: "PDF 註記與渲染引擎首頁畫面",
      },
      {
        src: "/images/projects/pdf-engine/annotation.png",
        alt: "PDF 標註工具列與註記畫面",
      },
    ],
    details: {
      problem:
        "現代 Web 系統需要可客製化的 PDF 顯示與註記能力，但現有工具難以擴充與整合。",
      solution:
        "使用 PDF.js 與 Canvas 建立模組化 PDF 渲染核心，實作多種註記工具並封裝為可重用 npm 套件。",
      contribution:
        "負責 PDF 載入、頁面渲染、註記工具、套件封裝與 CI 驗證流程設計。",
      highlights: [
        "以 Loader、Renderer、Tools 分離載入、渲染與工具邏輯",
        "支援手繪、文字與橡皮擦工具",
        "以 npm pack dry-run 和 verify-delivery 驗證交付內容",
      ],
      result: "成功建立具備商業級整合潛力的 PDF 引擎，可應用於企業文件系統。",
      challenges: "需處理高解析 Canvas 效能、PDF 頁面縮放與工具座標同步問題。",
      nextSteps: "規劃新增 Highlight 工具、頁面縮圖與大型文件效能優化。",
      githubUrl: "https://github.com/a1354013-alt/pdf-annotation-engine",
    },
  },
  {
    id: "smart-organizer",
    name: "智慧檔案整理系統",
    tagline: "在本機分類檔案、找出重複與閒置項目，移動前可預覽。",
    role: "Python 應用工程師",
    category: "enterprise",
    tier: "flagship",
    tierLabel: "旗艦作品",
    technologies: [
      "Python",
      "Streamlit",
      "SQLite",
      "ClamAV",
      "Pytest",
      "MyPy",
      "Ruff",
      "GitHub Actions",
    ],
    metrics:
      "建置 300+ 自動化測試、GitHub Actions CI 與 Release 允許清單驗證。",
    featured: true,
    images: [
      {
        src: "/images/projects/smart-organizer/dashboard.png",
        alt: "智慧檔案整理系統控制面板",
      },
      {
        src: "/images/projects/smart-organizer/rules.png",
        alt: "檔案掃描畫面",
      },
    ],
    details: {
      problem:
        "長期累積的下載檔、文件、圖片與影片缺乏有效整理機制，容易造成儲存空間浪費、重複檔案堆積與重要檔案誤刪風險。",
      solution:
        "建立本機檔案整理系統，自動掃描指定資料夾，產生候選檔案清單與整理建議，並在實際移動前提供安全預覽、風險標記、ClamAV 木馬掃描、隔離區與還原機制，降低誤操作風險。",
      contribution:
        "負責核心掃描流程、分類規則、重複偵測、閒置分析、SQLite 儲存層、ClamAV 掃描整合、Streamlit 操作介面、測試流程、Release 打包驗證與 GitHub Actions CI 設定。",
      highlights: [
        "以雜湊值比對重複檔案，列出判斷依據",
        "整合 ClamAV 掃描，逾時或無法掃描時標記風險",
        "支援隔離與還原，以 SQLite 保存操作紀錄",
        "分離核心、處理器、儲存、服務與介面層",
      ],
      result:
        "讓使用者能以更安全、可追蹤的方式整理大量本機檔案，降低手動分類成本、重複檔案堆積與誤刪風險。",
      challenges:
        "需要在自動化整理與資料安全之間取得平衡，尤其是避免路徑穿越、誤移檔案、重複檔案誤判、掃描器不可用與 Windows 中文環境編碼問題。",
      nextSteps:
        "規劃強化大型資料夾掃描效能、背景排程、更多檔案風險規則、UI 模組化與更完整的操作紀錄分析。",
      githubUrl: "https://github.com/a1354013-alt/smart_organizer",
    },
  },
  {
    id: "knowledge-workspace",
    name: "Knowledge Workspace — 智慧文件與知識整理平台",
    tagline: "在同一工作區管理文件、知識庫、操作紀錄與 AI 提示詞。",
    role: "全端工程師",
    category: "enterprise",
    tier: "selected",
    tierLabel: "精選專案",
    technologies: [
      "FastAPI",
      "Vue 3",
      "TypeScript",
      "SQLite",
      "JWT",
      "ChromaDB",
      "OpenAPI",
      "Pytest",
      "Vitest",
      "Playwright",
      "GitHub Actions",
    ],
    metrics: "以資料庫交易避免批次匯入只寫入部分資料，Excel 匯出涵蓋所有分頁。",
    featured: false,
    images: [
      {
        src: "/images/projects/knowledge-workspace/overview.png",
        alt: "工作區總覽",
      },
      {
        src: "/images/projects/knowledge-workspace/search.png",
        alt: "個人知識庫",
      },
      {
        src: "/images/projects/knowledge-workspace/prompt.png",
        alt: "EXCEL匯入匯出",
      },
      {
        src: "/images/projects/knowledge-workspace/notes.png",
        alt: "個人問題庫",
      },
    ],
    details: {
      problem:
        "文件、圖片、操作紀錄與知識常分散於不同位置，造成資料難以追蹤、分類與重複利用。",
      solution:
        "設計統一 Workspace 架構，整合文件管理、知識庫整理、Logbook 操作紀錄與 AI Prompt 工作流程。",
      contribution:
        "負責系統架構設計、API 資料模型、文件與圖片管理、AI Prompt 流程、前後端整合與 CI 建置流程。",
      highlights: [
        "串接 ChromaDB 向量資料庫與 LLM Prompt 流程",
        "同步 OpenAPI 契約與前端生成型別",
        "以 JWT 和角色權限控管文件存取",
        "整合煙霧測試與發佈打包驗證",
      ],
      result:
        "完成接近實務系統的智慧文件與知識整理平台，可作為團隊知識管理工具原型。",
      challenges:
        "需整合文件管理、知識沉澱、操作紀錄與 AI 工作流程，並維持前後端資料契約一致。",
      nextSteps:
        "規劃加入全文搜尋、多使用者協作、權限細分與更完整的知識檢索流程。",
      githubUrl: "https://github.com/a1354013-alt/Knowledge_Workspace",
    },
  },
  {
    id: "finance-dashboard",
    name: "AI 財務分析儀表板",
    tagline: "整合收支、預算與股票觀察清單，提供 AI 財務分析。",
    role: "全端工程師",
    category: "enterprise",
    tier: "selected",
    tierLabel: "精選專案",
    technologies: [
      "FastAPI",
      "Vue 3",
      "SQLite",
      "JWT",
      "Pytest",
      "Vitest",
      "GitHub Actions",
    ],
    metrics: "分析模組可切換 AI、Mock 與 Fallback 三種 Provider。",
    featured: false,
    images: [
      {
        src: "/images/projects/personal-finance-dashboard/dashboard.png",
        alt: "財務分析儀表板",
      },
      {
        src: "/images/projects/personal-finance-dashboard/recurring-transactions.png",
        alt: "週期性交易管理",
      },
      {
        src: "/images/projects/personal-finance-dashboard/expenses.png",
        alt: "支出管理",
      },
      {
        src: "/images/projects/personal-finance-dashboard/stocks.png",
        alt: "股票資料管理",
      },
    ],
    details: {
      problem:
        "使用者需要整合式平台管理收支、預算與投資資訊，並取得智慧化分析建議。",
      solution:
        "建立全端財務儀表板，整合股票資料 API、AI 分析模組與可切換 Provider 架構。",
      contribution:
        "負責系統架構設計、後端 API、前端儀表板、AI Insights、股票資料整合與測試流程。",
      highlights: [
        "彙整每月支出與預算統計",
        "串接外部市場資料 API 更新股票資訊",
        "在 GitHub Actions 執行 Pytest 與 Vitest",
      ],
      result: "完成可擴充財務分析平台，具備整合多資料來源與 AI 建議能力。",
      challenges: "需確保外部 API 不穩定時仍能維持系統可靠性。",
      nextSteps: "規劃加入投資風險分析、預測模型與更完整的資產配置建議。",
      githubUrl: "https://github.com/a1354013-alt/personal-finance-dashboard",
    },
  },
  {
    id: "language-learning-coach",
    name: "English-Japanese Learning Coach",
    tagline: "以每日英日文課程搭配間隔複習與教材問答。",
    role: "全端工程師",
    category: "learning",
    tier: "selected",
    tierLabel: "精選專案",
    technologies: [
      "FastAPI",
      "Vue 3",
      "TypeScript",
      "SQLite",
      "Pytest",
      "Vitest",
      "Playwright",
      "GitHub Actions",
    ],
    metrics: "串接作答、錯題重練與進度分析，完成前後端分離的 MVP。",
    featured: false,
    images: [
      {
        src: "/images/projects/learning_coach/materials-rag.png",
        alt: "個人學習資料管理",
      },
      {
        src: "/images/projects/learning_coach/today-lesson.png",
        alt: "今日課程",
      },
      {
        src: "/images/projects/learning_coach/writing-center.png",
        alt: "寫作練習區",
      },
      {
        src: "/images/projects/learning_coach/wrong-answers.png",
        alt: "錯題本紀錄區",
      },
    ],
    details: {
      problem:
        "語言學習流程常分散在不同工具中，錯題、複習與學習進度難以持續追蹤。",
      solution:
        "建立完整學習資料流，支援每日課程、錯題本、SRS 複習、學習分析、教材匯入與 AI 輔助問答。",
      contribution:
        "負責課程、複習、錯題、教材與學習分析 API 設計，並完成前後端整合與測試流程。",
      highlights: [
        "以 SRS 安排間隔複習",
        "匯入個人教材，透過 RAG 回答問題",
        "設計課程、複習、進度與分析 API 契約",
        "整合 Pytest、Vitest 與 Playwright 測試",
      ],
      result: "完成前後端分離的 AI 語言學習平台 MVP，可作為教育科技產品原型。",
      challenges:
        "需設計可持續累積的學習閉環，讓課程、錯題、複習與分析資料能互相串接。",
      nextSteps:
        "規劃加入 AI Chat Tutor、語音互動、個人化學習推薦與更多教材格式支援。",
      githubUrl:
        "https://github.com/a1354013-alt/English-Japanese-Learning-Coach-Project-Requirements",
    },
  },
  {
    id: "legacy-lens",
    name: "Legacy Lens — 遺留系統理解與重構輔助平台",
    tagline: "解析 Delphi ERP 的 PAS / DFM 檔案，盤點模組相依關係。",
    role: "個人開發 / 全端工程師與系統設計",
    category: "enterprise",
    tier: "flagship",
    tierLabel: "旗艦作品",
    technologies: [
      "TypeScript",
      "React",
      "Node.js",
      "MySQL",
      "Drizzle ORM",
      "Docker",
      "Vitest",
      "GitHub Actions",
    ],
    metrics: "分析原型可保存模組摘要、維護風險清單與改善建議。",
    featured: true,
    showcase: {
      order: 3,
      focus: "個人開發・重構輔助平台原型",
      problem: "接手 Delphi 專案時，難以從分散的程式與表單掌握模組關係。",
      contribution:
        "以背景任務解析 PAS、DFM 檔案，分別處理解析、逾時與儲存錯誤。",
      result: "可檢視專案結構、模組相依性與維護風險，並追蹤分析狀態。",
      technologies: ["TypeScript", "React", "Node.js"],
    },
    images: [
      {
        src: "/images/projects/legacy-lens/upload.png",
        alt: "Legacy Lens 專案匯入畫面，提供 ZIP 上傳與 Git URL 選項",
        caption: "可從 ZIP 或 Git URL 匯入程式碼，建立專案並排入分析流程。",
      },
      {
        src: "/images/projects/legacy-lens/714791614_1014873814449410_2340688995506249652_n.png",
        alt: "Legacy Lens 首頁，說明可分析的語言及匯入與檢視流程",
        caption: "首頁說明從原始碼匯入到檢視分析結果的使用流程。",
      },
      {
        src: "/images/projects/legacy-lens/dependencies.png",
        alt: "Legacy Lens 去識別化的分析結果總覽與警告訊息",
        caption: "分析總覽顯示完成狀態、警告與可深入檢視的分析分類。",
      },
    ],
    details: {
      problem:
        "企業 ERP 與 Delphi 遺留系統通常累積多年程式碼，模組關係、資料流與畫面邏輯不容易追蹤，新工程師接手時需要大量時間閱讀程式，且修改時容易牽動未知相依功能。",
      solution:
        "設計 Legacy Lens 作為遺留系統理解平台，支援上傳專案檔案，透過背景任務解析 PAS / DFM 等程式檔，整理專案摘要、模組資訊、依賴關係、風險清單與改善建議，協助工程師更快掌握系統結構。",
      contribution:
        "負責前後端架構設計、專案上傳流程、分析任務狀態管理、資料模型設計、分析結果儲存、錯誤碼設計、前端結果頁面與 CI 測試流程。並針對分析失敗、資料庫保存失敗與背景任務 timeout 建立可追蹤的錯誤處理機制。",
      highlights: [
        "從 ZIP 或 Git URL 匯入專案並排入背景分析",
        "以分階段錯誤碼區分解析失敗、任務逾時與儲存失敗",
        "在前端顯示任務狀態與錯誤訊息",
        "CI 涵蓋 Vitest、lint、建置與 Docker 煙霧測試",
      ],
      result: "完成遺留系統分析原型，可檢視專案結構、模組相依關係與維護風險。",
      challenges:
        "需處理遺留程式格式不一致、單檔解析失敗、背景任務 timeout、資料庫保存失敗與前後端 API 契約同步問題，並避免單一錯誤導致整個分析流程中斷。",
      nextSteps:
        "規劃加入更完整的 Delphi 語法解析、DFM 視覺化、資料表關聯推測、Excel 匯入分析、重構建議分級與專案分析報告匯出功能。",
      githubUrl: "https://github.com/a1354013-alt/legacy-lens",
    },
  },
  // {
  //   id: "ai-video-subtitle-generator",
  //   name: "AI 影片字幕生成系統",
  //   tagline:
  //     "以 Python 建立的智慧字幕生成工具，支援語音辨識、字幕時間軸生成、多語翻譯與 AI 模型切換。",
  //   role: "AI 系統開發 / 後端工程師",
  //   category: "ai",
  //   tier: "selected",
  //   tierLabel: "精選專案",
  //   technologies: [
  //     "Python",
  //     "FastAPI",
  //     "OpenAI API",
  //     "Whisper",
  //     "FFmpeg",
  //     "Pytest",
  //     "GitHub Actions",
  //   ],
  //   metrics:
  //     "完成從影片音訊擷取、語音辨識、字幕時間同步到 SRT 輸出的自動化字幕生成流程",
  //   featured: false,
  //   details: {
  //     problem:
  //       "影片字幕製作通常需要人工逐段聆聽、輸入文字與調整時間軸，長影片、多語翻譯與批次處理時成本高且容易出錯。",
  //     solution:
  //       "建立自動化 AI 字幕生成系統，整合 FFmpeg 音訊擷取、語音轉文字、字幕時間軸生成、多語翻譯與 SRT 輸出流程，並支援雲端與本地 AI 模型切換。",
  //     contribution:
  //       "負責整體字幕處理流程設計、AI 語音辨識 API 整合、字幕時間軸生成邏輯、翻譯模組、SRT 輸出模組與測試 / CI 流程建置。",
  //     highlights: [
  //       "支援 AI 語音辨識自動生成字幕",
  //       "建立字幕時間同步 Timestamp Alignment 機制",
  //       "支援多語翻譯與字幕生成",
  //       "可切換 OpenAI API / 本地 AI 模型",
  //       "支援批次影片字幕處理流程",
  //       "建立 Pytest 與 GitHub Actions CI 驗證流程",
  //     ],
  //     result:
  //       "成功建立完整字幕生成流程，可自動產生影片字幕並降低人工整理時間，適合用於教學影片、作品展示與多語內容製作。",
  //     challenges:
  //       "需處理語音辨識結果切段、字幕時間軸對齊、多語翻譯品質與長影片批次處理穩定性。",
  //     nextSteps:
  //       "規劃加入字幕預覽介面、長影片分段處理、模型效能比較與更多字幕格式輸出。",
  //     githubUrl: "https://github.com/a1354013-alt/ai_subtitle_tool",
  //   },
  // },
];

export const showcaseProjects = projects.flatMap(project =>
  project.showcase ? [{ project, showcase: project.showcase }] : []
);
