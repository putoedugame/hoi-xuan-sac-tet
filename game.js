// HỘI XUÂN – SẮC TẾT VIỆT NAM (Puto Edu)
const DEFAULT_QUESTIONS = [
  // SWING
  { id: 'SW1', game: 'SWING', q: 'Hoa gì thường nở vào dịp Tết ở miền Bắc?', a: ['Hoa đào', 'Đào'], hint: 'Hoa màu hồng rất quen thuộc ở miền Bắc.' },
  { id: 'SW2', game: 'SWING', q: 'Hoa gì thường được trưng bày ngày Tết ở miền Nam?', a: ['Hoa mai', 'Mai'], hint: 'Hoa màu vàng tươi 5 cánh.' },
  { id: 'SW3', game: 'SWING', q: 'Bánh chưng thường có hình gì?', a: ['Hình vuông', 'Vuông'], hint: 'Tượng trưng cho đất.' },
  { id: 'SW4', game: 'SWING', q: 'Ngày đầu tiên của năm âm lịch gọi là gì?', a: ['Mùng một tết', 'Mùng 1 tết', 'Mùng một', 'Mùng 1'], hint: 'Bắt đầu bằng chữ Mùng...' },
  { id: 'SW5', game: 'SWING', q: 'Vật gì thường treo sáng rực trước nhà dịp Tết?', a: ['Đèn lồng', 'Lồng đèn', 'Câu đối'], hint: 'Thường có màu đỏ, treo thành cặp.' },
  // CON
  { id: 'CN1', game: 'CON', q: 'Bánh chưng thường được gói bằng lá gì?', a: ['Lá dong', 'Lá chuối'], hint: 'Loại lá xanh bản rộng.' },
  { id: 'CN2', game: 'CON', q: 'Tết Nguyên Đán là dịp bắt đầu năm nào?', a: ['Năm mới âm lịch', 'Âm lịch', 'Năm mới'], hint: 'Không phải dương lịch.' },
  { id: 'CN3', game: 'CON', q: 'Màu sắc nào tượng trưng cho may mắn ngày Tết?', a: ['Màu đỏ', 'Đỏ', 'Màu vàng', 'Vàng'], hint: 'Màu của bao lì xì.' },
  { id: 'CN4', game: 'CON', q: 'Quả còn thường được làm từ chất liệu gì?', a: ['Vải', 'Vải thổ cẩm'], hint: 'Khâu từ nhiều mảnh màu sặc sỡ.' },
  { id: 'CN5', game: 'CON', q: 'Một loại quả hay có trên mâm ngũ quả?', a: ['Chuối', 'Bưởi', 'Cam', 'Xoài', 'Đu đủ', 'Dừa', 'Mãng cầu', 'Sung'], hint: 'Ví dụ: chuối, bưởi, xoài...' },
  // CHESS
  { id: 'CH1', game: 'CHESS', q: 'Bánh hình trụ dài hay ăn ngày Tết miền Nam gọi là gì?', a: ['Bánh tét'], hint: 'Tên có 2 chữ, bắt đầu bằng chữ Bánh...' },
  { id: 'CH2', game: 'CHESS', q: 'Hai dải giấy đỏ viết chữ thư pháp gọi là gì?', a: ['Câu đối', 'Câu đối đỏ'], hint: 'Thường treo hai bên cửa.' },
  { id: 'CH3', game: 'CHESS', q: 'Mâm bày 5 loại trái cây ngày Tết gọi là gì?', a: ['Mâm ngũ quả', 'Ngũ quả'], hint: 'Ngũ có nghĩa là 5.' },
  { id: 'CH4', game: 'CHESS', q: 'Phong bao màu đỏ trẻ em hay nhận ngày Tết gọi là gì?', a: ['Bao lì xì', 'Lì xì', 'Phong bao lì xì'], hint: 'Bên trong có tiền mừng tuổi.' },
  { id: 'CH5', game: 'CHESS', q: 'Ông gì mặc áo dài, cầm bút lông viết chữ ngày Tết?', a: ['Ông đồ'], hint: 'Thường ngồi cho chữ đầu năm.' },
  // TUG
  { id: 'TG1', game: 'TUG', q: 'Kể tên một loại hoa đặc trưng ngày Tết?', a: ['Hoa đào', 'Hoa mai', 'Hoa cúc', 'Hoa quất', 'Đào', 'Mai'], hint: 'Ví dụ: hoa đào hoặc hoa mai.' },
  { id: 'TG2', game: 'TUG', q: 'Kể tên một món ăn truyền thống ngày Tết?', a: ['Bánh chưng', 'Bánh tét', 'Thịt kho', 'Giò lụa', 'Dưa hành', 'Mứt'], hint: 'Ví dụ: bánh chưng, bánh tét...' },
  { id: 'TG3', game: 'TUG', q: 'Khi gặp người lớn ngày Tết, con nói lời gì?', a: ['Chúc mừng năm mới', 'Chúc tết', 'Chúc ông bà mạnh khỏe'], hint: 'Câu chúc phổ biến nhất đầu năm.' },
  { id: 'TG4', game: 'TUG', q: 'Trước Tết gia đình thường làm việc gì để nhà sạch đẹp?', a: ['Dọn nhà', 'Quét dọn', 'Trang trí nhà'], hint: 'Ai cũng phụ bố mẹ dọn dẹp.' },
  { id: 'TG5', game: 'TUG', q: 'Quả gì vỏ xanh ruột đỏ hay bày ngày Tết?', a: ['Dưa hấu', 'Quả dưa hấu'], hint: 'Tượng trưng cho sự may mắn.' },
  // POT
  { id: 'PT1', game: 'POT', q: 'Người lớn thường lì xì cho trẻ em vào dịp nào?', a: ['Tết nguyên đán', 'Tết', 'Năm mới', 'Mùng một tết'], hint: 'Lễ hội lớn nhất đầu năm.' },
  { id: 'PT2', game: 'POT', q: 'Hạt gì màu đỏ hay được khách cắn nhâm nhi ngày Tết?', a: ['Hạt dưa'], hint: 'Lấy từ quả dưa hấu.' },
  { id: 'PT3', game: 'POT', q: 'Cây gì quả vàng rực hay chưng trong nhà dịp Tết?', a: ['Cây quất', 'Quất', 'Cây tắc', 'Tắc'], hint: 'Trái nhỏ, tròn, màu cam vàng.' },
  { id: 'PT4', game: 'POT', q: 'Đêm chuyển giao giữa năm cũ và năm mới gọi là gì?', a: ['Giao thừa', 'Đêm giao thừa'], hint: 'Thời khắc bắn pháo hoa.' },
  { id: 'PT5', game: 'POT', q: 'Con vật nào tượng trưng cho năm mới Tết Đinh Mùi 2027?', a: ['Con dê', 'Dê', 'Mùi'], hint: 'Con giáp thứ 8.' }
];

