import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  Instagram,
  Facebook,
  Twitter,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { STORE_INFO, FAQS } from '../data/sportsData';

const Footer = ({ onSelectCategory, onNavigateShop, onNavigateHome }) => {
  const [openFaq, setOpenFaq] = useState(null);
  const [showFaqSection, setShowFaqSection] = useState(false);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <footer className="bg-zinc-950 border-t border-zinc-850 text-zinc-400 text-xs">
      {/* Interactive FAQ Drawer Accordion */}
      <div className="border-b border-zinc-850 bg-zinc-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => setShowFaqSection(!showFaqSection)}
            className="w-full flex items-center justify-between text-xs font-mono uppercase text-zinc-300 hover:text-white py-1"
          >
            <span className="font-bold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-brand-red" />
              <span>Frequently Asked Questions (Shipping, Pickup, Authenticity)</span>
            </span>
            <span className="text-zinc-500 font-mono text-[11px] flex items-center gap-1">
              {showFaqSection ? 'Hide FAQs' : 'View FAQs'}
              {showFaqSection ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </span>
          </button>

          {showFaqSection && (
            <div className="pt-4 pb-2 space-y-2 divide-y divide-zinc-800">
              {FAQS.map((faq, idx) => (
                <div key={idx} className="pt-2">
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full text-left font-medium text-white flex justify-between items-center text-xs py-1"
                  >
                    <span>{faq.q}</span>
                    <span className="text-brand-red text-xs">{openFaq === idx ? '−' : '+'}</span>
                  </button>
                  {openFaq === idx && (
                    <p className="text-zinc-400 text-xs mt-1 pb-2 leading-relaxed">
                      {faq.a}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main Footer Links Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Col 1: Brand & Arvi Store Info (5 Cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div
              className="flex items-center gap-3 cursor-pointer select-none"
              onClick={onNavigateHome}
            >
              <div className="w-9 h-9 bg-brand-red rounded-lg flex items-center justify-center text-white font-athletic font-bold text-lg -skew-x-6">
                <span className="skew-x-6">AMS</span>
              </div>
              <div>
                <span className="font-athletic text-2xl font-bold uppercase text-white tracking-wider">
                  Anand Mangal Sports
                </span>
                <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
                  Arvi • Wardha • Maharashtra
                </p>
              </div>
            </div>

            <p className="text-zinc-400 text-xs leading-relaxed max-w-md">
              Your trusted local sports destination in Arvi, Wardha. Authorized retailer for top brands including SG, SS, DSC, Yonex, Nivia, Cosco, and Puma. Providing competitive tournament gear to athletes across Maharashtra and India.
            </p>

            <div className="space-y-2 pt-2 text-xs font-mono text-zinc-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-red shrink-0 mt-0.5" />
                <span>{STORE_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-red shrink-0" />
                <span>{STORE_INFO.phone} (Mon - Sat, 9:30 AM - 9:00 PM)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-red shrink-0" />
                <span>{STORE_INFO.email}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-brand-red shrink-0" />
                <span>{STORE_INFO.openingHours}</span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#instagram"
                className="w-8 h-8 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white flex items-center justify-center border border-zinc-800 transition-colors"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#facebook"
                className="w-8 h-8 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white flex items-center justify-center border border-zinc-800 transition-colors"
                title="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#twitter"
                className="w-8 h-8 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white flex items-center justify-center border border-zinc-800 transition-colors"
                title="Twitter / X"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Shop Categories (3 Cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-athletic text-sm font-bold uppercase text-white tracking-wider">
              Shop by Sport
            </h4>
            <ul className="space-y-2 text-xs">
              {[
                { name: 'Cricket Gear', slug: 'cricket' },
                { name: 'Football & Boots', slug: 'football' },
                { name: 'Badminton Racquets', slug: 'badminton' },
                { name: 'Tennis Equipment', slug: 'tennis' },
                { name: 'Running & Track', slug: 'running' },
                { name: 'Fitness & Gym', slug: 'fitness' },
                { name: 'Sports Shoes', slug: 'shoes' },
                { name: 'Sports Accessories', slug: 'accessories' },
              ].map((item) => (
                <li key={item.slug}>
                  <button
                    onClick={() => onSelectCategory(item.slug)}
                    className="hover:text-white transition-colors"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Customer Support (2 Cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-athletic text-sm font-bold uppercase text-white tracking-wider">
              Customer Support
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => setShowFaqSection(true)}
                  className="hover:text-white text-left"
                >
                  FAQs & Sizing
                </button>
              </li>
              <li>
                <button
                  onClick={() => alert(`Contact Store: ${STORE_INFO.phone}\n${STORE_INFO.address}`)}
                  className="hover:text-white text-left"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <span className="text-zinc-500">Shipping Policy</span>
              </li>
              <li>
                <span className="text-zinc-500">14-Day Returns</span>
              </li>
              <li>
                <span className="text-zinc-500">100% Genuine Guarantee</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Company & Backend (2 Cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-athletic text-sm font-bold uppercase text-white tracking-wider">
              Company
            </h4>
            <ul className="space-y-2 text-xs font-mono">
              <li>
                <span className="text-zinc-300">About Anand Mangal Sports</span>
              </li>
              <li>
                <span className="text-zinc-400">Arvi Store Hub</span>
              </li>
              <li className="pt-2">
                <a
                  href="http://127.0.0.1:8000/admin/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-brand-red hover:underline block"
                >
                  ⚙️ Django Admin →
                </a>
              </li>
              <li>
                <a
                  href="http://127.0.0.1:8000/api/products/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white block"
                >
                  REST API
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright, Location & Terms */}
        <div className="mt-12 pt-8 border-t border-zinc-850 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] font-mono text-zinc-500">
          <div>
            © {new Date().getFullYear()} Anand Mangal Sports. All rights reserved. • Arvi, Wardha, Maharashtra, India.
          </div>

          <div className="flex items-center gap-4 text-zinc-400">
            <span>Privacy Policy</span>
            <span>•</span>
            <span>Terms & Conditions</span>
            <span>•</span>
            <span>UPI Enabled</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
