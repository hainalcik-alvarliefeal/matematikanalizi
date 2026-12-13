export const QUESTIONS_10 = [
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
