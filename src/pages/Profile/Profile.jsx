import ProfileSidebar from "../../components/Profile/ProfileSidebar";
import ProfileHeader from "../../components/Profile/ProfileHeader";
import ProfileInfoCard from "../../components/Profile/ProfileInfoCard";
import OrdersCard from "../../components/Profile/OrdersCard";
import WishlistCard from "../../components/Profile/WishlistCard";
import AddressCard from "../../components/Profile/AddressCard";
import SettingsCard from "../../components/Profile/SettingsCard";
import SupportPromoCard from "../../components/Profile/SupportPromoCard";
import {
  mockUser,
  mockOrder,
  mockWishlist,
  mockAddress,
  settingsLinks,
} from "./Profile.data";

/**
 * Profile / My Account page.
 *
 * Layout:
 *   - Sidebar (left on desktop, horizontal tabs on mobile)
 *   - Header ("MY ACCOUNT")
 *   - Profile info card (full width)
 *   - Orders / Wishlist (2-col grid on desktop)
 *   - Addresses / Settings (2-col grid on desktop)
 *   - Support/promo card (full width)
 *
 * All data below is mock data from Profile.data.js. No backend, auth,
 * or real routing logic is wired up yet — buttons are UI-only until
 * those features are built.
 */
const Profile = () => {
  const handleLogout = () => {
    // No auth logic yet — placeholder for when auth/context exists.
    console.log("Logout clicked (not implemented yet)");
  };

  const handleContactSupport = () => {
    console.log("Contact support clicked (not implemented yet)");
  };

  return (
    <main className="container-fitforge section-padding">
      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8">
        <ProfileSidebar activeId="account" onLogout={handleLogout} />

        <div className="flex flex-col gap-8 min-w-0">
          <ProfileHeader />

          <ProfileInfoCard user={mockUser} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <OrdersCard order={mockOrder} />
            <WishlistCard wishlist={mockWishlist} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AddressCard address={mockAddress} />
            <SettingsCard links={settingsLinks} />
          </div>

          <SupportPromoCard onContactSupport={handleContactSupport} />
        </div>
      </div>
    </main>
  );
};

export default Profile;
