import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'FocusNest — Make room for focus', description: 'A quiet home for deep work, Pomodoro sessions and original ambient soundscapes.' };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) { return <html lang="en"><body>{children}</body></html>; }
