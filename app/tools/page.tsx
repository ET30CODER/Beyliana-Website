import PageHero from '@/components/PageHero';
import LandedCostCalculator from '@/components/LandedCostCalculator';

export const metadata = {
  title: 'Import Tools & Calculator | Beyliana',
  description: 'Use our free Landed Cost Calculator to estimate shipping, customs, and total import costs from China to Ethiopia.',
};

export default function ToolsPage() {
  return (
    <main>
      <PageHero 
        title="Smart Import Tools"
        subtitle="Calculate your exact landed costs, look up HS codes, and plan your shipment with confidence."
        breadcrumb="Tools"
      />

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <LandedCostCalculator />
        </div>
      </section>
    </main>
  );
}