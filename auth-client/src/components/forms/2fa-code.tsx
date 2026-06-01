import {
  useState,
  KeyboardEvent,
  ChangeEvent,
  forwardRef,
  useImperativeHandle,
  useId,
} from 'react';

import ErrorMessage from './error-message';

const codeArray = [1, 2, 3, 4, 5, 6];
const digitRegex = new RegExp(/^\d$/);

export type TwoFactorCodeInputHandle = {
  value: () => string;
};

type Props = {
  value?: string[];
  onChange?: (value: string[]) => void;
  error?: string;
  ariaLabel?: string;
};

const TwoFactorCodeInput = forwardRef<TwoFactorCodeInputHandle, Props>((props, ref) => {
  const { value: controlledValue, onChange } = props;
  const { error, ariaLabel = 'Verification Code' } = props;

  const id = useId();
  const errorId = `${id}-error`;

  const [activeIdx, setActiveIdx] = useState(0);
  const [internalCode, setInternalCode] = useState<string[]>([]);

  const isControlled = controlledValue !== undefined;
  const code = isControlled ? controlledValue : internalCode;

  useImperativeHandle(ref, () => ({
    value: () => code.join(''),
  }));

  const updateCode = (value: string, idx: number) => {
    const newCode = [...code];
    newCode[idx] = value;

    if (!isControlled) {
      setInternalCode(newCode);
    }

    onChange?.(newCode);
  };

  const selectInput = (input: HTMLInputElement | null, newIdx: number) => {
    if (!input) return;
    if (!(input instanceof HTMLInputElement)) return;

    input.focus();
    input.select();

    const safeIdx = Math.max(0, Math.min(codeArray.length - 1, newIdx));
    setActiveIdx(safeIdx);
  };

  const handleInput = (e: KeyboardEvent<HTMLInputElement>, idx: number) => {
    const input = e.target as HTMLInputElement;
    const nextInput = input.nextElementSibling as HTMLInputElement;
    const prevInput = input.previousElementSibling as HTMLInputElement;

    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      selectInput(prevInput, idx - 1);
      return;
    }

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      selectInput(nextInput, idx + 1);
      return;
    }

    if (e.key === 'Backspace') {
      e.preventDefault();
      updateCode('', idx);
      selectInput(prevInput, idx - 1);
    }
  };

  const handleChange = (e: ChangeEvent, idx: number) => {
    const value = (e.nativeEvent as InputEvent).data;

    if (!value?.match(digitRegex)) {
      return;
    }

    updateCode(value, idx);

    const input = e.target as HTMLInputElement;
    const nextInput = input.nextElementSibling as HTMLInputElement;
    selectInput(nextInput, idx + 1);
  };

  return (
    <div
      id={id}
      role="group"
      aria-label={ariaLabel}
      aria-describedby={errorId}
      aria-invalid={!!error}
      className="flex flex-wrap items-center justify-center gap-2.5"
    >
      {codeArray.map((_, idx) => (
        <input
          key={idx}
          id={`${id}-digit-${idx + 1}`}
          inputMode="numeric"
          value={code?.[idx] ?? ''}
          tabIndex={idx === activeIdx ? 0 : -1}
          autoComplete={idx === 0 ? 'one-time-code' : 'off'}
          onKeyDown={(e) => handleInput(e, idx)}
          onChange={(e) => handleChange(e, idx)}
          aria-label={`Digit ${idx + 1} of ${codeArray.length}`}
          placeholder=" "
          className="input-field caret-primary not-placeholder-shown:bg-accent h-12 w-10 text-center nth-[3]:mr-4"
        ></input>
      ))}

      <div id={errorId} className="grid basis-full place-items-center">
        {error && <ErrorMessage>{error}</ErrorMessage>}
      </div>
    </div>
  );
});

export default TwoFactorCodeInput;
