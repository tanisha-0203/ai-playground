import type { Mode } from '../types';

interface ModeSelectorProps {
  selectedMode: Mode;
  onModeChange: (mode: Mode) => void;
}

const modes: { id: Mode; label: string; emoji: string }[] = [
  { id: 'summarizer', label: 'Summarizer', emoji: '📝' },
  { id: 'bug-analyzer', label: 'Bug Analyzer', emoji: '🐛' },
  { id: 'code-reviewer', label: 'Code Reviewer', emoji: '👨‍💻' },
  { id: 'qa', label: 'Q&A', emoji: '❓' },
];

export default function ModeSelector({ selectedMode, onModeChange }: ModeSelectorProps) {
  return (
    <div className="flex gap-2 flex-wrap justify-center mb-6">
      {modes.map(mode => (
        <button
          key={mode.id}
          onClick={() => onModeChange(mode.id)}
          className={`px-4 py-2 rounded-full font-medium transition-all ${
            selectedMode === mode.id
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {mode.emoji} {mode.label}
        </button>
      ))}
    </div>
  );
}