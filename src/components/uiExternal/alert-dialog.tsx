import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
	AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import type { ReactElement, ReactNode } from 'react';

interface IProps {
	children?: ReactNode; // if want to trigger this with a child button
	onConfirm?: () => void; // optional normal callback
	confirmResolver?: (value: boolean) => void; // promise resolver for async submit
	alertMessage?: ReactElement; // custom alert message as string
	open?: boolean; // component visibility state
	onOpenChange?: (open: boolean) => void; //component visibility state control
}

export default function AlertComponent({ children, alertMessage, onConfirm, confirmResolver, open, onOpenChange }: IProps) {
	return (
		<AlertDialog open={open} onOpenChange={onOpenChange}>
			{children && <AlertDialogTrigger asChild>{children}</AlertDialogTrigger>}

			<AlertDialogContent>
				<AlertDialogHeader>
					<AlertDialogTitle>Are you sure?</AlertDialogTitle>
					<AlertDialogDescription>
						{alertMessage ?? (
							<div>
								<span className='text-gray-600'>Take a moment to review the details provided to ensure you understand the implications.</span>
							</div>
						)}
					</AlertDialogDescription>
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogCancel onClick={() => confirmResolver?.(false)}>Cancel</AlertDialogCancel>
					<AlertDialogAction
						onClick={() => {
							onConfirm?.();
							confirmResolver?.(true);
							onOpenChange?.(false);
						}}>
						Okay
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}
