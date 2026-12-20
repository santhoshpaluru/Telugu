import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Roast Raja | Free Telugu Roast Game', description: 'Free personalized Telugu roast generator.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="te"><body>{children}</body></html>;
}
