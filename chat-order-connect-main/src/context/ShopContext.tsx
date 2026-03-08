import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { MenuItem, Order, OrderItem } from "@/types/shop";

const DEFAULT_MENU: MenuItem[] = [
  { id: "1", name: "Churmuri", price: 30, enabled: true },
  { id: "2", name: "Masala Puri", price: 40, enabled: true },
  { id: "3", name: "Pani Puri", price: 35, enabled: true },
  { id: "4", name: "Sev Puri", price: 35, enabled: true },
  { id: "5", name: "Bhel Puri", price: 30, enabled: true },
];

interface ShopContextType {
  menu: MenuItem[];
  orders: Order[];
  addOrder: (items: OrderItem[]) => string;
  clearCompletedOrders: () => void;
  markOrderCompleted: (id: string) => void;
  addMenuItem: (name: string, price: number) => void;
  updateMenuItem: (id: string, updates: Partial<MenuItem>) => void;
  deleteMenuItem: (id: string) => void;
  clearAllOrders: () => void;
  todayStats: { totalOrders: number; totalItems: number; totalRevenue: number };
}

const ShopContext = createContext<ShopContextType | null>(null);

export const useShop = () => {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be inside ShopProvider");
  return ctx;
};

const MENU_KEY = "shop_menu";
const ORDERS_KEY = "shop_orders";
const ORDER_COUNTER_KEY = "shop_order_counter";

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [menu, setMenu] = useState<MenuItem[]>(() => {
    const saved = localStorage.getItem(MENU_KEY);
    return saved ? JSON.parse(saved) : DEFAULT_MENU;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem(ORDERS_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const [orderCounter, setOrderCounter] = useState<number>(() => {
    const saved = localStorage.getItem(ORDER_COUNTER_KEY);
    return saved ? parseInt(saved) : 0;
  });

  useEffect(() => { localStorage.setItem(MENU_KEY, JSON.stringify(menu)); }, [menu]);
  useEffect(() => { localStorage.setItem(ORDERS_KEY, JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem(ORDER_COUNTER_KEY, String(orderCounter)); }, [orderCounter]);

  const addOrder = useCallback((items: OrderItem[]): string => {
    const newCounter = orderCounter + 1;
    const order: Order = {
      id: crypto.randomUUID(),
      orderNumber: newCounter,
      items,
      timestamp: new Date().toISOString(),
      completed: false,
    };
    setOrderCounter(newCounter);
    setOrders(prev => [order, ...prev]);
    return order.id;
  }, [orderCounter]);

  const markOrderCompleted = useCallback((id: string) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, completed: true } : o));
  }, []);

  const clearCompletedOrders = useCallback(() => {
    setOrders(prev => prev.filter(o => !o.completed));
  }, []);

  const clearAllOrders = useCallback(() => {
    setOrders([]);
  }, []);

  const addMenuItem = useCallback((name: string, price: number) => {
    setMenu(prev => [...prev, { id: crypto.randomUUID(), name, price, enabled: true }]);
  }, []);

  const updateMenuItem = useCallback((id: string, updates: Partial<MenuItem>) => {
    setMenu(prev => prev.map(item => item.id === id ? { ...item, ...updates } : item));
  }, []);

  const deleteMenuItem = useCallback((id: string) => {
    setMenu(prev => prev.filter(item => item.id !== id));
  }, []);

  const today = new Date().toDateString();
  const todayOrders = orders.filter(o => new Date(o.timestamp).toDateString() === today);
  const todayStats = {
    totalOrders: todayOrders.length,
    totalItems: todayOrders.reduce((sum, o) => sum + o.items.reduce((s, i) => s + i.quantity, 0), 0),
    totalRevenue: todayOrders.reduce((sum, o) => {
      return sum + o.items.reduce((s, item) => {
        const menuItem = menu.find(m => m.id === item.itemId);
        return s + (menuItem ? menuItem.price * item.quantity : 0);
      }, 0);
    }, 0),
  };

  return (
    <ShopContext.Provider value={{
      menu, orders, addOrder, clearCompletedOrders, markOrderCompleted,
      addMenuItem, updateMenuItem, deleteMenuItem, clearAllOrders, todayStats,
    }}>
      {children}
    </ShopContext.Provider>
  );
};
