
import { Link, usePage } from '@inertiajs/react';

import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSub,
    SidebarMenuSubItem,
    SidebarMenuSubButton,
} from '@/components/ui/sidebar';

import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@/components/ui/collapsible';

import { ChevronRight } from 'lucide-react';

import { useCurrentUrl } from '@/hooks/use-current-url';

import {
    systemNavGroups,
    tenantNavGroups,
    type NavItem,
    type NavGroup,
} from '@/config/nav-menus';

export function NavMain() {
    const { isCurrentUrl } = useCurrentUrl();

    const { auth } = usePage<{
        auth: {
            user: unknown;
            type: string | null;
        };
    }>().props;

    // Select navigation based on user type
    const navGroups: NavGroup[] =
        auth.type === 'system'
            ? systemNavGroups
            : auth.type === 'tenant'
                ? tenantNavGroups
                : [];

    const isItemActive = (item: NavItem): boolean => {
        if (isCurrentUrl(item.href)) {
            return true;
        }

        return item.children?.some((child) =>
            isCurrentUrl(child.href),
        ) ?? false;
    };

    return (
        <>
            {navGroups.map((group) => (
                <SidebarGroup
                    key={group.title}
                    className="px-2 py-0"
                >
                    <SidebarGroupLabel className="mb-1 px-2 text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">
                        {group.title}
                    </SidebarGroupLabel>

                    <SidebarMenu>
                        {group.items.map((item) => {
                            const active = isItemActive(item);

                            // Items without submenus
                            if (!item.children?.length) {
                                return (
                                    <SidebarMenuItem key={item.title}>
                                        <SidebarMenuButton
                                            asChild
                                            isActive={active}
                                            tooltip={{
                                                children: item.title,
                                            }}
                                            className="transition-colors"
                                        >
                                            <Link
                                                href={item.href}
                                                prefetch
                                            >
                                                {item.icon && (
                                                    <item.icon className="size-4 shrink-0" />
                                                )}

                                                <span>
                                                    {item.title}
                                                </span>
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                );
                            }

                            // Items with nested submenus
                            return (
                                <Collapsible
                                    key={item.title}
                                    asChild
                                    defaultOpen={active}
                                    className="group/collapsible"
                                >
                                    <SidebarMenuItem>
                                        <CollapsibleTrigger asChild>
                                            <SidebarMenuButton
                                                isActive={active}
                                                tooltip={{
                                                    children: item.title,
                                                }}
                                                className="transition-colors"
                                            >
                                                {item.icon && (
                                                    <item.icon className="size-4 shrink-0" />
                                                )}

                                                <span>
                                                    {item.title}
                                                </span>

                                                <ChevronRight className="ml-auto size-4 shrink-0 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                                            </SidebarMenuButton>
                                        </CollapsibleTrigger>

                                        <CollapsibleContent>
                                            <SidebarMenuSub>
                                                {item.children.map(
                                                    (child) => {
                                                        const childActive =
                                                            isCurrentUrl(
                                                                child.href,
                                                            );

                                                        return (
                                                            <SidebarMenuSubItem
                                                                key={
                                                                    child.title
                                                                }
                                                            >
                                                                <SidebarMenuSubButton
                                                                    asChild
                                                                    isActive={
                                                                        childActive
                                                                    }
                                                                >
                                                                    <Link
                                                                        href={
                                                                            child.href
                                                                        }
                                                                        prefetch
                                                                    >
                                                                        <span>
                                                                            {
                                                                                child.title
                                                                            }
                                                                        </span>
                                                                    </Link>
                                                                </SidebarMenuSubButton>
                                                            </SidebarMenuSubItem>
                                                        );
                                                    },
                                                )}
                                            </SidebarMenuSub>
                                        </CollapsibleContent>
                                    </SidebarMenuItem>
                                </Collapsible>
                            );
                        })}
                    </SidebarMenu>
                </SidebarGroup>
            ))}
        </>
    );
}
