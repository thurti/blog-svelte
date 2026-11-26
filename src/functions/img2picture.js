import { mount, unmount } from "svelte";
import Picture from "../components/Picture.svelte";

export function img2picture(html, sizes = []) {
  if (typeof document === "undefined") return html; //nodejs ssr

  // <picture> with any attributes (eg. style="max-width:600px") wrapping a single <img>
  const images = html.match(/<picture(?:\s[^>]*)?>\s*<img[^>]*\/?>\s*<\/picture>/g);
  const tmp = document.createElement('div');

  images?.forEach(image => {
    tmp.innerHTML = image.replace(/src="[^"]*"/g, ""); //remove src to prevent loading lo-res img
    const original = tmp.querySelector('picture');
    const img = tmp.querySelector('img');

    const props = {
      classname: img.className,
      src: `${img.dataset.path}/${img.dataset.file}`,
      alt: img.alt,
      width: img.width,
      height: img.height,
      sizes: sizes
    };

    // mount() renders the markup and attributes synchronously. Don't add
    // flushSync() here: this runs during the parent component's init, and
    // flushing there breaks the parent's effects (use:prism, <title>).
    const p = mount(Picture, { target: tmp, props: props });
    const rendered = tmp.querySelector("picture:nth-child(2)");

    // keep attributes of the original <picture> (eg. style); merge classes
    for (const { name, value } of original.attributes) {
      if (name === "class") rendered.classList.add(...original.classList);
      else rendered.setAttribute(name, value);
    }

    const picture = rendered.outerHTML.replace("data-src", "src");
    html = html.replace(image, picture);

    unmount(p);
  });
  
  tmp.remove();

  return html;
}