const GAME_META = {
  SWING: { title: 'HỘI ĐU XUÂN', bg: 'assets/bg_swing.png', badge: 'Đu xuân tài giỏi' },
  CON:   { title: 'NÉM CÒN ĐÓN LỘC', bg: 'assets/bg_con.png', badge: 'Ném còn đón lộc' },
  CHESS: { title: 'CỜ NGƯỜI THÔNG MINH', bg: 'assets/bg_chess.png', badge: 'Kỳ thủ nhí thông minh' },
  TUG:   { title: 'KÉO CO ĐẦU XUÂN', bg: 'assets/bg_tug.png', badge: 'Kéo co vô địch' },
  POT:   { title: 'ĐẬP NIÊU SĂN LÌ XÌ', bg: 'assets/bg_pot.png', badge: 'Thợ đập niêu siêu đẳng' }
};
const GAME_ORDER = ['SWING', 'CON', 'CHESS', 'TUG', 'POT'];

// Âm thanh tổng hợp Web Audio API + Nhạc nền Tết
const AudioFX = {
  ctx: null,
  enabled: true,
  bgmTimer: null,
  init() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  },
  toggle() {
    this.enabled = !this.enabled;
    const btn = document.getElementById('btn-sound');
    if (btn) btn.textContent = this.enabled ? '🔊' : '🔇';
    if (!this.enabled && this.bgmTimer) { clearInterval(this.bgmTimer); this.bgmTimer = null; }
    else if (this.enabled) this.startBGM();
  },
  tone(freq, dur = 0.16, type = 'triangle', vol = 0.12, delay = 0) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const t = this.ctx.currentTime + delay;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(this.ctx.destination);
    o.start(t); o.stop(t + dur);
  },
  click() { this.tone(620, 0.06, 'sine', 0.08); },
  correct() {
    this.tone(523.25, 0.12, 'triangle', 0.14, 0);
    this.tone(659.25, 0.12, 'triangle', 0.14, 0.1);
    this.tone(783.99, 0.25, 'triangle', 0.16, 0.2);
    this.tone(1046.5, 0.3, 'sine', 0.14, 0.3);
  },
  wrong() {
    this.tone(280, 0.18, 'sawtooth', 0.07, 0);
    this.tone(220, 0.25, 'sawtooth', 0.06, 0.14);
  },
  win() {
    [523, 659, 784, 1046, 784, 1046].forEach((f, i) => this.tone(f, 0.22, 'triangle', 0.15, i * 0.11));
  },
  startBGM() {
    if (!this.enabled || this.bgmTimer) return;
    const melody = [523, 587, 659, 784, 659, 523, 587, 392, 523, 659, 784, 880, 784, 659, 587, 523];
    let step = 0;
    this.bgmTimer = setInterval(() => {
      if (!this.enabled) return;
      this.tone(melody[step % melody.length], 0.22, 'sine', 0.035);
      step++;
    }, 340);
  }
};

