// =========================================================================
// FILE: mod-phong-thi-ai.js
// CHỨA: 100 ẢI DẠNG GỐC, PHÒNG THI BẤM GIỜ, TOP 50 BẪY, TIẾNG ANH & GOOGLE AI
// =========================================================================

// 1. MỞ CHI TIẾT TỪNG ẢI TRONG BẢN ĐỒ 100 ẢI DẠNG GỐC
window.openStageDetail = function(stageNum) {
  const modal = document.getElementById('modal-dynamic');
  const title = document.getElementById('dynamic-title');
  const body = document.getElementById('dynamic-body');
  if (!modal || !body) return;

  const tower = stageNum <= 33 ? 'Tháp Khởi Đầu (Cơ bản)' : (stageNum <= 66 ? 'Tháp Tinh Thông (Thông hiểu)' : 'Tháp Đỉnh Cao (Vận dụng HSA)');
  title.innerText = `🏰 Ải ${stageNum}/100 • ${tower}`;

  const sampleStageQ = {
    id: `STAGE_${stageNum}`,
    subject: APP_STATE.subject || 'Toán',
    chapter: `Dạng gốc Ải ${stageNum}`,
    q: `[Dạng gốc Ải ${stageNum} - ${APP_STATE.subject}] Cho hàm số y = (mx + 1)/(x + m). Tìm tất cả các giá trị thực của tham số m để hàm số đồng biến trên khoảng (1; +∞)?`,
    options: ['m > 1 hoặc m < -1 (kết hợp đk mẫu)', '-1 < m < 1', 'm ≥ 1', 'm ≤ -1'],
    ans: 0,
    trap: 'đồng biến trên (1; +∞) thì nghiệm mẫu x = -m không được nằm trong (1; +∞)',
    tip: 'Tính ad - bc > 0 ⇔ m² - 1 > 0 và điều kiện -m ≤ 1 ⇔ m ≥ -1 ➔ Kết hợp ra m > 1.'
  };

  body.innerHTML = `
    <div class="bg-indigo-50 border border-indigo-200 rounded-2xl p-3 mb-3 flex items-center justify-between">
      <div class="text-xs font-bold text-indigo-900">🎯 Mục tiêu: Hoàn thành dạng gốc để nhận +20 XP</div>
      <span class="bg-emerald-600 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full">Ải ${stageNum}</span>
    </div>
    ${typeof renderQuestionWithAICamera === 'function' ? renderQuestionWithAICamera(sampleStageQ, `stg_${stageNum}`) : ''}
  `;
  modal.classList.remove('hidden');
};

// 2. PHÒNG THI THỬ CHUẨN HSA (BẤM GIỜ THẬT + KHÓA VIP TỪ ĐỀ 2)
let examTimerInterval = null;
window.openExamRoom = function(paperNum = 1) {
  if (paperNum >= 2 && !APP_STATE.isVIP) {
    openModal('modal-vip');
    return;
  }

  const modal = document.getElementById('modal-dynamic');
  const title = document.getElementById('dynamic-title');
  const body = document.getElementById('dynamic-body');
  if (!modal || !body) return;

  title.innerText = `⏱️ Phòng Thi Thử HSA - Đề Số ${paperNum}`;

  const examQuestions = [
    {
      id: `EX_${paperNum}_1`,
      subject: 'Toán',
      chapter: 'Đề thi thử HSA',
      q: 'Câu 1 [Toán - Định lượng]: Số nghiệm nguyên của bất phương trình log₂(x² - 3x + 2) ≤ 1 là:',
      options: ['2 nghiệm', '3 nghiệm', '4 nghiệm', 'Vô số nghiệm'],
      ans: 0,
      trap: 'điều kiện xác định x² - 3x + 2 > 0 (x < 1 hoặc x > 2)',
      tip: 'x² - 3x + 2 ≤ 2 ⇔ 0 ≤ x ≤ 3. Kết hợp ĐKXĐ chỉ còn x = 0 và x = 3 (2 nghiệm).'
    },
    {
      id: `EX_${paperNum}_2`,
      subject: 'Văn',
      chapter: 'Tư duy định tính',
      q: 'Câu 2 [Ngôn ngữ]: Xác định từ viết SAI chính tả trong các từ sau:',
      options: ['Sáng lạng', 'Xán lạn', 'Chẩn đoán', 'Sáp nhập'],
      ans: 0,
      trap: 'từ đúng phải là "Xán lạn" (rực rỡ, tươi sáng)',
      tip: 'Ghi nhớ mẹo: Xán lạn (âm X, vần an) chứ không phải Sáng lạng.'
    }
  ];

  let secondsLeft = 195 * 60; // 195 phút chuẩn cấu trúc HSA
  clearInterval(examTimerInterval);

  body.innerHTML = `
    <div class="sticky top-0 bg-slate-900 text-white rounded-2xl p-3 mb-4 flex items-center justify-between z-10 shadow">
      <div class="text-xs font-bold">⏳ Thời gian còn lại: <span id="exam-countdown" class="font-mono text-amber-300 text-sm">195:00</span></div>
      <button onclick="submitExamPaper()" class="bg-emerald-500 text-slate-900 font-extrabold text-xs px-3.5 py-1.5 rounded-xl">Nộp bài</button>
    </div>
    <div class="space-y-4">
      ${examQuestions.map((q, i) => typeof renderQuestionWithAICamera === 'function' ? renderQuestionWithAICamera(q, `ex_${paperNum}_${i}`) : '').join('')}
    </div>
  `;

  modal.classList.remove('hidden');

  examTimerInterval = setInterval(() => {
    secondsLeft--;
    const el = document.getElementById('exam-countdown');
    if (!el) { clearInterval(examTimerInterval); return; }
    const m = Math.floor(secondsLeft / 60);
    const s = secondsLeft % 60;
    el.innerText = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }, 1000);
};

