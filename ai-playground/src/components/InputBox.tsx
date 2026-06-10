import { useState } from 'react';

interface InputBoxProps {
  onSend: (input: string) => void;
  isLoading: boolean;
}

export default function InputBox({ onSend, isLoading }: InputBoxProps) {
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (input.trim() === '') return;
    onSend(input);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex gap-2 mt-4">
      <textarea
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type your message... (Enter to send, Shift+Enter for new line)"
        rows={3}
        className="flex-1 p-3 rounded-xl border border-gray-300 resize-none focus:outline-none focus:border-blue-500 text-sm"
      />
      <button
        onClick={handleSend}
        disabled={isLoading || input.trim() === ''}
        className="px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
      >
        {isLoading ? '...' : '→'}
      </button>
    </div>
  );
}