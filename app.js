const specialties = ["تمثيل", "إخراج", "كتابة", "إضاءة وصوت", "إنتاج", "سينوغرافيا", "إدارة خشبة"];
const skills = ["ارتجال", "إلقاء", "إدارة بروفات", "تصميم إضاءة", "إدارة ميزانية", "حركة مسرحية", "تحليل نصوص"];

const opportunities = [
  {
    title: "تجربة أداء لمسرحية معاصرة",
    type: "تمثيل",
    workType: "كاستنج",
    city: "الرياض",
    organization: "مركز فنون الأداء",
    deadline: "2026-06-12",
    description: "أدوار رئيسية وثانوية لنص عربي معاصر.",
    status: "م؁توحة",
    applicants: 18,
    tags: ["أجر مدفوع", "تجارب أداء", "نص عربي"],
  },
  {
    title: "مخرج مساعد لموسم عروض صيفي",
    type: "إخراج",
    workType: "تعاقد إنتاج",
    city: "جدة",
    organization: "فرقة الميناء",
    deadline: "2026-06-18",
    description: "متابعة البروفات وتنسيق خطة التنفيذ اليومية.",
    status: "م؁توحة",
    applicants: 9,
    tags: ["تعاقد مؤقت", "بروفات مكثفة"],
  },
  {
    title: "مصمم إضاءة لعروض تجريبية",
    type: "تقنية",
    workType: "مهمة تقنية",
    city: "الدمام",
    organization: "بيت المسرح الشرقي",
    deadline: "2026-06-24",
    description: "تصميم مخطط إضاءة قابل للتنقل بين ثلاث قاعات.",
    status: "مراجعة",
    applicants: 6,
    tags: ["إضاءة", "جولة عروض", "محفظة أعمال"],
  },
  {
    title: "منتج منفذ لمهرجان مسرحي",
    type: "إنتاج",
    workType: "تعاقد إنتاج",
    city: "الطائف",
    organization: "موسم الفنون",
    deadline: "2026-06-30",
    description: "إدارة جدول المشاركين والميزانية التشغيلية.",
    status: "م؁توحة",
    applicants: 11,
    tags: ["إدارة ميزانية", "تنسيق ضيوف"],
  },
];

const practitioners = [
  {
    name: "عبدالله السالم",
    stageName: "عبدالله النص",
    specialty: "كتابة",
    city: "الرياض",
    country: "السعودية",
    experience: 9,
    availability: "متاح",
    skills: ["تحليل نصوص", "إلقاء"],
    match: "توافق 94%",
  },
  {
    name: "ريم القحطاني",
    stageName: "ريم الأزياء",
    specialty: "سينوغرافيا",
    city: "جدة",
    country: "السعودية",
    experience: 6,
    availability: "مشغولة جزئياً",
    skills: ["حركة مسرحية", "إدارة بروفات"],
    match: "توافق 88%",
  },
  {
    name: "مازن العلي",
    stageName: "مازن الحركة",
    specialty: "إخراج",
    city: "الخبر",
    country: "السعودية",
    experience: 12,
    availability: "متاح",
    skills: ["ارتجال", "حركة مسرحية"],
    match: "توافق 81%",
  },
];

const teams = [
  { name: "فرقة الستارة السوداء", city: "الرياض", members: "18 عضو", focus: "مسرح معاصر" },
  { name: "مختبر الخشبة", city: "جدة", members: "11 عضو", focus: "تجارب نصية" },
  { name: "بيت الأداء", city: "الدمام", members: "26 عضو", focus: "إنتاج وتدريب" },
];

const applications = [
  { id: 1, applicant: "عبدالله السالم", opportunity: "تجربة أداء لمسرحية معاصرة", status: "قيد المراجعة", submitted: "2026-05-30" },
  { id: 2, applicant: "ريم القحطاني", opportunity: "مصمم إضاءة لعروض تجريبية", status: "قيد المراجعة", submitted: "2026-05-29" },
  { id: 3, applicant: "مازن العلي", opportunity: "مخرج مساعد لموسم عروض صيفي", status: "مقبول", submitted: "2026-05-27" },
];

