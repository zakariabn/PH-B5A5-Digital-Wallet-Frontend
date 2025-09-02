import AdminOverviewPage from '@/pages/dashboard/admin/AdminOverviewPage';
import AdminViewTransactionPage from '@/pages/dashboard/admin/AdminViewTransactionPage';
import ManageAgentPage from '@/pages/dashboard/admin/ManageAgentPage';
import ManageUserPage from '@/pages/dashboard/admin/ManageUserPage';
import { ChartNoAxesCombined, ListTodo, ShieldUser, Ticket } from 'lucide-react';

export const adminDashBoardItems = [
	{
		title: 'Overview',
		icon: ChartNoAxesCombined,
		url: '/dashboard/admin/overview',
		component: AdminOverviewPage,
		requiredRoles: null,
	},
	{
		title: 'Manage Users',
		icon: ShieldUser,
		url: '/dashboard/admin/manage-user',
		component: ManageUserPage,
		requiredRoles: null,
	},
	{
		title: 'Manage Agent',
		icon: ListTodo,
		url: '/dashboard/admin/manage-agent',
		component: ManageAgentPage,
		requiredRoles: null,
	},
	{
		title: 'View Transactions',
		icon: Ticket,
		url: '/dashboard/admin/view-transactions',
		component: AdminViewTransactionPage,
		requiredRoles: null,
	},
];
