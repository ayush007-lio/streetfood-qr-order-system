import { useShop } from "@/context/ShopContext";
import { motion } from "framer-motion";
import { ShoppingCart, Package, IndianRupee } from "lucide-react";

export const StatsPanel = () => {
  const { todayStats } = useShop();

  const cards = [
    { label: "Orders Today", value: todayStats.totalOrders, icon: <ShoppingCart className="w-6 h-6" />, color: "gradient-primary" },
    { label: "Items Sold", value: todayStats.totalItems, icon: <Package className="w-6 h-6" />, color: "bg-accent" },
    { label: "Revenue", value: `₹${todayStats.totalRevenue}`, icon: <IndianRupee className="w-6 h-6" />, color: "gradient-warm" },
  ];

  return (
    <div className="space-y-4">
      <h3 className="font-display font-bold text-foreground">📈 Today's Stats</h3>
      <div className="grid gap-4 sm:grid-cols-3">
        {cards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`${card.color} rounded-2xl p-5 text-primary-foreground shadow-warm`}
          >
            <div className="flex items-center justify-between mb-3">
              {card.icon}
            </div>
            <div className="text-3xl font-display font-bold">{card.value}</div>
            <div className="text-sm opacity-80 mt-1">{card.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
