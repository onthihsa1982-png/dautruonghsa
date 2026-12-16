// =========================================================================
// FILE: data-chuyen-de.js
// CHỨA: LỘ TRÌNH DUOLINGO MẤT GỐC & CÂY CHUYÊN ĐỀ 4 TẦNG (10-11-12-HSA)
// =========================================================================

const DUOLINGO_PATH = [
  {
    step: 1,
    title: 'Chặng 1: Gốc rễ Hàm số & Đạo hàm',
    desc: 'Công thức đạo hàm cơ bản & quy tắc xét dấu',
    flashcardFront: 'Công thức tính nhanh đạo hàm hàm phân thức bậc nhất: y = (ax + b)/(cx + d)',
    flashcardBack: "y' = (ad - bc) / (cx + d)²\n💡 Mẹo nhớ: Nhân chéo huyền trừ nhân chéo sắc chia mẫu bình phương!",
    questions: [
      {
        id: 'DUO_1_1',
        subject: 'Toán',
        chapter: 'Vá hổng Đạo hàm',
        q: 'Tính đạo hàm của hàm số y = (2x - 1)/(x + 1)?',
        options: ["y' = 3/(x + 1)²", "y' = 1/(x + 1)²", "y' = -3/(x + 1)²", "y' = 2/(x + 1)²"],
        ans: 0,
        trap: 'dấu trừ ở tử số: 2.1 - (-1).1 = 3',
        tip: 'Bấm d/dx trên Casio tại x = 2 ra 3/9 = 1/3, thay x = 2 vào 4 đáp án xem cái nào ra 1/3.'
      },
      {
        id: 'DUO_1_2',
        subject: 'Toán',
        chapter: 'Vá hổng Đạo hàm',
        q: 'Hàm số y = x³ - 3x + 1 đồng biến trên khoảng nào dưới đây?',
        options: ['(-1; 1)', '(1; +∞)', '(-∞; +∞)', '(0; 2)'],
        ans: 1,
        trap: 'đồng biến (y\' > 0)',
        tip: "y' = 3x² - 3 > 0 ⇔ x < -1 hoặc x > 1. Chọn khoảng (1; +∞)."
      }
    ]
  },
  {
    step: 2,
    title: 'Chặng 2: Mũ & Logarit căn bản',
    desc: 'Quy tắc đổi cơ số & điều kiện xác định',
    flashcardFront: 'Điều kiện xác định của hàm số y = log_a(f(x)) là gì?',
    flashcardBack: 'f(x) > 0 (cơ số a > 0, a ≠ 1)\n⚠️ Bẫy kinh điển: Quên đặt điều kiện f(x) > 0 trước khi giải phương trình!',
    questions: [
      {
        id: 'DUO_2_1',
        subject: 'Toán',
        chapter: 'Vá hổng Logarit',
        q: 'Tìm tập xác định D của hàm số y = log₂(x - 3)?',
        options: ['D = [3; +∞)', 'D = (3; +∞)', 'D = ℝ \\ {3}', 'D = (-∞; 3)'],
        ans: 1,
        trap: 'ngoặc tròn (3; +∞) vì x - 3 > 0',
        tip: 'Thử bấm log₂(3 - 3) trên Casio báo Math ERROR ➔ Loại đáp án có ngoặc vuông [3.'
      }
    ]
  },
  {
    step: 3,
    title: 'Chặng 3: Công thức Vật Lý 12 Cốt Lõi',
    desc: 'Dao động điều hòa & Sóng cơ không thể quên',
    flashcardFront: 'Liên hệ giữa tốc độ góc ω, chu kì T và tần số f?',
    flashcardBack: 'ω = 2πf = 2π / T (rad/s)\n💡 Mẹo: T là thời gian 1 dao động, f là số dao động trong 1 giây.',
    questions: [
      {
        id: 'DUO_3_1',
        subject: 'Lý',
        chapter: 'Dao động điều hòa',
        q: 'Một vật dao động điều hòa với phương trình x = 5cos(4πt + π/3) cm. Chu kì dao động của vật là:',
        options: ['0,5 s', '2 s', '4 s', '0,25 s'],
        ans: 0,
        trap: 'ω = 4π (không phải 4)',
        tip: 'T = 2π / ω = 2π / 4π = 0,5 s.'
      }
    ]
  }
];

