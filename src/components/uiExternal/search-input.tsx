import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { useId } from 'react';

interface IProps {
	formId?: string;
	value?: string;
	label?: string;
	className?: string;
	onChange: (val: string) => void;
}

export default function SearchInput({ formId, value, className, label, onChange }: IProps) {
	const id = useId();

	return (
		<div className={cn('*:not-first:mt-2', className)}>
			{label && <Label htmlFor={id}>Search</Label>}
			<div className='relative'>
				<Input id={formId ?? id} className='pe-11' placeholder='Search...' value={value ?? value} onChange={e => onChange(e.target.value)} />
				<div className='text-muted-foreground pointer-events-none absolute inset-y-0 end-0 flex items-center justify-center pe-2'>
					{/* <kbd className='inline-flex items-center rounded border px-2 py-1 text-xs font-medium shadow-sm'>Enter</kbd>   */}
				</div>
			</div>
		</div>
	);
}
