export default function PageHero({ title, subtitle }: { title: string; subtitle?: string; breadcrumb?: string }) {
  return (
    <section className="px-5 pb-14 pt-14 text-center sm:px-8 md:pb-16 md:pt-20">
      <h1 className="mx-auto max-w-4xl text-[36px] font-semibold leading-[1.1] tracking-tight text-[#1d1d1f] md:text-[56px]">{title}</h1>
      {subtitle && <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-[#424245] md:text-[21px]">{subtitle}</p>}
    </section>
  );
}
