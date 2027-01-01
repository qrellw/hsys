(function () {
  'use strict';
  if (typeof STUDY_DATA === 'undefined' || !Array.isArray(STUDY_DATA.subjects)) return;

  const REMOVED_IDS = new Set(['b-insulin', 'b-acidbase']);
  const REMOVED_FLASHCARD_IDS = new Set(['fc-b-pol-6', 'fc-b-pol-7']);
  const OLD_CH4_NAME = 'Nền tảng · Protein, lipid & acid–base';
  const NEW_CH4_NAME = 'Nền tảng · Protein & Lipid';

  const hsys = STUDY_DATA.subjects.find((s) => s && s.id === 'hsys');
  if (!hsys) return;

  // 1. Remove skipped lessons (b-insulin, b-acidbase) & their flashcards, plus gelatinization/RS3 flashcards
  hsys.lessons = (hsys.lessons || []).filter((l) => l && !REMOVED_IDS.has(l.id));
  hsys.flashcards = (hsys.flashcards || []).filter(
    (f) => f && !REMOVED_IDS.has(f.lessonId) && !REMOVED_FLASHCARD_IDS.has(f.id)
  );

  // 2. Rename Chapter 4 in chapterOrder
  if (Array.isArray(hsys.chapterOrder)) {
    hsys.chapterOrder = hsys.chapterOrder.map((c) => (c === OLD_CH4_NAME ? NEW_CH4_NAME : c));
  }

  // 3. Remove gelatinization/retrogradation/RS3 content from b-polysaccharide
  const poly = hsys.lessons.find((l) => l && l.id === 'b-polysaccharide');
  if (poly) {
    poly.title = 'Polysaccharid và tinh bột: amylose và amylopectin';
    poly.summary = 'Tinh bột gồm amylose (mạch thẳng) và amylopectin (phân nhánh); hai chất này khác nhau về cấu trúc, độ tan, độ nhớt, tính khử và màu với iod, cùng liên hệ với glycogen, cellulose và chỉ số DE.';
    if (Array.isArray(poly.sections)) {
      poly.sections = poly.sections
        .filter((sec) => !(sec && sec.title === 'Hồ hóa, thoái hóa và tinh bột kháng'))
        .map((sec) => {
          if (!sec || typeof sec.html !== 'string') return sec;
          if (sec.title === 'Hạt tinh bột, amylose và amylopectin') {
            return Object.assign({}, sec, {
              html: sec.html.replace(
                ' Nhiệt độ hồ hóa thường vào khoảng 52–78 °C tùy nguồn (xấp xỉ, thay đổi theo giống và cách đo).',
                ''
              )
            });
          }
          if (sec.title === 'So sánh amylose và amylopectin, glycogen và cellulose') {
            return Object.assign({}, sec, {
              html: sec.html.replace(', dễ thành tinh bột kháng', '')
            });
          }
          if (sec.title === 'Liên hệ y sinh và chỉ số DE') {
            return Object.assign({}, sec, {
              html: sec.html
                .replace(', đã hồ hóa hoàn toàn', '')
                .replace(' hoặc để nguội (RS3)', '')
            });
          }
          if (sec.title === '⭐ Cần nhớ khi đi thi') {
            return Object.assign({}, sec, {
              html: sec.html.replace(
                /\s*<li>Hồ hóa \(cần cho enzyme\) đối lập với thoái hóa \(tạo RS3, cơm cứng\)\.<\/li>/,
                ''
              )
            });
          }
          return sec;
        });
    }
    if (Array.isArray(poly.deepQs)) {
      poly.deepQs = poly.deepQs
        .filter((d) => !(d && typeof d.q === 'string' && d.q.includes('bị đặc, đục, tách nước')))
        .map((d) => {
          if (d && typeof d.q === 'string' && d.q.includes('Vì sao thủy phân cần hồ hóa trước?')) {
            return Object.assign({}, d, {
              q: d.q.replace(' Vì sao thủy phân cần hồ hóa trước?', ''),
              a: (d.a || '').replace(/\s*<p><b>Hồ hóa trước thủy phân:<\/b>[\s\S]*?<\/p>/, '')
            });
          }
          return d;
        });
    }
    if (Array.isArray(poly.quiz)) {
      poly.quiz = poly.quiz
        .filter((q) => !(q && typeof q.q === 'string' && (q.q.includes('hồ hóa') || q.q.includes('RS3'))))
        .map((q) => {
          if (q && typeof q.q === 'string' && q.q.includes('Cơm nếp dẻo, dính')) {
            const opts = Array.isArray(q.options) ? q.options.slice() : [];
            if (opts[3] === 'Gạo tẻ không bị hồ hóa khi nấu còn gạo nếp thì có') {
              opts[3] = 'Gạo nếp hoàn toàn không có liên kết α1→4';
            }
            const why = (q.why || '').replace(
              'D sai vì cả hai đều hồ hóa khi nấu.',
              'D sai vì amylopectin trong gạo nếp vẫn chủ yếu nối bằng liên kết α1→4 (chỉ khoảng 4–5 % là nhánh α1→6).'
            );
            return Object.assign({}, q, { options: opts, why });
          }
          return q;
        });
    }
  }

  // 3b. Expand Krebs cycle details inside b-carb-metab from class notes
  const cm = hsys.lessons.find((l) => l && l.id === 'b-carb-metab');
  if (cm && Array.isArray(cm.sections)) {
    const krebsHtml = `<h4>Chu trình citric (Krebs) — Chất nền ty thể</h4>
<div class="callout"><b>Vị trí:</b> diễn ra trong <b>chất nền ty thể</b>.<br><b>Acetyl-CoA + OAA → Citrat → Isocitrat → α-Cetoglutarat → Succinyl-CoA → Succinat → Fumarat → Malat → OAA</b> (khép vòng cho acetyl-CoA mới).</div>
<div class="table-wrap"><table>
  <thead><tr><th>Bước phản ứng</th><th>Enzyme (DHG = dehydrogenase)</th><th>Sản phẩm &amp; điểm cần nhớ</th></tr></thead>
  <tbody>
    <tr><td><b>Acetyl-CoA + OAA → Citrat → Isocitrat</b></td><td>Citrat synthase → Aconitase</td><td>Mở vòng từ acetyl-CoA (2C) + OAA (4C) → citrat (6C) → isocitrat</td></tr>
    <tr><td><b>Isocitrat → α-Cetoglutarat</b></td><td><b>Isocitrat DHG</b></td><td>Thải <b>1 NADH</b> và <b>1 CO₂</b> — <b>bước điều hòa chính</b></td></tr>
    <tr><td><b>α-Cetoglutarat → Succinyl-CoA</b></td><td><b>α-KG DHG</b></td><td>Dùng <b>5 coenzyme giống PDH</b> (TPP, lipoat, CoA, FAD, NAD⁺); tạo <b>NADH</b> và <b>CO₂ thứ 2</b></td></tr>
    <tr><td><b>Succinyl-CoA → Succinat</b></td><td>Succinyl-CoA synthetase</td><td>Tạo <b>1 GTP</b></td></tr>
    <tr><td><b>Succinat → Fumarat</b></td><td><b>Succinat DHG</b></td><td>Tạo <b>1 FADH₂</b> (gắn màng trong ty thể / phức hợp II)</td></tr>
    <tr><td><b>Fumarat → Malat</b></td><td>Fumarase</td><td>Hydrat hóa tạo malat</td></tr>
    <tr><td><b>Malat → OAA</b></td><td><b>Malat DHG</b></td><td>Tạo <b>NADH thứ 3</b>, <b>khép vòng</b> tái tạo OAA cho acetyl-CoA mới</td></tr>
  </tbody>
</table></div>
<ul>
  <li>Mỗi <b>1 acetyl-CoA</b> cho <span class="kw">3 NADH, 1 FADH<sub>2</sub>, 1 GTP, 2 CO<sub>2</sub></span> (tương đương <b>10 ATP/vòng</b>).</li>
  <li><b>Quy đổi năng lượng:</b> <b>1 NADH = 2,5 ATP</b> · <b>1 FADH<sub>2</sub> = 1,5 ATP</b> · <b>1 GTP = 1 ATP</b>.</li>
  <li>Oxy hóa hoàn toàn <b>1 phân tử glucose</b> thu khoảng <b>30–32 ATP</b> (so với 2 ATP ở đường phân).</li>
</ul>

<div class="must"><b>⭐ Phải nhớ</b><ul>
<li>Yếm khí: pyruvat → lactat (LDH) tái tạo NAD<sup>+</sup>; hiếu khí: pyruvat → acetyl-CoA (PDH, 5 coenzyme: TPP, lipoat, CoA, FAD, NAD<sup>+</sup>, không thuận nghịch).</li>
<li>Chu trình Krebs diễn ra ở <b>chất nền ty thể</b>; bước điều hòa chính: <b>isocitrat DHG</b>; <b>α-KG DHG</b> dùng cùng 5 coenzyme với PDH.</li>
<li>1 acetyl-CoA → <b>3 NADH + 1 FADH<sub>2</sub> + 1 GTP + 2 CO<sub>2</sub></b> (<b>1 NADH = 2,5 ATP</b>, <b>1 FADH<sub>2</sub> = 1,5 ATP</b>, <b>1 GTP = 1 ATP</b> → 10 ATP/vòng; 1 glucose ≈ <b>30–32 ATP</b>).</li>
</ul></div>`;

    cm.sections = cm.sections.map((sec) => {
      if (sec && sec.title === 'Đường phân, pyruvat và chu trình citric' && typeof sec.html === 'string') {
        return Object.assign({}, sec, {
          html: sec.html.replace(/<h4>Chu trình citric \(Krebs\) — tóm tắt<\/h4>[\s\S]*$/, krebsHtml)
        });
      }
      return sec;
    });

    if (Array.isArray(cm.deepQs) && !cm.deepQs.some((d) => d && typeof d.q === 'string' && d.q.includes('4 bước xúc tác bởi dehydrogenase'))) {
      cm.deepQs.push({
        q: 'Tóm tắt 4 bước xúc tác bởi dehydrogenase (DHG) trong chu trình Krebs và tính năng lượng ATP thu được từ 1 acetyl-CoA.',
        a: `<p><b>4 bước dehydrogenase (DHG):</b></p>
<ul>
  <li><b>Isocitrat DHG</b> (isocitrat → α-cetoglutarat): tạo <b>NADH thứ 1</b> + <b>CO₂ thứ 1</b> (bước điều hòa chính).</li>
  <li><b>α-KG DHG</b> (α-cetoglutarat → succinyl-CoA): dùng <b>5 coenzyme giống PDH</b>, tạo <b>NADH thứ 2</b> + <b>CO₂ thứ 2</b>.</li>
  <li><b>Succinat DHG</b> (succinat → fumarat): tạo <b>1 FADH₂</b>.</li>
  <li><b>Malat DHG</b> (malat → OAA): tạo <b>NADH thứ 3</b>, khép vòng tái tạo OAA cho acetyl-CoA mới.</li>
</ul>
<p>Ngoài ra bước <b>succinyl-CoA → succinat</b> tạo <b>1 GTP</b>.</p>
<p><b>Tính năng lượng (1 acetyl-CoA):</b> 3 NADH × 2,5 + 1 FADH₂ × 1,5 + 1 GTP × 1 = 7,5 + 1,5 + 1 = <b>10 ATP/vòng</b>. Oxy hóa hoàn toàn 1 glucose thu khoảng <b>30–32 ATP</b>.</p>`
      });
    }

    if (Array.isArray(cm.quiz) && !cm.quiz.some((q) => q && typeof q.q === 'string' && q.q.includes('chu trình Krebs'))) {
      cm.quiz.push(
        {
          q: 'Trong chu trình Krebs (diễn ra ở chất nền ty thể), enzyme nào xúc tác bước điều hòa chính, thải NADH và CO₂ đầu tiên?',
          options: ['Citrat synthase', 'Isocitrat dehydrogenase', 'Succinat dehydrogenase', 'Malat dehydrogenase'],
          answer: 1,
          why: 'Isocitrat DHG chuyển isocitrat thành α-cetoglutarat, giải phóng 1 NADH và 1 CO₂ đầu tiên — đây là bước điều hòa chính của chu trình Krebs.'
        },
        {
          q: 'Trong chu trình Krebs, enzyme nào tạo FADH₂ và 1 phân tử acetyl-CoA đi qua 1 vòng thu được bao nhiêu ATP (quy đổi 1 NADH = 2,5 ATP; 1 FADH₂ = 1,5 ATP; 1 GTP = 1 ATP)?',
          options: ['Malat dehydrogenase; 8 ATP', 'α-KG dehydrogenase; 12 ATP', 'Succinat dehydrogenase; 10 ATP', 'Isocitrat dehydrogenase; 15 ATP'],
          answer: 2,
          why: 'Succinat DHG chuyển succinat → fumarat và tạo 1 FADH₂. Một acetyl-CoA cho 3 NADH (7,5 ATP) + 1 FADH₂ (1,5 ATP) + 1 GTP (1 ATP) = 10 ATP/vòng.'
        }
      );
    }

    const KREBS_FLASHCARDS = [
      {
        id: 'fc-cm-11',
        lessonId: 'b-carb-metab',
        front: 'Chu trình Krebs diễn ra ở đâu? Kể thứ tự các chất trung gian từ Acetyl-CoA đến OAA.',
        back: 'Diễn ra trong <b>chất nền ty thể</b>.<br><b>Acetyl-CoA + OAA → Citrat → Isocitrat → α-Cetoglutarat → Succinyl-CoA → Succinat → Fumarat → Malat → OAA</b>.'
      },
      {
        id: 'fc-cm-12',
        lessonId: 'b-carb-metab',
        front: '4 enzyme dehydrogenase (DHG) và bước tạo GTP trong chu trình Krebs tạo gì?',
        back: '• <b>Isocitrat DHG:</b> NADH #1 + CO₂ #1 (bước điều hòa chính).<br>• <b>α-KG DHG</b> (5 coenzyme giống PDH): NADH #2 + CO₂ #2.<br>• <b>Succinyl-CoA → Succinat:</b> 1 GTP.<br>• <b>Succinat DHG:</b> 1 FADH₂.<br>• <b>Malat DHG:</b> NADH #3 (khép vòng OAA).'
      },
      {
        id: 'fc-cm-13',
        lessonId: 'b-carb-metab',
        front: '1 acetyl-CoA qua chu trình Krebs cho gì? Quy đổi ATP và tổng ATP của 1 glucose?',
        back: '1 acetyl-CoA → <b>3 NADH + 1 FADH₂ + 1 GTP + 2 CO₂</b> (<b>10 ATP/vòng</b>).<br>Quy đổi: <b>1 NADH = 2,5 ATP</b> · <b>1 FADH₂ = 1,5 ATP</b> · <b>1 GTP = 1 ATP</b>.<br>1 glucose oxy hóa hoàn toàn ≈ <b>30–32 ATP</b>.'
      }
    ];
    const existingFcIds = new Set((hsys.flashcards || []).map((f) => f && f.id));
    KREBS_FLASHCARDS.forEach((fc) => {
      if (!existingFcIds.has(fc.id)) hsys.flashcards.push(fc);
    });
  }

  // 4. Clean removed IDs from exam question lessonIds
  (hsys.exams || []).forEach((e) => {
    (e.questions || []).forEach((q) => {
      if (Array.isArray(q.lessonIds)) {
        q.lessonIds = q.lessonIds.filter((id) => !REMOVED_IDS.has(id));
      }
    });
  });

  // 5. Replace b-protein and b-lipid according to class notebook (8 pages)
  const NEW_PROTEIN_LESSON = {
    id: 'b-protein',
    chapter: NEW_CH4_NAME,
    short: 'Protein & phân tách',
    title: 'Amino acid, Protein huyết thanh, Biến tính & Các phương pháp phân tách',
    summary: 'Toàn bộ kiến thức Chương 3 theo vở ghi: cấu trúc 4 bậc protein, phản ứng màu Biuret/Folin–Ciocalteu, Albumin huyết thanh, điện di SPEP & SDS-PAGE, siêu lọc MWCO 10 kDa, lọc gel, sắc ký trao đổi ion, biến tính (8 tác nhân) và kết tủa muối/gel protein.',
    sections: [
      {
        kind: 'core',
        title: 'Khái niệm Protein & Cấu trúc 4 bậc',
        html: `<p><b>Hiểu nhanh:</b> <span class="kw">protein</span> là những chuỗi dài ghép từ các <b>L-amino acid</b> nối với nhau bằng <b>liên kết peptide</b>, sau đó cuộn gập thành hình 3D đặc thù để thực hiện chức năng sinh học.</p>
<div class="table-wrap"><table>
  <thead><tr><th>Bậc cấu trúc</th><th>Bản chất</th><th>Liên kết làm bền chính</th><th>Điểm cần nhớ đi thi</th></tr></thead>
  <tbody>
    <tr><td><b>Bậc 1</b></td><td>Trình tự sắp xếp các amino acid trong mạch polypeptide</td><td>Liên kết <b>đồng hóa trị (peptide)</b></td><td>Với <b>N</b> amino acid có <b>N!</b> trình tự, nhưng chỉ <b>1 đồng phân duy nhất</b> có hoạt tính sinh học. Thay đổi dù chỉ <b>1 amino acid</b> có thể gây hậu quả nghiêm trọng.</td></tr>
    <tr><td><b>Bậc 2</b></td><td>Cuộn gập cục bộ (xoắn α, phiến gấp β)</td><td>Liên kết <b>hydro</b> dọc khung peptide</td><td>Tạo bộ khung ổn định ban đầu trước khi gấp thành khối 3D.</td></tr>
    <tr><td><b>Bậc 3</b></td><td>Cấu trúc không gian 3D của <b>1 mạch polypeptide</b></td><td><b>4 liên kết:</b> (a) <b>ion (cầu muối)</b>, (b) <b>hydro</b>, (c) <b>cầu disulfide (–S–S–)</b>, (d) <b>kỵ nước (quan trọng nhất)</b></td><td>Là cách sắp xếp duy nhất mang <b>hoạt tính sinh học</b> của mạch đơn.</td></tr>
    <tr><td><b>Bậc 4</b></td><td>Cấu trúc toàn phân tử do sự liên hợp các tiểu đơn vị bậc 3 (vd <b>dimer</b>)</td><td>Liên kết <b>hydro</b>, liên kết <b>ion</b>, tương tác <b>kỵ nước</b></td><td>Xuất hiện ở protein có nhiều hơn 1 chuỗi polypeptide.</td></tr>
  </tbody>
</table></div>
<div class="must"><b>⭐ Phải nhớ</b><ul>
  <li>Protein tạo chủ yếu từ các <b>L-amino acid</b> qua liên kết peptide.</li>
  <li>Bậc 3 có 4 liên kết làm bền: ion, hydro, cầu disulfide và <b>kỵ nước (quan trọng nhất)</b>.</li>
  <li>Đổi chỉ 1 amino acid ở bậc 1 cũng có thể làm hỏng hoàn toàn hoạt tính sinh học.</li>
</ul></div>`
      },
      {
        kind: 'table',
        title: 'Phản ứng màu định lượng & Protein huyết thanh',
        html: `<p><b>Hiểu nhanh:</b> muốn đo xem trong mẫu có bao nhiêu protein, người ta cho protein tạo <b>phức có màu</b> rồi đo độ hấp thụ ánh sáng bằng định luật Beer–Lambert.</p>
<div class="table-wrap"><table>
  <thead><tr><th>Phản ứng</th><th>Cơ chế tạo màu</th><th>Bước sóng / Điều kiện</th></tr></thead>
  <tbody>
    <tr><td><b>Biuret</b></td><td>Thuốc thử ban đầu chứa <b>Cu²⁺ tự do (màu xanh lam)</b>. Khi gặp liên kết peptide sẽ tạo <b>phức đồng – peptide màu tím</b> nhờ liên kết phối trí giữa Cu²⁺ với nguyên tử <b>nitơ đã mất proton</b>.</td><td>Cực đại hấp thụ ở <b>540 nm</b>.<br>Công thức: <b>A<sub>540</sub> = ε · l · c</b></td></tr>
    <tr><td><b>Folin–Ciocalteu (Lowry)</b></td><td><b>Giai đoạn 1:</b> phản ứng Biuret (ủ <b>10 phút ở nhiệt độ phòng R–T</b>).<br><b>Giai đoạn 2:</b> phức <b>Cu⁺ / acid amin thơm</b> phản ứng với thuốc thử <b>Folin–Ciocalteu</b> tạo màu đậm hơn.</td><td>Nhạy hơn phản ứng Biuret đơn thuần.</td></tr>
  </tbody>
</table></div>
<h4>Giá trị bình thường &amp; Ý nghĩa lâm sàng Protein toàn phần huyết thanh</h4>
<div class="table-wrap"><table>
  <thead><tr><th>Mức Protein toàn phần</th><th>Ý nghĩa lâm sàng thường gặp</th></tr></thead>
  <tbody>
    <tr><td><b>60 – 80 g/L</b> (tương đương <b>6,0 – 8,0 g/dL</b>)</td><td>Khoảng tham chiếu ở người khỏe mạnh.</td></tr>
    <tr><td><b>&lt; 60 g/L</b> (giảm)</td><td>Suy dinh dưỡng, bệnh gan (giảm tổng hợp), bệnh thận (mất qua nước tiểu), xuất huyết, bỏng/mất protein.</td></tr>
    <tr><td><b>&gt; 80 g/L</b> (tăng)</td><td>Mất nước (cô đặc máu), bệnh lý tăng globulin.</td></tr>
  </tbody>
</table></div>
<div class="callout"><b>Albumin huyết thanh:</b> chiếm tỷ lệ cao nhất (<b>55% – 60%</b> tổng protein huyết thanh), là <b>tín hiệu nền chính</b>. Để định lượng riêng Albumin, người ta lợi dụng khả năng <b>liên kết chọn lọc với thuốc nhuộm bromcresol trong môi trường acid yếu</b>.</div>`
      },
      {
        kind: 'procedure',
        title: 'Điện di (SPEP, SDS-PAGE) & Các kỹ thuật phân tách protein',
        html: `<p><b>Hiểu nhanh:</b> muốn tách một protein/enzyme ra khỏi hỗn hợp, ta dựa vào <b>điện tích</b> (điện di, sắc ký trao đổi ion) hoặc <b>kích thước / khối lượng</b> (SDS-PAGE, siêu lọc MWCO, lọc gel).</p>
<h4>1. Nguyên lý điện di &amp; Tính điện ly lưỡng tính (SPEP)</h4>
<p>Phân tách enzyme/protein dựa trên sự khác biệt về khả năng dịch chuyển trong điện trường:</p>
<div class="callout"><b>Độ dịch chuyển ∝ ([Cường độ điện trường] × [Tổng điện tích phân tử]) / (Ma sát giữa phân tử và môi trường)</b></div>
<ul>
  <li>Trong dung dịch, tùy pH mà protein/amino acid tồn tại ở dạng đa cation (+), đa anion (−), hoặc không mang điện tại <b>pH đẳng điện (pI)</b> (tổng điện tích = 0).</li>
  <li><b>pH &lt; pI:</b> môi trường dư H⁺ → dạng <code>H₃N⁺–CH(R)–COOH</code> → tích điện <b>dương (+)</b>.</li>
  <li><b>pH &gt; pI:</b> môi trường thiếu H⁺ → dạng <code>H₂N–CH(R)–COO⁻</code> → tích điện <b>âm (−)</b>.</li>
  <li><b>Ví dụ Albumin:</b> có <b>pI = 4,9</b>. Ở pH sinh lý/đệm (vd <b>pH = 6,8</b>), vì pH &gt; pI nên Albumin tích điện <b>âm (−)</b> và di chuyển về cực dương. Albumin chiếm <b>55%–60%</b> (nếu <b>băng Albumin mờ</b> cần nghĩ đến giảm Albumin huyết thanh).</li>
</ul>
<h4>2. SDS-PAGE</h4>
<ul>
  <li>Phân tách protein theo <b>khối lượng phân tử</b> (gần như không phụ thuộc điện tích tự nhiên).</li>
  <li><b>Không phản ánh hoạt tính</b> sinh học của enzyme/protein (vì SDS đã làm biến tính).</li>
  <li>Trả lời nhanh 2 câu hỏi: mẫu <b>có hay không</b> có băng protein đó, và <b>nhiều hay ít</b>. (Khi cần thu hồi mẫu tinh sạch lượng lớn sẽ dùng điện di điều chế.)</li>
</ul>
<h4>3. Siêu lọc (MWCO), Sắc ký lọc gel &amp; Sắc ký trao đổi ion</h4>
<div class="table-wrap"><table>
  <thead><tr><th>Kỹ thuật</th><th>Nguyên lý chính</th><th>Chi tiết &amp; ví dụ trong vở</th></tr></thead>
  <tbody>
    <tr><td><b>Siêu lọc / Lọc dòng ngang</b></td><td>Giữ phân tử lớn hơn ngưỡng cắt màng</td><td><b>MWCO 10 kDa</b>: giữ lại <b>&gt; 90%</b> phân tử có khối lượng lớn hơn 10 kDa.</td></tr>
    <tr><td><b>Sắc ký lọc gel (Gel filtration)</b></td><td>Tách theo kích thước phân tử đi qua hạt gel</td><td>Hạt gel thường làm từ <b>homopolysaccharide</b> liên kết ngang.</td></tr>
    <tr><td><b>Sắc ký trao đổi ion</b></td><td>Thu peptide, kháng thể, enzyme dựa vào <b>tích điện protein</b> bằng cách chọn pH so với pI</td><td><b>Quy tắc chuẩn:</b> <code>pH &lt; pI → (+)</code>; <code>pH &gt; pI → (−)</code>.<br><b>Ví dụ tách 2 protein</b> có pI = 8,6 và pI = 7,0: chọn <b>7,0 &lt; pH &lt; 8,6</b> → protein pI 8,6 mang điện <b>(+)</b>, protein pI 7,0 mang điện <b>(−)</b> nên tách nhau rõ ràng trên cột!</td></tr>
  </tbody>
</table></div>
<div class="warn"><b>Bẫy hay nhầm dấu pH – pI:</b> Với α-amylase có pI = 6,5–7,0, nếu muốn nó mang điện <b>dương (+)</b> phải chỉnh <b>pH &lt; 6,5</b> (không phải pH &gt; 7!). Ngược lại chỉnh <b>pH &gt; 7,0</b> thì enzyme mang điện <b>âm (−)</b>.</div>`
      },
      {
        kind: 'core',
        title: 'Biến tính Protein & 8 tác nhân gây biến tính',
        html: `<p><b>Hiểu nhanh:</b> <span class="kw">biến tính</span> là khi protein bị “duỗi hình 3D” do <b>các liên kết yếu (hydro, ion, kỵ nước) hoặc cầu –S–S– bị phá vỡ</b> dưới tác dụng hóa–lý — làm thay đổi cấu trúc không gian và thường mất hoạt tính.</p>
<div class="warn"><b>Phân biệt sống còn:</b> Khi <b>liên kết peptide bị đứt gãy</b> thì đó là <b>phân giải (thủy phân)</b>, <u>không phải</u> biến tính!</div>
<div class="table-wrap"><table>
  <thead><tr><th>#</th><th>Tác nhân</th><th>Cơ chế / Ứng dụng cần nhớ</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><b>Nhiệt độ</b></td><td>Nhiệt cao (<b>&gt; 50 °C</b>) phá vỡ <b>liên kết hydro</b>; nhiệt thấp (<b>≈ 0 °C</b>) cũng có thể gây biến tính lạnh.</td></tr>
    <tr><td>2</td><td><b>Cơ học</b></td><td>Nhào trộn, kéo cán mạnh làm xáo trộn cấu trúc không gian.</td></tr>
    <tr><td>3</td><td><b>Tia bức xạ</b></td><td><b>Tia UV</b> xuyên yếu → dùng <b>vô trùng trên toàn bộ bề mặt</b>.<br><b>Tia gamma</b> xuyên mạnh → làm <b>biến tính cả protein và DNA</b>.</td></tr>
    <tr><td>4</td><td><b>pH</b></td><td>Làm thay đổi trạng thái ion hóa, phá cầu muối / liên kết hydro.</td></tr>
    <tr><td>5</td><td><b>Dung môi hữu cơ (cồn)</b></td><td>Xâm nhập vào bên trong protein → <b>phá vỡ liên kết kỵ nước bậc 3</b> → mất hoạt tính.</td></tr>
    <tr><td>6</td><td><b>Ion kim loại nặng (Ag, Cu, Hg…)</b></td><td>Phá <b>cầu disulfide (–S–S–)</b> và <b>cầu muối</b>. Cấp cứu ngộ độc có thể dùng <b>sữa hoặc lòng trắng trứng</b> để giải độc (protein tạo phức giữ kim loại nặng).</td></tr>
    <tr><td>7</td><td><b>Alkaloid (acid picric, acid tanic)</b></td><td>Phá vỡ <b>cầu muối</b> gây kết tủa protein.</td></tr>
    <tr><td>8</td><td><b>Tác nhân khác (Ure, guanidin, cystein)</b></td><td>Phá vỡ liên kết hydro (ure, guanidin) và <b>phá hủy cầu disulfide</b> (cystein).</td></tr>
  </tbody>
</table></div>`
      },
      {
        kind: 'core',
        title: 'Độ hòa tan, Kết tủa muối (AS) & Gel Protein',
        html: `<p><b>Hiểu nhanh:</b> protein hòa tan được trong nước nhờ có “áo nước” bao quanh và các điện tích cùng dấu đẩy nhau. Phá 1 trong 2 yếu tố đó thì protein sẽ kết tủa.</p>
<ul>
  <li><b>2 yếu tố quyết định độ hòa tan của protein:</b> (1) <b>mức độ hydrat hóa</b> (lớp vỏ nước), (2) <b>mức độ tích điện</b> của protein.</li>
  <li><b>Kết tủa thuận nghịch:</b>
    <ul>
      <li>Bằng <b>muối trung tính — Amonium sulfat (AS)</b>: độ tan ổn định tốt trong khoảng <b>0 – 30 °C</b>; thường chọn nồng độ kết tủa (vd tỷ lệ <b>1 : 1</b>). <b>Lưu ý thực tế:</b> không đổ muối hạt trực tiếp mà dùng <b>dung dịch muối bão hòa</b> để tránh kết tủa cục bộ.</li>
      <li>Bằng <b>dung môi hữu cơ</b>: dung môi bám vào vùng kỵ nước trên bề mặt phân tử protein làm giảm lớp vỏ nước → kết tủa.</li>
    </ul>
  </li>
  <li><b>Kết tủa bất thuận nghịch &amp; Gel protein:</b> khi protein bị biến tính, các mạch có thể liên kết tạo <b>cấu trúc không gian 3 chiều có trật tự gọi là gel protein</b>; các nút ở ô mạng giữ nhau bằng <b>liên kết kỵ nước và cầu muối</b>.</li>
</ul>`
      },
      {
        kind: 'keypoints',
        title: '⭐ Cần nhớ khi đi thi',
        html: `<div class="must"><b>⭐ Phải nhớ</b><ul>
  <li>4 liên kết bền bậc 3: ion, hydro, cầu disulfide (–S–S–), <b>kỵ nước (quan trọng nhất)</b>.</li>
  <li>Biuret: Cu²⁺ xanh lam → phức tím (N mất proton), đo ở <b>540 nm</b> (A₅₄₀ = ε·l·c). Folin–Ciocalteu: GĐ1 Biuret 10 phút R–T → GĐ2 Cu⁺/aa thơm + thuốc thử Folin.</li>
  <li>Protein toàn phần bình thường: <b>60–80 g/L (6,0–8,0 g/dL)</b>; Albumin <b>55%–60%</b>, nhuộm <b>bromcresol</b> trong acid yếu.</li>
  <li><b>pH &lt; pI → dương (+); pH &gt; pI → âm (−)</b>. Tách pI 8,6 &amp; 7,0 → chọn <b>7,0 &lt; pH &lt; 8,6</b>.</li>
  <li>SDS-PAGE tách theo khối lượng, <b>không phản ánh hoạt tính</b>. Siêu lọc <b>MWCO 10 kDa</b> giữ &gt; 90%.</li>
  <li>Biến tính = đứt liên kết yếu/–S–S–; đứt <b>liên kết peptide = phân giải</b> (không phải biến tính).</li>
  <li>AS (Amonium sulfat) kết tủa thuận nghịch ở 0–30 °C, dùng <b>dung dịch bão hòa</b> thay vì muối hạt.</li>
</ul></div>`
      }
    ],
    deepQs: [
      {
        q: 'Phân biệt biến tính protein và phân giải protein.',
        a: '<p><b>Biến tính</b> chỉ làm thay đổi cấu trúc không gian do phá vỡ các liên kết yếu (hydro, ion, kỵ nước) hoặc cầu disulfide (–S–S–), liên kết peptide còn nguyên. <b>Phân giải (thủy phân)</b> là cắt đứt trực tiếp liên kết peptide thành đoạn ngắn/amino acid.</p>'
      },
      {
        q: 'Tại sao thực tế kết tủa protein bằng Amonium sulfat (AS) người ta dùng dung dịch muối bão hòa thay vì rắc muối hạt?',
        a: '<p>Dung dịch AS bão hòa phân tán đều nhanh chóng, tránh tạo vùng nồng độ muối cao cục bộ làm biến tính hoặc kết tủa lẫn protein không mong muốn; AS tan tốt và ổn định trong khoảng 0–30 °C.</p>'
      },
      {
        q: 'Muốn tách 2 protein có pI = 8,6 và pI = 7,0 bằng sắc ký trao đổi ion thì nên chọn pH đệm trong khoảng nào? Vì sao?',
        a: '<p>Chọn <b>7,0 &lt; pH &lt; 8,6</b>. Trong khoảng này, protein pI = 8,6 có pH &lt; pI nên tích điện <b>dương (+)</b>, còn protein pI = 7,0 có pH &gt; pI nên tích điện <b>âm (−)</b>, giúp tách nhau dễ dàng trên cột trao đổi ion.</p>'
      },
      {
        q: 'So sánh phản ứng Biuret và Folin–Ciocalteu (Lowry).',
        a: '<p><b>Biuret:</b> Cu²⁺ (xanh lam) tạo phức phối trí màu tím với nitơ peptide đã mất proton, đo ở <b>540 nm</b>. <b>Folin–Ciocalteu:</b> gồm GĐ1 phản ứng Biuret (10 phút, R–T) và GĐ2 phức Cu⁺/acid amin thơm phản ứng với thuốc thử Folin cho độ nhạy cao hơn.</p>'
      },
      {
        q: 'Vì sao khi bị ngộ độc ion kim loại nặng (Ag, Cu, Hg…) người ta dùng sữa hoặc lòng trắng trứng để giải độc?',
        a: '<p>Ion kim loại nặng phá vỡ cầu disulfide và cầu muối làm biến tính protein. Protein dồi dào trong sữa và lòng trắng trứng sẽ kết hợp/bị kết tủa trước với ion kim loại nặng trong dạ dày, giúp giảm hấp thu độc chất vào máu.</p>'
      }
    ],
    quiz: [
      {
        q: 'Liên kết nào được nhấn mạnh là quan trọng nhất trong 4 liên kết làm bền cấu trúc bậc 3 của protein?',
        options: ['Liên kết peptide', 'Tương tác kỵ nước', 'Liên kết glycosid', 'Liên kết ester'],
        answer: 1,
        why: 'Cấu trúc bậc 3 (1 mạch polypeptide) được làm bền bởi 4 liên kết: ion, hydro, cầu disulfide và kỵ nước (quan trọng nhất).'
      },
      {
        q: 'Phản ứng Biuret tạo phức màu tím nhờ Cu²⁺ liên kết phối trí với thành phần nào và đo ở bước sóng nào?',
        options: ['Nhóm –OH của Ser ở 340 nm', 'Nitơ peptide đã mất proton ở 540 nm', 'Vòng indol của Trp ở 280 nm', 'Nhóm –SH của Cys ở 405 nm'],
        answer: 1,
        why: 'Thuốc thử Biuret (Cu²⁺ tự do, xanh lam) tạo phức tím với nitơ đã mất proton của liên kết peptide, hấp thụ cực đại ở 540 nm.'
      },
      {
        q: 'Khoảng tham chiếu bình thường của protein toàn phần trong huyết thanh người khỏe mạnh là:',
        options: ['20 – 40 g/L', '40 – 55 g/L', '60 – 80 g/L', '90 – 110 g/L'],
        answer: 2,
        why: 'Protein toàn phần bình thường khoảng 60–80 g/L (6,0–8,0 g/dL). Dưới 60 g/L gặp trong suy dinh dưỡng, bệnh gan/thận, xuất huyết; trên 80 g/L gặp trong mất nước, tăng globulin.'
      },
      {
        q: 'Trong phương pháp định lượng Albumin, Albumin liên kết chọn lọc với thuốc nhuộm nào trong môi trường acid yếu?',
        options: ['Bromcresol', 'Folin–Ciocalteu', 'Iod–KI', 'Coomassie trong SDS'],
        answer: 0,
        why: 'Albumin chiếm 55%–60% protein huyết thanh và có khả năng liên kết chọn lọc với thuốc nhuộm bromcresol trong môi trường acid yếu.'
      },
      {
        q: 'Albumin có pI = 4,9. Trong dung dịch đệm có pH = 6,8, Albumin mang điện tích gì?',
        options: ['Không mang điện tích', 'Tích điện dương (+)', 'Tích điện âm (−)', 'Luôn luân phiên giữa (+) và (−)'],
        answer: 2,
        why: 'Vì pH (6,8) > pI (4,9) nên protein bị mất proton và tồn tại ở dạng anion tích điện âm (−).'
      },
      {
        q: 'Phát biểu nào ĐÚNG về điện di SDS-PAGE?',
        options: ['Đo trực tiếp hoạt tính xúc tác của enzyme', 'Phân tách protein theo khối lượng phân tử và không phản ánh hoạt tính', 'Chỉ dùng để tách muối vô cơ nhỏ', 'Định lượng trực tiếp nồng độ đường huyết'],
        answer: 1,
        why: 'SDS-PAGE phân tách theo khối lượng phân tử, cho biết có/không và nhiều/ít nhưng không phản ánh hoạt tính sinh học.'
      },
      {
        q: 'Hiện tượng nào sau đây là phân giải (thủy phân) chứ KHÔNG phải biến tính protein?',
        options: ['Phá vỡ liên kết hydro do nhiệt > 50 °C', 'Phá vỡ liên kết kỵ nước do cồn', 'Cắt đứt liên kết peptide trong mạch', 'Phá hủy cầu disulfide do cystein'],
        answer: 2,
        why: 'Biến tính chỉ phá liên kết yếu và cầu –S–S–; khi liên kết peptide bị đứt gãy thì đó là phân giải protein.'
      },
      {
        q: 'Muốn tách 2 protein có pI = 8,6 và pI = 7,0 bằng sắc ký trao đổi ion, khoảng pH đệm phù hợp là:',
        options: ['pH < 6,0', '7,0 < pH < 8,6', 'pH > 9,5', 'pH = 7,0 đúng'],
        answer: 1,
        why: 'Với 7,0 < pH < 8,6, protein pI = 8,6 có pH < pI (dương +) còn protein pI = 7,0 có pH > pI (âm −) nên tách nhau được.'
      }
    ]
  };

  const NEW_LIPID_LESSON = {
    id: 'b-lipid',
    chapter: NEW_CH4_NAME,
    short: 'Lipid, Lipoprotein & Hệ mang',
    title: 'Lipid, Phospholipid, Lipoprotein & Hệ mang Lipid (Liposome, LNP, Tocosome)',
    summary: 'Toàn bộ kiến thức Chương 4 theo vở ghi: định nghĩa/phân loại lipid, acid béo C4–C38, tính lưỡng thân của phospholipid, lipoprotein (4 loại chính, gan & thụ thể LDL/ApoE), hệ mang lipid (Liposome, LNP, Tocosome), 4 bước tương tác tế bào và ứng dụng y sinh.',
    sections: [
      {
        kind: 'core',
        title: 'Định nghĩa, Phân loại Lipid, Acid béo & Tính lưỡng thân',
        html: `<p><b>Hiểu nhanh:</b> <span class="kw">lipid</span> là nhóm hợp chất hữu cơ có trong tế bào sống, <b>không hòa tan trong nước</b> nhưng <b>tan được trong dung môi hữu cơ</b>. Nhờ <b>tính lưỡng thân</b>, lipid có thể <b>tự tổ chức</b> thành màng tế bào và các túi mang thuốc.</p>
<div class="table-wrap"><table>
  <thead><tr><th>Nhóm lipid</th><th>Đặc điểm cấu tạo</th><th>Ví dụ tiêu biểu</th></tr></thead>
  <tbody>
    <tr><td><b>Lipid đơn giản</b></td><td>Ester của <b>acid béo với alcol</b></td><td><b>Triglycerid</b>, <b>sáp</b></td></tr>
    <tr><td><b>Lipid phức tạp</b></td><td>Có thêm <b>đầu cực ưa nước</b></td><td><b>Phospholipid</b>, <b>sphingophospholipid</b></td></tr>
    <tr><td><b>Dẫn xuất lipid</b></td><td>Sản phẩm thủy phân / dẫn xuất liên quan</td><td>Cholesterol, acid béo…</td></tr>
  </tbody>
</table></div>
<ul>
  <li><b>Acid béo:</b> chứa các acid monocarboxylic mạch <b>C₄ – C₃₈</b>, thường có <b>số carbon chẵn</b>.</li>
  <li><b>Phospholipid &amp; Tính lưỡng thân (tính chất nền tảng quan trọng nhất):</b> mỗi phân tử có 2 đầu:
    <ul>
      <li><b>1 đầu phân cực (ưa nước)</b> — quay ra phía nước.</li>
      <li><b>1 đầu không phân cực (kỵ nước)</b> — quay vào trong tránh nước.</li>
    </ul>
  </li>
  <li><b>Ý nghĩa của tính lưỡng thân:</b> giúp lipid <b>tự tổ chức</b> thành <b>lớp kép lipid</b> (màng tế bào — tạo <b>hàng rào chọn lọc</b>) hoặc túi màng kín chứa nước bên trong (<b>liposome</b>).</li>
</ul>`
      },
      {
        kind: 'table',
        title: 'Lipoprotein huyết tương & Chu trình chuyển hóa',
        html: `<p><b>Hiểu nhanh:</b> máu chứa chủ yếu là nước nên lipid không thể bơi tự do → cơ thể bọc lipid trong các “xe chở hình cầu” gọi là <span class="kw">lipoprotein</span>.</p>
<ul>
  <li><b>Cấu tạo lipoprotein:</b> dạng <b>hình cầu</b>, có <b>1 lớp vỏ đơn ưa nước bên ngoài</b>, bên trong lõi chứa các phân tử <b>triglycerid (dầu)</b>; lớp protein bám phía ngoài vỏ gọi là <b>Apolipoprotein</b>.</li>
  <li><b>Chức năng:</b> vận chuyển lipid trong huyết tương (khác với <b>phospholipid</b> ở màng tế bào làm hàng rào chọn lọc).</li>
</ul>
<div class="table-wrap"><table>
  <thead><tr><th>4 loại Lipoprotein chính</th><th>Tỷ trọng</th><th>Vai trò ghi nhớ</th></tr></thead>
  <tbody>
    <tr><td><b>Chylomicron</b></td><td>Thấp nhất</td><td>Vận chuyển lipid từ ruột non sau ăn.</td></tr>
    <tr><td><b>VLDL</b></td><td><b>Rất thấp</b> (Very Low-Density)</td><td>Vận chuyển triglycerid nội sinh từ gan ra máu.</td></tr>
    <tr><td><b>LDL</b></td><td><b>Thấp</b> (Low-Density)</td><td>Gắn với <b>thụ thể LDL</b>.</td></tr>
    <tr><td><b>HDL</b></td><td><b>Cao</b> (High-Density)</td><td>Tỷ trọng cao nhất trong 4 loại chính.</td></tr>
  </tbody>
</table></div>
<div class="callout"><b>Chu trình chuyển hóa:</b> <b>Gan là trung tâm</b> điều phối lipoprotein. Hai thụ thể quan trọng nhất cần nhớ là <b>thụ thể LDL</b> và <b>thụ thể ApoE</b>.</div>`
      },
      {
        kind: 'core',
        title: 'Hệ mang Lipid: Liposome, LNP & Tocosome',
        html: `<p><b>Hiểu nhanh:</b> dựa vào <b>tính lưỡng thân tự tổ chức</b> của lipid, người ta thiết kế 3 loại “túi vận chuyển nano” để gói thuốc, peptide, protein và vaccine mRNA đưa vào cơ thể.</p>
<div class="table-wrap"><table>
  <thead><tr><th>Hệ mang lipid</th><th>Cấu trúc &amp; Thành phần</th><th>Hoạt chất / Ứng dụng</th></tr></thead>
  <tbody>
    <tr><td><b>Liposome</b></td><td>Từ phospholipid xếp thành <b>túi màng có lớp màng kép xung quanh, bên trong chứa nước</b>.</td><td>Mang <b>thuốc</b> (kể cả hoạt chất chống ung thư có độc tính), <b>peptide</b>, <b>protein</b>.</td></tr>
    <tr><td><b>LNP</b><br>(Lipid Nanoparticle)</td><td>Gồm <b>4 thành phần:</b><br>1. <b>Lipid ion hóa</b><br>2. <b>Phospholipid</b><br>3. <b>Cholesterol</b><br>4. <b>Lipid gắn PEG</b></td><td>Hệ mang tạo <b>vaccine mRNA</b>.</td></tr>
    <tr><td><b>Tocosome</b></td><td>Tạo từ <b>phospholipid + lipid khác + dẫn xuất phosphoryl hóa của vitamin E</b> tạo màng.</td><td>Hệ mang hoạt chất thế hệ mới.</td></tr>
  </tbody>
</table></div>`
      },
      {
        kind: 'procedure',
        title: 'Tương tác với Tế bào, Lưu ý thiết kế & Ứng dụng Y sinh',
        html: `<p><b>4 bước hệ mang lipid tương tác với tế bào:</b></p>
<div class="callout"><b>1. Tiếp cận</b> → <b>2. Bám hoặc nhập bào</b> → <b>3. Xử lý nội bào</b> → <b>4. Giải phóng hoạt chất</b></div>
<div class="warn"><b>Bẫy hay mất điểm:</b> Nếu hoạt chất của hệ mang <b>không thoát được khỏi endosome</b>, nó sẽ bị chuyển đến <b>lysosome</b> để phân hủy (mất tác dụng)!<br><i>Chú ý phân biệt tên gần giống:</i> <b>liposome</b> = túi màng lipid nhân tạo mang thuốc; <b>lysosome</b> = bào quan phân hủy trong tế bào.</div>
<h4>2 lưu ý quan trọng khi thiết kế hệ mang lipid</h4>
<ul>
  <li><b>Kiểm soát giải phóng hoạt chất</b> và <b>hỗ trợ thoát endosome</b> (tránh bị đưa tới lysosome phân hủy).</li>
  <li><b>Không bị tan / phá vỡ sớm trong cơ thể</b> trước khi tới đích.</li>
</ul>
<h4>3 nhóm ứng dụng y sinh tiêu biểu</h4>
<ul>
  <li><b>Vận chuyển thuốc</b> (ví dụ gói các hoạt chất <b>chống ung thư</b> vốn có thể mang độc tính cao để đưa vào cơ thể an toàn hơn).</li>
  <li><b>Vaccine mRNA</b> (hệ mang LNP).</li>
  <li><b>Vận chuyển gene và các phân tử sinh học</b> (peptide, protein).</li>
</ul>`
      },
      {
        kind: 'keypoints',
        title: '⭐ Cần nhớ khi đi thi',
        html: `<div class="must"><b>⭐ Phải nhớ</b><ul>
  <li>Lipid không tan trong nước, tan trong dung môi hữu cơ; 3 nhóm: đơn giản (triglycerid, sáp), phức tạp (phospholipid, sphingophospholipid), dẫn xuất lipid.</li>
  <li>Acid béo: monocarboxylic <b>C₄–C₃₈</b>, thường <b>số carbon chẵn</b>. Tính chất quan trọng nhất: <b>lưỡng thân → tự tổ chức</b>.</li>
  <li>Lipoprotein: <b>1 lớp vỏ đơn ưa nước</b>, lõi triglycerid, protein bám ngoài là <b>Apolipoprotein</b>; 4 loại: Chylomicron, VLDL, LDL, HDL. <b>Gan là trung tâm</b>; 2 thụ thể: <b>LDL &amp; ApoE</b>.</li>
  <li><b>Liposome:</b> lớp màng kép chứa nước (mang thuốc, peptide, protein). <b>LNP:</b> 4 thành phần (lipid ion hóa, phospholipid, cholesterol, lipid gắn PEG) → vaccine mRNA. <b>Tocosome:</b> phospholipid + lipid khác + <b>vitamin E phosphoryl hóa</b>.</li>
  <li>4 bước: <b>Tiếp cận → Bám/nhập bào → Xử lý nội bào → Giải phóng</b>. Không thoát endosome → bị chuyển tới <b>lysosome</b>.</li>
</ul></div>`
      }
    ],
    deepQs: [
      {
        q: 'Phân biệt cấu tạo vỏ của Lipoprotein và Liposome.',
        a: '<p><b>Lipoprotein</b> là hạt hình cầu có <b>1 lớp vỏ đơn ưa nước</b> bao quanh lõi dầu (triglycerid), gắn Apolipoprotein bên ngoài. <b>Liposome</b> là túi màng có <b>lớp màng kép phospholipid</b> bao quanh khoang bên trong <b>chứa nước</b>.</p>'
      },
      {
        q: 'Liệt kê 4 thành phần tạo nên LNP (Lipid nanoparticle) và ứng dụng nổi bật nhất.',
        a: '<p>4 thành phần gồm: <b>lipid ion hóa</b>, <b>phospholipid</b>, <b>cholesterol</b> và <b>lipid gắn PEG</b>. Ứng dụng nổi bật: làm hệ mang tạo <b>vaccine mRNA</b>.</p>'
      },
      {
        q: 'Điều gì xảy ra nếu hoạt chất trong hệ mang lipid không thoát được khỏi endosome?',
        a: '<p>Hoạt chất sẽ bị chuyển đến <b>lysosome</b> của tế bào và bị phân hủy, không phát huy được tác dụng. Vì vậy khi thiết kế hệ mang phải hỗ trợ <b>thoát endosome</b>.</p>'
      },
      {
        q: 'Vì sao nói tính lưỡng thân là tính chất quan trọng nhất của lipid trong y sinh?',
        a: '<p>Vì có đồng thời đầu phân cực (ưa nước) và đuôi không phân cực (kỵ nước), lipid có khả năng <b>tự tổ chức</b> thành lớp kép lipid tạo màng tế bào (hàng rào chọn lọc) cũng như tạo các hệ mang nhân tạo (liposome, LNP, tocosome).</p>'
      },
      {
        q: 'Tocosome khác Liposome ở thành phần đặc trưng nào?',
        a: '<p><b>Tocosome</b> được tạo từ phospholipid kết hợp lipid khác và đặc biệt có <b>dẫn xuất phosphoryl hóa của vitamin E</b> tạo màng.</p>'
      }
    ],
    quiz: [
      {
        q: 'Đặc điểm nào mô tả đúng acid béo trong cơ thể sống theo bài học?',
        options: ['Acid dicarboxylic mạch C2–C10, luôn số lẻ', 'Acid monocarboxylic mạch C4–C38, thường số carbon chẵn', 'Alcol đa chức tan hoàn toàn trong nước', 'Polymer gồm các L-amino acid nối nhau'],
        answer: 1,
        why: 'Acid béo chứa các acid monocarboxylic mạch C₄–C₃₈ và thường có số carbon chẵn.'
      },
      {
        q: 'Cấu tạo cơ bản của hạt lipoprotein huyết tương gồm:',
        options: ['Lớp màng kép bao khoang nước bên trong', 'Một lớp vỏ đơn ưa nước, lõi triglycerid và apolipoprotein bám ngoài', 'Chỉ gồm cholesterol tự do xếp thành tinh thể', 'Mạng lưới gel protein giữ ion kim loại nặng'],
        answer: 1,
        why: 'Lipoprotein hình cầu có 1 lớp vỏ đơn ưa nước bao lõi dầu (triglycerid) và protein bám ngoài vỏ là apolipoprotein.'
      },
      {
        q: 'Cơ quan trung tâm và 2 thụ thể quan trọng nhất trong chu trình chuyển hóa lipoprotein là:',
        options: ['Thận; thụ thể albumin và thụ thể insulin', 'Gan; thụ thể LDL và thụ thể ApoE', 'Tụy; thụ thể HDL và thụ thể lipase', 'Lách; thụ thể VLDL và thụ thể chylomicron'],
        answer: 1,
        why: 'Gan là trung tâm chuyển hóa lipoprotein; 2 thụ thể quan trọng là thụ thể LDL và thụ thể ApoE.'
      },
      {
        q: 'Tính chất nền tảng giúp phospholipid tự tổ chức thành lớp kép màng tế bào và liposome là:',
        options: ['Tính quang hoạt', 'Tính lưỡng thân (vừa có đầu ưa nước vừa có đầu kỵ nước)', 'Khả năng tạo phức tím Biuret', 'Tính khử mạnh với Cu²⁺'],
        answer: 1,
        why: 'Tính lưỡng thân (đầu phân cực + đuôi không phân cực) giúp lipid tự tổ chức thành màng kép chọn lọc và túi liposome.'
      },
      {
        q: 'Thành phần nào KHÔNG thuộc 4 thành phần chính tạo LNP (Lipid nanoparticle) dùng cho vaccine mRNA?',
        options: ['Lipid ion hóa', 'Cholesterol', 'Lipid gắn PEG', 'Dẫn xuất phosphoryl hóa của vitamin E'],
        answer: 3,
        why: 'LNP gồm lipid ion hóa, phospholipid, cholesterol và lipid gắn PEG; còn dẫn xuất phosphoryl hóa của vitamin E là đặc trưng của tocosome.'
      },
      {
        q: 'Thứ tự ĐÚNG 4 bước tương tác của hệ mang lipid với tế bào là:',
        options: ['Giải phóng → Tiếp cận → Xử lý nội bào → Bám/nhập bào', 'Tiếp cận → Bám hoặc nhập bào → Xử lý nội bào → Giải phóng', 'Bám/nhập bào → Tiếp cận → Giải phóng → Xử lý nội bào', 'Xử lý nội bào → Bám/nhập bào → Tiếp cận → Giải phóng'],
        answer: 1,
        why: 'Chuỗi tương tác theo đúng thứ tự: Tiếp cận → Bám hoặc nhập bào → Xử lý nội bào → Giải phóng.'
      },
      {
        q: 'Nếu hoạt chất trong hệ mang lipid KHÔNG thoát được khỏi endosome thì sẽ bị chuyển đến đâu?',
        options: ['Chuyển đến lysosome để phân hủy', 'Chuyển ngược ra thành lipoprotein HDL', 'Tự biến thành tocosome bền vững', 'Kết tủa thuận nghịch trong huyết tương'],
        answer: 0,
        why: 'Hoạt chất không thoát được endosome sẽ bị chuyển tới lysosome (cẩn thận không nhầm với liposome!).'
      },
      {
        q: 'Liposome có cấu trúc và khả năng đóng gói nào sau đây?',
        options: ['Vỏ đơn ưa nước chứa lõi triglycerid thuần', 'Túi màng kép phospholipid chứa nước bên trong, mang được thuốc, peptide và protein', 'Khối tinh thể rắn chỉ tan ở pH > 10', 'Chuỗi polypeptide liên hợp bậc 4 dạng dimer'],
        answer: 1,
        why: 'Liposome là túi màng có lớp màng kép bao quanh khoang chứa nước, gói được thuốc (kể cả thuốc chống ung thư có độc tính), peptide và protein.'
      }
    ]
  };

  const replaceLesson = (obj) => {
    const idx = hsys.lessons.findIndex((l) => l && l.id === obj.id);
    if (idx >= 0) hsys.lessons[idx] = obj;
    else hsys.lessons.push(obj);
  };
  replaceLesson(NEW_PROTEIN_LESSON);
  replaceLesson(NEW_LIPID_LESSON);

  // 6. Replace flashcards for b-protein and b-lipid (8 each = 16 cards)
  hsys.flashcards = (hsys.flashcards || []).filter(
    (f) => f && f.lessonId !== 'b-protein' && f.lessonId !== 'b-lipid'
  );
  const NEW_FLASHCARDS = [
    // Protein (8 cards)
    { id: 'fc-protein-1', lessonId: 'b-protein', front: '4 liên kết làm bền cấu trúc bậc 3 của protein (cái nào quan trọng nhất)?', back: 'Ion (cầu muối), hydro, cầu disulfide (–S–S–) và <b>tương tác kỵ nước (quan trọng nhất)</b>.' },
    { id: 'fc-protein-2', lessonId: 'b-protein', front: 'Phản ứng Biuret: màu ban đầu → màu phức, nguyên tử phối trí và bước sóng đo?', back: 'Cu²⁺ xanh lam → phức <b>Cu²⁺–peptide tím</b> (phối trí với <b>nitơ đã mất proton</b>), đo tại <b>540 nm</b> (A₅₄₀ = ε·l·c).' },
    { id: 'fc-protein-3', lessonId: 'b-protein', front: '2 giai đoạn của phản ứng Folin–Ciocalteu (Lowry)?', back: 'GĐ1: phản ứng <b>Biuret</b> (10 phút, R–T).<br>GĐ2: phức <b>Cu⁺ / acid amin thơm</b> + thuốc thử Folin–Ciocalteu.' },
    { id: 'fc-protein-4', lessonId: 'b-protein', front: 'Protein toàn phần huyết thanh bình thường? Tỷ lệ Albumin & thuốc nhuộm định lượng?', back: '<b>60–80 g/L (6,0–8,0 g/dL)</b>. &lt;60: suy dinh dưỡng, gan/thận, xuất huyết. &gt;80: mất nước, tăng globulin.<br>Albumin: <b>55%–60%</b>, gắn chọn lọc <b>bromcresol</b> (acid yếu).' },
    { id: 'fc-protein-5', lessonId: 'b-protein', front: 'Quy tắc điện tích theo pH và pI? Ví dụ tách protein pI 8,6 và pI 7,0?', back: '<b>pH &lt; pI → (+)</b>; <b>pH &gt; pI → (−)</b>.<br>Tách pI 8,6 &amp; 7,0: chọn <b>7,0 &lt; pH &lt; 8,6</b> (8,6 mang +, 7,0 mang −). Albumin pI = 4,9 nên ở pH 6,8 mang (−).' },
    { id: 'fc-protein-6', lessonId: 'b-protein', front: 'SDS-PAGE cho biết điều gì và KHÔNG phản ánh điều gì?', back: 'Tách theo <b>khối lượng phân tử</b> (có/không, nhiều/ít), <b>KHÔNG phản ánh hoạt tính</b> sinh học. Siêu lọc <b>MWCO 10 kDa</b> giữ &gt; 90%.' },
    { id: 'fc-protein-7', lessonId: 'b-protein', front: 'Phân biệt biến tính và phân giải protein? Kể nhanh 8 tác nhân gây biến tính.', back: '<b>Biến tính</b> = phá liên kết yếu/–S–S–; đứt <b>peptide = phân giải</b>.<br>8 tác nhân: nhiệt độ (&gt;50 °C / 0 °C), cơ học, bức xạ (UV bề mặt; gamma phá pr+DNA), pH, dung môi hữu cơ (cồn), ion KL nặng (Ag, Cu, Hg — sữa/lòng trắng trứng giải độc), alkaloid (picric, tanic), ure/guanidin/cystein.' },
    { id: 'fc-protein-8', lessonId: 'b-protein', front: '2 yếu tố quyết định độ hòa tan protein? Lưu ý dùng Amonium sulfat (AS)?', back: '1. <b>Mức độ hydrat hóa</b> · 2. <b>Mức độ tích điện</b>.<br>AS kết tủa thuận nghịch ở 0–30 °C: thực tế dùng <b>dung dịch bão hòa</b> thay vì muối hạt.' },

    // Lipid (8 cards)
    { id: 'fc-lipid-1', lessonId: 'b-lipid', front: '3 nhóm phân loại lipid và đặc điểm acid béo?', back: '<b>Đơn giản</b> (triglycerid, sáp) · <b>Phức tạp</b> (phospholipid, sphingophospholipid) · <b>Dẫn xuất lipid</b>.<br>Acid béo: monocarboxylic <b>C₄–C₃₈</b>, thường <b>số carbon chẵn</b>.' },
    { id: 'fc-lipid-2', lessonId: 'b-lipid', front: 'Tính chất nền tảng quan trọng nhất của phospholipid và ý nghĩa?', back: '<b>Tính lưỡng thân</b> (đầu phân cực ưa nước + đuôi không phân cực kỵ nước) → giúp <b>lipid tự tổ chức</b> thành lớp kép màng tế bào (hàng rào chọn lọc) &amp; túi liposome.' },
    { id: 'fc-lipid-3', lessonId: 'b-lipid', front: 'Cấu tạo hạt lipoprotein huyết tương và 4 loại chính?', back: 'Hình cầu, <b>1 lớp vỏ đơn ưa nước</b>, lõi <b>triglycerid (dầu)</b>, protein ngoài là <b>Apolipoprotein</b>.<br>4 loại: <b>Chylomicron, VLDL, LDL, HDL</b>.' },
    { id: 'fc-lipid-4', lessonId: 'b-lipid', front: 'Cơ quan trung tâm và 2 thụ thể quan trọng trong chuyển hóa lipoprotein?', back: '<b>Gan là trung tâm</b>.<br>2 thụ thể quan trọng: <b>thụ thể LDL</b> và <b>thụ thể ApoE</b>.' },
    { id: 'fc-lipid-5', lessonId: 'b-lipid', front: 'Cấu tạo và ứng dụng của Liposome?', back: 'Túi màng có <b>lớp màng kép phospholipid</b>, bên trong <b>chứa nước</b> → mang <b>thuốc</b> (kể cả thuốc chống ung thư độc tính cao), <b>peptide, protein</b>.' },
    { id: 'fc-lipid-6', lessonId: 'b-lipid', front: '4 thành phần tạo LNP (Lipid Nanoparticle) và ứng dụng?', back: '1. <b>Lipid ion hóa</b> · 2. <b>Phospholipid</b> · 3. <b>Cholesterol</b> · 4. <b>Lipid gắn PEG</b>.<br>Ứng dụng: hệ mang <b>vaccine mRNA</b>.' },
    { id: 'fc-lipid-7', lessonId: 'b-lipid', front: 'Tocosome được tạo từ những thành phần nào?', back: '<b>Phospholipid + lipid khác + dẫn xuất phosphoryl hóa của vitamin E</b> tạo màng.' },
    { id: 'fc-lipid-8', lessonId: 'b-lipid', front: '4 bước tương tác tế bào của hệ mang lipid & điều gì xảy ra nếu không thoát endosome?', back: '<b>1. Tiếp cận → 2. Bám/nhập bào → 3. Xử lý nội bào → 4. Giải phóng</b>.<br>Không thoát endosome → bị chuyển tới <b>lysosome</b> phân hủy.' }
  ];
  hsys.flashcards.push(...NEW_FLASHCARDS);
})();
