import { roles } from '@/constant';
import MaintenancePage from '@/pages/other/MaintenancePage';
import TransactionCompletePage from '@/pages/other/TransactionCompletePage';
import TransactionFailedPage from '@/pages/other/TransactionFailedPage';
import CashInPage from '@/pages/transactions/CashInPage';
import CashOutPage from '@/pages/transactions/CashOutPage';
import SendMoneyPage from '@/pages/transactions/SendMoneyPage';
import TopUpPage from '@/pages/transactions/TopUpPage';
import QrPayPage from '@/pages/walletApp/QrPayPage';
import ViewTransactionPage from '@/pages/walletApp/ViewTransactionPage';
import WalletDetailsPage from '@/pages/walletApp/WalletDetailsPage';
import WalletHomePage from '@/pages/walletApp/WalletHomePage';

import { CreditCard, Home, Plus, QrCode, Send, Wallet, Zap } from 'lucide-react';

export const walletNavItems = [
	{
		title: 'Home',
		icon: Home,
		url: '/app',
		component: WalletHomePage,
		requiredRoles: null,
	},
	{
		title: 'QR Pay',
		icon: QrCode,
		url: '/app/qr',
		component: QrPayPage,
		requiredRoles: null,
	},
	{
		title: 'Wallet',
		icon: Wallet,
		url: '/app/wallet',
		component: WalletDetailsPage,
		requiredRoles: null,
	},
];

export const walletQuickActions = [
	{
		id: 1,
		title: 'Send',
		url: '/app/send-money',
		component: SendMoneyPage,
		requiredRoles: [roles.personal, roles.agent],
		icon: Send,
		color: 'bg-blue-500',
		textColor: 'text-blue-600',
	},
	{
		id: 2,
		title: 'Cash Out',
		url: '/app/cash-out',
		requiredRoles: [roles.personal],
		component: CashOutPage,
		icon: CreditCard,
		color: 'bg-red-500',
		textColor: 'text-red-600',
	},
	{
		id: 3,
		title: 'Top Up',
		url: '/app/top-up',
		component: TopUpPage,
		requiredRoles: [roles.personal],
		icon: CreditCard,
		color: 'bg-purple-500',
		textColor: 'text-purple-600',
	},

	// agents
	{
		id: 4,
		title: 'Cash In',
		requiredRoles: [roles.agent],
		url: '/app/cash-in',
		component: CashInPage,

		icon: CreditCard,
		color: 'bg-orange-500',
		textColor: 'text-orange-600',
	},

	// under development
	{
		id: 5,
		title: 'Pay Bills',
		url: '/app/pay-bills',
		component: MaintenancePage,
		requiredRoles: [roles.personal, roles.agent],
		icon: Zap,
		color: 'bg-yellow-500',
		textColor: 'text-yellow-600',
	},
	{
		id: 6,
		title: 'Request',
		url: '/app/request-money',
		component: MaintenancePage,
		requiredRoles: [roles.personal],
		icon: Plus,
		color: 'bg-green-500',
		textColor: 'text-green-600',
	},
];

export const walletCommonRoutesItems = [
	{
		title: 'Transaction Complete',
		url: '/app/transaction-complete',
		component: TransactionCompletePage,
		requiredRoles: null,
	},
	{
		title: 'Transaction failed',
		url: '/app/transaction-failed',
		component: TransactionFailedPage,
		requiredRoles: null,
	},
	{
		title: 'Transaction failed',
		url: '/app/my-transactions',
		component: ViewTransactionPage,
		requiredRoles: null,
	},
];
