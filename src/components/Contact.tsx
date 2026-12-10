"use client";

import ScrollReveal from "./ScrollReveal";
import { FiMail, FiPhone, FiMapPin, FiSend } from "react-icons/fi";

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-[hsl(240,1%,17%)]/35">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[hsl(0,0%,98%)] mb-4">
              Get In Touch
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-[hsl(45,100%,72%)] to-[hsl(45,54%,58%)] rounded mx-auto mb-4" />
            <p className="text-[hsla(0,0%,84%,0.7)] max-w-2xl mx-auto">
              Have a project in mind? Let&apos;s work together to bring your ideas to life.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <ScrollReveal direction="left">
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-[hsl(0,0%,98%)] mb-6">
                  Let&apos;s Connect
                </h3>
                <p className="text-[hsla(0,0%,84%,0.7)] mb-8">
                  I&apos;m available for freelance work and open to discussing new
                  projects. Feel free to reach out through any of the channels
                  below.
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href="mailto:markjhayguibone@gmail.com"
                  className="card-glow flex items-center gap-4 p-4 bg-[hsl(240,2%,13%)] rounded-xl border border-[hsl(0,0%,22%)] hover:border-[hsl(45,100%,72%)] transition-all duration-300 group"
                >
                  <div className="w-12 h-12 bg-[hsl(0,0%,22%)] rounded-lg flex items-center justify-center text-[hsl(45,100%,72%)] group-hover:bg-[hsl(45,100%,72%)] group-hover:text-[hsl(240,2%,12%)] group-hover:shadow-[var(--shadow-gold)] transition-all duration-300">
                    <FiMail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-[hsla(0,0%,84%,0.7)]">Email</div>
                    <div className="text-sm font-medium text-[hsl(0,0%,84%)] group-hover:text-[hsl(45,100%,72%)] transition-colors">markjhayguibone@gmail.com</div>
                  </div>
                </a>

                <a
                  href="tel:+639153518075"
                  className="card-glow flex items-center gap-4 p-4 bg-[hsl(240,2%,13%)] rounded-xl border border-[hsl(0,0%,22%)] hover:border-[hsl(45,100%,72%)] transition-all duration-300 group"
                >
                  <div className="w-12 h-12 bg-[hsl(0,0%,22%)] rounded-lg flex items-center justify-center text-[hsl(45,100%,72%)] group-hover:bg-[hsl(45,100%,72%)] group-hover:text-[hsl(240,2%,12%)] group-hover:shadow-[var(--shadow-gold)] transition-all duration-300">
                    <FiPhone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-[hsla(0,0%,84%,0.7)]">Phone</div>
                    <div className="text-sm font-medium text-[hsl(0,0%,84%)] group-hover:text-[hsl(45,100%,72%)] transition-colors">+63 915 351 8075</div>
                  </div>
                </a>

                <div className="card-glow flex items-center gap-4 p-4 bg-[hsl(240,2%,13%)] rounded-xl border border-[hsl(0,0%,22%)]">
                  <div className="w-12 h-12 bg-[hsl(0,0%,22%)] rounded-lg flex items-center justify-center text-[hsl(45,100%,72%)]">
                    <FiMapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-[hsla(0,0%,84%,0.7)]">Location</div>
                    <div className="text-sm font-medium text-[hsl(0,0%,84%)]">Davao City, Philippines</div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Contact Form */}
          <ScrollReveal direction="right">
            <form
              action="https://formspree.io/f/meeryqno"
              method="POST"
              className="card-glow bg-[hsl(240,2%,13%)] rounded-xl p-8 border border-[hsl(0,0%,22%)] shadow-[var(--shadow-1)]"
            >
              <div className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[hsl(0,0%,84%)] mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-[hsl(0,0%,22%)] bg-[hsl(240,1%,17%)] text-[hsl(0,0%,84%)] focus:border-[hsl(45,100%,72%)] focus:ring-2 focus:ring-[hsl(45,100%,72%)]/20 focus:shadow-[var(--shadow-gold)] outline-none transition-all text-sm placeholder-[hsla(0,0%,84%,0.4)]"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[hsl(0,0%,84%)] mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-[hsl(0,0%,22%)] bg-[hsl(240,1%,17%)] text-[hsl(0,0%,84%)] focus:border-[hsl(45,100%,72%)] focus:ring-2 focus:ring-[hsl(45,100%,72%)]/20 focus:shadow-[var(--shadow-gold)] outline-none transition-all text-sm placeholder-[hsla(0,0%,84%,0.4)]"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[hsl(0,0%,84%)] mb-1">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-[hsl(0,0%,22%)] bg-[hsl(240,1%,17%)] text-[hsl(0,0%,84%)] focus:border-[hsl(45,100%,72%)] focus:ring-2 focus:ring-[hsl(45,100%,72%)]/20 focus:shadow-[var(--shadow-gold)] outline-none transition-all text-sm resize-none placeholder-[hsla(0,0%,84%,0.4)]"
                    placeholder="Tell me about your project..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[hsl(45,100%,72%)] to-[hsl(45,54%,58%)] text-[hsl(240,2%,12%)] py-3 rounded-lg font-bold hover:shadow-[var(--shadow-gold-lg)] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 group"
                >
                  Send Message
                  <FiSend className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
