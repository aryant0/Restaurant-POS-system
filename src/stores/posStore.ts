import { create } from 'zustand';
import type { CartItem, MenuItem, Order, OrderType, OrderStatus, Table, MenuCategory } from '@/types/pos';

// Sample menu categories
const sampleCategories: MenuCategory[] = [
  { id: '1', name: 'Starters', icon: '🥗', sort_order: 1 },
  { id: '2', name: 'Main Course', icon: '🍛', sort_order: 2 },
  { id: '3', name: 'Pizzas', icon: '🍕', sort_order: 3 },
  { id: '4', name: 'Burgers', icon: '🍔', sort_order: 4 },
  { id: '5', name: 'Drinks', icon: '🥤', sort_order: 5 },
  { id: '6', name: 'Desserts', icon: '🍰', sort_order: 6 },
];

const sampleMenuItems: MenuItem[] = [
  { id: '1', name: 'Caesar Salad', description: 'Fresh romaine, croutons, parmesan', price: 249, category_id: '1', is_available: true, is_veg: true, created_at: new Date().toISOString() },
  { id: '2', name: 'Chicken Wings', description: 'Crispy wings with hot sauce', price: 349, category_id: '1', is_available: true, is_veg: false, created_at: new Date().toISOString() },
  { id: '3', name: 'Spring Rolls', description: 'Vegetable spring rolls', price: 199, category_id: '1', is_available: true, is_veg: true, created_at: new Date().toISOString() },
  { id: '4', name: 'Butter Chicken', description: 'Creamy tomato based curry', price: 399, category_id: '2', is_available: true, is_veg: false, created_at: new Date().toISOString() },
  { id: '5', name: 'Paneer Tikka Masala', description: 'Cottage cheese in spiced gravy', price: 349, category_id: '2', is_available: true, is_veg: true, created_at: new Date().toISOString() },
  { id: '6', name: 'Dal Makhani', description: 'Slow cooked black lentils', price: 279, category_id: '2', is_available: true, is_veg: true, created_at: new Date().toISOString() },
  { id: '7', name: 'Margherita Pizza', description: 'Classic tomato, mozzarella, basil', price: 449, category_id: '3', is_available: true, is_veg: true, created_at: new Date().toISOString() },
  { id: '8', name: 'BBQ Chicken Pizza', description: 'Grilled chicken, BBQ sauce', price: 549, category_id: '3', is_available: true, is_veg: false, created_at: new Date().toISOString() },
  { id: '9', name: 'Classic Burger', description: 'Beef patty, lettuce, tomato', price: 299, category_id: '4', is_available: true, is_veg: false, created_at: new Date().toISOString() },
  { id: '10', name: 'Veggie Burger', description: 'Plant-based patty, avocado', price: 279, category_id: '4', is_available: true, is_veg: true, created_at: new Date().toISOString() },
  { id: '11', name: 'Coca Cola', description: '330ml can', price: 60, category_id: '5', is_available: true, is_veg: true, created_at: new Date().toISOString() },
  { id: '12', name: 'Fresh Lime Soda', description: 'Sweet or salty', price: 99, category_id: '5', is_available: true, is_veg: true, created_at: new Date().toISOString() },
  { id: '13', name: 'Mango Lassi', description: 'Creamy mango yogurt drink', price: 149, category_id: '5', is_available: true, is_veg: true, created_at: new Date().toISOString() },
  { id: '14', name: 'Gulab Jamun', description: 'Soft milk balls in syrup', price: 129, category_id: '6', is_available: true, is_veg: true, created_at: new Date().toISOString() },
  { id: '15', name: 'Chocolate Brownie', description: 'Warm brownie with ice cream', price: 199, category_id: '6', is_available: true, is_veg: true, created_at: new Date().toISOString() },
];

const sampleTables: Table[] = Array.from({ length: 12 }, (_, i) => ({
  id: String(i + 1),
  number: i + 1,
  capacity: i < 4 ? 2 : i < 8 ? 4 : 6,
  status: (i === 2 || i === 5 ? 'occupied' : i === 7 ? 'reserved' : 'available') as Table['status'],
  floor: i < 8 ? 'Ground Floor' : 'First Floor',
}));

const sampleOrders: Order[] = [
  {
    id: '1', order_number: 'ORD-001', order_type: 'dine-in', status: 'preparing', table_id: '3',
    customer_name: 'Rahul Kumar', items: [
      { id: '1', order_id: '1', menu_item_id: '4', menu_item_name: 'Butter Chicken', quantity: 2, price: 399, status: 'preparing' },
      { id: '2', order_id: '1', menu_item_id: '11', menu_item_name: 'Coca Cola', quantity: 2, price: 60, status: 'ready' },
    ],
    subtotal: 918, tax: 46, discount: 0, total: 964, created_at: new Date(Date.now() - 20 * 60000).toISOString(), updated_at: new Date().toISOString(),
  },
  {
    id: '2', order_number: 'ORD-002', order_type: 'takeaway', status: 'pending',
    customer_name: 'Priya Singh', customer_phone: '9876543210', items: [
      { id: '3', order_id: '2', menu_item_id: '7', menu_item_name: 'Margherita Pizza', quantity: 1, price: 449, status: 'pending' },
      { id: '4', order_id: '2', menu_item_id: '15', menu_item_name: 'Chocolate Brownie', quantity: 2, price: 199, status: 'pending' },
    ],
    subtotal: 847, tax: 42, discount: 50, total: 839, created_at: new Date(Date.now() - 5 * 60000).toISOString(), updated_at: new Date().toISOString(),
  },
  {
    id: '3', order_number: 'ORD-003', order_type: 'dine-in', status: 'ready', table_id: '6',
    customer_name: 'Amit Patel', items: [
      { id: '5', order_id: '3', menu_item_id: '9', menu_item_name: 'Classic Burger', quantity: 3, price: 299, status: 'ready' },
      { id: '6', order_id: '3', menu_item_id: '12', menu_item_name: 'Fresh Lime Soda', quantity: 3, price: 99, status: 'ready' },
    ],
    subtotal: 1194, tax: 60, discount: 0, total: 1254, created_at: new Date(Date.now() - 35 * 60000).toISOString(), updated_at: new Date().toISOString(),
  },
];

