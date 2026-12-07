// 말로 적기: 글 적는 칸(textarea.memo) 아래에 "말로 적기" 버튼을 붙인다.
// 브라우저 음성 인식(Web Speech API)을 쓰며, 지원하지 않는 브라우저에서는 버튼을 보이지 않는다.
// 녹음 파일은 남기지 않고, 받아 적은 글자만 칸에 이어 붙인다.
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

let active = null; // { rec, btn, ta }

function stop() {
  if (!active) return;
  try { active.rec.stop(); } catch { /* 이미 멈춤 */ }
}

function setIdle(btn) {
  btn.classList.remove("on");
  btn.textContent = "🎤 말로 적기";
  btn.setAttribute("aria-pressed", "false");
}

function start(btn, ta) {
  if (active) { const same = active.btn === btn; stop(); if (same) return; }
  const rec = new SR();
  rec.lang = "ko-KR";
  rec.continuous = true;
  rec.interimResults = false;
  active = { rec, btn, ta };
  btn.classList.add("on");
  btn.textContent = "■ 그만 듣기";
  btn.setAttribute("aria-pressed", "true");

  rec.onresult = (e) => {
    let said = "";
    for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) said += e.results[i][0].transcript;
    said = said.trim();
    if (!said) return;
    const v = ta.value;
    ta.value = v + (v && !/\s$/.test(v) ? " " : "") + said;
    ta.dispatchEvent(new Event("input", { bubbles: true })); // 기존 저장 로직이 그대로 돈다
  };
  rec.onerror = (e) => {
    const msg = btn.parentElement.querySelector(".voice-msg");
    if (msg) msg.textContent = e.error === "not-allowed" || e.error === "service-not-allowed"
      ? "마이크 사용을 허락해 주셔야 말로 적을 수 있어요."
      : e.error === "no-speech" ? "목소리가 들리지 않았어요. 다시 눌러 말씀해 주세요." : "";
  };
  rec.onend = () => { setIdle(btn); if (active?.rec === rec) active = null; };
  try { rec.start(); } catch { setIdle(btn); active = null; }
}

function attach(ta) {
  if (ta.dataset.voice) return;
  ta.dataset.voice = "1";
  const box = document.createElement("div");
  box.className = "voice";
  box.innerHTML = `<button type="button" class="voice-btn" aria-pressed="false">🎤 말로 적기</button><span class="voice-msg small" aria-live="polite"></span>`;
  ta.after(box);
  box.querySelector("button").addEventListener("click", (e) => { box.querySelector(".voice-msg").textContent = ""; start(e.currentTarget, ta); });
}

export function initVoice() {
  if (!SR) return;
  const scan = () => document.querySelectorAll("textarea.memo").forEach(attach);
  scan();
  new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  window.addEventListener("hashchange", stop); // 화면을 옮기면 듣기를 멈춘다
}
