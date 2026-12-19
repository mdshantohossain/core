import {
    Activity,
    Banknote,
    BarChart3,
    Bell,
    Boxes,
    Building2,
    CalendarCheck,
    CalendarOff,
    Calculator,
    CircleDollarSign,
    Clock,
    CreditCard,
    Database,
    Headset,
    History,
    LayoutDashboard,
    Layers,
    Package,
    Percent,
    Receipt,
    Server,
    Settings,
    ShieldCheck,
    ShoppingBag,
    ShoppingCart,
    Truck,
    UserCircle,
    UserCog,
    Users,
    Wallet,
    Warehouse,
    type LucideIcon, Pill, Stethoscope,
} from 'lucide-react';

export type NavItem = {
    title: string;
    href: string;
    icon?: LucideIcon;

    // Only root module item needs module slug
    module?: string;

    permission?: string;
    children?: NavItem[];
};

export type NavGroup = {
    title: string;
    items: NavItem[];
};

// ==========================================
// SYSTEM ADMINISTRATOR NAVIGATION
// ==========================================

export const systemNavGroups: NavGroup[] = [
    {
        title: 'Overview',
        items: [
            {
                title: 'Dashboard',
                href: '/admin/dashboard',
                icon: LayoutDashboard,
            },
        ],
    },

    {
        title: 'Tenant Management',
        items: [
            {
                title: 'Organizations',
                href: '/admin/organizations',
                icon: Building2,
                permission: 'organizations.view',
                children: [
                    { title: 'All Organizations', href: '/admin/organizations' },
                    { title: 'Create Organization', href: '/admin/organizations/create' },
                    { title: 'Active Organizations', href: '/admin/organizations/active' },
                    { title: 'Suspended Organizations', href: '/admin/organizations/suspended' },
                ],
            },
            {
                title: 'Subscriptions',
                href: '/admin/subscriptions',
                icon: CreditCard,
                permission: 'subscriptions.view',
                children: [
                    { title: 'All Subscriptions', href: '/admin/subscriptions' },
                    { title: 'Active Subscriptions', href: '/admin/subscriptions/active' },
                    { title: 'Expired Subscriptions', href: '/admin/subscriptions/expired' },
                    { title: 'Subscription History', href: '/admin/subscriptions/history' },
                ],
            },
            {
                title: 'Trial Management',
                href: '/admin/trials',
                icon: Clock,
                permission: 'trials.view',
                children: [
                    { title: 'All Trials', href: '/admin/trials' },
                    { title: 'Expiring Trials', href: '/admin/trials/expiring' },
                    { title: 'Expired Trials', href: '/admin/trials/expired' },
                ],
            },
        ],
    },

    {
        title: 'SaaS Configuration',
        items: [
            {
                title: 'Packages',
                href: '/admin/packages',
                icon: Package,
                permission: 'packages.view',
                children: [
                    { title: 'All Packages', href: '/admin/packages' },
                    { title: 'Package Features', href: '/admin/packages/features' },
                ],
            },
            {
                title: 'Modules',
                href: '/admin/modules',
                icon: Layers,
                permission: 'modules.view',
                children: [
                    { title: 'All Modules', href: '/admin/modules' },
                    { title: 'Module Categories', href: '/admin/modules/categories' },
                ],
            },
            {
                title: 'Billing & Payments',
                href: '/admin/billing',
                icon: Receipt,
                permission: 'billing.view',
                children: [
                    { title: 'Invoices', href: '/admin/billing/invoices' },
                    { title: 'Payments', href: '/admin/billing/payments' },
                    { title: 'Transactions', href: '/admin/billing/transactions' },
                    { title: 'Payment Gateways', href: '/admin/billing/gateways' },
                    { title: 'Refunds', href: '/admin/billing/refunds' },
                ],
            },
            {
                title: 'Discounts & Coupons',
                href: '/admin/discounts',
                icon: Percent,
                permission: 'discounts.view',
                children: [
                    { title: 'All Coupons', href: '/admin/discounts' },
                    { title: 'Create Coupon', href: '/admin/discounts/create' },
                ],
            },
        ],
    },

    {
        title: 'User & Access Management',
        items: [
            {
                title: 'Users',
                href: '/admin/users',
                icon: Users,
                permission: 'users.view',
                children: [
                    { title: 'All Users', href: '/admin/users' },
                    { title: 'Create User', href: '/admin/users/create' },
                ],
            },
            {
                title: 'Roles & Permissions',
                href: '/admin/roles',
                icon: ShieldCheck,
                permission: 'roles.view',
                children: [
                    { title: 'Roles', href: '/admin/roles' },
                    { title: 'Permissions', href: '/admin/permissions' },
                ],
            },
        ],
    },

    {
        title: 'Platform Management',
        items: [
            {
                title: 'System Settings',
                href: '/admin/settings',
                icon: Settings,
                permission: 'settings.view',
                children: [
                    { title: 'General Settings', href: '/admin/settings/general' },
                    { title: 'Email Settings', href: '/admin/settings/email' },
                    { title: 'Localization', href: '/admin/settings/localization' },
                    { title: 'Security Settings', href: '/admin/settings/security' },
                ],
            },
            { title: 'Activity Logs', href: '/admin/activity-logs', icon: Activity, permission: 'activity-logs.view' },
            { title: 'System Health', href: '/admin/system-health', icon: Server, permission: 'system-health.view' },
            { title: 'Backup Management', href: '/admin/backups', icon: Database, permission: 'backups.view' },
            { title: 'Notifications', href: '/admin/notifications', icon: Bell },
            { title: 'Support Tickets', href: '/admin/support', icon: Headset, permission: 'support.view' },
        ],
    },
];