interface POSStore {
  // Menu
  categories: MenuCategory[];
  menuItems: MenuItem[];
  selectedCategory: string | null;
  
  // Cart
  cart: CartItem[];
  orderType: OrderType;
  selectedTable: string | null;
  customerName: string;
  customerPhone: string;
  
  // Orders
  orders: Order[];
  
  // Tables
  tables: Table[];

  // Actions
  setSelectedCategory: (id: string | null) => void;
  addToCart: (item: MenuItem) => void;
  removeFromCart: (itemId: string) => void;
  updateCartQuantity: (itemId: string, quantity: number) => void;
  updateSpecialInstructions: (itemId: string, instructions: string) => void;
  clearCart: () => void;
  setOrderType: (type: OrderType) => void;
  setSelectedTable: (id: string | null) => void;
  setCustomerName: (name: string) => void;
  setCustomerPhone: (phone: string) => void;
  placeOrder: () => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  updateItemStatus: (orderId: string, itemId: string, status: OrderStatus) => void;
  getCartTotal: () => { subtotal: number; tax: number; total: number };
}

let orderCounter = 4;

export const usePOSStore = create<POSStore>((set, get) => ({
  categories: sampleCategories,
  menuItems: sampleMenuItems,
  selectedCategory: null,
  cart: [],
  orderType: 'dine-in',
  selectedTable: null,
  customerName: '',
  customerPhone: '',
  orders: sampleOrders,
  tables: sampleTables,

  setSelectedCategory: (id) => set({ selectedCategory: id }),

  addToCart: (item) => set((state) => {
    const existing = state.cart.find((c) => c.menu_item.id === item.id);
    if (existing) {
      return { cart: state.cart.map((c) => c.menu_item.id === item.id ? { ...c, quantity: c.quantity + 1 } : c) };
    }
    return { cart: [...state.cart, { menu_item: item, quantity: 1 }] };
  }),

  removeFromCart: (itemId) => set((state) => ({
    cart: state.cart.filter((c) => c.menu_item.id !== itemId),
  })),

  updateCartQuantity: (itemId, quantity) => set((state) => ({
    cart: quantity <= 0
      ? state.cart.filter((c) => c.menu_item.id !== itemId)
      : state.cart.map((c) => c.menu_item.id === itemId ? { ...c, quantity } : c),
  })),

  updateSpecialInstructions: (itemId, instructions) => set((state) => ({
    cart: state.cart.map((c) => c.menu_item.id === itemId ? { ...c, special_instructions: instructions } : c),
  })),

  clearCart: () => set({ cart: [], selectedTable: null, customerName: '', customerPhone: '' }),

  setOrderType: (type) => set({ orderType: type }),
  setSelectedTable: (id) => set({ selectedTable: id }),
  setCustomerName: (name) => set({ customerName: name }),
  setCustomerPhone: (phone) => set({ customerPhone: phone }),

  placeOrder: () => {
    const state = get();
    const { subtotal, tax, total } = state.getCartTotal();
    const orderNum = String(orderCounter++).padStart(3, '0');
    const newOrder: Order = {
      id: String(Date.now()),
      order_number: `ORD-${orderNum}`,
      order_type: state.orderType,
      status: 'pending',
      table_id: state.selectedTable || undefined,
      customer_name: state.customerName || undefined,
      customer_phone: state.customerPhone || undefined,
      items: state.cart.map((c, i) => ({
        id: `${Date.now()}-${i}`,
        order_id: String(Date.now()),
        menu_item_id: c.menu_item.id,
        menu_item_name: c.menu_item.name,
        quantity: c.quantity,
        price: c.menu_item.price,
        special_instructions: c.special_instructions,
        status: 'pending' as OrderStatus,
      })),
      subtotal,
      tax,
      discount: 0,
      total,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    set((state) => ({
      orders: [newOrder, ...state.orders],
      cart: [],
      selectedTable: null,
      customerName: '',
      customerPhone: '',
      tables: state.selectedTable
        ? state.tables.map((t) => t.id === state.selectedTable ? { ...t, status: 'occupied' as const } : t)
        : state.tables,
    }));
  },

  updateOrderStatus: (orderId, status) => set((state) => ({
    orders: state.orders.map((o) => o.id === orderId ? { ...o, status, updated_at: new Date().toISOString() } : o),
    tables: status === 'served'
      ? state.tables.map((t) => {
          const order = state.orders.find((o) => o.id === orderId);
          return order?.table_id === t.id ? { ...t, status: 'available' as const } : t;
        })
      : state.tables,
  })),

  updateItemStatus: (orderId, itemId, status) => set((state) => ({
    orders: state.orders.map((o) =>
      o.id === orderId
        ? { ...o, items: o.items.map((i) => i.id === itemId ? { ...i, status } : i), updated_at: new Date().toISOString() }
        : o
    ),
  })),

  getCartTotal: () => {
    const state = get();
    const subtotal = state.cart.reduce((sum, c) => sum + c.menu_item.price * c.quantity, 0);
    const tax = Math.round(subtotal * 0.05);
    return { subtotal, tax, total: subtotal + tax };
  },
}));
