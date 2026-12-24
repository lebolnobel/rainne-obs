import * as React from 'react';
import CounterButton from './CounterButton';
import { FaMinus, FaPlus } from 'react-icons/fa';

type CounterType = {
  label: string;
  species: string;
  count: number;
  icon: React.ReactNode;
  onChange: (value: number) => void;
};

const Counter = (props: CounterType): React.ReactNode => {
  const { label, species, count, icon, onChange } = props;

  const name = `${label}, ${species}`;

  const [isEditing, setIsEditing] = React.useState(false);
  const [inputValue, setInputValue] = React.useState(String(count));

  const countRef = React.useRef<HTMLButtonElement | null>(null);
  // Set when the edition is left with the keyboard (Enter / Escape): the input
  // is removed from the DOM, the focus must go back to the count
  const restoreFocus = React.useRef(false);

  React.useEffect(() => {
    if (!isEditing && restoreFocus.current) {
      restoreFocus.current = false;
      countRef.current?.focus();
    }
  }, [isEditing]);

  const save = () => {
    const newValue = Math.max(0, parseInt(inputValue) || 0);

    onChange(newValue);

    setIsEditing(false);
    setInputValue(String(newValue));
  };

  const handleBlur = () => {
    // Already handled by handleKeyDown
    if (restoreFocus.current) return;
    save();
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault(); // Avoid scrolling the page on Space
      restoreFocus.current = true;
      save();
    } else if (event.key === 'Escape') {
      restoreFocus.current = true;
      setIsEditing(false);
      setInputValue(String(count));
    }
  };

  const handleChange = () => {
    setIsEditing(true);
    setInputValue(String(count));
  };

  const handleMore = () => onChange(count + 1);
  const handleLess = () => onChange(Math.max(0, count - 1));

  return (
    <div className="flex items-center gap-2">
      <span
        className="shrink-0 mx-1 p-1 rounded-full bg-natagora/20"
        aria-hidden="true"
      >
        {icon}
      </span>
      <span className="flex grow text-sm truncate">{label}</span>

      <div className="shrink-0 flex items-center gap-1">
        <CounterButton
          onClick={handleLess}
          aria={`Diminuer le compteur : ${name}`}
          disabled={count <= 0}
        >
          <FaMinus className="text-natagora" />
        </CounterButton>

        {isEditing ? (
          <input
            type="number"
            min="0"
            step="1"
            name="count"
            aria-label={`Nombre : ${name}`}
            value={inputValue}
            onFocus={(e) => e.target.select()}
            onChange={(e) => setInputValue(e.target.value)}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            className="w-11 h-11 text-center font-medium bg-gray-100 border rounded focus:outline-none focus:ring-2 focus:ring-natagora/40"
            autoFocus
          />
        ) : (
          <button
            ref={countRef}
            type="button"
            onClick={handleChange}
            aria-label={`${count} : ${name}. Modifier le nombre`}
            className="w-11 h-11 text-center font-medium hover:bg-gray-200 rounded transition-colors motion-reduce:transition-none focus:outline-none focus:ring-2 focus:ring-natagora/40"
          >
            {count}
          </button>
        )}
        <CounterButton
          aria={`Augmenter le compteur : ${name}`}
          onClick={handleMore}
        >
          <FaPlus className="text-natagora" />
        </CounterButton>
      </div>
    </div>
  );
};

export default Counter;
