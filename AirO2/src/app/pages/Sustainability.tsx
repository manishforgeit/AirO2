import { motion } from "motion/react";
import { Leaf, Droplets, TreePine, Recycle } from "lucide-react";

export function Sustainability() {
  return (
    <div className="relative overflow-hidden bg-black">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1505578066158-8015e4136f59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Clouds above earth"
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
              Sustainability
            </span>
            <h1 className="text-7xl md:text-8xl font-light mt-8 mb-10 leading-[1.1]">
              Flying Towards a
              <br />
              <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-500 bg-clip-text text-transparent">
                Greener Future
              </span>
            </h1>
            <p className="text-2xl text-white/70 max-w-4xl mx-auto leading-relaxed font-light">
              Our commitment to zero-emission aviation and environmental stewardship guides every
              decision we make.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Environmental Impact */}
      <section className="relative py-32 bg-gradient-to-b from-black via-gray-950 to-black">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="text-center mb-20">
            <span className="text-xs tracking-[0.3em] uppercase text-cyan-400 font-light">
              Our Impact
            </span>
            <h2 className="text-5xl font-light mt-4">The Numbers That Matter</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {[
              {
                value: "0%",
                label: "Carbon Emissions",
                description: "Zero CO₂ output during flight",
              },
              {
                value: "80%",
                label: "Noise Reduction",
                description: "Quieter than traditional aircraft",
              },
              {
                value: "60%",
                label: "Energy Efficiency",
                description: "More efficient than fossil fuel",
              },
              {
                value: "100%",
                label: "Renewable Energy",
                description: "Powered by clean sources",
              },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-6xl font-light text-emerald-400 mb-4">{stat.value}</div>
                <h3 className="text-xl font-light mb-2">{stat.label}</h3>
                <p className="text-white/60">{stat.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Sustainability Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: Leaf,
                title: "Zero Emissions",
                description:
                  "Our electric propulsion systems produce absolutely no carbon emissions during flight, making every journey completely carbon-neutral. By eliminating fossil fuels entirely, we're helping to combat climate change one flight at a time.",
              },
              {
                icon: Droplets,
                title: "Clean Energy",
                description:
                  "All AirO2 aircraft are designed to be charged exclusively with renewable energy from solar, wind, and hydroelectric sources. Our charging infrastructure prioritizes green energy partnerships worldwide.",
              },
              {
                icon: TreePine,
                title: "Carbon Offset Programs",
                description:
                  "Beyond zero-emission flight, we invest in reforestation and carbon capture initiatives. For every aircraft produced, we plant 10,000 trees and support environmental restoration projects globally.",
              },
              {
                icon: Recycle,
                title: "Circular Manufacturing",
                description:
                  "Our production process uses recycled materials wherever possible and ensures 95% of aircraft components are recyclable at end-of-life. We're committed to a circular economy in aerospace.",
              },
            ].map((pillar, index) => (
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
                  <pillar.icon className="w-8 h-8 text-emerald-400" />
                </div>
                <h3 className="text-3xl font-light mb-4">{pillar.title}</h3>
                <p className="text-white/70 leading-relaxed">{pillar.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Commitment */}
      <section className="relative py-32">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1469365556835-3da3db4c253b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="Clouds"
                className="rounded-3xl w-full h-[600px] object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 rounded-3xl pointer-events-none" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl font-light mb-8">
                Our Promise to
                <br />
                <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                  Future Generations
                </span>
              </h2>
              <p className="text-xl text-white/70 leading-relaxed mb-6">
                We believe that innovation and environmental responsibility must go hand in hand.
                Every decision we make is evaluated through the lens of sustainability.
              </p>
              <p className="text-xl text-white/70 leading-relaxed mb-8">
                Our goal isn't just to reduce aviation's environmental impact — it's to eliminate it
                entirely, creating a future where flight enhances rather than harms our planet.
              </p>

              <div className="p-8 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border border-emerald-400/30">
                <p className="text-lg text-white/90 italic leading-relaxed">
                  "By 2030, we commit to making 100% of our operations carbon-negative, not just
                  carbon-neutral. This is our promise to the planet."
                </p>
                <p className="mt-4 text-emerald-400 font-light">— AirO2 Aerospace</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1504253163759-c23fccaebb55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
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
              Join Us in
              <br />
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Protecting Our Planet
              </span>
            </h2>
            <p className="text-2xl text-white/70 leading-relaxed max-w-3xl mx-auto">
              Together, we can transform aviation from one of the largest contributors to climate
              change into a model of sustainable innovation.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
