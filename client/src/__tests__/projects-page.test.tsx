import { afterEach, describe, expect, test } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProjectCard from "@/components/ProjectCard";
import { approvalCasePath } from "@/data/projectCasePaths";
import { projects } from "@/data/projects";
import ProjectsPage from "@/pages/ProjectsPage";

afterEach(() => cleanup());

function getAllProjectsSection() {
  return screen.getByRole("region", { name: "All projects" });
}

describe("ProjectsPage filtering", () => {
  test("keeps the three featured cases in order when the list is filtered", async () => {
    const user = userEvent.setup();
    render(<ProjectsPage />);

    const featured = within(screen.getByRole("region", { name: "代表案例" }));
    const all = within(getAllProjectsSection());
    const caseName = "查看案例：企業簽核管理系統";

    expect(featured.getByRole("link", { name: caseName })).toHaveAttribute(
      "href",
      approvalCasePath
    );
    const headings = () =>
      all.getAllByRole("heading", { level: 3 }).map(item => item.textContent);
    expect(headings()).toHaveLength(7);
    expect(headings().sort()).toEqual(
      projects
        .filter(p => !p.showcase)
        .map(p => p.name)
        .sort()
    );
    const search = all.getByLabelText("Search projects");
    await user.selectOptions(all.getByLabelText("Sort"), "name");
    await user.type(search, "  ");
    expect(headings()).toHaveLength(7);
    await user.type(search, "企業簽核");
    expect(headings()).toEqual(["企業簽核管理系統"]);
    expect(all.getByRole("link", { name: caseName })).toHaveAttribute(
      "href",
      approvalCasePath
    );

    await user.clear(search);
    expect(headings()).toHaveLength(7);
    await user.type(search, "no-matching-case");
    expect(all.getByText(/找不到符合條件/)).toBeVisible();
    expect(all.queryByRole("link", { name: caseName })).toBeNull();
    expect(
      featured
        .getAllByRole("heading", { level: 3 })
        .map(item => item.textContent)
    ).toEqual([
      "企業簽核管理系統",
      "工程變更追加減管理系統",
      "Legacy Lens — 遺留系統理解與重構輔助平台",
    ]);
  });

  test("opens the two secondary case dialogs", async () => {
    const user = userEvent.setup();
    render(<ProjectsPage />);

    const featured = within(screen.getByRole("region", { name: "代表案例" }));
    for (const name of [
      "工程變更追加減管理系統",
      "Legacy Lens — 遺留系統理解與重構輔助平台",
    ]) {
      const button = featured.getByRole("button", {
        name: `查看案例：${name}`,
      });
      await user.click(button);
      expect(screen.getByRole("dialog", { name })).toBeVisible();
      await user.keyboard("{Escape}");
      expect(screen.queryByRole("dialog")).toBeNull();
      expect(button).toHaveFocus();
    }
  });

  test("shows the updated project category labels", async () => {
    render(<ProjectsPage />);

    expect(
      await screen.findByRole("option", { name: "全部作品" })
    ).toBeVisible();
    expect(screen.getByRole("option", { name: "企業實戰專案" })).toBeVisible();
    expect(screen.getByRole("option", { name: "旗艦作品" })).toBeVisible();
    expect(screen.getByRole("option", { name: "精選專案" })).toBeVisible();
    expect(screen.queryByRole("option", { name: "金牌作品" })).toBeNull();
    expect(screen.queryByRole("option", { name: "銀牌作品" })).toBeNull();
  });

  test("search filters the main project list", async () => {
    const user = userEvent.setup();

    const pdf = projects.find(p => p.id === "pdf-annotation-engine");
    const smart = projects.find(p => p.id === "smart-organizer");

    if (!pdf || !smart) throw new Error("Seed projects missing");

    render(<ProjectsPage />);

    await user.type(await screen.findByLabelText("Search projects"), "pdf");

    const list = within(getAllProjectsSection());

    expect(list.getByText(pdf.name)).toBeVisible();
    expect(list.queryByText(smart.name)).toBeNull();
  });

  test("tier selection filters the main project list", async () => {
    const user = userEvent.setup();

    const productionProject = projects.find(
      p => p.id === "erp-change-management"
    );
    const nonProductionProject = projects.find(
      p => p.id === "pdf-annotation-engine"
    );

    if (!productionProject || !nonProductionProject) {
      throw new Error("Seed projects missing");
    }

    render(<ProjectsPage />);

    await user.selectOptions(
      await screen.findByLabelText("Tier"),
      "enterprise"
    );

    const list = within(getAllProjectsSection());

    expect(list.getAllByRole("article")).toHaveLength(4);
    expect(list.getByText(productionProject.name)).toBeVisible();
    expect(list.queryByText(nonProductionProject.name)).toBeNull();
  });

  test("technology filter narrows the main project list", async () => {
    const user = userEvent.setup();

    const pdf = projects.find(p => p.id === "pdf-annotation-engine");
    const smart = projects.find(p => p.id === "smart-organizer");

    if (!pdf || !smart) throw new Error("Seed projects missing");

    render(<ProjectsPage />);

    await user.click(await screen.findByLabelText("Technologies filter"));
    await user.click(
      screen.getByRole("button", {
        name: "TypeScript",
      })
    );

    const list = within(getAllProjectsSection());

    expect(list.getByText(pdf.name)).toBeVisible();
    expect(list.queryByText(smart.name)).toBeNull();

    expect(list.getByRole("heading", { name: /Legacy Lens/ })).toBeVisible();
    await user.click(list.getByRole("button", { name: "React" }));
    expect(list.getAllByRole("article")).toHaveLength(1);
    expect(list.getByRole("heading", { name: /Legacy Lens/ })).toBeVisible();
    await user.click(list.getByRole("button", { name: "清除" }));
    expect(list.getAllByRole("article")).toHaveLength(7);
    expect(list.queryByRole("heading", { name: /Legacy Lens/ })).toBeNull();
  });
});

