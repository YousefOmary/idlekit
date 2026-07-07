/** Tiny DOM helpers. The only file allowed to create elements imperatively. */

/**
 * Creates an HTML element of the given tag with an optional class and text
 * content. Returns the element (not attached to the document).
 */
export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className = '',
  text = '',
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}
