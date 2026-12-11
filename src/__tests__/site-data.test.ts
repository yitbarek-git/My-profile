import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { EXPERIENCE, TECH_STACK } from "@/data/experience";
import { PROJECTS } from "@/data/projects";
import { EMAIL, GITHUB_PROFILE, LINKED_IN_PROFILE } from "@/data/social-links";
import { SITE_URL } from "@/data/site";

describe("portfolio data", () => {
  it("defines unique projects with existing local preview images", () => {
    expect(new Set(PROJECTS.map(({ name }) => name)).size).toBe(PROJECTS.length);

    for (const project of PROJECTS) {
      expect(project.href).toMatch(/^https:\/\/github\.com\//);
      expect(project.image.startsWith("/")).toBe(true);
      expect(
        existsSync(resolve(process.cwd(), "public", project.image.slice(1))),
      ).toBe(true);
    }
  });

  it("includes the personal project experience and technical categories", () => {
    expect(EXPERIENCE).toHaveLength(1);
    expect(EXPERIENCE[0].company).toBe("Personal Projects");
    expect(TECH_STACK.map(({ category }) => category)).toEqual([
      "Languages",
      "Frontend",
      "Backend",
      "Databases",
      "Tools",
    ]);
  });

  it("uses valid site and contact URLs", () => {
    expect(new URL(SITE_URL).protocol).toBe("https:");
    expect(new URL(GITHUB_PROFILE).hostname).toBe("github.com");
    expect(new URL(LINKED_IN_PROFILE).hostname).toBe("www.linkedin.com");
    expect(EMAIL).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/);
  });
});
