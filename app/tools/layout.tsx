import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'China to Ethiopia Import Cost Calculator | Beyliana',
  description: 'Free calculator for the cost of importing from China to Ethiopia, with duty, VAT and surtax in USD and birr. Includes CBM, container and HS code tools.',
  alternates: { canonical: '/tools' },
};

export default function ToolsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