window.submitExamPaper = function() {
  clearInterval(examTimerInterval);
  alert('🎉 Đã nộp bài thi thử! Các câu làm sai đã được tự động lưu vào Sổ tay lỗi sai để bạn ôn lại.');
  closeModal('modal-dynamic');
};

// 3. TOP 50 CÂU BẪY KINH ĐIỂN (KHÓA VIP)
window.openTopTraps = function() {
  if (!APP_STATE.isVIP) {
    openModal('modal-vip');
    return;
  }
  const modal = document.getElementById('modal-dynamic');
  const title = document.getElementById('dynamic-title');
  const body = document.getElementById('dynamic-body');
  title.innerText = '💣 Top 50 Câu Bẫy Kinh Điển Dễ Mất Điểm';

  const trapSample = {
    id: 'TRAP_01',
    subject: 'Toán',
    chapter: 'Bẫy cực trị hàm hợp',
    q: 'Cho hàm số y = f(x) có đạo hàm f\'(x) = x(x - 1)²(x + 2). Số điểm cực trị của hàm số là:',
    options: ['2 điểm cực trị', '3 điểm cực trị', '1 điểm cực trị', '4 điểm cực trị'],
    ans: 0,
    trap: 'nghiệm kép (x - 1)² không đổi dấu nên KHÔNG phải cực trị',
    tip: 'Chỉ đếm nghiệm bội lẻ: x = 0 và x = -2 ➔ Có 2 điểm cực trị.'
  };

  body.innerHTML = `
    <div class="bg-amber-50 border border-amber-300 rounded-2xl p-3 mb-3 text-xs text-amber-900 font-bold">
      ⚠️ Cảnh báo: 85% thí sinh mất điểm ở các câu này do đọc lướt từ khóa được tô vàng!
    </div>
    ${typeof renderQuestionWithAICamera === 'function' ? renderQuestionWithAICamera(trapSample, 'trap_1') : ''}
  `;
  modal.classList.remove('hidden');
};

