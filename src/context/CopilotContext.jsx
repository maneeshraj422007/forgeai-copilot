import { createContext, useContext, useState } from "react";

const CopilotContext = createContext();

export function CopilotProvider({ children }) {
  // Chat Messages
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "ai",
      text: `Hello 👋

I'm ForgeAI Copilot.

How can I help you today?`,
      time: "09:42 AM",
    },
  ]);

  // Typing Animation
  const [isTyping, setIsTyping] = useState(false);

  // Uploaded Files
  const [documents, setDocuments] = useState([]);

  // Conversations
  const [conversations, setConversations] = useState([]);

  // Active Conversation
  const [activeConversation, setActiveConversation] = useState(null);

  // Input Text
  const [input, setInput] = useState("");

  // Add User Message
  const sendMessage = (text) => {
    if (!text.trim()) return;

    const newMessage = {
      id: Date.now(),
      sender: "user",
      text,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, newMessage]);

    setInput("");

    // Backend call later
  };

  const value = {
    messages,
    setMessages,

    isTyping,
    setIsTyping,

    documents,
    setDocuments,

    conversations,
    setConversations,

    activeConversation,
    setActiveConversation,

    input,
    setInput,

    sendMessage,
  };

  return (
    <CopilotContext.Provider value={value}>
      {children}
    </CopilotContext.Provider>
  );
}

export function useCopilot() {
  return useContext(CopilotContext);
}