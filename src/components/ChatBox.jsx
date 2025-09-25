// ChatBox.jsx
import React, { useState } from "react";
import "./ChatBox.css"; // make sure to create this CSS

const ChatBox = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const toggleChat = () => setIsOpen(!isOpen);

  const sendMessage = () => {
    if (input.trim() === "") return;
    const userMessage = { sender: "user", text: input };
    setMessages([...messages, userMessage]);

    // Simulate AI response
    const aiResponse = { sender: "ai", text: `You said: ${input}` };
    setMessages([...messages, userMessage, aiResponse]);

    setInput("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div className="chatbox-wrapper">
      <button className="chatbox-toggle" onClick={toggleChat}>
        {isOpen ? "Close Chat" : "Chat"}
      </button>

      {isOpen && (
        <div className="chatbox-panel">
          <div className="chatbox-messages">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`chatbox-message ${msg.sender === "ai" ? "ai" : "user"}`}
              >
                {msg.text}
              </div>
            ))}
          </div>
          <div className="chatbox-input">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type a message..."
            />
            <button onClick={sendMessage}>Send</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatBox;
