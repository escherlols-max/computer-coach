/* Curriculum content: 6 sessions x 4 trade tracks, Vietnamese + English. */
window.COACH_CONTENT = {
  tracks: [
    { id: 'tailoring', vi: 'May mặc', en: 'Tailoring', color: '#B4552D' },
    { id: 'bakery', vi: 'Làm bánh', en: 'Bakery', color: '#C2831B' },
    { id: 'cooking', vi: 'Nấu ăn', en: 'Cooking', color: '#4E7A3A' },
    { id: 'hospitality', vi: 'Khách sạn – Nhà hàng', en: 'Hospitality', color: '#3E6B8F' }
  ],

  sessions: [
    /* ================= SESSION 1 : GOOGLE ACCOUNT ================= */
    {
      id: 's1', minutes: 45, icon: 'key',
      title: { vi: 'Tạo tài khoản Google', en: 'Create a Google account' },
      sub: { vi: 'Chìa khóa internet của bạn', en: 'Your key to the internet' },
      needs: { vi: ['Sổ và bút để ghi email, mật khẩu', 'Điện thoại để nhận mã xác minh', 'Máy tính có kết nối mạng'], en: ['A notebook and pen for your email and password', 'A phone to receive the verification code', 'A computer with internet access'] },
      outcomes: {
        vi: ['Tạo được tài khoản Google của riêng mình', 'Có địa chỉ Gmail và mật khẩu ghi trong sổ', 'Mở được hộp thư Gmail', 'Biết tìm lại email và mật khẩu trong Sổ tài khoản'],
        en: ['Created your own Google account', 'Wrote down your Gmail address and password', 'Opened your Gmail inbox', 'Know where to find your email and password again']
      },
      steps: [
        {
          t: { vi: 'Tài khoản Google là gì?', en: 'What is a Google account?' },
          b: {
            vi: ['Tài khoản Google giống như <strong>chìa khóa vạn năng</strong> trên internet. Chỉ một tài khoản, bạn dùng được thư điện tử (Gmail), lưu tài liệu (Drive), và đăng nhập ChatGPT, DeepSeek ở buổi 5 và 6.', 'Bạn chỉ cần tạo <strong>một lần duy nhất</strong>. Chúng ta sẽ làm từng bước nhỏ, không vội.'],
            en: ['A Google account is like a <strong>master key</strong> to the internet. One account gives you email (Gmail), file storage (Drive), and sign-in for ChatGPT and DeepSeek in sessions 5 and 6.', 'You only create it <strong>once</strong>. We will go one small step at a time.']
          },
          tip: { vi: 'Lỡ nhấn nhầm? Mỗi bước đều có nút Quay lại. Bạn không thể làm hỏng gì trong ứng dụng này.', en: 'Clicked the wrong thing? Every step has a Back button. You cannot break anything in this app.' }
        },
        {
          t: { vi: 'Chuẩn bị sổ và bút', en: 'Get a notebook and pen' },
          b: {
            vi: ['Lấy một quyển sổ nhỏ và bút (hoặc thẻ tài khoản giáo viên phát). Bạn sẽ ghi <strong>địa chỉ email</strong> và <strong>mật khẩu</strong> vào đó để không quên.', 'Trợ lý cũng ghi giúp bạn vào <strong>Sổ tài khoản</strong>: mở lại bất cứ lúc nào từ trang chủ của Trợ lý, hoặc nút menu ở góc trên bên phải.', 'Để điện thoại bên cạnh, Google có thể gửi tin nhắn hoặc mã QR để xác minh.'],
            en: ['Get a small notebook and pen (or the account card your teacher gives you). You will write your <strong>email address</strong> and <strong>password</strong> there so you never lose them.', 'The coach keeps a copy too, in your <strong>Account notebook</strong>: open it any time from the coach’s home page or the menu button at the top right.', 'Keep your phone nearby, Google may send a text message or show a QR code to check it is you.']
          },
          tip: { vi: 'Cất sổ hoặc thẻ ở nơi an toàn, ví dụ trong ví. Quên mật khẩu? Mở Sổ tài khoản hoặc hỏi giáo viên.', en: 'Keep the notebook or card somewhere safe, like your wallet. Forgot the password? Open the Account notebook or ask your teacher.' }
        },
        {
          t: { vi: 'Mở trang đăng ký', en: 'Open the sign-up page' },
          b: {
            vi: ['Nhấn nút màu xanh bên dưới. Trang web mở ra trong trình duyệt của trợ lý, bên trái màn hình.', 'Thấy chữ <strong>“Create an account”</strong> nghĩa là bạn đã đến đúng chỗ.'],
            en: ['Press the green button below. The page opens in the coach’s browser, on the left of the screen.', 'If you see <strong>“Create an account”</strong>, you are in the right place.']
          },
          link: { url: 'https://accounts.google.com/signup?hl=en', vi: 'Mở trang tạo tài khoản Google', en: 'Open the Google sign-up page' },
          tip: { vi: 'Trợ lý sẽ viền màu cam đúng ô cần bấm trên trang. Nếu Google báo trình duyệt không an toàn, nhấn Mở bằng trình duyệt khác ở thanh trên cùng và làm tiếp ở đó.', en: 'The coach outlines the right box on the page in orange. If Google says the browser is not secure, press Open in another browser on the top bar and carry on there.' }
        },
        {
          t: { vi: "Chọn ‘For my personal use’", en: "Choose ‘For my personal use’" },
          b: {
            vi: ['Trang đăng ký có thể hỏi bạn tạo tài khoản cho ai. Chọn <strong>“For my personal use”</strong> (Cho cá nhân tôi).', 'Không thấy câu hỏi này? Cứ tiếp tục, Google đôi khi bỏ qua bước này.'],
            en: ['The page may ask who the account is for. Choose <strong>“For my personal use”</strong>.', 'Do not see this question? Just continue, Google sometimes skips it.']
          }
        },
        {
          t: { vi: 'Nhập họ và tên', en: 'Enter your name' },
          b: {
            vi: ['Ô <strong>First name</strong>: nhập TÊN của bạn. Ô <strong>Last name</strong>: nhập HỌ và tên đệm.', 'Ví dụ tên Nguyễn Văn An: First name = <strong>An</strong>, Last name = <strong>Nguyễn Văn</strong>.', 'Nhấn <strong>Next</strong> (Tiếp theo).'],
            en: ['<strong>First name</strong>: your given name. <strong>Last name</strong>: your family name (and middle name).', 'Example, for Nguyễn Văn An: First name = <strong>An</strong>, Last name = <strong>Nguyễn Văn</strong>.', 'Press <strong>Next</strong>.']
          }
        },
        {
          t: { vi: 'Ngày sinh và giới tính', en: 'Birthday and gender' },
          b: {
            vi: ['Chọn tháng (Month), ngày (Day), năm (Year) sinh của bạn.', 'Ô Gender: chọn <strong>Female</strong> (Nữ), <strong>Male</strong> (Nam), hoặc <strong>“Rather not say”</strong> (Không muốn nói).', 'Nhấn <strong>Next</strong>.'],
            en: ['Choose your birth Month, Day and Year.', 'Gender: choose <strong>Female</strong>, <strong>Male</strong>, or <strong>“Rather not say”</strong>.', 'Press <strong>Next</strong>.']
          }
        },
        {
          t: { vi: 'Chọn địa chỉ Gmail', en: 'Choose your Gmail address' },
          b: {
            vi: ['Google gợi ý vài địa chỉ. Chọn một gợi ý, hoặc chọn <strong>“Create your own Gmail address”</strong> để tự đặt.', 'Tên tốt: viết liền, không dấu, dễ nhớ. Ví dụ: <strong>an.nguyen.may</strong> hoặc <strong>tiembanhhoa</strong>.', 'Nếu tên đã có người dùng, thêm số: an.nguyen.may1975.', '<strong>Ghi địa chỉ email vào sổ ngay bây giờ.</strong>'],
            en: ['Google suggests a few addresses. Pick one, or choose <strong>“Create your own Gmail address”</strong>.', 'A good name: no spaces, no accents, easy to remember. Example: <strong>an.nguyen.may</strong> or <strong>tiembanhhoa</strong>.', 'If the name is taken, add numbers: an.nguyen.may1975.', '<strong>Write the email address in your notebook now.</strong>']
          },
          save: 'email',
          tip: { vi: 'Địa chỉ email luôn kết thúc bằng @gmail.com. Đây là “địa chỉ nhà” của bạn trên internet.', en: 'An email address always ends with @gmail.com. It is your “home address” on the internet.' }
        },
        {
          t: { vi: 'Tạo mật khẩu', en: 'Create a password' },
          b: {
            vi: ['Mật khẩu cần <strong>ít nhất 8 ký tự</strong>, nên có cả chữ và số. Cách đặt dễ nhớ: tên tiệm + một con số có ý nghĩa (đừng dùng “12345678”).', 'Nhập mật khẩu hai lần cho giống nhau. Nhấn <strong>Next</strong>.', '<strong>Ghi mật khẩu vào sổ</strong>, ngay cạnh email.'],
            en: ['The password needs <strong>at least 8 characters</strong>, mixing letters and numbers. An easy recipe: your shop name + a meaningful number (never “12345678”).', 'Type it twice so both match. Press <strong>Next</strong>.', '<strong>Write the password in your notebook</strong>, next to the email.']
          },
          save: 'password',
          tip: { vi: 'Ghi mật khẩu vào sổ hoặc thẻ tài khoản và vào ô bên dưới. Google không bao giờ gọi điện hỏi mật khẩu: ai gọi hỏi là kẻ lừa đảo.', en: 'Write the password on your card or in your notebook and in the box below. Google never phones to ask for your password: anyone who does is a scammer.' }
        },
        {
          t: { vi: 'Số điện thoại xác minh', en: 'Phone verification' },
          b: {
            vi: ['Google hỏi số điện thoại để bảo vệ tài khoản. Chọn cờ Việt Nam <strong>+84</strong>, nhập số của bạn và <strong>bỏ số 0 đầu</strong> (0912… → 912…).', 'Nhấn <strong>Next</strong>. Có nút <strong>Skip</strong> (Bỏ qua) cũng <strong>đừng bỏ qua</strong>: nếu quên mật khẩu, Google gửi mã về số này để bạn lấy lại tài khoản.'],
            en: ['Google asks for a phone number to protect the account. Choose the Vietnam flag <strong>+84</strong> and enter your number <strong>without the leading 0</strong> (0912… → 912…).', 'Press <strong>Next</strong>. Even if you see <strong>Skip</strong>, <strong>do not skip</strong>: if you forget the password, Google sends a code to this number to get your account back.']
          }
        },
        {
          t: { vi: 'Xác minh bằng điện thoại', en: 'Check it is you with your phone' },
          b: {
            vi: ['Google làm một trong hai cách:', '<strong>Cách 1, mã 6 chữ số:</strong> điện thoại nhận tin nhắn có mã. Nhập mã vào trang web rồi nhấn <strong>Next</strong>. Chưa thấy? Đợi 1 phút hoặc nhấn <strong>Resend</strong> (Gửi lại).', '<strong>Cách 2, ô vuông đen trắng (mã QR):</strong> mở <strong>Camera</strong> trên điện thoại, hướng vào ô vuông, nhấn vào dòng chữ hiện ra. Điện thoại mở sẵn một tin nhắn: nhấn <strong>Gửi</strong>. Điện thoại cần còn tiền để nhắn tin.'],
            en: ['Google does one of two things:', '<strong>Way 1, a 6-digit code:</strong> your phone gets a text with a code. Type it into the page and press <strong>Next</strong>. Nothing yet? Wait a minute or press <strong>Resend</strong>.', '<strong>Way 2, a black-and-white square (QR code):</strong> open the <strong>Camera</strong> on your phone, point it at the square and tap the link that appears. The phone opens a ready-made text message: press <strong>Send</strong>. The phone needs credit to send texts.']
          },
          tip: { vi: 'KHÔNG BAO GIỜ đọc mã này cho người khác qua điện thoại, đó là chiêu lừa đảo phổ biến. Mã chỉ dành cho trang web bạn đang mở.', en: 'NEVER read this code to someone over the phone, that is a common scam. The code is only for the page you have open.' }
        },
        {
          t: { vi: 'Đồng ý điều khoản', en: 'Agree to the terms' },
          b: {
            vi: ['Trước đó có thể có thêm trang: <strong>“Add recovery email”</strong> → nhấn <strong>Skip</strong>; <strong>“Review your account info”</strong> → nhấn <strong>Next</strong>.', 'Trang <strong>“Privacy and Terms”</strong> hiện ra. Kéo xuống dưới cùng.', 'Nhấn <strong>“I agree”</strong> (Tôi đồng ý). Vậy là tài khoản đã tạo xong'],
            en: ['You may see extra pages first: <strong>“Add recovery email”</strong> → press <strong>Skip</strong>; <strong>“Review your account info”</strong> → press <strong>Next</strong>.', 'The <strong>“Privacy and Terms”</strong> page appears. Scroll to the bottom.', 'Press <strong>“I agree”</strong>. Your account is now created']
          }
        },
        {
          t: { vi: 'Kiểm tra: mở Gmail', en: 'Check: open Gmail' },
          b: {
            vi: ['Nhấn nút bên dưới để mở hộp thư Gmail. Thấy màn hình hộp thư (Inbox), <strong>bạn đã thành công</strong>', 'Kiểm tra lần cuối: email + mật khẩu đã ghi vào sổ (hoặc thẻ) và vào Sổ tài khoản chưa? Buổi 5 và 6 sẽ dùng tài khoản này để đăng nhập ChatGPT và DeepSeek.'],
            en: ['Press the button below to open your Gmail inbox. If you see the Inbox, <strong>you did it</strong>', 'Final check: are the email and password on your card or in your notebook, and in the Account notebook? Sessions 5 and 6 will use this account to sign in to ChatGPT and DeepSeek.']
          },
          link: { url: 'https://mail.google.com', vi: 'Mở hộp thư Gmail', en: 'Open my Gmail inbox' },
          check: { vi: 'Tôi đã mở được Gmail và đã ghi email + mật khẩu vào sổ.', en: 'I opened Gmail and wrote my email + password in my notebook.' }
        }
      ]
    },

    /* ================= SESSION 2 : OPENOFFICE + WRITER ================= */
    {
      id: 's2', minutes: 45, icon: 'doc',
      title: { vi: 'Cài OpenOffice + văn bản đầu tiên', en: 'Install OpenOffice + first document' },
      sub: { vi: 'Writer, phần mềm soạn văn bản miễn phí', en: 'Writer, the free word processor' },
      needs: { vi: ['Máy tính có kết nối mạng', 'Khoảng 15 phút để tải và cài OpenOffice'], en: ['A computer with internet access', 'About 15 minutes to download and install OpenOffice'] },
      outcomes: {
        vi: ['Cài xong bộ OpenOffice miễn phí', 'Tự gõ và định dạng một văn bản giới thiệu', 'Lưu file .doc mở được bằng Word', 'Biết thói quen Ctrl+S'],
        en: ['Installed the free OpenOffice suite', 'Typed and formatted an introduction document', 'Saved a .doc file that Word can open', 'Built the Ctrl+S saving habit']
      },
      steps: [
        {
          t: { vi: 'OpenOffice là gì?', en: 'What is OpenOffice?' },
          b: {
            vi: ['OpenOffice là bộ phần mềm văn phòng <strong>miễn phí hoàn toàn</strong>, gồm 3 phần chính:', '<strong>Writer</strong> = soạn văn bản (giống Word). <strong>Calc</strong> = bảng tính (giống Excel). <strong>Impress</strong> = trình chiếu (giống PowerPoint).', 'Buổi này cài cả bộ và học Writer. Buổi 3 học Calc, buổi 4 học Impress.'],
            en: ['OpenOffice is a <strong>completely free</strong> office suite with 3 main parts:', '<strong>Writer</strong> = documents (like Word). <strong>Calc</strong> = spreadsheets (like Excel). <strong>Impress</strong> = presentations (like PowerPoint).', 'Today we install the suite and learn Writer. Session 3 covers Calc, session 4 covers Impress.']
          }
        },
        {
          t: { vi: 'Mở trang tải OpenOffice', en: 'Open the OpenOffice download page' },
          b: {
            vi: ['Nhấn nút bên dưới để mở trang tải <strong>chính thức</strong>, an toàn và miễn phí.', 'Tìm nút màu xanh lá to: <strong>“Download full installation”</strong>.'],
            en: ['Press the button below to open the <strong>official</strong> download page, safe and free.', 'Find the big green button: <strong>“Download full installation”</strong>.']
          },
          link: { url: 'https://www.openoffice.org/download/', vi: 'Mở trang tải OpenOffice', en: 'Open the OpenOffice download page' }
        },
        {
          t: { vi: 'Tải bộ cài về máy', en: 'Download the installer' },
          b: {
            vi: ['Nhấn <strong>“Download full installation”</strong>. Nếu hiện cửa sổ lưu, chọn thư mục <strong>Downloads</strong> rồi nhấn <strong>Save</strong>.', 'Chờ tải xong, file khá lớn (khoảng 150–200 MB), có thể mất 2–10 phút tùy mạng.', 'File tải về nằm trong thư mục <strong>Downloads</strong> (Tải xuống).'],
            en: ['Press <strong>“Download full installation”</strong>. If a save window appears, choose the <strong>Downloads</strong> folder and press <strong>Save</strong>.', 'Wait for it to finish, the file is large (about 150–200 MB), so 2–10 minutes depending on your connection.', 'The file lands in your <strong>Downloads</strong> folder.']
          },
          tip: { vi: "Windows hiện cảnh báo SmartScreen khi chạy file? Chọn ‘More info’ → ‘Run anyway’, file từ openoffice.org chính thức là an toàn.", en: "Windows SmartScreen warning when you run the file? Choose ‘More info’ → ‘Run anyway’, the file from the official openoffice.org is safe." }
        },
        {
          t: { vi: 'Mở file cài đặt', en: 'Open the installer file' },
          b: {
            vi: ['Mở thư mục <strong>Downloads</strong>, tìm file tên bắt đầu bằng <strong>Apache_OpenOffice…exe</strong>.', 'Nhấn đúp chuột trái vào file đó để chạy.'],
            en: ['Open the <strong>Downloads</strong> folder and find the file starting with <strong>Apache_OpenOffice…exe</strong>.', 'Double-click it to run it.']
          }
        },
        {
          t: { vi: 'Cho phép cài đặt', en: 'Allow the installation' },
          b: {
            vi: ['Windows hỏi <strong>“Do you want to allow this app to make changes?”</strong>, nhấn <strong>Yes</strong>.', 'Màn hình chào mừng của OpenOffice hiện ra. Nhấn <strong>Next</strong>.'],
            en: ['Windows asks <strong>“Do you want to allow this app to make changes?”</strong>, press <strong>Yes</strong>.', 'The OpenOffice welcome screen appears. Press <strong>Next</strong>.']
          }
        },
        {
          t: { vi: 'Cài đặt: Next → Install', en: 'Install: Next → Install' },
          b: {
            vi: ['Cửa sổ đầu tiên giải nén bộ cài: nhấn <strong>Next</strong>, rồi <strong>Unpack</strong>, chờ một chút.', 'Các cửa sổ tiếp theo: cứ nhấn <strong>Next</strong>, giữ nguyên lựa chọn mặc định. Ở trang <strong>License Agreement</strong>, chọn <strong>“I accept the terms in the license agreement”</strong> trước rồi mới nhấn Next.', 'Đến cửa sổ <strong>“Ready to Install”</strong>, nhấn <strong>Install</strong>. Chờ 2–5 phút cho thanh xanh chạy xong.'],
            en: ['The first window unpacks the installer: press <strong>Next</strong>, then <strong>Unpack</strong>, and wait a moment.', 'On the following screens just press <strong>Next</strong>, keeping the default choices. On the <strong>License Agreement</strong> page, first choose <strong>“I accept the terms in the license agreement”</strong>, then press Next.', 'At <strong>“Ready to Install”</strong>, press <strong>Install</strong>. Wait 2–5 minutes for the green bar to finish.']
          }
        },
        {
          t: { vi: 'Hoàn tất cài đặt', en: 'Finish the installation' },
          b: {
            vi: ['Nhấn <strong>Finish</strong>. OpenOffice đã có trên máy bạn', 'Nhấn phím <strong>Windows</strong> (phím hình cửa sổ trên bàn phím), gõ <strong>writer</strong>, bạn sẽ thấy <strong>OpenOffice Writer</strong> trong kết quả.'],
            en: ['Press <strong>Finish</strong>. OpenOffice is now on your computer', 'Press the <strong>Windows</strong> key (the key with the window logo), type <strong>writer</strong>, you will see <strong>OpenOffice Writer</strong> in the results.']
          },
          check: { vi: 'Tôi đã cài xong OpenOffice và tìm thấy Writer trong menu Start.', en: 'OpenOffice is installed and I found Writer in the Start menu.' }
        },
        {
          t: { vi: 'Mở Writer, gõ dòng đầu tiên', en: 'Open Writer and type your first lines' },
          b: {
            vi: ['Nhấn vào <strong>OpenOffice Writer</strong>.', 'Lần đầu mở, OpenOffice hiện cửa sổ <strong>Welcome</strong>: nhấn <strong>Next</strong>, gõ tên bạn vào ô <strong>User name</strong> (hoặc để trống), rồi nhấn <strong>Finish</strong>.', 'Một trang giấy trắng hiện ra, giống Word. Nhấn chuột vào trang giấy và gõ theo gợi ý bên dưới. Nhấn <strong>Enter</strong> để xuống dòng.'],
            en: ['Click <strong>OpenOffice Writer</strong>.', 'The first time it opens, OpenOffice shows a <strong>Welcome</strong> window: press <strong>Next</strong>, type your name in <strong>User name</strong> (or leave it empty), then press <strong>Finish</strong>.', 'A blank page appears, just like Word. Click on the page and type following the suggestion below. Press <strong>Enter</strong> for a new line.']
          },
          tip: { vi: 'Gõ dấu tiếng Việt: nếu góc phải dưới màn hình có chữ V/E của Unikey, nhấn Ctrl+Shift để chuyển sang V. Nếu không có, nhấn phím Windows + Space để chọn Tiếng Việt – Telex. Gõ: aa = â, ow = ơ, dd = đ, s = sắc, f = huyền, j = nặng.', en: 'Typing Vietnamese accents: if Unikey’s V/E shows at the bottom right of the screen, press Ctrl+Shift to switch to V. If not, press the Windows key + Space and pick Vietnamese – Telex. Type: aa = â, ow = ơ, dd = đ, s = sắc, f = huyền, j = nặng.' },
          ex: {
            tailoring: { vi: ['Tiêu đề: Tiệm May của Tôi', 'Tôi tên là … (tên của bạn).', 'Tiệm chuyên nhận may áo dài và quần áo công sở.', 'Địa chỉ: …, Điện thoại: …'], en: ['Title: My Tailor Shop', 'My name is … (your name).', 'We tailor áo dài and office clothing.', 'Address: …, Phone: …'] },
            bakery: { vi: ['Tiêu đề: Tiệm Bánh của Tôi', 'Tôi tên là … (tên của bạn).', 'Tiệm chuyên bánh sinh nhật và bánh mì tươi mỗi ngày.', 'Địa chỉ: …, Điện thoại: …'], en: ['Title: My Bakery', 'My name is … (your name).', 'We make birthday cakes and fresh bread daily.', 'Address: …, Phone: …'] },
            cooking: { vi: ['Tiêu đề: Quán Ăn của Tôi', 'Tôi tên là … (tên của bạn).', 'Quán chuyên cơm trưa và nhận đặt tiệc.', 'Địa chỉ: …, Điện thoại: …'], en: ['Title: My Eatery', 'My name is … (your name).', 'We serve lunch and cater parties.', 'Address: …, Phone: …'] },
            hospitality: { vi: ['Tiêu đề: Nhà Nghỉ của Tôi', 'Tôi tên là … (tên của bạn).', 'Nhà nghỉ có phòng sạch, wifi miễn phí, lễ tân 24/7.', 'Địa chỉ: …, Điện thoại: …'], en: ['Title: My Guesthouse', 'My name is … (your name).', 'Clean rooms, free wifi, 24/7 front desk.', 'Address: …, Phone: …'] }
          }
        },
        {
          t: { vi: 'Làm tiêu đề nổi bật', en: 'Make the title stand out' },
          b: {
            vi: ['Bôi đen tiêu đề: giữ chuột trái kéo từ đầu đến cuối dòng tiêu đề.', 'Nhấn nút <strong>B</strong> (Bold, in đậm) trên thanh công cụ.', 'Ô cỡ chữ đang là 12, đổi thành <strong>18</strong> rồi nhấn Enter.'],
            en: ['Select the title: hold the left mouse button and drag across the whole title line.', 'Press the <strong>B</strong> (Bold) button on the toolbar.', 'The font size box says 12, change it to <strong>18</strong> and press Enter.']
          }
        },
        {
          t: { vi: 'Lưu tài liệu', en: 'Save the document' },
          b: {
            vi: ['Nhấn giữ phím <strong>Ctrl</strong> rồi nhấn <strong>S</strong> (Ctrl+S). Cửa sổ lưu hiện ra.', 'Bên trái chọn <strong>Documents</strong>. Ô <strong>File name</strong>: gõ <strong>Gioi thieu cua toi</strong>.', 'Ô <strong>Save as type</strong>: chọn <strong>Microsoft Word 97/2000/XP (.doc)</strong> để file mở được cả bằng Word. (OpenOffice không lưu được .docx.)', 'Nhấn <strong>Save</strong>. Nếu OpenOffice hỏi giữ định dạng nào, chọn nút giữ định dạng Word (<strong>Keep Current Format</strong>).'],
            en: ['Hold <strong>Ctrl</strong> and press <strong>S</strong> (Ctrl+S). The save window appears.', 'On the left choose <strong>Documents</strong>. In <strong>File name</strong> type <strong>Gioi thieu cua toi</strong>.', 'In <strong>Save as type</strong> choose <strong>Microsoft Word 97/2000/XP (.doc)</strong> so Word can open it too. (OpenOffice cannot save .docx.)', 'Press <strong>Save</strong>. If OpenOffice asks which format to keep, choose the button that keeps the Word format (<strong>Keep Current Format</strong>).']
          },
          tip: { vi: 'Thói quen vàng: cứ 5 phút gõ bài, nhấn Ctrl+S một lần. Mất điện cũng không mất bài.', en: 'Golden habit: press Ctrl+S every 5 minutes of typing. A power cut will not erase your work.' }
        },
        {
          t: { vi: 'Đóng và mở lại file', en: 'Close and reopen the file' },
          b: {
            vi: ['Đóng Writer bằng nút <strong>X</strong> góc phải trên.', 'Mở lại Writer, chọn menu <strong>File</strong> → <strong>Recent Documents</strong> → <strong>Gioi thieu cua toi.doc</strong>, bài của bạn vẫn còn nguyên'],
            en: ['Close Writer with the <strong>X</strong> button in the top-right corner.', 'Open Writer again and choose <strong>File</strong> → <strong>Recent Documents</strong> → <strong>Gioi thieu cua toi.doc</strong>, your work is all still there']
          }
        },
        {
          t: { vi: 'Điền thông tin thật của bạn', en: 'Fill in your real information' },
          b: {
            vi: ['Thay các phần “…” bằng thông tin thật: tên, địa chỉ, số điện thoại của bạn.', 'Thêm 1–2 câu về sản phẩm hoặc dịch vụ bạn tâm đắc nhất.', 'Nhấn <strong>Ctrl+S</strong> để lưu lại.'],
            en: ['Replace the “…” parts with your real name, address and phone number.', 'Add 1–2 sentences about the product or service you are proudest of.', 'Press <strong>Ctrl+S</strong> to save.']
          },
          check: { vi: 'Tôi đã lưu file giới thiệu có thông tin thật của tôi và mở lại được file đó.', en: 'I saved my introduction with my real information and reopened the file.' }
        }
      ]
    },

    /* ================= SESSION 3 : CALC ================= */
    {
      id: 's3', minutes: 40, icon: 'table',
      title: { vi: 'Bảng tính Calc', en: 'Calc spreadsheet' },
      sub: { vi: 'Tính tiền tự động, thay cho Excel', en: 'Automatic money math, like Excel' },
      needs: { vi: ['OpenOffice đã cài sẵn', 'Danh sách 4 mặt hàng thật của bạn'], en: ['OpenOffice installed', 'A list of 4 real items from your work'] },
      outcomes: {
        vi: ['Hiểu ô, cột, hàng trong bảng tính', 'Nhập bảng mua hàng thật của nghề mình', 'Dùng công thức nhân và hàm SUM', 'Thấy bảng tự cập nhật khi đổi số'],
        en: ['Understood cells, columns and rows', 'Entered a real purchase table for your trade', 'Used multiplication formulas and SUM', 'Watched the sheet update itself']
      },
      steps: [
        {
          t: { vi: 'Calc là gì?', en: 'What is Calc?' },
          b: {
            vi: ['Calc là <strong>bảng tính</strong>: một lưới ô để nhập số và để máy <strong>tự tính tiền</strong> cho bạn.', 'Người may tính tiền vải, người làm bánh tính chi phí nguyên liệu, quán ăn tính tiền chợ, nhà nghỉ tính đồ dùng phòng, tất cả đều dùng bảng tính.'],
            en: ['Calc is a <strong>spreadsheet</strong>: a grid of cells where you enter numbers and the computer <strong>does the money math</strong> for you.', 'Tailors cost fabric, bakers cost ingredients, eateries cost market shopping, guesthouses cost room supplies, all with a spreadsheet.']
          }
        },
        {
          t: { vi: 'Mở Calc', en: 'Open Calc' },
          b: {
            vi: ['Nhấn phím <strong>Windows</strong>, gõ <strong>calc</strong>, chọn <strong>OpenOffice Calc</strong>.', 'Một lưới ô hiện ra. Ô góc trên bên trái tên là <strong>A1</strong>, cột A, hàng 1. Mỗi ô có “địa chỉ” riêng như vậy.'],
            en: ['Press the <strong>Windows</strong> key, type <strong>calc</strong>, choose <strong>OpenOffice Calc</strong>.', 'A grid appears. The top-left cell is <strong>A1</strong>, column A, row 1. Every cell has an “address” like that.']
          }
        },
        {
          t: { vi: 'Gõ vào ô đầu tiên', en: 'Type into the first cell' },
          b: {
            vi: ['Nhấn chuột vào ô <strong>A1</strong>, gõ <strong>Mặt hàng</strong> rồi nhấn <strong>Enter</strong>.', 'Con trỏ tự nhảy xuống ô A2. Đó là cách nhập liệu cơ bản: gõ → Enter.'],
            en: ['Click cell <strong>A1</strong>, type <strong>Mặt hàng</strong> (Item) and press <strong>Enter</strong>.', 'The cursor jumps down to A2. That is the basic rhythm: type → Enter.']
          }
        },
        {
          t: { vi: 'Làm hàng tiêu đề', en: 'Create the header row' },
          b: {
            vi: ['Nhấn chuột vào ô <strong>B1</strong>, gõ <strong>Số lượng</strong> (Quantity), rồi nhấn phím <strong>Tab</strong> để sang phải.', 'Ô <strong>C1</strong>: gõ <strong>Đơn giá</strong> (Price), nhấn <strong>Tab</strong>.', 'Ô <strong>D1</strong>: gõ <strong>Thành tiền</strong> (Total), nhấn <strong>Enter</strong>. Hàng 1 giờ là tiêu đề của 4 cột. (Tab đi sang phải, Enter đi xuống.)'],
            en: ['Click cell <strong>B1</strong>, type <strong>Số lượng</strong> (Quantity), then press <strong>Tab</strong> to move right.', 'Cell <strong>C1</strong>: type <strong>Đơn giá</strong> (Price), press <strong>Tab</strong>.', 'Cell <strong>D1</strong>: type <strong>Thành tiền</strong> (Total), press <strong>Enter</strong>. Row 1 is now your header. (Tab moves right, Enter moves down.)']
          }
        },
        {
          t: { vi: 'Nhập 4 mặt hàng của bạn', en: 'Enter 4 items of your own' },
          b: {
            vi: ['Từ ô <strong>A2</strong> trở xuống: nhập tên 4 mặt hàng thật của bạn.', 'Cột <strong>B</strong>: số lượng. Cột <strong>C</strong>: giá mỗi món, chỉ gõ số, ví dụ <strong>80000</strong>, không gõ chữ “đ”.', 'Tham khảo ví dụ nghề của bạn bên dưới, nhưng hãy dùng hàng thật của bạn.'],
            en: ['From cell <strong>A2</strong> down: enter 4 real items from your trade.', 'Column <strong>B</strong>: quantity. Column <strong>C</strong>: price each, numbers only, e.g. <strong>80000</strong>, no “đ” text.', 'Use the examples below as a guide, but enter your own real items.']
          },
          ex: {
            tailoring: { vi: ['Vải cotton, 5, 80000', 'Chỉ may, 10, 5000', 'Khóa kéo, 20, 3000', 'Cúc áo, 50, 1000'], en: ['Cotton fabric, 5, 80000', 'Sewing thread, 10, 5000', 'Zippers, 20, 3000', 'Buttons, 50, 1000'] },
            bakery: { vi: ['Bột mì, 10, 25000', 'Đường, 5, 20000', 'Bơ, 2, 120000', 'Trứng, 30, 3000'], en: ['Flour, 10, 25000', 'Sugar, 5, 20000', 'Butter, 2, 120000', 'Eggs, 30, 3000'] },
            cooking: { vi: ['Gạo, 10, 18000', 'Thịt heo, 3, 90000', 'Rau cải, 5, 15000', 'Dầu ăn, 2, 45000'], en: ['Rice, 10, 18000', 'Pork, 3, 90000', 'Greens, 5, 15000', 'Cooking oil, 2, 45000'] },
            hospitality: { vi: ['Khăn tắm, 20, 60000', 'Xà phòng, 50, 8000', 'Ga giường, 10, 150000', 'Nước suối, 48, 5000'], en: ['Towels, 20, 60000', 'Soap bars, 50, 8000', 'Bed sheets, 10, 150000', 'Water bottles, 48, 5000'] }
          }
        },
        {
          t: { vi: 'Công thức nhân đầu tiên', en: 'Your first multiplication formula' },
          b: {
            vi: ['Nhấn vào ô <strong>D2</strong>. Gõ chính xác: <strong>=B2*C2</strong> rồi nhấn Enter.', 'Dấu <strong>=</strong> báo cho Calc: “đây là phép tính”. Dấu <strong>*</strong> là phép nhân.', 'Ô D2 hiện số tiền = số lượng × đơn giá. Máy tính làm thay bạn'],
            en: ['Click cell <strong>D2</strong>. Type exactly: <strong>=B2*C2</strong> then press Enter.', 'The <strong>=</strong> sign tells Calc “this is a calculation”. The <strong>*</strong> means multiply.', 'D2 now shows quantity × price. The computer did the math']
          }
        },
        {
          t: { vi: 'Nhân bản công thức xuống dưới', en: 'Copy the formula down' },
          b: {
            vi: ['Nhấn lại ô <strong>D2</strong>, nhấn <strong>Ctrl+C</strong> (copy).', 'Bôi đen các ô D3 đến D5: nhấn D3, giữ chuột kéo xuống D5.', 'Nhấn <strong>Ctrl+V</strong> (dán). Calc tự đổi công thức cho từng hàng, điều kỳ diệu của bảng tính'],
            en: ['Click <strong>D2</strong> again and press <strong>Ctrl+C</strong> (copy).', 'Select D3 through D5: click D3 and drag down to D5.', 'Press <strong>Ctrl+V</strong> (paste). Calc adjusts the formula for each row, spreadsheet magic']
          }
        },
        {
          t: { vi: 'Tính tổng cộng', en: 'Add up the grand total' },
          b: {
            vi: ['Nhấn ô <strong>D6</strong>, gõ: <strong>=SUM(D2:D5)</strong> rồi Enter.', '<strong>SUM</strong> nghĩa là “cộng tất cả”. <strong>D2:D5</strong> nghĩa là “từ ô D2 đến ô D5”.', 'Bạn vừa tính tổng tiền mua hàng trong 1 giây.'],
            en: ['Click cell <strong>D6</strong>, type: <strong>=SUM(D2:D5)</strong> and press Enter.', '<strong>SUM</strong> means “add everything”. <strong>D2:D5</strong> means “from D2 to D5”.', 'You just totalled your shopping in one second.']
          }
        },
        {
          t: { vi: 'Thử điều kỳ diệu', en: 'See the magic happen' },
          b: {
            vi: ['Đổi một số ở cột B (số lượng) thành số khác, nhấn Enter.', 'Nhìn cột D và ô tổng D6: <strong>tất cả tự đổi theo</strong>', 'Đây là lý do bảng tính mạnh hơn máy tính bỏ túi: sửa một chỗ, cả bảng tự cập nhật.'],
            en: ['Change one quantity in column B and press Enter.', 'Watch column D and the total in D6: <strong>everything updates itself</strong>', 'This is why a spreadsheet beats a pocket calculator: change one number, the whole table follows.']
          }
        },
        {
          t: { vi: 'Lưu bảng tính', en: 'Save the spreadsheet' },
          b: {
            vi: ['Nhấn <strong>Ctrl+S</strong>. Chọn thư mục <strong>Documents</strong>.', 'File name: <strong>Bang tinh cua toi</strong>. Save as type: <strong>Microsoft Excel 97/2000/XP (.xls)</strong>.', 'Nhấn <strong>Save</strong>. Nếu được hỏi, chọn <strong>Keep Current Format</strong>.'],
            en: ['Press <strong>Ctrl+S</strong>. Choose the <strong>Documents</strong> folder.', 'File name: <strong>Bang tinh cua toi</strong>. Save as type: <strong>Microsoft Excel 97/2000/XP (.xls)</strong>.', 'Press <strong>Save</strong>. If asked, choose <strong>Keep Current Format</strong>.']
          },
          check: { vi: 'Tôi đã nhập 4 mặt hàng thật, có cột thành tiền và tổng cộng tự tính.', en: 'I entered 4 real items with a working total column and grand total.' }
        }
      ]
    },

    /* ================= SESSION 4 : IMPRESS ================= */
    {
      id: 's4', minutes: 40, icon: 'slides',
      title: { vi: 'Trình chiếu Impress', en: 'Impress presentation' },
      sub: { vi: 'Giới thiệu tiệm của bạn, thay cho PowerPoint', en: 'Show off your shop, like PowerPoint' },
      needs: { vi: ['OpenOffice đã cài sẵn', 'Tên tiệm, 3 sản phẩm và thông tin liên hệ của bạn'], en: ['OpenOffice installed', 'Your shop name, 3 products and contact details'] },
      outcomes: {
        vi: ['Tạo bài trình chiếu 3 slide', 'Đưa sản phẩm và liên hệ lên slide', 'Trình chiếu toàn màn hình bằng F5', 'Tự giới thiệu tiệm mình trong 1 phút'],
        en: ['Built a 3-slide presentation', 'Put your products and contact info on slides', 'Presented full-screen with F5', 'Introduced your shop in one minute']
      },
      steps: [
        {
          t: { vi: 'Impress là gì?', en: 'What is Impress?' },
          b: {
            vi: ['Impress làm <strong>slide trình chiếu</strong>, những “tấm bảng” chiếu lên màn hình lớn để giới thiệu, giảng bài, bán hàng.', 'Hôm nay bạn làm 3 slide giới thiệu tiệm của mình: tên tiệm → sản phẩm → liên hệ.'],
            en: ['Impress makes <strong>presentation slides</strong>, the “boards” shown on a big screen to introduce, teach or sell.', 'Today you will build 3 slides about your shop: name → products → contact.']
          }
        },
        {
          t: { vi: 'Mở Impress', en: 'Open Impress' },
          b: {
            vi: ['Nhấn phím <strong>Windows</strong>, gõ <strong>impress</strong>, chọn <strong>OpenOffice Impress</strong>.', 'Cửa sổ <strong>Presentation Wizard</strong> hỏi loại bài trình chiếu: chọn <strong>Empty presentation</strong> rồi nhấn <strong>Create</strong>.'],
            en: ['Press the <strong>Windows</strong> key, type <strong>impress</strong>, choose <strong>OpenOffice Impress</strong>.', 'The <strong>Presentation Wizard</strong> asks for a presentation type: choose <strong>Empty presentation</strong> and press <strong>Create</strong>.']
          }
        },
        {
          t: { vi: 'Slide 1: tên tiệm', en: 'Slide 1: your shop name' },
          b: {
            vi: ['Slide đầu có 2 khung chữ. Nhấn vào khung <strong>“Click to add title”</strong> và gõ tên tiệm của bạn.', 'Nhấn khung dưới <strong>“Click to add text”</strong>, gõ tên bạn và nghề.'],
            en: ['The first slide has two text boxes. Click <strong>“Click to add title”</strong> and type your shop name.', 'Click the lower box <strong>“Click to add text”</strong> and type your name and trade.']
          },
          ex: {
            tailoring: { vi: ['Tiêu đề: Tiệm May Hoa', 'Dòng dưới: Nguyễn Thị Hoa, Thợ may 15 năm kinh nghiệm'], en: ['Title: Hoa Tailor Shop', 'Subtitle: Nguyễn Thị Hoa, Tailor with 15 years of experience'] },
            bakery: { vi: ['Tiêu đề: Tiệm Bánh Hương', 'Dòng dưới: Trần Văn Hương, Bánh tươi mỗi ngày'], en: ['Title: Huong Bakery', 'Subtitle: Trần Văn Hương, Fresh bread every day'] },
            cooking: { vi: ['Tiêu đề: Quán Cơm Ngon', 'Dòng dưới: Lê Thị Ngon, Cơm trưa & đặt tiệc'], en: ['Title: Ngon Eatery', 'Subtitle: Lê Thị Ngon, Lunch & party catering'] },
            hospitality: { vi: ['Tiêu đề: Nhà Nghỉ An Nhiên', 'Dòng dưới: Phạm Văn An, Phòng sạch, giá tốt'], en: ['Title: An Nhien Guesthouse', 'Subtitle: Phạm Văn An, Clean rooms, fair prices'] }
          }
        },
        {
          t: { vi: 'Thêm slide thứ hai', en: 'Add a second slide' },
          b: {
            vi: ['Nhấn menu <strong>Insert</strong> (Chèn) ở thanh trên cùng, rồi nhấn <strong>Slide</strong>. Một slide mới hiện ra.', 'Khung tiêu đề: gõ <strong>Sản phẩm & Dịch vụ</strong>.'],
            en: ['Click the <strong>Insert</strong> menu on the top bar, then <strong>Slide</strong>. A new slide appears.', 'In the title box type <strong>Sản phẩm & Dịch vụ</strong> (Products & Services).']
          }
        },
        {
          t: { vi: 'Slide 2: ba điều bạn giỏi nhất', en: 'Slide 2: your three best things' },
          b: {
            vi: ['Nhấn khung chữ bên dưới, gõ 3 dòng, mỗi dòng một sản phẩm hoặc dịch vụ.', 'Mỗi lần nhấn <strong>Enter</strong> là một dòng mới có dấu chấm đầu dòng.'],
            en: ['Click the lower text box and type 3 lines, one product or service per line.', 'Each <strong>Enter</strong> starts a new bullet point.']
          },
          ex: {
            tailoring: { vi: ['May áo dài truyền thống', 'Sửa quần áo lấy ngay', 'Đo tại nhà miễn phí'], en: ['Traditional áo dài tailoring', 'Same-day alterations', 'Free home measurements'] },
            bakery: { vi: ['Bánh sinh nhật theo yêu cầu', 'Bánh mì tươi mỗi sáng', 'Đặt bánh tiệc cưới'], en: ['Custom birthday cakes', 'Fresh bread every morning', 'Wedding cake orders'] },
            cooking: { vi: ['Cơm trưa văn phòng', 'Nhận đặt tiệc 20–50 khách', 'Món chay ngày rằm'], en: ['Office lunch boxes', 'Party catering for 20–50 guests', 'Vegetarian menu on full-moon days'] },
            hospitality: { vi: ['Phòng máy lạnh, wifi miễn phí', 'Bữa sáng 30.000đ', 'Lễ tân trực 24/7'], en: ['Air-conditioned rooms, free wifi', 'Breakfast for 30,000đ', '24/7 front desk'] }
          }
        },
        {
          t: { vi: 'Slide 3: liên hệ', en: 'Slide 3: contact' },
          b: {
            vi: ['Nhấn <strong>Insert → Slide</strong> lần nữa để thêm slide 3.', 'Tiêu đề: <strong>Liên hệ</strong>. Bên dưới gõ: địa chỉ, số điện thoại, giờ mở cửa của bạn.'],
            en: ['Choose <strong>Insert → Slide</strong> again for slide 3.', 'Title: <strong>Liên hệ</strong> (Contact). Below, type your address, phone number and opening hours.']
          }
        },
        {
          t: { vi: 'Trình chiếu thử', en: 'Rehearse the show' },
          b: {
            vi: ['Nhấn phím <strong>F5</strong>, màn hình chuyển sang chế độ trình chiếu toàn màn hình.', 'Nhấn chuột hoặc phím cách (Space) để chuyển slide.', 'Nhấn <strong>Esc</strong> để thoát về màn hình soạn.'],
            en: ['Press <strong>F5</strong>, the screen switches to full-screen presentation mode.', 'Click the mouse or press Space to advance slides.', 'Press <strong>Esc</strong> to return to editing.']
          }
        },
        {
          t: { vi: 'Lưu bài trình chiếu', en: 'Save the presentation' },
          b: {
            vi: ['Nhấn <strong>Ctrl+S</strong> → chọn <strong>Documents</strong> → tên <strong>Gioi thieu nghe cua toi</strong>.', 'Save as type: <strong>Microsoft PowerPoint 97/2000/XP (.ppt)</strong> → nhấn <strong>Save</strong>. Nếu được hỏi, chọn <strong>Keep Current Format</strong>.'],
            en: ['Press <strong>Ctrl+S</strong> → choose <strong>Documents</strong> → name it <strong>Gioi thieu nghe cua toi</strong>.', 'Save as type: <strong>Microsoft PowerPoint 97/2000/XP (.ppt)</strong> → press <strong>Save</strong>. If asked, choose <strong>Keep Current Format</strong>.']
          }
        },
        {
          t: { vi: 'Thuyết trình trước lớp', en: 'Present to the class' },
          b: {
            vi: ['Đến lượt bạn: nhấn <strong>F5</strong> và giới thiệu tiệm của bạn trong 1 phút, như đang nói với khách hàng.', 'Mẹo: nhìn vào người nghe, đừng nhìn màn hình. Nói chậm và mỉm cười.'],
            en: ['Your turn: press <strong>F5</strong> and introduce your shop in one minute, as if speaking to customers.', 'Tip: look at your audience, not the screen. Speak slowly and smile.']
          },
          check: { vi: 'Tôi đã trình chiếu 3 slide và lưu file .ppt.', en: 'I presented my 3 slides and saved the .ppt file.' }
        }
      ]
    },

    /* ================= SESSION 5 : CHATGPT ================= */
    {
      id: 's5', minutes: 45, icon: 'chat',
      title: { vi: 'ChatGPT + công thức prompt', en: 'ChatGPT + the prompt formula' },
      sub: { vi: 'Trợ lý AI đầu tiên của bạn', en: 'Your first AI assistant' },
      needs: { vi: ['Tài khoản Google đã tạo ở buổi 1', 'Một việc thật bạn cần viết trong tuần này'], en: ['The Google account from session 1', 'One real task you need written this week'] },
      outcomes: {
        vi: ['Đăng nhập ChatGPT bằng tài khoản Google', 'Gửi được câu lệnh tiếng Việt đầu tiên', 'Nắm công thức prompt 4 phần', 'Biết sửa kết quả và quy tắc an toàn'],
        en: ['Signed in to ChatGPT with your Google account', 'Sent your first Vietnamese prompt', 'Mastered the 4-part prompt formula', 'Learned to refine answers and stay safe']
      },
      steps: [
        {
          t: { vi: 'ChatGPT là gì?', en: 'What is ChatGPT?' },
          b: {
            vi: ['ChatGPT là <strong>trợ lý AI</strong>, chương trình máy tính biết trò chuyện, viết văn, trả lời câu hỏi <strong>bằng tiếng Việt</strong>.', 'Nó giúp bạn: viết thư cho khách, viết bài Facebook bán hàng, nghĩ thực đơn, dịch tiếng Anh…', 'Quan trọng: AI <strong>có thể sai</strong>. Luôn kiểm tra lại thông tin quan trọng như giá cả, ngày giờ, sức khỏe.'],
            en: ['ChatGPT is an <strong>AI assistant</strong>, a program that chats, writes and answers questions <strong>in Vietnamese</strong>.', 'It can write customer letters, Facebook sales posts, menus, translations and more.', 'Important: AI <strong>can be wrong</strong>. Always double-check important facts like prices, dates and health advice.']
          }
        },
        {
          t: { vi: 'Mở ChatGPT', en: 'Open ChatGPT' },
          b: {
            vi: ['Nhấn nút bên dưới. Trang <strong>chatgpt.com</strong> mở ra.', 'Tìm nút <strong>“Sign up”</strong> (Đăng ký) ở góc trên bên phải và nhấn vào.'],
            en: ['Press the button below. <strong>chatgpt.com</strong> opens.', 'Find the <strong>“Sign up”</strong> button in the top-right corner and press it.']
          },
          link: { url: 'https://chatgpt.com', vi: 'Mở trang ChatGPT', en: 'Open ChatGPT' }
        },
        {
          t: { vi: 'Đăng nhập bằng Google, không cần mật khẩu mới', en: 'Sign in with Google, no new password' },
          b: {
            vi: ['Nhấn <strong>“Continue with Google”</strong>.', 'Chọn đúng tài khoản Gmail bạn đã tạo ở <strong>Buổi 1</strong>.', 'Google hỏi cho phép chia sẻ tên và email, nhấn <strong>Continue</strong> (Tiếp tục).'],
            en: ['Press <strong>“Continue with Google”</strong>.', 'Choose the Gmail account you created in <strong>Session 1</strong>.', 'Google asks to share your name and email, press <strong>Continue</strong>.']
          },
          acct: true,
          tip: { vi: 'Đây là sức mạnh của tài khoản Google: một tài khoản đăng nhập được nhiều trang web, không cần nhớ thêm mật khẩu mới.', en: 'This is the power of your Google account: one sign-in for many websites, no new password to remember.' }
        },
        {
          t: { vi: 'Hoàn tất đăng ký', en: 'Finish signing up' },
          b: {
            vi: ['ChatGPT hỏi tên và ngày sinh, nhập vào rồi nhấn <strong>Agree</strong> hoặc <strong>Continue</strong>.', 'Nếu có màn hình giới thiệu (tour), nhấn Next hoặc Skip để vào màn hình chính.'],
            en: ['ChatGPT asks for your name and birthday, fill them in and press <strong>Agree</strong> or <strong>Continue</strong>.', 'If a welcome tour appears, press Next or Skip to reach the main screen.']
          }
        },
        {
          t: { vi: 'Làm quen màn hình chat', en: 'Meet the chat screen' },
          b: {
            vi: ['Nhìn xuống <strong>dưới cùng</strong>: ô chữ <strong>“Message ChatGPT”</strong> (hoặc “Ask anything”) là nơi bạn gõ câu hỏi.', 'Gõ xong, nhấn nút <strong>mũi tên đi lên</strong> bên phải ô chữ (hoặc phím Enter) để gửi.', 'Câu trả lời hiện ra phía trên. Bạn gõ tiếp để trò chuyện như nhắn tin.'],
            en: ['Look at the <strong>bottom</strong>: the <strong>“Message ChatGPT”</strong> (or “Ask anything”) box is where you type.', 'When done, press the <strong>up-arrow</strong> button on the right of the box (or Enter) to send.', 'The answer appears above. Keep typing to chat like texting.']
          }
        },
        {
          t: { vi: 'Câu chào đầu tiên', en: 'Your first hello' },
          b: {
            vi: ['Nhấn nút Copy bên dưới, dán (Ctrl+V) vào ô chat của ChatGPT và gửi. Gõ tiếng Việt có dấu bình thường, AI hiểu hết.', 'Đọc câu trả lời. Thấy không? AI hiểu tiếng Việt và biết nghề của bạn'],
            en: ['Press Copy below, paste (Ctrl+V) into the ChatGPT box and send. Normal Vietnamese with accents works perfectly.', 'Read the answer. See? The AI understands Vietnamese and knows your trade']
          },
          prompts: {
            tailoring: 'Xin chào Tôi là thợ may, có một tiệm may nhỏ ở Việt Nam. Hãy gợi ý 3 việc bạn có thể giúp tôi trong công việc tiệm may.',
            bakery: 'Xin chào Tôi là thợ làm bánh, có một tiệm bánh nhỏ ở Việt Nam. Hãy gợi ý 3 việc bạn có thể giúp tôi trong công việc tiệm bánh.',
            cooking: 'Xin chào Tôi là đầu bếp, có một quán ăn nhỏ ở Việt Nam. Hãy gợi ý 3 việc bạn có thể giúp tôi trong công việc quán ăn.',
            hospitality: 'Xin chào Tôi là chủ nhà nghỉ nhỏ ở Việt Nam. Hãy gợi ý 3 việc bạn có thể giúp tôi trong công việc kinh doanh nhà nghỉ.'
          }
        },
        {
          t: { vi: 'Công thức 4 phần, bí quyết ra lệnh cho AI', en: 'The 4-part formula, the secret to commanding AI' },
          b: {
            vi: ['Câu lệnh cho AI gọi là <strong>“prompt”</strong>. Prompt tốt có 4 phần:', '<strong>1. Vai trò:</strong> “Bạn là người viết quảng cáo giỏi.”', '<strong>2. Việc cần làm:</strong> “Hãy viết bài đăng Facebook.”', '<strong>3. Thông tin:</strong> “Tiệm tôi bán bánh sinh nhật, giảm giá 20% tuần này.”', '<strong>4. Cách trình bày:</strong> “Viết ngắn dưới 100 chữ, giọng vui vẻ.”', 'Càng đủ 4 phần, câu trả lời càng đúng ý bạn.'],
            en: ['A command to AI is called a <strong>“prompt”</strong>. A good prompt has 4 parts:', '<strong>1. Role:</strong> “You are a great advertising writer.”', '<strong>2. Task:</strong> “Write a Facebook post.”', '<strong>3. Details:</strong> “My shop sells birthday cakes, 20% off this week.”', '<strong>4. Format:</strong> “Under 100 words, cheerful tone.”', 'The more parts you include, the closer the answer matches what you want.']
          }
        },
        {
          t: { vi: 'Thực hành: prompt cho nghề của bạn', en: 'Practice: a prompt for your trade' },
          b: {
            vi: ['Nhấn <strong>Copy</strong> bên dưới, dán vào ô chat của ChatGPT và gửi.', 'Đọc kết quả, đây là prompt mẫu viết đúng công thức 4 phần cho nghề của bạn.'],
            en: ['Press <strong>Copy</strong> below, paste into the ChatGPT box and send.', 'Read the result, this sample prompt follows the 4-part formula for your trade.']
          },
          prompts: {
            tailoring: 'Bạn là người viết thông báo cho khách hàng rất khéo. Hãy viết thông báo gửi khách của tiệm may tôi: tuần này tiệm nhận may áo dài gấp trong 3 ngày, giá từ 600.000đ, có đo tại nhà miễn phí. Viết dưới 80 chữ, giọng thân thiện, mở đầu bằng “Kính gửi quý khách”.',
            bakery: 'Bạn là người viết bài Facebook bán hàng hấp dẫn. Hãy viết bài đăng cho tiệm bánh của tôi: bánh sinh nhật kem tươi, mẫu mới hình hoa, giảm 20% trong tuần này, đặt trước 1 ngày. Viết dưới 100 chữ, giọng vui vẻ, kêu gọi mọi người nhắn tin đặt bánh.',
            cooking: 'Bạn là đầu bếp chuyên đãi tiệc. Hãy gợi ý thực đơn 5 món cho tiệc 20 người, ngân sách 1.500.000đ, có món khai vị, món chính và tráng miệng. Trình bày dạng danh sách, mỗi món kèm ước tính chi phí.',
            hospitality: 'Bạn là nhân viên khách sạn chuyên nghiệp. Hãy viết thư chào mừng khách đến nhà nghỉ của tôi: phòng có máy lạnh, wifi miễn phí, bữa sáng 30.000đ, lễ tân trực 24/7. Viết dưới 100 chữ, giọng lịch sự ấm áp, bằng tiếng Việt.'
          }
        },
        {
          t: { vi: 'Sửa kết quả, trò chuyện tiếp', en: 'Refine the answer, keep chatting' },
          b: {
            vi: ['Chưa ưng ý? Đừng viết lại từ đầu, hãy <strong>nhắn tiếp</strong> để AI sửa.', 'Thử gửi: <strong>“Viết ngắn hơn, còn 3 câu.”</strong>', 'Hoặc: <strong>“Đổi giọng trang trọng hơn.”</strong> hoặc <strong>“Thêm số điện thoại của tiệm vào cuối.”</strong>', 'AI nhớ cả cuộc trò chuyện, nên bạn cứ sửa dần như nhờ một người thật.'],
            en: ['Not happy yet? Do not start over, <strong>keep chatting</strong> and ask for changes.', 'Try sending: <strong>“Make it shorter, just 3 sentences.”</strong>', 'Or: <strong>“Use a more formal tone.”</strong> or <strong>“Add the shop phone number at the end.”</strong>', 'The AI remembers the whole conversation, so refine it like you would with a real person.']
          }
        },
        {
          t: { vi: 'Quy tắc an toàn khi dùng AI', en: 'Safety rules for using AI' },
          b: {
            vi: ['<strong>KHÔNG</strong> gõ vào chat: mật khẩu, số CCCD, số tài khoản ngân hàng, địa chỉ nhà của khách.', 'AI không phải người thật, đừng kể chuyện riêng tư nhạy cảm.', 'Thông tin AI đưa ra (giá cả, luật, sức khỏe) phải kiểm tra lại trước khi dùng thật.'],
            en: ['<strong>NEVER</strong> type into the chat: passwords, ID numbers, bank account numbers, customers\' home addresses.', 'The AI is not a real person, do not share sensitive private matters.', 'Verify AI claims (prices, laws, health) before using them for real.']
          }
        },
        {
          t: { vi: 'Mang kết quả về Writer', en: 'Bring the result back to Writer' },
          b: {
            vi: ['Dưới câu trả lời ưng ý trong ChatGPT, nhấn nút <strong>Copy</strong> (hai ô vuông chồng lên nhau).', 'Mở file Writer <strong>Gioi thieu cua toi</strong> từ buổi 2, đặt con trỏ cuối bài, nhấn <strong>Ctrl+V</strong>.', 'Sửa lại cho đúng thông tin của bạn rồi Ctrl+S. Bạn vừa dùng AI làm việc thật'],
            en: ['Under the answer you like in ChatGPT, press the <strong>Copy</strong> button (two overlapping squares).', 'Open your Writer file <strong>Gioi thieu cua toi</strong> from session 2, put the cursor at the end and press <strong>Ctrl+V</strong>.', 'Fix the details to match your shop, then Ctrl+S. You just used AI for real work']
          }
        },
        {
          t: { vi: 'Tự viết prompt của bạn', en: 'Write your own prompt' },
          b: {
            vi: ['Đến lượt bạn: nghĩ một việc thật cần làm tuần này, viết thông báo, nghĩ món mới, trả lời khách…', 'Tự gõ prompt theo công thức: <strong>Vai trò + Việc + Thông tin + Cách trình bày</strong>.', 'Sửa ít nhất 1 lần bằng cách nhắn tiếp. Giữ cuộc trò chuyện này lại để dùng sau.'],
            en: ['Your turn: think of one real task for this week, a notice, a new dish idea, a customer reply…', 'Write your own prompt with the formula: <strong>Role + Task + Details + Format</strong>.', 'Refine it at least once by chatting further. Keep this conversation for later.']
          },
          check: { vi: 'Tôi đã tự viết một prompt 4 phần và sửa kết quả ít nhất một lần.', en: 'I wrote my own 4-part prompt and refined the answer at least once.' }
        }
      ]
    },

    /* ================= SESSION 6 : DEEPSEEK ================= */
    {
      id: 's6', minutes: 40, icon: 'spark',
      title: { vi: 'DeepSeek + thực hành tổng hợp', en: 'DeepSeek + final practice' },
      sub: { vi: 'AI thứ hai và bài tập tốt nghiệp', en: 'A second AI and your graduation task' },
      needs: { vi: ['Tài khoản Google đã tạo ở buổi 1', 'Một việc thật bạn muốn hoàn thành'], en: ['The Google account from session 1', 'One real task you want to finish'] },
      outcomes: {
        vi: ['Đăng nhập DeepSeek bằng Google', 'Dùng công thức 4 phần trên AI thứ hai', 'So sánh và chọn kết quả tốt hơn', 'Hoàn thành bài tập lớn với việc thật của mình'],
        en: ['Signed in to DeepSeek with Google', 'Used the 4-part formula on a second AI', 'Compared answers and picked the better one', 'Completed the final task with your own real work']
      },
      steps: [
        {
          t: { vi: 'DeepSeek là gì?', en: 'What is DeepSeek?' },
          b: {
            vi: ['DeepSeek là một <strong>trợ lý AI khác</strong>, miễn phí và rất giỏi tiếng Việt.', 'Có nhiều AI như có nhiều thợ giỏi, mỗi người mạnh một kiểu. Biết 2 công cụ, bạn chọn được người phù hợp cho từng việc.'],
            en: ['DeepSeek is <strong>another AI assistant</strong>, free and very good at Vietnamese.', 'Many AIs are like many skilled workers, each has strengths. Knowing two tools lets you pick the right one for each job.']
          }
        },
        {
          t: { vi: 'Mở DeepSeek', en: 'Open DeepSeek' },
          b: {
            vi: ['Nhấn nút bên dưới. Trang <strong>chat.deepseek.com</strong> mở ra ở trang đăng nhập.', 'Không cần đăng ký riêng: tài khoản Google của bạn dùng được luôn.'],
            en: ['Press the button below. <strong>chat.deepseek.com</strong> opens on its log-in page.', 'No separate sign-up needed: your Google account works here.']
          },
          link: { url: 'https://chat.deepseek.com', vi: 'Mở trang DeepSeek', en: 'Open DeepSeek' }
        },
        {
          t: { vi: 'Đăng nhập bằng Google', en: 'Sign in with Google' },
          b: {
            vi: ['Nhấn <strong>“Log in with Google”</strong> và chọn tài khoản Buổi 1, giống cách làm với ChatGPT.', 'Nếu trang hỏi xác minh, làm theo hướng dẫn trên màn hình.'],
            en: ['Press <strong>“Log in with Google”</strong> and choose your Session 1 account, just like ChatGPT.', 'If the page asks for verification, follow the on-screen instructions.']
          },
          acct: true
        },
        {
          t: { vi: 'Giao diện quen thuộc', en: 'A familiar screen' },
          b: {
            vi: ['Ô chat nằm dưới cùng, giống ChatGPT. Gõ câu hỏi, nhấn mũi tên gửi.', 'Mẹo: nút <strong>DeepThink</strong> giúp AI suy nghĩ kỹ hơn cho câu hỏi khó (chờ lâu hơn một chút). Bài toán tính tiền nên bật.'],
            en: ['The chat box is at the bottom, just like ChatGPT. Type and press the send arrow.', 'Tip: the <strong>DeepThink</strong> button makes the AI think harder on tough questions (a bit slower). Turn it on for money math.']
          }
        },
        {
          t: { vi: 'Thực hành prompt nghề nghiệp', en: 'Practice a trade prompt' },
          b: {
            vi: ['Nhấn <strong>Copy</strong>, dán vào ô chat DeepSeek và gửi. Prompt này vẫn theo công thức 4 phần, nhưng là một công việc khác cho nghề của bạn.', 'Đọc kỹ kết quả, lần này có cả bảng và phép tính'],
            en: ['Press <strong>Copy</strong>, paste into the DeepSeek box and send. Same 4-part formula, but a different task for your trade.', 'Read carefully, this time there are tables and calculations']
          },
          prompts: {
            tailoring: 'Bạn là thợ may giàu kinh nghiệm. Hãy lập bảng hướng dẫn lấy số đo may áo dài nữ: liệt kê 6 số đo cần lấy và cách đo từng số. Trình bày dạng bảng 2 cột, tiếng Việt, dễ hiểu cho người mới học.',
            bakery: 'Bạn là chủ tiệm bánh giỏi tính toán. Bánh bông lan trứng muối của tôi dùng: 4 trứng (3.000đ/quả), 100g bột (2.500đ), 50g bơ (6.000đ), 30g chà bông (15.000đ), hộp 5.000đ. Hãy tính tổng chi phí một bánh và gợi ý giá bán để lãi khoảng 40%. Trình bày từng bước tính.',
            cooking: 'Bạn là bếp trưởng suất ăn công nghiệp. Công thức phở của tôi cho 4 người cần 500g bò, 1kg bánh phở, 2 lít nước dùng. Hãy tính nguyên liệu cần cho 30 người, trình bày dạng bảng, kèm mẹo mua sỉ tiết kiệm.',
            hospitality: 'Bạn là quản lý nhà nghỉ chuyên nghiệp. Khách phàn nàn phòng ồn và wifi yếu. Hãy viết tin nhắn trả lời khách: xin lỗi, đề nghị đổi phòng miễn phí, hứa kiểm tra wifi trong hôm nay. Viết dưới 80 chữ, giọng chân thành, tiếng Việt.'
          }
        },
        {
          t: { vi: 'So sánh hai trợ lý', en: 'Compare the two assistants' },
          b: {
            vi: ['Gửi <strong>cùng một câu hỏi</strong> cho cả ChatGPT và DeepSeek. Ví dụ: “Gợi ý 3 cách mời khách quay lại tiệm của tôi.”', 'So sánh: câu nào dễ hiểu hơn? Ý nào hay hơn? Bạn thích giọng văn nào?', 'Không AI nào luôn đúng nhất, <strong>bạn là người quyết định</strong> chọn ý nào.'],
            en: ['Send <strong>the same question</strong> to both ChatGPT and DeepSeek. Example: “Suggest 3 ways to invite customers back to my shop.”', 'Compare: which is clearer? Which ideas are better? Which tone do you prefer?', 'No AI is always best, <strong>you are the one who decides</strong> which ideas to use.']
          }
        },
        {
          t: { vi: 'Bài tập lớn: việc thật của bạn', en: 'Final task: your real work' },
          b: {
            vi: ['Chọn 1 việc thật bạn cần làm: thông báo nghỉ lễ, bài đăng bán hàng, thực đơn tuần mới, thư trả lời khách…', 'Viết prompt 4 phần → gửi → sửa 1 lần → chọn kết quả tốt nhất (thử cả 2 AI nếu muốn).', 'Copy kết quả, dán vào Writer, sửa thông tin cho đúng, lưu lại. Đây là bài tốt nghiệp của bạn.'],
            en: ['Pick one real task: a holiday notice, a sales post, next week\'s menu, a customer reply…', 'Write a 4-part prompt → send → refine once → pick the best result (try both AIs if you like).', 'Copy it into Writer, fix the details, save. This is your graduation piece.']
          }
        },
        {
          t: { vi: 'AI trong công việc mỗi ngày', en: 'AI in your everyday work' },
          b: {
            vi: ['Mỗi ngày, thử nhờ AI một việc nhỏ. Gợi ý cho nghề của bạn:'],
            en: ['Each day, ask the AI for one small thing. Ideas for your trade:']
          },
          ex: {
            tailoring: { vi: ['Viết tin nhắn nhắc khách đến thử áo', 'Nghĩ 5 mẫu áo dài cho mùa Tết', 'Dịch lời nhắn của khách nước ngoài'], en: ['Write a reminder for a fitting appointment', 'Brainstorm 5 áo dài designs for Tết', 'Translate a foreign customer\'s message'] },
            bakery: { vi: ['Nghĩ tên cho món bánh mới', 'Viết bài đăng Facebook mỗi ngày', 'Tính chi phí cho đơn hàng 50 bánh'], en: ['Name a new cake', 'Write a daily Facebook post', 'Cost an order of 50 cakes'] },
            cooking: { vi: ['Nghĩ thực đơn tuần không lặp món', 'Tính khẩu phần cho 40 suất ăn', 'Viết bảng giá tiệc cưới'], en: ['Plan a week menu with no repeats', 'Scale a recipe to 40 servings', 'Draft a wedding catering price list'] },
            hospitality: { vi: ['Viết thư cảm ơn khách đã ở', 'Trả lời đánh giá của khách trên mạng', 'Dịch hướng dẫn cho khách nước ngoài'], en: ['Write a thank-you note to guests', 'Reply to online guest reviews', 'Translate instructions for foreign guests'] }
          }
        }
      ]
    },

    /* ================= SESSION 7 : AI MAKES YOUR FILES ================= */
    {
      id: 's7', minutes: 45, icon: 'spark',
      title: { vi: 'Nhờ AI làm file Word, Excel, PowerPoint', en: 'AI makes your Word, Excel and PowerPoint files' },
      sub: { vi: 'Bạn đã tự làm, giờ AI làm bản nháp, bạn mở, kiểm tra và sửa', en: 'You made them by hand; now AI drafts them, you open, check and fix' },
      needs: { vi: ['Tài khoản Google của buổi 1 (xem Sổ tài khoản)', 'OpenOffice đã cài ở buổi 2', 'Ba file tự làm ở buổi 2, 3, 4 để so sánh'], en: ['The Google account from session 1 (see the Account notebook)', 'OpenOffice, installed in session 2', 'Your 3 hand-made files from sessions 2, 3 and 4, to compare'] },
      outcomes: {
        vi: ['Nhờ Gemini làm file Word (.docx), Excel (.xlsx) và Google Slides', 'Tải file về máy và mở bằng OpenOffice', 'Kiểm tra, sửa và lưu lại file của AI', 'Biết khi nào tự làm, khi nào nhờ AI'],
        en: ['Had Gemini make a Word (.docx), an Excel (.xlsx) and a Google Slides file', 'Downloaded the files and opened them in OpenOffice', 'Checked, fixed and saved the AI\'s files', 'Know when to do it yourself and when to ask AI']
      },
      steps: [
        {
          t: { vi: 'Tự làm trước, rồi nhờ AI', en: 'By hand first, then AI' },
          b: {
            vi: ['Ở buổi 2, 3, 4 bạn đã <strong>tự tay</strong> làm một file Word, một file Excel và một bài PowerPoint. Vì vậy bạn biết một file tốt trông thế nào.', 'Hôm nay <strong>Gemini</strong>, trợ lý AI của Google, làm ba file đó giúp bạn. Bạn mở, kiểm tra, sửa và lưu.', 'AI làm <strong>bản nháp</strong>. Người quyết định cuối cùng luôn là bạn.'],
            en: ['In sessions 2, 3 and 4 you made a Word file, an Excel file and a PowerPoint <strong>by hand</strong>. So you know what a good file looks like.', 'Today <strong>Gemini</strong>, Google\'s AI assistant, makes those three files for you. You open, check, fix and save them.', 'The AI makes a <strong>draft</strong>. You always have the final say.']
          },
          tip: { vi: 'Gemini dùng luôn tài khoản Google của bạn, không cần đăng ký thêm. Nó làm được file Word và Excel ngay trong cuộc trò chuyện.', en: 'Gemini uses your Google account, with no extra sign-up. It can make Word and Excel files right in the chat.' }
        },
        {
          t: { vi: 'Mở Gemini', en: 'Open Gemini' },
          b: {
            vi: ['Nhấn nút bên dưới. Trang <strong>gemini.google.com</strong> mở ra.', 'Nếu thấy nút <strong>Sign in</strong>, nhấn vào và chọn tài khoản Gmail của bạn. Quên mật khẩu? Mở <strong>Sổ tài khoản</strong>.'],
            en: ['Press the button below. <strong>gemini.google.com</strong> opens.', 'If you see <strong>Sign in</strong>, press it and choose your Gmail account. Forgot the password? Open the <strong>Account notebook</strong>.']
          },
          link: { url: 'https://gemini.google.com', vi: 'Mở Gemini', en: 'Open Gemini' },
          acct: true
        },
        {
          t: { vi: 'File Word: gửi câu lệnh', en: 'Word file: send the prompt' },
          b: {
            vi: ['Nhấn <strong>Sao chép câu lệnh</strong>, bấm vào ô chat của Gemini, nhấn <strong>Ctrl+V</strong>, rồi <strong>Enter</strong>.', 'Câu lệnh nói rõ cần <strong>file Word (.docx)</strong>. Đó là bí quyết: nói tên loại file bạn muốn.'],
            en: ['Press <strong>Copy prompt</strong>, click the Gemini chat box, press <strong>Ctrl+V</strong>, then <strong>Enter</strong>.', 'The prompt says it wants a <strong>Word file (.docx)</strong>. That is the secret: name the kind of file you want.']
          },
          prompts: {
            tailoring: 'Bạn là người viết quảng cáo cho tiệm may. Hãy tạo một file Word (.docx) giới thiệu tiệm may của tôi: tiêu đề “Tiệm May Hoa”, ba đoạn ngắn về may áo dài, sửa quần áo lấy ngay và đo tại nhà miễn phí, cuối trang có địa chỉ và số điện thoại để trống cho tôi điền.',
            bakery: 'Bạn là người viết quảng cáo cho tiệm bánh. Hãy tạo một file Word (.docx) giới thiệu tiệm bánh của tôi: tiêu đề “Tiệm Bánh Hương”, ba đoạn ngắn về bánh sinh nhật, bánh mì tươi mỗi ngày và nhận đặt bánh theo mẫu, cuối trang có địa chỉ và số điện thoại để trống cho tôi điền.',
            cooking: 'Bạn là người viết quảng cáo cho quán ăn. Hãy tạo một file Word (.docx) giới thiệu quán của tôi: tiêu đề “Quán Cơm Ngon”, ba đoạn ngắn về cơm trưa văn phòng, món đặc biệt trong tuần và nhận đặt tiệc, cuối trang có địa chỉ và số điện thoại để trống cho tôi điền.',
            hospitality: 'Bạn là người viết quảng cáo cho nhà nghỉ. Hãy tạo một file Word (.docx) giới thiệu nhà nghỉ của tôi: tiêu đề “Nhà Nghỉ An Nhiên”, ba đoạn ngắn về phòng sạch có máy lạnh, wifi miễn phí và bữa sáng, cuối trang có địa chỉ và số điện thoại để trống cho tôi điền.'
          }
        },
        {
          t: { vi: 'Tải file Word về máy', en: 'Download the Word file' },
          b: {
            vi: ['Gemini trả lời kèm một <strong>ô file</strong> có tên kết thúc bằng <strong>.docx</strong>.', 'Nhấn nút <strong>tải xuống</strong> (mũi tên chỉ xuống) trên ô file. Nếu máy hỏi lưu ở đâu, chọn <strong>Downloads</strong> rồi nhấn <strong>Save</strong>.', 'Không thấy ô file? Gửi thêm: <strong>“Hãy xuất thành file Word (.docx) để tôi tải về.”</strong>'],
            en: ['Gemini answers with a <strong>file box</strong> whose name ends in <strong>.docx</strong>.', 'Press the <strong>download</strong> button (arrow pointing down) on the file box. If the computer asks where to save, choose <strong>Downloads</strong> and press <strong>Save</strong>.', 'No file box? Send: <strong>“Please export it as a Word file (.docx) for me to download.”</strong>']
          },
          tip: { vi: 'Thấy thông báo “Đã tải xong” ở góc màn hình là file đã nằm trong thư mục Downloads.', en: 'When the “Downloaded” message appears in the corner, the file is in your Downloads folder.' }
        },
        {
          t: { vi: 'Mở file Word bằng Writer, sửa, lưu', en: 'Open it in Writer, fix it, save it' },
          b: {
            vi: ['Mở <strong>OpenOffice Writer</strong>. Chọn menu <strong>File</strong> → <strong>Open…</strong>. Bên trái nhấn <strong>Downloads</strong>, nhấn vào file <strong>.docx</strong>, rồi nhấn <strong>Open</strong>.', 'Đọc kỹ. Sửa chỗ sai, điền địa chỉ và số điện thoại thật. Trông hơi khác bản Word một chút là bình thường.', 'Lưu: <strong>File</strong> → <strong>Save As…</strong> → <strong>Documents</strong>, Save as type: <strong>Microsoft Word 97/2000/XP (.doc)</strong> → <strong>Save</strong> → <strong>Keep Current Format</strong>.'],
            en: ['Open <strong>OpenOffice Writer</strong>. Choose <strong>File</strong> → <strong>Open…</strong>. On the left click <strong>Downloads</strong>, click the <strong>.docx</strong> file, then <strong>Open</strong>.', 'Read it carefully. Fix anything wrong and fill in your real address and phone. A little different from Word is normal.', 'Save: <strong>File</strong> → <strong>Save As…</strong> → <strong>Documents</strong>, Save as type: <strong>Microsoft Word 97/2000/XP (.doc)</strong> → <strong>Save</strong> → <strong>Keep Current Format</strong>.']
          }
        },
        {
          t: { vi: 'File Excel: gửi câu lệnh và tải về', en: 'Excel file: prompt and download' },
          b: {
            vi: ['Quay lại Gemini. Sao chép câu lệnh bên dưới, dán vào ô chat, nhấn Enter.', 'Khi ô file <strong>.xlsx</strong> hiện ra, nhấn nút <strong>tải xuống</strong> như lần trước.'],
            en: ['Go back to Gemini. Copy the prompt below, paste it into the chat box, press Enter.', 'When the <strong>.xlsx</strong> file box appears, press the <strong>download</strong> button like before.']
          },
          prompts: {
            tailoring: 'Hãy tạo một file Excel (.xlsx) bảng giá vật liệu cho tiệm may của tôi. Các cột: Mặt hàng, Số lượng, Đơn giá, Thành tiền. Năm dòng: vải lụa, chỉ may, cúc áo, dây kéo, vải lót, với số lượng và giá ví dụ bằng đồng. Cột Thành tiền dùng công thức Số lượng × Đơn giá, và một dòng Tổng cộng dùng công thức SUM.',
            bakery: 'Hãy tạo một file Excel (.xlsx) bảng chi phí nguyên liệu cho tiệm bánh của tôi. Các cột: Mặt hàng, Số lượng, Đơn giá, Thành tiền. Năm dòng: bột mì, đường, bơ, trứng, kem tươi, với số lượng và giá ví dụ bằng đồng. Cột Thành tiền dùng công thức Số lượng × Đơn giá, và một dòng Tổng cộng dùng công thức SUM.',
            cooking: 'Hãy tạo một file Excel (.xlsx) bảng chi phí đi chợ cho quán ăn của tôi. Các cột: Mặt hàng, Số lượng, Đơn giá, Thành tiền. Năm dòng: gạo, thịt heo, rau, cá, nước mắm, với số lượng và giá ví dụ bằng đồng. Cột Thành tiền dùng công thức Số lượng × Đơn giá, và một dòng Tổng cộng dùng công thức SUM.',
            hospitality: 'Hãy tạo một file Excel (.xlsx) bảng chi phí đồ dùng phòng cho nhà nghỉ của tôi. Các cột: Mặt hàng, Số lượng, Đơn giá, Thành tiền. Năm dòng: khăn tắm, xà phòng, nước suối, giấy vệ sinh, ga giường, với số lượng và giá ví dụ bằng đồng. Cột Thành tiền dùng công thức Số lượng × Đơn giá, và một dòng Tổng cộng dùng công thức SUM.'
          }
        },
        {
          t: { vi: 'Mở bằng Calc, kiểm tra công thức', en: 'Open it in Calc, check the formulas' },
          b: {
            vi: ['Mở <strong>OpenOffice Calc</strong> → <strong>File</strong> → <strong>Open…</strong> → <strong>Downloads</strong> → file <strong>.xlsx</strong> → <strong>Open</strong>.', 'Nhấn vào một ô <strong>Thành tiền</strong>. Thanh phía trên phải hiện công thức, ví dụ <strong>=B2*C2</strong>. Nếu chỉ thấy một con số, AI đã gõ số thay vì công thức: bạn tự sửa như ở buổi 3.', 'Đổi giá thành giá thật của bạn và xem tổng tự đổi. Lưu thành <strong>Microsoft Excel 97/2000/XP (.xls)</strong> trong <strong>Documents</strong>.'],
            en: ['Open <strong>OpenOffice Calc</strong> → <strong>File</strong> → <strong>Open…</strong> → <strong>Downloads</strong> → the <strong>.xlsx</strong> file → <strong>Open</strong>.', 'Click a <strong>Thành tiền</strong> (total) cell. The bar at the top should show a formula, like <strong>=B2*C2</strong>. If you only see a number, the AI typed numbers instead of formulas: fix it yourself, as in session 3.', 'Change the prices to your real ones and watch the total change. Save as <strong>Microsoft Excel 97/2000/XP (.xls)</strong> in <strong>Documents</strong>.']
          }
        },
        {
          t: { vi: 'Bài trình chiếu: nhờ Gemini làm Google Slides', en: 'Slides: ask Gemini for Google Slides' },
          b: {
            vi: ['Gemini chưa làm thẳng file PowerPoint, nhưng làm được <strong>Google Slides</strong>, rồi Google Slides tải về thành PowerPoint.', 'Sao chép câu lệnh bên dưới, dán vào Gemini, nhấn Enter. Khi bài Google Slides hiện ra, nhấn vào để <strong>mở</strong> nó.'],
            en: ['Gemini cannot make a PowerPoint file directly yet, but it can make <strong>Google Slides</strong>, and Google Slides downloads as PowerPoint.', 'Copy the prompt below, paste it into Gemini, press Enter. When the Google Slides presentation appears, click it to <strong>open</strong> it.']
          },
          prompts: {
            tailoring: 'Hãy tạo một bài Google Slides 3 trang giới thiệu tiệm may của tôi. Trang 1: tên tiệm “Tiệm May Hoa” và câu giới thiệu ngắn. Trang 2: ba dịch vụ: may áo dài, sửa quần áo lấy ngay, đo tại nhà. Trang 3: liên hệ, để trống địa chỉ và số điện thoại. Chữ to, ít chữ, dễ đọc.',
            bakery: 'Hãy tạo một bài Google Slides 3 trang giới thiệu tiệm bánh của tôi. Trang 1: tên tiệm “Tiệm Bánh Hương” và câu giới thiệu ngắn. Trang 2: ba sản phẩm: bánh sinh nhật, bánh mì tươi, bánh đặt theo mẫu. Trang 3: liên hệ, để trống địa chỉ và số điện thoại. Chữ to, ít chữ, dễ đọc.',
            cooking: 'Hãy tạo một bài Google Slides 3 trang giới thiệu quán ăn của tôi. Trang 1: tên quán “Quán Cơm Ngon” và câu giới thiệu ngắn. Trang 2: ba dịch vụ: cơm trưa văn phòng, món đặc biệt trong tuần, nhận đặt tiệc. Trang 3: liên hệ, để trống địa chỉ và số điện thoại. Chữ to, ít chữ, dễ đọc.',
            hospitality: 'Hãy tạo một bài Google Slides 3 trang giới thiệu nhà nghỉ của tôi. Trang 1: tên “Nhà Nghỉ An Nhiên” và câu giới thiệu ngắn. Trang 2: ba điểm mạnh: phòng sạch có máy lạnh, wifi miễn phí, bữa sáng. Trang 3: liên hệ, để trống địa chỉ và số điện thoại. Chữ to, ít chữ, dễ đọc.'
          }
        },
        {
          t: { vi: 'Tải về thành PowerPoint', en: 'Download it as PowerPoint' },
          b: {
            vi: ['Trong Google Slides, chọn menu <strong>File</strong> (Tệp) → <strong>Download</strong> (Tải xuống) → <strong>Microsoft PowerPoint (.pptx)</strong>.', 'File <strong>.pptx</strong> được lưu vào thư mục <strong>Downloads</strong>.'],
            en: ['In Google Slides, choose <strong>File</strong> → <strong>Download</strong> → <strong>Microsoft PowerPoint (.pptx)</strong>.', 'The <strong>.pptx</strong> file is saved in your <strong>Downloads</strong> folder.']
          }
        },
        {
          t: { vi: 'Mở bằng Impress, trình chiếu, lưu', en: 'Open it in Impress, show it, save it' },
          b: {
            vi: ['Mở <strong>OpenOffice Impress</strong> (bấm <strong>Cancel</strong> nếu cửa sổ Presentation Wizard hiện ra) → <strong>File</strong> → <strong>Open…</strong> → <strong>Downloads</strong> → file <strong>.pptx</strong> → <strong>Open</strong>.', 'Nhấn <strong>F5</strong> để xem thử, <strong>Esc</strong> để thoát. Sửa chữ cho đúng, điền liên hệ thật.', 'Lưu thành <strong>Microsoft PowerPoint 97/2000/XP (.ppt)</strong> trong <strong>Documents</strong> → <strong>Keep Current Format</strong>.'],
            en: ['Open <strong>OpenOffice Impress</strong> (press <strong>Cancel</strong> if the Presentation Wizard appears) → <strong>File</strong> → <strong>Open…</strong> → <strong>Downloads</strong> → the <strong>.pptx</strong> file → <strong>Open</strong>.', 'Press <strong>F5</strong> to preview, <strong>Esc</strong> to stop. Fix the text and fill in your real contact details.', 'Save as <strong>Microsoft PowerPoint 97/2000/XP (.ppt)</strong> in <strong>Documents</strong> → <strong>Keep Current Format</strong>.']
          }
        },
        {
          t: { vi: 'So sánh và tự làm một file thật', en: 'Compare, then make one real file' },
          b: {
            vi: ['Đặt file AI làm cạnh file bạn tự làm. File nào đẹp hơn? File nào đúng hơn? AI nhanh, nhưng <strong>bạn</strong> biết tiệm của mình.', 'Luôn kiểm tra 3 điều: <strong>tên, giá, số điện thoại</strong> đúng; chữ tiếng Việt có dấu đầy đủ; không có thông tin riêng tư.', 'Giờ tự viết câu lệnh cho <strong>một file thật</strong> bạn cần tuần này: bảng giá, thực đơn, danh sách phòng, thông báo nghỉ lễ… Nói rõ loại file: Word, Excel hay Google Slides.'],
            en: ['Put the AI\'s file next to the one you made by hand. Which looks better? Which is more correct? AI is fast, but <strong>you</strong> know your shop.', 'Always check 3 things: <strong>names, prices, phone numbers</strong> are right; Vietnamese accents are all there; nothing private is in it.', 'Now write your own prompt for <strong>one real file</strong> you need this week: a price list, a menu, a room list, a holiday notice… Say which kind of file: Word, Excel or Google Slides.']
          }
        },
        {
          t: { vi: 'Bạn đã tốt nghiệp', en: 'You graduated' },
          b: {
            vi: ['Nhìn lại chặng đường: tài khoản Google ✓, soạn văn bản ✓, bảng tính ✓, trình chiếu ✓, điều khiển 2 trợ lý AI ✓, và nhờ AI làm file ✓.', 'Từ hôm nay, máy tính không còn đáng sợ, nó là <strong>người phụ việc</strong> của bạn.', 'Hãy dạy lại một đồng nghiệp hoặc người thân. Dạy lại là cách học sâu nhất.'],
            en: ['Look back: Google account ✓, documents ✓, spreadsheets ✓, presentations ✓, commanding two AI assistants ✓, and getting AI to make your files ✓.', 'From today the computer is no longer scary, it is your <strong>helper</strong>.', 'Teach a colleague or a family member. Teaching is the deepest way to learn.']
          }
        },
        {
          t: { vi: 'Cam kết của tôi', en: 'My commitment' },
          b: {
            vi: ['Đánh dấu vào ô bên dưới để hoàn thành khóa học.', 'Hẹn gặp bạn trong những công việc thật, với người phụ việc AI luôn sẵn sàng'],
            en: ['Tick the box below to complete the course.', 'See you in your real work, with your AI helper always ready']
          },
          check: { vi: 'Tôi đã nhờ AI làm cả 3 file, mở và sửa được, và sẽ dùng AI ít nhất một lần mỗi tuần.', en: 'I had AI make all 3 files, opened and fixed them, and will use AI at least once a week.' }
        }
      ]
    }
  ]
};