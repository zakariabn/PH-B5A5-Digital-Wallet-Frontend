import { BoltIcon, LogOutIcon } from 'lucide-react';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { authAPi, useLogoutMutation } from '@/redux/features/Auth/auth.api';
import { useAppDispatch } from '@/redux/hook';
import type { IUserBase } from '@/types/user.types';
import { extractNameInitial } from '@/utils/formater';
import { useNavigate } from 'react-router';

export default function UserMenu({ userData }: { userData: IUserBase }) {
	const dispatch = useAppDispatch();

	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const { name } = userData;

	const [logout] = useLogoutMutation(undefined);
	const navigate = useNavigate();

	const handleLogout = async () => {
		console.log('Proceed to logout');
		await logout(undefined);
		dispatch(authAPi.util.resetApiState());
	};

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button variant='ghost' className='h-auto p-0 hover:bg-transparent'>
					<Avatar>
						<AvatarImage src='./avatar.jpg' alt='Profile image' />
						<AvatarFallback>{extractNameInitial(name)}</AvatarFallback>
					</Avatar>
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent className='max-w-64' align='end'>
				<DropdownMenuLabel className='flex min-w-0 flex-col'>
					<span className='text-foreground truncate text-sm font-medium'>{name}</span>
					<span className='text-muted-foreground truncate text-xs font-normal'>{userData?.email ? userData?.email : ''}</span>
				</DropdownMenuLabel>

				<DropdownMenuSeparator />

				<DropdownMenuGroup>
					<DropdownMenuItem onClick={() => navigate('/dashboard')}>
						<BoltIcon size={16} className='opacity-60' aria-hidden='true' />
						<span>Dashboard</span>
					</DropdownMenuItem>
				</DropdownMenuGroup>

				<DropdownMenuSeparator />
				<DropdownMenuItem onClick={handleLogout}>
					<LogOutIcon size={16} className='opacity-60' aria-hidden='true' />
					<span>Logout</span>
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
