import LoadingSpinner from '@/components/Loading';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import PasswordInput from '@/components/ui/password-input';

import { useUpdateUserMutation, useUserInfoQuery } from '@/redux/features/user/user.api';
import type { IErrorResponse } from '@/types';
import type { IUserUpdate } from '@/types/user.types';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import z from 'zod';

const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/;

const updatePasswordFormSchema = z
	.object({
		oldPassword: z.string().min(8, {
			message: 'Password must be at least 8 characters.',
		}),
		newPassword: z
			.string()
			.min(8, {
				message: 'Password must be at least 8 characters.',
			})
			.regex(passwordRegex, {
				message: 'Password must be contain 1 uppercase letter and 1 special character',
			}),
		confirmNewPassword: z.string().min(8, {
			message: 'Password must be at least 8 characters.',
		}),
	})
	.refine(data => data.newPassword === data.confirmNewPassword, {
		error: "Password doesn't march",
		path: ['confirmNewPassword'],
	});

export default function PasswordUpdateForm() {
	// states
	const [isUpdating, setIsUpdating] = useState(false);
	// form
	const form = useForm<z.infer<typeof updatePasswordFormSchema>>({
		resolver: zodResolver(updatePasswordFormSchema),
		defaultValues: {
			oldPassword: '',
			newPassword: '',
			confirmNewPassword: '',
		},
	});

	const { data: userData, isLoading: isUserLoading } = useUserInfoQuery(undefined);
	const navigate = useNavigate();

	const [updateUser] = useUpdateUserMutation();

	if (isUserLoading) {
		return <LoadingSpinner />;
	}

	async function onSubmit(data: z.infer<typeof updatePasswordFormSchema>) {
		const userUpdatePayload: IUserUpdate = {
			userType: userData.role,
			oldPassword: data.oldPassword,
			newPassword: data.confirmNewPassword,
		};

		setIsUpdating(true);
		try {
			const result = await updateUser(userUpdatePayload).unwrap();
			if (result.statusCode === 200) {
				toast.success('Password updated successfully');
				navigate('/dashboard/user/account');
			}
		} catch (error) {
			const err = error as IErrorResponse;
			toast.error(err.data.message || 'Something went wrong. Failed to update password');
		} finally {
			setIsUpdating(false);
		}
	}

	return (
		<div className='bg-white/70 backdrop-blur-sm border border-white/50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300  col-span-3'>
			<Form {...form}>
				<form onSubmit={form.handleSubmit(onSubmit)} className='space-y-8 flex flex-col'>
					{/* old password field */}
					<FormField
						control={form.control}
						name='oldPassword'
						render={({ field }) => (
							<FormItem>
								<FormLabel>Old Password</FormLabel>
								<FormControl>
									<PasswordInput placeholder='*******' {...field} />
								</FormControl>
								<FormDescription className='sr-only'>This is your old password</FormDescription>
								<FormMessage />
							</FormItem>
						)}
					/>

					{/* new password field */}
					<FormField
						control={form.control}
						name='newPassword'
						render={({ field }) => (
							<FormItem>
								<FormLabel>New Password</FormLabel>
								<FormControl>
									<PasswordInput placeholder='*******' {...field} />
								</FormControl>
								<FormDescription className='sr-only'>This is your new password</FormDescription>
								<FormMessage />
							</FormItem>
						)}
					/>

					{/* new confirm password field */}
					<FormField
						control={form.control}
						name='confirmNewPassword'
						render={({ field }) => (
							<FormItem>
								<FormLabel>Confirm New Password</FormLabel>
								<FormControl>
									<PasswordInput placeholder='*******' {...field} />
								</FormControl>
								<FormDescription className='sr-only'>This is your new confirm password</FormDescription>
								<FormMessage />
							</FormItem>
						)}
					/>
					<Button disabled={isUpdating} variant='outline' type='submit' className='mx-auto px-10 border-2'>
						{isUpdating ? 'Updating...' : 'Update'}
					</Button>
				</form>
			</Form>
		</div>
	);
}
