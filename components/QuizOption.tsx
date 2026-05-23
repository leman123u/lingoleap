'use client';

type OptionState = 'neutral' | 'selected' | 'correct' | 'wrong';

interface QuizOptionProps {
  text: string;
  state: OptionState;
  onClick: () => void;
  disabled?: boolean;
}

const stateStyles: Record<OptionState, string> = {
  neutral:  'bg-surface-container border-outline-variant/30 text-on-surface hover:border-primary-container/50 hover:bg-surface-container-high',
  selected: 'bg-primary-container/10 border-primary-container/60 text-primary',
  correct:  'bg-[#052a0d] border-green-500/60 text-green-400',
  wrong:    'bg-error-container/30 border-error-container/60 text-error',
};

const stateIcon: Record<OptionState, string> = {
  neutral:  '',
  selected: '',
  correct:  'check_circle',
  wrong:    'cancel',
};

export function QuizOption({ text, state, onClick, disabled = false }: QuizOptionProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-full text-left px-4 py-3.5 rounded-xl font-semibold text-sm font-body transition-all duration-150 flex items-center justify-between border-2 ${stateStyles[state]} ${disabled ? 'cursor-default' : 'cursor-pointer'}`}
    >
      <span>{text}</span>
      {stateIcon[state] && (
        <span
          className={`material-symbols-outlined ${state === 'correct' ? 'text-green-400' : 'text-error'}`}
          style={{ fontSize: '20px' }}
        >
          {stateIcon[state]}
        </span>
      )}
    </button>
  );
}