// Hiệu ứng hoa rơi & pháo hoa Canvas
const Fx = {
  canvas: null, ctx: null, petals: [], sparks: [],
  init() {
    this.canvas = document.getElementById('fx-canvas');
    this.ctx = this.canvas.getContext('2d');
    const resize = () => { this.canvas.width = innerWidth; this.canvas.height = innerHeight; };
    resize(); addEventListener('resize', resize);
    for (let i = 0; i < 22; i++) {
      this.petals.push({
        x: Math.random() * innerWidth, y: Math.random() * innerHeight,
        r: 4 + Math.random() * 5, vy: 0.7 + Math.random() * 1.1, vx: -0.4 + Math.random() * 0.8,
        color: Math.random() > 0.5 ? '#ff9eb5' : '#ffd84d', a: Math.random() * Math.PI * 2
      });
    }
    const loop = () => {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      this.petals.forEach(p => {
        p.y += p.vy; p.x += p.vx + Math.sin(p.a) * 0.3; p.a += 0.02;
        if (p.y > innerHeight + 10) { p.y = -10; p.x = Math.random() * innerWidth; }
        this.ctx.fillStyle = p.color;
        this.ctx.beginPath(); this.ctx.ellipse(p.x, p.y, p.r, p.r * 0.6, p.a, 0, Math.PI * 2); this.ctx.fill();
      });
      this.sparks = this.sparks.filter(s => s.life > 0);
      this.sparks.forEach(s => {
        s.x += s.vx; s.y += s.vy; s.vy += 0.12; s.life -= 0.02;
        this.ctx.globalAlpha = Math.max(0, s.life);
        this.ctx.fillStyle = s.color;
        this.ctx.beginPath(); this.ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); this.ctx.fill();
      });
      this.ctx.globalAlpha = 1;
      requestAnimationFrame(loop);
    };
    loop();
  },
  burst(x = innerWidth / 2, y = innerHeight / 3, count = 45) {
    const colors = ['#ffd700', '#ff4d4d', '#2ecc71', '#ff9eb5', '#fff'];
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 2 + Math.random() * 6;
      this.sparks.push({
        x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 2,
        r: 3 + Math.random() * 4, life: 1, color: colors[i % colors.length]
      });
    }
  }
};

