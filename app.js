const state = {
  privacyOpen: false,
  modal: null,
  studentTab: "signup",
  mentorContentTab: "title",
  mentorContentEditing: false,
  assignmentOnline: "김하린",
  assignmentOffline: "",
  assignmentSaved: false,
  csvStep: 1,
  inviteMode: "list",
  studentAdded: false,
  studentAddedData: null,
  studentNewDraft: null,
  studentDetailCase: "completed",
  studentDeleted: false,
  portfolioSelectedIndexes: [],
  inviteSelectedIndexes: [],
  inviteResentRows: [],
  inviteInvalidatedRows: [],
  inviteFilterOpen: null,
  mentorFilterOpen: null,
  mentorFilters: {
    search: "",
    status: "활성 상태 전체",
    type: "멘토 유형 전체",
  },
  mentorNewDraft: defaultMentorNewDraft(),
  cohortFilterOpen: false,
  cohortFilters: {
    search: "",
    status: "상태 전체",
  },
  cohortCreateStatusOpen: false,
  cohortCreateDateOpen: null,
  cohortCreateDraft: {
    name: "",
    planned: "",
    start: "",
    end: "",
    status: "준비중",
    school: "",
  },
  cohortCreated: null,
  inviteFilters: {
    cohort: "",
    school: "",
    token: "",
    signup: "",
    search: "",
  },
  inviteAction: null,
  inviteToast: null,
  missionLocks: {
    M1: true,
    M2: true,
    M3: true,
    M4: false,
    M5: false,
  },
};

function defaultMentorNewDraft() {
  return {
    name: "",
    job: "",
    org: "",
    region: "",
    type: "온라인 멘토",
    intro: "",
    keywordInput: "",
    keywords: [],
    careerPath: "",
    careerOpen: false,
    category: "",
    active: false,
    profileUploaded: false,
  };
}

const students = [
  ["김*지", "한***교", "2학년", "MYB 5월 1기", "mi***21", "가입 완료", "링크발송 완료", "26-05-22 00:00:00", "M3 진행중", "2026-05-15"],
  ["이*준", "세***교", "1학년", "MYB 5월 1기", "ha***yb", "가입 전", "링크발송 완료", "26-05-18 00:00:00", "시작 전", "-"],
  ["박*율", "늘***교", "3학년", "MYB 5월 1기", "so***gn", "가입 완료", "링크발송 완료", "26-05-16 00:00:00", "M5 완료", "2026-05-14"],
  ["최*서", "문***교", "2학년", "MYB 5월 2기", "eu***25", "가입 전", "초대 전", "-", "시작 전", "-"],
  ["정*찬", "도***교", "1학년", "MYB 5월 2기", "yu***ab", "가입 전", "링크발송 완료", "26-05-20 00:00:00", "시작 전", "-"],
  ["오*린", "가***교", "3학년", "MYB 5월 2기", "or***in", "가입 전", "링크발송 완료", "26-05-20 00:00:00", "시작 전", "-"],
];

const rawStudents = [
  ["김민지", "한빛중학교", "2학년", "MYB 5월 1기", "minji21", "가입 완료", "링크발송 완료", "26-05-22 00:00:00", "M3 진행중", "2026-05-15"],
  ["이하준", "세움중학교", "1학년", "MYB 5월 1기", "hayb", "가입 전", "링크발송 완료", "26-05-18 00:00:00", "시작 전", "-"],
  ["박소율", "늘봄중학교", "3학년", "MYB 5월 1기", "sogun", "가입 완료", "링크발송 완료", "26-05-16 00:00:00", "M5 완료", "2026-05-14"],
  ["최은서", "문정중학교", "2학년", "MYB 5월 2기", "eun25", "가입 전", "초대 전", "-", "시작 전", "-"],
  ["정유찬", "도담중학교", "1학년", "MYB 5월 2기", "yuchab", "가입 전", "링크발송 완료", "26-05-20 00:00:00", "시작 전", "-"],
  ["오유린", "가온중학교", "3학년", "MYB 5월 2기", "orin", "가입 전", "링크발송 완료", "26-05-20 00:00:00", "시작 전", "-"],
];

const cohorts = [
  ["MYB 5월 1기", "학교명", "26-05-01 ~ 26-05-31", "운영중", "128명", "104명"],
  ["MYB 5월 2기", "학교명", "26-05-15 ~ 26-06-14", "운영중", "96명", "72명"],
  ["MYB 6월 1기", "학교명", "26-06-01 ~ 26-06-30", "준비중", "0명", "-"],
  ["MYB 4월 2기", "학교명", "26-04-15 ~ 26-05-14", "종료", "110명", "108명"],
  ["MYB 4월 1기", "학교명", "26-04-01 ~ 26-04-30", "종료", "118명", "112명"],
  ["MYB 3월 2기", "학교명", "26-03-15 ~ 26-04-14", "종료", "102명", "98명"],
];

const mentors = [
  ["김하린", "브랜드 콘텐츠 디렉터", "아모레퍼시픽", "온라인 멘토", "000", true],
  ["이도윤", "화장품 연구원", "R&I Center", "오프라인 멘토", "000", true],
  ["박서연", "브랜드 매니저", "라네즈", "온라인 멘토", "000", true],
  ["최지후", "BX 디자이너", "이니스프리", "오프라인 멘토", "000", false],
  ["정민재", "리테일 매니저", "아리따움", "온라인 멘토", "000", true],
];

const securityLogs = [
  ["2026-05-15 11:20", "admin@myb.co.kr", "ADM-SM-01", "학생 본인 확인 요청 처리 및 가입정보 확인", "127.0.0.1", "기록완료"],
  ["2026-05-15 10:48", "owner@myb.co.kr", "ADM-SM-04", "학생 상세정보 확인", "127.0.0.1", "기록완료"],
  ["2026-05-14 17:36", "admin@myb.co.kr", "ADM-SM-04", "보호자 문의 응대 및 가입상태 확인", "127.0.0.1", "기록완료"],
  ["2026-05-14 15:12", "manager@myb.co.kr", "ADM-SM-08", "포트폴리오 PDF 다운로드 요청 확인", "127.0.0.1", "기록완료"],
  ["2026-05-13 14:05", "owner@myb.co.kr", "ADM-CO-03", "기수별 소속 학생 현황 점검", "127.0.0.1", "기록완료"],
  ["2026-05-13 10:22", "admin@myb.co.kr", "ADM-MA-02", "멘토 배정 대상 학생 정보 확인", "127.0.0.1", "기록완료"],
  ["2026-05-12 16:40", "manager@myb.co.kr", "ADM-SM-04", "학생 미션 진행상태 확인", "127.0.0.1", "기록완료"],
  ["2026-05-12 09:18", "owner@myb.co.kr", "ADM-SM-01", "운영 전 학생 목록 검수", "127.0.0.1", "기록완료"],
];

const invitationRows = [
  ["김*지", "010-****-1212", "초대전", "-", "0", "-", "가입 전", "-", "active", "disabled"],
  ["이*준", "010-****-3434", "링크발송", "26-05-28 00:00:00", "1", "26-05-25 14:30:00", "가입 전", "-", "active", "danger"],
  ["박*현", "010-****-5656", "가입완료", "-", "1", "26-05-20 09:10:00", "가입 완료", "26-05-21", "disabled", "disabled"],
  ["최*서", "010-****-7878", "만료", "26-05-20 00:00:00", "1", "26-05-17 10:00:00", "가입 전", "-", "active", "disabled"],
  ["정*찬", "010-****-9090", "링크발송", "26-05-29 00:00:00", "2", "26-05-26 11:20:00", "가입 전", "-", "active", "danger"],
];

function invitationDisplayRows() {
  return invitationRows.map((row, index) => {
    const next = [...row];
    if (state.inviteInvalidatedRows.includes(index)) {
      next[2] = "초대전";
      next[3] = "-";
      next[8] = "active";
      next[9] = "disabled";
      return next;
    }
    if (state.inviteResentRows.includes(index)) {
      next[2] = "링크발송";
      next[3] = "26-05-30 00:00:00";
      next[4] = String((Number(row[4]) || 0) + 1);
      next[5] = "26-05-27 14:32:10";
      next[8] = "active";
      next[9] = "danger";
      return next;
    }
    return row;
  });
}

const routes = {
  "/admin/login": loginPage,
  "/admin/dashboard": dashboardPage,
  "/admin/students": studentsPage,
  "/admin/students/import": csvImportPage,
  "/admin/students/new": studentNewPage,
  "/admin/students/:id": studentDetailPage,
  "/admin/students/invitations": invitationsPage,
  "/admin/cohorts": cohortsPage,
  "/admin/cohorts/new": cohortCreatePage,
  "/admin/cohorts/:id": cohortDetailPage,
  "/admin/mentors": mentorsPage,
  "/admin/mentors/new": mentorNewPage,
  "/admin/mentors/:id": mentorDetailPage,
  "/admin/mentors/:id/content": mentorContentPage,
  "/admin/mentor-assignments": assignmentsPage,
  "/admin/mentor-assignments/:studentId": assignmentEditPage,
  "/admin/security/access-logs": securityPage,
};

const screenRoutes = [
  ["ADM-00", "/admin/login"],
  ["ADM-01", "/admin/dashboard"],
  ["ADM-SM-01", "/admin/students"],
  ["ADM-SM-02", "/admin/students/import"],
  ["ADM-SM-03", "/admin/students/new"],
  ["ADM-SM-04", "/admin/students/:id"],
  ["ADM-SM-05", "/admin/students/invitations"],
  ["ADM-CO-01", "/admin/cohorts"],
  ["ADM-CO-02", "/admin/cohorts/new"],
  ["ADM-CO-03", "/admin/cohorts/:id"],
  ["ADM-MM-01", "/admin/mentors"],
  ["ADM-MM-02", "/admin/mentors/new"],
  ["ADM-MM-03", "/admin/mentors/:id"],
  ["ADM-MM-04", "/admin/mentors/:id/content"],
  ["ADM-MA-01", "/admin/mentor-assignments"],
  ["ADM-MA-02", "/admin/mentor-assignments/:studentId"],
  ["ADM-SEC-01", "/admin/security/access-logs"],
];

function go(path) {
  if (path === "/admin/students/import") state.csvStep = 1;
  if (path !== "/admin/cohorts/new") state.cohortCreateStatusOpen = false;
  if (path !== "/admin/cohorts/new") state.cohortCreateDateOpen = null;
  window.location.hash = path;
}

function currentPath() {
  return window.location.hash.replace("#", "") || "/admin/login";
}

function render() {
  const path = currentPath();
  const page = routes[path] || routes["/admin/dashboard"];
  document.getElementById("app").innerHTML = page();
  bindEvents();
}

