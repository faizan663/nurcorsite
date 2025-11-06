"use client";

import { Award, Users, Zap } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ScrollObserver from "@/components/scroll-observer";

const teamMembers = [
  { name: "Alex Johnson", position: "CEO & Founder", image: "/diverse-ceo-group.png" },
  { name: "Sarah Chen", position: "Lead Developer", image: "/developer-working.png" },
  { name: "Marcus Williams", position: "Design Director", image: "/diverse-designers-brainstorming.png" },
  { name: "Emily Rodriguez", position: "Marketing Lead", image: "/marketer.png" },
];

export default function About() {
  return (
    <>
      <Navbar />

      <main className="pt-20">
        {/* Hero */}
        <section className="py-20 bg-black">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">
              Our <span className="text-neon-green">Story</span>
            </h1>
            <p className="text-gray-400 text-xl">
              Building the future of digital innovation, one project at a time
            </p>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20 bg-black border-t border-gray-900 border-b border-gray-900">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12">
              <ScrollObserver>
                <div className="p-8 bg-black border border-gray-800 rounded-lg hover:border-neon-green transition-all">
                  <h2 className="text-3xl font-bold mb-4 text-white">
                    Our <span className="text-neon-green">Mission</span>
                  </h2>
                  <p className="text-gray-400 leading-relaxed">
                    To empower businesses with cutting-edge digital solutions that drive growth, innovation, and success.
                    We believe in creating technology that solves real problems and delivers measurable results.
                  </p>
                </div>
              </ScrollObserver>

              <ScrollObserver>
                <div className="p-8 bg-black border border-gray-800 rounded-lg hover:border-neon-green transition-all">
                  <h2 className="text-3xl font-bold mb-4 text-white">
                    Our <span className="text-neon-green">Vision</span>
                  </h2>
                  <p className="text-gray-400 leading-relaxed">
                    To be the global leader in digital transformation, recognized for our innovation, expertise, and
                    unwavering commitment to client success. We envision a world where technology enables every business
                    to reach their full potential.
                  </p>
                </div>
              </ScrollObserver>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-black">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-16 text-white">
              Our <span className="text-neon-green">Values</span>
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: Award, title: "Excellence", description: "We pursue excellence in everything we do" },
                { icon: Users, title: "Collaboration", description: "We believe in the power of teamwork" },
                { icon: Zap, title: "Innovation", description: "We embrace new ideas and technologies" },
              ].map((value, i) => (
                <ScrollObserver key={i}>
                  <div className="p-8 bg-black border border-gray-800 rounded-lg text-center hover:border-neon-green transition-all">
                    <value.icon className="w-12 h-12 text-neon-green mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-2 text-white">{value.title}</h3>
                    <p className="text-gray-400">{value.description}</p>
                  </div>
                </ScrollObserver>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20 bg-black border-t border-gray-900">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-16 text-white">
              Meet Our <span className="text-neon-green">Team</span>
            </h2>

            <div className="grid md:grid-cols-4 gap-8">
              {teamMembers.map((member, i) => (
                <ScrollObserver key={i}>
                  <div className="text-center group">
                    <div className="relative h-48 mb-4 rounded-lg overflow-hidden border border-gray-800 group-hover:border-neon-green transition-all">
                      <img
                        src={member.image ? member.image : "/placeholder.svg"}
                        alt={member.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="text-lg font-bold text-white">{member.name}</h3>
                    <p className="text-neon-green">{member.position}</p>
                  </div>
                </ScrollObserver>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
