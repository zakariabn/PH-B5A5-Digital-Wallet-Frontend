import { walletQuickActions } from '@/routes/WalletAppRouteItems';
import type { IRouteItem, ISidebarItem, TRole } from '@/types';
import type { ComponentType } from 'react';
import { withAuth } from './withAuth';

export const generateRoutes = (sidebarItems: ISidebarItem[]) => {
	return sidebarItems.flatMap(section =>
		section.items.map(route => ({
			path: route.url,
			Component: route.component,
		}))
	);
};

const processProtectedWalletRoutes = (): IRouteItem[] => {
	return walletQuickActions.map(route => ({
		...route,
		component: withAuth(route.component as ComponentType, route.requiredRoles as TRole[]),
	}));
};
export const walletProtectedRoutes = processProtectedWalletRoutes();

export const generateSubRoutes = (subRouteItem: IRouteItem[]) => {
	return subRouteItem.map(route => ({
		path: route.url,
		Component: route.component,
	}));
};
