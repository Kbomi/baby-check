const CONDITION_GROUPS = {
  birthMethod: new Set(["vaginal_birth", "c_section"]),
  feeding: new Set(["breastfeeding", "formula", "mixed_feeding"]),
  season: new Set(["summer", "winter"])
};

const IMPORTANCE_RANK = {
  required: 0,
  optional: 1
};

const PROFILE_LABELS = {
  birthMethod: {
    vaginal_birth: "자연분만",
    c_section: "제왕절개",
    unknown: "미정"
  },
  postpartumCenter: {
    going: "조리원 감",
    not_going: "조리원 안감",
    unknown: "조리원 미정"
  },
  feeding: {
    breastfeeding: "모유",
    formula: "분유",
    mixed_feeding: "혼합수유",
    unknown: "수유 미정"
  },
  season: {
    spring: "봄",
    summer: "여름",
    fall: "가을",
    winter: "겨울",
    unknown: "미정"
  }
};

export function filterChecklistItems(items, filters = {}) {
  return items
    .filter((item) => matchesProfile(item, filters))
    .filter((item) => filters.importance === "all" || !filters.importance || item.importance === filters.importance)
    .filter((item) => filters.category === "all" || !filters.category || item.categories.includes(filters.category));
}

export function sortChecklistItems(items) {
  return [...items].sort((a, b) => {
    const importanceDiff = (IMPORTANCE_RANK[a.importance] ?? 99) - (IMPORTANCE_RANK[b.importance] ?? 99);
    if (importanceDiff !== 0) return importanceDiff;

    const frequencyDiff = (b.sourceFrequency ?? 0) - (a.sourceFrequency ?? 0);
    if (frequencyDiff !== 0) return frequencyDiff;

    return a.nameKo.localeCompare(b.nameKo, "ko");
  });
}

export function calculateProgress(visibleItems, checkedIds) {
  const checked = visibleItems.filter((item) => checkedIds.has(item.id)).length;
  const total = visibleItems.length;
  const requiredRemaining = visibleItems.filter(
    (item) => item.importance === "required" && !checkedIds.has(item.id)
  ).length;

  return {
    checked,
    total,
    percent: total === 0 ? 0 : Math.round((checked / total) * 100),
    requiredRemaining
  };
}

export function createShareText({ progress, profileLabel }) {
  return [
    "출산 준비물 체크리스트",
    `${profileLabel}`,
    `준비 진행률 ${progress.checked}/${progress.total} (${progress.percent}%)`,
    `남은 필수 ${progress.requiredRemaining}개`,
    "참고용 체크리스트라 병원·조리원 안내를 먼저 확인해 주세요."
  ].join("\n");
}

export function formatProfileLabel(profile) {
  return [
    findProfileLabel("birthMethod", profile.birthMethod),
    findProfileLabel("postpartumCenter", profile.postpartumCenter),
    findProfileLabel("feeding", profile.feeding),
    findProfileLabel("season", profile.season)
  ].join(" · ");
}

function findProfileLabel(key, value) {
  return PROFILE_LABELS[key][value] || PROFILE_LABELS[key].unknown;
}

function matchesProfile(item, profile) {
  if (profile.postpartumCenter === "not_going" && item.categories.includes("postpartum_center")) {
    return false;
  }

  const conditions = item.conditions ?? [];
  const specificConditions = conditions.filter((condition) => condition !== "all");

  if (specificConditions.length === 0 || conditions.includes("all")) {
    return true;
  }

  return specificConditions.every((condition) => matchesCondition(condition, profile));
}

function matchesCondition(condition, profile) {
  if (CONDITION_GROUPS.birthMethod.has(condition)) {
    return profile.birthMethod === "unknown" || profile.birthMethod === condition;
  }

  if (CONDITION_GROUPS.feeding.has(condition)) {
    if (profile.feeding === "unknown") return true;
    if (profile.feeding === "mixed_feeding") return true;
    return profile.feeding === condition;
  }

  if (CONDITION_GROUPS.season.has(condition)) {
    return profile.season === "unknown" || profile.season === condition;
  }

  return true;
}
