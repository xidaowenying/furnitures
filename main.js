'use strict';

const input = document.getElementById('searchInput');
const button = document.getElementById('searchBtn');
const output = document.getElementById('output');

button.addEventListener('click', () => {
  const value = input.value.trim();
  if (value === '') {
    alert('キーワードを入力してください！');
    return;
  }
  output.textContent = `入力されたキーワード: ${value}`;
});