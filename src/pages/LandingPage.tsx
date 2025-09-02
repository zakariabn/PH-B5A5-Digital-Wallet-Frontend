import heroImage from '@/assets/images/hero-slider-2.jpg';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router';

export default function LandingPage() {
	const navigate = useNavigate();
	return (
		<div className=''>
			{/* hero section */}
			<section className=''>
				<div className='flex flex-col justify-center items-center my-12 relative'>
					<h3 className='uppercase font-semibold mb-2'>Digital Wallet Management</h3>
					<div className='max-w-2xl relative'>
						<h1 className='font-bold text-4xl md:text-5xl lg:text-6xl flex flex-col items-center gap-2 text-primary/90 text-center leading-tight'>
							The Digital Solution to Your Physical Wallet
						</h1>

						<Button
							variant='ghost'
							onClick={() => navigate('/app')}
							className='h-10 w-45 absolute -bottom-20 left-1/2 -translate-x-1/2 z-10 border-3 text-accent text-shadow-2xs bg-slate-800'>
							Get Started
						</Button>
					</div>

					<img
						src={heroImage}
						alt=''
						className='lg:w-4/5 h-auto
         [mask-image:radial-gradient(closest-side,black_70%,transparent_100%)]
         [-webkit-mask-image:radial-gradient(closest-side,black_70%,transparent_100%)]'
					/>
				</div>
			</section>
			<section className=' bg-red-500'>{/* <SliderCarousel /> */}</section>
		</div>
	);
}
