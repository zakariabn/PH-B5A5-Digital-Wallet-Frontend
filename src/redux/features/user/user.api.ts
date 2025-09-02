import { baseApi } from "@/redux/baseApi";
import type { IResponse } from "@/types";
import type { IUserBase, IUserUpdate } from "@/types/user.types";

const urlMap: Record<string, string> = {
  ADMIN: "/user/admin/update",
  PERSONAL: "/user/personal/update",
  AGENT: "/user/agent/update",
};

const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    userInfo: builder.query({
      query: () => ({
        url: "/user/me",
        method: "GET",
      }),
      transformResponse: (res) => res.data,
      providesTags: ["USER"],
    }),

    // register user
    updateUser: builder.mutation<IResponse<IUserBase>, IUserUpdate>({
      query: (userInfo) => {
        const url = urlMap[userInfo?.userType];
        return {
          url: url,
          method: "POST",
          data: userInfo,
        };
      },

      invalidatesTags: ["USER"],
    }),

    getUserByPhone: builder.query({
      query: (phone: string) => ({
        url: `/user/get-user/${phone}`,
        method: "GET",
      }),
      transformResponse: (res) => res.data,
      providesTags: (_result, _error, phone) => [
        { type: "TR_USER", id: phone },
      ],
      keepUnusedDataFor: 60,
    }),
  }),
});

export const {
  useGetUserByPhoneQuery,
  useUpdateUserMutation,
  useUserInfoQuery,
} = userApi;
