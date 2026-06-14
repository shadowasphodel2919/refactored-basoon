import Link from 'next/link';

const footerLinks = [
  { label: 'Home', href: '/' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Contact', href: '/contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#FAF8F5] border-t border-[#E8E4DF]" aria-label="Site footer">
      <div className="container-narrow py-16 md:py-24">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="font-display text-[17px] font-semibold tracking-tight text-[#111111] hover:opacity-70 transition-opacity duration-300"
            >
              Namrata Thakur
            </Link>
            <p className="mt-2 text-[13px] text-[#999999] max-w-xs leading-relaxed">
              UI/UX & Landing Page Designer creating thoughtful digital experiences for modern brands.
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex flex-col gap-3" aria-label="Footer navigation">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[13px] text-[#666666] hover:text-[#111111] transition-colors duration-300 tracking-wide"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Social / Contact */}
          <div className="flex flex-col gap-3">
            <a
              href="mailto:hello@namratathakur.design"
              className="text-[13px] text-[#666666] hover:text-[#111111] transition-colors duration-300 tracking-wide"
              aria-label="Email Namrata Thakur"
            >
              hello@namratathakur.design
            </a>
            <a
              href="https://dribbble.com/namratathakur"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] text-[#666666] hover:text-[#111111] transition-colors duration-300 tracking-wide"
              aria-label="View Dribbble profile"
            >
              Dribbble ↗
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-[#E8E4DF] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[12px] text-[#BBBBBB] tracking-wide">
            © {year} Namrata Thakur. All rights reserved.
          </p>
          <p className="text-[12px] text-[#BBBBBB] tracking-wide">
            Designed & built with care.
          </p>
        </div>
      </div>
    </footer>
  );
}
