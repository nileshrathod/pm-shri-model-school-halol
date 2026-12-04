import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

interface RouterContextValue {
  path: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  path: '/',
  navigate: () => undefined,
});

function parseHashPath(): string {
  const rawHash = window.location.hash;
  if (!rawHash || rawHash === '#') {
    return '/';
  }
  const withoutHash = rawHash.startsWith('#') ? rawHash.slice(1) : rawHash;
  const clean = withoutHash.split('?')[0] || '/';
  return clean.startsWith('/') ? clean : `/${clean}`;
}

export function normalizeRoutePath(to: string): string {
  if (!to) {
    return '/';
  }
  const stripped = to.startsWith('#') ? to.slice(1) : to;
  return stripped.startsWith('/') ? stripped : `/${stripped}`;
}

export const HashRouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [path, setPath] = useState<string>(() => parseHashPath());

  useEffect(() => {
    if (!window.location.hash) {
      window.history.replaceState(null, '', '#/');
    }

    const handleHashChange = () => {
      setPath(parseHashPath());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((to: string) => {
    const target = normalizeRoutePath(to);
    const nextHash = `#${target}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = target;
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    setPath(target);
  }, []);

  return <RouterContext.Provider value={{ path, navigate }}>{children}</RouterContext.Provider>;
};

export function useRouter(): RouterContextValue {
  return useContext(RouterContext);
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export const Link: React.FC<LinkProps> = ({ to, onClick, children, ...rest }) => {
  const { navigate } = useRouter();
  const target = normalizeRoutePath(to);

  return (
    <a
      href={`#${target}`}
      onClick={(event) => {
        if (onClick) {
          onClick(event);
        }
        if (
          event.defaultPrevented ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          rest.target === '_blank'
        ) {
          return;
        }
        event.preventDefault();
        navigate(target);
      }}
      {...rest}
    >
      {children}
    </a>
  );
};
