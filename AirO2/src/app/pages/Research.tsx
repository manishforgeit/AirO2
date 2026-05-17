import { motion } from "motion/react";
import { FlaskConical, Microscope, Lightbulb, BookOpen } from "lucide-react";

export function Research() {
  return (
    <div className="relative overflow-hidden bg-black">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1517685352821-92cf88aee5a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Clouds"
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
              Research & Innovation
            </span>
            <h1 className="text-7xl md:text-8xl font-light mt-8 mb-10 leading-[1.1]">
              Pioneering the
              <br />
              <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-500 bg-clip-text text-transparent">
                Science of Flight
              </span>
            </h1>
            <p className="text-2xl text-white/70 max-w-4xl mx-auto leading-relaxed font-light">
              Advancing aerospace engineering through rigorous research, experimentation, and
              breakthrough innovations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Research Areas */}
      <section className="relative py-32 bg-gradient-to-b from-black via-gray-950 to-black">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="text-center mb-20">
            <span className="text-xs tracking-[0.3em] uppercase text-cyan-400 font-light">
              Focus Areas
            </span>
            <h2 className="text-5xl font-light mt-4">Where We're Breaking New Ground</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: FlaskConical,
                title: "Battery Chemistry",
                description:
                  "Developing next-generation solid-state batteries with 3x the energy density of current lithium-ion technology. Our research lab is testing novel electrode materials and electrolyte formulations.",
                achievements: [
                  "50% faster charging times",
                  "30% longer battery life",
                  "Enhanced thermal stability",
                ],
              },
              {
                icon: Microscope,
                title: "Materials Science",
                description:
                  "Engineering ultra-lightweight composite materials that combine carbon fiber, graphene, and bio-based polymers for unprecedented strength-to-weight ratios in aerospace applications.",
                achievements: [
                  "40% weight reduction achieved",
                  "Superior impact resistance",
                  "Fully recyclable composites",
                ],
              },
              {
                icon: Lightbulb,
                title: "Aerodynamics",
                description:
                  "Using computational fluid dynamics and wind tunnel testing to optimize airflow and reduce drag. Our morphing wing technology adapts in real-time for optimal performance.",
                achievements: [
                  "25% drag reduction",
                  "Adaptive wing surfaces",
                  "Enhanced lift efficiency",
                ],
              },
              {
                icon: BookOpen,
                title: "AI & Autonomy",
                description:
                  "Developing machine learning systems for autonomous flight operations, predictive maintenance, and intelligent energy management that learn and improve with every flight.",
                achievements: [
                  "98% prediction accuracy",
                  "Real-time optimization",
                  "Autonomous navigation",
                ],
              },
            ].map((area, index) => (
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
                  <area.icon className="w-8 h-8 text-emerald-400" />
                </div>
                <h3 className="text-3xl font-light mb-4">{area.title}</h3>
                <p className="text-white/70 leading-relaxed mb-6">{area.description}</p>

                <div className="space-y-2">
                  <p className="text-sm text-emerald-400/80 font-light uppercase tracking-wider mb-3">
                    Key Achievements
                  </p>
                  {area.achievements.map((achievement, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      <span className="text-sm text-white/70">{achievement}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnerships */}
      <section className="relative py-32">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="text-center mb-20">
            <span className="text-xs tracking-[0.3em] uppercase text-emerald-400 font-light">
              Collaborations
            </span>
            <h2 className="text-5xl font-light mt-4">Working with the Best</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-4xl font-light mb-8">
                <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                  Academic
                </span>{" "}
                Excellence
              </h3>
              <p className="text-xl text-white/70 leading-relaxed mb-6">
                We partner with leading universities and research institutions worldwide to push the
                boundaries of aerospace science.
              </p>
              <p className="text-xl text-white/70 leading-relaxed mb-8">
                Our collaborative research programs bring together the brightest minds in
                engineering, physics, and computer science to solve aviation's biggest challenges.
              </p>

              <div className="space-y-4">
                {[
                  "MIT Aeronautics & Astronautics",
                  "Stanford Energy Research",
                  "Caltech Propulsion Lab",
                  "Cambridge Materials Science",
                ].map((partner, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-emerald-400/40 hover:bg-white/10 hover:scale-105 transition-all duration-300 cursor-pointer"
                  >
                    <div className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="text-lg text-white/80">{partner}</span>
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
                src="https://images.unsplash.com/photo-1566622246615-6dbe9c71629a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="Aircraft at sunset"
                className="rounded-3xl w-full h-[600px] object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-cyan-500/20 rounded-3xl pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Publications */}
      <section className="relative py-32 bg-gradient-to-b from-black via-gray-950 to-black">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="text-center mb-20">
            <span className="text-xs tracking-[0.3em] uppercase text-cyan-400 font-light">
              Knowledge Sharing
            </span>
            <h2 className="text-5xl font-light mt-4">Contributing to Science</h2>
            <p className="text-xl text-white/60 mt-6 max-w-3xl mx-auto">
              We believe in open innovation and regularly publish our findings in leading aerospace
              and engineering journals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                count: "47",
                label: "Research Papers",
                description: "Published in peer-reviewed journals",
              },
              {
                count: "12",
                label: "Patents Filed",
                description: "Protecting our innovations",
              },
              {
                count: "200+",
                label: "Citations",
                description: "Impact on the field",
              },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="text-center p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-emerald-400/30 hover:shadow-xl hover:shadow-emerald-500/10 transition-all duration-500 cursor-pointer"
              >
                <div className="text-6xl font-light text-emerald-400 mb-4">{stat.count}</div>
                <h3 className="text-2xl font-light mb-2">{stat.label}</h3>
                <p className="text-white/60">{stat.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Vision */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1428908728789-d2de25dbd4e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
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
              The Future is
              <br />
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Being Written Now
              </span>
            </h2>
            <p className="text-2xl text-white/70 leading-relaxed max-w-3xl mx-auto">
              Our research today shapes the aviation of tomorrow. Every breakthrough brings us
              closer to a sustainable, accessible, and limitless future of flight.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
