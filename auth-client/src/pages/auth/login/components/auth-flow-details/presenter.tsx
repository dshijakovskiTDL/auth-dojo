import { InfoIcon } from 'lucide-react';
import { ReactNode } from 'react';

type Props = {
  title: ReactNode;
  description: ReactNode;
  info: string;
};

const AuthFlowDetailsPresenter = ({ title, description, info }: Props) => {
  return (
    <div className="bg-accent border-accent-foreground/60 rounded-lg border p-4">
      <div className="*:text-accent-foreground space-y-3">
        <p className="flex items-center gap-1">{title}</p>

        <p className="text-xs! leading-relaxed!">{description}</p>

        <p className="text-primary-dark! flex items-center gap-1 text-xs!">
          <InfoIcon size={15} /> {info}
        </p>
      </div>
    </div>
  );
};

export default AuthFlowDetailsPresenter;
