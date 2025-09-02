import { createApi } from '@reduxjs/toolkit/query/react';
import axiosBaseQuery from './axiosBaseQuery';

// Define a service using a base URL and expected endpoints
export const baseApi = createApi({
	reducerPath: 'baseApi',
	baseQuery: axiosBaseQuery(),
	tagTypes: ['USER', 'TR_USER', 'TRANSACTION', 'TRANSACTION_REPORT', 'USER_REPORT', 'AGENT_USERS'],
	endpoints: () => ({}),
});
