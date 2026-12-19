import { afterEach, expect, test } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Home from "@/pages/Home";
import { profile } from "@/data/profile";
import { approvalCasePath } from "@/data/projectCasePaths";

afterEach(cleanup);
test("presents one ERP summary and one set of outcomes before the cases", () => {
  render(<Home />);
  const hero = within(
    screen.getByRole("region", { name: "ERP 全端工程師｜企業系統現代化" })
  );
  expect(
    hero.getByText("ERP Full-Stack Developer | Legacy System Modernization")
  ).toBeVisible();
  expect(screen.getByText(profile.summary)).toBeVisible();
  expect(hero.getByText("4+ 年")).toBeVisible();
  expect(hero.getByText("4 大")).toBeVisible();
  expect(hero.getByText("26 秒 → 1 秒內")).toBeVisible();
  expect(document.body.textContent?.match(/26 秒/g)).toHaveLength(1);
  expect(hero.getByRole("link", { name: "查看履歷" })).toHaveAttribute(
    "href",
    "/resume"
  );
  expect(hero.getByRole("link", { name: "GitHub" })).toHaveAttribute(
    "href",
    profile.contact.github
  );
  const cases = screen.getByRole("region", { name: "代表案例" });
  expect(hero.getByRole("link", { name: "代表案例" })).toHaveAttribute(
    "href",
    "#" + cases.id
  );
  expect(
    screen.getAllByRole("heading", { level: 2 }).map(h => h.textContent)
  ).toEqual(["代表案例", "企業實戰與技術成果", "核心技術能力", "聯絡方式"]);
});
test("shows the three case narratives, approval route, previews and detail dialogs", async () => {
  const user = userEvent.setup();
  render(<Home />);
  const cards = screen.getAllByRole("article");
  expect(
    cards.map(card => within(card).getByRole("heading").textContent)
  ).toEqual(["工程變更追加減管理系統", "企業簽核管理系統", "Legacy Lens"]);
  for (const card of cards) {
    const scoped = within(card);
    expect(scoped.getByRole("img")).toBeVisible();
    for (const label of ["問題", "我的貢獻", "成果"])
      expect(
        scoped.getByText(label).nextElementSibling?.textContent
      ).toBeTruthy();
    expect(scoped.getByRole("list", { name: "主要技術" })).toBeVisible();
  }
  expect(cards[2]).toHaveTextContent("原型");
  expect(cards[2]).not.toHaveTextContent(/LLM|RAG|EXE/i);
  expect(
    within(cards[1]).getByRole("link", { name: /查看案例/ })
  ).toHaveAttribute("href", approvalCasePath);
  await user.click(
    within(cards[1]).getByRole("button", { name: /Open image/ })
  );
  expect(screen.getByRole("dialog", { name: "Lightbox" })).toBeVisible();
  await user.keyboard("{Escape}");
  for (const card of [cards[0], cards[2]]) {
    const opener = within(card).getByRole("button", { name: /查看案例/ });
    await user.click(opener);
    expect(screen.getByRole("dialog")).toHaveAccessibleName(
      new RegExp(within(card).getByRole("heading").textContent!)
    );
    await user.keyboard("{Escape}");
    expect(opener).toHaveFocus();
  }
});

test("connects ERP cases, architecture layers and contact actions", () => {
  render(<Home />);
  const practice = within(
    screen.getByRole("region", { name: "企業實戰與技術成果" })
  );
  expect(
    practice.getByRole("link", { name: "查看完整工作經歷" })
  ).toHaveAttribute("href", "/experience");
  const timeline = within(
    practice.getByRole("list", { name: "技術案例時間軸" })
  );
  expect(timeline.getAllByRole("heading").map(h => h.textContent)).toEqual([
    "跨模組資料一致性",
    "正式環境可靠性",
    "營造業 ERP 導入",
  ]);
  const skills = within(screen.getByRole("region", { name: "核心技術能力" }));
  expect(
    skills.getAllByRole("heading", { level: 3 }).map(h => h.textContent)
  ).toEqual([
    "Legacy System Analysis",
    "Frontend",
    "Backend",
    "Data & Reliability",
  ]);
  for (const tech of ["Delphi", "Vue 3", "Go", "SQL Server"])
    expect(skills.getByText(tech)).toBeVisible();
  const contact = within(screen.getByRole("region", { name: "聯絡方式" }));
  expect(contact.getByText(profile.location)).toBeVisible();
  const { email, linkedin, github } = profile.contact;
  for (const [name, href] of [
    [email, "mailto:" + email],
    ["LinkedIn", linkedin],
    ["GitHub", github],
  ])
    expect(contact.getByRole("link", { name })).toHaveAttribute("href", href);
});
