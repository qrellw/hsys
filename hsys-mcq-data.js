(function () {
  'use strict';
  const BANK = {
  "chapters": [
    {
      "idx": 0,
      "name": "Nền tảng · Enzyme & phép đo",
      "part": "base",
      "short": "Enzyme & phép đo",
      "lessonIds": [
        "b-enzyme",
        "b-enzyme-assay"
      ]
    },
    {
      "idx": 1,
      "name": "Nền tảng · Glucid: glycosid, đường phân & chuyển hóa",
      "part": "base",
      "short": "Glucid & đường phân",
      "lessonIds": [
        "b-carb-structure",
        "b-carb-metab",
        "b-glycolysis",
        "b-fructose-liver"
      ]
    },
    {
      "idx": 2,
      "name": "Nền tảng · Oligosaccharid prebiotic (FOS, GOS, COS; đọc thêm MOS, XOS)",
      "part": "base",
      "short": "Oligosaccharid prebiotic",
      "lessonIds": [
        "b-prebiotic-os"
      ]
    },
    {
      "idx": 3,
      "name": "Nền tảng · Polysaccharid & tinh bột",
      "part": "base",
      "short": "Polysaccharid & tinh bột",
      "lessonIds": [
        "b-polysaccharide",
        "b-starch-hydrolysis"
      ]
    },
    {
      "idx": 4,
      "name": "Nền tảng · Protein, lipid & acid–base",
      "part": "base",
      "short": "Protein, lipid & acid–base",
      "lessonIds": [
        "b-protein",
        "b-lipid",
        "b-acidbase"
      ]
    },
    {
      "idx": 5,
      "name": "Tiểu luận · Dehydrogenase (NAD(P)H – 340 nm)",
      "part": "essay",
      "short": "Dehydrogenase (340 nm)",
      "lessonIds": [
        "t-ldh",
        "t-gldh",
        "t-g6pd",
        "t-hbdh"
      ]
    },
    {
      "idx": 6,
      "name": "Tiểu luận · Transferase & Kinase",
      "part": "essay",
      "short": "Transferase & Kinase",
      "lessonIds": [
        "t-ck",
        "t-alt",
        "t-ast",
        "t-ggt"
      ]
    },
    {
      "idx": 7,
      "name": "Tiểu luận · Phosphatase & Nucleotidase",
      "part": "essay",
      "short": "Phosphatase & Nucleotidase",
      "lessonIds": [
        "t-alp",
        "t-acp",
        "t-5nt"
      ]
    },
    {
      "idx": 8,
      "name": "Tiểu luận · Hydrolase lâm sàng",
      "part": "essay",
      "short": "Hydrolase lâm sàng",
      "lessonIds": [
        "t-amylase",
        "t-lipase",
        "t-afu",
        "t-ada",
        "t-che",
        "t-ace"
      ]
    },
    {
      "idx": 9,
      "name": "Tiểu luận · Enzyme trong malt",
      "part": "essay",
      "short": "Enzyme trong malt",
      "lessonIds": [
        "t-malt-aamy",
        "t-malt-bamy",
        "t-malt-dextrinase",
        "t-malt-bglucanase"
      ]
    },
    {
      "idx": 10,
      "name": "Tiểu luận · Thực phẩm & chế phẩm enzyme",
      "part": "essay",
      "short": "Thực phẩm & chế phẩm enzyme",
      "lessonIds": [
        "t-lipase-prep",
        "t-glucose-pictus",
        "t-glufru-pictus"
      ]
    }
  ],
  "questions": [
    {
      "id": "hmq-00-01",
      "chapterIdx": 0,
      "lessonId": "b-enzyme",
      "difficulty": "easy",
      "q": "Enzyme làm tăng tốc độ phản ứng sinh hóa bằng cơ chế nhiệt động học nào sau đây?",
      "options": [
        "Giảm năng lượng hoạt hóa (Ea) nhưng không đổi ΔG và hằng số cân bằng",
        "Làm ΔG của phản ứng âm hơn để đẩy cân bằng về phía sản phẩm",
        "Tăng hằng số cân bằng và làm tăng độ bền của cơ chất ban đầu",
        "Cung cấp thêm năng lượng nhiệt trực tiếp để vượt qua rào năng lượng"
      ],
      "answer": 0,
      "why": "Enzyme ổn định trạng thái chuyển tiếp để hạ năng lượng hoạt hóa (Ea), giúp phản ứng đạt cân bằng nhanh hơn mà không làm thay đổi ΔG hay hằng số cân bằng. Enzyme xúc tác cả hai chiều thuận và nghịch."
    },
    {
      "id": "hmq-00-02",
      "chapterIdx": 0,
      "lessonId": "b-enzyme",
      "difficulty": "easy",
      "q": "Trong cấu tạo của một holoenzyme, vai trò phân công giữa apoenzyme và coenzyme là gì?",
      "options": [
        "Apoenzyme quyết định kiểu phản ứng; coenzyme quyết định đặc hiệu cơ chất",
        "Apoenzyme quyết định đặc hiệu cơ chất; coenzyme quyết định kiểu phản ứng",
        "Apoenzyme tự có hoạt tính tối đa; coenzyme chỉ giúp ổn định nhiệt độ",
        "Cả apoenzyme và coenzyme đều là ion kim loại vô cơ không thể tách rời"
      ],
      "answer": 1,
      "why": "Holoenzyme gồm apoenzyme (phần protein quyết định tính đặc hiệu cơ chất) và cofactor/coenzyme (phần phi protein thường quyết định kiểu phản ứng). Apoenzyme đứng một mình không có hoạt tính xúc tác."
    },
    {
      "id": "hmq-00-03",
      "chapterIdx": 0,
      "lessonId": "b-enzyme",
      "difficulty": "easy",
      "q": "Coenzyme đặc trưng của các transaminase (ALT, AST) là dẫn xuất của vitamin nào?",
      "options": [
        "FAD (dẫn xuất vitamin B2)",
        "NAD⁺ (dẫn xuất vitamin B3)",
        "Pyridoxal-5'-phosphate, P-5-P (dẫn xuất vitamin B6)",
        "Thiamine pyrophosphate, TPP (dẫn xuất vitamin B1)"
      ],
      "answer": 2,
      "why": "ALT và AST dùng pyridoxal-5'-phosphate (P-5-P, vitamin B6) gắn vào Lys qua base Schiff để chuyển nhóm amin. Thiếu B6 làm tăng apoenzyme không hoạt tính và có thể gây kết quả đo thấp giả nếu thuốc thử không bổ sung P-5-P."
    },
    {
      "id": "hmq-00-04",
      "chapterIdx": 0,
      "lessonId": "b-enzyme",
      "difficulty": "easy",
      "q": "Định nghĩa chuẩn của một đơn vị hoạt độ enzyme quốc tế (1 U) là gì?",
      "options": [
        "Lượng enzyme chuyển hóa 1 mol cơ chất trong 1 giây ở 25 °C",
        "Nồng độ 1 µg protein enzyme hòa tan trong 1 L huyết thanh",
        "Lượng enzyme làm độ hấp thụ dung dịch tăng thêm 1,0 mỗi phút",
        "Lượng enzyme chuyển hóa 1 µmol cơ chất trong 1 phút ở điều kiện chuẩn"
      ],
      "answer": 3,
      "why": "Theo quy ước, 1 U = 1 µmol/phút, còn 1 katal = 1 mol/giây (1 U = 16,67 nkat; 1 µkat/L = 60 U/L). Hoạt độ enzyme đo tốc độ chuyển hóa cơ chất chứ không đo khối lượng protein enzyme."
    },
    {
      "id": "hmq-00-05",
      "chapterIdx": 0,
      "lessonId": "b-enzyme",
      "difficulty": "medium",
      "q": "Cặp enzyme – mức độ tính đặc hiệu nào sau đây được ghép ĐÚNG?",
      "options": [
        "Hexokinase – đặc hiệu nhóm; α-amylase – đặc hiệu liên kết; urease – đặc hiệu tuyệt đối",
        "Urease – đặc hiệu nhóm; lipase – đặc hiệu tuyệt đối; L-LDH – đặc hiệu liên kết",
        "GOD – đặc hiệu liên kết; hexokinase – đặc hiệu tuyệt đối; urease – đặc hiệu lập thể",
        "α-amylase – đặc hiệu lập thể; hexokinase – đặc hiệu liên kết; L-LDH – đặc hiệu tuyệt đối"
      ],
      "answer": 0,
      "why": "Urease chỉ tác dụng lên urê (tuyệt đối); hexokinase nhận glucose, fructose, mannose (nhóm); α-amylase và lipase nhận một kiểu liên kết (liên kết); L-LDH chỉ nhận L-lactate và GOD chỉ nhận β-D-glucose (lập thể)."
    },
    {
      "id": "hmq-00-06",
      "chapterIdx": 0,
      "lessonId": "b-enzyme",
      "difficulty": "medium",
      "q": "Mô hình khớp cảm ứng (Koshland) giải thích tính đặc hiệu enzyme đầy đủ hơn mô hình ổ khóa – chìa khóa (Fischer) ở điểm nào?",
      "options": [
        "Cho rằng trung tâm hoạt động hoàn toàn cứng nhắc nên chỉ nhận duy nhất một cơ chất",
        "Cho phép trung tâm hoạt động đổi cấu hình khi cơ chất gắn để ôm khít trạng thái chuyển tiếp",
        "Chứng minh enzyme không cần liên kết yếu mà chỉ cần cầu cộng hóa trị bền vững",
        "Khẳng định mọi chất có hình dạng gần giống cơ chất đều bị xúc tác với tốc độ như nhau"
      ],
      "answer": 1,
      "why": "Khớp cảm ứng cho thấy trung tâm hoạt động linh hoạt, tái định vị nhóm xúc tác khi gắn cơ chất để ổn định trạng thái chuyển tiếp, qua đó giải thích được đặc hiệu nhóm và việc chất tương tự gắn được nhưng không phản ứng."
    },
    {
      "id": "hmq-00-07",
      "chapterIdx": 0,
      "lessonId": "b-enzyme",
      "difficulty": "medium",
      "q": "Sự khác biệt giữa nhóm ngoại (prosthetic group) và cosubstrate của enzyme là gì?",
      "options": [
        "Nhóm ngoại luôn là ion kim loại; cosubstrate luôn là chuỗi polypeptid ngắn",
        "Cosubstrate gắn cộng hóa trị vĩnh viễn vào enzyme; nhóm ngoại tách ra sau mỗi chu kỳ",
        "Nhóm ngoại gắn chặt với enzyme (như FAD, P-5-P); cosubstrate gắn lỏng và rời ra sau mỗi chu kỳ (như NAD⁺/NADH)",
        "Chỉ cosubstrate mới bắt nguồn từ vitamin B; nhóm ngoại do tế bào người tổng hợp từ acid béo"
      ],
      "answer": 2,
      "why": "FAD và P-5-P (gắn Lys qua base Schiff) liên kết chặt với apoenzyme nên là nhóm ngoại; còn NAD⁺/NADH gắn lỏng, đóng vai trò cosubstrate rời khỏi trung tâm hoạt động sau mỗi chu kỳ phản ứng."
    },
    {
      "id": "hmq-00-08",
      "chapterIdx": 0,
      "lessonId": "b-enzyme",
      "difficulty": "medium",
      "q": "Vì sao huyết tương chống đông bằng EDTA lại làm giảm giả hoạt độ của ALP, CK và α-amylase?",
      "options": [
        "EDTA oxy hóa trực tiếp vòng nicotinamid của NADH ở bước sóng 340 nm",
        "EDTA làm tăng pH mẫu máu lên trên 10,5 gây biến tính hoàn toàn mọi protein",
        "EDTA cắt đứt liên kết peptid ở trung tâm hoạt động của các enzyme thuộc lớp transferase",
        "EDTA tạo phức chelat với các ion kim loại hoạt hóa thiết yếu như Zn²⁺, Mg²⁺ và Ca²⁺"
      ],
      "answer": 3,
      "why": "Kinase/CK cần Mg²⁺ (cơ chất thật là phức Mg–ATP), ALP cần Zn²⁺/Mg²⁺, α-amylase cần Ca²⁺ và Cl⁻. EDTA lấy mất các ion kim loại này nên làm giảm giả hoạt độ; mẫu ưu tiên là huyết thanh hoặc huyết tương heparin."
    },
    {
      "id": "hmq-00-09",
      "chapterIdx": 0,
      "lessonId": "b-enzyme",
      "difficulty": "medium",
      "q": "Vì sao đồ thị biểu diễn hoạt độ enzyme theo pH thường có dạng hình chuông?",
      "options": [
        "pH thấp làm proton hóa nhóm base xúc tác, pH cao làm mất proton của nhóm acid xúc tác nên cả hai nhánh đều giảm",
        "Enzyme chỉ tồn tại ở dạng monomer trong môi trường trung tính và tự trùng hợp ở pH lệch",
        "Nhiệt độ tối ưu của phản ứng luôn giảm tuyến tính khi pH thay đổi khỏi 7,0",
        "Chỉ có pH cực kiềm mới làm đổi trạng thái ion hóa của cơ chất, còn pH acid không ảnh hưởng"
      ],
      "answer": 0,
      "why": "Nhiều enzyme cần đồng thời một nhóm dạng base (như His, pKa ≈ 6) và một nhóm dạng acid (như Glu/Asp, pKa ≈ 4). Khi pH lệch thấp hơn pKa1 hoặc cao hơn pKa2, trạng thái ion hóa xúc tác bị mất nên hoạt độ giảm ở cả hai phía."
    },
    {
      "id": "hmq-00-10",
      "chapterIdx": 0,
      "lessonId": "b-enzyme",
      "difficulty": "hard",
      "q": "Trên đồ thị Lineweaver–Burk (1/v0 theo 1/[S]), các đường thẳng ứng với nồng độ chất ức chế tăng dần cắt nhau tại đúng MỘT điểm trên trục hoành. Đây là kiểu ức chế nào và tác động lên Km, Vmax ra sao?",
      "options": [
        "Ức chế cạnh tranh: Km tăng, Vmax không đổi; khắc phục được bằng tăng [S]",
        "Ức chế không cạnh tranh: Km không đổi, Vmax giảm; không khắc phục được bằng tăng [S]",
        "Ức chế bất cạnh tranh: Km giảm và Vmax giảm; các đường thẳng song song nhau",
        "Ức chế cạnh tranh: Km giảm, Vmax tăng; chất ức chế chỉ gắn vào phức ES"
      ],
      "answer": 1,
      "why": "Trong ức chế không cạnh tranh, chất ức chế gắn được vào cả E và ES nên Vmax giảm còn Km giữ nguyên, làm các đường L–B cắt nhau trên trục hoành (tại −1/Km). Cạnh tranh cắt trên trục tung; bất cạnh tranh cho các đường song song."
    },
    {
      "id": "hmq-00-11",
      "chapterIdx": 0,
      "lessonId": "b-enzyme",
      "difficulty": "hard",
      "q": "Một xét nghiệm enzyme trả kết quả 120 U/L và được thực hiện ở nồng độ cơ chất [S] = 10 Km. Giá trị tương đương theo đơn vị µkat/L và tỉ lệ tốc độ v0 so với Vmax lần lượt là bao nhiêu?",
      "options": [
        "7,2 µkat/L và khoảng 50% Vmax",
        "12,0 µkat/L và khoảng 80% Vmax",
        "2,0 µkat/L và khoảng 91% Vmax",
        "0,5 µkat/L và khoảng 95% Vmax"
      ],
      "answer": 2,
      "why": "Vì 1 µkat/L = 60 U/L nên 120 U/L = 120/60 = 2,0 µkat/L. Theo Michaelis–Menten, ở [S] = 10 Km thì v0/Vmax = 10/(1 + 10) ≈ 91% (còn ở 20 Km mới đạt ≈ 95%)."
    },
    {
      "id": "hmq-00-12",
      "chapterIdx": 0,
      "lessonId": "b-enzyme-assay",
      "difficulty": "easy",
      "q": "Vì sao hầu hết xét nghiệm dehydrogenase (như LDH, G6PD, GLDH) đều theo dõi độ hấp thụ ở bước sóng 340 nm?",
      "options": [
        "Cả NAD⁺ và NADH đều hấp thụ cực đại ở 340 nm với cùng hệ số ε",
        "Protein huyết thanh hấp thụ mạnh nhất ở 340 nm giúp tăng độ nhạy",
        "Vòng adenin của coenzyme chuyển màu vàng rõ rệt ở bước sóng 340 nm",
        "Dạng khử NADH/NADPH có vòng dihydronicotinamid hấp thụ mạnh ở 340 nm, còn dạng oxy hóa NAD⁺/NADP⁺ thì không"
      ],
      "answer": 3,
      "why": "Khi nhận hydrid H⁻ ở C4, vòng nicotinamid chuyển sang 1,4-dihydropyridin và hấp thụ mạnh ở 340 nm (ε ≈ 6220–6300 L·mol⁻¹·cm⁻¹), trong khi NAD⁺, protein (280 nm) và adenin (260 nm) không hấp thụ tại đây."
    },
    {
      "id": "hmq-00-13",
      "chapterIdx": 0,
      "lessonId": "b-enzyme-assay",
      "difficulty": "easy",
      "q": "Cặp bước sóng – sản phẩm tạo màu nào sau đây được dùng ĐÚNG trong các xét nghiệm enzyme thường quy?",
      "options": [
        "405 nm theo dõi p-nitrophenolat / p-nitroanilin (ALP, ACP, GGT); 500–510 nm theo dõi quinoneimine (phản ứng Trinder)",
        "405 nm theo dõi NADH/NADPH; 340 nm theo dõi quinoneimine (phản ứng Trinder)",
        "500–510 nm theo dõi p-nitrophenolat; 405 nm theo dõi phức tinh bột – iod xanh",
        "340 nm theo dõi p-nitroanilin; 500–510 nm theo dõi trực tiếp H2O2 không màu"
      ],
      "answer": 0,
      "why": "Ở 405 nm, ALP/ACP tạo p-nitrophenolat (pKa ≈ 7,1), GGT tạo p-nitroanilin (hoặc 5-amino-2-nitrobenzoat) và CNP-G3 giải phóng 2-chloro-4-nitrophenol; còn phản ứng Trinder tạo quinoneimine đỏ hồng đo ở 500–510 nm."
    },
    {
      "id": "hmq-00-14",
      "chapterIdx": 0,
      "lessonId": "b-enzyme-assay",
      "difficulty": "easy",
      "q": "Trong xét nghiệm đo hoạt độ ở bước sóng 340 nm, phản ứng nào sau đây làm độ hấp thụ A340 TĂNG dần theo thời gian?",
      "options": [
        "ALT ghép với LDH (chuyển pyruvate thành lactate)",
        "CK ghép với HK–G6PD (tạo NADPH từ NADP⁺)",
        "AST ghép với MDH (chuyển oxaloacetate thành malate)",
        "LDH theo chiều pyruvate → lactate"
      ],
      "answer": 1,
      "why": "Phản ứng CK ghép HK–G6PD (cũng như G6PD và LDH chiều L→P) tạo ra NADPH/NADH nên A340 tăng. Ngược lại, ALT/AST ghép và LDH chiều P→L tiêu thụ NADH nên A340 giảm dần."
    },
    {
      "id": "hmq-00-15",
      "chapterIdx": 0,
      "lessonId": "b-enzyme-assay",
      "difficulty": "medium",
      "q": "Ưu điểm quyết định khiến đo động học (kinetic) được IFCC ưu tiên hơn đo điểm cuối (end-point) khi xác định hoạt độ ALT, AST, CK, ALP là gì?",
      "options": [
        "Không cần kiểm soát nhiệt độ ở 37 °C và không cần dùng cuvette quang học chuẩn",
        "Có thể dùng trực tiếp nước cất làm dung dịch pha loãng cho mọi loại enzyme",
        "Đọc nhiều điểm theo thời gian nên chọn đúng pha tuyến tính và phát hiện được lag phase hay cạn cơ chất",
        "Không bao giờ chịu ảnh hưởng bởi tan máu, lipemia hoặc bilirubin cao trong mẫu"
      ],
      "answer": 2,
      "why": "Đo điểm cuối giả định tốc độ hằng định trong suốt thời gian ủ mà không kiểm chứng được. Đo động học đọc liên tục nên kiểm tra được lag phase, độ tuyến tính bậc 0 và cảnh báo cạn cơ chất."
    },
    {
      "id": "hmq-00-16",
      "chapterIdx": 0,
      "lessonId": "b-enzyme-assay",
      "difficulty": "medium",
      "q": "Mục đích của việc chờ qua giai đoạn trễ (lag phase) trước khi lấy giá trị ΔA/phút trong đo động học là gì?",
      "options": [
        "Để cơ chất bị tiêu thụ hết hoàn toàn trước khi máy bắt đầu ghi nhận tín hiệu",
        "Để enzyme bị biến tính bớt giúp đường cong phản ứng đi ngang dễ đọc hơn",
        "Để các tạp chất hấp thụ UV tự bốc hơi ra khỏi cuvette đo",
        "Để phản ứng ghép ổn định, nhiệt độ cân bằng và các phản ứng phụ nội sinh (như pyruvate sẵn có) tiêu hết"
      ],
      "answer": 3,
      "why": "Trong lag phase, hệ thống chưa đạt tốc độ ổn định (nhiệt độ đang cân bằng, sản phẩm trung gian B đang tích lũy, enzyme tái hoạt hóa, hoặc pyruvate nội sinh bị tiêu thụ). Chỉ pha tuyến tính sau lag phase mới được dùng để tính hoạt độ."
    },
    {
      "id": "hmq-00-17",
      "chapterIdx": 0,
      "lessonId": "b-enzyme-assay",
      "difficulty": "medium",
      "q": "Trong phản ứng ghép đo hoạt độ ALT (dùng LDH) hoặc AST (dùng MDH), điều gì xảy ra nếu thuốc thử chứa THIẾU enzyme chỉ thị phụ trợ?",
      "options": [
        "Sản phẩm trung gian tích lũy làm tốc độ bị giới hạn bởi enzyme phụ trợ, gây thấp giả và mất tuyến tính",
        "Phản ứng cần đo tự tăng tốc gấp đôi để bù trừ cho enzyme chỉ thị bị thiếu",
        "Độ hấp thụ ban đầu ở 340 nm luôn tăng vọt lên vô cực ngay từ giây đầu tiên",
        "Enzyme cần đo chuyển thành isoenzyme khác nhưng kết quả U/L vẫn chính xác tuyệt đối"
      ],
      "answer": 0,
      "why": "Enzyme phụ trợ/chỉ thị phải dư rất lớn để phản ứng cần đo luôn là bước chậm nhất (giới hạn tốc độ). Nếu thiếu enzyme phụ trợ, chất trung gian B tích lũy làm lag kéo dài, mất tuyến tính và cho kết quả thấp giả."
    },
    {
      "id": "hmq-00-18",
      "chapterIdx": 0,
      "lessonId": "b-enzyme-assay",
      "difficulty": "medium",
      "q": "Tan máu gây tăng giả hoạt độ CK trong huyết thanh chủ yếu do yếu tố nội hồng cầu nào can thiệp trực tiếp vào chuỗi phản ứng ghép?",
      "options": [
        "Bilirubin tự do phát sáng huỳnh quang mạnh ở bước sóng 340 nm",
        "Adenylate kinase (AK) chuyển 2 ADP thành ATP + AMP, tạo nguồn ATP giả cho HK–G6PD",
        "Acid béo tự do nội bào ức chế cạnh tranh enzyme chỉ thị G6PD",
        "Ion Ca²⁺ giải phóng từ hồng cầu gắn chặt vào vùng xúc tác của creatine kinase"
      ],
      "answer": 1,
      "why": "Ngoài giải phóng enzyme nội bào (LDH ≈ 150–160×, AST ≈ 15–40×, ALT ≈ 7×) và nhiễu quang học của Hb, hồng cầu còn chứa adenylate kinase (AK) tạo ATP giả từ ADP trong phép đo CK; khắc phục bằng AMP và chất ức chế AK."
    },
    {
      "id": "hmq-00-19",
      "chapterIdx": 0,
      "lessonId": "b-enzyme-assay",
      "difficulty": "medium",
      "q": "Trong kiểm soát chất lượng nội bộ (IQC) theo quy tắc Westgard, cặp quy tắc nào biểu thị SAI SỐ HỆ THỐNG?",
      "options": [
        "1₃s và R₄s",
        "1₂s và R₄s",
        "2₂s và 10x̄",
        "1₃s và 1₂s"
      ],
      "answer": 2,
      "why": "Các quy tắc 2₂s (2 điểm liên tiếp cùng phía vượt 2SD), 4₁s và 10x̄ (10 điểm liên tiếp cùng một phía trung bình) phản ánh sai số hệ thống/trôi. Trong khi đó 1₃s và R₄s phản ánh sai số ngẫu nhiên; 1₂s chỉ là cảnh báo."
    },
    {
      "id": "hmq-00-20",
      "chapterIdx": 0,
      "lessonId": "b-enzyme-assay",
      "difficulty": "hard",
      "q": "Trong bài đo tyrosinase (đề 2023.2, ε = 3400 M⁻¹·cm⁻¹, d = 1 cm), trộn 0,5 mL dịch enzyme đã pha loãng 10 lần với 1,2 mL đệm–cơ chất. Độ hấp thụ đo mỗi 30 giây lần lượt là: 0,25 → 0,35 → 0,45 → 0,55 → 0,65 → 0,72 → 0,74. Hoạt độ dịch enzyme gốc là bao nhiêu?",
      "options": [
        "1,09 U/mL",
        "0,20 U/mL",
        "0,10 U/mL",
        "2,00 U/mL"
      ],
      "answer": 3,
      "why": "Pha tuyến tính là 0,25→0,65 (mỗi 0,5 phút tăng 0,10), nên ΔA/min = 0,20/min (loại 0,72–0,74). Δc = 0,20/3400 = 58,8 µmol/L/min; Vt = 1,7 mL nên tốc độ là 0,100 µmol/min = 0,100 U trong 0,5 mL mẫu → 0,20 U/mL; nhân hệ số pha loãng 10 được 2,00 U/mL."
    },
    {
      "id": "hmq-00-21",
      "chapterIdx": 0,
      "lessonId": "b-enzyme-assay",
      "difficulty": "hard",
      "q": "Một phép đo động học ALT ở 340 nm (ε = 6300 L·mol⁻¹·cm⁻¹, d = 1 cm) dùng Vt = 1,1 mL, Vs = 0,1 mL và ghi nhận ΔA/min = 0,050 trong pha tuyến tính. Hệ số F và hoạt độ ALT của mẫu xấp xỉ bao nhiêu?",
      "options": [
        "F ≈ 1746; hoạt độ ≈ 87 U/L",
        "F ≈ 1587; hoạt độ ≈ 79 U/L",
        "F ≈ 174,6; hoạt độ ≈ 8,7 U/L",
        "F ≈ 3492; hoạt độ ≈ 175 U/L"
      ],
      "answer": 0,
      "why": "Áp dụng công thức F = Vt × 10⁶ / (ε × d × Vs) = (1,1 × 10⁶) / (6300 × 1 × 0,1) ≈ 1746. Nhân với ΔA/min = 0,050 thu được hoạt độ ≈ 87,3 U/L (làm tròn 87 U/L). Lưu ý Vt = 1,1 mL đã bao gồm mẫu."
    },
    {
      "id": "hmq-00-22",
      "chapterIdx": 0,
      "lessonId": "b-enzyme-assay",
      "difficulty": "hard",
      "q": "Một mẫu huyết thanh viêm tụy cấp có cờ cảnh báo 'substrate depletion' và cho kết quả thấp bất thường. Nguyên nhân và cách xử lý đúng nhất là gì?",
      "options": [
        "Enzyme quá thấp nên cần tăng thời gian ủ gấp ba lần rồi đọc lại ở pha cuối",
        "Cơ chất/NADH cạn kiệt ngay từ pha trễ làm đường cong phẳng → pha loãng bằng NaCl 0,9% hoặc diluent có đệm/albumin rồi nhân hệ số",
        "Nên pha loãng mẫu 1:10 bằng nước cất tiệt trùng để tránh ion ngoại lai gây nhiễu",
        "Chuyển sang đo điểm cuối ở 505 nm mà không cần pha loãng để giữ nguyên độ nhạy"
      ],
      "answer": 1,
      "why": "Khi hoạt độ quá cao, cơ chất cạn ngay trong lag/đầu pha đo làm ΔA/min nhỏ (thấp giả). Phải pha loãng bằng NaCl 0,9% hoặc dung dịch pha loãng có đệm/albumin rồi nhân hệ số; không dùng nước cất vì mất lực ion, lệch pH, mất ion hoạt hóa và dễ biến tính."
    },
    {
      "id": "hmq-01-01",
      "chapterIdx": 1,
      "lessonId": "b-carb-structure",
      "difficulty": "easy",
      "q": "Số đồng phân lập thể mạch hở tối đa của một aldohexose và một ketohexose lần lượt là bao nhiêu?",
      "options": [
        "8 và 4",
        "16 và 16",
        "16 và 8",
        "32 và 16"
      ],
      "answer": 2,
      "why": "Aldohexose có 4 carbon bất đối (C2–C5) nên có 2⁴ = 16 đồng phân lập thể (8 dạng D, 8 dạng L). Ketohexose có 3 carbon bất đối nên chỉ có 2³ = 8 đồng phân."
    },
    {
      "id": "hmq-01-02",
      "chapterIdx": 1,
      "lessonId": "b-carb-structure",
      "difficulty": "easy",
      "q": "Phát biểu nào sau đây đúng về mối quan hệ epimer giữa D-glucose, D-galactose và D-mannose?",
      "options": [
        "D-galactose và D-mannose là epimer C4 của nhau",
        "D-glucose và D-galactose là enantiomer (ảnh gương) của nhau",
        "D-glucose và D-mannose khác nhau cấu hình ở cả C2 và C4",
        "D-glucose và D-galactose là epimer C4; D-glucose và D-mannose là epimer C2"
      ],
      "answer": 3,
      "why": "Epimer chỉ khác cấu hình tại đúng 1 carbon bất đối: glucose–galactose tại C4, glucose–mannose tại C2. Galactose và mannose khác nhau ở cả C2 lẫn C4 nên không phải epimer của nhau."
    },
    {
      "id": "hmq-01-03",
      "chapterIdx": 1,
      "lessonId": "b-carb-structure",
      "difficulty": "medium",
      "q": "Theo quy tắc đọc hình Haworth cho đường dạng D, tên gọi cấu trúc và liên kết glycosid ĐÚNG của lactose là gì?",
      "options": [
        "β-D-Galp-(1→4)-D-Glcp (galactose là gốc cho, O glycosid ở C1 cùng phía CH₂OH)",
        "α-D-Galp-(1→4)-D-Glcp (galactose là gốc cho, O glycosid ở C1 ngược phía CH₂OH)",
        "β-D-Glcp-(1→4)-D-Galp (glucose là gốc cho, C1 của galactose còn tự do)",
        "β-D-Galp-(1↔1)-β-D-Glcp (khóa cả hai carbon anomer của hai gốc)"
      ],
      "answer": 0,
      "why": "Ký hiệu α/β luôn thuộc về gốc cho (donor). Trong lactose, C1 của galactose (OH-C4 hướng lên) nối với C4 của glucose, O glycosid cùng phía với CH₂OH của Gal nên là liên kết β(1→4); C1 của Glc còn tự do nên lactose có tính khử."
    },
    {
      "id": "hmq-01-04",
      "chapterIdx": 1,
      "lessonId": "b-carb-structure",
      "difficulty": "medium",
      "q": "Vì sao sucrose và trehalose âm tính với thuốc thử Fehling/Benedict, trong khi maltose và lactose lại dương tính?",
      "options": [
        "Sucrose và trehalose là ketose nên không thể đồng phân hóa thành enediol trong kiềm",
        "Sucrose (α1↔β2) và trehalose (α1↔α1) đều khóa cả hai carbon anomer nên không còn OH hemiacetal/hemiketal tự do",
        "Maltose và lactose bị thủy phân hoàn toàn thành CO₂ trong dung dịch Benedict trung tính",
        "Chỉ có liên kết β(1→4) mới tạo được tính khử, còn mọi liên kết α đều không có tính khử"
      ],
      "answer": 1,
      "why": "Tính khử cần nhóm OH hemiacetal (hemiketal) tự do để mở vòng thành mạch hở. Maltose (α1→4) và lactose (β1→4) vẫn còn C1 tự do ở gốc glucose; sucrose và trehalose nối anomer–anomer nên mất tính khử."
    },
    {
      "id": "hmq-01-05",
      "chapterIdx": 1,
      "lessonId": "b-carb-structure",
      "difficulty": "medium",
      "q": "Khi hòa tan tinh thể α-D-glucose ([α]D = +112°) hoặc β-D-glucose (+18,7°) vào nước, góc quay cực dần hội tụ về +52,7° (≈ 36% α : 64% β). Vì sao anomer β chiếm ưu thế ở trạng thái cân bằng?",
      "options": [
        "Dạng α không thể đóng vòng pyranose trong dung dịch nước ở nhiệt độ phòng",
        "Ở dạng β, mọi nhóm OH đều nằm ở vị trí trục nên tạo liên kết hydro nội phân tử bền",
        "Trên cấu dạng ghế ⁴C₁ của β-D-glucopyranose, tất cả nhóm thế lớn (OH C1–C4 và CH₂OH) đều ở vị trí xích đạo",
        "Hiệu ứng anomer chỉ làm bền riêng dạng β và đẩy hoàn toàn dạng α sang mạch hở"
      ],
      "answer": 2,
      "why": "Ở β-D-glucopyranose (ghế ⁴C₁), mọi nhóm thế lớn nằm ở vị trí xích đạo nên giảm tối đa lực đẩy 1,3-diaxial. Ở α-anomer, OH-C1 ở vị trí trục nhưng hiệu ứng anomer bù lại một phần nên vẫn giữ khoảng 36%."
    },
    {
      "id": "hmq-01-06",
      "chapterIdx": 1,
      "lessonId": "b-carb-structure",
      "difficulty": "hard",
      "q": "Tiến hành methyl hóa hoàn toàn rồi thủy phân acid một mẫu disaccharid X thu được 2,3,4,6-tetra-O-methyl-D-glucose và 2,3,4-tri-O-methyl-D-glucose. Kết hợp phổ NMR ¹H cho JH1,H2 ≈ 3–4 Hz ở liên kết glycosid. X là chất nào?",
      "options": [
        "Maltose (Glc α1→4 Glc)",
        "Cellobiose (Glc β1→4 Glc)",
        "Trehalose (Glc α1↔α1 Glc)",
        "Isomaltose (Glc α1→6 Glc)"
      ],
      "answer": 3,
      "why": "OH không bị methyl hóa là vị trí đã tham gia liên kết (hoặc vòng C5). Tạo 2,3,4-tri-O-methyl-Glc chứng tỏ gốc nhận đã nối tại C6 (1→6); giá trị JH1,H2 ≈ 3–4 Hz xác nhận cấu hình α. Vậy X là isomaltose (maltose cho 2,3,6-tri-O-methyl-Glc; trehalose cho 2 phân tử tetra-O-methyl-Glc)."
    },
    {
      "id": "hmq-01-07",
      "chapterIdx": 1,
      "lessonId": "b-carb-structure",
      "difficulty": "hard",
      "q": "Một kỹ thuật viên pha dung dịch chuẩn từ tinh thể α-D-glucose tinh khiết và đo ngay lập tức bằng kit GOD-PAP không có enzyme mutarotase. Kết quả sẽ như thế nào và vì sao?",
      "options": [
        "Thấp giả, vì GOD hầu như chỉ oxy hóa dạng β-D-glucose nên phần α chưa kịp chuyển quay",
        "Cao giả, vì α-D-glucose phản ứng trực tiếp với peroxidase tạo dư quinoneimine",
        "Không đổi, vì GOD oxy hóa đồng đều cả hai anomer α và β với tốc độ bằng nhau",
        "Bằng 0 tuyệt đối, vì tinh thể α-D-glucose không bao giờ mở vòng được trong nước"
      ],
      "answer": 0,
      "why": "Glucose oxidase (GOD) có tính đặc hiệu lập thể cao với β-D-glucose. Khi mới pha từ tinh thể α-glucose mà thiếu mutarotase hoặc không ủ đủ lâu, tỉ lệ dạng β thấp dẫn đến kết quả thấp giả."
    },
    {
      "id": "hmq-01-08",
      "chapterIdx": 1,
      "lessonId": "b-carb-metab",
      "difficulty": "easy",
      "q": "Chất vận chuyển chịu trách nhiệm hấp thu glucose và galactose ở mặt lòng ruột non theo cơ chế đồng vận chuyển Na⁺ (tích cực thứ phát) là gì?",
      "options": [
        "GLUT5",
        "SGLT1",
        "GLUT2",
        "GLUT4"
      ],
      "answer": 1,
      "why": "SGLT1 vận chuyển glucose và galactose từ lòng ruột vào tế bào biểu mô ruột nhờ gradient Na⁺; GLUT5 hấp thu riêng fructose (khuếch tán thuận hóa); GLUT2 đưa cả ba đường từ tế bào ruột ra máu tĩnh mạch cửa."
    },
    {
      "id": "hmq-01-09",
      "chapterIdx": 1,
      "lessonId": "b-carb-metab",
      "difficulty": "easy",
      "q": "Tổ hợp 5 coenzyme cần thiết cho phức hợp pyruvate dehydrogenase (PDH) và α-cetoglutarat dehydrogenase là gì?",
      "options": [
        "Biotin, P-5-P, THF, cobalamin, NADP⁺",
        "TPP, biotin, P-5-P, FMN, CoA",
        "TPP (B1), lipoat, CoA (B5), FAD (B2), NAD⁺ (B3)",
        "P-5-P (B6), lipoat, CoA (B5), FMN (B2), NADPH"
      ],
      "answer": 2,
      "why": "Phức hợp PDH (E1–E2–E3) cần 5 coenzyme: TPP (B1), lipoat, CoA (B5), FAD (B2) và NAD⁺ (B3). Phản ứng này không thuận nghịch nên acetyl-CoA không quay lại thành glucose ròng được; thiếu B1 dễ gây toan lactic."
    },
    {
      "id": "hmq-01-10",
      "chapterIdx": 1,
      "lessonId": "b-carb-metab",
      "difficulty": "medium",
      "q": "Trong tân tạo glucose từ 2 phân tử pyruvate, ba rào enzyme không thuận nghịch của đường phân được thay thế bởi các enzyme nào và tiêu tốn bao nhiêu năng lượng?",
      "options": [
        "HK, PFK-1, PK đảo chiều; thu lại 2 ATP và 2 NADH",
        "G-6-Pase, PFK-2, PDH; tiêu tốn 2 ATP và 2 GTP",
        "GALK, GALT, GALE; tiêu tốn 6 ATP và 4 NADH",
        "G-6-Pase, F-1,6-BPase, PC + PEPCK; tiêu tốn 4 ATP, 2 GTP và 2 NADH"
      ],
      "answer": 3,
      "why": "Tân tạo glucose vượt 3 bước không thuận nghịch bằng G-6-Pase (thay HK/GK), F-1,6-BPase (thay PFK-1), pyruvate carboxylase + PEPCK (thay PK). Tạo 1 glucose từ 2 pyruvate tiêu tốn 4 ATP + 2 GTP + 2 NADH."
    },
    {
      "id": "hmq-01-11",
      "chapterIdx": 1,
      "lessonId": "b-carb-metab",
      "difficulty": "medium",
      "q": "Cơ vân dự trữ lượng glycogen rất lớn nhưng KHÔNG thể đưa trực tiếp glucose tự do vào máu khi đói vì lý do nào?",
      "options": [
        "Cơ không có glucose-6-phosphatase (G-6-Pase) nên G6P tích điện âm không ra khỏi tế bào được",
        "Glycogen cơ chỉ gồm các liên kết β(1→4) mà glycogen phosphorylase không cắt được",
        "Cơ không có enzyme glycogen phosphorylase để giải phóng G1P",
        "Cơ không thể tạo ra lactate để tham gia chu trình Cori về gan"
      ],
      "answer": 0,
      "why": "Chỉ gan và thận có G-6-Pase ở lưới nội chất để khử phosphat G6P thành glucose tự do đi qua GLUT2 vào máu. Cơ thiếu G-6-Pase nên chỉ dùng glycogen cho chính nó (tuy vẫn gián tiếp gửi lactate/alanine về gan)."
    },
    {
      "id": "hmq-01-12",
      "chapterIdx": 1,
      "lessonId": "b-carb-metab",
      "difficulty": "medium",
      "q": "Vì sao người thiếu G6PD (di truyền liên kết X) bị tan máu cấp khi gặp thuốc primaquin hoặc đậu fava nhưng KHÔNG bị hạ đường huyết?",
      "options": [
        "G6PD là bước duy nhất cung cấp ATP cho bơm Na⁺/K⁺ của hồng cầu",
        "G6PD thuộc nhánh pentose phosphat tạo NADPH duy trì GSH khử H₂O₂; hồng cầu không có ty thể nên dễ tạo thể Heinz và vỡ",
        "G6PD xúc tác khử glucose thành sorbitol nên thiếu nó làm giảm phù thẩm thấu tế bào gan",
        "G6PD chỉ tồn tại ở cơ tim và thận, hoàn toàn không tham gia chuyển hóa đường ở gan"
      ],
      "answer": 1,
      "why": "Nhánh pentose phosphat tạo NADPH và ribose-5-P chứ không điều tiết đường huyết. Hồng cầu không có ty thể nên G6PD là nguồn NADPH duy nhất để tái tạo GSH; thiếu G6PD khiến Hb biến tính thành thể Heinz gây tan máu."
    },
    {
      "id": "hmq-01-13",
      "chapterIdx": 1,
      "lessonId": "b-carb-metab",
      "difficulty": "hard",
      "q": "So sánh bệnh dự trữ glycogen von Gierke (GSD I) và McArdle (GSD V), dấu hiệu hóa sinh nào phân biệt chính xác nhất?",
      "options": [
        "Cả hai đều có hạ đường huyết nặng lúc đói và đều tăng mạnh lactate máu sau gắng sức",
        "Von Gierke tích glycogen trong lysosome; McArdle tăng đường huyết sau tiêm glucagon",
        "Von Gierke (thiếu G-6-Pase): hạ đường huyết đói, tăng lactate/TG/acid uric; McArdle (thiếu phosphorylase cơ): lactate không tăng khi gắng sức, tăng NH₃ và CK",
        "Von Gierke chỉ đau cơ khi chạy nhanh; McArdle gây gan to, tăng triglycerid và acid uric nặng"
      ],
      "answer": 2,
      "why": "Trong von Gierke, G6P ứ tại gan bị đẩy vào đường phân và pentose phosphat nên tăng lactate, TG, acid uric, kèm hạ đường huyết đói không đáp ứng glucagon. Trong McArdle, cơ không phân giải được glycogen nên lactate không tăng khi gắng sức, ATP cạn làm tăng NH₃ và tổn thương màng gây tăng CK."
    },
    {
      "id": "hmq-01-14",
      "chapterIdx": 1,
      "lessonId": "b-carb-metab",
      "difficulty": "hard",
      "q": "Bệnh nhân có nồng độ vitamin C và acid uric máu rất cao. Phép đo glucose bằng GOD-PAP (505 nm) khác với phương pháp Hexokinase/G6PDH (340 nm) như thế nào ở mẫu này?",
      "options": [
        "GOD-PAP cho kết quả cao giả vì vitamin C chuyển trực tiếp thành quinoneimine đỏ",
        "Hexokinase/G6PDH không thể phosphoryl hóa được β-D-glucose nên luôn thấp giả",
        "Cả hai phương pháp đều hoàn toàn miễn nhiễm với các chất khử mạnh trong huyết thanh",
        "GOD-PAP dễ thấp giả vì chất khử tiêu thụ H₂O₂ trung gian; Hexokinase/G6PDH đặc hiệu hơn và ít bị nhiễu này"
      ],
      "answer": 3,
      "why": "GOD-PAP tạo H₂O₂ rồi qua phản ứng Trinder (POD) tạo quinoneimine; các chất khử (vitamin C, acid uric, bilirubin) tranh tiêu thụ H₂O₂ gây giảm giả. Phương pháp Hexokinase ghép G6PDH đo NADPH ở 340 nm có độ đặc hiệu cao hơn."
    },
    {
      "id": "hmq-01-15",
      "chapterIdx": 1,
      "lessonId": "b-glycolysis",
      "difficulty": "easy",
      "q": "Tính cân bằng năng lượng ròng của 1 phân tử glucose đi qua 10 phản ứng đường phân tại bào tương:",
      "options": [
        "Tiêu 2 ATP (bước 1, 3), tạo 4 ATP (bước 7, 10) → ròng +2 ATP và +2 NADH",
        "Tiêu 1 ATP (bước 1), tạo 4 ATP (bước 6, 10) → ròng +3 ATP và +2 FADH₂",
        "Tiêu 2 ATP (bước 1, 3), tạo 2 ATP (bước 7) → ròng 0 ATP và +4 NADH",
        "Không tiêu ATP, tạo 4 ATP trực tiếp trong ty thể → ròng +4 ATP và +2 NADH"
      ],
      "answer": 0,
      "why": "Giai đoạn I (bước 1–5) đầu tư 2 ATP ở HK/GK và PFK-1; giai đoạn II (bước 6–10) nhân đôi vì có 2 G3P, thu hồi 4 ATP qua phosphoryl hóa mức cơ chất ở PGK (bước 7) và PK (bước 10) cùng 2 NADH ở GAPDH (bước 6)."
    },
    {
      "id": "hmq-01-16",
      "chapterIdx": 1,
      "lessonId": "b-glycolysis",
      "difficulty": "easy",
      "q": "Bước oxy hóa – khử duy nhất của con đường đường phân do enzyme nào xúc tác?",
      "options": [
        "Phosphoglucose isomerase (bước 2)",
        "Glyceraldehyde-3-phosphate dehydrogenase, GAPDH (bước 6)",
        "Phosphoglycerate kinase, PGK (bước 7)",
        "Enolase (bước 9)"
      ],
      "answer": 1,
      "why": "GAPDH (bước 6) oxy hóa G3P bằng NAD⁺ và gắn Pi (không dùng ATP) qua trung gian thioester ở Cys–SH để tạo acyl phosphat năng lượng cao 1,3-BPG và NADH."
    },
    {
      "id": "hmq-01-17",
      "chapterIdx": 1,
      "lessonId": "b-glycolysis",
      "difficulty": "medium",
      "q": "Vì sao PFK-1 (bước 3) mới là điểm kiểm soát chính của đường phân thay vì hexokinase (bước 1), và những tín hiệu nào điều hòa PFK-1?",
      "options": [
        "PFK-1 có ΔG°′ dương lớn nhất; bị ATP hoạt hóa và bị AMP, F-2,6-BP ức chế",
        "PFK-1 là enzyme thuận nghịch duy nhất của bào tương; chỉ chịu điều hòa bởi pH máu",
        "F-1,6-BP chỉ đi tiếp đường phân (bước cam kết); PFK-1 bị ATP, citrat, H⁺ ức chế và AMP, ADP, F-2,6-BP hoạt hóa",
        "G6P chỉ có thể đi vào đường phân nên hexokinase không thể bị ức chế bởi sản phẩm"
      ],
      "answer": 2,
      "why": "G6P còn rẽ sang glycogen hoặc pentose phosphat, còn F-1,6-BP cam kết đi tiếp đường phân. PFK-1 tích hợp tín hiệu năng lượng (−ATP, +AMP/ADP), carbon (−citrat), toan (−H⁺) và chất hoạt hóa mạnh nhất là F-2,6-BP."
    },
    {
      "id": "hmq-01-18",
      "chapterIdx": 1,
      "lessonId": "b-glycolysis",
      "difficulty": "medium",
      "q": "Trong điều kiện thiếu O₂ hoặc ở hồng cầu trưởng thành, vai trò thiết yếu của phản ứng pyruvate → lactate do LDH xúc tác là gì?",
      "options": [
        "Tạo thêm 2 phân tử ATP trực tiếp bằng phosphoryl hóa mức cơ chất",
        "Chuyển lactate trở lại thành acetyl-CoA ngay trong bào tương",
        "Tạo 2,3-BPG làm tăng ái lực gắn O₂ của hemoglobin",
        "Tái tạo NAD⁺ từ NADH để phản ứng bước 6 (GAPDH) không bị ngừng lại"
      ],
      "answer": 3,
      "why": "Nếu NADH không được oxy hóa lại thành NAD⁺, bước 6 (GAPDH) cạn NAD⁺ và toàn bộ đường phân sẽ đình trệ. LDH khử pyruvate thành lactate để duy trì liên tục nguồn NAD⁺ cho tế bào."
    },
    {
      "id": "hmq-01-19",
      "chapterIdx": 1,
      "lessonId": "b-glycolysis",
      "difficulty": "medium",
      "q": "Cặp chất ức chế – enzyme đích – cơ chế trong đường phân nào sau đây ĐÚNG?",
      "options": [
        "Arsenat thay thế Pi ở GAPDH tạo 1-arseno-3-PG tự thủy phân, làm mất ATP ở bước 7 nhưng đường phân vẫn chạy",
        "Iodoacetat thay thế Mg²⁺ ở enolase làm ngừng tổng hợp 2,3-BPG",
        "Fluorid alkyl hóa gốc Cys của hexokinase làm ngừng ngay bước 1 trong ống máu",
        "Arsenat ức chế không thuận nghịch pyruvate kinase nên gây ứ PEP trong ty thể"
      ],
      "answer": 0,
      "why": "Iodoacetat alkyl hóa Cys–SH nên chặn hẳn GAPDH. Fluorid ức chế enolase (bước 9, tạo phức fluorophosphat–Mg²⁺). Arsenat bắt chước Pi ở bước 6 tạo 1-arseno-3-PG không bền tự thủy phân thành 3-PG, 'tách cặp' làm mất ATP ở bước 7."
    },
    {
      "id": "hmq-01-20",
      "chapterIdx": 1,
      "lessonId": "b-glycolysis",
      "difficulty": "medium",
      "q": "Mẫu máu toàn phần để ở nhiệt độ phòng bị giảm glucose khoảng 5–7%/giờ (đề 2024.2). Vì sao ống chứa NaF/K-oxalat vẫn chưa ngăn được hoàn toàn hiện tượng này ngay lập tức?",
      "options": [
        "NaF chỉ ức chế hexokinase sau khi đã ly tâm tách hết huyết tương",
        "Fluorid ức chế enolase ở bước 9 (cuối chuỗi) và cần 1–2 giờ thấm vào tế bào nên các bước đầu vẫn tiêu glucose",
        "NaF chỉ tác dụng lên bạch cầu, không thấm qua màng hồng cầu trưởng thành",
        "NaF làm hoạt hóa mạnh PFK-1 trong giờ đầu tiên trước khi chuyển sang ức chế"
      ],
      "answer": 1,
      "why": "Tế bào máu (nhất là hồng cầu không ty thể) vẫn đường phân mạnh trong ống mẫu. Vì enolase nằm gần cuối (bước 9) và NaF cần 1–2 giờ để phát huy đầy đủ, nên ly tâm sớm (≤ 30 phút), giữ lạnh hoặc dùng ống citrat acid hóa (pH 5,2–5,9) hiệu quả hơn."
    },
    {
      "id": "hmq-01-21",
      "chapterIdx": 1,
      "lessonId": "b-glycolysis",
      "difficulty": "hard",
      "q": "Phản ứng aldolase (F-1,6-BP ⇌ DHAP + G3P) có ΔG°′ = +23,8 kJ/mol nhưng vẫn diễn ra theo chiều thuận trong tế bào. Giải thích nhiệt động học nào đúng?",
      "options": [
        "Aldolase thủy phân thêm 1 ATP ẩn để kéo giá trị ΔG°′ xuống số âm",
        "Chỉ cần ΔG°′ dương thì enzyme luôn ép phản ứng chạy thuận bất chấp nồng độ chất",
        "Chiều thực tế phụ thuộc ΔG = ΔG°′ + RT ln Q; do G3P và DHAP bị rút liên tục ở nồng độ rất thấp nên Q nhỏ làm ΔG ≤ 0",
        "Hiệu ứng Pasteur biến aldolase thành bước không thuận nghịch giống HK và PFK-1"
      ],
      "answer": 2,
      "why": "ΔG°′ chỉ là ở điều kiện chuẩn (1 M). Trong tế bào, GAPDH tiêu thụ G3P liên tục và TPI chuyển DHAP sang G3P nên [sản phẩm] chỉ ở cỡ µM, khiến thương số Q rất nhỏ và phản ứng thuận được 'kéo' bởi các bước sau."
    },
    {
      "id": "hmq-01-22",
      "chapterIdx": 1,
      "lessonId": "b-fructose-liver",
      "difficulty": "easy",
      "q": "Ba enzyme lần lượt tham gia con đường fructolysis ở gan để đưa fructose vào bể triose phosphate là gì?",
      "options": [
        "Hexokinase → phosphoglucose isomerase → PFK-1",
        "Aldolase A → TPI → GAPDH",
        "GALK → GALT → GALE",
        "Fructokinase (KHK-C) → aldolase B → triokinase"
      ],
      "answer": 3,
      "why": "Tại gan, KHK-C phosphoryl hóa fructose thành F1P, aldolase B cắt F1P thành DHAP và glyceraldehyde, rồi triokinase phosphoryl hóa glyceraldehyde thành G3P. Cả DHAP và G3P đều vào đường phân sau bước PFK-1."
    },
    {
      "id": "hmq-01-23",
      "chapterIdx": 1,
      "lessonId": "b-fructose-liver",
      "difficulty": "easy",
      "q": "Hai bệnh chuyển hóa di truyền: bất dung nạp fructose di truyền (HFI) và galactose huyết cổ điển lần lượt do thiếu enzyme nào?",
      "options": [
        "Aldolase B và GALT",
        "Fructokinase (KHK-C) và GALK",
        "Triokinase và lactase",
        "Aldolase A và G6PD"
      ],
      "answer": 0,
      "why": "HFI do thiếu aldolase B làm tích tụ F1P (độc gan, hạ đường huyết nặng). Galactose huyết cổ điển do thiếu GALT làm tích tụ galactose-1-P và galactitol (đục thủy tinh thể, tổn thương gan, thận, não)."
    },
    {
      "id": "hmq-01-24",
      "chapterIdx": 1,
      "lessonId": "b-fructose-liver",
      "difficulty": "medium",
      "q": "Vì sao cùng cung cấp 4 kcal/g nhưng fructose lại có chỉ số đường huyết thấp (GI ≈ 15–20) so với glucose?",
      "options": [
        "Fructose không được hấp thu qua niêm mạc ruột non mà xuống thẳng đại tràng",
        "Gan giữ phần lớn fructose ngay lần đi qua đầu, còn mô ngoại vi ít hút fructose",
        "Fructose không thể đi qua GLUT2 ở màng đáy ruột hay màng tế bào gan",
        "Fructose chỉ bị oxy hóa ở hồng cầu nên không bao giờ đi qua tĩnh mạch cửa"
      ],
      "answer": 1,
      "why": "Fructose được hấp thu qua GLUT5 và ra máu/vào gan qua GLUT2, nhưng gan giữ khoảng 50–70% hoặc hơn ngay lần đi qua đầu (so với 20–30% với glucose), còn cơ và mô mỡ hầu như không hút fructose nên đường huyết ngoại vi tăng ít."
    },
    {
      "id": "hmq-01-25",
      "chapterIdx": 1,
      "lessonId": "b-fructose-liver",
      "difficulty": "medium",
      "q": "So sánh động học của hexokinase (I–III), glucokinase (HK IV ở gan) và fructokinase (KHK-C ở gan), nhận định nào ĐÚNG?",
      "options": [
        "Glucokinase có Km rất thấp (0,1 mM) và bị G6P ức chế mạnh",
        "KHK-C có Km cao (10 mM) và bị F1P ức chế ngược chặt chẽ",
        "Glucokinase có Km cao (≈ 10 mM), không bị G6P ức chế; KHK-C có Km thấp (≈ 0,5 mM), không bị ức chế ngược",
        "Hexokinase (I–III) chỉ có ở gan và có Km cao hơn nhiều so với glucokinase"
      ],
      "answer": 2,
      "why": "Hexokinase (Km ≈ 0,1 mM) bão hòa sớm và bị G6P ức chế. Glucokinase (Km ≈ 10 mM, đường cong chữ S) không bị G6P ức chế, đóng vai trò bộ đệm đường huyết ở gan. KHK-C (Km ≈ 0,5 mM, Vmax cao) không bị ATP hay F1P ức chế ngược."
    },
    {
      "id": "hmq-01-26",
      "chapterIdx": 1,
      "lessonId": "b-fructose-liver",
      "difficulty": "medium",
      "q": "Ở người nhịn đói bình thường, thứ tự các nguồn cung cấp năng lượng/glucose chính theo mốc thời gian là gì?",
      "options": [
        "0–4 h: tân tạo → 4–16 h: ceton → 16–48 h: thức ăn → > 2 ngày: glycogen gan",
        "0–4 h: thức ăn → 4–16 h: ceton → 16–48 h: glycogen gan → > 2 ngày: tân tạo",
        "0–4 h: glycogen gan → 4–16 h: tân tạo → 16–48 h: ceton → > 2 ngày: thức ăn",
        "0–4 h: thức ăn → 4–16 h: phân giải glycogen gan (70–100 g) → 16–48 h: tân tạo → > 2 ngày: ceton thay một phần"
      ],
      "answer": 3,
      "why": "Sau 4 giờ đầu hấp thu thức ăn, glycogen gan (≈ 70–100 g) gánh giai đoạn 4–16 giờ. Từ 16–48 giờ tân tạo (lactate, alanine, glycerol) chiếm ưu thế; sau > 2 ngày thể ceton thay thế một phần glucose cho não."
    },
    {
      "id": "hmq-01-27",
      "chapterIdx": 1,
      "lessonId": "b-fructose-liver",
      "difficulty": "hard",
      "q": "Cơ chế phân tử giải thích việc nạp liều cao fructose kéo dài gây đồng thời TĂNG ACID URIC và TẠO MỠ MỚI (DNL) mạnh ở gan là gì?",
      "options": [
        "KHK-C tiêu ATP không phanh và F1P giữ Pi làm AMP tăng → AMP deaminase → acid uric; đồng thời vào sau PFK-1, hoạt hóa ChREBP/SREBP-1c và malonyl-CoA ức chế CPT-1",
        "Fructose ức chế xanthine oxidase trực tiếp và hoạt hóa β-oxy hóa acid béo qua CPT-1",
        "Fructose phải qua bước PFK-1 bị ức chế bởi ATP nên tích tụ G6P đẩy sang tổng hợp urat",
        "F1P ức chế hoàn toàn ChREBP nhưng làm tăng xuất khẩu chylomicron trực tiếp từ gan"
      ],
      "answer": 0,
      "why": "KHK-C và triokinase tiêu ATP nhanh trong khi F1P giữ Pi làm AMP tăng vọt, đi qua AMP deaminase → IMP → hypoxanthin → xanthin → acid uric. Đồng thời fructose bỏ qua rào PFK-1, đẩy carbon vào acetyl-CoA/DNL và tăng malonyl-CoA ức chế CPT-1."
    },
    {
      "id": "hmq-01-28",
      "chapterIdx": 1,
      "lessonId": "b-fructose-liver",
      "difficulty": "hard",
      "q": "Trong bệnh bất dung nạp fructose di truyền (HFI), vì sao ăn fructose, sucrose hoặc sorbitol lại dẫn đến hạ đường huyết nặng?",
      "options": [
        "Aldolase B tăng hoạt quá mức làm tiêu hủy toàn bộ glycogen cơ trong vài phút",
        "F1P tích tụ do thiếu aldolase B làm cạn Pi/ATP và ức chế trực tiếp cả phân giải glycogen lẫn tân tạo glucose tại gan",
        "Sorbitol khóa chặt kênh GLUT2 làm glucose không thể được hấp thu ở lòng ruột",
        "Thiếu aldolase B khiến F1P không thể giúp glucokinase gắn vào GKRP ở nhân tế bào gan"
      ],
      "answer": 1,
      "why": "Ở HFI, KHK-C vẫn phosphoryl hóa fructose thành F1P nhưng thiếu aldolase B để cắt, nên F1P ứ đọng, 'giam' Pi và làm cạn ATP, ức chế cả glycogenolysis lẫn tân tạo glucose. Do đó phải loại fructose, sucrose và sorbitol khỏi chế độ ăn."
    },
    {
      "id": "hmq-02-01",
      "chapterIdx": 2,
      "lessonId": "b-prebiotic-os",
      "difficulty": "easy",
      "q": "Phát biểu nào phân biệt ĐÚNG giữa prebiotic, probiotic, synbiotic và postbiotic?",
      "options": [
        "Prebiotic là vi sinh vật sống; probiotic là chất xơ không tiêu hóa được",
        "Synbiotic là sản phẩm chuyển hóa SCFA; postbiotic là hỗn hợp vi khuẩn và FOS",
        "Prebiotic là cơ chất kích thích chọn lọc vi khuẩn có lợi; probiotic là vi sinh vật sống; synbiotic là phối hợp cả hai; postbiotic là chất chuyển hóa/xác vi sinh vật có lợi",
        "Postbiotic là enzyme tiêu hóa của người; prebiotic chỉ gồm các đường tiêu hóa được như maltose"
      ],
      "answer": 2,
      "why": "Ba tiêu chí cổ điển của prebiotic là kháng tiêu hóa ở ruột non, lên men được ở đại tràng và kích thích chọn lọc vi khuẩn có lợi (Bifidobacterium, Lactobacillus). Synbiotic kết hợp pre- và probiotic; postbiotic là sản phẩm chuyển hóa (như SCFA) hoặc xác vi sinh vật có lợi."
    },
    {
      "id": "hmq-02-02",
      "chapterIdx": 2,
      "lessonId": "b-prebiotic-os",
      "difficulty": "easy",
      "q": "Sản phẩm lên men SCFA chính của prebiotic ở đại tràng (acetat : propionat : butyrat) có tỉ lệ xấp xỉ và giá trị năng lượng thu lại cho cơ thể là bao nhiêu?",
      "options": [
        "33 : 33 : 33 và khoảng 4 kcal/g như đường đơn",
        "20 : 60 : 20 và hoàn toàn 0 kcal/g",
        "60 : 20 : 20 và khoảng 9 kcal/g như lipid",
        "60 : 20 : 20 và khoảng 1–2 kcal/g"
      ],
      "answer": 3,
      "why": "Vi khuẩn đại tràng lên men prebiotic thành acetat : propionat : butyrat ≈ 60 : 20 : 20 (butyrat là nhiên liệu chính của tế bào đại tràng). Cơ thể thu ≈ 1–2 kcal/g, thấp hơn 4 kcal/g vì một phần năng lượng đi vào sinh khối vi khuẩn và khí."
    },
    {
      "id": "hmq-02-03",
      "chapterIdx": 2,
      "lessonId": "b-prebiotic-os",
      "difficulty": "easy",
      "q": "Ký hiệu cấu trúc GFn và độ trùng hợp (DP) của ba FOS tiêu biểu từ sucrose (1-kestose, nystose, 1F-fructofuranosylnystose) lần lượt là gì?",
      "options": [
        "1-kestose = GF₂ (DP 3); nystose = GF₃ (DP 4); 1F-fructofuranosylnystose = GF₄ (DP 5)",
        "1-kestose = GF₁ (DP 2); nystose = GF₂ (DP 3); 1F-fructofuranosylnystose = GF₃ (DP 4)",
        "1-kestose = F₂ (DP 2); nystose = F₃ (DP 3); 1F-fructofuranosylnystose = F₄ (DP 4)",
        "1-kestose = GF₃ (DP 4); nystose = GF₄ (DP 5); 1F-fructofuranosylnystose = GF₅ (DP 6)"
      ],
      "answer": 0,
      "why": "Trong GFn, G là 1 gốc glucose ở đầu (nối α1↔β2 với Fru như sucrose) và n là số gốc fructose nối tiếp nhau bằng β(2→1). Vì vậy GF₂ (kestose) có tổng DP = 3, GF₃ (nystose) có DP = 4, GF₄ có DP = 5."
    },
    {
      "id": "hmq-02-04",
      "chapterIdx": 2,
      "lessonId": "b-prebiotic-os",
      "difficulty": "easy",
      "q": "Chitooligosaccharid (COS) được định nghĩa bởi giới hạn kích thước phân tử và enzyme điều chế ưu tiên nào sau đây?",
      "options": [
        "DP > 100, M > 50 kDa; điều chế bằng α-amylase chịu nhiệt",
        "DP ≤ 20 (thường 2–10), M < 3,9 kDa; điều chế bằng chitosanase (EC 3.2.1.132)",
        "DP ≤ 5, M < 0,5 kDa; điều chế bằng exo-inulinase (EC 3.2.1.80)",
        "DP từ 20–50, M ≈ 15 kDa; điều chế bằng FTase (EC 2.4.1.9)"
      ],
      "answer": 1,
      "why": "COS là oligomer β1→4 của GlcN/GlcNAc cắt từ chitosan, có DP ≤ 20 (thường 2–10), M < 3,9 kDa. Phương pháp enzyme ưu tiên dùng chitosanase (endo, EC 3.2.1.132) tạo COS DP ≈ 2–6 trong điều kiện êm dịu (40–55 °C, pH 4,5–6)."
    },
    {
      "id": "hmq-02-05",
      "chapterIdx": 2,
      "lessonId": "b-prebiotic-os",
      "difficulty": "easy",
      "q": "Ghép ĐÚNG bộ ba: loại oligosaccharid – đơn vị chính – enzyme điều chế công nghiệp:",
      "options": [
        "FOS (galactose) – β-galactosidase; GOS (fructose) – FTase; COS (glucose) – pullulanase",
        "FOS (fructose + Glc) – chitosanase; GOS (xylose) – xylanase; COS (GlcN) – endo-inulinase",
        "FOS (fructose + Glc) – FTase hoặc endo-inulinase; GOS (galactose + Glc) – β-galactosidase; COS (GlcN/GlcNAc) – chitosanase",
        "FOS (glucose) – exo-inulinase; GOS (fructose) – β-amylase; COS (mannose) – lactase"
      ],
      "answer": 2,
      "why": "FOS gồm chuỗi fructose β(2→1) (+Glc đầu) điều chế bằng FTase/endo-inulinase; GOS gồm chuỗi galactose (+Glc đầu khử) điều chế bằng β-galactosidase; COS gồm GlcN/GlcNAc β(1→4) điều chế bằng chitosanase/chitinase."
    },
    {
      "id": "hmq-02-06",
      "chapterIdx": 2,
      "lessonId": "b-prebiotic-os",
      "difficulty": "medium",
      "q": "Vì sao FOS, GOS, COS và XOS đều đi qua ruột non gần như nguyên vẹn mà không bị enzyme tiêu hóa của người cắt?",
      "options": [
        "Chúng có khối lượng phân tử lớn hơn 100 kDa nên không tiếp cận được bề mặt niêm mạc",
        "Chúng tự tạo lớp màng sáp lipid không thấm nước ngay khi gặp acid dạ dày",
        "Chúng ức chế không thuận nghịch toàn bộ pepsin, trypsin và lipase ở tá tràng",
        "Enzyme người chỉ cắt α1→4, α1→6, sucrose và Gal-β1→4-Glc; không có enzyme cắt β2→1 fructan, β1→3/6 galactosid hay β1→4 glucosamin/xylosid"
      ],
      "answer": 3,
      "why": "Tính đặc hiệu liên kết của enzyme diềm bàn chải người rất hẹp. Do đó các liên kết β(2→1) (FOS), β1→3/β1→6 (GOS), β1→4 GlcN/GlcNAc (COS) và β1→4 xylose (XOS) kháng tiêu hóa và đi xuống đại tràng cho vi sinh vật lên men."
    },
    {
      "id": "hmq-02-07",
      "chapterIdx": 2,
      "lessonId": "b-prebiotic-os",
      "difficulty": "medium",
      "q": "Khi sản xuất FOS bằng phương pháp thủy phân fructan thực vật (chicory, atiso Jerusalem), tại sao phải dùng ENDO-inulinase mà tránh EXO-inulinase?",
      "options": [
        "Endo-inulinase cắt ngẫu nhiên bên trong β(2→1) tạo hỗn hợp DP 2–10; exo-inulinase cắt từng gốc đầu chuỗi tạo fructose đơn phân",
        "Exo-inulinase chỉ hoạt động ở nhiệt độ âm nên không thể ứng dụng ở quy mô công nghiệp",
        "Endo-inulinase cần dung dịch sucrose 80% w/v mới bắt đầu phản ứng tổng hợp",
        "Exo-inulinase cắt nhầm liên kết α(1→4) làm chuyển toàn bộ inulin thành tinh bột"
      ],
      "answer": 0,
      "why": "Endo-inulinase (EC 3.2.1.7) cắt ngẫu nhiên bên trong chuỗi β(2→1) tạo GFn và Fm đa dạng (DP 2–10). Exo-inulinase (EC 3.2.1.80) cắt từng gốc fructose ở đầu chuỗi nên chỉ thu fructose, không thu FOS."
    },
    {
      "id": "hmq-02-08",
      "chapterIdx": 2,
      "lessonId": "b-prebiotic-os",
      "difficulty": "medium",
      "q": "Cùng dùng enzyme β-galactosidase (EC 3.2.1.23) trên cơ chất lactose, yếu tố nào quyết định enzyme sẽ thủy phân lactose hay tổng hợp GOS (transgalactosyl hóa)?",
      "options": [
        "Cấu hình không gian D hay L của gốc galactose có trong phân tử sữa",
        "Chất nhận ở bước 2: lactose loãng thì H₂O tấn công trung gian galactosyl–enzyme (thủy phân); lactose rất đặc (30–50% w/v) thì đường thắng nước (tạo GOS)",
        "Phải đổi hẳn từ cơ chế giữ cấu hình sang đảo cấu hình bằng cách thêm EDTA",
        "Chỉ cần thêm HCl để pH xuống dưới 2,0 là phản ứng tự chuyển sang tổng hợp GOS"
      ],
      "answer": 1,
      "why": "β-Galactosidase tạo trung gian galactosyl–enzyme rồi thả Glc. Ở bước 2, nước và –OH của đường cạnh tranh nhau làm chất nhận: sữa loãng (5%) cho thủy phân, còn lactose đặc 30–50% w/v ở 40–60 °C ưu tiên transgalactosyl hóa tạo GOS."
    },
    {
      "id": "hmq-02-09",
      "chapterIdx": 2,
      "lessonId": "b-prebiotic-os",
      "difficulty": "medium",
      "q": "Ghép ĐÚNG nguồn β-galactosidase với kiểu liên kết chủ yếu trong sản phẩm GOS tạo thành:",
      "options": [
        "Bacillus circulans → β1→6; Kluyveromyces lactis → β1→4; Aspergillus oryzae → α1→4",
        "Bacillus circulans → β2→1; Kluyveromyces lactis → β1→3; Aspergillus oryzae → α1→6",
        "Bacillus circulans → β1→4; Kluyveromyces lactis → β1→6; Aspergillus oryzae → β1→3 và β1→6",
        "Cả ba nguồn vi sinh vật đều chỉ tạo duy nhất liên kết α1↔β2 giống sucrose"
      ],
      "answer": 2,
      "why": "Kiểu liên kết GOS phụ thuộc nguồn β-galactosidase: B. circulans ưu tiên β1→4; K. lactis ưu tiên β1→6; A. oryzae tạo chủ yếu β1→3 và β1→6. Trong sữa công thức trẻ em, thường phối GOS : FOS chuỗi dài = 9 : 1."
    },
    {
      "id": "hmq-02-10",
      "chapterIdx": 2,
      "lessonId": "b-prebiotic-os",
      "difficulty": "medium",
      "q": "So sánh tính khử và điện tích giữa FOS (dạng GFn), GOS và COS ở pH acid nhẹ (< 6,5):",
      "options": [
        "Cả GFn, GOS và COS đều mang điện âm và không có tính khử",
        "GFn có tính khử mạnh nhất; GOS không khử; COS trung tính hoàn toàn",
        "GFn và GOS đều mang điện dương giống nhau; chỉ COS có tính khử",
        "GFn không khử, trung tính; GOS có tính khử (đầu Glc), trung tính; COS có tính khử và mang điện dương (–NH₃⁺)"
      ],
      "answer": 3,
      "why": "GFn khóa cả hai carbon anomer (Glc α1↔β2 Fru) nên không khử (khác Fm có đầu khử); GOS luôn kết thúc bằng Glc nên có tính khử; chỉ COS mang nhóm amin (pKa ≈ 6,3–6,5) nên là polycation ở pH < 6,5."
    },
    {
      "id": "hmq-02-11",
      "chapterIdx": 2,
      "lessonId": "b-prebiotic-os",
      "difficulty": "medium",
      "q": "Vì sao chitosan không tan ở pH trung tính nhưng COS (mảnh ngắn của nó) vẫn tan tốt trong nước ở nhiều mức pH?",
      "options": [
        "Khi mất điện tích –NH₃⁺ (pKa ≈ 6,3–6,5), chuỗi chitosan dài kết tụ bằng liên kết hydro nên tủa; COS ngắn ít tiếp xúc liên chuỗi và giàu nhóm phân cực nên vẫn tan",
        "COS được ester hóa hoàn toàn với acid béo mạch dài nên tạo hạt nhũ tương ổn định trong nước ở mọi pH, còn chitosan thì không có nhóm ester",
        "Nhóm –NH₂ của chitosan có pKa ≈ 12 còn COS có pKa ≈ 1 nên COS luôn mang điện tích âm rất mạnh và tự đẩy nhau trong môi trường pH 7",
        "COS chỉ chứa các gốc fructose dạng vòng 5 cạnh furanose không tạo được liên kết hydro liên chuỗi nên không bao giờ kết tủa khi trung hòa"
      ],
      "answer": 0,
      "why": "Nhóm –NH₂ của chitosan/COS có pKa ≈ 6,3–6,5. Ở pH ≥ 6,5–7, mất điện tích dương nên chuỗi dài chitosan dễ xếp sát và tủa/tạo gel; COS ngắn khó kết tụ hơn nên tan tốt (trừ khi DP gần 20 hoặc DD thấp)."
    },
    {
      "id": "hmq-02-12",
      "chapterIdx": 2,
      "lessonId": "b-prebiotic-os",
      "difficulty": "medium",
      "q": "So sánh malto-oligosaccharid (MOS) và xylooligosaccharid (XOS), nhận định nào ĐÚNG?",
      "options": [
        "MOS (α1→4) kháng tiêu hóa hoàn toàn và tạo 1 kcal/g; XOS (β1→4) bị amylase người cắt dễ dàng",
        "MOS (α1→4) tiêu hóa được thành glucose (≈ 4 kcal/g) nên không phải prebiotic điển hình; XOS (β1→4 xylose) là prebiotic bền acid/nhiệt hơn FOS",
        "XOS chỉ điều chế từ sữa bò bằng β-galactosidase; MOS chiết từ vỏ tôm cua",
        "MOS trong tài liệu hóa sinh thực phẩm luôn đồng nghĩa với mannan-oligosaccharid"
      ],
      "answer": 1,
      "why": "Malto-oligosaccharid (glucose α1→4, DP 2–10) là đích của α-amylase và maltase–glucoamylase nên tiêu hóa thành glucose (4 kcal/g), không phải prebiotic điển hình. XOS (xylose β1→4, từ xylan bằng endo-β-1,4-xylanase) bền acid/nhiệt hơn FOS."
    },
    {
      "id": "hmq-02-13",
      "chapterIdx": 2,
      "lessonId": "b-prebiotic-os",
      "difficulty": "hard",
      "q": "Vì sao FOS kém bền hơn XOS khi thanh trùng ở môi trường acid (pH < 4, đun nóng)?",
      "options": [
        "Vì XOS mang điện dương đẩy ion H⁺ ra khỏi liên kết glycosid",
        "Vì FOS chứa toàn bộ liên kết α(1→4) dễ bị acid cắt giống tinh bột",
        "Vì fructose trong FOS ở dạng vòng 5 cạnh furanose, liên kết fructofuranosid dễ bị acid thủy phân hơn vòng 6 cạnh pyranose của xylose trong XOS",
        "Vì FOS bị kết tủa hoàn toàn thành cellulose không tan ngay khi pH giảm dưới 6"
      ],
      "answer": 2,
      "why": "Sự khác biệt nằm ở cấu trúc vòng đường: fructose ở dạng furanose (vòng 5) có liên kết glycosid nhạy cảm với xúc tác acid + nhiệt hơn nhiều so với đường pyranose (vòng 6) như xylose trong XOS."
    },
    {
      "id": "hmq-02-14",
      "chapterIdx": 2,
      "lessonId": "b-prebiotic-os",
      "difficulty": "hard",
      "q": "Trong sản xuất GOS từ lactose đặc, vì sao phải theo dõi và đun bất hoạt enzyme đúng đỉnh (thường khi lactose chuyển hóa 50–60%), dù hiệu suất GOS chỉ đạt ≈ 30–45%?",
      "options": [
        "Vì quá thời điểm đó glucose sẽ chuyển ngược thành chitosan kết tủa kín bể phản ứng",
        "Vì β-galactosidase bị biến tính thành chất độc sau đúng 10 phút ủ ở 40 °C",
        "Vì ở nồng độ lactose thấp, GOS sẽ tự chuyển thành tinh bột không tan",
        "Vì GOS là sản phẩm trung gian: khi lactose cạn dần, nước thắng cạnh tranh và chính β-galactosidase quay lại thủy phân GOS đã tạo"
      ],
      "answer": 3,
      "why": "Phản ứng tổng hợp GOS là động học sản phẩm trung gian. Ban đầu transgalactosyl hóa chiếm ưu thế, nhưng khi lactose giảm sâu, enzyme cắt lại chính GOS thành Glc và Gal khiến hàm lượng GOS giảm sau đỉnh."
    },
    {
      "id": "hmq-02-15",
      "chapterIdx": 2,
      "lessonId": "b-prebiotic-os",
      "difficulty": "hard",
      "q": "Khi viết phản đề cho luận điểm 'COS là prebiotic vượt trội hơn FOS và GOS', luận cứ nào chính xác và bám sát bằng chứng nhất?",
      "options": [
        "Hoạt tính phụ thuộc DP, DD, PA và phân bố M; thử nghiệm prebiotic trên người chưa nhất quán (có nghiên cứu không tăng Bifidobacterium), hơn nữa nguồn giáp xác có nguy cơ dị ứng hải sản",
        "COS hoàn toàn không tan trong nước ở mọi pH nên không thể xuống tới đại tràng, không lên men tạo được SCFA và chỉ đóng vai trò chất xơ trơ giống cellulose",
        "COS cung cấp khoảng 9 kcal/g như lipid và làm đường huyết tăng nhanh gấp đôi glucose tinh khiết, nên chống chỉ định tuyệt đối ở mọi đối tượng có nguy cơ rối loạn chuyển hóa",
        "COS mang điện tích âm mạnh do nhiều nhóm carboxyl tự do nên bị đẩy khỏi màng tế bào vi khuẩn Gram âm và hoàn toàn mất hoạt tính kháng khuẩn in vitro"
      ],
      "answer": 0,
      "why": "Tuy COS là polycation có khả năng kháng khuẩn (gắn LPS/acid teichoic) và lên men tạo SCFA in vitro, nhưng là hỗn hợp phụ thuộc 4 thông số (DP, DD, PA, phân bố M) và bằng chứng prebiotic trên người chưa nhất quán nên chỉ gọi là 'prebiotic tiềm năng'."
    },
    {
      "id": "hmq-02-16",
      "chapterIdx": 2,
      "lessonId": "b-prebiotic-os",
      "difficulty": "hard",
      "q": "Điều kiện chung bắt buộc trong tổng hợp FOS từ sucrose (FTase) lẫn tổng hợp GOS từ lactose (β-galactosidase) là phải dùng nồng độ cơ chất rất cao (50–80% và 30–50% w/v). Vì sao, và phụ phẩm nào ức chế FTase cần lưu ý?",
      "options": [
        "Để tạo môi trường kiềm pH > 10; phụ phẩm ức chế FTase là galactose tự do",
        "Để phân tử đường thắng cạnh tranh với H₂O ở bước chuyển gốc; phụ phẩm glucose tích tụ sẽ ức chế FTase",
        "Để biến tính bớt enzyme tránh cắt quá nhanh; phụ phẩm ức chế là acid béo chuỗi ngắn",
        "Để đảm bảo nhiệt độ sôi giảm xuống dưới 40 °C; phụ phẩm ức chế là NaCl"
      ],
      "answer": 1,
      "why": "Cả hai đều là phản ứng chuyển gốc (transglycosyl hóa) cạnh tranh trực tiếp với thủy phân bởi nước, nên bắt buộc phải giữ cơ chất rất đặc để hạn chế hoạt độ nước. Trong tổng hợp FOS từ sucrose (hiệu suất 55–60%), glucose sinh ra ức chế FTase nên cần loại bỏ."
    },
    {
      "id": "hmq-03-01",
      "chapterIdx": 3,
      "lessonId": "b-polysaccharide",
      "difficulty": "easy",
      "q": "Quy luật liên hệ giữa kiểu liên kết glycosid, hình dạng chuỗi và chức năng sinh học của polysaccharid nào sau đây ĐÚNG?",
      "options": [
        "α(1→4): sợi thẳng, cấu trúc; β(1→4): cuộn xoắn, dự trữ; α(1→6): không tạo nhánh",
        "α(1→4): tạo điểm nhánh; β(1→4): dự trữ nhanh; α(1→6): khung thành tế bào",
        "α(1→4): cuộn xoắn, dự trữ dễ thủy phân; β(1→4): chuỗi thẳng, cấu trúc bền; α(1→6): tạo điểm nhánh",
        "Cả α(1→4) và β(1→4) đều cuộn xoắn giống nhau và chỉ khác nhau ở độ ngọt"
      ],
      "answer": 2,
      "why": "Ở α(1→4), mỗi gốc nghiêng một góc khiến chuỗi xoắn gọn (dự trữ, dễ thủy phân). Ở β(1→4), mỗi gốc xoay 180° tạo sợi thẳng kết bó hydro bền (cấu trúc: cellulose, chitin, xylan). Liên kết α(1→6) tạo điểm nhánh."
    },
    {
      "id": "hmq-03-02",
      "chapterIdx": 3,
      "lessonId": "b-polysaccharide",
      "difficulty": "easy",
      "q": "Tỉ lệ amylose điển hình trong tinh bột thường, gạo nếp (waxy) và gạo tẻ lần lượt khoảng bao nhiêu?",
      "options": [
        "70–80%, 50–70% và 85–90%",
        "0–2%, 20–30% và 50–70%",
        "50–70%, 15–25% và 0–2%",
        "20–30%, 0–2% và 15–25%"
      ],
      "answer": 3,
      "why": "Tinh bột thường có ≈ 20–30% amylose và 70–80% amylopectin. Tinh bột/gạo nếp gần như 100% amylopectin (0–2% amylose); gạo tẻ ≈ 15–25%; còn giống ngô giàu amylose đạt 50–70% trở lên."
    },
    {
      "id": "hmq-03-03",
      "chapterIdx": 3,
      "lessonId": "b-polysaccharide",
      "difficulty": "easy",
      "q": "Khi nhỏ dung dịch iod (I₂/KI), màu sắc đặc trưng của amylose, amylopectin, glycogen và cellulose lần lượt là gì?",
      "options": [
        "Xanh đậm (≈ 620 nm) – tím đỏ (≈ 530–550 nm) – nâu đỏ – không màu",
        "Tím đỏ – xanh đậm – không màu – nâu đỏ",
        "Không màu – nâu đỏ – xanh đậm – tím đỏ",
        "Nâu đỏ – không màu – tím đỏ – xanh đậm"
      ],
      "answer": 0,
      "why": "Polyiodid chui vào lòng xoắn α(1→4) kỵ nước: xoắn dài (amylose) cho xanh đậm (≈ 620 nm); nhánh ngắn hơn (amylopectin) cho tím đỏ (≈ 530–550 nm); glycogen nhánh rất dày cho nâu đỏ; cellulose không có xoắn α nên không màu."
    },
    {
      "id": "hmq-03-04",
      "chapterIdx": 3,
      "lessonId": "b-polysaccharide",
      "difficulty": "medium",
      "q": "Tập hợp nào sau đây CHỈ gồm các homopolysaccharid?",
      "options": [
        "Tinh bột, pectin, agar, alginat",
        "Tinh bột, glycogen, cellulose, chitin, dextran",
        "Glycogen, glycosaminoglycan, heparin, hyaluronan",
        "Cellulose, agar, chitin, pectin"
      ],
      "answer": 1,
      "why": "Homopolysaccharid chỉ cấu tạo từ một loại đơn phân (tinh bột, glycogen, cellulose, dextran từ glucose; chitin từ GlcNAc). Pectin, agar, alginat và glycosaminoglycan (heparin, hyaluronan) là heteropolysaccharid."
    },
    {
      "id": "hmq-03-05",
      "chapterIdx": 3,
      "lessonId": "b-polysaccharide",
      "difficulty": "medium",
      "q": "Phát biểu nào mô tả CHÍNH XÁC cấu trúc phân tử của amylose so với amylopectin?",
      "options": [
        "Amylose có DP 10⁴–10⁵ và chứa khoảng 1 nhánh α(1→6) mỗi 24–30 gốc glucose",
        "Amylopectin có mạch thẳng xoắn 6 gốc/vòng và khối lượng nhỏ hơn nhiều so với amylose",
        "Amylose thẳng α(1→4), xoắn ≈ 6 gốc/vòng, DP 500–6000; amylopectin có thêm nhánh α(1→6) mỗi 24–30 gốc (≈ 4–5%), DP 10⁴–10⁵, gồm chuỗi A, B và 1 chuỗi C",
        "Cả amylose và amylopectin đều có nhiều chuỗi C mang đầu khử phân bố đều ở đầu mỗi nhánh"
      ],
      "answer": 2,
      "why": "Amylose (DP 500–6000) có lòng xoắn kỵ nước (6 gốc/vòng) giữ được iod, lipid. Amylopectin (M ≈ 10⁷–10⁹ Da) có cấu trúc chùm gồm nhiều chuỗi A (không nhánh), chuỗi B (mang nhánh) và chỉ duy nhất 1 chuỗi C mang đầu khử."
    },
    {
      "id": "hmq-03-06",
      "chapterIdx": 3,
      "lessonId": "b-polysaccharide",
      "difficulty": "medium",
      "q": "Glycogen khác amylopectin ở đặc điểm cấu trúc – lý hóa nào sau đây?",
      "options": [
        "Glycogen có thêm liên kết β(1→4) xen kẽ nên người chỉ tiêu hóa được một nửa",
        "Glycogen thưa nhánh hơn (mỗi 50–60 gốc mới có 1 nhánh) nên khó huy động hơn",
        "Glycogen có khối lượng phân tử lớn hơn nhiều và tạo vùng tinh thể chặt giống hạt tinh bột sống",
        "Glycogen phân nhánh dày hơn (mỗi 8–12 gốc có 1 nhánh α1→6), M nhỏ hơn, không có vùng tinh thể nên tan và huy động nhanh"
      ],
      "answer": 3,
      "why": "Nhờ mật độ nhánh cao (8–12 gốc/nhánh so với 24–30 ở amylopectin), glycogen có rất nhiều đầu không khử cho enzyme phân giải bám nhanh, không tạo vùng tinh thể và cho màu nâu đỏ với iod."
    },
    {
      "id": "hmq-03-07",
      "chapterIdx": 3,
      "lessonId": "b-polysaccharide",
      "difficulty": "medium",
      "q": "Khi phân biệt hai tính chất lưu biến là ĐỘ NHỚT (viscosity) và ĐỘ CỨNG CỦA GEL ở dung dịch tinh bột, nhận định nào ĐÚNG?",
      "options": [
        "Amylopectin (M cực lớn, phân nhánh) quyết định độ nhớt và dính cao, trong, bền; amylose cho độ nhớt thấp hơn khi nóng nhưng tạo gel cứng, đục khi nguội",
        "Amylose tạo hồ nhớt và dính hơn rất nhiều so với amylopectin ngay khi còn nóng",
        "Amylopectin không trương nở và không tạo độ nhớt mà chỉ tạo gel cứng đục giống thạch",
        "Tinh bột nếp (gần 100% amylopectin) luôn cho khối gel cứng và rời giống cơm tẻ nguội"
      ],
      "answer": 0,
      "why": "Nhớt và gel là hai tính chất khác nhau: amylopectin có nhánh chiếm thể tích lớn, M = 10⁷–10⁹ Da nên tạo hồ nhớt, dẻo, dính. Amylose thẳng dễ nối hydro thành mạng nên tạo gel cứng, đục khi nguội."
    },
    {
      "id": "hmq-03-08",
      "chapterIdx": 3,
      "lessonId": "b-polysaccharide",
      "difficulty": "medium",
      "q": "Vì sao khi trả lời câu hỏi 'amylose hay amylopectin tan tốt hơn trong nước?' bắt buộc phải tách rõ hai mức độ?",
      "options": [
        "Vì amylose tan tốt trong nước lạnh 4 °C, còn amylopectin chỉ tan trong dung môi hữu cơ",
        "Ở mức hạt trong nước nóng, amylose nhỏ hơn thoát ra trước và tan; nhưng ở mức độ bền dung dịch khi nguội, amylose dễ kết tủa do nối hydro song song còn amylopectin cho keo bền",
        "Vì amylopectin bị phân hủy thành glucose ngay khi gặp nước nóng còn amylose thì không",
        "Vì cả hai đều là phân tử nhỏ tan vô hạn trong nước nhưng chỉ khác màu với thuốc thử iod"
      ],
      "answer": 1,
      "why": "Nói tuyệt đối 'amylose tan, amylopectin không tan' chỉ đúng một nửa ở mức hạt. Thực tế khi đã phân tán hết, nhánh của amylopectin cản trở xếp song song nên tạo dung dịch keo bền, còn dung dịch amylose kém bền và dễ tủa khi nguội."
    },
    {
      "id": "hmq-03-09",
      "chapterIdx": 3,
      "lessonId": "b-polysaccharide",
      "difficulty": "hard",
      "q": "Phát biểu nào sau đây đúng nhất khi so sánh tính khử và khả năng bị enzyme exo tấn công của amylose và amylopectin?",
      "options": [
        "Amylose không có tính khử vì mạch thẳng, còn amylopectin khử mạnh nhờ có rất nhiều nhánh",
        "Amylopectin không khử vì mọi C1 đều bị khóa ở điểm nhánh, còn amylose khử mạnh với Benedict",
        "Cả hai đều chỉ có ĐÚNG 1 đầu khử/phân tử nên tính khử rất yếu (DE ≈ 0); riêng amylopectin có rất nhiều đầu không khử nên enzyme exo bám và cắt nhanh",
        "Số đầu khử của amylopectin bằng đúng số lượng chuỗi A cộng thêm số lượng chuỗi B"
      ],
      "answer": 2,
      "why": "Mỗi phân tử amylose hay amylopectin đều chỉ có duy nhất 1 gốc glucose còn OH anomer C1 tự do (ở chuỗi C duy nhất). Vì thế cả hai đều âm tính Benedict/Fehling; nhưng nhiều đầu không khử giúp enzyme exo (β-amylase, glucoamylase) tấn công amylopectin nhanh."
    },
    {
      "id": "hmq-03-10",
      "chapterIdx": 3,
      "lessonId": "b-polysaccharide",
      "difficulty": "hard",
      "q": "Một mẫu maltodextrin thu được sau thủy phân tinh bột có độ trùng hợp trung bình DP = 10. Chỉ số đương lượng dextrose (DE) xấp xỉ của mẫu này là bao nhiêu, và chỉ số DE tăng lên khi thủy phân vì lý do nào?",
      "options": [
        "DE ≈ 100; vì mỗi liên kết bị cắt làm mất đi một nhóm carboxyl tự do",
        "DE ≈ 50; vì tương đương với một phân tử maltose nguyên chất",
        "DE ≈ 1; vì phân tử tinh bột chưa tạo ra đủ số đầu không khử",
        "DE ≈ 10; vì DE ≈ 100/DP và mỗi liên kết glycosid bị cắt tạo thêm một đầu khử mới"
      ],
      "answer": 3,
      "why": "DE là % lực khử tính theo glucose trên chất khô, xấp xỉ 100/DP trung bình (tinh bột ≈ 0, maltose ≈ 50, glucose = 100). Với DP = 10 thì DE ≈ 10. Mỗi vết cắt giải phóng 1 đầu khử C1 tự do mới nên DE tăng dần."
    },
    {
      "id": "hmq-03-11",
      "chapterIdx": 3,
      "lessonId": "b-starch-hydrolysis",
      "difficulty": "easy",
      "q": "Cặp mã EC – kiểu cắt – sản phẩm chính nào sau đây mô tả ĐÚNG ba enzyme α-, β- và γ-amylase?",
      "options": [
        "α (3.2.1.1, endo) → dextrin, maltose; β (3.2.1.2, exo) → β-maltose; γ (3.2.1.3, exo) → β-D-glucose",
        "α (3.2.1.1, exo) → β-D-glucose; β (3.2.1.2, endo) → dextrin; γ (3.2.1.3, endo) → maltose",
        "α (3.2.1.2, endo) → β-maltose; β (3.2.1.1, exo) → α-glucose; γ (3.2.1.41, exo) → isomaltose",
        "α (3.2.1.3, endo) → glucose; β (3.2.1.2, exo) → β-limit dextrin; γ (3.2.1.1, exo) → maltotriose"
      ],
      "answer": 0,
      "why": "α-amylase (EC 3.2.1.1) là endo-amylase giảm nhớt nhanh; β-amylase (EC 3.2.1.2) là exo-amylase gỡ từng β-maltose từ đầu không khử; γ-amylase/glucoamylase (EC 3.2.1.3) là exo-amylase gỡ từng β-D-glucose và cắt được cả α(1→6) chậm."
    },
    {
      "id": "hmq-03-12",
      "chapterIdx": 3,
      "lessonId": "b-starch-hydrolysis",
      "difficulty": "easy",
      "q": "Điều kiện pH và nhiệt độ tối ưu điển hình của γ-amylase (glucoamylase) trong công đoạn đường hóa tạo glucose là bao nhiêu?",
      "options": [
        "pH 5,5–6,5 và nhiệt độ 95–105 °C",
        "pH 4,0–4,5 và nhiệt độ 55–60 °C",
        "pH 7,5–8,0 và nhiệt độ 37 °C",
        "pH 5,0–6,0 và nhiệt độ 75–85 °C"
      ],
      "answer": 1,
      "why": "Glucoamylase ưa pH thấp (4,0–4,5) và ≈ 55–60 °C (24–72 giờ) để cho DX 95–97%. Hóa lỏng bằng α-amylase chịu nhiệt chạy ở pH 5,5–6,5, 95–105 °C; đồng phân hóa HFCS-42 bằng glucose isomerase chạy ở pH 7,5–8,0, 55–60 °C."
    },
    {
      "id": "hmq-03-13",
      "chapterIdx": 3,
      "lessonId": "b-starch-hydrolysis",
      "difficulty": "easy",
      "q": "Vì sao huyết thanh người bình thường không chứa tinh bột nhưng vẫn đo được hoạt độ α-amylase?",
      "options": [
        "Do hồng cầu tự tổng hợp tinh bột nội sinh để dự phòng cho xét nghiệm",
        "Do các phân tử lipid trong lipoprotein được máy quang phổ đọc nhầm thành tinh bột",
        "Do amylase tiết từ tụy và tuyến nước bọt vào máu; hoạt độ là khả năng xúc tác và cơ chất được thêm vào ống đo",
        "Do thuốc thử luôn chứa sẵn tinh bột hòa tan được tiêm vào tĩnh mạch bệnh nhân trước khi lấy máu"
      ],
      "answer": 2,
      "why": "Amylase là enzyme ngoại tiết (tụy, nước bọt) có một phần vào máu. Khi đo hoạt độ, ta tự thêm cơ chất (tinh bột hoặc CNP-G3/EPS-G7) cùng đệm có Ca²⁺/Cl⁻ vào ống phản ứng; tránh dùng EDTA, citrat, oxalat vì chelat mất Ca²⁺."
    },
    {
      "id": "hmq-03-14",
      "chapterIdx": 3,
      "lessonId": "b-starch-hydrolysis",
      "difficulty": "medium",
      "q": "Tại sao gọi là 'β-amylase' dù enzyme này chỉ cắt liên kết α(1→4) chứ không cắt liên kết β?",
      "options": [
        "Vì nó chỉ hoạt động trên chuỗi β-glucan của đại mạch và cellulose",
        "Vì cấu trúc bậc 2 của nó chỉ gồm toàn phiến gấp β không có xoắn α",
        "Vì nó sử dụng hai bước giữ cấu hình để giải phóng α-maltose bền vững",
        "Vì nó theo cơ chế đảo cấu hình 1 bước (nước tấn công C1 từ phía đối diện) nên sản phẩm giải phóng là β-maltose"
      ],
      "answer": 3,
      "why": "α-amylase đi qua trung gian glycosyl–enzyme cộng hóa trị (2 bước giữ cấu hình → dạng α). β-amylase và glucoamylase dùng 2 gốc Glu xúc tác nước tấn công thẳng phía đối diện (1 bước đảo cấu hình → β-maltose / β-D-glucose)."
    },
    {
      "id": "hmq-03-15",
      "chapterIdx": 3,
      "lessonId": "b-starch-hydrolysis",
      "difficulty": "medium",
      "q": "So sánh cofactor và chất ức chế đặc trưng giữa α-amylase và β-amylase:",
      "options": [
        "α-amylase cần Ca²⁺ (giữ bền nhiệt; Cl⁻ hoạt hóa enzyme động vật) nên bị chelat ức chế; β-amylase không cần Ca²⁺ nhưng có nhóm –SH nên nhạy kim loại nặng (Hg, Cu, Ag)",
        "β-amylase phụ thuộc chặt vào Ca²⁺; α-amylase nhạy mạnh với EDTA nhưng không cần ion kim loại",
        "Cả hai enzyme đều bắt buộc có Zn²⁺ và Mg²⁺ giống enzyme ALP và kinase",
        "α-amylase bị ức chế bởi NaCl; β-amylase chịu nhiệt tốt hơn nhờ cầu disulfid với ion Ca²⁺"
      ],
      "answer": 0,
      "why": "Ca²⁺ giúp α-amylase giữ cấu trúc và chịu nhiệt (20–80 ppm khi hóa lỏng), nên EDTA/citrat/oxalat/fluorid ức chế mạnh. β-amylase có nhóm thiol –SH quan trọng nên bị ức chế bởi Hg, Cu, Ag và tác nhân alkyl hóa."
    },
    {
      "id": "hmq-03-16",
      "chapterIdx": 3,
      "lessonId": "b-starch-hydrolysis",
      "difficulty": "medium",
      "q": "Vì sao α-amylase làm giảm độ nhớt hồ tinh bột nhanh hơn gấp nhiều lần so với β-amylase cùng số liên kết bị cắt, và thứ tự màu iod khi hóa lỏng là gì?",
      "options": [
        "Vì α-amylase là exo nên cắt ngắn từ từ; màu iod đi từ không màu → đỏ → tím → xanh",
        "Vì α-amylase là endo chia đôi phân tử lớn làm DP trung bình tụt nhanh; màu iod đi từ xanh → tím → đỏ → nâu → không màu",
        "Vì β-amylase chỉ tạo dextrin rất ngắn làm hồ đặc hơn; màu iod luôn giữ xanh đậm",
        "Vì α-amylase cắt chọn lọc toàn bộ liên kết α(1→6) ngay từ đầu"
      ],
      "answer": 1,
      "why": "Chỉ vài % vết cắt ngẫu nhiên bên trong chuỗi (endo) của α-amylase đã chia đôi các đại phân tử làm độ nhớt và màu xanh iod tụt nhanh. β-amylase (exo) mỗi lần chỉ bứt 2 gốc ở đầu nên phân tử lớn giữ kích thước khá lâu."
    },
    {
      "id": "hmq-03-17",
      "chapterIdx": 3,
      "lessonId": "b-starch-hydrolysis",
      "difficulty": "medium",
      "q": "Bổ sung enzyme cắt nhánh pullulanase (EC 3.2.1.41) vào giai đoạn đường hóa bằng β-amylase đem lại hiệu quả gì?",
      "options": [
        "Cắt bỏ liên kết β(1→4) để nâng hiệu suất glucose lên 100%",
        "Chuyển toàn bộ maltose thành HFCS-42 mà không cần glucose isomerase",
        "Cắt các điểm nhánh α(1→6) của β-limit dextrin (≈ 40–45% amylopectin), nâng hiệu suất xirô maltose từ ≈ 60% lên ≈ 75–80%",
        "Làm bất hoạt sớm β-amylase để tránh xuất hiện vị ngọt đậm trong dịch nha"
      ],
      "answer": 2,
      "why": "β-amylase dừng cách điểm nhánh α(1→6) 2–3 gốc, để lại β-limit dextrin (≈ 40–45% amylopectin), nên cả tinh bột chỉ ra ≈ 60–65% maltose. Pullulanase (pH 4,5–5,5, 55–60 °C) cắt nhánh α(1→6) giúp tăng hiệu suất maltose lên ≈ 75–80%."
    },
    {
      "id": "hmq-03-18",
      "chapterIdx": 3,
      "lessonId": "b-starch-hydrolysis",
      "difficulty": "hard",
      "q": "Trong nấu dịch nha/đường mạch nha có sẵn cả α- và β-amylase, vì sao phải nghỉ nhiệt ở 60–65 °C cho β-amylase TRƯỚC rồi mới nâng lên 70–72 °C cho α-amylase?",
      "options": [
        "Vì β-amylase chỉ hoạt động được sau khi α-amylase đã bị phá hủy hoàn toàn ở 95 °C",
        "Vì α-amylase làm việc mạnh nhất ở 40 °C và mất hoàn toàn hoạt tính trên 60 °C",
        "Vì β-amylase là endo-amylase nên cần mở trước các nhánh α(1→6) cho α-amylase",
        "Vì β kém bền nhiệt (hỏng nhanh ở 65–70 °C); hơn nữa nếu α đi trước quá mức sẽ tạo maltotriose và α-limit dextrin cản trở β làm giảm maltose"
      ],
      "answer": 3,
      "why": "Lịch nấu chuẩn là 62–65 °C (β) → 70–72 °C (α) → 76–78 °C (bất hoạt). Nếu nâng nóng ngay, β bị bất hoạt và α tạo nhiều dextrin ngắn/maltotriose/α-limit dextrin khó cắt. Phản đề công nghiệp: hóa lỏng nhẹ bằng α chịu nhiệt (DE 5–10) trước rồi mới hạ nhiệt cho β ± pullulanase."
    },
    {
      "id": "hmq-03-19",
      "chapterIdx": 3,
      "lessonId": "b-starch-hydrolysis",
      "difficulty": "hard",
      "q": "Thủy phân hoàn toàn 100 kg tinh bột khô bằng glucoamylase (DX đạt 95–97%). Vì sao hiệu suất không đạt 100% và khối lượng glucose lý thuyết (nếu đạt 100%) xấp xỉ bao nhiêu?",
      "options": [
        "Phản ứng đảo (reversion) của glucoamylase ở chất khô/glucose cao ghép lại thành isomaltose (α1→6) và maltose; khối lượng lý thuyết ≈ 111 kg (×1,11)",
        "Glucoamylase bị bất hoạt bởi oxygen ở 60 °C; khối lượng lý thuyết ≈ 90 kg (×0,90)",
        "Glucoamylase chỉ cắt được amylose không cắt được amylopectin; khối lượng lý thuyết ≈ 105,5 kg (×1,055)",
        "Tất cả glucose tự chuyển hóa thành sorbitol trong bồn đường hóa; khối lượng lý thuyết ≈ 100 kg"
      ],
      "answer": 0,
      "why": "Thủy phân thêm H₂O nên hệ số khối lượng tinh bột → glucose là 180/162 ≈ 1,11 (→ maltose là 342/324 ≈ 1,055). Do nồng độ glucose và chất khô cao, glucoamylase xúc tác phản ứng đảo tạo isomaltose/maltose nên DX dừng ở ≈ 95–97%."
    },
    {
      "id": "hmq-03-20",
      "chapterIdx": 3,
      "lessonId": "b-starch-hydrolysis",
      "difficulty": "hard",
      "q": "Nhận định nào sau đây ĐÚNG về cả ba phương pháp quang phổ đo hoạt độ amylase (mất màu iod, cơ chất CNP-G3/EPS-G7, DNS) và vai trò hạ pH/nhiệt khi chuyển sang đường hóa?",
      "options": [
        "Cơ chất CNP-G3 đo sự giảm A ở 540 nm; hạ pH xuống 4,0–4,5 để hoạt hóa mạnh hơn α-amylase chịu nhiệt",
        "CNP-G3/EPS-G7 đo tăng A ở ≈ 405 nm, DNS đo đường khử ở ≈ 540 nm; hạ nhiệt (55–60 °C) và pH (4–5,5) làm α chịu nhiệt tự bất hoạt, giảm phản ứng Maillard",
        "Phép đo iod ghi nhận sự tăng nhanh độ hấp thụ ở 620 nm theo thời gian",
        "DNS không cần thêm cơ chất tinh bột vào mẫu huyết thanh và luôn chạy tốt với mẫu EDTA"
      ],
      "answer": 1,
      "why": "Amylase làm mất màu tinh bột–iod (giảm A vùng đỏ), tăng A ở 405 nm với cơ chất tổng hợp (CNP-G3/EPS-G7) và tăng A ở 540 nm với DNS (đường khử). Hạ nhiệt & pH khi đường hóa vừa phù hợp β/γ vừa tắt α chịu nhiệt và giảm sẫm màu Maillard."
    },
    {
      "id": "hmq-04-01",
      "chapterIdx": 4,
      "lessonId": "b-protein",
      "difficulty": "easy",
      "q": "Khi một protein bị biến tính bởi nhiệt độ cao hoặc urea, cấu trúc bậc mấy KHÔNG bị phá hủy?",
      "options": [
        "Cấu trúc bậc 2 (xoắn α, phiến gấp β)",
        "Cấu trúc bậc 3 (cuộn gập không gian)",
        "Cấu trúc bậc 1 (trình tự acid amin nối bởi liên kết peptid)",
        "Cấu trúc bậc 4 (sự lắp ghép giữa các tiểu đơn vị)"
      ],
      "answer": 2,
      "why": "Biến tính làm mất cấu trúc bậc 2, 3, 4 (phá liên kết hydro, tương tác kỵ nước, cầu muối, cầu disulfid nếu có chất khử), nhưng liên kết peptid cộng hóa trị của bậc 1 rất bền nên vẫn còn nguyên."
    },
    {
      "id": "hmq-04-02",
      "chapterIdx": 4,
      "lessonId": "b-protein",
      "difficulty": "easy",
      "q": "Trên bản điện di protein huyết thanh bằng gel agarose ở pH 8,6, năm phân đoạn chạy từ gần cực dương (+) nhất về phía điểm đặt mẫu theo thứ tự nào?",
      "options": [
        "γ → β → α₂ → α₁ → albumin",
        "Albumin → γ → β → α₂ → α₁",
        "α₁ → albumin → α₂ → γ → β",
        "Albumin (55–65%) → α₁ → α₂ → β → γ (12–20%)"
      ],
      "answer": 3,
      "why": "Ở pH 8,6 hầu hết protein huyết thanh tích điện âm nên cùng chạy về cực dương; albumin âm nhất nên chạy xa nhất, theo sau là α₁ (α₁-antitrypsin), α₂ (haptoglobin, ceruloplasmin), β (transferrin, LDL, C3) và γ (immunoglobulin)."
    },
    {
      "id": "hmq-04-03",
      "chapterIdx": 4,
      "lessonId": "b-protein",
      "difficulty": "easy",
      "q": "Giá trị tham chiếu bình thường của protein toàn phần và albumin trong huyết thanh người trưởng thành (phần dịch sau khi máu đông, đã mất fibrinogen) lần lượt khoảng:",
      "options": [
        "Protein huyết thanh 60–80 g/L; albumin 35–50 g/L",
        "Protein huyết thanh 35–50 g/L; albumin 60–80 g/L",
        "Protein huyết thanh 100–120 g/L; albumin 10–15 g/L",
        "Protein huyết thanh 15–25 g/L; albumin 5–10 g/L"
      ],
      "answer": 0,
      "why": "Huyết thanh không còn fibrinogen (khác huyết tương) có tổng protein ≈ 60–80 g/L, trong đó albumin chiếm 55–65% (≈ 35–50 g/L)."
    },
    {
      "id": "hmq-04-04",
      "chapterIdx": 4,
      "lessonId": "b-protein",
      "difficulty": "medium",
      "q": "Gia nhiệt khử trùng dung dịch chứa kháng thể IgG khiến hệ thống miễn dịch mất tín hiệu (đề 2024.2 câu 3). Nguyên nhân đúng nhất và cách thay thế khử trùng phù hợp là gì?",
      "options": [
        "Nhiệt độ làm đứt toàn bộ liên kết peptid của IgG; thay bằng chiếu UV cường độ cao trong 2 giờ",
        "Nhiệt độ biến tính làm duỗi chuỗi, lệch các vòng CDR (paratope) và kết tụ kỵ nước không thuận nghịch; thay bằng lọc vô trùng màng 0,22 µm ít hấp phụ (PES/PVDF)",
        "Nhiệt độ làm biến đổi IgG thành albumin; thay bằng rửa dung dịch bằng cồn 96° trước khi đo",
        "Nhiệt độ không ảnh hưởng IgG mà chỉ phá vỡ màng tế bào hồng cầu; thay bằng đông – rã 5 lần liên tiếp"
      ],
      "answer": 1,
      "why": "Độ bền cuộn gập chỉ khoảng 20–60 kJ/mol; nhiệt phá cấu trúc 3D giữ các vòng CDR của paratope và gây kết tụ không thuận nghịch (KHÔNG đứt liên kết peptid). Thay gia nhiệt bằng lọc màng 0,22 µm, thao tác vô khuẩn và bảo quản lạnh."
    },
    {
      "id": "hmq-04-05",
      "chapterIdx": 4,
      "lessonId": "b-protein",
      "difficulty": "medium",
      "q": "Dù có khối lượng phân tử nhỏ hơn IgG (66 kDa so với 150 kDa), albumin vẫn gánh tới ≈ 80% áp lực keo của huyết tương nhờ cơ chế nào?",
      "options": [
        "Albumin có thể đi qua màng mao mạch dễ dàng hơn nhiều để kéo nước vào khoang kẽ",
        "Áp lực keo chỉ phụ thuộc duy nhất vào tổng khối lượng lipid gắn trên protein",
        "Áp lực keo tỉ lệ với số phân tử (mol); albumin vừa nhỏ vừa nhiều nhất nên số mol cao nhất, lại tích điện âm giữ Na⁺ trong lòng mạch (Gibbs–Donnan)",
        "Albumin có hoạt tính enzyme xúc tác trực tiếp việc bơm nước từ mô vào tĩnh mạch"
      ],
      "answer": 2,
      "why": "Áp lực keo là tính chất tập hợp phụ thuộc số mol hạt hòa tan. Albumin chiếm ưu thế về nồng độ và kích thước gọn (66 kDa) nên đóng góp ≈ 80%; ngoài ra điện tích âm còn giữ Na⁺ trong lòng mạch qua hiệu ứng Gibbs–Donnan."
    },
    {
      "id": "hmq-04-06",
      "chapterIdx": 4,
      "lessonId": "b-protein",
      "difficulty": "medium",
      "q": "Khi điện di SDS-PAGE một mẫu kháng thể IgG tinh khiết (≈ 150 kDa), thêm chất khử (β-mercaptoethanol hoặc DTT) so với không thêm chất khử cho hình ảnh vạch thế nào?",
      "options": [
        "Không khử: 2 vạch (50 và 25 kDa); có khử: 1 vạch (150 kDa) nhờ nối thêm cầu S–S",
        "Cả hai trường hợp đều chỉ ra đúng 1 vạch ở 66 kDa do SDS cắt protein thành các đoạn bằng nhau",
        "Không khử: 4 vạch bằng nhau (37,5 kDa); có khử: toàn bộ protein bị biến mất khỏi gel",
        "Không khử: 1 vạch ≈ 150 kDa; có khử (phá cầu S–S): 2 vạch ≈ 50 kDa (chuỗi nặng) và ≈ 25 kDa (chuỗi nhẹ)"
      ],
      "answer": 3,
      "why": "SDS gắn ≈ 1,4 g/g protein giúp duỗi chuỗi và che điện tích riêng. Khi thêm chất khử (β-ME hoặc DTT), cầu disulfid (–S–S–) giữa các chuỗi bị cắt, tách IgG (2 nặng + 2 nhẹ) thành hai vạch đặc trưng ≈ 50 kDa và ≈ 25 kDa."
    },
    {
      "id": "hmq-04-07",
      "chapterIdx": 4,
      "lessonId": "b-protein",
      "difficulty": "medium",
      "q": "Trong hệ thống gel không liên tục của SDS-PAGE, chức năng của gel cô (pH 6,8), gel tách (pH 8,8) và đường chuẩn khối lượng phân tử là gì?",
      "options": [
        "Gel cô dồn mẫu thành vạch mỏng; gel tách rây phân tử theo kích thước; log(M) giảm tuyến tính theo hệ số Rf",
        "Gel cô tách theo điện tích riêng; gel tách giữ nguyên hoạt tính enzyme; M tăng theo hàm mũ của Rf",
        "Gel cô cố định protein vĩnh viễn; gel tách nhuộm màu Coomassie tự động; không cần thang chuẩn",
        "Gel cô ở pH 8,8 làm biến tính nhiệt; gel tách ở pH 6,8 cắt cầu disulfid thay DTT"
      ],
      "answer": 0,
      "why": "Gel không liên tục dùng gel cô (stacking, pH 6,8) để nén mẫu thành dải rất mỏng trước khi vào gel tách (resolving, pH 8,8), nơi mạng polyacrylamide rây theo kích thước; nội suy M nhờ quan hệ tuyến tính giữa log(M) và Rf."
    },
    {
      "id": "hmq-04-08",
      "chapterIdx": 4,
      "lessonId": "b-protein",
      "difficulty": "hard",
      "q": "Vì sao SDS-PAGE hữu ích trong nghiên cứu/kiểm tra độ tinh khiết nhưng KHÔNG thay thế điện di agarose (pH 8,6) ở xét nghiệm protein huyết thanh lâm sàng thường quy?",
      "options": [
        "SDS-PAGE chỉ tách được lipid và đường đơn chứ không tách được các protein có khối lượng trên 50 kDa",
        "SDS-PAGE làm biến tính mất hoạt tính, các protein cùng M chồng vạch, glycoprotein chạy lệch, albumin nhiều che vạch nhỏ và định lượng kém",
        "Điện di agarose tách protein hoàn toàn theo khối lượng phân tử nhờ phủ đều SDS ở pH 8,6",
        "SDS-PAGE đòi hỏi thể tích máu bệnh nhân gấp 100 lần so với điện di agarose"
      ],
      "answer": 1,
      "why": "Phản đề quan trọng của SDS-PAGE (đề 2023.2 câu 4): tuy độ phân giải cao và cần rất ít mẫu, nó phá cấu trúc/hoạt tính, định lượng mật độ kém, protein cùng M chồng vạch và glycoprotein chạy lệch. Lâm sàng thường quy vẫn ưu tiên điện di agarose hoặc mao quản."
    },
    {
      "id": "hmq-04-09",
      "chapterIdx": 4,
      "lessonId": "b-protein",
      "difficulty": "hard",
      "q": "Kết hợp hình ảnh điện di protein huyết thanh trên agarose pH 8,6 với chẩn đoán lâm sàng, cặp bất thường – ý nghĩa nào sau đây ĐÚNG?",
      "options": [
        "Tăng α₁ rõ rệt là dấu hiệu đặc hiệu của thiếu α₁-antitrypsin; giảm albumin gây cao huyết áp",
        "Đỉnh tăng đa dòng rộng ở vùng γ gợi ý đa u tủy xương; transferrin thuộc vùng α₂ giảm khi thiếu sắt",
        "Đỉnh đơn dòng hẹp ở vùng γ gợi ý đa u tủy; α₂ tăng trong hội chứng thận hư/viêm; albumin giảm trong xơ gan/thận hư gây phù",
        "Xử lý 56 °C/30 phút phá hủy toàn bộ liên kết peptid của IgG giống hấp tiệt trùng 121 °C"
      ],
      "answer": 2,
      "why": "Đỉnh đơn dòng (M-spike) hẹp ở vùng γ gợi ý đa u tủy (khác tăng đa dòng trong viêm mạn). α₂ (α₂-macroglobulin, haptoglobin, ceruloplasmin) tăng trong thận hư/viêm; giảm albumin hạ áp lực keo gây phù, cổ trướng."
    },
    {
      "id": "hmq-04-10",
      "chapterIdx": 4,
      "lessonId": "b-lipid",
      "difficulty": "easy",
      "q": "Cấu tạo chung giúp hạt lipoprotein mang được lipid không phân cực lưu hành trong huyết tương là gì?",
      "options": [
        "Lõi gồm phospholipid và apolipoprotein; vỏ kép gồm triglycerid và cholesterol ester",
        "Lõi chỉ gồm nước và albumin; vỏ ngoài là acid béo tự do đông đặc",
        "Toàn bộ hạt là tinh thể cholesterol tự do không có protein hay phospholipid",
        "Vỏ đơn lớp lưỡng cực (phospholipid, cholesterol tự do, apolipoprotein) bao quanh lõi kỵ nước (TG, cholesterol ester)"
      ],
      "answer": 3,
      "why": "Lipoprotein có lõi hoàn toàn kỵ nước (TG và cholesterol ester không có OH phân cực) và vỏ đơn lớp lưỡng cực làm chất nhũ hóa tan trong nước; apolipoprotein giữ khung, nhận diện thụ thể và làm cofactor enzyme."
    },
    {
      "id": "hmq-04-11",
      "chapterIdx": 4,
      "lessonId": "b-lipid",
      "difficulty": "easy",
      "q": "Thứ tự tỉ trọng (g/mL) TĂNG DẦN và chức năng vận chuyển chính của các lớp lipoprotein nào sau đây ĐÚNG?",
      "options": [
        "Chylomicron (< 0,95, TG ngoại sinh) < VLDL (TG nội sinh) < IDL < LDL (CE tới mô) < HDL (1,063–1,21, cholesterol về gan)",
        "HDL (1,063–1,21, TG ngoại sinh) < LDL (CE về gan) < IDL < VLDL (TG nội sinh) < chylomicron (< 0,95, giàu protein)",
        "Chylomicron (< 0,95, TG ngoại sinh) < HDL (1,063–1,21, về gan) < VLDL (TG nội sinh) < LDL (CE tới mô) < IDL",
        "VLDL (TG ngoại sinh) < chylomicron (TG nội sinh) < IDL < LDL (vận chuyển ngược về gan) < HDL (chở cholesterol tới mô)"
      ],
      "answer": 0,
      "why": "Hạt càng giàu TG càng to và nhẹ (tỉ trọng thấp); càng giàu protein càng đặc. Chylomicron chở TG thức ăn từ ruột; VLDL chở TG nội sinh từ gan; LDL giàu CE đưa cholesterol tới mô; HDL giàu protein (~50%) đưa cholesterol thừa về gan."
    },
    {
      "id": "hmq-04-12",
      "chapterIdx": 4,
      "lessonId": "b-lipid",
      "difficulty": "easy",
      "q": "Chức năng đặc trưng của các apolipoprotein C-II, B-100, E và A-I lần lượt là gì?",
      "options": [
        "C-II: khung HDL; B-100: hoạt hóa LCAT; E: hoạt hóa LPL; A-I: gắn thụ thể LDL",
        "C-II: hoạt hóa LPL; B-100: gắn thụ thể LDL; E: thu hồi phần dư về gan; A-I: khung HDL và hoạt hóa LCAT",
        "C-II: vận chuyển bilirubin; B-100: thủy phân trực tiếp TG; E: tạo thể bọt; A-I: ester hóa acid béo tự do",
        "B-100: khung chylomicron ruột; C-II: gắn thụ thể LDL; E: ức chế LPL; A-I: khung VLDL"
      ],
      "answer": 1,
      "why": "Apo là 'địa chỉ' và 'công tắc enzyme': C-II bật LPL (thiếu → tăng chylomicron máu); B-100 là phối tử thụ thể LDL; E giúp gan thu hồi chylomicron dư và IDL; A-I là khung HDL và hoạt hóa LCAT."
    },
    {
      "id": "hmq-04-13",
      "chapterIdx": 4,
      "lessonId": "b-lipid",
      "difficulty": "medium",
      "q": "Trình tự đúng của chuỗi 4 enzyme trong kit định lượng triglycerid huyết thanh bằng phản ứng Trinder (≈ 500–505 nm) là gì?",
      "options": [
        "Cholesterol esterase → cholesterol oxidase → hexokinase (HK, ATP) → glucose-6-phosphate dehydrogenase (G6PD)",
        "Lipase tụy (cần colipase) → aldolase B → lactate dehydrogenase (LDH) → peroxidase (POD)",
        "Lipase vi sinh → glycerol kinase (GK, ATP/Mg²⁺) → glycerol-3-phosphate oxidase (GPO) → peroxidase (POD)",
        "Glycerol-3-phosphate oxidase (GPO) → glycerol kinase (GK) → lipase vi sinh → carbonic anhydrase"
      ],
      "answer": 2,
      "why": "Kit không đo TG trực tiếp: lipase vi sinh cắt TG ra glycerol; GK + ATP/Mg²⁺ tạo glycerol-3-P; GPO oxy hóa tạo DHAP + H₂O₂; POD ghép H₂O₂ với 4-aminoantipyrin và 4-chlorophenol tạo quinoneimine đỏ đo ở 500–505 nm."
    },
    {
      "id": "hmq-04-14",
      "chapterIdx": 4,
      "lessonId": "b-lipid",
      "difficulty": "medium",
      "q": "Thiếu hụt lipoprotein lipase (LPL) hoặc apo C-II gây ra hiện tượng điển hình nào trong huyết thanh khi để lạnh qua đêm?",
      "options": [
        "Huyết thanh trong suốt nhưng màu xanh đậm giống phản ứng tinh bột – iod",
        "LDL-C tăng đơn độc còn TG hoàn toàn bình thường",
        "HDL tăng vọt do LCAT bị kích thích quá mức ở nội mô mao mạch",
        "Chylomicron ứ đọng làm huyết thanh đục sữa, nổi lớp kem phía trên và tăng nguy cơ viêm tụy cấp"
      ],
      "answer": 3,
      "why": "LPL (neo trên nội mô mao mạch, cần apo C-II) cắt TG từ chylomicron và VLDL. Thiếu LPL hoặc apo C-II khiến chylomicron ứ đọng rất mạnh, tạo lớp váng kem trên huyết thanh đục sữa khi để lạnh và có nguy cơ viêm tụy cấp."
    },
    {
      "id": "hmq-04-15",
      "chapterIdx": 4,
      "lessonId": "b-lipid",
      "difficulty": "medium",
      "q": "Vì sao trong sinh học bệnh xơ vữa động mạch, LDL thường gọi là cholesterol 'xấu' và HDL gọi là 'tốt', dù cách gọi này chỉ mang tính đơn giản hóa?",
      "options": [
        "LDL dư bị oxy hóa, đại thực bào nuốt thành tế bào bọt tạo xơ vữa (nhưng LDL vẫn cần cho màng tế bào và hormon steroid); HDL rút cholesterol thừa về gan",
        "LDL hoàn toàn không có chức năng sinh lý nào trong cơ thể người trưởng thành",
        "HDL tạo ra các mảng vôi hóa dày lên để bịt kín những vết nứt nhỏ trên thành mạch",
        "LDL chỉ vận chuyển vitamin tan trong nước, còn HDL chỉ vận chuyển triglycerid từ ruột"
      ],
      "answer": 0,
      "why": "LDL dư thừa trong thành mạch bị oxy hóa và bị đại thực bào thực bào tạo tế bào bọt (mảng xơ vữa), trong khi HDL cùng LCAT đưa cholesterol ngược về gan thải qua mật. Tuy nhiên gọi 'xấu' chỉ là giản lược vì LDL vẫn cung cấp cholesterol thiết yếu cho màng và hormon steroid."
    },
    {
      "id": "hmq-04-16",
      "chapterIdx": 4,
      "lessonId": "b-lipid",
      "difficulty": "medium",
      "q": "Trong đo triglycerid bằng chuỗi lipase–GK–GPO–POD, glycerol tự do có sẵn trong mẫu (stress, truyền glycerol, heparin giải phóng LPL) gây sai số gì và khắc phục bằng cách nào?",
      "options": [
        "Gây thấp giả giống chất khử vitamin C; khắc phục bằng tăng gấp đôi nồng độ muối mật",
        "Gây cao giả vì đi thẳng vào bước GK không cần lipase; khắc phục bằng blank glycerol hoặc thuốc thử 2 bước",
        "Không gây sai số vì glycerol tự do không phải cơ chất của glycerol kinase",
        "Gây cao giả chỉ ở bước sóng 340 nm; khắc phục bằng chuyển sang 405 nm"
      ],
      "answer": 1,
      "why": "Vì chuỗi đo bắt đầu phát hiện từ glycerol trở đi, glycerol tự do nội/ngoại sinh làm TG cao giả (khác chất khử như vitamin C, bilirubin tiêu thụ H₂O₂ gây thấp giả). Khắc phục bằng chạy blank glycerol (không có lipase) hoặc thuốc thử 2 bước."
    },
    {
      "id": "hmq-04-17",
      "chapterIdx": 4,
      "lessonId": "b-lipid",
      "difficulty": "hard",
      "q": "Vì sao KHÔNG được dùng lipase tụy tinh sạch (loại dùng trong thực phẩm) thay cho lipase vi sinh trong kit định lượng triglycerid huyết thanh (đề 2024.2 câu 1a)?",
      "options": [
        "Lipase tụy chỉ cắt liên kết ester của cholesterol ester mà hoàn toàn không cắt triglycerid",
        "Lipase tụy tạo ra quá nhiều glycerol tự do ngay trong giọt nhũ tương gây kết quả cao giả",
        "Lipase tụy đặc hiệu vị trí sn-1 và sn-3 (ra 2-MAG, không ra glycerol cho GK), cần bề mặt dầu–nước/colipase/muối mật/Ca²⁺ và chế phẩm thực phẩm lẫn tạp",
        "Lipase tụy hoạt động quá mạnh ở 37 °C làm biến tính ngay lập tức peroxidase ở bước Trinder"
      ],
      "answer": 2,
      "why": "Lipase tụy cắt sn-1,3 tạo 2-monoacylglycerol nên GK thiếu cơ chất glycerol (gây TG thấp giả); thêm nữa TG nằm trong lõi lipoprotein bị vỏ che chứ không phải giọt dầu–nước có colipase/muối mật. Kit phải dùng lipase vi sinh không đặc hiệu vị trí (Pseudomonas, Chromobacterium) kèm chất hoạt động bề mặt."
    },
    {
      "id": "hmq-04-18",
      "chapterIdx": 4,
      "lessonId": "b-lipid",
      "difficulty": "hard",
      "q": "Nếu chọn sai enzyme làm triglycerid bị đo THẤP GIẢ, hai hậu quả lâm sàng và tính toán nghiêm trọng nào xảy ra (đề 2024.2 câu 1b–c)?",
      "options": [
        "Bỏ sót nguy cơ hạ đường huyết nặng và làm LDL-C tính theo Friedewald bị thấp giả",
        "Chẩn đoán nhầm tăng TG nặng khi bệnh nhân bình thường và làm HDL-C bị cao giả",
        "Chỉ ảnh hưởng đến mẫu sau ăn; công thức Friedewald không sử dụng giá trị TG",
        "Bỏ sót tăng TG nặng (≥ 11,3 mmol/L có nguy cơ viêm tụy cấp) và làm LDL-C Friedewald (TC − HDL-C − TG/2,2) bị CAO GIẢ"
      ],
      "answer": 3,
      "why": "TG thấp giả che mất nguy cơ viêm tụy cấp (TG ≥ 11,3 mmol/L ≈ 1000 mg/dL). Đồng thời theo công thức Friedewald (mmol/L, dùng khi mẫu đói và TG < 4,5), trừ đi một số TG/2,2 quá nhỏ khiến LDL-C bị tính cao giả."
    },
    {
      "id": "hmq-04-19",
      "chapterIdx": 4,
      "lessonId": "b-acidbase",
      "difficulty": "easy",
      "q": "Khoảng giá trị bình thường của pH máu động mạch, pCO₂, HCO₃⁻ và vùng đệm hóa học hiệu quả nhất của một cặp acid/base yếu là gì?",
      "options": [
        "pH 7,35–7,45; pCO₂ 35–45 mmHg; HCO₃⁻ 22–26 mmol/L; đệm tốt nhất ở pH = pKa ± 1",
        "pH 7,10–7,30; pCO₂ 20–30 mmHg; HCO₃⁻ 12–16 mmol/L; đệm tốt nhất ở pH = pKa ± 3",
        "pH 7,45–7,60; pCO₂ 45–55 mmHg; HCO₃⁻ 28–32 mmol/L; đệm tốt nhất ở pH = 7,0 bất kể pKa",
        "pH 6,80–7,40; pCO₂ 10–20 mmHg; HCO₃⁻ 35–40 mmol/L; đệm tốt nhất khi acid gấp 20 lần base"
      ],
      "answer": 0,
      "why": "Hệ đệm hiệu quả nhất trong khoảng pH = pKa ± 1 (nồng độ càng cao dung lượng đệm càng lớn). Thông số khí máu động mạch bình thường: pH 7,35–7,45; pCO₂ 35–45 mmHg; HCO₃⁻ 22–26 mmol/L."
    },
    {
      "id": "hmq-04-20",
      "chapterIdx": 4,
      "lessonId": "b-acidbase",
      "difficulty": "easy",
      "q": "Công thức khoảng trống anion (AG) huyết thanh và nhóm nguyên nhân gây toan chuyển hóa TĂNG AG là gì?",
      "options": [
        "AG = (Cl⁻ + HCO₃⁻) − Na⁺ (8–12 mmol/L); do tiêu chảy mất dịch ruột",
        "AG = Na⁺ − (Cl⁻ + HCO₃⁻) (≈ 8–12 mmol/L); do toan lactic, suy thận, ngộ độc acid hữu cơ",
        "AG = K⁺ − (Cl⁻ + Na⁺) (≈ 20 mmol/L); do nôn mất HCl dạ dày",
        "AG = Na⁺ + K⁺ − HCO₃⁻ (≈ 40 mmol/L); do tăng thông khí lo âu"
      ],
      "answer": 1,
      "why": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) ≈ 8–12 mmol/L phản ánh các anion không đo được. Toan lactic, suy thận, ngộ độc (hay các acid hữu cơ khác) thay thế HCO₃⁻ bằng anion không đo nên làm tăng AG; tiêu chảy mất HCO₃⁻ kèm Cl⁻ bù nên AG bình thường."
    },
    {
      "id": "hmq-04-21",
      "chapterIdx": 4,
      "lessonId": "b-acidbase",
      "difficulty": "medium",
      "q": "Nhận định nào sau đây ĐÚNG về vai trò của hệ đệm hemoglobin (trong hồng cầu) và hệ đệm phosphate trong máu?",
      "options": [
        "Phosphate là hệ đệm chính của huyết tương vì có pKa = 6,8 và nồng độ cực cao (24 mmol/L)",
        "OxyHb nhận H⁺ mạnh hơn nhiều so với deoxyHb nên thải H⁺ ra ở phổi nhờ carbonic anhydrase",
        "Hb đệm (~30–35%) qua gốc His (deoxyHb nhận H⁺ tốt hơn, hiệu ứng Haldane, kèm chuyển dịch Cl⁻); phosphate ít quan trọng ở huyết tương vì nồng độ chỉ ≈ 1 mmol/L",
        "Hemoglobin không liên quan đến cân bằng acid–base mà chỉ gắn trực tiếp ion Cl⁻ để thở ra"
      ],
      "answer": 2,
      "why": "Dù pKa = 6,8 gần pH 7,4 hơn bicarbonate, phosphate có nồng độ huyết tương rất thấp (≈ 1 mmol/L) nên chủ yếu quan trọng ở nội bào và nước tiểu. Trong hồng cầu, deoxyHb nhận H⁺ tốt hơn oxyHb nhờ gốc His, tạo ra HCO₃⁻ đổi với Cl⁻."
    },
    {
      "id": "hmq-04-22",
      "chapterIdx": 4,
      "lessonId": "b-acidbase",
      "difficulty": "medium",
      "q": "Vì sao hệ đệm bicarbonate có pKa = 6,1 (xa pH máu 7,4) nhưng vẫn là hệ đệm quan trọng nhất của dịch ngoại bào (đề 2024.2)?",
      "options": [
        "Vì pKa của CO₂ tự động nâng lên bằng 7,4 mỗi khi đi qua tĩnh mạch cửa",
        "Vì bicarbonate là hệ kín hoàn toàn, giữ chặt toàn bộ CO₂ ở lại trong huyết tương",
        "Vì nồng độ HCO₃⁻ rất thấp (< 1 mmol/L) nên phản ứng nhạy gấp 20 lần với H⁺",
        "Vì là hệ mở nồng độ cao (24 mmol/L): phổi thải CO₂ (chỉnh pCO₂ trong vài phút) và thận tái hấp thu/tạo mới HCO₃⁻ (vài ngày)"
      ],
      "answer": 3,
      "why": "Trong hệ mở, H⁺ + HCO₃⁻ → H₂CO₃ → CO₂ + H₂O và CO₂ được phổi thở ra liên tục nên không tích tụ, giữ tỉ lệ HCO₃⁻/CO₂ ≈ 20:1. Phổi và thận chỉnh độc lập hai thành phần của hệ đệm."
    },
    {
      "id": "hmq-04-23",
      "chapterIdx": 4,
      "lessonId": "b-acidbase",
      "difficulty": "medium",
      "q": "Trong bốn rối loạn toan–kiềm nguyên phát, cặp rối loạn – thay đổi nguyên phát – đáp ứng bù trừ nào sau đây ghép ĐÚNG?",
      "options": [
        "Toan chuyển hóa (↓ HCO₃⁻) → thở nhanh sâu Kussmaul (↓ pCO₂); kiềm chuyển hóa (↑ HCO₃⁻) → thở chậm (↑ pCO₂)",
        "Toan hô hấp (↑ pCO₂) → thận tăng thải HCO₃⁻; kiềm hô hấp (↓ pCO₂) → thận giữ HCO₃⁻",
        "Toan chuyển hóa (↑ pCO₂) → thở chậm; toan hô hấp (↓ HCO₃⁻) → thở nhanh sâu",
        "Kiềm chuyển hóa (↓ pCO₂) → thận thải H⁺ mạnh; kiềm hô hấp (↑ HCO₃⁻) → thận tạo thêm HCO₃⁻"
      ],
      "answer": 0,
      "why": "Rối loạn chuyển hóa lệch HCO₃⁻ và phổi bù trừ cùng chiều (toan → tăng thông khí giảm pCO₂; kiềm → giảm thông khí tăng pCO₂). Rối loạn hô hấp lệch pCO₂ và thận bù chậm hơn (3–5 ngày) bằng giữ hoặc thải HCO₃⁻."
    },
    {
      "id": "hmq-04-24",
      "chapterIdx": 4,
      "lessonId": "b-acidbase",
      "difficulty": "medium",
      "q": "So sánh hai lỗi tiền phân tích phổ biến khi lấy mẫu khí máu động mạch: (1) lọt bọt khí vào bơm tiêm và (2) để mẫu lâu ở nhiệt độ phòng. Các thông số sai lệch theo chiều nào?",
      "options": [
        "(1) pCO₂ tăng giả, pH giảm giả; (2) pH tăng giả, lactat giảm giả",
        "(1) pCO₂ giảm giả, pH tăng giả, pO₂ tiến về ~150 mmHg; (2) tế bào máu đường phân làm lactat tăng, pH giảm, pCO₂ tăng, pO₂ giảm",
        "Cả hai lỗi đều làm pCO₂ tăng giả và pH giữ nguyên ở 7,40 nhờ hệ đệm phosphate",
        "(1) pO₂ giảm về 0; (2) thừa heparin lỏng làm pCO₂ và HCO₃⁻ tăng giả rõ rệt"
      ],
      "answer": 1,
      "why": "Khí phòng có pCO₂ ≈ 0 nên bọt khí kéo CO₂ ra khỏi máu (pCO₂↓, pH↑) và kéo pO₂ về ~150 mmHg. Mẫu để lâu (quá 15–30 phút) tiếp tục đường phân tạo lactate (cùng cơ chế giảm glucose giả đề 2024.2) nên pH↓, pCO₂↑, pO₂↓. Thừa heparin lỏng gây pha loãng giảm giả."
    },
    {
      "id": "hmq-04-25",
      "chapterIdx": 4,
      "lessonId": "b-acidbase",
      "difficulty": "hard",
      "q": "Áp dụng phương trình Henderson–Hasselbalch (pH = 6,1 + log([HCO₃⁻] / [0,03 × pCO₂])), một bệnh nhân có [HCO₃⁻] = 12 mmol/L và pCO₂ = 26 mmHg sẽ có tỉ lệ [HCO₃⁻]/[CO₂ hòa tan] và pH động mạch xấp xỉ bao nhiêu?",
      "options": [
        "Tỉ lệ ≈ 20,0 và pH ≈ 7,40",
        "Tỉ lệ ≈ 10,0 và pH ≈ 7,10",
        "Tỉ lệ ≈ 15,4 và pH ≈ 7,29",
        "Tỉ lệ ≈ 25,1 và pH ≈ 7,50"
      ],
      "answer": 2,
      "why": "Nồng độ CO₂ hòa tan = 0,03 × 26 = 0,78 mmol/L. Tỉ lệ = 12 / 0,78 ≈ 15,4. Ta có log(15,4) ≈ 1,19, nên pH ≈ 6,1 + 1,19 = 7,29 (bình thường 24 / 1,2 = 20 → pH = 7,40)."
    },
    {
      "id": "hmq-04-26",
      "chapterIdx": 4,
      "lessonId": "b-acidbase",
      "difficulty": "hard",
      "q": "Kết hợp công thức Winter (pCO₂ dự kiến = 1,5 × HCO₃⁻ + 8 ± 2 mmHg) và khoảng trống anion (AG) cho ca bệnh có pH = 7,29, HCO₃⁻ = 12 mmol/L, pCO₂ = 26 mmHg, Na⁺ = 140 mmol/L, Cl⁻ = 104 mmol/L. Kết luận đúng nhất là gì?",
      "options": [
        "Toan hô hấp cấp chưa bù; AG bình thường gợi ý mất HCO₃⁻ qua tiêu chảy",
        "Kiềm chuyển hóa kèm bù trừ hô hấp chưa đủ; AG giảm sâu bất thường",
        "Toan chuyển hóa kèm kiềm hô hấp chồng lấp; AG = 10 mmol/L",
        "Toan chuyển hóa tăng AG (AG = 24 mmol/L) với bù trừ hô hấp ĐỦ (Winter dự kiến 24–28 mmHg)"
      ],
      "answer": 3,
      "why": "pH và HCO₃⁻ cùng giảm → toan chuyển hóa. Công thức Winter cho pCO₂ dự kiến = 1,5 × 12 + 8 ± 2 = 26 ± 2 mmHg (24–28 mmHg), khớp với pCO₂ = 26 → bù trừ hô hấp đủ. AG = 140 − (104 + 12) = 24 mmol/L (> 12) → tăng AG (toan lactic, suy thận, ngộ độc...)."
    },
    {
      "id": "hmq-05-01",
      "chapterIdx": 5,
      "lessonId": "t-ldh",
      "difficulty": "easy",
      "q": "Trong phương pháp IFCC đo LDH theo chiều lactat thành pyruvat, tín hiệu quang học được theo dõi là gì?",
      "options": [
        "Độ hấp thụ giảm ở 340 nm",
        "Độ hấp thụ giảm ở 405 nm",
        "Độ hấp thụ tăng ở 405 nm",
        "Độ hấp thụ tăng ở 340 nm"
      ],
      "answer": 3,
      "why": "NAD+ bị khử thành NADH, làm A340 tăng. Chiều khử pyruvat thành lactat mới làm A340 giảm."
    },
    {
      "id": "hmq-05-02",
      "chapterIdx": 5,
      "lessonId": "t-ldh",
      "difficulty": "easy",
      "q": "LDH giúp duy trì đường phân ở hồng cầu bằng cách nào?",
      "options": [
        "Tái tạo NADH khi khử pyruvat",
        "Tạo ATP khi chuyển phosphat từ creatin phosphat",
        "Tái tạo NAD+ khi khử pyruvat",
        "Tạo NADPH khi oxy hóa glucose-6-phosphat"
      ],
      "answer": 2,
      "why": "LDH khử pyruvat thành lactat và tái tạo NAD+ cho đường phân. Tạo NADPH từ glucose-6-phosphat là phản ứng của G6PD."
    },
    {
      "id": "hmq-05-03",
      "chapterIdx": 5,
      "lessonId": "t-ldh",
      "difficulty": "medium",
      "q": "Vì sao phương pháp IFCC đo LDH ở pH 9,4 thuận lợi cho chiều lactat thành pyruvat?",
      "options": [
        "Pyruvat ức chế đồng đều mọi isoenzyme ở pH kiềm",
        "Phản ứng sinh H+ và His195 nhận proton thuận lợi",
        "NAD+ hấp thụ mạnh hơn NADH trong môi trường kiềm",
        "Phản ứng tiêu thụ H+ và His195 dễ cho proton"
      ],
      "answer": 1,
      "why": "Chiều oxy hóa lactat giải phóng H+, nên pH kiềm kéo cân bằng về phía pyruvat và tạo điều kiện để His195 nhận proton. NADH mới là chất hấp thụ ở 340 nm."
    },
    {
      "id": "hmq-05-04",
      "chapterIdx": 5,
      "lessonId": "t-ldh",
      "difficulty": "medium",
      "q": "Lactat 50 mmol/L và NAD+ 10 mmol/L trong thuốc thử LDH IFCC chủ yếu nhằm tạo điều kiện động học nào?",
      "options": [
        "Tốc độ tỷ lệ với nồng độ NADH tích lũy",
        "Tốc độ gần Vmax và tỷ lệ với lượng LDH",
        "Tốc độ tỷ lệ với nồng độ lactat và độc lập với LDH",
        "Tốc độ bị giới hạn chủ yếu bởi lượng NAD+"
      ],
      "answer": 1,
      "why": "Cơ chất và đồng cơ chất được cung cấp ở nồng độ bão hòa, cho tốc độ gần Vmax. Khi đó tốc độ phản ứng phụ thuộc lượng enzyme thay vì lượng cơ chất."
    },
    {
      "id": "hmq-05-05",
      "chapterIdx": 5,
      "lessonId": "t-ldh",
      "difficulty": "medium",
      "q": "Phòng xét nghiệm chuyển từ phương pháp LDH chiều pyruvat thành lactat sang IFCC chiều lactat thành pyruvat. Cần điều chỉnh cách diễn giải ra sao?",
      "options": [
        "Dùng khoảng tham chiếu phù hợp chiều đo IFCC",
        "Giữ nguyên khoảng tham chiếu vì cùng dùng NAD(H)",
        "Giữ nguyên khoảng tham chiếu vì cùng đo ở 340 nm",
        "Dùng khoảng tham chiếu HBDH cho LDH IFCC"
      ],
      "answer": 0,
      "why": "Phương pháp cũ theo chiều pyruvat thành lactat cho hoạt độ cao hơn khoảng 1,5–2,5 lần so với chiều IFCC. Cùng bước sóng và cặp coenzyme vẫn có thể cho hoạt độ khác nhau."
    },
    {
      "id": "hmq-05-06",
      "chapterIdx": 5,
      "lessonId": "t-ldh",
      "difficulty": "hard",
      "q": "Mẫu cần phân tích isoenzyme LDH được bảo quản lạnh ở 4 °C. Sai lệch nào có thể che lấp tổn thương gan hoặc cơ vân?",
      "options": [
        "LDH4 và LDH5 tăng hoạt tính, LDH toàn phần cao giả",
        "LDH3 và LDH4 tăng hoạt tính, LDH toàn phần cao giả",
        "LDH4 và LDH5 giảm hoạt tính, LDH toàn phần thấp giả",
        "LDH1 và LDH2 giảm hoạt tính, LDH toàn phần thấp giả"
      ],
      "answer": 2,
      "why": "LDH4–5 giàu tiểu đơn vị M, kém bền lạnh nên có thể mất hoạt tính và làm giảm giả thành phần LDH nguồn gan, cơ."
    },
    {
      "id": "hmq-05-07",
      "chapterIdx": 5,
      "lessonId": "t-ldh",
      "difficulty": "hard",
      "q": "Đo LDH ở 340 nm, Vt = 1000 µL, Vs = 20 µL, quang trình 1 cm, ε = 6300 L/(mol·cm). Nếu A tăng 0,040 mỗi phút trong vùng tuyến tính, hoạt độ gần nhất là bao nhiêu?",
      "options": [
        "793 U/L",
        "317 U/L",
        "159 U/L",
        "252 U/L"
      ],
      "answer": 1,
      "why": "Theo Beer–Lambert, hoạt độ = 0,040 × 50 × 10⁶/6300 ≈ 317 U/L. Cần tính cả tỷ số thể tích phản ứng trên thể tích mẫu."
    },
    {
      "id": "hmq-05-08",
      "chapterIdx": 5,
      "lessonId": "t-gldh",
      "difficulty": "easy",
      "q": "GLDH huyết thanh tăng rõ khi tế bào gan hoại tử do enzyme tập trung ở vị trí nào?",
      "options": [
        "Lysosom hủy cốt bào",
        "Chất nền ty thể",
        "Màng tiểu quản mật",
        "Bào tương hồng cầu"
      ],
      "answer": 1,
      "why": "GLDH nằm trong chất nền ty thể, đặc biệt nhiều ở tế bào gan vùng 3. Tổn thương phá hủy ty thể mới làm enzyme thoát ra đáng kể."
    },
    {
      "id": "hmq-05-09",
      "chapterIdx": 5,
      "lessonId": "t-gldh",
      "difficulty": "easy",
      "q": "Trong phép đo GLDH theo chiều amin hóa khử, sản phẩm chứa nitơ được hình thành là gì?",
      "options": [
        "L-Glutamat",
        "L-Aspartat",
        "L-Alanin",
        "L-Lactat"
      ],
      "answer": 0,
      "why": "GLDH sử dụng 2-oxoglutarat, NH4+ và NADH tạo L-glutamat. Alanin và aspartat là cơ chất của các phản ứng chuyển amin tương ứng."
    },
    {
      "id": "hmq-05-10",
      "chapterIdx": 5,
      "lessonId": "t-gldh",
      "difficulty": "medium",
      "q": "Vai trò của ADP trong thuốc thử định lượng GLDH là gì?",
      "options": [
        "Tạo phức với kim loại nặng để bảo vệ nhóm –SH",
        "Hoạt hóa dị lập thể và ổn định hexamer",
        "Cung cấp nhóm amin để tạo L-glutamat",
        "Ức chế dị lập thể và làm phân ly hexamer"
      ],
      "answer": 1,
      "why": "ADP hoạt hóa GLDH dị lập thể và ổn định hexamer, trong khi GTP và ATP có tác dụng ức chế. EDTA mới là chất tạo phức kim loại nặng."
    },
    {
      "id": "hmq-05-11",
      "chapterIdx": 5,
      "lessonId": "t-gldh",
      "difficulty": "medium",
      "q": "Tại sao thuốc thử GLDH chứa ammonium acetat khoảng 100 mmol/L, cao hơn nồng độ 2-oxoglutarat khoảng 7 mmol/L?",
      "options": [
        "GLDH có Km với NH4+ thấp hơn nhiều so với 2-oxoglutarat",
        "NH4+ là chất chỉ thị hấp thụ mạnh ở 340 nm",
        "GLDH có Km với NH4+ cao hơn nhiều so với 2-oxoglutarat",
        "NH4+ được dùng để ức chế dị lập thể GLDH"
      ],
      "answer": 2,
      "why": "GLDH có Km biểu kiến với NH4+ cao do NH3 tự do chỉ chiếm một phần nhỏ ở pH 8. Cần ammonium nồng độ cao để đạt điều kiện bão hòa."
    },
    {
      "id": "hmq-05-12",
      "chapterIdx": 5,
      "lessonId": "t-gldh",
      "difficulty": "medium",
      "q": "Vì sao có thể dùng EDTA trong thuốc thử GLDH nhưng cần tránh EDTA trong mẫu đo ALP?",
      "options": [
        "GLDH không cần ion kim loại xúc tác, còn ALP cần Zn2+ và Mg2+",
        "Cả GLDH và ALP đều cần Zn2+ nhưng chỉ GLDH bị EDTA ức chế",
        "Cả GLDH và ALP đều cần P-5-P để hoạt hóa",
        "GLDH cần Mg2+ xúc tác, còn ALP không cần ion kim loại"
      ],
      "answer": 0,
      "why": "EDTA giúp GLDH tránh tác động của kim loại nặng lên nhóm –SH. ALP là metalloenzyme phụ thuộc Zn2+ và Mg2+, nên tạo phức các ion này gây giảm hoạt độ."
    },
    {
      "id": "hmq-05-13",
      "chapterIdx": 5,
      "lessonId": "t-gldh",
      "difficulty": "hard",
      "q": "Ở mẫu tan máu có LDH cao, kỹ thuật viên bỏ bước tiền ủ rồi thêm đồng thời tất cả thuốc thử GLDH. Cơ chế nào dễ làm kết quả GLDH tăng giả?",
      "options": [
        "EDTA lấy mất Mg2+ cần cho phản ứng GLDH",
        "GLDH từ hồng cầu giải phóng trực tiếp với hoạt độ rất cao",
        "GLDH bị GTP hoạt hóa làm tăng tốc độ tạo NADH",
        "LDH tiêu thụ NADH khi khử pyruvat nội sinh trong thời gian đo"
      ],
      "answer": 3,
      "why": "Hồng cầu trưởng thành gần như không chứa GLDH vì không có ty thể. LDH giải phóng do tan máu có thể tiêu thụ NADH cùng lúc với phản ứng chính nếu không tiền ủ, gây tăng giả."
    },
    {
      "id": "hmq-05-14",
      "chapterIdx": 5,
      "lessonId": "t-g6pd",
      "difficulty": "easy",
      "q": "Coenzyme được G6PD khử trong phản ứng oxy hóa glucose-6-phosphat là chất nào?",
      "options": [
        "P-5-P",
        "NADH",
        "NADP+",
        "NAD+"
      ],
      "answer": 2,
      "why": "G6PD đặc hiệu với NADP+ và tạo NADPH. P-5-P là coenzyme của aminotransferase."
    },
    {
      "id": "hmq-05-15",
      "chapterIdx": 5,
      "lessonId": "t-g6pd",
      "difficulty": "easy",
      "q": "Đơn vị báo cáo hoạt độ G6PD hồng cầu thường dùng sau chuẩn hóa là gì?",
      "options": [
        "U/g Hb",
        "U/g protein toàn phần",
        "U/g albumin huyết thanh",
        "U/L huyết thanh toàn phần"
      ],
      "answer": 0,
      "why": "Chuẩn hóa theo Hb cho phép biểu thị hoạt độ trên mỗi đơn vị khối hồng cầu. Hoạt độ tính theo thể tích đơn thuần phụ thuộc số lượng hồng cầu trong mẫu."
    },
    {
      "id": "hmq-05-16",
      "chapterIdx": 5,
      "lessonId": "t-g6pd",
      "difficulty": "medium",
      "q": "Tại sao dung dịch ly giải hồng cầu có thể bổ sung NADP+ ngay cả trước khi bắt đầu phản ứng G6PD?",
      "options": [
        "Ổn định enzyme nhờ gắn vào vị trí NADP+ cấu trúc",
        "Oxy hóa nhóm –SH để tái hoạt hóa enzyme",
        "Ức chế 6PGD bằng cách chiếm vị trí gắn 6PG",
        "Tạo phức với Mg2+ để ngăn enzyme hoạt động"
      ],
      "answer": 0,
      "why": "Ngoài vị trí xúc tác, G6PD còn có vị trí gắn NADP+ cấu trúc giúp ổn định dimer. NADP+ trong dung dịch ly giải có tác dụng bảo vệ enzyme."
    },
    {
      "id": "hmq-05-17",
      "chapterIdx": 5,
      "lessonId": "t-g6pd",
      "difficulty": "medium",
      "q": "Vì sao MgCl2 được thêm vào hỗn hợp phản ứng định lượng G6PD ở pH khoảng 8?",
      "options": [
        "Mg2+ ổn định cấu trúc và hỗ trợ gắn cơ chất có nhóm phosphat",
        "Mg2+ ức chế 6PGD và loại bỏ NADPH do phản ứng phụ",
        "Mg2+ chuyển NADPH thành chất chỉ thị màu vàng",
        "Mg2+ thay thế NADP+ với vai trò chất nhận hydrid"
      ],
      "answer": 0,
      "why": "Mg2+ là ion hoạt hóa, giúp ổn định dimer/tetramer và trung hòa điện tích âm của nhóm phosphat trên cơ chất. Nó không thay thế NADP+ hay loại trừ 6PGD."
    },
    {
      "id": "hmq-05-18",
      "chapterIdx": 5,
      "lessonId": "t-g6pd",
      "difficulty": "medium",
      "q": "Hậu quả trực tiếp của thiếu NADPH do thiếu G6PD đối với hệ glutathion hồng cầu là gì?",
      "options": [
        "Tăng khả năng tái tạo GSH từ GSSG",
        "Tăng tạo NADPH bởi glutathion peroxidase",
        "Tăng loại H2O2 nhờ glutathion reductase",
        "Giảm khả năng tái tạo GSH từ GSSG"
      ],
      "answer": 3,
      "why": "Glutathion reductase dùng NADPH để tái tạo GSH từ GSSG. Thiếu NADPH làm GSH suy giảm và hạn chế khả năng loại peroxide."
    },
    {
      "id": "hmq-05-19",
      "chapterIdx": 5,
      "lessonId": "t-g6pd",
      "difficulty": "hard",
      "q": "Hai phản ứng định lượng G6PD có hoạt độ quy về máu toàn phần lần lượt là 1800 U/L với G6P + 6PG và 600 U/L với riêng 6PG. Hb là 150 g/L. Hoạt độ G6PD đã hiệu chỉnh bằng bao nhiêu?",
      "options": [
        "12 U/g Hb",
        "4 U/g Hb",
        "8 U/g Hb",
        "16 U/g Hb"
      ],
      "answer": 2,
      "why": "Trừ hoạt độ 6PGD khỏi hoạt độ tổng, thu được 1800 − 600 = 1200 U/L. Chia cho 150 g Hb/L được 8 U/g Hb."
    },
    {
      "id": "hmq-05-20",
      "chapterIdx": 5,
      "lessonId": "t-g6pd",
      "difficulty": "hard",
      "q": "Bệnh nhân vừa trải qua cơn tan máu cấp sau ăn đậu fava, có nhiều hồng cầu lưới nhưng hoạt độ G6PD trong giới hạn bình thường. Nhận định phù hợp nhất là gì?",
      "options": [
        "Có thể bình thường giả do Hb làm tăng G6PD, cần chuyển sang mẫu huyết thanh",
        "Có thể thiếu giả do 6PGD tạo thêm NADPH, cần bỏ bước hiệu chỉnh",
        "Có thể thiếu giả do hồng cầu trẻ có G6PD thấp, cần xét nghiệm lại ngay",
        "Có thể bình thường giả do ưu thế hồng cầu trẻ, cần xét nghiệm lại sau 2–3 tháng"
      ],
      "answer": 3,
      "why": "Hồng cầu già thiếu enzyme nhất đã bị phá hủy, còn hồng cầu lưới có hoạt độ G6PD cao. Kết quả hiện tại có thể che lấp tình trạng thiếu enzyme nên cần đánh giá lại sau 2–3 tháng."
    },
    {
      "id": "hmq-05-21",
      "chapterIdx": 5,
      "lessonId": "t-hbdh",
      "difficulty": "easy",
      "q": "Phép đo α-HBDH sử dụng cơ chất nào để ưu tiên hoạt độ của các isoenzyme LDH giàu tiểu đơn vị H?",
      "options": [
        "2-Oxoglutarat",
        "Glucose-6-phosphat",
        "L-Lactat",
        "2-Oxobutyrat"
      ],
      "answer": 3,
      "why": "HBDH là hoạt độ LDH đo với 2-oxobutyrat, ưu tiên LDH1 và LDH2. 2-oxoglutarat là cơ chất của GLDH theo chiều amin hóa khử."
    },
    {
      "id": "hmq-05-22",
      "chapterIdx": 5,
      "lessonId": "t-hbdh",
      "difficulty": "easy",
      "q": "Trong phản ứng đo HBDH, biến đổi của NADH là gì?",
      "options": [
        "Bị phosphoryl hóa thành NADPH",
        "Bị oxy hóa thành NAD+",
        "Được khử thành NAD+",
        "Được tạo thành từ NAD+"
      ],
      "answer": 1,
      "why": "LDH khử 2-oxobutyrat thành 2-hydroxybutyrat, đồng thời oxy hóa NADH thành NAD+. Vì vậy A340 giảm."
    },
    {
      "id": "hmq-05-23",
      "chapterIdx": 5,
      "lessonId": "t-hbdh",
      "difficulty": "medium",
      "q": "Vì sao HBDH đo ở pH khoảng 7,5 còn LDH theo IFCC đo ở pH 9,4?",
      "options": [
        "HBDH đo chiều tiêu thụ H+, LDH IFCC đo chiều sinh H+",
        "Cả hai đo chiều sinh H+ nhưng chỉ HBDH sử dụng NADP+",
        "Cả hai đo chiều tiêu thụ H+ nhưng chỉ LDH IFCC sử dụng NADH",
        "HBDH đo chiều sinh H+, LDH IFCC đo chiều tiêu thụ H+"
      ],
      "answer": 0,
      "why": "HBDH theo chiều khử 2-oxobutyrat cần proton, thuận lợi ở pH trung tính tới kiềm nhẹ. LDH IFCC oxy hóa lactat, sinh H+ nên ưu tiên pH kiềm cao hơn."
    },
    {
      "id": "hmq-05-24",
      "chapterIdx": 5,
      "lessonId": "t-hbdh",
      "difficulty": "medium",
      "q": "Biện pháp nào giúp ước lượng LDH1 dựa trên đặc tính bền nhiệt của các isoenzyme?",
      "options": [
        "Đo trực tiếp LDH tại 60–65 °C suốt thời gian phản ứng",
        "Ủ mẫu 60–65 °C trong 30 phút rồi đo LDH ở 37 °C",
        "Thêm P-5-P rồi đo LDH ở 25 °C sau 30 phút",
        "Đông mẫu ở 0–4 °C trong 30 phút rồi đo LDH ở 60 °C"
      ],
      "answer": 1,
      "why": "LDH1 tương đối bền nhiệt, còn LDH giàu M dễ bị bất hoạt khi xử lý ở 60–65 °C. Hoạt độ LDH còn lại được đo ở nhiệt độ quy chuẩn 37 °C."
    },
    {
      "id": "hmq-05-25",
      "chapterIdx": 5,
      "lessonId": "t-hbdh",
      "difficulty": "medium",
      "q": "Vì sao phải tiền ủ mẫu với NADH trước khi thêm 2-oxobutyrat trong xét nghiệm HBDH?",
      "options": [
        "Loại tạo NADPH do glucose-6-phosphat qua G6PD",
        "Loại tiêu thụ NADH do 2-oxobutyrat qua LDH",
        "Loại tiêu thụ NADH do pyruvat nội sinh qua LDH",
        "Hoạt hóa apoenzyme bằng P-5-P trước phản ứng"
      ],
      "answer": 2,
      "why": "Pyruvat nội sinh bị LDH của mẫu khử và tiêu thụ NADH. Tiền ủ cho phép phản ứng phụ xảy ra trước khi thêm cơ chất chính 2-oxobutyrat."
    },
    {
      "id": "hmq-05-26",
      "chapterIdx": 5,
      "lessonId": "t-hbdh",
      "difficulty": "hard",
      "q": "Mẫu huyết thanh tan máu rõ có LDH 360 U/L và HBDH 330 U/L. Cách xử lý nào phù hợp nhất trước khi kết luận nguồn gốc LDH tăng?",
      "options": [
        "Kết luận tổn thương cơ tim vì tỷ số thấp hơn 1,2",
        "Bảo quản lạnh mẫu để loại LDH nguồn hồng cầu rồi đo lại",
        "Kết luận tổn thương gan vì HBDH tăng cùng LDH",
        "Lấy lại mẫu vì LDH1–2 từ hồng cầu có thể làm tỷ số giảm giả"
      ],
      "answer": 3,
      "why": "Tỷ số LDH/HBDH khoảng 1,09 có thể gợi ý ưu thế LDH1–2, nhưng hồng cầu giàu các isoenzyme này. Tan máu in vitro có thể mô phỏng tổn thương tim, cần lấy lại mẫu."
    },
    {
      "id": "hmq-06-01",
      "chapterIdx": 6,
      "lessonId": "t-ck",
      "difficulty": "easy",
      "q": "Trong chiều phản ứng CK được IFCC sử dụng để đo hoạt độ, creatin phosphat chuyển nhóm phosphoryl cho chất nào?",
      "options": [
        "ADP",
        "AMP",
        "Glucose",
        "NADP+"
      ],
      "answer": 0,
      "why": "CK chuyển phosphat từ creatin phosphat sang ADP để tạo ATP. Glucose và NADP+ tham gia các phản ứng ghép phía sau."
    },
    {
      "id": "hmq-06-02",
      "chapterIdx": 6,
      "lessonId": "t-ck",
      "difficulty": "easy",
      "q": "Isoenzyme CK nào chiếm trên 95% hoạt độ CK huyết thanh bình thường?",
      "options": [
        "CK-Mt",
        "CK-MB",
        "CK-BB",
        "CK-MM"
      ],
      "answer": 3,
      "why": "CK-MM chủ yếu có nguồn gốc cơ vân và chiếm ưu thế trong huyết thanh bình thường. CK-MB chỉ chiếm tỷ lệ nhỏ, còn CK-BB gần như bằng 0."
    },
    {
      "id": "hmq-06-03",
      "chapterIdx": 6,
      "lessonId": "t-ck",
      "difficulty": "medium",
      "q": "Chuỗi enzyme nào chuyển ATP do CK tạo thành sang tín hiệu NADPH tăng ở 340 nm?",
      "options": [
        "CK → LDH → GLDH",
        "CK → hexokinase → G6PDH",
        "CK → G6PDH → hexokinase",
        "CK → MDH → LDH"
      ],
      "answer": 1,
      "why": "Hexokinase dùng ATP phosphoryl hóa glucose tạo G6P. G6PDH oxy hóa G6P và khử NADP+ thành NADPH với tỷ lượng 1:1 so với ATP do CK tạo ra."
    },
    {
      "id": "hmq-06-04",
      "chapterIdx": 6,
      "lessonId": "t-ck",
      "difficulty": "medium",
      "q": "Trong thuốc thử CK, N-acetylcystein (NAC) có tác dụng chính nào?",
      "options": [
        "Tạo phức với ADP để hình thành cơ chất thật",
        "Ức chế adenylat kinase để ngăn tạo ATP phụ",
        "Oxy hóa NADPH để thiết lập tín hiệu quang học",
        "Khử nhóm thiol bị oxy hóa để tái hoạt hóa CK"
      ],
      "answer": 3,
      "why": "NAC khử các nhóm –SH đã bị oxy hóa, đặc biệt liên quan Cys283 của CK. AMP và Ap5A mới là các chất ức chế adenylat kinase."
    },
    {
      "id": "hmq-06-05",
      "chapterIdx": 6,
      "lessonId": "t-ck",
      "difficulty": "medium",
      "q": "Vì sao phải bỏ qua pha trễ khi xác định tốc độ tạo NADPH của phản ứng CK ghép enzyme?",
      "options": [
        "ATP và G6P cần đạt trạng thái dừng để tốc độ chỉ thị phản ánh CK",
        "NADPH phải bị oxy hóa hết trước khi bắt đầu đo",
        "Hexokinase và G6PDH phải trở thành bước giới hạn tốc độ",
        "ATP và G6P phải cạn hoàn toàn trước khi bắt đầu đo"
      ],
      "answer": 0,
      "why": "Hệ phản ứng ghép cần thời gian để ATP và G6P đạt trạng thái dừng, đồng thời CK được tái hoạt hóa bởi NAC. Đo quá sớm có thể cho tốc độ thấp giả."
    },
    {
      "id": "hmq-06-06",
      "chapterIdx": 6,
      "lessonId": "t-ck",
      "difficulty": "hard",
      "q": "Xét nghiệm CK-MB bằng ức chế miễn dịch cho CK toàn phần 180 U/L, hoạt độ còn lại sau ức chế tiểu đơn vị M là 110 U/L. Cách diễn giải phù hợp nhất là gì?",
      "options": [
        "CK-MB tính ra 220 U/L, nghi nhiễu CK-BB hoặc macro-CK",
        "CK-MB tính ra 110 U/L, phù hợp tỷ lệ bình thường",
        "CK-MB tính ra 55 U/L, phù hợp tỷ lệ bình thường",
        "CK-MB tính ra 70 U/L, khẳng định nguồn cơ tim"
      ],
      "answer": 0,
      "why": "Hoạt độ CK-MB ước lượng bằng hai lần hoạt độ còn lại, tức 220 U/L. Giá trị vượt CK toàn phần gợi ý CK-BB hoặc macro-CK gây sai số của phương pháp ức chế miễn dịch."
    },
    {
      "id": "hmq-06-07",
      "chapterIdx": 6,
      "lessonId": "t-ck",
      "difficulty": "hard",
      "q": "Khi đo CK, mẫu bị lấy nhầm vào ống EDTA thay vì heparin. Sai số nào có cơ sở nhất dù thuốc thử đã chứa Mg2+ và một lượng EDTA chuẩn hóa?",
      "options": [
        "CK thấp giả do EDTA lấy mất P-5-P khỏi CK",
        "CK cao giả do EDTA thúc đẩy tạo NADPH trực tiếp",
        "CK thấp giả do EDTA của mẫu làm giảm Mg2+ sẵn có",
        "CK cao giả do EDTA hoạt hóa tiểu đơn vị M"
      ],
      "answer": 2,
      "why": "CK và hexokinase cần phức Mg-nucleotide, nên Mg2+ có thể bị EDTA dư từ mẫu tạo phức. Lượng EDTA nhỏ trong thuốc thử được cân đối với Mg2+ để loại Ca2+ và kim loại nặng."
    },
    {
      "id": "hmq-06-08",
      "chapterIdx": 6,
      "lessonId": "t-alt",
      "difficulty": "easy",
      "q": "Sản phẩm của phản ứng chuyển amin giữa L-alanin và 2-oxoglutarat do ALT xúc tác là gì?",
      "options": [
        "Malat và L-alanin",
        "Pyruvat và L-glutamat",
        "Oxaloacetat và L-glutamat",
        "Lactat và L-aspartat"
      ],
      "answer": 1,
      "why": "ALT chuyển nhóm amin từ alanin sang 2-oxoglutarat tạo pyruvat và glutamat. Oxaloacetat là sản phẩm đặc trưng của AST."
    },
    {
      "id": "hmq-06-09",
      "chapterIdx": 6,
      "lessonId": "t-alt",
      "difficulty": "easy",
      "q": "Hoạt độ ALT huyết thanh chủ yếu phản ánh tình trạng nào?",
      "options": [
        "Hoạt động hủy cốt bào",
        "Hoạt động tạo cốt bào",
        "Tổn thương tế bào gan",
        "Khả năng tổng hợp protein của gan"
      ],
      "answer": 2,
      "why": "ALT tập trung chủ yếu ở bào tương tế bào gan và tăng khi tế bào bị tổn thương. Chức năng tổng hợp của gan cần đánh giá bằng các chỉ số như albumin và PT/INR."
    },
    {
      "id": "hmq-06-10",
      "chapterIdx": 6,
      "lessonId": "t-alt",
      "difficulty": "medium",
      "q": "Trong phép đo ALT IFCC, vì sao thêm LDH dư vào thuốc thử?",
      "options": [
        "Để tốc độ tiêu thụ NADH bị giới hạn bởi phản ứng LDH",
        "Để LDH chuyển nhóm amin của alanin sang 2-oxoglutarat",
        "Để LDH tái tạo P-5-P từ pyridoxamin phosphat",
        "Để tốc độ tiêu thụ NADH bị giới hạn bởi phản ứng ALT"
      ],
      "answer": 3,
      "why": "LDH chỉ thị khử pyruvat do ALT tạo ra, đồng thời tiêu thụ NADH. Khi LDH dư, ALT là bước giới hạn tốc độ của hệ ghép."
    },
    {
      "id": "hmq-06-11",
      "chapterIdx": 6,
      "lessonId": "t-alt",
      "difficulty": "medium",
      "q": "Ở phương pháp ALT có P-5-P, tiền ủ mẫu với R1 khoảng 5 phút thực hiện hai mục đích nào?",
      "options": [
        "Loại oxaloacetat bằng MDH và ức chế apoenzyme",
        "Loại ammoniac bằng GLDH và ức chế holoenzyme",
        "Loại glutamat nội sinh và chuyển holoenzyme thành apoenzyme",
        "Loại pyruvat nội sinh và chuyển apoenzyme thành holoenzyme"
      ],
      "answer": 3,
      "why": "LDH trong R1 tiêu thụ pyruvat nội sinh, còn P-5-P gắn với apoenzyme ALT để tái tạo holoenzyme. Hai quá trình giúp giảm sai số khi bắt đầu phản ứng chính."
    },
    {
      "id": "hmq-06-12",
      "chapterIdx": 6,
      "lessonId": "t-alt",
      "difficulty": "medium",
      "q": "Cặp thông số nào phân biệt đúng phép đo ALT và AST theo IFCC ở 37 °C?",
      "options": [
        "ALT pH 7,65 dùng MDH chỉ thị, AST pH 7,15 dùng LDH chỉ thị",
        "ALT pH 7,15 dùng LDH chỉ thị, AST pH 7,65 dùng MDH chỉ thị",
        "ALT pH 7,15 dùng MDH chỉ thị, AST pH 7,65 dùng LDH chỉ thị",
        "ALT pH 7,65 dùng LDH chỉ thị, AST pH 7,15 dùng MDH chỉ thị"
      ],
      "answer": 1,
      "why": "ALT tạo pyruvat nên dùng LDH làm chỉ thị ở pH 7,15. AST tạo oxaloacetat nên dùng MDH làm chỉ thị ở pH 7,65."
    },
    {
      "id": "hmq-06-13",
      "chapterIdx": 6,
      "lessonId": "t-alt",
      "difficulty": "hard",
      "q": "Bệnh nhân nghi viêm gan cấp nặng, máy đo ALT ghi nhận A340 ngay điểm đọc đầu đã gần mức nền và đường động học gần như phẳng. Thuốc thử và nội kiểm đạt yêu cầu. Nên xử lý ra sao?",
      "options": [
        "Nghi ALT thực sự rất thấp, trả kết quả theo độ dốc hiện tại",
        "Nghi NADH tích lũy quá nhiều, tăng thể tích mẫu khi đo lại",
        "Nghi NADH cạn trong pha trễ, pha loãng mẫu bằng NaCl 0,9% rồi đo lại",
        "Nghi thiếu P-5-P, tiếp tục kéo dài cửa sổ đọc trên cùng cuvet"
      ],
      "answer": 2,
      "why": "ALT rất cao có thể tiêu thụ hết NADH trong pha trễ nên máy ghi nhận tốc độ thấp giả. Pha loãng mẫu hoặc giảm thể tích mẫu giúp khôi phục pha đo tuyến tính."
    },
    {
      "id": "hmq-06-14",
      "chapterIdx": 6,
      "lessonId": "t-ast",
      "difficulty": "easy",
      "q": "Coenzyme bắt buộc của AST là chất nào?",
      "options": [
        "Nicotinamid adenin dinucleotid phosphat",
        "Pyridoxal-5'-phosphat",
        "N-acetylcystein",
        "Nicotinamid adenin dinucleotid dạng khử"
      ],
      "answer": 1,
      "why": "AST chuyển amin nhờ P-5-P, dạng hoạt động của vitamin B6. NADH được dùng trong phản ứng chỉ thị của MDH."
    },
    {
      "id": "hmq-06-15",
      "chapterIdx": 6,
      "lessonId": "t-ast",
      "difficulty": "easy",
      "q": "Chất nào do AST tạo ra được MDH khử thành malat trong phản ứng chỉ thị?",
      "options": [
        "2-Oxobutyrat",
        "2-Oxoglutarat",
        "Pyruvat",
        "Oxaloacetat"
      ],
      "answer": 3,
      "why": "AST tạo oxaloacetat từ aspartat, sau đó MDH khử oxaloacetat thành malat và oxy hóa NADH. Pyruvat là sản phẩm của ALT."
    },
    {
      "id": "hmq-06-16",
      "chapterIdx": 6,
      "lessonId": "t-ast",
      "difficulty": "medium",
      "q": "Vai trò của LDH bổ sung trong thuốc thử AST khác với MDH như thế nào?",
      "options": [
        "LDH chuyển aspartat thành oxaloacetat, MDH hoạt hóa apoenzyme",
        "LDH chuyển oxaloacetat thành malat, MDH loại pyruvat nội sinh",
        "LDH loại pyruvat nội sinh, MDH chuyển oxaloacetat thành malat",
        "LDH tái tạo NADH, MDH chuyển nhóm amin sang 2-oxoglutarat"
      ],
      "answer": 2,
      "why": "MDH làm enzyme chỉ thị chính cho oxaloacetat. LDH dư giúp loại pyruvat nội sinh trong tiền ủ và có thể xử lý pyruvat do oxaloacetat tự khử carboxyl."
    },
    {
      "id": "hmq-06-17",
      "chapterIdx": 6,
      "lessonId": "t-ast",
      "difficulty": "medium",
      "q": "Bệnh nhân tổn thương gan do rượu có AST/ALT lớn hơn 2. Cơ chế nào giải thích phù hợp nhất với tài liệu?",
      "options": [
        "Tổn thương ty thể giải phóng mAST và thiếu B6 làm ALT giảm tương đối",
        "Cảm ứng GGT trực tiếp tạo AST và tiêu thụ ALT",
        "Tổn thương ty thể giải phóng ALT1 và thiếu B6 làm AST giảm tương đối",
        "Hoạt hóa tạo cốt bào giải phóng AST và ức chế ALT"
      ],
      "answer": 0,
      "why": "Rượu có thể gây tổn thương ty thể làm mAST thoát ra, đồng thời thiếu P-5-P ảnh hưởng hoạt độ ALT nhiều hơn AST. Hai yếu tố làm tỷ số De Ritis tăng."
    },
    {
      "id": "hmq-06-18",
      "chapterIdx": 6,
      "lessonId": "t-ast",
      "difficulty": "medium",
      "q": "Tại sao huyết tương EDTA có thể dùng để đo AST, trong khi mẫu citrat dạng lỏng không được khuyến cáo?",
      "options": [
        "AST cần NADP+, còn EDTA ngăn tiêu thụ NADP+ ngoài phản ứng",
        "AST cần Zn2+, còn EDTA cung cấp đủ Zn2+ cho phản ứng",
        "AST cần Mg2+, còn citrat làm tăng Mg2+ trong thuốc thử",
        "AST cần P-5-P, còn citrat có thể pha loãng mẫu và ảnh hưởng enzyme chỉ thị"
      ],
      "answer": 3,
      "why": "AST không cần ion kim loại hoạt hóa mà cần P-5-P. Citrat có thể làm pha loãng mẫu và ảnh hưởng nhẹ đến hoạt độ enzyme chỉ thị."
    },
    {
      "id": "hmq-06-19",
      "chapterIdx": 6,
      "lessonId": "t-ast",
      "difficulty": "hard",
      "q": "Cùng một mẫu huyết thanh bị tan máu in vitro, AST tăng rõ hơn ALT. Cơ chế chính nào giải thích sai lệch tỷ số AST/ALT?",
      "options": [
        "Hồng cầu không có ALT nhưng giải phóng nhiều MDH chỉ thị",
        "Hồng cầu chứa AST gấp 15–40 lần huyết thanh, trong khi ALT chỉ khoảng 7 lần",
        "Hồng cầu chứa ALT gấp 15–40 lần huyết thanh, trong khi AST chỉ khoảng 7 lần",
        "Hồng cầu không có AST nhưng giải phóng nhiều P-5-P"
      ],
      "answer": 1,
      "why": "AST và ALT đều có trong hồng cầu nhưng mức chênh nồng độ AST giữa hồng cầu và huyết thanh lớn hơn. Tan máu có thể làm tỷ số AST/ALT tăng giả."
    },
    {
      "id": "hmq-06-20",
      "chapterIdx": 6,
      "lessonId": "t-ast",
      "difficulty": "hard",
      "q": "Một người không triệu chứng có AST tăng đơn độc kéo dài, ALT, CK và LDH bình thường, chỉ số tan máu đạt. Hoạt độ AST giảm mạnh sau kết tủa PEG. Nguyên nhân nào được gợi ý nhất?",
      "options": [
        "Cạn NADH trong phản ứng chỉ thị",
        "Tan máu làm giải phóng AST hồng cầu",
        "Macro-AST do AST gắn immunoglobulin",
        "Thiếu P-5-P trong thuốc thử AST"
      ],
      "answer": 2,
      "why": "Macro-AST có thể gây tăng AST đơn độc kéo dài và giảm hoạt độ sau kết tủa PEG. Cạn NADH hay thiếu P-5-P thường gây thấp giả."
    },
    {
      "id": "hmq-06-21",
      "chapterIdx": 6,
      "lessonId": "t-ggt",
      "difficulty": "easy",
      "q": "Sản phẩm màu được đo trong phương pháp GGT IFCC với cơ chất tổng hợp là chất nào?",
      "options": [
        "NADPH",
        "p-Nitrophenolat",
        "5-Amino-2-nitrobenzoat",
        "α-Naphthol"
      ],
      "answer": 2,
      "why": "GGT giải phóng 5-amino-2-nitrobenzoat màu vàng, theo dõi tăng hấp thụ ở 405–410 nm. p-Nitrophenolat là sản phẩm màu đo ALP."
    },
    {
      "id": "hmq-06-22",
      "chapterIdx": 6,
      "lessonId": "t-ggt",
      "difficulty": "easy",
      "q": "Trong phản ứng sinh lý, GGT chuyển loại gốc nào từ glutathion?",
      "options": [
        "Gốc hydrid",
        "Gốc α-amino",
        "Gốc phosphoryl",
        "Gốc γ-glutamyl"
      ],
      "answer": 3,
      "why": "GGT chuyển gốc γ-glutamyl sang acid amin, peptid hoặc nước. Chuyển phosphoryl là chức năng của kinase, còn chuyển nhóm amin thuộc aminotransferase."
    },
    {
      "id": "hmq-06-23",
      "chapterIdx": 6,
      "lessonId": "t-ggt",
      "difficulty": "medium",
      "q": "Glycylglycin trong thuốc thử GGT có hai vai trò chính nào?",
      "options": [
        "Làm chất khử và chất ổn định thiol",
        "Làm đệm và chất nhận gốc γ-glutamyl",
        "Làm đệm và chất nhận nhóm phosphoryl",
        "Làm chất chỉ thị và chất nhận hydrid"
      ],
      "answer": 1,
      "why": "Glycylglycin đệm ở pH khoảng 7,7 và nhận gốc γ-glutamyl từ acyl-enzyme. Quá trình chuyển peptid nhanh hơn thủy phân bằng nước, giúp tăng độ nhạy."
    },
    {
      "id": "hmq-06-24",
      "chapterIdx": 6,
      "lessonId": "t-ggt",
      "difficulty": "medium",
      "q": "Vì sao GGT IFCC sử dụng L-γ-glutamyl-3-carboxy-4-nitroanilid thay cho γ-glutamyl-p-nitroanilid cũ?",
      "options": [
        "Loại nhu cầu chất nhận glycylglycin khỏi phản ứng",
        "Chuyển phép đo trực tiếp thành phản ứng ghép NADH",
        "Tăng độ tan của cơ chất nhờ nhóm carboxyl bổ sung",
        "Giảm độ tan của cơ chất để giữ trong cuvet lâu hơn"
      ],
      "answer": 2,
      "why": "Nhóm carboxyl bổ sung làm tăng độ tan của cơ chất tổng hợp. Cơ chất cũ dễ kết tủa, đặc biệt ở nhiệt độ thấp."
    },
    {
      "id": "hmq-06-25",
      "chapterIdx": 6,
      "lessonId": "t-ggt",
      "difficulty": "medium",
      "q": "Bệnh nhân dùng phenytoin có GGT tăng, 5'-NT bình thường và ALP không tăng đáng kể. Cơ chế nào phù hợp nhất?",
      "options": [
        "Cảm ứng tổng hợp GGT ở tế bào gan",
        "Tăng hoại tử ty thể giải phóng GLDH",
        "Tăng tạo xương giải phóng GGT và ALP",
        "Tăng phá hủy hồng cầu giải phóng GGT"
      ],
      "answer": 0,
      "why": "Phenytoin có thể cảm ứng tổng hợp GGT mà không gây ứ mật rõ. 5'-NT không bị cảm ứng bởi thuốc này nên có thể bình thường."
    },
    {
      "id": "hmq-06-26",
      "chapterIdx": 6,
      "lessonId": "t-ggt",
      "difficulty": "hard",
      "q": "Mẫu tan máu có GGT bất thường, máy báo A ban đầu cao ở 405 nm. Cơ chế gây nghi ngờ sai số trực tiếp nhất là gì?",
      "options": [
        "Hb hấp thụ gần đỉnh Soret, làm tăng hấp thụ nền",
        "GGT từ hồng cầu giải phóng, làm hoạt độ tăng thật trong cuvet",
        "NADH từ hồng cầu hấp thụ cực đại ở 405 nm",
        "ACP hồng cầu thủy phân cơ chất γ-glutamyl, tạo thêm màu"
      ],
      "answer": 0,
      "why": "Hồng cầu gần như không chứa GGT nên nhiễu chủ yếu là quang học. Hb có đỉnh Soret gần 415 nm, sát bước sóng đo GGT và có thể gây sai số."
    },
    {
      "id": "hmq-07-01",
      "chapterIdx": 7,
      "lessonId": "t-alp",
      "difficulty": "easy",
      "q": "Trong phương pháp IFCC định lượng ALP, độ hấp thụ của p-nitrophenolat được đo ở bước sóng nào?",
      "options": [
        "405 nm",
        "260 nm",
        "590 nm",
        "340 nm"
      ],
      "answer": 0,
      "why": "p-Nitrophenolat màu vàng có cực đại hấp thụ khoảng 400–405 nm. Bước sóng 340 nm thường dùng cho NADH hoặc NADPH."
    },
    {
      "id": "hmq-07-02",
      "chapterIdx": 7,
      "lessonId": "t-alp",
      "difficulty": "easy",
      "q": "Những ion kim loại nào cần thiết cho cấu trúc và hoạt tính xúc tác của ALP?",
      "options": [
        "Ca2+ và Cu2+",
        "Fe và Cu2+",
        "Zn2+ và Mg2+",
        "Ni2+ và Mg2+"
      ],
      "answer": 2,
      "why": "Mỗi tiểu đơn vị ALP có hai Zn2+ tham gia xúc tác và một Mg2+ ổn định cấu dạng, tăng hoạt tính. Ni2+ được dùng để ức chế chọn lọc 5'-NT trong phương pháp cổ điển."
    },
    {
      "id": "hmq-07-03",
      "chapterIdx": 7,
      "lessonId": "t-alp",
      "difficulty": "easy",
      "q": "Hoạt độ ALP nguồn xương tăng chủ yếu khi loại tế bào nào tăng hoạt động?",
      "options": [
        "Tạo cốt bào",
        "Tiểu cầu",
        "Hủy cốt bào",
        "Hồng cầu"
      ],
      "answer": 0,
      "why": "ALP xương phản ánh hoạt động tạo cốt bào, tăng trong Paget, còi xương và liền xương gãy. TRAP 5b liên quan hoạt động hủy xương."
    },
    {
      "id": "hmq-07-04",
      "chapterIdx": 7,
      "lessonId": "t-alp",
      "difficulty": "medium",
      "q": "Vì sao đệm AMP (2-amino-2-methyl-1-propanol) làm tăng tốc độ phản ứng ALP?",
      "options": [
        "AMP cung cấp ATP cho phản ứng ghép hexokinase",
        "AMP làm p-nitrophenolat chuyển thành dạng không màu",
        "AMP nhận phosphat từ phospho-enzyme, thúc đẩy tái tạo enzyme",
        "AMP tạo phức bền với Zn2+ và loại Zn2+ khỏi enzyme"
      ],
      "answer": 2,
      "why": "Ngoài giữ pH, AMP có nhóm –OH nhận phosphat, giúp tăng tốc bước tháo phosphat khỏi phospho-enzyme. Phương pháp ALP là phép đo tăng màu trực tiếp."
    },
    {
      "id": "hmq-07-05",
      "chapterIdx": 7,
      "lessonId": "t-alp",
      "difficulty": "medium",
      "q": "Vì sao ở pH 10,4 có thể đo liên tục sản phẩm từ pNPP, trong khi ở pH 5 của ACP thường cần bước thêm kiềm khi dùng pNPP?",
      "options": [
        "p-Nitrophenol ở pH 10,4 chủ yếu ở dạng phenolat màu vàng",
        "pNPP ở pH 5 tạo NADH hấp thụ mạnh tại 405 nm",
        "p-Nitrophenol ở pH 10,4 chủ yếu ở dạng phenol không màu",
        "pNPP ở pH 10,4 tạo NADPH hấp thụ tại 340 nm"
      ],
      "answer": 0,
      "why": "p-Nitrophenol có pKa khoảng 7,15 nên ở pH 10,4 gần như hoàn toàn ở dạng phenolat màu vàng. Ở pH 5 sản phẩm chủ yếu ở dạng phenol không màu, cần kiềm hóa để phát màu."
    },
    {
      "id": "hmq-07-06",
      "chapterIdx": 7,
      "lessonId": "t-alp",
      "difficulty": "medium",
      "q": "Vai trò của HEDTA trong thuốc thử ALP IFCC chứa sẵn Zn2+ và Mg2+ là gì?",
      "options": [
        "Thay thế pNPP làm cơ chất thủy phân chính của ALP",
        "Thay thế Mg2+ làm ion hoạt hóa cấu dạng dimer",
        "Loại hoàn toàn Zn2+ và Mg2+ khỏi trung tâm hoạt động",
        "Giữ nồng độ ion kim loại tự do ổn định và bắt kim loại tạp"
      ],
      "answer": 3,
      "why": "HEDTA đóng vai trò đệm ion kim loại, giữ Zn2+/Mg2+ tự do ổn định và tạo phức với tạp chất kim loại. Zn2+ dư cũng có thể gây ức chế ALP."
    },
    {
      "id": "hmq-07-07",
      "chapterIdx": 7,
      "lessonId": "t-alp",
      "difficulty": "hard",
      "q": "Kết quả ALP và Ca cùng thấp bất thường, K lại tăng rất cao. Phòng xét nghiệm nghi nhiễm EDTA-K2. Cần làm gì để kiểm tra hoạt độ ALP?",
      "options": [
        "Đổi đệm AMP sang đệm citrat để giải phóng ion kim loại",
        "Thêm Zn2+ vào mẫu cũ rồi chấp nhận kết quả sau bổ sung",
        "Kéo dài thời gian đọc trên mẫu cũ để bù hoạt độ đã mất",
        "Lấy lại huyết thanh hoặc huyết tương heparin rồi đo lại"
      ],
      "answer": 3,
      "why": "EDTA tạo phức với Zn2+ và Mg2+, làm ALP mất hoạt tính, có thể khó hồi phục. Đồng thời Ca thấp và K cao gợi ý nhiễm EDTA-K2, nên cần lấy lại mẫu thích hợp."
    },
    {
      "id": "hmq-07-08",
      "chapterIdx": 7,
      "lessonId": "t-alp",
      "difficulty": "hard",
      "q": "Mẫu ALP rất cao được pha loãng 1 phần mẫu với 9 phần NaCl 0,9%. Khi đo lại trong pha tuyến tính, ΔA405/phút = 0,075 và hệ số là 2764. Hoạt độ ALP mẫu gốc gần nhất là bao nhiêu?",
      "options": [
        "1866 U/L",
        "207 U/L",
        "2764 U/L",
        "2073 U/L"
      ],
      "answer": 3,
      "why": "Hoạt độ mẫu pha loãng là 0,075 × 2764 ≈ 207,3 U/L. Nhân hệ số pha loãng 10 thu được 2073 U/L."
    },
    {
      "id": "hmq-07-09",
      "chapterIdx": 7,
      "lessonId": "t-acp",
      "difficulty": "easy",
      "q": "Chất nào được dùng để ức chế chọn lọc ACP tiền liệt tuyến khi đo hoạt độ ACP?",
      "options": [
        "L-Tartrat",
        "N-acetylcystein",
        "Ni2+",
        "β-Glycerophosphat"
      ],
      "answer": 0,
      "why": "L-Tartrat ức chế ACP tiền liệt tuyến, trong khi ACP hồng cầu và TRAP kháng tartrat. Ni2+ được dùng trong phương pháp phân biệt 5'-NT với ALP."
    },
    {
      "id": "hmq-07-10",
      "chapterIdx": 7,
      "lessonId": "t-acp",
      "difficulty": "easy",
      "q": "Dạng ACP nào được dùng làm chỉ điểm hủy xương?",
      "options": [
        "ACP lysosom gan",
        "PAP tiền liệt tuyến",
        "ACP1 hồng cầu",
        "TRAP 5b"
      ],
      "answer": 3,
      "why": "TRAP 5b là ACP kháng tartrat có nguồn gốc hủy cốt bào, phản ánh hoạt động hủy xương. PAP liên quan chủ yếu đến tuyến tiền liệt."
    },
    {
      "id": "hmq-07-11",
      "chapterIdx": 7,
      "lessonId": "t-acp",
      "difficulty": "medium",
      "q": "Trong phương pháp ACP động học sử dụng α-naphthyl phosphat, Fast Red TR có vai trò nào?",
      "options": [
        "Tạo phức Zn2+ để ổn định trung tâm xúc tác",
        "Ức chế ACP kháng tartrat trong mẫu",
        "Ghép với α-naphthol tạo phẩm màu azo",
        "Chuyển α-naphthyl phosphat trực tiếp thành NADH"
      ],
      "answer": 2,
      "why": "ACP thủy phân α-naphthyl phosphat giải phóng α-naphthol. Fast Red TR ghép đôi với α-naphthol tạo phẩm màu azo, đo ở 405 nm ngay trong môi trường acid."
    },
    {
      "id": "hmq-07-12",
      "chapterIdx": 7,
      "lessonId": "t-acp",
      "difficulty": "medium",
      "q": "Trong phương pháp pNPP điểm cuối đo ACP, việc thêm NaOH sau thời gian ủ cố định có tác dụng nào?",
      "options": [
        "Hoạt hóa ACP và ổn định mẫu ở pH 5",
        "Ngừng phản ứng ACP và tạo p-nitrophenolat màu vàng",
        "Kéo dài phản ứng ACP và tạo p-nitrophenol không màu",
        "Ức chế chọn lọc ACP hồng cầu và giữ pH acid"
      ],
      "answer": 1,
      "why": "NaOH làm pH tăng mạnh, ngừng hoạt động ACP và ion hóa p-nitrophenol thành p-nitrophenolat vàng. Đây là nguyên tắc đo điểm cuối."
    },
    {
      "id": "hmq-07-13",
      "chapterIdx": 7,
      "lessonId": "t-acp",
      "difficulty": "medium",
      "q": "Nếu đo ACP toàn phần được 18 U/L và ACP kháng L-tartrat là 11 U/L, phần hoạt độ nhạy L-tartrat ước tính bằng bao nhiêu?",
      "options": [
        "11 U/L",
        "18 U/L",
        "7 U/L",
        "29 U/L"
      ],
      "answer": 2,
      "why": "Phần hoạt độ bị L-tartrat ức chế bằng ACP toàn phần trừ ACP kháng tartrat, tức 18 − 11 = 7 U/L. Phép trừ này dùng để ước tính ACP tiền liệt tuyến nhưng còn có giới hạn về tính đặc hiệu."
    },
    {
      "id": "hmq-07-14",
      "chapterIdx": 7,
      "lessonId": "t-acp",
      "difficulty": "hard",
      "q": "Huyết thanh để hở vài giờ ở nhiệt độ phòng, không được acid hóa trước khi định lượng ACP tiền liệt tuyến. Sai lệch nào dễ xảy ra nhất?",
      "options": [
        "Cao giả do CO2 thoát ra làm pH giảm và ACP được hoạt hóa",
        "Thấp giả do CO2 thoát ra làm pH tăng và ACP mất hoạt tính",
        "Cao giả do CO2 thoát ra làm ACP kháng tartrat chuyển thành PAP",
        "Thấp giả do CO2 tích lũy làm pH giảm xuống khoảng 5–6"
      ],
      "answer": 1,
      "why": "Khi CO2 thoát ra, pH huyết thanh có thể tăng tới 7,5–8, làm ACP tiền liệt tuyến kém bền và mất hoạt tính. Tách nhanh và acid hóa mẫu tới pH 5–6 giúp ổn định enzyme."
    },
    {
      "id": "hmq-07-15",
      "chapterIdx": 7,
      "lessonId": "t-acp",
      "difficulty": "hard",
      "q": "Trên mẫu tan máu rõ, ACP toàn phần và phần kháng L-tartrat đều rất cao. Vì sao phép trừ hai hoạt độ này vẫn có thể cho kết quả ACP tiền liệt tuyến thiếu chính xác?",
      "options": [
        "ACP hồng cầu nhạy tartrat nên chỉ tăng phần bị ức chế mà không nhiễu quang",
        "ACP hồng cầu kháng tartrat làm hai số đo lớn, Hb còn gây nhiễu quang",
        "ACP hồng cầu không đáng kể nên sai số chủ yếu do hao NADH",
        "ACP tiền liệt tuyến được hoạt hóa bởi Hb nên phản ứng vượt vùng acid"
      ],
      "answer": 1,
      "why": "Hồng cầu chứa nhiều ACP1 kháng tartrat, làm tăng cả hoạt độ toàn phần và kháng tartrat; phép trừ hai số lớn có sai số tương đối cao ở hiệu. Hb còn hấp thụ ở 405 nm, nên cần lấy lại mẫu."
    },
    {
      "id": "hmq-07-16",
      "chapterIdx": 7,
      "lessonId": "t-5nt",
      "difficulty": "easy",
      "q": "Cơ chất nào được dùng để đo 5'-nucleotidase trong phương pháp ghép ADA–GLDH?",
      "options": [
        "Adenosin 5'-monophosphat",
        "p-Nitrophenyl phosphat",
        "2-Amino-2-methyl-1-propanol",
        "α-Naphthyl phosphat"
      ],
      "answer": 0,
      "why": "5'-NT thủy phân adenosin 5'-monophosphat (AMP) tạo adenosin và phosphat vô cơ. AMP của đệm ALP là một hợp chất khác."
    },
    {
      "id": "hmq-07-17",
      "chapterIdx": 7,
      "lessonId": "t-5nt",
      "difficulty": "easy",
      "q": "Tín hiệu quang học của phương pháp đo 5'-NT ghép ADA–GLDH là gì?",
      "options": [
        "A405 tăng do p-nitrophenolat được tạo thành",
        "A340 tăng do NADPH được tạo thành",
        "A340 giảm do NADH bị oxy hóa",
        "A405 tăng do phẩm màu azo được tạo thành"
      ],
      "answer": 2,
      "why": "GLDH tiêu thụ NADH khi cố định NH3 sinh ra từ chuỗi phản ứng ghép. Vì NADH hấp thụ ở 340 nm, hoạt độ được biểu thị qua tốc độ giảm hấp thụ."
    },
    {
      "id": "hmq-07-18",
      "chapterIdx": 7,
      "lessonId": "t-5nt",
      "difficulty": "medium",
      "q": "Vì sao ADA và GLDH phải được cung cấp dư trong phương pháp động học đo 5'-NT?",
      "options": [
        "Để ADA và GLDH tiêu thụ hết AMP trước khi đo",
        "Để 5'-NT là bước giới hạn tốc độ của chuỗi phản ứng",
        "Để GLDH là bước giới hạn tốc độ tiêu thụ NADH",
        "Để ADA là bước giới hạn tốc độ tạo NH3"
      ],
      "answer": 1,
      "why": "ADA chuyển adenosin thành inosine và NH3, GLDH tiêu thụ NH3 cùng NADH. Cả hai enzyme phải dư để tốc độ thay đổi NADH phản ánh hoạt độ 5'-NT."
    },
    {
      "id": "hmq-07-19",
      "chapterIdx": 7,
      "lessonId": "t-5nt",
      "difficulty": "medium",
      "q": "Trong phương pháp 5'-NT, β-glycerophosphat giúp giảm nhiễu do ALP bằng cơ chế nào?",
      "options": [
        "Ức chế chọn lọc trung tâm Zn2+ của 5'-NT",
        "Cạnh tranh với AMP làm cơ chất cho ALP",
        "Hoạt hóa ADA để làm cạn adenosin nội sinh",
        "Cạnh tranh với NADH làm coenzyme của GLDH"
      ],
      "answer": 1,
      "why": "β-Glycerophosphat là cơ chất ALP có thể thủy phân nhưng 5'-NT không thủy phân. Cung cấp dư chất này giúp giảm phần AMP bị ALP thủy phân."
    },
    {
      "id": "hmq-07-20",
      "chapterIdx": 7,
      "lessonId": "t-5nt",
      "difficulty": "medium",
      "q": "Trong phương pháp cổ điển đo phosphat giải phóng từ AMP, tại sao phải đo hai ống có và không có Ni2+?",
      "options": [
        "Ni2+ hoạt hóa cả ALP và 5'-NT, phần tổng phản ánh 5'-NT",
        "Ni2+ ức chế ADA, phần chênh lệch phản ánh 5'-NT",
        "Ni2+ ức chế ALP, phần chênh lệch phản ánh 5'-NT",
        "Ni2+ ức chế 5'-NT, phần chênh lệch phản ánh 5'-NT"
      ],
      "answer": 3,
      "why": "Ni2+ ức chế chọn lọc 5'-NT nhưng không ức chế ALP trong phương pháp cổ điển. Lấy giá trị không có Ni2+ trừ giá trị có Ni2+ giúp loại phần ALP."
    },
    {
      "id": "hmq-07-21",
      "chapterIdx": 7,
      "lessonId": "t-5nt",
      "difficulty": "medium",
      "q": "Vì sao nên tiền ủ mẫu với hệ GLDH, 2-oxoglutarat và NADH trước khi thêm AMP để đo 5'-NT?",
      "options": [
        "Loại AMP bằng 5'-NT trước khi bắt đầu phản ứng",
        "Loại NH3 nội sinh có thể tiêu thụ NADH độc lập với 5'-NT",
        "Loại phosphat vô cơ có thể tạo NADPH qua GLDH",
        "Loại Zn2+ nội sinh nhờ EDTA để ức chế ALP"
      ],
      "answer": 1,
      "why": "NH3 nội sinh có thể tham gia phản ứng GLDH ngay cả khi chưa có AMP. Tiền ủ giúp tiêu thụ NH3 nền trước khi khởi động phản ứng chính."
    },
    {
      "id": "hmq-07-22",
      "chapterIdx": 7,
      "lessonId": "t-5nt",
      "difficulty": "hard",
      "q": "Một người có ALP tăng, đang dùng phenobarbital và được ghi nhận GGT tăng. Mẫu 5'-NT lấy trong ống EDTA cho kết quả bình thường. Cần xử lý thế nào để phân biệt ứ mật với nguồn gốc xương?",
      "options": [
        "Đo lại 5'-NT trên huyết thanh vì EDTA có thể gây giảm giả do tạo phức Zn2+",
        "Kết luận ứ mật từ GGT vì phenobarbital làm giảm GGT",
        "Đo lại 5'-NT trên ống heparin amoni để loại ảnh hưởng của EDTA",
        "Kết luận nguồn xương từ 5'-NT vì EDTA làm hoạt hóa 5'-NT"
      ],
      "answer": 0,
      "why": "EDTA có thể làm giảm giả 5'-NT do lấy Zn2+, trong khi phenobarbital có khả năng cảm ứng GGT. Cần đo lại 5'-NT với mẫu phù hợp trước khi quy kết nguồn ALP."
    },
    {
      "id": "hmq-08-01",
      "chapterIdx": 8,
      "lessonId": "t-amylase",
      "difficulty": "easy",
      "q": "α-Amylase thủy phân chủ yếu loại liên kết nào trong amylose?",
      "options": [
        "Liên kết α-1,6 tại điểm nhánh",
        "Liên kết ester ở vị trí sn-3",
        "Liên kết α-1,4 ở bên trong mạch",
        "Liên kết β-1,4 ở bên trong mạch"
      ],
      "answer": 2,
      "why": "α-Amylase là endo-glycosidase cắt ngẫu nhiên các liên kết α-1,4 bên trong chuỗi glucan. Enzyme không cắt liên kết α-1,6 hoặc liên kết β."
    },
    {
      "id": "hmq-08-02",
      "chapterIdx": 8,
      "lessonId": "t-amylase",
      "difficulty": "easy",
      "q": "Khi đo α-amylase huyết thanh bằng EPS-G7 theo IFCC, tín hiệu quang được theo dõi ở bước sóng nào?",
      "options": [
        "340 nm",
        "580 nm",
        "660 nm",
        "405 nm"
      ],
      "answer": 3,
      "why": "Phản ứng ghép với α-glucosidase giải phóng p-nitrophenol, dạng phenolat màu vàng hấp thụ ở 405 nm. Bước sóng 660 nm thuộc phương pháp Caraway dùng iod–tinh bột."
    },
    {
      "id": "hmq-08-03",
      "chapterIdx": 8,
      "lessonId": "t-amylase",
      "difficulty": "medium",
      "q": "Vì sao cơ chất EPS-G7 có nhóm 4,6-ethyliden ở đầu không khử?",
      "options": [
        "Tăng khả năng β-amylase tiếp cận đầu không khử",
        "Thay thế hoàn toàn nhu cầu về Ca²⁺ của amylase",
        "Cho α-glucosidase cắt trước α-amylase",
        "Ngăn α-glucosidase thủy phân cơ chất nguyên vẹn"
      ],
      "answer": 3,
      "why": "Nhóm ethyliden chặn hoạt động exo của α-glucosidase trên EPS-G7. Sau khi α-amylase cắt bên trong, mảnh mang pNP mới được α-glucosidase thủy phân tiếp."
    },
    {
      "id": "hmq-08-04",
      "chapterIdx": 8,
      "lessonId": "t-amylase",
      "difficulty": "medium",
      "q": "So với phương pháp EPS-G7, phương pháp CNP-G3 có đặc điểm nào?",
      "options": [
        "Giải phóng CNP trực tiếp, không cần α-glucosidase phụ trợ",
        "Giải phóng pNP gián tiếp, cần β-glucosidase phụ trợ",
        "Đo methylresorufin sau thủy phân ester trung gian",
        "Đo giảm độ hấp thụ của phức iod–amylose"
      ],
      "answer": 0,
      "why": "α-Amylase cắt CNP-G3 trực tiếp để giải phóng CNP đo ở 405 nm. EPS-G7 cần α-glucosidase phụ trợ và có pha trễ của phản ứng ghép."
    },
    {
      "id": "hmq-08-05",
      "chapterIdx": 8,
      "lessonId": "t-amylase",
      "difficulty": "hard",
      "q": "Một mẫu huyết tương EDTA có hoạt độ α-amylase thấp hơn rõ rệt so với huyết thanh lấy cùng lúc. Cơ chế nào giải thích phù hợp nhất?",
      "options": [
        "EDTA giải phóng α-amylase từ hồng cầu",
        "EDTA tạo phức với Ca²⁺ cấu trúc của α-amylase",
        "EDTA làm tăng hoạt hóa dị lập thể bởi Cl⁻",
        "EDTA thúc đẩy giải phóng pNP từ EPS-G7"
      ],
      "answer": 1,
      "why": "Ca²⁺ giúp duy trì cấu trúc khe xúc tác của α-amylase; EDTA, citrat và oxalat lấy mất ion này nên gây giảm giả. Huyết thanh hoặc huyết tương heparin phù hợp hơn."
    },
    {
      "id": "hmq-08-06",
      "chapterIdx": 8,
      "lessonId": "t-amylase",
      "difficulty": "hard",
      "q": "Bệnh nhân có amylase huyết thanh tăng dai dẳng, lipase bình thường và amylase niệu thấp. Tỷ số độ thanh thải amylase/creatinin là 0,6%. Giải thích nào phù hợp nhất?",
      "options": [
        "Viêm tụy cấp gây bài tiết nhiều amylase qua nước tiểu",
        "Nhiễm nước bọt làm giảm hoạt độ amylase huyết thanh",
        "Macroamylase bị giữ lại trong máu do kích thước phức hợp lớn",
        "Suy thận làm tăng tỷ số độ thanh thải amylase/creatinin"
      ],
      "answer": 2,
      "why": "Phức hợp macroamylase với immunoglobulin hoặc polysaccharid khó lọc qua cầu thận. Amylase niệu thấp cùng tỷ số dưới 1% và lipase bình thường gợi ý macroamylase."
    },
    {
      "id": "hmq-08-07",
      "chapterIdx": 8,
      "lessonId": "t-lipase",
      "difficulty": "easy",
      "q": "Lipase tụy ưu tiên thủy phân các liên kết ester nào của triacylglycerol?",
      "options": [
        "Chỉ vị trí sn-2",
        "Vị trí sn-1 và sn-3",
        "Vị trí sn-1 và sn-2",
        "Vị trí sn-2 và sn-3"
      ],
      "answer": 1,
      "why": "Lipase tụy có tính đặc hiệu vị trí sn-1,3, tạo 2-monoacylglycerol và hai acid béo tự do. Liên kết tại sn-2 gần như không bị cắt trực tiếp."
    },
    {
      "id": "hmq-08-08",
      "chapterIdx": 8,
      "lessonId": "t-lipase",
      "difficulty": "easy",
      "q": "Phương pháp định lượng hoạt độ lipase bằng DGGR theo dõi chất màu nào?",
      "options": [
        "Methylresorufin ở 580 nm",
        "p-Nitrophenolat ở 405 nm",
        "Quinoneimine ở 505 nm",
        "NADPH ở 340 nm"
      ],
      "answer": 0,
      "why": "Lipase thủy phân DGGR tạo ester trung gian không bền, sau đó ester tự thủy phân giải phóng methylresorufin màu đỏ tía ở 580 nm."
    },
    {
      "id": "hmq-08-09",
      "chapterIdx": 8,
      "lessonId": "t-lipase",
      "difficulty": "medium",
      "q": "Khi bề mặt giọt lipid được phủ muối mật, colipase trong thuốc thử có tác dụng chính nào?",
      "options": [
        "Tách lipase tụy khỏi bề mặt và đóng nắp xúc tác",
        "Trực tiếp thủy phân DGGR thành methylresorufin",
        "Neo lipase vào bề mặt giọt lipid và giữ nắp mở",
        "Thay thế Ser trong bộ ba xúc tác của lipase"
      ],
      "answer": 2,
      "why": "Muối mật có thể đẩy lipase khỏi bề mặt giọt lipid. Colipase gắn với lipase và bề mặt có muối mật, giúp duy trì trạng thái xúc tác."
    },
    {
      "id": "hmq-08-10",
      "chapterIdx": 8,
      "lessonId": "t-lipase",
      "difficulty": "medium",
      "q": "Ở bệnh nhân đến khám muộn sau khởi phát viêm tụy cấp, lý do nào ủng hộ ưu tiên xét nghiệm lipase hơn amylase?",
      "options": [
        "Lipase phản ánh trực tiếp mức độ nặng của viêm tụy",
        "Lipase tăng đặc trưng trong viêm tuyến mang tai",
        "Lipase trở về bình thường sớm hơn amylase",
        "Lipase thường duy trì tăng lâu hơn amylase"
      ],
      "answer": 3,
      "why": "Lipase có thể tăng kéo dài 8–14 ngày, trong khi amylase thường trở về bình thường sau 3–5 ngày. Mức tăng lipase không tương quan với mức độ nặng của viêm tụy."
    },
    {
      "id": "hmq-08-11",
      "chapterIdx": 8,
      "lessonId": "t-lipase",
      "difficulty": "hard",
      "q": "Hoạt độ lipase đo trên mẫu lấy ngay sau khi bệnh nhân được tiêm heparin tăng bất thường. Cơ chế nhiễu nào cần nghĩ đến?",
      "options": [
        "Muối mật bị heparin loại khỏi bề mặt nhũ tương",
        "Heparin giải phóng lipoprotein lipase và lipase gan từ nội mô vào máu",
        "Methylresorufin bị chuyển về dạng không màu do heparin",
        "Colipase được giải phóng từ hồng cầu sau tiêm heparin"
      ],
      "answer": 1,
      "why": "Heparin giải phóng LPL và lipase gan vào máu, các enzyme này có thể thủy phân lipid nội sinh hoặc một phần cơ chất xét nghiệm. Nên lấy mẫu trước khi tiêm heparin."
    },
    {
      "id": "hmq-08-12",
      "chapterIdx": 8,
      "lessonId": "t-lipase",
      "difficulty": "hard",
      "q": "Trong mẫu huyết thanh có triglycerid rất cao, tốc độ tạo màu từ DGGR giảm. Ngoài tán xạ ánh sáng, cơ chế nào có thể gây giảm giả hoạt độ lipase?",
      "options": [
        "Triglycerid nội sinh giúp ổn định micelle và tăng tốc độ tạo màu",
        "Triglycerid nội sinh cạnh tranh với DGGR nhưng không tạo methylresorufin",
        "Triglycerid nội sinh giải phóng ADA1 từ hồng cầu",
        "Triglycerid nội sinh làm tăng giải phóng colipase trong mẫu"
      ],
      "answer": 1,
      "why": "Triglycerid nội sinh cạnh tranh với DGGR và có thể làm thay đổi cấu trúc micelle. Sự thủy phân triglycerid không trực tiếp tạo methylresorufin nên tốc độ tạo màu có thể thấp giả."
    },
    {
      "id": "hmq-08-13",
      "chapterIdx": 8,
      "lessonId": "t-afu",
      "difficulty": "easy",
      "q": "α-L-Fucosidase (AFU) có vai trò sinh hóa nào?",
      "options": [
        "Tách maltose từ đầu không khử của α-glucan",
        "Tách dipeptid ở đầu C của chuỗi polypeptid",
        "Tách gốc α-L-fucose ở đầu không khử của oligosaccharid",
        "Tách nhóm amin khỏi adenosine của đường purin"
      ],
      "answer": 2,
      "why": "AFU là exo-glycosidase lysosome, thủy phân liên kết glycosid của α-L-fucose trên glycoconjugate. Các chức năng còn lại thuộc β-amylase, ACE và ADA."
    },
    {
      "id": "hmq-08-14",
      "chapterIdx": 8,
      "lessonId": "t-afu",
      "difficulty": "easy",
      "q": "Cơ chất CNPF dùng định lượng hoạt độ AFU giải phóng chất màu nào?",
      "options": [
        "2-Chloro-4-nitrophenol",
        "6-Methylresorufin",
        "5-Thio-2-nitrobenzoat",
        "6-Phosphogluconat"
      ],
      "answer": 0,
      "why": "AFU thủy phân CNPF tạo L-fucose và 2-chloro-4-nitrophenol (CNP). Dạng phenolat của CNP hấp thụ ở khoảng 405 nm."
    },
    {
      "id": "hmq-08-15",
      "chapterIdx": 8,
      "lessonId": "t-afu",
      "difficulty": "medium",
      "q": "Vì sao CNPF thuận lợi hơn pNP-α-L-fucosid (PNP-AFU) khi đo AFU động học ở pH gần trung tính?",
      "options": [
        "CNP cần kiềm hóa sau mỗi lần đọc để tạo màu ổn định",
        "CNP chỉ hình thành khi bổ sung α-glucosidase phụ trợ",
        "CNP có pKa thấp hơn nên phần lớn ở dạng phenolat có màu",
        "CNP có pKa cao hơn nên phần lớn ở dạng phân tử không màu"
      ],
      "answer": 2,
      "why": "CNP có pKa khoảng 5,5, thấp hơn pKa khoảng 7,15 của pNP. Do đó ở pH 6,5–7,0, CNP có tỷ lệ ion hóa cao và thích hợp cho phép đo liên tục."
    },
    {
      "id": "hmq-08-16",
      "chapterIdx": 8,
      "lessonId": "t-afu",
      "difficulty": "medium",
      "q": "Một bệnh nhân xơ gan có AFP không tăng nhưng AFU tăng. Cách diễn giải nào phù hợp?",
      "options": [
        "AFU tăng cho phép chẩn đoán xác định fucosidosis ở người trưởng thành",
        "AFU tăng một mình đủ để khẳng định HCC ở bệnh nhân xơ gan",
        "AFP bình thường đủ để loại trừ hoàn toàn HCC bất kể mức AFU",
        "AFU bổ trợ phát hiện HCC, cần phối hợp hình ảnh và dấu ấn khác"
      ],
      "answer": 3,
      "why": "AFU có thể tăng ở HCC ngay cả khi AFP âm tính, nhưng cũng tăng trong xơ gan và viêm gan. Vì vậy AFU có vai trò bổ trợ chẩn đoán."
    },
    {
      "id": "hmq-08-17",
      "chapterIdx": 8,
      "lessonId": "t-afu",
      "difficulty": "hard",
      "q": "Hai mẫu cùng bệnh nhân được đo AFU bằng cùng quy trình, nhưng mẫu chưa được tách tế bào trong thời gian dài cho kết quả cao hơn. Nguyên nhân hợp lý nhất là gì?",
      "options": [
        "AFU trong mẫu dần mất hoạt tính khi tiếp xúc với tế bào",
        "AFU mất hoạt tính vì không được bổ sung Zn²⁺",
        "AFU tăng do được hoạt hóa bắt buộc bởi ion Zn²⁺",
        "Bạch cầu và tiểu cầu giải phóng AFU khi chậm tách tế bào"
      ],
      "answer": 3,
      "why": "Bạch cầu và tiểu cầu chứa AFU, nên chậm tách tế bào có thể làm hoạt độ đo được tăng giả. AFU không phụ thuộc ion kim loại cho xúc tác."
    },
    {
      "id": "hmq-08-18",
      "chapterIdx": 8,
      "lessonId": "t-ada",
      "difficulty": "easy",
      "q": "ADA xúc tác phản ứng nào trong chuyển hóa purin?",
      "options": [
        "Inosine thành hypoxanthine và ribose-1-phosphat",
        "Hypoxanthine thành acid uric và H₂O₂",
        "Adenosine thành inosine và NH₃",
        "Glucose thành glucose-6-phosphat và ADP"
      ],
      "answer": 2,
      "why": "ADA thực hiện khử amin thủy phân adenosine. Hai phản ứng trên inosine và hypoxanthine thuộc PNP và XOD trong hệ phản ứng ghép."
    },
    {
      "id": "hmq-08-19",
      "chapterIdx": 8,
      "lessonId": "t-ada",
      "difficulty": "medium",
      "q": "Trong phương pháp đo ADA ghép PNP–XOD–POD, enzyme nào tạo H₂O₂ từ quá trình oxy hóa hypoxanthine qua xanthine?",
      "options": [
        "Peroxidase (POD)",
        "Adenosine deaminase (ADA)",
        "Xanthine oxidase (XOD)",
        "Purine nucleoside phosphorylase (PNP)"
      ],
      "answer": 2,
      "why": "XOD oxy hóa hypoxanthine qua xanthine thành acid uric và tạo hai H₂O₂. POD dùng H₂O₂ để tạo quinoneimine."
    },
    {
      "id": "hmq-08-20",
      "chapterIdx": 8,
      "lessonId": "t-ada",
      "difficulty": "medium",
      "q": "Dịch màng phổi là dịch tiết ưu thế lympho với ADA 65 U/L. Nhận định nào phù hợp nhất?",
      "options": [
        "Gợi ý ADA tăng hoàn toàn do bạch cầu đa nhân trong mủ",
        "Gợi ý mạnh lao màng phổi, cần phối hợp các bằng chứng chẩn đoán khác",
        "Loại trừ lao màng phổi vì ADA vượt 40 U/L",
        "Khẳng định lao màng phổi độc lập với tỷ lệ tế bào"
      ],
      "answer": 1,
      "why": "ADA dịch màng phổi trên 40 U/L kèm ưu thế lympho gợi ý mạnh lao, thường liên quan tăng ADA2. Những nguyên nhân khác như u lympho cũng có thể làm ADA tăng."
    },
    {
      "id": "hmq-08-21",
      "chapterIdx": 8,
      "lessonId": "t-ada",
      "difficulty": "medium",
      "q": "Tại sao dùng EHNA có thể hỗ trợ phân biệt ADA trong dịch lao với ADA trong dịch mủ màng phổi?",
      "options": [
        "EHNA hoạt hóa riêng ADA1 ở đại thực bào trong dịch lao",
        "EHNA ức chế chọn lọc ADA2, cho phép đánh giá phần ADA1 còn lại",
        "EHNA thay thế XOD để đo trực tiếp lượng acid uric",
        "EHNA ức chế chọn lọc ADA1, cho phép đánh giá phần ADA2 còn lại"
      ],
      "answer": 3,
      "why": "Trong dịch lao, ADA2 từ monocyte và đại thực bào hoạt hóa thường chiếm ưu thế; dịch mủ có thể giàu ADA1. EHNA ức chế chọn lọc ADA1 nên giúp đánh giá ADA2."
    },
    {
      "id": "hmq-08-22",
      "chapterIdx": 8,
      "lessonId": "t-ada",
      "difficulty": "hard",
      "q": "Khi đo ADA bằng PNP–XOD–POD, kỹ thuật viên bỏ qua bước tiền ủ mẫu với R1 và thêm adenosine ngay. Nếu mẫu giàu hypoxanthine nội sinh, sai số nào dễ xảy ra?",
      "options": [
        "Giảm giả do XOD không thể oxy hóa hypoxanthine nội sinh",
        "Giảm giả do PNP tiêu thụ toàn bộ NH₃ sinh ra",
        "Tăng giả do adenosine trực tiếp hấp thụ mạnh ở 550 nm",
        "Tăng giả do hypoxanthine nội sinh tạo thêm H₂O₂ và màu"
      ],
      "answer": 3,
      "why": "Hypoxanthine nội sinh bị XOD oxy hóa tạo H₂O₂ dù không có phản ứng của ADA. Tiền ủ mẫu với R1 giúp loại các chất trung gian có sẵn trước khi khởi động bằng adenosine."
    },
    {
      "id": "hmq-08-23",
      "chapterIdx": 8,
      "lessonId": "t-che",
      "difficulty": "easy",
      "q": "Cơ chất thường dùng để đo hoạt độ butyrylcholinesterase (BChE) huyết thanh là gì?",
      "options": [
        "Butyrylthiocholin iodid (BTCh)",
        "Acetylthiocholin iodid (ATCh)",
        "Propionylthiocholin iodid (PTCh)",
        "Acetylcholin chlorid (ACh)"
      ],
      "answer": 0,
      "why": "Butyrylthiocholin (BTCh) chọn lọc BChE huyết thanh và tạo thiocholin có nhóm –SH để sinh tín hiệu (phương án còn lại kém chọn lọc hoặc ưu tiên AChE hơn)."
    },
    {
      "id": "hmq-08-24",
      "chapterIdx": 8,
      "lessonId": "t-che",
      "difficulty": "medium",
      "q": "Tín hiệu đo ChE theo phương pháp hexacyanoferrat khác phương pháp Ellman như thế nào?",
      "options": [
        "Hexacyanoferrat tăng A580; Ellman tăng A340",
        "Hexacyanoferrat giảm A405; Ellman tăng A405–412",
        "Hexacyanoferrat giảm A340; Ellman giảm A412",
        "Hexacyanoferrat tăng A405; Ellman giảm A405–412"
      ],
      "answer": 1,
      "why": "Thiocholin khử hexacyanoferrat(III) màu vàng thành hexacyanoferrat(II) gần như không màu. Với DTNB, thiocholin tạo TNB màu vàng làm hấp thụ tăng."
    },
    {
      "id": "hmq-08-25",
      "chapterIdx": 8,
      "lessonId": "t-che",
      "difficulty": "medium",
      "q": "Vì sao hoạt độ BChE huyết thanh có thể giảm sớm hơn albumin khi chức năng tổng hợp của gan suy giảm?",
      "options": [
        "BChE tăng do gan tổng hợp albumin bị giảm",
        "BChE là enzyme rò rỉ từ tế bào gan giống ALT và AST",
        "BChE do gan tổng hợp và có thời gian bán hủy ngắn hơn albumin",
        "BChE do hồng cầu tổng hợp và có thời gian bán hủy dài hơn albumin"
      ],
      "answer": 2,
      "why": "BChE phản ánh khả năng tổng hợp protein của gan với thời gian bán hủy khoảng 10–12 ngày, ngắn hơn albumin khoảng 20 ngày. BChE giảm khi chức năng tổng hợp suy giảm."
    },
    {
      "id": "hmq-08-26",
      "chapterIdx": 8,
      "lessonId": "t-che",
      "difficulty": "medium",
      "q": "Trong xét nghiệm số dibucain, hoạt độ BChE khi không có dibucain là 5.000 U/L và khi có dibucain là 4.000 U/L. Kết quả gợi ý kiểu BChE nào?",
      "options": [
        "Đồng hợp biến thể không điển hình, số dibucain 20%",
        "Đồng hợp bình thường, số dibucain 100%",
        "Đồng hợp bình thường, số dibucain 80%",
        "Dị hợp biến thể, số dibucain 60%"
      ],
      "answer": 0,
      "why": "Số dibucain = (1 − 4.000/5.000) × 100 = 20%. Mức dưới 30% gợi ý đồng hợp biến thể không điển hình, có nguy cơ tác dụng succinylcholin kéo dài."
    },
    {
      "id": "hmq-08-27",
      "chapterIdx": 8,
      "lessonId": "t-che",
      "difficulty": "hard",
      "q": "Mẫu lấy từ ống NaF cho hoạt độ ChE thấp ở người không có biểu hiện ngộ độc. Cần giải thích kết quả này thế nào?",
      "options": [
        "Fluorid có thể ức chế ChE trong mẫu và gây thấp giả",
        "Fluorid hoạt hóa BChE nên mẫu phải có kết quả tăng",
        "Fluorid lấy mất Zn²⁺ bắt buộc cho xúc tác của BChE",
        "Fluorid phá hủy thiocholin do giải phóng ADA1"
      ],
      "answer": 0,
      "why": "Fluorid là chất ức chế cholinesterase, nên mẫu lấy trong ống NaF có thể gây giảm giả và nhầm với ngộ độc. BChE là serine hydrolase."
    },
    {
      "id": "hmq-08-28",
      "chapterIdx": 8,
      "lessonId": "t-ace",
      "difficulty": "easy",
      "q": "ACE chuyển angiotensin I thành sản phẩm nào?",
      "options": [
        "Angiotensin II và dipeptid His-Leu",
        "Angiotensin II và dipeptid Gly-Gly",
        "FAP và dipeptid Gly-Gly",
        "Bradykinin và dipeptid His-Leu"
      ],
      "answer": 0,
      "why": "ACE cắt dipeptid His-Leu ở đầu C của angiotensin I để tạo angiotensin II. Gly-Gly được giải phóng khi ACE thủy phân cơ chất tổng hợp FAPGG."
    },
    {
      "id": "hmq-08-29",
      "chapterIdx": 8,
      "lessonId": "t-ace",
      "difficulty": "easy",
      "q": "Khi dùng FAPGG để đo ACE, tín hiệu quang đặc trưng là gì?",
      "options": [
        "Tăng hấp thụ ở 405 nm",
        "Giảm hấp thụ ở 340 nm",
        "Tăng hấp thụ ở 340 nm",
        "Giảm hấp thụ ở 580 nm"
      ],
      "answer": 1,
      "why": "Thủy phân FAPGG thành FAP và Gly-Gly gây dịch chuyển phổ của nhóm furylacryloyl. Vì vậy hấp thụ ở 340 nm giảm trong quá trình phản ứng."
    },
    {
      "id": "hmq-08-30",
      "chapterIdx": 8,
      "lessonId": "t-ace",
      "difficulty": "medium",
      "q": "Vì sao thuốc thử ACE dùng NaCl khoảng 300 mmol/L?",
      "options": [
        "Ức chế chọn lọc miền C phụ thuộc Cl⁻ của ACE",
        "Bão hòa vị trí hoạt hóa dị lập thể của Cl⁻ trên ACE",
        "Tạo phức loại Zn²⁺ khỏi motif HEXXH",
        "Thay thế Zn²⁺ tại trung tâm xúc tác của ACE"
      ],
      "answer": 1,
      "why": "Cl⁻ gắn vị trí riêng và tăng ái lực với cơ chất, đặc biệt ở miền C của ACE. Nồng độ NaCl cao giúp giảm sự phụ thuộc của phép đo vào Cl⁻ giữa các mẫu."
    },
    {
      "id": "hmq-08-31",
      "chapterIdx": 8,
      "lessonId": "t-ace",
      "difficulty": "medium",
      "q": "Ở bệnh nhân sarcoidosis được theo dõi bằng cùng phương pháp đo, ACE giảm sau điều trị corticoid có ý nghĩa gì?",
      "options": [
        "Có thể phản ánh giảm hoạt động bệnh và khối lượng u hạt",
        "Chứng tỏ u hạt đang tăng tổng hợp ACE",
        "Khẳng định bệnh đã khỏi hoàn toàn chỉ dựa trên ACE",
        "Cho thấy đa hình gen ACE đã thay đổi sau điều trị"
      ],
      "answer": 0,
      "why": "Đại thực bào và tế bào dạng biểu mô trong u hạt sản xuất ACE. Xu hướng ACE giảm có thể phản ánh đáp ứng điều trị, nhưng xét nghiệm đơn độc không đủ xác định tình trạng bệnh."
    },
    {
      "id": "hmq-08-32",
      "chapterIdx": 8,
      "lessonId": "t-ace",
      "difficulty": "hard",
      "q": "Một mẫu huyết tương EDTA cho hoạt độ ACE gần bằng 0 với FAPGG. Giải thích tiền phân tích nào phù hợp nhất?",
      "options": [
        "EDTA làm giải phóng ACE từ hồng cầu, gây cạn FAPGG",
        "EDTA giữ Zn²⁺ tại trung tâm xúc tác và làm cạn cơ chất",
        "EDTA lấy Ca²⁺ thay vì Zn²⁺ khỏi trung tâm xúc tác ACE",
        "EDTA tạo phức với Zn²⁺ tại trung tâm xúc tác, làm ACE mất hoạt tính"
      ],
      "answer": 3,
      "why": "ACE là metalloprotease có Zn²⁺ tại trung tâm xúc tác. EDTA tạo phức Zn²⁺ làm giảm giả hoạt độ rất mạnh, trong khi heparin không tạo phức kim loại."
    },
    {
      "id": "hmq-09-01",
      "chapterIdx": 9,
      "lessonId": "t-malt-aamy",
      "difficulty": "easy",
      "q": "Cơ chất xác định trong phương pháp Ceralpha đo α-amylase malt là gì?",
      "options": [
        "Red-pullulan mang chất màu",
        "BPNPG7 có đầu không khử bị chặn",
        "PNP-β-G3 có đầu không khử tự do",
        "Azo-barley glucan mang chất màu"
      ],
      "answer": 1,
      "why": "Ceralpha sử dụng BPNPG7 có nhóm 4,6-O-benzyliden chặn đầu không khử. Các cơ chất còn lại được dùng cho β-amylase, limit dextrinase và β-glucanase."
    },
    {
      "id": "hmq-09-02",
      "chapterIdx": 9,
      "lessonId": "t-malt-aamy",
      "difficulty": "easy",
      "q": "Sau khi ngưng phản ứng Ceralpha bằng Tris base 1%, chất nào được đo ở khoảng 400 nm?",
      "options": [
        "p-Nitrophenolat màu vàng",
        "Remazol Brilliant Blue màu xanh",
        "Methylresorufin màu đỏ tía",
        "Indophenol màu xanh"
      ],
      "answer": 0,
      "why": "Tris base làm p-nitrophenol chuyển sang dạng phenolat màu vàng, hấp thụ mạnh ở 400–405 nm. Dung dịch kiềm cũng giúp ngưng phản ứng enzyme."
    },
    {
      "id": "hmq-09-03",
      "chapterIdx": 9,
      "lessonId": "t-malt-aamy",
      "difficulty": "medium",
      "q": "Trong Ceralpha, điều kiện nào giúp tốc độ giải phóng p-nitrophenol phản ánh hoạt độ α-amylase?",
      "options": [
        "β-Glucosidase được bổ sung thay thế hoàn toàn α-glucosidase",
        "BPNPG7 khóa đầu không khử và α-glucosidase được bổ sung dư",
        "α-Glucosidase được bổ sung vừa đủ để thành bước giới hạn",
        "BPNPG7 mở đầu không khử và β-amylase được bổ sung dư"
      ],
      "answer": 1,
      "why": "Nhóm benzyliden ngăn β-amylase và α-glucosidase tấn công cơ chất nguyên vẹn. α-Glucosidase dư đảm bảo phản ứng thủy phân thứ cấp không giới hạn tốc độ."
    },
    {
      "id": "hmq-09-04",
      "chapterIdx": 9,
      "lessonId": "t-malt-aamy",
      "difficulty": "medium",
      "q": "Vai trò của CaCl₂ và NaCl trong đệm chiết malt để đo α-amylase được mô tả đúng như thế nào?",
      "options": [
        "CaCl₂ tạo màu vàng, NaCl phản ứng với nhóm benzyliden",
        "CaCl₂ bất hoạt enzyme, NaCl chặn liên kết α-1,6",
        "CaCl₂ khử cầu disulfide, NaCl trực tiếp tạo p-nitrophenol",
        "CaCl₂ làm bền cấu trúc enzyme, NaCl hỗ trợ hòa tan protein"
      ],
      "answer": 3,
      "why": "Ca²⁺ giúp ổn định α-amylase, nhất là chống biến tính nhiệt. NaCl tăng lực ion, hỗ trợ hòa tan protein trong quá trình chiết."
    },
    {
      "id": "hmq-09-05",
      "chapterIdx": 9,
      "lessonId": "t-malt-aamy",
      "difficulty": "hard",
      "q": "Một phòng thí nghiệm tăng nhiệt độ ủ phản ứng Ceralpha từ 40 °C lên 65 °C nhưng vẫn giữ thời gian ủ 20 phút và công thức tính chuẩn. Nguy cơ chính là gì?",
      "options": [
        "Enzyme mất hoạt tính dần, cơ chất kém bền và kết quả không còn tương ứng đơn vị CU chuẩn",
        "p-Nitrophenolat chuyển sang hấp thụ ở 590 nm sau thêm Tris",
        "α-Amylase chuyển sang cơ chế cắt exo và tạo β-maltose",
        "Hoạt độ nhất thiết tăng theo tỷ lệ cố định với nhiệt độ và vẫn đúng đơn vị CU"
      ],
      "answer": 0,
      "why": "Nhiệt cao có thể làm α-amylase và α-glucosidase mất hoạt tính trong thời gian ủ, đồng thời làm tăng tự thủy phân cơ chất. Đơn vị CU được định nghĩa tại 40 °C, pH 5,4."
    },
    {
      "id": "hmq-09-06",
      "chapterIdx": 9,
      "lessonId": "t-malt-aamy",
      "difficulty": "hard",
      "q": "Trong phép Ceralpha, mẫu có A400 = 0,80, blank = 0,10. Dịch chiết đã pha loãng 5 lần; nếu hệ số quy đổi áp dụng cho ΔA của dịch đo trước hiệu chỉnh pha loãng là 20 CU/g trên mỗi đơn vị hấp thụ, hoạt độ của malt là bao nhiêu?",
      "options": [
        "80 CU/g",
        "14 CU/g",
        "70 CU/g",
        "90 CU/g"
      ],
      "answer": 2,
      "why": "Cần trừ blank để lấy ΔA = 0,70, sau đó nhân hệ số quy đổi và hệ số pha loãng: 0,70 × 20 × 5 = 70 CU/g. Bỏ trừ blank hoặc quên hệ số pha loãng sẽ làm sai kết quả."
    },
    {
      "id": "hmq-09-07",
      "chapterIdx": 9,
      "lessonId": "t-malt-bamy",
      "difficulty": "easy",
      "q": "β-Amylase giải phóng sản phẩm chính nào khi thủy phân α-1,4-glucan?",
      "options": [
        "α-Maltose từ đầu khử",
        "Gly-Gly từ đầu C",
        "β-Maltose từ đầu không khử",
        "L-Fucose từ đầu không khử"
      ],
      "answer": 2,
      "why": "β-Amylase cắt liên tiếp từng đơn vị maltose từ đầu không khử bằng cơ chế đảo cấu hình. Liên kết bị thủy phân vẫn là α-1,4."
    },
    {
      "id": "hmq-09-08",
      "chapterIdx": 9,
      "lessonId": "t-malt-bamy",
      "difficulty": "easy",
      "q": "Trong phương pháp Betamyl-3, enzyme phụ trợ trực tiếp giải phóng p-nitrophenol từ PNP-β-glucosid là gì?",
      "options": [
        "β-Glucanase",
        "Limit dextrinase",
        "α-Glucosidase",
        "β-Glucosidase"
      ],
      "answer": 3,
      "why": "β-Amylase cắt PNP-β-G3 thành β-maltose và PNP-β-glucosid. β-Glucosidase thủy phân tiếp PNP-β-glucosid thành glucose và p-nitrophenol."
    },
    {
      "id": "hmq-09-09",
      "chapterIdx": 9,
      "lessonId": "t-malt-bamy",
      "difficulty": "medium",
      "q": "Vì sao đệm chiết β-amylase malt chứa cystein-HCl mới pha?",
      "options": [
        "Giữ nguyên cầu disulfide để chỉ chiết phần enzyme tự do",
        "Tạo thêm PNP-β-G3 bằng phản ứng với protein dự trữ",
        "Giải phóng β-amylase liên kết bằng cách khử cầu disulfide",
        "Lấy Ca²⁺ khỏi β-amylase bằng cách tạo phức kim loại"
      ],
      "answer": 2,
      "why": "Một phần đáng kể β-amylase liên kết với protein qua cầu disulfide. Cystein khử cầu này để đo hoạt độ tổng thay vì chỉ phần enzyme tự do. Cystein để lâu có thể bị oxy hóa, mất khả năng khử và làm hoạt độ tổng thấp giả."
    },
    {
      "id": "hmq-09-10",
      "chapterIdx": 9,
      "lessonId": "t-malt-bamy",
      "difficulty": "medium",
      "q": "Vì sao quy trình Betamyl-3 chiết ở pH 8,0 rồi pha loãng để đo ở pH 6,2?",
      "options": [
        "pH 8 tạo màu pNP ngay khi chiết; pH 6,2 giữ pNP có màu cực đại",
        "pH 8 hỗ trợ hòa tan và khử cầu S–S; pH 6,2 phù hợp xúc tác",
        "pH 8 phù hợp thủy phân PNP-β-G3; pH 6,2 dùng để ngưng phản ứng",
        "pH 8 bất hoạt cystein; pH 6,2 kết tủa protein dự trữ"
      ],
      "answer": 1,
      "why": "Môi trường kiềm nhẹ giúp hòa tan protein và tăng tỷ lệ thiolat của cystein, thuận lợi cho chiết. Ở pH 6,2, cặp Glu xúc tác và β-glucosidase phụ trợ hoạt động phù hợp."
    },
    {
      "id": "hmq-09-11",
      "chapterIdx": 9,
      "lessonId": "t-malt-bamy",
      "difficulty": "medium",
      "q": "Vì sao malt có hoạt độ β-amylase cao có thể tạo dịch đường dễ lên men hơn?",
      "options": [
        "β-Amylase tạo maltose từ các đầu không khử do α-amylase làm tăng số lượng",
        "β-Amylase thủy phân β-glucan làm thành tế bào chứa nhiều maltose hơn",
        "β-Amylase trực tiếp cắt các điểm nhánh α-1,6 thành glucose",
        "β-Amylase tổng hợp dextrin giới hạn để nấm men sử dụng trực tiếp"
      ],
      "answer": 0,
      "why": "α-Amylase cắt endo tạo thêm đầu không khử cho β-amylase giải phóng maltose, một đường lên men được. β-Amylase dừng trước điểm nhánh và không trực tiếp thủy phân β-glucan."
    },
    {
      "id": "hmq-09-12",
      "chapterIdx": 9,
      "lessonId": "t-malt-bamy",
      "difficulty": "hard",
      "q": "Một kỹ thuật viên dùng chung đệm chiết Tris-HCl pH 8 có EDTA và cystein cho cả β-amylase lẫn α-amylase malt. Sai số nào có cơ sở nhất?",
      "options": [
        "β-Amylase được bảo vệ khỏi kim loại nặng, còn α-amylase có thể giảm do mất Ca²⁺",
        "α-Amylase được hoạt hóa nhờ EDTA, còn β-amylase giảm do mất Ca²⁺",
        "Cả hai enzyme đều được định lượng chính xác vì EDTA không tạo phức với Ca²⁺",
        "Cả hai enzyme đều cần EDTA để giữ Ca²⁺ trong trung tâm hoạt động"
      ],
      "answer": 0,
      "why": "EDTA bảo vệ nhóm –SH của β-amylase bằng cách tạo phức kim loại nặng, trong khi β-amylase không cần Ca²⁺. α-Amylase phụ thuộc Ca²⁺ cấu trúc nên đệm có EDTA có thể làm hoạt độ thấp giả."
    },
    {
      "id": "hmq-09-13",
      "chapterIdx": 9,
      "lessonId": "t-malt-dextrinase",
      "difficulty": "easy",
      "q": "Limit dextrinase malt thủy phân đặc hiệu loại liên kết nào trong dextrin giới hạn?",
      "options": [
        "Liên kết β-(1→4) giữa các gốc glucose",
        "Liên kết α-(1→6) tại điểm nhánh",
        "Liên kết β-(1→3) giữa các oligosaccharid",
        "Liên kết α-(1→4) bên trong mạch"
      ],
      "answer": 1,
      "why": "Limit dextrinase là enzyme cắt nhánh α-(1→6). α-Amylase và β-amylase cắt liên kết α-(1→4) nhưng không loại được điểm nhánh."
    },
    {
      "id": "hmq-09-14",
      "chapterIdx": 9,
      "lessonId": "t-malt-dextrinase",
      "difficulty": "medium",
      "q": "Tại sao pullulan là cơ chất thích hợp để đo riêng limit dextrinase trong dịch chiết malt?",
      "options": [
        "Các đơn vị maltotriose nối α-(1→6) giúp chọn lọc enzyme cắt nhánh",
        "Mạch dài amylose nối α-(1→4) giúp chọn lọc enzyme cắt nhánh",
        "Mạch β-(1→4) thuần giúp α-amylase giải phóng chất màu",
        "Các đơn vị glucose nối β-(1→3) giúp β-amylase thủy phân pullulan"
      ],
      "answer": 0,
      "why": "Pullulan gồm maltotriose nối đều đặn bằng liên kết α-(1→6). Các đoạn α-(1→4) ngắn và bị ngắt bởi liên kết α-(1→6), hạn chế tác dụng của α- và β-amylase."
    },
    {
      "id": "hmq-09-15",
      "chapterIdx": 9,
      "lessonId": "t-malt-dextrinase",
      "difficulty": "medium",
      "q": "Trong phương pháp red-pullulan, mục đích của thêm ethanol sau thời gian ủ là gì?",
      "options": [
        "Dừng phản ứng và kết tủa polymer chưa bị cắt, để mảnh mang màu nhỏ trong dịch nổi",
        "Hoạt hóa LDI và đo trực tiếp mẫu chưa qua ly tâm",
        "Tiếp tục phản ứng và kết tủa mảnh màu nhỏ, để polymer chưa bị cắt trong dịch nổi",
        "Dừng phản ứng và chuyển p-nitrophenol sang dạng phenolat vàng"
      ],
      "answer": 0,
      "why": "Ethanol làm biến tính enzyme và giảm độ tan của polymer lớn chưa thủy phân. Mảnh màu nhỏ vẫn tan, cho phép đo dịch nổi sau ly tâm ở khoảng 510 nm."
    },
    {
      "id": "hmq-09-16",
      "chapterIdx": 9,
      "lessonId": "t-malt-dextrinase",
      "difficulty": "medium",
      "q": "Limit dextrinase làm tăng độ lên men của dịch đường malt chủ yếu bằng cơ chế nào?",
      "options": [
        "Cắt điểm nhánh để tạo thêm dextrin giới hạn không lên men được",
        "Thủy phân β-glucan để trực tiếp tạo glycerol cho nấm men",
        "Ức chế β-amylase để giữ maltose trong dịch đường",
        "Cắt điểm nhánh để α-amylase và β-amylase tiếp tục phân giải dextrin"
      ],
      "answer": 3,
      "why": "Limit dextrinase loại bỏ liên kết α-(1→6) tạo mạch thẳng cho α- và β-amylase tiếp tục thủy phân. Nhờ vậy tăng lượng đường lên men được và giảm dextrin còn lại."
    },
    {
      "id": "hmq-09-17",
      "chapterIdx": 9,
      "lessonId": "t-malt-dextrinase",
      "difficulty": "hard",
      "q": "Phòng thí nghiệm chiết limit dextrinase trong 15 phút ở nhiệt độ phòng bằng đệm không có DTT hoặc cystein rồi báo cáo hoạt độ tổng. Vì sao kết quả có thể thấp giả mạnh?",
      "options": [
        "Enzyme α-amylase cắt α-1,6 thay cho limit dextrinase",
        "LDI còn hoạt động và phần enzyme liên kết chưa được giải phóng",
        "Ethanol bị thiếu ngay trong đệm chiết nên LDI bị phân hủy",
        "DTT không có mặt làm red-pullulan tự thủy phân nhanh hơn"
      ],
      "answer": 1,
      "why": "Đo hoạt độ tổng cần chiết lâu với chất khử để phá cầu disulfide của LDI và giải phóng enzyme liên kết. Chiết ngắn thiếu chất khử chủ yếu thu phần hoạt độ tự do."
    },
    {
      "id": "hmq-09-18",
      "chapterIdx": 9,
      "lessonId": "t-malt-bglucanase",
      "difficulty": "easy",
      "q": "Cơ chất tự nhiên của β-glucanase malt có cấu trúc đặc trưng nào?",
      "options": [
        "Polymer glucose chỉ có liên kết α-(1→4)",
        "Polymer glucose chỉ có liên kết α-(1→6)",
        "Polymer glucose có liên kết β-(1→3) xen β-(1→4)",
        "Polymer maltotriose nối bằng α-(1→6)"
      ],
      "answer": 2,
      "why": "β-Glucan đại mạch chứa khoảng 70% liên kết β-(1→4) và 30% β-(1→3). Enzyme lichenase tác động lên cấu trúc liên kết hỗn hợp này."
    },
    {
      "id": "hmq-09-19",
      "chapterIdx": 9,
      "lessonId": "t-malt-bglucanase",
      "difficulty": "easy",
      "q": "Trong phương pháp azo-barley glucan, màu của dịch nổi được đo ở bước sóng nào?",
      "options": [
        "340 nm",
        "400 nm",
        "510 nm",
        "590 nm"
      ],
      "answer": 3,
      "why": "Azo-barley glucan mang Remazol Brilliant Blue, tạo mảnh màu tan sau thủy phân. Sau kết tủa polymer chưa cắt và ly tâm, đo dịch nổi ở 590 nm."
    },
    {
      "id": "hmq-09-20",
      "chapterIdx": 9,
      "lessonId": "t-malt-bglucanase",
      "difficulty": "medium",
      "q": "Vì sao β-glucanase có ý nghĩa đối với tốc độ lọc dịch đường trong sản xuất bia?",
      "options": [
        "Tổng hợp β-glucan làm bền thành tế bào nội nhũ",
        "Phân giải β-glucan làm tăng tạo gel trong dịch đường",
        "Tạo dextrin giới hạn làm tăng độ nhớt dịch đường",
        "Phân giải β-glucan giúp giảm độ nhớt của dịch đường"
      ],
      "answer": 3,
      "why": "β-Glucan chưa phân giải làm dịch đường nhớt, gây lọc chậm và giảm hiệu suất. β-Glucanase phân giải thành tế bào giàu β-glucan và giảm hiện tượng này."
    },
    {
      "id": "hmq-09-21",
      "chapterIdx": 9,
      "lessonId": "t-malt-bglucanase",
      "difficulty": "medium",
      "q": "Trong phép đo azo-barley glucan, Zn²⁺ và dung môi hữu cơ trong dung dịch kết tủa có tác dụng gì?",
      "options": [
        "Tạo phenolat vàng và tăng tốc thủy phân β-glucan",
        "Hoạt hóa β-glucanase và giữ toàn bộ polymer trong dung dịch",
        "Hỗ trợ kết tủa polymer chưa cắt và ngừng phản ứng",
        "Khử cầu disulfide để giải phóng β-amylase"
      ],
      "answer": 2,
      "why": "Zn²⁺ hỗ trợ keo tụ và ức chế enzyme, còn dung môi làm polymer lớn kết tủa và enzyme biến tính. Mảnh nhỏ mang màu vẫn tan để đo trong dịch nổi."
    },
    {
      "id": "hmq-09-22",
      "chapterIdx": 9,
      "lessonId": "t-malt-bglucanase",
      "difficulty": "hard",
      "q": "Một kỹ thuật viên chiết β-glucanase ở 55 °C trong 60 phút để tăng hiệu suất chiết, rồi tiếp tục đo ở điều kiện chuẩn. Mẫu chuẩn chiết theo quy trình cũng được đo cùng lượt và đạt yêu cầu. Nguyên nhân nào có khả năng làm mẫu thử thấp giả?",
      "options": [
        "Chiết ở 55 °C làm giảm độ ổn định pH 4,6 của đệm acetat khi pha loãng",
        "β-Glucanase nhạy nhiệt đã mất hoạt tính ngay trong giai đoạn chiết",
        "Thời gian chiết 60 phút khiến enzyme kết tủa hoàn toàn khi đưa về 30–40 °C",
        "Dung dịch chiết quá nóng làm cơ chất xanh hòa tan sớm trước khi ủ đo"
      ],
      "answer": 1,
      "why": "β-Glucanase malt nhanh mất hoạt tính ở nhiệt độ khoảng 50–55 °C trở lên. Quy trình chiết ngắn ở nhiệt độ phòng với đệm acetat pH khoảng 4,6 giúp giữ hoạt tính trước phép đo."
    },
    {
      "id": "hmq-10-01",
      "chapterIdx": 10,
      "lessonId": "t-lipase-prep",
      "difficulty": "easy",
      "q": "Trong phép đo hoạt độ lipase chế phẩm bằng cơ chất p-NPP, sản phẩm nào tạo tín hiệu ở 405–410 nm?",
      "options": [
        "Acid palmitic ở dạng carboxylat",
        "p-Nitrophenol ở dạng phenolat",
        "Glycerol ở dạng hòa tan",
        "Methylresorufin ở dạng ion hóa"
      ],
      "answer": 1,
      "why": "Lipase thủy phân p-nitrophenyl palmitat thành acid palmitic và p-nitrophenol. Dạng p-nitrophenolat màu vàng hấp thụ ở khoảng 405–410 nm."
    },
    {
      "id": "hmq-10-02",
      "chapterIdx": 10,
      "lessonId": "t-lipase-prep",
      "difficulty": "easy",
      "q": "Phương pháp pH-stat xác định hoạt độ lipase chế phẩm dựa vào đại lượng nào?",
      "options": [
        "Tốc độ tạo indophenol từ amoniac",
        "Tốc độ giảm màu của iod–amylose",
        "Tốc độ tiêu thụ NaOH để trung hòa acid béo",
        "Tốc độ tiêu thụ NADPH khi oxy hóa glucose"
      ],
      "answer": 2,
      "why": "Mỗi liên kết ester bị thủy phân giải phóng một acid béo. Tốc độ thêm NaOH để duy trì pH không đổi phản ánh tốc độ tạo acid béo."
    },
    {
      "id": "hmq-10-03",
      "chapterIdx": 10,
      "lessonId": "t-lipase-prep",
      "difficulty": "medium",
      "q": "Khi định lượng lipase trong chế phẩm thô có lẫn esterase, vì sao ưu tiên p-NPP hơn p-NPB?",
      "options": [
        "p-NPP là ester mạch ngắn, chỉ bị esterase trong chế phẩm thủy phân",
        "p-NPB là ester không mang nhóm p-nitrophenyl nên không tạo màu",
        "p-NPP là ester mạch dài, thuận lợi hơn để khảo sát lipase hoạt động trên bề mặt",
        "p-NPB là ester mạch dài, bắt buộc phải có nhũ tương dầu ổn định"
      ],
      "answer": 2,
      "why": "p-NPP là ester mạch dài thích hợp với lipase có hoạt hóa bề mặt. p-NPB mạch ngắn dễ bị esterase thủy phân nên kém chọn lọc hơn."
    },
    {
      "id": "hmq-10-04",
      "chapterIdx": 10,
      "lessonId": "t-lipase-prep",
      "difficulty": "medium",
      "q": "Trong phương pháp đo p-NPP, Triton X-100 hoặc gum arabic được bổ sung với mục đích nào?",
      "options": [
        "Tạo cầu disulfide để lipase chuyển sang dạng liên kết",
        "Giữ p-NPP ở dạng giọt dầu lớn và tránh phân tán trong nước",
        "Tạo và ổn định bề mặt nhũ tương để phản ứng có độ lặp lại",
        "Thủy phân p-NPP thành p-nitrophenol trước khi thêm lipase"
      ],
      "answer": 2,
      "why": "p-NPP kém tan trong nước; chất nhũ hóa giúp tạo hệ phân pha đồng nhất, ổn định diện tích bề mặt cho lipase hoạt động. Nhũ tương tách lớp sẽ làm kết quả khó lặp lại."
    },
    {
      "id": "hmq-10-05",
      "chapterIdx": 10,
      "lessonId": "t-lipase-prep",
      "difficulty": "medium",
      "q": "Vì sao lipase đặc hiệu sn-1,3 trong chế phẩm thực phẩm không phù hợp để thay thế enzyme thủy phân triglycerid của kit định lượng triglycerid máu dùng chuỗi GK–GPO–POD?",
      "options": [
        "Sản phẩm chủ yếu là acid béo có thể thay hoàn toàn glycerol trong chuỗi GK–GPO–POD",
        "Sản phẩm chủ yếu là 2-monoacylglycerol nên không giải phóng đủ glycerol tự do",
        "Sản phẩm chủ yếu là glycerol tự do nên làm cạn toàn bộ NADPH",
        "Sản phẩm chủ yếu là glucose nên gây phản ứng chéo với G6PDH"
      ],
      "answer": 1,
      "why": "Kit triglycerid cần giải phóng toàn bộ glycerol để định lượng qua GK–GPO–POD. Lipase đặc hiệu sn-1,3 để lại 2-monoacylglycerol nên có thể gây kết quả thấp giả."
    },
    {
      "id": "hmq-10-06",
      "chapterIdx": 10,
      "lessonId": "t-lipase-prep",
      "difficulty": "hard",
      "q": "Phản ứng p-NPP được đo tại pH 8,0, có ΔA410/phút của mẫu là 0,30 và của blank cơ chất là 0,06. Để tính đúng hoạt độ, cần dùng tốc độ hấp thụ và hệ số ε nào?",
      "options": [
        "0,30/phút và ε của p-nitrophenol xác định ở pH 8,0",
        "0,36/phút và ε của p-nitrophenol xác định ở pH 8,0",
        "0,24/phút và ε của p-nitrophenol xác định ở pH 10,0",
        "0,24/phút và ε của p-nitrophenol xác định ở pH 8,0"
      ],
      "answer": 3,
      "why": "Tốc độ đã hiệu chỉnh là 0,30 − 0,06 = 0,24/phút vì p-NPP tự thủy phân trong môi trường kiềm. ε biểu kiến phụ thuộc pH, dùng ε ở pH 10 cho phản ứng pH 8 sẽ làm hoạt độ thấp giả."
    },
    {
      "id": "hmq-10-07",
      "chapterIdx": 10,
      "lessonId": "t-glucose-pictus",
      "difficulty": "easy",
      "q": "Trong phương pháp HK/G6PDH trên Pictus 500, tín hiệu định lượng glucose là gì?",
      "options": [
        "Tăng hấp thụ của quinoneimine ở 505 nm",
        "Giảm hấp thụ của NADPH ở 340 nm",
        "Giảm hấp thụ của FAPGG ở 340 nm",
        "Tăng hấp thụ của NADPH ở 340 nm"
      ],
      "answer": 3,
      "why": "G6PDH oxy hóa G6P và khử NADP⁺ thành NADPH. Lượng NADPH tạo thành tương đương mol với glucose và được đo tại 340 nm."
    },
    {
      "id": "hmq-10-08",
      "chapterIdx": 10,
      "lessonId": "t-glucose-pictus",
      "difficulty": "easy",
      "q": "Cơ chất thực cung cấp nhóm phosphoryl cho phản ứng hexokinase là gì?",
      "options": [
        "Phức Mg²⁺–ADP",
        "Phức Ca²⁺–NADPH",
        "Phức Mg²⁺–ATP",
        "Phức Zn²⁺–NADP⁺"
      ],
      "answer": 2,
      "why": "Hexokinase cần Mg²⁺–ATP để chuyển nhóm phosphoryl cho glucose. NADP⁺ là chất nhận điện tử ở bước G6PDH kế tiếp."
    },
    {
      "id": "hmq-10-09",
      "chapterIdx": 10,
      "lessonId": "t-glucose-pictus",
      "difficulty": "medium",
      "q": "Trong phương pháp HK/G6PDH định lượng glucose tự do, tại sao fructose không làm tăng tín hiệu NADPH trong điều kiện chuẩn?",
      "options": [
        "HK tạo G6P từ fructose nhưng G6PDH chỉ nhận F6P",
        "HK tạo F6P từ fructose nhưng G6PDH chỉ nhận G6P",
        "G6PDH oxy hóa fructose nhưng không tạo NADPH",
        "HK chỉ nhận glucose, không phosphoryl hóa fructose"
      ],
      "answer": 1,
      "why": "HK có thể phosphoryl hóa fructose thành fructose-6-phosphat. G6PDH đặc hiệu đối với glucose-6-phosphat, nên F6P chưa tạo NADPH nếu không có PGI."
    },
    {
      "id": "hmq-10-10",
      "chapterIdx": 10,
      "lessonId": "t-glucose-pictus",
      "difficulty": "medium",
      "q": "Khi định lượng glucose trong mẫu sữa có protein và chất béo, phương pháp xử lý nào thích hợp để làm trong mẫu theo quy trình?",
      "options": [
        "Dùng đệm malat, CaCl₂ và BSA, sau đó lọc",
        "Dùng Tris base 1% để ngưng enzyme, sau đó lọc",
        "Dùng Carrez I, Carrez II và NaOH, sau đó lọc",
        "Dùng Tris-HCl, cystein và EDTA, sau đó lọc"
      ],
      "answer": 2,
      "why": "Carrez I chứa K₄[Fe(CN)₆] và Carrez II chứa ZnSO₄ tạo kết tủa kẽm ferrocyanid kéo theo protein, chất béo và keo. NaOH hỗ trợ trung hòa và xử lý Zn dư."
    },
    {
      "id": "hmq-10-11",
      "chapterIdx": 10,
      "lessonId": "t-glucose-pictus",
      "difficulty": "medium",
      "q": "Cách bố trí thuốc thử nào đúng với phép đo glucose điểm cuối trên Pictus 500?",
      "options": [
        "R1 chứa HK/G6PDH, ATP, Mg²⁺ để đọc A1; thêm R2 chứa đệm và NADP⁺ rồi đọc A2",
        "R1 chứa đệm, NADP⁺, Mg²⁺ để đọc A1; thêm R2 chứa HK/G6PDH để đọc A2 trước khi thêm ATP",
        "R1 chứa đệm, ATP, Mg²⁺ để đọc A1; thêm R2 chứa HK/G6PDH rồi đọc A2 không cần NADP⁺",
        "R1 chứa đệm, NADP⁺, ATP, Mg²⁺ để đọc A1; thêm R2 chứa HK/G6PDH rồi đọc A2 khi phản ứng hoàn tất"
      ],
      "answer": 3,
      "why": "R1 cung cấp đệm và các chất cần thiết, đồng thời cho phép đo hấp thụ nền mẫu ở A1. R2 khởi động phản ứng với HK/G6PDH và A2 được đọc khi phản ứng hoàn toàn."
    },
    {
      "id": "hmq-10-12",
      "chapterIdx": 10,
      "lessonId": "t-glucose-pictus",
      "difficulty": "hard",
      "q": "Mẫu vang đỏ đo glucose có A1 vượt vùng tuyến tính của quang kế. Máy vẫn cho giá trị ΔA sau khi trừ A1. Xử lý nào phù hợp nhất?",
      "options": [
        "Xử lý PVPP hoặc pha loãng thích hợp, đo lại và hiệu chỉnh hệ số pha loãng",
        "Tăng nồng độ mẫu trong cuvette để ΔA lớn hơn nền màu",
        "Bổ sung GOD–POD để chuyển toàn bộ phép đo sang vùng UV 340 nm",
        "Giữ kết quả vì phép trừ A1 luôn loại được sai số ngoài vùng tuyến tính"
      ],
      "answer": 0,
      "why": "Trừ A1 có thể hiệu chỉnh nền màu trong dải tuyến tính nhưng không khắc phục được tín hiệu đã vượt dải quang kế. PVPP giảm polyphenol và anthocyanin, còn pha loãng giúp đưa hấp thụ về vùng đo thích hợp."
    },
    {
      "id": "hmq-10-13",
      "chapterIdx": 10,
      "lessonId": "t-glucose-pictus",
      "difficulty": "hard",
      "q": "Một mẫu nước ép cho glucose 1,8 g/L sau pha loãng 10 lần, nhưng cho 1,2 g/L sau pha loãng 20 lần. Hai kết quả đều chưa nhân hệ số pha loãng. Nếu lần pha loãng 10 lần bị giới hạn bởi ATP/NADP⁺, lần pha loãng 20 lần phản ứng hoàn toàn, nồng độ glucose ban đầu nên báo cáo là bao nhiêu?",
      "options": [
        "1,2 g/L",
        "12 g/L",
        "18 g/L",
        "24 g/L"
      ],
      "answer": 3,
      "why": "Lần pha loãng 10 lần có thể bị thấp giả vì phản ứng chưa hoàn toàn. Lần pha loãng 20 lần đã đủ thuốc thử nên quy đổi về mẫu ban đầu bằng 1,2 × 20 = 24 g/L."
    },
    {
      "id": "hmq-10-14",
      "chapterIdx": 10,
      "lessonId": "t-glufru-pictus",
      "difficulty": "easy",
      "q": "Enzyme nào chuyển fructose-6-phosphat thành glucose-6-phosphat trong phép đo glucose và fructose?",
      "options": [
        "Phosphoglucose isomerase (PGI)",
        "Glucose-6-phosphat dehydrogenase (G6PDH)",
        "Hexokinase (HK)",
        "β-Fructosidase"
      ],
      "answer": 0,
      "why": "PGI xúc tác chuyển đổi thuận nghịch F6P và G6P, cho phép G6PDH tạo NADPH từ fructose sau phản ứng của HK."
    },
    {
      "id": "hmq-10-15",
      "chapterIdx": 10,
      "lessonId": "t-glufru-pictus",
      "difficulty": "easy",
      "q": "Trong phép đo tuần tự glucose và fructose trên cùng cuvette, sau khi hiệu chỉnh thể tích, độ tăng hấp thụ nào tương ứng với fructose?",
      "options": [
        "A3 − A2",
        "A3 − A1",
        "A1 − A3",
        "A2 − A1"
      ],
      "answer": 0,
      "why": "A2 được đọc sau khi glucose phản ứng hết với HK/G6PDH. Sau khi bổ sung PGI, độ tăng hấp thụ tiếp theo từ A2 đến A3 phản ánh fructose."
    },
    {
      "id": "hmq-10-16",
      "chapterIdx": 10,
      "lessonId": "t-glufru-pictus",
      "difficulty": "medium",
      "q": "Nếu chỉ cần định lượng tổng glucose và fructose trong vang bằng một kênh Pictus 500, thuốc thử nên chứa tổ hợp enzyme nào?",
      "options": [
        "HK, PGI và G6PDH",
        "HK, PGI và LDH",
        "HK, G6PDH và MDH",
        "PGI, G6PDH và LDH"
      ],
      "answer": 0,
      "why": "HK phosphoryl hóa cả glucose và fructose. PGI chuyển F6P thành G6P, sau đó G6PDH tạo NADPH từ cả hai nguồn nên tín hiệu phản ánh tổng glucose và fructose."
    },
    {
      "id": "hmq-10-17",
      "chapterIdx": 10,
      "lessonId": "t-glufru-pictus",
      "difficulty": "medium",
      "q": "Vì sao fructose có thể được chuyển hóa hoàn toàn trong phép định lượng ghép PGI–G6PDH dù phản ứng của PGI thuận nghịch?",
      "options": [
        "PGI trực tiếp khử NADP⁺ thành NADPH nên cân bằng không ảnh hưởng",
        "G6PDH liên tục tiêu thụ G6P nên cân bằng PGI chuyển về phía tạo G6P",
        "PGI làm HK ngừng phosphoryl hóa fructose sau khi tạo F6P",
        "G6PDH liên tục tạo G6P nên cân bằng PGI chuyển về phía tạo F6P"
      ],
      "answer": 1,
      "why": "G6PDH tiêu thụ G6P và phản ứng được kéo theo hướng tạo 6-phosphogluconat nhờ lacton thủy phân. Theo Le Chatelier, F6P tiếp tục chuyển thành G6P đến khi cạn."
    },
    {
      "id": "hmq-10-18",
      "chapterIdx": 10,
      "lessonId": "t-glufru-pictus",
      "difficulty": "medium",
      "q": "Muốn định lượng sucrose cùng glucose và fructose trong thực phẩm, cần thực hiện bước bổ sung nào?",
      "options": [
        "Thủy phân sucrose bằng PGI ở pH khoảng 7,6",
        "Thủy phân sucrose bằng β-fructosidase ở pH khoảng 4,6",
        "Thủy phân sucrose bằng HK ở pH khoảng 8,0",
        "Thủy phân sucrose bằng G6PDH ở pH khoảng 7,6"
      ],
      "answer": 1,
      "why": "Sucrose là disaccharid không phải cơ chất của HK. β-Fructosidase (invertase) thủy phân sucrose thành glucose và fructose để định lượng phần đường được giải phóng."
    },
    {
      "id": "hmq-10-19",
      "chapterIdx": 10,
      "lessonId": "t-glufru-pictus",
      "difficulty": "hard",
      "q": "Khi chạy riêng chuẩn fructose bằng quy trình tuần tự, A2 đã tăng đáng kể trước khi thêm R3 chứa PGI. Nếu R2 chứa HK/G6PDH bị nhiễm PGI, kết quả mẫu chứa hai đường sẽ sai lệch thế nào?",
      "options": [
        "Glucose và fructose cùng cao giả",
        "Glucose thấp giả và fructose cao giả",
        "Glucose và fructose cùng thấp giả",
        "Glucose cao giả và fructose thấp giả"
      ],
      "answer": 3,
      "why": "PGI tạp chuyển một phần F6P thành G6P ngay ở bước đo glucose, làm phần tín hiệu fructose được tính nhầm vào glucose. Vì vậy glucose tăng giả và fructose giảm giả."
    },
    {
      "id": "hmq-10-20",
      "chapterIdx": 10,
      "lessonId": "t-glufru-pictus",
      "difficulty": "hard",
      "q": "Trong phép đo tuần tự, A2 = 0,60 khi thể tích cuvette là 1,00 mL. Sau khi thêm R3 chứa PGI, thể tích là 1,20 mL và A3 = 0,80. Giả sử hấp thụ nền của R3 không đáng kể, ΔA do fructose sau hiệu chỉnh thể tích ở giai đoạn cuối là bao nhiêu?",
      "options": [
        "0,30",
        "0,20",
        "0,08",
        "0,42"
      ],
      "answer": 0,
      "why": "Thêm R3 làm hấp thụ có sẵn ở A2 giảm về 0,60 × 1,00/1,20 = 0,50. Do đó ΔA fructose = 0,80 − 0,50 = 0,30; lấy trực tiếp A3 − A2 sẽ bỏ qua pha loãng thể tích."
    }
  ]
};
  if (typeof window !== 'undefined') window.HSYS_MCQ_BANK = BANK;
  if (typeof globalThis !== 'undefined') globalThis.__HSYS_MCQ_BANK = BANK;
})();
