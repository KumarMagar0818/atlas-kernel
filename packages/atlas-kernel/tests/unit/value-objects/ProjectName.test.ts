import { describe, expect, it } from "vitest";

import { ProjectName } from "../../../src/value-objects/ProjectName.js";

describe("ProjectName", () => {

  it("should create a valid project name", () => {
    const name = ProjectName.create("Atlas");

    expect(name.value).toBe("Atlas");
  });

  it("should trim whitespace", () => {
    const name = ProjectName.create("   Atlas   ");

    expect(name.value).toBe("Atlas");
  });

  it("should throw when name is too short", () => {
    expect(() => {
      ProjectName.create("A");
    }).toThrow();
  });

  it("should throw when name is too long", () => {
    expect(() => {
      ProjectName.create("A".repeat(101));
    }).toThrow();
  });

  it("should compare equal values", () => {
    const a = ProjectName.create("Atlas");
    const b = ProjectName.create("Atlas");

    expect(a.equals(b)).toBe(true);
  });

  it("should compare different values", () => {
    const a = ProjectName.create("Atlas");
    const b = ProjectName.create("Hospital");

    expect(a.equals(b)).toBe(false);
  });

});