(() => {
  "use strict";
function setRate(rate) {
  const spam = 10 * rate, hits = Math.round(.9 * spam), falsePositives = Math.round(.1 * (1000 - spam));
  const flagged = hits + falsePositives, share = hits / flagged * 100;
  document.getElementById('real-spam').textContent = hits;
  document.getElementById('false-spam').textContent = falsePositives;
  document.getElementById('real-share').style.width = share + '%';
  document.querySelectorAll('[data-rate]').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.rate) === rate)));
  const result = document.getElementById('result'), percent = document.createElement('strong');
  percent.textContent = (Number.isInteger(share) ? '' : 'About ') + Math.round(share) + '%';
  result.replaceChildren(percent, ' of flagged messages are actually spam (' + hits + ' of ' + flagged + ').');
}
document.querySelectorAll('[data-rate]').forEach(b => b.addEventListener('click', () => setRate(Number(b.dataset.rate))));
})();
