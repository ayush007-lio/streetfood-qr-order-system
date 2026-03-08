export interface MenuItem {
  id: string;
  name: string;
  price: number;
  enabled: boolean;
}

export interface OrderItem {
  itemId: string;
  name: string;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: number;
  items: OrderItem[];
  timestamp: string;
  completed: boolean;
}
