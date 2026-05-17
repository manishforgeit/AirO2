import { motion } from "motion/react";
import { Battery, Cpu, CloudLightning, Layers } from "lucide-react";

export function Technology() {
  return (
    <div className="relative overflow-hidden bg-black">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1518276455915-d0dbe7b2e493?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Technology"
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
              Technology
            </span>
            <h1 className="text-7xl md:text-8xl font-light mt-8 mb-10 leading-[1.1]">
              Engineering the
              <br />
              <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-500 bg-clip-text text-transparent">
                Impossible
              </span>
            </h1>
            <p className="text-2xl text-white/70 max-w-4xl mx-auto leading-relaxed font-light">
              Cutting-edge systems and innovations that power the future of sustainable aviation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Technologies */}
      <section className="relative py-32 bg-gradient-to-b from-black via-gray-950 to-black">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="text-center mb-20">
            <span className="text-xs tracking-[0.3em] uppercase text-cyan-400 font-light">
              Core Systems
            </span>
            <h2 className="text-5xl font-light mt-4">Revolutionary Technology Stack</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: Battery,
                title: "Next-Gen Battery Systems",
                description:
                  "High-density lithium-ion battery packs with advanced thermal management and safety systems. Our proprietary battery architecture delivers 50% more energy density than conventional systems.",
                specs: ["2000+ kWh capacity", "Fast charging in 45 minutes", "10-year lifespan"],
              },
              {
                icon: Cpu,
                title: "Intelligent Flight Control",
                description:
                  "AI-powered flight systems that optimize performance in real-time, adjusting power distribution, aerodynamics, and navigation for maximum efficiency and safety.",
                specs: [
                  "Real-time optimization",
                  "Predictive maintenance",
                  "Autonomous capabilities",
                ],
              },
              {
                icon: CloudLightning,
                title: "Electric Propulsion",
                description:
                  "State-of-the-art electric motors delivering instant torque with zero emissions. Our distributed propulsion architecture provides redundancy and unprecedented control.",
                specs: ["99.5% efficiency", "Whisper-quiet operation", "Zero emissions"],
              },
              {
                icon: Layers,
                title: "Lightweight Composites",
                description:
                  "Advanced carbon fiber and composite materials that reduce weight by 40% while increasing structural strength and durability for optimal performance.",
                specs: [
                  "40% weight reduction",
                  "Enhanced durability",
                  "Corrosion resistant",
                ],
              },
            ].map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="relative p-10 rounded-3xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-emerald-400/50 hover:shadow-2xl hover:shadow-emerald-500/20 transition-all duration-500 cursor-pointer"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400/20 to-cyan-400/20 flex items-center justify-center mb-6">
                  <tech.icon className="w-8 h-8 text-emerald-400" />
                </div>
                <h3 className="text-3xl font-light mb-4">{tech.title}</h3>
                <p className="text-white/70 leading-relaxed mb-6">{tech.description}</p>
                <div className="space-y-2">
                  {tech.specs.map((spec, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      <span className="text-sm text-emerald-400/80">{spec}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Innovation Detail */}
      <section className="relative py-32">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl font-light mb-8">
                Powered by{" "}
                <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                  Intelligence
                </span>
              </h2>
              <p className="text-xl text-white/70 leading-relaxed mb-6">
                Our advanced AI systems continuously monitor and optimize every aspect of flight —
                from power distribution to route planning.
              </p>
              <p className="text-xl text-white/70 leading-relaxed mb-8">
                Machine learning algorithms predict maintenance needs before issues arise, ensuring
                maximum uptime and safety while reducing operational costs.
              </p>

              <div className="space-y-4">
                {[
                  "Real-time performance optimization",
                  "Predictive maintenance analytics",
                  "Adaptive flight path planning",
                  "Energy consumption modeling",
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400/20 to-cyan-400/20 flex items-center justify-center flex-shrink-0">
                      <div className="w-2 h-2 rounded-full bg-emerald-400" />
                    </div>
                    <span className="text-lg text-white/80">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1581399909989-621044fed328?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="Technology"
                className="rounded-3xl w-full h-[600px] object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-cyan-500/20 rounded-3xl pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Future Vision */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1498496294664-d9372eb521f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Clouds"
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
              The Technology of
              <br />
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Tomorrow
              </span>
              , Today
            </h2>
            <p className="text-2xl text-white/70 leading-relaxed max-w-3xl mx-auto">
              Every innovation we develop pushes the boundaries of what's possible, bringing us
              closer to a future where sustainable flight is the standard.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
