// 첫 화면. 메인 서비스는 "나의 인생 노트"(2026-11-06 결정).
// 이미 쓰기 시작한 분에게는 소개 대신 내 노트를 바로 연다. 처음 온 분에게는 시작 단추와 이유 세 가지를 보인다.
// 장례 안내와 비교 화면은 "메뉴" 안에 있다(2026-12-25 개편).
// 가족을 막 떠나보낸 분이 길을 잃지 않도록 맨 위에 장례 절차 안내로 가는 줄을 늘 둔다(상주 도움 최우선).
import { get } from "../store.js";
import { esc, footer } from "../ui.js";
import { noteProgress, renderCover } from "./note.js?v=20261225d";

const WHY = [
  ["가족이 헤매지 않아요", "어떤 인사를 바랐는지, 누구에게 알려야 하는지 짐작하지 않아도 됩니다."],
  ["내 이야기를 내 말로 남겨요", "살아온 길, 고마운 사람, 꼭 하고 싶은 말을 직접 적어 둡니다."],
  ["흩어진 것이 한 권에 모여요", "은행·보험·계정이 어디 있는지 이 노트 하나면 찾을 수 있어요."],
];

const CHAPTERS = ["나의 이야기", "마음 전하기", "소식 전할 분들", "나다운 마지막 인사", "내 치료에 대한 결정", "재산과 상속", "내 디지털 생활", "노트 지킴이"];

export function render(root) {
  const after = get("started", false) ? "#/after/h0" : "#/after/start";
  const urgent = `<a class="urgent" href="${after}">가족을 막 떠나보내셨나요? <b>장례 절차 안내 →</b></a>`;
  if (noteProgress().started) {
    renderCover(root);
    root.insertAdjacentHTML("afterbegin", urgent);
    return;
  }
  root.innerHTML = `
  ${urgent}
  <main class="home">
    <div class="lb">나의 인생 노트</div>
    <h1 style="margin-top:14px">왜 지금<br>인생 노트일까요?</h1>

    <p class="lead">한 번에 질문 하나씩, 말로도 적을 수 있어요. 답하기 어려우면 건너뛰면 됩니다.</p>
    <a class="btn" href="#/note/write/1">노트 시작하기</a>
    <p class="small" style="text-align:center;margin-top:10px">회원가입 없이 이 기기에만 저장 · 언제든 고칠 수 있어요</p>

    <ol class="why3">${WHY.map(([t, d], i) => `<li><span class="why-no">${i + 1}</span><div><b>${esc(t)}</b><p>${esc(d)}</p></div></li>`).join("")}</ol>

    <h3>노트에 담기는 것</h3>
    <ol class="chlist">${CHAPTERS.map((c) => `<li>${esc(c)}</li>`).join("")}</ol>
    <p style="margin-top:20px"><a class="ul" href="#/note">원하는 장부터 골라 쓰기</a></p>
  </main>
  ${footer()}`;
}
