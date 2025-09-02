import { baseApi } from "@/redux/baseApi";
import type { IResponse } from "@/types";
import type { ILogin, IUserBase, IUserRegister } from "@/types/user.types";

const urlMap: Record<string, string> = {
  ADMIN: "/user/admin/register",
  PERSONAL: "/user/personal/register",
  AGENT: "/user/agent/register",
};

export const authAPi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // user register
    register: builder.mutation<IResponse<IUserBase>, IUserRegister>({
      query: (userInfo) => {
        const url = urlMap[userInfo?.userType];
        return {
          url: url,
          method: "POST",
          data: userInfo,
        };
      },
    }),

    // user login
    login: builder.mutation<IResponse<IUserBase>, ILogin>({
      query: (userInfo) => ({
        url: "/auth/login",
        method: "POST",
        data: userInfo,
      }),
    }),

    // user logout
    logout: builder.mutation({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),

      invalidatesTags: ["USER"],
    }),
  }),
});

export const { useRegisterMutation, useLoginMutation, useLogoutMutation } =
  authAPi;
