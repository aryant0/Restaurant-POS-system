import { usePOSStore } from '@/stores/posStore';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChefHat, Clock, CheckCircle, AlertCircle, Timer } from 'lucide-react';
import type { OrderStatus } from '@/types/pos';

export default function KitchenDisplay() {
  const { orders, updateOrderStatus, updateItemStatus } = usePOSStore();
  const activeOrders = orders.filter((o) => o.status === 'pending' || o.status === 'preparing');

  const getTimeSince = (date: string) => {
    const mins = Math.floor((Date.now() - new Date(date).getTime()) / 60000);
    return mins < 1 ? 'Just now' : `${mins}m ago`;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <ChefHat className="h-7 w-7 text-primary" />
            Kitchen Display
          </h1>
          <p className="text-sm text-muted-foreground">{activeOrders.length} active orders</p>
        </div>
      </div>

      {activeOrders.length === 0 ? (
        <Card className="shadow-card border-0">
          <CardContent className="flex flex-col items-center justify-center py-20 text-muted-foreground">
            <CheckCircle className="h-16 w-16 mb-4 opacity-30" />
            <p className="text-lg font-medium">All caught up!</p>
            <p className="text-sm">No pending orders right now.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {activeOrders.map((order) => {
            const isPending = order.status === 'pending';
            return (
              <Card key={order.id} className={`shadow-card border-0 ${isPending ? 'animate-pulse-subtle ring-2 ring-warning/30' : ''}`}>
                <CardContent className="p-0">
                  <div className={`px-4 py-3 flex items-center justify-between ${isPending ? 'bg-warning/10' : 'bg-info/10'}`}>
                    <div>
                      <span className="font-bold text-lg">{order.order_number}</span>
                      <span className="ml-2 text-xs capitalize bg-card px-2 py-0.5 rounded-full">{order.order_type}</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Timer className="h-3.5 w-3.5" />
                      {getTimeSince(order.created_at)}
                    </div>
                  </div>

                  {order.table_id && (
                    <div className="px-4 pt-2 text-xs text-muted-foreground">Table {order.table_id}</div>
                  )}

                  <div className="p-4 space-y-2">
                    {order.items.map((item) => (
                      <div key={item.id} className={`flex items-center justify-between p-2.5 rounded-lg ${
                        item.status === 'ready' ? 'bg-success/10 line-through opacity-60' : 'bg-secondary/50'
                      }`}>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm bg-card h-6 w-6 rounded flex items-center justify-center">
                            {item.quantity}
                          </span>
                          <div>
                            <span className="font-medium text-sm">{item.menu_item_name}</span>
                            {item.special_instructions && (
                              <p className="text-xs text-warning flex items-center gap-1">
                                <AlertCircle className="h-3 w-3" />
                                {item.special_instructions}
                              </p>
                            )}
                          </div>
                        </div>
                        {item.status !== 'ready' && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-xs h-7"
                            onClick={() => updateItemStatus(order.id, item.id, 'ready')}
                          >
                            Done
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="px-4 pb-4 flex gap-2">
                    {isPending && (
                      <Button className="flex-1" onClick={() => updateOrderStatus(order.id, 'preparing')}>
                        <ChefHat className="h-4 w-4 mr-1" />
                        Start Preparing
                      </Button>
                    )}
                    {order.status === 'preparing' && (
                      <Button className="flex-1" onClick={() => updateOrderStatus(order.id, 'ready')}>
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Mark Ready
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
