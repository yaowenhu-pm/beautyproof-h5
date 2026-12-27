import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

export const metadata: Metadata = {
  title: '真妍盾｜美妆内容可信吗？',
  description: '对照美妆宣传原文、成分研究与适用条件。可分析范围取决于材料完整性与服务状态。',
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    title: '真妍盾｜这条美妆内容可信吗？',
    description: '对照美妆宣传原文、成分研究与适用条件。可分析范围取决于材料完整性与服务状态。',
    images: [{ url: '/og.png', width: 1731, height: 909, alt: '真妍盾 BeautyProof 社交分享卡片' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '真妍盾｜这条美妆内容可信吗？',
    description: '对照美妆宣传原文、成分研究与适用条件。可分析范围取决于材料完整性与服务状态。',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body></html>;
}
