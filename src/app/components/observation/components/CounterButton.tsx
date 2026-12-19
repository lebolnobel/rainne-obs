import * as React from 'react';

type CounterButtonType = {
  onClick: () => void;
  children: React.ReactNode;
  aria: string;
  disabled?: boolean;
};

const CounterButton = (props: CounterButtonType): React.ReactNode => {
  const { onClick, children, aria, disabled = false } = props;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={aria}
      disabled={disabled}
      className="hover:bg-gray-200 rounded p-3 transition-colors text-xl focus:outline-none focus:ring-2 focus:ring-natagora/30 disabled:cursor-not-allowed disabled:opacity-40"
    >
      {children}
    </button>
  );
};

export default CounterButton;
