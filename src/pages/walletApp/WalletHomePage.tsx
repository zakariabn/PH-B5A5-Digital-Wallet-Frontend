import WalletAppQuickAction from '@/components/layout/walletAppNavigation/WalletAppQuickAction';
import RecentTransaction from '@/components/modules/Transactions/RecentTransaction';
import WalletHeader from '@/components/modules/walletApp/WalletHeader';

export default function WalletHomePage() {
	return (
		<>
			<WalletHeader />
			<section className='flex-1 bg-gray-50 px-6 pt-6 overflow-y-auto scroll-smooth'>
				<WalletAppQuickAction />
				<RecentTransaction />
			</section>
		</>
	);
}
