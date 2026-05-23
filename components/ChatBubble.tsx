interface ChatBubbleProps {
  role: 'user' | 'assistant';
  content: string;
}

export function ChatBubble({ role, content }: ChatBubbleProps) {
  const isUser = role === 'user';
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-3`}>
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-white text-xs font-bold mr-2 flex-shrink-0 mt-1 font-body">
          AI
        </div>
      )}
      <div
        className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm leading-relaxed font-body ${
          isUser
            ? 'bg-primary-container text-white rounded-br-sm'
            : 'bg-surface-container border border-outline-variant/25 text-on-surface rounded-bl-sm'
        }`}
      >
        {content}
      </div>
    </div>
  );
}
