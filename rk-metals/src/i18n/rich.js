import { createElement, Fragment } from "react";

const TOKEN = /<(em|strong)>([\s\S]*?)<\/\1>|<br\s*\/?>/g;

// Turns a translated string with <em>, <strong> or <br> into React nodes
// (no dangerouslySetInnerHTML, so translations can never inject markup).
export const rich = (text) => {
  if (typeof text !== "string") return text;
  const nodes = [];
  let last = 0;
  let key = 0;
  let match;
  TOKEN.lastIndex = 0;
  while ((match = TOKEN.exec(text)) !== null) {
    if (match.index > last) nodes.push(createElement(Fragment, { key: key++ }, text.slice(last, match.index)));
    nodes.push(match[1] ? createElement(match[1], { key: key++ }, match[2]) : createElement("br", { key: key++ }));
    last = TOKEN.lastIndex;
  }
  if (last < text.length) nodes.push(createElement(Fragment, { key: key++ }, text.slice(last)));
  return nodes;
};
