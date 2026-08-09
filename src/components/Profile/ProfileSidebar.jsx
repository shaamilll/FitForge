import {
  FiUser,
  FiPackage,
  FiHeart,
  FiMapPin,
  FiSettings,
  FiLogOut,
} from "react-icons/fi";
import { sidebarLinks } from "../../pages/Profile/Profile.data";

// Maps the string icon id from Profile.data.js to an actual icon component.
// Keeping this map here (not in the data file) keeps the data file
// framework-agnostic — it holds no JSX or imports from react-icons.
const ICONS = {
  user: FiUser,
  package: FiPackage,
  heart: FiHeart,
  pin: FiMapPin,
  settings: FiSettings,
};

/**
 * ProfileSidebar
 * Left-hand account navigation, shown as vertical links on desktop and
 * a horizontally scrollable tab bar on mobile (so nothing overflows
 * the viewport). Links are plain in-page anchors for now since we only
 * have one Profile page — no nested routes yet.
 *
 * @param {string} activeId - id of the currently active section (defaults to "account")
 * @param {() => void} onLogout - called when the Logout button is pressed
 */
const ProfileSidebar = ({ activeId = "account", onLogout }) => {
  return (
    <nav
      aria-label="Account navigation"
      className="
        flex lg:flex-col gap-1
        overflow-x-auto lg:overflow-visible
        pb-2 lg:pb-0
        border-b lg:border-b-0 lg:border-r border-forge-gray-light
        -mx-4 px-4 lg:mx-0 lg:px-0
      "
    >
      {sidebarLinks.map(({ id, label, icon }) => {
        const Icon = ICONS[icon];
        const isActive = id === activeId;

        return (
          <a
            key={id}
            href={`#${id}`}
            aria-current={isActive ? "page" : undefined}
            className={`
              flex items-center gap-3 whitespace-nowrap
              px-4 py-3 rounded-xl text-sm font-medium
              transition-colors duration-200
              ${
                isActive
                  ? "text-forge-accent bg-forge-accent/10"
                  : "text-forge-black hover:bg-forge-gray-light/60"
              }
            `}
          >
            <Icon size={18} aria-hidden="true" />
            {label}
          </a>
        );
      })}

      <div className="hidden lg:block h-px bg-forge-gray-light my-3" />

      <button
        type="button"
        onClick={onLogout}
        className="
          flex items-center gap-3 whitespace-nowrap
          px-4 py-3 rounded-xl text-sm font-medium
          text-forge-gray hover:text-forge-black hover:bg-forge-gray-light/60
          transition-colors duration-200
        "
      >
        <FiLogOut size={18} aria-hidden="true" />
        Logout
      </button>
    </nav>
  );
};

export default ProfileSidebar;
