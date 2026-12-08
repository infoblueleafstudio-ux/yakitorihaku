import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'お品書き',
  description:
    '川越「やきとり 箔」のお品書き。おまかせ串コース（8本 2,420円／14本 3,850円）、串焼き、一品料理、〆、甘味まで。',
  alternates: { canonical: '/menu' },
};

export default function MenuLayout({ children }: { children: React.ReactNode }) {
  return children;
}
