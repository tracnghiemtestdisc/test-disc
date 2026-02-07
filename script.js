// 15 câu hỏi - đáp án khác nhau (mapping ẩn D/I/S/C)
const QUESTIONS = [
  {
    q: "Khi bắt đầu một dự án mới, bạn thường:",
    a: [
      { t: "Chốt mục tiêu nhanh và bắt tay làm ngay", k: "D" },
      { t: "Trao đổi để tạo hứng khởi và kéo mọi người cùng tham gia", k: "I" },
      { t: "Ưu tiên sự ổn định, phân công rõ để mọi người yên tâm", k: "S" },
      { t: "Làm rõ yêu cầu, tiêu chuẩn và tiêu chí đánh giá trước", k: "C" }
    ]
  },
  {
    q: "Trong cuộc họp, bạn hay:",
    a: [
      { t: "Đi thẳng vào vấn đề và đề xuất hướng chốt", k: "D" },
      { t: "Khuấy động không khí, giúp mọi người nói ra ý tưởng", k: "I" },
      { t: "Lắng nghe, ghi nhận và hỗ trợ đội nhóm", k: "S" },
      { t: "Đặt câu hỏi để xác minh số liệu/chi tiết", k: "C" }
    ]
  },
  {
    q: "Khi gặp áp lực deadline, bạn thường:",
    a: [
      { t: "Tăng tốc và cắt bớt phần không cần thiết", k: "D" },
      { t: "Khích lệ tinh thần và kêu gọi hỗ trợ", k: "I" },
      { t: "Giữ nhịp ổn định, làm từng bước chắc chắn", k: "S" },
      { t: "Rà soát rủi ro/sai sót và tối ưu quy trình", k: "C" }
    ]
  },
  {
    q: "Bạn thường được mô tả là người:",
    a: [
      { t: "Quyết đoán và thích thử thách", k: "D" },
      { t: "Cởi mở, dễ kết nối", k: "I" },
      { t: "Điềm tĩnh, đáng tin", k: "S" },
      { t: "Cẩn trọng, chuẩn xác", k: "C" }
    ]
  },
  {
    q: "Khi phải lựa chọn nhanh giữa nhiều phương án, bạn sẽ:",
    a: [
      { t: "Chọn phương án giúp đạt mục tiêu nhanh nhất", k: "D" },
      { t: "Chọn phương án tạo hiệu ứng tốt với mọi người", k: "I" },
      { t: "Chọn phương án ít gây xáo trộn nhất", k: "S" },
      { t: "Chọn phương án có lý do và dữ liệu rõ ràng", k: "C" }
    ]
  },
  {
    q: "Môi trường làm việc khiến bạn dễ phát huy nhất là:",
    a: [
      { t: "Có mục tiêu cao và được trao quyền", k: "D" },
      { t: "Nhiều tương tác, giao tiếp, hoạt động", k: "I" },
      { t: "Ổn định, đồng đội thân thiện", k: "S" },
      { t: "Quy chuẩn rõ ràng, chất lượng được coi trọng", k: "C" }
    ]
  },
  {
    q: "Trong nhóm, bạn thường chủ động:",
    a: [
      { t: "Dẫn dắt, phân việc, đẩy tiến độ", k: "D" },
      { t: "Kết nối, tạo năng lượng, thuyết phục", k: "I" },
      { t: "Hỗ trợ, chăm sóc và giữ hòa khí", k: "S" },
      { t: "Kiểm tra tiêu chuẩn, giảm sai sót", k: "C" }
    ]
  },
  {
    q: "Khi có tranh luận căng, bạn thường:",
    a: [
      { t: "Nói thẳng và chốt hướng đi", k: "D" },
      { t: "Dùng sự hài hước/khích lệ để hạ nhiệt", k: "I" },
      { t: "Tìm điểm chung để mọi người dễ đồng thuận", k: "S" },
      { t: "Quay về nguyên tắc, quy trình, tiêu chí", k: "C" }
    ]
  },
  {
    q: "Bạn thích được giao nhiệm vụ dạng:",
    a: [
      { t: "Khó, mới và có thách thức", k: "D" },
      { t: "Nhiều giao tiếp, gặp gỡ, thuyết trình", k: "I" },
      { t: "Duy trì vận hành ổn định, chăm sóc khách hàng/đội nhóm", k: "S" },
      { t: "Phân tích, kiểm soát chất lượng, tối ưu hệ thống", k: "C" }
    ]
  },
  {
    q: "Điều làm bạn khó chịu nhất trong công việc là:",
    a: [
      { t: "Chậm chạp và thiếu quyết đoán", k: "D" },
      { t: "Không được trao đổi, bị gò bó", k: "I" },
      { t: "Bị thúc ép thay đổi liên tục", k: "S" },
      { t: "Thiếu rõ ràng, thiếu chuẩn mực", k: "C" }
    ]
  },
  {
    q: "Khi trình bày ý tưởng, bạn thường:",
    a: [
      { t: "Nói ngắn gọn: mục tiêu – cách làm – kết quả", k: "D" },
      { t: "Kể chuyện, tạo cảm hứng và kéo tương tác", k: "I" },
      { t: "Trình bày nhẹ nhàng, ưu tiên sự đồng thuận", k: "S" },
      { t: "Trình bày logic, có dẫn chứng và tiêu chí", k: "C" }
    ]
  },
  {
    q: "Bạn học nhanh nhất khi:",
    a: [
      { t: "Làm thử ngay và rút kinh nghiệm", k: "D" },
      { t: "Học cùng người khác, trao đổi liên tục", k: "I" },
      { t: "Có người hướng dẫn và thời gian thích nghi", k: "S" },
      { t: "Đọc kỹ tài liệu và thực hành đúng chuẩn", k: "C" }
    ]
  },
  {
    q: "Khi nhận feedback, bạn thường:",
    a: [
      { t: "Chốt điểm cần sửa và làm ngay", k: "D" },
      { t: "Trao đổi thêm để hiểu bức tranh tổng thể", k: "I" },
      { t: "Lắng nghe kỹ và điều chỉnh từ từ", k: "S" },
      { t: "Yêu cầu ví dụ cụ thể và tiêu chí rõ", k: "C" }
    ]
  },
  {
    q: "Điều bạn tự hào nhất về bản thân là:",
    a: [
      { t: "Khả năng chinh phục mục tiêu", k: "D" },
      { t: "Khả năng tạo ảnh hưởng và kết nối", k: "I" },
      { t: "Sự bền bỉ, đáng tin và hỗ trợ", k: "S" },
      { t: "Sự chuẩn xác và chất lượng công việc", k: "C" }
    ]
  },
  {
    q: "Khi ra quyết định, bạn thường dựa vào:",
    a: [
      { t: "Mục tiêu và tốc độ triển khai", k: "D" },
      { t: "Cảm nhận về con người và không khí", k: "I" },
      { t: "Sự an toàn và tính ổn định lâu dài", k: "S" },
      { t: "Dữ liệu, logic và rủi ro", k: "C" }
    ]
  }
];

