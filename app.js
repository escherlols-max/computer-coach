/* Renderer: full-screen transparent overlay, docked coach panel, step-by-step lessons. */
(function () {
  const C = window.COACH_CONTENT;
  const G = window.COACH_GLOSSARY || [];
  const api = window.coach || {
    close() {}, setPanelRect() {}, setPaneRect() {}, setTarget() {}, setLang() {},
    onCursor() {}, onToggleCoach() {}, onShotClean() {}, onTargetRect() {}, onDownload() {},
    openInCoach: async (u) => { window.open(u, '_blank'); return true; },
    checkApp: async () => false,
    installApp: async () => true,
    showInstaller: async () => true,
    sysInfo: async () => ({ win11: false }),
    signOutWeb: async () => true,
    onAppStatus() {},
    openExternal: async (u) => { window.open(u, '_blank'); return true; },
    loadProgress: async () => null, saveProgress: async () => true
  };

  const S = {
    lang: 'vi', track: null, fs: 1,
    done: {}, finished: [],
    view: 'home', sid: null, step: 0,
    opened: {}, checked: {},
    collapsed: false, targetRect: null, gfilter: '', browserUrl: '',
    paneVisible: true, coachHidden: false,
    app: { openoffice: { installed: null, state: '', percent: 0, reason: '', justInstalled: false } },
    appDismissed: false,
    /* Learners who share this computer. Each keeps their own trade, progress and account
       notebook (Gmail address and password, kept so nobody is locked out by a forgotten password). */
    learners: {}, current: null, lastActive: null,
    win11: false, showPw: false
  };

  const UI = {
    brand: { vi: 'Trợ lý học máy tính', en: 'Computer coach' },
    chooseTrade: { vi: 'Chọn nghề của bạn', en: 'Choose your trade' },
    chooseTradeLede: { vi: 'Ví dụ trong mỗi buổi học sẽ theo nghề bạn chọn.', en: 'The examples in every session follow the trade you pick.' },
    ctxChoose: { vi: 'Chọn nghề', en: 'Choose a trade' },
    ctxSession: { vi: 'Buổi {n} / {total}', en: 'Session {n} / {total}' },
    min: { vi: 'phút', en: 'min' },
    step: { vi: 'Bước', en: 'Step' },
    stepsWord: { vi: 'bước', en: 'steps' },
    next: { vi: 'Tiếp theo', en: 'Next' },
    prev: { vi: 'Quay lại', en: 'Back' },
    finish: { vi: 'Hoàn thành buổi học', en: 'Finish session' },
    tip: { vi: 'Giải thích thêm', en: 'More explanation' },
    example: { vi: 'Ví dụ', en: 'Example' },
    promptLabel: { vi: 'Câu lệnh mẫu', en: 'Sample prompt' },
    copy: { vi: 'Sao chép câu lệnh', en: 'Copy prompt' },
    copied: { vi: 'Đã sao chép', en: 'Copied' },
    openedLink: { vi: 'Đã mở trong trình duyệt của trợ lý', en: 'Opened in the coach browser' },
    altLink: { vi: 'Không mở được? Mở bằng trình duyệt khác', en: "Won't open? Use another browser" },
    linkError: { vi: 'Không mở được trang. Hãy thử nút Mở bằng trình duyệt khác.', en: 'The page did not open. Try the Open in another browser button.' },
    doneTitle: { vi: 'Buổi {n} xong', en: 'Session {n} done' },
    learned: { vi: 'Bạn đã làm được', en: 'You can now' },
    willDo: { vi: 'Bạn sẽ làm được', en: 'You will be able to' },
    needs: { vi: 'Cần chuẩn bị', en: 'What you need' },
    backHome: { vi: 'Về trang chủ', en: 'Back to home' },
    nextSession: { vi: 'Học buổi {n}', en: 'Start session {n}' },
    continueSession: { vi: 'Tiếp tục buổi {n}', en: 'Continue session {n}' },
    startSession: { vi: 'Bắt đầu buổi {n}', en: 'Start session {n}' },
    resumeFrom: { vi: 'Tiếp tục từ bước {n}', en: 'Continue from step {n}' },
    viewSteps: { vi: 'Xem {n} bước', en: 'See all {n} steps' },
    restartSession: { vi: 'Học lại buổi này từ đầu', en: 'Restart this session' },
    stepsTitle: { vi: 'Các bước của buổi {n}', en: 'Steps in session {n}' },
    here: { vi: 'Đang ở đây', en: 'You are here' },
    stepsDone: { vi: 'đã xong {n}', en: '{n} done' },
    reviewFirst: { vi: 'Xem lại buổi 1', en: 'Review session 1' },
    startOver: { vi: 'Học lại từ buổi 1', en: 'Start over from session 1' },
    changeTrade: { vi: 'Đổi nghề', en: 'Change trade' },
    reset: { vi: 'Xóa tiến độ', en: 'Reset progress' },
    resetConfirm: { vi: 'Xóa toàn bộ tiến độ học?', en: 'Erase all learning progress?' },
    statDone: { vi: 'Buổi đã xong', en: 'Sessions done' },
    statSteps: { vi: 'Bước đã làm', en: 'Steps done' },
    statLength: { vi: 'Buổi này', en: 'This session' },
    statusDone: { vi: 'Xong', en: 'Done' },
    statusCurrent: { vi: 'Đang học', en: 'In progress' },
    statusNew: { vi: 'Chưa học', en: 'Not started' },
    stuck: { vi: 'Bị kẹt?', en: 'Stuck?' },
    stuck1: { vi: 'Nhấn Quay lại rồi Tiếp theo để xem lại bước này.', en: 'Press Back, then Next, to see this step again.' },
    stuck2: { vi: 'Trang web không giống hướng dẫn? Nhấn Mở bằng trình duyệt khác ở thanh trình duyệt.', en: 'The page looks different? Press Open in another browser on the browser bar.' },
    stuck3: { vi: 'Không thấy con trỏ? Tìm vòng tròn màu vàng trên màn hình.', en: 'Cannot find the cursor? Look for the yellow ring on the screen.' },
    stuck4: { vi: 'Muốn tạm ẩn trợ lý? Nhấn Ctrl+Alt+H.', en: 'Want to hide the coach for a moment? Press Ctrl+Alt+H.' },
    glossaryTitle: { vi: 'Từ điển máy tính', en: 'Computer words' },
    glossaryLede: { vi: 'Những từ hay gặp, giải thích bằng lời thường.', en: 'Words you will meet, explained in plain language.' },
    glossaryFilter: { vi: 'Tìm một từ', en: 'Find a word' },
    glossaryPh: { vi: 'Ví dụ: tải xuống…', en: 'For example: download…' },
    glossaryEmpty: { vi: 'Không có từ nào khớp. Hãy thử một từ khác.', en: 'No word matches. Try another word.' },
    glossaryCount: { vi: '{n} từ', en: '{n} words' },
    menuGlossary: { vi: 'Từ điển máy tính', en: 'Computer glossary' },
    menuFont: { vi: 'Cỡ chữ', en: 'Text size' },
    menuCollapse: { vi: 'Thu gọn bảng', en: 'Collapse panel' },
    menuExpand: { vi: 'Mở lại bảng', en: 'Expand panel' },
    menuHide: { vi: 'Ẩn trợ lý (Ctrl+Alt+H)', en: 'Hide coach (Ctrl+Alt+H)' },
    menuQuit: { vi: 'Thoát trợ lý', en: 'Quit coach' },
    menuOptions: { vi: 'Tùy chọn', en: 'Options' },
    langGroup: { vi: 'Ngôn ngữ', en: 'Language' },
    miniExpand: { vi: 'Mở lại bảng hướng dẫn', en: 'Expand the coach panel' },
    downloaded: { vi: 'Đã tải xong', en: 'Downloaded' },
    inDownloads: { vi: 'trong thư mục Downloads', en: 'in your Downloads folder' },
    browserHidden: { vi: 'Đã ẩn trình duyệt cho bước làm trên máy tính', en: 'Browser hidden for this desktop step' },
    tbBack: { vi: 'Quay lại', en: 'Back' },
    tbFwd: { vi: 'Đi tới', en: 'Forward' },
    tbReload: { vi: 'Tải lại trang', en: 'Reload page' },
    tbHome: { vi: 'Trang chủ', en: 'Home' },
    tbExt: { vi: 'Mở bằng trình duyệt khác', en: 'Open in another browser' },
    tbHideCoach: { vi: 'Ẩn trợ lý', en: 'Hide coach' },
    tbShowCoach: { vi: 'Hiện trợ lý', en: 'Show coach' },
    tbSearch: { vi: 'Tìm kiếm hoặc địa chỉ web', en: 'Search or web address' },
    tbSearchPh: { vi: 'Tìm kiếm hoặc gõ địa chỉ web, ví dụ openoffice.org…', en: 'Search or type a web address, for example openoffice.org…' },
    reopenPage: { vi: 'Mở lại trang của bước này', en: 'Reopen this step’s page' },
    offTrack: { vi: 'Bạn đang ở trang khác. Bước này cần trang {host}.', en: 'You are on a different site. This step needs {host}.' },
    netError: { vi: 'Không tải được trang. Kiểm tra mạng rồi thử lại.', en: 'The page did not load. Check the connection, then try again.' },
    offline: { vi: 'Mất mạng. Kiểm tra Wi-Fi rồi thử lại.', en: 'No connection. Check Wi-Fi, then try again.' },
    retry: { vi: 'Thử lại', en: 'Try again' },
    quitConfirm: { vi: 'Nhấn lần nữa để thoát', en: 'Press again to quit' },
    collapse: { vi: 'Thu gọn bảng', en: 'Collapse panel' },
    expand: { vi: 'Mở lại bảng', en: 'Expand panel' },
    stuck5: { vi: 'Trang đang mở không đúng? Nhấn nút bên dưới.', en: 'Wrong page open? Use the button below.' },
    appMissing: { vi: 'OpenOffice chưa có trên máy này. Trợ lý có thể tải và cài giúp bạn.', en: 'OpenOffice is not on this computer. The coach can download and install it for you.' },
    appInstall: { vi: 'Cài đặt tự động', en: 'Install automatically' },
    appManual: { vi: 'Tự cài theo hướng dẫn', en: 'Install it yourself with the steps' },
    appDownloading: { vi: 'Đang tải OpenOffice', en: 'Downloading OpenOffice' },
    appVerifying: { vi: 'Đang kiểm tra tệp tải về', en: 'Checking the downloaded file' },
    appInstalling: { vi: 'Đang cài đặt. Nếu Windows hỏi cho phép, hãy nhấn Yes', en: 'Installing. If Windows asks for permission, press Yes' },
    appDone: { vi: 'OpenOffice đã cài xong', en: 'OpenOffice is installed' },
    appGoStep: { vi: 'Đi tới bước {n}', en: 'Go to step {n}' },
    appFailChecksum: { vi: 'Tệp tải về không khớp mã kiểm tra, nên trợ lý không chạy nó. Hãy cài theo hướng dẫn.', en: 'The downloaded file failed its integrity check, so the coach will not run it. Install it with the steps.' },
    appFailNetwork: { vi: 'Không tải được OpenOffice. Kiểm tra mạng rồi thử lại, hoặc cài theo hướng dẫn.', en: 'OpenOffice could not be downloaded. Check the connection and try again, or install it with the steps.' },
    appFailCancelled: { vi: 'Bạn đã nhấn “No” khi Windows hỏi quyền, nên OpenOffice chưa được cài. Nhấn Cài đặt tự động lần nữa và chọn “Yes”.', en: 'You pressed “No” when Windows asked for permission, so OpenOffice was not installed. Press Install automatically again and choose “Yes”.' },
    appFailInstall: { vi: 'Chưa cài được OpenOffice. Nhấn nút bên dưới để mở thư mục có tệp cài đặt, nhấn đúp vào tệp rồi làm theo các bước.', en: 'OpenOffice was not installed. Press the button below to open the folder with the installer, double-click the file and follow the steps.' },
    appShowFile: { vi: 'Mở thư mục có tệp cài đặt', en: 'Open the folder with the installer' },
    whoTitle: { vi: 'Ai đang học?', en: 'Who is learning?' },
    whoLede: { vi: 'Nhấn vào tên của bạn. Mỗi người có tiến độ và sổ tài khoản riêng.', en: 'Press your name. Everyone has their own progress and account notebook.' },
    whoNew: { vi: 'Người học mới: gõ tên của bạn', en: 'New learner: type your name' },
    whoNewPh: { vi: 'Ví dụ: Nguyễn Thị Hoa', en: 'For example: Nguyễn Thị Hoa' },
    whoAdd: { vi: 'Bắt đầu', en: 'Start' },
    whoRemove: { vi: 'Xóa', en: 'Remove' },
    whoRemoveConfirm: { vi: 'Xóa {name} khỏi máy này? Tiến độ và sổ tài khoản của người này sẽ mất.', en: 'Remove {name} from this computer? Their progress and account notebook will be lost.' },
    whoNoTrade: { vi: 'Chưa chọn nghề', en: 'No trade yet' },
    switchLearner: { vi: 'Đổi người học', en: 'Switch learner' },
    acctTitle: { vi: 'Sổ tài khoản', en: 'Account notebook' },
    acctLede: { vi: 'Trợ lý giữ địa chỉ Gmail và mật khẩu của {name} trên máy này, để bạn không bị quên. Vẫn ghi vào sổ giấy nữa nhé.', en: 'The coach keeps {name}’s Gmail address and password on this computer so you never forget them. Write them in your paper notebook too.' },
    acctEmail: { vi: 'Địa chỉ Gmail', en: 'Gmail address' },
    acctEmailPh: { vi: 'Ví dụ: hoa.nguyen.may@gmail.com', en: 'For example: hoa.nguyen.may@gmail.com' },
    acctPassword: { vi: 'Mật khẩu', en: 'Password' },
    acctShow: { vi: 'Hiện', en: 'Show' },
    acctHide: { vi: 'Ẩn', en: 'Hide' },
    acctSaved: { vi: 'Đã lưu vào sổ tài khoản', en: 'Saved in your account notebook' },
    acctSaveHere: { vi: 'Ghi vào sổ tài khoản của Trợ lý', en: 'Save it in the coach’s account notebook' },
    acctYours: { vi: 'Gmail của bạn', en: 'Your Gmail' },
    acctOpen: { vi: 'Xem mật khẩu trong sổ tài khoản', en: 'See the password in your account notebook' },
    acctNote: { vi: 'Máy này dùng chung: người học khác cũng có thể mở sổ này. Không ghi mật khẩu ngân hàng ở đây.', en: 'This computer is shared: other learners can open this notebook too. Never keep bank passwords here.' },
    collapseHint: { vi: 'Thu gọn bảng để thấy cả màn hình', en: 'Collapse the panel to see the whole screen' }
  };

  const TRADE_DESC = {
    tailoring: { vi: 'Áo dài, vải, cúc áo', en: 'Áo dài, fabric, buttons' },
    bakery: { vi: 'Bánh sinh nhật, bột mì, bơ', en: 'Birthday cakes, flour, butter' },
    cooking: { vi: 'Cơm trưa, đặt tiệc, nguyên liệu', en: 'Lunch, catering, ingredients' },
    hospitality: { vi: 'Phòng nghỉ, khăn, bữa sáng', en: 'Rooms, towels, breakfast' }
  };

  const I = {
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    arrowR: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
    arrowL: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H5M11 6l-6 6 6 6"/></svg>',
    ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6"/><path d="M20 4L10 14"/><path d="M20 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V5a1 1 0 011-1h5"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>',
    bulb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 00-4 10.5c.8.7 1 1.5 1 2.5h6c0-1 .2-1.8 1-2.5A6 6 0 0012 3z"/></svg>',
    help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 115 0c0 1.5-2.5 2-2.5 4"/><path d="M12 17h.01"/></svg>',
    more: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M5 8h14M5 16h14"/><circle cx="9" cy="8" r="2" fill="currentColor"/><circle cx="15" cy="16" r="2" fill="currentColor"/></svg>',
    expand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7M3 21l7-7"/></svg>',
    collapse: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14h6v6"/><path d="M20 10h-6V4"/><path d="M14 10l7-7M3 21l7-7"/></svg>'
  };

  /* Where to look when the step has no element target (percent of the screen). */
  const REGIONS = {
    'top-right': [88, 9], 'top-left': [10, 9], 'top-center': [45, 12],
    'bottom-left': [7, 92], 'bottom-center': [42, 88], 'center': [40, 45],
    // The Start button sits just below the bottom edge of this window, on the taskbar:
    // left-of-centre on Windows 11 (first icon of the centred row), far left on Windows 10.
    'start-11': [41, 96], 'start-10': [3, 96]
  };
  const START = {
    win11: { vi: 'Nút Start (biểu tượng Windows) ở giữa thanh dưới cùng', en: 'The Start button (Windows logo) is in the middle of the bottom bar' },
    win10: { vi: 'Nút Start (biểu tượng Windows) ở góc trái dưới cùng', en: 'The Start button (Windows logo) is at the bottom left' }
  };
  const FOCUS_MAP = {
    's1:2': { at: 'center', vi: 'Trang web mở trong trình duyệt của trợ lý, bên trái', en: 'The page opens in the coach browser, on the left' },
    's1:11': { at: 'center', vi: 'Hộp thư Gmail nằm trong cửa sổ trình duyệt', en: 'Your Gmail inbox is in the browser window' },
    's2:6': { at: 'start' },
    's2:8': { at: 'top-center', vi: 'Thanh công cụ nằm phía trên cửa sổ Writer', en: 'The toolbar is at the top of Writer' },
    's3:1': { at: 'start' },
    's4:1': { at: 'start' }
  };

  /* Exact in-page targets per step (found by selector or visible text inside the coach browser). */
  const chatBox = { selectors: ['#prompt-textarea', 'textarea', '[contenteditable="true"]'], vi: 'Gõ vào ô này rồi nhấn Enter', en: 'Type here, then press Enter' };
  const googleLogin = { texts: ['log in with google', 'continue with google', 'sign in with google'], vi: 'Nhấn nút Google này', en: 'Press this Google button' };
  const TARGET_MAP = {
    's1:3': { texts: ['for my personal use'], vi: 'Nhấn vào đây', en: 'Click here' },
    's1:4': { selectors: ['input[name="firstName"]', 'input[autocomplete="given-name"]'], vi: 'Nhập tên vào ô này', en: 'Type your name here' },
    's1:5': { texts: ['next'], vi: 'Nhấn Next', en: 'Press Next' },
    's1:6': { texts: ['create your own gmail address', 'next'], vi: 'Chọn một địa chỉ, rồi nhấn Next', en: 'Pick an address, then press Next' },
    's1:7': { texts: ['next'], vi: 'Nhấn Next', en: 'Press Next' },
    's1:8': { texts: ['next'], vi: 'Nhập số điện thoại, rồi nhấn Next', en: 'Type your phone number, then press Next' },
    's1:9': { texts: ['next', 'send sms'], vi: 'Nhấn Next', en: 'Press Next' },
    's1:10': { texts: ['i agree', 'skip'], vi: 'Nhấn Skip hoặc I agree', en: 'Press Skip or I agree' },
    's2:1': { texts: ['download full installation'], vi: 'Nhấn nút tải này', en: 'Press this download button' },
    's5:1': { texts: ['sign up for free', 'sign up'], vi: 'Nhấn Sign up', en: 'Press Sign up' },
    's5:2': { texts: ['continue with google'], vi: 'Nhấn Continue with Google', en: 'Press Continue with Google' },
    's5:3': { texts: ['continue', 'agree'], vi: 'Nhấn Continue', en: 'Press Continue' },
    's5:4': chatBox,
    's5:5': chatBox,
    's5:7': chatBox,
    's5:8': chatBox,
    's6:1': googleLogin,
    's6:2': googleLogin,
    's7:1': { texts: ['sign in'], vi: 'Nếu thấy Sign in, nhấn vào đây', en: 'If you see Sign in, press it' },
    's7:2': chatBox,
    's7:3': { texts: ['download', 'tải xuống'], vi: 'Nhấn nút tải xuống trên ô file', en: 'Press download on the file box' },
    's7:5': chatBox,
    's7:7': chatBox,
    's7:8': { texts: ['file'], selectors: ['#docs-file-menu'], vi: 'File → Download → Microsoft PowerPoint (.pptx)', en: 'File → Download → Microsoft PowerPoint (.pptx)' },
    's6:3': chatBox,
    's6:4': chatBox
  };

  /* Steps that happen on the desktop, not in the browser. */
  function isDesktopStep(sid, idx) {
    return sid === 's3' || sid === 's4' || (sid === 's2' && idx >= 3) || (sid === 's7' && (idx === 4 || idx === 6 || idx === 9));
  }

  const $ = (sel) => document.querySelector(sel);
  const app = $('#app');
  const panel = $('#panel');
  const pane = $('#pane');
  const pageEl = $('#page');
  const startPageUrl = (lang) => new URL('start.html?lang=' + (lang === 'en' ? 'en' : 'vi'), location.href.split('#')[0].split('?')[0]).href;
  const t = (obj) => obj[S.lang] || obj.vi;
  const fill = (obj, vars) => t(obj).replace(/\{(\w+)\}/g, (_m, k) => vars[k]);
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const fold = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');

  /* ---------- learners on this computer ---------- */
  function me() { return S.learners[S.current] || null; }
  function newLearner(name) {
    return { name, track: null, done: {}, finished: [], email: '', password: '' };
  }
  function loadLearner(id) {
    const l = S.learners[id];
    S.current = id;
    S.track = l.track || null;
    S.done = l.done || {};
    S.finished = l.finished || [];
    S.checked = {}; S.opened = {}; S.showPw = false;
  }
  function persist() {
    const l = me();
    if (l) { l.track = S.track; l.done = S.done; l.finished = S.finished; }
    api.saveProgress({ v: 2, lang: S.lang, fs: S.fs, current: S.current, lastActive: S.lastActive, learners: S.learners });
  }

  let toastTimer = null;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 4000);
  }

  function sessionById(id) { return C.sessions.find((s) => s.id === id); }
  function sessionIndex(id) { return C.sessions.findIndex((s) => s.id === id); }
  function stepKey(sid, i) { return sid + ':' + i; }
  function doneCount(sid) { return (S.done[sid] || []).length; }
  function totalStepsDone() { return C.sessions.reduce((n, s) => n + doneCount(s.id), 0); }
  function markStep(sid, i) {
    const arr = S.done[sid] || (S.done[sid] = []);
    if (!arr.includes(i)) arr.push(i);
    persist();
  }
  function firstUnfinished(s) { return s.steps.findIndex((_, i) => !(S.done[s.id] || []).includes(i)); }
  function resumeIndex(s) { const f = firstUnfinished(s); return doneCount(s.id) > 0 && f >= 0 ? f : 0; }
  function currentSession() {
    const next = C.sessions.find((s) => !S.finished.includes(s.id));
    return next || C.sessions[C.sessions.length - 1];
  }
  function trackName(id) { const tr = C.tracks.find((x) => x.id === (id === undefined ? S.track : id)); return tr ? t(tr) : ''; }
  function sessionCtx(sid) { return fill(UI.ctxSession, { n: sessionIndex(sid) + 1, total: C.sessions.length }); }

  /* ---------- staying on track ---------- */
  const RELATED_SITES = { 'chatgpt.com': ['google.com', 'openai.com'], 'deepseek.com': ['google.com', 'chatgpt.com', 'openai.com'], 'openoffice.org': ['sourceforge.net'] };
  function siteOf(url) {
    try { return new URL(url).hostname.split('.').slice(-2).join('.'); } catch (_) { return ''; }
  }
  function expectedUrl(s, st) {
    if (isDesktopStep(s.id, S.step)) return null;
    if (st.link) return st.link.url;
    const first = s.steps.find((x) => x.link);
    return first ? first.link.url : null;
  }
  function isOffTrack() {
    if (S.view !== 'session' || !S.browserUrl.startsWith('https://')) return false;
    const s = sessionById(S.sid);
    const exp = expectedUrl(s, s.steps[S.step]);
    if (!exp) return false;
    const want = siteOf(exp);
    return ![want, ...(RELATED_SITES[want] || [])].includes(siteOf(S.browserUrl));
  }
  function updateOffTrack() {
    const el = $('#offTrack');
    if (!el) return;
    const s = sessionById(S.sid);
    const exp = S.view === 'session' ? expectedUrl(s, s.steps[S.step]) : null;
    const off = isOffTrack();
    el.hidden = !off;
    if (off) $('#offTrackText').textContent = fill(UI.offTrack, { host: siteOf(exp) });
  }
  /* ---------- connection notice ---------- */
  let noticeKind = '';
  function showNotice(kind) {
    noticeKind = kind;
    $('#noticeText').textContent = t(kind === 'offline' ? UI.offline : UI.netError);
    $('#noticeBtn').textContent = t(UI.retry);
    $('#notice').hidden = false;
  }
  function hideNotice() {
    if (!noticeKind) return;
    noticeKind = '';
    $('#notice').hidden = true;
  }
  addEventListener('offline', () => showNotice('offline'));
  addEventListener('online', () => { if (noticeKind === 'offline') hideNotice(); });
  $('#noticeBtn').addEventListener('click', () => {
    if (noticeKind === 'offline') { if (navigator.onLine) hideNotice(); return; }
    pageEl.reload();
  });

  /* ---------- apps the lessons need ---------- */
  function needsOpenOffice(sid) { return sid === 's2' || sid === 's3' || sid === 's4' || sid === 's7'; }
  function appBlock(sid) {
    if (!needsOpenOffice(sid) || S.appDismissed) return '';
    const a = S.app.openoffice;
    if (a.installed === null) return '';
    if (a.installed && !a.justInstalled) return '';
    const meta = '<span class="mono-label">OPENOFFICE · 4.1.17 · 143 MB</span>';
    if (a.installed) {
      const go = sid === 's2' && S.view === 'session' && S.step < 6
        ? `<button class="action-secondary" id="appGoBtn">${esc(fill(UI.appGoStep, { n: 7 }))} ${I.arrowR}</button>` : '';
      return `<div class="app-status">${meta}<p>${esc(t(UI.appDone))}</p>${go}</div>`;
    }
    if (a.state === 'downloading') return `<div class="app-status">${meta}<p id="appProgress">${esc(t(UI.appDownloading))} · ${a.percent}%</p></div>`;
    if (a.state === 'verifying') return `<div class="app-status">${meta}<p>${esc(t(UI.appVerifying))}</p></div>`;
    if (a.state === 'installing') return `<div class="app-status">${meta}<p>${esc(t(UI.appInstalling))}</p></div>`;
    const fail = a.state === 'failed'
      ? `<p>${esc(t(a.reason === 'checksum' ? UI.appFailChecksum : a.reason === 'network' ? UI.appFailNetwork : a.reason === 'cancelled' ? UI.appFailCancelled : UI.appFailInstall))}</p>` : '';
    const showFile = a.state === 'failed' && (a.reason === 'install' || a.reason === 'not-detected')
      ? `<button class="action-secondary" id="appShowBtn">${I.ext} <span>${esc(t(UI.appShowFile))}</span></button>` : '';
    return `<div class="app-status">${meta}
      <p>${esc(t(UI.appMissing))}</p>${fail}${showFile}
      <button class="action-secondary" id="appInstallBtn">${esc(t(UI.appInstall))}</button>
      <button class="text-link" id="appManualBtn">${esc(t(UI.appManual))}</button>
    </div>`;
  }
  function bindAppBlock() {
    const ib = $('#appInstallBtn');
    if (ib) ib.addEventListener('click', () => {
      S.app.openoffice.state = 'downloading';
      S.app.openoffice.percent = 0;
      api.installApp('openoffice');
      rerender();
    });
    const sb = $('#appShowBtn');
    if (sb) sb.addEventListener('click', () => api.showInstaller());
    const mb = $('#appManualBtn');
    if (mb) mb.addEventListener('click', () => { S.appDismissed = true; rerender(); });
    const gb = $('#appGoBtn');
    if (gb) gb.addEventListener('click', () => {
      for (let i = 0; i < 6; i++) markStep('s2', i);
      S.app.openoffice.justInstalled = false;
      openSession('s2', 6);
    });
  }
  api.onAppStatus((s) => {
    const a = S.app[s.id];
    if (!a) return;
    const same = a.state === s.state;
    a.state = s.state;
    a.percent = s.percent || 0;
    a.reason = s.reason || '';
    if (s.state === 'done') { a.installed = true; a.justInstalled = true; }
    if (same && s.state === 'downloading') {
      const p = $('#appProgress');
      if (p) p.textContent = `${t(UI.appDownloading)} · ${a.percent}%`;
      return;
    }
    rerender();
  });

  /* ---------- stage: cursor ring and marker ---------- */
  const halo = $('#halo');
  const beacon = $('#beacon');
  const ring = beacon.querySelector('.beacon-ring');
  const cursorTarget = { x: innerWidth * 0.4, y: innerHeight * 0.45 };
  const cursorPos = { ...cursorTarget };
  let cursorInside = false;
  let cursorSeen = false;
  let lastBeacon = '';

  api.onCursor((p) => {
    cursorTarget.x = p.x; cursorTarget.y = p.y;
    cursorInside = p.inside; cursorSeen = true;
  });

  function overlayLoop() {
    cursorPos.x += (cursorTarget.x - cursorPos.x) * 0.4;
    cursorPos.y += (cursorTarget.y - cursorPos.y) * 0.4;
    halo.style.transform = `translate3d(${cursorPos.x}px, ${cursorPos.y}px, 0)`;
    halo.classList.toggle('on', cursorSeen && !cursorInside);
    requestAnimationFrame(overlayLoop);
  }
  requestAnimationFrame(overlayLoop);

  function showBeacon() {
    const key = stepKey(S.sid, S.step);
    const tgt = S.view === 'session' ? S.targetRect : null;
    const hint = S.view === 'session' ? TARGET_MAP[key] : null;
    let x, y, label;
    if (tgt && hint) {
      x = tgt.x + tgt.w / 2; y = tgt.y + tgt.h / 2; label = t(hint);
    } else {
      let f = S.view === 'session' ? FOCUS_MAP[key] : null;
      if (!f) { beacon.hidden = true; lastBeacon = ''; return; }
      if (f.at === 'start') f = S.win11 ? { at: 'start-11', ...START.win11 } : { at: 'start-10', ...START.win10 };
      const [px, py] = REGIONS[f.at];
      x = innerWidth * px / 100; y = innerHeight * py / 100; label = t(f);
    }
    beacon.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    const lbl = $('#beaconLabel');
    lbl.textContent = label;
    if (x > innerWidth * 0.62) { lbl.style.left = 'auto'; lbl.style.right = '32px'; }
    else { lbl.style.right = 'auto'; lbl.style.left = '32px'; }
    beacon.hidden = false;
    const sig = `${key}|${Math.round(x / 6)}|${Math.round(y / 6)}`;
    if (sig !== lastBeacon) {
      lastBeacon = sig;
      ring.classList.remove('land');
      void ring.offsetWidth;
      ring.classList.add('land');
    }
  }
  addEventListener('resize', showBeacon);
  api.onTargetRect((r) => { S.targetRect = r; showBeacon(); });
  api.onDownload((d) => {
    if (d.state === 'completed') toast(`${t(UI.downloaded)}: ${d.name} (${t(UI.inDownloads)})`);
  });

  /* ---------- panel and pane geometry: cursor ring + click-through ---------- */
  function rectOf(el) { const r = el.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; }
  function sendRects() {
    api.setPanelRect(S.coachHidden ? null : rectOf(panel));
    api.setPaneRect(S.paneVisible ? rectOf(pane) : null);
  }
  function reportRect() { sendRects(); }
  new ResizeObserver(sendRects).observe(panel);
  new ResizeObserver(sendRects).observe(pane);
  addEventListener('resize', sendRects);

  /* The browser pane lives in the same window as the coach. Desktop steps hide it in place so
     the desktop shows through; nothing is minimized or sent to the taskbar. */
  function setPaneVisible(v) {
    v = !!v;
    if (S.paneVisible === v) return;
    S.paneVisible = v;
    document.body.classList.toggle('pane-hidden', !v);
    if (!v) toast(t(UI.browserHidden));
    sendRects();
  }
  /* Hide the coach panel: the browser pane takes the whole window. Ctrl+Alt+H or the toolbar button brings it back. */
  function setCoachHidden(v) {
    v = !!v;
    S.coachHidden = v;
    document.body.classList.toggle('coach-hidden', v);
    $('#coachBtn').textContent = t(v ? UI.tbShowCoach : UI.tbHideCoach);
    setMenu(false);
    sendRects();
  }
  api.onToggleCoach(() => setCoachHidden(!S.coachHidden));

  const menu = $('#menu');
  const menuBtn = $('#menuBtn');
  function setMenu(open) {
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      const first = menu.querySelector('button');
      if (first) first.focus();
    }
  }
  menuBtn.addEventListener('click', () => setMenu(menu.hidden));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) { setMenu(false); menuBtn.focus(); }
  });
  document.addEventListener('click', (e) => {
    // contains(): a click on the icon inside the button must not close the menu it just opened.
    if (!menu.hidden && !menu.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false);
  });

  function setCollapsed(v) {
    S.collapsed = v;
    panel.classList.toggle('collapsed', v);
    $('#miniRow').hidden = !v;
    $('#collapseBtn').innerHTML = v ? I.expand : I.collapse;
    $('#collapseBtn').setAttribute('aria-label', t(v ? UI.expand : UI.collapse));
    updateMini();
    reportRect();
  }

  function updateMini() {
    const miniStep = $('#miniStep'), miniNext = $('#miniNext');
    if (S.view === 'session') {
      const s = sessionById(S.sid);
      const st = s.steps[S.step];
      miniStep.textContent = `${t(UI.step)} ${S.step + 1} / ${s.steps.length} · ${t(st.t)}`;
      miniNext.hidden = false;
      miniNext.innerHTML = `${esc(S.step === s.steps.length - 1 ? t(UI.finish) : t(UI.next))} ${I.arrowR}`;
      miniNext.disabled = !!st.check && !S.checked[stepKey(S.sid, S.step)];
    } else {
      miniStep.textContent = t(UI.brand);
      miniNext.hidden = true;
    }
  }

  function setCtx(text) { $('#ctxLine').textContent = text; }
  function afterRender() {
    app.scrollTop = 0;
    showBeacon();
    updateMini();
  }

  /* ---------------- HOME ---------------- */
  function renderHome() {
    S.view = 'home';
    api.setTarget(null);
    setPaneVisible(true);
    if (!me()) return renderWho();
    if (!S.track) return renderTradeChooser();

    const cur = currentSession();
    const allDone = S.finished.length === C.sessions.length;
    const stops = C.sessions.map((s) => {
      const finished = S.finished.includes(s.id);
      const isCurrent = s.id === cur.id && !allDone;
      const dc = doneCount(s.id);
      const total = s.steps.length;
      const status = finished ? t(UI.statusDone) : dc > 0 ? `${dc}/${total} ${t(UI.stepsWord)}` : t(UI.statusNew);
      const cls = finished ? 'done' : isCurrent ? 'current' : '';
      return `<li><button class="stop ${cls}" data-session="${s.id}">
        <span class="stop-dot"></span>
        <span class="stop-name">${esc(t(s.title))}</span>
        <span class="stop-meta">${s.minutes} ${t(UI.min)} · ${status}</span>
      </button></li>`;
    }).join('');

    const n = sessionIndex(cur.id) + 1;
    app.innerHTML = `
      <div class="view">
        <button class="text-link who-back" id="whoBack">${I.arrowL} ${esc(t(UI.switchLearner))}</button>
        <div class="hero-num"><span class="num">${n}</span><span class="num-unit">/ ${C.sessions.length}</span></div>
        <p class="hero-sentence">${esc(t(cur.sub))}</p>
        <ol class="path">${stops}</ol>
        <div class="stats">
          <div><span class="stat-label">${esc(t(UI.statDone))}</span><span class="stat-value">${S.finished.length}</span></div>
          <div><span class="stat-label">${esc(t(UI.statSteps))}</span><span class="stat-value">${totalStepsDone()}</span></div>
          <div><span class="stat-label">${esc(t(UI.statLength))}</span><span class="stat-value">${cur.minutes} ${t(UI.min)}</span></div>
        </div>
        <div class="home-actions">
          <button class="btn-primary" id="goBtn">${allDone ? esc(t(UI.reviewFirst)) : esc(fill(UI.continueSession, { n }))} ${I.arrowR}</button>
          <button class="text-link" id="acctBtn">${esc(t(UI.acctTitle))}</button>
          <button class="text-link" id="restartBtn">${esc(t(UI.startOver))}</button>
          <button class="text-link" id="tradeBtn">${esc(t(UI.changeTrade))}</button>
          <button class="text-link" id="switchBtn">${esc(t(UI.switchLearner))}</button>
          <button class="text-link" id="resetBtn">${esc(t(UI.reset))}</button>
        </div>
      </div>`;
    setCtx([me() && me().name, trackName()].filter(Boolean).join(' · '));
    afterRender();

    app.querySelectorAll('[data-session]').forEach((b) => b.addEventListener('click', () => openOverview(b.dataset.session)));
    $('#whoBack').addEventListener('click', renderWho);
    $('#goBtn').addEventListener('click', () => openOverview(allDone ? C.sessions[0].id : cur.id));
    $('#restartBtn').addEventListener('click', () => openSession(C.sessions[0].id, 0));
    $('#acctBtn').addEventListener('click', renderAccount);
    $('#switchBtn').addEventListener('click', renderWho);
    $('#tradeBtn').addEventListener('click', () => { S.track = null; persist(); renderHome(); });
    $('#resetBtn').addEventListener('click', () => {
      if (window.confirm(t(UI.resetConfirm))) {
        S.done = {}; S.finished = []; S.checked = {}; S.opened = {};
        persist();
        renderHome();
      }
    });
  }

  function renderTradeChooser() {
    setPaneVisible(true);
    const rows = C.tracks.map((tr) => `
      <li><button class="trade" data-track="${tr.id}">
        <span class="trade-name">${esc(t(tr))}</span>
        <span class="trade-desc">${esc(t(TRADE_DESC[tr.id]))}</span>
      </button></li>`).join('');
    app.innerHTML = `
      <div class="view">
        <button class="text-link who-back" id="whoBack">${I.arrowL} ${esc(t(UI.switchLearner))}</button>
        <h1 class="hero-title">${esc(t(UI.chooseTrade))}</h1>
        <p class="hero-lede">${esc(t(UI.chooseTradeLede))}</p>
        <ul class="trade-list">${rows}</ul>
      </div>`;
    setCtx(t(UI.ctxChoose));
    afterRender();
    $('#whoBack').addEventListener('click', renderWho);
    app.querySelectorAll('[data-track]').forEach((b) => b.addEventListener('click', () => {
      S.track = b.dataset.track;
      persist();
      renderHome();
    }));
  }

  /* ---------------- SESSION OVERVIEW ---------------- */
  function openOverview(sid) {
    S.view = 'overview';
    S.sid = sid;
    api.setTarget(null);
    setPaneVisible(true);
    const s = sessionById(sid);
    const n = sessionIndex(sid) + 1;
    const dc = doneCount(sid);
    const total = s.steps.length;
    const startAt = resumeIndex(s);
    const startLabel = dc > 0 && firstUnfinished(s) >= 0 ? fill(UI.resumeFrom, { n: startAt + 1 }) : fill(UI.startSession, { n });
    const meta = `${total} ${t(UI.stepsWord)} · ${s.minutes} ${t(UI.min)}` + (dc > 0 ? ` · ${fill(UI.stepsDone, { n: `${dc}/${total}` })}` : '');
    const needs = s.needs ? t(s.needs) : [];
    app.innerHTML = `
      <div class="view">
        <div class="hero-num"><span class="num">${n}</span><span class="num-unit">/ ${C.sessions.length}</span></div>
        <h1 class="step-title">${esc(t(s.title))}</h1>
        <p class="hero-sentence">${esc(t(s.sub))}</p>
        <p class="meta-row">${esc(meta)}</p>
        <h2 class="mono-label section-label">${esc(t(UI.willDo))}</h2>
        <ul class="can-do">${t(s.outcomes).map((o) => `<li>${I.check}<span>${esc(o)}</span></li>`).join('')}</ul>
        ${needs.length ? `<h2 class="mono-label section-label">${esc(t(UI.needs))}</h2>
        <ul class="plain-list">${needs.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
        ${appBlock(sid)}
        <div class="home-actions">
          <button class="btn-primary" id="startBtn">${esc(startLabel)} ${I.arrowR}</button>
          <button class="text-link" id="stepsBtn">${esc(fill(UI.viewSteps, { n: total }))}</button>
          ${dc > 0 ? `<button class="text-link" id="restartSessionBtn">${esc(t(UI.restartSession))}</button>` : ''}
          <button class="text-link" id="homeLink">${I.arrowL} ${esc(t(UI.backHome))}</button>
        </div>
      </div>`;
    setCtx(sessionCtx(sid));
    afterRender();
    $('#startBtn').addEventListener('click', () => openSession(sid, startAt));
    $('#stepsBtn').addEventListener('click', renderSteps);
    const rs = $('#restartSessionBtn');
    if (rs) rs.addEventListener('click', () => openSession(sid, 0));
    $('#homeLink').addEventListener('click', renderHome);
    bindAppBlock();
  }

  /* ---------------- STEP LIST ---------------- */
  function renderSteps() {
    S.view = 'steps';
    api.setTarget(null);
    setPaneVisible(true);
    const s = sessionById(S.sid);
    const n = sessionIndex(s.id) + 1;
    const rows = s.steps.map((st, i) => {
      const isDone = (S.done[s.id] || []).includes(i);
      const meta = isDone ? t(UI.statusDone) : '';
      return `<li><button class="stop ${isDone ? 'done' : ''}" data-step="${i}">
        <span class="step-num">${i + 1}</span>
        <span class="stop-name">${esc(t(st.t))}</span>
        ${meta ? `<span class="stop-meta">${esc(meta)}</span>` : ''}
      </button></li>`;
    }).join('');
    app.innerHTML = `
      <div class="view">
        <h1 class="step-title">${esc(fill(UI.stepsTitle, { n }))}</h1>
        <p class="meta-row">${s.steps.length} ${esc(t(UI.stepsWord))} · ${esc(fill(UI.stepsDone, { n: `${doneCount(s.id)}/${s.steps.length}` }))}</p>
        <ol class="path step-list">${rows}</ol>
        <div class="home-actions">
          <button class="text-link" id="backOverview">${I.arrowL} ${esc(t(UI.prev))}</button>
        </div>
      </div>`;
    setCtx(sessionCtx(s.id));
    afterRender();
    app.querySelectorAll('[data-step]').forEach((b) => b.addEventListener('click', () => openSession(s.id, Number(b.dataset.step))));
    $('#backOverview').addEventListener('click', () => openOverview(s.id));
  }

  /* ---------------- GLOSSARY ---------------- */
  function renderGlossary() {
    S.view = 'glossary';
    api.setTarget(null);
    setPaneVisible(true);
    app.innerHTML = `
      <div class="view">
        <h1 class="hero-title">${esc(t(UI.glossaryTitle))}</h1>
        <p class="hero-lede">${esc(t(UI.glossaryLede))}</p>
        <div class="filter">
          <label class="mono-label" for="gf">${esc(t(UI.glossaryFilter))}</label>
          <input id="gf" type="text" placeholder="${esc(t(UI.glossaryPh))}" autocomplete="off" spellcheck="false" />
        </div>
        <p class="meta-row" id="gcount"></p>
        <dl class="glossary" id="glist"></dl>
        <p class="hero-lede" id="gempty" hidden>${esc(t(UI.glossaryEmpty))}</p>
        <div class="home-actions">
          <button class="text-link" id="homeLink">${I.arrowL} ${esc(t(UI.backHome))}</button>
        </div>
      </div>`;
    setCtx(t(UI.glossaryTitle));
    afterRender();

    const input = $('#gf');
    const list = $('#glist');
    const count = $('#gcount');
    const empty = $('#gempty');
    function draw() {
      const q = fold(S.gfilter.trim());
      const items = G.filter((g) => !q || fold(`${g.vi} ${g.en} ${g.dvi} ${g.den}`).includes(q));
      list.innerHTML = items.map((g) => {
        const main = S.lang === 'en' ? g.en : g.vi;
        const other = S.lang === 'en' ? g.vi : g.en;
        const def = S.lang === 'en' ? g.den : g.dvi;
        return `<div class="term"><dt>${esc(main)} <span class="term-other">${esc(other)}</span></dt><dd>${esc(def)}</dd></div>`;
      }).join('');
      count.textContent = fill(UI.glossaryCount, { n: items.length });
      empty.hidden = items.length > 0;
    }
    input.value = S.gfilter;
    input.addEventListener('input', () => { S.gfilter = input.value; draw(); });
    draw();
    $('#homeLink').addEventListener('click', renderHome);
  }

  /* ---------------- SESSION ---------------- */
  function openSession(sid, step) {
    S.view = 'session';
    S.sid = sid;
    S.step = step;
    renderStep();
  }

  function renderStep() {
    const s = sessionById(S.sid);
    const st = s.steps[S.step];
    const total = s.steps.length;
    const key = stepKey(S.sid, S.step);
    const isLast = S.step === total - 1;
    const checked = !!S.checked[key];
    const nextDisabled = st.check && !checked;
    const exp = expectedUrl(s, st);

    const body = t(st.b).map((p) => `<p>${p}</p>`).join('');

    let example = '';
    if (st.ex && S.track && st.ex[S.track]) {
      example = `<div class="example"><span class="mono-label">${esc(t(UI.example))} · ${esc(trackName())}</span><ul>${t(st.ex[S.track]).map((l) => `<li>${esc(l)}</li>`).join('')}</ul></div>`;
    }

    let link = '';
    if (st.link) {
      const opened = !!S.opened[key];
      link = `<div class="link-block">
        <button class="action-secondary" id="linkBtn">${opened ? I.check : I.ext} <span>${esc(opened ? t(UI.openedLink) : t(st.link))}</span></button>
        <button class="text-link" id="altLink">${esc(t(UI.altLink))}</button>
        <button class="text-link" id="reopenLink" ${opened ? '' : 'hidden'}>${esc(t(UI.reopenPage))}</button>
        <p class="link-error" id="linkError" role="alert" hidden>${esc(t(UI.linkError))}</p>
      </div>`;
    }

    let tip = '';
    if (st.tip) {
      tip = `<details class="tip"><summary>${I.bulb} ${esc(t(UI.tip))}</summary><p>${esc(t(st.tip))}</p></details>`;
    }

    let prompt = '';
    if (st.prompts && S.track && st.prompts[S.track]) {
      prompt = `<div class="prompt">
        <span class="mono-label">${esc(t(UI.promptLabel))}</span>
        <p class="prompt-text">${esc(st.prompts[S.track])}</p>
        <button class="action-secondary" id="copyBtn">${I.copy} <span>${esc(t(UI.copy))}</span></button>
      </div>`;
    }

    let acct = '';
    if (st.save && me()) {
      const isPw = st.save === 'password';
      const val = me()[st.save] || '';
      acct = `<div class="acct-field">
        <label class="mono-label" for="acctInput">${esc(t(UI.acctSaveHere))}</label>
        <div class="acct-row">
          <input id="acctInput" type="${isPw && !S.showPw ? 'password' : 'text'}" value="${esc(val)}" autocomplete="off" spellcheck="false" placeholder="${esc(isPw ? '' : t(UI.acctEmailPh))}" />
          ${isPw ? `<button class="action-secondary" id="acctShow">${esc(t(S.showPw ? UI.acctHide : UI.acctShow))}</button>` : ''}
        </div>
        <p class="acct-saved" id="acctSaved" ${val ? '' : 'hidden'}>${I.check} ${esc(t(UI.acctSaved))}</p>
      </div>`;
    } else if (st.acct && me() && me().email) {
      acct = `<div class="acct-field">
        <span class="mono-label">${esc(t(UI.acctYours))}</span>
        <p class="acct-email">${esc(me().email)}</p>
        <button class="text-link" id="acctLink">${esc(t(UI.acctOpen))}</button>
      </div>`;
    }

    const narrow = innerWidth < 1700 && isDesktopStep(S.sid, S.step);
    const collapseHint = narrow ? `<button class="action-secondary" id="collapseHintBtn">${I.collapse} <span>${esc(t(UI.collapseHint))}</span></button>` : '';

    let check = '';
    if (st.check) {
      check = `<label class="check"><input type="checkbox" id="checkBox" ${checked ? 'checked' : ''}><span>${esc(t(st.check))}</span></label>`;
    }

    app.innerHTML = `
      <div class="view">
        <div class="step-head">
          <div class="hero-num"><span class="num">${S.step + 1}</span><span class="num-unit">/ ${total}</span></div>
          <h1 class="step-title">${esc(t(st.t))}</h1>
        </div>
        <div class="step-body">${body}</div>
        ${collapseHint}
        <div class="hint" id="offTrack" role="status" hidden>
          <p id="offTrackText"></p>
          <button class="action-secondary" id="reopenBtn">${I.ext} <span>${esc(t(UI.reopenPage))}</span></button>
        </div>
        ${appBlock(S.sid)}
        ${example}${link}${acct}${prompt}${tip}${check}
        <div class="nav-row">
          <button class="text-link" id="prevBtn">${I.arrowL} ${esc(t(UI.prev))}</button>
          <button class="btn-primary" id="nextBtn" ${nextDisabled ? 'disabled' : ''}>${esc(isLast ? t(UI.finish) : t(UI.next))} ${I.arrowR}</button>
        </div>
        <div class="sub-nav">
          <button class="text-link" id="stepsLink">${esc(fill(UI.viewSteps, { n: total }))}</button>
        </div>
        <details class="tip">
          <summary>${I.help} ${esc(t(UI.stuck))}</summary>
          <ul class="plain-list">
            <li>${esc(t(UI.stuck1))}</li>
            <li>${esc(t(UI.stuck2))}</li>
            <li>${esc(t(UI.stuck3))}</li>
            <li>${esc(t(UI.stuck4))}</li>
            <li>${esc(t(UI.stuck5))}</li>
          </ul>
          ${exp ? `<button class="action-secondary" id="stuckReopen">${I.ext} <span>${esc(t(UI.reopenPage))}</span></button>` : ''}
          <button class="text-link" id="stuckGlossary">${esc(t(UI.menuGlossary))}</button>
        </details>
      </div>`;
    setCtx(sessionCtx(S.sid));
    const tgt = TARGET_MAP[key];
    S.targetRect = null;
    api.setTarget(tgt ? { ...tgt, key } : null);
    setPaneVisible(!isDesktopStep(S.sid, S.step));
    afterRender();

    $('#prevBtn').addEventListener('click', () => {
      if (S.step > 0) { S.step--; renderStep(); } else openOverview(S.sid);
    });

    const linkBtn = $('#linkBtn');
    if (linkBtn) {
      linkBtn.addEventListener('click', async () => {
        const ok = await api.openInCoach(st.link.url);
        if (!ok) { $('#linkError').hidden = false; return; }
        setPaneVisible(true);
        S.opened[key] = true;
        linkBtn.innerHTML = `${I.check} <span>${esc(t(UI.openedLink))}</span>`;
      });
      $('#altLink').addEventListener('click', () => api.openExternal(st.link.url));
      $('#reopenLink').addEventListener('click', () => api.openInCoach(st.link.url));
    }

    const copyBtn = $('#copyBtn');
    if (copyBtn) copyBtn.addEventListener('click', () => {
      const ta = document.createElement('textarea');
      ta.value = st.prompts[S.track];
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (_) { /* noop */ }
      document.body.removeChild(ta);
      copyBtn.innerHTML = `${I.check} <span>${esc(t(UI.copied))}</span>`;
      setTimeout(() => { copyBtn.innerHTML = `${I.copy} <span>${esc(t(UI.copy))}</span>`; }, 2000);
    });

    const acctInput = $('#acctInput');
    if (acctInput) {
      acctInput.addEventListener('input', () => {
        me()[st.save] = acctInput.value.trim();
        persist();
        $('#acctSaved').hidden = !acctInput.value.trim();
      });
      const show = $('#acctShow');
      if (show) show.addEventListener('click', () => {
        S.showPw = !S.showPw;
        acctInput.type = S.showPw ? 'text' : 'password';
        show.textContent = t(S.showPw ? UI.acctHide : UI.acctShow);
      });
    }
    const acctLink = $('#acctLink');
    if (acctLink) acctLink.addEventListener('click', renderAccount);
    const chb = $('#collapseHintBtn');
    if (chb) chb.addEventListener('click', () => setCollapsed(true));

    const checkBox = $('#checkBox');
    if (checkBox) checkBox.addEventListener('change', () => {
      S.checked[key] = checkBox.checked;
      $('#nextBtn').disabled = !checkBox.checked;
      updateMini();
    });

    $('#nextBtn').addEventListener('click', () => {
      markStep(S.sid, S.step);
      if (isLast) {
        if (!S.finished.includes(S.sid)) S.finished.push(S.sid);
        persist();
        renderComplete();
      } else {
        S.step++;
        renderStep();
      }
    });
    $('#stepsLink').addEventListener('click', renderSteps);
    $('#stuckGlossary').addEventListener('click', renderGlossary);
    if (exp) $('#stuckReopen').addEventListener('click', () => api.openInCoach(exp));
    $('#reopenBtn').addEventListener('click', () => { if (exp) api.openInCoach(exp); });
    updateOffTrack();
    bindAppBlock();
  }

  /* ---------------- WHO IS LEARNING ---------------- */
  function renderWho() {
    S.view = 'who';
    api.setTarget(null);
    setPaneVisible(true);
    if (S.collapsed) setCollapsed(false);
    const ids = Object.keys(S.learners);
    const rows = ids.map((id) => {
      const l = S.learners[id];
      const meta = [l.track ? trackName(l.track) : t(UI.whoNoTrade), `${(l.finished || []).length}/${C.sessions.length}`].join(' · ');
      return `<li class="who-row">
        <button class="trade" data-who="${esc(id)}">
          <span class="trade-name">${esc(l.name)}</span>
          <span class="trade-desc">${esc(meta)}</span>
        </button>
        <button class="text-link" data-remove="${esc(id)}">${esc(t(UI.whoRemove))}</button>
      </li>`;
    }).join('');
    app.innerHTML = `
      <div class="view">
        <h1 class="hero-title">${esc(t(UI.whoTitle))}</h1>
        <p class="hero-lede">${esc(t(UI.whoLede))}</p>
        ${ids.length ? `<ul class="trade-list">${rows}</ul>` : ''}
        <form class="filter" id="whoForm">
          <label class="mono-label" for="whoName">${esc(t(UI.whoNew))}</label>
          <div class="acct-row">
            <input id="whoName" type="text" autocomplete="off" spellcheck="false" maxlength="40" placeholder="${esc(t(UI.whoNewPh))}" />
            <button class="btn-primary" type="submit">${esc(t(UI.whoAdd))} ${I.arrowR}</button>
          </div>
        </form>
      </div>`;
    setCtx(t(UI.brand));
    afterRender();
    app.querySelectorAll('[data-who]').forEach((b) => b.addEventListener('click', () => pickLearner(b.dataset.who)));
    app.querySelectorAll('[data-remove]').forEach((b) => b.addEventListener('click', () => {
      const id = b.dataset.remove;
      if (!window.confirm(fill(UI.whoRemoveConfirm, { name: S.learners[id].name }))) return;
      delete S.learners[id];
      if (S.current === id) S.current = null;
      persist();
      renderWho();
    }));
    $('#whoForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#whoName').value.trim();
      if (!name) { $('#whoName').focus(); return; }
      const id = 'l' + Date.now().toString(36);
      S.learners[id] = newLearner(name);
      pickLearner(id);
    });
  }

  async function pickLearner(id) {
    // Someone else used the coach browser last: sign them out of Gmail, ChatGPT and DeepSeek
    // so the new learner does not land in the previous learner's accounts.
    if (S.lastActive && S.lastActive !== id) {
      await api.signOutWeb();
      pageLoad(startPageUrl(S.lang));
    }
    S.lastActive = id;
    loadLearner(id);
    persist();
    renderHome();
  }

  /* ---------------- ACCOUNT NOTEBOOK ---------------- */
  function renderAccount() {
    const l = me();
    if (!l) return renderWho();
    const back = S.view === 'session' ? { sid: S.sid, step: S.step } : null;
    S.view = 'account';
    api.setTarget(null);
    setPaneVisible(true);
    app.innerHTML = `
      <div class="view">
        <h1 class="hero-title">${esc(t(UI.acctTitle))}</h1>
        <p class="hero-lede">${esc(fill(UI.acctLede, { name: l.name }))}</p>
        <div class="acct-field">
          <label class="mono-label" for="acctEmail">${esc(t(UI.acctEmail))}</label>
          <input id="acctEmail" type="text" value="${esc(l.email || '')}" autocomplete="off" spellcheck="false" placeholder="${esc(t(UI.acctEmailPh))}" />
        </div>
        <div class="acct-field">
          <label class="mono-label" for="acctPw">${esc(t(UI.acctPassword))}</label>
          <div class="acct-row">
            <input id="acctPw" type="${S.showPw ? 'text' : 'password'}" value="${esc(l.password || '')}" autocomplete="off" spellcheck="false" />
            <button class="action-secondary" id="acctShow">${esc(t(S.showPw ? UI.acctHide : UI.acctShow))}</button>
          </div>
        </div>
        <p class="acct-saved" id="acctSaved" hidden>${I.check} ${esc(t(UI.acctSaved))}</p>
        <p class="hero-lede">${esc(t(UI.acctNote))}</p>
        <div class="home-actions">
          <button class="text-link" id="acctBack">${I.arrowL} ${esc(back ? t(UI.prev) : t(UI.backHome))}</button>
        </div>
      </div>`;
    setCtx(l.name);
    afterRender();
    const save = () => {
      l.email = $('#acctEmail').value.trim();
      l.password = $('#acctPw').value.trim();
      persist();
      $('#acctSaved').hidden = false;
    };
    $('#acctEmail').addEventListener('input', save);
    $('#acctPw').addEventListener('input', save);
    $('#acctShow').addEventListener('click', () => {
      S.showPw = !S.showPw;
      $('#acctPw').type = S.showPw ? 'text' : 'password';
      $('#acctShow').textContent = t(S.showPw ? UI.acctHide : UI.acctShow);
    });
    $('#acctBack').addEventListener('click', () => (back ? openSession(back.sid, back.step) : renderHome()));
  }

  /* ---------------- COMPLETE ---------------- */
  function renderComplete() {
    S.view = 'complete';
    api.setTarget(null);
    setPaneVisible(true);
    const s = sessionById(S.sid);
    const n = sessionIndex(s.id) + 1;
    const next = C.sessions[n];
    app.innerHTML = `
      <div class="view complete">
        <div class="done-mark">${I.check}</div>
        <h1 class="step-title">${esc(fill(UI.doneTitle, { n }))}</h1>
        <p class="hero-lede">${esc(t(UI.learned))}</p>
        <ul class="can-do">${t(s.outcomes).map((o) => `<li>${I.check}<span>${esc(o)}</span></li>`).join('')}</ul>
        <div class="home-actions">
          ${next ? `<button class="btn-primary" id="nextSessionBtn">${esc(fill(UI.nextSession, { n: n + 1 }))}: ${esc(t(next.title))} ${I.arrowR}</button>` : ''}
          <button class="text-link" id="homeBtn">${I.arrowL} ${esc(t(UI.backHome))}</button>
        </div>
      </div>`;
    setCtx(sessionCtx(s.id));
    afterRender();
    $('#homeBtn').addEventListener('click', renderHome);
    const nb = $('#nextSessionBtn');
    if (nb) nb.addEventListener('click', () => openOverview(next.id));
  }

  /* ---------------- chrome ---------------- */
  function applyLang() {
    document.documentElement.lang = S.lang;
    document.title = t(UI.brand);
    document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === S.lang ? 'true' : 'false'));
    $('#langSeg').setAttribute('aria-label', t(UI.langGroup));
    menuBtn.setAttribute('aria-label', t(UI.menuOptions));
    $('#menuFontLabel').textContent = t(UI.menuFont);
    $('#glossaryItem').textContent = t(UI.menuGlossary);
    $('#acctItem').textContent = t(UI.acctTitle);
    $('#switchItem').textContent = t(UI.switchLearner);
    $('#collapseBtn').setAttribute('aria-label', t(S.collapsed ? UI.expand : UI.collapse));
    $('#hideItem').textContent = t(UI.menuHide);
    $('#quitItem').textContent = t(UI.menuQuit);
    quitArmed = false;
    if (noticeKind) showNotice(noticeKind);
    $('#miniExpand').setAttribute('aria-label', t(UI.miniExpand));
    $('#tbBack').setAttribute('aria-label', t(UI.tbBack));
    $('#tbFwd').setAttribute('aria-label', t(UI.tbFwd));
    $('#tbReload').setAttribute('aria-label', t(UI.tbReload));
    $('#tbHome').textContent = t(UI.tbHome);
    $('#tbExt').textContent = t(UI.tbExt);
    $('#coachBtn').textContent = t(S.coachHidden ? UI.tbShowCoach : UI.tbHideCoach);
    $('#tbQ').setAttribute('aria-label', t(UI.tbSearch));
    $('#tbQ').placeholder = t(UI.tbSearchPh);
    api.setLang(S.lang);
  }
  function applyFont() { document.documentElement.style.setProperty('--fs', S.fs); }
  function rerender() {
    applyLang();
    if (S.view === 'home') renderHome();
    else if (S.view === 'overview') openOverview(S.sid);
    else if (S.view === 'steps') renderSteps();
    else if (S.view === 'session') renderStep();
    else if (S.view === 'glossary') renderGlossary();
    else if (S.view === 'who') renderWho();
    else if (S.view === 'account') renderAccount();
    else renderComplete();
  }

  menuBtn.innerHTML = I.more;
  $('#collapseBtn').innerHTML = I.collapse;
  $('#collapseBtn').addEventListener('click', () => setCollapsed(!S.collapsed));
  $('#miniExpand').innerHTML = I.expand;
  $('#miniNext').addEventListener('click', () => {
    const nb = $('#nextBtn');
    if (nb && !nb.disabled) nb.click();
  });
  $('#miniExpand').addEventListener('click', () => setCollapsed(false));

  document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => {
    if (S.lang === b.dataset.lang) return;
    S.lang = b.dataset.lang;
    persist();
    rerender();
  }));
  $('#fontDown').addEventListener('click', () => { S.fs = Math.max(0.9, +(S.fs - 0.1).toFixed(2)); applyFont(); persist(); });
  $('#fontUp').addEventListener('click', () => { S.fs = Math.min(1.4, +(S.fs + 0.1).toFixed(2)); applyFont(); persist(); });
  $('#glossaryItem').addEventListener('click', () => { setMenu(false); renderGlossary(); });
  $('#acctItem').addEventListener('click', () => { setMenu(false); renderAccount(); });
  $('#switchItem').addEventListener('click', () => { setMenu(false); renderWho(); });
  $('#hideItem').addEventListener('click', () => { setMenu(false); setCoachHidden(true); });

  /* ---------------- browser pane: toolbar + <webview> in the same page ---------------- */
  const pageLoad = (url) => { try { pageEl.loadURL(url); } catch (_) { /* webview not attached yet */ } };
  function syncNav() {
    try {
      $('#tbBack').disabled = !pageEl.canGoBack();
      $('#tbFwd').disabled = !pageEl.canGoForward();
    } catch (_) { /* webview not attached yet */ }
    let u = '';
    try { u = pageEl.getURL() || ''; } catch (_) { /* not attached */ }
    const q = $('#tbQ');
    if (document.activeElement !== q) q.value = u.startsWith('https://') ? u : '';
    S.browserUrl = u;
    updateOffTrack();
  }
  $('#tbBack').addEventListener('click', () => pageEl.goBack());
  $('#tbFwd').addEventListener('click', () => pageEl.goForward());
  $('#tbReload').addEventListener('click', () => pageEl.reload());
  $('#tbHome').addEventListener('click', () => pageLoad(startPageUrl(S.lang)));
  $('#tbExt').addEventListener('click', () => {
    const u = pageEl.getURL();
    if (u && u.startsWith('https://')) api.openExternal(u);
  });
  $('#coachBtn').addEventListener('click', () => setCoachHidden(!S.coachHidden));
  $('#tbSearchForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const v = $('#tbQ').value.trim();
    if (!v) return;
    if (/^https:\/\//i.test(v)) pageLoad(v);
    else pageLoad('https://www.google.com/search?q=' + encodeURIComponent(v));
  });
  pageEl.addEventListener('did-navigate', syncNav);
  pageEl.addEventListener('did-navigate-in-page', syncNav);
  pageEl.addEventListener('did-finish-load', () => { syncNav(); if (noticeKind === 'net') hideNotice(); });
  pageEl.addEventListener('did-fail-load', (e) => { if (e.isMainFrame && e.errorCode !== -3) showNotice(navigator.onLine ? 'net' : 'offline'); });
  let quitArmed = false;
  let quitTimer = null;
  $('#quitItem').addEventListener('click', () => {
    if (quitArmed) { clearTimeout(quitTimer); api.close(); return; }
    quitArmed = true;
    $('#quitItem').textContent = t(UI.quitConfirm);
    quitTimer = setTimeout(() => { quitArmed = false; $('#quitItem').textContent = t(UI.menuQuit); }, 4000);
  });

  /* ---------------- boot ---------------- */
  async function boot() {
    const saved = await api.loadProgress();
    if (saved) {
      S.lang = saved.lang === 'en' ? 'en' : 'vi';
      S.fs = saved.fs || 1;
      if (saved.v === 2 && saved.learners) {
        S.learners = saved.learners;
        S.lastActive = saved.lastActive || null;
      } else if (saved.track || (saved.finished && saved.finished.length)) {
        const l = newLearner(S.lang === 'en' ? 'Learner 1' : 'Học viên 1');
        l.track = saved.track || null; l.done = saved.done || {}; l.finished = saved.finished || [];
        S.learners = { l1: l };
        S.lastActive = 'l1';
      }
    }
    pageEl.src = startPageUrl(S.lang);
    applyLang();
    applyFont();
    api.sysInfo().then((info) => { S.win11 = !!(info && info.win11); showBeacon(); }).catch(() => {});
    api.checkApp('openoffice').then((v) => {
      S.app.openoffice.installed = !!v;
      rerender();
    });

    if (location.search.includes('shot=1')) {
      if (api.onShotClean) api.onShotClean(() => document.body.classList.add('shot-clean'));
      cursorSeen = true;
      if (location.search.includes('collapse=1')) setCollapsed(true);
    }

    const hash = location.hash || '';
    if (hash && !Object.keys(S.learners).length) S.learners = { demo: newLearner('Học viên') };
    if (hash) loadLearner(S.learners[S.lastActive] ? S.lastActive : Object.keys(S.learners)[0]);
    const m = hash.match(/^#\/session\/(s\d)(?:\/(\d+))?/);
    const mo = hash.match(/^#\/overview\/(s\d)/);
    const ms = hash.match(/^#\/steps\/(s\d)/);
    const mc = hash.match(/^#\/complete\/(s\d)/);
    if (hash === '#/glossary') renderGlossary();
    else if (mo && sessionById(mo[1])) { if (!S.track) S.track = 'tailoring'; openOverview(mo[1]); }
    else if (ms && sessionById(ms[1])) { if (!S.track) S.track = 'tailoring'; S.sid = ms[1]; renderSteps(); }
    else if (mc && sessionById(mc[1])) { if (!S.track) S.track = 'tailoring'; S.sid = mc[1]; renderComplete(); }
    else if (m && sessionById(m[1])) {
      if (!S.track) S.track = 'tailoring';
      openSession(m[1], Math.min(parseInt(m[2] || '0', 10), sessionById(m[1]).steps.length - 1));
    } else {
      // The computer is shared: always ask who is learning before anything else.
      renderWho();
    }
    reportRect();
  }
  boot();
})();