const messages = [
  {
    from: "مركز فنون الأداء",
    subject: "دعوة لتحديث ملفك قبل تجربة الأداء",
    body: "يرجى إضافة رابط عرض سابق وصورة حديثة قبل مراجعة طلبات المشاركة.",
    time: "قبل ساعتين",
  },
  {
    from: "فرقة الميناء",
    subject: "طلب اجتماع تعارف",
    body: "الفريق مهتم بخبرتك في إدارة البروفات ويرغب بترتيب مكالمة قصيرة.",
    time: "أمس",
  },
];

const plans = [
  {
    name: "العضوية المجانية",
    price: 0,
    permissions: ["ملف مهني أساسي", "التقديم على 3 فرص شهرياً", "ظهور محدود في البحث"],
  },
  {
    name: "ممارس محترف",
    price: 49,
    permissions: ["معرض أعمال موسع", "تقديم غير محدود", "أولوية في نتائج البحث", "روابط فيديو خارجية"],
  },
  {
    name: "جهة منتجة",
    price: 149,
    permissions: ["نشر فرص متعددة", "إدارة الطلبات", "تصفية المتقدمين", "إحصائيات أساسية"],
  },
];

let activeFilter = "all";
let searchTerm = "";
let activeAuthTab = "signup";
let selectedPlan = plans[0];
let filters = {
  specialty: "all",
  city: "all",
  experience: "all",
  workType: "all",
};

const selectors = {
  opportunityList: document.querySelector("#opportunityList"),
  peopleList: document.querySelector("#peopleList"),
  teamList: document.querySelector("#teamList"),
  messageList: document.querySelector("#messageList"),
  applicationList: document.querySelector("#applicationList"),
  permissionList: document.querySelector("#permissionList"),
  specialtyList: document.querySelector("#specialtyList"),
  skillList: document.querySelector("#skillList"),
  profileSpecialty: document.querySelector("#profileSpecialty"),
  profileSkills: document.querySelector("#profileSkills"),
  plansGrid: document.querySelector("#plansGrid"),
  adminGrid: document.querySelector("#adminGrid"),
  portfolioGrid: document.querySelector("#portfolioGrid"),
  toast: document.querySelector("#toast"),
  dialog: document.querySelector("#opportunityDialog"),
};

function normalize(value) {
  return value.toString().trim().toLowerCase();
}

function formatCurrency(value) {
  return `${value.toLocaleString("ar-SA")} ر.س`;
}

function formatDate(value) {
  if (!value) return "قريباً";
  return new Intl.DateTimeFormat("ar-SA", { day: "numeric", month: "long", year: "numeric" }).format(new Date(value));
}

function showToast(message) {
  selectors.toast.textContent = message;
  selectors.toast.classList.add("show");
  window.setTimeout(() => selectors.toast.classList.remove("show"), 2600);
}

function searchableText(item) {
  return normalize(Object.values(item).flat().join(" "));
}

function matchesSearch(item) {
  return searchableText(item).includes(normalize(searchTerm));
}

function matchesOpportunityFilters(item) {
  const typeMatch = activeFilter === "all" || item.type === activeFilter;
  const specialtyMatch = filters.specialty === "all" || item.type === filters.specialty || item.tags.includes(filters.specialty);
  const cityMatch = filters.city === "all" || item.city === filters.city;
  const workTypeMatch = filters.workType === "all" || item.workType === filters.workType || item.type === filters.workType;
  return typeMatch && specialtyMatch && cityMatch && workTypeMatch && matchesSearch(item);
}

function matchesPractitionerFilters(item) {
  const specialtyMatch = filters.specialty === "all" || item.specialty === filters.specialty;
  const cityMatch = filters.city === "all" || item.city === filters.city;
  const experienceMatch =
    filters.experience === "all" ||
    (filters.experience === "0-2" && item.experience <= 2) ||
    (filters.experience === "3-6" && item.experience >= 3 && item.experience <= 6) ||
    (filters.experience === "7+" && item.experience >= 7);
  return specialtyMatch && cityMatch && experienceMatch && matchesSearch(item);
}

