import Link from 'next/link';

interface PageHeroProps {
  title: string;
  subtitle: string;
  breadcrumb?: string;
}

export default function PageHero({ title, subtitle, breadcrumb }: PageHeroProps) {
  return (
    <section className="bg-gradient-to-br from-[#001a4d] via-[#002060] to-[#003080] text-white py-20 relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-10 w-64 h-64 bg-[#F05A28] rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {breadcrumb && (
          <div className="flex items-center justify-center gap-2 text-sm text-gray-300 mb-4">
            <Link href="/" className="hover:text-[#F05A28] transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white font-medium">{breadcrumb}</span>
          </div>
        )}
        <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">{title}</h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
}