export const EXAM_CONFIG = {
  appTitle: "MEB 12. Sınıf TYT–AYT Matematik Hazırbulunuşluk Sınavı",
  appSubtitle: "9., 10. ve 11. Sınıf Müfredatı Kazanım Tarama, A4 Karne ve Google E-Tablolar Sistemi",
  masteryThreshold: 75,
  questionsPerOutcome: 4,
  spreadsheetId: "174c3bAMAJxKgy1Ud6YA7vdpGGSyEY293OAgJuXlcnik",
  spreadsheetUrl: "https://docs.google.com/spreadsheets/d/174c3bAMAJxKgy1Ud6YA7vdpGGSyEY293OAgJuXlcnik/edit",
  defaultAppsScriptUrl: "",
  storageKeys: {
    session: "meb12_math_exam_session_v1",
    settings: "meb12_math_exam_settings_v1",
    submissions: "meb12_math_exam_submissions_v1"
  }
};

export const EXAM_MODES = {
  full: {
    id: "full",
    label: "Tam Tarama (9–11. Sınıf · 72 Soru)",
    description: "18 MEB kazanımının tamamını (her kazanım 4 soru) ölçer. TYT ve AYT tam teşhis için önerilir.",
    grades: [9, 10, 11],
    recommendedMinutes: 90
  },
  grade9: {
    id: "grade9",
    label: "9. Sınıf Tarama (TYT Temeli · 24 Soru)",
    description: "9. sınıfın 6 temel TYT kazanımını (her biri 4 soru) ölçer.",
    grades: [9],
    recommendedMinutes: 30
  },
  grade10: {
    id: "grade10",
    label: "10. Sınıf Tarama (TYT–AYT Geçiş · 24 Soru)",
    description: "10. sınıfın 6 kazanımını (her biri 4 soru) ölçer.",
    grades: [10],
    recommendedMinutes: 30
  },
  grade11: {
    id: "grade11",
    label: "11. Sınıf Tarama (AYT Altyapısı · 24 Soru)",
    description: "11. sınıfın 6 ileri düzey AYT kazanımını (her biri 4 soru) ölçer.",
    grades: [11],
    recommendedMinutes: 35
  }
};