const Game = {
  questions: [],
  currentGame: 'SWING',
  mode: 'solo',
  marathon: false,
  marathonIdx: 0,
  deck: [],
  idx: 0,
  score: 0,
  correctCount: 0,
  lixi: 0,
  teamScores: [0, 0],
  turn: 0,
  ropePos: 0,
  openedPots: new Set(),
  timer: 20,
  timerId: null,
  history: ['screen-home'],

  init() {
    this.loadQuestions();
    Fx.init();
    document.getElementById('answer-input').addEventListener('keydown', e => {
      if (e.key === 'Enter') this.submitAnswer();
    });
    document.body.addEventListener('click', () => AudioFX.startBGM(), { once: true });
  },

  loadQuestions() {
    try {
      const saved = localStorage.getItem('puto_tet_questions');
      this.questions = saved ? JSON.parse(saved) : [...DEFAULT_QUESTIONS];
    } catch { this.questions = [...DEFAULT_QUESTIONS]; }
  },
  saveQuestions() {
    localStorage.setItem('puto_tet_questions', JSON.stringify(this.questions));
  },

  showScreen(id) {
    AudioFX.click();
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    const top = document.getElementById('top-bar');
    if (id === 'screen-home') top.classList.add('hidden'); else top.classList.remove('hidden');
    this.history.push(id);
  },

  goBack() {
    clearInterval(this.timerId);
    const cur = document.querySelector('.screen.active').id;
    if (cur === 'screen-play') this.showScreen('screen-select');
    else this.showScreen('screen-home');
  },

  goHomeConfirm() {
    clearInterval(this.timerId);
    this.marathon = false;
    this.showScreen('screen-home');
  },

  startMarathon() {
    this.marathon = true;
    this.marathonIdx = 0;
    this.selectGame(GAME_ORDER[0]);
  },

  selectGame(code) {
    const modeRadio = document.querySelector('input[name="playMode"]:checked');
    this.mode = modeRadio ? modeRadio.value : 'solo';
    this.currentGame = code;
    this.deck = this.questions.filter(q => q.game === code);
    if (!this.deck.length) {
      alert('Trò chơi này chưa có câu hỏi nào! Hãy mở Quản trị để thêm câu hỏi.');
      return;
    }
    this.idx = 0; this.score = 0; this.correctCount = 0; this.lixi = 0;
    this.teamScores = [0, 0]; this.turn = 0; this.ropePos = 0;
    this.openedPots = new Set();
    document.getElementById('play-bg').style.backgroundImage = `url('${GAME_META[code].bg}')`;
    document.getElementById('stage-game-name').textContent = GAME_META[code].title;
    this.updateHUD();
    this.showScreen('screen-play');
    this.renderStage();
    this.loadQuestion();
  },

  updateHUD() {
    if (this.mode === 'duo') {
      document.getElementById('hud-score').textContent = `Đỏ ${this.teamScores[0]} - ${this.teamScores[1]} Xanh`;
      const turnEl = document.getElementById('stage-turn');
      turnEl.classList.remove('hidden');
      turnEl.textContent = this.turn === 0 ? 'Lượt: Đội Đỏ' : 'Lượt: Đội Xanh';
      turnEl.style.background = this.turn === 0 ? '#c92020' : '#1e6fd9';
    } else {
      document.getElementById('hud-score').textContent = `${this.score} điểm`;
      document.getElementById('stage-turn').classList.add('hidden');
    }
  },

  renderStage() {
    const box = document.getElementById('stage-visual');
    if (this.currentGame === 'SWING') {
      const lift = -this.correctCount * 14;
      box.innerHTML = `<img src="assets/char_minh.png" class="sprite swing-actor" id="swing-actor" style="transform: translateY(${lift}px);" alt="Minh">`;
    } else if (this.currentGame === 'CON') {
      box.innerHTML = `<img src="assets/prop_con.png" class="sprite con-prop" id="con-prop" alt="Quả còn">`;
    } else if (this.currentGame === 'CHESS') {
      let html = '<div class="chess-track">';
      const total = Math.max(5, this.deck.length);
      for (let i = 0; i <= total; i++) {
        const cls = i % 2 === 0 ? 'chess-cell' : 'chess-cell red-cell';
        const piece = i === this.correctCount ? `<img src="assets/prop_chess.png" class="chess-piece-img">` : '';
        html += `<div class="${cls}">${piece}${i === total ? 'ĐÍCH' : i}</div>`;
      }
      html += '</div>';
      box.innerHTML = html;
    } else if (this.currentGame === 'TUG') {
      box.innerHTML = `
        <div class="tug-wrap">
          <img src="assets/char_minh.png" class="sprite tug-team" alt="Đội Đỏ">
          <img src="assets/prop_rope.png" class="sprite tug-rope" id="tug-rope" style="transform: translateX(${this.ropePos}px);" alt="Dây kéo co">
          <img src="assets/char_hoa.png" class="sprite tug-team" alt="Đội Xanh">
        </div>`;
    } else if (this.currentGame === 'POT') {
      let html = '<div class="pot-row">';
      this.deck.forEach((_, i) => {
        const opened = this.openedPots.has(i) ? 'opened' : '';
        html += `<div class="pot-item ${opened}"><img src="assets/prop_pot.png" alt="Niêu ${i+1}"><span class="pot-num">${i+1}</span></div>`;
      });
      html += '</div>';
      box.innerHTML = html;
    }
  },

  loadQuestion() {
    clearInterval(this.timerId);
    const q = this.deck[this.idx];
    document.getElementById('stage-progress').textContent = `Câu ${this.idx + 1} / ${this.deck.length}`;
    document.getElementById('question-text').textContent = q.q;
    const hintEl = document.getElementById('hint-text');
    hintEl.textContent = ''; hintEl.classList.add('hidden');
    const inp = document.getElementById('answer-input');
    inp.value = ''; inp.focus();
    this.timer = 20;
    document.getElementById('stage-timer').textContent = `⏱ ${this.timer}s`;
    this.timerId = setInterval(() => {
      this.timer--;
      document.getElementById('stage-timer').textContent = `⏱ ${this.timer}s`;
      if (this.timer <= 0) {
        clearInterval(this.timerId);
        this.showPopup(false, `Hết giờ! Đáp án đúng là: ${q.a[0]}`);
      }
    }, 1000);
  },

  norm(s) {
    return (s || '').toLowerCase().trim().replace(/\s+/g, ' ').replace(/[.,!?]+$/g, '');
  },

  submitAnswer() {
    const inp = document.getElementById('answer-input').value;
    if (!inp.trim()) return;
    clearInterval(this.timerId);
    const q = this.deck[this.idx];
    const user = this.norm(inp);
    const ok = q.a.some(ans => this.norm(ans) === user);
    if (ok) {
      AudioFX.correct();
      Fx.burst();
      this.correctCount++;
      this.score += 10;
      this.lixi += 1;
      if (this.mode === 'duo') {
        this.teamScores[this.turn] += 10;
        if (this.currentGame === 'TUG') this.ropePos += this.turn === 0 ? -36 : 36;
      } else if (this.currentGame === 'TUG') {
        this.ropePos -= 32;
      }
      if (this.currentGame === 'POT') this.openedPots.add(this.idx);
      this.updateHUD();
      this.renderStage();
      this.showPopup(true, `Chính xác! Đáp án: ${q.a[0]} (+10 điểm)`);
    } else {
      AudioFX.wrong();
      this.showPopup(false, `Chưa chính xác! Đáp án đúng là: ${q.a[0]}`);
    }
  },

  showHint() {
    AudioFX.click();
    const q = this.deck[this.idx];
    const h = document.getElementById('hint-text');
    h.textContent = '💡 Gợi ý: ' + (q.hint || 'Con suy nghĩ thêm chút nhé!');
    h.classList.remove('hidden');
  },

  startVoice() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { alert('Trình duyệt này chưa hỗ trợ Micro. Hãy dùng Chrome hoặc Edge nhé!'); return; }
    const rec = new SR();
    rec.lang = 'vi-VN';
    rec.onresult = e => {
      document.getElementById('answer-input').value = e.results[0][0].transcript;
    };
    rec.start();
  },

  showPopup(win, msg) {
    document.getElementById('popup-bg').src = win ? 'assets/popup_win.png' : 'assets/popup_try.png';
    document.getElementById('popup-title').textContent = win ? 'CHÍNH XÁC!' : 'CỐ GẮNG LÊN!';
    document.getElementById('popup-title').style.color = win ? '#1e9e5a' : '#c92020';
    document.getElementById('popup-msg').textContent = msg;
    document.getElementById('popup-char').src = win ? 'assets/char_minh_win.png' : 'assets/char_minh_sad.png';
    document.getElementById('popup-modal').classList.remove('hidden');
  },

  nextQuestion() {
    AudioFX.click();
    document.getElementById('popup-modal').classList.add('hidden');
    if (this.mode === 'duo') this.turn = 1 - this.turn;
    this.idx++;
    if (this.idx >= this.deck.length) {
      this.finishGame();
    } else {
      this.updateHUD();
      this.loadQuestion();
    }
  },

  finishGame() {
    clearInterval(this.timerId);
    AudioFX.win();
    Fx.burst(innerWidth * 0.3, innerHeight * 0.3, 50);
    Fx.burst(innerWidth * 0.7, innerHeight * 0.3, 50);
    document.getElementById('result-title').textContent = `CHÚC MỪNG HOÀN THÀNH ${GAME_META[this.currentGame].title}!`;
    document.getElementById('res-correct').textContent = `${this.correctCount}/${this.deck.length}`;
    document.getElementById('res-score').textContent = this.mode === 'duo'
      ? `Đỏ ${this.teamScores[0]} - ${this.teamScores[1]} Xanh`
      : this.score;
    document.getElementById('res-lixi').textContent = `+${this.lixi}`;
    document.getElementById('res-badge').textContent = `Huy hiệu: ${GAME_META[this.currentGame].badge}`;
    this.showScreen('screen-result');
  },

  replayCurrent() { this.selectGame(this.currentGame); },

  continueAfterResult() {
    if (this.marathon && this.marathonIdx < GAME_ORDER.length - 1) {
      this.marathonIdx++;
      this.selectGame(GAME_ORDER[this.marathonIdx]);
    } else {
      this.marathon = false;
      this.showScreen('screen-select');
    }
  },

  openHelp() { AudioFX.click(); document.getElementById('help-modal').classList.remove('hidden'); },
  closeHelp() { AudioFX.click(); document.getElementById('help-modal').classList.add('hidden'); },

  openAdmin() {
    AudioFX.click();
    this.renderAdminList();
    document.getElementById('admin-modal').classList.remove('hidden');
  },
  closeAdmin() { AudioFX.click(); document.getElementById('admin-modal').classList.add('hidden'); },

  renderAdminList() {
    const list = document.getElementById('admin-list');
    list.innerHTML = this.questions.map((q, i) => `
      <div class="adm-row">
        <div><strong>[${q.game}]</strong> ${q.q} <em>(${q.a.join(', ')})</em></div>
        <button class="adm-del" onclick="Game.deleteQuestion(${i})">Xóa</button>
      </div>`).join('');
  },
  addQuestion() {
    const game = document.getElementById('adm-game').value;
    const q = document.getElementById('adm-q').value.trim();
    const aRaw = document.getElementById('adm-a').value.trim();
    const hint = document.getElementById('adm-hint').value.trim();
    if (!q || !aRaw) { alert('Vui lòng nhập đầy đủ câu hỏi và đáp án!'); return; }
    this.questions.push({ id: 'U' + Date.now(), game, q, a: aRaw.split(';').map(x => x.trim()).filter(Boolean), hint });
    this.saveQuestions();
    document.getElementById('adm-q').value = '';
    document.getElementById('adm-a').value = '';
    document.getElementById('adm-hint').value = '';
    this.renderAdminList();
  },
  deleteQuestion(i) {
    if (!confirm('Xóa câu hỏi này?')) return;
    this.questions.splice(i, 1);
    this.saveQuestions();
    this.renderAdminList();
  },
  resetDefaultQuestions() {
    if (!confirm('Khôi phục 25 câu hỏi mặc định?')) return;
    this.questions = [...DEFAULT_QUESTIONS];
    this.saveQuestions();
    this.renderAdminList();
  },
  exportJSON() {
    const blob = new Blob([JSON.stringify(this.questions, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'ngan-hang-cau-hoi-hoi-xuan.json'; a.click();
    URL.revokeObjectURL(url);
  }
};

window.addEventListener('DOMContentLoaded', () => Game.init());