function bindEvents() {
  document.querySelectorAll("[data-go]").forEach((el) => {
    el.addEventListener("click", () => go(el.dataset.go));
  });
  document.querySelectorAll("[data-modal]").forEach((el) => {
    el.addEventListener("click", () => {
      state.modal = el.dataset.modal;
      render();
    });
  });
  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", () => {
      state.modal = null;
      render();
    });
  });
  document.querySelectorAll("[data-privacy-confirm]").forEach((el) => {
    el.addEventListener("click", () => {
      state.privacyOpen = true;
      state.modal = null;
      render();
    });
  });
  document.querySelectorAll("[data-privacy-mask]").forEach((el) => {
    el.addEventListener("click", () => {
      state.privacyOpen = false;
      render();
    });
  });
  document.querySelectorAll("[data-student-detail-case]").forEach((el) => {
    el.addEventListener("click", () => {
      state.studentDetailCase = el.dataset.studentDetailCase;
      state.studentTab = "basic";
      state.privacyOpen = false;
      go("/admin/students/:id");
    });
  });
  document.querySelectorAll("[data-tab]").forEach((el) => {
    el.addEventListener("click", () => {
      state.studentTab = el.dataset.tab;
      render();
    });
  });
  document.querySelectorAll("[data-mission-toggle]").forEach((el) => {
    el.addEventListener("click", () => {
      const code = el.dataset.missionToggle;
      state.missionLocks[code] = !state.missionLocks[code];
      render();
    });
  });
  document.querySelectorAll("[data-portfolio-select]").forEach((el) => {
    el.addEventListener("click", () => {
      const index = Number(el.dataset.portfolioSelect);
      state.portfolioSelectedIndexes = state.portfolioSelectedIndexes.includes(index)
        ? state.portfolioSelectedIndexes.filter((item) => item !== index)
        : [...state.portfolioSelectedIndexes, index];
      render();
    });
  });
  document.querySelectorAll("[data-portfolio-preview]").forEach((el) => {
    el.addEventListener("click", () => {
      state.modal = "portfolioPreview";
      render();
    });
  });
  document.querySelectorAll("[data-portfolio-download]").forEach((el) => {
    el.addEventListener("click", () => {
      if (!state.portfolioSelectedIndexes.length && el.dataset.portfolioDownload !== "preview") return;
      if (el.dataset.portfolioDownload === "preview" && !state.portfolioSelectedIndexes.length) state.portfolioSelectedIndexes = [0];
      state.modal = "portfolioDownload";
      render();
    });
  });
  document.querySelectorAll("[data-invite-select]").forEach((el) => {
    el.addEventListener("click", () => {
      const index = Number(el.dataset.inviteSelect);
      state.inviteSelectedIndexes = state.inviteSelectedIndexes.includes(index)
        ? state.inviteSelectedIndexes.filter((item) => item !== index)
        : [...state.inviteSelectedIndexes, index];
      render();
    });
  });
  document.querySelectorAll("[data-invite-modal]").forEach((el) => {
    el.addEventListener("click", () => {
      if (el.dataset.inviteBulk === "true" && !state.inviteSelectedIndexes.length) return;
      const modal = el.dataset.inviteModal;
      state.inviteToast = null;
      state.inviteAction = {
        kind: modal.includes("Resend") ? "resend" : "invalidate",
        scope: modal.includes("Bulk") ? "bulk" : "one",
        count: modal.includes("Bulk") ? state.inviteSelectedIndexes.length : 1,
        selectedIndexes: modal.includes("Bulk") ? [...state.inviteSelectedIndexes] : [],
        rowIndex: el.dataset.inviteRow ? Number(el.dataset.inviteRow) : null,
        studentName: el.dataset.inviteName || "이*준",
        currentStatus: el.dataset.inviteStatus || "링크발송",
        currentExpiry: el.dataset.inviteExpiry || "26-05-28 00:00:00",
      };
      state.modal = modal;
      render();
    });
  });
  document.querySelectorAll("[data-invite-confirm]").forEach((el) => {
    el.addEventListener("click", () => {
      state.modal = "inviteProcessing";
      render();
      window.setTimeout(() => {
        state.modal = "inviteComplete";
        render();
      }, 900);
    });
  });
  document.querySelectorAll("[data-invite-complete]").forEach((el) => {
    el.addEventListener("click", () => {
      const action = state.inviteAction;
      state.inviteToast = {
        kind: action?.kind || "resend",
        scope: action?.scope || "one",
        count: action?.count || 1,
        studentName: action?.studentName || "이*준",
      };
      if (action?.kind === "resend" && action?.scope === "one" && Number.isInteger(action.rowIndex)) {
        state.inviteResentRows = Array.from(new Set([...state.inviteResentRows, action.rowIndex]));
      }
      if (action?.kind === "resend" && action?.scope === "bulk") {
        state.inviteResentRows = Array.from(new Set([...state.inviteResentRows, ...(action.selectedIndexes || [])]));
      }
      if (action?.kind === "invalidate" && action?.scope === "one" && Number.isInteger(action.rowIndex)) {
        state.inviteInvalidatedRows = Array.from(new Set([...state.inviteInvalidatedRows, action.rowIndex]));
      }
      if (action?.kind === "invalidate" && action?.scope === "bulk") {
        state.inviteInvalidatedRows = Array.from(new Set([...state.inviteInvalidatedRows, ...(action.selectedIndexes || [])]));
      }
      state.inviteAction = null;
      state.inviteSelectedIndexes = [];
      state.modal = null;
      render();
    });
  });
  document.querySelectorAll("[data-invite-filter-toggle]").forEach((el) => {
    el.addEventListener("click", () => {
      const key = el.dataset.inviteFilterToggle;
      state.inviteFilterOpen = state.inviteFilterOpen === key ? null : key;
      render();
    });
  });
  document.querySelectorAll("[data-invite-filter-option]").forEach((el) => {
    el.addEventListener("click", () => {
      const key = el.dataset.inviteFilterKey;
      state.inviteFilters[key] = el.dataset.inviteFilterOption;
      state.inviteFilterOpen = null;
      render();
    });
  });
  document.querySelectorAll("[data-invite-search]").forEach((el) => {
    el.addEventListener("input", () => {
      state.inviteFilters.search = el.value;
    });
  });
  document.querySelectorAll("[data-invite-filter-reset]").forEach((el) => {
    el.addEventListener("click", () => {
      state.inviteFilterOpen = null;
      state.inviteFilters = {
        cohort: "",
        school: "",
        token: "",
        signup: "",
        search: "",
      };
      render();
    });
  });
  document.querySelectorAll("[data-mentor-filter-toggle]").forEach((el) => {
    el.addEventListener("click", () => {
      const key = el.dataset.mentorFilterToggle;
      state.mentorFilterOpen = state.mentorFilterOpen === key ? null : key;
      render();
    });
  });
  document.querySelectorAll("[data-mentor-filter-option]").forEach((el) => {
    el.addEventListener("click", () => {
      const key = el.dataset.mentorFilterKey;
      state.mentorFilters[key] = el.dataset.mentorFilterOption;
      state.mentorFilterOpen = null;
      render();
    });
  });
  document.querySelectorAll("[data-mentor-search]").forEach((el) => {
    el.addEventListener("input", () => {
      state.mentorFilters.search = el.value;
    });
  });
  document.querySelectorAll("[data-mentor-filter-submit]").forEach((el) => {
    el.addEventListener("click", () => {
      state.mentorFilterOpen = null;
      render();
    });
  });
  document.querySelectorAll("[data-mentor-filter-reset]").forEach((el) => {
    el.addEventListener("click", () => {
      state.mentorFilterOpen = null;
      state.mentorFilters = {
        search: "",
        status: "활성 상태 전체",
        type: "멘토 유형 전체",
      };
      render();
    });
  });
  document.querySelectorAll("[data-mentor-toggle]").forEach((el) => {
    el.addEventListener("click", () => {
      const mentor = mentors.find((item) => item[0] === el.dataset.mentorToggle);
      if (!mentor) return;
      mentor[5] = !mentor[5];
      render();
    });
  });
  document.querySelectorAll("[data-mentor-new-field]").forEach((el) => {
    el.addEventListener("input", () => {
      state.mentorNewDraft[el.dataset.mentorNewField] = el.value;
      updateMentorNewReadyControls();
    });
  });
  document.querySelectorAll("[data-mentor-new-type]").forEach((el) => {
    el.addEventListener("click", () => {
      state.mentorNewDraft.type = el.dataset.mentorNewType;
      render();
    });
  });
  document.querySelectorAll("[data-mentor-new-category]").forEach((el) => {
    el.addEventListener("click", () => {
      state.mentorNewDraft.category = el.dataset.mentorNewCategory;
      render();
    });
  });
  document.querySelectorAll("[data-mentor-new-career-toggle]").forEach((el) => {
    el.addEventListener("click", () => {
      state.mentorNewDraft.careerOpen = !state.mentorNewDraft.careerOpen;
      render();
    });
  });
  document.querySelectorAll("[data-mentor-new-career-option]").forEach((el) => {
    el.addEventListener("click", () => {
      state.mentorNewDraft.careerPath = el.dataset.mentorNewCareerOption;
      state.mentorNewDraft.careerOpen = false;
      render();
    });
  });
  document.querySelectorAll("[data-mentor-new-keyword]").forEach((el) => {
    el.addEventListener("keydown", (event) => {
      if (event.key !== "Enter") return;
      event.preventDefault();
      const value = el.value.trim();
      if (!value || state.mentorNewDraft.keywords.length >= 3 || state.mentorNewDraft.keywords.includes(value)) return;
      state.mentorNewDraft.keywords = [...state.mentorNewDraft.keywords, value.slice(0, 10)];
      state.mentorNewDraft.keywordInput = "";
      render();
    });
    el.addEventListener("input", () => {
      state.mentorNewDraft.keywordInput = el.value;
      updateMentorNewReadyControls();
    });
  });
  document.querySelectorAll("[data-mentor-new-keyword-remove]").forEach((el) => {
    el.addEventListener("click", () => {
      state.mentorNewDraft.keywords = state.mentorNewDraft.keywords.filter((item) => item !== el.dataset.mentorNewKeywordRemove);
      render();
    });
  });
  document.querySelectorAll("[data-mentor-new-profile]").forEach((el) => {
    el.addEventListener("click", () => {
      state.mentorNewDraft.profileUploaded = true;
      render();
    });
  });
  document.querySelectorAll("[data-mentor-new-active]").forEach((el) => {
    el.addEventListener("click", () => {
      state.mentorNewDraft.active = !state.mentorNewDraft.active;
      render();
    });
  });
  document.querySelectorAll("[data-mentor-new-save]").forEach((el) => {
    el.addEventListener("click", () => {
      if (!mentorNewReady()) return;
      const draft = state.mentorNewDraft;
      mentors.unshift([
        draft.name.trim(),
        draft.job.trim(),
        draft.org.trim(),
        draft.type,
        "000",
        draft.active,
      ]);
      state.mentorNewDraft = defaultMentorNewDraft();
      go("/admin/mentors");
    });
  });
  document.querySelectorAll("[data-mentor-detail-active]").forEach((el) => {
    el.addEventListener("click", () => {
      if (!mentors[0]) return;
      mentors[0][5] = !mentors[0][5];
      render();
    });
  });
  document.querySelectorAll("[data-mentor-delete-confirm]").forEach((el) => {
    el.addEventListener("click", () => {
      const index = mentors.findIndex((mentor) => mentor[0] === "김하린");
      if (index >= 0) mentors.splice(index, 1);
      state.modal = null;
      go("/admin/mentors");
    });
  });
  document.querySelectorAll("[data-cohort-filter-toggle]").forEach((el) => {
    el.addEventListener("click", () => {
      state.cohortFilterOpen = !state.cohortFilterOpen;
      render();
    });
  });
  document.querySelectorAll("[data-cohort-filter-option]").forEach((el) => {
    el.addEventListener("click", () => {
      state.cohortFilters.status = el.dataset.cohortFilterOption;
      state.cohortFilterOpen = false;
      render();
    });
  });
  document.querySelectorAll("[data-cohort-search]").forEach((el) => {
    el.addEventListener("input", () => {
      state.cohortFilters.search = el.value;
    });
  });
  document.querySelectorAll("[data-cohort-filter-submit]").forEach((el) => {
    el.addEventListener("click", () => {
      state.cohortFilterOpen = false;
      render();
    });
  });
  document.querySelectorAll("[data-cohort-filter-reset]").forEach((el) => {
    el.addEventListener("click", () => {
      state.cohortFilterOpen = false;
      state.cohortFilters = {
        search: "",
        status: "상태 전체",
      };
      render();
    });
  });
  document.querySelectorAll("[data-cohort-create-field]").forEach((el) => {
    el.addEventListener("input", () => {
      state.cohortCreateDraft[el.dataset.cohortCreateField] = el.value;
      updateCohortCreateSubmitState();
    });
  });
  document.querySelectorAll("[data-cohort-date-toggle]").forEach((el) => {
    el.addEventListener("click", () => {
      const key = el.dataset.cohortDateToggle;
      state.cohortCreateStatusOpen = false;
      state.cohortCreateDateOpen = state.cohortCreateDateOpen === key ? null : key;
      render();
    });
  });
  document.querySelectorAll("[data-cohort-date-option]").forEach((el) => {
    el.addEventListener("click", () => {
      state.cohortCreateDraft[el.dataset.cohortDateKey] = el.dataset.cohortDateOption;
      state.cohortCreateDateOpen = null;
      render();
    });
  });
  document.querySelectorAll("[data-cohort-create-status-toggle]").forEach((el) => {
    el.addEventListener("click", () => {
      state.cohortCreateDateOpen = null;
      state.cohortCreateStatusOpen = !state.cohortCreateStatusOpen;
      render();
    });
  });
  document.querySelectorAll("[data-cohort-create-status-option]").forEach((el) => {
    el.addEventListener("click", () => {
      state.cohortCreateDraft.status = el.dataset.cohortCreateStatusOption;
      state.cohortCreateStatusOpen = false;
      state.cohortCreateDateOpen = null;
      render();
    });
  });
  document.querySelectorAll("[data-cohort-create-form]").forEach((el) => {
    el.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!isCohortCreateReady()) return;
      state.cohortCreateStatusOpen = false;
      state.cohortCreateDateOpen = null;
      state.modal = "cohortCreateConfirm";
      render();
    });
    updateCohortCreateSubmitState();
  });
  document.querySelectorAll("[data-cohort-create-submit]").forEach((el) => {
    el.addEventListener("click", () => {
      const form = document.querySelector("[data-cohort-create-form]");
      form?.requestSubmit();
    });
  });
  document.querySelectorAll("[data-cohort-create-confirm]").forEach((el) => {
    el.addEventListener("click", () => {
      const draft = state.cohortCreateDraft;
      state.cohortCreated = [
        draft.name || "MYB 6월 1기",
        draft.school || "한빛중학교",
        `${draft.start || "26-06-01"} ~ ${draft.end || "26-06-30"}`,
        draft.status || "준비중",
        `${String(draft.planned || "120").replace(/명$/, "")}명`,
        "-",
      ];
      state.modal = null;
      state.cohortCreateStatusOpen = false;
      state.cohortCreateDateOpen = null;
      go("/admin/cohorts");
    });
  });
  document.querySelectorAll("[data-content-tab]").forEach((el) => {
    el.addEventListener("click", () => {
      state.mentorContentTab = el.dataset.contentTab;
      state.mentorContentEditing = false;
      render();
    });
  });
  document.querySelectorAll("[data-content-edit]").forEach((el) => {
    el.addEventListener("click", () => {
      state.mentorContentEditing = true;
      render();
    });
  });
  document.querySelectorAll("[data-content-cancel-edit]").forEach((el) => {
    el.addEventListener("click", () => {
      state.mentorContentEditing = false;
      render();
    });
  });
  document.querySelectorAll("[data-content-save]").forEach((el) => {
    el.addEventListener("click", () => {
      state.mentorContentEditing = false;
      state.modal = "mentorContentSave";
      render();
    });
  });
  document.querySelectorAll("[data-assignment-select]").forEach((el) => {
    el.addEventListener("click", () => {
      const key = el.dataset.assignmentType === "offline" ? "assignmentOffline" : "assignmentOnline";
      state[key] = el.dataset.assignmentSelect;
      render();
    });
  });
  document.querySelectorAll("[data-assignment-save-confirm]").forEach((el) => {
    el.addEventListener("click", () => {
      state.assignmentSaved = true;
      state.modal = null;
      go("/admin/mentor-assignments");
    });
  });
  document.querySelectorAll("[data-cohort-edit]").forEach((el) => {
    el.addEventListener("click", () => {
      const detail = getCohortDetailData();
      const [start, end] = detail.period.split(" ~ ");
      state.cohortCreateDraft = {
        name: detail.name,
        planned: detail.planned.replace(/명$/, ""),
        start,
        end,
        status: detail.status,
        school: detail.school,
      };
      state.cohortCreateStatusOpen = false;
      state.cohortCreateDateOpen = null;
      go("/admin/cohorts/new");
    });
  });
  document.querySelectorAll("[data-csv-step]").forEach((el) => {
    el.addEventListener("click", () => {
      state.csvStep = Number(el.dataset.csvStep);
      render();
    });
  });
  document.querySelectorAll("[data-csv-process]").forEach((el) => {
    el.addEventListener("click", () => {
      state.csvStep = 6;
      render();
      window.setTimeout(() => {
        state.csvStep = 7;
        render();
      }, 900);
    });
  });
  document.querySelectorAll("[data-student-new-submit]").forEach((el) => {
    el.addEventListener("click", () => {
      document.getElementById("student-new-form")?.requestSubmit();
    });
  });
  document.querySelectorAll("[data-student-new-form]").forEach((el) => {
    const updateSubmitState = () => {
      const submit = document.querySelector("[data-student-new-submit-button]");
      if (!submit) return;
      const ready = [...el.elements].filter((field) => field.name).every((field) => String(field.value || "").trim());
      submit.disabled = !ready;
      submit.classList.toggle("disabled", !ready);
      submit.classList.toggle("dark", ready);
    };
    el.addEventListener("input", updateSubmitState);
    el.addEventListener("change", updateSubmitState);
    el.addEventListener("submit", (event) => {
      event.preventDefault();
      const ready = [...el.elements].filter((field) => field.name).every((field) => String(field.value || "").trim());
      if (!ready) return;
      const formData = new FormData(el);
      state.studentAddedData = {
        name: String(formData.get("name") || ""),
        phone: String(formData.get("phone") || ""),
        school: String(formData.get("school") || ""),
        grade: String(formData.get("grade") || ""),
        cohort: String(formData.get("cohort") || ""),
        validity: String(formData.get("validity") || ""),
      };
      state.studentNewDraft = state.studentAddedData;
      state.modal = "studentNewConfirm";
      render();
    });
    updateSubmitState();
  });
  document.querySelectorAll("[data-student-new-confirm]").forEach((el) => {
    el.addEventListener("click", () => {
      state.modal = "studentNewProcessing";
      render();
      window.setTimeout(() => {
        state.modal = "studentNewComplete";
        render();
      }, 900);
    });
  });
  document.querySelectorAll("[data-student-new-complete]").forEach((el) => {
    el.addEventListener("click", () => {
      state.studentAdded = true;
      state.studentAddedData = state.studentNewDraft || state.studentAddedData;
      state.modal = null;
      go("/admin/students");
    });
  });
  document.querySelectorAll("[data-student-delete-confirm]").forEach((el) => {
    el.addEventListener("click", () => {
      state.studentDeleted = true;
      state.modal = null;
      state.privacyOpen = false;
      go("/admin/students");
    });
  });
}

function shell(active, title, path, body, actions = "", copy = "") {
  return `
    <div class="admin-shell">
      ${sidebar(active)}
      <main class="main">
        <header class="page-head">
          <div class="title-row">
            <div>
              <h1 class="page-title">${title}</h1>
              <div class="path">${path}</div>
            </div>
            ${copy ? `<div class="head-copy">${copy}</div>` : ""}
          </div>
          <div class="actions">${actions}</div>
        </header>
        ${body}
      </main>
      ${screenIdDock(path)}
      ${modalMarkup()}
    </div>
  `;
}

function screenIdDock(activePath) {
  return `
    <nav class="screen-id-dock" aria-label="화면 ID 경로">
      <div class="screen-id-list">
        ${screenRoutes.map(([id, path]) => `
          <button class="screen-chip ${activePath === path ? "active" : ""}" data-go="${path}">${id}</button>
        `).join("")}
      </div>
      <div class="dock-logo">MYB<br />Admin</div>
    </nav>
  `;
}

function sidebar(active) {
  const items = [
    ["dashboard", "대시보드", "/admin/dashboard"],
    ["students", "학생관리", "/admin/students"],
    ["cohorts", "기수관리", "/admin/cohorts"],
    ["mentors", "멘토관리", "/admin/mentors"],
    ["assignments", "멘토배정", "/admin/mentor-assignments"],
    ["security", "보안/정책", "/admin/security/access-logs"],
  ];
  return `
    <aside class="sidebar">
      <div class="brand">MYB Admin</div>
      <div class="brand-sub">관리자 콘솔</div>
      <div class="side-line"></div>
      <nav class="nav">
        ${items.map(([key, label, path]) => `<a href="#${path}" class="${active === key ? "active" : ""}">${label}</a>`).join("")}
      </nav>
      <div class="privacy-box">
        <strong>개인정보 보호 모드</strong>
        <span>기본 마스킹 · 조회 로그</span>
      </div>
    </aside>
  `;
}

function loginPage() {
  return `
    <main class="login-screen">
      <div class="login-stack">
        <section class="login-card">
          <div class="login-icon"></div>
          <h1 class="login-title">Admin 로그인</h1>
          <p class="login-copy">Admin 권한자만 접근할 수 있습니다.</p>
          <label class="field-label">아이디</label>
          <input class="input" placeholder="아이디 입력" />
          <label class="field-label">비밀번호</label>
          <input class="input" placeholder="비밀번호 입력" type="password" />
        </section>
        <button class="login-button" data-go="/admin/dashboard">로그인</button>
      </div>
      ${screenIdDock("/admin/login")}
      ${modalMarkup()}
    </main>
  `;
}

function dashboardPage() {
  return `
    <div class="admin-shell">
      ${sidebar("dashboard")}
      <main class="dashboard-main">
        <section class="dashboard-filter">
          <strong>기수드롭다운</strong>
          <select class="select">
            <option>MYB 5월 1기</option>
          </select>
        </section>
        <section class="dashboard-kpis">
          ${summary("120", "전체학생수", "초대 대상 포함", "blue")}
          ${summary("67", "가입완료", "SG-05 기준", "green")}
          ${summary("12", "초대링크만료", "재발송 관리", "red")}
          ${summary("24%", "미션완료율", "M1~M5", "purple")}
          ${summary("18", "포트폴리오생성수", "PF-01/02", "blue")}
        </section>
        <section class="dashboard-grid">
          <div class="card pad chart-card">
            <h2 class="card-title">미션단계별 완료율 차트</h2>
            <div class="mini-copy">MR-05 미션맵 상태 기준</div>
            <div class="bar-chart">
              ${bar("82%", "M1", 205)}
              ${bar("69%", "M2", 173)}
              ${bar("54%", "M3", 135)}
              ${bar("38%", "M4", 95, true)}
              ${bar("24%", "M5", 60, true)}
            </div>
          </div>
          <div class="card pad chart-card">
            <h2 class="card-title">최근 가입완료 학생 리스트</h2>
            <div class="mini-copy">가입 완료 기준 최신순</div>
            ${["김*지|한***중학교 · MYB 5월 1기|2026-05-15", "박*율|늘***중학교 · MYB 5월 1기|2026-05-14", "최*서|문***중학교 · MYB 5월 2기|2026-05-13", "정*찬|도***중학교 · MYB 5월 2기|2026-05-12"].map((row) => {
              const [name, meta, date] = row.split("|");
              return `<div class="recent-row"><div><strong>${name}</strong><span>${meta}</span></div><div><span class="badge green">가입완료</span><span>${date}</span></div></div>`;
            }).join("")}
          </div>
        </section>
      </main>
      ${screenIdDock("/admin/dashboard")}
      ${modalMarkup()}
    </div>
  `;
}

function studentsPage() {
  const added = state.studentAddedData || { name: "김민지", school: "한빛중학교", grade: "2학년", cohort: "1기" };
  const addedStudent = [[maskName(added.name), maskSchool(added.school), added.grade, added.cohort, "-", "가입 전", "링크발송 완료", "26-05-20 00:00:00", "시작 전", "-"]];
  const baseList = state.privacyOpen ? rawStudents : students;
  const activeList = state.studentDeleted ? baseList.slice(1) : baseList;
  const list = state.studentAdded ? addedStudent : activeList;
  const total = state.studentAdded ? "총 1명" : state.studentDeleted ? "총 119명" : "총 120명";
  return shell(
    "students",
    "학생 목록",
    "/admin/students",
    `
      ${studentFilter()}
      ${state.privacyOpen ? `<div class="privacy-original-strip">개인정보 원문 표시 중 · 마스킹으로 전환 클릭 시 기본 마스킹 상태로 복귀 · 조회 이력은 보안/정책에 저장됩니다.</div>` : ""}
      <section class="card table-card section">
        <div class="table-headline">
          <h2 class="card-title">학생 목록</h2>
          <button class="btn green">엑셀 데이터 다운받기</button>
        </div>
        ${studentTable(list)}
        <div class="pagination"><span>${total} ${state.privacyOpen ? `<span class="table-foot-note">원문 표시 중 · 조회 로그가 저장됩니다</span>` : ""}</span><div class="actions"><button class="btn">이전</button><button class="btn">다음</button></div></div>
      </section>
    `,
    `
      <button class="btn" data-go="/admin/students/import">CSV 등록</button>
      <button class="btn" data-go="/admin/students/new">개별 등록</button>
      <button class="btn" data-go="/admin/students/invitations">초대 관리</button>
      <button class="btn ${state.privacyOpen ? "danger-outline" : "dark"}" ${state.privacyOpen ? `onclick="state.privacyOpen=false;render();"` : `data-modal="privacyReason"`}>${state.privacyOpen ? "마스킹으로 전환" : "개인정보 원문보기"}</button>
    `
  );
}

function studentFilter() {
  return `
    <section class="card pad section filter-card">
      <div class="filter-title"><strong>검색 · 필터</strong><span>검색어는 최소 2글자 이상 입력 시 조회 가능하며 초성 검색은 제한됩니다.</span></div>
      ${control("이름·학교·학년·기수", `<input class="input" placeholder="최소 2글자 입력" />`)}
      ${control("가입상태", select(["전체", "가입 완료", "가입 전"]))}
      ${control("초대상태", select(["전체", "링크발송 완료", "초대 전"]))}
      ${control("기수", select(["전체", "MYB 5월 1기", "MYB 5월 2기"]))}
      ${control("학교", select(["전체", "한빛중학교", "세움중학교"]))}
      ${control("학년", select(["전체", "1학년", "2학년", "3학년"]))}
    </section>
  `;
}

function studentTable(list) {
  return `
    <table>
      <thead><tr>
        ${["이름", "학교", "학년", "기수", "아이디", "가입상태", "초대상태", "링크만료일", "미션단계", "가입완료일", "상세"].map((h) => `<th>${h}</th>`).join("")}
      </tr></thead>
      <tbody>
        ${list.map((row, i) => `
          <tr class="${i % 2 ? "striped" : ""}">
            ${row.map((cell, idx) => `<td>${studentCell(cell, idx)}</td>`).join("")}
            <td><button class="btn" style="height:30px;min-width:59px;padding:0 12px;" data-student-detail-case="${i === 1 ? "invited" : "completed"}">상세</button></td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
}

function studentCell(cell, idx) {
  if (idx === 5) return `<span class="badge ${cell === "가입 완료" ? "green" : ""}">${cell}</span>`;
  if (idx === 6) return `<span class="badge ${cell === "링크발송 완료" ? "orange" : ""}">${cell}</span>`;
  if (idx === 8) return `<span class="badge ${cell.includes("M5") ? "green" : cell.includes("M3") ? "orange" : ""}">${cell}</span>`;
  return cell;
}

function csvImportPage() {
  const step = state.csvStep;
  return shell(
    "students",
    "초대 대상자 일괄등록 (CSV)",
    "/admin/students/import",
    `
      ${step === 8 ? `<div class="csv-state-label success">등록/발송 완료 → 학생 목록으로 이동</div>` : ""}
      <section class="csv-import-grid section">
        ${csvSettingsCard(step)}
        ${csvPreviewCard(step)}
      </section>
      ${csvOverlay(step)}
    `,
    `<button class="btn" data-go="/admin/students">목록으로</button>`
  );
}

