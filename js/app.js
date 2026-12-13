import { EXAM_CONFIG, EXAM_MODES } from "./config.js";
import { OUTCOMES, OUTCOME_BY_ID } from "./data/curriculum.js";
import { QUESTIONS_9 } from "./data/questions9.js";
import { QUESTIONS_10 } from "./data/questions10.js";
import { QUESTIONS_11 } from "./data/questions11.js";
import { OPTION_LETTERS, formatDuration, gradeExam } from "./grading.js";
import { renderKarneHtml, printKarnePdf } from "./karne.js";
import {
  sendToGoogleSheets,
  testSheetsConnection,
  saveSubmissionLocally,
  getSavedSubmissions,
  exportSubmissionsCsv
} from "./sheets.js";

const ALL_QUESTIONS = [...QUESTIONS_9, ...QUESTIONS_10, ...QUESTIONS_11];

function appEscapeHtml(str) {
  return String(str === null || str === undefined ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function loadSettings() {
  try {
    const raw = localStorage.getItem(EXAM_CONFIG.storageKeys.settings);
    const parsed = raw ? JSON.parse(raw) : {};
    return {
      appsScriptUrl: parsed.appsScriptUrl || EXAM_CONFIG.defaultAppsScriptUrl || "",
      defaultSchoolName: parsed.defaultSchoolName || ""
    };
  } catch (_) {
    return { appsScriptUrl: EXAM_CONFIG.defaultAppsScriptUrl || "", defaultSchoolName: "" };
  }
}

function saveSettings(next) {
  try {
    localStorage.setItem(EXAM_CONFIG.storageKeys.settings, JSON.stringify(next));
  } catch (_) {}
}

function loadSession() {
  try {
    const raw = localStorage.getItem(EXAM_CONFIG.storageKeys.session);
    return raw ? JSON.parse(raw) : null;
  } catch (_) {
    return null;
  }
}

function saveSession(session) {
  try {
    if (!session) {
      localStorage.removeItem(EXAM_CONFIG.storageKeys.session);
    } else {
      localStorage.setItem(EXAM_CONFIG.storageKeys.session, JSON.stringify(session));
    }
  } catch (_) {}
}

function getQuestionsForMode(modeId) {
  const mode = EXAM_MODES[modeId] || EXAM_MODES.full;
  return ALL_QUESTIONS.filter((q) => mode.grades.includes(q.grade));
}

const state = {
  view: "landing", // landing | exam | karne
  settings: loadSettings(),
  student: null,
  modeId: "full",
  questions: [],
  answers: {},
  flagged: {},
  currentIndex: 0,
  elapsedSeconds: 0,
  timerHandle: null,
  report: null,
  showSolutions: false,
  solutionFilter: "wrong" // all | wrong | empty
};

function stopTimer() {
  if (state.timerHandle) {
    clearInterval(state.timerHandle);
    state.timerHandle = null;
  }
}

function startTimer() {
  stopTimer();
  state.timerHandle = setInterval(() => {
    state.elapsedSeconds += 1;
    const timerEl = document.getElementById("examTimer");
    if (timerEl) timerEl.textContent = formatDuration(state.elapsedSeconds);
    if (state.elapsedSeconds % 5 === 0) persistCurrentSession();
  }, 1000);
}

function persistCurrentSession() {
  if (state.view !== "exam" || !state.student) return;
  saveSession({
    student: state.student,
    modeId: state.modeId,
    answers: state.answers,
    flagged: state.flagged,
    currentIndex: state.currentIndex,
    elapsedSeconds: state.elapsedSeconds,
    savedAt: Date.now()
  });
}

function showView(viewName) {
  state.view = viewName;
  document.getElementById("viewLanding").classList.toggle("hidden", viewName !== "landing");
  document.getElementById("viewExam").classList.toggle("hidden", viewName !== "exam");
  document.getElementById("viewKarne").classList.toggle("hidden", viewName !== "karne");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderLandingState() {
  const schoolInput = document.getElementById("inputSchoolName");
  if (schoolInput && !schoolInput.value && state.settings.defaultSchoolName) {
    schoolInput.value = state.settings.defaultSchoolName;
  }

  const saved = loadSession();
  const resumeBanner = document.getElementById("resumeBanner");
  if (saved && saved.student && saved.student.fullName) {
    const answeredCount = Object.keys(saved.answers || {}).length;
    const totalCount = getQuestionsForMode(saved.modeId).length;
    document.getElementById("resumeText").textContent =
      `${saved.student.fullName} (${saved.student.className}) — ${answeredCount}/${totalCount} soru işaretlenmiş yarım oturum bulundu.`;
    resumeBanner.classList.remove("hidden");
  } else {
    resumeBanner.classList.add("hidden");
  }

  const container = document.getElementById("curriculumPreview");
  if (container && !container.dataset.ready) {
    container.dataset.ready = "1";
    container.innerHTML = [9, 10, 11]
      .map((grade) => {
        const items = OUTCOMES.filter((o) => o.grade === grade);
        const subtitle =
          grade === 9 ? "TYT Temeli" : grade === 10 ? "TYT–AYT Geçişi" : "AYT Omurgası";
        return `
          <div class="curr-grade-card">
            <div class="curr-grade-head">
              <span class="grade-pill g-${grade}">${grade}. Sınıf</span>
              <span class="curr-sub">${subtitle} · 24 Soru</span>
            </div>
            <ul>
              ${items
                .map(
                  (o) =>
                    `<li><strong>${o.id}</strong> ${appEscapeHtml(o.unit)} <span class="mini-tag">${o.examTag}</span></li>`
                )
                .join("")}
            </ul>
          </div>
        `;
      })
      .join("");
  }

  updateSheetIndicator();
}

function updateSheetIndicator() {
  const pill = document.getElementById("sheetStatusPill");
  if (!pill) return;
  if (state.settings.appsScriptUrl) {
    pill.textContent = "E-Tablo: Bağlı";
    pill.className = "status-pill pill-ok";
  } else {
    pill.textContent = "E-Tablo: Kurulum Bekliyor";
    pill.className = "status-pill pill-warn";
  }
}

function startExam(student, modeId, restored = null) {
  state.student = student;
  state.modeId = modeId;
  state.questions = getQuestionsForMode(modeId);
  state.answers = restored ? { ...(restored.answers || {}) } : {};
  state.flagged = restored ? { ...(restored.flagged || {}) } : {};
  state.currentIndex = restored ? Math.min(restored.currentIndex || 0, state.questions.length - 1) : 0;
  state.elapsedSeconds = restored ? Number(restored.elapsedSeconds || 0) : 0;
  state.report = null;

  document.getElementById("examStudentMeta").textContent =
    `${student.fullName} · ${student.className} · No: ${student.schoolNo}`;
  document.getElementById("examModeBadge").textContent =
    (EXAM_MODES[modeId] || EXAM_MODES.full).label;
  document.getElementById("examTimer").textContent = formatDuration(state.elapsedSeconds);

  persistCurrentSession();
  showView("exam");
  renderQuestion();
  renderPalette();
  startTimer();
}

function updateProgressBar() {
  const answered = Object.keys(state.answers).length;
  const total = state.questions.length;
  const pct = total ? Math.round((answered / total) * 100) : 0;
  document.getElementById("examProgressText").textContent = `${answered} / ${total} Cevaplandı (%${pct})`;
  document.getElementById("examProgressFill").style.width = `${pct}%`;
}

function renderQuestion() {
  const q = state.questions[state.currentIndex];
  if (!q) return;
  const outcome = OUTCOME_BY_ID[q.outcomeId];
  const selected = Object.prototype.hasOwnProperty.call(state.answers, q.id)
    ? state.answers[q.id]
    : null;
  const isFlagged = Boolean(state.flagged[q.id]);

  document.getElementById("qCounter").textContent = `Soru ${state.currentIndex + 1} / ${state.questions.length} (${q.id})`;
  document.getElementById("qGradeBadge").textContent = `${q.grade}. Sınıf`;
  document.getElementById("qGradeBadge").className = `grade-pill g-${q.grade}`;
  document.getElementById("qOutcomeBadge").textContent = `${q.outcomeId} · ${outcome ? outcome.unit : ""}`;
  document.getElementById("qExamTag").textContent = `${q.examTag} · ${q.difficulty}`;

  const stemBox = document.getElementById("qStem");
  stemBox.innerHTML = q.stem;

  const svgBox = document.getElementById("qSvgWrap");
  if (q.svg) {
    svgBox.innerHTML = q.svg;
    svgBox.classList.remove("hidden");
  } else {
    svgBox.innerHTML = "";
    svgBox.classList.add("hidden");
  }

  const optionsWrap = document.getElementById("qOptions");
  optionsWrap.innerHTML = q.options
    .map((optHtml, idx) => {
      const active = selected === idx ? "selected" : "";
      return `
        <button type="button" class="option-btn ${active}" data-option-idx="${idx}">
          <span class="opt-letter">${OPTION_LETTERS[idx]}</span>
          <span class="opt-content">${optHtml}</span>
        </button>
      `;
    })
    .join("");

  optionsWrap.querySelectorAll(".option-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.optionIdx);
      state.answers[q.id] = idx;
      persistCurrentSession();
      renderQuestion();
      renderPalette();
    });
  });

  const flagBtn = document.getElementById("btnFlagQuestion");
  flagBtn.classList.toggle("flagged", isFlagged);
  flagBtn.textContent = isFlagged ? "🚩 İşaretli (Kaldır)" : "🏳️ Sonra Bak";

  document.getElementById("btnPrevQuestion").disabled = state.currentIndex === 0;
  const nextBtn = document.getElementById("btnNextQuestion");
  nextBtn.textContent =
    state.currentIndex === state.questions.length - 1 ? "Sınavı Bitir →" : "Sonraki Soru →";

  updateProgressBar();
}

