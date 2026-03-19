import { UIMessage } from "ai";

interface MessageBubbleProps {
  message: UIMessage;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";
  const content = message.parts
    .filter((part) => part.type === "text")
    .map((part) => part.text)
    .join("\n")
    .trim();

  if (isUser) {
    return (
      <div className="message-in flex justify-end px-4 py-1">
        <div
          className="max-w-[70%] px-4 py-3"
          style={{
            background: "rgba(201, 168, 76, 0.08)",
            border: "1px solid var(--border-gold)",
            fontFamily: "var(--font-fell)",
            fontSize: "15px",
            color: "var(--text-primary)",
            lineHeight: 1.65,
          }}
        >
          {content}
        </div>
      </div>
    );
  }

  // AI message — split content to render italic citation at bottom
  const citationMatch = content.match(/(\*—[^*]+\*)\s*$/);
  const mainText = citationMatch
    ? content.slice(0, content.lastIndexOf(citationMatch[1])).trim()
    : content;
  const citation = citationMatch ? citationMatch[1].replace(/\*/g, "") : null;

  return (
    <div className="message-in flex items-start gap-3 px-4 py-2">
      {/* Emperor avatar */}
      <div
        className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1 text-xs"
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

      <div className="flex flex-col gap-2 max-w-[80%]">
        <div
          className="px-4 py-4"
          style={{
            background: "var(--bg-surface)",
            border: "1px solid var(--border-gold)",
            fontFamily: "var(--font-fell)",
            fontSize: "15px",
            color: "var(--text-primary)",
            lineHeight: 1.75,
          }}
        >
          {/* Render paragraphs */}
          {mainText.split("\n\n").map((para: string, i: number) => (
            <p key={i} style={{ marginBottom: i < mainText.split("\n\n").length - 1 ? "12px" : 0 }}>
              {para.trim()}
            </p>
          ))}
        </div>

        {/* Citation */}
        {citation && (
          <p
            style={{
              fontFamily: "var(--font-fell)",
              fontSize: "12px",
              fontStyle: "italic",
              color: "var(--text-muted)",
              textAlign: "right",
              letterSpacing: "0.02em",
            }}
          >
            {citation}
          </p>
        )}
      </div>
    </div>
  );
}