function csvSettingsCard(step) {
  const hasFile = step >= 3;
  const isValidated = step >= 4;
  const isError = step === 9;
  const isInitial = !hasFile && !isValidated && !isError;
  const isAttached = hasFile && !isValidated && !isError;
  return `
    <section class="csv-card csv-settings ${isInitial ? "initial" : ""} ${isAttached ? "attached-state" : ""}">
      <h2>CSV 업로드 영역</h2>
      <p class="csv-desc">이름, 학교, 학년, 기수, 휴대폰번호 컬럼을 포함합니다.</p>
      ${hasFile ? csvSelectedFile(step, isValidated, isError) : csvDropzone()}
      ${isValidated || isError ? `<div class="csv-parse-summary ${isError ? "error" : "success"}">총 5건 · 정상 ${isError ? "3건 · 오류 2건" : "5건 · 오류 0건"}</div>` : ""}
      ${csvValidity(step)}
      ${isValidated || isError ? csvSchemaGuide() : `<div class="csv-fixed-notice">등록/발송 시 초대 링크가 생성되고 SMS로 발송됩니다.</div>`}
      ${csvPrimaryButton(step, isError)}
      <p class="csv-bottom-copy ${isError ? "error" : ""}">${csvBottomCopy(step, isError)}</p>
    </section>
  `;
}

function csvDropzone() {
  return `
    <div class="csv-dropzone">
      <div class="csv-upload-icon">↑</div>
      <strong>CSV 파일 업로드</strong>
      <span>파일을 끌어오거나 업로드하고 선택하세요</span>
    </div>
    <button class="csv-file-select btn" data-csv-step="2">파일 선택</button>
  `;
}

function csvSelectedFile(step, isValidated, isError) {
  return `
    <div class="csv-file-card ${isValidated || isError ? "validated" : "attached"}">
      <div class="csv-file-icon">CSV</div>
      <div class="csv-file-text" ${step === 3 ? `data-csv-step="4"` : ""}>
        <strong>${isError ? "ADM-SM-02_CSV_업로드_양식.csv" : "ADM-SM-02_CSV_업로드_양식.csv"}</strong>
        <span>${isValidated ? "5개 컬럼 인식 · 5행 검수 완료" : isError ? "검수 완료" : "파일 첨부됨 · 아직 검수 전"}</span>
      </div>
      <button class="btn csv-delete" data-csv-step="1">파일 삭제</button>
      <button class="btn dark csv-change" data-csv-step="2">파일 변경</button>
    </div>
  `;
}

function csvValidity(step) {
  const open = step === 10;
  return `
    <label class="csv-validity">
      <span>링크 유효시간 설정</span>
      <button class="csv-validity-field ${open ? "active" : ""}" data-csv-step="${open ? 4 : 10}" type="button">72시간 <b>${open ? "⌃" : "⌄"}</b></button>
      ${open ? `
        <div class="csv-validity-menu">
          <div>24시간</div>
          <div>48시간</div>
          <div class="selected">72시간 <b>✓</b></div>
        </div>
      ` : ""}
    </label>
  `;
}

function csvSchemaGuide() {
  return `
    <div class="csv-schema-guide">
      <strong>인식된 CSV 컬럼</strong>
      <p>이름 · 학교 · 학년 · 기수 · 휴대폰번호<br />필수값 누락/중복 휴대폰번호는 오류로 표시됩니다.</p>
    </div>
  `;
}

function csvPrimaryButton(step, isError) {
  if (isError) return `<button class="csv-submit disabled" type="button">오류 수정 후 등록/발송 가능</button>`;
  if (step >= 4) return `<button class="csv-submit active" data-csv-step="5" type="button">등록/발송</button>`;
  return `<button class="csv-submit disabled" type="button">파일 선택 후 등록/발송 가능</button>`;
}

function csvBottomCopy(step, isError) {
  if (isError) return "CSV 검수 오류가 있는 경우 등록/발송 버튼은 비활성화됩니다.";
  if (step >= 4) return "등록/발송 시 초대 링크가 생성되고 SMS로 발송됩니다.";
  return "CSV 파일 선택 및 검수 완료 후 등록/발송할 수 있습니다.";
}

function csvPreviewCard(step) {
  if (step >= 4 || step === 9 || step === 10) return csvPreviewTable(step === 9);
  return `
    <section class="csv-card csv-preview">
      <div class="csv-card-head">
        <h2>데이터 미리보기</h2>
        <span>CSV 파일 선택 후 표시됩니다</span>
      </div>
      <div class="csv-empty-preview">
        <div class="csv-empty-icon"><span></span></div>
        <h3>아직 미리보기 데이터가 없습니다</h3>
        <p>CSV 파일을 첨부한 뒤 파일 선택을 클릭하면<br />컬럼 검수와 데이터 미리보기가 표시됩니다.</p>
      </div>
      <div class="csv-rule-card">
        <strong>미리보기 표시 조건</strong>
        <p>파일 선택 확정 후 CSV 파싱이 완료되면 정상/오류 행, 중복/누락 검수 결과가 이 영역에 표시됩니다.</p>
      </div>
    </section>
  `;
}

function csvPreviewTable(isError = false) {
  const rows = [
    ["정상", "김민지", "한빛중학교", "2학년", "MYB 5월 1기", "010-1234-5678", "-"],
    [isError ? "오류" : "정상", "이하준", "세움중학교", "1학년", "MYB 5월 1기", "010-2222-2222", isError ? "중복 휴대폰번호" : "-"],
    [isError ? "오류" : "정상", "박소율", isError ? "-" : "늘봄중학교", "3학년", "MYB 5월 1기", "010-3333-3333", isError ? "학교 누락" : "-"],
    ["정상", "최은서", "문현중학교", "2학년", "MYB 5월 2기", "010-4444-4444", "-"],
    ["정상", "정유찬", "도담중학교", "1학년", "MYB 5월 2기", "010-5555-5555", "-"],
  ];
  return `
    <section class="csv-card csv-preview">
      <div class="csv-card-head">
        <h2>데이터 미리보기</h2>
        <span class="${isError ? "" : "success"}">${isError ? "토큰 발급 전 데이터 검수" : "오류 없음 · 등록/발송 가능"}</span>
      </div>
      <table class="csv-preview-table">
        <thead>
          <tr><th>상태</th><th>이름</th><th>학교</th><th>학년</th><th>기수</th><th>휴대폰번호</th><th>오류</th></tr>
        </thead>
        <tbody>
          ${rows.map((row, i) => `
            <tr class="${i % 2 ? "striped" : ""}">
              <td><span class="csv-status ${row[0] === "오류" ? "error" : "success"}">${row[0]}</span></td>
              ${row.slice(1).map((cell, idx) => `<td class="${idx === 5 && cell !== "-" ? "error-text" : ""}">${cell}</td>`).join("")}
            </tr>
          `).join("")}
        </tbody>
      </table>
      <div class="csv-preview-summary ${isError ? "error" : "success"}">${isError ? "중복 1건 · 누락 1건이 있습니다. 오류 행을 수정한 뒤 등록/발송을 진행합니다." : "CSV 검수가 완료되었습니다. 오류 0건으로 등록/발송을 진행할 수 있습니다."}</div>
    </section>
  `;
}

function csvOverlay(step) {
  if (step === 2) {
    return `
      <div class="csv-file-picker-backdrop">
        <section class="csv-file-picker">
          <div class="csv-picker-top">
            <span></span><span></span><span></span>
            <strong>파일 선택</strong>
          </div>
          <div class="csv-picker-body">
            <aside><b>즐겨찾기</b><span>다운로드</span><span>데스크탑</span><span>문서</span></aside>
            <main>
              <div class="csv-picker-file selected"><b>CSV</b><span>ADM-SM-02_CSV_업로드_양식.csv</span></div>
            </main>
          </div>
          <div class="csv-picker-actions">
            <button class="btn" data-csv-step="1">취소</button>
            <button class="btn dark" data-csv-step="3">Open</button>
          </div>
        </section>
      </div>
    `;
  }
  if (step === 5) return csvConfirmModal();
  if (step === 6) return csvProcessingModal();
  if (step === 7) return csvCompleteModal();
  return "";
}

function csvConfirmModal() {
  return `
    <div class="modal-backdrop csv-modal-backdrop">
      <section class="csv-dialog confirm">
        <div class="csv-dialog-head">
          <div class="csv-dialog-icon warn">!</div>
          <div><h3>초대 대상자를 등록/발송할까요?</h3><p>확인 시 초대 링크가 생성되고 학생에게 SMS로 발송됩니다.</p></div>
        </div>
        ${csvResultRow("대상 수", "총 5명")}
        ${csvResultRow("링크 유효시간", "72시간", true)}
        ${csvResultRow("발송 방식", "SMS 발송")}
        <div class="csv-warning">발송 후 학생 목록에 가입 전 / 링크발송 완료 상태로 반영됩니다.</div>
        <div class="csv-dialog-actions"><button class="btn" data-csv-step="4">취소</button><button class="btn dark" data-csv-process>등록·발송</button></div>
      </section>
    </div>
  `;
}

function csvProcessingModal() {
  return `
    <div class="modal-backdrop csv-modal-backdrop">
      <section class="csv-dialog processing">
        <div class="csv-dialog-head">
          <div class="csv-dialog-icon progress">…</div>
          <div><h3>초대 대상자를 등록하고 있습니다</h3><p>초대 대상자 저장, 링크 생성, SMS 발송을 순차 처리 중입니다.</p></div>
        </div>
        ${csvStepRow("초대 대상자 저장", "완료", "done")}
        ${csvStepRow("초대 링크 생성", "진행 중", "active")}
        ${csvStepRow("SMS 발송 요청", "대기", "")}
        <div class="csv-info">처리 중에는 화면을 닫지 않고 완료 결과를 확인합니다.</div>
      </section>
    </div>
  `;
}

function csvCompleteModal() {
  return `
    <div class="modal-backdrop csv-modal-backdrop">
      <section class="csv-dialog complete">
        <div class="csv-dialog-head">
          <div class="csv-dialog-icon success">✓</div>
          <div><h3>초대 대상자 등록/발송이 완료되었습니다</h3><p>학생 목록에서 가입 전 / 링크발송 완료 상태로 확인할 수 있습니다.</p></div>
        </div>
        ${csvResultRow("등록 완료", "5명")}
        ${csvResultRow("SMS 발송 완료", "5명", true)}
        ${csvResultRow("링크 유효시간", "72시간")}
        ${csvResultRow("가입상태 반영", "가입 전", true)}
        ${csvResultRow("초대상태 반영", "링크발송 완료")}
        <div class="csv-complete-note">신규 등록 학생은 학생 목록에서 기본 마스킹 상태로 표시됩니다.</div>
        <button class="btn dark csv-complete-button" data-go="/admin/students">학생 목록으로 이동</button>
      </section>
    </div>
  `;
}

function csvResultRow(label, value, white = false) {
  return `<div class="csv-result-row ${white ? "white" : ""}"><span>${label}</span><strong>${value}</strong></div>`;
}

function csvStepRow(label, value, tone) {
  return `<div class="csv-result-row white"><span>${label}</span><strong class="${tone}">${value}</strong></div>`;
}

function studentNewPage() {
  const draft = state.studentNewDraft || {};
  return shell(
    "students",
    "학생 개별 등록",
    "/admin/students/new",
    `
      <section class="individual-registration-card section">
        <h2>학생 정보 입력</h2>
        <p>학생 1명을 초대 대상자로 등록합니다. 필수값 입력 후 등록/발송할 수 있습니다.</p>
        <form id="student-new-form" class="individual-form-grid" data-student-new-form>
          ${individualTextField("name", "이름 *", "학생 이름 입력", draft.name)}
          ${individualTextField("phone", "휴대폰번호 *", "010-0000-0000", draft.phone)}
          ${individualSelectField("school", "학교 *", "학교 선택 또는 입력", ["한빛중학교", "세움중학교", "늘봄중학교", "문정중학교", "도담중학교", "가온중학교"], draft.school)}
          ${individualSelectField("grade", "학년 *", "학년 선택", ["1학년", "2학년", "3학년"], draft.grade)}
          ${individualSelectField("cohort", "기수 *", "기수 선택", ["1기", "2기", "3기", "4기"], draft.cohort)}
          ${individualSelectField("validity", "링크 유효시간 *", "", ["24시간", "48시간", "72시간"], draft.validity || "72시간")}
        </form>
        <div class="individual-send-notice">등록/발송 시 초대 링크가 생성되고 입력한 휴대폰번호로 SMS가 발송됩니다.</div>
        <div class="individual-bottom-actions">
          <div>
            <button class="btn" data-go="/admin/students">취소</button>
            <button class="btn disabled" form="student-new-form" type="submit" data-student-new-submit-button disabled>등록/발송</button>
          </div>
        </div>
      </section>
    `,
    `<button class="btn" data-go="/admin/students">목록으로</button>`
  );
}

function individualTextField(name, label, placeholder, value = "") {
  return `
    <label class="individual-field">
      <span>${label}</span>
      <input class="individual-input" name="${name}" placeholder="${placeholder}" value="${escapeAttr(value)}" required />
    </label>
  `;
}

function individualSelectField(name, label, placeholder, options, selected = "") {
  return `
    <label class="individual-field">
      <span>${label}</span>
      <select class="individual-input" name="${name}" required>
        ${placeholder ? `<option value="" disabled ${selected ? "" : "selected"}>${placeholder}</option>` : ""}
        ${options.map((option) => `<option value="${option}" ${option === selected ? "selected" : ""}>${option}</option>`).join("")}
      </select>
    </label>
  `;
}

function currentStudentDetail() {
  if (state.studentDetailCase === "invited") {
    return {
      case: "invited",
      avatar: "이",
      name: state.privacyOpen ? "이하준" : "이*준",
      school: state.privacyOpen ? "세움중학교" : "세***교",
      grade: "1학년",
      cohort: "MYB 5월 1기",
      loginId: "-",
      phone: state.privacyOpen ? "010-1234-5678" : "010-****-5678",
      signupStatus: "가입 전",
      signupBadge: "",
      inviteStatus: "링크발송 완료",
      linkExpires: "26-05-18 00:00:00",
      completedAt: "-",
      terms: "-",
      note: "기본 개인정보는 마스킹되어 표시됩니다. 가입 전 상태로 MY ROAD 데이터는 아직 없습니다.",
      signupCopy: "가입 전 상태에서는 아이디와 약관 동의 정보가 없습니다.",
      readonlyNotice: "가입 완료 후 설정된 아이디와 약관 동의 정보가 표시됩니다.",
      actions: `<div class="student-summary-actions"><div><button class="btn">링크 재발송</button><button class="btn danger-outline">토큰 무효화</button></div><span>링크만료일시 26-05-18 00:00:00</span></div>`,
    };
  }
  return {
    case: "completed",
    avatar: "김",
    name: state.privacyOpen ? "김민지" : "김*지",
    school: state.privacyOpen ? "한빛중학교" : "한***교",
    grade: "2학년",
    cohort: "MYB 5월 1기",
    loginId: state.privacyOpen ? "minji21" : "mi***21",
    phone: state.privacyOpen ? "010-1234-5678" : "010-****-5678",
    signupStatus: "가입 완료",
    signupBadge: "green",
    inviteStatus: "링크발송 완료",
    linkExpires: "26-05-22 00:00:00",
    completedAt: "2026-05-15",
    terms: "동의 완료",
    note: "기본 개인정보는 마스킹되어 표시됩니다. 원문 조회 시 사유 입력 및 조회 로그가 저장됩니다.",
    signupCopy: "가입 완료 학생은 아이디와 약관 동의값을 read-only로 표시",
    readonlyNotice: "가입 완료 후 설정된 아이디와 약관 동의 정보는 수정할 수 없습니다.",
    actions: "",
  };
}

function studentDetailPage() {
  const student = currentStudentDetail();
  return shell(
    "students",
    "학생 상세",
    "/admin/students/:id",
    `
      <section class="card student-summary section">
        <div class="avatar">${student.avatar}</div>
        <div>
          <div class="summary-name">${student.name} <span class="badge ${student.signupBadge}">${student.signupStatus}</span><span class="badge orange">${student.inviteStatus}</span></div>
          <div class="summary-meta">${student.school} · ${student.grade} · ${student.cohort}</div>
          <div class="summary-note">${student.note}</div>
        </div>
        ${student.actions}
      </section>
      <div class="tabs">
        ${["basic|기본정보", "signup|가입정보", "mission|미션현황", "portfolio|포트폴리오"].map((item) => {
          const [key, label] = item.split("|");
          return `<button class="tab ${state.studentTab === key ? "active" : ""}" data-tab="${key}">${label}</button>`;
        }).join("")}
      </div>
      ${studentTabContent()}
    `,
    `<button class="btn" data-go="/admin/students">목록으로</button><button class="btn ${state.privacyOpen ? "danger-outline" : "dark"}" ${state.privacyOpen ? "data-privacy-mask" : `data-modal="privacyReason"`}>${state.privacyOpen ? "마스킹으로 전환" : "개인정보 전체보기"}</button>`
  );
}

function studentTabContent() {
  const student = currentStudentDetail();
  if (state.studentTab === "mission") {
    if (student.case === "invited") return disabledDetailCard("미션현황", "가입 전 상태로 미션 진행 데이터가 없습니다.", "가입 완료 후 MY ROAD 진행 상태가 표시됩니다.");
    return missionStatusTab();
  }
  if (state.studentTab === "portfolio") {
    if (student.case === "invited") return disabledDetailCard("포트폴리오", "가입 전 상태로 포트폴리오 데이터가 없습니다.", "가입 완료 및 미션 진행 후 확인할 수 있습니다.");
    return portfolioTab();
  }
  if (state.studentTab === "signup") {
    if (student.case === "completed") return completedSignupTab(student);
    return `<section class="card pad"><h2 class="card-title">가입/초대 진행 정보 <span class="card-sub">${student.signupCopy}</span></h2><div class="kv-list">${kv("가입상태", student.signupStatus)}${kv("초대상태", student.inviteStatus)}${kv("링크만료일시", student.linkExpires)}${kv("가입완료일", student.completedAt)}${kv("로그인 아이디", student.loginId)}${kv("약관 동의", student.terms)}</div><div class="notice section">${student.readonlyNotice}</div></section>`;
  }
  return `
    <section class="grid cols-2">
      <div class="card pad">
        <h2 class="card-title">기본정보 <span class="card-sub">개인정보 기본 마스킹 상태</span></h2>
        <div class="info-grid">
          ${info("이름", student.name)}
          ${info("학교", student.school)}
          ${info("학년", student.grade)}
          ${info("기수", student.cohort)}
          ${info("아이디", student.loginId)}
          ${info("휴대폰번호", student.phone)}
        </div>
      </div>
      <div class="card pad">
        <h2 class="card-title">가입/초대 진행 정보 <span class="card-sub">${student.signupCopy}</span></h2>
        <div class="kv-list">${kv("가입상태", student.signupStatus)}${kv("초대상태", student.inviteStatus)}${kv("링크만료일시", student.linkExpires)}${kv("가입완료일", student.completedAt)}${kv("로그인 아이디", student.loginId)}${kv("약관 동의", student.terms)}</div>
        <div class="notice section">${student.readonlyNotice}</div>
      </div>
      ${student.case === "invited" ? disabledDetailCard("미션현황 요약", "가입 전 상태로 미션 진행 데이터가 없습니다.", "가입 완료 후 MY ROAD 진행 상태가 표시됩니다.", true) : `<div class="card pad"><h2 class="card-title">미션현황 요약</h2><span class="badge orange section">M3 진행중</span><p class="mini-copy section">상세 진행 이력은 미션현황 탭에서 확인합니다.</p></div>`}
      ${student.case === "invited" ? disabledDetailCard("멘토배정 요약", "가입 전 상태로 멘토 배정 데이터가 없습니다.", "가입 및 미션 진행 후 배정 상태를 확인합니다.", true) : `<div class="card pad"><h2 class="card-title">멘토배정 요약</h2><span class="badge blue section">온라인 멘토 배정 완료</span><span class="badge section">오프라인 멘토 미배정</span><p class="mini-copy section">상세 배정 상태는 멘토배정 탭에서 확인합니다.</p></div>`}
    </section>
  `;
}

