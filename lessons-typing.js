// Typing content: code to type, test sentences, coding lessons and speed tricks
{
const L = window.LESSONS

// ---------- code for timed tests ----------
// Four spaces for each indent. The app skips the indent for you, as a code editor does.
L.code = {
  cpp: { name: 'C++', s: [
String.raw`int gcd(int a, int b) {
    return b == 0 ? a : gcd(b, a % b);
}`,
String.raw`int n;
cin >> n;
vector<int> a(n);
for (int i = 0; i < n; i++) {
    cin >> a[i];
}
sort(a.begin(), a.end());`,
String.raw`int lo = 0, hi = n - 1;
while (lo < hi) {
    int mid = (lo + hi) / 2;
    if (a[mid] >= x) hi = mid;
    else lo = mid + 1;
}`,
String.raw`long long power(long long b, long long e, long long m) {
    long long r = 1;
    while (e > 0) {
        if (e & 1) r = r * b % m;
        b = b * b % m;
        e >>= 1;
    }
    return r;
}`,
String.raw`queue<int> q;
q.push(s);
dist[s] = 0;
while (!q.empty()) {
    int u = q.front();
    q.pop();
    for (int v : g[u]) {
        if (dist[v] == -1) {
            dist[v] = dist[u] + 1;
            q.push(v);
        }
    }
}`,
String.raw`map<string, int> cnt;
for (auto &w : words) {
    cnt[w]++;
}
for (auto &[k, v] : cnt) {
    cout << k << " " << v << "\n";
}`,
String.raw`int find(int x) {
    return p[x] == x ? x : p[x] = find(p[x]);
}`,
String.raw`vector<long long> pre(n + 1, 0);
for (int i = 0; i < n; i++) {
    pre[i + 1] = pre[i] + a[i];
}
cout << pre[r] - pre[l - 1] << "\n";`,
String.raw`int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) solve();
    return 0;
}`,
String.raw`for (int i = 1; i <= n; i++) {
    for (int w = cap; w >= wt[i]; w--) {
        dp[w] = max(dp[w], dp[w - wt[i]] + val[i]);
    }
}`,
String.raw`vector<bool> prime(n + 1, true);
for (int i = 2; i * i <= n; i++) {
    if (!prime[i]) continue;
    for (int j = i * i; j <= n; j += i) {
        prime[j] = false;
    }
}`,
String.raw`int best = 0, sum = 0;
for (int x : a) {
    sum = max(x, sum + x);
    best = max(best, sum);
}
cout << best << "\n";` ] },
  py: { name: 'Python', s: [
String.raw`def gcd(a, b):
    while b:
        a, b = b, a % b
    return a`,
String.raw`n = int(input())
nums = list(map(int, input().split()))
nums.sort(reverse=True)
print(sum(nums[:3]))`,
String.raw`from collections import Counter

words = input().lower().split()
for word, n in Counter(words).most_common(5):
    print(f"{word}: {n}")`,
String.raw`def bfs(graph, start):
    seen = {start}
    queue = deque([start])
    while queue:
        node = queue.popleft()
        for nxt in graph[node]:
            if nxt not in seen:
                seen.add(nxt)
                queue.append(nxt)
    return seen`,
String.raw`def search(a, x):
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == x:
            return mid
        if a[mid] < x:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
String.raw`squares = [x * x for x in range(1, 11) if x % 2 == 0]
pairs = {k: v for k, v in zip("abc", squares)}
print(squares, pairs["a"])`,
String.raw`class Account:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("amount must be positive")
        self.balance += amount`,
String.raw`with open("data.csv") as f:
    rows = [line.strip().split(",") for line in f]
total = sum(float(r[2]) for r in rows[1:])
print(f"Total: {total:.2f}")`,
String.raw`dp = [0] * (cap + 1)
for w, v in items:
    for c in range(cap, w - 1, -1):
        dp[c] = max(dp[c], dp[c - w] + v)
print(dp[cap])` ] },
  java: { name: 'Java', s: [
String.raw`static int gcd(int a, int b) {
    return b == 0 ? a : gcd(b, a % b);
}`,
String.raw`Scanner sc = new Scanner(System.in);
int n = sc.nextInt();
int[] a = new int[n];
for (int i = 0; i < n; i++) {
    a[i] = sc.nextInt();
}
Arrays.sort(a);
System.out.println(a[n - 1]);`,
String.raw`Map<String, Integer> count = new HashMap<>();
for (String w : words) {
    count.put(w, count.getOrDefault(w, 0) + 1);
}`,
String.raw`int lo = 0, hi = n - 1;
while (lo <= hi) {
    int mid = (lo + hi) / 2;
    if (a[mid] == x) return mid;
    if (a[mid] < x) lo = mid + 1;
    else hi = mid - 1;
}
return -1;`,
String.raw`Deque<Integer> queue = new ArrayDeque<>();
queue.add(start);
seen[start] = true;
while (!queue.isEmpty()) {
    int u = queue.poll();
    for (int v : graph.get(u)) {
        if (!seen[v]) {
            seen[v] = true;
            queue.add(v);
        }
    }
}`,
String.raw`public class User {
    private final String name;
    private int points = 0;

    public User(String name) {
        this.name = name;
    }

    public void add(int n) {
        points += n;
    }
}`,
String.raw`List<Integer> even = nums.stream()
    .filter(x -> x % 2 == 0)
    .map(x -> x * x)
    .collect(Collectors.toList());`,
String.raw`StringBuilder sb = new StringBuilder();
for (int i = s.length() - 1; i >= 0; i--) {
    sb.append(s.charAt(i));
}
System.out.println(sb.toString().equals(s));` ] },
  js: { name: 'JavaScript', s: [
String.raw`const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
console.log(gcd(48, 18));`,
String.raw`async function load(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed: " + res.status);
    return res.json();
}`,
String.raw`const total = items
    .filter((x) => x.price > 0)
    .reduce((sum, x) => sum + x.price * x.count, 0);`,
String.raw`const count = {};
for (const w of text.toLowerCase().split(" ")) {
    count[w] = (count[w] || 0) + 1;
}`,
"function debounce(fn, ms) {\n    let timer;\n    return (...args) => {\n        clearTimeout(timer);\n        timer = setTimeout(() => fn(...args), ms);\n    };\n}",
"const { name, age = 18 } = user;\nconst line = `${name} is ${age} years old`;\ndocument.title = line;",
String.raw`button.addEventListener("click", (event) => {
    event.preventDefault();
    list.innerHTML = "";
    render({ page: page + 1, size: 20 });
});`,
String.raw`const grid = Array.from({ length: n }, () => Array(m).fill(0));
for (let i = 1; i < n; i++) {
    for (let j = 1; j < m; j++) {
        grid[i][j] = Math.max(grid[i - 1][j], grid[i][j - 1]);
    }
}`,
String.raw`export class Stack {
    items = [];
    push(x) {
        this.items.push(x);
    }
    pop() {
        return this.items.pop();
    }
}` ] }
}

// ---------- English for timed tests ----------
L.sent = [
  'A good question is often more useful than a quick answer.', 'She explained the plan in two minutes, and everyone understood it.', 'We tested the idea with ten customers before we built anything.',
  'Please check the numbers again before you send the report.', 'The first version was simple, but it solved a real problem.', 'If you are not sure, ask early and save everyone some time.',
  'He speaks slowly when the topic is new, and that helps people follow.', 'The train was late, so I called the office and moved the meeting.', 'Small steps every day bring better results than one long night.',
  'Our team shares one list, so nobody has to guess what comes next.', 'I read the error message twice, and then the fix was easy to see.', 'Most people remember a short story better than a long list of facts.',
  'You can change the price later, but you cannot change a first impression.', 'They wrote down every mistake and used the list to improve.', 'The new design is clean, and it loads much faster than before.',
  'Tell me what you tried, what you expected, and what happened.', 'It takes a few weeks to build a habit, so be patient with yourself.', 'The customer said yes because we listened first and talked less.',
  'Keep your hands relaxed, and let each finger do its own job.', 'We finished the project on time because everyone knew the goal.'
]

// ---------- coding lessons, before "Your corrected sentences" ----------
L.typing.forEach((x, i) => x.g = i < 4 ? 'Keys' : 'English')
const own = L.typing.findIndex(x => x.id === 'own')
L.typing.splice(own, 0,
  { id: 'br', g: 'Coding', name: 'Brackets', note: 'Hold Shift with one hand and press the bracket with the other', s: ['f(x) g(a, b) h(i) max(a, b) min(x, y)', 'a[i] a[0] dp[i][j] s[n - 1] grid[r][c]', '{ x } { a, b } {{ 0 }} () => { } if (x) { }', 'f(a[i]) g({ x }) (a[0]) [f(x)] {(i)}', 'list<int> map<int, int> <div> </div> a < b > c'] },
  { id: 'op', g: 'Coding', name: 'Operators', note: 'Two symbols together should feel like one key', s: ['i++ j-- x += 1 y -= 2 z *= 3 n /= 2', 'a == b x != y i <= n j >= 0 !done', 'a && b x || y a & 1 b | 2 c ^ d ~x', 'x = a + b * c - d / e % 10', 'p->next a << 1 b >> 1 x => x ** 2 a ? b : c'] },
  { id: 'sym', g: 'Coding', name: 'Quotes and signs', note: 'Slow symbols: quotes, colons, _ # $ @ and the slash', s: ['"yes" "no" \'a\' \'b\' "" "x: 1" \'\\n\' "\\t"', 'std::cout; int x; return 0; a, b, c;', 'my_name max_len __init__ _id user_id', '#include #define $price @media @app // note', '/* start */ https://a.io/b?c=1&d=2 C:\\temp'] },
  { id: 'dig', g: 'Coding', name: 'Numbers in code', note: 'Reach up with the right finger and come straight back', s: ['1e9 + 7 100005 998244353 1024 65536', '0x3f 0xff 0b1010 1e-9 3.14159 2.718', 'a[10] b[25] n = 36 k = 47 m = 89', 'x = 120 y = 3456 z = 7890 w = 5061', '2026-01-15 10:45:30 192.168.0.1 v2.7.13'] },
  { id: 'cam', g: 'Coding', name: 'Variable names', note: 'Capitals and underscores without a stop', s: ['userName totalCount isValid maxValue getItem', 'lastIndex startTime parseInt onClick toString', 'user_name total_count is_valid max_value', 'MAX_SIZE API_KEY BASE_URL HashMap ArrayList', 'leftNode rightNode minHeap edgeList visitCount'] },
  { id: 'chunk', g: 'Coding', name: 'Contest lines', note: 'Learn each line as one movement', s: ['for (int i = 0; i < n; i++)', 'while (l < r) { l++; r--; }', 'sort(a.begin(), a.end());', 'vector<int> a(n); cin >> a[i];', 'cout << ans << "\\n";', '#include <bits/stdc++.h>', 'if (x > y) swap(x, y);', 'for (auto &x : a) sum += x;', 'pair<int, int> p = {0, 1};', 'const int MOD = 1e9 + 7;', 'dp[i] = max(dp[i - 1], dp[i]);', 'long long ans = 0;'], rep: 2 }
)

// ---------- learn the keys, two at a time ----------
// k: the new keys. t: text for steps that need symbols; without it the app builds the text from the keys you know.
L.keys = [
  { g: 'Home row', id: 'fj', k: 'fj', name: 'F and J', note: 'Pointing fingers. Feel the small bumps on these two keys.' },
  { g: 'Home row', id: 'dk', k: 'dk', name: 'D and K', note: 'Middle fingers. They already rest on these keys.' },
  { g: 'Home row', id: 'sl', k: 'sl', name: 'S and L', note: 'Ring fingers. Keep the other fingers still.' },
  { g: 'Home row', id: 'as', k: 'a;', name: 'A and ;', note: 'Little fingers. Press lightly.' },
  { g: 'Home row', id: 'gh', k: 'gh', name: 'G and H', note: 'Pointing fingers move one key to the middle, then go back.' },
  { g: 'Top row', id: 'ei', k: 'ei', name: 'E and I', note: 'Middle fingers reach up.' },
  { g: 'Top row', id: 'ru', k: 'ru', name: 'R and U', note: 'Pointing fingers reach up.' },
  { g: 'Top row', id: 'ty', k: 'ty', name: 'T and Y', note: 'Pointing fingers reach up and to the middle.' },
  { g: 'Top row', id: 'wo', k: 'wo', name: 'W and O', note: 'Ring fingers reach up.' },
  { g: 'Top row', id: 'qp', k: 'qp', name: 'Q and P', note: 'Little fingers reach up.' },
  { g: 'Bottom row', id: 'vm', k: 'vm', name: 'V and M', note: 'Pointing fingers reach down.' },
  { g: 'Bottom row', id: 'bn', k: 'bn', name: 'B and N', note: 'Pointing fingers reach down and to the middle.' },
  { g: 'Bottom row', id: 'cc', k: 'c,', name: 'C and comma', note: 'Middle fingers reach down.' },
  { g: 'Bottom row', id: 'xd', k: 'x.', name: 'X and full stop', note: 'Ring fingers reach down.' },
  { g: 'Bottom row', id: 'zs', k: 'z/', name: 'Z and /', note: 'Little fingers reach down.' },
  { g: 'Shift', id: 'sh', k: 'A', cap: 'Aa', name: 'Capital letters', note: 'Hold Shift with the little finger of the other hand.', t: 'Aa Jj Ff Kk Dd Ll Ss Hh Tt Yy Anna Jack Sam Kim Tom Maria India London Monday June Hello Thanks Yes No API Array String True False None Node List'.split(' ') },
  { g: 'Numbers', id: 'n1', k: '4567', name: '4 5 6 7', note: 'Pointing fingers reach far up. Go back to F and J each time.', t: '44 77 55 66 47 74 56 65 4567 7654 456 765 475 647 a4 b5 c6 d7 45 67 5476'.split(' ') },
  { g: 'Numbers', id: 'n2', k: '38', name: '3 and 8', note: 'Middle fingers reach far up.', t: '33 88 38 83 338 883 348 837 3 83 358 384 a3 b8 38 368 873 8347 3856'.split(' ') },
  { g: 'Numbers', id: 'n3', k: '2910', name: '1 2 9 0', note: 'Ring fingers for 2 and 9. Little fingers for 1 and 0.', t: '22 99 11 00 29 92 10 01 12 90 100 2010 1024 2026 99 19 20 1290 9012 110 200'.split(' ') },
  { g: 'Code', id: 's1', k: '()', name: '( and )', note: 'Hold the left Shift. Ring finger for ( and little finger for ).', t: '() (a) (b) f() g() (x) (n) f(x) (i) max(a) min(b) ((a)) (a)(b) sum(n) main() get(i) pop()'.split(' ') },
  { g: 'Code', id: 's2', k: '[]{}', name: '[ ] { }', note: 'Right little finger. Add Shift for { and }.', t: '[] {} [i] {x} a[i] {} [0] {a} b[j] [n] dp[i] {i} a[0] [] s[k] {n} g[u] [i][j]'.split(' ') },
  { g: 'Code', id: 's3', k: '=+-_', name: '= + - _', note: 'Right little finger reaches far up. Shift for + and _.', t: '= == + ++ - -- _ += -= a = b i++ j-- n - 1 a + b x == y my_id max_n i += 1 k -= 2'.split(' ') },
  { g: 'Code', id: 's4', k: '<>!&|', name: '< > ! & |', note: 'Shift with the left hand for < > & and |. Shift with the right hand for !', t: '< > <= >= != ! && || a < b i > 0 <int> !ok a && b x || y >> << n != 0 i <= n'.split(' ') },
  { g: 'Code', id: 's5', k: '"\':', name: '" \' and :', note: 'Right little finger, one key right of ;', t: '" "" "a" \'b\' : "yes" \'x\' a: "no" if x: "id": 1 \'\' "name" else: "\'" try: "ok"'.split(' ') },
  { g: 'Code', id: 's6', k: '*%#$', name: '* % # $', note: 'Top row with Shift. Watch which hand holds Shift.', t: '* % # $ a * b n % 2 # note $5 x * x i % 10 #id $a 2 * n b % m #1 **'.split(' ') }
]
// Extra words, so every step has real words early
L.words = ('ask all sad dad fall lad salad flask lass alas fads add had has half hall glass flag gash shall dash hash lash gala slash flash ' +
  'did kid like side life file field idea high light said hide sail fail glide leaf desk feel sleek jade safe sale ideal ' +
  'use user rule sure fire sugar guard hard dark fresh figure result regular surf ' +
  'try yes day they style type stay year they just test start sift truth thirsty sturdy loyalty ' +
  'work world flow slow show know follow order power hello our out store story ' +
  'quit quiet equal quote quality require people paper people apply report support ' +
  'move time make some value over very video volume image model java var void ' +
  'number big begin object bring line node button binary balance nobody ' +
  'code class func const cache check call click count color accept, once, since, voice, ' +
  'next. text. index. exact. fix. box. extra. max. six. mix. ' +
  'size zero lazy prize freeze zone/ size/ and/or yes/no quiz puzzle realize').split(' ')

// ---------- speed tricks ----------
// why: what a study found, or common advice. src: the study it comes from.
L.alt = 'the they then them world right work with wish when problem profit visit city social island title body firm formal handle element panel chair laugh visual signal field ritual dismay quantity owns shape sight maps held dish fish torn turn half lens lend pale'.split(' ')
L.tricks = [
  { id: 'look', name: 'Look at the screen, not your hands', how: 'The keyboard picture is hidden in this drill. Find F and J by their small bumps, and trust your fingers.', why: 'Researchers who recorded the hands of 30 typists say: look at the screen. Looking down is a habit you can lose.', src: 'feit', secs: 30, goal: 'Do not look down once' },
  { id: 'one', name: 'One key, one finger, still hands', how: 'Always press a letter with the same finger. Keep your palms still and move only the fingers.', why: 'In the same study, fast typists used the same finger for each key and moved their hands very little.', src: 'feit', secs: 30, goal: 'Come back to F and J after each group' },
  { id: 'ahead', name: 'Read one or two words ahead', how: 'Your eyes should be on the next word while your fingers finish this one.', why: 'Fast typists move their fingers to the next keys early, before they need them.', src: 'feit', secs: 60, goal: 'Keep moving, with no stop between words' },
  { id: 'over', name: 'Overlap your keys', how: 'Press the next key before the last key is fully up. These words change hands often, so it is easy to feel.', why: 'In a study of 136 million key presses, the fastest typists overlapped 40 to 70% of their keys. The app measures yours.', src: 'dhakal', secs: 30, goal: 'Raise your overlap number' },
  { id: 'clean', name: 'Slow and clean', how: 'Go slower than you can. Your only goal is 98% correct.', why: 'Faster typists make fewer mistakes. Finding and fixing each mistake takes time.', src: 'dhakal', secs: 60, goal: '98% correct' },
  { id: 'pairs', name: 'Fix your slow pairs', how: 'The app times every two keys you press together. This drill repeats the pairs that slow you down.', why: 'In the same large study, pairs of letters typed with different fingers said the most about total speed.', src: 'dhakal', secs: 0, goal: 'Make each pair one smooth movement' },
  { id: 'burst', name: 'Fast bursts', how: 'Type as fast as you can for 15 seconds. Stay in front of the blue line, which runs 15% faster than your average.', why: 'In one study, the best typists had taken a typing class and tried to type fast in daily life.', src: 'keith', secs: 15, goal: 'Beat the blue line' },
  { id: 'chunk', name: 'Type code in chunks', how: 'Learn "for (int i = 0; i < n; i++)" as one movement, not 27 keys. In a contest, clean code saves more time than fast code.', why: 'This is common advice from programmers, not a study.', src: '', secs: 60, goal: 'No stop inside a line' }
]
L.sources = {
  feit: ['Feit and others, 2016: How We Type', 'https://userinterfaces.aalto.fi/how-we-type'],
  dhakal: ['Dhakal and others, 2018: 136 million keystrokes', 'https://userinterfaces.aalto.fi/136Mkeystrokes/'],
  keith: ['Keith and Ericsson, 2007: practice and typing speed', 'https://www.humanw.tu-darmstadt.de/media/orgpsy/keithericsson2007_preprint.pdf'],
  bad: ['Baddeley and Longman, 1978: short or long training sessions', 'https://gwern.net/doc/psychology/spaced-repetition/1978-baddeley.pdf']
}
}
