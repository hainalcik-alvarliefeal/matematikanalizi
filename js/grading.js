import { EXAM_CONFIG, EXAM_MODES } from "./config.js";
import { OUTCOMES, OUTCOME_BY_ID } from "./data/curriculum.js";

export const OPTION_LETTERS = ["A", "B", "C", "D", "E"];

export function formatDuration(seconds) {
  const sec = Math.max(0, Math.floor(Number(seconds) || 0));
  const mins = Math.floor(sec / 60);
  const rem = sec % 60;
  return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

export function formatTurkishDateTime(dateInput = new Date()) {
  const d = dateInput instanceof Date ? dateInput : new Date(dateInput);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

export function getOverallLevel(percent) {
  if (percent >= 85) return "Çok İyi (12. Sınıf ve YKS Hazır)";
  if (percent >= 75) return "İyi (Temel Yeterli · İleri Pekiştirme)";
  if (percent >= 55) return "Orta (Kısmi Eksik · Telafi Gerekli)";
  if (percent >= 35) return "Geliştirilmeli (Temel Tekrar Şart)";
  return "Kritik Düzey (Acil Altyapı Programı)";
}

function buildWeeklyPlan(priorityEksik) {
  if (priorityEksik.length === 0) {
    return [
      {
        week: "1–2. Hafta",
        focus: "12. Sınıf İleri Kazanım Geçişi",
        detail: "Tüm ön koşul kazanımlarda ≥%75 başarı sağlandı. Logaritma, Diziler ve Limit konularına doğrudan geçiş yapılabilir."
      },
      {
        week: "3–4. Hafta",
        focus: "TYT Hız & AYT Deneme Rutini",
        detail: "Haftalık 2 TYT Matematik branş denemesi (40 soru / 50 dk) ve yeni nesil geometri soru çözümüne devam edilmelidir."
      }
    ];
  }

  const buckets = [
    { week: "1. Hafta", items: [] },
    { week: "2. Hafta", items: [] },
    { week: "3. Hafta", items: [] },
    { week: "4. Hafta", items: [] }
  ];

  // En düşük puanlı ve alt sınıf (9->10->11) kazanımlara öncelik ver
  const sortedForStudy = [...priorityEksik].sort((a, b) => {
    if (a.percent !== b.percent) return a.percent - b.percent;
    return a.grade - b.grade;
  });

  sortedForStudy.forEach((o, idx) => {
    buckets[idx % 4].items.push(o);
  });

  return buckets
    .filter((b) => b.items.length > 0)
    .map((b) => ({
      week: b.week,
      focus: b.items.map((x) => `${x.id} ${x.unit}`).join(" · "),
      detail: b.items.map((x) => `• [${x.id} - %${x.percent}] ${x.studyTip}`).join("\n")
    }));
}

export function gradeExam(student, modeId, questions, answersMap, elapsedSeconds = 0) {
  const mode = EXAM_MODES[modeId] || EXAM_MODES.full;
  const submittedAt = formatTurkishDateTime(new Date());

  const items = questions.map((q) => {
    const selectedRaw = answersMap && Object.prototype.hasOwnProperty.call(answersMap, q.id)
      ? answersMap[q.id]
      : null;
    const selectedIndex =
      selectedRaw !== null && selectedRaw !== undefined && selectedRaw !== ""
        ? Number(selectedRaw)
        : null;

    const outcome = OUTCOME_BY_ID[q.outcomeId] || {
      id: q.outcomeId,
      title: q.outcomeId,
      unit: q.outcomeId
    };

    let status = "empty";
    let statusLabel = "Boş";
    if (selectedIndex !== null && !Number.isNaN(selectedIndex)) {
      if (selectedIndex === q.answer) {
        status = "correct";
        statusLabel = "Doğru";
      } else {
        status = "wrong";
        statusLabel = "Yanlış";
      }
    }

    return {
      questionId: q.id,
      outcomeId: q.outcomeId,
      outcomeTitle: outcome.title,
      outcomeUnit: outcome.unit,
      grade: q.grade,
      gradeLabel: `${q.grade}. Sınıf`,
      examTag: q.examTag,
      difficulty: q.difficulty,
      stem: q.stem,
      svg: q.svg || "",
      options: q.options,
      explanation: q.explanation,
      selectedIndex,
      studentOption: selectedIndex !== null ? OPTION_LETTERS[selectedIndex] : "Boş",
      correctIndex: q.answer,
      correctOption: OPTION_LETTERS[q.answer],
      status,
      statusLabel
    };
  });

  const correct = items.filter((i) => i.status === "correct").length;
  const wrong = items.filter((i) => i.status === "wrong").length;
  const empty = items.filter((i) => i.status === "empty").length;
  const total = items.length;
  const net = Number((correct - wrong / 4).toFixed(2));
  const percent = total > 0 ? Math.round((correct / total) * 100) : 0;

  const activeGrades = new Set(questions.map((q) => q.grade));
  const activeOutcomes = OUTCOMES.filter((o) => activeGrades.has(o.grade));

  const outcomeReports = activeOutcomes.map((outcome) => {
    const oItems = items.filter((it) => it.outcomeId === outcome.id);
    const correctCount = oItems.filter((it) => it.status === "correct").length;
    const wrongCount = oItems.filter((it) => it.status === "wrong").length;
    const emptyCount = oItems.filter((it) => it.status === "empty").length;
    const totalCount = oItems.length || EXAM_CONFIG.questionsPerOutcome;
    const oPercent = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
    const achieved = oPercent >= EXAM_CONFIG.masteryThreshold;

    let statusLabel = "TAM (Gerçekleşti)";
    let statusClass = "tam";
    if (!achieved) {
      if (oPercent >= 50) {
        statusLabel = "EKSİK (Geliştirilmeli)";
        statusClass = "gelistirilmeli";
      } else {
        statusLabel = "EKSİK (Temel Eksik)";
        statusClass = "eksik";
      }
    }

    return {
      ...outcome,
      correctCount,
      wrongCount,
      emptyCount,
      totalCount,
      percent: oPercent,
      achieved,
      statusLabel,
      statusClass,
      itemResults: oItems.map((it) => ({
        questionId: it.questionId,
        studentOption: it.studentOption,
        correctOption: it.correctOption,
        status: it.status
      }))
    };
  });

  const tamKonular = outcomeReports.filter((o) => o.achieved);
  const eksikKonular = outcomeReports.filter((o) => !o.achieved);
  const priorityEksik = [...eksikKonular].sort((a, b) => a.percent - b.percent);

  const achievedOutcomes = tamKonular.length;
  const missingOutcomes = eksikKonular.length;
  const totalOutcomes = outcomeReports.length;
  const outcomeMasteryPercent = totalOutcomes > 0 ? Math.round((achievedOutcomes / totalOutcomes) * 100) : 0;

  const gradeStats = {};
  [9, 10, 11].forEach((g) => {
    const gItems = items.filter((i) => i.grade === g);
    if (gItems.length === 0) {
      gradeStats[String(g)] = null;
    } else {
      const gCorrect = gItems.filter((i) => i.status === "correct").length;
      gradeStats[String(g)] = Math.round((gCorrect / gItems.length) * 100);
    }
  });

  const tytItems = items.filter((i) => i.examTag.includes("TYT"));
  const aytItems = items.filter((i) => i.examTag.includes("AYT"));
  const examTypeStats = {
    TYT: tytItems.length
      ? Math.round((tytItems.filter((i) => i.status === "correct").length / tytItems.length) * 100)
      : null,
    AYT: aytItems.length
      ? Math.round((aytItems.filter((i) => i.status === "correct").length / aytItems.length) * 100)
      : null
  };

  const outcomesMap = {};
  OUTCOMES.forEach((o) => {
    const found = outcomeReports.find((r) => r.id === o.id);
    outcomesMap[o.id] = found ? found.percent : "";
  });

  const weeklyPlan = buildWeeklyPlan(priorityEksik);
  const answerSummary = items.map((i) => `${i.questionId}:${i.studentOption === "Boş" ? "-" : i.studentOption}`).join(" ");

  return {
    reportId: `RPT-${Date.now()}`,
    submittedAt,
    student: {
      fullName: (student.fullName || "").trim(),
      schoolName: (student.schoolName || "").trim(),
      className: (student.className || "").trim(),
      schoolNo: (student.schoolNo || "").trim(),
      track: (student.track || "Sayısal").trim()
    },
    modeId: mode.id,
    modeLabel: mode.label,
    elapsedSeconds,
    elapsedText: formatDuration(elapsedSeconds),
    summary: {
      total,
      correct,
      wrong,
      empty,
      net,
      percent,
      achievedOutcomes,
      missingOutcomes,
      totalOutcomes,
      outcomeMasteryPercent,
      overallLevel: getOverallLevel(percent)
    },
    gradeStats,
    examTypeStats,
    outcomesMap,
    outcomeReports,
    tamKonular,
    eksikKonular,
    priorityEksik,
    weeklyPlan,
    items,
    answerSummary
  };
}
