import { notFound } from 'next/navigation';

export const metadata = {
  title: 'Writing — Salaro',
  robots: { index: false, follow: false },
};

export default function WritingPage() {
  notFound();
}
