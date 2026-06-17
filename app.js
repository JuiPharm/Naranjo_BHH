const questions = [
  {
    text: 'เคยมีรายงานที่ชัดเจนเกี่ยวกับอาการไม่พึงประสงค์นี้มาก่อนหรือไม่?',
    scores: { yes: 1, no: 0, unknown: 0 },
    criteria: [
      'ใช่: มี case report อย่างน้อย 2 ฉบับ หรือระบุในแหล่งข้อมูลที่เชื่อถือได้ เช่น medical textbook, review article หรือเอกสารกำกับยา',
      'ไม่ใช่: ไม่พบรายงาน หรือพบเพียงฉบับเดียว/แหล่งข้อมูลไม่น่าเชื่อถือ',
      'ไม่ทราบ: ไม่มีข้อมูล หรือไม่เคยมีรายงานมาก่อน'
    ]
  },
  {
    text: 'อาการไม่พึงประสงค์เกิดขึ้นหลังได้รับยาที่สงสัยหรือไม่?',
    scores: { yes: 2, no: -1, unknown: 0 },
    criteria: [
      'ใช่: มีหลักฐานว่าอาการเกิดหลังเริ่มยา',
      'ไม่ใช่: อาการเกิดก่อนการให้ยาครั้งแรก',
      'ไม่ทราบ: ลำดับเวลาไม่ชัดเจน'
    ]
  },
  {
    text: 'อาการหายหรือทุเลาลงเมื่อหยุดยา หรือลด/ต้านฤทธิ์ของยาหรือไม่?',
    scores: { yes: 1, no: 0, unknown: 0 },
    criteria: [
      'ใช่: อาการดีขึ้นเมื่อหยุดยา (dechallenge) หรือได้รับยาต้านฤทธิ์เฉพาะ',
      'ไม่ใช่: อาการไม่ดีขึ้น หรือดีขึ้นแม้ได้รับยาต้านที่ไม่จำเพาะ',
      'ไม่ทราบ: ไม่ได้หยุดยา หรือผลหลังหยุดยาไม่ชัดเจน'
    ]
  },
  {
    text: 'อาการเกิดขึ้นอีกหลังอาการหายไปแล้ว เมื่อผู้ป่วยได้รับยาที่สงสัยซ้ำหรือไม่?',
    scores: { yes: 2, no: -1, unknown: 0 },
    criteria: [
      'ใช่: อาการกลับมาในลักษณะเดิมหลังให้ยาซ้ำ (rechallenge) หรือหลังให้ยาเดิมอีกครั้ง',
      'ไม่ใช่: ให้ยาซ้ำแล้วอาการไม่เกิดขึ้นอีก',
      'ไม่ทราบ: ไม่ได้ให้ยาซ้ำ หรือข้อมูลการตอบสนองไม่ชัดเจน'
    ]
  },
  {
    text: 'มีสาเหตุอื่นที่ไม่ใช่ยาที่สงสัย ซึ่งสามารถอธิบายอาการนี้ได้หรือไม่?',
    scores: { yes: -1, no: 2, unknown: 0 },
    criteria: [
      'ใช่: มีสาเหตุทางเลือกที่เป็นไปได้ เช่น โรคติดเชื้อ โรคร่วม หรือยาอื่น',
      'ไม่ใช่: ประเมินสาเหตุอื่นอย่างครบถ้วนแล้ว และยาที่สงสัยเป็นคำอธิบายที่มีน้ำหนักกว่า',
      'ไม่ทราบ: ยังสืบค้นสาเหตุอื่นไม่ครบ หรือสรุปไม่ได้'
    ]
  },
  {
    text: 'อาการยังคงเกิดขึ้นอีกเมื่อผู้ป่วยได้รับยาหลอก (placebo) หรือไม่?',
    scores: { yes: -1, no: 1, unknown: 0 },
    criteria: [
      'ใช่: อาการเกิดซ้ำอย่างชัดเจนหลังได้รับยาหลอก',
      'ไม่ใช่: อาการไม่เกิดขึ้นอีกหลังได้รับยาหลอก',
      'ไม่ทราบ: ไม่มีการทดสอบด้วยยาหลอกหรือผลไม่ชัดเจน'
    ]
  },
  {
    text: 'ตรวจพบระดับยาในเลือดหรือของเหลวอื่นในร่างกายอยู่ในช่วงที่เป็นพิษหรือไม่?',
    scores: { yes: 1, no: 0, unknown: 0 },
    criteria: [
      'ใช่: ระดับยาสูงอยู่ในช่วงเป็นพิษหรือเหนือช่วงรักษา',
      'ไม่ใช่: ระดับยาอยู่ในช่วงรักษาหรือต่ำกว่าช่วงเป็นพิษ',
      'ไม่ทราบ: ไม่มีผลระดับยา หรือไม่สามารถแปลผลได้'
    ]
  },
  {
    text: 'อาการรุนแรงขึ้นเมื่อเพิ่มขนาดยา หรือลดลงเมื่อลดขนาดยาหรือไม่?',
    scores: { yes: 1, no: 0, unknown: 0 },
    criteria: [
      'ใช่: ความรุนแรงสัมพันธ์กับขนาดยาอย่างชัดเจน',
      'ไม่ใช่: อาการไม่เปลี่ยนแปลงตามการปรับขนาดยา',
      'ไม่ทราบ: ไม่มีการปรับขนาดยา หรือข้อมูลไม่เพียงพอ'
    ]
  },
  {
    text: 'ผู้ป่วยเคยเกิดอาการคล้ายกันจากยาที่สงสัยหรือยาที่คล้ายกันมาก่อนหรือไม่?',
    scores: { yes: 1, no: 0, unknown: 0 },
    criteria: [
      'ใช่: มีประวัติปฏิกิริยาคล้ายกันต่อยาตัวเดิมหรือยาในกลุ่มเดียวกัน',
      'ไม่ใช่: เคยได้รับยาหรือยาคล้ายกันโดยไม่เกิดอาการชนิดเดียวกัน',
      'ไม่ทราบ: ไม่มีข้อมูลประวัติก่อนหน้า'
    ]
  },
  {
    text: 'อาการไม่พึงประสงค์ได้รับการยืนยันด้วยหลักฐานเชิงวัตถุ เช่น ตรวจร่างกายหรือผลตรวจทางห้องปฏิบัติการหรือไม่?',
    scores: { yes: 1, no: 0, unknown: 0 },
    criteria: [
      'ใช่: มีผลตรวจร่างกาย ผลแล็บ ภาพถ่าย หรือหลักฐาน objective data สนับสนุน',
      'ไม่ใช่: ตรวจแล้วไม่พบหลักฐานยืนยัน',
      'ไม่ทราบ: ไม่มีข้อมูลเฉพาะ หรือข้อมูลยังสรุปไม่ได้'
    ]
  }
];

