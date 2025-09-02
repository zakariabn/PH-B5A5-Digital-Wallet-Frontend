import LoadingSpinner from '@/components/Loading';
import { TransactionReportPieChart } from '@/components/modules/dashboard/admin/TransactionReportPieChart';
import UsersReportsChart from '@/components/modules/dashboard/admin/UsersReportsChart';

import { useGetTransactionReportQuery, useGetUsersReportQuery } from '@/redux/features/user/admin.api';
import { Activity, ArrowDownRight, ArrowUpRight, Calendar, ChartBar, DollarSign, Users } from 'lucide-react';

export default function AdminOverviewPage() {
	const { data: transactionReportData, isLoading: transactionReportIsLoading } = useGetTransactionReportQuery(undefined);
	const { data: userReportData, isLoading: userReportIsLoading } = useGetUsersReportQuery(undefined);

	if (transactionReportIsLoading || userReportIsLoading) {
		return <LoadingSpinner />;
	}

	const stats = [
		{
			title: 'Total Transaction amount',
			value: `Tk. ${transactionReportData?.overall?.total}`,
			change: '+20.1%',
			trend: 'up',
			icon: DollarSign,
			color: 'from-emerald-500 to-emerald-600',
		},
		{
			title: 'Total User',
			value: userReportData?.total ? userReportData?.total : 0,
			change: '+180.1%',
			trend: 'up',
			icon: Users,
			color: 'from-blue-500 to-blue-600',
		},
		{
			title: 'Total Transactions',
			value: transactionReportData?.overall?.count,
			change: '+19%',
			trend: 'up',
			icon: Activity,
			color: 'from-purple-500 to-purple-600',
		},
	];

	return (
		<div className='min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-6'>
			{/* Header */}
			<div className='mb-8'>
				<div className='flex items-center justify-between'>
					<div>
						<h1 className='text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent'>Dashboard Overview</h1>
						<p className='text-gray-600 mt-2 flex items-center gap-2'>
							<Calendar className='w-4 h-4' />
							Welcome back! Here's what's happening today.
						</p>
					</div>
				</div>
			</div>

			{/* Stats Cards */}
			<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8 '>
				{stats.map((stat, index) => (
					<div
						key={index}
						className='bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 group'>
						<div className='flex items-center justify-between mb-4'>
							<div className={`p-3 rounded-xl bg-gradient-to-r ${stat.color} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
								<stat.icon className='w-6 h-6 text-white' />
							</div>
							<div
								className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
									stat.trend === 'up' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
								}`}>
								{stat.trend === 'up' ? <ArrowUpRight className='w-3 h-3' /> : <ArrowDownRight className='w-3 h-3' />}
								{stat.change}
							</div>
						</div>
						<div>
							<h3 className='text-gray-600 text-sm font-medium mb-1'>{stat.title}</h3>
							<p className='text-2xl font-bold text-gray-900'>{stat.value}</p>
						</div>
					</div>
				))}
			</div>

			{/* Charts Section */}
			<div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
				{/* User Report Chart */}
				<div className='bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100'>
					<div className='flex items-center justify-between mb-6'>
						<div className='flex items-center gap-3'>
							<div className='p-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 shadow-lg'>
								<Users className='w-6 h-6 text-white' />
							</div>
							<div>
								<h2 className='text-2xl font-bold text-gray-900'>User Analytics</h2>
								<p className='text-gray-600 text-sm'>User growth and engagement metrics</p>
							</div>
						</div>
						<div className='flex items-center gap-2 text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full text-sm font-medium'>
							<div className='w-2 h-2 bg-emerald-500 rounded-full animate-pulse'></div>
							Live Data
						</div>
					</div>
					<div className='bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4'>
						<UsersReportsChart data={userReportData} />
					</div>
				</div>

				{/* Transaction Report Chart */}
				<div className='bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100'>
					<div className='flex items-center justify-between mb-6'>
						<div className='flex items-center gap-3'>
							<div className='p-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 shadow-lg'>
								<ChartBar className='w-6 h-6 text-white' />
							</div>
							<div>
								<h2 className='text-2xl font-bold text-gray-900'>Transaction Report</h2>
								<p className='text-gray-600 text-sm'>Transaction types and volume analysis</p>
							</div>
						</div>
						<div className='flex items-center gap-2 text-blue-600 bg-blue-50 px-3 py-1 rounded-full text-sm font-medium'>
							<div className='w-2 h-2 bg-blue-500 rounded-full animate-pulse'></div>
							Updated
						</div>
					</div>
					<div className='bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4'>
						<TransactionReportPieChart data={transactionReportData?.transactionType} />
					</div>
				</div>
			</div>
		</div>
	);
}
