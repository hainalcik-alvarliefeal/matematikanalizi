import { EXAM_CONFIG } from "./config.js";

export function buildSheetsPayload(report) {
  return {
    submittedAt: report.submittedAt,
    student: report.student,
    modeId: report.modeId,
    modeLabel: report.modeLabel,
    elapsedText: report.elapsedText,
    summary: report.summary,
    gradeStats: report.gradeStats,
    examTypeStats: report.examTypeStats,
    outcomesMap: report.outcomesMap,
    tamList: report.tamKonular.map((o) => `${o.id} ${o.unit} (%${o.percent})`),
    eksikList: report.priorityEksik.map((o) => `${o.id} ${o.unit} (%${o.percent})`),
    priorityPlan: report.weeklyPlan.map((w) => `${w.week}: ${w.focus}`),
    answerSummary: report.answerSummary,
    items: report.items.map((i) => ({
      questionId: i.questionId,
      gradeLabel: i.gradeLabel,
      examTag: i.examTag,
      outcomeId: i.outcomeId,
      outcomeTitle: i.outcomeTitle,
      studentOption: i.studentOption,
      correctOption: i.correctOption,
      statusLabel: i.statusLabel
    }))
  };
}

export async function testSheetsConnection(scriptUrl) {
  const url = (scriptUrl || "").trim();
  if (!url) {
    return { ok: false, message: "Lütfen önce Google Apps Script Web Uygulaması URL'sini girin." };
  }
  try {
    const res = await fetch(url, { method: "GET", mode: "cors", cache: "no-store" });
    const data = await res.json();
    if (data && data.status === "ok") {
      return { ok: true, message: "Google E-Tablo bağlantısı aktif ve doğrulandı." };
    }
    return { ok: false, message: "Sunucu yanıtı beklenenden farklı: " + JSON.stringify(data) };
  } catch (err) {
    return {
      ok: false,
      message: "Bağlantı test edilemedi (" + (err && err.message ? err.message : String(err)) + "). Web uygulaması erişiminin 'Herkes' olarak dağıtıldığından emin olun."
    };
  }
}

export async function sendToGoogleSheets(report, scriptUrl) {
  const url = (scriptUrl || "").trim();
  if (!url) {
    return {
      ok: false,
      mode: "not_configured",
      message: "Apps Script Web Uygulaması URL'si henüz tanımlanmadı. Sağ üstteki '⚙️ E-Tablo' panelinden 30 saniyede bağlayabilirsiniz."
    };
  }

  const payload = buildSheetsPayload(report);
  const body = JSON.stringify(payload);

  try {
    const res = await fetch(url, {
      method: "POST",
      mode: "cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body
    });
    if (res.ok) {
      const json = await res.json().catch(() => ({}));
      if (!json.status || json.status === "success") {
        return {
          ok: true,
          mode: "cors",
          message: "Sonuçlar ve 3 sekmelik analiz Google E-Tabloya başarıyla kaydedildi."
        };
      }
      return {
        ok: false,
        mode: "script_error",
        message: "Apps Script hatası: " + (json.message || "Bilinmeyen hata")
      };
    }
  } catch (_) {
    // file:// veya katı CORS durumunda no-cors yedek gönderimi
    try {
      await fetch(url, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body
      });
      return {
        ok: true,
        mode: "no-cors",
        message: "Veri Google E-Tabloya iletildi (tarayıcı yerel modunda olduğu için yanıt okunamadı; E-Tablodan kontrol ediniz)."
      };
    } catch (err2) {
      return {
        ok: false,
        mode: "network_error",
        message: "Gönderim başarısız: " + (err2 && err2.message ? err2.message : String(err2))
      };
    }
  }

  return {
    ok: false,
    mode: "unknown",
    message: "Google E-Tabloya gönderim tamamlanamadı."
  };
}

export function getSavedSubmissions() {
  try {
    const raw = localStorage.getItem(EXAM_CONFIG.storageKeys.submissions);
    return raw ? JSON.parse(raw) : [];
  } catch (_) {
    return [];
  }
}

export function saveSubmissionLocally(report, sheetSyncStatus = "Bekliyor") {
  try {
    const list = getSavedSubmissions();
    const idx = list.findIndex((r) => r.reportId === report.reportId);
    const entry = {
      ...report,
      sheetSyncStatus
    };
    if (idx >= 0) {
      list[idx] = entry;
    } else {
      list.unshift(entry);
    }
    localStorage.setItem(EXAM_CONFIG.storageKeys.submissions, JSON.stringify(list.slice(0, 60)));
  } catch (_) {}
}

function csvEscape(val) {
  const s = String(val === null || val === undefined ? "" : val).replace(/"/g, '""');
  return `"${s}"`;
}

export function exportSubmissionsCsv(reports, filename = "MEB_12_Matematik_Sonuclar.csv") {
  const headers = [
    "Tarih / Saat",
    "Ad Soyad",
    "Okul Adı",
    "Sınıf / Şube",
    "Okul No",
    "Alan / Hedef",
    "Sınav Modu",
    "Süre",
    "Doğru",
    "Yanlış",
    "Boş",
    "Net (4Y=1D)",
    "Başarı (%)",
    "Gerçekleşen Kazanım",
    "Toplam Kazanım",
    "Kazanım Başarı (%)",
    "9. Sınıf (%)",
    "10. Sınıf (%)",
    "11. Sınıf (%)",
    "TYT (%)",
    "AYT (%)",
    "Tam Kazanımlar (>=%75)",
    "Eksik Kazanımlar (<%75)",
    "Cevap Özeti"
  ];

  const rows = reports.map((r) => [
    r.submittedAt,
    r.student.fullName,
    r.student.schoolName,
    r.student.className,
    r.student.schoolNo,
    r.student.track,
    r.modeLabel,
    r.elapsedText,
    r.summary.correct,
    r.summary.wrong,
    r.summary.empty,
    r.summary.net,
    r.summary.percent,
    r.summary.achievedOutcomes,
    r.summary.totalOutcomes,
    r.summary.outcomeMasteryPercent,
    r.gradeStats["9"] ?? "",
    r.gradeStats["10"] ?? "",
    r.gradeStats["11"] ?? "",
    r.examTypeStats.TYT ?? "",
    r.examTypeStats.AYT ?? "",
    r.tamKonular.map((o) => `${o.id} ${o.unit} (%${o.percent})`).join(" | "),
    r.priorityEksik.map((o) => `${o.id} ${o.unit} (%${o.percent})`).join(" | "),
    r.answerSummary
  ]);

  const csvContent =
    "\uFEFF" +
    [headers, ...rows].map((row) => row.map(csvEscape).join(";")).join("\r\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  setTimeout(() => {
    URL.revokeObjectURL(link.href);
    link.remove();
  }, 300);
}
