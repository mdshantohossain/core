
import { Head } from '@inertiajs/react';
import { dashboard } from '@/routes';

import {
    Building2,
    Users,
    CreditCard,
    TrendingUp,
    TrendingDown,
    MoreHorizontal,
    Plus,
    ArrowUpRight,
    ArrowRight,
    CalendarClock,
    CheckCircle2,
    Clock3,
    Package,
    Activity,
    Search,
    Filter,
    Layers3,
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
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';

// --------------------
// Dashboard Data
// --------------------

const stats = [
    {
        title: 'Total Organizations',
        value: '1,284',
        change: '+12.8%',
        description: 'Compared to last month',
        icon: Building2,
        trend: 'up',
        color: 'text-blue-600',
        bg: 'bg-blue-100 dark:bg-blue-950',
    },
    {
        title: 'Active Tenants',
        value: '1,096',
        change: '+8.2%',
        description: 'Currently active tenants',
        icon: Users,
        trend: 'up',
        color: 'text-emerald-600',
        bg: 'bg-emerald-100 dark:bg-emerald-950',
    },
    {
        title: 'Monthly Revenue',
        value: '৳ 2,48,500',
        change: '+15.3%',
        description: 'Compared to last month',
        icon: CreditCard,
        trend: 'up',
        color: 'text-violet-600',
        bg: 'bg-violet-100 dark:bg-violet-950',
    },
    {
        title: 'Trial Organizations',
        value: '142',
        change: '-3.4%',
        description: 'Currently on free trial',
        icon: Clock3,
        trend: 'down',
        color: 'text-amber-600',
        bg: 'bg-amber-100 dark:bg-amber-950',
    },
];

const tenants = [
    {
        name: 'Acme Corporation',
        email: 'admin@acme.com',
        plan: 'Enterprise',
        status: 'Active',
        joined: 'Dec 12, 2026',
        initials: 'AC',
        color: 'bg-blue-100 text-blue-700',
    },
    {
        name: 'GreenTech Solutions',
        email: 'hello@greentech.com',
        plan: 'Professional',
        status: 'Active',
        joined: 'Dec 11, 2026',
        initials: 'GT',
        color: 'bg-emerald-100 text-emerald-700',
    },
    {
        name: 'Nova Trading Ltd.',
        email: 'admin@novatrading.com',
        plan: 'Starter',
        status: 'Trial',
        joined: 'Dec 10, 2026',
        initials: 'NT',
        color: 'bg-violet-100 text-violet-700',
    },
    {
        name: 'Bright Industries',
        email: 'info@bright.com',
        plan: 'Professional',
        status: 'Active',
        joined: 'Dec 09, 2026',
        initials: 'BI',
        color: 'bg-orange-100 text-orange-700',
    },
    {
        name: 'Skyline Enterprise',
        email: 'contact@skyline.com',
        plan: 'Starter',
        status: 'Suspended',
        joined: 'Dec 08, 2026',
        initials: 'SE',
        color: 'bg-pink-100 text-pink-700',
    },
];

const planDistribution = [
    {
        name: 'Enterprise',
        count: 186,
        percentage: 17,
        color: 'bg-violet-500',
    },
    {
        name: 'Professional',
        count: 420,
        percentage: 38,
        color: 'bg-blue-500',
    },
    {
        name: 'Starter',
        count: 490,
        percentage: 45,
        color: 'bg-emerald-500',
    },
];

const monthlyGrowth = [
    { month: 'Jul', value: 35 },
    { month: 'Aug', value: 48 },
    { month: 'Sep', value: 42 },
    { month: 'Oct', value: 62 },
    { month: 'Nov', value: 75 },
    { month: 'Dec', value: 90 },
];

// --------------------
// Dashboard Component
// --------------------

export default function Dashboard() {
    return (
        <>
            <Head title="Dashboard" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                {/* Header */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Dashboard Overview
                        </h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Monitor your ERP SaaS platform and manage organizations.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <Button variant="outline" className="gap-2">
                            <Package className="size-4" />
                            Manage Packages
                        </Button>

                        <Button className="gap-2">
                            <Plus className="size-4" />
                            Create Organization
                        </Button>
                    </div>
                </div>

                {/* Statistics */}
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {stats.map((stat) => {
                        const Icon = stat.icon;
                        const TrendIcon =
                            stat.trend === 'up' ? TrendingUp : TrendingDown;

                        return (
                            <Card key={stat.title} className="rounded-xl">
                                <CardContent className="p-5">
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-muted-foreground">
                                                {stat.title}
                                            </p>

                                            <h3 className="mt-2 text-2xl font-bold tracking-tight">
                                                {stat.value}
                                            </h3>
                                        </div>

                                        <div
                                            className={`rounded-lg p-3 ${stat.bg}`}
                                        >
                                            <Icon
                                                className={`size-5 ${stat.color}`}
                                            />
                                        </div>
                                    </div>

                                    <div className="mt-4 flex items-center gap-2">
                                        <span
                                            className={`inline-flex items-center gap-1 text-xs font-medium ${
                                                stat.trend === 'up'
                                                    ? 'text-emerald-600'
                                                    : 'text-rose-600'
                                            }`}
                                        >
                                            <TrendIcon className="size-3.5" />
                                            {stat.change}
                                        </span>

                                        <span className="text-xs text-muted-foreground">
                                            {stat.description}
                                        </span>
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>

                {/* Charts */}
                <div className="grid gap-4 xl:grid-cols-3">
                    {/* Tenant Growth */}
                    <Card className="xl:col-span-2">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle>Tenant Growth</CardTitle>
                                <CardDescription>
                                    New organizations registered over time
                                </CardDescription>
                            </div>

                            <Button variant="ghost" size="icon">
                                <MoreHorizontal className="size-4" />
                            </Button>
                        </CardHeader>

                        <CardContent>
                            <div className="mb-6 flex items-center gap-3">
                                <h2 className="text-3xl font-bold">
                                    1,284
                                </h2>

                                <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
                                    <TrendingUp className="mr-1 size-3" />
                                    +12.8%
                                </Badge>
                            </div>

                            <div className="flex h-56 items-end justify-between gap-3 border-b border-border pb-2">
                                {monthlyGrowth.map((item) => (
                                    <div
                                        key={item.month}
                                        className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                                    >
                                        <div
                                            className="w-full max-w-12 rounded-t-md bg-primary/80 transition-all hover:bg-primary"
                                            style={{
                                                height: `${item.value}%`,
                                            }}
                                        />

                                        <span className="text-xs text-muted-foreground">
                                            {item.month}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <p className="mt-4 text-xs text-muted-foreground">
                                Monthly organization registrations
                            </p>
                        </CardContent>
                    </Card>

                    {/* Subscription Distribution */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Subscription Plans</CardTitle>
                            <CardDescription>
                                Active tenant distribution by package
                            </CardDescription>
                        </CardHeader>

                        <CardContent>
                            <div className="mb-6">
                                <h2 className="text-3xl font-bold">
                                    1,096
                                </h2>
                                <p className="text-sm text-muted-foreground">
                                    Active subscriptions
                                </p>
                            </div>

                            <div className="flex h-3 overflow-hidden rounded-full">
                                {planDistribution.map((plan) => (
                                    <div
                                        key={plan.name}
                                        className={plan.color}
                                        style={{
                                            width: `${plan.percentage}%`,
                                        }}
                                    />
                                ))}
                            </div>

                            <div className="mt-6 space-y-5">
                                {planDistribution.map((plan) => (
                                    <div key={plan.name}>
                                        <div className="mb-2 flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <div
                                                    className={`size-2.5 rounded-full ${plan.color}`}
                                                />

                                                <span className="text-sm font-medium">
                                                    {plan.name}
                                                </span>
                                            </div>

                                            <span className="text-sm font-semibold">
                                                {plan.count}
                                            </span>
                                        </div>

                                        <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                                            <div
                                                className={`h-full rounded-full ${plan.color}`}
                                                style={{
                                                    width: `${plan.percentage}%`,
                                                }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <Button
                                variant="outline"
                                className="mt-6 w-full gap-2"
                            >
                                View All Packages
                                <ArrowRight className="size-4" />
                            </Button>
                        </CardContent>
                    </Card>
                </div>

                {/* Recent Organizations & Trial Expiry */}
                <div className="grid gap-4 xl:grid-cols-3">
                    {/* Recent Organizations */}
                    <Card className="xl:col-span-2">
                        <CardHeader>
                            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                                <div>
                                    <CardTitle>
                                        Recent Organizations
                                    </CardTitle>

                                    <CardDescription>
                                        Latest registered tenant organizations
                                    </CardDescription>
                                </div>

                                <div className="flex gap-2">
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="gap-2"
                                    >
                                        <Search className="size-4" />
                                        Search
                                    </Button>

                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="gap-2"
                                    >
                                        <Filter className="size-4" />
                                        Filter
                                    </Button>
                                </div>
                            </div>
                        </CardHeader>

                        <CardContent>
                            <div className="overflow-x-auto">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>
                                                Organization
                                            </TableHead>
                                            <TableHead>Plan</TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead>Joined</TableHead>
                                            <TableHead className="text-right">
                                                Action
                                            </TableHead>
                                        </TableRow>
                                    </TableHeader>

                                    <TableBody>
                                        {tenants.map((tenant) => (
                                            <TableRow key={tenant.name}>
                                                <TableCell>
                                                    <div className="flex items-center gap-3">
                                                        <div
                                                            className={`flex size-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${tenant.color}`}
                                                        >
                                                            {tenant.initials}
                                                        </div>

                                                        <div className="min-w-0">
                                                            <p className="font-medium">
                                                                {tenant.name}
                                                            </p>

                                                            <p className="truncate text-xs text-muted-foreground">
                                                                {tenant.email}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </TableCell>

                                                <TableCell>
                                                    <Badge variant="outline">
                                                        {tenant.plan}
                                                    </Badge>
                                                </TableCell>

                                                <TableCell>
                                                    <Badge
                                                        variant="outline"
                                                        className={
                                                            tenant.status ===
                                                            'Active'
                                                                ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                                                                : tenant.status ===
                                                                'Trial'
                                                                    ? 'border-amber-200 bg-amber-50 text-amber-700'
                                                                    : 'border-rose-200 bg-rose-50 text-rose-700'
                                                        }
                                                    >
                                                        {tenant.status}
                                                    </Badge>
                                                </TableCell>

                                                <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                                                    {tenant.joined}
                                                </TableCell>

                                                <TableCell className="text-right">
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                    >
                                                        <MoreHorizontal className="size-4" />
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>

                            <Button
                                variant="ghost"
                                className="mt-4 w-full gap-2"
                            >
                                View All Organizations
                                <ArrowUpRight className="size-4" />
                            </Button>
                        </CardContent>
                    </Card>

                    {/* Trial Expiring Soon */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle>Trial Expiring Soon</CardTitle>
                                    <CardDescription>
                                        Organizations requiring attention
                                    </CardDescription>
                                </div>

                                <CalendarClock className="size-5 text-amber-600" />
                            </div>
                        </CardHeader>

                        <CardContent className="space-y-4">
                            {[
                                {
                                    name: 'Nova Trading Ltd.',
                                    days: '2 days left',
                                    progress: 85,
                                    initials: 'NT',
                                },
                                {
                                    name: 'Alpha Corporation',
                                    days: '3 days left',
                                    progress: 70,
                                    initials: 'AC',
                                },
                                {
                                    name: 'Delta Business',
                                    days: '5 days left',
                                    progress: 50,
                                    initials: 'DB',
                                },
                            ].map((trial) => (
                                <div
                                    key={trial.name}
                                    className="rounded-lg border p-3"
                                >
                                    <div className="flex items-center justify-between gap-3">
                                        <div className="flex items-center gap-2">
                                            <div className="flex size-8 items-center justify-center rounded-md bg-muted text-xs font-semibold">
                                                {trial.initials}
                                            </div>

                                            <div>
                                                <p className="text-sm font-medium">
                                                    {trial.name}
                                                </p>

                                                <p className="text-xs text-amber-600">
                                                    {trial.days}
                                                </p>
                                            </div>
                                        </div>

                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="size-8"
                                        >
                                            <ArrowUpRight className="size-4" />
                                        </Button>
                                    </div>

                                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
                                        <div
                                            className="h-full rounded-full bg-amber-500"
                                            style={{
                                                width: `${trial.progress}%`,
                                            }}
                                        />
                                    </div>
                                </div>
                            ))}

                            <Button variant="outline" className="w-full gap-2">
                                Manage Trials
                                <ArrowRight className="size-4" />
                            </Button>
                        </CardContent>
                    </Card>
                </div>

                {/* Platform Activity */}
                <Card>
                    <CardHeader>
                        <CardTitle>Platform Overview</CardTitle>
                        <CardDescription>
                            Current operational status of the SaaS platform
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            <div className="flex items-center gap-3 rounded-lg border p-4">
                                <div className="rounded-lg bg-emerald-100 p-2 dark:bg-emerald-950">
                                    <CheckCircle2 className="size-5 text-emerald-600" />
                                </div>

                                <div>
                                    <p className="text-sm text-muted-foreground">
                                        Platform Status
                                    </p>
                                    <p className="font-semibold text-emerald-600">
                                        Operational
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 rounded-lg border p-4">
                                <div className="rounded-lg bg-blue-100 p-2 dark:bg-blue-950">
                                    <Layers3 className="size-5 text-blue-600" />
                                </div>

                                <div>
                                    <p className="text-sm text-muted-foreground">
                                        Total Modules
                                    </p>
                                    <p className="font-semibold">12 Modules</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 rounded-lg border p-4">
                                <div className="rounded-lg bg-violet-100 p-2 dark:bg-violet-950">
                                    <Activity className="size-5 text-violet-600" />
                                </div>

                                <div>
                                    <p className="text-sm text-muted-foreground">
                                        Active Sessions
                                    </p>
                                    <p className="font-semibold">248 Users</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 rounded-lg border p-4">
                                <div className="rounded-lg bg-amber-100 p-2 dark:bg-amber-950">
                                    <Clock3 className="size-5 text-amber-600" />
                                </div>

                                <div>
                                    <p className="text-sm text-muted-foreground">
                                        Pending Payments
                                    </p>
                                    <p className="font-semibold">18 Invoices</p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
