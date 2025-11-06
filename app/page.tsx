"use client"

import { ArrowRight, Code, Globe, Smartphone, TrendingUp, Palette, Video, CheckCircle } from "lucide-react"
import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import ScrollObserver from "@/components/scroll-observer"
import BannerAnimation from "@/components/banner-animation"

const services = [
  {
    icon: Code,
    title: "Custom Software Development",
    description: "Enterprise-grade custom software tailored to your business requirements",
  },
  {
    icon: Globe,
    title: "Web Development",
    description: "Modern, responsive websites and web applications built with latest technologies",
  },
  {
    icon: Smartphone,
    title: "Mobile Applications",
    description: "Native iOS and Android apps that deliver exceptional user experiences",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description: "Strategic marketing solutions to grow your online presence and revenue",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Beautiful and intuitive interface designs that users love",
  },
  {
    icon: Video,
    title: "Video Production",
    description: "Professional video editing and production for your brand",
  },
]

const projects = [
  {
    title: "E-Commerce Platform",
    description: "Full-featured shopping platform with payment integration",
    image: "https://placeholder.svg?height=300&width=400&query=ecommerce-platform",
  },
  {
    title: "SaaS Dashboard",
    description: "Analytics and management dashboard for enterprise clients",
    image: "https://placeholder.svg?height=300&width=400&query=saas-dashboard",
  },
  {
    title: "Mobile Banking App",
    description: "Secure banking application for iOS and Android",
    image: "https://placeholder.svg?height=300&width=400&query=banking-app",
  },
  {
    title: "AI Analytics Tool",
    description: "Machine learning powered analytics platform",
    image: "https://placeholder.svg?height=300&width=400&query=ai-analytics",
  },
  {
    title: "Real Estate Website",
    description: "Property listing and management platform",
    image: "https://placeholder.svg?height=300&width=400&query=real-estate",
  },
  {
    title: "Social Media Platform",
    description: "Community-driven social networking application",
    image: "https://placeholder.svg?height=300&width=400&query=social-platform",
  },
]

const teamMembers = [
  {
    name: "Muhammad Arsalan",
    role: "Lead Developer & Co-Founder",
    image: "https://placeholder.svg?height=300&width=300&query=team-member-professional-male",
    bio: "Expert in full-stack development with 8+ years of experience in building scalable solutions",
  },
  {
    name: "Muhammad Faizna Latif",
    role: "Creative Director & Co-Founder",
    image: "https://placeholder.svg?height=300&width=300&query=team-member-professional-female",
    bio: "Visionary designer and strategist with passion for innovation and user experience",
  },
]

export default function Home() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen bg-black flex items-center justify-center pt-20 overflow-hidden">
        <BannerAnimation />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20 z-10">
          <ScrollObserver>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-white">
              Transform Your Ideas Into
              <br />
              <span className="text-neon-green">Powerful Digital Solutions</span>
            </h1>
          </ScrollObserver>

          <ScrollObserver>
            <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed">
              NurCore Cloud delivers innovative software development, web solutions, and digital marketing services that
              drive business growth and transform your vision into reality.
            </p>
          </ScrollObserver>

          <ScrollObserver>
         <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-8 mb-20">
  <Link
    href="/services"
    className="flex items-center gap-3 px-8 py-4 bg-neon-green text-black font-semibold rounded-lg 
    hover:bg-neon-green-light transition-all duration-300 shadow-[0_0_20px_rgba(0,255,150,0.4)] hover:shadow-[0_0_30px_rgba(0,255,150,0.6)]"
  >
    Explore Services
    <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
  </Link>

  <Link
    href="/contact"
    className="px-8 py-4 border-2 border-neon-green text-neon-green font-semibold rounded-lg 
    hover:bg-neon-green hover:text-black transition-all duration-300"
  >
    Get in Touch
  </Link>
