import React from 'react';
import Link from 'next/link';
import { Linkedin, Facebook, Instagram, Mail } from 'lucide-react';

const socialLinks = [
  { href: 'https://www.linkedin.com/company/pugarch-technology-pvt-ltd/', icon: <Linkedin size={18} />, label: 'LinkedIn' },
  { href: 'https://www.facebook.com/profile.php?id=61587269018749', icon: <Facebook size={18} />, label: 'Facebook' },
  { href: 'https://www.instagram.com/pugarchtechnology?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==', icon: <Instagram size={18} />, label: 'Instagram' },
  { href: 'mailto:info@pugarch.in', icon: <Mail size={18} />, label: 'Email' },
];

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '#services' },
  { name: 'About Us', href: '#about' },
  { name: 'Blog', href: '/blog' }, // ✅ if you plan to add blog pages
  { name: 'Products', href: '#products' },
  { name: 'Contact Us', href: '#contact' },
];

const isoCertifications = [
  {
    src: '/images/iso-9001-2015.png',
    alt: 'ISO 9001:2015 Certified',
    title: 'ISO 9001:2015',
    subtitle: 'Quality Management',
  },
  {
    src: '/images/iso-20000-1-2018.png',
    alt: 'ISO/IEC 20000-1:2018 Certified',
    title: 'ISO/IEC 20000-1:2018',
    subtitle: 'IT Service Management',
  },
  {
    src: '/images/iso-27001-2022.png',
    alt: 'ISO/IEC 27001:2022 Certified',
    title: 'ISO/IEC 27001:2022',
    subtitle: 'Information Security',
  },
];

export default function Footer() {
  return (
    <footer className="bg-black text-white px-6 py-8 relative border-t border-white/20">
      <div className="max-w-7xl mx-auto">
        {/* Join Our Team Button - Top Right */}
        <div className="absolute top-6 right-6">
          <Link
            href="/join-us"
            className="px-6 py-2 rounded-md bg-transparent border-2 border-purple-500 text-white font-semibold shadow-[0_0_15px_rgba(147,51,234,0.5)] hover:shadow-[0_0_25px_rgba(147,51,234,0.8)] transition-all duration-300 hover:bg-purple-500/10"
          >
            Join Our Team!
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pt-8">
          {/* Logo and Social Section */}
          <div className="space-y-6">
            <div>
              <img
                src="/images/3.png"
                alt="PugArch Logo"
                className="w-48 h-auto mb-3"
              />
              <p className="text-gray-400 text-sm">
                PugArch - Shaping Tomorrow&apos;s Tech Landscape
              </p>
            </div>

            {/* Social Icons */}
            <div>
              <p className="text-sm mb-3 font-medium">Follow Us On</p>
              <div className="flex space-x-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    {...(social.href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                    className="w-9 h-9 rounded-sm bg-white/10 flex items-center justify-center text-white hover:bg-purple-500 transition-all duration-300 hover:scale-105"
                    aria-label={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="hover:text-white transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Compliance */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Legal & Compliance</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link href="/about" className="hover:text-white transition-colors duration-200">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors duration-200">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-white transition-colors duration-200">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors duration-200">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/whatsapp" className="hover:text-white transition-colors duration-200">
                  WhatsApp Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Contact Us</h3>
            <div className="space-y-3 text-sm text-gray-300">
              <p>
                <span className="font-medium text-white">Registered Office(Nagpur):</span> L-18 LIC Mahada Colony, Laxman Nagar, Manewada, Nagpur, Maharashtra
              </p>
              <p>
                <span className="font-medium text-white">Branch Office(Mumbai):</span> W-31/2403, Lodha Amara, Sandozbaugh, Thane-400607, Maharashtra, India
              </p>
              <div className="space-y-1">
                <p>• <span className="font-medium text-white">Mail:</span> info@pugarch.in</p>
                <p>• <span className="font-medium text-white">Contact No:</span> 8180006916</p>
              </div>
            </div>
          </div>
        </div>

        {/* ISO Certifications */}
        <div className="mt-8 pt-6 border-t border-white/10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold">
              Certifications &amp; Standards
            </p>
            <div className="flex flex-wrap items-center justify-center gap-5">
              {isoCertifications.map((cert) => (
                <div
                  key={cert.title}
                  className="flex items-center gap-4 px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/60 hover:bg-purple-500/5 transition-all duration-300"
                >
                  <div className="w-20 h-20 rounded-lg bg-white p-1.5 flex items-center justify-center shrink-0 shadow-sm">
                    <img
                      src={cert.src}
                      alt={cert.alt}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="text-left leading-snug">
                    <p className="text-sm font-semibold text-white">{cert.title}</p>
                    <p className="text-xs text-gray-400">{cert.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright and Disclaimer */}
        <div className="mt-6 pt-6 border-t border-white/10">
          <div className="text-center space-y-2">
            <p className="text-sm text-gray-400">
              © {new Date().getFullYear()} PugArch Technology Pvt Ltd. All rights reserved.
            </p>
            <p className="text-xs text-gray-500">
              PugArch Technology is a private technology service provider and is not a government authority.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
