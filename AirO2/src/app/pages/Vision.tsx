import { motion } from "motion/react";
import { Sparkles, Globe, Rocket, Heart } from "lucide-react";

export function Vision() {
  return (
    <div className="relative overflow-hidden bg-black">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1511747779856-fd751a79aa22?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Aerial clouds"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/60 to-black" />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-8 text-center py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <span className="text-xs tracking-[0.3em] uppercase text-emerald-400 font-light">
              Our Vision
            </span>
            <h1 className="text-7xl md:text-8xl font-light mt-8 mb-10 leading-[1.1]">
              A World Where
              <br />
              <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-500 bg-clip-text text-transparent">
                Flight is Limitless
              </span>
            </h1>
            <p className="text-2xl text-white/70 max-w-4xl mx-auto leading-relaxed font-light">
              We envision a future where sustainable aviation connects communities, preserves our
              planet, and unlocks possibilities once thought impossible.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Vision */}
      <section className="relative py-32 bg-gradient-to-b from-black via-gray-950 to-black">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl font-light mb-8">
                The{" "}
                <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                  Sky
                </span>{" "}
                Without Limits
              </h2>
              <p className="text-xl text-white/70 leading-relaxed mb-6">
                For too long, aviation has been constrained by fossil fuels, emissions, and limited
                accessibility. We're breaking those barriers.
              </p>
              <p className="text-xl text-white/70 leading-relaxed">
                AirO2 represents a fundamental shift — where electric propulsion, intelligent
                systems, and sustainable design converge to create aircraft that are not just
                cleaner, but smarter, more efficient, and accessible to all.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1470803233534-acd0cc85f275?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="Sky"
                className="rounded-3xl w-full h-[500px] object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-cyan-500/20 rounded-3xl pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="relative py-32">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="text-center mb-20">
            <span className="text-xs tracking-[0.3em] uppercase text-cyan-400 font-light">
              Our Pillars
            </span>
            <h2 className="text-5xl font-light mt-4">What Drives Us Forward</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Sparkles,
                title: "Innovation",
                description: "Pioneering technologies that redefine what's possible in aviation.",
              },
              {
                icon: Globe,
                title: "Sustainability",
                description: "Zero-emission flight systems protecting our planet's future.",
              },
              {
                icon: Rocket,
                title: "Performance",
                description: "Advanced engineering delivering superior efficiency and capability.",
              },
              {
                icon: Heart,
                title: "Impact",
                description: "Creating meaningful change for communities and the environment.",
              },
            ].map((pillar, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="relative p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-emerald-400/50 hover:shadow-2xl hover:shadow-emerald-500/20 transition-all duration-500 cursor-pointer"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400/20 to-cyan-400/20 flex items-center justify-center mb-6">
                  <pillar.icon className="w-8 h-8 text-emerald-400" />
                </div>
                <h3 className="text-2xl font-light mb-4">{pillar.title}</h3>
                <p className="text-white/60 leading-relaxed">{pillar.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Impact */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1428908728789-d2de25dbd4e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Clouds"
            className="w-full h-full object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black" />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl font-light leading-tight mb-10">
              Building Tomorrow,
              <br />
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Today
              </span>
            </h2>
            <p className="text-2xl text-white/70 leading-relaxed max-w-3xl mx-auto">
              Every aircraft we design, every system we engineer, and every innovation we pursue is
              a step toward a future where flight elevates humanity without compromising our planet.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
