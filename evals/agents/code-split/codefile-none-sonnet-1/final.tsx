const FILENAME = "storage.config.ts";

const SOURCE = `import { defineConfig } from "@acme/storage";

export default defineConfig({ bucket: process.env.ACME_BUCKET });`;

// 1-indexed line holding the bucket
const HIGHLIGHTED_LINE = 3;

export function ConfigExample() {
  const lines = SOURCE.split("\n");

  return (
    <figure style={{ margin: 0 }}>
      <figcaption style={{ fontFamily: "monospace", fontSize: 13, marginBottom: 4 }}>
        {FILENAME}
      </figcaption>
      <pre
        style={{
          margin: 0,
          padding: "12px 0",
          overflowX: "auto",
          background: "#0d1117",
          color: "#e6edf3",
          borderRadius: 6,
          fontSize: 14,
          lineHeight: 1.5,
        }}
      >
        <code>
          {lines.map((line, i) => {
            const n = i + 1;
            const highlighted = n === HIGHLIGHTED_LINE;
            return (
              <div
                key={n}
                data-highlighted={highlighted || undefined}
                style={{
                  display: "flex",
                  padding: "0 16px",
                  background: highlighted ? "rgba(255, 213, 79, 0.18)" : undefined,
                  boxShadow: highlighted ? "inset 3px 0 0 #ffd54f" : undefined,
                }}
              >
                <span
                  aria-hidden="true"
                  style={{ width: 24, flexShrink: 0, opacity: 0.5, userSelect: "none" }}
                >
                  {n}
                </span>
                <span style={{ whiteSpace: "pre" }}>{line || " "}</span>
              </div>
            );
          })}
        </code>
      </pre>
    </figure>
  );
}
