import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog & Chronicles — Vedanta Mission | Indore Ashram',
  description:
    'Explore 39 archived chronicles, Gyana Yagna reports, scriptural reflections, and Ashram updates from Vedanta Mission & Vedanta Ashram, Indore.',
  alternates: {
    canonical: 'https://vmission.org.in/blog/',
  },
  openGraph: {
    title: 'Blog & Chronicles — Vedanta Mission',
    description:
      'Archived reflections, Gyana Yagna chronicles, and Ashram updates from Vedanta Mission, Indore.',
    url: 'https://vmission.org.in/blog/',
    siteName: 'Vedanta Mission',
    type: 'website',
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
