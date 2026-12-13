import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { EXAM_CONFIG } from "../js/config.js";
import { OUTCOMES, OUTCOME_BY_ID } from "../js/data/curriculum.js";
import { QUESTIONS_9 } from "../js/data/questions9.js";
import { QUESTIONS_10 } from "../js/data/questions10.js";
import { QUESTIONS_11 } from "../js/data/questions11.js";
import { gradeExam } from "../js/grading.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const ALL = [...QUESTIONS_9, ...QUESTIONS_10, ...QUESTIONS_11];

let passed = 0;
function check(name, fn) {
  fn();
  passed += 1;
  console.log(`PASS: ${name}`);
}

check("18 MEB kazanımı (9, 10, 11. sınıf 6'şar kazanım)", () => {
  assert.equal(OUTCOMES.length, 18);
  assert.equal(OUTCOMES.filter((o) => o.grade === 9).length, 6);
  assert.equal(OUTCOMES.filter((o) => o.grade === 10).length, 6);
  assert.equal(OUTCOMES.filter((o) => o.grade === 11).length, 6);
});

check("Toplam 72 soru ve her kazanımda tam 4 soru", () => {
  assert.equal(ALL.length, 72);
  const ids = new Set(ALL.map((q) => q.id));
  assert.equal(ids.size, 72, "Soru ID'leri benzersiz olmalı");

  for (const o of OUTCOMES) {
    const qs = ALL.filter((q) => q.outcomeId === o.id);
    assert.equal(qs.length, 4, `${o.id} için soru sayısı 4 olmalı (bulunan: ${qs.length})`);
  }
});

check("Her soruda 5 benzersiz şık, geçerli doğru cevap indeksi ve çözüm", () => {
  for (const q of ALL) {
    assert.ok(OUTCOME_BY_ID[q.outcomeId], `Geçersiz outcomeId: ${q.outcomeId}`);
    assert.ok(q.stem && q.stem.trim().length > 10, `${q.id} soru metni eksik`);
    assert.ok(Array.isArray(q.options) && q.options.length === 5, `${q.id} 5 şıklı olmalı`);
    assert.equal(new Set(q.options).size, 5, `${q.id} şıkları benzersiz olmalı`);
    assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer <= 4, `${q.id} geçersiz answer`);
    assert.ok(q.explanation && q.explanation.trim().length > 10, `${q.id} açıklaması eksik`);
  }
});

check("gradeExam() %75 kazanım eşiği ve ÖSYM net hesabı", () => {
  const student = {
    fullName: "Test Öğrenci",
    schoolName: "Test Lisesi",
    className: "12-A",
    schoolNo: "100",
    track: "Sayısal (MF)"
  };

  // K9.1: 4/4 (%100 -> TAM)
  // K9.2: 3/4 (%75  -> TAM)
  // K9.3: 2/4 (%50  -> EKSİK)
  // K9.4: 1/4 (%25  -> EKSİK)
  // K9.5: 0/4 (%0   -> EKSİK, hepsi yanlış)
  // K9.6: 0/4 (%0   -> EKSİK, hepsi boş)
  const answers = {};
  const wrongPick = (ans) => (ans + 1) % 5;

  const byOutcome = (id) => QUESTIONS_9.filter((q) => q.outcomeId === id);
  byOutcome("K9.1").forEach((q) => { answers[q.id] = q.answer; }); // 4D
  byOutcome("K9.2").forEach((q, i) => { answers[q.id] = i < 3 ? q.answer : wrongPick(q.answer); }); // 3D 1Y
  byOutcome("K9.3").forEach((q, i) => { answers[q.id] = i < 2 ? q.answer : wrongPick(q.answer); }); // 2D 2Y
  byOutcome("K9.4").forEach((q, i) => { answers[q.id] = i < 1 ? q.answer : wrongPick(q.answer); }); // 1D 3Y
  byOutcome("K9.5").forEach((q) => { answers[q.id] = wrongPick(q.answer); }); // 0D 4Y
  // K9.6: 4B

  const report = gradeExam(student, "grade9", QUESTIONS_9, answers, 600);
  assert.equal(report.summary.total, 24);
  assert.equal(report.summary.correct, 10);
  assert.equal(report.summary.wrong, 10);
  assert.equal(report.summary.empty, 4);
  assert.equal(report.summary.net, 7.5); // 10 - 10/4 = 7.5
  assert.equal(report.summary.achievedOutcomes, 2);
  assert.equal(report.summary.missingOutcomes, 4);

  const map = Object.fromEntries(report.outcomeReports.map((o) => [o.id, o]));
  assert.equal(map["K9.1"].achieved, true);
  assert.equal(map["K9.1"].percent, 100);
  assert.equal(map["K9.2"].achieved, true);
  assert.equal(map["K9.2"].percent, 75);
  assert.equal(map["K9.3"].achieved, false);
  assert.equal(map["K9.3"].percent, 50);
  assert.equal(map["K9.4"].achieved, false);
  assert.equal(map["K9.4"].percent, 25);
  assert.equal(map["K9.5"].achieved, false);
  assert.equal(map["K9.5"].percent, 0);
  assert.equal(map["K9.6"].achieved, false);
  assert.equal(map["K9.6"].percent, 0);
  assert.equal(report.gradeStats["9"], 42); // round(10/24 * 100)
  assert.equal(report.gradeStats["10"], null);
});

check("Spreadsheet ID yapılandırması ve js/bundle.js bütünlüğü", () => {
  assert.equal(EXAM_CONFIG.spreadsheetId, "174c3bAMAJxKgy1Ud6YA7vdpGGSyEY293OAgJuXlcnik");
  const bundlePath = path.join(rootDir, "js", "bundle.js");
  assert.ok(fs.existsSync(bundlePath), "js/bundle.js mevcut olmalı");
  const bundleSrc = fs.readFileSync(bundlePath, "utf8");
  assert.ok(bundleSrc.includes(EXAM_CONFIG.spreadsheetId), "bundle.js Spreadsheet ID içermeli");
  assert.ok(bundleSrc.includes("window.__GAS_CODE__"), "bundle.js Apps Script kodunu içermeli");
});

console.log(`\nTüm doğrulamalar başarılı (${passed}/${passed} PASS).`);
