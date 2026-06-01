import clsx from 'clsx';
import { ComponentProps, CSSProperties } from 'react';

type Props = {
  size?: number;
  color?: 'light' | 'dark';
} & ComponentProps<'div'>;

const Spinner = ({ size, color = 'light', className }: Props) => {
  return (
    <div
      aria-busy="true"
      aria-label="Loading"
      style={{ '--size': `${size || 20}px` } as CSSProperties}
      className={clsx(
        'size-(--size) animate-spin rounded-full border-2 border-t-transparent! bg-transparent',
        color === 'light' ? 'border-primary-foreground' : 'border-foreground',
        className,
      )}
    ></div>
  );
};

export default Spinner;
