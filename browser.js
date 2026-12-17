(function () {
  const c = window.coach;
  const $ = (id) => document.getElementById(id);

  const STR = {
    vi: {
      title: 'Trình duyệt của trợ lý',
      back: 'Quay lại', fwd: 'Đi tới', reload: 'Tải lại trang', hide: 'Thu nhỏ trình duyệt',
      home: 'Trang chủ', ext: 'Mở bằng trình duyệt khác',
      hideCoach: 'Ẩn trợ lý', showCoach: 'Hiện trợ lý',
      search: 'Tìm kiếm hoặc địa chỉ web',
      searchPh: 'Tìm kiếm hoặc gõ địa chỉ web, ví dụ openoffice.org…',
      downloaded: 'Đã tải xong: {name}. Mở thư mục Downloads để chạy file.'
    },
    en: {
      title: 'The coach browser',
      back: 'Back', fwd: 'Forward', reload: 'Reload page', hide: 'Minimize the browser',
      home: 'Home', ext: 'Open in another browser',
      hideCoach: 'Hide coach', showCoach: 'Show coach',
      search: 'Search or web address',
      searchPh: 'Search or type a web address, for example openoffice.org…',
      downloaded: 'Downloaded: {name}. Open the Downloads folder to run the file.'
    }
  };
  let lang = 'vi';
  let coachVisible = true;

  function applyLang(l) {
    lang = l === 'en' ? 'en' : 'vi';
    const s = STR[lang];
    document.documentElement.lang = lang;
    document.title = s.title;
    $('coachBtn').textContent = coachVisible ? s.hideCoach : s.showCoach;
    document.querySelectorAll('[data-text]').forEach((el) => { el.textContent = s[el.dataset.text]; });
    document.querySelectorAll('[data-label]').forEach((el) => { el.setAttribute('aria-label', s[el.dataset.label]); });
    document.querySelectorAll('[data-ph]').forEach((el) => { el.placeholder = s[el.dataset.ph]; });
  }
  c.onLang(applyLang);
  c.onCoachState((visible) => { coachVisible = !!visible; applyLang(lang); });
  $('coachBtn').addEventListener('click', () => c.nav('coach'));

  $('back').addEventListener('click', () => c.nav('back'));
  $('fwd').addEventListener('click', () => c.nav('forward'));
  $('reload').addEventListener('click', () => c.nav('reload'));
  $('home').addEventListener('click', () => c.nav('home'));
  $('ext').addEventListener('click', () => c.nav('external'));
  $('hide').addEventListener('click', () => c.nav('hide'));

  $('searchForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const v = $('q').value.trim();
    if (!v) return;
    if (/^https:\/\//i.test(v)) c.nav('go', v);
    else c.nav('search', v);
  });

  c.onNavState((s) => {
    $('back').disabled = !s.canBack;
    $('fwd').disabled = !s.canForward;
    if (document.activeElement !== $('q')) $('q').value = s.url && s.url.startsWith('https://') ? s.url : '';
  });

  let statusTimer = null;
  c.onDownload((d) => {
    if (d.state !== 'completed') return;
    const el = $('status');
    el.textContent = STR[lang].downloaded.replace('{name}', d.name);
    el.hidden = false;
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => { el.hidden = true; }, 9000);
  });
})();
