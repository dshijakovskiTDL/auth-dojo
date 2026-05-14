import clsx from 'clsx';
import { EyeClosedIcon, EyeIcon } from 'lucide-react';
import { ComponentProps, useId, useState } from 'react';

type Props = { label: string; error?: string } & ComponentProps<'input'>;

const TextInput = ({ label, error, type = 'text', ...props }: Props) => {
  const inputId = useId();

  const canTogglePassword = type === 'password';

  const [textType, setTextType] = useState(type);

  const togglePasswordView = () => {
    setTextType((prev) => (prev === 'password' ? 'text' : 'password'));
  };

  return (
    <div className="relative mb-[1lh] w-full">
      <label htmlFor={props.id} className="space-y-1.5">
        <span className="inline-block">{label}</span>

        <div className="grid grid-cols-2 grid-rows-1">
          <input
            {...props}
            type={textType}
            aria-invalid={!!error}
            aria-describedby={`${inputId}-error`}
            className={clsx('input-field col-span-full row-span-full', props.className, {
              'pr-15': canTogglePassword,
            })}
          />

          {canTogglePassword && (
            <button
              type="button"
              onClick={togglePasswordView}
              className="col-start-2 col-end-3 row-span-full w-fit place-self-end self-stretch rounded-r-lg px-4"
            >
              {textType === 'password' ? (
                <EyeClosedIcon
                  size={18}
                  strokeWidth={1.5}
                  aria-label="Switch input to text type"
                />
              ) : (
                <EyeIcon
                  size={18}
                  strokeWidth={1.5}
                  aria-label="Switch input to password type"
                />
              )}
            </button>
          )}
        </div>
      </label>

      <div id={`${inputId}-error`} className="absolute top-full translate-y-1">
        <p
          className={clsx('text-error! shadow-error invisible text-xs!', {
            visible: !!error,
          })}
        >
          {error}
        </p>
      </div>
    </div>
  );
};

export default TextInput;
