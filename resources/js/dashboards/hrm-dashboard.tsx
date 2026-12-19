
import { Head } from '@inertiajs/react';
import {
    Users,
    UserCheck,
    UserX,
    CalendarDays,
    Clock,
    Wallet,
    ArrowUpRight,
    ArrowDownRight,
    MoreHorizontal,
    Check,
    X,
} from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const stats = [
    {
        title: 'Total Employees',
        value: '248',
        description: '+12 this month',
        icon: Users,
        trend: 'up',
    },
    {
        title: 'Present Today',
        value: '216',
        description: '87.1% attendance',
        icon: UserCheck,
        trend: 'up',
    },
    {
        title: 'Absent Today',
        value: '18',
        description: '7.3% of employees',
        icon: UserX,
        trend: 'down',
    },
    {
        title: 'On Leave',
        value: '14',
        description: 'Approved leaves',
        icon: CalendarDays,
        trend: 'up',
    },
];

const attendance = [
    { day: 'Mon', present: 92, absent: 8 },
    { day: 'Tue', present: 86, absent: 14 },
    { day: 'Wed', present: 95, absent: 5 },
    { day: 'Thu', present: 88, absent: 12 },
    { day: 'Fri', present: 91, absent: 9 },
    { day: 'Sat', present: 72, absent: 28 },
    { day: 'Sun', present: 0, absent: 0 },
];

const leaveRequests = [
    { name: 'Rahim Ahmed', department: 'Engineering', type: 'Annual Leave', date: 'Dec 16 - Dec 18' },
    { name: 'Nusrat Jahan', department: 'HR', type: 'Sick Leave', date: 'Dec 15' },
    { name: 'Tanvir Hasan', department: 'Sales', type: 'Casual Leave', date: 'Dec 17 - Dec 19' },
];

const departments = [
    { name: 'Engineering', count: 82, percentage: 33 },
    { name: 'Sales & Marketing', count: 56, percentage: 23 },
    { name: 'Finance', count: 34, percentage: 14 },
    { name: 'Human Resources', count: 28, percentage: 11 },
    { name: 'Operations', count: 48, percentage: 19 },
];

export default function HrmDashboard() {
    return (
        <>
            <Head title="HRM Dashboard" />

            <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            HRM Dashboard
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Employee overview, attendance and workforce management.
                        </p>
                    </div>

                    <div className="flex gap-2">
                        <Button variant="outline">
                            <CalendarDays className="mr-2 size-4" />
                            December 2026
                        </Button>
                        <Button>
                            <Users className="mr-2 size-4" />
                            Add Employee
                        </Button>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {stats.map((stat) => {
                        const Icon = stat.icon;

                        return (
                            <Card key={stat.title}>
                                <CardContent className="p-5">
                                    <div className="flex items-center justify-between">
                                        <p className="text-sm font-medium text-muted-foreground">
                                            {stat.title}
                                        </p>
                                        <div className="rounded-lg bg-muted p-2">
                                            <Icon className="size-4" />
                                        </div>
                                    </div>

                                    <div className="mt-4">
                                        <h2 className="text-3xl font-bold">
                                            {stat.value}
                                        </h2>
                                        <p className="mt-1 text-xs text-muted-foreground">
                                            {stat.description}
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>

                {/* Attendance + Department */}
                <div className="grid gap-4 xl:grid-cols-3">
                    <Card className="xl:col-span-2">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle>Weekly Attendance</CardTitle>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    Employee attendance percentage
                                </p>
                            </div>
                            <Button variant="ghost" size="icon">
                                <MoreHorizontal className="size-4" />
                            </Button>
                        </CardHeader>

                        <CardContent>
                            <div className="flex h-[240px] items-end justify-between gap-3 pt-4">
                                {attendance.map((item) => (
                                    <div
                                        key={item.day}
                                        className="flex flex-1 flex-col items-center gap-2"
                                    >
                                        <div className="flex h-[200px] w-full max-w-12 items-end overflow-hidden rounded-md bg-muted">
                                            <div
                                                className="w-full rounded-md bg-primary transition-all"
                                                style={{
                                                    height: `${item.present}%`,
                                                }}
                                            />
                                        </div>
                                        <span className="text-xs text-muted-foreground">
                                            {item.day}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                                <span className="flex items-center gap-2">
                                    <span className="size-2 rounded-full bg-primary" />
                                    Present
                                </span>
                                <span className="flex items-center gap-2">
                                    <span className="size-2 rounded-full bg-muted" />
                                    Absent / Leave
                                </span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Department Overview</CardTitle>
                            <p className="text-sm text-muted-foreground">
                                Employees by department
                            </p>
                        </CardHeader>

                        <CardContent className="space-y-5">
                            {departments.map((department) => (
                                <div key={department.name}>
                                    <div className="mb-2 flex justify-between text-sm">
                                        <span>{department.name}</span>
                                        <span className="font-medium">
                                            {department.count}
                                        </span>
                                    </div>
                                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                                        <div
                                            className="h-full rounded-full bg-primary"
                                            style={{
                                                width: `${department.percentage}%`,
                                            }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>

                {/* Leave Requests + Payroll */}
                <div className="grid gap-4 xl:grid-cols-3">
                    <Card className="xl:col-span-2">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle>Pending Leave Requests</CardTitle>
                                <p className="text-sm text-muted-foreground">
                                    Requests waiting for approval
                                </p>
                            </div>
                            <Button variant="outline" size="sm">
                                View All
                            </Button>
                        </CardHeader>

                        <CardContent>
                            <div className="space-y-4">
                                {leaveRequests.map((request) => (
                                    <div
                                        key={request.name}
                                        className="flex flex-col justify-between gap-3 rounded-lg border p-4 sm:flex-row sm:items-center"
                                    >
                                        <div>
                                            <p className="font-medium">
                                                {request.name}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                {request.department} · {request.type}
                                            </p>
                                            <p className="mt-1 text-xs">
                                                {request.date}
                                            </p>
                                        </div>

                                        <div className="flex gap-2">
                                            <Button size="sm" variant="outline">
                                                <X className="mr-1 size-4" />
                                                Reject
                                            </Button>
                                            <Button size="sm">
                                                <Check className="mr-1 size-4" />
                                                Approve
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Payroll Overview</CardTitle>
                            <p className="text-sm text-muted-foreground">
                                December 2026
                            </p>
                        </CardHeader>

                        <CardContent className="space-y-5">
                            <div className="rounded-lg bg-muted p-4">
                                <p className="text-sm text-muted-foreground">
                                    Total Payroll
                                </p>
                                <h2 className="mt-2 text-2xl font-bold">
                                    ৳ 18,45,000
                                </h2>
                                <div className="mt-2 flex items-center gap-1 text-xs text-green-600">
                                    <ArrowUpRight className="size-3" />
                                    4.8% from last month
                                </div>
                            </div>

                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium">
                                        Payroll Status
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        December salary
                                    </p>
                                </div>
                                <Badge variant="outline">
                                    Processing
                                </Badge>
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">
                                        Employees Paid
                                    </span>
                                    <span>198 / 248</span>
                                </div>
                                <div className="h-2 rounded-full bg-muted">
                                    <div className="h-full w-[80%] rounded-full bg-primary" />
                                </div>
                            </div>

                            <Button className="w-full" variant="outline">
                                <Wallet className="mr-2 size-4" />
                                View Payroll
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}
