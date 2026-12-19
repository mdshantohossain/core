
import { Head } from '@inertiajs/react';
import {
    Package,
    Boxes,
    AlertTriangle,
    Warehouse,
    ArrowDownToLine,
    ArrowUpFromLine,
    ArrowLeftRight,
} from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const stockMovement = [
    { day: 'Mon', inbound: 60, outbound: 35 },
    { day: 'Tue', inbound: 75, outbound: 55 },
    { day: 'Wed', inbound: 45, outbound: 70 },
    { day: 'Thu', inbound: 90, outbound: 48 },
    { day: 'Fri', inbound: 65, outbound: 80 },
    { day: 'Sat', inbound: 40, outbound: 30 },
];

const lowStockItems = [
    { name: 'Wireless Mouse', sku: 'WM-001', stock: 4, minimum: 20 },
    { name: 'USB-C Cable', sku: 'UC-008', stock: 7, minimum: 30 },
    { name: 'Keyboard', sku: 'KB-002', stock: 3, minimum: 15 },
    { name: 'Laptop Stand', sku: 'LS-011', stock: 5, minimum: 10 },
];

const warehouses = [
    { name: 'Dhaka Central Warehouse', location: 'Dhaka', products: 1240, capacity: 82 },
    { name: 'Chattogram Warehouse', location: 'Chattogram', products: 840, capacity: 64 },
    { name: 'Sylhet Warehouse', location: 'Sylhet', products: 420, capacity: 45 },
];

export default function InventoryDashboard() {
    return (
        <>
            <Head title="Inventory Dashboard" />

            <div className="space-y-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Inventory</h1>
                        <p className="text-sm text-muted-foreground">
                            Stock levels, warehouse operations and inventory movement.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <Button variant="outline">
                            <ArrowLeftRight className="mr-2 size-4" />
                            Stock Transfer
                        </Button>
                        <Button>
                            <Package className="mr-2 size-4" />
                            Add Product
                        </Button>
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <Card>
                        <CardContent className="p-5">
                            <Package className="size-5 text-muted-foreground" />
                            <p className="mt-3 text-sm text-muted-foreground">Total Products</p>
                            <h2 className="mt-1 text-2xl font-bold">2,500</h2>
                            <p className="mt-1 text-xs text-green-600">+45 added this month</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-5">
                            <Boxes className="size-5 text-muted-foreground" />
                            <p className="mt-3 text-sm text-muted-foreground">Inventory Value</p>
                            <h2 className="mt-1 text-2xl font-bold">৳ 42,80,000</h2>
                            <p className="mt-1 text-xs text-muted-foreground">Current stock valuation</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-5">
                            <AlertTriangle className="size-5 text-orange-500" />
                            <p className="mt-3 text-sm text-muted-foreground">Low Stock Items</p>
                            <h2 className="mt-1 text-2xl font-bold">24</h2>
                            <p className="mt-1 text-xs text-orange-600">Requires replenishment</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-5">
                            <Warehouse className="size-5 text-muted-foreground" />
                            <p className="mt-3 text-sm text-muted-foreground">Active Warehouses</p>
                            <h2 className="mt-1 text-2xl font-bold">3</h2>
                            <p className="mt-1 text-xs text-muted-foreground">Across 3 locations</p>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-4 xl:grid-cols-3">
                    <Card className="xl:col-span-2">
                        <CardHeader>
                            <CardTitle>Stock Movement</CardTitle>
                            <p className="text-sm text-muted-foreground">
                                Inbound and outbound inventory this week
                            </p>
                        </CardHeader>

                        <CardContent>
                            <div className="flex h-[250px] items-end justify-between gap-3">
                                {stockMovement.map((item) => (
                                    <div key={item.day} className="flex flex-1 flex-col items-center gap-2">
                                        <div className="flex h-[210px] w-full items-end justify-center gap-1">
                                            <div
                                                className="w-1/2 max-w-8 rounded-t-md bg-primary"
                                                style={{ height: `${item.inbound}%` }}
                                            />
                                            <div
                                                className="w-1/2 max-w-8 rounded-t-md bg-muted-foreground/40"
                                                style={{ height: `${item.outbound}%` }}
                                            />
                                        </div>
                                        <span className="text-xs text-muted-foreground">{item.day}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-4 flex gap-4 text-xs text-muted-foreground">
                                <span className="flex items-center gap-2">
                                    <ArrowDownToLine className="size-3 text-primary" /> Inbound
                                </span>
                                <span className="flex items-center gap-2">
                                    <ArrowUpFromLine className="size-3" /> Outbound
                                </span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Warehouse Capacity</CardTitle>
                            <p className="text-sm text-muted-foreground">
                                Storage utilization
                            </p>
                        </CardHeader>

                        <CardContent className="space-y-5">
                            {warehouses.map((warehouse) => (
                                <div key={warehouse.name}>
                                    <div className="flex justify-between gap-2 text-sm">
                                        <div>
                                            <p className="font-medium">{warehouse.name}</p>
                                            <p className="text-xs text-muted-foreground">{warehouse.location}</p>
                                        </div>
                                        <span className="font-medium">{warehouse.capacity}%</span>
                                    </div>
                                    <div className="mt-2 h-2 rounded-full bg-muted">
                                        <div
                                            className="h-full rounded-full bg-primary"
                                            style={{ width: `${warehouse.capacity}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle>Low Stock Alerts</CardTitle>
                            <p className="text-sm text-muted-foreground">
                                Products below their minimum stock level
                            </p>
                        </div>
                        <Button variant="outline" size="sm">View Inventory</Button>
                    </CardHeader>

                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                <tr className="border-b text-left text-muted-foreground">
                                    <th className="pb-3 font-medium">Product</th>
                                    <th className="pb-3 font-medium">SKU</th>
                                    <th className="pb-3 font-medium">Current Stock</th>
                                    <th className="pb-3 font-medium">Minimum Stock</th>
                                    <th className="pb-3 font-medium">Status</th>
                                    <th className="pb-3 text-right font-medium">Action</th>
                                </tr>
                                </thead>
                                <tbody>
                                {lowStockItems.map((item) => (
                                    <tr key={item.sku} className="border-b last:border-0">
                                        <td className="py-4 font-medium">{item.name}</td>
                                        <td className="py-4 text-muted-foreground">{item.sku}</td>
                                        <td className="py-4 text-red-500">{item.stock}</td>
                                        <td className="py-4">{item.minimum}</td>
                                        <td className="py-4">
                                            <Badge variant="destructive">Low Stock</Badge>
                                        </td>
                                        <td className="py-4 text-right">
                                            <Button size="sm" variant="outline">Restock</Button>
                                        </td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
