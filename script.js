document.addEventListener("DOMContentLoaded", () => {
  // =========================================================================
  // PART A: TEACHER PORTAL & MARKSHEET MODULE (ISOLATED STORAGE & LOGIC)
  // =========================================================================
  const STORAGE_KEY = "saved_student_marksheets_v1";
  const TEACHER_NAME_KEY = "active_portal_teacher_name";

  const TEACHER_THOUGHTS = [
    {
      quote: "A good teacher can inspire hope, ignite the imagination, and instill a love of learning.",
      author: "Brad Henry"
    },
    {
      quote: "Teaching is the one profession that creates all other professions.",
      author: "Unknown"
    },
    {
      quote: "Every child deserves a champion—an adult who will never give up on them and insists they become the best they can possibly be.",
      author: "Rita Pierson"
    },
    {
      quote: "The influence of a great teacher can never be erased; the seeds you plant today bloom for a lifetime.",
      author: "Educator's Proverb"
    },
    {
      quote: "One book, one pen, one child, and one teacher can change the world.",
      author: "Malala Yousafzai"
    },
    {
      quote: "Your patience, kindness, and encouragement today are building someone's brightest tomorrow.",
      author: "Daily Inspiration"
    }
  ];

  // Stage 0: Full-Screen Welcome & Greeting Elements
  const welcomeScreen = document.getElementById("welcome-screen");
  const liveClockChip = document.getElementById("liveClockChip");
  const welcomeThemeBtn = document.getElementById("welcomeThemeBtn");
  const liveTimePeriodBadge = document.getElementById("liveTimePeriodBadge");
  const teacherEntryCard = document.getElementById("teacher-entry-card");
  const teacherWelcomeForm = document.getElementById("teacher-welcome-form");
  const welcomeTeacherInput = document.getElementById("welcomeTeacherInput");

  const greetingBannerCard = document.getElementById("greeting-banner-card");
  const greetingIcon = document.getElementById("greetingIcon");
  const greetingTimeTag = document.getElementById("greetingTimeTag");
  const greetingHeadline = document.getElementById("greetingHeadline");
  const greetingSubtext = document.getElementById("greetingSubtext");
  const motivationalQuoteText = document.getElementById("motivationalQuoteText");
  const motivationalQuoteAuthor = document.getElementById("motivationalQuoteAuthor");
  const nextQuoteBtn = document.getElementById("nextQuoteBtn");
  const enterAppNowBtn = document.getElementById("enterAppNowBtn");

  const mainAppInterface = document.getElementById("main-app-interface");
  const headerGreetingPill = document.getElementById("headerGreetingPill");
  const switchTeacherBtn = document.getElementById("switchTeacherBtn");

  let activeTeacherName = "";
  let currentQuoteIndex = Math.floor(Math.random() * TEACHER_THOUGHTS.length);

  // Dashboard & Module Navigation Elements
  const portalTitle = document.getElementById("portalTitle");
  const portalSubtitle = document.getElementById("portalSubtitle");
  const homeNavBtn = document.getElementById("homeNavBtn");
  const themeToggleBtn = document.getElementById("themeToggleBtn");

  const homeDashboard = document.getElementById("home-dashboard");
  const openAttendanceBtn = document.getElementById("openAttendanceBtn");
  const openMarksheetBtn = document.getElementById("openMarksheetBtn");
  const openSavedBtn = document.getElementById("openSavedBtn");
  const savedCountBadge = document.getElementById("savedCountBadge");

  const attendanceSection = document.getElementById("attendance-section");

  const savedSection = document.getElementById("saved-section");
  const savedSearchInput = document.getElementById("savedSearchInput");
  const savedListContainer = document.getElementById("saved-list-container");
  const newFromSavedBtn = document.getElementById("newFromSavedBtn");

  const marksheetModule = document.getElementById("marksheet-module");

  // Stage 1 Marksheet Elements
  const teacherNameFormInput = document.getElementById("teacherName");
  const totalDaysInput = document.getElementById("totalDays");
  const presentDaysInput = document.getElementById("presentDays");
  const attendancePercentInput = document.getElementById("attendancePercent");
  const attendanceError = document.getElementById("attendance-error");

  const subjectCountSelect = document.getElementById("subjectCount");
  const subjectsContainer = document.getElementById("subjects-container");

  const form = document.getElementById("marksheet-form");
  const formSection = document.getElementById("form-section");
  const marksheetPreview = document.getElementById("marksheet-preview");
  const resetBtn = document.getElementById("resetBtn");

  // Stage 2 & 3 Customizer & Navigation Elements
  const customizerPanel = document.getElementById("customizer-panel");
  const finalStatusBanner = document.getElementById("final-status-banner");
  const savedRecordFilename = document.getElementById("saved-record-filename");

  const backToSavedListBtn = document.getElementById("backToSavedListBtn");
  const backToMarksBtn = document.getElementById("backToMarksBtn");
  const backToCustomizeBtn = document.getElementById("backToCustomizeBtn");
  const saveMarksheetBtn = document.getElementById("saveMarksheetBtn");
  const createNewMarksheetBtn = document.getElementById("createNewMarksheetBtn");
  const finalizeMarksheetBtn = document.getElementById("finalizeMarksheetBtn");
  const printFinalBtn = document.getElementById("printFinalBtn");

  const customSchoolName = document.getElementById("customSchoolName");
  const customSchoolLogo = document.getElementById("customSchoolLogo");
  const customRemarks = document.getElementById("customRemarks");
  const outSchoolLogo = document.getElementById("out-schoolLogo");

  // Signature Upload & Auto Background Eraser Elements
  const teacherSigUpload = document.getElementById("teacherSigUpload");
  const principalSigUpload = document.getElementById("principalSigUpload");
  const sigEraseThreshold = document.getElementById("sigEraseThreshold");
  const outTeacherSigImg = document.getElementById("out-teacherSigImg");
  const outPrincipalSigImg = document.getElementById("out-principalSigImg");

  let rawTeacherSigFile = null;
  let rawPrincipalSigFile = null;
  let currentMarksheetData = null;
  let editingRecordId = null;

  const sheetBgColor = document.getElementById("sheetBgColor");
  const sheetBgPreset = document.getElementById("sheetBgPreset");
  const sheetAccentColor = document.getElementById("sheetAccentColor");
  const sheetAccentPreset = document.getElementById("sheetAccentPreset");
  const sheetFontFamily = document.getElementById("sheetFontFamily");

  // Time-of-Day Greeting Helper
  function getTimeGreetingDetails() {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) {
      return {
        period: "Good Morning",
        sessionTag: "MORNING SESSION",
        themeClass: "warm-morning",
        icon: "🌅",
        subtext: "Wishing you a bright, warm, and joyful morning in the classroom!"
      };
    } else if (hour >= 12 && hour < 17) {
      return {
        period: "Good Afternoon",
        sessionTag: "AFTERNOON SESSION",
        themeClass: "warm-afternoon",
        icon: "☀️",
        subtext: "Hope your afternoon is filled with energy, smiles, and great progress!"
      };
    } else {
      return {
        period: "Good Evening",
        sessionTag: "EVENING SESSION",
        themeClass: "warm-evening",
        icon: "🌇",
        subtext: "Wishing you a peaceful and fulfilling evening as you wrap up your day!"
      };
    }
  }

  function applyWarmWelcomeBackground(themeClass) {
    welcomeScreen.classList.remove("warm-bg-default", "warm-morning", "warm-afternoon", "warm-evening");
    welcomeScreen.classList.add(themeClass);
  }

  function renderQuote(index) {
    const item = TEACHER_THOUGHTS[index % TEACHER_THOUGHTS.length];
    motivationalQuoteText.textContent = `"${item.quote}"`;
    motivationalQuoteAuthor.textContent = `— ${item.author}`;
  }

  nextQuoteBtn.addEventListener("click", () => {
    currentQuoteIndex = (currentQuoteIndex + 1) % TEACHER_THOUGHTS.length;
    renderQuote(currentQuoteIndex);
  });

  function updateLiveClockChip() {
    const now = new Date();
    const dateStr = now.toLocaleDateString(undefined, {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric"
    });
    const timeStr = now.toLocaleTimeString(undefined, {
      hour: "2-digit",
      minute: "2-digit"
    });
    liveClockChip.textContent = `${dateStr} • ${timeStr}`;
  }

  updateLiveClockChip();
  setInterval(updateLiveClockChip, 15000);

  const initialGreeting = getTimeGreetingDetails();
  applyWarmWelcomeBackground(initialGreeting.themeClass);
  liveTimePeriodBadge.textContent = `${initialGreeting.icon} ${initialGreeting.period} • Educator Portal`;
  renderQuote(currentQuoteIndex);

  const lastStoredTeacher = localStorage.getItem(TEACHER_NAME_KEY);
  if (lastStoredTeacher) {
    welcomeTeacherInput.value = lastStoredTeacher;
  }

  teacherWelcomeForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const enteredName = welcomeTeacherInput.value.trim();
    if (!enteredName) return;

    activeTeacherName = enteredName;
    localStorage.setItem(TEACHER_NAME_KEY, activeTeacherName);

    const greetingInfo = getTimeGreetingDetails();
    applyWarmWelcomeBackground(greetingInfo.themeClass);

    greetingIcon.textContent = greetingInfo.icon;
    greetingTimeTag.textContent = greetingInfo.sessionTag;
    greetingHeadline.textContent = `${greetingInfo.period}, ${activeTeacherName}!`;
    greetingSubtext.textContent = greetingInfo.subtext;

    teacherEntryCard.classList.add("hidden");
    greetingBannerCard.classList.remove("hidden");
  });

  enterAppNowBtn.addEventListener("click", () => {
    const greetingInfo = getTimeGreetingDetails();
    headerGreetingPill.textContent = `${greetingInfo.icon} ${greetingInfo.period}, ${activeTeacherName}`;
    teacherNameFormInput.value = activeTeacherName;

    welcomeScreen.classList.add("hidden");
    mainAppInterface.classList.remove("hidden");
    showDashboard();
  });

  switchTeacherBtn.addEventListener("click", () => {
    mainAppInterface.classList.add("hidden");
    welcomeScreen.classList.remove("hidden");
    greetingBannerCard.classList.add("hidden");
    teacherEntryCard.classList.remove("hidden");
    welcomeTeacherInput.focus();
  });

  // Unified Dark / Light Mode Toggle
  function applyTheme(isDark) {
    document.body.classList.toggle("dark-mode", isDark);
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    const label = isDark ? "Light Mode" : "Dark Mode";
    if (themeToggleBtn) themeToggleBtn.textContent = label;
    if (welcomeThemeBtn) welcomeThemeBtn.textContent = label;
    localStorage.setItem("marksheet_dark_mode", isDark ? "1" : "0");
  }

  applyTheme(localStorage.getItem("marksheet_dark_mode") === "1");

  function toggleTheme() {
    applyTheme(!document.body.classList.contains("dark-mode"));
  }

  if (themeToggleBtn) themeToggleBtn.addEventListener("click", toggleTheme);
  if (welcomeThemeBtn) welcomeThemeBtn.addEventListener("click", toggleTheme);

  // Marksheet Storage Helpers
  function getSavedMarksheets() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  }

  function setSavedMarksheets(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    updateSavedBadge();
  }

  function updateSavedBadge() {
    savedCountBadge.textContent = getSavedMarksheets().length;
  }

  updateSavedBadge();

  // Screen Router Functions
  function showDashboard() {
    homeDashboard.classList.remove("hidden");
    attendanceSection.classList.add("hidden");
    savedSection.classList.add("hidden");
    marksheetModule.classList.add("hidden");
    homeNavBtn.classList.add("hidden");

    portalTitle.textContent = "Teacher Academic Portal";
    portalSubtitle.textContent = "Select a module below to manage attendance, create marksheets, or view saved records.";
    updateSavedBadge();
  }

  function showAttendance() {
    homeDashboard.classList.add("hidden");
    attendanceSection.classList.remove("hidden");
    savedSection.classList.add("hidden");
    marksheetModule.classList.add("hidden");
    homeNavBtn.classList.remove("hidden");

    portalTitle.textContent = "Attendance Module";
    portalSubtitle.textContent = "Independent daily student attendance register, parent alerts & monthly reports.";
  }

  function showSavedMarksheets() {
    homeDashboard.classList.add("hidden");
    attendanceSection.classList.add("hidden");
    savedSection.classList.remove("hidden");
    marksheetModule.classList.add("hidden");
    homeNavBtn.classList.remove("hidden");

    portalTitle.textContent = "Saved Marksheets";
    portalSubtitle.textContent = "Browse, open, edit, print, or manage saved student report cards.";
    renderSavedMarksheetsList(savedSearchInput.value);
  }

  function showMarksheet(startFresh = false) {
    homeDashboard.classList.add("hidden");
    attendanceSection.classList.add("hidden");
    savedSection.classList.add("hidden");
    marksheetModule.classList.remove("hidden");
    homeNavBtn.classList.remove("hidden");

    portalTitle.textContent = "Smart Marksheet Generator";
    portalSubtitle.textContent = "Enter student details and marks, customize branding, and save official report cards.";

    if (!teacherNameFormInput.value.trim() && activeTeacherName) {
      teacherNameFormInput.value = activeTeacherName;
    }

    if (startFresh) {
      startNewStudentEntry();
    } else {
      formSection.classList.remove("hidden");
      marksheetPreview.classList.add("hidden");
    }
  }

  openAttendanceBtn.addEventListener("click", showAttendance);
  openMarksheetBtn.addEventListener("click", () => showMarksheet(false));
  openSavedBtn.addEventListener("click", showSavedMarksheets);
  homeNavBtn.addEventListener("click", showDashboard);
  newFromSavedBtn.addEventListener("click", () => showMarksheet(true));

  // Automatic Signature Background Eraser
  function processSignatureWithTransparentBg(file, targetImgElement) {
    if (!file) {
      targetImgElement.src = "";
      targetImgElement.classList.add("hidden");
      return;
    }

    const threshold = parseInt(sigEraseThreshold.value, 10) || 200;
    const reader = new FileReader();

    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        canvas.width = img.width;
        canvas.height = img.height;

        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];

          const brightness = 0.299 * r + 0.587 * g + 0.114 * b;

          if (brightness >= threshold) {
            data[i + 3] = 0;
          } else if (brightness >= threshold - 25) {
            const alphaRatio = (threshold - brightness) / 25;
            data[i + 3] = Math.round(data[i + 3] * alphaRatio);
          }
        }

        ctx.putImageData(imageData, 0, 0);
        targetImgElement.src = canvas.toDataURL("image/png");
        targetImgElement.classList.remove("hidden");
      };
      img.src = event.target.result;
    };

    reader.readAsDataURL(file);
  }

  teacherSigUpload.addEventListener("change", (e) => {
    rawTeacherSigFile = e.target.files[0] || null;
    processSignatureWithTransparentBg(rawTeacherSigFile, outTeacherSigImg);
  });

  principalSigUpload.addEventListener("change", (e) => {
    rawPrincipalSigFile = e.target.files[0] || null;
    processSignatureWithTransparentBg(rawPrincipalSigFile, outPrincipalSigImg);
  });

  sigEraseThreshold.addEventListener("change", () => {
    if (rawTeacherSigFile) {
      processSignatureWithTransparentBg(rawTeacherSigFile, outTeacherSigImg);
    }
    if (rawPrincipalSigFile) {
      processSignatureWithTransparentBg(rawPrincipalSigFile, outPrincipalSigImg);
    }
  });

  // Live Customizer Listeners (Stage 2)
  customSchoolName.addEventListener("input", () => {
    document.getElementById("out-schoolName").textContent =
      customSchoolName.value.trim() || "SCHOOL NAME";
  });

  customSchoolLogo.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) {
      outSchoolLogo.src = "";
      outSchoolLogo.classList.add("hidden");
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      outSchoolLogo.src = event.target.result;
      outSchoolLogo.classList.remove("hidden");
    };
    reader.readAsDataURL(file);
  });

  customRemarks.addEventListener("input", () => {
    document.getElementById("out-teacherRemarks").textContent =
      customRemarks.value.trim() || "Good progress.";
  });

  function updateSheetBg(color) {
    sheetBgColor.value = color;
    document.documentElement.style.setProperty("--sheet-bg", color);
  }

  sheetBgColor.addEventListener("input", (e) => updateSheetBg(e.target.value));
  sheetBgPreset.addEventListener("change", (e) => updateSheetBg(e.target.value));

  function updateSheetAccent(color) {
    sheetAccentColor.value = color;
    document.documentElement.style.setProperty("--sheet-accent", color);
  }

  sheetAccentColor.addEventListener("input", (e) => updateSheetAccent(e.target.value));
  sheetAccentPreset.addEventListener("change", (e) => updateSheetAccent(e.target.value));

  sheetFontFamily.addEventListener("change", (e) => {
    document.documentElement.style.setProperty("--sheet-font", e.target.value);
  });

  // Automatic Attendance Calculation inside Marksheet Form
  function calculateAttendance() {
    const total = parseFloat(totalDaysInput.value);
    const present = parseFloat(presentDaysInput.value);

    if (isNaN(total) || total <= 0 || isNaN(present) || present < 0) {
      attendancePercentInput.value = "0.00%";
      attendanceError.classList.add("hidden");
      return;
    }

    if (present > total) {
      attendanceError.classList.remove("hidden");
      attendancePercentInput.value = "Invalid";
    } else {
      attendanceError.classList.add("hidden");
      const percentage = ((present / total) * 100).toFixed(2);
      attendancePercentInput.value = `${percentage}%`;
    }
  }

  totalDaysInput.addEventListener("input", calculateAttendance);
  presentDaysInput.addEventListener("input", calculateAttendance);

  // Dynamic Subject Row Generator
  function renderSubjectInputs(count) {
    subjectsContainer.innerHTML = "";

    for (let i = 1; i <= count; i++) {
      const row = document.createElement("div");
      row.className = "subject-row";
      row.innerHTML = `
        <div class="subject-row-top">
          <div class="form-group">
            <label for="subName_${i}">Subject ${i} Name</label>
            <input type="text" id="subName_${i}" placeholder="e.g., Mathematics" required />
          </div>
          <div class="form-group">
            <label for="theoryMax_${i}">Theory Total Marks</label>
            <input type="number" id="theoryMax_${i}" min="1" value="100" required />
          </div>
          <div class="form-group">
            <label for="theoryObt_${i}">Theory Marks Obtained</label>
            <input type="number" id="theoryObt_${i}" min="0" placeholder="Marks" required />
          </div>
          <div class="practical-toggle">
            <input type="checkbox" id="hasPractical_${i}" data-index="${i}" />
            <label for="hasPractical_${i}">Is Practical?</label>
          </div>
        </div>

        <div id="practicalBox_${i}" class="practical-box hidden">
          <div class="form-group">
            <label for="pracMax_${i}">Practical Total Marks</label>
            <input type="number" id="pracMax_${i}" min="1" value="20" />
          </div>
          <div class="form-group">
            <label for="pracObt_${i}">Practical Marks Obtained</label>
            <input type="number" id="pracObt_${i}" min="0" placeholder="Practical Marks" />
          </div>
        </div>
      `;

      subjectsContainer.appendChild(row);

      const checkbox = row.querySelector(`#hasPractical_${i}`);
      const pracBox = row.querySelector(`#practicalBox_${i}`);
      const pracMax = row.querySelector(`#pracMax_${i}`);
      const pracObt = row.querySelector(`#pracObt_${i}`);

      checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
          pracBox.classList.remove("hidden");
          pracMax.required = true;
          pracObt.required = true;
        } else {
          pracBox.classList.add("hidden");
          pracMax.required = false;
          pracObt.required = false;
          pracObt.value = "";
        }
      });
    }
  }

  renderSubjectInputs(parseInt(subjectCountSelect.value, 10));
  subjectCountSelect.addEventListener("change", (e) => {
    renderSubjectInputs(parseInt(e.target.value, 10));
  });

  function getGrade(percentage) {
    if (percentage >= 90) return "A+";
    if (percentage >= 80) return "A";
    if (percentage >= 70) return "B+";
    if (percentage >= 60) return "B";
    if (percentage >= 50) return "C";
    if (percentage >= 35) return "D";
    return "F";
  }

  function populateFormForEditing(record) {
    editingRecordId = record.id;
    currentMarksheetData = { ...record };

    teacherNameFormInput.value = record.teacherName || "";
    document.getElementById("standard").value = record.standard || "";
    document.getElementById("division").value = record.division || "";
    document.getElementById("academicYear").value = record.academicYear || "2026 - 2027";
    document.getElementById("examTerm").value = record.examTerm || "";

    document.getElementById("studentName").value = record.studentName || "";
    document.getElementById("rollNo").value = record.rollNo || "";
    document.getElementById("grNo").value = record.grNo || "";
    document.getElementById("dob").value = record.dob || "";
    document.getElementById("gender").value = record.gender || "Male";
    document.getElementById("motherName").value = record.motherName || "";
    document.getElementById("fatherName").value = record.fatherName || "";
    document.getElementById("address").value = record.address || "";

    totalDaysInput.value = record.totalDays ?? "";
    presentDaysInput.value = record.presentDays ?? "";
    calculateAttendance();

    const subjects = Array.isArray(record.subjects) ? record.subjects : [];
    const subCount = subjects.length > 0 ? subjects.length : 4;
    subjectCountSelect.value = String(subCount);
    renderSubjectInputs(subCount);

    subjects.forEach((sub, idx) => {
      const num = idx + 1;
      const nameInput = document.getElementById(`subName_${num}`);
      const thMaxInput = document.getElementById(`theoryMax_${num}`);
      const thObtInput = document.getElementById(`theoryObt_${num}`);
      const hasPracCheck = document.getElementById(`hasPractical_${num}`);
      const pracBox = document.getElementById(`practicalBox_${num}`);
      const pracMaxInput = document.getElementById(`pracMax_${num}`);
      const pracObtInput = document.getElementById(`pracObt_${num}`);

      if (nameInput) nameInput.value = sub.name || "";
      if (thMaxInput) thMaxInput.value = sub.theoryMax ?? 100;
      if (thObtInput) thObtInput.value = sub.theoryObt ?? "";

      if (hasPracCheck && sub.hasPractical) {
        hasPracCheck.checked = true;
        pracBox.classList.remove("hidden");
        pracMaxInput.required = true;
        pracObtInput.required = true;
        pracMaxInput.value = sub.pracMax ?? 20;
        pracObtInput.value = sub.pracObt ?? "";
      }
    });

    customSchoolName.value = record.schoolName || "Ramji Assar Vidyalaya";
    customRemarks.value = record.remarks || "";
    rawTeacherSigFile = null;
    rawPrincipalSigFile = null;
    customSchoolLogo.value = "";
    teacherSigUpload.value = "";
    principalSigUpload.value = "";

    if (record.schoolLogo) {
      outSchoolLogo.src = record.schoolLogo;
      outSchoolLogo.classList.remove("hidden");
    } else {
      outSchoolLogo.src = "";
      outSchoolLogo.classList.add("hidden");
    }

    if (record.teacherSig) {
      outTeacherSigImg.src = record.teacherSig;
      outTeacherSigImg.classList.remove("hidden");
    } else {
      outTeacherSigImg.src = "";
      outTeacherSigImg.classList.add("hidden");
    }

    if (record.principalSig) {
      outPrincipalSigImg.src = record.principalSig;
      outPrincipalSigImg.classList.remove("hidden");
    } else {
      outPrincipalSigImg.src = "";
      outPrincipalSigImg.classList.add("hidden");
    }

    if (record.sheetBg) updateSheetBg(record.sheetBg);
    if (record.sheetAccent) updateSheetAccent(record.sheetAccent);
    if (record.sheetFont) {
      sheetFontFamily.value = record.sheetFont;
      document.documentElement.style.setProperty("--sheet-font", record.sheetFont);
    }

    savedSection.classList.add("hidden");
    attendanceSection.classList.add("hidden");
    homeDashboard.classList.add("hidden");
    marksheetModule.classList.remove("hidden");
    homeNavBtn.classList.remove("hidden");

    formSection.classList.remove("hidden");
    marksheetPreview.classList.add("hidden");

    portalTitle.textContent = "Edit Saved Marksheet";
    portalSubtitle.textContent = `Editing record: ${record.fileName}`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderMarksheetSheet(data) {
    document.getElementById("out-schoolName").textContent = data.schoolName || "SCHOOL NAME";
    document.getElementById("out-academicYear").textContent = data.academicYear;
    document.getElementById("out-examTerm").textContent = data.examTerm.toUpperCase();
    document.getElementById("out-teacherName").textContent = data.teacherName;
    document.getElementById("out-sigTeacher").textContent = data.teacherName;
    document.getElementById("out-stdDiv").textContent = `${data.standard} - ${data.division}`;

    document.getElementById("out-studentName").textContent = data.studentName;
    document.getElementById("out-rollNo").textContent = data.rollNo;
    document.getElementById("out-grNo").textContent = data.grNo || "N/A";
    document.getElementById("out-dob").textContent = data.dob;
    document.getElementById("out-gender").textContent = data.gender;
    document.getElementById("out-fatherName").textContent = data.fatherName || "N/A";
    document.getElementById("out-motherName").textContent = data.motherName || "N/A";
    document.getElementById("out-address").textContent = data.address || "N/A";

    document.getElementById("out-totalDays").textContent = data.totalDays;
    document.getElementById("out-presentDays").textContent = data.presentDays;
    document.getElementById("out-attendancePercent").textContent = data.attendancePercent;

    if (data.schoolLogo) {
      outSchoolLogo.src = data.schoolLogo;
      outSchoolLogo.classList.remove("hidden");
    } else {
      outSchoolLogo.src = "";
      outSchoolLogo.classList.add("hidden");
    }

    if (data.teacherSig) {
      outTeacherSigImg.src = data.teacherSig;
      outTeacherSigImg.classList.remove("hidden");
    } else {
      outTeacherSigImg.src = "";
      outTeacherSigImg.classList.add("hidden");
    }

    if (data.principalSig) {
      outPrincipalSigImg.src = data.principalSig;
      outPrincipalSigImg.classList.remove("hidden");
    } else {
      outPrincipalSigImg.src = "";
      outPrincipalSigImg.classList.add("hidden");
    }

    document.getElementById("out-teacherRemarks").textContent = data.remarks || "Good progress.";

    if (data.sheetBg) updateSheetBg(data.sheetBg);
    if (data.sheetAccent) updateSheetAccent(data.sheetAccent);
    if (data.sheetFont) {
      sheetFontFamily.value = data.sheetFont;
      document.documentElement.style.setProperty("--sheet-font", data.sheetFont);
    }

    const marksBody = document.getElementById("out-marks-body");
    marksBody.innerHTML = "";
    data.subjects.forEach((sub, idx) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${idx + 1}</td>
        <td>${sub.name}</td>
        <td>${sub.theoryMax}</td>
        <td>${sub.theoryObt}</td>
        <td>${sub.hasPractical ? sub.pracMax : "-"}</td>
        <td>${sub.hasPractical ? sub.pracObt : "-"}</td>
        <td><strong>${sub.totalMax}</strong></td>
        <td><strong>${sub.totalObt}</strong></td>
        <td><strong>${sub.grade}</strong></td>
      `;
      marksBody.appendChild(tr);
    });

    document.getElementById("out-grandMax").innerHTML = `<strong>${data.grandMax}</strong>`;
    document.getElementById("out-grandObt").innerHTML = `<strong>${data.grandObtained}</strong>`;
    document.getElementById("out-overallGrade").innerHTML = `<strong>${data.finalGrade}</strong>`;

    document.getElementById("out-percentage").textContent = `${data.overallPercent}%`;
    document.getElementById("out-finalGrade").textContent = data.finalGrade;
    document.getElementById("out-resultStatus").textContent = data.status;
    document.getElementById("out-resultStatus").style.color = data.status === "PASS" ? "#15803d" : "#b91c1c";
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const totalDays = parseFloat(totalDaysInput.value);
    const presentDays = parseFloat(presentDaysInput.value);
    if (presentDays > totalDays) {
      alert("Please fix the attendance error: Present days cannot exceed total days.");
      return;
    }

    const count = parseInt(subjectCountSelect.value, 10);
    const subjectsList = [];
    let grandMax = 0;
    let grandObtained = 0;
    let hasFailedSubject = false;

    for (let i = 1; i <= count; i++) {
      const subName = document.getElementById(`subName_${i}`).value.trim();
      const theoryMax = parseFloat(document.getElementById(`theoryMax_${i}`).value) || 0;
      const theoryObt = parseFloat(document.getElementById(`theoryObt_${i}`).value) || 0;
      const hasPractical = document.getElementById(`hasPractical_${i}`).checked;

      if (theoryObt > theoryMax) {
        alert(`Error in ${subName}: Theory marks obtained cannot exceed total marks.`);
        return;
      }

      let pracMax = 0;
      let pracObt = 0;

      if (hasPractical) {
        pracMax = parseFloat(document.getElementById(`pracMax_${i}`).value) || 0;
        pracObt = parseFloat(document.getElementById(`pracObt_${i}`).value) || 0;

        if (pracObt > pracMax) {
          alert(`Error in ${subName}: Practical marks obtained cannot exceed practical total marks.`);
          return;
        }
      }

      const subTotalMax = theoryMax + pracMax;
      const subTotalObt = theoryObt + pracObt;
      const subPercent = subTotalMax > 0 ? (subTotalObt / subTotalMax) * 100 : 0;
      const subGrade = getGrade(subPercent);

      if (subPercent < 35) hasFailedSubject = true;

      grandMax += subTotalMax;
      grandObtained += subTotalObt;

      subjectsList.push({
        name: subName,
        theoryMax,
        theoryObt,
        hasPractical,
        pracMax,
        pracObt,
        totalMax: subTotalMax,
        totalObt: subTotalObt,
        grade: subGrade
      });
    }

    const overallPercent = grandMax > 0 ? ((grandObtained / grandMax) * 100).toFixed(2) : "0.00";
    const finalGrade = getGrade(parseFloat(overallPercent));
    const status = hasFailedSubject || parseFloat(overallPercent) < 35 ? "FAIL" : "PASS";

    const studentName = document.getElementById("studentName").value.trim();
    const rollNo = document.getElementById("rollNo").value.trim();
    const standard = document.getElementById("standard").value.trim();
    const division = document.getElementById("division").value.trim();

    const formattedName = studentName.replace(/\s+/g, "_");
    const defaultFileName = `${formattedName}_${rollNo}_${standard}/${division}`;

    currentMarksheetData = {
      id: editingRecordId || Date.now().toString(),
      fileName: defaultFileName,
      savedAt: new Date().toLocaleString(),
      schoolName: customSchoolName.value.trim() || "SCHOOL NAME",
      academicYear: document.getElementById("academicYear").value.trim(),
      examTerm: document.getElementById("examTerm").value.trim(),
      teacherName: teacherNameFormInput.value.trim(),
      standard,
      division,
      studentName,
      rollNo,
      grNo: document.getElementById("grNo").value.trim(),
      dob: document.getElementById("dob").value,
      gender: document.getElementById("gender").value,
      fatherName: document.getElementById("fatherName").value.trim(),
      motherName: document.getElementById("motherName").value.trim(),
      address: document.getElementById("address").value.trim(),
      totalDays,
      presentDays,
      attendancePercent: attendancePercentInput.value,
      subjects: subjectsList,
      grandMax,
      grandObtained,
      overallPercent,
      finalGrade,
      status,
      remarks: customRemarks.value.trim() || "Good progress.",
      schoolLogo: outSchoolLogo.classList.contains("hidden") ? "" : outSchoolLogo.src,
      teacherSig: outTeacherSigImg.classList.contains("hidden") ? "" : outTeacherSigImg.src,
      principalSig: outPrincipalSigImg.classList.contains("hidden") ? "" : outPrincipalSigImg.src,
      sheetBg: sheetBgColor.value,
      sheetAccent: sheetAccentColor.value,
      sheetFont: sheetFontFamily.value
    };

    renderMarksheetSheet(currentMarksheetData);

    formSection.classList.add("hidden");
    marksheetPreview.classList.remove("hidden");
    customizerPanel.classList.remove("hidden");
    finalStatusBanner.classList.add("hidden");

    backToSavedListBtn.classList.add("hidden");
    backToMarksBtn.classList.remove("hidden");
    backToCustomizeBtn.classList.add("hidden");
    saveMarksheetBtn.classList.add("hidden");
    createNewMarksheetBtn.classList.add("hidden");
    printFinalBtn.classList.add("hidden");

    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  function saveCurrentMarksheetToStorage() {
    if (!currentMarksheetData) return;

    currentMarksheetData.schoolName = customSchoolName.value.trim() || "SCHOOL NAME";
    currentMarksheetData.remarks = customRemarks.value.trim() || "Good progress.";
    currentMarksheetData.schoolLogo = outSchoolLogo.classList.contains("hidden") ? "" : outSchoolLogo.src;
    currentMarksheetData.teacherSig = outTeacherSigImg.classList.contains("hidden") ? "" : outTeacherSigImg.src;
    currentMarksheetData.principalSig = outPrincipalSigImg.classList.contains("hidden") ? "" : outPrincipalSigImg.src;
    currentMarksheetData.sheetBg = sheetBgColor.value;
    currentMarksheetData.sheetAccent = sheetAccentColor.value;
    currentMarksheetData.sheetFont = sheetFontFamily.value;
    currentMarksheetData.savedAt = new Date().toLocaleString();

    const list = getSavedMarksheets();
    let existingIndex = -1;

    if (editingRecordId) {
      existingIndex = list.findIndex((item) => item.id === editingRecordId);
    }
    if (existingIndex === -1) {
      existingIndex = list.findIndex((item) => item.fileName === currentMarksheetData.fileName);
    }

    if (existingIndex >= 0) {
      list[existingIndex] = { ...currentMarksheetData };
    } else {
      list.unshift({ ...currentMarksheetData });
    }

    editingRecordId = currentMarksheetData.id;
    setSavedMarksheets(list);
    savedRecordFilename.textContent = currentMarksheetData.fileName;
  }

  finalizeMarksheetBtn.addEventListener("click", () => {
    saveCurrentMarksheetToStorage();

    customizerPanel.classList.add("hidden");
    finalStatusBanner.classList.remove("hidden");

    backToSavedListBtn.classList.add("hidden");
    backToMarksBtn.classList.remove("hidden");
    backToCustomizeBtn.classList.remove("hidden");
    saveMarksheetBtn.classList.remove("hidden");
    createNewMarksheetBtn.classList.remove("hidden");
    printFinalBtn.classList.remove("hidden");

    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  saveMarksheetBtn.addEventListener("click", () => {
    saveCurrentMarksheetToStorage();
    alert(`Marksheet saved as: ${currentMarksheetData.fileName}`);
  });

  function startNewStudentEntry() {
    editingRecordId = null;
    currentMarksheetData = null;

    document.getElementById("studentName").value = "";
    document.getElementById("rollNo").value = "";
    document.getElementById("grNo").value = "";
    document.getElementById("dob").value = "";
    document.getElementById("motherName").value = "";
    document.getElementById("fatherName").value = "";
    document.getElementById("address").value = "";
    presentDaysInput.value = "";
    attendancePercentInput.value = "0.00%";
    attendanceError.classList.add("hidden");
    customRemarks.value = "";

    const count = parseInt(subjectCountSelect.value, 10);
    for (let i = 1; i <= count; i++) {
      const theoryObt = document.getElementById(`theoryObt_${i}`);
      const pracObt = document.getElementById(`pracObt_${i}`);
      if (theoryObt) theoryObt.value = "";
      if (pracObt) pracObt.value = "";
    }

    portalTitle.textContent = "Smart Marksheet Generator";
    portalSubtitle.textContent = "Enter student details and marks, customize branding, and save official report cards.";

    marksheetPreview.classList.add("hidden");
    formSection.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  createNewMarksheetBtn.addEventListener("click", startNewStudentEntry);

  backToCustomizeBtn.addEventListener("click", () => {
    customizerPanel.classList.remove("hidden");
    finalStatusBanner.classList.add("hidden");
    backToCustomizeBtn.classList.add("hidden");
    saveMarksheetBtn.classList.add("hidden");
    createNewMarksheetBtn.classList.add("hidden");
    printFinalBtn.classList.add("hidden");
  });

  backToMarksBtn.addEventListener("click", () => {
    marksheetPreview.classList.add("hidden");
    formSection.classList.remove("hidden");
  });

  backToSavedListBtn.addEventListener("click", showSavedMarksheets);

  function renderSavedMarksheetsList(filterText = "") {
    const list = getSavedMarksheets();
    const query = filterText.trim().toLowerCase();
    const filtered = list.filter(
      (item) =>
        item.fileName.toLowerCase().includes(query) ||
        item.studentName.toLowerCase().includes(query) ||
        item.rollNo.toLowerCase().includes(query) ||
        `${item.standard}/${item.division}`.toLowerCase().includes(query)
    );

    savedListContainer.innerHTML = "";

    if (filtered.length === 0) {
      savedListContainer.innerHTML = `
        <p class="empty-msg" style="grid-column: span 2; text-align: center;">
          ${list.length === 0 ? "No saved marksheets yet. Generate a marksheet to save it here automatically." : "No matching marksheets found."}
        </p>
      `;
      return;
    }

    filtered.forEach((item) => {
      const card = document.createElement("div");
      card.className = "saved-item-card";
      card.innerHTML = `
        <div>
          <div class="saved-file-name">${item.fileName}</div>
          <div class="saved-meta">
            <strong>Student:</strong> ${item.studentName} | <strong>Roll:</strong> ${item.rollNo} | <strong>Class:</strong> ${item.standard}/${item.division}<br/>
            <strong>Result:</strong> ${item.overallPercent}% (${item.finalGrade} - ${item.status}) &bull; <strong>Saved:</strong> ${item.savedAt}
          </div>
        </div>
        <div class="saved-item-actions">
          <button type="button" class="btn btn-primary btn-sm view-saved-btn" data-id="${item.id}">Open Marksheet</button>
          <button type="button" class="btn btn-edit btn-sm edit-saved-btn" data-id="${item.id}">Edit Marksheet</button>
          <button type="button" class="btn btn-danger btn-sm delete-saved-btn" data-id="${item.id}">Delete</button>
        </div>
      `;
      savedListContainer.appendChild(card);
    });

    savedListContainer.querySelectorAll(".view-saved-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const record = getSavedMarksheets().find((m) => m.id === btn.dataset.id);
        if (!record) return;

        editingRecordId = record.id;
        currentMarksheetData = record;
        renderMarksheetSheet(record);
        savedRecordFilename.textContent = record.fileName;

        savedSection.classList.add("hidden");
        marksheetModule.classList.remove("hidden");
        formSection.classList.add("hidden");
        marksheetPreview.classList.remove("hidden");
        customizerPanel.classList.add("hidden");
        finalStatusBanner.classList.remove("hidden");

        backToSavedListBtn.classList.remove("hidden");
        backToMarksBtn.classList.remove("hidden");
        backToCustomizeBtn.classList.remove("hidden");
        saveMarksheetBtn.classList.add("hidden");
        createNewMarksheetBtn.classList.remove("hidden");
        printFinalBtn.classList.remove("hidden");

        populateUnderlyingFormSilently(record);

        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    savedListContainer.querySelectorAll(".edit-saved-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const record = getSavedMarksheets().find((m) => m.id === btn.dataset.id);
        if (!record) return;
        populateFormForEditing(record);
      });
    });

    savedListContainer.querySelectorAll(".delete-saved-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!confirm("Delete this saved marksheet?")) return;
        const updated = getSavedMarksheets().filter((m) => m.id !== btn.dataset.id);
        setSavedMarksheets(updated);
        renderSavedMarksheetsList(savedSearchInput.value);
      });
    });
  }

  function populateUnderlyingFormSilently(record) {
    teacherNameFormInput.value = record.teacherName || "";
    document.getElementById("standard").value = record.standard || "";
    document.getElementById("division").value = record.division || "";
    document.getElementById("academicYear").value = record.academicYear || "2026 - 2027";
    document.getElementById("examTerm").value = record.examTerm || "";
    document.getElementById("studentName").value = record.studentName || "";
    document.getElementById("rollNo").value = record.rollNo || "";
    document.getElementById("grNo").value = record.grNo || "";
    document.getElementById("dob").value = record.dob || "";
    document.getElementById("gender").value = record.gender || "Male";
    document.getElementById("motherName").value = record.motherName || "";
    document.getElementById("fatherName").value = record.fatherName || "";
    document.getElementById("address").value = record.address || "";
    totalDaysInput.value = record.totalDays ?? "";
    presentDaysInput.value = record.presentDays ?? "";
    calculateAttendance();

    const subjects = Array.isArray(record.subjects) ? record.subjects : [];
    const subCount = subjects.length > 0 ? subjects.length : 4;
    subjectCountSelect.value = String(subCount);
    renderSubjectInputs(subCount);

    subjects.forEach((sub, idx) => {
      const num = idx + 1;
      const nameInput = document.getElementById(`subName_${num}`);
      const thMaxInput = document.getElementById(`theoryMax_${num}`);
      const thObtInput = document.getElementById(`theoryObt_${num}`);
      const hasPracCheck = document.getElementById(`hasPractical_${num}`);
      const pracBox = document.getElementById(`practicalBox_${num}`);
      const pracMaxInput = document.getElementById(`pracMax_${num}`);
      const pracObtInput = document.getElementById(`pracObt_${num}`);

      if (nameInput) nameInput.value = sub.name || "";
      if (thMaxInput) thMaxInput.value = sub.theoryMax ?? 100;
      if (thObtInput) thObtInput.value = sub.theoryObt ?? "";

      if (hasPracCheck && sub.hasPractical) {
        hasPracCheck.checked = true;
        pracBox.classList.remove("hidden");
        pracMaxInput.required = true;
        pracObtInput.required = true;
        pracMaxInput.value = sub.pracMax ?? 20;
        pracObtInput.value = sub.pracObt ?? "";
      }
    });

    customSchoolName.value = record.schoolName || "Ramji Assar Vidyalaya";
    customRemarks.value = record.remarks || "";
  }

  savedSearchInput.addEventListener("input", (e) => {
    renderSavedMarksheetsList(e.target.value);
  });

  resetBtn.addEventListener("click", () => {
    editingRecordId = null;
    setTimeout(() => {
      if (activeTeacherName) teacherNameFormInput.value = activeTeacherName;
      attendancePercentInput.value = "0.00%";
      attendanceError.classList.add("hidden");
      renderSubjectInputs(parseInt(subjectCountSelect.value, 10));
    }, 10);
  });

  // =========================================================================
  // PART B: STANDALONE ATTENDANCE MODULE (ZERO DATA LINKAGE WITH MARKSHEETS)
  // =========================================================================
  (() => {
    const ATT_STORAGE_KEYS = {
      SCHOOL: "rav_attendance_school_v1",
      STUDENTS: "rav_attendance_students_v1",
      RECORDS: "rav_attendance_records_v1",
      ALERTS: "rav_attendance_alerts_v1"
    };

    let schoolProfile = {
      name: "",
      subtitle: "Automated Register & Parent Notifications"
    };
    let students = [];
    let attendanceRecords = {};
    let sentAlerts = {};

    // Setup & Shell Elements
    const attWelcomeScreen = document.getElementById("att_welcomeScreen");
    const attMainAppWrapper = document.getElementById("att_mainAppWrapper");
    const attSchoolSetupForm = document.getElementById("att_schoolSetupForm");
    const attSchoolNameInput = document.getElementById("att_schoolNameInput");
    const attSchoolSubInput = document.getElementById("att_schoolSubInput");
    const attHeaderSchoolTitle = document.getElementById("att_headerSchoolTitle");
    const attHeaderSchoolSubtitle = document.getElementById("att_headerSchoolSubtitle");
    const attEditSchoolBtn = document.getElementById("att_editSchoolBtn");
    const attBackToDashboardFromSetupBtn = document.getElementById("att_backToDashboardFromSetupBtn");

    const attAutoSaveBadge = document.getElementById("att_autoSaveBadge");
    const attToastEl = document.getElementById("att_toast");

    // Bulk CSV Elements
    const attDownloadCsvTemplateBtn = document.getElementById("att_downloadCsvTemplateBtn");
    const attCsvFileInput = document.getElementById("att_csvFileInput");
    const attCsvImportSummary = document.getElementById("att_csvImportSummary");

    // Tab 1 Elements
    const attStudentForm = document.getElementById("att_studentForm");
    const attEditStudentId = document.getElementById("att_editStudentId");
    const attRollNoInput = document.getElementById("att_rollNo");
    const attStdDivInput = document.getElementById("att_stdDiv");
    const attStudentNameInput = document.getElementById("att_studentName");
    const attStudentPhoneInput = document.getElementById("att_studentPhone");
    const attStudentEmailInput = document.getElementById("att_studentEmail");
    const attParentNameInput = document.getElementById("att_parentName");
    const attParentPhoneInput = document.getElementById("att_parentPhone");
    const attParentEmailInput = document.getElementById("att_parentEmail");
    const attSaveStudentBtn = document.getElementById("att_saveStudentBtn");
    const attResetFormBtn = document.getElementById("att_resetFormBtn");
    const attSearchStudentInput = document.getElementById("att_searchStudentInput");
    const attLoadSampleBtn = document.getElementById("att_loadSampleBtn");
    const attStudentsTableBody = document.getElementById("att_studentsTableBody");
    const attTotalStudentsCount = document.getElementById("att_totalStudentsCount");

    // Tab 2 Elements
    const attMarkSearchInput = document.getElementById("att_markSearchInput");
    const attAttendanceDateInput = document.getElementById("att_attendanceDate");
    const attMarkClassFilter = document.getElementById("att_markClassFilter");
    const attMarkAllPresentBtn = document.getElementById("att_markAllPresentBtn");
    const attMarkAttendanceBody = document.getElementById("att_markAttendanceBody");
    const attSummaryDateLabel = document.getElementById("att_summaryDateLabel");
    const attStatTotal = document.getElementById("att_statTotal");
    const attStatPresent = document.getElementById("att_statPresent");
    const attStatAbsent = document.getElementById("att_statAbsent");
    const attStatLate = document.getElementById("att_statLate");
    const attStatPercent = document.getElementById("att_statPercent");
    const attGoToReportBtn = document.getElementById("att_goToReportBtn");

    // Tab 3 Elements
    const attReportSearchInput = document.getElementById("att_reportSearchInput");
    const attReportDateInput = document.getElementById("att_reportDate");
    const attReportClassFilter = document.getElementById("att_reportClassFilter");
    const attMessageChannelSelect = document.getElementById("att_messageChannel");
    const attPresentTabCount = document.getElementById("att_presentTabCount");
    const attAbsentTabCount = document.getElementById("att_absentTabCount");
    const attPresentReportBody = document.getElementById("att_presentReportBody");
    const attAbsentReportBody = document.getElementById("att_absentReportBody");
    const attSendAllPresentBtn = document.getElementById("att_sendAllPresentBtn");
    const attSendAllAbsentBtn = document.getElementById("att_sendAllAbsentBtn");

    // Tab 4 Elements
    const attMonthlySearchInput = document.getElementById("att_monthlySearchInput");
    const attReportMonthInput = document.getElementById("att_reportMonth");
    const attMonthlyClassFilter = document.getElementById("att_monthlyClassFilter");
    const attMonthlyReportBody = document.getElementById("att_monthlyReportBody");
    const attExportMonthlyCsvBtn = document.getElementById("att_exportMonthlyCsvBtn");
    const attPrintMonthlyBtn = document.getElementById("att_printMonthlyBtn");
    const attPrintSchoolTitle = document.getElementById("att_printSchoolTitle");
    const attPrintMetaText = document.getElementById("att_printMetaText");

    function getTodayISO() {
      const now = new Date();
      const tzOffset = now.getTimezoneOffset() * 60000;
      return new Date(now - tzOffset).toISOString().split("T")[0];
    }

    function getCurrentMonthISO() {
      return getTodayISO().slice(0, 7);
    }

    function showToast(message) {
      attToastEl.textContent = message;
      attToastEl.classList.add("show");
      clearTimeout(showToast._timer);
      showToast._timer = setTimeout(() => {
        attToastEl.classList.remove("show");
      }, 3000);
    }

    function saveAllToStorage() {
      try {
        localStorage.setItem(ATT_STORAGE_KEYS.SCHOOL, JSON.stringify(schoolProfile));
        localStorage.setItem(ATT_STORAGE_KEYS.STUDENTS, JSON.stringify(students));
        localStorage.setItem(ATT_STORAGE_KEYS.RECORDS, JSON.stringify(attendanceRecords));
        localStorage.setItem(ATT_STORAGE_KEYS.ALERTS, JSON.stringify(sentAlerts));
        attAutoSaveBadge.textContent =
          "● Auto-saved at " +
          new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
      } catch (err) {
        console.error("Storage error:", err);
        showToast("Warning: Browser storage is full.");
      }
    }

    function loadAllFromStorage() {
      try {
        const savedSchool = JSON.parse(localStorage.getItem(ATT_STORAGE_KEYS.SCHOOL));
        if (savedSchool && savedSchool.name) {
          schoolProfile = savedSchool;
        }
        students = JSON.parse(localStorage.getItem(ATT_STORAGE_KEYS.STUDENTS)) || [];
        attendanceRecords = JSON.parse(localStorage.getItem(ATT_STORAGE_KEYS.RECORDS)) || {};
        sentAlerts = JSON.parse(localStorage.getItem(ATT_STORAGE_KEYS.ALERTS)) || {};
      } catch (err) {
        students = [];
        attendanceRecords = {};
        sentAlerts = {};
      }
    }

    function escapeHTML(str) {
      return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function sanitizePhone(phone) {
      const digits = String(phone || "").replace(/\D/g, "");
      if (digits.length === 10) return "91" + digits;
      return digits;
    }

    function matchesSearch(student, query) {
      if (!query) return true;
      const q = query.trim().toLowerCase();
      return (
        student.studentName.toLowerCase().includes(q) ||
        student.rollNo.toLowerCase().includes(q) ||
        student.stdDiv.toLowerCase().includes(q) ||
        student.parentName.toLowerCase().includes(q) ||
        student.parentPhone.toLowerCase().includes(q)
      );
    }

    // School Branding & Setup Screen
    function applySchoolBranding() {
      const name = schoolProfile.name || "Student Attendance & Parent Alert System";
      const sub = schoolProfile.subtitle || "Automated Register & Parent Notifications";
      attHeaderSchoolTitle.textContent = name;
      attHeaderSchoolSubtitle.textContent = sub;
      if (attPrintSchoolTitle) {
        attPrintSchoolTitle.textContent = `${name} — Monthly Student Attendance Register`;
      }
    }

    function showAttendanceMainApp() {
      applySchoolBranding();
      attWelcomeScreen.classList.add("hidden");
      attMainAppWrapper.classList.remove("hidden");
      renderDailyReport();
      renderMonthlyReport();
    }

    function showAttendanceSetup() {
      attSchoolNameInput.value = schoolProfile.name || "";
      attSchoolSubInput.value =
        schoolProfile.subtitle === "Automated Register & Parent Notifications"
          ? ""
          : schoolProfile.subtitle || "";
      attMainAppWrapper.classList.add("hidden");
      attWelcomeScreen.classList.remove("hidden");
    }

    attSchoolSetupForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const enteredName = attSchoolNameInput.value.trim();
      if (!enteredName) return;

      schoolProfile.name = enteredName;
      schoolProfile.subtitle =
        attSchoolSubInput.value.trim() || "Automated Register & Parent Notifications";

      saveAllToStorage();
      showAttendanceMainApp();
      showToast(`Attendance Register opened for ${schoolProfile.name}`);
    });

    attEditSchoolBtn.addEventListener("click", showAttendanceSetup);
    attBackToDashboardFromSetupBtn.addEventListener("click", showDashboard);

    // Attendance Navigation Tabs
    function switchAttTab(tabId) {
      document.querySelectorAll(".att-tab-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.attTab === tabId);
      });
      document.querySelectorAll(".att-tab-panel").forEach((panel) => {
        panel.classList.toggle("active", panel.id === tabId);
      });

      if (tabId === "att_markTab") renderMarkAttendance();
      if (tabId === "att_reportTab") renderDailyReport();
      if (tabId === "att_monthlyTab") renderMonthlyReport();
    }

    document.querySelectorAll(".att-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchAttTab(btn.dataset.attTab));
    });

    document.querySelectorAll(".att-sub-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".att-sub-tab-btn").forEach((b) => b.classList.remove("active"));
        document.querySelectorAll(".att-sub-panel").forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById(btn.dataset.attSubtab).classList.add("active");
      });
    });

    attGoToReportBtn.addEventListener("click", () => {
      attReportDateInput.value = attAttendanceDateInput.value;
      attReportClassFilter.value = attMarkClassFilter.value;
      switchAttTab("att_reportTab");
    });

    function refreshClassDropdowns() {
      const classes = [...new Set(students.map((s) => s.stdDiv.trim()).filter(Boolean))].sort();
      [attMarkClassFilter, attReportClassFilter, attMonthlyClassFilter].forEach((selectEl) => {
        const previous = selectEl.value;
        selectEl.innerHTML = `<option value="ALL">All Classes</option>`;
        classes.forEach((cls) => {
          const opt = document.createElement("option");
          opt.value = cls;
          opt.textContent = cls;
          selectEl.appendChild(opt);
        });
        if (classes.includes(previous)) selectEl.value = previous;
      });
    }

    // Bulk CSV Template & Import
    attDownloadCsvTemplateBtn.addEventListener("click", () => {
      const headers = [
        "Roll No",
        "Class",
        "Student Name",
        "Student Phone",
        "Student Email",
        "Parent Name",
        "Parent Phone",
        "Parent Email"
      ];
      const csvContent = headers.join(",") + "\n";

      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "Blank_Student_Directory_Template.csv";
      link.click();
      URL.revokeObjectURL(url);
      showToast("Downloaded Blank_Student_Directory_Template.csv");
    });

    function parseCsvText(text) {
      const rows = [];
      let currentRow = [];
      let currentCell = "";
      let insideQuotes = false;

      for (let i = 0; i < text.length; i++) {
        const char = text[i];
        const nextChar = text[i + 1];

        if (char === '"') {
          if (insideQuotes && nextChar === '"') {
            currentCell += '"';
            i++;
          } else {
            insideQuotes = !insideQuotes;
          }
        } else if (char === "," && !insideQuotes) {
          currentRow.push(currentCell.trim());
          currentCell = "";
        } else if ((char === "\n" || char === "\r") && !insideQuotes) {
          if (char === "\r" && nextChar === "\n") i++;
          currentRow.push(currentCell.trim());
          if (currentRow.some((cell) => cell !== "")) {
            rows.push(currentRow);
          }
          currentRow = [];
          currentCell = "";
        } else {
          currentCell += char;
        }
      }

      if (currentCell.length > 0 || currentRow.length > 0) {
        currentRow.push(currentCell.trim());
        if (currentRow.some((cell) => cell !== "")) {
          rows.push(currentRow);
        }
      }

      return rows;
    }

    function showCsvBanner(message, isError = false) {
      attCsvImportSummary.textContent = message;
      attCsvImportSummary.classList.remove("hidden", "error");
      if (isError) attCsvImportSummary.classList.add("error");
    }

    attCsvFileInput.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const rawText = String(event.target?.result || "");
          const rows = parseCsvText(rawText);

          if (rows.length < 2) {
            showCsvBanner("The selected CSV file is empty or only contains headers.", true);
            attCsvFileInput.value = "";
            return;
          }

          const headerRow = rows[0].map((h) => h.toLowerCase().replace(/[^a-z0-9]/g, ""));
          const findCol = (keywords, fallbackIdx) => {
            const found = headerRow.findIndex((h) => keywords.some((kw) => h.includes(kw)));
            return found !== -1 ? found : fallbackIdx;
          };

          const colMap = {
            rollNo: findCol(["roll"], 0),
            stdDiv: findCol(["class", "std", "div", "grade"], 1),
            studentName: findCol(["studentname", "name"], 2),
            studentPhone: findCol(["studentphone", "studentmobile"], 3),
            studentEmail: findCol(["studentemail"], 4),
            parentName: findCol(["parentname", "guardian"], 5),
            parentPhone: findCol(["parentphone", "parentmobile", "phone", "mobile"], 6),
            parentEmail: findCol(["parentemail", "email"], 7)
          };

          let addedCount = 0;
          let updatedCount = 0;
          let skippedCount = 0;

          for (let i = 1; i < rows.length; i++) {
            const row = rows[i];
            const rollNo = (row[colMap.rollNo] || "").trim();
            const stdDiv = (row[colMap.stdDiv] || "").trim().toUpperCase();
            const studentName = (row[colMap.studentName] || "").trim();
            const studentPhone = (row[colMap.studentPhone] || "").trim();
            const studentEmail = (row[colMap.studentEmail] || "").trim();
            const parentName = (row[colMap.parentName] || "").trim();
            const parentPhone = (row[colMap.parentPhone] || "").trim();
            const parentEmail = (row[colMap.parentEmail] || "").trim();

            if (!rollNo || !stdDiv || !studentName || !parentPhone) {
              skippedCount++;
              continue;
            }

            const existingIdx = students.findIndex(
              (s) => s.rollNo.toLowerCase() === rollNo.toLowerCase() && s.stdDiv.toLowerCase() === stdDiv.toLowerCase()
            );

            if (existingIdx > -1) {
              students[existingIdx] = {
                ...students[existingIdx],
                rollNo,
                stdDiv,
                studentName,
                studentPhone,
                studentEmail,
                parentName: parentName || students[existingIdx].parentName || "Parent",
                parentPhone,
                parentEmail
              };
              updatedCount++;
            } else {
              students.push({
                id: "STU_" + Date.now() + "_" + i + "_" + Math.floor(Math.random() * 1000),
                rollNo,
                stdDiv,
                studentName,
                studentPhone,
                studentEmail,
                parentName: parentName || "Parent",
                parentPhone,
                parentEmail
              });
              addedCount++;
            }
          }

          if (addedCount === 0 && updatedCount === 0) {
            showCsvBanner(
              `No valid student rows imported (${skippedCount} row(s) skipped due to missing Roll No, Class, Student Name, or Parent Phone).`,
              true
            );
          } else {
            saveAllToStorage();
            refreshClassDropdowns();
            renderStudentsTable();
            const summaryMsg = `✓ CSV Import Complete: ${addedCount} added, ${updatedCount} updated${
              skippedCount > 0 ? `, ${skippedCount} skipped (missing required fields)` : ""
            }.`;
            showCsvBanner(summaryMsg, false);
            showToast(`Imported ${addedCount + updatedCount} student record(s)!`);
          }
        } catch (err) {
          console.error("CSV Parse Error:", err);
          showCsvBanner("Could not read the CSV file. Please ensure it is saved in standard CSV format.", true);
        } finally {
          attCsvFileInput.value = "";
        }
      };

      reader.readAsText(file);
    });

    // Tab 1: Student Directory
    function resetStudentForm() {
      attEditStudentId.value = "";
      attStudentForm.reset();
      attSaveStudentBtn.textContent = "+ Save Student Record";
    }

    [
      attRollNoInput,
      attStdDivInput,
      attStudentNameInput,
      attStudentPhoneInput,
      attStudentEmailInput,
      attParentNameInput,
      attParentPhoneInput,
      attParentEmailInput
    ].forEach((input) => {
      input.addEventListener("input", () => {
        const id = attEditStudentId.value;
        if (!id) return;
        const idx = students.findIndex((s) => s.id === id);
        if (idx === -1) return;

        students[idx] = {
          ...students[idx],
          rollNo: attRollNoInput.value.trim(),
          stdDiv: attStdDivInput.value.trim().toUpperCase(),
          studentName: attStudentNameInput.value.trim(),
          studentPhone: attStudentPhoneInput.value.trim(),
          studentEmail: attStudentEmailInput.value.trim(),
          parentName: attParentNameInput.value.trim(),
          parentPhone: attParentPhoneInput.value.trim(),
          parentEmail: attParentEmailInput.value.trim()
        };
        saveAllToStorage();
        refreshClassDropdowns();
        renderStudentsTable();
      });
    });

    attStudentForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const record = {
        id: attEditStudentId.value || "STU_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
        rollNo: attRollNoInput.value.trim(),
        stdDiv: attStdDivInput.value.trim().toUpperCase(),
        studentName: attStudentNameInput.value.trim(),
        studentPhone: attStudentPhoneInput.value.trim(),
        studentEmail: attStudentEmailInput.value.trim(),
        parentName: attParentNameInput.value.trim(),
        parentPhone: attParentPhoneInput.value.trim(),
        parentEmail: attParentEmailInput.value.trim()
      };

      const existingIdx = students.findIndex((s) => s.id === record.id);
      if (existingIdx > -1) {
        students[existingIdx] = record;
        showToast(`Updated ${record.studentName} (Auto-saved)`);
      } else {
        students.push(record);
        showToast(`Added ${record.studentName} (Auto-saved)`);
      }

      saveAllToStorage();
      refreshClassDropdowns();
      renderStudentsTable();
      resetStudentForm();
    });

    attResetFormBtn.addEventListener("click", resetStudentForm);
    attSearchStudentInput.addEventListener("input", renderStudentsTable);

    function renderStudentsTable() {
      const query = attSearchStudentInput.value;
      const filtered = students.filter((s) => matchesSearch(s, query));

      attTotalStudentsCount.textContent = students.length;

      if (filtered.length === 0) {
        attStudentsTableBody.innerHTML = `<tr><td colspan="8" style="text-align:center;color:var(--text-muted);">No matching students found.</td></tr>`;
        return;
      }

      attStudentsTableBody.innerHTML = filtered
        .map(
          (s) => `
        <tr>
          <td><strong>${escapeHTML(s.rollNo)}</strong></td>
          <td>${escapeHTML(s.stdDiv)}</td>
          <td><strong>${escapeHTML(s.studentName)}</strong></td>
          <td>
            <div>${escapeHTML(s.studentPhone || "—")}</div>
            <small style="color:var(--text-muted)">${escapeHTML(s.studentEmail || "")}</small>
          </td>
          <td>${escapeHTML(s.parentName)}</td>
          <td><strong>${escapeHTML(s.parentPhone)}</strong></td>
          <td>${escapeHTML(s.parentEmail || "—")}</td>
          <td>
            <button type="button" class="btn btn-secondary btn-sm" data-att-action="edit" data-id="${s.id}">Edit</button>
            <button type="button" class="btn btn-danger btn-sm" data-att-action="delete" data-id="${s.id}">Delete</button>
          </td>
        </tr>
      `
        )
        .join("");
    }

    attStudentsTableBody.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-att-action]");
      if (!btn) return;
      const action = btn.dataset.attAction;
      const id = btn.dataset.id;
      const student = students.find((s) => s.id === id);
      if (!student) return;

      if (action === "edit") {
        attEditStudentId.value = student.id;
        attRollNoInput.value = student.rollNo;
        attStdDivInput.value = student.stdDiv;
        attStudentNameInput.value = student.studentName;
        attStudentPhoneInput.value = student.studentPhone;
        attStudentEmailInput.value = student.studentEmail;
        attParentNameInput.value = student.parentName;
        attParentPhoneInput.value = student.parentPhone;
        attParentEmailInput.value = student.parentEmail;
        attSaveStudentBtn.textContent = "✓ Finish Editing (Live Auto-Save On)";
        attStudentForm.scrollIntoView({ behavior: "smooth" });
      } else if (action === "delete") {
        if (confirm(`Delete ${student.studentName} from the attendance directory?`)) {
          students = students.filter((s) => s.id !== id);
          saveAllToStorage();
          refreshClassDropdowns();
          renderStudentsTable();
          showToast("Student deleted.");
        }
      }
    });

    attLoadSampleBtn.addEventListener("click", () => {
      if (students.length > 0 && !confirm("Add 5 sample students to your current attendance list?")) return;
      const sampleData = [
        { id: "STU_S1_" + Date.now(), rollNo: "101", stdDiv: "8-A", studentName: "Aarav Kulkarni", studentPhone: "9820111101", studentEmail: "aarav.k@school.edu", parentName: "Milind Kulkarni", parentPhone: "9820111102", parentEmail: "milind.k@gmail.com" },
        { id: "STU_S2_" + Date.now(), rollNo: "102", stdDiv: "8-A", studentName: "Ananya Deshmukh", studentPhone: "9820111103", studentEmail: "ananya.d@school.edu", parentName: "Sneha Deshmukh", parentPhone: "9820111104", parentEmail: "sneha.d@gmail.com" },
        { id: "STU_S3_" + Date.now(), rollNo: "103", stdDiv: "8-A", studentName: "Rohan Patil", studentPhone: "9820111105", studentEmail: "rohan.p@school.edu", parentName: "Suresh Patil", parentPhone: "9820111106", parentEmail: "suresh.p@gmail.com" },
        { id: "STU_S4_" + Date.now(), rollNo: "201", stdDiv: "9-B", studentName: "Diya Nair", studentPhone: "9820111107", studentEmail: "diya.n@school.edu", parentName: "Prakash Nair", parentPhone: "9820111108", parentEmail: "prakash.n@gmail.com" },
        { id: "STU_S5_" + Date.now(), rollNo: "202", stdDiv: "9-B", studentName: "Kabir Joshi", studentPhone: "9820111109", studentEmail: "kabir.j@school.edu", parentName: "Neha Joshi", parentPhone: "9820111110", parentEmail: "neha.j@gmail.com" }
      ];
      students = [...students, ...sampleData];
      saveAllToStorage();
      refreshClassDropdowns();
      renderStudentsTable();
      showToast("Sample students loaded and saved.");
    });

    // Tab 2: Mark Daily Attendance
    function getFilteredStudents(classFilterValue, searchQuery = "") {
      return students
        .filter((s) => (classFilterValue === "ALL" || s.stdDiv === classFilterValue) && matchesSearch(s, searchQuery))
        .sort((a, b) => a.stdDiv.localeCompare(b.stdDiv) || a.rollNo.localeCompare(b.rollNo, undefined, { numeric: true }));
    }

    function setAttendanceStatus(dateKey, studentId, status) {
      if (!attendanceRecords[dateKey]) attendanceRecords[dateKey] = {};
      attendanceRecords[dateKey][studentId] = status;
      saveAllToStorage();
      renderMarkAttendance();
    }

    function renderMarkAttendance() {
      const dateKey = attAttendanceDateInput.value || getTodayISO();
      const classFilter = attMarkClassFilter.value;
      const searchQuery = attMarkSearchInput.value;

      const classStudents = getFilteredStudents(classFilter, "");
      const visibleStudents = getFilteredStudents(classFilter, searchQuery);
      const dayMap = attendanceRecords[dateKey] || {};

      attSummaryDateLabel.textContent = `${dateKey} (${classFilter === "ALL" ? "All Classes" : classFilter})`;

      if (visibleStudents.length === 0) {
        attMarkAttendanceBody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--text-muted);">No matching students found.</td></tr>`;
      } else {
        attMarkAttendanceBody.innerHTML = visibleStudents
          .map((s) => {
            const status = dayMap[s.id] || "";
            return `
            <tr>
              <td><strong>${escapeHTML(s.rollNo)}</strong></td>
              <td>${escapeHTML(s.stdDiv)}</td>
              <td><strong>${escapeHTML(s.studentName)}</strong></td>
              <td>${escapeHTML(s.parentName)} <small style="color:var(--text-muted)">(${escapeHTML(s.parentPhone)})</small></td>
              <td>
                <div class="att-status-group">
                  <button type="button" class="att-status-btn ${status === "Present" ? "active-present" : ""}" data-id="${s.id}" data-att-status="Present">&#10003; Present</button>
                  <button type="button" class="att-status-btn ${status === "Absent" ? "active-absent" : ""}" data-id="${s.id}" data-att-status="Absent">&#10005; Absent</button>
                  <button type="button" class="att-status-btn ${status === "Late" ? "active-late" : ""}" data-id="${s.id}" data-att-status="Late">&#9200; Late</button>
                </div>
              </td>
            </tr>
          `;
          })
          .join("");
      }

      let present = 0;
      let absent = 0;
      let late = 0;

      classStudents.forEach((s) => {
        const st = dayMap[s.id];
        if (st === "Present") present++;
        else if (st === "Absent") absent++;
        else if (st === "Late") late++;
      });

      const total = classStudents.length;
      const attended = present + late;
      const pct = total > 0 ? ((attended / total) * 100).toFixed(1) : "0.0";

      attStatTotal.textContent = total;
      attStatPresent.textContent = present;
      attStatAbsent.textContent = absent;
      attStatLate.textContent = late;
      attStatPercent.textContent = `${pct}%`;
    }

    attMarkAttendanceBody.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-att-status]");
      if (!btn) return;
      const dateKey = attAttendanceDateInput.value || getTodayISO();
      setAttendanceStatus(dateKey, btn.dataset.id, btn.dataset.attStatus);
    });

    attMarkAllPresentBtn.addEventListener("click", () => {
      const dateKey = attAttendanceDateInput.value || getTodayISO();
      const list = getFilteredStudents(attMarkClassFilter.value, attMarkSearchInput.value);
      if (list.length === 0) return;
      if (!attendanceRecords[dateKey]) attendanceRecords[dateKey] = {};
      list.forEach((s) => {
        attendanceRecords[dateKey][s.id] = "Present";
      });
      saveAllToStorage();
      renderMarkAttendance();
      showToast(`Marked ${list.length} displayed student(s) Present for ${dateKey}.`);
    });

    attMarkSearchInput.addEventListener("input", renderMarkAttendance);
    attAttendanceDateInput.addEventListener("change", renderMarkAttendance);
    attMarkClassFilter.addEventListener("change", renderMarkAttendance);

    // Tab 3: Daily Report & Parent Messaging
    function buildParentMessage(student, status, dateKey) {
      const instituteName = schoolProfile.name || "School / Classes";
      if (status === "Absent") {
        return `Dear ${student.parentName}, your ward ${student.studentName} (Roll No: ${student.rollNo}, Class: ${student.stdDiv}) is ABSENT today (${dateKey}). Please inform us if on leave. - ${instituteName}`;
      }
      return `Dear ${student.parentName}, your ward ${student.studentName} (Roll No: ${student.rollNo}, Class: ${student.stdDiv}) is PRESENT today (${dateKey}). - ${instituteName}`;
    }

    function triggerMessageDispatch(student, status, dateKey) {
      const channel = attMessageChannelSelect.value;
      const message = buildParentMessage(student, status, dateKey);
      const cleanPhone = sanitizePhone(student.parentPhone);

      if (!cleanPhone) {
        showToast(`No valid parent phone number for ${student.studentName}.`);
        return;
      }

      if (!sentAlerts[dateKey]) sentAlerts[dateKey] = {};
      sentAlerts[dateKey][student.id] = status;
      saveAllToStorage();
      renderDailyReport();

      const encodedMsg = encodeURIComponent(message);
      if (channel === "whatsapp") {
        window.open(`https://wa.me/${cleanPhone}?text=${encodedMsg}`, "_blank", "noopener");
      } else {
        window.location.href = `sms:+${cleanPhone}?body=${encodedMsg}`;
      }

      showToast(`Alert prepared for ${student.parentName} (${student.parentPhone})`);
    }

    function renderDailyReport() {
      const dateKey = attReportDateInput.value || getTodayISO();
      const classFilter = attReportClassFilter.value;
      const searchQuery = attReportSearchInput.value;
      const list = getFilteredStudents(classFilter, searchQuery);
      const dayMap = attendanceRecords[dateKey] || {};
      const alertMap = sentAlerts[dateKey] || {};

      document.querySelectorAll(".att-selectedReportDateText").forEach((el) => {
        el.textContent = dateKey;
      });

      const presentList = list.filter((s) => dayMap[s.id] === "Present" || dayMap[s.id] === "Late");
      const absentList = list.filter((s) => dayMap[s.id] === "Absent");

      attPresentTabCount.textContent = presentList.length;
      attAbsentTabCount.textContent = absentList.length;

      if (presentList.length === 0) {
        attPresentReportBody.innerHTML = `<tr><td colspan="8" style="text-align:center;color:var(--text-muted);">No matching Present students found on ${dateKey}.</td></tr>`;
      } else {
        attPresentReportBody.innerHTML = presentList
          .map((s) => {
            const msg = buildParentMessage(s, "Present", dateKey);
            const isSent = alertMap[s.id] === "Present";
            return `
            <tr>
              <td><strong>${escapeHTML(s.rollNo)}</strong></td>
              <td>${escapeHTML(s.stdDiv)}</td>
              <td><strong>${escapeHTML(s.studentName)}</strong></td>
              <td>${escapeHTML(s.parentName)}</td>
              <td><strong>${escapeHTML(s.parentPhone)}</strong></td>
              <td class="att-msg-preview">${escapeHTML(msg)}</td>
              <td>${isSent ? `<span class="att-badge att-badge-sent">&#10003; Sent</span>` : `<span class="att-badge att-badge-pending">Pending</span>`}</td>
              <td>
                <button type="button" class="btn btn-emerald btn-sm" data-att-send-status="Present" data-id="${s.id}">
                  ${isSent ? "Resend Alert" : "Send Present Alert"}
                </button>
              </td>
            </tr>
          `;
          })
          .join("");
      }

      if (absentList.length === 0) {
        attAbsentReportBody.innerHTML = `<tr><td colspan="8" style="text-align:center;color:var(--text-muted);">No matching Absent students found on ${dateKey}.</td></tr>`;
      } else {
        attAbsentReportBody.innerHTML = absentList
          .map((s) => {
            const msg = buildParentMessage(s, "Absent", dateKey);
            const isSent = alertMap[s.id] === "Absent";
            return `
            <tr>
              <td><strong>${escapeHTML(s.rollNo)}</strong></td>
              <td>${escapeHTML(s.stdDiv)}</td>
              <td><strong>${escapeHTML(s.studentName)}</strong></td>
              <td>${escapeHTML(s.parentName)}</td>
              <td><strong>${escapeHTML(s.parentPhone)}</strong></td>
              <td class="att-msg-preview">${escapeHTML(msg)}</td>
              <td>${isSent ? `<span class="att-badge att-badge-sent">&#10003; Sent</span>` : `<span class="att-badge att-badge-pending">Pending</span>`}</td>
              <td>
                <button type="button" class="btn btn-danger btn-sm" data-att-send-status="Absent" data-id="${s.id}">
                  ${isSent ? "Resend Alert" : "Send Absent Alert"}
                </button>
              </td>
            </tr>
          `;
          })
          .join("");
      }
    }

    [attPresentReportBody, attAbsentReportBody].forEach((tbody) => {
      tbody.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-att-send-status]");
        if (!btn) return;
        const student = students.find((s) => s.id === btn.dataset.id);
        if (!student) return;
        const dateKey = attReportDateInput.value || getTodayISO();
        triggerMessageDispatch(student, btn.dataset.attSendStatus, dateKey);
      });
    });

    attSendAllPresentBtn.addEventListener("click", () => {
      const dateKey = attReportDateInput.value || getTodayISO();
      const list = getFilteredStudents(attReportClassFilter.value, attReportSearchInput.value);
      const dayMap = attendanceRecords[dateKey] || {};
      const alertMap = sentAlerts[dateKey] || {};
      const nextStudent = list.find(
        (s) => (dayMap[s.id] === "Present" || dayMap[s.id] === "Late") && alertMap[s.id] !== "Present"
      );

      if (!nextStudent) {
        showToast("All listed Present students' parents have already been notified!");
        return;
      }
      triggerMessageDispatch(nextStudent, "Present", dateKey);
    });

    attSendAllAbsentBtn.addEventListener("click", () => {
      const dateKey = attReportDateInput.value || getTodayISO();
      const list = getFilteredStudents(attReportClassFilter.value, attReportSearchInput.value);
      const dayMap = attendanceRecords[dateKey] || {};
      const alertMap = sentAlerts[dateKey] || {};
      const nextStudent = list.find((s) => dayMap[s.id] === "Absent" && alertMap[s.id] !== "Absent");

      if (!nextStudent) {
        showToast("All listed Absent students' parents have already been notified!");
        return;
      }
      triggerMessageDispatch(nextStudent, "Absent", dateKey);
    });

    attReportSearchInput.addEventListener("input", renderDailyReport);
    attReportDateInput.addEventListener("change", renderDailyReport);
    attReportClassFilter.addEventListener("change", renderDailyReport);

    // Tab 4: Monthly Report
    function computeMonthlyStats() {
      const monthKey = attReportMonthInput.value || getCurrentMonthISO();
      const classFilter = attMonthlyClassFilter.value;
      const searchQuery = attMonthlySearchInput.value;
      const list = getFilteredStudents(classFilter, searchQuery);

      const monthDates = Object.keys(attendanceRecords)
        .filter((d) => d.startsWith(monthKey))
        .sort();

      return list.map((s) => {
        let workingDays = 0;
        let presentDays = 0;
        let lateDays = 0;
        let absentDays = 0;

        monthDates.forEach((d) => {
          const status = attendanceRecords[d]?.[s.id];
          if (status) {
            workingDays++;
            if (status === "Present") presentDays++;
            else if (status === "Late") lateDays++;
            else if (status === "Absent") absentDays++;
          }
        });

        const attended = presentDays + lateDays;
        const percentage = workingDays > 0 ? ((attended / workingDays) * 100).toFixed(1) : "0.0";

        return {
          ...s,
          workingDays,
          presentDays,
          lateDays,
          absentDays,
          percentage: Number(percentage)
        };
      });
    }

    function renderMonthlyReport() {
      const monthKey = attReportMonthInput.value || getCurrentMonthISO();
      const classFilter = attMonthlyClassFilter.value;
      const instituteName = schoolProfile.name || "School / Classes";

      if (attPrintSchoolTitle) {
        attPrintSchoolTitle.textContent = `${instituteName} — Monthly Student Attendance Register`;
      }
      if (attPrintMetaText) {
        attPrintMetaText.textContent = `Month: ${monthKey}  |  Class: ${classFilter === "ALL" ? "All Classes" : classFilter}  |  Generated: ${getTodayISO()}`;
      }

      const rows = computeMonthlyStats();

      if (rows.length === 0) {
        attMonthlyReportBody.innerHTML = `<tr><td colspan="10" style="text-align:center;color:var(--text-muted);">No matching student attendance data found for this month.</td></tr>`;
        return;
      }

      attMonthlyReportBody.innerHTML = rows
        .map((r) => {
          const isLow = r.workingDays > 0 && r.percentage < 75;
          return `
          <tr>
            <td><strong>${escapeHTML(r.rollNo)}</strong></td>
            <td>${escapeHTML(r.stdDiv)}</td>
            <td><strong>${escapeHTML(r.studentName)}</strong></td>
            <td>${escapeHTML(r.parentName)} (${escapeHTML(r.parentPhone)})</td>
            <td>${r.workingDays}</td>
            <td style="color:var(--att-success);font-weight:700;">${r.presentDays}</td>
            <td style="color:var(--att-warning);font-weight:700;">${r.lateDays}</td>
            <td style="color:var(--att-danger);font-weight:700;">${r.absentDays}</td>
            <td><strong>${r.percentage.toFixed(1)}%</strong></td>
            <td>
              ${
                r.workingDays === 0
                  ? `<span class="att-badge att-badge-pending">No Records</span>`
                  : isLow
                  ? `<span class="att-badge att-badge-low">Low (&lt;75%)</span>`
                  : `<span class="att-badge att-badge-sent">Good Standing</span>`
              }
            </td>
          </tr>
        `;
        })
        .join("");
    }

    attExportMonthlyCsvBtn.addEventListener("click", () => {
      const monthKey = attReportMonthInput.value || getCurrentMonthISO();
      const rows = computeMonthlyStats();
      if (rows.length === 0) {
        showToast("No data to export.");
        return;
      }

      const headers = [
        "Roll No",
        "Class",
        "Student Name",
        "Parent Name",
        "Parent Phone",
        "Working Days",
        "Present Days",
        "Late Days",
        "Absent Days",
        "Attendance %"
      ];
      const csvLines = [
        headers.join(","),
        ...rows.map((r) =>
          [
            `"${r.rollNo}"`,
            `"${r.stdDiv}"`,
            `"${r.studentName}"`,
            `"${r.parentName}"`,
            `"${r.parentPhone}"`,
            r.workingDays,
            r.presentDays,
            r.lateDays,
            r.absentDays,
            `${r.percentage.toFixed(1)}%`
          ].join(",")
        )
      ];

      const blob = new Blob([csvLines.join("\n")], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `Monthly_Attendance_${monthKey}.csv`;
      link.click();
      URL.revokeObjectURL(url);
      showToast(`Exported Monthly_Attendance_${monthKey}.csv`);
    });

    attPrintMonthlyBtn.addEventListener("click", () => {
      renderMonthlyReport();
      window.print();
    });

    attMonthlySearchInput.addEventListener("input", renderMonthlyReport);
    attReportMonthInput.addEventListener("change", renderMonthlyReport);
    attMonthlyClassFilter.addEventListener("change", renderMonthlyReport);

    // Initialize Attendance Module
    loadAllFromStorage();
    const today = getTodayISO();
    attAttendanceDateInput.value = today;
    attReportDateInput.value = today;
    attReportMonthInput.value = getCurrentMonthISO();

    refreshClassDropdowns();
    renderStudentsTable();
    renderMarkAttendance();
    renderDailyReport();
    renderMonthlyReport();
    showAttendanceSetup();
  })();
});