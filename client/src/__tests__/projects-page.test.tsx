import { afterEach, describe, expect, test } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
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
    expect(all.getByRole("link", { name: caseName })).toHaveAttribute(
      "href",
      approvalCasePath
    );

    await user.type(all.getByLabelText("Search projects"), "no-matching-case");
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
  });
});

describe("ProjectsPage image gallery", () => {
  test("renders 2-4 images when image data exists", async () => {
    render(<ProjectsPage />);

    const pdf = projects.find(p => p.id === "pdf-annotation-engine");
    if (!pdf || !pdf.images) throw new Error("Seed project images missing");

    const openButton = await screen.findByRole("button", {
      name: `Open project: ${pdf.name}`,
    });

    const card = openButton.closest("div");
    if (!card) throw new Error("Project card container missing");

    const imageButtons = within(card).getAllByRole("button", {
      name: /Open image:/,
    });

    expect(imageButtons.length).toBeGreaterThanOrEqual(2);
    expect(imageButtons.length).toBeLessThanOrEqual(4);
  });

  test("renders fallback placeholder when project has no images", async () => {
    const projectWithoutImages = { ...projects[0], images: undefined };
    render(
      <ProjectCard
        project={projectWithoutImages}
        getTierColor={() => ""}
        onProjectClick={() => undefined}
      />
    );

    const openButton = await screen.findByRole("button", {
      name: `Open project: ${projectWithoutImages.name}`,
    });

    const card = openButton.closest("div");
    if (!card) throw new Error("Project card container missing");

    expect(within(card).getByText("系統畫面準備中")).toBeVisible();
  });

  test("renders fallback placeholder when all images fail to load", async () => {
    render(<ProjectsPage />);

    const projectWithImages = projects.find(
      project => project.id === "pdf-annotation-engine"
    );
    if (!projectWithImages || !projectWithImages.images) {
      throw new Error("Expected at least one seed project with images");
    }

    const openButton = await screen.findByRole("button", {
      name: `Open project: ${projectWithImages.name}`,
    });

    const card = openButton.closest("div");
    if (!card) throw new Error("Project card container missing");

    for (let attempt = 0; attempt < 5; attempt += 1) {
      const imageButtons = within(card).queryAllByRole("button", {
        name: /Open image:/,
      });

      imageButtons.forEach(button => {
        const img = within(button).getByRole("img");
        fireEvent.error(img);
      });

      await Promise.resolve();
    }

    await waitFor(() => {
      expect(within(card).getByText("系統畫面準備中")).toBeVisible();
    });
  });

  test("opens and closes lightbox from a project card image", async () => {
    const user = userEvent.setup();
    render(<ProjectsPage />);

    const pdf = projects.find(p => p.id === "pdf-annotation-engine");
    if (!pdf || !pdf.images) throw new Error("Seed project images missing");

    const openButton = await screen.findByRole("button", {
      name: `Open project: ${pdf.name}`,
    });

    const card = openButton.closest("div");
    if (!card) throw new Error("Project card container missing");

    const imageButton = within(card).getByRole("button", {
      name: `Open image: ${pdf.images[0].alt}`,
    });

    await user.click(imageButton);

    expect(screen.getByRole("dialog", { name: /lightbox/i })).toBeVisible();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog", { name: /lightbox/i })).toBeNull();

    await user.click(imageButton);
    expect(screen.getByRole("dialog", { name: /lightbox/i })).toBeVisible();

    await user.click(screen.getByRole("button", { name: /close lightbox/i }));

    expect(screen.queryByRole("dialog", { name: /lightbox/i })).toBeNull();
  });
});
