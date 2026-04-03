import { useState } from 'react';
import { usePOSStore } from '@/stores/posStore';
import { Plus, Minus, Trash2, ShoppingBag, Truck, UtensilsCrossed, X, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import type { OrderType } from '@/types/pos';
import { toast } from 'sonner';

export default function POSScreen() {
  const {
    categories, menuItems, selectedCategory, cart, orderType,
    setSelectedCategory, addToCart, removeFromCart, updateCartQuantity,
    setOrderType, clearCart, placeOrder, getCartTotal, tables, selectedTable,
    setSelectedTable, customerName, setCustomerName,
  } = usePOSStore();

  const filteredItems = selectedCategory
    ? menuItems.filter((i) => i.category_id === selectedCategory)
    : menuItems;

  const { subtotal, tax, total } = getCartTotal();

  const handlePlaceOrder = () => {
    if (cart.length === 0) { toast.error('Cart is empty'); return; }
    if (orderType === 'dine-in' && !selectedTable) { toast.error('Please select a table'); return; }
    placeOrder();
    toast.success('Order placed successfully!');
  };

  const orderTypes: { type: OrderType; icon: typeof UtensilsCrossed; label: string }[] = [
    { type: 'dine-in', icon: UtensilsCrossed, label: 'Dine In' },
    { type: 'takeaway', icon: ShoppingBag, label: 'Takeaway' },
    { type: 'delivery', icon: Truck, label: 'Delivery' },
  ];

  const availableTables = tables.filter((t) => t.status === 'available');

  return (
    <div className="flex gap-4 h-[calc(100vh-8rem)]">
      {/* Menu Section */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="mb-4">
          <h1 className="text-2xl font-bold">Point of Sale</h1>
          <p className="text-sm text-muted-foreground">Select items to create an order</p>
        </div>

        {/* Categories */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2 pos-scrollbar">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
              !selectedCategory ? 'bg-primary text-primary-foreground' : 'bg-card hover:bg-secondary'
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                selectedCategory === cat.id ? 'bg-primary text-primary-foreground' : 'bg-card hover:bg-secondary'
              }`}
            >
              <span>{cat.icon}</span>
              {cat.name}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 overflow-y-auto pos-scrollbar flex-1">
          {filteredItems.map((item) => {
            const inCart = cart.find((c) => c.menu_item.id === item.id);
            return (
              <Card
                key={item.id}
                className={`cursor-pointer transition-all hover:shadow-elevated border-0 shadow-card ${
                  !item.is_available ? 'opacity-50 pointer-events-none' : ''
                } ${inCart ? 'ring-2 ring-primary' : ''}`}
                onClick={() => item.is_available && addToCart(item)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <span className={`inline-block h-3 w-3 rounded-full border-2 ${item.is_veg ? 'border-success' : 'border-destructive'}`} />
                    {inCart && (
                      <span className="bg-primary text-primary-foreground text-xs font-bold px-1.5 py-0.5 rounded-full">
                        {inCart.quantity}
                      </span>
                    )}
                  </div>
                  <h3 className="font-semibold text-sm leading-tight">{item.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{item.description}</p>
                  <p className="font-bold text-sm mt-2">₹{item.price}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Cart Section */}
      <div className="w-96 bg-card rounded-xl shadow-card flex flex-col">
        {/* Order Type */}
        <div className="p-4 border-b">
          <div className="flex gap-1 bg-secondary rounded-lg p-1">
            {orderTypes.map(({ type, icon: Icon, label }) => (
              <button
                key={type}
                onClick={() => setOrderType(type)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-md text-xs font-medium transition-colors ${
                  orderType === type ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </button>
            ))}
          </div>

          {orderType === 'dine-in' && (
            <div className="mt-3">
              <label className="text-xs font-medium text-muted-foreground">Table</label>
              <div className="flex gap-2 mt-1.5 flex-wrap">
                {availableTables.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setSelectedTable(t.id)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                      selectedTable === t.id ? 'bg-primary text-primary-foreground' : 'bg-secondary hover:bg-muted'
                    }`}
                  >
                    T{t.number}
                  </button>
                ))}
              </div>
            </div>
          )}

          {(orderType === 'takeaway' || orderType === 'delivery') && (
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Customer name"
              className="mt-3 w-full px-3 py-2 bg-secondary rounded-lg text-sm outline-none focus:ring-2 focus:ring-primary/30"
            />
          )}
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto pos-scrollbar p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
              <ShoppingBag className="h-10 w-10 mb-2 opacity-40" />
              <p className="text-sm">Cart is empty</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.menu_item.id} className="flex items-start gap-3 p-3 bg-secondary/50 rounded-lg">
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{item.menu_item.name}</p>
                  <p className="text-xs text-muted-foreground">₹{item.menu_item.price} each</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => updateCartQuantity(item.menu_item.id, item.quantity - 1)} className="h-7 w-7 rounded-md bg-card flex items-center justify-center hover:bg-muted transition-colors">
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="text-sm font-semibold w-5 text-center">{item.quantity}</span>
                  <button onClick={() => updateCartQuantity(item.menu_item.id, item.quantity + 1)} className="h-7 w-7 rounded-md bg-card flex items-center justify-center hover:bg-muted transition-colors">
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-sm">₹{item.menu_item.price * item.quantity}</p>
                  <button onClick={() => removeFromCart(item.menu_item.id)} className="text-destructive hover:text-destructive/80 mt-1">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Totals */}
        {cart.length > 0 && (
          <div className="border-t p-4 space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Tax (5%)</span>
                <span>₹{tax.toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-bold text-base pt-1.5 border-t">
                <span>Total</span>
                <span>₹{total.toLocaleString()}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1" onClick={clearCart}>
                Clear
              </Button>
              <Button className="flex-[2]" onClick={handlePlaceOrder}>
                Place Order
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
