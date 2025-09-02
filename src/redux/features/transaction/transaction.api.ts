/* eslint-disable @typescript-eslint/no-explicit-any */
import { baseApi } from '@/redux/baseApi';

const transactionApi = baseApi.injectEndpoints({
	endpoints: builder => ({
		// user register
		sendMoney: builder.mutation({
			query: transactionPayload => {
				return {
					url: '/transaction/send',
					method: 'POST',
					data: transactionPayload,
				};
			},
			invalidatesTags: ['USER', 'TRANSACTION'],
		}),

		cashOut: builder.mutation({
			query: transactionPayload => {
				return {
					url: '/transaction/cash-out',
					method: 'POST',
					data: transactionPayload,
				};
			},
			invalidatesTags: ['USER', 'TRANSACTION'],
		}),

		cashIn: builder.mutation({
			query: transactionPayload => {
				return {
					url: '/transaction/cash-in',
					method: 'POST',
					data: transactionPayload,
				};
			},
			invalidatesTags: ['USER', 'TRANSACTION'],
		}),

		topUp: builder.mutation({
			query: transactionPayload => {
				return {
					url: '/transaction/top-up',
					method: 'POST',
					data: transactionPayload,
				};
			},
			invalidatesTags: ['USER', 'TRANSACTION'],
		}),

		getTransactions: builder.query({
			query: () => ({
				url: '/user/transactions',
				method: 'GET',
			}),
			transformResponse: res => res.data,
			providesTags: ['TRANSACTION'],
		}),
	}),
});

export const { useSendMoneyMutation, useCashOutMutation, useTopUpMutation, useCashInMutation, useGetTransactionsQuery } = transactionApi;
