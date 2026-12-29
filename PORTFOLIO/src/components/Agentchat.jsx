import { useState } from "react";
import chatbot from "../assets/icons/chatbot.svg";

function Agentchat() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState([
    {
      id: 1,
      role: "assistant",
      text: "Hi! Ask me about Pritish's skills, projects, or role fit.",
    },
  ]);

  const [input, setInput] = useState("");

  const handleSend = (e) => {
    e.preventdefault();
    if (!input.trim()) return;

    const userMessage = {
      id: date.now(),
      role: "user",
      text: input,
    };

    setMessage(() => [...prev, userMessage]);
    setInput("");
  };

  return (
    <>
      <div className="fixed bottom-6 right-5 md:bottom-9 md:right-38 z-50 flex flex-col items-end  ">
        {/* 1. The Chat Box (just a <div> inside this same file) */}
        <div
          className={`w-80 sm:w-96 h-113 mb-4 bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl flex flex-col overflow-hidden origin-bottom-right will-change-transform transition-[transform,opacity] ease-out ${
            isOpen
              ? "duration-200 opacity-100 scale-100 translate-y-0 pointer-events-auto"
              : "duration-150 opacity-0 scale-95 translate-y-2 pointer-events-none"
          }`}
        >
          {/* Header, Messages, and Input Form go right here */}
          <div className="bg-gray-800 px-4 py-3 border-b border-gray-700 flex items-center justify-between">
            <span className="font-semibold text-white text-sm">
              Devfolio AI
            </span>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white text-sm"
            >
              ✕
            </button>
          </div>
          <div className="flex-1 p-4 overflow-y-auto space-y-3 flex flex-col scroll-smooth ">
            {message.map((msg) => (
              <div
                key={msg.id}
                className={`max-w-[80%] px-3 py-2 rounded-xl text-sm ${
                  msg.role === "user"
                    ? "ml-auto bg-blue-600 text-white rounded-br-none"
                    : "mr-auto bg-gray-800 text-gray-100 rounded-bl-none"
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>
          <form
            onSubmit={handleSend}
            className="p-3 border-t border-gray-700 bg-gray-800/50 flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about my stack or projects..."
              className="flex-1 bg-gray-800 text-white text-sm px-3 py-2 rounded-lg border border-gray-700 focus:outline-none focus:border-blue-500"
            />
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              Send
            </button>
          </form>
        </div>

        {/* 2. The Floating Toggle Button */}
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? (
            "✕"
          ) : (
            <img src={chatbot} alt="Chatbot" className="w-13 h-13 " />
          )}
        </button>
      </div>
    </>
  );
}

export default Agentchat;
