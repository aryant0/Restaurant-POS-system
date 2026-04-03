import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Plus, Star, Phone, Mail } from 'lucide-react';

const customers = [
  { id: '1', name: 'Rahul Kumar', phone: '9876543210', email: 'rahul@email.com', orders: 24, total_spent: 12400, points: 620, last_visit: '2026-04-02' },
  { id: '2', name: 'Priya Singh', phone: '9876543211', email: 'priya@email.com', orders: 18, total_spent: 8900, points: 445, last_visit: '2026-04-01' },
  { id: '3', name: 'Amit Patel', phone: '9876543212', email: 'amit@email.com', orders: 32, total_spent: 18600, points: 930, last_visit: '2026-04-03' },
  { id: '4', name: 'Sneha Reddy', phone: '9876543213', email: 'sneha@email.com', orders: 8, total_spent: 4200, points: 210, last_visit: '2026-03-28' },
  { id: '5', name: 'Vikram Sharma', phone: '9876543214', email: 'vikram@email.com', orders: 15, total_spent: 7800, points: 390, last_visit: '2026-03-30' },
];

export default function CustomersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Customers</h1>
          <p className="text-sm text-muted-foreground">Manage customer profiles and loyalty</p>
        </div>
        <Button><Plus className="h-4 w-4 mr-1" />Add Customer</Button>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search customers..." className="pl-10" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {customers.map((c) => (
          <Card key={c.id} className="shadow-card border-0 hover:shadow-elevated transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                    {c.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold">{c.name}</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Phone className="h-3 w-3" />
                      {c.phone}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs bg-warning/10 text-warning px-2 py-1 rounded-full font-medium">
                  <Star className="h-3 w-3" />
                  {c.points} pts
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center bg-secondary/50 rounded-lg p-3">
                <div>
                  <p className="text-lg font-bold">{c.orders}</p>
                  <p className="text-xs text-muted-foreground">Orders</p>
                </div>
                <div>
                  <p className="text-lg font-bold">₹{(c.total_spent / 1000).toFixed(1)}k</p>
                  <p className="text-xs text-muted-foreground">Spent</p>
                </div>
                <div>
                  <p className="text-xs font-medium">{new Date(c.last_visit).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</p>
                  <p className="text-xs text-muted-foreground">Last Visit</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
