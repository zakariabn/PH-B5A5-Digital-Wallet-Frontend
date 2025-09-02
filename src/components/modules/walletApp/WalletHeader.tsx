import Logo from '@/assets/icons/Logo';
import { useUserInfoQuery } from '@/redux/features/user/user.api';

import { ArrowUpRight, Bell, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';

export default function WalletHeader() {
	const [balanceVisible, setBalanceVisible] = useState(false);
	const { data: userData } = useUserInfoQuery(undefined);

	return (
		<div className='bg-gradient-to-r from-indigo-600 to-purple-600 px-6 pb-8'>
			<div className='flex justify-between items-center mb-6'>
				<div className='text-white'>
					<h1 className='text-2xl font-bold'>Good morning,</h1>
					<p className='text-indigo-100'>{userData?.name}</p>
				</div>

				<div className='flex space-x-3'>
					<button className='p-2 bg-accent bg-opacity-20 rounded-full'>
						<Bell size={20} className='text-primary' />
					</button>
					<Link className='p-2 bg-white bg-opacity-20 rounded-full' to='/'>
						<Logo className='h-5 w-5' />
					</Link>
				</div>
			</div>

			{/* Balance Card */}
			<div className='bg-accent bg-opacity-10 backdrop-blur-sm rounded-2xl p-6'>
				<div className='flex justify-between items-start mb-4'>
					<div>
						<p className='text-primary text-sm'>Total Balance</p>
						<div className='flex items-center space-x-2 mt-1'>
							<h2 className='text-3xl font-bold text-primary'>Tk. {balanceVisible && userData?.wallet ? userData?.wallet?.balance : '••••••'}</h2>
							<button onClick={() => setBalanceVisible(!balanceVisible)} className='p-1'>
								{balanceVisible ? <Eye size={18} className='text-primary' /> : <EyeOff size={18} className='text-primary' />}
							</button>
						</div>
					</div>
					<div className='flex items-center space-x-1 bg-green-400 bg-opacity-20 px-2 py-1 rounded-full'>
						<ArrowUpRight size={12} className='text-white' />
						<span className='text-white text-xs font-medium'>+2.5%</span>
					</div>
				</div>

				{/* <div className='flex space-x-4'>
          <div>
            <p className='text-primary text-xs'>Available</p>
            <p className='text-primary/80 font-semibold'>$11,200.00</p>
          </div>
          <div>
            <p className='text-primary text-xs'>Pending</p>
            <p className='text-primary/80 font-semibold'>$1,647.52</p>
          </div>
        </div> */}
			</div>
		</div>
	);
}
