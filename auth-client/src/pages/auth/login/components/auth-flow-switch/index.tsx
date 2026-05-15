import { ShieldCheck, Cookie, Globe, Smartphone, LucideProps } from 'lucide-react';
import { ElementRef, KeyboardEvent, ReactNode, useRef } from 'react';
import { Link } from 'react-router';

import { AuthFlowType } from '../../../../../utils/types';

type AuthFlowTab = {
  id: AuthFlowType;
  title: string;
  ariaLabel?: string;
  icon: ReactNode;
};

const iconProps: LucideProps = { size: 15, 'aria-hidden': true };

const AUTH_FLOW_TABS: AuthFlowTab[] = [
  {
    id: 'token',
    title: 'Token',
    icon: <ShieldCheck {...iconProps} />,
  },
  {
    id: 'session',
    title: 'Session',
    icon: <Cookie {...iconProps} />,
  },
  {
    id: 'oauth',
    title: 'OAuth',
    icon: <Globe {...iconProps} />,
  },
  {
    id: '2fa',
    title: '2FA',
    ariaLabel: 'Two factor authentication',
    icon: <Smartphone {...iconProps} />,
  },
];

type Props = {
  activeTab: AuthFlowTab['id'];
  onChange: (tab: AuthFlowType) => void;
};

const AuthFlowSwitcher = ({ activeTab, onChange }: Props) => {
  const tabRefs = useRef<ElementRef<'a'>[]>([]);

  const handleKeyDown = (e: KeyboardEvent) => {
    const tabs = tabRefs.current;

    const selectedTab = e.target as HTMLAnchorElement;
    const selectedTabIdx = tabs.indexOf(selectedTab);
    if (selectedTabIdx === -1) return;

    let newTabIdx = -1;

    if (e.key === 'ArrowRight') {
      newTabIdx = (selectedTabIdx + 1) % tabs.length;
    } else if (e.key === 'ArrowLeft') {
      newTabIdx = (selectedTabIdx - 1 + tabs.length) % tabs.length;
    } else {
      return;
    }

    tabs[selectedTabIdx].setAttribute('tabindex', '-1');
    tabs[newTabIdx].setAttribute('tabindex', '0');
    tabs[newTabIdx].focus();

    e.preventDefault();
  };

  return (
    <div className="space-y-2">
      <p className="text-xs! tracking-wider uppercase">Auth flow</p>
      <div
        role="tablist"
        onKeyDown={handleKeyDown}
        aria-orientation="horizontal"
        className="bg-muted border-border-col grid w-full grid-cols-4 gap-1 rounded-lg border p-1"
      >
        {AUTH_FLOW_TABS.map((tab, idx) => (
          <Link
            role="tab"
            key={tab.id}
            to={`#${tab.id}`}
            ref={(ref) => (tabRefs.current[idx] = ref!)}
            aria-label={tab.ariaLabel}
            aria-selected={activeTab === tab.id}
            tabIndex={activeTab === tab.id ? 0 : -1}
            onClick={() => onChange(tab.id)}
            className="hover:bg-card hover:text-foreground aria-selected:bg-primary aria-selected:text-background text-muted-foreground flex items-center justify-center gap-1.5 rounded-md p-2 text-center text-xs font-light transition-colors"
          >
            {tab.icon}
            <span className="sr-only sm:not-sr-only">{tab.title}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default AuthFlowSwitcher;
