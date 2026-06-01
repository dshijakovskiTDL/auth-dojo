import clsx from 'clsx';
import { PropsWithChildren } from 'react';

import Spinner from '../ui/spinner';

type Props = {
  loading?: boolean;
};

const SubmitButton = ({ loading, children }: PropsWithChildren<Props>) => {
  return (
    <button type="submit" disabled={loading} className="submit-btn">
      <span className={clsx('invisible', { visible: loading })}>
        <Spinner />
      </span>

      <span
        className={clsx('flex items-center justify-center gap-2', { invisible: loading })}
      >
        {children}
      </span>
    </button>
  );
};

export default SubmitButton;
