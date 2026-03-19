export default function LoadingDots() {
  return (
    <div className="flex items-center gap-3 px-4 py-3">
      {/* Emperor seal avatar */}
      <div
        className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs"
        style={{
          border: "1px solid var(--border-gold-strong)",
          background: "var(--bg-surface)",
          fontFamily: "var(--font-cinzel)",
          color: "var(--gold-primary)",
          fontSize: "10px",
          letterSpacing: "0.05em",
        }}
      >
        MA
      </div>

      <div className="flex items-center gap-2">
        <span
          style={{
            fontFamily: "var(--font-fell)",
            fontSize: "13px",
            fontStyle: "italic",
            color: "var(--text-muted)",
          }}
        >
          The Emperor reflects
        </span>
        <div className="flex gap-1 items-center">
          <span className="dot" />
          <span className="dot" />
          <span className="dot" />
        </div>
      </div>
    </div>
  );
}