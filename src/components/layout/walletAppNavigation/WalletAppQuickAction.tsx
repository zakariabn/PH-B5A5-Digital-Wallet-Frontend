import { useUserInfoQuery } from '@/redux/features/user/user.api';
import { walletQuickActions } from '@/routes/WalletAppRouteItems';

import { getPermittedRouteItems } from '@/utils/getRouteItems';
import { Link } from 'react-router';

export default function WalletAppQuickAction() {
	const { data: userData } = useUserInfoQuery(undefined);
	const approvedRoute = getPermittedRouteItems(walletQuickActions, userData.role);

	if (!approvedRoute) {
		return (
			<div className='text-center my-4'>
				<p>Something went wrong</p>
				<p>Failed to generate quick action button</p>
			</div>
		);
	}

	return (
		<div className='mb-6'>
			<h3 className='text-lg font-semibold text-gray-800 mb-4'>Quick Actions</h3>

			{userData.role === 'AGENT' && !userData.isApproved ? (
				<div className='text-center '>
					<h3 className='font-bold text-xl'>Agent Approval Pending</h3>
					<p className='text-sm'>We are processing your application. Please wait or contact support for more information regarding this.</p>
				</div>
			) : (
				<div className='grid grid-cols-4 gap-4'>
					{/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
					{approvedRoute.map((action: any) => (
						<Link
							key={action.id}
							to={action.url}
							className='flex flex-col items-center p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow'>
							<div className={`${action.color} p-3 rounded-full mb-2`}>
								<action.icon size={20} className='text-white' />
							</div>
							<span className={`text-xs font-medium ${action.textColor}`}>{action.title}</span>
						</Link>
					))}
				</div>
			)}
		</div>
	);
}
