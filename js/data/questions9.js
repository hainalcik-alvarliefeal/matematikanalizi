export const QUESTIONS_9 = [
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
