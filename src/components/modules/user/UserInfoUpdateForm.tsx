/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import LoadingSpinner from "@/components/Loading";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

import {
  useUpdateUserMutation,
  useUserInfoQuery,
} from "@/redux/features/user/user.api";
import type { IUserUpdate } from "@/types/user.types";
import { Edit3, Save, X } from "lucide-react";
import { useEffect, useState } from "react";
import UserInfoCard from "./UserInfoCard";

const formSchema = z.object({
  name: z
    .string()
    .min(2, {
      message: "Username must be at least 2 characters.",
    })
    .optional(),
  phone: z
    .string()
    .regex(
      /^(?:\+?88)?01[3-9]\d{8}$/,
      "Invalid phone number. Require a bangladeshi phone number"
    )
    .optional(),
  email: z
    .string()
    .regex(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(com|net|org|edu|bd)$/,
      "Invalid email format"
    )
    .optional(),
});

export type TUserInfo = z.infer<typeof formSchema>;

export function UserInfoUpdateForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isCancelEditing, setIsCancelEditing] = useState(false);

  const {
    data: userData,
    isLoading: isUserLoading,
    isFetching,
  } = useUserInfoQuery(undefined);

  const [updateUser] = useUpdateUserMutation();

  const form = useForm<TUserInfo>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
    },
  });

  const handleCancelEdit = () => {
    setIsCancelEditing(!isCancelEditing);
    setIsEditing(!isEditing);
  };

  const handleEdit = () => {
    setIsCancelEditing(!isCancelEditing);
    setIsEditing(!isEditing);
  };

  useEffect(() => {
    if (userData) {
      form.setValue("name", userData.name || "");
      form.setValue("email", userData.email || "");
      form.setValue("phone", userData.phone || "");
    }
  }, [userData, form]);

  if (isUserLoading || isFetching) {
    return <LoadingSpinner />;
  }

  const onSubmit = async (data: TUserInfo) => {
    console.log(data);

    const userUpdatePayload: IUserUpdate = {
      userType: userData.role,
      name: data.name,
      email: data.email,
      // phone: data.phone,
    };

    setIsLoading(true);
    try {
      const result = await updateUser(userUpdatePayload);
      console.log(result);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }

    setIsCancelEditing(false);
    setIsEditing(false);
  };

  return (
    <div>
      <div className='max-w-4xl mx-auto'>
        {/* Header */}
        <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8'>
          <div>
            <h1 className='text-3xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent'>
              Account Details
            </h1>
            <p className='text-slate-600 mt-1'>
              Manage your personal information and preferences
            </p>
          </div>

          {!isEditing ? (
            <button
              onClick={handleEdit}
              className='inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all duration-300 hover:shadow-lg hover:scale-105'
            >
              <Edit3 className='w-4 h-4' />
              Edit Profile
            </button>
          ) : (
            <div className='flex gap-3'>
              <button
                onClick={handleCancelEdit}
                disabled={isLoading}
                className='inline-flex items-center gap-2 px-6 py-3 bg-white/80 text-slate-700 font-semibold rounded-xl border border-slate-200 hover:bg-white hover:shadow-lg transition-all duration-300 disabled:opacity-50'
              >
                <X className='w-4 h-4' />
                Cancel
              </button>
              <button
                form='userInfoUpdateForm'
                onClick={() => onSubmit}
                disabled={isLoading}
                className='inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-emerald-700 transition-all duration-300 hover:shadow-lg hover:scale-105 disabled:opacity-50'
              >
                {isLoading ? (
                  <div className='w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin' />
                ) : (
                  <Save className='w-4 h-4' />
                )}
                {isLoading ? "Saving..." : "Save Changes"}
              </button>
            </div>
          )}
        </div>

        <div>
          {!(isEditing && isCancelEditing) ? (
            // user info cart if not editing
            <UserInfoCard isEditing={isEditing} userData={userData} />
          ) : (
            // if editing
            <Form {...form}>
              <form
                id='userInfoUpdateForm'
                onSubmit={form.handleSubmit(onSubmit)}
                className='space-y-8'
              >
                <FormField
                  control={form.control}
                  name='name'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input placeholder='your name' {...field} />
                      </FormControl>
                      <FormDescription className='sr-only'>
                        This is your public display name.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className='flex gap-4'>
                  {/* phone field */}
                  <FormField
                    control={form.control}
                    name='phone'
                    render={({ field }) => (
                      <FormItem className='w-1/2'>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <Input
                            readOnly
                            className='bg-gray-200'
                            placeholder='01700-000000'
                            {...field}
                          />
                        </FormControl>
                        <FormDescription className='sr-only'>
                          This is your account phone
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* email field */}
                  <FormField
                    control={form.control}
                    name='email'
                    render={({ field }) => (
                      <FormItem className='w-1/2'>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input placeholder='example@mail.com' {...field} />
                        </FormControl>
                        <FormDescription className='sr-only'>
                          This is your account email.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </form>
            </Form>
          )}
        </div>
      </div>
    </div>
  );
}
