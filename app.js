import {
  calculateProgress,
  createShareText,
  filterChecklistItems,
  sortChecklistItems
} from "./src/checklist.js";

const STORAGE_KEY = "baby-check:v1";

const PROFILE_OPTIONS = {
  birthMethod: [
    { value: "vaginal_birth", label: "자연분만" },
    { value: "c_section", label: "제왕절개" },
    { value: "unknown", label: "미정" }
  ],
  postpartumCenter: [
    { value: "going", label: "감" },
    { value: "not_going", label: "안 감" },
    { value: "unknown", label: "미정" }
  ],
  feeding: [
    { value: "breastfeeding", label: "모유" },
    { value: "formula", label: "분유" },
    { value: "mixed_feeding", label: "혼합" },
    { value: "unknown", label: "미정" }
  ],
  season: [
    { value: "spring", label: "봄" },
    { value: "summer", label: "여름" },
    { value: "fall", label: "가을" },
    { value: "winter", label: "겨울" },
    { value: "unknown", label: "미정" }
  ]
};

const CATEGORY_OPTIONS = [
  { value: "all", label: "전체" },
  { value: "hospital_bag", label: "병원가방" },
  { value: "postpartum_center", label: "조리원" },
  { value: "home", label: "집" },
  { value: "feeding", label: "수유" },
  { value: "seasonal", label: "계절" },
  { value: "diaper_bag", label: "외출" }
];

const CONDITION_LABELS = {
  all: "공통",
  vaginal_birth: "자연분만",
  c_section: "제왕절개",
  breastfeeding: "모유",
  formula: "분유",
  mixed_feeding: "혼합",
  summer: "여름",
  winter: "겨울"
};

const DEFAULT_PROFILE = {
  birthMethod: "unknown",
  postpartumCenter: "unknown",
  feeding: "unknown",
  season: "unknown"
};

const state = {
  items: [],
  hasProfile: false,
  profile: { ...DEFAULT_PROFILE },
  importance: "required",
  category: "all",
  checkedIds: new Set(),
  expandedId: null
};

const elements = {
  setupScreen: document.querySelector("#setup-screen"),
  checklistScreen: document.querySelector("#checklist-screen"),
  setupForm: document.querySelector("#setup-form"),
  checklist: document.querySelector("#checklist"),
  profileLabel: document.querySelector("#profile-label"),
  progressTitle: document.querySelector("#progress-title"),
  progressDetail: document.querySelector("#progress-detail"),
  progressRing: document.querySelector(".progress-ring"),
  progressRingValue: document.querySelector("#progress-ring-value"),
  requiredRemaining: document.querySelector("#required-remaining"),
  categoryFilters: document.querySelector("#category-filters"),
  toast: document.querySelector("#toast")
};

init();

async function init() {
  restoreState();
  renderSetupChoices();
  bindStaticEvents();

  try {
    const response = await fetch("./data/birth-supplies-checklist.json");
    const data = await response.json();
    state.items = data.items;
    render();
  } catch {
    showToast("체크리스트 데이터를 불러오지 못했어요.");
  }
}

function restoreState() {
  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    saved = {};
  }
  state.hasProfile = Boolean(saved.hasProfile);
  state.profile = { ...DEFAULT_PROFILE, ...(saved.profile || {}) };
  state.importance = saved.importance || "required";
  state.category = saved.category || "all";
  state.checkedIds = new Set(saved.checkedIds || []);
}

function saveState() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      hasProfile: state.hasProfile,
      profile: state.profile,
      importance: state.importance,
      category: state.category,
      checkedIds: [...state.checkedIds]
    })
  );
}

function renderSetupChoices() {
  Object.entries(PROFILE_OPTIONS).forEach(([key, options]) => {
    const group = document.querySelector(`[data-choice-group="${key}"]`);
    group.innerHTML = options
      .map((option) => {
        const active = state.profile[key] === option.value ? " active" : "";
        return `<button class="choice-chip${active}" type="button" data-profile-key="${key}" data-profile-value="${option.value}">${option.label}</button>`;
      })
      .join("");
  });
}

function bindStaticEvents() {
  document.addEventListener("click", (event) => {
    const choiceButton = event.target.closest("[data-profile-key]");
    if (choiceButton) {
      state.profile[choiceButton.dataset.profileKey] = choiceButton.dataset.profileValue;
      renderSetupChoices();
      return;
    }

    const importanceButton = event.target.closest("[data-importance]");
    if (importanceButton) {
      state.importance = importanceButton.dataset.importance;
      state.expandedId = null;
      saveState();
      render();
      return;
    }

    const categoryButton = event.target.closest("[data-category]");
    if (categoryButton) {
      state.category = categoryButton.dataset.category;
      state.expandedId = null;
      saveState();
      render();
      return;
    }

    const checkButton = event.target.closest("[data-check-id]");
    if (checkButton) {
      toggleChecked(checkButton.dataset.checkId);
      return;
    }

    const expandButton = event.target.closest("[data-expand-id]");
    if (expandButton) {
      state.expandedId = state.expandedId === expandButton.dataset.expandId ? null : expandButton.dataset.expandId;
      render();
    }
  });

  elements.setupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    state.hasProfile = true;
    saveState();
    render();
  });

  document.querySelector("#edit-profile-button").addEventListener("click", () => {
    state.hasProfile = false;
    saveState();
    render();
  });

  document.querySelector("#reset-button").addEventListener("click", () => {
    state.checkedIds.clear();
    state.expandedId = null;
    saveState();
    render();
    showToast("체크 상태를 초기화했어요.");
  });

  document.querySelector("#share-button").addEventListener("click", () => {
    shareChecklist().catch(() => {
      showToast("공유를 완료하지 못했어요.");
    });
  });
}

