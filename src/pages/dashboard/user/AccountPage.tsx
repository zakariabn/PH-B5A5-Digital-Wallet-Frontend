/* eslint-disable @typescript-eslint/no-unused-vars */
import { UserInfoUpdateForm } from '@/components/modules/user/UserInfoUpdateForm';

export default function AccountPage() {
	return (
		<div className='min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-6'>
			{/* Details Form */}
			<div className='max-w-4xl mx-auto'>
				<UserInfoUpdateForm />
			</div>
		</div>
	);
}
