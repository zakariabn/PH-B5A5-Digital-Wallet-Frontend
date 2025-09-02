import { Button } from '@/components/ui/button';
import { AlertCircle } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router';

interface IProps {
	message?: string;
}

export default function TransactionFailedPage({ message }: IProps) {
	const navigate = useNavigate();
	const location = useLocation();
	const transactionFailedMessage = location.state?.message;

	return (
		<div className='overflow-y-auto pb-25 flex flex-col justify-center items-center flex-1 gap-1 min-h-screen'>
			<div className='flex flex-col justify-center items-center mb-4'>
				<AlertCircle color='red' />
				<h2 className='text-2xl text-center font-bold text-primary/80 flex items-center gap-3'>Transaction Failed</h2>
				<p className='text-md font-semibold  text-red-950/50'>
					{message ? message : transactionFailedMessage ? transactionFailedMessage : 'Please Retry after some time'}
				</p>
			</div>
			<Button variant='outline' className='px-8' onClick={() => navigate('/app')}>
				Go back Home
			</Button>
		</div>
	);
}
