import { baseApi } from "@/redux/baseApi";
import type { IResponse } from "@/types";

const adminApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // make agent approval
    manageAgent: builder.mutation<
      IResponse<unknown>,
      { agentId: string; isApproved: boolean }
    >({
      query: (payload) => ({
        url: "/user/admin/manage-agent",
        method: "PATCH",
        data: payload,
      }),

      invalidatesTags: ["AGENT_USERS"],
    }),

    getTransaction: builder.query({
      query: (params: {
        page: number;
        type?: string;
        searchTerm?: string;
        limit: number;
      }) => ({
        url: "/user/admin/get-transactions",
        method: "GET",
        params,
      }),
    }),

    getAllUsers: builder.query({
      query: (params: {
        page: number;
        limit: number;
        get: string;
        searchTerm: string;
        status: string;
      }) => ({
        url: "/user/admin/get-users",
        method: "GET",
        params,
      }),
    }),

    getAgentUsers: builder.query({
      query: () => ({
        url: "/user/admin/get-users?get=agent",
        method: "GET",
      }),
      transformResponse: (res) => res.data,
      providesTags: ["AGENT_USERS"],
    }),

    // reports
    getTransactionReport: builder.query({
      query: () => ({
        url: "/user/admin/transaction-report",
        method: "GET",
      }),
      transformResponse: (res) => res.data,
      providesTags: ["TRANSACTION_REPORT"],
    }),

    getUsersReport: builder.query({
      query: () => ({
        url: "/user/admin/user-report",
        method: "GET",
      }),
      transformResponse: (res) => res.data,
      providesTags: ["USER_REPORT"],
    }),
  }),
});

export const {
  useGetTransactionReportQuery,
  useGetUsersReportQuery,
  useGetAgentUsersQuery,
  useManageAgentMutation,
  useGetAllUsersQuery,
  useGetTransactionQuery,
} = adminApi;
