import LoadingSpinner from '@/components/Loading';
import { useGetTransactionsQuery } from '@/redux/features/transaction/transaction.api';
import { formatDistanceToNowStrict } from 'date-fns';
import { ArrowDownLeft } from 'lucide-react';
import { Link } from 'react-router';

export default function RecentTransaction() {
	const { data: transactions, isLoading } = useGetTransactionsQuery(undefined);

	if (isLoading) {
		return <LoadingSpinner />;
	}

	// const iconMap = {
	// 	SEND: ArrowDownLeft,
	// 	CASH_IN: ArrowUpRight,
	// };

	return (
		<div className='mb-6'>
			<div className='flex justify-between items-center mb-4'>
				<h3 className='text-lg font-semibold text-gray-800'>Recent Transactions</h3>
				{transactions && transactions.length > 0 && (
					<Link to='/app/my-transactions' className='text-indigo-600 text-sm font-medium'>
						View All
					</Link>
				)}
			</div>
			{transactions && transactions.length > 0 ? (
				<div className='space-y-3 pb-24'>
					{/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
					{transactions.slice(0, 5).map((transaction: any) => (
						<div key={transaction._id} className='bg-white rounded-xl p-4 shadow-sm'>
							<div className='flex items-center justify-between'>
								<div className='flex items-center space-x-3'>
									<div className={`p-2 ${transaction.type === 'received' ? 'bg-green-100' : 'bg-red-100'} rounded-full`}>
										<ArrowDownLeft size={20} className='text-white' />
									</div>
									<div>
										<p className='font-medium text-gray-800'>{transaction.type}</p>
										<p className='text-gray-500 text-xs'>{formatDistanceToNowStrict(new Date(transaction.createdAt), { addSuffix: true })}</p>
									</div>
								</div>
								<p className={`font-bold ${transaction.color}`}>{transaction.amount}</p>
							</div>
						</div>
					))}
				</div>
			) : (
				<p className='text-center font-semibold my-6'>No Transaction Found</p>
			)}
		</div>
	);
}
