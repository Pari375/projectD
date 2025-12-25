import { useState } from "react";

export default function Letters() {
  const letters = [
    {
      title: "When things feel heavy",
      body: "You don’t have to carry everything at once. It’s okay to put things down for a while.",
    },
    {
      title: "When you feel lost",
      body: "Not knowing is not a failure. It’s just a quiet pause before the next step shows itself.",
    },
    {
      title: "When you forget your worth",
      body: "You matter more than you realise, even on the days you feel small or invisible.",
    },
  ];

  const [open, setOpen] = useState(null);

  if (open !== null) {
    return (
      <div className="screen">
        <h1>{letters[open].title}</h1>
        <p>{letters[open].body}</p>

        <p
          className="subtle-note"
          style={{ marginTop: "24px", cursor: "pointer" }}
          onClick={() => setOpen(null)}
        >
          Close
        </p>
      </div>
    );
  }

  return (
    <div className="screen" style={{ justifyContent: "flex-start" }}>
      {letters.map((letter, i) => (
        <div
          key={i}
          onClick={() => setOpen(i)}
          style={{
            width: "100%",
            background: "var(--bg-soft)",
            borderRadius: "12px",
            padding: "14px",
            marginBottom: "14px",
            cursor: "pointer",
            border: "1px solid var(--border-soft)",
          }}
        >
          <strong>{letter.title}</strong>
        </div>
      ))}
    </div>
  );
}