function portfolioTab() {
  const items = [
    ["나의 1번째 포트폴리오", "2026-05-15"],
    ["나의 2번째 포트폴리오", "2026-05-15"],
    ["나의 3번째 포트폴리오", "2026-05-14"],
    ["나의 4번째 포트폴리오", "2026-05-14"],
    ["나의 5번째 포트폴리오", "2026-05-13"],
  ];
  const selectedCount = state.portfolioSelectedIndexes.length;
  const selected = selectedCount > 0;
  return `
    <section class="portfolio-tab">
      <h2>포트폴리오</h2>
      <p>작성 완료된 포트폴리오만 목록에 표시됩니다. 항목을 선택한 뒤 PDF 다운로드를 진행합니다.</p>
      <section class="portfolio-list-card">
        <div class="portfolio-card-head">
          <div>
            <h3>포트폴리오 목록</h3>
            <p>목록은 5개까지 노출되며 초과 시 페이지네이션으로 이동합니다.</p>
          </div>
          <div class="portfolio-actions">
            <span class="${selected ? "selected" : ""}">선택 ${selectedCount}개</span>
            <button class="btn ${selected ? "dark" : "disabled"}" data-portfolio-download>PDF 다운로드</button>
          </div>
        </div>
        <div class="portfolio-table">
          <div class="portfolio-table-head"><span>선택</span><span>포트폴리오명</span><span>최종 작성 날짜</span><span>상세</span></div>
          ${items.map(([name, date], index) => portfolioRow(index, name, date)).join("")}
        </div>
        <div class="portfolio-pagination">
          <span>총 12개</span>
          <div class="actions"><button class="btn disabled">이전</button><button class="btn">다음</button></div>
        </div>
      </section>
      ${selected ? `<div class="notice blue portfolio-flow-note">선택된 포트폴리오 ${selectedCount}개를 PDF로 다운로드할 수 있습니다.</div>` : ""}
    </section>
  `;
}

function portfolioRow(index, name, date) {
  const selected = state.portfolioSelectedIndexes.includes(index);
  return `
    <div class="portfolio-row ${selected ? "selected" : ""} ${index % 2 ? "white" : ""}">
      <button type="button" class="portfolio-check ${selected ? "checked" : ""}" data-portfolio-select="${index}" aria-label="${name} 선택">${selected ? "✓" : ""}</button>
      <strong>${name}</strong>
      <span>${date}</span>
      <button class="btn portfolio-detail-button" data-portfolio-preview>상세보기</button>
    </div>
  `;
}

function completedSignupTab(student) {
  return `
    <section class="student-signup-tab">
      <h2>가입정보</h2>
      <p>가입 완료 학생의 계정 정보와 동의 정보를 확인합니다.</p>
      <section class="card pad account-card">
        <h3>계정 정보</h3>
        <p>패스워드는 원문을 노출하지 않고 마스킹 값으로 표시합니다.</p>
        <div class="account-field-grid">
          ${info("로그인 아이디", student.loginId)}
          ${info("패스워드", "••••••••")}
          ${info("가입 완료일", student.completedAt)}
        </div>
      </section>
      <section class="card pad consent-card">
        <h3>동의 정보</h3>
        <p>학생이 가입 과정에서 동의한 정보입니다.</p>
        <div class="consent-row"><span>약관 동의</span><strong>동의 완료</strong></div>
      </section>
      <section class="danger-zone-card">
        <div>
          <h3>사용자 삭제</h3>
          <p>학생 계정을 삭제합니다. 삭제 전 별도 확인 모달과 권한 확인이 필요합니다.</p>
        </div>
        <button class="btn danger-outline" data-modal="studentDelete">사용자 삭제</button>
      </section>
    </section>
  `;
}

function missionStatusTab() {
  const rows = [
    ["M1", "진로탐색 테스트", "완료", "unlocked", "AI 쌍대비교 테스트 / 진로 카드 완성"],
    ["M2", "멘토 탐색하기", "완료", "unlocked", "온라인 멘토 탐색 및 멘토링 신청 완료"],
    ["M3", "진로 설계하기", "진행 중", "unlocked", "멘토링 후기 / 미래 이력서 / 도전 활동 설정"],
    ["M4", "진로 미션 달성하기", "잠김", "locked", "도전 활동 실행 후 후기 작성 및 사진 업로드"],
    ["M5", "시크릿 미션", "잠김", "locked", "Mission 01~04 완료 후 공개되는 특별 미션"],
  ];
  return `
    <section class="mission-status-tab">
      <div class="mission-tab-head">
        <div>
          <h2>미션현황</h2>
          <p>관리자가 미션 단계별 진행 상태를 확인하고, 잠긴 미션을 해제하여 학생이 진행할 수 있게 설정합니다.</p>
        </div>
        <div class="mission-tab-actions">
          <button class="btn">MY ROAD 새로고침</button>
          <button class="btn dark" data-modal="missionSave">변경사항 저장</button>
        </div>
      </div>
      <section class="mission-current-strip">
        <strong>현재 상태</strong>
        <span class="badge orange">M3 진행중</span>
        <p>M1·M2 완료 / M3 진행 중 / M4·M5 잠김 상태입니다. 잠김 토글을 해제하면 학생 화면에서 해당 미션을 진행할 수 있습니다.</p>
      </section>
      <section class="card pad mission-control-card">
        <div class="mission-control-title">
          <h3>미션 단계별 관리</h3>
          <p>진행 상태 칩과 잠김/해제 토글을 함께 확인합니다.</p>
        </div>
        <div class="mission-table">
          <div class="mission-table-head"><span>미션</span><span>진행 상태</span><span>잠김/해제</span><span>설명</span></div>
          ${rows.map(([code, title, status, lock, desc], index) => missionRow(code, title, status, lock, desc, index)).join("")}
        </div>
      </section>
      <div class="notice blue mission-admin-note">잠김 상태를 해제하면 학생의 MY ROAD 미션맵에서 해당 미션이 진행 가능 상태로 표시됩니다. 변경 후 저장이 필요합니다.</div>
    </section>
  `;
}

function missionRow(code, title, status, lock, desc, index) {
  const statusClass = status === "완료" ? "green" : status === "진행 중" ? "orange" : "";
  const unlocked = state.missionLocks[code] ?? lock === "unlocked";
  return `
    <div class="mission-status-row ${index % 2 ? "white" : ""}">
      <div class="mission-name"><strong class="${statusClass}">${code}</strong><span>${title}</span></div>
      <span class="badge ${statusClass}">${status}</span>
      <div class="mission-lock"><button type="button" class="switch ${unlocked ? "on" : ""}" data-mission-toggle="${code}" aria-label="${code} ${unlocked ? "잠김으로 전환" : "해제로 전환"}"><i></i></button><b class="${unlocked ? "on" : ""}">${unlocked ? "해제" : "잠김"}</b></div>
      <p>${desc}</p>
    </div>
  `;
}

function disabledDetailCard(title, line1, line2, compact = false) {
  return `
    <div class="card pad disabled-detail-card ${compact ? "compact" : ""}">
      <h2 class="card-title">${title}</h2>
      <span class="badge section">데이터 없음</span>
      <p class="mini-copy section">${line1}<br />${line2}</p>
    </div>
  `;
}

function invitationsPage() {
  const selectedCount = state.inviteSelectedIndexes.length;
  const rows = invitationDisplayRows();
  const hasRows = rows.length > 0;
  return shell(
    "students",
    "가입 링크 발송 · 재발송 관리",
    "/admin/students/invitations",
    `
      <section class="invite-kpis">
        ${invitationKpi("2", "초대전", "orange")}
        ${invitationKpi("4", "링크발송", "green")}
        ${invitationKpi("2", "가입완료", "purple")}
        ${invitationKpi("2", "만료", "red")}
      </section>
      ${invitationToast()}
      <section class="card invite-filter-card section">
        <div class="invite-section-head">
          <h2 class="card-title">검색 / 필터</h2>
          <p>초대 링크 상태와 가입 상태를 기준으로 대상자를 조회합니다.</p>
        </div>
        <div class="invite-filter-grid">
          ${invitationDropdown("cohort", "기수", ["MYB 5월 1기", "MYB 5월 2기", "MYB 6월 1기", "MYB 6월 2기", "MYB 7월 1기"])}
          ${invitationDropdown("school", "학교", ["한빛중학교", "세종중학교", "도담중학교", "문정중학교", "늘봄중학교"])}
          ${invitationDropdown("token", "토큰상태", ["초대전", "링크발송", "가입완료", "만료"])}
          ${invitationDropdown("signup", "가입상태", ["가입 전", "가입 완료"])}
          ${invitationSearchField()}
          <button class="btn dark" data-cohort-filter-submit>조회</button>
          <button class="btn" data-invite-filter-reset>초기화</button>
        </div>
      </section>
      <section class="card invite-table-card section">
        <div class="invite-table-head">
          <div class="invite-section-head invite-table-title-block">
            <h2 class="card-title">초대 링크 테이블</h2>
            <p>재발송 시 새 토큰 발급 또는 기존 유효 토큰 재전송으로 처리됩니다.</p>
          </div>
          <div class="invite-table-actions">
            <span class="${selectedCount ? "selected" : ""}">선택 ${selectedCount}명</span>
            <button class="btn ${selectedCount ? "dark" : "disabled"}" data-invite-modal="inviteResendBulk" data-invite-bulk="true">선택 재발송</button>
            <button class="btn ${selectedCount ? "dark" : "disabled"}" data-invite-modal="inviteInvalidateBulk" data-invite-bulk="true">선택 무효화</button>
          </div>
        </div>
        ${hasRows ? invitationTable(rows) : invitationEmptyState()}
      </section>
    `,
    `<button class="btn invite-list-button" data-go="/admin/students">목록으로</button>`
  );
}

function invitationKpi(value, label, color) {
  return `
    <article class="card invite-kpi-card">
      <div class="dot-icon ${color}">•</div>
      <strong>${value}</strong>
      <span>${label}</span>
    </article>
  `;
}

function invitationToast() {
  if (!state.inviteToast) return "";
  const isResend = state.inviteToast.kind === "resend";
  const scopeText = state.inviteToast.scope === "bulk" ? `선택 ${state.inviteToast.count}명` : "개별 대상";
  const message = isResend && state.inviteToast.scope === "one"
    ? `${state.inviteToast.studentName} 학생의 가입 링크가 재발송되었습니다.`
    : isResend
    ? `${scopeText} 가입 링크 재발송이 완료되었습니다.`
    : state.inviteToast.scope === "one"
    ? `${state.inviteToast.studentName} 학생의 가입 링크가 무효화되었습니다.`
    : `${scopeText} 가입 링크가 무효화되었습니다.`;
  return `<div class="invite-result-toast ${isResend ? "success" : "warning"}">${message}</div>`;
}

function invitationDropdown(key, label, options) {
  const open = state.inviteFilterOpen === key;
  const value = state.inviteFilters[key] || label;
  const defaultSelections = {
    cohort: "MYB 5월 1기",
    school: "한빛중학교",
    token: "링크발송",
    signup: "가입 전",
  };
  const selectedValue = state.inviteFilters[key] || defaultSelections[key];
  return `
    <div class="invite-filter-dropdown ${open ? "open" : ""}">
      <button type="button" class="invite-filter-box" data-invite-filter-toggle="${key}">
        <span>${value}</span>
        <b>${open ? "⌃" : "⌄"}</b>
      </button>
      ${open ? `
        <div class="invite-filter-menu ${key}">
          ${options.map((option, index) => `
            <button type="button" class="${option === selectedValue ? "selected" : ""}" data-invite-filter-key="${key}" data-invite-filter-option="${escapeAttr(option)}">${option}</button>
          `).join("")}
          ${options.length > 4 ? `<i class="invite-filter-scroll"><em></em></i>` : ""}
        </div>
      ` : ""}
    </div>
  `;
}

function invitationSearchField() {
  return `<input class="invite-search-input" data-invite-search value="${escapeAttr(state.inviteFilters.search)}" placeholder="학생명 검색" />`;
}

function invitationTable(rows) {
  return `
    <div class="invite-table-wrap">
      <div class="invite-table-header">
        ${["선택", "학생", "휴대폰", "토큰상태", "만료일시", "발송횟수", "마지막발송일", "가입상태", "가입완료일", "관리"].map((header) => `<span>${header}</span>`).join("")}
      </div>
      ${rows.map((row, index) => invitationRow(row, index)).join("")}
    </div>
    <div class="invite-table-foot">
      <strong>총 12명</strong>
      <div>
        <button class="btn disabled">이전</button>
        <button class="btn">다음</button>
      </div>
    </div>
  `;
}

function invitationRow(row, index) {
  const selected = state.inviteSelectedIndexes.includes(index);
  const [name, phone, tokenStatus, expiresAt, sendCount, lastSentAt, signupStatus, completedAt, resendState, invalidateState] = row;
  return `
    <div class="invite-row ${index % 2 === 0 ? "alt" : ""} ${selected ? "selected" : ""}">
      <button type="button" class="invite-check ${selected ? "checked" : ""}" data-invite-select="${index}" aria-label="${name} 선택">${selected ? "✓" : ""}</button>
      <strong>${name}</strong>
      <span>${phone}</span>
      ${invitationStatusBadge(tokenStatus, "token")}
      <span>${expiresAt}</span>
      <span>${sendCount}</span>
      <span>${lastSentAt}</span>
      ${invitationStatusBadge(signupStatus, "signup")}
      <span>${completedAt}</span>
      <div class="invite-row-actions">
        <button class="btn ${resendState === "disabled" ? "disabled" : ""}" ${resendState === "disabled" ? "" : `data-invite-modal="inviteResendOne" data-invite-row="${index}" data-invite-name="${escapeAttr(name)}" data-invite-status="${escapeAttr(tokenStatus)}" data-invite-expiry="${escapeAttr(expiresAt)}"`}>재발송</button>
        <button class="btn ${invalidateState === "danger" ? "danger-outline" : "disabled"}" ${invalidateState === "danger" ? `data-invite-modal="inviteInvalidateOne" data-invite-row="${index}" data-invite-name="${escapeAttr(name)}" data-invite-status="${escapeAttr(tokenStatus)}" data-invite-expiry="${escapeAttr(expiresAt)}"` : ""}>무효화</button>
      </div>
    </div>
  `;
}

function invitationStatusBadge(status, type) {
  const className =
    status === "링크발송" ? "green" :
    status === "가입완료" || status === "가입 완료" ? "purple" :
    status === "만료" ? "red" :
    status === "초대전" || status === "가입 전" ? "orange" :
    type === "signup" ? "orange" : "";
  return `<span class="invite-status ${className}">${status}</span>`;
}

function invitationEmptyState() {
  return `
    <div class="invite-table-header">
      ${["선택", "학생", "휴대폰", "토큰상태", "만료일시", "발송횟수", "마지막발송일", "가입상태", "가입완료일", "관리"].map((header) => `<span>${header}</span>`).join("")}
    </div>
    <div class="invite-empty">
      <div>–</div>
      <strong>가입 링크 관리 대상자가 없습니다</strong>
      <p>학생을 CSV 등록 또는 개별 등록하면 가입 링크 발송/재발송 대상자가 이 목록에 표시됩니다.</p>
    </div>
    <div class="invite-table-foot">
      <strong>총 0명</strong>
      <div>
        <button class="btn disabled">이전</button>
        <button class="btn disabled">다음</button>
      </div>
    </div>
  `;
}

function isCohortCreateReady() {
  const draft = state.cohortCreateDraft;
  return ["name", "planned", "start", "end", "status", "school"].every((key) => String(draft[key] || "").trim());
}

function updateCohortCreateSubmitState() {
  const submit = document.querySelector("[data-cohort-create-submit]");
  if (!submit) return;
  const ready = isCohortCreateReady();
  submit.disabled = !ready;
  submit.classList.toggle("disabled", !ready);
  submit.classList.toggle("dark", ready);
}

function cohortsPage() {
  const cohortRows = state.cohortCreated
    ? [state.cohortCreated, ...cohorts.filter((cohort) => cohort[0] !== state.cohortCreated[0])]
    : cohorts;
  const visibleCohorts = cohortRows.filter((cohort) => {
    const keyword = state.cohortFilters.search.trim();
    const status = state.cohortFilters.status;
    const matchesKeyword = !keyword || cohort[0].includes(keyword);
    const matchesStatus = status === "상태 전체" || cohort[3] === status;
    return matchesKeyword && matchesStatus;
  });
  return shell(
    "cohorts",
    "기수 목록",
    "/admin/cohorts",
    `
      <section class="cohort-kpis section">
        ${summary("6", "전체 기수", "등록된 전체 기수", "blue")}
        ${summary("1", "준비중", "오픈 전 설정 필요", "orange")}
        ${summary("2", "운영중", "현재 학생이 참여 중", "green")}
        ${summary("3", "종료", "운영 종료된 기수", "purple")}
      </section>
      <section class="card cohort-filter-card section">
        <div class="cohort-filter-title">
          <h2 class="card-title">검색 / 필터</h2>
          <p>기수명과 운영 상태 조건으로 기수 목록을 조회합니다.</p>
        </div>
        <div class="cohort-filter-controls">
          <input class="cohort-search-input" data-cohort-search value="${escapeHTML(state.cohortFilters.search)}" placeholder="기수명 검색" />
          ${cohortStatusDropdown()}
          <button class="btn dark">조회</button>
          <button class="btn" data-cohort-filter-reset>초기화</button>
        </div>
      </section>
      <section class="card cohort-table-card section">
        <h2 class="card-title">기수 테이블</h2>
        <div class="cohort-table">
          <div class="cohort-table-header">
            ${["기수명", "기간", "상태", "전체 학생수", "가입완료수", "관리"].map((h) => `<span>${h}</span>`).join("")}
          </div>
          ${visibleCohorts.slice(0, 5).map((c, i) => cohortRow(c, i)).join("")}
        </div>
        <div class="cohort-pagination">
          <span>페이지 1 / ${visibleCohorts.length > 5 ? 2 : 1} · 총 ${visibleCohorts.length}개</span>
          <div>
            <button class="btn disabled">이전</button>
            <button class="btn">다음</button>
          </div>
        </div>
      </section>
    `,
    `<button class="btn dark" data-go="/admin/cohorts/new">기수 생성</button>`,
    "전체 기수 목록과 운영 상태를 관리하고, 기수별 학생/가입완료 현황을 확인합니다."
  );
}

function cohortStatusDropdown() {
  const options = ["운영중", "준비중", "종료"];
  return `
    <div class="cohort-filter-dropdown ${state.cohortFilterOpen ? "open" : ""}">
      <button class="cohort-filter-box" data-cohort-filter-toggle>
        <span>${state.cohortFilters.status}</span>
        <b>${state.cohortFilterOpen ? "⌃" : "⌄"}</b>
      </button>
      ${state.cohortFilterOpen ? `
        <div class="cohort-filter-menu">
          ${options.map((option) => `
            <button class="${state.cohortFilters.status === option || (state.cohortFilters.status === "상태 전체" && option === "준비중") ? "selected" : ""}" data-cohort-filter-option="${option}">${option}</button>
          `).join("")}
        </div>
      ` : ""}
    </div>
  `;
}

function cohortRow(cohort, index) {
  const statusClass = cohort[3] === "운영중" ? "green" : cohort[3] === "준비중" ? "orange" : "purple";
  return `
    <div class="cohort-row ${index % 2 ? "" : "soft"}">
      <div class="cohort-name"><strong>${cohort[0]}</strong><span>${cohort[1]}</span></div>
      <span>${cohort[2]}</span>
      <span><b class="badge ${statusClass}">${cohort[3]}</b></span>
      <span>${cohort[4]}</span>
      <span>${cohort[5]}</span>
      <span><button class="btn" data-go="/admin/cohorts/:id">관리</button></span>
    </div>
  `;
}

