// 상단 메뉴에서 지금 화면이 어느 칸인지 고르는 규칙. 실행: node --test tests/*.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { navKey } from "../site/js/nav.js";

test("각 영역의 하위 화면도 같은 칸으로 표시한다", () => {
  assert.equal(navKey("/after/start"), "after");
  assert.equal(navKey("/after/d2"), "after");
  assert.equal(navKey("/before/sangjo/s12"), "sangjo");
  assert.equal(navKey("/note"), "home");
  assert.equal(navKey("/note/will"), "home");
  assert.equal(navKey("/note/write/3"), "home");
  assert.equal(navKey("/note/kit"), "kit");
  assert.equal(navKey("/note/keepers"), "keepers");
  assert.equal(navKey("/help"), "help");
});

test("첫 화면은 내 노트, 메뉴에 없는 화면은 어느 칸도 아니다", () => {
  assert.equal(navKey("/"), "home");
  assert.equal(navKey("/before"), null);
  assert.equal(navKey("/privacy"), null);
});

test("이름이 비슷한 다른 경로를 잘못 고르지 않는다", () => {
  assert.equal(navKey("/afterwards"), null);
  assert.equal(navKey("/notes"), null);
});
