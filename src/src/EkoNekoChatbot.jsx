import React, { useState, useRef, useEffect } from "react";
import "./EkoNekoChatbot.css";

const quickQuestions = [
  "What is EkoNeko?",
  "What are microplastics?",
  "How does the sensor work?",
  "Why is this project important?",
];

export default function EkoNekoChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "bot",
      text: "Psst... hello, ocean explorer! 🐱🌊 I'm Neko! Ask me about EkoNeko and our microplastic sensor project.",
    },
  ]);

  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // --------------------------------------------------
  // Auto-scroll to newest message
  // --------------------------------------------------

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isTyping, isOpen]);

  // --------------------------------------------------
  // Focus input when chatbot opens
  // --------------------------------------------------

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  // --------------------------------------------------
  // Send message to EkoNeko Gemini AI
  // --------------------------------------------------

  async function sendMessage(messageText = input) {
    const text = messageText.trim();

    if (!text || isTyping) return;

    // Add user's message immediately
    const userMessage = {
      id: Date.now(),
      sender: "user",
      text,
    };

    setMessages((previous) => [...previous, userMessage]);

    setInput("");
    setIsTyping(true);

    try {
      // Convert previous messages into conversation history
      const history = messages
        .filter(
          (message) =>
            message.sender === "user" ||
            message.sender === "bot"
        )
        .slice(-10)
        .map((message) => ({
          role:
            message.sender === "user"
              ? "user"
              : "model",
          content: message.text,
        }));

      // Send message to EkoNeko backend
      const response = await fetch(
        "http://localhost:3001/api/chat",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            message: text,
            history,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(
          `AI server returned ${response.status}`
        );
      }

      const data = await response.json();

      // Add AI response
      const botReply = {
        id: Date.now() + 1,
        sender: "bot",
        text:
          data.reply ||
          "Hmm... Neko couldn't think of a response right now. 🐱💭",
      };

      setMessages((previous) => [
        ...previous,
        botReply,
      ]);
    } catch (error) {
      console.error(
        "EkoNeko chatbot error:",
        error
      );

      const errorReply = {
        id: Date.now() + 1,
        sender: "bot",
        text:
          "Oops! I couldn't reach my AI brain right now. 🐱💭 Please make sure the EkoNeko AI server is running.",
      };

      setMessages((previous) => [
        ...previous,
        errorReply,
      ]);
    } finally {
      setIsTyping(false);
    }
  }

  // --------------------------------------------------
  // Form submit
  // --------------------------------------------------

  function handleSubmit(event) {
    event.preventDefault();
    sendMessage();
  }

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <div className="ekoneko-chatbot">

      {/* Chat window */}
      {isOpen && (
        <section
          className="ekoneko-chat-window"
          aria-label="Chat with Neko"
        >

          {/* Header */}
          <header className="ekoneko-chat-header">

            <div className="ekoneko-chat-avatar">
              🐱
            </div>

            <div className="ekoneko-chat-heading">
              <h2>Neko</h2>

              <p>
                <span className="ekoneko-status-dot" />
                Your ocean companion
              </p>
            </div>

            <button
              className="ekoneko-close-button"
              type="button"
              aria-label="Close chat"
              onClick={() => setIsOpen(false)}
            >
              ×
            </button>

          </header>

          {/* Chat body */}
          <div className="ekoneko-chat-body">

            <div className="ekoneko-chat-intro">
              <span>𓇼</span>
              <p>A little curiosity can make waves.</p>
            </div>

            {/* Messages */}
            <div
              className="ekoneko-messages"
              aria-live="polite"
              aria-relevant="additions"
            >

              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`ekoneko-message-row ${
                    message.sender === "user"
                      ? "ekoneko-message-row-user"
                      : "ekoneko-message-row-bot"
                  }`}
                >

                  {message.sender === "bot" && (
                    <span className="ekoneko-mini-avatar">
                      🐱
                    </span>
                  )}

                  <div
                    className={`ekoneko-message ${
                      message.sender === "user"
                        ? "ekoneko-message-user"
                        : "ekoneko-message-bot"
                    }`}
                  >
                    {message.text}
                  </div>

                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="ekoneko-message-row ekoneko-message-row-bot">

                  <span className="ekoneko-mini-avatar">
                    🐱
                  </span>

                  <div
                    className="ekoneko-message ekoneko-message-bot ekoneko-typing"
                    aria-label="Neko is typing"
                  >
                    <span />
                    <span />
                    <span />
                  </div>

                </div>
              )}

              <div ref={messagesEndRef} />

            </div>

            {/* Quick questions */}
            {messages.length === 1 && (
              <div className="ekoneko-quick-questions">

                <p>Curious about...</p>

                {quickQuestions.map((question) => (
                  <button
                    type="button"
                    className="ekoneko-quick-question"
                    key={question}
                    onClick={() => sendMessage(question)}
                  >
                    {question}
                    <span>↗</span>
                  </button>
                ))}

              </div>
            )}

          </div>

          {/* Input */}
          <form
            className="ekoneko-chat-input-area"
            onSubmit={handleSubmit}
          >

            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(event) =>
                setInput(event.target.value)
              }
              placeholder="Ask Neko something..."
              aria-label="Type your message"
              autoComplete="off"
              maxLength={500}
              disabled={isTyping}
            />

            <button
              type="submit"
              className="ekoneko-send-button"
              aria-label="Send message"
              disabled={!input.trim() || isTyping}
            >
              ↑
            </button>

          </form>

          {/* Footer */}
          <div className="ekoneko-chat-footer">
            Made with curiosity & care <span>♡</span>
          </div>

        </section>
      )}

      {/* Floating chatbot button */}
      <button
        type="button"
        className={`ekoneko-chat-toggle ${
          isOpen
            ? "ekoneko-chat-toggle-open"
            : ""
        }`}
        onClick={() =>
          setIsOpen((previous) => !previous)
        }
        aria-label={
          isOpen
            ? "Close Neko chat"
            : "Chat with Neko"
        }
        aria-expanded={isOpen}
      >

        {isOpen ? (
          <span className="ekoneko-toggle-close">
            ×
          </span>
        ) : (
          <>
            <span className="ekoneko-toggle-cat">
              🐱
            </span>

            <span className="ekoneko-toggle-sparkle">
              ✦
            </span>
          </>
        )}

      </button>

      {/* Tooltip */}
      {!isOpen && (
        <div className="ekoneko-chat-tooltip">
          Need a little help? <span>♡</span>
        </div>
      )}

    </div>
  );
}