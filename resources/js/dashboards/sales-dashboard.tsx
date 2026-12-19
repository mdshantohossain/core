
import { Head } from '@inertiajs/react';
import {
    ShoppingCart,
    DollarSign,
    Users,
    FileText,
    TrendingUp,
    ArrowUpRight,
    ArrowDownRight,
} from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const salesTrend = [
    { month: 'Jul', amount: 45 },
    { month: 'Aug', amount: 60 },
    { month: 'Sep', amount: 52 },
    { month: 'Oct', amount: 78 },
    { month: 'Nov', amount: 68 },
    { month: 'Dec', amount: 95 },
];

const pipeline = [
    { stage: 'Leads', count: 240, width: 100 },
    { stage: 'Qualified', count: 156, width: 65 },
    { stage: 'Proposal', count: 92, width: 38 },
    { stage: 'Negotiation', count: 48, width: 20 },
    { stage: 'Won', count: 32, width: 13 },
];

const customers = [
    { name: 'ABC Corporation', orders: 42, revenue: '৳ 4,80,000' },
    { name: 'Tech Solutions Ltd.', orders: 35, revenue: '৳ 3,25,000' },
    { name: 'Global Traders', orders: 28, revenue: '৳ 2,90,000' },
    { name: 'Smart Electronics', orders: 21, revenue: '৳ 2,15,000' },
];

const orders = [
    { id: 'SO-1024', customer: 'ABC Corporation', date: 'Dec 14, 2026', amount: '৳ 45,000', status: 'Confirmed' },
    { id: 'SO-1023', customer: 'Tech Solutions Ltd.', date: 'Dec 14, 2026', amount: '৳ 32,500', status: 'Pending' },
    { id: 'SO-1022', customer: 'Global Traders', date: 'Dec 13, 2026', amount: '৳ 28,000', status: 'Delivered' },
    { id: 'SO-1021', customer: 'Smart Electronics', date: 'Dec 13, 2026', amount: '৳ 19,500', status: 'Cancelled' },
];

export default function SalesDashboard() {
    return (
        <>
            <Head title="Sales Dashboard" />

            <div className="space-y-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Sales Dashboard</h1>
                        <p className="text-sm text-muted-foreground">
                            Revenue performance, sales pipeline and customer activity.
                        </p>
                    </div>

                    <div className="flex gap-2">
                        <Button variant="outline">This Month</Button>
                        <Button>
                            <ShoppingCart className="mr-2 size-4" />
                            Create Sales Order
                        </Button>
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <Card>
                        <CardContent className="p-5">
                            <DollarSign className="size-5 text-muted-foreground" />
                            <p className="mt-3 text-sm text-muted-foreground">Total Sales</p>
                            <h2 className="mt-1 text-2xl font-bold">৳ 18,45,000</h2>
                            <p className="mt-1 flex items-center gap-1 text-xs text-green-600">
                                <ArrowUpRight className="size-3" /> +18.2% vs last month
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-5">
                            <ShoppingCart className="size-5 text-muted-foreground" />
                            <p className="mt-3 text-sm text-muted-foreground">Total Orders</p>
                            <h2 className="mt-1 text-2xl font-bold">486</h2>
                            <p className="mt-1 text-xs text-green-600">+42 new orders</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-5">
                            <FileText className="size-5 text-muted-foreground" />
                            <p className="mt-3 text-sm text-muted-foreground">Pending Invoices</p>
                            <h2 className="mt-1 text-2xl font-bold">৳ 3,25,000</h2>
                            <p className="mt-1 text-xs text-orange-600">18 invoices awaiting payment</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-5">
                            <Users className="size-5 text-muted-foreground" />
                            <p className="mt-3 text-sm text-muted-foreground">Active Customers</p>
                            <h2 className="mt-1 text-2xl font-bold">324</h2>
                            <p className="mt-1 text-xs text-green-600">+24 this month</p>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-4 xl:grid-cols-3">
                    <Card className="xl:col-span-2">
                        <CardHeader>
                            <CardTitle>Revenue Trend</CardTitle>
                            <p className="text-sm text-muted-foreground">
                                Monthly sales revenue
                            </p>
                        </CardHeader>

                        <CardContent>
                            <div className="flex h-[250px] items-end justify-between gap-4">
                                {salesTrend.map((item) => (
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
                            <CardTitle>Sales Pipeline</CardTitle>
                            <p className="text-sm text-muted-foreground">
                                Lead conversion stages
                            </p>
                        </CardHeader>

                        <CardContent className="space-y-5">
                            {pipeline.map((stage) => (
                                <div key={stage.stage}>
                                    <div className="mb-2 flex justify-between text-sm">
                                        <span>{stage.stage}</span>
                                        <span className="font-medium">{stage.count}</span>
                                    </div>
                                    <div className="h-2 rounded-full bg-muted">
                                        <div
                                            className="h-full rounded-full bg-primary"
                                            style={{ width: `${stage.width}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                            <div className="rounded-lg bg-muted p-3">
                                <p className="text-xs text-muted-foreground">Lead Conversion</p>
                                <p className="mt-1 text-xl font-bold">13.3%</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-4 xl:grid-cols-3">
                    <Card className="xl:col-span-2">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle>Recent Sales Orders</CardTitle>
                                <p className="text-sm text-muted-foreground">Latest customer orders</p>
                            </div>
                            <Button variant="outline" size="sm">View Orders</Button>
                        </CardHeader>

                        <CardContent>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead>
                                    <tr className="border-b text-left text-muted-foreground">
                                        <th className="pb-3 font-medium">Order</th>
                                        <th className="pb-3 font-medium">Customer</th>
                                        <th className="pb-3 font-medium">Date</th>
                                        <th className="pb-3 font-medium">Amount</th>
                                        <th className="pb-3 font-medium">Status</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    {orders.map((order) => (
                                        <tr key={order.id} className="border-b last:border-0">
                                            <td className="py-4 font-medium">{order.id}</td>
                                            <td className="py-4">{order.customer}</td>
                                            <td className="py-4 text-muted-foreground">{order.date}</td>
                                            <td className="py-4 font-medium">{order.amount}</td>
                                            <td className="py-4">
                                                <Badge variant={
                                                    order.status === 'Delivered' ? 'default' :
                                                        order.status === 'Cancelled' ? 'destructive' : 'secondary'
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

                    <Card>
                        <CardHeader>
                            <CardTitle>Top Customers</CardTitle>
                            <p className="text-sm text-muted-foreground">
                                Highest revenue customers
                            </p>
                        </CardHeader>

                        <CardContent className="space-y-4">
                            {customers.map((customer, index) => (
                                <div key={customer.name} className="flex items-start gap-3">
                                    <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold">
                                        {index + 1}
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm font-medium">{customer.name}</p>
                                        <p className="text-xs text-muted-foreground">
                                            {customer.orders} orders
                                        </p>
                                    </div>
                                    <span className="text-sm font-medium">{customer.revenue}</span>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}
