import LoadingSpinner from '@/components/Loading';
import {
	Sidebar,
	SidebarContent,
	SidebarGroup,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
} from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';
import { useUserInfoQuery } from '@/redux/features/user/user.api';
import type { IRouteItem } from '@/types';
import { getSidebarItems } from '@/utils/getSideBarItems';
import { TextQuote } from 'lucide-react';
import { Link, useLocation } from 'react-router';

export function DashboardSideNav() {
	const { data: userData, isLoading } = useUserInfoQuery(undefined);
	const location = useLocation();

	if (isLoading) {
		return <LoadingSpinner />;
	}

	const sideBarItems = getSidebarItems(userData.role) as IRouteItem[];

	return (
		<Sidebar>
			<SidebarContent>
				<SidebarGroup>
					<SidebarGroupLabel>Application</SidebarGroupLabel>
					<SidebarGroupContent>
						<SidebarMenu>
							{sideBarItems?.map(item => (
								<SidebarMenuItem key={item.title}>
									<SidebarMenuButton asChild>
										<Link to={item.url} className={cn('text-lg font-semibold', location.pathname === item.url && 'bg-primary/20 font-bold')}>
											{item?.icon && <item.icon />}
											<span>{item.title}</span>
										</Link>
									</SidebarMenuButton>
								</SidebarMenuItem>
							))}

							<SidebarMenuItem>
								<SidebarMenuButton asChild>
									<Link to={'/'} className='text-lg font-semibold'>
										<TextQuote />
										<span>Home</span>
									</Link>
								</SidebarMenuButton>
							</SidebarMenuItem>
						</SidebarMenu>
					</SidebarGroupContent>
				</SidebarGroup>
			</SidebarContent>
		</Sidebar>
	);
}
