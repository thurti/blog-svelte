import { Marked } from "marked";
import { gfmHeadingId } from "marked-gfm-heading-id";

// marked >= 8 no longer adds heading ids; posts link to #heading anchors.
const markdown = new Marked(gfmHeadingId());

export const parseMarkdown = (src) => markdown.parse(src);
