/* ---- файл: script.js ---- */

function calculateAge(birthYear) {
  const currentYear = new Date().getFullYear();
  return currentYear - birthYear;
}

document.addEventListener('DOMContentLoaded', function() {
  const btn = document.getElementById('calcBtn');
  btn.addEventListener('click', function() {
    const year = document.getElementById('yearInput').value;
    const age = calculateAge(+year);
    document.getElementById('result').textContent =
      `Вам ${age} лет`;
  });
});