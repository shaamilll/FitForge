import { FiPackage } from "react-icons/fi";
import DashboardCard from "./DashboardCard";

/**
 * OrdersCard
 * Shows the single most recent order. "View All Orders" is UI-only for
 * now — wire it to a real /profile/orders route once that page exists.
 *
 * @param {{orderNumber: string, date: string, itemCount: number, total: string, status: string}} order
 */
const OrdersCard = ({ order }) => {
  const { orderNumber, date, itemCount, total, status } = order;

  const isDelivered = status.toLowerCase() === "delivered";

  return (
    <DashboardCard
      id="orders"
      icon={FiPackage}
      title="MY ORDERS"
      viewAllLabel="View All"
      footerLabel="View All Orders"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-semibold text-forge-black">
            Order #{orderNumber}
          </p>
          <p className="text-sm text-forge-gray mt-0.5">{date}</p>
          <p className="text-sm text-forge-gray">
            {itemCount} {itemCount === 1 ? "Item" : "Items"}
          </p>
        </div>

        <div className="text-right">
          <p className="font-semibold text-forge-black">{total}</p>
          <span
            className={`
              inline-flex items-center mt-2
              px-2.5 py-1 rounded-full text-xs font-medium
              ${
                isDelivered
                  ? "bg-forge-success/10 text-forge-success"
                  : "bg-forge-gray-light text-forge-gray"
              }
            `}
          >
            {status}
          </span>
        </div>
      </div>
    </DashboardCard>
  );
};

export default OrdersCard;
