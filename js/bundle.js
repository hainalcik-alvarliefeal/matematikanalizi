/* MEB 12. Sınıf TYT-AYT Matematik Hazırbulunuşluk Sınavı — Tek Dosya Paket (file:// ve HTTP uyumlu) */
(function () {
  "use strict";
  window.__GAS_CODE__ = "/**\n * MEB 12. Sınıf TYT–AYT Matematik Hazırbulunuşluk Sınavı\n * Google E-Tablolar Canlı Veri Alıcısı\n *\n * Hedef E-Tablo ID: 174c3bAMAJxKgy1Ud6YA7vdpGGSyEY293OAgJuXlcnik\n *\n * KURULUM (Tek Seferlik — 30 Saniye):\n * 1. Google E-Tablonuzu açın -> Uzantılar -> Apps Script\n * 2. Var olan kodu silip bu dosyanın tamamını yapıştırın ve kaydedin (Ctrl+S).\n * 3. Dağıt -> Yeni dağıtım -> Tür: \"Web uygulaması\"\n *    - Yürütme: \"Ben (hai.nalcik@gmail.com)\"\n *    - Erişim yetkisi: \"Herkes\" (öğrencilerin oturum açmadan gönderebilmesi için)\n * 4. Verilen \".../exec\" URL'sini kopyalayıp sınav uygulamasındaki \"⚙️ E-Tablo\" ayarına yapıştırın.\n */\n\nvar TARGET_SPREADSHEET_ID = '174c3bAMAJxKgy1Ud6YA7vdpGGSyEY293OAgJuXlcnik';\n\nvar OUTCOME_CODES = [\n  'K9.1', 'K9.2', 'K9.3', 'K9.4', 'K9.5', 'K9.6',\n  'K10.1', 'K10.2', 'K10.3', 'K10.4', 'K10.5', 'K10.6',\n  'K11.1', 'K11.2', 'K11.3', 'K11.4', 'K11.5', 'K11.6'\n];\n\nfunction getSpreadsheet_() {\n  try {\n    var active = SpreadsheetApp.getActiveSpreadsheet();\n    if (active) return active;\n  } catch (err) {}\n  return SpreadsheetApp.openById(TARGET_SPREADSHEET_ID);\n}\n\nfunction doGet(e) {\n  return ContentService\n    .createTextOutput(JSON.stringify({\n      status: 'ok',\n      message: 'MEB 12. Sinif TYT-AYT Matematik Hazirbulunusluk Sinavi E-Tablo baglantisi aktif.',\n      spreadsheetId: TARGET_SPREADSHEET_ID\n    }))\n    .setMimeType(ContentService.MimeType.JSON);\n}\n\nfunction doPost(e) {\n  var lock = LockService.getScriptLock();\n  lock.tryLock(20000);\n\n  try {\n    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';\n    var payload = JSON.parse(raw);\n\n    var ss = getSpreadsheet_();\n    var summarySheet = ss.getSheetByName('Ogrenci_Sonuclari') || ss.insertSheet('Ogrenci_Sonuclari');\n    var matrixSheet = ss.getSheetByName('Kazanim_Matrisi') || ss.insertSheet('Kazanim_Matrisi');\n    var detailSheet = ss.getSheetByName('Soru_Bazli_Cevaplar') || ss.insertSheet('Soru_Bazli_Cevaplar');\n\n    ensureHeaders_(summarySheet, [\n      'Tarih / Saat',\n      'Ad Soyad',\n      'Okul Adı',\n      'Sınıf / Şube',\n      'Okul No',\n      'Alan / Hedef',\n      'Sınav Modu',\n      'Süre',\n      'Doğru',\n      'Yanlış',\n      'Boş',\n      'Net (4Y=1D)',\n      'Başarı (%)',\n      'Gerçekleşen Kazanım',\n      'Toplam Kazanım',\n      'Kazanım Başarı (%)',\n      'Genel Düzey',\n      '9. Sınıf (%)',\n      '10. Sınıf (%)',\n      '11. Sınıf (%)',\n      'TYT (%)',\n      'AYT (%)',\n      'Tam Kazanımlar (>=%75)',\n      'Eksik Kazanımlar (<%75)',\n      'Öncelikli Çalışma Önerisi',\n      'Cevap Özeti'\n    ]);\n\n    ensureHeaders_(matrixSheet, [\n      'Tarih / Saat',\n      'Ad Soyad',\n      'Sınıf / Şube',\n      'Okul No'\n    ].concat(OUTCOME_CODES).concat([\n      'Tam Sayısı (>=%75)',\n      'Eksik Sayısı (<%75)'\n    ]));\n\n    ensureHeaders_(detailSheet, [\n      'Tarih / Saat',\n      'Ad Soyad',\n      'Okul Adı',\n      'Sınıf / Şube',\n      'Okul No',\n      'Soru No',\n      'Sınıf Düzeyi',\n      'YKS Türü',\n      'Kazanım Kodu',\n      'Kazanım Adı',\n      'Öğrenci Cevabı',\n      'Doğru Cevap',\n      'Sonuç'\n    ]);\n\n    var timestamp = payload.submittedAt || Utilities.formatDate(new Date(), 'Europe/Istanbul', 'yyyy-MM-dd HH:mm:ss');\n    var student = payload.student || {};\n    var summary = payload.summary || {};\n    var gradeStats = payload.gradeStats || {};\n    var examTypeStats = payload.examTypeStats || {};\n    var outcomesMap = payload.outcomesMap || {};\n\n    // 1. Ogrenci_Sonuclari sekmesine özet satırı yaz\n    summarySheet.appendRow([\n      timestamp,\n      student.fullName || '',\n      student.schoolName || '',\n      student.className || '',\n      student.schoolNo || '',\n      student.track || '',\n      payload.modeLabel || '',\n      payload.elapsedText || '',\n      Number(summary.correct || 0),\n      Number(summary.wrong || 0),\n      Number(summary.empty || 0),\n      Number(summary.net || 0),\n      Number(summary.percent || 0),\n      Number(summary.achievedOutcomes || 0),\n      Number(summary.totalOutcomes || 0),\n      Number(summary.outcomeMasteryPercent || 0),\n      summary.overallLevel || '',\n      gradeStats['9'] !== null && gradeStats['9'] !== undefined ? Number(gradeStats['9']) : '',\n      gradeStats['10'] !== null && gradeStats['10'] !== undefined ? Number(gradeStats['10']) : '',\n      gradeStats['11'] !== null && gradeStats['11'] !== undefined ? Number(gradeStats['11']) : '',\n      examTypeStats.TYT !== null && examTypeStats.TYT !== undefined ? Number(examTypeStats.TYT) : '',\n      examTypeStats.AYT !== null && examTypeStats.AYT !== undefined ? Number(examTypeStats.AYT) : '',\n      (payload.tamList || []).join(' | '),\n      (payload.eksikList || []).join(' | '),\n      (payload.priorityPlan || []).join(' | '),\n      payload.answerSummary || ''\n    ]);\n\n    // 2. Kazanim_Matrisi sekmesine 18 kazanımın yüzde değerlerini yaz\n    var matrixRow = [\n      timestamp,\n      student.fullName || '',\n      student.className || '',\n      student.schoolNo || ''\n    ];\n    for (var i = 0; i < OUTCOME_CODES.length; i++) {\n      var code = OUTCOME_CODES[i];\n      var val = outcomesMap[code];\n      matrixRow.push(val !== null && val !== undefined && val !== '' ? Number(val) : '');\n    }\n    matrixRow.push(Number(summary.achievedOutcomes || 0));\n    matrixRow.push(Number(summary.missingOutcomes || 0));\n    matrixSheet.appendRow(matrixRow);\n\n    // 3. Soru_Bazli_Cevaplar sekmesine tüm soru cevaplarını toplu yaz\n    var items = payload.items || [];\n    if (items.length > 0) {\n      var detailRows = items.map(function (item) {\n        return [\n          timestamp,\n          student.fullName || '',\n          student.schoolName || '',\n          student.className || '',\n          student.schoolNo || '',\n          item.questionId || '',\n          item.gradeLabel || '',\n          item.examTag || '',\n          item.outcomeId || '',\n          item.outcomeTitle || '',\n          item.studentOption || 'Boş',\n          item.correctOption || '',\n          item.statusLabel || ''\n        ];\n      });\n      var startRow = detailSheet.getLastRow() + 1;\n      detailSheet.getRange(startRow, 1, detailRows.length, detailRows[0].length).setValues(detailRows);\n    }\n\n    return ContentService\n      .createTextOutput(JSON.stringify({\n        status: 'success',\n        timestamp: timestamp,\n        spreadsheetId: ss.getId()\n      }))\n      .setMimeType(ContentService.MimeType.JSON);\n\n  } catch (err) {\n    return ContentService\n      .createTextOutput(JSON.stringify({ status: 'error', message: String(err) }))\n      .setMimeType(ContentService.MimeType.JSON);\n  } finally {\n    try {\n      lock.releaseLock();\n    } catch (ignore) {}\n  }\n}\n\nfunction ensureHeaders_(sheet, headers) {\n  if (sheet.getLastRow() === 0) {\n    sheet.appendRow(headers);\n    sheet.getRange(1, 1, 1, headers.length)\n      .setFontWeight('bold')\n      .setBackground('#0f2b46')\n      .setFontColor('#ffffff');\n    sheet.setFrozenRows(1);\n  }\n}\n";

  // ===== js/config.js =====
const EXAM_CONFIG = {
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
const EXAM_MODES = {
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

  // ===== js/data/curriculum.js =====
const OUTCOMES = [
  // 9. SINIF (TYT Temeli)
  {
    id: "K9.1",
    grade: 9,
    mebCode: "9.1.1 / 9.2.1",
    unit: "Mantık ve Kümeler",
    title: "Mantık Bağlaçları, Niceleyiciler ve Küme İşlemleri",
    examTag: "TYT",
    prereqFor12: "Matematiksel akıl yürütme, fonksiyon tanım/değer kümeleri ve olasılık olay uzayı.",
    studyTip: "Bileşik önermelerin doğruluk tabloları (özellikle ise/ancak ve ancak) ile Venn şeması küme problemlerinden 40 temel soru çöz."
  },
  {
    id: "K9.2",
    grade: 9,
    mebCode: "9.3.1 / 9.3.2",
    unit: "Sayılar ve Bölünebilme",
    title: "Sayı Kümeleri, Bölünebilme Kuralları ve EBOB–EKOK",
    examTag: "TYT",
    prereqFor12: "Diziler, tam sayı çözüm kümeleri ve polinom katsayı analizleri.",
    studyTip: "Tek-çift sayı analizleri, 3-4-5-9-11 bölünebilme kuralları ve EBOB-EKOK periyodik tekrar problemlerini tekrar et."
  },
  {
    id: "K9.3",
    grade: 9,
    mebCode: "9.3.3",
    unit: "Denklemler ve Eşitsizlikler",
    title: "Birinci Dereceden Denklem, Eşitsizlik ve Mutlak Değer",
    examTag: "TYT",
    prereqFor12: "Limit yaklaşımları, mutlak değer fonksiyonlarının grafikleri ve türevde kritik nokta incelemesi.",
    studyTip: "Basit eşitsizliklerde taraf tarafa işlem kuralları ve mutlak değer uzaklık yorumu üzerinde çalış."
  },
  {
    id: "K9.4",
    grade: 9,
    mebCode: "9.3.4",
    unit: "Üslü ve Köklü İfadeler",
    title: "Üslü Sayılar, Üslü Denklemler ve Köklü İfadeler",
    examTag: "TYT-AYT",
    prereqFor12: "12. sınıf Üstel ve Logaritmik Fonksiyonlar ünitesi ile köklü ifadelerde limit ve türev kuralları.",
    studyTip: "Üslü denklem sadeleştirme, payda rasyonelleştirme ve köklü büyüklük sıralama sorularını pekiştir."
  },
  {
    id: "K9.5",
    grade: 9,
    mebCode: "9.3.5 / 9.5.1",
    unit: "Problemler ve Veri",
    title: "Oran-Orantı, Temel Problemler ve Veri Analizi",
    examTag: "TYT",
    prereqFor12: "Değişim hızı kavramı ve türevle maksimum-minimum uygulama problemleri.",
    studyTip: "Doğru/ters orantı, yüzde-kar-zarar, hareket problemleri ve aritmetik ortalama-medyan-mod sorularını günlük çöz."
  },
  {
    id: "K9.6",
    grade: 9,
    mebCode: "9.4.1–9.4.5",
    unit: "Üçgenler",
    title: "Üçgende Açı, Dik Üçgen, Benzerlik ve Alan",
    examTag: "TYT-AYT",
    prereqFor12: "Trigonometri, analitik geometri ve integral ile alan hesaplama sorularının temel taşı.",
    studyTip: "Özel dik üçgenler (3-4-5, 5-12-13, 30-60-90), Tales/benzerlik oranları ve taban-alan ilişkilerini çizerek tekrar et."
  },

  // 10. SINIF (TYT / AYT Geçişi)
  {
    id: "K10.1",
    grade: 10,
    mebCode: "10.1.1–10.1.2",
    unit: "Sayma ve Olasılık",
    title: "Sayma Kuralları, Permütasyon, Kombinasyon ve Olasılık",
    examTag: "TYT-AYT",
    prereqFor12: "Binom açılımı, 11. sınıf koşullu olasılık ve AYT seçici sayma soruları.",
    studyTip: "Sıralama (permütasyon) ile seçme (kombinasyon) farkını ayırt eden ve örnek uzay kuran temel soruları tekrar et."
  },
  {
    id: "K10.2",
    grade: 10,
    mebCode: "10.2.1–10.2.2",
    unit: "Fonksiyonlar",
    title: "Fonksiyon Kavramı, Türleri, Bileşke ve Ters Fonksiyon",
    examTag: "TYT-AYT",
    prereqFor12: "Logaritma (üstelin tersi), Limit, Süreklilik, Türev ve İntegral konularının tamamı.",
    studyTip: "Fonksiyon grafiği okuma, f(g(x)) bileşke alma ve bire bir/örten fonksiyonların tersini bulma alıştırmaları yap."
  },
  {
    id: "K10.3",
    grade: 10,
    mebCode: "10.3.1–10.3.2",
    unit: "Polinomlar ve Çarpanlara Ayırma",
    title: "Polinom Kavramı, Bölme-Kalan ve Çarpanlara Ayırma",
    examTag: "AYT",
    prereqFor12: "Limit 0/0 belirsizliklerinde sadeleştirme, polinom türevi ve polinom integrali.",
    studyTip: "P(x)'in (x-a) ile bölümünden kalan teoremi, polinom eşitliği ve iki kare farkı/tamkare özdeşliklerini pekiştir."
  },
  {
    id: "K10.4",
    grade: 10,
    mebCode: "10.4.1",
    unit: "İkinci Dereceden Denklemler",
    title: "İkinci Dereceden Denklemler, Diskriminant ve Karmaşık Sayılar",
    examTag: "AYT",
    prereqFor12: "Türevin kökleri ile yerel ekstremum bulma ve ikinci dereceden eşitsizlik tabloları.",
    studyTip: "Diskriminant (Δ) yorumu, kökler toplamı/çarpımı (x1+x2, x1·x2) ve i'nin kuvvetleri üzerinde çalış."
  },
  {
    id: "K10.5",
    grade: 10,
    mebCode: "10.5.1–10.5.3",
    unit: "Dörtgenler ve Çokgenler",
    title: "Çokgenler ve Özel Dörtgenlerde Açı, Uzunluk, Alan",
    examTag: "TYT-AYT",
    prereqFor12: "Analitik düzlemde dörtgen alanları ve katı cisimlerin taban geometrisi.",
    studyTip: "Düzgün çokgen dış açı formülü ile yamuk, paralelkenar, eşkenar dörtgen ve dikdörtgen alan özelliklerini tekrar et."
  },
  {
    id: "K10.6",
    grade: 10,
    mebCode: "10.6.1",
    unit: "Katı Cisimler",
    title: "Dik Prizma ve Dik Piramidin Yüzey Alanı ve Hacmi",
    examTag: "TYT-AYT",
    prereqFor12: "12. sınıf türevle maksimum hacim/minimum yüzey alanı optimizasyon problemleri.",
    studyTip: "Prizma ve piramit hacim formüllerini (V = Taban Alanı · Yükseklik ve 1/3 katsayısı) ve cisim köşegenini çizerek çalış."
  },

  // 11. SINIF (AYT Omurgası)
  {
    id: "K11.1",
    grade: 11,
    mebCode: "11.1.1–11.1.2",
    unit: "Trigonometri",
    title: "Birim Çember, Trigonometrik Özdeşlikler ve Teoremler",
    examTag: "AYT",
    prereqFor12: "12. sınıf Toplam-Fark, Yarım Açı Formülleri ve Trigonometrik Denklemler.",
    studyTip: "Esas ölçü, bölgelere göre işaret tablosu, sin²x+cos²x=1 özdeşliği ve sinüs-kosinüs teoremlerini mutlaka pekiştir."
  },
  {
    id: "K11.2",
    grade: 11,
    mebCode: "11.2.1",
    unit: "Analitik Geometri",
    title: "Noktanın ve Doğrunun Analitik İncelenmesi",
    examTag: "AYT",
    prereqFor12: "Çemberin analitik incelenmesi ve türevde teğet-normal doğrularının denklemleri.",
    studyTip: "İki nokta arası uzaklık, orta nokta, eğim (m1·m2=-1 diklik şartı) ve noktanın doğruya uzaklığı formüllerini tekrar et."
  },
  {
    id: "K11.3",
    grade: 11,
    mebCode: "11.3.1–11.3.3",
    unit: "Fonksiyon Uygulamaları ve Parabol",
    title: "Parabol, Fonksiyon Grafikleri ve Dönüşümler",
    examTag: "AYT",
    prereqFor12: "Artan-azalan fonksiyonlar, tepe/ekstremum yorumu ve integral ile parabol alanı.",
    studyTip: "Parabolün tepe noktası T(r, k), simetri ekseni, eksenlerle kesişim ve grafik öteleme kurallarını çizerek çalış."
  },
  {
    id: "K11.4",
    grade: 11,
    mebCode: "11.4.1–11.4.2",
    unit: "Denklem ve Eşitsizlik Sistemleri",
    title: "İkinci Dereceden Denklem ve Eşitsizlik Sistemleri",
    examTag: "AYT",
    prereqFor12: "Logaritmik eşitsizliklerin tanım aralığı ve türev işaret tablosu analizleri.",
    studyTip: "İşaret tablosu oluşturma, çift katlı köklerde işaret değişmemesi ve daima sağlanma (Δ < 0) şartlarını tekrar et."
  },
  {
    id: "K11.5",
    grade: 11,
    mebCode: "11.5.1–11.5.3",
    unit: "Çember ve Daire",
    title: "Çemberde Açı, Teğet-Kiriş Uzunluğu ve Dairede Alan",
    examTag: "AYT",
    prereqFor12: "12. sınıf Çemberin Analitik İncelenmesi ve dönel simetri geometrisi.",
    studyTip: "Merkez-çevre açı, merkezden kirişe indirilen dikme, teğet parçası eşitliği ve daire dilimi alanı sorularını çöz."
  },
  {
    id: "K11.6",
    grade: 11,
    mebCode: "11.6.1 / 11.7.1",
    unit: "Uzay Geometri ve Koşullu Olasılık",
    title: "Silindir, Koni, Küre Hacim-Alanı ve Koşullu Olasılık",
    examTag: "AYT",
    prereqFor12: "AYT Geometri dönel cisimler ve seçici koşullu/bağımsız olasılık soruları.",
    studyTip: "Silindir-koni-küre hacim/yüzey alanı formülleri ile P(A|B) = P(A∩B)/P(B) koşullu olasılık problemlerini pekiştir."
  }
];
const OUTCOME_BY_ID = Object.fromEntries(OUTCOMES.map((o) => [o.id, o]));

  // ===== js/data/questions9.js =====
const QUESTIONS_9 = [
  // ================= K9.1: Mantık ve Kümeler =================
  {
    id: "Q01",
    outcomeId: "K9.1",
    grade: 9,
    examTag: "TYT",
    difficulty: "Temel",
    stem: "p, q ve r birer önerme olmak üzere <strong>(p ∧ q') ⇒ r ≡ 0</strong> denkliği veriliyor. Buna göre <strong>p, q, r</strong> önermelerinin doğruluk değerleri sırasıyla aşağıdakilerden hangisidir?",
    options: ["1, 1, 0", "1, 0, 0", "0, 1, 0", "1, 0, 1", "0, 0, 1"],
    answer: 1,
    explanation: "Koşullu önermenin (⇒) sonucu 0 ise soldaki bileşen 1, sağdaki bileşen 0 olmalıdır. Buradan r ≡ 0 ve p ∧ q' ≡ 1 elde edilir. Ve (∧) bağlacı 1 ise p ≡ 1 ve q' ≡ 1 yani q ≡ 0 bulunur. Sırasıyla (1, 0, 0) olur."
  },
  {
    id: "Q02",
    outcomeId: "K9.1",
    grade: 9,
    examTag: "TYT",
    difficulty: "Orta",
    stem: "<strong>\"∃x ∈ ℝ, x² + 1 ≤ 0\"</strong> açık önermesinin değili (olumsuzu) aşağıdakilerden hangisidir?",
    options: [
      "∀x ∈ ℝ, x² + 1 ≥ 0",
      "∃x ∈ ℝ, x² + 1 > 0",
      "∀x ∈ ℝ, x² + 1 > 0",
      "∀x ∈ ℝ, x² + 1 < 0",
      "∃x ∈ ℝ, x² + 1 ≠ 0"
    ],
    answer: 2,
    explanation: "∃ niceleyicisinin değili ∀, ≤ eşitsizliğinin değili ise > işaretidir. Dolayısıyla önermenin değili \"∀x ∈ ℝ, x² + 1 > 0\" olur."
  },
  {
    id: "Q03",
    outcomeId: "K9.1",
    grade: 9,
    examTag: "TYT",
    difficulty: "Orta",
    stem: "36 kişilik bir sınıfta matematik veya fizikten en az birinden geçen 30 öğrenci vardır. Yalnız matematikten geçen 12, yalnız fizikten geçen 10 öğrenci olduğuna göre, <strong>her iki dersten de geçen</strong> kaç öğrenci vardır?",
    options: ["4", "6", "8", "10", "12"],
    answer: 2,
    explanation: "En az birinden geçenlerin sayısı s(M ∪ F) = 30'dur. s(M ∪ F) = s(M \\ F) + s(F \\ M) + s(M ∩ F) olduğundan 30 = 12 + 10 + s(M ∩ F) ⇒ s(M ∩ F) = 8 bulunur."
  },
  {
    id: "Q04",
    outcomeId: "K9.1",
    grade: 9,
    examTag: "TYT",
    difficulty: "YKS",
    stem: "<strong>A = {1, 2, 3, 4, 5, 6}</strong> kümesinin alt kümelerinden kaç tanesinde <strong>1 elemanı bulunur</strong>, ancak <strong>6 elemanı bulunmaz</strong>?",
    options: ["8", "12", "16", "24", "32"],
    answer: 2,
    explanation: "1 mutlaka bulunacak ve 6 hiç bulunmayacaksa geriye kalan {2, 3, 4, 5} kümesinin tüm alt kümelerinin her birine 1 eklenerek istenen kümeler elde edilir. 4 elemanlı kümenin alt küme sayısı 2⁴ = 16'dır."
  },

  // ================= K9.2: Sayı Kümeleri, Bölünebilme ve EBOB-EKOK =================
  {
    id: "Q05",
    outcomeId: "K9.2",
    grade: 9,
    examTag: "TYT",
    difficulty: "Temel",
    stem: "a ve b pozitif tam sayılar olmak üzere <strong>3a + 4b = 42</strong> eşitliğini sağlayan kaç farklı <strong>(a, b)</strong> sıralı ikilisi vardır?",
    options: ["2", "3", "4", "5", "6"],
    answer: 1,
    explanation: "İlk pozitif tam sayı çözümü a = 2 için 3(2) + 4b = 42 ⇒ b = 9'dur. Diğer çözümler a katsayısı b'nin katsayısı kadar (4) artarken b değeri a'nın katsayısı kadar (3) azalarak bulunur: (2, 9), (6, 6), (10, 3). Bir sonraki (14, 0) pozitif tam sayı şartını sağlamaz. Toplam 3 ikili vardır."
  },
  {
    id: "Q06",
    outcomeId: "K9.2",
    grade: 9,
    examTag: "TYT",
    difficulty: "Orta",
    stem: "Dört basamaklı <strong>5a3b</strong> doğal sayısı 15 ile tam bölünebildiğine göre, <strong>a + b</strong> toplamının alabileceği <strong>en büyük</strong> değer kaçtır?",
    options: ["10", "11", "12", "13", "14"],
    answer: 3,
    explanation: "15 ile tam bölünen sayı hem 5 hem 3 ile tam bölünür. b = 0 veya b = 5 olabilir. b = 0 için 5 + a + 3 = 8 + a üç katıysa a en çok 7 (a+b=7). b = 5 için 5 + a + 3 + 5 = 13 + a üç katıysa a en çok 8 olur ve a + b = 8 + 5 = 13 bulunur."
  },
  {
    id: "Q07",
    outcomeId: "K9.2",
    grade: 9,
    examTag: "TYT",
    difficulty: "Orta",
    stem: "<strong>EBOB(24, x) = 6</strong> ve <strong>EKOK(24, x) = 120</strong> olduğuna göre <strong>x</strong> doğal sayısı kaçtır?",
    options: ["18", "24", "30", "36", "40"],
    answer: 2,
    explanation: "İki sayının çarpımı EBOB ve EKOK çarpımına eşittir: 24 · x = 6 · 120 = 720 ⇒ x = 30. Sağlaması: EBOB(24, 30) = 6 ve EKOK(24, 30) = 120'dir."
  },
  {
    id: "Q08",
    outcomeId: "K9.2",
    grade: 9,
    examTag: "TYT",
    difficulty: "YKS",
    stem: "Kenar uzunlukları <strong>36 cm</strong> ve <strong>48 cm</strong> olan dikdörtgen biçimindeki bir karton, hiç parça artmayacak şekilde eşit büyüklükte kare parçalara ayrılacaktır. Bu işlem sonunda <strong>en az</strong> kaç kare elde edilir?",
    options: ["6", "8", "12", "16", "24"],
    answer: 2,
    explanation: "En az sayıda kare için karenin bir kenarı en büyük seçilmelidir: EBOB(36, 48) = 12 cm. Elde edilen kare sayısı = (36 / 12) × (48 / 12) = 3 × 4 = 12 olur."
  },

  // ================= K9.3: Birinci Dereceden Denklem, Eşitsizlik ve Mutlak Değer =================
  {
    id: "Q09",
    outcomeId: "K9.3",
    grade: 9,
    examTag: "TYT",
    difficulty: "Temel",
    stem: "<span class=\"frac\"><span>2x − 1</span><span>3</span></span> − <span class=\"frac\"><span>x + 2</span><span>2</span></span> = 1 denklemini sağlayan <strong>x</strong> değeri kaçtır?",
    options: ["8", "10", "12", "14", "16"],
    answer: 3,
    explanation: "Denklemin her iki yanını 6 ile çarpalım: 2(2x − 1) − 3(x + 2) = 6 ⇒ 4x − 2 − 3x − 6 = 6 ⇒ x − 8 = 6 ⇒ x = 14 bulunur."
  },
  {
    id: "Q10",
    outcomeId: "K9.3",
    grade: 9,
    examTag: "TYT",
    difficulty: "Orta",
    stem: "x ve y gerçel sayılar olmak üzere <strong>−3 &lt; x ≤ 4</strong> ve <strong>−2 ≤ y &lt; 5</strong> eşitsizlikleri veriliyor. Buna göre <strong>2x − y</strong> ifadesinin alabileceği en büyük tam sayı değeri ile en küçük tam sayı değerinin toplamı kaçtır?",
    options: ["−2", "−1", "0", "1", "2"],
    answer: 2,
    explanation: "−6 < 2x ≤ 8 ve −5 < −y ≤ 2 eşitsizlikleri taraf tarafa toplanırsa −11 < 2x − y ≤ 10 elde edilir. En büyük tam sayı 10, en küçük tam sayı −10 olduğundan toplamları 10 + (−10) = 0'dır."
  },
  {
    id: "Q11",
    outcomeId: "K9.3",
    grade: 9,
    examTag: "TYT",
    difficulty: "Orta",
    stem: "<strong>|2x − 6| + |x − 3| = 12</strong> denklemini sağlayan <strong>x</strong> değerlerinin toplamı kaçtır?",
    options: ["3", "4", "6", "7", "8"],
    answer: 2,
    explanation: "|2x − 6| = 2|x − 3| olduğundan denklem 3|x − 3| = 12 ⇒ |x − 3| = 4 biçimine gelir. Buradan x − 3 = 4 (x = 7) ve x − 3 = −4 (x = −1) bulunur. Kökler toplamı 7 + (−1) = 6'dır."
  },
  {
    id: "Q12",
    outcomeId: "K9.3",
    grade: 9,
    examTag: "TYT",
    difficulty: "YKS",
    stem: "Bir laboratuvarda saklanan özel bir çözeltinin sıcaklığı <strong>T</strong> (°C), ideal sıcaklık olan <strong>18 °C</strong>'den en fazla <strong>3 °C</strong> sapma gösterebilmektedir. Çözeltinin uygun sıcaklık aralığını ifade eden mutlak değer eşitsizliği aşağıdakilerden hangisidir?",
    options: [
      "|T − 3| ≤ 18",
      "|T + 18| ≤ 3",
      "|T − 18| ≤ 3",
      "|T − 18| ≥ 3",
      "|T − 15| ≤ 6"
    ],
    answer: 2,
    explanation: "18 °C'ye olan uzaklığın en fazla 3 °C olması 15 ≤ T ≤ 21 yani |T − 18| ≤ 3 eşitsizliği ile ifade edilir."
  },

  // ================= K9.4: Üslü ve Köklü İfadeler =================
  {
    id: "Q13",
    outcomeId: "K9.4",
    grade: 9,
    examTag: "TYT-AYT",
    difficulty: "Temel",
    stem: "<span class=\"frac\"><span>2¹⁰ + 2¹⁰ + 2¹⁰ + 2¹⁰</span><span>4⁴</span></span> işleminin sonucu kaçtır?",
    options: ["4", "8", "16", "32", "64"],
    answer: 2,
    explanation: "Payda 4 tane 2¹⁰ toplamı = 4 · 2¹⁰ = 2² · 2¹⁰ = 2¹² olur. Payda 4⁴ = (2²)⁴ = 2⁸'dir. Oran 2¹² / 2⁸ = 2⁴ = 16 bulunur."
  },
  {
    id: "Q14",
    outcomeId: "K9.4",
    grade: 9,
    examTag: "TYT-AYT",
    difficulty: "Orta",
    stem: "<strong>3<sup>x+1</sup> = 15</strong> olduğuna göre <strong>9<sup>x</sup></strong> ifadesinin değeri kaçtır?",
    options: ["5", "10", "15", "25", "45"],
    answer: 3,
    explanation: "3<sup>x</sup> · 3 = 15 ⇒ 3<sup>x</sup> = 5 elde edilir. Buradan 9<sup>x</sup> = (3<sup>x</sup>)² = 5² = 25 bulunur."
  },
  {
    id: "Q15",
    outcomeId: "K9.4",
    grade: 9,
    examTag: "TYT-AYT",
    difficulty: "Orta",
    stem: "<span class=\"sqrt\"><span>48</span></span> + <span class=\"sqrt\"><span>75</span></span> − <span class=\"sqrt\"><span>12</span></span> işleminin sonucu aşağıdakilerden hangisidir?",
    options: [
      "5<span class=\"sqrt\"><span>3</span></span>",
      "6<span class=\"sqrt\"><span>3</span></span>",
      "7<span class=\"sqrt\"><span>3</span></span>",
      "8<span class=\"sqrt\"><span>3</span></span>",
      "9<span class=\"sqrt\"><span>3</span></span>"
    ],
    answer: 2,
    explanation: "√48 = 4√3, √75 = 5√3 ve √12 = 2√3 olduğuna göre 4√3 + 5√3 − 2√3 = 7√3 elde edilir."
  },
  {
    id: "Q16",
    outcomeId: "K9.4",
    grade: 9,
    examTag: "TYT-AYT",
    difficulty: "YKS",
    stem: "<span class=\"frac\"><span>12</span><span><span class=\"sqrt\"><span>5</span></span> − <span class=\"sqrt\"><span>2</span></span></span></span> − 4<span class=\"sqrt\"><span>5</span></span> işleminin sonucu kaçtır?",
    options: [
      "2<span class=\"sqrt\"><span>2</span></span>",
      "3<span class=\"sqrt\"><span>2</span></span>",
      "4<span class=\"sqrt\"><span>2</span></span>",
      "4<span class=\"sqrt\"><span>5</span></span>",
      "8<span class=\"sqrt\"><span>2</span></span>"
    ],
    answer: 2,
    explanation: "Paydayı eşleniği (√5 + √2) ile çarparsak 12(√5 + √2) / (5 − 2) = 4(√5 + √2) = 4√5 + 4√2 olur. Bundan 4√5 çıkarıldığında sonuç 4√2 kalır."
  },

  // ================= K9.5: Oran-Orantı, Problemler ve Veri Analizi =================
  {
    id: "Q17",
    outcomeId: "K9.5",
    grade: 9,
    examTag: "TYT",
    difficulty: "Temel",
    stem: "<span class=\"frac\"><span>a</span><span>3</span></span> = <span class=\"frac\"><span>b</span><span>4</span></span> = <span class=\"frac\"><span>c</span><span>5</span></span> ve <strong>2a + b − c = 25</strong> olduğuna göre <strong>b</strong> değeri kaçtır?",
    options: ["12", "15", "16", "20", "25"],
    answer: 3,
    explanation: "a = 3k, b = 4k, c = 5k yazıldığında 2(3k) + 4k − 5k = 5k = 25 ⇒ k = 5 bulunur. Buradan b = 4 · 5 = 20 olur."
  },
  {
    id: "Q18",
    outcomeId: "K9.5",
    grade: 9,
    examTag: "TYT",
    difficulty: "Orta",
    stem: "Bir mağazada bir ürünün etiket fiyatına önce <strong>%20 indirim</strong>, ardından indirimli fiyat üzerinden <strong>%25 zam</strong> yapılıyor. Ürünün son fiyatı ilk etiket fiyatına göre nasıl değişmiştir?",
    options: [
      "%5 artmıştır",
      "%5 azalmıştır",
      "%10 artmıştır",
      "%4 azalmıştır",
      "Değişmemiştir"
    ],
    answer: 4,
    explanation: "Etiket fiyatı 100 TL olsun. %20 indirimle 80 TL olur. 80 TL'ye %25 zam (80 × 1/4 = 20 TL) yapıldığında fiyat tekrar 100 TL olur; yani fiyat değişmemiştir."
  },
  {
    id: "Q19",
    outcomeId: "K9.5",
    grade: 9,
    examTag: "TYT",
    difficulty: "Orta",
    stem: "Aralarında <strong>360 km</strong> mesafe bulunan A ve B kentlerinden saatteki hızları <strong>55 km</strong> ve <strong>65 km</strong> olan iki araç aynı anda birbirine doğru harekete başlıyor. Kaç saat sonra aralarındaki mesafe <strong>ilk kez 60 km</strong> olur?",
    options: ["2", "2,5", "3", "3,5", "4"],
    answer: 1,
    explanation: "İki araç toplam 360 − 60 = 300 km yol almalıdır. Birbirine doğru hızlar toplamı 55 + 65 = 120 km/saat olduğundan t = 300 / 120 = 2,5 saat bulunur."
  },
  {
    id: "Q20",
    outcomeId: "K9.5",
    grade: 9,
    examTag: "TYT",
    difficulty: "YKS",
    stem: "Küçükten büyüğe doğru <strong>4, 6, 6, x, 11, 13, 15</strong> biçiminde sıralanan 7 terimli bir veri grubunun aritmetik ortalaması <strong>9</strong>'dur. Buna göre veri grubunun <strong>ortancası (medyan) ile tepe değerinin (mod) toplamı</strong> kaçtır?",
    options: ["12", "13", "14", "15", "16"],
    answer: 2,
    explanation: "7 terimin toplamı 7 × 9 = 63 olmalıdır. Bilinen 6 terimin toplamı 4 + 6 + 6 + 11 + 13 + 15 = 55 olduğundan x = 63 − 55 = 8 bulunur. Sıralı grubun ortancası (4. terim) 8, tepe değeri (en çok tekrar eden) 6'dır. Toplamları 8 + 6 = 14'tür."
  },

  // ================= K9.6: Üçgenler =================
  {
    id: "Q21",
    outcomeId: "K9.6",
    grade: 9,
    examTag: "TYT-AYT",
    difficulty: "Temel",
    stem: "Şekildeki ABC üçgeninde <strong>m(Â) = 50°</strong> olup [BI ve [CI iç açıortaylardır. Buna göre <strong>m(BIC) = α</strong> kaç derecedir?",
    svg: `<svg viewBox="0 0 260 150" class="geo-svg" aria-label="ABC üçgeni iç açıortay">
      <polygon points="130,16 34,132 226,132" fill="#f8fafc" stroke="#0f2b46" stroke-width="2.2"/>
      <line x1="34" y1="132" x2="130" y2="95" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="226" y1="132" x2="130" y2="95" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4 3"/>
      <circle cx="130" cy="95" r="3.5" fill="#dc2626"/>
      <text x="130" y="12" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2b46">A</text>
      <text x="130" y="42" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f2b46">50°</text>
      <text x="22" y="138" font-size="12" font-weight="bold" fill="#0f2b46">B</text>
      <text x="232" y="138" font-size="12" font-weight="bold" fill="#0f2b46">C</text>
      <text x="130" y="86" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">I</text>
      <text x="130" y="116" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">α</text>
    </svg>`,
    options: ["105°", "110°", "115°", "120°", "125°"],
    answer: 2,
    explanation: "İki iç açıortayın oluşturduğu açı m(BIC) = 90° + m(Â)/2 formülüyle bulunur. 90° + 50°/2 = 90° + 25° = 115° olur."
  },
  {
    id: "Q22",
    outcomeId: "K9.6",
    grade: 9,
    examTag: "TYT-AYT",
    difficulty: "Orta",
    stem: "Şekildeki ABC dik üçgeninde <strong>AB ⊥ BC</strong> ve <strong>BH ⊥ AC</strong>'dir. <strong>|AH| = 4 cm</strong> ve <strong>|HC| = 9 cm</strong> olduğuna göre <strong>|BH| = h</strong> kaç cm'dir?",
    svg: `<svg viewBox="0 0 280 145" class="geo-svg" aria-label="Öklid dik üçgeni">
      <polygon points="30,122 250,122 92,26" fill="#f8fafc" stroke="#0f2b46" stroke-width="2.2"/>
      <line x1="92" y1="26" x2="92" y2="122" stroke="#2563eb" stroke-width="2"/>
      <rect x="92" y="112" width="10" height="10" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <path d="M84,33 L90,41 L99,34" fill="none" stroke="#0f2b46" stroke-width="1.5"/>
      <text x="92" y="18" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2b46">B</text>
      <text x="18" y="128" font-size="12" font-weight="bold" fill="#0f2b46">A</text>
      <text x="256" y="128" font-size="12" font-weight="bold" fill="#0f2b46">C</text>
      <text x="92" y="138" text-anchor="middle" font-size="12" font-weight="bold" fill="#2563eb">H</text>
      <text x="61" y="136" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f2b46">4</text>
      <text x="171" y="136" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f2b46">9</text>
      <text x="103" y="82" font-size="12" font-weight="bold" fill="#dc2626">h</text>
    </svg>`,
    options: ["4", "5", "6", "7", "8"],
    answer: 2,
    explanation: "Öklid yükseklik bağıntısından h² = |AH| · |HC| = 4 · 9 = 36 ⇒ h = 6 cm bulunur."
  },
  {
    id: "Q23",
    outcomeId: "K9.6",
    grade: 9,
    examTag: "TYT-AYT",
    difficulty: "Orta",
    stem: "Şekildeki ABC üçgeninde <strong>DE // BC</strong>, <strong>|AD| = 4 cm</strong>, <strong>|DB| = 6 cm</strong> ve <strong>|DE| = 6 cm</strong> olduğuna göre <strong>|BC| = x</strong> kaç cm'dir?",
    svg: `<svg viewBox="0 0 260 150" class="geo-svg" aria-label="Üçgende temel benzerlik">
      <polygon points="120,16 32,132 228,132" fill="#f8fafc" stroke="#0f2b46" stroke-width="2.2"/>
      <line x1="85" y1="62" x2="163" y2="62" stroke="#2563eb" stroke-width="2"/>
      <text x="120" y="12" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2b46">A</text>
      <text x="72" y="64" font-size="12" font-weight="bold" fill="#2563eb">D</text>
      <text x="168" y="64" font-size="12" font-weight="bold" fill="#2563eb">E</text>
      <text x="20" y="138" font-size="12" font-weight="bold" fill="#0f2b46">B</text>
      <text x="234" y="138" font-size="12" font-weight="bold" fill="#0f2b46">C</text>
      <text x="95" y="42" font-size="11" font-weight="bold" fill="#0f2b46">4</text>
      <text x="50" y="102" font-size="11" font-weight="bold" fill="#0f2b46">6</text>
      <text x="124" y="57" text-anchor="middle" font-size="11" font-weight="bold" fill="#2563eb">6</text>
      <text x="130" y="146" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">x</text>
    </svg>`,
    options: ["9", "10", "12", "15", "18"],
    answer: 3,
    explanation: "DE // BC olduğundan temel benzerlik teoremiyle |AD| / |AB| = |DE| / |BC| ⇒ 4 / (4 + 6) = 6 / x ⇒ 4 / 10 = 6 / x ⇒ x = 15 cm bulunur."
  },
  {
    id: "Q24",
    outcomeId: "K9.6",
    grade: 9,
    examTag: "TYT-AYT",
    difficulty: "YKS",
    stem: "ABC üçgeninde D ∈ [BC] olmak üzere <strong>|BD| = 3k</strong> ve <strong>|DC| = 5k</strong> verilmiştir. <strong>Alan(ABD) = 18 cm²</strong> olduğuna göre <strong>Alan(ABC)</strong> kaç cm²'dir?",
    options: ["30", "36", "42", "48", "54"],
    answer: 3,
    explanation: "ABD ve ADC üçgenlerinin A köşesinden inen yükseklikleri ortak olduğundan alanları tabanlarıyla orantılıdır. 3k tabana 18 cm² (k başına 6 cm²) düşerse toplam 8k tabana 8 × 6 = 48 cm² düşer."
  }
];

  // ===== js/data/questions10.js =====
const QUESTIONS_10 = [
  // ================= K10.1: Sayma, Permütasyon, Kombinasyon ve Olasılık =================
  {
    id: "Q25",
    outcomeId: "K10.1",
    grade: 10,
    examTag: "TYT-AYT",
    difficulty: "Temel",
    stem: "<strong>A = {1, 2, 3, 4, 5}</strong> kümesinin elemanları kullanılarak rakamları farklı <strong>üç basamaklı kaç çift doğal sayı</strong> yazılabilir?",
    options: ["12", "18", "24", "30", "36"],
    answer: 2,
    explanation: "Çift sayı olması için birler basamağına 2 veya 4 (2 seçenek) gelebilir. Rakamları farklı olduğundan yüzler basamağına kalan 4 rakamdan biri, onlar basamağına kalan 3 rakamdan biri seçilir. Toplam 4 × 3 × 2 = 24 sayı yazılır."
  },
  {
    id: "Q26",
    outcomeId: "K10.1",
    grade: 10,
    examTag: "TYT-AYT",
    difficulty: "Orta",
    stem: "5 erkek ve 4 kız öğrenciden oluşan bir topluluktan <strong>en az 2'si kız</strong> olmak üzere 3 kişilik bir temsil heyeti kaç farklı şekilde seçilebilir?",
    options: ["24", "30", "34", "40", "44"],
    answer: 2,
    explanation: "İki durum vardır: (2 kız, 1 erkek) veya (3 kız, 0 erkek). C(4,2)·C(5,1) + C(4,3)·C(5,0) = 6·5 + 4·1 = 30 + 4 = 34 farklı seçim yapılır."
  },
  {
    id: "Q27",
    outcomeId: "K10.1",
    grade: 10,
    examTag: "TYT-AYT",
    difficulty: "Orta",
    stem: "(x² − <span class=\"frac\"><span>2</span><span>x</span></span>)<sup>6</sup> ifadesinin açılımındaki <strong>sabit terim</strong> kaçtır?",
    options: ["−240", "60", "120", "240", "480"],
    answer: 3,
    explanation: "Genel terim C(6,r)·(x²)<sup>6−r</sup>·(−2x<sup>−1</sup>)<sup>r</sup> = C(6,r)·(−2)<sup>r</sup>·x<sup>12−3r</sup> şeklindedir. Sabit terim için 12 − 3r = 0 ⇒ r = 4 olmalıdır. Terim C(6,4)·(−2)<sup>4</sup> = 15 · 16 = 240 bulunur."
  },
  {
    id: "Q28",
    outcomeId: "K10.1",
    grade: 10,
    examTag: "TYT-AYT",
    difficulty: "YKS",
    stem: "Hilesiz iki zar aynı anda düz bir zemine atıldığında üst yüze gelen sayıların <strong>toplamının 8</strong> olma olasılığı kaçtır?",
    options: [
      "<span class=\"frac\"><span>1</span><span>9</span></span>",
      "<span class=\"frac\"><span>5</span><span>36</span></span>",
      "<span class=\"frac\"><span>1</span><span>6</span></span>",
      "<span class=\"frac\"><span>7</span><span>36</span></span>",
      "<span class=\"frac\"><span>2</span><span>9</span></span>"
    ],
    answer: 1,
    explanation: "Örnek uzay 6 × 6 = 36 elemanlıdır. Toplamı 8 olan ikililer: (2,6), (3,5), (4,4), (5,3), (6,2) olmak üzere 5 tanedir. İstenen olasılık 5/36 olur."
  },

  // ================= K10.2: Fonksiyonlar =================
  {
    id: "Q29",
    outcomeId: "K10.2",
    grade: 10,
    examTag: "TYT-AYT",
    difficulty: "Temel",
    stem: "Gerçel sayılarda tanımlı <strong>f(x) = 3x − 2</strong> ve <strong>g(x) = x² + 1</strong> fonksiyonları için <strong>(f ∘ g)(2)</strong> değeri kaçtır?",
    options: ["9", "11", "13", "15", "17"],
    answer: 2,
    explanation: "(f ∘ g)(2) = f(g(2))'dir. Önce g(2) = 2² + 1 = 5 bulunur. Ardından f(5) = 3(5) − 2 = 13 elde edilir."
  },
  {
    id: "Q30",
    outcomeId: "K10.2",
    grade: 10,
    examTag: "TYT-AYT",
    difficulty: "Orta",
    stem: "f: ℝ − {2} → ℝ − {3} bire bir ve örten fonksiyonu <strong>f(x) = <span class=\"frac\"><span>3x + 4</span><span>x − 2</span></span></strong> biçiminde tanımlanıyor. Buna göre <strong>f<sup>−1</sup>(x)</strong> aşağıdakilerden hangisidir?",
    options: [
      "<span class=\"frac\"><span>2x + 4</span><span>x − 3</span></span>",
      "<span class=\"frac\"><span>−2x + 4</span><span>x − 3</span></span>",
      "<span class=\"frac\"><span>2x − 4</span><span>x + 3</span></span>",
      "<span class=\"frac\"><span>3x + 2</span><span>x − 4</span></span>",
      "<span class=\"frac\"><span>2x + 4</span><span>x + 3</span></span>"
    ],
    answer: 0,
    explanation: "f(x) = (ax + b)/(cx + d) biçimindeki fonksiyonun tersi f⁻¹(x) = (−dx + b)/(cx − a) formülüyle bulunur. Burada a=3, b=4, c=1, d=−2 olduğundan f⁻¹(x) = (2x + 4)/(x − 3) olur."
  },
  {
    id: "Q31",
    outcomeId: "K10.2",
    grade: 10,
    examTag: "TYT-AYT",
    difficulty: "Orta",
    stem: "Dik koordinat düzleminde grafiği verilen <strong>y = f(x)</strong> doğrusal fonksiyonu (−2, 0) ve (0, 4) noktalarından geçmektedir. Buna göre <strong>f(3)</strong> değeri kaçtır?",
    svg: `<svg viewBox="0 0 240 150" class="geo-svg" aria-label="Doğrusal fonksiyon grafiği">
      <line x1="20" y1="115" x2="220" y2="115" stroke="#64748b" stroke-width="1.5"/>
      <line x1="120" y1="12" x2="120" y2="140" stroke="#64748b" stroke-width="1.5"/>
      <line x1="48" y1="138" x2="184" y2="16" stroke="#2563eb" stroke-width="2.4"/>
      <circle cx="73" cy="115" r="3.5" fill="#dc2626"/>
      <circle cx="120" cy="73" r="3.5" fill="#dc2626"/>
      <text x="64" y="130" font-size="11" font-weight="bold" fill="#0f2b46">−2</text>
      <text x="126" y="76" font-size="11" font-weight="bold" fill="#0f2b46">4</text>
      <text x="215" y="110" font-size="11" font-weight="bold" fill="#64748b">x</text>
      <text x="125" y="20" font-size="11" font-weight="bold" fill="#64748b">y</text>
      <text x="165" y="45" font-size="11" font-weight="bold" fill="#2563eb">y = f(x)</text>
    </svg>`,
    options: ["6", "8", "10", "12", "14"],
    answer: 2,
    explanation: "Eksenleri kestiği noktalar (−2, 0) ve (0, 4) olan doğrunun denklemi x/(−2) + y/4 = 1 ⇒ y = 2x + 4 olur. Buradan f(3) = 2(3) + 4 = 10 bulunur."
  },
  {
    id: "Q32",
    outcomeId: "K10.2",
    grade: 10,
    examTag: "TYT-AYT",
    difficulty: "YKS",
    stem: "Her x gerçel sayısı için <strong>f(x − 2) = 2x + 5</strong> eşitliği sağlanmaktadır. Buna göre <strong>f<sup>−1</sup>(11)</strong> değeri kaçtır?",
    options: ["1", "2", "3", "5", "7"],
    answer: 0,
    explanation: "f⁻¹(11) = k ise f(k) = 11 olmalıdır. Verilen eşitlikte sağ tarafı 11'e eşitlersek 2x + 5 = 11 ⇒ x = 3 bulunur. x = 3 yerine yazılırsa f(3 − 2) = f(1) = 11 ⇒ f⁻¹(11) = 1 elde edilir."
  },

  // ================= K10.3: Polinomlar ve Çarpanlara Ayırma =================
  {
    id: "Q33",
    outcomeId: "K10.3",
    grade: 10,
    examTag: "AYT",
    difficulty: "Temel",
    stem: "<strong>P(x) = 2x³ − 4x² + kx + 5</strong> polinomunun <strong>(x − 2)</strong> ile bölümünden kalan <strong>9</strong> olduğuna göre <strong>k</strong> kaçtır?",
    options: ["1", "2", "3", "4", "5"],
    answer: 1,
    explanation: "Kalan teoremine göre P(2) = 9 olmalıdır. P(2) = 2(8) − 4(4) + 2k + 5 = 2k + 5 = 9 ⇒ 2k = 4 ⇒ k = 2 bulunur."
  },
  {
    id: "Q34",
    outcomeId: "K10.3",
    grade: 10,
    examTag: "AYT",
    difficulty: "Orta",
    stem: "<strong>x − y = 5</strong> ve <strong>x · y = 3</strong> olduğuna göre <strong>x² + y²</strong> toplamı kaçtır?",
    options: ["19", "22", "25", "28", "31"],
    answer: 4,
    explanation: "(x − y)² = x² − 2xy + y² özdeşliğinden 5² = x² + y² − 2(3) ⇒ 25 = x² + y² − 6 ⇒ x² + y² = 31 bulunur."
  },
  {
    id: "Q35",
    outcomeId: "K10.3",
    grade: 10,
    examTag: "AYT",
    difficulty: "Orta",
    stem: "Birinci dereceden bir P(x) polinomu için her x gerçel sayısında <strong>P(x + 1) + P(x) = 4x + 6</strong> eşitliği sağlanmaktadır. Buna göre <strong>P(3)</strong> değeri kaçtır?",
    options: ["6", "7", "8", "9", "10"],
    answer: 2,
    explanation: "P(x) = ax + b olsun. a(x + 1) + b + ax + b = 2ax + (a + 2b) = 4x + 6 özdeşliğinden 2a = 4 ⇒ a = 2 ve 2 + 2b = 6 ⇒ b = 2 bulunur. P(x) = 2x + 2 olduğundan P(3) = 8'dir."
  },
  {
    id: "Q36",
    outcomeId: "K10.3",
    grade: 10,
    examTag: "AYT",
    difficulty: "YKS",
    stem: "x ∉ {−3, −2, 3} olmak üzere <span class=\"frac\"><span>x² − 9</span><span>x² − x − 6</span></span> : <span class=\"frac\"><span>x + 3</span><span>x + 2</span></span> ifadesinin en sade biçimi aşağıdakilerden hangisidir?",
    options: ["1", "x − 3", "x + 2", "<span class=\"frac\"><span>x − 3</span><span>x + 3</span></span>", "<span class=\"frac\"><span>x + 2</span><span>x − 2</span></span>"],
    answer: 0,
    explanation: "Çarpanlara ayırırsak [(x − 3)(x + 3) / ((x − 3)(x + 2))] · [(x + 2) / (x + 3)] elde edilir. Tüm ortak çarpanlar sadeleştiğinde sonuç 1 bulunur."
  },

  // ================= K10.4: İkinci Dereceden Denklemler ve Karmaşık Sayılar =================
  {
    id: "Q37",
    outcomeId: "K10.4",
    grade: 10,
    examTag: "AYT",
    difficulty: "Temel",
    stem: "<strong>x² − 6x + m − 1 = 0</strong> ikinci dereceden denkleminin <strong>çakışık (eşit) iki gerçel kökü</strong> olduğuna göre <strong>m</strong> değeri kaçtır?",
    options: ["8", "9", "10", "11", "12"],
    answer: 2,
    explanation: "Çakışık iki kök için Δ = b² − 4ac = 0 olmalıdır. (−6)² − 4(1)(m − 1) = 0 ⇒ 36 − 4m + 4 = 0 ⇒ 4m = 40 ⇒ m = 10 bulunur."
  },
  {
    id: "Q38",
    outcomeId: "K10.4",
    grade: 10,
    examTag: "AYT",
    difficulty: "Orta",
    stem: "<strong>x² − 5x + 2 = 0</strong> denkleminin kökleri x₁ ve x₂ olduğuna göre <strong>x₁² + x₂²</strong> toplamı kaçtır?",
    options: ["17", "19", "21", "23", "25"],
    answer: 2,
    explanation: "Vieta bağıntılarından x₁ + x₂ = 5 ve x₁·x₂ = 2'dir. x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 5² − 2(2) = 25 − 4 = 21 bulunur."
  },
  {
    id: "Q39",
    outcomeId: "K10.4",
    grade: 10,
    examTag: "AYT",
    difficulty: "Orta",
    stem: "i² = −1 olmak üzere <strong>(2 + i)(3 − 2i) + i²³</strong> işleminin sonucu aşağıdakilerden hangisidir?",
    options: ["4 − 2i", "6 − i", "8 − 2i", "8 + 2i", "4 + 2i"],
    answer: 2,
    explanation: "(2 + i)(3 − 2i) = 6 − 4i + 3i − 2i² = 6 − i + 2 = 8 − i olur. Ayrıca i²³ = i³ = −i olduğundan toplam (8 − i) + (−i) = 8 − 2i bulunur."
  },
  {
    id: "Q40",
    outcomeId: "K10.4",
    grade: 10,
    examTag: "AYT",
    difficulty: "YKS",
    stem: "<strong>x² − (k + 2)x + 3k − 1 = 0</strong> denkleminin kökleri x₁ ve x₂ olmak üzere <span class=\"frac\"><span>1</span><span>x₁</span></span> + <span class=\"frac\"><span>1</span><span>x₂</span></span> = 2 eşitliği sağlanıyor. Buna göre <strong>k</strong> kaçtır?",
    options: [
      "<span class=\"frac\"><span>2</span><span>5</span></span>",
      "<span class=\"frac\"><span>3</span><span>5</span></span>",
      "<span class=\"frac\"><span>4</span><span>5</span></span>",
      "1",
      "<span class=\"frac\"><span>6</span><span>5</span></span>"
    ],
    answer: 2,
    explanation: "1/x₁ + 1/x₂ = (x₁ + x₂)/(x₁·x₂) = (k + 2)/(3k − 1) = 2 ⇒ k + 2 = 6k − 2 ⇒ 5k = 4 ⇒ k = 4/5 bulunur (Δ = 56/25 > 0 olduğundan kökler gerçeldir)."
  },

  // ================= K10.5: Çokgenler ve Özel Dörtgenler =================
  {
    id: "Q41",
    outcomeId: "K10.5",
    grade: 10,
    examTag: "TYT-AYT",
    difficulty: "Temel",
    stem: "Bir dış açısının ölçüsü <strong>30°</strong> olan bir düzgün çokgenin <strong>kenar sayısı</strong> kaçtır?",
    options: ["8", "9", "10", "12", "15"],
    answer: 3,
    explanation: "Düzgün n-genin bir dış açısı 360°/n = 30° olduğundan n = 360 / 30 = 12 kenarlıdır."
  },
  {
    id: "Q42",
    outcomeId: "K10.5",
    grade: 10,
    examTag: "TYT-AYT",
    difficulty: "Orta",
    stem: "Şekildeki ABCD yamuğunda <strong>AB // DC</strong>, <strong>|DC| = 6 cm</strong>, <strong>|AB| = 14 cm</strong> ve yükseklik <strong>h = 5 cm</strong> olduğuna göre <strong>Alan(ABCD)</strong> kaç cm²'dir?",
    svg: `<svg viewBox="0 0 260 135" class="geo-svg" aria-label="ABCD yamuğu">
      <polygon points="75,26 170,26 232,112 28,112" fill="#f8fafc" stroke="#0f2b46" stroke-width="2.2"/>
      <line x1="75" y1="26" x2="75" y2="112" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 3"/>
      <rect x="75" y="102" width="10" height="10" fill="none" stroke="#dc2626" stroke-width="1.4"/>
      <text x="68" y="21" font-size="12" font-weight="bold" fill="#0f2b46">D</text>
      <text x="174" y="21" font-size="12" font-weight="bold" fill="#0f2b46">C</text>
      <text x="16" y="118" font-size="12" font-weight="bold" fill="#0f2b46">A</text>
      <text x="236" y="118" font-size="12" font-weight="bold" fill="#0f2b46">B</text>
      <text x="122" y="20" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f2b46">6 cm</text>
      <text x="130" y="128" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f2b46">14 cm</text>
      <text x="84" y="74" font-size="11" font-weight="bold" fill="#dc2626">h = 5</text>
    </svg>`,
    options: ["40", "45", "50", "55", "60"],
    answer: 2,
    explanation: "Yamuğun alanı [(Alt Taban + Üst Taban) / 2] × Yükseklik formülüyle [(14 + 6) / 2] × 5 = 10 × 5 = 50 cm² bulunur."
  },
  {
    id: "Q43",
    outcomeId: "K10.5",
    grade: 10,
    examTag: "TYT-AYT",
    difficulty: "Orta",
    stem: "Şekildeki ABCD paralelkenarında E ∈ [DC], <strong>|AB| = 12 cm</strong> ve [AB] kenarına ait yükseklik <strong>6 cm</strong>'dir. Buna göre taralı <strong>Alan(ABE)</strong> kaç cm²'dir?",
    svg: `<svg viewBox="0 0 260 135" class="geo-svg" aria-label="Paralelkenar içi üçgen alanı">
      <polygon points="62,24 232,24 198,112 28,112" fill="#f8fafc" stroke="#0f2b46" stroke-width="2.2"/>
      <polygon points="28,112 198,112 145,24" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
      <text x="54" y="20" font-size="12" font-weight="bold" fill="#0f2b46">D</text>
      <text x="145" y="18" text-anchor="middle" font-size="12" font-weight="bold" fill="#2563eb">E</text>
      <text x="236" y="20" font-size="12" font-weight="bold" fill="#0f2b46">C</text>
      <text x="16" y="118" font-size="12" font-weight="bold" fill="#0f2b46">A</text>
      <text x="204" y="118" font-size="12" font-weight="bold" fill="#0f2b46">B</text>
      <text x="115" y="128" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f2b46">12 cm</text>
    </svg>`,
    options: ["24", "30", "36", "48", "72"],
    answer: 2,
    explanation: "Paralelkenarın alanı 12 × 6 = 72 cm²'dir. Tabanı AB olan ve tepe noktası karşı kenar DC üzerinde bulunan ABE üçgeninin alanı paralelkenarın alanının yarısıdır: 72 / 2 = 36 cm²."
  },
  {
    id: "Q44",
    outcomeId: "K10.5",
    grade: 10,
    examTag: "TYT-AYT",
    difficulty: "YKS",
    stem: "Köşegen uzunlukları <strong>10 cm</strong> ve <strong>24 cm</strong> olan bir eşkenar dörtgenin <strong>çevresi</strong> kaç cm'dir?",
    options: ["40", "48", "52", "56", "60"],
    answer: 2,
    explanation: "Eşkenar dörtgende köşegenler birbirini dik ortalar. Oluşan dik üçgenin dik kenarları 10/2 = 5 cm ve 24/2 = 12 cm olur. 5-12-13 özel üçgeninden bir kenar 13 cm, çevre 4 × 13 = 52 cm bulunur."
  },

  // ================= K10.6: Katı Cisimler (Prizma ve Piramit) =================
  {
    id: "Q45",
    outcomeId: "K10.6",
    grade: 10,
    examTag: "TYT-AYT",
    difficulty: "Temel",
    stem: "Ayrıt uzunlukları <strong>3 cm, 4 cm ve 12 cm</strong> olan dikdörtgenler prizmasının <strong>cisim köşegeni</strong> uzunluğu kaç cm'dir?",
    options: ["11", "12", "13", "14", "15"],
    answer: 2,
    explanation: "Cisim köşegeni e = √(a² + b² + c²) = √(3² + 4² + 12²) = √(9 + 16 + 144) = √169 = 13 cm bulunur."
  },
  {
    id: "Q46",
    outcomeId: "K10.6",
    grade: 10,
    examTag: "TYT-AYT",
    difficulty: "Orta",
    stem: "Yüzey alanı <strong>150 cm²</strong> olan bir küpün <strong>hacmi</strong> kaç cm³'tür?",
    options: ["64", "100", "125", "150", "216"],
    answer: 2,
    explanation: "Küpün yüzey alanı 6a² = 150 ⇒ a² = 25 ⇒ a = 5 cm'dir. Hacmi V = a³ = 5³ = 125 cm³ olur."
  },
  {
    id: "Q47",
    outcomeId: "K10.6",
    grade: 10,
    examTag: "TYT-AYT",
    difficulty: "Orta",
    stem: "Taban ayrıtı <strong>6 cm</strong> ve yan yüz yüksekliği <strong>5 cm</strong> olan düzgün kare dik piramidin <strong>cisim yüksekliği (h)</strong> kaç cm'dir?",
    svg: `<svg viewBox="0 0 220 150" class="geo-svg" aria-label="Kare dik piramit">
      <polygon points="45,120 145,120 185,95 85,95" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3 3"/>
      <polygon points="115,18 45,120 145,120" fill="none" stroke="#0f2b46" stroke-width="2"/>
      <line x1="115" y1="18" x2="185" y2="95" stroke="#0f2b46" stroke-width="2"/>
      <line x1="145" y1="120" x2="185" y2="95" stroke="#0f2b46" stroke-width="2"/>
      <line x1="115" y1="18" x2="115" y2="107" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>
      <line x1="115" y1="107" x2="165" y2="107" stroke="#2563eb" stroke-width="1.8"/>
      <line x1="115" y1="18" x2="165" y2="107" stroke="#2563eb" stroke-width="1.8"/>
      <text x="106" y="70" font-size="12" font-weight="bold" fill="#dc2626">h</text>
      <text x="148" y="62" font-size="11" font-weight="bold" fill="#2563eb">5</text>
      <text x="95" y="136" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f2b46">6 cm</text>
    </svg>`,
    options: ["3", "4", "5", "√11", "√34"],
    answer: 1,
    explanation: "Piramit yüksekliği tabanın merkezine iner. Merkezden taban kenarına olan uzaklık 6/2 = 3 cm'dir. Dik üçgende hipotenüs yan yüz yüksekliği (5 cm) olduğundan h = √(5² − 3²) = 4 cm bulunur."
  },
  {
    id: "Q48",
    outcomeId: "K10.6",
    grade: 10,
    examTag: "TYT-AYT",
    difficulty: "YKS",
    stem: "Taban ayrıtı <strong>6 cm</strong> ve yüksekliği <strong>10 cm</strong> olan bir kare dik prizma ile aynı tabana ve aynı yüksekliğe sahip bir kare dik piramidin <strong>hacimleri farkı</strong> kaç cm³'tür?",
    options: ["120", "180", "240", "300", "360"],
    answer: 2,
    explanation: "Kare dik prizmanın hacmi V_prizma = 6² · 10 = 360 cm³'tür. Kare dik piramidin hacmi V_piramit = (1/3) · 6² · 10 = 120 cm³'tür. Hacimler farkı 360 − 120 = 240 cm³ olur."
  }
];

  // ===== js/data/questions11.js =====
const QUESTIONS_11 = [
  // ================= K11.1: Trigonometri =================
  {
    id: "Q49",
    outcomeId: "K11.1",
    grade: 11,
    examTag: "AYT",
    difficulty: "Temel",
    stem: "Ölçüsü <span class=\"frac\"><span>23π</span><span>4</span></span> radyan olan yönlü açının <strong>esas ölçüsü</strong> kaç radyandır?",
    options: [
      "<span class=\"frac\"><span>π</span><span>4</span></span>",
      "<span class=\"frac\"><span>3π</span><span>4</span></span>",
      "<span class=\"frac\"><span>5π</span><span>4</span></span>",
      "<span class=\"frac\"><span>7π</span><span>4</span></span>",
      "<span class=\"frac\"><span>9π</span><span>4</span></span>"
    ],
    answer: 3,
    explanation: "Pay 23, paydanın 2 katı olan 8'e bölünür: 23 = 2 · 8 + 7. Kalan 7 olduğundan esas ölçü 7π/4 radyan bulunur."
  },
  {
    id: "Q50",
    outcomeId: "K11.1",
    grade: 11,
    examTag: "AYT",
    difficulty: "Orta",
    stem: "x ∈ (<span class=\"frac\"><span>π</span><span>2</span></span>, π) ve <strong>sin x = <span class=\"frac\"><span>3</span><span>5</span></span></strong> olduğuna göre <strong>tan x + cos x</strong> toplamı kaçtır?",
    options: [
      "−<span class=\"frac\"><span>31</span><span>20</span></span>",
      "−<span class=\"frac\"><span>19</span><span>20</span></span>",
      "−<span class=\"frac\"><span>1</span><span>20</span></span>",
      "<span class=\"frac\"><span>1</span><span>20</span></span>",
      "<span class=\"frac\"><span>31</span><span>20</span></span>"
    ],
    answer: 0,
    explanation: "x açısı II. bölgede olduğundan cos x < 0 ve tan x < 0'dır. 3-4-5 üçgeninden cos x = −4/5 ve tan x = −3/4 bulunur. Toplam: (−3/4) + (−4/5) = (−15 − 16)/20 = −31/20'dir."
  },
  {
    id: "Q51",
    outcomeId: "K11.1",
    grade: 11,
    examTag: "AYT",
    difficulty: "Orta",
    stem: "sin x ≠ 0 ve cos x ≠ 0 olmak üzere <span class=\"frac\"><span>1 − cos²x</span><span>sin x</span></span> + <span class=\"frac\"><span>1 − sin²x</span><span>cos x</span></span> ifadesinin en sade hali aşağıdakilerden hangisidir?",
    options: ["1", "sin x · cos x", "sin x + cos x", "tan x + cot x", "sin x − cos x"],
    answer: 2,
    explanation: "1 − cos²x = sin²x ve 1 − sin²x = cos²x özdeşlikleri yazılırsa (sin²x / sin x) + (cos²x / cos x) = sin x + cos x elde edilir."
  },
  {
    id: "Q52",
    outcomeId: "K11.1",
    grade: 11,
    examTag: "AYT",
    difficulty: "YKS",
    stem: "Şekildeki ABC üçgeninde <strong>|AB| = 5 cm</strong>, <strong>|AC| = 8 cm</strong> ve <strong>m(Â) = 60°</strong> olduğuna göre <strong>|BC| = x</strong> kaç cm'dir?",
    svg: `<svg viewBox="0 0 260 145" class="geo-svg" aria-label="Kosinüs teoremi üçgeni">
      <polygon points="44,122 224,122 104,28" fill="#f8fafc" stroke="#0f2b46" stroke-width="2.2"/>
      <text x="28" y="128" font-size="12" font-weight="bold" fill="#0f2b46">A</text>
      <text x="104" y="20" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2b46">B</text>
      <text x="230" y="128" font-size="12" font-weight="bold" fill="#0f2b46">C</text>
      <text x="64" y="114" font-size="11" font-weight="bold" fill="#2563eb">60°</text>
      <text x="62" y="70" font-size="11" font-weight="bold" fill="#0f2b46">5</text>
      <text x="134" y="138" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f2b46">8</text>
      <text x="174" y="70" font-size="12" font-weight="bold" fill="#dc2626">x</text>
    </svg>`,
    options: ["6", "7", "8", "<span class=\"sqrt\"><span>39</span></span>", "<span class=\"sqrt\"><span>65</span></span>"],
    answer: 1,
    explanation: "Kosinüs teoreminden x² = 5² + 8² − 2·5·8·cos 60° = 25 + 64 − 80·(1/2) = 89 − 40 = 49 ⇒ x = 7 cm bulunur."
  },

  // ================= K11.2: Analitik Geometri =================
  {
    id: "Q53",
    outcomeId: "K11.2",
    grade: 11,
    examTag: "AYT",
    difficulty: "Temel",
    stem: "Dik koordinat düzleminde <strong>A(−2, 5)</strong> ve <strong>B(4, −3)</strong> noktaları arasındaki uzaklık kaç birimdir?",
    options: ["6", "8", "9", "10", "12"],
    answer: 3,
    explanation: "|AB| = √[(4 − (−2))² + (−3 − 5)²] = √[6² + (−8)²] = √(36 + 64) = √100 = 10 birimdir."
  },
  {
    id: "Q54",
    outcomeId: "K11.2",
    grade: 11,
    examTag: "AYT",
    difficulty: "Orta",
    stem: "<strong>2x − 3y + 6 = 0</strong> doğrusuna dik olan ve <strong>P(2, 1)</strong> noktasından geçen doğrunun denklemi aşağıdakilerden hangisidir?",
    options: [
      "2x − 3y − 1 = 0",
      "3x + 2y − 8 = 0",
      "3x − 2y − 4 = 0",
      "3x + 2y + 8 = 0",
      "2x + 3y − 7 = 0"
    ],
    answer: 1,
    explanation: "Verilen doğrunun eğimi m₁ = 2/3'tür. Dik doğrunun eğimi m₂ = −3/2 olmalıdır. P(2, 1) noktasından geçen doğru: y − 1 = (−3/2)(x − 2) ⇒ 2y − 2 = −3x + 6 ⇒ 3x + 2y − 8 = 0 bulunur."
  },
  {
    id: "Q55",
    outcomeId: "K11.2",
    grade: 11,
    examTag: "AYT",
    difficulty: "Orta",
    stem: "<strong>A(−1, 3)</strong> noktasının <strong>3x + 4y + 1 = 0</strong> doğrusuna olan uzaklığı kaç birimdir?",
    options: ["1", "2", "3", "4", "5"],
    answer: 1,
    explanation: "Noktanın doğruya uzaklığı d = |3(−1) + 4(3) + 1| / √(3² + 4²) = |−3 + 12 + 1| / 5 = 10 / 5 = 2 birim bulunur."
  },
  {
    id: "Q56",
    outcomeId: "K11.2",
    grade: 11,
    examTag: "AYT",
    difficulty: "YKS",
    stem: "Köşeleri sırasıyla <strong>A(1, 2), B(7, 4), C(5, 8) ve D(a, b)</strong> olan bir ABCD paralelkenarında <strong>a + b</strong> toplamı kaçtır?",
    options: ["3", "4", "5", "6", "7"],
    answer: 2,
    explanation: "Paralelkenarda karşılıklı köşelerin koordinat toplamları eşittir: A + C = B + D ⇒ (1 + 5, 2 + 8) = (7 + a, 4 + b). Buradan 7 + a = 6 ⇒ a = −1 ve 4 + b = 10 ⇒ b = 6 bulunur. a + b = −1 + 6 = 5'tir."
  },

  // ================= K11.3: Fonksiyonlarda Uygulamalar ve Parabol =================
  {
    id: "Q57",
    outcomeId: "K11.3",
    grade: 11,
    examTag: "AYT",
    difficulty: "Temel",
    stem: "<strong>f(x) = x² − 4x + 7</strong> parabolünün tepe noktasının koordinatları <strong>T(r, k)</strong> aşağıdakilerden hangisidir?",
    options: ["(−2, 3)", "(2, 3)", "(2, −3)", "(4, 7)", "(2, 11)"],
    answer: 1,
    explanation: "Tepe noktasının apsisi r = −b/(2a) = −(−4)/2 = 2'dir. Ordinatı k = f(2) = 2² − 4(2) + 7 = 4 − 8 + 7 = 3 bulunur. T(2, 3) olur."
  },
  {
    id: "Q58",
    outcomeId: "K11.3",
    grade: 11,
    examTag: "AYT",
    difficulty: "Orta",
    stem: "<strong>f(x) = x² − 2x + 5</strong> fonksiyonunun <strong>[1, 4]</strong> kapalı aralığındaki <strong>ortalama değişim hızı</strong> kaçtır?",
    options: ["1", "2", "3", "4", "5"],
    answer: 2,
    explanation: "Ortalama değişim hızı [f(4) − f(1)] / (4 − 1) şeklindedir. f(4) = 16 − 8 + 5 = 13 ve f(1) = 1 − 2 + 5 = 4 olduğundan (13 − 4) / 3 = 9 / 3 = 3 bulunur."
  },
  {
    id: "Q59",
    outcomeId: "K11.3",
    grade: 11,
    examTag: "AYT",
    difficulty: "Orta",
    stem: "Tepe noktası <strong>T(2, −1)</strong> olan ve y-eksenini <strong>(0, 3)</strong> noktasında kesen parabolün denklemi aşağıdakilerden hangisidir?",
    svg: `<svg viewBox="0 0 240 150" class="geo-svg" aria-label="Parabol grafiği">
      <line x1="25" y1="108" x2="215" y2="108" stroke="#64748b" stroke-width="1.5"/>
      <line x1="80" y1="12" x2="80" y2="142" stroke="#64748b" stroke-width="1.5"/>
      <path d="M 66,18 Q 124,228 182,18" fill="none" stroke="#2563eb" stroke-width="2.4"/>
      <circle cx="80" cy="48" r="3.5" fill="#dc2626"/>
      <circle cx="124" cy="123" r="3.5" fill="#dc2626"/>
      <line x1="124" y1="108" x2="124" y2="123" stroke="#94a3b8" stroke-dasharray="3 3"/>
      <text x="65" y="51" font-size="11" font-weight="bold" fill="#0f2b46">3</text>
      <text x="120" y="138" font-size="11" font-weight="bold" fill="#dc2626">T(2, −1)</text>
      <text x="208" y="102" font-size="11" font-weight="bold" fill="#64748b">x</text>
      <text x="86" y="22" font-size="11" font-weight="bold" fill="#64748b">y</text>
    </svg>`,
    options: [
      "y = x² − 4x + 3",
      "y = x² + 4x + 3",
      "y = 2x² − 8x + 3",
      "y = x² − 2x + 3",
      "y = x² − 4x − 1"
    ],
    answer: 0,
    explanation: "y = a(x − 2)² − 1 denkleminde (0, 3) noktası yerine konursa 3 = a(−2)² − 1 ⇒ 4a = 4 ⇒ a = 1 bulunur. Buradan y = (x − 2)² − 1 = x² − 4x + 3 elde edilir."
  },
  {
    id: "Q60",
    outcomeId: "K11.3",
    grade: 11,
    examTag: "AYT",
    difficulty: "YKS",
    stem: "<strong>y = x² − 6x + 5</strong> parabolünün grafiği x-ekseni boyunca <strong>2 birim sağa</strong>, y-ekseni boyunca <strong>3 birim yukarı</strong> ötelendiğinde elde edilen yeni parabolün alabileceği <strong>en küçük değer</strong> kaçtır?",
    options: ["−4", "−2", "−1", "1", "3"],
    answer: 2,
    explanation: "y = (x − 3)² − 4 parabolünün en küçük değeri −4'tür. Yatay öteleme (2 birim sağa) minimum değeri değiştirmez; 3 birim yukarı öteleme sonucu yeni minimum değer −4 + 3 = −1 olur."
  },

  // ================= K11.4: İkinci Dereceden Denklem ve Eşitsizlik Sistemleri =================
  {
    id: "Q61",
    outcomeId: "K11.4",
    grade: 11,
    examTag: "AYT",
    difficulty: "Temel",
    stem: "<strong>(x² − 4)(x − 5) ≤ 0</strong> eşitsizliğini sağlayan <strong>pozitif tam sayıların toplamı</strong> kaçtır?",
    options: ["9", "12", "14", "15", "17"],
    answer: 2,
    explanation: "Kökler −2, 2 ve 5'tir. Baş katsayı pozitif olduğundan işaret tablosu sağdan + ile başlar: x > 5 (+), 2 ≤ x ≤ 5 (−), −2 ≤ x ≤ 2 (+), x ≤ −2 (−). Pozitif çözüm kümesi [2, 5] olup pozitif tam sayılar 2 + 3 + 4 + 5 = 14'tür."
  },
  {
    id: "Q62",
    outcomeId: "K11.4",
    grade: 11,
    examTag: "AYT",
    difficulty: "Orta",
    stem: "<span class=\"frac\"><span>(x − 3)² · (x + 1)</span><span>x − 4</span></span> &lt; 0 eşitsizliğini sağlayan <strong>kaç farklı tam sayı</strong> değeri vardır?",
    options: ["2", "3", "4", "5", "6"],
    answer: 1,
    explanation: "Kökler: x = −1, x = 3 (çift katlı) ve x = 4 (payda kökü). Sağdan + ile başlanır; x = 4'te − olur, x = 3 çift katlı olduğu için − kalır, x = −1'de + olur. (−1, 4) aralığından x = 3 (0 < 0 sağlamaz) çıkarılırsa tam sayılar {0, 1, 2} yani 3 tanedir."
  },
  {
    id: "Q63",
    outcomeId: "K11.4",
    grade: 11,
    examTag: "AYT",
    difficulty: "Orta",
    stem: "<strong>y = x + 1</strong> doğrusu ile <strong>y = x² − 3x + 4</strong> parabolünün kesişim noktalarının <strong>apsisleri toplamı</strong> kaçtır?",
    options: ["−4", "2", "3", "4", "5"],
    answer: 3,
    explanation: "Ortak çözüm: x² − 3x + 4 = x + 1 ⇒ x² − 4x + 3 = 0. Δ = 16 − 12 = 4 > 0 olduğundan iki kesişim noktası vardır ve apsisleri toplamı x₁ + x₂ = 4 bulunur."
  },
  {
    id: "Q64",
    outcomeId: "K11.4",
    grade: 11,
    examTag: "AYT",
    difficulty: "YKS",
    stem: "<strong>x² − (m − 1)x + 4 &gt; 0</strong> eşitsizliği <strong>her x gerçel sayısı için</strong> sağlandığına göre <strong>m</strong>'nin alabileceği tam sayı değerlerinin toplamı kaçtır?",
    options: ["3", "5", "7", "9", "11"],
    answer: 2,
    explanation: "Baş katsayı a = 1 > 0 olduğundan eşitsizliğin her x ∈ ℝ için pozitif olması adına Δ < 0 olmalıdır. (m − 1)² − 16 < 0 ⇒ −4 < m − 1 < 4 ⇒ −3 < m < 5. Tam sayılar {−2, −1, 0, 1, 2, 3, 4} olup toplamları 7'dir."
  },

  // ================= K11.5: Çember ve Daire =================
  {
    id: "Q65",
    outcomeId: "K11.5",
    grade: 11,
    examTag: "AYT",
    difficulty: "Temel",
    stem: "Şekildeki O merkezli çemberde <strong>m(∠ACB) = 35°</strong> olduğuna göre <strong>m(∠AOB) = α</strong> kaç derecedir?",
    svg: `<svg viewBox="0 0 210 150" class="geo-svg" aria-label="Çemberde merkez ve çevre açı">
      <circle cx="105" cy="75" r="56" fill="#f8fafc" stroke="#0f2b46" stroke-width="2.2"/>
      <circle cx="105" cy="75" r="3" fill="#0f2b46"/>
      <line x1="105" y1="75" x2="62" y2="111" stroke="#dc2626" stroke-width="2"/>
      <line x1="105" y1="75" x2="148" y2="111" stroke="#dc2626" stroke-width="2"/>
      <line x1="105" y1="19" x2="62" y2="111" stroke="#2563eb" stroke-width="1.8"/>
      <line x1="105" y1="19" x2="148" y2="111" stroke="#2563eb" stroke-width="1.8"/>
      <text x="105" y="13" text-anchor="middle" font-size="12" font-weight="bold" fill="#2563eb">C</text>
      <text x="105" y="46" text-anchor="middle" font-size="11" font-weight="bold" fill="#2563eb">35°</text>
      <text x="112" y="74" font-size="11" font-weight="bold" fill="#0f2b46">O</text>
      <text x="105" y="95" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">α</text>
      <text x="50" y="121" font-size="12" font-weight="bold" fill="#0f2b46">A</text>
      <text x="152" y="121" font-size="12" font-weight="bold" fill="#0f2b46">B</text>
    </svg>`,
    options: ["35°", "55°", "70°", "75°", "105°"],
    answer: 2,
    explanation: "Aynı AB yayını gören merkez açının ölçüsü, çevre açının ölçüsünün iki katıdır: α = 2 × 35° = 70°."
  },
  {
    id: "Q66",
    outcomeId: "K11.5",
    grade: 11,
    examTag: "AYT",
    difficulty: "Orta",
    stem: "Yarıçapı <strong>10 cm</strong> olan O merkezli bir çemberde <strong>[AB] kirişinin</strong> merkeze olan uzaklığı <strong>6 cm</strong>'dir. Buna göre <strong>|AB|</strong> uzunluğu kaç cm'dir?",
    svg: `<svg viewBox="0 0 210 150" class="geo-svg" aria-label="Çemberde kiriş uzunluğu">
      <circle cx="105" cy="75" r="56" fill="#f8fafc" stroke="#0f2b46" stroke-width="2.2"/>
      <line x1="60" y1="108" x2="150" y2="108" stroke="#2563eb" stroke-width="2.2"/>
      <line x1="105" y1="75" x2="105" y2="108" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="3 2"/>
      <line x1="105" y1="75" x2="60" y2="108" stroke="#0f2b46" stroke-width="1.8"/>
      <rect x="105" y="99" width="9" height="9" fill="none" stroke="#dc2626" stroke-width="1.4"/>
      <circle cx="105" cy="75" r="3" fill="#0f2b46"/>
      <text x="105" y="66" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f2b46">O</text>
      <text x="74" y="88" font-size="11" font-weight="bold" fill="#0f2b46">10</text>
      <text x="112" y="95" font-size="11" font-weight="bold" fill="#dc2626">6</text>
      <text x="48" y="114" font-size="12" font-weight="bold" fill="#2563eb">A</text>
      <text x="155" y="114" font-size="12" font-weight="bold" fill="#2563eb">B</text>
    </svg>`,
    options: ["8", "12", "14", "16", "18"],
    answer: 3,
    explanation: "Merkezden kirişe indirilen dikme kirişi iki eşit parçaya böler. 6-8-10 dik üçgeninden yarım kiriş 8 cm, dolayısıyla |AB| = 2 × 8 = 16 cm olur."
  },
  {
    id: "Q67",
    outcomeId: "K11.5",
    grade: 11,
    examTag: "AYT",
    difficulty: "Orta",
    stem: "Şekildeki çembere dışındaki P noktasından çizilen [PT] teğet (T teğet noktası) ve [PBA] kesendir. <strong>|PB| = 4 cm</strong> ve <strong>|BA| = 5 cm</strong> olduğuna göre <strong>|PT|</strong> kaç cm'dir?",
    svg: `<svg viewBox="0 0 250 140" class="geo-svg" aria-label="Teğet ve kesen kuvvet bağıntısı">
      <circle cx="155" cy="72" r="48" fill="#f8fafc" stroke="#0f2b46" stroke-width="2.2"/>
      <line x1="28" y1="104" x2="146" y2="24" stroke="#dc2626" stroke-width="2"/>
      <line x1="28" y1="104" x2="202" y2="80" stroke="#2563eb" stroke-width="2"/>
      <circle cx="28" cy="104" r="3" fill="#0f2b46"/>
      <circle cx="127" cy="37" r="3" fill="#dc2626"/>
      <circle cx="110" cy="92" r="3" fill="#2563eb"/>
      <circle cx="195" cy="81" r="3" fill="#2563eb"/>
      <text x="16" y="108" font-size="12" font-weight="bold" fill="#0f2b46">P</text>
      <text x="122" y="28" font-size="12" font-weight="bold" fill="#dc2626">T</text>
      <text x="104" y="108" font-size="11" font-weight="bold" fill="#2563eb">B</text>
      <text x="200" y="96" font-size="11" font-weight="bold" fill="#2563eb">A</text>
      <text x="68" y="110" font-size="11" font-weight="bold" fill="#0f2b46">4</text>
      <text x="150" y="100" font-size="11" font-weight="bold" fill="#0f2b46">5</text>
    </svg>`,
    options: ["4", "5", "6", "7", "9"],
    answer: 2,
    explanation: "Çemberde kuvvet (teğet-kesen) bağıntısından |PT|² = |PB| · |PA| = 4 · (4 + 5) = 36 ⇒ |PT| = 6 cm bulunur."
  },
  {
    id: "Q68",
    outcomeId: "K11.5",
    grade: 11,
    examTag: "AYT",
    difficulty: "YKS",
    stem: "Yarıçapı <strong>6 cm</strong> olan O merkezli dairede merkez açısı <strong>60°</strong> olan OAB daire diliminden OAB üçgeni çıkarılıyor. Taralı <strong>daire kesmesinin alanı</strong> kaç cm²'dir?",
    options: [
      "6π − 9<span class=\"sqrt\"><span>3</span></span>",
      "6π − 6<span class=\"sqrt\"><span>3</span></span>",
      "12π − 9<span class=\"sqrt\"><span>3</span></span>",
      "4π − 9<span class=\"sqrt\"><span>3</span></span>",
      "6π − 18"
    ],
    answer: 0,
    explanation: "60°'lik daire diliminin alanı π·6²·(60/360) = 6π cm²'dir. Tepe açısı 60° ve kolları 6 cm olan OAB eşkenar üçgeninin alanı (6²·√3)/4 = 9√3 cm² olur. Fark: 6π − 9√3 cm²."
  },

  // ================= K11.6: Uzay Geometri ve Koşullu Olasılık =================
  {
    id: "Q69",
    outcomeId: "K11.6",
    grade: 11,
    examTag: "AYT",
    difficulty: "Temel",
    stem: "Taban yarıçapı <strong>3 cm</strong> ve yüksekliği <strong>8 cm</strong> olan bir dik dairesel silindirin <strong>hacmi</strong> kaç cm³'tür?",
    options: ["24π", "36π", "48π", "72π", "96π"],
    answer: 3,
    explanation: "Silindirin hacmi V = π·r²·h = π·3²·8 = 72π cm³ bulunur."
  },
  {
    id: "Q70",
    outcomeId: "K11.6",
    grade: 11,
    examTag: "AYT",
    difficulty: "Orta",
    stem: "Taban yarıçapı <strong>6 cm</strong> ve yüksekliği <strong>8 cm</strong> olan dik dairesel koninin <strong>yanal alanı</strong> kaç cm²'dir?",
    options: ["36π", "48π", "60π", "72π", "96π"],
    answer: 2,
    explanation: "Koninin ana doğrusu l = √(r² + h²) = √(6² + 8²) = 10 cm'dir. Yanal alan A_yanal = π·r·l = π·6·10 = 60π cm² bulunur."
  },
  {
    id: "Q71",
    outcomeId: "K11.6",
    grade: 11,
    examTag: "AYT",
    difficulty: "Orta",
    stem: "Yarıçapı <strong>3 cm</strong> olan bir kürenin <strong>hacminin yüzey alanına</strong> sayısal oranı kaçtır?",
    options: [
      "<span class=\"frac\"><span>1</span><span>3</span></span>",
      "<span class=\"frac\"><span>2</span><span>3</span></span>",
      "1",
      "<span class=\"frac\"><span>4</span><span>3</span></span>",
      "3"
    ],
    answer: 2,
    explanation: "Kürenin hacmi V = (4/3)πr³ = (4/3)π(27) = 36π cm³, yüzey alanı A = 4πr² = 4π(9) = 36π cm²'dir. Oranları 36π / 36π = 1 olur."
  },
  {
    id: "Q72",
    outcomeId: "K11.6",
    grade: 11,
    examTag: "AYT",
    difficulty: "YKS",
    stem: "30 kişilik bir sınıfta öğrencilerin <strong>18'i matematikten</strong>, <strong>12'si fizikten</strong>, <strong>6'sı ise her iki dersten de</strong> geçmiştir. Rastgele seçilen bir öğrencinin <strong>matematikten geçtiği bilindiğine göre</strong>, fizikten de geçmiş olma olasılığı kaçtır?",
    options: [
      "<span class=\"frac\"><span>1</span><span>5</span></span>",
      "<span class=\"frac\"><span>1</span><span>4</span></span>",
      "<span class=\"frac\"><span>1</span><span>3</span></span>",
      "<span class=\"frac\"><span>1</span><span>2</span></span>",
      "<span class=\"frac\"><span>2</span><span>3</span></span>"
    ],
    answer: 2,
    explanation: "Koşullu olasılık P(F | M) = s(F ∩ M) / s(M) formülüyle hesaplanır. Matematikten geçen 18 kişi arasından her iki dersten de geçen 6 kişi olduğu için olasılık 6 / 18 = 1/3 bulunur."
  }
];

  // ===== js/grading.js =====
const OPTION_LETTERS = ["A", "B", "C", "D", "E"];
function formatDuration(seconds) {
  const sec = Math.max(0, Math.floor(Number(seconds) || 0));
  const mins = Math.floor(sec / 60);
  const rem = sec % 60;
  return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}
function formatTurkishDateTime(dateInput = new Date()) {
  const d = dateInput instanceof Date ? dateInput : new Date(dateInput);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}
function getOverallLevel(percent) {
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
function gradeExam(student, modeId, questions, answersMap, elapsedSeconds = 0) {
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

  // ===== js/karne.js =====
function escapeHtml(str) {
  return String(str === null || str === undefined ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderProgressBar(label, value, subtitle = "") {
  if (value === null || value === undefined) {
    return `
      <div class="bar-row bar-muted">
        <div class="bar-meta"><span>${escapeHtml(label)}</span><span>Uygulanmadı</span></div>
        <div class="bar-track"><div class="bar-fill" style="width:0%"></div></div>
      </div>
    `;
  }
  const cls = value >= 75 ? "fill-ok" : value >= 50 ? "fill-warn" : "fill-bad";
  return `
    <div class="bar-row">
      <div class="bar-meta">
        <span><strong>${escapeHtml(label)}</strong> ${subtitle ? `<small>${escapeHtml(subtitle)}</small>` : ""}</span>
        <span class="bar-pct ${value >= 75 ? "txt-ok" : "txt-bad"}">%${value}</span>
      </div>
      <div class="bar-track"><div class="bar-fill ${cls}" style="width:${Math.max(2, value)}%"></div></div>
    </div>
  `;
}

function renderItemChips(itemResults) {
  return itemResults
    .map((it) => {
      const icon = it.status === "correct" ? "✓" : it.status === "wrong" ? "✗" : "—";
      const cls = it.status === "correct" ? "chip-ok" : it.status === "wrong" ? "chip-bad" : "chip-empty";
      const ans = it.studentOption === "Boş" ? "Boş" : it.studentOption;
      return `<span class="ans-chip ${cls}" title="${escapeHtml(it.questionId)} (Doğru: ${escapeHtml(it.correctOption)})">${escapeHtml(it.questionId)}:${escapeHtml(ans)}${icon}</span>`;
    })
    .join("");
}

function renderOpticChunk(itemsChunk) {
  return `
    <table class="optic-table">
      <thead>
        <tr>
          <th>Soru</th>
          <th>Kaz.</th>
          <th>Cevap</th>
          <th>Doğru</th>
          <th>Durum</th>
        </tr>
      </thead>
      <tbody>
        ${itemsChunk
          .map((it) => {
            const cls =
              it.status === "correct"
                ? "row-ok"
                : it.status === "wrong"
                  ? "row-bad"
                  : "row-empty";
            const badge =
              it.status === "correct"
                ? "✓ Doğru"
                : it.status === "wrong"
                  ? "✗ Yanlış"
                  : "— Boş";
            return `
              <tr class="${cls}">
                <td><strong>${escapeHtml(it.questionId)}</strong></td>
                <td>${escapeHtml(it.outcomeId)}</td>
                <td><strong>${escapeHtml(it.studentOption)}</strong></td>
                <td>${escapeHtml(it.correctOption)}</td>
                <td>${badge}</td>
              </tr>
            `;
          })
          .join("")}
      </tbody>
    </table>
  `;
}
function renderKarneHtml(report) {
  const s = report.student;
  const sum = report.summary;

  // 3 sütunlu A4 optik döküm için soruları 3 eşit parçaya böl
  const chunkSize = Math.ceil(report.items.length / 3);
  const chunk1 = report.items.slice(0, chunkSize);
  const chunk2 = report.items.slice(chunkSize, chunkSize * 2);
  const chunk3 = report.items.slice(chunkSize * 2);

  return `
    <div class="karne-document" id="karneDocument">
      <!-- ==================== A4 SAYFA 1: KİMLİK, ÖZET VE KAZANIM TABLOSU ==================== -->
      <section class="karne-page">
        <header class="karne-header">
          <div class="karne-brand">
            <div class="karne-crest">MEB</div>
            <div>
              <div class="karne-kicker">T.C. MİLLÎ EĞİTİM BAKANLIĞI MÜFREDATI · TYT–AYT MATEMATİK</div>
              <h1>12. Sınıf Hazırbulunuşluk ve Kazanım Analiz Karnesi</h1>
            </div>
          </div>
          <div class="karne-meta-box">
            <div><strong>Rapor No:</strong> ${escapeHtml(report.reportId)}</div>
            <div><strong>Tarih:</strong> ${escapeHtml(report.submittedAt)}</div>
            <div><strong>Kazanım Eşiği:</strong> ≥ %75 (En az 3/4 Doğru)</div>
          </div>
        </header>

        <div class="karne-student-grid">
          <div><span class="lbl">Ad Soyad</span><strong>${escapeHtml(s.fullName)}</strong></div>
          <div><span class="lbl">Okul</span><strong>${escapeHtml(s.schoolName)}</strong></div>
          <div><span class="lbl">Sınıf / Şube</span><strong>${escapeHtml(s.className)}</strong></div>
          <div><span class="lbl">Okul No</span><strong>${escapeHtml(s.schoolNo)}</strong></div>
          <div><span class="lbl">Alan / Hedef</span><strong>${escapeHtml(s.track)}</strong></div>
          <div><span class="lbl">Uygulanan Sınav / Süre</span><strong>${escapeHtml(report.modeLabel)} · ${escapeHtml(report.elapsedText)}</strong></div>
        </div>

        <div class="karne-kpi-grid">
          <div class="kpi-box">
            <div class="kpi-lbl">Toplam Doğru / Yanlış / Boş</div>
            <div class="kpi-val">${sum.correct}D · ${sum.wrong}Y · ${sum.empty}B</div>
            <div class="kpi-sub">${sum.total} Soru Üzerinden</div>
          </div>
          <div class="kpi-box">
            <div class="kpi-lbl">YKS Net Puanı (4Y = 1D)</div>
            <div class="kpi-val">${sum.net}</div>
            <div class="kpi-sub">Genel Başarı: %${sum.percent}</div>
          </div>
          <div class="kpi-box ${sum.achievedOutcomes === sum.totalOutcomes ? "kpi-ok" : "kpi-accent"}">
            <div class="kpi-lbl">Gerçekleşen Kazanım (≥ %75)</div>
            <div class="kpi-val">${sum.achievedOutcomes} / ${sum.totalOutcomes}</div>
            <div class="kpi-sub">Kazanım Tamamlanma: %${sum.outcomeMasteryPercent}</div>
          </div>
          <div class="kpi-box">
            <div class="kpi-lbl">Genel Hazırbulunuşluk Düzeyi</div>
            <div class="kpi-val kpi-val-sm">${escapeHtml(sum.overallLevel)}</div>
            <div class="kpi-sub">Eksik Kazanım: ${sum.missingOutcomes} Konu</div>
          </div>
        </div>

        <div class="karne-bars-grid">
          <div class="karne-card">
            <h3>Sınıf Düzeyine Göre Hazırbulunuşluk</h3>
            ${renderProgressBar("9. Sınıf (TYT Temeli)", report.gradeStats["9"])}
            ${renderProgressBar("10. Sınıf (TYT–AYT Geçiş)", report.gradeStats["10"])}
            ${renderProgressBar("11. Sınıf (AYT Omurgası)", report.gradeStats["11"])}
          </div>
          <div class="karne-card">
            <h3>YKS Oturum Türüne Göre Dağılım</h3>
            ${renderProgressBar("TYT Matematik Kazanımları", report.examTypeStats.TYT, "(Temel Yeterlilik)")}
            ${renderProgressBar("AYT Matematik Kazanımları", report.examTypeStats.AYT, "(Alan Yeterlilik)")}
            <div class="threshold-legend">
              <span class="badge-tam">TAM ≥ %75 (3-4/4 Doğru)</span>
              <span class="badge-warn">GELİŞTİRİLMELİ %50 (2/4)</span>
              <span class="badge-eksik">TEMEL EKSİK ≤ %25 (0-1/4)</span>
            </div>
          </div>
        </div>

        <div class="karne-table-wrap">
          <h3>Kazanım Bazlı Performans Tablosu (Her Kazanım 4 Soru · Başarı Eşiği ≥ %75)</h3>
          <table class="karne-table">
            <thead>
              <tr>
                <th>Kod</th>
                <th>Sınıf</th>
                <th>MEB Kazanım / Konu Başlığı</th>
                <th>Tür</th>
                <th>4 Soruluk Cevaplar</th>
                <th>D / 4</th>
                <th>Başarı</th>
                <th>Durum</th>
              </tr>
            </thead>
            <tbody>
              ${report.outcomeReports
                .map((o) => {
                  const badgeCls =
                    o.statusClass === "tam"
                      ? "badge-tam"
                      : o.statusClass === "gelistirilmeli"
                        ? "badge-warn"
                        : "badge-eksik";
                  return `
                    <tr>
                      <td><strong>${escapeHtml(o.id)}</strong></td>
                      <td>${o.grade}. Snf</td>
                      <td>
                        <div class="td-title">${escapeHtml(o.unit)}</div>
                        <div class="td-sub">${escapeHtml(o.title)}</div>
                      </td>
                      <td><span class="tag-exam">${escapeHtml(o.examTag)}</span></td>
                      <td class="td-chips">${renderItemChips(o.itemResults)}</td>
                      <td class="td-num"><strong>${o.correctCount}</strong>/4</td>
                      <td class="td-num"><strong>%${o.percent}</strong></td>
                      <td><span class="${badgeCls}">${escapeHtml(o.statusLabel)}</span></td>
                    </tr>
                  `;
                })
                .join("")}
            </tbody>
          </table>
        </div>

        <footer class="karne-footer">
          <span>${escapeHtml(s.fullName)} · ${escapeHtml(s.className)} · No: ${escapeHtml(s.schoolNo)}</span>
          <span>Sayfa 1 / 3 — MEB 12. Sınıf TYT–AYT Matematik Hazırbulunuşluk Karnesi</span>
        </footer>
      </section>

      <!-- ==================== A4 SAYFA 2: TAM/EKSİK KONULAR, 12. SINIF RİSK ANALİZİ VE TELAFİ PLANI ==================== -->
      <section class="karne-page print-page-break">
        <header class="karne-sub-header">
          <div>
            <h2>Tam ve Eksik Konular Raporu · 12. Sınıf Ön Koşul Analizi</h2>
            <p>${escapeHtml(s.fullName)} (${escapeHtml(s.schoolName)} · ${escapeHtml(s.className)} · No: ${escapeHtml(s.schoolNo)})</p>
          </div>
          <div class="sub-header-stat">Tam: <strong>${sum.achievedOutcomes}</strong> · Eksik: <strong>${sum.missingOutcomes}</strong></div>
        </header>

        <div class="karne-split-grid">
          <div class="karne-panel panel-ok">
            <h3>✅ Tam Kazanımlar (Gerçekleşti: ≥ %75)</h3>
            ${
              report.tamKonular.length === 0
                ? `<p class="empty-msg">Bu sınavda %75 başarı eşiğine ulaşan kazanım bulunmamaktadır. Öncelikle 9. sınıf temel kazanımlardan başlanmalıdır.</p>`
                : `<ul class="outcome-list">
                    ${report.tamKonular
                      .map(
                        (o) => `
                        <li>
                          <div class="ol-top">
                            <strong>${escapeHtml(o.id)} · ${escapeHtml(o.unit)} (${o.grade}. Sınıf)</strong>
                            <span class="badge-tam">%${o.percent} (${o.correctCount}/4)</span>
                          </div>
                          <div class="ol-sub">${escapeHtml(o.title)}</div>
                        </li>`
                      )
                      .join("")}
                  </ul>`
            }
          </div>

          <div class="karne-panel panel-bad">
            <h3>⚠️ Eksik Kazanımlar (Telafi Gereken: &lt; %75)</h3>
            ${
              report.priorityEksik.length === 0
                ? `<p class="empty-msg">Tebrikler! Sınava dâhil olan tüm kazanımlarda ≥ %75 başarı eşiği aşılmıştır. Eksik kazanım tespit edilmedi.</p>`
                : `<ul class="outcome-list">
                    ${report.priorityEksik
                      .map(
                        (o) => `
                        <li>
                          <div class="ol-top">
                            <strong>${escapeHtml(o.id)} · ${escapeHtml(o.unit)} (${o.grade}. Sınıf)</strong>
                            <span class="${o.statusClass === "gelistirilmeli" ? "badge-warn" : "badge-eksik"}">%${o.percent} (${o.correctCount}/4)</span>
                          </div>
                          <div class="ol-sub"><strong>12. Sınıf Etkisi:</strong> ${escapeHtml(o.prereqFor12)}</div>
                          <div class="ol-tip"><strong>Çalışma Önerisi:</strong> ${escapeHtml(o.studyTip)}</div>
                        </li>`
                      )
                      .join("")}
                  </ul>`
            }
          </div>
        </div>

        <div class="karne-plan-box">
          <h3>📅 Kişiye Özel 4 Haftalık Matematik Telafi ve YKS Hazırlık Yol Haritası</h3>
          <div class="plan-grid">
            ${report.weeklyPlan
              .map(
                (w) => `
                <div class="plan-card">
                  <div class="plan-week">${escapeHtml(w.week)}</div>
                  <div class="plan-focus">${escapeHtml(w.focus)}</div>
                  <div class="plan-detail">${escapeHtml(w.detail).replace(/\n/g, "<br>")}</div>
                </div>`
              )
              .join("")}
          </div>
        </div>

        <footer class="karne-footer">
          <span>${escapeHtml(s.fullName)} · ${escapeHtml(s.className)} · No: ${escapeHtml(s.schoolNo)}</span>
          <span>Sayfa 2 / 3 — Tam / Eksik Kazanımlar ve Telafi Planı</span>
        </footer>
      </section>

      <!-- ==================== A4 SAYFA 3: ÖĞRENCİNİN VERDİĞİ TÜM CEVAPLAR (OPTİK DÖKÜM) ==================== -->
      <section class="karne-page print-page-break">
        <header class="karne-sub-header">
          <div>
            <h2>Öğrencinin Verdiği Tüm Cevaplar — Soru Bazlı Optik Döküm</h2>
            <p>${escapeHtml(s.fullName)} (${escapeHtml(s.schoolName)} · ${escapeHtml(s.className)} · No: ${escapeHtml(s.schoolNo)}) · ${escapeHtml(report.submittedAt)}</p>
          </div>
          <div class="sub-header-stat">${sum.correct}D · ${sum.wrong}Y · ${sum.empty}B · Net: <strong>${sum.net}</strong></div>
        </header>

        <div class="optic-columns">
          ${renderOpticChunk(chunk1)}
          ${chunk2.length ? renderOpticChunk(chunk2) : ""}
          ${chunk3.length ? renderOpticChunk(chunk3) : ""}
        </div>

        <div class="signature-grid">
          <div class="sig-box">
            <div class="sig-title">Matematik Öğretmeni Değerlendirme Notu</div>
            <div class="sig-lines"></div>
            <div class="sig-sign">Adı Soyadı / İmza / Tarih</div>
          </div>
          <div class="sig-box">
            <div class="sig-title">Öğrenci &amp; Veli Bilgilendirme Onayı</div>
            <div class="sig-lines"></div>
            <div class="sig-sign">Öğrenci / Veli İmza</div>
          </div>
        </div>

        <footer class="karne-footer">
          <span>${escapeHtml(s.fullName)} · ${escapeHtml(s.className)} · No: ${escapeHtml(s.schoolNo)}</span>
          <span>Sayfa 3 / 3 — Soru Bazlı Cevap Dökümü ve Onay</span>
        </footer>
      </section>
    </div>
  `;
}
function printKarnePdf(report) {
  const prevTitle = document.title;
  const safeName = (report.student.fullName || "Ogrenci").replace(/[^\wÇĞİÖŞÜçğıöşü\s-]/g, "").trim().replace(/\s+/g, "_");
  const safeClass = (report.student.className || "12").replace(/[^\wÇĞİÖŞÜçğıöşü-]/g, "");
  document.title = `MEB_12_Matematik_Karne_${safeName}_${safeClass}`;
  window.print();
  setTimeout(() => {
    document.title = prevTitle;
  }, 600);
}

  // ===== js/sheets.js =====
function buildSheetsPayload(report) {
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
async function testSheetsConnection(scriptUrl) {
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
async function sendToGoogleSheets(report, scriptUrl) {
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
function getSavedSubmissions() {
  try {
    const raw = localStorage.getItem(EXAM_CONFIG.storageKeys.submissions);
    return raw ? JSON.parse(raw) : [];
  } catch (_) {
    return [];
  }
}
function saveSubmissionLocally(report, sheetSyncStatus = "Bekliyor") {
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
function exportSubmissionsCsv(reports, filename = "MEB_12_Matematik_Sonuclar.csv") {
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

  // ===== js/app.js =====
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

})();
