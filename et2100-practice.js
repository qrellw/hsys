(function () {
  'use strict';

  const SID = 'et2100';
  const PER_GROUP = 25;
  const KEY_CUSTOM_EXAMS = 'onthi.v1.et2100CustomExams';
  const KEY_RETURN = 'et2100.returnToExam';
  const KEY_FOCUS_GROUP = 'et2100.focusGroup';
  const MAX_CUSTOM_EXAMS = 20;

  const LV_NAME = { 1: 'Cơ bản', 2: 'Chuẩn thi', 3: 'Nâng cao' };
  const levelOf = (no) => (no <= 8 ? 1 : no <= 18 ? 2 : 3);
  const pad2 = (n) => String(n).padStart(2, '0');
  const round2 = (x) => Math.round(x * 100) / 100;

  /* ============================== 1. SEEDED PRNG ============================== */
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const randInt = (rng, lo, hi) => lo + Math.floor(rng() * (hi - lo + 1));
  const pick = (rng, arr) => arr[Math.floor(rng() * arr.length)];
  function shuffle(rng, arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }
  function distinctInts(rng, count, lo, hi) {
    const pool = [];
    for (let x = lo; x <= hi; x++) pool.push(x);
    return shuffle(rng, pool).slice(0, count);
  }

  /* ============================== 2. 9 GROUPS METADATA ============================== */
  const GROUPS = [
    {
      id: 'BIGO',
      icon: '⏱️',
      name: 'Độ phức tạp Big-O & Địa chỉ mảng',
      plain: 'Độ phức tạp Big-O & Địa chỉ mảng',
      lessonId: 'et-01-intro',
      minutes: 4,
      src: 'Ch.1 · calcBigO, địa chỉ mảng 1D/2D, checkSum',
      patternSign: 'Thấy hàm <code>calcBigO()</code> có biến <code>count</code>, 1–2 vòng <code>for</code> (<code>i++</code>, <code>i+=2</code>, <code>i*=2</code>), công thức <code>L<sub>k</sub> = L<sub>b</sub> + (k − b)×c</code>, ma trận lưu theo hàng, hoặc hàm <code>checkSum(v, n, s)</code>. <b>Mẹo:</b> thay số <code>N</code> cụ thể rồi đếm từng vòng lặp trước khi tra bảng <code>O[]</code>.'
    },
    {
      id: 'STACK',
      icon: '📚',
      name: 'Ngăn xếp (Stack)',
      plain: 'Ngăn xếp (Stack)',
      lessonId: 'et-02-stack',
      minutes: 4,
      src: 'Ch.2 · LIFO, đổi cơ số, Peek bug, hậu tố',
      patternSign: 'Thấy <code>Push</code>/<code>Pop</code>/<code>Peek</code>, <code>top = -1</code>, đổi cơ số bằng số dư, hoặc biểu thức hậu tố (Postfix). <b>Mẹo:</b> nhớ <b>LIFO</b> (vào sau ra trước), luôn vẽ cột ngăn xếp từ đáy lên đỉnh; chú ý kiểm tra <code>data[top]</code> (đúng) vs <code>data[top - 1]</code> (bug trong <code>stack.cpp</code>).'
    },
    {
      id: 'QUEUE',
      icon: '🚶',
      name: 'Hàng đợi (Queue)',
      plain: 'Hàng đợi (Queue)',
      lessonId: 'et-03-queue',
      minutes: 4,
      src: 'Ch.3 · FIFO, Queue tuyến tính, đầy giả, Queue vòng',
      patternSign: 'Thấy <code>Enqueue</code>/<code>Dequeue</code>, hai chỉ số <code>front</code>/<code>rear</code>, điều kiện <code>rear == MAX - 1</code> (đầy giả) hoặc phép chia lấy dư <code>% CAP</code> (hàng đợi vòng). <b>Mẹo:</b> nhớ <b>FIFO</b>, số phần tử tuyến tính = <code>rear - front + 1</code>.'
    },
    {
      id: 'LIST',
      icon: '🔗',
      name: 'Danh sách liên kết (Linked List)',
      plain: 'Danh sách liên kết (Linked List)',
      lessonId: 'et-04-linkedlist',
      minutes: 4,
      src: 'Ch.4 · AddFirst/AddLast/RemoveFirst/RemoveLast, đổi nhị phân',
      patternSign: 'Thấy <code>head</code>, <code>tail</code>, <code>AddFirst</code>, <code>AddLast</code>, <code>RemoveFirst</code>, <code>RemoveLast</code> hoặc đổi cơ số bằng <code>AddFirst</code>. <b>Mẹo:</b> vẽ hộp + mũi tên sau từng lệnh; <code>AddFirst</code> đẩy lên đầu (đảo thứ tự), <code>AddLast</code> nối vào đuôi.'
    },
    {
      id: 'REC',
      icon: '🌀',
      name: 'Đệ quy & Khử đệ quy',
      plain: 'Đệ quy & Khử đệ quy',
      lessonId: 'et-05-recursion',
      minutes: 4,
      src: 'Ch.5 · cout trước/sau, Fibonacci, Tháp Hà Nội, GCD/lũy thừa',
      patternSign: 'Thấy hàm tự gọi chính nó, <code>fibonacci(n)</code>, <code>moveDisk</code> (Tháp Hà Nội), <code>cout</code> nằm trước/sau lời gọi đệ quy, hoặc <code>GCD</code>/tổng/lũy thừa. <b>Mẹo:</b> kiểm tra <b>điều kiện dừng</b> (<code>n==1</code> vs <code>n==0</code>) và vẽ cây lời gọi.'
    },
    {
      id: 'SORT',
      icon: '📶',
      name: 'Sắp xếp (Sorting — chuẩn ctdlgt.js)',
      plain: 'Sắp xếp (Sorting — chuẩn ctdlgt.js)',
      lessonId: 'et-06-sort',
      minutes: 5,
      src: 'Ch.6 · Selection, Insertion, Bubble (phải→trái), Quick part, Max-Heap',
      patternSign: 'Thấy yêu cầu ghi mảng sau 1–2 vòng ngoài hoặc phân đoạn <code>part(v, l, u)</code> / dựng Max-Heap. <b>Mẹo chuẩn ctdlgt.js:</b> <code>BubbleSort</code> quét <b>phải → trái</b> (đẩy min về <code>i</code>), <code>QuickSort</code> chọn chốt đầu <code>v[l]</code>, <code>HeapSort</code> là Max-Heap 0-indexed (<code>2i+1, 2i+2</code>).'
    },
    {
      id: 'SEARCH',
      icon: '🔍',
      name: 'Tìm kiếm, BST & Bảng băm',
      plain: 'Tìm kiếm, BST & Bảng băm',
      lessonId: 'et-07-search',
      minutes: 5,
      src: 'Ch.7 · Binary Search, BST, bảng băm dò tuyến tính',
      patternSign: 'Thấy mảng tăng dần tìm <code>x</code> (<code>mid = floor((l+r)/2)</code>), chèn khóa vào <b>BST</b> (trái &lt; gốc &lt; phải), hoặc hàm băm <code>h(k) = k % M</code> với dò tuyến tính. <b>Mẹo:</b> BST duyệt <b>LNR</b> luôn tăng dần; nhị phân không thấy trả <code>-1</code>.'
    },
    {
      id: 'TREE',
      icon: '🌳',
      name: 'Cây nhị phân (Tree)',
      plain: 'Cây nhị phân (Tree)',
      lessonId: 'et-08-tree',
      minutes: 5,
      src: 'Ch.8 · Mảng 0-indexed, duyệt 012/102/120/BFS, dựng lại cây',
      patternSign: 'Thấy mảng cây nhị phân 0-indexed (<code>0</code> = nút rỗng), mã duyệt <code>012</code> (NLR), <code>102</code> (LNR), <code>120</code> (LRN), BFS theo mức, hoặc cho cặp LNR+NLR tìm LRN. <b>Mẹo:</b> gốc ở <b>đầu NLR</b>, <b>cuối LRN</b>, chia đôi trái/phải trong <b>LNR</b>.'
    },
    {
      id: 'GRAPH',
      icon: '🕸️',
      name: 'Đồ thị (Graph)',
      plain: 'Đồ thị (Graph)',
      lessonId: 'et-09-graph',
      minutes: 5,
      src: 'Ch.9 · Ma trận/DS kề, BFS (Queue), DFS (Đệ quy), kiểm tra cây',
      patternSign: 'Thấy ma trận kề đối xứng hoặc danh sách kề, yêu cầu duyệt <b>BFS</b>/<b>DFS</b> từ đỉnh <code>s</code> (ưu tiên đỉnh nhỏ trước), đếm cạnh/bậc, hoặc kiểm tra đồ thị có phải cây không. <b>Mẹo:</b> cây vô hướng ↔ liên thông và <code>E = V − 1</code>.'
    }
  ];

  const GROUP_MAP = {};
  GROUPS.forEach((g, idx) => { g.index = idx; GROUP_MAP[g.id] = g; });

  /* ============================== 3. HELPERS FOR PARTS & TEXT ============================== */
  function bigOAccepts(label) {
    const map = {
      'O(1)': ['O(1)'],
      'O(logN)': ['O(logN)', 'O(log N)', 'O(log2N)', 'O(log2 N)', 'O(log_2(N))', 'O(log2(N))'],
      'O(N)': ['O(N)', 'O(n)'],
      'O(NlogN)': ['O(NlogN)', 'O(N log N)', 'O(N*logN)', 'O(nlogn)'],
      'O(N^2)': ['O(N^2)', 'O(N2)', 'O(n^2)', 'O(n2)', 'O(N*N)', 'O(n*n)'],
      'O(2^N)': ['O(2^N)', 'O(2N)', 'O(2^n)', 'O(2n)']
    };
    return map[label] || [label];
  }

  function calcBigOFromTable(count, N) {
    const logn = Math.log2(N);
    const O = [logn, N, N * logn, N * N, Math.pow(2, N)];
    const t = ['O(logN)', 'O(N)', 'O(NlogN)', 'O(N^2)', 'O(2^N)'];
    for (let i = 0; i < 5; i++) {
      if (count < O[i] + 1) return t[i];
    }
    return 'NaN';
  }

  function seqAccepts(arr, sepArrow) {
    const sp = arr.join(' ');
    const list = [sp, arr.join(','), arr.join(', ')];
    if (sepArrow) list.push(arr.join('->'));
    return list;
  }

  function numPart(id, label, answer, points, meta) {
    return Object.assign({ id, label, kind: 'num', answer, decimals: 0, tol: 0, points }, meta ? { _meta: meta } : {});
  }
  function textPart(id, label, answer, accept, points, meta) {
    return Object.assign({ id, label, kind: 'text', answer, accept: accept || [answer], points }, meta ? { _meta: meta } : {});
  }
  function choicePart(id, label, options, answer, points, meta) {
    return Object.assign({ id, label, kind: 'choice', options, answer, points }, meta ? { _meta: meta } : {});
  }

  function distributePoints(parts, total) {
    const n = parts.length;
    if (!n) return parts;
    const base = Math.floor((total / n) * 100) / 100;
    let used = 0;
    for (let i = 0; i < n; i++) {
      if (i < n - 1) {
        parts[i].points = base;
        used = round2(used + base);
      } else {
        parts[i].points = round2(total - used);
      }
    }
    return parts;
  }

  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normTxtLocal(s) {
    return String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  function parseNumLocal(v) {
    let s = String(v == null ? '' : v).trim().replace(/\s+/g, '').replace(/[−–]/g, '-');
    if (!s) return NaN;
    s = s.replace(/(?:[x×*·])10\^?\(?([-+]?\d+)\)?$/i, 'e$1');
    if (s.includes(',') && s.includes('.')) s = s.replace(/,/g, '');
    else s = s.replace(/,/g, '.');
    return Number(s);
  }

  /* ============================== 4. EXACT VST ALGORITHM HELPERS ============================== */
  function selectionSortPass(arr, targetPass) {
    const v = arr.slice();
    const steps = [];
    for (let i = 0; i < v.length - 1; i++) {
      let m = i;
      for (let j = i + 1; j < v.length; j++) {
        if (v[j] < v[m]) m = j;
      }
      const before = v.slice();
      if (m !== i) {
        const tmp = v[m]; v[m] = v[i]; v[i] = tmp;
        steps.push(`<code>i = ${i}</code>: min trong [${i}..${v.length - 1}] là <code>${before[m]}</code> (idx ${m}) → swap(${i}, ${m}) → <code>${v.join(' ')}</code>`);
      } else {
        steps.push(`<code>i = ${i}</code>: min trong [${i}..${v.length - 1}] đã ở đúng vị trí <code>${v[i]}</code> (m == i) → giữ nguyên <code>${v.join(' ')}</code>`);
      }
      if (i === targetPass) break;
    }
    return { result: v, steps };
  }

  function insertionSortPass(arr, targetPass) {
    const v = arr.slice();
    const steps = [];
    for (let i = 1; i < v.length; i++) {
      const e = v[i];
      let j = i - 1;
      let shifts = 0;
      while (j >= 0 && v[j] > e) {
        v[j + 1] = v[j];
        j--;
        shifts++;
      }
      v[j + 1] = e;
      steps.push(`<code>i = ${i}</code> (chèn <code>e = ${e}</code>, dịch phải ${shifts} ô → đặt tại idx ${j + 1}): <code>${v.join(' ')}</code>`);
      if (i === targetPass) break;
    }
    return { result: v, steps };
  }

  // Exact ctdlgt.js BubbleSort: right-to-left bubbles min to v[i]
  function bubbleSortVST(arr, targetPass) {
    const v = arr.slice();
    const n = v.length;
    const steps = [];
    for (let i = 0; i < n - 1; i++) {
      const inner = [];
      for (let j = n - 1; j > i; j--) {
        if (v[j] < v[j - 1]) {
          const a = v[j], b = v[j - 1];
          const tmp = v[j - 1]; v[j - 1] = v[j]; v[j] = tmp;
          inner.push(`j=${j}: ${a}&lt;${b} (đổi) → [${v.join(' ')}]`);
        } else {
          inner.push(`j=${j}: ${v[j]}&lt;${v[j - 1]} (K)`);
        }
      }
      steps.push(`<b>i = ${i}:</b> ` + inner.join('; '));
      if (i === targetPass) break;
    }
    return { result: v, steps };
  }

  // Standard WRONG direction (left-to-right) for trap detection
  function bubbleSortLTR(arr, targetPass) {
    const v = arr.slice();
    const n = v.length;
    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - 1 - i; j++) {
        if (v[j] > v[j + 1]) {
          const tmp = v[j]; v[j] = v[j + 1]; v[j + 1] = tmp;
        }
      }
      if (i === targetPass) break;
    }
    return v;
  }

  // Exact ctdlgt.js QuickSort.part(v, l, u)
  function quickPartVST(arr, l, u) {
    const v = arr.slice();
    const e = v[l];
    let i = l + 1;
    let j = u;
    const steps = [`Khởi tạo: chốt <code>e = v[${l}] = ${e}</code>, <code>i = ${i}</code>, <code>j = ${j}</code>.`];
    while (j >= i) {
      while (j >= i && v[i] <= e) i++;
      while (j >= i && v[j] > e) j--;
      if (i < j) {
        const vi = v[i], vj = v[j];
        const tmp = v[i]; v[i] = v[j]; v[j] = tmp;
        steps.push(`<code>i=${i}</code> (${vi} &gt; ${e}), <code>j=${j}</code> (${vj} &le; ${e}) → swap(${i}, ${j}) → <code>${v.join(' ')}</code>; tăng <code>i=${i + 1}</code>, giảm <code>j=${j - 1}</code>.`);
        i++; j--;
      } else {
        steps.push(`Dừng vòng lặp khi <code>i=${i}</code>, <code>j=${j}</code> (<code>i &gt; j</code>).`);
      }
    }
    const tmp = v[j]; v[j] = v[l]; v[l] = tmp;
    steps.push(`Cuối hàm: <code>swap(v[${j}], v[${l}])</code> → <code>${v.join(' ')}</code>, trả về <code>j = ${j}</code>.`);
    return { result: v, j, steps };
  }

  // Exact ctdlgt.js HeapSort buildheap(v, i, n) (0-indexed Max-Heap)
  function buildheapVST(v, i, n, log) {
    const e = v[i];
    const startI = i;
    let j = 2 * i + 1;
    const moves = [];
    while (j < n) {
      if (j + 1 < n && v[j] < v[j + 1]) j = j + 1;
      if (v[j] < e) break;
      moves.push(`kéo v[${j}]=${v[j]} lên idx ${i}`);
      v[i] = v[j];
      i = j;
      j = 2 * i + 1;
    }
    v[i] = e;
    if (log) {
      log.push(moves.length
        ? `<code>buildheap(i=${startI}, n=${n})</code> (e=${e}): ${moves.join(', ')}, đặt ${e} vào idx ${i} → <code>${v.join(' ')}</code>`
        : `<code>buildheap(i=${startI}, n=${n})</code> (e=${e}): đã thỏa Max-Heap → giữ nguyên`);
    }
  }

  function makeMaxHeapVST(arr) {
    const v = arr.slice();
    const n = v.length;
    const steps = [];
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
      buildheapVST(v, i, n, steps);
    }
    return { result: v, steps };
  }

  function makeMinHeap0(arr) {
    const v = arr.slice();
    const n = v.length;
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
      let cur = i;
      const e = v[cur];
      let j = 2 * cur + 1;
      while (j < n) {
        if (j + 1 < n && v[j + 1] < v[j]) j++;
        if (v[j] > e) break;
        v[cur] = v[j];
        cur = j;
        j = 2 * cur + 1;
      }
      v[cur] = e;
    }
    return v;
  }

  function binarySearchTrace(arr, x) {
    let l = 0, r = arr.length - 1;
    const mids = [];
    const steps = [];
    let found = -1;
    while (l <= r) {
      const mid = Math.floor((l + r) / 2);
      mids.push(mid);
      if (arr[mid] === x) {
        steps.push(`<code>l=${l}, r=${r} → mid=${mid}</code> (A[${mid}]=${arr[mid]} == ${x}) → tìm thấy tại <b>${mid}</b>.`);
        found = mid;
        break;
      } else if (arr[mid] < x) {
        steps.push(`<code>l=${l}, r=${r} → mid=${mid}</code> (A[${mid}]=${arr[mid]} &lt; ${x}) → <code>l = ${mid + 1}</code>.`);
        l = mid + 1;
      } else {
        steps.push(`<code>l=${l}, r=${r} → mid=${mid}</code> (A[${mid}]=${arr[mid]} &gt; ${x}) → <code>r = ${mid - 1}</code>.`);
        r = mid - 1;
      }
    }
    if (found === -1) steps.push(`Vì <code>l=${l} &gt; r=${r}</code> → dừng, không tìm thấy, trả về <b>-1</b>.`);
    return { mids, found, steps };
  }

  function bstInsertAll(keys) {
    let root = null;
    const steps = [];
    function insert(node, k, path) {
      if (!node) {
        steps.push(`Chèn <code>${k}</code>: ${path.length ? path.join(' → ') : 'làm gốc'}.`);
        return { v: k, l: null, r: null };
      }
      if (k < node.v) {
        path.push(`${k}&lt;${node.v} (trái)`);
        node.l = insert(node.l, k, path);
      } else {
        path.push(`${k}&gt;${node.v} (phải)`);
        node.r = insert(node.r, k, path);
      }
      return node;
    }
    keys.forEach((k) => { root = insert(root, k, []); });
    return { root, steps };
  }

  function treeTraverseObj(node, code) {
    const out = [];
    (function go(n) {
      if (!n) return;
      for (const ch of code) {
        if (ch === '0') out.push(n.v);
        else if (ch === '1') go(n.l);
        else if (ch === '2') go(n.r);
      }
    })(node);
    return out;
  }

  function treeHeight(node) {
    if (!node) return 0;
    return 1 + Math.max(treeHeight(node.l), treeHeight(node.r));
  }

  function treeLeafCount(node) {
    if (!node) return 0;
    if (!node.l && !node.r) return 1;
    return treeLeafCount(node.l) + treeLeafCount(node.r);
  }

  function treeArrayTraverse(arr, code) {
    const out = [];
    const n = arr.length;
    (function go(i) {
      if (i >= n || arr[i] === 0) return;
      for (const ch of code) {
        if (ch === '0') out.push(arr[i]);
        else if (ch === '1') go(2 * i + 1);
        else if (ch === '2') go(2 * i + 2);
      }
    })(0);
    return out;
  }

  function treeArrayBFS(arr) {
    if (!arr.length || arr[0] === 0) return [];
    const out = [];
    const q = [0];
    while (q.length) {
      const i = q.shift();
      if (i >= arr.length || arr[i] === 0) continue;
      out.push(arr[i]);
      if (2 * i + 1 < arr.length && arr[2 * i + 1] !== 0) q.push(2 * i + 1);
      if (2 * i + 2 < arr.length && arr[2 * i + 2] !== 0) q.push(2 * i + 2);
    }
    return out;
  }

  function reconstructLRN(nlr, lnr) {
    if (!nlr.length) return [];
    const root = nlr[0];
    const idx = lnr.indexOf(root);
    const leftLnr = lnr.slice(0, idx);
    const rightLnr = lnr.slice(idx + 1);
    const leftNlr = nlr.slice(1, 1 + leftLnr.length);
    const rightNlr = nlr.slice(1 + leftLnr.length);
    return reconstructLRN(leftNlr, leftLnr).concat(reconstructLRN(rightNlr, rightLnr), [root]);
  }

  function evalPostfix(tokens) {
    const st = [];
    const steps = [];
    for (const tok of tokens) {
      if (/^\d+$/.test(tok)) {
        const val = Number(tok);
        st.push(val);
        steps.push(`Đọc số <code>${val}</code> → push → stack: [${st.join(', ')}]`);
      } else {
        const b = st.pop();
        const a = st.pop();
        let res = 0;
        if (tok === '+') res = a + b;
        else if (tok === '-') res = a - b;
        else if (tok === '*') res = a * b;
        st.push(res);
        steps.push(`Gặp toán tử <code>${tok}</code>: pop <code>b=${b}</code>, pop <code>a=${a}</code> → tính <code>${a} ${tok} ${b} = ${res}</code> → push → stack: [${st.join(', ')}]`);
      }
    }
    return { value: st[0], steps };
  }

  function buildUndirectedGraph(rng, V, forceTree) {
    const adj = Array.from({ length: V }, () => []);
    const edges = [];
    const hasEdge = (u, v) => adj[u].includes(v);
    const addEdge = (u, v) => {
      if (u === v || hasEdge(u, v)) return false;
      adj[u].push(v);
      adj[v].push(u);
      edges.push([Math.min(u, v), Math.max(u, v)]);
      return true;
    };
    if (forceTree === true) {
      for (let v = 1; v < V; v++) {
        const p = randInt(rng, 0, v - 1);
        addEdge(p, v);
      }
    } else if (forceTree === 'cycle') {
      for (let v = 1; v < V; v++) addEdge(randInt(rng, 0, v - 1), v);
      let tries = 0;
      while (tries++ < 25) {
        const u = randInt(rng, 0, V - 1), v = randInt(rng, 0, V - 1);
        if (addEdge(u, v)) break;
      }
    } else if (forceTree === 'disconnected') {
      const split = Math.max(2, Math.floor(V / 2));
      for (let v = 1; v < split; v++) addEdge(randInt(rng, 0, v - 1), v);
      for (let v = split + 1; v < V; v++) addEdge(randInt(rng, split, v - 1), v);
      // Optionally add extra edges within component to sometimes make E == V - 1 yet disconnected!
      if (split >= 3 && rng() < 0.7) {
        for (let a = 0; a < split; a++) {
          for (let b = a + 1; b < split; b++) {
            if (!hasEdge(a, b)) { addEdge(a, b); a = split; break; }
          }
        }
      }
    } else {
      // Connected general graph with 1..3 extra edges
      for (let v = 1; v < V; v++) addEdge(randInt(rng, 0, v - 1), v);
      const extra = randInt(rng, 1, Math.min(3, V - 1));
      let added = 0, tries = 0;
      while (added < extra && tries++ < 40) {
        if (addEdge(randInt(rng, 0, V - 1), randInt(rng, 0, V - 1))) added++;
      }
    }
    adj.forEach((l) => l.sort((a, b) => a - b));
    return { V, adj, edges };
  }

  function graphIsConnected(V, adj) {
    const vis = new Array(V).fill(false);
    const q = [0]; vis[0] = true;
    let cnt = 0;
    while (q.length) {
      const u = q.shift(); cnt++;
      for (const v of adj[u]) if (!vis[v]) { vis[v] = true; q.push(v); }
    }
    return cnt === V;
  }

  function graphBFS(V, adj, start) {
    const vis = new Array(V).fill(false);
    const q = [start];
    vis[start] = true;
    const order = [];
    const steps = [`Khởi tạo: đánh dấu <code>visited[${start}]=true</code>, push <code>${start}</code> vào Queue.`];
    while (q.length) {
      const u = q.shift();
      order.push(u);
      const pushed = [];
      for (const v of adj[u]) {
        if (!vis[v]) {
          vis[v] = true;
          q.push(v);
          pushed.push(v);
        }
      }
      steps.push(`Dequeue <code>${u}</code> (in ${u}) → thêm kề chưa thăm: [${pushed.length ? pushed.join(', ') : 'không'}] → Queue: [${q.join(', ')}].`);
    }
    return { order, steps };
  }

  function graphDFS(V, adj, start) {
    const vis = new Array(V).fill(false);
    const order = [];
    const steps = [];
    (function dfs(u) {
      vis[u] = true;
      order.push(u);
      const nexts = adj[u].filter((v) => !vis[v]);
      steps.push(`Thăm <code>${u}</code> → xét kề tăng dần: [${nexts.length ? nexts.join(', ') : 'hết'}]`);
      for (const v of adj[u]) {
        if (!vis[v]) dfs(v);
      }
    })(start);
    return { order, steps };
  }

  function formatAdjMatrixHTML(V, adj) {
    const head = '<tr><th></th>' + Array.from({ length: V }, (_, i) => `<th>${i}</th>`).join('') + '</tr>';
    const rows = Array.from({ length: V }, (_, r) => {
      const cells = Array.from({ length: V }, (_, c) => `<td>${adj[r].includes(c) ? '<b>1</b>' : '0'}</td>`).join('');
      return `<tr><th>${r}</th>${cells}</tr>`;
    }).join('');
    return `<table class="et-trace"><thead>${head}</thead><tbody>${rows}</tbody></table>`;
  }

  function formatAdjListHTML(V, adj) {
    const lines = adj.map((l, i) => `  ${i}: ${l.length ? l.join(' → ') : '(cô lập)'}`).join('\n');
    return `<pre class="et-code"><code>// Danh sách kề (sắp tăng dần)\n${lines}</code></pre>`;
  }

  /* ============================== 5. 9 PURE GENERATORS ============================== */
  function genBIGO(rng, lv, pts) {
    const mode = lv === 1
      ? pick(rng, ['calcBigO', 'addr1d', 'checksum'])
      : lv === 2
        ? pick(rng, ['calcBigO', 'addr1d', 'addr2d', 'checksum'])
        : pick(rng, ['calcBigO', 'addr2d', 'checksum']);

    if (mode === 'calcBigO') {
      const N = lv === 1 ? pick(rng, [8, 16]) : pick(rng, [8, 16, 32]);
      const outerKinds = lv === 1
        ? [{ init: 0, cond: '<', step: '++', code: 'for (int i = 0; i < n; i++)', next: (i) => i + 1, ok: (i, n) => i < n },
           { init: 1, cond: '<', step: '*=2', code: 'for (int i = 1; i < n; i *= 2)', next: (i) => i * 2, ok: (i, n) => i < n },
           { init: 0, cond: '<', step: '+=2', code: 'for (int i = 0; i < n; i += 2)', next: (i) => i + 2, ok: (i, n) => i < n }]
        : [{ init: 1, cond: '<', step: '*=2', code: 'for (int i = 1; i < n; i *= 2)', next: (i) => i * 2, ok: (i, n) => i < n },
           { init: 1, cond: '<=', step: '*=2', code: 'for (int i = 1; i <= n; i *= 2)', next: (i) => i * 2, ok: (i, n) => i <= n },
           { init: 0, cond: '<', step: '++', code: 'for (int i = 0; i < n; i++)', next: (i) => i + 1, ok: (i, n) => i < n },
           { init: 0, cond: '<', step: '+=2', code: 'for (int i = 0; i < n; i += 2)', next: (i) => i + 2, ok: (i, n) => i < n }];
      const innerKinds = lv === 1
        ? [{ id: 'none', code: '', run: () => 1 },
           { id: 'lin', code: '  for (int j = 0; j < n; j++)', run: (_i, n) => n }]
        : [{ id: 'lin', code: '  for (int j = 0; j < n; j++)', run: (_i, n) => n },
           { id: 'linEq', code: '  for (int j = 0; j <= n; j++)', run: (_i, n) => n + 1 },
           { id: 'tri', code: '  for (int j = i + 1; j < n; j++)', run: (i, n) => Math.max(0, n - 1 - i) },
           { id: 'log', code: '  for (int j = 1; j < n; j *= 2)', run: (_i, n) => { let c = 0; for (let j = 1; j < n; j *= 2) c++; return c; } },
           { id: 'step2', code: '  for (int j = 0; j < n; j += 2)', run: (_i, n) => Math.ceil(n / 2) }];

      let oK = pick(rng, outerKinds);
      let iK = pick(rng, innerKinds);
      if (iK.id === 'tri' && oK.step !== '++' && oK.step !== '+=2') {
        oK = outerKinds.find((x) => x.step === '++') || outerKinds[0];
      }

      let count = 0;
      const outerVals = [];
      let outerCount = 0;
      for (let i = oK.init; oK.ok(i, N); i = oK.next(i)) {
        outerVals.push(i);
        outerCount++;
        count += iK.run(i, N);
      }
      if (count < 1) count = 1;
      const bigo = calcBigOFromTable(count, N);
      const logn = Math.log2(N);
      const body = iK.code ? `${oK.code}\n${iK.code}\n    count++;` : `${oK.code}\n  count++;`;
      const parts = distributePoints([
        numPart('cnt', 'count =', count, 0, { trap: 'bigo_count', N, bigo, outerCount, innerId: iK.id, outerCond: oK.cond }),
        textPart('bigo', 'calcBigO() =', bigo, bigOAccepts(bigo), 0, { trap: 'bigo_label', count, N })
      ], pts);

      return {
        prompt: `<p>Cho chương trình C++ sau với <code>N = ${N}</code> (<code>log₂(N) = ${logn}</code>). Xác định chính xác giá trị <code>count</code> sau khi gọi <code>F(N)</code> và chuỗi <code>calcBigO()</code> trả về.</p>
<pre class="et-code"><code>const int N = ${N};
const double logn = Math.log2(N); // ${logn}
double O[] = { logn, N, N * logn, N * N, Math.pow(2, N) };
int count = 0;

string calcBigO() {
  string t[] = { "O(logN)", "O(N)", "O(NlogN)", "O(N^2)", "O(2^N)" };
  for (int i = 0; i &lt; 5; i++)
    if (count &lt; O[i] + 1) return t[i];
  return "NaN";
}

void F(int n) {
${escapeHtml(body)}
}</code></pre>`,
        parts,
        solution: `<ol><li>Ngưỡng <code>O[] = { ${logn}, ${N}, ${N * logn}, ${N * N}, ${Math.pow(2, N)} }</code>.</li>
<li>Vòng ngoài chạy <b>${outerCount}</b> lần với <code>i = ${outerVals.slice(0, 8).join(', ')}${outerVals.length > 8 ? ', ...' : ''}</code>.</li>
<li>${iK.id === 'none' ? 'Mỗi lần tăng <code>count</code> thêm 1.' : iK.id === 'tri' ? `Vòng trong chạy <code>n - 1 - i</code> lần mỗi bước → tổng = <b>${count}</b>.` : `Vòng trong chạy <b>${iK.run(0, N)}</b> lần mỗi vòng ngoài → <code>count = ${outerCount} × ${iK.run(0, N)} = ${count}</code>.`}</li>
<li>So với <code>O[i] + 1</code>: ô đầu tiên thỏa <code>${count} &lt; O[i] + 1</code> là <b><code>${bigo}</code></b>.</li></ol>`,
        explanation: 'Chú ý biên < (nghiêm ngặt) khác <= (lấy cả mút n), và tra đúng điều kiện count < O[i] + 1.',
        mistakeGuide: 'Lỗi thường gặp: đếm thiếu/thừa 1 vòng lặp do nhầm <code>&lt;</code> với <code>&lt;=</code>, hoặc nhầm bước <code>i *= 2</code> thành <code>N</code> thay vì <code>log₂(N)</code> (và quên biên <code>i &lt;= N</code> cộng thêm 1 lần).',
        patternSign: GROUP_MAP.BIGO.patternSign
      };
    }

    if (mode === 'addr1d') {
      const b = lv === 1 ? pick(rng, [1, 2]) : pick(rng, [1, 2, 3, 5]);
      const c = pick(rng, [2, 4, 8]);
      const Lb = randInt(rng, 10, 40) * 100;
      const k = b + randInt(rng, 3, 12);
      const ans = Lb + (k - b) * c;
      const parts = [numPart('addr', `L<sub>${k}</sub> =`, ans, pts, { trap: 'addr1d', Lb, k, b, c })];
      return {
        prompt: `<p>Một mảng 1 chiều <code>A</code> có chỉ số bắt đầu <code>b = ${b}</code>, địa chỉ phần tử đầu tiên <code>L<sub>${b}</sub> = ${Lb}</code>, kích thước mỗi phần tử <code>c = ${c}</code> byte. Tính địa chỉ <code>L<sub>${k}</sub></code> của phần tử <code>A[${k}]</code>.</p>`,
        parts,
        solution: `<p>Áp dụng công thức <code>L<sub>k</sub> = L<sub>b</sub> + (k − b) × c</code>:</p><p><code>L<sub>${k}</sub> = ${Lb} + (${k} − ${b}) × ${c} = ${Lb} + ${(k - b) * c} = <b>${ans}</b></code>.</p>`,
        explanation: 'Luôn trừ chỉ số bắt đầu b trước khi nhân c.',
        mistakeGuide: 'Rất dễ quên trừ <code>b</code> (tính nhầm <code>L<sub>b</sub> + k × c</code>) hoặc nhầm <code>(k − b + 1) × c</code>.',
        patternSign: GROUP_MAP.BIGO.patternSign
      };
    }

    if (mode === 'addr2d') {
      const rows = randInt(rng, 3, 6);
      const cols = randInt(rng, 4, 7);
      const c = pick(rng, [2, 4, 8]);
      const L0 = randInt(rng, 10, 30) * 100;
      const rIdx = randInt(rng, 1, rows - 1);
      const cIdx = randInt(rng, 0, cols - 1);
      const ans = L0 + (rIdx * cols + cIdx) * c;
      const parts = [numPart('addr2d', `L<sub>${rIdx},${cIdx}</sub> =`, ans, pts, { trap: 'addr2d', L0, rows, cols, rIdx, cIdx, c })];
      return {
        prompt: `<p>Ma trận <code>M[${rows}][${cols}]</code> (chỉ số hàng/cột bắt đầu từ <code>0</code>) được lưu theo thứ tự <b>ưu tiên hàng (row-major)</b>. Biết địa chỉ <code>M[0][0] = ${L0}</code> và mỗi phần tử chiếm <code>c = ${c}</code> byte. Tính địa chỉ của <code>M[${rIdx}][${cIdx}]</code>.</p>`,
        parts,
        solution: `<p>Số phần tử đứng trước <code>M[${rIdx}][${cIdx}]</code>: <code>${rIdx} × ${cols} + ${cIdx} = ${rIdx * cols + cIdx}</code>.</p><p>Địa chỉ: <code>${L0} + ${rIdx * cols + cIdx} × ${c} = <b>${ans}</b></code>.</p>`,
        explanation: 'Row-major nhân chỉ số hàng với SỐ CỘT (cols), không phải số hàng!',
        mistakeGuide: 'Bẫy kinh điển: nhân nhầm <code>r × rows + c</code> thay vì <code>r × cols + c</code>, hoặc tính theo cột (column-major).',
        patternSign: GROUP_MAP.BIGO.patternSign
      };
    }

    // checkSum
    const n = lv === 1 ? 5 : lv === 2 ? 6 : 7;
    const v = distinctInts(rng, n, 1, 14);
    const pairA = v[randInt(rng, 0, n - 1)];
    const pairB = v[(v.indexOf(pairA) + 1) % n];
    const s = lv === 3 && rng() < 0.45 ? pairA * 2 : pairA + pairB;
    const pairs = [];
    for (let i = 0; i < n - 1; i++) {
      for (let j = i + 1; j < n; j++) {
        if (v[i] + v[j] === s) pairs.push(`(${v[i]}, ${v[j]}) tại i=${i}, j=${j}`);
      }
    }
    const doubleCnt = pairs.length * 2 + (v.some((x) => x * 2 === s) ? 1 : 0);
    return {
      prompt: `<p>Theo hàm <code>checkSum(v, n, s)</code> của Chương 1:</p>
<pre class="et-code"><code>int checkSum(int v[], int n, int s) {
  int count = 0;
  for (int i = 0; i &lt; n - 1; i++)
    for (int j = i + 1; j &lt; n; j++)
      if (v[i] + v[j] == s) ++count;
  return count;
}</code></pre>
<p>Cho <code>v = { ${v.join(', ')} }</code> (<code>n = ${n}</code>) và <code>s = ${s}</code>. Hàm trả về bao nhiêu?</p>`,
      parts: [numPart('ret', 'return =', pairs.length, pts, { trap: 'checksum', doubleCnt })],
      solution: `<p>Duyệt mọi cặp <code>i &lt; j</code> thỏa <code>v[i] + v[j] == ${s}</code>:</p>${pairs.length ? `<ul>${pairs.map((p) => `<li>${p}</li>`).join('')}</ul>` : '<p>Không có cặp nào.</p>'}<p>Kết quả: <b>${pairs.length}</b>.</p>`,
      explanation: 'j bắt đầu từ i + 1 nên không đếm trùng cặp đảo (v[j], v[i]) và không tự ghép v[i] + v[i].',
      mistakeGuide: 'Hay sai do đếm cả cặp ngược <code>(j, i)</code> (gấp đôi kết quả) hoặc tính nhầm <code>v[i] + v[i] == s</code>.',
      patternSign: GROUP_MAP.BIGO.patternSign
    };
  }

  function genSTACK(rng, lv, pts) {
    const mode = lv === 1
      ? pick(rng, ['pushpop', 'bin', 'peekbug'])
      : lv === 2
        ? pick(rng, ['pushpop', 'bin', 'oct', 'peekbug', 'postfix'])
        : pick(rng, ['pushpop', 'oct', 'postfix']);

    if (mode === 'pushpop') {
      const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
      const total = lv === 1 ? 4 : lv === 2 ? 5 : 6;
      const st = [];
      const out = [];
      const code = [];
      const steps = [];
      let nextIdx = 0;
      const popsTarget = lv === 1 ? 3 : 4;
      let popsDone = 0;
      while (nextIdx < total || (popsDone < popsTarget && st.length > 0)) {
        const mustPop = nextIdx >= total;
        const mustPush = st.length === 0;
        const doPush = mustPush || (!mustPop && (rng() < 0.62));
        if (doPush && nextIdx < total) {
          const ch = letters[nextIdx++];
          st.push(ch);
          code.push(`Push('${ch}');`);
          steps.push(`<code>Push('${ch}')</code> → stack: [${st.join(', ')}]`);
        } else {
          const ch = st.pop();
          out.push(ch);
          popsDone++;
          code.push(`cout << Pop();`);
          steps.push(`<code>Pop()</code> → in <b>${ch}</b> (còn [${st.join(', ')}])`);
        }
      }
      while (st.length && out.length < Math.min(total, popsTarget + 1)) {
        const ch = st.pop();
        out.push(ch);
        code.push(`cout << Pop();`);
        steps.push(`<code>Pop()</code> → in <b>${ch}</b> (còn [${st.join(', ')}])`);
      }
      const ans = out.join('');
      const rev = out.slice().reverse().join('');
      return {
        prompt: `<p>Cho ngăn xếp (Stack) rỗng. Thực hiện lần lượt các lệnh sau (ghi liền các ký tự in ra, không dấu cách):</p>
<pre class="et-code"><code>${code.map(escapeHtml).join('\n')}</code></pre>`,
        parts: [textPart('out', 'Chuỗi in ra =', ans, [ans, out.join(' ')], pts, { trap: 'stack_seq', rev })],
        solution: `<ol>${steps.map((s) => `<li>${s}</li>`).join('')}</ol><p>Kết quả: <b><code>${ans}</code></b>.</p>`,
        explanation: 'Stack theo LIFO: luôn lấy phần tử ở đỉnh (vào gần nhất) và giữ nguyên các phần tử phía dưới.',
        mistakeGuide: 'Lỗi thường gặp: nhầm Stack (LIFO) thành Queue (FIFO) hoặc ghi ngược thứ tự các ký tự Pop ra.',
        patternSign: GROUP_MAP.STACK.patternSign
      };
    }

    if (mode === 'bin' || mode === 'oct') {
      const base = mode === 'bin' ? 2 : 8;
      const x = mode === 'bin'
        ? (lv === 1 ? randInt(rng, 10, 31) : randInt(rng, 25, 63))
        : randInt(rng, 20, 127);
      const rems = [];
      let tmp = x;
      while (tmp > 0) {
        rems.push(tmp % base);
        tmp = Math.floor(tmp / base);
      }
      const ans = rems.slice().reverse().join('');
      const wrongFIFO = rems.join('');
      const baseName = base === 2 ? 'nhị phân (cơ số 2)' : 'bát phân (cơ số 8)';
      return {
        prompt: `<p>Dùng Stack để đổi số nguyên thập phân <code>x = ${x}</code> sang hệ <b>${baseName}</b>: lặp khi <code>x &gt; 0</code> thực hiện <code>push(x % ${base}); x /= ${base};</code>, sau đó <code>pop()</code> hết và in liền nhau. Chuỗi kết quả in ra là?</p>`,
        parts: [textPart('conv', `Hệ ${base} =`, ans, [ans], pts, { trap: 'base_conv', wrongFIFO, base })],
        solution: `<p>Các số dư push theo thứ tự: <code>${rems.join(', ')}</code>.</p><p>Pop ngược từ đỉnh xuống đáy: <b><code>${ans}</code></b> (kiểm tra: <code>(${ans})<sub>${base}</sub> = ${x}</code>).</p>`,
        explanation: 'Số dư đầu tiên là chữ số hàng đơn vị (LSB) nằm ở đáy Stack, nên pop ra sẽ đảo ngược đúng thứ tự.',
        mistakeGuide: 'Rất dễ quên đảo ngược dãy số dư (in theo thứ tự push thay vì pop).',
        patternSign: GROUP_MAP.STACK.patternSign
      };
    }

    if (mode === 'peekbug') {
      const count = randInt(rng, 3, 5);
      const vals = distinctInts(rng, count, 10, 90);
      const popCnt = randInt(rng, 0, Math.min(2, count - 2));
      const st = vals.slice(0, count - popCnt);
      const code = vals.map((v) => `Push(${v});`).concat(Array.from({ length: popCnt }, () => 'Pop();')).join(' ');
      const topIdx = st.length - 1;
      const topVal = st[topIdx];
      const bugVal = st[topIdx - 1];
      const parts = distributePoints([
        numPart('ok', 'data[top] (stack.c) =', topVal, 0, { trap: 'peek_ok', bugVal }),
        numPart('bug', 'data[top - 1] (bug stack.cpp) =', bugVal, 0, { trap: 'peek_bug', topVal })
      ], pts);
      return {
        prompt: `<p>Một Stack rỗng khởi tạo <code>top = -1</code> (<code>push: data[++top] = v</code>, <code>pop: return data[top--]</code>). Sau khi thực hiện:</p>
<pre class="et-code"><code>${code}</code></pre>
<p>Cho biết giá trị trả về của <code>data[top]</code> (bản đúng <code>stack.c</code>) và <code>data[top - 1]</code> (lỗi off-by-one trong <code>stack.cpp</code>).</p>`,
        parts,
        solution: `<p>Trạng thái mảng sau các lệnh: <code>data[0..${topIdx}] = { ${st.join(', ')} }</code>, <code>top = ${topIdx}</code>.</p><ul><li><code>data[top] = data[${topIdx}] = <b>${topVal}</b></code></li><li><code>data[top - 1] = data[${topIdx - 1}] = <b>${bugVal}</b></code></li></ul>`,
        explanation: 'Với quy ước top = -1 khi rỗng, phần tử đỉnh luôn nằm tại data[top], không phải data[top - 1].',
        mistakeGuide: 'Bẫy nổi tiếng trong code mẫu của thầy: <code>stack.cpp</code> viết nhầm <code>data[top - 1]</code> nên trả phần tử ngay dưới đỉnh!',
        patternSign: GROUP_MAP.STACK.patternSign
      };
    }

    // postfix evaluation (always non-negative integer)
    let a = randInt(rng, 2, 9);
    let b = randInt(rng, 1, 6);
    let c = randInt(rng, 1, 6);
    const op1 = pick(rng, ['+', '*']);
    const op2 = pick(rng, ['+', '-', '*']);
    if (op2 === '-') {
      const first = op1 === '+' ? a + b : a * b;
      if (first < c) c = randInt(rng, 1, Math.max(1, first));
    }
    const tokens = lv === 3
      ? (() => {
          const d = randInt(rng, 2, 5);
          const e = randInt(rng, 1, 4);
          return [String(a), String(b), op1, String(d), String(e), '+', '*'];
        })()
      : (rng() < 0.5 ? [String(a), String(b), op1, String(c), op2] : [String(c), String(a), String(b), op1, op2 === '-' ? '+' : op2]);
    const ev = evalPostfix(tokens);
    return {
      prompt: `<p>Tính giá trị của biểu thức <b>hậu tố (Postfix)</b> sau bằng Stack (các toán hạng và toán tử cách nhau bằng dấu cách):</p>
<pre class="et-code"><code>${tokens.join(' ')}</code></pre>`,
      parts: [numPart('val', 'Giá trị =', ev.value, pts, { trap: 'postfix' })],
      solution: `<ol>${ev.steps.map((s) => `<li>${s}</li>`).join('')}</ol><p>Kết quả cuối nằm trên đỉnh Stack: <b>${ev.value}</b>.</p>`,
      explanation: 'Khi gặp toán tử 2 ngôi: giá trị pop ĐẦU là toán hạng PHẢI (b), pop SAU là toán hạng TRÁI (a) → tính a op b.',
      mistakeGuide: 'Lỗi thường gặp khi tính hậu tố có phép trừ <code>-</code>: lấy nhầm <code>b - a</code> thay vì <code>a - b</code> (đảo thứ tự 2 toán hạng pop ra).',
      patternSign: GROUP_MAP.STACK.patternSign
    };
  }

  function genQUEUE(rng, lv, pts) {
    const mode = lv === 1
      ? pick(rng, ['linear', 'linear', 'falsefull'])
      : lv === 2
        ? pick(rng, ['linear', 'falsefull', 'circular'])
        : pick(rng, ['circular', 'circular', 'falsefull']);

    if (mode === 'linear') {
      const cap = 10;
      const vals = distinctInts(rng, randInt(rng, 4, 6), 1, 30);
      const enq1 = Math.min(vals.length, randInt(rng, 2, 4));
      const deq1 = randInt(rng, 1, enq1 - 1);
      const enq2 = vals.length - enq1;
      let front = -1, rear = -1;
      const data = new Array(cap);
      const code = [];
      const steps = [];
      let vi = 0;
      const doEnq = (x) => {
        if (front === -1) front = 0;
        rear++;
        data[rear] = x;
        code.push(`Enqueue(${x});`);
        steps.push(`<code>Enqueue(${x})</code> → front=${front}, rear=${rear}, chờ=[${data.slice(front, rear + 1).join(', ')}]`);
      };
      const doDeq = () => {
        const out = data[front];
        front++;
        code.push(`Dequeue();`);
        steps.push(`<code>Dequeue()</code> → lấy <b>${out}</b>, front=${front}, rear=${rear}`);
      };
      for (let i = 0; i < enq1; i++) doEnq(vals[vi++]);
      for (let i = 0; i < deq1; i++) doDeq();
      for (let i = 0; i < enq2; i++) doEnq(vals[vi++]);
      const count = rear - front + 1;
      const nextVal = data[front];
      const parts = lv === 1
        ? distributePoints([
            numPart('fr', 'front =', front, 0, { trap: 'queue_fr' }),
            numPart('rr', 'rear =', rear, 0, { trap: 'queue_rr' }),
            numPart('cnt', 'Count() =', count, 0, { trap: 'queue_cnt', wrongDiff: rear - front })
          ], pts)
        : distributePoints([
            numPart('fr', 'front =', front, 0, { trap: 'queue_fr' }),
            numPart('rr', 'rear =', rear, 0, { trap: 'queue_rr' }),
            numPart('nx', 'Dequeue() tiếp =', nextVal, 0, { trap: 'queue_nx', lastEnq: vals[vals.length - 1] })
          ], pts);
      return {
        prompt: `<p>Cho Queue tuyến tính (khởi tạo <code>front = rear = -1</code>, đúng code <code>queue/create.cpp</code> của thầy). Thực hiện chuỗi lệnh:</p>
<pre class="et-code"><code>${code.join(' ')}</code></pre>
<p>Cho biết các giá trị sau khi hoàn tất.</p>`,
        parts,
        solution: `<ol>${steps.map((s) => `<li>${s}</li>`).join('')}</ol><p>Hiện có <code>Count = rear − front + 1 = ${rear} − ${front} + 1 = ${count}</code>; phần tử ở đầu hàng là <code>data[${front}] = ${nextVal}</code>.</p>`,
        explanation: 'Enqueue tăng rear (và đặt front = 0 ở lần thêm đầu); Dequeue tăng front.',
        mistakeGuide: 'Hay sai công thức <code>Count = rear − front</code> (thiếu <code>+ 1</code>) hoặc nhầm FIFO thành LIFO khi hỏi phần tử Dequeue kế tiếp.',
        patternSign: GROUP_MAP.QUEUE.patternSign
      };
    }

    if (mode === 'falsefull') {
      const cap = randInt(rng, 4, 6);
      const deqCnt = randInt(rng, 1, cap - 1);
      const remain = cap - deqCnt;
      const front = deqCnt;
      const rear = cap - 1;
      const parts = distributePoints([
        numPart('rem', 'Số phần tử đang còn trong Queue =', remain, 0),
        choicePart('full', 'Hàm IsFull() (return rear == MAX - 1) trả về?', ['false (vẫn thêm được)', 'true (báo đầy giả)'], 1, 0, { trap: 'false_full' })
      ], pts);
      return {
        prompt: `<p>Một Queue mảng <b>tuyến tính</b> có sức chứa <code>MAX = ${cap}</code> (<code>front = rear = -1</code> ban đầu). Ta gọi <code>Enqueue</code> đủ <b>${cap}</b> lần, sau đó gọi <code>Dequeue</code> đúng <b>${deqCnt}</b> lần (chưa reset chỉ số).</p>
<p>Xác định số phần tử hiện còn và kết quả trả về của <code>IsFull()</code> theo cài đặt tuyến tính <code>return rear == MAX - 1;</code>.</p>`,
        parts,
        solution: `<ol><li>Sau ${cap} lần <code>Enqueue</code>: <code>front = 0, rear = ${cap - 1}</code>.</li><li>Sau ${deqCnt} lần <code>Dequeue</code>: <code>front = ${front}, rear = ${rear}</code>.</li><li>Số phần tử còn lại: <code>${rear} − ${front} + 1 = <b>${remain}</b></code> (còn ${deqCnt} ô trống phía trước!).</li><li>Nhưng <code>rear == MAX - 1 (${cap - 1} == ${cap - 1})</code> nên <code>IsFull()</code> trả <b>true (đầy giả)</b>.</li></ol>`,
        explanation: 'Đây chính là lỗi đầy giả (False Full) của Queue mảng tuyến tính — phải sửa bằng Queue vòng (% MAX).',
        mistakeGuide: 'Nhiều bạn tưởng còn ô trống phía trước thì <code>IsFull()</code> trả <code>false</code>, nhưng bản tuyến tính chỉ kiểm tra <code>rear == MAX - 1</code>!',
        patternSign: GROUP_MAP.QUEUE.patternSign
      };
    }

    // Circular Queue
    const cap = randInt(rng, 5, 7);
    let front = -1, rear = -1;
    const arr = new Array(cap).fill(null);
    const code = [];
    const steps = [];
    const dequeued = [];
    let val = 10;
    const enqC = (x) => {
      if (front === -1) { front = 0; rear = 0; }
      else rear = (rear + 1) % cap;
      arr[rear] = x;
      code.push(`Enqueue(${x});`);
      steps.push(`<code>Enqueue(${x})</code> → rear = ${rear}, front = ${front}`);
    };
    const deqC = () => {
      const out = arr[front];
      dequeued.push(out);
      arr[front] = null;
      if (front === rear) { front = -1; rear = -1; }
      else front = (front + 1) % cap;
      code.push(`Dequeue();`);
      steps.push(`<code>Dequeue()</code> → lấy <b>${out}</b>, front = ${front}, rear = ${rear}`);
    };
    const initFill = randInt(rng, cap - 2, cap - 1);
    for (let i = 0; i < initFill; i++) { enqC(val); val += 10; }
    const d1 = randInt(rng, 2, initFill - 1);
    for (let i = 0; i < d1; i++) deqC();
    const wrapEnq = Math.min(d1, randInt(rng, 2, 3));
    for (let i = 0; i < wrapEnq; i++) { enqC(val); val += 10; }
    const parts = distributePoints([
      numPart('fr', 'front =', front, 0, { trap: 'circ_fr' }),
      numPart('rr', 'rear =', rear, 0, { trap: 'circ_rr', rawRear: initFill - 1 + wrapEnq, cap }),
      textPart('deq', 'Dãy giá trị đã Dequeue =', dequeued.join(' '), seqAccepts(dequeued), 0)
    ], pts);
    return {
      prompt: `<p>Cho <b>Hàng đợi vòng (Circular Queue)</b> sức chứa <code>CAP = ${cap}</code> (chỉ số <code>0..${cap - 1}</code>, cập nhật bằng <code>(idx + 1) % ${cap}</code>, ban đầu <code>front = rear = -1</code>). Thực hiện:</p>
<pre class="et-code"><code>${code.join(' ')}</code></pre>
<p>Cho biết chỉ số <code>front</code>, <code>rear</code> cuối cùng và dãy các giá trị đã lấy ra (cách nhau 1 dấu cách).</p>`,
      parts,
      solution: `<ol>${steps.map((s) => `<li>${s}</li>`).join('')}</ol><p>Kết quả: <code>front = ${front}</code>, <code>rear = ${rear}</code>, đã lấy ra: <b><code>${dequeued.join(' ')}</code></b>.</p>`,
      explanation: 'Khi rear chạm CAP - 1 và thêm mới, rear vòng về (CAP - 1 + 1) % CAP = 0.',
      mistakeGuide: 'Lỗi thường gặp: quên lấy phần dư <code>% CAP</code> nên ghi <code>rear &gt;= CAP</code>.',
      patternSign: GROUP_MAP.QUEUE.patternSign
    };
  }

  function genLIST(rng, lv, pts) {
    const mode = lv === 1
      ? pick(rng, ['ops', 'ops', 'bin'])
      : lv === 2
        ? pick(rng, ['ops', 'headtail', 'bin'])
        : pick(rng, ['ops', 'headtail', 'bin']);

    if (mode === 'bin') {
      const x = lv === 1 ? randInt(rng, 10, 31) : randInt(rng, 20, 63);
      const rems = [];
      let tmp = x;
      while (tmp > 0) {
        rems.push(tmp % 2);
        tmp = Math.floor(tmp / 2);
      }
      const bits = rems.slice().reverse();
      return {
        prompt: `<p>Dùng DSLK đơn rỗng để đổi số nguyên <code>x = ${x}</code> sang nhị phân: lặp khi <code>x &gt; 0</code> thực hiện <code>AddFirst(L, x % 2); x /= 2;</code>. Sau đó duyệt từ <code>head</code> đến <code>tail</code>, ghi các bit cách nhau 1 dấu cách (hoặc viết liền).</p>`,
        parts: [textPart('bits', 'head → tail =', bits.join(' '), [bits.join(' '), bits.join('')], pts, { trap: 'list_bin', wrongOrder: rems.join(' '), wrongCompact: rems.join('') })],
        solution: `<p>Số dư lần lượt: <code>${rems.join(', ')}</code>. Do dùng <b><code>AddFirst</code></b> nên mỗi số dư mới được chèn lên <b>đầu</b> → từ <code>head</code> tới <code>tail</code>: <b><code>${bits.join(' ')}</code></b>.</p>`,
        explanation: 'AddFirst tự đảo ngược thứ tự bit giống hệt Stack.',
        mistakeGuide: 'Dễ nhầm <code>AddFirst</code> với <code>AddLast</code> nên in ngược dãy bit.',
        patternSign: GROUP_MAP.LIST.patternSign
      };
    }

    const list = [];
    const code = [];
    const steps = [];
    const nums = distinctInts(rng, lv === 1 ? 5 : lv === 2 ? 6 : 7, 1, 39);
    let ni = 0;
    const opsCount = lv === 1 ? 5 : lv === 2 ? 6 : 8;
    for (let k = 0; k < opsCount; k++) {
      const canRem = list.length >= 2;
      const r = rng();
      if (canRem && r < 0.28) {
        if (rng() < 0.5) {
          const x = list.shift();
          code.push(`RemoveFirst();`);
          steps.push(`<code>RemoveFirst()</code> (xóa ${x}) → [${list.join(' → ')}]`);
        } else {
          const x = list.pop();
          code.push(`RemoveLast();`);
          steps.push(`<code>RemoveLast()</code> (xóa ${x}) → [${list.join(' → ')}]`);
        }
      } else if (ni < nums.length) {
        const x = nums[ni++];
        if (rng() < 0.5) {
          list.unshift(x);
          code.push(`AddFirst(${x});`);
          steps.push(`<code>AddFirst(${x})</code> → [${list.join(' → ')}]`);
        } else {
          list.push(x);
          code.push(`AddLast(${x});`);
          steps.push(`<code>AddLast(${x})</code> → [${list.join(' → ')}]`);
        }
      } else if (list.length >= 2) {
        const x = list.shift();
        code.push(`RemoveFirst();`);
        steps.push(`<code>RemoveFirst()</code> (xóa ${x}) → [${list.join(' → ')}]`);
      }
    }

    if (mode === 'headtail') {
      const parts = distributePoints([
        numPart('hd', 'head->data =', list[0], 0, { trap: 'list_head', tailVal: list[list.length - 1] }),
        numPart('tl', 'tail->data =', list[list.length - 1], 0, { trap: 'list_tail', headVal: list[0] }),
        numPart('len', 'Độ dài (số nút) =', list.length, 0)
      ], pts);
      return {
        prompt: `<p>DSLK đơn rỗng (có <code>head</code>, <code>tail</code>). Thực hiện chuỗi lệnh:</p>
<pre class="et-code"><code>${code.join(' ')}</code></pre>
<p>Cho biết giá trị <code>head-&gt;data</code>, <code>tail-&gt;data</code> và số nút hiện tại.</p>`,
        parts,
        solution: `<ol>${steps.map((s) => `<li>${s}</li>`).join('')}</ol><p>Dãy cuối: <code>${list.join(' → ')}</code> → head=<b>${list[0]}</b>, tail=<b>${list[list.length - 1]}</b>, số nút=<b>${list.length}</b>.</p>`,
        explanation: 'Luôn cập nhật lại head/tail khi thêm hoặc xóa ở hai đầu.',
        mistakeGuide: 'Hay nhầm giữa <code>head</code> và <code>tail</code> hoặc quên trừ 1 khi có lệnh <code>RemoveFirst</code>/<code>RemoveLast</code>.',
        patternSign: GROUP_MAP.LIST.patternSign
      };
    }

    const ans = list.join(' ');
    const rev = list.slice().reverse().join(' ');
    return {
      prompt: `<p>DSLK đơn rỗng. Thực hiện lần lượt:</p>
<pre class="et-code"><code>${code.join(' ')}</code></pre>
<p>Ghi các giá trị từ <code>head</code> đến <code>tail</code> (cách nhau 1 dấu cách).</p>`,
      parts: [textPart('lst', 'head → tail =', ans, seqAccepts(list, true), pts, { trap: 'list_seq', rev })],
      solution: `<ol>${steps.map((s) => `<li>${s}</li>`).join('')}</ol><p>Kết quả: <b><code>${ans}</code></b>.</p>`,
      explanation: 'AddFirst luôn chèn vào bên trái cùng; AddLast luôn nối vào bên phải cùng.',
      mistakeGuide: 'Hay nhầm thứ tự khi xen kẽ <code>AddFirst</code> và <code>AddLast</code> — nên vẽ lại danh sách sau từng dòng.',
      patternSign: GROUP_MAP.LIST.patternSign
    };
  }

  function genREC(rng, lv, pts) {
    const mode = lv === 1
      ? pick(rng, ['cout', 'fib_val', 'hanoi'])
      : lv === 2
        ? pick(rng, ['cout', 'fib_cnt', 'hanoi', 'math'])
        : pick(rng, ['cout', 'fib_cnt', 'hanoi', 'math']);

    if (mode === 'cout') {
      const start = lv === 1 ? randInt(rng, 3, 5) : randInt(rng, 4, 6);
      const step = lv === 3 ? 2 : 1;
      const before = rng() < 0.5;
      const out = [];
      (function f(n) {
        if (n <= 0) return;
        if (before) out.push(n);
        f(n - step);
        if (!before) out.push(n);
      })(start);
      const ans = out.join(' ');
      const rev = out.slice().reverse().join(' ');
      const body = before
        ? `  cout << n << " ";\n  f(n - ${step});`
        : `  f(n - ${step});\n  cout << n << " ";`;
      return {
        prompt: `<p>Cho hàm đệ quy sau:</p>
<pre class="et-code"><code>void f(int n) {
  if (n &lt;= 0) return;
${escapeHtml(body)}
}</code></pre>
<p>Ghi dãy số in ra màn hình khi gọi <code>f(${start})</code> (cách nhau 1 dấu cách).</p>`,
        parts: [textPart('out', 'Kết quả in =', ans, seqAccepts(out), pts, { trap: 'rec_cout', rev, before })],
        solution: `<p>Vì lệnh <code>cout</code> nằm <b>${before ? 'TRƯỚC' : 'SAU'}</b> lời gọi đệ quy nên in theo thứ tự <b>${before ? 'đi vào (giảm dần)' : 'quay về từ đáy Call Stack (tăng dần)'}</b>: <b><code>${ans}</code></b>.</p>`,
        explanation: 'Lệnh trước đệ quy chạy khi đi xuống; lệnh sau đệ quy chạy khi quay ngược lên.',
        mistakeGuide: 'Lỗi kinh điển: đảo ngược thứ tự in (viết giảm dần khi <code>cout</code> nằm sau lời gọi đệ quy, hoặc ngược lại).',
        patternSign: GROUP_MAP.REC.patternSign
      };
    }

    if (mode === 'fib_val' || mode === 'fib_cnt') {
      const n = mode === 'fib_val' ? randInt(rng, 6, 12) : randInt(rng, 4, 8);
      let cnt = 0;
      function fib(k) {
        cnt++;
        if (k === 1 || k === 2) return 1;
        return fib(k - 1) + fib(k - 2);
      }
      const val = fib(n);
      const seq = [1, 1];
      for (let i = 2; i < n; i++) seq.push(seq[i - 1] + seq[i - 2]);
      if (mode === 'fib_val') {
        return {
          prompt: `<p>Cho hàm Fibonacci (quy ước <code>F(1) = 1, F(2) = 1</code>):</p>
<pre class="et-code"><code>int fibonacci(int n) {
  if (n == 1 || n == 2) return 1;
  return fibonacci(n - 1) + fibonacci(n - 2);
}</code></pre>
<p>Giá trị trả về của <code>fibonacci(${n})</code> là bao nhiêu?</p>`,
          parts: [numPart('fib', `fibonacci(${n}) =`, val, pts, { trap: 'fib_val' })],
          solution: `<p>Dãy từ 1 đến ${n}: <code>${seq.join(', ')}</code> → <code>fibonacci(${n}) = <b>${val}</b></code>.</p>`,
          explanation: 'Viết dần từ F(1)=1, F(2)=1 tránh nhầm chỉ số khi n lớn.',
          mistakeGuide: 'Hay sai do lệch 1 chỉ số (tính F(n-1) hoặc F(n+1)).',
          patternSign: GROUP_MAP.REC.patternSign
        };
      }
      const parts = distributePoints([
        numPart('val', `fibonacci(${n}) =`, val, 0),
        numPart('cnt', 'Tổng số lời gọi cnt =', cnt, 0, { trap: 'fib_cnt', val })
      ], pts);
      return {
        prompt: `<p>Cho hàm Fibonacci có biến toàn cục <code>cnt = 0</code>:</p>
<pre class="et-code"><code>int fibonacci(int n) {
  cnt++;
  if (n == 1 || n == 2) return 1;
  return fibonacci(n - 1) + fibonacci(n - 2);
}</code></pre>
<p>Sau khi gọi <code>fibonacci(${n})</code>, xác định giá trị trả về và tổng số lần gọi hàm <code>cnt</code>.</p>`,
        parts,
        solution: `<p>Giá trị: <code>F(${n}) = <b>${val}</b></code>. Áp dụng truy hồi <code>C(1)=C(2)=1</code>, <code>C(k) = 1 + C(k-1) + C(k-2) = 2·F(k) − 1</code> → <code>cnt = 2×${val} − 1 = <b>${cnt}</b></code>.</p>`,
        explanation: 'Mẹo nhanh: với base case n==1 || n==2, số lời gọi hàm luôn bằng 2*F(n) - 1!',
        mistakeGuide: 'Rất hay nhầm giá trị <code>F(n)</code> với số lời gọi <code>cnt</code> (công thức nhanh: <code>cnt = 2·F(n) − 1</code>).',
        patternSign: GROUP_MAP.REC.patternSign
      };
    }

    if (mode === 'hanoi') {
      const n = lv === 1 ? randInt(rng, 2, 4) : randInt(rng, 3, 6);
      const baseZero = lv >= 2 && rng() < 0.5;
      const moveOne = Math.pow(2, n) - 1;
      const cnt = baseZero ? (Math.pow(2, n + 1) - 1) : moveOne;
      const altCnt = baseZero ? moveOne : (Math.pow(2, n + 1) - 1);
      const parts = distributePoints([
        numPart('mv', 'Số bước chuyển đĩa (moveOne) =', moveOne, 0),
        numPart('cnt', 'Số lần gọi moveDisk (cnt) =', cnt, 0, { trap: 'hanoi_cnt', baseZero, altCnt, n })
      ], pts);
      const code = baseZero
        ? `void moveDisk(int n, char a, char b, char c) {\n  cnt++;\n  if (n == 0) return;\n  moveDisk(n - 1, a, c, b);\n  moveOne(a, c);\n  moveDisk(n - 1, b, a, c);\n}`
        : `void moveDisk(int n, char a, char b, char c) {\n  cnt++;\n  if (n == 1) moveOne(a, c);\n  else {\n    moveDisk(n - 1, a, c, b);\n    moveOne(a, c);\n    moveDisk(n - 1, b, a, c);\n  }\n}`;
      return {
        prompt: `<p>Cho hàm Tháp Hà Nội sau với <code>cnt = 0</code> ban đầu. Gọi với <code>n = ${n}</code> đĩa:</p>
<pre class="et-code"><code>${escapeHtml(code)}</code></pre>
<p>Cho biết số bước chuyển đĩa (<code>moveOne</code>) và tổng số lần gọi hàm (<code>cnt</code>).</p>`,
        parts,
        solution: `<ul><li>Số bước chuyển đĩa luôn là <code>2<sup>${n}</sup> − 1 = <b>${moveOne}</b></code>.</li><li>${baseZero ? `Vì điều kiện dừng là <code>if (n == 0) return;</code> nên cây gọi có thêm lá n=0: <code>cnt = 2<sup>${n}+1</sup> − 1 = <b>${cnt}</b></code>.` : `Vì điều kiện dừng là <code>if (n == 1)</code> (không đệ quy xuống 0) nên <code>cnt = 2<sup>${n}</sup> − 1 = <b>${cnt}</b></code>.`}</li></ul>`,
        explanation: 'Luôn soi kỹ điều kiện dừng là n == 1 hay n == 0 để không lệch 2^n - 1 và 2^(n+1) - 1!',
        mistakeGuide: baseZero
          ? 'Bẫy <code>n == 0</code>: số bước <code>moveOne</code> vẫn là <code>2<sup>n</sup> − 1</code> nhưng <code>cnt</code> nhảy lên <code>2<sup>n+1</sup> − 1</code>!'
          : 'Bẫy <code>n == 1</code>: hàm dừng ngay ở <code>n == 1</code> nên <code>cnt</code> bằng đúng <code>2<sup>n</sup> − 1</code> (không phải <code>2<sup>n+1</sup> − 1</code>).',
        patternSign: GROUP_MAP.REC.patternSign
      };
    }

    // math recursion (sum / power / gcd)
    const kind = pick(rng, ['sum', 'pow', 'gcd']);
    if (kind === 'sum') {
      const n = randInt(rng, 4, 10);
      const ans = (n * (n + 1)) / 2;
      return {
        prompt: `<p>Cho hàm đệ quy <code>int S(int n) { if (n == 0) return 0; return n + S(n - 1); }</code>. Giá trị <code>S(${n})</code> bằng bao nhiêu?</p>`,
        parts: [numPart('s', `S(${n}) =`, ans, pts)],
        solution: `<p><code>S(${n}) = ${n} + ${n - 1} + ... + 1 + 0 = ${n}×(${n}+1)/2 = <b>${ans}</b></code>.</p>`,
        explanation: 'Kiểm tra công thức tổng 1..n = n(n+1)/2.',
        mistakeGuide: 'Hay cộng thiếu/thừa số biên <code>n</code> hoặc <code>1</code>.',
        patternSign: GROUP_MAP.REC.patternSign
      };
    }
    if (kind === 'pow') {
      const a = randInt(rng, 2, 4);
      const k = randInt(rng, 3, 5);
      const ans = Math.pow(a, k);
      return {
        prompt: `<p>Cho hàm đệ quy <code>int P(int a, int n) { if (n == 0) return 1; return a * P(a, n - 1); }</code>. Giá trị <code>P(${a}, ${k})</code> bằng bao nhiêu?</p>`,
        parts: [numPart('p', `P(${a}, ${k}) =`, ans, pts)],
        solution: `<p><code>P(${a}, ${k}) = ${a}<sup>${k}</sup> = <b>${ans}</b></code>.</p>`,
        explanation: 'Base case n == 0 trả về 1 (phần tử đơn vị của phép nhân).',
        mistakeGuide: 'Hay nhầm thành <code>a × n</code> thay vì <code>a<sup>n</sup></code>.',
        patternSign: GROUP_MAP.REC.patternSign
      };
    }
    const g = pick(rng, [2, 3, 4, 5, 6]);
    const m1 = randInt(rng, 2, 7);
    let m2 = randInt(rng, 2, 9);
    const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));
    while (gcd(m1, m2) !== 1) m2++;
    const x = g * m1, y = g * m2;
    const trace = [];
    let tx = x, ty = y;
    while (ty !== 0) {
      trace.push(`<code>gcd(${tx}, ${ty})</code> → <code>${tx} % ${ty} = ${tx % ty}</code>`);
      const next = tx % ty; tx = ty; ty = next;
    }
    trace.push(`<code>gcd(${tx}, 0)</code> → trả về <b>${tx}</b>.`);
    return {
      prompt: `<p>Cho thuật toán Euclid đệ quy: <code>int gcd(int a, int b) { return b == 0 ? a : gcd(b, a % b); }</code>. Giá trị <code>gcd(${x}, ${y})</code> bằng bao nhiêu?</p>`,
      parts: [numPart('g', `gcd(${x}, ${y}) =`, g, pts)],
      solution: `<ol>${trace.map((s) => `<li>${s}</li>`).join('')}</ol>`,
      explanation: 'Khi b == 0 thì trả về a; nếu a < b ở lần gọi đầu, bước kế tiếp tự đảo (a, b) thành (b, a).',
      mistakeGuide: 'Hay dừng sớm khi chưa tới <code>b == 0</code>.',
      patternSign: GROUP_MAP.REC.patternSign
    };
  }

  function genSORT(rng, lv, pts) {
    const mode = lv === 1
      ? pick(rng, ['selection', 'insertion', 'bubble'])
      : lv === 2
        ? pick(rng, ['selection', 'insertion', 'bubble', 'quick', 'heap'])
        : pick(rng, ['bubble', 'quick', 'heap', 'heap_extract']);

    if (mode === 'selection') {
      const n = lv === 1 ? 5 : 6;
      const arr = distinctInts(rng, n, 5, 49);
      const pass = lv === 1 ? randInt(rng, 0, 1) : randInt(rng, 1, 2);
      const { result, steps } = selectionSortPass(arr, pass);
      return {
        prompt: `<p><b>Selection Sort (chuẩn ctdlgt.js):</b> Cho mảng <code>v = { ${arr.join(', ')} }</code>. Ghi mảng sau khi kết thúc vòng ngoài <code>i = ${pass}</code> (chỉ đổi chỗ khi <code>m != i</code>, các số cách nhau 1 dấu cách).</p>`,
        parts: [textPart('arr', `Mảng sau i=${pass} =`, result.join(' '), seqAccepts(result), pts, { trap: 'sort_selection' })],
        solution: `<ul>${steps.map((s) => `<li>${s}</li>`).join('')}</ul>`,
        explanation: 'Selection Sort tìm vị trí phần tử nhỏ nhất m trong [i..n-1] rồi swap(v[i], v[m]) đúng 1 lần cuối vòng i.',
        mistakeGuide: 'Lỗi thường gặp: hoán đổi ngay mỗi khi thấy phần tử nhỏ hơn (thay vì chờ hết vòng <code>j</code>), hoặc quên rằng chỉ swap 1 lần cho mỗi <code>i</code>.',
        patternSign: GROUP_MAP.SORT.patternSign
      };
    }

    if (mode === 'insertion') {
      const n = lv === 1 ? 5 : 6;
      const arr = distinctInts(rng, n, 5, 45);
      const pass = lv === 1 ? randInt(rng, 1, 2) : randInt(rng, 2, 3);
      const { result, steps } = insertionSortPass(arr, pass);
      return {
        prompt: `<p><b>Insertion Sort (chuẩn ctdlgt.js):</b> Cho mảng <code>v = { ${arr.join(', ')} }</code>. Ghi mảng ngay sau khi kết thúc vòng <code>i = ${pass}</code> (đã chèn <code>v[${pass}] = ${arr[pass]}</code>).</p>`,
        parts: [textPart('arr', `Mảng sau i=${pass} =`, result.join(' '), seqAccepts(result), pts, { trap: 'sort_insertion' })],
        solution: `<ul>${steps.map((s) => `<li>${s}</li>`).join('')}</ul>`,
        explanation: 'Sau vòng i, đoạn v[0..i] đã sắp tăng dần; các phần tử v[i+1..n-1] giữ nguyên.',
        mistakeGuide: 'Hay đụng nhầm vào phần tử sau <code>i</code> hoặc nhầm chèn <code>v[i]</code> với hoán đổi Selection Sort.',
        patternSign: GROUP_MAP.SORT.patternSign
      };
    }

    if (mode === 'bubble') {
      const n = lv === 1 ? 5 : 6;
      const arr = distinctInts(rng, n, 1, 35);
      const pass = lv === 3 ? 1 : 0;
      const { result, steps } = bubbleSortVST(arr, pass);
      const wrongLTR = bubbleSortLTR(arr, pass);
      return {
        prompt: `<p><b>Bubble Sort (đúng chiều phải → trái của ctdlgt.js):</b></p>
<pre class="et-code"><code>for (int i = 0; i &lt; n - 1; i++)
  for (int j = n - 1; j &gt; i; j--)
    if (v[j] &lt; v[j - 1]) swap(v[j - 1], v[j]);</code></pre>
<p>Cho mảng <code>v = { ${arr.join(', ')} }</code>. Ghi mảng sau khi kết thúc vòng ngoài <code>i = ${pass}</code>.</p>`,
        parts: [textPart('arr', `Mảng sau i=${pass} =`, result.join(' '), seqAccepts(result), pts, { trap: 'bubble_vst', wrongLTR: wrongLTR.join(' ') })],
        solution: `<ul>${steps.map((s) => `<li>${s}</li>`).join('')}</ul><p>Kết quả: <b><code>${result.join(' ')}</code></b>.</p>`,
        explanation: 'Code ctdlgt.js của thầy quét j từ PHẢI về TRÁI, đẩy phần tử NHỎ NHẤT lên đầu i!',
        mistakeGuide: 'Bẫy lớn nhất chương Sorting: làm BubbleSort kiểu trái → phải (đẩy max về cuối) thay vì phải → trái chuẩn <code>ctdlgt.js</code>!',
        patternSign: GROUP_MAP.SORT.patternSign
      };
    }

    if (mode === 'quick') {
      const n = lv === 3 ? 8 : 7;
      let arr, partRes;
      for (let t = 0; t < 20; t++) {
        arr = distinctInts(rng, n, 2, 35);
        partRes = quickPartVST(arr, 0, n - 1);
        if (partRes.j > 0 && partRes.j < n - 1) break;
      }
      const parts = distributePoints([
        numPart('jidx', 'j trả về =', partRes.j, 0, { trap: 'quick_j', pivotVal: arr[0] }),
        textPart('arr', 'Mảng sau part =', partRes.result.join(' '), seqAccepts(partRes.result), 0, { trap: 'quick_arr' })
      ], pts);
      return {
        prompt: `<p><b>Quick Sort <code>part(v, 0, ${n - 1})</code> (đúng ctdlgt.js):</b> Chốt <code>e = v[l]</code>, <code>i = l + 1</code> (tăng khi <code>j &gt;= i &amp;&amp; v[i] &lt;= e</code>), <code>j = u</code> (giảm khi <code>j &gt;= i &amp;&amp; v[j] &gt; e</code>), đổi <code>swap(v[i], v[j])</code> khi <code>i &lt; j</code>, cuối cùng <code>swap(v[j], v[l])</code> trả về <code>j</code>.</p>
<p>Cho <code>v = { ${arr.join(', ')} }</code>. Xác định chỉ số trả về <code>j</code> và mảng sau khi phân đoạn.</p>`,
        parts,
        solution: `<ol>${partRes.steps.map((s) => `<li>${s}</li>`).join('')}</ol>`,
        explanation: 'Kiểm tra nhanh: mọi phần tử trái j phải <= chốt e, mọi phần tử phải j phải > chốt e.',
        mistakeGuide: 'Hay quên điều kiện <code>swap(v[j], v[l])</code> ở cuối hoặc dùng nhầm <code>swap(v[i], v[l])</code> (phải đổi với <b>j</b>!).',
        patternSign: GROUP_MAP.SORT.patternSign
      };
    }

    if (mode === 'heap') {
      const n = lv === 2 ? 5 : 6;
      const arr = distinctInts(rng, n, 2, 30);
      const { result, steps } = makeMaxHeapVST(arr);
      const wrongMinHeap = makeMinHeap0(arr);
      return {
        prompt: `<p><b>Heap Sort — Dựng Max-Heap 0-indexed (chuẩn ctdlgt.js):</b> Cho mảng <code>v = { ${arr.join(', ')} }</code> (<code>n = ${n}</code>). Ghi mảng sau khi gọi <code>buildheap(v, i, n)</code> với <code>i = floor(n/2) - 1</code> giảm dần về <code>0</code>.</p>`,
        parts: [textPart('arr', 'Max-Heap =', result.join(' '), seqAccepts(result), pts, { trap: 'heap_max', wrongMinHeap: wrongMinHeap.join(' ') })],
        solution: `<ul>${steps.map((s) => `<li>${s}</li>`).join('')}</ul><p>Max-Heap thu được: <b><code>${result.join(' ')}</code></b>.</p>`,
        explanation: 'Con trái 2i+1, con phải 2i+2; tại mỗi nút cha phải >= hai con.',
        mistakeGuide: 'Lỗi thường gặp: dựng nhầm Min-Heap, hoặc nhầm chỉ số con theo 1-indexed (<code>2i</code>, <code>2i+1</code>).',
        patternSign: GROUP_MAP.SORT.patternSign
      };
    }

    // heap_extract (Level 3): build max-heap, swap(0, n-1), siftDown(0, n-1)
    const n = 6;
    const arr = distinctInts(rng, n, 2, 35);
    const built = makeMaxHeapVST(arr);
    const v = built.result.slice();
    const maxVal = v[0];
    const tmp = v[0]; v[0] = v[n - 1]; v[n - 1] = tmp;
    const log2 = [`Swap đỉnh với cuối: <code>swap(v[0]=${maxVal}, v[${n - 1}]=${v[0]})</code> → <code>${v.join(' ')}</code> (chốt <code>${maxVal}</code> ở cuối, giảm <code>n = ${n - 1}</code>).`];
    buildheapVST(v, 0, n - 1, log2);
    return {
      prompt: `<p><b>Heap Sort (Max-Heap 0-indexed — bước trích max đầu tiên):</b> Cho mảng <code>v = { ${arr.join(', ')} }</code> (<code>n = ${n}</code>). Hãy dựng Max-Heap, sau đó thực hiện 1 lần chốt phần tử lớn nhất (<code>swap(v[0], v[n-1])</code> rồi gọi <code>buildheap(v, 0, n-1)</code>). Ghi mảng kết quả.</p>`,
      parts: [textPart('arr', 'Mảng sau 1 lần trích max =', v.join(' '), seqAccepts(v), pts, { trap: 'heap_extract', onlyBuilt: built.result.join(' ') })],
      solution: `<ol><li>Dựng Max-Heap ban đầu: <code>${built.result.join(' ')}</code>.</li>${log2.map((s) => `<li>${s}</li>`).join('')}</ol>`,
      explanation: 'Sau khi đưa max về vị trí n-1, chỉ gọi buildheap trên phạm vi n-1 phần tử đầu (không đụng tới phần tử max đã chốt).',
      mistakeGuide: 'Hay quên gọi <code>buildheap(v, 0, n-1)</code> sau khi swap max xuống cuối, hoặc để <code>n</code> vẫn bằng ban đầu.',
      patternSign: GROUP_MAP.SORT.patternSign
    };
  }

  function genSEARCH(rng, lv, pts) {
    const mode = lv === 1
      ? pick(rng, ['bsearch', 'hash'])
      : lv === 2
        ? pick(rng, ['bsearch', 'bst', 'hash'])
        : pick(rng, ['bsearch', 'bst', 'hash']);

    if (mode === 'bsearch') {
      const n = lv === 1 ? 7 : lv === 2 ? 9 : 10;
      const arr = distinctInts(rng, n, 2, 65).sort((a, b) => a - b);
      const wantMiss = lv >= 2 && rng() < 0.4;
      let target;
      if (wantMiss) {
        target = arr[randInt(rng, 1, n - 2)] + 1;
        if (arr.includes(target)) target = arr[n - 1] + 3;
      } else {
        target = arr[randInt(rng, 0, n - 1)];
      }
      const tr = binarySearchTrace(arr, target);
      const parts = distributePoints([
        textPart('mids', 'Chuỗi mid =', tr.mids.join(' '), seqAccepts(tr.mids), 0, { trap: 'bsearch_mids', midVals: tr.mids.map((m) => arr[m]).join(' ') }),
        numPart('pos', 'Chỉ số trả về (-1 nếu không thấy) =', tr.found, 0, { trap: 'bsearch_pos', targetVal: target })
      ], pts);
      return {
        prompt: `<p><b>Tìm kiếm chia đôi (Binary Search):</b> Cho mảng tăng dần <code>A = { ${arr.join(', ')} }</code> (chỉ số <code>0..${n - 1}</code>). Tìm <code>x = ${target}</code> với <code>mid = floor((l + r) / 2)</code>. Ghi chuỗi các chỉ số <code>mid</code> đã kiểm tra và chỉ số trả về (<code>-1</code> nếu không tìm thấy).</p>`,
        parts,
        solution: `<ol>${tr.steps.map((s) => `<li>${s}</li>`).join('')}</ol>`,
        explanation: 'Luôn phân biệt chỉ số mid và giá trị A[mid]; cập nhật l = mid + 1 hoặc r = mid - 1.',
        mistakeGuide: 'Bẫy hay gặp: ghi chuỗi giá trị <code>A[mid]</code> thay vì chỉ số <code>mid</code>, hoặc quên cập nhật <code>mid ± 1</code>.',
        patternSign: GROUP_MAP.SEARCH.patternSign
      };
    }

    if (mode === 'bst') {
      const n = lv === 3 ? 7 : 6;
      const keys = distinctInts(rng, n, 10, 90);
      const { root, steps } = bstInsertAll(keys);
      const travCode = pick(rng, ['012', '102', '120']);
      const travName = travCode === '012' ? 'NLR' : travCode === '102' ? 'LNR' : 'LRN';
      const trav = treeTraverseObj(root, travCode);
      const nlr = treeTraverseObj(root, '012');
      const lnr = treeTraverseObj(root, '102');
      const h = treeHeight(root);
      const leaves = treeLeafCount(root);
      const parts = lv === 3
        ? distributePoints([
            textPart('tr', `${travName} của BST =`, trav.join(' '), seqAccepts(trav), 0, { trap: 'bst_trav', nlr: nlr.join(' '), lnr: lnr.join(' '), travCode }),
            numPart('h', 'Chiều cao cây (số tầng nút) =', h, 0),
            numPart('lf', 'Số nút lá =', leaves, 0)
          ], pts)
        : [textPart('tr', `${travName} của BST =`, trav.join(' '), seqAccepts(trav), pts, { trap: 'bst_trav', nlr: nlr.join(' '), lnr: lnr.join(' '), travCode })];
      return {
        prompt: `<p><b>Cây nhị phân tìm kiếm (BST):</b> Chèn lần lượt các khóa <code>${keys.join(', ')}</code> vào BST rỗng (nhỏ hơn rẽ trái, lớn hơn rẽ phải). Ghi kết quả duyệt <b>${travName}</b>${lv === 3 ? ', chiều cao cây (gốc có chiều cao 1) và số nút lá' : ''}.</p>`,
        parts,
        solution: `<ol>${steps.map((s) => `<li>${s}</li>`).join('')}</ol><p>${travName}: <b><code>${trav.join(' ')}</code></b>${lv === 3 ? ` · chiều cao = <b>${h}</b> · số lá = <b>${leaves}</b>` : ''}.</p>`,
        explanation: 'Duyệt LNR của BST luôn tăng dần; duyệt NLR luôn bắt đầu bằng nút gốc (khóa đầu tiên).',
        mistakeGuide: 'Hay nhầm giữa <code>LNR</code> (tăng dần) với <code>NLR</code> (thể hiện cấu trúc gốc → trái → phải).',
        patternSign: GROUP_MAP.SEARCH.patternSign
      };
    }

    // Hash table linear probing
    const M = pick(rng, [7, 9, 11]);
    const kCount = lv === 1 ? 3 : lv === 2 ? 4 : 5;
    const baseKey = randInt(rng, 2, M - 1);
    const keys = [];
    // Force at least 1 collision!
    keys.push(baseKey + M * randInt(rng, 1, 4));
    keys.push(baseKey + M * randInt(rng, 5, 8));
    while (keys.length < kCount) {
      const cand = randInt(rng, 10, 89);
      if (!keys.includes(cand)) keys.push(cand);
    }
    const orderedKeys = shuffle(rng, keys);
    const table = new Array(M).fill(null);
    const steps = [];
    let lastSlot = -1;
    let lastKey = orderedKeys[orderedKeys.length - 1];
    orderedKeys.forEach((k) => {
      const h0 = k % M;
      let step = 0;
      while (table[(h0 + step) % M] !== null) step++;
      const slot = (h0 + step) % M;
      table[slot] = k;
      lastSlot = slot;
      steps.push(`<code>k=${k}</code>: <code>${k} % ${M} = ${h0}</code>${step ? ` (va chạm ${step} lần → dò sang ô <b>${slot}</b>)` : ` → đặt ô <b>${slot}</b>`}.`);
    });
    const rawMod = lastKey % M;
    return {
      prompt: `<p><b>Bảng băm (dò tuyến tính):</b> Bảng có <code>M = ${M}</code> ô (chỉ số <code>0..${M - 1}</code>), hàm băm <code>h(k) = k % ${M}</code>, xử lý va chạm bằng <b>dò tuyến tính</b> <code>(h(k) + step) % ${M}</code>. Chèn lần lượt: <code>${orderedKeys.join(', ')}</code>. Hỏi khóa cuối cùng (<b>${lastKey}</b>) được đặt vào chỉ số ô nào?</p>`,
      parts: [numPart('slot', `Ô của ${lastKey} =`, lastSlot, pts, { trap: 'hash_probe', rawMod })],
      solution: `<ol>${steps.map((s) => `<li>${s}</li>`).join('')}</ol><p>Bảng cuối: <code>[${table.map((v, i) => `${i}:${v == null ? '_' : v}`).join(', ')}]</code> → khóa <b>${lastKey}</b> ở ô <b>${lastSlot}</b>.</p>`,
      explanation: 'Nếu ô h(k) đã có người chiếm thì tăng step = 1, 2, ... và quay vòng bằng % M.',
      mistakeGuide: 'Lỗi thường gặp: chỉ tính <code>k % M</code> mà quên dò tiếp khi ô đó đã bị khóa trước chiếm (va chạm).',
      patternSign: GROUP_MAP.SEARCH.patternSign
    };
  }

  function genTREE(rng, lv, pts) {
    const mode = lv === 1
      ? pick(rng, ['index', 'trav'])
      : lv === 2
        ? pick(rng, ['index', 'trav', 'bfs'])
        : pick(rng, ['reconstruct', 'trav', 'bfs']);

    if (mode === 'index') {
      const arr = distinctInts(rng, 7, 10, 95);
      const qIdx = pick(rng, [1, 2]);
      const pIdx = randInt(rng, 3, 6);
      const leftVal = arr[2 * qIdx + 1];
      const rightVal = arr[2 * qIdx + 2];
      const parentVal = arr[Math.floor((pIdx - 1) / 2)];
      const wrongLeft1 = arr[2 * qIdx];
      const parts = distributePoints([
        numPart('lc', `Con trái của v[${qIdx}] =`, leftVal, 0, { trap: 'tree_idx_child', wrongLeft1 }),
        numPart('rc', `Con phải của v[${qIdx}] =`, rightVal, 0),
        numPart('pa', `Cha của v[${pIdx}] =`, parentVal, 0, { trap: 'tree_idx_parent' })
      ], pts);
      return {
        prompt: `<p><b>Cây nhị phân lưu mảng 0-indexed:</b> <code>v = [${arr.join(', ')}]</code> (chỉ số <code>0..6</code>). Tìm giá trị con trái, con phải của nút chỉ số <code>i = ${qIdx}</code> (${arr[qIdx]}) và nút cha của nút chỉ số <code>i = ${pIdx}</code> (${arr[pIdx]}).</p>`,
        parts,
        solution: `<ul><li>Con trái của <code>i=${qIdx}</code>: <code>2×${qIdx}+1 = ${2 * qIdx + 1}</code> → <code>v[${2 * qIdx + 1}] = <b>${leftVal}</b></code>.</li><li>Con phải của <code>i=${qIdx}</code>: <code>2×${qIdx}+2 = ${2 * qIdx + 2}</code> → <code>v[${2 * qIdx + 2}] = <b>${rightVal}</b></code>.</li><li>Cha của <code>i=${pIdx}</code>: <code>floor((${pIdx}-1)/2) = ${Math.floor((pIdx - 1) / 2)}</code> → <code>v[${Math.floor((pIdx - 1) / 2)}] = <b>${parentVal}</b></code>.</li></ul>`,
        explanation: 'Mảng 0-indexed: trái 2i+1, phải 2i+2, cha floor((i-1)/2).',
        mistakeGuide: 'Hay nhầm sang công thức 1-indexed (<code>2i</code>, <code>2i+1</code>, <code>i/2</code>) gây lệch 1 ô!',
        patternSign: GROUP_MAP.TREE.patternSign
      };
    }

    if (mode === 'reconstruct') {
      const vals = distinctInts(rng, 7, 1, 20);
      // Randomize a hole so trees vary
      const arr = vals.slice();
      if (rng() < 0.6) arr[pick(rng, [3, 4, 5, 6])] = 0;
      const nlr = treeArrayTraverse(arr, '012');
      const lnr = treeArrayTraverse(arr, '102');
      const lrn = treeArrayTraverse(arr, '120');
      const checkLrn = reconstructLRN(nlr, lnr);
      return {
        prompt: `<p><b>Dựng lại cây nhị phân từ NLR + LNR:</b> Cho một cây nhị phân có:</p>
<pre class="et-code"><code>NLR (012): ${nlr.join(' ')}
LNR (102): ${lnr.join(' ')}</code></pre>
<p>Ghi kết quả duyệt hậu thứ tự <b>LRN (120)</b> của cây đó (cách nhau 1 dấu cách).</p>`,
        parts: [textPart('lrn', 'LRN (120) =', checkLrn.join(' '), seqAccepts(checkLrn), pts, { trap: 'tree_recon', nlr: nlr.join(' '), lnr: lnr.join(' ') })],
        solution: `<p>Phần tử đầu NLR là gốc <b>${nlr[0]}</b>. Tìm <code>${nlr[0]}</code> trong LNR chia thành cây con trái và cây con phải, rồi lặp đệ quy để dựng lại cây → LRN thu được: <b><code>${lrn.join(' ')}</code></b>.</p>`,
        explanation: 'Bắt buộc phải có LNR để biết ranh giới giữa cây con trái và cây con phải.',
        mistakeGuide: 'Hay quên rằng ở LRN nút gốc <code>' + nlr[0] + '</code> luôn phải đứng cuối cùng!',
        patternSign: GROUP_MAP.TREE.patternSign
      };
    }

    // Traversal 012/102/120 or BFS
    const len = 7;
    const arr = distinctInts(rng, len, 1, 25);
    if (lv >= 2) {
      const holeIdx = pick(rng, [3, 4, 5, 6]);
      arr[holeIdx] = 0;
    }
    if (mode === 'bfs') {
      const bfs = treeArrayBFS(arr);
      const nlr = treeArrayTraverse(arr, '012');
      return {
        prompt: `<p>Cho cây nhị phân biểu diễn bằng mảng 0-indexed (<code>0</code> = nút rỗng): <code>v = [${arr.join(', ')}]</code>. Ghi kết quả duyệt theo từng mức <b>BFS</b> (Queue), cách nhau 1 dấu cách.</p>`,
        parts: [textPart('bfs', 'BFS =', bfs.join(' '), seqAccepts(bfs), pts, { trap: 'tree_bfs', nlr: nlr.join(' ') })],
        solution: `<p>Duyệt theo từng tầng từ trái sang phải, bỏ qua nút <code>0</code> (rỗng): <b><code>${bfs.join(' ')}</code></b>.</p>`,
        explanation: 'Với mảng 0-indexed đầy đủ không có lỗ trống, BFS chính là đọc mảng từ trái sang phải (bỏ 0).',
        mistakeGuide: 'Hay nhầm BFS (theo mức) với NLR (đi sâu nhánh trái trước).',
        patternSign: GROUP_MAP.TREE.patternSign
      };
    }

    const code = pick(rng, ['012', '102', '120']);
    const name = code === '012' ? 'NLR (tiền thứ tự)' : code === '102' ? 'LNR (trung thứ tự)' : 'LRN (hậu thứ tự)';
    const out = treeArrayTraverse(arr, code);
    const nlr = treeArrayTraverse(arr, '012');
    const lnr = treeArrayTraverse(arr, '102');
    const lrn = treeArrayTraverse(arr, '120');
    return {
      prompt: `<p>Cho cây nhị phân biểu diễn bằng mảng 0-indexed (<code>0</code> = nút rỗng): <code>v = [${arr.join(', ')}]</code>. Ghi kết quả duyệt mã <code>"${code}"</code> — <b>${name}</b> (cách nhau 1 dấu cách).</p>`,
      parts: [textPart('tr', `${code} =`, out.join(' '), seqAccepts(out), pts, { trap: 'tree_trav', code, nlr: nlr.join(' '), lnr: lnr.join(' '), lrn: lrn.join(' ') })],
      solution: `<ul><li><b>NLR ("012"):</b> <code>${nlr.join(' ')}</code></li><li><b>LNR ("102"):</b> <code>${lnr.join(' ')}</code></li><li><b>LRN ("120"):</b> <code>${lrn.join(' ')}</code></li></ul><p>Đáp án cần tìm (${code}): <b><code>${out.join(' ')}</code></b>.</p>`,
      explanation: 'Mã thầy: 0 = thăm Nút (N), 1 = Trái (L), 2 = Phải (R).',
      mistakeGuide: 'Nhớ mẹo kiểm tra nhanh vị trí nút gốc: <code>012</code> đứng ĐẦU, <code>102</code> ở GIỮA, <code>120</code> ở CUỐI.',
      patternSign: GROUP_MAP.TREE.patternSign
    };
  }

  function genGRAPH(rng, lv, pts) {
    const mode = lv === 1
      ? pick(rng, ['degree', 'bfs', 'isTree'])
      : lv === 2
        ? pick(rng, ['bfs', 'dfs', 'degree', 'isTree'])
        : pick(rng, ['bfs', 'dfs', 'isTree']);

    if (mode === 'degree') {
      const V = lv === 1 ? 5 : 6;
      const g = buildUndirectedGraph(rng, V, 'general');
      const u = randInt(rng, 0, V - 1);
      const deg = g.adj[u].length;
      const E = g.edges.length;
      const parts = distributePoints([
        numPart('edges', 'Số cạnh E =', E, 0, { trap: 'graph_edges', sumDeg: E * 2 }),
        numPart('deg', `Bậc của đỉnh ${u} =`, deg, 0)
      ], pts);
      return {
        prompt: `<p>Cho đồ thị vô hướng gồm <code>V = ${V}</code> đỉnh (<code>0..${V - 1}</code>) với ma trận kề sau:</p>
${formatAdjMatrixHTML(V, g.adj)}
<p>Cho biết tổng số cạnh <code>E</code> và bậc của đỉnh <code>${u}</code>.</p>`,
        parts,
        solution: `<p>Tổng tất cả số 1 trong ma trận = <code>${E * 2}</code> → số cạnh <code>E = ${E * 2} / 2 = <b>${E}</b></code>.</p><p>Hàng ${u} có <code>${deg}</code> số 1 (kề với: ${g.adj[u].join(', ')}) → <code>deg(${u}) = <b>${deg}</b></code>.</p>`,
        explanation: 'Đồ thị vô hướng có ma trận kề đối xứng, mỗi cạnh được đếm 2 lần nên E = (tổng bậc) / 2.',
        mistakeGuide: 'Lỗi thường gặp: đếm tổng số ô <code>1</code> rồi quên chia đôi cho <code>2</code>!',
        patternSign: GROUP_MAP.GRAPH.patternSign
      };
    }

    if (mode === 'isTree') {
      const V = lv === 1 ? 5 : 6;
      const kind = pick(rng, [true, 'cycle', 'disconnected']);
      const g = buildUndirectedGraph(rng, V, kind);
      const connected = graphIsConnected(V, g.adj);
      const E = g.edges.length;
      const isTree = connected && E === V - 1;
      const parts = distributePoints([
        numPart('edges', 'Số cạnh E =', E, 0),
        choicePart('tree', 'Đồ thị này có phải là CÂY không?', ['Không phải cây', 'Là cây'], isTree ? 1 : 0, 0, { trap: 'graph_tree', connected, E, V })
      ], pts);
      return {
        prompt: `<p>Cho đồ thị vô hướng gồm <code>V = ${V}</code> đỉnh (<code>0..${V - 1}</code>):</p>
${formatAdjListHTML(V, g.adj)}
<p>Đếm số cạnh <code>E</code> và xác định đồ thị này có phải là một <b>cây</b> hay không.</p>`,
        parts,
        solution: `<p>Tổng bậc = ${E * 2} → <code>E = <b>${E}</b></code> (cần <code>V - 1 = ${V - 1}</code>). Tính liên thông: <b>${connected ? 'liên thông' : 'KHÔNG liên thông'}</b>. Vậy đồ thị <b>${isTree ? 'LÀ CÂY' : 'KHÔNG phải cây'}</b>.</p>`,
        explanation: 'Cây vô hướng phải thỏa ĐỒNG THỜI 2 điều kiện: liên thông VÀ E = V - 1.',
        mistakeGuide: 'Bẫy hay gặp: chỉ kiểm tra <code>E == V - 1</code> mà quên kiểm tra đồ thị có <b>liên thông</b> hay không!',
        patternSign: GROUP_MAP.GRAPH.patternSign
      };
    }

    // BFS or DFS
    const V = lv === 1 ? 5 : 6;
    const g = buildUndirectedGraph(rng, V, 'general');
    const start = randInt(rng, 0, V - 1);
    const isBfs = mode === 'bfs';
    const res = isBfs ? graphBFS(V, g.adj, start) : graphDFS(V, g.adj, start);
    const other = isBfs ? graphDFS(V, g.adj, start) : graphBFS(V, g.adj, start);
    return {
      prompt: `<p>Cho đồ thị vô hướng <code>V = ${V}</code> đỉnh (<code>0..${V - 1}</code>):</p>
${formatAdjListHTML(V, g.adj)}
<p>Thực hiện duyệt <b>${isBfs ? 'BFS (Queue)' : 'DFS (đệ quy)'}</b> xuất phát từ đỉnh <b><code>${start}</code></b>, ưu tiên đỉnh kề có chỉ số <b>nhỏ hơn trước</b>. Ghi thứ tự thăm (cách nhau 1 dấu cách).</p>`,
      parts: [textPart('ord', `${isBfs ? 'BFS' : 'DFS'} từ ${start} =`, res.order.join(' '), seqAccepts(res.order), pts, { trap: isBfs ? 'graph_bfs' : 'graph_dfs', other: other.order.join(' ') })],
      solution: `<ol>${res.steps.map((s) => `<li>${s}</li>`).join('')}</ol><p>Kết quả: <b><code>${res.order.join(' ')}</code></b>.</p>`,
      explanation: isBfs ? 'BFS dùng Queue, đánh dấu visited ngay khi push.' : 'DFS đi sâu theo đỉnh nhỏ nhất chưa thăm rồi mới quay lui.',
      mistakeGuide: isBfs
        ? 'Hay nhầm sang DFS (đi sâu ngay) hoặc quên đánh dấu <code>visited</code> ngay lúc push vào Queue.'
        : 'Hay nhầm sang BFS (duyệt hết lân cận trước khi đi sâu).',
      patternSign: GROUP_MAP.GRAPH.patternSign
    };
  }

  const GEN_FN = {
    BIGO: genBIGO,
    STACK: genSTACK,
    QUEUE: genQUEUE,
    LIST: genLIST,
    REC: genREC,
    SORT: genSORT,
    SEARCH: genSEARCH,
    TREE: genTREE,
    GRAPH: genGRAPH
  };

  /* ============================== 6. BUILD 225 EXERCISES & MOCK EXAMS ============================== */
  function makeExercise(g, no) {
    const seed = (g.index + 1) * 10000 + no * 137 + 17;
    const rng = mulberry32(seed);
    const lv = levelOf(no);
    const numStr = pad2(no);
    const gLow = g.id.toLowerCase();
    const code = `ET-${g.id}-${numStr}`;
    const eid = `et-bt-${gLow}-${numStr}`;
    const qid = `${eid}-q1`;
    const body = GEN_FN[g.id](rng, lv, 10);
    return {
      id: eid,
      code,
      title: `${code} · ${g.plain} (${LV_NAME[lv]})`,
      kind: 'practice',
      group: g.id,
      no,
      level: lv,
      duration: g.minutes,
      note: `Dạng ${g.id} · Mức ${LV_NAME[lv]} · Chấm tự động thang 10 điểm`,
      questions: [
        {
          id: qid,
          type: 'short',
          points: 10,
          practiceGroup: g.id,
          lessonIds: [g.lessonId],
          prompt: body.prompt,
          parts: body.parts,
          solution: body.solution,
          explanation: body.explanation,
          mistakeGuide: body.mistakeGuide,
          patternSign: body.patternSign
        }
      ]
    };
  }

  function buildAll() {
    const out = [];
    GROUPS.forEach((g) => {
      for (let no = 1; no <= PER_GROUP; no++) {
        out.push(makeExercise(g, no));
      }
    });
    return out;
  }

  function buildMockFromPlan(id, title, note, plan, baseSeed) {
    const questions = plan.map((item, idx) => {
      const g = GROUP_MAP[item.group];
      const seed = baseSeed + idx * 31;
      const rng = mulberry32(seed);
      const body = GEN_FN[item.group](rng, item.lv, 1);
      return {
        id: `${id}-q${idx + 1}`,
        type: 'short',
        points: 1,
        practiceGroup: item.group,
        lessonIds: [g.lessonId],
        prompt: `<p><b>Câu ${idx + 1} (${g.id} · ${LV_NAME[item.lv]}).</b></p>` + body.prompt,
        parts: body.parts,
        solution: body.solution,
        explanation: body.explanation,
        mistakeGuide: body.mistakeGuide,
        patternSign: body.patternSign
      };
    });
    return {
      id,
      title,
      kind: 'mock',
      _etGenMock: true,
      duration: 30,
      note,
      questions
    };
  }

  const FIXED_MOCK_SPECS = [
    {
      num: 3,
      id: 'et-lms-03',
      title: 'Đề minh họa tự biên #3 — Chuẩn LMS 11 câu (Tổng hợp Ch.1–Ch.9)',
      note: '11 câu tự chấm phủ đủ 9 dạng kiến thức Ch.1–Ch.9, bám format đề LMS 30 phút (1đ/câu = 11đ).',
      plan: [
        { group: 'BIGO', lv: 2 }, { group: 'BIGO', lv: 1 }, { group: 'STACK', lv: 2 },
        { group: 'QUEUE', lv: 2 }, { group: 'LIST', lv: 2 }, { group: 'REC', lv: 2 },
        { group: 'SORT', lv: 2 }, { group: 'SORT', lv: 2 }, { group: 'SEARCH', lv: 2 },
        { group: 'TREE', lv: 2 }, { group: 'GRAPH', lv: 2 }
      ]
    },
    {
      num: 4,
      id: 'et-lms-04',
      title: 'Đề minh họa tự biên #4 — Bẫy code C++ & Trace thuật toán',
      note: 'Tập trung các bẫy kinh điển: biên vòng lặp, stack.cpp Peek bug, queue đầy giả, BubbleSort phải→trái, Tháp Hà Nội n==0.',
      plan: [
        { group: 'BIGO', lv: 2 }, { group: 'STACK', lv: 2 }, { group: 'STACK', lv: 3 },
        { group: 'QUEUE', lv: 2 }, { group: 'QUEUE', lv: 3 }, { group: 'LIST', lv: 2 },
        { group: 'REC', lv: 2 }, { group: 'REC', lv: 3 }, { group: 'SORT', lv: 2 },
        { group: 'SEARCH', lv: 2 }, { group: 'TREE', lv: 2 }
      ]
    },
    {
      num: 5,
      id: 'et-lms-05',
      title: 'Đề minh họa tự biên #5 — Chuyên sâu Sắp xếp, Tìm kiếm, Cây & Đồ thị',
      note: 'Trọng tâm phần sau giáo trình (Ch.6–Ch.9): Selection/Bubble/Quick/HeapSort, Binary Search, BST, Hash, Tree, BFS/DFS.',
      plan: [
        { group: 'SORT', lv: 2 }, { group: 'SORT', lv: 2 }, { group: 'SORT', lv: 3 },
        { group: 'SORT', lv: 3 }, { group: 'SEARCH', lv: 2 }, { group: 'SEARCH', lv: 3 },
        { group: 'TREE', lv: 2 }, { group: 'TREE', lv: 3 }, { group: 'GRAPH', lv: 2 },
        { group: 'GRAPH', lv: 2 }, { group: 'GRAPH', lv: 3 }
      ]
    },
    {
      num: 6,
      id: 'et-lms-06',
      title: 'Đề minh họa tự biên #6 — Thử sức Nâng cao (Tổng ôn trước thi)',
      note: 'Bộ 11 câu mức Nâng cao & Chuẩn thi toàn diện để kiểm tra phản xạ trước khi bước vào phòng thi.',
      plan: [
        { group: 'BIGO', lv: 3 }, { group: 'STACK', lv: 3 }, { group: 'QUEUE', lv: 3 },
        { group: 'LIST', lv: 3 }, { group: 'REC', lv: 3 }, { group: 'SORT', lv: 3 },
        { group: 'SORT', lv: 3 }, { group: 'SEARCH', lv: 3 }, { group: 'TREE', lv: 3 },
        { group: 'GRAPH', lv: 3 }, { group: 'GRAPH', lv: 2 }
      ]
    }
  ];

  function buildFixedMocks() {
    return FIXED_MOCK_SPECS.map((sp) =>
      buildMockFromPlan(sp.id, sp.title, sp.note, sp.plan, 500000 + sp.num * 1000)
    );
  }

  /* ============================== 7. ENRICH EXISTING et-lms-01 & et-lms-02 ============================== */
  const EXISTING_Q_META = {
    'et1-q1': {
      practiceGroup: 'BIGO',
      mistakeGuide: 'Kiểm tra lại biên <code>&lt;</code> của vòng <code>i *= 2</code> (1, 2, 4, 8 là 4 lần chứ không phải 5) và so đúng <code>count &lt; O[i] + 1</code>.',
      patternSign: GROUP_MAP.BIGO.patternSign
    },
    'et1-q2': {
      practiceGroup: 'BIGO',
      mistakeGuide: 'Đừng quên trừ chỉ số bắt đầu <code>b = 2</code>: <code>1000 + (7 − 2)×4 = 1020</code>, không phải <code>1028</code>.',
      patternSign: GROUP_MAP.BIGO.patternSign
    },
    'et1-q3': {
      practiceGroup: 'BIGO',
      mistakeGuide: '<code>j</code> chạy từ <code>i + 1</code> nên không đếm ngược <code>(j, i)</code> và không tự cộng <code>5 + 5</code>.',
      patternSign: GROUP_MAP.BIGO.patternSign
    },
    'et1-q4': {
      practiceGroup: 'STACK',
      mistakeGuide: 'Vẽ lại mảng Stack sau từng lệnh Pop: ký tự <code>C</code> vẫn nằm dưới <code>E</code> nên <code>E</code> ra trước <code>C</code>.',
      patternSign: GROUP_MAP.STACK.patternSign
    },
    'et1-q5': {
      practiceGroup: 'STACK',
      mistakeGuide: 'Số dư thu được theo thứ tự ngược (1, 0, 1, 1); khi pop ra khỏi Stack phải đảo thành <code>1101</code>.',
      patternSign: GROUP_MAP.STACK.patternSign
    },
    'et1-q6': {
      practiceGroup: 'STACK',
      mistakeGuide: 'Phân biệt bản đúng <code>stack.c</code> dùng <code>data[top]</code> và bug off-by-one <code>stack.cpp</code> dùng <code>data[top - 1]</code>.',
      patternSign: GROUP_MAP.STACK.patternSign
    },
    'et1-q7': {
      practiceGroup: 'QUEUE',
      mistakeGuide: 'Queue là FIFO: mỗi <code>Dequeue</code> tăng <code>front</code> lên 1 và lấy phần tử vào trước.',
      patternSign: GROUP_MAP.QUEUE.patternSign
    },
    'et1-q8': {
      practiceGroup: 'LIST',
      mistakeGuide: 'Vẽ hộp mũi tên sau mỗi lệnh để tránh nhầm giữa chèn đầu (<code>AddFirst</code>) và chèn cuối (<code>AddLast</code>).',
      patternSign: GROUP_MAP.LIST.patternSign
    },
    'et1-q9': {
      practiceGroup: 'REC',
      mistakeGuide: 'Viết tuần tự từ <code>F(1)=1, F(2)=1</code> đến <code>F(10)=55</code> để tránh lệch 1 chỉ số.',
      patternSign: GROUP_MAP.REC.patternSign
    },
    'et1-q10': {
      practiceGroup: 'REC',
      mistakeGuide: 'Base case <code>n == 1</code> cho cả <code>moveOne</code> lẫn <code>cnt</code> đều bằng <code>2<sup>n</sup> − 1 = 15</code> (không phải 31).',
      patternSign: GROUP_MAP.REC.patternSign
    },
    'et2-q1': {
      practiceGroup: 'SORT',
      mistakeGuide: 'Selection Sort chỉ swap đúng 1 lần vào cuối mỗi vòng lặp ngoài <code>i</code>.',
      patternSign: GROUP_MAP.SORT.patternSign
    },
    'et2-q2': {
      practiceGroup: 'SORT',
      mistakeGuide: 'Sau vòng <code>i</code>, đoạn <code>v[0..i]</code> đã tăng dần; phần sau giữ nguyên vị trí.',
      patternSign: GROUP_MAP.SORT.patternSign
    },
    'et2-q3': {
      practiceGroup: 'SORT',
      mistakeGuide: 'BubbleSort trong <code>ctdlgt.js</code> quét <b>phải → trái</b> (đẩy min lên <code>v[i]</code>), không đẩy max xuống cuối!',
      patternSign: GROUP_MAP.SORT.patternSign
    },
    'et2-q4': {
      practiceGroup: 'SORT',
      mistakeGuide: 'Cuối <code>part</code> luôn gọi <code>swap(v[j], v[l])</code> và trả về <code>j</code> (mọi số trái <code>j</code> ≤ chốt, phải <code>j</code> > chốt).',
      patternSign: GROUP_MAP.SORT.patternSign
    },
    'et2-q5': {
      practiceGroup: 'SORT',
      mistakeGuide: 'HeapSort 0-indexed kéo con <b>lớn hơn</b> (Max-Heap) ở vị trí <code>2i+1</code> hoặc <code>2i+2</code> lên trên.',
      patternSign: GROUP_MAP.SORT.patternSign
    },
    'et2-q6': {
      practiceGroup: 'SEARCH',
      mistakeGuide: 'Trả chuỗi <b>chỉ số</b> <code>mid</code> (không phải giá trị <code>A[mid]</code>), cập nhật <code>l = mid + 1</code> hoặc <code>r = mid - 1</code>.',
      patternSign: GROUP_MAP.SEARCH.patternSign
    },
    'et2-q7': {
      practiceGroup: 'TREE',
      mistakeGuide: '0-indexed dùng <code>2i+1</code> (trái), <code>2i+2</code> (phải), <code>floor((i-1)/2)</code> (cha) — không dùng <code>2i</code>.',
      patternSign: GROUP_MAP.TREE.patternSign
    },
    'et2-q8': {
      practiceGroup: 'TREE',
      mistakeGuide: 'Mã <code>"012"</code> là NLR: luôn thăm gốc trước, xong cả nhánh trái mới sang nhánh phải.',
      patternSign: GROUP_MAP.TREE.patternSign
    },
    'et2-q9': {
      practiceGroup: 'TREE',
      mistakeGuide: 'Kiểm tra gốc <code>1</code>: ở LNR nằm giữa 2 nhánh, ở LRN nằm cuối cùng.',
      patternSign: GROUP_MAP.TREE.patternSign
    },
    'et2-q10': {
      practiceGroup: 'SEARCH',
      mistakeGuide: 'NLR thể hiện cấu trúc gốc → trái → phải (khác LNR tăng dần); nhớ phép chia dư <code>% 7</code>.',
      patternSign: GROUP_MAP.SEARCH.patternSign
    }
  };

  function enrichExistingExams(subject) {
    (subject.exams || []).forEach((e) => {
      if (e.id !== 'et-lms-01' && e.id !== 'et-lms-02') return;
      (e.questions || []).forEach((q) => {
        const meta = EXISTING_Q_META[q.id];
        if (!meta) return;
        q.practiceGroup = meta.practiceGroup;
        q.mistakeGuide = meta.mistakeGuide;
        q.patternSign = meta.patternSign;
        if (!q.lessonIds || !q.lessonIds.length) {
          const g = GROUP_MAP[meta.practiceGroup];
          if (g) q.lessonIds = [g.lessonId];
        }
      });
    });
  }

  /* ============================== 8. SMART TRAP DETECTOR ============================== */
  function diagnoseWrongPart(q, part, userRawVal) {
    const raw = String(userRawVal == null ? '' : userRawVal).trim();
    if (!raw) return 'Bạn để trống ý này.';

    const m = (part && part._meta) || {};
    const nUser = parseNumLocal(raw);
    const tUser = normTxtLocal(raw);

    // Specific metadata-driven detectors
    if (m.trap === 'addr1d' && isFinite(nUser)) {
      if (nUser === m.Lb + m.k * m.c) return `Bẫy: bạn quên trừ chỉ số bắt đầu <code>b = ${m.b}</code> (đang tính <code>L<sub>b</sub> + k×c</code> thay vì <code>L<sub>b</sub> + (k−b)×c</code>)!`;
      if (nUser === m.Lb + (m.k - m.b + 1) * m.c) return `Bẫy off-by-one: bạn cộng thừa 1 phần tử (<code>(k−b+1)×c</code>).`;
      if (nUser === m.Lb + (m.k - m.b)) return `Bẫy: bạn quên nhân kích thước mỗi phần tử <code>c = ${m.c}</code> byte.`;
    }
    if (m.trap === 'addr2d' && isFinite(nUser)) {
      if (nUser === m.L0 + (m.rIdx * m.rows + m.cIdx) * m.c) return `Bẫy: bạn nhân nhầm chỉ số hàng với <b>số hàng</b> (${m.rows}) thay vì <b>số cột</b> (${m.cols})!`;
      if (nUser === m.L0 + (m.cIdx * m.rows + m.rIdx) * m.c) return `Bẫy: bạn đang tính theo <b>column-major</b> (ưu tiên cột), đề yêu cầu <b>row-major</b> (ưu tiên hàng).`;
    }
    if (m.trap === 'checksum' && isFinite(nUser) && nUser === m.doubleCnt) {
      return 'Bẫy: bạn đang đếm trùng cả cặp ngược <code>(j, i)</code> hoặc tự cộng <code>v[i] + v[i]</code> (vòng trong phải bắt đầu từ <code>j = i + 1</code>).';
    }
    if (m.trap === 'peek_ok' && isFinite(nUser) && nUser === m.bugVal) {
      return 'Bẫy <code>stack.cpp</code>: bạn đang đọc <code>data[top - 1]</code> (phần tử dưới đỉnh) thay vì <code>data[top]</code>!';
    }
    if (m.trap === 'peek_bug' && isFinite(nUser) && nUser === m.topVal) {
      return 'Chú ý: ý này hỏi đúng bug off-by-one <code>data[top - 1]</code> trong <code>stack.cpp</code> (phần tử ngay dưới đỉnh).';
    }
    if (m.trap === 'stack_seq' && tUser === normTxtLocal(m.rev)) {
      return 'Bẫy: bạn ghi ngược thứ tự các ký tự Pop ra (hoặc nhầm LIFO/FIFO).';
    }
    if (m.trap === 'base_conv' && tUser === normTxtLocal(m.wrongFIFO)) {
      return 'Bẫy: bạn ghi số dư theo thứ tự Push mà quên đảo ngược khi Pop ra khỏi Stack!';
    }
    if (m.trap === 'queue_cnt' && isFinite(nUser) && nUser === m.wrongDiff) {
      return 'Bẫy off-by-one: công thức số phần tử Queue là <code>rear − front + 1</code> (bạn thiếu <code>+ 1</code>).';
    }
    if (m.trap === 'queue_nx' && isFinite(nUser) && nUser === m.lastEnq) {
      return 'Bẫy: bạn đang lấy phần tử vào sau cùng (kiểu Stack LIFO), nhưng Queue là <b>FIFO</b>!';
    }
    if (m.trap === 'false_full' && Number(raw) === 0) {
      return 'Bẫy "đầy giả": dù còn ô trống phía trước nhưng bản tuyến tính chỉ kiểm tra <code>rear == MAX - 1</code> nên trả <code>true</code>!';
    }
    if (m.trap === 'circ_rr' && isFinite(nUser) && nUser >= m.cap) {
      return `Bẫy hàng đợi vòng: bạn quên chia lấy dư <code>% ${m.cap}</code> nên chỉ số vượt quá <code>CAP - 1</code>.`;
    }
    if (m.trap === 'list_bin' && (tUser === normTxtLocal(m.wrongOrder) || (m.wrongCompact && tUser === normTxtLocal(m.wrongCompact)))) {
      return 'Bẫy: bạn ghi ngược dãy bit — <code>AddFirst</code> đẩy bit cao lên đầu danh sách nên thứ tự phải đảo ngược!';
    }
    if (m.trap === 'list_seq' && tUser === normTxtLocal(m.rev)) {
      return 'Bẫy: bạn đọc ngược từ <code>tail → head</code> thay vì <code>head → tail</code>.';
    }
    if (m.trap === 'list_head' && isFinite(nUser) && nUser === m.tailVal) {
      return 'Bạn đang ghi giá trị của <code>tail</code> thay vì <code>head</code>.';
    }
    if (m.trap === 'list_tail' && isFinite(nUser) && nUser === m.headVal) {
      return 'Bạn đang ghi giá trị của <code>head</code> thay vì <code>tail</code>.';
    }
    if (m.trap === 'rec_cout' && tUser === normTxtLocal(m.rev)) {
      return m.before
        ? 'Bẫy: lệnh <code>cout</code> nằm <b>trước</b> lời gọi đệ quy nên phải in giảm dần (đi vào), không phải tăng dần!'
        : 'Bẫy: lệnh <code>cout</code> nằm <b>sau</b> lời gọi đệ quy nên phải in tăng dần (khi quay về từ Call Stack)!';
    }
    if (m.trap === 'fib_cnt' && isFinite(nUser) && nUser === m.val) {
      return 'Bẫy: bạn nhập giá trị <code>F(n)</code> thay vì <b>số lời gọi hàm</b> (<code>cnt = 2·F(n) − 1</code>).';
    }
    if (m.trap === 'hanoi_cnt' && isFinite(nUser) && nUser === m.altCnt) {
      return m.baseZero
        ? 'Bẫy điều kiện dừng: đề dùng <code>if (n == 0) return;</code> nên <code>cnt = 2<sup>n+1</sup> − 1</code> chứ không phải <code>2<sup>n</sup> − 1</code>!'
        : 'Bẫy điều kiện dừng: đề dùng <code>if (n == 1)</code> (không đệ quy xuống 0) nên <code>cnt = 2<sup>n</sup> − 1</code>!';
    }
    if (m.trap === 'bubble_vst' && tUser === normTxtLocal(m.wrongLTR)) {
      return 'Bẫy kinh điển <code>ctdlgt.js</code>: bạn đang chạy BubbleSort <b>trái → phải</b> (đẩy max về cuối). Code thầy quét <b>phải → trái</b> đẩy min lên đầu <code>i</code>!';
    }
    if (m.trap === 'heap_max' && tUser === normTxtLocal(m.wrongMinHeap)) {
      return 'Bẫy: bạn đang dựng <b>Min-Heap</b> thay vì <b>Max-Heap</b> (cha phải ≥ hai con).';
    }
    if (m.trap === 'heap_extract' && tUser === normTxtLocal(m.onlyBuilt)) {
      return 'Bạn mới dừng ở bước dựng Max-Heap, chưa swap phần tử lớn nhất xuống cuối và gọi <code>buildheap(v, 0, n-1)</code>.';
    }
    if (m.trap === 'bsearch_mids' && tUser === normTxtLocal(m.midVals)) {
      return 'Bẫy: bạn ghi chuỗi <b>giá trị <code>A[mid]</code></b> thay vì chuỗi <b>chỉ số <code>mid</code></b>!';
    }
    if (m.trap === 'bsearch_pos' && isFinite(nUser) && nUser === m.targetVal) {
      return 'Bẫy: bạn nhập giá trị cần tìm thay vì <b>chỉ số vị trí</b> (hoặc <code>-1</code> nếu không thấy).';
    }
    if (m.trap === 'bst_trav') {
      if (m.travCode === '102' && tUser === normTxtLocal(m.nlr)) return 'Bẫy: bạn ghi nhầm thứ tự <b>NLR</b> thay vì <b>LNR</b> (LNR của BST luôn tăng dần!).';
      if (m.travCode === '012' && tUser === normTxtLocal(m.lnr)) return 'Bẫy: bạn ghi nhầm thứ tự <b>LNR</b> (tăng dần) thay vì <b>NLR</b> (gốc → trái → phải).';
      if (m.travCode === '120' && (tUser === normTxtLocal(m.nlr) || tUser === normTxtLocal(m.lnr))) return 'Bẫy: bạn ghi nhầm thứ tự <b>NLR/LNR</b> thay vì <b>LRN</b> (gốc luôn đứng cuối cùng!).';
    }
    if (m.trap === 'hash_probe' && isFinite(nUser) && nUser === m.rawMod) {
      return 'Bẫy va chạm: bạn chỉ tính <code>k % M</code> mà quên dò tuyến tính sang ô trống kế tiếp!';
    }
    if (m.trap === 'tree_idx_child' && isFinite(nUser) && nUser === m.wrongLeft1) {
      return 'Bẫy chỉ số: bạn đang dùng công thức 1-indexed (<code>2i</code>) thay vì 0-indexed (<code>2i + 1</code>)!';
    }
    if (m.trap === 'tree_trav') {
      if (m.code !== '012' && tUser === normTxtLocal(m.nlr)) return 'Bẫy mã duyệt: bạn đang nhập <b>NLR ("012")</b>.';
      if (m.code !== '102' && tUser === normTxtLocal(m.lnr)) return 'Bẫy mã duyệt: bạn đang nhập <b>LNR ("102")</b>.';
      if (m.code !== '120' && tUser === normTxtLocal(m.lrn)) return 'Bẫy mã duyệt: bạn đang nhập <b>LRN ("120")</b>.';
    }
    if ((m.trap === 'graph_bfs' || m.trap === 'graph_dfs') && tUser === normTxtLocal(m.other)) {
      return m.trap === 'graph_bfs'
        ? 'Bẫy: bạn đang duyệt theo <b>DFS</b> (đi sâu) thay vì <b>BFS</b> (Queue theo từng lớp)!'
        : 'Bẫy: bạn đang duyệt theo <b>BFS</b> (theo lớp) thay vì <b>DFS</b> (đệ quy đi sâu)!';
    }
    if (m.trap === 'graph_edges' && isFinite(nUser) && nUser === m.sumDeg) {
      return 'Bẫy ma trận kề vô hướng: bạn quên chia đôi tổng số ô <code>1</code> (mỗi cạnh đếm 2 lần)!';
    }
    if (m.trap === 'graph_tree' && !m.connected && m.E === m.V - 1) {
      return 'Bẫy kinh điển: đồ thị này có <code>E = V − 1</code> nhưng <b>KHÔNG liên thông</b> nên không phải là cây!';
    }

    // Fallback detectors for existing et-lms-01 / et-lms-02 questions
    if (q && q.id === 'et1-q2' && isFinite(nUser) && nUser === 1028) {
      return 'Bẫy: bạn quên trừ chỉ số bắt đầu <code>b = 2</code> (1000 + 7×4 = 1028 thay vì 1000 + (7−2)×4 = 1020).';
    }
    if (q && q.id === 'et1-q5' && tUser === '1011') {
      return 'Bẫy: bạn chưa đảo ngược dãy số dư khi pop ra khỏi Stack!';
    }
    if (q && q.id === 'et1-q6' && part && part.id === 'ok' && isFinite(nUser) && nUser === 20) {
      return 'Bẫy <code>stack.cpp</code>: bạn đang đọc <code>data[top - 1]</code> (phần tử dưới đỉnh) thay vì <code>data[top]</code> (= 30)!';
    }
    if (q && q.id === 'et1-q6' && part && part.id === 'bug' && isFinite(nUser) && nUser === 30) {
      return 'Chú ý: ý này hỏi đúng bug off-by-one <code>data[top - 1]</code> trong <code>stack.cpp</code> (= 20).';
    }
    if (q && q.id === 'et1-q10' && isFinite(nUser) && nUser === 31) {
      return 'Bẫy điều kiện dừng: đề dùng <code>if (n == 1)</code> nên <code>cnt = 2⁴ − 1 = 15</code> (không phải 31).';
    }
    if (q && q.id === 'et2-q3' && tUser === '1 4 2 3 5') {
      return 'Bẫy <code>ctdlgt.js</code>: bạn đang chạy BubbleSort trái → phải thay vì phải → trái!';
    }

    if (!part) return `Bạn nhập <code>${escapeHtml(raw)}</code>.`;
    const ansDisplay = part.kind === 'choice'
      ? (part.options || [])[part.answer]
      : part.answer;
    const userDisplay = part.kind === 'choice'
      ? (part.options || [])[Number(raw)] || raw
      : raw;
    return `Bạn nhập <code>${escapeHtml(userDisplay)}</code> ≠ đáp án đúng <code>${escapeHtml(ansDisplay)}</code>.`;
  }

  /* ============================== 9. CUSTOM MOCK EXAMS (LOCALSTORAGE) ============================== */
  function loadCustomExams() {
    try {
      const arr = JSON.parse(localStorage.getItem(KEY_CUSTOM_EXAMS) || '[]');
      if (!Array.isArray(arr)) return [];
      return arr
        .filter((c) => c && typeof c === 'object' && /^et-custom-[a-z0-9]+$/i.test(String(c.id || '')) && Number.isFinite(Number(c.seed)))
        .map((c) => ({
          id: String(c.id),
          seed: Number(c.seed),
          mode: ['mixed', 'basic', 'hard', 'weak'].includes(c.mode) ? c.mode : 'mixed',
          title: String(c.title || 'Đề tự tạo'),
          createdAt: Number(c.createdAt) || Date.now(),
          focusGroups: Array.isArray(c.focusGroups) ? c.focusGroups.filter((g) => GROUP_MAP[g]) : []
        }))
        .slice(0, MAX_CUSTOM_EXAMS);
    } catch (e) {
      return [];
    }
  }
  function saveCustomExams(arr) {
    try {
      localStorage.setItem(KEY_CUSTOM_EXAMS, JSON.stringify((arr || []).slice(0, MAX_CUSTOM_EXAMS)));
    } catch (e) { /* ignore */ }
  }

  function detectWeakGroups() {
    const counts = {};
    const bump = (gid, w) => { if (gid && GROUP_MAP[gid]) counts[gid] = (counts[gid] || 0) + (w || 1); };

    if (typeof P !== 'undefined' && P && Array.isArray(P.mistakes)) {
      P.mistakes.forEach((m) => {
        if (!m || m.sid !== SID || m.resolved) return;
        const ix = typeof SUBJ === 'function' ? SUBJ(SID) : null;
        const ex = ix && ix.examMap && ix.examMap[m.eid];
        const q = ex && (ex.questions || []).find((x) => x.id === m.qid);
        if (q && q.practiceGroup) bump(q.practiceGroup, m.count || 1);
        else if (ex && ex.group) bump(ex.group, m.count || 1);
      });
    }
    if (typeof P !== 'undefined' && P && P.attempts) {
      const ix = typeof SUBJ === 'function' ? SUBJ(SID) : null;
      if (ix) {
        Object.keys(P.attempts).forEach((k) => {
          if (!k.startsWith(SID + '|')) return;
          const eid = k.slice(SID.length + 1);
          const ex = ix.examMap && ix.examMap[eid];
          if (!ex) return;
          const arr = P.attempts[k] || [];
          const last = arr[arr.length - 1];
          if (!last || typeof questionScore !== 'function') return;
          (ex.questions || []).forEach((q) => {
            if (questionScore(q, last) + 1e-9 < Number(q.points || 0)) {
              bump(q.practiceGroup || ex.group, 1);
            }
          });
        });
      }
    }
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([gid]) => gid);
  }

  function makePlanForCustomMock(mode, seed, focusGroups) {
    const rng = mulberry32(seed + 777);
    const allIds = GROUPS.map((g) => g.id);
    if (mode === 'basic') {
      const extra = shuffle(rng, allIds).slice(0, 2);
      return shuffle(rng, allIds.concat(extra)).map((gid) => ({ group: gid, lv: 1 }));
    }
    if (mode === 'hard') {
      const extra = shuffle(rng, ['SORT', 'SEARCH', 'TREE', 'GRAPH', 'REC']).slice(0, 2);
      return shuffle(rng, allIds.concat(extra)).map((gid) => ({ group: gid, lv: 3 }));
    }
    if (mode === 'weak' && focusGroups && focusGroups.length) {
      const plan = [];
      for (let i = 0; i < 11; i++) {
        const gid = focusGroups[i % focusGroups.length];
        plan.push({ group: gid, lv: i < 4 ? 1 : i < 8 ? 2 : 3 });
      }
      return plan;
    }
    // mixed (chuẩn thi 11 câu phủ 9 dạng)
    const extra = shuffle(rng, ['BIGO', 'SORT', 'SEARCH', 'TREE', 'GRAPH']).slice(0, 2);
    return shuffle(rng, allIds.concat(extra)).map((gid, i) => ({
      group: gid,
      lv: i < 3 ? 1 : i < 9 ? 2 : 3
    }));
  }

  function rebuildCustomMock(meta) {
    const modeLabel = meta.mode === 'basic'
      ? 'Cơ bản'
      : meta.mode === 'hard'
        ? 'Nâng cao'
        : meta.mode === 'weak'
          ? `Ôn dạng yếu (${(meta.focusGroups || []).slice(0, 4).join(', ')})`
          : 'Chuẩn thi hỗn hợp';
    const plan = makePlanForCustomMock(meta.mode, meta.seed, meta.focusGroups);
    return buildMockFromPlan(
      meta.id,
      meta.title,
      `Đề tự tạo · Chế độ: ${modeLabel} · 11 câu · 30 phút (seed #${meta.seed})`,
      plan,
      meta.seed
    );
  }

  /* ============================== 10. UI HELPERS (BROWSER ONLY) ============================== */
  let PRACTICE_FILTER = 'all'; // 'all' | 'todo' | 'wrong'

  function getReturnState() {
    try {
      const raw = sessionStorage.getItem(KEY_RETURN);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }
  function setReturnState(obj) {
    try {
      sessionStorage.setItem(KEY_RETURN, JSON.stringify(obj));
    } catch (e) { /* ignore */ }
  }
  function clearReturnState() {
    try { sessionStorage.removeItem(KEY_RETURN); } catch (e) { /* ignore */ }
  }

  function getPracticeStatus(eid) {
    const k = exKey(SID, eid);
    const at = (P.attempts && P.attempts[k]) || [];
    const best = at.length ? Math.max(...at.map((a) => a.score)) : null;
    const draft = !!(P.drafts && P.drafts[k]) || !!(P.pending && P.pending[k]);
    return { at, best, draft };
  }

  function purgeExamFromPlan(eid) {
    if (!eid || typeof P === 'undefined' || !P || !P.plan || !P.plan[SID]) return;
    const ps = P.plan[SID];
    let changed = false;
    if (Array.isArray(ps.days)) {
      ps.days.forEach((d) => {
        if (!d || !Array.isArray(d.tasks)) return;
        const before = d.tasks.length;
        d.tasks = d.tasks.filter((t) => !(t && t.type === 'exam' && t.ref === eid));
        if (d.tasks.length !== before) changed = true;
      });
    }
    if (changed) ps.gen = '';
  }

  function pickSimilarExercises(groupId, excludeEid, maxCount) {
    const ix = SUBJ(SID);
    if (!ix) return [];
    const all = ix.subject.exams
      .filter((e) => isPractice(e) && e.group === groupId && e.id !== excludeEid)
      .sort((a, b) => a.no - b.no);
    const result = [];
    const isFreshUndone = (e) => { const st = getPracticeStatus(e.id); return st.best == null && !st.draft; };
    const isAnyUndone = (e) => getPracticeStatus(e.id).best == null;
    // 1. Prefer 1 completely untouched exercise per level (1, 2, 3)
    [1, 2, 3].forEach((lv) => {
      if (result.length >= maxCount) return;
      const fresh = all.filter((e) => e.level === lv && isFreshUndone(e));
      if (fresh.length) result.push(fresh[0]);
    });
    // 2. Fill remaining from any untouched exercise
    all.forEach((e) => {
      if (result.length >= maxCount || result.some((r) => r.id === e.id)) return;
      if (isFreshUndone(e)) result.push(e);
    });
    // 3. Fill remaining from undone (even if pending/draft)
    all.forEach((e) => {
      if (result.length >= maxCount || result.some((r) => r.id === e.id)) return;
      if (isAnyUndone(e)) result.push(e);
    });
    // 4. Fill remaining sorted ascending by best score
    all.slice()
      .sort((a, b) => {
        const sa = getPracticeStatus(a.id).best ?? -1;
        const sb = getPracticeStatus(b.id).best ?? -1;
        return sa - sb || a.no - b.no;
      })
      .forEach((e) => {
        if (result.length >= maxCount || result.some((r) => r.id === e.id)) return;
        result.push(e);
      });
    return result;
  }

  function normalizeTextSuperscripts(s) {
    return String(s == null ? '' : s)
      .replace(/\u00B2/g, '^2')
      .replace(/\u00B3/g, '^3')
      .replace(/\u207F/g, '^n')
      .replace(/\u2082/g, '2');
  }

  /* ============================== 11. HOST APP HOOKS (SAFE FOR hsys & ett) ============================== */
  function getAdjacentPractice(e) {
    if (!e || !e.group) return { prev: null, next: null };
    const g = GROUP_MAP[e.group];
    if (!g) return { prev: null, next: null };
    const gLow = g.id.toLowerCase();
    const prev = e.no > 1
      ? getExam(SID, `et-bt-${gLow}-${pad2(e.no - 1)}`)
      : null;
    let next = null;
    if (e.no < PER_GROUP) {
      next = getExam(SID, `et-bt-${gLow}-${pad2(e.no + 1)}`);
    } else {
      const nextGroup = GROUPS[(g.index + 1) % GROUPS.length];
      if (nextGroup) next = getExam(SID, `et-bt-${nextGroup.id.toLowerCase()}-01`);
    }
    return { prev, next };
  }

  function renderPracticePartInputs(q, d) {
    const v = (d.short || {})[q.id] || {};
    return (q.parts || []).map((p) => {
      const val = v[p.id] == null ? '' : v[p.id];
      const field = p.kind === 'choice'
        ? `<select data-input="short" data-qid="${esc(q.id)}" data-pid="${esc(p.id)}" data-qi="0" class="${C.input} !w-auto min-w-[12rem]"><option value="">— chọn —</option>${(p.options || []).map((o, oi) => `<option value="${oi}" ${String(val) === String(oi) ? 'selected' : ''}>${esc(plain(o))}</option>`).join('')}</select>`
        : `<input data-input="short" data-etp-submit-enter="1" data-qid="${esc(q.id)}" data-pid="${esc(p.id)}" data-qi="0" value="${esc(val)}" ${p.kind === 'num' ? 'inputmode="decimal" placeholder="Nhập số"' : 'placeholder="Nhập đáp án"'} autocomplete="off" class="${C.input} !w-44 font-mono">`;
      return `<div class="et-prac-input-row">
        <div class="prose-lesson flex-1 min-w-[9rem] !leading-snug font-medium">${p.label}</div>
        <div class="flex items-center gap-2">${field}${p.unit ? `<span class="text-sm font-medium">${p.unit}</span>` : ''}</div>
      </div>`;
    }).join('');
  }

  function attachHooks() {
    if (typeof gradePart === 'function' && !gradePart.__et2100Wrapped) {
      const origGradePart = gradePart;
      const wrappedGradePart = function (p, v) {
        if (p && p.kind === 'num' && p.tol === 0) {
          if (v == null || String(v).trim() === '') return 'empty';
          const x = typeof parseNum === 'function' ? parseNum(v) : parseNumLocal(v);
          const a = Number(p.answer);
          return isFinite(x) && Math.abs(x - a) <= 1e-9 ? 'ok' : 'wrong';
        }
        if (p && p.kind === 'text' && v != null) {
          return origGradePart(p, normalizeTextSuperscripts(v));
        }
        return origGradePart.apply(this, arguments);
      };
      wrappedGradePart.__et2100Wrapped = true;
      gradePart = wrappedGradePart;
    }

    if (typeof ACTIONS === 'object' && ACTIONS && typeof ACTIONS['export-content'] === 'function' && !ACTIONS['export-content'].__et2100Wrapped) {
      const origExportContent = ACTIONS['export-content'];
      const wrappedExportContent = function () {
        if (typeof DATA !== 'undefined' && DATA && typeof downloadFile === 'function') {
          const d = JSON.parse(JSON.stringify(DATA));
          (d.subjects || []).forEach((s) => {
            s.exams = (s.exams || []).filter((e) => e && e.kind !== 'practice' && !e._etGenMock);
          });
          downloadFile('onthi-noi-dung.json', JSON.stringify(d, null, 1));
          return;
        }
        return origExportContent.apply(this, arguments);
      };
      wrappedExportContent.__et2100Wrapped = true;
      ACTIONS['export-content'] = wrappedExportContent;
    }
    if (typeof addPracticeExams === 'function') {
      const origAddPracticeExams = addPracticeExams;
      addPracticeExams = function () {
        origAddPracticeExams.apply(this, arguments);
        try {
          if (typeof DATA === 'undefined' || !DATA || !Array.isArray(DATA.subjects)) return;
          const s = DATA.subjects.find((x) => x && x.id === SID);
          if (!s) return;
          s.exams = (s.exams || []).filter((e) => e && e.kind !== 'practice' && !e._etGenMock);
          enrichExistingExams(s);
          buildFixedMocks().forEach((m) => s.exams.push(m));
          loadCustomExams().forEach((meta) => {
            try { s.exams.push(rebuildCustomMock(meta)); } catch (err) { console.warn('ET2100 custom mock rebuild error:', err); }
          });
          buildAll().forEach((ex) => s.exams.push(ex));
        } catch (err) {
          console.error('ET2100 addPracticeExams error:', err);
        }
      };
    }

    if (typeof viewPracticeList === 'function') {
      const origViewPracticeList = viewPracticeList;
      viewPracticeList = function (sid) {
        if (sid !== SID) return origViewPracticeList.apply(this, arguments);
        const ix = SUBJ(sid);
        const list = (ix && ix.subject.exams || []).filter(isPractice);
        if (!list.length) return `<div class="${C.card} p-8 text-center ${C.muted}">Chưa có bài tập theo dạng ET2100.</div>`;

        const byGroup = {};
        list.forEach((e) => { (byGroup[e.group] = byGroup[e.group] || []).push(e); });

        let doneAll = 0;
        let wrongAll = 0;
        list.forEach((e) => {
          const st = getPracticeStatus(e.id);
          if (st.best != null) {
            doneAll++;
            if (st.best + 1e-9 < 10) wrongAll++;
          }
        });
        const todoAll = list.length - doneAll;

        const matchFilter = (st) => {
          if (PRACTICE_FILTER === 'todo') return st.best == null;
          if (PRACTICE_FILTER === 'wrong') return st.best != null && st.best + 1e-9 < 10;
          return true;
        };

        const renderCell = (e) => {
          const s = getPracticeStatus(e.id);
          if (!matchFilter(s)) return '';
          let cls = 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-teal-500';
          if (s.best != null) {
            cls = s.best >= 8
              ? 'bg-teal-600 border-teal-600 text-white'
              : s.best >= 5
                ? 'bg-teal-100 border-teal-300 text-teal-900 dark:bg-teal-900/50 dark:border-teal-700 dark:text-teal-100'
                : 'bg-rose-100 border-rose-300 text-rose-900 dark:bg-rose-900/40 dark:border-rose-800 dark:text-rose-100';
          } else if (s.draft) {
            cls = 'bg-amber-50 border-amber-400 text-amber-900 dark:bg-amber-950/40 dark:text-amber-100';
          }
          const tip = `${e.code} · ${LV_NAME[e.level]}${s.best != null ? ' · cao nhất ' + fmtNum(s.best) + '/10' : ''}`;
          return `<a href="#/s/${sid}/exam/${e.id}" title="${esc(tip)}" class="w-10 h-10 grid place-items-center rounded-lg border text-sm font-semibold ${cls}">${e.no}</a>`;
        };

        const sections = GROUPS.filter((g) => byGroup[g.id]).map((g) => {
          const ex = byGroup[g.id].slice().sort((a, b) => a.no - b.no);
          const sts = ex.map((e) => getPracticeStatus(e.id));
          const done = sts.filter((s) => s.best != null).length;
          const avg = done ? sts.filter((s) => s.best != null).reduce((x, s) => x + s.best, 0) / done : null;
          const todo = ex.filter((e, i) => sts[i].best == null);
          const next = todo.length ? todo[Math.floor(Math.random() * todo.length)] : null;
          const matchingCount = sts.filter(matchFilter).length;
          if (PRACTICE_FILTER !== 'all' && matchingCount === 0) return '';

          const rows = [1, 2, 3].map((lv) => {
            const cells = ex.filter((e) => e.level === lv).map(renderCell).join('');
            if (!cells) return '';
            const rangeText = lv === 1 ? 'bài 1–8' : lv === 2 ? 'bài 9–18' : 'bài 19–25';
            return `
            <div class="flex flex-wrap items-center gap-2 mt-3">
              <div class="w-24 shrink-0 text-xs font-semibold ${C.muted}">${LV_NAME[lv]}<div class="font-normal">${rangeText}</div></div>
              <div class="flex flex-wrap gap-1.5">${cells}</div>
            </div>`;
          }).join('');

          const lesson = ix.lessonMap && ix.lessonMap[g.lessonId];
          return `
          <details data-et-group="${esc(g.id)}" class="${C.card} p-0 mb-3 group-sec" ${PRACTICE_FILTER !== 'all' ? 'open' : ''}>
            <summary class="px-4 py-3 cursor-pointer flex flex-wrap items-center gap-3 list-none">
              <span class="text-2xl leading-none">${esc(g.icon)}</span>
              <span class="flex-1 min-w-[12rem]">
                <span class="block font-semibold">${esc(g.name)} <span class="${C.chip} bg-slate-100 dark:bg-slate-800 ml-1">${esc(g.id)}</span></span>
                <span class="block text-xs ${C.muted}">${esc(g.src)} · ⏱ ${g.minutes} phút/bài</span>
              </span>
              <span class="text-sm text-right"><b>${done}</b>/${ex.length} bài${avg != null ? ` · TB cao nhất <b class="text-teal-700 dark:text-teal-300">${fmtNum(avg)}</b>/10` : ''}</span>
            </summary>
            <div class="px-4 pb-4 border-t border-slate-100 dark:border-slate-800">
              <div class="et-group-sign">
                <div class="et-group-sign-label">🔎 Dấu hiệu nhận biết dạng này</div>
                <div>${g.patternSign}</div>
              </div>
              ${rows}
              <div class="flex flex-wrap gap-2 mt-4">
                ${next ? `<a href="#/s/${sid}/exam/${next.id}" class="${btn('Primary')}">🎲 Bài chưa làm bất kỳ (${esc(next.code)})</a>` : `<span class="text-sm ${C.muted}">🎉 Đã làm hết 25 bài của dạng này</span>`}
                ${lesson ? `<a href="#/s/${sid}/learn/${lesson.id}" class="${btn('Outline')}">📖 Học bài &amp; Visualizer (${esc(lesson.short || lesson.title)})</a>` : ''}
              </div>
            </div>
          </details>`;
        }).join('');

        return `
        <div class="${C.card} p-5 mb-5 bg-gradient-to-br from-teal-50 to-indigo-50 dark:from-teal-950/40 dark:to-indigo-950/40">
          <h2 class="text-lg font-bold">🧮 Bài tập theo dạng ET2100 — ${GROUPS.length} dạng × ${PER_GROUP} bài = ${list.length} bài</h2>
          <p class="text-sm mt-1 text-slate-600 dark:text-slate-300">Sinh tất định theo đúng quy ước code <code>ctdlgt.js</code> của thầy (BubbleSort phải → trái, QuickSort chốt <code>v[l]</code>, Tree 0-indexed mã <code>012/102/120</code>). Mỗi bài thang <b>10 điểm</b>, có tự chấm, chẩn đoán lỗi sai và gợi ý bài tương tự.</p>
          <div class="et-filter-pills">
            <button type="button" data-etp-act="practice-filter" data-filter="all" class="et-filter-pill ${PRACTICE_FILTER === 'all' ? 'is-active' : ''}">Tất cả (${list.length})</button>
            <button type="button" data-etp-act="practice-filter" data-filter="todo" class="et-filter-pill ${PRACTICE_FILTER === 'todo' ? 'is-active' : ''}">Chưa làm (${todoAll})</button>
            <button type="button" data-etp-act="practice-filter" data-filter="wrong" class="et-filter-pill ${PRACTICE_FILTER === 'wrong' ? 'is-active' : ''}">Làm sai (&lt; 10đ) (${wrongAll})</button>
          </div>
          <div class="text-xs ${C.muted} mt-3">Đã làm ${doneAll}/${list.length} bài · Ô xanh đậm ≥ 8đ · xanh nhạt 5–8đ · đỏ &lt; 5đ · vàng: đang làm dở.</div>
        </div>
        ${sections || `<div class="${C.card} p-6 text-center text-sm ${C.muted}">Không có bài tập nào khớp bộ lọc hiện tại.</div>`}`;
      };
    }

    if (typeof viewExamList === 'function') {
      const origViewExamList = viewExamList;
      viewExamList = function (sid) {
        if (sid !== SID) return origViewExamList.apply(this, arguments);
        const customs = loadCustomExams();
        const customHtml = customs.length
          ? `<div class="et-gen-custom-list">${customs.map((c) => `
              <span class="et-custom-pill">
                <a href="#/s/${SID}/exam/${esc(c.id)}">${esc(c.title)}</a>
                <button type="button" class="et-custom-del" data-etp-act="del-mock" data-eid="${esc(c.id)}" title="Xóa đề tự tạo này">🗑</button>
              </span>`).join('')}</div>`
          : '';
        const bar = `
        <div class="et-gen-bar">
          <div class="et-gen-bar-title">🎲 Tạo đề minh họa tự biên (11 câu · 30 phút · chuẩn LMS)</div>
          <div class="text-xs ${C.muted} mt-1">Đề sinh tự động theo seed cố định lưu trong trình duyệt, có thể làm lại và xem chẩn đoán lỗi sai gắn thẳng vào kho 225 bài tập.</div>
          <div class="et-gen-controls">
            <select id="etp-mock-mode" class="${C.input} !w-auto min-w-[13rem]">
              <option value="mixed">Chuẩn thi (11 câu phủ 9 dạng)</option>
              <option value="basic">Cơ bản (ưu tiên khởi động)</option>
              <option value="hard">Nâng cao (thử sức trước thi)</option>
            </select>
            <button type="button" data-etp-act="gen-mock" data-mode="select" class="${btn('Primary')}">🎲 Tạo đề mới</button>
            <button type="button" data-etp-act="gen-mock" data-mode="weak" class="${btn('Indigo')}">🎯 Tạo đề ôn dạng hay sai</button>
          </div>
          ${customHtml}
        </div>`;
        return bar + origViewExamList.apply(this, arguments);
      };
    }

    if (typeof submitExam === 'function' && !submitExam.__et2100Wrapped) {
      const origSubmitExam = submitExam;
      const wrappedSubmitExam = function (sid, eid) {
        const e = typeof getExam === 'function' ? getExam(sid, eid) : null;
        if (sid !== SID || !e || !isPractice(e)) {
          return origSubmitExam.apply(this, arguments);
        }
        const k = exKey(sid, eid);
        const d = (P.drafts && P.drafts[k]) || { answers: {}, mcq: {}, short: {} };
        const score = typeof recScore === 'function' ? recScore(e, d) : 0;
        const max = typeof examMax === 'function' ? examMax(e) : 10;
        const att = {
          id: uid('a'),
          date: Date.now(),
          answers: d.answers || {},
          mcq: d.mcq || {},
          short: d.short || {},
          ticks: {},
          wrongQ: {},
          selfScore: {},
          usedSec: 0,
          score,
          max
        };
        P.attempts[k] = (P.attempts[k] || []).concat(att);
        if (P.drafts && P.drafts[k]) delete P.drafts[k];
        if (P.pending && P.pending[k]) delete P.pending[k];
        if (typeof syncMistakes === 'function') syncMistakes(sid, e, att);
        if (typeof saveP === 'function') saveP();
        go(`#/s/${SID}/result/${eid}/${att.id}`);
      };
      wrappedSubmitExam.__et2100Wrapped = true;
      submitExam = wrappedSubmitExam;
    }

    if (typeof viewExamTake === 'function' && !viewExamTake.__et2100Wrapped) {
      const origViewExamTake = viewExamTake;
      const wrappedViewExamTake = function (sid, eid) {
        const e = typeof getExam === 'function' ? getExam(sid, eid) : null;
        if (sid !== SID || !e || !isPractice(e)) {
          return origViewExamTake.apply(this, arguments);
        }
        const k = exKey(sid, eid);
        if (P.pending && P.pending[k]) {
          delete P.pending[k];
          if (typeof saveP === 'function') saveP();
        }
        const d = ensureDraft(sid, eid);
        const q = e.questions && e.questions[0];
        if (!q) return `<div class="${C.card} p-6">Bài tập chưa có nội dung.</div>`;
        const g = GROUP_MAP[e.group] || {};
        const { prev, next } = getAdjacentPractice(e);
        return `
        <div class="et-prac-wrap">
          <div class="et-prac-topbar">
            <div class="flex flex-wrap items-center gap-2 min-w-0">
              <button type="button" data-etp-act="back-practice-group" data-gid="${esc(e.group)}" class="text-sm ${C.muted} hover:underline">← Bài tập</button>
              <span class="${C.chip} bg-slate-100 dark:bg-slate-800 font-mono">${esc(e.code)}</span>
              <span class="font-semibold text-sm truncate">${esc(g.plain || e.group)} · ${LV_NAME[e.level]} (${e.no}/${PER_GROUP})</span>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              ${prev ? `<a href="#/s/${SID}/exam/${esc(prev.id)}" class="${btn('Outline')} !py-1 !px-2.5 text-xs">← Trước</a>` : ''}
              ${next ? `<a href="#/s/${SID}/exam/${esc(next.id)}" class="${btn('Outline')} !py-1 !px-2.5 text-xs">Sau →</a>` : ''}
            </div>
          </div>
          <section class="${C.card} p-5 lg:p-6">
            <div class="prose-lesson mb-5">${wrapTables(q.prompt)}</div>
            <div class="space-y-2.5">${renderPracticePartInputs(q, d)}</div>
            <div class="et-prac-foot-nav">
              <button type="button" data-act="submit-exam" data-eid="${esc(eid)}" class="${btn('Primary')} !px-5 !py-2.5">✅ Kiểm tra đáp án</button>
              ${next ? `<a href="#/s/${SID}/exam/${esc(next.id)}" class="${btn('Outline')} !py-2 !px-3.5 text-sm">Bỏ qua · Bài sau (${esc(next.code)}) →</a>` : ''}
            </div>
            <div class="text-xs ${C.muted} mt-2.5">Mẹo: gõ xong bấm <b>Enter</b> để kiểm tra ngay.</div>
          </section>
        </div>`;
      };
      wrappedViewExamTake.__et2100Wrapped = true;
      viewExamTake = wrappedViewExamTake;
    }

    if (typeof viewResult === 'function' && !viewResult.__et2100Wrapped) {
      const origViewResult = viewResult;
      const wrappedViewResult = function (sid, eid, src) {
        const e = typeof getExam === 'function' ? getExam(sid, eid) : null;
        if (sid !== SID || !e || !isPractice(e)) {
          return origViewResult.apply(this, arguments);
        }
        const k = exKey(sid, eid);
        let rec = getRec(sid, eid, src);
        if (!rec && src === 'new') {
          const ats = (P.attempts && P.attempts[k]) || [];
          rec = ats.length ? ats[ats.length - 1] : null;
        }
        const q = e.questions && e.questions[0];
        if (!rec || !q) {
          return `<div class="${C.card} p-6">Không tìm thấy bài làm. <button type="button" data-etp-act="back-practice-group" data-gid="${esc(e.group || '')}" class="underline">← Quay lại Bài tập</button></div>`;
        }
        const max = examMax(e);
        const score = recScore(e, rec);
        const allOk = score + 1e-9 >= max;
        const { prev, next } = getAdjacentPractice(e);
        const v = (rec.short && rec.short[q.id]) || {};
        const parts = q.parts || [];
        const rowsHtml = parts.map((p) => {
          const gr = gradePart(p, v[p.id]);
          const ok = gr === 'ok' || gr === 'near';
          const uStr = v[p.id] == null || String(v[p.id]).trim() === '' ? '—' : fmtUserPart(p, v[p.id]);
          return `<tr>
            <td class="py-2 pr-3 prose-lesson !leading-snug">${p.label}</td>
            <td class="py-2 pr-3 font-mono">${esc(uStr)}</td>
            <td class="py-2 pr-3 font-mono font-semibold text-teal-700 dark:text-teal-300">${esc(fmtAnswer(p))}</td>
            <td class="py-2 text-right font-semibold ${ok ? 'text-teal-700 dark:text-teal-300' : 'text-rose-600 dark:text-rose-400'}">${ok ? '✓ Đúng' : '✗ Sai'}</td>
          </tr>`;
        }).join('');

        const badParts = parts.filter((p) => {
          const gr = gradePart(p, v[p.id]);
          return gr !== 'ok' && gr !== 'near';
        });
        const trapHtml = !allOk
          ? `<div class="et-prac-trap-box no-print">
              ${badParts.map((p) => {
                const hint = diagnoseWrongPart(q, p, v[p.id]);
                return `<div class="text-sm mb-1.5">↳ <b>${esc(plain(p.label))}</b>: ${hint}</div>`;
              }).join('')}
              ${q.mistakeGuide ? `<div class="text-sm mt-1.5 opacity-90">${q.mistakeGuide}</div>` : ''}
              <div class="mt-2.5">
                <button type="button" data-etp-act="ask-ai-wrong" data-qi="0" class="${btn('Indigo')} !py-1 !px-2.5 text-xs">✨ Hỏi AI giải thích lỗi</button>
              </div>
            </div>`
          : '';

        const nextLabel = next
          ? (next.group === e.group ? `Bài sau (${next.code}) →` : `Dạng tiếp theo (${next.code}) →`)
          : '';

        return `
        <div class="et-prac-wrap">
          <div class="et-prac-res-head ${allOk ? 'is-ok' : 'is-bad'}">
            <div class="flex flex-wrap items-center gap-2 min-w-0">
              <button type="button" data-etp-act="back-practice-group" data-gid="${esc(e.group)}" class="text-sm ${C.muted} hover:underline">← Bài tập</button>
              <span class="${C.chip} bg-white/80 dark:bg-slate-900/70 font-mono">${esc(e.code)}</span>
              <span class="${allOk ? 'et-prac-badge-ok' : 'et-prac-badge-bad'}">${allOk ? `✅ Đúng (${fmtNum(score)}/${fmtNum(max)})` : `❌ Sai (${fmtNum(score)}/${fmtNum(max)})`}</span>
            </div>
            <div class="flex flex-wrap items-center gap-2 shrink-0">
              ${prev ? `<a href="#/s/${SID}/exam/${esc(prev.id)}" class="${btn('Outline')} !py-1.5 !px-3 text-xs">← Trước</a>` : ''}
              <button type="button" data-etp-act="retry-practice" data-eid="${esc(eid)}" class="${btn('Outline')} !py-1.5 !px-3 text-xs">↻ Làm lại</button>
              ${next ? `<a href="#/s/${SID}/exam/${esc(next.id)}" class="${btn('Primary')} !py-1.5 !px-3.5 text-xs">${esc(nextLabel)}</a>` : ''}
            </div>
          </div>

          <section class="${C.card} p-5 lg:p-6">
            <div class="table-wrap">
              <table class="w-full text-sm et-prac-ans-table">
                <thead><tr class="text-left text-xs ${C.muted}"><th class="py-2 pr-3">Ý</th><th class="py-2 pr-3">Bạn nhập</th><th class="py-2 pr-3">Đáp án đúng</th><th class="py-2 text-right">KQ</th></tr></thead>
                <tbody class="divide-y divide-slate-100 dark:divide-slate-800">${rowsHtml}</tbody>
              </table>
            </div>
            ${trapHtml}
            <details class="mt-4 rounded-xl border border-slate-200 dark:border-slate-700" open>
              <summary class="px-4 py-2.5 font-semibold text-sm cursor-pointer"><span class="chev">▸</span> 📘 Lời giải từng bước</summary>
              <div class="px-4 pb-3.5 prose-lesson text-sm">${wrapTables(q.solution || '')}${q.explanation ? `<p class="text-xs ${C.muted} mt-2"><b>Lưu ý:</b> ${q.explanation}</p>` : ''}</div>
            </details>
            <details class="mt-3 rounded-xl border border-slate-200 dark:border-slate-700">
              <summary class="px-4 py-2.5 font-semibold text-sm cursor-pointer ${C.muted}"><span class="chev">▸</span> 📄 Xem lại đề bài</summary>
              <div class="px-4 pb-3.5 prose-lesson text-sm">${wrapTables(q.prompt)}</div>
            </details>
            <div class="et-prac-foot-nav">
              <button type="button" data-etp-act="retry-practice" data-eid="${esc(eid)}" class="${btn('Outline')} !py-2 !px-4 text-sm">↻ Làm lại bài này</button>
              ${next ? `<a href="#/s/${SID}/exam/${esc(next.id)}" class="${btn('Primary')} !py-2 !px-5 text-sm">${esc(nextLabel)}</a>` : ''}
            </div>
          </section>
        </div>`;
      };
      wrappedViewResult.__et2100Wrapped = true;
      viewResult = wrappedViewResult;
    }

    if (typeof afterRender === 'function') {
      const origAfterRender = afterRender;
      afterRender = function () {
        origAfterRender.apply(this, arguments);
        try { enhanceAfterRender(); } catch (err) { console.error('ET2100 afterRender error:', err); }
      };
    }
  }

  function enhanceAfterRender() {
    if (typeof ROUTE === 'undefined' || ROUTE.view !== 'subject' || ROUTE.sid !== SID) return;
    const mainWrap = document.querySelector('#main > div');

    // 1. Focus group highlight on practice bank
    if (ROUTE.tab === 'practice') {
      try {
        const fg = sessionStorage.getItem(KEY_FOCUS_GROUP);
        if (fg && GROUP_MAP[fg]) {
          sessionStorage.removeItem(KEY_FOCUS_GROUP);
          const safeFg = (typeof CSS !== 'undefined' && typeof CSS.escape === 'function') ? CSS.escape(fg) : fg;
          const det = document.querySelector(`details[data-et-group="${safeFg}"]`);
          if (det) {
            det.open = true;
            det.classList.add('et-focus-highlight');
            det.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setTimeout(() => det.classList.remove('et-focus-highlight'), 2400);
          }
        } else if (fg) {
          sessionStorage.removeItem(KEY_FOCUS_GROUP);
        }
      } catch (e) { /* ignore */ }
    }

    // 2. Return banner when practicing from a mock exam result
    let ret = getReturnState();
    if (ret && typeof getExam === 'function' && !getExam(SID, ret.examId)) {
      clearReturnState();
      ret = null;
    }
    const showReturn = ret && mainWrap && (
      ROUTE.tab === 'practice' ||
      ((ROUTE.tab === 'exam' || ROUTE.tab === 'result') && isPracticeExamId(SID, ROUTE.a))
    );
    if (showReturn && !mainWrap.querySelector('.et-return-banner')) {
      const banner = document.createElement('div');
      banner.className = 'et-return-banner no-print';
      banner.innerHTML = `
        <div>↩ Đang luyện dạng <b>${esc(ret.groupName || ret.groupId)}</b> từ đề <b>${esc(ret.examTitle || ret.examId)}</b>${ret.qNum ? ` (Câu ${Number(ret.qNum)})` : ''}</div>
        <div class="et-return-actions">
          <button type="button" data-etp-act="next-similar" data-gid="${esc(ret.groupId)}" class="${btn('Primary')} !py-1 !px-2.5 text-xs">🎲 Bài tương tự tiếp theo</button>
          <button type="button" data-etp-act="return-exam" class="${btn('Outline')} !py-1 !px-2.5 text-xs">↩ Quay lại kết quả đề</button>
          <button type="button" data-etp-act="retake-exam" data-eid="${esc(ret.examId)}" class="${btn('Ghost')} !py-1 !px-2.5 text-xs">↻ Làm lại đề đó</button>
          <button type="button" data-etp-act="close-return" class="px-2 py-1 rounded hover:bg-amber-200/60 dark:hover:bg-amber-900/50 text-sm" title="Đóng thanh quay lại">✕</button>
        </div>`;
      mainWrap.insertBefore(banner, mainWrap.firstChild);
    }

    // 3. Result screen: keep concise for practice exercises, full diagnosis for mock exams
    if (ROUTE.tab === 'result' && ROUTE.a) {
      const e = getExam(SID, ROUTE.a);
      const rec = e && getRec(SID, ROUTE.a, ROUTE.b);
      if (!e || !rec) return;

      // Remove irrelevant "Copy for Claude" buttons on ET2100 result screens
      if (mainWrap) {
        mainWrap.querySelectorAll('[data-act="copy-claude"], [data-act="copy-claude-all"]').forEach((n) => n.remove());
      }

      // Practice exercises already show a streamlined answer + trap hint + Next button in viewResult
      if (isPractice(e)) return;

      const weakGroupCounts = {};
      const wrongItems = [];
      (e.questions || []).forEach((q, i) => {
        const got = questionScore(q, rec);
        const max = Number(q.points || 0);
        if (got + 1e-9 < max) {
          const gid = q.practiceGroup || e.group || 'BIGO';
          weakGroupCounts[gid] = (weakGroupCounts[gid] || 0) + 1;
          wrongItems.push({ q, i, gid });
        }
      });

      // Summary card for mock exams with >= 1 wrong/partial question
      if (!isPractice(e) && wrongItems.length && mainWrap && !mainWrap.querySelector('.et-wrong-summary')) {
        const qListEl = mainWrap.querySelector('.space-y-5');
        if (qListEl) {
          const sum = document.createElement('div');
          sum.className = 'et-wrong-summary no-print';
          const chips = Object.entries(weakGroupCounts)
            .sort((a, b) => b[1] - a[1])
            .map(([gid, cnt]) => {
              const g = GROUP_MAP[gid];
              const gLabel = g ? `${g.icon} ${g.id} (${cnt} câu)` : `${gid} (${cnt} câu)`;
              return `<button type="button" class="et-wrong-chip-btn" data-etp-act="jump-group" data-gid="${esc(gid)}" data-eid="${esc(e.id)}" data-qnum="${wrongItems.find((w) => w.gid === gid).i + 1}">${esc(gLabel)} → Luyện ngay</button>`;
            }).join('');
          sum.innerHTML = `
            <div class="et-wrong-summary-title">🎯 Bạn sai / làm thiếu ${wrongItems.length}/${e.questions.length} câu — Bấm vào dạng yếu để luyện bù ngay:</div>
            <div class="et-wrong-chips">${chips}</div>`;
          qListEl.parentNode.insertBefore(sum, qListEl);
        }
      }

      // Per-question diagnosis box
      const ix = SUBJ(SID);
      wrongItems.forEach(({ q, i, gid }) => {
        const scoreEl = document.getElementById(`qscore-${i}`);
        const secEl = scoreEl && scoreEl.closest('section');
        if (!secEl || secEl.querySelector('.et-diag-box')) return;

        const g = GROUP_MAP[gid] || GROUPS[0];
        const v = (rec.short && rec.short[q.id]) || {};
        const badParts = (q.parts || []).filter((p) => {
          const gr = gradePart(p, v[p.id]);
          return gr !== 'ok' && gr !== 'near';
        });

        const partItemsHtml = badParts.map((p) => {
          const rawVal = v[p.id];
          const hint = diagnoseWrongPart(q, p, rawVal);
          const uStr = rawVal == null || String(rawVal).trim() === '' ? '(bỏ trống)' : fmtUserPart(p, rawVal);
          return `<li class="et-diag-part-item"><div><b>${esc(plain(p.label))}</b> — Bạn: <code>${esc(uStr)}</code> · Đúng: <code>${esc(fmtAnswer(p))}</code></div><div class="et-diag-hint">↳ ${hint}</div></li>`;
        }).join('');

        const similar = pickSimilarExercises(g.id, isPractice(e) ? e.id : null, 3);
        const similarHtml = similar.map((ex) =>
          `<button type="button" class="et-similar-btn" data-etp-act="jump-similar" data-target-eid="${esc(ex.id)}" data-gid="${esc(g.id)}" data-eid="${esc(e.id)}" data-qnum="${i + 1}">🎯 ${esc(ex.code)} (${LV_NAME[ex.level]})</button>`
        ).join('');

        const lesson = ix && ix.lessonMap && ix.lessonMap[g.lessonId];
        const box = document.createElement('div');
        box.className = 'et-diag-box no-print';
        box.innerHTML = `
          <div class="et-diag-sec et-diag-err">
            <div class="et-diag-sec-title">🔴 Giải thích lỗi sai của bạn</div>
            ${partItemsHtml ? `<ul class="et-diag-part-list">${partItemsHtml}</ul>` : ''}
            ${q.mistakeGuide ? `<div>${q.mistakeGuide}</div>` : ''}
          </div>
          <div class="et-diag-sec et-diag-sign">
            <div class="et-diag-sec-title">🔎 Dấu hiệu nhận biết dạng bài này <span class="${C.chip} bg-indigo-100 text-indigo-800 dark:bg-indigo-900/60 dark:text-indigo-200">${esc(g.id)}</span></div>
            <div>${q.patternSign || g.patternSign}</div>
          </div>
          <div class="et-diag-sec et-diag-next">
            <div class="et-diag-sec-title">🎯 Luyện bài tập tương tự</div>
            <div class="et-similar-grid">${similarHtml}</div>
            <div class="et-diag-actions">
              <button type="button" data-etp-act="jump-group" data-gid="${esc(g.id)}" data-eid="${esc(e.id)}" data-qnum="${i + 1}" class="${btn('Outline')} !py-1.5 !px-3 text-xs">🧮 Mở 25 bài dạng ${esc(g.id)}</button>
              ${lesson ? `<a href="#/s/${SID}/learn/${lesson.id}" class="${btn('Outline')} !py-1.5 !px-3 text-xs">📖 Học lại &amp; Visualizer</a>` : ''}
              <button type="button" data-etp-act="ask-ai-wrong" data-qi="${i}" class="${btn('Indigo')} !py-1.5 !px-3 text-xs">✨ Hỏi AI giải thích lỗi câu này</button>
            </div>
          </div>`;
        secEl.appendChild(box);
      });
    }
  }

  function handleActionClick(ev) {
    const el = ev.target && ev.target.closest ? ev.target.closest('[data-etp-act]') : null;
    if (!el) return;
    const act = el.dataset.etpAct;

    if (act === 'practice-filter') {
      PRACTICE_FILTER = el.dataset.filter || 'all';
      render();
      return;
    }

    if (act === 'gen-mock') {
      let mode = el.dataset.mode || 'select';
      if (mode === 'select') {
        const sel = document.getElementById('etp-mock-mode');
        mode = (sel && sel.value) || 'mixed';
      }
      let focusGroups = [];
      if (mode === 'weak') {
        focusGroups = detectWeakGroups();
        if (!focusGroups.length) {
          mode = 'mixed';
          if (typeof toast === 'function') toast('Chưa có lịch sử làm sai — tạm tạo đề chuẩn thi hỗn hợp 9 dạng!', 'warn');
        }
      }
      const customs = loadCustomExams();
      const seed = 700000 + Math.floor(Math.random() * 290000);
      const id = `et-custom-${Date.now().toString(36)}`;
      const maxNum = customs.reduce((mx, c) => {
        const m = /^Đề tự tạo #(\d+)/.exec(String(c.title || ''));
        return m ? Math.max(mx, Number(m[1])) : mx;
      }, 0);
      const num = maxNum + 1;
      const modeTag = mode === 'basic' ? 'Cơ bản' : mode === 'hard' ? 'Nâng cao' : mode === 'weak' ? 'Ôn dạng sai' : 'Chuẩn thi';
      const title = `Đề tự tạo #${num} — ${modeTag} (${focusGroups.length ? focusGroups.slice(0, 3).join('/') : '9 dạng'})`;
      customs.unshift({ id, seed, mode, title, createdAt: Date.now(), focusGroups });
      if (customs.length > MAX_CUSTOM_EXAMS) {
        const evicted = customs.slice(MAX_CUSTOM_EXAMS);
        evicted.forEach((ev) => purgeExamFromPlan(ev.id));
        if (typeof saveP === 'function') saveP();
      }
      saveCustomExams(customs);
      addPracticeExams();
      buildIndex();
      if (typeof toast === 'function') toast(`Đã tạo "${title}"!`);
      go(`#/s/${SID}/exam/${id}`);
      return;
    }

    if (act === 'del-mock') {
      const eid = el.dataset.eid;
      if (!eid) return;
      if (!confirm('Xóa đề minh họa tự tạo này? (Nháp dang dở của đề cũng sẽ bị xóa.)')) return;
      const next = loadCustomExams().filter((c) => c.id !== eid);
      saveCustomExams(next);
      const ret = getReturnState();
      if (ret && ret.examId === eid) clearReturnState();
      if (typeof P !== 'undefined' && P) {
        const k = exKey(SID, eid);
        if (P.drafts && P.drafts[k]) delete P.drafts[k];
        if (P.pending && P.pending[k]) delete P.pending[k];
        purgeExamFromPlan(eid);
        if (typeof saveP === 'function') saveP();
      }
      addPracticeExams();
      buildIndex();
      render();
      if (typeof toast === 'function') toast('Đã xóa đề tự tạo.');
      return;
    }

    if (act === 'jump-similar') {
      const targetEid = el.dataset.targetEid;
      const fromEid = el.dataset.eid;
      const gid = el.dataset.gid;
      const g = GROUP_MAP[gid];
      const fromExam = fromEid && getExam(SID, fromEid);
      if (fromExam && !isPractice(fromExam)) {
        setReturnState({
          returnHash: location.hash,
          examId: fromExam.id,
          examTitle: fromExam.title,
          qNum: Number(el.dataset.qnum) || null,
          groupId: gid,
          groupName: g ? g.plain : gid
        });
      }
      if (targetEid) go(`#/s/${SID}/exam/${targetEid}`);
      return;
    }

    if (act === 'jump-group') {
      const gid = el.dataset.gid;
      const fromEid = el.dataset.eid;
      const g = GROUP_MAP[gid];
      const fromExam = fromEid && getExam(SID, fromEid);
      if (fromExam && !isPractice(fromExam)) {
        setReturnState({
          returnHash: location.hash,
          examId: fromExam.id,
          examTitle: fromExam.title,
          qNum: Number(el.dataset.qnum) || null,
          groupId: gid,
          groupName: g ? g.plain : gid
        });
      }
      try { sessionStorage.setItem(KEY_FOCUS_GROUP, gid); } catch (e) { /* ignore */ }
      go(`#/s/${SID}/practice`);
      return;
    }

    if (act === 'next-similar') {
      const gid = el.dataset.gid;
      const next = pickSimilarExercises(gid, ROUTE.a, 1)[0];
      if (next) go(`#/s/${SID}/exam/${next.id}`);
      else if (typeof toast === 'function') toast('Chưa tìm thấy bài tiếp theo.', 'warn');
      return;
    }

    if (act === 'return-exam') {
      const ret = getReturnState();
      clearReturnState();
      if (ret && ret.examId && typeof getExam === 'function' && getExam(SID, ret.examId)) {
        const mRes = /^#\/s\/[^/]+\/result\/([^/]+)\/([^/]+)$/.exec(ret.returnHash || '');
        if (mRes) {
          const src = decodeURIComponent(mRes[2]);
          if (typeof getRec === 'function' && getRec(SID, ret.examId, src)) {
            location.hash = ret.returnHash;
            return;
          }
          const ats = (typeof P !== 'undefined' && P && P.attempts && P.attempts[exKey(SID, ret.examId)]) || [];
          if (ats.length) {
            go(`#/s/${SID}/result/${ret.examId}/${ats[ats.length - 1].id}`);
            return;
          }
        }
        if (ret.returnHash) {
          location.hash = ret.returnHash;
          return;
        }
      }
      go(`#/s/${SID}/exams`);
      return;
    }

    if (act === 'retake-exam') {
      const eid = el.dataset.eid;
      clearReturnState();
      if (eid) go(`#/s/${SID}/exam/${eid}`);
      return;
    }

    if (act === 'close-return') {
      clearReturnState();
      const b = document.querySelector('.et-return-banner');
      if (b) b.remove();
      return;
    }

    if (act === 'back-practice-group') {
      const gid = el.dataset.gid;
      if (gid && GROUP_MAP[gid]) {
        try { sessionStorage.setItem(KEY_FOCUS_GROUP, gid); } catch (e) { /* ignore */ }
      }
      go(`#/s/${SID}/practice`);
      return;
    }

    if (act === 'retry-practice') {
      const eid = el.dataset.eid;
      if (!eid) return;
      if (typeof P !== 'undefined' && P) {
        const k = exKey(SID, eid);
        if (P.drafts && P.drafts[k]) delete P.drafts[k];
        if (P.pending && P.pending[k]) delete P.pending[k];
        if (typeof saveP === 'function') saveP();
      }
      go(`#/s/${SID}/exam/${eid}`);
      return;
    }

    if (act === 'ask-ai-wrong') {
      const qi = Number(el.dataset.qi);
      if (typeof ROUTE === 'undefined' || !ROUTE.a) return;
      const e = getExam(SID, ROUTE.a);
      const rec = e && getRec(SID, ROUTE.a, ROUTE.b);
      const q = e && e.questions && e.questions[qi];
      if (!q || !rec) return;
      if (typeof window.__AI_CHAT_ASK !== 'function') {
        if (typeof toast === 'function') toast('Trợ lý AI chưa sẵn sàng trên trang này.', 'warn');
        return;
      }
      const v = (rec.short && rec.short[q.id]) || {};
      const lines = (q.parts || []).map((p) => {
        const u = v[p.id] == null || String(v[p.id]).trim() === '' ? '(bỏ trống)' : fmtUserPart(p, v[p.id]);
        return `- ${plain(p.label)} | Tôi trả lời: ${u} | Đáp án đúng: ${fmtAnswer(p)}`;
      });
      const promptText = [
        `Tôi vừa làm sai Câu ${qi + 1} trong "${e.title}".`,
        `Nội dung câu hỏi:\n${plain(q.prompt).slice(0, 1200)}`,
        `So sánh kết quả:\n${lines.join('\n')}`,
        'Hãy giải thích ngắn gọn, dễ hiểu: (1) vì sao cách làm của tôi bị sai/mắc bẫy gì, (2) trace lại từng bước đúng chuẩn ctdlgt.js, và (3) 1 mẹo nhớ nhanh để không sai lại.'
      ].join('\n\n');
      window.__AI_CHAT_ASK(promptText, {
        sid: SID,
        lid: (q.lessonIds && q.lessonIds[0]) || 'et-01-intro',
        secIdx: qi,
        subjectName: 'Cấu trúc dữ liệu & Giải thuật (ET2100)',
        lessonTitle: e.title,
        title: `Lỗi Câu ${qi + 1} (${q.practiceGroup || 'ET2100'})`,
        text: plain(q.prompt) + '\n\n' + plain(q.solution || '')
      });
    }
  }

  /* ============================== 12. EXPORTS & BOOTSTRAP ============================== */
  const API = {
    SID,
    PER_GROUP,
    GROUPS,
    GROUP_MAP,
    LV_NAME,
    levelOf,
    mulberry32,
    buildAll,
    buildFixedMocks,
    makeExercise,
    rebuildCustomMock,
    diagnoseWrongPart,
    normTxtLocal,
    EXISTING_Q_META,
    // Expose exact algorithm helpers for verification tests
    _alg: {
      calcBigOFromTable,
      selectionSortPass,
      insertionSortPass,
      bubbleSortVST,
      bubbleSortLTR,
      quickPartVST,
      makeMaxHeapVST,
      binarySearchTrace,
      bstInsertAll,
      treeTraverseObj,
      treeArrayTraverse,
      treeArrayBFS,
      reconstructLRN,
      evalPostfix,
      graphBFS,
      graphDFS,
      graphIsConnected
    }
  };

  if (typeof window !== 'undefined') window.ET2100PracticeGen = API;
  globalThis.__ET2100_PRACTICE = API;

  function handleKeyDown(ev) {
    if (ev.key !== 'Enter') return;
    const t = ev.target;
    if (!t || !t.matches || !t.matches('input[data-etp-submit-enter]')) return;
    if (typeof ROUTE === 'undefined' || ROUTE.view !== 'subject' || ROUTE.sid !== SID || ROUTE.tab !== 'exam' || !ROUTE.a) return;
    ev.preventDefault();
    if (typeof submitExam === 'function') submitExam(SID, ROUTE.a);
  }

  if (typeof document !== 'undefined' && document.getElementById('main') && !window.__ET2100_PRACTICE_MOUNTED) {
    window.__ET2100_PRACTICE_MOUNTED = true;
    attachHooks();
    document.addEventListener('click', handleActionClick);
    document.addEventListener('keydown', handleKeyDown);
    try {
      if (typeof addPracticeExams === 'function') addPracticeExams();
      if (typeof buildIndex === 'function') buildIndex();
      if (typeof render === 'function') render();
    } catch (err) {
      console.error('ET2100 bootstrap error:', err);
    }
  }
})();
