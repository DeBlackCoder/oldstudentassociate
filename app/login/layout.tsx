import { SessionProvider } from 'next-auth/react';
import type { ReactNode } from 'react';

export default function LoginLayout({ children }: { children: ReactNode }) {
  return <SessionProvider>{children}</SessionProvider>;
}
