import { cn } from '@/lib/utils';
import { useUserInfoQuery } from '@/redux/features/user/user.api';

import { BadgeCheck } from 'lucide-react';

export default function WalletDetailsPage() {
	const { data: userData } = useUserInfoQuery(undefined);
	const wallet = userData?.wallet;
	const commissionWallet = userData.commissionWallet;

	return (
		<div className='bg-accent bg-opacity-10 backdrop-blur-sm rounded-2xl p-6'>
			<div className=''>
				<h2 className='text-primary text-lg font-bold border-b-2 mb-5'>Wallets Info</h2>

				{/* all user personal wallet */}
				<div className=' bg-blue-200 rounded'>
					<h3 className='text-primary text-md font-bold border-b border-black'>Personal Wallet</h3>

					{/* single wallet box */}
					<div className={cn('flex flex-col space-x-2 mt-1 w-full relative p-1 rounded', wallet?.isFrozen && 'bg-destructive/5')}>
						{!wallet?.isDefault && <BadgeCheck color='green' className='absolute top-1 right-3' />}
						<p className='text-md  text-primary'>
							<span className='font-bold'>ID:</span> <span className='font-semibold'>{wallet?._id}</span>
						</p>

						<p className='text-md  text-primary'>
							<span className='font-bold'>Status:</span> <span className='font-semibold'>{wallet?.isFrozen ? 'Frozen' : 'Active'}</span>
						</p>
						<p className='text-md  text-primary'>
							<span className='font-bold'>Balance:</span>{' '}
							<span className='font-semibold'>TK. {wallet?.balance ? Math.round(wallet.balance) : 0}</span>
						</p>
					</div>
				</div>

				{/* section for agent user only */}
				{userData?.commissionWallet && (
					<div className=' bg-indigo-200 rounded mt-10'>
						<h3 className='text-primary text-md font-bold border-b border-black'>Commission Wallet</h3>

						{/* single wallet box */}
						<div
							className={cn('flex flex-col space-x-2 mt-1 w-full relative p-1 rounded', userData?.commissionWallet?.isFrozen && 'bg-destructive/5')}>
							{!userData?.commissionWallet?.isDefault && <BadgeCheck color='green' className='absolute top-1 right-3' />}
							<p className='text-md  text-primary'>
								<span className='font-bold'>ID:</span> <span className='font-semibold'>{userData?.commissionWallet?._id}</span>
							</p>

							<p className='text-md  text-primary'>
								<span className='font-bold'>Status:</span>{' '}
								<span className='font-semibold'>{userData?.commissionWallet?.isFrozen ? 'Frozen' : 'Active'}</span>
							</p>
							<p className='text-md  text-primary'>
								<span className='font-bold'>Balance:</span>{' '}
								<span className='font-semibold'>TK. {commissionWallet?.balance ? Math.round(commissionWallet.balance) : 0}</span>
							</p>
						</div>
					</div>
				)}
			</div>
		</div>
	);
}
