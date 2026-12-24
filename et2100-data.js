(function () {
  'use strict';
  if (typeof STUDY_DATA === 'undefined' || !Array.isArray(STUDY_DATA.subjects)) return;

  const ET2100_SUBJECT = {
    id: 'et2100',
    name: 'Cấu trúc dữ liệu & Giải thuật',
    code: 'ET2100',
    icon: '🌲',
    examInfo: {
      examDate: '',
      duration: 30,
      format: 'Trắc nghiệm/điền đáp án LMS 30 phút (11 câu đọc code C++ cho biết kết quả) + Tự luận cài đặt CTDL',
      answerStructure: [
        'Hiểu hình ảnh / bản chất trước',
        'Kẻ bảng chạy tay từng dòng lệnh',
        'Kiểm tra kỹ chỉ số mảng & con trỏ',
        'Chốt điều kiện dừng & kết quả in'
      ]
    },
    chapterOrder: [
      '1. Khái niệm cơ bản & Độ phức tạp',
      '2. Ngăn xếp (Stack)',
      '3. Hàng đợi (Queue)',
      '4. Danh sách liên kết (Linked List)',
      '5. Đệ quy & Khử đệ quy',
      '6. Sắp xếp (Sorting)',
      '7. Tìm kiếm & Bảng băm',
      '8. Cây nhị phân (Tree)',
      '9. Đồ thị (Graph — nền tảng)'
    ],
    lessons: [
      /* ==================== CHƯƠNG 1 ==================== */
      {
        id: 'et-01-intro',
        chapter: '1. Khái niệm cơ bản & Độ phức tạp',
        short: 'Big-O, Mảng & Liên kết',
        title: 'Các khái niệm cơ bản: Giải thuật, Big-O, Cấu trúc mảng & liên kết',
        summary: 'Nền tảng sống còn để làm đúng dạng Câu 1 trên LMS (calcBigO / đếm biến count), hiểu công thức địa chỉ mảng L_k = L_b + (k - b)*c và phân biệt lưu trữ mảng với liên kết.',
        sections: [
          {
            kind: 'core',
            title: 'Giải thuật là gì? 5 đặc điểm & 3 hướng thiết kế',
            html: `<p>Nói dân dã: <span class="kw">giải thuật (thuật toán)</span> giống như <b>công thức nấu ăn</b> — gồm hữu hạn bước rõ ràng, làm đúng thứ tự là ra kết quả. Theo giáo trình ET2100:</p>
<ul>
  <li><b>Tính minh bạch:</b> chỉ thị đủ ngắn, rõ ràng, dễ hiểu.</li>
  <li><b>Tính chính xác:</b> xác định rõ đầu vào, đầu ra và trình tự thực hiện.</li>
  <li><b>Tính khách quan:</b> chạy bằng máy/người khác nhau vẫn ra cùng kết quả.</li>
  <li><b>Tính phổ dụng:</b> áp dụng được cho cả lớp bài toán tương tự.</li>
  <li><b>Tính hữu hạn:</b> bắt buộc phải có điểm dừng (không lặp vô tận).</li>
</ul>
<p><b>3 kỹ thuật thiết kế thuật toán cốt lõi:</b></p>
<ul>
  <li><b>Chia để trị (Divide &amp; Conquer):</b> bẻ bài toán lớn thành bài nhỏ giống nó (vd: QuickSort, tìm kiếm nhị phân).</li>
  <li><b>Tham lam (Greedy):</b> mỗi bước chọn phương án tốt nhất ngay lúc đó.</li>
  <li><b>Quy hoạch động (Dynamic Programming):</b> lưu kết quả bài toán con để khỏi tính lặp lại.</li>
</ul>
<p><b>Cấu trúc dữ liệu (Data Structure)</b> là cách tổ chức bộ nhớ để phục vụ thuật toán, chia làm 2 kiểu lưu trữ chính:</p>
<div class="table-wrap"><table>
  <thead><tr><th>Tiêu chí</th><th>Cấu trúc mảng (liên tiếp)</th><th>Cấu trúc liên kết (rời rạc)</th></tr></thead>
  <tbody>
    <tr><td>Bố trí bộ nhớ</td><td>Các ô nằm <b>liền kề nhau</b></td><td>Nằm <b>rời rạc</b>, nối nhau bằng con trỏ <code>LINK</code></td></tr>
    <tr><td>Kích thước</td><td>Cố định (hoặc cấp phát lại cả mảng)</td><td>Thay đổi linh hoạt (thêm/xóa dễ)</td></tr>
    <tr><td>Truy cập</td><td><b>Ngẫu nhiên O(1)</b> qua chỉ số <code>a[k]</code></td><td><b>Tuần tự O(n)</b> đi lần theo mũi tên</td></tr>
    <tr><td>Thành phần mỗi ô</td><td>Chỉ có dữ liệu</td><td>2 phần: <code>INFO</code> (dữ liệu) + <code>LINK</code> (liên kết)</td></tr>
  </tbody>
</table></div>`
          },
          {
            kind: 'formula',
            title: 'Độ phức tạp Big-O & Công thức địa chỉ mảng',
            html: `<p><b>1. Quy tắc nhìn vòng lặp đoán Big-O (ăn chắc câu 1 LMS):</b></p>
<div class="table-wrap"><table>
  <thead><tr><th>Dạng code</th><th>Số lần chạy (<code>count</code>)</th><th>Big-O</th></tr></thead>
  <tbody>
    <tr><td>Phép gán / <code>if-else</code></td><td>Hằng số (1, 2, 5...)</td><td><code>O(1)</code></td></tr>
    <tr><td><code>for (i = 1; i &lt; n; i *= 2)</code></td><td><code>log₂(n)</code></td><td><code>O(log N)</code></td></tr>
    <tr><td>1 vòng <code>for (i = 0; i &lt; n; i++)</code></td><td><code>n</code></td><td><code>O(N)</code></td></tr>
    <tr><td>Ngoài nhân đôi (<code>*=2</code>), trong cộng 1 (<code>++</code>)</td><td><code>n · log₂(n)</code></td><td><code>O(N log N)</code></td></tr>
    <tr><td>2 vòng lồng <code>for i=1..m</code> / <code>for j=1..n</code></td><td><code>m · n</code></td><td><code>O(m × n)</code></td></tr>
    <tr><td>2 vòng lồng <code>for i=1..n-1</code> / <code>for j=i+1..n</code></td><td><code>n(n-1)/2</code></td><td><code>O(N²)</code></td></tr>
    <tr><td>Đệ quy gọi đôi không lưu (<code>fib(n)</code>)</td><td>≈ <code>2ⁿ</code></td><td><code>O(2ⁿ)</code></td></tr>
  </tbody>
</table></div>
<p><b>2. Công thức tính địa chỉ phần tử mảng:</b></p>
<div class="callout"><b>L<sub>k</sub> = L<sub>b</sub> + (k − b) × c</b><br>
Trong đó: <b>b</b> = chỉ số phần tử đầu tiên (thường là 0, nhưng đề hay bẫy cho b = 1 hoặc b = 2!); <b>L<sub>b</sub></b> = địa chỉ phần tử đầu tiên; <b>c</b> = kích thước 1 phần tử (vd <code>int</code> = 4 byte, <code>double</code> = 8 byte).</div>
<pre><code>// C/C++: mảng tĩnh, mảng động C (malloc) &amp; C++ (new)
int A[] = { 33, 44, 11, 66, 55, 22 };
int* B = (int*)malloc(10 * sizeof(int));
int* C = new int[10];

// Ma trận 3x5 lưu theo thứ tự ưu tiên HÀNG (row-major)
int M[3][5] = {
  { 1, 2, 3, 4, 5 },
  { 6, 7, 8, 9, 10 },
  { 11, 12, 13, 14, 15 }
};</code></pre>`
          },
          {
            kind: 'procedure',
            title: 'Chạy tay kiểu LMS: calcBigO() & checkSum()',
            html: `<p><b>Mẫu đề LMS thật (<code>calcBigO()</code>):</b> Cho biến đếm <code>count</code> tăng trong hàm <code>F(N)</code> rồi so với mảng ngưỡng <code>O[] = {logn, N, N*logn, N*N, 2^N}</code>:</p>
<pre><code>const int N = 16;
const double logn = Math.log2(N); // = 4
double O[] = { logn, N, N * logn, N * N, Math.pow(2, N) }; // {4, 16, 64, 256, 65536}
int count = 0;

string calcBigO() {
  string t[] = { "O(logN)", "O(N)", "O(NlogN)", "O(N^2)", "O(2^N)" };
  for (int i = 0; i &lt; 5; i++)
    if (count &lt; O[i] + 1) return t[i];
  return "NaN";
}</code></pre>
<p><b>Cách làm không bao giờ sai:</b> đừng đoán bằng mắt! Tính sẵn <code>logn = 4</code>, viết ra mảng ngưỡng <code>O[] = {4, 16, 64, 256, 65536}</code>, rồi kẻ bảng đếm chính xác <code>count</code> của hàm <code>F(N)</code> → tìm ô đầu tiên thỏa <code>count &lt;= O[i]</code>.</p>
<p><b>Ví dụ bài tập của thầy — <code>checkSum(v, s)</code>:</b></p>
<pre><code>int checkSum(int v[], int n, int s) {
  int count = 0;
  for (int i = 0; i &lt; n - 1; i++)
    for (int j = i + 1; j &lt; n; j++)
      if (v[i] + v[j] == s) ++count;
  return count;
}</code></pre>
<p>Chạy tay với <code>v = { 8, 7, 2, 5, 3, 1 }</code>, <code>s = 10</code>: cặp <code>(8,2)</code> tại <code>(i=0, j=2)</code> và cặp <code>(7,3)</code> tại <code>(i=1, j=4)</code> → trả về <b>2</b>. Độ phức tạp: <b>O(n²)</b> (vì <code>n(n-1)/2 = 15</code> lần so sánh). Cách nhanh hơn: dùng bảng băm / mảng đánh dấu tần suất → <b>O(n)</b>, hoặc sắp xếp + 2 con trỏ → <b>O(n log n)</b>.</p>`
          },
          {
            kind: 'pitfall',
            title: 'Bẫy hay gặp & Gợi ý bài tập Chương 1',
            html: `<div class="warn">
<ul>
  <li><b>Quên <code>b</code> khác 0</b> trong công thức <code>L_k = L_b + (k - b)*c</code>.</li>
  <li><b>Nhầm <code>i++</code> với <code>i *= 2</code></b>: nhân 2 là <code>log₂(n)</code> lần chứ không phải <code>n</code> lần.</li>
  <li><b>Đếm thiếu biên vòng lặp:</b> <code>for (i = 0; i &lt; n; i++)</code> chạy <code>n</code> lần, còn <code>i &lt;= n</code> chạy <code>n + 1</code> lần; điều kiện <code>i &lt; n</code> với <code>i = 1, i *= 2</code> khi <code>n = 16</code> là <code>1, 2, 4, 8</code> (4 lần, không gồm 16!).</li>
  <li><b>Bài mảng ngẫu nhiên <code>randomArray(n)</code>:</b> Fisher–Yates shuffle chạy O(n). Chú ý trong code thầy dùng <code>while (--k &gt; 2)</code> nên phần tử <code>v[0], v[1], v[2]</code> ít bị xáo hơn ở cuối.</li>
  <li><b>Bài tính tần suất 1000 số trong [0, 9]:</b> tạo mảng <code>freq[10] = {0}</code>, duyệt <code>freq[x]++</code> → <b>O(n)</b>. Nếu số bất kỳ: dùng bảng băm (<code>unordered_map</code>) hoặc sắp xếp rồi đếm cụm liên tiếp.</li>
</ul>
</div>
<div class="must"><b>Chốt nhớ:</b> Muốn làm đúng Câu 1 LMS: thay số <code>N</code> cụ thể → đếm chính xác <code>count</code> trên giấy → so <code>count &lt; O[i] + 1</code> (tức <code>count &lt;= O[i]</code>).</div>`
          }
        ],
        deepQs: [
          {
            q: 'Khi nào nên chọn mảng, khi nào nên chọn danh sách liên kết?',
            a: '<p>Chọn <b>mảng</b> khi kích thước gần cố định và cần truy cập ngẫu nhiên nhanh <code>O(1)</code> qua chỉ số (vd bảng điểm, ma trận). Chọn <b>danh sách liên kết</b> khi thường xuyên thêm/xóa phần tử ở đầu hoặc giữa và chủ yếu duyệt tuần tự.</p>'
          },
          {
            q: 'Tại sao bài tìm tần suất số trong [0, 9] chỉ mất O(n) nhưng số nguyên bất kỳ lại khó dùng mảng đếm trực tiếp?',
            a: '<p>Vì miền giá trị [0, 9] nhỏ cố định (chỉ tốn mảng 10 ô). Với số nguyên bất kỳ (vd từ -10⁹ đến 10⁹), không thể cấp phát mảng tỉ ô vì tràn bộ nhớ → phải dùng <b>bảng băm (Hash Table)</b> hoặc sắp xếp rồi đếm phần tử kề nhau.</p>'
          }
        ],
        quiz: [
          {
            q: 'Mảng A có chỉ số bắt đầu b = 1, địa chỉ phần tử đầu L_1 = 2000, mỗi phần tử chiếm c = 4 byte. Địa chỉ của A[6] là:',
            options: ['2024', '2020', '2028', '2016'],
            answer: 1,
            why: 'Áp dụng L_k = L_b + (k - b) * c = 2000 + (6 - 1) * 4 = 2020. Hay nhầm thành 2000 + 6*4 = 2024.'
          },
          {
            q: 'Độ phức tạp thời gian của 2 vòng lặp: for(i=1; i<n; i*=2) for(j=0; j<n; j++) count++; là:',
            options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(n²)'],
            answer: 2,
            why: 'Vòng ngoài nhân đôi nên chạy log₂(n) lần; vòng trong chạy n lần mỗi vòng ngoài → tổng n·log₂(n).'
          },
          {
            q: 'Trong giáo trình ET2100, đặc điểm nào sau đây KHÔNG phải đặc điểm của giải thuật?',
            options: ['Tính minh bạch', 'Tính hữu hạn', 'Tính phổ dụng', 'Tính đệ quy'],
            answer: 3,
            why: '5 đặc điểm của giải thuật là: minh bạch, chính xác, khách quan, phổ dụng và hữu hạn. Đệ quy chỉ là một kỹ thuật cài đặt.'
          },
          {
            q: 'Hàm checkSum(v, 10) của thầy với v = {8, 7, 2, 5, 3, 1} trả về giá trị bao nhiêu?',
            options: ['1', '2', '3', '4'],
            answer: 1,
            why: 'Chỉ có 2 cặp có tổng bằng 10: (8, 2) tại (i=0, j=2) và (7, 3) tại (i=1, j=4).'
          }
        ]
      },

      /* ==================== CHƯƠNG 2 ==================== */
      {
        id: 'et-02-stack',
        chapter: '2. Ngăn xếp (Stack)',
        short: 'Ngăn xếp (LIFO)',
        title: 'Ngăn xếp (Stack): LIFO, cài đặt mảng & ứng dụng thực chiến',
        summary: 'Hiểu bằng hình ảnh chồng đĩa, nắm chắc biến top = -1, tránh lỗi Peek() kinh điển trong code C++ mẫu của thầy và làm mượt bài đảo xâu, đổi nhị phân, ngoặc hợp lệ.',
        sections: [
          {
            kind: 'core',
            title: 'Hình ảnh trực quan & 4 thao tác chính',
            html: `<p>Hãy tưởng tượng <span class="kw">ngăn xếp (Stack)</span> là một <b>chồng đĩa</b> đặt trên bàn: đĩa nào đặt lên <b>sau cùng</b> thì khi lấy ra sẽ lấy <b>đầu tiên</b> → quy tắc <b>LIFO (Last In, First Out)</b> — <i>vào sau ra trước</i>.</p>
<div class="et-diagram">   top → |  30  |  ← push(30) đặt lên đỉnh, pop() lấy 30 ra trước
         |  20  |
         |  10  |  ← đáy stack (vào đầu tiên, ra cuối cùng)
         +------+</div>
<p><b>4 thao tác chính (đều O(1)):</b></p>
<ul>
  <li><b><code>push(v)</code>:</b> cất dữ liệu <code>v</code> lên đỉnh ngăn xếp.</li>
  <li><b><code>pop()</code>:</b> lấy dữ liệu ở đỉnh <b>ra khỏi</b> ngăn xếp (giảm <code>top</code>).</li>
  <li><b><code>peek()</code>:</b> chỉ <b>đọc</b> phần tử ở đỉnh, KHÔNG xóa (không đổi <code>top</code>).</li>
  <li><b><code>isEmpty()</code> / <code>isFull()</code>:</b> kiểm tra rỗng / đầy.</li>
</ul>`
          },
          {
            kind: 'procedure',
            title: 'Cài đặt Stack bằng mảng (theo code C & C++ của thầy)',
            html: `<pre><code>// Theo stack.c (chỉ số đỉnh top khởi tạo EMPTY = -1)
#define TVALUE   char
#define MAX_SIZE 10
#define EMPTY    -1

typedef struct Stack {
  TVALUE data[MAX_SIZE];
  int top;
} Stack;

void push_stack(Stack* s, TVALUE v) {
  s-&gt;data[++s-&gt;top] = v;  // TĂNG top trước, RỒI mới ghi!
}
TVALUE pop_stack(Stack* s) {
  return s-&gt;data[s-&gt;top--]; // ĐỌC trước, RỒI mới giảm top!
}
TVALUE peek_stack(Stack* s) {
  return s-&gt;data[s-&gt;top];
}
int is_stack_empty(Stack* s) { return s-&gt;top == EMPTY; }
int is_stack_full(Stack* s)  { return s-&gt;top == MAX_SIZE - 1; }</code></pre>
<p><b>Bảng chạy tay (trace) để không bao giờ nhầm <code>++top</code> và <code>top--</code>:</b></p>
<div class="table-wrap"><table class="et-trace">
  <thead><tr><th>Lệnh</th><th>top trước</th><th>Thao tác</th><th>top sau</th><th>Nội dung data[0..top]</th><th>Trả về</th></tr></thead>
  <tbody>
    <tr><td><code>init</code></td><td>—</td><td><code>top = -1</code></td><td>-1</td><td>(rỗng)</td><td>—</td></tr>
    <tr><td><code>push('A')</code></td><td>-1</td><td><code>++top → 0</code>, ghi 'A'</td><td>0</td><td>['A']</td><td>—</td></tr>
    <tr><td><code>push('B')</code></td><td>0</td><td><code>++top → 1</code>, ghi 'B'</td><td>1</td><td>['A', 'B']</td><td>—</td></tr>
    <tr><td><code>pop()</code></td><td>1</td><td>đọc data[1], <code>top-- → 0</code></td><td>0</td><td>['A']</td><td>'B'</td></tr>
    <tr><td><code>peek()</code></td><td>0</td><td>chỉ đọc data[0]</td><td>0</td><td>['A']</td><td>'A'</td></tr>
  </tbody>
</table></div>`
          },
          {
            kind: 'keypoints',
            title: '3 ứng dụng & bài tập điển hình Chương 2',
            html: `<ol>
  <li><b>Đảo ngược xâu ký tự:</b> đẩy từng ký tự từ trái sang phải vào Stack, sau đó <code>pop()</code> cho tới khi rỗng. Vd <code>"ABCD"</code> → in <code>"DCBA"</code>.</li>
  <li><b>Đổi số nguyên không âm <code>x</code> sang nhị phân:</b>
    <pre><code>// Ví dụ x = 13:
// 13 % 2 = 1 (push 1), x = 6
//  6 % 2 = 0 (push 0), x = 3
//  3 % 2 = 1 (push 1), x = 1
//  1 % 2 = 1 (push 1), x = 0
// Pop lần lượt → 1101</code></pre>
    (Nhớ trường hợp biên <code>x == 0</code> thì in thẳng <code>0</code>!)
  </li>
  <li><b>Kiểm tra ngoặc hợp lệ <code>{}</code>, <code>[]</code>, <code>()</code>:</b> gặp ngoặc mở → <code>push</code>; gặp ngoặc đóng → nếu Stack rỗng hoặc đỉnh không khớp cặp → <b>sai</b>, khớp → <code>pop</code>; hết xâu mà Stack rỗng → <b>đúng</b>.</li>
  <li><b>Back / Forward trình duyệt:</b> dùng <b>2 Stack</b> (<code>backStack</code> lưu trang vừa rời, <code>forwardStack</code> lưu trang vừa quay lại; khi mở link mới thì xóa sạch <code>forwardStack</code>).</li>
</ol>`
          },
          {
            kind: 'pitfall',
            title: 'CẢNH BÁO BUG trong code C++/JS mẫu của thầy & bẫy LMS',
            html: `<div class="warn">
<ul>
  <li><b>BUG <code>Peek()</code> trong <code>stack.cpp</code> và <code>stack.js</code> của thầy:</b> code gốc trên web ghi <code>return data[top - 1];</code> (sai off-by-one — đọc phần tử <b>dưới đỉnh</b>, thậm chí truy cập <code>data[-1]</code> khi Stack chỉ có 1 phần tử!). Bản <code>stack.c</code> mới đúng: <code>return s-&gt;data[s-&gt;top];</code>. Khi làm LMS nhớ đọc kỹ xem đề dùng <code>data[top]</code> hay <code>data[top-1]</code>!</li>
  <li><b>Nhầm <code>++top</code> với <code>top++</code>:</b> nếu <code>top</code> khởi tạo <code>-1</code> thì phải dùng <code>data[++top] = v</code>. Nếu <code>top</code> khởi tạo <code>0</code> (trỏ ô trống kế tiếp) thì dùng <code>data[top++] = v</code> và <code>pop</code> dùng <code>data[--top]</code>.</li>
  <li><b><code>Count()</code>:</b> với <code>EMPTY = -1</code>, số phần tử là <code>top + 1</code> (không phải <code>top</code>!).</li>
</ul>
</div>
<div class="must"><b>Chốt nhớ:</b> Thấy chữ <code>top = -1</code> → ghi vào tăng trước (<code>++top</code>), lấy ra giảm sau (<code>top--</code>), số phần tử = <code>top + 1</code>, đầy khi <code>top == MAX_SIZE - 1</code>.</div>`
          }
        ],
        deepQs: [
          {
            q: 'Tại sao bài kiểm tra dấu ngoặc hợp lệ phải dùng Stack chứ không chỉ cần 1 biến đếm?',
            a: '<p>Biến đếm chỉ bắt được trường hợp lệch số lượng, còn <b>không bắt được thứ tự lồng nhau</b>. Ví dụ <code>"([)]"</code> có đủ 1 mở/1 đóng mỗi loại nhưng sai cấu trúc lồng nhau → chỉ Stack mới kiểm tra được ngoặc đóng vừa gặp có khớp đúng ngoặc mở <b>gần nhất</b> ở đỉnh hay không.</p>'
          },
          {
            q: 'Nếu cài Stack bằng danh sách liên kết đơn thì nên push/pop ở head hay tail?',
            a: '<p>Nên <code>push</code> và <code>pop</code> đều ở <b>đầu danh sách (<code>head</code>)</b> vì cả <code>addFirst</code> và <code>removeFirst</code> đều chạy <b>O(1)</b>. Nếu <code>pop</code> ở <code>tail</code> của DSLK đơn sẽ mất <b>O(n)</b> để tìm nút đứng ngay trước <code>tail</code>.</p>'
          }
        ],
        quiz: [
          {
            q: 'Stack rỗng (top = -1). Thực hiện lần lượt: Push(1), Push(2), Pop(), Push(3), Push(4), Pop(). Giá trị top cuối cùng và phần tử lấy ra cuối cùng là:',
            options: ['top = 1, lấy ra 4', 'top = 2, lấy ra 4', 'top = 1, lấy ra 3', 'top = 0, lấy ra 2'],
            answer: 0,
            why: 'Trạng thái: [1](0) → [1,2](1) → pop 2: [1](0) → [1,3](1) → [1,3,4](2) → pop 4: [1,3](1). Vậy top = 1, giá trị lấy ra cuối là 4.'
          },
          {
            q: 'Với code stack.c (EMPTY = -1, MAX_SIZE = 10), điều kiện Stack đầy là:',
            options: ['top == 10', 'top == 9', 'top == 11', 'top == 0'],
            answer: 1,
            why: 'Mảng có chỉ số 0..9 nên khi ghi vào ô thứ 10 thì top == MAX_SIZE - 1 == 9.'
          },
          {
            q: 'Đẩy các ký tự của xâu "HUST" vào Stack rồi lần lượt pop và in ra màn hình, ta thu được:',
            options: ['HUST', 'TSUH', 'HTUS', 'UHTS'],
            answer: 1,
            why: 'Stack hoạt động LIFO (vào sau ra trước) nên luôn đảo ngược thứ tự xâu.'
          },
          {
            q: 'Dùng Stack đổi số thập phân x = 13 sang nhị phân (push x%2, x/=2 rồi pop hết). Kết quả in ra là:',
            options: ['1011', '1101', '1110', '1001'],
            answer: 1,
            why: 'Các số dư lần lượt được push: 1, 0, 1, 1. Khi pop ngược lại được 1101 (8 + 4 + 0 + 1 = 13).'
          }
        ]
      },

      /* ==================== CHƯƠNG 3 ==================== */
      {
        id: 'et-03-queue',
        chapter: '3. Hàng đợi (Queue)',
        short: 'Hàng đợi (FIFO)',
        title: 'Hàng đợi (Queue): FIFO, cài đặt mảng, lỗi "đầy giả" & hàng đợi ưu tiên',
        summary: 'Hiểu bằng hình ảnh xếp hàng lấy phiếu, nắm 2 chỉ số front/rear, tránh lỗi đầy giả của Queue tuyến tính trong code thầy và cách ứng dụng vào xóa thư mục (BFS) / phân luồng bệnh nhân.',
        sections: [
          {
            kind: 'core',
            title: 'Hình ảnh trực quan & 5 thao tác chính',
            html: `<p><span class="kw">Hàng đợi (Queue)</span> giống <b>người xếp hàng mua trà sữa</b>: ai đứng vào trước thì được phục vụ ra trước → quy tắc <b>FIFO (First In, First Out)</b> — <i>vào trước ra trước</i>.</p>
<div class="et-diagram">  dequeue() ←  front → [ 10 | 20 | 30 | __ | __ ] ← rear  ← enqueue(v)
                       (đầu hàng)      (cuối hàng)</div>
<ul>
  <li><b><code>enqueue(v)</code>:</b> thêm <code>v</code> vào <b>cuối</b> hàng đợi (tăng <code>rear</code>).</li>
  <li><b><code>dequeue()</code>:</b> lấy phần tử ở <b>đầu</b> ra khỏi hàng đợi (tăng <code>front</code>).</li>
  <li><b><code>peek()</code>:</b> xem phần tử ở đầu hàng đợi (<code>data[front]</code>) không xóa.</li>
  <li><b><code>isEmpty()</code> / <code>isFull()</code>:</b> kiểm tra rỗng / đầy.</li>
</ul>`
          },
          {
            kind: 'procedure',
            title: 'Cài đặt Queue tuyến tính theo code thầy',
            html: `<pre><code>// Theo queue/create.cpp
#define EMPTY    -1
#define MAX_SIZE 10

class Queue {
  char data[MAX_SIZE];
  int front, rear;
public:
  Queue() { front = rear = EMPTY; }
  void Enqueue(char v) {
    if (IsEmpty()) front = 0;
    ++rear;
    data[rear] = v;
  }
  char Dequeue() {
    char v = data[front];
    ++front;
    return v;
  }
  char Peek() { return data[front]; }
  int Count() const { return rear - front + 1; }
  bool IsEmpty() const { return front == EMPTY; }
  bool IsFull()  const { return rear == MAX_SIZE - 1; }
};</code></pre>
<p><b>Bảng chạy tay ví dụ (MAX_SIZE = 5):</b></p>
<div class="table-wrap"><table class="et-trace">
  <thead><tr><th>Lệnh</th><th>front</th><th>rear</th><th>Count()</th><th>Đang chờ</th><th>Lấy ra</th></tr></thead>
  <tbody>
    <tr><td><code>init</code></td><td>-1</td><td>-1</td><td>0 (rỗng)</td><td>—</td><td>—</td></tr>
    <tr><td><code>Enqueue(10)</code></td><td>0</td><td>0</td><td>1</td><td>[10]</td><td>—</td></tr>
    <tr><td><code>Enqueue(20)</code></td><td>0</td><td>1</td><td>2</td><td>[10, 20]</td><td>—</td></tr>
    <tr><td><code>Dequeue()</code></td><td>1</td><td>1</td><td>1</td><td>[20]</td><td>10</td></tr>
    <tr><td><code>Dequeue()</code></td><td>2</td><td>1</td><td>0 (⚠️)</td><td>(trống!)</td><td>20</td></tr>
  </tbody>
</table></div>`
          },
          {
            kind: 'keypoints',
            title: 'Ứng dụng & Hàng đợi vòng (Circular Queue)',
            html: `<p><b>Khắc phục lỗi đầy giả bằng hàng đợi vòng:</b> thay vì tăng mãi <code>rear++</code>, cho chỉ số quay vòng bằng phép chia lấy dư <code>% MAX_SIZE</code>:</p>
<pre><code>rear  = (rear + 1) % MAX_SIZE;
front = (front + 1) % MAX_SIZE;</code></pre>
<p><b>Bài tập Chương 3 của thầy:</b></p>
<ul>
  <li><b>Xếp hàng lấy phiếu (bàn 1–4):</b> 1 hàng đợi tổng ở ngoài, khi bàn nào trống thì <code>dequeue()</code> từ dãy tổng đưa sang hàng đợi của bàn đó.</li>
  <li><b>Xóa thư mục chứa nhiều thư mục con:</b> dùng Queue duyệt theo chiều rộng (BFS) để liệt kê hết file/thư mục con rồi xóa file trước, thư mục con sau (từ lá lên gốc) — hoặc dùng đệ quy DFS.</li>
  <li><b>Bệnh nhân mã màu Đỏ / Vàng / Xanh:</b> dùng <b>3 hàng đợi riêng</b> (<code>qRed</code>, <code>qYellow</code>, <code>qGreen</code>). Khi gọi khám: ưu tiên <code>dequeue(qRed)</code>; nếu đỏ rỗng mới lấy <code>qYellow</code>; vàng rỗng mới lấy <code>qGreen</code> → vừa đúng ưu tiên vừa giữ FIFO trong cùng mức!</li>
</ul>`
          },
          {
            kind: 'pitfall',
            title: '3 lỗi cực dễ dính trong code Queue mẫu của thầy',
            html: `<div class="warn">
<ul>
  <li><b>Lỗi "return p" trong <code>queue/create.c</code>:</b> hàm <code>create_queue()</code> khai báo <code>Queue* q</code> nhưng cuối hàm lại viết <code>return p;</code> (lỗi đánh máy trong giáo trình).</li>
  <li><b>Lỗi quên reset khi rỗng:</b> sau khi lấy hết phần tử, <code>front</code> đã vượt qua <code>rear</code> (<code>front == rear + 1</code>), nhưng <code>IsEmpty()</code> lại chỉ check <code>front == -1</code> → trả về <b>false</b> dù Queue trống! Đúng chuẩn: sau <code>++front</code>, nếu <code>front &gt; rear</code> thì đặt lại <code>front = rear = -1</code> (hoặc <code>IsEmpty</code> kiểm tra <code>front == -1 || front &gt; rear</code>).</li>
  <li><b>Lỗi "đầy giả" (False Full):</b> mảng 5 ô, thêm 5 rồi xóa 4 → còn đúng 1 phần tử nhưng <code>rear == 4 == MAX_SIZE - 1</code> nên <code>IsFull()</code> báo đầy không cho thêm nữa! Khắc phục bằng <b>hàng đợi vòng</b> hoặc <b>DSLK</b>.</li>
</ul>
</div>
<div class="must"><b>Chốt nhớ:</b> Stack = 1 đầu (<code>top</code>, LIFO). Queue = 2 đầu (<code>front</code> lấy ra, <code>rear</code> thêm vào, FIFO). Số phần tử = <code>rear - front + 1</code> (khi không rỗng).</div>`
          }
        ],
        deepQs: [
          {
            q: 'So sánh hiện tượng "đầy giả" ở Queue mảng tuyến tính và cách giải quyết triệt để?',
            a: '<p>Ở Queue tuyến tính, cả <code>front</code> và <code>rear</code> chỉ tăng một chiều nên vùng nhớ phía trước <code>front</code> sau khi <code>dequeue()</code> bị bỏ phí mãi mãi. Giải pháp: (1) dùng <b>hàng đợi vòng</b> (<code>(idx + 1) % MAX_SIZE</code>), hoặc (2) cài Queue bằng <b>DSLK đơn</b> (<code>enqueue</code> ở <code>tail</code>, <code>dequeue</code> ở <code>head</code>, đều O(1)).</p>'
          },
          {
            q: 'Bài xếp hàng bệnh viện 3 mức màu Đỏ – Vàng – Xanh dùng 3 Queue có độ phức tạp thao tác là bao nhiêu?',
            a: '<p>Cả <code>enqueue</code> (đưa vào đúng hàng theo màu) lẫn <code>dequeue</code> (kiểm tra 3 điều kiện rỗng rồi lấy) đều chỉ mất <b>O(1)</b>, đơn giản và nhanh hơn nhiều so với heap khi số mức ưu tiên cố định nhỏ.</p>'
          }
        ],
        quiz: [
          {
            q: 'Queue hoạt động theo nguyên tắc nào?',
            options: ['LIFO — vào sau ra trước', 'FIFO — vào trước ra trước', 'Ngẫu nhiên theo chỉ số', 'Ưu tiên phần tử lớn nhất'],
            answer: 1,
            why: 'Queue (hàng đợi) là First In First Out: phần tử vào trước sẽ ra trước.'
          },
          {
            q: 'Thực hiện lần lượt: Enqueue(A), Enqueue(B), Dequeue(), Enqueue(C), Dequeue(), Dequeue(). Thứ tự các phần tử lấy ra là:',
            options: ['ABC', 'ACB', 'BAC', 'CBA'],
            answer: 0,
            why: 'Vào A, B → ra A; vào C (còn B, C) → ra B → ra C. Kết quả luôn đúng thứ tự vào: ABC.'
          },
          {
            q: 'Trong Queue tuyến tính (front=rear=-1 lúc đầu), sau khi Enqueue(1), Enqueue(2), Enqueue(3), Dequeue(), giá trị front và rear là:',
            options: ['front = 0, rear = 2', 'front = 1, rear = 2', 'front = 1, rear = 1', 'front = 0, rear = 1'],
            answer: 1,
            why: 'Sau 3 lần Enqueue: front=0, rear=2. Sau 1 lần Dequeue: front tăng lên 1, rear giữ nguyên 2.'
          },
          {
            q: 'Cài Queue bằng DSLK đơn có cả con trỏ head và tail thì nên đặt enqueue và dequeue ở đâu để đều O(1)?',
            options: ['enqueue ở head, dequeue ở tail', 'enqueue ở tail, dequeue ở head', 'Cả hai đều ở tail', 'Cả hai đều ở head'],
            answer: 1,
            why: 'addLast (qua tail) là O(1) và removeFirst (ở head) là O(1). Nếu dequeue ở tail sẽ mất O(n).'
          }
        ]
      },

      /* ==================== CHƯƠNG 4 ==================== */
      {
        id: 'et-04-linkedlist',
        chapter: '4. Danh sách liên kết (Linked List)',
        short: 'Danh sách liên kết',
        title: 'Danh sách liên kết (DSLK đơn, đôi, vòng): con trỏ head/tail & thao tác chuẩn',
        summary: 'Hiểu bản chất mũi tên next/prev, vẽ hộp-mũi-tên để trace không bao giờ đứt mạch, nắm chắc 4 hàm AddFirst/AddLast/RemoveFirst/RemoveAll trong code thầy và cách tránh lỗi mất đuôi tail.',
        sections: [
          {
            kind: 'core',
            title: '3 loại danh sách liên kết',
            html: `<p><span class="kw">Danh sách liên kết (Linked List)</span> giống một <b>đoàn tàu</b>: mỗi toa (<code>Node</code>) nằm bất kỳ đâu trong RAM, chứa <b>hàng hóa (<code>info</code>)</b> và <b>móc nối (<code>next</code> / <code>prev</code>)</b> trỏ sang toa kế tiếp. Biết vị trí đầu tàu (<code>head</code>) là đi được tới cả đoàn.</p>
<div class="et-diagram">DSLK đơn:  head → [33|•]→[44|•]→[11|•]→[66|NULL] ← tail
DSLK đôi:  NULL ←[•|33|•]⇄[•|44|•]⇄[•|11|•]→ NULL
DSLK vòng: [33|•]→[44|•]→[11|•]→[66|•]─┐ (quay về head)
             ▲─────────────────────────┘</div>
<ul>
  <li><b>DSLK đơn (1 chiều):</b> mỗi nút có <code>next</code>; nút cuối có <code>next = NULL</code>. Hỗ trợ: <code>addFirst</code>, <code>addLast</code>, <code>insertAfter</code>, <code>removeFirst</code>, <code>removeAfter</code>, <code>removeAll</code>, <code>count</code>.</li>
  <li><b>DSLK đôi (2 chiều):</b> có thêm <code>prev</code> (nút đầu có <code>prev = NULL</code>). Thêm được thao tác ngược chiều: <code>insertBefore</code>, <code>removeBefore</code>, <code>removeLast</code> O(1).</li>
  <li><b>DSLK vòng:</b> <code>tail-&gt;next = head</code> (và nếu đôi thì <code>head-&gt;prev = tail</code>). Duyệt phải dừng khi quay về <code>head</code> (không phải <code>NULL</code>!).</li>
</ul>`
          },
          {
            kind: 'procedure',
            title: 'Cài đặt DSLK đơn chuẩn (theo list/create.c của thầy)',
            html: `<pre><code>typedef struct list_node {
  int info;
  list_node* next;
} list_node;

typedef struct list {
  list_node* head;
  list_node* tail;
} list;

void add_first(list* L, int info) {
  list_node* p = create_node(info);
  if (L-&gt;head == 0) L-&gt;tail = p;   // rỗng: nút mới cũng là tail
  else              p-&gt;next = L-&gt;head; // nối cũ vào SAU mới
  L-&gt;head = p;                     // cập nhật head MỚI
}

void add_last(list* L, int info) {
  list_node* p = create_node(info);
  if (L-&gt;head == 0) L-&gt;head = p;
  else              L-&gt;tail-&gt;next = p;
  L-&gt;tail = p;
}

void remove_first(list* L) {
  if (L-&gt;head == 0) return;        // nên kiểm tra rỗng trước!
  list_node* p = L-&gt;head;
  L-&gt;head = p-&gt;next;
  free(p);
  if (L-&gt;head == 0) L-&gt;tail = 0;   // cực quan trọng!
}</code></pre>`
          },
          {
            kind: 'table',
            title: 'Độ phức tạp thao tác & Gợi ý bài tập Chương 4',
            html: `<div class="table-wrap"><table>
  <thead><tr><th>Thao tác</th><th>Mảng</th><th>DSLK đơn (có head+tail)</th><th>DSLK đôi (có head+tail)</th></tr></thead>
  <tbody>
    <tr><td>Truy cập phần tử thứ <code>k</code></td><td><code>O(1)</code></td><td><code>O(n)</code></td><td><code>O(n)</code></td></tr>
    <tr><td>Thêm đầu (<code>addFirst</code>)</td><td><code>O(n)</code></td><td><code>O(1)</code></td><td><code>O(1)</code></td></tr>
    <tr><td>Thêm cuối (<code>addLast</code>)</td><td><code>O(1)</code></td><td><code>O(1)</code></td><td><code>O(1)</code></td></tr>
    <tr><td>Xóa đầu (<code>removeFirst</code>)</td><td><code>O(n)</code></td><td><code>O(1)</code></td><td><code>O(1)</code></td></tr>
    <tr><td>Xóa cuối (<code>removeLast</code>)</td><td><code>O(1)</code></td><td><code>O(n)</code></td><td><code>O(1)</code></td></tr>
    <tr><td>Đếm nút (<code>count</code>)</td><td><code>O(1)</code></td><td><code>O(n)</code> (hoặc <code>O(1)</code> nếu thêm <code>_count</code>)</td><td><code>O(n)</code> / <code>O(1)</code></td></tr>
  </tbody>
</table></div>
<p><b>Bài tập Chương 4 của thầy:</b></p>
<ul>
  <li><b>Bổ sung biến <code>_count</code>:</b> khởi tạo <code>_count = 0</code>; mỗi lần <code>addFirst</code>/<code>addLast</code>/<code>insertAfter</code> thì <code>_count++</code>; mỗi lần <code>removeFirst</code>/<code>removeAfter</code> (thực sự xóa được) thì <code>_count--</code>; <code>removeAll</code> đặt <code>_count = 0</code> → lấy số nút giảm từ <b>O(n) xuống O(1)</b>.</li>
  <li><b>Đổi cơ số đếm sang nhị phân bằng DSLK:</b> chia 2 lấy dư <code>x % 2</code> rồi gọi <b><code>add_first(L, x % 2)</code></b> (tự đảo ngược thứ tự như Stack!) → duyệt từ <code>head</code> tới <code>tail</code> là ra đúng dãy bit.</li>
  <li><b>Phân tích xâu thành các từ:</b> duyệt bỏ khoảng trắng, gom ký tự thành từ rồi gọi <code>add_last</code> vào DSLK.</li>
</ul>`
          },
          {
            kind: 'pitfall',
            title: 'Bẫy con trỏ & Lỗi trong bản JS mẫu của thầy',
            html: `<div class="warn">
<ul>
  <li><b>Đứt mạch khi chèn/thêm đầu:</b> phải nối <code>p-&gt;next = L-&gt;head;</code> <b>TRƯỚC</b> rồi mới gán <code>L-&gt;head = p;</code>. Nếu đảo ngược thứ tự, bạn làm mất địa chỉ toàn bộ danh sách cũ (memory leak)!</li>
  <li><b>Quên cập nhật <code>tail = NULL</code> khi xóa nút cuối cùng</b> trong <code>remove_first</code> → lần gọi <code>add_last</code> sau sẽ ghi vào vùng nhớ đã bị <code>free()</code> (dangling pointer).</li>
  <li><b>Lỗi trong file <code>list/create.js</code> mẫu trên web thầy:</b> hàm <code>addFirst</code> viết nhầm <code>if (!this.isEmpty)</code> (ngược dấu <code>!</code>) và <code>addLast</code> viết nhầm tên thuộc tính <code>this.isEmptyt</code>. Bản C/C++ (<code>list/create.c</code>, <code>create.cpp</code>) mới chuẩn!</li>
  <li><b>Vòng lặp vô tận với DSLK vòng:</b> luôn dùng <code>do { ... p = p-&gt;next; } while (p != head);</code> thay vì <code>while (p != NULL)</code>.</li>
</ul>
</div>
<div class="must"><b>Chốt nhớ:</b> Trace code DSLK bắt buộc vẽ hộp + mũi tên. Nối <b>nút mới với phần sau trước</b>, rồi mới đổi con trỏ <code>head</code> / nút trước trỏ vào nút mới!</div>`
          }
        ],
        deepQs: [
          {
            q: 'Khi chèn nút p vào ngay sau nút q trong DSLK đơn, thứ tự 2 dòng lệnh là gì? Nếu đảo ngược thì chuyện gì xảy ra?',
            a: '<p>Đúng thứ tự: (1) <code>p-&gt;next = q-&gt;next;</code> (2) <code>q-&gt;next = p;</code> (và nếu <code>q == tail</code> thì <code>tail = p</code>). Nếu đảo ngược, <code>q-&gt;next</code> bị ghi đè thành <code>p</code> trước nên toàn bộ đoạn danh sách phía sau <code>q</code> bị mất dấu vĩnh viễn.</p>'
          },
          {
            q: 'Tại sao thao tác addFirst() và addLast() của DSLK đơn có tail đều là O(1) nhưng removeLast() vẫn là O(n)?',
            a: '<p>Vì muốn xóa nút cuối (<code>tail</code>), ta phải cập nhật con trỏ <code>next</code> của <b>nút đứng ngay trước <code>tail</code></b> thành <code>NULL</code>. DSLK đơn không có con trỏ <code>prev</code> nên buộc phải duyệt từ <code>head</code> đi tìm nút áp chót → mất <code>O(n)</code>.</p>'
          }
        ],
        quiz: [
          {
            q: 'DSLK đơn rỗng. Gọi lần lượt: AddFirst(2), AddLast(5), AddFirst(1), AddLast(8), RemoveFirst(). Thứ tự giá trị từ head đến tail là:',
            options: ['1 → 2 → 5 → 8', '2 → 5 → 8', '2 → 1 → 5 → 8', '5 → 2 → 8'],
            answer: 1,
            why: '[2] → [2,5] → [1,2,5] → [1,2,5,8] → xóa đầu (1) còn [2,5,8].'
          },
          {
            q: 'Để đổi số nguyên sang nhị phân bằng DSLK mà khi duyệt từ head đến tail in đúng thứ tự bit, ta phải dùng thao tác nào mỗi khi có số dư x%2?',
            options: ['addLast', 'addFirst', 'removeLast', 'insertAfter tail'],
            answer: 1,
            why: 'Số dư thu được theo thứ tự ngược (bit thấp trước). Dùng addFirst tự động đẩy bit cao lên đầu danh sách.'
          },
          {
            q: 'Thao tác nào sau đây trong DSLK đơn (có cả head và tail) có độ phức tạp O(n)?',
            options: ['AddFirst', 'AddLast', 'RemoveFirst', 'RemoveLast'],
            answer: 3,
            why: 'Cần duyệt từ head để tìm nút đứng trước tail nên mất O(n). Ba thao tác còn lại đều O(1).'
          },
          {
            q: 'Trong removeFirst(L), nếu sau lệnh L->head = p->next mà danh sách trở thành rỗng, ta BẮT BUỘC làm thêm gì?',
            options: ['L->tail = 0 (NULL)', 'L->head = L->tail', 'free(L)', 'Không cần làm gì'],
            answer: 0,
            why: 'Nếu không đặt L->tail = 0, con trỏ tail vẫn trỏ vào nút vừa bị free (con trỏ treo — lỗi nghiêm trọng).'
          }
        ]
      },

      /* ==================== CHƯƠNG 5 ==================== */
      {
        id: 'et-05-recursion',
        chapter: '5. Đệ quy & Khử đệ quy',
        short: 'Đệ quy & Khử đệ quy',
        title: 'Đệ quy (Recursion): Cây lời gọi, Fibonacci, Tháp Hà Nội, Mã đi tuần & Khử đệ quy',
        summary: 'Cách đọc code đệ quy không bị loạn bằng cây lời gọi (call tree), công thức số bước Tháp Hà Nội 2^n - 1, kỹ thuật quay lui Mã đi tuần và cách đổi sang vòng lặp.',
        sections: [
          {
            kind: 'core',
            title: '2 thành phần bắt buộc của hàm đệ quy',
            html: `<p><span class="kw">Đệ quy</span> là hàm tự gọi lại chính nó trên bài toán <b>nhỏ hơn</b>. Muốn không bị tràn bộ nhớ (<i>Stack Overflow</i>), hàm đệ quy luôn cần đủ 2 phần:</p>
<ol>
  <li><b>Điều kiện dừng (Base Case):</b> trường hợp nhỏ nhất trả kết quả ngay, không gọi lại nữa.</li>
  <li><b>Bước đệ quy (Recursive Step):</b> gọi lại chính nó với tham số tiến gần về điều kiện dừng.</li>
</ol>
<p><b>Mẹo đọc code đệ quy trên LMS:</b> luôn vẽ <b>cây lời gọi</b> hoặc ghi <b>chồng ngăn xếp (Call Stack)</b>. Hàm nào được gọi sau sẽ xong trước (y hệt Stack LIFO!).</p>`
          },
          {
            kind: 'procedure',
            title: 'Dãy Fibonacci & Bài tập của thầy',
            html: `<p>Theo bảng trong giáo trình ET2100 (quy ước <code>F(1) = 1, F(2) = 1</code>):</p>
<div class="table-wrap"><table class="et-trace">
  <thead><tr><th>n</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr></thead>
  <tbody><tr><th>F(n)</th><td>1</td><td>1</td><td>2</td><td>3</td><td>5</td><td>8</td><td>13</td><td>21</td><td>34</td><td><b>55</b></td></tr></tbody>
</table></div>
<pre><code>// Cài đặt đệ quy (giáo trình ET2100) — O(2^n) vì tính lặp nhiều!
int fibonacci(int n) {
  if (n == 1 || n == 2) return 1;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Khử đệ quy bằng vòng lặp (chạy O(n), bộ nhớ O(1))
void printFib(int n) {
  int a = 1, b = 1;
  for (int i = 1; i &lt;= n; i++) {
    cout &lt;&lt; a &lt;&lt; " ";
    int c = a + b;
    a = b;
    b = c;
  }
}</code></pre>
<p><b>Đáp án câu hỏi trong bài thầy:</b> <code>fibonacci(10)</code> in ra <b>55</b>.</p>`
          },
          {
            kind: 'formula',
            title: 'Tháp Hà Nội & Mã đi tuần (Backtracking)',
            html: `<p><b>1. Tháp Hà Nội (theo <code>ctdlgt.js</code> của thầy):</b></p>
<pre><code>void moveDisk(int n, char a, char b, char c) {
  cnt++;
  if (n == 1) moveOne(a, c); // chuyển trực tiếp 1 đĩa từ a sang c
  else {
    moveDisk(n - 1, a, c, b); // dời n-1 đĩa từ a sang cọc trung gian b
    moveOne(a, c);            // dời đĩa lớn nhất từ a sang đích c
    moveDisk(n - 1, b, a, c); // dời n-1 đĩa từ b sang c
  }
}</code></pre>
<ul>
  <li>Số bước chuyển đĩa (<code>moveOne</code>): <b>T(n) = 2<sup>n</sup> − 1</b> (vd n=3 → 7; n=4 → 15; n=5 → 31).</li>
  <li>Số lần gọi hàm <code>moveDisk</code> (<code>cnt</code>, gồm cả <code>n = 1</code>): <b>C(n) = 2<sup>n</sup> − 1</b>? Khoan kiểm tra kỹ!
    <ul>
      <li><code>n = 1</code>: gọi <code>moveDisk</code> <b>1</b> lần.</li>
      <li><code>n = 2</code>: 1 + C(1) + C(1) = <b>3</b> lần.</li>
      <li><code>n = 3</code>: 1 + 3 + 3 = <b>7</b> lần.</li>
      <li><code>n = 4</code>: 1 + 7 + 7 = <b>15</b> lần!</li>
    </ul>
    → Chú ý sự khác biệt giữa <code>if (n == 1)</code> gọi <code>moveOne</code> (không đệ quy thêm) nên <code>cnt = 2<sup>n</sup> − 1</code>! Nếu đề dùng điều kiện dừng <code>if (n == 0) return;</code> thì số lần gọi hàm mới là <code>2<sup>n+1</sup> − 1</code>!</li>
</ul>
<p><b>2. Bài toán Mã đi tuần (Knight's Tour — Quay lui / Backtracking):</b></p>
<p>Từ ô <code>(i, j)</code>, thử 8 nước nhảy chữ L theo cặp mảng độ lệch:</p>
<pre><code>int row[] = { -1, -1,  1, 1, -2, -2,  2, 2 };
int col[] = { -2,  2, -2, 2, -1,  1, -1, 1 };</code></pre>
<p>Đánh dấu <code>cell.step = m</code> → đệ quy <code>tryMove(r, c, m + 1)</code>. Nếu nhánh đó đi vào ngõ cụt (trả về <code>false</code>) thì <b>hoàn tác</b> <code>cell.step = 0</code> (gọi là <i>backtrack</i>) rồi thử hướng kế tiếp.</p>`
          },
          {
            kind: 'pitfall',
            title: 'Bẫy đọc code đệ quy trên LMS',
            html: `<div class="warn">
<ul>
  <li><b>Vị trí lệnh <code>cout</code> so với lời gọi đệ quy:</b>
    <ul>
      <li><code>cout &lt;&lt; n; f(n - 1);</code> → in <b>trước</b> khi gọi sâu → thứ tự <b>giảm dần</b> (vd <code>3 2 1</code>).</li>
      <li><code>f(n - 1); cout &lt;&lt; n;</code> → in <b>sau</b> khi quay về → thứ tự <b>tăng dần</b> (vd <code>1 2 3</code>).</li>
    </ul>
  </li>
  <li><b>Biến đếm toàn cục (<code>count++</code>) với đệ quy nhánh đôi:</b> ví dụ <code>fib(5)</code> gọi <code>fib(3)</code> 2 lần, <code>fib(2)</code> 3 lần, tổng số lời gọi là <b>9</b> (với base case <code>n==1 || n==2</code>). Đừng nhầm <code>fib(5) = 5</code> với số lần gọi!</li>
  <li><b>Mọi bài đệ quy đều khử được bằng vòng lặp + Stack tự tạo</b> (vì bản thân hệ điều hành cũng dùng Call Stack).</li>
</ul>
</div>
<div class="must"><b>Chốt nhớ:</b> Base case ở <code>n == 1</code> thì Tháp Hà Nội gọi <code>moveDisk</code> đúng <code>2ⁿ − 1</code> lần và chuyển đĩa <code>2ⁿ − 1</code> lần. Lệnh nằm <b>sau</b> lời gọi đệ quy sẽ chạy theo thứ tự ngược lại!</div>`
          }
        ],
        deepQs: [
          {
            q: 'Tại sao Fibonacci đệ quy chậm hơn hẳn vòng lặp khi n = 45?',
            a: '<p>Đệ quy ngây thơ tính lặp đi lặp lại cùng một bài toán con theo cây nhị phân nên độ phức tạp <b>O(2ⁿ)</b> (n = 45 mất hàng tỉ lời gọi). Vòng lặp (khử đệ quy) chỉ tính mỗi <code>F(i)</code> đúng 1 lần nên chỉ tốn <b>O(n)</b> thời gian và <b>O(1)</b> bộ nhớ.</p>'
          },
          {
            q: 'Trong thuật toán Quay lui (Mã đi tuần), điều gì xảy ra nếu quên dòng cell.step = 0?',
            a: '<p>Ô đã thử sai sẽ mãi bị đánh dấu là "đã đi qua" nên các nhánh khác không thể đi vào ô đó nữa → thuật toán bỏ sót lời giải hợp lệ và báo không tìm thấy đường đi.</p>'
          }
        ],
        quiz: [
          {
            q: 'Hàm fibonacci(n) của thầy (F(1)=1, F(2)=1) trả về bao nhiêu khi n = 10?',
            options: ['34', '55', '89', '21'],
            answer: 1,
            why: 'Dãy: 1, 1, 2, 3, 5, 8, 13, 21, 34, 55 → F(10) = 55.'
          },
          {
            q: 'Tháp Hà Nội với n = 4 đĩa cần ít nhất bao nhiêu bước di chuyển đĩa (moveOne)?',
            options: ['7', '15', '16', '31'],
            answer: 1,
            why: 'Công thức 2ⁿ − 1: 2⁴ − 1 = 15 bước.'
          },
          {
            q: 'Hàm: void f(int n) { if (n==0) return; f(n-1); cout << n << " "; } Khi gọi f(4) sẽ in ra:',
            options: ['4 3 2 1', '1 2 3 4', '0 1 2 3 4', '4 3 2 1 0'],
            answer: 1,
            why: 'Lệnh cout nằm SAU lời gọi f(n-1) nên n=1 được in trước tiên khi Call Stack bắt đầu tháo ngược về.'
          },
          {
            q: 'Quân mã ở ô (i, j) trên bàn cờ có tối đa bao nhiêu nước nhảy hợp lệ trong 1 bước?',
            options: ['4', '6', '8', '12'],
            answer: 2,
            why: '8 cặp (row[k], col[k]): (±1, ±2) và (±2, ±1).'
          }
        ]
      },

      /* ==================== CHƯƠNG 6 ==================== */
      {
        id: 'et-06-sort',
        chapter: '6. Sắp xếp (Sorting)',
        short: '5 thuật toán Sắp xếp',
        title: 'Sắp xếp (Selection, Insertion, Bubble, Quick, Heap) đúng chuẩn code thầy',
        summary: 'Quy ước chính xác từng thuật toán trong file ctdlgt.js của thầy: chú ý BubbleSort quét từ PHẢI sang TRÁI, QuickSort chọn chốt v[l], HeapSort 0-indexed — kèm bảng chạy tay & Big-O.',
        sections: [
          {
            kind: 'table',
            title: 'Bảng tổng hợp 5 thuật toán sắp xếp ET2100',
            html: `<div class="table-wrap"><table>
  <thead><tr><th>Thuật toán</th><th>Tốt nhất</th><th>Trung bình</th><th>Xấu nhất</th><th>Bộ nhớ phụ</th><th>Ổn định?</th><th>Ý tưởng ngắn gọn</th></tr></thead>
  <tbody>
    <tr><td><b>Selection Sort</b> (Lựa chọn)</td><td>O(n²)</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>Không</td><td>Tìm min trong <code>[i..n-1]</code>, đổi chỗ về đầu <code>i</code></td></tr>
    <tr><td><b>Insertion Sort</b> (Chèn)</td><td>O(n)</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td><b>Có</b></td><td>Cầm <code>e = v[i]</code>, dịch các số lớn hơn sang phải rồi chèn vào</td></tr>
    <tr><td><b>Bubble Sort</b> (Nổi bọt)</td><td>O(n²)*</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td><b>Có</b></td><td>Trong code thầy: <code>j</code> từ <b>phải về <code>i+1</code></b>, nổi số <b>nhỏ nhất</b> về <code>i</code></td></tr>
    <tr><td><b>Quick Sort</b> (Nhanh)</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n²)</td><td>O(log n)</td><td>Không</td><td>Chốt <code>e = v[l]</code>, phân đoạn 2 phía rồi đệ quy</td></tr>
    <tr><td><b>Heap Sort</b> (Vun đống)</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n log n)</td><td>O(1)</td><td>Không</td><td>Dựng Max-Heap, đổi đỉnh <code>v[0]</code> xuống cuối <code>v[--n]</code> rồi vun lại</td></tr>
  </tbody>
</table></div>
<p class="text-xs opacity-80">*Nếu thêm cờ <code>swapped</code> dừng sớm khi mảng đã tăng dần thì BubbleSort tốt nhất là O(n).</p>`
          },
          {
            kind: 'procedure',
            title: '1. Selection, Insertion & Bubble Sort (đúng từng dòng ctdlgt.js)',
            html: `<p><b>Selection Sort (Lựa chọn):</b></p>
<pre><code>for (int i = 0; i &lt; n - 1; i++) {
  int m = i;
  for (int j = i + 1; j &lt; n; j++)
    if (v[j] &lt; v[m]) m = j;
  if (m != i) swap(v[m], v[i]);
}</code></pre>
<p><b>Insertion Sort (Chèn):</b></p>
<pre><code>for (int i = 1; i &lt; n; i++) {
  int e = v[i], j = i - 1;
  while (j &gt;= 0 &amp;&amp; v[j] &gt; e) {
    v[j + 1] = v[j];
    j--;
  }
  v[j + 1] = e;
}</code></pre>
<p><b>Bubble Sort (Nổi bọt — ⚠️ bản của thầy quét từ PHẢI sang TRÁI):</b></p>
<pre><code>for (int i = 0; i &lt; n - 1; i++) {
  for (int j = n - 1; j &gt; i; j--) {
    if (v[j] &lt; v[j - 1]) swap(v[j - 1], v[j]);
  }
}</code></pre>
<p>Sau mỗi vòng <code>i</code>, số <b>nhỏ nhất</b> chưa sắp xếp sẽ "nổi" lên vị trí <code>v[i]</code> (khác với sách hay đẩy số lớn nhất xuống cuối!).</p>`
          },
          {
            kind: 'procedure',
            title: '2. Quick Sort (phân đoạn) & Heap Sort (vun đống) — đúng ctdlgt.js',
            html: `<p><b>Quick Sort (chốt đầu <code>e = v[l]</code>):</b></p>
<pre><code>int part(int v[], int l, int u) {
  int e = v[l]; // chốt là phần tử ĐẦU đoạn
  int i = l + 1, j = u;
  while (j &gt;= i) {
    while (j &gt;= i &amp;&amp; v[i] &lt;= e) i++;
    while (j &gt;= i &amp;&amp; v[j] &gt; e)  j--;
    if (i &lt; j) { swap(v[i], v[j]); i++; j--; }
  }
  swap(v[j], v[l]); // đưa chốt về đúng vị trí j
  return j;
}</code></pre>
<p>Chạy tay <code>v = {6, 3, 9, 2, 7, 5, 8}</code>, <code>l=0, u=6</code>, <code>e=6</code>: <code>i</code> dừng ở <code>2</code> (9), <code>j</code> dừng ở <code>5</code> (5) → đổi được <code>{6,3,5,2,7,9,8}</code>, <code>i=3, j=4</code>. Tiếp: <code>i</code> dừng ở <code>4</code> (7), <code>j</code> dừng ở <code>3</code> (2). Vì <code>i &gt; j</code> nên dừng, đổi <code>v[3]</code> với <code>v[0]</code> → <b><code>{2, 3, 5, 6, 7, 9, 8}</code></b>, trả về <b><code>j = 3</code></b>.</p>
<p><b>Heap Sort (Max-Heap 0-indexed):</b> con trái = <code>2*i + 1</code>, con phải = <code>2*i + 2</code>.</p>
<pre><code>void buildheap(int v[], int i, int n) {
  int e = v[i], j = 2 * i + 1;
  while (j &lt; n) {
    int k = j + 1;
    if (k &lt; n &amp;&amp; v[j] &lt; v[k]) j = k; // chọn con LỚN HƠN
    if (v[j] &lt; e) break;             // cha &gt;= con lớn nhất thì dừng
    v[i] = v[j]; i = j; j = 2 * i + 1;
  }
  v[i] = e;
}
// Giai đoạn 1: vun từ n/2 - 1 xuống 0 (chuẩn)
// Giai đoạn 2: while (n &gt; 1) { swap(v[0], v[--n]); buildheap(v, 0, n); }</code></pre>`
          },
          {
            kind: 'pitfall',
            title: 'Bẫy cực nặng trong đề sắp xếp & bug nhỏ trong ctdlgt.js',
            html: `<div class="warn">
<ul>
  <li><b>BubbleSort của thầy quét <code>j</code> từ cuối về đầu</b> → sau vòng 1, <b>đầu mảng</b> chốt số nhỏ nhất (chứ không phải cuối mảng chốt số lớn nhất). Luôn đọc hướng chạy của <code>j</code> trong đề!</li>
  <li><b>Bug nhỏ trong <code>HeapSort</code> của <code>ctdlgt.js</code>:</b> vòng lặp đầu ghi <code>i &gt; 0</code> thay vì <code>i &gt;= 0</code> (bù lại trong <code>while(n &gt; 1)</code> thầy gọi <code>buildheap(v, 0, n)</code> trước khi swap nên vẫn ra kết quả đúng!).</li>
  <li><b>QuickSort xấu nhất O(n²):</b> xảy ra khi mảng đã tăng dần/giảm dần mà vẫn chọn chốt <code>v[l]</code> (1 bên luôn rỗng).</li>
  <li><b>Đếm số lần so sánh SelectionSort:</b> luôn luôn là <code>n(n-1)/2</code> bất kể mảng ban đầu có sắp sẵn hay chưa.</li>
</ul>
</div>
<div class="must"><b>Chốt nhớ:</b> Khi thi điền mảng sau vòng <code>k</code>: kiểm tra (1) chiều tăng/giảm, (2) vòng <code>j</code> đi từ đâu, (3) QuickSort dùng chốt nào (<code>v[l]</code>, <code>v[u]</code> hay <code>v[mid]</code>).</div>`
          }
        ],
        deepQs: [
          {
            q: 'Trong 5 thuật toán trên, thuật toán nào nhanh nhất nếu mảng đầu vào đã GẦN như được sắp xếp sẵn?',
            a: '<p><b>Insertion Sort</b> (Sắp xếp chèn) vì vòng lặp <code>while</code> bên trong gần như không chạy → thời gian tiến sát <b>O(n)</b>. Trong khi Selection Sort vẫn luôn O(n²) và QuickSort (chốt đầu) có thể tụt xuống O(n²).</p>'
          },
          {
            q: 'Vì sao Heap Sort có độ phức tạp xấu nhất O(n log n) tốt hơn QuickSort nhưng thực tế hay chậm hơn QuickSort?',
            a: '<p>Vì QuickSort truy cập bộ nhớ liên tiếp (thân thiện với CPU cache), còn Heap Sort nhảy cóc giữa chỉ số <code>i</code> và <code>2i+1</code> liên tục (nhiều cache miss) và số phép gán/so sánh hằng số lớn hơn.</p>'
          }
        ],
        quiz: [
          {
            q: 'Selection Sort trên mảng v = {29, 10, 14, 37, 13}. Sau 2 vòng ngoài (i = 0 và i = 1), mảng là:',
            options: ['10 13 14 37 29', '10 14 29 37 13', '10 13 14 29 37', '10 29 14 37 13'],
            answer: 0,
            why: 'i=0: min=10(idx1) đổi với 29 → 10 29 14 37 13. i=1: min=13(idx4) đổi với 29 → 10 13 14 37 29.'
          },
          {
            q: 'Thuật toán nào sau đây đảm bảo xấu nhất vẫn là O(n log n) và chỉ dùng bộ nhớ phụ O(1)?',
            options: ['Quick Sort', 'Heap Sort', 'Insertion Sort', 'Selection Sort'],
            answer: 1,
            why: 'Heap Sort luôn O(n log n) tại chỗ O(1). Quick Sort xấu nhất O(n²).'
          },
          {
            q: 'Bubble Sort trong code của thầy (j từ n-1 giảm về i+1, đổi nếu v[j] < v[j-1]) với v = {5, 1, 4, 2, 3}. Sau vòng i = 0 mảng là:',
            options: ['1 4 2 3 5', '1 5 4 2 3', '1 5 2 4 3', '1 2 3 4 5'],
            answer: 2,
            why: 'j=4: 3<2(K); j=3: 2<4(đổi)→5 1 2 4 3; j=2: 2<1(K); j=1: 1<5(đổi)→1 5 2 4 3.'
          },
          {
            q: 'Quick Sort chọn chốt v[l] (phần tử đầu) bị rơi vào trường hợp xấu nhất O(n²) khi:',
            options: ['Mảng có số phần tử lẻ', 'Mảng đã sắp xếp tăng dần hoặc giảm dần sẵn', 'Mảng chứa toàn số âm', 'Phần tử chốt ở giữa về giá trị'],
            answer: 1,
            why: 'Khi đã sắp sẵn, chốt v[l] luôn là nhỏ nhất hoặc lớn nhất nên mảng bị chia lệch cực đại (0 và n-1).'
          }
        ]
      },

      /* ==================== CHƯƠNG 7 ==================== */
      {
        id: 'et-07-search',
        chapter: '7. Tìm kiếm & Bảng băm',
        short: 'Tìm kiếm, BST, AVL, Hash',
        title: 'Tìm kiếm: Chia đôi (Binary Search), BST, Cây cân bằng AVL & Bảng băm',
        summary: 'Đúng 4 mục trong Chương 7 của thầy: tìm kiếm nhị phân O(log n), quy tắc con trái < gốc < con phải của BST, độ lệch chiều cao AVL <= 1 và nguyên lý hàm băm.',
        sections: [
          {
            kind: 'core',
            title: '7.1. Tìm kiếm chia đôi (Binary Search)',
            html: `<p><b>Điều kiện bắt buộc:</b> mảng phải được <b>sắp xếp tăng dần</b> (hoặc giảm dần). Giống lật từ điển: mở đúng giữa <code>mid</code>, thấy từ cần tìm nhỏ hơn thì bỏ luôn nửa phải, lớn hơn thì bỏ luôn nửa trái → mỗi bước giảm một nửa phạm vi → <b>O(log n)</b>.</p>
<pre><code>int binarySearch(int a[], int n, int x) {
  int l = 0, r = n - 1;
  while (l &lt;= r) {
    int mid = (l + r) / 2;
    if (a[mid] == x) return mid;
    if (a[mid] &lt; x) l = mid + 1;
    else            r = mid - 1;
  }
  return -1; // không tìm thấy
}</code></pre>
<p><b>Ví dụ trace:</b> <code>A = {2, 5, 8, 12, 16, 23, 38, 56, 72}</code>, tìm <code>x = 23</code>:</p>
<div class="table-wrap"><table class="et-trace">
  <thead><tr><th>Bước</th><th>l</th><th>r</th><th>mid</th><th>A[mid]</th><th>So với 23</th><th>Cập nhật</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>0</td><td>8</td><td>4</td><td>16</td><td>16 &lt; 23</td><td>l = 5</td></tr>
    <tr><td>2</td><td>5</td><td>8</td><td>6</td><td>38</td><td>38 &gt; 23</td><td>r = 5</td></tr>
    <tr><td>3</td><td>5</td><td>5</td><td>5</td><td>23</td><td>== 23</td><td><b>Trả về 5</b></td></tr>
  </tbody>
</table></div>`
          },
          {
            kind: 'core',
            title: '7.2. Cây nhị phân tìm kiếm (BST) & 7.3. Cây cân bằng (AVL)',
            html: `<p><b>BST (Binary Search Tree):</b> tại <b>mọi nút</b> luôn thỏa tính chất:</p>
<div class="callout"><b>Mọi khóa cây con trái &lt; khóa nút gốc &lt; mọi khóa cây con phải</b><br>
Hệ quả vàng: Duyệt giữa (<b>LNR</b>) trên BST luôn cho dãy giá trị <b>tăng dần</b>!</div>
<ul>
  <li><b>Tìm kiếm / Chèn BST:</b> đi từ gốc xuống; nhỏ hơn rẽ trái, lớn hơn rẽ phải; chạm <code>NULL</code> thì gắn nút mới. Trung bình <b>O(log n)</b>, xấu nhất khi cây lệch hẳn thành 1 đường thẳng (vd chèn dãy tăng dần <code>1, 2, 3, 4, 5</code>) → <b>O(n)</b>!</li>
  <li><b>Xóa nút BST (3 trường hợp):</b> (1) Nút lá → xóa thẳng; (2) Có 1 con → nối con thay thế; (3) Có 2 con → thay bằng <b>nhỏ nhất cây con phải</b> (hoặc lớn nhất cây con trái) rồi xóa nút thay thế đó.</li>
</ul>
<p><b>Cây cân bằng AVL:</b> là BST có <b>hệ số cân bằng</b> <code>BF = height(trái) − height(phải) ∈ {-1, 0, +1}</code> ở mọi nút (chênh lệch chiều cao hai cây con không lớn hơn 1). Khi chèn/xóa bị lệch (<code>|BF| = 2</code>), dùng <b>4 phép xoay</b>: LL (xoay phải), RR (xoay trái), LR (xoay trái rồi phải), RL (xoay phải rồi trái) → đảm bảo luôn <b>O(log n)</b>.</p>`
          },
          {
            kind: 'core',
            title: '7.4. Bảng băm (Hash Table)',
            html: `<p>Ý tưởng: thay vì tìm kiếm, dùng <b>hàm băm <code>h(k)</code></b> (hay gặp nhất: <code>h(k) = k % M</code>) biến thẳng khóa <code>k</code> thành <b>chỉ số ô trong mảng</b> → truy xuất trung bình <b>O(1)</b>.</p>
<p><b>Xử lý va chạm (Collision)</b> — khi 2 khóa khác nhau ra cùng chỉ số (vd <code>h(12) = h(19) = 5</code> khi <code>M = 7</code>):</p>
<ul>
  <li><b>Nối kết (Chaining):</b> đúng mô tả trong bài thầy — mỗi ô của mảng chứa một <b>danh sách liên kết</b> các phần tử cùng chỉ số băm.</li>
  <li><b>Địa chỉ mở (Open Addressing):</b> dò tuyến tính <code>(h(k) + i) % M</code> sang ô trống kế tiếp.</li>
</ul>`
          },
          {
            kind: 'pitfall',
            title: 'Bẫy Chương 7 hay gặp khi thi',
            html: `<div class="warn">
<ul>
  <li><b>Chèn dãy đã sắp xếp tăng dần vào BST thường</b> → cây suy biến thành DSLK lệch phải, tìm kiếm tụt từ <code>O(log n)</code> xuống <b><code>O(n)</code></b>. Muốn tránh phải dùng <b>AVL</b>!</li>
  <li><b>Nhầm <code>mid</code> với <code>A[mid]</code></b> khi trả lời đề LMS: kiểm tra kỹ đề hỏi <i>vị trí (chỉ số)</i> hay <i>giá trị</i>.</li>
  <li><b>BST phải kiểm tra TOÀN BỘ cây con</b> (không chỉ con trực tiếp!): một nút bên phải của con trái vẫn phải nhỏ hơn nút gốc!</li>
</ul>
</div>
<div class="must"><b>Chốt nhớ:</b> Binary Search → mảng phải sắp sẵn, <code>O(log n)</code>. BST → trái &lt; gốc &lt; phải, duyệt LNR ra tăng dần. AVL → <code>|h_L − h_R| ≤ 1</code>. Hash Table → <code>O(1)</code> trung bình, <code>O(n)</code> xấu nhất nếu va chạm hết vào 1 ô.</div>`
          }
        ],
        deepQs: [
          {
            q: 'Tại sao phải phát minh ra cây AVL trong khi đã có BST?',
            a: '<p>Vì BST không tự cân bằng: nếu dữ liệu đầu vào gần như tăng/giảm dần (rất hay gặp ngoài thực tế, vd ID tự tăng, thời gian), BST bị lệch như danh sách liên kết và thao tác mất <b>O(n)</b>. AVL tự xoay để giữ chiều cao luôn ≈ <code>log₂(n)</code> nên đảm bảo xấu nhất vẫn <b>O(log n)</b>.</p>'
          },
          {
            q: 'Điều gì quyết định hiệu năng của Bảng băm?',
            a: '<p>(1) Hàm băm <code>h(k)</code> phân bố khóa <b>đều</b> (thường chọn kích thước bảng <code>M</code> là số nguyên tố); (2) hệ số tải (load factor <code>α = n / M</code>) không quá cao; và (3) chiến lược xử lý va chạm hợp lý (Chaining hoặc Open Addressing).</p>'
          }
        ],
        quiz: [
          {
            q: 'Điều kiện tiên quyết để áp dụng Tìm kiếm chia đôi (Binary Search) là:',
            options: ['Mảng có độ dài chẵn', 'Mảng đã được sắp xếp theo thứ tự', 'Mảng không có số âm', 'Mảng lưu bằng danh sách liên kết'],
            answer: 1,
            why: 'Chỉ khi mảng đã sắp xếp (và hỗ trợ truy cập ngẫu nhiên), ta mới loại bỏ được 1 nửa mảng mỗi bước.'
          },
          {
            q: 'Khi duyệt BST theo thứ tự nào ta luôn thu được dãy khóa tăng dần?',
            options: ['NLR (tiền thứ tự)', 'LNR (trung thứ tự)', 'LRN (hậu thứ tự)', 'BFS (theo mức)'],
            answer: 1,
            why: 'Do tính chất trái < gốc < phải nên thăm hết trái → gốc → phải (LNR) sẽ ra thứ tự tăng dần.'
          },
          {
            q: 'Độ chênh lệch chiều cao tối đa giữa cây con trái và cây con phải tại mọi nút của cây AVL là:',
            options: ['0', '1', '2', 'log₂(n)'],
            answer: 1,
            why: 'Định nghĩa cây AVL: |height(left) - height(right)| <= 1 tại mọi nút.'
          },
          {
            q: 'Bảng băm có M = 7 ô, hàm băm h(k) = k % 7. Cặp khóa nào sau đây bị VA CHẠM (cùng chỉ số)?',
            options: ['10 và 18', '12 và 19', '5 và 13', '7 và 8'],
            answer: 1,
            why: '12 % 7 = 5 và 19 % 7 = 5 → va chạm tại ô số 5.'
          }
        ]
      },

      /* ==================== CHƯƠNG 8 ==================== */
      {
        id: 'et-08-tree',
        chapter: '8. Cây nhị phân (Tree)',
        short: 'Cây nhị phân & Duyệt cây',
        title: 'Cây nhị phân: Cây hoàn chỉnh, 3 phép duyệt (012/102/120) & ánh xạ mảng',
        summary: 'Quy ước cực kỳ dễ nhớ trong ctdlgt.js của thầy: mã duyệt 0=Nút, 1=Trái, 2=Phải; công thức cha-con 0-indexed (2i+1, 2i+2) và cách dựng cây từ mảng có nút rỗng 0.',
        sections: [
          {
            kind: 'core',
            title: '8.1. Khái niệm & Cây nhị phân hoàn chỉnh',
            html: `<p><span class="kw">Cây nhị phân</span> là cấu trúc phân cấp mà mỗi nút có <b>tối đa 2 con</b> (con trái và con phải).</p>
<ul>
  <li><b>Nút gốc (root):</b> nút trên cùng, không có cha.</li>
  <li><b>Nút lá (leaf):</b> nút không có con nào.</li>
  <li><b>Cây nhị phân hoàn chỉnh (theo bài thầy):</b> mọi nút đều có <b>0 hoặc 2 con</b> (không có nút nào chỉ có 1 con lẻ!).</li>
  <li><b>Cây nhị phân đầy đủ (Full/Complete khi ánh xạ mảng):</b> các tầng đều lấp kín, tầng cuối lấp từ trái sang phải.</li>
</ul>`
          },
          {
            kind: 'procedure',
            title: '8.2. Duyệt cây theo chiều sâu (quy ước 0-1-2 của thầy)',
            html: `<p>Trong hàm <code>TreeTraservel</code> của file <code>ctdlgt.js</code>, thầy mã hóa cực gọn: <b><code>0</code> = thăm Nút (N), <code>1</code> = đi Trái (L), <code>2</code> = đi Phải (R)</b>.</p>
<div class="et-diagram">         [1]
       /     \\
     [2]     [3]
    /   \\   /   \\
  [4]  [5] [6]  [7]</div>
<div class="table-wrap"><table>
  <thead><tr><th>Mã thầy</th><th>Tên gọi</th><th>Thứ tự</th><th>Kết quả trên cây trên</th></tr></thead>
  <tbody>
    <tr><td><code>"012"</code></td><td><b>NLR — Tiền thứ tự</b> (Pre-order)</td><td>Gốc → Trái → Phải</td><td><code>1 2 4 5 3 6 7</code></td></tr>
    <tr><td><code>"102"</code></td><td><b>LNR — Trung thứ tự</b> (In-order)</td><td>Trái → Gốc → Phải</td><td><code>4 2 5 1 6 3 7</code></td></tr>
    <tr><td><code>"120"</code></td><td><b>LRN — Hậu thứ tự</b> (Post-order)</td><td>Trái → Phải → Gốc</td><td><code>4 5 2 6 7 3 1</code></td></tr>
  </tbody>
</table></div>
<p><b>Mẹo đọc nhanh không bao giờ sai:</b> đi men viền bên ngoài cây theo chiều ngược kim đồng hồ bắt đầu từ gốc:</p>
<ul>
  <li><b>NLR (012):</b> đi ngang qua <b>bên trái</b> mỗi nút lần 1 thì ghi.</li>
  <li><b>LNR (102):</b> đi ngang qua <b>phía dưới</b> mỗi nút lần 2 thì ghi.</li>
  <li><b>LRN (120):</b> đi ngang qua <b>bên phải</b> mỗi nút lần 3 thì ghi.</li>
</ul>`
          },
          {
            kind: 'formula',
            title: '8.3. Biểu diễn cây nhị phân bằng mảng (0-indexed)',
            html: `<p>Theo <code>TreeAndArray</code> trong <code>ctdlgt.js</code> (mảng đánh chỉ số từ <code>0</code>, giá trị <code>0</code> nghĩa là <b>nút rỗng / NULL</b>):</p>
<div class="callout">
Với nút ở chỉ số <b>i</b> (bắt đầu từ 0):<br>
• Con trái: <b>2i + 1</b> &nbsp;|&nbsp; Con phải: <b>2i + 2</b> &nbsp;|&nbsp; Nút cha (i &gt; 0): <b>⌊(i − 1) / 2⌋</b>
</div>
<pre><code>// Đệ quy dựng cây từ mảng (0-indexed, '0' = rỗng)
Node* createFromArray(int v[], int n, int i) {
  if (i &gt;= n || v[i] == 0) return nullptr;
  Node* node = new Node(v[i]);
  node-&gt;left  = createFromArray(v, n, 2 * i + 1);
  node-&gt;right = createFromArray(v, n, 2 * i + 2);
  return node;
}</code></pre>
<p><b>Duyệt không đệ quy theo mức (BFS):</b> dùng <b>Queue</b> — <code>enqueue(root)</code>, lặp khi chưa rỗng: <code>dequeue</code> 1 nút, thăm nó, rồi đẩy <code>left</code> và <code>right</code> vào Queue (đúng hàm <code>nonRecursive()</code> trong <code>ctdlgt.js</code>).</p>`
          },
          {
            kind: 'pitfall',
            title: 'Bẫy chỉ số mảng cây nhị phân (0-indexed vs 1-indexed)',
            html: `<div class="warn">
<ul>
  <li><b>0-indexed (code thầy):</b> gốc ở <code>0</code> → con trái <code>2i + 1</code>, con phải <code>2i + 2</code>, cha <code>(i - 1) / 2</code>.</li>
  <li><b>1-indexed (một số giáo trình khác):</b> gốc ở <code>1</code> → con trái <code>2i</code>, con phải <code>2i + 1</code>, cha <code>i / 2</code>. <b>Luôn kiểm tra đề bắt đầu chỉ số mảng từ 0 hay 1!</b></li>
  <li><b>Dựng lại cây duy nhất:</b> cần biết cặp <code>(LNR + NLR)</code> hoặc <code>(LNR + LRN)</code>; chỉ riêng NLR + LRN thường KHÔNG xác định duy nhất một cây!</li>
</ul>
</div>
<div class="must"><b>Chốt nhớ:</b> <code>0</code>=N, <code>1</code>=L, <code>2</code>=R. <b>NLR</b> gốc đứng <b>đầu</b> kết quả, <b>LRN</b> gốc đứng <b>cuối</b> kết quả, <b>LNR</b> chia đôi cây con trái/phải quanh gốc!</div>`
          }
        ],
        deepQs: [
          {
            q: 'Cho NLR = [1, 2, 4, 5, 3] và LNR = [4, 2, 5, 1, 3]. Cách dựng lại cây?',
            a: '<p>Phần tử đầu của NLR là <b>1 → gốc</b>. Tìm <code>1</code> trong LNR: bên trái là <code>{4, 2, 5}</code> (cây con trái), bên phải là <code>{3}</code> (cây con phải). Đệ quy tương tự: trong <code>{2, 4, 5}</code> của NLR thì <code>2</code> là gốc trái → con trái <code>4</code>, con phải <code>5</code>.</p>'
          },
          {
            q: 'Trong biểu diễn cây nhị phân bằng mảng, khi nào sẽ bị lãng phí rất nhiều bộ nhớ?',
            a: '<p>Khi cây <b>lệch</b> (mất cân bằng): một cây lệch phải chỉ có <code>n</code> nút nhưng cần mảng kích thước tới <code>2ⁿ − 1</code> ô toàn số 0 (rỗng). Ánh xạ mảng chỉ hiệu quả cho cây gần đầy đủ (như Heap).</p>'
          }
        ],
        quiz: [
          {
            q: 'Với cây biểu diễn bằng mảng 0-indexed [50, 30, 70, 20, 40, 60, 80], con trái và con phải của nút có chỉ số i = 2 (giá trị 70) là:',
            options: ['20 và 40', '60 và 80', '40 và 60', '30 và 70'],
            answer: 1,
            why: 'Con trái ở chỉ số 2*2+1 = 5 (60); con phải ở chỉ số 2*2+2 = 6 (80).'
          },
          {
            q: 'Trên cây [1, 2, 3, 4, 5, 6, 7], phép duyệt mã "102" (LNR) của thầy cho kết quả:',
            options: ['1 2 4 5 3 6 7', '4 2 5 1 6 3 7', '4 5 2 6 7 3 1', '1 2 3 4 5 6 7'],
            answer: 1,
            why: 'LNR thăm trái trước: 4, 2, 5 → gốc 1 → phải: 6, 3, 7.'
          },
          {
            q: 'Để duyệt cây nhị phân theo từng mức (BFS / không đệ quy), ta dùng cấu trúc dữ liệu phụ nào?',
            options: ['Stack', 'Queue', 'Bảng băm', 'Đệ quy kép'],
            answer: 1,
            why: 'Queue đảm bảo nút ở mức trên vào trước được lấy ra thăm trước, đẩy các con mức dưới ra sau.'
          },
          {
            q: 'Trong phép duyệt LRN (mã "120"), nút gốc của cây luôn nằm ở vị trí nào trong dãy kết quả?',
            options: ['Đầu tiên', 'Chính giữa', 'Cuối cùng', 'Ngay sau nút lá đầu tiên'],
            answer: 2,
            why: 'LRN = Trái → Phải → Gốc nên nút gốc luôn được thăm cuối cùng.'
          }
        ]
      },

      /* ==================== CHƯƠNG 9 ==================== */
      {
        id: 'et-09-graph',
        chapter: '9. Đồ thị (Graph — nền tảng)',
        short: 'Đồ thị (BFS / DFS)',
        title: 'Đồ thị (Graph): Biểu diễn ma trận/danh sách kề & duyệt BFS/DFS',
        summary: 'Mục 9 trên web thầy hiện đang để trống — bài này tóm gọn kiến thức nền chuẩn ET2100 để bạn không bị bất ngờ nếu đề LMS hoặc tự luận hỏi tới.',
        sections: [
          {
            kind: 'core',
            title: 'Khái niệm & 2 cách biểu diễn đồ thị',
            html: `<p><span class="kw">Đồ thị G = (V, E)</span> gồm tập đỉnh <code>V</code> (như các ngã tư) và tập cạnh <code>E</code> (các con đường nối giữa chúng). Đồ thị có thể <b>vô hướng</b> (đi 2 chiều) hoặc <b>có hướng</b> (đường 1 chiều), có thể gắn thêm <b>trọng số</b> (độ dài/chi phí).</p>
<div class="table-wrap"><table>
  <thead><tr><th>Cách biểu diễn</th><th>Bộ nhớ</th><th>Kiểm tra cạnh (u, v)</th><th>Duyệt đỉnh kề của u</th><th>Phù hợp khi</th></tr></thead>
  <tbody>
    <tr><td><b>Ma trận kề</b> <code>A[n][n]</code></td><td><code>O(V²)</code></td><td><code>O(1)</code></td><td><code>O(V)</code></td><td>Đồ thị <b>dày</b> (nhiều cạnh)</td></tr>
    <tr><td><b>Danh sách kề</b> (mảng DSLK/vector)</td><td><code>O(V + E)</code></td><td><code>O(deg(u))</code></td><td><code>O(deg(u))</code></td><td>Đồ thị <b>thưa</b> (ít cạnh)</td></tr>
  </tbody>
</table></div>
<p><i>Liên hệ Chương 4 của thầy:</i> danh sách kề chính là ứng dụng trực tiếp của DSLK lưu tập các nút lân cận kề của một đỉnh!</p>`
          },
          {
            kind: 'procedure',
            title: 'Duyệt đồ thị: BFS (Queue) vs DFS (Stack / Đệ quy)',
            html: `<p>Khác với cây, đồ thị có thể có <b>chu trình</b> nên bắt buộc có mảng đánh dấu <code>visited[v]</code> để không đi lặp vô tận!</p>
<ul>
  <li><b>BFS (Duyệt theo chiều rộng):</b> dùng <b>Queue</b> → loang ra từng lớp (tìm được <b>đường đi ít cạnh nhất</b> trong đồ thị không trọng số). Độ phức tạp: <code>O(V + E)</code> (DS kề) / <code>O(V²)</code> (ma trận kề).</li>
  <li><b>DFS (Duyệt theo chiều sâu):</b> dùng <b>Stack hoặc đệ quy</b> → đi sâu tối đa một nhánh rồi quay lui (phát hiện chu trình, tìm thành phần liên thông). Độ phức tạp: <code>O(V + E)</code> / <code>O(V²)</code>.</li>
</ul>
<pre><code>// Khung BFS cơ bản (dùng danh sách kề)
visited[start] = true;
q.push(start);
while (!q.empty()) {
  int u = q.front(); q.pop();
  cout &lt;&lt; u &lt;&lt; " ";
  for (int v : adj[u]) {
    if (!visited[v]) {
      visited[v] = true; // đánh dấu NGAY KHI PUSH để tránh trùng!
      q.push(v);
    }
  }
}</code></pre>`
          },
          {
            kind: 'pitfall',
            title: 'Bẫy BFS / DFS & Lưu ý phạm vi chương',
            html: `<div class="warn">
<ul>
  <li><b>Quên <code>visited[v] = true</code> ngay lúc <code>push</code> vào Queue:</b> một đỉnh có thể bị đẩy vào Queue nhiều lần gây sai thứ tự và chậm chương trình.</li>
  <li><b>Cây chỉ là trường hợp đặc biệt của đồ thị</b> (đồ thị vô hướng, liên thông, không có chu trình; có đúng <code>V - 1</code> cạnh).</li>
  <li><b>Lưu ý:</b> trên trang <code>giangday.vst.pro.vn</code>, Chương 9 hiện chưa có bài giảng — bạn vẫn ưu tiên nắm vững Chương 1–8 trước khi đào sâu thêm Dijkstra / Prim / Kruskal.</li>
</ul>
</div>
<div class="must"><b>Chốt nhớ:</b> <b>BFS = Queue</b> (loang từng lớp, ít cạnh nhất). <b>DFS = Stack/Đệ quy</b> (đi sâu, quay lui). Luôn đánh dấu <code>visited</code>!</div>`
          }
        ],
        deepQs: [
          {
            q: 'Tại sao đồ thị thưa (V = 10.000 đỉnh, E = 20.000 cạnh) nên dùng danh sách kề thay vì ma trận kề?',
            a: '<p>Ma trận kề tốn <code>10.000 × 10.000 = 10⁸</code> ô (khoảng 400 MB với <code>int</code>) mà hầu hết là số 0. Danh sách kề chỉ tốn <code>O(V + E)</code> ≈ vài chục nghìn phần tử — tiết kiệm RAM gấp hàng nghìn lần và duyệt BFS/DFS nhanh hơn rất nhiều.</p>'
          },
          {
            q: 'Sự khác biệt cốt lõi khi duyệt BFS trên đồ thị so với BFS trên cây là gì?',
            a: '<p>Cây không có chu trình nên mỗi nút chỉ đi tới theo 1 đường duy nhất. Đồ thị có thể có chu trình và nhiều đường tới cùng 1 đỉnh nên bắt buộc phải duy trì mảng <code>visited[]</code>.</p>'
          }
        ],
        quiz: [
          {
            q: 'Trong ma trận kề của đồ thị vô hướng có n đỉnh, ma trận luôn có tính chất gì?',
            options: ['Ma trận tam giác trên', 'Ma trận đối xứng qua đường chéo chính', 'Chỉ chứa các số nguyên dương', 'Tổng mỗi hàng luôn bằng 1'],
            answer: 1,
            why: 'Đồ thị vô hướng: có cạnh (u, v) thì cũng có cạnh (v, u) nên A[u][v] == A[v][u].'
          },
          {
            q: 'Thuật toán BFS (duyệt theo chiều rộng) sử dụng cấu trúc dữ liệu nào?',
            options: ['Stack', 'Queue', 'Cây AVL', 'Bảng băm'],
            answer: 1,
            why: 'BFS dùng Queue (FIFO) để duyệt lần lượt theo từng lớp khoảng cách tính từ đỉnh xuất phát.'
          },
          {
            q: 'Một cây có V = 10 đỉnh thì luôn có đúng bao nhiêu cạnh?',
            options: ['8', '9', '10', '11'],
            answer: 1,
            why: 'Cây liên thông không chu trình luôn thỏa E = V - 1 = 9 cạnh.'
          },
          {
            q: 'Độ phức tạp bộ nhớ của danh sách kề cho đồ thị có hướng gồm V đỉnh, E cạnh là:',
            options: ['O(V)', 'O(E)', 'O(V + E)', 'O(V²)'],
            answer: 2,
            why: 'Cần mảng V con trỏ/list tương ứng V đỉnh, tổng số nút trên các danh sách là E → O(V + E).'
          }
        ]
      }
    ],

    /* ==================== FLASHCARDS (36 thẻ — 4 thẻ/chương) ==================== */
    flashcards: [
      { id: 'et-fc-01', lessonId: 'et-01-intro', front: '5 đặc điểm của giải thuật theo ET2100?', back: 'Minh bạch, Chính xác, Khách quan, Phổ dụng, Hữu hạn.' },
      { id: 'et-fc-02', lessonId: 'et-01-intro', front: 'Công thức tính địa chỉ phần tử thứ k của mảng?', back: '<b>L<sub>k</sub> = L<sub>b</sub> + (k − b) × c</b> (b: chỉ số đầu, c: kích thước 1 phần tử).' },
      { id: 'et-fc-03', lessonId: 'et-01-intro', front: 'Vòng ngoài <code>i *= 2</code>, vòng trong <code>j++</code> đến n có Big-O là?', back: '<b>O(n log n)</b> (số bước = n × log₂n).' },
      { id: 'et-fc-04', lessonId: 'et-01-intro', front: '3 kỹ thuật thiết kế thuật toán trong Chương 1?', back: 'Chia để trị (Divide &amp; Conquer), Tham lam (Greedy), Quy hoạch động (DP).' },

      { id: 'et-fc-05', lessonId: 'et-02-stack', front: 'Stack hoạt động theo nguyên tắc nào?', back: '<b>LIFO</b> (Last In, First Out) — vào sau ra trước.' },
      { id: 'et-fc-06', lessonId: 'et-02-stack', front: 'Với <code>EMPTY = -1</code>, viết 1 dòng lệnh push &amp; pop trong C?', back: 'Push: <code>s-&gt;data[++s-&gt;top] = v;</code><br>Pop: <code>return s-&gt;data[s-&gt;top--];</code>' },
      { id: 'et-fc-07', lessonId: 'et-02-stack', front: 'Bug <code>Peek()</code> trong file <code>stack.cpp</code> mẫu của thầy?', back: 'Thầy viết nhầm <code>data[top - 1]</code> thay vì <code>data[top]</code> (chỉ đúng ở <code>stack.c</code>).' },
      { id: 'et-fc-08', lessonId: 'et-02-stack', front: 'Mô phỏng Back/Forward trình duyệt dùng gì?', back: '<b>2 Stack</b> (backStack &amp; forwardStack). Mở trang mới thì xóa forwardStack.' },

      { id: 'et-fc-09', lessonId: 'et-03-queue', front: 'Queue hoạt động theo nguyên tắc nào?', back: '<b>FIFO</b> (First In, First Out) — vào trước ra trước.' },
      { id: 'et-fc-10', lessonId: 'et-03-queue', front: 'Hiện tượng "đầy giả" (False Full) ở Queue mảng tuyến tính?', back: 'Đã xóa bớt ở đầu (front tăng) nhưng <code>rear == MAX_SIZE - 1</code> nên không enqueue thêm được → sửa bằng <b>hàng đợi vòng</b> <code>% MAX_SIZE</code>.' },
      { id: 'et-fc-11', lessonId: 'et-03-queue', front: 'Công thức số phần tử Queue (khi không rỗng)?', back: '<b>Count = rear − front + 1</b>.' },
      { id: 'et-fc-12', lessonId: 'et-03-queue', front: 'Xếp hàng bệnh nhân Đỏ/Vàng/Xanh nên tổ chức thế nào?', back: 'Dùng <b>3 Queue riêng</b> theo 3 mức màu; luôn ưu tiên dequeue Đỏ → Vàng → Xanh (O(1)).' },

      { id: 'et-fc-13', lessonId: 'et-04-linkedlist', front: 'Thứ tự 2 dòng lệnh khi chèn nút p vào đầu DSLK (khác rỗng)?', back: '(1) <code>p-&gt;next = L-&gt;head;</code><br>(2) <code>L-&gt;head = p;</code> (không được đảo ngược!).' },
      { id: 'et-fc-14', lessonId: 'et-04-linkedlist', front: 'Thao tác nào O(n) ở DSLK đơn (có head+tail) nhưng O(1) ở DSLK đôi?', back: '<b>RemoveLast</b> (xóa nút cuối, vì DSLK đơn không có con trỏ <code>prev</code>).' },
      { id: 'et-fc-15', lessonId: 'et-04-linkedlist', front: 'Điều kiện dừng khi duyệt DSLK vòng?', back: 'Dùng <code>do { ... p = p-&gt;next; } while (p != head);</code> (KHÔNG dùng <code>p != NULL</code>).' },
      { id: 'et-fc-16', lessonId: 'et-04-linkedlist', front: 'Đổi số sang nhị phân bằng DSLK thì thêm số dư ở đầu hay cuối?', back: '<b>addFirst</b> (tự đảo ngược thứ tự bit để in từ head đến tail).' },

      { id: 'et-fc-17', lessonId: 'et-05-recursion', front: '2 thành phần bắt buộc của hàm đệ quy?', back: '1. Điều kiện dừng (Base case).<br>2. Bước gọi đệ quy tiến gần về điều kiện dừng.' },
      { id: 'et-fc-18', lessonId: 'et-05-recursion', front: 'Giá trị <code>fibonacci(10)</code> với F(1)=1, F(2)=1?', back: '<b>55</b> (dãy: 1, 1, 2, 3, 5, 8, 13, 21, 34, 55).' },
      { id: 'et-fc-19', lessonId: 'et-05-recursion', front: 'Số bước chuyển đĩa bài Tháp Hà Nội n đĩa?', back: '<b>2<sup>n</sup> − 1</b> (n=3 → 7, n=4 → 15, n=5 → 31).' },
      { id: 'et-fc-20', lessonId: 'et-05-recursion', front: 'Trong đệ quy, khác nhau giữa cout TRƯỚC và SAU lời gọi hàm?', back: 'Trước: in theo thứ tự đi vào (vd 3 2 1).<br>Sau: in theo thứ tự quay về (vd 1 2 3).' },

      { id: 'et-fc-21', lessonId: 'et-06-sort', front: 'BubbleSort trong <code>ctdlgt.js</code> của thầy quét chiều nào?', back: '<code>j</code> chạy từ <b>phải về trái</b> (<code>n-1</code> xuống <code>i+1</code>), đẩy phần tử <b>nhỏ nhất</b> lên vị trí <code>v[i]</code>.' },
      { id: 'et-fc-22', lessonId: 'et-06-sort', front: 'QuickSort trong <code>ctdlgt.js</code> chọn chốt ở đâu?', back: 'Chọn phần tử đầu đoạn <code>e = v[l]</code>; xong vòng lặp thì <code>swap(v[j], v[l])</code>.' },
      { id: 'et-fc-23', lessonId: 'et-06-sort', front: 'So sánh worst-case giữa QuickSort và HeapSort?', back: 'QuickSort xấu nhất <b>O(n²)</b>; HeapSort xấu nhất luôn <b>O(n log n)</b>, bộ nhớ phụ O(1).' },
      { id: 'et-fc-24', lessonId: 'et-06-sort', front: 'Thuật toán nào nhanh nhất O(n) khi mảng gần đã sắp sẵn?', back: '<b>Insertion Sort</b> (Sắp xếp chèn).' },

      { id: 'et-fc-25', lessonId: 'et-07-search', front: 'Điều kiện bắt buộc để chạy Tìm kiếm chia đôi?', back: 'Mảng phải được <b>sắp xếp tăng/giảm dần</b> và truy cập ngẫu nhiên được.' },
      { id: 'et-fc-26', lessonId: 'et-07-search', front: 'Tính chất cốt lõi của BST &amp; phép duyệt ra tăng dần?', back: 'Con trái &lt; Gốc &lt; Con phải; duyệt <b>LNR</b> luôn ra dãy tăng dần.' },
      { id: 'et-fc-27', lessonId: 'et-07-search', front: 'Điều kiện cân bằng của cây AVL?', back: 'Mọi nút đều có <code>|height(left) − height(right)| ≤ 1</code>.' },
      { id: 'et-fc-28', lessonId: 'et-07-search', front: '2 cách xử lý va chạm phổ biến trong Bảng băm?', back: 'Nối kết (<b>Chaining</b> — mỗi ô là 1 DSLK) và Địa chỉ mở (<b>Open Addressing</b> — dò ô trống kế tiếp).' },

      { id: 'et-fc-29', lessonId: 'et-08-tree', front: 'Mã duyệt <code>012</code>, <code>102</code>, <code>120</code> trong <code>ctdlgt.js</code> là gì?', back: '<code>0</code>=N, <code>1</code>=L, <code>2</code>=R → <b>012=NLR</b>, <b>102=LNR</b>, <b>120=LRN</b>.' },
      { id: 'et-fc-30', lessonId: 'et-08-tree', front: 'Công thức cha/con khi cây nhị phân lưu mảng 0-indexed?', back: 'Trái: <b>2i + 1</b> | Phải: <b>2i + 2</b> | Cha: <b>⌊(i − 1) / 2⌋</b>.' },
      { id: 'et-fc-31', lessonId: 'et-08-tree', front: 'Cây nhị phân hoàn chỉnh theo bài thầy có đặc điểm gì?', back: 'Mỗi nút có đúng <b>0 hoặc 2 con</b> (không có nút 1 con).' },
      { id: 'et-fc-32', lessonId: 'et-08-tree', front: 'Cặp thứ tự duyệt nào dựng lại được duy nhất 1 cây nhị phân?', back: '<b>LNR + NLR</b> hoặc <b>LNR + LRN</b> (bắt buộc phải có LNR!).' },

      { id: 'et-fc-33', lessonId: 'et-09-graph', front: 'BFS và DFS trên đồ thị lần lượt dùng cấu trúc gì?', back: '<b>BFS = Queue</b> (chiều rộng); <b>DFS = Stack/Đệ quy</b> (chiều sâu).' },
      { id: 'et-fc-34', lessonId: 'et-09-graph', front: 'Đồ thị thưa (ít cạnh) nên lưu bằng cách nào?', back: '<b>Danh sách kề</b> — chỉ tốn bộ nhớ <b>O(V + E)</b> thay vì <code>O(V²)</code>.' },
      { id: 'et-fc-35', lessonId: 'et-09-graph', front: 'Vì sao duyệt đồ thị bắt buộc có mảng <code>visited[]</code>?', back: 'Vì đồ thị có thể có <b>chu trình</b>; không đánh dấu sẽ lặp vô tận.' },
      { id: 'et-fc-36', lessonId: 'et-09-graph', front: 'Quan hệ giữa số đỉnh V và số cạnh E của 1 cây bất kỳ?', back: '<b>E = V − 1</b> (liên thông, vô hướng, không chu trình).' }
    ],

    /* ==================== 2 ĐỀ LUYỆN LMS TỰ CHẤM (20 câu) ==================== */
    exams: [
      {
        id: 'et-lms-01',
        title: 'Đề luyện LMS #1 — Trace Code C++ (Big-O, Mảng, Stack, Queue, DSLK, Đệ quy)',
        kind: 'mock',
        duration: 30,
        note: 'Mô phỏng format LMS (lms.vst.pro.vn): đọc code C++ / chạy tay rồi điền đúng kết quả in ra màn hình. Có tự chấm + lời giải từng bước.',
        questions: [
          {
            id: 'et1-q1',
            type: 'short',
            points: 1,
            prompt: `<p><b>Câu 1 (đúng format LMS).</b> Cho đoạn chương trình sau. Hãy cho biết giá trị của <code>count</code> và chuỗi kết quả <code>calcBigO()</code> in ra màn hình.</p>
<pre class="et-code"><code>const int N = 16;
const double logn = Math.log2(N); // 4
double O[] = { logn, N, N * logn, N * N, Math.pow(2, N) };
int count = 0;

string calcBigO() {
  string t[] = { "O(logN)", "O(N)", "O(NlogN)", "O(N^2)", "O(2^N)" };
  for (int i = 0; i &lt; 5; i++)
    if (count &lt; O[i] + 1) return t[i];
  return "NaN";
}

void F(int n) {
  for (int i = 1; i &lt; n; i *= 2)
    for (int j = 0; j &lt; n; j++)
      count++;
}

int main() {
  F(N);
  cout &lt;&lt; calcBigO() &lt;&lt; endl;
}</code></pre>`,
            parts: [
              { id: 'cnt', label: 'count =', kind: 'num', answer: 64, decimals: 0, tol: 0, points: 0.5 },
              { id: 'bigo', label: 'calcBigO() =', kind: 'text', answer: 'O(NlogN)', accept: ['O(NlogN)', 'O(nlogn)', 'O(N log N)', 'O(n log n)'], points: 0.5 }
            ],
            solution: `<ol><li><code>N = 16</code> → <code>logn = 4</code> → mảng ngưỡng <code>O[] = {4, 16, 64, 256, 65536}</code>.</li><li>Vòng ngoài <code>i = 1, 2, 4, 8</code> (chạy <b>4 lần</b>; <code>16 &lt; 16</code> sai nên dừng).</li><li>Mỗi lần vòng ngoài, vòng trong <code>j = 0..15</code> chạy <b>16 lần</b> → <code>count = 4 × 16 = 64</code>.</li><li>Duyệt <code>calcBigO()</code>: <code>64 &lt; 5</code> (S), <code>64 &lt; 17</code> (S), <code>64 &lt; 65</code> (<b>Đ</b>) → in ra <b><code>O(NlogN)</code></b>.</li></ol>`,
            explanation: 'Luôn kiểm tra biên nghiêm ngặt (<) hay không nghiêm ngặt (<=) của cả 2 vòng lặp trước khi nhân!'
          },
          {
            id: 'et1-q2',
            type: 'short',
            points: 1,
            prompt: `<p><b>Câu 2.</b> Một mảng số nguyên <code>A</code> có chỉ số bắt đầu <code>b = 2</code>, địa chỉ phần tử đầu tiên <code>L<sub>2</sub> = 1000</code>, kích thước mỗi phần tử <code>c = 4</code> byte. Hỏi địa chỉ <code>L<sub>7</sub></code> của phần tử <code>A[7]</code> bằng bao nhiêu?</p>`,
            parts: [
              { id: 'addr', label: 'L7 =', kind: 'num', answer: 1020, decimals: 0, tol: 0, points: 1 }
            ],
            solution: `<p><code>L<sub>k</sub> = L<sub>b</sub> + (k − b) × c = 1000 + (7 − 2) × 4 = 1000 + 20 = 1020</code>.</p>`,
            explanation: 'Đừng quên trừ chỉ số bắt đầu b = 2 (nhầm thành 1000 + 7×4 = 1028 là bẫy rất phổ biến).'
          },
          {
            id: 'et1-q3',
            type: 'short',
            points: 1,
            prompt: `<p><b>Câu 3.</b> Theo hàm <code>checkSum(v, s)</code> trong Chương 1 của thầy:</p>
<pre class="et-code"><code>int checkSum(int v[], int n, int s) {
  int count = 0;
  for (int i = 0; i &lt; n - 1; i++)
    for (int j = i + 1; j &lt; n; j++)
      if (v[i] + v[j] == s) ++count;
  return count;
}</code></pre>
<p>Cho <code>v = { 8, 7, 2, 5, 3, 1 }</code> (<code>n = 6</code>) và <code>s = 10</code>. Giá trị trả về là bao nhiêu?</p>`,
            parts: [
              { id: 'ret', label: 'return =', kind: 'num', answer: 2, decimals: 0, tol: 0, points: 1 }
            ],
            solution: `<p>Các cặp <code>(i &lt; j)</code> thỏa <code>v[i] + v[j] == 10</code>:</p><ul><li><code>i = 0, j = 2</code>: 8 + 2 = 10</li><li><code>i = 1, j = 4</code>: 7 + 3 = 10</li></ul><p>Tổng cộng: <b>2</b>.</p>`,
            explanation: 'Vì j bắt đầu từ i + 1 nên mỗi cặp chỉ xét 1 lần và không tự cộng v[i] + v[i] (như 5 + 5).'
          },
          {
            id: 'et1-q4',
            type: 'short',
            points: 1,
            prompt: `<p><b>Câu 4.</b> Một ngăn xếp (Stack) rỗng thực hiện chuỗi thao tác sau (viết liền các ký tự in ra, không dấu cách):</p>
<pre class="et-code"><code>Push('A'); Push('B'); cout &lt;&lt; Pop();
Push('C'); Push('D'); cout &lt;&lt; Pop();
Push('E'); cout &lt;&lt; Pop(); cout &lt;&lt; Pop();</code></pre>`,
            parts: [
              { id: 'out', label: 'Kết quả in =', kind: 'text', answer: 'BDEC', accept: ['BDEC', 'bdec'], points: 1 }
            ],
            solution: `<ol><li>[A, B] → Pop in <b>B</b> (còn [A])</li><li>[A, C, D] → Pop in <b>D</b> (còn [A, C])</li><li>[A, C, E] → Pop in <b>E</b> (còn [A, C])</li><li>Pop in <b>C</b> (còn [A])</li></ol><p>Chuỗi in: <b><code>BDEC</code></b>.</p>`,
            explanation: 'Kẻ trạng thái ngăn xếp sau mỗi lệnh giúp tránh nhầm vị trí C còn nằm lại dưới E.'
          },
          {
            id: 'et1-q5',
            type: 'short',
            points: 1,
            prompt: `<p><b>Câu 5.</b> Dùng Stack đổi số nguyên <code>x = 13</code> sang nhị phân (lặp khi <code>x &gt; 0</code>: <code>push(x % 2); x /= 2;</code>, sau đó pop hết và in liền nhau). Kết quả in ra màn hình là gì?</p>`,
            parts: [
              { id: 'bin', label: 'Nhị phân =', kind: 'text', answer: '1101', accept: ['1101'], points: 1 }
            ],
            solution: `<p>Push: <code>13%2=1</code>, <code>6%2=0</code>, <code>3%2=1</code>, <code>1%2=1</code> → Stack từ đáy lên đỉnh: <code>[1, 0, 1, 1]</code>. Pop lần lượt: <b><code>1101</code></b>.</p>`,
            explanation: 'Kiểm tra ngược: 1×8 + 1×4 + 0×2 + 1×1 = 13.'
          },
          {
            id: 'et1-q6',
            type: 'short',
            points: 1,
            prompt: `<p><b>Câu 6 (bẫy code mẫu stack.c vs stack.cpp của thầy).</b> Stack rỗng (<code>top = -1</code>), gọi <code>Push(10); Push(20); Push(30);</code>. Cho biết giá trị trả về của <code>data[top]</code> (đúng, <code>stack.c</code>) và <code>data[top - 1]</code> (bug trong <code>stack.cpp</code>).</p>`,
            parts: [
              { id: 'ok', label: 'data[top] =', kind: 'num', answer: 30, decimals: 0, tol: 0, points: 0.5 },
              { id: 'bug', label: 'data[top - 1] =', kind: 'num', answer: 20, decimals: 0, tol: 0, points: 0.5 }
            ],
            solution: `<p>Sau 3 lệnh Push: <code>data = {10, 20, 30}</code>, <code>top = 2</code>. Vậy <code>data[top] = data[2] = 30</code> và <code>data[top - 1] = data[1] = 20</code>.</p>`,
            explanation: 'Đọc kỹ đề kiểm tra xem hàm Peek() viết data[top] hay bị off-by-one data[top - 1]!'
          },
          {
            id: 'et1-q7',
            type: 'short',
            points: 1,
            prompt: `<p><b>Câu 7.</b> Cho Queue tuyến tính (<code>front = rear = -1</code> lúc đầu, đúng code <code>queue/create.cpp</code> của thầy). Thực hiện: <code>Enqueue(1); Enqueue(2); Enqueue(3); Dequeue(); Dequeue();</code>. Cho biết giá trị <code>front</code> hiện tại và kết quả nếu gọi thêm <code>Dequeue()</code> lần nữa.</p>`,
            parts: [
              { id: 'fr', label: 'front =', kind: 'num', answer: 2, decimals: 0, tol: 0, points: 0.5 },
              { id: 'nx', label: 'Dequeue tiếp =', kind: 'num', answer: 3, decimals: 0, tol: 0, points: 0.5 }
            ],
            solution: `<ol><li>Sau 3 Enqueue: <code>data = {1, 2, 3}</code>, <code>front = 0, rear = 2</code>.</li><li>Dequeue #1: trả 1, <code>front = 1</code>.</li><li>Dequeue #2: trả 2, <code>front = 2</code>.</li><li>Gọi tiếp Dequeue: trả <code>data[2] = 3</code>.</li></ol>`,
            explanation: 'Queue là FIFO nên 2 phần tử vào đầu (1, 2) ra trước; phần tử còn lại duy nhất là 3 ở chỉ số 2.'
          },
          {
            id: 'et1-q8',
            type: 'short',
            points: 1,
            prompt: `<p><b>Câu 8.</b> DSLK đơn rỗng. Thực hiện lần lượt: <code>AddFirst(2); AddLast(5); AddFirst(1); AddLast(8); RemoveFirst();</code>. Ghi các giá trị từ <code>head</code> đến <code>tail</code> (cách nhau 1 dấu cách).</p>`,
            parts: [
              { id: 'lst', label: 'Dãy head → tail =', kind: 'text', answer: '2 5 8', accept: ['2 5 8', '2,5,8', '2->5->8'], points: 1 }
            ],
            solution: `<p><code>[2]</code> → <code>[2, 5]</code> → <code>[1, 2, 5]</code> → <code>[1, 2, 5, 8]</code> → xóa đầu (1) → <b><code>2 5 8</code></b>.</p>`,
            explanation: 'Vẽ hộp nối mũi tên từng bước sẽ không bao giờ nhầm giữa AddFirst và AddLast.'
          },
          {
            id: 'et1-q9',
            type: 'short',
            points: 1,
            prompt: `<p><b>Câu 9 (câu hỏi trong Chương 5 của thầy).</b> Cho hàm:</p>
<pre class="et-code"><code>int fibonacci(int n) {
  if (n == 1 || n == 2) return 1;
  return fibonacci(n - 1) + fibonacci(n - 2);
}</code></pre>
<p>Cho biết kết quả in ra khi gọi <code>fibonacci(10)</code>.</p>`,
            parts: [
              { id: 'f10', label: 'fibonacci(10) =', kind: 'num', answer: 55, decimals: 0, tol: 0, points: 1 }
            ],
            solution: `<p>Dãy từ n = 1..10: <code>1, 1, 2, 3, 5, 8, 13, 21, 34, 55</code> → <code>fibonacci(10) = 55</code>.</p>`,
            explanation: 'Chú ý base case F(1)=1, F(2)=1 (một số đề khác bắt đầu F(0)=0, F(1)=1 cũng cho F(10)=55).'
          },
          {
            id: 'et1-q10',
            type: 'short',
            points: 1,
            prompt: `<p><b>Câu 10 (Tháp Hà Nội theo <code>ctdlgt.js</code>).</b> Hàm <code>moveDisk(n, a, b, c)</code> có <code>cnt++;</code> ở đầu hàm và điều kiện dừng <code>if (n == 1) moveOne(a, c);</code>. Với <code>n = 4</code> đĩa, cho biết số bước chuyển đĩa (<code>moveOne</code>) và tổng số lần gọi hàm (<code>cnt</code>).</p>`,
            parts: [
              { id: 'mv', label: 'Số lần moveOne =', kind: 'num', answer: 15, decimals: 0, tol: 0, points: 0.5 },
              { id: 'cnt', label: 'cnt =', kind: 'num', answer: 15, decimals: 0, tol: 0, points: 0.5 }
            ],
            solution: `<p>Cả hai đều tuân theo truy hồi <code>T(1) = 1</code>, <code>T(n) = 2·T(n-1) + 1</code> → <code>T(n) = 2<sup>n</sup> − 1</code>. Với <code>n = 4</code>: <code>2⁴ − 1 = 15</code>.</p>`,
            explanation: 'Nếu điều kiện dừng đổi thành if (n == 0) return; thì moveOne vẫn là 15 nhưng cnt sẽ là 31 (2⁵ − 1).'
          }
        ]
      },
      {
        id: 'et-lms-02',
        title: 'Đề luyện LMS #2 — Trace Code Sắp xếp, Tìm kiếm & Cây (đúng ctdlgt.js)',
        kind: 'mock',
        duration: 30,
        note: 'Toàn bộ thuật toán bám đúng quy ước code ctdlgt.js của thầy (BubbleSort quét phải sang trái, QuickSort chốt đầu v[l], Tree 0-indexed mã 012/102/120).',
        questions: [
          {
            id: 'et2-q1',
            type: 'short',
            points: 1,
            prompt: `<p><b>Câu 1 (Selection Sort).</b> Cho mảng <code>v = { 29, 10, 14, 37, 13 }</code>. Ghi mảng sau khi kết thúc 2 vòng ngoài (<code>i = 0</code> và <code>i = 1</code>), các số cách nhau 1 dấu cách.</p>`,
            parts: [
              { id: 'arr', label: 'Mảng sau i=1 =', kind: 'text', answer: '10 13 14 37 29', accept: ['10 13 14 37 29', '10,13,14,37,29'], points: 1 }
            ],
            solution: `<ul><li><code>i = 0</code>: min trong [0..4] là <code>10</code> (idx 1) → swap(0, 1) → <code>10 29 14 37 13</code></li><li><code>i = 1</code>: min trong [1..4] là <code>13</code> (idx 4) → swap(1, 4) → <b><code>10 13 14 37 29</code></b></li></ul>`,
            explanation: 'Selection Sort chỉ hoán đổi 1 lần duy nhất sau mỗi vòng lặp ngoài i.'
          },
          {
            id: 'et2-q2',
            type: 'short',
            points: 1,
            prompt: `<p><b>Câu 2 (Insertion Sort).</b> Cho mảng <code>v = { 7, 3, 5, 2, 6 }</code>. Ghi mảng ngay sau khi kết thúc vòng lặp <code>i = 3</code> (đã chèn <code>v[3] = 2</code>), cách nhau 1 dấu cách.</p>`,
            parts: [
              { id: 'arr', label: 'Mảng sau i=3 =', kind: 'text', answer: '2 3 5 7 6', accept: ['2 3 5 7 6', '2,3,5,7,6'], points: 1 }
            ],
            solution: `<ul><li><code>i = 1</code> (e=3): <code>3 7 5 2 6</code></li><li><code>i = 2</code> (e=5): <code>3 5 7 2 6</code></li><li><code>i = 3</code> (e=2): <b><code>2 3 5 7 6</code></b></li></ul>`,
            explanation: 'Sau vòng i, đoạn v[0..i] luôn đã sắp xếp tăng dần; đoạn sau i chưa đụng tới.'
          },
          {
            id: 'et2-q3',
            type: 'short',
            points: 1,
            prompt: `<p><b>Câu 3 (Bubble Sort — đúng chiều code thầy).</b> Với vòng trong <code>for (int j = n - 1; j &gt; i; j--) if (v[j] &lt; v[j - 1]) swap(v[j - 1], v[j]);</code> trên mảng <code>v = { 5, 1, 4, 2, 3 }</code>. Ghi mảng sau vòng ngoài <code>i = 0</code>.</p>`,
            parts: [
              { id: 'arr', label: 'Mảng sau i=0 =', kind: 'text', answer: '1 5 2 4 3', accept: ['1 5 2 4 3', '1,5,2,4,3'], points: 1 }
            ],
            solution: `<ul><li><code>j = 4</code>: 3 &lt; 2 (S) → <code>5 1 4 2 3</code></li><li><code>j = 3</code>: 2 &lt; 4 (Đ) → swap(2,3) → <code>5 1 2 4 3</code></li><li><code>j = 2</code>: 2 &lt; 1 (S) → <code>5 1 2 4 3</code></li><li><code>j = 1</code>: 1 &lt; 5 (Đ) → swap(0,1) → <b><code>1 5 2 4 3</code></b></li></ul>`,
            explanation: 'Chú ý code thầy đẩy phần tử nhỏ nhất lên đầu i, không phải đẩy số lớn nhất xuống cuối!'
          },
          {
            id: 'et2-q4',
            type: 'short',
            points: 1,
            prompt: `<p><b>Câu 4 (Quick Sort <code>part(v, 0, 6)</code> đúng ctdlgt.js).</b> Chốt <code>e = v[l]</code>, <code>i = l + 1</code> (tăng khi <code>v[i] &lt;= e</code>), <code>j = u</code> (giảm khi <code>v[j] &gt; e</code>), cuối cùng <code>swap(v[j], v[l])</code>. Cho <code>v = { 6, 3, 9, 2, 7, 5, 8 }</code>. Tìm chỉ số trả về <code>j</code> và mảng sau khi phân đoạn.</p>`,
            parts: [
              { id: 'jidx', label: 'j trả về =', kind: 'num', answer: 3, decimals: 0, tol: 0, points: 0.5 },
              { id: 'arr', label: 'Mảng sau part =', kind: 'text', answer: '2 3 5 6 7 9 8', accept: ['2 3 5 6 7 9 8', '2,3,5,6,7,9,8'], points: 0.5 }
            ],
            solution: `<ol><li><code>e = v[0] = 6, i = 1, j = 6</code>.</li><li><code>i</code> dừng tại <code>2</code> (9); <code>j</code> dừng tại <code>5</code> (5) → swap(2,5) → <code>6 3 5 2 7 9 8</code>; <code>i=3, j=4</code>.</li><li><code>i</code> dừng tại <code>4</code> (7); <code>j</code> dừng tại <code>3</code> (2). Vì <code>i &gt; j</code> → dừng.</li><li><code>swap(v[3], v[0])</code> → <b><code>2 3 5 6 7 9 8</code></b>, trả về <b><code>j = 3</code></b>.</li></ol>`,
            explanation: 'Kiểm tra sau phân đoạn: mọi số bên trái j=3 (2, 3, 5) đều <= 6, mọi số bên phải (7, 9, 8) đều > 6.'
          },
          {
            id: 'et2-q5',
            type: 'short',
            points: 1,
            prompt: `<p><b>Câu 5 (Heap Sort — Max-Heap 0-indexed).</b> Cho mảng <code>v = { 4, 10, 3, 5, 1 }</code> (<code>n = 5</code>). Sau khi thực hiện giai đoạn dựng Max-Heap (gọi <code>buildheap(v, i, n)</code> với <code>i = floor(n/2) - 1</code> giảm dần về <code>0</code>), mảng trở thành gì?</p>`,
            parts: [
              { id: 'arr', label: 'Max-Heap =', kind: 'text', answer: '10 5 3 4 1', accept: ['10 5 3 4 1', '10,5,3,4,1'], points: 1 }
            ],
            solution: `<ul><li><code>i = 1</code> (e=10, con 5 &amp; 1): 10 đã lớn hơn cả hai → giữ nguyên.</li><li><code>i = 0</code> (e=4, con 10 &amp; 3): kéo 10 lên idx 0, xét tiếp idx 1 (con 5 &amp; 1): kéo 5 lên idx 1, đặt 4 vào idx 3 → <b><code>10 5 3 4 1</code></b>.</li></ul>`,
            explanation: 'Nhớ công thức con trái 2i+1, con phải 2i+2 và luôn kéo con LỚN HƠN lên.'
          },
          {
            id: 'et2-q6',
            type: 'short',
            points: 1,
            prompt: `<p><b>Câu 6 (Tìm kiếm chia đôi).</b> Mảng tăng dần <code>A = { 2, 5, 8, 12, 16, 23, 38, 56, 72 }</code> (chỉ số <code>0..8</code>). Tìm <code>x = 23</code> với <code>mid = floor((l + r) / 2)</code>. Ghi chuỗi các giá trị <code>mid</code> đã kiểm tra (cách nhau dấu cách) và chỉ số tìm thấy.</p>`,
            parts: [
              { id: 'mids', label: 'Chuỗi mid =', kind: 'text', answer: '4 6 5', accept: ['4 6 5', '4,6,5'], points: 0.5 },
              { id: 'pos', label: 'Tìm thấy tại idx =', kind: 'num', answer: 5, decimals: 0, tol: 0, points: 0.5 }
            ],
            solution: `<ol><li><code>l=0, r=8 → mid=4</code> (A[4]=16 &lt; 23) → <code>l=5</code>.</li><li><code>l=5, r=8 → mid=6</code> (A[6]=38 &gt; 23) → <code>r=5</code>.</li><li><code>l=5, r=5 → mid=5</code> (A[5]=23) → tìm thấy tại <b>5</b>.</li></ol>`,
            explanation: 'Không được lấy r = mid hoặc l = mid (dễ lặp vô tận); phải là mid - 1 và mid + 1.'
          },
          {
            id: 'et2-q7',
            type: 'short',
            points: 1,
            prompt: `<p><b>Câu 7 (Cây nhị phân &amp; mảng 0-indexed).</b> Cho mảng <code>v = [50, 30, 70, 20, 40, 60, 80]</code>. Tìm <b>giá trị con trái</b> của nút chỉ số <code>i = 2</code> (70) và <b>giá trị nút cha</b> của nút chỉ số <code>i = 4</code> (40).</p>`,
            parts: [
              { id: 'left', label: 'Con trái của v[2] =', kind: 'num', answer: 60, decimals: 0, tol: 0, points: 0.5 },
              { id: 'parent', label: 'Cha của v[4] =', kind: 'num', answer: 30, decimals: 0, tol: 0, points: 0.5 }
            ],
            solution: `<ul><li>Con trái của <code>i = 2</code>: chỉ số <code>2×2 + 1 = 5</code> → <code>v[5] = 60</code>.</li><li>Cha của <code>i = 4</code>: chỉ số <code>floor((4 − 1)/2) = 1</code> → <code>v[1] = 30</code>.</li></ul>`,
            explanation: 'Đề 0-indexed dùng 2i+1/2i+2; tránh nhầm với 1-indexed (2i/2i+1).'
          },
          {
            id: 'et2-q8',
            type: 'short',
            points: 1,
            prompt: `<p><b>Câu 8 (Duyệt mã <code>"012"</code> — NLR).</b> Cho cây nhị phân từ mảng <code>[1, 2, 3, 4, 5, 6, 7]</code>. Ghi kết quả duyệt tiền thứ tự (NLR), cách nhau 1 dấu cách.</p>`,
            parts: [
              { id: 'nlr', label: 'NLR (012) =', kind: 'text', answer: '1 2 4 5 3 6 7', accept: ['1 2 4 5 3 6 7', '1,2,4,5,3,6,7'], points: 1 }
            ],
            solution: `<p>Thăm gốc <code>1</code> → cả cây con trái (<code>2, 4, 5</code>) → cả cây con phải (<code>3, 6, 7</code>) → <b><code>1 2 4 5 3 6 7</code></b>.</p>`,
            explanation: 'Nút gốc 1 luôn đứng ở vị trí đầu tiên.'
          },
          {
            id: 'et2-q9',
            type: 'short',
            points: 1,
            prompt: `<p><b>Câu 9 (Duyệt mã <code>"102"</code> — LNR &amp; <code>"120"</code> — LRN).</b> Vẫn cây <code>[1, 2, 3, 4, 5, 6, 7]</code>, ghi kết quả duyệt LNR và LRN.</p>`,
            parts: [
              { id: 'lnr', label: 'LNR (102) =', kind: 'text', answer: '4 2 5 1 6 3 7', accept: ['4 2 5 1 6 3 7', '4,2,5,1,6,3,7'], points: 0.5 },
              { id: 'lrn', label: 'LRN (120) =', kind: 'text', answer: '4 5 2 6 7 3 1', accept: ['4 5 2 6 7 3 1', '4,5,2,6,7,3,1'], points: 0.5 }
            ],
            solution: `<ul><li><b>LNR (102):</b> trái (<code>4 2 5</code>) → gốc (<code>1</code>) → phải (<code>6 3 7</code>) = <b><code>4 2 5 1 6 3 7</code></b>.</li><li><b>LRN (120):</b> trái (<code>4 5 2</code>) → phải (<code>6 7 3</code>) → gốc (<code>1</code>) = <b><code>4 5 2 6 7 3 1</code></b>.</li></ul>`,
            explanation: 'Mẹo: gốc luôn đứng đầu ở NLR, giữa 2 cây con ở LNR, và cuối cùng ở LRN.'
          },
          {
            id: 'et2-q10',
            type: 'short',
            points: 1,
            prompt: `<p><b>Câu 10 (BST &amp; Bảng băm).</b> Chèn lần lượt <code>50, 30, 70, 20, 40, 60</code> vào BST rỗng. Ghi kết quả duyệt <b>NLR</b> của BST thu được và giá trị hàm băm <code>h(50) = 50 % 7</code>.</p>`,
            parts: [
              { id: 'bst', label: 'NLR của BST =', kind: 'text', answer: '50 30 20 40 70 60', accept: ['50 30 20 40 70 60', '50,30,20,40,70,60'], points: 0.5 },
              { id: 'hash', label: 'h(50) =', kind: 'num', answer: 1, decimals: 0, tol: 0, points: 0.5 }
            ],
            solution: `<ul><li>BST: gốc <code>50</code>, trái <code>30</code> (con <code>20</code> và <code>40</code>), phải <code>70</code> (con trái <code>60</code>) → NLR: <b><code>50 30 20 40 70 60</code></b>.</li><li><code>50 = 7 × 7 + 1</code> → <code>h(50) = 50 % 7 = 1</code>.</li></ul>`,
            explanation: 'Lưu ý: LNR của BST luôn tăng dần (20 30 40 50 60 70), còn NLR cho thấy rõ cấu trúc cây.'
          }
        ]
      }
    ]
  };

  STUDY_DATA.subjects = STUDY_DATA.subjects.filter((s) => s && s.id !== 'et2100');
  STUDY_DATA.subjects.push(ET2100_SUBJECT);
})();
