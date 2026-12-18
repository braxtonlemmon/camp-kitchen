"use client";
import { useChat } from "@ai-sdk/react";

import ChatInput from "@/features/chat/components/chat-input";
import PackingList from "@/features/homepage/components/packing-list";
import { ChatMessage } from "@/features/homepage/types/chat-message";

export default function Homepage() {
  const { messages, sendMessage, status } = useChat<ChatMessage>();

  const isLoading = status === "streaming" || status === "submitted";

  return (
    <div className="flex flex-col gap-4 w-full h-full">
      {messages.map((message) => (
        <div key={message.id} className="whitespace-pre-wrap">
          {message.role === "user" ? "User: " : "AI: "}
          {message.parts.map((part, i) => {
            switch (part.type) {
              case "text":
                return <div key={`${message.id}-${i}`}>{part.text}</div>;
              case "tool-generatePackingList":
                if (part.state === "output-available" && part.output) {
                  return <PackingList key={`${message.id}-${i}`} part={part} />;
                }
                return null;
              default:
                return null;
            }
          })}
        </div>
      ))}
      <ChatInput
        disabled={isLoading}
        onSend={(text) => sendMessage({ text })}
      />
    </div>
  );
}