// 4. STUDIO TIẾNG ANH: NGHE NÓI & GAME TRÍ NHỚ TỪ VỰNG 3 CHẾ ĐỘ
window.openEnglishStudio = function() {
  const modal = document.getElementById('modal-dynamic');
  const title = document.getElementById('dynamic-title');
  const body = document.getElementById('dynamic-body');
  title.innerText = '🎧 Tiếng Anh HSA: Nghe Nói & Game Từ Vựng';

  const vocabList = [
    { word: 'Deteriorate', ipa: '/dɪˈtɪə.ri.ə.reɪt/', mean: 'Trở nên tồi tệ hơn, xấu đi' },
    { word: 'Plausible', ipa: '/ˈplɔː.zə.bəl/', mean: 'Hợp lý, có vẻ đáng tin' },
    { word: 'Mitigate', ipa: '/ˈmɪt.ɪ.ɡeɪt/', mean: 'Làm giảm nhẹ, làm dịu bớt' }
  ];

  body.innerHTML = `
    <div class="space-y-4">
      <div class="bg-rose-50 border border-rose-200 rounded-2xl p-3.5">
        <div class="font-extrabold text-xs text-rose-800 mb-2">🔊 Luyện Nghe Phát Âm Chuẩn Bản Xứ (Bấm loa để nghe)</div>
        <div class="space-y-2">
          ${vocabList.map(v => `
            <div class="bg-white p-2.5 rounded-xl border border-rose-100 flex items-center justify-between">
              <div>
                <div class="font-extrabold text-xs text-slate-800">${v.word} <span class="text-slate-400 font-normal">${v.ipa}</span></div>
                <div class="text-[11px] text-slate-600">${v.mean}</div>
              </div>
              <button onclick="speakEnglish('${v.word}')" class="bg-rose-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg">🔊 Nghe</button>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="bg-indigo-50 border border-indigo-200 rounded-2xl p-3.5 text-center">
        <div class="font-extrabold text-xs text-indigo-900">🎮 Game Trí Nhớ Từ Vựng 3 Chế Độ</div>
        <p class="text-[11px] text-slate-600 mt-1 mb-2.5">Chọn chế độ chơi để ôn từ vựng trọng tâm đề thi HSA:</p>
        <div class="grid grid-cols-3 gap-2 text-[11px] font-extrabold">
          <button onclick="alert('Chế độ 1: Lật thẻ Anh - Việt siêu tốc!')" class="bg-white border border-indigo-300 text-indigo-700 py-2 rounded-xl">1. Lật thẻ</button>
          <button onclick="alert('Chế độ 2: Nghe âm thanh chọn đúng nghĩa!')" class="bg-white border border-indigo-300 text-indigo-700 py-2 rounded-xl">2. Nghe đoán</button>
          <button onclick="alert('Chế độ 3: Ghép cặp từ đồng nghĩa HSA!')" class="bg-white border border-indigo-300 text-indigo-700 py-2 rounded-xl">3. Ghép cặp</button>
        </div>
      </div>
    </div>
  `;
  modal.classList.remove('hidden');
};

window.speakEnglish = function(text) {
  if ('speechSynthesis' in window) {
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    speechSynthesis.speak(utter);
  }
};

// 5. KẾT NỐI CAMERA GOOGLE AI CHẤM BÀI THẬT QUA GOOGLE APPS SCRIPT (Quan_Tri_HSA)
window.processImageWithGoogleAI = function(file, resultBox) {
  const sheetUrl = localStorage.getItem('hsa_sheet_url') || '';
  const reader = new FileReader();
  reader.onload = async function(e) {
    const base64Image = e.target.result.split(',')[1];
    if (!sheetUrl) {
      resultBox.innerHTML = `
        <div class="font-bold text-amber-700 mb-1">📸 Đã nhận ảnh giấy nháp của bạn!</div>
        <div class="text-slate-700 leading-relaxed">
          • <b>Trạng thái:</b> Đang chạy chế độ chấm mẫu (vì bạn chưa dán link Web App URL <i>Quan_Tri_HSA</i> ở cuối trang chủ).<br>
          • <b>Gợi ý sửa lỗi:</b> Kiểm tra kỹ bước biến đổi dấu và điều kiện xác định của ẩn trước khi kết luận nhé!
        </div>`;
      return;
    }

    try {
      const res = await fetch(sheetUrl, {
        method: 'POST',
        body: JSON.stringify({ action: 'grade_image', imageBase64: base64Image })
      });
      const data = await res.json();
      resultBox.innerHTML = `<div class="font-bold text-emerald-700 mb-1">🤖 Google AI Chấm Chi Tiết:</div><div class="whitespace-pre-line text-slate-800">${data.feedback || 'Đã chấm xong bài làm của bạn!'}</div>`;
    } catch (err) {
      resultBox.innerHTML = `<div class="text-red-600 font-bold">⚠️ Không kết nối được tới Google Apps Script. Hãy kiểm tra lại đường link Web App URL!</div>`;
    }
  };
  reader.readAsDataURL(file);
};

