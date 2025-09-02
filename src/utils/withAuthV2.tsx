import LoadingSpinner from '@/components/Loading';
import { useUserInfoQuery } from '@/redux/features/user/user.api';
import type { TRole } from '@/types';
import type { ComponentType } from 'react';
import { Navigate, useLocation, useMatches } from 'react-router';

export const withAuthV2 = (Component: ComponentType) => {
	return function AuthWrapper() {
		const location = useLocation();
		const matches = useMatches();
		const { data: userData, isLoading } = useUserInfoQuery(undefined);

		if (isLoading) {
			return <LoadingSpinner />;
		}

		if (!userData?.phone) {
			return <Navigate to={`/login?redirect=${location?.pathname}`} />;
		}

		// 🔑 look for requiredRole in the deepest matched route
		const requiredRole = matches
			.map(m => (m.handle as { requiredRole?: TRole | TRole[] })?.requiredRole)
			.filter(Boolean)
			.at(-1);

		if (requiredRole) {
			const userRole = userData?.role;
			const rolesArray = Array.isArray(requiredRole) ? requiredRole : [requiredRole];

			if (!rolesArray.includes(userRole)) {
				return <Navigate to='/unauthorized' replace />;
			}
		}

		return <Component />;
	};
};
