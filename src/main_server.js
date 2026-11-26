import { render as svelteRender } from "svelte/server";
import App from "./App.svelte";

export const SSR_HEAD_START = "ssr-head-start";
export const SSR_HEAD_END = "ssr-head-end";

// Keeps the Svelte 3 SSR contract used by ../blog-server (SvelteRenderer):
// App.render(props) => { head, html, css: { code } }.
// Components have no <style> blocks, so css.code is empty (as before).
// The head is wrapped in markers so the client can replace it on mount
// (see main_ssr.js); Svelte 3 did this via data-svelte attributes.
export function render(props) {
  const { head, body } = svelteRender(App, { props });
  return {
    head: `<!--${SSR_HEAD_START}-->${head}<!--${SSR_HEAD_END}-->`,
    html: body,
    css: { code: "" },
  };
}
