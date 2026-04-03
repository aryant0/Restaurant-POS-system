import { usePOSStore } from '@/stores/posStore';
import { Card, CardContent } from '@/components/ui/card';
import { Users, Utensils } from 'lucide-react';

export default function TablesPage() {
  const tables = usePOSStore((s) => s.tables);

  const statusColors: Record<string, string> = {
    available: 'bg-success/10 border-success/30 hover:border-success',
    occupied: 'bg-destructive/10 border-destructive/30',
    reserved: 'bg-warning/10 border-warning/30',
  };

  const statusDot: Record<string, string> = {
    available: 'bg-success',
    occupied: 'bg-destructive',
    reserved: 'bg-warning',
  };

  const floors = [...new Set(tables.map((t) => t.floor))];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Table Management</h1>
        <p className="text-sm text-muted-foreground">View and manage restaurant tables</p>
      </div>

      {/* Legend */}
      <div className="flex gap-4 text-sm">
        {['available', 'occupied', 'reserved'].map((s) => (
          <div key={s} className="flex items-center gap-2">
            <span className={`h-3 w-3 rounded-full ${statusDot[s]}`} />
            <span className="capitalize text-muted-foreground">{s}</span>
          </div>
        ))}
      </div>

      {floors.map((floor) => (
        <div key={floor}>
          <h2 className="font-semibold text-lg mb-3">{floor}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {tables
              .filter((t) => t.floor === floor)
              .map((table) => (
                <Card key={table.id} className={`border-2 transition-all cursor-pointer ${statusColors[table.status]}`}>
                  <CardContent className="p-4 text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Utensils className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <p className="font-bold text-lg">T{table.number}</p>
                    <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground mt-1">
                      <Users className="h-3 w-3" />
                      {table.capacity} seats
                    </div>
                    <div className="flex items-center justify-center gap-1.5 mt-2">
                      <span className={`h-2 w-2 rounded-full ${statusDot[table.status]}`} />
                      <span className="text-xs font-medium capitalize">{table.status}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}
