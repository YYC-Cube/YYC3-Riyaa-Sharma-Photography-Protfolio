import { describe, expect, it } from "vitest";
import { content } from "../src/content";

describe("摄影作品集内容结构", () => {
  it("导航锚点均指向页面内区块", () => {
    expect(content.nav.length).toBeGreaterThan(0);
    for (const [, href] of content.nav) expect(href.startsWith("#")).toBe(true);
  });
  it("作品分类覆盖筛选选项且图片路径完整", () => {
    expect(content.projects.length).toBeGreaterThan(0);
    for (const p of content.projects) {
      expect(content.work.filters).toContain(p.category);
      expect(p.image.startsWith("/media/")).toBe(true);
    }
  });
  it("联系链接协议合法", () => {
    for (const l of content.contact.links) {
      expect(/^(mailto:|https?:)/.test(l.url)).toBe(true);
    }
  });
});
