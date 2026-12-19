
import { Head } from '@inertiajs/react';
import {
    ShoppingBag,
    Truck,
    ClipboardList,
    CreditCard,
    Clock,
    CheckCircle2,
    AlertCircle,
} from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const purchaseSpending = [
    { month: 'Jul', amount: 45 },
    { month: 'Aug', amount: 58 },
    { month: 'Sep', amount: 48 },
    { month: 'Oct', amount: 75 },
    { month: 'Nov', amount: 64 },
    { month: 'Dec', amount: 88 },
];

const purchaseOrders = [
    { id: 'PO-2041', supplier: 'Global Electronics', date: 'Dec 14, 2026', amount: '৳ 2,40,000', delivery: 'Dec 18', status: 'Ordered' },
    { id: 'PO-2040', supplier: 'Tech Components BD', date: 'Dec 13, 2026', amount: '৳ 1,85,000', delivery: 'Dec 16', status: 'In Transit' },
    { id: 'PO-2039', supplier: 'Office Supplies Ltd.', date: 'Dec 12, 2026', amount: '৳ 45,000', delivery: 'Dec 15', status: 'Overdue' },
    { id: 'PO-2038', supplier: 'Smart Distribution', date: 'Dec 11, 2026', amount: '৳ 92,000', delivery: 'Dec 14', status: 'Received' },
];

const suppliers = [
    { name: 'Global Electronics', orders: 48, amount: '৳ 8,40,000', rating: 'Excellent' },
    { name: 'Tech Components BD', orders: 35, amount: '৳ 6,25,000', rating: 'Good' },
    { name: 'Office Supplies Ltd.', orders: 28, amount: '৳ 3,40,000', rating: 'Average' },
];

