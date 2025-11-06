"use client";

import { Code, Globe, Smartphone, TrendingUp, Palette, Video, Cpu, Lock } from "lucide-react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import ScrollObserver from "@/components/scroll-observer"

const serviceDetails = [
  {
    icon: Code,
    title: "Custom Software Development",
    description:
      "Tailored software solutions built from the ground up to meet your unique business requirements. We create scalable, maintainable code that grows with your business.",
  },
  {
    icon: Globe,
    title: "Web Development",
    description:
      "Modern, responsive websites and web applications using the latest technologies. From simple landing pages to complex web platforms.",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description:
      "Native iOS and Android applications that engage users and drive business results. User-centric design with powerful functionality.",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description:
      "Strategic digital marketing campaigns to grow your online presence. SEO, social media, content marketing, and more.",
  },
  {
    icon: Palette,
    title: "Graphics Design",
    description:
      "Creative visual content including UI/UX design, branding, logos, and marketing materials that make an impact.",
  },
  {
    icon: Video,
    title: "Video Editing & Production",
    description:
      "Professional video production, editing, and animation services. Perfect for marketing, tutorials, and promotional content.",
  },
  {
    icon: Cpu,
    title: "AI & Machine Learning",
    description:
      "Intelligent solutions powered by artificial intelligence and machine learning to automate and enhance your business.",
  },
  {
    icon: Lock,
    title: "Cybersecurity Solutions",
    description: "Protect your digital assets with comprehensive security solutions and best practices implementation.",
  },
]

export default function Services() {
  return (
    <>
      <Navbar />

      <main className="pt-20">
        {/* Hero */}
        <section className="py-24 bg-black">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <ScrollObserver>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">
                Our <span className="text-neon-green">Services</span>
              </h1>
              <p className="text-gray-400 text-lg">Comprehensive digital solutions for every business need</p>
            </ScrollObserver>
          </div>
        </section>

        <section className="py-24 bg-black border-b border-gray-900">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8">
              {serviceDetails.map((service, i) => (
                <ScrollObserver key={i}>
                  <div className="p-8 bg-black border border-gray-800 rounded-lg hover:border-neon-green transition-all group h-full flex flex-col">
                    <service.icon className="w-12 h-12 text-neon-green mb-4 group-hover:scale-110 transition-transform" />
                    <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
                    <p className="text-gray-400 leading-relaxed flex-grow">{service.description}</p>
                  </div>
                </ScrollObserver>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-24 bg-black">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <ScrollObserver className="mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Why Choose <span className="text-neon-green">NurCore Cloud?</span>
              </h2>
            </ScrollObserver>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { num: "50+", label: "Projects Delivered" },
                { num: "10+", label: "Expert Team Members" },
                { num: "5+", label: "Years Experience" },
              ].map((stat, i) => (
                <ScrollObserver key={i}>
                  <div>
                    <p className="text-4xl font-bold text-neon-green mb-2">{stat.num}</p>
                    <p className="text-gray-400">{stat.label}</p>
                  </div>
                </ScrollObserver>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
