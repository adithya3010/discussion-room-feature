// src/ChatApp.tsx
import React, { useState, useEffect, useRef, FormEvent, ChangeEvent } from "react";
import io, { Socket } from "socket.io-client";
import * as timeago from "timeago.js";
import "./style.css";

interface ChatMessage {
  username?: string;
  text: string;
  timestamp?: number;
  system?: boolean;
}

type ServerToClientEvents = {
  "message history": (msgs: ChatMessage[]) => void;
  "chat message": (msg: ChatMessage) => void;
  "user notification": (notice: string) => void;
//   "online users": (users: string[]) => void;
  "show typing": (name: string) => void;
  "hide typing": () => void;
};

type ClientToServerEvents = {
  "new user": (name: string) => void;
  "chat message": (msg: { username: string; text: string }) => void;
  typing: (name: string) => void;
  "stop typing": () => void;
};

const socket: Socket<ServerToClientEvents, ClientToServerEvents> = io(
  "http://localhost:5000"
);

export default function ChatApp() {
  const [username, setUsername] = useState<string>("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
//   const [onlineUsers, setOnlineUsers] = useState<string[]>([]);
  const [messageText, setMessageText] = useState<string>("");
  const [typingUser, setTypingUser] = useState<string>("");
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Prompt for name on load
  useEffect(() => {
    console.log("React name prompt called");
    const name = prompt("React: Enter your name:") || "Anonymous";
    setUsername(name);
    socket.emit("new user", name);
  }, []);

  // Socket listeners
  useEffect(() => {
    socket.on("message history", (msgs) => {
      setMessages(msgs);
    });

    socket.on("chat message", (msg) => {
      setMessages((prev) => [...prev, msg]);
      setTypingUser("");
    });

    socket.on("user notification", (notice) => {
      setMessages((prev) => [
        ...prev,
        { system: true, text: notice, timestamp: Date.now() },
      ]);
    });

    // socket.on("online users", (users) => {
    //   setOnlineUsers(users);
    // });

    socket.on("show typing", (name) => {
      if (name !== username) {
        setTypingUser(name);
      }
    });

    socket.on("hide typing", () => {
      setTypingUser("");
    });

    socket.on("connect_error", (err) => {
      console.error("Socket connection error:", err);
    });

    return () => {
      socket.off();
    };
  }, [username]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typingUser]);

  // Send message
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (messageText.trim()) {
      socket.emit("chat message", { username, text: messageText });
      setMessageText("");
      socket.emit("stop typing");
    }
  };

  // Typing indicator logic
  const handleTyping = (e: ChangeEvent<HTMLInputElement>) => {
    setMessageText(e.target.value);
    socket.emit("typing", username);
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    typingTimeoutRef.current = setTimeout(() => {
      socket.emit("stop typing");
    }, 1500);
  };

  return (
    <div id="main-wrapper">
      {/* Sidebar */}
      {/* <div id="sidebar">
        <h3>Online Users</h3>
        <ul id="user-list">
          {onlineUsers.map((user, idx) => (
            <li key={idx}>{user}</li>
          ))}
        </ul>
      </div> */}

      {/* Chat container */}
      <div id="chat-container">
        <ul id="messages">
          {messages.map((msg, idx) => (
            <li key={idx} className={msg.system ? "system" : ""}>
              {!msg.system && (
                <>
                  <span
                    className="meta"
                    title={new Date(msg.timestamp || Date.now()).toLocaleString()}
                  >
                    {timeago.format(msg.timestamp || Date.now())}
                  </span>
                  <strong>{msg.username}:</strong> {msg.text}
                </>
              )}
              {msg.system && msg.text}
            </li>
          ))}
          {typingUser && (
            <li className="system" id="typing-indicator">
              💬 {typingUser} is typing...
            </li>
          )}
          <div ref={messagesEndRef} />
        </ul>

        <form id="chat-form" onSubmit={handleSubmit}>
          <input
            id="msg-input"
            type="text"
            autoComplete="off"
            placeholder="Type your message..."
            value={messageText}
            onChange={handleTyping}
          />
          <button type="submit">Send</button>
        </form>
      </div>
    </div>
  );
}
