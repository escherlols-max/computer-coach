(function () {
  const lang = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'vi';
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-vi]').forEach((el) => {
    el.textContent = el.getAttribute(lang === 'en' ? 'data-en' : 'data-vi');
  });
  const q = document.getElementById('q');
  if (q) q.placeholder = q.getAttribute(lang === 'en' ? 'data-ph-en' : 'data-ph-vi');
  document.title = lang === 'en' ? 'The coach browser' : 'Trình duyệt của trợ lý';
})();
