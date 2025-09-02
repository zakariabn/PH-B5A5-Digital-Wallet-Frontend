import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { ChartConfig } from '@/components/ui/chart';
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { CTransaction } from '@/constant';
import { TrendingUp } from 'lucide-react';
import { Pie, PieChart } from 'recharts';

const chartConfig = {
	transactionType: { label: 'Transaction Type' },
	[CTransaction.send]: { label: 'SEND', color: 'var(--chart-1)' },
	[CTransaction.cashIn]: { label: 'CASH IN', color: 'var(--chart-2)' },
	[CTransaction.cashOut]: { label: 'CASH OUT', color: 'var(--chart-3)' },
	[CTransaction.topUp]: { label: 'TOP UP', color: 'var(--chart-4)' },
	// [CTransaction.other]: { label: 'Other', color: 'var(--chart-5)' },
} satisfies ChartConfig;

interface IProps {
	data: { type: keyof typeof CTransaction; count: number }[];
}

export function ChartPieLegend({ data }: IProps) {
	const chartsData = data.map(item => ({
		transactionType: item.type,
		count: item.count,
		fill: chartConfig[item.type]?.color || 'var(--chart-default)',
	}));

	return (
		<Card className='flex flex-col'>
			<CardHeader className='items-center pb-0'>
				<CardTitle>Pie Chart - Legend</CardTitle>
				<CardDescription>January - June 2024</CardDescription>
			</CardHeader>

			<CardContent className='flex-1 pb-0'>
				<ChartContainer config={chartConfig} className='mx-auto aspect-square max-h-[300px]'>
					<PieChart>
						<ChartTooltip content={<ChartTooltipContent hideLabel />} />
						<Pie data={chartsData} dataKey='count' nameKey='transactionType' label />
						<ChartLegend
							content={<ChartLegendContent nameKey='transactionType' />}
							className='-translate-y-2 flex-wrap gap-2 *:basis-1/4 *:justify-center'
						/>
					</PieChart>
				</ChartContainer>
			</CardContent>

			<CardFooter className='flex-col gap-2 text-sm'>
				<div className='flex items-center gap-2 leading-none font-medium'>
					Trending up by 5.2% this month <TrendingUp className='h-4 w-4' />
				</div>
				<div className='text-muted-foreground leading-none'>Showing total transactions for the last 6 months</div>
			</CardFooter>
		</Card>
	);
}