</div>

          </ScrollObserver>

          {/* Stats */}
          <ScrollObserver>
            <div className="grid grid-cols-3 gap-4 md:gap-8 mt-16">
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-neon-green">50+</p>
                <p className="text-gray-400 text-sm md:text-base mt-2">Projects Delivered</p>
              </div>
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-neon-green">10+</p>
                <p className="text-gray-400 text-sm md:text-base mt-2">Team Members</p>
              </div>
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-neon-green">24/7</p>
                <p className="text-gray-400 text-sm md:text-base mt-2">Support Available</p>
              </div>
            </div>
          </ScrollObserver>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-black border-t border-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <ScrollObserver>
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                  About <span className="text-neon-green">NurCore Cloud</span>
                </h2>
                <p className="text-gray-400 text-lg mb-4 leading-relaxed">
                  We are a passionate team of developers and designers dedicated to creating innovative digital
                  solutions that empower businesses to succeed in the modern digital landscape.
                </p>
                <p className="text-gray-400 text-lg mb-6 leading-relaxed">
                  Founded by Muhammad Arsalan and Muhammad Faizna Latif, NurCore Cloud has grown to become a trusted
                  partner for over 500 businesses worldwide, delivering cutting-edge software solutions with exceptional
                  quality and customer service.
                </p>
                <div className="space-y-3">
                  {[
                    "Expert Team of 50+ Professionals",
                    "500+ Successful Projects Delivered",
                    "24/7 Premium Customer Support",
                    "10+ Years Combined Experience",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle className="text-neon-green flex-shrink-0" size={20} />
                      <p className="text-white">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollObserver>

            <ScrollObserver>
              <div className="relative h-96 rounded-lg overflow-hidden border border-gray-800">
                <img
                  src="https://placeholder.svg?height=400&width=500&query=team-working-on-software-project"
                  alt="NurCore Cloud team collaborating on software development projects"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-black/30 to-transparent"></div>
              </div>
            </ScrollObserver>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-black border-b border-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollObserver className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              Our <span className="text-neon-green">Services</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Comprehensive digital solutions tailored to transform your business and drive measurable results
            </p>
          </ScrollObserver>

          <div className="grid md:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <ScrollObserver key={i}>
                <div className="p-8 bg-black border border-gray-800 rounded-lg hover:border-neon-green transition-all duration-300 group h-full flex flex-col">
                  <service.icon size={40} className="text-neon-green mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                  <p className="text-gray-400 leading-relaxed flex-grow">{service.description}</p>
                </div>
              </ScrollObserver>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-black border-b border-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollObserver className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              Meet Our <span className="text-neon-green">Leadership Team</span>
            </h2>
            <p className="text-gray-400 text-lg">Experienced professionals driving innovation and excellence</p>
          </ScrollObserver>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {teamMembers.map((member, i) => (
              <ScrollObserver key={i}>
                <div className="group relative overflow-hidden rounded-lg border border-gray-800 hover:border-neon-green transition-all">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={`${member.name}, ${member.role} at NurCore Cloud`}
                    className="w-full h-96 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-2xl font-bold mb-1">{member.name}</h3>
                    <p className="text-neon-green font-semibold mb-2">{member.role}</p>
                    <p className="text-gray-300 text-sm">{member.bio}</p>
                  </div>
                </div>
              </ScrollObserver>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-24 bg-black border-b border-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollObserver className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              Our <span className="text-neon-green">Portfolio</span>
            </h2>
            <p className="text-gray-400 text-lg">Showcase of our latest and most impactful projects</p>
          </ScrollObserver>

          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <ScrollObserver key={i}>
                <div className="relative h-72 rounded-lg overflow-hidden group cursor-pointer border border-gray-800 hover:border-neon-green transition-all">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={`${project.title} - ${project.description}`}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90 group-hover:opacity-70 transition-all"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-xl font-bold text-white mb-2">{project.title}</p>
                    <p className="text-gray-300 text-sm">{project.description}</p>
                  </div>
                </div>
              </ScrollObserver>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
