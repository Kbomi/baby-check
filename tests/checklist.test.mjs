import assert from "node:assert/strict";
import test from "node:test";

import { checklistData } from "../src/checklist-data.js";
import {
  calculateProgress,
  createShareText,
  filterChecklistItems,
  formatProfileLabel,
  sortChecklistItems
} from "../src/checklist.js";

const checklist = checklistData.items;

test("filters checklist items by delivery method", () => {
  const cSectionItems = filterChecklistItems(checklist, {
    birthMethod: "c_section",
    postpartumCenter: "unknown",
    feeding: "unknown",
    season: "spring",
    importance: "required",
    category: "all"
  });

  const vaginalItems = filterChecklistItems(checklist, {
    birthMethod: "vaginal_birth",
    postpartumCenter: "unknown",
    feeding: "unknown",
    season: "spring",
    importance: "required",
    category: "all"
  });

  assert.ok(cSectionItems.some((item) => item.id === "csection-loose-bottoms"));
  assert.ok(!cSectionItems.some((item) => item.id === "vaginal-perineal-care"));
  assert.ok(vaginalItems.some((item) => item.id === "vaginal-perineal-care"));
  assert.ok(!vaginalItems.some((item) => item.id === "csection-loose-bottoms"));
});

test("keeps conditional items visible when the profile choice is unknown", () => {
  const unknownItems = filterChecklistItems(checklist, {
    birthMethod: "unknown",
    postpartumCenter: "unknown",
    feeding: "unknown",
    season: "unknown",
    importance: "required",
    category: "all"
  });

  assert.ok(unknownItems.some((item) => item.id === "csection-loose-bottoms"));
  assert.ok(unknownItems.some((item) => item.id === "vaginal-perineal-care"));
  assert.ok(unknownItems.some((item) => item.id === "nursing-bra-pads"));
});

test("filters by importance and category after profile matching", () => {
  const feedingOptionalItems = filterChecklistItems(checklist, {
    birthMethod: "unknown",
    postpartumCenter: "unknown",
    feeding: "mixed_feeding",
    season: "unknown",
    importance: "optional",
    category: "feeding"
  });

  assert.ok(feedingOptionalItems.length > 0);
  assert.ok(feedingOptionalItems.every((item) => item.importance === "optional"));
  assert.ok(feedingOptionalItems.every((item) => item.categories.includes("feeding")));
});

test("hides postpartum center items when the user will not use one", () => {
  const homeOnlyItems = filterChecklistItems(checklist, {
    birthMethod: "unknown",
    postpartumCenter: "not_going",
    feeding: "unknown",
    season: "unknown",
    importance: "all",
    category: "all"
  });

  assert.ok(homeOnlyItems.length > 0);
  assert.ok(homeOnlyItems.every((item) => !item.categories.includes("postpartum_center")));
});

test("sorts required high-frequency items first", () => {
  const sorted = sortChecklistItems([
    { id: "optional-low", nameKo: "선택 낮음", importance: "optional", sourceFrequency: 1 },
    { id: "required-low", nameKo: "필수 낮음", importance: "required", sourceFrequency: 1 },
    { id: "required-high", nameKo: "필수 높음", importance: "required", sourceFrequency: 5 }
  ]);

  assert.deepEqual(
    sorted.map((item) => item.id),
    ["required-high", "required-low", "optional-low"]
  );
});

test("calculates visible progress and remaining required count", () => {
  const visibleItems = [
    { id: "a", importance: "required" },
    { id: "b", importance: "required" },
    { id: "c", importance: "optional" }
  ];

  assert.deepEqual(calculateProgress(visibleItems, new Set(["a", "c"])), {
    checked: 2,
    total: 3,
    percent: 67,
    requiredRemaining: 1
  });
});

test("formats checklist result profile labels with result-specific wording", () => {
  assert.equal(
    formatProfileLabel({
      birthMethod: "c_section",
      postpartumCenter: "going",
      feeding: "mixed_feeding",
      season: "winter"
    }),
    "제왕절개 · 조리원 감 · 혼합수유 · 겨울"
  );

  assert.equal(
    formatProfileLabel({
      birthMethod: "unknown",
      postpartumCenter: "unknown",
      feeding: "unknown",
      season: "unknown"
    }),
    "미정 · 조리원 미정 · 수유 미정 · 미정"
  );
});

test("creates compact Korean share text", () => {
  const text = createShareText({
    progress: { checked: 7, total: 10, percent: 70, requiredRemaining: 2 },
    profileLabel: "제왕절개 · 조리원 감 · 혼합 · 겨울"
  });

  assert.match(text, /출산 준비물 체크리스트/);
  assert.match(text, /7\/10/);
  assert.match(text, /필수 2개/);
  assert.match(text, /제왕절개/);
});
