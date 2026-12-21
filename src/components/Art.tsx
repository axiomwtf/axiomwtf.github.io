const letters = [
  [
    "011111110",
    "011111111",
    "000000111",
    "011111111",
    "111000111",
    "111000111",
    "111111111",
    "011111111",
  ],
  [
    "111000111",
    "111000111",
    "011101110",
    "001111100",
    "001111100",
    "011101110",
    "111000111",
    "111000111",
  ],
  [
    "111",
    "111",
    "000",
    "000",
    "111",
    "111",
    "111",
    "111",
    "111",
    "111",
    "111",
    "111",
  ],
  [
    "011111110",
    "111111111",
    "111000111",
    "111000111",
    "111000111",
    "111000111",
    "111111111",
    "011111110",
  ],
  [
    "111110111110",
    "111111111111",
    "111011110111",
    "111011110111",
    "111011110111",
    "111011110111",
    "111011110111",
    "111011110111",
  ],
];
let start = 0,
  path = "";
for (let rows of letters) {
  rows.forEach((row, j) =>
    [...row].forEach((v, i) => {
      if (v === "1")
        path += "M" + (start + i) + " " + (j + 12 - rows.length) + "h1v1h-1Z";
    }),
  );
  start += rows[0].length + 1.6;
}

export function Wordmark() {
  return (
    <svg viewBox={"-0.6 -0.55 " + (start - 0.2) + " 14"} aria-hidden="true">
      <path
        d={path}
        stroke="#281b47"
        strokeWidth=".74"
        transform="translate(0 .87)"
        fill="#281b47"
      />
      <path d={path} stroke="#281b47" strokeWidth=".74" fill="#281b47" />
      <path
        d={path}
        stroke="#eab1ac"
        strokeWidth=".06"
        fill="#eab1ac"
        transform="translate(0 .31)"
      />
      <path d={path} stroke="#fff7df" strokeWidth=".06" fill="#fff7df" />
    </svg>
  );
}
export function Arrow() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path fill="currentColor" d="M2 1h13v13h-3V6L3 15l-2-2 9-9H2Z" />
    </svg>
  );
}
export function Mountain() {
  return (
    <svg viewBox="0 0 36 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M0 22v-4h3v-4h3v-4h3V6h3V2h4v4h3v4h3v4h3v4h3v4h-9v-4h-3v-4h-4v4H9v4ZM30 22v-5h-3v-4h-3V9h4v3h3v4h3v3h2v3Z"
      />
      <path fill="#ffcf8a" d="M28 0h2v3h3v2h-3v3h-2V5h-3V3h3Z" />
    </svg>
  );
}
