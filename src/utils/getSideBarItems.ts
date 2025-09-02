import { roles } from '@/constant';
import { adminDashBoardItems } from '@/routes/adminDashboardItems';
import { userDashBoardItems } from '@/routes/userDashboardItems';

import type { TRole } from '@/types';

export const getSidebarItems = (userRole: TRole) => {
	switch (userRole) {
		case roles.personal:
			return [...userDashBoardItems];
		case roles.agent:
			return [...userDashBoardItems];
		case roles.admin:
			return [...adminDashBoardItems, ...userDashBoardItems];
		default:
			return [];
	}
};
