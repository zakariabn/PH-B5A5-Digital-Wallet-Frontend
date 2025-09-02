import { Label, PolarRadiusAxis, RadialBar, RadialBarChart } from 'recharts';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { ChartConfig } from '@/components/ui/chart';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';

const chartConfig = {
	Agent: {
		label: 'Agent',
		color: 'var(--chart-1)',
	},
	Personal: {
		label: 'Personal',
		color: 'var(--chart-2)',
	},
} satisfies ChartConfig;

interface IProps {
	data: {
		AgentUser: { total: number };
		PersonalUser: { total: number };
		total: number;
	};
}

export default function UsersReportsChart({ data }: IProps) {
	const totalVisitors = data.total;
	const chartData = [{ Agent: data.AgentUser.total, Personal: data.PersonalUser.total }];

	return (
		<Card className='flex flex-col'>
			<CardHeader className='items-center pb-0'>
				<CardTitle>Total User (Personal & Agent)</CardTitle>
			</CardHeader>
			<CardContent className='flex flex-1 items-center pb-0'>
				<ChartContainer config={chartConfig} className='mx-auto aspect-square w-full max-w-[250px]'>
					<RadialBarChart data={chartData} endAngle={180} innerRadius={80} outerRadius={130}>
						<ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
						<PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
							<Label
								content={({ viewBox }) => {
									if (viewBox && 'cx' in viewBox && 'cy' in viewBox) {
										return (
											<text x={viewBox.cx} y={viewBox.cy} textAnchor='middle'>
												<tspan x={viewBox.cx} y={(viewBox.cy || 0) - 16} className='fill-foreground text-2xl font-bold'>
													{totalVisitors.toLocaleString()}
												</tspan>
												<tspan x={viewBox.cx} y={(viewBox.cy || 0) + 4} className='fill-muted-foreground'>
													Users
												</tspan>
											</text>
										);
									}
								}}
							/>
						</PolarRadiusAxis>
						<RadialBar dataKey='Agent' stackId='a' cornerRadius={5} fill='var(--color-Agent)' className='stroke-transparent stroke-2' />
						<RadialBar dataKey='Personal' fill='var(--color-Personal)' stackId='a' cornerRadius={5} className='stroke-transparent stroke-2' />
					</RadialBarChart>
				</ChartContainer>
			</CardContent>
		</Card>
	);
}
