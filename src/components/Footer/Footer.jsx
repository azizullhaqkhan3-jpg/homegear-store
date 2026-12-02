import {
  UsersRound,
  Camera,
  MessageCircle,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

import { footerData } from "./FooterData";

function Footer() {
  return (
    <footer id="contact" className="bg-gray-950 px-4 pb-6 pt-16 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 sm:grid-cols-2 lg:grid-cols-4">

        {/* Brand */}
        <div>
          <a href="#home" className="text-2xl font-extrabold text-fuchsia-400">
            {footerData.logo}
            <span className="text-purple-400">.</span>
          </a>

          <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">
            {footerData.description}
          </p>

          <div className="mt-6 flex gap-3">
            <a
              href="https://facebook.com"
              aria-label="Facebook"
              className="rounded-full bg-white/10 p-3 transition hover:bg-fuchsia-600"
            >
              <UsersRound size={18} />
            </a>

            <a
              href="https://instagram.com"
              aria-label="Instagram"
              className="rounded-full bg-white/10 p-3 transition hover:bg-fuchsia-600"
            >
              <Camera size={18} />
            </a>

            <a
              href="https://twitter.com"
              aria-label="Twitter"
              className="rounded-full bg-white/10 p-3 transition hover:bg-fuchsia-600"
            >
              <MessageCircle size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-bold">Quick Links</h3>

          <ul className="mt-6 space-y-4">
            {footerData.quickLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="text-sm text-gray-400 transition hover:text-fuchsia-400"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <h3 className="text-lg font-bold">Customer Service</h3>

          <ul className="mt-6 space-y-4">
            {footerData.customerLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="text-sm text-gray-400 transition hover:text-fuchsia-400"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-bold">Contact Information</h3>

          <ul className="mt-6 space-y-5 text-sm text-gray-400">
            <li className="flex items-center gap-3">
              <Mail size={18} className="shrink-0 text-fuchsia-400" />
              {footerData.contact.email}
            </li>

            <li className="flex items-center gap-3">
              <Phone size={18} className="shrink-0 text-fuchsia-400" />
              {footerData.contact.phone}
            </li>

            <li className="flex items-center gap-3">
              <MapPin size={18} className="shrink-0 text-fuchsia-400" />
              {footerData.contact.address}
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-7xl border-t border-white/10 pt-6 text-center">
        <p className="text-sm text-gray-500">
          {footerData.copyright}
        </p>
      </div>
    </footer>
  );
}

export default Footer;