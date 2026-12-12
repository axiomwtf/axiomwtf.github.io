/** Sets the document title and description for the page that is now showing. */
export function setPageMeta(title: string, description: string): void {
  document.title = title;
  const tag = document.querySelector('meta[name="description"]');
  if (tag) tag.setAttribute("content", description);
}
