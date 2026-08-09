// Profile.data.js
// -----------------------------------------------------------------------
// All mock/sample data for the Profile page lives here, separated from
// the UI. Once the backend exists, these exports get replaced by API
// calls (e.g. in services/userService.js) — the components below won't
// need to change at all, since they only care about the shape of the data.
// -----------------------------------------------------------------------

export const mockUser = {
  name: "John Doe",
  email: "john.doe@gmail.com",
  phone: "+91 98765 43210",
  avatar: null, // no real avatar yet — components fall back to initials
  memberLabel: "FITFORGE MEMBER",
};

export const mockOrder = {
  orderNumber: "FF1024",
  date: "May 20, 2025",
  itemCount: 2,
  total: "₹84.98",
  status: "Delivered",
};

export const mockWishlist = {
  count: 3,
};

export const mockAddress = {
  label: "Home",
  isDefault: true,
  name: "John Doe",
  line1: "TC 15/1234, Kadakkal House",
  line2: "Kollam, Kerala - 691001",
  country: "India",
  phone: "+91 98765 43210",
};

export const settingsLinks = [
  { id: "personal-info", label: "Personal Information" },
  { id: "password", label: "Change Password" },
  { id: "notifications", label: "Notification Preferences" },
  { id: "payment", label: "Payment Methods" },
];

// Sidebar nav — anchors scroll to sections on this same page for now.
// Once /profile/orders, /profile/wishlist etc. exist as real routes,
// swap `href` for React Router `to` and render this as <NavLink>.
export const sidebarLinks = [
  { id: "account", label: "My Account", icon: "user" },
  { id: "orders", label: "My Orders", icon: "package" },
  { id: "wishlist", label: "Wishlist", icon: "heart" },
  { id: "addresses", label: "Saved Addresses", icon: "pin" },
  { id: "settings", label: "Account Settings", icon: "settings" },
];