function render() {
  renderSetupChoices();
  elements.setupScreen.classList.toggle("hidden", state.hasProfile);
  elements.checklistScreen.classList.toggle("hidden", !state.hasProfile);

  if (!state.hasProfile || state.items.length === 0) return;

  document.querySelectorAll("[data-importance]").forEach((button) => {
    button.classList.toggle("active", button.dataset.importance === state.importance);
  });

  const visibleItems = getVisibleItems();
  const allProfileItems = sortChecklistItems(
    filterChecklistItems(state.items, { ...state.profile, importance: "all", category: "all" })
  );
  const progress = calculateProgress(allProfileItems, state.checkedIds);

  elements.profileLabel.textContent = getProfileLabel();
  elements.progressTitle.textContent = `${progress.percent}%`;
  elements.progressDetail.textContent = `${progress.total}개 중 ${progress.checked}개 완료`;
  elements.progressRing.style.setProperty("--progress", `${progress.percent}%`);
  elements.progressRingValue.textContent = `${progress.percent}%`;
  elements.requiredRemaining.textContent =
    progress.requiredRemaining === 0 ? "필수 준비물을 모두 체크했어요" : `남은 필수 준비물 ${progress.requiredRemaining}개`;

  renderCategoryFilters();
  renderChecklist(visibleItems);
}

function renderCategoryFilters() {
  elements.categoryFilters.innerHTML = CATEGORY_OPTIONS.map((category) => {
    const active = state.category === category.value ? " active" : "";
    return `<button class="filter-button${active}" type="button" data-category="${category.value}">${category.label}</button>`;
  }).join("");
}

function renderChecklist(items) {
  if (items.length === 0) {
    elements.checklist.innerHTML = `<li class="empty-state">이 조건에 맞는 항목이 없어요.</li>`;
    return;
  }

  elements.checklist.innerHTML = items
    .map((item) => {
      const checked = state.checkedIds.has(item.id);
      const expanded = state.expandedId === item.id;
      const tagHtml = item.conditions
        .map((condition) => `<span class="tag">${CONDITION_LABELS[condition] || condition}</span>`)
        .join("");

      return `
        <li class="checklist-item">
          <div class="item-main">
            <button class="check-button${checked ? " checked" : ""}" type="button" data-check-id="${item.id}" title="준비 완료" aria-label="${item.nameKo} 준비 완료">
              ${checked ? "✓" : ""}
            </button>
            <button class="item-content" type="button" data-expand-id="${item.id}" aria-expanded="${expanded}">
              <strong>${item.nameKo}</strong>
              <span>${item.summary}</span>
            </button>
            <button class="row-toggle" type="button" data-expand-id="${item.id}" title="상세 보기" aria-label="${item.nameKo} 상세 보기">
              ${expanded ? "⌃" : "⌄"}
            </button>
          </div>
          ${expanded ? `
            <div class="item-detail">
              <p>${item.detail}</p>
              <p>${item.checkTip}</p>
              <div class="tag-row">${tagHtml}</div>
            </div>
          ` : ""}
        </li>
      `;
    })
    .join("");
}

function getVisibleItems() {
  return sortChecklistItems(
    filterChecklistItems(state.items, {
      ...state.profile,
      importance: state.importance,
      category: state.category
    })
  );
}

function toggleChecked(id) {
  if (state.checkedIds.has(id)) {
    state.checkedIds.delete(id);
  } else {
    state.checkedIds.add(id);
  }

  saveState();
  render();
}

async function shareChecklist() {
  const allProfileItems = sortChecklistItems(
    filterChecklistItems(state.items, { ...state.profile, importance: "all", category: "all" })
  );
  const text = createShareText({
    progress: calculateProgress(allProfileItems, state.checkedIds),
    profileLabel: getProfileLabel()
  });

  if (navigator.share) {
    await navigator.share({ text });
    return;
  }

  if (navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(text);
      showToast("공유 문구를 복사했어요.");
      return;
    } catch {
      window.prompt("공유 문구", text);
      return;
    }
  }

  window.prompt("공유 문구", text);
}

function getProfileLabel() {
  return [
    findLabel("birthMethod", state.profile.birthMethod),
    findLabel("postpartumCenter", state.profile.postpartumCenter),
    findLabel("feeding", state.profile.feeding),
    findLabel("season", state.profile.season)
  ].join(" · ");
}

function findLabel(key, value) {
  return PROFILE_OPTIONS[key].find((option) => option.value === value)?.label || "미정";
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  window.setTimeout(() => {
    elements.toast.classList.remove("show");
  }, 1800);
}