const answerLabels = { yes: 'ใช่', no: 'ไม่ใช่', unknown: 'ไม่ทราบ' };
const criterionIndex = { yes: 0, no: 1, unknown: 2 };
const state = { answers: Array(questions.length).fill(null) };

const questionList = document.getElementById('questionList');
const totalScoreEl = document.getElementById('totalScore');
const answeredCountEl = document.getElementById('answeredCount');
const progressBarEl = document.getElementById('progressBar');
const classificationBox = document.getElementById('classificationBox');
const classificationText = document.getElementById('classificationText');
const classificationDescription = document.getElementById('classificationDescription');
const completionHint = document.getElementById('completionHint');
const summaryText = document.getElementById('summaryText');
const answerSummary = document.getElementById('answerSummary');
const toast = document.getElementById('toast');

function renderQuestions() {
  questionList.innerHTML = questions.map((q, index) => `
    <article class="question-card">
      <div class="question-title">
        <div class="question-number">${index + 1}</div>
        <h3>${q.text}</h3>
      </div>
      <div class="options" role="radiogroup" aria-label="คำตอบข้อ ${index + 1}">
        ${['yes','no','unknown'].map(key => `
          <label class="option">
            <input type="radio" name="q${index}" value="${key}" data-index="${index}">
            <span>${answerLabels[key]} <b>${formatScore(q.scores[key])}</b></span>
          </label>
        `).join('')}
      </div>
      <div class="criteria">
        <details>
          <summary>ดูเกณฑ์ประกอบการตอบ</summary>
          <ul>${q.criteria.map(item => `<li>${item}</li>`).join('')}</ul>
        </details>
      </div>
    </article>
  `).join('');

  questionList.querySelectorAll('input[type="radio"]').forEach(input => {
    input.addEventListener('change', e => {
      state.answers[Number(e.target.dataset.index)] = e.target.value;
      updateResults();
      saveLocal();
    });
  });
}