function renderPalette() {
  const wrap = document.getElementById("questionPalette");
  const grades = [...new Set(state.questions.map((q) => q.grade))];

  wrap.innerHTML = grades
    .map((g) => {
      const gradeOutcomes = OUTCOMES.filter((o) => o.grade === g);
      return `
        <div class="pal-grade-block">
          <div class="pal-grade-title">${g}. Sınıf Kazanımları</div>
          ${gradeOutcomes
            .map((o) => {
              const oQuestions = state.questions
                .map((q, globalIdx) => ({ q, globalIdx }))
                .filter((x) => x.q.outcomeId === o.id);
              if (!oQuestions.length) return "";
              return `
                <div class="pal-outcome-row">
                  <span class="pal-outcome-code" title="${appEscapeHtml(o.title)}">${o.id}</span>
                  <div class="pal-btns">
                    ${oQuestions
                      .map(({ q, globalIdx }) => {
                        const isCurrent = globalIdx === state.currentIndex;
                        const isAnswered = Object.prototype.hasOwnProperty.call(state.answers, q.id);
                        const isFlagged = Boolean(state.flagged[q.id]);
                        const cls = [
                          "pal-btn",
                          isCurrent ? "is-current" : "",
                          isAnswered ? "is-answered" : "",
                          isFlagged ? "is-flagged" : ""
                        ]
                          .filter(Boolean)
                          .join(" ");
                        return `<button type="button" class="${cls}" data-qidx="${globalIdx}" title="${q.id}">${globalIdx + 1}</button>`;
                      })
                      .join("")}
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>
      `;
    })
    .join("");

  wrap.querySelectorAll(".pal-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.currentIndex = Number(btn.dataset.qidx);
      persistCurrentSession();
      renderQuestion();
      renderPalette();
    });
  });

  updateProgressBar();
}

function openFinishModal() {
  const answered = Object.keys(state.answers).length;
  const total = state.questions.length;
  const emptyCount = total - answered;
  const flaggedCount = Object.values(state.flagged).filter(Boolean).length;

  document.getElementById("finishModalBody").innerHTML = `
    <p><strong>${answered} / ${total}</strong> soruyu işaretlediniz.</p>
    ${emptyCount > 0 ? `<p class="warn-text">⚠️ <strong>${emptyCount} soru boş</strong> bırakıldı. Boş sorular kazanım başarısında doğru sayılmaz.</p>` : `<p class="ok-text">✅ Tüm sorular yanıtlandı.</p>`}
    ${flaggedCount > 0 ? `<p>🚩 Sonra bakmak üzere işaretlediğiniz <strong>${flaggedCount} soru</strong> bulunuyor.</p>` : ""}
    <p>Sınavı bitirdiğinizde A4 PDF karneniz oluşturulacak ve sonuçlarınız Google E-Tabloya gönderilecektir.</p>
  `;
  document.getElementById("finishModal").classList.remove("hidden");
}

async function finalizeExam() {
  document.getElementById("finishModal").classList.add("hidden");
  stopTimer();

  const report = gradeExam(
    state.student,
    state.modeId,
    state.questions,
    state.answers,
    state.elapsedSeconds
  );
  state.report = report;
  state.showSolutions = false;
  saveSession(null);

  saveSubmissionLocally(report, state.settings.appsScriptUrl ? "Gönderiliyor..." : "Yerel Kayıt");
  renderKarneView(report);
  showView("karne");

  await syncReportToSheets(report);
}

async function syncReportToSheets(report) {
  const banner = document.getElementById("sheetSyncBanner");
  if (!banner) return;

  if (!state.settings.appsScriptUrl) {
    banner.className = "sync-banner sync-warn no-print";
    banner.innerHTML = `
      <div>
        <strong>⚠️ Google E-Tablo Web Uygulaması URL'si tanımlı değil.</strong>
        Sonuçlarınız bu tarayıcıya güvenle kaydedildi. Sağ üstteki <strong>⚙️ E-Tablo</strong> düğmesinden Web App URL'sini ekledikten sonra tek tıkla gönderebilirsiniz.
      </div>
      <div class="sync-actions">
        <button type="button" class="btn btn-sm btn-outline" id="btnOpenSettingsFromBanner">⚙️ E-Tabloyu Bağla</button>
      </div>
    `;
    document.getElementById("btnOpenSettingsFromBanner")?.addEventListener("click", openSettingsModal);
    return;
  }

  banner.className = "sync-banner sync-loading no-print";
  banner.innerHTML = `<div>⏳ Sonuçlar, 18 kazanım matrisi ve tüm soru cevapları Google E-Tabloya gönderiliyor...</div>`;

  const result = await sendToGoogleSheets(report, state.settings.appsScriptUrl);
  if (result.ok) {
    saveSubmissionLocally(report, "E-Tabloya Gönderildi");
    banner.className = "sync-banner sync-ok no-print";
    banner.innerHTML = `
      <div>✅ <strong>${appEscapeHtml(result.message)}</strong></div>
      <div class="sync-actions">
        <a href="${EXAM_CONFIG.spreadsheetUrl}" target="_blank" rel="noopener" class="btn btn-sm btn-outline">📊 E-Tabloyu Aç</a>
      </div>
    `;
  } else {
    saveSubmissionLocally(report, "Gönderim Hatası");
    banner.className = "sync-banner sync-bad no-print";
    banner.innerHTML = `
      <div>❌ ${appEscapeHtml(result.message)}</div>
      <div class="sync-actions">
        <button type="button" class="btn btn-sm btn-primary" id="btnRetrySync">🔄 Tekrar Dene</button>
      </div>
    `;
    document.getElementById("btnRetrySync")?.addEventListener("click", () => syncReportToSheets(report));
  }
}

function renderKarneView(report) {
  document.getElementById("karneMount").innerHTML = renderKarneHtml(report);
  const solPanel = document.getElementById("solutionsPanel");
  solPanel.classList.add("hidden");
  document.getElementById("btnToggleSolutions").textContent = "📖 Çözümlü Cevap Anahtarını Göster";
  renderSolutionsList();
}

function renderSolutionsList() {
  const report = state.report;
  const listEl = document.getElementById("solutionsList");
  if (!report || !listEl) return;

  const filtered = report.items.filter((it) => {
    if (state.solutionFilter === "wrong") return it.status === "wrong";
    if (state.solutionFilter === "empty") return it.status === "empty";
    return true;
  });

  if (filtered.length === 0) {
    listEl.innerHTML = `<p class="empty-msg">Seçilen filtrede soru bulunmamaktadır.</p>`;
    return;
  }

  listEl.innerHTML = filtered
    .map((it) => {
      const badgeCls =
        it.status === "correct" ? "badge-tam" : it.status === "wrong" ? "badge-eksik" : "badge-warn";
      return `
        <article class="sol-card">
          <div class="sol-head">
            <div>
              <strong>${it.questionId}</strong> · ${it.grade}. Sınıf · ${it.outcomeId} (${appEscapeHtml(it.outcomeUnit)})
            </div>
            <span class="${badgeCls}">Senin Cevabın: ${it.studentOption} · Doğru: ${it.correctOption} (${it.statusLabel})</span>
          </div>
          <div class="sol-stem">${it.stem}</div>
          ${it.svg ? `<div class="sol-svg">${it.svg}</div>` : ""}
          <div class="sol-options">
            ${it.options
              .map((opt, idx) => {
                const isRight = idx === it.correctIndex;
                const isChosen = idx === it.selectedIndex;
                const cls = isRight
                  ? "sol-opt right"
                  : isChosen && !isRight
                    ? "sol-opt chosen-wrong"
                    : "sol-opt";
                return `<div class="${cls}"><strong>${OPTION_LETTERS[idx]})</strong> ${opt}</div>`;
              })
              .join("")}
          </div>
          <div class="sol-exp"><strong>Çözüm:</strong> ${appEscapeHtml(it.explanation)}</div>
        </article>
      `;
    })
    .join("");
}

function openSettingsModal() {
  document.getElementById("settingsSpreadsheetLink").href = EXAM_CONFIG.spreadsheetUrl;
  document.getElementById("settingsScriptUrl").value = state.settings.appsScriptUrl || "";
  document.getElementById("settingsDefaultSchool").value = state.settings.defaultSchoolName || "";
  document.getElementById("settingsTestResult").textContent = "";
  document.getElementById("settingsTestResult").className = "test-result";
  renderSavedSubmissionsTable();
  document.getElementById("settingsModal").classList.remove("hidden");
}

function renderSavedSubmissionsTable() {
  const wrap = document.getElementById("savedSubmissionsWrap");
  const list = getSavedSubmissions();
  if (!list.length) {
    wrap.innerHTML = `<p class="empty-msg">Bu bilgisayarda henüz tamamlanmış sınav kaydı yok.</p>`;
    return;
  }
  wrap.innerHTML = `
    <table class="saved-table">
      <thead>
        <tr>
          <th>Tarih</th>
          <th>Öğrenci</th>
          <th>Sınıf</th>
          <th>Net / %</th>
          <th>Kazanım</th>
          <th>E-Tablo</th>
          <th>İşlem</th>
        </tr>
      </thead>
      <tbody>
        ${list
          .map(
            (r, idx) => `
            <tr>
              <td>${appEscapeHtml(r.submittedAt)}</td>
              <td><strong>${appEscapeHtml(r.student.fullName)}</strong></td>
              <td>${appEscapeHtml(r.student.className)}</td>
              <td>${r.summary.net} (%${r.summary.percent})</td>
              <td>${r.summary.achievedOutcomes}/${r.summary.totalOutcomes}</td>
              <td>${appEscapeHtml(r.sheetSyncStatus || "Yerel")}</td>
              <td><button type="button" class="btn btn-xs btn-outline" data-open-report="${idx}">Karne</button></td>
            </tr>`
          )
          .join("")}
      </tbody>
    </table>
  `;

  wrap.querySelectorAll("[data-open-report]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const r = list[Number(btn.dataset.openReport)];
      if (!r) return;
      state.report = r;
      document.getElementById("settingsModal").classList.add("hidden");
      renderKarneView(r);
      showView("karne");
      syncReportToSheetsBannerOnly(r);
    });
  });
}

function syncReportToSheetsBannerOnly(report) {
  const banner = document.getElementById("sheetSyncBanner");
  if (!banner) return;
  banner.className = "sync-banner sync-ok no-print";
  banner.innerHTML = `
    <div>📁 Kayıtlı karne görüntüleniyor (Durum: <strong>${appEscapeHtml(report.sheetSyncStatus || "Yerel")}</strong>).</div>
    <div class="sync-actions">
      <button type="button" class="btn btn-sm btn-primary" id="btnResendSaved">📊 E-Tabloya Gönder</button>
    </div>
  `;
  document.getElementById("btnResendSaved")?.addEventListener("click", () => syncReportToSheets(report));
}

function bindEvents() {
  document.getElementById("studentForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const student = {
      fullName: document.getElementById("inputFullName").value.trim(),
      schoolName: document.getElementById("inputSchoolName").value.trim(),
      className: document.getElementById("inputClassName").value.trim(),
      schoolNo: document.getElementById("inputSchoolNo").value.trim(),
      track: document.getElementById("inputTrack").value
    };
    const modeId = document.getElementById("inputMode").value;
    if (!student.fullName || !student.schoolName || !student.className || !student.schoolNo) {
      alert("Lütfen tüm zorunlu öğrenci ve okul bilgilerini eksiksiz doldurun.");
      return;
    }
    startExam(student, modeId, null);
  });

  document.getElementById("btnResumeExam").addEventListener("click", () => {
    const saved = loadSession();
    if (saved && saved.student) {
      startExam(saved.student, saved.modeId || "full", saved);
    }
  });
  document.getElementById("btnDiscardSession").addEventListener("click", () => {
    saveSession(null);
    renderLandingState();
  });

  document.getElementById("btnPrevQuestion").addEventListener("click", () => {
    if (state.currentIndex > 0) {
      state.currentIndex -= 1;
      persistCurrentSession();
      renderQuestion();
      renderPalette();
    }
  });
  document.getElementById("btnNextQuestion").addEventListener("click", () => {
    if (state.currentIndex < state.questions.length - 1) {
      state.currentIndex += 1;
      persistCurrentSession();
      renderQuestion();
      renderPalette();
    } else {
      openFinishModal();
    }
  });
  document.getElementById("btnClearAnswer").addEventListener("click", () => {
    const q = state.questions[state.currentIndex];
    if (!q) return;
    delete state.answers[q.id];
    persistCurrentSession();
    renderQuestion();
    renderPalette();
  });
  document.getElementById("btnFlagQuestion").addEventListener("click", () => {
    const q = state.questions[state.currentIndex];
    if (!q) return;
    state.flagged[q.id] = !state.flagged[q.id];
    persistCurrentSession();
    renderQuestion();
    renderPalette();
  });

  document.getElementById("btnFinishExam").addEventListener("click", openFinishModal);
  document.getElementById("btnCancelFinish").addEventListener("click", () => {
    document.getElementById("finishModal").classList.add("hidden");
  });
  document.getElementById("btnConfirmFinish").addEventListener("click", finalizeExam);

  document.addEventListener("keydown", (e) => {
    if (state.view !== "exam") return;
    if (!document.getElementById("finishModal").classList.contains("hidden")) return;
    if (!document.getElementById("settingsModal").classList.contains("hidden")) return;
    if (e.key === "ArrowRight" && state.currentIndex < state.questions.length - 1) {
      state.currentIndex += 1;
      renderQuestion();
      renderPalette();
    } else if (e.key === "ArrowLeft" && state.currentIndex > 0) {
      state.currentIndex -= 1;
      renderQuestion();
      renderPalette();
    }
  });

  document.getElementById("btnPrintPdf").addEventListener("click", () => {
    if (state.report) printKarnePdf(state.report);
  });
  document.getElementById("btnSendSheetsManual").addEventListener("click", () => {
    if (state.report) syncReportToSheets(state.report);
  });
  document.getElementById("btnExportSingleCsv").addEventListener("click", () => {
    if (!state.report) return;
    const safeName = (state.report.student.fullName || "Ogrenci").replace(/\s+/g, "_");
    exportSubmissionsCsv([state.report], `Karne_${safeName}.csv`);
  });
  document.getElementById("btnToggleSolutions").addEventListener("click", () => {
    state.showSolutions = !state.showSolutions;
    document.getElementById("solutionsPanel").classList.toggle("hidden", !state.showSolutions);
    document.getElementById("btnToggleSolutions").textContent = state.showSolutions
      ? "📖 Çözümlü Cevap Anahtarını Gizle"
      : "📖 Çözümlü Cevap Anahtarını Göster";
  });
  document.querySelectorAll("[data-sol-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.solutionFilter = btn.dataset.solFilter;
      document.querySelectorAll("[data-sol-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderSolutionsList();
    });
  });
  document.getElementById("btnNewStudent").addEventListener("click", () => {
    stopTimer();
    state.student = null;
    state.report = null;
    document.getElementById("studentForm").reset();
    showView("landing");
    renderLandingState();
  });

  document.getElementById("btnOpenSettings").addEventListener("click", openSettingsModal);
  document.getElementById("btnCloseSettings").addEventListener("click", () => {
    document.getElementById("settingsModal").classList.add("hidden");
  });
  document.getElementById("btnSaveSettings").addEventListener("click", () => {
    state.settings = {
      appsScriptUrl: document.getElementById("settingsScriptUrl").value.trim(),
      defaultSchoolName: document.getElementById("settingsDefaultSchool").value.trim()
    };
    saveSettings(state.settings);
    updateSheetIndicator();
    const resEl = document.getElementById("settingsTestResult");
    resEl.textContent = "✅ Ayarlar kaydedildi.";
    resEl.className = "test-result ok";
    renderLandingState();
  });
  document.getElementById("btnTestSheets").addEventListener("click", async () => {
    const url = document.getElementById("settingsScriptUrl").value.trim();
    const resEl = document.getElementById("settingsTestResult");
    resEl.textContent = "⏳ Bağlantı test ediliyor...";
    resEl.className = "test-result";
    const result = await testSheetsConnection(url);
    resEl.textContent = (result.ok ? "✅ " : "❌ ") + result.message;
    resEl.className = result.ok ? "test-result ok" : "test-result bad";
  });
  document.getElementById("btnCopyGasCode").addEventListener("click", async () => {
    const code = window.__GAS_CODE__ || "";
    const resEl = document.getElementById("settingsTestResult");
    if (!code) {
      resEl.textContent = "Apps Script kodu proje klasöründeki google-apps-script.gs dosyasında yer almaktadır.";
      resEl.className = "test-result";
      return;
    }
    try {
      await navigator.clipboard.writeText(code);
      resEl.textContent = "✅ Apps Script kodu panoya kopyalandı! E-Tablo → Uzantılar → Apps Script içine yapıştırın.";
      resEl.className = "test-result ok";
    } catch (_) {
      resEl.textContent = "Panoya kopyalama engellendi; proje klasöründeki google-apps-script.gs dosyasını açıp kopyalayabilirsiniz.";
      resEl.className = "test-result bad";
    }
  });
  document.getElementById("btnExportAllCsv").addEventListener("click", () => {
    const list = getSavedSubmissions();
    if (!list.length) {
      alert("İndirilecek kayıt bulunamadı.");
      return;
    }
    exportSubmissionsCsv(list, "MEB_12_Matematik_Tum_Sinif_Sonuclari.csv");
  });
}

function initApp() {
  bindEvents();
  renderLandingState();
  showView("landing");
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp);
  } else {
    initApp();
  }
}
