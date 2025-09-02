import { cn } from '@/lib/utils';
import { walletNavItems } from '@/routes/WalletAppRouteItems';
import { Link, useLocation } from 'react-router';

export default function WalletAppNavigation() {
	const location = useLocation();

	if (!walletNavItems || !(walletNavItems.length > 0)) {
		console.error('Navigation item not found');
		throw new Error('Nav items not found');
	}

	return (
		<nav className='absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4'>
			<div className='flex justify-around overflow-x-auto scroll-smooth scrollbar-hide'>
				{walletNavItems.map((tab, index) => (
					<Link
						key={index}
						to={tab.url}
						className={cn(
							'flex flex-col items-center space-y-1 py-1 min-w-fit px-2 transition-colors duration-200 text-primary/50',
							location.pathname === tab.url && 'text-indigo-600'
						)}>
						<tab.icon size={20} />
						<span className='text-xs font-medium whitespace-nowrap'>{tab.title}</span>
					</Link>
				))}
			</div>
		</nav>
	);
}