function cohortCreatePage() {
  const draft = state.cohortCreateDraft;
  return shell(
    "cohorts",
    "기수 생성",
    "/admin/cohorts/new",
    `
      <section class="card cohort-create-card section">
        <h2>기수 기본 정보</h2>
        <p class="cohort-create-helper">기수명, 운영 기간, 대상학교, 예정학생수를 입력해 새 기수를 생성합니다.</p>
        <form class="cohort-create-form" data-cohort-create-form>
          ${cohortCreateTextField("name", "기수명 *", "예: MYB 6월 1기", "기수 목록, 학생 등록, 초대 필터에 동일하게 노출됩니다.", draft.name)}
          ${cohortCreateTextField("planned", "예정학생수 *", "예: 120", "초기 운영 계획 수치이며 이후 실제 학생수와 별도 관리됩니다.", draft.planned)}
          ${cohortCreateDateField("start", "시작일 *", draft.start)}
          ${cohortCreateDateField("end", "종료일 *", draft.end)}
          ${cohortCreateStatusSelect()}
          <label class="cohort-create-field cohort-school-field">
            <span>대상학교 *</span>
            <input data-cohort-create-field="school" value="${escapeAttr(draft.school)}" placeholder="예: 한빛중학교" />
          </label>
          <div class="cohort-create-note">대상학교는 단일 학교 기준으로 저장되며, 저장 후 학생 등록/CSV 등록/초대 관리 화면의 기수 기준값과 함께 사용됩니다.</div>
          <div class="cohort-create-divider"></div>
          <div class="cohort-create-actions">
            <button class="btn" type="button" data-go="/admin/cohorts">취소</button>
            <button class="btn disabled" type="submit" data-cohort-create-submit>저장</button>
          </div>
        </form>
      </section>
    `,
    `<button class="btn" data-go="/admin/cohorts">목록으로</button>`,
    "새 기수를 등록하고 학생 등록/초대 대상자에 연결될 기수 기준값을 생성합니다."
  );
}

function cohortCreateTextField(key, label, placeholder, helper, value) {
  return `
    <label class="cohort-create-field">
      <span>${label}</span>
      <input data-cohort-create-field="${key}" value="${escapeAttr(value)}" placeholder="${placeholder}" />
      <em>${helper}</em>
    </label>
  `;
}

function cohortCreateDateField(key, label, value) {
  return `
    <label class="cohort-create-field cohort-date-field">
      <span>${label}</span>
      <div class="cohort-date-input">
        <input data-cohort-create-field="${key}" value="${escapeAttr(value)}" placeholder="YY-MM-DD" maxlength="8" />
        <button type="button" data-cohort-date-toggle="${key}">▦</button>
      </div>
      ${state.cohortCreateDateOpen === key ? cohortDatepicker(key) : ""}
    </label>
  `;
}

function cohortDatepicker(key) {
  const selected = state.cohortCreateDraft[key];
  const days = Array.from({ length: 30 }, (_, index) => String(index + 1).padStart(2, "0"));
  return `
    <div class="cohort-datepicker">
      <div class="cohort-datepicker-head">
        <button type="button">‹</button>
        <strong>2026.06</strong>
        <button type="button">›</button>
      </div>
      <div class="cohort-datepicker-week">
        ${["일", "월", "화", "수", "목", "금", "토"].map((day) => `<span>${day}</span>`).join("")}
      </div>
      <div class="cohort-datepicker-grid">
        <i></i><i></i>
        ${days.map((day) => {
          const date = `26-06-${day}`;
          return `<button type="button" class="${selected === date ? "selected" : ""}" data-cohort-date-key="${key}" data-cohort-date-option="${date}">${Number(day)}</button>`;
        }).join("")}
      </div>
    </div>
  `;
}

function cohortCreateStatusSelect() {
  const options = ["준비중", "운영중", "종료"];
  return `
    <div class="cohort-create-field cohort-status-field">
      <span>상태 *</span>
      <button class="cohort-create-select ${state.cohortCreateStatusOpen ? "open" : ""}" type="button" data-cohort-create-status-toggle>
        <strong>${state.cohortCreateDraft.status}</strong>
        <b>${state.cohortCreateStatusOpen ? "⌃" : "⌄"}</b>
      </button>
      ${state.cohortCreateStatusOpen ? `
        <div class="cohort-create-menu">
          ${options.map((option) => `<button type="button" class="${state.cohortCreateDraft.status === option ? "selected" : ""}" data-cohort-create-status-option="${option}">${option}</button>`).join("")}
        </div>
      ` : ""}
      <em>신규 기수는 기본적으로 준비중 상태로 생성됩니다.</em>
    </div>
  `;
}

function getCohortDetailData() {
  const source = state.cohortCreated || ["MYB 6월 1기", "한빛중학교", "26-06-01 ~ 26-06-30", "준비중", "120명", "-"];
  return {
    name: source[0] || "MYB 6월 1기",
    school: source[1] || "한빛중학교",
    period: source[2] || "26-06-01 ~ 26-06-30",
    status: source[3] || "준비중",
    planned: source[4] || "120명",
    createdAt: "26-05-27",
  };
}

function cohortDetailPage() {
  const detail = getCohortDetailData();
  const statusClass = detail.status === "운영중" ? "green" : detail.status === "준비중" ? "orange" : "purple";
  return shell(
    "cohorts",
    "기수 상세",
    "/admin/cohorts/:id",
    `
      <section class="card cohort-detail-card section">
        <div class="cohort-detail-head">
          <div>
            <div class="cohort-detail-title-line">
              <h2>${detail.school} ${detail.name}</h2>
              <span class="badge ${statusClass}">${detail.status}</span>
            </div>
            <p>기수 생성 시 입력한 기본 정보를 확인합니다.</p>
          </div>
          <button class="btn dark" data-cohort-edit>정보 수정</button>
        </div>
        <div class="cohort-detail-info-grid">
          ${cohortDetailInfo("대상학교", detail.school)}
          ${cohortDetailInfo("기수명", detail.name)}
          ${cohortDetailInfo("운영기간", detail.period)}
          ${cohortDetailInfo("예정학생수", detail.planned)}
          ${cohortDetailInfo("생성일", detail.createdAt)}
        </div>
      </section>
      <section class="cohort-detail-summary-grid section">
        ${cohortDetailSummary("12명", "전체 학생", "이 기수에 등록된 학생", "blue")}
        ${cohortDetailSummary("4명", "가입 전", "링크 발송 후 미가입 학생", "orange")}
        ${cohortDetailSummary("8명", "가입완료", "계정 생성 완료 학생", "green")}
      </section>
      <section class="card cohort-detail-student-card section">
        <h2>소속 학생 목록</h2>
        <p>이 기수에 등록된 학생을 페이지 단위로 확인합니다.</p>
        <div class="cohort-detail-student-table">
          <div class="cohort-detail-student-header">
            ${["학생명", "연락처", "가입상태", "초대상태", "가입완료일", "관리"].map((header) => `<span>${header}</span>`).join("")}
          </div>
          ${cohortDetailStudents().map((student, index) => cohortDetailStudentRow(student, index)).join("")}
        </div>
        <div class="cohort-detail-pagination">
          <span>페이지 1 / 3 · 총 12명</span>
          <div>
            <button class="btn disabled">이전</button>
            <button class="btn">다음</button>
          </div>
        </div>
      </section>
    `,
    `<button class="btn" data-go="/admin/cohorts">목록으로</button>`,
    "기수 기본정보와 학생 가입 현황을 확인하고, 소속 학생 목록으로 이동합니다."
  );
}

function cohortDetailInfo(label, value) {
  return `
    <div class="cohort-detail-info">
      <span>${label}</span>
      <strong>${value}</strong>
    </div>
  `;
}

function cohortDetailSummary(value, label, helper, tone) {
  return `
    <div class="card cohort-detail-summary-card">
      <div class="summary-dot ${tone}"></div>
      <strong>${value}</strong>
      <span>${label}</span>
      <p>${helper}</p>
    </div>
  `;
}

function cohortDetailStudents() {
  return [
    ["김로운", "010-****-1284", "가입완료", "링크발송 완료", "26-05-28 09:24"],
    ["이서윤", "010-****-4472", "가입완료", "링크발송 완료", "26-05-28 10:12"],
    ["박지호", "010-****-9031", "가입 전", "초대 전", "-"],
    ["최민아", "010-****-5620", "가입완료", "링크발송 완료", "26-05-29 11:05"],
    ["정하준", "010-****-7749", "가입 전", "링크발송 완료", "-"],
  ];
}

function cohortDetailStudentRow(student, index) {
  const signupClass = student[2] === "가입완료" ? "green" : "orange";
  const inviteClass = student[3] === "링크발송 완료" ? "blue" : "orange";
  return `
    <div class="cohort-detail-student-row ${index % 2 === 0 ? "soft" : ""}">
      <strong>${student[0]}</strong>
      <span>${student[1]}</span>
      <span><b class="cohort-detail-badge ${signupClass}">${student[2]}</b></span>
      <span><b class="cohort-detail-badge ${inviteClass}">${student[3]}</b></span>
      <span>${student[4]}</span>
      <span><button class="btn" data-go="/admin/students/:id">학생 상세</button></span>
    </div>
  `;
}

function mentorsPage() {
  const rows = mentorVisibleRows();
  return shell(
    "mentors",
    "멘토 목록",
    "/admin/mentors",
    `
      <section class="mentor-summary-grid section">
        ${mentorSummary("24명", "전체 멘토", "등록된 전체 멘토", "blue")}
        ${mentorSummary("18명", "활성 멘토", "MT-01 노출 대상", "green")}
        ${mentorSummary("6명", "비활성 멘토", "사용자 화면 미노출", "orange")}
      </section>
      <section class="card mentor-filter-card section">
        <input class="mentor-search-input" data-mentor-search value="${escapeHTML(state.mentorFilters.search)}" placeholder="멘토명, 직종, 소속 검색" />
        ${mentorDropdown("status", "활성 상태 전체", ["활성", "비활성"])}
        ${mentorDropdown("type", "멘토 유형 전체", ["온라인 멘토", "오프라인 멘토", "온라인 멘토 + 오프라인 멘토"])}
        <button class="btn dark" data-mentor-filter-submit>조회</button>
        <button class="btn" data-mentor-filter-reset>초기화</button>
      </section>
      <section class="card mentor-table-card section">
        <h2>멘토 테이블</h2>
        <div class="mentor-table">
          <div class="mentor-table-header">
            ${["이름", "직종", "소속", "멘토 유형", "열람 수", "활성화", "콘텐츠", "관리"].map((header) => `<span>${header}</span>`).join("")}
          </div>
          ${rows.length ? rows.map((mentor, index) => mentorRow(mentor, index)).join("") : mentorEmptyState()}
        </div>
        <div class="mentor-pagination">
          <span>${rows.length ? "페이지 1 / 5 · 총 24명" : "페이지 0 / 0 · 총 0명"}</span>
          <div>
            <button class="btn disabled">이전</button>
            <button class="btn ${rows.length ? "" : "disabled"}">다음</button>
          </div>
        </div>
      </section>
    `,
    `<button class="btn dark" data-go="/admin/mentors/new">신규 등록</button>`,
    "등록된 멘토 전체를 조회하고 멘토 활성화 상태를 관리합니다."
  );
}

function mentorVisibleRows() {
  const { search, status, type } = state.mentorFilters;
  return mentors.filter((mentor) => {
    const matchesSearch = !search.trim() || mentor.slice(0, 3).some((value) => value.includes(search.trim()));
    const matchesStatus = status === "활성 상태 전체" || (status === "활성" ? mentor[5] : !mentor[5]);
    const matchesType = type === "멘토 유형 전체" || type === mentor[3];
    return matchesSearch && matchesStatus && matchesType;
  });
}

function mentorSummary(value, label, desc, tone) {
  return `
    <div class="card mentor-summary-card">
      <div class="mentor-summary-icon ${tone}"></div>
      <strong>${value}</strong>
      <span>${label}</span>
      <p>${desc}</p>
    </div>
  `;
}

function mentorDropdown(key, label, options) {
  const open = state.mentorFilterOpen === key;
  const selected = state.mentorFilters[key] || label;
  return `
    <div class="mentor-filter-dropdown ${open ? "open" : ""} ${key}">
      <button class="mentor-filter-box" data-mentor-filter-toggle="${key}">
        <span>${selected}</span>
        <b>${open ? "⌃" : "⌄"}</b>
      </button>
      ${open ? `
        <div class="mentor-filter-menu">
          ${options.map((option, index) => `
            <button class="${(selected === label && index === 0) || selected === option ? "selected" : ""}" data-mentor-filter-key="${key}" data-mentor-filter-option="${option}">${option}</button>
          `).join("")}
        </div>
      ` : ""}
    </div>
  `;
}

function mentorRow(mentor, index) {
  const typeClass = mentor[3].includes("+") ? "both" : mentor[3] === "온라인 멘토" ? "online" : "offline";
  return `
    <div class="mentor-row ${index % 2 === 0 ? "soft" : ""}">
      <strong>${mentor[0]}</strong>
      <span>${mentor[1]}</span>
      <span>${mentor[2]}</span>
      <span><b class="mentor-type-badge ${typeClass}">${mentor[3]}</b></span>
      <span>${mentor[4]}</span>
      <span><button class="mentor-toggle ${mentor[5] ? "on" : ""}" data-mentor-toggle="${mentor[0]}" aria-label="${mentor[0]} 활성화 토글"></button></span>
      <span><button class="btn" data-go="/admin/mentors/:id/content">콘텐츠 편집</button></span>
      <span><button class="btn" data-go="/admin/mentors/:id">상세</button></span>
    </div>
  `;
}

function mentorEmptyState() {
  return `
    <div class="mentor-empty">
      <div class="mentor-empty-icon">–</div>
      <strong>등록된 멘토가 없습니다</strong>
      <p>신규 등록 버튼을 눌러 멘토 정보를 등록할 수 있습니다.</p>
    </div>
  `;
}

function mentorNewPage() {
  const ready = mentorNewReady();
  return shell(
    "mentors",
    "멘토 신규 등록",
    "/admin/mentors/new",
    mentorNewForm(),
    `<button class="btn" data-go="/admin/mentors">목록으로</button>${ready ? `<button class="btn dark" data-mentor-new-save>저장</button>` : ""}`,
    "멘토 기본정보와 노출 설정을 등록합니다."
  );
}

function mentorNewReady() {
  const draft = state.mentorNewDraft;
  return Boolean(
    draft.name.trim() &&
    draft.job.trim() &&
    draft.org.trim() &&
    draft.region.trim() &&
    draft.type &&
    draft.intro.trim() &&
    draft.keywords.length &&
    draft.careerPath &&
    draft.category
  );
}

function updateMentorNewReadyControls() {
  const ready = mentorNewReady();
  document.querySelectorAll("[data-mentor-new-save]").forEach((button) => {
    button.classList.toggle("dark", ready);
    button.classList.toggle("disabled", !ready);
  });
}

function mentorNewForm() {
  const draft = state.mentorNewDraft;
  const ready = mentorNewReady();
  return `
    <div class="mentor-new-layout section">
      <section class="card mentor-new-card">
        <h2>멘토 기본정보</h2>
        <p>학생 웹툴에 노출될 멘토 정보를 입력합니다.</p>
        <div class="mentor-new-grid">
          ${mentorNewInput("이름", "name", "김하린")}
          ${mentorNewInput("직종", "job", "브랜드 콘텐츠 디렉터")}
          ${mentorNewInput("소속", "org", "아모레퍼시픽")}
          ${mentorNewInput("지역", "region", "서울")}
        </div>
        <div class="mentor-new-field wide">
          <label>멘토 유형</label>
          <div class="mentor-new-choice-row">
            ${["온라인 멘토", "오프라인 멘토", "온라인 멘토 + 오프라인 멘토"].map((item) => `
              <button class="mentor-new-choice ${draft.type === item ? "selected" : ""}" data-mentor-new-type="${item}">${item}</button>
            `).join("")}
          </div>
        </div>
        <div class="mentor-new-field wide">
          <label>한줄소개</label>
          <textarea class="mentor-new-textarea" data-mentor-new-field="intro" placeholder="브랜드의 이야기를 콘텐츠로 연결하는 일을 하고 있어요.">${escapeHTML(draft.intro)}</textarea>
        </div>
        <div class="mentor-new-field wide">
          <label>키워드</label>
          <div class="mentor-new-keyword-box">
            ${draft.keywords.map((keyword) => `<button data-mentor-new-keyword-remove="${escapeAttr(keyword)}">${escapeHTML(keyword)} <span>×</span></button>`).join("")}
            ${draft.keywords.length < 3 ? `<input data-mentor-new-keyword value="${escapeAttr(draft.keywordInput)}" placeholder="키워드 입력 후 Enter" maxlength="10" />` : ""}
          </div>
          <div class="mentor-new-helper">
            <span>Enter 입력으로 칩 생성 · 최대 3개 · 각 10자까지</span>
            <b>${draft.keywords.length} / 3</b>
          </div>
        </div>
        <div class="mentor-new-field wide">
          <label>진로경로</label>
          ${mentorNewCareerDropdown()}
        </div>
        <div class="mentor-new-field wide">
          <label>활동카테고리</label>
          <div class="mentor-new-category-row">
            ${["만들다", "연결하다", "돌보다", "알리다", "탐구하다", "운영하다"].map((item) => `
              <button class="${draft.category === item ? "selected" : ""}" data-mentor-new-category="${item}">${item}</button>
            `).join("")}
          </div>
        </div>
      </section>
      ${mentorProfileUploadCard()}
      <section class="card mentor-new-side-card mentor-new-active-card">
        <h2>활성화 여부</h2>
        <p>비활성화 시 학생 웹툴에 노출되지 않습니다.</p>
        <div>
          <button class="mentor-new-switch ${draft.active ? "on" : ""}" data-mentor-new-active aria-label="멘토 활성화 토글"></button>
          <strong>${draft.active ? "활성" : "비활성"}</strong>
        </div>
      </section>
      <div class="mentor-new-actions">
        <button class="btn" data-go="/admin/mentors">취소</button>
        <button class="btn ${ready ? "dark" : "disabled"}" data-mentor-new-save>저장</button>
      </div>
    </div>
  `;
}

function mentorNewInput(label, key, placeholder) {
  const value = state.mentorNewDraft[key] || "";
  return `
    <div class="mentor-new-field">
      <label>${label}</label>
      <input data-mentor-new-field="${key}" value="${escapeAttr(value)}" placeholder="${placeholder}" />
    </div>
  `;
}

function mentorNewCareerDropdown() {
  const draft = state.mentorNewDraft;
  const options = ["대학·대학원", "바로 취업", "창업", "독립 크리에이터"];
  return `
    <div class="mentor-new-career ${draft.careerOpen ? "open" : ""}">
      <button data-mentor-new-career-toggle>
        <span>${draft.careerPath || "진로경로 선택"}</span>
        <b>${draft.careerOpen ? "⌃" : "⌄"}</b>
      </button>
      ${draft.careerOpen ? `
        <div class="mentor-new-career-menu">
          ${options.map((option) => `<button class="${draft.careerPath === option ? "selected" : ""}" data-mentor-new-career-option="${option}">${option}</button>`).join("")}
        </div>
      ` : ""}
    </div>
  `;
}

function mentorProfileUploadCard() {
  const draft = state.mentorNewDraft;
  const label = draft.name.trim() ? draft.name.trim().slice(0, 1) : "KH";
  return `
    <section class="card mentor-new-side-card mentor-new-profile-card">
      <h2>프로필 이미지 업로드</h2>
      <p>MT-01 멘토 카드에 노출될 이미지입니다.</p>
      <div class="mentor-new-upload ${draft.profileUploaded ? "uploaded" : ""}">
        ${draft.profileUploaded ? `
          <div class="mentor-new-avatar">${escapeHTML(label)}</div>
          <strong>profile_${escapeHTML(draft.name.trim() || "mentor")}.png</strong>
          <span>업로드 완료</span>
        ` : `
          <div class="mentor-new-upload-icon">↑</div>
          <strong>이미지 파일 업로드</strong>
          <span>PNG, JPG 파일을 선택하세요</span>
        `}
      </div>
      <button class="btn" data-mentor-new-profile>${draft.profileUploaded ? "파일 변경" : "파일 선택"}</button>
    </section>
  `;
}

