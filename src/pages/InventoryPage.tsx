import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, AlertTriangle, TrendingDown, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

const inventory = [
  { id: '1', name: 'Chicken Breast', unit: 'kg', stock: 12, min_stock: 5, max_stock: 30, category: 'Meat' },
  { id: '2', name: 'Mozzarella Cheese', unit: 'kg', stock: 3, min_stock: 5, max_stock: 20, category: 'Dairy' },
  { id: '3', name: 'Tomato Sauce', unit: 'liters', stock: 8, min_stock: 3, max_stock: 15, category: 'Sauces' },
  { id: '4', name: 'Burger Buns', unit: 'pcs', stock: 45, min_stock: 20, max_stock: 100, category: 'Bakery' },
  { id: '5', name: 'Lettuce', unit: 'kg', stock: 2, min_stock: 3, max_stock: 10, category: 'Vegetables' },
  { id: '6', name: 'Olive Oil', unit: 'liters', stock: 6, min_stock: 2, max_stock: 10, category: 'Oils' },
  { id: '7', name: 'Paneer', unit: 'kg', stock: 1, min_stock: 3, max_stock: 15, category: 'Dairy' },
  { id: '8', name: 'Basmati Rice', unit: 'kg', stock: 25, min_stock: 10, max_stock: 50, category: 'Grains' },
];

export default function InventoryPage() {
  const lowStock = inventory.filter((i) => i.stock <= i.min_stock);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Inventory</h1>
          <p className="text-sm text-muted-foreground">Track ingredients and stock levels</p>
        </div>
        <Button><Plus className="h-4 w-4 mr-1" />Add Item</Button>
      </div>

      {/* Alerts */}
      {lowStock.length > 0 && (
        <Card className="shadow-card border-0 border-l-4 border-l-warning">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-warning font-semibold mb-2">
              <AlertTriangle className="h-4 w-4" />
              Low Stock Alert ({lowStock.length} items)
            </div>
            <div className="flex gap-2 flex-wrap">
              {lowStock.map((item) => (
                <span key={item.id} className="text-xs bg-warning/10 text-warning px-2 py-1 rounded-full font-medium">
                  {item.name}: {item.stock} {item.unit}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Inventory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {inventory.map((item) => {
          const pct = Math.round((item.stock / item.max_stock) * 100);
          const isLow = item.stock <= item.min_stock;
          return (
            <Card key={item.id} className={`shadow-card border-0 ${isLow ? 'ring-1 ring-warning/30' : ''}`}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.category}</p>
                  </div>
                  {isLow && <AlertTriangle className="h-4 w-4 text-warning" />}
                </div>
                <div className="flex items-end justify-between mb-2">
                  <span className="text-2xl font-bold">{item.stock}</span>
                  <span className="text-xs text-muted-foreground">{item.unit}</span>
                </div>
                <Progress value={pct} className="h-2" />
                <div className="flex justify-between mt-1.5 text-xs text-muted-foreground">
                  <span>Min: {item.min_stock}</span>
                  <span>Max: {item.max_stock}</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
