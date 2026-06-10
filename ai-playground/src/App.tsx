import { useState } from 'react';
import type { Mode, Message, AIResponse } from './types';
import { getAIResponse } from './aiService';
import ModeSelector from './components/ModeSelector';
import ChatWindow from './components/ChatWindow';
import InputBox from './components/InputBox';

export default function App() {
  const [mode, setMode] = useState<Mode>('qa');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleModeChange = (newMode: Mode) => {
    setMode(newMode);
    setMessages([]);
  };

  const formatResponse = (response: AIResponse): string => {
    return JSON.stringify(response, null, 2);
  };

  const handleSend = async (input: string) => {
    const userMessage: Message = { role: 'user', content: input };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setIsLoading(true);

    try {
      const response = await getAIResponse(input, mode, messages);
      const assistantMessage: Message = {
        role: 'assistant',
        content: formatResponse(response)
      };
      setMessages([...updatedMessages, assistantMessage]);
    }  catch (error: unknown) {
  const err = error as { status?: number };
  const errorMessage: Message = {
    role: 'assistant',
    content: err?.status === 429 
      ? 'Too many requests — please wait 30 seconds and try again.'
      : 'Something went wrong. Please try again.'
  };
      setMessages([...updatedMessages, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-6">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-2">
          🤖 AI Prompt Playground
        </h1>
        <p className="text-center text-gray-500 text-sm mb-6">
          Select a mode and start exploring AI
        </p>
        <ModeSelector selectedMode={mode} onModeChange={handleModeChange} />
        <ChatWindow messages={messages} />
        <InputBox onSend={handleSend} isLoading={isLoading} />
      </div>
    </div>
  );
}