// ==========================================
// TENANT NAVIGATION
// ==========================================

export const tenantNavGroups: NavGroup[] = [
    {
        title: 'Workspace',
        items: [
            {
                title: 'Dashboard',
                href: '/dashboard',
                icon: LayoutDashboard,
            },
        ],
    },

    // Package-based business modules
    {
        title: 'Business Modules',
        items: [
            {
                title: 'HRM',
                href: '/tenant/hrm',
                icon: UserCog,
                module: 'hrm',
                children: [
                    { title: 'Employees', href: '/tenant/hrm/employees' },
                    { title: 'Departments', href: '/tenant/hrm/departments' },
                    { title: 'Attendance', href: '/tenant/hrm/attendance' },
                    { title: 'Leave Management', href: '/tenant/hrm/leaves' },
                    { title: 'Payroll', href: '/tenant/hrm/payroll' },
                ],
            },
            {
                title: 'Patient Management',
                href: '/tenant/patients',
                icon: Stethoscope,
                module: 'patient-management',
                children: [
                    { title: 'Patients', href: '/tenant/patients' },
                    { title: 'Appointments', href: '/tenant/appointments' },
                    { title: 'Admissions', href: '/tenant/admissions' },
                    { title: 'Discharges', href: '/tenant/discharges' },
                ],
            },
            {
                title: 'Pharmacy',
                href: '/tenant/pharmacy',
                icon: Pill,
                module: 'pharmacy',
            },
        ],
    },

    // Always available Core features
    {
        title: 'Account & Administration',
        items: [
            {
                title: 'Subscription',
                href: '/tenant/subscription',
                icon: CreditCard,
                children: [
                    { title: 'Current Plan', href: '/tenant/subscription' },
                    { title: 'Available Plans', href: '/tenant/subscription/plans' },
                    { title: 'Subscription History', href: '/tenant/subscription/history' },
                ],
            },
            {
                title: 'Billing & Payments',
                href: '/tenant/billing',
                icon: Receipt,
                children: [
                    { title: 'Invoices', href: '/tenant/billing/invoices' },
                    { title: 'Payments', href: '/tenant/billing/payments' },
                    { title: 'Transactions', href: '/tenant/billing/transactions' },
                ],
            },
            {
                title: 'Users',
                href: '/tenant/users',
                icon: Users,
            },
            {
                title: 'Roles & Permissions',
                href: '/tenant/roles',
                icon: ShieldCheck,
            },
            {
                title: 'Settings',
                href: '/tenant/settings',
                icon: Settings,
                children: [
                    { title: 'General Settings', href: '/tenant/settings/general' },
                    { title: 'Organization Profile', href: '/tenant/settings/organization' },
                    { title: 'Enabled Modules', href: '/tenant/settings/modules' },
                ],
            },
            {
                title: 'Activity Logs',
                href: '/tenant/activity-logs',
                icon: History,
            },
        ],
    },
];

// ==========================================
// SIDEBAR FILTER (package + role দুটোই চেক করে)
// ==========================================

export function filterNav(
    groups: NavGroup[],
    enabledModules: string[],
    permissions: string[],
    isSuperAdmin = false,
): NavGroup[] {
    const canAccess = (
        item: NavItem,
        inheritedModule?: string,
    ): boolean => {
        if (isSuperAdmin) return true;

        const module = item.module ?? inheritedModule;

        const moduleAllowed =
            !module || enabledModules.includes(module);

        const permissionAllowed =
            !item.permission ||
            permissions.includes(item.permission);

        return moduleAllowed && permissionAllowed;
    };

    const filterItems = (
        items: NavItem[],
        inheritedModule?: string,
    ): NavItem[] => {
        return items.reduce<NavItem[]>((result, item) => {
            if (!canAccess(item, inheritedModule)) {
                return result;
            }

            const currentModule = item.module ?? inheritedModule;

            const children = item.children
                ? filterItems(item.children, currentModule)
                : undefined;

            // Parent has children, but user has no access to any child.
            if (item.children?.length && !children?.length) {
                return result;
            }

            result.push({
                ...item,
                children,
            });

            return result;
        }, []);
    };

    return groups
        .map((group) => ({
            ...group,
            items: filterItems(group.items),
        }))
        .filter((group) => group.items.length > 0);
}
