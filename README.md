# Trợ lý Học máy tính · Computer Coach

A Windows desktop coach that walks Vietnamese vocational teachers and students, step by step, from "I have never used a computer" to writing documents, keeping a cost sheet, and getting real work done with AI assistants.

> Trợ lý dạy máy tính cho giáo viên và học sinh nghề: tạo tài khoản Google, cài OpenOffice, làm văn bản, bảng tính, trình chiếu, rồi dùng ChatGPT và DeepSeek. Mỗi buổi 40–45 phút, từng bước một, có ví dụ theo nghề May mặc, Làm bánh, Nấu ăn, Khách sạn – Nhà hàng.

## Who it is for

Adult learners with little computer experience, in vocational classes. The coach sits beside their work, says what to do next in plain words, and shows where to click on the real page. The interface is Vietnamese by default, with English one click away.

## What it teaches

| # | Session | Minutes | What the learner ends with |
|---|---|---|---|
| 1 | Create a Google account | 45 | A Gmail address and password, on their account card and in the coach's account notebook |
| 2 | Install OpenOffice, first document | 45 | A `.doc` introduction to their shop (OpenOffice cannot save `.docx`) |
| 3 | Calc spreadsheet | 40 | A cost sheet that totals itself |
| 4 | Impress presentation | 40 | A three-slide pitch for their shop |
| 5 | ChatGPT and the prompt formula | 45 | A working prompt and a finished piece of writing |
| 6 | DeepSeek and final practice | 40 | One real task completed with AI |
| 7 | AI makes your files (Gemini) | 45 | A Word, an Excel and a PowerPoint file drafted by AI, opened, checked and saved in OpenOffice |

Session 7 uses Gemini because it is free with the learner's Google account and can make Word (.docx) and Excel (.xlsx) files in the chat; for slides it makes Google Slides, which download as PowerPoint (.pptx). Apache OpenOffice opens all three (it can read, not write, these formats), and learners save them as .doc/.xls/.ppt.

Every example and sample prompt follows the trade chosen at the start: tailoring, bakery, cooking or hospitality.

## How it guides

- **One window, one straight path:** the coach panel and the built-in browser live in the same window. Picking a learner goes straight to the next unfinished step; **Next** carries on across session borders (a short toast marks each finished session) and **Back** steps to the previous one. There is no home screen, session overview or step list to choose from; the end of session 7 is the only completion screen.
- **Coach panel** docked on the right of a see-through overlay, so the learner's own work stays visible and clickable. On desktop steps (OpenOffice, the Start menu) the browser pane is hidden in place so the desktop shows through; the next web step brings it back.
- **Built-in browser** fills the rest of the window. The coach finds the real button or field on the live page and outlines it, with a short label.
- **Cursor ring** so nobody loses the pointer.
- **Stays on track:** if the learner wanders to another site, a hint offers to reopen the right page; if the connection drops, a notice says so with a retry.
- **Stuck help** on every step and a 39-term **computer glossary** in both languages, both a click away from the menu.
- **Light on old laptops:** the cursor ring animates only while moving, the page is checked for a highlight about once a second, and nothing runs at rest.
- **OpenOffice on request:** sessions 2 to 4 and 7 offer to download, verify and install it.
- **Site permissions:** pages in the built-in browser can copy to the clipboard and go full screen; only ChatGPT, DeepSeek and Gemini may use the microphone. Camera, location and notifications are always refused.
- **Shared classroom computers:** the coach opens on **Ai đang học?** (Who is learning?). Each learner picks their name and gets their own trade, progress and account notebook. Typing a name is required before the course opens: Start stays disabled until a name is entered, and an empty try shows a red message. Switching to a different learner signs the previous one out of every website in the built-in browser (Gmail, ChatGPT, DeepSeek).
- **Loaders for slow laptops:** a spinner with "Đang mở trợ lý… / Starting the coach…" covers startup, and "Đang tải trang… / Loading page…" covers the browser pane while a page loads, so a slow machine looks busy, not broken. Back buttons that leave the lesson (Switch learner, glossary and account Back, Back to the start) are red so they are easy to spot.
- **Account notebook (Sổ tài khoản):** the Gmail and password steps of session 1 save the address and password under the learner's name, and the coach shows them again on request (the menu, or a link inside the account steps). They are stored **as plain text** in `progress.json` on that computer, by design: learners in this course forget passwords, and a lost account blocks sessions 5 and 6. Anyone using the computer can open it, so it is for the course's Google account only, never bank passwords.
- **English web pages:** the built-in browser asks sites for English, whatever the Windows language, so the buttons match the lessons and the slides.
- Progress is saved on the device; the file is replaced in one step, so a power cut cannot corrupt it.

## Screenshots

The pictures below were taken from version 2.3.0 and still show the earlier home, session overview and step list screens, which 2.6 has removed in favour of the straight step-by-step path.

