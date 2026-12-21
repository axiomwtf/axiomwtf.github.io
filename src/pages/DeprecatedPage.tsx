export function DeprecatedPage({ search }: { search: string }) {
  const name = (new URLSearchParams(search).get("tool") || "")
    .trim()
    .slice(0, 64);
  const jiggle = name.toLowerCase() === "jiggle";
  return (
    <div className="wrap notice" id="message">
      <small>Archive</small>
      <h1 tabIndex={-1}>{jiggle ? "Jiggle" : name || "Tool"} deprecated.</h1>
      {jiggle && (
        <p>
          The Jiggle repository has been archived. Its code and history remain
          public. Poly replaces Jiggle.
        </p>
      )}
      <a href={jiggle ? "/poly" : "/#tools"}>
        {jiggle ? "Explore poly" : "Explore our tools"} →
      </a>
    </div>
  );
}
