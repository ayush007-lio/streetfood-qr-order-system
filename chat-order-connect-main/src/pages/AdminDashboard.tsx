import { useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, ClipboardList, Menu, LogOut, UtensilsCrossed } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useShop } from "@/context/ShopContext";
import { ThemeToggle } from "@/components/ThemeToggle";
import { OrdersPanel } from "@/components/admin/OrdersPanel";
import { MenuManagement } from "@/components/admin/MenuManagement";
import { StatsPanel } from "@/components/admin/StatsPanel";
import { useEffect } from "react";

type Tab = "orders" | "menu" | "stats";

const AdminDashboard = () => {
  const [tab, setTab] = useState<Tab>("orders");
  const navigate = useNavigate();

  useEffect(() => {
    if (sessionStorage.getItem("admin_logged_in") !== "true") {
      navigate("/admin");
    }
  }, [navigate]);

  const logout = () => {
    sessionStorage.removeItem("admin_logged_in");
    navigate("/admin");
  };

  const tabs: { key: Tab; label: string; icon: React.ReactNode }[] = [
    { key: "orders", label: "Orders", icon: <ClipboardList className="w-5 h-5" /> },
    { key: "menu", label: "Menu", icon: <Menu className="w-5 h-5" /> },
    { key: "stats", label: "Stats", icon: <BarChart3 className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="gradient-primary px-4 py-4 text-primary-foreground">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <UtensilsCrossed className="w-5 h-5" />
            <h1 className="text-lg font-display font-bold">Admin Dashboard</h1>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button onClick={logout} className="w-10 h-10 rounded-full bg-card/20 flex items-center justify-center hover:bg-card/40 transition">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-4xl mx-auto px-4 -mt-3">
        <div className="bg-card rounded-xl shadow-soft p-1 flex gap-1">
          {tabs.map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex-1 py-2.5 rounded-lg flex items-center justify-center gap-2 text-sm font-medium transition-all ${
                tab === t.key
                  ? "gradient-primary text-primary-foreground shadow-warm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          {tab === "orders" && <OrdersPanel />}
          {tab === "menu" && <MenuManagement />}
          {tab === "stats" && <StatsPanel />}
        </motion.div>
      </div>
    </div>
  );
};

export default AdminDashboard;
