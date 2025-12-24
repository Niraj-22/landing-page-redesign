"use client";

import type React from "react";

import { useState } from "react";
import { GlassmorphismNav } from "@/components/glassmorphism-nav";
import Aurora from "@/components/Aurora";
import { Footer } from "@/components/footer";
import { Mail, Phone, MapPin } from "lucide-react";
import { AURORA_COLORS } from "@/lib/constants";

export default function ContactUsPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-black overflow-hidden">
      <main className="min-h-screen relative overflow-hidden">
        <div className="fixed inset-0 w-full h-full">
          <Aurora
            colorStops={AURORA_COLORS}
            amplitude={1.2}
            blend={0.6}
            speed={0.8}
          />
        </div>
        <div className="relative z-10">
          <GlassmorphismNav />

          <section className="py-32 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="animate-fade-in-hero mb-16">
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                  Get in Touch
                </h1>
                <p className="text-lg text-white/70 max-w-2xl">
                  Have a question or ready to start your cloud transformation?
                  We'd love to hear from you.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8 mb-16">
                <div className="p-6 rounded-xl border border-white/10 bg-white/5">
                  <Mail className="text-teal-400 mb-4" size={32} />
                  <h3 className="text-lg font-semibold text-white mb-2">
                    Email
                  </h3>
                  <p className="text-white/70">hello@cloudtech.com</p>
                </div>
                <div className="p-6 rounded-xl border border-white/10 bg-white/5">
                  <Phone className="text-teal-400 mb-4" size={32} />
                  <h3 className="text-lg font-semibold text-white mb-2">
                    Phone
                  </h3>
                  <p className="text-white/70">+1 (555) 123-4567</p>
                </div>
                <div className="p-6 rounded-xl border border-white/10 bg-white/5">
                  <MapPin className="text-teal-400 mb-4" size={32} />
                  <h3 className="text-lg font-semibold text-white mb-2">
                    Location
                  </h3>
                  <p className="text-white/70">Global Presence</p>
                </div>
              </div>

              <form
                onSubmit={handleSubmit}
                className="p-8 rounded-2xl border border-white/10 bg-linear-to-br from-white/5 to-white/[0.02]"
              >
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-teal-400"
                    required
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    className="px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-teal-400"
                    required
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    className="px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-teal-400"
                  />
                  <input
                    type="text"
                    name="company"
                    placeholder="Company Name"
                    value={formData.company}
                    onChange={handleChange}
                    className="px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-teal-400"
                  />
                </div>

                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-teal-400 mb-6"
                  required
                >
                  <option value="">Select Service Interest</option>
                  <option value="digital-engineering">
                    Digital Engineering
                  </option>
                  <option value="cloud-devops">Cloud & DevOps</option>
                  <option value="data-ai">Data Analytics & AI</option>
                  <option value="digital-marketing">Digital Marketing</option>
                  <option value="staffing">Staffing & Recruiting</option>
                </select>

                <textarea
                  name="message"
                  placeholder="Message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-teal-400 mb-6"
                  required
                ></textarea>

                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-linear-to-r from-teal-500 to-cyan-500 text-white font-semibold rounded-lg hover:from-teal-600 hover:to-cyan-600 transition-all duration-300"
                >
                  Send Message
                </button>
              </form>
            </div>
          </section>

          <Footer />
        </div>
      </main>
    </div>
  );
}
