import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { ArrowRight, Sparkles, Zap, Leaf } from "lucide-react";
import { motion } from "motion/react";

export function Home() {
  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/50 to-black z-10" />
          <img
            src="https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Sky atmosphere"
            className="w-full h-full object-cover opacity-40"
          />
          {/* Atmospheric overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20 z-10" />
        </div>

        {/* Content */}
        <div className="relative z-20 max-w-[1400px] mx-auto px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="inline-block mb-6">
              <span className="text-xs tracking-[0.3em] uppercase text-emerald-400 font-light">
                The Future is Here
              </span>
            </div>

            <h1 className="text-7xl md:text-8xl font-light tracking-tight mb-8 leading-[1.1]">
              The Future of
              <br />
              <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-500 bg-clip-text text-transparent">
                Sustainable Aviation
              </span>
            </h1>

            <p className="text-xl text-white/70 max-w-3xl mx-auto mb-12 leading-relaxed font-light">
              Reimagining electric aerospace systems through intelligent, sustainable flight
              technologies.
            </p>

            <div className="flex gap-6 justify-center items-center">
              <Link to="/vision">
                <Button className="rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 hover:scale-105 hover:shadow-2xl hover:shadow-emerald-500/50 active:scale-95 text-black font-medium px-8 py-6 text-lg transition-all duration-300">
                  Explore Vision
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/aircraft">
                <Button
                  variant="outline"
                  className="rounded-full border-white/20 hover:border-emerald-400 hover:bg-white/10 hover:scale-105 active:scale-95 bg-white/5 backdrop-blur-sm px-8 py-6 text-lg transition-all duration-300"
                >
                  View Aircraft Concept
                </Button>
              </Link>
              <Link to="/research">
                <Button
                  variant="ghost"
                  className="rounded-full hover:bg-white/10 hover:scale-105 active:scale-95 px-8 py-6 text-lg transition-all duration-300"
                >
                  Research & Innovation
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-2">
            <motion.div
              className="w-1.5 h-1.5 bg-emerald-400 rounded-full"
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="relative py-32 bg-gradient-to-b from-black via-gray-950 to-black">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="text-center mb-20">
            <span className="text-xs tracking-[0.3em] uppercase text-emerald-400 font-light">
              Our Pillars
            </span>
            <h2 className="text-5xl font-light mt-4 mb-6">
              Building the <span className="text-emerald-400">Next Generation</span>
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Through innovation, sustainability, and cutting-edge technology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Sparkles,
                title: "Innovation First",
                description:
                  "Pushing boundaries with revolutionary aerospace engineering and design thinking.",
              },
              {
                icon: Zap,
                title: "Electric Power",
                description:
                  "Advanced electric propulsion systems for zero-emission sustainable flight.",
              },
              {
                icon: Leaf,
                title: "Carbon Neutral",
                description:
                  "Committed to creating a cleaner future through sustainable aviation technology.",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-emerald-400/50 hover:shadow-2xl hover:shadow-emerald-500/20 transition-all duration-500 backdrop-blur-sm cursor-pointer"
              >
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-emerald-400/20 to-cyan-400/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                  <feature.icon className="w-7 h-7 text-emerald-400" />
                </div>
                <h3 className="text-2xl font-light mb-4">{feature.title}</h3>
                <p className="text-white/60 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Teaser */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1499063078284-f78f7d89616a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Aircraft"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black" />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-8">
          <div className="max-w-2xl">
            <span className="text-xs tracking-[0.3em] uppercase text-cyan-400 font-light">
              A New Era
            </span>
            <h2 className="text-6xl font-light mt-6 mb-8 leading-tight">
              Ideas don't come from
              <br />
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                comfort zones
              </span>
            </h2>
            <p className="text-xl text-white/70 mb-10 leading-relaxed">
              They come from curiosity, questions, and a desire to build something that creates
              impact.
            </p>
            <Link to="/founder">
              <Button className="rounded-full bg-white/10 hover:bg-white/20 hover:scale-105 hover:shadow-xl hover:shadow-white/20 active:scale-95 border border-white/20 backdrop-blur-sm px-8 py-6 transition-all duration-300">
                Meet the Founder
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
