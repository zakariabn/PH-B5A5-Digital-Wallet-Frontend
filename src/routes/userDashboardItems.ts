import AccountPage from '@/pages/dashboard/user/AccountPage';
import UpdatePasswordPage from '@/pages/dashboard/user/UpdatePasswordPage';
import { BookUser, Key } from 'lucide-react';

export const userDashBoardItems = [
	{
		title: 'Account',
		icon: BookUser,
		url: '/dashboard/user/account',
		component: AccountPage,
		requiredRoles: null,
	},
	{
		title: 'Update Password',
		icon: Key,
		url: '/dashboard/user/update-password',
		component: UpdatePasswordPage,
		requiredRoles: null,
	},
];

export const adminDashboardItems = [];
