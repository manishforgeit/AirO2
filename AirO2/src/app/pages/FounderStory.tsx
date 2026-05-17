import { motion } from "motion/react";
import founderImage from "../../imports/Manish_T.jpg";

export function FounderStory() {
  const timeline = [
    {
      title: "The Spark",
      description:
        "A childhood fascination with flight and sustainable technology ignited the vision for electric aviation.",
    },
    {
      title: "The Learning",
      description:
        "Years of research in aerospace engineering, electric systems, and sustainable design principles.",
    },
    {
      title: "The Team",
      description:
        "Building a collective of visionaries, engineers, and innovators passionate about clean aviation.",
    },
    {
      title: "The Concept",
      description:
        "Developing AirO2's revolutionary electric aircraft design with zero-emission technology.",
    },
    {
      title: "The Exposure",
      description:
        "Presenting our vision to the world, gaining recognition from industry leaders and investors.",
    },
    {
      title: "The Vision",
      description:
        "Creating a sustainable future where electric flight becomes the standard, not the exception.",
    },
  ];

  return (
    <div className="relative overflow-hidden bg-black">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        {/* Background atmosphere */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-950 to-black" />
          <img
            src="https://images.unsplash.com/photo-1501630834273-4b5604d2ee31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Clouds"
            className="w-full h-full object-cover opacity-10"
          />
        </div>

        <div className="relative z-10 max-w-[1600px] mx-auto px-8 py-32 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs tracking-[0.3em] uppercase text-emerald-400 font-light">
              Founder Story
            </span>
            <h1 className="text-6xl md:text-7xl font-light mt-6 mb-8 leading-[1.1]">
              The Brain Behind This{" "}
              <span className="bg-gradient-to-r from-emerald-400 via-emerald-300 to-cyan-400 bg-clip-text text-transparent">
                Innovation
              </span>
            </h1>

            <p className="text-xl text-white/70 leading-relaxed mb-12">
              Ideas don't come from comfort zones. They come from curiosity, questions, and a desire
              to build something that creates impact.
            </p>

            {/* Quote Card */}
            <div className="relative p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 backdrop-blur-xl">
              <div className="absolute -top-4 -left-4 text-6xl text-emerald-400/30 font-serif">
                "
              </div>
              <p className="text-lg text-white/90 italic leading-relaxed relative z-10">
                AirO2 is not just a project. It's a vision to redefine the future of flight for a
                cleaner, smarter, and more sustainable world.
              </p>
              <div className="mt-6 pt-6 border-t border-white/10">
                <p className="font-light text-emerald-400">Manish T.</p>
                <p className="text-sm text-white/50">Founder & Visionary</p>
              </div>
            </div>
          </motion.div>

          {/* Right side - Founder Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden group">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-cyan-500/20 z-10 mix-blend-overlay pointer-events-none" />

              {/* Image */}
              <img
                src={founderImage}
                alt="Founder - Manish T."
                className="w-full h-[700px] object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30 z-10 pointer-events-none" />
            </div>

            {/* Floating accent */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-emerald-400 to-cyan-500 rounded-full blur-3xl opacity-30" />
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="relative py-32 bg-gradient-to-b from-black via-gray-950 to-black">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="text-center mb-20">
            <span className="text-xs tracking-[0.3em] uppercase text-cyan-400 font-light">
              The Journey So Far
            </span>
            <h2 className="text-5xl font-light mt-4">From Vision to Reality</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-emerald-400/50 hover:shadow-2xl hover:shadow-emerald-500/20 transition-all duration-500 cursor-pointer"
              >
                {/* Number */}
                <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-black font-bold text-lg">
                  {index + 1}
                </div>

                <h3 className="text-2xl font-light mb-4 mt-4 text-emerald-400">
                  {item.title}
                </h3>
                <p className="text-white/60 leading-relaxed">{item.description}</p>

                {/* Connector line for visual flow */}
                <div className="absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-emerald-400/50 to-transparent hidden lg:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="relative py-32">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1517685352821-92cf88aee5a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Clouds"
            className="w-full h-full object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-light leading-tight mb-8">
              Driven by{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                purpose
              </span>
              ,<br />
              Powered by{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                passion
              </span>
            </h2>
            <p className="text-xl text-white/70 leading-relaxed">
              Every innovation at AirO2 is built on the belief that technology can transform our
              world for the better. We're not just building aircraft — we're crafting a sustainable
              legacy for generations to come.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
