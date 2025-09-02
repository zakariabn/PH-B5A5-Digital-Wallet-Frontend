import LoadingSpinner from '@/components/Loading';
import type { FormValuesExternalTransaction } from '@/components/modules/Transactions/ExternalTransactionForm';
import ExternalTransactionForm from '@/components/modules/Transactions/ExternalTransactionForm';
import { transactionType } from '@/constant';

import { useTopUpMutation } from '@/redux/features/transaction/transaction.api';
import { useUserInfoQuery } from '@/redux/features/user/user.api';
import type { IErrorResponse } from '@/types';
import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { toast } from 'sonner';

export default function TopUpPage() {
	const [isLoading, setIsLoading] = useState(false);

	const { data: userData, isLoading: isUserLoading } = useUserInfoQuery(undefined);
	const [topUp] = useTopUpMutation();
	const navigate = useNavigate();

	if (isUserLoading) {
		return <LoadingSpinner />;
	}

	async function onSubmit(data: FormValuesExternalTransaction) {
		const transactionPayload = {
			senderWalletId: userData?.wallet?._id,
			rechargeNumber: data.receiverPhone,
			amount: Number(data.amount),
			type: data.transactionType,
		};

		console.log('transactionPayload', transactionPayload);

		setIsLoading(true);
		try {
			const result = await topUp(transactionPayload).unwrap();
			if (result.statusCode === 200) {
				navigate('/app/transaction-complete');
			}
		} catch (error: unknown) {
			const err = error as IErrorResponse;
			toast.error(err.data.message);

			navigate('/app/transaction-failed', {
				state: { from: 'topUpPage', message: err.data.message },
			});

			console.log('Error accrue white sending money', error);
		} finally {
			setIsLoading(false);
		}
	}

	return (
		<div>
			{/* sender header */}
			<div className='bg-gradient-to-r from-indigo-600 to-purple-600 px-6 pb-6'>
				<div className='flex items-center space-x-4 mb-4'>
					<Link to='/app' className='p-2 bg-secondary bg-opacity-20 rounded-full'>
						<ArrowLeft size={20} className='text-primary' />
					</Link>
					<h1 className='text-xl font-bold text-white'>TOP UP</h1>
				</div>

				{/* Balance Display */}
				<div className='bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-4'>
					<p className='text-primary text-sm'>Available Balance</p>
					<p className='text-2xl font-bold text-primary'>{userData?.wallet?.balance} tk</p>
				</div>
			</div>

			{/*  */}
			<ExternalTransactionForm
				currentBalance={userData?.wallet?.balance}
				isLoading={isLoading}
				transactionType={transactionType.topUp}
				onSubmit={onSubmit}
			/>
		</div>
	);
}
