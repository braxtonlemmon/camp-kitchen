"use client";
import { ArrowTurnDownLeftIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { twMerge } from "tailwind-merge";

type ChatInputProps = {
  disabled: boolean;
  onSend: (message: string) => void;
} & React.ComponentPropsWithoutRef<"form">;

export default function ChatInput({
  onSend,
  disabled,
  className,
}: ChatInputProps) {
  const [userInput, setUserInput] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSend(userInput);
    setUserInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLFormElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSend(userInput);
      setUserInput("");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      onKeyDown={handleKeyDown}
      className={twMerge(
        `fixed left-1/2 -translate-x-1/2 bottom-2 w-full border border-gray-300 p-2 resize-none bg-white rounded-xl mx-auto max-w-4/5 lg:max-w-4xl flex items-end`,
        className,
      )}
    >
      <textarea
        className=" p-3 resize-none field-sizing-content min-h-lh max-h-[5lh] w-full focus-within:outline-none"
        value={userInput}
        onChange={(e) => setUserInput(e.target.value)}
        placeholder="Type your message..."
        rows={1}
        disabled={disabled}
      />
      <button
        type="submit"
        disabled={disabled}
        className={twMerge(
          "focus:outline-1 cursor-pointer size-8 p-1 rounded bg-blue-300",
          "hover:bg-blue-400",
          disabled && "bg-gray-200 cursor-default",
        )}
      >
        <ArrowTurnDownLeftIcon
          className={twMerge("text-primary-text", disabled && "text-gray-400")}
        />
      </button>
    </form>
  );
}
