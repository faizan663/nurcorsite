import { Facebook, Linkedin, Instagram, Mail, Phone, Globe } from "lucide-react"

export default function Footer() {
  return (
    <footer className="border-t border-gray-900 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="text-center md:text-left">
            <img
              src="/logo.png"
              alt="NurCore Cloud Logo"
              width={80}
              height={80}
              className="mx-auto md:mx-0 hover:opacity-80 transition-opacity object-contain mb-4"
            />

            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Innovating digital solutions for businesses worldwide.
            </p>

            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-center gap-2 text-gray-400 hover:text-neon-green transition-colors">
                <Mail size={16} className="text-neon-green flex-shrink-0" />
                <a href="mailto:info@nurcorecloud.com">info@nurcorecloud.com</a>
              </div>
              <div className="flex items-center gap-2 text-gray-400 hover:text-neon-green transition-colors">
                <Phone size={16} className="text-neon-green flex-shrink-0" />
                <a href="tel:+923188312992">+92 3188312992</a>
              </div>
              <div className="flex items-center gap-2 text-gray-400 hover:text-neon-green transition-colors">
                <Globe size={16} className="text-neon-green flex-shrink-0" />
                <a href="https://www.nurcorecloud.com" target="_blank" rel="noopener noreferrer">
                  www.nurcorecloud.com
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              {["Home","About", "Services", "Contact"].map((link) => (
                <li key={link}>
                  <a href={`/${link.toLowerCase()}`} className="hover:text-neon-green transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              {["Cloud Solutions", "Web Development", "Mobile Apps", "Digital Marketing", "UI/UX Design"].map(
                (service) => (
                  <li key={service}>{service}</li>
                ),
              )}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Follow Us</h4>
            <div className="flex gap-4 mb-6">
              {[
                { icon: Facebook, href: "#", label: "Facebook" },
                { icon: Linkedin, href: "#", label: "LinkedIn" },
                { icon: Instagram, href: "#", label: "Instagram" },
              ].map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  aria-label={item.label}
                  className="p-3 rounded-lg bg-black border border-gray-800 hover:bg-neon-green hover:text-black text-neon-green transition-all"
                >
                  <item.icon size={20} />
                </a>
              ))}
            </div>
            <div className="text-sm text-gray-500">
              <p>© 2025 NurCore Cloud</p>
              <p>All Rights Reserved</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-900 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">© 2025 NurCore Cloud — All Rights Reserved</p>
            <div className="flex gap-6 text-sm text-gray-500">
              <a href="#" className="hover:text-neon-green transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-neon-green transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
