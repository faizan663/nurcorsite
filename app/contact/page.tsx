"use client"

import { Mail, Phone, Globe, Facebook, Linkedin, Instagram } from "lucide-react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import ScrollObserver from "@/components/scroll-observer"

export default function Contact() {
  return (
    <>
      <Navbar />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-24 bg-black">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <ScrollObserver>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">
                Get in <span className="text-neon-green">Touch</span>
              </h1>
              <p className="text-gray-400 text-lg">
                Have a question or want to work together? We'd love to hear from you.
              </p>
            </ScrollObserver>
          </div>
        </section>

        {/* Contact Info */}
        <section className="py-24 bg-black border-b border-gray-900">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              {/* Email Card */}
              <ScrollObserver>
                <div className="p-8 bg-black border border-gray-800 rounded-lg hover:border-neon-green transition-all text-center">
                  <div className="flex justify-center mb-6">
                    <Mail className="w-12 h-12 text-neon-green" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">Email</h3>
                  <p className="text-gray-400 mb-4">Send us an email anytime</p>
                  <a
                    href="mailto:info@nurcorecloud.com"
                    className="text-neon-green font-semibold hover:text-neon-green-light transition-colors text-lg"
                  >
                    info@nurcorecloud.com
                  </a>
                </div>
              </ScrollObserver>

              {/* Phone Card */}
              <ScrollObserver>
                <div className="p-8 bg-black border border-gray-800 rounded-lg hover:border-neon-green transition-all text-center">
                  <div className="flex justify-center mb-6">
                    <Phone className="w-12 h-12 text-neon-green" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">Phone</h3>
                  <p className="text-gray-400 mb-4">Call us directly</p>
                  <a
                    href="tel:+923188312992"
                    className="text-neon-green font-semibold hover:text-neon-green-light transition-colors text-lg"
                  >
                    +92 3188312992
                  </a>
                </div>
              </ScrollObserver>

              {/* Website Card */}
              <ScrollObserver>
                <div className="p-8 bg-black border border-gray-800 rounded-lg hover:border-neon-green transition-all text-center">
                  <div className="flex justify-center mb-6">
                    <Globe className="w-12 h-12 text-neon-green" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">Website</h3>
                  <p className="text-gray-400 mb-4">Visit our website</p>
                  <a
                    href="https://www.nurcorecloud.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neon-green font-semibold hover:text-neon-green-light transition-colors text-lg"
                  >
                    www.nurcorecloud.com
                  </a>
                </div>
              </ScrollObserver>
            </div>
          </div>
        </section>

        {/* Social Media */}
        <section className="py-24 bg-black border-b border-gray-900">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <ScrollObserver>
              <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white">
                Follow Us on <span className="text-neon-green">Social Media</span>
              </h2>
            </ScrollObserver>

            <ScrollObserver>
              <div className="flex justify-center gap-6 flex-wrap">
                {[ 
                  { icon: Facebook, label: "Facebook", href: "#" },
                  { icon: Linkedin, label: "LinkedIn", href: "#" },
                  { icon: Instagram, label: "Instagram", href: "#" },
                ].map((social, i) => (
                  <a
                    key={i}
                    href={social.href}
                    aria-label={social.label}
                    className="p-4 bg-black border border-gray-800 rounded-lg text-neon-green hover:border-neon-green hover:bg-neon-green hover:text-black transition-all group"
                  >
                    <social.icon size={32} />
                  </a>
                ))}
              </div>
            </ScrollObserver>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
