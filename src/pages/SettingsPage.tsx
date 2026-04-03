import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { Building2, Receipt, Bell, Palette, Globe, Shield } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-sm text-muted-foreground">Manage your restaurant configuration</p>
      </div>

      {/* Restaurant Info */}
      <Card className="shadow-card border-0">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2"><Building2 className="h-4 w-4" />Restaurant Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><Label>Restaurant Name</Label><Input defaultValue="RestoPOS Demo" className="mt-1.5" /></div>
            <div><Label>Phone</Label><Input defaultValue="+91 98765 43210" className="mt-1.5" /></div>
            <div className="col-span-2"><Label>Address</Label><Input defaultValue="123 MG Road, Bangalore" className="mt-1.5" /></div>
          </div>
          <Button>Save Changes</Button>
        </CardContent>
      </Card>

      {/* Tax & Billing */}
      <Card className="shadow-card border-0">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2"><Receipt className="h-4 w-4" />Tax & Billing</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><Label>GST Number</Label><Input defaultValue="29AXXXX1234X1ZX" className="mt-1.5" /></div>
            <div><Label>Tax Rate (%)</Label><Input type="number" defaultValue="5" className="mt-1.5" /></div>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-sm">Auto-print bills</p>
              <p className="text-xs text-muted-foreground">Print bill automatically on order completion</p>
            </div>
            <Switch />
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card className="shadow-card border-0">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2"><Bell className="h-4 w-4" />Notifications</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {['New order alerts', 'Order ready notifications', 'Low stock alerts', 'Daily summary email'].map((n) => (
            <div key={n} className="flex items-center justify-between py-1">
              <span className="text-sm">{n}</span>
              <Switch defaultChecked />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
