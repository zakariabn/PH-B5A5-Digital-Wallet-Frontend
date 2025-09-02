import { Button } from '@/components/ui/button';
import { PartyPopper } from 'lucide-react';
import { useNavigate } from 'react-router';

export default function TransactionCompletePage() {
	const navigate = useNavigate();
	return (
		<div className='overflow-y-auto pb-25 flex flex-col justify-center items-center flex-1 gap-1 min-h-screen'>
			<div className='flex flex-col justify-center items-center mb-4'>
				<PartyPopper color='green' />
				<h2 className='text-2xl text-center font-bold text-primary/80 flex items-center gap-3'>Transaction Successful</h2>
				<p className='text-md font-semibold text-primary/60'>Thanks for using our service</p>
			</div>
			<Button variant='outline' className='px-8' onClick={() => navigate('/app')}>
				Go back Home
			</Button>
		</div>
	);
}
