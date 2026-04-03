import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { Download, Calendar } from 'lucide-react';

const dailyRevenue = [
  { day: 'Mon', revenue: 32000 }, { day: 'Tue', revenue: 28000 }, { day: 'Wed', revenue: 35000 },
  { day: 'Thu', revenue: 41000 }, { day: 'Fri', revenue: 52000 }, { day: 'Sat', revenue: 61000 },
  { day: 'Sun', revenue: 48000 },
];

const categoryBreakdown = [
  { name: 'Main Course', value: 35 }, { name: 'Starters', value: 22 },
  { name: 'Drinks', value: 18 }, { name: 'Desserts', value: 12 },
  { name: 'Pizzas', value: 13 },
];

const COLORS = ['hsl(142, 64%, 40%)', 'hsl(32, 95%, 52%)', 'hsl(210, 100%, 52%)', 'hsl(0, 84%, 60%)', 'hsl(280, 60%, 50%)'];

const orderTypeData = [
  { type: 'Dine-in', orders: 245 }, { type: 'Takeaway', orders: 132 }, { type: 'Delivery', orders: 89 },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Analytics & Reports</h1>
          <p className="text-sm text-muted-foreground">Business performance insights</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm"><Calendar className="h-4 w-4 mr-1" />This Week</Button>
          <Button variant="outline" size="sm"><Download className="h-4 w-4 mr-1" />Export</Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Revenue', value: '₹2,97,000', sub: 'This week' },
          { label: 'Total Orders', value: '466', sub: 'This week' },
          { label: 'Avg. Order Value', value: '₹637', sub: '+5% vs last week' },
          { label: 'Customer Satisfaction', value: '4.6/5', sub: 'Based on 120 reviews' },
        ].map((s) => (
          <Card key={s.label} className="shadow-card border-0">
            <CardContent className="p-5">
              <p className="text-sm text-muted-foreground">{s.label}</p>
              <p className="text-2xl font-bold mt-1">{s.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{s.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Revenue Chart */}
        <Card className="shadow-card border-0">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Weekly Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={dailyRevenue}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(142,64%,40%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(142,64%,40%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,13%,91%)" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `₹${v / 1000}k`} />
                <Tooltip formatter={(v: number) => [`₹${v.toLocaleString()}`, 'Revenue']} />
                <Area type="monotone" dataKey="revenue" stroke="hsl(142,64%,40%)" fill="url(#revGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Category Pie */}
        <Card className="shadow-card border-0">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Sales by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={categoryBreakdown} cx="50%" cy="50%" innerRadius={70} outerRadius={110} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                  {categoryBreakdown.map((_, idx) => (
                    <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Order Types */}
        <Card className="shadow-card border-0 lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Orders by Type</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={orderTypeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,13%,91%)" />
                <XAxis dataKey="type" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="orders" fill="hsl(32,95%,52%)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
