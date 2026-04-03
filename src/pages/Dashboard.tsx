import { usePOSStore } from '@/stores/posStore';
import {
  ShoppingCart, DollarSign, Clock, Grid3X3, TrendingUp,
  ArrowUpRight, ArrowDownRight, UtensilsCrossed
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const revenueData = [
  { hour: '9AM', revenue: 1200 }, { hour: '10AM', revenue: 2400 }, { hour: '11AM', revenue: 1800 },
  { hour: '12PM', revenue: 4200 }, { hour: '1PM', revenue: 5100 }, { hour: '2PM', revenue: 3800 },
  { hour: '3PM', revenue: 2200 }, { hour: '4PM', revenue: 1600 }, { hour: '5PM', revenue: 2800 },
  { hour: '6PM', revenue: 4600 }, { hour: '7PM', revenue: 6200 }, { hour: '8PM', revenue: 7400 },
  { hour: '9PM', revenue: 5800 }, { hour: '10PM', revenue: 3200 },
];

const topItemsData = [
  { name: 'Butter Chicken', orders: 42 }, { name: 'Margherita Pizza', orders: 38 },
  { name: 'Classic Burger', orders: 35 }, { name: 'Paneer Tikka', orders: 28 },
  { name: 'Mango Lassi', orders: 24 },
];

const stats = [
  { label: 'Total Orders', value: '156', change: '+12%', up: true, icon: ShoppingCart, color: 'bg-primary/10 text-primary' },
  { label: 'Revenue', value: '₹45,280', change: '+8%', up: true, icon: DollarSign, color: 'bg-success/10 text-success' },
  { label: 'Active Orders', value: '12', change: '-3%', up: false, icon: Clock, color: 'bg-warning/10 text-warning' },
  { label: 'Tables Available', value: '8/12', change: '', up: true, icon: Grid3X3, color: 'bg-info/10 text-info' },
];

export default function Dashboard() {
  const orders = usePOSStore((s) => s.orders);
  const activeOrders = orders.filter((o) => o.status !== 'served' && o.status !== 'cancelled');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground text-sm">Welcome back! Here's today's overview.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="shadow-card border-0">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  {stat.change && (
                    <div className={`flex items-center gap-1 mt-1 text-xs font-medium ${stat.up ? 'text-success' : 'text-destructive'}`}>
                      {stat.up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                      {stat.change} vs yesterday
                    </div>
                  )}
                </div>
                <div className={`h-11 w-11 rounded-xl flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2 shadow-card border-0">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Revenue Today</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(142, 64%, 40%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(142, 64%, 40%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                <XAxis dataKey="hour" tick={{ fontSize: 12 }} stroke="hsl(220, 10%, 46%)" />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(220, 10%, 46%)" tickFormatter={(v) => `₹${v / 1000}k`} />
                <Tooltip formatter={(v: number) => [`₹${v.toLocaleString()}`, 'Revenue']} />
                <Area type="monotone" dataKey="revenue" stroke="hsl(142, 64%, 40%)" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card border-0">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Top Selling Items</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={topItemsData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                <XAxis type="number" tick={{ fontSize: 11 }} stroke="hsl(220, 10%, 46%)" />
                <YAxis dataKey="name" type="category" width={100} tick={{ fontSize: 11 }} stroke="hsl(220, 10%, 46%)" />
                <Tooltip />
                <Bar dataKey="orders" fill="hsl(32, 95%, 52%)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Orders */}
      <Card className="shadow-card border-0">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold">Recent Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-muted-foreground">
                  <th className="text-left py-3 font-medium">Order</th>
                  <th className="text-left py-3 font-medium">Type</th>
                  <th className="text-left py-3 font-medium">Customer</th>
                  <th className="text-left py-3 font-medium">Items</th>
                  <th className="text-right py-3 font-medium">Total</th>
                  <th className="text-left py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 10).map((order) => (
                  <tr key={order.id} className="border-b last:border-0">
                    <td className="py-3 font-medium">{order.order_number}</td>
                    <td className="py-3">
                      <span className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-secondary font-medium capitalize">
                        {order.order_type}
                      </span>
                    </td>
                    <td className="py-3">{order.customer_name || '—'}</td>
                    <td className="py-3 text-muted-foreground">{order.items.length} items</td>
                    <td className="py-3 text-right font-medium">₹{order.total.toLocaleString()}</td>
                    <td className="py-3">
                      <OrderStatusBadge status={order.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function OrderStatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    pending: 'bg-warning/10 text-warning',
    preparing: 'bg-info/10 text-info',
    ready: 'bg-success/10 text-success',
    served: 'bg-muted text-muted-foreground',
    cancelled: 'bg-destructive/10 text-destructive',
  };
  return (
    <span className={`inline-flex items-center text-xs px-2 py-1 rounded-full font-medium capitalize ${styles[status] || ''}`}>
      {status}
    </span>
  );
}
