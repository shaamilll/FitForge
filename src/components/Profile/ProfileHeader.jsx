import { motion } from "framer-motion";

/**
 * ProfileHeader
 * Simple page title block. Kept as its own component (rather than
 * inline in Profile.jsx) so the animation timing/variant is isolated
 * and reusable if another page ever needs the same header pattern.
 */
const ProfileHeader = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-forge-black">
        MY ACCOUNT
      </h1>
      <p className="mt-2 text-forge-gray">
        Manage your profile, orders and preferences.
      </p>
    </motion.div>
  );
};

export default ProfileHeader;