function mentorDetailPage() {
  return shell(
    "mentors",
    "멘토 상세 · 수정",
    "/admin/mentors/:id",
    mentorDetailForm(),
    `<button class="btn" data-go="/admin/mentors">목록으로</button>`,
    "등록된 멘토 기본정보와 노출 상태를 수정합니다."
  );
}

function mentorDetailForm() {
  const mentor = mentors[0] || ["김하린", "브랜드 콘텐츠 디렉터", "아모레퍼시픽", "온라인 멘토", "000", true];
  const active = mentor[5];
  return `
    <div class="mentor-detail-layout section">
      <section class="card mentor-detail-card">
        <h2>멘토 기본정보</h2>
        <p>학생 웹툴에 노출되는 멘토 정보를 확인하고 수정합니다.</p>
        <div class="mentor-detail-grid">
          ${mentorDetailInput("이름 *", "김하린")}
          ${mentorDetailInput("직종 *", "브랜드 콘텐츠 디렉터")}
          ${mentorDetailInput("소속 *", "아모레퍼시픽")}
          ${mentorDetailInput("지역 *", "서울")}
        </div>
        <div class="mentor-detail-field wide">
          <label>멘토 유형 *</label>
          <div class="mentor-detail-choice-row">
            ${["온라인 멘토", "오프라인 멘토", "온라인 멘토 + 오프라인 멘토"].map((item) => `
              <button class="${mentor[3] === item ? "selected" : ""}">${item}</button>
            `).join("")}
          </div>
        </div>
        <div class="mentor-detail-field wide">
          <label>한줄소개 *</label>
          <textarea>브랜드의 이야기를 콘텐츠로 연결하는 일을 하고 있어요.</textarea>
        </div>
        <div class="mentor-detail-field wide">
          <div class="mentor-detail-label-row">
            <label>키워드 *</label>
            <span>Enter 입력으로 칩 생성 · 최대 3개 · 각 10자까지</span>
            <b>3 / 3</b>
          </div>
          <input value="" placeholder="키워드 입력 후 Enter" />
          <div class="mentor-detail-keywords">
            ${["브랜드기획", "콘텐츠", "커뮤니케이션"].map((keyword) => `<button>${keyword}<span>×</span></button>`).join("")}
          </div>
        </div>
        <div class="mentor-detail-field wide">
          <label>진로경로 *</label>
          <button class="mentor-detail-select"><span>바로 취업</span><b>⌄</b></button>
        </div>
        <div class="mentor-detail-field wide">
          <div class="mentor-detail-label-row">
            <label>활동카테고리 *</label>
            <span>MY ROAD 활동축과 연결되는 6개 축 중 선택합니다.</span>
          </div>
          <div class="mentor-detail-category-row">
            ${["만들다", "연결하다", "돌보다", "알리다", "탐구하다", "운영하다"].map((item) => `
              <button class="${item === "알리다" ? "selected" : ""}">${item}</button>
            `).join("")}
          </div>
        </div>
      </section>
      <section class="card mentor-detail-profile-card">
        <h2>프로필 이미지</h2>
        <p>MT-01 멘토 카드와 MT-02 상세에 노출됩니다.</p>
        <div class="mentor-detail-profile-box">
          <div>KH</div>
          <strong>profile_kimharin.png</strong>
          <span>업로드 완료</span>
        </div>
        <button class="btn">파일 변경</button>
      </section>
      <section class="card mentor-detail-active-card">
        <h2>활성화 상태</h2>
        <p>토글 변경 시 MT-01 노출 상태에 즉시 반영됩니다.</p>
        <div>
          <button class="mentor-new-switch ${active ? "on" : ""}" data-mentor-detail-active aria-label="멘토 활성화 토글"></button>
          <strong class="${active ? "on" : ""}">${active ? "활성" : "비활성"}</strong>
        </div>
      </section>
      <section class="card mentor-detail-meta-card">
        <h2>등록 정보</h2>
        <p>멘토 ID  ·  MTR-0001</p>
        <p>최종 수정  ·  26-05-29 14:20</p>
      </section>
      <div class="mentor-detail-actions">
        <button class="btn danger-outline" data-modal="mentorDelete">삭제</button>
        <button class="btn dark" data-modal="mentorSave">저장</button>
      </div>
    </div>
  `;
}

function mentorDetailInput(label, value) {
  return `
    <div class="mentor-detail-field">
      <label>${label}</label>
      <input value="${escapeAttr(value)}" />
    </div>
  `;
}

function mentorForm(button) {
  return `
    <section class="card pad section">
      <h2 class="card-title">멘토 기본정보</h2>
      <div class="form-grid section">
        ${control("이름", `<input class="input" value="김하린" />`)}
        ${control("멘토 유형", select(["온라인 멘토", "오프라인 멘토"]))}
        ${control("직종", `<input class="input" value="브랜드 콘텐츠 디렉터" />`)}
        ${control("소속", `<input class="input" value="아모레퍼시픽" />`)}
        ${control("활성화", select(["활성", "비활성"]))}
        ${control("노출 순서", `<input class="input" value="1" />`)}
        <div class="wide">${control("소개", `<textarea class="textarea">브랜드 경험과 콘텐츠 기획 관점에서 학생의 진로 탐색을 돕습니다.</textarea>`)}</div>
      </div>
      <div class="actions section"><button class="btn" data-go="/admin/mentors">취소</button><button class="btn dark" data-modal="mentorSave">${button}</button></div>
    </section>
  `;
}

function mentorContentPage() {
  const editing = state.mentorContentEditing;
  return shell(
    "mentors",
    "멘토 콘텐츠 편집",
    "/admin/mentors/:id/content",
    `
      ${mentorContentInfoBar()}
      ${mentorContentTabs()}
      ${mentorContentPanel()}
    `,
    editing
      ? `<button class="btn" data-go="/admin/mentors">목록으로</button><button class="btn dark" data-content-save>저장</button>`
      : `<button class="btn" data-go="/admin/mentors">목록으로</button>`,
    "학생 웹툴 멘토 영역에 노출되는 탭별 콘텐츠를 관리합니다."
  );
}

function mentorContentTabs() {
  return `
    <div class="mentor-content-tabs">
      ${mentorContentTabItems().map(([key, label]) => `<button class="${state.mentorContentTab === key ? "active" : ""}" data-content-tab="${key}">${label}</button>`).join("")}
    </div>
  `;
}

function mentorContentTabItems() {
  return [["title", "타이틀"], ["history", "히스토리"], ["career", "커리어/일과"], ["link", "사진/링크"]];
}

function mentorContentInfoBar() {
  return `
    <section class="card mentor-content-info section">
      <div class="mentor-content-avatar">KH</div>
      <div>
        <strong>김하린</strong>
        <p>브랜드 콘텐츠 디렉터 · 아모레퍼시픽</p>
      </div>
      <span class="mentor-type-badge online">온라인 멘토</span>
      <span class="badge green">활성</span>
    </section>
  `;
}

function mentorContentPanel() {
  const editing = state.mentorContentEditing;
  const title = mentorContentTabItems().find(([key]) => key === state.mentorContentTab)?.[1] || "타이틀";
  return `
    <section class="card mentor-content-panel">
      <div class="mentor-content-panel-head">
        <h2>${title}</h2>
        ${editing ? `<button class="btn" data-content-cancel-edit>취소</button>` : `<button class="btn" data-content-edit>편집하기</button>`}
      </div>
      ${mentorContentBody()}
    </section>
  `;
}

function mentorContentBody() {
  if (state.mentorContentTab === "history") return mentorHistoryContent();
  if (state.mentorContentTab === "career") return mentorCareerContent();
  if (state.mentorContentTab === "link") return mentorLinkContent();
  return mentorTitleContent();
}

function mentorTitleContent() {
  const rows = [
    ["멘토명", "김하린"],
    ["소속 및 직급", "아모레퍼시픽 · 브랜드 콘텐츠 디렉터"],
    ["직무 및 역할", "브랜드 콘텐츠 기획"],
    ["아이들에게 한마디", "좋아하는 것을 오래 관찰하면 나만의 일이 될 수 있어요."],
    ["대표 이미지", "profile_kimharin.png", "file"],
  ];
  return `<div class="mentor-content-grid title-grid">${rows.map((row, index) => mentorContentQa(row, index)).join("")}</div>`;
}

function mentorHistoryContent() {
  const rows = [
    ["나의 시작", "콘텐츠와 브랜드가 사람의 선택을 바꾸는 과정을 좋아했습니다."],
    ["전환점", "현장 캠페인을 직접 운영하며 브랜드 경험 설계에 관심이 커졌습니다."],
    ["지금 하는 일", "고객이 브랜드를 이해할 수 있는 콘텐츠 흐름을 기획합니다."],
    ["학생에게 전하고 싶은 경험", "처음부터 정답을 찾기보다 경험을 쌓으며 방향을 좁혀가도 괜찮습니다."],
  ];
  return `<div class="mentor-content-list">${rows.map((row, index) => mentorContentQa(row, index)).join("")}</div>`;
}

function mentorCareerContent() {
  const editing = state.mentorContentEditing;
  return `
    <div class="mentor-career-content">
      <section class="mentor-content-qa compact">
        <div class="mentor-content-number">1</div>
        <h3>진로경로</h3>
        ${editing ? `<select><option>바로 취업</option><option>대학·대학원</option><option>창업</option><option>독립 크리에이터</option></select>` : `<div class="mentor-content-value">바로 취업</div>`}
      </section>
      <section class="mentor-content-qa">
        <div class="mentor-content-number">2</div>
        <h3>커리어 경로</h3>
        <div class="mentor-chip-row"><span>경로 1</span><button>관심의 시작</button><button>현장 경험</button><button>브랜드 콘텐츠 기획자로 성장</button>${editing ? `<button class="ghost">+ 탭 추가</button>` : ""}</div>
        ${mentorContentField("관심의 시작", editing)}
      </section>
      <section class="mentor-content-qa day-card">
        <div class="mentor-content-number">3</div>
        <h3>나의 하루 일과</h3>
        ${["오전", "오후", "그외"].map((period) => `
          <div class="mentor-day-row">
            <b>${period}</b>
            <div class="mentor-chip-row"><span>활동 1</span><button>브랜드 회의</button>${editing ? `<button class="ghost">+ 탭 추가</button>` : ""}</div>
            ${mentorContentField("관심의 시작 → 현장 경험 → 브랜드 콘텐츠 기획자로 성장", editing)}
          </div>
        `).join("")}
      </section>
    </div>
  `;
}

function mentorLinkContent() {
  const rows = [
    ["업무 공간/작업 공간 사진", "output_kimharin_01.png", "사진 1"],
    ["결과물 및 활동 사진", "이미지 파일을 업로드하세요", "사진 1", "file"],
    ["직무 학습 자료", "관련 도서", "자료 1"],
    ["멘토님의 활동 정보나 하루를 엿볼 수 있는 곳이 있나요?", "https://example.com/kimharin", "링크 1"],
  ];
  return `<div class="mentor-content-list media-list">${rows.map((row, index) => mentorMediaQa(row, index)).join("")}</div>`;
}

function mentorContentQa(row, index) {
  const [label, value, type] = row;
  const editing = state.mentorContentEditing;
  return `
    <section class="mentor-content-qa ${label.length > 12 ? "wide" : ""}">
      <div class="mentor-content-number">${index + 1}</div>
      <h3>${label}</h3>
      ${type === "file" && editing ? `
        <div class="mentor-content-file"><span>${value}</span><button class="btn">파일 선택</button></div>
      ` : mentorContentField(value, editing)}
    </section>
  `;
}

function mentorMediaQa(row, index) {
  const [label, value, chip, type] = row;
  const editing = state.mentorContentEditing;
  return `
    <section class="mentor-content-qa media">
      <div class="mentor-content-number">${index + 4}</div>
      <h3>${label}</h3>
      <div class="mentor-chip-row"><span>${chip}</span>${editing ? `<button class="ghost">+ 탭 추가</button>` : ""}</div>
      ${type === "file" && editing ? `<div class="mentor-content-file"><span>${value}</span><button class="btn">파일 선택</button></div>` : mentorContentField(value, editing)}
    </section>
  `;
}

function mentorContentField(value, editing) {
  return editing ? `<textarea>${escapeHTML(value)}</textarea>` : `<div class="mentor-content-value">${escapeHTML(value)}</div>`;
}

function assignmentsPage() {
  return shell(
    "assignments",
    "멘토 배정 현황",
    "/admin/mentor-assignments",
    `
      <section class="assignment-summary-grid section">
        ${assignmentSummary("64명", "전체 대상 학생", "가입 완료 학생 기준", "blue")}
        ${assignmentSummary(state.assignmentSaved ? "53명" : "52명", "온라인 멘토 배정 완료", "온라인 멘토 연결", "green")}
        ${assignmentSummary(state.assignmentSaved ? "53명" : "52명", "오프라인 멘토 배정 완료", "오프라인 멘토 연결", "green")}
        ${assignmentSummary(state.assignmentSaved ? "8명" : "9명", "미배정", "배정 필요 대상", "red")}
      </section>
      <section class="card assignment-filter-card section">
        <input placeholder="학생명, 멘토명 검색" />
        <button class="assignment-filter-select">기수 전체 <b>⌄</b></button>
        <button class="assignment-filter-select">학교 전체 <b>⌄</b></button>
        <button class="btn dark">조회</button>
        <button class="btn">초기화</button>
      </section>
      <section class="card assignment-table-card section">
        <h2>멘토 배정 테이블</h2>
        <div class="assignment-table">
          <div class="assignment-table-header">
            ${["학생", "기수/학교", "진로경로", "추천 직무", "온라인 배정 멘토", "오프라인 배정 멘토", "관리"].map((header) => `<span>${header}</span>`).join("")}
          </div>
          ${assignmentRows().map((row, index) => assignmentRow(row, index)).join("")}
        </div>
        <div class="assignment-pagination">
          <span>페이지 1 / 13 · 총 64명</span>
          <div>
            <button class="btn disabled">이전</button>
            <button class="btn">다음</button>
          </div>
        </div>
      </section>
    `,
    "",
    "학생별 진로경로와 멘토 유형을 기준으로 멘토 배정 상태를 확인하고 관리합니다."
  );
}

function assignmentEditPage() {
  return shell(
    "assignments",
    "멘토 배정 관리",
    "/admin/mentor-assignments/:studentId",
    `
      <section class="card assignment-student-card section">
        <div class="assignment-student-avatar">강</div>
        <div>
          <strong>강서윤</strong>
          <p>1기 · 한빛중 · 2학년 · 바로 취업</p>
        </div>
        <span class="badge ${state.assignmentOffline ? "green" : "orange"}">${state.assignmentOffline ? "배정 완료" : "오프라인 미배정"}</span>
      </section>
      <section class="assignment-edit-grid section">
        ${assignmentSelectPanel("online", "온라인 멘토", "학생의 진로경로와 추천 직무 기준으로 온라인 멘토를 선택합니다.")}
        ${assignmentSelectPanel("offline", "오프라인 멘토", "현장 멘토링 진행을 위한 오프라인 멘토를 선택합니다.")}
      </section>
      <div class="assignment-edit-actions section">
        <button class="btn" data-go="/admin/mentor-assignments">취소</button>
        <button class="btn dark" data-modal="assignmentSave">저장</button>
      </div>
    `,
    `<button class="btn" data-go="/admin/mentor-assignments">목록으로</button>`,
    "학생별 온라인/오프라인 멘토를 선택하고 배정 상태를 저장합니다."
  );
}

function assignmentSummary(value, label, desc, tone) {
  return `
    <div class="card assignment-summary-card">
      <div class="assignment-summary-icon ${tone}"></div>
      <strong>${value}</strong>
      <span>${label}</span>
      <p>${desc}</p>
    </div>
  `;
}

function assignmentRows() {
  const firstOffline = state.assignmentSaved ? state.assignmentOffline || "정민재" : "";
  return [
    ["강서윤", "1기 · 한빛중", "바로 취업", "브랜드 콘텐츠", state.assignmentOnline || "김하린", firstOffline],
    ["김민지", "1기 · 한빛중", "대학·대학원", "화장품 연구", "이도윤", "정민재"],
    ["박소율", "1기 · 늘봄중", "창업", "브랜드 기획", "박서연", ""],
    ["최은서", "2기 · 문정중", "바로 취업", "리테일 운영", "", ""],
    ["정유찬", "2기 · 도담중", "독립 크리에이터", "콘텐츠 제작", "김하린", "최지후"],
  ];
}

function assignmentRow(row, index) {
  return `
    <div class="assignment-row ${index % 2 === 0 ? "soft" : ""}">
      <strong>${row[0]}</strong>
      <span>${row[1]}</span>
      <span>${row[2]}</span>
      <span>${row[3]}</span>
      <span>${row[4] ? `<b>${row[4]}</b><small>아모레퍼시픽</small>` : `<em>미배정</em>`}</span>
      <span>${row[5] ? `<b>${row[5]}</b><small>${row[5] === "최지후" ? "이니스프리" : "아모레퍼시픽"}</small>` : `<em>미배정</em>`}</span>
      <span><button class="btn" data-go="/admin/mentor-assignments/:studentId">관리</button></span>
    </div>
  `;
}

function assignmentSelectPanel(type, title, desc) {
  const key = type === "offline" ? "assignmentOffline" : "assignmentOnline";
  const candidates = type === "offline"
    ? [["정민재", "리테일 매니저", "아모레퍼시픽"], ["최지후", "BX 디자이너", "이니스프리"], ["이도윤", "화장품 연구원", "R&I Center"]]
    : [["김하린", "브랜드 콘텐츠 디렉터", "아모레퍼시픽"], ["박서연", "브랜드 매니저", "라네즈"], ["이도윤", "화장품 연구원", "R&I Center"]];
  return `
    <section class="card assignment-select-panel">
      <div class="assignment-select-head">
        <div>
          <h2>${title}</h2>
          <p>${desc}</p>
        </div>
        <span class="${state[key] ? "selected" : ""}">${state[key] || "미배정"}</span>
      </div>
      <div class="assignment-candidate-list">
        ${candidates.map((mentor) => assignmentCandidate(type, mentor, state[key] === mentor[0])).join("")}
      </div>
    </section>
  `;
}

function assignmentCandidate(type, mentor, selected) {
  return `
    <button class="assignment-candidate ${selected ? "selected" : ""}" data-assignment-type="${type}" data-assignment-select="${mentor[0]}">
      <strong>${mentor[0]}</strong>
      <span>${mentor[1]} · ${mentor[2]}</span>
      <b>${selected ? "선택됨" : "선택"}</b>
    </button>
  `;
}

function securityPage() {
  return shell("security", "개인정보 조회 로그 관리", "/admin/security/access-logs", `
    <section class="card security-filter-card section">
      <label>검색 필터</label>
      <div class="security-filter-row">
        <input placeholder="학생ID / 관리자계정 / 조회화면" />
        <button class="btn dark">조회</button>
      </div>
    </section>
    <section class="card security-table-card section">
      <div class="security-table-title">
        <h2>조회 로그</h2>
        <button class="btn">CSV 다운로드</button>
      </div>
      <div class="security-table">
        <div class="security-table-header">
          ${["조회일시", "관리자계정", "조회화면", "조회사유", "IP", "처리상태"].map((header) => `<span>${header}</span>`).join("")}
        </div>
        ${securityLogs.map((row, index) => securityLogRow(row, index)).join("")}
      </div>
      <div class="security-pagination">
        <span>페이지 1 / 3 · 총 18건</span>
        <div>
          <button class="btn disabled">이전</button>
          <button class="btn">다음</button>
        </div>
      </div>
    </section>
  `);
}

