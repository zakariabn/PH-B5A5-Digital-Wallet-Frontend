// import { useUserInfoQuery } from "@/redux/features/auth/auth.api";
import LoadingSpinner from '@/components/Loading';
import { useUserInfoQuery } from '@/redux/features/user/user.api';

import type { TRole } from '@/types';
import type { ComponentType } from 'react';
import { Navigate, useLocation } from 'react-router';

export const withAuth = (Component: ComponentType, requiredRole?: TRole | TRole[]) => {
	return function AuthWrapper() {
		const location = useLocation();
		const { data: userData, isLoading } = useUserInfoQuery(undefined);

		if (isLoading) {
			return <LoadingSpinner />;
		}

		if (!isLoading && !userData?.phone) {
			return <Navigate to={`/login?redirect=${location?.pathname}`} />;
		}

		// check roles
		if (requiredRole && !isLoading) {
			const userRole = userData?.role;

			const rolesArray = Array.isArray(requiredRole) ? requiredRole : [requiredRole];

			if (!rolesArray.includes(userRole)) {
				return <Navigate to='/unauthorized' />;
			}
		}

		return <Component />;
	};
};