function renderStats() {
  document.querySelector("#activeOpportunities").textContent = opportunities.filter((item) => item.status !== "مغلقة").length;
  document.querySelector("#pendingApplications").textContent = applications.filter((item) => item.status === "قيد المراجعة").length;
  document.querySelector("#verifiedPractitioners").textContent = practitioners.length + 1248;
  document.querySelector("#subscriptionRevenue").textContent = formatCurrency(plans[1].price * 31 + plans[2].price * 7);
}

function renderPermissions() {
  const permissions = [
    { name: "إدارة الملف الشخصي", enabled: true },
    { name: "التقديم على الفرص", enabled: true },
    { name: "إنشاء فرص", enabled: true },
    { name: "مراجعة الطلبات", enabled: true },
    { name: "إدارة المستخدمين", enabled: activeAuthTab === "login" },
  ];

  selectors.permissionList.innerHTML = permissions
    .map(
      (item) => `
        <label class="permission-item">
          <input type="checkbox" ${item.enabled ? "checked" : ""} />
          <span>${item.name}</span>
        </label>
      `,
    )
    .join("");
}

function renderTaxonomyControls() {
  const specialtyOptions = specialties.map((item) => `<option>${item}</option>`).join("");
  selectors.profileSpecialty.innerHTML = specialtyOptions;
  document.querySelector("#specialtyFilter").innerHTML = `<option value="all">كل التخصصات</option>${specialtyOptions}`;
  selectors.profileSkills.innerHTML = skills.map((item) => `<option selected>${item}</option>`).join("");

  selectors.specialtyList.innerHTML = specialties
    .map((item) => `<button class="chip" type="button" data-specialty-chip="${item}">${item}</button>`)
    .join("");
  selectors.skillList.innerHTML = skills.map((item) => `<button class="chip" type="button" data-skill-chip="${item}">${item}</button>`).join("");
}

function renderFilterOptions() {
  const cities = [...new Set([...opportunities.map((item) => item.city), ...practitioners.map((item) => item.city)])];
  document.querySelector("#cityFilter").innerHTML = `<option value="all">كل المدن</option>${cities.map((city) => `<option>${city}</option>`).join("")}`;
}

function renderOpportunities() {
  const filtered = opportunities.filter(matchesOpportunityFilters);

  selectors.opportunityList.innerHTML = filtered.length
    ? filtered
        .map(
          (item) => `
          <article class="opportunity-card">
            <div>
              <div class="meta-row">
                <span>${item.organization}</span>
                <span>•</span>
                <span>${item.city}</span>
                <span>•</span>
                <span>يغلق ${formatDate(item.deadline)}</span>
              </div>
              <h3>${item.title}</h3>
              <p>${item.description}</p>
              <div class="tag-row">
                <span class="tag">${item.type}</span>
                <span class="tag muted-tag">${item.workType}</span>
                <span>${item.status}</span>
                <span>${item.applicants} طلب</span>
                ${item.tags.map((tag) => `<span>${tag}</span>`).join("")}
              </div>
            </div>
            <div class="card-actions">
              <button class="ghost-button" type="button" data-apply="${item.title}">تقديم</button>
              <button class="ghost-button" type="button" data-manage="${item.title}">إدارة</button>
            </div>
          </article>
        `,
        )
        .join("")
    : `<div class="empty-state">لا توجد فرص مطابقة للتصفية الحالية.</div>`;
}

function renderPractitioners() {
  const filtered = practitioners.filter(matchesPractitionerFilters);
  selectors.peopleList.innerHTML = filtered.length
    ? filtered
        .map(
          (person) => `
        <article class="person-card">
          <div class="avatar">${person.name.slice(0, 1)}</div>
          <div>
            <h3>${person.name}</h3>
            <div class="meta-row">
              <span>${person.stageName}</span>
              <span>${person.specialty}</span>
              <span>${person.city}</span>
              <span>${person.experience} سنوات</span>
              <span>${person.availability}</span>
              <span>${person.match}</span>
            </div>
            <div class="tag-row">${person.skills.map((skill) => `<span>${skill}</span>`).join("")}</div>
          </div>
        </article>
      `,
        )
        .join("")
    : `<div class="empty-state">لا توجد ملفات مطابقة.</div>`;
}

