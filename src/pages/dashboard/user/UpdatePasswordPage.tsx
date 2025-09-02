import PasswordUpdateForm from '@/components/modules/user/PasswordUpdateForm';
import { Shield } from 'lucide-react';

export default function UpdatePasswordPage() {
	return (
		<div className='min-h-screen p-6 flex flex-col justify-center items-center'>
			<div className='grid grid-cols-1 2xl:grid-cols-5 gap-4 content-center items-center max-w-7xl mx-auto'>
				{/* header section */}
				<div className='col-span-2'>
					{/* Header */}
					<div className='mb-8'>
						<div className='flex items-center gap-4 mb-4'>
							<div>
								<h1 className='text-3xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent'>Update Password</h1>
								<p className='text-slate-600 mt-1'>Keep your account secure with a strong password</p>
							</div>
						</div>
					</div>

					{/* Security Tips Card */}
					<div className='bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-200 rounded-2xl p-6 mb-8'>
						<div className='flex items-start gap-4'>
							<div className='p-2 bg-indigo-100 rounded-xl'>
								<Shield className='w-6 h-6 text-indigo-600' />
							</div>
							<div>
								<h3 className='text-lg font-semibold text-slate-800 mb-2'>Security Best Practices</h3>
								<ul className='text-slate-600 text-sm space-y-1'>
									<li>• Use a unique password that you don't use elsewhere</li>
									<li>• Make it at least 8 characters long with mixed case, numbers, and symbols</li>
									<li>• Avoid using personal information like names or birthdays</li>
									<li>• Consider using a password manager for better security</li>
								</ul>
							</div>
						</div>
					</div>
				</div>

				{/* Password Update Form */}
				<PasswordUpdateForm />
			</div>
		</div>
	);
}
