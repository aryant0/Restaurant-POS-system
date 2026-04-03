// Core POS types

export type UserRole = 'admin' | 'manager' | 'cashier' | 'waiter';

export type OrderType = 'dine-in' | 'takeaway' | 'delivery';
export type OrderStatus = 'pending' | 'preparing' | 'ready' | 'served' | 'cancelled';
export type TableStatus = 'available' | 'occupied' | 'reserved';
export type PaymentMethod = 'cash' | 'card' | 'upi';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category_id: string;
  image_url?: string;
  is_available: boolean;
  is_veg: boolean;
  created_at: string;
}

export interface MenuCategory {
  id: string;
  name: string;
  icon?: string;
  sort_order: number;
}

export interface CartItem {
  menu_item: MenuItem;
  quantity: number;
  special_instructions?: string;
}

export interface Order {
  id: string;
  order_number: string;
  order_type: OrderType;
  status: OrderStatus;
  table_id?: string;
  customer_name?: string;
  customer_phone?: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  payment_method?: PaymentMethod;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  menu_item_id: string;
  menu_item_name: string;
  quantity: number;
  price: number;
  special_instructions?: string;
  status: OrderStatus;
}

export interface Table {
  id: string;
  number: number;
  capacity: number;
  status: TableStatus;
  floor: string;
  position_x?: number;
  position_y?: number;
}

export interface DashboardStats {
  totalOrders: number;
  totalRevenue: number;
  activeOrders: number;
  availableTables: number;
  topItems: { name: string; count: number }[];
  revenueByHour: { hour: string; revenue: number }[];
}