describe("ProjectsPage image gallery", () => {
  const pdf = projects.find(p => p.id === "pdf-annotation-engine")!;
  const images = pdf.images!;
  function getCard() {
    const button = screen.getByRole("button", {
      name: `Open project: ${pdf.name}`,
    });
    return within(button.closest("article")!);
  }

  test("shows only the first image and the full screenshot count", () => {
    render(<ProjectsPage />);
    const card = getCard();
    expect(card.getAllByRole("img")).toHaveLength(1);
    const cover = card.getByAltText(images[0].alt);
    expect(cover).toHaveAttribute("src", images[0].src);
    expect(cover).toHaveClass("object-contain");
    expect(cover.closest("[inert]")).toBeInTheDocument();
    expect(card.getByText(`1 / ${images.length} 張畫面`)).toBeVisible();
    expect(card.getByText(pdf.metrics)).toBeVisible();
    expect(card.queryByText(pdf.details.result)).toBeNull();
  });

  test("shows no counter for a single screenshot", () => {
    render(
      <ProjectCard
        project={{ ...pdf, images: images.slice(0, 1) }}
        onProjectClick={() => undefined}
      />
    );
    expect(screen.queryByText(/張畫面/)).toBeNull();
  });

  test("renders fallback placeholder when project has no images", () => {
    render(
      <ProjectCard
        project={{ ...pdf, images: undefined }}
        onProjectClick={() => undefined}
      />
    );
    expect(screen.getByText("系統畫面準備中")).toBeVisible();
  });

  test("renders fallback placeholder when the cover fails", () => {
    render(<ProjectsPage />);
    const card = getCard();
    fireEvent.error(card.getByAltText(images[0].alt));
    expect(card.getByText("系統畫面準備中")).toBeVisible();
  });

  test("opens the complete gallery in the project dialog and restores focus on close", async () => {
    const user = userEvent.setup();
    render(<ProjectsPage />);
    const button = getCard().getByRole("button", { name: /Open project:/ });
    await user.click(button);
    const dialog = within(screen.getByRole("dialog", { name: pdf.name }));
    const screenshots = dialog.getAllByRole("button", { name: /Open image:/ });
    expect(screenshots).toHaveLength(images.length);
    await user.click(screenshots[1]);
    expect(screen.getByRole("dialog", { name: /lightbox/i })).toBeVisible();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog", { name: /lightbox/i })).toBeNull();
    expect(screen.getByRole("dialog", { name: pdf.name })).toBeVisible();
    await user.click(screenshots[0]);
    await user.click(screen.getByRole("button", { name: /close lightbox/i }));
    expect(screen.queryByRole("dialog", { name: /lightbox/i })).toBeNull();
    await user.click(dialog.getByRole("button", { name: "關閉對話框" }));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(button).toHaveFocus();
  });
});
