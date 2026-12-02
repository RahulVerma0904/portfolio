"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  type FormEvent,
  type KeyboardEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { MessageSquare, Send, Sparkles, X } from "lucide-react";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const INITIAL_MESSAGE: ChatMessage = {
  role: "assistant",
  content:
    "Hi! I'm Rahul's AI assistant powered by Gemini. Ask me anything about his skills, education, projects, or how to contact him.",
};

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) setIsOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const sendMessage = useCallback(
    async (retryMessages?: ChatMessage[]) => {
      const messagesToSend = retryMessages ?? [
        ...messages,
        { role: "user" as const, content: input.trim() },
      ];

      if (!retryMessages) {
        if (!input.trim()) return;
        setMessages(messagesToSend);
        setInput("");
      }

      setIsLoading(true);
      setError(null);

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: messagesToSend }),
        });

        const data = await res.json().catch(() => ({}));

        if (!res.ok) {
          throw new Error(data?.error || "Failed to get a response.");
        }

        const content =
          typeof data?.message === "string"
            ? data.message
            : data?.message?.content ?? data?.content ?? "Sorry, I couldn't respond.";

        setMessages((prev) => [...prev, { role: "assistant", content }]);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong. Please try again."
        );
      } finally {
        setIsLoading(false);
      }
    },
    [messages, input]
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleRetry = () => {
    setError(null);
    sendMessage(messages);
  };

  return (
    <>
      {/* Floating Chat Button */}
      <motion.button
        type="button"
        onClick={() => setIsOpen((o) => !o)}
        data-cursor-label={isOpen ? "Close Chat" : "Chat with AI"}
        className="gradient-btn fixed bottom-6 right-6 z-50 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full text-white shadow-xl"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        aria-label={isOpen ? "Close AI chat" : "Open AI chat"}
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-accent-secondary/25" />
        {isOpen ? (
          <X className="relative z-10 h-6 w-6" />
        ) : (
          <MessageSquare className="relative z-10 h-6 w-6" />
        )}
      </motion.button>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-24 right-4 z-50 flex h-[480px] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-border-subtle bg-bg-surface/95 shadow-2xl backdrop-blur-md sm:right-6 sm:w-[380px]"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border-subtle bg-bg-secondary/70 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent-primary/15 text-accent-secondary">
                  <Sparkles className="h-4 w-4 text-accent-gold" />
                </span>
                <div>
                  <h4 className="font-heading text-sm font-semibold text-text-primary">
                    Ask Rahul&apos;s AI
                  </h4>
                  <p className="text-[11px] text-text-muted">
                    Powered by Gemini
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-text-muted transition-colors hover:bg-bg-primary hover:text-text-primary"
                aria-label="Close chat"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4">
              <div className="flex flex-col gap-3">
                {messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex ${
                      msg.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                        msg.role === "user"
                          ? "rounded-br-md bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] text-white"
                          : "rounded-bl-md border border-border-subtle bg-bg-secondary/80 text-text-primary"
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <div className="flex justify-start">
                    <div className="rounded-2xl rounded-bl-md border border-border-subtle bg-bg-secondary/80 px-4 py-3">
                      <div className="flex gap-1.5">
                        <span className="h-2 w-2 animate-bounce rounded-full bg-accent-secondary [animation-delay:0ms]" />
                        <span className="h-2 w-2 animate-bounce rounded-full bg-accent-secondary [animation-delay:150ms]" />
                        <span className="h-2 w-2 animate-bounce rounded-full bg-accent-secondary [animation-delay:300ms]" />
                      </div>
                    </div>
                  </div>
                )}

                {error && (
                  <div className="flex justify-center">
                    <div className="flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-400">
                      <span>{error}</span>
                      <button
                        type="button"
                        onClick={handleRetry}
                        className="cursor-pointer font-semibold underline hover:text-rose-300"
                      >
                        Retry
                      </button>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-border-subtle bg-bg-secondary/40 px-4 py-3"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about skills, education, contact..."
                className="flex-1 rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted/60 focus:border-accent-secondary focus:outline-none"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="gradient-btn flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl text-white disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Send message"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
