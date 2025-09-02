import { TrendingUp } from 'lucide-react';

export default function AdditionalInsights() {
	return (
		<div className='mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6'>
			<div className='bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl p-6 text-white shadow-xl'>
				<h3 className='text-lg font-semibold mb-2'>Quick Insights</h3>
				<p className='text-purple-100 text-sm mb-4'>Your performance is above average this month!</p>
				<div className='flex items-center gap-2 text-sm'>
					<TrendingUp className='w-4 h-4' />
					<span>15% improvement</span>
				</div>
			</div>

			<div className='bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-6 text-white shadow-xl'>
				<h3 className='text-lg font-semibold mb-2'>Action Required</h3>
				<p className='text-orange-100 text-sm mb-4'>3 pending reviews need your attention</p>
				<button className='text-sm bg-white bg-opacity-20 px-3 py-1 rounded-lg hover:bg-opacity-30 transition-colors'>Review Now</button>
			</div>

			<div className='bg-gradient-to-br from-teal-500 to-cyan-600 rounded-2xl p-6 text-white shadow-xl'>
				<h3 className='text-lg font-semibold mb-2'>System Status</h3>
				<p className='text-teal-100 text-sm mb-4'>All systems operational</p>
				<div className='flex items-center gap-2 text-sm'>
					<div className='w-2 h-2 bg-green-400 rounded-full animate-pulse'></div>
					<span>Healthy</span>
				</div>
			</div>
		</div>
	);
}
