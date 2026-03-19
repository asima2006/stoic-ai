"use client";

import { DefaultChatTransport } from "ai";
import { useChat } from "@ai-sdk/react";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import MessageBubble from "./MessageBubble";
import LoadingDots from "./LoadingDots";
import SuggestedQuestions from "./SuggestedQuestions";

export default function ChatInterface() {
  const router = useRouter();
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const [inputValue, setInputValue] = useState("");

  const { messages, status, error, sendMessage, regenerate } = useChat({
    transport: new DefaultChatTransport({
      api: "/api/chat",
    }),
  });

  const isLoading = status === "submitted" || status === "streaming";

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSubmit = async () => {
    const text = inputValue.trim();
    if (!text || isLoading) return;
    setInputValue("");
    await sendMessage({ text });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleSuggestedQuestion = async (question: string) => {
    await sendMessage({ text: question });
  };

  const isEmpty = messages.length === 0 && !isLoading;

  return (
    <div
      className="flex flex-col h-screen"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* ── HEADER ── */}
      <header
        className="flex items-center justify-between px-6 py-4 shrink-0"
        style={{
          borderBottom: "1px solid var(--border-gold)",
          background: "var(--bg-secondary)",
        }}
      >
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push("/")}
            style={{
              fontFamily: "var(--font-cinzel)",
              fontSize: "9px",
              letterSpacing: "0.3em",
              color: "var(--text-muted)",
              background: "none",
              border: "none",
              cursor: "pointer",
              textTransform: "uppercase",
            }}
          >
            ← Back
          </button>
          <div
            className="w-px h-5"
            style={{ background: "var(--border-gold)" }}
          />
          <div>
            <h1
              style={{
                fontFamily: "var(--font-cinzel)",
                fontSize: "16px",
                fontWeight: 700,
                color: "var(--gold-primary)",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                lineHeight: 1,
              }}
            >
              Stoic.ai
            </h1>
          </div>
        </div>

        <div className="text-right">
          <p
            style={{
              fontFamily: "var(--font-cinzel)",
              fontSize: "10px",
              letterSpacing: "0.2em",
              color: "var(--text-muted)",
              textTransform: "uppercase",
            }}
          >
            Marcus Aurelius
          </p>
          <p
            style={{
              fontFamily: "var(--font-fell)",
              fontSize: "11px",
              fontStyle: "italic",
              color: "var(--text-muted)",
            }}
          >
            Emperor of Rome · 161–180 AD
          </p>
        </div>
      </header>

      {/* ── MESSAGE AREA ── */}
      <div className="flex-1 overflow-y-auto">
        {isEmpty ? (
          <SuggestedQuestions onSelect={handleSuggestedQuestion} />
        ) : (
          <div className="py-4 flex flex-col gap-1">
            {messages.map((m) => (
              <MessageBubble key={m.id} message={m} />
            ))}
            {isLoading && <LoadingDots />}

            {/* Error state */}
            {error && (
              <div className="flex flex-col items-center gap-4 py-8 px-6">
                <p
                  style={{
                    fontFamily: "var(--font-fell)",
                    fontSize: "14px",
                    fontStyle: "italic",
                    color: "var(--text-muted)",
                    textAlign: "center",
                    maxWidth: "400px",
                  }}
                >
                  &ldquo;Confine yourself to the present.&rdquo; The way forward has been obscured - let us try again.
                </p>
                <button
                  onClick={() => regenerate()}
                  className="btn-gold px-6 py-2 text-xs"
                >
                  Retry
                </button>
              </div>
            )}

            <div ref={bottomRef} />
          </div>
        )}
      </div>

      {/* ── INPUT AREA ── */}
      <div
        className="shrink-0 px-4 py-4"
        style={{
          borderTop: "1px solid var(--border-gold)",
          background: "var(--bg-secondary)",
        }}
      >
        <div
          className="flex items-end gap-3 max-w-3xl mx-auto"
          style={{
            border: "1px solid var(--border-gold)",
            background: "var(--bg-surface)",
            padding: "2px 4px 2px 12px",
          }}
        >
          <textarea
            ref={inputRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={1}
            placeholder="Put your question to the Emperor..."
            disabled={isLoading}
            style={{
              flex: 1,
              background: "transparent",
              border: "none",
              outline: "none",
              resize: "none",
              fontFamily: "var(--font-fell)",
              fontSize: "15px",
              fontStyle: "italic",
              color: "var(--text-primary)",
              padding: "10px 0",
              lineHeight: 1.5,
              minHeight: "42px",
              maxHeight: "120px",
              overflowY: "auto",
            }}
            onInput={(e) => {
              const el = e.currentTarget;
              el.style.height = "auto";
              el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
            }}
          />

          <button
            onClick={handleSubmit}
            disabled={!inputValue.trim() || isLoading}
            style={{
              fontFamily: "var(--font-cinzel)",
              fontSize: "10px",
              letterSpacing: "0.2em",
              color: inputValue.trim() && !isLoading ? "var(--gold-primary)" : "var(--text-muted)",
              background: "none",
              border: "none",
              cursor: inputValue.trim() && !isLoading ? "pointer" : "default",
              padding: "10px 8px",
              textTransform: "uppercase",
              transition: "color 0.2s",
              alignSelf: "flex-end",
              marginBottom: "1px",
            }}
          >
            Send
          </button>
        </div>

        <p
          className="text-center mt-2"
          style={{
            fontFamily: "var(--font-cinzel)",
            fontSize: "9px",
            letterSpacing: "0.2em",
            color: "var(--text-muted)",
            textTransform: "uppercase",
            opacity: 0.5,
          }}
        >
          Press Enter to send · Shift+Enter for new line
        </p>
      </div>
    </div>
  );
}