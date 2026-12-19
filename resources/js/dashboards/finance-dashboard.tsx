
import { Head } from '@inertiajs/react';
import {
    ArrowDownLeft,
    ArrowUpRight,
    Wallet,
    Landmark,
    Receipt,
    CircleDollarSign,
    MoreHorizontal,
} from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const transactions = [
    { id: 'TRX-1021', name: 'Office Rent', category: 'Expense', date: 'Dec 14, 2026', amount: '-৳ 45,000', status: 'Posted' },
    { id: 'TRX-1022', name: 'Client Payment', category: 'Income', date: 'Dec 14, 2026', amount: '+৳ 1,20,000', status: 'Posted' },
    { id: 'TRX-1023', name: 'Internet Bill', category: 'Expense', date: 'Dec 13, 2026', amount: '-৳ 8,500', status: 'Pending' },
    { id: 'TRX-1024', name: 'Product Sale', category: 'Income', date: 'Dec 13, 2026', amount: '+৳ 72,000', status: 'Posted' },
];

const cashFlow = [
    { month: 'Jul', income: 70, expense: 42 },
    { month: 'Aug', income: 82, expense: 55 },
    { month: 'Sep', income: 65, expense: 48 },
    { month: 'Oct', income: 90, expense: 58 },
    { month: 'Nov', income: 78, expense: 50 },
    { month: 'Dec', income: 96, expense: 62 },
];

export default function AccountingDashboard() {
    return (
        <>
            <Head title="Accounting & Finance" />

            <div className="space-y-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Accounting & Finance
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Financial position, cash flow and accounting activity.
                        </p>
                    </div>

                    <div className="flex gap-2">
                        <Button variant="outline">This Month</Button>
                        <Button>
                            <Receipt className="mr-2 size-4" />
                            New Journal Entry
                        </Button>
                    </div>
                </div>

                {/* Financial KPI */}
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <Card>
                        <CardContent className="p-5">
                            <div className="flex justify-between">
                                <p className="text-sm text-muted-foreground">Total Revenue</p>
                                <ArrowUpRight className="size-4 text-green-600" />
                            </div>
                            <h2 className="mt-3 text-2xl font-bold">৳ 24,80,000</h2>
                            <p className="mt-1 text-xs text-green-600">+12.5% vs last month</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-5">
                            <div className="flex justify-between">
                                <p className="text-sm text-muted-foreground">Total Expenses</p>
                                <ArrowDownLeft className="size-4 text-red-500" />
                            </div>
                            <h2 className="mt-3 text-2xl font-bold">৳ 16,20,000</h2>
                            <p className="mt-1 text-xs text-muted-foreground">Operating expenses</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-5">
                            <div className="flex justify-between">
                                <p className="text-sm text-muted-foreground">Net Profit</p>
                                <CircleDollarSign className="size-4 text-primary" />
                            </div>
                            <h2 className="mt-3 text-2xl font-bold">৳ 8,60,000</h2>
                            <p className="mt-1 text-xs text-green-600">34.7% profit margin</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-5">
                            <div className="flex justify-between">
                                <p className="text-sm text-muted-foreground">Cash & Bank</p>
                                <Landmark className="size-4" />
                            </div>
                            <h2 className="mt-3 text-2xl font-bold">৳ 12,45,000</h2>
                            <p className="mt-1 text-xs text-muted-foreground">Across 3 accounts</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Cash flow */}
                <div className="grid gap-4 xl:grid-cols-3">
                    <Card className="xl:col-span-2">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle>Income vs Expenses</CardTitle>
                                <p className="text-sm text-muted-foreground">
                                    Monthly financial performance
                                </p>
                            </div>
                            <Button size="icon" variant="ghost">
                                <MoreHorizontal className="size-4" />
                            </Button>
                        </CardHeader>

                        <CardContent>
                            <div className="flex h-[250px] items-end justify-between gap-4">
                                {cashFlow.map((item) => (
                                    <div key={item.month} className="flex flex-1 flex-col items-center gap-2">
                                        <div className="flex h-[210px] w-full items-end justify-center gap-1">
                                            <div
                                                className="w-1/2 max-w-8 rounded-t-md bg-primary"
                                                style={{ height: `${item.income}%` }}
                                            />
                                            <div
                                                className="w-1/2 max-w-8 rounded-t-md bg-muted-foreground/40"
                                                style={{ height: `${item.expense}%` }}
                                            />
                                        </div>
                                        <span className="text-xs text-muted-foreground">{item.month}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-4 flex gap-4 text-xs text-muted-foreground">
                                <span className="flex items-center gap-2">
                                    <span className="size-2 rounded-full bg-primary" /> Income
                                </span>
                                <span className="flex items-center gap-2">
                                    <span className="size-2 rounded-full bg-muted-foreground/40" /> Expenses
                                </span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Receivables & Payables</CardTitle>
                            <p className="text-sm text-muted-foreground">
                                Outstanding financial obligations
                            </p>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="rounded-lg border p-4">
                                <p className="text-sm text-muted-foreground">Accounts Receivable</p>
                                <h2 className="mt-2 text-2xl font-bold">৳ 4,80,000</h2>
                                <p className="mt-1 text-xs text-orange-600">12 overdue invoices</p>
                                <Button variant="link" className="px-0">View receivables</Button>
                            </div>

                            <div className="rounded-lg border p-4">
                                <p className="text-sm text-muted-foreground">Accounts Payable</p>
                                <h2 className="mt-2 text-2xl font-bold">৳ 3,25,000</h2>
                                <p className="mt-1 text-xs text-red-500">8 payments due</p>
                                <Button variant="link" className="px-0">View payables</Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Transactions */}
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle>Recent Transactions</CardTitle>
                            <p className="text-sm text-muted-foreground">
                                Latest ledger activity
                            </p>
                        </div>
                        <Button variant="outline" size="sm">View Ledger</Button>
                    </CardHeader>

                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                <tr className="border-b text-left text-muted-foreground">
                                    <th className="pb-3 font-medium">Reference</th>
                                    <th className="pb-3 font-medium">Description</th>
                                    <th className="pb-3 font-medium">Category</th>
                                    <th className="pb-3 font-medium">Date</th>
                                    <th className="pb-3 font-medium">Amount</th>
                                    <th className="pb-3 font-medium">Status</th>
                                </tr>
                                </thead>
                                <tbody>
                                {transactions.map((transaction) => (
                                    <tr key={transaction.id} className="border-b last:border-0">
                                        <td className="py-4 font-medium">{transaction.id}</td>
                                        <td className="py-4">{transaction.name}</td>
                                        <td className="py-4">{transaction.category}</td>
                                        <td className="py-4 text-muted-foreground">{transaction.date}</td>
                                        <td className={`py-4 font-medium ${transaction.amount.startsWith('+') ? 'text-green-600' : 'text-red-500'}`}>
                                            {transaction.amount}
                                        </td>
                                        <td className="py-4">
                                            <Badge variant={transaction.status === 'Posted' ? 'default' : 'secondary'}>
                                                {transaction.status}
                                            </Badge>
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