function securityLogRow(row, index) {
  return `
    <div class="security-log-row ${index % 2 ? "soft" : ""}">
      <span>${row[0]}</span>
      <span>${row[1]}</span>
      <span>${row[2]}</span>
      <span>${row[3]}</span>
      <span>${row[4]}</span>
      <span><b>${row[5]}</b></span>
    </div>
  `;
}

function summary(value, label, desc, color = "blue") {
  return `<div class="summary-card"><div class="summary-top"><span class="dot-icon ${color}">•</span><span class="summary-value">${value}</span></div><div class="summary-label">${label}</div><div class="summary-desc">${desc}</div></div>`;
}

function bar(value, label, height, muted = false) {
  return `<div class="bar-item"><div>${value}</div><div class="bar ${muted ? "muted" : ""}" style="height:${height}px"></div><div>${label}</div></div>`;
}

function control(label, html) {
  return `<label><span class="control-label">${label}</span>${html}</label>`;
}

function select(items) {
  return `<select class="select">${items.map((i) => `<option>${i}</option>`).join("")}</select>`;
}

function info(label, value) {
  return `<div class="info-field"><span>${label}</span><strong>${value}</strong></div>`;
}

function kv(label, value) {
  return `<div class="kv"><span>${label}</span><strong>${value}</strong></div>`;
}

function maskName(value) {
  const text = value.trim();
  if (!text) return "-";
  if (text.length === 1) return text;
  return `${text[0]}*${text.slice(-1)}`;
}

function maskSchool(value) {
  const text = value.trim();
  if (!text) return "-";
  if (text.length <= 2) return `${text[0]}*`;
  return `${text[0]}***${text.slice(-1)}`;
}

