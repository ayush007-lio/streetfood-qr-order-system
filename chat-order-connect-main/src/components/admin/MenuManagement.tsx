import { useState } from "react";
import { useShop } from "@/context/ShopContext";
import { motion } from "framer-motion";
import { Plus, Pencil, Trash2, Check, X } from "lucide-react";

export const MenuManagement = () => {
  const { menu, addMenuItem, updateMenuItem, deleteMenuItem } = useShop();
  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");

  const handleAdd = () => {
    const name = newName.trim();
    const price = parseFloat(newPrice);
    if (!name || isNaN(price) || price < 0) return;
    addMenuItem(name, price);
    setNewName("");
    setNewPrice("");
  };

  const startEdit = (id: string) => {
    const item = menu.find(m => m.id === id);
    if (!item) return;
    setEditingId(id);
    setEditName(item.name);
    setEditPrice(String(item.price));
  };

  const saveEdit = () => {
    if (!editingId) return;
    const name = editName.trim();
    const price = parseFloat(editPrice);
    if (!name || isNaN(price) || price < 0) return;
    updateMenuItem(editingId, { name, price });
    setEditingId(null);
  };

  return (
    <div className="space-y-4">
      {/* Add Item */}
      <div className="bg-card rounded-xl p-4 shadow-soft">
        <h3 className="font-display font-bold text-foreground mb-3">Add New Item</h3>
        <div className="flex gap-2">
          <input
            value={newName}
            onChange={e => setNewName(e.target.value)}
            placeholder="Item name"
            className="flex-1 px-3 py-2.5 rounded-lg bg-secondary text-foreground border border-border focus:ring-2 focus:ring-primary outline-none text-sm"
          />
          <input
            value={newPrice}
            onChange={e => setNewPrice(e.target.value)}
            placeholder="Price"
            type="number"
            className="w-24 px-3 py-2.5 rounded-lg bg-secondary text-foreground border border-border focus:ring-2 focus:ring-primary outline-none text-sm"
          />
          <button onClick={handleAdd} className="gradient-primary text-primary-foreground px-4 rounded-lg shadow-warm">
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Items List */}
      <div className="space-y-2">
        {menu.map(item => (
          <motion.div key={item.id} layout className="bg-card rounded-xl p-4 shadow-soft">
            {editingId === item.id ? (
              <div className="flex items-center gap-2">
                <input
                  value={editName}
                  onChange={e => setEditName(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-lg bg-secondary text-foreground border border-border text-sm"
                />
                <input
                  value={editPrice}
                  onChange={e => setEditPrice(e.target.value)}
                  type="number"
                  className="w-20 px-3 py-2 rounded-lg bg-secondary text-foreground border border-border text-sm"
                />
                <button onClick={saveEdit} className="text-success"><Check className="w-5 h-5" /></button>
                <button onClick={() => setEditingId(null)} className="text-muted-foreground"><X className="w-5 h-5" /></button>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => updateMenuItem(item.id, { enabled: !item.enabled })}
                    className={`w-10 h-6 rounded-full transition-colors flex items-center px-0.5 ${
                      item.enabled ? "bg-success" : "bg-muted"
                    }`}
                  >
                    <motion.div
                      layout
                      className="w-5 h-5 bg-card rounded-full shadow"
                      style={{ marginLeft: item.enabled ? "auto" : 0 }}
                    />
                  </button>
                  <div>
                    <span className={`font-medium ${item.enabled ? "text-foreground" : "text-muted-foreground line-through"}`}>
                      {item.name}
                    </span>
                    <span className="text-xs text-muted-foreground ml-2">₹{item.price}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={() => startEdit(item.id)} className="p-2 text-muted-foreground hover:text-foreground transition">
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button onClick={() => deleteMenuItem(item.id)} className="p-2 text-muted-foreground hover:text-destructive transition">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};
