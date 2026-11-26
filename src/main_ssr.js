import { mount } from "svelte";
import App from "./App.svelte";

// The SSR markup is placed inside <noscript> (see public/index.html), so there
// is nothing to hydrate when JS runs. Svelte 3's `hydrate: true` discarded the
// body content and rendered from scratch; Svelte 5's hydrate() would fail on the
// missing hydration markers, so mount() is the equivalent.
//
// Svelte 3 also replaced the server-rendered <svelte:head> tags on hydration.
// mount() would append a second set, so remove the SSR head first
// (markers are added in main_server.js).
function removeSsrHead() {
  let node = document.head.firstChild;
  let inside = false;

  while (node) {
    const next = node.nextSibling;
    const isComment = node.nodeType === Node.COMMENT_NODE;

    if (isComment && node.data === "ssr-head-start") inside = true;
    if (inside) node.remove();
    if (isComment && node.data === "ssr-head-end") break;

    node = next;
  }
}

removeSsrHead();

const app = mount(App, {
  target: document.body
});

export default app;
