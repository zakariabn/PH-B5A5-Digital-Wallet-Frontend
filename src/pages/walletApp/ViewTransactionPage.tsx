import LoadingSpinner from '@/components/Loading';
import WalletPageHeader from '@/components/modules/walletApp/WalletPageHeader';
import { cn } from '@/lib/utils';

import { useGetTransactionsQuery } from '@/redux/features/transaction/transaction.api';
import { useUserInfoQuery } from '@/redux/features/user/user.api';
import { formatDistanceToNowStrict } from 'date-fns';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';

export default function ViewTransactionPage() {
	const { data: userData, isLoading: userIsLoading } = useUserInfoQuery(undefined);
	const { data: transactions, isLoading } = useGetTransactionsQuery(undefined);

	if (isLoading || userIsLoading) {
		return <LoadingSpinner />;
	}

	return (
		<div className='flex flex-col h-screen'>
			<WalletPageHeader />

			<div className='flex-1 px-6 pt-6 pb-20 overflow-y-auto'>
				{transactions && transactions.length > 0 ? (
					<div className='space-y-3  pb-24'>
						{/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
						{transactions.map((transaction: any) => {
							const isSender = userData?.wallet?._id === transaction?.senderWalletId;

							return (
								<div key={transaction._id} className='bg-white rounded-xl p-4 shadow-sm'>
									<div className='flex items-center justify-between'>
										<div className='flex items-center space-x-3'>
											<div className={cn('p-2 rounded-full', isSender ? 'bg-red-100' : 'bg-green-100')}>
												{isSender ? <ArrowDownLeft /> : <ArrowUpRight />}
											</div>
											<div>
												<p className='font-medium text-gray-800'>
													<span>{isSender ? 'Send' : 'Received'} </span>
												</p>
												<p className='text-xs font-normal text-primary/70 uppercase'>{transaction.type}</p>
												<p className='text-gray-500 text-2xs'>{formatDistanceToNowStrict(new Date(transaction.createdAt), { addSuffix: true })}</p>
												<p className='text-xs font-normal text-primary/70 uppercase'>TR-ID : {transaction._id}</p>
											</div>
										</div>
										<p className={cn('font-bold', isSender ? 'text-red-500' : 'text-green-500')}>
											{isSender ? `-Tk. ${transaction.amount}` : `+Tk. ${transaction.amount}`}
										</p>
									</div>
								</div>
							);
						})}
					</div>
				) : (
					<p className='text-center font-semibold my-6'>No Transaction Found</p>
				)}
			</div>
		</div>
	);
}
