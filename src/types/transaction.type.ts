/* eslint-disable @typescript-eslint/no-explicit-any */
import type { transactionType } from '@/constant';
import type { TRole } from '.';

export type TTransactionType = (typeof transactionType)[keyof typeof transactionType];

export interface ITransaction {
	_id?: string;
	senderWalletId?: string;
	receiverWalletId?: string;
	amount: number;
	type: TTransactionType;
	senderRole?: TRole;
	failReason?: string;
	rechargeNumber?: string;
	createdAt?: Date;
	updatedAt?: Date;
}