| | |
|---|---|
| <img src="docs/screenshots/01-trade-chooser.png" width="480" alt="Trade chooser with the start page"> | <img src="docs/screenshots/02-home.png" width="480" alt="Home with the six-session path"> |
| Choosing a trade | Home: the course as a six-stop path |
| <img src="docs/screenshots/03-session-overview.png" width="480" alt="Session overview"> | <img src="docs/screenshots/04-step-list.png" width="480" alt="Step list"> |
| Session overview: outcomes and what to prepare | Step list: jump to any step |
| <img src="docs/screenshots/05-step-link.png" width="480" alt="A step that opens a website"> | <img src="docs/screenshots/06-step-target.png" width="480" alt="The coach outlining a field on the real Google sign-up page"> |
| A step that opens a website | The real field outlined on the live page |
| <img src="docs/screenshots/07-step-example.png" width="480" alt="A step with a trade example"> | <img src="docs/screenshots/08-step-prompt.png" width="480" alt="A step with a copyable AI prompt"> |
| Trade-specific example | Copy-ready AI prompt |
| <img src="docs/screenshots/09-auto-install.png" width="480" alt="Offer to install OpenOffice automatically"> | <img src="docs/screenshots/10-step-checkpoint.png" width="480" alt="A checkpoint step"> |
| Offer to install OpenOffice | Checkpoint before the session is marked done |
| <img src="docs/screenshots/11-off-track.png" width="480" alt="Hint when the learner is on another site"> | <img src="docs/screenshots/12-connection-notice.png" width="480" alt="Notice when a page fails to load"> |
| Wrong site: one press reopens the right page | Page failed to load: retry |
| <img src="docs/screenshots/13-complete.png" width="480" alt="Session complete"> | <img src="docs/screenshots/14-glossary.png" width="480" alt="Computer glossary"> |
| Session complete | Computer glossary with filter |
| <img src="docs/screenshots/15-english-home.png" width="480" alt="Home in English"> | <img src="docs/screenshots/16-collapsed.png" width="480" alt="Coach collapsed to a small bar"> |
| English, including the browser and start page | Collapsed to a small bar to free the screen |

## Download and run

1. Download `TroLyHocMayTinh-2.6.1.exe` from [Releases](../../releases). It is a single portable file (about 110 MB); copy it to a USB stick if you like.
2. Double-click it. Nothing needs installing for the coach itself.
3. The file is not code-signed, so Windows SmartScreen may warn: choose **More info**, then **Run anyway**.

The coach needs Windows 10 or Windows 11, 64-bit, and an internet connection for sessions 1, 2, 5 and 6.

## OpenOffice installation

Sessions 2 to 4 and 7 need Apache OpenOffice. When it is missing, the coach offers **Cài đặt tự động** (Install automatically):

1. If `Apache_OpenOffice_4.1.17_Win_x86_install_en-US.exe` sits next to the coach's .exe (for example on the class USB stick) or in Downloads, and its checksum matches, it uses that file. Otherwise it downloads the official 4.1.17 Windows installer (143 MB) into Downloads from `downloads.apache.org`, falling back to the SourceForge mirror and then `archive.apache.org` (where Apache moves a version once a newer one is out). Redirects are followed, and a dropped connection resumes where it stopped.
2. It runs the installer only if the file's SHA-256 equals the value published by Apache (pinned in `main.js`).
3. It installs silently with the switches Apache uses for unattended installs (`/S /NCRC /GUILEVEL=qn /POSTREMOVE=ON /PARAM2="/norestart"`). Windows asks for administrator permission once; the learner presses Yes. If they press No (Windows error 1223, checked by number so it also works on Vietnamese Windows), the coach says so and offers to try again.
4. It waits for OpenOffice to appear (up to 10 minutes after a clean exit, 3 minutes after any other), because the wrapper can exit before setup finishes. If it never appears, the coach offers a button that opens the folder with the installer, and the manual steps, which the lesson still teaches.

## Windows support

The app is built on Electron 45, which supports 64-bit Windows 10 and Windows 11. (It moved from Electron 35, which stopped receiving security fixes in 2025; the built-in browser shows the open web, so the engine needs to stay patched.) It has been run on Windows 11 only; it has not yet been tried on a physical Windows 10 machine.

## Known limits

- Google sometimes refuses sign-in inside embedded browsers. Every step keeps a **Mở bằng trình duyệt khác** (Open in another browser) button for that case. It opens the computer's default browser (often Edge), which keeps its own sign-ins: sign out there at the end of class.
- Google sign-up may ask to scan a QR code and send a text from the learner's phone instead of sending a code. Session 1 explains both; the phone needs credit.
- On Windows 11, Smart App Control (on by default on some new PCs) can block the unsigned coach with no "Run anyway" option. Turn it off in Windows Security before class, or sign the release.
- The websites the course uses change over time. When a button cannot be found, the coach falls back to a general marker instead of pointing at the wrong thing.
- The automatic OpenOffice install has been verified up to the checksum: the real 143 MB installer downloads (resuming after a dropped connection) and its SHA-256 matches. The silent install now uses Apache's own unattended switches, but it has still not been run on a real machine; try it once before class.
- Version 2.6.1 runs on Electron 45. Run `npm start` once and click through a session before building the release.
- There is no auto-update; download a new release when one appears.

## Development

```bash
npm install
npm start        # run from source
npm run dist     # build the portable .exe into dist/
```

| File | What it holds |
|---|---|
| `content.js` | The curriculum: 7 sessions, every step, both languages, examples per trade |
| `glossary.js` | The bilingual computer glossary |
| `app.js`, `styles.css`, `index.html` | The coach panel, the browser bar and the linear course flow |
| `main.js`, `preload.js` | The single window, the embedded browser page, element highlighting, installer, progress storage |
| `start.html`, `start.js` | The start page shown in the coach browser |
| `DESIGN.md` | The design decisions: world, tokens, type, components, motion |

To change a lesson, edit the text in `content.js`; no code changes are needed.

## License

MIT, as declared in `package.json`. The bundled fonts, Lexend and IBM Plex Mono, are under the SIL Open Font License 1.1; their license texts are in `fonts/`.
