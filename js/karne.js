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

export function renderKarneHtml(report) {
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

export function printKarnePdf(report) {
  const prevTitle = document.title;
  const safeName = (report.student.fullName || "Ogrenci").replace(/[^\wÇĞİÖŞÜçğıöşü\s-]/g, "").trim().replace(/\s+/g, "_");
  const safeClass = (report.student.className || "12").replace(/[^\wÇĞİÖŞÜçğıöşü-]/g, "");
  document.title = `MEB_12_Matematik_Karne_${safeName}_${safeClass}`;
  window.print();
  setTimeout(() => {
    document.title = prevTitle;
  }, 600);
}
