import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          
          {/* LEFT SIDE: LOGO */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/">
              <Image
                src="/images/beyliana-import-sourcing-logo.svg" 
                alt="Beyliana Import & Sourcing Logo"
                width={180}
                height={60}
                priority
              />
            </Link>
          </div>

          {/* CENTER: NAVIGATION LINKS */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link href="/" className="text-[#002060] hover:text-[#F05A28] font-medium transition">
              Home
            </Link>
            <Link href="/about" className="text-[#002060] hover:text-[#F05A28] font-medium transition">
              About Us
            </Link>
            <Link href="/services" className="text-[#002060] hover:text-[#F05A28] font-medium transition">
              Services
            </Link>
            <Link href="/contact" className="text-[#002060] hover:text-[#F05A28] font-medium transition">
              Contact
            </Link>
          </div>

          {/* RIGHT SIDE: PHONE & CTA BUTTON */}
          <div className="hidden md:flex items-center space-x-6">
            <a href="tel:+251911000000" className="text-[#002060] font-bold hover:text-[#F05A28] transition">
              +251 911 00 00 00
            </a>
            <Link 
              href="/quote" 
              className="bg-[#F05A28] text-white px-5 py-2 rounded-md font-bold hover:bg-[#d94e1f] transition shadow-sm"
            >
              Get a Quote
            </Link>
          </div>

        </div>
      </div>
    </nav>
  );
}