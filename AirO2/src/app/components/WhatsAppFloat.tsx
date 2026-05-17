import { MessageCircle } from "lucide-react";
import { motion } from "motion/react";

export function WhatsAppFloat() {
  const handleClick = () => {
    window.open("https://wa.me/918610336533", "_blank");
  };

  return (
    <motion.button
      onClick={handleClick}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, duration: 0.5 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-50 w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 shadow-2xl shadow-emerald-500/50 hover:shadow-emerald-500/70 flex items-center justify-center group transition-all duration-300"
      aria-label="Contact on WhatsApp"
    >
      <MessageCircle className="w-8 h-8 text-white group-hover:scale-110 transition-transform" />

      {/* Pulse animation */}
      <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-20" />
    </motion.button>
  );
}
