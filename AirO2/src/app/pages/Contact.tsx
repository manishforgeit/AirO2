import { motion } from "motion/react";
import { Mail, MapPin, Phone, Send, MessageCircle } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";

export function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await emailjs.send(
        "service_3i8avtx", // Replace with your EmailJS service ID
        "template_otsxn6r",
        {
          from_name: `${formData.firstName} ${formData.lastName}`,
          from_email: formData.email,
          company: formData.company,
          message: formData.message,
        },
        "BvFxMcbQ3yCTsd-rm" // Replace with your EmailJS public key
      );

      toast.success("Message sent successfully! We'll get back to you soon.");
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        company: "",
        message: "",
      });
    } catch (error) {
      toast.error("Failed to send message. Please try again.");
      console.error("EmailJS error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsApp = () => {
    window.open("https://wa.me/918610336533", "_blank");
  };
  return (
    <div className="relative overflow-hidden bg-black">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1480504612934-8170966f69e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="View from aircraft"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-8 py-32 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            {/* Left side - Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-xs tracking-[0.3em] uppercase text-emerald-400 font-light">
                Get in Touch
              </span>
              <h1 className="text-6xl md:text-7xl font-light mt-8 mb-8 leading-[1.1]">
                Let's Build the
                <br />
                <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-500 bg-clip-text text-transparent">
                  Future Together
                </span>
              </h1>
              <p className="text-xl text-white/70 leading-relaxed mb-12">
                Whether you're interested in partnerships, investment opportunities, or learning
                more about our vision, we'd love to hear from you.
              </p>

              {/* Contact Info */}
              <div className="space-y-6">
                <div className="flex items-start gap-4 p-6 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-emerald-400/30 transition-all duration-300">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400/20 to-cyan-400/20 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-sm text-white/50 mb-1">Email</p>
                    <a
                      href="mailto:manishdemoacc@gmail.com"
                      className="text-lg text-white/90 hover:text-emerald-400 transition-colors"
                    >
                      manishdemoacc@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-emerald-400/30 transition-all duration-300">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400/20 to-cyan-400/20 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-sm text-white/50 mb-1">Phone</p>
                    <a
                      href="tel:+918610336533"
                      className="text-lg text-white/90 hover:text-emerald-400 transition-colors"
                    >
                      +91 86103 36533
                    </a>
                  </div>
                </div>

                <button
                  onClick={handleWhatsApp}
                  className="flex items-start gap-4 p-6 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border border-emerald-400/30 hover:border-emerald-400/60 hover:bg-emerald-500/20 transition-all duration-300 w-full group cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400/20 to-cyan-400/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <MessageCircle className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm text-white/50 mb-1">WhatsApp</p>
                    <p className="text-lg text-white/90 group-hover:text-emerald-400 transition-colors">
                      Chat with us instantly
                    </p>
                  </div>
                </button>

                <div className="flex items-start gap-4 p-6 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400/20 to-cyan-400/20 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-sm text-white/50 mb-1">Location</p>
                    <p className="text-lg text-white/90">
                      Innovation Hub, Silicon Valley
                      <br />
                      California, USA
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right side - Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="p-10 rounded-3xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 backdrop-blur-xl">
                <h2 className="text-3xl font-light mb-8">Send us a message</h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm text-white/60 mb-2 block">First Name</label>
                      <Input
                        placeholder="John"
                        value={formData.firstName}
                        onChange={(e) =>
                          setFormData({ ...formData, firstName: e.target.value })
                        }
                        required
                        className="bg-white/5 border-white/10 focus:border-emerald-400 hover:border-white/20 rounded-xl transition-all duration-300"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-white/60 mb-2 block">Last Name</label>
                      <Input
                        placeholder="Doe"
                        value={formData.lastName}
                        onChange={(e) =>
                          setFormData({ ...formData, lastName: e.target.value })
                        }
                        required
                        className="bg-white/5 border-white/10 focus:border-emerald-400 hover:border-white/20 rounded-xl transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm text-white/60 mb-2 block">Email</label>
                    <Input
                      type="email"
                      placeholder="john.doe@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="bg-white/5 border-white/10 focus:border-emerald-400 hover:border-white/20 rounded-xl transition-all duration-300"
                    />
                  </div>

                  <div>
                    <label className="text-sm text-white/60 mb-2 block">Company</label>
                    <Input
                      placeholder="Your company name"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="bg-white/5 border-white/10 focus:border-emerald-400 hover:border-white/20 rounded-xl transition-all duration-300"
                    />
                  </div>

                  <div>
                    <label className="text-sm text-white/60 mb-2 block">Message</label>
                    <Textarea
                      placeholder="Tell us about your interest in AirO2 Aerospace..."
                      rows={6}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      className="bg-white/5 border-white/10 focus:border-emerald-400 hover:border-white/20 rounded-xl resize-none transition-all duration-300"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 hover:scale-105 active:scale-95 text-black font-medium py-6 text-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                    <Send className="ml-2 w-5 h-5" />
                  </Button>
                </form>
              </div>

              {/* Floating accent */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-emerald-400 to-cyan-500 rounded-full blur-3xl opacity-30" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 bg-gradient-to-b from-black via-gray-950 to-black">
        <div className="max-w-[1200px] mx-auto px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-light leading-tight mb-8">
              Ready to{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Take Off
              </span>
              ?
            </h2>
            <p className="text-xl text-white/70 leading-relaxed max-w-2xl mx-auto mb-12">
              Join us in revolutionizing aviation and building a sustainable future for flight.
            </p>

            <div className="flex flex-wrap gap-6 justify-center">
              <Button className="rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 hover:scale-105 hover:shadow-2xl hover:shadow-emerald-500/50 active:scale-95 text-black font-medium px-8 py-6 text-lg transition-all duration-300">
                Schedule a Call
              </Button>
              <Button
                variant="outline"
                className="rounded-full border-white/20 hover:border-emerald-400 hover:bg-white/10 hover:scale-105 active:scale-95 bg-white/5 backdrop-blur-sm px-8 py-6 text-lg transition-all duration-300"
              >
                Download Prospectus
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
