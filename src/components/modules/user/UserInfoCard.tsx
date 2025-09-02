import { cn } from '@/lib/utils';
import type { IUserBase } from '@/types/user.types';
import { extractNameInitial } from '@/utils/formater';
import { formatDistanceToNowStrict } from 'date-fns';
import { Camera, CheckCircle, Clock, CrossIcon } from 'lucide-react';

interface IProps {
	userData: IUserBase;
	isEditing: boolean;
}

export default function UserInfoCard({ userData, isEditing }: IProps) {
	return (
		<div className='max-w-2xl mx-auto'>
			<div className='md:grid md:grid-cols-3 bg-white/70 backdrop-blur-sm border border-white/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 relative'>
				{/* Profile Image */}
				<div className='place-self-center mx-auto w-32 h-32 mb-10 md:mb-4'>
					<div className='w-32 h-32 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white text-5xl font-bold shadow-lg'>
						{extractNameInitial(userData.name)}
					</div>
					{isEditing && (
						<button className='absolute bottom-2 right-2 p-2 bg-white rounded-full shadow-lg border border-slate-200 hover:shadow-xl transition-all duration-300'>
							<Camera className='w-4 h-4 text-slate-600' />
						</button>
					)}
				</div>

				{/* user info */}
				<div className='col-span-2 md:relative text-center md:text-start'>
					<h2 className='text-2xl font-bold text-slate-800 mb-1'>Name: {userData.name}</h2>
					<h3 className='font-semibold text-slate-800 mb-3 '>Phone: {userData.phone}</h3>
					<p className='text-slate-600 mb-1'>Email: {userData?.email || 'Not Found'}</p>
					<p className='text-slate-500 text-sm mb-4'>Role: {userData.role}</p>

					{/* Join Date */}
					<div className='flex items-center justify-center gap-2 text-slate-600 text-sm'>
						<Clock className='w-4 h-4' />
						Account created{' '}
						{userData?.createdAt ? formatDistanceToNowStrict(new Date(userData?.createdAt as Date), { addSuffix: true }) : 'unknown time ago'}
					</div>

					{/* Status */}
					<div
						className={cn(
							'absolute top-0 right-0 inline-flex items-center gap-2  px-3 py-1  rounded-full text-sm font-medium mb-6',
							userData.status === 'ACTIVE' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-200 text-red-700'
						)}>
						{userData.status === 'ACTIVE' ? (
							<>
								<CheckCircle className='w-4 h-4 ' />
								{userData.status}`
							</>
						) : (
							<>
								<CrossIcon className='w-4 h-4 ' />
								{userData.status}`
							</>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}
