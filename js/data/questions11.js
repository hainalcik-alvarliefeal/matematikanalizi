export const QUESTIONS_11 = [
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
