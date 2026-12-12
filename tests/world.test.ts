import { describe, expect, it } from "vitest";
import { countryNameById } from "@/lib/world";
import { CONTINENT_MAP } from "@/lib/types";

describe("world atlas", () => {
  it("bundles named countries without a network call", () => {
    expect(countryNameById["218"]).toBe("Ecuador");
    expect(Object.keys(countryNameById).length).toBeGreaterThan(150);
  });

  it("places Ecuador in South America", () => {
    expect(CONTINENT_MAP["218"]).toBe("South America");
  });
});

describe("continent coverage", () => {
  it("knows the continent of every country on the map", () => {
    const unknown = Object.keys(countryNameById).filter((id) => !CONTINENT_MAP[id]);
    expect(unknown).toEqual([]);
  });
});
