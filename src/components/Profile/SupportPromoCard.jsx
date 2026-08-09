import { motion } from "framer-motion";
import { FiHeadphones, FiZap } from "react-icons/fi";

/**
 * SupportPromoCard
 * Optional closing section: a short brand motivational line + a
 * support contact block. Uses a bold typographic/icon treatment
 * instead of a lifestyle photo, since we don't have real apparel/
 * photography assets yet — keeps this on-brand and easy to swap
 * for a real image later without restructuring the component.
 */
const SupportPromoCard = ({ onContactSupport }) => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="
        rounded-2xl border border-forge-gray-light overflow-hidden
        grid grid-cols-1 md:grid-cols-[1.4fr_1fr]
      "
    >
      {/* Motivational panel */}
      <div className="bg-forge-black text-forge-white p-8 flex flex-col justify-center relative overflow-hidden">
        <FiZap
          size={120}
          className="absolute -right-6 -bottom-6 text-forge-accent/10"
          aria-hidden="true"
        />
        <h3 className="font-display text-2xl md:text-3xl font-bold leading-tight relative">
          BECOME YOUR{" "}
          <span className="text-forge-accent">STRONGEST SELF</span>
        </h3>
        <p className="mt-3 text-forge-white/70 text-sm max-w-sm relative">
          We're here to support your fitness journey every step of the way.
        </p>
      </div>

      {/* Support panel */}
      <div className="bg-forge-cream p-8 flex flex-col justify-center items-start gap-4">
        <div className="w-11 h-11 rounded-full bg-forge-white flex items-center justify-center text-forge-accent shadow-sm">
          <FiHeadphones size={20} aria-hidden="true" />
        </div>
        <div>
          <p className="font-semibold text-forge-black">Need Help?</p>
          <p className="text-sm text-forge-gray mt-1">
            Our support team is here for you.
          </p>
        </div>
        <button type="button" onClick={onContactSupport} className="btn-outline">
          Contact Support
        </button>
      </div>
    </motion.section>
  );
};

export default SupportPromoCard;
