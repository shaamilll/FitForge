import { FiHome } from "react-icons/fi";
import DashboardCard from "./DashboardCard";

/**
 * AddressCard
 * Displays the user's default saved address.
 *
 * @param {{label: string, isDefault: boolean, name: string, line1: string, line2: string, country: string, phone: string}} address
 */
const AddressCard = ({ address }) => {
  const { label, isDefault, name, line1, line2, country, phone } = address;

  return (
    <DashboardCard
      id="addresses"
      icon={FiHome}
      title="SAVED ADDRESSES"
      viewAllLabel="View All"
      footerLabel="Manage Addresses"
    >
      <div className="bg-forge-cream/60 rounded-xl p-4">
        <div className="flex items-center gap-2 mb-2">
          <FiHome size={14} className="text-forge-gray" aria-hidden="true" />
          <span className="text-sm font-semibold text-forge-black">
            {label}
          </span>
          {isDefault && (
            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-forge-accent/10 text-forge-accent">
              Default
            </span>
          )}
        </div>

        <div className="text-sm text-forge-gray space-y-0.5">
          <p className="text-forge-black">{name}</p>
          <p>{line1}</p>
          <p>{line2}</p>
          <p>{country}</p>
          <p>{phone}</p>
        </div>
      </div>
    </DashboardCard>
  );
};

export default AddressCard;
