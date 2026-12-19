
import { Head } from '@inertiajs/react';

import {
    Building2,
    Users,
    Wallet,
    TrendingUp,
    TrendingDown,
    Package,
    ShoppingCart,
    ShoppingBag,
    AlertTriangle,
    CalendarDays,
    ArrowUpRight,
    ArrowRight,
} from 'lucide-react';

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from '@/components/ui/card';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const stats = [
    {
        title: 'Total Revenue',
        value: '৳ 8,45,000',
        change: '+12.5%',
        icon: TrendingUp,
        color: 'text-emerald-600',
        description: 'vs last month',
    },
    {
        title: 'Total Expenses',
        value: '৳ 3,20,000',
        change: '+4.2%',
        icon: TrendingDown,
        color: 'text-rose-600',
        description: 'vs last month',
    },
    {
        title: 'Net Profit',
        value: '৳ 5,25,000',
        change: '+18.4%',
        icon: Wallet,
        color: 'text-blue-600',
        description: 'vs last month',
    },
    {
        title: 'Employees',
        value: '124',
        change: '+8',
        icon: Users,
        color: 'text-violet-600',
        description: 'this month',
    },
    {
        title: 'Total Products',
        value: '2,450',
        change: '+24',
        icon: Package,
        color: 'text-amber-600',
        description: 'new products',
    },
    {
        title: 'Low Stock Items',
        value: '18',
        change: 'Needs attention',
        icon: AlertTriangle,
        color: 'text-orange-600',
        description: 'inventory alerts',
    },
];

const recentSales = [
    {
        invoice: 'INV-2026-001',
        customer: 'ABC Corporation',
        amount: '৳ 45,000',
        status: 'Paid',
    },
    {
        invoice: 'INV-2026-002',
        customer: 'XYZ Enterprise',
        amount: '৳ 32,500',
        status: 'Pending',
    },
    {
        invoice: 'INV-2026-003',
        customer: 'Nova Trading',
        amount: '৳ 78,000',
        status: 'Paid',
    },
    {
        invoice: 'INV-2026-004',
        customer: 'GreenTech Ltd.',
        amount: '৳ 21,000',
        status: 'Overdue',
    },
];

