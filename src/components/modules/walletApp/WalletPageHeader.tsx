import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';

export default function WalletPageHeader() {
	return (
		<div className='bg-gradient-to-r from-indigo-600 to-purple-600 px-6 pb-6'>
			<div className='flex items-center space-x-4 mb-4'>
				<Link to='/app' className='p-2 bg-secondary bg-opacity-20 rounded-full'>
					<ArrowLeft size={20} className='text-primary' />
				</Link>
				<h1 className='text-xl font-bold text-white'>Send Money</h1>
			</div>

			{/* Balance Display */}
			<div className='bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-4'>
				<p className='text-primary text-sm'>Available Balance</p>
				<p className='text-2xl font-bold text-primary'>hello world tk</p>
			</div>
		</div>
	);
}