function renderTeams() {
  selectors.teamList.innerHTML = teams
    .filter(matchesSearch)
    .map(
      (team) => `
        <article class="team-card">
          <div class="avatar">${team.name.slice(0, 1)}</div>
          <div>
            <h3>${team.name}</h3>
            <div class="meta-row">
              <span>${team.city}</span>
              <span>${team.members}</span>
              <span>${team.focus}</span>
            </div>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderApplications() {
  selectors.applicationList.innerHTML = applications
    .map(
      (application) => `
        <article class="application-card">
          <div>
            <strong>${application.applicant}</strong>
            <span>${application.opportunity}</span>
            <small>${formatDate(application.submitted)}</small>
          </div>
          <span class="status-pill">${application.status}</span>
          <div class="mini-actions">
            <button type="button" data-application-action="مقبول" data-application-id="${application.id}">قبول</button>
            <button type="button" data-application-action="مرفوض" data-application-id="${application.id}">رفض</button>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderMessages() {
  selectors.messageList.innerHTML = messages
    .filter(matchesSearch)
    .map(
      (message) => `
        <article class="message-card">
          <div class="meta-row">
            <strong>${message.from}</strong>
            <span>${message.time}</span>
          </div>
          <h3>${message.subject}</h3>
          <p>${message.body}</p>
        </article>
      `,
    )
    .join("");
}

function renderPortfolio() {
  selectors.portfolioGrid.innerHTML = [
    { title: "صورة من عرض سابق", type: "صورة", value: "12" },
    { title: "فيديو أداء", type: "فيديو", value: "04:20" },
    { title: "رابط محفظة", type: "رابط", value: "متاح" },
  ]
    .map(
      (item) => `
        <article>
          <span>${item.type}</span>
          <strong>${item.value}</strong>
          <p>${item.title}</p>
        </article>
      `,
    )
    .join("");
}

function renderAdmin() {
  const cards = [
    { title: "إدارة المستخدمين", value: practitioners.length + 1248, detail: "تفعيل، تعليق، وتعديل صلاحيات" },
    { title: "إدارة الفرص", value: opportunities.length, detail: "نشر، مراجعة، إغلاق" },
    { title: "المحتوى الأساسي", value: specialties.length + skills.length, detail: "تخصصات ومهارات وقوائم مرجعية" },
    { title: "الاشتراكات", value: plans.length, detail: "باقات وصلاحيات وصول" },
    { title: "الإحصائيات", value: applications.length, detail: "طلبات وقبول ورفض" },
  ];

  selectors.adminGrid.innerHTML = cards
    .map(
      (card) => `
        <article class="admin-card">
          <span>${card.title}</span>
          <strong>${card.value}</strong>
          <p>${card.detail}</p>
          <button class="ghost-button" type="button" data-admin-action="${card.title}">إدارة</button>
        </article>
      `,
    )
    .join("");
}

function renderPlans() {
  selectors.plansGrid.innerHTML = plans
    .map(
      (plan) => `
        <article class="plan-card ${selectedPlan.name === plan.name ? "selected" : ""}">
          <div>
            <span>${plan.name}</span>
            <strong>${formatCurrency(plan.price)}</strong>
          </div>
          <ul>${plan.permissions.map((permission) => `<li>${permission}</li>`).join("")}</ul>
          <button class="${selectedPlan.name === plan.name ? "primary-button" : "ghost-button"}" type="button" data-plan="${plan.name}">
            ${selectedPlan.name === plan.name ? "الباقة الحالية" : "اختيار الباقة"}
          </button>
        </article>
      `,
    )
    .join("");

  document.querySelector("#selectedPlanInput").value = selectedPlan.name;
  document.querySelector("#selectedAmountInput").value = formatCurrency(selectedPlan.price);
}

function renderAll() {
  renderStats();
  renderPermissions();
  renderTaxonomyControls();
  renderFilterOptions();
  renderOpportunities();
  renderPractitioners();
  renderTeams();
  renderApplications();
  renderMessages();
  renderPortfolio();
  renderAdmin();
  renderPlans();
}

function setAuthMode(mode) {
  activeAuthTab = mode;
  const labels = {
    signup: "إنشاء الحساب",
    login: "تسجيل الدخول",
    recover: "إرسال رابط الاستعادة",
    verify: "إرسال رمز التحقق",
  };
  document.querySelector("#authSubmitBtn").textContent = labels[mode];
  document.querySelector("[data-password-field]").hidden = mode === "recover" || mode === "verify";
  document.querySelectorAll("[data-auth-tab]").forEach((button) => button.classList.toggle("active", button.dataset.authTab === mode));
  renderPermissions();
}

document.querySelectorAll("[data-auth-tab]").forEach((button) => {
  button.addEventListener("click", () => setAuthMode(button.dataset.authTab));
});

document.querySelectorAll("[data-open-auth]").forEach((button) => {
  button.addEventListener("click", () => {
    setAuthMode(button.dataset.openAuth);
    document.querySelector("#accounts").scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

document.querySelector("#authForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = Object.fromEntries(new FormData(event.currentTarget));
  document.querySelector("#accountStatus").textContent = activeAuthTab === "verify" ? "تم التحقق" : "جلسة نشطة";
  document.querySelector("#sidebarName").textContent = form.fullName || "مستخدم مسرحي";
  document.querySelector("#sidebarRole").textContent = form.accountType || "ممارس مسرحي";
  showToast(document.querySelector("#authSubmitBtn").textContent + " بنجاح تجريبي.");
});

document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderOpportunities();
  });
});

document.querySelector("#globalSearch").addEventListener("input", (event) => {
  searchTerm = event.target.value;
  renderOpportunities();
  renderPractitioners();
  renderTeams();
  renderMessages();
});

["specialtyFilter", "cityFilter", "experienceFilter", "workTypeFilter"].forEach((id) => {
  document.querySelector(`#${id}`).addEventListener("change", (event) => {
    const key = id.replace("Filter", "");
    filters[key] = event.target.value;
    renderOpportunities();
    renderPractitioners();
  });
});

document.querySelector("#resetFiltersBtn").addEventListener("click", () => {
  filters = { specialty: "all", city: "all", experience: "all", workType: "all" };
  ["specialtyFilter", "cityFilter", "experienceFilter", "workTypeFilter"].forEach((id) => {
    document.querySelector(`#${id}`).value = "all";
  });
  renderOpportunities();
  renderPractitioners();
  showToast("تمت إعادة ضبط الفلاتر.");
});

document.querySelectorAll("[data-view], [data-view-button]").forEach((item) => {
  item.addEventListener("click", (event) => {
    const view = item.dataset.view || item.dataset.viewButton;
    const section = document.querySelector(`#${view}`);
    if (!section) return;
    document.querySelectorAll("[data-view]").forEach((navItem) => navItem.classList.remove("active"));
    document.querySelector(`[data-view="${view}"]`)?.classList.add("active");
    section.scrollIntoView({ behavior: "smooth", block: "start" });
    event.preventDefault();
  });
});

document.querySelector("#publishOpportunityBtn").addEventListener("click", () => {
  selectors.dialog.showModal();
});

document.querySelector("#createOpportunityBtn").addEventListener("click", (event) => {
  const title = document.querySelector("#newOpportunityTitle").value.trim();
  const type = document.querySelector("#newOpportunityType").value;
  const city = document.querySelector("#newOpportunityCity").value.trim() || "غير محدد";
  const workType = document.querySelector("#newOpportunityWorkType").value;
  const deadline = document.querySelector("#newOpportunityDeadline").value;
  const description = document.querySelector("#newOpportunityDescription").value.trim() || "فرصة جديدة بانتظار استكمال التفاصيل.";

  if (!title) {
    event.preventDefault();
    showToast("أدخل عنوان الفرصة أولاً.");
    return;
  }

  opportunities.unshift({
    title,
    type,
    city,
    workType,
    organization: "جهة جديدة",
    deadline,
    description,
    status: "مفتوحة",
    applicants: 0,
    tags: ["منشورة الآن", "بحاجة مراجعة"],
  });

  ["#newOpportunityTitle", "#newOpportunityCity", "#newOpportunityDeadline", "#newOpportunityDescription"].forEach((selector) => {
    document.querySelector(selector).value = "";
  });
  document.querySelector("#globalSearch").value = "";
  searchTerm = "";
  activeFilter = "all";
  document.querySelectorAll("[data-filter]").forEach((item) => item.classList.toggle("active", item.dataset.filter === "all"));
  renderStats();
  renderFilterOptions();
  renderOpportunities();
  renderAdmin();
  showToast("تم نشر الفرصة وإتاحتها لاستقبال الطلبات.");
});

selectors.opportunityList.addEventListener("click", (event) => {
  const applyButton = event.target.closest("[data-apply]");
  const manageButton = event.target.closest("[data-manage]");
  if (applyButton) {
    applications.unshift({
      id: Date.now(),
      applicant: "نورة الحربي",
      opportunity: applyButton.dataset.apply,
      status: "قيد المراجعة",
      submitted: new Date().toISOString().slice(0, 10),
    });
    renderStats();
    renderApplications();
    showToast(`تم استقبال طلبك على: ${applyButton.dataset.apply}`);
  }
  if (manageButton) {
    showToast(`تم فتح إدارة الفرصة: ${manageButton.dataset.manage}`);
  }
});

selectors.applicationList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-application-action]");
  if (!button) return;
  const application = applications.find((item) => item.id === Number(button.dataset.applicationId));
  application.status = button.dataset.applicationAction;
  renderStats();
  renderApplications();
  showToast(`تم تحديث الطلب إلى: ${application.status}`);
});

