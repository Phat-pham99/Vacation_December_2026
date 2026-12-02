import { describe, expect, it } from "vitest";
import {
  budget,
  budgetCsv,
  budgetTarget,
  calculateBudget,
  countdown,
  days,
  dayTitles,
  getActivities,
  getCalendarEvents,
  initialState,
  parseState,
  tripProgress,
} from "./plan";

describe("revised workbook itinerary", () => {
  it("includes both overnight journeys without the old flight or return options", () => {
    const activities = getActivities();
    expect(activities.find((item) => item.id === "outbound-bus")).toMatchObject({
      day: 16, start: "23:00", end: "08:00", endDay: 17,
    });
    expect(activities.find((item) => item.id === "bus")).toMatchObject({
      day: 19, start: "21:00", end: "07:30", endDay: 20,
    });
    expect(activities.find((item) => item.id === "homecoming")).toMatchObject({
      day: 20, start: "07:30", end: "09:00",
    });
    expect(activities.some((item) => ["flight", "extra-coffee", "clouds", "tanung"].includes(item.id))).toBe(false);
    expect(new Set(activities.map((item) => item.id)).size).toBe(activities.length);
    expect(activities).toHaveLength(18);
    expect(activities.every((item) => days.includes(item.day))).toBe(true);
  });
  it("moves Tuyền Lâm to day one and includes ZooDoo and the second homestay", () => {
    expect(getActivities().find((item) => item.id === "lake")?.day).toBe(17);
    expect(getActivities().find((item) => item.id === "zoodoo")).toMatchObject({ day: 18, start: "08:30", end: "13:00" });
    expect(getActivities().find((item) => item.id === "stay-transfer")?.place).toContain("Thùy Dương");
  });
});
describe("budget", () => {
  it("uses the detailed workbook total rather than the inconsistent cover", () => {
    expect(calculateBudget(initialState)).toMatchObject({
      min: 5540000,
      max: 5540000,
      planned: 5540000,
      total: 6094000,
      actual: 0,
      variance: 0,
    });
    expect(getActivities().reduce((sum, item) => sum + (item.range?.[0] ?? 0), 0)).toBe(5540000);
    expect(budget.find((item) => item.id === "stay")?.min).toBe(1200000);
    expect(budget.find((item) => item.id === "zoodoo")?.min).toBe(500000);
    expect(calculateBudget(initialState).total - budgetTarget).toBe(14000);
  });
  it("distinguishes unrecorded from zero and compares only recorded categories", () => {
    expect(
      calculateBudget({ actual: { food: 0, bus: 700000 }, reserve: 0 }),
    ).toMatchObject({
      actual: 700000,
      recorded: 2,
      variance: -1640000,
      forecast: 3900000,
    });
  });
  it("exports BOM CSV with empty unrecorded values", () => {
    const csv = budgetCsv(initialState);
    expect(csv.startsWith("\uFEFF")).toBe(true);
    expect(csv).toContain('"640000","640000","640000","",""');
    expect(csv).toContain("6094000");
  });
});
describe("overnight calendar segments", () => {
  it.each([
    ["outbound-bus", 16, 17, "23:00", "08:00"],
    ["bus", 19, 20, "21:00", "07:30"],
  ] as const)("splits %s at midnight without changing its completion ID", (id, departure, arrival, start, end) => {
    expect(getCalendarEvents(departure).find((event) => event.activity.id === id)).toMatchObject({ start, end: "24:00", continuation: false });
    expect(getCalendarEvents(arrival).find((event) => event.activity.id === id)).toMatchObject({ start: "00:00", end, continuation: true });
  });
  it("keeps every segment positive and within its calendar day", () => {
    for (const day of days) {
      for (const event of getCalendarEvents(day)) {
        expect(event.start < event.end).toBe(true);
        expect(event.start >= "00:00" && event.end <= "24:00").toBe(true);
      }
    }
    expect(getCalendarEvents(21)).toEqual([]);
  });
});
describe("local snapshots", () => {
  it("round-trips a valid snapshot including zero spending", () => {
    const state = {
      ...initialState,
      actual: { food: 0 },
      checked: ["warm"],
    };
    expect(parseState(JSON.stringify(state))).toEqual(state);
  });
  it.each([
    { version: 1 },
    { returnMode: "afternoon" },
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
  it("covers departure, three days in Đà Lạt and the morning return", () => {
    expect(days).toEqual([16, 17, 18, 19, 20]);
    expect(days.every((day) => dayTitles[day].length === 2)).toBe(true);
  });
  it("clamps progress and countdown before departure and after return", () => {
    expect(countdown(new Date("2026-12-15T19:30:00+07:00")).days).toBe(1);
    expect(countdown(new Date("2026-12-22T00:00:00+07:00")).days).toBe(0);
    expect(tripProgress(new Date("2026-12-01"))).toBe(0);
    expect(tripProgress(new Date("2026-12-16T19:30:00+07:00"))).toBe(0);
    expect(tripProgress(new Date("2026-12-20T09:00:00+07:00"))).toBe(1);
    expect(tripProgress(new Date("2026-12-22"))).toBe(1);
  });
});
