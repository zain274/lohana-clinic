import Link from 'next/link';
import { Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-teal-900 text-white pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <img src="/logo.png" alt="Lohana Skin Care" className="h-14 w-auto brightness-0 invert mb-4" />
            <p className="text-teal-200 text-sm leading-relaxed">
              Premium skin care treatments delivered with expertise and care.
            </p>
            <div className="flex gap-4 mt-5">
              <a href="#" className="text-teal-300 hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-teal-300 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display text-lg mb-5 text-teal-100">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'Services', 'About', 'Blog', 'Contact'].map((l) => (
                <li key={l}>
                  <Link
                    href={`/${l === 'Home' ? '' : l.toLowerCase()}`}
                    className="text-teal-300 hover:text-white text-sm transition-colors"
                  >
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-lg mb-5 text-teal-100">Services</h4>
            <ul className="space-y-3 text-sm text-teal-300">
             {['Acne Therapy', 'Anti-Aging', 'Laser Therapy', 'Hair Consultations', 'Skin Consultations'].map((s) => (
                <li key={s}>
                  <Link href="/services" className="hover:text-white transition-colors">{s}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg mb-5 text-teal-100">Contact</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-teal-300">
                <MapPin size={16} className="mt-0.5 shrink-0 text-brand-light" />
                <span>Shop # 8, Al-Zahra Arcade, Aga Khan III Rd (Garden Road), Soldier Bazaar, Karachi,<br />Karachi, Pakistan</span>
              </li>
              <li className="flex gap-3 text-sm text-teal-300">
                <Phone size={16} className="shrink-0 text-brand-light" />
                <a href="tel:+923062012125" className="hover:text-white transition-colors">+92 306 2012125</a>
              </li>
              <li className="flex gap-3 text-sm text-teal-300">
                <Mail size={16} className="shrink-0 text-brand-light" />
                <a href="mailto:info@lohanaskin.com" className="hover:text-white transition-colors">info@lohanaskin.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-teal-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-teal-400 text-sm">© {new Date().getFullYear()} Lohana Skin Care Clinic. All rights reserved.</p>
          <Link href="/book" className="btn-primary text-sm py-2">
            Book Appointment
          </Link>
        </div>
      </div>
    </footer>
  );
}
