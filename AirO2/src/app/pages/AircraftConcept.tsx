import { motion } from "motion/react";
import { Zap, Wind, Gauge, Shield } from "lucide-react";

export function AircraftConcept() {
  return (
    <div className="relative overflow-hidden bg-black">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1776865193302-9308579ae4b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Electric aircraft"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/50 to-black" />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-8 text-center py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <span className="text-xs tracking-[0.3em] uppercase text-emerald-400 font-light">
              Aircraft Concept
            </span>
            <h1 className="text-7xl md:text-8xl font-light mt-8 mb-10 leading-[1.1]">
              The Future of
              <br />
              <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-500 bg-clip-text text-transparent">
                Electric Flight
              </span>
            </h1>
            <p className="text-2xl text-white/70 max-w-4xl mx-auto leading-relaxed font-light">
              A revolutionary aircraft design that combines cutting-edge electric propulsion with
              aerodynamic excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Specifications */}
      <section className="relative py-32 bg-gradient-to-b from-black via-gray-950 to-black">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="text-center mb-20">
            <span className="text-xs tracking-[0.3em] uppercase text-cyan-400 font-light">
              Technical Excellence
            </span>
            <h2 className="text-5xl font-light mt-4">Designed for Performance</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Zap,
                label: "Power Output",
                value: "2000 kW",
                description: "Electric propulsion system",
              },
              {
                icon: Wind,
                label: "Range",
                value: "800 km",
                description: "Single charge capability",
              },
              {
                icon: Gauge,
                label: "Speed",
                value: "450 km/h",
                description: "Maximum cruise speed",
              },
              {
                icon: Shield,
                label: "Emissions",
                value: "0%",
                description: "Zero carbon footprint",
              },
            ].map((spec, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="relative p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-emerald-400/50 hover:shadow-2xl hover:shadow-emerald-500/20 transition-all duration-500 text-center cursor-pointer"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400/20 to-cyan-400/20 flex items-center justify-center mx-auto mb-6">
                  <spec.icon className="w-8 h-8 text-emerald-400" />
                </div>
                <p className="text-sm text-white/50 mb-2">{spec.label}</p>
                <p className="text-4xl font-light text-emerald-400 mb-2">{spec.value}</p>
                <p className="text-white/60">{spec.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Design Features */}
      <section className="relative py-32">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl font-light mb-8">
                <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                  Aerodynamic
                </span>{" "}
                Excellence
              </h2>
              <p className="text-xl text-white/70 leading-relaxed mb-6">
                Every curve, surface, and line of the AirO2 aircraft has been meticulously designed
                to minimize drag and maximize efficiency.
              </p>
              <p className="text-xl text-white/70 leading-relaxed">
                Our proprietary wing design reduces turbulence by 40% compared to traditional
                aircraft, while our streamlined fuselage cuts through the air with unprecedented
                grace.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1531329818183-bba7e80bfecd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="Aircraft wing"
                className="rounded-3xl w-full h-[500px] object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 rounded-3xl pointer-events-none" />
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative order-2 lg:order-1"
            >
              <img
                src="https://images.unsplash.com/photo-1631218583756-6f9d6a14ff3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="Aircraft propeller"
                className="rounded-3xl w-full h-[500px] object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-tl from-emerald-500/20 to-cyan-500/20 rounded-3xl pointer-events-none" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <h2 className="text-5xl font-light mb-8">
                <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                  Advanced
                </span>{" "}
                Propulsion
              </h2>
              <p className="text-xl text-white/70 leading-relaxed mb-6">
                Our electric propulsion system delivers instant torque, whisper-quiet operation, and
                zero emissions — all while maintaining superior performance.
              </p>
              <p className="text-xl text-white/70 leading-relaxed">
                With regenerative systems and intelligent power distribution, the AirO2 aircraft
                achieves energy efficiency levels never before seen in aviation.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Innovation Showcase */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1499346030926-9a72daac6c63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Sky"
            className="w-full h-full object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black" />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl font-light leading-tight mb-10">
              Where{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Innovation
              </span>
              <br />
              Meets Reality
            </h2>
            <p className="text-2xl text-white/70 leading-relaxed max-w-3xl mx-auto">
              The AirO2 aircraft isn't just a concept — it's the blueprint for the next generation
              of sustainable aviation, ready to transform how we think about flight.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
