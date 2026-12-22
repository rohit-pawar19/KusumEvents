import React from "react";
import { Link } from "react-router-dom";

const FooterIcon = ({ type, size = 18, className = "" }) => {
  const common = {
    "aria-hidden": true,
    viewBox: "0 0 24 24",
    width: size,
    height: size,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className,
  };

  const paths = {
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".5" fill="currentColor" /></>,
    whatsapp: <><path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.6a8.5 8.5 0 1 1 16.3-3.9Z" /><path d="M8.5 8.3c.2-.4.4-.4.7-.4h.4c.2 0 .3.1.4.4l.6 1.4c.1.2.1.4 0 .6l-.4.5c-.1.2-.2.3 0 .5.4.7 1 1.3 1.8 1.7.2.1.4.1.5-.1l.6-.7c.2-.2.3-.2.5-.1l1.4.7c.2.1.3.2.3.4 0 .3-.2.9-.6 1.2-.4.4-.9.6-1.5.5-.7-.1-1.6-.4-2.8-1.3-1.4-1.1-2.3-2.5-2.5-3.2-.3-.7 0-1.4.2-1.8Z" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    up: <><path d="m18 15-6-6-6 6" /></>,
  };

  return <svg {...common}>{paths[type]}</svg>;
};

const Footer = () => {
  return (
    <footer className="bg-[#641C23] text-[#FAF5E9]">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-20 pb-14">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">

          {/* Brand Section */}
          <div className="lg:col-span-1">

            <h2 className="font-serif text-4xl tracking-wide text-[#D8BD83] mb-3">
              Kusum
            </h2>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-px bg-[#AD9256]"></div>
              <span className="text-[#AD9256] text-xs">✦</span>
              <div className="w-10 h-px bg-[#AD9256]"></div>
            </div>

            <p className="text-white/65 text-sm leading-7 max-w-xs">
              Creating beautiful experiences and unforgettable memories
              with elegance, creativity and timeless attention to detail.
            </p>

          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-2xl text-[#D8BD83] mb-7">
              Quick Links
            </h3>

            <ul className="space-y-4 text-sm text-white/70">

              <li>
                <Link to="/" className="hover:text-[#D8BD83] transition">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/about" className="hover:text-[#D8BD83] transition">
                  About Us
                </Link>
              </li>

              <li>
                <Link to="/service" className="hover:text-[#D8BD83] transition">
                  Our Services
                </Link>
              </li>

              <li>
                <Link to="/gallery" className="hover:text-[#D8BD83] transition">
                  Gallery
                </Link>
              </li>

              <li>
                <Link to="/contact" className="hover:text-[#D8BD83] transition">
                  Contact Us
                </Link>
              </li>

            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-serif text-2xl text-[#D8BD83] mb-7">
              Our Services
            </h3>

            <ul className="space-y-4 text-sm text-white/70">

              <li>
                <Link to="/service" className="hover:text-[#D8BD83] transition">
                  Wedding Planning
                </Link>
              </li>

              <li>
                <Link to="/service" className="hover:text-[#D8BD83] transition">
                  Wedding Decoration
                </Link>
              </li>

              <li>
                <Link to="/service" className="hover:text-[#D8BD83] transition">
                  Photography
                </Link>
              </li>

              <li>
                <Link to="/service" className="hover:text-[#D8BD83] transition">
                  Event Management
                </Link>
              </li>

              <li>
                <Link to="/service" className="hover:text-[#D8BD83] transition">
                  Corporate Events
                </Link>
              </li>

            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="font-serif text-2xl text-[#D8BD83] mb-7">
              Get In Touch
            </h3>

            <div className="space-y-6 text-sm text-white/70">

              <div className="flex gap-4 items-center">
                <FooterIcon type="whatsapp" size={19} className="text-[#D8BD83] shrink-0" />
                <a href="https://wa.me/919325475923" target="_blank" rel="noopener noreferrer" className="hover:text-[#D8BD83] transition">
                  +91 93254 75923
                </a>
              </div>

              <div className="flex gap-4 items-center">
                <FooterIcon type="instagram" size={19} className="text-[#D8BD83] shrink-0" />
                <a href="https://www.instagram.com/kusum.official01/" target="_blank" rel="noopener noreferrer" className="hover:text-[#D8BD83] transition">
                  @kusum.official01
                </a>
              </div>

              <div className="flex gap-4 items-start">
                <FooterIcon type="mail" size={19} className="text-[#D8BD83] shrink-0 mt-1" />
                <a
                  href="mailto:kusumevents0105@gmail.com"
                  className="hover:text-[#D8BD83] transition break-all"
                >
                  kusumevents0105@gmail.com
                </a>
              </div>

            </div>

          </div>

        </div>
      </div>

      {/* Decorative Divider */}
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="border-t border-[#AD9256]/30"></div>
      </div>

      {/* Bottom Footer */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-7">

        <div className="flex flex-col md:flex-row justify-between items-center gap-5">

          <p className="text-white/50 text-xs text-center">
            © {new Date().getFullYear()} Kusum. All Rights Reserved.
          </p>

          <p className="text-[#D8BD83] font-serif italic text-lg">
            Elegance in Every Detail.
          </p>

          <button
            onClick={() =>
              window.scrollTo({ top: 0, behavior: "smooth" })
            }
            className="flex items-center gap-2 text-white/70 text-xs uppercase tracking-widest hover:text-[#D8BD83] transition"
          >
            Back To Top
            <FooterIcon type="up" size={16} />
          </button>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
