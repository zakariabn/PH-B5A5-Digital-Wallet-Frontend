import type { ITransaction } from '@/types/transaction.type';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';

interface IProps {
	userWallet: string;
	transaction: ITransaction;
}

export default function TransactionIcon({ userWallet, transaction }: IProps) {
	const isSender = userWallet === transaction.senderWalletId;

	// Decide icon + color based on direction
	const menu = isSender
		? { icon: ArrowDownLeft, bgColor: 'bg-red-100' } // money going out
		: { icon: ArrowUpRight, bgColor: 'bg-green-100' }; // money coming in

	const Icon = menu.icon;

	return (
		<div className={`p-2 ${menu.bgColor} rounded-full`}>
			<Icon size={20} className='text-black' />
		</div>
	);
}
