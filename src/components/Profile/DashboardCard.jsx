import { motion } from "framer-motion";
import { FiChevronRight } from "react-icons/fi";

/**
 * DashboardCard
 * Shared shell for the four grid cards (Orders, Wishlist, Addresses,
 * Settings). Pulling this out avoids repeating the same header/footer
 * markup and animation config four times — each card only needs to
 * supply its icon, title, and body content.
 *
 * @param {string} id - anchor id for sidebar scroll links
 * @param {React.ElementType} icon - react-icons component
 * @param {string} title
 * @param {string} [viewAllLabel] - text for the small top-right link, e.g. "View All"
 * @param {() => void} [onViewAll]
 * @param {string} footerLabel - text for the full-width bottom button
 * @param {() => void} [onFooterClick]
 * @param {React.ReactNode} children - card body content
 */
const DashboardCard = ({
  id,
  icon: Icon,
  title,
  viewAllLabel,
  onViewAll,
  footerLabel,
  onFooterClick,
  children,
}) => {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="
        bg-forge-white rounded-2xl border border-forge-gray-light
        shadow-sm p-6 flex flex-col h-full
      "
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-forge-black">
          <Icon size={18} className="text-forge-accent" aria-hidden="true" />
          <h3 className="font-display font-semibold tracking-tight">
            {title}
          </h3>
        </div>

        {viewAllLabel && (
          <button
            type="button"
            onClick={onViewAll}
            className="
              inline-flex items-center gap-1
              text-sm font-medium text-forge-accent
              hover:text-forge-accent-dark transition-colors duration-200
            "
          >
            {viewAllLabel}
            <FiChevronRight size={14} aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="flex-1">{children}</div>

      {footerLabel && (
        <button
          type="button"
          onClick={onFooterClick}
          className="btn-outline w-full mt-5 inline-flex items-center justify-center gap-2"
        >
          {footerLabel}
          <FiChevronRight size={14} aria-hidden="true" />
        </button>
      )}
    </motion.section>
  );
};

export default DashboardCard;
