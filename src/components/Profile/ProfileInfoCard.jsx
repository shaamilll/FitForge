import { motion } from "framer-motion";
import { FiMail, FiPhone, FiEdit2 } from "react-icons/fi";

/**
 * Builds initials from a full name for the avatar fallback,
 * e.g. "John Doe" -> "JD". Keeps us from needing a real image asset yet.
 */
const getInitials = (name) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

/**
 * ProfileInfoCard
 * Top summary card: who the user is + a quick way to edit their info.
 *
 * @param {{name: string, email: string, phone: string, avatar: string|null, memberLabel: string}} user
 */
const ProfileInfoCard = ({ user }) => {
  const { name, email, phone, avatar, memberLabel } = user;

  return (
    <motion.section
      id="account"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="
        bg-forge-white rounded-2xl border border-forge-gray-light
        shadow-sm p-6 md:p-8
        flex flex-col md:flex-row md:items-center gap-6
      "
    >
      {/* Avatar */}
      <div
        className="
          w-20 h-20 rounded-full shrink-0
          bg-forge-black text-forge-white
          flex items-center justify-center
          font-display text-xl font-bold
          overflow-hidden
        "
      >
        {avatar ? (
          <img
            src={avatar}
            alt={`${name}'s profile picture`}
            className="w-full h-full object-cover"
          />
        ) : (
          getInitials(name)
        )}
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="font-display text-xl font-bold text-forge-black">
            {name}
          </h2>
          <span
            className="
              inline-flex items-center
              px-2.5 py-1 rounded-full
              text-xs font-semibold tracking-wide
              text-forge-accent bg-forge-accent/10
            "
          >
            {memberLabel}
          </span>
        </div>

        <div className="mt-3 space-y-1.5 text-sm text-forge-gray">
          <div className="flex items-center gap-2">
            <FiMail size={16} aria-hidden="true" />
            <span>{email}</span>
          </div>
          <div className="flex items-center gap-2">
            <FiPhone size={16} aria-hidden="true" />
            <span>{phone}</span>
          </div>
        </div>
      </div>

      {/* Action */}
      <button type="button" className="btn-accent inline-flex items-center gap-2 shrink-0">
        <FiEdit2 size={16} aria-hidden="true" />
        Edit Profile
      </button>
    </motion.section>
  );
};

export default ProfileInfoCard;
