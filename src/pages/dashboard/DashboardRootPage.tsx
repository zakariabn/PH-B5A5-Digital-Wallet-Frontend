export default function DashboardRootPage() {
	return (
		<div className='flex flex-col items-center justify-center text-center '>
			<div className='flex items-center gap-2 mb-4'>
				<span className='text-Primary font-medium'>Welcome back!</span>
			</div>
			<h1 className='text-4xl lg:text-6xl font-bold text-primary mb-4'>Your Dashboard</h1>
			<p className='text-xl text-primary mb-6 max-w-2xl'>Access all your accounts information from one central location.</p>
		</div>
	);
}