export default function PurchaseDashboard() {
    return (
        <>
            <Head title="Purchase Dashboard" />

            <div className="space-y-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Purchase Dashboard
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Procurement, supplier activity and purchase order management.
                        </p>
                    </div>

                    <div className="flex gap-2">
                        <Button variant="outline">
                            <Truck className="mr-2 size-4" />
                            Receive Goods
                        </Button>
                        <Button>
                            <ShoppingBag className="mr-2 size-4" />
                            Create Purchase Order
                        </Button>
                    </div>
                </div>

                {/* Purchase KPI */}
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <Card>
                        <CardContent className="p-5">
                            <ShoppingBag className="size-5 text-muted-foreground" />
                            <p className="mt-3 text-sm text-muted-foreground">Total Purchases</p>
                            <h2 className="mt-1 text-2xl font-bold">৳ 12,80,000</h2>
                            <p className="mt-1 text-xs text-green-600">+9.4% this month</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-5">
                            <ClipboardList className="size-5 text-muted-foreground" />
                            <p className="mt-3 text-sm text-muted-foreground">Purchase Orders</p>
                            <h2 className="mt-1 text-2xl font-bold">86</h2>
                            <p className="mt-1 text-xs text-muted-foreground">24 awaiting processing</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-5">
                            <Truck className="size-5 text-muted-foreground" />
                            <p className="mt-3 text-sm text-muted-foreground">Pending Deliveries</p>
                            <h2 className="mt-1 text-2xl font-bold">18</h2>
                            <p className="mt-1 text-xs text-orange-600">3 overdue deliveries</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-5">
                            <CreditCard className="size-5 text-muted-foreground" />
                            <p className="mt-3 text-sm text-muted-foreground">Supplier Payables</p>
                            <h2 className="mt-1 text-2xl font-bold">৳ 5,45,000</h2>
                            <p className="mt-1 text-xs text-red-500">12 payments due</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Spending + Procurement status */}
                <div className="grid gap-4 xl:grid-cols-3">
                    <Card className="xl:col-span-2">
                        <CardHeader>
                            <CardTitle>Purchase Spending</CardTitle>
                            <p className="text-sm text-muted-foreground">
                                Monthly procurement spending
                            </p>
                        </CardHeader>

                        <CardContent>
                            <div className="flex h-[250px] items-end justify-between gap-4">
                                {purchaseSpending.map((item) => (
                                    <div key={item.month} className="flex flex-1 flex-col items-center gap-2">
                                        <div className="flex h-[210px] w-full items-end">
                                            <div
                                                className="w-full rounded-t-md bg-primary"
                                                style={{ height: `${item.amount}%` }}
                                            />
                                        </div>
                                        <span className="text-xs text-muted-foreground">{item.month}</span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Procurement Status</CardTitle>
                            <p className="text-sm text-muted-foreground">
                                Purchase order breakdown
                            </p>
                        </CardHeader>

                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between rounded-lg border p-3">
                                <div className="flex items-center gap-3">
                                    <Clock className="size-4 text-orange-500" />
                                    <span className="text-sm">Pending Approval</span>
                                </div>
                                <span className="font-semibold">12</span>
                            </div>

                            <div className="flex items-center justify-between rounded-lg border p-3">
                                <div className="flex items-center gap-3">
                                    <Truck className="size-4 text-blue-500" />
                                    <span className="text-sm">In Transit</span>
                                </div>
                                <span className="font-semibold">18</span>
                            </div>

                            <div className="flex items-center justify-between rounded-lg border p-3">
                                <div className="flex items-center gap-3">
                                    <CheckCircle2 className="size-4 text-green-600" />
                                    <span className="text-sm">Received</span>
                                </div>
                                <span className="font-semibold">42</span>
                            </div>

                            <div className="flex items-center justify-between rounded-lg border p-3">
                                <div className="flex items-center gap-3">
                                    <AlertCircle className="size-4 text-red-500" />
                                    <span className="text-sm">Overdue</span>
                                </div>
                                <span className="font-semibold">3</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Purchase Orders */}
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle>Recent Purchase Orders</CardTitle>
                            <p className="text-sm text-muted-foreground">
                                Track recent supplier orders and delivery status
                            </p>
                        </div>
                        <Button variant="outline" size="sm">
                            View All Orders
                        </Button>
                    </CardHeader>

                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                <tr className="border-b text-left text-muted-foreground">
                                    <th className="pb-3 font-medium">PO Number</th>
                                    <th className="pb-3 font-medium">Supplier</th>
                                    <th className="pb-3 font-medium">Order Date</th>
                                    <th className="pb-3 font-medium">Amount</th>
                                    <th className="pb-3 font-medium">Expected Delivery</th>
                                    <th className="pb-3 font-medium">Status</th>
                                </tr>
                                </thead>

                                <tbody>
                                {purchaseOrders.map((order) => (
                                    <tr key={order.id} className="border-b last:border-0">
                                        <td className="py-4 font-medium">{order.id}</td>
                                        <td className="py-4">{order.supplier}</td>
                                        <td className="py-4 text-muted-foreground">{order.date}</td>
                                        <td className="py-4 font-medium">{order.amount}</td>
                                        <td className="py-4">{order.delivery}</td>
                                        <td className="py-4">
                                            <Badge variant={
                                                order.status === 'Received' ? 'default' :
                                                    order.status === 'Overdue' ? 'destructive' :
                                                        'secondary'
                                            }>
                                                {order.status}
                                            </Badge>
                                        </td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>

                {/* Supplier Performance */}
                <Card>
                    <CardHeader>
                        <CardTitle>Supplier Performance</CardTitle>
                        <p className="text-sm text-muted-foreground">
                            Supplier procurement summary
                        </p>
                    </CardHeader>

                    <CardContent>
                        <div className="grid gap-4 md:grid-cols-3">
                            {suppliers.map((supplier) => (
                                <div key={supplier.name} className="rounded-lg border p-4">
                                    <p className="font-semibold">{supplier.name}</p>
                                    <p className="mt-2 text-sm text-muted-foreground">
                                        {supplier.orders} purchase orders
                                    </p>
                                    <h3 className="mt-3 text-xl font-bold">{supplier.amount}</h3>
                                    <div className="mt-3">
                                        <Badge variant="outline">{supplier.rating} Performance</Badge>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
