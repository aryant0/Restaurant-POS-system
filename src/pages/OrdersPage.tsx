import { usePOSStore } from '@/stores/posStore';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock, ChefHat, CheckCircle, XCircle, User, UtensilsCrossed, ShoppingBag, Truck } from 'lucide-react';
import type { OrderStatus } from '@/types/pos';

const statusFlow: OrderStatus[] = ['pending', 'preparing', 'ready', 'served'];

export default function OrdersPage() {
  const { orders, updateOrderStatus } = usePOSStore();

  const getNextStatus = (current: OrderStatus): OrderStatus | null => {
    const idx = statusFlow.indexOf(current);
    return idx < statusFlow.length - 1 ? statusFlow[idx + 1] : null;
  };

  const statusIcons: Record<string, typeof Clock> = {
    pending: Clock, preparing: ChefHat, ready: CheckCircle, served: CheckCircle, cancelled: XCircle,
  };

  const typeIcons: Record<string, typeof UtensilsCrossed> = {
    'dine-in': UtensilsCrossed, takeaway: ShoppingBag, delivery: Truck,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Orders</h1>
        <p className="text-sm text-muted-foreground">Manage and track all orders</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {orders.map((order) => {
          const StatusIcon = statusIcons[order.status] || Clock;
          const TypeIcon = typeIcons[order.order_type] || UtensilsCrossed;
          const nextStatus = getNextStatus(order.status);
          const statusColors: Record<string, string> = {
            pending: 'border-l-warning', preparing: 'border-l-info', ready: 'border-l-success',
            served: 'border-l-muted-foreground', cancelled: 'border-l-destructive',
          };

          return (
            <Card key={order.id} className={`shadow-card border-0 border-l-4 ${statusColors[order.status]}`}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="font-bold">{order.order_number}</span>
                    <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-secondary capitalize">
                      <TypeIcon className="h-3 w-3" />
                      {order.order_type}
                    </span>
                  </div>
                  <span className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full font-medium capitalize ${
                    order.status === 'pending' ? 'bg-warning/10 text-warning' :
                    order.status === 'preparing' ? 'bg-info/10 text-info' :
                    order.status === 'ready' ? 'bg-success/10 text-success' :
                    'bg-muted text-muted-foreground'
                  }`}>
                    <StatusIcon className="h-3 w-3" />
                    {order.status}
                  </span>
                </div>

                {order.customer_name && (
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground mb-3">
                    <User className="h-3.5 w-3.5" />
                    {order.customer_name}
                    {order.table_id && <span className="ml-2 text-xs bg-secondary px-1.5 py-0.5 rounded">Table {order.table_id}</span>}
                  </div>
                )}

                <div className="space-y-1.5 mb-3">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{item.quantity}x {item.menu_item_name}</span>
                      <span>₹{(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-3 border-t">
                  <span className="font-bold">₹{order.total.toLocaleString()}</span>
                  {nextStatus && (
                    <Button size="sm" onClick={() => updateOrderStatus(order.id, nextStatus)} className="text-xs">
                      Mark as {nextStatus}
                    </Button>
                  )}
                </div>

                <p className="text-xs text-muted-foreground mt-2">
                  {new Date(order.created_at).toLocaleTimeString()}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