const form = document.getElementById("discForm");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const btnStart = document.getElementById("btnStart");
const btnReset = document.getElementById("btnReset");
const btnResult = document.getElementById("btnResult");
const quizCard = document.getElementById("quizCard");
const resultCard = document.getElementById("resultCard");

function renderQuiz() {
  form.innerHTML = "";
  QUESTIONS.forEach((item, i) => {
    const q = document.createElement("div");
    q.className = "q";
    q.innerHTML = `
      <p class="q__title">${i + 1}. ${item.q}</p>
      <div class="opts">
        ${item.a.map((opt, j) => `
          <label class="opt">
            <input type="radio" name="q${i}" value="${opt.k}" aria-label="Câu ${i+1} lựa chọn ${j+1}">
            <span class="opt__txt">${opt.t}</span>
          </label>
        `).join("")}
      </div>
    `;
    form.appendChild(q);
  });

  form.addEventListener("change", updateProgress);
  updateProgress();
}

function answeredCount() {
  let count = 0;
  for (let i = 0; i < QUESTIONS.length; i++) {
    if (document.querySelector(`input[name="q${i}"]:checked`)) count++;
  }
  return count;
}

function updateProgress() {
  const done = answeredCount();
  const total = QUESTIONS.length;
  const pct = Math.round((done / total) * 100);
  progressBar.style.width = pct + "%";
  progressText.textContent = `${done}/${total}`;
  btnReset.disabled = done === 0;
}

function resetAll() {
  form.reset();
  updateProgress();
  resultCard.hidden = true;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function calcDISC() {
  let score = { D: 0, I: 0, S: 0, C: 0 };

  for (let i = 0; i < QUESTIONS.length; i++) {
    const ans = document.querySelector(`input[name="q${i}"]:checked`);
    if (!ans) {
      alert("Vui lòng trả lời đầy đủ 15 câu hỏi trước khi xem kết quả.");
      return;
    }
    score[ans.value]++;
  }

  const total = QUESTIONS.length;
  const percent = {
    D: Math.round((score.D / total) * 100),
    I: Math.round((score.I / total) * 100),
    S: Math.round((score.S / total) * 100),
    C: Math.round((score.C / total) * 100)
  };

  const dominant = Object.keys(score).reduce((a, b) => (score[a] >= score[b] ? a : b));

  const explain = {
    D: "Bạn thiên về <strong>D (Dominance)</strong>: quyết đoán, nhanh, hướng kết quả. Bạn phù hợp môi trường có mục tiêu rõ, trao quyền và thách thức.",
    I: "Bạn thiên về <strong>I (Influence)</strong>: giao tiếp tốt, tạo ảnh hưởng, truyền cảm hứng. Bạn phù hợp vai trò cần kết nối, thuyết phục, xây quan hệ.",
    S: "Bạn thiên về <strong>S (Steadiness)</strong>: ổn định, kiên nhẫn, hỗ trợ. Bạn phù hợp vai trò cần bền bỉ, chăm sóc, phối hợp lâu dài.",
    C: "Bạn thiên về <strong>C (Conscientiousness)</strong>: tỉ mỉ, logic, chuẩn mực. Bạn phù hợp công việc cần phân tích, quy trình, chất lượng."
  };

  // Fill UI
  document.getElementById("kpiD").textContent = percent.D + "%";
  document.getElementById("kpiI").textContent = percent.I + "%";
  document.getElementById("kpiS").textContent = percent.S + "%";
  document.getElementById("kpiC").textContent = percent.C + "%";

  document.getElementById("barD").style.width = percent.D + "%";
  document.getElementById("barI").style.width = percent.I + "%";
  document.getElementById("barS").style.width = percent.S + "%";
  document.getElementById("barC").style.width = percent.C + "%";

  document.getElementById("dominantText").innerHTML =
    `${explain[dominant]}<br><span class="muted">Mẹo: Nếu 2 nhóm sát nhau, đó là dấu hiệu bạn có phong cách kết hợp.</span>`;

  resultCard.hidden = false;
  resultCard.scrollIntoView({ behavior: "smooth", block: "start" });
}

btnStart.addEventListener("click", () => {
  quizCard.scrollIntoView({ behavior: "smooth", block: "start" });
});

btnReset.addEventListener("click", resetAll);
btnResult.addEventListener("click", calcDISC);

// Init
renderQuiz();
