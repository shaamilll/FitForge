import { FiSettings, FiUser, FiLock, FiBell, FiCreditCard, FiChevronRight } from "react-icons/fi";
import DashboardCard from "./DashboardCard";

// Maps each settings link id to an icon. Same pattern as ProfileSidebar's
// ICONS map — keeps Profile.data.js free of JSX/component imports.
const ICONS = {
  "personal-info": FiUser,
  password: FiLock,
  notifications: FiBell,
  payment: FiCreditCard,
};

/**
 * SettingsCard
 * List of account settings entry points. All UI-only for now — each
 * row is a plain button with no handler until those pages/modals exist.
 *
 * @param {{id: string, label: string}[]} links
 */
const SettingsCard = ({ links }) => {
  return (
    <DashboardCard
      id="settings"
      icon={FiSettings}
      title="ACCOUNT SETTINGS"
      footerLabel="Manage Settings"
    >
      <ul className="divide-y divide-forge-gray-light">
        {links.map(({ id, label }) => {
          const Icon = ICONS[id];
          return (
            <li key={id}>
              <button
                type="button"
                className="
                  w-full flex items-center justify-between
                  py-3 text-sm text-forge-black
                  hover:text-forge-accent transition-colors duration-200
                "
              >
                <span className="flex items-center gap-3">
                  <Icon size={16} className="text-forge-gray" aria-hidden="true" />
                  {label}
                </span>
                <FiChevronRight size={14} className="text-forge-gray" aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ul>
    </DashboardCard>
  );
};

export default SettingsCard;
