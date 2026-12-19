
import {usePage} from "@inertiajs/react";
import AdminDashboard from "@/dashboards/admin-dashboard";
import TenantDashboard from "@/dashboards/tenant-dashboard";
import {dashboard} from "@/routes";


export default function Dashboard() {

    const { auth } = usePage<{
        auth: {
            user: unknown;
            type: string | null;
        };
    }>().props;

   return auth.type === 'system' ?
        <AdminDashboard /> :
        <TenantDashboard />


}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};

