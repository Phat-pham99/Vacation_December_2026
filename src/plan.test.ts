import { describe, expect, it } from "vitest";
import {
  budgetCsv,
  calculateBudget,
  countdown,
  getActivities,
  initialState,
  parseState,
  tripProgress,
} from "./plan";

describe("return itinerary", () => {
  it("switches shuttle and bus, adding free time only for the night option", () => {
    const afternoon = getActivities("afternoon");
    const night = getActivities("night");
    expect(afternoon.find((item) => item.id === "bus")).toMatchObject({
      day: 20,
      start: "15:30",
      end: "22:30",
      endDay: 20,
    });
    expect(night.find((item) => item.id === "bus")).toMatchObject({
      day: 20,
      start: "22:30",
      end: "06:00",
      endDay: 21,
    });
    expect(night.find((item) => item.id === "shuttle")?.start).toBe("21:30");
    expect(afternoon.some((item) => item.id === "extra-coffee")).toBe(false);
    expect(new Set(night.map((item) => item.id)).size).toBe(night.length);
  });
});
describe("budget", () => {
  it("preserves source ranges and includes the selected reserve", () => {
    expect(calculateBudget(initialState)).toMatchObject({
      min: 10990000,
      max: 14190000,
      planned: 12590000,
      total: 13849000,
      actual: 0,
      variance: 0,
    });
  });
  it("distinguishes unrecorded from zero and compares only recorded categories", () => {
    expect(
      calculateBudget({ actual: { food: 0, bus: 700000 }, reserve: 0 }),
    ).toMatchObject({
      actual: 700000,
      recorded: 2,
      variance: -3740000,
      forecast: 8850000,
    });
  });
  it("exports BOM CSV with empty unrecorded values", () => {
    const csv = budgetCsv(initialState);
    expect(csv.startsWith("\uFEFF")).toBe(true);
    expect(csv).toContain('"2500000","2500000","2500000","",""');
    expect(csv).toContain("13849000");
  });
});
describe("local snapshots", () => {
  it("round-trips a valid snapshot including zero spending", () => {
    const state = {
      ...initialState,
      actual: { food: 0 },
      checked: ["warm"],
      returnMode: "night",
    };
    expect(parseState(JSON.stringify(state))).toEqual(state);
  });
  it.each([
    { version: 2 },
    { checked: ["unknown"] },
    { done: ["bus", "bus"] },
    { actual: { food: -1 } },
    { actual: { secret: 1 } },
    { reserve: 31 },
    { extra: "private" },
  ])("rejects invalid imports: %j", (change) => {
    expect(() =>
      parseState(JSON.stringify({ ...initialState, ...change })),
    ).toThrow();
  });
});
describe("Vietnam-time trip clock", () => {
  it("clamps progress and countdown before departure and after return", () => {
    expect(countdown(new Date("2026-12-16T06:30:00+07:00")).days).toBe(1);
    expect(countdown(new Date("2026-12-22T00:00:00+07:00")).days).toBe(0);
    expect(tripProgress(new Date("2026-12-01"), "afternoon")).toBe(0);
    expect(tripProgress(new Date("2026-12-22"), "night")).toBe(1);
  });
});