function formatScore(score) { return score > 0 ? `+${score}` : String(score); }

function getSelectedCriterion(questionIndex, answer) {
  if (!answer) return '';
  const criterion = questions[questionIndex].criteria[criterionIndex[answer]] || '';
  return criterion.replace(/^(ใช่|ไม่ใช่|ไม่ทราบ):\s*/, '');
}

function getTotal() {
  return state.answers.reduce((sum, answer, index) => answer ? sum + questions[index].scores[answer] : sum, 0);
}

function getClassification(score) {
  if (score >= 9) return { key: 'definite', title: 'Definite — แน่นอน', desc: 'มีความสัมพันธ์กับยาที่สงสัยในระดับแน่นอนตาม Naranjo algorithm' };
  if (score >= 5) return { key: 'probable', title: 'Probable — น่าจะใช่', desc: 'มีความสัมพันธ์กับยาที่สงสัยในระดับน่าจะใช่ตาม Naranjo algorithm' };
  if (score >= 1) return { key: 'possible', title: 'Possible — อาจจะใช่', desc: 'มีความสัมพันธ์กับยาที่สงสัยในระดับอาจจะใช่ตาม Naranjo algorithm' };
  return { key: 'doubtful', title: 'Doubtful — ไม่น่าจะใช่', desc: 'ความสัมพันธ์กับยาที่สงสัยอยู่ในระดับไม่น่าจะใช่ตาม Naranjo algorithm' };
}

function updateResults() {
  const answered = state.answers.filter(Boolean).length;
  const total = getTotal();
  const complete = answered === questions.length;
  totalScoreEl.textContent = total;
  answeredCountEl.textContent = `${answered}/10 ข้อ`;
  progressBarEl.style.width = `${answered * 10}%`;
  completionHint.textContent = complete ? 'ตอบครบแล้ว' : `เหลืออีก ${10 - answered} ข้อ`;

  classificationBox.className = 'classification';
  if (complete) {
    const c = getClassification(total);
    classificationBox.classList.add(c.key);
    classificationText.textContent = c.title;
    classificationDescription.textContent = c.desc;
  } else {
    classificationText.textContent = 'ยังประเมินไม่ครบ';
    classificationDescription.textContent = 'ผลสุดท้ายจะแสดงเมื่อมีคำตอบครบทุกข้อ';
  }
  renderSummary();
}

function getCaseData() {
  return {
    patientId: document.getElementById('patientId').value.trim(),
    assessmentDate: document.getElementById('assessmentDate').value,
    suspectedDrug: document.getElementById('suspectedDrug').value.trim(),
    adverseEvent: document.getElementById('adverseEvent').value.trim(),
    caseNote: document.getElementById('caseNote').value.trim()
  };
}

function buildSummaryText() {
  const answered = state.answers.filter(Boolean).length;
  if (answered < 10) return 'กรุณาตอบแบบประเมินให้ครบเพื่อสร้างสรุปผล';
  const data = getCaseData();
  const total = getTotal();
  const c = getClassification(total);
  const drug = data.suspectedDrug || 'ยาที่สงสัย';
  const event = data.adverseEvent || 'อาการไม่พึงประสงค์ที่ประเมิน';
  const lines = [
    `ผลการประเมิน Naranjo algorithm สำหรับ ${drug} กับ ${event}: คะแนนรวม ${total} คะแนน จัดอยู่ในระดับ ${c.title}`,
    c.desc + '.',
    `สรุปการตอบ: ใช่ ${state.answers.filter(a => a === 'yes').length} ข้อ, ไม่ใช่ ${state.answers.filter(a => a === 'no').length} ข้อ, ไม่ทราบ ${state.answers.filter(a => a === 'unknown').length} ข้อ.`
  ];
  if (data.caseNote) lines.push(`ข้อมูลประกอบ: ${data.caseNote}`);

  const criterionLines = state.answers.map((answer, index) => {
    const score = questions[index].scores[answer];
    return `${index + 1}. ${answerLabels[answer]} (${formatScore(score)} คะแนน) — ${getSelectedCriterion(index, answer)}`;
  });
  lines.push(`รายละเอียดตามเกณฑ์การให้คะแนนที่เลือก:
${criterionLines.join('\n')}`);

  const unknownItems = state.answers
    .map((answer, index) => answer === 'unknown' ? `ข้อ ${index + 1}: ${getSelectedCriterion(index, answer)}` : null)
    .filter(Boolean);
  if (unknownItems.length) {
    lines.push(`ข้อมูลที่ยังไม่ทราบหรือควรติดตามเพิ่มเติม:
${unknownItems.join('\n')}`);
  }

  lines.push('ควรตีความร่วมกับลำดับเวลา การหยุด/ให้ยาซ้ำ สาเหตุอื่น ยาร่วม โรคร่วม และหลักฐานเชิงวัตถุ โดยใช้วิจารณญาณทางคลินิกของผู้ประเมิน.');
  return lines.join('\n\n');
}

