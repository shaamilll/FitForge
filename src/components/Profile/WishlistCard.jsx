import { FiHeart } from "react-icons/fi";
import DashboardCard from "./DashboardCard";

/**
 * WishlistCard
 * Quick glance at how many items the user has saved.
 *
 * @param {{count: number}} wishlist
 */
const WishlistCard = ({ wishlist }) => {
  const { count } = wishlist;

  return (
    <DashboardCard
      id="wishlist"
      icon={FiHeart}
      title="WISHLIST"
      viewAllLabel="View All"
      footerLabel="View Wishlist"
    >
      <div className="flex flex-col items-center text-center py-2">
        <div
          className="
            w-14 h-14 rounded-full
            bg-forge-accent/10 text-forge-accent
            flex items-center justify-center mb-3
          "
        >
          <FiHeart size={22} aria-hidden="true" />
        </div>
        <p className="font-semibold text-forge-black">
          {count} {count === 1 ? "Item" : "Items"} Saved
        </p>
        <p className="text-sm text-forge-gray mt-1">
          Keep track of your favorite products.
        </p>
      </div>
    </DashboardCard>
  );
};

export default WishlistCard;
