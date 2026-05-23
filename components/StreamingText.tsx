'use client';

interface StreamingTextProps {
  text: string;
  isStreaming: boolean;
}

export function StreamingText({ text, isStreaming }: StreamingTextProps) {
  return (
    <span>
      {text}
      {isStreaming && (
        <span className="inline-block w-0.5 h-4 bg-duo-gray-700 ml-0.5 animate-pulse" />
      )}
    </span>
  );
}