function renderSummary() {
  summaryText.textContent = buildSummaryText();
  const rows = state.answers.map((answer, index) => {
    if (!answer) return '';
    return `<tr><td>${index + 1}</td><td>${questions[index].text}</td><td>${answerLabels[answer]}</td><td>${getSelectedCriterion(index, answer)}</td><td>${formatScore(questions[index].scores[answer])}</td></tr>`;
  }).join('');
  answerSummary.innerHTML = rows ? `<table><thead><tr><th>ข้อ</th><th>คำถาม</th><th>คำตอบ</th><th>เกณฑ์ที่สอดคล้องกับคำตอบ</th><th>คะแนน</th></tr></thead><tbody>${rows}</tbody></table>` : '';
}

function saveLocal() {
  const data = getCaseData();
  localStorage.setItem('naranjoAssessment', JSON.stringify({ answers: state.answers, data }));
}

function loadLocal() {
  try {
    const saved = JSON.parse(localStorage.getItem('naranjoAssessment'));
    if (!saved) return;
    if (Array.isArray(saved.answers)) {
      state.answers = saved.answers.slice(0, 10);
      state.answers.forEach((answer, index) => {
        if (answer) {
          const el = document.querySelector(`input[name="q${index}"][value="${answer}"]`);
          if (el) el.checked = true;
        }
      });
    }
    if (saved.data) Object.entries(saved.data).forEach(([key, value]) => {
      const el = document.getElementById(key);
      if (el) el.value = value || '';
    });
  } catch (_) {}
}

function resetAssessment() {
  if (!confirm('ต้องการล้างข้อมูลและคำตอบทั้งหมดหรือไม่?')) return;
  state.answers = Array(10).fill(null);
  document.querySelectorAll('input[type="radio"]').forEach(el => el.checked = false);
  ['patientId','suspectedDrug','adverseEvent','caseNote'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('assessmentDate').valueAsDate = new Date();
  localStorage.removeItem('naranjoAssessment');
  updateResults();
  showToast('ล้างแบบประเมินแล้ว');
}

function exportData() {
  const complete = state.answers.filter(Boolean).length === 10;
  const total = getTotal();
  const payload = {
    ...getCaseData(),
    completed: complete,
    score: total,
    classification: complete ? getClassification(total).title : null,
    answers: questions.map((q, index) => ({
      number: index + 1,
      question: q.text,
      answer: state.answers[index] ? answerLabels[state.answers[index]] : null,
      criterion: state.answers[index] ? getSelectedCriterion(index, state.answers[index]) : null,
      score: state.answers[index] ? q.scores[state.answers[index]] : null
    })),
    summary: buildSummaryText()
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `naranjo-assessment-${new Date().toISOString().slice(0,10)}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 1800);
}

renderQuestions();
document.getElementById('assessmentDate').valueAsDate = new Date();
loadLocal();
updateResults();

['patientId','assessmentDate','suspectedDrug','adverseEvent','caseNote'].forEach(id => {
  document.getElementById(id).addEventListener('input', () => { renderSummary(); saveLocal(); });
});
document.getElementById('resetBtn').addEventListener('click', resetAssessment);
document.getElementById('printBtn').addEventListener('click', () => window.print());
document.getElementById('downloadBtn').addEventListener('click', exportData);
document.getElementById('copyBtn').addEventListener('click', async () => {
  if (state.answers.filter(Boolean).length < 10) { showToast('กรุณาตอบให้ครบ 10 ข้อ'); return; }
  try {
    await navigator.clipboard.writeText(buildSummaryText());
    showToast('คัดลอกสรุปผลแล้ว');
  } catch (_) {
    showToast('ไม่สามารถคัดลอกอัตโนมัติได้');
  }
});
