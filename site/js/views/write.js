// 이어 쓰기 (#/note/write/번호). 한 화면에 질문 하나씩 보여 주고 "다음"으로 넘긴다.
// 질문마다 주소가 달라 휴대폰의 뒤로 가기로도 앞 질문에 갈 수 있다. 저장 키는 각 장 화면과 같다.
import { looksLikeBequest, looksLikeSecretNumber } from "../lifenote.js?v=20261225d";
import { noteSet } from "../notestore.js";
import { get, set } from "../store.js";
import { esc, footer, top } from "../ui.js";

export const valueOf = (q) => String(get(q.key, {})[q.id] ?? "");
export const answered = (q) => valueOf(q).trim() !== "";

export function renderWrite(root, n, questions) {
  if (n === "done") return renderDone(root, questions);
  const i = Math.min(Math.max((parseInt(n, 10) || 1) - 1, 0), questions.length - 1);
  const q = questions[i];
  set("note.pos", i);
  const val = valueOf(q);
  const part = questions.filter((x) => x.part === q.part);
  const next = i + 1 < questions.length ? `#/note/write/${i + 2}` : "#/note/write/done";

  root.innerHTML = `${top({ back: "#/", backLabel: "내 노트", right: `<span class="small">적는 대로 저장돼요</span>` })}
  <main class="wr">
    <div class="wr-p"><span>${esc(q.part)}</span><span>${part.indexOf(q) + 1} / ${part.length}</span></div>
    <div class="bar"><div style="width:${((part.indexOf(q) + 1) / part.length) * 100}%"></div></div>
    <h1 id="wq">${esc(q.ask || q.q)}</h1>
    ${q.why ? `<p class="lead">${esc(q.why)}</p>` : ""}
    ${q.opts
      ? `<div class="wr-opts" role="group" aria-labelledby="wq">${q.opts.map((o) => `<button class="chip" data-v="${esc(o)}" aria-pressed="${val === o}">${esc(o)}</button>`).join("")}</div>`
      : `<textarea class="search memo" id="wa" aria-labelledby="wq" rows="${q.area ? 6 : 3}" placeholder="${esc(q.ph || "")}">${esc(val)}</textarea>`}
    <p class="small warn" id="w-num" hidden>번호처럼 보이는 숫자가 있어요. 비밀번호·계좌번호·주민등록번호는 적지 마세요.</p>
    <p class="small warn" id="w-will" hidden>재산에 관한 뜻은 이 글로는 효력이 없어요. <a href="#/note/will">내 뜻을 법대로 남기는 방법</a>을 보세요.</p>
    <div class="wr-nav">
      ${i > 0 ? `<a class="btn ghost" href="#/note/write/${i}">이전</a>` : ""}
      <a class="btn" id="w-next" href="${next}"></a>
    </div>
  </main>${footer()}`;

  const $ = (s) => root.querySelector(s);
  const page = $("main");
  const refresh = () => {
    if (!page.isConnected) return; // 말로 적은 글자가 화면을 넘긴 뒤 도착하면 저장만 한다
    const v = valueOf(q);
    $("#w-next").textContent = v.trim() ? "다음" : "건너뛰기";
    $("#w-num").hidden = !(q.guard && looksLikeSecretNumber(v));
    $("#w-will").hidden = !(q.key === "note.messages" && looksLikeBequest(v));
  };
  const save = (v) => {
    noteSet(q.key, { ...get(q.key, {}), [q.id]: v });
    refresh();
  };
  $("#wa")?.addEventListener("input", (e) => save(e.target.value));
  $(".wr-opts")?.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    const on = b.getAttribute("aria-pressed") !== "true";
    root.querySelectorAll(".wr-opts .chip").forEach((x) => x.setAttribute("aria-pressed", on && x === b));
    save(on ? b.dataset.v : "");
  });
  refresh();
}

function renderDone(root, questions) {
  const left = questions.filter((q) => !answered(q)).length;
  root.innerHTML = `${top({ back: "#/", backLabel: "내 노트" })}
  <main class="wr">
    <h1>질문을 끝까지<br>보셨어요</h1>
    <p class="lead">${left ? `비워 둔 질문이 ${left}개 있어요. 떠오를 때 언제든 이어서 적으면 됩니다.` : "모든 질문에 답을 적으셨어요."}</p>
    <h3>이어서 하면 좋은 일</h3>
    <a class="row" href="#/note/people">소식 전할 분들 적기 <i>›</i></a>
    <a class="row" href="#/note/portrait">나를 기억할 사진 고르기 <i>›</i></a>
    <a class="row" href="#/note/keepers">노트 지킴이 정하기 <i>›</i></a>
    <div style="margin-top:28px"><a class="btn" href="#/note/kit">가족에게 건네는 노트 만들기</a></div>
    <p style="text-align:center;margin-top:16px"><a class="ul sub" href="#/">내 노트로 돌아가기</a></p>
  </main>${footer()}`;
}