function escapeHTML(value = "") {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function escapeAttr(value = "") {
  return escapeHTML(value).replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

function modalMarkup() {
  if (!state.modal) return "";
  if (state.modal === "privacyReason") return privacyReasonModal();
  if (state.modal === "missionSave") return missionSaveModal();
  if (state.modal === "portfolioPreview") return portfolioPreviewModal();
  if (state.modal === "portfolioDownload") return portfolioDownloadModal();
  if (state.modal === "studentDelete") return studentDeleteModal();
  if (state.modal === "studentNewConfirm") return studentNewConfirmModal();
  if (state.modal === "studentNewProcessing") return studentNewProcessingModal();
  if (state.modal === "studentNewComplete") return studentNewCompleteModal();
  if (state.modal === "cohortCreateConfirm") return cohortCreateConfirmModal();
  if (state.modal === "mentorDelete") return mentorDeleteModal();
  if (state.modal === "assignmentSave") return assignmentSaveModal();
  if (state.modal?.startsWith("invite")) return invitationActionModal();
  const data = {
    csvConfirm: ["학생 CSV를 등록하시겠습니까?", "검증 완료된 CSV 데이터가 학생 목록에 등록됩니다.", "등록"],
    studentCreate: ["학생을 등록하시겠습니까?", "등록 후 가입 전/초대 전 상태로 학생 목록에 반영됩니다.", "등록"],
    resendBulk: ["선택한 학생에게 가입 링크를 재발송하시겠습니까?", "기존 링크는 무효화되고 새 링크 만료일이 저장됩니다.", "재발송"],
    invalidateBulk: ["선택한 가입 링크를 무효화하시겠습니까?", "무효화된 링크로는 회원가입을 진행할 수 없습니다.", "무효화"],
    resendOne: ["가입 링크를 재발송하시겠습니까?", "새 초대 링크 발송 이력이 저장됩니다.", "재발송"],
    invalidateOne: ["가입 링크를 무효화하시겠습니까?", "선택 학생의 초대 링크가 즉시 만료 처리됩니다.", "무효화"],
    cohortCreate: ["기수를 생성하시겠습니까?", "생성 완료 후 기수 목록과 필터에 반영됩니다.", "생성"],
    mentorSave: ["멘토 정보를 저장하시겠습니까?", "멘토 목록과 학생 웹툴 노출 정보에 반영됩니다.", "저장"],
    mentorContentSave: ["멘토 콘텐츠를 저장하시겠습니까?", "저장된 콘텐츠는 학생 웹툴 멘토 영역에 반영됩니다.", "저장"],
  }[state.modal] || ["확인하시겠습니까?", "처리 후 목록에 반영됩니다.", "확인"];

  return `
    <div class="modal-backdrop">
      <section class="modal">
        <h3>${data[0]}</h3>
        <p>${data[1]}</p>
        <div class="modal-actions">
          <button class="btn" data-close-modal>취소</button>
          <button class="btn dark" data-close-modal>${data[2]}</button>
        </div>
      </section>
    </div>
  `;
}

function studentDeleteModal() {
  const student = currentStudentDetail();
  return `
    <div class="modal-backdrop student-delete-backdrop">
      <section class="student-delete-modal">
        <div class="student-delete-head">
          <div class="student-delete-icon">!</div>
          <div>
            <h3>사용자를 삭제하시겠습니까?</h3>
            <p>삭제하면 해당 학생 계정은 관리자 화면에서 더 이상 사용할 수 없습니다.</p>
          </div>
        </div>
        <div class="student-delete-target">
          <span>삭제 대상</span>
          <div><strong>${student.name}</strong><p>${student.school} · ${student.grade} · ${student.cohort} · ${student.loginId}</p></div>
        </div>
        <div class="student-delete-actions">
          <button class="btn" data-close-modal>취소</button>
          <button class="btn danger-fill" data-student-delete-confirm>사용자 삭제</button>
        </div>
      </section>
    </div>
  `;
}

function mentorDeleteModal() {
  return `
    <div class="modal-backdrop mentor-delete-backdrop">
      <section class="mentor-delete-modal">
        <div class="mentor-delete-head">
          <div class="mentor-delete-icon">!</div>
          <div>
            <h3>멘토를 삭제하시겠습니까?</h3>
            <p>삭제하면 해당 멘토는 관리자 멘토 목록과 사용자 웹툴의 멘토 목록/상세 화면에서 더 이상 노출되지 않습니다. 삭제 후에는 복구할 수 없습니다.</p>
          </div>
        </div>
        <div class="mentor-delete-target">
          <span>삭제 대상</span>
          <strong>김하린</strong>
          <b>브랜드 콘텐츠 디렉터 · 아모레퍼시픽</b>
        </div>
        <div class="mentor-delete-note">확정 시 김하린 멘토 데이터가 목록에서 제거되고 노출 상태도 해제됩니다.</div>
        <div class="mentor-delete-actions">
          <button class="btn" data-close-modal>취소</button>
          <button class="btn danger-fill" data-mentor-delete-confirm>삭제</button>
        </div>
      </section>
    </div>
  `;
}

function assignmentSaveModal() {
  return `
    <div class="modal-backdrop assignment-save-backdrop">
      <section class="assignment-save-modal">
        <div class="assignment-save-head">
          <div class="assignment-save-icon">✓</div>
          <div>
            <h3>멘토 배정을 저장하시겠습니까?</h3>
            <p>저장 후 멘토 배정 현황 목록에 온라인/오프라인 멘토 배정 상태가 반영됩니다.</p>
          </div>
        </div>
        <div class="assignment-save-target">
          <div><span>학생</span><strong>강서윤</strong></div>
          <div><span>온라인 멘토</span><strong>${state.assignmentOnline || "미배정"}</strong></div>
          <div><span>오프라인 멘토</span><strong>${state.assignmentOffline || "미배정"}</strong></div>
        </div>
        <div class="assignment-save-actions">
          <button class="btn" data-close-modal>취소</button>
          <button class="btn dark" data-assignment-save-confirm>저장</button>
        </div>
      </section>
    </div>
  `;
}

function cohortCreateConfirmModal() {
  const draft = state.cohortCreateDraft;
  const period = `${draft.start || "26-06-01"} ~ ${draft.end || "26-06-30"}`;
  return `
    <div class="modal-backdrop cohort-create-backdrop">
      <section class="cohort-create-modal">
        <div class="cohort-create-modal-head">
          <div class="cohort-create-modal-icon">+</div>
          <div>
            <h3>기수를 생성하시겠습니까?</h3>
            <p>입력한 정보로 새 기수가 생성됩니다.</p>
          </div>
        </div>
        <div class="cohort-create-modal-info">
          ${cohortCreateModalRow("기수명", draft.name || "MYB 6월 1기")}
          ${cohortCreateModalRow("대상학교", draft.school || "한빛중학교")}
          ${cohortCreateModalRow("운영기간", period)}
          <div><span>상태</span><strong><b class="badge orange">${draft.status || "준비중"}</b></strong></div>
          ${cohortCreateModalRow("예정학생수", `${String(draft.planned || "120").replace(/명$/, "")}명`)}
        </div>
        <div class="cohort-create-modal-actions">
          <button class="btn" data-close-modal>취소</button>
          <button class="btn dark" data-cohort-create-confirm>생성</button>
        </div>
      </section>
    </div>
  `;
}

function cohortCreateModalRow(label, value) {
  return `<div><span>${label}</span><strong>${escapeHTML(value)}</strong></div>`;
}

function invitationActionModal() {
  const action = state.inviteAction || {
    kind: state.modal.includes("Resend") ? "resend" : "invalidate",
    scope: state.modal.includes("Bulk") ? "bulk" : "one",
    count: state.modal.includes("Bulk") ? state.inviteSelectedIndexes.length : 1,
    selectedIndexes: state.modal.includes("Bulk") ? [...state.inviteSelectedIndexes] : [],
  };
  const isSingleResend = action.kind === "resend" && action.scope === "one";
  const isSingleInvalidate = action.kind === "invalidate" && action.scope === "one";
  const isBulkResend = action.kind === "resend" && action.scope === "bulk";
  const isBulkInvalidate = action.kind === "invalidate" && action.scope === "bulk";
  if (state.modal === "inviteProcessing" && isSingleResend) return invitationSingleResendProcessingModal(action);
  if (state.modal === "inviteComplete" && isSingleResend) return invitationSingleResendCompleteModal(action);
  if (state.modal === "inviteProcessing" && isSingleInvalidate) return invitationSingleInvalidateProcessingModal(action);
  if (state.modal === "inviteComplete" && isSingleInvalidate) return invitationSingleInvalidateCompleteModal(action);
  if (state.modal === "inviteProcessing" && isBulkResend) return invitationBulkResendProcessingModal(action);
  if (state.modal === "inviteComplete" && isBulkResend) return invitationBulkResendCompleteModal(action);
  if (state.modal === "inviteProcessing" && isBulkInvalidate) return invitationBulkInvalidateProcessingModal(action);
  if (state.modal === "inviteComplete" && isBulkInvalidate) return invitationBulkInvalidateCompleteModal(action);
  if (state.modal === "inviteProcessing") return invitationProcessingModal(action);
  if (state.modal === "inviteComplete") return invitationCompleteModal(action);
  if (isSingleResend) return invitationSingleResendConfirmModal(action);
  if (isSingleInvalidate) return invitationSingleInvalidateConfirmModal(action);
  if (isBulkResend) return invitationBulkResendConfirmModal(action);
  if (isBulkInvalidate) return invitationBulkInvalidateConfirmModal(action);

  const isResend = action.kind === "resend";
  const isBulk = action.scope === "bulk";
  const count = isBulk ? action.count : 1;
  const targetText = isBulk ? `선택 대상 ${count}명` : "개별 대상 1명";
  const title = isResend
    ? `${isBulk ? "선택" : "개별"} 가입 링크를 재발송하시겠습니까?`
    : `${isBulk ? "선택" : "개별"} 가입 링크를 무효화하시겠습니까?`;
  const desc = isResend
    ? "재발송 시 새 토큰 발급 또는 기존 유효 토큰 재전송으로 처리됩니다."
    : "무효화된 링크로는 회원가입을 진행할 수 없습니다.";
  const confirmLabel = isResend ? "재발송" : "무효화";
  const tone = isResend ? "blue" : "red";
  return `
    <div class="modal-backdrop invite-modal-backdrop">
      <section class="invite-action-modal ${tone}">
        <div class="invite-action-head">
          <div class="invite-action-icon">${isResend ? "↻" : "!"}</div>
          <div>
            <h3>${title}</h3>
            <p>${desc}</p>
          </div>
        </div>
        <div class="invite-action-summary">
          <div><span>처리 대상</span><strong>${targetText}</strong></div>
          <div><span>처리 방식</span><strong>${isResend ? "SMS 가입 링크 재발송" : "가입 링크 무효화"}</strong></div>
          <div><span>로그 저장</span><strong>처리 이력 저장</strong></div>
        </div>
        <div class="invite-action-note">${isResend ? "재발송 후 마지막 발송일과 발송횟수가 업데이트됩니다." : "무효화 후에는 신규 링크 발송 전까지 회원가입을 진행할 수 없습니다."}</div>
        <div class="invite-action-actions">
          <button class="btn" data-close-modal>취소</button>
          <button class="btn ${isResend ? "dark" : "danger-fill"}" data-invite-confirm>${confirmLabel}</button>
        </div>
      </section>
    </div>
  `;
}

function invitationSelectedTargets(action) {
  const indexes = (action.selectedIndexes?.length ? action.selectedIndexes : state.inviteSelectedIndexes).filter((index) => Number.isInteger(index));
  const rows = invitationDisplayRows();
  return indexes
    .map((index) => ({ index, row: rows[index] || invitationRows[index] }))
    .filter((item) => item.row);
}

function invitationBulkResendConfirmModal(action) {
  const targets = invitationSelectedTargets(action);
  const count = action.count || targets.length || 0;
  const targetLines = targets.map(({ row }) => `
    <div><span>${escapeHTML(row[0])} · ${escapeHTML(row[2])} · ${escapeHTML(row[3])}</span></div>
  `).join("");
  return `
    <div class="modal-backdrop invite-modal-backdrop">
      <section class="invite-action-modal bulk-resend confirm">
        <div class="invite-action-head">
          <div class="invite-action-icon orange">↻</div>
          <div>
            <h3>선택한 대상자에게 가입 링크를 재발송하시겠습니까?</h3>
            <p>선택한 ${count}명에게 새로운 가입 링크를 발송합니다.</p>
          </div>
        </div>
        <div class="invite-single-card target-list">
          <div><span>선택 대상자</span><strong>총 ${count}명</strong></div>
          ${targetLines}
        </div>
        <div class="invite-action-note orange">기존 링크는 무효화되고 새 만료일시가 적용됩니다.</div>
        <div class="invite-action-actions single">
          <button class="btn" data-close-modal>취소</button>
          <button class="btn dark" data-invite-confirm>재발송</button>
        </div>
      </section>
    </div>
  `;
}

function invitationBulkResendProcessingModal(action) {
  return `
    <div class="modal-backdrop invite-modal-backdrop">
      <section class="invite-action-modal bulk-resend processing">
        <div class="invite-action-head">
          <div class="invite-action-icon progress">...</div>
          <div>
            <h3>선택 대상자에게 가입 링크를 재발송하고 있습니다</h3>
            <p>새 링크 발급 및 발송 처리를 진행 중입니다.</p>
          </div>
        </div>
        <div class="invite-progress-bar"><i></i></div>
        <p class="invite-processing-target">처리 대상: ${action.count || invitationSelectedTargets(action).length}명</p>
        <div class="invite-action-note">처리가 완료될 때까지 화면을 유지합니다.</div>
      </section>
    </div>
  `;
}

function invitationBulkResendCompleteModal(action) {
  const count = action.count || invitationSelectedTargets(action).length;
  return `
    <div class="modal-backdrop invite-modal-backdrop">
      <section class="invite-action-modal bulk-resend complete">
        <div class="invite-action-head">
          <div class="invite-action-icon success">✓</div>
          <div>
            <h3>가입 링크 재발송이 완료되었습니다</h3>
            <p>선택한 ${count}명 중 ${count}명에게 가입 링크가 재발송되었습니다.</p>
          </div>
        </div>
        <div class="invite-single-card result bulk-result">
          <div><span>성공</span><strong class="success-text">${count}명</strong></div>
          <div><span>실패</span><strong>0명</strong></div>
          <div><span>새 만료일시</span><strong>26-05-30 00:00:00</strong></div>
        </div>
        <div class="invite-action-note success">확인 후 목록에서 발송횟수와 만료일시가 갱신됩니다.</div>
        <button class="btn dark invite-complete-button" data-invite-complete>확인</button>
      </section>
    </div>
  `;
}

function invitationBulkInvalidateConfirmModal(action) {
  const targets = invitationSelectedTargets(action);
  const count = action.count || targets.length || 0;
  const targetLines = targets.map(({ row }) => `
    <div><span>${escapeHTML(row[0])} · ${escapeHTML(row[2])} · ${escapeHTML(row[3])}</span></div>
  `).join("");
  return `
    <div class="modal-backdrop invite-modal-backdrop">
      <section class="invite-action-modal bulk-invalidate confirm">
        <div class="invite-action-head">
          <div class="invite-action-icon orange">!</div>
          <div>
            <h3>선택한 가입 링크를 무효화하시겠습니까?</h3>
            <p>선택한 ${count}명의 현재 가입 링크를 더 이상 사용할 수 없게 처리합니다.</p>
          </div>
        </div>
        <div class="invite-single-card target-list">
          <div><span>선택 대상자</span><strong>총 ${count}명</strong></div>
          ${targetLines}
        </div>
        <div class="invite-action-note orange">무효화 후 해당 대상자는 초대전 상태로 전환되며, 필요 시 재발송을 통해 새 링크를 발급합니다.</div>
        <div class="invite-action-actions single">
          <button class="btn" data-close-modal>취소</button>
          <button class="btn danger-outline" data-invite-confirm>무효화</button>
        </div>
      </section>
    </div>
  `;
}

function invitationBulkInvalidateProcessingModal(action) {
  return `
    <div class="modal-backdrop invite-modal-backdrop">
      <section class="invite-action-modal bulk-invalidate processing">
        <div class="invite-action-head">
          <div class="invite-action-icon progress">...</div>
          <div>
            <h3>선택 대상자의 가입 링크를 무효화하고 있습니다</h3>
            <p>현재 발급된 가입 링크를 사용할 수 없도록 처리 중입니다.</p>
          </div>
        </div>
        <div class="invite-progress-bar"><i></i></div>
        <p class="invite-processing-target">처리 대상: ${action.count || invitationSelectedTargets(action).length}명</p>
        <div class="invite-action-note">처리가 완료될 때까지 화면을 유지합니다.</div>
      </section>
    </div>
  `;
}

function invitationBulkInvalidateCompleteModal(action) {
  const count = action.count || invitationSelectedTargets(action).length;
  return `
    <div class="modal-backdrop invite-modal-backdrop">
      <section class="invite-action-modal bulk-invalidate complete">
        <div class="invite-action-head">
          <div class="invite-action-icon success">✓</div>
          <div>
            <h3>가입 링크 무효화가 완료되었습니다</h3>
            <p>선택한 ${count}명 중 ${count}명의 가입 링크가 무효화되었습니다.</p>
          </div>
        </div>
        <div class="invite-single-card result bulk-result">
          <div><span>성공</span><strong class="success-text">${count}명</strong></div>
          <div><span>실패</span><strong>0명</strong></div>
          <div><span>처리 후 상태</span>${invitationInlineBadge("초대전")}</div>
        </div>
        <div class="invite-action-note success">확인 후 선택된 항목에서는 재발송 가능한 상태로 변경됩니다.</div>
        <button class="btn dark invite-complete-button" data-invite-complete>확인</button>
      </section>
    </div>
  `;
}

function invitationSingleResendConfirmModal(action) {
  return `
    <div class="modal-backdrop invite-modal-backdrop">
      <section class="invite-action-modal single-resend confirm">
        <div class="invite-action-head">
          <div class="invite-action-icon orange">↻</div>
          <div>
            <h3>가입 링크를 재발송하시겠습니까?</h3>
            <p>기존 링크는 무효화되고 새로운 가입 링크가 발급됩니다.</p>
          </div>
        </div>
        <div class="invite-single-card">
          <div><span>학생</span><strong>${escapeHTML(action.studentName || "이*준")}</strong></div>
          <div><span>현재 토큰상태</span>${invitationInlineBadge(action.currentStatus || "링크발송")}</div>
          <div><span>현재 만료일시</span><strong>${escapeHTML(action.currentExpiry || "26-05-28 00:00:00")}</strong></div>
        </div>
        <div class="invite-action-note orange">새 링크는 학생에게 SMS로 발송되며 만료일시가 새로 설정됩니다.</div>
        <div class="invite-action-actions single">
          <button class="btn" data-close-modal>취소</button>
          <button class="btn dark" data-invite-confirm>재발송</button>
        </div>
      </section>
    </div>
  `;
}

function invitationSingleResendProcessingModal(action) {
  return `
    <div class="modal-backdrop invite-modal-backdrop">
      <section class="invite-action-modal single-resend processing">
        <div class="invite-action-head">
          <div class="invite-action-icon progress">...</div>
          <div>
            <h3>가입 링크를 재발송하고 있습니다</h3>
            <p>새 토큰 발급 및 SMS 발송을 진행 중입니다.</p>
          </div>
        </div>
        <div class="invite-progress-bar"><i></i></div>
        <p class="invite-processing-target">대상 학생: ${escapeHTML(action.studentName || "이*준")}</p>
        <div class="invite-action-note">처리가 완료될 때까지 화면을 유지합니다.</div>
      </section>
    </div>
  `;
}

function invitationSingleResendCompleteModal(action) {
  return `
    <div class="modal-backdrop invite-modal-backdrop">
      <section class="invite-action-modal single-resend complete">
        <div class="invite-action-head">
          <div class="invite-action-icon success">✓</div>
          <div>
            <h3>가입 링크가 재발송되었습니다</h3>
            <p>${escapeHTML(action.studentName || "이*준")} 학생에게 새로운 가입 링크가 발송되었습니다.</p>
          </div>
        </div>
        <div class="invite-single-card result">
          <div><span>토큰상태</span>${invitationInlineBadge("링크발송")}</div>
          <div><span>새 만료일시</span><strong>26-05-30 00:00:00</strong></div>
          <div><span>마지막발송일</span><strong>26-05-27 14:32:10</strong></div>
        </div>
        <div class="invite-action-note success">확인 후 목록에서 발송횟수와 만료일시가 갱신됩니다.</div>
        <button class="btn dark invite-complete-button" data-invite-complete>확인</button>
      </section>
    </div>
  `;
}

function invitationInlineBadge(status) {
  const className = status === "링크발송" ? "green" : status === "만료" ? "red" : status === "가입완료" || status === "가입 완료" ? "purple" : "orange";
  return `<b class="invite-inline-badge ${className}">${escapeHTML(status)}</b>`;
}

function invitationSingleInvalidateConfirmModal(action) {
  return `
    <div class="modal-backdrop invite-modal-backdrop">
      <section class="invite-action-modal single-invalidate confirm">
        <div class="invite-action-head">
          <div class="invite-action-icon orange">!</div>
          <div>
            <h3>가입 링크를 무효화하시겠습니까?</h3>
            <p>무효화된 링크로는 학생이 가입을 진행할 수 없습니다.</p>
          </div>
        </div>
        <div class="invite-single-card">
          <div><span>학생</span><strong>${escapeHTML(action.studentName || "이*준")}</strong></div>
          <div><span>현재 토큰상태</span>${invitationInlineBadge(action.currentStatus || "링크발송")}</div>
          <div><span>현재 만료일시</span><strong>${escapeHTML(action.currentExpiry || "26-05-28 00:00:00")}</strong></div>
        </div>
        <div class="invite-action-note orange">필요한 경우 이후 재발송을 통해 새 가입 링크를 발급할 수 있습니다.</div>
        <div class="invite-action-actions single">
          <button class="btn" data-close-modal>취소</button>
          <button class="btn danger-outline" data-invite-confirm>무효화</button>
        </div>
      </section>
    </div>
  `;
}

function invitationSingleInvalidateProcessingModal(action) {
  return `
    <div class="modal-backdrop invite-modal-backdrop">
      <section class="invite-action-modal single-invalidate processing">
        <div class="invite-action-head">
          <div class="invite-action-icon progress">...</div>
          <div>
            <h3>가입 링크를 무효화하고 있습니다</h3>
            <p>현재 발급된 가입 링크를 사용할 수 없도록 처리 중입니다.</p>
          </div>
        </div>
        <div class="invite-progress-bar"><i></i></div>
        <p class="invite-processing-target">대상 학생: ${escapeHTML(action.studentName || "이*준")}</p>
        <div class="invite-action-note">처리가 완료될 때까지 화면을 유지합니다.</div>
      </section>
    </div>
  `;
}

function invitationSingleInvalidateCompleteModal(action) {
  return `
    <div class="modal-backdrop invite-modal-backdrop">
      <section class="invite-action-modal single-invalidate complete">
        <div class="invite-action-head">
          <div class="invite-action-icon success">✓</div>
          <div>
            <h3>가입 링크가 무효화되었습니다</h3>
            <p>학생은 기존 링크로 가입을 진행할 수 없습니다.</p>
          </div>
        </div>
        <div class="invite-single-card result invalidate-result">
          <div><span>토큰상태</span>${invitationInlineBadge("초대전")}</div>
          <div><span>만료일시</span><strong>-</strong></div>
          <div><span>가입상태</span>${invitationInlineBadge("가입 전")}</div>
        </div>
        <div class="invite-action-note success">확인 후 선택된 항목은 재발송 가능한 상태로 변경됩니다.</div>
        <button class="btn dark invite-complete-button" data-invite-complete>확인</button>
      </section>
    </div>
  `;
}

function invitationProcessingModal(action) {
  const isResend = action.kind === "resend";
  const title = isResend ? "가입 링크를 재발송하고 있습니다" : "가입 링크를 무효화하고 있습니다";
  const desc = isResend ? "SMS 발송 요청과 발송 이력을 저장하는 중입니다." : "선택한 가입 링크의 토큰 상태를 변경하는 중입니다.";
  return `
    <div class="modal-backdrop invite-modal-backdrop">
      <section class="invite-action-modal processing">
        <div class="invite-action-head">
          <div class="invite-action-icon progress">...</div>
          <div>
            <h3>${title}</h3>
            <p>${desc}</p>
          </div>
        </div>
        <div class="invite-progress-bar"><i></i></div>
        <div class="invite-action-note">처리 완료 후 목록 화면으로 돌아갑니다.</div>
      </section>
    </div>
  `;
}

function invitationCompleteModal(action) {
  const isResend = action.kind === "resend";
  const isBulk = action.scope === "bulk";
  const targetText = isBulk ? `선택 대상 ${action.count}명` : "개별 대상 1명";
  const title = isResend ? "가입 링크 재발송이 완료되었습니다" : "가입 링크 무효화가 완료되었습니다";
  const desc = isResend ? "마지막 발송일과 발송횟수가 목록에 반영됩니다." : "해당 링크는 더 이상 회원가입에 사용할 수 없습니다.";
  return `
    <div class="modal-backdrop invite-modal-backdrop">
      <section class="invite-action-modal complete ${isResend ? "blue" : "red"}">
        <div class="invite-action-head">
          <div class="invite-action-icon success">✓</div>
          <div>
            <h3>${title}</h3>
            <p>${desc}</p>
          </div>
        </div>
        <div class="invite-action-summary">
          <div><span>처리 대상</span><strong>${targetText}</strong></div>
          <div><span>처리 결과</span><strong>${isResend ? "재발송 완료" : "무효화 완료"}</strong></div>
          <div><span>목록 반영</span><strong>완료 후 목록으로 복귀</strong></div>
        </div>
        <div class="invite-action-note">${isResend ? "상단에 재발송 완료 안내가 표시됩니다." : "상단에 무효화 완료 안내가 표시됩니다."}</div>
        <button class="btn dark invite-complete-button" data-invite-complete>확인</button>
      </section>
    </div>
  `;
}

function missionSaveModal() {
  return `
    <div class="modal-backdrop mission-save-backdrop">
      <section class="mission-save-modal">
        <div class="mission-save-icon">✓</div>
        <h3>변경사항을 저장하시겠습니까?</h3>
        <p>적용된 변경사항으로 학생 화면에서<br />해당 미션을 진행할 수 있습니다.</p>
        <div class="mission-save-actions">
          <button class="btn" data-close-modal>취소</button>
          <button class="btn dark" data-close-modal>저장하기</button>
        </div>
      </section>
    </div>
  `;
}

function portfolioDownloadModal() {
  const count = state.portfolioSelectedIndexes.length || 1;
  const fileName = count > 1 ? `선택한 포트폴리오 ${count}개.pdf` : "나의 1번째 포트폴리오.pdf";
  return `
    <div class="modal-backdrop portfolio-download-backdrop">
      <section class="portfolio-download-modal">
        <div class="portfolio-download-head">
          <div class="download-icon">↓</div>
          <div>
            <h3>PDF 파일 다운로드를 진행하고 있습니다</h3>
            <p>선택한 포트폴리오 파일을 PDF로 준비 중입니다.</p>
          </div>
        </div>
        <div class="download-progress"><i></i></div>
        <strong class="download-file-name">${fileName}</strong>
        <div class="download-notice">다운로드가 완료되면 브라우저 다운로드 목록에서 파일을 확인합니다.</div>
        <button class="btn dark download-confirm" data-close-modal>확인</button>
      </section>
    </div>
  `;
}

function portfolioPreviewModal() {
  return `
    <div class="modal-backdrop portfolio-preview-backdrop">
      <section class="portfolio-preview-modal">
        <div class="portfolio-preview-head">
          <h3>나의 1번째 포트폴리오 미리보기</h3>
          <div>
            <button class="btn dark" data-portfolio-download="preview">PDF 다운로드</button>
            <button class="preview-close" data-close-modal aria-label="닫기">×</button>
          </div>
        </div>
        <div class="portfolio-preview-body">
          <section class="preview-career-card">
            <div class="preview-section-title">허은영님의 진로 카드 <span>허은영 · MYB 5월 1기 · 최종 작성 26-05-21</span></div>
            <div class="career-card-grid">
              ${previewCareer("직업가치관 탐색", "즐보다", "사회적 가치를 세우며 성취를 느끼는 활동")}
              ${previewCareer("직업흥미와 흥미 분야", "음식&자연", "농업과 식품, 환경을 연결한 탐색")}
              ${previewCareer("미래직업의 변화 요소", "환경", "기후와 식품 산업의 지속가능성")}
              ${previewCareer("직업선택에 대한 역량", "스마트팜 기획자", "기술과 농업 데이터를 해석하는 직업")}
            </div>
          </section>
          ${previewMission("Mission 03 — 나의 답변", "blue", [
            ["이번 선택이 되어있나요?", "나는 어떤 직업이 되고 싶은지 스스로 정리했고, 데이터와 자연을 연결하는 일을 해보고 싶어졌어요."],
            ["미래의 이력서", "농업 데이터를 분석하고 사람들에게 쉽게 설명하는 서비스를 만드는 사람이 되고 싶습니다."],
            ["나에게 필요한 역량들", "데이터 해석 능력, 문제를 발견하는 관찰력, 꾸준히 기록하는 습관이 필요합니다."],
          ])}
          ${previewChallenge("Mission 04 — 나의 도전 기록", "도전 01", "나의 첫 번째 도전", "후기 3개 · 사진 3장", "실제 로컬 푸드 매장을 조사하고 농산물 유통 과정을 기록했습니다.", ["매장조사_01.jpg", "매장조사_02.jpg", "매장조사_03.jpg"])}
          ${previewChallenge("Mission 04 — 나의 도전 기록", "도전 02", "나의 두 번째 도전", "후기 3개 · 사진 1장", "농장 체험 프로그램에 참여하고 스마트팜 기술을 관찰했습니다.", ["농장체험_01.jpg"])}
          ${previewChallenge("Mission 04 — 나의 도전 기록", "도전 03", "나의 세 번째 도전", "후기 3개 · 사진 없음", "작성된 내용이 없어요", [])}
          <section class="preview-secret-card">
            <div class="preview-section-title purple">Secret Mission — 나의 시크릿 도전</div>
            <div class="preview-secret-inner">
              <h4><span>SECRET</span>내가 스스로 찾아서 도전한 진로활동</h4>
              <div class="secret-guide">MISSION 03에서 정한 3가지 외에 스스로 새롭게 찾아 도전한 활동을 기록했어요.</div>
              ${previewQa("1", "내가 도전한 활동은 무엇인가요?", "오픈소스 농업 데이터 시각화 프로젝트에 참여해 작물별 수확량을 지도로 표현했습니다.")}
              ${previewQa("2", "언제, 어디서 활동했나요?", "2024년 11월, 온라인 해커톤 플랫폼에서 3일간 진행했습니다.")}
              ${previewQa("3", "이 활동을 통해 진로에 대해 새롭게 알게 된 것은 무엇인가요?", "농업과 기술이 가까이 있다는 것을 실감했고, 데이터를 다루는 일이 재미있다는 걸 알았습니다.")}
            </div>
          </section>
        </div>
      </section>
    </div>
  `;
}

function previewCareer(label, value, desc) {
  return `<div class="preview-career-item"><span>${label}</span><strong>${value}</strong><p>${desc}</p></div>`;
}

function previewMission(title, tone, rows) {
  return `
    <section class="preview-section">
      <div class="preview-section-title ${tone}">${title}</div>
      <div class="preview-qa-grid">
        ${rows.map(([q, a], index) => previewQa(String(index + 1), q, a)).join("")}
      </div>
    </section>
  `;
}

function previewChallenge(sectionTitle, badge, title, meta, answer, photos) {
  return `
    <section class="preview-section">
      <div class="preview-section-title green">${sectionTitle}</div>
      <div class="preview-challenge-card">
        <h4><span>${badge}</span>${title}<em>${meta}</em></h4>
        <div class="preview-challenge-grid">
          <div>
            ${previewQa("1", "이 도전을 직접 해본 소감은 어떤가요?", answer)}
            ${previewQa("2", "이 도전을 통해 새롭게 알게 된 건 무엇이 있나요?", answer)}
            ${previewQa("3", "이번 도전 경험을 한 마디로 표현해주세요.", answer)}
          </div>
          <div class="preview-photo-group">
            <strong>사진 기록 ${badge.replace("도전 ", "challenge")}</strong>
            <span>${photos.length ? `${photos.length}장 업로드됨` : "업로드된 사진 없음"}</span>
            <div class="preview-photo-slots">
              ${[0, 1, 2].map((slot) => photos[slot] ? `<div class="preview-photo active"><b>IMG</b><small>${photos[slot]}</small></div>` : `<div class="preview-photo"><b>-</b><small>사진 없음</small></div>`).join("")}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function previewQa(num, question, answer) {
  return `<div class="preview-qa"><b>${num}</b><strong>${question}</strong><p>${answer}</p></div>`;
}

function studentNewConfirmModal() {
  const draft = state.studentNewDraft || {};
  return `
    <div class="modal-backdrop student-flow-backdrop">
      <section class="student-flow-modal confirm">
        <div class="student-flow-head">
          <div class="student-flow-icon warn">!</div>
          <div>
            <h3>초대 대상자를 등록/발송할까요?</h3>
            <p>확인 시 초대 링크가 생성되고 학생에게 SMS로 발송됩니다.</p>
          </div>
        </div>
        <div class="student-flow-rows">
          ${studentFlowRow("대상자", draft.name || "-")}
          ${studentFlowRow("휴대폰번호", draft.phone || "-", true)}
          ${studentFlowRow("기수", draft.cohort || "-")}
          ${studentFlowRow("링크 유효시간", draft.validity || "72시간", true)}
          ${studentFlowRow("발송 방식", "SMS 발송")}
        </div>
        <div class="student-flow-note warn">등록 후 학생 목록에 가입 전 / 링크발송 완료 상태로 추가됩니다.</div>
        <div class="student-flow-actions">
          <button class="btn" data-close-modal>취소</button>
          <button class="btn dark" data-student-new-confirm>등록·발송</button>
        </div>
      </section>
    </div>
  `;
}

function studentNewProcessingModal() {
  return `
    <div class="modal-backdrop student-flow-backdrop">
      <section class="student-flow-modal processing">
        <div class="student-flow-head">
          <div class="student-flow-icon progress">...</div>
          <div>
            <h3>초대 대상자를 등록하고 있습니다</h3>
            <p>초대 대상자 저장, 링크 생성, SMS 발송을 순차 처리 중입니다.</p>
          </div>
        </div>
        <div class="student-flow-rows large">
          ${studentFlowRow("초대 대상자 저장", "완료", false, "success")}
          ${studentFlowRow("초대 링크 생성", "진행 중", true, "active")}
          ${studentFlowRow("SMS 발송 요청", "대기", false, "muted")}
        </div>
        <div class="student-flow-note info">처리 중에는 화면을 닫지 않고 완료 결과를 확인합니다.</div>
      </section>
    </div>
  `;
}

function studentNewCompleteModal() {
  const draft = state.studentNewDraft || {};
  return `
    <div class="modal-backdrop student-flow-backdrop">
      <section class="student-flow-modal complete">
        <div class="student-flow-head">
          <div class="student-flow-icon success">✓</div>
          <div>
            <h3>초대 대상자 등록/발송이 완료되었습니다</h3>
            <p>학생 목록에서 가입 전 / 링크발송 완료 상태로 확인할 수 있습니다.</p>
          </div>
        </div>
        <div class="student-flow-rows">
          ${studentFlowRow("등록 완료", "1명")}
          ${studentFlowRow("SMS 발송 완료", "1명", true)}
          ${studentFlowRow("링크 유효시간", draft.validity || "72시간")}
          ${studentFlowRow("가입상태 반영", "가입 전", true)}
          ${studentFlowRow("초대상태 반영", "링크발송 완료")}
        </div>
        <div class="student-flow-note success">신규 등록 학생은 학생 목록에서 기본 마스킹 상태로 표시됩니다.</div>
        <button class="btn dark student-flow-complete-button" data-student-new-complete>학생 목록으로 이동</button>
      </section>
    </div>
  `;
}

function studentFlowRow(label, value, white = false, tone = "") {
  return `
    <div class="student-flow-row ${white ? "white" : ""}">
      <span>${label}</span>
      <strong class="${tone}">${value}</strong>
    </div>
  `;
}

function privacyReasonModal() {
  return `
    <div class="modal-backdrop privacy-reason-backdrop">
      <section class="privacy-reason-modal">
        <div class="privacy-modal-head">
          <div class="privacy-alert-icon">!</div>
          <div>
            <h3>개인정보 원문 조회 사유 입력</h3>
            <p>관리자 권한 확인 후 원문 조회 로그가 저장됩니다.</p>
          </div>
        </div>
        <div class="permission-row">권한 확인 완료 · Admin / Owner 권한</div>
        <label class="privacy-reason-label">조회 사유</label>
        <textarea class="privacy-reason-textarea" placeholder="예: 학생 본인 확인 요청 처리 및 가입정보 확인"></textarea>
        <p class="privacy-reason-note">사유 입력 후 확인 시 원문이 일시 표시되며 ADM-SEC-02에 기록됩니다.</p>
        <div class="privacy-reason-actions">
          <button class="btn" data-close-modal>취소</button>
          <button class="btn dark" data-privacy-confirm>확인</button>
        </div>
      </section>
    </div>
  `;
}

window.addEventListener("hashchange", render);
render();