document.querySelector("#saveDraftBtn").addEventListener("click", () => {
  const form = new FormData(document.querySelector("#profileForm"));
  localStorage.setItem("mosrahiyoon-profile", JSON.stringify(Object.fromEntries(form)));
  showToast("تم حفظ الملف المهني محلياً.");
});

document.querySelector("#availableToggle").addEventListener("change", (event) => {
  document.querySelector("#availabilityLabel").textContent = event.target.checked ? "متاحة للتعاون" : "غير متاحة حالياً";
});

document.querySelector("#addSpecialtyBtn").addEventListener("click", () => {
  const input = document.querySelector("#newSpecialtyInput");
  const value = input.value.trim();
  if (!value || specialties.includes(value)) return showToast("أدخل تخصصاً جديداً غير مكرر.");
  specialties.push(value);
  input.value = "";
  renderTaxonomyControls();
  showToast("تمت إضافة التخصص.");
});

document.querySelector("#addSkillBtn").addEventListener("click", () => {
  const input = document.querySelector("#newSkillInput");
  const value = input.value.trim();
  if (!value || skills.includes(value)) return showToast("أدخل مهارة جديدة غير مكررة.");
  skills.push(value);
  input.value = "";
  renderTaxonomyControls();
  showToast("تمت إضافة المهارة.");
});

selectors.plansGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-plan]");
  if (!button) return;
  selectedPlan = plans.find((plan) => plan.name === button.dataset.plan);
  renderPlans();
  showToast(`تم اختيار ${selectedPlan.name}.`);
});

document.querySelector("#paymentForm").addEventListener("submit", (event) => {
  event.preventDefault();
  showToast(selectedPlan.price === 0 ? "تم تفعيل العضوية المجانية." : `تم إنشاء عملية دفع تجريبية عبر HyperPay بمبلغ ${formatCurrency(selectedPlan.price)}.`);
});

selectors.adminGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-admin-action]");
  if (!button) return;
  showToast(`تم فتح وحدة ${button.dataset.adminAction}.`);
});

setAuthMode("signup");
renderAll();
