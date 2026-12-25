// 상단 고정 메뉴. 메인은 인생 노트이고 나머지는 "메뉴" 단추 안에 있다.
// 메뉴 자체는 index.html 에 있고, 여기서는 여닫기와 지금 화면에 해당하는 칸 표시만 맡는다.
export const NAV = [
  { key: "kit", prefix: "/note/kit" },
  { key: "keepers", prefix: "/note/keepers" },
  { key: "backup", prefix: "/note/backup" },
  { key: "home", prefix: "/note" },
  { key: "after", prefix: "/after" },
  { key: "halls", prefix: "/before/halls" },
  { key: "sangjo", prefix: "/before/sangjo" },
  { key: "rites", prefix: "/before/rites" },
  { key: "help", prefix: "/help" },
  { key: "about", prefix: "/about" },
];

// 더 자세한 주소를 앞에 두어 먼저 맞는 칸을 고른다. 첫 화면은 "내 노트".
export function navKey(path) {
  if (path === "/") return "home";
  return NAV.find((n) => path === n.prefix || path.startsWith(n.prefix + "/"))?.key ?? null;
}

export function syncNav(nav, path, started) {
  const cur = navKey(path);
  for (const a of nav.querySelectorAll("a[data-nav]")) {
    if (a.dataset.nav === cur) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  }
  // 처음이면 몇 가지 질문부터, 이미 시작했으면 바로 할 일로
  const after = nav.querySelector('a[data-nav="after"]');
  if (after) after.href = started ? "#/after/h0" : "#/after/start";
}

export function bindMenu(nav) {
  const btn = nav.querySelector("#menu-btn"), menu = nav.querySelector("#menu");
  const open = (on) => {
    menu.hidden = !on;
    btn.setAttribute("aria-expanded", on);
    btn.textContent = on ? "닫기" : "메뉴";
  };
  btn.addEventListener("click", () => open(menu.hidden));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) open(false); });
  document.addEventListener("click", (e) => { if (!menu.hidden && !nav.contains(e.target)) open(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) { open(false); btn.focus(); } });
  window.addEventListener("hashchange", () => open(false));
}
