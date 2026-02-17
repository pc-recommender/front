import type { Metadata } from 'next';
import { PropsWithChildren } from 'react';
import { Providers } from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'PC Recommender',
  description: '예산과 용도 기반 PC 추천 서비스',
};

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="ko">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