const CURRICULUM_DB = {
  '10': {
    'Toán': [
      {
        chapId: 'T10_C1',
        chapName: 'Chuyên đề 1: Mệnh đề & Tập hợp',
        levels: {
          nhan_biet: [
            {
              typeName: 'Dạng 1: Phủ định mệnh đề & Xác định tập hợp',
              items: [
                {
                  id: 'T10_1_1',
                  q: 'Phủ định của mệnh đề P: "∀x ∈ ℝ, x² + 1 > 0" là mệnh đề nào?',
                  options: ['∃x ∈ ℝ, x² + 1 ≤ 0', '∃x ∈ ℝ, x² + 1 < 0', '∀x ∈ ℝ, x² + 1 ≤ 0', '∃x ∈ ℝ, x² + 1 = 0'],
                  ans: 0,
                  trap: 'phủ định của > là ≤ (có dấu bằng)',
                  tip: 'Đổi ∀ thành ∃ và đổi dấu > thành ≤.'
                },
                {
                  id: 'T10_1_2',
                  q: 'Cho A = {1; 2; 3; 4} và B = {3; 4; 5}. Tập hợp A ∩ B là:',
                  options: ['{3; 4}', '{1; 2; 3; 4; 5}', '{1; 2}', '{5}'],
                  ans: 0,
                  trap: 'ký hiệu ∩ là giao (lấy phần tử chung)',
                  tip: 'Giao lấy chung, Hợp lấy hết.'
                }
              ]
            }
          ],
          thong_hieu: [
            {
              typeName: 'Dạng 1: Các phép toán trên khoảng, đoạn số thực',
              items: [
                {
                  id: 'T10_1_3',
                  q: 'Cho tập A = (-2; 3] và B = (1; 5). Xác định tập hợp A \\ B?',
                  options: ['(-2; 1]', '(-2; 1)', '[3; 5)', '(1; 3]'],
                  ans: 0,
                  trap: 'đầu mút số 1 không thuộc B nên thuộc A \\ B (ngoặc vuông)',
                  tip: 'Vẽ trục số gạch bỏ phần của B đi, phần còn lại của A giữ nguyên.'
                }
              ]
            }
          ],
          van_dung: [
            {
              typeName: 'Dạng 1: Tìm tham số m để hai tập hợp giao/hợp thỏa điều kiện',
              items: [
                {
                  id: 'T10_1_4',
                  q: 'Cho A = [m; m + 2] và B = [-1; 2]. Tìm điều kiện của m để A ⊂ B?',
                  options: ['-1 ≤ m ≤ 0', '-1 < m < 0', 'm ≤ -1 hoặc m ≥ 0', '0 ≤ m ≤ 2'],
                  ans: 0,
                  trap: 'cả hai đầu mút đều là ngoặc vuông nên lấy dấu =',
                  tip: 'A ⊂ B ⇔ -1 ≤ m và m + 2 ≤ 2 ⇔ -1 ≤ m ≤ 0.'
                }
              ]
            }
          ]
        }
      },
      {
        chapId: 'T10_C2',
        chapName: 'Chuyên đề 2: Vectơ & Tọa độ phẳng Oxy',
        levels: {
          nhan_biet: [
            {
              typeName: 'Dạng 1: Quy tắc cộng, trừ vectơ & Tọa độ điểm',
              items: [
                {
                  id: 'T10_2_1',
                  q: 'Trong mặt phẳng Oxy, cho A(1; -2) và B(3; 4). Tọa độ vectơ AB là:',
                  options: ['(2; 6)', '(4; 2)', '(-2; -6)', '(2; 2)'],
                  ans: 0,
                  trap: 'lấy tọa độ sau trừ trước (B - A)',
                  tip: 'Vectơ AB = (xB - xA; yB - yA) = (3 - 1; 4 - (-2)) = (2; 6).'
                }
              ]
            }
          ],
          thong_hieu: [
            {
              typeName: 'Dạng 1: Tích vô hướng & Góc giữa hai vectơ',
              items: [
                {
                  id: 'T10_2_2',
                  q: 'Cho hai vectơ a = (2; -1) và b = (3; m). Tìm m để a vuông góc với b?',
                  options: ['m = 6', 'm = -6', 'm = 3/2', 'm = -3/2'],
                  ans: 0,
                  trap: 'vuông góc thì tích vô hướng bằng 0',
                  tip: 'a ⊥ b ⇔ 2.3 + (-1).m = 0 ⇔ m = 6.'
                }
              ]
            }
          ],
          van_dung: [
            {
              typeName: 'Dạng 1: Tâm tỉ cự & Phương pháp tọa độ hóa hình phẳng',
              items: [
                {
                  id: 'T10_2_3',
                  q: 'Cho tam giác ABC vuông cân tại A có AB = 2. Tính độ dài vectơ u = 2AB - AC?',
                  options: ['2√5', '2√3', '4', '√10'],
                  ans: 0,
                  trap: 'tọa độ hóa A(0;0), B(2;0), C(0;2)',
                  tip: 'Đặt A(0;0), B(2;0), C(0;2) ➔ u = 2(2;0) - (0;2) = (4; -2) ➔ |u| = √(4² + (-2)²) = 2√5.'
                }
              ]
            }
          ]
        }
      }
    ]
  },
  '11': {
    'Toán': [
      {
        chapId: 'T11_C1',
        chapName: 'Chuyên đề 1: Hàm số Lượng giác & Phương trình',
        levels: {
          nhan_biet: [
            {
              typeName: 'Dạng 1: Tập xác định & Chu kì hàm lượng giác',
              items: [
                {
                  id: 'T11_1_1',
                  q: 'Tập xác định của hàm số y = tan(x) là:',
                  options: ['ℝ \\ {π/2 + kπ, k ∈ ℤ}', 'ℝ \\ {kπ, k ∈ ℤ}', 'ℝ', 'ℝ \\ {π/2 + k2π, k ∈ ℤ}'],
                  ans: 0,
                  trap: 'đuôi là + kπ (không phải k2π)',
                  tip: 'tanx = sinx/cosx xác định khi cosx ≠ 0 ⇔ x ≠ π/2 + kπ.'
                }
              ]
            }
          ],
          thong_hieu: [
            {
              typeName: 'Dạng 1: Giải phương trình lượng giác cơ bản',
              items: [
                {
                  id: 'T11_1_2',
                  q: 'Số nghiệm của phương trình sin(x) = 1/2 trên đoạn [0; 2π] là:',
                  options: ['2 nghiệm', '1 nghiệm', '3 nghiệm', '4 nghiệm'],
                  ans: 0,
                  trap: 'trên đoạn [0; 2π] (1 vòng tròn lượng giác)',
                  tip: 'Dùng Casio MODE 8 quét f(x) = sin(x) - 0.5 từ 0 đến 2π, Step π/12 đếm số lần đổi dấu.'
                }
              ]
            }
          ],
          van_dung: [
            {
              typeName: 'Dạng 1: Tìm tham số m để phương trình lượng giác có nghiệm',
              items: [
                {
                  id: 'T11_1_3',
                  q: 'Tìm tất cả giá trị thực của m để phương trình cos(2x) + 2sin(x) + m = 0 có nghiệm?',
                  options: ['-3 ≤ m ≤ 3/2', '-1 ≤ m ≤ 3', '-2 ≤ m ≤ 2', 'm ≤ 1'],
                  ans: 0,
                  trap: 'đưa cos(2x) = 1 - 2sin²x rồi đặt t = sinx ∈ [-1; 1]',
                  tip: 'Cô lập m = 2t² - 2t - 1 với t ∈ [-1; 1]. Bấm MODE 8 tìm Min = -3/2 tại t = 1/2, Max = 3 tại t = -1.'
                }
              ]
            }
          ]
        }
      }
    ]
  },
  '12': {
    'Toán': [
      {
        chapId: 'T12_C1',
        chapName: 'Chuyên đề 1: Ứng dụng Đạo hàm khảo sát Hàm số',
        levels: {
          nhan_biet: [
            {
              typeName: 'Dạng 1: Đơn điệu, Cực trị & Tiệm cận của đồ thị',
              items: [
                {
                  id: 'T12_1_1',
                  q: 'Đồ thị hàm số y = (2x + 1)/(x - 1) có đường tiệm cận đứng là:',
                  options: ['x = 1', 'y = 2', 'x = -1', 'y = 1'],
                  ans: 0,
                  trap: 'tiệm cận đứng là x = nghiệm mẫu',
                  tip: 'Cho mẫu x - 1 = 0 ➔ x = 1.'
                }
              ]
            }
          ],
          thong_hieu: [
            {
              typeName: 'Dạng 1: Giá trị lớn nhất - Nhỏ nhất trên đoạn [a; b]',
              items: [
                {

