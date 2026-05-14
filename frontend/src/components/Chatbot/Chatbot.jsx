import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaComments } from "react-icons/fa";
import { HiX } from "react-icons/hi";

const ChatBot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi, How can I help you?", sender: "bot" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { text: input, sender: "user" };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/v1/chatbot", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: input }),
      });

      const data = await res.json();

      const botReply = {
        text: data.reply,
        sender: "bot",
      };

      setMessages((prev) => [...prev, botReply]);
    } catch (err) {
      console.log(err);
    }

    setLoading(false);
  };

  return (
    <>
      {/* Chat button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setOpen(!open)}
        className="fixed bottom-10 right-10 bg-primaryColor text-white p-4 rounded-full shadow-lg z-50"
      >
        <FaComments size={24} />
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-10 right-10 w-[320px] h-[450px] bg-white shadow-2xl rounded-2xl flex flex-col overflow-hidden z-50"
          >
            {/* Header */}
            <div className="bg-primaryColor text-white p-4 flex justify-between items-center">
              <div>
                <h4 className="font-semibold">SmartCare Clinic Assistant</h4>
                <p className="text-xs opacity-80">Online</p>
              </div>
              <button onClick={() => setOpen(false)}>
                <HiX size={24}/>
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 p-3 overflow-y-auto space-y-2 bg-gray-50">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${
                    msg.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`px-3 py-2 rounded-xl max-w-[75%] text-sm ${
                      msg.sender === "user"
                        ? "bg-primaryColor text-white"
                        : "bg-gray-200 text-black"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* typing */}
              {loading && (
                <div className="text-sm text-gray-400">Typing...</div>
              )}
            </div>

            {/* Input */}
            <div className="p-2 border-t flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    sendMessage();
                  }
                }}
                className="flex-1 px-3 py-2 border rounded-lg outline-none text-sm"
              />
              <button
                onClick={sendMessage}
                className="bg-primaryColor text-white px-4 rounded-lg"
              >
                Send
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;