/**
 * MEB 12. Sınıf TYT–AYT Matematik Hazırbulunuşluk Sınavı
 * Google E-Tablolar Canlı Veri Alıcısı
 *
 * Hedef E-Tablo ID: 174c3bAMAJxKgy1Ud6YA7vdpGGSyEY293OAgJuXlcnik
 *
 * KURULUM (Tek Seferlik — 30 Saniye):
 * 1. Google E-Tablonuzu açın -> Uzantılar -> Apps Script
 * 2. Var olan kodu silip bu dosyanın tamamını yapıştırın ve kaydedin (Ctrl+S).
 * 3. Dağıt -> Yeni dağıtım -> Tür: "Web uygulaması"
 *    - Yürütme: "Ben (hai.nalcik@gmail.com)"
 *    - Erişim yetkisi: "Herkes" (öğrencilerin oturum açmadan gönderebilmesi için)
 * 4. Verilen ".../exec" URL'sini kopyalayıp sınav uygulamasındaki "⚙️ E-Tablo" ayarına yapıştırın.
 */

var TARGET_SPREADSHEET_ID = '174c3bAMAJxKgy1Ud6YA7vdpGGSyEY293OAgJuXlcnik';

var OUTCOME_CODES = [
  'K9.1', 'K9.2', 'K9.3', 'K9.4', 'K9.5', 'K9.6',
  'K10.1', 'K10.2', 'K10.3', 'K10.4', 'K10.5', 'K10.6',
  'K11.1', 'K11.2', 'K11.3', 'K11.4', 'K11.5', 'K11.6'
];

function getSpreadsheet_() {
  try {
    var active = SpreadsheetApp.getActiveSpreadsheet();
    if (active) return active;
  } catch (err) {}
  return SpreadsheetApp.openById(TARGET_SPREADSHEET_ID);
}

