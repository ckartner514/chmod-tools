"use client";

import { useState } from "react";

export default function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      onClick={handleCopy}
      style={{
        background: copied ? "#4ade80" : "transparent",
        color: copied ? "#000" : "#4ade80",
        border: "1px solid #4ade80",
        borderRadius: "6px",
        padding: "4px 12px",
        fontSize: "12px",
        cursor: "pointer",
        transition: "all 0.15s",
      }}
    >
      {copied ? "copied!" : "copy"}
    </button>
  );
}