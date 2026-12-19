export type Profile = {
  name: string;
  nameEn?: string;
  title: string;
  titleEn: string;
  summary: string;
  location: string;
  erpExperience: string;
  contact: {
    email: string;
    github: string;
    linkedin: string;
  };
};

export const profile: Profile = {
  name: "羅揚文",
  nameEn: "Yang-Wen Luo",
  title: "ERP 全端工程師｜企業系統現代化",
  titleEn: "ERP Full-Stack Developer | Legacy System Modernization",
  location: "台灣・台中",
  erpExperience: "4+ 年",
  summary:
    "專注於 Delphi 遺留系統分析與企業流程重構，使用 Vue 3、Go 與 SQL Server 開發 Web 應用。具備營造業 ERP 導入、效能優化及正式環境問題排查經驗。",
  contact: {
    email: "whois512139@gmail.com",
    github: "https://github.com/a1354013-alt",
    linkedin:
      "https://www.linkedin.com/in/%E6%8F%9A%E6%96%87-%E7%BE%85-a9b9849a/",
  },
};

export default profile;
