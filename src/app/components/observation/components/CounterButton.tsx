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
      className="enabled:hover:bg-gray-200 rounded p-3 transition-colors motion-reduce:transition-none text-xl focus:outline-none focus:ring-2 focus:ring-natagora/40 disabled:cursor-not-allowed disabled:opacity-40"
    >
      {children}
    </button>
  );
};

export default CounterButton;
