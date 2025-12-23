const home = document.querySelector('#home');
const edit = document.querySelector('#edit');

document.querySelector('#goEdit').addEventListener('click', () => {
  home.style.display = 'none';
  edit.style.display = 'block';
});

document.querySelector('#goHome').addEventListener('click', () => {
  edit.style.display = 'none';
  home.style.display = 'block';
});

function saveRecords(data) {
  localStorage.setItem('records', JSON.stringify(data));
}

function loadRecords() {
  return JSON.parse(localStorage.getItem('records')) || [];
}

