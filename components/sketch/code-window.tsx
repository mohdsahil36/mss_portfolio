// Decorative code card. aria-hidden because the same facts appear as plain text in the hero.
// Lines are kept short so the card never wraps at the narrowest column width.

type Token = { t: string; k?: "kw" | "str" | "key" | "punc" | "bool" };

const lines: Token[][] = [
  [{ t: "const ", k: "kw" }, { t: "sahil" }, { t: " = {", k: "punc" }],
  [{ t: "  role", k: "key" }, { t: ": ", k: "punc" }, { t: '"frontend"', k: "str" }, { t: ",", k: "punc" }],
  [{ t: "  stack", k: "key" }, { t: ": ", k: "punc" }, { t: '"next + node"', k: "str" }, { t: ",", k: "punc" }],
  [{ t: "  focus", k: "key" }, { t: ": ", k: "punc" }, { t: '"impact"', k: "str" }, { t: ",", k: "punc" }],
  [{ t: "  shipping", k: "key" }, { t: ": ", k: "punc" }, { t: "true", k: "bool" }, { t: ",", k: "punc" }],
  [{ t: "};", k: "punc" }],
];

const tone: Record<NonNullable<Token["k"]> | "id", string> = {
  kw: "text-[var(--sk-muted)] italic",
  key: "text-[var(--sk-muted)]",
  str: "text-[var(--sk-ink)]",
  bool: "text-[var(--sk-ink)] underline decoration-dotted underline-offset-4",
  punc: "text-[var(--sk-muted)]",
  id: "text-[var(--sk-ink)]",
};

export function CodeWindow() {
  return (
    <div aria-hidden="true" className="flex h-full flex-col">
      <pre className="flex-1 font-mono text-[0.74rem] leading-[1.9]">
        {lines.map((line, i) => (
          <span key={i} className="flex">
            <span className="mr-4 w-3 select-none text-right text-[var(--sk-muted)] opacity-50">
              {i + 1}
            </span>
            <span>
              {line.map((tok, j) => (
                <span key={j} className={tone[tok.k ?? "id"]}>
                  {tok.t}
                </span>
              ))}
              {i === lines.length - 1 ? (
                <span className="sk-blink ml-1 inline-block h-[1.05em] w-[0.5em] translate-y-[0.2em] bg-[var(--sk-ink)] opacity-70" />
              ) : null}
            </span>
          </span>
        ))}
      </pre>
    </div>
  );
}