export default function TenantDashboard() {
    return (
        <>
            <Head title="Organization Dashboard" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                {/* Header */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Organization Overview
                        </h1>

                        <p className="mt-1 text-sm text-muted-foreground">
                            Monitor your business performance and operations.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <Button variant="outline" className="gap-2">
                            <ShoppingBag className="size-4" />
                            New Purchase
                        </Button>

                        <Button className="gap-2">
                            <ShoppingCart className="size-4" />
                            Create Sale
                        </Button>
                    </div>
                </div>

                {/* KPI Stats */}
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {stats.map((stat) => {
                        const Icon = stat.icon;

                        return (
                            <Card key={stat.title}>
                                <CardContent className="p-5">
                                    <div className="flex items-center justify-between">
                                        <p className="text-sm font-medium text-muted-foreground">
                                            {stat.title}
                                        </p>

                                        <Icon className={`size-5 ${stat.color}`} />
                                    </div>

                                    <h2 className="mt-3 text-2xl font-bold">
                                        {stat.value}
                                    </h2>

                                    <div className="mt-2 flex items-center gap-2">
                                        <Badge variant="secondary">
                                            {stat.change}
                                        </Badge>

                                        <span className="text-xs text-muted-foreground">
                                            {stat.description}
                                        </span>
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>

                {/* Business Analytics */}
                <div className="grid gap-4 xl:grid-cols-3">
                    <Card className="xl:col-span-2">
                        <CardHeader>
                            <CardTitle>Revenue Overview</CardTitle>
                            <CardDescription>
                                Monthly business revenue and expenses
                            </CardDescription>
                        </CardHeader>

                        <CardContent>
                            <div className="flex h-64 items-end justify-between gap-3 border-b pb-3">
                                {[
                                    { month: 'Jan', revenue: 45, expense: 25 },
                                    { month: 'Feb', revenue: 60, expense: 35 },
                                    { month: 'Mar', revenue: 52, expense: 30 },
                                    { month: 'Apr', revenue: 72, expense: 40 },
                                    { month: 'May', revenue: 85, expense: 48 },
                                    { month: 'Jun', revenue: 95, expense: 50 },
                                ].map((item) => (
                                    <div
                                        key={item.month}
                                        className="flex h-full flex-1 items-end justify-center gap-1"
                                    >
                                        <div
                                            className="w-4 rounded-t bg-primary/80"
                                            style={{
                                                height: `${item.revenue}%`,
                                            }}
                                        />

                                        <div
                                            className="w-4 rounded-t bg-muted-foreground/30"
                                            style={{
                                                height: `${item.expense}%`,
                                            }}
                                        />
                                    </div>
                                ))}
                            </div>

                            <div className="mt-4 flex justify-center gap-6">
                                <div className="flex items-center gap-2 text-sm">
                                    <span className="size-2.5 rounded-full bg-primary" />
                                    Revenue
                                </div>

                                <div className="flex items-center gap-2 text-sm">
                                    <span className="size-2.5 rounded-full bg-muted-foreground/30" />
                                    Expenses
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Quick Overview</CardTitle>
                            <CardDescription>
                                Operational summary
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-4">
                            {[
                                {
                                    title: 'Pending Sales',
                                    value: '24',
                                    icon: ShoppingCart,
                                },
                                {
                                    title: 'Pending Purchases',
                                    value: '12',
                                    icon: ShoppingBag,
                                },
                                {
                                    title: 'Low Stock Products',
                                    value: '18',
                                    icon: AlertTriangle,
                                },
                                {
                                    title: 'Total Branches',
                                    value: '4',
                                    icon: Building2,
                                },
                            ].map((item) => {
                                const Icon = item.icon;

                                return (
                                    <div
                                        key={item.title}
                                        className="flex items-center justify-between rounded-lg border p-3"
                                    >
                                        <div className="flex items-center gap-3">
                                            <Icon className="size-4 text-muted-foreground" />

                                            <span className="text-sm font-medium">
                                                {item.title}
                                            </span>
                                        </div>

                                        <span className="font-semibold">
                                            {item.value}
                                        </span>
                                    </div>
                                );
                            })}
                        </CardContent>
                    </Card>
                </div>

                {/* Recent Sales */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <div>
                                <CardTitle>Recent Sales</CardTitle>
                                <CardDescription>
                                    Latest sales invoices
                                </CardDescription>
                            </div>

                            <Button variant="outline" className="gap-2">
                                View All
                                <ArrowRight className="size-4" />
                            </Button>
                        </div>
                    </CardHeader>

                    <CardContent>
                        <div className="space-y-3">
                            {recentSales.map((sale) => (
                                <div
                                    key={sale.invoice}
                                    className="flex flex-col justify-between gap-3 rounded-lg border p-4 sm:flex-row sm:items-center"
                                >
                                    <div>
                                        <p className="font-medium">
                                            {sale.invoice}
                                        </p>

                                        <p className="text-sm text-muted-foreground">
                                            {sale.customer}
                                        </p>
                                    </div>

                                    <div className="flex items-center justify-between gap-4 sm:justify-end">
                                        <p className="font-semibold">
                                            {sale.amount}
                                        </p>

                                        <Badge
                                            variant="outline"
                                            className={
                                                sale.status === 'Paid'
                                                    ? 'border-emerald-200 text-emerald-600'
                                                    : sale.status === 'Pending'
                                                        ? 'border-amber-200 text-amber-600'
                                                        : 'border-rose-200 text-rose-600'
                                            }
                                        >
                                            {sale.status}
                                        </Badge>

                                        <Button
                                            variant="ghost"
                                            size="icon"
                                        >
                                            <ArrowUpRight className="size-4" />
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Upcoming Events */}
                <Card>
                    <CardHeader>
                        <CardTitle>Upcoming Events</CardTitle>
                        <CardDescription>
                            Organization activities and reminders
                        </CardDescription>
                    </CardHeader>

                    <CardContent className="grid gap-4 sm:grid-cols-3">
                        {[
                            {
                                title: 'Salary Processing',
                                date: 'Dec 25, 2026',
                                type: 'HRM',
                            },
                            {
                                title: 'Monthly Financial Closing',
                                date: 'Dec 30, 2026',
                                type: 'Accounting',
                            },
                            {
                                title: 'Inventory Stock Audit',
                                date: 'Dec 28, 2026',
                                type: 'Inventory',
                            },
                        ].map((event) => (
                            <div
                                key={event.title}
                                className="rounded-lg border p-4"
                            >
                                <Badge variant="secondary">
                                    {event.type}
                                </Badge>

                                <h3 className="mt-3 font-semibold">
                                    {event.title}
                                </h3>

                                <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                                    <CalendarDays className="size-4" />
                                    {event.date}
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
