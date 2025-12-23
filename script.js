/* ===== 1. 저장 / 불러오기 함수 ===== */
function saveRecords(data) {
  localStorage.setItem('records', JSON.stringify(data));
}

function loadRecords() {
  return JSON.parse(localStorage.getItem('records')) || [];
}

/* ===== 2. 상태 변수 (5번 여기!) ===== */
let records = loadRecords();

/* ===== 3. DOM 가져오기 ===== */
const home = document.querySelector('#home');
const edit = document.querySelector('#edit');

/* ===== 4. 렌더 함수 ===== */
function render(data) {
  const list = document.querySelector('#recordList');
  list.innerHTML = '';

  data.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    list.appendChild(li);
  });
}

/* ===== 5. 최초 실행 (진짜 5번 핵심) ===== */
render(records);

/* ===== 6. 이벤트 ===== */
document.querySelector('#saveBtn').addEventListener('click', () => {
  const input = document.querySelector('#recordInput');
  records.push(input.value);
  saveRecords(records);
  render(records);
  input.value = '';
});

