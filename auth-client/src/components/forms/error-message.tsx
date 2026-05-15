import { CircleAlert } from 'lucide-react';
import { PropsWithChildren } from 'react';

const ErrorMessage = ({ children }: PropsWithChildren) => {
  return (
    <p className="text-error! flex items-center gap-1 pt-2 text-center text-sm font-semibold!">
      <CircleAlert size={16} aria-hidden="true" />
      {children}
    </p>
  );
};

export default ErrorMessage;
