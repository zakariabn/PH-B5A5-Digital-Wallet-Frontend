import { Form, FormControl, FormDescription, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';

import AlertComponent from '@/components/uiExternal/alert-dialog';
import { transactionType } from '@/constant';
import { cn } from '@/lib/utils';
import type { TTransactionType } from '@/types/transaction.type';
import { zodResolver } from '@hookform/resolvers/zod';
import { DollarSign, Phone, Send } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const transactionFormSchema = z.object({
	receiverPhone: z.string().regex(/^(?:\+?88)?01[3-9]\d{8}$/, 'Invalid phone number. Require a bangladeshi phone number'),
	amount: z
		.string()
		.regex(/^\d+$/, 'Must be a number')
		.refine(val => parseInt(val) > 0, 'Amount must be greater than 0'),
	transactionType: z.enum([...Object.values(transactionType)], {
		error: 'Invalid transaction type',
	}),
});

export type FormValuesExternalTransaction = z.infer<typeof transactionFormSchema>;

interface IProps {
	currentBalance: number; // Fixed typo: "currentBallance" -> "currentBalance"
	isLoading: boolean;
	transactionType: TTransactionType;
	onSubmit: (data: FormValuesExternalTransaction) => void;
}

const QUICK_AMOUNTS = ['100', '500', '1000', '2000'] as const;

export default function ExternalTransactionForm({ currentBalance, isLoading, transactionType, onSubmit }: IProps) {
	const [alertOpen, setAlertOpen] = useState(false);
	const [confirmResolve, setConfirmResolve] = useState<(value: boolean) => void>();

	const form = useForm<FormValuesExternalTransaction>({
		resolver: zodResolver(transactionFormSchema),
		defaultValues: {
			receiverPhone: '',
			amount: '',
			transactionType: transactionType,
		},
	});

	const { amount, receiverPhone } = form.watch();
	const amountNumber = useMemo(() => parseInt(amount) || 0, [amount]);

	// Balance validation
	const hasInsufficientBalance = useMemo(() => {
		return amountNumber > currentBalance;
	}, [amountNumber, currentBalance]);

	// Add balance validation effect
	useEffect(() => {
		if (hasInsufficientBalance && amount) {
			form.setError('amount', {
				type: 'manual',
				message: `Insufficient balance. Available: ${currentBalance} Tk`,
			});
		} else {
			form.clearErrors('amount');
		}
	}, [hasInsufficientBalance, amount, currentBalance, form]);

	const isButtonDisabled = useMemo(() => {
		return isLoading || !amount || amountNumber <= 0 || hasInsufficientBalance;
	}, [isLoading, amount, amountNumber, hasInsufficientBalance]);

	const confirmAlert = useCallback((): Promise<boolean> => {
		return new Promise(resolve => {
			setAlertOpen(true);
			setConfirmResolve(() => resolve);
		});
	}, []);

	const handleQuickAmount = useCallback(
		(quickAmount: string) => {
			form.setValue('amount', quickAmount);
			form.trigger('amount'); // Trigger validation
		},
		[form]
	);

	const handleSubmit = form.handleSubmit(async data => {
		try {
			const isConfirm = await confirmAlert();
			if (!isConfirm) return;
			onSubmit(data);
		} catch (error) {
			console.error('Transaction submission error:', error);
		}
	});

	return (
		<div className='space-y-4 relative z-10 p-5'>
			<Form {...form}>
				<form onSubmit={handleSubmit} className='space-y-8' id='transactionForm'>
					{/* Receiver section */}
					<div>
						<h3 className='text-lg font-semibold text-gray-800 mb-5'>{transactionType.toUpperCase()} TO</h3>

						<div className='bg-white rounded-xl p-4 shadow-sm'>
							<label className='block text-sm font-medium text-gray-700 mb-2'>
								<Phone size={16} className='inline mr-2' />
								Phone Number
							</label>

							<FormField
								control={form.control}
								name='receiverPhone'
								render={({ field }) => (
									<FormItem>
										<FormControl>
											<Input className='h-12' placeholder='01200-000000' {...field} />
										</FormControl>
										<FormDescription className='sr-only'>Receiver's phone number</FormDescription>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>
					</div>

					{/* Amount section */}
					<div>
						<div className='bg-white rounded-xl p-4 shadow-sm'>
							<label className='block text-sm font-medium text-gray-700 mb-2'>
								<DollarSign size={16} className='inline mr-2' />
								Amount
								<span className='text-xs text-gray-500 ml-2'>(Available: {currentBalance} Tk)</span>
							</label>

							<FormField
								control={form.control}
								name='amount'
								render={({ field }) => (
									<FormItem>
										<FormControl>
											<Input className='h-12' type='number' placeholder='0' min='1' max={currentBalance} {...field} />
										</FormControl>
										<FormDescription className='sr-only'>Transaction amount</FormDescription>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>

						{/* Quick Amount Buttons */}
						<div className='grid grid-cols-4 gap-2 mt-3'>
							{QUICK_AMOUNTS.map(quickAmount => {
								const quickAmountNumber = parseInt(quickAmount);
								const isDisabled = quickAmountNumber > currentBalance;

								return (
									<button
										type='button'
										key={quickAmount}
										onClick={() => handleQuickAmount(quickAmount)}
										disabled={isDisabled}
										className={cn(
											'py-2 px-3 rounded-lg text-sm font-medium transition-colors',
											isDisabled ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
										)}>
										{quickAmount}
									</button>
								);
							})}
						</div>
					</div>
				</form>
			</Form>

			{/* Submit Button */}
			<div className='bg-white px-6 py-4 rounded-b-3xl'>
				<button
					type='submit'
					form='transactionForm'
					disabled={isButtonDisabled}
					className={cn(
						'w-full py-4 rounded-xl font-semibold transition-all',
						isButtonDisabled
							? 'bg-gray-200 text-gray-400 cursor-not-allowed'
							: 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
					)}>
					<Send size={20} className='inline mr-2' />
					{isLoading ? 'Processing...' : `${transactionType.toUpperCase()} Tk. ${amount || '0.00'}`}
				</button>

				{/* Additional validation messages */}
				{hasInsufficientBalance && amount && (
					<p className='text-red-500 text-sm mt-2 text-center'>Insufficient balance. You have {currentBalance} Tk available.</p>
				)}
			</div>

			{/* Confirmation Alert */}
			<AlertComponent
				open={alertOpen}
				onOpenChange={setAlertOpen}
				confirmResolver={confirmResolve}
				alertMessage={
					<div className='space-y-2'>
						<p>
							You are about to <span className='font-semibold'>{transactionType}</span>
						</p>
						<div className='bg-gray-50 p-3 rounded-lg'>
							<div className='text-lg font-bold text-orange-600'>{amount} Tk</div>
							<div className='text-sm text-green-600'>{receiverPhone}</div>
						</div>
						<p className='text-sm text-gray-500'>Are you sure you want to proceed?</p>
					</div>
				}
			/>
		</div>
	);
}
