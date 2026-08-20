import { useEffect, useRef, useState } from "react";
import {
  Bot,
  X,
  Send,
  Sparkles,
  User,
  CircleHelp,
  Mail,
  FolderGit2,
} from "lucide-react";

function LimaBuddy() {
  const [showHello, setShowHello] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const messagesEndRef = useRef(null);

  const [messages, setMessages] = useState([
    {
      role: "buddy",
      text: "Hey! I'm LimaBuddy. Ask me anything about Lima!",
    },
  ]);

  const quickQuestions = [
    {
      text: "Who is Lima?",
      icon: <User size={14} />,
    },
    {
      text: "How old is Lima?",
      icon: <CircleHelp size={14} />,
    },
    {
      text: "Lima's skills",
      icon: <Sparkles size={14} />,
    },
    {
      text: "Tell me about PitchPilot",
      icon: <FolderGit2 size={14} />,
    },
    {
      text: "How many projects?",
      icon: <FolderGit2 size={14} />,
    },
    {
      text: "How can I contact Lima?",
      icon: <Mail size={14} />,
    },
  ];

  useEffect(() => {
    const showTimer = setTimeout(() => {
      setShowHello(true);
    }, 800);

    const hideTimer = setTimeout(() => {
      setShowHello(false);
    }, 5500);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, isLoading]);

  const openChat = () => {
    setShowHello(false);
    setIsChatOpen(true);
  };

  const closeChat = () => {
    setIsChatOpen(false);
  };

  const sendMessage = async (questionText) => {
    const question = questionText.trim();

    if (!question || isLoading) return;

    setMessages((previous) => [
      ...previous,
      {
        role: "user",
        text: question,
      },
    ]);

    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch(
        "http://localhost:3001/api/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: question,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.error || "AI server error"
        );
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "buddy",
          text:
            data?.answer ||
            "I couldn't find an answer right now.",
        },
      ]);
    } catch (error) {
      console.error("LimaBuddy error:", error);

      setMessages((previous) => [
        ...previous,
        {
          role: "buddy",
          text:
            "I couldn't connect to my AI brain right now. Please make sure the LimaBuddy server is running.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSend = () => {
    sendMessage(input);
  };

  const handleQuickQuestion = (question) => {
    sendMessage(question);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleSend();
    }
  };

  return (
    <div
      className="
        lima-buddy-wrapper
        fixed
        right-6
        bottom-32
        z-[9997]
      "
    >
      {showHello && !isChatOpen && (
        <button
          type="button"
          className="lima-buddy-greeting"
          onClick={openChat}
        >
          <div className="flex items-center gap-2">
            <span className="lima-buddy-status-dot" />

            <span>
              Hey! I'm <strong>LimaBuddy</strong>
            </span>
          </div>

          <small>Your little AI buddy is here</small>
        </button>
      )}

      {isChatOpen && (
        <div className="lima-buddy-chat">
          <div className="lima-buddy-header">
            <div className="lima-buddy-title">
              <div className="lima-buddy-avatar">
                <Bot size={24} strokeWidth={1.8} />

                <span className="lima-buddy-avatar-dot" />
              </div>

              <div>
                <strong>LimaBuddy</strong>

                <small>Lima's AI portfolio buddy</small>
              </div>
            </div>

            <button
              type="button"
              className="lima-buddy-close"
              onClick={closeChat}
              aria-label="Close LimaBuddy"
            >
              <X size={18} />
            </button>
          </div>

          <div className="lima-buddy-welcome">
            <div className="lima-buddy-welcome-icon">
              <Sparkles size={18} />
            </div>

            <div>
              <strong>Ask me anything</strong>

              <span>
                I can tell you about Lima, her skills and projects.
              </span>
            </div>
          </div>

          <div className="lima-buddy-messages">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`lima-buddy-message ${message.role}`}
              >
                <div className="lima-buddy-message-icon">
                  {message.role === "buddy" ? (
                    <Bot size={14} />
                  ) : (
                    <User size={14} />
                  )}
                </div>

                <div className="lima-buddy-message-text">
                  {message.text}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="lima-buddy-message buddy">
                <div className="lima-buddy-message-icon">
                  <Bot size={14} />
                </div>

                <div className="lima-buddy-typing">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}

            {/* AUTO-SCROLL TARGET */}
            <div ref={messagesEndRef} />
          </div>

          {!isLoading && (
            <div className="lima-buddy-quick">
              <div className="lima-buddy-quick-title">
                <Sparkles size={13} />
                <span>Quick questions</span>
              </div>

              <div className="lima-buddy-quick-list">
                {quickQuestions.map((question) => (
                  <button
                    key={question.text}
                    type="button"
                    disabled={isLoading}
                    onClick={() =>
                      handleQuickQuestion(question.text)
                    }
                  >
                    {question.icon}

                    <span>{question.text}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="lima-buddy-input">
            <input
              type="text"
              placeholder="Ask about Lima..."
              value={input}
              disabled={isLoading}
              onChange={(event) =>
                setInput(event.target.value)
              }
              onKeyDown={handleKeyDown}
            />

            <button
              type="button"
              onClick={handleSend}
              disabled={
                isLoading ||
                !input.trim()
              }
              aria-label="Send message"
              className="lima-buddy-send"
            >
              <Send size={17} />
            </button>
          </div>

          <div className="lima-buddy-footer">
            <span>LimaBuddy</span>

            <span className="lima-buddy-footer-dot">
              •
            </span>

            <span>Built for Lima's portfolio</span>
          </div>
        </div>
      )}

      {!isChatOpen && (
        <button
          type="button"
          className="lima-buddy-button"
          onClick={openChat}
          aria-label="Open LimaBuddy"
        >
          <div className="lima-buddy-button-glow" />

          <svg
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="lima-buddy-icon"
          >
            <path
              d="M32 11V6"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />

            <circle
              cx="32"
              cy="5"
              r="2.5"
              fill="currentColor"
            />

            <rect
              x="13"
              y="17"
              width="38"
              height="32"
              rx="12"
              fill="currentColor"
            />

            <rect
              x="18"
              y="22"
              width="28"
              height="20"
              rx="8"
              className="lima-buddy-face"
            />

            <circle
              cx="26"
              cy="32"
              r="3"
              fill="#58A4B0"
            />

            <circle
              cx="38"
              cy="32"
              r="3"
              fill="#58A4B0"
            />

            <path
              d="M27 37C29 39 35 39 37 37"
              stroke="#A9BCD0"
              strokeWidth="2"
              strokeLinecap="round"
            />

            <circle
              cx="10"
              cy="31"
              r="3"
              fill="#58A4B0"
            />

            <circle
              cx="54"
              cy="31"
              r="3"
              fill="#58A4B0"
            />
          </svg>

          <span className="lima-buddy-online" />
        </button>
      )}
    </div>
  );
}

export default LimaBuddy;