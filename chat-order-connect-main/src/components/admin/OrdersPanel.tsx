import { useShop } from "@/context/ShopContext";
import { motion } from "framer-motion";
import { CheckCircle, Trash2, Clock } from "lucide-react";
import { format } from "date-fns";

export const OrdersPanel = () => {
  const { orders, markOrderCompleted, clearCompletedOrders, clearAllOrders } = useShop();

  const activeOrders = orders.filter(o => !o.completed).sort((a, b) => a.orderNumber - b.orderNumber);
  const completedOrders = orders.filter(o => o.completed).sort((a, b) => a.orderNumber - b.orderNumber);

  // Combined quantities for active orders
  const combined: Record<string, number> = {};
  activeOrders.forEach(o => {
    o.items.forEach(item => {
      combined[item.name] = (combined[item.name] || 0) + item.quantity;
    });
  });

  return (
    <div className="space-y-6">
      {/* Combined Summary */}
      {Object.keys(combined).length > 0 && (
        <div className="bg-card rounded-xl p-4 shadow-soft">
          <h3 className="font-display font-bold text-foreground mb-3">📊 Combined Quantities</h3>
          <div className="grid grid-cols-2 gap-2">
            {Object.entries(combined).map(([name, qty]) => (
              <div key={name} className="bg-secondary rounded-lg px-3 py-2 flex justify-between items-center">
                <span className="font-medium text-secondary-foreground">{name}</span>
                <span className="gradient-primary text-primary-foreground px-2.5 py-0.5 rounded-full text-sm font-bold">{qty}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-2">
        {completedOrders.length > 0 && (
          <button onClick={clearCompletedOrders} className="text-sm px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:opacity-80 transition">
            Clear Completed
          </button>
        )}
        {orders.length > 0 && (
          <button onClick={clearAllOrders} className="text-sm px-4 py-2 bg-destructive/10 text-destructive rounded-lg hover:opacity-80 transition">
            Clear All
          </button>
        )}
      </div>

      {/* Active Orders */}
      <div>
        <h3 className="font-display font-bold text-foreground mb-3">🟢 Active Orders ({activeOrders.length})</h3>
        {activeOrders.length === 0 ? (
          <p className="text-muted-foreground text-center py-8">No active orders</p>
        ) : (
          <div className="space-y-3">
            {activeOrders.map(order => (
              <motion.div key={order.id} layout className="bg-card rounded-xl p-4 shadow-soft">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <span className="font-display font-bold text-foreground">Order #{order.orderNumber}</span>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                      <Clock className="w-3 h-3" />
                      {format(new Date(order.timestamp), "hh:mm a")}
                    </div>
                  </div>
                  <button
                    onClick={() => markOrderCompleted(order.id)}
                    className="px-3 py-1.5 bg-success/10 text-success rounded-lg text-sm font-medium hover:bg-success/20 transition flex items-center gap-1"
                  >
                    <CheckCircle className="w-4 h-4" /> Done
                  </button>
                </div>
                <div className="space-y-1">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex justify-between text-sm text-card-foreground">
                      <span>{item.name}</span>
                      <span className="font-medium">×{item.quantity}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Completed Orders */}
      {completedOrders.length > 0 && (
        <div>
          <h3 className="font-display font-bold text-muted-foreground mb-3">✅ Completed ({completedOrders.length})</h3>
          <div className="space-y-2">
            {completedOrders.map(order => (
              <div key={order.id} className="bg-muted rounded-xl p-3 opacity-60">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-foreground">Order #{order.orderNumber}</span>
                  <span className="text-xs text-muted-foreground">{format(new Date(order.timestamp), "hh:mm a")}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
