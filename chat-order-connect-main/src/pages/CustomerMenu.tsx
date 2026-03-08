import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, ShoppingCart, CheckCircle, UtensilsCrossed } from "lucide-react";
import { useShop } from "@/context/ShopContext";
import { OrderItem } from "@/types/shop";
import { ThemeToggle } from "@/components/ThemeToggle";

const CustomerMenu = () => {
  const { menu, addOrder } = useShop();
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const enabledItems = menu.filter(item => item.enabled);
  const totalItems = Object.values(quantities).reduce((s, q) => s + q, 0);
  const hasItems = totalItems > 0;

  const updateQty = (id: string, delta: number) => {
    setQuantities(prev => {
      const current = prev[id] || 0;
      const next = Math.max(0, current + delta);
      const otherTotal = totalItems - current;
      if (otherTotal + next > 100) return prev;
      return { ...prev, [id]: next };
    });
  };

  const handleSubmit = () => {
    const items: OrderItem[] = Object.entries(quantities)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const menuItem = enabledItems.find(m => m.id === id);
        return { itemId: id, name: menuItem?.name || "", quantity: qty };
      });
    if (items.length === 0) return;
    addOrder(items);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setQuantities({});
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="gradient-primary px-4 pt-8 pb-12 text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 right-8 w-24 h-24 rounded-full border-4 border-primary-foreground/30" />
          <div className="absolute bottom-2 left-4 w-16 h-16 rounded-full border-4 border-primary-foreground/20" />
        </div>
        <div className="relative flex justify-between items-start">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <UtensilsCrossed className="w-6 h-6" />
              <span className="text-sm font-medium opacity-90">Smart Chat Shop</span>
            </div>
            <h1 className="text-3xl font-display font-bold">Our Menu</h1>
            <p className="text-sm opacity-80 mt-1">Pick your favorites & order!</p>
          </div>
          <ThemeToggle />
        </div>
      </div>

      {/* Menu Items */}
      <div className="px-4 -mt-6 pb-32 max-w-lg mx-auto">
        <AnimatePresence>
          {submitted ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-card rounded-2xl p-8 shadow-soft text-center mt-8"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              >
                <CheckCircle className="w-16 h-16 text-success mx-auto mb-4" />
              </motion.div>
              <h2 className="text-2xl font-display font-bold text-foreground mb-2">Order Placed!</h2>
              <p className="text-muted-foreground">Your order has been received. Thank you!</p>
            </motion.div>
          ) : (
            <div className="space-y-3">
              {enabledItems.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-card rounded-xl p-4 shadow-soft flex items-center justify-between"
                >
                  <span className="text-lg font-display font-semibold text-card-foreground">
                    {item.name}
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => updateQty(item.id, -1)}
                      className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground active:scale-90 transition-transform"
                      disabled={(quantities[item.id] || 0) === 0}
                    >
                      <Minus className="w-5 h-5" />
                    </button>
                    <span className="w-8 text-center text-lg font-bold text-foreground">
                      {quantities[item.id] || 0}
                    </span>
                    <button
                      onClick={() => updateQty(item.id, 1)}
                      className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-primary-foreground active:scale-90 transition-transform shadow-warm"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Submit Button */}
      {!submitted && (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-background/80 backdrop-blur-lg border-t border-border">
          <div className="max-w-lg mx-auto">
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={handleSubmit}
              disabled={!hasItems}
              className={`w-full py-4 rounded-xl text-lg font-display font-bold flex items-center justify-center gap-3 transition-all ${
                hasItems
                  ? "gradient-primary text-primary-foreground shadow-warm"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              <ShoppingCart className="w-5 h-5" />
              Submit Order {hasItems && `(${totalItems} items)`}
            </motion.button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerMenu;
