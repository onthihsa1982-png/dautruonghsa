// =========================================================================
// FILE: mod-loi-sai.js
// CHỨA: TỔNG KẾT LỖI SAI CHUẨN APP SÁT HẠCH AN TOÀN GIAO THÔNG
// =========================================================================

window.HSA_ERRORS = JSON.parse(localStorage.getItem('hsa_error_list') || JSON.stringify([
  {
    id: 'ERR_01',
    subject: 'Toán',
    chapter: 'Hàm số & Cực trị',
    question: 'Cho hàm số y = x³ - 3x + 2. Tìm số điểm cực trị của hàm số trên khoảng (0; +∞)?',
    wrongChoice: '2 điểm cực trị (Quên loại nghiệm x = -1)',
    correctAnswer: '1 điểm cực trị (x = 1)',
    trapKeyword: 'trên khoảng (0; +∞)',
    tip: 'Bấm MODE 8 (Table) quét từ 0 đến 5, Step 0.2 để nhìn số lần đổi chiều.',
    failCount: 3,
    streakFixed: 0
  }
]));

window.recordWrongAnswer = function(item) {
  const idx = window.HSA_ERRORS.findIndex(e => e.id === item.id);
  if (idx > -1) {
    window.HSA_ERRORS[idx].failCount += 1;
    window.HSA_ERRORS[idx].streakFixed = 0;
    window.HSA_ERRORS[idx].wrongChoice = item.wrongChoice;
  } else {
    window.HSA_ERRORS.unshift({ ...item, failCount: 1, streakFixed: 0 });
  }
  localStorage.setItem('hsa_error_list', JSON.stringify(window.HSA_ERRORS));
  updateErrorBadge();
};

function updateErrorBadge() {
  const badge = document.getElementById('error-count');
  if (badge) badge.innerText = window.HSA_ERRORS.length;
}

window.openErrorSummary = function(filterSubj = 'ALL') {
  const modal = document.getElementById('modal-dynamic');
  const title = document.getElementById('dynamic-title');
  const body = document.getElementById('dynamic-body');
  if (!modal || !body) return;

  title.innerText = '⚠️ Tổng Kết Lỗi Sai & Khắc Phục Điểm Yếu';

  const sorted = [...window.HSA_ERRORS]
    .filter(e => filterSubj === 'ALL' || e.subject === filterSubj)
    .sort((a, b) => b.failCount - a.failCount);

  const subjects = ['ALL', 'Toán', 'Lý', 'Hóa', 'Sinh', 'Văn', 'Sử', 'Địa', 'Anh'];

  let html = `
    <div class="bg-red-50 border border-red-200 rounded-2xl p-3.5 mb-4 flex items-center justify-between">
      <div>
        <div class="text-xs font-bold text-red-700">Tổng số câu đang nợ: <span class="text-base">${window.HSA_ERRORS.length} câu</span></div>
        <div class="text-[11px] text-red-600 mt-0.5">Làm đúng lại 2 lần liên tiếp để xóa khỏi sổ nợ!</div>
      </div>
      <button onclick="openErrorSummary('ALL')" class="bg-red-600 text-white text-xs font-extrabold px-3.5 py-2.5 rounded-xl shadow active:scale-95">
        🔥 Ôn câu sai
      </button>
    </div>

    <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-2 mb-3">
      ${subjects.map(s => `
        <button onclick="openErrorSummary('${s}')" class="px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap ${filterSubj === s ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-600'}">
          ${s === 'ALL' ? 'Tất cả (' + window.HSA_ERRORS.length + ')' : s}
        </button>
      `).join('')}
    </div>
  `;

  if (sorted.length === 0) {
    html += `<div class="text-center py-8 text-slate-400 text-sm font-bold">🎉 Tuyệt vời! Không còn câu sai nào ở mục này.</div>`;
  } else {
    html += `<div class="space-y-3">` + sorted.map((err, i) => `
      <div class="border border-slate-200 rounded-2xl p-3.5 bg-white shadow-sm">
        <div class="flex items-center justify-between mb-1.5">
          <span class="text-[11px] font-extrabold bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-md">${err.subject} • ${err.chapter}</span>
          <span class="text-[11px] font-extrabold ${err.failCount >= 3 ? 'bg-red-600 text-white' : 'bg-amber-100 text-amber-800'} px-2 py-0.5 rounded-full">
            🚨 Sai ${err.failCount} lần
          </span>
        </div>
        <p class="text-xs font-bold text-slate-800 leading-relaxed">${err.question}</p>
        <div class="mt-2 text-[11px] space-y-1 bg-slate-50 p-2.5 rounded-xl">
          <div class="text-red-600">❌ <b>Bạn từng chọn:</b> ${err.wrongChoice}</div>
          <div class="text-emerald-700">✅ <b>Đáp án chuẩn:</b> ${err.correctAnswer}</div>
          <div class="text-amber-800">💣 <b>Từ khóa bẫy:</b> <span class="trap-highlight">${err.trapKeyword}</span></div>
          <div class="text-indigo-700">⚡ <b>Mẹo giải nhanh:</b> ${err.tip}</div>
        </div>

        <div class="mt-2.5 flex items-center justify-between gap-2">
          <label class="flex-1 bg-indigo-50 border border-dashed border-indigo-400 text-indigo-700 text-[11px] font-bold py-2 px-3 rounded-xl text-center cursor-pointer">
            📸 Chụp nháp giải lại cho AI chấm
            <input type="file" accept="image/*" capture="environment" class="hidden" onchange="handleAICameraGrade(this, 'ai-err-res-${i}')" />
          </label>
          <button onclick="markErrorFixed('${err.id}')" class="bg-emerald-600 text-white text-[11px] font-bold py-2 px-3 rounded-xl">
            ✓ Đã hiểu (${err.streakFixed}/2)
          </button>
        </div>
        <div id="ai-err-res-${i}" class="hidden mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl text-[11px] text-slate-700"></div>
      </div>
    `).join('') + `</div>`;
  }

  body.innerHTML = html;
  modal.classList.remove('hidden');
};

window.markErrorFixed = function(id) {
  const idx = window.HSA_ERRORS.findIndex(e => e.id === id);
  if (idx === -1) return;
  window.HSA_ERRORS[idx].streakFixed += 1;
  if (window.HSA_ERRORS[idx].streakFixed >= 2) {
    window.HSA_ERRORS.splice(idx, 1);
    alert('🏆 Chúc mừng! Bạn đã làm đúng 2 lần liên tiếp, câu này đã được xóa khỏi Sổ tay lỗi sai!');
  }
  localStorage.setItem('hsa_error_list', JSON.stringify(window.HSA_ERRORS));
  updateErrorBadge();
  openErrorSummary();
};

document.addEventListener('DOMContentLoaded', updateErrorBadge);