function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({
      status: 'ok',
      message: 'MEB 12. Sinif TYT-AYT Matematik Hazirbulunusluk Sinavi E-Tablo baglantisi aktif.',
      spreadsheetId: TARGET_SPREADSHEET_ID
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(20000);

  try {
    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    var payload = JSON.parse(raw);

    var ss = getSpreadsheet_();
    var summarySheet = ss.getSheetByName('Ogrenci_Sonuclari') || ss.insertSheet('Ogrenci_Sonuclari');
    var matrixSheet = ss.getSheetByName('Kazanim_Matrisi') || ss.insertSheet('Kazanim_Matrisi');
    var detailSheet = ss.getSheetByName('Soru_Bazli_Cevaplar') || ss.insertSheet('Soru_Bazli_Cevaplar');

    ensureHeaders_(summarySheet, [
      'Tarih / Saat',
      'Ad Soyad',
      'Okul Adı',
      'Sınıf / Şube',
      'Okul No',
      'Alan / Hedef',
      'Sınav Modu',
      'Süre',
      'Doğru',
      'Yanlış',
      'Boş',
      'Net (4Y=1D)',
      'Başarı (%)',
      'Gerçekleşen Kazanım',
      'Toplam Kazanım',
      'Kazanım Başarı (%)',
      'Genel Düzey',
      '9. Sınıf (%)',
      '10. Sınıf (%)',
      '11. Sınıf (%)',
      'TYT (%)',
      'AYT (%)',
      'Tam Kazanımlar (>=%75)',
      'Eksik Kazanımlar (<%75)',
      'Öncelikli Çalışma Önerisi',
      'Cevap Özeti'
    ]);

    ensureHeaders_(matrixSheet, [
      'Tarih / Saat',
      'Ad Soyad',
      'Sınıf / Şube',
      'Okul No'
    ].concat(OUTCOME_CODES).concat([
      'Tam Sayısı (>=%75)',
      'Eksik Sayısı (<%75)'
    ]));

    ensureHeaders_(detailSheet, [
      'Tarih / Saat',
      'Ad Soyad',
      'Okul Adı',
      'Sınıf / Şube',
      'Okul No',
      'Soru No',
      'Sınıf Düzeyi',
      'YKS Türü',
      'Kazanım Kodu',
      'Kazanım Adı',
      'Öğrenci Cevabı',
      'Doğru Cevap',
      'Sonuç'
    ]);

    var timestamp = payload.submittedAt || Utilities.formatDate(new Date(), 'Europe/Istanbul', 'yyyy-MM-dd HH:mm:ss');
    var student = payload.student || {};
    var summary = payload.summary || {};
    var gradeStats = payload.gradeStats || {};
    var examTypeStats = payload.examTypeStats || {};
    var outcomesMap = payload.outcomesMap || {};

    // 1. Ogrenci_Sonuclari sekmesine özet satırı yaz
    summarySheet.appendRow([
      timestamp,
      student.fullName || '',
      student.schoolName || '',
      student.className || '',
      student.schoolNo || '',
      student.track || '',
      payload.modeLabel || '',
      payload.elapsedText || '',
      Number(summary.correct || 0),
      Number(summary.wrong || 0),
      Number(summary.empty || 0),
      Number(summary.net || 0),
      Number(summary.percent || 0),
      Number(summary.achievedOutcomes || 0),
      Number(summary.totalOutcomes || 0),
      Number(summary.outcomeMasteryPercent || 0),
      summary.overallLevel || '',
      gradeStats['9'] !== null && gradeStats['9'] !== undefined ? Number(gradeStats['9']) : '',
      gradeStats['10'] !== null && gradeStats['10'] !== undefined ? Number(gradeStats['10']) : '',
      gradeStats['11'] !== null && gradeStats['11'] !== undefined ? Number(gradeStats['11']) : '',
      examTypeStats.TYT !== null && examTypeStats.TYT !== undefined ? Number(examTypeStats.TYT) : '',
      examTypeStats.AYT !== null && examTypeStats.AYT !== undefined ? Number(examTypeStats.AYT) : '',
      (payload.tamList || []).join(' | '),
      (payload.eksikList || []).join(' | '),
      (payload.priorityPlan || []).join(' | '),
      payload.answerSummary || ''
    ]);

    // 2. Kazanim_Matrisi sekmesine 18 kazanımın yüzde değerlerini yaz
    var matrixRow = [
      timestamp,
      student.fullName || '',
      student.className || '',
      student.schoolNo || ''
    ];
    for (var i = 0; i < OUTCOME_CODES.length; i++) {
      var code = OUTCOME_CODES[i];
      var val = outcomesMap[code];
      matrixRow.push(val !== null && val !== undefined && val !== '' ? Number(val) : '');
    }
    matrixRow.push(Number(summary.achievedOutcomes || 0));
    matrixRow.push(Number(summary.missingOutcomes || 0));
    matrixSheet.appendRow(matrixRow);

    // 3. Soru_Bazli_Cevaplar sekmesine tüm soru cevaplarını toplu yaz
    var items = payload.items || [];
    if (items.length > 0) {
      var detailRows = items.map(function (item) {
        return [
          timestamp,
          student.fullName || '',
          student.schoolName || '',
          student.className || '',
          student.schoolNo || '',
          item.questionId || '',
          item.gradeLabel || '',
          item.examTag || '',
          item.outcomeId || '',
          item.outcomeTitle || '',
          item.studentOption || 'Boş',
          item.correctOption || '',
          item.statusLabel || ''
        ];
      });
      var startRow = detailSheet.getLastRow() + 1;
      detailSheet.getRange(startRow, 1, detailRows.length, detailRows[0].length).setValues(detailRows);
    }

    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'success',
        timestamp: timestamp,
        spreadsheetId: ss.getId()
      }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    try {
      lock.releaseLock();
    } catch (ignore) {}
  }
}

function ensureHeaders_(sheet, headers) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length)
      .setFontWeight('bold')
      .setBackground('#0f2b46')
      .setFontColor('#ffffff');
    sheet.setFrozenRows(1);
  }
}
