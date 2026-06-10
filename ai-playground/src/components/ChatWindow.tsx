import type { Message } from '../types';

interface ChatWindowProps {
  messages: Message[];
}

export default function ChatWindow({ messages }: ChatWindowProps) {
  return (
    <div className="flex flex-col gap-4 h-96 overflow-y-auto p-4 bg-gray-50 rounded-xl border border-gray-200">
      {messages.length === 0 && (
        <p className="text-center text-gray-400 mt-32">
          Select a mode and start typing! 🚀
        </p>
      )}
      {messages.map((msg, index) => (
        <div
          key={index}
          className={`p-3 rounded-xl max-w-[80%] ${
            msg.role === 'user'
              ? 'bg-blue-600 text-white self-end'
              : 'bg-white text-gray-800 self-start shadow-sm border border-gray-100'
          }`}
        >
          <pre className="whitespace-pre-wrap font-sans text-sm">
            {msg.content}
          </pre>
        </div>
      ))}
    </div>
  );
}