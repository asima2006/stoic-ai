const QUESTIONS = [
  { label: "On anger", text: "How do I deal with my anger and frustration?" },
  { label: "On suffering", text: "What is the purpose of suffering and hardship?" },
  { label: "On death", text: "How should I face death — my own, and others'?" },
  { label: "On purpose", text: "How does one find meaning in daily work?" },
  { label: "On opinion", text: "How do I stop caring what others think of me?" },
  { label: "On time", text: "I feel like I am wasting my life. What would you say?" },
];

interface SuggestedQuestionsProps {
  onSelect: (question: string) => void;
}

export default function SuggestedQuestions({ onSelect }: SuggestedQuestionsProps) {
  return (
    <div className="flex flex-col items-center justify-center flex-1 px-6 py-12 gap-10">
      {/* Emperor seal */}
      <div className="flex flex-col items-center gap-4">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center"
          style={{
            border: "1px solid var(--border-gold-strong)",
            background: "var(--bg-surface)",
            fontFamily: "var(--font-cinzel)",
            color: "var(--gold-primary)",
            fontSize: "20px",
            letterSpacing: "0.05em",
            fontWeight: 600,
          }}
        >
          MA
        </div>
        <div className="text-center">
          <p
            style={{
              fontFamily: "var(--font-cinzel)",
              fontSize: "11px",
              letterSpacing: "0.3em",
              color: "var(--text-muted)",
              textTransform: "uppercase",
            }}
          >
            Marcus Aurelius
          </p>
          <p
            style={{
              fontFamily: "var(--font-fell)",
              fontSize: "13px",
              fontStyle: "italic",
              color: "var(--text-muted)",
            }}
          >
            Emperor of Rome · Stoic Philosopher
          </p>
        </div>
      </div>

      {/* Divider */}
      <div
        className="w-32 h-px"
        style={{ background: "linear-gradient(to right, transparent, var(--gold-dim), transparent)" }}
      />

      {/* Prompt */}
      <p
        style={{
          fontFamily: "var(--font-fell)",
          fontSize: "15px",
          fontStyle: "italic",
          color: "var(--text-muted)",
          textAlign: "center",
        }}
      >
        Put any question to the Emperor, or begin with one of these:
      </p>

      {/* Question chips */}
      <div className="flex flex-wrap gap-3 justify-center max-w-lg">
        {QUESTIONS.map((q) => (
          <button
            key={q.label}
            onClick={() => onSelect(q.text)}
            className="px-4 py-2 transition-all duration-200"
            style={{
              border: "1px solid var(--border-gold)",
              background: "transparent",
              fontFamily: "var(--font-cinzel)",
              fontSize: "11px",
              letterSpacing: "0.15em",
              color: "var(--gold-primary)",
              textTransform: "uppercase",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background =
                "rgba(201,168,76,0.08)";
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "var(--gold-primary)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "transparent";
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "var(--border-gold)";
            }}
          >
            {q.label}
          </button>
        ))}
      </div>
    </div>
  );
}