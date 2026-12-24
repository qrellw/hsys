(function () {
  'use strict';

  const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
  const clamp = (v, min, max, fallback) => Math.min(max, Math.max(min, Number.isFinite(Number(v)) ? Math.trunc(Number(v)) : fallback));
  const ints = (arr, max) => (Array.isArray(arr) ? arr : []).filter(Number.isFinite).slice(0, max).map(Math.trunc);
  const trace = code => {
    const steps = [];
    // Snapshot every step independently, including nested pointer and frame data.
    const add = (line, vars, note, state = {}) => steps.push(JSON.parse(JSON.stringify({ line, vars, note, ...state })));
    return { code, steps, add };
  };

  function genBigOSteps(kind, n = 16) {
    n = [4, 8, 16].includes(n) ? n : 16;
    const nested = kind === 'nlogn' || kind === 'n2';
    const log = kind === 'logn' || kind === 'nlogn';
    const bigO = ({ logn: 'O(logN)', n: 'O(N)', nlogn: 'O(NlogN)', n2: 'O(N²)' })[kind] || 'O(N)';
    const thresholds = [];
    for (let i = log ? 1 : 0; i < n; i = log ? i * 2 : i + 1) thresholds.push(i);
    const { code, steps, add } = trace([
      'int count = 0;',
      log ? 'for (int i = 1; i < n; i *= 2)' : 'for (int i = 0; i < n; i++)',
      ...(nested ? ['  for (int j = 0; j < n; j++)', '    count++;'] : ['  count++;']),
      '// Kết thúc'
    ]);
    let count = 0;
    const emit = (line, i, j, note) => add(line, { n, i, j, count, bigO }, note, { count, thresholds, activeIdx: thresholds.indexOf(i) });
    emit(0, null, null, 'Khởi tạo bộ đếm.');
    for (const i of thresholds) {
      emit(1, i, null, 'Kiểm tra vòng lặp ngoài.');
      if (nested) {
        for (let j = 0; j < n; j++) {
          emit(2, i, j, 'Lặp qua một phần tử.');
          count++;
          emit(3, i, j, 'Tăng bộ đếm phép toán.');
        }
      } else {
        count++;
        emit(2, i, null, 'Tăng bộ đếm phép toán.');
      }
    }
    emit(code.length - 1, null, null, 'Tổng số phép toán: ' + count);
    return { code, steps, count, bigO };
  }

  function genStackSteps(ops = [], useBuggyPeek = false) {
    const MAX = 6, data = Array(MAX).fill(null);
    let top = -1, result = null;
    const { code, steps, add } = trace([
      'int top = -1;', 'if (top == MAX - 1) return;', 'data[++top] = v;',
      'if (top == -1) return;', 'return data[top--];',
      'if (top == -1) return;', useBuggyPeek ? 'return data[top - 1];' : 'return data[top];'
    ]);
    const emit = (line, note, activeIdx = top) => add(line, { MAX, top, result }, note, { data, arr: data, top, result, activeIdx });
    emit(0, 'Stack rỗng.');
    for (const op of ops) {
      result = null;
      if (op.type === 'push') {
        emit(1, 'Kiểm tra stack đầy.');
        if (top === MAX - 1) continue;
        data[++top] = op.val;
        emit(2, 'Đưa giá trị vào đỉnh stack.');
      } else if (op.type === 'pop') {
        emit(3, 'Kiểm tra stack rỗng.');
        if (top < 0) continue;
        result = data[top]; data[top--] = null;
        emit(4, 'Lấy giá trị ở đỉnh và giảm top.', top + 1);
      } else if (op.type === 'peek') {
        emit(5, 'Kiểm tra stack rỗng.');
        if (top < 0) continue;
        const idx = top - (useBuggyPeek ? 1 : 0);
        result = idx < 0 ? 'Không xác định' : data[idx];
        emit(6, useBuggyPeek ? 'Lỗi: đọc ô ngay dưới đỉnh.' : 'Đọc đỉnh stack.', idx);
      }
    }
    return { code, steps };
  }

  function genQueueSteps(ops = [], mode = 'linear') {
    const MAX = 5, data = Array(MAX).fill(null), circular = mode === 'circular';
    let front = -1, rear = -1, count = 0, result = null;
    const { code, steps, add } = trace([
      'int front = -1, rear = -1;',
      circular ? 'if ((rear + 1) % MAX == front) return;' : 'if (rear == MAX - 1) return;',
      'if (front == -1) front = 0;',
      circular ? 'rear = (rear + 1) % MAX;' : 'rear++;',
      'data[rear] = v;', 'if (front == -1) return;',
      'v = data[front];', 'if (front == rear) front = rear = -1;',
      circular ? 'else front = (front + 1) % MAX;' : 'else front++;',
      'return v;'
    ]);
    const emit = (line, note) => add(line, { MAX, front, rear, count, result }, note, {
      data, arr: data, front, rear, count, result,
      wasted: !circular && front > 0 ? Array.from({ length: front }, (_, i) => i) : [],
      falseFull: !circular && front > 0 && rear === MAX - 1 && count < MAX
    });
    emit(0, 'Khởi tạo hàng đợi.');
    for (const op of ops) {
      result = null;
      if (op.type === 'enqueue') {
        const full = circular ? count === MAX : rear === MAX - 1;
        emit(1, full ? (count < MAX ? 'Đầy giả: còn ô trống ở đầu.' : 'Hàng đợi đầy.') : 'Còn chỗ thêm phần tử.');
        if (full) continue;
        if (front === -1) { front = 0; emit(2, 'Đặt front tại ô đầu.'); }
        rear = circular ? (rear + 1) % MAX : rear + 1;
        emit(3, 'Cập nhật rear.');
        data[rear] = op.val; count++;
        emit(4, 'Thêm phần tử cuối hàng.');
      } else if (op.type === 'dequeue' || op.type === 'peek') {
        emit(5, count ? 'Hàng đợi có phần tử.' : 'Hàng đợi rỗng.');
        if (!count) continue;
        result = data[front];
        emit(6, 'Đọc phần tử đầu hàng.');
        if (op.type === 'peek') continue;
        data[front] = null; count--;
        if (!count) { front = rear = -1; emit(7, 'Hàng đợi trở về rỗng.'); }
        else { front = circular ? (front + 1) % MAX : front + 1; emit(8, 'Tiến front.'); }
        emit(9, 'Trả về giá trị đã lấy.');
      }
    }
    return { code, steps };
  }

  function genLinkedListSteps(ops = []) {
    let nodes = [], head = null, tail = null, p = null, nextId = 1;
    const { code, steps, add } = trace([
      'Node *head = 0, *tail = 0;', 'Node *p = new Node(v);',
      'p->next = head;', 'head = p;', 'if (tail == 0) tail = p;',
      'if (tail != 0) tail->next = p;', 'else head = p;', 'tail = p;',
      'if (head == 0) return;', 'p = head;', 'head = head->next;',
      'if (head == 0) tail = 0;', 'delete p;'
    ]);
    const emit = (line, note) => add(line, { head: head ?? 0, tail: tail ?? 0, p: p ?? 0 }, note, { nodes, head, tail, p });
    emit(0, 'Danh sách rỗng.');
    for (const op of ops) {
      if (op.type === 'addFirst' || op.type === 'addLast') {
        const node = { id: nextId++, val: op.val, next: null };
        nodes.push(node); p = node.id;
        emit(1, 'Cấp phát nút p.');
        if (op.type === 'addFirst') {
          node.next = head; emit(2, 'Nối p với đầu cũ.');
          head = p; emit(3, 'Chuyển head sang p.');
          if (tail === null) { tail = p; emit(4, 'Cập nhật tail khi danh sách từng rỗng.'); }
        } else {
          if (tail !== null) { nodes.find(n => n.id === tail).next = p; emit(5, 'Nối đuôi cũ với p.'); }
          else { head = p; emit(6, 'Đặt head vào nút đầu tiên.'); }
          tail = p; emit(7, 'Chuyển tail sang p.');
        }
      } else if (op.type === 'removeFirst') {
        emit(8, 'Kiểm tra danh sách rỗng.');
        if (head === null) continue;
        p = head; emit(9, 'Giữ địa chỉ nút đầu.');
        head = nodes.find(n => n.id === p).next; emit(10, 'Chuyển head sang nút kế.');
        if (head === null) { tail = null; emit(11, 'Đặt tail về 0.'); }
        nodes = nodes.filter(n => n.id !== p); p = null; emit(12, 'Giải phóng nút cũ.');
      }
    }
    return { code, steps };
  }

  function genFibSteps(n = 5) {
    n = clamp(n, 1, 6, 5);
    const { code, steps, add } = trace(['int F(int n) {', '  if (n <= 2) return 1;', '  int a = F(n - 1);', '  int b = F(n - 2);', '  return a + b;', '}']);
    const frames = [];
    const emit = (line, frame, note) => add(line, { ...frame }, note, { frames });
    function fib(k) {
      const frame = { n: k, a: null, b: null, result: null };
      frames.push(frame); emit(0, frame, 'Gọi F(' + k + ').');
      if (k <= 2) { frame.result = 1; emit(1, frame, 'Điều kiện dừng: trả về 1.'); }
      else {
        emit(2, frame, 'Gọi nhánh n - 1.'); frame.a = fib(k - 1);
        emit(3, frame, 'Đã có a, gọi nhánh n - 2.'); frame.b = fib(k - 2);
        frame.result = frame.a + frame.b; emit(4, frame, 'Cộng hai kết quả.');
      }
      frames.pop(); emit(5, frame, 'Trả kết quả về hàm gọi.');
      return frame.result;
    }
    const result = fib(n);
    return { code, steps, result };
  }

  function genHanoiSteps(n = 3) {
    n = clamp(n, 1, 4, 3);
    const { code, steps, add } = trace([
      'void moveDisk(int n, char a, char b, char c) {', '  if (n == 1) moveOne(a, c);',
      '  else {', '    moveDisk(n - 1, a, c, b);', '    moveOne(a, c);',
      '    moveDisk(n - 1, b, a, c);', '  }', '}'
    ]);
    const pegs = [Array.from({ length: n }, (_, i) => n - i), [], []], frames = [];
    let moves = 0, calls = 0;
    const emit = (line, note) => add(line, { moves, calls, ...(frames.at(-1) || {}) }, note, { pegs, frames, moves, calls });
    function moveOne(a, c, line) {
      const disk = pegs[a].pop(); pegs[c].push(disk); moves++;
      emit(line, 'Chuyển đĩa ' + disk + ' từ ' + 'ABC'[a] + ' sang ' + 'ABC'[c] + '.');
    }
    function moveDisk(k, a, b, c) {
      calls++; frames.push({ n: k, a: 'ABC'[a], b: 'ABC'[b], c: 'ABC'[c] });
      emit(0, 'Gọi moveDisk.');
      if (k === 1) moveOne(a, c, 1);
      else {
        emit(3, 'Chuyển n - 1 đĩa sang cọc phụ.'); moveDisk(k - 1, a, c, b);
        moveOne(a, c, 4);
        emit(5, 'Chuyển n - 1 đĩa sang đích.'); moveDisk(k - 1, b, a, c);
      }
      frames.pop(); emit(7, 'Kết thúc lời gọi.');
    }
    moveDisk(n, 0, 1, 2);
    return { code, steps, moves, calls };
  }

  function genSortSteps(algo, inputArr) {
    const arr = ints(inputArr, 10), n = arr.length, sorted = [];
    const codes = {
      selection: ['for (int i = 0; i < n - 1; i++) {', '  int m = i;', '  for (int j = i + 1; j < n; j++)', '    if (v[j] < v[m]) m = j;', '  swap(v[m], v[i]);', '}'],
      insertion: ['for (int i = 1; i < n; i++) {', '  int e = v[i], j = i - 1;', '  while (j >= 0 && v[j] > e)', '    v[j + 1] = v[j--];', '  v[j + 1] = e;', '}'],
      bubble: ['for (int i = 0; i < n - 1; i++) {', '  for (int j = n - 1; j > i; j--)', '    if (v[j] < v[j - 1])', '      swap(v[j - 1], v[j]);', '}'],
      quick: ['void quicksort(int v[], int l, int u) {', '  if (l >= u) return;', '  int e = v[l], i = l + 1, j = u;', '  while (i <= j) {', '    while (j >= i && v[i] <= e) i++;', '    while (j >= i && v[j] > e) j--;', '    if (i < j) { swap(v[i], v[j]); i++; j--; }', '  }', '  swap(v[j], v[l]);', '  quicksort(v, l, j - 1);', '  quicksort(v, j + 1, u);', '}'],
      heap: ['void buildheap(int v[], int i, int n) {', '  int c = 2*i + 1;', '  if (c + 1 < n && v[c + 1] > v[c]) c++;', '  if (c >= n || v[i] >= v[c]) return;', '  swap(v[i], v[c]);', '  buildheap(v, c, n);', '}', 'for (int i = n/2 - 1; i >= 0; i--)', '  buildheap(v, i, n);', 'while (n > 1) {', '  swap(v[0], v[--n]);', '  buildheap(v, 0, n);', '}']
    };
    const { code, steps, add } = trace(codes[algo] || codes.bubble);
    const emit = (line, vars, note, compare = [], swap = [], pivot = null) => add(line, vars, note, { arr, sorted, compare, swap, pivot, pointers: vars });
    const exchange = (a, b) => { [arr[a], arr[b]] = [arr[b], arr[a]]; };
    emit(0, { n }, 'Mảng ban đầu.');
    if (algo === 'selection') {
      for (let i = 0; i < n - 1; i++) {
        let m = i; emit(1, { i, m }, 'Chọn vị trí nhỏ nhất tạm thời.');
        for (let j = i + 1; j < n; j++) {
          emit(2, { i, j, m }, 'So sánh với phần tử nhỏ nhất.', [j, m]);
          if (arr[j] < arr[m]) { m = j; emit(3, { i, j, m }, 'Cập nhật m.', [m]); }
        }
        if (m !== i) {
          exchange(m, i);
          emit(4, { i, m }, 'Đưa phần tử nhỏ nhất về đầu đoạn.', [], [m, i]);
        }
        sorted.push(i);
        if (m === i) emit(4, { i, m }, 'Phần tử đầu đoạn đã nhỏ nhất (không cần đổi chỗ).');
      }
    } else if (algo === 'insertion') {
      for (let i = 1; i < n; i++) {
        const e = arr[i]; let j = i - 1;
        emit(1, { i, j, e }, 'Lưu giá trị cần chèn.');
        while (j >= 0) {
          emit(2, { i, j, e }, 'So sánh với giá trị cần chèn.', [j, j + 1]);
          if (arr[j] <= e) break;
          arr[j + 1] = arr[j]; j--; emit(3, { i, j, e }, 'Dịch phần tử sang phải.', [], [j + 1, j + 2]);
        }
        arr[j + 1] = e; sorted.splice(0, sorted.length, ...Array.from({ length: i + 1 }, (_, k) => k));
        emit(4, { i, j, e }, 'Chèn giá trị vào vị trí đúng.');
      }
    } else if (algo === 'quick') {
      function quick(l, u) {
        emit(1, { l, u }, 'Kiểm tra đoạn cần sắp xếp.');
        if (l >= u) { if (l === u) sorted.push(l); return; }
        const e = arr[l]; let i = l + 1, j = u;
        emit(2, { l, u, i, j, e }, 'Chọn chốt đầu đoạn.', [], [], l);
        while (i <= j) {
          while (j >= i) {
            emit(4, { l, u, i, j, e }, 'Quét i sang phải.', [i], [], l);
            if (arr[i] > e) break;
            i++;
          }
          while (j >= i) {
            emit(5, { l, u, i, j, e }, 'Quét j sang trái.', [j], [], l);
            if (arr[j] <= e) break;
            j--;
          }
          if (i < j) { exchange(i, j); emit(6, { l, u, i, j, e }, 'Đổi hai phần tử sai phía.', [], [i, j], l); i++; j--; }
        }
        exchange(j, l); sorted.push(j);
        emit(8, { l, u, i, j, e }, 'Đặt chốt tại vị trí phân hoạch.', [], [j, l], j);
        emit(9, { l, u, j, e }, 'Đệ quy đoạn trái.'); quick(l, j - 1);
        emit(10, { l, u, j, e }, 'Đệ quy đoạn phải.'); quick(j + 1, u);
      }
      quick(0, n - 1);
    } else if (algo === 'heap') {
      function buildheap(i, size) {
        let c = 2 * i + 1;
        emit(1, { i, c, n: size }, 'Tìm con trái.');
        if (c + 1 < size) {
          emit(2, { i, c, n: size }, 'Chọn con lớn hơn.', [c, c + 1]);
          if (arr[c + 1] > arr[c]) c++;
        }
        emit(3, { i, c, n: size }, 'Kiểm tra tính chất Max-Heap.', c < size ? [i, c] : []);
        if (c >= size || arr[i] >= arr[c]) return;
        exchange(i, c); emit(4, { i, c, n: size }, 'Đưa con lớn hơn lên cha.', [], [i, c]);
        buildheap(c, size);
      }
      for (let i = Math.floor(n / 2) - 1; i >= 0; i--) { emit(8, { i, n }, 'Xây heap từ nút cha cuối.'); buildheap(i, n); }
      emit(9, { n }, 'Max-Heap ban đầu đã được xây dựng.');
      for (let size = n; size > 1;) {
        exchange(0, --size); sorted.push(size); emit(10, { n: size }, 'Đưa phần tử lớn nhất về cuối.', [], [0, size]);
        emit(11, { n: size }, 'Khôi phục Max-Heap.'); buildheap(0, size);
      }
    } else {
      for (let i = 0; i < n - 1; i++) {
        for (let j = n - 1; j > i; j--) {
          emit(2, { i, j }, 'So sánh từ phải sang trái.', [j - 1, j]);
          if (arr[j] < arr[j - 1]) { exchange(j - 1, j); emit(3, { i, j }, 'Đổi chỗ để giá trị nhỏ dịch trái.', [], [j - 1, j]); }
        }
        sorted.push(i); emit(4, { i }, 'Kết thúc lượt: phần tử nhỏ nhất đã về đầu đoạn.');
      }
    }
    sorted.splice(0, sorted.length, ...arr.map((_, i) => i));
    emit(code.length - 1, { n }, 'Mảng đã sắp xếp.');
    return { code, steps };
  }

  function genBinarySearchSteps(sortedArr, target) {
    const arr = ints(sortedArr, 12);
    const { code, steps, add } = trace(['int l = 0, r = n - 1;', 'while (l <= r) {', '  int mid = (l + r) / 2;', '  if (v[mid] == x) return mid;', '  if (v[mid] < x) l = mid + 1;', '  else r = mid - 1;', '}', 'return -1;']);
    let l = 0, r = arr.length - 1, foundIdx = -1;
    const emit = (line, mid, note) => add(line, { l, r, mid, x: target }, note, { arr, l, r, mid, foundIdx, eliminated: arr.map((_, i) => i).filter(i => i < l || i > r) });
    emit(0, null, 'Khởi tạo đoạn tìm kiếm.');
    while (l <= r) {
      const mid = Math.floor((l + r) / 2);
      emit(2, mid, 'So sánh phần tử giữa với x.');
      if (arr[mid] === target) { foundIdx = mid; emit(3, null, 'Tìm thấy tại chỉ số ' + mid + '.'); break; }
      if (arr[mid] < target) { l = mid + 1; emit(4, null, 'Loại bỏ nửa trái.'); }
      else { r = mid - 1; emit(5, null, 'Loại bỏ nửa phải.'); }
    }
    if (foundIdx < 0) emit(7, null, 'Không tìm thấy.');
    return { code, steps, foundIdx };
  }

  function genBstSteps(values, searchTarget) {
    const nodes = [], edges = [], pathIds = [];
    const { code, steps, add } = trace(['Node* root = 0;', 'if (p == 0) p = new Node(x);', 'else if (x < p->data) insert(p->left, x);', 'else if (x > p->data) insert(p->right, x);', 'else return; // Trùng giá trị', 'while (p != 0) {', '  if (x == p->data) return p;', '  p = x < p->data ? p->left : p->right;', '}', 'return 0;']);
    const emit = (line, activeId, x, note) => add(line, { x, p: activeId ?? 0 }, note, { nodes, edges, activeId, pathIds });
    emit(0, null, null, 'Cây rỗng.');
    for (const x of ints(values, 10)) {
      pathIds.length = 0;
      let p = nodes[0], parent = null, side = null;
      while (p) {
        pathIds.push(p.id);
        if (x === p.val) { emit(4, p.id, x, 'Giá trị đã tồn tại.'); break; }
        parent = p; side = x < p.val ? 'left' : 'right';
        emit(side === 'left' ? 2 : 3, p.id, x, 'Đi sang nhánh ' + (side === 'left' ? 'trái.' : 'phải.'));
        p = nodes.find(node => node.id === parent[side]);
      }
      if (p) continue;
      const node = { id: nodes.length + 1, val: x, left: null, right: null };
      nodes.push(node);
      if (parent) { parent[side] = node.id; edges.push({ from: parent.id, to: node.id, side }); }
      pathIds.push(node.id); emit(1, node.id, x, 'Chèn nút mới.');
    }
    if (searchTarget !== undefined && searchTarget !== null) {
      pathIds.length = 0;
      let p = nodes[0];
      while (p) {
        pathIds.push(p.id); emit(5, p.id, searchTarget, 'So sánh với nút hiện tại.');
        if (p.val === searchTarget) { emit(6, p.id, searchTarget, 'Tìm thấy.'); break; }
        emit(7, p.id, searchTarget, 'Đi đến nút con phù hợp.');
        p = nodes.find(node => node.id === p[searchTarget < p.val ? 'left' : 'right']);
      }
      if (!p) emit(9, null, searchTarget, 'Không tìm thấy.');
    }
    return { code, steps, nodes, edges };
  }

  function genTreeSteps(mode, input) {
    const arr = Array.isArray(input) ? input.slice(0, 15) : [], output = [], visited = [], frontier = [];
    const exists = i => i < arr.length && arr[i] != null && arr[i] !== 0;
    const dfsCode = ['void traverse(int i) {', '  if (empty(i)) return;',
      ...mode.split('').filter(x => ['0', '1', '2'].includes(x)).map(x => ({ '0': '  visit(v[i]);', '1': '  traverse(2*i + 1);', '2': '  traverse(2*i + 2);' })[x]), '}'];
    const { code, steps, add } = trace(mode === 'bfs' ? ['queue.push(0);', 'while (!queue.empty()) {', '  int i = queue.front(); queue.pop();', '  visit(v[i]);', '  if (exists(2*i+1)) queue.push(2*i+1);', '  if (exists(2*i+2)) queue.push(2*i+2);', '}'] : dfsCode);
    const emit = (line, i, note) => add(line, { i, output: output.join(', '), frontier: frontier.join(', ') }, note, { arr, activeIdx: i, visited, output, frontier });
    emit(0, null, 'Bắt đầu duyệt cây.');
    if (mode === 'bfs') {
      if (exists(0)) frontier.push(0);
      while (frontier.length) {
        const i = frontier.shift(); emit(2, i, 'Lấy nút đầu hàng đợi.');
        visited.push(i); output.push(arr[i]); emit(3, i, 'Thăm nút.');
        for (let k = 1; k <= 2; k++) if (exists(2*i+k)) { frontier.push(2*i+k); emit(3+k, i, 'Thêm nút con vào hàng đợi.'); }
      }
    } else {
      function walk(i) {
        if (!exists(i)) return;
        frontier.push(i); emit(0, i, 'Vào nút.');
        for (let k = 0; k < 3; k++) {
          const action = mode[k];
          if (action === '0') { visited.push(i); output.push(arr[i]); emit(k+2, i, 'Thăm nút.'); }
          else if (action === '1' || action === '2') { emit(k+2, i, 'Duyệt cây con.'); walk(2*i+Number(action)); }
        }
        frontier.pop(); emit(code.length-1, i, 'Quay về nút cha.');
      }
      walk(0);
    }
    emit(code.length-1, null, 'Hoàn tất duyệt cây.');
    return { code, steps, output };
  }

  const graphEdges = [[0,1],[0,2],[1,3],[1,4],[2,4],[2,5],[3,5]];
  function genGraphSteps(mode) {
    const visited = [], order = [], frontier = [];
    const neighbors = v => graphEdges.flatMap(([a,b]) => a === v ? [b] : b === v ? [a] : []).sort((a,b) => a-b);
    const { code, steps, add } = trace(mode === 'bfs' ?
      ['visited[0] = true; queue.push(0);', 'while (!queue.empty()) {', '  int v = queue.front(); queue.pop(); visit(v);', '  for (int u : adj[v])', '    if (!visited[u]) {', '      visited[u] = true; queue.push(u);', '    }', '}'] :
      ['void dfs(int v) {', '  visited[v] = true; visit(v);', '  for (int u : adj[v])', '    if (!visited[u]) dfs(u);', '}']);
    const emit = (line, activeNode, note, u = null) => add(line, { v: activeNode, u, frontier: frontier.join(', '), order: order.join(', ') }, note, { activeNode, frontier, visited, order });
    if (mode === 'bfs') {
      visited.push(0); frontier.push(0); emit(0, 0, 'Đánh dấu và đưa đỉnh 0 vào hàng đợi.');
      while (frontier.length) {
        const v = frontier.shift(); order.push(v); emit(2, v, 'Lấy đỉnh đầu hàng đợi.');
        for (const u of neighbors(v)) {
          emit(3, v, 'Kiểm tra đỉnh kề.', u);
          if (!visited.includes(u)) { visited.push(u); frontier.push(u); emit(5, v, 'Đánh dấu và thêm đỉnh kề.', u); }
        }
      }
    } else {
      function dfs(v) {
        frontier.push(v); visited.push(v); order.push(v); emit(1, v, 'Thăm đỉnh và đánh dấu.');
        for (const u of neighbors(v)) {
          emit(2, v, 'Kiểm tra đỉnh kề.', u);
          if (!visited.includes(u)) { emit(3, v, 'Đệ quy vào đỉnh chưa thăm.', u); dfs(u); }
        }
        frontier.pop(); emit(4, v, 'Quay lui.');
      }
      dfs(0);
    }
    emit(code.length - 1, null, 'Đã duyệt hết các đỉnh.');
    return { code, steps, order };
  }

  globalThis.__ET2100_VIZ = {
    genBigOSteps, genStackSteps, genQueueSteps, genLinkedListSteps, genFibSteps, genHanoiSteps,
    genSortSteps, genBinarySearchSteps, genBstSteps, genTreeSteps, genGraphSteps
  };
  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    let timer = null, panel = null, model = null, index = 0;
    const savedStates = Object.create(null);
    const stopAutoPlay = () => {
      if (timer !== null) clearInterval(timer);
      timer = null;
      const button = panel?.querySelector('[data-et-action="play"]');
      if (button) button.textContent = '▶ Tự chạy';
    };
    const lessons = {
      'et-01-intro': { modes: [['logn','Logarit'],['n','Tuyến tính'],['nlogn','N log N'],['n2','Bậc hai']], size: [4,8,16], initial: 'nlogn' },
      'et-02-stack': { modes: [['correct','Peek đúng'],['buggy','Peek lỗi']], ops: [['push','Push'],['pop','Pop'],['peek','Peek']], preset: 'push:7 push:3 peek pop peek' },
      'et-03-queue': { modes: [['linear','Tuyến tính'],['circular','Vòng']], ops: [['enqueue','Enqueue'],['dequeue','Dequeue'],['peek','Peek']], preset: 'enqueue:1 enqueue:2 enqueue:3 enqueue:4 enqueue:5 dequeue dequeue enqueue:6 enqueue:7' },
      'et-04-linkedlist': { modes: [['single','Liên kết đơn']], ops: [['addFirst','Thêm đầu'],['addLast','Thêm cuối'],['removeFirst','Xóa đầu']], preset: 'addLast:4 addFirst:2 addLast:8 removeFirst' },
      'et-05-recursion': { modes: [['fib','Fibonacci'],['hanoi','Tháp Hà Nội']], size: [1,2,3,4,5,6] },
      'et-06-sort': { modes: [['selection','Selection'],['insertion','Insertion'],['bubble','Bubble'],['quick','Quick'],['heap','Heap']], preset: '5, 1, 4, 2, 3', min: 2, max: 10 },
      'et-07-search': { modes: [['binary','Tìm kiếm nhị phân'],['bst','Cây BST']], preset: '2, 5, 8, 12, 16, 23, 38, 56, 72', min: 2, max: 12, target: 23 },
      'et-08-tree': { modes: [['012','NLR'],['102','LNR'],['120','LRN'],['bfs','BFS']], preset: '1, 2, 3, 4, 5, 6, 7', min: 1, max: 15 },
      'et-09-graph': { modes: [['bfs','BFS'],['dfs','DFS']] }
    };
    const selectOptions = pairs => pairs.map(([value,label]) => '<option value="' + esc(value) + '">' + esc(label) + '</option>').join('');
    const cells = (arr, classes, labels = () => '') => '<div class="et-viz-cells">' + arr.map((value, i) =>
      '<div class="et-viz-cell-wrap"><span class="et-viz-pointer">' + esc(labels(i)) + '</span><div class="et-viz-cell ' + esc(classes(i)) + '">' + esc(value ?? '·') + '</div><small>' + esc(i) + '</small></div>').join('') + '</div>';
    const sequence = (label, values) => '<div class="et-viz-sequence"><strong>' + esc(label) + '</strong><span>' + esc(values.length ? values.join(' → ') : '∅') + '</span></div>';
    const svg = (width, height, content, minWidth) => '<svg class="et-viz-svg" style="min-width:' + esc(Math.min(Math.max(260, minWidth || width), width)) + 'px" viewBox="0 0 ' + esc(width) + ' ' + esc(height) + '" role="img" aria-label="Sơ đồ cấu trúc dữ liệu"><defs><marker id="et-viz-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6Z" class="et-viz-arrow"/></marker></defs>' + content + '</svg>';
    const edge = (a,b,arrow = false) => '<line class="et-viz-edge" x1="' + esc(a.x) + '" y1="' + esc(a.y) + '" x2="' + esc(b.x) + '" y2="' + esc(b.y) + '"' + (arrow ? ' marker-end="url(#et-viz-arrow)"' : '') + '/>';
    const node = (p,value,cls,label = '') => {
      const text = String(value);
      const wide = text.length > 3;
      const shape = wide
        ? '<rect x="' + esc(p.x - Math.max(24, Math.min(48, text.length * 4.5 + 8))) + '" y="' + esc(p.y - 18) + '" width="' + esc(Math.max(48, Math.min(96, text.length * 9 + 16))) + '" height="36" rx="18"/>'
        : '<circle cx="' + esc(p.x) + '" cy="' + esc(p.y) + '" r="21"/>';
      const display = text.length > 9 ? text.slice(0, 8) + '…' : text;
      return '<g class="et-viz-node ' + esc(cls) + '"><title>' + esc(text) + '</title>' + shape + '<text x="' + esc(p.x) + '" y="' + esc(p.y+4) + '">' + esc(display) + '</text><text class="et-viz-node-label" x="' + esc(p.x) + '" y="' + esc(p.y-28) + '">' + esc(label) + '</text></g>';
    };
    function treeSvg(nodes, edges, active, visited) {
      if (!nodes.length) return svg(500, 100, '<text x="250" y="50" class="et-viz-empty">Cây rỗng</text>');
      const pos = new Map(), nodeMap = new Map(nodes.map(n => [n.id,n]));
      const root = nodes[0].id;
      let rank = 0, maxDepth = 0;
      function place(id, depth) {
        const n = nodeMap.get(id);
        if (!n) return;
        const left = edges.find(e => e.from === id && e.side === 'left');
        const right = edges.find(e => e.from === id && e.side === 'right');
        if (left) place(left.to, depth+1);
        pos.set(id,{ x: 40 + rank++ * 64, y: 48 + depth*68 });
        maxDepth = Math.max(maxDepth,depth);
        if (right) place(right.to,depth+1);
      }
      place(root,0);
      return svg(Math.max(300,rank*64+16),maxDepth*68+90,
        edges.filter(e => pos.has(e.from) && pos.has(e.to)).map(e => edge(pos.get(e.from),pos.get(e.to))).join('') +
        nodes.filter(n => pos.has(n.id)).map(n => node(pos.get(n.id),n.val,n.id === active ? 'is-active' : visited.includes(n.id) ? 'is-done' : '')).join(''),
        Math.max(300, rank * 56));
    }
    function listSvg(s) {
      const ordered = [], remaining = [...s.nodes];
      let current = s.head;
      while (current !== null) {
        const i = remaining.findIndex(n => n.id === current);
        if (i < 0) break;
        const n = remaining.splice(i,1)[0]; ordered.push(n); current = n.next;
      }
      ordered.push(...remaining);
      const pos = new Map(ordered.map((n,i) => [n.id,{x: 50+i*100,y: 64}]));
      const width = Math.max(300,ordered.length*100+90);
      const content = ordered.map(n => {
        const a = pos.get(n.id), b = pos.get(n.next);
        return b ? edge({x:a.x+(b.x>a.x?22:-22),y:a.y},{x:b.x+(b.x>a.x?-24:24),y:b.y},true) : edge({x:a.x+22,y:a.y},{x:a.x+39,y:a.y},true);
      }).join('') + ordered.map(n => node(pos.get(n.id),n.val,n.id===s.p?'is-active':'',[n.id===s.head?'head':'',n.id===s.tail?'tail':'',n.id===s.p?'p':''].filter(Boolean).join(' / '))).join('');
      return svg(width,110,content || '<text x="150" y="55" class="et-viz-empty">head = tail = 0</text>', Math.max(300, ordered.length * 90));
    }
    function graphSvg(s) {
      const pos = [{x:56,y:120},{x:165,y:52},{x:165,y:188},{x:295,y:40},{x:295,y:120},{x:295,y:200}];
      return svg(350,245,graphEdges.map(([a,b])=>edge(pos[a],pos[b])).join('') +
        pos.map((p,i)=>node(p,i,i===s.activeNode?'is-active':s.visited.includes(i)?'is-done':'')).join(''));
    }
    function stage(lid, mode, s) {
      if (lid === 'et-01-intro') {
        return '<div class="et-viz-count">' + esc(s.count) + '<small> phép toán</small></div>' +
          cells(s.thresholds,i=>i===s.activeIdx?'is-active':i<s.activeIdx?'is-done':'',i=>'i') +
          '<div class="et-viz-meter"><span style="width:' + esc(100*s.count/Math.max(1,model.count)) + '%"></span></div>';
      }
      if (lid === 'et-02-stack') return cells(s.data,i=>i===s.activeIdx?'is-active':i<=s.top?'is-done':'',i=>i===s.top?'top':'');
      if (lid === 'et-03-queue') return cells(s.data,i=>s.wasted.includes(i)?'is-muted':s.data[i]!=null?'is-done':'',i=>[i===s.front?'front':'',i===s.rear?'rear':''].filter(Boolean).join('/')) +
        (s.falseFull?'<div class="et-viz-warning">Đầy giả · còn ô trống ở đầu</div>':'');
      if (lid === 'et-04-linkedlist') return listSvg(s);
      if (lid === 'et-05-recursion') {
        const frames = '<div class="et-viz-frames"><strong>Call Stack</strong>' + s.frames.slice().reverse().map((f,i)=>'<div class="et-viz-frame '+(i===0?'is-active':'')+'">'+esc(Object.entries(f).filter(([,v])=>v!==null).map(([k,v])=>k+'='+v).join(' · '))+'</div>').join('') + (s.frames.length?'':'<small>∅</small>') + '</div>';
        const pegs = s.pegs ? '<div class="et-viz-pegs">' + s.pegs.map((peg,i)=>'<div><div class="et-viz-peg">'+peg.slice().reverse().map(d=>'<span style="width:'+esc(25+d*15)+'%">'+esc(d)+'</span>').join('')+'</div><strong>'+esc('ABC'[i])+'</strong></div>').join('')+'</div>' : '';
        return pegs + frames;
      }
      if (lid === 'et-06-sort') {
        const min = Math.min(0,...s.arr), max = Math.max(1,...s.arr);
        return '<div class="et-viz-bars">'+s.arr.map((v,i)=>{
          const cls = s.swap.includes(i)?'is-swap':s.compare.includes(i)?'is-active':s.pivot===i?'is-pivot':s.sorted.includes(i)?'is-done':'';
          const pointers = Object.entries(s.pointers).filter(([k,val])=>['i','j','m','l','u','c'].includes(k)&&val===i).map(([k])=>k).join('/');
          return '<div><span class="et-viz-pointer">'+esc(pointers)+'</span><span class="et-viz-bar '+cls+'" style="height:'+esc(24+100*(v-min)/Math.max(1,max-min))+'px">'+esc(v)+'</span><small>'+esc(i)+'</small></div>';
        }).join('')+'</div>';
      }
      if (lid === 'et-07-search') {
        return mode === 'bst' ? treeSvg(s.nodes,s.edges,s.activeId,s.pathIds) : cells(s.arr,i=>i===s.mid?'is-active':i===s.foundIdx?'is-done':s.eliminated.includes(i)?'is-muted':'',i=>[i===s.l?'l':'',i===s.r?'r':'',i===s.mid?'mid':''].filter(Boolean).join('/'));
      }
      if (lid === 'et-08-tree') {
        const nodes = [], edges = [];
        function collect(i,parent,side) {
          if (i>=s.arr.length || s.arr[i] == null || s.arr[i]===0) return;
          nodes.push({id:i,val:s.arr[i]});
          if (parent!==null) edges.push({from:parent,to:i,side});
          collect(2*i+1,i,'left'); collect(2*i+2,i,'right');
        }
        collect(0,null,null);
        const arrStrip = cells(s.arr, i => i===s.activeIdx?'is-active':s.visited.includes(i)?'is-done':(s.arr[i]==null||s.arr[i]===0)?'is-muted':'', i => {
          if (s.activeIdx == null) return '';
          if (i === s.activeIdx) return 'i';
          if (i === 2*s.activeIdx + 1) return '2i+1';
          if (i === 2*s.activeIdx + 2) return '2i+2';
          return '';
        });
        return treeSvg(nodes,edges,s.activeIdx,s.visited)+arrStrip+sequence('Thứ tự duyệt',s.output)+sequence(mode==='bfs'?'Hàng đợi':'Ngăn xếp',s.frontier);
      }
      return graphSvg(s)+sequence(mode==='bfs'?'Hàng đợi':'Ngăn xếp',s.frontier)+sequence('Thứ tự duyệt',s.order);
    }

    function mount() {
      if (typeof ROUTE === 'undefined' || ROUTE.view !== 'subject' || ROUTE.sid !== 'et2100' || ROUTE.tab !== 'learn' || !ROUTE.a) {
        document.getElementById('et-viz-panel')?.remove(); panel = null; return;
      }
      const lid = ROUTE.a, config = lessons[lid], anchor = document.getElementById('sec-0');
      if (!config || !anchor) return;
      const existing = document.getElementById('et-viz-panel');
      if (existing?.dataset.lid === lid) return;
      existing?.remove();
      panel = document.createElement('section');
      panel.id = 'et-viz-panel'; panel.className = 'et-viz-card mb-6 no-print'; panel.dataset.lid = lid;
      panel.innerHTML = '<header class="et-viz-header"><h3>⚡ Mô phỏng luồng giá trị từng bước</h3><select data-et="mode" aria-label="Chế độ">'+selectOptions(config.modes)+'</select></header>'+
        '<div class="et-viz-settings">'+
        (config.size ? '<label>n <select data-et="size">'+selectOptions(config.size.map(n=>[n,n]))+'</select></label>' : '')+
        (config.preset ? '<label class="et-viz-input-label">'+(config.ops?'Chuỗi thao tác':'Dữ liệu')+' <input data-et="input" value="'+esc(config.preset)+'"></label>' : '')+
        (config.target!==undefined?'<label>Giá trị tìm <input data-et="target" type="number" value="'+esc(config.target)+'"></label>':'')+
        (config.ops?'<label>Thêm thao tác <select data-et="op">'+selectOptions(config.ops)+'</select></label><label>Giá trị <input data-et="val" type="number" value="9"></label><button data-et-action="append">+ Thêm</button>':'')+
        '<button data-et-action="apply">Chạy dữ liệu</button><button data-et-action="reset">Mẫu</button><span class="et-viz-error" role="status"></span></div>'+
        '<div class="et-viz-playback"><button data-et-action="first">⏮ Đầu</button><button data-et-action="prev">◀ Lùi</button><button data-et-action="play">▶ Tự chạy</button><button data-et-action="next">⏭ Tiếp</button><button data-et-action="last">⏭ Cuối</button><label>Tốc độ <select data-et="speed">'+selectOptions([[1200,'Chậm'],[600,'Vừa'],[250,'Nhanh']])+'</select></label><label class="et-viz-range"><span data-et="progress"></span><input data-et="range" type="range" min="0" value="0"></label></div>'+
        '<div class="et-viz-grid"><div class="et-viz-left"><div class="et-viz-stage"></div><div class="et-viz-vars"></div><div class="et-viz-note" aria-live="polite"></div></div><div class="et-viz-code" aria-label="Mã C++"></div></div>';
      anchor.before(panel);
      const q = name => panel.querySelector('[data-et="'+name+'"]');
      const error = message => { panel.querySelector('.et-viz-error').textContent = message; };
      const mode = () => q('mode').value;
      let renderedMode = mode();
      function defaults() {
        q('mode').value = config.initial || config.modes[0][0];
        if (q('size')) {
          q('size').innerHTML = selectOptions(config.size.map(n=>[n,n]));
          q('size').value = lid==='et-01-intro'?'16':'5';
        }
        if (q('input')) q('input').value = config.preset;
        if (q('target')) q('target').value = config.target;
        q('speed').value = '600';
      }
      function setPlaybackEnabled(enabled) {
        for (const action of ['first','prev','play','next','last']) {
          const b = panel.querySelector('[data-et-action="'+action+'"]');
          if (b) b.disabled = !enabled;
        }
        if (q('range')) q('range').disabled = !enabled;
      }
      function persistState() {
        savedStates[lid] = {
          mode: mode(),
          size: q('size')?.value ?? null,
          input: q('input')?.value ?? null,
          target: q('target')?.value ?? null,
          speed: q('speed').value,
          index,
          model,
          renderedMode,
          errorMsg: panel.querySelector('.et-viz-error').textContent || '',
        };
      }
      function build() {
        stopAutoPlay(); error('');
        let values, ops, warning = '';
        if (config.ops) {
          const allowed = new Set(config.ops.map(o=>o[0]));
          const valOps = new Set(['push','enqueue','addFirst','addLast']);
          const rawTokens = q('input').value.trim().split(/[\s,;]+/).filter(Boolean);
          if (rawTokens.length > 24) warning = 'Chỉ chạy 24 thao tác đầu tiên.';
          ops = rawTokens.slice(0,24).map(token=>{
            const parts = token.split(':');
            const type = parts[0];
            if (!allowed.has(type)) throw Error('Thao tác không hợp lệ: ' + token);
            if (valOps.has(type)) {
              if (parts.length !== 2 || !/^-?\d+$/.test(parts[1])) throw Error('Thao tác thiếu hoặc sai số nguyên: ' + token);
              const num = Number(parts[1]);
              if (!Number.isSafeInteger(num)) throw Error('Số nguyên vượt giới hạn an toàn: ' + token);
              return { type, val: num };
            }
            if (parts.length !== 1) throw Error('Thao tác này không nhận tham số: ' + token);
            return { type };
          });
        } else if (config.max) {
          const max = mode()==='bst'?10:config.max, min = mode()==='bst'?1:config.min;
          const parts = q('input').value.trim().split(/[\s,;]+/).filter(Boolean);
          if (parts.length<min || parts.some(p=>! /^-?\d+$/.test(p) || !Number.isSafeInteger(Number(p)))) throw Error('Nhập ít nhất '+min+' số nguyên hợp lệ.');
          values = parts.slice(0,max).map(Number);
          if (parts.length>max) warning = 'Chỉ dùng '+max+' phần tử đầu.';
        }
        const m = mode(), size = Number(q('size')?.value), target = Number(q('target')?.value);
        if (q('target') && (!q('target').value.trim() || !Number.isSafeInteger(target))) throw Error('Nhập giá trị tìm là số nguyên.');
        if (lid === 'et-07-search' && m === 'binary') {
          for (let i = 1; i < values.length; i++) {
            if (values[i] < values[i - 1]) {
              throw Error('Mảng Tìm kiếm nhị phân phải sắp xếp tăng dần (ví dụ: 2, 5, 8, 12, 16, 23).');
            }
          }
        }
        const generators = {
          'et-01-intro':()=>genBigOSteps(m,size),
          'et-02-stack':()=>genStackSteps(ops,m==='buggy'),
          'et-03-queue':()=>genQueueSteps(ops,m),
          'et-04-linkedlist':()=>genLinkedListSteps(ops),
          'et-05-recursion':()=>m==='hanoi'?genHanoiSteps(size):genFibSteps(size),
          'et-06-sort':()=>genSortSteps(m,values),
          'et-07-search':()=>m==='bst'?genBstSteps(values,target):genBinarySearchSteps(values,target),
          'et-08-tree':()=>genTreeSteps(m,values),
          'et-09-graph':()=>genGraphSteps(m)
        };
        model = generators[lid](); renderedMode = m; index = 0;
        if (warning) error(warning);
        setPlaybackEnabled(true);
        render();
        persistState();
      }
      function safeBuild() {
        try { build(); } catch (e) {
          model = null;
          error(e.message);
          setPlaybackEnabled(false);
          panel.querySelector('.et-viz-stage').innerHTML = '';
          panel.querySelector('.et-viz-vars').innerHTML = '';
          panel.querySelector('.et-viz-note').textContent = 'Hãy sửa dữ liệu đầu vào rồi bấm "Chạy dữ liệu".';
          panel.querySelector('.et-viz-code').innerHTML = '';
          q('progress').textContent = 'Bước 0/0';
          persistState();
        }
      }
      function render() {
        if (!model || !model.steps.length) return;
        const s = model.steps[index], total = model.steps.length;
        q('range').max = total-1; q('range').value = index;
        q('progress').textContent = 'Bước '+(index+1)+'/'+total;
        panel.querySelector('.et-viz-stage').innerHTML = stage(lid,renderedMode,s);
        panel.querySelector('.et-viz-vars').innerHTML = Object.entries(s.vars).map(([k,v])=>'<span><b>'+esc(k)+'</b> '+esc(v===null?'—':Array.isArray(v)?v.join(', '):v)+'</span>').join('');
        panel.querySelector('.et-viz-note').textContent = s.note;
        const line = Math.max(0,Math.min(model.code.length-1,s.line));
        const box = panel.querySelector('.et-viz-code');
        box.innerHTML = model.code.map((c,i)=>'<div class="et-viz-code-line '+(i===line?'is-current':'')+'"><span>'+esc(i+1)+'</span><code>'+esc(c)+'</code></div>').join('');
        const active = box.children[line];
        if (active && (active.offsetTop < box.scrollTop || active.offsetTop+active.offsetHeight > box.scrollTop+box.clientHeight)) box.scrollTop = Math.max(0,active.offsetTop-box.clientHeight/2);
        for (const action of ['first','prev','next','last']) panel.querySelector('[data-et-action="'+action+'"]').disabled = action==='first'||action==='prev'?index===0:index===total-1;
        panel.querySelector('[data-et-action="play"]').disabled = false;
        q('range').disabled = false;
      }
      function go(to) { if (!model) return; index = Math.max(0,Math.min(model.steps.length-1,to)); render(); persistState(); }
      function updateMode() {
        if (lid==='et-05-recursion') {
          const n = Number(q('size').value);
          const sizes = mode()==='hanoi'?[1,2,3,4]:config.size;
          q('size').innerHTML=selectOptions(sizes.map(v=>[v,v]));
          q('size').value=String(Math.min(n,sizes.at(-1)));
        }
        if (lid==='et-06-sort') {
          if (mode()==='quick' && q('input').value===config.preset) q('input').value='6, 3, 9, 2, 7, 5, 8';
          if (mode()==='heap' && q('input').value===config.preset) q('input').value='4, 10, 3, 5, 1';
        }
        if (lid==='et-07-search' && mode()==='bst' && q('input').value===config.preset) q('input').value='23, 12, 38, 5, 16, 56, 2, 8, 72';
        safeBuild();
      }
      panel.addEventListener('click',e=>{
        const action = e.target.closest('[data-et-action]')?.dataset.etAction;
        if (!action) return;
        if (!model && !['apply','reset','append'].includes(action)) return;
        if (action==='play') {
          if (timer!==null) { stopAutoPlay(); return; }
          if (index===model.steps.length-1) go(0);
          panel.querySelector('[data-et-action="play"]').textContent='⏸ Dừng';
          timer=setInterval(()=>{
            if (!panel?.isConnected || index>=model.steps.length-1) { stopAutoPlay(); return; }
            go(index+1); if (index>=model.steps.length-1) stopAutoPlay();
          },Number(q('speed').value));
          return;
        }
        stopAutoPlay();
        if (action==='apply') safeBuild();
        else if (action==='reset') { defaults(); updateMode(); }
        else if (action==='append') {
          const type=q('op').value, value=q('val').value.trim();
          const needsVal = ['push','enqueue','addFirst','addLast'].includes(type);
          if (needsVal && (!/^-?\d+$/.test(value) || !Number.isSafeInteger(Number(value)))) { error('Nhập số nguyên hợp lệ.'); return; }
          q('input').value = (q('input').value.trim() ? q('input').value.trim() + ' ' : '') + type + (needsVal ? ':' + value : '');
          safeBuild();
        } else if (action==='first') go(0);
        else if (action==='prev') go(index-1);
        else if (action==='next') go(index+1);
        else if (action==='last') go(model.steps.length-1);
      });
      panel.addEventListener('change',e=>{
        const name=e.target.dataset.et;
        stopAutoPlay();
        if (name==='mode') updateMode();
        else if (name==='speed') persistState();
        else if (['size','input','target'].includes(name)) safeBuild();
      });
      q('range').addEventListener('input',()=>{stopAutoPlay();go(Number(q('range').value));});
      const prev = savedStates[lid];
      if (prev) {
        defaults();
        if (prev.mode) q('mode').value = prev.mode;
        if (lid === 'et-05-recursion' && q('size')) {
          const sizes = q('mode').value === 'hanoi' ? [1,2,3,4] : config.size;
          q('size').innerHTML = selectOptions(sizes.map(v=>[v,v]));
        }
        if (q('size') && prev.size != null) q('size').value = prev.size;
        if (q('input') && prev.input != null) q('input').value = prev.input;
        if (q('target') && prev.target != null) q('target').value = prev.target;
        if (prev.speed) q('speed').value = prev.speed;
        if (prev.model) {
          model = prev.model;
          renderedMode = prev.renderedMode || q('mode').value;
          index = Math.max(0, Math.min(model.steps.length - 1, prev.index || 0));
          error(prev.errorMsg || '');
          setPlaybackEnabled(true);
          render();
        } else {
          safeBuild();
        }
      } else {
        defaults();
        safeBuild();
      }
    }
    function safeMount() { try { mount(); } catch (err) { console.error('ET2100 visualizer:',err); } }
    try {
      if (typeof afterRender === 'function') {
        const previous = afterRender;
        afterRender = function (...args) {
          stopAutoPlay();
          try { return previous.apply(this,args); }
          finally { safeMount(); }
        };
      }
    } catch (err) { console.error('ET2100 hook:',err); }
    if (document.getElementById('sec-0')) safeMount();
  }
})();
